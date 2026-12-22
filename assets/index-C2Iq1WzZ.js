(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,ie=33777,ae=33778,A=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,ut=36286,dt=2300,j=2301,ft=2302,pt=2303,mt=2400,M=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function on(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function sn(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cn(...e){let t=e.join(` `);t in nn||(nn[t]=!0,on(...e))}function ln(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var un={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var N=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:on(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new P,Tn=new Cn,En=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new En,tr=new En().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new En().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=en(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return on(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(on(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new P,pr=class e extends dn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=hn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new N(0,0),this.repeat=new N(1,1),this.center=new N(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){on(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?on(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends pr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],ie=r[7],ae=r[11],A=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*ie,i[8]=a*C+o*D+s*te+c*ae,i[12]=a*w+o*O+s*ne+c*A,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*ie,i[9]=l*C+u*D+d*te+f*ae,i[13]=l*w+u*O+d*ne+f*A,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*ie,i[10]=p*C+m*D+h*te+g*ae,i[14]=p*w+m*O+h*ne+g*A,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*ie,i[11]=_*C+v*D+y*te+b*ae,i[15]=_*w+v*O+y*ne+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new P,xr=new yr,Sr=new P(0,0,0),Cr=new P(1,1,1),wr=new P,Tr=new P,Er=new P,ei=new yr,ti=new Cn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:on(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new P,oi=new Cn,si=new yr,ci=new P,li=new P,ui=new P,di=new Cn,fi=new P(1,0,0),pi=new P(0,1,0),mi=new P(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=!0,bi=!0,xi=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new P,n=new ni,r=new Cn,i=new P(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new En}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=yi,this.matrixWorldAutoUpdate=bi,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(sn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):sn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi=e}};xi.DEFAULT_UP=new P(0,1,0);var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var F=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=_n(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&on(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:on(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);on(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Ti[e.toLowerCase()];return n===void 0?on(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return rr.workingToColorSpace(na.copy(this),e),Math.round(gn(na.r*255,0,255))*65536+Math.round(gn(na.g*255,0,255))*256+Math.round(gn(na.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=_t){rr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea),Ei.s===0&&(Ei.h=ea.h),ea.s===0&&(ea.h=Ei.h);let n=vn(Ei.h,ea.h,t),r=vn(Ei.s,ea.s,t),i=vn(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new F;F.NAMES=Ti;var ra=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new P,aa=new P,oa=new P,sa=new P,ca=new P,la=new P,ua=new P,da=new P,fa=new P,pa=new P,ma=new mr,ha=new mr,ga=new mr,_a=class e{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),!oo(ao,Sa,Ca,wa,no)))return!1;Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return oo(t,Sa,Ca,wa,no)?(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],oo(t,Sa,Ca,wa,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new P,new P,new P,new P,new P,new P,new P,new P],ba=new P,xa=new va,Sa=new P,Ca=new P,wa=new P,Ta=new P,Ea=new P,eo=new P,to=new P,no=new P,ro=new P,io=new P,ao=[1,0,0,0,1,0,0,0,1];function oo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var so=new P,co=new N,lo=0,I=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.round(e*t)}},uo=class extends I{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends I{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends I{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new va,ho=new P,go=new P,_o=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new yr,bo=new xi,xo=new P,So=new va,Co=new va,wo=new P,To=new P,Eo=new P,es=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new En().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&on(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,So.min),Eo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new P,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(So.min,Co.min),Eo.addVectors(So.max,Co.max),So.expandByPoint(To),So.expandByPoint(Eo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&sn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){sn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new I(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new P,s[e]=new P;let l=new P,u=new P,d=new P,f=new N,p=new N,m=new N,h=new P,g=new P;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new P,b=new P,x=new P,S=new P;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new I(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new P,i=new P,a=new P,o=new P,s=new P,c=new P,l=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new I(a,r,i)}if(this.index===null)return on(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=new P,ns=new P,rs=new En,is=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ts.subVectors(n,t).cross(ns.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rs.getNormalMatrix(e),r=this.coplanarPoint(ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},as=0,os=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new F(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){on(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?on(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new F().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new is().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new N().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new N().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ss=new P,cs=new P,ls=new P,us=new P,ds=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),us.copy(this.origin).sub(cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=us.dot(this.direction),s=-us.dot(ls),c=us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cs).addScaledVector(ls,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),r=ss.dot(ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let ie=S/w,ae=C/w,A=1/w,oe=T-ie*D,se=E-ae*D,ce=O-ie*k,le=ee-ae*k,ue=te-ie*re,de=ne-ae*re,fe=ue*le-de*ce,pe=oe*de-se*ue,me=ce*se-le*oe;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=A*(fe*D+pe*k+me*re);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new F(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=new yr,ms=new ds,hs=new _o,gs=new P,_s=new P,vs=new P,ys=new P,bs=new P,xs=new P,Ss=new P,Cs=new N,ws=new N,Ts=new N,Es=new mr,ec=new mr,tc=new P,nc=new P,rc=class extends xi{constructor(e=new es,t=new fs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ec.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Es.fromBufferAttribute(a[e],t),o?ec.addScaledVector(Es,r):ec.addScaledVector(Es.sub(n),r))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(i),ms.copy(e.ray).recast(e.near),hs.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hs,gs)===null||ms.origin.distanceToSquared(gs)>(e.far-e.near)**2)||(ps.copy(i).invert(),ms.copy(e.ray).applyMatrix4(ps),(n.boundingBox===null||ms.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ac(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ac(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ac(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ac(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);return c<n.near||c>n.far?null:{distance:c,point:nc.clone(),object:e}}function ac(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_s),e.getVertexAttribute(`position`,c,vs),e.getVertexAttribute(`position`,l,ys);let u=ic(e,t,n,r,_s,vs,ys,tc);if(u){let t=new P;_a.getBarycoord(tc,_s,vs,ys,t),i&&(e.getVertexAttribute(`uv`,s,Cs),e.getVertexAttribute(`uv`,c,ws),e.getVertexAttribute(`uv`,l,Ts),u.uv=new N().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cs),e.getVertexAttribute(`uv1`,c,ws),e.getVertexAttribute(`uv1`,l,Ts),u.uv1=new N().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),o&&(e.getVertexAttribute(`normal`,s,bs),e.getVertexAttribute(`normal`,c,xs),e.getVertexAttribute(`normal`,l,Ss),u.normal=new P().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new P,materialIndex:0};_a.getNormal(_s,vs,ys,n.normal),u.face=n,u.barycoord=t}return u}var oc=new mr,sc=new mr,cc=new mr,lc=new mr,uc=new mr,dc=new P,fc=new _o,pc=new yr,mc=new ds,hc=class extends rc{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new yr,this.bindMatrixInverse=new yr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new va),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _o),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(r),e.ray.intersectsSphere(fc)!==!1&&(pc.copy(r).invert(),mc.copy(e.ray).applyMatrix4(pc),this.boundingBox===null||mc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,mc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(uc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,uc),n.x=uc.x,n.y=uc.y,n.z=uc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():on(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;sc.fromBufferAttribute(r.attributes.skinIndex,e),cc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(oc.copy(t),t.set(0,0,0,0)):(oc.set(t.x,t.y,t.z,1),t.set(0,0,0)),oc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=cc.getComponent(e);if(r!==0){let i=sc.getComponent(e);lc.copy(oc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(lc,r)}}return t.isVector4&&(t.w=oc.w),t.applyMatrix4(this.bindMatrixInverse)}},gc=class extends xi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},_c=class extends pr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=new yr,yc=new yr,bc=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){on(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new yr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new yr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:yc;vc.multiplyMatrices(i,t[r]),vc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _c(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(on(`Skeleton: No bone found with UUID:`,r),i=new gc),this.bones.push(i),this.boneInverses.push(new yr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},xc=class extends I{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sc=new yr,Cc=new yr,wc=[],Tc=new va,Ec=new yr,el=new rc,tl=new _o,nl=class extends rc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ec)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sc),Tc.copy(e.boundingBox).applyMatrix4(Sc),this.boundingBox.union(Tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sc),tl.copy(e.boundingSphere).applyMatrix4(Sc),this.boundingSphere.union(tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(el.geometry=this.geometry,el.material=this.material,el.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(n),e.ray.intersectsSphere(tl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sc),Cc.multiplyMatrices(n,Sc),el.matrixWorld=Cc,el.raycast(e,wc);for(let e=0,n=wc.length;e<n;e++){let n=wc[e];n.instanceId=i,n.object=this,t.push(n)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rl=new _o,il=new N(.5,.5),al=new P,ol=class{constructor(e=new is,t=new is,n=new is,r=new is,i=new is,a=new is){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rl)}intersectsSprite(e){return rl.center.set(0,0,0),rl.radius=.7071067811865476+il.distanceTo(e.center),rl.applyMatrix4(e.matrixWorld),this.intersectsSphere(rl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(al.x=r.normal.x>0?e.max.x:e.min.x,al.y=r.normal.y>0?e.max.y:e.min.y,al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sl=new yr,cl=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ol),n[e].setFromProjectionMatrix(sl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ol),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ll=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new F(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ul=new yr,dl=new ds,fl=new _o,pl=new P,ml=class extends xi{constructor(e=new es,t=new ll){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pl.fromBufferAttribute(l,n),hl(pl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pl.fromBufferAttribute(l,a),hl(pl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hl(e,t,n,r,i,a,o){let s=dl.distanceSqToPoint(e);if(s<n){let n=new P;dl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gl=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends pr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vl=class extends _l{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yl=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bl=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new P;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xl=class e extends es{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new P,g=new P;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new po(o,3)),this.setAttribute(`normal`,new po(s,3)),this.setAttribute(`uv`,new po(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Sl=class e extends es{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new P,_=new P,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new N,m=new P,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class e extends es{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new P,r=new P,i=new P;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new P;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new P;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new po(i,3)),this.setAttribute(`normal`,new po(i.slice(),3)),this.setAttribute(`uv`,new po(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new P,t=new P,n=new P,r=new P,o=new N,s=new N,c=new N;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wl=class e extends Cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tl=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new P,d=new P,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},eu=class e extends es{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new P,f=new P,p=new P;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ru(i))i.isRenderTargetTexture?(on(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ru(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nu(e){let t={};for(let n=0;n<e.length;n++){let r=tu(e[n]);for(let e in r)t[e]=r[e]}return t}function ru(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function iu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var ou={clone:tu,merge:nu},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lu=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tu(e.uniforms),this.uniformsGroups=iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new F().setHex(r.value);break;case`v2`:this.uniforms[n].value=new N().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends lu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},du=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gu=class extends hu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case M:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case M:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_u=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yu=class extends hu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Su(n,t,g,y,r);i[p]=bu(x,o,_,b,m)}return i}};function bu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Su(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pu(t,this.TimeBufferType),this.values=pu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pu(e.times,Array),values:pu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mu(e.settings)&&(n.settings={inTangents:pu(e.settings.inTangents,Array),outTangents:pu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dt:t=this.InterpolantFactoryMethodDiscrete;break;case j:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return on(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dt;case this.InterpolantFactoryMethodLinear:return j;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mu(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(sn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(sn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){sn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){sn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){sn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cu.prototype.ValueTypeName=``,Cu.prototype.TimeBufferType=Float32Array,Cu.prototype.ValueBufferType=Float32Array,Cu.prototype.DefaultInterpolation=j;var Eu=class extends Cu{constructor(e,t,n){super(e,t,n)}};Eu.prototype.ValueTypeName=`bool`,Eu.prototype.ValueBufferType=Array,Eu.prototype.DefaultInterpolation=dt,Eu.prototype.InterpolantFactoryMethodLinear=void 0,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ed.prototype.ValueTypeName=`color`;var td=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`number`;var nd=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rd=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}};rd.prototype.ValueTypeName=`quaternion`,rd.prototype.InterpolantFactoryMethodSmooth=void 0;var id=class extends Cu{constructor(e,t,n){super(e,t,n)}};id.prototype.ValueTypeName=`string`,id.prototype.ValueBufferType=Array,id.prototype.DefaultInterpolation=dt,id.prototype.InterpolantFactoryMethodLinear=void 0,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ad.prototype.ValueTypeName=`vector`;var od=new P,sd=new Cn,cd=new P,ld=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(od,sd,cd),cd.x===1&&cd.y===1&&cd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(od,sd,cd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(od,sd,cd),cd.x===1&&cd.y===1&&cd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(od,sd,cd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ud=new P,dd=new N,fd=new N,pd=class extends ld{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ud.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ud.x,ud.y).multiplyScalar(-e/ud.z),ud.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ud.x,ud.y).multiplyScalar(-e/ud.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},md=class extends ld{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hd=class extends es{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gd=-90,_d=1,vd=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pd(gd,_d,e,t);r.layers=this.layers,this.add(r);let i=new pd(gd,_d,e,t);i.layers=this.layers,this.add(i);let a=new pd(gd,_d,e,t);a.layers=this.layers,this.add(a);let o=new pd(gd,_d,e,t);o.layers=this.layers,this.add(o);let s=new pd(gd,_d,e,t);s.layers=this.layers,this.add(s);let c=new pd(gd,_d,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yd=class extends pd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bd=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xd.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xd(){this._document.hidden===!1&&this.reset()}var Sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cd=`[^\\[\\]\\.:\\/]`,wd=`((?:WC+[\\/:])*)`.replace(`WC`,Cd),Td=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cd),Ed=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cd),ef=RegExp(`^`+wd+`([^\\[\\]:\\/]+)?`+Td+Ed+`$`),tf=[`material`,`materials`,`bones`,`map`],nf=[`__proto__`,`constructor`,`prototype`],rf=class{constructor(e,t,n){let r=n||af.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},af=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sd,``)}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){on(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nf.includes(r)||nf.includes(n.objectIndex)||nf.includes(i)||nf.includes(a)){sn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){sn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){sn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){sn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){sn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){sn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){sn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){sn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};af.Composite=rf,af.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},af.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},af.prototype.GetterByBindingType=[af.prototype._getValue_direct,af.prototype._getValue_array,af.prototype._getValue_arrayElement,af.prototype._getValue_toArray],af.prototype.SetterByBindingTypeAndVersioning=[[af.prototype._setValue_direct,af.prototype._setValue_direct_setNeedsUpdate,af.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[af.prototype._setValue_array,af.prototype._setValue_array_setNeedsUpdate,af.prototype._setValue_array_setMatrixWorldNeedsUpdate],[af.prototype._setValue_arrayElement,af.prototype._setValue_arrayElement_setNeedsUpdate,af.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[af.prototype._setValue_fromArray,af.prototype._setValue_fromArray_setNeedsUpdate,af.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var of=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function sf(e){Math.abs(e)>65504&&on(`DataUtils.toHalfFloat(): Value out of range.`),e=gn(e,-65504,65504),of.floatView[0]=e;let t=of.uint32View[0],n=t>>23&511;return of.baseTable[n]+((t&8388607)>>of.shiftTable[n])}function cf(e){let t=e>>10;return of.uint32View[0]=of.mantissaTable[of.offsetTable[t]+(e&1023)]+of.exponentTable[t],of.floatView[0]}var lf=class{static toHalfFloat(e){return sf(e)}static fromHalfFloat(e){return cf(e)}};function uf(e,t,n,r){let i=df(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function df(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?on(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ff(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var mf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},hf=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bl(5,5,5),i=new lu({name:`CubemapFromEquirect`,uniforms:tu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new vd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vd(1,10,null),this._boxMesh=new rc(new bl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _f(e,t,n){return new hf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:vt,depthBuffer:n})}function vf(e,t,n){return new lu({name:e,uniforms:t,vertexShader:mf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yf(e){return vf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bf(e){return vf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xf=256,Sf=256,Cf=512,wf=class{constructor(e){this._cubeMapGenerator=new gf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),xf),o=Math.min(2*a,Sf),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_f(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tf());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),Sf),Cf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_f(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tf(){return vf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var L={common:{diffuse:{value:new F(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},envMapRotation:{value:new En},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new N(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new F(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new F(0xffffff)},opacity:{value:1},center:{value:new N(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},Ef={basic:{uniforms:nu([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:mf.meshbasic_vert,fragmentShader:mf.meshbasic_frag},lambert:{uniforms:nu([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:mf.meshlambert_vert,fragmentShader:mf.meshlambert_frag},phong:{uniforms:nu([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mf.meshphong_vert,fragmentShader:mf.meshphong_frag},standard:{uniforms:nu([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mf.meshphysical_vert,fragmentShader:mf.meshphysical_frag},toon:{uniforms:nu([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new F(0)}}]),vertexShader:mf.meshtoon_vert,fragmentShader:mf.meshtoon_frag},matcap:{uniforms:nu([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:mf.meshmatcap_vert,fragmentShader:mf.meshmatcap_frag},points:{uniforms:nu([L.points,L.fog]),vertexShader:mf.points_vert,fragmentShader:mf.points_frag},dashed:{uniforms:nu([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mf.linedashed_vert,fragmentShader:mf.linedashed_frag},depth:{uniforms:nu([L.common,L.displacementmap]),vertexShader:mf.depth_vert,fragmentShader:mf.depth_frag},normal:{uniforms:nu([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:mf.meshnormal_vert,fragmentShader:mf.meshnormal_frag},sprite:{uniforms:nu([L.sprite,L.fog]),vertexShader:mf.sprite_vert,fragmentShader:mf.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mf.background_vert,fragmentShader:mf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new En}},vertexShader:mf.backgroundCube_vert,fragmentShader:mf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mf.cube_vert,fragmentShader:mf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mf.equirect_vert,fragmentShader:mf.equirect_frag},distance:{uniforms:nu([L.common,L.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mf.distance_vert,fragmentShader:mf.distance_frag},shadow:{uniforms:nu([L.lights,L.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:mf.shadow_vert,fragmentShader:mf.shadow_frag}};Ef.physical={uniforms:nu([Ef.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new N(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new En},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new N},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new N},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:mf.meshphysical_vert,fragmentShader:mf.meshphysical_frag};var ep={r:0,b:0,g:0},tp=new yr,np=new En;np.set(-1,0,0,0,1,0,0,0,1);function rp(e,t,n,r,i,a){let o=new F(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ep,au(e)),n.buffers.color.setClear(ep.r,ep.g,ep.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new bl(1,1,1),new lu({name:`BackgroundCubeMaterial`,uniforms:tu(Ef.backgroundCube.uniforms),vertexShader:Ef.backgroundCube.vertexShader,fragmentShader:Ef.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(np),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new Tl(2,2),new lu({name:`BackgroundMaterial`,uniforms:tu(Ef.background.uniforms),vertexShader:Ef.background.vertexShader,fragmentShader:Ef.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ip(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ap(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function op(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(on(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&on(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&on(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new is,s=new En,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cp=256,lp=3,up=20,dp=256,fp=16,pp=3,mp=new P,hp=new F,gp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hp));let h=new vd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_f(e,!1,!1),n=Math.log2(e)-lp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_f(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=vp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _p(){return vf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function vp(){return vf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function yp(){return vf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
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
	`)}function bp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sn(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tp(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new _r(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new N(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ep(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var em={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tm(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new es;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new md(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new gr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _l(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=em[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nm=new pr,rm=new _l(1,1),im=new vl(1),am=new _r,om=new vr,sm=new gl,cm=[],lm=[],um=new Float32Array(16),dm=new Float32Array(9),fm=new Float32Array(4);function pm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cm[i];if(a===void 0&&(a=new Float32Array(i),cm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gm(e,t){let n=lm[t];n===void 0&&(n=new Int32Array(t),lm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _m(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2fv(this.addr,t),hm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mm(n,t))return;e.uniform3fv(this.addr,t),hm(n,t)}}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4fv(this.addr,t),hm(n,t)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;fm.set(r),e.uniformMatrix2fv(this.addr,!1,fm),hm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;dm.set(r),e.uniformMatrix3fv(this.addr,!1,dm),hm(n,r)}}function Cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hm(n,t)}else{if(mm(n,r))return;um.set(r),e.uniformMatrix4fv(this.addr,!1,um),hm(n,r)}}function wm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2iv(this.addr,t),hm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3iv(this.addr,t),hm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4iv(this.addr,t),hm(n,t)}}function th(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mm(n,t))return;e.uniform2uiv(this.addr,t),hm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mm(n,t))return;e.uniform3uiv(this.addr,t),hm(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mm(n,t))return;e.uniform4uiv(this.addr,t),hm(n,t)}}function ah(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm,n.setTexture2D(t||a,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||om,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm,n.setTextureCube(t||a,i)}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||am,i)}function uh(e){switch(e){case 5126:return _m;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return xm;case 35675:return Sm;case 35676:return Cm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return eh;case 5125:return th;case 36294:return nh;case 36295:return rh;case 36296:return ih;case 35678:case 36198:case 36298:case 36306:case 35682:return oh;case 35679:case 36299:case 36307:return sh;case 35680:case 36300:case 36308:case 36293:return ch;case 36289:case 36303:case 36311:case 36292:return lh}}function dh(e,t){e.uniform1fv(this.addr,t)}function fh(e,t){let n=pm(t,this.size,2);e.uniform2fv(this.addr,n)}function ph(e,t){let n=pm(t,this.size,3);e.uniform3fv(this.addr,n)}function mh(e,t){let n=pm(t,this.size,4);e.uniform4fv(this.addr,n)}function hh(e,t){let n=pm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gh(e,t){let n=pm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _h(e,t){let n=pm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vh(e,t){e.uniform1iv(this.addr,t)}function yh(e,t){e.uniform2iv(this.addr,t)}function bh(e,t){e.uniform3iv(this.addr,t)}function xh(e,t){e.uniform4iv(this.addr,t)}function Sh(e,t){e.uniform1uiv(this.addr,t)}function Ch(e,t){e.uniform2uiv(this.addr,t)}function wh(e,t){e.uniform3uiv(this.addr,t)}function Th(e,t){e.uniform4uiv(this.addr,t)}function Eh(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ah(rm):nm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||om,a[e])}function tg(e,t,n){let r=this.cache,i=t.length,a=gm(n,i),o;mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ah(im):sm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ng(e,t,n){let r=this.cache,i=t.length,a=gm(n,i);mm(r,a)||(e.uniform1iv(this.addr,a),hm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||am,a[e])}function rg(e){switch(e){case 5126:return dh;case 35664:return fh;case 35665:return ph;case 35666:return mh;case 35674:return hh;case 35675:return gh;case 35676:return _h;case 5124:case 35670:return vh;case 35667:case 35671:return yh;case 35668:case 35672:return bh;case 35669:case 35673:return xh;case 5125:return Sh;case 36294:return Ch;case 36295:return wh;case 36296:return Th;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var ig=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uh(t.type)}},ag=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},og=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sg=/(\w+)(\])?(\[|\.)?/g;function cg(e,t){e.seq.push(t),e.map[t.id]=t}function lg(e,t,n){let r=e.name,i=r.length;for(sg.lastIndex=0;;){let a=sg.exec(r),o=sg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cg(n,l===void 0?new ig(s,e,t):new ag(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new og(s),cg(n,e)),n=e}}}var ug=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);lg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fg=37297,pg=0;function mg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hg=new En;function gg(e){rr._getMatrix(hg,rr.workingColorSpace,e);let t=`mat3( ${hg.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return on(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _g(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+mg(e.getShaderSource(t),r)}return i}var vg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},yg=new P;function bg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sg(e){return e!==``}function Cg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(e){return e.replace(Tg,e_)}function e_(e,t){let n=mf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Eg(n)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n_(e){return e.replace(t_,r_)}function r_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var a_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o_={302:`ENVMAP_MODE_REFRACTION`},s_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sg).join(`
`),p=bg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sg).join(`
`)).length>0&&(g+=`
`)):(h=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sg).join(`
`),g=[i_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=vg[t];return n===void 0?(on(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mf.colorspace_pars_fragment,function(e,t){let n=gg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(yg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yg.x.toFixed(4)}, ${yg.y.toFixed(4)}, ${yg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sg).join(`
`)),o=Eg(o),o=Cg(o,n),o=wg(o,n),s=Eg(s),s=Cg(s,n),s=wg(s,n),o=n_(o),s=n_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=dg(i,i.VERTEX_SHADER,v),x=dg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_g(i,b,`vertex`),n=_g(i,x,`fragment`);sn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):on(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ug(i,m),w=xg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,fg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l_=0,u_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d_(e),t.set(e,n)),n}},d_=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function f_(e,t,n,r,i,a){let o=new ri,s=new u_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&on(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ef[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,ae=!!i.map,A=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.diffuseRoughness>0,ye=i.dispersion>0,be=i.retroreflectivity>0,xe=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=ge&&!!i.anisotropyMap,Te=_e&&!!i.clearcoatMap,Ee=_e&&!!i.clearcoatNormalMap,et=_e&&!!i.clearcoatRoughnessMap,tt=ve&&!!i.diffuseRoughnessMap,nt=xe&&!!i.iridescenceMap,rt=xe&&!!i.iridescenceThicknessMap,it=Se&&!!i.sheenColorMap,at=Se&&!!i.sheenRoughnessMap,ot=!!i.specularMap,st=!!i.specularColorMap,ct=!!i.specularIntensityMap,lt=Ce&&!!i.transmissionMap,ut=Ce&&!!i.thicknessMap,dt=!!i.gradientMap,j=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,M=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(M=e.toneMapping);let ht=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:A,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?ht.length-1:null,envMapSize:se?ht[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:we,clearcoat:_e,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ve,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:be,iridescence:xe,iridescenceMap:nt,iridescenceThicknessMap:rt,sheen:Se,sheenColorMap:it,sheenRoughnessMap:at,specularMap:ot,specularColorMap:st,specularIntensityMap:ct,transmission:Ce,transmissionMap:lt,thicknessMap:ut,gradientMap:dt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:we&&p(i.anisotropyMap.channel),clearcoatMapUv:Te&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:it&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:st&&p(i.specularColorMap.channel),specularIntensityMapUv:ct&&p(i.specularIntensityMap.channel),transmissionMapUv:lt&&p(i.transmissionMap.channel),thicknessMapUv:ut&&p(i.thicknessMap.channel),alphaMapUv:j&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||j),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:M,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ef[t];n=ou.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m_),r.length>1&&r.sort(t||h_),i.length>1&&i.sort(t||h_)}}}function __(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g_,e.set(t,[i])):n>=r.length?(i=new g_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new P,color:new F};break;case`SpotLight`:n={position:new P,direction:new P,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new P,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new P,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=n,n}}}function y_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var b_=0;function x_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S_(e){let t=new v_,n=y_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C_(e){let t=new S_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C_(e),t.set(n,[a])):r>=i.length?(a=new C_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,e1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],t1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],n1=new yr,r1=new P,i1=new P;function a1(e,t,n){let r=new ol,a=new N,o=new N,c=new mr,l=new du,u=new fu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new lu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new N},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new es;y.setAttribute(`position`,new I(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new rc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(on(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){on(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){on(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new _l(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new hf(a.x),p.map.depthTexture=new vl(a.x,h)):(p.map=new gr(a.x,a.y),p.map.depthTexture=new _l(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r1.setFromMatrixPosition(d.matrixWorld),e.position.copy(r1),i1.copy(e.position),i1.add(e1[t]),e.up.copy(t1[t]),e.lookAt(i1),e.updateMatrixWorld(),n.makeTranslation(-r1.x,-r1.y,-r1.z),n1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(n1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o1(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),A=e.getParameter(e.VIEWPORT),oe=new mr().fromArray(ae),se=new mr().fromArray(A);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,ie={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new F(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s1(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new N,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function O(e,t,n){let r=1,i=st(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),on(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&on(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];on(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||on(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?yt:rr.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,on(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ie(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ae(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function A(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function oe(e){ce(e.target)}function se(e){le(e.target)}function ce(e){e.removeEventListener(`dispose`,oe),A(e),ue(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function le(e){e.removeEventListener(`dispose`,se),A(e),fe(e)}function ue(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&de(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function de(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function fe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ce(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let pe=0;function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)on(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)on(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Te(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let _e={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ve={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ye={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function be(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&cn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,_e[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,_e[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,_e[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ve[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ve[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ye[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function xe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,oe),ae(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=me(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&de(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=Se(r.start,n.width,4),c=Se(t.start,n.width,4);r.start<=i+1&&s===c&&Se(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function we(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=xe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=n.colorSpace===``?null:rr.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=ot(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ne(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);be(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=ie(n,c);if(n.isDepthTexture)f=re(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&Ce(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=uf(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=uf(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=st(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=st(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Te(t,n,r){if(n.image.length!==6)return;let i=xe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=rr.getPrimaries(rr.workingColorSpace),s=n.colorSpace===``?null:rr.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ot(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ie(n,h),C;if(be(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=st(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ee(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,it(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function et(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);at(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function tt(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ge(n.depthTexture,0):he(n.depthTexture,0);let s=a.__webglTexture,c=it(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)at(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function nt(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)tt(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?tt(n.__webglFramebuffer[0],t,0):tt(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),et(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),et(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[];function it(e){return Math.min(p.maxSamples,e.samples)}function at(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ot(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&on(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sn(`WebGLTextures: Unsupported texture color space:`,n)),t}function st(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=pe;return e>=p.maxTextures&&on(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),pe+=1,e},this.resetTextureUnits=function(){pe=0},this.getTextureUnits=function(){return pe},this.setTextureUnits=function(e){pe=e},this.setTexture2D=he,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?we(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ge,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ee(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&nt(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,se),ae(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&at(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),et(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),be(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ee(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),be(s,i),Ee(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),be(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ee(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ee(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&nt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(at(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&rt.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=at,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):ce(t))}C.clear(),b.clear()}}function c1(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,d1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lu({vertexShader:l1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new Tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f1=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new d1,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new N,ee=null,k=null,te=new pd;te.viewport=new mr;let ne=new pd;ne.viewport=new mr;let re=[te,ne],ie=new yd,ae=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new wi,C[e]=t),t.getHandSpace()};function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ae=null,A=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&on(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&on(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new gr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new _l(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new gr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),ie.near=ne.near=te.near=t,ie.far=ne.far=te.far=n,(ae!==ie.near||A!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),ae=ie.near,A=ie.far),ie.layers.mask=e.layers.mask|6,te.layers.mask=ie.layers.mask&-5,ne.layers.mask=ie.layers.mask&-3;let i=e.parent,a=ie.cameras;le(ie,i);for(let e=0;e<a.length;e++)le(a[e],i);ie.projectionMatrix.copy(te.projectionMatrix),ie.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,ie,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(ie)},this.getCameraTexture=function(e){return v[e]};let de=null,fe=new ff;fe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==ie.cameras.length&&(ie.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new pd,o.layers.enable(n),o.viewport=new mr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(ie.matrix.copy(o.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),i===!0&&ie.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},p1=new yr,m1=new En;m1.set(-1,0,0,0,1,0,0,0,1);function h1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,au(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function g1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?on(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):on(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v1=null;function y1(){return v1===null&&(v1=new _c(_1,16,16,k,_),v1.name=`DFG_LUT`,v1.minFilter=s,v1.magFilter=s,v1.wrapS=n,v1.wrapT=n,v1.generateMipmaps=!1,v1.needsUpdate=!0),v1}var b1=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=_t;let de=0,fe=0,pe=null,me=-1,he=null,ge=new mr,_e=new mr,ve=null,ye=new F(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new mr(0,0,xe,Se),et=new mr(0,0,xe,Se),tt=!1,nt=new ol,rt=new cl,it=!1,at=!1,ot=new yr,st=new P,ct=new mr,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let j=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,M,ht,gt,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn,an,cn,un,dn,fn,pn,mn,hn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vn,!1),t.addEventListener(`webglcontextrestored`,yn,!1),t.addEventListener(`webglcontextcreationerror`,bn,!1),j===null){let t=`webgl2`;if((j=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gn()}catch(e){throw t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,bn,!1),sn(`WebGLRenderer: `+e.message),e}function gn(){pt=new xp(j),pt.init(),pn=new c1(j,pt),mt=new op(j,pt,e,pn),M=new o1(j,pt),mt.reversedDepthBuffer&&m&&M.buffers.depth.setReversed(!0),ce=j.createFramebuffer(),le=j.createFramebuffer(),ue=j.createFramebuffer(),ht=new wp(j),gt=new p_,vt=new s1(j,pt,M,gt,mt,pn,ht),yt=new bp(A),bt=new pf(j),mn=new ip(j,bt),xt=new Sp(j,bt,ht,mn),St=new Ep(j,xt,bt,mn,ht),un=new Tp(j,mt,vt),nn=new sp(gt),Ct=new f_(A,yt,pt,mt,mn,nn),Tt=new h1(A,gt),Et=new __,en=new w_(pt),cn=new rp(A,yt,M,St,x,s),an=new a1(A,St,mt),hn=new g1(j,ht,mt,M),dn=new ap(j,pt,ht),fn=new Cp(j,pt,ht),ht.programs=Ct.programs,A.capabilities=mt,A.extensions=pt,A.properties=gt,A.renderLists=Et,A.shadowMap=an,A.state=M,A.info=ht}S!==1009&&(ae=new tm(S,t.width,t.height,o,r,i));let _n=new f1(A,j);this.xr=_n,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){_n.isPresenting?on(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)sn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){on(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),M.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),M.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){M.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=C.has(t)}if(e){let e=pe.texture.type,t=w.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,j.clearBufferuiv(j.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,j.clearBufferiv(j.COLOR,0,E))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vn,!1),t.removeEventListener(`webglcontextrestored`,yn,!1),t.removeEventListener(`webglcontextcreationerror`,bn,!1),ae!==null&&ae.dispose(),cn.dispose(),Et.dispose(),en.dispose(),vt.dispose(),gt.dispose(),yt.dispose(),St.dispose(),xt.dispose(),mn.dispose(),hn.dispose(),Ct.dispose(),_n.dispose(),_n.removeEventListener(`sessionstart`,Cn),_n.removeEventListener(`sessionend`,wn),Tn.stop()};function vn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),oe=!0}function yn(){rn(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=an.enabled,n=an.autoUpdate,r=an.needsUpdate,i=an.type;gn(),ht.autoReset=e,an.enabled=t,an.autoUpdate=n,an.needsUpdate=r,an.type=i}function bn(e){sn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xn(e){let t=e.target;t.removeEventListener(`dispose`,xn),function(e){(function(e){let t=gt.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),gt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ur(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=xt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mn.setup(i,r,s,n,c);let h,g=dn;if(c!==null&&(h=bt.get(c),(g=fn).setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*dt()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?bt.get(c).bytesPerElement:1,o=gt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Sn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,or(e,t,r),e.side=0,e.needsUpdate=!0,or(e,t,r),e.side=2):or(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),k=en.get(n),k.init(t),ie.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),se!==null&&se.updateLights(k.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&an.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Sn(o,n,t,e),r.add(o)}else Sn(i,n,t,e),r.add(i)}}),k=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=gt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let N=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new ff;Tn.setAnimationLoop(function(e){N&&N(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){N=e,_n.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},_n.addEventListener(`sessionstart`,Cn),_n.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=_n.enabled===!0&&_n.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(A,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_n.enabled===!0&&_n.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(_n.cameraAutoUpdate===!0&&_n.updateCamera(t),t=_n.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,pe),k=en.get(e,ie.length),k.init(t),k.state.textureUnits=vt.getTextureUnits(),ie.push(k),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,wt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),O=Et.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,_n.enabled===!0&&_n.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,A.sortObjects)}En(e,t,0,A.sortObjects),O.finish(),se!==null&&se.updateLights(k.state.lightsArray),A.sortObjects===!0&&O.sort(we,Te),(ut=_n.enabled===!1||_n.isPresenting===!1||_n.hasDepthSensing()===!1)&&cn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=k.state.shadowsArray;if(an.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);ut&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(O,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),ut&&cn.render(e),er(O,e,t)}pe!==null&&fe===0&&(vt.updateMultisampleRenderTarget(pe),vt.updateRenderTargetMipmap(pe)),r&&ae.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),mn.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(k=ie[ie.length-1],vt.setTextureUnits(k.state.textureUnits),it===!0&&nn.setGlobalState(A.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()};function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=St.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ct.z,s,t)}}else a.visible&&O.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),it===!0&&nn.setGlobalState(A.clippingPlanes,n),r&&M.viewport(ge.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),d=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ye),(be=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ut&&cn.render(n);let f=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),it===!0&&nn.setGlobalState(A.clippingPlanes,r),nr(e,n,r),vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ir(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(vt.updateMultisampleRenderTarget(a),vt.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,d),A.setClearColor(ye,be),p!==void 0&&(r.viewport=p),A.toneMapping=f}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ir(o,t,n,s,l,c)}}function ir(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function or(e,t,n){t.isScene!==!0&&(t=lt);let r=gt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=yt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return lr(e,s),d}else s.uniforms=Ct.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,A),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),lr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sr(e,t,n,r,i){let a=gt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=or(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ug.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lr(e,t){let n=gt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ur(e,t,n,r,i){t.isScene!==!0&&(t=lt),vt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=pe===null?A.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:rr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=yt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=gt.get(r),y=k.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nn.numPlanes||v.numIntersection!==nn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ar(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?sr(r,t,i,s,h):or(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(M.useProgram(S.program)&&(T=w=C=!0),r.id!==me&&(me=r.id,w=!0),C||he!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(j,`projectionMatrix`,e.projectionMatrix),E.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(j,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&E.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(j,`sunShadowMap`,y.state.sunShadowMap,vt),y.state.directionalShadowMap.length>0&&E.setValue(j,`directionalShadowMap`,y.state.directionalShadowMap,vt),y.state.spotShadowMap.length>0&&E.setValue(j,`spotShadowMap`,y.state.spotShadowMap,vt),y.state.pointShadowMap.length>0&&E.setValue(j,`pointShadowMap`,y.state.pointShadowMap,vt)),i.isSkinnedMesh){E.setOptional(j,i,`bindMatrix`),E.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(j,`boneTexture`,e.boneTexture,vt))}i.isBatchedMesh&&(E.setOptional(j,i,`batchingTexture`),E.setValue(j,`batchingTexture`,i._matricesTexture,vt),E.setOptional(j,i,`batchingIdTexture`),E.setValue(j,`batchingIdTexture`,i._indirectTexture,vt),E.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(j,`batchingColorTexture`,i._colorsTexture,vt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&un.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=y1()),w){if(E.setValue(j,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&dr(O,T),a&&r.fog===!0&&Tt.refreshFogUniforms(O,a),Tt.refreshMaterialUniforms(O,r,Ce,Se,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ug.upload(j,cr(v),O,vt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ug.upload(j,cr(v),O,vt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(j,`center`,i.center),E.setValue(j,`modelViewMatrix`,i.modelViewMatrix),E.setValue(j,`normalMatrix`,i.normalMatrix),E.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];hn.update(n,S),hn.bind(n,S)}}return S}function dr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=gt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),gt.get(e.texture).__webglTexture=t,gt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=gt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=gt.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)vt.setupRenderTarget(e);else if(o.__hasExternalTextures)vt.rebindTextures(e,gt.get(e.texture).__webglTexture,gt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&gt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);vt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=gt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&vt.useMultisampledRTT(e)===!1?gt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),i){let r=gt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=gt.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=gt.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}me=-1};function fr(e){let t=gt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=fr(o);if(u.__formatReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,pn.convert(c),pn.convert(l),a)}finally{M.bindFramebuffer(j.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=gt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=M.getBoundFramebuffer(j.READ_FRAMEBUFFER);M.bindFramebuffer(j.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let f=fr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,pn.convert(u),pn.convert(d),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),M.bindFramebuffer(j.READ_FRAMEBUFFER,o);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await ln(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(p),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;vt.setTexture2D(e,0),M.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pn.convert(t.format),_=pn.convert(t.type),v;t.isData3DTexture?(vt.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(vt.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(vt.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=gt.get(e),r=gt.get(t),h=gt.get(n.__renderTarget),g=gt.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||gt.has(e)){let n=gt.get(e),r=gt.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,le),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){gt.get(e).__webglFramebuffer===void 0&&vt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?vt.setTextureCube(e,0):e.isData3DTexture?vt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?vt.setTexture2DArray(e,0):vt.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,M.reset(),mn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}};function x1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var R=(e,t,n)=>t+(n-t)*e(),S1=(e,t)=>t[Math.min(t.length-1,Math.floor(e()*t.length))],z=(e,t=0,n=1)=>e<t?t:e>n?n:e,B=(e,t,n)=>e+(t-e)*n,V=(e,t,n)=>{let r=z((n-e)/(t-e));return r*r*(3-2*r)},H=(e,t,n,r)=>B(e,t,1-Math.exp(-n*r)),C1=48e3,w1=(e,t=C1)=>new Float32Array(Math.ceil(e*t)),T1=Math.PI*2;function E1(e,t,n=C1){let r=w1(e,n);for(let e=0;e<r.length;e++)r[e]=t()*2-1;return r}function e0(e,t,n=C1){let r=w1(e,n),i=0,a=0,o=0,s=0,c=0,l=0,u=0;for(let e=0;e<r.length;e++){let n=t()*2-1;i=.99886*i+n*.0555179,a=.99332*a+n*.0750759,o=.969*o+n*.153852,s=.8665*s+n*.3104856,c=.55*c+n*.5329522,l=-.7616*l-n*.016898,r[e]=(i+a+o+s+c+l+u+n*.5362)*.11,u=n*.115926}return r}function t0(e,t,n=C1){let r=w1(e,n),i=0,a=C1/n*.02;for(let e=0;e<r.length;e++)i=(i+a*(t()*2-1))/(1+a*.6),r[e]=i*3.5;return r}function U(e,t,n,r=.707,i=C1){let a=0,o=0,s=0,c=0,l=0,u=1/r,d=typeof n==`function`,f=e=>{let t=Math.tan(Math.PI*Math.min(.46,Math.max(5,e)/i));s=1/(1+t*(t+u)),c=t*s,l=t*c};d||f(n);for(let r=0;r<e.length;r++){d&&!(r&31)&&f(n(r/i));let p=e[r],m=p-o,h=s*a+c*m,g=o+c*a+l*m;a=2*h-a,o=2*g-o,e[r]=t===`low`?g:t===`band`?u*h:p-u*h-g}return e}function n0(e,t,n=C1){let r=t(0);for(let i=0;i<e.length;i+=16){let a=t((i+16)/n);for(let t=0;t<16&&i+t<e.length;t++)e[i+t]*=r+(a-r)*t/16;r=a}return e}function r0(e,t,n=1,r=0,i=C1){let a=Math.max(0,Math.round(r*i)),o=Math.min(t.length,e.length-a);for(let r=0;r<o;r++)e[a+r]+=t[r]*n;return e}function i0(e,t){for(let n=0;n<e.length;n++)e[n]*=t;return e}function a0(e,t){for(let n=0;n<e.length;n++)e[n]=Math.tanh(e[n]*t)/Math.tanh(t);return e}var o0=e=>{let t=0;for(let n of e)for(let e=0;e<n.length;e++){let r=Math.abs(n[e]);r>t&&(t=r)}return t},s0=e=>{let t=0,n=0;for(let r of e){for(let e=0;e<r.length;e++)t+=r[e]*r[e];n+=r.length}return Math.sqrt(t/Math.max(1,n))},c0=(e,t,n=0)=>r=>(r-=n)<=0?0:r<e?Math.sin(r/e*Math.PI*.5)**2:Math.exp(-(r-e)/t),l0=(e,t,n=.5)=>r=>{let i=(r-e)/(t-e);if(i<=0||i>=1)return 0;let a=i<n?i/n:(1-i)/(1-n);return a*a*(3-2*a)};function u0(e,t,n,r,i=14,a=.15,o=C1){let s=i/(Math.PI*n),c=Math.min(e.length-Math.round(t*o),Math.round(s*6*o)),l=Math.round(t*o);if(c<=0||l<0)return;let u=Math.max(7e-4,.6/n)*o,d=0,f=1,p=Math.exp(-1/(s*o)),m=T1*n/o,h=a*m/(s*3*o);for(let t=0;t<c;t++){let n=t<u?t/u:1;e[l+t]+=Math.sin(d)*f*n*r,d+=m+h*t,f*=p}}function d0(e,t,n,r,i,a,o,s={}){for(let c=0;c<n;c++){let n=t()**+(s.bias??1),c=i*(a/i)**+n;u0(e,r(),c,o*(i/c)**+(s.tilt??.55)*(.15+.85*t()**3),(s.q??12)*(.6+.8*t()),(s.rise??.15)*t())}}function f0(e,t,n,r=!1){let i=Math.max(2,Math.round(t*n)),a=Array.from({length:i+3},()=>e());return r&&(a[i]=a[0],a[i+1]=a[1],a[i+2]=a[2]),e=>{let t=Math.min(i+.999,Math.max(0,e)/n*i),r=t|0,o=t-r,s=o*o*(3-2*o);return a[r]+(a[r+1]-a[r])*s}}function p0(e,t,n=C1){let r=Math.round(t*n),i=e.length-r,a=new Float32Array(i);a.set(e.subarray(0,i));for(let t=0;t<r;t++){let n=t/r*Math.PI*.5;a[t]=e[t]*Math.sin(n)+e[i+t]*Math.cos(n)}return a}function m0(e,t,n=`peak`,r=.0015,i=.03,a=C1){let o=t/Math.max(1e-6,n===`peak`?o0(e):s0(e)),s=Math.max(1,Math.round(r*a)),c=Math.round(i*a);for(let t of e){i0(t,o);let e=t.length;for(let e=0;e<s;e++)t[e]*=e/s;for(let n=0;n<c;n++){let r=n/c;t[e-1-n]*=r*r*(3-2*r)}}return{rate:a,ch:e}}var h0=(e,t=C1)=>U(e,`high`,24,.707,t);function g0(e,t){let n=e.length;for(let r=1,i=0;r<n;r++){let a=n>>1;for(;i&a;a>>=1)i^=a;if(i^=a,r<i){let n=e[r];e[r]=e[i],e[i]=n,n=t[r],t[r]=t[i],t[i]=n}}let r=new Float64Array(n/2),i=new Float64Array(n/2);for(let e=0;e<n/2;e++)r[e]=Math.cos(T1*e/n),i[e]=Math.sin(T1*e/n);for(let a=2;a<=n;a<<=1){let o=a>>1,s=n/a;for(let c=0;c<n;c+=a)for(let n=0,a=0;n<o;n++,a+=s){let s=c+n,l=s+o,u=e[l]*r[a]-t[l]*i[a],d=e[l]*i[a]+t[l]*r[a];e[l]=e[s]-u,t[l]=t[s]-d,e[s]+=u,t[s]+=d}}}function _0(e,t,n,r,i=C1/2,a=17){let o=1<<a,s=x1(r),c=new Float64Array(o),l=new Float64Array(o),u=new Float64Array(o/2);for(let r=1;r*e<i*.42;r++){let a=t(r,r*e);if(a<1e-4)continue;let s=r*e*o/i,c=Math.max(.8,(2**(n/1200)-1)*e*r**.85*o/i);for(let e=Math.max(1,Math.floor(s-3.5*c));e<=Math.min(o/2-1,s+3.5*c);e++){let t=(e-s)/c;u[e]+=a*Math.exp(-t*t)/Math.sqrt(c)}}for(let e=1;e<o/2;e++){if(u[e]<1e-9)continue;let t=s()*T1,n=s()*T1,r=u[e]*Math.cos(t),i=u[e]*Math.sin(t),a=u[e]*Math.cos(n),d=u[e]*Math.sin(n);c[e]=r-d,l[e]=i+a,c[o-e]=r+d,l[o-e]=-i+a}g0(c,l);let d=Float32Array.from(c),f=Float32Array.from(l),p=.18/Math.max(1e-9,s0([d,f]));return i0(d,p),i0(f,p),{rate:i,ch:[d,f],base:e}}function v0(e,t,n,r,i){let a=x1(i),o=w1(n),s=w1(n);for(let[n,r,i]of t)for(let[t,c]of[[o,-1],[s,1]]){let o=T1*e*n*(1+c*35e-5*(.5+a()))/C1,s=2*Math.cos(o),l=a()*.6,u=Math.sin(l-o),d=Math.sin(l-2*o),f=r,p=Math.exp(-1/(i*C1));for(let e=0;e<t.length;e++){let n=s*u-d;d=u,u=n,t[e]+=n*f,f*=p}}let c=Math.round(r*C1);for(let e of[o,s])for(let t=0;t<c;t++)e[t]*=Math.sin(t/c*Math.PI*.5)**2;return{...m0([o,s],.6,`peak`,.001,Math.min(.5,n*.3)),base:e}}function y0(e,t,n,r=.05){let i=w1(e),a=0,o=0;for(let e=0;e<i.length;e++){e&63||(o=o*.9+(n()-.5)*.012);let s=t(e/C1)*(1+o)/C1;(a+=s)>=1&&--a;let c=2*a-1;if(a<s){let e=a/s;c-=e+e-e*e-1}else if(a>1-s){let e=(a-1)/s;c-=e*e+e+e+1}i[e]=c+(n()*2-1)*r*4}return U(i,`low`,1900,.6)}function b0(e,t){let n=new Float32Array(e.length);for(let[r,i,a]of t)r0(n,U(e.slice(),`band`,r,a),i);return n}var x0=(e,t=.6,n=.01,r=.08)=>m0([h0(e)],t,`peak`,n,r);function S0(e,t){let n=x1(t*101+e*10),r=1.15-.45*e+.1*n(),i=e0(r,n);for(let e=0;e<i.length;e++)i[e]=i[e]*.6+(n()*2-1)*.22;let a=.92+.16*n(),o=l0(0,r,.62),s=f0(n,14,r),c=e=>e/r,l=b0(i,[[e=>(520+260*c(e))*a,.5,2.4],[e=>(1350+520*c(e))*a,1,2.6],[e=>(2500+400*c(e))*a,.55,3],[4300*a,.14,2]]);return n0(l,t=>o(t)*(1-.35*e+.6*e*s(t))),x0(U(l,`low`,5200,.6),.6,.03,.09)}function C0(e,t){let n=x1(t*103+e*10),r=1.45-.55*e+.12*n(),i=e0(r,n),a=.92+.16*n(),o=l0(0,r,.2-.06*e),s=f0(n,10,r),c=e=>e/r,l=b0(i,[[e=>(720-230*c(e))*a,1,2],[e=>(1240-260*c(e))*a,.7,2.4],[2450*a,.26,2.6]]);if(e>.6){let e=b0(y0(r,e=>(132-24*c(e))*a,n,.12),[[560,1,3],[1050,.4,4]]);n0(e,l0(.02,r*.6,.25)),r0(l,e,.07)}return n0(l,e=>o(e)*(.75+.4*s(e))),x0(U(l,`low`,4200,.6),.6,.02,.15)}function w0(e){let t=x1(5+e),n=.36,r=e?66:51,i=w1(n),a=0;for(let t=0;t<i.length;t++){let n=t/C1;a+=6.283*r*(1+.55*Math.exp(-n/.022))/C1,i[t]=(Math.sin(a)+.62*Math.sin(2*a+.5)+.34*Math.sin(3*a)+.12*Math.sin(4*a))*c0(.011,e?.05:.072)(n)}let o=U(e0(n,t),`low`,210);return n0(o,c0(.012,.04)),r0(i,o,.9),x0(i,.8,.004,.08)}var T0={a:[760,1220,2550],e:[520,1780,2500],i:[320,2200,2900],o:[480,860,2420],u:[340,760,2300]},E0=[{from:`e`,to:`i`,tune:[[0,1],[.25,1.32],[1,1.05]],sec:.52},{from:`o`,to:`i`,tune:[[0,.95],[.35,1.4],[1,1.2]],sec:.46},{from:`a`,to:`o`,tune:[[0,1.15],[.3,1.5],[.55,1.45],[1,.95]],sec:.78},{from:`u`,to:`u`,tune:[[0,1.1],[.4,1.75],[.7,1.8],[1,1.5]],sec:.7},{from:`e`,to:`o`,tune:[[0,1.25],[.35,1.3],[.42,1],[1,.92]],sec:.68},{from:`a`,to:`i`,tune:[[0,.9],[.5,1.12],[1,1.45]],sec:.5}],ev=E0.length;function tv(e){let t=E0[e%E0.length],n=x1(e*131+9),r=t.sec+.1,i=e=>{let n=Math.min(1,e/t.sec),r=0;for(;r<t.tune.length-2&&t.tune[r+1][0]<n;)r++;let[i,a]=t.tune[r],[o,s]=t.tune[r+1],c=(n-i)/(o-i),l=c*c*(3-2*c);return 172*(a+(s-a)*l)*(1+.008*Math.sin(e*34))},a=e=>n=>{let r=Math.min(1,Math.max(0,(n/t.sec-.2)/.55)),i=r*r*(3-2*r);return T0[t.from][e]+(T0[t.to][e]-T0[t.from][e])*i},o=b0(y0(r,i,n,.07),[[a(0),1,4],[a(1),1.15,6],[a(2),.6,7],[180,.05,1]]);return n0(o,l0(0,t.sec+.06,.24)),x0(U(U(o,`low`,3800,.6),`high`,260),.7,.015,.09)}var nv=e=>v0(e,[[1,1,1.5],[2.003,.3,.8],[3.01,.13,.4],[4.17,.1,.24],[5.43,.045,.12],[.5,.1,.9]],4.2,.006,21),rv=e=>v0(e,[[1,1,2.4],[1.0024,.3,2.2],[2,.24,1.5],[2.756,.1,.7],[4.07,.05,.4]],6.5,.012,22);function iv(e){let t=1.2,n=x1(23),r=w1(t);for(let i=1;i<=9;i++){let a=w1(t),o=n()*.5;for(let t=0;t<a.length;t++)o+=6.283*e*i/C1,a[t]=Math.sin(o)*Math.exp(-t/C1*(3.2+3.4*i));r0(r,a,1/i**1.5)}return{...m0([r],.6,`peak`,.006,.3),base:e}}var av=(e,t,n=.16)=>t.reduce((t,r,i)=>t+Math.exp(-(Math.log(e/r)**2)/(2*n*n))/(1+i*.7),0),ov=e=>_0(e,(e,t)=>1/e**1.02*Math.exp(-t/2300),17,31),sv=e=>_0(e,(e,t)=>1/e**.8*(.05+av(t,[620,1050,2600]))*Math.exp(-t/4200),24,32),cv=e=>_0(e,(e,t)=>([0,1,.5,.05,.34,.03,.12,.02,.1][e]??0)*Math.exp(-t/5200),11,33);function lv(e,t,n,r,i,a,o){let s=x1(o),c=[0,1].map(o=>{let c=w1(e),l=e=>e<t?0:Math.min(1,(e-t)/n);[[`low`,420,.6],[`band`,1100,.5],[`high`,2800,.6]].forEach(([n,a,o],u)=>{let d=U(E1(e,s),n,a,o);n===`high`&&U(d,`low`,7e3,.6);let f=s0([d]);n0(d,e=>l(e)**1.5*Math.exp(-6.9*Math.max(0,e-t)/r[u])),r0(c,d,i[u]/f)});for(let[e,t]of a){let n=U(E1(.09,s),`low`,1400,.6);n0(n,e=>Math.sin(Math.min(1,e/.09)*Math.PI)**2),r0(c,n,t*i[1]*3,e+o*.013)}return U(c,`high`,70),n0(c,t=>Math.min(1,(e-t)/.4)),c}),l=0;for(let e of c)for(let t=0;t<e.length;t++)l+=e[t]*e[t];let u=1/Math.sqrt(l/2);return c.forEach(e=>i0(e,u)),{rate:C1,ch:c}}var uv=()=>lv(2.6,.018,.03,[2.3,1.7,.8],[.5,.75,.2],[[.17,.5],[.29,.34],[.46,.2]],61),dv=()=>lv(6.5,.035,.16,[5.2,6.4,3.4],[.4,1,.2],[],62),fv=e=>[e(0),e(1)],pv=(e,t=C1)=>{let n=.18/s0(e);return e.forEach(e=>i0(e,n)),{rate:t,ch:e}},mv=()=>{let e=x1(11),t=C1/2;return pv(fv(()=>p0(U(U(t0(13.5,e,t),`high`,42,.707,t),`low`,260,.6,t),1.5,t)),t)},hv=()=>{let e=x1(12);return pv(fv(()=>p0(U(e0(11.2,e),`high`,70),1.2)))},gv=()=>{let e=x1(13),t=12.3;return pv(fv(()=>{let n=U(e0(t,e),`band`,330,.5),r=U(e0(t,e),`band`,900,.6),i=U(t0(t,e),`high`,45),a=f0(e,5,t),o=f0(e,11,t),s=f0(e,2.3,t);return n0(n,e=>.45+.9*a(e)**1.6),n0(r,e=>.3+1.1*o(e)**2),n0(i,e=>.5+.8*s(e)),p0(r0(r0(n,r,.62),i,.5),1.3)}))},_v=()=>{let e=x1(14),t=9.1;return pv(fv(()=>{let n=U(U(E1(t,e),`high`,1900,.6),`low`,7200,.6),r=f0(e,7,t);n0(n,e=>.1+.16*r(e)**2);let i=w1(t);return d0(i,e,15e3,()=>e()*9.08,900,8200,.5,{q:7,bias:.55,rise:.1,tilt:-.25}),p0(U(r0(n,i),`low`,8200,.6),.5)}))},vv=()=>{let e=x1(15),t=10.4,n=C1/2;return pv(fv(()=>{let r=w1(t,n);for(let t=0;t<16;t++){let t=e()*9.3,i=5+e()*14,a=170+e()*380;for(let o=0;o<i;o++)u0(r,t+o/i*.9+e()*.05,a*(.8+.5*e()+.4*o/i),.3+e()*.6,9+e()*8,.35,n)}return p0(r0(r,U(t0(t,e,n),`band`,190,.8,n),.1),.4,n)}),n)},yv=[.4,.9,1.7,3.2];function bv(e,t){let n=yv[e],r=x1(t*97+e),i=Math.min(4.2,1.3+1.05*n),a=46+78/(.45+n),o=4+Math.round(3*n),s=.03+.045*n,c=Array.from({length:o},(e,t)=>({t:.004+(t?r()**1.4*s:0),a:t?.25+.6*r():1,pan:r()})),l=U(U(t0(i,r),`low`,a*3.2),`high`,32),u=w1(i),d=0;for(let e=0;e<u.length;e++){let t=e/C1,r=a*(1+.9*Math.exp(-t/.045));d+=r*6.283/C1,u[e]=Math.sin(d)*c0(.012+.006*n,.09+.12*n,.004)(t)}return n0(l,c0(.014+.016*n,.16+.22*n,.004)),i0(u,.08+.1*n),r0(u,l,1.6),a0(u,1.5),m0(fv(e=>{let t=w1(i);for(let i of c){let a=U(U(E1(.16,r),`band`,2500/(.7+.55*n)*(.7+.6*r()),.7),`low`,5200);n0(a,c0(.0016+.001*n,.012+.012*n)),r0(t,a,i.a*(e?.45+.55*i.pan:1-.55*i.pan)*(1.35-.12*n),i.t)}let a=E1(i,r),o=f0(r,9,i),s=c0(.05+.07*n,.26+.27*n,.012);U(a,`low`,e=>420+4300/(.65+.4*n)*Math.exp(-e/(.22+.2*n)),.6),U(a,`high`,90),n0(a,e=>s(e)*(.45+.8*o(e))),r0(t,a,.95+.12*n);let l=U(e0(i,r),`band`,e=>150+520*Math.exp(-e/.5)/(.6+.4*n),.6);n0(l,c0(.09+.08*n,.35+.34*n,.01)),r0(t,l,2.1+.6*n);let d=w1(i);return d0(d,r,Math.round(320+260*n),()=>.06+(i-.2)*r()**2.2,420,5200,.3,{q:10,bias:.9}),r0(t,d,.4),h0(r0(t,u,.5+.2*n))}),.9,`peak`,.0015,.5)}function xv(e,t){let n=x1(t*31+e),r=.8+.5*e;return m0(fv(()=>{let t=w1(r),i=U(U(E1(r,n),`low`,e=>1300+5200*Math.exp(-e/.09),.6),`high`,260),a=f0(n,22,r),o=c0(.008+.006*e,.07+.06*e);n0(i,e=>o(e)*(.5+.7*a(e))),r0(t,i,.6);let s=U(e0(r,n),`band`,e=>260+260*Math.exp(-e/.1),.8);return n0(s,c0(.02,.1+.07*e)),r0(t,s,1.1),u0(t,.03+n()*.02,210-34*e,.42,5,.6),d0(t,n,30+40*e,()=>.03+(r-.15)*n()**1.7,480,3600,.2,{q:13}),h0(t)}),.8)}function Sv(e,t){let n=x1(t*113+e.length*7),r=e=>l0(0,.1,.22)(e)+.75*l0(.09,.27,.35)(e);if(e===`dry`){let e=.36,t=w1(e);return u0(t,.006,82,.5,3.2,0),m0(fv(()=>{let i=U(U(E1(e,n),`band`,1150,.5),`low`,3400);n0(i,e=>r(e)*.42);for(let e=0;e<150;e++){let e=n()<.55?n()*.085:.1+n()*.14,t=U(E1(.006,n),`band`,1200+3300*n(),1.1);n0(t,l0(0,.0055,.2)),r0(i,t,(.25+n()**3*.9)*r(e+.012)*.6,e)}return h0(r0(U(i,`low`,4600),t,.42))}),.7,`peak`,.004,.05)}if(e===`wet`){let e=.42,t=w1(e);return u0(t,.004,96,.7,3.4,0),m0(fv(()=>{let r=U(U(E1(e,n),`band`,720,.7),`low`,2600),i=c0(.004,.026),a=l0(.12,.3,.6);return n0(r,e=>.8*i(e)+.22*a(e)),d0(r,n,9,()=>.12+n()*.16,320,1500,.24,{q:7,rise:.7}),h0(r0(r,t,.6))}),.7,`peak`,.003,.06)}let i=.95;return m0(fv(()=>{let e=U(e0(i,n),`band`,e=>260+800*l0(0,.62,.45)(e),.8),t=f0(n,16,i),r=l0(0,.66,.32);n0(e,e=>r(e)*(.45+.9*t(e)));let a=U(U(E1(i,n),`high`,1500),`low`,5200);return n0(a,e=>.16*l0(.02,.4,.25)(e)*(.3+t(e))),r0(e,a),d0(e,n,26,()=>.05+n()*.7,330,2300,.24,{q:11,rise:.4}),h0(e)}),.75,`peak`,.012,.15)}function Cv(e,t){let n=x1(t*29+(e?1e3:0)),r=e?.95:1.25,i=e?.03:.05,a=e?.5:.8;return m0(fv(()=>{let t=U(e0(r,n),`band`,t=>(e?330:260)+(e?760:480)*l0(i,a,.55)(t),.85),o=f0(n,12,r),s=l0(i,a,.5);n0(t,e=>s(e)*(.5+.8*o(e))),i0(t,.9);let c=U(U(E1(.3,n),`high`,e?700:1100),`low`,e?5200:3800);return n0(c,c0(.005,e?.05:.022)),r0(t,c,e?.42:.14),u0(t,.012,(e?230:320)*(.85+.3*n()),e?.4:.3,5,.9),d0(t,n,e?22:9,()=>a*.6+n()*(r-a*.6-.15),700,3200,.15,{q:16,rise:.25}),h0(t)}),.75,`peak`,.004,.12)}var wv=(e,t,n)=>Array.from({length:t},(t,r)=>[`${e}${r}`,()=>n(r+1)]),Tv=[[`airSpace`,uv],[`low`,mv],[`air`,hv],[`churn`,gv],[`foam`,_v],[`dreamSpace`,dv],[`warm-lo`,()=>ov(98)],[`choir-lo`,()=>sv(131)],[`warm-hi`,()=>ov(247)],[`glass-hi`,()=>cv(330)],[`choir-hi`,()=>sv(311)],[`bell-lo`,()=>rv(440)],[`bell-hi`,()=>rv(988)],[`glass-lo`,()=>nv(494)],[`glass-top`,()=>nv(1109)],[`pluck`,()=>iv(247)],...wv(`stepDry`,6,e=>Sv(`dry`,e)),...wv(`stepWet`,5,e=>Sv(`wet`,e)),...wv(`stepWade`,5,e=>Sv(`wade`,e)),...wv(`cricket`,5,function(e){let t=x1(e*41),n=3650+750*t(),r=3+ +(t()<.3),i=w1(.06*r+.1),a=0;for(let e=0;e<i.length;e++){let t=e/C1,o=0;for(let e=0;e<r;e++)o+=l0(.01+e*.058,.045+e*.058,.35)(t)*(.7+.3*e/r);a+=6.283*n*(1+.004*Math.sin(t*40))/C1,i[e]=Math.sin(a)*o*(.72+.28*Math.sin(1193.77*t))}return m0([i],.5,`peak`,.003,.01)}),...wv(`trill`,2,function(e){let t=x1(e*43),n=3.4,r=2150+240*t(),i=w1(n),a=l0(0,n,.4),o=0;for(let e=0;e<i.length;e++){let t=e/C1;o+=6.283*r/C1,i[e]=Math.sin(o)*a(t)*(.5-.5*Math.cos(6.283*27*t))**1.5}return m0([i],.5,`peak`,.05,.3)}),...wv(`bird`,7,function(e){let t=x1(e*47+2),n=2+Math.floor(t()*4),r=2050+1100*t(),i=[],a=.03;for(let e=0;e<n;e++){let e=.07+.15*t(),n=r*2**(Math.round((t()-.4)*7)/12);i.push({at:a,d:e,a:n,b:n*2**((t()-.45)*.45),w:t()<.3?.03:.006}),a+=e+.035+.09*t()}let o=w1(a+.15);for(let e of i){let t=0,n=Math.round(e.d*C1),r=Math.round(e.at*C1),i=l0(0,e.d,.4);for(let a=0;a<n;a++){let n=a/C1,s=n/e.d,c=e.a+(e.b-e.a)*s*s*(3-2*s);t+=6.283*c*(1+e.w*Math.sin(6.283*31*n))/C1,o[r+a]+=(Math.sin(t)+.12*Math.sin(2*t))*i(n)}}return m0([o],.5,`peak`,.004,.05)}),...[0,1,2,3].flatMap(e=>wv(`impact${e}-`,e<2?3:2,t=>bv(e,t))),...wv(`runup`,3,function(e){let t=x1(e*71+3),n=5.2;return m0(fv(()=>{let e=U(e0(n,t),`band`,e=>380+900*l0(0,2.4,.4)(e),.5),r=f0(t,6,n),i=l0(0,2.9,.36);n0(e,e=>i(e)*(.6+.6*r(e)));let a=w1(n);d0(a,t,3600,()=>.35+4.6000000000000005*(.25+.75*t())*t()**.45*.98,1500,7800,.3,{q:9}),n0(a,l0(.2,n,.36)),r0(e,a,.5);let o=U(U(E1(n,t),`high`,2400),`low`,7e3);return n0(o,e=>.1*l0(.3,5,.34)(e)),h0(r0(e,o))}),.7,`peak`,.05,.6)}),...wv(`strokeSoft`,5,e=>Cv(!1,e)),...wv(`strokeHard`,4,e=>Cv(!0,e)),...wv(`lap`,5,function(e){let t=x1(e*57+5);return m0(fv(()=>{let e=U(e0(.75,t),`band`,e=>420+500*l0(0,.4,.4)(e),.9);return n0(e,l0(0,.42+t()*.2,.3)),i0(e,.22),d0(e,t,9,()=>.05+t()*.42,260,950,.34,{q:8,rise:.5}),h0(e)}),.7,`peak`,.01,.15)}),...wv(`knock`,3,function(e){let t=x1(e*17),n=.4,r=.93+.14*t(),i=w1(n);for(let[e,t,n]of[[158,1,11],[287,.5,13],[431,.22,12]])u0(i,.002,e*r,t,n,0);let a=U(E1(n,t),`low`,1500);return n0(a,c0(.002,.012)),r0(i,a,.4),m0([h0(i)],.7,`peak`,.002,.05)}),...wv(`splashS`,3,e=>xv(0,e)),...wv(`splashM`,3,e=>xv(1,e)),...wv(`splashL`,2,e=>xv(2,e)),...wv(`plunge`,2,function(e){let t=x1(e*83),n=1.7;return m0(fv(()=>{let e=U(E1(n,t),`low`,e=>170+4200*Math.exp(-e/.085),.7);U(e,`high`,60),n0(e,c0(.012,.16)),i0(e,.7);let r=U(t0(n,t),`band`,e=>210-90*Math.min(1,e),.8);n0(r,l0(.03,1.3,.2)),r0(e,r,1.9);for(let n=0;n<26;n++){let n=.12+1.15*t()**1.3;u0(e,n,210+520*t()*(1.2-.5*n),.24*(1.4-n),10,.5)}return h0(e)}),.8,`peak`,.004,.3)}),...wv(`emerge`,2,function(e){let t=x1(e*89),n=1.9;return m0(fv(()=>{let e=U(U(E1(n,t),`low`,e=>500+5600*l0(0,1.2,.18)(e),.6),`high`,420),r=f0(t,18,n),i=c0(.07,.24);return n0(e,e=>i(e)*(.4+.9*r(e))),i0(e,.55),d0(e,t,70,()=>.06+1.6*t()**1.8,520,3600,.3,{q:14,rise:.25}),h0(e)}),.7,`peak`,.01,.2)}),...wv(`pass`,2,function(e){let t=x1(e*91),n=2.6;return m0(fv(()=>{let e=U(U(t0(n,t),`low`,e=>90+330*l0(0,1.9,.42)(e),.8),`high`,30),r=f0(t,7,n),i=l0(0,2.3,.36);return n0(e,e=>i(e)*(.65+.6*r(e))),d0(e,t,34,()=>.5+1.6*t(),190,620,.08,{q:9,rise:.4}),h0(e)}),.8,`peak`,.05,.4)}),...wv(`spray`,4,function(e){let t=x1(e*23),n=1.4;return m0(fv(()=>{let e=U(U(E1(n,t),`band`,e=>1500+2100*l0(0,.5,.35)(e),.55),`low`,6400),r=f0(t,30,n),i=l0(0,.62,.26);n0(e,e=>i(e)*(.5+.7*r(e))),i0(e,.6);let a=U(e0(n,t),`band`,480,.7);return n0(a,l0(0,.5,.3)),r0(e,a,.7),d0(e,t,130,()=>.32+.85*t()**1.4,1200,6e3,.2,{q:9}),h0(e)}),.7,`peak`,.012,.25)}),...wv(`thud`,2,function(e){let t=x1(e*19),n=1.1,r=w1(n),i=0;for(let e=0;e<r.length;e++){let t=e/C1;i+=6.283*(54+62*Math.exp(-t/.03))/C1,r[e]=(Math.sin(i)+.3*Math.sin(2*i))*c0(.005,.1)(t)}return a0(r,1.6),m0(fv(()=>{let e=r.slice(),i=U(e0(n,t),`low`,e=>260+2400*Math.exp(-e/.05),.7);return n0(i,c0(.004,.13)),i0(e,.5),r0(e,i,3),d0(e,t,14,()=>.06+.6*t(),260,1300,.16,{q:9,rise:.4}),h0(e)}),.85,`peak`,.002,.2)}),...wv(`blow`,4,function(e){let t=x1(e*37);return m0(fv(()=>{let e=w1(1.2),n=6+t()*8,r=190+260*t();for(let i=0;i<n;i++)u0(e,.03+i/n*.75+t()*.04,r*(.75+.6*t()+.35*i/n),.35+.6*t(),9,.4);return h0(U(e,`low`,900))}),.7,`peak`,.004,.2)}),[`deepBubbles`,vv],...wv(`inSoft`,3,e=>S0(.1,e)),...wv(`exSoft`,3,e=>C0(.1,e)),...wv(`inHard`,3,e=>S0(.9,e)),...wv(`exHard`,3,e=>C0(.9,e)),...wv(`gasp`,3,function(e){let t=x1(e*107),n=.72+.12*t(),r=E1(n,t),i=.94+.12*t(),a=e=>Math.min(1,e/n),o=b0(r,[[e=>(620+520*a(e))*i,.8,2.6],[e=>(1450+700*a(e))*i,1,2.8],[e=>(2600+500*a(e))*i,.5,3]]),s=b0(y0(n,e=>(255+150*a(e))*i,t,.3),[[820,1,3],[1750,.7,4]]);n0(s,l0(.03,n*.8,.5)),r0(o,s,.1);let c=l0(0,n,.42),l=f0(t,20,n);return n0(o,e=>c(e)*(.8+.35*l(e))),x0(U(o,`low`,5e3,.6),.7,.012,.07)}),...wv(`cough`,3,function(e){let t=x1(e*109),n=2+Math.floor(t()*2),r=w1(.5*n+.5),i=.02;for(let e=0;e<n;e++){let n=.3+.1*t(),a=1-.22*e,o=.92+.16*t(),s=U(E1(n,t),`low`,3600);n0(s,e=>c0(.007,.045)(e)+.3*l0(.05,n,.3)(e));let c=y0(n,e=>(188-170*e)*o,t,.5);n0(c,e=>c0(.02,.07)(e)),r0(s,c,.55);let l=b0(s,[[640*o,1,2.2],[1320*o,.75,2.6],[2500*o,.3,2.6],[240,.5,1.4]]);n0(l,l0(-.012,n,.1)),r0(r,l,a,i),d0(r,t,7,()=>i+.05+t()*.2,380,1300,.05,{q:6,rise:.8}),i+=n+.04+.1*t()}return x0(r,.7,.004,.12)}),[`heart0`,()=>w0(0)],[`heart1`,()=>w0(1)],[`ring`,function(){let e=[w1(4),w1(4)],t=[[3520,1],[3522.5,.7],[4711.25,.22]];for(let[n,r]of e.entries())for(let[e,i]of t)for(let t=0;t<r.length;t++)r[t]+=i*.2*Math.sin(6.2831853*e*t/C1+n*1.3);return{rate:C1,ch:e}}],...Array.from({length:ev},(e,t)=>[`call${t}`,()=>tv(t)])],Ev=class{have=new Map;groups=new Map;wait=new Map;next=0;last=new Map;dead=!1;worker=null;finish;ready=new Promise(e=>{this.finish=e});times={};constructor(e=!0){for(let[e]of Tv){let t=e.replace(/\d+$/,``);t!==e&&this.groups.set(t,[...this.groups.get(t)??[],e])}e&&this.hire()}get done(){return this.next/Tv.length}hire(){let e,t=()=>{this.worker?.terminate(),this.worker=null,this.idle()};try{e=this.worker=new Worker(new URL(`/surfgame/assets/draw.worker-CNp8PMVG.js`,``+import.meta.url),{type:`module`})}catch{this.idle();return}e.onerror=e=>{e.preventDefault(),this.worker&&t()},e.onmessage=t=>{if(this.dead)return;let{i:n,clip:r,ms:i}=t.data;this.next=n+1,this.keep(Tv[n][0],r,i),this.next===Tv.length&&(e.terminate(),this.worker=null,this.finish())}}idle(){let e=()=>{if(this.dead)return;let e=performance.now();do if(!this.one()){this.finish();return}while(performance.now()-e<6);t()},t=()=>`requestIdleCallback`in globalThis?requestIdleCallback(e,{timeout:120}):setTimeout(e,12);t()}one(){let e=Tv[this.next];if(!e)return!1;this.next++;let t=performance.now(),n=e[1]();return this.keep(e[0],n,performance.now()-t),this.next<Tv.length}keep(e,t,n){let r=new AudioBuffer({length:t.ch[0].length,numberOfChannels:t.ch.length,sampleRate:t.rate}),i={buf:r,base:t.base??0};t.ch.forEach((e,t)=>r.copyToChannel(e,t)),this.times[e]=n,this.have.set(e,i),this.wait.get(e)?.forEach(e=>e(i)),this.wait.delete(e)}when(e,t){let n=this.have.get(e);n?t(n):this.wait.set(e,[...this.wait.get(e)??[],t])}get(e){return this.have.get(e)??null}any(e){let t=this.groups.get(e);if(!t)return this.get(e);let n=Math.floor(Math.random()*t.length);return t.length>1&&n===this.last.get(e)&&(n=(n+1)%t.length),this.last.set(e,n),this.get(t[n])}dispose(){this.dead=!0,this.worker?.terminate(),this.worker=null,this.have.clear(),this.wait.clear()}},W={master:1.3,ceiling:.86,bedLow:.27,bedMid:.17,bedAir:.03,waveLow:.7,waveRoar:.78,waveFoam:.6,impact:1,swell:.34,shoreWash:.34,runup:.34,wind:.22,crickets:.05,birds:.036,lap:.15,step:.22,wade:.23,stroke:.26,strokeHard:.58,mount:.46,splash:.54,plunge:.55,emerge:.5,pass:.85,hiss:.23,chatter:.25,spray:.27,sprayBurst:.5,tube:.55,breath:.26,heart:.62,ring:.02,cough:.42,gasp:.5,under:.3,tumble:.95,bubbles:.26,tones:.15,call:.24,thud:1.05,music:.8,pad:.12,bells:.13,bass:.1,pulse:.06},ey={underHz:430,dazedHz:3e3,tubeHz:2600,focusHz:5200,roarLowerWithSize:.45},ty={beach:.62,wading:.5,paddle:.42,waiting:.12,foam:.5,ride:.85,tube:.5,rest:.3,float:.12,done:.9},G=class{p;eps;at;constructor(e,t=0,n=.012){this.p=e,this.eps=n,e.value=t,this.at=t}to(e,t,n){Math.abs(e-this.at)<=Math.max(Math.abs(this.at),Math.abs(e))*this.eps+1e-6||(this.at=e,this.p.setTargetAtTime(e,n,t))}get value(){return this.at}},ny=(e,t,n)=>{let r=e.createGain();return r.gain.value=t,n&&r.connect(n),r},ry=(e,t,n,r,i,a=0)=>{let o=e.createBiquadFilter();return o.type=t,o.frequency.value=n,o.Q.value=r,o.gain.value=a,i&&o.connect(i),o},iy=-3.01,ay=class{src=null;rate=null;want=1;gone=!1;constructor(e,t,n,r,i=1){this.want=i,t.when(n,t=>{if(this.gone)return;let n=this.src=e.createBufferSource();n.buffer=t.buf,n.loop=!0,this.rate=new G(n.playbackRate,this.want,.004),n.connect(r),n.start(e.currentTime,Math.random()*t.buf.duration)})}speed(e,t,n){this.want=e,this.rate?.to(e,t,n)}stop(){this.gone=!0;try{this.src?.stop()}catch{}this.src?.disconnect()}},oy=class{c;yieldSec;ch=[];played=0;dropped=0;constructor(e,t,n,r,i,a=.006){this.c=e,this.yieldSec=a;for(let a=0;a<t;a++){let t=e.createStereoPanner(),a=ny(e,0,t),o=ry(e,`lowpass`,2e4,iy,a),s=ny(e,0,r),c=ny(e,0,i);t.connect(n),t.connect(s),t.connect(c),this.ch.push({cut:o,amp:a,pan:t,air:s,dream:c,until:0,prio:0,src:null})}}play(e,t){if(!e||t.gain<4e-4)return null;let n=this.c.currentTime,r=t.prio??t.gain,i=null,a=!1;for(let e of this.ch){if(e.until<=n){i=e,a=!0;break}(!i||e.prio<i.prio)&&(i=e)}let o=i;if(!a&&o.prio>r)return this.dropped++,null;let s=n+.004+(t.delay??0),c=o.amp.gain,l=t.rate??1;for(let e of[c,o.cut.frequency,o.pan.pan,o.air.gain,o.dream.gain])e.cancelScheduledValues(n);if(!a){let e=this.yieldSec;c.setTargetAtTime(0,n,e);try{o.src?.stop(n+e*7)}catch{}s=Math.max(s,n+e*7+.004)}if(t.hold){let[e,n,r]=t.hold;c.setValueAtTime(0,s),c.setTargetAtTime(t.gain,s,e/3),c.setTargetAtTime(0,s+e+n,r/4.5),o.until=s+e+n+r+.1}else c.setValueAtTime(t.gain,s),o.until=s+e.buf.duration/l+.02;o.cut.frequency.setValueAtTime(z(t.cut??2e4,60,2e4),s),o.pan.pan.setValueAtTime(z(t.pan??0,-1,1),s),o.air.gain.setValueAtTime(t.air??0,s),o.dream.gain.setValueAtTime(t.dream??0,s);let u=this.c.createBufferSource();return u.buffer=e.buf,u.playbackRate.value=l,u.connect(o.cut),t.hold?(u.loop=!0,u.start(s,Math.random()*e.buf.duration),u.stop(o.until)):u.start(s),u.onended=()=>u.disconnect(),o.src=u,o.prio=r,this.played++,u}hush(e){let t=this.c.currentTime;for(let n of this.ch)if(n.until>t){n.amp.gain.cancelScheduledValues(t),n.amp.gain.setTargetAtTime(0,t,e/4);try{n.src?.stop(t+e*1.5)}catch{}n.until=Math.min(n.until,t+e*1.5)}}get busy(){let e=this.c.currentTime;return this.ch.filter(t=>t.until>e).length}};function sy(e,t,n,r,i){let a=e.createConvolver(),o=ny(e,1,a),s=ny(e,i,r);return a.normalize=!1,a.connect(s),t.when(n,t=>{t.buf.sampleRate===e.sampleRate&&(a.buffer=t.buf)}),{inp:o,out:s}}var cy=class{world;near;body;under;tones;music;musicSend;air;dream;worldAmp;cut1;cut2;nearAmp;musicAmps;musicVols;underAmp;underCut;dreamAmp;all;volume;gate;same;cross;tap;constructor(e,t){let n=ny(e,1,e.destination),r=ny(e,0,n);this.volume=new G(n.gain,1),this.gate=new G(r.gain,0);let i=e.createWaveShaper(),a=4097,o=new Float32Array(a),s=W.ceiling,c=.62;for(let e=0;e<a;e++){let t=(e/4096*2-1)*4,n=Math.abs(t);o[e]=Math.sign(t)*(n<c?n:c+(s-c)*Math.tanh((n-c)/(s-c)))}i.curve=o,i.connect(r);let l=ny(e,.25,i),u=e.createDynamicsCompressor();u.threshold.value=-15,u.knee.value=12,u.ratio.value=4,u.attack.value=.006,u.release.value=.28;let d=ny(e,10**-.3375*1.12,l);u.connect(d);let f=ny(e,W.master,u);this.all=new G(f.gain,W.master);let p=e.createChannelMerger(2),m=e.createChannelSplitter(2),h=ny(e,1,m);p.connect(f),h.channelCount=2,h.channelCountMode=`explicit`;let g=(t,n,r)=>{let i=e.createGain();return m.connect(i,t),i.connect(p,0,n),new G(i.gain,r)};this.same=[g(0,0,1),g(1,1,1)],this.cross=[g(0,1,0),g(1,0,0)];let _=ry(e,`lowpass`,2e4,iy,h),v=ry(e,`lowpass`,2e4,iy,_);this.cut1=new G(v.frequency,2e4),this.cut2=new G(_.frequency,2e4),this.world=ny(e,1,v),this.worldAmp=new G(this.world.gain,1),this.near=ny(e,1,v),this.nearAmp=new G(this.near.gain,1),this.tones=ny(e,1,v),this.body=ny(e,1,h);let y=ry(e,`lowpass`,700,iy,h),b=ry(e,`lowpass`,900,iy,y);this.under=ny(e,1,b),this.underAmp=new G(this.under.gain,1),this.underCut=new G(y.frequency,700),this.air=sy(e,t,`airSpace`,this.world,.8),this.dream=sy(e,t,`dreamSpace`,v,.9),this.dreamAmp=new G(this.dream.out.gain,.9);let x=ny(e,1,h),S=ny(e,1,this.dream.inp);this.music=ny(e,0,x),this.musicSend=ny(e,0,S),this.musicVols=[new G(x.gain,1),new G(S.gain,1)],this.musicAmps=[new G(this.music.gain,0),new G(this.musicSend.gain,0)],this.tap=`createAnalyser`in e?e.createAnalyser():null,this.tap&&(this.tap.fftSize=2048,r.connect(this.tap))}musicLevel(e,t,n){for(let r of this.musicAmps)r.to(e,t,n)}musicVolume(e,t,n){for(let r of this.musicVols)r.to(e,t,n)}width(e,t,n){for(let r of this.same)r.to(.5+e/2,t,n);for(let r of this.cross)r.to(Math.max(0,.5-e/2),t,n)}},ly=(e,t,n)=>{let r=t-e.x,i=n-e.z;return z((r*e.cos+i*e.sin)/(Math.hypot(r,i)+1.5),-1,1)*.92},uy=512,dy=2,fy=5,py=4,my=class{l=0;r=0;clear(){this.l=this.r=0}put(e,t){let n=.5+.5*t;this.r+=e*n,this.l+=e*(1-n)}get sum(){return this.l+this.r}},hy=()=>({id:-1,low:new my,roar:new my,foam:new my,near:1e9,dist:0,H:0,behind:0}),gy=class{wave=-1;level=0;g=[];roarCut;lowCut;foamCut;loops;constructor(e,t,n,r){let i=t=>{let i=e.createChannelSplitter(2),a=e.createChannelMerger(2),o=ny(e,0),s=ny(e,0);t.connect(i),i.connect(o,0),i.connect(s,1),o.connect(a,0,0),s.connect(a,0,1),a.connect(n),a.connect(r),this.g.push(new G(o.gain,0),new G(s.gain,0))},a=ry(e,`lowpass`,160,iy),o=ry(e,`lowpass`,1500,iy),s=ry(e,`lowpass`,7e3,iy),c=ry(e,`highpass`,90,iy,o);i(a),i(o),i(s),this.lowCut=new G(a.frequency,160),this.roarCut=new G(o.frequency,1500),this.foamCut=new G(s.frequency,7e3),this.loops=[new ay(e,t,`low`,a),new ay(e,t,`churn`,c),new ay(e,t,`foam`,s)]}set(e,t,n){let r=[0,0,0,0,0,0];if(this.level=0,e){let i=(e,t)=>{let n=Math.sqrt(e)*t;return n/(1+.55*n)};r[0]=i(e.low.l,W.waveLow*1.5*B(.55,1.15,z(e.H/3))),r[1]=i(e.low.r,W.waveLow*1.5*B(.55,1.15,z(e.H/3))),r[2]=i(e.roar.l,W.waveRoar*1.15),r[3]=i(e.roar.r,W.waveRoar*1.15),r[4]=i(e.foam.l,W.waveFoam*2.6),r[5]=i(e.foam.r,W.waveFoam*2.6);let a=1+.55*Math.exp(-e.near/7);for(let e=2;e<6;e++)r[e]*=a;this.level=r[2]+r[3];let o=Math.exp(-e.dist/75),s=z(e.H/3),c=1-.35*e.behind;this.roarCut.to((420+3900*o)*(1.2-.45*s)*c,.12,n),this.foamCut.to((900+9500*Math.exp(-Math.min(e.dist,e.near)/28))*B(1,c,.5),.12,n),this.lowCut.to(B(210,95,s),.2,n);let l=(1.12-ey.roarLowerWithSize*s)*B(.8,1,t);this.loops[0].speed(l,.3,n),this.loops[1].speed(l,.3,n),this.loops[2].speed(B(1.1,.8,s)*B(.8,1,t),.3,n)}this.g.forEach((e,t)=>e.to(r[t]<8e-4?0:r[t],r[t]>e.value?[.16,.16,.3,.3,.22,.22][t]:.18,n))}stop(){this.loops.forEach(e=>e.stop())}},_y=class{c;bank;desk;voices;loud=0;coming=0;nearest=1e9;shore=0;scans=Array.from({length:12},hy);used=0;seats;rest=hy();landed=new Map;pend=new Map;lastHit=new Map;began=new Set;bed;swell;wash;wind;loops=[];t=Math.random()*100;tick=0;fizz=0;washing=0;wasNear=0;crowd=0;crowdAt=0;known=0;nextLap=2;nextChirp=[];nextBird=3;nextTrill=5;nextRun=1;chirpers=Array.from({length:4},(e,t)=>({x:[-26,14,38,-9][t],z:[24,31,19,44][t],rate:[1.02,.94,1.07,.89][t],every:[.62,.71,.57,.83][t],v:t,rest:0}));look=`night`;constructor(e,t,n,r){this.c=e,this.bank=t,this.desk=n,this.voices=r;let i=n.world,a=(n,r,i=1)=>{let a=new ay(e,t,n,r,i);return this.loops.push(a),a},o=ny(e,.16,n.air.inp);this.seats=Array.from({length:py},()=>new gy(e,t,i,o));let s=ny(e,0,i),c=ry(e,`lowpass`,130,iy,s);a(`low`,c,.8);let l=e.createChannelMerger(2),u=e.createChannelSplitter(2),d=ny(e,0),f=ny(e,0),p=ry(e,`highpass`,150,iy,ry(e,`lowpass`,620,iy,u));u.connect(d,0),u.connect(f,1),d.connect(l,0,0),f.connect(l,0,1),l.connect(i),l.connect(o),a(`churn`,p,.7);let m=ny(e,0,i);a(`air`,ry(e,`bandpass`,2300,.4,m),.9),this.bed={low:new G(s.gain),lowCut:new G(c.frequency,130),mid:[new G(d.gain),new G(f.gain)],air:new G(m.gain)};let h=ny(e,0),g=e.createStereoPanner(),_=ry(e,`bandpass`,80,.9,h),v=ny(e,0,h),y=ry(e,`bandpass`,230,.8,v);h.connect(g),g.connect(i),a(`low`,_,1.1),a(`churn`,y,.6),this.swell={amp:new G(h.gain),body:new G(v.gain),hz:new G(_.frequency,80),pan:new G(g.pan)};let b=ny(e,0),x=e.createStereoPanner(),S=ry(e,`bandpass`,900,.5,b),C=ny(e,0,x),w=ry(e,`highpass`,1700,iy,C);b.connect(x),x.connect(i),a(`air`,S,1),a(`foam`,w,1.1),this.wash={amp:new G(b.gain),hz:new G(S.frequency,900),pan:new G(x.pan),fizz:new G(C.gain)};let T=ny(e,0),E=e.createStereoPanner(),D=ry(e,`bandpass`,420,1.1,T),O=ry(e,`bandpass`,900,1.5,ny(e,.55,T));T.connect(E),E.connect(i),a(`air`,D,.85),a(`air`,O,.95),this.wind={amp:new G(T.gain),f1:new G(D.frequency,420),f2:new G(O.frequency,900),pan:new G(E.pan)}}reset(e){this.landed.clear(),this.pend.clear(),this.lastHit.clear(),this.began.clear(),this.look=e.session.look,this.known=this.coming=this.loud=this.fizz=this.washing=0;for(let t of e.field.waves)this.meet(t)}meet(e){let t=new Uint8Array(uy),n=!1;for(let r=0;r<uy;r++)e.b[r]>=1&&(t[r]=1,n=!0);return this.landed.set(e.id,t),this.pend.set(e.id,new Float32Array(Math.ceil(uy/fy))),n&&this.began.add(e.id),t}read(e,t,n){this.used=0,this.nearest=1e9;let r=0;for(let i of e.field.waves){let e=this.scans[this.used++];if(!e)break;e.id=i.id,e.low.clear(),e.roar.clear(),e.foam.clear(),e.near=1e9;let a=0,o=0,s=0,c=0,l=this.landed.get(i.id)??this.meet(i),u=this.pend.get(i.id),d=!1;for(let n=0;n<uy;n++){let f=i.b[n];if(f<.06||(f>=1&&!l[n]&&(l[n]=1,i.H[n]>.18&&i.s[n]>5&&(u[n/fy|0]++,d=!0)),n%dy))continue;let p=i.H[n];if(p<.05)continue;let m=n-256-t.x,h=-i.s[n]-t.z,g=m*m+h*h,_=Math.sqrt(g),v=(m*t.cos+h*t.sin)/(_+1.5)*.95,y=f<1?.55*f*f:f<1.25?1:1-.86*Math.min(1,(f-1.25)/.75),b=p*p*y*dy;e.low.put(b*p*3.3/(g+260)**1.2,v*.55),e.roar.put(b*3.4/(g+20+3*p*p)**1.27,v),e.foam.put(p**1.3*y*dy/(g+7)**1.28,v);let x=b/(g+20)**1.27;o+=x,a+=x*_,s+=x*p,c+=x*+(m*t.sin-h*t.cos<0),f>.85&&_<e.near&&(e.near=_),i.s[n]<13&&i.s[n]>-4&&(r+=Math.sqrt(p)*.45*dy/(1+m*m/260))}e.dist=o?a/o:100,e.H=o?s/o:0,e.behind=o?c/o:0,this.nearest=Math.min(this.nearest,e.near),(d||u.some(e=>e>0))&&this.hits(i,u,t,n)}if(this.shore=r/32,this.landed.size>14)for(let t of this.landed.keys())e.field.waves.some(e=>e.id===t)||(this.landed.delete(t),this.pend.delete(t),this.lastHit.delete(t),this.began.delete(t))}hits(e,t,n,r){if(r<(this.lastHit.get(e.id)??-9))return;let i=-1,a=0;for(let r=0;r<t.length;r++){if(t[r]<2&&this.began.has(e.id)||!t[r])continue;let o=Math.min(511,r*fy+2),s=Math.hypot(o-256-n.x,-e.s[o]-n.z),c=e.H[o]**1.15/(1+(s/16)**1.3);c>a&&(a=c,i=r)}if(i<0)return;let o=0;for(let e=Math.max(0,i-3);e<=Math.min(t.length-1,i+3);e++)o+=t[e],t[e]=0;let s=Math.min(511,i*fy+2),c=e.H[s],l=s-256,u=-e.s[s],d=Math.hypot(l-n.x,u-n.z),f=!this.began.has(e.id);if(this.began.add(e.id),this.lastHit.set(e.id,r+(f?.3:B(.75,.15,V(6,22,o)))*(.7+.8*Math.random())),this.crowd*=Math.exp(-(r-this.crowdAt)/1.2),this.crowdAt=r,a<this.crowd*.22)return;this.crowd=Math.max(this.crowd,a);let p=f?1.05:z(.2+.034*o,.25,1),m=0;for(;m<3&&c>Math.sqrt(yv[m]*yv[m+1]);)m++;this.voices.play(this.bank.any(`impact${m}-`),{gain:W.impact*a*p*.62*(.85+.3*Math.random()),pan:ly(n,l,u),rate:z((yv[m]/c)**.4,.72,1.35)*(.93+.14*Math.random()),cut:500+13e3*Math.exp(-d/48),air:.1+.4*V(10,120,d),delay:Math.min(.5,d/343),prio:.3+a})}outlook(e,t){let n=0,r=0;for(let i of e.field.waves){if(!i.set)continue;let e=z(Math.round(t.x+256),0,511),a=i.s[e]-Math.max(0,-t.z),o=i.H[e];if(a<2||i.b[e]>.9)continue;let s=z((250-a)/236)*z(.25+.42*i.H0)*i.fade*+(o>.1);if(s<=n)continue;n=s;let c=i.forecast;if(c){let n=e,a=1/0;for(let t=40;t<472;t+=8)c.t[t]+Math.abs(t-e)*.02<a&&(a=c.t[t]+Math.abs(t-e)*.02,n=t);r=ly(t,n-256,-i.s[n])}}return{v:n,pan:r}}update(e,t,n,r,i){let a=this.c.currentTime,o=t.session,s=this.t+=e,c=B(.8,1,r);if(this.tick++%2==0){this.read(t,n,a);let l=this.scans;for(let e of this.seats)e.wave>=0&&!this.has(e.wave)&&(e.wave=-1);this.rest.low.clear(),this.rest.roar.clear();for(let e=0;e<this.used;e++){let t=l[e],n=t.roar.sum;if(this.seats.some(e=>e.wave===t.id))continue;let r=this.seats.find(e=>e.wave<0)??null;if(!r&&n>0)for(let e of this.seats)this.power(e.wave)*2.5<n&&(!r||this.power(e.wave)<this.power(r.wave))&&(r=e);r&&n>1e-6?r.wave=t.id:(this.rest.low.l+=t.low.l,this.rest.low.r+=t.low.r,this.rest.roar.l+=t.roar.l,this.rest.roar.r+=t.roar.r)}let u=0;for(let e of this.seats){let t=e.wave<0?null:this.find(e.wave);e.set(t,r,a),u=Math.max(u,e.level)}this.loud=H(this.loud,u,u>this.loud?8:1.5,e*2);let d=this.outlook(t,n);this.coming=H(this.coming,d.v,d.v>this.coming?2:.7,e*2);let f=this.coming,p=f<.03?0:W.swell*(1-.6*this.known)*10**((f-1)*1.25);this.known=z(this.known+(f>.5?e*2/26:-e*2/14)),this.swell.amp.to(p*1.7,.4,a),this.swell.body.to(.35+.8*f,.4,a),this.swell.hz.to(58+48*f,.4,a),this.swell.pan.to(d.pan*.6,.5,a);let m=z(o.H/3),h=1-.4*V(.3,.9,f),g=(e,t)=>.62+.24*Math.sin(s*e+t)+.14*Math.sin(s*e*1.73+t*2.1),_=.6+.65*m,v=1/(1+Math.max(0,n.z)/70),y=Math.sqrt(this.rest.roar.l)*.6,b=Math.sqrt(this.rest.roar.r)*.6;this.bed.low.to(W.bedLow*_*g(.41,0)*v,.5,a),this.bed.lowCut.to(110+70*g(.23,2),.6,a),this.bed.mid[0].to((W.bedMid*_*g(.53,1)*h+y*.2)*v,.4,a),this.bed.mid[1].to((W.bedMid*_*g(.47,4)*h+b*.2)*v,.4,a),this.bed.air.to(W.bedAir*_*h*g(.31,3)*v*B(.5,1,r),.5,a);let x=Math.exp(-(Math.max(0,-n.z-8)**2)/900)/(1+Math.max(0,n.z-4)/16),S=z(.1+.05*Math.sin(s*.8)+this.shore*5);this.washing=H(this.washing,S,S>this.washing?3:1.1,e*2),this.fizz=H(this.fizz,S,S>this.fizz?1.6:.42,e*2),this.wash.amp.to(W.shoreWash*this.washing*x,.12,a),this.wash.hz.to(520+900*this.washing,.2,a),this.wash.fizz.to(W.shoreWash*.42*this.fizz*x,.15,a),this.wash.pan.to(z(n.sin*-.55*Math.sign(n.z+.01),-.6,.6),.3,a),this.washing>.36&&this.wasNear<=.36&&x>.08&&a>this.nextRun&&(this.nextRun=a+2.2,this.voices.play(this.bank.any(`runup`),{gain:W.runup*x,pan:-.3+Math.random()*.6,rate:(.85+.25*Math.random())*c,air:.08,prio:.35})),this.wasNear=this.washing;let C=.5+.3*Math.sin(s*.37)+.2*Math.sin(s*.91+1.3)+.12*Math.sin(s*2.3),w=.32+.68*Math.abs(o.wind),T=o.wind<0?.78:1,E=z(i.speed/11)**1.6;this.wind.amp.to(W.wind*(w*C+E*1.5),.25,a),this.wind.f1.to((340+170*C+210*E)*T,.35,a),this.wind.f2.to((760+420*C+500*E)*T,.35,a),this.wind.pan.to(.4*Math.sin(s*.21)*n.cos,.5,a)}i.under>.4||(i.sitting&&a>this.nextLap&&(this.nextLap=a+.9+Math.random()*3.4,this.voices.play(this.bank.any(`lap`),{gain:W.lap*(.35+.65*Math.random()),pan:Math.random()*1.2-.6,rate:(.8+.4*Math.random())*c,prio:.05})),this.life(a,n,c))}has(e){for(let t=0;t<this.used;t++)if(this.scans[t].id===e)return!0;return!1}find(e){for(let t=0;t<this.used;t++)if(this.scans[t].id===e)return this.scans[t];return null}power(e){return this.find(e)?.roar.sum??0}life(e,t,n){let r=this.look===`night`?1:this.look===`sunrise`?.3:0,i=this.look===`day`?1:this.look===`sunrise`?.8:0,a=1/(1+(Math.max(0,22-t.z)/30)**2);a<.04||(r&&(this.chirpers.forEach((i,o)=>{if(e<(this.nextChirp[o]??(this.nextChirp[o]=e+Math.random()*2)))return;if(i.rest--<=0){i.rest=6+Math.floor(Math.random()*14),this.nextChirp[o]=e+2+Math.random()*7;return}this.nextChirp[o]=e+i.every*(.94+.12*Math.random());let s=t.x*.85+i.x,c=Math.hypot(s-t.x,i.z-t.z);this.voices.play(this.bank.get(`cricket${i.v}`),{gain:W.crickets*r*a*26/(14+c),pan:ly(t,s,i.z),rate:i.rate*n,cut:5200,air:.7,prio:.01})}),e>this.nextTrill&&(this.nextTrill=e+7+Math.random()*12,this.voices.play(this.bank.any(`trill`),{gain:W.crickets*.55*r*a,pan:Math.random()*1.6-.8,rate:(.9+.15*Math.random())*n,cut:3200,air:.9,prio:.01}))),i&&e>this.nextBird&&(this.nextBird=e+(Math.random()<.35?.9:4+Math.random()*9),this.voices.play(this.bank.any(`bird`),{gain:W.birds*i*a*(.4+.6*Math.random()),pan:Math.random()*1.7-.85,rate:(.86+.2*Math.random())*n,cut:5e3,air:1,prio:.01})))}stop(){this.seats.forEach(e=>e.stop()),this.loops.forEach(e=>e.stop())}},vy=(e,t,n)=>e*(t/e)**+z(n),yy=e=>{let t=7;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)>>>0;return t},by=class{c;bank;desk;under=0;tube=0;prev=`beach`;t=0;near;body;deep;loops=[];hiss;pipe;sea;ring;side=1;breathAt=0;inNext=!0;heartAt=0;coughAt=0;ringing=0;debt=0;blowAt=0;swimAt=0;lastDepth=0;downFor=0;plungedAt=-9;deadFor=0;beats=0;wasTube=!1;fright=0;constructor(e,t,n){this.c=e,this.bank=t,this.desk=n,this.near=new oy(e,10,n.near,n.air.inp,n.dream.inp),this.body=new oy(e,7,n.body,n.air.inp,n.dream.inp),this.deep=new oy(e,4,n.under,n.air.inp,n.dream.inp);let r=(n,r,i=1)=>{let a=new ay(e,t,n,r,i);return this.loops.push(a),a},i=ny(e,0,n.near),a=ry(e,`bandpass`,900,.55,i),o=ny(e,0,n.near),s=ry(e,`lowpass`,260,iy,o),c=e.createStereoPanner(),l=ny(e,0,c),u=ry(e,`highpass`,1300,iy,l);c.connect(n.near),this.hiss={amp:new G(i.gain),hz:new G(a.frequency,900),low:new G(o.gain),spray:new G(l.gain),sprayPan:new G(c.pan),loop:r(`air`,a)},r(`churn`,s,1.2),r(`foam`,u,1.15);let d=ny(e,0,n.near),f=ny(e,1),p=ry(e,`lowpass`,900,iy,d),m=[130,265,430,690].map((t,n)=>{let r=ry(e,`bandpass`,t,3.4-n*.3),i=ny(e,[1.5,1.1,.7,.4][n],d);return f.connect(r),r.connect(i),new G(r.frequency,t)}),h=e.createDelay(.1),g=e.createDelay(.1),_=ny(e,.38),v=ny(e,.38),y=e.createStereoPanner(),b=e.createStereoPanner();h.delayTime.value=.0093,g.delayTime.value=.0137,y.pan.value=-.8,b.pan.value=.8,f.connect(p),f.connect(h),h.connect(_),_.connect(g),g.connect(v),v.connect(h),h.connect(y),g.connect(b);let x=ry(e,`lowpass`,1300,iy,ny(e,.5,d));y.connect(x),b.connect(x),r(`churn`,f,.72),r(`low`,ny(e,.7,f),1),this.pipe={amp:new G(d.gain),f:m,open:new G(p.frequency,900)};let S=ny(e,0,n.under);r(`low`,S,.62);let C=e.createStereoPanner(),w=ny(e,0,C);C.connect(n.under);let T=r(`churn`,w,.42),E=ny(e,0,n.under);r(`deepBubbles`,E,.9),r(`low`,w,.95),this.sea={amp:new G(S.gain),churn:new G(w.gain),pan:new G(C.pan),bub:new G(E.gain),churnLoop:T};let D=ny(e,0,n.body);r(`ring`,D),this.ring=new G(D.gain)}reset(e){this.prev=e.mode,this.deadFor=0,this.beats=0,this.ringing=this.debt=this.under=this.tube=this.fright=0,this.breathAt=this.heartAt=0;let t=this.c.currentTime;this.desk.all.to(W.master,.5,t),this.near.hush(.3),this.body.hush(.3),this.deep.hush(.3)}event(e,t,n){let r=this.bank,i=this.near,a=Math.random,o=(e=.08)=>1-e+2*e*a();switch(e.t){case`step`:{let n=e.left?-.13:.13,a=B(.62,1.15,z(t.v/4.2)),s=t.wadeDepth;s>.1?i.play(r.any(`stepWade`),{gain:W.wade*a*(.55+.7*V(.1,.6,s)),pan:n,rate:o()*B(1.12,.84,V(.1,.7,s)),air:.05}):e.wet||e.z<5?i.play(r.any(`stepWet`),{gain:W.step*a*1.1,pan:n,rate:o(),air:.03}):i.play(r.any(`stepDry`),{gain:W.step*a,pan:n,rate:o(.1),air:.03});break}case`stroke`:this.side=-this.side,i.play(r.any(e.hard?`strokeHard`:`strokeSoft`),{gain:(e.hard?W.strokeHard:W.stroke)*o(.12),pan:this.side*.34,rate:o(.07),air:.05});break;case`splash`:i.play(r.any(e.power>.8?`splashL`:e.power>.4?`splashM`:`splashS`),{gain:W.splash*z(.4+.6*e.power,.3,1.1),rate:o(),air:.12});break;case`mount`:i.play(r.any(`splashM`),{gain:W.mount*.7,rate:o(),air:.1}),i.play(r.any(`knock`),{gain:W.mount*.8,delay:.09,rate:.9*o()}),i.play(r.any(`lap`),{gain:W.mount*.5,delay:.35,pan:.2});break;case`dive`:this.body.play(r.any(`inHard`),{gain:W.breath*.55,rate:1.55}),e.kind===`roll`&&i.play(r.any(`knock`),{gain:W.mount*.7,rate:.8}),i.play(r.any(`plunge`),{gain:W.plunge*.85,delay:.14,rate:o(),prio:.9}),this.plungedAt=this.t;break;case`diveResult`:this.deep.play(r.any(`pass`),{gain:W.pass*z(.35+.35*e.H,.35,1.2)*(e.r===`good`?1:.7),rate:z(1.25-.17*e.H,.7,1.2),prio:1});break;case`hit`:{let t=z(.2+.5*e.H,.15,1.15);this.body.play(r.any(`thud`),{gain:W.thud*t,rate:z(1.25-.18*e.H,.72,1.25),prio:1.2}),i.play(r.any(e.H>.8?`splashL`:`splashM`),{gain:W.splash*t,rate:o(),air:.1});break}case`caught`:i.play(r.any(`pass`),{gain:W.pass*.5,rate:1.3,prio:.6});break;case`popup`:i.play(r.any(`knock`),{gain:W.mount*.6,rate:1.1*o()}),i.play(r.any(`knock`),{gain:W.mount*.75,delay:.24,pan:.1,rate:.95*o()}),i.play(r.any(`splashS`),{gain:W.splash*.3,delay:.03,air:.1});break;case`trick`:if(e.trick===`snap`||e.trick===`cutback`||e.trick===`top`){let n=e.trick===`top`?.55:1;i.play(r.any(`spray`),{gain:W.sprayBurst*n*z(.5+.3*e.pts,.4,1),pan:-.4*(t.ride?.dir??1),rate:o(),air:.16})}break;case`rideEnd`:(e.ride.end===`kickout`||e.ride.end===`bogged`)&&i.play(r.any(`splashM`),{gain:W.splash*.55,delay:.1,air:.15});break;case`wipe`:i.play(r.any(`splashL`),{gain:W.splash*z(.6+.25*e.H,.6,1.1),air:.2,prio:1.1}),i.play(r.any(`plunge`),{gain:W.plunge,delay:.06,rate:.85,prio:1.1}),this.plungedAt=this.t,this.fright=z(.25+.25*e.H,.3,.9),e.H>1.3&&(this.ringing=Math.max(this.ringing,.35));break;case`surface`:{let n=z(1.15-t.breath);this.debt=Math.max(this.debt,n,e.c===`winded`?.6:e.c===`dazed`?.75:e.c===`lungs`?.85:.15),this.body.play(r.any(`gasp`),{gain:W.gasp*(.4+.75*n),rate:B(.95,1.12,n)*o(.04),air:.07,delay:.1,prio:1.3}),this.breathAt=this.c.currentTime+.85,this.inNext=!1,e.c===`dazed`&&(this.ringing=1),e.c===`lungs`&&(this.coughAt=this.c.currentTime+.8,this.breathAt+=1.6);break}case`lungs`:this.deep.play(r.any(`cough`),{gain:W.cough*.8,rate:.72,cut:520,prio:1.4}),this.deep.play(r.any(`blow`),{gain:W.bubbles*1.6,rate:.7,delay:.1});break;case`dead`:this.deadFor=.001,this.beats=0;break;case`recovered`:this.body.play(r.any(`exSoft`),{gain:W.breath*.6,rate:.85});break;case`say`:{let t=(e.x??0)-(n?.x??0),a=(e.z??0)-(n?.z??0),s=Math.hypot(t,a),c=n&&e.x!==void 0,l=yy(e.who),u=/\?/.test(e.text),d=/!/.test(e.text),f=u?5:(l+e.text.length)%(ev-1);i.play(r.get(`call${f}`),{gain:W.call*(d?1.15:.75)*(c?1.25/(1+s/28):1),rate:(.82+(l>>5)%100/210)*o(.03),pan:c?.8*(t*n.cos+a*n.sin)/Math.max(4,s):(l>>11)%100/70-.7,cut:2900,air:.55,dream:.1,prio:.8})}}}update(e,t,n,r,i){let a=this.c.currentTime,o=this.desk,s=t.mode,c=t.hold;this.t+=e;let l=z(n);s===`under`||s===`dead`?l=1:s===`dive`&&(l=Math.max(l,.95*V(.1,.24,t.diveT)*(1-V(.7,.84,t.diveT)))),l>.5&&this.under<.3&&this.t-this.plungedAt>1.2&&s!==`dead`&&(this.near.play(this.bank.any(`plunge`),{gain:W.plunge*.6}),this.plungedAt=this.t),l>.5?this.downFor+=e:this.downFor>0&&l<.25&&(this.near.play(this.bank.any(`emerge`),{gain:W.emerge*z(.55+.2*this.downFor,.5,1),rate:.94+.12*Math.random(),air:.1,prio:1}),(s===`dive`||this.prev===`dive`)&&(this.body.play(this.bank.any(`exHard`),{gain:W.breath*.8,delay:.12,rate:1.15}),this.breathAt=a+.9,this.inNext=!0),this.downFor=0);let u=V(.05,.7,l),d=l>this.under;this.under=l;let f=s===`dead`?1:c&&(c.tookWater||c.lungs)?V(.42,0,t.breath):0;this.deadFor&&(this.deadFor+=e);let p=this.deadFor?V(0,6.5,this.deadFor):0;o.width(1-.92*f,s===`dead`?1.2:.4,a);let m=t.condition===`dazed`?.75:t.condition===`lungs`?.4:0,h=c?c.depth:s===`dive`?.9:.5,g=vy(2e4,ey.dazedHz,m*(s===`rest`?.6:1));g=Math.min(g,vy(2e4,ey.tubeHz,this.tube),vy(2e4,ey.focusHz,1-r)),g=vy(g,ey.underHz*B(1.1,.55,z(h/5))*(1-.45*p),u);let _=d?.035:.1;o.cut1.to(g,_,a),o.cut2.to(Math.min(2e4,g*1.25),_,a),o.worldAmp.to(B(1,.72,u)*(1-.45*f)*(1-p),p?.6:.08,a),o.nearAmp.to((1-p)*(1-.3*f),.1,a),o.underAmp.to((1-p)*(1-.4*f),.3,a),o.underCut.to(B(760,300,z(h/5)*.6+.4*f),.2,a),this.deadFor>9&&o.all.to(0,1.2,a);let v=c&&c.phase===`tumble`?z(.45+.3*c.H,.4,1.15)*(1-.72*z(c.time/c.tumbleFor)**1.5):0;this.sea.amp.to(W.under*u*(.7+.3*z(h/4)),d?.06:.09,a),this.sea.churn.to(W.tumble*v*(.85+.25*Math.sin(this.t*5.3)),v>this.sea.churn.value?.06:.25,a),this.sea.pan.to(.75*Math.sin(this.t*2.9+Math.sin(this.t*1.3))*z(v*1.4),.09,a),this.sea.churnLoop.speed(.42+.14*Math.sin(this.t*2.1)+.12*v,.15,a),this.sea.bub.to(W.bubbles*u*(.25+1.1*v)*(1-f),.12,a),u>.6&&s!==`dead`&&a>this.blowAt&&(this.blowAt=a+(v?.35+.5*Math.random():1.1+1.6*Math.random()),this.deep.play(this.bank.any(`blow`),{gain:W.bubbles*(v?1.1:.6)*(.6+.5*Math.random())*(1-.8*f),pan:Math.random()*1.4-.7,rate:.75+.45*Math.random()})),c&&c.phase===`rise`?((this.lastDepth-c.depth)/Math.max(e,.001)>.65&&a>this.swimAt&&(this.swimAt=a+.78,this.side=-this.side,this.deep.play(this.bank.any(`strokeSoft`),{gain:W.stroke*1.5,pan:this.side*.4,rate:.62})),this.lastDepth=c.depth):this.lastDepth=c?.depth??0;let y=t.ride,b=y?z(y.v/11):0,x=1-u,S=0,C=500,w=0,T=0,E=0,D=0;if(y){let e=y.status===`riding`?1:.7;S=W.hiss*b**1.5*1.5*e,C=620+2900*b**1.25,w=W.chatter*(.25+b)*b*1.6;let t=Math.abs(y.turn);T=W.spray*V(.22,1,t+.6*y.slide)*V(.2,.75,b)*1.7,E=z(-y.turn*.7,-.6,.6),D=y.inTube?1:y.b>.12&&y.b<1?.3*V(.12,.6,y.b):0,C*=1+.25*t;let n=1.55/(y.H+.55);this.pipe.f.forEach((e,t)=>e.to(z([130,265,430,690][t]*n,60,1600)*(1+.05*Math.sin(this.t*(1.7+t*.6))),.15,a)),this.pipe.open.to(650+700*y.b,.2,a),this.wasTube&&!y.inTube&&this.tube>.75&&this.near.play(this.bank.any(`spray`),{gain:W.sprayBurst*.7,rate:.8,air:.3}),this.wasTube=y.inTube}else if(this.wasTube=!1,s===`paddle`||s===`foam`){let e=z(Math.abs(t.v)/5);S=W.hiss*.5*e**1.3,C=420+900*e,w=W.chatter*.35*e}this.tube=H(this.tube,D,D>this.tube?6:4,e);let O=this.tube;this.hiss.amp.to(S*x*(1-.45*O)*(1-.3*i),.09,a),this.hiss.hz.to(C,.09,a),this.hiss.low.to(w*x,.1,a),this.hiss.spray.to(T*x,T>this.hiss.spray.value?.05:.13,a),this.hiss.sprayPan.to(E,.1,a),this.hiss.loop.speed((.85+.45*b)*B(.82,1,r),.15,a),this.pipe.amp.to(W.tube*O**1.4*x,.08,a),this.inside(e,a,t,u,f,p,r),this.prev=s}inside(e,t,n,r,i,a,o){let s=n.mode,c=n.condition;this.debt=Math.max(0,this.debt-e/13),this.fright=Math.max(0,this.fright-e/14);let l=.95*V(.68,.08,n.stamina);if(l=Math.max(l,this.debt,c===`winded`?.4:c===`dazed`?.45:c===`lungs`?.68:0,s===`rest`?.8-.06*n.restT:0),s===`ride`&&(l*=.55),s===`done`&&(l*=.3),r>.35||l<.09)r>.35&&(this.inNext=!0,this.breathAt<t+.2&&(this.breathAt=t+.2));else if(t>=this.breathAt){let e=l>.52,n=this.inNext,r=this.bank.any(n?e?`inHard`:`inSoft`:e?`exHard`:`exSoft`),i=B(.86,1.22,l)*(.95+.1*Math.random());this.body.play(r,{gain:W.breath*l**1.1*(n?.75:1),rate:i,air:.04,prio:.4});let a=(r?.buf.duration??1)/i;this.breathAt=t+a*(n?.86:.9+1.1*(1-l)),this.inNext=!n}if(c===`lungs`&&r<.2&&s!==`dead`&&t>=this.coughAt){if(this.coughAt){let e=this.bank.any(`cough`);this.body.play(e,{gain:W.cough*(.65+.4*Math.random()),rate:.94+.12*Math.random(),air:.08,prio:1.1}),this.breathAt=Math.max(this.breathAt,t+(e?.buf.duration??1)*.85),this.inNext=!0}this.coughAt=t+4+Math.random()*6}if(this.deadFor)this.beats<4&&this.deadFor>[.5,1.7,3.3,5.6][this.beats]&&(this.beat([.7,.5,.32,.16][this.beats],1.5,.8),this.beats++);else{let e=s===`under`||s===`float`&&n.floatT<1?V(.92,.12,n.breath):0,a=Math.max(e,r>.5?.16:0,this.debt*.7,this.fright*.75,.42*V(.22,.02,n.stamina),c===`lungs`?.4:0);if(s===`ride`&&(a*=.4),a>.08&&t>=this.heartAt){let e=60/(B(64,164,a**1.3)*B(1,.5,i)*B(.8,1,o));this.beat(a**.85*(r>.5?1:.62),e,1),this.heartAt=t+e*(.97+.06*Math.random())}}let u=c===`dazed`?.42:0;this.ringing=Math.max(u,this.ringing-e/(this.ringing>.45?9:5)),this.ring.to(W.ring*this.ringing**1.3*(1-a)*(1-.5*r),.25,t)}beat(e,t,n){this.body.play(this.bank.get(`heart0`),{gain:W.heart*e,rate:n,prio:.9}),this.body.play(this.bank.get(`heart1`),{gain:W.heart*e*.62,rate:n,delay:.3*Math.min(1,t/.85),prio:.9})}stop(){this.loops.forEach(e=>e.stop())}},xy={night:{bpm:58,home:0,choir:.62,glass:.4,cut:1050,bell:`bell`,bells:[61,63,64,68,71,73,75,76,80,83,85,87],chords:[{bass:37,pad:[49,56,59,64,75],next:[1,2,3,1]},{bass:33,pad:[45,52,59,61,68],next:[0,3,4,2]},{bass:42,pad:[49,54,57,64,71],next:[1,0,4]},{bass:40,pad:[52,59,63,66,68],next:[1,2,0]},{bass:35,pad:[47,54,57,61,64],next:[0,1,3]}]},sunrise:{bpm:64,home:0,choir:.42,glass:.34,cut:1350,bell:`glass`,bells:[60,62,64,65,69,72,74,76,79,81,84,86],chords:[{bass:41,pad:[48,53,57,64,67],next:[1,2,4,2]},{bass:38,pad:[50,57,60,65,76],next:[2,3,4]},{bass:34,pad:[46,53,57,62,72],next:[0,3,1,0]},{bass:36,pad:[48,55,62,65,69],next:[0,4,2]},{bass:45,pad:[52,55,60,64,71],next:[2,1,3]}]},day:{bpm:72,home:0,choir:.26,glass:.6,cut:1900,bell:`glass`,bells:[62,64,66,69,71,73,76,78,81,83,85,88],chords:[{bass:38,pad:[50,57,61,64,66],next:[1,2,4]},{bass:38,pad:[52,56,59,64,71],next:[0,2,3]},{bass:35,pad:[47,54,57,62,73],next:[1,4,0]},{bass:42,pad:[54,57,61,64,69],next:[2,4,0]},{bass:33,pad:[45,52,59,61,66],next:[0,1,3]}]}},Sy=e=>440*2**((e-69)/12),Cy={bottom:[0,2,4],top:[2,4,5],snap:[4,6,7,9],cutback:[6,4,5,7,9],tube:[0,2,4,6,7,9],nose:[4,7,9],floater:[2,5,7]},wy=class{c;bank;pads;notes;tones;bus;cut;key=xy.night;chord=0;changeAt=0;beatAt=0;beat=0;level=0;drive=0;queue=[];motif=[4,6,5];rest=4;warned=0;pulseAt=0;step=0;constructor(e,t,n){this.c=e,this.bank=t;let r=ny(e,0,n.music),i=ny(e,.5,n.musicSend),a=ry(e,`lowpass`,1e3,iy,r);r.connect(i),this.bus=new G(r.gain),this.cut=new G(a.frequency,1e3),this.pads=new oy(e,28,a,n.musicSend,n.musicSend,.08),this.notes=new oy(e,10,n.music,n.air.inp,n.musicSend),this.tones=new oy(e,9,n.tones,n.air.inp,n.dream.inp)}setLook(e){this.key=xy[e],this.chord=this.key.home,this.pads.hush(2.5),this.queue=[],this.changeAt=0,this.rest=5,this.level=this.drive=0}tone(e,t,n,r){let i=Sy(t),a=r.kind===`pluck`?this.bank.get(`pluck`):r.kind===`bell`?this.bank.get(i<660?`bell-lo`:`bell-hi`):this.bank.get(i<740?`glass-lo`:`glass-top`);a&&e.play(a,{gain:n,rate:i/a.base,pan:r.pan??0,delay:r.delay??0,dream:r.dream??.5,air:0,cut:r.cut??6500,prio:n})}pad(e,t,n,r,i){let a=Sy(t),o=this.bank.get(e===`glass`?`glass-hi`:a<(e===`warm`?165:210)?`${e}-lo`:`${e}-hi`);o&&this.pads.play(o,{gain:n,rate:a/o.base,pan:i,hold:r,prio:n})}change(e,t,n){this.chord=t;let r=this.key,i=r.chords[t],a=W.pad;this.changeAt=e+n;let o=e=>[e+Math.random()*1.5,n-e*.4,7.5];i.pad.forEach((e,t)=>this.pad(`warm`,e,a*(.62-.07*t)*(.85+.3*Math.random()),o(3.6+t*.5),(t%2?1:-1)*(.15+.13*t)));for(let e of[1,3,4])this.pad(`choir`,i.pad[e],a*r.choir*.42*(.6+.6*Math.random()),o(5.5),e===1?0:e===3?-.55:.55);let s=i.pad[4]<68?i.pad[4]+12:i.pad[4];this.pad(`glass`,s,a*r.glass*.3,o(6.5),Math.random()*1.2-.6);for(let e of[-.22,.22])this.pad(`warm`,i.bass,W.bass*.72,[2.8,n-2,6],e)}bellNote(e){let t=this.key.bells;return t[z(e,0,t.length-1)]}phrase(){if(Math.random()<.55){let e=Math.random()<.5?1:-1;this.motif=this.motif.map(t=>z(t+e,1,11)),Math.random()<.4&&(this.motif=this.motif.slice(0,2))}else{let e=2+Math.floor(Math.random()*3),t=3+Math.floor(Math.random()*6);this.motif=Array.from({length:e},()=>{let e=t;return t=z(t+[-3,-2,-1,1,2,2,4][Math.floor(Math.random()*7)],1,11),e})}return this.motif}update(e,t){let n=this.c.currentTime,r=this.key;if(!this.bank.get(`choir-hi`))return;this.level=H(this.level,t.level,t.level>this.level?.45:.6,e),this.drive=H(this.drive,t.ride,t.ride>this.drive?.7:.4,e);let i=this.level;if(this.bus.to(i**1.25*(1+.2*this.drive),.5,n),this.cut.to(r.cut*(.55+.75*i+.9*this.drive)*B(1,1.5,t.tube),.6,n),n>=this.changeAt){let e=r.chords[this.chord].next,t=this.changeAt===0;this.change(n,t?r.home:e[Math.floor(Math.random()*e.length)],this.drive>.5?7+Math.random()*4:14+Math.random()*11)}if(t.coming>.3&&n>this.warned){this.warned=n+26;let e=r.chords[this.chord].bass;this.pad(`warm`,e,W.bass*1.5,[7,5,9],0),this.pad(`warm`,e+7,W.bass*.7,[9,4,9],0)}let a=60/r.bpm;for(this.beatAt<n-1&&(this.beatAt=n);this.beatAt<n+.12;)if(this.beatAt+=a,this.beat++,--this.rest<=0){let e=t.waiting||i<.2,n=e?[this.phrase()[0]]:this.phrase(),r=this.beatAt;n.forEach((e,t)=>{this.queue.push({at:r+Math.random()*.03,m:this.bellNote(e),v:(.5+.35*Math.random())*(t?.85:1)}),r+=a*[.5,1,1,1.5,2][Math.floor(Math.random()*5)]}),this.rest=Math.round(e?8+Math.random()*8:B(10,5,i)+Math.random()*5)}for(let e=this.queue.length-1;e>=0;e--)if(this.queue[e].at<n+.05){let t=this.queue[e],o=Math.random()*1.1-.55,s=W.bells*t.v*(.18+.82*i),c=Math.max(0,t.at-n);this.queue.splice(e,1),this.tone(this.notes,t.m,s,{kind:r.bell,pan:o,delay:c,dream:.75}),this.tone(this.notes,t.m,s*.3,{kind:r.bell,pan:-o,delay:c+a*.75,dream:.8,cut:2200})}if(this.drive>.08)for(this.pulseAt<n-.5&&(this.pulseAt=n);this.pulseAt<n+.08;){let e=r.chords[this.chord].pad,i=this.step++,o=[1,.5,.7,.45,.9,.4,.75,.55][i%8];Math.random()<.55+.35*o&&this.tone(this.notes,e[(i*3+(i>>3))%5]+(i%4==2?12:0),W.pulse*o*this.drive*(1-.7*t.tube),{kind:`pluck`,pan:.5*Math.sin(i*1.7),delay:Math.max(0,this.pulseAt-n),dream:.35,cut:1500+1800*this.drive}),this.pulseAt+=a/4}}trick(e,t){let n=Cy[e],r=z(1+Math.round(t*1.7),1,n.length),i=e===`tube`?.13:.085;for(let e=0;e<r;e++)this.tone(this.tones,this.bellNote(n[e]+1),W.tones*(.42+.22*Math.min(1.8,t))*(1-.08*e),{kind:`glass`,pan:(e/Math.max(1,r-1)-.5)*.7,delay:.02+e*i,dream:.55})}rideEnd(e){let t=this.key.chords[this.chord].pad,n=z(2+Math.round(e*.62),2,8),r=z(e/10),i=W.tones*(.38+.34*r);for(let e=0;e<n;e++)this.tone(this.tones,t[e%5]+12*(1+Math.floor(e/5)),i*(1-.05*e),{kind:e%2?`bell`:`glass`,pan:(e%2?1:-1)*.12*e,delay:.05+e*(.11+.05*r),dream:.6+.3*r})}soft(e){e===`dive`?this.tone(this.tones,this.bellNote(1)-12,W.tones*.5,{kind:`bell`,dream:.6,delay:.5}):e===`recovered`?[0,3].forEach((e,t)=>this.tone(this.tones,this.bellNote(e),W.tones*.42,{kind:`bell`,delay:.1+t*.32,dream:.7})):(this.change(this.c.currentTime,this.key.home,24),[0,3,5,7,10].forEach((e,t)=>this.tone(this.tones,this.bellNote(e),W.tones*.6,{kind:`bell`,pan:(t-2)*.22,delay:.4+t*.42,dream:.9})))}},Ty=class{g;given;shared;bank;c=null;desk=null;ocean;player;score;world;vol=1;musicVol=1;paused=!1;hidden=!1;dead=!1;sitting=0;ear={x:0,y:2,z:10,yaw:0,sin:0,cos:1};onHide=()=>{this.hidden=document.hidden,this.hold()};constructor(e,t,n){this.g=e,this.given=t,this.shared=n,this.bank=n??new Ev}start(){if(this.dead)return;if(this.c){this.hold();return}let e=this.given??null;if(!e){try{e=new AudioContext({sampleRate:C1,latencyHint:`interactive`})}catch{return}document.addEventListener(`visibilitychange`,this.onHide)}this.c=e;let t=this.desk=new cy(e,this.bank);this.world=new oy(e,16,t.world,t.air.inp,t.dream.inp),this.ocean=new _y(e,this.bank,t,this.world),this.player=new by(e,this.bank,t),this.score=new wy(e,this.bank,t),this.setGame(this.g),this.setVolume(this.vol,this.musicVol),this.hold(!0)}setGame(e){this.g=e,this.sitting=0,this.c&&(this.world.hush(.4),this.ocean.reset(e),this.player.reset(e),this.score.setLook(e.session.look))}event(e){if(!this.c||this.paused)return;let t=this.score;this.player.event(e,this.g,this.ear),e.t===`trick`?t.trick(e.trick,e.pts):e.t===`rideEnd`?(e.ride.end===`kickout`||e.ride.end===`bogged`)&&t.rideEnd(e.ride.score):e.t===`diveResult`?e.r===`good`&&t.soft(`dive`):(e.t===`recovered`||e.t===`done`)&&t.soft(e.t)}update(e,t,n){let r=this.c,i=this.desk;if(!r||!i||this.paused||this.hidden)return;e=z(e,.001,.1),n=z(n);let a=this.g,o=this.ear,s=a.mode,c=r.currentTime;o.x=t.x,o.y=t.y,o.z=t.z,o.yaw=t.yaw,o.sin=Math.sin(t.yaw),o.cos=Math.cos(t.yaw),this.player.update(e,a,t.submerged,n,z(this.ocean.loud));let l=this.player.under,u=Math.abs(a.v);this.sitting=s===`paddle`&&u<.8?this.sitting+e:0;let d=this.sitting>2.5;this.ocean.update(e,a,o,n,{speed:s===`ride`?u:u*.4,sitting:s===`paddle`&&u<1.2||s===`float`,under:l});let f=s===`ride`&&!!a.ride&&a.ride.status===`riding`,p=s===`dead`||s===`under`?0:f?a.ride.inTube?ty.tube:ty.ride:d?ty.waiting:s===`beach`?a.wadeDepth>.1?ty.wading:ty.beach:s===`paddle`||s===`dive`||s===`ride`?ty.paddle:ty[s],m=s===`dead`||s===`under`?0:Math.max(0,1-l*1.3)*(1-.35*z(this.ocean.loud));i.musicLevel(m,m<.2?.1:l>0||s===`float`?1.6:.8,c),this.score.update(e,{level:p,ride:+!!f,tube:f&&a.ride.inTube?1:0,waiting:d,coming:s===`under`?0:this.ocean.coming,calm:1})}setVolume(e,t){if(this.vol=z(e),this.musicVol=z(t),!this.c||!this.desk)return;let n=this.c.currentTime;this.desk.volume.to(this.vol**1.6,.05,n),this.desk.musicVolume(this.musicVol**1.6*W.music,.05,n)}pause(e){this.paused=e,this.hold()}hold(e=!1){let t=this.c,n=this.desk;if(!t||!n)return;let r=this.paused||this.hidden,i=t.currentTime;n.gate.to(+!r,r?.05:e?.7:.15,i),t instanceof AudioContext&&(r?setTimeout(()=>{(this.paused||this.hidden)&&!this.dead&&t.suspend().catch(()=>{})},320):t.resume().catch(()=>{}))}dispose(){if(this.dead||(this.dead=!0,this.given||document.removeEventListener(`visibilitychange`,this.onHide),this.shared||this.bank.dispose(),!this.c))return;this.desk?.gate.to(0,.02,this.c.currentTime);let e=this.c;setTimeout(()=>{this.ocean.stop(),this.player.stop(),e instanceof AudioContext&&e.close().catch(()=>{})},150)}get debug(){return this.c&&this.desk?{tap:this.desk.tap,busy:this.world.busy,dropped:this.world.dropped,loud:this.ocean.loud,coming:this.ocean.coming,nearest:this.ocean.nearest,under:this.player.under,tube:this.player.tube,drawn:this.bank.done}:null}},Ey=9.81,e2=.37,t2={gamma:.78,speedScale:.8,maxSpeed:8,spawnS:430,throwBase:.3,throwK:.8,boreFloor:.5,boreDecay:.17},n2={walk:1.7,run:4.2,wadeSlow:.5,floatDepth:.62,standDepth:.8},r2={accel:1.5,coast:.45,turn:1.25,sprintCost:.052,paddleCost:.007,rest:.034,surfPull:1},i2={duckTime:1.5,duckBest:.72,rollTime:2.3,rollBest:1,rollHold:1.4,cost:.045,goodPush:1.3,poorPush:5.5,badPush:8},a2={tumbleBase:1.1,tumblePerM:1.65,depthBase:.35,depthK:.62,calmBurn:1/17,fightBurn:1/6.5,swimBurn:.1,swimSpeed:1.25,buoyancy:.4,windedAfter:3.4,dazedAfter:7.6,dazedBreath:.24,emergency:.5,restTime:9,wearAfter:2.6,wearPerSec:1/26,wearShort:1/45,wearOff:1/240,wearBreath:.62},o2={drag:.27,turnLoss:.062,slideLoss:.9,flatLoss:1.5,pumpGain:2.5,popup:.72,popupLate:2.6,maxSlope:1.9,stallSpeed:1.7,stallTime:1,carry:.5,slideFall:.4,foamTime:.85},s2=(e,t)=>B(17,3.2+2.3*e,t*.85),c2=(e,t)=>B(17,.4+.8*e,t),l2=e=>.78*e,u2=(e,t)=>-.22*e*t,d2=(e,t)=>c2(e,t)*3.4+2*e,f2=e=>{let t=Math.cosh(z(e,-12,12));return 1/(t*t)};function p2(e,t){let{H:n,st:r}=t;if(e<=0)return l2(n)*f2(e/s2(n,r));let i=c2(n,r),a=(e-2.1*i)/(1.3*i+.4);return l2(n)*f2(e/i)+u2(n,r)*Math.exp(-a*a)}var m2=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),h2=.36;function g2(e,t,n){let{H:r,st:i,hol:a}=t,o=z(t.b),s=l2(r),c=u2(r,i),l=r*(.05+(.6+.75*a)*o**1.3),u=s-(s-c)*o*o;if(e<.36){let t=e/h2;return n[0]=l*t,n[1]=s-(s-u)*t*t,n}let d=d2(r,i),f=r*(.13+.05*(1-o)),p=[l,l*.62,l*.16+.02*r,r*(-.02-.13*a*o),r*(.26+.1*o),r*1.15+.3,d],m=[u,s-(s-u)*.38-f,s-f*1.5,B(s,c,.5),c+.13*r,c*.95,0],h=(e-h2)/.64*6,g=Math.min(5,Math.floor(h)),_=h-g,v=Math.max(0,g-1),y=Math.min(6,g+2);return n[0]=m2(p[v],p[g],p[g+1],p[y],_),n[1]=m2(m[v],m[g],m[g+1],m[y],_),n}function _2(e,t,n){let{H:r,st:i}=t,a=d2(r,i),o=r*1.2+.25;if(e<.6){let t=e/.6*Math.PI*.5;n[0]=o*Math.sin(t)**.8,n[1]=l2(r)*Math.max(0,Math.cos(t))**.7}else n[0]=B(o,a,(e-.6)/.4),n[1]=0;return n}var v2=[0,0],y2=[0,0];function b2(e,t,n){let r=d2(t.H,t.st)*(.35*e+.65*e*e),i=r,a=p2(r,t),o=V(0,.5,t.b),s=V(.93,1.3,t.b);return o>0&&(g2(e,t,v2),i=B(i,v2[0],o),a=B(a,v2[1],o)),s>0&&(_2(e,t,y2),i=B(i,y2[0],s),a=B(a,y2[1],s)),n[0]=i,n[1]=a,n}var x2=[0,0];function S2(e,t){if(e.b<=0||t>d2(e.H,e.st))return p2(t,e);if(e.b>=1.3)return b2(z(t/(e.H*1.2+.25))*.6,e,x2),x2[1];let n=0,r=0;for(let i=40;i>=0;i--){if(b2(h2+(1-h2)*(i/40),e,x2),i<40&&(n-t)*(x2[0]-t)<=0&&n!==x2[0])return B(r,x2[1],(t-n)/(x2[0]-n));n=x2[0],r=x2[1]}return p2(t,e)}var C2=class{field;spec;wave;x;xi;v;heading;status=`prone`;cause=null;time=0;upTime=0;y=0;slope=0;hf=0;lean=0;turn=0;crouch=.3;b=0;H=0;peelSpeed=0;dir=1;slide=0;inTube=!1;noseTime=0;tubeTime=0;topSpeed=0;length=0;nose=0;points=0;tricks=[];onTrick=null;pop=0;stall=0;foam=0;pearl=0;rail=0;loose=0;exit=0;turnStart=0;turnSum=0;turnHf=0;lastTrick=-9;leaving=!1;pumpPhase=0;startX;q={s:0,H:0,st:0,b:0,hol:0};constructor(e,t,n,r,i,a,o){this.field=e,this.spec=t,this.wave=n,this.x=r,this.xi=i,this.v=a,this.heading=o,this.startX=r,this.sample()}get s(){return this.q.s-this.xi}get score(){if(this.upTime<1)return 0;let e=this.wave.H0/e2;return z((Math.min(2.2,this.length*.035)+this.points)*(.62+.075*e),.3,10)}sample(){let e=this.field.slice(this.wave,this.x,this.q);this.b=e.b,this.H=e.H;let t=S2(e,this.xi),n=.12+.04*e.H;this.slope=z((S2(e,this.xi-n)-S2(e,this.xi+n))/(2*n),-.6,o2.maxSlope);let r=u2(e.H,e.st),i=l2(e.H);this.hf=z((t-r)/(i-r+.01)),this.y=t+this.field.chop(this.x,this.s);for(let e of this.field.waves)e!==this.wave&&(this.y+=this.field.waveY(e,this.x,this.s))}near={s:0,H:0,st:0,b:0,hol:0};shownAt(e){let t=z(Math.floor(e+256),0,510),n=this.wave.shown;return B(n[t],n[t+1],z(e+256-t))}surfaceAt(e,t){let n=this.field.slice(this.wave,e,this.near);n.b=this.shownAt(e);let r=S2(n,n.s-t)+this.field.chop(e,t);for(let n of this.field.waves)n!==this.wave&&(r+=this.field.waveY(n,e,t));return r}popUp(){return this.status===`prone`&&(this.status=`popup`,this.pop=0,!0)}get popT(){return this.status===`popup`?this.pop:this.status===`prone`?0:1}wipe(e){this.status!==`wipe`&&(this.status=`wipe`,this.cause=e)}step(e,t){if(this.status===`kickout`||this.status===`bogged`||this.status===`wipe`)return this.status;let{spec:n,q:r}=this;this.time+=e;let i=this.field.speedAt(this.wave,this.x),a=this.H/e2,o=this.status===`riding`;if(this.status===`popup`&&(this.pop+=e/o2.popup,this.pop>=1&&(this.status=`riding`)),this.status===`prone`&&(this.time>o2.popupLate||this.b>.42&&this.H>.5))return this.wipe(`late`),this.status;let s=o?1:this.status===`popup`?.45:.3;this.rail=H(this.rail,t.steer*s,1/n.railTime,e);let[c,l]=n.sweet,u=Math.max(0,a-l)*.05+Math.max(0,c-a)*.12,d=V(1.2,5.5,this.v)*(1-.5*z(u))*(1+.28*-t.weight),f=this.rail*n.turn*d,p=Math.abs(f)*this.v*(1+.32*Math.max(0,this.slope-.7))/(n.grip*(1-.35*z(u)))-1;if(this.slide=H(this.slide,p>0?z(p*1.2*(.6+n.slide)):0,p>0?7:3.2,e),f*=1+this.slide*n.slide*.9,this.heading=w2(this.heading+f*e),this.loose=this.slide>.85&&o?this.loose+e:0,this.loose>o2.slideFall)return this.wipe(`slide`),this.status;let m=-Math.cos(this.heading),h=Math.atan(this.slope),g=Ey*Math.sin(h)*m,_=n.id===`long`?z(t.weight):0;this.nose=H(this.nose,o?_:0,1.6,e);let v=g-n.drag*o2.drag*this.v*Math.abs(this.v)-o2.turnLoss*Math.abs(f)*this.v*(1+n.railTime)-o2.slideLoss*this.slide*this.v*.5,y=1-V(.05,.4,Math.abs(this.slope));if(v-=o2.flatLoss*y*(1-n.glide)*z(this.v/4),v+=z(t.weight)*.5*V(.1,.5,this.slope)-z(-t.weight)*.55,t.pump&&o){this.pumpPhase+=e*1.9;let t=Math.max(0,Math.sin(this.pumpPhase*Math.PI*2));v+=t*o2.pumpGain*n.pump*V(.12,.45,this.slope)*(1-V(8,11.5,this.v))}else this.pumpPhase=0;this.v=Math.max(0,this.v+v*e);let b=i*(1-o2.carry*this.hf*r.st);this.xi+=(this.v*m*Math.cos(h)-b)*e;let x=.12+.05*this.H,S=Math.cos(this.heading),C=-t.steer*this.dir>.4;this.leaving=o&&C&&S>.35&&r.b<.5&&this.xi<x+.3*this.H,o&&this.xi<x&&r.b<.5?(S>(C?.6:.72)?this.exit+=e:this.exit=0,this.exit<.2&&(this.xi=Math.max(this.xi,x),S>.2&&!C&&(this.heading=w2(this.heading+this.dir*S*2.4*e)))):this.exit=0;let w=this.v*Math.sin(this.heading);if(this.x+=w*e,this.length+=Math.hypot(w,i)*e*+!!o,o&&(this.upTime+=e,this.topSpeed=Math.max(this.topSpeed,this.v),Math.abs(w)>.8&&(this.dir=w>0?1:-1)),this.b>=1){let t=this.H*1.2+.35;this.xi<t&&(this.xi=H(this.xi,t,5,e),this.v=H(this.v,i,1.5,e))}return this.sample(),this.lean=H(this.lean,z(this.rail*V(1,6,this.v)*1.1,-1,1),12,e),this.turn=H(this.turn,z(f/2.2,-1,1),10,e),this.crouch=H(this.crouch,t.crouch?1:z(.25+.4*Math.abs(this.rail)+.22*V(.6,1.5,this.slope)-(this.pumpPhase?.3*Math.sin(this.pumpPhase*6.283):0)),9,e),this.hazards(e,t,a,m,o),o&&this.status===`riding`&&this.scoreTurns(e,f,t),this.status}hazards(e,t,n,r,i){let{spec:a,q:o}=this,s=this.slope-(1.05-.36*a.pearl+.25*(1-V(2,6,n)))-.25*Math.max(0,-t.weight)+.2*Math.max(0,t.weight)*(1-this.nose);if(this.pearl=s>0&&r>.82&&this.hf>.25?this.pearl+e*(1+s*3):Math.max(0,this.pearl-e*2),this.pearl>.42)return this.wipe(`pearl`);if(this.inTube=!1,o.b>0&&o.b<1){g2(h2,o,x2);let e=V(0,.5,o.b),n=x2[0]*e,r=B(p2(0,o),x2[1],e),i=S2(o,this.xi)+(t.crouch?.75:1.35);if(!this.leaving&&this.xi<n+.15*this.H&&o.b>.22){let e=z(this.xi/Math.max(.05,n)),t=l2(o.H)-(l2(o.H)-r)*e*e-.1*o.H;if(t>i-.3)this.inTube=!0;else if(o.b<.6&&i-t<.5)this.crouch=1;else if(this.H>1.05||o.b>.85&&this.H>.75)return this.wipe(`lip`)}if(o.b>.93&&this.xi<n&&this.H>.6)return this.wipe(this.inTube?`closeout`:`lip`)}if(this.inTube&&i){this.tubeTime+=e;let t=Math.floor((this.tubeTime-e)/.7);Math.floor(this.tubeTime/.7)>t&&this.award(`tube`,1.5),this.v=Math.max(this.v,this.v+e*.6)}if(o.b>=1){this.foam+=e;let t=o2.foamTime*z(1.9-.42*this.H,.35,1.7)*(i?1:.7);if(this.foam>t&&this.H>.35)return this.wipe(this.openFaceOnOtherSide()?`wrongway`:`closeout`)}else this.foam=Math.max(0,this.foam-e*1.5);this.nose>.8&&this.slope>.15&&this.v>2.5&&(this.noseTime+=e,Math.floor(this.noseTime)>Math.floor(this.noseTime-e)&&this.award(`nose`,.9)),this.xi<-.25-.12*this.H?this.status=this.status===`riding`?`kickout`:`bogged`:(this.stall=this.v<o2.stallSpeed||this.xi>d2(o.H,o.st)*1.05?this.stall+e:0,(this.stall>o2.stallTime||o.H<.22&&i)&&(this.status=`bogged`))}openFaceOnOtherSide(){let e=this.wave.b,t=Math.round(this.startX+256),n=-this.dir;for(let r=6;r<60;r+=3){let i=z(t+n*r,0,e.length-1);if(e[i]<=0&&this.wave.st[i]>.5)return!0}return!1}award(e,t){let n=t/(1+.35*this.tricks.filter(t=>t===e).length);this.points+=n,this.tricks.push(e),this.onTrick?.(e,n)}scoreTurns(e,t,n){let r=Math.sign(t)===Math.sign(this.turnSum)||this.turnSum===0;if(Math.abs(t)>.35&&r){this.turnSum===0&&(this.turnStart=this.time,this.turnHf=this.hf),this.turnSum+=t*e,this.turnHf=Math.max(this.turnHf,this.hf);return}let i=Math.abs(this.turnSum),a=this.time-this.turnStart,o=Math.sign(this.turnSum)*this.dir>0;if(this.turnSum=0,i<.75||this.time-this.lastTrick<.35)return;this.lastTrick=this.time;let s=V(3.5,8.5,this.v);o?i>1.9?this.award(`cutback`,1+.8*s):this.turnHf>.72&&i/Math.max(.12,a)>1.7?this.award(`snap`,.9+1*s):this.award(`top`,.45+.4*s):i>.8&&s>.2&&this.award(`bottom`,.3+.35*s)}},w2=e=>(e=(e+Math.PI)%(Math.PI*2))<0?e+Math.PI:e-Math.PI;function T2(e,t){let n=t.wave.b,r=z(Math.round(t.x+256),1,510);if(n[r]>.6)return-1;for(let e=1;e<45;e++){let i=r-t.dir*e;if(i<0||i>511)break;if(n[i]>.6)return e}return 45}var E2=class{field;ride;dir;skill;flair;phase=`trim`;t=0;out=!1;wait=1.6;hf=-1;climb=0;constructor(e,t,n,r=.8,i=.6){this.field=e,this.ride=t,this.dir=n,this.skill=r,this.flair=i}step(e){let t=this.ride;this.t+=e,this.hf>=0&&(this.climb+=((t.hf-this.hf)/e-this.climb)*Math.min(1,e*8)),this.hf=t.hf;let n=z(this.climb,-1.5,1.5)*(.25+.9*t.spec.railTime),r=Math.min(t2.maxSpeed,this.field.speedAt(t.wave,t.x)),i=T2(this.field,t),a=r*(1-o2.carry*t.hf),o=Math.asin(z(a/Math.max(t.v,.5),0,.98)),s=t.v/Math.max(a,1)-1,c=(e,n)=>Math.asin(z((a+n*t.H*(t.hf-e))/Math.max(t.v,.5),-.3,.98)),l=c(.55,1.6)+n,u=!1,d=!1,f=0;t.upTime<.45?l=Math.max(c(.5,1.6),t.slope>.6?.75:.3):t.b>.12||i<5?(this.phase=`trim`,l=c(.5,1.3)-.12+n,u=t.b<.2,d=t.b>.12,f=.4):this.phase===`trim`&&(u=i<10||t.v<5,this.t>this.wait&&this.flair>0&&i>4&&s>.12+.5*t.spec.railTime&&t.hf>.3&&(this.phase=i>12&&i<40&&t.hf>.4&&t.upTime>2.5?`cut`:`down`,this.t=0)),t.spec.id===`long`&&this.phase===`trim`&&t.upTime>2&&i>7&&t.H<2&&t.hf>.3&&t.hf<.85&&s>0&&(f=1,this.t=0),this.phase===`down`?(l=Math.min(1.15,o+.55),(t.hf+Math.min(0,this.climb)*t.spec.railTime<.28||this.t>1.1)&&(this.phase=`up`,this.t=0)):this.phase===`up`?(l=o-(.35+2.2*z(s,0,.6)),(t.hf+Math.max(0,this.climb)*(.1+1.1*t.spec.railTime)>.66||this.t>1||s<.05)&&(this.phase=`trim`,this.t=0,this.wait=.5+(1-this.flair)*2)):this.phase===`cut`&&(l=2.2,f=-.3,i<6||this.t>1.5)&&(this.phase=`trim`,this.t=0,this.wait=1),t.upTime>2&&(t.H<.4||i>=45&&t.slope<.12&&t.b<=0)&&(l=-1.1);let p=0,m=t.wave.forecast;for(let e=8;e<32;e+=3){let n=Math.round(t.x+256)+this.dir*e;n>0&&n<511&&(t.wave.b[n]>0||m.t[n]-t.wave.age<e/8.6-.1)&&p++}return t.upTime>2&&(p>=4+2*(1-this.skill)||i<0)&&(this.out=!0),this.out&&(l=-1.4,u=!1,d=t.b>.1,f=0),{steer:z(w2(this.dir*(Math.PI/2+l)-t.heading)*(1.8+2.4*this.skill),-1,1),weight:f,pump:u,crouch:d}}},e4=-256;function t4(e){return e<=0?e*.055:.42*(1-Math.exp(-e/9))+.62*(e/70)**2.35}var n4=2400,r4=.25,i4=Float64Array.from({length:2402},(e,t)=>t4(t*r4)),a4=e=>{let t=Math.min(n4,e/r4),n=t|0;return i4[n]+(i4[n+1]-i4[n])*(t-n)},o4=class{session;bar=new Float32Array(512);scour=new Float32Array(512);constructor(e){this.session=e;let t=new Float32Array(512);for(let n=0;n<512;n++){let r=e4+n*1,i=-e.floor;for(let t of e.peaks){let e=r-t.x;i=Math.max(i,t.out-Math.abs(e)*(e<0?t.kNeg:t.kPos))}if(t[n]=i,e.rip){let t=(r-e.rip.x)/e.rip.width;this.scour[n]=Math.exp(-t*t*t*t)}}for(let e=0;e<512;e++){let n=0,r=0;for(let i=-7;i<=7;i++){let a=Math.min(511,Math.max(0,e+i)),o=Math.exp(-(i*i)/24);n+=t[a]*o,r+=o}this.bar[e]=n/r}}at(e,t){let n=Math.min(510.999,Math.max(0,(t-e4)/1)),r=n|0;return e[r]+(e[r+1]-e[r])*(n-r)}depth(e,t){if(t<=0)return t4(t);let n=this.at(this.bar,e)*V(6,48,t),r=a4(Math.max(.5,t-n));return this.session.rip?r+this.at(this.scour,e)*1.3*V(8,40,t)*(1-V(130,190,t)):r}depthSlice(e,t){if(t<=0)return t4(t);let n=a4(Math.max(.5,t-this.bar[e]*(t>48?1:V(6,48,t))));return this.scour[e]<1e-4?n:n+this.scour[e]*1.3*V(8,40,t)*(1-V(130,190,t))}ripCurrent(e,t){return this.session.rip?this.session.rip.speed*this.at(this.scour,e)*V(6,25,t)*(1-V(120,165,t)):0}},s4=1,c4=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return(n-Math.floor(n))*2-1},l4=(e,t)=>{let n=Math.floor(e),r=e-n;return B(c4(n,t),c4(n+1,t),r*r*(3-2*r))},u4=11,d4=class{session;bed;waves=[];time=0;queue=[];horizon=0;r;tex=new Float32Array(20480);onSpawn=null;constructor(e){this.session=e,this.bed=new o4(e),this.r=x1(e.seed*31+7),this.fillQueue(400)}fillQueue(e){let{session:t,r:n}=this;for(;this.horizon<e;){if(t.steady){this.queue.push({at:this.horizon,H0:t.H*R(n,.9,1.03),set:!0}),this.horizon+=Math.min(t.period,u4)*R(n,.94,1.06);continue}let e=this.horizon+t.lull*R(n,.85,1.2);for(;this.horizon<e;)this.queue.push({at:this.horizon,H0:t.H*R(n,.3,.45),set:!1}),this.horizon+=t.period*R(n,.95,1.3);let r=Math.max(2,t.setSize+Math.round(R(n,-1,1)));for(let e=0;e<r;e++){let i=.82+.18*Math.sin(Math.PI*(e+.7)/r);this.queue.push({at:this.horizon,H0:t.H*i*R(n,.93,1.05),set:!0}),this.horizon+=t.period*R(n,.92,1.08)}}}upcoming(){return this.queue}spawn(e,t,n=this.session.angle+R(this.r,-.05,.05),r=t2.spawnS,i=!1){let a=new Set(this.waves.map(e=>e.slot)),o=0;for(;a.has(o);)o++;let s=R(this.r,0,6.28),c=R(this.r,0,6.28),l={id:s4++,slot:o,H0:e,set:t,tilt:n,age:0,fade:0,forecast:null,s:new Float32Array(512),H:new Float32Array(512),st:new Float32Array(512),b:new Float32Array(512),shown:new Float32Array(512),focus:new Float32Array(512)};for(let e=0;e<512;e++){let t=e4+e*1;l.s[e]=r+t*Math.tan(n)+2.2*Math.sin(t*.021+s),l.focus[e]=1+.05*Math.sin(t*.034+c)+.03*Math.sin(t*.079+s)}let u=this.runAhead(l);if(l.forecast=u.f,i)this.jobs.push(u);else for(;u.go(););return this.waves.push(l),this.onSpawn?.(l),l}jobs=[];runAhead(e){let t={...e,s:e.s.slice(),H:e.H.slice(),st:e.st.slice(),b:e.b.slice()},n={t:new Float32Array(512).fill(1/0),s:new Float32Array(512)},r=0;return{f:n,go:()=>{if(r++>=1800)return!1;this.stepWave(t,.06666666666666667);let e=!1;for(let r=0;r<512;r++)t.b[r]>0?n.t[r]===1/0&&(n.t[r]=t.age,n.s[r]=t.s[r]):t.s[r]>12&&(e=!0);return e}}}cTmp=new Float32Array(512);stepWave(e,t){let{bed:n,session:r}=this;e.age+=t,e.fade=Math.min(1,e.fade+t/5);let i=this.cTmp,a=e.H0/t2.gamma;for(let r=0;r<512;r++){let o=e.s[r],s=Math.max(.12,n.depthSlice(r,o));i[r]=Math.min(t2.maxSpeed,t2.speedScale*Math.sqrt(Ey*(s+.55*e.H[r])));let c=e.b[r];if(c<=0){let t=s/a-1,i=t>9?.56:.56+.44*Math.exp(-Math.max(0,t)*.9),l=e.H0*e.focus[r]*i*(n.scour[r]<1e-4?1:1-.3*n.scour[r]*V(170,90,o));e.H[r]=l*e.fade;let u=e.H[r]/(t2.gamma*s);e.st[r]=V(.3,.98,u),u>1&&o>6&&(c=.001)}else{let n=t2.throwBase+t2.throwK*Math.sqrt(Math.max(.2,e.H[r]));if(c<1)c=Math.min(1,c+t/n);else{c=Math.min(2,c+t*.55);let n=o<26?Math.max(t2.boreFloor*s,Math.min(.42,.18+.12*e.H0)*V(26,9,o)):t2.boreFloor*s,i=Math.min(e.H[r],n);e.H[r]+=(i-e.H[r])*(1-Math.exp(-t2.boreDecay*t*(o<14?5:1)))}}e.b[r]=c,o<1&&(e.H[r]*=Math.exp(-t*(o>-3.5?.22:.75)))}let o=0;for(let e=-46;e<=46;e++)o+=i[f4(e)];for(let n=0;n<512;n++){let r=o/93,a=B(i[n],r,.95);e.s[n]-=a*(e.s[n]<0?.95*z(1+e.s[n]/5.2,0,1):1)*t,o+=i[f4(n+46+1)]-i[f4(n-46)]}e.H0>.3&&this.spread(e,t,r.wind)}spread(e,t,n){let r=(.9-.4*n)*t,i=e.b,a=i[0];for(let t=1;t<511;t++){let n=i[t];n<=0&&e.st[t]>.8&&(a>.5||i[t+1]>.5)&&this.r2()<r&&(i[t]=.001),a=n}}seed2=12345;r2(){return this.seed2=this.seed2*0x41c64e6d+12345&0x7fffffff,this.seed2/0x7fffffff}step(e){for(this.time+=e,this.fillQueue(this.time+400);this.queue.length&&this.queue[0].at<=this.time&&this.waves.length<10;){let e=this.queue.shift();this.spawn(e.H0,e.set,void 0,void 0,!0)}for(let e=0;e<6&&this.jobs.length;e++)this.jobs[0].go()||this.jobs.shift();for(let t of this.waves)this.stepWave(t,e);this.waves=this.waves.filter(e=>{let t=-1e9,n=0;for(let r=0;r<512;r+=8)t=Math.max(t,e.s[r]),n=Math.max(n,e.H[r]);return!(t<-3&&n<.07||n<.03&&e.age>20)})}upload(){let e=this.tex;e.fill(0);for(let t of this.waves){let n=t.slot*512*4,r=t.b;for(let i=0;i<512;i++,n+=4){let a=r[i];i>3&&i<508&&(r[i-4]!==a||r[i+4]!==a)&&(a=(r[i-4]+2*r[i-3]+3*r[i-2]+4*r[i-1]+5*a+4*r[i+1]+3*r[i+2]+2*r[i+3]+r[i+4])/25),a>.02&&a<1&&(a=z(a+V(0,.3,a)*(.12*l4(i*.21+this.time*.35,t.slot)+.08*l4(i*.55-this.time*.5,t.slot+40)),.02,1)),e[n]=t.s[i],e[n+1]=t.H[i],e[n+2]=t.st[i],e[n+3]=t.shown[i]=a}}}slice(e,t,n={s:0,H:0,st:0,b:0,hol:0}){let r=z((t-e4)/1,0,510.999),i=r|0,a=r-i;return n.s=B(e.s[i],e.s[i+1],a),n.H=B(e.H[i],e.H[i+1],a),n.st=B(e.st[i],e.st[i+1],a),n.b=B(e.b[i],e.b[i+1],a),n.hol=this.session.hollow,n}tmp={s:0,H:0,st:0,b:0,hol:0};pt=[0,0];waveY(e,t,n){let r=this.slice(e,t,this.tmp),i=r.s-n;if(i<=0||r.b<=0||i>d2(r.H,r.st))return p2(i,r);let a=-1e9,o=0,s=0;for(let e=0;e<=24;e++){b2(e/24,r,this.pt);let[t,n]=this.pt;e>0&&(o-i)*(t-i)<=0&&o!==t&&(a=Math.max(a,B(s,n,(i-o)/(t-o)))),o=t,s=n}return a>-1e8?a:p2(i,r)}chop(e,t){let n=this.time;return(.035+.05*Math.max(0,-this.session.wind))*(Math.sin(e*.31+t*.52+n*1.7)+.7*Math.sin(-e*.53+t*.41+n*2.1)+.5*Math.sin(e*.9-t*.35+n*2.7))*V(0,25,t)}heightAt(e,t){let n=this.chop(e,t);for(let r of this.waves)n+=this.waveY(r,e,t);return n}surface(e,t){let n={y:this.heightAt(e,t),wave:null,xi:0,b:0,H:0,slope:0};n.slope=(this.heightAt(e,t+.35)-this.heightAt(e,t-.35))/.7;let r=0;for(let i of this.waves){let a=this.slice(i,e,this.tmp),o=a.s-t,s=o>0?d2(a.H,a.st):s2(a.H,a.st)*1.6,c=a.H*(1-Math.min(1,Math.abs(o)/s));c>r&&(r=c,n.wave=i,n.xi=o,n.b=a.b,n.H=a.H)}return n}nextWave(e,t,n=0){let r=null;for(let i of this.waves){let a=this.slice(i,e,this.tmp),o=a.s-t;o>-.5&&a.H>=n&&(!r||o<r.dist)&&(r={wave:i,dist:o,eta:o/this.speedAt(i,e)})}return r}speedAt(e,t){let n=this.slice(e,t,this.tmp),r=Math.max(.12,this.bed.depth(t,n.s));return Math.min(t2.maxSpeed,t2.speedScale*Math.sqrt(Ey*(r+.55*n.H)))}},f4=e=>e<0?0:e>511?511:e;function p4(e,t){let n=e.forecast,r=z(Math.round((t-e4)/1),0,511),i=e=>{let t=z(r+e*32,0,511),i=z(r+e*4,0,511),a=n.t[t]-n.t[i];return a===1/0?.1:a<=.05?99:Math.abs(t-i)/a},a=i(-1),o=i(1),s=e=>e<11;return{neg:a,pos:o,peel:s(a)&&s(o)?`both`:s(a)?`right`:s(o)?`left`:`closeout`}}var m4=400,h4=1.6,g4=()=>({mx:0,my:0,sprint:!1,space:!1,spaceHit:!1,dive:!1,diveHit:!1,focus:!1,lookLeft:!1,lookRight:!1,finish:!1,yaw:0,lookY:0}),_4=class{el;keys=new Set;hits=new Set;dx=0;dy=0;drag=null;locked=!1;onKey=null;constructor(e){this.el=e,addEventListener(`keydown`,e=>{[`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.hits.add(e.code),this.onKey?.(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.drag=null}),addEventListener(`pointerdown`,e=>{if(e.target===this.el){this.drag={x:e.clientX,y:e.clientY};try{this.el.setPointerCapture(e.pointerId)}catch{}}});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{this.drag=null});addEventListener(`pointermove`,e=>{this.locked?(this.dx+=z(e.movementX,-400,m4),this.dy+=z(e.movementY,-400,m4)):this.drag&&(this.dx+=(e.clientX-this.drag.x)*h4,this.dy+=(e.clientY-this.drag.y)*h4),this.drag&&={x:e.clientX,y:e.clientY}}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.el})}lock(){try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.exitPointerLock()}down(...e){return e.some(e=>this.keys.has(e))}hit(e){let t=this.hits.has(e);return this.hits.delete(e),t}clearHits(){this.hits.clear(),this.dx=this.dy=0}read(e,t){let n=this.down.bind(this);return{mx:+!!n(`KeyD`,`ArrowRight`)-!!n(`KeyA`,`ArrowLeft`),my:+!!n(`KeyW`,`ArrowUp`)-!!n(`KeyS`,`ArrowDown`),sprint:n(`ShiftLeft`,`ShiftRight`),space:n(`Space`),spaceHit:this.hit(`Space`),dive:n(`KeyC`),diveHit:this.hit(`KeyC`),focus:n(`KeyF`),lookLeft:n(`KeyQ`),lookRight:n(`KeyE`),finish:this.hit(`Enter`),yaw:e,lookY:t}}};function v4(e){let t=e.session,n=e.field.bed,r=t.peaks[1].x,i=-1;if(t.rip)r=t.rip.x;else for(let e=t.peaks[0].x;e<=t.peaks[2].x;e+=2){let t=9;for(let r=25;r<130;r+=5)t=Math.min(t,n.depth(e,r)/(.4+r/130));t>i&&(i=t,r=e)}let a=t.H/.78,o=40,s=t.peaks[1].x;for(let e=30;e<210;e+=1)n.depth(s,e)<a&&(o=e);return{out:r,peakX:s,peakS:o}}var y4=(e,t)=>t.forecast.s[z(Math.round(e.x+256),0,511)],b4=class{g;o;goal=`out`;target=null;brain=null;side=1;stuck=0;plan;log=[];constructor(e,t={rides:1}){this.g=e,this.o=t,this.plan=v4(e)}way={x:0,s:0};queue(e,t){let n=this.g,r=n.field,i=this.o.rude;if(this.goal!==`catch`)for(let e of r.waves){let r=t.map.takeoff(e,5);if(!(!e.set||!r||r.eta>8||r.eta<4.5||Math.hypot(n.x-r.x,n.s-r.s)>16)&&(i||t.yours===e||!t.surfers.some(t=>t.wave===e&&!t.backup))){this.target=e,this.side=r.dir,this.goal=`catch`;break}}if(this.goal===`catch`){let i=this.target,a=t.map.takeoff(i,5),o=z(Math.round(n.x+256),0,511);if(!a||a.eta<-1.8||i.s[o]<n.s-3)return this.goal=`lineup`,this.stuck++,e;let s=i.s[o]-n.s<r.speedAt(i,n.x)*2.2-n.spec.sprint*1.45+1+.3*i.H0,c=a.x-n.x,l=a.s-n.s;return!s&&a.eta>4&&Math.hypot(c,l)>2?(this.steer(e,Math.atan2(c,l)),e.my=1,e):(this.steer(e,Math.PI-this.side*.25),e.my=+!!s,e.sprint=s,e)}let a=t.spots[i?0:Math.min(t.playerRank,t.spots.length-1)],o=t.map.route(n.x,n.s,a.x,a.s,this.way),s=o.x-n.x,c=o.s-n.s,l=Math.hypot(s,c);return l>2.4?(e.my=+(this.steer(e,Math.atan2(s,c))<1.2),e.sprint=l>25&&n.stamina>.6):this.steer(e,0),e}steer(e,t){let n=w2(t-this.g.heading);return e.mx=z(n*2.5,-1,1),Math.abs(n)}step(e){let t=this.g,n=g4(),{out:r,peakX:i,peakS:a}=this.plan;if(t.mode===`beach`){let e=this.goal===`in`,i=(e?t.x:r)-t.x;return e?(n.my=-1,t.canFinish&&(n.finish=!0)):(n.yaw=Math.abs(i)>4&&t.s<0?Math.atan2(i,6):0,n.my=1,n.sprint=t.stamina>.5),n}if(t.mode===`ride`){let r=t.ride;if(r.status===`prone`)return n.spaceHit=r.time>.12,n.mx=this.side*-.2,n;this.brain||=new E2(t.field,r,this.side,.9,.7);let i=this.brain.step(e);return n.mx=i.steer,n.my=i.weight,n.space=i.pump,n.dive=i.crouch,n}if(this.brain=null,t.mode===`under`)return this.o.reckless?(n.mx=1,n):(t.hold.phase===`rise`&&(n.space=!0,n.lookY=1),n);if(t.mode===`float`||t.mode===`dive`||t.mode===`foam`)return t.mode===`foam`&&(n.my=1),n;if(t.mode!==`paddle`)return n;let o=t.nextImpact();if(this.goal===`in`||t.condition!==`dazed`&&t.condition!==`lungs`||this.o.reckless||(this.goal=`in`),this.goal!==`in`&&o&&this.o.diveWell!==!1&&Math.cos(t.heading)>.5){let e=t.spec.dive===`duck`?i2.duckBest:i2.rollBest+.1;if(o.eta<=e)return n.diveHit=!0,n}if(this.goal===`out`&&t.rides.length>=this.o.rides&&(this.goal=`in`),this.goal===`out`){let e=r-t.x;return this.steer(n,z(e*.05,-.7,.7)),n.my=1,n.sprint=t.stamina>.35&&!!o,t.s>a+14&&(this.goal=`lineup`,this.log.push(`out ${t.timeOut.toFixed(0)}s`)),n}if(this.goal===`lineup`||this.goal===`wait`){if(t.rides.length>=this.o.rides)return this.goal=`in`,n;if(this.o.lineup)return this.queue(n,this.o.lineup);let e=t.field,r=null,o=1e9;for(let n of e.waves){let i=e.slice(n,t.x).s-t.s;n.set&&i>0&&i<o&&(o=i,r=n)}let s=z(Math.round(i+256),0,511),c=(r?.forecast?.s[s]||a)+(this.o.sit??3.5),l=r?p4(r,i):null;this.side=l&&l.peel===`left`?1:l&&l.peel===`right`?-1:l&&l.pos<l.neg?1:-1;let u=i+this.side*(this.o.edge??5)-t.x,d=c-t.s,f=Math.hypot(u,d);return r&&o<9+t.spec.len*5&&f<12?(this.goal=`catch`,this.target=r,n):(f>4?(this.steer(n,Math.atan2(u,d)),n.my=1,n.sprint=f>25&&t.stamina>.6):this.steer(n,0),n)}if(this.goal===`catch`&&this.o.lineup)return this.queue(n,this.o.lineup);if(this.goal===`catch`){let e=t.field.slice(this.target,t.x).s-t.s,r=this.steer(n,Math.PI-this.side*-.25*-1);return n.my=+(e<12&&r<1.2),n.sprint=e<9,(e<-3||t.s<y4(t,this.target)-14)&&(this.goal=`lineup`,this.stuck++),n}return this.steer(n,Math.PI),n.my=1,n.sprint=t.stamina>.4,n}after(){let e=this.g;(e.mode===`under`||e.mode===`float`||e.mode===`ride`||e.mode===`foam`)&&this.goal!==`in`&&(this.goal=e.rides.length>=this.o.rides&&e.mode!==`ride`?`in`:e.s>this.plan.peakS+6?`lineup`:`out`)}},x4=[`night`,`sunrise`,`day`];function S4(e,t={}){let n=x1(e*7919+13),r=n(),i=t.kind??(r<.34?`rip`:r<.6?`shoulder`:r<.84?`lull`:`heavy`),a=t.faceFt??(i===`heavy`?R(n,6.5,10):i===`lull`?R(n,3,6.5):R(n,2,7)),o=z((a-2)/8),s=R(n,-.5,1);return{seed:e,kind:i,faceFt:a,look:t.look??S1(n,x4),H:a*e2,period:R(n,10,13)+o*3,setSize:Math.round(R(n,3,4.4)+o),lull:i===`heavy`?R(n,32,40):R(n,38,62),steady:t.steady??!1,wind:s,hollow:z(.35+.35*s+.35*o+R(n,-.1,.1),.15,1),angle:R(n,-.07,.07),...C4(n,i)}}function C4(e,t){let n=t===`lull`||t===`heavy`?R(e,165,185):R(e,192,212),r=R(e,-18,18),i=[r-n,r,r+n],a=()=>R(e,.9,1.2),o=()=>R(e,.1,.22),s=i.map((t,n)=>{let r=n===1?S1(e,[`both`,`both`,`left`,`right`]):S1(e,[`both`,`left`,`right`,`shut`]);return{x:t,out:n===1?R(e,4,12):R(e,-10,6),kNeg:r===`both`||r===`right`?a():o(),kPos:r===`both`||r===`left`?a():o()}});s[1].kPos>.5&&(s[2].kNeg=Math.max(s[2].kNeg,R(e,.8,1.1))),s[1].kNeg>.5&&(s[0].kPos=Math.max(s[0].kPos,R(e,.8,1.1)));let c=null;if(t===`rip`){let t=e()<.5?0:1;c={x:(i[t]+i[t+1])/2+R(e,-12,12),width:R(e,13,19),speed:R(e,.7,1.2)},s[t].kPos=Math.max(s[t].kPos,.95),s[t+1].kNeg=Math.max(s[t+1].kNeg,.95)}else if(t===`shoulder`){let t=e()<.5?0:1;s[t].kPos=R(e,1.05,1.25),s[t+1].kNeg=R(e,1.05,1.25)}return{peaks:s,floor:t===`rip`||t===`shoulder`?R(e,80,92):R(e,56,66),rip:c}}var w4=`
uniform float uTime;
uniform vec3 uSkyTop,uSkyMid,uSkyLow,uBand,uHalo,uSun,uSunDir,uAmbient,uHaze,uShadow,uCloud,uCloudLit;
uniform float uBandW,uSunSize,uStars,uHazeDist,uSparkle;
uniform vec2 uRes;
uniform sampler2D uNoise,uNormals,uPuffs;

float hash11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
vec3 hash32(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}

/** Smooth sky without stars or clouds: cheap enough for reflections. */
vec3 skyBase(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uSkyLow,uSkyMid,smoothstep(0.,.16,h));
  c=mix(c,uSkyTop,smoothstep(.1,.62,h));
  float sd=max(dot(d,uSunDir),0.);
  c+=uHalo*(pow(sd,9.)*.30+pow(sd,90.)*.7);
  float az=.6+.4*max(0.,dot(normalize(d.xz+1e-5),normalize(uSunDir.xz)));
  float bd=abs(d.y-uBandW*.5)/uBandW;
  c=mix(c,uBand,clamp(exp(-bd*bd*1.1)*(.25+.75*az),0.,.92)); c+=uBand*exp(-bd*.32)*.13*az;
  return c;
}
vec3 applyHaze(vec3 col,vec3 world){
  float dist=length(world-cameraPosition);
  vec3 d=(world-cameraPosition)/max(dist,1e-3);
  float f=1.-exp(-pow(dist/uHazeDist,1.35));
  vec3 hz=mix(uHaze,skyBase(vec3(d.x,.012,d.z)),.35);
  return mix(col,hz,f);
}

`,T4=e=>typeof e==`number`?`float`:e instanceof F||e instanceof P?`vec3`:e instanceof N?`vec2`:e instanceof pr?`sampler2D`:`vec4`;function E4(e,t={}){let n=Object.entries(t.uniforms??{}).map(([e,t])=>`uniform ${T4(t.value)} ${e};`).join(` `);return new lu({side:t.doubleSide?2:0,vertexColors:!!t.vertexColors,uniforms:{...e.u,uBase:{value:new F(t.color??0xffffff)},uGloss:{value:t.gloss??.25},uRim:{value:t.rim??.6},uWrap:{value:t.wrap??.45},uWet:{value:0},...t.uniforms},vertexShader:`
      #include <common>
      #include <color_pars_vertex>
      #include <skinning_pars_vertex>
      varying vec3 vW,vN,vL; varying vec2 vUv2; uniform float uTime; ${n}
      void main(){
        vUv2=uv; vL=position;
        #include <color_vertex>
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        ${t.vertex??``}
        vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
        #ifdef USE_INSTANCING
          wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
        #endif
        wp=modelMatrix*wp; vW=wp.xyz; vN=normalize(mat3(modelMatrix)*wn);
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:`
      #include <common>
      #include <color_pars_fragment>
      varying vec3 vW,vN,vL; varying vec2 vUv2;
      ${w4}
      uniform vec3 uBase; uniform float uGloss,uRim,uWrap,uWet; ${n}
      void main(){
        vec3 base=uBase;
        #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)||defined(USE_INSTANCING_COLOR)
          base*=vColor.rgb;
        #endif
        vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
        vec3 V=normalize(cameraPosition-vW); float gloss=max(uGloss,uWet*.85);
        ${t.surface??``}
        float nl=dot(N,uSunDir);
        float dif=clamp((nl+uWrap)/(1.+uWrap),0.,1.); dif*=dif*(3.-2.*dif)*.5+.5;
        vec3 sky=mix(uAmbient*.42+uShadow*.5,uAmbient*.85+uSkyLow*.22,N.y*.5+.5);
        // Key light from behind the camera's shoulder keeps the back view readable at night.
        float fill=clamp(dot(N,normalize(V+vec3(.25,.9,0.)))*.6+.4,0.,1.);
        vec3 col=base*(sky*.62+uSun*dif*.36+fill*fill*.62);
        float fr=pow(1.-max(dot(N,V),0.),3.);
        col+=(uSkyLow*.8+uSun*.35)*fr*uRim*(.35+.65*smoothstep(-.3,.6,nl+N.y*.5));
        vec3 R=reflect(-V,N);
        col+=(skyBase(R)*(.05+.95*fr)*.55+uSun*pow(max(dot(R,uSunDir),0.),mix(12.,120.,gloss))*1.2+vec3(1.)*pow(max(dot(R,normalize(vec3(-.35,.8,.5))),0.),40.)*.25)*gloss;
        ${t.after??``}
        gl_FragColor=vec4(applyHaze(col,vW),1.);
      }`})}function e3(e){return new lu({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,uniforms:{uSunDir:e.u.uSunDir,uShadow:e.u.uShadow,uGround:{value:0},uSlope:{value:.055},uZ0:{value:0},uAlpha:{value:.62}},vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      uniform vec3 uSunDir; uniform float uGround,uSlope,uZ0; varying float vD;
      void main(){
        #include <skinbase_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 wp=modelMatrix*vec4(transformed,1.);
        vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.34),uSunDir.z));
        float h=wp.y-(uGround+(wp.z-uZ0)*uSlope); float t=max(h,0.)/(L.y-L.z*uSlope);
        wp.xyz-=L*t; wp.y+=.012; vD=max(h,0.);
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:`uniform vec3 uShadow; uniform float uAlpha; varying float vD; void main(){ gl_FragColor=vec4(uShadow*.35,uAlpha*(1.-smoothstep(.6,2.6,vD)*.55)); }`})}var t3={short:{id:`short`,name:`Shortboard`,fins:`Thruster`,blurb:`6'0". Tight and sharp in steep waves. Slow to paddle, bogs down in weak surf.`,len:1.83,width:.48,thick:.06,paddle:1.5,sprint:2.3,catchSlope:.46,dive:`duck`,diveWindow:.62,diveDepth:1,push:.8,turn:2.7,railTime:.16,grip:20,slide:.25,drag:.128,glide:.25,pump:1.35,pearl:.55,sweet:[3,12]},fish:{id:`fish`,name:`Fish`,fins:`Twin fin`,blurb:`5'6". Fast and loose, flies over flat sections. Tail lets go if you push too hard.`,len:1.68,width:.54,thick:.066,paddle:1.6,sprint:2.42,catchSlope:.4,dive:`duck`,diveWindow:.5,diveDepth:.8,push:.92,turn:2.3,railTime:.2,grip:12.5,slide:.8,drag:.095,glide:.75,pump:1.1,pearl:.65,sweet:[2,5]},fun:{id:`fun`,name:`Funboard`,fins:`2+1`,blurb:`7'6". Steady and forgiving, catches waves early. Hard to get under whitewater.`,len:2.29,width:.56,thick:.073,paddle:1.75,sprint:2.58,catchSlope:.31,dive:`duck`,diveWindow:.34,diveDepth:.5,push:1.15,turn:1.6,railTime:.32,grip:14.5,slide:.35,drag:.108,glide:.6,pump:.65,pearl:.8,sweet:[2,5]},long:{id:`long`,name:`Longboard`,fins:`Single fin`,blurb:`9'2". Glides into anything, big slow turns, walk to the nose. Turtle roll only.`,len:2.79,width:.58,thick:.078,paddle:1.9,sprint:2.75,catchSlope:.22,dive:`roll`,diveWindow:.44,diveDepth:.3,push:1.4,turn:1.05,railTime:.5,grip:10.5,slide:.3,drag:.1,glide:.85,pump:.25,pearl:1.25,sweet:[1,4]}},n3=[`short`,`fish`,`fun`,`long`],r3={short:{base:0xf4f6ff,a:0xff4a12,b:1780688,nose:1.55,tail:.6,wide:.52,tailShape:`squash`,rocker:.11},fish:{base:3334352,a:0xfff3da,b:0xff3f9a,nose:1.15,tail:.72,wide:.55,tailShape:`swallow`,rocker:.07},fun:{base:0xffd84a,a:0xff7a2a,b:0xffffff,nose:.95,tail:.62,wide:.54,tailShape:`round`,rocker:.1},long:{base:0xfff0dc,a:0xc22a4a,b:5909216,nose:.62,tail:.6,wide:.52,tailShape:`square`,rocker:.13}};function i3(e,t){let n=r3[e],r=n.wide;if(t>r)return Math.max(0,1-((t-r)/(1-r))**2.1)**(.5*n.nose+.12);let i=(r-t)/r,a=1-(1-n.tail)*i**2.2,o=n.tailShape===`round`?.13:n.tailShape===`square`?.018:.03;return t<o&&(a*=Math.sqrt(Math.max(0,1-(1-t/o)**2)*.98+1e-4)),a}function a3(e,t){let n=r3[e].rocker,r=t-.46;return r>0?n*(r/.54)**2.6:n*.42*(-r/.46)**2.4}function o3(e,t){let n=t3[t],r=r3[t],i=[],a=[],o=[];for(let e=0;e<=72;e++){let o=e/72,s=o<.5?.5*(o*2)**1.7:1-.5*((1-o)*2)**1.7,c=Math.max(.001,i3(t,s)*n.width*.5),l=n.thick*(.35+.65*Math.sin(Math.PI*Math.min(1,Math.max(0,.06+.9*s)))**.6)*Math.min(1,c/.07);for(let e=0;e<=28;e++){let o=e/28*Math.PI*2,u=Math.cos(o),d=Math.sin(o),f=c*Math.sign(u)*Math.abs(u)**.62,p=d>0?l*.42*d**.9-l*.42:-l*.42-l*.58*(-d)**.8,m=(s-.5)*n.len;r.tailShape===`swallow`&&s<.16&&(m+=(1-s/.16)*.15*(1-Math.min(1,Math.abs(f)/(c+1e-4)))),i.push(f,p+a3(t,s),m),a.push(f/(n.width*.5),s)}}for(let e=0;e<72;e++)for(let t=0;t<28;t++){let n=e*29+t,r=n+1,i=n+28+1,a=i+1;o.push(n,r,i,r,a,i)}let s=new es;s.setAttribute(`position`,new I(new Float32Array(i),3)),s.setAttribute(`uv`,new I(new Float32Array(a),2)),s.setIndex(o),s.computeVertexNormals();let c=e=>({value:new F(e)}),l={short:`float d=abs(vUv2.x)-.5*(1.-t); base=mix(base,uA,step(.72,t)*step(abs(fract((t-.72)*9.)-.5),.22)); base=mix(base,uB,smoothstep(.012,.0,abs(vUv2.x)-.012));`,fish:`float r=length(vec2(vUv2.x*.5,(t-.52)*3.4)); base=mix(base,uA,smoothstep(.02,.0,abs(r-.42)-.05)); base=mix(base,uB,smoothstep(.02,.0,abs(r-.62)-.04)); base=mix(base,uA,smoothstep(.02,.0,abs(vUv2.x)-.02));`,fun:`base=mix(base,uA,smoothstep(-.02,.02,(t-.30)+vUv2.x*.10)*smoothstep(.02,-.02,(t-.47)+vUv2.x*.10)); base=mix(base,uB,smoothstep(.01,.0,abs((t-.50)+vUv2.x*.10)-.012));`,long:`base=mix(base,uA,smoothstep(.03,.0,abs(abs(vUv2.x)-.46)-.07)); base=mix(base,uB,smoothstep(.03,.0,abs(abs(vUv2.x)-.24)-.03)); base=mix(base,uA,smoothstep(.02,.0,abs(vUv2.x)-.02)); base=mix(base,uA,smoothstep(.86,.862,t));`},u=t===`short`||t===`fish`?`vec3 ln=cross(dFdx(vL),dFdy(vL)); if(ln.y>0.&&t<.24&&t>.035&&abs(vUv2.x)<.62){ base=vec3(.03,.035,.12)*(.8+.5*step(.5,fract(t*70.))); gloss=.05; }`:``,d=E4(e,{color:r.base,gloss:.7,rim:.7,surface:`float t=vUv2.y; ${l[t]} ${u}`,after:`float mc=max(col.r,max(col.g,col.b)); if(mc>.45) col*=(.45+.3*(1.-exp(-(mc-.45)/.6)))/mc; // white decks stay under the glow, so feet and stripes read`,uniforms:{uA:c(r.a),uB:c(r.b)}}),f=new Si;f.name=`board`,f.add(new rc(s,d));let p=E4(e,{color:t===`long`?r.a:r.b,gloss:.8,rim:.9,doubleSide:!0}),m=(e,r,i,a,o,s)=>{let c=new rc(s3(i,a),p),l=r/n.len;c.position.set(e,a3(t,l)-n.thick*.85,-n.len/2+r),c.rotation.set(0,-o*Math.sign(e),-s*Math.sign(e)),f.add(c)};return t===`short`&&(m(0,.1,.115,.11,0,0),m(.155,.3,.115,.115,.06,.1),m(-.155,.3,.115,.115,.06,.1)),t===`fish`&&(m(.165,.2,.13,.2,.03,.08),m(-.165,.2,.13,.2,.03,.08)),t===`fun`&&(m(0,.22,.18,.15,0,0),m(.165,.4,.085,.09,.05,.1),m(-.165,.4,.085,.09,.05,.1)),t===`long`&&m(0,.28,.25,.19,0,0),f}function s3(e,t){let n=[],r=[];for(let r=0;r<=12;r++){let i=r/12,a=-e*i,o=t*.75*i**1.6,s=t*Math.sqrt(Math.max(0,1-i**2.4))*(1-.35*i)+.004,c=.0045*(1-.7*i),l=t*.5-o,u=l-s;n.push(0,a,l,c,a,(u+l)/2,0,a,u,-c,a,(u+l)/2)}for(let e=0;e<12;e++)for(let t=0;t<4;t++){let n=e*4+t,i=e*4+(t+1)%4,a=n+4,o=i+4;r.push(n,i,a,i,o,a)}let i=new es;return i.setAttribute(`position`,new I(new Float32Array(n),3)),i.setAttribute(`uv`,new I(new Float32Array(n.length/3*2),2)),i.setIndex(r),i.computeVertexNormals(),i}var c3={ok:0,winded:1,dazed:2,lungs:3,dead:4},l3=(e,t)=>c3[e]>=c3[t]?e:t,u3=class{H;breath;lungs;stamina;phase=`tumble`;time=0;depth;tumbleFor;tookWater=!1;constructor(e,t,n,r,i,a){this.H=e,this.breath=n,this.lungs=r,this.stamina=i;let o=t*(a?.5:1);this.tumbleFor=(a2.tumbleBase+a2.tumblePerM*e)*o*B(1.18,1,i),this.depth=Math.min(a?.8:9,(a2.depthBase+a2.depthK*e**1.3)*(.7+.3*t))}step(e,t,n,r){if(this.phase===`up`||this.phase===`drowned`)return;this.time+=e;let i=this.lungs||this.tookWater?1.35:1,a=a2.calmBurn;this.phase===`tumble`?(t&&(a=a2.fightBurn),this.time>=this.tumbleFor&&(this.phase=`rise`)):(n>0&&(a=a2.swimBurn),this.depth-=(a2.buoyancy+n*(r<0?r*.3:r)*a2.swimSpeed*B(.7,1,this.stamina))*e,this.depth<=0&&(this.phase=`up`)),this.breath-=a*i*e,this.breath<=0&&this.phase!==`up`&&(this.lungs||this.tookWater?(this.phase=`drowned`,this.breath=0):(this.tookWater=!0,this.breath=a2.emergency)),this.breath=z(this.breath)}result(){return this.phase===`drowned`?`dead`:this.tookWater||this.lungs?`lungs`:this.time>a2.dazedAfter||this.breath<a2.dazedBreath?`dazed`:this.time>a2.windedAfter?`winded`:`ok`}};function d3(e,t,n,r){let i=e.dive===`duck`?Math.abs(t-i2.duckBest):Math.max(0,i2.rollBest-.25-t,t-i2.rollBest-.45),a=e.diveWindow*.5*B(.6,1,r)*z(1.3-.17*n,.5,1.2),o=t>(e.dive===`duck`?i2.duckBest:i2.rollBest);return i<=a?{r:`good`,why:`timed`}:{r:i<=a*2.1?`poor`:`bad`,why:o?`early`:`missed`}}var f3=class{session;board;ground;field;spec;mode=`beach`;x=0;s=-14;y=0;heading=0;v=0;wear=0;stamina=1;breath=1;condition=`ok`;condTime=0;dive=null;ride=null;hold=null;rides=[];enteredWater=!1;timeOut=0;restT=0;floatT=0;wadeDepth=0;walked=0;strokes=0;idle=0;effort=0;insight=0;events=[];lastWipe=null;deathNote=``;knock=null;push=0;pushX=0;met=new Set;foamWave=null;r;tilt=0;pitch=0;constructor(e,t,n={heightAt:(e,t)=>.055*t}){this.session=e,this.board=t,this.ground=n,this.field=new d4(e),this.spec=t3[t],this.r=x1(e.seed+99),this.y=n.heightAt(this.x,-this.s);for(let e=0;e<2700;e++)this.field.step(1/60)}setBoard(e){this.board=e,this.spec=t3[e]}setGround(e){this.ground=e,this.y=e.heightAt(this.x,this.z)}get z(){return-this.s}get inWater(){return![`beach`,`rest`,`done`].includes(this.mode)}get canFinish(){return this.mode===`beach`&&this.enteredWater&&this.s<-3&&this.condition!==`dazed`&&this.condition!==`lungs`}get breathCap(){return(this.condition===`lungs`?.5:1)*(1-a2.wearBreath*this.wear)}get speedCap(){return this.condition===`dazed`?.62:this.condition===`lungs`?.55:this.condition===`winded`?.85:1}get bestRide(){return this.rides.reduce((e,t)=>Math.max(e,t.score),0)}get total(){return this.rides.map(e=>e.score).sort((e,t)=>t-e).slice(0,2).reduce((e,t)=>e+t,0)}drain(){let e=this.events;return this.events=[],e}say(e){this.events.push(e)}update(e,t){let n=this.stamina;if(this.advance(e,t),this.session.steady){let e=this.stamina-n;this.stamina=z(n+e*(e<0?.5:2))}}advance(e,t){if(this.mode===`done`){this.field.step(e);return}if(this.field.step(e),this.mode===`dead`)return;this.enteredWater&&(this.timeOut+=e),t.focus?this.insight=Math.min(1,this.insight+e/20):this.mode===`beach`&&Math.abs(w2(t.yaw))<1.1&&(this.insight=Math.min(.7,this.insight+e/80)),this.condTime+=e,this.condition===`winded`&&this.condTime>22&&(this.condition=`ok`,this.say({t:`recovered`}));let n=this.condition===`winded`?.6:this.condition===`ok`?1:.45;if(this.stamina>n&&(this.stamina=H(this.stamina,n,.8,e)),this.mode===`under`){let t=this.hold;this.wear=Math.min(1,this.wear+e*(t.time>a2.wearAfter?a2.wearPerSec:a2.wearShort*z(t.H-.35)))}else this.wear=Math.max(0,this.wear-e*a2.wearOff),this.breath=Math.min(this.breathCap,this.breath+e*.11);let r=Math.exp(-1.7*e);switch(this.s-=this.push*e,this.x+=this.pushX*e,this.push*=r,this.pushX*=r,this.mode){case`beach`:this.walk(e,t);break;case`rest`:this.rest(e);break;case`paddle`:this.paddle(e,t);break;case`dive`:this.diving(e,t);break;case`foam`:this.foaming(e,t);break;case`ride`:this.riding(e,t);break;case`under`:this.under(e,t);break;case`float`:this.floating(e,t)}this.x=z(this.x,-205,205),this.knock&&(this.knock=null,[`paddle`,`float`,`dive`].includes(this.mode)?this.wipe(`knocked`,.5,.75):this.mode===`ride`&&this.wipe(`knocked`,this.ride.H,.8))}skirt=0;skirtFor=0;stepRound(e,t){let n=this.x,r=this.s,i=t=>{let i=this.heading+t;this.x=n+Math.sin(i)*e,this.s=r+Math.cos(i)*e;for(let e=0;e<2;e++)for(let e of this.ground.solids??[]){let t=this.x-e.x,n=-this.s-e.z,r=Math.hypot(t,n),i=e.r+.3;r<i&&r>.001&&(this.x=e.x+t/r*i,this.s=-(e.z+n/r*i))}return Math.hypot(this.x-n,this.s-r)>e*.5};if(this.skirtFor-=t,!(this.skirtFor<=0&&i(0))&&!(e<1e-4)){this.skirtFor<=0&&(this.skirt=i(.9)?1:i(-.9)?-1:i(1.6)?1:-1,this.skirtFor=.45);for(let e of[this.skirt,-this.skirt])for(let t of[.9,1.6,2.3])if(i(e*t)){this.skirt=e;return}this.x=n,this.s=r}}walk(e,t){let n=this.s>-6?this.field.bed.depth(this.x,this.s)+this.eta():-1;this.wadeDepth=Math.max(0,n);let r=V(.1,.65,n),i=Math.hypot(t.mx,t.my),a=i>.1?(t.sprint&&this.stamina>.05?n2.run:n2.walk)*B(1,n2.wadeSlow,r)*this.speedCap:0;if(this.v=H(this.v,a,8,e),i>.1){let n=t.yaw+Math.atan2(t.mx,t.my);this.heading=w2(this.heading+w2(n-this.heading)*(1-Math.exp(-9*e)))}this.stepRound(this.v*e,e),this.s=Math.max(this.s,-52),this.x=z(this.x,-168,168);let o=Math.floor(this.walked/.75);this.walked+=this.v*e,Math.floor(this.walked/.75)>o&&this.say({t:`step`,left:o%2==0,x:this.x,z:this.z,yaw:this.heading,wet:n>.02});let s=this.s>0?-this.field.bed.depth(this.x,this.s):this.ground.heightAt(this.x,this.z);this.y=H(this.y,s,14,e),this.stamina=Math.min(1,this.stamina+e*(t.sprint&&this.v>3?-.011:.045)),n>.1&&(this.enteredWater=!0);for(let e of this.contacts())e.H>.2&&r>.12&&(this.push=Math.max(this.push,e.H*3.2*r),this.say({t:`hit`,H:e.H*.6}));this.s<-1.5&&(this.condition===`dazed`||this.condition===`lungs`)?(this.mode=`rest`,this.restT=0):n>n2.floatDepth&&this.s>8||t.spaceHit&&n>.32?(this.mode=`paddle`,this.v=Math.min(this.v,1),this.idle=0,this.say({t:`mount`})):t.finish&&this.canFinish&&(this.mode=`done`,this.say({t:`done`}))}rest(e){this.restT+=e,this.v=0,this.y=this.ground.heightAt(this.x,this.z),this.stamina=Math.min(.8,this.stamina+e*.06),this.wear=Math.max(0,this.wear-e/a2.restTime),this.breath=Math.min(1,this.breath+e*.1),this.restT>a2.restTime&&(this.condition=`ok`,this.mode=`beach`,this.say({t:`recovered`}))}eta(){return this.field.heightAt(this.x,this.s)}onSurface(e,t=16){let n=this.field,r=Math.max(.35,this.spec.len*.32),i=this.heading,a=Math.sin(i),o=Math.cos(i),s=n.heightAt(this.x,this.s),c=n.heightAt(this.x+a*r,this.s+o*r),l=n.heightAt(this.x-a*r,this.s-o*r),u=n.heightAt(this.x+o*.25,this.s-a*.25),d=n.heightAt(this.x-o*.25,this.s+a*.25);this.y=H(this.y,Math.max(s,(c+l)/2-.05),t,e),this.pitch=H(this.pitch,z(Math.atan2(c-l,2*r),-1,1),10,e),this.tilt=H(this.tilt,z(Math.atan2(d-u,.5),-.6,.6),8,e)}contacts(){let e=[],t={s:0,H:0,st:0,b:0,hol:0},n=[0,0];for(let r of this.field.waves){if(this.met.has(r.id))continue;this.field.slice(r,this.x,t);let i=t.s-this.s;if(t.b<=.05){i<-s2(t.H,t.st)*.3&&this.met.add(r.id);continue}let a=t.H*1.2+.25;t.b<.93&&(g2(h2,t,n),a=n[0],n[1]>.35*t.H&&t.b<.75&&(a=.3)),i<=a&&(this.met.add(r.id),i>-3&&e.push({wave:r,H:t.H,b:t.b,reach:a}))}return e}nextImpact(){let e=null,t={s:0,H:0,st:0,b:0,hol:0};for(let n of this.field.waves){if(this.met.has(n.id))continue;this.field.slice(n,this.x,t);let r=n.forecast,i=z(Math.round(this.x+256),0,511),a=t.b>0||r&&r.s[i]>this.s-1.2*t.H,o=t.s-this.s-t.H*1.2-.25;if(!a||o<-.5||t.H<.25)continue;let s=this.field.speedAt(n,this.x)+Math.max(0,this.v*Math.cos(this.heading)),c=Math.max(0,o)/s;(!e||c<e.eta)&&(e={eta:c,H:t.H,wave:n})}return e}paddle(e,t){let{spec:n,field:r}=this,i=t.sprint&&t.my>0&&this.stamina>.03&&this.condition!==`lungs`,a=B(.62,1,V(0,.35,this.stamina)),o=t.my>0?(i?n.sprint:n.paddle)*a*this.speedCap:0;this.v=this.v<o?Math.min(o,this.v+(o-this.v)*r2.accel*e):H(this.v,o,t.my<0?1.8:r2.coast,e);let s=r2.turn*(1.83/n.len)**.8*(t.my>0?.85:1);if(this.heading=w2(this.heading+(t.mx*s+this.dazeDrift())*e),this.idle=t.my>0||Math.abs(this.v)>.7?0:this.idle+e,this.effort=H(this.effort,i?1:t.my>0?.35:0,3,e),t.my>0){let t=Math.floor(this.strokes*2);this.strokes+=e*(i?1.05:.62)*a,Math.floor(this.strokes*2)>t&&this.say({t:`stroke`,hard:i})}this.stamina=z(this.stamina-(i?r2.sprintCost:t.my>0?r2.paddleCost:-r2.rest)*e),this.x+=Math.sin(this.heading)*this.v*e,this.s+=Math.cos(this.heading)*this.v*e,this.s+=r.bed.ripCurrent(this.x,this.s)*e,this.s=Math.min(this.s,215),this.tryCatch(e,t)||(this.onSurface(e),this.takeHits(null)||(t.diveHit?this.startDive():this.maybeStand(t)))}maybeStand(e){this.field.bed.depth(this.x,this.s)+this.eta()<.42&&this.s<60&&Math.cos(this.heading)<.3&&(this.mode=`beach`,this.v=.6,this.y=-this.field.bed.depth(this.x,this.s),this.dive=null)}dazeDrift(){if(this.condition!==`dazed`&&this.condition!==`lungs`)return 0;let e=this.timeOut;return(this.condition===`dazed`?.42:.2)*(Math.sin(e*.9)+.6*Math.sin(e*2.1+1))}tryCatch(e,t){let n=-Math.cos(this.heading);if(n<.35)return!1;let r={s:0,H:0,st:0,b:0,hol:0};for(let t of this.field.waves){this.field.slice(t,this.x,r);let i=r.s-this.s,a=c2(r.H,r.st);if(r.H<.32||r.b>.5||i<-.15*a||i>a*2.4+1)continue;let o=.15,s=(p2(i-o,r)-p2(i+o,r))/(2*o),c=this.field.speedAt(t,this.x),l=V(this.spec.catchSlope*.35,this.spec.catchSlope,s);if(this.v=Math.min(c*1.12,this.v+Ey*(s/Math.sqrt(1+s*s))*r2.surfPull*l*n*e),this.v*n>c*.86&&s>this.spec.catchSlope*.75&&i>0)return this.mode=`ride`,this.met.add(t.id),this.ride=new C2(this.field,this.spec,t,this.x,i,Math.max(this.v,c),this.heading),this.ride.onTrick=(e,t)=>this.say({t:`trick`,trick:e,pts:t}),this.say({t:`caught`,peel:p4(t,this.x).peel}),!0}return!1}startDive(){this.stamina<.02||(this.dive={t:0,kind:this.spec.dive,hold:0,done:null},this.mode=`dive`,this.stamina=Math.max(0,this.stamina-i2.cost),this.say({t:`dive`,kind:this.spec.dive}))}get diveT(){let e=this.dive;return e?e.kind===`duck`?z(e.t/i2.duckTime):z((e.t-e.hold)/i2.rollTime):0}diving(e,t){let n=this.dive;n.t+=e;let r=(n.t-n.hold)/i2.rollTime;n.kind===`roll`&&t.dive&&r>.5&&n.hold<i2.rollHold&&(n.hold+=e),this.v=H(this.v,.4,1.1,e),this.x+=Math.sin(this.heading)*this.v*e,this.s+=Math.cos(this.heading)*this.v*e,this.onSurface(e,10),this.takeHits(n)||this.diveT>=1&&(this.mode=`paddle`,this.dive=null,this.idle=0)}takeHits(e){for(let t of this.contacts()){let{H:n,b:r}=t,i=Math.cos(this.heading);if(n<.22)continue;if(!e&&i<-.35&&this.mode===`paddle`&&r>.8&&n<1.35)return this.mode=`foam`,this.foamWave=t.wave,this.say({t:`hit`,H:n*.5}),!0;let a=e?d3(this.spec,e.t,n,this.stamina):{r:`bad`,why:`missed`},o=a.r;e&&i<.4&&o===`good`&&(o=`poor`),e&&(e.done=o,this.say({t:`diveResult`,r:o,why:a.why,H:n}));let s=this.spec.push,c=r<.95&&n>.7,l=e=>{this.push=Math.max(this.push,e*n*s*1.7)};if(o===`good`)l(i2.goodPush),this.stamina=Math.max(0,this.stamina-.02*n);else if(this.say({t:`hit`,H:n}),o===`poor`)l(i2.poorPush*(c?1.25:1)),this.stamina=Math.max(0,this.stamina-.07*n*s),this.v=0;else if(n<.62&&!c)l(i2.badPush*.7),this.stamina=Math.max(0,this.stamina-.06),this.v=0;else return this.wipe(e?a.why===`early`?`early`:`missed`:`caught`,n,z(.62+.14*n,.6,1.1)*(c?1.25:1)),!0}return!1}foaming(e,t){let n=this.foamWave,r=this.field.slice(n,this.x),i=this.field.speedAt(n,this.x);this.heading=w2(this.heading+t.mx*.7*e),this.v=H(this.v,i,3,e),this.s=H(this.s,r.s-(r.H*1.2+.3),6,e),this.x+=Math.sin(this.heading)*this.v*.5*e,this.onSurface(e,12),this.effort=H(this.effort,.5,3,e);let a=this.field.bed.depth(this.x,this.s);(r.H<.2||a<.3||t.my<0||!this.field.waves.includes(n))&&(this.mode=`paddle`,this.foamWave=null,this.v=Math.min(this.v,2),this.maybeStand(t))}riding(e,t){let n=this.ride;t.spaceHit&&n.popUp()&&this.say({t:`popup`});let r=n.step(e,{steer:t.mx,weight:t.my,pump:t.space&&n.status===`riding`&&n.upTime>.25,crouch:t.dive});if(this.x=n.x,this.s=n.s,this.y=n.y,this.heading=n.heading,this.v=n.v,this.stamina=Math.max(.05,this.stamina-e*.006),Math.abs(this.x)>195&&r===`riding`&&(n.status=`kickout`),r===`wipe`){let e=n.cause,t=n.H,r=n.inTube||e===`lip`||e===`closeout`?1.15:.9;this.endRide(e),this.wipe(e,t,r)}else(n.status===`kickout`||n.status===`bogged`)&&(this.endRide(n.status),this.mode=`paddle`,this.v=Math.min(this.v,2.2),this.idle=0)}endRide(e){let t=this.ride;if(this.ride=null,t.upTime<1)return;let n=e===`kickout`?1:e===`bogged`?.92:.72,r={score:Math.round(t.score*n*10)/10,tricks:t.tricks,dir:t.dir>0?`left`:`right`,seconds:t.upTime,ft:t.wave.H0/e2,end:e};this.rides.push(r),this.say({t:`rideEnd`,ride:r})}wipe(e,t,n){this.lastWipe={cause:e,H:t},this.dive=null,this.ride=null,this.foamWave=null,this.say({t:`wipe`,cause:e,H:t});let r=this.field.bed.depth(this.x,this.s)<.95;this.hold=new u3(t,n,this.breath,this.condition===`lungs`,this.stamina,r),this.mode=`under`,this.v=0,this.stamina=Math.max(0,this.stamina-.1-.06*t),this.push=0}under(e,t){let n=this.hold,r=n.phase,i=n.tookWater,a=!!(t.mx||t.my||t.space||t.sprint||t.dive);n.step(e,a,+!!t.space,z(t.lookY*1.15,-1,1)),this.breath=n.breath,n.phase===`tumble`&&(this.s-=(2.6+1.5*n.H)*V(0,.4,n.time)*(1-.6*(n.time/n.tumbleFor))*e),this.s=Math.max(this.s,4),this.y=H(this.y,this.eta()-Math.min(n.depth,this.field.bed.depth(this.x,this.s)),5,e),!i&&n.tookWater&&this.say({t:`lungs`});for(let e of this.contacts())n.phase===`rise`&&n.depth<1.6&&e.H>.8&&(n.phase=`tumble`,n.time=Math.max(0,n.tumbleFor*.4),n.depth+=.7);if(n.phase===`drowned`)this.condition=`dead`,this.mode=`dead`,this.deathNote=this.explainDeath(),this.say({t:`dead`,why:this.deathNote});else if(n.phase===`up`&&r!==`up`){let e=n.result();e!==`ok`&&(this.condition=l3(this.condition,e),this.condTime=0),this.hold=null,this.mode=`float`,this.floatT=0,this.say({t:`surface`,c:this.condition}),this.say({t:`splash`,power:1})}}floating(e,t){if(this.floatT+=e,this.v=0,this.breath=Math.min(this.breathCap,this.breath+e*.24),this.heading=w2(this.heading+t.mx*.9*e),this.onSurface(e),t.dive&&{t:i2.duckBest,kind:`duck`,hold:0,done:null})for(let e of this.contacts())e.H>.3&&(this.push=e.H*5,this.breath=Math.max(.05,this.breath-.12*e.H),this.say({t:`hit`,H:e.H}));else if(this.takeHits(null))return;if(this.floatT>(this.condition===`ok`?1.4:2.4)){let e=this.field.bed.depth(this.x,this.s);e<.5?(this.mode=`beach`,this.y=-e):(this.mode=`paddle`,this.idle=0,this.say({t:`mount`}))}}explainDeath(){let e=Math.round((this.lastWipe?.H??1)/e2);return this.condition===`dead`&&this.hold?.tookWater&&!this.hold.lungs?`Held under a ${e} ft wave until your breath ran out. Hands off the keys while it tumbles you, then swim for the light.`:`You already had water in your lungs when the ${e} ft wave caught you. After the first lungful, the only safe move is straight to the beach.`}},p3={s:0,H:0,st:0,b:0,hol:0},m3=[0,0];function h3(e,t,n){let r=e.chop(t,n),i=z(Math.round(t+256),0,511);for(let a of e.waves){let o=a.s[i]-n;o<52&&o>-52&&(r+=e.waveY(a,t,n))}return r}var g3=class{field;spec;r;skill;flair;x;s;heading;mode=`paddle`;y=0;v=0;pitch=0;tilt=0;stamina=1;steer=0;go=!1;sprint=!1;target=null;dir=1;idle=1;strokes;time=0;dive=null;ride=null;hold=null;bail=!1;lastRide=null;rides=0;wipes=0;impact=null;brain=null;popAt=.3;lastHf=0;climb=0;push=0;met=new Set;n;seen=-1;nerve=0;slopeL=0;slopeP=0;constructor(e,t,n,r,i,a,o,s){this.field=e,this.spec=t,this.r=n,this.skill=r,this.flair=i,this.x=a,this.s=o,this.heading=s,this.n=Math.floor(n()*60),this.strokes=n()*3,this.y=h3(e,a,o)}get prone(){return this.mode===`paddle`&&this.idle<.7}get sitting(){return this.mode===`paddle`&&this.idle>=.7}get diveT(){return this.dive?z(this.dive.t/(this.spec.dive===`duck`?i2.duckTime:i2.rollTime)):0}to(e){this.mode=e,this.time=0}step(e){switch(this.n++,this.time+=e,this.push>.01&&(this.s-=this.push*e,this.push*=Math.exp(-1.7*e)),this.mode){case`paddle`:this.paddle(e);break;case`dive`:this.diving(e);break;case`ride`:this.riding(e);break;case`fall`:this.falling(e);break;case`under`:this.under(e);break;case`float`:this.floating(e)}this.x=z(this.x,-205,205),this.s=z(this.s,16,215)}onSurface(e,t=16){let n=this.field,r=h3(n,this.x,this.s);if(this.n%4==0){let e=Math.max(.35,this.spec.len*.32),t=Math.sin(this.heading),i=Math.cos(this.heading),a=h3(n,this.x+t*e,this.s+i*e),o=h3(n,this.x+i*.25,this.s-t*.25);this.slopeP=z(Math.atan2(a-r,e),-1,1),this.slopeL=z(Math.atan2(r-o,.25),-.6,.6)}this.y=H(this.y,r,t,e),this.pitch=H(this.pitch,this.slopeP,9,e),this.tilt=H(this.tilt,this.slopeL,7,e)}look(){this.impact=null;for(let e of this.field.waves){if(e===this.target||this.met.has(e.id))continue;this.field.slice(e,this.x,p3);let t=p3.s-this.s-p3.H*1.2-.25;if(t<-.5||t>95||p3.H<.25)continue;let n=z(Math.round(this.x+256),0,511);if(!(p3.b>0||e.forecast&&e.forecast.s[n]>this.s-1.2*p3.H))continue;let r=Math.max(0,t)/(this.field.speedAt(e,this.x)+Math.max(0,this.v*Math.cos(this.heading)));(!this.impact||r<this.impact.eta)&&(this.impact={eta:r,H:p3.H,wave:e})}}paddle(e){let{spec:t,field:n}=this,r=this.sprint&&this.go&&this.stamina>.03,i=B(.62,1,V(0,.35,this.stamina));this.n%8==0?this.look():this.impact&&(this.impact.eta-=e);let a=this.go?(r?t.sprint:t.paddle)*i:0;this.v=this.v<a?Math.min(a,this.v+(a-this.v)*r2.accel*e):H(this.v,a,this.go?r2.coast:1.1,e);let o=r2.turn*(1.83/t.len)**.8*(this.go?.85:1);if(this.heading=w2(this.heading+this.steer*o*e),this.idle=this.go||Math.abs(this.v)>.45?0:this.idle+e,this.go&&(this.strokes+=e*(r?1.05:.62)*i),this.stamina=z(this.stamina-(r?r2.sprintCost:this.go?r2.paddleCost:-r2.rest)*e),this.x+=Math.sin(this.heading)*this.v*e,this.s+=(Math.cos(this.heading)*this.v+n.bed.ripCurrent(this.x,this.s))*e,this.target&&this.tryCatch(e)||(this.onSurface(e),this.hits(!1)))return;let s=this.impact;s&&Math.cos(this.heading)>.3&&(s.wave.id!==this.seen&&(this.seen=s.wave.id,this.nerve=(this.r()+this.r()-1)*(1.05-this.skill)*.75),s.eta<=(t.dive===`duck`?i2.duckBest:i2.rollBest+.1)+this.nerve&&(this.dive={t:0,done:!1},this.stamina=Math.max(0,this.stamina-i2.cost),this.to(`dive`)))}tryCatch(e){let t=this.target,n=-Math.cos(this.heading);if(n<.35)return!1;this.field.slice(t,this.x,p3);let r=p3.s-this.s,i=c2(p3.H,p3.st);if(p3.H<.32||p3.b>.5||r<-.15*i||r>i*2.4+1)return!1;let a=.15,o=(p2(r-a,p3)-p2(r+a,p3))/(2*a),s=this.field.speedAt(t,this.x),c=this.spec.catchSlope;return this.v=Math.min(s*1.12,this.v+Ey*(o/Math.sqrt(1+o*o))*r2.surfPull*V(c*.35,c,o)*n*e),this.v*n>s*.86&&o>c*.75&&r>0&&(this.met.add(t.id),this.target=null,this.bail=!1,this.ride=new C2(this.field,this.spec,t,this.x,r,Math.max(this.v,s),this.heading),this.brain=new E2(this.field,this.ride,this.dir,this.skill,this.flair),this.popAt=.12+this.r()*.2+(1-this.skill)*this.r()*.9+(this.r()<(1-this.skill)*.35?2.6:0),this.lastHf=this.ride.hf,this.climb=0,this.to(`ride`),!0)}riding(e){let t=this.ride;if(t.status===`prone`)t.time>this.popAt&&t.popUp(),t.step(e,{steer:this.dir*-.2,weight:0,pump:!1,crouch:!1});else{let n=this.brain.step(e),r=(t.hf-this.lastHf)/e;this.lastHf=t.hf,this.climb=H(this.climb,r,14,e),this.trim(t,n),(this.bail||t.s<26||Math.abs(t.x)>165)&&(this.bail=!0),(this.bail||this.brain.out)&&(n.steer=-t.dir,n.pump=n.crouch=!1,n.weight=0),t.step(e,n)}this.x=t.x,this.s=t.s,this.y=t.y,this.heading=t.heading,this.v=t.v;let n=t.slope,r=t.heading;this.pitch=H(this.pitch,z(Math.atan(n*Math.cos(r)),-1,1),12,e),this.tilt=H(this.tilt,z(Math.atan(n*Math.sin(r)),-.6,.6),12,e),this.stamina=Math.max(.05,this.stamina-e*.006),t.status===`wipe`?(this.wipes++,this.endRide(t.cause),this.wipe(t.H,t.inTube||t.cause===`lip`||t.cause===`closeout`?1.15:.9,!0)):(t.status===`kickout`||t.status===`bogged`)&&(this.endRide(t.status),this.v=Math.min(this.v,2.2),this.idle=0,this.to(`paddle`))}trim(e,t){let n=this.brain.out||e.H<.4||e.slope<.12;if(e.upTime>.3&&!n){let n=e.hf+this.climb*(.2+1.1*this.spec.railTime);n>.7&&this.climb>0&&(t.steer=z(t.steer+e.dir*(n-.7)*6,-1,1))}let r=e.dir*e.heading-Math.PI/2,i=e.dir*e.turn*2.2;this.spec.pearl>.7&&e.hf>.2&&e.slope>.6&&r+i*(.15+this.spec.railTime)>1.15-.3*this.spec.pearl&&(t.steer=-e.dir*.6,t.weight=-.6),e.upTime>.9&&e.hf>.86&&e.b>.05*(1-this.skill)&&e.b<.35&&e.v<this.field.speedAt(e.wave,e.x)*(.9+.25*this.skill)&&(this.bail=!0)}endRide(e){let t=this.ride;this.lastRide={up:t.upTime,end:e},t.upTime>1&&this.rides++,this.ride=null,this.brain=null,this.impact=null}wipe(e,t,n=!1){this.ride&&this.endRide(`knocked`),this.dive=null,this.target=null,this.push=0,this.hold=new u3(e,t,1,!1,this.stamina,this.field.bed.depth(this.x,this.s)<.95),this.stamina=Math.max(.1,this.stamina-.1-.06*e),this.to(n?`fall`:`under`)}falling(e){this.v=H(this.v,0,2,e),this.x+=Math.sin(this.heading)*this.v*e,this.s+=Math.cos(this.heading)*this.v*e,this.onSurface(e,7),this.time>.65&&this.to(`under`)}under(e){let t=this.hold;t.step(e,!1,+(t.phase===`rise`),.55+.4*this.skill),t.phase===`tumble`&&(this.s-=(2.6+1.5*t.H)*V(0,.4,t.time)*(1-.6*(t.time/t.tumbleFor))*e),this.y=H(this.y,h3(this.field,this.x,this.s)-Math.min(t.depth,this.field.bed.depth(this.x,this.s)),5,e),this.sweep((e,n)=>{t.phase===`rise`&&t.depth<1.6&&n>.8&&(t.phase=`tumble`,t.time=t.tumbleFor*.4,t.depth+=.7)}),(t.phase===`up`||t.phase===`drowned`)&&(this.hold=null,this.to(`float`))}floating(e){this.v=0,this.onSurface(e),this.stamina=Math.min(1,this.stamina+r2.rest*e),this.hits(!0)||this.time>2.2&&(this.idle=0,this.to(`paddle`))}diving(e){let t=this.dive;t.t+=e,this.v=H(this.v,.4,1.1,e),this.x+=Math.sin(this.heading)*this.v*e,this.s+=Math.cos(this.heading)*this.v*e,this.onSurface(e,10),this.hits(!1)||this.diveT>=1&&(this.dive=null,this.idle=0,this.impact=null,this.to(`paddle`))}sweep(e){let t=this.field,n=z(Math.round(this.x+256),0,511);for(let r of t.waves){let i=r.s[n]-this.s;if(i>14||i<-40||this.met.has(r.id))continue;t.slice(r,this.x,p3);let a=p3.s-this.s;if(p3.b<=.05){a<-s2(p3.H,p3.st)*.3&&this.met.add(r.id);continue}let o=p3.H*1.2+.25;p3.b<.93&&(g2(h2,p3,m3),o=m3[0],m3[1]>.35*p3.H&&p3.b<.75&&(o=.3)),a<=o&&(this.met.add(r.id),a>-3&&e(r,p3.H,p3.b))}if(this.met.size>60){let e=new Set(t.waves.map(e=>e.id));for(let t of this.met)e.has(t)||this.met.delete(t)}}hits(e){let t=!1;return this.sweep((n,r,i)=>{if(r<.22||t)return;let a=i<.95&&r>.7,o=this.spec.push,s=e=>{this.push=Math.max(this.push,e*r*o*1.7)};if(e){this.push=Math.max(this.push,r*5);return}let c=this.dive,l=c?d3(this.spec,c.t,r,this.stamina).r:`bad`;c&&l===`good`&&Math.cos(this.heading)<.4&&(l=`poor`),c&&(c.done=!0),l===`good`?s(i2.goodPush):l===`poor`?(s(i2.poorPush*(a?1.25:1)),this.stamina=Math.max(0,this.stamina-.07*r*o),this.v=0):r<.62&&!a?(s(i2.badPush*.7),this.stamina=Math.max(0,this.stamina-.06),this.v=0):(this.wipes++,this.wipe(r,z(.62+.14*r,.6,1.1)*(a?1.25:1)),t=!0)}),t}},_3=190,v3=class{field;session;peakX;peakS;side;spots=[];line=new Float32Array(381);constructor(e,t,n){this.field=e,this.session=t;let r=t,i=r.peaks[1],a=e.bed;this.peakX=i.x;let o=new Float32Array(381);for(let e=0;e<=380;e++){let t=i.x-_3+e,n=r.H/t2.gamma,s=24;for(let e=24;e<215;e++)a.depth(t,e)<n&&(s=e);o[e]=s}for(let e=0;e<=380;e++){let t=0;for(let n=-3;n<=3;n++)t=Math.max(t,o[z(e+n,0,380)]);this.line[e]=t}this.peakS=o[_3];let s=e=>{let t=e>0?i.kPos:i.kNeg;return(t>.6?2:0)-Math.abs(t-1.08)+(r.rip&&Math.sign(r.rip.x-i.x)===e?.6:0)-this.lineAt(i.x+e*75)*.008};this.side=s(1)>=s(-1)?1:-1;for(let e=0;e<n;e++){let t=i.x+this.side*(4+6.2*e),n=this.lineAt(t)+this.margin;e&&(n=Math.max(n,this.spots[e-1].s-5.2)),this.spots.push({x:t,s:n})}}get margin(){return 3.5+1.1*this.session.H}lineAt(e){return this.line[z(Math.round(e-this.peakX)+_3,0,380)]}outside(e,t,n=2){return t>this.lineAt(e)+this.margin-n}route(e,t,n,r,i){let a=n-e;if(this.outside(e,t,4)){let o=Math.max(1,Math.ceil(Math.abs(a)/5));for(let n=1;n<o;n++){let s=e+a*n/o,c=t+(r-t)*n/o,l=this.lineAt(s)+this.margin;if(c<l-3)return i.x=s,i.s=l+1,i}return i.x=n,i.s=r,i}let o=e-this.peakX,s=Math.abs(o)<6?this.side:Math.sign(o),c=1e9;for(let r=-80;r<=80;r+=4){let a=e+r,o=(a-this.peakX)*s;if(o<12||o>165)continue;let l=this.lineAt(a),u=Math.max(0,l+this.margin-t),d=Math.hypot(r,u)+1.4*Math.max(0,l-t)+.25*Math.abs(n-a)-(this.session.rip?14*this.field.bed.ripCurrent(a,60):0);d<c&&(c=d,i.x=a,i.s=l+this.margin+1)}return c>1e8&&(i.x=e,i.s=this.lineAt(e)+this.margin),i}takeoff(e,t,n=!1){let r=e.forecast;if(!r)return null;for(let i of n?[this.side,-this.side]:[this.side]){let n=this.peakX+i*4.5,a=z(Math.round(n+256),0,511),o=p4(e,n),s=i>0?o.pos:o.neg;if(!(r.t[a]===1/0||s>10||s<1.5))return{x:n,s:r.s[a]+t,dir:i,eta:r.t[a]-e.age}}return null}},y3=[{name:`Walt`,board:`long`,voice:`warm`,skill:.82,flair:.15,temper:.12,patience:.95,giving:.85,chatty:.8,style:{top:0xdfe6ff,topTrim:4873471,shorts:1713504,skin:0xe2a478,hair:0xe8ecf6,sleeves:`long`,build:.7,seed:11},chat:[`Forty years here. Still learning this bank.`,`No hurry. It always comes back.`,`Tide is about right now.`,`Used to be three of us out here.`,`My knees say it gets bigger tomorrow.`]},{name:`Dane`,board:`short`,voice:`blunt`,skill:.92,flair:.85,temper:1,patience:.7,giving:0,chatty:.25,style:{top:1450094,topTrim:6279423,shorts:791104,skin:0xc98a5a,hair:2102298,sleeves:`short`,build:.95,seed:12},chat:[`Busy today.`,`Too many people, not enough waves.`,`I surf here before work. Every day.`,`Watch the big one behind it.`]},{name:`Marisol`,board:`short`,voice:`blunt`,skill:.96,flair:.95,temper:.6,patience:.75,giving:.25,chatty:.4,style:{top:9067760,topTrim:0xf2e6ff,shorts:1840720,skin:0xa86a40,hair:1707798,sleeves:`long`,build:-.5,seed:13,goofy:!0},chat:[`Third one in the set. Wait for it.`,`The inside section is running today.`,`I want one good turn. Just one.`,`Nice shape. Really nice shape.`]},{name:`Priya`,board:`fish`,voice:`warm`,skill:.76,flair:.8,temper:.28,patience:.5,giving:.6,chatty:1,style:{top:1688776,topTrim:0xffffff,shorts:2304624,skin:9065008,hair:1839128,sleeves:`short`,build:-.6,seed:14},chat:[`Look at that light!`,`This board is so fast it scares me.`,`Did you see that last one?`,`I should have been home an hour ago.`,`One more. Then one more after that.`]},{name:`Tomo`,board:`fish`,voice:`dry`,skill:.88,flair:.6,temper:.35,patience:.9,giving:.45,chatty:.2,style:{top:0xbfe9f2,topTrim:2771400,shorts:1718896,skin:0xe6b48c,hair:1380380,hat:3829720,sleeves:`none`,build:0,seed:15},chat:[`Quiet now. Not for long.`,`Listen. You can hear the set.`,`Good bank this year.`]},{name:`Ines`,board:`long`,voice:`dry`,skill:.93,flair:.3,temper:.42,patience:.8,giving:.4,chatty:.55,style:{top:0xf7d9f0,topTrim:8014816,shorts:2892904,skin:0xd79a6c,hair:6961706,sleeves:`long`,build:.1,seed:16},chat:[`My coffee is getting cold on the beach.`,`I do my best thinking out here. It is not very good.`,`If anyone asks, I am at the dentist.`,`That cloud looks like Walt.`]},{name:`Rook`,board:`fun`,voice:`blunt`,skill:.56,flair:.7,temper:.55,patience:.08,giving:.1,chatty:.7,style:{top:4164863,topTrim:0xe6f2ff,shorts:1056858,skin:0xf0bd94,hair:0xe2c98a,sleeves:`none`,build:-.9,seed:17,goofy:!0},chat:[`Come on, come on...`,`I am taking the next one. Any one.`,`Is that something? That is something.`,`I nearly had a turn on that last one.`]},{name:`Bea`,board:`fun`,voice:`warm`,skill:.42,flair:.2,temper:.05,patience:.4,giving:.9,chatty:.6,style:{top:0x9fe8c8,topTrim:2767528,shorts:3811984,skin:5911584,hair:1313808,sleeves:`short`,build:.5,seed:18},chat:[`Is it always this deep here?`,`I stood up for four whole seconds.`,`You go if you want it. Really.`,`I swallowed half of the last one.`]}],b3={comment:{crowd:{warm:[`There is a queue, you know. Back of the line is that way.`,`Easy. A few of us are ahead of you.`,`Slide down the shoulder a bit, would you?`],dry:[`You just got here. We can all see that.`,`Interesting place to sit.`,`The line starts back there.`],blunt:[`You are too far up.`,`Wait your turn like everyone else.`,`Back up a bit.`]},drop:{warm:[`Hey now, someone was on that already.`,`Look left and right before you go, okay?`],dry:[`That one had a driver.`,`I was using that wave.`],blunt:[`That was mine.`,`Look before you go!`]},snake:{warm:[`That was not your turn, friend.`,`We take them in order here.`],dry:[`Turns. We take turns.`,`And there goes the queue.`],blunt:[`Not your wave.`,`Someone was waiting for that.`]},way:{warm:[`Careful! Paddle around, not through.`,`Mind the riders on your way out.`],dry:[`I nearly parked on you.`,`That is the road you are sitting in.`],blunt:[`Look where you are!`,`Get clear when someone is riding.`]}},shout:{crowd:[`Hey! Back of the line!`,`I am not saying it again. Move back!`,`Oi! You do not sit there!`],drop:[`Hey! Get off my wave!`,`Stop dropping in!`,`Did you not see me? I was riding that!`],snake:[`Hey! Wait your turn!`,`That is every wave you have stolen today!`,`Not yours! Not yours!`],way:[`Move! Move!`,`Out of the way!`,`Get out of the line!`]},splash:[`Take the hint.`,`Last time I ask nicely.`,`Cool off. Down there.`],coming:[`Right. That is it.`,`Okay. We are going to talk.`,`Stay there. I am coming over.`],hit:[`Back of the line.`,`Now you know.`,`Find another beach.`],relent:[`Good. Stay there.`,`Better.`,`Thank you.`,`See? Easy.`],call:[`Go, go!`,`This one is yours!`,`All you! Paddle!`,`Yours, yours! Go!`],gift:[`You have this one.`,`Go on, take it. I will wait.`,`After you.`],backup:[`You going? No? Mine then.`,`Too slow, I am on it.`,`I will take it if you will not.`],moveup:[`Slide up one, you have been waiting.`,`Go in front of me, I am in no rush.`,`You can sit up here.`,`Come up a bit, there is room.`],next:[`You are up next.`,`Next good one is yours.`,`Your turn after this.`],praise:[`Nice one!`,`Good wave!`,`You made that look easy.`,`That was clean.`],hoot:[`Yew!`,`Woo!`,`Look at that!`],outside:[`Outside!`,`Set coming.`,`Here we go. Something behind it.`,`Lines on the horizon.`],shut:[`Leave it, it shuts down.`,`No good, that one.`],hello:[`Morning. Back of the line is down here.`,`Hey. We take turns, you are after me.`,`Hi. Wait a few and you will get yours.`]},x3={waitPerSec:.0012,letGo:.02,courtesy:.8,turnRide:.3,spareRide:.18,scrapRide:.1,hitCost:.3,offenceCost:{crowd:0,drop:.15,snake:.12,way:.04},slack:1.3,patience:4,crowdBase:.015,crowdMore:.035,offence:{crowd:0,drop:.42,snake:.34,way:.24},firstTime:.5,fade:.035,fadeAway:.004,letGoMood:.1,steps:[.16,.3,.55,.78,.97],gap:4.5,afterHit:.35,calmAfter:14},S3=[`stare`,`comment`,`shout`,`splash`,`hit`],C3=class{tempers;mood;respect=0;warnings=0;sinceWarn=99;stage=0;record=0;reason=`crowd`;sinceOffence=999;tooFar=0;peace=0;constructor(e){this.tempers=e,this.mood=e.map(()=>0)}get tension(){return z(Math.max(...this.mood))}gain(e){return .5+.75*this.tempers[e]}offend(e,t,n=()=>!0){let r=x3.offence[e]*(this.record<.5?x3.firstTime:1+.15*Math.min(3,this.record));this.mood.forEach((e,i)=>{(i===t||n(i))&&(this.mood[i]=Math.min(1.12,e+r*this.gain(i)*(i===t?1.35:.6)))}),this.record++,this.sinceOffence=0,this.reason=e,this.respect=z(this.respect-x3.offenceCost[e])}letGo(){for(let e=0;e<this.mood.length;e++)this.mood[e]=Math.max(0,this.mood[e]-x3.letGoMood);this.respect=z(this.respect+x3.letGo)}rode(e){this.respect=z(this.respect+(e===`turn`?x3.turnRide:e===`spare`?x3.spareRide:x3.scrapRide))}update(e,t,n=()=>!0){this.sinceWarn+=e,this.sinceOffence+=e,this.peace=Math.max(0,this.peace-e);let r=t.near?t.places-x3.slack:0;if(this.tooHigh=r>0,this.tooFar=r>0&&!t.leaving?this.tooFar+e:Math.max(0,this.tooFar-e*2),this.crowding=r>0&&!t.leaving&&this.tooFar>x3.patience&&this.peace<=0,this.crowding){this.reason=`crowd`;let t=x3.crowdBase+x3.crowdMore*z(r/3.5);for(let r=0;r<this.mood.length;r++)n(r)&&(this.mood[r]=Math.min(1.12,this.mood[r]+t*this.gain(r)*e))}else if(!(r>0)||t.leaving){let n=1+.35*this.record,r=t.near?x3.fade/n:x3.fadeAway/n;for(let t=0;t<this.mood.length;t++)this.mood[t]=Math.max(0,this.mood[t]-r*e);t.near&&(this.record=Math.max(0,this.record-e/90))}t.waiting&&r<=0&&(this.respect=z(this.respect+x3.waitPerSec*e));let i=Math.max(...this.mood);for(;this.stage>0&&i<x3.steps[this.stage-1]-.14;)this.stage--;this.stage===0&&(this.warnings=0)}tooHigh=!1;crowding=!1;next(e){let t=this.mood[e];return this.stage>=5||t<x3.steps[this.stage]||this.stage>0&&this.sinceWarn<(this.stage===1?1.5:x3.gap)?null:this.stage<4?S3[this.stage]:this.warnings>=2&&(this.crowding||this.sinceOffence<25||this.record>=3)?`hit`:null}did(e){if(this.stage=Math.max(this.stage,S3.indexOf(e)+1),(e===`comment`||e===`shout`||e===`splash`)&&(this.warnings++,this.sinceWarn=0),e===`stare`&&(this.sinceWarn=0),e===`hit`){for(let e=0;e<this.mood.length;e++)this.mood[e]*=x3.afterHit;this.stage=0,this.warnings=0,this.sinceWarn=99,this.sinceOffence=999,this.record=Math.min(this.record,1),this.peace=x3.calmAfter,this.tooFar=0,this.respect=z(this.respect-x3.hitCost)}}get calm(){return this.peace>0}},w3={shout:1.6,splash:1.1,shove:.95,punch:.85},T3=2.7,E3=2.2,e6={short:5,fish:5,fun:6,long:6.5},t6=(e,t)=>t<.85&&e!==`long`?`fun`:t<1.05&&e===`short`?`fish`:e,n6=e=>z(Math.round(e+256),0,511),r6=`you`,i6=class{id;who;body;r;name;board;style;x=0;s=0;y=0;heading=0;pitch=0;tilt=0;under=!1;ride=null;mood=0;pose={name:`sit`,t:0,lean:0,turn:0,crouch:.2,weight:0,look:0,effort:0};plan=`wait`;since=0;wave=null;spot={x:0,s:0,dir:1};backup=!1;drift;settled=!0;rest=0;glance=0;glanceFor=0;watch=`around`;way={x:0,s:0};wayAge=99;act=null;quarrel=`splash`;chatAt;saidWay=!1;constructor(e,t,n,r){this.id=e,this.who=t,this.body=n,this.r=r,this.name=t.name,this.board=n.spec.id,this.style=t.style,this.drift={x:R(r,-1.2,1.2),s:R(r,-.8,1.6)},this.chatAt=R(r,5,40),this.sync(0)}to(e){this.plan=e,this.since=0,this.wayAge=99,this.settled=!1,e!==`go`&&(this.wave=null,this.backup=!1,this.body.target=null)}get ready(){return this.plan===`wait`&&this.body.mode===`paddle`&&!this.act}via(e,t,n,r){return this.wayAge+=r,this.wayAge>.8&&(this.wayAge=0,e.route(this.body.x,this.body.s,t,n,this.way)),this.way}sync(e){let t=this.body,n=this.pose,r=t.ride;this.x=t.x,this.s=t.s,this.y=t.y,this.heading=t.heading,this.pitch=t.pitch,this.tilt=t.tilt,this.ride=r,this.under=t.mode===`under`;let i=`sit`,a=t.time,o=0,s=0,c=.2,l=0,u=.25*(1-t.stamina);t.mode===`ride`&&r?(o=r.lean,s=r.turn,c=r.crouch,l=z(-.2+.5*r.nose,-1,1),u=.3,r.status===`prone`?(i=`sprint`,a=t.strokes):r.status===`popup`?(i=`popup`,a=r.popT):r.inTube?i=`tube`:r.nose>.15?(i=`nose`,a=r.nose):i=`ride`):t.mode===`fall`?(i=`fall`,a=z(t.time/.65),o=this.pose.lean):t.mode===`under`?i=t.hold?.phase===`rise`?`swim`:`tumble`:t.mode===`float`?(i=`float`,u=.8):t.mode===`dive`?(i=t.spec.dive===`duck`?`duck`:`roll`,a=t.diveT):this.act?(i=this.act.name,a=this.act.t,u=.4):t.prone&&(i=t.sprint?`sprint`:`paddle`,a=t.strokes,u=t.sprint?.8:.3),n.name=i,n.t=a,n.lean=o,n.turn=s,n.crouch=c,n.weight=l,n.effort=u;let d=t.mode===`ride`||t.mode===`dive`||t.mode===`under`||t.mode===`fall`;n.look=e?H(n.look,d?0:z(this.glance,-1.4,1.4),6,e):0}},a6=class{game;surfers=[];tension=0;playerRank=0;spots;map;standing;yours=null;queue=[];claims=new Map;fair=new Set;passed=new Set;r;n=0;time=0;lastSay=-9;bags=new Map;you={away:0,mode:`beach`,leaving:!1,near:!1,held:-1,heldAt:-99,d:0};run=null;lastSet=-99;greeted=!1;toldNext=!1;relentAt=0;credit=0;foe=null;constructor(e,t){this.game=e;let n=e.session,r=this.r=x1(n.seed*131+4242),i=z(Math.round(t??(n.kind===`heavy`?5:n.faceFt>6?5+r()*2:5.6+r()*2.8)),1,y3.length);this.map=new v3(e.field,n,i+1),this.spots=this.map.spots;let a=y3.filter(e=>e.name!==`Dane`),o=y3.filter(e=>e.name===`Dane`);if(n.H>2.4&&i<=6)for(let e of a.filter(e=>e.skill<.7))a.splice(a.indexOf(e),1);for(;o.length<i&&a.length;)o.push(a.splice(Math.floor(r()*a.length),1)[0]);for(let e=o.length-1;e>0;e--){let t=Math.floor(r()*(e+1));[o[e],o[t]]=[o[t],o[e]]}o.forEach((t,r)=>{let i=this.spots[r],a=x1(n.seed*977+r*53+5),o=new i6(r,t,new g3(e.field,t3[t6(t.board,n.H)],a,t.skill,t.flair,i.x+R(a,-1,1),i.s+R(a,0,1.5),R(a,-.5,.5)),a);this.surfers.push(o),this.queue.push(o)}),this.standing=new C3(o.map(e=>e.temper));for(let t of e.field.waves)(t.set||this.crest(t,this.spots[0].x)<this.spots[0].s+20)&&this.claims.set(t.id,null);this.playerRank=this.queue.length}update(e){this.n++,this.time+=e,this.watchPlayer(e),this.n%6==0&&(this.watchWaves(),this.judge(e*6),this.talk());for(let t of this.surfers){t.since+=e,t.body.mode===`paddle`?(t.plan===`go`||(this.n+t.id)%3==0)&&this.think(t,t.plan===`go`?e:e*3):(t.body.go=t.body.sprint=!1,t.body.steer=0,t.body.mode===`ride`&&(this.n+t.id)%3==0?this.riding(t):t.body.mode!==`ride`&&t.plan!==`back`&&t.body.mode!==`dive`&&this.drop(t)),t.act&&this.acting(t,e);let n=t.body.mode===`ride`;t.body.step(e),!n&&t.body.mode===`ride`&&(this.leave(t),this.hoot(t)),n&&t.body.mode!==`ride`&&this.drop(t),t.mood=z(this.standing.mood[t.id]),t.sync(e)}this.tension=this.standing.tension}leave(e){let t=this.queue.indexOf(e);t>=0&&this.queue.splice(t,1)}drop(e){this.leave(e),e.act=null,e.saidWay=!1,e.plan!==`back`&&e.to(`back`)}crest(e,t){return e.s[n6(t)]}dist(e){return Math.hypot(e.body.x-this.game.x,e.body.s-this.game.s)}get swimming(){let e=this.game.mode;return e===`paddle`||e===`dive`||e===`float`}line(e){let t=this.bags.get(e);return t?.length||(t=[...e],this.bags.set(e,t)),t.splice(Math.floor(this.r()*t.length),1)[0]}say(e,t,n={}){return this.dist(e)>(n.range??38)||e.body.mode===`under`||!n.matters&&this.time-this.lastSay<3.5?!1:(this.lastSay=this.time,this.game.events.push({t:`say`,who:e.name,text:this.line(t),x:e.x,z:-e.s}),!0)}talk(){if(!(this.time-this.lastSay<13||this.standing.stage>1||!this.swimming)){for(let e of this.surfers)if(!(!e.ready||this.time<e.chatAt)&&(e.chatAt=this.time+R(e.r,40,110)/(.35+e.who.chatty),this.dist(e)<22&&e.mood<.12&&this.say(e,e.who.chat))){e.watch=`player`,e.glanceFor=3;return}}}hoot(e){let t=this.surfers.find(t=>t!==e&&t.ready&&Math.hypot(t.x-e.x,t.s-e.s)<22);t&&this.r()<.3&&this.say(t,b3.hoot)}rankOf(e){let t=0;for(let n of this.queue){if(n===e)return t;(n===r6||n.plan!==`go`||n.backup)&&t++}return-1}entry(){return Math.max(0,this.queue.length-Math.round(this.standing.respect*this.queue.length))}watchPlayer(e){let t=this.game,n=this.you,r=n.mode;if(n.mode=t.mode,t.mode===`ride`&&t.ride){r!==`ride`||!this.run?this.caught(t.ride):this.follow(t.ride);return}if(this.run&&this.finished(),this.n%6)return;let i=e*6,a=this.spots[0],o=1e9;for(let e of this.spots)o=Math.min(o,Math.hypot(t.x-e.x,t.s-e.s));let s=Math.hypot(t.x-a.x,t.s-a.s);n.leaving=t.v>.5&&(s-n.d)/i>.35,n.d=s;let c=this.swimming;if(n.near=c&&o<24,c&&o<13){if(n.away=0,!this.queue.includes(r6)){let e=n.held>=0&&this.time-n.heldAt<20?Math.min(n.held,this.queue.length):this.entry();if(n.held=-1,this.queue.splice(e,0,r6),this.toldNext=!1,!this.greeted&&e>0){let e=this.closest();e&&this.say(e,b3.hello)&&(this.greeted=!0,e.watch=`player`,e.glanceFor=4)}}}else this.queue.includes(r6)&&(n.away+=i,n.away>10||!t.inWater||o>60)&&this.leave(r6);let l=this.rankOf(r6);if(this.playerRank=l>=0?l:this.entry(),l===1&&!this.toldNext&&this.standing.stage===0){let e=this.closest();e&&this.say(e,b3.next)&&(this.toldNext=!0)}}moveUp(){this.credit+=x3.courtesy;let e=this.queue.indexOf(r6);if(this.credit<1||e<2)return;this.credit--;let t=this.queue[e-1];this.queue[e-1]=r6,this.queue[e]=t,this.r()<.6&&this.say(t,b3.moveup)&&(t.watch=`player`,t.glanceFor=3)}closest(e=30,t=()=>!0){let n=null,r=e;for(let e of this.surfers){let i=this.dist(e);e.ready&&i<r&&t(e)&&(r=i,n=e)}return n}onWave(e){return this.surfers.filter(t=>t.body.ride?.wave===e||t.plan===`go`&&t.wave===e&&!t.backup)}caught(e){let t=this.you,n=e.wave,r=this.queue.indexOf(r6);this.run={wave:n,mine:this.fair.has(n.id),judged:!1,bad:!1,crowded:this.standing.tooHigh,up:0,score:0},t.held=r,t.heldAt=this.time,this.leave(r6),this.yours===n&&(this.yours=null)}follow(e){let t=this.run,n=this.game;t.up=e.upTime,t.score=e.score;for(let r of this.onWave(t.wave)){let i=r.body.ride,a=e.upTime>.4?e.dir:Math.sin(e.heading)>0?1:-1;if(!i){a===r.spot.dir&&Math.abs(r.body.x-n.x)<28&&e.status!==`prone`&&(r.to(`wait`),!t.mine&&!t.bad&&this.wrong(`snake`,r));continue}if(i.upTime>.4&&i.dir!==a)continue;let o=(n.x-r.body.x)*a;t.mine?r.body.bail=!0:e.upTime<1||t.bad||Math.abs(o)>45?o>0&&o<2.5&&(r.body.bail=!0):(this.wrong(o>0?`drop`:`snake`,r),o<10&&(r.body.bail=!0),Math.abs(o)<1.3&&Math.abs(i.xi-e.xi)<1&&i.wipe(`collision`))}e.upTime>1.2&&(t.judged=!0)}wrong(e,t){this.run&&(this.run.bad=!0);let n=this.standing,r=n.warnings===0||n.record<.5;n.offend(e,t.id,e=>{let t=this.surfers[e];return t.body.mode!==`under`&&Math.hypot(t.x-this.game.x,t.s-this.game.s)<60});let i=r?b3.comment[e][t.who.voice]:b3.shout[e];this.say(t,i,{matters:!0,range:70})&&(n.did(r?`comment`:`shout`),!r&&t.ready&&this.start(t,`shout`))}finished(){let e=this.run;if(this.run=null,e.up<1.5||(this.you.held=-1,e.bad||e.crowded||!e.judged))return;this.standing.rode(e.mine?`turn`:e.wave.set?`spare`:`scrap`);let t=this.closest(60);t&&e.score>2.5&&this.say(t,b3.praise,{range:60})}watchWaves(){let e=this.game.field,t=this.spots[0],n=this.game;if(this.claims.size>40)for(let t of this.claims.keys())e.waves.some(e=>e.id===t)||(this.claims.delete(t),this.fair.delete(t),this.passed.delete(t));for(let r of e.waves){if(r.set&&!this.passed.has(r.id)&&this.you.near&&this.crest(r,n.x)<n.s-2&&(this.passed.add(r.id),this.queue.includes(r6)&&this.claims.get(r.id)!==r6&&!this.standing.tooHigh&&(this.standing.letGo(),this.moveUp())),this.claims.has(r.id))continue;let e=n6(this.map.peakX+this.map.side*4.5),i=r.forecast?r.forecast.t[e]-r.age:1/0;if(r.set&&this.time-this.lastSet>45&&this.crest(r,t.x)<t.s+95){this.lastSet=this.time;let e=this.closest();e&&this.r()<.75&&this.say(e,b3.outside)}(r.set?i<10:i<26)&&this.claims.set(r.id,r.set?this.offer(r):this.scrap(r))}this.yours&&this.watchYours(this.yours)}spotFor(e,t){return this.map.takeoff(t,e6[e.board],e.who.flair>.7)}canReach(e,t){return Math.hypot(e.body.x-t.x,e.body.s-t.s)<Math.max(0,t.eta-T3)*e.body.spec.paddle*.95+2.5&&e.body.stamina>.3}get playerReady(){let e=this.game,t=this.spots[0];return this.swimming&&Math.hypot(e.x-t.x,e.s-t.s)<15&&e.condition!==`dazed`&&e.condition!==`lungs`}offer(e){if(!this.map.takeoff(e,0)){let e=this.closest();return e&&this.r()<.5&&this.say(e,b3.shut),null}let t=this.queue.indexOf(r6),n=this.standing.stage>1,r=0;for(let i of this.queue){if(i===r6){if(this.playerReady)return this.forYou(e,b3.call);continue}if(!i.ready)continue;r++;let a=this.spotFor(i,e);if(a&&this.canReach(i,a)){if(t>0&&t<=2&&r===1&&!n&&this.playerReady&&this.r()<i.who.giving*(.15+.6*this.standing.respect))return this.forYou(e,b3.gift,i);if(!(e.H0<this.game.session.H*.86&&this.r()<.3*i.who.patience))return this.send(i,e,a),i}}return null}forYou(e,t,n){this.yours=e,this.fair.add(e.id);let r=n??this.closest(26,e=>e.who.temper<.9)??this.closest(26);return r&&this.say(r,t,{matters:!0})&&(r.watch=`player`,r.glanceFor=5),r6}send(e,t,n,r=!1){e.to(`go`),e.wave=t,e.spot={x:n.x,s:n.s,dir:n.dir},e.body.dir=n.dir,e.backup=r}scrap(e){if(e.H0<.55)return null;let t=this.game.field;if(t.waves.some(t=>t.set&&t.age>e.age-32&&this.crest(t,this.spots[0].x)>this.spots[0].s)||t.upcoming().some(n=>n.set&&n.at-t.time<32-e.age))return null;for(let t of this.queue){if(t===r6||!t.ready||t===this.queue[0])continue;let n=this.spotFor(t,e);if(n&&n.eta>6&&this.canReach(t,n)&&this.r()<.6*(1-t.who.patience))return this.send(t,e,n),t}return null}watchYours(e){let t=this.game,n=this.map.takeoff(e,0),r=Math.cos(t.heading)<.1||t.mode===`ride`;if(!n||n.eta<-1.5||this.crest(e,t.x)<t.s-2){this.yours=null;return}let i=this.surfers.find(t=>t.backup&&t.wave===e);if(!i&&n.eta<8&&n.eta>4.2)for(let t of this.queue){if(t===r6||!t.ready)continue;let n=this.spotFor(t,e);if(n&&(n.x+=n.dir*4,this.canReach(t,n))){this.send(t,e,n,!0),i=t;break}}i&&n.eta<3.0500000000000003&&(r?i.to(`wait`):(i.backup=!1,this.claims.set(e.id,i),this.yours=null,this.say(i,b3.backup,{matters:!0})))}judge(e){let t=this.game,n=this.standing,r=this.you,i=this.playerRank,a=this.spots[0],o=this.spots[Math.min(i,this.spots.length-1)],s=Math.hypot(o.x-a.x,o.s-a.s),c=r.near&&this.queue.includes(r6)&&t.mode===`paddle`&&t.v<.9,l=n.tension;if(n.update(e,{places:t.mode===`ride`?0:(s-r.d)/8,near:r.near,leaving:r.leaving,waiting:c},e=>{let t=this.surfers[e];return t.plan===`wait`||this.dist(t)<25}),n.stage>=2&&l>.3&&!n.crowding&&r.leaving&&this.time-this.relentAt>25){let e=this.closest(30);e&&this.time-this.lastSay>2.5&&this.say(e,b3.relent)&&(this.relentAt=this.time)}if(n.calm||!this.swimming||this.surfers.some(e=>e.plan===`confront`||e.act))return;let u=null;for(let e of this.surfers)e.ready&&this.dist(e)<45&&(!u||n.mood[e.id]>n.mood[u.id])&&(u=e);u&&this.foe?.ready&&this.dist(this.foe)<45&&n.mood[this.foe.id]>n.mood[u.id]-.15&&(u=this.foe);let d=u&&n.next(u.id);u&&d&&(this.foe=u,d===`stare`?n.did(`stare`):d===`comment`?this.say(u,b3.comment[n.reason][u.who.voice],{matters:!0,range:45})&&n.did(`comment`):d===`shout`?this.say(u,b3.shout[n.reason],{matters:!0,range:45})&&(n.did(`shout`),this.start(u,`shout`)):(d===`hit`&&this.say(u,b3.coming,{matters:!0,range:45}),u.quarrel=d,u.to(`confront`)))}start(e,t){e.act={name:t,t:0,done:!1},e.watch=`player`,e.glanceFor=4,e.body.go=!1}acting(e,t){let n=e.act;if(n.t+=t/w3[n.name],e.body.go=e.body.sprint=!1,e.glance=this.lookAt(e,this.game.x,this.game.s),n.name===`shove`||n.name===`punch`){let n=this.game,r=e.body,i=Math.max(.05,this.dist(e)),a=z((1.02-i)*7,-2.4,2.4)*t;this.swimming&&i<2.3&&(r.x+=(r.x-n.x)/i*a,r.s+=(r.s-n.s)/i*a,r.v=0)}n.t>.46&&!n.done&&(n.done=!0,n.name===`splash`&&this.game.events.push({t:`splash`,power:.35}),(n.name===`shove`||n.name===`punch`)&&this.dist(e)<2.3&&this.swimming&&(this.game.knock={from:e.name},this.standing.did(`hit`),this.say(e,b3.hit,{matters:!0}),this.leave(r6),this.you.held=-1,this.queue.length&&this.queue.push(r6))),n.t>=1&&(e.act=null)}lookAt(e,t,n){return-w2(Math.atan2(t-e.body.x,n-e.body.s)-e.body.heading)}glances(e,t){let n=this.game;if(e.glanceFor-=t,e.mood>x3.steps[0]&&this.dist(e)<45&&n.inWater)e.watch=`player`,e.glanceFor=1;else if(e.glanceFor<=0){e.glanceFor=R(e.r,2,7);let t=this.surfers.some(t=>t!==e&&t.body.mode===`ride`)||n.mode===`ride`,r=e.r();e.watch=t&&r<.75?`rider`:r>.9&&this.dist(e)<20?`player`:`around`,e.watch===`around`&&(e.rest=R(e.r,-.7,.7)),e.watch===`around`&&(e.glance=S1(e.r,[0,0,.5,-.5,1.1,-1.1])+R(e.r,-.2,.2))}if(e.watch===`player`)e.glance=this.lookAt(e,n.x,n.s);else if(e.watch===`rider`){let t=this.surfers.find(t=>t!==e&&t.body.mode===`ride`);t?e.glance=this.lookAt(e,t.body.x,t.body.s):n.mode===`ride`?e.glance=this.lookAt(e,n.x,n.s):e.glanceFor=0}}think(e,t){let n=e.body;if(n.sprint=!1,e.act){n.go=!1,n.steer=0;return}if(e.plan===`go`){this.going(e);return}let r=this.queue.length,i,a,o=.9,s=2.6;if(e.plan===`confront`){let t=this.game,r=this.standing,c=this.dist(e),l=n.x>t.x?1:-1,u=e.quarrel===`hit`?1.9:3.2;if(!this.swimming||e.since>16||r.mood[e.id]<x3.steps[e.quarrel===`hit`?4:3]-.12||this.you.leaving&&!r.crowding&&c>4){this.swimming&&this.time-this.relentAt>15&&r.mood[e.id]<.95&&(this.say(e,b3.relent),this.relentAt=this.time),r.sinceWarn=0,e.to(this.queue.includes(e)?`wait`:`back`);return}if(c<u&&t.mode===`paddle`&&n.v<1.1){n.go=!1,n.steer=0,e.glance=this.lookAt(e,t.x,t.s);let i=e.quarrel===`hit`;this.start(e,i?e.who.temper>.5&&e.r()<.7?`punch`:`shove`:`splash`),i||(this.say(e,b3.splash,{matters:!0}),r.did(`splash`)),e.to(this.queue.includes(e)?`wait`:`back`);return}i=t.x+l*(e.quarrel===`hit`?1.25:2.6),a=t.s+.2,o=.3,s=.4,n.sprint=c>6&&n.stamina>.3,e.glance=this.lookAt(e,t.x,t.s)}else if(e.plan===`back`){let s=this.spots[Math.min(r,this.spots.length-1)];Math.hypot(n.x-s.x,n.s-s.s)<11&&(this.queue.push(e),e.to(`wait`));let c=e.via(this.map,s.x,s.s,t);i=c.x,a=c.s,n.sprint=!!n.impact&&n.stamina>.45&&!this.map.outside(n.x,n.s),o=1.5}else{let r=Math.max(0,this.rankOf(e)),o=this.spots[Math.min(r,this.spots.length-1)];if(e.r()<t*.12&&(e.drift.x=z(e.drift.x+R(e.r,-.8,.8),-1.4,1.4),e.drift.s=z(e.drift.s+R(e.r,-.7,.7),-1,2)),i=o.x+e.drift.x,a=o.s+e.drift.s,this.swimming){let e=i-this.game.x,t=a-this.game.s,n=Math.hypot(e,t);if(n<3){let r=n>.2?3/n:1;i=this.game.x+(n>.2?e*r:3),a=this.game.s+(n>.2?t*r:0)}}let s=Math.hypot(i-n.x,a-n.s)>14?e.via(this.map,i,a,t):null;s&&(i=s.x,a=s.s)}this.travel(e,i,a,o,s,t),this.glances(e,t)}travel(e,t,n,r,i,a){let o=e.body,s=t-o.x,c=n-o.s,l=Math.hypot(s,c);(e.settled?l>i:l<=r)&&(e.settled=!e.settled);let u=!e.settled,d=l>.01?s/l:0,f=l>.01?c/l:1,p=o.sprint,m=(e,t,n)=>{let r=o.x-e,i=o.s-t,s=Math.hypot(r,i);if(s>n||s<.001)return;let c=(n-s)/n;u&&(d+=r/s*c*1.7+-i/s*c*.6,f+=i/s*c*1.7+r/s*c*.6),s<2.1&&(o.x+=r/s*(2.1-s)*1.6*a,o.s+=i/s*(2.1-s)*1.6*a)};for(let t of this.surfers)t!==e&&t.body.mode!==`ride`&&t.body.mode!==`under`&&m(t.body.x,t.body.s,3.4);e.plan!==`confront`&&this.swimming&&m(this.game.x,this.game.s,4);let h=t=>{let n=this.crest(t.wave,o.x)-o.s;if(n<-1||n>26)return;let r=this.game.field.speedAt(t.wave,o.x),i=Math.max(0,n-1)/r,a=t.x+Math.sin(t.heading)*t.v*i,s=o.x-a;Math.abs(s)<6&&(o.x-t.x)*t.dir>-2&&(d=s*t.dir>2.5?t.dir:-t.dir,f=.45,u=!0,p=!0,e.settled=!1)};for(let t of this.surfers)t!==e&&t.body.ride&&h(t.body.ride);this.game.ride&&h(this.game.ride);let g=u?Math.atan2(d,f):e.mood>x3.steps[0]&&Math.abs(this.lookAt(e,this.game.x,this.game.s))>1.2?Math.atan2(this.game.x-o.x,this.game.s-o.s):e.rest,_=o.impact;if(_){let e=(_.wave.forecast?.s[n6(o.x)]??0)+1.2*_.H-o.s;_.eta<1.4+Math.abs(w2(o.heading))*.75?(g=0,u=u&&_.eta>.9&&Math.cos(o.heading)>.5):e>-1&&e<_.eta*o.spec.sprint*.9&&(g=z(g,-.4,.4),u=p=!0)}let v=w2(g-o.heading);o.steer=z(v*2.2,-1,1)*(u?1:.55),o.go=u&&Math.abs(v)<1.5,o.sprint=p&&o.go}going(e){let t=e.body,n=e.wave,r=this.game.field,i=this.game,a=n6(e.spot.x),o=(n.forecast?.t[a]??0)-n.age;if(!r.waves.includes(n)||o<-1.8||this.crest(n,t.x)<t.s-2.5){this.missed(e);return}if(this.surfers.some(t=>t!==e&&t.body.ride?.wave===n&&t.body.dir===e.spot.dir)){e.to(`wait`);return}t.target=o<6&&!e.backup?n:null;let s=Math.PI-e.spot.dir*.25,c=e.spot.x-t.x,l=e.spot.s-t.s,u=Math.hypot(c,l),d=3.1/(1.25*(1.83/t.spec.len)**.8),f=s,p=!1,m=!1;if(!e.backup&&(o<1.5||this.crest(n,t.x)-t.s<r.speedAt(n,t.x)*E3-t.spec.sprint*1.4500000000000002+1+.3*n.H0)?p=m=!0:u>1.2+t.v*1.3&&o>3.2+(l>-1?d*.6:0)&&(f=Math.atan2(c,l),p=!0,m=u>(o-T3-.8)*t.spec.paddle&&t.stamina>.35),p&&this.swimming){let e=t.x-i.x,n=t.s-i.s,r=Math.hypot(e,n);r<3&&r>.01&&!(o<T3)&&(f=Math.atan2(Math.sin(f)+e/r*1.2,Math.cos(f)+n/r*1.2))}let h=w2(f-t.heading);t.steer=z(h*2.5,-1,1),t.go=p&&Math.abs(h)<1.4,t.sprint=m,e.settled=!1,e.glance=this.lookAt(e,t.x,t.s+20)*.6}missed(e){e.backup?e.to(`wait`):(this.leave(e),this.queue.length?e.to(`back`):(this.queue.push(e),e.to(`wait`)))}riding(e){let t=this.game,n=e.body,r=n.ride;if(!r||!this.swimming)return;let i=Math.sin(r.heading)*r.v,a=(t.x-r.x)*r.dir;if(a<-.5||a>12||r.upTime<.3)return;let o=a/Math.max(2,Math.abs(i)),s=Math.abs(r.s-t.s+Math.cos(r.heading)*r.v*o),c=Math.hypot(r.x-t.x,r.s-t.s);if(s<2.4&&o<1.1&&c<9){if(!e.saidWay){e.saidWay=!0;let t=this.standing,n=t.record<.5;t.offend(`way`,e.id,e=>this.dist(this.surfers[e])<40),this.say(e,b3.shout.way,{matters:!0,range:40})&&t.did(n?`comment`:`shout`)}n.bail=!0,c<1.2&&r.wipe(`collision`)}}},K=(e=0,t=0,n=0)=>new P(e,t,n),o6=(e,t=0,n=1)=>e<t?t:e>n?n:e,s6=(e,t,n)=>e+(t-e)*n,c6=(e,t,n)=>{let r=o6((n-e)/(t-e));return r*r*(3-2*r)},{sin:q,cos:l6,PI:u6,abs:d6,exp:f6,max:p6,min:m6,sqrt:h6}=Math,g6=u6*2,_6=e=>e-Math.floor(e),v6=(e,t,n)=>q(o6((n-e)/(t-e))*u6)**2,y6={pelvis:[0,.93,0],spine:[0,1.05,-.012],chest:[0,1.2,-.018],neck:[0,1.465,-.024],head:[0,1.545,-.008],shoulder:[.194,1.39,-.018],upper:.285,fore:.262,wrist:[0,0,0],elbow:[0,0,0],hip:[.1,.885,0],knee:[.114,.485,.006],ankle:[.12,.085,0],eye:[0,1.682,.1]};{let e=Math.SQRT1_2,t=y6.shoulder,n=y6.upper,r=n+y6.fore;y6.elbow=[t[0]+n*e,t[1]-n*e,t[2]],y6.wrist=[t[0]+r*e,t[1]-r*e,t[2]]}var J={pelvis:0,spine:1,chest:2,neck:3,head:4,L:5,R:20,delt:0,uarm:1,elb:2,farm:3,ftw:4,hand:5,fin1:6,fin2:7,thumb:8,hipH:9,thigh:10,kneeH:11,shin:12,foot:13,toe:14},b6=K(Math.SQRT1_2,-Math.SQRT1_2,0),x6=K(Math.SQRT1_2,Math.SQRT1_2,0),S6=(e,t,n)=>K(...y6.wrist).addScaledVector(b6,e).addScaledVector(x6,t).add(K(0,0,n)),C6=[K(...y6.shoulder),K(...y6.shoulder),K(...y6.elbow),K(...y6.elbow),K(...y6.wrist).addScaledVector(b6,-.06),K(...y6.wrist),S6(.085,-.002,0),S6(.126,-.002,0),S6(.028,-.006,.03),K(...y6.hip),K(...y6.hip),K(...y6.knee),K(...y6.knee),K(...y6.ankle),K(y6.ankle[0],.026,.112)],w6=e=>K(-e.x,e.y,e.z),T6=[K(...y6.pelvis),K(...y6.spine),K(...y6.chest),K(...y6.neck),K(...y6.head),...C6,...C6.map(w6)],Y=(e,t=0,n=0)=>{let r=new Cn,i=q(e/2),a=l6(e/2),o=q(t/2),s=l6(t/2),c=q(n/2),l=l6(n/2);return r.set(a*o*l+i*s*c,i*s*l-a*o*c,a*s*c-i*o*l,a*s*l+i*o*c)},E6=new yr,eb=K(),tb=K(),nb=K(),rb=new Cn,ib=new Cn,ab=(e,t,n=new Cn)=>(eb.copy(e).normalize(),nb.crossVectors(eb,t),nb.lengthSq()<1e-9&&nb.set(eb.z,eb.x,eb.y).cross(eb),nb.normalize(),tb.crossVectors(nb,eb),n.setFromRotationMatrix(E6.makeBasis(eb,tb,nb))),ob=(e,t,n)=>n.clone().applyQuaternion(t).add(e),sb=(e,t,n,r)=>r.copy(e).slerp(t,n),cb=[ab(b6,x6).invert(),ab(w6(b6),w6(x6)).invert()],lb=(e,t,n)=>ab(t,n).multiply(cb[e]);function ub(e,t,n=1){let r=e.length;t=_6(t);let i=r-1;for(let n=0;n<r;n++)t>=e[n][0]&&(i=n);let a=e[i],o=e[(i+1)%r],s=e[(i+r-1)%r],c=e[(i+2)%r],l=(e,t)=>_6(e-t)||1,u=l(o[0],a[0]),d=_6(t-a[0])/u,f=l(a[0],s[0]),p=l(c[0],o[0]),m=d*d,h=m*d,g=e=>{let t=(o[e]-s[e])/(u+f)*u,n=(c[e]-a[e])/(u+p)*u;return(2*h-3*m+1)*a[e]+(h-2*m+d)*t+(3*m-2*h)*o[e]+(h-m)*n};return K(g(n),g(n+1),g(n+2))}function db(e,t){let n=t.length;if(e<=t[0][0])return t[0][1];if(e>=t[n-1][0])return t[n-1][1];let r=0;for(;e>t[r+1][0];)r++;let i=t[r],a=t[r+1],o=a[0]-i[0],s=(e-i[0])/o,c=e=>{if(e<=0||e>=n-1)return 0;let r=(t[e][1]-t[e-1][1])/(t[e][0]-t[e-1][0]),i=(t[e+1][1]-t[e][1])/(t[e+1][0]-t[e][0]);return r*i<=0?0:2*r*i/(r+i)},l=s*s,u=l*s;return(2*u-3*l+1)*i[1]+(u-2*l+s)*c(r)*o+(3*l-2*u)*a[1]+(u-l)*c(r+1)*o}var fb=(e,t)=>q(+e+t*1.7)*.5+q(e*1.618+t*4.1)*.3+q(e*2.73+t*2.3)*.2,pb=14,mb=class{pel=K(0,.93,0);board=K();hand=[K(),K()];elb=[K(),K()];foot=[K(),K()];knee=[K(),K()];shrug=[K(),K()];pelQ=new Cn;chQ=new Cn;headQ=new Cn;boardQ=new Cn;handQ=[new Cn,new Cn];footQ=[new Cn,new Cn];k=new Float64Array(pb);vs=[this.pel,this.board,...this.hand,...this.foot,...this.elb,...this.knee,...this.shrug];qs=[this.pelQ,this.chQ,this.headQ,this.boardQ,...this.handQ,...this.footQ];copy(e){return this.vs.forEach((t,n)=>t.copy(e.vs[n])),this.qs.forEach((t,n)=>t.copy(e.qs[n])),this.k.set(e.k),this}move(e,t,n=!0){for(let n of[this.pel,...this.hand,...this.foot])n.applyQuaternion(t).add(e);for(let e of[...this.elb,...this.knee])e.applyQuaternion(t);for(let e of[this.pelQ,this.chQ,this.headQ,...this.handQ,...this.footQ])e.premultiply(t);return n&&(this.board.applyQuaternion(t).add(e),this.boardQ.premultiply(t)),this}mix(e,t,n){this.vs.forEach((r,i)=>r.lerpVectors(e.vs[i],t.vs[i],n)),this.qs.forEach((r,i)=>r.slerpQuaternions(e.qs[i],t.qs[i],n));for(let r=0;r<pb;r++)this.k[r]=s6(e.k[r],t.k[r],n);return this}mirror(){this.vs.forEach(e=>void(e.x=-e.x)),this.qs.forEach(e=>void e.set(e.x,-e.y,-e.z,e.w));for(let e of[this.hand,this.foot,this.elb,this.knee,this.shrug])eb.copy(e[0]),e[0].copy(e[1]),e[1].copy(eb);for(let e of[this.handQ,this.footQ])rb.copy(e[0]),e[0].copy(e[1]),e[1].copy(rb);for(let e=0;e<10;e+=2){let t=this.k[e];this.k[e]=this.k[e+1],this.k[e+1]=t}return this}},hb=0,gb=2,_b=4,vb=6,yb=8,bb=10,xb=11,Sb=12,Cb=13,wb={stand:[.1,.05],walk:[.12,.05],run:[.12,.05],wade:[.2,.08],sit:[.22,.1],paddle:[.34,.27],sprint:[.28,.27],duck:[0,.12],popup:[.24,.12],ride:[.3,.13],tube:[.12,.12],nose:[.32,.1],shout:[.1,.1],splash:[.2,.1],shove:[.24,.14],punch:[.22,.14]},Tb=new Set([`stand`,`walk`,`run`,`collapse`]),Eb=new Set([`duck`,`roll`,`popup`,`fall`,`collapse`,`shout`,`splash`,`shove`,`punch`,`hit`]),e8={run:13,fall:20,hit:22,punch:20,shove:18,splash:16,duck:17,popup:20,tumble:9,swim:9,float:9,collapse:9,sit:11,wade:9,stand:11,paddle:12,tube:13},t8={fromRail:.3,y:-.98},n8=class{size;goofy;seed;bind=T6;pos=T6.map(e=>e.clone());rot=T6.map(()=>new Cn);boardPos=K();boardRot=new Cn;eyePos=K();eyeRot=new Cn;ankleAt=K();tailAt=K();flap=0;leash=0;time=0;shape;len=1.8;hw=.24;th=.06;name=null;lastT=0;rate=14;since=9;raw=new mb;out=new mb;prev=new mb;a=new mb;b=new mb;off;offV;vel;s;palm=[null,null];side=[null,null,null,null];twist=[null,null,null,null,null,null];step=0;rootP=K();rootQ=new Cn;rootV=K();rootSeen=0;solved=!1;constructor(e,t,n){this.size=e,this.goofy=t,this.seed=n;let r=this.raw.vs.length*3+this.raw.qs.length*3+pb;this.off=new Float64Array(r),this.offV=new Float64Array(r),this.vel=new Float64Array(r),this.s={lean:0,turn:0,turnHead:0,turnHips:0,crouch:0,weight:0,look:0,effort:0,leanV:0,crouchV:0,tr:0,tp:0},this.time=n*3.7%40}setBoard(e){this.shape=e,this.len=e.len/this.size,this.hw=p6(...e.half)/this.size,this.th=(e.deck[24]-e.under[24])/this.size,this.tailAt.set(0,this.sample(e.deck,-e.len/2+.07)+.012,-e.len/2+.07)}sample(e,t){let n=o6(t/this.shape.len+.5)*48,r=m6(47,n|0);return s6(e[r],e[r+1],n-r)}deck(e,t){let n=t*this.size,r=p6(.02,this.sample(this.shape.half,n))/this.size,i=o6(d6(e)/r),a=this.sample(this.shape.deck,n)/this.size;return a+(this.sample(this.shape.rail,n)/this.size-a)*(1-h6(p6(0,1-i**3.2)))*.9}halfAt(e){return this.sample(this.shape.half,e*this.size)/this.size}update(e,t,n,r){t=m6(t,.1),this.time+=t;let i=this.s,a=this.goofy?-1:1,o=this.name===null;n||=o;let s=(e,r,i)=>n?r:e+(r-e)*(1-f6(-t/i)),c=s(i.lean,o6(e.lean*a,-1,1),.07),l=s(i.crouch,o6(e.crouch),.09);t>0&&(i.leanV=s(i.leanV,(c-i.lean)/t,.09),i.crouchV=s(i.crouchV,(l-i.crouch)/t,.08)),n&&(i.leanV=i.crouchV=0);let u=o6(e.turn*a,-1,1);i.lean=c,i.crouch=l,i.turnHead=s(i.turnHead,u,.05),i.turn=s(i.turn,u,.12),i.turnHips=s(i.turnHips,u,.2),i.weight=s(i.weight,o6(e.weight,-1,1),.12),i.look=s(i.look,o6(e.look,-2.6,2.6)*a,.09),i.effort=s(i.effort,o6(e.effort),.3),i.tr=s(i.tr,(e.tiltRoll??0)*a,.06),i.tp=s(i.tp,e.tiltPitch??0,.06);let d=this.name!==e.name||Eb.has(e.name)&&e.t<this.lastT-.25;this.lastT=e.t,this.depth=e.depth;let f=this.raw;this.fill(f,e.name,e.t),this.goofy&&f.mirror(),d&&(this.rate=e8[e.name]??14,this.since=0,Tb.has(e.name)!==Tb.has(this.name??e.name)&&(this.rate=8)),n&&(this.side.fill(null),this.twist.fill(null),this.palm.fill(null)),this.step=t,this.settle(f,d&&!n,n,t,r),this.name=e.name,this.solve(this.out)}settle(e,t,n,r,i){let{off:a,offV:o,vel:s,out:c,prev:l}=this,u=e.vs.length*3,d=e.qs.length,f=this.rate,p=(e,t)=>t<u?e.vs[t/3|0].getComponent(t%3):e.k[t-u-d*3];if(t){eb.copy(this.rootP).addScaledVector(this.rootV,r);let t=i.position.distanceTo(eb),n=i.quaternion.angleTo(this.rootQ);if(this.rootSeen>1&&t>.12&&t<3){let e=i.quaternion.clone().invert(),t=eb.clone().sub(i.position).applyQuaternion(e);c.move(t.divideScalar(this.size),n>.1?e.multiply(this.rootQ):new Cn)}for(let t=0;t<u+d*3+pb;t++)(t<u||t>=u+d*3)&&(a[t]=p(c,t)-p(e,t),o[t]=o6(s[t],-6,6));for(let t=0;t<d;t++){r8(c.qs[t],e.qs[t],tb);let n=u+t*3;for(let e=0;e<3;e++)a[n+e]=tb.getComponent(e),o[n+e]=o6(s[n+e],-9,9)}}n&&(a.fill(0),o.fill(0),s.fill(0));let m=f6(-f*r);for(let e=0;e<a.length;e++){let t=o[e]+f*a[e];a[e]=(a[e]+t*r)*m,o[e]=(o[e]-f*t*r)*m}l.copy(c);for(let t=0;t<u;t++)c.vs[t/3|0].setComponent(t%3,e.vs[t/3|0].getComponent(t%3)+a[t]);for(let t=0;t<pb;t++)c.k[t]=e.k[t]+a[u+d*3+t];for(let t=0;t<d;t++){tb.set(a[u+t*3],a[u+t*3+1],a[u+t*3+2]);let n=tb.length();n>1e-6?rb.setFromAxisAngle(tb.divideScalar(n),n):rb.identity(),c.qs[t].copy(e.qs[t]).premultiply(rb)}if(!n&&r>1e-4){let e=1-f6(-r/.03);for(let t=0;t<a.length;t++){let n;if(t<u||t>=u+d*3)n=(p(c,t)-p(l,t))/r;else{let e=(t-u)/3|0;(t-u)%3==0&&r8(c.qs[e],l.qs[e],nb),n=nb.getComponent((t-u)%3)/r}s[t]+=(n-s[t])*e}}r>0&&(this.rootSeen&&i.position.distanceTo(this.rootP)<2?this.rootV.subVectors(i.position,this.rootP).divideScalar(r):this.rootV.set(0,0,0)),this.rootP.copy(i.position),this.rootQ.copy(i.quaternion),this.rootSeen++,this.since+=r}solve(e){let{pos:t,rot:n,bind:r}=this,i=this.size;n[0].copy(e.pelQ).normalize(),n[2].copy(e.chQ).normalize(),sb(n[0],n[2],.5,n[1]),n[4].copy(e.headQ).normalize(),sb(n[2],n[4],.45,n[3]);let a=t[0].copy(e.pel),o=[0,1].map(e=>r[(e?J.R:J.L)+J.hipH].clone().sub(r[0]).applyQuaternion(n[0]));for(let t=0;t<5;t++)for(let t=0;t<2;t++){let n=o6(e.k[vb+t]);if(n<.01)continue;eb.copy(a).add(o[t]).sub(e.foot[t]);let r=eb.length(),i=.792,s=.225;r>i?a.addScaledVector(eb,(i-r)/r*n*.8):r<s&&a.addScaledVector(eb,(s-r)/p6(r,.01)*n*.5)}let s=(e,i)=>t[i].copy(r[i]).sub(r[e]).applyQuaternion(n[e]).add(t[e]);s(0,1),s(1,2);for(let i=0;i<3;i++)for(let i=0;i<2;i++){let a=o6(e.k[yb+i]);if(a<.01)continue;tb.copy(r[(i?J.R:J.L)+J.delt]).sub(r[2]).applyQuaternion(n[2]).add(t[2]).sub(e.hand[i]);let o=tb.length(),s=.59;o>s&&(tb.multiplyScalar((s-o)/o*a*.7),t[2].add(tb),t[1].addScaledVector(tb,.5))}s(2,3),s(3,4);for(let t=0;t<2;t++)this.limbs(e,t,t?J.R:J.L);this.boardPos.copy(e.board).multiplyScalar(i),this.boardRot.copy(e.boardQ).normalize(),this.eyePos.set(y6.eye[0],y6.eye[1]+e.k[Cb]*.35,y6.eye[2]-e.k[Cb]).sub(r[4]).applyQuaternion(n[4]).add(t[4]).multiplyScalar(i),this.eyeRot.copy(n[4]).multiply(Y(0,e.k[Sb]));let c=(this.goofy?J.L:J.R)+J.shin;this.ankleAt.set(0,-.335,-.052).applyQuaternion(n[c]).add(t[c]),this.leash=o6(e.k[bb]),this.flap=e.k[xb]*.011,this.solved=!0}limbs(e,t,n){let{pos:r,rot:i,bind:a}=this,o=t?-1:1,s=K(b6.x*o,b6.y,0),c=K(0,0,-1),l=r[n+J.delt].copy(a[n+J.delt]).sub(a[2]).add(e.shrug[t]).applyQuaternion(i[2]).add(r[2]),u=K().subVectors(e.hand[t],l),d=u.length(),f=y6.upper,p=y6.fore,m=f+p-.004,h=s.clone().applyQuaternion(i[2]).multiplyScalar(-1).addScaledVector(u,1/p6(d,.05)).multiplyScalar(.026);l.add(h),u.subVectors(e.hand[t],l),u.length()>m-.02&&l.addScaledVector(u,o6((u.length()-m+.02)/u.length(),0,.075/u.length())),r[n+J.uarm].copy(l),this.bone2(l,e.hand[t],e.elb[t],f,p,n+J.uarm,n+J.farm,s,s,c,.13,t),this.halfway(i[2],i[n+J.uarm],s,t,i[n+J.delt]),sb(i[n+J.uarm],i[n+J.farm],.5,i[n+J.elb]),r[n+J.elb].copy(r[n+J.farm]),r[n+J.hand].copy(s).multiplyScalar(p).applyQuaternion(i[n+J.farm]).add(r[n+J.farm]);let g=i[n+J.hand].copy(e.handQ[t]).normalize(),_=rb.copy(i[n+J.farm]).invert().multiply(g),v=2*Math.atan2(_.x*s.x+_.y*s.y+_.z*s.z,_.w),y=this.unwind(v,2+t),b=new Cn().setFromAxisAngle(s,v),x=_.clone().multiply(b.clone().invert());x.w<0&&x.set(-x.x,-x.y,-x.z,-x.w);let S=2*Math.acos(m6(1,x.w)),C=1.25;S>C&&(x.slerpQuaternions(new Cn,x.clone(),C/S),g.copy(i[n+J.farm]).multiply(x).multiply(b));let w=this.palm[t];w?(w.rotateTowards(g,this.step*24),g.copy(w)):this.palm[t]=g.clone(),i[n+J.ftw].copy(i[n+J.farm]).multiply(rb.setFromAxisAngle(s,y*.55)),r[n+J.ftw].copy(s).multiplyScalar(p-.06).applyQuaternion(i[n+J.farm]).add(r[n+J.farm]);let T=e.k[hb+t],E=e.k[gb+t],D=(e,t,o,s)=>{i[n+e].copy(i[n+t]).multiply(rb.setFromAxisAngle(s,o)),r[n+e].copy(a[n+e]).sub(a[n+t]).applyQuaternion(i[n+t]).add(r[n+t])};D(J.fin1,J.hand,-o*T*1.25,K(0,0,1)),D(J.fin2,J.fin1,-o*T*1.45,K(0,0,1)),D(J.thumb,J.hand,E*.9*o,s);let O=r[n+J.thigh].copy(a[n+J.hipH]).sub(a[0]).applyQuaternion(i[0]).add(r[0]),ee=a[n+J.shin].clone().sub(a[n+J.thigh]),k=a[n+J.foot].clone().sub(a[n+J.shin]);r[n+J.hipH].copy(O),this.bone2(O,e.foot[t],e.knee[t],ee.length(),k.length(),n+J.thigh,n+J.shin,ee.clone().normalize(),k.clone().normalize(),K(0,0,1),.2,2+t),this.halfway(i[0],i[n+J.thigh],ee.normalize(),4+t,i[n+J.hipH]),sb(i[n+J.thigh],i[n+J.shin],.5,i[n+J.kneeH]),r[n+J.kneeH].copy(r[n+J.shin]),r[n+J.foot].copy(k).applyQuaternion(i[n+J.shin]).add(r[n+J.shin]),i[n+J.foot].copy(e.footQ[t]).normalize(),i[n+J.toe].copy(i[n+J.foot]).multiply(rb.setFromAxisAngle(K(1,0,0),-e.k[_b+t])),r[n+J.toe].copy(a[n+J.toe]).sub(a[n+J.foot]).applyQuaternion(i[n+J.foot]).add(r[n+J.foot])}halfway(e,t,n,r,i){let a=e.clone().invert().multiply(t),o=new Cn().setFromUnitVectors(n,n.clone().applyQuaternion(a)),s=o.clone().invert().multiply(a),c=this.unwind(2*Math.atan2(s.x*n.x+s.y*n.y+s.z*n.z,s.w),r);i.copy(e).multiply(new Cn().slerp(o,.5)).multiply(rb.setFromAxisAngle(n,c*.4))}unwind(e,t){e-=g6*Math.round(e/g6);let n=this.twist[t];if(n!==null){e+=g6*Math.round((n-e)/g6),d6(e)>3.7&&(e-=g6*Math.sign(e));let t=this.step*16;e=n+o6(e-n,-t,t)}return this.twist[t]=e}bone2(e,t,n,r,i,a,o,s,c,l,u,d){let{pos:f,rot:p}=this,m=K().subVectors(t,e),h=o6(m.length(),u,r+i-.002);m.lengthSq()<1e-8&&m.set(0,-1,0),m.normalize();let g=K().crossVectors(m,n);g.lengthSq()<1e-6&&g.set(m.y,m.z,m.x).cross(m),g.normalize();let _=K().crossVectors(g,m),v=this.side[d];if(v&&(eb.copy(v).addScaledVector(m,-v.dot(m)),eb.lengthSq()>1e-4)){eb.normalize();let e=Math.atan2(tb.crossVectors(eb,_).dot(m),eb.dot(_)),t=this.step*(9+5*d6(e));d6(e)>t&&(_.copy(eb).applyAxisAngle(m,Math.sign(e)*t),g.crossVectors(m,_).normalize())}(this.side[d]??=K()).copy(_);let y=o6((r*r+h*h-i*i)/(2*r*h),-1,1),b=h6(1-y*y),x=f[o].copy(e).addScaledVector(m,r*y).addScaledVector(_,r*b),S=K().subVectors(x,e).normalize(),C=K().copy(e).addScaledVector(m,h).sub(x).normalize();ab(S,K().crossVectors(g,S),p[a]).multiply(ab(s,l,ib).invert()),ab(C,K().crossVectors(g,C),p[o]).multiply(ab(c,l,ib).invert())}at(e,t,n=2){let r=new Cn().slerpQuaternions(e.pelQ,e.chQ,.5),i=T6[1].clone().sub(T6[0]).applyQuaternion(e.pelQ).add(e.pel).add(T6[2].clone().sub(T6[1]).applyQuaternion(r));return n===2?T6[t].clone().sub(T6[2]).applyQuaternion(e.chQ).add(i):i}onChest(e,t,n,r){let i=this.at(e,2);return K(t,n,r).sub(T6[2]).applyQuaternion(e.chQ).add(i)}base(e){e.k.fill(0),e.k[hb]=e.k[1]=.32,e.k[gb]=e.k[3]=.15;for(let t of e.shrug)t.set(0,0,0);e.board.set(0,0,0),e.boardQ.identity(),e.elb[0].set(.3,-.35,-1),e.elb[1].set(-.3,-.35,-1),e.knee[0].set(.12,0,1),e.knee[1].set(-.12,0,1)}follow(e,t,n,r=.25){let i=this.at(e,(t?J.R:J.L)+J.delt),a=e.hand[t].clone().sub(i).normalize(),o=e.elb[t].clone().addScaledVector(a,-e.elb[t].dot(a)).normalize(),s=o6(e.hand[t].distanceTo(i),.1,.54)/2/.273,c=a.clone().multiplyScalar(s).addScaledVector(o,-h6(p6(0,1-s*s)));c.y-=r,e.handQ[t].copy(lb(t,c,n))}stick(e,t,n,r,i,a=0){let o=q(i),s=l6(i),c=n-o*.045,l=r-s*.045,u=.05,d=Math.atan2(this.deck(n,r+u)-this.deck(n,r-u),2*u),f=Y(0,-d).multiply(Y(i)),p=this.deck(n,r);e.footQ[t].copy(f),e.foot[t].set(c,p+.0865+(l-r)*Math.tan(d)+a,l),e.k[vb+t]=1}depth;fill(e,t,n){this.base(e);let r=wb[t]??[0,0];this.pick(e,t,n),e.k[Sb]=r[0],e.k[Cb]=r[1]}pick(e,t,n){switch(e.k[bb]=+!Tb.has(t),t){case`stand`:return this.stand(e);case`walk`:return this.gait(e,n,!1);case`run`:return this.gait(e,n,!0);case`wade`:return this.wade(e,n);case`sit`:return this.sit(e);case`paddle`:case`sprint`:return this.prone(e,n,t===`sprint`?1:this.s.effort*.5,1);case`duck`:return this.duck(e,o6(n));case`roll`:return this.turtle(e,o6(n));case`popup`:return this.popup(e,o6(n));case`ride`:return this.ride(e,0);case`tube`:return this.ride(e,1);case`nose`:return this.nose(e,o6(n));case`fall`:return this.fall(e,o6(n));case`tumble`:return this.tumble(e,n);case`swim`:return this.swim(e,n);case`float`:return this.float(e,n);case`collapse`:return this.collapse(e,o6(n));case`shout`:return this.shout(e,o6(n));case`splash`:return this.splash(e,o6(n));case`shove`:return this.shove(e,o6(n));case`punch`:return this.punch(e,o6(n));case`hit`:return this.hit(e,o6(n))}}carry(e,t,n=0){let r=this.hw,i=.1+.12*c6(.24,.3,r),a=this.onChest(e,.262,1.262,0),o=-.075+t;a.lerp(K(a.x,a.y,e.pel.z),.4);let s=Y(-.035,o,u6/2+i),c=K(1,0,0).applyQuaternion(s),l=K(0,-1,0).applyQuaternion(s),u=K(0,0,1).applyQuaternion(s);e.boardQ.copy(s),e.board.copy(a).addScaledVector(c,-r).addScaledVector(l,.012).addScaledVector(u,.05+.02*this.len);let d=this.at(e,J.L+J.delt),f=e.board.clone().addScaledVector(c,-r),p=e=>f.clone().addScaledVector(c,e).addScaledVector(l,this.th+.034).addScaledVector(u,.02-.05),m=.468,h=.112,g=.45;if(p(h).distanceTo(d)>m)for(let e=0;e<12;e++){let e=(h+g)/2;p(e).distanceTo(d)>m?h=e:g=e}else g=h;e.hand[0].copy(p(g)),e.handQ[0].copy(lb(0,c.clone().multiplyScalar(-1).addScaledVector(u,.12),l)),e.elb[0].set(1,.3,-.22),e.shrug[0].set(.026,.014+n,0),e.k[hb]=.55*(1-c6(.12,.2,g))+.08,e.k[gb]=-.2}stand(e){let t=this.s,n=this.time,r=q(n*(1.5+t.effort*2.6)),i=1+t.effort*2.4,a=fb(n*.32,this.seed),o=t.look+.42*fb(n*.37,this.seed+3)*(1-m6(1,d6(t.look)));e.pel.set(-.028-.014*a,.893+.003*r,.006),e.pelQ.copy(Y(.05+.03*a,.015,.045+.02*a)),e.chQ.copy(Y(.02+o*.16,.035-.014*r*i+t.effort*.16,-.03-.015*a)),e.headQ.copy(Y(o,.03+t.effort*.12+.03*fb(n*.5,9),-.02)),e.foot[0].set(.185,.086,.045),e.footQ[0].copy(Y(.3)),e.foot[1].set(-.165,.086,-.025),e.footQ[1].copy(Y(-.24)),e.k[vb]=e.k[7]=1,e.knee[0].set(.28,0,1),e.knee[1].set(-.22,0,1),this.carry(e,.012*fb(n*.7,5)),e.shrug[0].y+=.004*r*i,e.shrug[1].set(-.004,.005*r*i,0),e.hand[1].copy(this.onChest(e,-.4-.008*r,.905,.045+.012*a)),e.elb[1].set(-.75,0,-.8),this.follow(e,1,K(-.85,0,.35),.1),e.k[1]=.42,e.k[xb]=.6}steps(e,t,n,r,i,a,o,s,c,l){let u=t/n,d=r*n*.5;for(let t=0;t<2;t++){let f=t?-1:1,p=_6(u+t*.5),m,h=0,g,_=0;if(p<r){let i=p/r;m=d-p*n,g=-s*(1-c6(0,.2,i))+c*c6(.52,1,i)**1.4,_=p6(0,g)*.9,e.k[vb+t]=1}else{let a=(p-r)/(1-r),o=-n*(1-r),l=a*a,u=l*a;m=(2*u-3*l+1)*-d+(u-2*l+a)*o+(3*l-2*u)*d+(u-l)*o,h=i*q(u6*a**.8)**1.25,g=s6(c,-s,c6(0,.85,a))+.25*q(u6*a)*(1-a),_=c*.9*(1-c6(0,.35,a)),e.k[vb+t]=1-.5*q(u6*a)}let v=g<0?K(0,0,-.075):K(0,.012,.115),y=K(0,.086,0).sub(v).applyQuaternion(Y(0,g)).add(v),b=f*l;y.applyQuaternion(Y(b)),e.foot[t].set(f*a+y.x,o+h+y.y,m+y.z),e.footQ[t].copy(Y(b,g)),e.k[_b+t]=_,e.knee[t].set(f*.12,0,1)}return u*g6}gait(e,t,n){let r=this.s,i=t/this.size,a=r.effort,o=n?2.05:1.34,s=this.steps(e,i,o,n?.36:.61,n?.21:.085,n?.085:.105,0,n?.12:.26,n?.85:.66,.13)-(n?.36:.61)*u6,c=-q(s),l=l6(s),u=l6(2*s),d=l6(2*s-.7);n?(e.pel.set(l*.018,.842-.036*u,.02),e.pelQ.copy(Y(-c*.2,.2,l*-.05)),e.chQ.copy(Y(c*.2+r.look*.1,.27+.03*d,l*.05)),e.headQ.copy(Y(r.look,.06+.02*d,0))):(e.pel.set(l*.026,.876+.017*u-a*.02,0),e.pelQ.copy(Y(-c*.13,.055+a*.05,l*-.05)),e.chQ.copy(Y(c*.13+r.look*.12,.075+.012*d+a*.2,l*.035)),e.headQ.copy(Y(r.look,.05+.012*d+a*.2,0))),this.carry(e,(n?.03:.016)*q(2*s-.9),.006*d);let f=q(s-.25);n?(e.hand[1].copy(this.onChest(e,-.33+.07*f,1.1-.09*f,.13-.27*f)),e.elb[1].set(-.5,-.25,-1),this.follow(e,1,K(-.8,.3,.1),0),e.k[1]=.7):(e.hand[1].copy(this.onChest(e,-.385+.02*f,.92+.03*d6(f),.05-.2*f)),e.elb[1].set(-.6,0,-.9),this.follow(e,1,K(-.9,0,.3),.06),e.k[1]=.45),e.k[xb]=n?1.5:.9}wade(e,t){let n=this.s,r=t/this.size,i=this.time,a=-(this.hw+t8.fromRail),o=this.depth===void 0?t8.y:-o6(this.depth/this.size,.35,1.2),s=o6((.98+o)/.6),c=this.steps(e,r,.86,.64,.13,.14,o,.12,.5,.15)-.64*u6,l=-q(c),u=l6(c);e.pel.set(u*.04,o+.868-.1*s+.012*l6(2*c),-.12*s),e.pelQ.copy(Y(-l*.2+.06,.1,u*-.06)),e.chQ.copy(Y(l*.12+.16+n.look*.12,.2+n.effort*.12+.62*s,u*.05-.05)),e.headQ.copy(Y(n.look,.04+.2*s,0)),e.pelQ.multiply(Y(0,.3*s,0));for(let t of[e.pel,e.foot[0],e.foot[1]])t.x+=a;e.board.set(.012*q(c),.012*q(i*1.9),.02*l6(c*2)),e.boardQ.copy(Y(.02*l,-.03+.015*q(i*1.6),.03*q(i*1.3)));let d=-this.hw*.42,f=.27;e.hand[0].copy(ob(e.board,e.boardQ,K(d-.03,this.deck(d,f)+.052,f))),e.handQ[0].copy(lb(0,K(.45,-.24,.9),K(0,1,.12)).premultiply(e.boardQ)),e.elb[0].set(.2,.55,-1),e.k[yb]=1,e.k[hb]=.06;let p=q(c-.3);e.hand[1].set(a-.47+.06*s,.1+.2*s+.045*l6(2*c),.12-.2*p),e.elb[1].set(-.7,.35,-.7),e.handQ[1].copy(lb(1,K(-.75,-.25,.65),K(-.1,1,-.05))),e.k[1]=.12,e.shrug[1].set(0,.02,0)}sit(e,t=0){let n=this.s,r=this.time,i=q(r*(1.4+n.effort*2.5)),a=1+n.effort*2,o=c6(1.7,2.7,this.len),s=s6(-.2,-.3,o),c=s6(-.17,-.075,o),l=1-t,u=.035*fb(r*.9,this.seed)*l,d=p6(0,this.hw-.235),f=this.deck(0,s)+.184+d*.35,p=n.look+.35*fb(r*.31,this.seed)*l*(1-m6(1,d6(n.look)));e.pel.set(-u*.3,f,s),e.pelQ.copy(Y(p*.06,-.2,0)),e.chQ.copy(Y(p*.22,.17-.016*i*a+n.effort*.2,-u*.5)),e.headQ.copy(Y(p,.02+n.effort*.16-c,-u*1.2));for(let t=0;t<2;t++){let n=t?-1:1,i=r*1.25+t*2.4;e.foot[t].set(n*(this.hw+.13+.02*q(i)),-.335+.025*l6(i*.9),s+.4+.075*q(i)),e.footQ[t].copy(Y(n*.35,.42+.14*q(i-.9))),e.knee[t].set(n*(.6+d*7),.85,1.1),e.k[vb+t]=0}let m=K(-.045,this.deck(0,s+.36)+.06,s+.33);e.hand[1].copy(m),e.handQ[1].copy(lb(1,K(.35,-.3,.95),K(.1,1,.25))),e.elb[1].set(-1,.1,-.4),e.k[9]=1,e.k[1]=.12,e.hand[0].set(.232,f+.128,s+.235),e.handQ[0].copy(lb(0,K(.16,-.5,.85),K(.42,.8,.35))),e.elb[0].set(1,.05,-.45),e.k[hb]=.32,this.tilt(e,K(0,-.028+.014*q(r*1.1)*l,0),Y(.02*fb(r*.5,2)*l,c+.018*q(r*1.1+.8)*l,u))}tilt(e,t,n){e.board.set(0,0,0),e.boardQ.identity(),e.move(t,n)}proneZ(){return s6(-.25,-.4,c6(1.7,2.75,this.len))}prone(e,t,n,r){let i=this.s,a=this.time,o=this.proneZ(),s=t*g6,c=q(s+.6)*(.13+.09*n)*r,l=i.effort;e.pel.set(.008*q(s)*r,this.deck(0,o)+.155,o),e.pelQ.copy(Y(0,u6/2-.05,0).premultiply(Y(-c*.12,0,c*.35))),e.chQ.copy(Y(0,1.07+.09*n+.1*l*(1-n),0).premultiply(Y(-c*.35-i.turn*.12,0,c))),e.headQ.copy(Y(i.look-i.turnHead*.25,.02+.13*n+.12*l+.02*q(s*2),c*.22));let u=n*.05*r;for(let t=0;t<2;t++){let n=t?-1:1,r=o-.842,i=-this.len/2,c=this.deck(.06,p6(r,i+.02));e.foot[t].set(n*.074,c+.098+u*q(s*2+t*u6)+.012*q(a*1.7+t*2),r),e.footQ[t].copy(Y(n*.12,2.86+u*2*q(s*2+t*u6-.7),0)),e.knee[t].set(n*.25,-1,.1),e.k[_b+t]=0}let d=this.at(e,J.neck).z,f=.02+.05*n,p=p6(this.hw+.115,.35),m=[[0,.235,.06,d+.47],[.1,p6(.27,this.halfAt(d+.42)+.085),-.12,d+.45],[.26,p,-.36,d+.21],[.43,p+.01,-.34,d-.12],[.57,p+.055,-.05,d-.33],[.68,p+.13,.15+f,d-.24],[.84,p+.1,.2+f,d+.14]],h=[[0,0,-.35,1],[.1,0,-.75,.75],[.26,-.12,-1,.05],[.43,-.05,-1,-.15],[.57,.1,-.75,-.65],[.68,.25,-.95,-.1],[.84,.05,-.55,.85]],g=[[0,.15,1,.3],[.1,.2,.75,.7],[.26,.35,.1,1],[.43,.45,-.1,.95],[.57,.7,-.4,.7],[.68,.95,.15,.1],[.84,.45,.9,.25]],_=[[0,.75,.55,-.3],[.1,.9,.5,0],[.26,1,.35,.05],[.43,1,.45,-.1],[.57,.75,.9,-.3],[.68,.7,1,-.1],[.84,.8,.85,-.15]];for(let n=0;n<2;n++){let r=n?-1:1,i=t+n*.5,a=e=>(e.x*=r,e);e.hand[n].copy(a(ub(m,i))),e.handQ[n].copy(lb(n,a(ub(h,i)),a(ub(g,i)))),e.elb[n].copy(a(ub(_,i))),e.k[hb+n]=s6(.12,.3,v6(.55,.95,_6(i))),e.k[gb+n]=-.25,e.shrug[n].set(0,0,0);let o=v6(-.25,.25,_6(i+.5)-.5);e.shrug[n].y=.045*o}this.tilt(e,K(0,.006*q(s*2),0),Y(-.02*q(s)*r,.014*q(s*2+.5)*r,.045*q(s+.4)*r+i.lean*.22)),r<1&&this.b}press(e,t,n,r){let i=this.proneZ();this.prone(e,0,0,0),e.boardQ.identity(),e.board.set(0,0,0),e.pel.y=this.deck(0,i)+.155,e.chQ.copy(Y(0,1.07-t*.52,0)),e.headQ.copy(Y(this.s.look*.6,.05-t*.1,0));let a=i+n;for(let t=0;t<2;t++){let n=t?-1:1,i=r?this.halfAt(a+.06)*.94:m6(this.halfAt(a+.08)*.8,.205);this.plantHand(e,t,n*i,a,r)}}plantHand(e,t,n,r,i){let a=t?-1:1,o=this.deck(i?n*.8:n,r+.06);i?(e.hand[t].set(n-a*.055,o+.062,r-.035),e.handQ[t].copy(lb(t,K(a*.72,-.42,.6),K(a*.42,.95,.05))),e.k[hb+t]=.62,e.k[gb+t]=.1):(e.hand[t].set(n,o+.054,r),e.handQ[t].copy(lb(t,K(a*.1,-.18,1),K(0,1,.16))),e.k[hb+t]=.03,e.k[gb+t]=0),e.elb[t].set(a*.55,.5,-1),e.k[yb+t]=1}keys(e,t,n){let r=0;for(;r<n.length-2&&t>n[r+1][0];)r++;let{a:i,b:a}=this,o=(e,t)=>{this.base(e),e.k[bb]=1,t(e)};o(i,n[r][1]),o(a,n[r+1][1]),e.mix(i,a,c6(n[r][0],n[r+1][0],t))}duck(e,t){let n=this.proneZ(),r=-this.len/2,i=p6(r+.34,n-.42),a=(e,t,a,o)=>s=>{this.press(s,0,.42,!0),s.pel.set(0,this.deck(0,n)+e,n+.02-o*.06),s.pelQ.copy(Y(0,u6/2-t,0)),s.chQ.copy(Y(0,a,0)),s.headQ.copy(Y(0,.35+.55*o,0)),s.foot[1].lerp(K(-.075,this.deck(.07,p6(r+.03,i-.36))+.1,i-.38),o),s.knee[1].set(-.2,-1,.75*o),s.foot[0].lerp(K(.1,.5,n-.72),o),s.footQ[0].slerp(Y(.1,2.5,0),o)};this.keys(e,t,[[0,e=>this.press(e,0,.3,!0)],[.2,a(.2,0,1,.1)],[.42,a(.4,-.42,1.55,1)],[.62,a(.26,.04,1.5,.3)],[.8,a(.18,.05,1.12,0)],[1,e=>this.press(e,0,.3,!1)]]);let o=db(t,[[0,0],[.2,.42],[.36,.5],[.52,.06],[.68,-.34],[.84,-.16],[1,0]]),s=db(t,[[0,0],[.18,-.14],[.42,-.36],[.6,-.34],[.8,-.1],[1,0]]);this.tilt(e,K(0,s,0),Y(0,o,0))}turtle(e,t){let n=c6(.2,.38,t)*(1-c6(.62,.8,t)),r=this.time,i=u6*(c6(.08,.36,t)+c6(.64,.94,t));this.press(e,0,.36,!0),this.proneZ(),e.pel.y+=.21*n,e.pel.z-=.05*n,e.pelQ.copy(Y(0,u6/2-.05+.18*n,0)),e.chQ.copy(Y(0,1.07+.42*n,0)),e.headQ.copy(Y(0,.1+.85*c6(.05,.25,t)*(1-c6(.75,.95,t)),0));for(let t=0;t<2;t++){let i=t?-1:1;e.foot[t].x=i*s6(.074,.15,n),e.foot[t].y+=n*(.36+.05*q(r*3+t*2)),e.foot[t].z+=n*.12,e.elb[t].set(i,.25,-.5-.3*n),e.footQ[t].slerp(Y(i*.1,2.5,0),n)}e.pel.x+=.07*(v6(0,.26,t)+v6(.6,.84,t)),this.tilt(e,K(0,-.05*q(i/2)-.03*n*q(r*2.2),0),Y(0,.03*n*q(r*1.7),-i))}stance(){let e=this.shape.id,t=-this.len/2+{short:.33,fish:.36,fun:.52,long:.74}[e];return{back:t,front:t+{short:.71,fish:.7,fun:.69,long:.66}[e]}}ride(e,t){let n=this.s,r=this.time,{back:i,front:a}=this.stance(),o=n.lean,s=d6(o),c=o6(s6(n.crouch,p6(.82,n.crouch),t)+s*.18*(1-t)),l=n.turn,u=p6(0,l),d=p6(0,-l),f=fb(r*1.7,1)*.5+fb(r*2.9,6)*.3,p=t*c6(.05,.3,-o),m=t-p;this.stick(e,1,0,i,-1.48),this.stick(e,0,0,a,-1.02);let h=s6(i,a,.47+.17*n.weight+.02*f),g=s6(.8,.4,c**1.35)-.05*n.crouchV*.05;e.pel.set(.05+.115*c,g+this.deck(0,h),h-.02);let _=s6(.24,.66,c);e.pelQ.copy(Y(-.86-.3*n.turnHips*(n.turnHips>0?.6:1.1),_*.72,0)),e.chQ.copy(Y(-.5-.62*u+.95*d+.2*p,_+.16*u+.05*d,.05-.1*n.weight+.05*f*.3)),e.headQ.copy(Y(n.look-n.turnHead*.78-.08,.1+.12*s+.1*t,0)),e.knee[0].set(-.86,.05,.42),e.knee[1].set(-.72,0,.8);let v=o6(n.tr*.78,-.62,.62),y=o6(n.tp*.6,-.5,.5),b=o6(o*.62-v,-.85,.85),x=o*.5,S=(e,t)=>e.premultiply(Y(0,y*.8*m6(1,t),b*t));e.pel.z-=h,e.pel.applyQuaternion(Y(0,y,b*.9)),e.pel.z+=h,S(e.pelQ,.95),S(e.chQ,.72+.1*u),S(e.headQ,.3);let C=Y(0,0,x);e.boardQ.copy(C);for(let t=0;t<2;t++)e.foot[t].applyQuaternion(C),e.footQ[t].premultiply(C),e.knee[t].applyQuaternion(Y(0,0,b*.7));let w=Math.atan2(2*(e.chQ.w*e.chQ.y+e.chQ.x*e.chQ.z),1-2*(e.chQ.x**2+e.chQ.y**2)),T=this.at(e,2),E=o6(n.leanV*.05,-.16,.16),D=(e,t,n)=>K(e,t,n).applyQuaternion(Y(w,0,b*.35)).add(T),O=D(.48-.02*c,-.13+.03*f-.012*n.crouchV+.05*c,.2+.05*c),ee=D(-.445,-.12-.035*f+.1*c,.07);O.add(K(-.16*u+.1*d-E,-.27*u+.12*d,.02)),ee.add(K(.12*u-.24*d-E,.26*u+.06*d,-.1*u+.2*d)),t>0&&(O.lerp(D(.5,-.02,.3),t),ee.lerp(K(-.66,.62,i-.12),m*.95).lerp(K(.66,.66,i-.02),p*.95)),e.hand[0].copy(O),e.hand[1].copy(ee),e.elb[0].set(.15,-.9,-.55),e.elb[1].set(.2,-.85,-.45),e.elb[0].applyQuaternion(Y(w)),e.elb[1].applyQuaternion(Y(w)),e.elb[1].y+=.5*m+1.15*u,e.elb[1].z-=.5*u,this.follow(e,0,K(-.1,1,-.1),.2-.3*u),this.follow(e,1,K(.2,1,0),.22-.1*u),e.k[hb]=.22,e.k[1]=.26,e.k[gb]=e.k[3]=-.2,t>0&&(e.k[1]=s6(.26,.05,t)),e.k[xb]=1.6}popup(e,t){let{back:n,front:r}=this.stance(),i=this.proneZ(),a={...this.s},o=this.s,s=(e,t)=>{o.crouch=p6(t,o.crouch),this.ride(e,0),Object.assign(o,a)},c=e=>t=>this.press(t,e,.3,!1);this.keys(e,t,[[0,c(0)],[.22,c(.95)],[.36,e=>{this.press(e,.45,.3,!1),e.pel.set(.01,.46,i),e.pelQ.copy(Y(-.1,1.3,0)),e.chQ.copy(Y(-.04,.98,0));for(let t=0;t<2;t++)e.foot[t].set(t?-.08:.09,.2+(t?0:.05),i-.6),e.footQ[t].copy(Y(t?-.1:.1,1.5,0)),e.k[_b+t]=.6,e.knee[t].set(t?-.2:.2,-.6,1)}],[.5,e=>{this.press(e,0,.3,!1),e.pel.set(.03,.43,i+.05),e.pelQ.copy(Y(-.3,1.25,0)),e.chQ.copy(Y(-.1,1,0)),e.headQ.copy(Y(o.look*.5,0,0)),this.stick(e,1,0,n-.02,-1,.03),this.stick(e,0,.03,s6(n,r,.35),-.6,.17),e.k[vb]=.2,e.k[7]=.5,e.knee[0].set(-.25,.3,1),e.knee[1].set(-.6,.35,1)}],[.64,e=>{s(e,.92);let t=e.hand.map(e=>e.clone());e.chQ.copy(Y(-.42,.85,0)),this.plantHand(e,0,.13,s6(n,r,.95)+.06,!1),e.hand[1].lerp(t[1],.5),e.hand[1].y-=.12,e.k[yb]=.3}],[1,e=>s(e,0)]]),e.boardQ.slerpQuaternions(new Cn,e.boardQ,c6(.6,1,t));let l=c6(.6,1,t);if(l<1){let n=Y(0,.05*v6(.1,.5,t)-.07*v6(.45,.85,t),0);this.tilt(e,K(),n),e.boardQ.multiply(Y(0,0,o.lean*.6*l))}}nose(e,t){let{back:n,front:r}=this.stance(),i=this.s,a=this.time,o=this.len/2,s=o-.13,c=o-.37,l=s-r,u=t*4,d=e=>c6(.06,.94,u-e),f=e=>v6(0,1,u-e),p=n+(r+l*.42-n)*d(0)+(c-r-l*.42)*d(2),m=r+l*.74*d(1)+l*.26*d(3),h=f(0)+f(2);this.stick(e,1,-.05*h-.02*c6(0,1,u),p,-1.5,.085*h),this.stick(e,0,.03*(f(1)+f(3)),m,s6(-1.02,-1.3,t),.075*(f(1)+f(3))),e.k[7]=1-.6*m6(1,h),e.k[vb]=1-.6*m6(1,f(1)+f(3));let g=s6(s6(p,m,.5),.35*p+.65*m,v6(0,1,u)*0+t*.4),_=c6(.85,1,t),v=fb(a*1.5,3),y=i.crouch*(1-_*.6),b=s6(.8,.5,y)+.012*_;e.pel.set(.02+.06*y-.03*_,b+this.deck(0,g),g+.02*_),e.pelQ.copy(Y(-1.05+.12*v*.3+.2*h,.1+.4*y-.18*_,0)),e.chQ.copy(Y(-.72+.18*h-.3*i.turn,.12+.4*y-.3*_,.02*v)),e.headQ.copy(Y(i.look-.1-.5*i.turnHead,.16-.12*_,0)),e.knee[0].set(-1,0,.3),e.knee[1].set(-1,0,.45);let x=i.lean,S=Y(0,0,x*.5),C=Y(0,0,x*.42);e.pel.applyQuaternion(S),e.pelQ.premultiply(S),e.chQ.premultiply(Y(0,0,x*.35)),e.headQ.premultiply(Y(0,0,x*.1)),e.boardQ.copy(C);for(let t=0;t<2;t++)e.foot[t].applyQuaternion(C),e.footQ[t].premultiply(C);let w=this.at(e,2),T=(e,t,n)=>K(e,t,n).applyQuaternion(Y(-.62)).add(w);e.hand[0].copy(T(.47-.05*_,-.1+.03*v-.09*_,.14-.26*_)),e.hand[1].copy(T(-.46+.04*_,-.06-.03*v-.06*_,.04-.24*_)),e.elb[0].set(.3,-1,.3),e.elb[1].set(.4,-1,-.3),this.follow(e,0,K(0,1,0),.12),this.follow(e,1,K(0,1,0),.12),e.k[hb]=e.k[1]=.14,e.k[gb]=e.k[3]=-.3,e.k[xb]=1.4}limp(e,t,n){for(let r=0;r<2;r++){let i=r?-1:1,a=e=>fb(t*1.35,e+r*5+this.seed);e.hand[r].copy(this.onChest(e,i*(.3+.24*n+.07*a(1)),1.28+.25*n*a(2)-.1,.25+.14*a(3))),e.elb[r].set(i*.8,-.4+.4*a(4),-.6),this.follow(e,r,K(i*.3,1,.2),.1*a(6)),e.k[hb+r]=.35}}legsAt(e,t,n,r,i,a){let o=t?-1:1;e.foot[t].copy(K(o*n,r,i).sub(T6[0]).applyQuaternion(e.pelQ).add(e.pel)),e.footQ[t].copy(e.pelQ).multiply(Y(o*.1,a,0)),e.knee[t].set(o*.3,.1,1).applyQuaternion(e.pelQ)}fall(e,t){let n=this.s.lean<-.15?-1:1,r=this.time,{a:i,b:a}=this,o=c6(0,.5,t);this.base(i),i.k[bb]=1,this.ride(i,0),this.base(a),a.k[bb]=1;let s=db(t,[[0,0],[.18,.14],[.55,1.15],[1,1.75]]),c=-n*db(t,[[0,0],[.2,.12],[.6,.72],[1,1.02]]),l=db(t,[[0,.72],[.22,.86],[.5,.66],[1,-.18]]),u=i.pel.z-.25*t;a.pel.set(c,l,u),a.pelQ.copy(Y(-.7-.5*t*n,-.25*o,0).premultiply(Y(0,0,s*n))),a.chQ.copy(a.pelQ).multiply(Y(.35*n*o,.35*q(t*5),-.2)),a.headQ.copy(a.chQ).multiply(Y(.1,-.25+.5*t,.15*n)),this.limp(a,r*3.2,1),a.hand[0].addScaledVector(K(0,.3,.05),v6(0,.8,t)+.3),a.hand[1].addScaledVector(K(0,.36,-.1),v6(.05,.9,t)+.3),this.legsAt(a,0,.2,.33+.14*q(t*6),.3-.1*t,.3),this.legsAt(a,1,.24,.24+.1*q(t*7+1),-.05+.1*t,.7),e.mix(i,a,c6(0,.32,t));let d=c6(.02,.9,t);e.board.set(n*.5*d,.26*v6(0,.9,t)-.04*d,.55*d+.1*t),e.boardQ.copy(i.boardQ).multiply(Y(.35*n*d,-.45*v6(0,1,t),n*1.1*d)),e.k[vb]=e.k[7]=1-c6(0,.12,t),e.k[xb]=1.4}tumble(e,t){let n=e=>fb(t*.9,e+this.seed),r=.5+.5*fb(t*.55,7+this.seed),i=1-.35*this.s.effort;e.pel.set(.05*n(1),.1+.05*n(2),-.05),e.pelQ.copy(Y(.35*n(3),.3+.35*n(4),.4*n(5))),e.chQ.copy(e.pelQ).multiply(Y(.25*n(6),.62*i+.2*n(7),.18*n(8))),e.headQ.copy(e.chQ).multiply(Y(.3*n(9),.35+.15*n(10),.2*n(11))),this.limp(e,t*.75,.25+.6*r),this.legsAt(e,0,.17,.42+.12*n(12),.36-.16*r+.1*n(13),.75),this.legsAt(e,1,.2,.36+.14*n(14),.16-.25*r+.12*n(15),.95),e.board.set(.5+.25*n(16),1.35+.15*n(17),-1+.2*n(18)),e.boardQ.copy(Y(.6+.6*n(19),-.9+.35*n(20),.9*n(21))),e.k[xb]=2.4}swim(e,t){let n=_6(t*(.62+.3*this.s.effort)),r=n<.45?c6(0,.45,n):1-c6(.5,1,n),i=n<.3?1-c6(.02,.3,n):c6(.45,1,n),a=v6(.05,.75,n);e.pel.set(0,-.05+.07*a,0),e.pelQ.copy(Y(0,.14+.1*i,0)),e.chQ.copy(Y(this.s.look*.2,.05-.12*r,0)),e.headQ.copy(Y(this.s.look*.7,-.62+.18*r,0));let o=[[0,.11,1.9,.13],[.16,.42,1.73,.12],[.32,.57,1.36,.1],[.46,.37,.98,.1],[.66,.2,1.17,.27],[.84,.12,1.52,.27]],s=[[0,.1,1,.1],[.16,.65,.8,.1],[.32,1,-.1,.15],[.46,.5,-1,.1],[.66,-.2,.75,.6],[.84,0,1,.25]],c=[[0,.7,-.05,-.7],[.16,.1,.35,-.6],[.32,0,1,0],[.46,.9,.4,.1],[.66,.6,.1,.4],[.84,.75,0,-.5]];for(let t=0;t<2;t++){let r=t?-1:1,a=e=>(e.x*=r,e),l=a(ub(o,n));e.hand[t].copy(this.onChest(e,l.x,l.y,l.z)),e.handQ[t].copy(lb(t,a(ub(s,n)),a(ub(c,n)))),e.elb[t].set(r,-.35,-.35),e.k[hb+t]=.12,e.k[gb+t]=-.1,this.legsAt(e,t,s6(.1,.27,q(u6*i)*.6+i*.5),s6(.075,.42,i),s6(-.05,.06,i),s6(1.15,.25,i)),e.knee[t].set(r*(.25+.7*i),.1,1)}let l=this.time;e.board.set(.35+.1*fb(l,1),1.75+.08*fb(l,2),-.75),e.boardQ.copy(Y(.4+.2*fb(l*.7,3),-.5+.1*fb(l*.8,4),.25*fb(l,5))),e.k[xb]=2.2}float(e,t){let n=this.s.effort,r=this.time,i=q(r*(1.7+2.4*n)),a=1+1.6*n,o=q(r*1.15),s=-(this.hw+.235);e.pel.set(s-.07,-.44+.012*o,-.08),e.pelQ.copy(Y(1.15,.12,-.05)),e.chQ.copy(Y(1.02+.03*o,.42-.03*i*a,0)),e.headQ.copy(Y(.72+this.s.look*.8+.12*fb(r*.4,2),.12-.05*i*a+.16*n,.06));let c=(t,n,r,i)=>{e.hand[t].set(n,this.deck(n,r)+.052,r),e.handQ[t].copy(lb(t,i,K(-.05,1,.02))),e.elb[t].set(-.8,.35,t?-.6:.6),e.k[yb+t]=1,e.k[hb+t]=.1};c(0,.03,.27,K(.85,-.16,-.35)),c(1,0,-.11,K(.9,-.16,.3));for(let n=0;n<2;n++){let r=t*2.6+n*u6,i=n?-1:1;e.foot[n].set(s-.16+.16*q(r),-1.17+.05*l6(r),-.08-i*.12),e.footQ[n].copy(Y(1.15,.75+.2*q(r-.8),0)),e.knee[n].set(.9,.1,.4-n*.5)}e.shrug[0].y=e.shrug[1].y=.035+.006*i*a,e.board.set(0,0,0);let l=Y(.02*fb(r,1),.02*o,.075+.012*o);e.move(K(0,.012*o,0),l)}collapse(e,t){let n=this.time,{a:r,b:i}=this,a=c6(.7,1,t)*(p6(0,q(n*2.1))**6+p6(0,q(n*2.1-.75))**8*.6),o=q(n*3.1);c6(.55,.9,t),this.base(r),this.stand(r),this.base(i),((e,t)=>{e.pel.set(0,s6(.5,.47,t)-.012*a,s6(-.03,-.1,t)),e.pelQ.copy(Y(.03,s6(.1,1.22,t)+.05*a,0)),e.chQ.copy(Y(0,s6(.25,1.36,t)+.2*a+.025*o,.02)),e.headQ.copy(Y(.08,s6(.45,1.5,t)+.24*a+.03*o,.04));for(let t=0;t<2;t++){let n=t?-1:1;e.foot[t].set(n*.145,.06,-.45-t*.03),e.footQ[t].copy(Y(-n*.12,2.75,0)),e.knee[t].set(n*.2,-.9,.7),e.k[vb+t]=0}})(i,c6(.42,.78,t));let s=c6(.36,.7,t);for(let e=0;e<2;e++){let t=e?-1:1,n=K(t*.235,.05,.42+e*.05),r=this.onChest(i,t*.32,.98,.25);i.hand[e].lerpVectors(r,n,s),i.handQ[e].slerpQuaternions(lb(e,K(t*.1,-1,.3),K(t*.7,.2,.4)),lb(e,K(t*.14,-.17,1),K(0,1,.17)),s),i.elb[e].set(t*.5,.2,-1),i.k[yb+e]=s,i.k[hb+e]=s6(.35,.05,s)}e.mix(r,i,c6(.02,.44,t)),e.pel.y=s6(r.pel.y,i.pel.y,c6(0,.32,t));for(let n=0;n<2;n++){let a=c6(.04+n*.05,.36+n*.05,t);e.foot[n].lerpVectors(r.foot[n],i.foot[n],a),e.footQ[n].slerpQuaternions(r.footQ[n],i.footQ[n],a),e.foot[n].y+=.1*q(u6*a),e.k[_b+n]=1.1*q(u6*a)}let c=c6(0,.34,t),l=this.th-this.deck(0,0)+.03;e.board.lerpVectors(r.board,K(.62+this.hw*.5,l,.12),c),e.board.y=s6(r.board.y,l,o6(t/.34)**2),e.board.x+=.16*v6(0,.3,t),e.boardQ.slerpQuaternions(r.boardQ,Y(.12,0,u6*.995),c6(.08,.36,t)),e.k[xb]=.5}act(e,t,n,r){this.sit(e,1);let i=c6(0,.16,t)*(1-c6(.78,1,t)),a=o6(this.s.look,-1.5,1.5)*.62*i;return e.pelQ.premultiply(Y(a*.25,0,0)),e.chQ.copy(Y(a+n,.17+r,0)),{on:i,y:a}}arm(e,t,n,r,i,a,o,s,c){let l=this.onChest(e,n,r,i),u=t?-1:1;e.hand[t].lerp(l,a),e.elb[t].lerp(K(u*.8,-.6,-.5),a),e.k[hb+t]=s6(e.k[hb+t],o,a),e.k[yb+t]*=1-c6(0,.3,a);let d=e.handQ[t].clone();s&&c?e.handQ[t].copy(lb(t,s,c).premultiply(e.chQ)):this.follow(e,t,K(u*.3,1,.2).applyQuaternion(e.chQ),0),e.handQ[t].slerpQuaternions(d,e.handQ[t].clone(),a)}shout(e,t){let n=q(t*g6*2.5)*c6(.12,.25,t)*(1-c6(.7,.9,t)),{on:r}=this.act(e,t,0,0),i=r;e.chQ.multiply(Y(.12*i,.12*i+.05*n,0)),e.headQ.multiply(Y(0,-.08*i+.09*n,.05*n)),e.pel.z+=.02*i,this.arm(e,1,-.36,1.68+.09*n,.3+.1*n,i,.7,K(.1,1,.35),K(-.3,-.1,-.9)),this.arm(e,0,.5,1.28,.28+.03*n,i*.9,.08,K(.75,.1,.65),K(-.1,-.85,.5))}splash(e,t){let{on:n}=this.act(e,t,db(t,[[0,0],[.22,-.55],[.48,.42],[.72,.25],[1,0]]),.12),r=db(t,[[0,0],[.24,0],[.46,1],[1,1]]);e.chQ.premultiply(Y(0,0,.16*n*(1-r)));let i=K(-s6(this.hw+.26,.2,r),db(r,[[0,-.1],[.35,-.13],[.7,.16],[1,.52]]),s6(-.32,.56,r));e.hand[1].lerp(i,n),e.elb[1].lerp(K(-.8,.5,-.5),n),e.k[9]*=1-n,e.handQ[1].slerp(lb(1,K(-.25,s6(-.9,.6,r),s6(.1,.8,r)),K(-.3,.1-.6*r,-1)),n),e.k[1]=.2,this.arm(e,0,.42,1.14,.2,n*.6,.2)}shove(e,t){let n=db(t,[[0,0],[.26,-.35],[.44,1],[.58,.92],[.8,.2],[1,0]]),{on:r}=this.act(e,t,0,.26*n);e.pel.z+=.05*n,e.headQ.multiply(Y(0,.1*n,0));let i=s6(.19,.55,o6(n));for(let t=0;t<2;t++){let a=t?-1:1;this.arm(e,t,a*s6(.21,.13,o6(n)),1.31,i-.03*m6(0,n),r,.05,K(a*.18,1,.3),K(0,.3,-1)),e.elb[t].lerp(K(a,-.6,-.4),r)}}punch(e,t){let n=db(t,[[0,0],[.28,-1],[.45,1],[.56,.95],[.82,.15],[1,0]]),{on:r}=this.act(e,t,.62*n,.1+.12*p6(0,n));e.pelQ.multiply(Y(.12*n,0,0)),e.headQ.multiply(Y(-.1*n,.05,0));let i=o6(n),a=o6(-n);this.arm(e,1,s6(-.29,-.37,i)-.05*a,s6(1.33,1.5,i),s6(.2,.5,i)-.24*a,r,1,K(-.55*i,.1*i,1),K(-.35-.2*a,1,0)),e.elb[1].lerp(K(-1,.05-.4*a,-.4),r),this.arm(e,0,.17,1.42,.27-.08*i,r,.95,K(-.1,.9,.3),K(.3,.2,-.9)),e.k[gb]=e.k[3]=.5*r}hit(e,t){let{a:n,b:r}=this,i=this.time;this.base(n),n.k[bb]=1,this.sit(n,1),this.base(r),r.k[bb]=1;let a=db(t,[[0,0],[.1,1],[.3,.7],[1,.4]]);n.headQ.premultiply(Y(-.9*a,0,0)).multiply(Y(0,-.35*a,.3*a));let o=c6(.03,.3,t);n.chQ.premultiply(Y(-.5*o,0,0)).multiply(Y(0,-.3*o,0)),this.arm(n,0,.5,1.42,.25,o,.15),this.arm(n,1,-.5,1.2,-.1,o,.15);let s=db(t,[[.12,0],[.45,.75],[.75,1.55],[1,1.75]]),c=-(this.hw+.12),l=n.pel.z;r.pel.set(db(t,[[.1,0],[.5,c*.6],[1,c-.28]]),db(t,[[.1,.17],[.42,.21],[.7,.02],[1,-.36]]),l),r.pelQ.copy(Y(-.3*o,-.35,0).premultiply(Y(0,0,s))),r.chQ.copy(r.pelQ).multiply(Y(-.3,.3,.15)),r.headQ.copy(r.chQ).multiply(Y(-.35,-.1,.2)),this.limp(r,i*2.6,.9),r.hand[0].y+=.22*v6(.2,.9,t),this.legsAt(r,0,.24,.55+.1*q(t*8),.42,.4),this.legsAt(r,1,.22,.46,.34+.1*q(t*7),.5),e.mix(n,r,c6(.16,.46,t)),e.foot[0].y+=.55*v6(.12,.6,t);let u=.5*v6(.16,.8,t);e.board.copy(n.board).add(K(.16*c6(.3,1,t),.02*u,0)),e.boardQ.copy(n.boardQ).slerp(new Cn,c6(.3,.9,t)).premultiply(Y(0,0,u))}};function r8(e,t,n){rb.copy(t).invert().premultiply(e),rb.w<0&&rb.set(-rb.x,-rb.y,-rb.z,-rb.w);let r=h6(p6(0,1-rb.w*rb.w)),i=2*Math.acos(m6(1,rb.w));return r<1e-6?n.set(0,0,0):n.set(rb.x,rb.y,rb.z).multiplyScalar(i/r)}var i8={top:0xff4a0a,topTrim:0xffa01e,shorts:725072,skin:0xc9793f,hair:3808274,hat:2051312,sleeves:`long`,build:.25,seed:7},a8=(e,t=0,n=1)=>e<t?t:e>n?n:e,X=(e,t,n)=>{let r=a8((n-e)/(t-e));return r*r*(3-2*r)},o8=(e,t,n)=>e+(t-e)*n,s8=(e,t,n)=>{let r=n-Math.abs(e-t);return r>0?Math.min(e,t)-r*r/(4*n):Math.min(e,t)},c8=(e,t,n)=>-s8(-e,-t,n),l8=(e,t,n,r,i,a)=>{let o=e/r,s=t/i,c=n/a,l=Math.sqrt(o*o+s*s+c*c),u=o/r,d=s/i,f=c/a;return l<1e-5?-Math.min(r,i,a):l*(l-1)/Math.sqrt(u*u+d*d+f*f)},u8=(e,t,n,r,i,a,o,s,c,l,u)=>{let d=o-r,f=s-i,p=c-a,m=e-r,h=t-i,g=n-a,_=a8((m*d+h*f+g*p)/(d*d+f*f+p*p)),v=m-d*_,y=h-f*_,b=g-p*_;return Math.sqrt(v*v+y*y+b*b)-(l+(u-l)*_)};function d8(e){let t=e[0][0],n=e[e.length-1][0],r=new Float32Array(162);for(let i=0;i<=161;i++){let a=t+(n-t)*i/160,o=0;for(;o<e.length-2&&a>e[o+1][0];)o++;let s=t=>e[a8(t,0,e.length-1)],c=s(o),l=s(o+1),u=l[0]-c[0],d=a8((a-c[0])/u),f=o>0?(l[1]-s(o-1)[1])/(l[0]-s(o-1)[0])*u:l[1]-c[1],p=o<e.length-2?(s(o+2)[1]-c[1])/(s(o+2)[0]-c[0])*u:l[1]-c[1],m=d*d,h=m*d;r[i]=(2*h-3*m+1)*c[1]+(h-2*m+d)*f+(3*m-2*h)*l[1]+(h-m)*p}let i=160/(n-t);return e=>{let n=a8((e-t)*i,0,160),a=n|0;return r[a]+(r[a+1]-r[a])*(n-a)}}var f8=e=>{let t=e-Math.floor(e),n=4*t*(1-t);return Math.sqrt(n)*.75+n*.25},p8=()=>({pos:[],nor:[],col:[],uv:[],si:[],sw:[],idx:[]}),m8=new Float32Array,h8=new Int32Array;function g8(e,t){let{f:n,h:r}=t,i=(e,n,i)=>e+(t.clip===n*i?0:i*r*2),a=t.lo.map((e,t)=>i(e,t+1,-1)),o=t.hi.map((e,t)=>i(e,t+1,1)),s=Math.ceil((o[0]-a[0])/r)+1,c=Math.ceil((o[1]-a[1])/r)+1,l=Math.ceil((o[2]-a[2])/r)+1,u=s*c*l,d=s,f=s*c;m8.length<u&&(m8=new Float32Array(u),h8=new Int32Array(u)),m8.fill(9,0,u),h8.fill(-1,0,u);let p=4*r*.87+r+(t.slack??.012),m=[];for(let e=0;e<l-1;e+=4)for(let t=0;t<c-1;t+=4)for(let i=0;i<s-1;i+=4){let o=a[0]+(i+2)*r,u=a[1]+(t+2)*r,h=a[2]+(e+2)*r;if(Math.abs(n(o,u,h))>p)continue;m.push(i,t,e);let g=Math.min(s-1,i+4),_=Math.min(c-1,t+4),v=Math.min(l-1,e+4);for(let o=e;o<=v;o++)for(let e=t;e<=_;e++)for(let t=i;t<=g;t++){let i=t+e*d+o*f;m8[i]===9&&(m8[i]=n(a[0]+t*r,a[1]+e*r,a[2]+o*r))}}let h=[0,1,d,d+1,f,f+1,f+d,f+d+1],g=new Float64Array(8),_=[],v=[],y=e.pos.length/3,b=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],x=r*.35,S=new Float32Array(35),C=[0,0,0],w=[0,0,0];for(let i=0;i<m.length;i+=3){let o=m[i],u=m[i+1],p=m[i+2];for(let i=p;i<Math.min(l-1,p+4);i++)for(let l=u;l<Math.min(c-1,u+4);l++)for(let c=o;c<Math.min(s-1,o+4);c++){let o=c+l*d+i*f,s=0;for(let e=0;e<8;e++)g[e]=m8[o+h[e]],g[e]<0&&(s|=1<<e);if(s===0||s===255)continue;let u=0,p=0,m=0,y=0;for(let e=0;e<24;e+=2){let t=b[e],n=b[e+1];if(g[t]<0==g[n]<0)continue;let r=g[t]/(g[t]-g[n]);u+=(t&1)+((n&1)-(t&1))*r,p+=(t>>1&1)+((n>>1&1)-(t>>1&1))*r,m+=(t>>2)+((n>>2)-(t>>2))*r,y++}let T=a[0]+(c+u/y)*r,E=a[1]+(l+p/y)*r,D=a[2]+(i+m/y)*r,O=0,ee=0,k=0;for(let e=0;e<2;e++){let t=n(T+x,E-x,D-x),i=n(T-x,E-x,D+x),a=n(T-x,E+x,D-x),o=n(T+x,E+x,D+x);O=t-i-a+o,ee=-t-i+a+o,k=-t+i-a+o;let s=Math.sqrt(O*O+ee*ee+k*k)||1;if(O/=s,ee/=s,k/=s,e===0){let e=a8((t+i+a+o)/4/Math.max(.6,s/(4*x)),-r*.6,r*.6);T-=O*e,E-=ee*e,D-=k*e}}h8[o]=_.length/3,_.push(T,E,D),v.push(t.cover&&t.cover(T,E,D)<-.012?1:0);let te=t.ao??.05,ne=a8(.5+.55*(n(T+O*te,E+ee*te,D+k*te)/te),0,1)*a8(.62+.4*(n(T+O*te*.35,E+ee*te*.35,D+k*te*.35)/(te*.35)),0,1);t.occl&&(ne*=t.occl(T,E,D)),C[0]=C[1]=C[2]=0,t.data?.(T,E,D,C),S.fill(0),t.weigh(T,E,D,S),w[0]=T,w[1]=E,w[2]=D,t.map?.(w,!1),e.pos.push(w[0],w[1],w[2]),w[0]=O,w[1]=ee,w[2]=k,t.map?.(w,!0),e.nor.push(w[0],w[1],w[2]),e.col.push(ne,C[1],C[2],1),e.uv.push(t.region,C[0]);let re=0,ie=e.si.length;for(let t=0;t<4;t++){let t=0,n=0;for(let e=0;e<35;e++)S[e]>n&&(n=S[e],t=e);S[t]=0,re+=n,e.si.push(t),e.sw.push(n)}for(let t=0;t<4;t++)e.sw[ie+t]/=re||1}}let T=(t,n,r,i,a)=>{let o=h8[t],s=h8[n],c=h8[r],l=h8[i];if(o<0||s<0||c<0||l<0)return;let u=(e,t)=>(_[e*3]-_[t*3])**2+(_[e*3+1]-_[t*3+1])**2+(_[e*3+2]-_[t*3+2])**2,d=u(o,c)<=u(s,l)?[o,s,c,o,c,l]:[o,s,l,s,c,l];for(let t=0;t<6;t+=3)v[d[t]]&&v[d[t+1]]&&v[d[t+2]]||(a?e.idx.push(y+d[t],y+d[t+2],y+d[t+1]):e.idx.push(y+d[t],y+d[t+1],y+d[t+2]))};for(let e=0;e<m.length;e+=3)for(let t=Math.max(1,m[e+2]);t<Math.min(l-1,m[e+2]+4);t++)for(let n=Math.max(1,m[e+1]);n<Math.min(c-1,m[e+1]+4);n++)for(let r=Math.max(1,m[e]);r<Math.min(s-1,m[e]+4);r++){let e=r+n*d+t*f;if(h8[e]<0)continue;let i=m8[e]<0;i!==m8[e+1]<0&&T(e,e-d,e-d-f,e-f,!i),i!==m8[e+d]<0&&T(e,e-f,e-f-1,e-1,!i),i!==m8[e+f]<0&&T(e,e-1,e-1-d,e-d,!i)}if(t.mirror){let t=e.pos.length/3-y,n=e.idx.length,r=_8(e,y);for(let n=0;n<t;n++){let t=y+n;e.pos.push(-e.pos[t*3],e.pos[t*3+1],e.pos[t*3+2]),e.nor.push(-e.nor[t*3],e.nor[t*3+1],e.nor[t*3+2]);for(let n=0;n<4;n++){e.col.push(e.col[t*4+n]);let r=e.si[t*4+n];e.si.push(r>=J.L?r+15:r),e.sw.push(e.sw[t*4+n])}e.uv.push(e.uv[t*2],e.uv[t*2+1])}for(let i=r;i<n;i+=3)e.idx.push(e.idx[i]+t,e.idx[i+2]+t,e.idx[i+1]+t)}}var _8=(e,t)=>{let n=e.idx.length;for(;n>0&&e.idx[n-1]>=t;)n--;return n};function v8(e){let t=new es;return t.setAttribute(`position`,new I(new Float32Array(e.pos),3)),t.setAttribute(`normal`,new I(new Float32Array(e.nor),3)),t.setAttribute(`color`,new I(new Float32Array(e.col),4)),t.setAttribute(`uv`,new I(new Float32Array(e.uv),2)),t.setAttribute(`skinIndex`,new I(new Uint16Array(e.si),4)),t.setAttribute(`skinWeight`,new I(new Float32Array(e.sw),4)),t.setIndex(e.idx),t}var y8={skin:0,top:1,shorts:2,hair:3,hat:4},b8=Math.SQRT1_2,x8=(e,t)=>(e-y6.shoulder[0])*b8-(t-y6.shoulder[1])*b8,S8=y6.upper,C8=y6.upper+y6.fore;function w8(e,t,n,r){let i=X(-.075,.02,e),a=X(.02,.13,e),o=X(S8-.075,S8-.005,e),s=X(S8+.005,S8+.075,e),c=X(S8+.09,C8-.03,e),l=X(C8-.02,C8+.025,e);t[J.chest]+=r*(1-i),t[n+J.delt]+=r*i*(1-a),t[n+J.uarm]+=r*a*(1-o),t[n+J.elb]+=r*o*(1-s),t[n+J.farm]+=r*s*(1-c),t[n+J.ftw]+=r*c*(1-l),t[n+J.hand]+=r*l}function T8(e,t,n){let r=X(.93,1.05,e),i=X(1.09,1.24,e),a=X(1.43,1.5,e),o=X(1.515,1.58,e);t[J.pelvis]+=n*(1-r),t[J.spine]+=n*r*(1-i),t[J.chest]+=n*i*(1-a),t[J.neck]+=n*a*(1-o),t[J.head]+=n*o}function E8(e){let t=e.build,n=e.sleeves===`long`,r=e.sleeves===`none`,i=e.sleeves===`short`,a=1+t*.09,o=1+t*.12,s=i?-.016:0,c=i?.009:.026,l=d8([[.8,.165],[.88,.183],[.93,.203],[1,.214],[1.12,.222],[1.24,.236],[1.33,.238],[1.4,.21],[1.45,.156],[1.49,.112],[1.52,.092],[1.56,.088],[1.6,.088]]),u=d8([[.8,.14],[.86,.15],[.9,.16],[1,.166],[1.12,.17],[1.24,.178],[1.33,.175],[1.4,.156],[1.45,.126],[1.49,.1],[1.52,.092],[1.56,.09],[1.6,.09]]),d=d8([[.8,-.004],[1,-.006],[1.2,-.004],[1.35,-.018],[1.45,-.026],[1.6,-.014]]),f=d8([[.8,-1.5],[.88,0],[.938,1],[1.052,2],[1.17,3],[1.292,4],[1.415,5],[1.476,6],[1.56,7],[1.62,8]]),p=d8([[-.1,.09],[0,.092],[.12,.086],[S8,.081],[S8+.12,.077],[C8-.05,.068],[C8,.053],[C8+.1,.05]]),m=d8([[-.12,-1],[0,0],[.105,1],[.205,2],[.305,3],[.4,4],[.487,5],[.532,6],[.62,7]]),h=n?C8-.006:i?.2:.035,g=1+t*.08,_=[0,0],v=(e,t,n)=>{let r=n-d(t),i=l(t)*a+s,c=u(t)*o+s,f=e/i,p=r/c,m=f*f,h=p*p,g=Math.sqrt(Math.sqrt(m*m+h*h+1.35*m*h));return g<.05?-c:Math.sqrt(e*e+r*r)*(1-1/g)},y=(t,n,r)=>{let i=Math.abs(t),a=r-y6.shoulder[2],o=x8(i,n),c=(i-y6.shoulder[0])*b8+(n-y6.shoulder[1])*b8,l=v(i,n,r),u=o<-.02?(o+.02)*.9:0,d=Math.sqrt(c*c+a*a+u*u)-(p(o)*g+s),h=X(-.035,.05,l-d),y=Math.atan2(t,-r),b=.008*Math.cos(y)+.006*Math.sin(y*2+n*9+e.seed)+.0035*Math.sin(y*5+n*23);return _[0]=f(n+b*X(.9,1,n)*(1-X(1.4,1.48,n))),_[1]=m(o+.006*Math.sin(Math.atan2(c,a)*2+o*17+(t>0?1:3))),{dT:l,dA:d,wa:h,sa:o}};return{f:(e,t,n)=>{let{dT:i,dA:a,wa:o,sa:s}=y(e,t,n),l=f8(_[0]),u=o8(.75,f8(_[1]),X(-.06,.03,s)),d=s8(i-c*l+c*.6,a-c*.72*u+c*.46,r?.02:.045+.03*X(1.3,1.42,t));if(d=c8(d,.88-t,.018),d=c8(d,t-1.548+(n>0?n*.16:0),.016),t>1.46){let r=n+.012,i=Math.sqrt(e*e+r*r);d=c8(d,.066+(t-1.5)*.1-i-(1.49-t)*1.4*(t<1.49),.012)}return s>h-.05&&(d=c8(d,(s-h)*+(o>.02)-(o>.02?0:9),.014)),d},region:y8.top,h:.0252*(1+.05*Math.max(0,t)),ao:.05,slack:.03,lo:[n?-.7:-.5,.83,-.27],hi:[n?.7:.5,1.58,.25],data:(e,t,n,r)=>{let{wa:i}=y(e,t,n);r[0]=_[0],r[1]=_[1],r[2]=i},weigh:(e,t,n,r)=>{let{wa:i,sa:a}=y(e,t,n),o=e>0?J.L:J.R;T8(Math.min(t,1.53),r,1-i),i>0&&w8(a,r,o,i);let s=X(-.2,0,a)*(1-i)*X(1.12,1.3,t)*.45*X(.1,.2,Math.abs(e));s>0&&(r[J.chest]-=s*r[J.chest],r[o+J.delt]+=s);let c=.55*X(.985,.885,t)*X(-.01,.12,n),l=X(-.05,.05,e);c>0&&(r[J.pelvis]*=1-c,r[J.spine]*=1-c,r[J.L+J.hipH]+=c*l,r[J.R+J.hipH]+=c*(1-l))}}}function ex(e){let t=1+e.build*.08,n=e.seed,r=d8([[.6,.15],[.74,.19],[.82,.196],[.9,.186],[.96,.165],[1,.15]]),i=d8([[.6,.11],[.74,.146],[.82,.156],[.9,.138],[.96,.124],[1,.118]]),a=d8([[.4,.13],[.48,.128],[.6,.121],[.74,.113],[.88,.1],[1,.09]]),o=d8([[.4,.166],[.48,.162],[.6,.153],[.74,.142],[.88,.126],[1,.11]]),s=(e,n,r,i)=>{let s=a8((.9-n)/.42),c=o8(.1,.166,s),l=r+.004+.006*s,u=a(n)*t+i,d=o(n)*t+i,f=(e-c)/u,p=l/d,m=Math.sqrt(f*f+p*p);return m<.05?-u:Math.sqrt((e-c)**2+l*l)*(1-1/m)};return{f:(e,a,o)=>{let c=Math.abs(e),l=r(a)*t,u=i(a)*t,d=o+.012,f=Math.sqrt((c/l)**2+(d/u)**2),p=f<.05?-u:Math.sqrt(c*c+d*d)*(1-1/f);p=c8(p,.765-a,.07);let m=s(c,a,o,0),h=e>0?1:2.3,g=o8(.1,.166,a8((.9-a)/.42)),_=Math.atan2(c-g,o),v=X(.8,.5,a),y=s8(p,m,.03),b=Math.sin(_*3+h*2.1+n+Math.sin(a*13+h)*.9)*.6+Math.sin(_*5-h+a*8)*.4,x=Math.sin((a+.028*Math.sin(_*1.5+h)+.02*Math.sin(_*2+n))*62+h),S=Math.sin((a*.9+c*.75)*56+o*6+h)*X(.13,.03,c)*X(.62,.74,a)*(1-X(.84,.92,a)),C=X(-.09,.02,c-g);return y-=(b*(.002+.008*v)+x*.0055*X(.9,.7,a)*X(.52,.62,a))*(.25+.75*C)+S*.0035*(1-X(.76,.72,a)),y=c8(y,.448-a+.01*Math.cos(_),.022),y=c8(y,a-.97,.01)},region:y8.shorts,h:.0245*(1+.04*Math.max(0,e.build)),ao:.05,slack:.022,lo:[-.37,.41,-.25],hi:[.37,1,.23],occl:(e,t)=>1-.6*X(.855,.905,t),data:(e,t,n,r)=>{r[0]=t,r[1]=Math.atan2(Math.abs(e)-.12,n),r[2]=X(.64,.45,t)},weigh:(e,t,n,r)=>{let i=X(-.028,.028,e),a=.03*X(0,.12,n),o=X(.975+a,.89+a,t),s=X(.875+a,.755+a,t),c=.45*X(.57,.46,t);r[J.pelvis]+=1-o;for(let[e,t]of[[J.L,i],[J.R,1-i]])t>0&&(r[e+J.hipH]+=t*o*(1-s),r[e+J.thigh]+=t*o*s*(1-c),r[e+J.kneeH]+=t*o*s*c)}}}function tx(e){let[t,,n]=y6.ankle,r=1+e.build*.07,i=d8([[0,.05],[.07,.05],[.12,.049],[.18,.056],[.26,.073],[.33,.081],[.4,.075],[.46,.07],[.52,.072],[.66,.084]]),a=d8([[0,0],[.1,-.004],[.2,-.014],[.32,-.024],[.42,-.01],[.5,.002],[.66,0]]),o=(e,o,s)=>{let c=9;if(o>.03){let l=e-o8(t,y6.knee[0],a8((o-.085)/.4)),u=s-n-a(o),d=i(o)*r;if(c=Math.sqrt(l*l*1.06+u*u)-d,c=c8(c,.07-o,.04),c=c8(c,o-.62,.02),c=s8(c,l8(l,o-.475,s-.045,.042,.052,.034),.03),o>.3)return c}let l=e-t,u=l8(l,o-.046,s+.05,.043,.05,.057);return u=s8(u,u8(l,o,s,0,.112,-.006,0,.05,.05,.047,.036),.05),u=s8(u,u8(l,o,s,.002,.045,.02,0,.031,.105,.043,.031),.035),u=s8(u,l8(l+.004,o-.03,s-.095,.058,.03,.05),.025),u=s8(u,l8(l+.034,o-.0235,s-.163,.0215,.0215,.034),.012),u=s8(u,l8(l+.001,o-.0205,s-.166,.0145,.0175,.029),.009),u=s8(u,l8(l-.021,o-.019,s-.157,.0135,.0165,.027),.009),u=s8(u,l8(l-.039,o-.018,s-.144,.0125,.0155,.025),.009),u=s8(u,l8(l-.054,o-.017,s-.127,.012,.0148,.023),.009),u=s8(u,l8(Math.abs(l)-.04,o-.088,s+.004,.018,.02,.02),.02),c8(s8(c,u,.03),-o+.001,.008)},s=(e,t,n,r)=>{let i=J.L,a=X(.56,.49,t),o=X(.48,.405,t),s=X(.135,.075,t),c=X(.085,.135,n);r[i+J.thigh]+=1-a,r[i+J.kneeH]+=a*(1-o),r[i+J.shin]+=a*o*(1-s),r[i+J.foot]+=s*(1-c),r[i+J.toe]+=s*c},c=(e,t)=>1-.72*X(.4,.49,t);return[{f:o,weigh:s,occl:c,region:y8.skin,h:.0236,ao:.04,lo:[.02,.117,-.12],hi:[.22,.64,.1],mirror:!0,clip:-2,cover:(e,t)=>.5-t},{f:o,weigh:s,occl:c,region:y8.skin,h:.0142,ao:.04,lo:[t-.08,0,-.115],hi:[t+.08,.1405,.205],mirror:!0,clip:2}]}function nx(e){let[t,n,r]=y6.wrist,i=e.sleeves!==`long`,a=1+e.build*.05,o=1+e.build*.12,s=[[.088,.031,.158,.034,.0158],[.094,.0095,.172,.0105,.0162],[.09,-.0125,.164,-.0135,.0155],[.08,-.033,.14,-.0375,.0138]],c=d8([[-.06,.07],[.02,.076],[.1,.066],[.18,.06],[S8,.051],[S8+.07,.056],[C8-.08,.045],[C8,.037],[C8+.1,.036]]),l=(e,t,n)=>{let r=9,l=e+C8;if(i&&e<.03){let i=n-.006*Math.sin(a8(l/S8)*3.1);if(r=Math.sqrt(t*t+i*i)-c(l)*o,r=c8(r,-.05-l,.03),r=c8(r,e-.01,.02),e<-.13)return r}r=s8(r,l8(e-.052,t+.002,n,.062,.0275,.05),.03),r=s8(r,u8(e,t,n,-.07,0,0,.02,0,0,.041*a,.033),.03);let u=9;if(e>.04)for(let r of s)u=s8(u,s8(u8(e,t,n,r[0]-.02,.003,r[1],(r[0]+r[2])/2,.001,(r[1]+r[3])/2,r[4]+.001,r[4]),u8(e,t,n,(r[0]+r[2])/2,.001,(r[1]+r[3])/2,r[2],-.013,r[3],r[4],r[4]*.86),.01),.006);return r=s8(r,u,.014),s8(r,s8(u8(e,t,n,.022,-.006,.028,.062,-.012,.062,.021,.0175),u8(e,t,n,.062,-.012,.062,.097,-.017,.073,.0172,.0145),.01),.016)},u=(e,i)=>{let[a,o,s]=e,c=+!i;e[0]=a*b8+o*b8+t*c,e[1]=-a*b8+o*b8+n*c,e[2]=s+r*c},d=e=>i?1:.3+.7*X(-.012,.03,e),f=(e,t,n,r)=>{let i=J.L,a=X(.036,.052,n+(e-.04)*.25)*X(.01,.045,e)*(1-X(.095,.115,e)*X(.055,.045,n)),o=X(-.03,.012,e),s=X(.072,.098,e),c=X(.112,.138,e),l=o*(1-a);w8(Math.min(e,-.031)+C8,r,i,1-o),r[i+J.thumb]+=o*a,r[i+J.hand]+=l*(1-s),r[i+J.fin1]+=l*s*(1-c),r[i+J.fin2]+=l*s*c},p={f:l,map:u,occl:d,weigh:f,region:y8.skin,h:.0108,ao:.026,lo:[-.05,-.045,-.062],hi:[.19,.045,.1],mirror:!0,clip:-1};return i?[p,{f:l,map:u,occl:d,weigh:f,region:y8.skin,h:.021,ao:.026,lo:[-C8-.06,-.085,-.085],hi:[-.0288,.085,.085],mirror:!0,clip:1,cover:t=>t+C8-(e.sleeves===`short`?.165:0)}]:[p]}var rx=[0,1.672,.008];function ix(e){return{f:(t,n,r)=>{let i=Math.abs(t),a=n-rx[1],o=r-rx[2],s=l8(i,a-.012,o+.008,.1,.122,.116);s=s8(s,l8(i,a+.062,o-.03,.074,.066,.078),.05),s=s8(s,l8(i,a+.108,o-.075,.03,.022,.026),.035),s=s8(s,l8(i-.045,a+.036,o-.078,.034,.03,.028),.03),s=c8(s,-l8(i-.038,a+.002,o-.132,.026,.016,.022),.022),s=s8(s,u8(i,a,o,0,.006,.104,0,-.03,.128,.011,.0165),.018),s=s8(s,l8(i,a+.066,o-.104,.026,.011,.014),.012),s=s8(s,u8(t,n,r,0,1.4,-.03,0,1.58,-.012,.066+e.build*.006,.06),.03);let c=l8((i-.103)*.93+o*.36,a+.012,o*.93-(i-.103)*.36+.012,.0125,.034,.024);return c=c8(c,-l8(i-.118,a+.012,o-.004,.009,.02,.013),.006),s=s8(s,c,.008),c8(s,1.42-n,.01)},region:y8.skin,h:.0146,ao:.03,cover:(t,n,r)=>Math.min(n-1.475,e.hat?.03-(n-rx[1]-(r-rx[2])*.2):9),lo:[-.14,1.4,-.16],hi:[.14,1.83,.18],occl:(e,t)=>.3+.7*X(1.5,1.57,t),data:(e,t,n,r)=>{r[1]=1},weigh:(e,t,n,r)=>{let i=t+(n>0?n*.5:n*.1),a=X(1.46,1.51,i),o=X(1.52,1.585,i);r[J.chest]+=1-a,r[J.neck]+=a*(1-o),r[J.head]+=o}}}var ax=(e,t,n,r)=>{r[J.head]=1};function ox(){let e=.2;return{f:(t,n,r)=>{let i=n-rx[1],a=r-rx[2]+.006,o=i-a*e,s=l8(t,i-.034,a,.121,.122,.135);s=s8(s,l8(t,i-.15,a+.028,.042,.03,.045),.05),s=c8(s,0-o,.012);let c=Math.abs(l8(t,i-.022,a,.126,.13,.139))-.011;return s=s8(s,c8(c,Math.abs(o-.022)-.029,.016),.006)},region:y8.hat,h:.0185,ao:.03,lo:[-.155,1.6,-.185],hi:[.155,1.88,.175],weigh:ax,data:(t,n,r,i)=>{i[0]=n-rx[1]-(r-rx[2]+.006)*e,i[1]=Math.atan2(t,r-rx[2])}}}function sx(e){let t=[],n=e.seed*16807%0x7fffffff,r=()=>(n=n*48271%0x7fffffff)/0x7fffffff,i=(e,n,i,a,o,s)=>{let c=Math.cos(n),l=Math.sin(e)*c,u=Math.sin(n),d=Math.cos(e)*c,f=l*.098,p=u*.118+.014,m=d*.112-.006,h=f+l*s*.6,g=p+u*s*.6-o*i*.45,_=m+d*s*.6;t.push([f,p,m,h,g,_,h+l*s*.5+(r()-.5)*.02,g-o*i*.55+(1-o)*i*.3,_+d*s*.4+(r()-.5)*.02,a,a*.35])},a=e.hair;if(e.hat)for(let e=0;e<13;e++)i(Math.PI+(e-6)/6*1.75+(r()-.5)*.12,-.12-.12*r(),a===1?.13+.05*r():.062+.034*r(),.024+.008*r(),1,.016+.016*r());else if(a===0)for(let e=0;e<34;e++){let e=r()*6.283,t=.05+1.35*r()**.8;i(e,Math.cos(e)>.45?Math.max(t,.6):t,.06+.05*r(),.03+.01*r(),t>.8?.15:.7,.03+.03*r())}else if(a===1)for(let e=0;e<24;e++)i(Math.PI+(r()-.5)*4,.1+.8*r(),.17+.1*r(),.033,1,.02+.016*r());let o=!e.hat,s=a===2?.006:.014;return{f:(e,n,r)=>{let i=n-rx[1],c=r-rx[2],l=9;o&&(l=l8(e,i-.018,c+.012,.103+s,.125+s,.12+s),l=c8(l,.056+(c<.02?(c-.02)*1.3:(c-.02)*.1)-i,.012));for(let n of t){let t=Math.abs(e-n[3])+Math.abs(i-n[4])+Math.abs(c-n[5]);l=t>.3?Math.min(l,t*.57-.1):s8(l,s8(u8(e,i,c,n[0],n[1],n[2],n[3],n[4],n[5],n[9],n[9]*.9),u8(e,i,c,n[3],n[4],n[5],n[6],n[7],n[8],n[9]*.9,n[10]),.02),.013)}return a===3&&o&&(l=s8(l,l8(e,i-.1,c+.115,.05,.046,.046),.012)),l},region:y8.hair,h:e.hair===1&&!e.hat?.0215:.0185,ao:.03,lo:[-.2,1.36,-.25],hi:[.2,1.93,.2],weigh:(e,t,n,r)=>{let i=X(1.58,1.47,t)*.5;r[J.head]=1-i,r[J.neck]=i},data:(e,t,n,r)=>{r[0]=t,r[1]=Math.atan2(e,n-rx[2])}}}var cx=new Map;function lx(e){let t=Math.round(a8(e.build,-1,1)*2)/2||0,n=Math.abs(Math.round(e.seed))%4,r={sleeves:e.sleeves,build:t,hat:e.hat!==void 0,hair:n,seed:n+1},i=JSON.stringify(r),a=cx.get(i);if(a)return a;let o=performance.now(),s=p8(),c=p8();g8(s,E8(r)),g8(s,ex(r));for(let e of[...tx(r),...nx(r)])g8(s,e);g8(c,ix(r)),r.hat&&g8(c,ox()),g8(c,sx(r));let l={body:v8(s),head:v8(c),ms:performance.now()-o};return cx.set(i,l),l}var ux=`
  float id=floor(vUv2.x+.5),ao=clamp(vColor.r,0.,1.),bump=0.; vec3 q=vL; base=vec3(1.); float own=.0; vec3 deep;
  if(id<.5){
    base=uSkin; deep=uSkin*vec3(.55,.30,.34); gloss=.09;
    // Knees, knuckles, toes and nose are a touch redder.
    if(vColor.g>.9){
      vec2 e=vec2(abs(q.x)-.037,q.y-1.674); float front=smoothstep(.07,.1,q.z);
      base=mix(base,uSkin*vec3(1.12,.82,.78),front*.6*smoothstep(.045,.0,length(vec2(abs(q.x)-.05,q.y-1.632))));
      float white=smoothstep(.0205,.0185,length(e*vec2(1.,1.62)))*front; float iris=smoothstep(.0138,.0124,length(e-vec2(-.002,.0005)))*front;
      base=mix(base,vec3(.86,.88,.97)*smoothstep(-.016,.004,-e.y+.006),white); base=mix(base,vec3(.03,.03,.12),iris*white); base+=vec3(1.)*smoothstep(.0036,.0024,length(e-vec2(-.005,.0045)))*front*white;
      float lid=smoothstep(.0052,.0036,abs(e.y-.0125+e.x*e.x*20.))*smoothstep(.026,.021,abs(e.x))*front; base=mix(base,deep*.35,lid*.9);
      float brow=smoothstep(.0068,.005,abs(e.y-.0315+e.x*e.x*13.+e.x*.12))*smoothstep(.03,.022,abs(e.x))*front; base=mix(base,uHair,brow*.92);
      float mouth=smoothstep(.0034,.002,abs(q.y-1.6065-q.x*q.x*7.))*smoothstep(.029,.022,abs(q.x))*front; base=mix(base,deep*.5,mouth*.85);
    }
  } else if(id<1.5){
    // Body and sleeve seams are worked out separately and cross-fade at the shoulder.
    float arm=smoothstep(.3,.7,vColor.b); vec2 ph=vec2(vUv2.y,vColor.g),f=fract(ph),e2=min(f,1.-f); e2.y=mix(.5,e2.y,smoothstep(-.4,.2,ph.y));
    float e=mix(e2.x,e2.y,arm); deep=uTop*vec3(.60,.13,.26);
    float g=texture2D(uNoise,vec2((q.x+q.z*.6)*1.5,q.y*.9)).a-.5; bump+=g*.02;
    // A few soft puckers running out of each seam.
    float pk=texture2D(uNoise,vec2((q.x-q.z*.8)*2.3+q.y*.3,q.y*.5)).r-.5; bump+=pk*.007*exp(-e*6.);
    base=mix(uTop,uTop*vec3(1.04,1.6,1.15),smoothstep(.15,.5,e)*.6);
    base=mix(base,uTop*vec3(.84,.46,.5),exp(-e*7.5)*.7); base=mix(base,deep,exp(-e*e*330.)*.8);
    // Zip down the front and a small tab at the back of the collar.
    float zx=abs(q.x+.002),z=step(0.,q.z)*step(q.y,1.55)*(1.-arm); base=mix(base,deep*.5,z*smoothstep(.014,.011,zx)); base=mix(base,uTrim,z*smoothstep(.0085,.0065,zx));
    vec2 t=vec2(q.x,q.y-1.352); float tab=smoothstep(.003,.0,max(abs(t.x)-.030,abs(t.y)-.0105))*step(q.z,0.); base=mix(base,uTrim,tab);
    gloss=.08*ao; own=1.;
  } else if(id<2.5){
    deep=uShorts*vec3(.35,.3,.5); base=uShorts;
    float cx=mix(.1,.166,clamp((.9-q.y)/.42,0.,1.)),th=atan(abs(q.x)-cx,q.z),y=q.y; float g=texture2D(uNoise,vec2((q.x+q.z*.7)*.9,y*.7)).r-.5; bump+=g*.012;
    // Side panel, hem band and its stitching.
    float w=abs(th-1.5)*.13; float panel=smoothstep(.046,.043,w)*step(y,.93); base=mix(base,uShorts*2.3+vec3(.006,.014,.10),panel); base=mix(base,uTrim,smoothstep(.0045,.003,abs(w-.0475))*step(y,.93)*.9);
    float hem=y-.448-.01*cos(th); base=mix(base,deep,.8*smoothstep(.0028,.0012,abs(hem-.036))); base=mix(base,deep*.3,smoothstep(.012,.004,hem)*step(normalize(vN).y,.2)); gloss=.045; own=.55;
  } else if(id<3.5){
    deep=uHair*vec3(.35,.3,.4); base=uHair; float s=texture2D(uNoise,vec2(atan(q.x,q.z-.008)*.55,q.y*.45)).r; base=mix(uHair*vec3(.6,.55,.6),uHair*1.45+vec3(.02,.01,.0),smoothstep(.3,.7,s)); bump+=(s-.5)*.014; gloss=.2;
  } else {
    float h=vUv2.y,a=atan(q.x,q.z-.008); deep=uHat*vec3(.3,.3,.5); float cuff=step(h,.0515); float ribs=cuff>.5?46.:34.; float r=abs(sin(a*ribs*.5));
    base=mix(uHat,uHat*1.35+vec3(.03,.05,.08),cuff*.6); base=mix(deep,base,.5+.5*smoothstep(.0,.55,r)); bump+=r*.0032; base=mix(base,deep,.75*exp(-pow((h-.0515)/.004,2.))); gloss=.1; own=.5;
  }
  ao=mix(ao,1.,.06); base=mix(deep,base,smoothstep(.12,.82,ao)); base*=mix(.72,1.,ao);
  base*=1.-uWet*.38*(id<.5?.45:1.); if(uWet>0.) gloss+=uWet*(id<.5?.25:.12);
  { vec3 px=dFdx(vW),py=dFdy(vW),r1=cross(py,N),r2=cross(N,px); float det=dot(px,r1),fade=clamp(1.6-length(px)*260.,0.,1.); vec3 g=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2)*fade; N=normalize(abs(det)*N-g); }
  /* Where a joint is folded hard the bent normals can face away from the eye; turn them back so the edge light stays on real edges. */
  { vec3 G=normalize(cross(dFdx(vW),dFdy(vW))); float dg=abs(dot(G,V)),d=dot(N,V),k=dg-d; N=normalize(N+V*k*1.15*smoothstep(.3,.7,k)); }
`,dx=`
  float soak=0.; if(uSoak.w>.01){ // legs vanish into foam instead of being cut off by it
    float h=vW.y-uSoak.x-(vW.z-uSoak.y)*uSoak.z, n=texture2D(uNoise,vec2(vW.x+vW.z,vW.y*1.3-uTime*.25)*1.3).g*.6+texture2D(uNoise,vec2(vW.x-vW.z,vW.y)*3.1).b*.4;
    if((h<-.06||vL.y<.34)&&uSoak.w>.5) discard; soak=smoothstep(.17,.03,h+(n-.45)*.20)*uSoak.w; }
  float up=N.y*.5+.5; float facing=max(dot(N,V),0.);
  col+=base*own*uSelf*(.12+1.0*up*up)*(.6+.4*facing)*mix(.55,1.,ao);
  col*=mix(vec3(.42,.34,.62),vec3(1.),smoothstep(0.,.75,ao));
  // Each roll is lit on its crown and falls into deep colour underneath.
  col*=mix(vec3(1.),mix(vec3(.50,.36,.50),vec3(1.10),smoothstep(.12,.72,up)),own*.85);
  // Cloth holds its hue in strong light, and nothing on the figure blows out: its edges have to stay readable.
  const vec3 LW=vec3(.3,.55,.15); vec3 hue=base*dot(col,LW)/max(dot(base,LW),.04); hue/=max(1.,max(hue.r,max(hue.g,hue.b))); col=mix(col,hue,own*uHold);
  float mc=max(col.r,max(col.g,col.b)); if(mc>.6) col*=(.6+.42*(1.-exp(-(mc-.6)/.5)))/mc;
  col=mix(col,mix(uAmbient*.45+uSun*.25+.30,vec3(.86,.93,1.),.55)*(.80+.2*N.y),soak);
`,fx=`
  float sway=step(1.5,uv.x)*step(uv.x,2.5)*color.b;
  transformed+=objectNormal*sway*sway*uFlap*(sin(uTime*11.+position.x*24.+position.y*17.)*.5+sin(uTime*17.3+position.z*31.)*.5);
  { vec4 P=vec4(transformed,1.); vec3 b=vec3(dot(uB0,P),dot(uB1,P),dot(uB2,P)); float bz=b.z/uBLen+.5;
    if(bz>0.&&bz<1.){ vec4 T=texture2D(uBTab,vec2((bz*48.+.5)/49.,.5)); float u=abs(b.x)/T.r;
      if(u<1.){ float k=1.-sqrt(max(0.,1.-pow(u,3.2))),top=mix(T.g,T.a,k)+.003,bot=mix(T.b,T.a,k)-.003,ny=dot(uB1.xyz,objectNormal);
        float deep=(uv.x>.5&&uv.x<2.5&&(uv.x>1.5||color.b<.5))?.05:0.; float y=b.y;
        if(ny<0.&&y<top&&y>bot-deep) y=top; else if(ny>=0.&&y>bot&&y<top) y=bot;
        transformed+=uB1.xyz*(y-b.y); } } }
`,px=new Map;function mx(e,t){let r=px.get(t);if(r)return r;let i=o3(e,t).children[0],a=i.geometry.getAttribute(`position`),o=9,s=-9;for(let e=0;e<a.count;e++)o=Math.min(o,a.getZ(e)),s=Math.max(s,a.getZ(e));let c=new Float32Array(49),l=new Float32Array(49).fill(-9),u=new Float32Array(49).fill(9),d=new Float32Array(49);for(let e=0;e<a.count;e++)for(let t=0;t<=48;t++)if(Math.abs(a.getZ(e)-(o+(s-o)*t/48))<(s-o)/70){let n=a.getY(e);Math.abs(a.getX(e))>c[t]&&(c[t]=Math.abs(a.getX(e)),d[t]=n),l[t]=Math.max(l[t],n),u[t]=Math.min(u[t],n)}let f=new Float32Array(196);for(let e=0;e<=48;e++)f.set([Math.max(.001,c[e]),l[e],u[e],d[e]],e*4);let p=new _c(f,49,1,T,g);p.wrapS=p.wrapT=n,p.needsUpdate=!0;let m={shape:{id:t,len:s-o,half:c,deck:l,under:u,rail:d},geo:i.geometry,tab:p};return px.set(t,m),m}function hx(e,t){let n=lx(t),r=new Si,i=new Si,a=new xi,o=new xi;r.name=`surfer`,a.name=`boardMount`,r.add(i,a,o);let s=1+(Math.abs(t.seed)*.618%1-.5)*.07+t.build*.012;i.scale.setScalar(s);let c=[],l=[],u=new n8(s,!!t.goofy,t.seed);for(let e=0;e<35;e++){let t=new gc,n=u.bind[e];t.position.copy(n),i.add(t),c.push(t),l.push(new yr().makeTranslation(-n.x,-n.y,-n.z))}let d=new bc(c,l),f=e=>({value:new F(e)}),p=new F(t.top),m=a8((Math.max(p.r,p.g,p.b)-.35)*1.4),h=E4(e,{vertexColors:!0,rim:.5,wrap:.55,surface:ux,after:dx,vertex:fx,uniforms:{uTop:f(t.top),uTrim:f(t.topTrim),uShorts:f(t.shorts),uSkin:f(t.skin),uHair:f(t.hair),uHat:f(t.hat??t.hair),uSelf:{value:.3+.32*m},uHold:{value:.5*m},uSoak:{value:new mr},uFlap:{value:0},uB0:{value:new mr},uB1:{value:new mr},uB2:{value:new mr},uBLen:{value:1},uBTab:{value:mx(e,`short`).tab}}}),g=e3(e),_=new yr,v=(e,t,n)=>{let i=new hc(e,t);return i.bind(d,_),i.frustumCulled=!1,i.renderOrder=n,r.add(i),i};v(n.body,h,0);let y=v(n.head,h,0),b=v(n.body,g,5),x=v(n.head,g,5),S=new rc(mx(e,`short`).geo,g);S.renderOrder=5,S.frustumCulled=!1,a.add(S);let C=gx(e,t.topTrim);r.add(C.mesh);let w=e=>{b.visible=x.visible=S.visible=e};w(!1);let T=t=>{let n=mx(e,t);u.setBoard(n.shape),S.geometry=n.geo,h.uniforms.uBTab.value=n.tab,h.uniforms.uBLen.value=n.shape.len};T(`short`);let E=new P,D=new P,O=new P(1,1,1),ee=new yr;return{root:r,boardMount:a,eyes:o,setBoard:T,ms:n.ms,tris:(n.body.index.count+n.head.index.count)/3,pose(e,t,n){u.update(e,t,!!n,r);for(let e=0;e<35;e++)c[e].position.copy(u.pos[e]),c[e].quaternion.copy(u.rot[e]);a.position.copy(u.boardPos),a.quaternion.copy(u.boardRot),o.position.copy(u.eyePos),o.quaternion.copy(u.eyeRot),h.uniforms.uFlap.value=u.flap;let i=ee.compose(u.boardPos,u.boardRot,O).invert().elements;for(let e=0;e<3;e++)h.uniforms[`uB${e}`].value.set(i[e],i[e+4],i[e+8],i[e+12]);C.mesh.visible=u.leash>.01&&!C.mesh.userData.off,C.mesh.visible&&(E.copy(u.ankleAt).multiplyScalar(s),D.copy(u.tailAt).applyQuaternion(u.boardRot).add(u.boardPos),C.update(E,D,u.leash,u.time))},setFirstPerson(e){y.visible=!e},setWet(e){h.uniforms.uWet.value=a8(e)*.75},setFoam(e,t,n,r){h.uniforms.uSoak.value.set(e,t,n,r),C.mesh.userData.off=r>.5},setGround(e,t,n){w(e!==null),e!==null&&(g.uniforms.uGround.value=e,g.uniforms.uZ0.value=t,g.uniforms.uSlope.value=n)},dispose(){r.removeFromParent(),h.dispose(),g.dispose(),d.dispose(),C.dispose()}}}function gx(e,t){let n=new Float32Array(486),r=new Float32Array(486),i=[];for(let e=0;e<26;e++)for(let t=0;t<6;t++){let n=e*6+t,r=e*6+(t+1)%6;i.push(n,n+6,r,r,n+6,r+6)}let a=new es;a.setAttribute(`position`,new I(n,3)),a.setAttribute(`normal`,new I(r,3)),a.setAttribute(`uv`,new I(new Float32Array(324),2)),a.setIndex(i);let o=E4(e,{color:t,gloss:.6,rim:.8}),s=new rc(a,o);s.frustumCulled=!1,s.visible=!1;let c=new P,l=new P,u=new P,d=new P,f=new P,p=new P(0,1,0),m=(e,t,n,r,i,a)=>{let o=Math.sin(e*Math.PI),s=Math.max(0,.55-t.distanceTo(n))*.7+.05;return a.lerpVectors(t,n,e),a.z-=o*s*(.7+.3*r),a.x+=o*s*.5*Math.sin(e*7+i*2.1),a.y+=o*(.035+.025*Math.sin(e*9-i*2.7)),a};return{mesh:s,dispose(){a.dispose(),o.dispose()},update(e,t,i,o){for(let a=0;a<=26;a++){let s=a/26;m(s,e,t,i,o,c),m(Math.min(1,s+.02),e,t,i,o,l),m(Math.max(0,s-.02),e,t,i,o,u),u.sub(l).normalize(),d.crossVectors(u,p).normalize(),f.crossVectors(d,u);let h=a<2||a>24?.011:.0058;for(let e=0;e<6;e++){let t=e/6*Math.PI*2,i=Math.cos(t),o=Math.sin(t),s=(a*6+e)*3;for(let e=0;e<3;e++){let t=d.getComponent(e)*i+f.getComponent(e)*o;r[s+e]=t,n[s+e]=c.getComponent(e)+t*h}}}a.attributes.position.needsUpdate=!0,a.attributes.normal.needsUpdate=!0}}}var _x={bottom:`Bottom turn`,top:`Top turn`,snap:`Snap`,cutback:`Cutback`,tube:`In the barrel`,nose:`Nose ride`,floater:`Floater`},vx={late:`Too late to your feet.`,pearl:`The nose dug in.`,lip:`The lip caught you.`,closeout:`The wave shut down.`,wrongway:`Wrong way. It was open on the other side.`,slide:`The fins let go.`,foam:`Caught in the whitewater.`,collision:`You ran into someone.`,knocked:`Knocked off your board.`,early:`You dived too early and floated back up into it.`,missed:`You dived too late.`,caught:`Caught by the wave.`},yx=[[`night`,`Night`],[`sunrise`,`Sunrise`],[`day`,`Day`]],bx=[[`shore`,`On the beach`],[`out`,`Out past the waves`]],xx=[[`sets`,`In sets`],[`steady`,`Constant`]],Sx=[2,3,4,6,8,10],Cx=(e,t,n)=>`<div class="pick" role="group" aria-label="${t}"><span>${t}</span><div>${n.map(([t,n])=>`<button data-k="${e}" data-v="${t}">${n}</button>`).join(``)}</div></div>`,Z=e=>document.querySelector(e),wx=class{settings;onBoard=()=>{};onStart=()=>{};onChoice=()=>{};onAgain=()=>{};onResume=()=>{};onQuit=()=>{};onSettings=()=>{};hintNow=``;seen={};sayT=0;rideT=0;why=``;whyT=0;best=0;constructor(e,t){this.settings=t,e.innerHTML=`<div id="ui"><div id="veil"></div>
      <div id="play" class="fade"><div id="body"><svg viewBox="0 0 60 60"><circle r="26" cx="30" cy="30" stroke="rgba(200,215,255,.22)" stroke-width="4.5"/><circle id="sta" r="26" cx="30" cy="30" stroke="#eef3ff" stroke-width="4.5" pathLength="100" stroke-dasharray="100 200"/><circle id="bre" class="fade" r="18" cx="30" cy="30" stroke="#6fd0ff" stroke-width="5" pathLength="100" stroke-dasharray="100 200"/><path class="ico" d="M32.6 18.5 22.4 32.2h6.3l-1.6 9.6 10.6-14.2h-6.5z"/></svg><div id="cond"></div></div>
        <div id="hint" class="fade"></div><div id="say" class="fade"></div>
        <svg id="cue" class="fade" viewBox="-100 -100 200 200"><circle id="cuet" r="30" fill="none" stroke="#fff" stroke-width="3.5"/><circle id="cuer" r="80" fill="none" stroke="#fff" stroke-width="2.5"/><text id="cuek" y="7" text-anchor="middle" fill="#fff" font-size="21" font-weight="600">C</text></svg>
        <div id="tricks"></div><div id="ride" class="fade"><div class="n"></div><div class="t"></div></div><div id="tally" class="fade"></div>
        <div id="read" class="fade"><h2></h2><p></p><div id="chart"><span>Next waves</span><div id="sets"></div><span>75 s</span></div><div id="eta"></div><div id="turn"></div><div id="legend"><i style="color:var(--gold);margin-left:0"></i>Way out<i style="color:var(--mint)"></i>Take off, open face<i style="color:var(--rose)"></i>Shuts down</div></div></div>
      <section id="menu" class="panel"><div class="col"><h1>Surf</h1><div class="boards"></div><p class="blurb"></p><div class="stats"></div><div class="picks"></div><div class="row"><button class="go"></button></div></div></section>
      <section id="end" class="panel"><div class="col"><h2></h2><p class="day"></p><ul id="log"></ul><div class="row"><button class="go">Back to the car</button></div></div></section>
      <section id="pause" class="panel"><div class="col"><h2>Paused</h2><label>Sound<input id="s-vol" type="range" min="0" max="1" step=".05"></label><label>Music<input id="s-mus" type="range" min="0" max="1" step=".05"></label><label>Mouse speed<input id="s-sen" type="range" min=".3" max="2.2" step=".05"></label><label>Detail<button id="s-q" class="alt"></button></label>
        <div class="keys"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>Walk, paddle, steer</span><span><kbd>Shift</kbd></span><span>Run, paddle hard</span><span><kbd>Space</kbd></span><span>Stand up, pump, swim up</span><span><kbd>C</kbd></span><span>Get under a wave, crouch</span><span><kbd>F</kbd></span><span>Read the water</span><span><kbd>Q</kbd><kbd>E</kbd></span><span>Look left and right</span><span><kbd>V</kbd></span><span>Change view</span><span>Mouse</span><span>Look anywhere</span><span><kbd>R</kbd></span><span>View behind you again</span></div>
        <div class="row"><button class="go">Keep surfing</button><button class="alt" id="quit">Leave</button></div></div></section></div>`,Z(`.boards`).innerHTML=n3.map(e=>`<button data-b="${e}">${t3[e].name}<small>${t3[e].fins}</small></button>`).join(``),Z(`.picks`).innerHTML=Cx(`look`,`Time`,yx)+Cx(`ft`,`Wave size, ft`,Sx.map(e=>[e,String(e)]))+Cx(`waves`,`Waves`,xx)+Cx(`start`,`Start`,bx),Z(`.picks`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset;t&&this.onChoice({[t.k]:t.k===`ft`?+t.v:t.v})}),Z(`.boards`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.b;t&&this.onBoard(t)}),Z(`#menu .go`).onclick=()=>this.onStart(),Z(`#end .go`).onclick=()=>this.onAgain(),Z(`#pause .go`).onclick=()=>this.onResume(),Z(`#quit`).onclick=()=>this.onQuit();let n=this.settings,r=Z(`#s-vol`),i=Z(`#s-mus`),a=Z(`#s-sen`),o=Z(`#s-q`),s=()=>{r.value=String(n.volume),i.value=String(n.music),a.value=String(n.sense),o.textContent=n.quality===`high`?`High`:`Low`};s();let c=()=>{n.volume=+r.value,n.music=+i.value,n.sense=+a.value,s(),this.onSettings(n)};r.oninput=i.oninput=a.oninput=c,o.onclick=()=>{n.quality=n.quality===`high`?`low`:`high`,c()};try{this.seen=JSON.parse(localStorage.getItem(`surf.hints`)??`{}`)}catch{}}panel(e){for(let t of[`menu`,`end`,`pause`])Z(`#`+t).classList.toggle(`on`,t===e);Z(`#play`).classList.toggle(`on`,!e),e&&Z(`#${e} .go`).focus({preventScroll:!0})}veil(e,t=900){let n=Z(`#veil`);n.style.transitionDuration=`${t}ms`,n.style.opacity=String(e)}menu(e,t,n){let r=Sx.reduce((t,n)=>Math.abs(n-e.faceFt)<Math.abs(t-e.faceFt)?n:t),i={look:e.look,ft:String(r),waves:e.steady?`steady`:`sets`,start:n};document.querySelectorAll(`.picks button`).forEach(e=>{let t=i[e.dataset.k]===e.dataset.v;e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,String(t))}),Z(`#menu .go`).textContent=n===`out`?`Start in the lineup`:`Walk down`;let a=t3[t],[o,s]=a.sweet,c=e.faceFt;document.querySelectorAll(`.boards button`).forEach(e=>e.classList.toggle(`on`,e.dataset.b===t)),Z(`#menu .blurb`).textContent=a.blurb.replace(/^\S+\s/,``)+(c>s+1?` A handful in surf this big.`:c<o-.4?` Too small a day for it.`:``);let l=[[`Paddling`,(a.sprint-2)/.8],[`Turning`,(a.turn-.6)/2.2],[`Hold when steep`,(a.grip-7)/14],[`Getting under`,a.dive===`roll`?.16:a.diveWindow/.65],[`Catching waves`,(.56-a.catchSlope)/.36]];Z(`#menu .stats`).innerHTML=l.map(([e,t])=>`<span>${e}</span><u><i style="width:${Math.round(z(t,.08,1)*100)}%"></i></u>`).join(``)}end(e,t){Z(`#end h2`).textContent=t?`You didn’t come back in.`:e.rides.length?e.total.toFixed(1):`No waves today.`;let n=Math.round(e.timeOut/60);Z(`#end .day`).textContent=t?e.deathNote:e.rides.length?`Your best ${e.rides.length>1?`two waves`:`wave`}, out of ${e.rides.length>1?20:10}. ${n} ${n===1?`minute`:`minutes`} in the water.`:`You made it back to the sand. That counts.`;let r=e=>`${e.dir===`left`?`Left`:`Right`}, ${Math.round(e.seconds)} s${e.tricks.length?`, `+Tx(e.tricks):``}${e.end===`kickout`?`, kicked out clean`:e.end===`bogged`?``:`. `+vx[e.end]}`;Z(`#log`).innerHTML=t?``:[...e.rides].sort((e,t)=>t.score-e.score).map(e=>`<li><b>${e.score.toFixed(1)}</b><span>${r(e)}</span></li>`).join(``),Z(`#end .go`).textContent=t?`Try again`:`Another session`}reset(){this.best=0,this.rideT=this.sayT=this.whyT=0,Z(`#tricks`).innerHTML=``,Z(`#tally`).classList.remove(`on`)}event(e,t){if(e.t===`trick`){let t=document.createElement(`div`);t.innerHTML=`${_x[e.trick]}<b>${e.pts.toFixed(1)}</b>`,Z(`#tricks`).append(t),setTimeout(()=>t.remove(),2400)}if(e.t===`rideEnd`&&(Z(`#ride .n`).textContent=e.ride.score.toFixed(1),Z(`#ride .t`).textContent=e.ride.end===`kickout`?`Clean finish`:e.ride.end===`bogged`?`Ran out of wave`:vx[e.ride.end],this.rideT=4,this.whyT=0,Z(`#tally`).innerHTML=`Best two<b>${t.total.toFixed(1)}</b>`,Z(`#tally`).classList.add(`on`)),e.t===`wipe`&&this.rideT<=3.9&&(this.why=vx[e.cause],this.whyT=4),e.t===`diveResult`&&(this.why=e.r===`good`?this.teach(`good`,3)?`Clean.`:``:e.why===`early`?`A little early.`:`A little late.`,e.r===`bad`&&(this.why=vx[e.why===`early`?`early`:`missed`]),this.whyT=2),e.t===`say`){Z(`#say`).innerHTML=``;let t=document.createElement(`b`);t.textContent=e.who,Z(`#say`).append(t,e.text),this.sayT=3.2}}teach(e,t){let n=(this.seen[e]??0)+1;this.seen[e]=n;try{localStorage.setItem(`surf.hints`,JSON.stringify(this.seen))}catch{}return n<=t}allowed={};lastKey=``;hint(e,t,n=6){e!==this.lastKey&&(this.lastKey=e,this.allowed[e]=!e||this.teach(`h.`+e,n));let r=e&&this.allowed[e]?t:``;r!==this.hintNow&&(r&&(Z(`#hint`).innerHTML=r),Z(`#hint`).classList.toggle(`on`,!!r),this.hintNow=r)}update(e,t,n,r,i=!1){let a=(e,t)=>Z(e).setAttribute(`stroke-dasharray`,`${Math.max(.01,t*100)} 200`);a(`#sta`,t.stamina),a(`#bre`,t.breath),Z(`#sta`).setAttribute(`stroke`,t.stamina<.22?`#ffc95c`:`#eef3ff`),Z(`#bre`).setAttribute(`stroke`,t.breath<.3?`#ff5d8a`:`#6fd0ff`),Z(`#bre`).classList.toggle(`on`,t.mode===`under`||t.breath<.97);let o=Z(`#cond`);t.mode===`beach`||t.mode;let s=t.mode===`rest`?`Catching your breath.`:{ok:``,winded:`Winded.`,dazed:`Dazed. Go in and rest.`,lungs:`Water in your lungs. Go in now.`,dead:``}[t.condition];o.textContent!==s&&(o.textContent=s),o.className=t.condition===`lungs`?`bad`:t.condition===`dazed`?`warn`:``,Z(`#play`).classList.toggle(`under`,t.mode===`under`),this.sayT-=e,Z(`#say`).classList.toggle(`on`,this.sayT>0),this.rideT-=e,Z(`#ride`).classList.toggle(`on`,this.rideT>0),this.whyT-=e;let c=t.mode===`paddle`&&Math.cos(t.heading)>.2?t.nextImpact():null,l=!!c&&c.eta<2.6&&c.H>.3;if(Z(`#cue`).classList.toggle(`on`,l),l){let e=d3(t.spec,c.eta,c.H,t.stamina).r,n=t.spec.dive===`duck`?.72:1.1,r=e===`good`?`#5dffc8`:`#ffffff`;Z(`#cuer`).setAttribute(`r`,String(Math.max(4,30+(c.eta-n)*46)));for(let e of[`#cuer`,`#cuet`])Z(e).setAttribute(`stroke`,r);Z(`#cuek`).setAttribute(`fill`,r)}if(this.whyT>0&&this.why)this.lastKey=``,this.hintNow!==this.why&&(Z(`#hint`).textContent=this.why,this.hintNow=this.why),Z(`#hint`).classList.add(`on`);else if(n>.3)this.hint(``,``);else if(t.mode===`beach`)t.canFinish?this.hint(`finish`,`Done for today? <kbd>Enter</kbd> ends the session`,99):t.insight<.1&&t.s<-4?this.hint(`focus`,`Hold <kbd>F</kbd> to read the water`,5):t.s<0?this.hint(`walk`,`Walk to the water with <kbd>W</kbd> and look with the mouse`,3):this.hint(`wade`,`Keep wading, or <kbd>Space</kbd> to get on the board`,4);else if(t.mode===`paddle`){let e=Math.cos(t.heading)<0;l?this.hint(`dive`,t.spec.dive===`duck`?`<kbd>C</kbd> to duck dive as the ring closes`:`<kbd>C</kbd> to turtle roll as the ring closes`,8):t.condition===`dazed`||t.condition===`lungs`?this.hint(`goin`,`Turn round and paddle for the beach`,9):i&&!e?this.hint(`yours`,`This wave is yours. Turn round and paddle in`,99):e?this.hint(`catch`,`Hold <kbd>Shift</kbd> and <kbd>W</kbd> as the wave lifts you`,6):t.stamina<.2?this.hint(`tired`,`Stop paddling to get your energy back`,4):t.idle>3?this.hint(`sit`,`<kbd>F</kbd> shows where to sit. <kbd>Q</kbd> <kbd>E</kbd> look down the line`,5):this.hint(`paddle`,`<kbd>W</kbd> to paddle, <kbd>Shift</kbd> to paddle hard`,3)}else if(t.mode===`ride`){let e=t.ride;e.status===`prone`?this.hint(`pop`,`<kbd>Space</kbd> to stand up`,99):e.upTime<3?this.hint(`ride`,`<kbd>A</kbd> <kbd>D</kbd> to turn along the open face`,5):e.upTime<6?this.hint(`pump`,`<kbd>Space</kbd> pumps for speed, <kbd>C</kbd> tucks in`,5):this.hint(`kick`,`Turn up and over the back to finish clean`,5)}else t.mode===`under`?t.hold.phase===`tumble`?this.hint(`calm`,`Hands off. Save your breath`,6):this.hint(`swim`,`Look for the light. Hold <kbd>Space</kbd> to swim`,99):this.hint(``,``);let u=Z(`#read`);if(u.classList.toggle(`on`,n>.35&&!!r),r&&n>.05){let e=u.children[0],n=u.children[1];e.textContent!==r.headline&&(e.textContent=r.headline),n.textContent!==r.detail&&(n.textContent=r.detail);let i=t.insight>.12,a=t.field,o=t.session.peaks[1].x,s=`<i></i>`,c=(e,t,n)=>{e>-1&&e<75&&(s+=`<span class="${n?`set`:``}" style="left:${e/75*100}%;height:${4+t/e2*2.2}px;opacity:${1-e/75*.6}"></span>`)};if(i){for(let e of a.waves)c((a.slice(e,o).s-90)/6.6,e.H0,e.set);for(let e of a.upcoming())c(e.at-a.time+340/6.6,e.H0,e.set)}Z(`#sets`).innerHTML=s,Z(`#chart`).style.visibility=i?`inherit`:`hidden`;let l=r.wave&&r.wave.eta<25?{left:`This one goes left.`,right:`This one goes right.`,both:`This one goes both ways.`,closeout:`This one shuts down. Let it go.`}[r.wave.peel]:``,d=Z(`#turn`);d.textContent!==r.turn&&(d.textContent=r.turn),Z(`#eta`).textContent=i?r.setRunning?`Set coming through. ${l}`:`Next set in about ${Math.max(5,Math.round(r.nextSet/5)*5)} s.`:``}}},Tx=e=>{let t=new Map;for(let n of e)n!==`bottom`&&t.set(_x[n].toLowerCase(),(t.get(_x[n].toLowerCase())??0)+1);return[...t].slice(0,3).map(([e,t])=>t>1?`${t} ${e}s`.replace(`in the barrels`,`times in the barrel`):e).join(`, `)||`trimming`},Ex=512;function e5(e,t){let n=x1(e),r=new Float32Array(t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=e=>e*e*e*(e*(e*6-15)+10);return(e,n)=>{let a=e*t,o=n*t,s=Math.floor(a),c=Math.floor(o),l=s%t,u=(s+1)%t,d=c%t*t,f=(c+1)%t*t,p=i(a-s),m=i(o-c);return(r[d+l]*(1-p)+r[d+u]*p)*(1-m)+(r[f+l]*(1-p)+r[f+u]*p)*m}}function t5(e,t,n){let r=Array.from({length:n},(n,r)=>e5(e+r*17,t<<r));return(e,t)=>{let n=0,i=.5,a=0;for(let o of r)n+=o(e,t)*i,a+=i,i*=.5;return n/a}}function n5(e,t){let n=x1(e),r=new Float32Array(t*t),i=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n(),i[e]=n();return(e,n)=>{let a=e*t,o=n*t,s=Math.floor(a),c=Math.floor(o),l=9,u=9;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let d=((c+e)%t+t)%t*t+((s+n)%t+t)%t,f=s+n+r[d]-a,p=c+e+i[d]-o,m=Math.sqrt(f*f+p*p);m<l?(u=l,l=m):m<u&&(u=m)}return u-l}}function r5(e,t){let n=x1(e),r=new Float32Array(t*t),i=new Float32Array(t*t),a=new Float32Array(t*t);for(let e=0;e<t*t;e++)r[e]=n(),i[e]=n(),a[e]=.62+n()*.4;return(e,n)=>{let o=e*t,s=n*t,c=Math.floor(o),l=Math.floor(s),u=0;for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let d=((l+e)%t+t)%t*t+((c+n)%t+t)%t,f=c+n+r[d]-o,p=l+e+i[d]-s,m=(f*f+p*p)/(a[d]*a[d]);m<1&&(u=Math.max(u,Math.sqrt(1-m)*a[d]))}return u}}function i5(e){let n=new _c(e,Ex,Ex,T,u);return n.wrapS=n.wrapT=t,n.minFilter=l,n.magFilter=s,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function a5(){let e=t5(1,6,5),t=t5(99,24,4),n=t5(55,3,5),r=t5(7,5,3),i=t5(8,5,3),a=n5(3,9),o=n5(4,22),s=n5(5,50),c=new Uint8Array(Ex*Ex*4),l=new Float32Array(Ex*Ex),u=new Uint8Array(Ex*Ex*4),d=t5(21,7,5),f=t5(33,11,4),p=e=>e-Math.floor(e);for(let u=0;u<Ex;u++)for(let m=0;m<Ex;m++){let h=m/Ex,g=u/Ex,_=u*Ex+m,v=p(h+(r(h,g)-.5)*.12),y=p(g+(i(h,g)-.5)*.12),b=(e,t)=>Math.max(0,1-e/t),x=Math.min(1,b(a(v,y),.34)*.75+b(o(v,y),.42)*.55+b(s(v,y),.5)*.3);c[_*4]=e(h,g)*255,c[_*4+1]=x*255,c[_*4+2]=t(h,g)*255,c[_*4+3]=n(h,g)*255,l[_]=(1-Math.abs(d(v,y)*2-1))*.65+(1-Math.abs(f(h,g)*2-1))*.35}for(let e=0;e<Ex;e++)for(let t=0;t<Ex;t++){let n=e*Ex+t,r=l[e*Ex+(t+1)%Ex]-l[e*Ex+(t+Ex-1)%Ex],i=l[(e+1)%Ex*Ex+t]-l[(e+Ex-1)%Ex*Ex+t];u[n*4]=Math.max(0,Math.min(255,127.5-r*1500)),u[n*4+1]=Math.max(0,Math.min(255,127.5-i*1500)),u[n*4+2]=l[n]*255,u[n*4+3]=255}let m=r5(11,5),h=r5(12,11),g=r5(13,25),_=new Float32Array(Ex*Ex),v=new Uint8Array(Ex*Ex*4);for(let e=0;e<Ex;e++)for(let t=0;t<Ex;t++){let n=t/Ex,a=e/Ex,o=p(n+(r(n,a)-.5)*.08),s=p(a+(i(n,a)-.5)*.08);_[e*Ex+t]=m(o,s)*.55+h(o,s)*.3+g(n,a)*.15}let y=9,b=-9;for(let e of _)y=Math.min(y,e),b=Math.max(b,e);for(let e=0;e<_.length;e++)_[e]=(_[e]-y)/(b-y);for(let e=0;e<Ex;e++)for(let t=0;t<Ex;t++){let n=e*Ex+t,r=_[e*Ex+(t+1)%Ex]-_[e*Ex+(t+Ex-1)%Ex],i=_[(e+1)%Ex*Ex+t]-_[(e+Ex-1)%Ex*Ex+t];v[n*4]=Math.max(0,Math.min(255,127.5-r*900)),v[n*4+1]=Math.max(0,Math.min(255,127.5-i*900)),v[n*4+2]=_[n]*255,v[n*4+3]=255}return{noise:i5(c),normals:i5(u),puffs:i5(v)}}var o5=`uniform mat4 uDry; uniform vec4 uDrySize; uniform float uDryOut[17];
bool onDeck(vec3 w){ // inside the outline of the player's board, just above it
  if(uDrySize.z<.5) return false; vec3 p=(uDry*vec4(w,1.)).xyz; float t=(p.z/uDrySize.y+1.)*8.; if(t<0.||t>15.999||p.y<-.05||p.y>uDrySize.w) return false;
  int i=int(t); return abs(p.x)<mix(uDryOut[i],uDryOut[i+1],t-float(i))*uDrySize.x;
}
`,s5=class{u;constructor(){let e=a5();this.u={uDry:{value:new yr},uDrySize:{value:new mr},uDryOut:{value:Array(17).fill(0)},uTime:{value:0},uRes:{value:new N(1,1)},uNoise:{value:e.noise},uNormals:{value:e.normals},uPuffs:{value:e.puffs},uSkyTop:{value:new F},uSkyMid:{value:new F},uSkyLow:{value:new F},uBand:{value:new F},uBandW:{value:.01},uHalo:{value:new F},uSun:{value:new F},uSunDir:{value:new P(0,1,0)},uSunSize:{value:.001},uAmbient:{value:new F},uHaze:{value:new F},uHazeDist:{value:1e3},uShadow:{value:new F},uCloud:{value:new F},uCloudLit:{value:new F},uStars:{value:0},uSparkle:{value:1},uDeep:{value:new F},uMid:{value:new F},uShallow:{value:new F},uGlow:{value:new F},uFoamCol:{value:new F},uFoamShade:{value:new F},uSandDry:{value:new F},uSandWet:{value:new F}}}setPalette(e){let t=this.u,n=(e,n)=>t[e].value.copy(n);n(`uSkyTop`,e.skyTop),n(`uSkyMid`,e.skyMid),n(`uSkyLow`,e.skyLow),n(`uBand`,e.band),n(`uHalo`,e.halo),n(`uSun`,e.sun),n(`uAmbient`,e.ambient),n(`uHaze`,e.haze),n(`uShadow`,e.shadowTint),n(`uCloud`,e.cloud),n(`uCloudLit`,e.cloudLit),n(`uDeep`,e.waterDeep),n(`uMid`,e.waterMid),n(`uShallow`,e.waterShallow),n(`uGlow`,e.glow),n(`uFoamCol`,e.foam),n(`uFoamShade`,e.foamShade),n(`uSandDry`,e.sandDry),n(`uSandWet`,e.sandWet),t.uSunDir.value.copy(e.sunDir),t.uBandW.value=e.bandWidth,t.uSunSize.value=e.sunSize,t.uStars.value=e.stars,t.uHazeDist.value=e.hazeDist,t.uSparkle.value=e.sparkle}},c5=44,l5=1.5,u5=class{spec;marks=[];due=0;speed=0;g=new es;pos=new Float32Array(264);info=new Float32Array(352);track;contact;cm;tm;constructor(e,t,n,r){this.spec=r;let i=[];for(let e=0;e<43;e++){let t=e*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}this.g.setAttribute(`position`,new I(this.pos,3).setUsage(Ct)),this.g.setAttribute(`info`,new I(this.info,4).setUsage(Ct)),this.g.setIndex(i);let a={transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-24};this.tm=new lu({...a,uniforms:{...e.u},vertexShader:`attribute vec4 info; varying vec4 vI; varying vec3 vW; void main(){ vI=info; vW=position; vec4 mv=viewMatrix*vec4(position,1.); mv.xyz*=1.-.03/max(length(mv.xyz),.5); gl_Position=projectionMatrix*mv; }`,fragmentShader:`${w4} ${o5} uniform vec3 uFoamCol,uFoamShade; varying vec4 vI; varying vec3 vW;
        void main(){ if(onDeck(vW)) discard; float a=vI.x, e=abs(vI.y); // age 0..1, distance from the middle of the track
          float n=texture2D(uNoise,vec2(vW.x,vW.z)*.33).g*.55+texture2D(uNoise,vec2(vW.x,vW.z)*1.1+.3).b*.45;
          float line=exp(-pow((e-.62)/.16,2.))*.9, mid=(1.-smoothstep(.2,.75,e))*.75, core=exp(-e*e*5.)*(1.-smoothstep(0.,.25,a));
          float f=max(core,line+mid*(1.-a*.5)); float al=smoothstep(.62+.35*a,.95+.3*a,f*.75+n*.75)*(1.-smoothstep(.35,1.,a))*smoothstep(.0,.09,a)*vI.z;
          if(al<.01) discard; vec3 c=mix(uFoamShade*1.1,uFoamCol,smoothstep(.35,.8,n+.25*(1.-a)))*(.82+.14*dot(uSun,vec3(.333)));
          gl_FragColor=vec4(applyHaze(c,vW),al*.92); }`}),this.track=new rc(this.g,this.tm),this.track.frustumCulled=!1,this.track.renderOrder=12,t.add(this.track),this.cm=new lu({...a,uniforms:{...e.u,uK:{value:0},uLean:{value:0},uLen:{value:r.len},uWid:{value:r.width},uRipple:{value:0}},vertexShader:`varying vec2 vP; varying vec3 vW; void main(){ vP=vec2(position.x,-position.y); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; mv.xyz*=1.-.02/max(length(mv.xyz),.5); gl_Position=projectionMatrix*mv; }`,fragmentShader:`${w4} uniform vec3 uFoamCol,uDeep; uniform float uK,uLean,uLen,uWid,uRipple; varying vec2 vP; varying vec3 vW;
        void main(){ float z=vP.y/(uLen*.5), half_=uWid*.5*sqrt(max(0.,1.-pow(abs(z),2.6)));
          float d=length(vec2(max(abs(vP.x)-half_,0.),max(abs(vP.y)-uLen*.5,0.))); // outside the board's outline
          float n=texture2D(uNoise,vP*.9+vec2(uTime*.2,uTime*1.3)).g*.6+texture2D(uNoise,vP*2.6+vec2(0.,uTime*2.1)).b*.4;
          float shade=exp(-d*d*26.)*.5*smoothstep(-.01,.02,d);
          float rail=mix(1.,smoothstep(-.1,.35,-vP.x*sign(uLean)),min(1.,abs(uLean)*1.6)); // more water off the rail that is down
          float aft=smoothstep(.75,-.35,z), foam=smoothstep(.55,.95,exp(-d*(11.-5.*aft))*(.55+.75*aft)*rail+n*.55-.16)*uK*smoothstep(.0,.035,d);
          float ring=sin(d*17.-uTime*3.+n*1.5); float rip=uRipple*smoothstep(.55,1.,ring)*smoothstep(.02,.12,d)*exp(-d*3.6)*smoothstep(.22,.66,n)*.30;
          float a=max(max(foam,shade*(1.-foam)),rip); if(a<.012) discard;
          vec3 c=mix(uDeep*.35,uFoamCol*.96,clamp((foam+rip)/max(a,.01),0.,1.)); gl_FragColor=vec4(applyHaze(c,vW),a); }`}),this.contact=new rc(new Tl(r.width+1.5,r.len+1.3),this.cm),this.contact.rotation.x=-Math.PI/2,this.contact.renderOrder=12,this.contact.position.y=.012,n.add(this.contact)}update(e,t,n,r){this.contact.visible=n;let i=t?.status===`riding`||t?.status===`popup`;this.speed+=((i?z((t.v-2)/4):0)-this.speed)*Math.min(1,e*7),this.cm.uniforms.uK.value=this.speed,this.cm.uniforms.uLean.value=r,this.cm.uniforms.uRipple.value=n&&!i?1:0;for(let t of this.marks)t.age+=e;for(;this.marks.length&&this.marks[0].age>l5;)this.marks.shift();if(i&&t){this.due-=e;let n=Math.sin(t.heading),r=Math.cos(t.heading),i=this.spec.len*.36,a=z((t.v-1.5)/3),o=.1+.34*Math.abs(t.turn)+.2*t.slide,s={x:t.x-n*i,s:t.s-r*i,w:o,nx:r,ns:-n,age:0,k:a};this.due<=0||!this.marks.length?(this.due=l5/40,this.marks.push(s),this.marks.length>c5&&this.marks.shift()):this.marks[this.marks.length-1]=s}else if(!this.marks.length){this.track.visible=!1;return}let a=t;if(!a){this.marks.length=0,this.track.visible=!1;return}this.track.visible=this.marks.length>1;let o=this.marks,s=o.length;for(let e=0;e<c5;e++){let t=o[Math.min(e,s-1)],n=t.age/l5,r=1-V(.08,.4,a.shownAt(t.x)),i=t.w+.55*Math.sqrt(n),c=e*6,l=e*8;for(let o=0;o<2;o++){let s=o?1:-1,u=t.x+t.nx*i*s,d=t.s+t.ns*i*s;this.pos[c+o*3]=u,this.pos[c+o*3+1]=a.surfaceAt(u,d)+.015,this.pos[c+o*3+2]=-d,this.info[l+o*4]=n,this.info[l+o*4+1]=s,this.info[l+o*4+2]=t.k*r*Math.min(1,e/5)}}this.g.setDrawRange(0,Math.max(0,s-1)*6),this.g.attributes.position.needsUpdate=!0,this.g.attributes.info.needsUpdate=!0}dispose(){this.track.removeFromParent(),this.g.dispose(),this.tm.dispose(),this.contact.geometry.dispose(),this.cm.dispose()}},d5=new ni,f5=new Cn,p5=class{shared;id;fig;board;wake;wet=0;rot=new Cn;fresh=!0;constructor(e,t,n,r){this.shared=e,this.id=r,this.fig=hx(e,n),this.board=o3(e,r),this.fig.setBoard(r),this.fig.boardMount.add(this.board),t.add(this.fig.root),this.wake=new u5(e,t,this.fig.root,t3[r])}place(e,t,n,r={}){let i=this.fig.root;i.visible=r.visible??!0,i.position.set(e.x,e.y,-e.s),d5.set(-e.pitch,Math.PI-e.heading,e.tilt,`YXZ`),f5.setFromEuler(d5),r.spin&&f5.multiply(r.spin),this.fresh?this.rot.copy(f5):this.rot.slerp(f5,1-Math.exp(-18*n)),i.quaternion.copy(this.rot),this.wet=r.wet?1:H(this.wet,0,.03,n),this.fig.setWet(this.wet);let a=r.ground;this.fig.setGround(a?a.y:null,-e.s,a?a.slope:0),this.fig.pose(t,n,this.fresh),this.fresh=!1}keepDry(e){let t=this.shared.u,n=t3[this.id];if(t.uDrySize.value.set(n.width*.5,n.len*.5,+!!e,.3),!e)return;this.fig.root.updateMatrixWorld(!0),t.uDry.value.copy(this.board.matrixWorld).invert();let r=t.uDryOut.value;for(let e=0;e<17;e++)r[e]=i3(this.id,e/16)*.97}snap(){this.fresh=!0}dispose(){this.board.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()}),this.wake.dispose(),this.fig.dispose()}};function m5(e){let t=e.spec.len,n=Math.sin(e.heading),r=Math.cos(e.heading),i=(t,i=0)=>e.surfaceAt(e.x+n*t+r*i,e.s+r*t-n*i),a=t*.36,o=-t*.4,s=(i(a)-i(o))/(a-o),c=e.spec.width*.5,l=(i(0,-c)-i(0,c))/(2*c),u=z(Math.atan(l),-.95,.95)*.92,d=Math.tan(u),f=-9;for(let e=0;e<=6;e++){let t=o+(a-o)*e/6;for(let e=-1;e<=1;e++)f=Math.max(f,i(t,e*c*.8)-s*t+d*e*c*.8-(e?.03:0))}return{pitch:Math.atan(s),tilt:u,y:f-.01}}function h5(e,t){let n={name:`ride`,t:0,lean:e.lean,turn:e.turn,crouch:e.crouch,weight:0,look:t,effort:0};return e.status===`prone`?{...n,name:`sprint`,t:e.time*1.2,effort:.8}:e.status===`popup`?{...n,name:`popup`,t:e.popT}:e.nose>.25?{...n,name:`nose`,t:e.nose}:e.inTube?{...n,name:`tube`,lean:-e.dir*Math.max(.3,Math.abs(e.lean))}:n}var g5=new Cn,_5=new P,v5=class extends p5{fallT=0;tum=new Cn;weight=0;endT=9;popped=0;update(e,t,n,r,i){let a={x:e.x,s:e.s,y:e.y,heading:e.heading,pitch:0,tilt:0},o={name:`stand`,t:0,lean:0,turn:0,crouch:.2,weight:0,look:z(n,-1.4,1.4),effort:z(1-e.stamina)*.8},s=null,c=e.inWater,l=null;switch(this.endT+=t,e.mode){case`beach`:case`done`:{let t=e.s>-3?e.field.heightAt(e.x,e.s):-9;e.wadeDepth>.4?(o.name=`wade`,o.t=e.walked,a.y=Math.max(t+.04,e.y+.4),o.depth=a.y-e.y):(o.name=e.v>2.6?`run`:e.v>.12?`walk`:`stand`,o.t=e.walked,s=e.wadeDepth>.05?null:{y:e.y,slope:.055}),c=e.wadeDepth>.25;break}case`rest`:o.name=`collapse`,o.t=z(e.restT/1.6),e.restT>7.6&&(o.t=z((9-e.restT)/1.4)),s={y:e.y,slope:.055};break;case`paddle`:case`foam`:{a.pitch=e.pitch,a.tilt=e.tilt,a.y+=.075;let t=e.idle>.9&&e.mode===`paddle`;o.name=t?`sit`:e.effort>.6?`sprint`:`paddle`,o.t=e.strokes,o.effort=Math.max(o.effort,e.effort*.7),o.lean=z(r.mx*.35,-1,1);break}case`dive`:{let t=e.dive,n=e.diveT,r=Math.sin(Math.PI*z(n*1.02));o.name=t.kind,o.t=n,a.pitch=e.pitch*(1-r),a.tilt=e.tilt*(1-r),t.kind===`duck`?(a.pitch-=.5*Math.sin(z(n*1.05)*Math.PI*2),a.y-=V(.1,.46,n)*(1-V(.62,.98,n))*(.35+.75*e.spec.diveDepth)):a.y-=r*.12;break}case`ride`:{let i=e.ride,s=m5(i);a.pitch=s.pitch,a.tilt=s.tilt,a.y=s.y,this.weight=H(this.weight,r.my,5,t),o=h5(i,z(n,-1.5,1.5)),o.weight=this.weight,o.tiltRoll=s.tilt,o.tiltPitch=s.pitch;break}case`under`:{let n=e.hold;if(n.time<t*2&&(this.fallT=0,this.tum.identity()),this.fallT+=t,this.fallT<.75?(o.name=`fall`,o.t=this.fallT/.75,a.y+=.5*(1-this.fallT/.75)):n.phase===`tumble`?(o.name=`tumble`,o.t=n.time):(o.name=`swim`,o.t=n.time,a.pitch=i,this.tum.slerp(g5.identity(),1-Math.exp(-3*t))),n.phase===`tumble`){let e=3.4*(1-.6*n.time/n.tumbleFor);_5.set(Math.sin(n.time*1.3)+.8,.5*Math.cos(n.time*.9),Math.sin(n.time*.7+1)).normalize(),this.tum.multiply(g5.setFromAxisAngle(_5,e*t))}l=this.tum;break}case`float`:o.name=`float`,o.t=e.floatT,a.pitch=e.pitch*.5,o.effort=1;break;case`dead`:o.name=`tumble`,o.t=3+performance.now()*2e-4,a.y-=Math.min(2.5,this.deadT*.35),this.deadT+=t,l=this.tum}this.popped,this.place(a,o,t,{ground:s,wet:c,spin:l});{let n=e.field,r=e.mode===`beach`&&e.wadeDepth>.12,i=r?n.surface(e.x,e.s):null,a=i&&i.b>.6&&i.H>.2?1:0;this.soak=H(this.soak,a,a?9:2,t);let o=n.heightAt(e.x,e.s);this.fig.setFoam(o+.03,-e.s,z((n.heightAt(e.x,e.s-.3)-n.heightAt(e.x,e.s+.3))/.6,-.8,.8),r?this.soak:0)}return this.keepDry(e.mode===`paddle`||e.mode===`ride`&&e.ride?.status!==`wipe`),this.wake.update(t,e.ride,e.mode===`ride`||e.mode===`paddle`||e.mode===`foam`,o.lean),a}deadT=0;soak=0},y5=new P,b5=new P,x5=new P(0,1,0),S5=new yr,C5=new ni,w5=new Cn,T5=(e,t,n,r)=>e+w2(t-e)*(1-Math.exp(-n*r)),E5=class{cam;ground;first=!1;yaw=0;lookY=0;held=!1;pitch=-.12;orbit=0;tilt=0;settle=0;ease=0;nudged=!1;wasRiding=!1;wasFirst=!1;pull=5;side=0;focus=0;shake=0;p={yaw:0,pitch:-.12,dist:5,lift:1.25,fov:52,y:0,roll:0};at=new P;water=new Cn;wasUnder=!1;spinV=new P;seen=!1;submerged=0;rideHead=0;t=0;constructor(e,t){this.cam=e,this.ground=t}reset(e=0){this.yaw=e,this.follow(),this.side=0,this.seen=!1,this.wasUnder=!1}follow(e){e!==void 0&&(this.yaw=e),this.held=this.nudged=!1,this.orbit=this.tilt=this.settle=0}update(e,t,n,r,i){let a=n.dx*.0022,o=n.dy*.0018;n.dx=n.dy=0,this.t+=e,this.side=H(this.side,+!!r.lookRight-!!r.lookLeft,6,e),this.focus=H(this.focus,r.focus&&t.mode!==`under`&&t.mode!==`ride`?1:0,4.5,e),this.shake=H(this.shake,0,3.5,e);let s=t.mode===`under`||t.mode===`dead`;if(s?this.underwater(e,t,a,o):this.above(e,t,a,o,i),this.wasUnder=s,this.shake>.002){let e=this.shake*.05,t=this.t*31;this.cam.rotateX(e*Math.sin(t)),this.cam.rotateY(e*Math.sin(t*1.3+1)),this.cam.rotateZ(e*1.4*Math.sin(t*.8+2))}let c=t.field.heightAt(this.cam.position.x,-this.cam.position.z);this.submerged=H(this.submerged,+(this.cam.position.z<2&&this.cam.position.y<c),14,e)}steer(e,t){(e||t)&&(!this.held&&this.settle<=0&&(this.held=!0,this.first||(this.yaw=this.p.yaw,this.pitch=this.p.pitch)),this.held?(this.yaw=w2(this.yaw+e),this.pitch=z(this.pitch-t,e7,t7)):this.nudged=!0,this.orbit=w2(this.orbit+e),this.tilt-=t)}above(e,t,n,r,i){let a=this.p,o=t.mode===`beach`||t.mode===`rest`||t.mode===`done`,s=t.mode===`ride`&&t.ride;this.wasUnder&&(this.cam.getWorldDirection(b5),this.yaw=a.yaw=Math.atan2(b5.x,-b5.z),this.pitch=-.15,this.ease=1,a.pitch=Math.asin(z(b5.y,-1,1)),this.held=!0,this.orbit=w2(this.yaw-t.heading),this.tilt=0),s&&!this.wasRiding&&(this.held=this.nudged=!1,this.orbit=this.tilt=0,this.settle=1.3),this.wasRiding=!!s,this.settle>0&&(this.settle-=e,s||(this.settle=0),this.settle<=0&&this.nudged&&(this.held=!0,this.yaw=a.yaw,this.pitch=a.pitch)),this.ease>0&&(this.ease=r?0:this.ease-e),this.steer(n,r);let c,l,u,d,f,p=0,m=6;if(o)c=this.yaw,l=-.1,u=5,d=1.32,f=52,t.mode!==`beach`&&(l=-.2,u=4.2,d=.7);else if(s){let e=t.ride,n=e.dir,r=n*Math.PI/2;c=+n+w2(e.heading-r)*.22,l=-.13,u=4.7+.62*e.H,d=.72,f=58+z((e.v-5)*1.6,0,9),p=-e.lean*.035,m=e.time<1.6?2.4:3.4,e.status!==`riding`&&(c=B(Math.PI*Math.sign(w2(e.heading)||1),c,.55)),e.inTube&&(u=3.4,l=-.02,d=.8,c=n*1.35)}else{let e=t.idle>.9;c=t.heading,l=e?-.16:-.2,u=e?5.6:5,d=e?1.05:.75,f=52,m=t.mode===`dive`?3:4}if(this.first){this.rideHead=T5(this.rideHead,t.heading,9,e);let n=s?this.rideHead+w2(t.ride.dir*1.35-this.rideHead)*.28*z(t.ride.upTime):t.heading,r=s?-.37:o?-.06:t.idle>.9?-.12:-.2;this.wasFirst||=(this.orbit=w2(this.yaw-n),this.tilt=this.held?this.pitch-r:0,!0),this.tilt=z(this.tilt,e7-r,t7-r);let c=o?this.yaw:w2(n+this.orbit);this.yaw=c,this.pitch=z(r+this.tilt,e7,t7),o&&(this.held=!0,this.orbit=w2(c-n)),i.root.updateWorldMatrix(!0,!1),i.eyes.updateWorldMatrix(!0,!1),y5.setFromMatrixPosition(i.eyes.matrixWorld),this.cam.position.copy(y5),s&&this.cam.position.addScaledVector(b5.set(Math.sin(c),0,-Math.cos(c)),.07),C5.set(this.pitch,-(c+this.side*1.35),s?-t.ride.lean*.16:0,`YXZ`),w5.setFromEuler(C5),t.mode===`dive`&&(i.eyes.getWorldQuaternion(this.water),w5.slerp(this.water.multiply(r7),.55)),this.cam.quaternion.slerp(w5,this.seen?1-Math.exp(-22*e):1);let l=B(s?80:70,38,this.focus);this.setFov(l,e),this.seen=!0,this.cam.getWorldDirection(b5),this.lookY=b5.y,a.yaw=c,a.pitch=this.pitch,a.y=t.y;return}this.wasFirst=!1;let h=l;if(this.held?(c=this.yaw,l=this.pitch,m=30):(o||(c=w2(c+this.orbit)),l=z(l+this.tilt,e7,t7),this.yaw=c,this.pitch=l),Math.abs(this.side)>.01&&(c+=this.side*(s?1.1:1.25)),this.focus>.01){let e=this.focus;l=z(B(l,(o?-.17:-.4)+(l-h),e),e7,t7),d=B(d,o?13:5,e),u=B(u,o?12:27,e),f=B(f,o?36:52,e)}this.seen||=(this.wasUnder?Object.assign(a,{dist:2.9,lift:.35,y:t.y,roll:0}):Object.assign(a,{yaw:c,pitch:l,dist:u,lift:d,fov:f,y:t.y,roll:p}),!0),a.yaw=T5(a.yaw,c,m,e),a.pitch=H(a.pitch,l,this.ease>0?4:this.held?24:7,e),a.dist=H(a.dist,u,3.2,e),a.lift=H(a.lift,d,3.2,e),a.roll=H(a.roll,p,4,e),a.y=H(a.y,t.y,s?7:o?9:2.6,e),this.at.set(t.x,a.y+a.lift,-t.s),b5.set(Math.sin(a.yaw)*Math.cos(a.pitch),Math.sin(a.pitch),-Math.cos(a.yaw)*Math.cos(a.pitch));let g=a.dist,_=this.cam.position,v=e=>(_.copy(this.at).addScaledVector(b5,-e),_.y>=this.lowest(t,_));if(b5.y>0&&!v(g)){let e=n7,t=g;for(let n=0;n<9;n++){let n=(e+t)/2;v(n)?e=n:t=n}g=e}this.pull=g<this.pull?g:H(this.pull,g,6,e),this.pull>a.dist&&(this.pull=a.dist),_.copy(this.at).addScaledVector(b5,-this.pull);let y=1.9*z(a.pitch/.35)-this.pull*Math.cos(a.pitch);y>0&&(_.x-=Math.sin(a.yaw)*y,_.z+=Math.cos(a.yaw)*y),o&&_.addScaledVector(y5.set(Math.cos(a.yaw),0,Math.sin(a.yaw)),.35*(1-this.focus));let b=this.lowest(t,_),x=0;_.y<b&&(x=Math.max(0,Math.atan2(b-_.y,this.pull)-.22)*z(-a.pitch/.1),_.y=b),this.cam.quaternion.setFromEuler(C5.set(z(a.pitch-x,e7,t7),-a.yaw,a.roll,`YXZ`)),this.setFov(f,e),this.lookY=b5.y}lowest(e,t){let n=-t.z;return Math.max(n<3?this.ground(t.x,t.z)+.4:-99,n>-6?this.crestNear(e,t.x,n)+.45:-99)}crestNear(e,t,n){let r=e.field;return Math.max(r.heightAt(t,n),r.heightAt(t,n+.6),r.heightAt(t,n-.6))}setFov(e,t){let n=this.cam,r=H(n.fov,e,5,t);Math.abs(r-n.fov)>.001&&(n.fov=r,n.updateProjectionMatrix())}underwater(e,t,n,r){let i=t.hold,a=this.water,o=this.cam;this.wasUnder||(a.copy(o.quaternion),this.spinV.set((Math.random()-.3)*3,(Math.random()-.5)*3,Math.random()<.5?-4:4));let s=i&&i.phase===`tumble`&&t.mode===`under`,c=i?i.time:0,l=s?1-.55*(c/i.tumbleFor):0,u=y5.set(Math.sin(c*1.9)*3.2+1.6,Math.sin(c*1.3+2)*2.2,Math.sin(c*.8+.5)*3+1.8).multiplyScalar(l);this.spinV.lerp(u,1-Math.exp(-(s?4:2.2)*e)),w5.setFromEuler(C5.set(this.spinV.x*e-r,this.spinV.y*e-n,this.spinV.z*e,`XYZ`)),a.multiply(w5).normalize(),s||(b5.set(0,0,-1).applyQuaternion(a),Math.abs(b5.y)<.95&&(S5.lookAt(y5.set(0,0,0),b5,x5),w5.setFromRotationMatrix(S5),a.slerp(w5,1-Math.exp(-.7*e)))),b5.set(0,0,-1).applyQuaternion(a),this.lookY=b5.y,this.yaw=Math.atan2(b5.x,-b5.z);let d=this.first?0:2.9,f=t.field.heightAt(t.x,t.s),p=y5.set(t.x,t.y+.35,-t.s).addScaledVector(b5,-d);p.y=Math.min(p.y,f-.22),p.y=Math.max(p.y,Math.min(f-.22,-t.field.bed.depth(p.x,-p.z)+.25)),o.position.lerp(p,this.wasUnder?1-Math.exp(-10*e):.6),o.quaternion.copy(a),t.mode===`dead`&&(S5.lookAt(y5.set(0,0,0),b5.set(.05,1,-.12),x5),w5.setFromRotationMatrix(S5),a.slerp(w5,1-Math.exp(-.5*e))),this.setFov(this.first?74:62,e),this.p.y=t.y,this.seen=!1}},e7=-1.48,t7=1.4,n7=1.7,r7=new Cn().setFromAxisAngle(x5,Math.PI),i7=class{lineup;actors;owed;n=0;constructor(e,t,n){this.lineup=n,this.actors=n.surfers.map(n=>new p5(e,t,n.style,n.board)),this.owed=n.surfers.map(()=>0)}spray(e,t){for(let n of this.lineup.surfers)n.ride&&e.ride(n.ride,t),n.pose.name===`splash`&&n.pose.t>.36&&n.pose.t<.62&&e.fling(n,this.lineup.game,t)}update(e,t,n,r=!0){this.n++,this.lineup.surfers.forEach((i,a)=>{let o=this.actors[a],s=Math.hypot(i.x-t,-i.s-n),c=s>110?3:s>55?2:1;if(this.owed[a]+=e,!r||i.under){o.fig.root.visible=!1,o.wake.update(e,null,!1,0),o.snap(),this.owed[a]=0;return}if((this.n+a)%c&&o.fig.root.visible){o.fig.root.position.set(i.x,i.y,-i.s);return}let l=this.owed[a];if(this.owed[a]=0,i.ride&&s<110){let e=m5(i.ride);o.place({x:i.x,s:i.s,heading:i.heading,y:e.y,pitch:e.pitch,tilt:e.tilt},{...i.pose,tiltRoll:e.tilt,tiltPitch:e.pitch},l,{wet:!0})}else o.place(i,i.pose,l,{wet:!0});o.wake.update(l,s<110?i.ride:null,!0,i.pose.lean)})}dispose(){for(let e of this.actors)e.dispose()}},a7=class{spray;constructor(e){this.spray=e}ride(e,t){if(e.status!==`riding`)return;let n=Math.sin(e.heading),r=-Math.cos(e.heading),i=e.field.speedAt(e.wave,e.x),a=-e.s,o=.75,s=Math.abs(e.turn)*V(3,8,e.v)+e.slide*.8,c=-Math.sign(e.turn||1),l=Math.cos(e.heading)*c,u=Math.sin(e.heading)*c,d=e.x-n*o,f=a-r*o,p=e.y-e.slope*0+.03;s>.25&&this.spray.fan(d,p,f,l,u,e.v*n,i*.8,Math.min(1.6,s*1.25),t),e.v>3.5&&this.spray.fan(d,p,f,-n*.5+(Math.random()-.5),-r*.5+(Math.random()-.5)*.4,e.v*n*.5,i*.9,.16+.028*(e.v-3.5),t)}fling(e,t,n){let r=t.x-e.x,i=e.s-t.s,a=Math.hypot(r,i)||1,o=Math.random,s=.6,c=1700*n;for(let t=0;t<c;t++){let t=.55+o()*.6,n=(o()-.5)*.9,c=o()<.16;this.spray.emit(e.x+r/a*.55+(o()-.5)*.3,e.y+.15+o()*.2,-e.s+i/a*.55+(o()-.5)*.3,r/s*t+i/a*n,2.4+o()*1.8,i/s*t-r/a*n,c?.28+o()*.3:.022+o()*o()*.085,c?.55:1,.5+o()*.5)}}wade(e,t){if(e.mode!==`beach`||e.wadeDepth<.15)return;let n=e.field.surface(e.x,e.s),r=n.b>.6&&n.H>.2,i=Math.random,a=e.field.heightAt(e.x,e.s);for(let n=(r?130:30*Math.min(1,e.v))*t+i();n>1;n--){let t=i()*6.283,n=.2+i()*.14;this.spray.emit(e.x+Math.cos(t)*n,a+.03,e.z+Math.sin(t)*n,Math.cos(t)*.5,.4+i()*1.3,Math.sin(t)*.5+(r?.8:0),r&&i()<.3?.14+i()*.12:.012+i()*.03,r?.75:.8,.3+i()*.35)}}event(e,t){let{spray:n}=this,r=t.x,i=t.z,a=t.field.heightAt(t.x,t.s),o=Math.sin(t.heading),s=-Math.cos(t.heading);switch(e.t){case`stroke`:{let c=Math.floor(t.strokes*2)%2?1:-1;n.burst(r+o*.5+Math.cos(t.heading)*.42*c,a,i+s*.5+Math.sin(t.heading)*.42*c,-o*.6,-s*.6,e.hard?.75:.35,e.hard?16:7);break}case`mount`:n.burst(r,a,i,0,0,.9,40);break;case`dive`:n.burst(r+o*.7,a,i+s*.7,0,0,.9,36);break;case`diveResult`:e.r!==`good`&&n.burst(r,a+.3,i,0,2,2+e.H,160);break;case`hit`:n.burst(r,a+.2,i,0,2,1+e.H,70+60*e.H);break;case`wipe`:n.burst(r,a+.2,i,o*1.5,1.5,1.6+e.H,220);break;case`splash`:n.burst(r,a,i,0,0,1.2,70);break;case`step`:e.wet&&n.burst(e.x,a,e.z,o*.5,s*.5,.4,10)}}},o7=1500,s7=new F(0xffc24a),c7=new F(0xff3f7a),l7=new F(5111747),u7=new F(9425151),d7=new F(0xffffff),f7=class{game;lineup;points;amount=0;pos=new Float32Array(o7*3);col=new Float32Array(o7*3);info=new Float32Array(o7*2);n=0;time=0;plan;g;mat;jit;constructor(e,t,n,r=null){this.game=n,this.lineup=r,this.plan=v4(n),this.jit=new Float32Array(o7*3).map(()=>Math.random()*2-1);let i=this.g=new es;i.setAttribute(`position`,new I(this.pos,3).setUsage(Ct)),i.setAttribute(`tint`,new I(this.col,3).setUsage(Ct)),i.setAttribute(`info`,new I(this.info,2).setUsage(Ct)),this.mat=new lu({uniforms:{uRes:e.u.uRes,uTime:e.u.uTime,uA:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 tint; attribute vec2 info; varying vec3 vC; varying float vA; uniform vec2 uRes; uniform float uA,uTime;
        void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; float px=info.x*projectionMatrix[1][1]*uRes.y*.5/max(-mv.z,1.); float lo=uRes.y*.0085; gl_PointSize=clamp(px,lo,uRes.y*.06)*2.2; vA=info.y*uA; vC=tint; if(vA<.003) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float r=length(q); float core=exp(-r*r*16.); float star=exp(-q.x*16.)*exp(-q.y*3.2)+exp(-q.y*16.)*exp(-q.x*3.2); float a=(core*1.3+star*.75)*(1.-smoothstep(.75,1.,r)); gl_FragColor=vec4((vC*1.15+core*.5)*a*vA,1.); }`}),this.points=new ml(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=30,this.points.visible=!1,t.add(this.points)}dispose(){this.points.removeFromParent(),this.g.dispose(),this.mat.dispose()}put(e,t,n,r,i,a,o=.25){if(this.n>=o7||i<.01)return;let s=this.n++,c=s*3,l=a;e+=this.jit[c]*l,t+=this.jit[c+1]*l,this.pos[c]=e,this.pos[c+1]=(t>0?this.game.field.heightAt(e,t):-.055*t)+o+Math.max(0,this.jit[c+2])*l*.12,this.pos[c+2]=-t,this.col[c]=n.r,this.col[c+1]=n.g,this.col[c+2]=n.b,this.info[s*2]=r,this.info[s*2+1]=i}target(){let e=this.game.field,t=null,n=1e9;for(let r of e.waves){let i=e.slice(r,this.plan.peakX).s-this.plan.peakS;r.set&&i>-4&&i<n&&(n=i,t=r)}return t}update(e,t){if(this.amount=H(this.amount,+!!t,t?3.2:6,e),this.time+=e,this.points.visible=this.amount>.01,!this.points.visible)return;this.mat.uniforms.uA.value=this.amount,this.n=0;let n=this.game,r=n.insight,i=this.time,{out:a,peakX:o,peakS:s}=this.plan,c=n.field,l=(1-r)**1.5,u=V(.02,.5,r);n.s;let d=this.target()??c.waves.find(e=>e.set)??c.waves[0],f=d?.forecast;if(f)for(let e=16;e<496;e+=3){let t=f.t[e],r=f.s[e],a=e-256;if(!isFinite(t)||r<14||Math.abs(a-n.x)>190)continue;let s=z(e+(a>o?8:-8),0,511),c=Math.abs(s-e)/Math.max(.02,f.t[s]-t),d=f.t[s]>t&&c<11,p=d?l7:c7,m=.55+.45*Math.sin(i*2.4-Math.abs(a-o)*.12);this.put(a,r,p,d?.7:.9,(d?.55:.8)*m*(.35+.65*u),l*9)}if(!this.isOut()){let e=this.seat(),t=s+16,r=n.s<0?-n.s*-1:n.s,o=n.s<t-8?n.x:e.x,c=[[o,r]];n.s<24?c.push([B(o,a,.8),Math.max(6,r+6)],[a,26]):n.s<t-8&&c.push([a,Math.min(t,n.s+26)]),n.s<t-8&&c.push([a,t]),c.push([B(a,e.x,.55),t+4],[e.x,e.s]);let d=0,f=c.slice(1).map((e,t)=>{let n=Math.hypot(e[0]-c[t][0],e[1]-c[t][1]);return d+=n,n}),p=Math.max(1.7,d/280),m=i*9%p;for(let e=m;e<d;e+=p){let t=e,n=0;for(;n<f.length-1&&t>f[n];)t-=f[n++];let r=f[n]?t/f[n]:0,a=c[n],o=c[n+1],s=(.5+.5*Math.sin(e*.16-i*4.2))**3;this.put(B(a[0],o[0],r)+.6*Math.sin(e*.2),B(a[1],o[1],r),s7,.5+.5*s,(.45+.55*s)*(.3+.7*u),l*7)}}let p=n.session.rip;if(p)for(let e=0;e<90;e++){let t=e*.618%1,n=10+(e*37.7+i*6*p.speed)%120,r=p.x+(t-.5)*p.width*1.5;this.put(r,n,u7,.3,.6*u*V(10,24,n)*(1-V(105,130,n)),l*6)}let m=this.seat(),h=3.2+.3*Math.sin(i*2);for(let e=0;e<36;e++){let t=e/36*6.283+i*.35;this.put(m.x+Math.cos(t)*h,m.s+Math.sin(t)*h,e%9==0?d7:l7,e%9==0?.9:.6,u,l*8)}if(d&&f){let e=p4(d,o).peel;for(let t of[-1,1])if(!(e===`closeout`||e===`left`&&t<0||e===`right`&&t>0))for(let e=0;e<26;e++){let n=(e*2.2+i*13)%57,r=o+t*(6+n),a=z(Math.round(r+256),0,511);isFinite(f.t[a])&&this.put(r,f.s[a]-4,l7,.7*(1-n/70),.9*u*(1-n/60),l*5,.7)}}this.g.setDrawRange(0,this.n);for(let e of[`position`,`tint`,`info`])this.g.attributes[e].needsUpdate=!0}isOut(){let{peakS:e}=this.plan,t=this.lineup,n=t?Math.min(...t.spots.map(e=>e.s))-8:e;return this.game.s>Math.min(n,e)}seat(){let e=this.lineup;if(e&&e.playerRank>0&&!e.yours)return e.spots[Math.min(e.playerRank,e.spots.length-1)];let t=e?.yours??(e&&this.target()),n=e&&t?e.map.takeoff(t,4):null;if(n)return n;let r=this.target(),{peakX:i,peakS:a}=this.plan;if(!r)return{x:i,s:a+5};let o=p4(r,i),s=o.peel===`left`?1:o.peel===`right`?-1:o.pos<o.neg?1:-1,c=r.forecast.s[z(Math.round(i+256),0,511)];return{x:i+s*4,s:(c>20?c:a)+4}}report(){let e=this.game,t=e.session,n=e.field,{out:r,peakX:i,peakS:a}=this.plan,o=r<e.x-12?`to your left`:r>e.x+12?`to your right`:`straight ahead`,s=Math.round(Math.abs(r-e.x)/10)*10,c=o===`straight ahead`?o:`${s} m ${o}`,l={rip:[`Channel ${c}`,`Darker, ruffled water with few breaking waves. The current carries you out.`],shoulder:[`Gap ${c}`,`Waves break late and soft between the two peaks.`],lull:[`No channel today`,`Wait for the set to finish, then paddle hard.`],heavy:[`No channel, short lulls`,`Expect to get under several big ones. Save your energy.`]};t.steady&&(l.lull=[`No channel today`,`The waves never stop. Get under each one as it comes.`],l.heavy=[`No channel, big waves`,`They never stop. Get under each one and save your energy.`]);let u=999,d=!1,f=(430-a)/6.6;for(let e of n.waves)if(e.set){let t=n.slice(e,i).s-a;if(t>0){let e=t/6.6;e<16&&(d=!0),u=Math.min(u,e)}}if(u>900){let e=n.upcoming().find(e=>e.set);e&&(u=e.at-n.time+f)}let p=this.target(),m=p?{peel:p4(p,i).peel,eta:Math.max(0,(n.slice(p,i).s-a)/6.6)}:null,h=this.lineup,g=h?.playerRank??0,_=h&&e.insight>=.12?`${h.surfers.length} people out. Sit behind them and wait your turn.`:``;if(this.isOut()){let[e,n]=h?.yours?[`This one is yours`,`They are leaving it to you. Turn round and paddle.`]:g===0?[`You are next`,`Take the next good one from the mint ring.`]:[`${g} ahead of you`,`Wait at the mint ring. You move up as they catch waves.`];return{turn:h&&h.tension>.35?`They are getting annoyed. Give them room.`:``,way:t.kind,headline:e,detail:n,nextSet:u,setRunning:d,wave:m}}return{turn:_,way:t.kind,headline:e.insight<.12?`Reading the water`:l[t.kind][0],detail:e.insight<.12?`Keep watching.`:l[t.kind][1],nextSet:u,setRunning:d,wave:m}}},Q=(e,t=1)=>new F(e).multiplyScalar(t),p7=(e,t)=>{let n=e*Math.PI/180,r=t*Math.PI/180;return new P(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r))},m7={night:{skyTop:Q(88),skyMid:Q(133788),skyLow:Q(1067228),band:Q(0xffb84e,.95),bandWidth:.0027,cloud:Q(1189560),cloudLit:Q(8363007),stars:1,sunDir:p7(24,17),sun:Q(0xc6d4ff,2),sunSize:16e-5,halo:Q(3103999,.42),ambient:Q(2768127,.75),waterDeep:Q(131918),waterMid:Q(662724),waterShallow:Q(2380016),glow:Q(3972351,1.5),foam:Q(0xe8ecff),foamShade:Q(3029208),sandDry:Q(3883478),sandWet:Q(856720),sparkle:1,haze:Q(1194188),hazeDist:1900,bloom:.46,exposure:1.12,saturation:1.12,shadowTint:Q(1050746)},sunrise:{skyTop:Q(2759322),skyMid:Q(0xb04fd0),skyLow:Q(0xff8f7a),band:Q(0xffd070,1.2),bandWidth:.006,cloud:Q(0x9a4fc4),cloudLit:Q(0xffb38a),stars:.35,sunDir:p7(-20,8),sun:Q(0xffa860,2.3),sunSize:7e-4,halo:Q(0xff6a5a,.55),ambient:Q(9067775,.8),waterDeep:Q(1837680),waterMid:Q(5383868),waterShallow:Q(0xa458d8),glow:Q(0xff8fa8,1.25),foam:Q(0xffe6de),foamShade:Q(8010956),sandDry:Q(0xe08ab0),sandWet:Q(6959e3),sparkle:.8,haze:Q(0xf58a90),hazeDist:2300,bloom:.42,exposure:1,saturation:1.1,shadowTint:Q(2755200)},day:{skyTop:Q(141492),skyMid:Q(0xf6cf0),skyLow:Q(6079743),band:Q(0xffffff,1.1),bandWidth:.012,cloud:Q(0x9fd4ff),cloudLit:Q(0xffffff,1.1),stars:0,sunDir:p7(38,40),sun:Q(0xfff0cc,3.3),sunSize:.0016,halo:Q(0xbfe6ff,.5),ambient:Q(4160760,.85),waterDeep:Q(139148),waterMid:Q(287442),waterShallow:Q(1098972),glow:Q(1498316,1.05),foam:Q(0xeef6ff,.86),foamShade:Q(3108832,.9),sandDry:Q(0xffe2b0),sandWet:Q(0xb98a68),sparkle:.6,haze:Q(4889844),hazeDist:2500,bloom:.2,exposure:.92,saturation:1.18,shadowTint:Q(666256)}},h7={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},g7=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_7=new md(-1,1,1,-1,0,1),v7=new class extends es{constructor(){super(),this.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new po([0,2,0,0,2,0],2))}},y7=class{constructor(e){this._mesh=new rc(v7,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_7)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b7=class extends g7{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof lu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ou.clone(e.uniforms),this.material=new lu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y7(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},x7=class extends g7{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},S7=class extends g7{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},C7=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new N);this._width=n.width,this._height=n.height,t=new gr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b7(h7),this.copyPass.material.blending=0,this.timer=new bd}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}x7!==void 0&&(r instanceof x7?n=!0:r instanceof S7&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new N);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},w7=class extends g7{constructor(e,t=1){super();let n=h7;this.map=e,this.opacity=t,this.needsSwap=!1,this.uniforms=ou.clone(n.uniforms),this.material=new lu({uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0}),this._fsQuad=new y7(null)}render(e,t,n){let r=e.autoClear;e.autoClear=!1,this._fsQuad.material=this.material,this.uniforms.opacity.value=this.opacity,this.uniforms.tDiffuse.value=this.map,this.material.transparent=this.opacity<1,e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(),this._fsQuad.render(e),e.autoClear=r}dispose(){this.material.dispose(),this._fsQuad.dispose()}},T7={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new F(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},E7=class e extends g7{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new N(256,256):new N(e.x,e.y),this.clearColor=new F(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new gr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new gr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=T7;this.highPassUniforms=ou.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new N(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ou.clone(h7.uniforms),this.blendMaterial=new lu({uniforms:this.copyUniforms,vertexShader:h7.vertexShader,fragmentShader:h7.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new F,this._oldClearAlpha=1,this._basic=new fs,this._fsQuad=new y7(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new N(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new lu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new N(.5,.5)},direction:{value:new N(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new lu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};E7.BlurDirectionX=new N(1,0),E7.BlurDirectionY=new N(0,1);var e9={uniforms:{tDiffuse:{value:null},uExposure:{value:1},uSat:{value:1},uShadow:{value:new P},uTime:{value:0},uBlur:{value:0},uTunnel:{value:0},uFade:{value:0},uWobble:{value:0},uFocus:{value:0},uRes:{value:new N(1,1)}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uExposure,uSat,uTime,uBlur,uTunnel,uFade,uWobble,uFocus; uniform vec3 uShadow; uniform vec2 uRes;
    void main(){
      vec2 uv=vUv;
      uv+=uWobble*.012*vec2(sin(uv.y*7.+uTime*1.7),cos(uv.x*6.+uTime*1.3));
      vec3 c=texture2D(tDiffuse,uv).rgb;
      if(uBlur>.001){
        vec3 s=c; float w=1.; vec2 a=vec2(uRes.y/uRes.x,1.)*uBlur*.022;
        for(int i=0;i<16;i++){float t=float(i)*2.39996; float r=sqrt((float(i)+.5)/16.); s+=texture2D(tDiffuse,uv+vec2(cos(t),sin(t))*r*a).rgb; w+=1.;}
        // Seeing double when dazed.
        c=mix(s/w,texture2D(tDiffuse,uv+vec2(.018*uBlur*sin(uTime*.9),.006*uBlur)).rgb,.28*min(1.,uBlur));
      }
      c*=uExposure;
      // Filmic shoulder that keeps bright colours saturated instead of washing to white.
      float m=max(c.r,max(c.g,c.b)); float t=m/(1.+max(0.,m-.72)*.62); c*=t/max(m,1e-4); c=mix(c,vec3(m>1.?1.:0.),smoothstep(1.4,6.,m)*.6);
      float l=dot(c,vec3(.25,.6,.15)); c=max(vec3(0.),mix(vec3(l),c,uSat));
      c+=uShadow*.05*(1.-smoothstep(0.,.22,l));
      vec2 q=vUv-.5; float v=dot(q,q);
      c*=1.-v*.55;
      c*=1.-.24*uFocus; c=mix(c,c*vec3(.55,.7,1.1),uFocus*smoothstep(.05,.42,v));
      float tun=smoothstep(.75-uTunnel*.62,.95-uTunnel*.55,length(q*vec2(1.15,1.))*1.5); c*=1.-tun*min(1.,uTunnel*1.4);
      c*=1.-uFade;
      c=pow(clamp(c,0.,1.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
      gl_FragColor=vec4(c,1.);
    }`},t9=class{r;scene;cam;composer;target;bloom;grade;constructor(e,t,n,r=4){this.r=e,this.scene=t,this.cam=n;let i=e.getDrawingBufferSize(new N);this.target=new gr(i.x,i.y,{type:_,samples:r,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),this.composer=new C7(e,new gr(i.x,i.y,{type:_,depthBuffer:!1})),this.bloom=new E7(new N(i.x/2,i.y/2),.5,.62,.78),this.grade=new b7(e9),this.composer.addPass(new w7(this.target.texture)),this.composer.addPass(this.bloom),this.composer.addPass(this.grade)}setPalette(e){this.bloom.strength=e.bloom;let t=this.grade.uniforms;t.uExposure.value=e.exposure,t.uSat.value=e.saturation,t.uShadow.value.set(e.shadowTint.r,e.shadowTint.g,e.shadowTint.b)}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.target.setSize(Math.round(e*n),Math.round(t*n)),this.grade.uniforms.uRes.value.set(e*n,t*n)}draw(e){this.grade.uniforms.uTime.value=e,this.r.setRenderTarget(this.target),this.r.clear(),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.composer.render()}},n9=900,r9=5,i9=class{dome;bubbles;mat;bmat;foam=0;bp=new Float32Array(n9*3);bs=new Float32Array(n9).map(()=>.22+1.5*Math.random()**2.6);constructor(e,t){let n=e.u;this.mat=new lu({side:1,uniforms:{uTime:n.uTime,uNoise:n.uNoise,uPuffs:n.uPuffs,uDeep:n.uDeep,uMid:n.uMid,uGlow:n.uGlow,uSun:n.uSun,uFoamCol:n.uFoamCol,uFoamShade:n.uFoamShade,uFoam:{value:0},uDepth:{value:1}},vertexShader:`varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`
        varying vec3 vD; uniform float uTime,uFoam,uDepth; uniform sampler2D uNoise,uPuffs; uniform vec3 uDeep,uMid,uGlow,uSun,uFoamCol,uFoamShade;
        void main(){ vec3 d=normalize(vD);
          float up=smoothstep(-.75,1.,d.y), dim=exp(-uDepth*.22);
          vec3 c=mix(uDeep*.35,uMid*.62,up*up)*(.35+.65*dim); c+=uGlow*pow(max(d.y,0.),2.2)*.75*dim; { float zen=max(d.y,0.); c+=(uGlow*.9+uSun*.5+.12)*pow(zen,9.)*(.55+.45*dim); }
          vec2 p=d.xz/(abs(d.y)+.35);
          float ray=texture2D(uNoise,vec2(atan(d.x,d.z)*.8,.1)+vec2(uTime*.012,0.)).r*texture2D(uNoise,vec2(atan(d.x,d.z)*2.1,.6)-vec2(uTime*.02,0.)).r;
          c+=(uGlow*.7+uSun*.25)*smoothstep(.20,.46,ray)*smoothstep(-.25,.75,d.y)*1.5*(.35+.65*dim);
          c+=uGlow*.10*smoothstep(.5,.75,texture2D(uNoise,p*.16+uTime*.015).r)*dim;
          if(uFoam>.01){ vec3 q=d*1.6; vec2 a=vec2(uTime*.23,-uTime*.31);
            float n=texture2D(uPuffs,q.xy*.42+a).z*.5+texture2D(uPuffs,q.zy*.75-a*1.3).z*.32+texture2D(uPuffs,q.xz*1.6+a*2.).z*.18;
            float k=smoothstep(.62-.42*uFoam,.95-.32*uFoam,n); vec3 f=mix(uFoamShade*.55,uFoamCol*.8,smoothstep(.45,.9,n)*(.45+.55*up)*dim); c=mix(c,f,k*min(1.,uFoam*1.1)); }
          gl_FragColor=vec4(c,1.); }`}),this.dome=new rc(new El(11,48,32),this.mat),this.dome.frustumCulled=!1,this.dome.visible=!1,this.dome.renderOrder=-5,t.add(this.dome);for(let e=0;e<n9*3;e++)this.bp[e]=(Math.random()*2-1)*r9;let r=new es;r.setAttribute(`position`,new I(this.bp,3)),r.setAttribute(`sz`,new I(this.bs,1)),this.bmat=new lu({transparent:!0,depthWrite:!1,uniforms:{uRes:n.uRes,uGlow:n.uGlow,uA:{value:0}},vertexShader:`attribute float sz; varying float vA; uniform vec2 uRes; uniform float uA; void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(sz*sz*.034*projectionMatrix[1][1]*uRes.y/max(-mv.z,.4),1.5,uRes.y*.05); vA=uA*smoothstep(.35,.9,-mv.z)*(1.-smoothstep(3.5,5.2,-mv.z)); }`,fragmentShader:`varying float vA; uniform vec3 uGlow; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.) discard; float rim=smoothstep(.55,.92,r)*(1.-smoothstep(.92,1.,r)); float hi=exp(-dot(q-vec2(-.3,-.35),q-vec2(-.3,-.35))*14.); gl_FragColor=vec4(uGlow*.6+.55,(rim*.6+hi*.9+.10)*vA); }`}),this.bubbles=new ml(r,this.bmat),this.bubbles.frustumCulled=!1,this.bubbles.visible=!1,this.bubbles.renderOrder=25,t.add(this.bubbles)}update(e,t,n,r,i){let a=n>.5;if(this.dome.visible=this.bubbles.visible=a,this.foam=H(this.foam,r,r>this.foam?9:1.6,e),!a)return;let o=t.position;this.dome.position.copy(o),this.mat.uniforms.uFoam.value=this.foam,this.mat.uniforms.uDepth.value=i,this.bmat.uniforms.uA.value=.35+.65*Math.min(1,this.foam+.35);let s=this.bp,c=(e,t)=>t+((e-t+r9)%10+10)%10-r9,l=this.mat.uniforms.uTime.value;for(let t=0;t<n9;t++){let n=t*3,r=this.foam;s[n]=c(s[n]+(Math.sin(l*3+t)*.15+Math.sin(l*5+t*1.7)*2.2*r)*e,o.x),s[n+1]=c(s[n+1]+(.55+this.bs[t]*.55+Math.cos(l*4+t*2.3)*2*r)*e,o.y),s[n+2]=c(s[n+2]+(Math.cos(l*2.6+t)*.15+Math.cos(l*4.3+t*.9)*2.2*r)*e,o.z)}this.bubbles.geometry.attributes.position.needsUpdate=!0}},a9=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},o9=(e,t,n,r)=>{let i=a9(e,t)*Math.PI*2;return Math.cos(i)*n+Math.sin(i)*r},s9=e=>e*e*e*(e*(e*6-15)+10);function c9(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=s9(i),s=s9(a),c=o9(n,r,i,a),l=o9(n+1,r,i-1,a),u=o9(n,r+1,i,a-1),d=o9(n+1,r+1,i-1,a-1);return(c+(l-c)*o+(u+(d-u)*o-c-(l-c)*o)*s)*1.5}function l9(e,t,n){let r=0,i=.5,a=0;for(let o=0;o<n;o++){r+=c9(e,t)*i,a+=i,i*=.5;let n=e*1.6-t*1.2+17.3;t=e*1.2+t*1.6-5.1,e=n}return r/a}function u9(e,t,n){let r=0,i=.55,a=0,o=1;for(let s=0;s<n;s++){let n=c9(e,t),s=1-Math.sqrt(n*n+.004),c=s*s;r+=c*i*o,a+=i,o=Math.min(1,c*1.25),i*=.45;let l=e*1.7-t*1.1+9.7;t=e*1.1+t*1.7+3.3,e=l}return r/a}var d9=[[-240,-248,6,26],[-243,-222,46,42],[-252,-186,30,46],[-268,-138,44,62],[-292,-84,58,82],[-318,-20,74,104],[-344,60,88,124],[-356,150,118,150],[-326,250,150,176],[-240,345,138,180],[-120,412,176,210],[10,440,128,200],[120,428,150,200],[236,360,178,190],[322,262,128,170],[352,160,104,145],[344,64,84,122],[316,-14,66,102],[288,-78,40,78],[266,-128,34,60],[250,-176,58,48],[243,-214,30,40],[240,-244,5,24]],f9=e=>e<.5?e:.5+.3*(1-Math.exp(-(e-.5)/.3));function p9(e,t){let n=-1,r=0,i=1;for(let a=0;a<d9.length-1;a++){let o=d9[a],s=d9[a+1],c=s[0]-o[0],l=s[1]-o[1],u=z(((e-o[0])*c+(t-o[1])*l)/(c*c+l*l)),d=Math.hypot(e-o[0]-c*u,t-o[1]-l*u),f=B(o[3],s[3],u),p=1-d/f;if(p>n){n=p;let e=u*u*(3-2*u);r=B(o[2],s[2],e),i=f}}let a=Math.max(0,n),o=e+16*c9(e*.011,t*.011),s=t+16*c9(e*.011+40,t*.011),c=62/i,l=f9(u9(o*.0125*Math.sqrt(c)+2.2,s*.0125*Math.sqrt(c)-7,5));return r*a**1.28*(.42+.85*l)+2.5*V(0,.2,a)*(.6+l9(e*.03,t*.03,3))-7*(1-V(0,.16,a))}var m9=[[-352,-560,92,62,1,1.25],[-470,-690,120,96,2,1.2],[418,-620,110,58,3,1.5],[590,-800,150,120,4,1.2],[-960,-1500,200,150,5,1.5],[-745,-2050,150,104,6,1.5],[-1750,-1500,330,260,7,1.4],[1010,-1650,215,180,8,1.4],[800,-2350,150,112,9,1.6],[1850,-1500,360,280,10,1.4],[-1420,-2700,260,210,11,1.4],[1560,-2700,260,215,12,1.5],[-232,-505,20,7,13,1.8]];function h9(e,t,n,r,i){let a=Math.hypot(e,t)/n,o=i*13.7,s=0;for(let r=0;r<4;r++){let a=i*2.4+r*2.1,o=r?.34+.12*Math.sin(i+r*3):.06,c=r?.52:.72,l=r?.42+.22*Math.sin(i*5+r*7):1,u=(Math.hypot(e/n-Math.cos(a)*o,t/n-Math.sin(a)*o,.05)-.05)/c;s=Math.max(s,l*Math.max(0,1-u)**1.35)}let c=1.55/n,l=f9(u9(e*c+o+.25*c9(e*c*1.7,t*c*1.7+o),t*c-o,5)),u=.075*(1-V(.45,.86,a+.12*c9(e/n*3+o,t/n*3)));return r*(s*(.36+.98*l)+u)-r*.09*V(.6,1,a)-1}var g9=`
${w4}
uniform vec3 uMid,uShallow;
varying vec3 vW,vN; varying vec3 vK; // vK: height share, ridge share, distance scale
void main(){
  vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float night=smoothstep(.5,.95,uStars), day=1.-smoothstep(0.,.3,uStars), rise=1.-night-day;
  float sc=vK.z; vec2 p=vW.xz*sc;
  vec4 n1=texture2D(uNoise,p*.006+vW.y*sc*.004),n2=texture2D(uNoise,p*.021+vW.y*sc*.011);
  vec3 N=normalize(vN);
  // Soft relief, taken from three sides so steep faces do not smear.
  vec3 tw=pow(abs(N),vec3(4.)); tw/=tw.x+tw.y+tw.z; vec3 P=vW*sc, bx=vec3(0.),bs=vec3(0.);
  bx+=(texture2D(uNormals,P.zy*.011).xyx-.5)*vec3(0.,1.,1.)*tw.x+(texture2D(uNormals,P.xz*.011).xyy-.5)*vec3(1.,0.,1.)*tw.y+(texture2D(uNormals,P.xy*.011).xyx-.5)*vec3(1.,1.,0.)*tw.z;
  bs+=(texture2D(uNormals,P.zy*.041).xyx-.5)*vec3(0.,1.,1.)*tw.x+(texture2D(uNormals,P.xz*.041).xyy-.5)*vec3(1.,0.,1.)*tw.y+(texture2D(uNormals,P.xy*.041).xyx-.5)*vec3(1.,1.,0.)*tw.z;
  vec3 n=normalize(N+bx*.50+bs*.24/(1.+dist*.004));
  float hk=clamp(vK.x,0.,1.), ridge=vK.y;
  // Colours: saturated dark rock, pale tops, vivid green where it is low and gentle.
  vec3 rockD=night*vec3(.007,.001,.050)+rise*vec3(.055,.008,.17)+day*vec3(.018,.065,.15);
  vec3 rockM=night*vec3(.085,.022,.27)+rise*vec3(.24,.05,.31)+day*vec3(.19,.15,.24);
  vec3 rockL=night*vec3(.52,.36,.92)+rise*vec3(.86,.36,.50)+day*vec3(.66,.50,.44);
  vec3 blush=night*vec3(.42,.07,.26)+rise*vec3(.66,.16,.26)+day*vec3(.42,.27,.30);
  vec3 green=night*vec3(.02,.36,.05)+rise*vec3(.10,.24,.13)+day*vec3(.07,.34,.035);
  vec3 greenD=night*vec3(.0,.045,.05)+rise*vec3(.03,.05,.16)+day*vec3(.0,.055,.085);
  // Stylised key: high from one side, so every ridge splits into a light and a dark half.
  vec3 K=normalize(vec3(uSunDir.x>0.?.62:-.62,.62,.30+.0*uSunDir.z));
  float key=smoothstep(.38,.96,dot(n,K)), back=max(dot(n,normalize(vec3(uSunDir.x,.25,uSunDir.z))),0.);
  float top=smoothstep(.30,.95,hk+(ridge-.5)*.5+(n1.r-.5)*.5);
  vec3 rock=mix(rockD,rockM,clamp(key*.9+n2.r*.25-.10,0.,1.));
  rock=mix(rock,mix(blush,rockL,top),key*key*(.20+.80*top));
  rock+=blush*.22*smoothstep(.45,.75,n1.a)*key*(1.-top);
  float flatK=smoothstep(.62,.93,n.y), g=flatK*(1.-smoothstep(.20,.58,hk+(n1.a-.5)*.7))*smoothstep(.34,.54,n1.r*.5+n2.a*.5);
  g=max(g,(1.-smoothstep(.02,.20,hk+(n2.r-.5)*.14))*smoothstep(.45,.8,n.y)*.8); g=max(g,day*.92*smoothstep(.45,.80,n.y)*(1.-smoothstep(.55,1.05,hk+(n1.r-.5)*.5)));
  vec3 col=mix(rock,mix(greenD,green,clamp(key*.75+(n2.r-.38)*1.3+(n1.a-.5)*.7,0.,1.)),clamp(g,0.,1.));
  // By day the slopes need more than one green: warm tops, blue-green folds, darker stands of trees.
  float trees=smoothstep(.50,.62,texture2D(uNoise,P.xz*.034).r*.55+texture2D(uNoise,P.xz*.11).b*.45)*g*day;
  col=mix(col,vec3(.004,.10,.075)*(.55+.9*key),trees*.72);
  col=mix(col,vec3(.30,.40,.05),g*day*smoothstep(.55,.95,key)*smoothstep(.45,.8,ridge+(n2.a-.5)*.3)*.42);
  col*=mix(1.,.72+.50*key,g*day); col+=g*day*vec3(.0,.05,.045)*(1.-key);
  col*=mix(mix(.55,.36,day),1.12,smoothstep(.15,.75,ridge)); // creases stay dark
  // Coloured edge light.
  float fr=pow(1.-max(dot(n,V),0.),3.);
  col+=(uSkyLow*mix(.55,.28,1.-night)+blush*.25+uSun*.03)*fr*(.25+.75*back)*(.4+.6*hk);
  col+=uSun*mix(1.,.45,1.-night)*back*back*back*(rockL*.09+blush*.07)*smoothstep(.2,.7,ridge)*(.3+.7*top);
  // Wash of the sea round the foot: wet dark band, then moving white water.
  vec2 fn=texture2D(uNoise,vW.xz*.052).rb; float y=vW.y+(n2.r-.5)*1.0+(fn.x-.5)*2.2+(fn.y-.5)*.8; float wash=.5+.5*sin(uTime*.7+n1.r*22.+vW.x*.05);
  float lace=texture2D(uNoise,vW.xz*.045+vec2(uTime*.008,0.)).g;
  col*=mix(.45,1.,smoothstep(.6,3.2,y));
  float foam=(1.-smoothstep(.10,.55+.7*wash,y))*(.62+.38*smoothstep(.2,.5,lace))*(1.-smoothstep(500.,1300.,dist));
  if(vW.z<18.) col=mix(col,uCloudLit*.55+uAmbient*.35,foam*.75);
  col=mix(col,uMid*.45+uShallow*.12,smoothstep(.1,-1.2,vW.y)); // under water it is only a dark shape
  // Glowing mist pools low between the far islands.
  float mist=exp(-max(vW.y,0.)*.055/(.4+dist*.0011))*smoothstep(260.,1500.,dist)*mix(.30,.42,night);
  col=mix(col,mix(uHaze,uCloudLit,.22)*(.62+.2*night),mist);
  gl_FragColor=vec4(applyHaze(col,vW),1.);
}
`;function _9(e,t,n,r){let i=(e(t+r,n)-e(t-r,n))/(2*r),a=(e(t,n+r)-e(t,n-r))/(2*r),o=Math.hypot(i,1,a);return[-i/o,1/o,-a/o]}function v9(e,t,n,r,i){let a=new es;return a.setAttribute(`position`,new I(e,3)),a.setAttribute(`k`,new I(n,3)),a.setIndex(new I(r,1)),a.setAttribute(`normal`,new I(t,3)),new rc(a,i)}var y9=(e,t,n,r,i)=>{for(let a=0;a<i-1;a++)for(let i=0;i<r-1;i++){let o=n+a*r+i,s=o+1,c=o+r,l=c+1;e[t++]=o,e[t++]=c,e[t++]=s,e[t++]=s,e[t++]=c,e[t++]=l}return t};function b9(e){let t=new Si,n=new lu({uniforms:e.u,fragmentShader:g9,vertexShader:`attribute vec3 k; varying vec3 vW,vN,vK; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; vK=k; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`}),r=new Float32Array(63e3),i=new Float32Array(63e3),a=new Float32Array(63e3),o=new Uint32Array(123546),s=d9.length-1,c=(e,t)=>{let n=Math.min(s-1,Math.floor(e)),r=e-n,i=e=>d9[z(e,0,s)][t],a=i(n-1),o=i(n),c=i(n+1),l=i(n+2);return .5*(2*o+(c-a)*r+(2*a-5*o+4*c-l)*r*r+(3*o-a-3*c+l)*r*r*r)},l=[0],u=1200;for(let e=1;e<=u;e++){let t=s*(e-1)/u,n=s*e/u;l.push(l[e-1]+Math.hypot(c(n,0)-c(t,0),c(n,1)-c(t,1))/Math.sqrt(c(n,3)))}for(let e=0,t=0;e<60;e++)for(let n=0;n<350;n++,t++){let o=l[u]*(n+0)/349,d=0,f=u;for(;f-d>1;){let e=d+f>>1;l[e]<=o?d=e:f=e}let p=Math.min(s,s*(d+(o-l[d])/Math.max(1e-6,l[f]-l[d]))/u),m=.02,h=c(p,0),g=c(p,1),_=c(Math.min(s,p+m),0)-c(Math.max(0,p-m),0),v=c(Math.min(s,p+m),1)-c(Math.max(0,p-m),1),y=Math.hypot(_,v)||1,b=e/59*2-1,x=c(p,3)*1.12*(b*(.72+.28*Math.abs(b))),S=n<11?(11-n)/11:n>338?(n-350+12)/11:0,C=n<11?-1:1,w=h-v/y*x*Math.cos(S*1.2)+_/y*C*S*26,T=g+_/y*x*Math.cos(S*1.2)+v/y*C*S*26,E=p9(w,T),D=c(p,2);r.set([w,E,T],t*3),i.set(_9(p9,w,T,1.6),t*3),a.set([E/Math.max(30,D),.5,1],t*3)}y9(o,0,0,350,60),x9(r,a,350,60,9);let d=v9(r,i,a,o,n);d.frustumCulled=!1,t.add(d);let f=m9.length,p=new Float32Array(f*60*21*3),m=new Float32Array(f*60*21*3),h=new Float32Array(f*60*21*3),g=new Uint32Array(f*59*20*6),_=0;m9.forEach(([e,t,n,r,i,a],o)=>{let s=o*60*21,c=p.subarray(s*3,(s+1260)*3),l=h.subarray(s*3,(s+1260)*3);for(let o=0;o<21;o++)for(let u=0;u<60;u++){let d=u/59*Math.PI*2,f=n*(o/20)**.85,p=Math.cos(d)*f,h=Math.sin(d)*f,g=h9(p,h,n,r,i);c.set([e+p*a,g,t+h],(o*60+u)*3),m.set(_9((e,t)=>h9(e/a,t,n,r,i),p*a,h,n*.02),(s+o*60+u)*3),l.set([g/(r*.9),.5,75/n],(o*60+u)*3)}x9(c,l,60,21,n*.06),_=y9(g,_,s,60,21)});let v=v9(p,m,h,g,n);return v.frustumCulled=!1,t.add(v),n.side=2,t}function x9(e,t,n,r,i){let a=(t,i)=>e[(z(i,0,r-1)*n+z(t,0,n-1))*3+1];for(let e=0;e<r;e++)for(let r=0;r<n;r++){let o=0;for(let[t,n]of[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1]])o+=a(r+t,e+n);t[(e*n+r)*3+1]=z(.5+(a(r,e)-o/8)/i*.8)}}function S9(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new es;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=C9(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=C9(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function C9(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new I(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var w9=new yr,T9=new Cn,E9=new ni,eS=class{parts=[];add(e,t,n=[0,0,0],r=[0,0,0],i=1){let a=typeof i==`number`?[i,i,i]:i;return this.addM(e,t,w9.compose(new P(...n),T9.setFromEuler(E9.set(r[0],r[1],r[2])),new P(a[0],a[1],a[2])))}addM(e,t,n){let r=e.index?e.toNonIndexed():e.clone();r.applyMatrix4(n);let i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=new Float32Array(i.count*3);r.getAttribute(`uv`)||r.setAttribute(`uv`,new I(new Float32Array(i.count*2),2));let s=r.getAttribute(`uv`),c=typeof t==`function`?null:new F(t),l=new P,u=new P;for(let e=0;e<i.count;e++){let n=c??t(l.fromBufferAttribute(i,e),u.fromBufferAttribute(a,e),[s.getX(e),s.getY(e)]);o[e*3]=n.r,o[e*3+1]=n.g,o[e*3+2]=n.b}r.setAttribute(`color`,new I(o,3));for(let e of Object.keys(r.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||r.deleteAttribute(e);return this.parts.push(r),this}addFaces(e,t,n=0){this.add(e,0xffffff);let r=this.parts[this.parts.length-1],i=r.getAttribute(`position`),a=r.getAttribute(`color`),o=new P,s=new P;for(let e=0,r=3;e<i.count;e+=r){r=e<n*3||e>=i.count-n*3?3:6,o.set(0,0,0);for(let t=0;t<r;t++)o.addScaledVector(s.fromBufferAttribute(i,e+t),1/r);let c=t(o);for(let t=0;t<r;t++)a.setXYZ(e+t,c.r,c.g,c.b)}return this}build(){return S9(this.parts)}};function tS(e,t,n=8,r=!0){let i=e.slice(),a=t.slice();if(r){let n=e[0].clone().sub(e[1]).normalize(),r=e.length-1,o=e[r].clone().sub(e[r-1]).normalize();i.unshift(e[0].clone().addScaledVector(n,t[0]*.45)),a.unshift(t[0]*.6),i.unshift(e[0].clone().addScaledVector(n,t[0]*.6)),a.unshift(.001),i.push(e[r].clone().addScaledVector(o,t[r]*.45)),a.push(t[r]*.6),i.push(e[r].clone().addScaledVector(o,t[r]*.6)),a.push(.001)}let o=i.length,s=new Float32Array(o*(n+1)*3),c=new Float32Array(o*(n+1)*2),l=[],u=new P,d=new P,f=new P(.31,.2,.93).normalize();for(let e=0;e<o;e++){u.copy(i[Math.min(o-1,e+1)]).sub(i[Math.max(0,e-1)]).normalize(),d.crossVectors(u,f).normalize(),f.crossVectors(d,u).normalize();for(let t=0;t<=n;t++){let r=t/n*Math.PI*2,u=Math.cos(r)*a[e],p=Math.sin(r)*a[e],m=e*(n+1)+t;s.set([i[e].x+d.x*u+f.x*p,i[e].y+d.y*u+f.y*p,i[e].z+d.z*u+f.z*p],m*3),c.set([t/n,e/(o-1)],m*2),e<o-1&&t<n&&l.push(m,m+n+1,m+1,m+1,m+n+1,m+n+2)}}let p=new es;p.setAttribute(`position`,new I(s,3)),p.setAttribute(`uv`,new I(c,2)),p.setIndex(l),p.computeVertexNormals();let m=p.getAttribute(`normal`);for(let e=0;e<o;e++){let t=e*(n+1),r=t+n,i=m.getX(t)+m.getX(r),a=m.getY(t)+m.getY(r),o=m.getZ(t)+m.getZ(r),s=Math.hypot(i,a,o)||1;m.setXYZ(t,i/s,a/s,o/s),m.setXYZ(r,i/s,a/s,o/s)}return p}var nS=(e,t,n)=>new P(e,t,n),rS=`base*=1.-.45*(1.-smoothstep(0.,.3,uStars));`,iS=e=>new F(e);function aS(e,t,n,r,i){let a=nS(Math.cos(t),0,Math.sin(t)),o=nS(-a.z,0,a.x),s=[],c=[],l=[],u=[],d=[],f=nS(0,0,0),p=n,m=R(e,1.5,2.1)+n*.35;for(let e=0;e<=24;e++){let t=e/24;u.push(f.clone());let i=a.clone().multiplyScalar(Math.cos(p)).add(nS(0,Math.sin(p),0));d.push(i),f=f.clone().addScaledVector(i,r/24),p=n-m*t**1.35}let h=e=>{let t=z(e)*24,n=Math.min(23,t|0);return[u[n].clone().lerp(u[n+1],t-n),d[n].clone().lerp(d[n+1],t-n).normalize()]},g=(e,t,n,r,i,a,o,u)=>{for(let[d,f]of[[e,i],[t,a],[n,o]])s.push(d.x,d.y,d.z),c.push(r.x,r.y,r.z),l.push(f,u)},_=i>10?4:8,v=i>10?.045:.09;for(let e=0;e<24;e+=_){let[t,n]=[u[e],d[e]],r=u[e+_]??u[24],i=v*(1-e/24)+.006,a=v*(1-(e+_)/24)+.006,s=o.clone().cross(n).negate().normalize();s.y<0&&s.negate();let c=t.clone().addScaledVector(o,i),l=t.clone().addScaledVector(o,-i),f=r.clone().addScaledVector(o,a),p=r.clone().addScaledVector(o,-a);g(c,l,f,s,0,0,0,e/24),g(l,p,f,s,0,0,0,e/24)}for(let t=0;t<i;t++)for(let n of[-1,1]){let a=B(.1,.985,(t+(n>0?.25:0))/(i-1)),[s,c]=h(a),l=o.clone().cross(c).normalize();l.y<0&&l.negate();let u=r*.235*Math.sin(Math.PI*z(.13+a*.8))**.7*R(e,.9,1.1),d=.062+.036*Math.sin(Math.PI*a),f=B(.55,1.5,a*a),p=o.clone().multiplyScalar(n).addScaledVector(c,f).addScaledVector(l,.32-.25*a).normalize(),m=s.clone().addScaledVector(p,u*.5),_=s.clone().addScaledVector(p,u).add(nS(0,-u*.36,0)),v=c.clone().multiplyScalar(d),y=l.clone().addScaledVector(o,n*-.45).normalize(),b=s.clone().sub(v.clone().multiplyScalar(.7)),x=s.clone().add(v.clone().multiplyScalar(.7)),S=m.clone().sub(v),C=m.clone().add(v);i<=10?g(s.clone().addScaledVector(c,-d*2.6),s.clone().addScaledVector(c,d*2.6),_,y,.15,.15,1,a):(g(b,x,S,y,.15,.15,.55,a),g(x,C,S,y,.15,.55,.55,a),g(S,C,_,y.clone().addScaledVector(p,.25).normalize(),.55,.55,1,a))}let y=new es;return y.setAttribute(`position`,new I(new Float32Array(s),3)),y.setAttribute(`normal`,new I(new Float32Array(c),3)),y.setAttribute(`uv`,new I(new Float32Array(l),2)),y}function oS(e,t,n,r){let i=x1(e),a=new eS,o=r>.5?13:6,s=[],c=[],l=R(i,1.5,2.2),u=R(i,-.5,.5);for(let e=-1;e<=o;e++){let i=e/o,a=Math.max(0,i);s.push(nS(u*Math.sin(a*2.6),i*t*(1-.06*n*a),-n*a**+l*t*.42)),c.push((.115+.11*Math.exp(-a*9)+.02*(e%2?1:0)*r)*(1-.32*a)*(t/8.5))}let d=iS(4862800),f=iS(0xb79a9c);a.add(tS(s,c,r>.5?7:4,!1),e=>d.clone().lerp(f,z(.25+.6*(e.y/t)+.18*Math.sin(e.y*5.2))));let p=s[s.length-1],m=p.clone().sub(s[s.length-2]).normalize(),h=r>.5?14:10,g=iS(875084),_=iS(4177770),v=iS(0xc4e07a);for(let e=0;e<h;e++){let n=e/(h-1),o=aS(i,e*2.39996+R(i,-.2,.2),B(1.25,-.42,n**.85)+R(i,-.1,.1),t*R(i,.36,.45)*(.8+.2*Math.sin(n*3)),r>.5?16:7);a.add(o,(e,t,r)=>g.clone().lerp(_,z(r[1]*.75+.2-n*.35)).lerp(v,.34*r[0]*(1-n*.5)),[p.x-m.x*.1,p.y,p.z-m.z*.1])}if(r>.5)for(let e=0;e<4;e++){let t=e*1.6;a.add(new El(.16,7,5),iS(6965818),[p.x+Math.cos(t)*.2,p.y-.2-e%2*.1,p.z+Math.sin(t)*.2])}let y=a.build();return y.computeBoundingSphere(),y}var sS=(e,t,n)=>`
  { float ph=0.; vec3 wd=vec3(1.,0.,.25);
  #ifdef USE_INSTANCING
    ph=instanceMatrix[3].x*.11+instanceMatrix[3].z*.07; wd=normalize(wd*mat3(instanceMatrix));
  #endif
  float k=max(transformed.y,0.)/${e.toFixed(1)}; k*=k;
  float sw=sin(uTime*.8+ph)*.6+sin(uTime*1.37+ph*2.3)*.4+.35;
  transformed+=wd*sw*k*${t.toFixed(3)};
  transformed.y+=${n.toFixed(3)}*uv.x*uv.y*sin(uTime*2.6+ph*5.+transformed.x*1.7+transformed.z*1.3); }`;function cS(e,t,n,r,i){let a=E4(e,{vertexColors:!0,gloss:.22,rim:.55,wrap:.7,surface:rS,doubleSide:!0,vertex:sS(8.5,.34,.07),after:`float thru=pow(max(dot(-V,normalize(vec3(uSunDir.x,.2,uSunDir.z))),0.),2.); col+=base*(uSun*.30+uSkyLow*.25)*thru*step(.02,base.g-base.r); float dk=(1.-smoothstep(0.,.3,uStars))*step(.02,base.g-base.r); col*=mix(vec3(1.),vec3(.42,.74,.28),dk); float rk=smoothstep(.05,.3,uStars)*(1.-smoothstep(.45,.8,uStars))*step(.02,base.g-base.r); col*=mix(vec3(1.),vec3(.58,.98,.92),rk);`});a.side=2;let o=(e,t,n)=>t.map((r,i)=>{let o=e.filter((e,n)=>n%t.length===i),s=new nl(r,a,o.length),c=new Cn,l=nS(0,1,0);return o.forEach((e,t)=>s.setMatrixAt(t,new yr().compose(nS(e.x,n(e.x,e.z)-.05,e.z),c.setFromAxisAngle(l,e.yaw),nS(e.size,e.size,e.size)))),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,s}),s=[[5,9.2,.95],[17,7.6,.6],[29,10.4,1.25]];return{near:o(t,s.map(e=>oS(...e,1)),r),shade:s.map(e=>oS(...e,.3)),far:o(n,[oS(41,9,.7,.3),oS(53,8,1.1,.3)],i)}}function lS(e,t,n,r){let i=x1(77),a=[],o=[],s=[],c=[],l=iS(801360),u=iS(0xa8d890);for(let e=0;e<9;e++){let t=e*2.39996+R(i,-.3,.3),n=R(i,.12,.62),r=R(i,.55,1.05),d=.034,f=nS(Math.cos(t),0,Math.sin(t)),p=nS(-f.z,0,f.x),m=f.clone().multiplyScalar(R(i,0,.1)),h=e=>m.clone().addScaledVector(f,n*e*e).add(nS(0,r*(e-.22*e*e*e*(1+n)),0)),g=[0,.55,1],_=f.clone().multiplyScalar(.5).add(nS(0,.85,0)).normalize();for(let e=0;e<2;e++){let t=d*(1-g[e]*.55),n=e===1?0:d*(1-g[e+1]*.7),r=h(g[e]),i=h(g[e+1]),f=[r.clone().addScaledVector(p,-t),r.clone().addScaledVector(p,t),i.clone().addScaledVector(p,-n),i.clone().addScaledVector(p,n)];for(let t of e===1?[0,1,2]:[0,1,2,1,3,2]){let n=t<2?g[e]:g[e+1],r=l.clone().lerp(u,n);a.push(f[t].x,f[t].y-.04,f[t].z),o.push(_.x,_.y,_.z),s.push(n,1),c.push(r.r,r.g,r.b)}}}let d=new es,f=(e,t,n)=>d.setAttribute(e,new I(new Float32Array(t),n));f(`position`,a,3),f(`normal`,o,3),f(`uv`,s,2),f(`color`,c,3);let p=new nl(d,E4(e,{vertexColors:!0,gloss:.12,rim:.35,wrap:.8,surface:rS,doubleSide:!0,vertex:sS(1,.12,0),after:`float thru=pow(max(dot(-V,normalize(vec3(uSunDir.x,.1,uSunDir.z))),0.),2.); col+=base*(uSun*.35+uSkyLow*.2)*thru; col*=mix(vec3(1.),vec3(.80,1.,.50),1.-smoothstep(0.,.3,uStars));`}),t),m=new Cn,h=nS(0,1,0),g=0;for(let e=0;e<9e3&&g<t;e++){let e=R(i,-225,225),a=R(i,28,104),o=R(i,1.1,3.6),s=Math.round(o*o*R(i,1.6,2.4))+2;if(!(i()>r(e,a)*V(-.25,.25,c9(e*.045,a*.06))))for(let c=0;c<s&&g<t;c++){let t=i()*6.28,s=Math.sqrt(i()),c=e+Math.cos(t)*s*o*1.4,l=a+Math.sin(t)*s*o,u=R(i,.8,1.25)*(1.35-.6*s);r(c,l)<=0||p.setMatrixAt(g++,new yr().compose(nS(c,n(c,l),l),m.setFromAxisAngle(h,i()*6.28),nS(u*1.15,u,u*1.15)))}}return p.count=g,p.instanceMatrix.needsUpdate=!0,p.frustumCulled=!1,p}var uS=new P;function dS(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;uS.copy(t),uS[r]=0,uS.normalize();let l=.5*o/(o+s),u=1-uS.angleTo(e)/c;return Math.sign(uS[n])===1?u*l:s/(o+s)+l+l*(1-u)}var fS=class e extends bl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=dS(m,c,`z`,`y`,i,n),f[a+1]=1-dS(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-dS(m,c,`z`,`y`,i,n),f[a+1]=1-dS(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-dS(m,c,`x`,`z`,i,e),f[a+1]=dS(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-dS(m,c,`x`,`z`,i,e),f[a+1]=1-dS(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-dS(m,c,`x`,`y`,i,e),f[a+1]=1-dS(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=dS(m,c,`x`,`y`,i,e),f[a+1]=1-dS(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},pS={x0:-240,w:480,z0:-10,h:180,nx:640,nz:420},mS={x0:-200,w:400,z0:-4,h:20,nx:128,nz:80},hS=`
uniform sampler2D uHeights;
float sandY(vec2 p){ return texture2D(uHeights,(p-vec2(${pS.x0.toFixed(1)},${pS.z0.toFixed(1)}))/vec2(${pS.w.toFixed(1)},${pS.h.toFixed(1)})).r; }
`;function gS(e){let{nx:t,nz:n}=pS,r=new Uint16Array(t*n);for(let i=0;i<n;i++)for(let a=0;a<t;a++)r[i*t+a]=lf.toHalfFloat(e.at(pS.x0+(a+.5)/t*pS.w,pS.z0+(i+.5)/n*pS.h));let i=new _c(r,t,n,O,_);return i.minFilter=i.magFilter=s,i.needsUpdate=!0,i}var _S=class e{tex;data=new Uint8Array(mS.nx*mS.nz*2);film=new Float32Array(mS.nx*mS.nz);damp=new Float32Array(mS.nx*mS.nz);edge=new Float32Array(mS.nx);odd=0;constructor(){this.tex=new _c(this.data,mS.nx,mS.nz,k,u),this.tex.minFilter=this.tex.magFilter=s,this.tex.wrapS=this.tex.wrapT=n,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0}static x(e){return mS.x0+(e+.5)/mS.nx*mS.w}edgeAt(e){let t=z((e-mS.x0)/mS.w*mS.nx-.5,0,mS.nx-1.001),n=t|0;return this.edge[n]+(this.edge[n+1]-this.edge[n])*(t-n)}update(t,n){let{nx:r,nz:i}=mS;this.odd^=1;for(let t=this.odd;t<r;t+=2){let r=n(e.x(t));this.edge[t]=Number.isFinite(r)?r:0}let a=Math.exp(-t/3.2),o=Math.exp(-t/13);for(let e=0,t=0;e<i;e++){let n=mS.z0+(e+.5)/i*mS.h;for(let e=0;e<r;e++,t++){let r=z((this.edge[e]-n)*2.2+.5);this.film[t]=Math.max(r,this.film[t]*a),this.damp[t]=Math.max(r,this.damp[t]*o),this.data[t*2]=this.film[t]*255,this.data[t*2+1]=this.damp[t]*255}}this.tex.needsUpdate=!0}},vS=`
float shoreLow(vec2 p,vec4 n1,vec4 n2){ return 1.-smoothstep(3.4,7.6,p.y+(n1.a-.5)*5.+(n2.r-.5)*1.8); }
float sheetZ(float x){
  float a=texture2D(uNoise,vec2(x*.0117,uTime*.0031)).a,b=texture2D(uNoise,vec2(x*.047,uTime*.006+.5)).r;
  return .5+4.6*(a-.32)+2.2*(b-.5)+.75*sin(uTime*.42+a*14.);
}
`,yS=`
${w4}
uniform vec3 uDeep,uSandDry,uSandWet,uShallow,uGlow,uFoamCol;
uniform sampler2D uWetMap,uOcc;
uniform float uLampOn;
varying vec3 vW,vN;
${vS}
#ifdef FOOT
varying vec3 vFoot,vRot; // local metres + age fade; cos and sin of heading, side
float blob(vec2 p,vec2 c,vec2 r){ return length((p-c)/r)-1.; }
float printH(vec2 p){ // bare foot, toes towards +y, metres. Returns depth 0..1
  float d=min(blob(p,vec2(0.,-.085),vec2(.037,.046)),blob(p,vec2(-.004,.045),vec2(.050,.048)));
  float arch=max(abs(p.x+.012)-.024,abs(p.y+.02)-.075)/.03; d=min(d,arch);
  float m=1.-smoothstep(-.35,.35,d);
  float toes=1.-smoothstep(-.3,.6,blob(p,vec2(.031,.118),vec2(.0165,.020)));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(.004,.122),vec2(.0115,.0145))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.017,.115),vec2(.0105,.0135))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.036,.103),vec2(.0100,.0125))));
  toes=max(toes,1.-smoothstep(-.3,.6,blob(p,vec2(-.051,.087),vec2(.0090,.0115))));
  float lift=exp(-pow(max(d,-.2)-.75,2.)*7.)*.42; // sand pushed up round the edge
  return max(m,toes)-lift*(1.-toes);
}
#endif
void main(){
  vec2 p=vW.xz; vec3 V=cameraPosition-vW; float dist=length(V); V/=dist;
  float fp=max(length(dFdx(p)),length(dFdy(p))); // metres per pixel, so fine detail can bow out before it shimmers
  vec4 n1=texture2D(uNoise,p*.0091),n2=texture2D(uNoise,p*.043+.31);
  vec3 N=normalize(vN);

  // Water history. The lookup is wobbled so the wet edge has tongues in it.
  vec2 wob=vec2(0.,(n2.a-.5)*1.5+(texture2D(uNoise,p*.19).r-.5)*.8);
  vec2 wet=texture2D(uWetMap,(p+wob-vec2(${mS.x0}.,${mS.z0}.))/vec2(${mS.w}.,${mS.h}.)).rg;
  float low=shoreLow(p,n1,n2); // sand that never quite dries
  float inMap=1.-smoothstep(13.,15.5,p.y);
  float film=max(wet.r*inMap,low*.72), damp=max(wet.g*inMap,low);
  float lace=texture2D(uNoise,p*vec2(.21,.27)+vec2(0.,uTime*.006)).g*.6+texture2D(uNoise,p*.61).g*.4;
  float sh=sheetZ(p.x)-p.y+(lace-.35)*.35, sheetK=smoothstep(-.02,.10,sh); film=max(film,sheetK); damp=max(damp,smoothstep(-.9,.0,sh));
  float sea=smoothstep(.02,-.1,vW.y);

  // Wind ripples: crests along the shore, bending round the soft forms, in patches.
  vec2 q=p+vec2(2.4*(n1.r-.5),3.6*(n1.a-.5)+1.5*(n2.r-.5));
  float patchK=smoothstep(.36,.58,n1.r*.6+n2.a*.4)*smoothstep(4.5,10.,p.y)*(1.-damp);
  vec2 rd=normalize(vec2(.22,1.)); float ph=dot(q,rd)*6.2832/.24;
  float a1=(1.-smoothstep(.035,.085,fp))*patchK;
  float w1=cos(ph+.55*cos(ph)); // steep on one side, gentle on the other
  vec2 rd2=normalize(vec2(-.35,1.)); float ph2=dot(q,rd2)*6.2832/1.9+n2.a*5.;
  float a2=(1.-smoothstep(.3,.75,fp))*smoothstep(6.,14.,p.y)*(1.-damp);
  vec2 slope=rd*w1*a1*.34+rd2*cos(ph2)*a2*mix(.085,.17,smoothstep(50.,75.,p.y));
  vec2 lump=(texture2D(uNormals,p*.021).xy-.5)*.20+(texture2D(uNormals,p*.11).xy-.5)*.16*(1.-smoothstep(.15,.5,fp));
  slope+=lump*(1.-film)*(1.-sea*.6);
  float grain=(texture2D(uNoise,p*1.9).b-.5)*(1.-smoothstep(.006,.022,fp))+(texture2D(uNoise,p*.47).b-.5)*.7*(1.-smoothstep(.02,.09,fp));
  #ifdef FOOT
    float e=.006; vec2 fpn=vFoot.xy; float h0=printH(fpn),hx=printH(fpn+vec2(e,0.)),hy=printH(fpn+vec2(0.,e));
    vec2 g=vec2(hx-h0,hy-h0)/e*-.016; g.x*=vRot.z; vec2 gw=vec2(g.x*vRot.x+g.y*vRot.y,-g.x*vRot.y+g.y*vRot.x);
    float ow=1.-smoothstep(.08,.16,abs(fpn.x)), oh=1.-smoothstep(.14,.21,abs(fpn.y)); float mask=ow*oh*vFoot.z;
    slope=slope*(1.-max(h0,0.)*.9)+gw*1.25*(1.-.4*damp);
  #endif
  vec3 n=normalize(N+vec3(-slope.x,0.,-slope.y));

  // Dry sand: two tones by form, never grey.
  float nv=max(dot(n,V),0.);
  vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.30),uSunDir.z));
  float nl=dot(n,L), macro; { vec3 Lm=normalize(vec3(uSunDir.x*2.4,max(uSunDir.y,.34),uSunDir.z*.75)); macro=dot(N,Lm)-Lm.y; } // both measured against flat ground
  float lit=smoothstep(-.28,.40,nl-L.y), form=smoothstep(-.15,.16,macro+(n1.a-.5)*.10+(1.-smoothstep(0.,.3,uStars))*.04);
  float shade=smoothstep(.34,.66,n1.a*.55+n2.a*.25+n1.r*.2);
  vec3 base=mix(uSandDry*.80,uSandDry*1.18+vec3(.05,.02,.0)*dot(uSandDry,vec3(.4)),clamp(shade+grain*.5,0.,1.));
  float nightK=smoothstep(.5,.95,uStars),dayK=1.-smoothstep(0.,.3,uStars),riseK=1.-nightK-dayK; base*=vec3(1.)+nightK*vec3(1.2,.0,-.08)+riseK*vec3(-.38,-.06,.20)+dayK*vec3(.0,.02,.18); // violet, so the sand never reads as more sea
  vec3 dark=mix(uShadow*.9,uSandDry*.34,.42);
  vec3 dry=mix(mix(dark*mix(1.,.62,nightK),uSandDry*vec3(.44,.40,.78),dayK),base*(uAmbient*mix(.62,.27,dayK)+uSun*mix(.29,.215,dayK)),clamp(lit*.42+form*.66-.10+(shade-.5)*.34+dayK*.22,0.,1.));
  dry+=(uSun*uSandDry*.5+uSkyLow*uSun*.05)*pow(max(nl-L.y+.3,0.),2.5)*(.3+.7*form)*mix(.75,.12,dayK);
  dry+=mix(vec3(.30,.14,.03)*uSun*mix(.12,.05,dayK),vec3(.36,.13,.24)*uSun*.09,nightK)*pow(clamp(lit,0.,1.),3.)*form; // warm rose where light catches a crest
  dry*=mix(vec3(1.),vec3(.88,.74,1.12),nightK); dry*=1.+grain*mix(.34,.75,nightK);
  dry+=mix(1.,.30,dayK)*(uSkyLow*mix(.30,.20,nightK)+uSun*.05*(1.-nightK))*pow(1.-nv,3.5)*.55*(.4+.6*form); // light skimming over the crests
  // Lines the tide left: a thin pale thread, damp below it.
  float t1=p.y-(7.3+4.2*(n1.r-.5)*2.+1.1*(n2.r-.5)),t2=p.y-(11.2+3.4*(n1.a-.5)*2.+.9*(n2.a-.5));
  float line=exp(-pow(t1/.07,2.))*.8+exp(-pow(t2/.09,2.))*.55; line*=smoothstep(.42,.62,texture2D(uNoise,p*.9).g*.7+n2.b*.4)*(1.-smoothstep(.03,.12,fp))+.16*smoothstep(.02,.10,fp)*(1.-smoothstep(.2,.7,fp));
  float under=exp(-max(-t1,0.)*.9)*step(t1,0.)*.42+exp(-max(-t2,0.)*1.3)*step(t2,0.)*.22;
  dry*=1.-under; dry+=uFoamCol*line*mix(.22,.10,dayK);

  // Damp and wet.
  vec3 wetC=uSandWet*(uAmbient*mix(.62,.42,dayK)+uSun*mix(.20,.27,dayK))*(.75+.5*n2.a);
  vec3 col=mix(dry,wetC,damp*.88);
  vec3 wn=normalize(vec3(N.x-slope.x*.18+(n2.r-.5)*.02,N.y,N.z-slope.y*.18+(n2.a-.5)*.02));
  #ifdef FOOT
    wn=normalize(wn-vec3(gw.x,0.,gw.y)*.5);
  #endif
  vec3 R=reflect(-V,wn); R.y=abs(R.y)+.004; R=normalize(R);
  float wnv=max(dot(wn,V),0.); float fr=.05+.95*pow(1.-wnv,3.2);
  float mir=film*(.34+.66*fr)*(1.-sea)*mix(1.,.72,dayK);
  float gl=max(dot(R,uSunDir),0.);
  col=mix(col,skyBase(R)*mix(1.,.72,dayK),clamp(mir,0.,.94));
  // On wet sand the light stretches into a tall, broken column instead of a perfect disc.
  float az=atan(R.x,-R.z)-atan(uSunDir.x,-uSunDir.z)+(n2.r-.5)*.10+(n2.a-.5)*.05, el=asin(clamp(R.y,0.,1.))-asin(uSunDir.y);
  float column=exp(-az*az*420.-el*el*22.)*(.35+.9*smoothstep(.38,.68,texture2D(uNoise,vW.xz*vec2(.35,1.3)).r));
  col+=uSun*(column*.62+pow(gl,48.)*mix(.16,.06,dayK))*film*(1.-sea);
  col=mix(col,uShallow*(uAmbient*.35+uSun*.14)+skyBase(R)*.25,sheetK*.45*(1.-smoothstep(-.02,.13,vW.y))*(1.-sea)); // the sheet deepens into the sea
  float rimF=exp(-pow((sh-.05)/.07,2.))*.75+smoothstep(.0,.15,sh)*(1.-.75*smoothstep(.3,2.2,sh))*smoothstep(.42,.70,lace)*.75;
  col=mix(col,uFoamCol*mix(uAmbient*.35+uSun*.16+.18,vec3(.80,.86,.9),dayK),clamp(rimF,0.,1.)*(1.-smoothstep(.12,.5,fp)*.5)*smoothstep(-.09,-.02,vW.y));
  col+=uSkyLow*damp*(1.-film)*fr*.25;

  #ifdef FOOT
    col*=1.-.44*smoothstep(.0,.9,h0)*(1.-.5*film);
  #endif
  // Under water: light dancing on the bottom.
  if(sea>0.){
    float ca=texture2D(uNoise,p*.12+vec2(uTime*.012,uTime*.018)).g*texture2D(uNoise,p*.15-vec2(uTime*.016,uTime*.009)+.4).g;
    vec3 sc=mix(uSandWet,uSandDry,.35)*(uAmbient*mix(.6,.34,dayK)+uSun*mix(.22,.13,dayK));
    sc+=(uGlow*.35+uShallow*.4)*ca*1.6*exp(vW.y*.35);
    col=mix(col,sc*mix(vec3(1.),uShallow*1.3+.15,clamp(-vW.y*.7,0.,.8)),sea); col=mix(col,uDeep*.9,smoothstep(60.,105.,-vW.z)); // gone in the blue before the bed ends
  }
  // Soft contact shade under everything standing on the sand, and pools of lamp light.
  vec2 occ=texture2D(uOcc,(p-vec2(${pS.x0}.,${pS.z0}.))/vec2(${pS.w}.,${pS.h}.)).rg;
  col=mix(col,uShadow*.28,occ.r*.78);
  col+=vec3(1.,.46,.16)*uLampOn*occ.g*(uSandDry*.5+.22)*(.45+.75*lit)*1.15;
  // Plants take over behind the dunes.
  float veg=smoothstep(92.,140.,p.y+(n1.a-.5)*50.); if(veg>0.){ vec3 gc=mix(vec3(.004,.10,.09),vec3(.02,.24,.12),n2.a)*(uAmbient*.55+uSun*(.12+.3*lit)); col=mix(col,gc,veg*smoothstep(.30,.55,n2.r+veg*.35)); }
  col=applyHaze(col,vW);
  #ifdef FOOT
    gl_FragColor=vec4(col,mask*(1.-smoothstep(20.,70.,dist)));
  #else
    gl_FragColor=vec4(col,1.);
  #endif
}
`;function bS(e,t,n,r){return{...e.u,uWetMap:{value:t},uOcc:{value:n},uHeights:{value:r},uLampOn:{value:1}}}function xS(e,t){let n=new es,r=e.xs.length,i=new Float32Array(e.y.length*3);for(let t=0;t<e.y.length;t++)i[t*3]=e.xs[t%r],i[t*3+1]=e.y[t],i[t*3+2]=e.zs[t/r|0];n.setAttribute(`position`,new I(i,3)),n.setAttribute(`normal`,new I(e.nrm,3)),n.setIndex(new I(e.index(),1));let a=new rc(n,new lu({uniforms:t,vertexShader:`varying vec3 vW,vN; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:yS}));return a.frustumCulled=!1,a}var SS=class e{terrain;static MAX=360;mesh;place=new Float32Array(e.MAX*4);fade=new Float32Array(e.MAX);age=new Float32Array(e.MAX).fill(1e9);aPlace;aFade;tilt=new Float32Array(e.MAX*3);aTilt;next=0;constructor(e,t){this.terrain=e;let n=new hd;n.setAttribute(`position`,new I(new Float32Array([-.16,0,-.21,.16,0,-.21,-.16,0,.21,.16,0,.21]),3)),n.setIndex([0,2,1,1,2,3]);let r=(e,t)=>{let n=new xc(e,t);return n.setUsage(Ct),n};this.aPlace=r(this.place,4),this.aFade=r(this.fade,1),this.aTilt=r(this.tilt,3),n.setAttribute(`place`,this.aPlace),n.setAttribute(`fade`,this.aFade),n.setAttribute(`tilt`,this.aTilt),n.instanceCount=0;let i=new lu({uniforms:t,defines:{FOOT:1},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
        attribute vec4 place; attribute float fade; attribute vec3 tilt; // tilt = height and slopes of the sand here
        varying vec3 vW,vN,vFoot,vRot;
        void main(){
          float c=cos(place.z),s=sin(place.z); vec2 l=position.xz; vec2 w=vec2(l.x*c+l.y*s,-l.x*s+l.y*c);
          vRot=vec3(c,s,place.w); vFoot=vec3(l.x*place.w,l.y,fade);
          vW=vec3(place.x+w.x,tilt.x+dot(w,tilt.yz)+.004,place.y+w.y); vN=normalize(vec3(-tilt.y,1.,-tilt.z));
          gl_Position=fade<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);
        }`,fragmentShader:yS});this.mesh=new rc(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1}add(t,n,r,i){let a=this.next;this.next=(a+1)%e.MAX,this.place.set([t,n,r,i?-1:1],a*4),this.age[a]=0;let o=.2,s=this.terrain;this.tilt.set([s.at(t,n),(s.at(t+o,n)-s.at(t-o,n))/(2*o),(s.at(t,n+o)-s.at(t,n-o))/(2*o)],a*3),this.aPlace.needsUpdate=this.aTilt.needsUpdate=!0,this.mesh.geometry.instanceCount=Math.max(this.mesh.geometry.instanceCount,a+1)}update(t,n){let r=!1;for(let i=0;i<e.MAX;i++)this.age[i]>1e8||(r=!0,this.age[i]+=t,n.edgeAt(this.place[i*4])>this.place[i*4+1]&&(this.age[i]+=t*160),this.fade[i]=1-V(110,170,this.age[i]),this.fade[i]<=0&&(this.age[i]=1e9));r&&(this.aFade.needsUpdate=!0)}};function CS(e){let t=[[2.3,15e3],[4.6,32e3],[9,24e3],[18,18e3],[36,14e3],[72,13e3],[150,9e3]],n=t.reduce((e,t)=>e+t[1],0),r=new Float32Array(n*3),i=new Float32Array(n*4),a=x1(4242),o=0;t.forEach(([e,t])=>{for(let n=0;n<t;n++,o++)r.set([a()*e*2,0,a()*e*2],o*3),i.set([e,a(),a(),a()],o*4)});let s=new es;s.setAttribute(`position`,new I(r,3)),s.setAttribute(`info`,new I(i,4));let c=new ml(s,new lu({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 info; varying vec3 vC; varying float vBig,vR;
      uniform float uTime,uSparkle,uStars; uniform vec2 uRes; uniform sampler2D uWetMap,uNoise;
      ${hS}
      ${vS}
      void main(){
        float half_=info.x; vec2 p=mod(position.xz-cameraPosition.xz+half_,2.*half_)-half_+cameraPosition.xz;
        vec2 rel=abs(p-cameraPosition.xz)/half_; float edge=1.-smoothstep(.72,1.,max(rel.x,rel.y));
        // Inner tiles already cover the middle.
        float y=sandY(p); vec3 w=vec3(p.x,y+.012,p.y); vec3 toC=cameraPosition-w; float dist=length(toC); vec3 V=toC/dist;
        vec2 film=texture2D(uWetMap,(p-vec2(${mS.x0}.,${mS.z0}.))/vec2(${mS.w}.,${mS.h}.)).rg;
        vec4 n1=texture2D(uNoise,p*.0091),n2=texture2D(uNoise,p*.043+.31);
        float dryK=(1.-max(max(film.g*(1.-smoothstep(13.,15.,p.y)),smoothstep(-.8,.0,sheetZ(p.x)-p.y)),shoreLow(p,n1,n2))*.93)*step(.02,y)*(1.-smoothstep(105.,150.,p.y))*(1.-smoothstep(205.,238.,abs(p.x)));
        float a=info.y,b=info.z,c=info.w;
        float big=pow(a,80.); float mid=pow(a,7.);
        vec3 rv=vec3(fract(b*57.3),fract(c*91.7),fract(b*13.1+c*7.7))*2.-1.;
        float tw=.5+.5*sin(6.2832*(c*7.+dot(V,rv)*9.)+uTime*(.5+1.7*fract(c*31.)));
        tw=mix(.22,1.,pow(tw,mix(3.,1.6,big)));
        vec3 tint=b<.30?vec3(.92,.95,1.):b<.52?vec3(1.,.22,.72):b<.70?vec3(1.,.66,.20):b<.80?vec3(.25,1.,.62):b<.92?vec3(.36,.60,1.):vec3(1.,.28,.34);
        float clump=smoothstep(.25,.7,texture2D(uNoise,p*.031).r);
        float far=exp(-dist*.011);
        float R=(1.2+1.9*mid+15.*big)*mix(.8,1.,far);
        vBig=big; float px=R*2.6*min(uRes.y,uRes.x)/720.; vR=px*.5;
        float amt=tw*(.90+1.1*mid+1.6*big)*edge*dryK*uSparkle*mix(.45,1.,clump)*mix(.35,1.,far)*(.35+.65*smoothstep(.0,.5,V.y*6.));
        vC=mix(tint,vec3(1.),.06+.12*big)*amt;
        vec3 q=cameraPosition-toC*.988; // same pixel, a touch closer, so ripples in the mesh never cut a glint in half
        gl_Position=(amt<.012)?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(q,1.); gl_PointSize=px+1.;
      }`,fragmentShader:`
      varying vec3 vC; varying float vBig,vR;
      void main(){
        vec2 d=(gl_PointCoord-.5)*2.; float r2=dot(d,d); if(r2>1.) discard; vec2 a=abs(d);
        float core=exp(-r2*mix(6.,55.,smoothstep(.0,.25,vBig)));
        float halo=exp(-r2*9.)*.22*smoothstep(.02,.25,vBig);
        float star=(exp(-a.x*22.)*exp(-a.y*3.6)+exp(-a.y*22.)*exp(-a.x*3.6))*smoothstep(.01,.12,vBig)*.9;
        float f=(core*1.5+halo+star)*(1.-smoothstep(.7,1.,r2));
        gl_FragColor=vec4(mix(vC,vec3(dot(vC,vec3(.4))),core*(.12+.5*smoothstep(.05,.4,vBig)))*f,1.);
      }`}));return c.frustumCulled=!1,c.renderOrder=2,c}var wS=(e,t,n)=>new P(e,t,n),TS=(e,t,n,r=.04,i=2)=>new fS(e,t,n,i,Math.min(r,e/2.05,t/2.05,n/2.05)),ES=(e,t,n,r=10)=>new Sl(e,t,n,r),eC=0xc9a58c,tC=8215138,nC=0xfff0dc,rC=7332036,iC=0xff8fc0,aC=2071984,oC=8019184,sC=1844336,cC=new F(1,.6,.24);function lC(e,t,n,r){let i=new El(1,12,34),a=i.getAttribute(`position`);for(let t=0;t<a.count;t++){let n=a.getY(t)*.5+.5,i=.255*Math.max(0,Math.sin(Math.PI*z(.1+n*.9)))**(r?.5:.72),o=Math.hypot(a.getX(t),a.getZ(t))||1,s=a.getX(t)/o,c=a.getZ(t)/o,l=Math.min(1,o*3);a.setXYZ(t,Math.sign(s)*Math.abs(s)**.8*i*l,n*e,Math.sign(c)*Math.abs(c)**.7*.036*l+.1*(Math.max(0,n-.62)/.38)**2+.03*(1-n)**3)}i.computeVertexNormals();let o=new F(t),s=new F(n);return new eS().addFaces(i,t=>r===0?Math.abs(t.y/e-.62)<.06||Math.abs(t.y/e-.48)<.025?s:o:r===1?t.y/e>.7||t.y/e<.16?s:o:Math.abs(t.x)<.075&&t.y/e>.05&&t.y/e<.93?s:o,12).build()}function uC(){let e=new eS,t=new eS,n=x1(9),r=[],i=3.4,a=2.55,o=.62;for(let t=0;t<17;t++)e.add(TS(.42,.09,5.6,.03,1),new F(eC).multiplyScalar(R(n,.72,.98)),[-3.5+t*.44,.57,-.55]);for(let t of[-3.3,-1.1,1.1,3.3])for(let n of[-3.05,-.4,1.9])e.add(ES(.1,.12,1.5,9),tC,[t,-.19999999999999996,n]);e.add(TS(7.4,.16,.12),tC,[0,.42,-3.28]);for(let t=0;t<3;t++)e.add(TS(1.7,.08,.4,.03,1),eC,[-2.1,.46-t*.2,-3.55-t*.36]);for(let t of[-2.9,-1.3])e.add(TS(.09,.26,1.75,.03,1),tC,[t,.2,-3.92],[-.507,0,0]);let s=e=>new F(rC).lerp(new F(e%5==2?0xbff4e2:aC),.12+.3*n()),c=(t,n,r,i,a,c)=>e.add(TS(.29,i-r,.09,.03,1),s(c),[t,o+(r+i)/2,n],[0,a,0]);for(let e=0;e<17;e++){let t=-2.5+(e+.5)*5/17;t>-.75&&t<2.1?(c(t,-1.7,0,1,0,e),c(t,-1.7,2.02,a,0,e)):t>-2.25&&t<-1.3?c(t,-1.7,2.05,a,0,e):c(t,-1.7,0,a,0,e),c(t,i/2,0,a,0,e+3)}for(let e=0;e<12;e++){let t=-1.7+(e+.5)*i/12;c(-2.5,t,0,a,Math.PI/2,e),c(2.5,t,0,a,Math.PI/2,e+1)}for(let[t,n]of[[-2.5,-1.7],[2.5,-1.7],[-2.5,i/2],[2.5,i/2]])e.add(TS(.2,2.65,.2,.05),nC,[t,1.895,n]);e.add(TS(3.2,.09,.62,.04),nC,[.68,1.65,-1.7-.16]),e.add(TS(3.1,.12,.16),nC,[.68,2.65,-1.73]),e.add(TS(.12,1.1,.16),nC,[-.82,2.14,-1.73]),e.add(TS(.12,1.1,.16),nC,[2.18,2.14,-1.73]),e.add(TS(.95,2.02,.08,.04),iC,[-1.78,1.6400000000000001,-1.68]),e.add(new El(.05,8,6),nC,[-1.45,1.62,-1.75]),t.add(new bl(2.95,1,.02),e=>cC.clone().multiplyScalar(.7+.9*Math.exp(-(((e.x-.7)/.9)**2)-((e.y-o-1.9)/.6)**2)),[.68,2.14,-1.2]),e.add(TS(2.9,.05,.2),3806256,[.68,1.92,-1.7+.36]);for(let t=0;t<9;t++)e.add(t%3?ES(.045,.055,R(n,.16,.28),8):new El(.085,10,8),[2363452,3872080,1190492][t%3],[-.55+t*.31,2.06,-1.7+.34]);for(let t=0;t<12;t++)e.add(TS(.285,.05,1.5,.024,1),t%2?nC:iC,[-.89+t*.285,2.64,-2.48],[-.3,0,0]);for(let t=0;t<12;t++)e.add(new El(.142,9,6,0,Math.PI*2,Math.PI/2,Math.PI/2),t%2?nC:iC,[-.89+t*.285,2.42,-3.19],[0,0,0],[1,.8,.25]);for(let t of[-.95,2.3])e.add(ES(.03,.03,1.8,8),nC,[t,1.52,-3.15]);for(let t=0;t<3;t++){let n=1-t*.27,r=3.19+t*.46,i=[[1,-.16],[1.02,-.05],[.93,.13],[.68,.48],[.4,.84]],a=[],o=[];for(let e=0;e<i.length;e++)for(let r=0;r<=72;r++){let s=r/72*Math.PI*2,c=Math.cos(s),l=Math.sin(s),u=(Math.abs(c)**5+Math.abs(l)**5)**-.2,d=e<2?.05*Math.sin(r*2.7+t)+.05*Math.sin(r*7.1):.02*Math.sin(r*2.7+t);if(a.push(c*u*(3.15*n)*i[e][0],i[e][1]*1.05+d*(e<2?1:.4),l*u*(2.35*n)*i[e][0]),e<i.length-1&&r<72){let t=e*73+r;o.push(t,t+72+1,t+1,t+1,t+72+1,t+72+2)}}let s=a.length/3;a.push(0,1.02,0);for(let e=0;e<72;e++)o.push((i.length-1)*73+e,s,(i.length-1)*73+e+1);let c=new es;c.setAttribute(`position`,new I(new Float32Array(a),3)),c.setIndex(o),c.computeVertexNormals();let l=new F(6963036),u=new F(0xd8c3b4);e.add(c,e=>l.clone().lerp(u,z((e.y-r+.16)*1.5)*(.75+.25*Math.sin(Math.atan2(e.z,e.x)*60))),[0,r,0])}e.add(new xl(.16,1.5,4,10),0xd8c3b4,[0,5.03,0],[0,0,Math.PI/2]);for(let t of[.1,1.2])e.add(ES(.2,.2,.09,16),iC,[t,1.3399999999999999,-2.55]),e.add(ES(.035,.05,.7,8),nC,[t,.97,-2.55]),e.add(ES(.19,.21,.04,14),nC,[t,.64,-2.55]);e.add(lC(2.35,nC,oC,0),0xffffff,[2.95,o,-1.1],[.14,-1.35,0]),e.add(ES(.045,.06,3.5,8),nC,[-4.6,1.5,-4.3]);let l=(n,i,a,o)=>{let s=[];for(let e=0;e<=18;e++){let t=e/18;s.push(n.clone().lerp(i,t).add(wS(0,-a*4*t*(1-t),0)))}e.add(tS(s,s.map(()=>.012),4,!1),sC);for(let e=1;e<o;e++){let s=e/o,c=n.clone().lerp(i,s).add(wS(0,-a*4*s*(1-s)-.075,0));t.add(new El(.058,8,6),cC.clone().multiplyScalar(3),[c.x,c.y,c.z]),r.push(c)}};return l(wS(-4.6,3.2,-4.3),wS(-3,3.05,-2.35),.25,6),l(wS(-3,3.05,-2.38),wS(3,3.05,-2.38),.22,14),l(wS(3,3.05,-2.38),wS(5.6,3.3,-3.6),.25,8),e.add(ES(.045,.06,3.7,8),nC,[5.6,1.55,-3.6]),{lit:e.build(),glow:t.build(),lamps:[{p:wS(.7,2.07,-2.6),size:1}],bulbs:r}}function dC(){let e=new eS;return e.add(new bl(5,3.2,3.4),0,[0,1.6,0]),e.add(new Sl(.6,3.6,1.7,14),0,[0,4,0],[0,0,0],[1,1,.75]),e.add(new bl(7.4,.12,5.6),0,[0,.58,-.55]),e.add(ES(.05,.05,3.4,5),0,[-4.6,1.6,-4.3]),e.add(ES(.05,.05,3.4,5),0,[5.6,1.6,-3.6]),e.build()}function fC(){let e=new eS,t=2.35;for(let n of[-1.35,1.35])for(let r of[-1.25,1.25])e.add(ES(.085,.085,t,5),0,[n,t/2,r]);return e.add(new bl(3.5,.14,3.7),0,[0,t,-.25]),e.add(new bl(2.5,2.1,2.1),0,[0,3.45,.4]),e.add(new bl(3.6,.4,3.5),0,[0,4.75,.25]),e.add(new bl(1.15,.1,4.6),0,[0,t/2-.16,3.4],[.63,0,0]),e.build()}function pC(){let e=new eS,t=new eS;return e.add(tS([wS(0,-.5,0),wS(.05,.9,0),wS(0,2.5,.02),wS(.12,2.7,-.1),wS(.34,2.65,-.26)],[.055,.05,.04,.034,.026],7),eC),e.add(ES(.008,.008,.2,5),sC,[.33,2.55,-.25]),e.add(ES(.07,.07,.03,10),sC,[.33,2.4499999999999997,-.25]),e.add(ES(.06,.06,.03,10),sC,[.33,2.1,-.25]),t.add(new El(.185,14,10),e=>cC.clone().multiplyScalar(1.5+.35*Math.cos((e.y-2.15)*110)),[.33,2.275,-.25],[0,0,0],[1,.92,1]),{lit:e.build(),glow:t.build(),lamps:[{p:wS(.33,2.25,-.25),size:.6}],bulbs:[wS(.33,2.275,-.25)]}}function mC(){let e=new eS,t=new eS;e.add(ES(1.15,1.9,9.5,20),e=>new F(Math.sin(e.y*1.32+.6)>.35?iC:nC),[0,3.4,0]),e.add(ES(1.75,1.45,.4,20),nC,[0,8.3,0]),e.add(new El(1.15,18,8,0,Math.PI*2,0,Math.PI/2),oC,[0,9.9,0]),e.add(new El(.2,8,6),nC,[0,11.15,0]);for(let t=0;t<6;t++)e.add(ES(.07,.07,1.5,6),nC,[Math.cos(t*1.047)*.98,9.2,Math.sin(t*1.047)*.98]);return t.add(ES(.8,.8,1.35,14),cC.clone().multiplyScalar(2.6),[0,9.2,0]),{lit:e.build(),glow:t.build(),lamps:[],bulbs:[wS(0,9.2,0)]}}function hC(){let e=new eS,t=new eS,n=2.35,r=(t,r,i,a,o=-.8,s=n,c=.085)=>e.add(tS([wS(t,o,r),wS((t+i)/2,(o+s)/2,(r+a)/2),wS(i,s,a)],[c,c,c],9),nC);for(let e of[-1,1])for(let t of[-1,1])r(e*1.55,t*1.45,e*1.2,t*1.1);for(let e of[-1,1])r(-1.48,e*1.36,1.24,e*1.14,.5,2.2,.05),r(1.48,e*1.36,-1.24,e*1.14,.5,2.2,.05);for(let e of[-1,1])r(e*1.48,-1.36,e*1.24,1.14,.5,2.2,.05);e.add(TS(3.5,.14,3.7,.05),iC,[0,n,-.25]),e.add(TS(3.7,.12,.1),nC,[0,2.31,-2.12]),e.add(TS(2.5,1.15,2.1,.12,3),iC,[0,2.97,.4]),e.add(TS(2.56,.12,2.16,.05),nC,[0,3.55,.4]);for(let[t,n]of[[-1.16,-.56],[1.16,-.56],[-1.16,1.36],[1.16,1.36],[0,-.58],[-1.17,.4],[1.17,.4]])e.add(TS(.13,.95,.13,.05),nC,[t,4.03,n]);e.add(TS(2.3,.9,.05),2764700,[0,4.03,1.36]),t.add(new bl(2.2,.86,1.8),e=>cC.clone().multiplyScalar(.35+.7*Math.exp(-e.distanceToSquared(wS(0,4.35,.2))*1.4)),[0,4.03,.4]);let i=new bl(3.6,.13,3.5,16,1,16),a=i.getAttribute(`position`);for(let e=0;e<a.count;e++){let t=a.getX(e)/1.8,n=a.getZ(e)/1.75;a.setY(e,a.getY(e)+.52*(1-t*t)*(1-.35*n*n)-.05*n)}i.computeVertexNormals(),e.add(i,e=>new F(Math.abs(e.x)<.42?nC:rC),[0,4.550000000000001,.25]);for(let t of[-1.62,1.62]){for(let n of[-1.95,-1.15])e.add(ES(.045,.045,.95,8),nC,[t,2.85,n]);e.add(tS([wS(t,3.3,-2),wS(t,3.3,-.5)],[.05,.05],8),nC)}for(let t of[-.8,0,.8])e.add(ES(.04,.04,.95,8),nC,[t,2.85,-2]);e.add(tS([wS(-1.62,3.3,-2),wS(1.62,3.3,-2)],[.05,.05],8),nC),e.add(tS([wS(-1.62,2.85,-2),wS(1.62,2.85,-2)],[.035,.035],8),nC);let o=4.6,s=Math.asin(2.7/o),c=1.55+Math.cos(s)*o/2;e.add(TS(1.15,.1,o,.04),0xd9b8a8,[0,n/2-.16,c],[s,0,0]);for(let t=0;t<9;t++){let n=(t+.7)/9.4;e.add(TS(1.1,.05,.09,.02,1),tC,[0,2.39-n*2.7+.02,1.55+Math.cos(s)*o*n],[s,0,0])}return e.add(new eu(.3,.085,10,26),e=>new F(Math.sin(Math.atan2(e.y-n-.62,e.x-.75)*4)>0?nC:0xff5a9a),[.75,2.97,-.72]),e.add(ES(.03,.035,2.4,8),nC,[1.62,5.45,1.3]),t.add(new El(.09,10,8),cC.clone().multiplyScalar(4),[0,4.43,-1.2]),{lit:e.build(),glow:t.build(),lamps:[{p:wS(0,4.25,-1.25),size:.5}],bulbs:[wS(0,4.43,-1.2)]}}function gC(){let e=[],t=[];for(let n=0;n<=40;n++){let r=n/40,i=(r-.5)*4.3,a=Math.abs(r-.5)*2,o=Math.max(0,1-a**7)**.3125;for(let r=0;r<=44;r++){let s=r/44*Math.PI*2,c=Math.cos(s),l=Math.sin(s),u=.42,d=Math.sign(c)*Math.abs(c)**u,f=.36+.82*(1+Math.sign(l)*Math.abs(l)**u*B(.86,1,o)),p=z((f-1.05)/.95),m=.86-.13*p*p,h=i>0?.2*p*p:.05*p*p;if(e.push(i*(1-h*a*.5),f,d*m*(.02+.98*o)),n<40&&r<44){let e=n*45+r;t.push(e,e+1,e+44+1,e+1,e+44+2,e+44+1)}}}let n=new es;n.setAttribute(`position`,new I(new Float32Array(e),3)),n.setAttribute(`uv`,new I(new Float32Array(e.length/3*2),2)),n.setIndex(t),n.computeVertexNormals();let r=new eS,i=new eS;for(let e of[-1.32,1.28])for(let t of[-.74,.74])r.add(new eu(.235,.105,12,24),1380938,[e,.335,t]),r.add(ES(.2,.2,.13,20),nC,[e,.335,t],[Math.PI/2,0,0]),r.add(new El(.1,12,8),0xcfd6ff,[e,.335,t+Math.sign(t)*.05],[0,0,0],[1,1,.6]);for(let e of[2.13,-2.14])r.add(new xl(.065,1.45,4,10),nC,[e,.55,0],[Math.PI/2,0,0]);for(let e of[-.56,.56])r.add(new eu(.13,.028,8,20),nC,[2.08,.93,e],[0,Math.PI/2,0]),i.add(new El(.115,12,8),new F(1,.85,.55).multiplyScalar(.7),[2.07,.93,e],[0,0,0],[.45,1,1]);r.add(TS(3.7,.34,1.36,.1),920628,[0,.46,0]);for(let e of[-.95,.75]){r.add(TS(.05,.05,1.5),nC,[e,2.13,0]);for(let t of[-.66,.66])r.add(TS(.05,.2,.05),nC,[e,2.04,t])}return r.add(lC(2.9,nC,aC,2),0xffffff,[1.35,2.2,-.3],[0,Math.PI/2,Math.PI/2]),r.add(lC(2.5,0xffc4dd,oC,1),0xffffff,[1.2,2.2,.32],[0,Math.PI/2,Math.PI/2]),{body:n,extra:r.build(),glow:i.build()}}var _C=`
  vec3 q=vL; float ay=abs(q.z);
  float belt=1.18-.62*pow(smoothstep(1.2,2.15,q.x),1.5)*(1.-smoothstep(.0,.72,ay)); // the V on the nose
  float aa=max(fwidth(q.x)+fwidth(q.y)+fwidth(q.z),.004);
  vec3 lowC=vec3(.03,.50,.55),topC=vec3(1.,.90,.76);
  base=mix(lowC,topC,smoothstep(-aa,aa,q.y-belt));
  float trim=1.-smoothstep(.014,.014+aa,abs(q.y-belt)); base=mix(base,vec3(1.,.95,.9),trim);
  gloss=.62;
  #define RB(p,c,h,r) (length(max(abs((p)-(c))-(h)+(r),0.))-(r))
  float side=step(.5,abs(N.z)); float win=9.;
  for(int i=0;i<4;i++){ float cx=-1.50+float(i)*.93; win=min(win,RB(q.xy,vec2(cx,1.52),vec2(.39,.215),.09)); }
  win=mix(9.,win,side);
  float endW=RB(vec2(abs(q.z),q.y),vec2(.355,1.53),vec2(.31,.225),.09); endW=max(endW,1.7-abs(q.x)); if(side<.5) win=min(win,endW);
  float glass=1.-smoothstep(-aa,aa,win); float seal=(1.-smoothstep(.02,.02+aa,abs(win)))*.8;
  float door=min(abs(q.x-.98),min(abs(q.x-.06),abs(q.x+.86))); door=(1.-smoothstep(.006,.006+aa,door))*side*step(.62,q.y)*step(q.y,1.8); base*=1.-door*.5;
  base=mix(base,vec3(1.),seal*(1.-glass)); base=mix(base,vec3(.012,.02,.16),glass); gloss=mix(gloss,1.,glass);
  base*=mix(.35,1.,smoothstep(.40,.62,q.y));
  for(int i=0;i<2;i++){ float wx=i==0?-1.32:1.28; float wd=length(q.xy-vec2(wx,.36)); base*=mix(1.,smoothstep(.37,.42,wd),side); }
`;function vC(e,t,n){let r=x1(e),i=new eS,a=[],o=[],s=R(r,-.22,.22);for(let r=0;r<=14;r++){let i=r/14;a.push(wS((i-.5)*t,n*.55+.05*t*Math.abs(i-.4)**2*2+.03*Math.sin(i*9+e),s*t*Math.sin(i*2.7)+.04*Math.sin(i*13))),o.push(n*(1-.62*i)*(1+.1*Math.sin(i*17+e)))}let c=new F(4864618),l=new F(0xe4d2dc),u=e=>c.clone().lerp(l,z(e.y/(n*1.7)+.16*Math.sin(e.x*23+e.z*31)));i.add(tS(a,o,10),u);for(let e=0;e<3;e++){let n=4+e*3,s=a[n],c=R(r,.3,.85),l=e%2?1:-1,d=t*R(r,.14,.26),f=[],p=[];for(let e=0;e<=5;e++){let t=e/5;f.push(wS(s.x+d*.7*t,s.y+d*c*t*(1-.25*t),s.z+l*d*.6*t+.03*Math.sin(t*6))),p.push(o[n]*.45*(1-.75*t))}i.add(tS(f,p,7),u)}return i.build()}function yC(e,t=5){let n=new wl(1,t),r=n.getAttribute(`position`),i=new P,a=x1(e*101),o=Array.from({length:11},(e,t)=>{let n=1-2*(t+.5)/11,r=Math.sqrt(1-n*n),i=t*2.39996+R(a,-.5,.5);return{n:wS(Math.cos(i)*r,n,Math.sin(i)*r),d:R(a,.72,1.02)}});for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t).normalize();let n=0;for(let e of o)n+=(Math.max(0,i.dot(e.n))/e.d)**9;let a=n**(-1/9)*(1+.05*c9(i.x*2+e,i.z*2+i.y*1.4));r.setXYZ(t,i.x*a,i.y*a*.74,i.z*a*.86)}let s=new Float32Array(r.count*3),c=new Map,l=e=>`${r.getX(e).toFixed(3)},${r.getY(e).toFixed(3)},${r.getZ(e).toFixed(3)}`,u=new P,d=new P,f=new P;for(let e=0;e<r.count;e+=3){u.fromBufferAttribute(r,e),d.fromBufferAttribute(r,e+1).sub(u),f.fromBufferAttribute(r,e+2).sub(u),d.cross(f);for(let t=0;t<3;t++){let n=l(e+t),r=c.get(n);r?r.add(d):c.set(n,d.clone())}}for(let e=0;e<r.count;e++){let t=c.get(l(e)).clone().normalize();s.set([t.x,t.y,t.z],e*3)}return n.setAttribute(`normal`,new I(s,3)),n}function bC(e){return E4(e,{color:6969512,gloss:.07,rim:.42,wrap:.4,uniforms:{uSandDry:e.u.uSandDry},surface:`vec3 rk=texture2D(uNoise,vW.xz*.21+vW.y*.13).rga; base=mix(uShadow*.5+vec3(.01,.004,.02),uSandDry*.55+vec3(.10,.05,.10),smoothstep(-.2,.95,N.y+(rk.x-.5)*1.1)*.8);
      float moss=smoothstep(.55,.9,N.y+(rk.z-.5)*1.4)*.6; base=mix(base,vec3(.02,.26,.13),moss); base*=mix(.42,1.,smoothstep(0.,.3,uStars)); N=normalize(N+vec3(rk.x-.5,0.,rk.z-.5)*.22);`})}function xC(e,t){return new lu({uniforms:{...e.u,uLampOn:t},vertexColors:!0,vertexShader:`varying vec3 vC,vP; void main(){ vC=color.rgb; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vC,vP; uniform float uLampOn; uniform vec3 uAmbient; void main(){ gl_FragColor=vec4(vC*mix(.16,1.,uLampOn)+uAmbient*.10*(1.-uLampOn),1.); }`})}function SC(e,t,n){let r=new es,i=new Float32Array(n.length*3),a=new Float32Array(n.length);n.forEach((e,t)=>{i.set([e.p.x,e.p.y,e.p.z],t*3),a[t]=e.size}),r.setAttribute(`position`,new I(i,3)),r.setAttribute(`size`,new I(a,1));let o=new ml(r,new lu({uniforms:{...e.u,uLampOn:t},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float size; varying float vS; uniform vec2 uRes; void main(){ vec4 q=viewMatrix*vec4(position,1.); vS=1.; q.xyz*=1.-min(.35,.5/length(q.xyz)); gl_Position=projectionMatrix*q; float px=size*projectionMatrix[1][1]*uRes.y*.5/max(.5,-q.z); gl_PointSize=clamp(px,uRes.y/90.,uRes.y*.7); vS=min(1.,.25+px/(uRes.y/90.)*.75); }`,fragmentShader:`varying float vS; uniform float uLampOn; void main(){ vec2 d=(gl_PointCoord-.5)*2.; float r=length(d); if(r>1.) discard; float f=pow(1.-r,2.6)*.55+exp(-r*r*40.)*.5; gl_FragColor=vec4(vec3(1.,.50,.18)*f*uLampOn*vS,1.); }`}));return o.frustumCulled=!1,o.renderOrder=12,o}function CC(e,t,n,r=n.geometry){let i=new lu({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:2,stencilWrite:!0,stencilRef:1,stencilFunc:517,stencilZPass:7681,uniforms:{...e.u,uHeights:t},vertexShader:`
      uniform vec3 uSunDir; uniform float uTime; varying float vD; varying vec3 vP;
      ${hS}
      void main(){
        vec3 transformed=position;
        vec4 wp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wp=instanceMatrix*wp;
        #endif
        wp=modelMatrix*wp; vec3 L=normalize(vec3(uSunDir.x,max(uSunDir.y,.36),uSunDir.z));
        float t=max(wp.y-sandY(wp.xz),0.)/L.y; for(int i=0;i<5;i++) t=mix(t,max(wp.y-sandY(wp.xz-L.xz*t),0.)/L.y,.7);
        vec2 g=wp.xz-L.xz*t; vD=t; vP=vec3(g.x,sandY(g)+.02,g.y);
        vec3 q=cameraPosition+(vP-cameraPosition)*.994; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
      }`,fragmentShader:`uniform vec3 uShadow; uniform float uStars; varying float vD; varying vec3 vP; void main(){ float a=.60*(1.-smoothstep(3.,26.,vD)*.75)*(1.-smoothstep(150.,300.,distance(vP,cameraPosition))); gl_FragColor=vec4(uShadow*.30,a); }`}),a;if(n instanceof nl){let e=new nl(r,i,n.count);e.instanceMatrix=n.instanceMatrix,a=e}else a=new rc(r,i),a.matrixAutoUpdate=!1,n.updateMatrixWorld(!0),a.matrix.copy(n.matrixWorld);return a.frustumCulled=!1,a.renderOrder=0,a}var wC=[[0,.055],[9,.055],[12,.1],[15.5,.075],[19,-.012],[27,-.012],[34,.03],[56,.045],[66,.1],[92,.09],[118,0],[150,.01],[400,.02]],TC=.25,EC=new Float32Array(1600);for(let e=1,t=0;e<EC.length;e++){let n=(e-.5)*TC;for(;t<wC.length-2&&n>wC[t+1][0];)t++;let[r,i]=wC[t],[a,o]=wC[t+1];EC[e]=EC[e-1]+(i+(o-i)*V(r,a,n))*TC}var ew=e=>{let t=z(e/TC,0,EC.length-1.01),n=t|0;return EC[n]+(EC[n+1]-EC[n])*(t-n)};function tw(e,t){let n=e+14*c9(e*.013,t*.02+4),r=t+9*c9(e*.017+8,t*.015),i=c9(n*.021+3.1,r*.042),a=c9(n*.05+11,r*.09),o=1-Math.sqrt(i*i+.003);return o*o*o*7+a*.9}function nw(e,t){let n=(t,n)=>{if(n<=0)return-e.depth(t,-n);let r=(5*c9(t*.017,2.5)+2.2*c9(t*.047,9.5))*V(5,16,n),i=ew(Math.max(n+r,n*.6)),a=V(9,26,n);i+=a*(.85*c9(t*.031,n*.048)+.3*c9(t*.08+5,n*.11)),i+=V(5,12,n)*(1-V(16,24,n))*.16*c9(t*.075,3.3);let o=V(165,290,Math.abs(t))*V(2,40,n);i+=o*6;let s=V(54,88,n+9*c9(t*.02,7.7));return s>0&&(i+=s*tw(t,n)),i},r=t.map(e=>n(e.x,e.z));return(e,i)=>{let a=n(e,i);for(let n=0;n<t.length;n++){let o=t[n],s=Math.hypot(e-o.x,i-o.z);s<o.r*2.4&&(a+=(r[n]-a)*(1-V(o.r,o.r*2.4,s)))}return a}}var rw=class e{xs;zs;shape;y;nrm;constructor(e,t,n){this.xs=e,this.zs=t,this.shape=n;let r=e.length,i=t.length;this.y=new Float32Array(r*i),this.nrm=new Float32Array(r*i*3);for(let a=0,o=0;a<i;a++)for(let i=0;i<r;i++,o++)this.y[o]=n(e[i],t[a]);for(let n=0,a=0;n<i;n++)for(let o=0;o<r;o++,a++){let s=Math.max(0,o-1),c=Math.min(r-1,o+1),l=Math.max(0,n-1),u=Math.min(i-1,n+1),d=(this.y[n*r+c]-this.y[n*r+s])/(e[c]-e[s]),f=(this.y[u*r+o]-this.y[l*r+o])/(t[u]-t[l]),p=Math.hypot(d,1,f);this.nrm[a*3]=-d/p,this.nrm[a*3+1]=1/p,this.nrm[a*3+2]=-f/p}}static find(e,t){let n=0,r=e.length-2;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}at(t,n){let{xs:r,zs:i,y:a}=this,o=r.length,s=e.find(r,t),c=e.find(i,n),l=z((t-r[s])/(r[s+1]-r[s])),u=z((n-i[c])/(i[c+1]-i[c])),d=a[c*o+s],f=a[c*o+s+1],p=a[(c+1)*o+s],m=a[(c+1)*o+s+1];return l+u<=1?d+(f-d)*l+(p-d)*u:m+(p-m)*(1-l)+(f-m)*(1-u)}normalAt(e,t,n=.6){let r=(this.at(e+n,t)-this.at(e-n,t))/(2*n),i=(this.at(e,t+n)-this.at(e,t-n))/(2*n),a=Math.hypot(r,1,i);return[-r/a,1/a,-i/a]}index(){let e=this.xs.length,t=this.zs.length,n=new Uint32Array((e-1)*(t-1)*6),r=0;for(let i=0;i<t-1;i++)for(let t=0;t<e-1;t++){let a=i*e+t,o=a+1,s=a+e,c=s+1;n[r++]=a,n[r++]=s,n[r++]=o,n[r++]=o,n[r++]=s,n[r++]=c}return n}};function iw(e,t){let n=[e],r=e,i=e,a=t[0][1];for(let[e,o]of t){let t=a;for(;r<e-1e-6;){let a=t+(o-t)*z((r-i)/(e-i));r=r+a*1.5>e?e:r+a,n.push(r)}i=e,a=o}return n}var aw={x:30,z:60,yaw:.16},ow={x:-38,z:49,yaw:-.12},sw={x:47.5,z:64,yaw:.34},cw=[{x:aw.x,z:aw.z,r:5.5},{x:sw.x,z:sw.z,r:4},{x:ow.x,z:ow.z,r:4.5}],lw=[[21.5,63,-.5,1.12],[24,67.5,.35,.92],[38.2,66,-.25,1.2],[40.5,62,.7,.86],[34,71,.1,1.05],[55.5,67,-.5,1.1],[58,72,.4,.95],[16,71,.2,1],[-51,61,-.45,1.1],[-54.5,65,.5,.88],[-47,68,.05,1.18],[-26,70,.25,.95],[-30,74,-.6,1.15],[-66,72,-.2,1],[80,63,-.35,1.15],[84,67,.4,.95],[77,71,.05,1.05],[103,70,-.5,1],[118,61,-.2,1.2],[122.5,65,.55,.9],[147,57,-.55,1.1],[152,62,.15,1.2],[158,56,.6,.92],[176,50,-.2,1.1],[-88,66,.4,1.08],[-93,62,-.4,.9],[-108,71,.1,1.15],[-127,60,.5,1.15],[-132,64,-.35,.95],[-124,68,0,1.05],[-150,56,.45,1.2],[-156,60,-.2,.98],[-178,49,.3,1.12],[-183,54,-.5,.95]].map(([e,t,n,r])=>({x:e,z:t,yaw:n,size:r})),uw=[[-168,21,2.7,.4],[-172.5,26,1.7,2.1],[-164,27.5,.95,3],[-181,15,3.4,1.2],[-189,6,2.6,.2],[-196,-4,3.6,2.6],[170,24,2.3,1],[174.5,19,3.1,.1],[166.5,28.5,1.1,2.4],[184,9,3,2.8],[193,-2,3.8,.7],[-70,57,1.25,.6],[-72.4,58.6,.7,2.2],[92,55,1.4,1.9],[94.6,56.4,.75,.3],[12,66,1.1,1.4]],dw=[[-17,33,.35,3.6,.19],[64,30,-.5,4.4,.23],[-96,27,.15,5,.26],[121,36,.8,3.4,.17],[22.5,51.5,-.3,3,.2]],fw=[[20.6,53.2,.2,2.2,0xfff0dc,2071984,0],[21.7,53.7,-.12,2.55,9431252,0xfff0dc,1],[22.8,53.1,.3,1.95,0xff9cc8,0xfff0dc,2],[23.8,53.8,.02,2.75,9074943,0xfff0dc,2]],pw=`base*=.50+.12*smoothstep(0.,.3,uStars)-.12*smoothstep(.5,.95,uStars);`,mw=`float wg=texture2D(uNoise,vec2(vL.x*.22,vUv2.x*2.)).r*.65+texture2D(uNoise,vec2(vL.x*.6,vUv2.x*5.)).b*.35;
  base=mix(base*.62,base*vec3(1.45,1.25,1.12),smoothstep(.36,.60,wg)); base*=.62+.30*smoothstep(0.,.3,uStars);`,hw=[[-142,53,.3],[-112,56,-.4],[-82,57,.2],[-58,54.5,-.2],[-14,57,.5],[6,58.5,-.3],[70,57.5,.3],[97,59,-.5],[128,55.5,.1],[160,50,-.3]],gw={x:249,z:-186,yaw:0},_w=(e,t,n)=>({x:e.x+t*Math.cos(e.yaw)+n*Math.sin(e.yaw),z:e.z-t*Math.sin(e.yaw)+n*Math.cos(e.yaw)}),vw=[{..._w(aw,-1.6,-.4),r:2.9},{..._w(aw,1.6,-.4),r:2.9},{..._w(aw,-4.6,-4.3),r:.3},{..._w(aw,5.6,-3.6),r:.3},{..._w(ow,0,0),r:2.2},{..._w(ow,0,3.6),r:1.1},{..._w(sw,-1.2,0),r:1.15},{..._w(sw,0,0),r:1.15},{..._w(sw,1.2,0),r:1.15},...lw.map(e=>({x:e.x,z:e.z,r:.4})),...uw.map(([e,t,n])=>({x:e,z:t,r:n*1.05})),...dw.flatMap(([e,t,n,r,i])=>[-.36,-.12,.12,.36].map(a=>({..._w({x:e,z:t,yaw:n},a*r,0),r:i+r*.09}))),...fw.map(([e,t])=>({x:e,z:t,r:.35})),...hw.map(([e,t])=>({x:e,z:t,r:.2}))],yw=class{shared;group=new Si;terrain;wet=new _S;prints;lampOn;textures;heights;constructor(e,t){this.shared=e;let n=nw(t,cw),r=iw(-330,[[-190,4.5],[-170,2.1],[170,2.2],[190,2.2],[330,6]]),i=iw(-130,[[-60,6],[-12,2.4],[-3,.8],[16,.8],[55,1.4],[115,1.7],[215,6]]);i[i.reduce((e,t,n)=>Math.abs(t)<Math.abs(i[e])?n:e,0)]=0,this.terrain=new rw(r,i,n);let a=(e,t)=>this.terrain.at(e,t),o=(e,t)=>{let n=_w(e,t.x,t.z);return new P(n.x,a(e.x,e.z)+t.y,n.z)},s=uC(),c=hC(),l=gC(),u=[];for(let[e,t,n]of[[aw,s,.7],[ow,c,.4]])for(let r of t.lamps){let t=o(e,r.p);u.push(new mr(t.x,t.y,t.z,n))}{let e=o(aw,new P(-4,2.9,-3.9));u.push(new mr(e.x,e.y,e.z,.3))}let d=pC();for(let[e,t,n]of hw){let r=o({x:e,z:t,yaw:n},d.lamps[0].p);u.push(new mr(r.x,r.y,r.z,.42))}let f=gS(this.terrain),p=bS(e,this.wet.tex,this.occlusion(u),f);this.lampOn=p.uLampOn,this.textures=[f,p.uOcc.value,this.wet.tex],this.heights=p.uHeights,this.prints=new SS(this.terrain,p),this.group.add(xS(this.terrain,p),this.prints.mesh,CS(p),b9(e));let m=x1(31),h=[];for(let e=0;e<4e3&&h.length<112;e++){let e=R(m,-350,350),t=R(m,86,330),n=Math.max(p9(e,t),t<200&&Math.abs(e)<320?a(e,t):-9);n<4||n>62||m()>1.1-t/330||h.push({x:e,z:t,yaw:R(m,-1.2,1.2),size:R(m,.8,1.35)})}let g=cS(e,lw,h,a,(e,t)=>Math.max(p9(e,t),Math.abs(e)<325&&t<210?a(e,t):-9)),_=(e,t)=>cw.every(n=>Math.hypot(e-n.x,t-n.z)>n.r*1.05),v=lS(e,2300,a,(e,t)=>_(e,t)?Math.max(V(53,62,t)*(1-V(84,104,t)),V(135,175,Math.abs(e))*V(28,42,t)*(1-V(84,104,t))):0);this.group.add(...g.near,...g.far,v),g.near.forEach((t,n)=>this.group.add(CC(e,p.uHeights,t,g.shade[n])));let y=E4(e,{vertexColors:!0,gloss:.3,rim:.5,wrap:.55,uniforms:{uLampOn:this.lampOn},surface:pw,after:this.lampGlow(u)}),b=xC(e,this.lampOn),x=[],S=(t,n,r,i,o=a(r.x,r.z))=>{let s=new rc(t,n);s.position.set(r.x,o,r.z),s.rotation.y=r.yaw,this.group.add(s),i&&this.group.add(CC(e,p.uHeights,s,i))};for(let[e,t]of[[aw,s],[ow,c]]){S(t.lit,y,e,t===s?dC():fC()),t.glow&&S(t.glow,b,e,null);for(let n of t.bulbs)x.push({p:o(e,n),size:.75})}x.push({p:o(aw,new P(.68,2.15,-2)),size:4},{p:o(ow,new P(0,4.2,-1)),size:2.6}),S(l.body,E4(e,{gloss:.6,rim:.7,wrap:.5,surface:_C+pw}),sw,l.body),S(l.extra,y,sw,null),S(l.glow,b,sw,null);for(let[e,t,n]of hw){let r={x:e,z:t,yaw:n};S(d.lit,y,r,d.lit),S(d.glow,b,r,null),x.push({p:o(r,d.bulbs[0]),size:2.4})}let C=mC(),w=p9(gw.x,gw.z)-.4;S(C.lit,y,gw,null,w),S(C.glow,b,gw,null,w),x.push({p:new P(gw.x,w+9.2,gw.z),size:13});let T=new Cn,E=new P(0,1,0),D=new yr,O=E4(e,{vertexColors:!0,gloss:.08,rim:.4,wrap:.6,surface:mw}),ee=(t,n,r,i,a,o)=>{let s=new rc(t,n);s.position.set(r,i,a),s.quaternion.copy(o),this.group.add(s),this.group.add(CC(e,p.uHeights,s))};dw.forEach(([e,t,n,r,i],o)=>{let s=new P(...this.terrain.normalAt(e,t,1));ee(vC(o*5+3,r,i),O,e,a(e,t)-i*.25,t,new Cn().setFromUnitVectors(E,s).multiply(new Cn().setFromAxisAngle(E,n)))}),fw.forEach(([e,t,n,r,i,o,s])=>ee(lC(r,i,o,s),y,e,a(e,t)-r*.13,t,new Cn().setFromAxisAngle(E,n).multiply(new Cn().setFromAxisAngle(new P(0,0,1),n*.3))));let k=[1,2,3].map(e=>[yC(e),yC(e,3)]),te=bC(e);k.forEach(([t,n],r)=>{let i=uw.filter((e,t)=>t%3===r),o=new nl(t,te,i.length);i.forEach(([e,t,n,r],i)=>o.setMatrixAt(i,D.compose(new P(e,a(e,t)+n*.18,t),T.setFromAxisAngle(E,r),new P(n,n,n)).clone())),o.frustumCulled=!1,this.group.add(o,CC(e,p.uHeights,o,n))}),this.group.add(SC(e,this.lampOn,x))}lampGlow(e){return e.slice(0,3).map(e=>`{ vec3 d=vec3(${e.x.toFixed(2)},${e.y.toFixed(2)},${e.z.toFixed(2)})-vW; float r2=dot(d,d); col+=base*vec3(1.,.50,.19)*uLampOn*${(e.w*1.5).toFixed(2)}*(.25+.75*max(dot(N,normalize(d)),0.))/(1.+r2*.22)*exp(-r2*.006); }`).join(`
`)}occlusion(e){let t=new Float32Array(345600),n=new Uint8Array(691200),r=(e,n,r,i)=>{let a=Math.floor((e-r*2.2-pS.x0)/pS.w*960),o=Math.ceil((e+r*2.2-pS.x0)/pS.w*960),s=Math.floor((n-r*2.2-pS.z0)/pS.h*360),c=Math.ceil((n+r*2.2-pS.z0)/pS.h*360);for(let l=Math.max(0,s);l<Math.min(360,c);l++)for(let s=Math.max(0,a);s<Math.min(960,o);s++){let a=i*(1-V(.55,2.1,Math.hypot(pS.x0+(s+.5)/960*pS.w-e,pS.z0+(l+.5)/360*pS.h-n)/r));t[l*960+s]=1-(1-t[l*960+s])*(1-a)}};for(let e of lw)r(e.x,e.z,.55,.7),r(e.x,e.z-1.5,3,.22);for(let[e,t,n]of uw)r(e,t,n*1.12,.85);for(let[e,t,n,i,a]of dw)for(let o=-.45;o<=.45;o+=.1){let s=_w({x:e,z:t,yaw:n},o*i,0);r(s.x,s.z,a*1.7,.4)}for(let[e,t]of fw)r(e,t,.4,.6);for(let e=-3;e<=3;e+=1)for(let t=-2.4;t<=1.6;t+=1){let n=_w(aw,e,t);r(n.x,n.z,1,.45)}for(let e=-1.6;e<=1.7;e+=.8)for(let t of[-.4,.4]){let n=_w(sw,e,t);r(n.x,n.z,.75,.6)}for(let e of[-1.55,1.55])for(let t of[-1.45,1.45]){let n=_w(ow,e,t);r(n.x,n.z,.4,.6)}{let e=_w(ow,0,0);r(e.x,e.z,1.8,.35)}for(let r=0,i=0;r<360;r++)for(let a=0;a<960;a++,i++){let o=pS.x0+(a+.5)/960*pS.w,s=pS.z0+(r+.5)/360*pS.h,c=0;for(let t of e){let e=(o-t.x)**2+(s-t.z)**2;e<500&&(c+=t.w*1.7*Math.exp(-e*.012)/(1+e*.11))}n[i*2]=t[i]*255,n[i*2+1]=Math.min(1,c)*255}let i=new _c(n,960,360,k,u);return i.minFilter=i.magFilter=s,i.unpackAlignment=1,i.needsUpdate=!0,i}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&(t.geometry.dispose(),t.material.dispose(),e instanceof nl&&e.dispose())});for(let e of this.textures)e.dispose()}heightAt(e,t){return this.terrain.at(e,t)}footprint(e,t,n,r){this.prints.add(e,t,n,r)}update(e,t){this.wet.update(e,t),this.prints.update(e,this.wet),this.lampOn.value=V(.05,.6,this.shared.u.uStars.value)}};function bw(e){let t=(t,n)=>e.heightAt(t,-n)>.055*n+.004;return e=>{for(let n=12.5;n>-4;n-=.75)if(t(e,n)){let r=n,i=n+.75;for(let n=0;n<4;n++){let n=(r+i)/2;t(e,n)?r=n:i=n}return r}return-4}}var xw={x0:-256,w:512,s0:-14,h:256},Sw=`
uniform highp sampler2D uWaves;
vec4 waveSlice(float x,int slot){
  float f=clamp(x+256.,0.,510.999); int i=int(f); float t=f-float(i);
  return mix(texelFetch(uWaves,ivec2(i,slot),0),texelFetch(uWaves,ivec2(i+1,slot),0),t);
}
`,Cw=class{a;b;scene=new ra;cam=new md(-1,1,1,-1,0,1);mat;uniform;constructor(e,t){let n=()=>new gr(1024,512,{type:_,format:T,minFilter:s,magFilter:s,depthBuffer:!1});this.a=n(),this.b=n(),this.uniform={value:this.a.texture},this.mat=new lu({depthTest:!1,depthWrite:!1,uniforms:{uPrev:{value:null},uWaves:e,uNoise:t,uDt:{value:0},uTime:{value:0}},vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
        varying vec2 vUv; uniform sampler2D uPrev,uNoise; uniform float uDt,uTime;
        ${Sw}
        void main(){
          vec2 px=1./vec2(1024.,512.);
          float x=vUv.x*${xw.w}.+${xw.x0}., s=vUv.y*${xw.h}.+(${xw.s0}.);
          // Old foam wobbles slightly with the surface current so trails look alive.
          vec2 n=texture2D(uNoise,vec2(x,s)*.013+uTime*.004).ra-.5;
          vec4 p=texture2D(uPrev,vUv+n*px*uDt*5.);
          vec4 blur=(texture2D(uPrev,vUv+vec2(px.x,0.))+texture2D(uPrev,vUv-vec2(px.x,0.))+texture2D(uPrev,vUv+vec2(0.,px.y))+texture2D(uPrev,vUv-vec2(0.,px.y)))*.25;
          p=mix(p,blur,min(1.,uDt*.7));
          float fresh=p.r*exp(-uDt*.42), lace=p.g*exp(-uDt*.10);
          lace=max(lace,fresh*.88);
          for(int k=0;k<10;k++){
            vec4 w=waveSlice(x,k); if(w.y<.04||w.w<=.55) continue;
            float xi=w.x-s; float H=w.y;
            float bore=smoothstep(.85,1.05,w.w);
            float m=smoothstep(-1.6*H-1.,-.2*H,xi)*(1.-smoothstep(H*.9+.2,H*1.5+.6,xi))*bore;
            fresh=max(fresh,m*clamp(.12+H*1.15,0.,1.));
          }
          gl_FragColor=vec4(fresh,lace,0.,1.);
        }`});let r=new rc(new Tl(2,2),this.mat);r.frustumCulled=!1,this.scene.add(r)}update(e,t,n){let r=e.getRenderTarget();this.mat.uniforms.uPrev.value=this.a.texture,this.mat.uniforms.uDt.value=t,this.mat.uniforms.uTime.value=n,e.setRenderTarget(this.b),e.render(this.scene,this.cam),e.setRenderTarget(r),[this.a,this.b]=[this.b,this.a],this.uniform.value=this.a.texture}dispose(){this.a.dispose(),this.b.dispose(),this.mat.dispose()}clear(e){let t=e.getRenderTarget();for(let t of[this.a,this.b])e.setRenderTarget(t),e.clear();e.setRenderTarget(t)}},ww=`
${w4}

float backW(float H,float st){return mix(17.,3.2+2.3*H,st*.85);}
float frontW(float H,float st){return mix(17.,.4+.8*H,st);}
float crestY(float H){return .78*H;}
float troughY(float H,float st){return -.22*H*st;}
float frontLen(float H,float st){return frontW(H,st)*3.4+2.*H;}
float sech2(float x){float c=cosh(clamp(x,-12.,12.));return 1./(c*c);}
float plainY(float xi,float H,float st){
  if(xi<=0.) return crestY(H)*sech2(xi/backW(H,st));
  float f=frontW(H,st); float q=(xi-2.1*f)/(1.3*f+.4);
  return crestY(H)*sech2(xi/f)+troughY(H,st)*exp(-q*q);
}
vec2 cr2(vec2 a,vec2 b,vec2 c,vec2 d,float t){
  return .5*(2.*b+(c-a)*t+(2.*a-5.*b+4.*c-d)*t*t+(3.*b-a-3.*c+d)*t*t*t);
}
const float LIP_U=.36;
vec2 barrelPt(float u,float H,float st,float bb,float hol){
  float b=clamp(bb,0.,1.); float yc=crestY(H), yt=troughY(H,st);
  float tx=H*(.05+(.6+.75*hol)*pow(b,1.3)); float ty=yc-(yc-yt)*b*b;
  if(u<LIP_U){float q=u/LIP_U; return vec2(tx*q,yc-(yc-ty)*q*q);}
  float L=frontLen(H,st); float th=H*(.13+.05*(1.-b));
  vec2 p[7];
  p[0]=vec2(tx,ty); p[1]=vec2(tx*.62,yc-(yc-ty)*.38-th); p[2]=vec2(tx*.16+.02*H,yc-th*1.5);
  p[3]=vec2(H*(-.02-.13*hol*b),mix(yc,yt,.5)); p[4]=vec2(H*(.26+.1*b),yt+.13*H);
  p[5]=vec2(H*1.15+.3,yt*.95); p[6]=vec2(L,0.);
  float v=(u-LIP_U)/(1.-LIP_U)*6.; int i=int(min(5.,floor(v))); float t=v-float(i);
  return cr2(p[max(0,i-1)],p[i],p[i+1],p[min(6,i+2)],t);
}
vec2 borePt(float u,float H,float st){
  float L=frontLen(H,st); float R=H*1.2+.25;
  if(u<.6){float a=u/.6*1.5707963; return vec2(R*pow(max(sin(a),1e-5),.8),crestY(H)*pow(max(cos(a),0.),.7));}
  return vec2(mix(R,L,(u-.6)/.4),0.);
}
vec2 frontPt(float u,float H,float st,float b,float hol){
  float L=frontLen(H,st); float xi=L*(.35*u+.65*u*u);
  vec2 p=vec2(xi,plainY(xi,H,st));
  float k1=smoothstep(0.,.5,b), k2=smoothstep(.93,1.3,b);
  if(k1>0.) p=mix(p,barrelPt(u,H,st,b,hol),k1);
  if(k2>0.) p=mix(p,borePt(u,H,st),k2);
  return p;
}

${Sw}
uniform float uSheet[10];
uniform float uHollow,uChopA;
varying vec3 vW,vN; varying vec4 vWave; // vWave: H, st, b, height fraction
varying vec3 vFace; // u (<0 behind crest), arc length down the face, sheet flag
varying float vHole;
float chopY(vec2 p){ // p=(x,s); mirrors WaveField.chop
  float x=p.x,s=p.y,t=uTime;
  return uChopA*(sin(x*.31+s*.52+t*1.7)+.7*sin(-x*.53+s*.41+t*2.1)+.5*sin(x*.9-s*.35+t*2.7))*smoothstep(0.,25.,s);
}
// How strongly a wave's strip claims a spot. Steep waves beat gentle swells, so strips never overlap.
float stake(vec4 w,float s){float xi=w.x-s; return min(xi/(1.2*backW(w.y,w.z))+1.,1.-xi/frontLen(w.y,w.z))*(.1+w.z);}
// Blend of the waves around a point: H, steepness, breaking stage, height up the face.
vec4 waveMix(vec2 p,out float own,int k0){
  vec4 sum=vec4(0.,0.,0.,.35)*.004; float tot=.004; own=0.;
  for(int k=0;k<10;k++){ vec4 w=waveSlice(p.x,k); if(w.y<.01) continue;
    float xi=w.x-p.y,L=frontLen(w.y,w.z),bk=1.2*backW(w.y,w.z); float q=xi/(xi>0.?L*.8:bk);
    float f=w.y*exp(-q*q*2.); f*=f*(.3+w.z); float yt=troughY(w.y,w.z),yc=crestY(w.y);
    sum+=f*vec4(w.y,w.z,w.w,clamp((plainY(xi,w.y,w.z)-yt)/(yc-yt+.05),0.,1.)); tot+=f; if(k==k0) own=f; }
  own/=tot; return sum/tot;
}
float seaY(vec2 p,int skip){
  float y=chopY(p);
  for(int k=0;k<10;k++){ if(k==skip) continue; vec4 w=waveSlice(p.x,k); if(w.y>.01) y+=plainY(w.x-p.y,w.y,w.z); }
  return y;
}
`,Tw=`
${w4}

/**
 * Star-shaped glints on a surface, constant size on screen (the reel's sparkling snow).
 * p: surface position in metres, density: cells per metre, sizePx: radius of an average glint in pixels.
 */
vec3 glints(vec2 p,float density,float sizePx,vec3 view,float amount){
  vec2 g=p*density;
  mat2 J=mat2(dFdx(p),dFdy(p));
  float det=J[0][0]*J[1][1]-J[1][0]*J[0][1];
  if(abs(det)<1e-9) return vec3(0.);
  mat2 inv=mat2(J[1][1],-J[0][1],-J[1][0],J[0][0])/det;
  // Cells must stay bigger than a glint on screen, otherwise fade this layer out.
  float cellPx=1./(density*max(length(J[0]),length(J[1])));
  float vis=smoothstep(sizePx*.8,sizePx*2.6,cellPx);
  if(vis<=0.) return vec3(0.);
  vec2 id=floor(g); vec3 sum=vec3(0.);
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 c=id+vec2(i,j); vec3 r=hash32(c+density*17.);
    if(r.z>amount) continue;
    vec3 r2=hash32(c.yx+7.7+density);
    vec2 px=inv*((c+.15+.7*r.xy-g)/density);
    float big=pow(r2.x,9.);
    float s=sizePx*(.35+.4*r2.y+1.9*big);
    float tw=.5+.5*sin(6.283*(r2.z*9.+dot(view,r2*2.-1.)*7.)+uTime*(.6+r2.y*1.6));
    tw=pow(tw,5.);
    float q=length(px)/s;
    float core=exp(-q*q*5.);
    vec2 a=abs(px)/s;
    float star=exp(-a.x*7.)*exp(-a.y*1.5)+exp(-a.y*7.)*exp(-a.x*1.5);
    vec3 tint=r2.y<.45?vec3(1.):r2.y<.63?vec3(1.,.55,.85):r2.y<.8?vec3(1.,.86,.5):r2.y<.92?vec3(.55,1.,.86):vec3(.72,.62,1.);
    sum+=tint*(core*1.5+star*(.35+1.1*big))*tw;
  }
  return sum*vis;
}

uniform sampler2D uFoam,uBed;
uniform vec3 uDeep,uMid,uShallow,uGlow,uFoamCol,uFoamShade,uSandWet;
${o5}uniform float uWind; uniform vec4 uBody; uniform vec3 uWade;
varying vec3 vW,vN; varying vec4 vWave; varying vec3 vFace; varying float vHole;
void main(){
  #ifndef SHEET
  if(vHole>.3) discard;
  #else
  if(vHole>.03) discard; // another wave's strip owns this patch
  #endif
  if(onDeck(vW)) discard; // boards stay dry however the water twists under them
  float x=vW.x,s=-vW.z;
  vec3 toCam=cameraPosition-vW; float dist=length(toCam); vec3 V=toCam/dist;
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  bool under=cameraPosition.y<vW.y&&dot(V,N)<0.;
  float H=vWave.x,st=vWave.y,b=vWave.z,hf=clamp(vWave.w,0.,1.);
  float sheet=vFace.z, u=vFace.x;
  b+=(texture2D(uNoise,vec2(x,s)*.11).g-.42)*.34*smoothstep(.75,1.,b)*(1.-smoothstep(1.3,1.6,b)); // feather the edge of the whitewater
  float seam=1.-smoothstep(.72,.98,u); // the sheet hands over to the open ocean without a visible edge
  float front=sheet*smoothstep(-.02,.03,u)*seam;

  // Ripples: broad swirls plus fine texture, calmer far away to avoid shimmer.
  float near1=1./(1.+dist*.0035), near2=1./(1.+dist*.03), mid1=1./(1.+dist*.011), mid2=1./(1.+dist*.022), soft=smoothstep(10.,130.,dist);
  vec2 r0=texture2D(uNormals,vec2(x*.0085,s*.013)+vec2(.002,.006)*uTime).xy*2.-1.;
  vec2 p=vec2(x,s);
  vec2 r1=texture2D(uNormals,p*.031+vec2(.011,.016)*uTime).xy*2.-1.;
  vec2 r2=texture2D(uNormals,p*.083+vec2(-.018,.021)*uTime).xy*2.-1.;
  vec2 r3=texture2D(uNormals,p*.29+vec2(.03,-.04)*uTime).xy*2.-1.;
  float rough=mix(1.15,.75,clamp(uWind*.5+.5,0.,1.));
  // Rounded, pillowy swells carry the surface; the fine ripples only live close to the camera.
  vec3 pw1=texture2D(uPuffs,p*vec2(.030,.043)+r0*.03+vec2(.004,.011)*uTime).xyz, pw2=texture2D(uPuffs,p*vec2(.085,.12)+r1*.02+vec2(-.008,.017)*uTime).xyz;
  vec2 rip=r0*.55*near1+r1*.40*mid1+r2*.20*mid2+r3*.16*near2+(pw1.xy*2.-1.)*.20*mid1+(pw2.xy*2.-1.)*.13*mid2;
  float pillow=pw1.z*.6+pw2.z*.4;
  // On the face the texture is pulled up into long glassy streaks.
  vec2 fuv=vec2(x*.16,vFace.y*.030-uTime*.10);
  vec2 fr=texture2D(uNormals,fuv).xy*2.-1.; float streak=texture2D(uNoise,vec2(x*.16,vFace.y*.016-uTime*.07)).r*.5+texture2D(uNoise,vec2(x*.55,vFace.y*.022-uTime*.095)).r*.5;
  float faceK=front*smoothstep(.35,.9,st)*(1.-smoothstep(1.,1.3,b));
  rip=mix(rip,vec2(fr.x*.30,fr.y*.06)+rip*.35,faceK*.85);
  vec3 T=normalize(cross(N,vec3(0.,0.,1.))+vec3(1e-4,0.,0.)); if(T.x<0.) T=-T; vec3 B=normalize(cross(T,N)); if(B.z>0.) B=-B;
  vec3 n=normalize(N+(T*rip.x+B*rip.y)*.42*rough);

  float nv=max(dot(n,V),0.02);
  float fres=.025+.975*pow(1.-nv,4.6); fres*=mix(.86,.5,faceK);
  vec3 R=reflect(-V,n); R.y=abs(R.y)*.96+.02; R.y=mix(R.y,R.y*.55+.13,soft*(1.-.6*smoothstep(500.,1800.,dist))); R=normalize(R); // far water is a blur of many small mirrors
  vec3 refl=skyBase(R);

  // Body colour: shallow tint, darker troughs, light travelling through thin upper faces.
  vec4 bed=texture2D(uBed,vec2((x+256.)/512.,(s+14.)/256.));
  float depth=max(bed.r,0.)+vW.y;
  float shal=exp(-max(depth,0.)*.55)*(1.-smoothstep(150.,240.,s));
  float swirl=texture2D(uNoise,p*.011+r1*.02+uTime*.002).a*.6+texture2D(uNoise,p*.034+r2*.02).r*.4;
  vec3 body=mix(uDeep,uMid,clamp(.06+.30*n.y*nv+rip.y*.5+smoothstep(.40,.68,swirl)*.42,0.,1.));
  if(faceK>0.) pillow=mix(pillow,texture2D(uPuffs,vec2(x*.050,vFace.y*.022-uTime*.045)).z*.6+texture2D(uPuffs,vec2(x*.15,vFace.y*.05-uTime*.10)).z*.4,faceK*.85);
  float pk=mix(1.,.35,smoothstep(20.,160.,dist));
  body*=mix(1.,.66+.50*smoothstep(.12,.62,pillow),pk); body+=(uMid*.42+uGlow*.045)*smoothstep(.45,.86,pillow)*pk;
  body=mix(body,uShallow,shal*.62);
  body*=mix(1.,.62,bed.g*smoothstep(8.,30.,s)*(1.-smoothstep(120.,165.,s)));
  float back=.45+.55*pow(max(dot(-V,normalize(vec3(uSunDir.x,.12,uSunDir.z))),0.),2.);
  float swell=smoothstep(.15,.95,hf)*clamp(H*.55,0.,1.);
  float thin=pow(smoothstep(.18,1.,hf),1.5)*smoothstep(.25,.95,st)*clamp(.25+H*.55,0.,1.);
  float lipT=front*smoothstep(.12,.5,b)*(1.-smoothstep(.98,1.2,b))*(1.-smoothstep(.36,.62,u))*smoothstep(.0,.12,u);
  body+=uMid*swell*.35;
  body*=mix(1.,.50+.5*smoothstep(.05,.45,hf),faceK); // the foot of the face stays dark
  float st2=smoothstep(.34,.66,streak);
  vec3 glow=uGlow*(thin*(.40+.42*st2+.35*pow(hf,3.))*back*mix(.55,1.,front)+lipT*.75*back);
  glow+=uSun*.10*thin*pow(hf,4.)*st2*back;
  // Inside the tube: deep, with the opening's light catching the roof.
  float cave=front*smoothstep(.2,.7,b)*(1.-smoothstep(1.,1.2,b))*smoothstep(.38,.5,u)*(1.-smoothstep(.70,.92,u));
  float roof=front*smoothstep(.2,.6,b)*(1.-smoothstep(1.,1.2,b))*smoothstep(.36,.40,u)*(1.-smoothstep(.46,.60,u));
  body*=1.-.72*cave; glow*=1.-.80*cave; glow+=uGlow*roof*(.30+.8*st2)*back+uMid*cave*.35*st2;
  vec3 col=mix(body+glow,refl,fres);

  // Moon or sun on the water.
  float sp=max(dot(R,uSunDir),0.);
  col+=uSun*(pow(sp,900.)*2.6+pow(sp,90.)*.16)*(1.-cave)*(1.-.85*faceK);
  float track=pow(max(dot(normalize(R+vec3(0.,.0,0.)),uSunDir),0.),14.);
  vec3 gl=glints(p,2.6,3.6,V,.40)+glints(p+3.,1.1,5.5,V,.36)+glints(p+9.,.3,9.,V,.34)+glints(p+5.,5.5,2.3,V,.34)*.8;
  col+=gl*uSparkle*(track*1.7+thin*.8+.12*smoothstep(.45,.65,swirl)+.12*smoothstep(.5,.85,pillow)+.04)*(1.-smoothstep(120.,420.,dist));

  // Foam: thick where fresh, breaking up into lace as it ages.
  vec2 fm=texture2D(uFoam,vec2((x+256.)/512.,(s+14.)/256.)).rg;
  if(abs(x)>255.||s>241.) fm=vec2(0.);
  float lace=texture2D(uNoise,p*.085+r1*.012).g*.6+texture2D(uNoise,p*.23+r2*.02).g*.4;
  float grain=texture2D(uNoise,p*.37).b;
  if(faceK>0.){ float l2=texture2D(uNoise,vec2(x*.13,vFace.y*.04-uTime*.11)).g; lace=mix(lace,l2,faceK*.8); }
  float air=front*(1.-smoothstep(.92,1.05,b))*smoothstep(.0,.1,b);
  fm*=1.-air; // no floating foam on a face that is still throwing
  float f=pow(max(fm.r,0.),1.35);
  float ankle=1.-smoothstep(.35,.95,H); // small waves crumble instead of throwing
  float bore=sheet*smoothstep(.84-.6*ankle,1.0-.45*ankle,b)*smoothstep(-.80,-.05,u)*(1.-smoothstep(.57,.92,u));
  // The falling edge of the lip: torn into fingers, white on top, lit through from behind underneath.
  float lipOn=front*smoothstep(.06,.30,b)*(1.-smoothstep(.90,1.05,b));
  float dm=u<.36?(.36-u)*3.6:(u-.36)*3.9; // rough distance to the edge, in wave heights
  float teeth=texture2D(uNoise,vec2(x*.085,dm*.16-uTime*.10)).g*.62+texture2D(uNoise,vec2(x*.24+.3,dm*.42-uTime*.22)).g*.38;
  float torn=lipOn*smoothstep(.42,.72,b)*max(0.,teeth-.47)*.75; // only once the lip hangs free of the face
  if(u>.36) torn*=1.3; // the underside tears back a little further, so it never shows past the foam
  float rip1=1.; if(torn>.0){ float fw=max(fwidth(dm)*1.4,.012); rip1=smoothstep(torn-fw,torn+fw,dm); if(rip1<.04) discard; }
  float tip=lipOn*(u<.362?1.-smoothstep(.04,.24+.85*b*teeth,dm-torn):1.-smoothstep(.02,.14+.22*teeth,dm-torn));
  float under2=lipOn*smoothstep(.358,.364,u)*(1.-smoothstep(.05,.62,dm));
  float feather=sheet*smoothstep(.86,1.,st)*(1.-smoothstep(1.,1.1,b))*(1.-smoothstep(.02,.13,abs(u-.03)))*.55;
  col=mix(col,uGlow*(.34+.5*st2)*(.5+.5*back)+uFoamCol*.10,under2*.8*(1.-.6*smoothstep(.0,.25,.25-dm)));
  float cover=max(max(f*1.05,bore*1.25),max(tip*1.1,feather));
  // Water piles up white against legs standing in it.
  if(uWade.z>0.){ vec2 wd=vec2(x,-s)-uWade.xy; float wr=length(wd)+(lace-.45)*.30; cover=max(cover,uWade.z*max(exp(-pow((wr-.33)/.12,2.))*1.25,exp(-pow((wr-.72-.10*sin(uTime*1.7))/.07,2.))*.62)); }
  float thick=smoothstep(.0,.40,cover*1.42-1.06+lace*.80+grain*.20);
  float lt=1.02-fm.g*.70; float old=smoothstep(lt,lt+.26,lace)*(.25+.45*fm.g)*smoothstep(.02,.15,fm.g)*(.25+.65*smoothstep(.36,.6,texture2D(uNoise,p*.012+.4).r))*(1.-smoothstep(.8,1.,cover));
  float edge=1.-smoothstep(.03,.34,depth); // shoreline lace
  float shoreF=smoothstep(.92,1.25,lace+edge*.50+fm.g*.2)*edge;
  float fa=clamp(max(max(thick,old),shoreF*.9),0.,1.);
  float wallK=bore*(1.-smoothstep(.54,.62,u)); // the standing part; the apron in front of it is flat foam
  // Whitewater is lit like piles of cotton: bright round tops, saturated blue creases.
  vec2 pf=mix(p*.16,vec2(x*.16,(sheet>.5&&u>0.?vFace.y*.17-uTime*.20:s*.16)),wallK);
  vec3 pu1=texture2D(uPuffs,pf).xyz, pu2=texture2D(uPuffs,pf*2.7+.37).xyz, pu3=texture2D(uPuffs,pf*7.3+.11).xyz;
  float lay=(1.-wallK*smoothstep(-.02,.22,u))*smoothstep(.10,.6,cover)*(1.-.8*max(tip,min(1.,feather*2.))); // the churned water left behind the crest, seen from the drone
  vec2 bump=(pu1.xy*2.-1.)*1.15+(pu2.xy*2.-1.)*.6+(pu3.xy*2.-1.)*.22*near2;
  float ph=pu1.z*.50+pu2.z*.32+pu3.z*.18; float big=texture2D(uPuffs,vec2(x*.043,pf.y*.33)).z;
  vec3 fn=normalize(N+(T*bump.x+B*bump.y)*mix(.8,1.7,max(bore,lay)));
  float fl=clamp(dot(fn,normalize(uSunDir+vec3(0.,.55,0.)))*.66+.20,0.,1.);
  float ao=mix(.9,.45+.55*smoothstep(-.1,.7,hf),bore)*mix(1.,smoothstep(.02,.5,ph),.55)*mix(1.,.72+.42*big,bore); ao=max(ao,.55*tip);
  float lum=clamp(fl*.95+ph*.25,0.,1.)*ao;
  float roll=texture2D(uPuffs,vec2(x*.05,s*.075)).z; // broad billows
  float soft1=pu1.z*.62+pu2.z*.30+pu3.z*.08; float lumL=.34+(soft1-.5)*1.25+(fl-.72)*.75+(roll-.5)*.8+(lace-.5)*.12+.16*smoothstep(.6,1.05,hf);
  // The wall of whitewater facing the beach: stacked, tumbling billows, each with its own lit top and deep underside.
  float wk=wallK*smoothstep(.0,.15,u);
  vec2 q1=vec2(x*.105+texture2D(uNoise,vec2(x*.02,uTime*.03)).r*.35,u*1.15-uTime*.17), q2=vec2(x*.26+.4,u*2.7-uTime*.29), q3=vec2(x*.7+.1,u*6.5-uTime*.5);
  float t1=texture2D(uPuffs,q1).z,t2=texture2D(uPuffs,q2).z,t3=texture2D(uPuffs,q3).z;
  float lit1=t1-texture2D(uPuffs,q1-vec2(.0,.085)).z, lit2=t2-texture2D(uPuffs,q2-vec2(.0,.10)).z; // bright where a billow faces up
  float wall=.40+lit1*.75+lit2*.55+(t1-.5)*.55+(t2-.5)*.40+(t3-.5)*.38+.20*smoothstep(.34,.02,u)-.16*smoothstep(.30,.52,u);
  lum=mix(lum,clamp(wall,0.,1.),wk);
  lum=mix(lum,clamp(lumL,0.,1.),lay);
  vec3 fmid=uFoamShade*1.1+uFoamCol*.30;
  vec3 foam=mix(uFoamShade*.8,fmid,smoothstep(.0,mix(.20,.42,max(lay,wk)),lum)); foam=mix(foam,uFoamCol,smoothstep(mix(.12,.28,max(lay,wk)),mix(.52,.98,max(lay,wk)),lum+.25*tip));
  foam*=.80+.15*dot(uSun,vec3(.333))*fl; foam=mix(foam,foam*(uAmbient*.5+.66),.35);
  foam*=1.+max(lay,wk)*(.30*smoothstep(.50,.95,lum)-.08); foam=mix(foam,uFoamShade*.55,cave*.6);
  col=mix(col,foam,fa);

  if(under){ // looking up at the surface from below
    float win=smoothstep(.55,.85,abs(dot(V,N)));
    col=mix(uMid*.55+uGlow*.12,skyBase(vec3(V.x*-.4,1.,V.z*-.4))*.7+uGlow*.7+uSun*.35,win)+(uGlow*.22+foam*.14)*fa; { float zen=abs(V.y); col+=(uGlow*.55+uSun*.45+.18)*(pow(zen,14.)*1.1+pow(zen,60.)*.9)*(1.-.35*fa)*(.75+.5*swirl); } // the light to swim for
  }
  col=applyHaze(col,vW);
  float alpha=smoothstep(.0,.16,depth+fa*.05); alpha=max(alpha*mix(.72,1.,smoothstep(.1,1.1,depth)),fa*smoothstep(-.02,.04,depth));
  // Clear water around the player, so a body under the surface reads as a body.
  vec3 bd=vW-uBody.xyz; alpha*=1.-uBody.w*exp(-dot(bd.xz,bd.xz)*.42)*(1.-fa)*(1.-fres*.7);
  alpha*=rip1; if(alpha<.01) discard;
  gl_FragColor=vec4(col,under?exp(-dist*dist*.018):alpha);
}
`,Ew=class{shared;field;group=new Si;foam;waveTex;bedTex;uniforms;sheets;constructor(e,t,n=`high`){this.shared=e,this.field=t,this.waveTex=new _c(t.tex,512,10,T,g),this.waveTex.minFilter=this.waveTex.magFilter=i;let r={value:this.waveTex};this.foam=new Cw(r,e.u.uNoise),this.bedTex=this.makeBed(),this.uniforms={...e.u,uWaves:r,uFoam:this.foam.uniform,uBed:{value:this.bedTex},uSheet:{value:Array(10).fill(0)},uHollow:{value:t.session.hollow},uWind:{value:t.session.wind},uChopA:{value:.035+.05*Math.max(0,-t.session.wind)},uFocusX:{value:0},uBody:{value:new mr(0,0,0,0)},uWade:{value:new P}},this.group.add(this.makeGrid(n)),this.sheets=this.makeSheets(n),this.group.add(this.sheets)}makeBed(){let e=new Float32Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=xw.x0+(n+.5)/256*xw.w,i=xw.s0+(t+.5)/256*xw.h,a=(t*256+n)*4;e[a]=this.field.bed.depth(r,i),e[a+1]=this.field.session.rip?Math.min(1,this.field.bed.ripCurrent(r,60)/this.field.session.rip.speed):0,e[a+3]=1}let t=new _c(e,256,256,T,g);return t.minFilter=t.magFilter=s,t.needsUpdate=!0,t}makeGrid(e){let t=e===`high`?1:.6,n=[],r=[],i=Math.round(330*t),a=Math.round(300*t);for(let e=0;e<=i;e++){let t=e/i*2-1;n.push(t*210+Math.sign(t)*5200*Math.abs(t)**9)}for(let e=0;e<=a;e++){let t=e/a;r.push(-13+t*255)}for(let e=1;e<=90;e++)r.push(242+6*e+5200*(e/90)**4);let o=new Float32Array(n.length*r.length*3),s=new Uint32Array((n.length-1)*(r.length-1)*6),c=0;for(let e of r)for(let t of n)o[c++]=t,o[c++]=0,o[c++]=-e;c=0;for(let e=0;e<r.length-1;e++)for(let t=0;t<n.length-1;t++){let r=e*n.length+t,i=r+1,a=r+n.length,o=a+1;s[c++]=r,s[c++]=i,s[c++]=a,s[c++]=i,s[c++]=o,s[c++]=a}let l=new es;l.setAttribute(`position`,new I(o,3)),l.setIndex(new I(s,1));let u=new rc(l,new lu({uniforms:this.uniforms,side:2,transparent:!0,vertexShader:`
        ${ww}
        void main(){
          vec2 p=vec2(position.x,-position.z);
          float y=chopY(p),yx=chopY(p+vec2(.4,0.)),ys=chopY(p+vec2(0.,.4));
          vHole=-1.; float own; vec4 dom=waveMix(p,own,-1);
          for(int k=0;k<10;k++){
            vec4 w=waveSlice(p.x,k); if(w.y<.01) continue; vec4 w2=waveSlice(p.x+.4,k);
            float xi=w.x-p.y; float h=plainY(xi,w.y,w.z);
            y+=h; ys+=plainY(xi-.4,w.y,w.z); yx+=plainY(w2.x-p.y,w2.y,w2.z);
            float bk=1.2*backW(w.y,w.z),L=frontLen(w.y,w.z);
            if(uSheet[k]>.5) vHole=max(vHole,min(min(xi+bk,L-xi),(254.-abs(p.x))*.5));
          }
          vW=vec3(p.x,y,-p.y); vN=normalize(vec3(-(yx-y)/.4,1.,(ys-y)/.4)); vWave=dom; vFace=vec3(-1.,0.,0.);
          gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
        }`,fragmentShader:Tw}));return u.frustumCulled=!1,u.renderOrder=10,u}makeSheets(e){let t=e===`high`?560:300,n=e===`high`?22:14,r=e===`high`?78:48,i=n+r+1,a=t+1,o=new Float32Array(i*a*3),s=new Uint32Array((i-1)*t*6),c=0;for(let e=0;e<i;e++)for(let i=0;i<a;i++)o[c++]=i/t*2-1,o[c++]=e<n?-((1-e/n)**1.4):(e-n)/r,o[c++]=0;c=0;for(let e=0;e<i-1;e++)for(let n=0;n<t;n++){let t=e*a+n,r=t+1,i=t+a,o=i+1;s[c++]=t,s[c++]=i,s[c++]=r,s[c++]=r,s[c++]=i,s[c++]=o}let l=new hd;l.setAttribute(`position`,new I(o,3)),l.setIndex(new I(s,1)),l.setAttribute(`slot`,new xc(new Float32Array(10).map((e,t)=>t),1)),l.instanceCount=10;let u=new rc(l,new lu({uniforms:this.uniforms,side:2,transparent:!0,defines:{SHEET:1},vertexShader:`
        attribute float slot; uniform float uFocusX;
        ${ww}
        float n3(vec2 p){return texture2D(uNoise,p).r*2.-1.;}
        float gOwn; // height from this wave alone
        vec3 sheetPt(float u,float x,int k,out vec4 w){
          w=waveSlice(x,k);
          float b=w.w; // already uneven along the wave: see WaveField.upload
          vec2 q;
          if(u<0.){ float bk=1.2*backW(w.y,w.z); q=vec2(u*bk,plainY(u*bk,w.y,w.z)); }
          else q=frontPt(u,w.y,w.z,b,uHollow);
          // Whitewater boils: lumps roll down the front.
          float bo=smoothstep(1.0,1.3,b);
          float burst=smoothstep(1.0,1.2,b)*(1.-smoothstep(1.2,1.75,b));
          q.y+=w.y*burst*.34*(.4+.9*n3(vec2(x*.035,uTime*.05+float(k)*.3)))*smoothstep(-.5,.0,u)*(1.-smoothstep(.15,.6,u));
          q.y*=mix(1.,.62+.75*texture2D(uNoise,vec2(x*.0075+float(k)*.23,uTime*.012)).r+.16*n3(vec2(x*.03,uTime*.05+float(k))),bo);
          if(bo>0.){
            float env=u<0.?smoothstep(-.55,0.,u)*.55:(1.-smoothstep(.5,.66,u));
            float a=smoothstep(.05,.95,textureLod(uPuffs,vec2(x*.046,u*.28-uTime*.12),3.).b)*.8+textureLod(uPuffs,vec2(x*.12+.3,u*.6-uTime*.22),3.).b*.4-.52;
            float am=w.y*(.5+.35*burst)*a*env*bo; q+=vec2(.95*max(u,0.)+.10,.9)*am;
          }
          if(b>.05&&b<1.1&&u>0.){
            float tw=(u-.36)/(u<.36?.13:.07); tw=exp(-tw*tw)*smoothstep(.2,.6,b)*(1.-smoothstep(.93,1.1,b));
            float fg=n3(vec2(x*.055,uTime*.09+float(k)*.3))*.6+n3(vec2(x*.16,uTime*.15))*.5;
            q+=w.y*tw*vec2(.16*fg,-.10-.20*fg);
          }
          float s=w.x-q.x; gOwn=q.y;
          return vec3(x,q.y+seaY(vec2(x,s),k),-s);
        }
        void main(){
          int k=int(slot+.5);
          float a=position.x; float x=uFocusX+(66.*a+200.*a*a*a)*1.35; if(abs(x)>255.&&abs(x)<275.) x=sign(x)*254.9; float u=position.y;
          vec4 w,t1,t2;
          if(uSheet[k]<.5||abs(x)>255.){gl_Position=vec4(2.,2.,2.,1.);return;}
          vec3 P=sheetPt(u,x,k,w); float own0=gOwn;
          float eu=u>.97?-.012:.012;
          vec3 Pu=sheetPt(u+eu,x,k,t1),Px=sheetPt(u,x+.25,k,t2);
          vec3 du=(Pu-P)*sign(eu),dx=Px-P;
          vec3 nn=cross(du,dx); vN=length(nn)>1e-7?normalize(nn):vec3(0.,1.,0.);
          gOwn=own0; vW=P; float yt=troughY(w.y,w.z),yc=crestY(w.y);
          float own; vec4 mx=waveMix(vec2(x,-P.z),own,k);
          float over=u>0.?smoothstep(0.,.15,w.w):0.; own=max(own,over);
          vWave=mix(mx,vec4(w.y,w.z,w.w,clamp((gOwn-yt)/(yc-yt+.05),0.,1.3)),smoothstep(.0,.9,own));
          vFace=vec3(u,u<0.?u*backW(w.y,w.z)*1.2:u*frontLen(w.y,w.z),1.);
          float s=-P.z,mine=stake(w,s),other=-9.;
          for(int j=0;j<10;j++){ if(j==k||uSheet[j]<.5) continue; vec4 o=waveSlice(x,j); if(o.y>.01) other=max(other,stake(o,s)); }
          vHole=(w.w>0.&&u>0.&&u<.9)?-1.:other-mine;
          gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
        }`,fragmentShader:Tw}));return u.frustumCulled=!1,u.renderOrder=11,u}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&(t.geometry.dispose(),t.material.dispose())}),this.waveTex.dispose(),this.bedTex.dispose(),this.foam.dispose(),this.group.removeFromParent()}update(e,t,n){this.field.upload(),this.waveTex.needsUpdate=!0;let r=this.uniforms.uSheet.value;r.fill(0);for(let e of this.field.waves){let t=0;for(let n=0;n<512;n+=4)t=Math.max(t,e.st[n]*Math.min(1,e.H[n]*5));r[e.slot]=+(t>.1)}this.uniforms.uFocusX.value=Math.max(-150,Math.min(150,n)),t>0&&this.foam.update(e,t,this.shared.u.uTime.value)}},eT=26e3,tT=class{field;points;p=new Float32Array(eT*3);v=new Float32Array(eT*3);a=new Float32Array(eT*4);head=0;constructor(e,t){this.field=t;let n=new es;n.setAttribute(`position`,new I(this.p,3).setUsage(Ct)),n.setAttribute(`info`,new I(this.a,4).setUsage(Ct)),n.setAttribute(`seed`,new I(new Float32Array(eT).map(()=>Math.random()),1)),this.points=new ml(n,new lu({uniforms:{...e.u},transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 info; attribute float seed; varying float vA,vS,vBig; varying vec3 vW; uniform vec2 uRes;
        void main(){ vec4 mv=viewMatrix*vec4(position,1.); vW=position; vS=seed;
          // Mist is tested as if it sat in front of itself by its own radius, so water never slices it in half.
          float far=length(mv.xyz); gl_Position=projectionMatrix*vec4(mv.xyz*(1.-smoothstep(.12,.3,info.x)*min(.6,info.x*2.2/max(far,.1))),1.);
          float t=info.z/max(info.w,.01); vA=info.y*smoothstep(0.,.10,t)*(1.-t)*(1.-t*.3); vBig=smoothstep(.12,.3,info.x);
          float px=info.x*(1.+t*mix(.4,2.2,vBig))*projectionMatrix[1][1]*uRes.y*.5/max(-mv.z,.3);
          vA*=min(1.,px/1.6); gl_PointSize=clamp(px,1.6,uRes.y*.4); // tiny drops fade rather than flicker
          vA*=mix(1.,smoothstep(1.5,9.,-mv.z)*.8,vBig); // mist close to the lens would only grey the picture
          if(info.z>=info.w||-mv.z<.3) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`
        varying float vA,vS,vBig; varying vec3 vW; ${w4}
        uniform vec3 uFoamCol;
        void main(){
          vec2 q=gl_PointCoord-.5; float ca=cos(vS*6.283),sa=sin(vS*6.283); q=mat2(ca,sa,-sa,ca)*q; q.y*=1.+.7*vBig;
          float r=length(q)*2.;
          float drop=smoothstep(1.,.3,r);
          // Mist: torn wisps cut from noise, never a visible disc.
          float n=texture2D(uNoise,q*.34+vS*vec2(7.3,3.1)).r*.6+texture2D(uNoise,q*.9+vS*vec2(1.7,9.1)).r*.4;
          float mist=smoothstep(.42,.78,n+.30*(1.-r))*smoothstep(1.,.25,r);
          float al=vA*mix(drop,mist,vBig); if(al<.004) discard;
          float k=.72+.24*dot(uSun,vec3(.333)); vec3 c=uFoamCol*k*mix(uAmbient*.6+.5,vec3(1.),.6);
          float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),6.); c+=uSun*back*.5;
          gl_FragColor=vec4(applyHaze(c,vW),al); }`})),this.points.frustumCulled=!1,this.points.renderOrder=20}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.points.removeFromParent()}emit(e,t,n,r,i,a,o,s,c){let l=this.head;this.head=(this.head+1)%eT,this.p[l*3]=e,this.p[l*3+1]=t,this.p[l*3+2]=n,this.v[l*3]=r,this.v[l*3+1]=i,this.v[l*3+2]=a,this.a[l*4]=o,this.a[l*4+1]=s,this.a[l*4+2]=0,this.a[l*4+3]=c}burst(e,t,n,r,i,a,o){let s=Math.random;for(let c=0;c<o;c++){let o=s()*6.283,c=s()*a;this.emit(e+Math.cos(o)*.25,t,n+Math.sin(o)*.25,r+Math.cos(o)*c,(.5+s())*a*1.3,i+Math.sin(o)*c,.01+s()*s()*.038,.85,.4+s()*.5),s()<.12&&this.emit(e,t,n,r*.6,a*.5,i*.6,.3+s()*.3*a,.18,.5+s()*.5)}}fan(e,t,n,r,i,a,o,s,c){let l=Math.random,u=Math.min(90,s*900*c+l());for(let c=0;c<u;c++){let c=.4+l()*.9;this.emit(e+(l()-.5)*.4,t+.02,n+(l()-.5)*.4,a*.45+r*s*c*3.2+(l()-.5),s*c*(2.2+l()*1.6),o*.45+i*s*c*3.2+(l()-.5),.01+l()*l()*.034,.85,.45+l()*.55),l()<.12&&this.emit(e,t+.1,n,a*.4+r*s*1.5,s*1.6,o*.4+i*s*1.5,.3+l()*.4,.2*Math.min(1,s),.5+l()*.4)}}pt=[0,0];q={s:0,H:0,st:0,b:0,hol:0};update(e,t){if(e<=0)return;let{p:n,v:r,a:i,field:a}=this,o=a.session.wind,s=Math.random;for(let t=0;t<eT;t++){let a=t*4;if(i[a+2]>=i[a+3])continue;i[a+2]+=e;let s=t*3,c=i[a]>.2,l=c?1-1.7*e:1-.45*e;r[s]*=l,r[s+2]=r[s+2]*l-o*(c?3:.8)*e,r[s+1]=r[s+1]*l-(c?1.6:9.2)*e,n[s]+=r[s]*e,n[s+1]+=r[s+1]*e,n[s+2]+=r[s+2]*e,n[s+1]<-.7&&(i[a+2]=i[a+3])}let c=t=>{let n=t*e;return Math.floor(n)+ +(s()<n%1)};for(let e of a.waves){if(e.H0<.3)continue;let n=Math.max(1,Math.round(t-150-e4)),r=Math.min(510,Math.round(t+150-e4));for(let i=n;i<r;i++){let n=e.b[i],r=e.H[i];if(r<.25||n<=0&&e.st[i]<.9)continue;let l=e4+i*1,u=1/(1+Math.abs(l-t)*.012),d=Math.sqrt(r);a.slice(e,l,this.q);let f=a.speedAt(e,l),p=-this.q.s,m=l2(r),h=()=>l+s()*1;if(n<.9&&o>-.2)for(let e=c((3+16*Math.max(0,o))*u*(n>0?1.6:1));e>0;e--)this.emit(h(),m+.05,p,(s()-.5)*.5,(.5+s()*1.1)*d,f*.55-s()*1.5,.025+s()*.04,.7,.5+s()*.7),s()<.3&&this.emit(h(),m+.1,p-.2,(s()-.5)*.4,(.4+s()*.6)*d,f*.35-o*2,.35+s()*.5*d,.1,.8+s()*.9);if(n>.4&&n<.95)for(let e=c(9*n*u);e>0;e--)g2(.34+s()*.03,this.q,this.pt),this.emit(h(),this.pt[1]-.1*r*s(),p+this.pt[0]+.1*r*s(),(s()-.5)*.8,(.1+s()*.6)*d,f*.98,(.3+s()*.4)*d,.2*n,.4+s()*.5);if(n>.12&&n<.95)for(let e=c((26+40*n)*u);e>0;e--)g2(.33+s()*.03,this.q,this.pt),this.emit(h(),this.pt[1]+.04,p+this.pt[0],(s()-.5)*1.1,(.2+s()*1.3)*d,f*.95+s()*.8,.025+s()*.06,.8,.35+s()*.45);if(n>=.93&&n<1.16)for(let e=c((150+110*r)*u);e>0;e--){let e=s();this.emit(h(),s()*.3*r,p+r*(.75+.7*s()),(s()-.5)*2.6*d,(1.2+4.2*e*e)*d,f+(s()*2.6-.4)*d,.025+s()*.075,.85,.5+s()*.75),s()<.22&&this.emit(h(),.3*r*s(),p+r*(.6+.6*s()),(s()-.5)*1.4,(.8+2.4*s())*d,f*.95,(.35+s()*.6)*d,.26,.6+s()*.9)}else if(n>=1.16)for(let e=c((34*(2.1-n)+10)*Math.min(1.5,r)*u);e>0;e--)this.emit(h(),m*(.45+s()*.7),p+s()*r*1.1,(s()-.5)*1.3,(.6+s()*1.9)*d,f+s()*1.4,.025+s()*.06,.8,.3+s()*.45),s()<.22&&this.emit(h(),m*.9,p+s()*.5,(s()-.5)*.5,(.5+s()*.7)*d,f*.75,(.3+s()*.45)*d,.15,.7+s()*.8)}}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.info.needsUpdate=!0}},nT=new URLSearchParams(location.search),rT=nT.has(`manual`),iT=1/60,aT={quality:`high`,volume:.8,music:.6,sense:1,...oT(`surf.settings`)};function oT(e){try{return JSON.parse(localStorage.getItem(e)??`{}`)}catch{return{}}}function sT(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var cT=new b1({antialias:!1,powerPreference:`high-performance`,stencil:!0});document.getElementById(`app`).appendChild(cT.domElement);var lT=new ra,uT=new pd(52,1,.08,9e3),dT=new s5,fT=function(e){let t=new lu({uniforms:e.u,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vDir;
      void main(){ vDir=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,fragmentShader:`
      varying vec3 vDir; uniform vec3 uDeep;
      ${w4}
      // A few hand-placed big soft stars, then a thin scatter of small ones.
      float flare(vec3 d,vec3 c,float s){
        vec3 r=normalize(cross(c,vec3(0.,1.,0.))),u=cross(r,c);
        if(dot(d,c)<0.) return 0.;
        vec2 p=vec2(dot(d,r),dot(d,u))/s; vec2 a=abs(p);
        float l=length(p);
        return exp(-l*l*14.)*2.4+.10/(1.+l*l*22.)*smoothstep(3.,0.,l)+.55*(exp(-a.x*15.)*exp(-a.y*2.6)+exp(-a.y*15.)*exp(-a.x*2.6));
      }
      vec3 starDir(float az,float el){return vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));}
      void main(){
        vec3 d=normalize(vDir);
        vec3 c=skyBase(d);
        // Low cloud bank, lit from the light's side.
        float az=atan(d.x,-d.z);
        float el=d.y;
        if(el>-.02&&el<.3){
          vec2 q=vec2(az/6.2831853,el*5.5); // whole repeats around the sky, so clouds have no seam behind you
          float n=textureLod(uNoise,q*vec2(5.,.42)+vec2(uTime*.0006,0.),0.).a*.62+textureLod(uNoise,q*vec2(17.,1.3)+vec2(uTime*.001,.3),0.).r*.38;
          float cover=smoothstep(.5,.72,n+.09-abs(el-.045)*2.6);
          float lit=smoothstep(.0,.16,n-textureLod(uNoise,(q+vec2(.0025*sign(uSunDir.x),.12))*vec2(5.,.42),0.).a*.8);
          float toSun=pow(max(dot(d,uSunDir),0.),3.);
          vec3 cc=mix(uCloud,uCloudLit,clamp(lit*.55+toSun*.55,0.,1.));
          c=mix(c,cc,cover*.62*smoothstep(-.005,.03,el));
        }
        if(uStars>0.){
          float s=0.;
          s+=flare(d,starDir(-.42,.40),.030);
          s+=flare(d,starDir(.30,.33),.030)*.9;
          s+=flare(d,starDir(-.13,.17),.026)*.9;
          s+=flare(d,starDir(.04,.47),.013)*.6;
          s+=flare(d,starDir(-1.05,.24),.024)*.8;
          s+=flare(d,starDir(1.0,.52),.028)*.8;
          s+=flare(d,starDir(1.9,.3),.03)*.8;
          s+=flare(d,starDir(-2.1,.45),.03)*.8;
          s+=flare(d,starDir(3.0,.35),.03)*.8;
          float row=floor(el*15.); float ce=max(.2,cos((row+.5)/15.)); vec2 g=vec2(az*15.*ce,el*15.); vec2 id=vec2(floor(g.x),row); vec3 r=hash32(id);
          float tiny=step(.72,r.z)*exp(-dot(g-id-.2-.6*r.xy,g-id-.2-.6*r.xy)*mix(1500.,600.,r.x*r.x))*(.25+.75*r.x)*(.6+.4*sin(uTime*1.3+r.y*40.));
          c+=vec3(.86,.92,1.)*(s+tiny*.8*smoothstep(.06,.25,el))*uStars;
        }
        float sd=dot(d,uSunDir);
        float disc=smoothstep(1.-uSunSize,1.-uSunSize*.72,sd);
        c+=uSun*disc*1.5+uSun*exp((sd-1.)/uSunSize*.22)*.28;
        if(uStars>.9) c+=vec3(.8,.88,1.)*flare(d,uSunDir,.075)*.55;
        c=mix(c,uDeep*.9,smoothstep(-.03,-.09,d.y)); // below the horizon there is only deep water
        gl_FragColor=vec4(c,1.);
      }`}),n=new rc(new El(1,48,32),t);return n.frustumCulled=!1,n.renderOrder=-100,n}(dT);lT.add(fT);var pT=new t9(cT,lT,uT),mT=pT.grade.uniforms,hT=new i9(dT,lT),gT=new _4(cT.domElement),_T=new wx(document.getElementById(`hud`),aT),vT=class{session;game;ocean;spray;beach;focus;fx;rig;line;lineup;crowd;actor;frozen=!1;constructor(e,t){this.session=e,this.game=new f3(e,t);let n=this.game.field;this.beach=new yw(dT,n.bed),this.game.setGround({heightAt:(e,t)=>this.beach.heightAt(e,t),solids:vw}),this.ocean=new Ew(dT,n,aT.quality),this.spray=new tT(dT,n),this.lineup=new a6(this.game,nT.has(`alone`)?1:e.steady?3:!nT.has(`seed`)&&(oT(`surf.last`).days??0)<2?4:void 0),this.crowd=new i7(dT,lT,this.lineup),this.focus=new f7(dT,lT,this.game,this.lineup),this.fx=new a7(this.spray),this.rig=new E5(uT,(e,t)=>this.beach.heightAt(e,t)),this.line=bw(n),lT.add(this.beach.group,this.ocean.group,this.spray.points),dT.setPalette(m7[e.look]),pT.setPalette(m7[e.look]),this.setBoard(t)}setBoard(e){this.game.setBoard(e),this.actor?.dispose(),this.actor=new v5(dT,lT,i8,e)}dispose(){this.actor.dispose(),this.crowd.dispose(),this.ocean.dispose(),this.spray.dispose(),this.focus.dispose(),this.beach.group.removeFromParent(),this.beach.dispose()}},yT=`menu`,bT=nT.get(`board`)??oT(`surf.last`).board??`fish`,$,xT=null,ST=null,CT=g4(),wT=0,TT=0;n3.includes(bT)||(bT=`fish`);function ET(){let e=oT(`surf.last`).days??0,t=nT.has(`seed`)?+nT.get(`seed`):1+Math.floor(Math.random()*1e6),n=(eE.ft??0)>=7,r=!nT.has(`seed`)&&e<2?e===0?`rip`:`shoulder`:void 0;return S4(t,{look:eE.look,faceFt:eE.ft,steady:eE.waves===`steady`,kind:nT.get(`kind`)??(n?`heavy`:r)})}var eE={...nT.has(`seed`)?{}:{look:`night`,ft:3,start:`shore`,waves:`sets`,...oT(`surf.choice`)},...nT.has(`look`)?{look:nT.get(`look`)}:{},...nT.has(`ft`)?{ft:+nT.get(`ft`)}:{},...nT.has(`steady`)?{waves:`steady`}:{}};function tE(e=ET()){$?.dispose(),$=new vT(e,bT),ST=null,xT?xT.setGame($.game):(xT=new Ty($.game)).setVolume(aT.volume,aT.music),_T.reset(),nE(),function(){for(let e=0;e<90;e++)$.game.field.step(.05),dT.u.uTime.value=$.game.field.time,$.ocean.update(cT,.05,$.game.x)}()}function nE(){let e=$.game;e.x=2,e.s=-30,e.heading=0,e.y=$.beach.heightAt(e.x,e.z),$.rig.reset(0),_T.menu($.session,bT,eE.start??`shore`)}function rE(e){yT=e,xT?.pause(e===`pause`),_T.panel(e===`play`?null:e),e===`play`?(gT.clearHits(),rT||gT.lock()):gT.unlock()}_T.onBoard=e=>{bT=e,$.setBoard(e),sT(`surf.last`,{...oT(`surf.last`),board:bT}),_T.menu($.session,e,eE.start??`shore`)};var iE=!1,aE=()=>{iE&&(iE=!1,tE())};_T.onChoice=e=>{Object.assign(eE,e),sT(`surf.choice`,eE);let t=$.session,n=eE.start??`shore`;e.look&&(t.look=e.look,dT.setPalette(m7[e.look]),pT.setPalette(m7[e.look]),xT?.setGame($.game));let r=eE.waves===`steady`;(e.ft&&e.ft!==t.faceFt||e.waves&&r!==t.steady)&&(iE=!0,cE(aE,350)),_T.menu({...t,faceFt:e.ft??t.faceFt,steady:r},bT,n)},_T.onStart=()=>{eE.start===`out`?(rT||gT.lock(),cE(()=>{aE(),oE(),rE(`play`)},500)):(aE(),rE(`play`))};function oE(){let e=$.game,t=$.lineup,n=t.spots[t.surfers.length]??t.spots.at(-1);e.mode=`paddle`,e.enteredWater=!0,e.x=n.x,e.s=n.s+3,e.heading=0,e.v=0,e.y=e.field.heightAt(e.x,e.s),e.insight=Math.max(e.insight,.4),$.rig.reset(0)}_T.onResume=()=>rE(`play`),_T.onQuit=()=>cE(()=>{tE(),rE(`menu`)}),_T.onAgain=()=>cE(()=>{tE(),rE(`menu`)}),_T.onSettings=e=>{sT(`surf.settings`,e),uE(),xT?.setVolume(e.volume,e.music)};var sE;function cE(e,t=900){_T.veil(1,t),clearTimeout(sE),sE=setTimeout(()=>{e(),_T.veil(0)},rT?0:t)}document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement||yT!==`play`||rT||ST||rE(`pause`)}),cT.domElement.addEventListener(`click`,()=>{yT===`play`&&gT.lock()}),gT.onKey=e=>{e===`KeyV`&&yT===`play`&&($.rig.first=!$.rig.first),e===`KeyR`&&yT===`play`&&$.rig.follow($.game.heading),e===`Escape`&&yT===`play`&&!document.pointerLockElement&&rE(`pause`),yT===`menu`&&(e===`ArrowDown`||e===`ArrowUp`)&&_T.onBoard(n3[(n3.indexOf(bT)+(e===`ArrowDown`?1:3))%4])};var lE=``;function uE(){if(lE===aT.quality)return;let e=!lE;lE=aT.quality,dE(),!e&&$&&($.ocean.dispose(),$.ocean=new Ew(dT,$.game.field,aT.quality),lT.add($.ocean.group))}function dE(){let e=Math.min(devicePixelRatio,aT.quality===`high`?2:1)*(aT.quality===`high`?1:.75);cT.setPixelRatio(e),cT.setSize(innerWidth,innerHeight),pT.setSize(innerWidth,innerHeight,e),uT.aspect=innerWidth/innerHeight,uT.updateProjectionMatrix(),dT.u.uRes.value.set(innerWidth*e,innerHeight*e)}addEventListener(`resize`,dE),uE();for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{rT||xT?.start()},{capture:!0});function fE(){let e=$.game;if(yT===`menu`||yT===`end`)e.field.step(iT),$.lineup.update(iT),e.drain(),yT===`end`&&e.mode===`dead`&&(TT+=iT);else{CT=ST?ST.step(iT):gT.read($.rig.yaw,$.rig.lookY),e.update(iT,CT),$.lineup.update(iT),ST?.after(),e.ride&&$.fx.ride(e.ride,iT),$.fx.wade(e,iT),$.crowd.spray($.fx,iT);for(let t of e.drain()){if($.fx.event(t,e),_T.event(t,e),xT?.event(t),t.t===`step`&&!t.wet){let e=t.left?.11:-.11;$.beach.footprint(t.x+Math.cos(t.yaw)*-e,t.z-Math.sin(t.yaw)*e,Math.PI-t.yaw,t.left)}t.t===`hit`&&($.rig.shake=Math.max($.rig.shake,Math.min(1.4,t.H*.8))),t.t===`wipe`&&($.rig.shake=1.5),(t.t===`done`||t.t===`dead`)&&(TT=0)}if((e.mode===`done`||e.mode===`dead`)&&(TT+=iT)>(e.mode===`dead`?6.5:1.6)){let t=oT(`surf.last`);sT(`surf.last`,{...t,days:(t.days??0)+1}),_T.end(e,e.mode===`dead`),rE(`end`)}}dT.u.uTime.value=e.field.time,$.spray.update(iT,e.x)}function pE(e){let t=$.game,n=$.rig,r=yT===`menu`||yT===`end`&&t.mode===`done`;if(r){yT===`end`&&(t.heading=H(t.heading,0,2,e)),wT+=e;let n=.52+.05*Math.sin(wT*.21),r=$.beach.heightAt(t.x,t.z);$.actor.update(t,e,-.35+.25*Math.sin(wT*.4),{mx:0,my:0},0),uT.position.set(t.x+Math.sin(n)*-3.9-.4,r+1.35+.05*Math.sin(wT*.33),t.z+Math.cos(n)*3.9),uT.up.set(0,1,0),uT.lookAt(t.x-1.5,r+1.12,t.z-1.2),uT.fov!==46&&(uT.fov=46,uT.updateProjectionMatrix())}else{gT.dx*=aT.sense,gT.dy*=aT.sense;let r=-w2(n.yaw+(CT.lookRight?1.2:0)-(CT.lookLeft?1.2:0)-t.heading),i=r*z((Math.PI-Math.abs(r))/1.1),a=CT.focus&&yT===`play`;$.actor.fig.setFirstPerson(n.first&&t.mode!==`under`&&t.mode!==`dead`),$.actor.update(t,e,t.mode===`ride`?i*.6+t.ride.turn*-.5:i,CT,Math.asin(z(n.lookY,-1,1))),n.update(e,t,gT,{...CT,focus:a},$.actor.fig),$.focus.update(e,a&&n.focus>.05),_T.update(e,t,n.focus,n.focus>.05?$.focus.report():null,!!$.lineup.yours)}let i=t.hold,a=t.mode===`under`&&i?i.phase===`tumble`?1-.35*(i.time/i.tumbleFor):.12:0,o=r?0:n.submerged;hT.update(e,uT,o,a,t.mode===`dead`?3+TT*1.2:i?.depth??.6),fT.visible=$.beach.group.visible=o<.5,$.spray.points.visible=o<.5;let s=(t,n,r=4)=>{mT[t].value=H(mT[t].value,n,r,e)},c=z((.45-t.breath)/.45),l=t.condition===`dazed`?.55:t.condition===`lungs`?.32:0,u=(.5+.5*Math.sin(hE(e,c)))**6;s(`uBlur`,yT===`menu`?0:Math.max(l,o>.5?.22:0,t.mode===`under`&&i?.phase===`tumble`?.5:0)),s(`uWobble`,l+(o>.5?.35:0)),s(`uFocus`,yT===`play`?n.focus:0),s(`uTunnel`,t.mode===`dead`?1:t.mode===`under`?c*(.75+.25*u):t.condition===`lungs`?.22+.12*u:0,5),mT.uFade.value=t.mode===`dead`?z((TT-1.5)/4.5)*.94:H(mT.uFade.value,0,3,e);let d=t.inWater&&t.mode!==`ride`;$.ocean.uniforms.uBody.value.set(t.x,t.y,t.z,H($.ocean.uniforms.uBody.value.w,d?t.mode===`dive`?.72:.5:0,6,e));let f=$.ocean.uniforms.uWade.value;f.set(t.x,t.z,H(f.z,t.mode===`beach`&&t.wadeDepth>.12?.55+.45*z(t.v/1.5):0,5,e)),$.crowd.update(e,uT.position.x,uT.position.z,o<.5),xT?.update(e,{x:uT.position.x,y:uT.position.y,z:uT.position.z,yaw:r?0:n.yaw,submerged:o},yT===`play`?n.focus:0),$.beach.update(e,$.line),$.ocean.update(cT,e,t.x)}var mE=0,hE=(e,t)=>mE+=e*(6+7*t);tE(),rE(`menu`),nT.has(`play`)&&(rE(`play`),nT.get(`play`)===`bot`&&(ST=new b4($.game,{rides:+(nT.get(`rides`)??1),lineup:$.lineup})));var gE=performance.now(),_E=0;cT.setAnimationLoop(e=>{if(rT)return;let t=Math.min(.1,(e-gE)/1e3);if(gE=e,yT!==`pause`){let e=yT===`play`?1-.5*$.rig.focus:1;_E+=t*e;let n=0;for(;_E>=iT&&n++<6;)fE(),_E-=iT;n>=6&&(_E=0),pE(t)}pT.draw($.game.field.time)}),window.__g={get day(){return $},get game(){return $.game},get field(){return $.game.field},get session(){return $.session},get screen(){return yT},get bot(){return ST},get input(){return CT},camera:uT,renderer:cT,post:pT,controls:gT,hud:_T,go:rE,newDay:tE,shared:dT,setBot:e=>ST=e?new b4($.game,{lineup:$.lineup,...e}):null,advisor:e=>new b4($.game,{lineup:$.lineup,...e}),run(e,t){for(let n=0;n<e;n+=iT)if(fE(),pE(iT),t?.($.game))return!0;return!1},advance(e,t=0,n=12){let r=$.game.field;for(let t=0;t<e-n;t+=iT)r.step(iT);for(let i=0;i<Math.min(e,n);i+=iT)r.step(iT),dT.u.uTime.value=r.time,$.ocean.update(cT,iT,t),$.spray.update(iT,t),$.beach.update(iT,$.line)},look(e,t,n=55){uT.up.set(0,1,0),uT.position.set(e[0],e[1],e[2]),uT.fov=n,uT.updateProjectionMatrix(),uT.lookAt(t[0],t[1],t[2])},draw(){pT.draw($.game.field.time)}};