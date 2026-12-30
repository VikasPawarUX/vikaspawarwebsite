var u_=Object.defineProperty;var d_=(t,e,n)=>e in t?u_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var yc=(t,e,n)=>d_(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const h_="(orientation: portrait) and (pointer: coarse) and (max-width: 600px)";function p_(t,e,n=globalThis){if(n.self!==n.top)return;const i=n.matchMedia(h_),s=()=>{t.hidden=!i.matches,i.matches&&e()};i.addEventListener("change",s),s()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const W0="188",m_=0,pm=1,g_=2,Sf=1,x_=2,cl=3,ba=0,Wn=1,Pi=2,ho=0,Ml=1,ya=2,mm=3,gm=4,v_=5,so=100,__=101,M_=102,b_=103,y_=104,S_=200,w_=201,E_=202,A_=203,N1=204,U1=205,T_=206,R_=207,C_=208,P_=209,L_=210,D_=211,I_=212,N_=213,U_=214,vh=0,_h=1,Mh=2,Fl=3,bh=4,yh=5,Sh=6,wh=7,$0=0,O_=1,F_=2,or=0,O1=1,F1=2,B1=3,k1=4,z1=5,H1=6,X0=7,G1=300,Or=301,Sa=302,wf=303,Ef=304,Bl=1e3,tr=1001,Eh=1002,fn=1003,Yu=1004,xm=1005,ci=1006,B_=1007,yo=1008,vi=1009,V1=1010,W1=1011,kl=1012,q0=1013,Bs=1014,_i=1015,cs=1016,Y0=1017,K0=1018,So=1020,$1=35902,J0=35899,X1=1021,Z0=1022,Is=1023,ur=1026,Qs=1027,Q0=1028,j0=1029,wa=1030,ep=1031,tp=1033,Af=33776,Tf=33777,Rf=33778,Cf=33779,Ah=35840,Th=35841,Rh=35842,Ch=35843,Ph=36196,Lh=37492,Dh=37496,Ih=37488,Nh=37489,Qf=37490,Uh=37491,Oh=37808,Fh=37809,Bh=37810,kh=37811,zh=37812,Hh=37813,Gh=37814,Vh=37815,Wh=37816,$h=37817,Xh=37818,qh=37819,Yh=37820,Kh=37821,Jh=36492,Zh=36494,Qh=36495,jh=36283,e0=36284,jf=36285,t0=36286,k_=3200,eu=0,z_=1,Er="",ai="srgb",tu="srgb-linear",nu="linear",zt="srgb",Ku=7680,H_=519,G_=512,V_=513,W_=514,q1=515,$_=516,X_=517,Y1=518,K1=519,q_=35044,vm="300 es",ns=2e3,zl=2001;function Y_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function iu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function K_(){const t=iu("canvas");return t.style.display="block",t}const _m={};function Mm(...t){const e="THREE."+t.shift();console.log(e,...t)}function J1(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=J1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ot(...t){t=J1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function nr(...t){const e=t.join(" ");e in _m||(_m[e]=!0,tt(...t))}function J_(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const Z_={[vh]:vh,[Mh]:Sh,[bh]:bh,[Fl]:yh,[_h]:_h,[Sh]:Mh,[wh]:wh,[yh]:Fl};class Da{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bm=1234567;const bl=Math.PI/180,wo=180/Math.PI;function Ia(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[t&255]+Bn[t>>8&255]+Bn[t>>16&255]+Bn[t>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[n&63|128]+Bn[n>>8&255]+"-"+Bn[n>>16&255]+Bn[n>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function _t(t,e,n){return Math.max(e,Math.min(n,t))}function np(t,e){return(t%e+e)%e}function Q_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function j_(t,e,n){return t!==e?(n-t)/(e-t):0}function yl(t,e,n){return(1-n)*t+n*e}function eM(t,e,n,i){return yl(t,e,1-Math.exp(-n*i))}function tM(t,e=1){return e-Math.abs(np(t,e*2)-e)}function nM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function iM(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function sM(t,e){return t+Math.floor(Math.random()*(e-t+1))}function rM(t,e){return t+Math.random()*(e-t)}function aM(t){return t*(.5-Math.random())}function oM(t){t!==void 0&&(bm=t);let e=bm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lM(t){return t*bl}function cM(t){return t*wo}function fM(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function uM(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function su(t){return Math.pow(2,Math.floor(Math.log2(t)))}function dM(t,e,n,i,s){const r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),f=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(o*f,l*u,l*h,o*c);break;case"YZY":t.set(l*h,o*f,l*u,o*c);break;case"ZXZ":t.set(l*u,l*h,o*f,o*c);break;case"XZX":t.set(o*f,l*p,l*d,o*c);break;case"YXY":t.set(l*d,o*f,l*p,o*c);break;case"ZYZ":t.set(l*p,l*d,o*f,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ip(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=ip(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Q1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=ip(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Mt={DEG2RAD:bl,RAD2DEG:wo,generateUUID:Ia,clamp:_t,euclideanModulo:np,mapLinear:Q_,inverseLerp:j_,lerp:yl,damp:eM,pingpong:tM,smoothstep:nM,smootherstep:iM,randInt:sM,randFloat:rM,randFloatSpread:aM,seededRandom:oM,degToRad:lM,radToDeg:cM,isPowerOfTwo:fM,ceilPowerOfTwo:uM,floorPowerOfTwo:su,setQuaternionFromProperEuler:dM,normalize:Q1,denormalize:Z1},jp=class jp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=_t(this.x,e.x,n.x),this.y=_t(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=_t(this.x,e,n),this.y=_t(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jp.prototype.isVector2=!0;let he=jp;class fs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==d||f!==p){let m=l*h+c*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+x*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+x*o;const _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+f*u+l*d-c*h,e[n+1]=l*p+f*h+c*u-o*d,e[n+2]=c*p+f*d+o*h-l*u,e[n+3]=f*p-o*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],u=n[10],h=i+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const em=class em{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ym.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=_t(this.x,e.x,n.x),this.y=_t(this.y,e.y,n.y),this.z=_t(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=_t(this.x,e,n),this.y=_t(this.y,e,n),this.z=_t(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};em.prototype.isVector3=!0;let I=em;const Ju=new I,ym=new fs,tm=class tm{constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],b=s[7],A=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+l*A,r[3]=a*m+o*M+l*S,r[6]=a*g+o*b+l*v,r[1]=c*x+f*_+u*A,r[4]=c*m+f*M+u*S,r[7]=c*g+f*b+u*v,r[2]=h*x+d*_+p*A,r[5]=h*m+d*M+p*S,r[8]=h*g+d*b+p*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=n*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(f*n-s*l)*x,e[5]=(s*r-o*n)*x,e[6]=d*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zu.makeScale(e,n)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zu.makeRotation(-e)),this}translate(e,n){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tm.prototype.isMatrix3=!0;let lt=tm;const Zu=new lt,Sm=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hM(){const t={enabled:!0,workingColorSpace:tu,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?nu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[tu]:{primaries:e,whitePoint:i,transfer:nu,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),t}const Pt=hM();function lr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function po(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ba;class pM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ba===void 0&&(Ba=iu("canvas")),Ba.width=e.width,Ba.height=e.height;const s=Ba.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ba}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=iu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=lr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mM=0;class sp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=Ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qu(s[a].image)):r.push(Qu(s[a]))}else r=Qu(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Qu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?pM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let gM=0;const ju=new I;class $n extends Da{constructor(e=$n.DEFAULT_IMAGE,n=$n.DEFAULT_MAPPING,i=tr,s=tr,r=ci,a=yo,o=Is,l=vi,c=$n.DEFAULT_ANISOTROPY,f=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=Ia(),this.name="",this.source=new sp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==G1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bl:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bl:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=G1;$n.DEFAULT_ANISOTROPY=1;const nm=class nm{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=_t(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(c+1)/2,b=(d+1)/2,A=(g+1)/2,S=(f+h)/4,v=(u+x)/4,y=(p+m)/4;return M>b&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=v/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=y/r),this.set(i,s,r,n),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=_t(this.x,e.x,n.x),this.y=_t(this.y,e.y,n.y),this.z=_t(this.z,e.z,n.z),this.w=_t(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=_t(this.x,e,n),this.y=_t(this.y,e,n),this.z=_t(this.z,e,n),this.w=_t(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nm.prototype.isVector4=!0;let Qt=nm;class xM extends Da{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Qt(0,0,e,n),this.scissorTest=!1,this.viewport=new Qt(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new sp(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends xM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class j1 extends $n{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vM extends $n{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cu=class Cu{constructor(e,n,i,s,r,a,o,l,c,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,u,h,d,p,x,m)}set(e,n,i,s,r,a,o,l,c,f,u,h,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/ka.setFromMatrixColumn(e,0).length(),r=1/ka.setFromMatrixColumn(e,1).length(),a=1/ka.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,p=o*f,x=o*u;n[0]=l*f,n[4]=-l*u,n[8]=c,n[1]=d+p*c,n[5]=h-x*c,n[9]=-o*l,n[2]=x-h*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*f,d=l*u,p=c*f,x=c*u;n[0]=h+x*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*u,n[5]=a*f,n[9]=-o,n[2]=d*o-p,n[6]=x+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*f,d=l*u,p=c*f,x=c*u;n[0]=h-x*o,n[4]=-a*u,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*f,n[9]=x-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*f,d=a*u,p=o*f,x=o*u;n[0]=l*f,n[4]=p*c-d,n[8]=h*c+x,n[1]=l*u,n[5]=x*c+h,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,p=o*l,x=o*c;n[0]=l*f,n[4]=x-h*u,n[8]=p*u+d,n[1]=u,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*u+p,n[10]=h-x*u}else if(e.order==="XZY"){const h=a*l,d=a*c,p=o*l,x=o*c;n[0]=l*f,n[4]=-u,n[8]=c*f,n[1]=h*u+x,n[5]=a*f,n[9]=d*u-p,n[2]=p*u-d,n[6]=o*f,n[10]=x*u+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_M,e,MM)}lookAt(e,n,i){const s=this.elements;return hi.subVectors(e,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),vr.crossVectors(i,hi),vr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),vr.crossVectors(i,hi)),vr.normalize(),Sc.crossVectors(hi,vr),s[0]=vr.x,s[4]=Sc.x,s[8]=hi.x,s[1]=vr.y,s[5]=Sc.y,s[9]=hi.y,s[2]=vr.z,s[6]=Sc.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],b=i[11],A=i[15],S=s[0],v=s[4],y=s[8],P=s[12],T=s[1],L=s[5],D=s[9],O=s[13],F=s[2],k=s[6],B=s[10],z=s[14],K=s[3],W=s[7],R=s[11],U=s[15];return r[0]=a*S+o*T+l*F+c*K,r[4]=a*v+o*L+l*k+c*W,r[8]=a*y+o*D+l*B+c*R,r[12]=a*P+o*O+l*z+c*U,r[1]=f*S+u*T+h*F+d*K,r[5]=f*v+u*L+h*k+d*W,r[9]=f*y+u*D+h*B+d*R,r[13]=f*P+u*O+h*z+d*U,r[2]=p*S+x*T+m*F+g*K,r[6]=p*v+x*L+m*k+g*W,r[10]=p*y+x*D+m*B+g*R,r[14]=p*P+x*O+m*z+g*U,r[3]=_*S+M*T+b*F+A*K,r[7]=_*v+M*L+b*k+A*W,r[11]=_*y+M*D+b*B+A*R,r[15]=_*P+M*O+b*z+A*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*h,M=o*d-c*u,b=o*h-l*u,A=a*d-c*f,S=a*h-l*f,v=a*u-o*f;return n*(x*_-m*M+g*b)-i*(p*_-m*A+g*S)+s*(p*M-x*A+g*v)-r*(p*b-x*S+m*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return n*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=n*o-i*a,M=n*l-s*a,b=n*c-r*a,A=i*l-s*o,S=i*c-r*o,v=s*c-r*l,y=f*x-u*p,P=f*m-h*p,T=f*g-d*p,L=u*m-h*x,D=u*g-d*x,O=h*g-d*m,F=_*O-M*D+b*L+A*T-S*P+v*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/F;return e[0]=(o*O-l*D+c*L)*k,e[1]=(s*D-i*O-r*L)*k,e[2]=(x*v-m*S+g*A)*k,e[3]=(h*S-u*v-d*A)*k,e[4]=(l*T-a*O-c*P)*k,e[5]=(n*O-s*T+r*P)*k,e[6]=(m*b-p*v-g*M)*k,e[7]=(f*v-h*b+d*M)*k,e[8]=(a*D-o*T+c*y)*k,e[9]=(i*T-n*D-r*y)*k,e[10]=(p*S-x*b+g*_)*k,e[11]=(u*b-f*S-d*_)*k,e[12]=(o*P-a*L-l*y)*k,e[13]=(n*L-i*P+s*y)*k,e[14]=(x*M-p*A-m*_)*k,e[15]=(f*A-u*M+h*_)*k,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,x=a*f,m=a*u,g=o*u,_=l*c,M=l*f,b=l*u,A=i.x,S=i.y,v=i.z;return s[0]=(1-(x+g))*A,s[1]=(d+b)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(h+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=ka.set(s[0],s[1],s[2]).length();const o=ka.set(s[4],s[5],s[6]).length(),l=ka.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);const c=1/a,f=1/o,u=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=f,Gi.elements[5]*=f,Gi.elements[6]*=f,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,n.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=ns,l=!1){const c=this.elements,f=2*r/(n-e),u=2*r/(i-s),h=(n+e)/(n-e),d=(i+s)/(i-s);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ns)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zl)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=ns,l=!1){const c=this.elements,f=2/(n-e),u=2/(i-s),h=-(n+e)/(n-e),d=-(i+s)/(i-s);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ns)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===zl)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Cu.prototype.isMatrix4=!0;let wt=Cu;const ka=new I,Gi=new wt,_M=new I(0,0,0),MM=new I(1,1,1),vr=new I,Sc=new I,hi=new I,Em=new wt,Am=new fs;class Bi{constructor(e=0,n=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class ex{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bM=0;const Tm=new I,za=new fs,$s=new wt,wc=new I,Ho=new I,yM=new I,SM=new fs,Rm=new I(1,0,0),Cm=new I(0,1,0),Pm=new I(0,0,1),Lm={type:"added"},wM={type:"removed"},Ha={type:"childadded",child:null},ed={type:"childremoved",child:null};let td=!0,nd=!0;class bn extends Da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new I,n=new Bi,i=new fs,s=new I(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new lt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new ex,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return za.setFromAxisAngle(e,n),this.quaternion.multiply(za),this}rotateOnWorldAxis(e,n){return za.setFromAxisAngle(e,n),this.quaternion.premultiply(za),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Cm,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,n){return Tm.copy(e).applyQuaternion(this.quaternion),this.position.add(Tm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Cm,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($s.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?wc.copy(e):wc.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$s.lookAt(Ho,wc,this.up):$s.lookAt(wc,Ho,this.up),this.quaternion.setFromRotationMatrix($s),s&&($s.extractRotation(s.matrixWorld),za.setFromRotationMatrix($s),this.quaternion.premultiply(za.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lm),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(wM),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$s.multiply(e.parent.matrixWorld)),e.applyMatrix4($s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lm),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,yM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,SM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}}bn.DEFAULT_UP=new I(0,1,0);class In extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const EM={type:"move"};class id{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=n.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(EM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new In;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function sd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Be{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=Pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Pt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=Pt.workingColorSpace){if(e=np(e,1),n=_t(n,0,1),i=_t(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=sd(a,r,e+1/3),this.g=sd(a,r,e),this.b=sd(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,n=ai){function i(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ai){const i=tx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return Pt.workingToColorSpace(kn.copy(this),e),Math.round(_t(kn.r*255,0,255))*65536+Math.round(_t(kn.g*255,0,255))*256+Math.round(_t(kn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Pt.workingColorSpace){Pt.workingToColorSpace(kn.copy(this),n);const i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=Pt.workingColorSpace){return Pt.workingToColorSpace(kn.copy(this),n),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=ai){Pt.workingToColorSpace(kn.copy(this),e);const n=kn.r,i=kn.g,s=kn.b;return e!==ai?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+n,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Vi),e.getHSL(qr),Vi.s===0&&(Vi.h=qr.h),qr.s===0&&(qr.h=Vi.h);const i=yl(Vi.h,qr.h,n),s=yl(Vi.s,qr.s,n),r=yl(Vi.l,qr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Be;Be.NAMES=tx;class rp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=n,this.far=i}clone(){return new rp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lo extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Wi=new I,Xs=new I,rd=new I,qs=new I,Ga=new I,Va=new I,Dm=new I,ad=new I,od=new I,ld=new I,cd=new Qt,fd=new Qt,ud=new Qt;class Ar{constructor(e=new I,n=new I,i=new I){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Wi.subVectors(e,n),s.cross(Wi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Wi.subVectors(s,n),Xs.subVectors(i,n),rd.subVectors(e,n);const a=Wi.dot(Wi),o=Wi.dot(Xs),l=Wi.dot(rd),c=Xs.dot(Xs),f=Xs.dot(rd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,qs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qs.x),l.addScaledVector(a,qs.y),l.addScaledVector(o,qs.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return cd.setScalar(0),fd.setScalar(0),ud.setScalar(0),cd.fromBufferAttribute(e,n),fd.fromBufferAttribute(e,i),ud.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cd,r.x),a.addScaledVector(fd,r.y),a.addScaledVector(ud,r.z),a}static isFrontFacing(e,n,i,s){return Wi.subVectors(i,n),Xs.subVectors(e,n),Wi.cross(Xs).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),Wi.cross(Xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ar.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ar.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Ar.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Ar.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ar.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,o;Ga.subVectors(s,i),Va.subVectors(r,i),ad.subVectors(e,i);const l=Ga.dot(ad),c=Va.dot(ad);if(l<=0&&c<=0)return n.copy(i);od.subVectors(e,s);const f=Ga.dot(od),u=Va.dot(od);if(f>=0&&u<=f)return n.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(Ga,a);ld.subVectors(e,r);const d=Ga.dot(ld),p=Va.dot(ld);if(p>=0&&d<=p)return n.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Va,o);const m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Dm.subVectors(r,s),o=(u-f)/(u-f+(d-p)),n.copy(s).addScaledVector(Dm,o);const g=1/(m+x+h);return a=x*g,o=h*g,n.copy(i).addScaledVector(Ga,a).addScaledVector(Va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint($i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint($i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=$i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Go),Ac.subVectors(this.max,Go),Wa.subVectors(e.a,Go),$a.subVectors(e.b,Go),Xa.subVectors(e.c,Go),!dd(AM,Wa,$a,Xa,Ac)))return!1;_r.subVectors($a,Wa),Mr.subVectors(Xa,$a),Yr.subVectors(Wa,Xa);let n=[0,-_r.z,_r.y,0,-Mr.z,Mr.y,0,-Yr.z,Yr.y,_r.z,0,-_r.x,Mr.z,0,-Mr.x,Yr.z,0,-Yr.x,-_r.y,_r.x,0,-Mr.y,Mr.x,0,-Yr.y,Yr.x,0];return dd(n,Wa,$a,Xa,Ac)?(Tc.crossVectors(_r,Mr),n=[Tc.x,Tc.y,Tc.z],dd(n,Wa,$a,Xa,Ac)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ys=[new I,new I,new I,new I,new I,new I,new I,new I],$i=new I,Ec=new ds,Wa=new I,$a=new I,Xa=new I,_r=new I,Mr=new I,Yr=new I,Go=new I,Ac=new I,Tc=new I,Kr=new I,AM=[1,0,0,0,1,0,0,0,1];function dd(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Kr.fromArray(t,r);const o=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=e.dot(Kr),c=n.dot(Kr),f=i.dot(Kr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const pn=new I,Rc=new he;let TM=0;class Ui extends Da{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:TM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=q_,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?ip(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Rc.fromBufferAttribute(this,n),Rc.applyMatrix3(e),this.setXY(n,Rc.x,Rc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyMatrix3(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyMatrix4(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.applyNormalMatrix(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)pn.fromBufferAttribute(this,n),pn.transformDirection(e),this.setXYZ(n,pn.x,pn.y,pn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Z1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Q1(e,this.array)}}class nx extends Ui{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ix extends Ui{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mt extends Ui{constructor(e,n,i){super(new Float32Array(e),n,i)}}const RM=new ds,Vo=new I,hd=new I;class Na{constructor(e=new I,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):RM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const n=Vo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(hd)),this.expandByPoint(Vo.copy(e.center).sub(hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let CM=0;const wi=new wt,pd=new bn,qa=new I,pi=new ds,Wo=new ds,ms=new I,Cc=new I,Pc=new I;class tn extends Da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y_(e)?ix:nx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,n,i){return wi.makeTranslation(e,n,i),this.applyMatrix4(wi),this}scale(e,n,i){return wi.makeScale(e,n,i),this.applyMatrix4(wi),this}lookAt(e){return pd.lookAt(e),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qa).negate(),this.translate(qa.x,qa.y,qa.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,pi.min),Pc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Pc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];Wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Cc.addVectors(pi.min,Wo.min),Pc.addVectors(pi.max,Wo.max),pi.expandByPoint(Cc),pi.expandByPoint(Pc)):(pi.expandByPoint(Wo.min),pi.expandByPoint(Wo.max))}pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ms.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ms));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ms.fromBufferAttribute(o,c),l&&(qa.fromBufferAttribute(e,c),ms.add(qa)),s=Math.max(s,i.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;const f=new I,u=new I,h=new I,d=new he,p=new he,x=new he,m=new I,g=new I;function _(P,T,L){c[P]=c[T]=c[L]=1,f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),u.sub(f),h.sub(f),p.sub(d),x.sub(d);const D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[P].add(m),o[T].add(m),o[L].add(m),l[P].add(g),l[T].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,T=M.length;P<T;++P){const L=M[P],D=L.start,O=L.count;for(let F=D,k=Math.min(e.count,D+O);F<k;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new I,A=new I,S=new I,v=new I;function y(P){S.fromBufferAttribute(s,P),v.copy(S);const T=o[P];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),A.crossVectors(v,T);const D=A.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,D)}for(let P=0,T=i.count;P<T;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ui(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,f=new I,u=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=n.count;h<d;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ms.fromBufferAttribute(e,n),ms.normalize(),e.setXYZ(n,ms.x,ms.y,ms.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new Ui(h,f,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new tn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);n.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=e(h,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(n))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const md=new I,PM=new I,LM=new lt;class wr{constructor(e=new I(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=md.subVectors(i,n).cross(PM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||LM.getNormalMatrix(e),s=this.coplanarPoint(md).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let DM=0;class hr extends Da{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=Ml,this.side=ba,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=N1,this.blendDst=U1,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ku,this.stencilZFail=Ku,this.stencilZPass=Ku,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ks=new I,gd=new I,Lc=new I,Dc=new I;class ap{constructor(e=new I,n=new I(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ks)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ks.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ks.copy(this.origin).addScaledVector(this.direction,n),Ks.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){gd.copy(e).add(n).multiplyScalar(.5),Lc.copy(n).sub(e).normalize(),Dc.copy(this.origin).sub(gd);const r=e.distanceTo(n)*.5,a=-this.direction.dot(Lc),o=Dc.dot(this.direction),l=-Dc.dot(Lc),c=Dc.lengthSq(),f=Math.abs(1-a*a);let u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){const x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gd).addScaledVector(Lc,h),d}intersectSphere(e,n){if(e.radius<0)return null;Ks.subVectors(e.center,this.origin);const i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Ks)!==null}intersectTriangle(e,n,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=n.x-a.x,x=n.y-a.y,m=n.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(f);let v,y,P,T,L,D,O,F,k,B,z,K;if(b>=A&&b>=S?(P=l,D=u,k=p,K=g,l>=0?(v=c,y=f,T=h,L=d,O=x,F=m,B=_,z=M):(v=f,y=c,T=d,L=h,O=m,F=x,B=M,z=_)):A>=S?(P=c,D=h,k=x,K=_,c>=0?(v=f,y=l,T=d,L=u,O=m,F=p,B=M,z=g):(v=l,y=f,T=u,L=d,O=p,F=m,B=g,z=M)):(P=f,D=d,k=m,K=M,f>=0?(v=l,y=c,T=u,L=h,O=p,F=x,B=g,z=_):(v=c,y=l,T=h,L=u,O=x,F=p,B=_,z=g)),P===0)return null;const W=v/P,R=y/P,U=1/P,J=T-W*D,pe=L-R*D,$=O-W*k,re=F-R*k,ye=B-W*K,ke=z-R*K,ce=ye*re-ke*$,oe=J*ke-pe*ye,Re=$*pe-re*J;if(s){if(ce<0||oe<0||Re<0)return null}else if((ce<0||oe<0||Re<0)&&(ce>0||oe>0||Re>0))return null;const we=ce+oe+Re;if(we===0)return null;const Je=U*(ce*D+oe*k+Re*K);return(we>0?Je<0:Je>0)?null:this.at(Je/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Im=new wt,Jr=new ap,Ic=new Na,Nm=new I,Nc=new I,Uc=new I,Oc=new I,Um=new I,Om=new I,Fm=new I,Fc=new he,Bc=new he,kc=new he,xd=new Qt,zc=new Qt,Bm=new I,Hc=new I;class en extends bn{constructor(e=new tn,n=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);const l=this.morphTargetInfluences;if(a&&l){zc.setScalar(0);for(let c=0,f=a.length;c<f;c++){const u=l[c];u!==0&&(xd.fromBufferAttribute(a[c],n),o?zc.addScaledVector(xd,u):zc.addScaledVector(xd.sub(i),u))}i.add(zc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(r),Jr.copy(e.ray).recast(e.near),!(Ic.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Ic,Nm)===null||Jr.origin.distanceToSquared(Nm)>(e.far-e.near)**2))&&(Im.copy(r).invert(),Jr.copy(e.ray).applyMatrix4(Im),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Jr)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=M;b<A;b+=3){const S=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);s=Gc(this,g,e,i,c,f,u,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Gc(this,a,e,i,c,f,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=M;b<A;b+=3){const S=b,v=b+1,y=b+2;s=Gc(this,g,e,i,c,f,u,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=m,M=m+1,b=m+2;s=Gc(this,a,e,i,c,f,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function IM(t,e,n,i,s,r,a,o){let l;if(e.side===Wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ba,o),l===null)return null;Hc.copy(o),Hc.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Hc);return c<n.near||c>n.far?null:{distance:c,point:Hc.clone(),object:t}}function Gc(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,Nc),t.getVertexAttribute("position",l,Uc),t.getVertexAttribute("position",c,Oc);const f=IM(t,e,n,i,Nc,Uc,Oc,Bm);if(f){const u=new I;Ar.getBarycoord(Bm,Nc,Uc,Oc,u),s&&(t.getVertexAttribute("uv",o,Fc),t.getVertexAttribute("uv",l,Bc),t.getVertexAttribute("uv",c,kc),f.uv=new he().addScaledVector(Fc,u.x).addScaledVector(Bc,u.y).addScaledVector(kc,u.z)),r&&(t.getVertexAttribute("uv1",o,Fc),t.getVertexAttribute("uv1",l,Bc),t.getVertexAttribute("uv1",c,kc),f.uv1=new he().addScaledVector(Fc,u.x).addScaledVector(Bc,u.y).addScaledVector(kc,u.z)),a&&(t.getVertexAttribute("normal",o,Um),t.getVertexAttribute("normal",l,Om),t.getVertexAttribute("normal",c,Fm),f.normal=new I().addScaledVector(Um,u.x).addScaledVector(Om,u.y).addScaledVector(Fm,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new I,materialIndex:0};Ar.getNormal(Nc,Uc,Oc,h.normal),f.face=h,f.barycoord=u}return f}class sx extends $n{constructor(e=null,n=1,i=1,s,r,a,o,l,c=fn,f=fn,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class n0 extends Ui{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ya=new wt,km=new wt,Vc=[],zm=new ds,NM=new wt,$o=new en,Xo=new Na;class Pr extends en{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new n0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,NM)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ya),zm.copy(e.boundingBox).applyMatrix4(Ya),this.boundingBox.union(zm)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ya),Xo.copy(e.boundingSphere).applyMatrix4(Ya),this.boundingSphere.union(Xo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){const i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ya),km.multiplyMatrices(i,Ya),$o.matrixWorld=km,$o.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){const l=Vc[a];l.instanceId=r,l.object=this,n.push(l)}Vc.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new n0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sx(new Float32Array(s*this.count),s,this.count,Q0,_i));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Zr=new Na,UM=new he(.5,.5),Wc=new I;class Hl{constructor(e=new wr,n=new wr,i=new wr,s=new wr,r=new wr,a=new wr){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ns,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,d-f,g-p,A-_).normalize(),s[1].setComponents(c+a,d+f,g+p,A+_).normalize(),s[2].setComponents(c+o,d+u,g+x,A+M).normalize(),s[3].setComponents(c-o,d-u,g-x,A-M).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,d-h,g-m,A-b).normalize();else if(s[4].setComponents(c-l,d-h,g-m,A-b).normalize(),n===ns)s[5].setComponents(c+l,d+h,g+m,A+b).normalize();else if(n===zl)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const n=UM.distanceTo(e.center);return Zr.radius=.7071067811865476+n,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Wc.x=s.normal.x>0?e.max.x:e.min.x,Wc.y=s.normal.y>0?e.max.y:e.min.y,Wc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hm=new wt;class op{constructor(){this.coordinateSystem=ns,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];Hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hl),i[s].setFromProjectionMatrix(Hm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Hl),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new op().copy(this)}}class OM extends hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ru=new I,au=new I,Gm=new wt,qo=new ap,$c=new Na,vd=new I,Vm=new I;class FM extends bn{constructor(e=new tn,n=new OM){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)ru.fromBufferAttribute(n,s-1),au.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=ru.distanceTo(au);e.setAttribute("lineDistance",new mt(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Gm.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Gm);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=f.getX(x),_=f.getX(x+1),M=Xc(this,e,qo,l,g,_,x);M&&n.push(M)}if(this.isLineLoop){const x=f.getX(p-1),m=f.getX(d),g=Xc(this,e,qo,l,x,m,p-1);g&&n.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){const g=Xc(this,e,qo,l,x,x+1,x);g&&n.push(g)}if(this.isLineLoop){const x=Xc(this,e,qo,l,p-1,d,p-1);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xc(t,e,n,i,s,r,a){const o=t.geometry.attributes.position;if(ru.fromBufferAttribute(o,s),au.fromBufferAttribute(o,r),n.distanceSqToSegment(ru,au,vd,Vm)>i)return;vd.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(vd);if(!(c<e.near||c>e.far))return{distance:c,point:Vm.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const Wm=new I,$m=new I;class BM extends FM{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Wm.fromBufferAttribute(n,s),$m.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wm.distanceTo($m);e.setAttribute("lineDistance",new mt(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kM extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xm=new wt,i0=new ap,qc=new Na,Yc=new I;class zM extends bn{constructor(e=new tn,n=new kM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;Xm.copy(s).invert(),i0.copy(e.ray).applyMatrix4(Xm);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){const m=c.getX(p);Yc.fromBufferAttribute(u,m),qm(Yc,m,l,s,e,n,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,x=d;p<x;p++)Yc.fromBufferAttribute(u,p),qm(Yc,p,l,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qm(t,e,n,i,s,r,a){const o=i0.distanceSqToPoint(t);if(o<n){const l=new I;i0.closestPointToPoint(t,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class rx extends $n{constructor(e=[],n=Or,i,s,r,a,o,l,c,f){super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ax extends $n{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ea extends $n{constructor(e,n,i=Bs,s,r,a,o=fn,l=fn,c,f=ur,u=1){if(f!==ur&&f!==Qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:u};super(h,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ox extends Ea{constructor(e,n=Bs,i=Or,s,r,a=fn,o=fn,l,c=ur){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,n,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lx extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hs extends tn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(u,2));function p(x,m,g,_,M,b,A,S,v,y,P){const T=b/v,L=A/y,D=b/2,O=A/2,F=S/2,k=v+1,B=y+1;let z=0,K=0;const W=new I;for(let R=0;R<B;R++){const U=R*L-O;for(let J=0;J<k;J++){const pe=J*T-D;W[x]=pe*_,W[m]=U*M,W[g]=F,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=S>0?1:-1,f.push(W.x,W.y,W.z),u.push(J/v),u.push(1-R/y),z+=1}}for(let R=0;R<y;R++)for(let U=0;U<v;U++){const J=h+U+k*R,pe=h+U+k*(R+1),$=h+(U+1)+k*(R+1),re=h+(U+1)+k*R;l.push(J,pe,re),l.push(pe,$,re),K+=6}o.addGroup(d,K,P),d+=K,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vs extends tn{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let p=0;const x=[],m=i/2;let g=0;_(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function _(){const b=new I,A=new I;let S=0;const v=(n-e)/i;for(let y=0;y<=r;y++){const P=[],T=y/r,L=T*(n-e)+e;for(let D=0;D<=s;D++){const O=D/s,F=O*l+o,k=Math.sin(F),B=Math.cos(F);A.x=L*k,A.y=-T*i+m,A.z=L*B,u.push(A.x,A.y,A.z),b.set(k,v,B).normalize(),h.push(b.x,b.y,b.z),d.push(O,1-T),P.push(p++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){const T=x[P][y],L=x[P+1][y],D=x[P+1][y+1],O=x[P][y+1];(e>0||P!==0)&&(f.push(T,L,O),S+=3),(n>0||P!==r-1)&&(f.push(L,D,O),S+=3)}c.addGroup(g,S,0),g+=S}function M(b){const A=p,S=new he,v=new I;let y=0;const P=b===!0?e:n,T=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),p++;const L=p;for(let D=0;D<=s;D++){const F=D/s*l+o,k=Math.cos(F),B=Math.sin(F);v.x=P*B,v.y=m*T,v.z=P*k,u.push(v.x,v.y,v.z),h.push(0,T,0),S.x=k*.5+.5,S.y=B*.5*T+.5,d.push(S.x,S.y),p++}for(let D=0;D<s;D++){const O=A+D,F=L+D;b===!0?f.push(F,F+1,O):f.push(F+1,F,O),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lp extends Vs{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new lp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pu extends tn{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};const r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new I,b=new I,A=new I;for(let S=0;S<n.length;S+=3)d(n[S+0],M),d(n[S+1],b),d(n[S+2],A),l(M,b,A,_)}function l(_,M,b,A){const S=A+1,v=[];for(let y=0;y<=S;y++){v[y]=[];const P=_.clone().lerp(b,y/S),T=M.clone().lerp(b,y/S),L=S-y;for(let D=0;D<=L;D++)D===0&&y===S?v[y][D]=P:v[y][D]=P.clone().lerp(T,D/L)}for(let y=0;y<S;y++)for(let P=0;P<2*(S-y)-1;P++){const T=Math.floor(P/2);P%2===0?(h(v[y][T+1]),h(v[y+1][T]),h(v[y][T])):(h(v[y][T+1]),h(v[y+1][T+1]),h(v[y+1][T]))}}function c(_){const M=new I;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function f(){const _=new I;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const b=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(b,1-A)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const M=a[_+0],b=a[_+2],A=a[_+4],S=Math.max(M,b,A),v=Math.min(M,b,A);S>.9&&v<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,M){const b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function p(){const _=new I,M=new I,b=new I,A=new I,S=new he,v=new he,y=new he;for(let P=0,T=0;P<r.length;P+=9,T+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),S.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),A.copy(_).add(M).add(b).divideScalar(3);const L=m(A);x(S,T+0,_,L),x(v,T+2,M,L),x(y,T+4,b,L)}}function x(_,M,b,A){A<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.vertices,e.indices,e.radius,e.detail)}}class Ws{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let s=0;const r=i.length;let a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new he:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new I,s=[],r=[],a=[],o=new I,l=new wt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cp extends Ws{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new he){const i=n,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class HM extends cp{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fp(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return t+e*r+n*a+i*o}}}const Ym=new I,Km=new I,_d=new fp,Md=new fp,bd=new fp;class GM extends Ws{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new I){const i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Km.subVectors(s[0],s[1]).add(s[0]),c=Km);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ym.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ym),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),_d.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,p,x,m),Md.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,p,x,m),bd.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),Md.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),bd.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return i.set(_d.calc(l),Md.calc(l),bd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jm(t,e,n,i,s){const r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function VM(t,e){const n=1-t;return n*n*e}function WM(t,e){return 2*(1-t)*t*e}function $M(t,e){return t*t*e}function Sl(t,e,n,i){return VM(t,e)+WM(t,n)+$M(t,i)}function XM(t,e){const n=1-t;return n*n*n*e}function qM(t,e){const n=1-t;return 3*n*n*t*e}function YM(t,e){return 3*(1-t)*t*t*e}function KM(t,e){return t*t*t*e}function wl(t,e,n,i,s){return XM(t,e)+qM(t,n)+YM(t,i)+KM(t,s)}class cx extends Ws{constructor(e=new he,n=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new he){const i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wl(e,s.x,r.x,a.x,o.x),wl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class JM extends Ws{constructor(e=new I,n=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new I){const i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wl(e,s.x,r.x,a.x,o.x),wl(e,s.y,r.y,a.y,o.y),wl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fx extends Ws{constructor(e=new he,n=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new he){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new he){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ZM extends Ws{constructor(e=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new I){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ux extends Ws{constructor(e=new he,n=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new he){const i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Sl(e,s.x,r.x,a.x),Sl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class QM extends Ws{constructor(e=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new I){const i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Sl(e,s.x,r.x,a.x),Sl(e,s.y,r.y,a.y),Sl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dx extends Ws{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new he){const i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Jm(o,l.x,c.x,f.x,u.x),Jm(o,l.y,c.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new he().fromArray(s))}return this}}var s0=Object.freeze({__proto__:null,ArcCurve:HM,CatmullRomCurve3:GM,CubicBezierCurve:cx,CubicBezierCurve3:JM,EllipseCurve:cp,LineCurve:fx,LineCurve3:ZM,QuadraticBezierCurve:ux,QuadraticBezierCurve3:QM,SplineCurve:dx});class jM extends Ws{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new s0[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const s=e.curves[n];this.curves.push(new s0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Zm extends jM{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new fx(this.currentPoint.clone(),new he(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){const r=new ux(this.currentPoint.clone(),new he(e,n),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){const o=new cx(this.currentPoint.clone(),new he(e,n),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new dx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){const c=new cp(e,n,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ac extends Zm{constructor(e){super(e),this.uuid=Ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const s=e.holes[n];this.holes.push(new Zm().fromJSON(s))}return this}}function eb(t,e,n=2){const i=e&&e.length,s=i?e[0]*n:t.length;let r=hx(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=rb(t,e,r,n)),t.length>80*n){o=t[0],l=t[1];let f=o,u=l;for(let h=n;h<s;h+=n){const d=t[h],p=t[h+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Gl(r,a,n,o,l,c,0),a}function hx(t,e,n,i,s){let r;if(s===gb(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Qm(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Qm(a/i|0,t[a],t[a+1],r);return r&&Eo(r,r.next)&&(Wl(r),r=r.next),r}function Aa(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Eo(n,n.next)||rn(n.prev,n,n.next)===0)){if(Wl(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Gl(t,e,n,i,s,r,a){if(!t)return;!a&&r&&fb(t,i,s,r);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(r?nb(t,i,s,r):tb(t)){e.push(l.i,t.i,c.i),Wl(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=ib(Aa(t),e),Gl(t,e,n,i,s,r,2)):a===2&&sb(t,e,n,i,s,r):Gl(Aa(t),e,n,i,s,r,1);break}}}function tb(t){const e=t.prev,n=t,i=t.next;if(rn(e,n,i)>=0)return!1;const s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&fl(s,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nb(t,e,n,i){const s=t.prev,r=t,a=t.next;if(rn(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(f,u,h),x=Math.max(o,l,c),m=Math.max(f,u,h),g=r0(d,p,e,n,i),_=r0(x,m,e,n,i);let M=t.prevZ,b=t.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&fl(o,f,l,u,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&fl(o,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&fl(o,f,l,u,c,h,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&fl(o,f,l,u,c,h,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ib(t,e){let n=t;do{const i=n.prev,s=n.next.next;!Eo(i,s)&&mx(i,n,n.next,s)&&Vl(i,s)&&Vl(s,i)&&(e.push(i.i,n.i,s.i),Wl(n),Wl(n.next),n=t=s),n=n.next}while(n!==t);return Aa(n)}function sb(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hb(a,o)){let l=gx(a,o);a=Aa(a,a.next),l=Aa(l,l.next),Gl(a,e,n,i,s,r,0),Gl(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function rb(t,e,n,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=hx(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(db(c))}s.sort(ab);for(let r=0;r<s.length;r++)n=ob(s[r],n);return n}function ab(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function ob(t,e){const n=lb(t,e);if(!n)return e;const i=gx(n,t);return Aa(i,i.next),Aa(n,n.next)}function lb(t,e){let n=e;const i=t.x,s=t.y;let r=-1/0,a;if(Eo(t,n))return n;do{if(Eo(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){const u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r&&(r=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&px(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){const u=Math.abs(s-n.y)/(i-n.x);Vl(n,t)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&cb(a,n)))&&(a=n,f=u)}n=n.next}while(n!==o);return a}function cb(t,e){return rn(t.prev,t,e.prev)<0&&rn(e.next,t,t.next)<0}function fb(t,e,n,i){let s=t;do s.z===0&&(s.z=r0(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,ub(s)}function ub(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function r0(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function db(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function px(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function fl(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&px(t,e,n,i,s,r,a,o)}function hb(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!pb(t,e)&&(Vl(t,e)&&Vl(e,t)&&mb(t,e)&&(rn(t.prev,t,e.prev)||rn(t,e.prev,e))||Eo(t,e)&&rn(t.prev,t,t.next)>0&&rn(e.prev,e,e.next)>0)}function rn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Eo(t,e){return t.x===e.x&&t.y===e.y}function mx(t,e,n,i){const s=Jc(rn(t,e,n)),r=Jc(rn(t,e,i)),a=Jc(rn(n,i,t)),o=Jc(rn(n,i,e));return!!(s!==r&&a!==o||s===0&&Kc(t,n,e)||r===0&&Kc(t,i,e)||a===0&&Kc(n,t,i)||o===0&&Kc(n,e,i))}function Kc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Jc(t){return t>0?1:t<0?-1:0}function pb(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&mx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Vl(t,e){return rn(t.prev,t,t.next)<0?rn(t,e,t.next)>=0&&rn(t,t.prev,e)>=0:rn(t,e,t.prev)<0||rn(t,t.next,e)<0}function mb(t,e){let n=t,i=!1;const s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function gx(t,e){const n=a0(t.i,t.x,t.y),i=a0(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Qm(t,e,n,i){const s=a0(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wl(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function a0(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gb(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class xb{static triangulate(e,n,i=2){return eb(e,n,i)}}class ao{static area(e){const n=e.length;let i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ao.area(e)<0}static triangulateShape(e,n){const i=[],s=[],r=[];jm(e),eg(i,e);let a=e.length;n.forEach(jm);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,eg(i,n[l]);const o=xb.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function jm(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function eg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Do extends tn{constructor(e=new ac([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const g=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:vb;let M,b=!1,A,S,v,y;if(g){M=g.getSpacedPoints(f),b=!0,h=!1;const se=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(f,se),S=new I,v=new I,y=new I}h||(m=0,d=0,p=0,x=0);const P=o.extractPoints(c);let T=P.shape;const L=P.holes;!ao.isClockWise(T)&&(T=T.reverse());for(let se=0,_e=L.length;se<_e;se++){const xe=L[se];ao.isClockWise(xe)&&(L[se]=xe.reverse())}function O(se){const xe=10000000000000001e-36;let Ce=se[0];for(let Me=1;Me<=se.length;Me++){const rt=Me%se.length,We=se[rt],gt=We.x-Ce.x,bt=We.y-Ce.y,ft=gt*gt+bt*bt,H=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ce.x),Math.abs(Ce.y)),nn=xe*H*H;if(ft<=nn){se.splice(rt,1),Me--;continue}Ce=We}}O(T),L.forEach(O);const F=L.length,k=T;for(let se=0;se<F;se++){const _e=L[se];T=T.concat(_e)}function B(se,_e,xe){return _e||Ot("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(_e,xe)}const z=T.length;function K(se,_e,xe){let Ce,Me,rt;const We=se.x-_e.x,gt=se.y-_e.y,bt=xe.x-se.x,ft=xe.y-se.y,H=We*We+gt*gt,nn=We*ft-gt*bt;if(Math.abs(nn)>Number.EPSILON){const ct=Math.sqrt(H),kt=Math.sqrt(bt*bt+ft*ft),ae=_e.x-gt/ct,Ut=_e.y+We/ct,Xe=xe.x-ft/kt,at=xe.y+bt/kt,C=((Xe-ae)*ft-(at-Ut)*bt)/(We*ft-gt*bt);Ce=ae+We*C-se.x,Me=Ut+gt*C-se.y;const w=Ce*Ce+Me*Me;if(w<=2)return new he(Ce,Me);rt=Math.sqrt(w/2)}else{let ct=!1;We>Number.EPSILON?bt>Number.EPSILON&&(ct=!0):We<-Number.EPSILON?bt<-Number.EPSILON&&(ct=!0):Math.sign(gt)===Math.sign(ft)&&(ct=!0),ct?(Ce=-gt,Me=We,rt=Math.sqrt(H)):(Ce=We,Me=gt,rt=Math.sqrt(H/2))}return new he(Ce/rt,Me/rt)}const W=[];for(let se=0,_e=k.length,xe=_e-1,Ce=se+1;se<_e;se++,xe++,Ce++)xe===_e&&(xe=0),Ce===_e&&(Ce=0),W[se]=K(k[se],k[xe],k[Ce]);const R=[];let U,J=W.concat();for(let se=0,_e=F;se<_e;se++){const xe=L[se];U=[];for(let Ce=0,Me=xe.length,rt=Me-1,We=Ce+1;Ce<Me;Ce++,rt++,We++)rt===Me&&(rt=0),We===Me&&(We=0),U[Ce]=K(xe[Ce],xe[rt],xe[We]);R.push(U),J=J.concat(U)}let pe;if(m===0)pe=ao.triangulateShape(k,L);else{const se=[],_e=[];for(let xe=0;xe<m;xe++){const Ce=xe/m,Me=d*Math.cos(Ce*Math.PI/2),rt=p*Math.sin(Ce*Math.PI/2)+x;for(let We=0,gt=k.length;We<gt;We++){const bt=B(k[We],W[We],rt);oe(bt.x,bt.y,-Me),Ce===0&&se.push(bt)}for(let We=0,gt=F;We<gt;We++){const bt=L[We];U=R[We];const ft=[];for(let H=0,nn=bt.length;H<nn;H++){const ct=B(bt[H],U[H],rt);oe(ct.x,ct.y,-Me),Ce===0&&ft.push(ct)}Ce===0&&_e.push(ft)}}pe=ao.triangulateShape(se,_e)}const $=pe.length,re=p+x;for(let se=0;se<z;se++){const _e=h?B(T[se],J[se],re):T[se];b?(v.copy(A.normals[0]).multiplyScalar(_e.x),S.copy(A.binormals[0]).multiplyScalar(_e.y),y.copy(M[0]).add(v).add(S),oe(y.x,y.y,y.z)):oe(_e.x,_e.y,0)}for(let se=1;se<=f;se++)for(let _e=0;_e<z;_e++){const xe=h?B(T[_e],J[_e],re):T[_e];b?(v.copy(A.normals[se]).multiplyScalar(xe.x),S.copy(A.binormals[se]).multiplyScalar(xe.y),y.copy(M[se]).add(v).add(S),oe(y.x,y.y,y.z)):oe(xe.x,xe.y,u/f*se)}for(let se=m-1;se>=0;se--){const _e=se/m,xe=d*Math.cos(_e*Math.PI/2),Ce=p*Math.sin(_e*Math.PI/2)+x;for(let Me=0,rt=k.length;Me<rt;Me++){const We=B(k[Me],W[Me],Ce);oe(We.x,We.y,u+xe)}for(let Me=0,rt=L.length;Me<rt;Me++){const We=L[Me];U=R[Me];for(let gt=0,bt=We.length;gt<bt;gt++){const ft=B(We[gt],U[gt],Ce);b?oe(ft.x,ft.y+M[f-1].y,M[f-1].x+xe):oe(ft.x,ft.y,u+xe)}}}ye(),ke();function ye(){const se=s.length/3;if(h){let _e=0,xe=z*_e;for(let Ce=0;Ce<$;Ce++){const Me=pe[Ce];Re(Me[2]+xe,Me[1]+xe,Me[0]+xe)}_e=f+m*2,xe=z*_e;for(let Ce=0;Ce<$;Ce++){const Me=pe[Ce];Re(Me[0]+xe,Me[1]+xe,Me[2]+xe)}}else{for(let _e=0;_e<$;_e++){const xe=pe[_e];Re(xe[2],xe[1],xe[0])}for(let _e=0;_e<$;_e++){const xe=pe[_e];Re(xe[0]+z*f,xe[1]+z*f,xe[2]+z*f)}}i.addGroup(se,s.length/3-se,0)}function ke(){const se=s.length/3;let _e=0;ce(k,_e),_e+=k.length;for(let xe=0,Ce=L.length;xe<Ce;xe++){const Me=L[xe];ce(Me,_e),_e+=Me.length}i.addGroup(se,s.length/3-se,1)}function ce(se,_e){let xe=se.length;for(;--xe>=0;){const Ce=xe;let Me=xe-1;Me<0&&(Me=se.length-1);for(let rt=0,We=f+m*2;rt<We;rt++){const gt=z*rt,bt=z*(rt+1),ft=_e+Ce+gt,H=_e+Me+gt,nn=_e+Me+bt,ct=_e+Ce+bt;we(ft,H,nn,ct)}}}function oe(se,_e,xe){l.push(se),l.push(_e),l.push(xe)}function Re(se,_e,xe){Je(se),Je(_e),Je(xe);const Ce=s.length/3,Me=_.generateTopUV(i,s,Ce-3,Ce-2,Ce-1);Ze(Me[0]),Ze(Me[1]),Ze(Me[2])}function we(se,_e,xe,Ce){Je(se),Je(_e),Je(Ce),Je(_e),Je(xe),Je(Ce);const Me=s.length/3,rt=_.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);Ze(rt[0]),Ze(rt[1]),Ze(rt[3]),Ze(rt[1]),Ze(rt[2]),Ze(rt[3])}function Je(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Ze(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return _b(n,i,e)}static fromJSON(e,n){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=n[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new s0[s.type]().fromJSON(s)),new Do(i,e.options)}}const vb={generateTopUV:function(t,e,n,i,s){const r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,f)]},generateSideWallUV:function(t,e,n,i,s,r){const a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],u=e[i*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(h,1-p),new he(x,1-g)]:[new he(o,1-l),new he(f,1-u),new he(d,1-p),new he(m,1-g)]}};function _b(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){const r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class Lu extends Pu{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Lu(e.radius,e.detail)}}class up extends tn{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=_t(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],f=1/n,u=new I,h=new he,d=new I,p=new I,x=new I;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=n;_++){const M=i+_*f*s,b=Math.sin(M),A=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),h.x=_/n,h.y=S/(e.length-1),o.push(h.x,h.y);const v=l[3*S+0]*b,y=l[3*S+1],P=l[3*S+0]*A;c.push(v,y,P)}}for(let _=0;_<n;_++)for(let M=0;M<e.length-1;M++){const b=M+_*e.length,A=b,S=b+e.length,v=b+e.length+1,y=b+1;r.push(A,S,y),r.push(v,y,S)}this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("uv",new mt(o,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new up(e.points,e.segments,e.phiStart,e.phiLength)}}class dp extends Pu{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new dp(e.radius,e.detail)}}class pr extends tn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=e/o,h=n/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){const _=g*h-a;for(let M=0;M<c;M++){const b=M*u-r;p.push(b,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const M=_+c*g,b=_+c*(g+1),A=_+1+c*(g+1),S=_+1+c*g;d.push(M,b,S),d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ua extends tn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new I,h=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const _=[],M=g/i,b=a+M*o,A=e*Math.cos(b),S=Math.sqrt(e*e-A*A);let v=0;g===0&&a===0?v=.5/n:g===i&&l===Math.PI&&(v=-.5/n);for(let y=0;y<=n;y++){const P=y/n,T=s+P*r;u.x=-S*Math.cos(T),u.y=A,u.z=S*Math.sin(T),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(P+v,1-M),_.push(c++)}f.push(_)}for(let g=0;g<i;g++)for(let _=0;_<n;_++){const M=f[g][_+1],b=f[g][_],A=f[g+1][_],S=f[g+1][_+1];(g!==0||a>0)&&d.push(M,b,S),(g!==i-1||l<Math.PI)&&d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Du extends tn{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],f=[],u=[],h=new I,d=new I,p=new I;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let g=0;g<=s;g++){const _=g/s*r;d.x=(e+n*Math.cos(m))*Math.cos(_),d.y=(e+n*Math.cos(m))*Math.sin(_),d.z=n*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),f.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Du(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Mb extends hr{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Ao(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(tg(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(tg(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Jn(t){const e={};for(let n=0;n<t.length;n++){const i=Ao(t[n]);for(const s in i)e[s]=i[s]}return e}function tg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function bb(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const yb={clone:Ao,merge:Jn};var Sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ks extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sb,this.fragmentShader=wb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Eb extends ks{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vx extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mr extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ab extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tb extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Iu extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class _x extends Iu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const yd=new wt,ng=new I,ig=new I;class hp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ng.setFromMatrixPosition(e.matrixWorld),n.position.copy(ng),ig.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ig),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yd,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===zl||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zc=new I,Qc=new fs,gs=new I;class pp extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zc,Qc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Qc,gs.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Zc,Qc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Qc,gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const br=new I,sg=new he,rg=new he;class jn extends pp{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,n){return this.getViewBounds(e,sg,rg),n.subVectors(rg,sg)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Rb extends hp{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Cb extends Iu{constructor(e,n,i=0,s=Math.PI/3,r=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class Pb extends hp{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lb extends Iu{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Mx extends pp{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Db extends hp{constructor(){super(new Mx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class o0 extends Iu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Db}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ka=-90,Ja=1;class mp extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Ka,Ja,e,n);s.layers=this.layers,this.add(s);const r=new jn(Ka,Ja,e,n);r.layers=this.layers,this.add(r);const a=new jn(Ka,Ja,e,n);a.layers=this.layers,this.add(a);const o=new jn(Ka,Ja,e,n);o.layers=this.layers,this.add(o);const l=new jn(Ka,Ja,e,n);l.layers=this.layers,this.add(l);const c=new jn(Ka,Ja,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(const c of n)this.remove(c);if(e===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Ib extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ag(t,e,n,i){const s=Nb(i);switch(n){case X1:return t*e;case Q0:return t*e/s.components*s.byteLength;case j0:return t*e/s.components*s.byteLength;case wa:return t*e*2/s.components*s.byteLength;case ep:return t*e*2/s.components*s.byteLength;case Z0:return t*e*3/s.components*s.byteLength;case Is:return t*e*4/s.components*s.byteLength;case tp:return t*e*4/s.components*s.byteLength;case Af:case Tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rf:case Cf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Th:case Ch:return Math.max(t,16)*Math.max(e,8)/4;case Ah:case Rh:return Math.max(t,8)*Math.max(e,8)/2;case Ph:case Lh:case Ih:case Nh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Dh:case Qf:case Uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case kh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Jh:case Zh:case Qh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case jh:case e0:return Math.ceil(t/4)*Math.ceil(e/4)*8;case jf:case t0:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Nb(t){switch(t){case vi:case V1:return{byteLength:1,components:1};case kl:case W1:case cs:return{byteLength:2,components:1};case Y0:case K0:return{byteLength:2,components:4};case Bs:case q0:case _i:return{byteLength:4,components:1};case $1:case J0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:W0}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=W0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bx(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Ub(t){const e=new WeakMap;function n(l,c){const f=l.array,u=l.usage,h=f.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=t.HALF_FLOAT;else if(f instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=t.SHORT;else if(f instanceof Uint32Array)p=t.UNSIGNED_INT;else if(f instanceof Int32Array)p=t.INT;else if(f instanceof Int8Array)p=t.BYTE;else if(f instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){const u=c.array,h=c.updateRanges;if(t.bindBuffer(f,l),h.length===0)t.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){const x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const m=h[p];t.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Ob=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fb=`#ifdef USE_ALPHAHASH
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
#endif`,Bb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gb=`#ifdef USE_AOMAP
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
#endif`,Vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wb=`#ifdef USE_BATCHING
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
#endif`,$b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Jb=`#ifdef USE_BUMPMAP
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
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yy=`#ifdef USE_GRADIENTMAP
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
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ty=`#ifdef USE_ANISOTROPY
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Iy=`uniform sampler2D dfgLUT;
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
}`,Ny=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ky=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sS=`#ifdef USE_NORMALMAP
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
#endif`,rS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_S=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MS=`float getShadowMask() {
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
}`,bS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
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
#endif`,SS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wS=`#ifdef USE_SKINNING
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
#endif`,ES=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,TS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CS=`#ifdef USE_TRANSMISSION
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
#endif`,PS=`#ifdef USE_TRANSMISSION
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
#endif`,LS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const US=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OS=`uniform sampler2D t2D;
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
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform float backgroundBlurriness;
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
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`#include <common>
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
}`,GS=`#if DEPTH_PACKING == 3200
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
}`,VS=`#define DISTANCE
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
}`,WS=`#define DISTANCE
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qS=`uniform float scale;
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
}`,YS=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,JS=`uniform vec3 diffuse;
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
}`,ZS=`#define LAMBERT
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
}`,QS=`#define LAMBERT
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
}`,jS=`#define MATCAP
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
}`,ew=`#define MATCAP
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
}`,tw=`#define NORMAL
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
}`,nw=`#define NORMAL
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
}`,iw=`#define PHONG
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
}`,sw=`#define PHONG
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
}`,rw=`#define STANDARD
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
}`,aw=`#define STANDARD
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
}`,ow=`#define TOON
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
}`,lw=`#define TOON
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
}`,cw=`uniform float size;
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
}`,fw=`uniform vec3 diffuse;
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
}`,uw=`#include <common>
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
}`,dw=`uniform vec3 color;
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
}`,hw=`uniform float rotation;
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
}`,pw=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Ob,alphahash_pars_fragment:Fb,alphamap_fragment:Bb,alphamap_pars_fragment:kb,alphatest_fragment:zb,alphatest_pars_fragment:Hb,aomap_fragment:Gb,aomap_pars_fragment:Vb,batching_pars_vertex:Wb,batching_vertex:$b,begin_vertex:Xb,beginnormal_vertex:qb,bsdfs:Yb,iridescence_fragment:Kb,bumpmap_pars_fragment:Jb,clipping_planes_fragment:Zb,clipping_planes_pars_fragment:Qb,clipping_planes_pars_vertex:jb,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:sy,common:ry,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:fy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:hy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ty,envmap_vertex:xy,fog_vertex:vy,fog_pars_vertex:_y,fog_fragment:My,fog_pars_fragment:by,gradientmap_pars_fragment:yy,lightmap_pars_fragment:Sy,lights_lambert_fragment:wy,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ay,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Dy,lights_physical_pars_fragment:Iy,lights_fragment_begin:Ny,lights_fragment_maps:Uy,lights_fragment_end:Oy,lightprobes_pars_fragment:Fy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Vy,map_particle_fragment:Wy,map_particle_pars_fragment:$y,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphinstance_vertex:Yy,morphcolor_vertex:Ky,morphnormal_vertex:Jy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Qy,normal_fragment_begin:jy,normal_fragment_maps:eS,normal_pars_fragment:tS,normal_pars_vertex:nS,normal_vertex:iS,normalmap_pars_fragment:sS,clearcoat_normal_fragment_begin:rS,clearcoat_normal_fragment_maps:aS,clearcoat_pars_fragment:oS,iridescence_pars_fragment:lS,opaque_fragment:cS,packing:fS,premultiplied_alpha_fragment:uS,project_vertex:dS,dithering_fragment:hS,dithering_pars_fragment:pS,roughnessmap_fragment:mS,roughnessmap_pars_fragment:gS,shadowmap_pars_fragment:xS,shadowmap_pars_vertex:vS,shadowmap_vertex:_S,shadowmask_pars_fragment:MS,skinbase_vertex:bS,skinning_pars_vertex:yS,skinning_vertex:SS,skinnormal_vertex:wS,specularmap_fragment:ES,specularmap_pars_fragment:AS,tonemapping_fragment:TS,tonemapping_pars_fragment:RS,transmission_fragment:CS,transmission_pars_fragment:PS,uv_pars_fragment:LS,uv_pars_vertex:DS,uv_vertex:IS,worldpos_vertex:NS,background_vert:US,background_frag:OS,backgroundCube_vert:FS,backgroundCube_frag:BS,cube_vert:kS,cube_frag:zS,depth_vert:HS,depth_frag:GS,distance_vert:VS,distance_frag:WS,equirect_vert:$S,equirect_frag:XS,linedashed_vert:qS,linedashed_frag:YS,meshbasic_vert:KS,meshbasic_frag:JS,meshlambert_vert:ZS,meshlambert_frag:QS,meshmatcap_vert:jS,meshmatcap_frag:ew,meshnormal_vert:tw,meshnormal_frag:nw,meshphong_vert:iw,meshphong_frag:sw,meshphysical_vert:rw,meshphysical_frag:aw,meshtoon_vert:ow,meshtoon_frag:lw,points_vert:cw,points_frag:fw,shadow_vert:uw,shadow_frag:dw,sprite_vert:hw,sprite_frag:pw};class gp extends as{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new rx(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new ks({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:ho});r.uniforms.tEquirect.value=n;const a=new en(s,r),o=n.minFilter;return n.minFilter===yo&&(n.minFilter=ci),new mp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}class yx{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new mp(1,10,null),this._boxMesh=new en(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Or||e.mapping===Sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=og(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ou(t,e,n){return new gp(t,{minFilter:yo,generateMipmaps:e,type:cs,colorSpace:tu,depthBuffer:n})}function Io(t,e,n){return new ks({name:t,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:n,side:Wn,blending:ho,depthTest:!1,depthWrite:!1})}function og(t){return Io(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lg(t){return Io(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const mw=256,cg=256,gw=512;class xw{constructor(e){this._cubeMapGenerator=new yx(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(su(6/r),16),mw),o=Math.min(2*a,cg),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ou(a,!1,!1),i.texture.minFilter=ci);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vw());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,s=e.mapping===Or||e.mapping===Sa?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(su(s),cg),gw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ou(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function vw(){return Io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ts={basic:{uniforms:Jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Jn([Ie.common,Ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Jn([Ie.lights,Ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ts.physical={uniforms:Jn([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const jc={r:0,b:0,g:0},_w=new wt,Sx=new lt;Sx.set(-1,0,0,0,1,0,0,0,1);function Mw(t,e,n,i,s,r){const a=new Be(0);let o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const v=S.mapping;(v===Or||v===Sa||v===wf||v===Ef)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){const S=A.background;let v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));const y=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){const P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new xw(t)),v.renderTarget=p.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function g(A){let S=!1;const v=x(A);v===null?M(a,o):v&&v.isColor&&(M(v,1),S=!0);const y=t.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(A,S){const v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new en(new hs(1,1,1),new ks({name:"BackgroundCubeMaterial",uniforms:Ao(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_w.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sx),c.material.toneMapped=Pt.getTransfer(v.colorSpace)!==zt,(f!==v||u!==v.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new en(new pr(2,2),new ks({name:"BackgroundMaterial",uniforms:Ao(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(jc,xx(t)),n.buffers.color.setClear(jc.r,jc.g,jc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:_,dispose:b}}function bw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(L,D,O,F,k){let B=!1;const z=u(L,F,O,D);r!==z&&(r=z,c(r.object)),B=d(L,F,O,k),B&&p(L,F,O,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(L,D,O,F),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function f(L){return t.deleteVertexArray(L)}function u(L,D,O,F){const k=F.wireframe===!0;let B=i[D.id];B===void 0&&(B={},i[D.id]=B);const z=L.isInstancedMesh===!0?L.id:0;let K=B[z];K===void 0&&(K={},B[z]=K);let W=K[O.id];W===void 0&&(W={},K[O.id]=W);let R=W[k];return R===void 0&&(R=h(l()),W[k]=R),R}function h(L){const D=[],O=[],F=[];for(let k=0;k<n;k++)D[k]=0,O[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:F,object:L,attributes:{},index:null}}function d(L,D,O,F){const k=r.attributes,B=D.attributes;let z=0;const K=O.getAttributes();for(const W in K)if(K[W].location>=0){const U=k[W];let J=B[W];if(J===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),U===void 0||U.attribute!==J||J&&U.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function p(L,D,O,F){const k={},B=D.attributes;let z=0;const K=O.getAttributes();for(const W in K)if(K[W].location>=0){let U=B[W];U===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(U=L.instanceColor));const J={};J.attribute=U,U&&U.data&&(J.data=U.data),k[W]=J,z++}r.attributes=k,r.attributesNum=z,r.index=F}function x(){const L=r.newAttributes;for(let D=0,O=L.length;D<O;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){const O=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;O[L]=1,F[L]===0&&(t.enableVertexAttribArray(L),F[L]=1),k[L]!==D&&(t.vertexAttribDivisor(L,D),k[L]=D)}function _(){const L=r.newAttributes,D=r.enabledAttributes;for(let O=0,F=D.length;O<F;O++)D[O]!==L[O]&&(t.disableVertexAttribArray(O),D[O]=0)}function M(L,D,O,F,k,B,z){z===!0?t.vertexAttribIPointer(L,D,O,k,B):t.vertexAttribPointer(L,D,O,F,k,B)}function b(L,D,O,F){x();const k=F.attributes,B=O.getAttributes(),z=D.defaultAttributeValues;for(const K in B){const W=B[K];if(W.location>=0){let R=k[K];if(R===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(R=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(R=L.instanceColor)),R!==void 0){const U=R.normalized,J=R.itemSize,pe=e.get(R);if(pe===void 0)continue;const $=pe.buffer,re=pe.type,ye=pe.bytesPerElement,ke=re===t.INT||re===t.UNSIGNED_INT||R.gpuType===q0;if(R.isInterleavedBufferAttribute){const ce=R.data,oe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Re=R.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)g(W.location+we,ce.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<W.locationSize;we++)m(W.location+we);t.bindBuffer(t.ARRAY_BUFFER,$);for(let we=0;we<W.locationSize;we++)M(W.location+we,J/W.locationSize,re,U,oe*ye,(Re+J/W.locationSize*we)*ye,ke)}else{if(R.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce,R.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);t.bindBuffer(t.ARRAY_BUFFER,$);for(let ce=0;ce<W.locationSize;ce++)M(W.location+ce,J/W.locationSize,re,U,J*ye,J/W.locationSize*ce*ye,ke)}}else if(z!==void 0){const U=z[K];if(U!==void 0)switch(U.length){case 2:t.vertexAttrib2fv(W.location,U);break;case 3:t.vertexAttrib3fv(W.location,U);break;case 4:t.vertexAttrib4fv(W.location,U);break;default:t.vertexAttrib1fv(W.location,U)}}}}_()}function A(){P();for(const L in i){const D=i[L];for(const O in D){const F=D[O];for(const k in F){const B=F[k];for(const z in B)f(B[z].object),delete B[z];delete F[k]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const O in D){const F=D[O];for(const k in F){const B=F[k];for(const z in B)f(B[z].object),delete B[z];delete F[k]}}delete i[L.id]}function v(L){for(const D in i){const O=i[D];for(const F in O){const k=O[F];if(k[L.id]===void 0)continue;const B=k[L.id];for(const z in B)f(B[z].object),delete B[z];delete k[L.id]}}}function y(L){for(const D in i){const O=i[D],F=L.isInstancedMesh===!0?L.id:0,k=O[F];if(k!==void 0){for(const B in k){const z=k[B];for(const K in z)f(z[K].object),delete z[K];delete k[B]}delete O[F],Object.keys(O).length===0&&delete i[D]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function yw(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sw(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Is&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==vi&&v!==_i&&!y&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(tt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:S}}function ww(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new wr,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){n=f(u,h,0)},this.setState=function(u,h,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=t.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{const _=r?0:i,M=_*4;let b=g.clippingState||null;l.value=b,b=f(p,h,M,d);for(let A=0;A!==M;++A)b[A]=n[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=d;M!==x;++M,b+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const fg=256,Ew=3,Aw=20,wx=256,Ex=16,Tw=3,Rw=new I,Cw=new Be;class $l{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yx(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:o=Rw}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cw));const m=new mp(i,s,f);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(fg,su(e))}_fromTexture(e,n){e.mapping===Or||e.mapping===Sa?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=ou(e,!1,!1),i=Math.log2(e)-Ew;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ou(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pw(),this._integrationMaterial=Lw());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Ex);for(let a=0;a<=i;a++){const o=$l.lodToRoughness(a,i);if(a>i-Tw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(wx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Dw());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Pw(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wx}u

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
	`)}function Lw(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ex}},`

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
	`)}function Dw(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Aw}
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
	`)}function Iw(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===wf||d===Ef)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new gp(p.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===wf||d===Ef,x=d===Or||d===Sa;if(p||x){let m=n.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new $l(t)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new $l(t)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===wf?h.mapping=Or:d===Ef&&(h.mapping=Sa),h}function l(h){let d=0;const p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(h){const d=h.target;d.removeEventListener("dispose",f);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Nw(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&nr("WebGLRenderer: "+i+" extension not supported."),s}}}function Uw(t,e,n,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(p){const x=p.attributes;for(const m in x)e.update(x[m],t.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=x!==null?x.count:m.count-1,M=m.count>=65535?ix:nx,b=new M(Math.ceil(_/3)*6,1),A=b.array;if(x!==null){const v=x.array;g=x.version;for(let y=0,P=0;y<_;y+=3){const T=v[y+0],L=v[y+1],D=v[y+2];A[P++]=T,A[P++]=L,A[P++]=L,A[P++]=D,A[P++]=D,A[P++]=T}}else{g=m.version;for(let v=0,y=0;v<_;v+=3){const P=v+0,T=v+1,L=v+2;A[y++]=P,A[y++]=T,A[y++]=T,A[y++]=L,A[y++]=L,A[y++]=P}}b.version=g;const S=r.get(p);S&&e.remove(S),r.set(p,b)}function h(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function Ow(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){t.drawElements(i,h,r,u*a),n.update(h,i,1)}function c(u,h,d){d!==0&&(t.drawElementsInstanced(i,h,r,u*a,d),n.update(h,i,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Fw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Bw(t,e,n){const i=new WeakMap,s=new Qt;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*A*4*u),v=new j1(S,b,A,u);v.type=_i,v.needsUpdate=!0;const y=M*4;for(let T=0;T<u;T++){const L=m[T],D=g[T],O=_[T],F=b*A*4*T;for(let k=0;k<L.count;k++){const B=k*y;d===!0&&(s.fromBufferAttribute(L,k),S[F+B+0]=s.x,S[F+B+1]=s.y,S[F+B+2]=s.z,S[F+B+3]=0),p===!0&&(s.fromBufferAttribute(D,k),S[F+B+4]=s.x,S[F+B+5]=s.y,S[F+B+6]=s.z,S[F+B+7]=0),x===!0&&(s.fromBufferAttribute(O,k),S[F+B+8]=s.x,S[F+B+9]=s.y,S[F+B+10]=s.z,S[F+B+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new he(b,A)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function kw(t,e,n,i,s){let r=new WeakMap;function a(c){const f=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const zw={[O1]:"LINEAR_TONE_MAPPING",[F1]:"REINHARD_TONE_MAPPING",[B1]:"CINEON_TONE_MAPPING",[k1]:"ACES_FILMIC_TONE_MAPPING",[H1]:"AGX_TONE_MAPPING",[X0]:"NEUTRAL_TONE_MAPPING",[z1]:"CUSTOM_TONE_MAPPING"};function Hw(t,e,n,i,s,r){const a=new as(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new tn;f.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new mt([0,2,0,0,2,0],2));const u=new Eb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new en(f,u),d=new Mx(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,_=null,M=[],b=!1,A=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<M.length;y++){const P=M[y];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;const v=a.width,y=a.height;M.length>0&&o===null&&(o=new as(v,y,{type:cs,depthBuffer:!1,stencilBuffer:!1}),l=new as(v,y,{type:cs,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&M.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ea(v,y),r===!0&&(c.format=Qs,c.type=So)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<M.length;T++){const L=M[T];L.setSize&&L.setSize(v,y),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===or&&M.length===0)return!1;if(_=v,v!==null){const y=v.width,P=v.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=or,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;const v=performance.now(),y=(v-A)/1e3;A=v;let P=a,T=o;for(let L=0;L<M.length;L++){const D=M[L];D.enabled!==!1&&(D.render(S,T,P,y),D.needsSwap!==!1&&(P=T,T=T===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Pt.getTransfer(p)===zt&&(u.defines.SRGB_TRANSFER="");const L=zw[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const Ax=new $n,Tx=new Ea(1,1),Rx=new ox(1),Cx=new j1,Px=new vM,Lx=new rx,ug=[],dg=[],hg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function No(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=ug[s];if(r===void 0&&(r=new Float32Array(s),ug[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function yn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Nu(t,e){let n=dg[e];n===void 0&&(n=new Int32Array(e),dg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Gw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Vw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2fv(this.addr,e),Sn(n,e)}}function Ww(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;t.uniform3fv(this.addr,e),Sn(n,e)}}function $w(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4fv(this.addr,e),Sn(n,e)}}function Xw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;mg.set(i),t.uniformMatrix2fv(this.addr,!1,mg),Sn(n,i)}}function qw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;pg.set(i),t.uniformMatrix3fv(this.addr,!1,pg),Sn(n,i)}}function Yw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;hg.set(i),t.uniformMatrix4fv(this.addr,!1,hg),Sn(n,i)}}function Kw(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Jw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2iv(this.addr,e),Sn(n,e)}}function Zw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3iv(this.addr,e),Sn(n,e)}}function Qw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4iv(this.addr,e),Sn(n,e)}}function jw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function e3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2uiv(this.addr,e),Sn(n,e)}}function t3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3uiv(this.addr,e),Sn(n,e)}}function n3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4uiv(this.addr,e),Sn(n,e)}}function Uu(t){return t.version===0&&(t.compareFunction=K1,t.needsUpdate=!0),t}function i3(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Uu(Tx):r=Ax,n.setTexture2D(e||r,s)}function s3(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Px,s)}function r3(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Uu(Rx):r=Lx,n.setTextureCube(e||r,s)}function a3(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Cx,s)}function o3(t){switch(t){case 5126:return Gw;case 35664:return Vw;case 35665:return Ww;case 35666:return $w;case 35674:return Xw;case 35675:return qw;case 35676:return Yw;case 5124:case 35670:return Kw;case 35667:case 35671:return Jw;case 35668:case 35672:return Zw;case 35669:case 35673:return Qw;case 5125:return jw;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return a3}}function l3(t,e){t.uniform1fv(this.addr,e)}function c3(t,e){const n=No(e,this.size,2);t.uniform2fv(this.addr,n)}function f3(t,e){const n=No(e,this.size,3);t.uniform3fv(this.addr,n)}function u3(t,e){const n=No(e,this.size,4);t.uniform4fv(this.addr,n)}function d3(t,e){const n=No(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function h3(t,e){const n=No(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function p3(t,e){const n=No(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function m3(t,e){t.uniform1iv(this.addr,e)}function g3(t,e){t.uniform2iv(this.addr,e)}function x3(t,e){t.uniform3iv(this.addr,e)}function v3(t,e){t.uniform4iv(this.addr,e)}function _3(t,e){t.uniform1uiv(this.addr,e)}function M3(t,e){t.uniform2uiv(this.addr,e)}function b3(t,e){t.uniform3uiv(this.addr,e)}function y3(t,e){t.uniform4uiv(this.addr,e)}function S3(t,e,n){const i=this.cache,s=e.length,r=Nu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Uu(Tx):a=Ax;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function w3(t,e,n){const i=this.cache,s=e.length,r=Nu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Px,r[a])}function E3(t,e,n){const i=this.cache,s=e.length,r=Nu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Uu(Rx):a=Lx;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function A3(t,e,n){const i=this.cache,s=e.length,r=Nu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Cx,r[a])}function T3(t){switch(t){case 5126:return l3;case 35664:return c3;case 35665:return f3;case 35666:return u3;case 35674:return d3;case 35675:return h3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return x3;case 35669:case 35673:return v3;case 5125:return _3;case 36294:return M3;case 36295:return b3;case 36296:return y3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return w3;case 35680:case 36300:case 36308:case 36293:return E3;case 36289:case 36303:case 36311:case 36292:return A3}}class R3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=o3(n.type)}}class C3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=T3(n.type)}}class P3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,n[o.id],i)}}}const Sd=/(\w+)(\])?(\[|\.)?/g;function gg(t,e){t.seq.push(e),t.map[e.id]=e}function L3(t,e,n){const i=t.name,s=i.length;for(Sd.lastIndex=0;;){const r=Sd.exec(i),a=Sd.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gg(n,c===void 0?new R3(o,t,e):new C3(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new P3(o),gg(n,u)),n=u}}}class Pf{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);L3(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function xg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const D3=37297;let I3=0;function N3(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const vg=new lt;function U3(t){Pt._getMatrix(vg,Pt.workingColorSpace,t);const e=`mat3( ${vg.elements.map(n=>n.toFixed(4))} )`;switch(Pt.getTransfer(t)){case nu:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _g(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+N3(t.getShaderSource(e),o)}else return r}function O3(t,e){const n=U3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F3={[O1]:"Linear",[F1]:"Reinhard",[B1]:"Cineon",[k1]:"ACESFilmic",[H1]:"AgX",[X0]:"Neutral",[z1]:"Custom"};function B3(t,e){const n=F3[e];return n===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ef=new I;function k3(){Pt.getLuminanceCoefficients(ef);const t=ef.x.toFixed(4),e=ef.y.toFixed(4),n=ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function H3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function G3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ul(t){return t!==""}function Mg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V3=/^[ \t]*#include +<([\w\d./]+)>/gm;function l0(t){return t.replace(V3,W3)}function W3(t,e){const n=dt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return l0(n)}const $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(t){return t.replace($3,X3)}function X3(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const q3={[Sf]:"SHADOWMAP_TYPE_PCF",[cl]:"SHADOWMAP_TYPE_VSM"};function Y3(t){return q3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const K3={[Sa]:"ENVMAP_MODE_REFRACTION"};function J3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":K3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z3={[$0]:"ENVMAP_BLENDING_MULTIPLY",[O_]:"ENVMAP_BLENDING_MIX",[F_]:"ENVMAP_BLENDING_ADD"};function Q3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Z3[t.combine]||"ENVMAP_BLENDING_NONE"}function j3(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=Y3(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=J3(n),u=Q3(n),h=z3(n),d=H3(r),p=s.createProgram();let x,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(ul).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(ul).join(`
`),m.length>0&&(m+=`
`)):(x=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),m=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?dt.tonemapping_pars_fragment:"",n.toneMapping!==or?B3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,O3("linearToOutputTexel",n.outputColorSpace),k3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ul).join(`
`)),a=l0(a),a=Mg(a,n),a=bg(a,n),o=l0(o),o=Mg(o,n),o=bg(o,n),a=yg(a),o=yg(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+x+a,M=g+m+o,b=xg(s,s.VERTEX_SHADER,_),A=xg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,A),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(t.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(A)||"",F=L.trim(),k=D.trim(),B=O.trim();let z=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,b,A);else{const W=_g(s,b,"vertex"),R=_g(s,A,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+W+`
`+R)}else F!==""?tt("WebGLProgram: Program Info Log:",F):(k===""||B==="")&&(K=!1);K&&(T.diagnostics={runnable:z,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(A),v=new Pf(s,p),y=G3(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,D3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=I3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}let eE=0;class tE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new nE(e),n.set(e,i)),i}}class nE{constructor(e){this.id=eE++,this.code=e,this.usedTimes=0}}function iE(t){return t===wa||t===Qf||t===jf}function sE(t,e,n,i,s,r){const a=new ex,o=new tE,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,P,T,L,D){const O=T.fog,F=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||k,B),K=h[v.type];let W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const R=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,U=R!==void 0?R.length:0;let J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let pe,$,re,ye;if(K){const De=Ts[K];pe=De.vertexShader,$=De.fragmentShader}else{pe=v.vertexShader,$=v.fragmentShader;const De=o.getVertexShaderStage(v),xt=o.getFragmentShaderStage(v);o.update(v,De,xt),re=De.id,ye=xt.id}const ke=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),oe=L.isInstancedMesh===!0,Re=L.isBatchedMesh===!0,we=!!v.map,Je=!!v.matcap,Ze=!!z,se=Ze&&z.isPMREMTexture===!0,_e=!!v.aoMap,xe=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,rt=!!v.displacementMap,We=!!v.emissiveMap,gt=!!v.metalnessMap,bt=!!v.roughnessMap,ft=v.anisotropy>0,H=v.clearcoat>0,nn=v.diffuseRoughness>0,ct=v.dispersion>0,kt=v.retroreflectivity>0,ae=v.iridescence>0,Ut=v.sheen>0,Xe=v.transmission>0,at=ft&&!!v.anisotropyMap,C=H&&!!v.clearcoatMap,w=H&&!!v.clearcoatNormalMap,q=H&&!!v.clearcoatRoughnessMap,fe=nn&&!!v.diffuseRoughnessMap,ie=ae&&!!v.iridescenceMap,be=ae&&!!v.iridescenceThicknessMap,Ee=Ut&&!!v.sheenColorMap,te=Ut&&!!v.sheenRoughnessMap,ne=!!v.specularMap,Se=!!v.specularColorMap,ze=!!v.specularIntensityMap,N=Xe&&!!v.transmissionMap,ee=Xe&&!!v.thicknessMap,ue=!!v.gradientMap,ve=!!v.alphaMap,Pe=v.alphaTest>0,Le=!!v.alphaHash,et=!!v.extensions;let de=or;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(de=t.toneMapping);const pt=se?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:pe,fragmentShader:$,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Re,batchingColor:Re&&L._colorsTexture!==null,instancing:oe,instancingColor:oe&&L.instanceColor!==null,instancingMorph:oe&&L.morphTexture!==null,outputColorSpace:ke===null?t.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:Je,envMap:Ze,envMapMode:Ze&&z.mapping,envMapPMREM:se,envMapMaxLod:se?pt.length-1:null,envMapSize:se?pt[0].width:null,aoMap:_e,lightMap:xe,bumpMap:Ce,normalMap:Me,displacementMap:rt,emissiveMap:We,normalMapObjectSpace:Me&&v.normalMapType===z_,normalMapTangentSpace:Me&&v.normalMapType===eu,packedNormalMap:Me&&v.normalMapType===eu&&iE(v.normalMap.format),metalnessMap:gt,roughnessMap:bt,anisotropy:ft,anisotropyMap:at,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:nn,diffuseRoughnessMap:fe,dispersion:ct,retroreflection:kt,iridescence:ae,iridescenceMap:ie,iridescenceThicknessMap:be,sheen:Ut,sheenColorMap:Ee,sheenRoughnessMap:te,specularMap:ne,specularColorMap:Se,specularIntensityMap:ze,transmission:Xe,transmissionMap:N,thicknessMap:ee,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Ml&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:Pe,alphaHash:Le,combine:v.combine,mapUv:we&&d(v.map.channel),aoMapUv:_e&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:Ce&&d(v.bumpMap.channel),normalMapUv:Me&&d(v.normalMap.channel),displacementMapUv:rt&&d(v.displacementMap.channel),emissiveMapUv:We&&d(v.emissiveMap.channel),metalnessMapUv:gt&&d(v.metalnessMap.channel),roughnessMapUv:bt&&d(v.roughnessMap.channel),anisotropyMapUv:at&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(v.sheenRoughnessMap.channel),specularMapUv:ne&&d(v.specularMap.channel),specularColorMapUv:Se&&d(v.specularColorMap.channel),specularIntensityMapUv:ze&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:ee&&d(v.thicknessMap.channel),alphaMapUv:ve&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||ft),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(we||ve),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:J,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:de,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pi,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:et&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&v.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)y.push(P),y.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const y=h[v.type];let P;if(y){const T=Ts[y];P=yb.clone(T.uniforms)}else P=v.uniforms;return P}function M(v,y){let P=f.get(y);return P!==void 0?++P.usedTimes:(P=new j3(t,y,v,s),c.push(P),f.set(y,P)),P}function b(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function rE(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function aE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function wg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Eg(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let _=t[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},t[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);const M=o(h,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):n.push(M)}function c(h,d,p,x,m,g){const _=o(h,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):n.unshift(_)}function f(h,d){n.length>1&&n.sort(h||aE),i.length>1&&i.sort(d||wg),s.length>1&&s.sort(d||wg)}function u(){for(let h=e,d=t.length;h<d;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function oE(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new Eg,t.set(i,[a])):s>=r.length?(a=new Eg,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function lE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new Be};break;case"SpotLight":n={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":n={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return t[e.id]=n,n}}}function cE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let fE=0;function uE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function dE(t){const e=new lE,n=cE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new wt,a=new wt;function o(c){let f=0,u=0,h=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,b=0,A=0,S=0,v=0,y=0,P=0;c.sort(uE);for(let L=0,D=c.length;L<D;L++){const O=c[L],F=O.color,k=O.intensity,B=O.distance;let z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===wa?z=O.shadow.map.texture:z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=F.r*k,u+=F.g*k,h+=F.b*k;else if(O.isSunLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const W=O.shadow,R=n.get(O);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=R,i.sunShadowMap[p]=z;const U=W.getViewportCount();for(let J=0;J<U;J++)i.sunShadowMatrix[x+J]=W.getMatrix(J),i.sunShadowCascade[x+J]=W._cascadeData[J];x+=U,p++}i.sun[d]=K,d++}else if(O.isDirectionalLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const W=O.shadow,R=n.get(O);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=O.shadow.matrix,A++}i.directional[m]=K,m++}else if(O.isSpotLight){const K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(F).multiplyScalar(k),K.distance=B,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,i.spot[_]=K;const W=O.shadow;if(O.map&&(i.spotLightMap[y]=O.map,y++,W.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[_]=W.matrix,O.castShadow){const R=n.get(O);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=z,v++}_++}else if(O.isRectAreaLight){const K=e.get(O);K.color.copy(F).multiplyScalar(k),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=K,M++}else if(O.isPointLight){const K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){const W=O.shadow,R=n.get(O);R.shadowIntensity=W.intensity,R.shadowBias=W.bias,R.shadowNormalBias=W.normalBias,R.shadowRadius=W.radius,R.shadowMapSize=W.mapSize,R.shadowCameraNear=W.camera.near,R.shadowCameraFar=W.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=O.shadow.matrix,S++}i.point[g]=K,g++}else if(O.isHemisphereLight){const K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(k),K.groundColor.copy(O.groundColor).multiplyScalar(k),i.hemi[b]=K,b++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const T=i.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==b||T.numSunShadows!==p||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=b,T.numSunShadows=p,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=y,i.version=fE++)}function l(c,f){let u=0,h=0,d=0,p=0,x=0,m=0;const g=f.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const b=c[_];if(b.isSunLight){const A=i.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(b.isSpotLight){const A=i.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Ag(t){const e=new dE(t),n=[],i=[],s=[];function r(u){f.camera=u,n.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(n,u)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hE(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ag(t),e.set(s,[o])):r>=a.length?(o=new Ag(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const pE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mE=`uniform sampler2D shadow_pass;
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
}`,gE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],xE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Tg=new wt,Yo=new I,wd=new I;function vE(t,e,n){let i=new Hl;const s=new he,r=new he,a=new Qt,o=new Ab,l=new Tb,c={},f=n.maxTextureSize,u={[ba]:Wn,[Wn]:ba,[Pi]:Pi},h=new ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:pE,fragmentShader:mE}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new tn;p.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new en(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sf;let g=this.type;this.render=function(S,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===x_&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sf);const P=t.getRenderTarget(),T=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),D=t.state;D.setBlending(ho),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=g!==this.type;O&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=S.length;F<k;F++){const B=S[F],z=B.shadow;if(z===void 0){tt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));const W=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===cl){if(B.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new as(s.x,s.y,{format:wa,type:cs,minFilter:ci,magFilter:ci,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Ea(s.x,s.y,_i),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=ur,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=fn,z.map.depthTexture.magFilter=fn}else B.isPointLight?(z.map=new gp(s.x),z.map.depthTexture=new ox(s.x,Bs)):(z.map=new as(s.x,s.y),z.map.depthTexture=new Ea(s.x,s.y,Bs)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=ur,this.type===Sf?(z.map.depthTexture.compareFunction=W?Y1:q1,z.map.depthTexture.minFilter=ci,z.map.depthTexture.magFilter=ci):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=fn,z.map.depthTexture.magFilter=fn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const R=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,y);const U=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let J=0;J<R;J++){const pe=z.getCamera(J);if(B.isPointLight){const $=z.camera,re=z.matrix,ye=B.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),Yo.setFromMatrixPosition(B.matrixWorld),$.position.copy(Yo),wd.copy($.position),wd.add(gE[J]),$.up.copy(xE[J]),$.lookAt(wd),$.updateMatrixWorld(),re.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Tg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Tg,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,J),t.clear();else{J===0&&(t.setRenderTarget(z.map),t.clear());const $=z.getViewport(J);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}i=z.getFrustum(J),b(v,y,pe,B,U,this.type)}z.isPointLightShadow!==!0&&this.type===cl&&_(z,y),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(P,T,L)};function _(S,v){const y=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new as(s.x,s.y,{format:wa,type:cs}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(v,null,y,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(v,null,y,d,x,null)}function M(S,v,y,P){let T=null;const L=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)T=L;else if(T=y.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=T.uuid,O=v.uuid;let F=c[D];F===void 0&&(F={},c[D]=F);let k=F[O];k===void 0&&(k=T.clone(),F[O]=k,v.addEventListener("dispose",A)),T=k}if(T.visible=v.visible,T.wireframe=v.wireframe,P===cl?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=t.properties.get(T);D.light=y}return T}function b(S,v,y,P,T,L){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===cl)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const F=e.update(S),k=S.material;if(Array.isArray(k)){const B=F.groups;for(let z=0,K=B.length;z<K;z++){const W=B[z],R=k[W.materialIndex];if(R&&R.visible){const U=M(S,R,P,L);S.onBeforeShadow(t,S,v,y,F,U,W),t.renderBufferDirect(y,null,F,U,S,W),S.onAfterShadow(t,S,v,y,F,U,W)}}}else if(k.visible){const B=M(S,k,P,L);S.onBeforeShadow(t,S,v,y,F,B,null),t.renderBufferDirect(y,null,F,B,S,null),S.onAfterShadow(t,S,v,y,F,B,null)}}const O=S.children;for(let F=0,k=O.length;F<k;F++)b(O[F],v,y,P,T,L)}function A(S){S.target.removeEventListener("dispose",A);for(const y in c){const P=c[y],T=S.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function _E(t,e){function n(){let N=!1;const ee=new Qt;let ue=null;const ve=new Qt(0,0,0,0);return{setMask:function(Pe){ue!==Pe&&!N&&(t.colorMask(Pe,Pe,Pe,Pe),ue=Pe)},setLocked:function(Pe){N=Pe},setClear:function(Pe,Le,et,de,pt){pt===!0&&(Pe*=de,Le*=de,et*=de),ee.set(Pe,Le,et,de),ve.equals(ee)===!1&&(t.clearColor(Pe,Le,et,de),ve.copy(ee))},reset:function(){N=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,ue=null,ve=null,Pe=null;return{setReversed:function(Le){if(ee!==Le){const et=e.get("EXT_clip_control");Le?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ee=Le;const de=Pe;Pe=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Le){Le?ce(t.DEPTH_TEST):oe(t.DEPTH_TEST)},setMask:function(Le){ue!==Le&&!N&&(t.depthMask(Le),ue=Le)},setFunc:function(Le){if(ee&&(Le=Z_[Le]),ve!==Le){switch(Le){case vh:t.depthFunc(t.NEVER);break;case _h:t.depthFunc(t.ALWAYS);break;case Mh:t.depthFunc(t.LESS);break;case Fl:t.depthFunc(t.LEQUAL);break;case bh:t.depthFunc(t.EQUAL);break;case yh:t.depthFunc(t.GEQUAL);break;case Sh:t.depthFunc(t.GREATER);break;case wh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=Le}},setLocked:function(Le){N=Le},setClear:function(Le){Pe!==Le&&(Pe=Le,ee&&(Le=1-Le),t.clearDepth(Le))},reset:function(){N=!1,ue=null,ve=null,Pe=null,ee=!1}}}function s(){let N=!1,ee=null,ue=null,ve=null,Pe=null,Le=null,et=null,de=null,pt=null;return{setTest:function($e){N||($e?ce(t.STENCIL_TEST):oe(t.STENCIL_TEST))},setMask:function($e){ee!==$e&&!N&&(t.stencilMask($e),ee=$e)},setFunc:function($e,De,xt){(ue!==$e||ve!==De||Pe!==xt)&&(t.stencilFunc($e,De,xt),ue=$e,ve=De,Pe=xt)},setOp:function($e,De,xt){(Le!==$e||et!==De||de!==xt)&&(t.stencilOp($e,De,xt),Le=$e,et=De,de=xt)},setLocked:function($e){N=$e},setClear:function($e){pt!==$e&&(t.clearStencil($e),pt=$e)},reset:function(){N=!1,ee=null,ue=null,ve=null,Pe=null,Le=null,et=null,de=null,pt=null}}}const r=new n,a=new i,o=new s;let l={};const c=new WeakMap;let f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,A=null,S=null,v=null,y=new Be(0,0,0),P=0,T=!1,L=null,D=null,O=null,F=null,k=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=K>=2);let R=null,U={};const J=t.getParameter(t.SCISSOR_BOX),pe=t.getParameter(t.VIEWPORT),$=new Qt().fromArray(J),re=new Qt().fromArray(pe);function ye(N,ee,ue,ve){const Pe=new Uint8Array(4),Le=t.createTexture();t.bindTexture(N,Le),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let et=0;et<ue;et++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,Pe):t.texImage2D(ee+et,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Pe);return Le}const ke={};ke[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),ke[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ke[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(t.DEPTH_TEST),a.setFunc(Fl),Me(!1),rt(pm),ce(t.CULL_FACE),xe(ho);function ce(N){f[N]!==!0&&(t.enable(N),f[N]=!0)}function oe(N){f[N]!==!1&&(t.disable(N),f[N]=!1)}function Re(N,ee){return N===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===ee&&h[t.READ_FRAMEBUFFER]===ee?!1:(t.bindFramebuffer(t.FRAMEBUFFER,ee),h[t.DRAW_FRAMEBUFFER]=ee,h[t.READ_FRAMEBUFFER]=ee,!0):h[N]===ee?!1:(t.bindFramebuffer(N,ee),h[N]=ee,!0)}function we(N){return N===t.FRAMEBUFFER&&(N=t.DRAW_FRAMEBUFFER),h[N]||null}function Je(N,ee){let ue=p,ve=!1;if(N){ue=d.get(ee),ue===void 0&&(ue=[],d.set(ee,ue));const Pe=N.textures;if(ue.length!==Pe.length||ue[0]!==t.COLOR_ATTACHMENT0){for(let Le=0,et=Pe.length;Le<et;Le++)ue[Le]=t.COLOR_ATTACHMENT0+Le;ue.length=Pe.length,ve=!0}}else ue[0]!==t.BACK&&(ue[0]=t.BACK,ve=!0);ve&&t.drawBuffers(ue)}function Ze(N){return x!==N?(t.useProgram(N),x=N,!0):!1}const se={[so]:t.FUNC_ADD,[__]:t.FUNC_SUBTRACT,[M_]:t.FUNC_REVERSE_SUBTRACT};se[b_]=t.MIN,se[y_]=t.MAX;const _e={[S_]:t.ZERO,[w_]:t.ONE,[E_]:t.SRC_COLOR,[N1]:t.SRC_ALPHA,[L_]:t.SRC_ALPHA_SATURATE,[C_]:t.DST_COLOR,[T_]:t.DST_ALPHA,[A_]:t.ONE_MINUS_SRC_COLOR,[U1]:t.ONE_MINUS_SRC_ALPHA,[P_]:t.ONE_MINUS_DST_COLOR,[R_]:t.ONE_MINUS_DST_ALPHA,[D_]:t.CONSTANT_COLOR,[I_]:t.ONE_MINUS_CONSTANT_COLOR,[N_]:t.CONSTANT_ALPHA,[U_]:t.ONE_MINUS_CONSTANT_ALPHA};function xe(N,ee,ue,ve,Pe,Le,et,de,pt,$e){if(N===ho){m===!0&&(oe(t.BLEND),m=!1);return}if(m===!1&&(ce(t.BLEND),m=!0),N!==v_){if(N!==g||$e!==T){if((_!==so||A!==so)&&(t.blendEquation(t.FUNC_ADD),_=so,A=so),$e)switch(N){case Ml:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ya:t.blendFunc(t.ONE,t.ONE);break;case mm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case Ml:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ya:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mm:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gm:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}M=null,b=null,S=null,v=null,y.set(0,0,0),P=0,g=N,T=$e}return}Pe=Pe||ee,Le=Le||ue,et=et||ve,(ee!==_||Pe!==A)&&(t.blendEquationSeparate(se[ee],se[Pe]),_=ee,A=Pe),(ue!==M||ve!==b||Le!==S||et!==v)&&(t.blendFuncSeparate(_e[ue],_e[ve],_e[Le],_e[et]),M=ue,b=ve,S=Le,v=et),(de.equals(y)===!1||pt!==P)&&(t.blendColor(de.r,de.g,de.b,pt),y.copy(de),P=pt),g=N,T=!1}function Ce(N,ee){N.side===Pi?oe(t.CULL_FACE):ce(t.CULL_FACE);let ue=N.side===Wn;ee&&(ue=!ue),Me(ue),N.blending===Ml&&N.transparent===!1?xe(ho):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){L!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),L=N)}function rt(N){N!==m_?(ce(t.CULL_FACE),N!==D&&(N===pm?t.cullFace(t.BACK):N===g_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):oe(t.CULL_FACE),D=N}function We(N){N!==O&&(z&&t.lineWidth(N),O=N)}function gt(N,ee,ue){N?(ce(t.POLYGON_OFFSET_FILL),(F!==ee||k!==ue)&&(F=ee,k=ue,a.getReversed()&&(ee=-ee,ue=-ue),t.polygonOffset(ee,ue))):oe(t.POLYGON_OFFSET_FILL)}function bt(N){N?ce(t.SCISSOR_TEST):oe(t.SCISSOR_TEST)}function ft(N){N===void 0&&(N=t.TEXTURE0+B-1),R!==N&&(t.activeTexture(N),R=N)}function H(N,ee,ue){ue===void 0&&(R===null?ue=t.TEXTURE0+B-1:ue=R);let ve=U[ue];ve===void 0&&(ve={type:void 0,texture:void 0},U[ue]=ve),(ve.type!==N||ve.texture!==ee)&&(R!==ue&&(t.activeTexture(ue),R=ue),t.bindTexture(N,ee||ke[N]),ve.type=N,ve.texture=ee)}function nn(){const N=U[R];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{t.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function kt(){try{t.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ae(){try{t.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ut(){try{t.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Xe(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function at(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function C(){try{t.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function w(){try{t.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function q(){try{t.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function fe(){try{t.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function ie(N){return u[N]!==void 0?u[N]:t.getParameter(N)}function be(N,ee){u[N]!==ee&&(t.pixelStorei(N,ee),u[N]=ee)}function Ee(N){$.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function te(N){re.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function ne(N,ee){let ue=c.get(ee);ue===void 0&&(ue=new WeakMap,c.set(ee,ue));let ve=ue.get(N);ve===void 0&&(ve=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,ve,ve),ue.set(N,ve))}function Se(N,ee,ue){const Pe=c.get(ee).get(N);l[Pe]!==ue&&(t.bindBufferBase(t.UNIFORM_BUFFER,Pe,ue),l[Pe]=ue)}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},u={},R=null,U={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,A=null,S=null,v=null,y=new Be(0,0,0),P=0,T=!1,L=null,D=null,O=null,F=null,k=null,$.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:oe,bindFramebuffer:Re,getBoundFramebuffer:we,drawBuffers:Je,useProgram:Ze,setBlending:xe,setMaterial:Ce,setFlipSided:Me,setCullFace:rt,setLineWidth:We,setPolygonOffset:gt,setScissorTest:bt,activeTexture:ft,bindTexture:H,unbindTexture:nn,compressedTexImage2D:ct,compressedTexImage3D:kt,texImage2D:q,texImage3D:fe,pixelStorei:be,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:w,texSubImage2D:ae,texSubImage3D:Ut,compressedTexSubImage2D:Xe,compressedTexSubImage3D:at,scissor:Ee,viewport:te,reset:ze}}function ME(t,e,n,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,f=new WeakMap,u=new Set;let h;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):iu("canvas")}function _(C,w,q){let fe=1;const ie=at(C);if((ie.width>q||ie.height>q)&&(fe=q/Math.max(ie.width,ie.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const be=Math.floor(fe*ie.width),Ee=Math.floor(fe*ie.height);h===void 0&&(h=g(be,Ee));const te=w?g(be,Ee):h;return te.width=be,te.height=Ee,te.getContext("2d").drawImage(C,0,0,be,Ee),tt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+be+"x"+Ee+")."),te}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function M(C){return C.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){t.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(C,w,q,fe,ie,be=!1){if(C!==null){if(t[C]!==void 0)return t[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;fe&&(Ee=e.get("EXT_texture_norm16"),Ee||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===t.RED&&(q===t.FLOAT&&(te=t.R32F),q===t.HALF_FLOAT&&(te=t.R16F),q===t.UNSIGNED_BYTE&&(te=t.R8),q===t.UNSIGNED_SHORT&&Ee&&(te=Ee.R16_EXT),q===t.SHORT&&Ee&&(te=Ee.R16_SNORM_EXT)),w===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(te=t.R8UI),q===t.UNSIGNED_SHORT&&(te=t.R16UI),q===t.UNSIGNED_INT&&(te=t.R32UI),q===t.BYTE&&(te=t.R8I),q===t.SHORT&&(te=t.R16I),q===t.INT&&(te=t.R32I)),w===t.RG&&(q===t.FLOAT&&(te=t.RG32F),q===t.HALF_FLOAT&&(te=t.RG16F),q===t.UNSIGNED_BYTE&&(te=t.RG8),q===t.UNSIGNED_SHORT&&Ee&&(te=Ee.RG16_EXT),q===t.SHORT&&Ee&&(te=Ee.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(te=t.RG8UI),q===t.UNSIGNED_SHORT&&(te=t.RG16UI),q===t.UNSIGNED_INT&&(te=t.RG32UI),q===t.BYTE&&(te=t.RG8I),q===t.SHORT&&(te=t.RG16I),q===t.INT&&(te=t.RG32I)),w===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(te=t.RGB8UI),q===t.UNSIGNED_SHORT&&(te=t.RGB16UI),q===t.UNSIGNED_INT&&(te=t.RGB32UI),q===t.BYTE&&(te=t.RGB8I),q===t.SHORT&&(te=t.RGB16I),q===t.INT&&(te=t.RGB32I)),w===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),q===t.UNSIGNED_INT&&(te=t.RGBA32UI),q===t.BYTE&&(te=t.RGBA8I),q===t.SHORT&&(te=t.RGBA16I),q===t.INT&&(te=t.RGBA32I)),w===t.RGB&&(q===t.UNSIGNED_SHORT&&Ee&&(te=Ee.RGB16_EXT),q===t.SHORT&&Ee&&(te=Ee.RGB16_SNORM_EXT),q===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(te=t.R11F_G11F_B10F)),w===t.RGBA){const ne=be?nu:Pt.getTransfer(ie);q===t.FLOAT&&(te=t.RGBA32F),q===t.HALF_FLOAT&&(te=t.RGBA16F),q===t.UNSIGNED_BYTE&&(te=ne===zt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT&&Ee&&(te=Ee.RGBA16_EXT),q===t.SHORT&&Ee&&(te=Ee.RGBA16_SNORM_EXT),q===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(C,w){let q;return C?w===null||w===Bs||w===So?q=t.DEPTH24_STENCIL8:w===_i?q=t.DEPTH32F_STENCIL8:w===kl&&(q=t.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bs||w===So?q=t.DEPTH_COMPONENT24:w===_i?q=t.DEPTH_COMPONENT32F:w===kl&&(q=t.DEPTH_COMPONENT16),q}function y(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==ci?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){const w=new WeakRef(C);i.get(C).__ref=w,p.add(w),x.register(C,w,w)}function T(C){const w=i.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(C){O(C.target)}function D(C){F(C.target)}function O(C){C.removeEventListener("dispose",L),T(C),B(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",D),T(C),K(C)}function k(){for(const C of p){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):O(w))}p.clear(),u.clear()}function B(C){const w=i.get(C);if(w.__webglInit===void 0)return;const q=C.source,fe=d.get(q);if(fe){const ie=fe[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(C),Object.keys(fe).length===0&&d.delete(q)}i.remove(C)}function z(C){const w=i.get(C);t.deleteTexture(w.__webglTexture);const q=C.source,fe=d.get(q);delete fe[w.__cacheKey],a.memory.textures--}function K(C){const w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const q=C.depthTexture;if(q&&q.renderTarget===C&&O(q),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let be=0;be<w.__webglFramebuffer[ie].length;be++)t.deleteFramebuffer(w.__webglFramebuffer[ie][be]);else t.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)t.deleteFramebuffer(w.__webglFramebuffer[ie]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const fe=C.textures;for(let ie=0,be=fe.length;ie<be;ie++){const Ee=i.get(fe[ie]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(fe[ie])}i.remove(C)}let W=0;function R(){W=0}function U(){return W}function J(C){W=C}function pe(){const C=W;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function $(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){const q=i.get(C);if(C.isVideoTexture&&Ut(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){const fe=C.image;if(fe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+w)}function ye(C,w){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){xe(q,C,w);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+w)}function ke(C,w){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){xe(q,C,w);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+w)}function ce(C,w){const q=i.get(C);if(C.version>0&&q.__version!==C.version){Ce(q,C,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+w)}const oe={[Bl]:t.REPEAT,[tr]:t.CLAMP_TO_EDGE,[Eh]:t.MIRRORED_REPEAT},Re={[fn]:t.NEAREST,[Yu]:t.NEAREST_MIPMAP_NEAREST,[xm]:t.NEAREST_MIPMAP_LINEAR,[ci]:t.LINEAR,[B_]:t.LINEAR_MIPMAP_NEAREST,[yo]:t.LINEAR_MIPMAP_LINEAR},we={[G_]:t.NEVER,[K1]:t.ALWAYS,[V_]:t.LESS,[q1]:t.LEQUAL,[W_]:t.EQUAL,[Y1]:t.GEQUAL,[$_]:t.GREATER,[X_]:t.NOTEQUAL};function Je(C,w){let q=w.magFilter,fe=w.minFilter;if(w.type===_i&&w.format!==ur&&w.format!==Qs&&e.has("OES_texture_float_linear")===!1&&((q!==fn||fe!==fn&&fe!==Yu)&&nr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=fn,fe=fe!==fn&&fe!==ci&&w.mipmaps.length>0?Yu:fn),t.texParameteri(C,t.TEXTURE_WRAP_S,oe[w.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,oe[w.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,oe[w.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Re[q]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Re[fe]),w.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==xm&&w.minFilter!==yo||w.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ze(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),P(w));const fe=w.source;let ie=d.get(fe);ie===void 0&&(ie={},d.set(fe,ie));const be=$(w);if(be!==C.__cacheKey){ie[be]===void 0&&(ie[be]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[be].usedTimes++;const Ee=ie[C.__cacheKey];Ee!==void 0&&(ie[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&z(w)),C.__cacheKey=be,C.__webglTexture=ie[be].texture}return q}function se(C,w,q){return Math.floor(Math.floor(C/q)/w)}function _e(C,w,q,fe){const be=C.updateRanges;if(be.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,q,fe,w.data);else{be.sort((ze,N)=>ze.start-N.start);let Ee=0;for(let ze=1;ze<be.length;ze++){const N=be[Ee],ee=be[ze],ue=N.start+N.count,ve=se(ee.start,w.width,4),Pe=se(N.start,w.width,4);ee.start<=ue+1&&ve===Pe&&se(ee.start+ee.count-1,w.width,4)===ve?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++Ee,be[Ee]=ee)}be.length=Ee+1;const te=n.getParameter(t.UNPACK_ROW_LENGTH),ne=n.getParameter(t.UNPACK_SKIP_PIXELS),Se=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let ze=0,N=be.length;ze<N;ze++){const ee=be[ze],ue=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Pe=ue%w.width,Le=Math.floor(ue/w.width),et=ve,de=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(t.UNPACK_SKIP_ROWS,Le),n.texSubImage2D(t.TEXTURE_2D,0,Pe,Le,et,de,q,fe,w.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,te),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function xe(C,w,q){let fe=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=t.TEXTURE_3D);const ie=Ze(C,w),be=w.source;n.bindTexture(fe,C.__webglTexture,t.TEXTURE0+q);const Ee=i.get(be);if(be.version!==Ee.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const de=Pt.getPrimaries(Pt.workingColorSpace),pt=w.colorSpace===Er?null:Pt.getPrimaries(w.colorSpace),$e=w.colorSpace===Er||de===pt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=_(w.image,!1,s.maxTextureSize);ne=Xe(w,ne);const Se=r.convert(w.format,w.colorSpace),ze=r.convert(w.type);let N=S(w.internalFormat,Se,ze,w.normalized,w.colorSpace,w.isVideoTexture);Je(fe,w);let ee;const ue=w.mipmaps,ve=w.isVideoTexture!==!0,Pe=Ee.__version===void 0||ie===!0,Le=be.dataReady,et=y(w,ne);if(w.isDepthTexture)N=v(w.format===Qs,w.type),Pe&&(ve?n.texStorage2D(t.TEXTURE_2D,1,N,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,N,ne.width,ne.height,0,Se,ze,null));else if(w.isDataTexture)if(ue.length>0){ve&&Pe&&n.texStorage2D(t.TEXTURE_2D,et,N,ue[0].width,ue[0].height);for(let de=0,pt=ue.length;de<pt;de++)ee=ue[de],ve?Le&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,ee.width,ee.height,Se,ze,ee.data):n.texImage2D(t.TEXTURE_2D,de,N,ee.width,ee.height,0,Se,ze,ee.data);w.generateMipmaps=!1}else ve?(Pe&&n.texStorage2D(t.TEXTURE_2D,et,N,ne.width,ne.height),Le&&_e(w,ne,Se,ze)):n.texImage2D(t.TEXTURE_2D,0,N,ne.width,ne.height,0,Se,ze,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,et,N,ue[0].width,ue[0].height,ne.depth);for(let de=0,pt=ue.length;de<pt;de++)if(ee=ue[de],w.format!==Is)if(Se!==null)if(ve){if(Le)if(w.layerUpdates.size>0){const $e=ag(ee.width,ee.height,w.format,w.type);for(const De of w.layerUpdates){const xt=ee.data.subarray(De*$e/ee.data.BYTES_PER_ELEMENT,(De+1)*$e/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,De,ee.width,ee.height,1,Se,xt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ne.depth,Se,ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,de,N,ee.width,ee.height,ne.depth,0,ee.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Le&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ne.depth,Se,ze,ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,de,N,ee.width,ee.height,ne.depth,0,Se,ze,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Pe&&n.texStorage2D(t.TEXTURE_2D,et,N,ue[0].width,ue[0].height);for(let de=0,pt=ue.length;de<pt;de++)ee=ue[de],w.format!==Is?Se!==null?ve?Le&&n.compressedTexSubImage2D(t.TEXTURE_2D,de,0,0,ee.width,ee.height,Se,ee.data):n.compressedTexImage2D(t.TEXTURE_2D,de,N,ee.width,ee.height,0,ee.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Le&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,ee.width,ee.height,Se,ze,ee.data):n.texImage2D(t.TEXTURE_2D,de,N,ee.width,ee.height,0,Se,ze,ee.data)}else if(w.isDataArrayTexture)if(ve){if(Pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,et,N,ne.width,ne.height,ne.depth),Le)if(w.layerUpdates.size>0){const de=ag(ne.width,ne.height,w.format,w.type);for(const pt of w.layerUpdates){const $e=ne.data.subarray(pt*de/ne.data.BYTES_PER_ELEMENT,(pt+1)*de/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,pt,ne.width,ne.height,1,Se,ze,$e)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,ze,ne.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,ne.width,ne.height,ne.depth,0,Se,ze,ne.data);else if(w.isData3DTexture)ve?(Pe&&n.texStorage3D(t.TEXTURE_3D,et,N,ne.width,ne.height,ne.depth),Le&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,ze,ne.data)):n.texImage3D(t.TEXTURE_3D,0,N,ne.width,ne.height,ne.depth,0,Se,ze,ne.data);else if(w.isFramebufferTexture){if(Pe)if(ve)n.texStorage2D(t.TEXTURE_2D,et,N,ne.width,ne.height);else{let de=ne.width,pt=ne.height;for(let $e=0;$e<et;$e++)n.texImage2D(t.TEXTURE_2D,$e,N,de,pt,0,Se,ze,null),de>>=1,pt>>=1}}else if(w.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const de=t.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==de){de.appendChild(ne),u.add(w),de.onpaint=xt=>{const hn=xt.changedElements;for(const zi of u)hn.includes(zi.image)&&(zi.needsUpdate=!0)},de.requestPaint();return}let pt;try{pt=de.getElementImageDefaultSize(ne)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;de.requestPaint();return}const $e=Math.ceil(pt.width),De=Math.ceil(pt.height);if($e===0||De===0)return;(Pe||C.__width!==$e||C.__height!==De)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,$e,De,0,t.RGBA,t.UNSIGNED_BYTE,null),C.__width=$e,C.__height=De),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ne,{width:$e,height:De}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ve&&Pe){const de=at(ue[0]);n.texStorage2D(t.TEXTURE_2D,et,N,de.width,de.height)}for(let de=0,pt=ue.length;de<pt;de++)ee=ue[de],ve?Le&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,Se,ze,ee):n.texImage2D(t.TEXTURE_2D,de,N,Se,ze,ee);w.generateMipmaps=!1}else if(ve){if(Pe){const de=at(ne);n.texStorage2D(t.TEXTURE_2D,et,N,de.width,de.height)}Le&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,ze,ne)}else n.texImage2D(t.TEXTURE_2D,0,N,Se,ze,ne);M(w)&&w.mipmapsAutoUpdate===!0&&b(fe),Ee.__version=be.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ce(C,w,q){if(w.image.length!==6)return;const fe=Ze(C,w),ie=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+q);const be=i.get(ie);if(ie.version!==be.__version||fe===!0){n.activeTexture(t.TEXTURE0+q);const Ee=Pt.getPrimaries(Pt.workingColorSpace),te=w.colorSpace===Er?null:Pt.getPrimaries(w.colorSpace),ne=w.colorSpace===Er||Ee===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const Se=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,N=[];for(let De=0;De<6;De++)!Se&&!ze?N[De]=_(w.image[De],!0,s.maxCubemapSize):N[De]=ze?w.image[De].image:w.image[De],N[De]=Xe(w,N[De]);const ee=N[0],ue=r.convert(w.format,w.colorSpace),ve=r.convert(w.type);let Pe=S(w.internalFormat,ue,ve,w.normalized,w.colorSpace);const Le=w.isVideoTexture!==!0,et=be.__version===void 0||fe===!0,de=ie.dataReady;let pt=y(w,ee);Je(t.TEXTURE_CUBE_MAP,w);let $e;if(w.isDepthTexture){if(Pe=v(w.format===Qs,w.type),et)if(Le)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Pe,ee.width,ee.height);else for(let De=0;De<6;De++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,ee.width,ee.height,0,ue,ve,null)}else if(Se){Le&&et&&n.texStorage2D(t.TEXTURE_CUBE_MAP,pt,Pe,ee.width,ee.height);for(let De=0;De<6;De++){$e=N[De].mipmaps;for(let xt=0;xt<$e.length;xt++){const hn=$e[xt];w.format!==Is?ue!==null?Le?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,0,0,hn.width,hn.height,ue,hn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,Pe,hn.width,hn.height,0,hn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,0,0,hn.width,hn.height,ue,ve,hn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,Pe,hn.width,hn.height,0,ue,ve,hn.data)}}}else{if($e=w.mipmaps,Le&&et){$e.length>0&&pt++;const De=at(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pt,Pe,De.width,De.height)}for(let De=0;De<6;De++)if(ze){Le?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,N[De].width,N[De].height,ue,ve,N[De].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,N[De].width,N[De].height,0,ue,ve,N[De].data);for(let xt=0;xt<$e.length;xt++){const zi=$e[xt].image[De].image;Le?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,0,0,zi.width,zi.height,ue,ve,zi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,Pe,zi.width,zi.height,0,ue,ve,zi.data)}}else{Le?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ue,ve,N[De]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Pe,ue,ve,N[De]);for(let xt=0;xt<$e.length;xt++){const hn=$e[xt];Le?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,0,0,ue,ve,hn.image[De]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,Pe,ue,ve,hn.image[De])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),be.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Me(C,w,q,fe,ie,be){const Ee=r.convert(q.format,q.colorSpace),te=r.convert(q.type),ne=S(q.internalFormat,Ee,te,q.normalized,q.colorSpace),Se=i.get(w),ze=i.get(q);if(ze.__renderTarget=w,!Se.__hasExternalTextures){const N=Math.max(1,w.width>>be),ee=Math.max(1,w.height>>be);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,be,ne,N,ee,w.depth,0,Ee,te,null):n.texImage2D(ie,be,ne,N,ee,0,Ee,te,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ae(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ie,ze.__webglTexture,0,kt(w)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,ie,ze.__webglTexture,be),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rt(C,w,q){if(t.bindRenderbuffer(t.RENDERBUFFER,C),w.depthBuffer){const fe=w.depthTexture,ie=fe&&fe.isDepthTexture?fe.type:null,be=v(w.stencilBuffer,ie),Ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,kt(w),be,w.width,w.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,kt(w),be,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,be,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,C)}else{const fe=w.textures;for(let ie=0;ie<fe.length;ie++){const be=fe[ie],Ee=r.convert(be.format,be.colorSpace),te=r.convert(be.type),ne=S(be.internalFormat,Ee,te,be.normalized,be.colorSpace);ae(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,kt(w),ne,w.width,w.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,kt(w),ne,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ne,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function We(C,w,q){const fe=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const be=fe?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),fe?ce(w.depthTexture,0):re(w.depthTexture,0);const Ee=ie.__webglTexture,te=kt(w),ne=fe?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,Se=w.depthTexture.format===Qs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===ur)ae(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,ne,Ee,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,Se,ne,Ee,0);else if(w.depthTexture.format===Qs)ae(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,ne,Ee,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,Se,ne,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(C){const w=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const fe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",ie)};fe.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=fe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let fe=0;fe<6;fe++)We(w.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?We(w.__webglFramebuffer[0],C,0):We(w.__webglFramebuffer,C,0);else if(q){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=t.createRenderbuffer(),rt(w.__webglDepthbuffer[fe],C,!1);else{const ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[fe];t.bindRenderbuffer(t.RENDERBUFFER,be),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,be)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),rt(w.__webglDepthbuffer,C,!1);else{const ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,be),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,be)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function bt(C,w,q){const fe=i.get(C);w!==void 0&&Me(fe.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&gt(C)}function ft(C){const w=C.texture,q=i.get(C),fe=i.get(w);C.addEventListener("dispose",D),P(C);const ie=C.textures,be=C.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(Ee||(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=w.version,a.memory.textures++),be){q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){q.__webglFramebuffer[te]=[];for(let ne=0;ne<w.mipmaps.length;ne++)q.__webglFramebuffer[te][ne]=t.createFramebuffer()}else q.__webglFramebuffer[te]=t.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)q.__webglFramebuffer[te]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let te=0,ne=ie.length;te<ne;te++){const Se=i.get(ie[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&ae(C)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){const ne=ie[te];q.__webglColorRenderbuffer[te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[te]);const Se=r.convert(ne.format,ne.colorSpace),ze=r.convert(ne.type),N=S(ne.internalFormat,Se,ze,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),ee=kt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,N,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,q.__webglColorRenderbuffer[te])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),rt(q.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(be){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),Je(t.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Me(q.__webglFramebuffer[te][ne],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Me(q.__webglFramebuffer[te],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(w)?b(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(Ee){for(let te=0,ne=ie.length;te<ne;te++){const Se=ie[te],ze=i.get(Se);let N=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(N,ze.__webglTexture),Je(N,Se),Me(q.__webglFramebuffer,C,Se,t.COLOR_ATTACHMENT0+te,N,0),M(Se)&&b(N)}n.unbindTexture()}else{let te=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,fe.__webglTexture),Je(te,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Me(q.__webglFramebuffer[ne],C,w,t.COLOR_ATTACHMENT0,te,ne);else Me(q.__webglFramebuffer,C,w,t.COLOR_ATTACHMENT0,te,0);M(w)?b(te):w.mipmaps.length>0&&t.texParameteri(te,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&gt(C)}function H(C){const w=C.textures;for(let q=0,fe=w.length;q<fe;q++){const ie=w[q];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const be=A(C),Ee=i.get(ie).__webglTexture;n.bindTexture(be,Ee),b(be),n.unbindTexture()}}}const nn=[];function ct(C){if(C.samples>0){if(ae(C)===!1){const w=C.textures,q=C.width,fe=C.height;let ie=t.COLOR_BUFFER_BIT;const be=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(C),te=w.length>1;if(te)for(let Se=0;Se<w.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const ze=i.get(w[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ze,0)}t.blitFramebuffer(0,0,q,fe,0,0,q,fe,ie,t.NEAREST),l===!0&&(nn.length=0,nn.push(t.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&nn.push(be),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,nn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<w.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const ze=i.get(w[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,ze,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function kt(C){return Math.min(s.maxSamples,C.samples)}function ae(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ut(C){const w=a.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function Xe(C,w){const q=C.colorSpace,fe=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==tu&&q!==Er&&(Pt.getTransfer(q)===zt?(fe!==Is||ie!==vi)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",q)),w}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=R,this.getTextureUnits=U,this.setTextureUnits=J,this.setTexture2D=re,this.setTexture2DArray=ye,this.setTexture3D=ke,this.setTextureCube=ce,this.rebindTextures=bt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ae,this.dispose=k}function bE(t,e){function n(i,s=Er){let r;const a=Pt.getTransfer(s);if(i===vi)return t.UNSIGNED_BYTE;if(i===Y0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===K0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===$1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===J0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===V1)return t.BYTE;if(i===W1)return t.SHORT;if(i===kl)return t.UNSIGNED_SHORT;if(i===q0)return t.INT;if(i===Bs)return t.UNSIGNED_INT;if(i===_i)return t.FLOAT;if(i===cs)return t.HALF_FLOAT;if(i===X1)return t.ALPHA;if(i===Z0)return t.RGB;if(i===Is)return t.RGBA;if(i===ur)return t.DEPTH_COMPONENT;if(i===Qs)return t.DEPTH_STENCIL;if(i===Q0)return t.RED;if(i===j0)return t.RED_INTEGER;if(i===wa)return t.RG;if(i===ep)return t.RG_INTEGER;if(i===tp)return t.RGBA_INTEGER;if(i===Af||i===Tf||i===Rf||i===Cf)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Af)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tf)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rf)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cf)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Af)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tf)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rf)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cf)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ah||i===Th||i===Rh||i===Ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ph||i===Lh||i===Dh||i===Ih||i===Nh||i===Qf||i===Uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ph||i===Lh)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ih)return r.COMPRESSED_R11_EAC;if(i===Nh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qf)return r.COMPRESSED_RG11_EAC;if(i===Uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oh||i===Fh||i===Bh||i===kh||i===zh||i===Hh||i===Gh||i===Vh||i===Wh||i===$h||i===Xh||i===qh||i===Yh||i===Kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$h)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jh||i===Zh||i===Qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jh)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===e0||i===jf||i===t0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===e0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===t0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const yE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SE=`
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

}`;class wE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new lx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ks({vertexShader:yE,fragmentShader:SE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new en(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EE extends Da{constructor(e,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new wE,g={},_=n.getContextAttributes();let M=null,b=null;const A=[],S=[],v=new he;let y=null,P=null;const T=new jn;T.viewport=new Qt;const L=new jn;L.viewport=new Qt;const D=[T,L],O=new Ib;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=A[$];return re===void 0&&(re=new id,A[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=A[$];return re===void 0&&(re=new id,A[$]=re),re.getGripSpace()},this.getHand=function($){let re=A[$];return re===void 0&&(re=new id,A[$]=re),re.getHandSpace()};function B($){const re=S.indexOf($.inputSource);if(re===-1)return;const ye=A[re];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let $=0;$<A.length;$++){const re=S[$];re!==null&&(S[$]=null,A[$].disconnect(re))}F=null,k=null,m.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(M),d=null,h=null,u=null,s=null,b=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ke=null,ce=null;_.depth&&(ce=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=_.stencil?Qs:ur,ke=_.stencil?So:Bs);const oe={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new as(h.textureWidth,h.textureHeight,{format:Is,type:vi,depthTexture:new Ea(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new as(d.framebufferWidth,d.framebufferHeight,{format:Is,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let re=0;re<$.removed.length;re++){const ye=$.removed[re],ke=S.indexOf(ye);ke>=0&&(S[ke]=null,A[ke].disconnect(ye))}for(let re=0;re<$.added.length;re++){const ye=$.added[re];let ke=S.indexOf(ye);if(ke===-1){for(let oe=0;oe<A.length;oe++)if(oe>=S.length){S.push(ye),ke=oe;break}else if(S[oe]===null){S[oe]=ye,ke=oe;break}if(ke===-1)break}const ce=A[ke];ce&&ce.connect(ye)}}function W($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,ye=$.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),O.near=L.near=T.near=re,O.far=L.far=T.far=ye,(F!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,k=O.far),O.layers.mask=$.layers.mask|6,T.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const ke=$.parent,ce=O.cameras;W(O,ke);for(let oe=0;oe<ce.length;oe++)W(ce[oe],ke);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),R($,O,ke)};function R($,re,ye){ye===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return g[$]};let U=null;function J($,re){if(f=re.getViewerPose(c||a),p=re,f!==null){const ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ke=!1;ye.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let we=0;we<ye.length;we++){const Je=ye[we];let Ze=null;if(d!==null)Ze=d.getViewport(Je);else{const _e=u.getViewSubImage(h,Je);Ze=_e.viewport,we===0&&(e.setRenderTargetTextures(b,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(b))}let se=D[we];se===void 0&&(se=new jn,se.layers.enable(we),se.viewport=new Qt,D[we]=se),se.matrix.fromArray(Je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),we===0&&(O.matrix.copy(se.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(se)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const we=u.getDepthInformation(ye[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let we=0;we<ye.length;we++){const Je=ye[we].camera;if(Je){let Ze=g[Je];Ze||(Ze=new lx,g[Je]=Ze);const se=u.getCameraImage(Je);Ze.sourceTexture=se}}}}for(let ye=0;ye<A.length;ye++){const ke=S[ye],ce=A[ye];ke!==null&&ce!==void 0&&ce.update(ke,re,c||a)}U&&U($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}const pe=new bx;pe.setAnimationLoop(J),this.setAnimationLoop=function($){U=$},this.dispose=function(){}}}const AE=new wt,Dx=new lt;Dx.set(-1,0,0,0,1,0,0,0,1);function TE(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,xx(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(AE.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RE(t,e,n,i){let s={},r={};function a(_,M){const b=M.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,M){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));const A=M.program;i.updateUBOMapping(_,A);const S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){const M=t.createBuffer(),b=_.__size,A=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,b,A),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function c(_){const M=s[_.id],b=_.uniforms,A=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let S=0,v=b.length;S<v;S++){const y=b[S];if(Array.isArray(y))for(let P=0,T=y.length;P<T;P++)f(y[P],S,P,A);else f(y,S,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(_,M,b,A){if(h(_,M,b,A)===!0){const S=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let P=0;P<v.length;P++){const T=v[P],L=x(T,!0);u(T,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function h(_,M,b,A){const S=_.value,v=M+"_"+b;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);const y=A[v];let P=!1;for(let T=0;T<S.length;T++)d(S[T],y,T)===!0&&(P=!0);return P}return d(S,A,v)}function d(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{const A=M[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){const M=_.uniforms;let b=0;const A=16;for(let v=0,y=M.length;v<y;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,L=P.length;T<L;T++){const D=P[T],O=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(M[v])||Array.isArray(D.value);let k=b;for(let z=0,K=O.length;z<K;z++){const W=O[z],R=x(W,F),U=b%A,J=U%R.boundary,pe=U+J;b+=J,pe!==0&&A-pe<R.storage&&(b+=A-pe),z===0&&(k=b),b+=R.storage}const B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((b-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}const S=b%A;return S>0&&(b+=A-S),_.__size=b,_.__cache={},this}function x(_,M){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){const M=_.target;M.removeEventListener("dispose",m),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const _ in s)t.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}const CE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xs=null;function PE(){return xs===null&&(xs=new sx(CE,16,16,wa,cs),xs.name="DFG_LUT",xs.minFilter=ci,xs.magFilter=ci,xs.wrapS=tr,xs.wrapT=tr,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}class LE{constructor(e={}){const{canvas:n=K_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=vi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,m=new Set([tp,ep,j0]),g=new Set([vi,Bs,kl,So,Y0,K0]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const v=[],y=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1,D=null,O=null,F=null,k=null;this._outputColorSpace=ai;let B=0,z=0,K=null,W=-1,R=null;const U=new Qt,J=new Qt;let pe=null;const $=new Be(0);let re=0,ye=n.width,ke=n.height,ce=1,oe=null,Re=null;const we=new Qt(0,0,ye,ke),Je=new Qt(0,0,ye,ke);let Ze=!1;const se=new Hl,_e=new op;let xe=!1,Ce=!1;const Me=new wt,rt=new I,We=new Qt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function ft(){return K===null?ce:1}let H=i;function nn(E,G){return n.getContext(E,G)}let ct,kt,ae,Ut,Xe,at,C,w,q,fe,ie,be,Ee,te,ne,Se,ze,N,ee,ue,ve,Pe,Le;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${W0}`),n.addEventListener("webglcontextlost",pt,!1),n.addEventListener("webglcontextrestored",$e,!1),n.addEventListener("webglcontextcreationerror",De,!1),H===null){const G="webgl2";if(H=nn(G,E),H===null)throw nn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(E){throw n.removeEventListener("webglcontextlost",pt,!1),n.removeEventListener("webglcontextrestored",$e,!1),n.removeEventListener("webglcontextcreationerror",De,!1),Ot("WebGLRenderer: "+E.message),E}function et(){ct=new Nw(H),ct.init(),ve=new bE(H,ct),kt=new Sw(H,ct,e,ve),ae=new _E(H,ct),kt.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),O=H.createFramebuffer(),F=H.createFramebuffer(),k=H.createFramebuffer(),Ut=new Fw(H),Xe=new rE,at=new ME(H,ct,ae,Xe,kt,ve,Ut),C=new Iw(T),w=new Ub(H),Pe=new bw(H,w),q=new Uw(H,w,Ut,Pe),fe=new kw(H,q,w,Pe,Ut),N=new Bw(H,kt,at),ne=new ww(Xe),ie=new sE(T,C,ct,kt,Pe,ne),be=new TE(T,Xe),Ee=new oE,te=new hE(ct),ze=new Mw(T,C,ae,fe,p,l),Se=new vE(T,fe,kt),Le=new RE(H,Ut,kt,ae),ee=new yw(H,ct,Ut),ue=new Ow(H,ct,Ut),Ut.programs=ie.programs,T.capabilities=kt,T.extensions=ct,T.properties=Xe,T.renderLists=Ee,T.shadowMap=Se,T.state=ae,T.info=Ut}x!==vi&&(P=new Hw(x,n.width,n.height,o,s,r));const de=new EE(T,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E===void 0||E===ce||(ce=E,this.setSize(ye,ke,!1))},this.getSize=function(E){return E.set(ye,ke)},this.setSize=function(E,G,Q=!0){if(de.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=E,ke=G,n.width=Math.floor(E*ce),n.height=Math.floor(G*ce),Q===!0&&(n.style.width=E+"px",n.style.height=G+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ye*ce,ke*ce).floor()},this.setDrawingBufferSize=function(E,G,Q){ye=E,ke=G,ce=Q,n.width=Math.floor(E*Q),n.height=Math.floor(G*Q),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===vi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,G,Q,Y){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,G,Q,Y),ae.viewport(U.copy(we).multiplyScalar(ft()).round())},this.getScissor=function(E){return E.copy(Je)},this.setScissor=function(E,G,Q,Y){E.isVector4?Je.set(E.x,E.y,E.z,E.w):Je.set(E,G,Q,Y),ae.scissor(J.copy(Je).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){ae.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){oe=E},this.setTransparentSort=function(E){Re=E},this.getClearColor=function(E){return E.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Q=!0){let Y=0;if(E){let Z=!1;if(K!==null){const Ae=K.texture.format;Z=m.has(Ae)}if(Z){const Ae=K.texture.type,He=g.has(Ae),Te=ze.getClearColor(),Ue=ze.getClearAlpha(),Ye=Te.r,nt=Te.g,Tt=Te.b;He?(_[0]=Ye,_[1]=nt,_[2]=Tt,_[3]=Ue,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=Ye,M[1]=nt,M[2]=Tt,M[3]=Ue,H.clearBufferiv(H.COLOR,0,M))}else Y|=H.COLOR_BUFFER_BIT}G&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){n.removeEventListener("webglcontextlost",pt,!1),n.removeEventListener("webglcontextrestored",$e,!1),n.removeEventListener("webglcontextcreationerror",De,!1),P!==null&&P.dispose(),ze.dispose(),Ee.dispose(),te.dispose(),at.dispose(),Xe.dispose(),C.dispose(),fe.dispose(),q.dispose(),Pe.dispose(),Le.dispose(),ie.dispose(),de.dispose(),de.removeEventListener("sessionstart",sm),de.removeEventListener("sessionend",rm),Wr.stop()};function pt(E){E.preventDefault(),Mm("WebGLRenderer: Context Lost."),L=!0}function $e(){Mm("WebGLRenderer: Context Restored."),L=!1;const E=Ut.autoReset,G=Se.enabled,Q=Se.autoUpdate,Y=Se.needsUpdate,Z=Se.type;et(),Ut.autoReset=E,Se.enabled=G,Se.autoUpdate=Q,Se.needsUpdate=Y,Se.type=Z}function De(E){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xt(E){const G=E.target;G.removeEventListener("dispose",xt),hn(G)}function hn(E){zi(E),Xe.remove(E)}function zi(E){const G=Xe.get(E).programs;G!==void 0&&(G.forEach(function(Q){ie.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Q,Y,Z,Ae){G===null&&(G=gt);const He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Te=l_(E,G,Q,Y,Z);ae.setMaterial(Y,He);let Ue=Q.index,Ye=1;if(Y.wireframe===!0){if(Ue=q.getWireframeAttribute(Q),Ue===void 0)return;Ye=2}const nt=Q.drawRange,Tt=Q.attributes.position;let Ve=nt.start*Ye,yt=(nt.start+nt.count)*Ye;Ae!==null&&(Ve=Math.max(Ve,Ae.start*Ye),yt=Math.min(yt,(Ae.start+Ae.count)*Ye)),Ue!==null?(Ve=Math.max(Ve,0),yt=Math.min(yt,Ue.count)):Tt!=null&&(Ve=Math.max(Ve,0),yt=Math.min(yt,Tt.count));const an=yt-Ve;if(an<0||an===1/0)return;Pe.setup(Z,Y,Te,Q,Ue);let qt,Vt=ee;if(Ue!==null&&(qt=w.get(Ue),Vt=ue,Vt.setIndex(qt)),Z.isMesh)Y.wireframe===!0?(ae.setLineWidth(Y.wireframeLinewidth*ft()),Vt.setMode(H.LINES)):Vt.setMode(H.TRIANGLES);else if(Z.isLine){let On=Y.linewidth;On===void 0&&(On=1),ae.setLineWidth(On*ft()),Z.isLineSegments?Vt.setMode(H.LINES):Z.isLineLoop?Vt.setMode(H.LINE_LOOP):Vt.setMode(H.LINE_STRIP)}else Z.isPoints?Vt.setMode(H.POINTS):Z.isSprite&&Vt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const On=Z._multiDrawStarts,Ge=Z._multiDrawCounts,qn=Z._multiDrawCount,Bt=Ue?w.get(Ue).bytesPerElement:1,$r=Xe.get(Y).currentProgram.getUniforms();for(let Fn=0;Fn<qn;Fn++)$r.setValue(H,"_gl_DrawID",Fn),Vt.render(On[Fn]/Bt,Ge[Fn])}else if(Z.isInstancedMesh)Vt.renderInstances(Ve,an,Z.count);else if(Q.isInstancedBufferGeometry){const On=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,On);Vt.renderInstances(Ve,an,Ge)}else Vt.render(Ve,an)};function im(E,G,Q,Y){D!==null&&E.isNodeMaterial&&D.setObject(Y,E),xe===!0&&ne.setState(E,Q,!1),E.transparent===!0&&E.side===Pi&&E.forceSinglePass===!1?(E.side=Wn,E.needsUpdate=!0,zo(E,G,Y),E.side=ba,E.needsUpdate=!0,zo(E,G,Y),E.side=Pi):zo(E,G,Y)}this.compile=function(E,G,Q=null){Q===null&&(Q=E),D!==null&&D.renderStart(E,G,Q),S=te.get(Q),S.init(G),y.push(S),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),E!==Q&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,xe=ne.init(this.clippingPlanes,Ce),xe===!0&&ne.setGlobalState(this.clippingPlanes,G),D!==null&&Se.render(S.state.shadowsArray,Q,G);const Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let He=0;He<Ae.length;He++){const Te=Ae[He];im(Te,Q,G,Z),Y.add(Te)}else im(Ae,Q,G,Z),Y.add(Ae)}),S=y.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(E,G,Q=null){const Y=this.compile(E,G,Q);return new Promise(Z=>{function Ae(){if(Y.forEach(function(He){const Ue=Xe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(He)}),Y.size===0){Z(E);return}setTimeout(Ae,10)}ct.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Xu=null;function a_(E){Xu&&Xu(E)}function sm(){Wr.stop()}function rm(){Wr.start()}const Wr=new bx;Wr.setAnimationLoop(a_),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(E){Xu=E,de.setAnimationLoop(E),E===null?Wr.stop():Wr.start()},de.addEventListener("sessionstart",sm),de.addEventListener("sessionend",rm),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,G);const Q=de.enabled===!0&&de.isPresenting===!0,Y=P!==null&&(K===null||Q)&&P.begin(T,K);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,G,K),S=te.get(E,y.length),S.init(G),S.state.textureUnits=at.getTextureUnits(),y.push(S),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?_e.setFromArrayCamera(G):se.setFromProjectionMatrix(Me,ns,G.reversedDepth),Ce=this.localClippingEnabled,xe=ne.init(this.clippingPlanes,Ce),A=Ee.get(E,v.length),A.init(),v.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const He=T.xr.getDepthSensingMesh();He!==null&&qu(He,G,-1/0,T.sortObjects)}qu(E,G,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&A.sort(oe,Re),bt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,bt&&ze.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ne.beginShadows();const Z=S.state.shadowsArray;if(Se.render(Z,E,G),xe===!0&&ne.endShadows(),(Y&&P.hasRenderPass())===!1){const He=A.opaque,Te=A.transmissive;if(S.setupLights(),G.isArrayCamera){const Ue=G.cameras;if(Te.length>0)for(let Ye=0,nt=Ue.length;Ye<nt;Ye++){const Tt=Ue[Ye];om(He,Te,E,Tt)}bt&&ze.render(E);for(let Ye=0,nt=Ue.length;Ye<nt;Ye++){const Tt=Ue[Ye];am(A,E,Tt,Tt.viewport)}}else Te.length>0&&om(He,Te,E,G),bt&&ze.render(E),am(A,E,G)}K!==null&&z===0&&(at.updateMultisampleRenderTarget(K),at.updateRenderTargetMipmap(K)),Y&&P.end(T),E.isScene===!0&&E.onAfterRender(T,E,G),Pe.resetDefaultState(),W=-1,R=null,y.pop(),y.length>0?(S=y[y.length-1],at.setTextureUnits(S.state.textureUnits),xe===!0&&ne.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function qu(E,G,Q,Y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const He=G.isArrayCamera?_e:se;if(!E.frustumCulled||E.intersectsFrustum(He)){Y&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);const Te=fe.update(E),Ue=E.material;Ue.visible&&A.push(E,Te,Ue,Q,We.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){const He=G.isArrayCamera?_e:se;if(!E.frustumCulled||E.intersectsFrustum(He)){const Te=fe.update(E),Ue=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),We.copy(Te.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(Ue)){const Ye=Te.groups;for(let nt=0,Tt=Ye.length;nt<Tt;nt++){const Ve=Ye[nt],yt=Ue[Ve.materialIndex];yt&&yt.visible&&A.push(E,Te,yt,Q,We.z,Ve,G)}}else Ue.visible&&A.push(E,Te,Ue,Q,We.z,null,G)}}}const Ae=E.children;for(let He=0,Te=Ae.length;He<Te;He++)qu(Ae[He],G,Q,Y)}function am(E,G,Q,Y){const{opaque:Z,transmissive:Ae,transparent:He}=E;S.setupLightsView(Q),xe===!0&&ne.setGlobalState(T.clippingPlanes,Q),Y&&ae.viewport(U.copy(Y)),Z.length>0&&Mc(Z,G,Q),Ae.length>0&&Mc(Ae,G,Q),He.length>0&&Mc(He,G,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function om(E,G,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){const Ve=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new as(1,1,{generateMipmaps:!0,type:Ve?cs:vi,minFilter:yo,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}const Ae=S.state.transmissionRenderTarget[Y.id],He=Y.viewport||U;Ae.setSize(He.z*T.transmissionResolutionScale,He.w*T.transmissionResolutionScale);const Te=T.getRenderTarget(),Ue=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor($),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),bt&&ze.render(Q);const nt=T.toneMapping;T.toneMapping=or;const Tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),xe===!0&&ne.setGlobalState(T.clippingPlanes,Y),Mc(E,Q,Y),at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let yt=0,an=G.length;yt<an;yt++){const qt=G[yt],{object:Vt,geometry:On,material:Ge,group:qn}=qt;if(Ge.side===Pi&&Vt.layers.test(Y.layers)){const Bt=Ge.side;Ge.side=Wn,Ge.needsUpdate=!0,lm(Vt,Q,Y,On,Ge,qn),Ge.side=Bt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Te,Ue,Ye),T.setClearColor($,re),Tt!==void 0&&(Y.viewport=Tt),T.toneMapping=nt}function Mc(E,G,Q){const Y=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Ae=E.length;Z<Ae;Z++){const He=E[Z],{object:Te,geometry:Ue,group:Ye}=He;let nt=He.material;nt.allowOverride===!0&&Y!==null&&(nt=Y),Te.layers.test(Q.layers)&&lm(Te,G,Q,Ue,nt,Ye)}}function lm(E,G,Q,Y,Z,Ae){D!==null&&Z.isNodeMaterial&&D.setObject(E,Z),E.onBeforeRender(T,G,Q,Y,Z,Ae),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(T,G,Q,Y,E,Ae),Z.transparent===!0&&Z.side===Pi&&Z.forceSinglePass===!1?(Z.side=Wn,Z.needsUpdate=!0,T.renderBufferDirect(Q,G,Y,Z,E,Ae),Z.side=ba,Z.needsUpdate=!0,T.renderBufferDirect(Q,G,Y,Z,E,Ae),Z.side=Pi):T.renderBufferDirect(Q,G,Y,Z,E,Ae),E.onAfterRender(T,G,Q,Y,Z,Ae)}function cm(E){let G=0;for(const Q of E)Q.texture!==null&&G++;return G}function zo(E,G,Q){G.isScene!==!0&&(G=gt);const Y=Xe.get(E),Z=S.state.lights,Ae=S.state.shadowsArray,He=Z.state.version,Te=ie.getParameters(E,Z.state,Ae,G,Q,S.state.lightProbeGridArray),Ue=ie.getProgramCacheKey(Te);let Ye=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=C.get(E.envMap||Y.environment,nt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",xt),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let Tt=Ye.get(Ue);if(Tt!==void 0){if(Y.currentProgram===Tt&&Y.lightsStateVersion===He)return um(E,Te),Tt}else Te.uniforms=ie.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Q,Te),E.onBeforeCompile(Te,T),Tt=ie.acquireProgram(Te,Ue),Ye.set(Ue,Tt),Y.uniforms=Te.uniforms;const Ve=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ne.uniform),um(E,Te),Y.needsLights=f_(E),Y.lightsStateVersion=He,Y.needsLights&&(Ve.ambientLightColor.value=Z.state.ambient,Ve.sunLights.value=Z.state.sun,Ve.sunLightShadows.value=Z.state.sunShadow,Ve.directionalLights.value=Z.state.directional,Ve.directionalLightShadows.value=Z.state.directionalShadow,Ve.spotLights.value=Z.state.spot,Ve.spotLightShadows.value=Z.state.spotShadow,Ve.rectAreaLights.value=Z.state.rectArea,Ve.ltc_1.value=Z.state.rectAreaLTC1,Ve.ltc_2.value=Z.state.rectAreaLTC2,Ve.pointLights.value=Z.state.point,Ve.pointLightShadows.value=Z.state.pointShadow,Ve.hemisphereLights.value=Z.state.hemi,Ve.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ve.sunShadowCascade.value=Z.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Z.state.spotLightMatrix,Ve.spotLightMap.value=Z.state.spotLightMap,Ve.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=cm(S.state.lightProbeGridArray),Y.currentProgram=Tt,Y.uniformsList=null,Tt}function o_(E,G,Q,Y,Z){const Ae=Xe.get(E),He=Ae.currentProgram.id+","+Y+","+Z;let Te=Ae.programVariants.get(He);return Te===void 0?(Te=zo(E,G,Q),Ae.programVariants.set(He,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Y,Ae.toneMapping=Z),Te}function fm(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=Pf.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function um(E,G){const Q=Xe.get(E);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function l_(E,G,Q,Y,Z){G.isScene!==!0&&(G=gt),at.resetTextureUnits();const Ae=G.fog,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Te=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Pt.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=C.get(Y.envMap||He,Ue),nt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Tt=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!Q.morphAttributes.position,yt=!!Q.morphAttributes.normal,an=!!Q.morphAttributes.color;let qt=or;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(qt=T.toneMapping);const Vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,On=Vt!==void 0?Vt.length:0,Ge=Xe.get(Y),qn=S.state.lights;if(xe===!0&&(Ce===!0||E!==R)){const Jt=E===R&&Y.id===W;ne.setState(Y,E,Jt)}let Bt=!1,$r=!1;Y.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==qn.state.version||Z.isBatchedMesh&&Ge.batching===!1||!Z.isBatchedMesh&&Ge.batching===!0||Z.isBatchedMesh&&Ge.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ge.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ge.instancing===!1||!Z.isInstancedMesh&&Ge.instancing===!0||Z.isSkinnedMesh&&Ge.skinning===!1||!Z.isSkinnedMesh&&Ge.skinning===!0||Z.isInstancedMesh&&Ge.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ge.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ge.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ge.instancingMorph===!1&&Z.morphTexture!==null||Ge.envMap!==Ye||Y.fog===!0&&Ge.fog!==Ae||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ne.numPlanes||Ge.numIntersection!==ne.numIntersection)||Ge.vertexAlphas!==nt||Ge.vertexTangents!==Tt||Ge.morphTargets!==Ve||Ge.morphNormals!==yt||Ge.morphColors!==an||Ge.morphTargetsCount!==On||Ge.numLightProbeGrids!==cm(S.state.lightProbeGridArray)?Bt=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==qt)&&($r=!0):(Bt=!0,Ge.__version=Y.version);let Fn=Ge.currentProgram;(Bt===!0||$r===!0)&&(Fn=$r===!0?o_(Y,G,Z,Te,qt):zo(Y,G,Z),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,Fn,Ge));let bc=!1,xr=!1,Xr=!1;const Dt=Fn.getUniforms(),wn=Ge.uniforms;if(ae.useProgram(Fn.program)&&(bc=!0,xr=!0,Xr=!0),Y.id!==W&&(W=Y.id,xr=!0),bc||R!==E){ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Dt.setValue(H,"projectionMatrix",E.projectionMatrix),Dt.setValue(H,"viewMatrix",E.matrixWorldInverse);const Mn=Dt.map.cameraPosition;Mn!==void 0&&Mn.setValue(H,rt.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Dt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Dt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),R!==E&&(R=E,xr=!0,Xr=!0)}if(Ge.needsLights&&(qn.state.sunShadowMap.length>0&&Dt.setValue(H,"sunShadowMap",qn.state.sunShadowMap,at),qn.state.directionalShadowMap.length>0&&Dt.setValue(H,"directionalShadowMap",qn.state.directionalShadowMap,at),qn.state.spotShadowMap.length>0&&Dt.setValue(H,"spotShadowMap",qn.state.spotShadowMap,at),qn.state.pointShadowMap.length>0&&Dt.setValue(H,"pointShadowMap",qn.state.pointShadowMap,at)),Z.isSkinnedMesh){Dt.setOptional(H,Z,"bindMatrix"),Dt.setOptional(H,Z,"bindMatrixInverse");const Jt=Z.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Dt.setValue(H,"boneTexture",Jt.boneTexture,at))}Z.isBatchedMesh&&(Dt.setOptional(H,Z,"batchingTexture"),Dt.setValue(H,"batchingTexture",Z._matricesTexture,at),Dt.setOptional(H,Z,"batchingIdTexture"),Dt.setValue(H,"batchingIdTexture",Z._indirectTexture,at),Dt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Dt.setValue(H,"batchingColorTexture",Z._colorsTexture,at));const Hi=Q.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&N.update(Z,Q,Fn),(xr||Ge.receiveShadow!==Z.receiveShadow)&&(Ge.receiveShadow=Z.receiveShadow,Dt.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(wn.envMapIntensity.value=G.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=PE()),xr){if(Dt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&c_(wn,Xr),Ae&&Y.fog===!0&&be.refreshFogUniforms(wn,Ae),be.refreshMaterialUniforms(wn,Y,ce,ke,S.state.transmissionRenderTarget[E.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Jt=b;let Mn=0;for(const ps of S.state.lightProbeGridArray)ps.texture!==null&&(Jt.textures[Mn]=ps.texture,Jt.min[Mn]=ps.boundingBox.min,Jt.max[Mn]=ps.boundingBox.max,Jt.resolution[Mn]=ps.resolution,Jt.intensity[Mn]=ps.intensity,Mn++);for(const ps in Jt)Jt[ps].length=Mn;wn.probesSH.value=Jt.textures,wn.probesMin.value=Jt.min,wn.probesMax.value=Jt.max,wn.probesResolution.value=Jt.resolution,wn.probesIntensity.value=Jt.intensity}Pf.upload(H,fm(Ge),wn,at)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pf.upload(H,fm(Ge),wn,at),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Dt.setValue(H,"center",Z.center),Dt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Dt.setValue(H,"normalMatrix",Z.normalMatrix),Dt.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){const Jt=Y.uniformsGroups;for(let Mn=0,ps=Jt.length;Mn<ps;Mn++){const hm=Jt[Mn];Le.update(hm,Fn),Le.bind(hm,Fn)}}return Fn}function c_(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function f_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(E,G,Q){const Y=Xe.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xe.get(E.texture).__webglTexture=G,Xe.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){const Q=Xe.get(E);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,Q=0){K=E,B=G,z=Q;let Y=null,Z=!1,Ae=!1;if(E){const Te=Xe.get(E);if(Te.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(H.FRAMEBUFFER,Te.__webglFramebuffer),U.copy(E.viewport),J.copy(E.scissor),pe=E.scissorTest,ae.viewport(U),ae.scissor(J),ae.setScissorTest(pe),W=-1;return}else if(Te.__webglFramebuffer===void 0)at.setupRenderTarget(E);else if(Te.__hasExternalTextures)at.rebindTextures(E,Xe.get(E.texture).__webglTexture,Xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&Xe.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);const Ye=Xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[G])?Y=Ye[G][Q]:Y=Ye[G],Z=!0):E.samples>0&&at.useMultisampledRTT(E)===!1?Y=Xe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[Q]:Y=Ye,U.copy(E.viewport),J.copy(E.scissor),pe=E.scissorTest}else U.copy(we).multiplyScalar(ce).round(),J.copy(Je).multiplyScalar(ce).round(),pe=Ze;if(Q!==0&&(Y=O),ae.bindFramebuffer(H.FRAMEBUFFER,Y)&&ae.drawBuffers(E,Y),ae.viewport(U),ae.scissor(J),ae.setScissorTest(pe),Z){const Te=Xe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,Q)}else if(Ae){const Te=G;for(let Ue=0;Ue<E.textures.length;Ue++){const Ye=Xe.get(E.textures[Ue]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,Q,Te)}}else if(E!==null&&Q!==0){const Te=Xe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,Q)}W=-1};function dm(E){const G=Xe.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=kt.textureFormatReadable(E.format),G.__typeReadable=kt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,Q,Y,Z,Ae,He,Te=0){if(!(E&&E.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){const Ye=ae.getBoundFramebuffer(H.READ_FRAMEBUFFER);ae.bindFramebuffer(H.READ_FRAMEBUFFER,Ue);try{const nt=E.textures[Te],Tt=nt.format,Ve=nt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const yt=dm(nt);if(yt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Y&&Q>=0&&Q<=E.height-Z&&H.readPixels(G,Q,Y,Z,ve.convert(Tt),ve.convert(Ve),Ae)}finally{ae.bindFramebuffer(H.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,G,Q,Y,Z,Ae,He,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(G>=0&&G<=E.width-Y&&Q>=0&&Q<=E.height-Z){const Ye=ae.getBoundFramebuffer(H.READ_FRAMEBUFFER);ae.bindFramebuffer(H.READ_FRAMEBUFFER,Ue);const nt=E.textures[Te],Tt=nt.format,Ve=nt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const yt=dm(nt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const an=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,an),H.bufferData(H.PIXEL_PACK_BUFFER,Ae.byteLength,H.STREAM_READ),H.readPixels(G,Q,Y,Z,ve.convert(Tt),ve.convert(Ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(H.READ_FRAMEBUFFER,Ye);const qt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await J_(H,qt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,an),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ae),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(an),H.deleteSync(qt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Q=0){const Y=Math.pow(2,-Q),Z=Math.floor(E.image.width*Y),Ae=Math.floor(E.image.height*Y),He=G!==null?G.x:0,Te=G!==null?G.y:0;at.setTexture2D(E,0),ae.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,He,Te,Z,Ae),ae.unbindTexture()},this.copyTextureToTexture=function(E,G,Q=null,Y=null,Z=0,Ae=0){let He,Te,Ue,Ye,nt,Tt,Ve,yt,an;const qt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(Q!==null)He=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,nt=Q.min.y,Tt=Q.isBox3?Q.min.z:0;else{const Dt=Math.pow(2,-Z);He=Math.floor(E.width*Dt),Te=Math.floor(E.height*Dt),E.isDataArrayTexture?Ue=qt.depth:E.isData3DTexture?Ue=Math.floor(qt.depth*Dt):Ue=1,Ye=0,nt=0,Tt=0}Y!==null?(Ve=Y.x,yt=Y.y,an=Y.z):(Ve=0,yt=0,an=0);const Vt=ve.convert(G.format),On=ve.convert(G.type);let Ge;G.isData3DTexture?(at.setTexture3D(G,0),Ge=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(at.setTexture2DArray(G,0),Ge=H.TEXTURE_2D_ARRAY):(at.setTexture2D(G,0),Ge=H.TEXTURE_2D),ae.activeTexture(H.TEXTURE0),ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ae.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);const qn=ae.getParameter(H.UNPACK_ROW_LENGTH),Bt=ae.getParameter(H.UNPACK_IMAGE_HEIGHT),$r=ae.getParameter(H.UNPACK_SKIP_PIXELS),Fn=ae.getParameter(H.UNPACK_SKIP_ROWS),bc=ae.getParameter(H.UNPACK_SKIP_IMAGES);ae.pixelStorei(H.UNPACK_ROW_LENGTH,qt.width),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt.height),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),ae.pixelStorei(H.UNPACK_SKIP_ROWS,nt),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,Tt);const xr=E.isDataArrayTexture||E.isData3DTexture,Xr=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){const Dt=Xe.get(E),wn=Xe.get(G),Hi=Xe.get(Dt.__renderTarget),Jt=Xe.get(wn.__renderTarget);ae.bindFramebuffer(H.READ_FRAMEBUFFER,Hi.__webglFramebuffer),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Mn=0;Mn<Ue;Mn++)xr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(E).__webglTexture,Z,Tt+Mn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(G).__webglTexture,Ae,an+Mn)),H.blitFramebuffer(Ye,nt,Ye+He,nt+Te,Ve,yt,Ve+He,yt+Te,H.DEPTH_BUFFER_BIT,H.NEAREST);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Xe.has(E)){const Dt=Xe.get(E),wn=Xe.get(G);ae.bindFramebuffer(H.READ_FRAMEBUFFER,F),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Hi=0;Hi<Ue;Hi++)xr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.__webglTexture,Z,Tt+Hi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,Z),Xr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Ae,an+Hi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Ae),Z!==0?H.blitFramebuffer(Ye,nt,Ye+He,nt+Te,Ve,yt,Ve+He,yt+Te,H.COLOR_BUFFER_BIT,H.NEAREST):Xr?H.copyTexSubImage3D(Ge,Ae,Ve,yt,an+Hi,Ye,nt,He,Te):H.copyTexSubImage2D(Ge,Ae,Ve,yt,Ye,nt,He,Te);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Xr?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ge,Ae,Ve,yt,an,He,Te,Ue,Vt,On,qt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Ge,Ae,Ve,yt,an,qt.width,qt.height,Ue,Vt,qt.data):H.texSubImage3D(Ge,Ae,Ve,yt,an,He,Te,Ue,Vt,On,qt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ae,Ve,yt,He,Te,Vt,On,qt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ae,Ve,yt,qt.width,qt.height,Vt,qt.data):H.texSubImage2D(H.TEXTURE_2D,Ae,Ve,yt,He,Te,Vt,On,qt);ae.pixelStorei(H.UNPACK_ROW_LENGTH,qn),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Bt),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,$r),ae.pixelStorei(H.UNPACK_SKIP_ROWS,Fn),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,bc),Ae===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Ge),ae.unbindTexture()},this.initRenderTarget=function(E){Xe.get(E).__webglFramebuffer===void 0&&at.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?at.setTextureCube(E,0):E.isData3DTexture?at.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?at.setTexture2DArray(E,0):at.setTexture2D(E,0),ae.unbindTexture()},this.resetState=function(){B=0,z=0,K=null,ae.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Pt._getUnpackColorSpace()}}const ys=30,lu={pace:14,spin:3.5,wind:6,carve:3.1,scrub:4,settle:24,hook:8,stop:26};function yi(t){let e=t*2654435761>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Ix=(t,e,n)=>Math.max(e,Math.min(n,t)),DE=(t,e,n,i=1)=>({x:t,s:e,side:i,v0:n,phase:"cruise",yaw:0,vx:0,vs:n,w:0,slip:0,speed:n,drift:0,held:0});function IE(t,e,n,i=lu){if(t.phase==="cruise"&&e?t.phase="drift":t.phase==="drift"&&!e&&(t.phase="bite"),t.phase==="cruise"){t.s+=t.vs*n;return}if(t.phase==="rejoin"){NE(t,n);return}const s=t.v0/i.pace,r=n*s,a=t.phase==="drift";let o=t.speed/s,l=Math.atan2(t.vx,t.vs);a?(t.w+=(t.side*i.spin*Math.min(1,o/3)-t.w)*(1-Math.exp(-i.wind*r)),t.held+=n):t.w*=Math.exp(-i.settle*r),t.yaw+=t.w*r;const c=Math.atan2(Math.sin(t.yaw-l),Math.cos(t.yaw-l));l+=c*(1-Math.exp(-(a?i.carve:i.hook)*r)),o=Math.max(0,o-(a?i.scrub:i.stop)*r),t.speed=o*s,t.vx=Math.sin(l)*t.speed,t.vs=Math.cos(l)*t.speed,t.x+=t.vx*n,t.s+=t.vs*n,t.slip=o>1?Math.abs(c):0,t.drift+=t.slip*o*r}function NE(t,e){const n=a=>Math.atan2(Math.sin(a),Math.cos(a)),i=t.v0/lu.pace,s=n(Math.atan2(-t.x*.45,1.6)-t.yaw);t.speed=Math.min(t.v0,t.speed+(Math.abs(s)>.7&&t.speed>6*i?0:(t.fresh?40:16)*i*e));const r=t.fresh?4.4:4.6;t.w=Ix(s*(t.fresh?6:7),-r,r)*Math.min(1,.12+t.speed/(4.5*i))*i,t.yaw+=t.w*e,t.slip=0,t.vx=Math.sin(t.yaw)*t.speed,t.vs=Math.cos(t.yaw)*t.speed,t.x+=t.vx*e,t.s+=t.vs*e,Math.abs(t.x)<.12&&Math.abs(n(t.yaw))<.06&&Object.assign(t,{phase:"cruise",x:0,yaw:0,vx:0,vs:t.v0,speed:t.v0,w:0,drift:0,held:0,fresh:!1})}function Rg(t,e,n){const i=DE(0,0,t,e),s=1/480;let r=0;for(;r<6&&(IE(i,r<n,s),r+=s,!(i.speed<.01)););return i}const UE=t=>1-Math.exp(-(t-1)/16);(()=>{let t=.05,e=1.7;for(let i=0;i<26;i++){const s=(t+e)/2;Rg(lu.pace,1,s).yaw<Math.PI?t=s:e=s}const n=Rg(lu.pace,1,t);return{hold:t,x:n.x,s:n.s,speed:n.speed}})();const xp=6.4,ma=[{id:"engine",name:"Engine",stat:"Earnings",adds:.1,costs:[100,200,350,550,800],text:"Every park pays more."},{id:"turbo",name:"Turbo",stat:"Streak bonus",adds:.05,costs:[80,160,280,440,650],text:"Perfect parks in a row pay more."},{id:"tyres",name:"Tyres",stat:"Perfect zone",adds:.07,costs:[120,240,400,600,900],text:"Perfect is easier to hit."},{id:"bumper",name:"Bumper",stat:"Spare crashes",adds:1,costs:[300,900],text:"Rail and roadworks hits are forgiven."}],Ed=t=>Math.round(t*100)/100,Nx=(t,e)=>Ix(Math.floor(Number(t==null?void 0:t[e])||0),0,ma.find(n=>n.id===e).costs.length);function c0(t,e){const n=Object.fromEntries(ma.map(i=>[i.id,i.adds*Nx(e,i.id)]));return{...t,mult:Ed(t.mult+n.engine),combo:Ed((t.combo||.25)+n.turbo),ease:Ed((t.window?1.35:1)+n.tyres),floats:t.floats||0,tough:(t.tough||0)+n.bumper}}function Cg(t){const e=t.ease?t:c0(t),n=e.floats+e.tough;return[[e.mult/3.5,`x${e.mult}`],[e.combo/.85,`+${Math.round(e.combo*100)}%`],[(e.ease-.6)/1.1,`x${e.ease}`],[n/5,`${n}`]].map(([i,s],r)=>({name:ma[r].stat,part:Math.min(1,i),text:s}))}function Ux(t,e){const n=ma.find(s=>s.id===t),i=Nx(e,t);return{part:n,at:i,most:n.costs.length,cost:n.costs[i]??null}}function OE(t,e){const n=t.parts[t.ride],{at:i,cost:s}=Ux(e,n);return s===null||t.shells<s?0:(t.shells-=s,t.parts[t.ride]={...n,[e]:i+1},s)}function FE(t,e,n){const i=t.filter(a=>!e.includes(a.id)).sort((a,o)=>a.price-o.price);if(!i.length)return null;const s=i.filter(a=>a.price<=n),r=s.at(-1)||i[0];return{car:r,ready:s.length>0,part:Math.min(1,n/r.price)}}const ia=[50,75,100,150,200,300,500],Pg=(t=new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;function BE(t,e){const n=(t==null?void 0:t.count)||0,i=!(t!=null&&t.last)||t.last<e;return{ready:i,done:i?n%ia.length:(n-1)%ia.length+1}}const oc={pip:{tier:"common",levels:0,price:0},scoop:{tier:"common",levels:2,price:250},loaf:{tier:"common",levels:3,price:500},posy:{tier:"common",levels:4,price:800},nook:{tier:"rare",levels:5,price:1200},tubby:{tier:"rare",levels:6,price:1800},clod:{tier:"rare",levels:8,price:2600},marlin:{tier:"rare",levels:9,price:3500},kettle:{tier:"premium",levels:10,price:4500},zip:{tier:"premium",levels:11,price:6e3},duchess:{tier:"premium",levels:12,price:8e3}},Ox=Object.keys(oc),kE=(t,e)=>{var n;return Math.max(0,Math.min(99,Number((n=t.progress)==null?void 0:n[e])||0))},mo=(t,e)=>{var n;return t.owned.includes(e)||!!((n=t.open)!=null&&n.includes(e))};function El(t){const e=Ox.find(n=>!mo(t,n));return e?{id:e,part:kE(t,e)}:null}function zE(t){const e=El(t);if(!e)return null;const{levels:n}=oc[e.id],i=Math.min(100,Math.round((Math.round(e.part*n/100)+1)*100/n)),s=i>=100;return t.progress||(t.progress={}),s?((t.open||(t.open=[])).push(e.id),delete t.progress[e.id]):t.progress[e.id]=i,{id:e.id,from:e.part,to:i,won:s}}function HE(t){var n;let e=0;for(const i of Ox){if(e+=oc[i].levels,e>t.level-1)break;mo(t,i)||((t.open||(t.open=[])).push(i),(n=t.progress)==null||delete n[i])}}function Fx(t,e){const n=oc[e];return!n||t.owned.includes(e)||!mo(t,e)||t.shells<n.price?!1:(t.shells-=n.price,t.owned.push(e),t.open=t.open.filter(i=>i!==e),!0)}const Ko=new I;function Ei(t,e,n,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ko.copy(e),Ko[i]=0,Ko.normalize();const c=.5*a/(a+o),f=1-Ko.angleTo(t)/l;return Math.sign(Ko[n])===1?f*c:o/(a+o)+c+c*(1-f)}class Ou extends hs{constructor(e=1,n=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,n/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new I,c=new I,f=new I(e,n,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new I,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=f.x*Math.sign(l.x)+c.x*r,u[g+1]=f.y*Math.sign(l.y)+c.y*r,u[g+2]=f.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=Ei(x,c,"z","y",r,i),d[_+1]=1-Ei(x,c,"y","z",r,n);break;case 1:x.set(-1,0,0),d[_+0]=1-Ei(x,c,"z","y",r,i),d[_+1]=1-Ei(x,c,"y","z",r,n);break;case 2:x.set(0,1,0),d[_+0]=1-Ei(x,c,"x","z",r,e),d[_+1]=Ei(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Ei(x,c,"x","z",r,e),d[_+1]=1-Ei(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Ei(x,c,"x","y",r,e),d[_+1]=1-Ei(x,c,"y","x",r,n);break;case 5:x.set(0,0,-1),d[_+0]=Ei(x,c,"x","y",r,e),d[_+1]=1-Ei(x,c,"y","x",r,n);break}}static fromJSON(e){return new Ou(e.width,e.height,e.depth,e.segments,e.radius)}}function GE(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},a={},o=t[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let f=0;f<t.length;++f){const u=t[f];let h=0,d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==t[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(n){let f=0;const u=[];for(let h=0;h<t.length;++h){const d=t[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=t[h].attributes.position.count}l.setIndex(u)}for(const f in r){const u=Lg(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][h]);const p=Lg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Lg(t){let e,n,i,s=-1,r=0;for(let c=0;c<t.length;++c){const f=t[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?_i:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*n}const a=new e(r),o=new Ui(a,n,i);let l=0;for(let c=0;c<t.length;++c){const f=t[c];if(f.isInterleavedBufferAttribute){const u=l/n;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<n;p++){const x=f.getComponent(h,p);o.setComponent(h+u,p,x)}}else a.set(f.array,l);l+=f.count*n}return s!==void 0&&(o.gpuType=s),o}const VE=new Float64Array(1);new Int32Array(VE.buffer);const Al=dt.lights_fragment_begin,Dg="RE_Direct( directLight, geometryPosition",tf=Al.indexOf("NUM_POINT_LIGHTS > 0 ) &&"),Ad=Al.indexOf("NUM_DIR_LIGHTS > 0 ) &&");tf>0&&Ad>tf&&(dt.lights_fragment_begin=Al.slice(0,tf)+Al.slice(tf,Ad).replaceAll(Dg,`if ( directLight.visible ) ${Dg}`)+Al.slice(Ad));const vp=["skyA","skyX","skyY","skyZ"],Bx=Object.fromEntries(vp.map(t=>[t,{value:new I}])),WE=.86;function $E(t){const e=[0,1,2,3].map(()=>new I),n=new I,i=new Be,s=2e3;for(let r=0;r<s;r++){const a=1-(2*r+1)/s,o=Math.sqrt(1-a*a),l=r*2.399963;n.set(Math.cos(l)*o,a,Math.sin(l)*o),t(n,i),[1,2*n.x,2*n.y,2*n.z].forEach((c,f)=>{e[f].x+=i.r*c/s,e[f].y+=i.g*c/s,e[f].z+=i.b*c/s})}return e}function Fu(t,e,n){t.environment=e.texture,t.environmentIntensity=n,t.onBeforeRender=()=>vp.forEach((i,s)=>Bx[i].value.copy(e.average[s]).multiplyScalar(n*WE))}function kx(t){Object.assign(t.uniforms,Bx),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 ${vp.join(", ")};`).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
vec3 faces = transformDirectionByInverseViewMatrix(geometryNormal, viewMatrix);
irradiance += PI * max(vec3(0.), skyA + skyX * faces.x + skyY * faces.y + skyZ * faces.z);`)}const Tl=t=>{const e=new mr(t);return e.onBeforeCompile=kx,e.customProgramCacheKey=()=>"matt",e},Gt="#2a3a5c",Fe="#2b2c3d",yr="#fff6e2",Lf="#b5763c",Bu="#eef1f6",Li=[{id:"pip",name:"Pip",paint:"#ff3b3f"},{id:"scoop",name:"Scoop",paint:"#ff7fb5"},{id:"loaf",name:"Loaf",paint:"#ff9a3c"},{id:"posy",name:"Posy",paint:"#37c763"},{id:"nook",name:"Nook",paint:"#17b9c9"},{id:"tubby",name:"Tubby",paint:"#3f7bff"},{id:"clod",name:"Clod",paint:"#ff7a1f"},{id:"marlin",name:"Marlin",paint:"#1f8fff"},{id:"kettle",name:"Kettle",paint:"#6a55e8"},{id:"zip",name:"Zip",paint:"#ffc414"},{id:"duchess",name:"Duchess",paint:"#a63df0"}].map(t=>({...t,...oc[t.id]})),Td=(t,e=0,n)=>new vx({vertexColors:!0,roughness:t,metalness:e,...n}),lc={solid:Tl({vertexColors:!0}),paint:Td(.62),glass:Td(.25,.1),chrome:Td(.55,.1),trim:Tl({vertexColors:!0}),leaf:Tl({vertexColors:!0,side:Pi}),glow:new Kt({vertexColors:!0})},ir={value:0};function zx(t,{low:e=.82,high:n=3.2,sway:i=!1}={}){return t.onBeforeCompile=s=>{kx(s),s.uniforms.uWind=ir,s.vertexShader=`varying vec3 vW; uniform float uWind;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vW = (modelMatrix * vec4(transformed, 1.)).xyz;
      ${i?"float lift = max(0., vW.y - .4); transformed.x += sin(uWind*1.3 + vW.x*.5 + vW.z*.7)*.012*lift; transformed.z += sin(uWind*1.7 + vW.x*.9)*.009*lift;":""}`),s.fragmentShader=`varying vec3 vW;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(${e}, ${(e*.97).toFixed(3)}, ${(e*1.12).toFixed(3)}), diffuseColor.rgb, smoothstep(0., ${n.toFixed(1)}, vW.y));`)},t.customProgramCacheKey=()=>`${e},${n},${i}`,t}zx(lc.solid);zx(lc.leaf,{low:.7,high:4,sway:!0});const Rd=new Map,Nn=(t,e)=>{if(!Rd.has(t)){const n=e();Rd.set(t,n.index?n.toNonIndexed():n)}return Rd.get(t)};function us(t){const e=t.index?t.toNonIndexed():t;return e.attributes.uv||e.setAttribute("uv",new mt(new Float32Array(e.attributes.position.count*2),2)),e.computeVertexNormals(),e}const Hx=["#1f5a4e","#28685a","#184a45","#6f8a35","#8da03c","#54742f","#e08a24","#f0a92e","#c9601f","#c99a3a"];class Si{constructor(){yc(this,"parts",{solid:[],paint:[],glass:[],chrome:[],glow:[],trim:[],leaf:[]});yc(this,"car",!1);yc(this,"row",!1)}kind(e,n,i){return n?"glow":i||(this.car?e===Gt?"glass":e===Bu?"chrome":e===Fe||e===Lf||this.row&&e!=="#ffffff"?"trim":"paint":Hx.includes(e)?"leaf":"solid")}add(e,n,i,s,r,{rx:a=0,ry:o=0,rz:l=0,s:c=1,glow:f=!1,m:u=""}={}){const h=e.clone(),d=h.attributes.position.count,p=new Be(n),x=new Float32Array(d*3);for(let g=0;g<d;g++)p.toArray(x,g*3);h.setAttribute("color",new Ui(x,3));const m=Array.isArray(c)?new I(...c):new I(c,c,c);return h.applyMatrix4(new wt().compose(new I(i,s,r),new fs().setFromEuler(new Bi(a,o,l)),m)),this.parts[this.kind(n,f,u)].push(h),this}box(e,n,i,s,r,a,o,l=.25,c){return l=Math.min(l,e/2.05,n/2.05,i/2.05),this.add(Nn(`b${e},${n},${i},${l}`,()=>l<=.03?new hs(e,n,i):new Ou(e,n,i,1,l)),s,r,a,o,c)}cyl(e,n,i,s,r,a,o,l){const c=this.row?10:14;return this.add(Nn(`c${e},${n},${i},${c}`,()=>new Vs(e,n,i,c)),s,r,a,o,l)}ball(e,n,i,s,r,a){return this.add(Nn(`s${e}`,()=>new Ua(e,12,8)),n,i,s,r,a)}at(e,n,i,s,r,a){const o=Object.fromEntries(Object.entries(this.parts).map(([c,f])=>[c,f.length]));a(this);const l=new wt().compose(new I(e,n,i),new fs().setFromEuler(new Bi(0,s,0)),new I(r,r,r));for(const c in o)for(let f=o[c];f<this.parts[c].length;f++)this.parts[c][f].applyMatrix4(l);return this}build(){const e=new In;for(const[n,i]of Object.entries(lc)){if(!this.parts[n].length)continue;const s=new en(GE(this.parts[n]),i);s.castShadow=!["glow","glass","chrome"].includes(n),s.receiveShadow=!0,e.add(s),this.parts[n].forEach(r=>r.dispose())}return e}}const fi=(t,e)=>Nn(`hull${t}`,()=>{const n=[],i=([c,f,u,h,d,p])=>[[f,h,c],[f,d-p,c],[u,d,c],[-u,d,c],[-f,d-p,c],[-f,h,c]],s=(...c)=>c.forEach(f=>n.push(...f)),r=e.map(i);for(let c=0;c+1<r.length;c++)for(let f=0;f<6;f++){const u=(f+1)%6,h=r[c],d=r[c+1];s(h[f],h[u],d[f]),s(h[u],d[u],d[f])}const a=r[0],o=r.at(-1);for(let c=1;c<5;c++)s(a[0],a[c+1],a[c]),s(o[0],o[c],o[c+1]);const l=new tn;return l.setAttribute("position",new mt(n,3)),us(l)});function nf(t,e,n,i,s){const r=new I(...e),a=new I(...n),o=new Vs(i,i,r.distanceTo(a),8).toNonIndexed();o.applyQuaternion(new fs().setFromUnitVectors(new I(0,1,0),a.clone().sub(r).normalize())),t.add(o,s,(r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2)}function Lr(t,e=.76,n=-1.16,i=1.14,s=.37,r=Bu){if(t.toy){t.toy.push([e,n,i,s,r]);return}for(const a of[-e,e])for(const o of[n,i]){const l=Math.sign(a),c=s>.45?.38:.27;s<.45&&t.cyl(s+.07,s+.07,.2,Fe,a-l*.016,s+.02,o,{rz:Math.PI/2}),t.cyl(s,s,c,Fe,a,s,o,{rz:Math.PI/2}),t.row||t.cyl(s*.86,s*.86,c+.05,Fe,a,s,o,{rz:Math.PI/2}),t.cyl(s*.56,s*.56,c+.09,r,a,s,o,{rz:Math.PI/2}).cyl(s*.2,s*.2,c+.13,Fe,a,s,o,{rz:Math.PI/2})}}function Zn(t,e,{hub:n,rolling:i=!0,arches:s=!0}={}){t.add(fi("body",[[-1.92,.8,.76,.34,.64,.05],[-1.84,.86,.79,.24,.72,.08],[-.86,.89,.79,.2,.9,.1],[1.5,.89,.8,.2,.98,.1],[1.84,.86,.79,.26,.95,.09],[1.92,.82,.77,.36,.86,.05]]),e,0,0,0),i&&Lr(t,.79,-1.16,1.14,.37,n);for(const r of[-1,1]){t.box(.4,.17,.06,"#fff3cf",r*.52,.55,-1.92,.01,{glow:!0}).box(.16,.1,.06,"#f08a24",r*.62,.38,-1.93,.01).box(.42,.17,.05,"#d92b22",r*.54,.7,1.92,.01).box(.1,.17,.055,"#f08a24",r*.27,.7,1.92,.01),t.box(.03,.15,2,Fe,r*.89,.36,0,.005).box(.3,.13,.12,Fe,r*.87,.95,-.62,.02);for(const a of[-.5,.45])t.box(.012,.42,.022,Fe,r*.888,.65,a,.003);if(t.box(.03,.04,.17,Fe,r*.892,.76,.28,.004),s)for(const a of[-1.16,1.14])t.box(.03,.12,1.02,Fe,r*.888,.8,a,.005)}t.box(.6,.13,.05,Fe,0,.55,-1.92,.01).box(1.66,.13,.14,Fe,0,.33,-1.92,.02).box(1.66,.14,.14,Fe,0,.4,1.92,.02).box(1.49,.25,.03,Fe,0,.7,1.913,.01).box(.4,.13,.04,"#f4f4ee",0,.7,1.935,.01)}function si(t,e,n,[i,s,r,a],o=1.44){t.add(fi(`${e}G`,[[i,.74,.71,.84,.9,.03],[s,.74,.59,.84,o-.03,o-.95],[r,.74,.59,.84,o-.03,o-.95],[a,.74,.71,.84,.96,.03]]),Gt,0,0,0).add(fi(`${e}R`,[[s-.05,.6,.55,o-.05,o+.02,.05],[r+.05,.6,.55,o-.05,o+.02,.05]]),n,0,0,0);for(const l of[-1,1])nf(t,[l*.73,.9,i],[l*.6,o-.03,s],.045,n),nf(t,[l*.745,.92,(s+r)/2+.1],[l*.6,o-.03,(s+r)/2+.1],.045,n),nf(t,[l*.73,.95,a],[l*.6,o-.03,r],.07,n);nf(t,[-.5,.96,i+.13],[.1,1,i+.17],.012,Fe)}const Gx=(t,e,n=.2)=>si(t,`cabin${n}`,e,[-1+n,-.36+n,.72+n,1.3+n]);function Ig(t,e,n,i,s=2){t.add(fi("boxLow",[[-1.92,.84,.82,.3,.8,.05],[-1.84,.88,.86,.22,1.06,.06],[1.86,.89,.86,.22,1.08,.06],[1.92,.86,.84,.34,1.04,.05]]),n,0,0,0),t.add(fi(`${e}Up`,[[-1.8,.85,.84,1.02,1.1,.03],[-1.36,.85,.74,1.02,s,s-1.15],[1.84,.85,.74,1.02,s+.02,s-1.15],[1.9,.83,.73,1.02,s-.04,s-1.15]]),i,0,0,0),Lr(t,.8);const r=Math.hypot(.44,s-1.1),a=Math.atan2(s-1.1,.44),o=Math.atan2(.11,s-1.15);t.box(1.42,.04,r*.76,Gt,0,(s+1.1)/2+.03,-1.6,.01,{rx:-a}).box(1.68,.14,.14,Fe,0,.36,-1.92,.02).box(1.68,.14,.14,Fe,0,.38,1.92,.02).box(.4,.13,.03,"#f4f4ee",0,.6,1.93,.01).box(1.2,(s-1.15)*.6,.04,Gt,0,(s+1.15)/2,1.89,.01).box(.02,.8,.03,Fe,0,.8,1.91,.004);for(const l of[-1,1])t.box(.3,.2,.06,"#fff3cf",l*.6,.66,-1.91,.01,{glow:!0}).box(.14,.1,.06,"#f08a24",l*.66,.5,-1.92,.01).box(.16,.36,.05,"#d92b22",l*.74,.8,1.91,.01).box(.26,.24,.1,Fe,l*.94,1.32,-1.42,.02).box(.02,.7,.022,Fe,l*.885,.72,-.35,.003).box(.03,.05,.17,Fe,l*.892,.92,-.55,.004);return(l,c,f,u,h=Gt,d=.01)=>{for(const p of[-1,1])t.box(.04,f,c,h,p*(.85-.11*(u-1.15)/(s-1.15)+d),u,l,.008,{rz:p*o})}}const Cn=(t,e,n,i,s=0,r=3.6,a=.893)=>{for(const o of[-1,1])t.box(.014,i,r,e,o*a,n,s,.003)},sf=(t,e,n,i,s=.11)=>{for(const r of e)t.cyl(s*1.25,s*1.25,.1,Fe,r,n,i,{rx:Math.PI/2}).cyl(s,s,.08,"#fff3cf",r,n,i-.03,{rx:Math.PI/2,glow:!0})},Cd=(t,e,n=.37)=>{for(const i of[-1,1])for(const s of[-1.16,1.14])t.box(.12,.13,n*2.5,e,i*.91,n*2+.08,s,.02).box(.12,.3,.12,e,i*.91,n*2-.1,s-n*1.22,.02).box(.12,.3,.12,e,i*.91,n*2-.1,s+n*1.22,.02)},XE={pip:(t,e)=>{Zn(t,e),si(t,"pip",e,[-.78,-.12,1,1.72],1.42);for(const n of[-.2,.2])t.box(.2,.012,.99,"#f4efe2",n,.818,-1.35,.004,{rx:-.183}).box(.2,.012,1.1,"#f4efe2",n,1.447,.44,.004);t.box(1.3,.05,.26,Fe,0,1.45,1.13,.01,{rx:-.12}).box(1.5,.05,.22,Fe,0,1.03,1.8,.01);for(const n of[-.6,.6])t.box(.06,.1,.12,Fe,n,.98,1.8,.01);Cn(t,"#f4efe2",.55,.1,0,2.5)},scoop:(t,e)=>{const n=Ig(t,"scoop",e,yr,2.05);n(-.85,.6,.48,1.55),n(.6,1.7,.6,1.5,Fe),n(.6,1.56,.46,1.52,"#ffd98a",.02),Cn(t,"#ffffff",.86,.1);for(const i of[-1,1]){t.box(.24,.05,1.8,"#ffffff",i*.96,1.16,.6,.01);for(let s=0;s<7;s++)t.box(.44,.05,.27,s%2?"#ffffff":e,i*.98,1.88,-.21+s*.27,.01,{rz:-i*.45})}t.box(1,.1,1,e,0,2.1,.5,.02).add(Nn("cone6",()=>us(new Vs(.34,.06,.62,8))),"#d99a4e",0,2.44,.5).ball(.36,"#f7a9c4",0,2.86,.5).ball(.25,"#fff6e6",0,3.18,.5).ball(.08,"#d92b22",0,3.45,.5)},loaf:(t,e)=>{Zn(t,e,{arches:!1}),si(t,"loaf",e,[-.8,-.2,1.55,1.86],1.46),Cn(t,"#d9a869",.68,.28,.02,3.3),Cn(t,"#f0d9ae",.83,.04,.02,3.3,.896),Cn(t,"#f0d9ae",.53,.04,.02,3.3,.896);for(const n of[-.5,.5])t.box(.05,.07,1.75,Fe,n,1.52,.68,.01);for(const n of[.2,1.12]){t.box(1.1,.24,.8,Lf,0,1.66,n,.01).box(.98,.06,.68,"#5b3f2a",0,1.776,n,.01);for(let i=0;i<3;i++)t.box(.26,.24,.6,["#e3a45c","#d18a43","#eab56e"][i],-.32+i*.32,1.86,n,.1).box(.2,.03,.06,"#f6dba8",-.32+i*.32,1.975,n-.12,.01).box(.2,.03,.06,"#f6dba8",-.32+i*.32,1.975,n+.1,.01)}},posy:(t,e)=>{t.add(fi("posyCab",[[-1.92,.84,.82,.3,.8,.05],[-1.84,.88,.85,.22,1.04,.06],[-1.4,.88,.74,.22,1.84,.76],[-.62,.88,.74,.22,1.88,.8],[-.56,.86,.73,.24,1.84,.78]]),e,0,0,0),Lr(t,.8),t.box(1.4,.04,.68,Gt,0,1.46,-1.64,.01,{rx:-1.07}).box(1.3,.44,.04,Gt,0,1.52,-.56,.01).box(1.68,.14,.14,Fe,0,.36,-1.92,.02).box(1.5,.22,2.6,Fe,0,.5,.6,.02).box(1.68,.12,.1,Fe,0,.42,1.9,.02).box(.4,.13,.03,"#f4f4ee",0,.56,1.95,.01).box(1.3,.1,.04,yr,0,.86,-1.89,.01);for(const i of[-1,1])t.box(.3,.2,.06,"#fff3cf",i*.6,.62,-1.91,.01,{glow:!0}).box(.04,.42,.56,Gt,i*.82,1.46,-1.02,.01,{rz:i*.18}).box(.26,.24,.1,Fe,i*.94,1.3,-1.45,.02).box(.3,.12,.05,"#d92b22",i*.62,.62,1.93,.01).box(.05,.32,2.4,Lf,i*.87,.94,.7,.01).box(.06,.05,2.4,yr,i*.87,1.12,.7,.01);t.box(1.78,.12,2.42,"#6b4a35",0,.74,.7,.01).box(1.7,.32,.05,Lf,0,.94,1.88,.01);const n=["#e8553f","#f5bd3b","#f29ab8","#f7f1e4","#9b78c9","#f08a24"];for(let i=0;i<15;i++){const s=(i%3-1)*.54,r=-.2+Math.floor(i/3)*.45,a=1.3+i*7%4*.07;t.box(.36,.24,.34,"#a9603a",s,.92,r,.02).add(f0(i%5),Hx[3+i%3],s,1.12,r,{s:[.27,.2,.24],ry:i});for(let o=0;o<4;o++)t.add(f0(o),n[(i*5+i%2)%6],s+Math.cos(o*1.6+i)*.13,a+o%2*.06,r+Math.sin(o*1.6+i)*.12,{s:.1})}},nook:(t,e)=>{const n=Ig(t,"nook",e,yr,1.92);n(-.92,.56,.44,1.5),n(.1,.95,.44,1.5),n(1.2,.9,.44,1.5);for(const i of[-.26,.46,.86,1.54])n(i,.14,.42,1.5,"#e8a03a",.022);Cn(t,"#f0a92e",.98,.07),Cn(t,yr,.86,.05),t.box(1.24,.3,1.7,"#e8a03a",0,2.04,.65,.02).box(1.36,.1,1.95,yr,0,2.26,.62,.02,{rx:.09}).box(.9,.24,.66,"#8f4a34",0,2.06,-.75,.03).box(.94,.05,.08,Fe,0,2.1,-.75,.01).cyl(.34,.34,.16,Fe,0,.86,1.98,{rx:Math.PI/2}).cyl(.25,.25,.18,yr,0,.86,1.98,{rx:Math.PI/2})},tubby:(t,e)=>{Zn(t,e,{hub:"#f7f1e4"}),si(t,"tubby","#f7f1e4",[-1.02,-.55,1.2,1.72],1.66),Cd(t,"#f7f1e4"),Cn(t,"#f7f1e4",.62,.12,0,1.4);for(const n of[-1.98,1.98]){t.box(1.86,.22,.2,Fe,0,.446,n,.06);for(const i of[-.42,.42])t.box(.1,.5,.1,"#8c909a",i,.66,n,.02);t.box(1.1,.08,.1,"#8c909a",0,.9,n,.02)}sf(t,[-.22,.22],.76,-2.02),t.box(.9,.2,1.1,e,0,1.78,.4,.05).box(.92,.03,1.12,Fe,0,1.76,.4,.01)},clod:(t,e)=>{t.at(0,.36,0,0,1,()=>{Zn(t,e,{rolling:!1}),si(t,"clod",e,[-.78,-.28,.32,.5],1.5),Cd(t,Fe),Cn(t,"#6b4a35",.34,.16,0,3.5),Cn(t,"#f7e3b8",.7,.1,0,1.4),t.box(1.44,.06,1.16,"#2b2832",0,.99,1.22,.01);for(const n of[-1,1])t.box(.1,.12,1.24,e,n*.76,1.03,1.22,.01).cyl(.045,.045,.62,Fe,n*.62,1.28,.74);t.box(1.5,.12,.08,e,0,1.03,1.84,.01).box(1.34,.09,.09,Fe,0,1.6,.74,.02),sf(t,[-.45,-.15,.15,.45],1.72,.7,.1);for(let n=0;n<2;n++)t.box(.62,.36,.84,["#d9b04c","#c99a3a"][n],-.33+n*.66,1.16,1.3,.02).box(.64,.38,.05,"#8c6a2c",-.33+n*.66,1.16,1.3,.005);t.box(1.3,.34,.08,"#55505f",0,.62,-2,.02)}),Lr(t,.83,-1.16,1.14,.56,"#f0b63c"),t.box(1.2,.2,2.9,Fe,0,.56,0,.02)},marlin:(t,e)=>{Zn(t,e,{arches:!1}),si(t,"marlin",e,[-.36,.2,.8,1.78],1.34),Cn(t,"#f4efe2",.72,.07,0,3.5),Cn(t,"#f08a24",.62,.06,0,3.5),t.box(.5,.07,1.1,Fe,0,.88,-1.05,.02,{rx:-.12}).box(.6,.012,.62,"#f4efe2",0,1.366,.5,.004).box(1.76,.2,.18,"#cfcdd2",0,.4,-1.983,.03).box(1.76,.2,.18,"#cfcdd2",0,.42,1.98,.03);for(const n of[-1,1]){t.box(.07,.3,.85,e,n*.78,1.08,1.45,.01,{rx:-.2}).box(.08,.05,.9,"#f4efe2",n*.78,1.23,1.43,.01,{rx:-.2});for(let i=0;i<3;i++)t.box(.03,.2,.05,Fe,n*.892,.66,-.66+i*.1,.004,{rx:.3})}sf(t,[-.2,.2],.56,-1.95,.09)},kettle:(t,e)=>{const n="#d9773a";Zn(t,e,{hub:n}),si(t,"kettle",e,[-.74,-.16,1.36,1.74],1.46),Cd(t,e),Cn(t,n,.64,.14,0,1.4),t.box(.66,.2,.62,n,0,.93,-1.2,.03,{rx:-.1}).box(.54,.11,.04,Fe,0,.93,-1.52,.01).box(1.4,.07,.4,n,0,1.56,1.4,.01,{rx:-.16}),sf(t,[-.57,-.19,.19,.57],.78,-1.98,.13);for(const i of[-1,1])t.box(.06,.18,.2,Fe,i*.5,1.47,1.36,.01).cyl(.075,.075,.8,n,i*.92,1.22,.42).cyl(.1,.1,.14,"#e4e2dc",i*.92,1.66,.42).cyl(.06,.06,.01,Fe,i*.92,1.736,.42);t.box(.24,.012,1.4,n,0,1.487,.55,.004)},zip:(t,e)=>{t.add(fi("zip",[[-1.96,.8,.76,.26,.42,.04],[-1.84,.88,.8,.2,.5,.06],[-.5,.9,.78,.18,.86,.12],[1.3,.92,.8,.18,.96,.12],[1.86,.88,.8,.26,.94,.08],[1.93,.84,.78,.36,.88,.05]]),e,0,0,0),Lr(t,.8,-1.16,1.14,.37),si(t,"zip",e,[-.72,.1,.62,1.3],1.22);for(let n=0;n<5;n++)t.box(1,.05,.1,Fe,0,1.17-n*.045,.86+n*.16,.01,{rx:.2});t.box(1.86,.06,.42,e,0,1.36,1.72,.01,{rx:-.1}).box(1.7,.1,.16,Fe,0,.27,-1.92,.02).box(1.5,.2,.03,Fe,0,.72,1.926,.01).box(.4,.13,.04,"#f4f4ee",0,.5,1.93,.01);for(const n of[-1,1])t.box(.07,.42,.3,Fe,n*.62,1.15,1.72,.01).box(.05,.22,.46,e,n*.93,1.36,1.72,.01).box(.36,.16,.2,e,n*.55,.72,-1.42,.02).box(.3,.11,.05,"#fff3cf",n*.55,.73,-1.53,.01,{glow:!0}).box(.4,.13,.05,"#d92b22",n*.52,.74,1.93,.01).box(.03,.2,.42,Fe,n*.905,.66,.42,.005).cyl(.08,.08,.16,"#cfcdd2",n*.24,.32,1.95,{rx:Math.PI/2});Cn(t,Fe,.36,.14,0,2,.905)},duchess:(t,e)=>{const n="#e6b34a";Zn(t,e,{hub:"#f7f1e4",arches:!1}),si(t,"duchess",yr,[-.5,-.12,1.16,1.44],1.52),Cn(t,n,.84,.045,0,3.6),Cn(t,n,.45,.05,0,3.4),t.box(.72,.5,.2,n,0,.74,-1.95,.02).box(.6,.38,.03,Fe,0,.74,-2.05,.01);for(let i=0;i<5;i++)t.box(.035,.37,.04,n,-.24+i*.12,.74,-2.06,.005);t.box(.16,.16,1.2,e,0,.86,-1.3,.03,{rx:-.06}).box(.06,.18,.1,n,0,1.04,-1.88,.01),t.box(1.8,.14,.18,n,0,.366,-1.98,.03).box(1.8,.14,.18,n,0,.42,1.98,.03).box(1,.16,.5,e,0,1.02,1.62,.05);for(const i of[-1,1])t.box(.2,.12,3.3,e,i*.72,.95,.05,.03).cyl(.012,.012,.4,n,i*.7,1.1,-1.5).box(.02,.13,.2,"#f7f1e4",i*.7,1.24,-1.4,.004)}},qE=[t=>{Zn(t,"#ffffff"),Gx(t,"#ffffff",.12)},t=>{Zn(t,"#ffffff"),si(t,"hatch","#ffffff",[-.72,-.12,1.4,1.8],1.5)},t=>{Zn(t,"#ffffff"),si(t,"suv","#ffffff",[-.82,-.36,1.6,1.82],1.68);for(const e of[-.5,.5])t.box(.06,.07,1.8,Fe,e,1.74,.62,.01);t.cyl(.33,.33,.16,Fe,0,.98,1.98,{rx:Math.PI/2})},t=>{t.add(fi("van",[[-1.92,.82,.78,.32,.82,.06],[-1.84,.88,.82,.22,.98,.1],[-1.5,.89,.8,.2,1.12,.12],[-.95,.89,.74,.2,1.96,.7],[1.86,.89,.76,.22,2,.7],[1.92,.86,.74,.34,1.94,.7]]),"#ffffff",0,0,0),Lr(t,.8),t.box(1.4,.04,.86,Gt,0,1.56,-1.24,.01,{rx:-.99}).box(1.66,.14,.12,Fe,0,.36,-1.92,.02).box(1.66,.14,.12,Fe,0,.38,1.94,.02).box(.7,.12,.05,Fe,0,.66,-1.92,.01).box(.42,.13,.03,"#f4f4ee",0,.62,1.94,.01).box(.02,1.3,.03,Fe,0,1.15,1.93,.004);for(const e of[-1,1])t.box(.04,.42,.66,Gt,e*.855,1.42,-.52,.01).box(.02,1,.025,Fe,e*.89,.8,0,.004).box(.02,.1,3,Fe,e*.89,.42,0,.004).box(.34,.18,.06,"#fff3cf",e*.56,.66,-1.92,.01,{glow:!0}).box(.16,.36,.05,"#d92b22",e*.74,.92,1.92,.01).box(.14,.24,.1,Fe,e*1,1.28,-1,.02).box(.5,.4,.03,Gt,e*.36,1.5,1.93,.01)},t=>{t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04),t.add(fi("cab",[[-2.6,1,.96,.42,1.42,.06],[-2.22,1.03,.92,.4,2.4,.4],[-1.05,1.03,.92,.4,2.46,.4]]),"#ffffff",0,0,0),t.box(1.72,.05,.92,Gt,0,1.86,-2.4,.02,{rx:-1.24});for(const n of[-1,1])t.box(.03,.6,.72,Gt,n*1.03,1.85,-1.65,.014).box(.3,.17,.06,"#fff7dc",n*.7,.86,-2.6,.02,{glow:!0}).box(.1,.42,.18,"#1d1f22",n*1.2,1.85,-2.25,.03).box(.24,.16,.05,"#a81c18",n*.86,.72,2.6,.02);t.box(2.2,2.35,3.55,"#e8e6df",0,2.05,.82,.02);for(let n=0;n<7;n++)for(const i of[-1,1])t.box(.03,2.2,.04,"#c4c2ba",i*1.11,2.05,-.8+n*.53,.004);for(const n of[-1,1])t.box(.05,.36,3.5,"#ffffff",n*1.115,2.55,.82,.01).box(.05,2.3,.05,"#8d8f92",n*1.09,2.05,2.6,.01);t.box(.03,2.2,.03,"#55585c",0,2.05,2.61,.005).box(2.25,.05,3.6,"#d5d3cb",0,3.24,.82,.02).box(2.1,.12,.1,"#2b2d30",0,.5,2.6,.02);for(const n of[-.92,.92])for(const i of[-1.75,.95,1.8])t.cyl(.46,.46,.3,Fe,n,.46,i,{rz:Math.PI/2}).cyl(.25,.25,.32,"#b9bdc0",n,.46,i,{rz:Math.PI/2})}],cu=1.02,YE=t=>{const e="#c98a45",n="#8a5a2a";t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04).add(fi("opencab",[[-2.6,1,.96,.42,1.42,.06],[-2.22,1.03,.92,.4,2.4,.4],[-1.25,1.03,.92,.4,2.46,.4]]),"#ffffff",0,0,0),t.box(1.72,.05,.92,Gt,0,1.86,-2.4,.02,{rx:-1.24}).box(2.2,.2,3.7,"#a9744a",0,.9,.75,.02).box(2.188,.95,.12,"#ffffff",0,1.45,-1.048,.02).box(1.5,.5,.04,Gt,0,2.05,-1.2,.01);for(const i of[-1,1]){t.box(.03,.6,.72,Gt,i*1.03,1.85,-1.75,.014).box(.3,.17,.06,"#fff7dc",i*.7,.86,-2.6,.02,{glow:!0}).box(.1,.42,.18,"#1d1f22",i*1.2,1.85,-2.25,.03).box(.3,.2,.06,"#e0301f",i*.8,.68,2.6,.02).box(.09,.34,3.6,"#ffffff",i*1.07,1.16,.76,.02);for(const s of[-.9,.75,2.4])t.box(.1,.46,.12,"#2b2d30",i*1.09,1.12,s,.01)}t.box(1.3,1.16,.95,e,0,cu+.58,-.45,.04);for(const i of[.09,1.08])t.box(1.4,.15,1.05,n,0,cu+i,-.45,.02);for(const i of[-.92,.92])for(const s of[-1.75,.95,1.8])t.cyl(.46,.46,.3,Fe,i,.46,s,{rz:Math.PI/2}).cyl(.25,.25,.32,"#b9bdc0",i,.46,s,{rz:Math.PI/2})},dl=(t,e,n,i)=>t.cyl(i,i,.26,Fe,e,i,n,{rz:Math.PI/2}).cyl(i*.55,i*.55,.28,"#b9bdc0",e,i,n,{rz:Math.PI/2});function Pd(t,e,n,i,s){t.box(2.2,i-.35,5.15,e,0,.35+(i-.35)/2,0,.12).box(2.05,.1,4.9,n,0,i+.03,0,.04);const r=i>3.4?[1.75,3.35]:[1.95];for(const a of r){for(const o of[-1,1])for(let l=0;l<5;l++)t.box(.05,.78,.82,Gt,o*1.095,a,-1.95+l*.96,.01);t.box(1.9,.95,.05,Gt,0,a+.02,-2.575,.01).box(1.7,.72,.05,Gt,0,a+.05,2.575,.01)}if(s)for(const a of[-1,1])t.box(.03,.16,5,s,a*1.105,i>3.4?2.5:1.25,0,.005);for(const a of[-1,1])t.box(.34,.18,.06,"#fff7dc",a*.76,.75,-2.58,.02,{glow:!0}).box(.16,.36,.05,"#b3211b",a*.9,.9,2.58,.01).box(.08,.36,.16,Fe,a*1.2,2,-2.45,.02);t.box(2.2,.2,.1,Fe,0,.42,-2.56,.02).box(2.2,.2,.1,Fe,0,.42,2.56,.02);for(const a of[-.98,.98])for(const o of[-1.6,1.6])dl(t,a,o,.46)}const rf={doubledecker:t=>Pd(t,"#b3161b","#c9c6be",4.3,"#e6dcc6"),citybus:t=>Pd(t,"#e9ecec","#cfd4d6",2.95,"#2a7d6a"),bluebus:t=>Pd(t,"#2459a6","#dfe4e6",2.95,"#f0c22e"),lorry:t=>{t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04).box(2.1,1.95,1.35,"#d9791e",0,1.6,-1.9,.08).box(2.24,.5,1.1,"#1f7a55",0,2.75,-1.95,.08).box(1.8,.72,.05,Gt,0,1.95,-2.59,.02).box(1.7,.34,.05,"#f0c22e",0,2.76,-2.52,.01),t.box(2.2,1.25,3.6,"#a8432b",0,1.45,.78,.03).box(2.05,.6,3.4,"#a88f63",0,2.2,.78,.25);for(let e=0;e<5;e++)for(const n of[-1,1])t.box(.05,1.05,.52,["#f0c22e","#1d6a9c","#1f7a55"][e%3],n*1.11,1.45,-.7+e*.74,.01);t.box(2.1,.9,.05,"#f0c22e",0,1.45,2.59,.01).box(1.5,.4,.06,"#1d6a9c",0,1.45,2.6,.01);for(const e of[-1,1]){t.box(.3,.2,.06,"#fff7dc",e*.7,.95,-2.59,.02,{glow:!0}).box(.03,.55,.7,Gt,e*1.05,1.95,-1.9,.01).box(.24,.16,.05,"#a81c18",e*.86,.75,2.59,.02);for(const n of[-1.8,.9,1.75])dl(t,e*.93,n,.46)}},camper:t=>{t.box(2.1,.24,5.1,"#2b2d30",0,.55,0,.04).add(fi("camp",[[-2.58,.98,.94,.4,1.05,.06],[-1.95,1.02,.9,.38,2.1,.5],[-1.4,1.04,.95,.38,2.2,.4]]),"#ffffff",0,0,0).box(2.18,2.3,3.95,"#f1efe9",0,1.75,.6,.12).box(2.12,.62,1.1,"#f1efe9",0,2.55,-1.6,.12).box(1.7,.05,.95,Gt,0,1.62,-2.3,.02,{rx:-1.03});for(const e of[-1,1]){t.box(.04,.2,3.9,"#c98a3c",e*1.09,1.2,.6,.01).box(.04,.09,3.9,"#2f6f8f",e*1.09,1.42,.6,.01).box(.05,.6,1,Gt,e*1.09,2.05,.3,.01).box(.05,.5,.6,Gt,e*1.09,2.1,1.7,.01).box(.3,.18,.06,"#fff7dc",e*.68,.8,-2.57,.02,{glow:!0}).box(.16,.36,.05,"#b3211b",e*.88,.95,2.58,.01);for(const n of[-1.7,1.5])dl(t,e*.95,n,.42)}t.box(1.1,.8,.05,Gt,0,2.1,2.57,.01).box(1.2,.16,.7,"#d9d7d0",0,2.98,.9,.04)},micro:t=>t.at(0,0,0,0,.78,()=>{Zn(t,"#ffffff"),si(t,"micro","#ffffff",[-.95,-.35,1.25,1.74],1.62)}),kei:t=>t.at(0,0,0,0,.78,()=>{Zn(t,"#ffffff"),si(t,"kei","#ffffff",[-1.35,-.98,1.72,1.84],2.02)}),roadster:t=>t.at(0,0,0,0,.78,()=>{Zn(t,"#ffffff"),t.box(1.4,.1,1.5,"#6b4a34",0,.96,.45,.04).box(1.36,.36,.05,Gt,0,1.14,-.42,.01,{rx:-.5});for(const e of[-.36,.36])t.box(.56,.5,.18,"#8a6244",e,1.15,.72,.06)}),rickshaw:t=>{const e="#e8b820",n="#1f6a45";t.box(1.3,.5,2.2,n,0,.62,.3,.12).add(fi("rick",[[-1.46,.28,.22,.3,.8,.05],[-1,.6,.55,.3,1.1,.08],[-.7,.66,.62,.3,1.12,.06]]),n,0,0,0).box(1.34,.12,2.1,e,0,1.92,.25,.05).box(1.3,.6,.1,e,0,1.6,1.28,.03).box(1.05,.62,.04,Gt,0,1.48,-.84,.01,{rx:-.2}).box(1.1,.35,.5,"#2b2b2f",0,1,.8,.05);for(const i of[-1,1])t.box(.06,1,.06,e,i*.62,1.42,-.7,.01).box(.06,1,.06,e,i*.62,1.42,.35,.01).box(.12,.12,.05,"#d92b22",i*.5,.75,1.42,.01),dl(t,i*.6,.85,.27);dl(t,0,-1.1,.27),t.cyl(.11,.11,.06,"#fff3cf",0,.86,-1.48,{rx:Math.PI/2,glow:!0})},cab:t=>{Zn(t,"#15161a"),si(t,"cab","#15161a",[-.86,-.42,1.3,1.76],1.72),t.box(.5,.15,.16,"#f2a922",0,1.8,-.2,.03,{glow:!0}),Cn(t,Bu,.56,.05)},supercar:t=>{t.add(fi("sup",[[-1.92,.84,.8,.24,.5,.04],[-1,.89,.8,.18,.78,.12],[.2,.89,.8,.18,.86,.12],[1.6,.89,.8,.2,.94,.12],[1.92,.86,.8,.34,.9,.08]]),"#ffffff",0,0,0).add(fi("supG",[[-.95,.7,.66,.74,.8,.03],[-.05,.7,.52,.76,1.14,.3],[.75,.7,.52,.8,1.14,.3],[1.5,.66,.6,.84,.94,.04]]),Gt,0,0,0).box(1.6,.05,.3,Fe,0,1.12,1.78,.02).box(1.5,.12,.05,Fe,0,.5,1.93,.01),Lr(t,.8,-1.16,1.14,.38);for(const e of[-1,1])t.box(.42,.07,.05,"#f4f8ff",e*.55,.52,-1.86,.01,{glow:!0}).box(.5,.06,.05,"#ff3326",e*.52,.76,1.93,.01).box(.06,.2,.05,Fe,e*.6,1.02,1.78,.01)}},KE=["#f4f6fb","#ffd34d","#5b6b9a","#58b7f0","#ff6b5e","#8ad06a","#fff","#b48cf0","#ff9f4a","#7fd8d2","#4f86d9","#f49ac2"];function JE({big:t,small:e="micro",extra:n={},coats:i=KE,line:s="#f2efe6"}={},r=80){i=i.map(d=>{const p=new Be(d),x=p.getHSL({});return x.s<.14?x.l<.4?p.setHSL(.65,.22,.4):p:p.setHSL(x.h,Math.min(.92,x.s+.25),Mt.clamp(x.l+.08,.42,.72))});const a=[...qE,rf[e],YE];rf[t]&&(a[4]=rf[t]);for(const d in n)a[d]=rf[n[d]];const o=new In,l=a.map(d=>{const p=new Si;return p.car=p.row=!0,d(p),p.build().children.map(x=>{const m=new Pr(x.geometry,x.material,r);return m.castShadow=x.castShadow,m.receiveShadow=!0,m.frustumCulled=!1,m.count=0,x.material===lc.paint&&m.setColorAt(0,new Be("#fff")),o.add(m),m})}),c=new Pr(Yx,_p(),r*2),f=new Pr(rA,new mr({map:aA(),color:s,transparent:!0,depthWrite:!1}),r*2),u=new bn,h=new Be;for(const d of[c,f])d.frustumCulled=!1,d.count=0,o.add(d);return f.receiveShadow=!0,f.renderOrder=1,c.renderOrder=2,{group:o,dispose(){l.flat().forEach(d=>{d.geometry.dispose(),d.dispose()}),c.dispose(),f.dispose(),f.material.dispose()},set(d){const p=l.map(()=>0);let x=0,m=0;u.scale.set(1,1,1);for(const g of d){m<r*2&&g.type!=="clear"&&(u.position.set(g.x,.028,-g.s),u.rotation.set(0,0,0),u.scale.set(4.5,1,xp+.16),u.updateMatrix(),f.setMatrixAt(m++,u.matrix));const _=g.car;if(!(!_||p[_.kind]>=r)){u.rotation.set(0,-_.yaw,0),u.position.set(_.x,.045,-_.s),u.scale.set(_.w*3.3,1,_.l*2.65),u.updateMatrix(),c.setMatrixAt(x++,u.matrix),u.position.y=_.y||0,_.roll&&u.rotation.set(_.roll*.6,-_.yaw,_.roll),u.scale.set(1,1,1),u.updateMatrix(),h.set(i[_.paint%i.length]);for(const M of l[_.kind])M.setMatrixAt(p[_.kind],u.matrix),M.instanceColor&&M.setColorAt(p[_.kind],h);p[_.kind]++}}l.forEach((g,_)=>g.forEach(M=>{M.count=p[_],M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0)})),c.count=x,f.count=m,c.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0}}}let ZE;const _p=()=>ZE||(ZE=new Kt({transparent:!0,depthWrite:!1,map:Xn(128,128,t=>{t.filter="blur(9px)",t.fillStyle="rgba(10,10,14,.62)",t.beginPath(),t.roundRect(30,22,68,84,16),t.fill()})}));let Ld,Vx;function Fr(){if(!Ld){const t=new Si;t.car=!0;const e="#1c2f52";Zn(t,"#f2f3f3"),Gx(t,"#f2f3f3",.12);for(const n of[-1,1])t.box(.03,.21,2.5,e,n*.89,.72,.05,.01).box(.034,.07,2.5,"#e2b63a",n*.89,.56,.05,.01);t.box(1.2,.05,.75,e,0,.965,-1.2,.02).box(1.12,.07,.24,"#202327",0,1.56,.3,.03).box(1.3,.3,.07,"#202327",0,.6,-1.98,.03),Ld=t.build(),Vx=new Ou(.46,.16,.24,2,.05)}return $x(Ld.clone(),1.66,.3)}const Wx={on:!0};function $x(t,e,n){const i=(o,l)=>{const c=new en(Vx,new Kt({color:o})),f=ti(new Kt({color:o,map:ku().map,transparent:!0,blending:ya,depthWrite:!1,depthTest:!1,fog:!1,opacity:.7}),13,13,l*6,.09,n,!1);return c.position.set(l,e,n),f.renderOrder=4,t.add(c,f),[c,f]},s=i("#ff2a1f",-.3),r=i("#2f66ff",.3),a=ti(_p(),3,5,0,.045,0,!1);return a.renderOrder=2,t.add(a),t.userData.flash=o=>{for(const[l,c]of[[s,o],[r,!o]])l[0].material.color.setScalar(1).set(l===s?"#ff2a1f":"#2f66ff").multiplyScalar(c?1:.22),l[1].visible=c&&Wx.on},t.userData.dim=o=>{s[1].material.opacity=r[1].material.opacity=o},t.userData.flash(!0),t}const fu=Math.PI/2;let Dd;function Xx(){if(Fr(),!Dd){const e=new Si,n="#20407c",i="#f2f5fb",s="#23283a";e.car=!0;for(const r of[-1,1])for(const a of[-1.45,.3,1.5])e.cyl(.56,.56,.42,"#23252e",r*.92,.56,a,{rz:fu,m:"trim"}).cyl(.28,.28,.46,"#ffffff",r*.92,.56,a,{rz:fu,m:"chrome"});e.box(1.9,.4,4.6,s,0,.72,0,.06,{m:"trim"}).box(2.1,1.75,3,n,0,1.75,.75,.16).box(2.14,.34,3.04,i,0,1.62,.75,.05).box(2.02,1.25,1.45,i,0,1.45,-1.5,.2).box(1.8,.5,.1,"#27385c",0,1.7,-2.21,.04,{rx:-.1,m:"glass"});for(const r of[-1,1])e.box(.06,.46,.75,"#27385c",r*1,1.7,-1.55,.02,{m:"glass"}).box(.34,.2,.06,"#fff3cf",r*.66,.98,-2.26,.01,{glow:!0}).box(.2,.9,.2,"#ffc414",r*.7,.8,-2.5,.04);e.box(2.3,.34,.24,"#ffc414",0,.62,-2.66,.08).box(2.3,.2,.2,"#ffc414",0,1.12,-2.62,.06).box(1.24,.1,.34,s,0,2.13,-1.35,.03),Dd=e.build()}return $x(Dd.clone(),2.26,-1.35)}let Id,Nd;function qx(){if(Fr(),!Id){const s=new Si,r="#f4f7ff",a="#24519e",o="#2a2f45";s.car=!0,s.ball(1.25,r,0,0,0,{s:[.95,.95,1.35],m:"paint"}).ball(1.12,"#79d4ff",0,.12,-.62,{s:[.92,.86,1.1],m:"glass"}).box(2.42,.34,2.1,a,0,-.3,.3,.16),s.cyl(.2,.42,3.2,r,0,.25,2.9,{rx:fu,m:"paint"}).box(.16,1.5,.8,a,0,.85,4.35,.07).box(1.5,.12,.5,a,0,.3,4.1,.05).cyl(.2,.26,.6,o,0,1.35,.1,{m:"trim"});for(const l of[-1,1]){s.cyl(.09,.09,3,o,l*.95,-1.55,0,{rx:fu,m:"trim"});for(const c of[-.7,.8])s.cyl(.07,.07,.8,o,l*.82,-1.2,c,{rz:l*.3,m:"trim"})}Id=s.build(),Nd=new hs(7.6,.07,.42)}const t=Id.clone(),e=new mr({color:"#2a2f45"}),n=new In,i=new en(Nd,e);for(const s of[0,Math.PI/2]){const r=new en(Nd,e);r.rotation.y=s,r.castShadow=!0,n.add(r)}return n.position.set(0,1.72,.1),i.scale.set(.24,.8,.5),i.position.set(.2,.95,4.4),t.add(n,i),t.userData.spin=s=>{n.rotation.y=s,i.rotation.set(s*1.4,0,Math.PI/2)},t}function QE(){const t=new In,e=new Vs(.18,1.9,1,28,1,!0).translate(0,-.5,0),n=Xn(4,128,r=>{const a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"#ffffff"),a.addColorStop(1,"#444444"),r.fillStyle=a,r.fillRect(0,0,4,128)}),i=new en(e,new Kt({map:n,transparent:!0,opacity:.3,blending:ya,depthWrite:!1,side:Pi,fog:!1})),s=ti(new Kt({transparent:!0,depthWrite:!1,fog:!1,map:Xn(256,256,r=>{r.beginPath(),r.arc(128,128,118,0,7),r.fillStyle="#ffffff70",r.fill(),r.lineWidth=12,r.strokeStyle="#ffffff",r.stroke()})}),4.2,5.4,0,.1,0,!1);return i.renderOrder=6,s.renderOrder=3,t.add(i,s),t.userData={ray:i,spot:s},t}function jE([t,e,n]){const i=new In,s=[],r=Nn("flame",()=>{const o=new Ua(.5,12,10),l=o.attributes.position;for(let c=0;c<l.count;c++){const f=l.getZ(c);f>0&&l.setXYZ(c,l.getX(c)*(1-f*1.5),l.getY(c)*(1-f*1.5),f*4.4)}return o.computeVertexNormals(),o});for(const o of[-.5,.5])[[t,1,1],[e,.72,.8],[n,.42,.56]].forEach(([l,c,f],u)=>{const h=new en(r,new Kt({color:l,fog:!1,transparent:!0,depthWrite:!1,opacity:[.62,.85,1][u]}));h.position.set(o,.72+u*.05,1.95+u*.05),h.renderOrder=7+u,i.add(h),s.push({m:h,w:c,l:f,at:o*3+u*1.7})});const a=ti(new Kt({color:e,map:ku().map,transparent:!0,blending:ya,depthWrite:!1,fog:!1}),9,13,0,.08,.6,!1);return a.renderOrder=4,a.material.color.multiplyScalar(1.6),i.add(a),i.userData.burn=(o,l)=>{for(const c of s){const f=.86+.14*Math.sin(o*31+c.at*5)+.12*Math.sin(o*47+c.at);c.m.scale.set(c.w*l*1.25,c.w*l*1.2,c.l*l*f*1.6),c.m.rotation.y=.07*Math.sin(o*23+c.at)}a.material.opacity=l*.9},i.userData.burn(0,1),i}function eA(){const t=new Si;for(const i of[-1,1])t.cyl(.07,.07,3.1,"#ffffff",i*4.75,1.55,0,{glow:!0}).ball(.16,"#ffc414",i*4.75,3.15,0,{glow:!0}).box(1.5,.92,.07,"#ff3b6b",i*4.75+.8,2.58,0,.03,{glow:!0}).box(1.52,.2,.09,"#ffffff",i*4.75+.8,2.58,0,.02,{glow:!0});const e=t.build(),n=ti(new Kt({color:"#ff3b6b",transparent:!0,opacity:.85,depthWrite:!1}),8.4,.5,0,.05,0,!1);return n.renderOrder=1,e.add(n),e}const Ud=new Map;function Xl(t,e){const n=t+e;if(!Ud.has(n)){const i=new Si;i.car=!0,i.toy=[],i.at(0,0,0,0,1,()=>XE[t](i,e));const s=i.toy.map(([l,c,f,u,h])=>[l+.09,c,f,Math.max(.5,u),h===Bu?"#ffffff":h]);i.toy=null;const r=t==="clod"?0:.2;for(const l of Object.values(i.parts))for(const c of l)c.translate(0,r,0);for(const l of s)Lr(i,...l);i.box(1.1,.16,2.8,"#4a4f6a",0,.42,0,.03,{m:"trim"});const a=i.build(),o=ti(_p(),3,5,0,.045,0,!1);o.renderOrder=2,a.add(o),Ud.set(n,a)}return Ud.get(n).clone()}function Xn(t,e,n){const i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);const s=new ax(i);return s.colorSpace=ai,s.anisotropy=8,s}let tA,nA;const iA=()=>tA||(tA=new mr({map:Xn(128,128,t=>{t.fillStyle="#eceae4",t.fillRect(0,0,128,128),t.fillStyle="#2b62a8",t.fillRect(9,9,110,110),t.fillStyle="#eef2f4",t.font='900 104px "Overpass", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",64,70)})})),ku=()=>nA||(nA=new Kt({color:"#b4b9cc",transparent:!0,blending:ya,depthWrite:!1,fog:!1,map:Xn(128,128,t=>{const e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#a08560"),e.addColorStop(.4,"#4a3d2e"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,128,128)})})),Yx=new pr(1,1).rotateX(-Math.PI/2),ti=(t,e,n,i,s,r,a=!0)=>{const o=new en(Yx,t);return o.scale.set(e,1,n),o.position.set(i,s,r),o.receiveShadow=a,o},f0=t=>Nn(`rock${t}`,()=>{const e=new Ua(1,14,9),n=e.attributes.position;for(let i=0;i<n.count;i++){const s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=1+.17*Math.sin(s*3.1+t*2)*Math.cos(a*2.7+t)+.1*Math.sin(r*5+t*3+s*4)+.06*Math.cos(a*9+s*7);n.setXYZ(i,Math.round(s*o*9)/9*.35+s*o*.65,r*o*.78,Math.round(a*o*9)/9*.35+a*o*.65)}return e.computeVertexNormals(),e});let sA;const rA=(()=>{const e=[[0,0,1,.09],[0,.91,1,1],[0,.09,.09,.91],[.91,.09,1,.91]],n=[],i=[],s=[];for(const[a,o,l,c]of e)for(const[f,u]of[[a,o],[l,o],[l,c],[a,o],[l,c],[a,c]])n.push(f-.5,0,.5-u),i.push(0,1,0),s.push(f,u);const r=new tn;return r.setAttribute("position",new mt(n,3)),r.setAttribute("normal",new mt(i,3)),r.setAttribute("uv",new mt(s,2)),r})(),aA=()=>sA||(sA=oA((t,e,n)=>{t.strokeStyle="#ffffff",t.lineWidth=19,t.strokeRect(10,10,e-20,n-20)},13,.16));function oA(t,e,n){return Xn(512,896,r=>{const a=yi(e);t(r,512,896),r.globalCompositeOperation="destination-out";for(let o=0;o<900*n;o++){r.strokeStyle=`rgba(0,0,0,${.12+a()*.5})`,r.lineWidth=.6+a()*1.7;const l=a()*512,c=a()*896,f=14+a()*110;r.beginPath(),r.moveTo(l,c),r.lineTo(l+(a()-.5)*4,c+f),r.stroke()}for(let o=0;o<46*n;o++){const l=a()*512,c=a()*896,f=10+a()*46;for(let u=0;u<34;u++){const h=a()*6.3,d=a()*f;r.fillStyle=`rgba(0,0,0,${a()*.6})`,r.beginPath(),r.ellipse(l+Math.cos(h)*d*1.6,c+Math.sin(h)*d*.6,1+a()*5,.8+a()*2,0,0,7),r.fill()}}r.globalCompositeOperation="source-over"})}let af,Ng;function lA(){if(!af){const t=new Si,e="#d2601f",n="#e9e6dd",i=(r,a,o)=>{const c=(o-a)/7;for(const f of[.55,.98])for(let u=0;u<7;u++)t.box(c,.24,.07,u%2?n:"#b3271d",a+c*(u+.5),f,r,.01);for(const f of[a+.15,o-.15])t.box(.09,1.25,.09,"#6d7072",f,.62,r,.01).box(.3,.1,.8,"#33363a",f,.05,r,.02)};i(2.45,-1.15,1.15),i(-2.45,-1.15,1.15),t.box(1.7,.02,2.3,"#15110e",0,.035,.1,.004);for(let r=0;r<4;r++)t.box(.32,.08,1.9,["#9b8468","#8a7359","#a99275","#7f6a53"][r],.55+r%2*.12,.1+r*.085,-1.15,.01,{ry:1.45+r*.07});for(let r=0;r<9;r++)t.add(f0(r%5),["#a08d72","#8d7b62"][r%2],-.75+r%3*.2,.08+r%2*.1,1.35+Math.floor(r/3)*.2,{s:.24});for(const[r,a]of[[-1.05,1.5],[-1.05,-.2],[-1.05,-1.7],[1.05,1.1],[1.05,-.6]])t.box(.46,.05,.46,"#2b2b2c",r,.03,a,.02).cyl(.045,.19,.68,e,r,.38,a).cyl(.09,.125,.15,n,r,.44,a);af=t.build(),Ng=new mr({map:Xn(384,288,r=>{r.fillStyle="#1b1b1b",r.fillRect(0,0,384,288),r.fillStyle="#f0a81c",r.beginPath(),r.roundRect(9,9,366,270,14),r.fill(),r.fillStyle="#161616",r.textAlign="center",r.textBaseline="middle",r.font='900 98px "Overpass", Arial',r.fillText("WORK IN",192,96,330),r.fillText("PROGRESS",192,204,330)})});const s=new en(new hs(2.3,1.7,.06),Ng);s.position.set(0,1.7,2.3),s.rotation.x=-.6,s.castShadow=!0,af.add(s)}return af.clone()}let Od;function cA(){if(!Od){const t=new Si,e=new ac,n=Math.atan(.95/5.2),i=(r,a=0)=>.95*(2.6-r)/5.2+a;e.moveTo(0,0),e.lineTo(5.2,0),e.lineTo(5.2,.95),e.lineTo(0,0);const s=new Do(e,{depth:3.3,bevelEnabled:!1});s.translate(-2.6,0,-1.65),s.rotateY(Math.PI/2),t.add(s,"#ffb81f",0,.01,0);for(const r of[-1,1])for(let a=0;a<6;a++)t.box(.3,.05,.84,a%2?"#f7f4ea":"#e23b2e",r*1.52,i(2.1-a*.85,.035),2.1-a*.85,.01,{rx:n});for(let r=0;r<3;r++)for(const a of[-1,1])t.box(1.15,.05,.36,"#ffffff",a*.44,i(1.5-r*1.45,.045),1.5-r*1.45,.01,{rx:n,ry:-a*.62,glow:!0});Od=t.build()}return Od.clone()}let Fd;function fA(){if(!Fd){const t=new Si,e="#ff7a2f",n="#c94f12",i="#fff3d6",s="#2a2f45";t.box(2.5,2.2,4.4,e,0,1.15,0,.06);for(let r=-1.7;r<=1.71;r+=.68)t.box(2.62,1.7,.26,n,0,1.15,r,.03);for(const r of[.12,2.2])for(const a of[-1.22,1.22])t.box(.2,.2,4.5,s,a,r,0,.03);for(const r of[-1.2,1.2])for(const a of[-2.17,2.17])t.box(.22,2.25,.2,s,r,1.15,a,.03);t.box(1.5,.05,2.6,i,0,2.27,0,.02).box(.42,.06,1.9,e,0,2.29,0,.02),Fd=t.build()}return Fd.clone()}let Jo;const u0=1.4,uA=2.25;function dA(){if(!Jo){const t=new mr({color:"#2a2f45"}),e=new I(0,1,0);Jo=new In;for(const i of[-1.1,1.1])for(const s of[-2,2]){const r=new I(i,-u0,s),a=r.length(),o=new en(new Vs(.05,.05,a,5),t);o.position.copy(r).multiplyScalar(.5),o.quaternion.setFromUnitVectors(e,r.normalize().negate()),Jo.add(o)}const n=new en(new hs(.34,.34,.34),t);Jo.add(n)}return Jo.clone()}function hA(){const t=new In,e=ti(new Kt({color:"#ff2a3c",transparent:!0,depthWrite:!1,fog:!1,map:Xn(192,288,i=>{i.fillStyle="#ffffff55",i.beginPath(),i.roundRect(8,8,176,272,22),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=15,i.stroke(),i.lineCap="round",i.beginPath(),i.moveTo(56,92),i.lineTo(136,196),i.moveTo(136,92),i.lineTo(56,196),i.stroke()})}),3.6,6,0,.06,0,!1),n=ti(new Kt({color:"#0d0f1f",transparent:!0,depthWrite:!1,fog:!1,opacity:0}),2.6,4.5,0,.07,0,!1);return e.renderOrder=3,n.renderOrder=4,t.add(n,e),t.userData={frame:e,shade:n},t}function pA(){const t=new Si;return t.cyl(.17,.17,1.5,"#f4f7ff",0,0,0,{rx:Math.PI/2}).ball(.2,"#ff3b4a",0,0,-.8,{s:[.9,.9,1.5]}).box(.8,.06,.4,"#ff3b4a",0,0,.6,.02).box(.06,.8,.4,"#ff3b4a",0,0,.6,.02),t.build()}let Bd;function mA(){if(!Bd){const t=new Si,e="#c98a45",n="#8a5a2a";t.box(1.35,1.2,1.35,e,0,.62,0,.04);for(const i of[.1,1.14])for(const s of[-.66,.66])t.box(1.46,.17,.12,n,0,i,s,.02).box(.12,.17,1.46,n,s,i,0,.02);for(const i of[-.7,.7])t.box(.14,1.36,.06,n,0,.62,i,.01,{rz:.72}).box(.06,1.36,.14,n,i,.62,0,.01,{rx:.72});Bd=t.build()}return Bd.clone()}function gA(){const t=document.createElement("canvas");t.width=64,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);for(let r=0;r<=12;r++)n.addColorStop(r/12,`rgba(255,255,255,${(.42+.26*Math.cos(r/6*Math.PI)).toFixed(3)})`);e.fillStyle=n,e.fillRect(0,0,64,128),e.fillStyle="#ffffff",e.fillRect(0,0,5,128),e.fillRect(59,0,5,128);const i=new ax(t);i.wrapT=Bl,i.colorSpace=ai;const s=ti(new Kt({color:"#3dff7c",map:i,transparent:!0,depthWrite:!1,fog:!1,opacity:0}),3.3,1,0,.05,0,!1);return s.renderOrder=2,s}let xA;const Kx=()=>xA||(xA=new Kt({transparent:!0,depthWrite:!1,fog:!1,map:Xn(192,288,t=>{t.fillStyle="#12b8ff66",t.beginPath(),t.roundRect(4,4,184,280,26),t.fill(),t.lineJoin="round";for(let e=0;e<3;e++){const n=92+e*82;t.beginPath(),t.moveTo(30,n),t.lineTo(96,n-62),t.lineTo(162,n),t.lineTo(162,n+26),t.lineTo(96,n-34),t.lineTo(30,n+26),t.closePath(),t.fillStyle="#eaffff",t.fill()}})}));function vA(){const t=new In,e=ti(Kx(),3.1,4.9,0,.05,0,!1);return e.renderOrder=3,t.add(e),t}function _A(t){const r=new up([[0,-.11000000000000001],[.47,-.11000000000000001],[.47,-.17],[.72,-.17],[.72,.17],[.47,.17],[.47,.11000000000000001],[0,.11000000000000001]].flatMap(([p,x],m,g)=>m&&m<g.length-1?[new he(p,x),new he(p,x)]:[new he(p,x)]),40).toNonIndexed().rotateX(Math.PI/2);r.computeVertexNormals();const a=r.attributes.position,o=new Float32Array(a.count*3),l=new Be;for(let p=0;p<a.count;p+=3){const x=Math.abs(r.attributes.normal.getZ(p))>.5,m=Math.max(...[0,1,2].map(g=>Math.hypot(a.getX(p+g),a.getY(p+g))));l.set(x?m>.47+.02?"#ffe04a":"#ffbe2b":"#e8961f");for(let g=0;g<3;g++)l.toArray(o,(p+g)*3)}r.setAttribute("color",new Ui(o,3));const c=new Vs(.72+.075,.72+.075,.17*2+.13,40).toNonIndexed().rotateX(Math.PI/2),f=new tn,u=a.count,h=c.attributes.position.count;for(const p of["position","normal","color"]){const x=new Float32Array((u+h)*3);x.set(r.attributes[p].array),c.attributes[p]&&x.set(c.attributes[p].array,u*3),f.setAttribute(p,new Ui(x,3))}f.addGroup(0,u,0),f.addGroup(u,h,1);const d=new Pr(f,[new mr({vertexColors:!0,emissive:"#ffc414",emissiveIntensity:.3,side:Pi}),new Kt({color:"#1f2340",side:Wn})],t);return d.castShadow=!0,d.frustumCulled=!1,d.count=0,d}const Dr=[{id:"miami",city:"Miami",country:"USA",flag:"us",looks:["day clear","sunset clear","night clear","day rain"]},{id:"tokyo",city:"Tokyo",country:"Japan",flag:"jp",looks:["night clear","night rain","day clear","sunset clear"]},{id:"paris",city:"Paris",country:"France",flag:"fr",looks:["sunset clear","day clear","night clear","day rain"]},{id:"alps",city:"Alpine Village",country:"Switzerland",flag:"ch",looks:["day snow","day clear","sunset clear","night snow"]},{id:"dubai",city:"Dubai",country:"UAE",flag:"ae",looks:["day clear","sunset clear","night clear","day haze"]},{id:"rome",city:"Rome",country:"Italy",flag:"it",looks:["sunset clear","day clear","night clear"]},{id:"london",city:"London",country:"UK",flag:"gb",looks:["day rain","day haze","night rain","sunset clear"]},{id:"sydney",city:"Sydney",country:"Australia",flag:"au",looks:["day clear","sunset clear","night clear"]},{id:"singapore",city:"Singapore",country:"Singapore",flag:"sg",looks:["night clear","day clear","day rain","sunset clear"]},{id:"mumbai",city:"Mumbai",country:"India",flag:"in",looks:["day haze","day rain","sunset clear","night clear"]},{id:"amsterdam",city:"Amsterdam",country:"Netherlands",flag:"nl",looks:["day clear","sunset clear","day rain","night clear"]},{id:"santorini",city:"Santorini",country:"Greece",flag:"gr",looks:["day clear","sunset clear","night clear"]},{id:"vancouver",city:"Vancouver",country:"Canada",flag:"ca",looks:["day haze","sunset clear","day rain","night snow"]},{id:"rio",city:"Rio de Janeiro",country:"Brazil",flag:"br",looks:["sunset clear","day clear","night clear","day rain"]},{id:"norway",city:"Fjord Village",country:"Norway",flag:"no",looks:["day clear","night clear","sunset clear","day snow"]}],is={targets:[50,75,100,125,150,175,200,225,250,275,300,325,350,375,400],endless:{gain:200,span:12,round:25},parks:{first:3,most:10.5,over:14},usualPay:{first:27,most:36},stay:{first:3,more:1,again:[5,10]},chase:{every:3,again:2},rest:6},Br=Dr.length,zu=2027,Mp=(t,e)=>(Math.imul(t^1540483477,2654435761)^Math.imul(e+2135587861,2246822507))>>>0,Jx=(t,e)=>1+Mp(t,e)%1e6;function Zx(t){const e=is.targets,n=is.endless;return t<=e.length?e[t-1]:Math.ceil((e.at(-1)+n.gain*Math.log(1+(t-e.length)/n.span))/n.round)*n.round}const MA=t=>is.parks.first+(is.parks.most-is.parks.first)*(1-Math.exp(-(t-1)/is.parks.over));function bA(t){const e=is.usualPay;return Zx(t)/(MA(t)*(e.first+(e.most-e.first)*UE(t)))}const kd=new Map;function yA(t,e){kd.has(t)||kd.set(t,{stops:[],last:Dr.map(()=>0),looks:Dr.map(()=>-1)});const n=kd.get(t);for(;n.stops.length<e;){const i=n.stops.length+1,s=yi(Mp(t,i*31+7));let r=i-1;if(i>Br){const c=n.last.map(u=>i-u>is.rest?(i-u)**2:0);let f=s()*c.reduce((u,h)=>u+h);r=c.findIndex(u=>(f-=u)<0),r<0&&(r=c.indexOf(Math.max(...c)))}const a=Dr[r].looks,o=n.looks[r],l=o<0?0:(o+1+Math.floor(s()*(a.length-1)))%a.length;n.last[r]=i,n.looks[r]=(l+d0(i)-1)%a.length,n.stops.push([r,l])}return n.stops[e-1]}const Zo=[];function bp(t){for(;Zo.length<t;){const e=Zo.length+1,n=Zo.at(-1),i=is.stay,[s,r]=i.again,a=e<=Br?i.first+(e-1)*i.more:s+Math.floor(yi(Mp(zu,e*97+3))()*(r-s+1));Zo.push({from:n?n.from+n.size:1,size:a,every:e<=Br?is.chase.every:is.chase.again,big:n?n.big+Qx(n):0})}return Zo[t-1]}const Qx=({size:t,every:e})=>Math.floor((t-2)/e)+1,d0=t=>bp(t).size,Rr=t=>bp(t).from;function jx(t){let e=16;for(;Rr(e)<=t;)e*=2;let n=1;for(;e-n>1;){const i=n+e>>1;Rr(i)<=t?n=i:e=i}return n}const SA=t=>/^(U|Neth)/.test(t)?`the ${t}`:t;Rr(Br+1)-1;function ev(t,e=zu){const n=jx(t),{from:i,size:s,every:r,big:a}=bp(n),o=t-i+1,l=s-o,[c,f]=yA(e,n),u=Dr[c],[h,d]=u.looks[(f+o-1)%u.looks.length].split(" ");return{level:t,stop:n,part:o,size:s,last:!l,lap:Math.ceil(n/Br),chase:l%r===0&&o>1?a+Qx({size:s,every:r})-l/r:0,place:u,time:h,weather:d,target:Zx(t),scale:bA(t),seed:Jx(e,t)}}const le=(t,e,n,i,s=.67,r={})=>({id:t,road:e,d:n,from:i,pace:s,...r}),of={convoy:!0},Ug={barrier:!0},oo=[le("stagger","a.bb",1,1),le("pair-stagger","aa.bb",1.2,1),le("stagger-pair","aab.a",1.4,1),le("three-step","a.b.aa",1.8,1),le("pairs","aa.bb.aa",1.6,1),le("pairs-and-one","aa.b.aab",2.1,1),le("wide-zigzag","a.b.a.bb",2.4,2),le("quick-step","ab",2.2,2),le("swap-row","ab.bb",2.6,2),le("tight-pairs","aabb",2.8,3),le("zigzag","aba",3.3,3),le("zigzag-hold","ab.aab",3.6,4),le("pairs-chain","aabbaa",3.9,5),le("zigzag-four","abab",4.4,6),le("late-double","aab.ab",4.1,5),le("row-zigzag","aababb",5,8),le("zigzag-five","ababa",5.6,11),le("syncopated","abaabab",6.2,15),le("zigzag-rows","aabbabab",6.8,20),le("zigzag-seven","abababa",7.6,28),le("zigzag-nine","ababababa",8.8,50),le("truck","A.b",1.7,2,.57),le("truck-then-cars","A.bb",2.1,2,.57),le("truck-tail","aA.b",2.5,3,.57),le("truck-swap","Aba",3.4,4,.59),le("car-truck-car","aBa",3.8,5,.59),le("convoy","AA.bb",3,4,.57),le("two-trucks","AB",3.6,6,.57),le("truck-zigzag","AbAb",5.2,11,.59),le("heavy-zigzag","ABA",5.8,15,.57),le("long-haul","aAbBaAb",7,26,.59),le("roadworks","x.bb",2.4,4),le("long-closure","xx.bbb",2.9,5),le("works-after-car","bx.b",3.5,6),le("works-swap","xbb",4,8),le("works-truck","xBb",4.2,9,.59),le("works-weave","xb.x",5,13),le("works-chicane","xy",5.7,17),le("works-gauntlet","abxbbb",6.5,24),le("double-chicane","xyx",7.7,38),le("lane-changer","c.a",3.2,7,.6),le("changer-then-cars","c.aa",3.6,8,.6),le("car-then-changer","ab...c",4.3,10,.6),le("two-changers","c.d",5,14,.6),le("changer-swap","cab",5.4,16,.6),le("changer-row","bb...ca",5.7,18,.6),le("changer-truck","cAb",6.1,22,.6),le("changer-zigzag","caba",6.9,30,.6),le("changer-chain","cd",7.2,36,.6),le("changer-works","cx",6.5,28,.6),le("fast-stagger","a.bb",2.7,6,.7),le("fast-swap","aba",4.6,10,.7),le("fast-row","aabba",5,13,.7),le("fast-weave","ababa",7.3,32,.7),le("slow-stagger","a.b.a",2.9,6,.49),le("slow-zigzag","abab",5.3,14,.49),le("slow-rush","ababab",7.4,34,.49),le("convoy-pass","aaa.b",2.3,3,.67,of),le("two-convoys","aaa.bbb",3.2,3,.67,of),le("convoy-weave","aabbaa",5.1,12,.68,of),le("convoy-gap","aaabaabb",7.1,30,.68,of),le("braker","e.b",2.6,5),le("car-then-braker","be.b",3.7,7),le("two-brakers","e.f",4.8,11),le("braker-weave","beb",5.6,17),le("braker-rush","babe",7,30),le("all-brakes","efe",8.3,48),le("boost","!a.bb",2.8,6),le("boost-weave","!aba",4.5,10),le("boost-rows","!aabbab",6.2,22),le("boost-brake","!abe",7.3,36),le("boost-rush","!ababab",8,44),le("ramp","r",3,5),le("swap-ramp","b.r",4,8),le("ramp-weave","rab",5.2,15),le("barrier-ramp","br",6,20,.67,Ug),le("double-ramp","r.s",5.6,17),le("ramp-swap-ramp","r.sb",6.4,24,.67,Ug),le("stunt-run","rs.b",7.4,36),le("triple-ramp","r.s.r",8.4,50),le("merger","m.b",3.2,9),le("car-then-merger","bm",4.2,11),le("merger-weave","mba",5.3,18),le("two-mergers","m.n",6,24),le("merger-rush","mbab",7.2,34),le("hidden-works","h",3.6,10),le("hidden-then-car","h.a",4.6,13),le("car-then-hidden","bh",5.4,19),le("hidden-weave","hab",6.5,28,.5),le("hidden-then-merger","h.n",7.6,42),le("cargo","u.b",3.9,11),le("cargo-weave","u.ba",5,16,.46),le("car-then-cargo","bu.b",5.8,23),le("cargo-chain","bb.u.b",7.3,38),le("brake-then-ramp","e.s",6,27),le("merge-then-ramp","m.s",6.8,33),le("ramp-then-works","rb.x",6.9,35),le("cargo-then-changer","u.c",7.5,40,.46),le("merge-and-brake","mbe",7.7,45),le("ramp-then-boost","r!aba",8.2,52),le("hidden-and-brake","f.h",8.4,56),le("cargo-and-merge","u.n",8.1,54),le("everything","mbu.be",9.2,75),le("rush-hour","abAbaBab",7.8,36,.61),le("gridlock","aAbBabAb",8.3,45,.61),le("works-rush","abababx",8.5,50),le("grand-tour","ab...cabab",8.7,60,.6),le("no-rest","ababAbabab",9.3,80,.61),le("storm","aBabAbabx",9.8,110,.61)],Rs={trucks:{from:2,has:/[ABut]/},convoys:{from:3,has:null},roadworks:{from:4,has:/[xyhi]/},boosts:{from:7,has:/!/},brakers:{from:6,has:/[ef]/},changers:{from:8,has:/[cd]/},ramps:{from:5,has:/[rs]/},mergers:{from:9,has:/[mn]/},hidden:{from:10,has:/[hi]/},cargo:{from:11,has:/[ut]/}},hl=t=>Object.keys(Rs).filter(e=>{var n;return(n=Rs[e].has)==null?void 0:n.test(t.road)});for(const t of oo)t.from=Math.max(t.from,t.convoy?Rs.convoys.from:0,...hl(t).map(e=>Rs[e].from));const vt={fever:{close:.08,coins:1.6,dodge:.2,secs:5,times:2,smash:2},ram:{from:4,more:16,every:8,most:6,start:.3,apart:4.5,lead:.28,slack:.26,closing:12,wide:1.3,hits:2,look:1.9,commit:.9,nice:1.2,perfect:.45},light:{from:.1,wide:1.6,react:.36,speed:8,fill:[1.7,1.3],boxed:.35,cap:.65,room:.8,over:30,drain:1.9,alarm:.6,bored:.3,rest:2.4,come:.9,soft:{15:1,27:.5,39:.2},ease:{fill:1.4,react:.3,speed:-2.5,drain:-.7,rest:1.4}},drop:{from:.14,every:[4.6,3.2],over:30,lock:1.15,react:.42,gap:1.3,land:.74,l:2.2,wide:1.8,nice:.75,perfect:.36,pay:3},crowd:[0,.34,.68],stars:{coins:.85,close:[.16,.36],smash:[2,5],over:60,plain:3,pay:25}},Og=["searchlight","truck","airdrop","roadblock"],tv=3;function nv(t){const e=hu(t).finale;if(e)return e;const n=t>tv&&ev(t).chase;return n?Og[(n-1)%Og.length]:null}const wA=(t,e)=>hu(t).rams||vt.light.soft[t]===1?hu(t).rams||0:Math.max(e==="truck"?3:0,t<vt.ram.from?0:Math.min(vt.ram.most,1+Math.max(0,1+Math.floor((t-vt.ram.more)/vt.ram.every)))+(e==="truck"?2:0));function EA(t,e,n,i,s){const r=wA(t,s),a=e.v,o=vt.ram,l=n.filter(d=>d.type==="ramp"),c=[];if(!r)return[];let f=0;for(const d of i){const p=f;if(f=1-f,d<e.goal*o.start||d>e.goal-2.5*a)continue;let x=null;for(const b of n)b.type!=="boost"&&b.type!=="ramp"&&!b.over&&(b.to??b.lane)===p&&b.m>d&&(!x||b.m-rs(b)<x.m-rs(x))&&(x=b);if(!x||!x.r||x.cs!==void 0||x.r0!==void 0||x.type!=="car"&&x.type!=="big")continue;const m=x.m-rs(x);if(m-d>1.6*a||l.some(b=>m>b.m-2.5*a&&m<b.m+b.l+b.fly+2*a))continue;let g=-1e9;for(const b of n)b.type!=="boost"&&b!==x&&(b.lane!==p||b.to===1-p||b.kerb)&&b.m<m+.2*a&&(g=Math.max(g,b.m+rs(b)));const _=(m-g)/a,M=Math.max(0,Math.min(o.lead,_-o.slack-kr*.5));_<.2||c.push({lane:p,at:m-M*a,end:m,hit:x.id,slack:M*2})}const u=yi(t*3511+5),h=[];c.forEach(d=>{d.luck=d.slack+u()*.35+d.end/e.goal*.3});for(const d of c.sort((p,x)=>x.luck-p.luck)){if(h.length>=r)break;h.every(p=>Math.abs(p.end-d.end)>o.apart*a)&&h.push({lane:d.lane,at:d.at,end:d.end,hit:d.hit})}return h.sort((d,p)=>d.end-p.end)}const ql=t=>({type:"ram",lane:t.lane,r:0,l:1,w:.45,m:(t.at+t.end)/2,from:t.at,to:t.end});function iv(t,e,n){const i=Math.max(0,t.end-e)/n,s=Math.max(.1,(t.end-t.at)/n);return i<s?-.2-3.4*i/s:-3.6-(i-s)*vt.ram.closing}const uu=(t,[e,n],i)=>e+(n-e)*(1-Math.exp(-(t-1)/i)),sv=t=>{const e=vt.light,n=e.soft[t]||0,i=s=>e[s]+n*e.ease[s];return{x:0,lane:0,wait:0,ahead:14,rest:1e9,meter:0,peak:0,lit:!1,alarm:!1,fill:uu(t,e.fill,e.over)+n*e.ease.fill,react:i("react"),speed:i("speed"),drain:i("drain"),away:i("rest")}};function rv(t){if(t.air)return!0;if(t.hot)return!1;const e=t.cfg.v,n=Xt(1-t.lane);for(const i of t.list)if(!(i.hit||i.over||i.type==="boost"||Math.abs(i.m-t.D)>5*e)){if(i.type==="ramp"){if(t.D>i.m-i.l-1.2*e&&t.D<i.m+i.l+i.fly)return!0;continue}for(let s=0;s<=vt.light.room;s+=.11){const r=t.D+s*e;if(Math.abs(Oi(i,r)-r)<i.l+ei.l+.4&&Math.abs(zs(i,r)-n)<i.w+ei.w)return!0}}return t.rams.some(i=>!i.done&&i.lane!==t.lane&&t.D>i.at-1.2*e)}function AA(t,e){if(t.hot)return!0;const n=t.cfg.v,i=t.D+(kr+.05)*n,s=Math.min(t.cfg.goal,t.D+3.4*n);if(s-i<n)return!0;if(e.asked!==void 0&&t.D-e.asked<.08*n&&e.askedLane===t.lane)return e.open;e.asked=t.D,e.askedLane=t.lane;const r=t.list.filter(a=>!a.hit&&a.m>t.D-60&&a.m<t.D+5.5*n);return e.open=!!Mi([...r,...t.rams.filter(a=>!a.done).map(ql)],i,s,n,{lanes:[t.lane===1,t.lane===0],pad:t.cfg.window*.25})}function TA(t,e,n){const i=vt.light;if(t.lit=!1,t.rest>1e6&&e.D>=(t.from??e.cfg.goal*i.from)&&(t.rest=.01),t.rest>0)return t.rest-=n,t.ahead=Math.min(14,t.ahead+30*n),t.x+=(Math.sin(e.D/17)*5-t.x)*Math.min(1,4*n),t.rest>0?null:(t.rest=0,t.lane=e.lane,t.wait=0,"found");t.ahead=Math.max(0,t.ahead-14/i.come*n),e.lane!==t.lane?(t.wait+=n,t.wait>=t.react&&(t.lane=e.lane,t.wait=0)):t.wait=Math.max(0,t.wait-n);const s=Xt(t.lane),r=t.speed*n;return t.x+=Math.max(-r,Math.min(r,s-t.x)),t.lit=t.ahead<1.5&&Math.abs(e.x-t.x)<i.wide,t.lit?!rv(e)&&(t.meter<i.cap||AA(e,t))?t.meter+=n/t.fill:t.meter<i.cap&&(t.meter=Math.min(i.cap,t.meter+n/t.fill*i.boxed)):t.meter=Math.max(0,t.meter-n/t.drain),t.peak=Math.max(t.peak,t.meter),t.meter>=1?"blast":!t.meter&&!t.lit&&t.peak>i.bored?(t.rest=t.away,t.peak=0,t.alarm=!1,"lost"):t.meter>i.alarm&&!t.alarm?(t.alarm=!0,"alarm"):(t.meter<i.alarm*.7&&(t.alarm=!1),null)}const zd=t=>uu(t,vt.drop.every,vt.drop.over),yp=(t,e=t.lane)=>({type:"ram",lane:e,r:0,l:1,w:.45,wide:vt.drop.wide+.15,m:t.m,from:t.m-1.5,to:t.m+vt.drop.l+3.6});function RA(t,e,n){const i=vt.drop,s=Xt(n);for(const r of e)if(!(r.type==="boost"||Math.abs(r.m-t.m)>90)){for(let a=t.m;a<=t.m+10;a+=2)if(!(a<r.drop)&&Math.abs(Oi(r,a)-t.m)<r.l+i.l&&Math.abs(zs(r,a)-s)<r.w+1.25)return!1}return!0}function CA(t,e,n,i,s){const r=Math.min(i,t.m+2.5*n);return[0,1].every(a=>{const o=[a===0,a===1];return!Mi(e,t.lock,r,n,{lanes:o})||RA(t,e,a)&&Mi([...e,yp(t,a)],t.lock+vt.drop.react*n,r,n,{lanes:o,pad:s})})}const Fg=(t,e)=>t.filter(n=>n<e).length%2;function PA(t){if(t.air||t.p>0&&t.p<1||t.list.some(i=>i.type==="ramp"&&t.D>i.m-i.l&&t.D<i.m+i.l+i.fly))return!1;const e=t.cfg.v,n=t.list.filter(i=>!i.hit&&i.m>t.D-60&&i.m<t.D+5*e);return!!Mi([...n,...t.rams.filter(i=>!i.done).map(ql),...t.drops.filter(i=>!i.done&&i.lane!==null).map(i=>yp(i))],t.D,Math.min(t.cfg.goal,t.D+2.8*e),e,{lanes:[t.lane===0,t.lane===1],pad:t.cfg.window*.3})}const Bg=["coins","close","smash"],LA={coins:"got",close:"close",smash:"smashed"},DA=t=>t<=vt.stars.plain?"coins":Bg[t%Bg.length];function h0(t){const e=vt.stars,{level:n,goal:i,v:s}=t.cfg,r=Number.isFinite(i)?DA(n):"coins";return{kind:r,need:r==="coins"?Math.ceil(t.coins.length*e.coins):r==="close"?Math.max(4,Math.round(i/s*uu(n,e.close,e.over))):Math.round(uu(n,e.smash,e.over))}}const Sp=(t,e)=>t[LA[e]],IA=t=>t.over==="won"?1+(Sp(t,h0(t).kind)>=h0(t).need?2:0)+(t.bumps?0:4):0,av=t=>[1,2,4].filter(e=>t&e).length,du=4,ss=2.1,kr=.15,ei={l:1.7,w:.85},Qi={car:{l:1.9,w:.88},small:{l:1.5,w:.74},big:{l:2.6,w:1.12},works:{l:2.55,w:1.15},police:{l:1.35,w:1.6},cargo:{l:.8,w:.85},ramp:{l:2.6,w:1.2}},Ta={secs:.98,lip:.95,high:2.3,gap:13},Ii={ahead:28.5,bed:[1.85,.42],quick:.7,slow:.45,fall:.42,slide:.52,next:.24,twice:.45,from:14},wp=t=>Ii.quick*t*(Ii.fall+Ii.slide/2),NA=t=>Ii.next*Ii.quick*t+Ii.bed[0]-Ii.bed[1],To=1.2,UA=39,ov={times:1,first:1.15,gentle:3,by:9},lv={ease:[.85,.68,.58,.52],lift:[-.5,.5,1.1,1],lead:[0,1],rest:[.2,-.3,-.1,-.1]},Ep=(t,e)=>lv[t][e-1]??vn.early[t][e-1]??0,OA={1:{smash:[.44,.6]},2:{ramp:.34},3:{last:!0,rams:1},4:{boost:.36},5:{finale:"truck"},7:{finale:"roadblock"}},p0={rows:6,first:30,apart:21,clear:225,hold:200},hu=t=>OA[t]||{},vn={early:{ease:[1,.88,.75,.54,.45,.38,.31,.24,.16,.08],speed:6.5,window:.6,rest:.5,bump:.75,lift:[0,.1,.2,.9,.78,.65,.52,.4,.26,.13],lead:[0,2]},intro:{15:{secs:28,speed:2.5,window:.22,rest:.75,aim:-2.4,quiet:.7}},launch:2.6,seconds:[[1,25],[5,30],[15,40],[30,45],[50,50],[100,57],[250,60],[500,66]],speed:{slow:30,fast:34.5,over:30},window:{wide:.4,tight:.29,over:40},rest:{long:.05,short:0,over:14},mix:{low:.04,high:.1,over:20},difficulty:{low:1.2,high:9.4,over:46},gap:{start:[11,9],most:26,caught:4.4,regain:[.5,.3],bump:[4.6,6],close:.9,over:60},coins:{level:60,perLevel:4,most:300,close:1},coin:2,trail:{row:[3,5],apart:4.6,rest:[2,3.2]},near:{ahead:.18,behind:.09,chain:2.4,most:4,kick:.06,fade:1.1,hair:.025},pace:{from:.92,to:[1.07,1.15],over:14,sprint:.05,last:150,share:.22,surge:1.6}},sa=(t,e)=>1-Math.exp(-(t-1)/e),oi=(t,e,n)=>t+(e-t)*n;function FA(t,e){const n=t.findIndex(([o])=>o>=e);if(n===0)return t[0][1];if(n<0)return t.at(-1)[1];const[i,s]=t[n-1],[r,a]=t[n];return oi(s,a,(e-i)/(r-i))}const cv=t=>vn.early.ease[t-1]||0,fv=t=>Ep("ease",t),BA=t=>Ep("lift",t);function kA(t){const e=vn,{times:n,first:i,gentle:s,by:r}=ov,a=o=>{var l;return oi(e.speed.slow,e.speed.fast,sa(o,e.speed.over))-cv(o)*e.early.speed-(((l=e.intro[o])==null?void 0:l.speed)||0)};return t<=s?a(t)*i:t>=r||i===n?a(t)*n:oi(a(s)*i,a(r)*n,(t-s)/(r-s))}function cc(t){const e=vn,n=fv(t),i=e.intro[t],s=kA(t),r=sa(t,e.gap.over);return{level:t,v:s,goal:Math.round(((i==null?void 0:i.secs)||FA(e.seconds,t))*s/25)*25,window:oi(e.window.wide,e.window.tight,sa(t,e.window.over))+n*e.early.window+((i==null?void 0:i.window)||0),rest:oi(e.rest.long,e.rest.short,sa(t,e.rest.over))+(lv.rest[t-1]??n)*e.early.rest+((i==null?void 0:i.rest)||0),mix:oi(e.mix.low,e.mix.high,sa(t,e.mix.over)),aim:oi(e.difficulty.low,e.difficulty.high,sa(t,e.difficulty.over))+BA(t)+((i==null?void 0:i.aim)||0),gap:oi(...e.gap.start,r),regain:oi(...e.gap.regain,r),bump:oi(...e.gap.bump,r)*(1-n*e.early.bump),coins:Math.min(e.coins.most,e.coins.level+e.coins.perLevel*(t-1))}}const zA=t=>({...ev(t,zu),...cc(t)}),HA=t=>t<=-3?t:t>=3?0:-((3-t)**2)/12,Oi=(t,e)=>t.m+t.r*(e-t.m)+(t.r0===void 0?0:(t.r0-t.r)*HA(e-t.db)),Hd={signal:3.4,start:2.1,end:1.25},GA=6.95,m0=t=>t*t*(3-2*t),Ro=t=>Math.max(0,Math.min(1,t)),Xt=t=>t?ss:-ss;function zs(t,e){if(t.cs===void 0)return Xt(t.lane);const n=t.kerb?Math.sign(Xt(t.lane))*GA:Xt(t.lane),i=Xt(t.to??t.lane),s=Math.sign(i-n)*(t.kerb?.3:.22)*m0(Ro((e-t.sg)/(t.cs-t.sg)));return oi(n+s,i,m0(Ro((e-t.cs)/(t.ce-t.cs))))}const Hu=t=>oi(-ss,ss,.7*t+.3*m0(t)),rs=t=>(t.l+ei.l)/(1-t.r),g0=t=>t.type==="ramp"||t.type==="boost",VA=t=>t.filter(e=>e.type==="boost").map(e=>[e.m,e.m+e.len]),lf=.5;function Mi(t,e,n,i,{lanes:s=[!0,!0],pad:r=0}={}){const a=VA(t),o=M=>a.some(([b,A])=>M>=b-2&&M<A)?i*To:i,l=Math.ceil(kr*i*To/lf),c=Math.ceil((n-e)/lf),f=[new Int32Array(c+l+2).fill(-2),new Int32Array(c+l+2).fill(-2)],u=t.filter(M=>M.type!=="boost"&&!M.over&&!M.pack&&M.m+rs(M)+50>e&&M.m-rs(M)-20<n),h=M=>e+M*lf,d=Array.from({length:c+l+1},()=>[]);s.forEach((M,b)=>{M&&(f[b][0]=-1)});for(const M of u)for(let b=0;b<d.length;b++){const A=h(b),S=o(A);M.type==="ramp"?A>M.m-M.l-2-r*S&&A<M.m+M.l+M.fly&&d[b].push([1.75,Xt(1-M.lane)]):M.type==="ram"?A>M.from-r*S&&A<M.to&&d[b].push([M.wide??vt.ram.wide,Xt(M.lane)]):Math.abs(Oi(M,A)-A)<M.l+ei.l+r*S*(1-M.r)&&d[b].push([M.w+ei.w,zs(M,A)])}const p=(M,b)=>{for(const[A,S]of d[M])if(Math.abs(S-b)<A)return!0;return!1};for(let M=0;M<c;M++)for(const b of[0,1]){if(f[b][M]===-2)continue;if(p(M,Xt(b))){f[b][M]=-2;continue}f[b][M+1]=-1;const A=Math.max(1,Math.ceil(kr*o(h(M))/lf));let S=!0;for(let v=0;v<=A&&S;v++)S=!p(M+v,Hu(b?1-v/A:v/A));S&&f[1-b][M+A]===-2&&(f[1-b][M+A]=M)}const x=[0,1].map(M=>f[M][c]!==-2&&!p(c,Xt(M)));if(!x[0]&&!x[1])return null;const m=[];let g=x[0]?0:1,_=c;for(;_>0;)f[g][_]>=0?(_=f[g][_],g=1-g,m.unshift(h(_))):_--;return{lanes:x,taps:m,start:g}}function Ap(t){const e=t.filter(i=>i.type!=="boost"),n=(i,s)=>{if(s<i.drop)return!1;const r=Oi(i,s)-s;return r<58&&r>-20};for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){const r=e[i],a=e[s];if(!(!r.r&&!a.r)){for(let o=Math.min(r.m,a.m)-180;o<Math.max(r.m,a.m)+40;o+=2)if(n(r,o)&&n(a,o)&&Math.abs(Oi(r,o)-Oi(a,o))<r.l+a.l+.8&&Math.abs(zs(r,o)-zs(a,o))<r.w+a.w+.1)return!1}}return!0}const WA=(t,e)=>(Math.min(UA*ov.times,t.off===void 0?1e9:t.m-t.off)-t.l-ei.l)/(e*(1-t.r))-kr,$A={a:"car",b:"car",c:"car",d:"car",e:"car",f:"car",m:"car",n:"car",A:"big",B:"big",u:"big",t:"big",x:"works",y:"works",h:"works",i:"works",r:"ramp",s:"ramp"},uv=/[aAxcehrmu]/,XA=t=>uv.test(t.road.replace(/[^a-z]/gi,"")[0]);function qA(t,e,n,i,s,r=0,a=[-1e9,-1e9]){a=[...a];const o=.8+s()*.2,l=e.level%2,c=e.mix*(.6+.4*s()),f=t.convoy?[Math.floor(s()*4),Math.floor(s()*12)]:null,u=[];let h=n+r,d=null,p=0,x=e.v,m=null;for(const g of t.road){if(g==="."){p+=.15;continue}if(g==="!"){m={type:"boost",lane:-1,kind:-1,r:0,l:2.4,w:1.5,paint:0,m:(d?d.end:h)+.2*x,len:0},u.push(m),x=e.v*To,d?d.end+=.35*x:h+=.35*x;continue}const _=$A[g],M=uv.test(g)===i?1:0,b=1-M,A=g==="c"||g==="d",S=A?b:M,v=d&&S===d.ends;let y=d?d.end+((v?.02:e.window)+p*e.window)*x:h;p=0,(m==null?void 0:m.lane)===-1&&(m.lane=1-S);const P=(F,k)=>{const B={type:F,lane:M,kind:-1,r:0,...Qi[F],paint:0,...k};return u.push(B),B};if(_==="ramp"){y+=.75*x;const F=y+2.6,k=Ta.secs*e.v,B=F+2.6+Ta.gap,z=t.barrier?"works":"police";P("ramp",{m:F,fly:k}),P(z,{m:B,over:!0,wall:!0}),P(z,{lane:b,m:B,wall:!0}),a[0]=a[1]=B,d={ends:b,end:F+2.6+k+.35*x};continue}if(g==="h"||g==="i"){const F=y+Qi.works.l+ei.l,k=.5,B={type:"car",lane:M,to:b,kind:Math.floor(s()*3),r:k,...Qi.car,paint:Math.floor(s()*12)};B.m=F+Qi.works.l+ei.l+e.window*x+rs(B);const z=(B.m-F)*(1-k)/k;B.ce=F-z-7/k,B.cs=B.ce-.5*x,B.sg=B.cs-.9*x,P("works",{m:F}),u.push(B),a[M]=F,d={ends:b,end:B.m+rs(B)};continue}if(g==="u"||g==="t"){const F=Ii,k=y+Qi.cargo.l+ei.l,B=k-(F.ahead-F.bed[0]+wp(x)),z=e.level>=F.from&&s()<F.twice?2:1,K={type:"big",lane:M,kind:6,r:F.slow,r0:F.quick,...Qi.big,paint:Math.floor(s()*12)};K.db=B+((z-1)*F.next+F.fall+F.slide)*x,K.m=B+(F.ahead+(K.r0-K.r)*(K.db-B))/(1-K.r);for(let W=0;W<z;W++){const R=B+W*F.next*x;P("cargo",{m:k+W*NA(x),off:R,drop:R+(F.fall+F.slide)*x,nth:W,truck:z-W})}u.push(K),d={ends:M,end:K.m+rs(K)};continue}const T=_==="big"?4:_==="works"?-1:f?f[0]:s()<.14?5:Math.floor(s()*4),L=Qi[T===5?"small":_],D={type:_,lane:M,kind:T,r:_==="works"?0:t.pace+(M===l?c:-c)/2+(s()-.5)*.012,l:L.l,w:L.w,paint:f?f[1]:Math.floor(s()*12)};if(A&&(D.to=b),(g==="e"||g==="f")&&(D.r=.38,D.r0=.72),(g==="m"||g==="n")&&(D.r=.5,D.r0=0,D.kerb=!0),D.r&&!A&&!D.kerb){const F=y+(D.l+ei.l)/.6-a[M];D.r=Math.min(D.r,Math.max(.28,(F-7)/(F+60)*o))}const O=rs(D);D.m=y+O,_==="works"&&(a[M]=D.m),A&&(D.sg=D.m-Hd.signal*x,D.cs=D.m-Hd.start*x,D.ce=D.m-Hd.end*x),D.kerb?(D.sg=D.m-3.4*x,D.cs=D.db=D.m-2.15*x,D.ce=D.m-1.2*x):D.r0&&(D.db=D.m-1.5*x),d={ends:S,end:D.m+O},u.push(D)}return m&&(m.len=Math.min(3.2*x,d.end-m.m)),u.stop=d.end,u.held=d.ends,u}const cf=new Map(oo.map(t=>[t.id,t])),Za=new Map;function YA(t,e,[n,i],s){const r=p0,a=Qi.car;for(let o=e.goal*n;o<e.goal*i;o+=4){const l=t.filter(u=>u.m<o-14||u.m>o+r.clear),c=[];for(let u=0;u<r.rows;u++)for(const h of[0,1])c.push({type:"car",lane:h,kind:Math.floor(s()*4),r:.67,l:a.l,w:a.w,paint:Math.floor(s()*12),m:o+r.first+u*r.apart+h*5,pack:!0});const f=[...l,...c].sort((u,h)=>u.m-h.m);if(!(!Ap(f)||!Mi(l,0,e.goal,e.v,{lanes:[!0,!1],pad:e.window*.36})))return t.splice(0,t.length,...f),o}throw new Error("no room for the pack")}function dv(t){var ke,ce;if(Za.has(t))return Za.get(t);const e=nv(t),n=oo.filter(oe=>oe.from<=t&&!oe.barrier&&/[rs]/.test(oe.road)).sort((oe,Re)=>oe.d-Re.d).slice(0,4),i=hu(t),s=cf.get("ramp"),r=i.boost?cf.get("boost"):s;i.last&&n.push(s);let a=(e==="roadblock"||!!i.last)&&n.length>0,o=i.ramp||i.boost||0;const l=cc(t),c=l.v,f=yi(1+(Math.imul(Jx(zu,t),7919)+du*104729)%1e9),u=l.window*.36,h=[],d=[],p=l.goal-c*.7,x=oo.filter(oe=>oe.from<=t),m=Object.keys(Rs).find(oe=>Rs[oe].from===t),g=Object.keys(Rs).filter(oe=>Rs[oe].from<=t&&Rs[oe].has),_=[g[t%g.length],g[Math.floor(f()*g.length)]];let M=c*(.6+Ep("lead",t)),b=[!0,!1],A=0,S=0,v=1,y=0,P=0;const T=[-1e9,-1e9],L=[],D=vt.drop;let O=l.goal*D.from-zd(t)*c,F=((ke=vn.intro[t])==null?void 0:ke.quiet)||0;for(;M<p;){F&&M>l.goal*vt.light.from&&(M+=F*c,F=0),e==="airdrop"&&M>O+(zd(t)-D.land)*c&&M>l.goal*D.from&&M<p-2.6*c&&(O=M+D.land*c,L.push({m:O,lock:O-D.lock*c}),M+=D.gap*c);const oe=M/l.goal,Re=l.aim+(oe<.25?-1.2:oe>.68?.9:0),we=d.slice(-Math.min(5,x.length-2));let Je=!1;for(let Ze=0;Ze<24&&!Je;Ze++){const se=d.slice(-2).flatMap(ae=>hl(cf.get(ae))),_e=x.map(ae=>{const Ut=hl(ae);return(we.includes(ae.id)?0:Math.exp(-(((ae.d-Re)/1.2)**2))+(Ut.length?.004:1e-4))*(m&&Ut.includes(m)?5:1)*(Ut.some(Xe=>_.includes(Xe))?2.6:1)*(Ut.some(Xe=>se.includes(Xe))?.25:1)*(Ut.includes("ramps")&&d.filter(Xe=>hl(cf.get(Xe)).includes("ramps")).length>=1+Math.floor(t/25)?0:1)});let xe=f()*_e.reduce((ae,Ut)=>ae+Ut),Ce=x[Math.max(0,_e.findIndex(ae=>(xe-=ae)<0))];m&&d.length===1&&Ze<6&&(Ce=x.filter(ae=>Rs[m].has?hl(ae).includes(m):ae.convoy).sort((ae,Ut)=>ae.d-Ut.d)[0]),Ze>14&&(Ce=oo[d.at(-1)===oo[0].id?1:0]);const Me=a&&M>l.goal-c*8&&Ze<12;Me&&(Ce=n[Ze%n.length]);const rt=o&&!Me&&M>l.goal*o&&Ze<12;rt&&(Ce=r);const We=t>60&&f()<Math.min(.6,(t-60)/400),gt=(l.window+(We?0:l.rest*(.7+f()*.6))+Math.max(0,Ze-14)*.15)*c,bt=f()<.88?1-v:v,ft=qA(Ze>4&&y&&!/[^abAB.xy]/.test(Ce.road)?{...Ce,pace:y}:Ce,l,M,XA(Ce)===(bt===1),f,gt,T),H=ft.stop;if(Ce.id===d.at(-1)&&!Me||a&&!Me&&M<=l.goal-c*8&&H>l.goal-c*5)continue;if(H>p){if(S++,S>12)break;continue}const nn=[...h.slice(-18),...ft];if(!Ap(nn)||ft.some(ae=>!g0(ae)&&!ae.over&&!ae.nth&&WA(ae,c*(ae.r?1:ft[0].type==="boost"?To:1))<.85))continue;const ct=Mi(nn,A,H+1,c,{lanes:b,pad:u});if(!ct)continue;const kt=ct.taps.length?ct.taps:[P];Ze<12&&!/[rsut]/.test(Ce.road)&&H-kt.at(-1)>(2.3+2*fv(t)**3)*c||(ft.forEach(ae=>{ae.pattern=Ce.id}),h.push(...ft),d.push(Ce.id),Me&&(a=!1),rt&&(o=0),M=H,A=H+1,b=ct.lanes,v=ft.held,ft.forEach(ae=>{(ae.type==="works"||ae.type==="police")&&(T[ae.lane]=ae.m)}),Je=!0,P=kt.at(-1),y=((ce=ft.findLast(ae=>ae.r))==null?void 0:ce.r)??y)}if(!Je){if(S>12)break;M+=12}}const k=i.smash?YA(h,l,i.smash,f):0;h.forEach((oe,Re)=>{oe.id=Re});const B=Mi(h,0,l.goal,c,{lanes:[!0,!1],pad:u*.9});if(!B)throw new Error(`level ${t} has no way through`);const z=[],K={lanes:[!0,!1],pad:u*.9},W=()=>z.map(oe=>yp(oe)),R=oe=>z.every(Re=>Fg(oe,Re.lock)===Re.lane&&!oe.some(we=>Math.abs(we-Re.lock)<1.5));let U=B.taps;const J=oe=>{const Re={m:oe,lock:oe-D.lock*c};if(!CA(Re,h,c,l.goal,u*.9))return!1;z.push({...Re,lane:Fg(U,Re.lock)});const we=Mi([...h,...W()],0,l.goal,c,K);return we&&R(we.taps)?(U=we.taps,!0):(z.pop(),!1)};for(const{m:oe}of L)[0,.1,-.1,.2,-.2,.3].some(Re=>J(oe+Re*c));if(e==="airdrop"){const oe=zd(t)*c*.85;for(let Re=l.goal*D.from;Re<l.goal-2.2*c;Re+=.18*c){const we=z.find(Je=>Math.abs(Je.m-Re)<oe);we?Re=Math.max(Re,we.m+oe-.18*c):J(Re)}z.sort((Re,we)=>Re.m-we.m)}const pe=[];for(const oe of EA(t,l,h,U,e)){if(z.some(we=>oe.end>we.m-3*c&&oe.at<we.m+1.8*c))continue;const Re=Mi([...h,...W(),...pe.map(ql),ql(oe)],0,l.goal,c,K);Re&&R(Re.taps)&&(pe.push(oe),U=Re.taps)}if(e==="roadblock"){let oe=0;for(const Re of h)Re.type==="car"&&Re.kind!==5&&Re.r&&!Re.r0&&Re.cs===void 0&&Re.m>l.goal*.4&&!pe.some(we=>we.hit===Re.id)&&oe++%2===0&&(Re.cop=!0)}const $=(i.ramp||i.last)&&h.find(oe=>oe.type==="ramp"),re=[...$?[[$.m-p0.hold,$.m+$.l+$.fly+6]]:[],...i.rams?pe.map(oe=>[oe.at-p0.hold,oe.end+6]):[]],ye={level:t,gen:du,treat:k,hold:re,list:h,used:d,way:U,finale:e,rams:pe,drops:z.map(({m:oe,lock:Re})=>({m:oe,lock:Re})),coins:KA(t,l,h,U)};return Za.size>4&&Za.delete(Za.keys().next().value),Za.set(t,ye),ye}const Tp=t=>Ta.lip*(1-t)+Ta.high*4*t*(1-t);function KA(t,e,n,i){const s=yi(t*6007+11),r=e.v,a=kr*r,o=[],l=n.filter(d=>d.type==="ramp"),c=d=>l.some(p=>d>p.m-34&&d<p.m+p.l+p.fly+8),f=d=>{let p=0,x=-ss;for(const m of i){if(m>d)break;const g=Ro((d-m)/a);x=Hu(p?1-g:g),p=1-p}return x},u=(d,p,x=0)=>o.push({m:d,x:p,y:x}),h=vn.trail;for(let d=45+s()*15;d<e.goal-30;){const p=i.filter(M=>M<=d).at(-1)??-99,x=Math.max(d,p+a+3),m=Math.min(e.goal-20,(i.find(M=>M>d)??1e9)-2),g=Math.min(h.row[0]+Math.floor(s()*(h.row[1]-h.row[0]+1)),1+Math.floor((m-x)/h.apart));if(g<h.row[0]){d=m+2.5;continue}let _=0;for(let M=0;M<g;M++)c(x+M*h.apart)||(u(x+M*h.apart,f(x+M*h.apart)),_++);d=x+g*h.apart+(_?r*(h.rest[0]+s()*(h.rest[1]-h.rest[0])):0)}for(const d of l){for(let p=0;p<3;p++)u(d.m-d.l-16+p*h.apart,Xt(d.lane));for(let p=1;p<5;p++)u(d.m+d.l+d.fly*p/5,Xt(d.lane),Tp(p/5))}return o.sort((d,p)=>d.m-p.m)}const hv=t=>({cfg:t,finale:null,beam:null,lit:!1,drops:[],rams:[],list:[],coins:[],sprint:0,sprinting:!1,surge:0,kick:0,closePay:0,fever:0,hot:0,hotTime:0,fevers:0,extra:0,smashed:0,dodged:0,gone:0,per:0,coinAt:0,got:0,y:0,air:null,boostTo:-1,rush:0,D:0,p:0,lane:0,x:-ss,side:0,slow:0,gap:t.gap,bumps:0,damage:0,close:0,chain:0,chainAt:-9,time:0,over:null});function JA(t){const e=cc(t),{list:n,coins:i,rams:s,drops:r,finale:a,treat:o,hold:l}=dv(t);return{...hv(e),finale:a,treat:o,hold:l,beam:a==="searchlight"?sv(t):null,drops:r.map(c=>({...c,lane:null,left:null,done:!1,hit:!1})),rams:s.map(c=>({...c,done:!1,struck:!1,aimed:!1,off:!1,left:null})),list:n.map(c=>({...c,was:!1,inWay:!1,hit:!1,near:!1,done:!1})),coins:i.map(c=>({...c,got:!1}))}}const ZA=t=>{t.over||(t.lane=1-t.lane)},pv=t=>t>=vn.launch?1:Math.sin(Math.max(0,t)/vn.launch*Math.PI/2)**1.25,QA=t=>t.goal-Math.min(vn.pace.last,t.goal*vn.pace.share);function mv(t){const e=vn.pace,n=t.pace,i=n?n.to:oi(...e.to,sa(t.cfg.level,e.over));return oi(e.from,i,Ro(t.D/(n?n.over:t.cfg.goal)))+e.sprint*t.sprint+vn.near.kick*t.kick}const gv=t=>Math.max(1,Math.min(vn.near.most,t)),xv=t=>t.cfg.v*mv(t)*pv(t.time)*(1-.3*t.slow)*(1+(To-1)*t.rush);function jA(t,e){var l,c;if(t.over)return null;(l=t.turn)==null||l.call(t,t);const{cfg:n}=t,i=vn.gap,s=t.x;t.time+=e,t.slow=Math.max(0,t.slow-e*1.4),t.kick=Math.max(0,t.kick-e/vn.near.fade);const r=mv(t);t.treat&&t.D>=t.treat&&(t.fever=1,t.treat=0);const a=t.D;t.rush=Ro(t.rush+(t.D<t.boostTo||t.hot>.6?5:-2)*e),t.D+=xv(t)*e,t.p=Ro(t.p+(t.lane?e:-e)/kr*r*Math.max(.12,pv(t.time))),t.x=Hu(t.p),t.side=(t.x-s)/e,t.gap=Math.min(i.most,t.gap+n.regain*e);let o=null;if(t.y=0,!t.sprinting&&t.D>=QA(n)&&(t.sprinting=!0,t.surge=1,o={type:"sprint"}),t.sprinting&&(t.sprint=Math.min(1,t.sprint+e/.7)),t.surge>0){t.surge-=e;const f=i.caught+n.bump+vn.pace.surge;t.gap>f&&(t.gap=Math.max(f,t.gap-26*e))}if(t.air){const f=(t.D-t.air.from)/(t.air.to-t.air.from);f>=1?(t.air=null,o={type:"land"}):t.y=Tp(Math.max(0,f))}for(const f of t.list)if(g0(f)&&!f.done&&Math.abs(f.m-t.D)<12&&Math.abs(Xt(f.lane)-t.x)<(f.type==="ramp"?1.4:1.8)){if(f.type==="boost"){a<f.m&&t.D>=f.m&&(f.done=!0,t.boostTo=f.m+f.len,o||(o={type:"boost",e:f}));continue}const u=f.m+f.l,h=f.m-f.l;t.D>=h&&t.D<u&&(t.y=Ta.lip*(t.D-h)/(u-h)),a<u&&t.D>=u&&(f.done=!0,t.air={from:u,to:u+f.fly},t.y=Ta.lip,o={type:"jump",e:f})}for(;t.coinAt<t.coins.length&&t.coins[t.coinAt].m<t.D-2;)t.coinAt++;for(let f=t.coinAt;f<t.coins.length&&t.coins[f].m<t.D+2;f++){const u=t.coins[f];!u.got&&Math.abs(u.x-t.x)<1.25&&Math.abs(u.y-t.y)<1.5&&(u.got=!0,t.got++,t.extra+=vn.coin*(t.hot?vt.fever.times:1)-1,t.hot||(t.fever+=vt.fever.coins*(1+.5*cv(n.level))/(t.per||t.coins.length)))}if(!t.air)for(const f of t.list){if(f.hit||g0(f)||t.D<f.drop||Math.abs(f.m-t.D)>40)continue;const u=Oi(f,t.D),h=zs(f,t.D),d=f.l+ei.l-Math.abs(u-t.D),p=f.w+ei.w-Math.abs(h-t.x);if(d>0&&p>0){if(t.hot){f.hit=!0,f.flung="smash",t.smashed++,t.extra+=vt.fever.smash,o||(o={type:"smash",e:f});continue}if(f.wall||!f.was&&p>.35)return t.over="crash",{type:"crash",e:f};if(f.hit=!0,t.lane=t.x>h?1:0,t.slow=1,t.bumps++,t.chain=0,t.gap-=n.bump,t.gap<=i.caught)return t.over="caught",{type:"caught",e:f};o={type:"bump",e:f}}const x=n.v*(1-f.r),m=vn.near;if(!f.near&&!f.hit&&(u>t.D?f.inWay&&p<=0&&-d<m.ahead*x:d<0&&!f.inWay&&p>0&&-d<m.behind*x)){f.near=!0,t.close++,t.chain=t.time-t.chainAt<m.chain?t.chain+1:1,t.chainAt=t.time,t.kick=Math.min(1,.4+.15*t.chain);const g=vn.coins.close*gv(t.chain),_=u>t.D&&-d<m.hair*x;t.closePay+=g,t.gap=Math.min(i.most,t.gap+i.close),t.hot||(t.fever+=vt.fever.close),o||(o={type:"close",e:f,chain:t.chain,pays:g,hair:_})}f.inWay=p>0,f.was=d>0}for(const f of t.rams){const u=vt.ram,h=t.lane===f.lane;if(f.done||t.D<f.at-u.look*n.v)continue;if(!f.aimed)if(h&&t.D<=f.at-u.commit*n.v)f.aimed=!0;else{t.D>f.at-u.commit*n.v&&(f.done=f.off=!0);continue}if(h?f.left=null:f.left??(f.left=t.D),t.D<f.at)continue;const d=t.list[f.hit-t.gone];if(!t.air&&Math.abs(t.x-Xt(f.lane))<vt.ram.wide){if(f.struck=!0,t.hot){f.done=!0,t.smashed++,t.extra+=vt.fever.smash,o||(o={type:"smash",ram:f});continue}if(t.bumps++,t.damage++,t.chain=0,t.slow=Math.max(t.slow,.7),t.gap-=n.bump,f.done=!0,t.damage>=vt.ram.hits)return t.over="wrecked",{type:"wrecked",ram:f};if(t.gap<=i.caught)return t.over="caught",{type:"caught",ram:f};o={type:"rammed",ram:f};continue}if(t.D>=f.end){f.done=!0,t.dodged++,d.hit||(d.hit=!0,d.flung="ram");const x=f.left===null?0:(f.end-f.left)/n.v,m=x<=u.perfect?2:x<=u.nice?1:0;t.hot||(t.fever+=vt.fever.dodge*[.25,.75,1.25][m]),t.gap=Math.min(i.most,t.gap+i.close*[0,2,3][m]),o||(o={type:"dodge",e:d,ram:f,grade:m})}}for(const f of t.drops){if(f.done||t.D<f.lock)continue;const u=vt.drop;if(f.lane===null&&(f.lane=t.lane,o||(o={type:"locked",drop:f})),t.lane===f.lane?f.left=null:f.left??(f.left=t.D),t.D<f.m)continue;if(!t.air&&Math.abs(t.x-Xt(f.lane))<u.wide){if(!t.hot)return t.over="crushed",{type:"crushed",drop:f};f.done=f.hit=!0,t.smashed++,t.extra+=vt.fever.smash,o||(o={type:"smash",drop:f});continue}if(t.D<f.m+u.l+ei.l)continue;f.done=!0,t.dodged++;const h=f.left===null?9:(f.m-f.left)/n.v,d=h<=u.perfect?2:h<=u.nice?1:0,p=d*u.pay;t.closePay+=p,t.hot||(t.fever+=vt.fever.dodge*[.4,.75,1.25][d]),t.gap=Math.min(i.most,t.gap+i.close*[1,2,3][d]),o||(o={type:"missed",drop:f,grade:d,pays:p})}if(t.beam){const f=TA(t.beam,t,(t.D-a)/n.v/(t.hot?1+(To-1)*t.rush:1));if(t.lit=t.beam.lit,f==="blast")return t.over="blasted",{type:"blasted"};f&&(o||(o={type:f}))}return t.D>=n.goal?(t.over="won",{type:"won"}):(t.hot?(t.hot=Math.max(.001,t.hot-e),t.hotTime+=e,t.hot<=.001&&!o&&Math.floor(t.time*12)!==Math.floor((t.time-e)*12)&&PA(t)&&(t.hot=t.fever=0,o={type:"cool"})):t.fever>=1&&!o&&!t.treat&&!((c=t.hold)!=null&&c.some(([f,u])=>t.D>f&&t.D<u))&&(t.hot=vt.fever.secs,t.fevers++,o={type:"fever"}),o)}const eT=(t,{first:e=!0,fresh:n=0}={})=>{const i=e?t.cfg.coins:0,s=t.closePay,r=n*vt.stars.pay,a=t.got+t.extra;return{level:i,close:s,stars:r,got:a,total:i+s+r+a}},vv={calm:3.4,keen:6.5,damp:.86,push:26,bank:{speed:.022,most:.32,quick:7},swing:{pull:15,damp:1.7,arm:.17,most:.42},lift:{kick:3.2,pull:26,damp:5.5}},Gd=(t,e)=>Math.max(-e,Math.min(e,t)),kg=1/120,_v=(t=0)=>({x:t,v:0,push:0,bank:0,swing:0,swingV:0,nod:0,lift:0,liftV:0,time:0}),tT=t=>{t.liftV+=vv.lift.kick};function nT(t,e,n,{keen:i=!1,extra:s=0}={}){const r=vv,a=i?r.keen:r.calm;for(let o=Math.min(n,.25);o>1e-6;o-=kg){const l=Math.min(o,kg);t.time+=l,t.push=Gd(a*a*(e-t.x)-2*r.damp*a*t.v,r.push),t.v+=t.push*l,t.x+=t.v*l;const c=Gd(-.013*t.push-r.bank.speed*(t.v+s),r.bank.most);t.bank+=(c-t.bank)*Math.min(1,r.bank.quick*l),t.swingV-=(r.swing.pull*t.swing+r.swing.damp*t.swingV+r.swing.arm*t.push)*l,t.swing=Gd(t.swing+t.swingV*l,r.swing.most),t.nod=.05*Math.sin(t.time*2.3),t.liftV-=(r.lift.pull*t.lift+r.lift.damp*t.liftV)*l,t.lift+=t.liftV*l}return t}const zg={pip:{horn:{hz:[415,523],beeps:[.07,.16]},trail:{colors:["#ffffff","#ffd0d0"],size:.13},fever:{flames:["#ff4a1c","#ffb01f","#fff6c8"],bits:["#ff7a1c","#ffd23f"]}},scoop:{horn:{hz:[494,587],beeps:[.07,.07,.2]},trail:{colors:["#ff8fc4","#fff3d6","#8fe8d0"],size:.17,up:1.6},fever:{flames:["#ff4fa3","#ff9fd0","#ffffff"],bits:["#ff8fc4","#fff3d6","#8fe8d0"]}},loaf:{horn:{hz:[330,415],beeps:[.3]},trail:{colors:["#ffc46b","#c97f35"],size:.15},fever:{flames:["#e2661a","#ffa63d","#ffe9b0"],bits:["#ffc46b","#a85f22"]}},posy:{horn:{hz:[440,554],beeps:[.09,.2]},trail:{colors:["#ff7fb5","#ffe14d","#ffffff"],size:.17,up:1.4},fever:{flames:["#18b352","#8cf06a","#f7ffd0"],bits:["#ff7fb5","#ffe14d","#7dff8a"]}},nook:{horn:{hz:[466,587],beeps:[.07,.14]},trail:{colors:["#7ff2ff","#d9fcff"],size:.15,up:1.8},fever:{flames:["#00a5c9","#5cf0ff","#ffffff"],bits:["#7ff2ff","#ffffff"]}},tubby:{horn:{hz:[262,330],beeps:[.14,.34]},trail:{colors:["#8fb6ff","#ffffff"],size:.2},fever:{flames:["#1f5cff","#6fb0ff","#ffffff"],bits:["#6fb0ff","#ffffff"]}},clod:{horn:{hz:[156,196,233],beeps:[.55]},trail:{colors:["#8a6238","#b98a55","#6b4a28"],size:.21,up:2.6},fever:{flames:["#c22a0a","#ff6a1a","#ffd45c"],bits:["#8a6238","#ff6a1a"]}},marlin:{horn:{hz:[349,440],beeps:[.4]},trail:{colors:["#4fc3ff","#e2f7ff"],size:.16,up:2.4},fever:{flames:["#0077e6","#38d0ff","#f0ffff"],bits:["#4fc3ff","#ffffff"]}},kettle:{horn:{hz:[523,659],beeps:[.06,.12]},trail:{colors:["#ffffff","#ddd8ff"],size:.2,up:2.6},fever:{flames:["#5b35ff","#a78bff","#ffffff"],bits:["#c5b5ff","#ffffff"]}},zip:{horn:{hz:[466,622],beeps:[.05,.05,.18]},trail:{colors:["#ffe14d","#fff9c9"],size:.12},fever:{flames:["#ff9d00","#ffee33","#ffffff"],bits:["#ffee33","#ffffff","#3b3f6b"]}},duchess:{horn:{hz:[311,392,466],beeps:[.45]},trail:{colors:["#ffd84d","#d58bff","#ffffff"],size:.15,up:1.2},fever:{flames:["#8a1fe0","#e36bff","#fff0c0"],bits:["#ffd84d","#e36bff"]}}},Rp=t=>zg[t]||zg.pip,iT="modulepreload",sT=function(t,e){return new URL(t,e).href},Hg={},Yn=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let a=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(n.map(f=>{if(f=sT(f,i),f in Hg)return;Hg[f]=!0;const u=f.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===f&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":iT,u||(p.as="script"),p.crossOrigin="",p.href=f,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},rT=Object.assign({"./alps.js":()=>Yn(()=>import("./alps-Cf92SFAy.js"),[],import.meta.url),"./amsterdam.js":()=>Yn(()=>import("./amsterdam-BqyTdZg3.js"),[],import.meta.url),"./dubai.js":()=>Yn(()=>import("./dubai-CXx_W3gH.js"),[],import.meta.url),"./london.js":()=>Yn(()=>import("./london-DdnJxKXW.js"),[],import.meta.url),"./miami.js":()=>Yn(()=>import("./miami-GkehPkQZ.js"),[],import.meta.url),"./mumbai.js":()=>Yn(()=>import("./mumbai-BRyhUB3l.js"),[],import.meta.url),"./norway.js":()=>Yn(()=>import("./norway-f0XyuX-v.js"),[],import.meta.url),"./paris.js":()=>Yn(()=>import("./paris-5xHVbeCV.js"),[],import.meta.url),"./rio.js":()=>Yn(()=>import("./rio-CMqUuhlr.js"),[],import.meta.url),"./rome.js":()=>Yn(()=>import("./rome-DswBo-pL.js"),[],import.meta.url),"./santorini.js":()=>Yn(()=>import("./santorini-rF5hnZN-.js"),[],import.meta.url),"./singapore.js":()=>Yn(()=>import("./singapore-C44rtdmF.js"),[],import.meta.url),"./sydney.js":()=>Yn(()=>import("./sydney-Bl4-3G3k.js"),[],import.meta.url),"./tokyo.js":()=>Yn(()=>import("./tokyo-B_G8yOZX.js"),[],import.meta.url),"./vancouver.js":()=>Yn(()=>import("./vancouver-1iTMXa4X.js"),[],import.meta.url)}),ff=new Map;function aT(t){if(!ff.has(t)){const e=()=>rT[`./${t}.js`]();ff.set(t,e().catch(e).then(n=>n.default).catch(n=>{throw ff.delete(t),n}))}return ff.get(t)}const Yi="#24262c",oT="#767c85",Mv="#efede8",bv="#1f3f49",Ra=(t,e)=>e[Math.floor(t()*e.length)],Rt=512,yv=(t,e)=>{for(const n of[-Rt,0,Rt])for(const i of[-Rt,0,Rt])t.save(),t.translate(n,i),e(),t.restore()},Qo=(t,e,n,i,s=1.6)=>{i*=.12,n*=.3;for(let r=0;r<n;r++)t.fillStyle=e()<.5?`rgba(0,0,0,${e()*i})`:`rgba(255,255,255,${e()*i})`,t.fillRect(e()*Rt,e()*Rt,e()*s+.6,e()*s+.6)},Vd=(t,e,n)=>{const i=new Be(e),s={};return i.getHSL(s),`#${i.setHSL(s.h,s.s,Math.max(0,Math.min(1,s.l+(t()-.5)*n))).getHexString()}`},Wd=(t,e,n,i,s,r,a)=>{for(let o=0;o<n;o++){const l=e()*Rt,c=e()*Rt,f=r+e()*(a-r),u=Ra(e,i),h=.5+e()*.5;yv(t,()=>{t.globalAlpha=Math.min(s,.6),t.fillStyle=u,t.beginPath(),t.ellipse(l,c,f,f*h,0,0,7),t.fill()})}t.globalAlpha=1},$d=(t,e,n=.6)=>`#${new Be(t).lerp(new Be(e),n).getHexString()}`,lT={asphalt(t,e,{base:n,wear:i=.05,cracks:s=0,patches:r=0}){t.fillStyle=$d(n,"#a3a8b8",.38),t.fillRect(0,0,Rt,Rt),Wd(t,e,12,["#000","#fff"],i*.18,50,120),s=0,Qo(t,e,16e3,.16);for(let a=0;a<r;a++)t.fillStyle="rgba(0,0,0,.06)",t.fillRect(40+e()*300,40+e()*300,50+e()*90,40+e()*110);t.strokeStyle="rgba(0,0,0,.35)",t.lineWidth=1.4;for(let a=0;a<s;a++){let o=40+e()*430,l=30+e()*200;t.beginPath(),t.moveTo(o,l);for(let c=0;c<8;c++)t.lineTo(o+=(e()-.5)*34,l+=e()*32);t.stroke()}},blocks(t,e,{base:n,joint:i,cols:s=8,rows:r=8,by:a=.1,round:o=3,gap:l=2,colors:c}){a*=.5,t.fillStyle=$d(i,c?c[0]:n),t.fillRect(0,0,Rt,Rt);const f=Rt/s,u=Rt/r;for(let h=0;h<r;h++)for(let d=0;d<=s;d++){const p=(d-h%2/2)*f,x=c?Ra(e,c):n;t.fillStyle=Vd(yi(d%s*97+h*13+5),x,a),t.beginPath(),t.roundRect(p+l/2,h*u+l/2,f-l,u-l,o),t.fill()}Qo(t,e,9e3,.12)},brick(t,e,{base:n,joint:i,by:s=.1}){s*=.5,t.fillStyle=$d(i,n),t.fillRect(0,0,Rt,Rt);const r=32;for(let a=-1;a<17;a++)for(let o=-2;o<17;o++){const l=((o-a)%4+4)%4;(l===0||l===2)&&(t.fillStyle=Vd(yi((o+32)%16*31+(a+32)%16*7),n,s),l===0?t.fillRect(o*r+1,a*r+1,r*2-2,r-2):t.fillRect(o*r+1,a*r+1,r-2,r*2-2))}Qo(t,e,9e3,.12)},planks(t,e,{base:n,n:i=16}){const s=Rt/i;for(let r=0;r<i;r++){t.fillStyle=Vd(e,n,.1),t.fillRect(0,r*s,Rt,s-2),t.fillStyle="rgba(30,18,8,.75)",t.fillRect(0,r*s+s-2,Rt,2),t.strokeStyle="rgba(60,36,18,.2)";for(let a=0;a<3;a++){const o=r*s+4+e()*(s-8);t.beginPath(),t.moveTo(0,o),t.lineTo(Rt,o),t.stroke()}}Qo(t,e,6e3,.12)},ground(t,e,{base:n,spots:i,n:s=90,a:r=.3,lo:a=8,hi:o=46,fine:l=.16}){t.fillStyle=n,t.fillRect(0,0,Rt,Rt),Wd(t,e,s,i,r,a,o),Qo(t,e,14e3,l,2.4)},water(t,e,{base:n,light:i}){t.fillStyle=n,t.fillRect(0,0,Rt,Rt),Wd(t,e,24,["#000814",i],.1,40,130);for(let s=0;s<230;s++){const r=e()*Rt,a=e()*Rt,o=14+e()*60;yv(t,()=>{t.strokeStyle=i,t.globalAlpha=.1+o/74*.3,t.lineWidth=1+o/40,t.beginPath(),t.moveTo(r,a),t.quadraticCurveTo(r+o/2,a-6,r+o,a),t.stroke()})}t.globalAlpha=1},waves(t,e,{base:n,dark:i}){t.fillStyle=n,t.fillRect(0,0,Rt,Rt),t.fillStyle=i;for(let s=-1;s<5;s++){t.beginPath();for(let r=0;r<=Rt;r+=8)t.lineTo(s*128+40*Math.sin(r/Rt*12.566),r);for(let r=Rt;r>=0;r-=8)t.lineTo(s*128+58+40*Math.sin(r/Rt*12.566),r);t.fill()}t.strokeStyle="rgba(120,115,105,.3)",t.lineWidth=1;for(let s=0;s<64;s++)t.beginPath(),t.moveTo(0,s*8),t.lineTo(Rt,s*8),t.moveTo(s*8,0),t.lineTo(s*8,Rt),t.stroke()}};let Xd=new Map,Sv=[];function cT(t,e){const n=JSON.stringify(t)+e;if(Xd.has(n))return Xd.get(n);const[i,s,,r=.92]=t,a=Xn(Rt,Rt,l=>lT[i](l,yi(7),s));a.wrapS=a.wrapT=Bl;const o=i!=="water"&&!e?Tl({map:a}):new vx({map:a,roughness:i==="water"?.16:e?.24:r,metalness:i==="water"?.25:0,color:e&&i!=="water"?"#a4a9b2":"#ffffff"});return i==="water"&&Sv.push(a),Xd.set(n,o),o}const fT=t=>{for(const e of Sv)e.offset.set(Math.sin(t*.3)*.03,t*.018)},qd=new Map;function uT(t,e,n,i,s,r,a){const o=t[2]||7.5,l=`${n},${i},${o}`;if(!qd.has(l)){const f=new pr(n,i).rotateX(-Math.PI/2),u=f.attributes.uv;for(let h=0;h<4;h++)u.setXY(h,u.getX(h)*n/o,u.getY(h)*i/o);qd.set(l,f)}const c=new en(qd.get(l),cT(t,e));return c.position.set(s,r,a),c.receiveShadow=!0,c}const x0=(t,e,n)=>Nn(`cone${t},${e},${n}`,()=>us(new lp(t,e,n))),Qa=t=>Nn(`clump${t}`,()=>{const e=new Lu(1,1),n=e.attributes.position;for(let i=0;i<n.count;i++){const s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=1+.17*Math.sin(s*5+t*2.1)*Math.cos(a*4+t)+.09*Math.sin(r*9+t)+.05*Math.sin(s*13+a*11);n.setXYZ(i,s*o,r*o,a*o)}return us(e)}),IC=(t=18)=>Nn(`dome${t}`,()=>new Ua(1,t,9,0,6.2832,0,1.5708).toNonIndexed()),dT=(t,e,n)=>Nn(`gable${t},${e},${n}`,()=>us(new Do(new ac([new he(-t/2,0),new he(t/2,0),new he(0,e)]),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2))),Yd=(t,e,n,i,s)=>Nn(`hip${t},${e},${n},${i},${s}`,()=>{const r=[[-t,-e],[t,-e],[t,e],[-t,e]].map(([f,u])=>[f/2,0,u/2]),a=[[-i,-s],[i,-s],[i,s],[-i,s]].map(([f,u])=>[f/2,n,u/2]),o=[],l=(f,u,h,d)=>o.push(...f,...h,...u,...f,...d,...h);for(let f=0;f<4;f++){const u=(f+1)%4;l(r[f],r[u],a[u],a[f])}l(a[0],a[1],a[2],a[3]);const c=new tn;return c.setAttribute("position",new mt(o,3)),us(c)}),NC=(t,e,n,i)=>Nn(`arch${t},${e},${n},${i}`,()=>{const s=new ac;return s.moveTo(-t/2-n,0),s.lineTo(-t/2-n,e+n),s.lineTo(t/2+n,e+n),s.lineTo(t/2+n,0),s.lineTo(t/2,0),s.lineTo(t/2,e-t/2),s.absarc(0,e-t/2,t/2,0,Math.PI,!1),s.lineTo(-t/2,0),us(new Do(s,{depth:i,bevelEnabled:!1,curveSegments:8}).translate(0,0,-i/2))}),Di=(t,e,n,i,s,r={})=>{const a=new I(...e),o=new I(...n),l=new Vs(i*(r.taper||1),i,a.distanceTo(o),6).toNonIndexed();l.applyQuaternion(new fs().setFromUnitVectors(new I(0,1,0),o.clone().sub(a).normalize())),t.add(l,s,(a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2,r)},Gg=Nn("frond",()=>{const t=[],n=(s,r)=>{const a=s/6,o=Math.sin(Math.min(1,a*1.15+.12)*Math.PI)*.3;return[a*2.6,.55*Math.sin(a*2.2)-a*a*1.35-(r?.14:0),r*o]};for(let s=0;s<6;s++)for(const r of[-1,1])t.push(...n(s,0),...n(s+1,0),...n(s,r),...n(s+1,0),...n(s+1,r),...n(s,r));const i=new tn;return i.setAttribute("position",new mt(t,3)),us(i)}),hT=us(new dp(1,0)),vs={m:"leaf"},Df=["#3f6b34","#4f7d3c","#335a2e"],Vg=["#2f7a3c","#3f9148","#22622f"],pT={palm(t,e,n,{trunk:i="#8d7458",tones:s=Vg,n:r=11,size:a=1}={}){const o=(n()-.5)*1.6;let l=[0,0,0];for(let c=1;c<=6;c++){const f=c/6,u=[o*f*f,e*f,o*.4*f*f];Di(t,l,u,.2-f*.08,c%2?i:"#7d664d"),l=u}for(let c=0;c<r;c++)t.add(Gg,s[c%s.length],l[0],l[1]-.05,l[2],{ry:c*2.4,rz:c%3*.2-.12,s:a*(.85+n()*.3),...vs});for(let c=0;c<3;c++)t.ball(.14,"#7a5a2e",l[0]+Math.cos(c*2)*.22,l[1]-.25,l[2]+Math.sin(c*2)*.22)},round(t,e,n,{trunk:i="#5d4a3b",tones:s=Df,wide:r=1,n:a=11}={}){Di(t,[0,0,0],[.1,e*.55,0],.17,i,{taper:.7});for(let o=0;o<3;o++)Di(t,[.08,e*.45,0],[Math.cos(o*2.1)*r,e*.72,Math.sin(o*2.1)*r],.08,i);for(let o=0;o<a;o++){const l=o*2.4,c=Math.sqrt(o/a)*1.5*r;t.add(Qa(o%6),s[o%s.length],Math.cos(l)*c,e*(.72+.16*(1-o/a))+o%3*.16,Math.sin(l)*c,{s:(.62+n()*.34)*Math.max(.8,r*.85),ry:n()*6,...vs})}},umbrella(t,e,n,{trunk:i="#7a5a44",tones:s=["#3b6236","#4a743d","#2f5230"],wide:r=2.4}={}){Di(t,[0,0,0],[.25,e*.7,0],.2,i,{taper:.7});for(let a=0;a<5;a++)Di(t,[.22,e*.62,0],[Math.cos(a*1.26)*r*.7,e*.9,Math.sin(a*1.26)*r*.7],.07,i);for(let a=0;a<14;a++){const o=a*2.4,l=Math.sqrt(a/14)*r;t.add(Qa(a%6),s[a%3],Math.cos(o)*l,e*.95+(n()-.5)*.25,Math.sin(o)*l,{s:[.95,.48,.95],ry:n()*6,...vs})}},cypress(t,e,n){t.cyl(.1,.14,.6,"#5d4a3b",0,.3,0);for(let i=0;i<7;i++){const s=i/7;t.add(Qa(i%6),["#2c4d32","#365a39","#244229"][i%3],0,.7+e*s*.92,0,{s:[.62*Math.sin((s*.8+.22)*Math.PI)+.08,e*.13,.62*Math.sin((s*.8+.22)*Math.PI)+.08],ry:i+n(),...vs})}},pine(t,e,n,{snow:i=!1,tones:s=["#27503f","#2f5d47","#1f4336"],wide:r=1}={}){t.cyl(.12,.2,e*.3,"#5b4638",0,e*.13,0);for(let a=0;a<7;a++){const o=a/7,l=e*.24*(1.06-o)*r;t.add(x0(1,1,9),s[(n+a)%3],Math.sin(a*2+n)*.08,e*(.26+o*.68),0,{ry:a*.9+n,s:[l,e*.24,l],...vs}),i&&t.add(x0(1,1,9),"#f2f6fa",Math.sin(a*2+n)*.08,e*(.26+o*.68)+e*.047,0,{ry:a*.9+n,s:[l*.8,e*.19,l*.8]})}},bush(t,e,n=Df,i=5,s=1){for(let r=0;r<i;r++)t.add(Qa(r%6),n[r%n.length],(e()-.5)*1.7*s,(.3+e()*.3)*s,(e()-.5)*1.7*s,{s:[(.5+e()*.35)*s,(.42+e()*.28)*s,(.5+e()*.35)*s],ry:e()*6,...vs})},fern(t,e,{tones:n=Vg,size:i=1,n:s=8}={}){for(let r=0;r<s;r++)t.add(Gg,n[r%n.length],0,.2,0,{ry:r*2.4+e(),rz:.5+e()*.3,s:i*(.55+e()*.25),...vs})},hedge(t,e,n=Df,i=.9,s=.9){const r=Math.ceil(e/.6);t.box(s*.9,i*.8,e,n[2],0,i*.4,0,.1,vs);for(let a=0;a<r;a++)for(const o of[-.24,.24])t.add(Qa((a+(o>0?2:0))%6),n[(a*2+(o>0?1:0))%n.length],o*s,i*.72,-e/2+(a+.5)*(e/r),{s:[s*.46,i*.42,.42],ry:a,...vs})},flowers(t,e,n,i=26,s=1.4,r=1.4,a=.5){for(let o=0;o<i;o++)t.add(hT,Ra(e,n),(e()-.5)*s,a+(e()-.5)*.35,(e()-.5)*r,{s:.09+e()*.09,...vs})},rock(t,e,n=["#77757a","#8a878b","#646267"],i=1){t.add(Qa(Math.floor(e()*6)),Ra(e,n),0,.08*i,0,{s:[(.5+e()*.5)*i,(.35+e()*.35)*i,(.5+e()*.5)*i],ry:e()*6})}},pu=["#ffd48a","#ffe2ae","#f7bf70"];function UC(t,e,n){const{w:i=7,d:s=7,h:r=9,wall:a="#ddd",trim:o=Mv,floors:l=3,cols:c=3,roof:f="flat",tiles:u="#7a4a3a",lit:h=!1,ground:d=null,base:p=0,ww:x=.9,wh:m=1.35,sill:g=!0,balcony:_=null,shutters:M=null,awning:b=null,door:A=null,win:S=bv,arched:v=!1,rise:y=1.9,rail:P=Yi}=n;t.box(i,r,s,a,0,r/2,0,.01);const T=i/2,L=r/l,D=s/2;p&&t.box(i+.1,p,s+.1,n.baseColor||"#8e8a84",0,p/2,0,.01);const O=(B,z,K,W)=>{const R=h&&e()<.62,U=R?Ra(e,pu):S,J=R?{glow:!0}:{m:"glass"},pe=W==="end",$=(re,ye,ke,ce,oe,Re,we)=>pe?t.box(ke,ye,re,ce,B,z+Re,K+oe,.01,we):t.box(re,ye,ke,ce,B+oe,z+Re,K,.01,we);if($(.08,m+.22,x+.22,o,.02,0),$(.08,m,x,U,.05,0,J),$(.1,.05,x,o,.055,.1),g&&$(.24,.08,x+.36,o,.09,-m/2-.12),v&&$(.09,.2,x*.6,o,.03,m/2+.16),M)for(const re of[-1,1])pe?t.box(.34,m,.07,M,B+re*(x/2+.26),z,K+.05,.01):t.box(.07,m,.34,M,B+.05,z,K+re*(x/2+.26),.01)},F=s/c;for(let B=d?1:0;B<l;B++){const z=L*(B+.52);for(let K=0;K<c;K++){const W=-s/2+F*(K+.5);if(!B&&A&&K===Math.floor(c/2)){t.box(.1,2.15,1.05,o,T+.03,1.08,W,.01).box(.12,1.95,.85,A,T+.05,.98,W,.01).box(.7,.16,1.3,"#a9a5a0",T+.35,.08,W,.01);continue}if(O(T,z,W),_&&B>=(_.from??1)&&(_.every||K%2===0)){t.box(.85,.1,_.every?F:x+.7,_.slab||o,T+.42,z-m/2-.2,W,.01);const R=_.every?F:x+.7;if(_.glass)t.box(.05,.75,R,"#9fc4c8",T+.812,z-m/2+.2,W,.01,{m:"glass"});else{t.box(.05,.05,R,P,T+.82,z-m/2+.55,W,.01);for(let U=0;U<6;U++)t.box(.035,.68,.035,P,T+.82,z-m/2+.2,W-R/2+(U+.5)*(R/6),.005)}}}for(let K=0;K<Math.max(1,Math.round(i/3));K++)O(-i/2+i/Math.max(1,Math.round(i/3))*(K+.5),z,D,"end")}if(d){t.box(.1,L*.82,s*.92,d,T+.02,L*.45,0,.01).box(.1,L*.55,s*.8,h?"#ffdf9c":S,T+.06,L*.42,0,.01,h?{glow:!0}:{m:"glass"}).box(.24,.42,s*.96,d,T+.08,L*.9,0,.01);for(const B of[-.18,.18])t.box(.13,L*.6,.08,d,T+.07,L*.42,B*s,.01);if(b){const B=Math.round(s/.7);for(let z=0;z<B;z++)t.box(1.35,.06,s*.92/B,b[z%b.length],T+.72,L*.76,-s*.46+(z+.5)*(s*.92/B),.01,{rz:-.34})}}const k=t.parts.solid.length%13*.003;if(f==="flat")t.box(i+.3,.42,s+.3,o,0,r+.1+k,0,.02).box(i-.3,.06,s-.3,n.top||"#8f8d8a",0,r+.33,0,.01);else if(f==="gable"){const B=Math.atan2(y,s/2+.4),z=Math.hypot(y,s/2+.55);t.add(dT(s,y,i-.02),a,0,r,0,{ry:Math.PI/2});for(const K of[-1,1])t.box(i+.9+k,.18,z,u,.05,r+y/2-.02,K*(s/4+.14),.01,{rx:K*B})}else if(f==="hip")t.box(i+.7,.16,s+.7,o,0,r+.05,0,.01).add(Yd(i+.8,s+.8,y,i*.35,s*.12),u,0,r+.12,0);else if(f==="mansard"){t.box(i+.4,.22,s+.3,o,0,r+.05,0,.02).add(Yd(i,s,1.9,i-1.3,s-.9),u,0,r+.14,0).add(Yd(i-1.3,s-.9,.5,i-3.6,s-2.6),"#6c757e",0,r+2.04,0);for(let B=0;B<c;B++){const z=-s/2+F*(B+.5),K=h&&e()<.5;t.box(.75,1.2,.95,o,T-.38,r+.98,z,.02).box(.08,.85,.62,K?pu[0]:S,T+.01,r+.95,z,.01,K?{glow:!0}:{m:"glass"})}for(const B of[-1,1])t.box(.7,1.3,1.1,"#b9a68b",-.6,r+2.9,B*(s/2-.7),.02)}}function OC(t,e,{w:n=9,d:i=9,h:s=26,glass:r="#4c7684",frame:a="#dfe3e4",lit:o=!1,step:l=2.4,fins:c=!0}){t.box(n,s,i,r,0,s/2,0,.02,{m:"glass"});const f=Math.floor(s/l);for(let u=1;u<=f;u++)if(t.box(n+.16,.16,i+.16,a,0,u*l,0,.01),o)for(let h=0;h<4;h++)e()<.45&&t.box(.05,l*.6,i/4-.35,Ra(e,pu),n/2+.03,(u-.5)*l,-i/2+(h+.5)*(i/4),.01,{glow:!0}),e()<.4&&t.box(n/4-.35,l*.6,.05,Ra(e,pu),-n/2+(h+.5)*(n/4),(u-.5)*l,i/2+.03,.01,{glow:!0});if(c)for(let u=0;u<=4;u++)t.box(.12,s,.1,a,n/2+.05,s/2,-i/2+u*i/4,.01).box(.1,s,.12,a,-n/2+u*n/4,s/2,i/2+.05,.01);t.box(n+.5,3.1,i+.5,o?"#ffe3b0":"#33454c",0,1.6,0,.02,o?{glow:!0}:{m:"glass"}).box(n+1.6,.22,i+1.2,a,.3,3.25,0,.03)}const FC={table(t,e="#8a6a48",n){t.cyl(.42,.42,.05,n||e,0,.74,0).cyl(.04,.05,.72,Yi,0,.37,0).cyl(.24,.26,.04,Yi,0,.03,0);for(const i of[-.72,.72])t.box(.4,.05,.4,e,0,.45,i,.01).box(.4,.45,.05,e,0,.7,i*1.26,.01).box(.32,.43,.32,Yi,0,.22,i,.01)},parasol(t,e,n=e,i=2.3,s=1.25){t.cyl(.035,.035,i,"#cfc9bd",0,i/2,0);for(let r=0;r<8;r++)t.add(Nn(`para${s}`,()=>{const o=new tn;return o.setAttribute("position",new mt([0,.42,0,s*Math.cos(-.3927),0,s*Math.sin(-.3927)*-1,s*Math.cos(.3927),0,-s*Math.sin(.3927)],3)),us(o)}),r%2?n:e,0,i,0,{ry:r*.7854,m:"leaf"})},lounger(t,e){t.box(1.7,.08,.6,e,0,.3,0,.02).box(.65,.08,.6,e,-.95,.5,0,.02,{rz:-.7});for(const n of[-.7,.7])t.box(.05,.28,.5,"#d8d2c6",n,.14,0,.01)},bike(t,e){const n=Nn("ring",()=>new Du(.33,.028,5,14).toNonIndexed());for(const i of[-.52,.52])t.add(n,Yi,0,.35,i,{ry:Math.PI/2});Di(t,[0,.35,.52],[0,.8,.28],.025,e),Di(t,[0,.35,.52],[0,.38,.05],.025,e),Di(t,[0,.38,.05],[0,.8,.28],.025,e),Di(t,[0,.38,.05],[0,.82,-.36],.025,e),Di(t,[0,.35,-.52],[0,1,-.34],.025,e),t.box(.5,.04,.05,Yi,0,1.02,-.32,.01).box(.13,.06,.26,Yi,0,.88,.3,.02)},bench(t,e="#7d5c3e"){for(let n=0;n<3;n++)t.box(.13,.05,1.7,e,-.17+n*.17,.46,0,.01).box(.05,.13,1.7,e,-.32-n*.03,.62+n*.16,0,.01);for(const n of[-.65,.65])t.box(.5,.45,.07,Yi,0,.22,n,.01).box(.06,.6,.07,Yi,-.36,.72,n,.01)},boat(t,e,n="#c9b08a",i=null,s=5){t.add(Nn(`boat${s}`,()=>{const r=new ac;return r.moveTo(-.9,-s/2),r.lineTo(.9,-s/2),r.lineTo(1.05,s*.1),r.quadraticCurveTo(.8,s*.38,0,s/2),r.quadraticCurveTo(-.8,s*.38,-1.05,s*.1),us(new Do(r,{depth:.75,bevelEnabled:!1}).rotateX(-Math.PI/2))}),e,0,-.1,0).box(1.5,.05,s*.62,n,0,.66,s*.14,.01),i&&t.box(1.2,.85,s*.28,i,0,1.05,s*.12,.05).box(1.22,.3,s*.24,bv,0,1.2,s*.12,.02,{m:"glass"}).box(1.4,.08,s*.34,Mv,0,1.5,s*.12,.02)},bin:(t,e="#3c5a4a")=>t.cyl(.26,.23,.85,e,0,.45,0).cyl(.28,.28,.07,Yi,0,.9,0),planter(t,e,n=1.6,i=Df,s="#a08d7a"){t.box(.7,.5,n,s,0,.25,0,.03),pT.hedge(t,n-.15,i,1,.7)},vending(t,e,n="#d8dde0"){t.box(.8,1.95,1.1,n,0,.98,0,.04).box(.06,.95,.92,e?"#f2fbff":"#c4d8de",.4,1.3,0,.01,e?{glow:!0}:{m:"glass"});for(let i=0;i<10;i++)t.box(.05,.22,.1,["#c93a2b","#2b66b0","#3a8a55","#e0a52a","#efefef"][i%5],.44,i<5?1.5:1.12,-.34+i%5*.17,.01);t.box(.06,.18,.7,Yi,.4,.42,0,.01)},mast(t,e,n=0){t.cyl(.13,.17,e,"#77746f",0,e/2,0).box(.12,.12,1.9,"#5c5a58",0,e-.6,0,.01).box(.12,.12,1.4,"#5c5a58",0,e-1.3,0,.01).cyl(.24,.24,.8,"#8b9092",.32,e-2.2,0);for(let i=0;i<n;i++)t.box(.022,.022,15,"#1e1e22",0,e-.53-i%2*.7,0,.004)}},mT={guard(t,e,n="#b9bfc3"){t.box(.07,.3,e,n,0,.62,0,.01,{m:"trim"}).box(.1,.07,e,"#dfe3e5",.02,.7,0,.01,{m:"trim"});for(let i=-e/2+1;i<e/2;i+=2)t.box(.1,.7,.12,"#8b9195",-.07,.35,i,.01)},timber(t,e,n="#7a5a3e",i){for(const s of[.42,.82])t.box(.1,.17,e,n,0,s,0,.01);for(let s=-e/2+1;s<e/2;s+=2)t.box(.18,1.02,.18,"#694c34",0,.51,s,.01);i&&t.box(.2,.09,e,"#f4f8fb",0,.94,0,.03)},rope(t,e){for(let n=-e/2+1;n<e/2;n+=2)t.cyl(.1,.12,.95,"#a98b66",0,.47,n).cyl(.12,.12,.06,"#efe7d8",0,.96,n);for(const n of[.5,.8])t.box(.06,.06,e,"#d8c7a4",0,n,0,.02)},iron(t,e,n="#1d2023"){for(const i of[.18,.92])t.box(.05,.05,e,n,0,i,0,.01,{m:"trim"});for(let i=-e/2+.25;i<e/2;i+=.5)t.box(.035,.98,.035,n,0,.52,i,.005,{m:"trim"});for(let i=-e/2+1;i<e/2;i+=3)t.box(.1,1.08,.1,n,0,.54,i,.01).ball(.08,n,0,1.12,i)},stone(t,e,n="#c9b796",i="#ddd0b6"){t.box(.34,.72,e,n,0,.36,0,.02).box(.46,.12,e,i,0,.78,0,.02);for(let s=-e/2+1;s<e/2;s+=3)t.box(.48,.96,.48,i,0,.48,s,.03)},plaster(t,e){t.box(.42,.74,e,"#f7f5f0",0,.37,0,.12)},glass(t,e){t.box(.16,.14,e,"#cfd4d6",0,.07,0,.02).box(.07,.06,e,"#d9dee0",0,1,0,.02,{m:"chrome"});for(let n=-e/2+1;n<e/2;n+=2)t.box(.035,.72,1.86,"#a9cdd2",0,.55,n,.008,{m:"glass"})},striped(t,e,n="#e6b422",i="#26272b"){for(let s=0,r=e/1.5;s<r;s++)t.box(.3,.52,1.5,s%2?n:i,0,.26,-e/2+(s+.5)*1.5,.03)},bollards(t,e,n="#3b4a50"){for(let i=-e/2+.75;i<e/2;i+=1.5)t.cyl(.09,.11,.9,n,0,.45,i).cyl(.1,.1,.08,"#e8e4da",0,.76,i);t.box(.05,.05,e,n,0,.6,0,.01)}},gT={modern(t,e,n="#8d949a"){Di(t,[0,0,0],[0,7.2,0],.1,n),Di(t,[0,7.1,0],[2.3,7.6,0],.06,n),t.box(1.1,.09,.3,n,2.5,7.62,0,.03).box(.9,.04,.22,e?"#fff0cc":"#e3e8e8",2.5,7.56,0,.01,{glow:e})},lantern(t,e,n="#1e2124",i=1){t.cyl(.16,.2,.7,n,0,.35,0).cyl(.07,.09,4.2,n,0,2.6,0).cyl(.12,.12,.1,n,0,3.6,0);const s=r=>t.cyl(.24,.14,.5,e?"#ffdd97":"#d6dcd6",r,4.95,0,{glow:e}).add(x0(.32,.3,6),n,r,5.36,0).box(.34,.05,.34,n,r,4.68,0,.01);i>1?(t.box(1.5,.06,.06,n,0,4.5,0,.01),s(-.7),s(.7)):s(0)},globe(t,e,n="#d9dcda"){t.cyl(.07,.1,4.4,n,0,2.2,0).ball(.34,e?"#ffeec4":"#f3f3ee",0,4.65,0,{glow:e})},timber(t,e){t.box(.2,4.6,.2,"#6b4e36",0,2.3,0,.02).box(1,.14,.14,"#6b4e36",.4,4.4,0,.02).box(.34,.5,.34,e?"#ffd690":"#e2dccb",.8,4,0,.02,{glow:e}).box(.44,.08,.44,"#2c2a28",.8,4.3,0,.01)}},Kd=new Map,Wg=new hs(1,1,1);function xT(t,{bg:e="#b5281e",fg:n="#fff",tall:i=!1,lit:s=!1,edge:r=""}={}){const a=`${t}|${e}|${n}|${i}|${s}`;if(Kd.has(a))return Kd.get(a);const o=i?96:320,l=i?320:96,c=Xn(o,l,u=>{if(u.fillStyle=e,u.fillRect(0,0,o,l),u.strokeStyle=r||n,u.lineWidth=4,u.strokeRect(6,6,o-12,l-12),u.fillStyle=n,u.textAlign="center",u.textBaseline="middle",i){const h=[...t],d=Math.min(72,280/h.length);u.font=`900 ${d*.92}px "Overpass", sans-serif`,h.forEach((p,x)=>u.fillText(p,o/2,l/2+(x-(h.length-1)/2)*d))}else u.font='900 56px "Overpass", sans-serif',u.fillText(t,o/2,l/2+5,o-34)}),f=s?new Kt({map:c}):Tl({map:c});return Kd.set(a,f),f}const vT=.98;function _T(t,e,n,i,s,r){const a=Object.fromEntries(Object.entries(t.parts).map(([d,p])=>[d,p.length]));t.at(e,0,n,i,s,()=>r(t));const o=Object.entries(t.parts).flatMap(([d,p])=>p.slice(a[d])),l=new ds;for(const d of o)d.computeBoundingBox(),l.union(d.boundingBox);const c=e>=17&&l.max.x-l.min.x>4,f=Math.max(2.4,((c?l.min.x:e)-9.7)/vT),u=f/l.max.y;if(u>=1)return;const h=new wt().makeTranslation(e,0,n).multiply(new wt().makeScale(c?1:u,u,c?1:u)).multiply(new wt().makeTranslation(-e,0,-n));for(const d of o)d.applyMatrix4(h)}function MT(t,e,n,i=1){const s=new In,r=new Si,a=n.lit,o=n.wet,l=-t*ys,c=l-ys/2,f=e.road,u=yi(i*31+t*7+303),h=n.weather==="snow"||!!e.snow,d=(M,b,A,S)=>s.add(uT(M,o,b,ys,A,S,c));d(f.lane,8.4,0,.012);for(const M of[-1,1])d(f.bay,5.4,M*6.9,.012);const p=f.line||"#e9e7e2",x=f.kerb||"#bdbab4";if(f.dash!==!1)for(let M=0;M<5;M++)r.box(.15,.02,2.7,p,0,.018,l-3-M*6,.004);for(const M of[-1,1]){const b=yi(i*131+t*17+(M>0?5:2)),A=M>0?Math.PI:0,S={k:r,r:b,side:M,lit:a,wet:o,snow:h,index:t+60,sea:M===(e.sea||0),put:(v,y,P,T=0,L=1)=>{M<0?r.at(-v,0,l-y,T,L,()=>P(r)):_T(r,v,l-y,v>=17?T:A+T,L,P)},ground:(v,y,P,T=.02)=>d(v,P-y,M*(y+P)/2,T),sign:(v,y,P,T,L,D,O={})=>{const F=new en(Wg,xT(v,{...O,tall:D>L,lit:a&&O.neon!==!1})),k=M>0&&P>2?.58:1;F.scale.set(L*(D>L?k:1),D*k,.12),F.position.set(M>0&&y>14?40-y:M*y,P*k,l-T),O.road&&(F.rotation.y=Math.PI/2),F.castShadow=!0,s.add(F)}};r.box(.16,.02,ys,p,M*4.25,.018,c,.004).box(.32,.2,ys,x,M*9.75,.06,c,.02),d(f.walk,2.6,M*11.2,.09),d(S.snow&&f.snowy?f.snowy:M<0?f.left:f.right,60,M*42.4,-.02),r.at(M*9.88,.1,c,A,1,()=>mT[S.sea&&e.seaRail||e.rail](r,ys,e.railColor,S.snow));for(const v of e.lamps||(a?[7,22]:[M<0?7:22]))if(r.at(M*10.5,0,l-v,A,M<0?1:.8,()=>gT[e.lamp](r,a,e.lampColor)),a){const y=ti(ku(),16,20,M*7.4,.06,l-v,!1);s.add(y)}e.build(S)}const m=u()<.5?-1:1,g=l-ys*.44;r.cyl(.05,.05,2.7,oT,m*10.7,1.3,g);const _=new en(Wg,iA());return _.scale.set(.95,.95,.06),_.position.set(m*10.7,2.6,g),_.castShadow=!0,s.add(_),s.add(r.build()),s}function bT(t){const e=new Set(Object.values(lc));t.traverse(n=>{n.isMesh&&e.has(n.material)&&n.geometry.dispose()})}const yT={day:{sky:"#a5cfe6",sun:"#fff2dc",sunI:3,fill:"#d3e4f0",shade:"#8d86a8",amb:1.55,dir:[-11,27,15],night:0},sunset:{sky:"#eab48c",sun:"#ffd09a",sunI:3.3,fill:"#efd6e6",shade:"#a583b4",amb:1.95,dir:[-19,20,12],night:.35},night:{sky:"#2c3f68",sun:"#d3d8f2",sunI:1.9,fill:"#a9b9e4",shade:"#7672a6",amb:2.3,dir:[-11,26,14],night:1}},jo=(t,e,n)=>`#${new Be(t).lerp(new Be(e),n).getHexString()}`;function wv({time:t,weather:e},n={}){const i={...yT[t],time:t,weather:e,lit:t==="night",far:1,wet:e==="rain"};i.sky=n[t]||i.sky,i.lit&&(i.sky=jo(i.sky,"#5870a8",.35));const s=t==="night"?"#334264":t==="sunset"?"#b79c93":"#a9b3ba";return e==="rain"&&Object.assign(i,{sky:jo(i.sky,s,.75),sun:jo(i.sun,"#cfd8e0",.6),sunI:i.sunI*.42,amb:i.amb*1.3,far:.88}),e==="snow"&&Object.assign(i,{sky:jo(i.sky,t==="night"?"#46577c":"#dbe4ea",.6),sunI:i.sunI*.7,amb:i.amb*1.1,far:.92}),e==="haze"&&Object.assign(i,{sky:jo(i.sky,n.haze||"#d3d3cb",.6),sunI:i.sunI*.8,amb:i.amb*1.1,far:.84}),i}function Ev(t,e){const n=new Lo,i=new Ua(10,24,16),s=i.attributes.position,r=[],a=new Be(e.sky),o=new Be(e.shade).multiplyScalar(.6),l=a.clone().lerp(new Be("#ffffff"),e.night===1?.05:.35),c=new Be(e.sun).multiplyScalar(1+e.sunI),f=new Be,u=new I(...e.dir).normalize(),h=new I,d=(g,_)=>_.copy(g.y>0?l:o).lerp(a,1-Math.min(1,Math.abs(g.y)*2.2)).lerp(c,Math.max(0,g.dot(u))**24*.8);for(let g=0;g<s.count;g++)d(h.fromBufferAttribute(s,g).normalize(),f).toArray(r,g*3);i.setAttribute("color",new mt(r,3));const p=new Kt({vertexColors:!0,side:Wn});n.add(new en(i,p));const x=new $l(t),m=x.fromScene(n,.04);return x.dispose(),i.dispose(),p.dispose(),m.average=$E(d),m}function ST(){const e=new I(56,26,70),n={value:0},i={value:new I},s=l=>{const c=[],f=[];for(let p=0;p<900;p++){const x=[Math.random()*e.x,Math.random()*e.y,Math.random()*e.z];for(const m of l?[0,1]:[0])c.push(...x),f.push(m)}const u=new tn;u.setAttribute("position",new mt(c,3)),u.setAttribute("end",new mt(f,1));const h=new ks({transparent:!0,depthWrite:!1,uniforms:{t:n,at:i,box:{value:e},px:{value:1}},vertexShader:`attribute float end; uniform float t, px; uniform vec3 at, box; void main(){ vec3 p = position; p.y -= t * ${l?"34.":"3.2"}; ${l?"p.x += t * 3.;":"p.x += sin(t * .7 + position.z) * 1.4; p.z += cos(t * .5 + position.x) * 1.1;"} p = mod(p - at, box) + at; p.x -= box.x * .5; p.z -= box.z * .5; p.y = mod(position.y - t * ${l?"34.":"3.2"}, box.y); ${l?"p.y += end * 1.1; p.x -= end * .1;":""} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${l?"":"gl_PointSize = px * (70. + 50. * fract(position.x * 7.)) / gl_Position.w;"} }`,fragmentShader:l?"void main(){ gl_FragColor = vec4(.82, .88, .95, .3); }":"void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(1., 1., 1., .85 * smoothstep(.5, .2, d)); }"}),d=l?new BM(u,h):new zM(u,h);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=6,d},r=s(!0),a=s(!1),o=new In;return o.add(r,a),{group:o,set(l){r.visible=l==="rain",a.visible=l==="snow"},update(l,c,f,u){n.value+=l,i.value.set(c,0,f),a.material.uniforms.px.value=u}}}let Ni,Av=4,Tv=!1;function wT(t){if(!t.extensions.has("EXT_color_buffer_float"))return;const e=t.getContext(),n=e.createFramebuffer(),i=e.createRenderbuffer();e.bindFramebuffer(e.FRAMEBUFFER,n),e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,2,e.R11F_G11F_B10F,4,4),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,i),Tv=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&e.getError()===e.NO_ERROR,e.deleteFramebuffer(n),e.deleteRenderbuffer(i),t.resetState()}function Rv(t){Av=t,Ni&&Ni.target.samples!==t&&(Ni.target.dispose(),Ni.target.samples=t)}function Cv(){const t=new as(1,1,{...Tv?{type:J0,format:Z0}:{type:cs},samples:Av,depthTexture:new Ea(1,1)}),e=new ks({depthTest:!1,depthWrite:!1,uniforms:{pic:{value:t.texture},deep:{value:t.depthTexture},size:{value:new he},near:{value:1},far:{value:100},unit:{value:1},fade:{value:0}},vertexShader:"varying vec2 at; void main(){ at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D pic, deep; uniform vec2 size; uniform float near, far, unit, fade; varying vec2 at;
      // One over distance: changes evenly across any flat surface, so only real edges stand out.
      float inv(vec2 o){ return (far - (far - near) * texture2D(deep, at + o / size).x) / (near * far); }
      void main(){
        gl_FragColor = vec4(texture2D(pic, at).rgb, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(.3, .59, .11)), hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b));
        c = mix(vec3(l), c, 1.42 - .3 * (hi - lo)); c = pow(clamp(c, 0., 1.), vec3(.9)); c = mix(c, vec3(.2, .16, .42), .1 * (1. - smoothstep(0., .5, l))); // brighter colours, violet shadows
        float w = 1.05 * unit, m = inv(vec2(0.)), e = max(abs(inv(vec2(w, 0.)) + inv(vec2(-w, 0.)) - 2. * m), abs(inv(vec2(0., w)) + inv(vec2(0., -w)) - 2. * m)), dist = 1. / m;
        float ink = smoothstep(.22, .6, e * dist * dist) * (1. - fade * smoothstep(12., 60., dist)); // the jump in metres
        gl_FragColor = vec4(mix(c, vec3(.11, .11, .23), ink * .88), 1.);
      }`}),n=new tn;n.setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3));const i=new en(n,e);i.frustumCulled=!1;const s=new Lo;return s.add(i),{target:t,mat:e,scene:s,cam:new pp}}const ET=6e3;function v0(t,e,n){Ni||(Ni=Cv()),t.setRenderTarget(Ni.target);const i=t.compileAsync(e,n);return t.setRenderTarget(null),t.compile(Ni.scene,Ni.cam),Promise.race([i,new Promise(s=>setTimeout(s,ET))])}const ja=new he;function Cp(t,e,n,i=0){Ni||(Ni=Cv()),t.getDrawingBufferSize(ja);const{target:s,mat:r}=Ni,a=r.uniforms;(s.width!==ja.x||s.height!==ja.y)&&s.setSize(ja.x,ja.y),a.size.value.copy(ja),a.fade.value=i,a.near.value=n.near,a.far.value=n.far,a.unit.value=t.getPixelRatio(),t.setRenderTarget(s),t.render(e,n),t.setRenderTarget(null),t.render(Ni.scene,Ni.cam)}const mi={window:40,few:12,soon:1e3,slow:20.5,helped:.88,worse:1.3,calm:1200,most:8,soft:.72};function AT(t){const e=Math.min(t,2),n=Math.min(e,1.5);return[...e>=2?[[2,2],[n,2]]:[[e,4],[e,2]],[n,0],[n*mi.soft,0]]}const TT=t=>[...t].sort((e,n)=>e-n)[t.length>>1];function RT(t,e=0){const n=t-1,i=t-2;let s=Math.max(0,Math.min(n,e|0)),r=[],a=!1,o=0,l=0,c=mi.calm,f=0,u=!0;const h={true:0,false:0},d=p=>{const x=s;return s=p,r=[],l=o=0,x!==p};return{get at(){return s},rest(){r=[],l=0},feel(p,x=!0){if(x!==u&&(u=x,f=l=0,r=[]),r.push(p),l+=p,r.length<mi.window&&!(r.length>=mi.few&&l>=mi.soon))return!1;const m=TT(r),g=m>mi.slow,_=f;return r=[],l=f=0,s===n&&_&&m>_*mi.helped?(h[u]=_*mi.worse,d(i)):g?(o=0,s===n?!1:a?(a=!1,c=Math.min(c*2,mi.calm*mi.most),d(s+1)):s<i?d(i):m<h[u]?!1:(f=m,d(n))):x?(o+=mi.window,a&&o>=mi.calm&&(a=!1,c=mi.calm),s&&o>=c?(a=!0,d(s-1)):!1):!1}}}const uf={near:2.5,learn:.08,back:.1,lost:6};function CT(){let t=0,e=0,n=0;return i=>{if(!t||Math.abs(i-t)>uf.near){(!t||++n>=uf.lost)&&(t=i,n=0);const r=Math.max(0,i+e);return e=0,r}n=0,t+=(i-t)*uf.learn,e+=i-t;const s=e*uf.back;return e-=s,t+s}}const PT=(t,e,n,i)=>{const s=Math.exp(-i);return n+(t-e)*s-(n-e)*(i<1e-4?1-i/2:(1-s)/i)},lo={map:[1664,1024],wide:[1792,1280],roof:12,step:2,spare:1.5,most:52,cars:7},LT=[[-1,-1],[1,-1],[-1,1],[1,1]],DT=new I,IT=new I(0,1,0);function NT(){let t="",e=null;const n=new wt,i=new I,s=new I,r=new I,a={from:-1e9,to:1e9};return{seen:a,fit(o,l,c,f){o.updateMatrixWorld(),n.lookAt(i.fromArray(l),DT,IT).invert();const u=[1e9,-1e9,1e9,-1e9];let h=-1e9,d=1e9,p=!1;for(const[b,A]of LT){if(s.set(b,A,.5).unproject(o).sub(o.position).normalize(),s.y>-.05){p=!0;break}for(const S of[0,lo.roof])r.copy(o.position).addScaledVector(s,(S-o.position.y)/s.y),S||(h=Math.max(h,r.z),d=Math.min(d,r.z)),r.z-=c,r.applyMatrix4(n),u[0]=Math.min(u[0],r.x),u[1]=Math.max(u[1],r.x),u[2]=Math.min(u[2],r.y),u[3]=Math.max(u[3],r.y)}p?(a.from=-1e9,a.to=1e9):(a.from=-h-lo.cars,a.to=-d+lo.cars),f!==t&&(t=f,e=null);const x=e||[0,0,0,0],{step:m,spare:g,most:_}=lo,M=x.map((b,A)=>{if(p)return A%2?_:-_;const S=A%2?1:-1;return S*Math.min(_,Math.max(S*b,Math.ceil((S*u[A]+g)/m)*m))});return e&&M.every((b,A)=>b===e[A])?null:e=M}}}function UT(t=document){for(const e of t.querySelectorAll(".roll")){const n=document.createElement("i");n.className="bar",n.setAttribute("aria-hidden","true"),n.append(document.createElement("b")),e.after(n);const i=n.firstElementChild,s=()=>{const l=e.clientHeight,c=e.scrollHeight,f=l>0&&c>l+2;if(e.classList.toggle("long",f),e.classList.toggle("more",f&&e.scrollTop<c-l-3),n.hidden=!f,!f)return;n.style.top=`${e.offsetTop+4}px`,n.style.height=`${l-8}px`;const u=Math.max(30,(l-8)*l/c);i.style.height=`${u}px`,i.style.transform=`translateY(${e.scrollTop/(c-l)*(l-8-u)}px)`};e.addEventListener("scroll",s,{passive:!0});const r=new ResizeObserver(s);r.observe(e);for(const l of e.children)r.observe(l);new MutationObserver(s).observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden","class"]});let a=null;n.addEventListener("pointerdown",l=>{a=[l.clientY,e.scrollTop],n.setPointerCapture(l.pointerId),l.preventDefault()}),n.addEventListener("pointermove",l=>{a&&(e.scrollTop=a[1]+(l.clientY-a[0])*(e.scrollHeight-e.clientHeight)/Math.max(1,n.clientHeight-i.offsetHeight))});for(const l of["pointerup","pointercancel"])n.addEventListener(l,()=>{a=null});const o=e.closest(".sheet");new MutationObserver(()=>{o.hidden||(e.scrollTop=0,s())}).observe(o,{attributes:!0,attributeFilter:["hidden"]})}}function go(t,e){if(t.style.fontSize=t.style.maxWidth="",!t.offsetWidth)return;const n=getComputedStyle(t);e&&(t.style.maxWidth=n.minWidth);for(let i=0;i<5;i++){const s=t.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight),r=t.firstElementChild.offsetWidth;if(r<=s+.5)return;t.style.fontSize=`${Math.floor(parseFloat(n.fontSize)*(s/r)*10)/10}px`}}const _0={high:25,wide:38.3,ahead:.36,x:2},M0={high:33,wide:20.4,ahead:.18,x:-.5},$g={wide:37,tall:38},mu={wide:46,tall:14},OT=18,Jd={near:.96,far:1.03},FT=t=>{const e=t<1?M0:_0;return Math.max(e.high,e.wide/t)},ht=(t,e,n,i,s)=>`<path d="M${t} ${e}h${n}v${i}h${-n}z" fill="${s}"/>`,Cs=(...t)=>t.map((e,n)=>ht(0,n*20/t.length,30,20/t.length+.05,e)).join(""),gu=(t,...e)=>e.map((n,i)=>ht(i*t/e.length,0,t/e.length+.05,20,n)).join(""),Ss=(t,e,n,i="#fff",s=0,r=5)=>`<path fill="${i}" d="M${Array.from({length:r*2},(a,o)=>{const l=s-Math.PI/2+o*Math.PI/r,c=o%2?n*(r===7?.45:.382):n;return`${(t+Math.cos(l)*c).toFixed(2)} ${(e+Math.sin(l)*c).toFixed(2)}`}).join("L")}z"/>`,fa=(t,e,n)=>`<path d="${t}" stroke="${n}" stroke-width="${e}" fill="none"/>`,xu=t=>{const e=Math.hypot(t,20),n=20/e*.67,i=t/e*.67,s=t/2,r=(a,o,l)=>`M${s-l*a*o*n} ${10+l*i}l${a*s*1.2} ${o*12}`;return ht(0,0,t,20,"#012169")+fa(`M0 0L${t} 20M${t} 0L0 20`,4,"#fff")+fa(r(-1,-1,1)+r(1,-1,-1)+r(1,1,-1)+r(-1,1,1),1.34,"#c8102e")+fa(`M${s} 0v20M0 10h${t}`,6.67,"#fff")+fa(`M${s} 0v20M0 10h${t}`,4,"#c8102e")},Pv=(t,e,n)=>`<path fill="#d52b1e" transform="translate(${t} ${e}) scale(${n})" d="m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z"/>`,Lv=(t,e)=>`<circle cx="${t}" cy="${e}" r="3.300" fill="#fff"/><circle cx="${t+1.6}" cy="${e}" r="3.300" fill="#ef3340"/>`+[0,1,2,3,4].map(n=>{const i=n*Math.PI*2/5-Math.PI/2;return Ss(t+3.5+Math.cos(i)*1.9,e+Math.sin(i)*1.9,.92)}).join(""),Dv=Array.from({length:13},(t,e)=>ht(0,e*20/13,30,1.58,e%2?"#fff":"#b22234")).join(""),Iv=Array.from({length:9},(t,e)=>ht(0,e*20/9,30,2.26,e%2?"#fff":"#0d5eaf")).join("")+ht(0,0,11.1,11.1,"#0d5eaf")+ht(4.44,0,2.22,11.1,"#fff")+ht(0,4.44,11.1,2.22,"#fff"),Nv=(t,e)=>`<circle cx="${t}" cy="10" r="${e}" fill="#002776"/>`+fa(`M${t-e*.93} ${10-e*.2}Q${t+e*.2} ${10-e*.36} ${t+e*.86} ${10+e*.45}`,e*.2,"#fff")+[[-.45,.3],[0,.35],[.35,.65],[-.2,.7],[.3,-.5]].map(([n,i])=>`<circle cx="${t+n*e}" cy="${10+i*e}" r="${e*.07}" fill="#fff"/>`).join(""),BT={us:Dv+ht(0,0,12,10.77,"#3c3b6e")+Array.from({length:18},(t,e)=>`<circle cx="${1.3+e%6*1.88}" cy="${2+Math.floor(e/6)*3.4}" r=".62" fill="#fff"/>`).join(""),jp:ht(0,0,30,20,"#fff")+'<circle cx="15" cy="10" r="6" fill="#bc002d"/>',fr:gu(30,"#0055a4","#fff","#ef4135"),ch:ht(0,0,30,20,"#d52b1e")+ht(13,3.5,4,13,"#fff")+ht(8.5,8,13,4,"#fff"),ae:Cs("#00732f","#fff","#111")+ht(0,0,7.5,20,"#f00"),it:gu(30,"#009246","#fff","#ce2b37"),gb:xu(30),au:ht(0,0,30,20,"#012169")+`<svg width="15" height="10" viewBox="0 0 30 20">${xu(30)}</svg>`+[[7.5,15,3],[22.5,3.6,1.45],[22.5,16.4,1.45],[18.8,9,1.45],[26,7.6,1.45]].map(([t,e,n])=>Ss(t,e,n,"#fff",0,7)).join("")+Ss(24,11,.85),sg:Cs("#ef3340","#fff")+Lv(5.6,5),in:Cs("#ff9933","#fff","#138808")+'<circle cx="15" cy="10" r="2.600" fill="none" stroke="#000080" stroke-width=".5"/><circle cx="15" cy="10" r=".55" fill="#000080"/>'+Array.from({length:12},(t,e)=>`<path d="M12.400 10h5.200" stroke="#000080" stroke-width=".17" transform="rotate(${e*15} 15 10)"/>`).join(""),nl:Cs("#ae1c28","#fff","#21468b"),gr:Iv,ca:ht(0,0,30,20,"#fff")+ht(0,0,7.5,20,"#d52b1e")+ht(22.5,0,7.5,20,"#d52b1e")+Pv(15,10,.0031),br:ht(0,0,30,20,"#009c3b")+'<path d="M15 1.900L27.500 10 15 18.100 2.500 10z" fill="#ffdf00"/>'+Nv(15,4.6),no:ht(0,0,30,20,"#ba0c2f")+ht(8,0,5,20,"#fff")+ht(0,7.5,30,5,"#fff")+ht(9.25,0,2.5,20,"#00205b")+ht(0,8.75,30,2.5,"#00205b")},Zd=[6.7,9.2],kT=[[12.6,4.4],[15,7.2],[15,10.9],[12.6,13.8]],df=(t,e,n,i)=>`<g transform="translate(${t} ${e}) rotate(${n})">${[-1.15,0,1.15].map((s,r)=>i[r]?fa(`M-1.700 ${s}h1.450M.25 ${s}h1.450`,.75,"#111"):fa(`M-1.700 ${s}h3.400`,.75,"#111")).join("")}</g>`,Xg={us:Dv+ht(0,0,10,10.77,"#3c3b6e")+[[7.6,1.7],[5.2,3.5],[8.4,3.9],[3.2,5.4],[6.2,5.9],[8.9,6.3],[1.8,7.9],[4.4,8.2],[7.2,8.7]].map(([t,e])=>Ss(t,e,.95)).join(""),fr:gu(20,"#0055a4","#fff","#ef4135"),it:gu(20,"#009246","#fff","#ce2b37"),gb:xu(20),gr:Iv,ae:Cs("#00732f","#fff","#111")+ht(0,0,6,20,"#f00"),au:ht(0,0,20,20,"#012169")+`<svg width="10" height="10" viewBox="0 0 20 20">${xu(20)}</svg>`+[[6.4,14.4,2.5],[14.6,4,1.3],[14.6,15.8,1.3],[12.1,9.2,1.3],[17.2,8,1.3]].map(([t,e,n])=>Ss(t,e,n,"#fff",0,7)).join("")+Ss(15.9,11.2,.8),sg:Cs("#ef3340","#fff")+Lv(7,5.4),ca:ht(0,0,20,20,"#fff")+ht(0,0,4.2,20,"#d52b1e")+ht(15.8,0,4.2,20,"#d52b1e")+Pv(10,10,.00255),br:ht(0,0,20,20,"#009c3b")+'<path d="M10 3.700L18.800 10 10 16.300 1.200 10z" fill="#ffdf00"/>'+Nv(10,3.7),no:ht(0,0,20,20,"#ba0c2f")+ht(5.2,0,5,20,"#fff")+ht(0,7.5,20,5,"#fff")+ht(6.45,0,2.5,20,"#00205b")+ht(0,8.75,20,2.5,"#00205b"),es:ht(0,0,20,20,"#c60b1e")+ht(0,5,20,10,"#ffc400"),de:Cs("#111","#dd0000","#ffce00"),pl:Cs("#fff","#dc143c"),ru:Cs("#fff","#0039a6","#d52b1e"),id:Cs("#e70011","#fff"),vn:ht(0,0,20,20,"#da251d")+Ss(10,10.4,6,"#ff0"),cn:ht(0,0,20,20,"#de2910")+Ss(...Zd,4,"#ffde00")+kT.map(([t,e])=>Ss(t,e,1.5,"#ffde00",Math.atan2(Zd[1]-e,Zd[0]-t)+Math.PI/2)).join(""),tr:ht(0,0,20,20,"#e30a17")+'<circle cx="8" cy="10" r="5" fill="#fff"/><circle cx="9.250" cy="10" r="4" fill="#e30a17"/>'+Ss(14.3,10,2.5,"#fff",-Math.PI/2),kr:ht(0,0,20,20,"#fff")+'<g transform="rotate(33.7 10 10)"><path d="M5.800 10a4.200 4.200 0 0 1 8.400 0z" fill="#cd2e3a"/><path d="M5.800 10a4.200 4.200 0 0 0 8.400 0z" fill="#0047a0"/><circle cx="7.900" cy="10" r="2.100" fill="#cd2e3a"/><circle cx="12.100" cy="10" r="2.100" fill="#0047a0"/></g>'+df(4.3,6.2,-56.3,[0,0,0])+df(15.7,13.8,-56.3,[1,1,1])+df(15.7,6.2,56.3,[1,0,1])+df(4.3,13.8,56.3,[0,1,0])},qg={en:"us",es:"es",pt:"br",fr:"fr",de:"de",it:"it",nl:"nl",pl:"pl",tr:"tr",ru:"ru",id:"id",vi:"vn",zh:"cn",ja:"jp",ko:"kr"},Ls=(t,e=!1)=>`<svg class="flag" viewBox="${e?"0 0 30 20":Xg[t]?"0 0 20 20":"5 0 20 20"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${!e&&Xg[t]||BT[t]}</svg>`,js="#1f2340",ot=(t,e,n="")=>`<path d="${t}" fill="${e}" ${n}/>`,Ai=(t,e,n,i,s="")=>`<circle cx="${t}" cy="${e}" r="${n}" fill="${i}" ${s}/>`,Et=(t,e,n,i,s,r="")=>ot(`M${t} ${e}h${n}v${i}h${-n}z`,s,r),Xi='stroke="none"',_s=(t,e,n=2)=>`<path d="${t}" fill="none" stroke="${e}" stroke-width="${n}"/>`,el=(t,e,n,i)=>ot(`M${t} ${e}l${7*n} ${12*n}h${-3*n}l${6*n} ${11*n}h${-20*n}l${6*n} ${-11*n}h${-3*n}z`,i),zT={miami:{sky:"#ff9ccb",band:"#ff4f9a",art:Ai(68,42,19,"#ffd94a",Xi)+Et(10,54,100,40,"#2fb4f5")+_s("M66 60q4-3 8 0t8 0 8 0","#fff")+ot("M10 66q24-12 52 0v20H10z","#ffe2a0")+ot("M43 64q5-16 1-32l5-1q6 17 1 33z","#b9713a")+ot("M46 32q-15-12-23 4 12-5 23-4zM46 32q-13-1-14 14 6-11 14-14zM46 32q1-17 17-14-5 10-17 14zM46 32q17-9 21 8-10-7-21-8zM46 32q11 3 9 16-6-10-9-16z","#37c25a")},tokyo:{sky:"#bfe6ff",band:"#ff4450",art:ot("M12 70l36-46q12-6 24 0l36 46z","#7f8fd8")+ot("M39 36l9-12q12-6 24 0l9 12-8-2-5 6-8-6-8 6-5-6z","#fff")+Et(10,60,100,30,"#7ed36a")+Et(40,40,7,30,"#ff4450")+Et(73,40,7,30,"#ff4450")+Et(36,46,48,6,"#ff4450")+ot("M28 31q32 8 64 0l-3 10H31z","#e02c3c")},paris:{sky:"#ffc27a",band:"#3f7dff",art:Ai(84,28,8,"#fff3c4",Xi)+Et(10,61,100,30,"#7ed36a")+ot("M57 14h6l3 24 6 14 9 14H69q-9-14-18 0H39l9-14 6-14z","#a8683c")+ot("M49 46h22l2 6H47zM54 33h12l1 5H53z","#d9955a")+Ai(26,61,9,"#37b558")+Ai(95,61,9,"#37b558")},alps:{sky:"#8fdcff",band:"#31b562",art:ot("M8 72l28-44 18 26 16-34 40 52z","#8d9fd0")+ot("M27 42l9-14 9 13-5 4-4-4-4 5zM62 37l8-17 13 17-6 5-6-5-5 5z","#fff")+Et(10,62,100,30,"#7ed36a")+Et(50,52,22,18,"#c5803f")+ot("M44 54l17-13 17 13z","#ff5a4e")+Et(57,57,8,7,"#ffe27a")+el(30,44,1,"#2f9d57")+el(92,46,.95,"#2f9d57")},dubai:{sky:"#ffd66b",band:"#ff8a1f",art:Ai(30,26,8,"#fff6cf",Xi)+Et(10,62,100,30,"#f6bd72")+Et(76,40,14,30,"#8f7bff")+Et(88,48,12,22,"#6cc6ff")+ot("M56 70V44l4-4V30l3-3V12l3 15 3 3v10l4 4v26z","#4bc4f2")+_s("M65 40v26M60 48v18M70 48v18","#fff",1.6)+ot("M26 70q0-26 22-36 0 20-4 36z","#fff")+_s("M31 58h14M36 48h11","#4bc4f2")},rome:{sky:"#ffab7c",band:"#e2523c",art:Ai(92,24,8,"#fff0b8",Xi)+Et(10,62,100,30,"#8ed068")+ot("M27 68V34q33-14 66 0v11l-8 4v19z","#f6cf8f")+_s("M27 47q33-9 60 0",js,2)+[33,45,57,69].map(t=>ot(`M${t} 68v-9q4.500-6 9 0v9zM${t} 43v-3q4.500-5 9 0v2z`,"#8c4f3a",'stroke-width="1.600"')).join("")},london:{sky:"#c3cffa",band:"#d93345",art:ot("M20 32q3-8 11-5 8-6 12 4 7 1 4 6H20z","#fff",Xi)+Et(10,62,100,30,"#8a93b5")+Et(20,48,27,20,"#e8b65a")+ot("M64 12l9 16H55zM55 28h18v42H55z","#f0c263")+Ai(64,38,6,"#fff")+_s("M64 34.500v3.500h3",js,1.6)+ot("M76 46h30q3 0 3 3v20H76z","#f0323f")+Et(80,50,6,5,"#d5f1ff",'stroke-width="1.500"')+Et(89,50,6,5,"#d5f1ff",'stroke-width="1.500"')+Et(98,50,6,5,"#d5f1ff",'stroke-width="1.500"')+Et(80,59,24,5,"#d5f1ff",'stroke-width="1.500"')},sydney:{sky:"#6fd0ff",band:"#1f8fe8",art:_s("M12 58q48-50 96 0",js,7)+_s("M12 58q48-50 96 0","#9aa8cc",3)+_s("M10 56h100",js,3)+Et(10,62,100,30,"#2f8df0")+ot("M28 63q2-20 18-29 5 15-1 29zM46 63q3-26 23-36 5 19-3 36zM67 63q4-17 21-25 2 14-3 25z","#fff")+Et(24,61,70,6,"#e8b98c")},singapore:{sky:"#6a55dc",band:"#12b5a5",art:Ai(34,24,1.4,"#fff",Xi)+Ai(84,20,1.4,"#fff",Xi)+Ai(60,16,1.2,"#fff",Xi)+Et(10,62,100,30,"#2f8df0")+ot("M45 34l-2 34h11V34zM60 34v34h11l-1-34zM76 34l2 34h11l-4-34z","#ffe08a")+_s("M45 44h8M44 52h9M61 44h9M61 52h9M78 44h8M79 52h8","#ff9d3c",1.8)+ot("M37 30q28 5 58-4-4 11-14 11H45q-6 0-8-7z","#fff")+ot("M26 68l2-20q-10 0-13-9 13 4 30 0-3 9-12 9l2 20z","#ff6fb5")},mumbai:{sky:"#ffbe55",band:"#ff7a1a",art:Ai(60,28,15,"#fff0b0",Xi)+Et(10,63,100,30,"#35a9e8")+ot("M34 68V36h52v32H73V54q-13-15-26 0v14z","#f3bd74")+Et(31,34,58,5,"#ffd899")+ot("M36 34v-8q4-8 8 0v8zM76 34v-8q4-8 8 0v8zM51 34q9-15 18 0z","#ffd899")+ot("M38 68V55q3-5 6 0v13zM76 68V55q3-5 6 0v13z","#8c4f3a",'stroke-width="1.600"')},amsterdam:{sky:"#9fe3ff",band:"#ff6a2b",art:ot("M24 68V38l5-4v-5h12v5l5 4v30z","#ff6f61")+ot("M47 68V30l4-3q2-9 10-9t10 9l4 3v38z","#ffd04a")+ot("M76 68V38l10-13 10 13v30z","#4fb0ff")+[[29,42],[38,42],[29,52],[38,52],[53,36],[64,36],[53,47],[64,47],[81,42],[88,42],[81,52],[88,52]].map(([t,e])=>Et(t,e,5,6,"#fff",'stroke-width="1.500"')).join("")+Et(10,63,100,30,"#2f8df0")},santorini:{sky:"#ffc3dc",band:"#2a6cf0",art:Et(10,52,100,40,"#38b6f5")+ot("M8 74V58l24-4 44-6 36 10v20z","#d9a27a")+Et(66,44,26,26,"#fff")+Et(28,48,20,22,"#fff")+Et(44,40,26,30,"#fff")+ot("M43 40q0-17 14-17t14 17z","#2a6cf0")+_s("M57 23v-8M53.500 18h7",js,2.4)+ot("M53 70V56q4-6 8 0v14z","#2a6cf0")+Et(75,51,7,7,"#2a6cf0")+Et(33,55,7,7,"#2a6cf0")+Ai(89,66,6,"#ff5aa5")},vancouver:{sky:"#a5ecdc",band:"#d93345",art:ot("M8 66l24-34 14 16 18-30 24 32 8-8 16 24z","#7da2d6")+ot("M55 32l9-14 10 14-5 4-5-4-4 4z","#fff")+Et(10,60,100,30,"#2f9fe8")+el(28,34,1.2,"#239158")+el(92,36,1.15,"#239158")+el(76,46,.8,"#37b86c")+ot("M41 58q18 6 36 0-3 9-10 9H51q-7 0-10-9z","#ff4450")},rio:{sky:"#ffe173",band:"#1faa59",art:Et(10,56,100,40,"#2fb4f5")+ot("M66 68q2-34 16-34 12 0 16 34z","#3fae62")+ot("M14 70q12-4 22-24 6-9 13 0 8 18 21 24z","#57c86e")+ot("M39 44V30H26v-6l13-1q-1-9 4-9t4 9l13 1v6H47v14z","#fff")+ot("M8 72q50-12 104 0v14H8z","#ffe9b0")},norway:{sky:"#34418f",band:"#7a4dff",art:ot("M10 34q22-22 46-10t54-14v14q-30 22-54 12T10 48z","#58e6a0",Xi)+ot("M10 28q20-14 40-8l-2 5Q28 22 10 38z","#a4f7c4",Xi)+ot("M8 68l28-34 18 24 22-30 36 40z","#6f82c9")+ot("M29 43l7-9 7 9-4 3-3-3-3 4zM68 39l8-11 9 11-4 4-5-4-4 4z","#fff")+Et(10,62,100,30,"#2a7fd8")+Et(48,52,22,15,"#f0323f")+ot("M44 54l15-12 15 12z","#fff")+Et(55,57,8,6,"#ffe27a")}},Yg=['<circle cx="60" cy="43" r="38"/>','<rect x="14" y="7" width="92" height="72" rx="13"/>','<path d="M60 4l42 20q4 2 4 6v26q0 4-4 6L60 82 18 62q-4-2-4-6V30q0-4 4-6z"/>','<path d="M34 6h52l20 20v34L86 80H34L14 60V26z"/>','<path d="M60 4q18 8 44 6 4 48-44 72Q12 58 16 10q26 2 44-6z"/>'];let HT=0;function Uv(t,e){const{sky:n,band:i,art:s}=zT[t.id],r=Yg[e%Yg.length],a=`st${HT++}`,o=t.city.toUpperCase(),l=o.length>11?10.5:o.length>8?13:15,c=Math.min(114,o.length*l*.67+18);return`<svg class="stamp" viewBox="0 0 120 100" style="rotate:${[-5,4,-3,5,-4,3,4][(e*5+1)%7]}deg" role="img" aria-label="${t.city} stamp"><clipPath id="${a}">${r}</clipPath><g fill="${js}" stroke="${js}" stroke-width="9" stroke-linejoin="round">${r}</g><g fill="${n}">${r}</g><g clip-path="url(#${a})" stroke="${js}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${s}</g><g fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round">${r}</g><rect x="${60-c/2}" y="69" width="${c}" height="24" rx="7" fill="${i}" stroke="${js}" stroke-width="3"/><path d="M${60-c/2+7} 73.500h${c-14}" stroke="#ffffff70" stroke-width="3" stroke-linecap="round"/><text x="60" y="${81+l*.36}" text-anchor="middle" font-size="${l}">${o}</text></svg>`}const GT="surf",ii=Math.PI*2,ws=t=>261.63*2**(t/12);let Qd=7;const Ki=()=>(Qd=Qd*16807%2147483647,Qd/2147483647*2-1);function co(t,e,{secs:n=1.5,bright:i=.5,ring:s=1.4,pick:r=.14,damp:a=.5}={}){const o=new Float32Array(Math.floor(t*n)),l=t/e-a,c=Math.floor(l),f=l-c,u=.001**(1/(e*s)),h=new Float32Array(c);let d=0,p=0;for(let m=0;m<c;m++)d+=i*(Ki()-d),h[m]=d,p+=d;const x=Math.max(1,Math.floor(c*r));for(let m=0;m<o.length;m++){const g=v=>v>=0?o[v]:0,_=g(m-c),M=g(m-c-1),b=g(m-c-2),A=_*(1-f)+M*f,S=M*(1-f)+b*f;o[m]=(m<c?h[m]-p/c-(m>=x?h[m-x]-p/c:0):0)+u*((1-a)*A+a*S)}return o}const Ms=(t,e,n)=>{const i=new Float32Array(Math.floor(t*e));for(let s=0;s<i.length;s++)i[s]=n(s/t);return i},Kg=(t,e,n)=>{const i=co(t,ws(e),n);return[[7,.8],[12,.6]].forEach(([s,r])=>{const a=co(t,ws(e+s)*1.0015,n);for(let o=0;o<i.length;o++)i[o]+=a[o]*r}),i};function hf(t,e,n,i,s=95){let r=1e-6;for(const d of e)r=Math.max(r,Math.abs(d));const a=1-Math.exp(-ii*i/t),o=1-Math.exp(-ii*s/t),l=new Float32Array(e.length);let c=0,f=0,u=0,h=0;for(let d=0;d<e.length;d++){const p=e[d]/r*n,x=Math.tanh(p+.25)-.245;c+=a*(x-c),f+=a*(c-f),u+=a*(f-u),h+=o*(u-h),l[d]=u-h}return l}const Ov={twang:(t,e)=>co(t,ws(e),{bright:.75,ring:2.2,pick:.09,damp:.42}),clean:(t,e)=>co(t,ws(e),{bright:.4,ring:1.8,pick:.24}),bass:(t,e)=>{const n=co(t,ws(e),{secs:1.1,bright:.22,ring:1.5,pick:.2});let i=0;for(const s of n)i=Math.max(i,Math.abs(s));for(let s=0;s<n.length;s++)n[s]=n[s]/i+.7*Math.sin(ii*ws(e)*s/t)*Math.exp(-3*s/t);return n},power:(t,e)=>hf(t,Kg(t,e,{secs:1.9,ring:3.2,bright:.6,pick:.13}),5,3300),mute:(t,e)=>hf(t,Kg(t,e,{secs:.26,ring:.3,bright:.5,pick:.1}),5,2500),lead:(t,e)=>hf(t,co(t,ws(e),{secs:1.6,bright:.7,ring:4,pick:.12,damp:.4}),7,4200),grit:(t,e)=>hf(t,Ov.bass(t,e),2.2,1900,30),drum:t=>Ms(t,.36,e=>Math.tanh(2.2*Math.sin(ii*(50*e+4.6*(1-Math.exp(-e*42))))*Math.exp(-e*12))+Ki()*.5*Math.exp(-e*330)),crack:t=>{let e=0;return Ms(t,.42,n=>{const i=Ki();return e+=.5*(i-e),Math.tanh(1.7*((i-e*.6)*(.85*Math.exp(-n*24)+.16*Math.exp(-n*8))+(Math.sin(ii*196*n)+.6*Math.sin(ii*338*n))*.9*Math.exp(-n*24)))})},pulse:(t,e)=>Ms(t,.2,n=>{const i=ii*ws(e)*n;let s=0;for(let r=1;r<14;r++)s+=Math.sin(i*r)/r*Math.exp(-n*(9+r*5));return s*Math.min(1,n*400)}),kick:t=>Ms(t,.32,e=>Math.sin(ii*(48*e+5.2*(1-Math.exp(-e*34))))*Math.exp(-e*11)+Ki()*.25*Math.exp(-e*420)),snare:t=>{let e=0;return Ms(t,.3,n=>{const i=Ki();return e+=.55*(i-e),(i-e*.55)*.75*Math.exp(-n*19)+(Math.sin(ii*188*n)+.5*Math.sin(ii*331*n))*.65*Math.exp(-n*26)})},hat:t=>{let e=0;return Ms(t,.07,n=>{const i=Ki(),s=i-e;return e=i,s*Math.exp(-n*75)})},ride:t=>{let e=0;return Ms(t,.4,n=>{const i=Ki(),s=i-e;return e=i,s*.35*Math.exp(-n*26)+(Math.sin(ii*5230*n)+Math.sin(ii*6870*n)+Math.sin(ii*8110*n))*.12*Math.exp(-n*10)})},crash:t=>{let e=0;return Ms(t,1.6,n=>{const i=Ki(),s=i-e*.8;return e=i,s*Math.exp(-n*3.4)})},shake:t=>{let e=0;return Ms(t,.09,n=>{const i=Ki(),s=i-e;return e=i,s*Math.min(1,n*60)*Math.exp(-n*48)})},tom:(t,e)=>Ms(t,.4,n=>Math.sin(ii*(ws(e)*n+1.6*(1-Math.exp(-n*26))))*Math.exp(-n*9)+Ki()*.12*Math.exp(-n*160))},VT={kick:.78,bass:.8,twang:2.1,clean:1.4,power:1,mute:1,lead:1,grit:.9,drum:.95,crack:.9,pulse:1},WT=1.5,$T=.72,jd=new Map;function XT(t,e,n){const i=t.sampleRate,s=`${i}${e}${n??""}`;if(jd.has(s))return jd.get(s);const r=Ov[e](i,n),a=Math.min(400,r.length);let o=1e-6;for(const c of r)o=Math.max(o,Math.abs(c));for(let c=0;c<r.length;c++)r[c]/=o;for(let c=0;c<a;c++)r[r.length-1-c]*=c/a;const l=t.createBuffer(1,r.length,i);return l.getChannelData(0).set(r),jd.set(s,l),l}function qT(t,e){let n=!1,i=1;const s=t.createConvolver(),r=t.createGain(),a=t.sampleRate,o=t.createBuffer(2,Math.floor(a*1.3),a);for(let d=0;d<2;d++){const p=o.getChannelData(d);let x=0;for(let m=0;m<p.length;m++)x+=(.6-.45*(m/p.length))*(Ki()-x),p[m]=x*Math.exp(-5.2*m/p.length)}s.buffer=o,r.connect(s).connect(e);const l=t.createGain();l.connect(e);function c(d,p,x,m,{len:g,pan:_=0,wet:M=.12,bus:b=e,cut:A}={}){const S=XT(t,d,p);if(n)return;m*=(VT[d]||1)*i;const v=t.createBufferSource(),y=t.createGain();v.buffer=S;let P=y;if(y.gain.setValueAtTime(m,x),g&&(y.gain.setValueAtTime(m,x+g),y.gain.setTargetAtTime(0,x+g,.025)),A){const T=t.createBiquadFilter();T.type="bandpass",T.Q.value=2.2,T.frequency.setValueAtTime(A[0],x),T.frequency.exponentialRampToValueAtTime(A[1],x+(A[2]||.12)),v.connect(T).connect(y)}else v.connect(y);if(_&&t.createStereoPanner){const T=t.createStereoPanner();T.pan.value=_,y.connect(T),P=T}if(P.connect(b),M){const T=t.createGain();T.gain.value=M,P.connect(T).connect(r)}v.start(x),g&&v.stop(x+g+.2)}function f(d,p,x,m,g=900){if(n)return;const _=t.createBiquadFilter(),M=t.createGain();_.type="lowpass",_.frequency.value=g,M.gain.setValueAtTime(0,p),M.gain.linearRampToValueAtTime(m,p+.06),M.gain.setValueAtTime(m,p+x),M.gain.linearRampToValueAtTime(0,p+x+.15),_.connect(M).connect(l),M.connect(r);for(const b of d)for(const A of[-8,7]){const S=t.createOscillator();S.type="sawtooth",S.detune.value=A,S.frequency.value=ws(b),S.connect(_),S.start(p),S.stop(p+x+.2)}}const h={hit:c,pad:f,duck:(d,p)=>{n||(l.gain.setValueAtTime(.3,d),l.gain.linearRampToValueAtTime(1,d+p*3))}};return{strum:(d,p,x,m,g)=>{c("power",d,p,m,{len:x,bus:g,wet:.2}),c("power",d-12,p,m*.6,{len:x,bus:g,wet:0})},tempo:(d,p,x,m)=>{const g=th[d].bpm;return p==="chase"?g.chase+(g.fever-g.chase)*(m?1:.6*x):g[p]},play:(d,p,x,m,g,_,M,b=0)=>{const A=x%16,S=Math.floor(x/16)%16;i=p==="menu"?WT:$T,th[d][p](h,{n:x,s:A,bar:S,t:m,six:g,drive:_,wild:M,heat:b,soft:1-.12*(x*7%3)})},warm:(d,p)=>{const x=[];for(const g of["menu","chase"])for(let _=0;_<16;_++)x.push([g,_]);const m=()=>{const g=x.shift();if(g){n=!0;for(let _=0;_<16;_++)th[d][g[0]](h,{n:g[1]*16+_,s:_,bar:g[1],t:0,six:.1,drive:1,wild:!0,heat:1,soft:1});n=!1,p(m)}};p(m)}}}const Jg=(t,e,n)=>{for(const[i,s,r]of t||[])i===e&&n(s,r)},eo=[4,7,11],YT=[2,7,11],Zg=[4,9,12],KT=[4,9,13],Qg=[4,7,12],JT=[2,6,9],eh=[3,9,11],Qr={chords:[eo,eo,YT,KT,eo,eo,Qg,eh,Zg,Zg,eo,eo,Qg,JT,eh,eh],roots:[4,4,7,9,4,4,0,-1,9,9,4,4,0,2,-1,-1],lead:[[[0,-8,3],[3,-5,3],[6,-3,2],[8,-1,4],[12,-3,2],[14,-5,2]],[[0,-8,6],[8,-10,2],[10,-8,6]],[[0,-5,3],[3,-1,3],[6,2,2],[8,-1,4],[12,-5,2],[14,-1,2]],[[0,-3,6],[8,1,2],[10,-3,4],[14,-5,2]],[[0,-8,3],[3,-5,3],[6,-3,2],[8,-1,4],[12,-3,2],[14,-5,2]],[[0,4,6],[8,2,2],[10,-1,6]],[[0,0,3],[3,-1,3],[6,-3,2],[8,-5,4],[12,-8,2],[14,-5,2]],[[0,-1,6],[8,-9,2],[10,-6,2],[12,-1,4]]],roll:[[[0,9,8],[8,12,8]],[[0,12,4],[4,9,4],[8,4,4],[12,4,4]],[[0,7,8],[8,11,8]],[[0,9,4],[4,7,4],[8,4,8]],[[0,4,8],[8,7,8]],[[0,6,8],[8,9,8]],[[0,11,8],[8,15,8]],[[0,11,12]]]},ZT={bpm:{menu:104,chase:152,fever:170},chase({hit:t},{n:e,s:n,bar:i,t:s,six:r,drive:a,wild:o,heat:l,soft:c}){const f=Qr.roots[i],u=f>4?f-24:f-12,h=o||a>.45,d=i%8===7&&n>=12,p=i%4===3&&n>=14;if((e===0||n===0&&i%(h?4:8)===0)&&t("crash",void 0,s,.17),(n===0||n===8||n===10||h&&n===3)&&t("drum",void 0,s,n===3?.42:.62,{wet:0}),d?t("tom",[-12,-12,-17,-20][n-12],s,.46):n===4||n===12?t("crack",void 0,s,.42,{wet:.2}):(n===7||p)&&t("crack",void 0,s,.1,{wet:.05}),n%2===0?t(h?"ride":"hat",void 0,s,(n%4?.13:.17)*c,{pan:.25,wet:.04}):o&&t("hat",void 0,s,.07,{pan:.25,wet:0}),n%2===0&&t("grit",f-24+[0,0,0,0,0,0,7,10][n/2]*(h||n<12?1:0),s,.3*c,{len:r*1.75,wet:0}),h&&(n===0||n===6||n===12))for(const m of[-.55,.55])t("power",u,s+(m>0?.011:0),n?.1:.12,{len:r*(n===12?3:5),pan:m,wet:.08});else n%4!==1&&!(h&&n%6<3)&&t("mute",u,s,(n%4?.1:.15)*c,{pan:n%4===3?.45:-.45,wet:.04});(l>.6||o)&&t("pulse",4+(n%8===6?3:n%8===3?12:0),s,.09*Math.min(1,o?.8:(l-.6)*4)*c,{pan:n%2?.6:-.6,wet:.1});const x=(m,g,_)=>{t("lead",m,s,.17*_,{len:r*g,wet:.3,pan:.08}),t("twang",m,s,.12*_,{len:r*g,wet:.3,pan:-.15}),o&&t("lead",m+12,s,.09*_,{len:r*g,wet:.3,pan:-.3})};if(i<8)Jg(Qr.lead[i],n,(m,g)=>x(m,g,1));else for(const[m,g,_]of Qr.roll[i-8])n>=m&&n<m+_&&x(g,1.1,n%2?.5:n===m?.9:.68)},menu({hit:t},{s:e,bar:n,t:i,six:s,soft:r}){const a=Qr.chords[n],o=Qr.roots[n]-24,l=e%4===2?s*.3:0;if((e===0||e===10)&&t("kick",void 0,i,.28,{wet:0}),(e===4||e===12)&&t("snare",void 0,i,.08),e%2===0&&t("shake",void 0,i+l,.08*r,{pan:.3}),(e===0||e===6||e===8||e===14)&&t("bass",o+{0:0,6:7,8:0,14:7}[e],i,.2,{len:s*3,wet:0}),(e===0||e===8)&&a.forEach((c,f)=>t("clean",c,i+f*.035,.085,{wet:.25,pan:-.3,len:s*7})),n<8)Jg(Qr.lead[n],e,(c,f)=>t("twang",c+12,i,.12,{len:s*f,wet:.45,pan:.15}));else for(const[c,f,u]of Qr.roll[n-8])e===c&&t("clean",f,i,.15,{len:s*u,wet:.45,pan:.15})}},th={surf:ZT},Ft=44100,Fi=Math.PI*2;let $t=11;const zr=()=>($t=$t*16807%2147483647,$t/2147483647*2-1),Oa=()=>(zr()+1)/2,os=(t,e)=>t+(e-t)*Oa(),QT=(t,e)=>t*(e/t)**Oa(),Qn=t=>new Float32Array(Math.floor(Ft*t)),Gu=t=>Math.exp(-1/(Ft*t)),it=(t,e,n=1,i=0)=>{const s=Math.floor(i*Ft),r=Math.min(e.length,t.length-s);for(let a=0;a<r;a++)t[s+a]+=e[a]*n;return t},At=(t,e=1)=>{let n=1e-6;for(const i of t)n=Math.max(n,Math.abs(i));for(let i=0;i<t.length;i++)t[i]*=e/n;return t},Ri=(t,e)=>{for(let n=0;n<t.length;n++)t[n]=Math.tanh(t[n]*e);return t};function ki(t,e,n,i=.8){const s=new Float32Array(t.length),r=typeof n=="function";let a=0,o=0,l=0;const c=1/i;for(let f=0;f<t.length;f++){f%16===0&&(r||!f)&&(l=Math.tan(Math.PI*Math.min(18e3,r?n(f/Ft):n)/Ft));const u=(t[f]-(c+l)*o-a)/(1+l*(l+c)),h=l*u+o,d=l*h+a;o=l*u+h,a=l*h+d,s[f]=e==="low"?d:e==="high"?u:h*c}return s}const Fv=(t,e)=>{const n=Qn(t);for(let i=0;i<n.length;i++)n[i]=zr()*e(i/Ft);return n},on=(t,e,n,i,s)=>ki(Fv(t,s),e,n,i),Ti=(t,e,n,i)=>{const s=Qn(t);let r=0;for(let a=0;a<s.length;a++){const o=a/Ft;r+=(n+(e-n)*Math.exp(-o*28))/Ft,s[a]=Math.sin(Fi*r)*Math.exp(-o/i)*Math.min(1,o*900)}return s};function ji(t,e){const n=new Float32Array(t.length);for(const[i,s,r]of e){const a=Gu(s),o=2*a*Math.cos(Fi*i/Ft),l=-a*a,c=r*Math.sin(Fi*i/Ft);let f=0,u=0;for(let h=0;h<t.length;h++){const d=c*t[h]+o*f+l*u;u=f,f=d,n[h]+=d}}return n}const ga=(t,e,n,i)=>Array.from({length:t},()=>{const s=QT(e,n);return[s,i*(e/s)**.45*os(.6,1.4),os(.4,1)*(e/s)**.25]});function ri(t,e,n,{bend:i=2,tau:s=[.001,.005],from:r=0}={}){const a=Qn(t);for(let o=0;o<e;o++){const l=Oa()**i,c=Math.floor((r+l*n)*Ft),f=Gu(os(...s));let u=os(.25,1)*(1-.75*l);for(let h=c;u>.004&&h<a.length;h++)a[h]+=zr()*u,u*=f}return a}function Pp(t,e,n){const i=on(t,"high",4200,.7,s=>.5*Math.exp(-s/.028));for(let s=0;s<e;s++){const r=Oa()**1.7,a=Math.floor((.004+r*n)*Ft),o=os(.05,.3)*(1-.7*r);for(let l=0;l<3;l++){const c=os(2600,9800),f=os(.006,.045),u=Fi*c/Ft,h=Gu(f),d=Math.min(i.length-a,Math.floor(f*6*Ft));let p=o/(l+1);for(let x=0;x<d;x++)i[a+x]+=Math.sin(u*x)*p,p*=h}}return i}function es(t,e=.3){const n=ki(t,"low",1900,.6),i=t.slice();for(const[s,r]of[[.019,.5],[.037,.42],[.061,.36],[.097,.3],[.143,.22],[.211,.16],[.307,.1]])it(i,n,r*e,s);return i}const jT=(t,e=.06)=>{const n=Math.min(t.length,Math.floor(e*Ft));for(let i=0;i<n;i++)t[t.length-1-i]*=i/n;return t},gn=(t,e)=>At(jT(t,e)),jg=(t,e)=>{const n=Math.floor(e*Ft),i=t.slice(0,t.length-n);for(let s=0;s<n;s++){const r=s/n;i[s]=i[s]*Math.sqrt(r)+t[i.length+s]*Math.sqrt(1-r)}return At(i)},Bv=(t,e)=>{const n=new Float32Array(t.length*2);return n.set(t),n.set(t,t.length),At(e(n).slice(t.length))};function tl(t,e,n){const i=Qn(t),s=[[1,1],[1.073,.55],[1.52,.3]].map(([l,c])=>({r:l,v:c,p:Oa()}));let r=0,a=0;for(let l=0;l<i.length;l++){r+=6e-4*(zr()-r),a+=.03*(zr()-a);const c=e*(1+r*2.2+a*.35);let f=0;for(const u of s){u.p+=c*u.r/Ft;const h=u.p%1;f+=u.v*(Math.sin(Fi*h)+.5*Math.sin(Fi*2*h)+.28*Math.sin(Fi*3*h))}i[l]=f*(.55+2.4*Math.abs(a))*n(l/Ft)}const o=on(t,"band",e*2.1,1.1,l=>.9*n(l));return ki(it(i,o,.9),"high",420,.7)}function e1(t,e){const n=Math.round(Ft/t),i=new Float32Array(n*32),s=[1,.82,.94,.76];for(let a=0;a<32;a++){const o=a*n+Math.floor(Oa()*n*.03),l=s[a%4]*os(.92,1.05),c=n*.3;for(let f=0;f<n;f++){const u=f/c;i[(o+f)%i.length]+=l*(u*Math.exp(1-u*2.6)*1.5+zr()*e*Math.exp(-u*2.2))}}let r=0;for(const a of i)r+=a/i.length;for(let a=0;a<i.length;a++)i[a]-=r;return Bv(i,a=>{const o=ki(a,"low",700,.7);for(const[l,c,f]of[[96,2,.9],[210,2.4,.9],[430,2.6,.6],[860,2,.34],[1750,1.6,.2]])it(o,ki(a,"band",l,c),f);return Ri(At(o),1.9)})}function t1(t,e,n){const i=Qn(t),s=l=>620*(1480/620)**n(l*e/t%1);let r=0;for(let l=0;l<i.length;l++)r+=s(l/Ft)/Ft;const a=Math.round(r)/r;let o=0;for(let l=0;l<i.length;l++)o+=s(l/Ft)*a/Ft,i[l]=Math.tanh(3*Math.sin(Fi*o)+.8*Math.sin(Fi*2*o));return Bv(i,l=>{const c=ki(l,"band",1150,.8);return it(c,ki(l,"band",2500,1.6),.4),es(c,.55)})}const nh=t=>()=>{$t=101+t*977;const e=2.1,n=it(ri(e,70,.34),ri(e,5,.03,{tau:[.006,.016]}),2),i=Qn(e);return it(i,Ti(e,118,41+t*3,.13),1.5),it(i,At(on(e,"low",s=>260+2600*Math.exp(-s*16),.7,s=>Math.exp(-s/.085))),1.5),it(i,At(ji(n,ga(26,170+t*20,3400,.042))),1.25),it(i,At(ki(n,"band",1500,.5)),.75),Ri(i,1.5),it(i,At(Pp(e,60,.8)),.3,.02),it(i,At(ji(ri(e,13,1.1,{from:.32,bend:1.4}),ga(9,900,5200,.05))),.16),it(i,At(on(e,"band",700,.6,s=>(s>.12?Math.exp(-(s-.12)/.3):0)*(.6+.4*Math.abs(zr())))),.1),gn(es(i,.42),.3)},ih=t=>()=>{$t=311+t*613;const e=.95,n=it(ri(e,30,.13),ri(e,3,.015,{tau:[.005,.012]}),2),i=Qn(e);return it(i,Ti(e,135,52,.09),1.5),it(i,At(on(e,"low",s=>300+3e3*Math.exp(-s*26),.7,s=>Math.exp(-s/.05))),1.4),it(i,At(ji(n,ga(20,230,3800,.035))),1.15),Ri(i,1.6),it(i,At(Pp(e,22,.4)),.2,.01),gn(es(i,.32),.15)},n1=t=>()=>{$t=523+t*419;const e=.75,n=it(Fv(e,s=>(.35+.65*Math.abs(Math.sin(s*61+Math.sin(s*23)*2)))*Math.min(1,s*80)*Math.exp(-s/.13)*.5),ri(e,26,.24)),i=At(ji(n,ga(22,420,5200,.03)));return it(i,Ti(e,125,60,.07),1.1),it(i,At(on(e,"low",700,.7,s=>Math.exp(-s/.045))),.8),gn(es(Ri(i,1.4),.25),.15)},i1=t=>()=>{$t=401+t*733;const e=2.2,n=Ti(e,84+t*9,40,.17);it(n,At(on(e,"low",s=>130+1500*Math.exp(-s*13),.6,s=>Math.min(1,s*260)*(Math.exp(-s/.1)+.22*Math.exp(-s/.45)))),1.3),Ri(n,1.3);const i=Qn(e);for(let s=0;s<110;s++){const r=Oa(),a=Math.floor((.28+r*1.25)*Ft),o=Gu(os(7e-4,.0028));let l=os(.15,1)**2*Math.sin(Math.PI*(.12+.88*r));for(let c=a;l>.003&&c<i.length;c++)i[c]+=zr()*l,l*=o}return it(n,At(ki(ki(i,"high",900,.6),"low",6500,.6)),.36),gn(es(n,.6),.35)},kv={crash0:nh(0),crash1:nh(1),crash2:nh(2),smash0:ih(0),smash1:ih(1),smash2:ih(2),scrape0:n1(0),scrape1:n1(1),glass:()=>($t=71,gn(Pp(1.3,80,.75),.2)),steel:()=>{$t=91;const t=1.9,e=it(ri(t,6,.02,{tau:[.004,.012]}),ri(t,9,.35,{from:.16}),.45),n=At(ji(e,ga(24,74,1500,.24)));return it(n,Ti(t,92,36,.2),1.3),it(n,At(on(t,"low",900,.7,i=>Math.exp(-i/.07))),.9),gn(es(Ri(n,1.5),.45),.4)},blast:()=>{$t=131;const t=3,e=Ti(t,105,31,.36);return it(e,At(on(t,"low",n=>90+5200*Math.exp(-n*7),.6,n=>Math.min(1,n*400)*(Math.exp(-n/.16)+.42*Math.exp(-n/.75)))),2),it(e,At(on(t,"low",n=>150+60*Math.sin(n*9),.8,n=>Math.exp(-n/.8)*(.6+.4*Math.sin(n*17+Math.sin(n*5))))),.8),Ri(e,2.1),it(e,At(ji(ri(t,34,1.7,{from:.25,bend:1.3}),ga(12,500,4600,.04))),.14),gn(es(e,.5),.8)},land:()=>{$t=151;const t=.75,e=Ti(t,96,47,.11);return it(e,At(on(t,"low",420,.8,n=>Math.exp(-n/.06))),.7),it(e,At(ji(ri(t,12,.16),ga(12,240,2200,.022))),.35),it(e,At(tl(.2,760,n=>Math.min(1,n*90)*Math.exp(-n/.055))),.28,.02),gn(Ri(e,1.4),.15)},hit:()=>{$t=171;const t=1.7,e=Ti(t,88,38,.34);return it(e,At(on(t,"low",n=>120+1500*Math.exp(-n*20),.7,n=>Math.exp(-n/.09))),.7),gn(es(Ri(e,1.5),.5),.5)},chirp0:()=>($t=191,gn(tl(.2,830,t=>Math.min(1,t*120)*Math.exp(-t/.05)),.05)),chirp1:()=>($t=197,gn(tl(.2,960,t=>Math.min(1,t*120)*Math.exp(-t/.045)),.05)),skid:()=>($t=211,gn(tl(1.05,790,t=>Math.min(1,t*25)*(1-t/1.05)**.8*(.8+.2*Math.sin(t*31))),.15)),skidding:()=>($t=223,jg(tl(1.7,860,()=>1),.3)),low:()=>($t=241,e1(62,.3)),high:()=>($t=251,e1(128,.42)),tyres:()=>($t=261,jg(it(on(2.2,"low",520,.6,()=>1),on(2.2,"band",1300,.5,()=>.5)),.4)),turbo:()=>{$t=271;const t=1.15,e=on(t,"band",n=>500+2900*Math.min(1,n*2.6),1.1,n=>Math.min(1,n*22)*Math.exp(-n/.42));return At(e),it(e,At(on(t,"low",n=>240+500*Math.exp(-n*4),.9,n=>Math.min(1,n*60)*Math.exp(-n/.24))),.9),it(e,Ti(t,105,48,.12),.8),gn(Ri(e,1.3),.3)},pass:()=>{$t=281;const t=.5,e=.17,n=o=>1/(1+((o-e)/.055)**2),i=o=>1.22-.4/(1+Math.exp(-(o-e)*38)),s=At(on(t,"band",o=>1050*i(o)**2,.7,n));it(s,At(on(t,"low",380,.8,n)),.6);const r=Qn(t);let a=0;for(let o=0;o<r.length;o++){const l=o/Ft;a+=118*i(l)/Ft,r[o]=Math.tanh(2*Math.sin(Fi*a)+Math.sin(Fi*2*a+1))*n(l)}return it(s,r,.34),gn(s,.12)},blades:()=>{$t=291;const t=.576,e=Qn(t);for(let n=0;n<6;n++)it(e,it(At(on(.095,"low",540,1,i=>Math.min(1,i*160)*Math.exp(-i/.018))),Ti(.095,92,58,.03),.9),os(.85,1),n*.096);return it(e,on(t,"band",2900,5,()=>.12)),At(e)},wail:()=>t1(4.4,1,t=>t<.34?1-(1-t/.34)**2:(1-(t-.34)/.66)**1.25),yelp:()=>t1(1.2,4,t=>t<.42?t/.42:1-(t-.42)/.58),airhorn:()=>{const e=Qn(.34);let n=0,i=0;for(let s=0;s<e.length;s++){const r=s/Ft,a=1-.12*Math.exp(-r*60);n+=233*a/Ft,i+=294*a/Ft,e[s]=(2*(n%1)-1+(2*(i%1)-1))*Math.min(1,r*70)*Math.min(1,(.34-r)*24)}return gn(es(Ri(it(ki(e,"band",620,.7),ki(e,"band",1900,1.2),.6),2.4),.4),.03)},radio:()=>{$t=311;const t=.95,e=on(t,"band",1500,.7,n=>(n<.3?Math.min(1,n*200):n>.55&&n<.72?.8:.02)*(.7+.3*Math.sin(n*130)));At(e);for(const n of[.34,.44]){const i=Qn(.07);for(let s=0;s<i.length;s++)i[s]=Math.sin(Fi*1180*s/Ft)*Math.min(1,s/90,(i.length-s)/90);it(e,i,.4,n)}return gn(Ri(e,1.5),.05)},firework0:i1(0),firework1:i1(1),clink:()=>{$t=331;const t=Qn(.42);t[0]=1,t[Math.floor(.034*Ft)]=.6;const e=ji(t,[[3140,.05,.8],[4420,.07,1],[6510,.05,.7],[8230,.035,.5],[10400,.02,.3]]);return gn(it(At(e),on(.42,"high",5e3,.7,n=>Math.exp(-n/.002)),.4),.1)},crate:()=>{$t=371;const t=Qn(.75);for(const[n,i]of[[0,1],[.29,.5],[.52,.18]])it(t,ri(.2,4,.02,{tau:[.001,.003]}),i,n);const e=At(ji(t,[[165,.05,1],[272,.04,.9],[430,.03,.7],[690,.02,.45],[1040,.012,.25]]));return it(e,Ti(.75,105,55,.06),.5),gn(es(e,.2),.2)},latch:()=>{$t=341;const t=Qn(.12);return it(t,ri(.12,1,.001,{tau:[.001,.0012]})),it(t,ri(.12,1,.001,{tau:[.001,.0012]}),.55,.022),gn(At(ji(t,[[1150,.006,1],[2300,.005,.8],[3700,.004,.6],[320,.012,.7]])),.02)},bolt:()=>{$t=351;const t=ri(.6,3,.012,{tau:[.001,.003]}),e=At(ji(t,[[410,.05,.7],[1130,.06,.8],[1870,.07,1],[2960,.06,.7],[4610,.05,.5]]));return it(e,Ti(.6,120,55,.07),.9),gn(es(e,.25),.15)}},sh=new Map;function zv(t){return sh.has(t)||sh.set(t,kv[t]()),sh.get(t)}const eR=["latch","low","high","tyres","wail","yelp","chirp0","chirp1","skidding","pass","clink","crash0"];function tR(t){const e=[...new Set([...eR,...Object.keys(kv)])],n=()=>{const i=e.shift();i&&(zv(i),t(n))};t(n)}let st,pl,di,If,fo,vu,Rl,b0,Hv=!1,Gv=!0;const Vv=.85,Wv=.36,nR={seen:2.2,fill:1.8,good:1.6,hair:1.4,whoosh:1.2},iR=t=>261.63*2**(t/12);function sR(t){st=t,bs=ml=Uf=null,Nf.clear(),pl=Ps(Hv?0:Vv);const e=st.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.16;const n=Ps(.8);pl.connect(e).connect(n).connect(st.destination),di=Ps(1),di.connect(pl),fo=st.createBiquadFilter(),fo.type="lowpass",fo.frequency.value=18e3,vu=Ps(1),Rl=Ps(1),If=Ps(Gv?Wv:0),If.connect(fo).connect(vu).connect(Rl).connect(pl),uc=qT(st,If),b0=st.createBuffer(1,st.sampleRate,st.sampleRate);const i=b0.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1}const Ps=t=>{const e=st.createGain();return e.gain.value=t,e},fc=(t,e,n=.8)=>{const i=st.createBiquadFilter();return i.type=t,i.frequency.value=e,i.Q.value=n,i};function _u(){if(st){st.state==="suspended"&&st.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(sR(new t),uc.warm(Dp,qv),xa=st.currentTime+.1,setInterval(()=>{document.hidden||st.state!=="running"?xa=st.currentTime+.1:oR(st.currentTime+.22)},60))}function Lp(t){Hv=t,st&&pl.gain.setTargetAtTime(t?0:Vv,st.currentTime,.02)}function $v(t){Gv=t,st&&If.gain.setTargetAtTime(t?Wv:0,st.currentTime,.05)}function qi(t,e,n){Rl.gain.cancelScheduledValues(t),Rl.gain.setTargetAtTime(e,t,.02),Rl.gain.setTargetAtTime(1,t+n,.25)}const Nf=new Map,s1={},rR=()=>tR(qv);function Xv(t){if(!Nf.has(t)){const e=zv(t),n=st.createBuffer(1,e.length,Ft);n.getChannelData(0).set(e),Nf.set(t,n)}return Nf.get(t)}function ut(t,e,n,{rate:i=1,cut:s,pan:r,len:a}={}){const o=st.createBufferSource(),l=Ps(n*Ca);o.buffer=Xv(t),o.playbackRate.value=i;let c=o;if(s){const f=fc("lowpass",s,.7);c.connect(f),c=f}if(c.connect(l),c=l,r&&st.createStereoPanner){const f=st.createStereoPanner();f.pan.setValueAtTime(r[0],e),f.pan.linearRampToValueAtTime(r[1],e+o.buffer.duration/i),l.connect(f),c=f}a&&(l.gain.setValueAtTime(n*Ca,e+a),l.gain.setTargetAtTime(0,e+a,.03)),c.connect(di),o.start(e),a&&o.stop(e+a+.3)}const to=(t,e,n,i,s={})=>{let r=Math.floor(Math.random()*e);r===s1[t]&&(r=(r+1)%e),s1[t]=r,ut(t+r,n,i,{...s,rate:(s.rate||1)*(.94+Math.random()*.12)})};function Cr(t,e){const n=st.createBufferSource(),i=Ps(0);return n.buffer=Xv(t),n.loop=!0,n.connect(i).connect(e),n.start(),{s:n,g:i}}function ua(t,e,n,i,{type:s="sine",to:r,cut:a,q:o,up:l=.004,hold:c=0,bus:f=di,twin:u=0,pan:h}={}){f===di&&(i*=Ca);const d=st.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(i,e+l),c>l&&d.gain.setValueAtTime(i,e+c),d.gain.exponentialRampToValueAtTime(1e-4,e+Math.max(n,l+.02));let p=d;if(a){const x=fc("lowpass",a[0],o);x.frequency.setValueAtTime(a[0],e),x.frequency.exponentialRampToValueAtTime(a[1],e+n),d.connect(x),p=x}if(h&&st.createStereoPanner){const x=st.createStereoPanner();x.pan.value=h,p.connect(x),p=x}p.connect(f);for(const x of u?[-u,u]:[0]){const m=st.createOscillator();m.type=s,m.detune.value=x,m.frequency.setValueAtTime(t,e),r&&m.frequency.exponentialRampToValueAtTime(r,e+n),m.connect(d),m.start(e),m.stop(e+n+.03)}}function ni(t,e,n,i,{type:s="bandpass",to:r,q:a=.8,up:o=.002,bus:l=di,pan:c}={}){l===di&&(i*=Ca);const f=st.createBufferSource(),u=fc(s,t,a),h=st.createGain();f.buffer=b0,f.loop=!0,u.frequency.setValueAtTime(t,e),r&&u.frequency.exponentialRampToValueAtTime(r,e+n),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i,e+o),h.gain.exponentialRampToValueAtTime(1e-4,e+Math.max(n,o+.02)),f.connect(u).connect(h);let d=h;if(c&&st.createStereoPanner){const p=st.createStereoPanner();p.pan.value=c,h.connect(p),d=p}d.connect(l),f.start(e,Math.random()*.8),f.stop(e+n+.03)}let uc,Dp=GT,y0=0,xa=0,Cl="menu",Ip=0,Np=!1,r1="";const aR=()=>uc.tempo(Dp,Cl,Ip,Np);function oR(t){for(;xa<t;){const e=60/aR()/4;uc.play(Dp,Cl,y0,xa,e,Ip,Np,Jv),y0++,xa+=e}}const qv=t=>setTimeout(t,15);function lR(t){if(!st||t===r1)return;const e=st.currentTime,n=t==="chase"||t==="won"||t==="learn"||t==="paused"&&Cl==="chase"?"chase":"menu";r1=t,n!==Cl&&(Cl=n,y0=0,xa=Math.max(xa,e+(t==="bust"?1.6:.02))),fo.frequency.cancelScheduledValues(e),fo.frequency.setTargetAtTime({paused:420,bust:520,learn:750}[t]||18e3,e,t==="chase"?.35:.12),vu.gain.cancelScheduledValues(e),vu.gain.setTargetAtTime({paused:.4,bust:.6,won:.5}[t]||1,e,t==="won"?.4:.15)}const Mu=t=>{Np=t},Yv=t=>{Ip=t};let Uf;const cR=[9,17,26,42];function Kv(t,e){if(!st)return;const n=st.currentTime;if(!Uf){const u=fc("lowpass",900,.8),h=Ps(0);u.connect(h).connect(di),Uf={tone:u,all:h,low:Cr("low",u),high:Cr("high",u),road:Cr("tyres",di),skid:Cr("skidding",di),gear:0,shift:0}}const i=Uf,s=cR;let r=i.gear;for(;r<3&&t>s[r];)r++;for(;r>0&&t<s[r-1]*.8;)r--;r!==i.gear&&(r>i.gear&&(i.shift=n+.11),i.gear=r);const a=Math.min(1.25,t/s[r]),o=52+108*a,l=Math.min(1,Math.max(0,(o-70)/60)),c=n<i.shift?.35:1,f=t>0?1:0;i.low.s.playbackRate.setTargetAtTime(o/62,n,.05),i.high.s.playbackRate.setTargetAtTime(o/128,n,.05),i.low.g.gain.setTargetAtTime(Math.cos(l*1.45)*.9,n,.05),i.high.g.gain.setTargetAtTime(Math.sin(l*1.45)*.8,n,.05),i.tone.frequency.setTargetAtTime(420+1500*a*c,n,.04),i.all.gain.setTargetAtTime(f*c*(.15+.08*a),n,.035),i.road.g.gain.setTargetAtTime(f*Math.min(1,t/40)*.07,n,.1),i.skid.s.playbackRate.setTargetAtTime(.92+e*.3,n,.04),i.skid.g.gain.setTargetAtTime(e>.05?e*.14:0,n,.025)}let bs,Jv=0;function Zv(t,e=1){if(Jv=t,!st||!t&&!bs)return;const n=st.currentTime;if(!bs){const s=fc("lowpass",600,.6),r=Ps(0);s.connect(r).connect(di),bs={far:s,all:r,slow:Cr("wail",s),fast:Cr("yelp",s)}}const i=t>.72?1:0;bs.all.gain.setTargetAtTime(t*t*.15,n,.12),bs.far.frequency.setTargetAtTime(500+5200*t*t,n,.15),bs.slow.g.gain.setTargetAtTime(1-i,n,.06),bs.fast.g.gain.setTargetAtTime(i,n,.06);for(const s of[bs.slow,bs.fast])s.s.playbackRate.setTargetAtTime(e,n,.15)}let no=null;function Vu(t){if(!st||t===!!no)return;const e=st.currentTime;if(!t){no.g.gain.setTargetAtTime(0,e,.15),no.s.stop(e+1),no=null;return}no=Cr("wail",di),no.g.gain.setTargetAtTime(.07,e,.4)}let ml;function fR(t){!st||!t&&!ml||(ml||(ml=Cr("blades",di)),ml.g.gain.setTargetAtTime(t*.42,st.currentTime,.15))}function bu({hz:t,beeps:e}){if(!st)return;let n=st.currentTime+.001;for(const i of e){for(const s of t)Qv(s,n,i,.07);n+=i+.07}}const Qv=(t,e,n,i,s,r=t)=>{ua(t,e,n+.05,i,{type:"sawtooth",to:r,twin:5,up:.012,hold:n,cut:[3e3,2600],pan:s}),ua(t*2,e,n+.05,i*.4,{type:"square",to:r*2,up:.012,hold:n,cut:[2600,2200],pan:s})},pf=(t,e,n,i,s,r)=>t.forEach((a,o)=>ua(iR(a),e+o*n,i,s,r)),nl=(t,e,n,i)=>uc.strum(e,t,n,i*Ca,di),mf={type:"triangle"},rh={click:t=>ut("latch",t,.5),wonky:t=>{ut("latch",t,.4,{rate:.6}),ut("latch",t+.09,.35,{rate:.5})},good:t=>pf([14,21],t,.07,.3,.1,mf),perfect:t=>{ut("bolt",t,.5),pf([14,21,26],t+.04,.06,.4,.09,mf)},fill:(t,e)=>ut("latch",t,.16,{rate:1+e*.05}),star:(t,e)=>{ut("hit",t,.45,{rate:1.3}),pf([[14,19,26],[14,23,31],[19,26,35]][e%3],t+.02,.035,.45,.09,mf)},unlock:t=>{qi(t,.45,1.5),ni(300,t,.5,.2,{to:2600,up:.42}),ut("hit",t+.5,.42),ut("bolt",t+.5,.25),nl(t+.5,-20,.28,.2),nl(t+.82,-17,1.3,.24),pf([26,31,35,38],t+.95,.06,.5,.045,mf)},start:t=>{ut("skid",t,.2,{rate:1.08,len:.42}),ut("turbo",t+.05,.14,{rate:.85})},turn:t=>{to("chirp",2,t,.15),ni(700,t,.16,.3,{to:1900,q:1})},near:(t,e)=>{const n=Math.min(e,8),i=e%2?-1:1;ut("pass",t,.27+n*.018,{rate:.96+n*.045,pan:[i*.7,i*.35]}),ut("hit",t+.02,.05+n*.008,{rate:1.7,len:.12})},hair:t=>{qi(t,.45,.25),ut("pass",t,.7,{rate:.6,pan:[-.5,.5]}),ut("hit",t,.25,{rate:.85})},honk:(t,e)=>{const n=392+e%4*23,i=e%2?.45:-.45;for(const s of[1,1.22])Qv(n*s,t,.38,.042,i,n*s*.84)},coin:(t,e)=>ut("clink",t,.3,{rate:.9+e%12*.022}),jump:t=>{ut("turbo",t,.22,{rate:1.1}),ut("land",t,.24,{rate:1.25}),ni(350,t,.8,.4,{to:1500,up:.2,q:.6})},land:t=>{ut("land",t,.6),ut("chirp0",t+.04,.16,{rate:.9})},boost:t=>ut("turbo",t,.42),crash:t=>{qi(t,.12,1),to("crash",3,t,.8)},scrape:t=>{qi(t,.45,.25),to("scrape",2,t,.7)},slam:t=>{qi(t,.3,.5),to("smash",3,t,.9,{rate:.86}),ut("chirp1",t+.05,.2,{rate:.85})},glass:t=>ut("glass",t+.02,.3),smash:(t,e)=>to("smash",3,t,.5,{rate:1+Math.min(e,8)*.012}),box:(t,e)=>ut("crate",t,e?.42:.55,{rate:e?1.14:1}),thunk:t=>{qi(t,.35,.5),ut("steel",t,.95)},blast:t=>{qi(t,.08,1.6),ut("blast",t,1)},skid:t=>{qi(t,.25,.8),ut("skid",t,.42),ut("land",t+.62,.4,{rate:.9})},radio:t=>ut("radio",t+.95,.22),ram:t=>{ut("airhorn",t,.17,{len:.12}),ut("airhorn",t+.2,.19)},seen:(t,e)=>ua(1050+e*500,t,.05,.04+e*.04),locked:t=>{[0,.1,.2].forEach(e=>ua(1180,t+e,.06,.13)),ni(1900,t+.3,.85,.5,{to:320,up:.55,q:1.2})},heart:(t,e)=>{ua(74,t,.14,.6*e,{to:42}),ua(62,t+.17,.18,.5*e,{to:38})},smoke:(t,e)=>{const n=e?.7:1;[[0,300,950,.5,-.45],[.11,380,1250,.44,0],[.22,340,1100,.38,.4]].forEach(([i,s,r,a,o])=>ni(s,t+i*n,.42*n,a,{to:r,up:.17*n,q:.5,type:"lowpass",pan:o}))},clear:(t,e)=>{const n=e?.75:1;ni(1300,t,.6*n,.3,{to:300,up:.12*n,q:.5,type:"lowpass",pan:.2}),ni(1500,t+.08,.42*n,.06,{to:600,up:.1,q:.6,pan:-.2})},whoosh:t=>{qi(t,.5,.3),ut("pass",t,.65,{rate:.7,pan:[.5,-.5]}),ut("hit",t+.1,.4,{rate:1.1})},sprint:t=>{ni(400,t,.95,.4,{to:5e3,up:.85}),ut("hit",t+.95,.75),ut("turbo",t+.95,.35)},fever:t=>{qi(t,.35,.5),ni(300,t,.35,.5,{to:4e3,up:.3}),ut("hit",t+.33,.9),ut("turbo",t+.33,.6,{rate:.85}),nl(t+.33,-20,.9,.16)},cool:t=>{ni(2400,t,.6,.35,{to:260}),ut("chirp1",t+.1,.08,{rate:.8})},win:t=>{qi(t,.2,1.6),[[0,-17,.13],[.17,-17,.13],[.34,-15,.3],[.68,-12,1.4]].forEach(([e,n,i])=>{nl(t+e,n,i,.24),ut("bolt",t+e,.22)}),ut("hit",t+.68,.7),ni(5200,t+.68,1.3,.16,{type:"highpass"})},cheer:t=>{ut("hit",t,.85),ni(400,t,.5,.35,{to:5e3,up:.3}),ni(5200,t,1.6,.2,{type:"highpass"})},launch:(t,e)=>ni(900,t,.45,.32,{to:3200,up:.12,q:1.6,pan:e%2?.4:-.4}),burst:(t,e)=>to("firework",2,t,.32*e,{rate:1.12-.12*e}),lose:t=>{ut("hit",t,.42,{rate:.8}),nl(t+.02,-20,1.9,.1)}};let Ca=1;function qe(t,e=0,n){var i;st&&(Ca=nR[t]||1,(i=rh[t])==null||i.call(rh,st.currentTime+.001,e),Ca=1)}const uR="#1f2340",jv=6,Yl=t=>Math.max(0,Math.min(1,t)),dR=.27,hR=.4,pR=.52,mR=.78,e2=t=>()=>(t=t*16807%2147483647)/2147483647;function gR(t,e){const n=e2(9),i=Math.max(44,Math.sqrt(t*e)*.125),s=[];let r=0;for(let a=-i*.2;a<e+i*.7;a+=i*.92,r++)for(let o=-i*.2-r%2*i*.55;o<t+i*.8;o+=i*1.1){const l=o+(n()-.5)*i*.3,c=a+(n()-.5)*i*.25,f=Yl(l/t)*.6+(1-Yl(c/e))*.4;s.push({x:l,y:c,q:i*(.95+n()*.3),kind:Math.floor(n()*jv),born:f*.2+n()*.05,gone:f*.26+n()*.12,spin:(n()-.5)*1.6,sway:n()*6.3,lift:.6+n()*.9})}return{r:i,list:s}}function xR(t,e,n,i){const s=Yl((n-t.born)/dR),r=1-s,a=1+2.2*(s-1)**3+1.2*(s-1)**2,o=Yl((i-t.gone)/hR),l=o**1.5,c=Math.sin(n*6+t.sway);return{s:s<=0||o>=1?0:Math.max(0,a*(1+c*.045)*(1+.16*Math.sin(o*Math.PI))*(1-o**1.9)),x:t.x-r*r*e*1.5+(c*.06+l*1.5*t.lift)*e,y:t.y+r*r*e*1.1+(Math.cos(n*5+t.sway)*.06-l*1.1*t.lift)*e,turn:t.spin*(.5*n+o*.8-r*.7)}}function vR(t,e,n){const i=e.getContext("2d");let s="",r=0,a=[],o=[],l=1,c=0,f=-1,u=1,h=0,d=0,p=null;function x(){const M=innerWidth,b=innerHeight;if(s===`${M} ${b}`)return;s=`${M} ${b}`,l=Math.min(devicePixelRatio||1,1.5,Math.sqrt(12e5/(M*b))),e.width=Math.ceil(M*l),e.height=Math.ceil(b*l),{r,list:a}=gR(M,b);const A=e2(31),S=r*l*1.25,v=Math.ceil(S*2.4),y=v/2,P=Math.max(2.5,r*.05)*l;o=Array.from({length:jv},()=>{const L=Array.from({length:11},(k,B)=>{const z=B/11*Math.PI*2,K=S*(.93+A()*.11);return[y+Math.cos(z)*K,y+Math.sin(z)*K]}),D=L.map(([k,B])=>[y+(k-y)*.52-S*.13,y+(B-y)*.52-S*.19]),O=k=>{const B=document.createElement("canvas");B.width=B.height=v;const z=B.getContext("2d");return z.lineJoin="round",k(z),B},F=(k,B)=>{k.beginPath();for(const z of B)k.lineTo(...z);k.closePath()};return{dark:O(k=>{F(k,L),k.fillStyle=k.strokeStyle=uR,k.lineWidth=P*2,k.fill(),k.stroke()}),body:O(k=>{for(let B=0;B<11;B++){const z=(B+1)%11,K=Yl((((L[B][0]+L[z][0])/2-y)*.4+((L[B][1]+L[z][1])/2-y)*.9)/S+.15),W=Math.round(255-K*44*(.8+A()*.4));F(k,[L[B],L[z],D[z],D[B]]),k.fillStyle=k.strokeStyle=`rgb(${W},${Math.min(255,W+4)},255)`,k.lineWidth=1,k.fill(),k.stroke()}F(k,D),k.fillStyle="#fff",k.fill(),F(k,L),k.strokeStyle="#c9cef8",k.lineWidth=P*.5,k.stroke()})}})}function m(){i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e.width,e.height);const M=[];for(const b of a){const A=xR(b,r,c,f);A.s>.02&&M.push([b,A])}for(const b of["dark","body"])for(const[A,S]of M){const v=o[A.kind][b],y=S.s*A.q/(r*1.25),P=Math.cos(S.turn)*y,T=Math.sin(S.turn)*y;i.setTransform(P,T,-T,P,S.x*l,S.y*l),i.drawImage(v,-v.width/2,-v.height/2)}}function g(M){const b=Math.min(.034,Math.max(0,(M-h)/1e3))*u;h=M,c+=b,f>=0&&(f+=b),m(),f<0&&c>=pR&&(p==null||p(),p=null),f>mR?_():d=requestAnimationFrame(g)}function _(){cancelAnimationFrame(d),t.classList.remove("on","off"),f=-1}return{prepare:x,cover(M){return u=M?1.4:1,x(),cancelAnimationFrame(d),t.classList.remove("off"),t.classList.add("on"),f=-1,n?(c=9,m(),new Promise(b=>setTimeout(b,160))):(c=0,h=performance.now(),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e.width,e.height),d=requestAnimationFrame(g),new Promise(b=>{p=b,setTimeout(b,1500)}))},clear(){if(t.classList.replace("on","off"),n){setTimeout(_,260);return}f=0,h=performance.now()}}}let _R;const Up=t=>_R||(_R=Ev(t,wv({time:"day",weather:"clear"}))),MR={home:["#ff6fae","#ffb15c","#ffc98a"],garage:["#6a5cff","#3f8dff","#8fb6ff"],upgrades:["#ff9d52","#ffb765","#ffd59a"],passport:["#9a52ff","#6a4dff","#b58cff"],daily:["#9a52ff","#6a4dff","#b58cff"],settings:["#22b6f2","#3f7dff","#8fd6ff"],help:["#22b6f2","#3f7dff","#8fd6ff"],unlock:["#ffb52e","#ff6a3d","#fff0a8"]};function bR([t,e,n]){return Xn(512,512,i=>{const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,t),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,512,512);const r=i.createRadialGradient(256,270,10,256,270,230);r.addColorStop(0,`${n}cc`),r.addColorStop(1,`${n}00`),i.fillStyle=r,i.fillRect(0,0,512,512)})}function yR(){const t=new tn;t.setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3));const e=new en(t,new ks({transparent:!0,depthWrite:!1,uniforms:{at:{value:0}},vertexShader:"varying vec2 p; void main(){ p = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:"uniform float at; varying vec2 p; void main(){ float a = dFdy(p.y) / dFdx(p.x), u = (p.x * a - p.y * .52) / (.42 * clamp(a, .55, 1.)) - at, /* the same slant on every shape of screen */ d = abs(fract(u) - .5), w = fwidth(u); gl_FragColor = vec4(1., 1., 1., .06 * (1. - smoothstep(.25 - w, .25 + w, d))); }"}));return e.frustumCulled=!1,e.renderOrder=-1,e}const SR=.11;function Op(t,e){const n=new o0("#fff6e6",2.9),i=new o0("#cfd4ff",.9);n.position.set(-4,8,6),i.position.set(6,3,5),t.add(n,i,new _x("#ffffff","#a79ad0",1.7)),e&&(n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.radius=3,n.shadow.normalBias=.03,Object.assign(n.shadow.camera,{left:-5,right:5,top:5,bottom:-5,far:24}))}const ah=Math.PI-.85,t2="#1f2340",n2=(t,e)=>t.traverse(n=>{n.isMesh&&!n.material.transparent&&(n.material=e)});function wR(t){const e=new Lo,n=new In,i=ti(new Mb({color:"#3a1f5c",opacity:.34,depthWrite:!1}),30,30,0,.002,0);Op(e,!0),e.add(n,i),Fu(e,Up(t),.5);const s=yR();e.add(s);const r={},a=new Kt({color:t2});let o=0,l="",c=1.7,f=!1,u=null;const h=(d,p)=>{u=null,n.clear();const x=Xl(d.id,d.paint);p&&n2(x,a),c=new ds().setFromObject(x).max.y,n.add(x)};return{scene:e,high:()=>c,frame(d,p,x,m){const g=[d,p,x].map(P=>P.toFixed(3)).join();if((u==null?void 0:u.key)===g)return u;const _=n.children[0];let M=x,b=.8;if(!_)return{d:M,y:b};const A=new I,S=new wt,v=new wt,y=[];_.updateMatrixWorld(!0),v.copy(_.matrixWorld).invert(),_.traverse(P=>{if(!P.isMesh)return;const T=P.geometry.attributes.position;S.multiplyMatrices(v,P.matrixWorld);for(let L=0;L<T.count;L+=4){A.fromBufferAttribute(T,L).applyMatrix4(S);for(const D of[-.3,0,.3])y.push(A.y,A.z*Math.cos(ah+D)-A.x*Math.sin(ah+D))}});for(let P=0;P<7;P++){let T=9,L=-9;for(let D=0;D<y.length;D+=2){const O=y[D]-b,F=y[D+1],k=(O*.9707-F*.2402)/(M-F*.9707-O*.2402)/m;k<T&&(T=k),k>L&&(L=k)}M=Math.max(x,M*(L-T)/d),b+=((L+T)/2-p)*m*M}return u={key:g,d:M,y:b}},hide(d){f=d},show(d,p,x=!1){const m=d.id+x;(l!==m||p)&&(l=m,h(d,x),o=0)},update(d,p,x){o+=p?0:d;const m=s.material.uniforms.at;m.value=(m.value+(p?0:d*SR))%1,n.visible=i.visible=!(f&&x==="garage")&&["home","garage","upgrades","unlock"].includes(x),e.background=r[x]||(r[x]=bR(MR[x])),n.rotation.y=ah+Math.sin(o*.5)*.3-(x==="unlock"&&!p?5*Math.exp(-o*3.2):0);const g=p?0:Math.exp(-o*5)*Math.cos(o*16)*.12;n.scale.set(1+g*.6,1-g,1+g*.6)}}}const mn={m:"chrome"},Js={m:"trim"},il={m:"paint"},Kn=Math.PI/2,ER={engine(t){t.box(1.1,.9,1.7,"#7c7f86",0,-.35,0,.06,mn).box(.8,.3,1.5,"#3a3b40",0,-.9,0,.05,Js);for(const e of[-1,1]){t.box(.46,.62,1.6,"#8f9299",e*.5,.18,0,.05,{rz:-e*.6,...mn}).box(.4,.2,1.66,"#c23a2c",e*.74,.5,0,.06,{rz:-e*.6,...il});for(let n=0;n<4;n++)t.cyl(.09,.09,.62,"#b9bcc2",e*.92,-.12,-.6+n*.4,{rz:e*.9,...mn})}t.box(.5,.26,1.1,"#a5a8ae",0,.5,0,.05,mn).cyl(.52,.52,.24,"#d5d7db",0,.8,0,mn).cyl(.12,.12,.34,"#2a2b2f",0,.84,0,Js);for(const[e,n,i]of[[0,-.55,.34],[-.42,0,.22],[.42,.02,.2]])t.cyl(i,i,.14,"#2a2b2f",e,n,.95,{rx:Kn,...Js}).cyl(i*.6,i*.6,.18,"#c9ccd1",e,n,.96,{rx:Kn,...mn})},turbo(t){const e=new Du(.62,.32,12,28).toNonIndexed();t.add(e,"#c3c6cc",0,0,.35,mn).add(e,"#8a6a52",0,0,-.55,{s:[.92,.92,.92],...mn}).cyl(.4,.4,.9,"#55575d",0,0,-.1,{rx:Kn,...mn}),t.cyl(.46,.4,.5,"#d5d7db",0,0,.72,{rx:Kn,...mn}).cyl(.36,.36,.04,"#1c1d21",0,0,.97,{rx:Kn,...Js});for(let n=0;n<8;n++)t.box(.05,.3,.05,"#aeb1b7",Math.cos(n*.785)*.19,Math.sin(n*.785)*.19,.99,.01,{rz:n*.785-Kn,...mn});t.cyl(.27,.27,1,"#c3c6cc",.68,.5,.35,mn).cyl(.34,.34,.12,"#9a9da3",.68,.98,.35,mn).cyl(.25,.25,.9,"#8a6a52",-.62,-.4,-.55,mn).cyl(.33,.33,.12,"#6f5542",-.62,-.84,-.55,mn)},tyres(t){const e=(n,i,s,r)=>t.at(n,i,s,r,1,a=>{a.cyl(.88,.88,.56,"#1d1e22",0,0,0,{rx:Kn,...Js}).cyl(.6,.6,.6,"#c6c9ce",0,0,0,{rx:Kn,...mn}).cyl(.5,.5,.62,"#2a2b2f",0,0,0,{rx:Kn,...Js});for(let o=0;o<5;o++)a.box(.13,.52,.08,"#d9dbdf",Math.cos(o*1.257)*.28,Math.sin(o*1.257)*.28,.31,.02,{rz:o*1.257-Kn,...mn});a.cyl(.14,.14,.7,"#e3b432",0,0,.01,{rx:Kn,...il});for(let o=0;o<26;o++)a.box(.12,.08,.58,"#2b2c31",Math.cos(o*.2417)*.89,Math.sin(o*.2417)*.89,0,.01,{rz:o*.2417+Kn,...Js})});e(-.62,0,-.35,.5),e(.6,0,.35,.95)},bumper(t){t.box(3,.34,.26,"#c9ccd1",0,-.35,0,.08,mn).box(2.5,.12,.3,"#2a2b2f",0,-.35,.03,.02,Js);for(const e of[-1,1])t.box(.5,.34,.26,"#c9ccd1",e*1.62,-.35,-.16,.08,{ry:e*.6,...mn}).box(.16,.18,.9,"#55575d",e*.8,-.35,-.5,.03,mn).cyl(.08,.08,.95,"#e3b432",e*.75,.15,.02,il).cyl(.24,.24,.2,"#2a2b2f",e*.42,.12,.1,{rx:Kn,...Js}).cyl(.2,.2,.22,"#f3e6bd",e*.42,.12,.11,{rx:Kn,...il});t.cyl(.08,.08,1.6,"#e3b432",0,.6,.02,{rz:Kn,...il})}};function Of(t,e,n,i,s,r){return t.setPixelRatio(1),t.setSize(i,s,!1),n.aspect=i/s,n.updateProjectionMatrix(),Cp(t,e,n),r?null:t.domElement.toDataURL("image/jpeg",.86)}const a1=(t,e)=>Xn(64,200,n=>{const i=n.createLinearGradient(0,0,0,200);i.addColorStop(0,t),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,64,200)}),AR={common:["#c9f2ff","#8fdcff"],rare:["#e6d4ff","#c39bff"],premium:["#ffeaa6","#ffcf4d"]},oh=new Map,TR=new Kt({color:"#000000"}),lh=7;function i2(t,e){if(oh.has(e.id))return oh.get(e.id);const n=760,i=600,s=new Lo,r=new jn(20,1,1,60),a=Xl(e.id,e.paint);Fu(s,Up(t),.5),s.background=new Be("#1f2340"),Op(s),a.rotation.y=Math.PI-.85,s.add(a),a.traverse(U=>{U.isMesh&&U.material.transparent&&(U.visible=!1)});const o=new ds().setFromObject(a),l=o.max.y;r.position.set(0,3.6,13.4+Math.max(0,l-1.7)*3),r.lookAt(0,l*.46,0);const c=(U,J)=>{const pe=document.createElement("canvas");return pe.width=U,pe.height=J,pe},f=()=>{Of(t,s,r,n,i,!0);const U=c(n,i);return U.getContext("2d").drawImage(t.domElement,0,0,n,i),U},u=f();a.traverse(U=>{U.isMesh&&(U.material=TR)}),s.background=new Be("#ffffff");const h=f(),d=h.getContext("2d"),p=d.getImageData(0,0,n,i),x=p.data,m=x[0];let g=n,_=0,M=i,b=0,A=0,S=0,v=0;for(let U=0;U<x.length;U+=4){const J=Math.max(0,Math.min(1,(m-x[U])/(m-70)));if(x[U]=31,x[U+1]=35,x[U+2]=64,x[U+3]=J*255,J>.5){const pe=U/4%n,$=Math.floor(U/4/n);g=Math.min(g,pe),_=Math.max(_,pe),M=Math.min(M,$),b=Math.max(b,$),A+=pe,S+=$,v++}}d.putImageData(p,0,0);const y=u.getContext("2d");y.globalCompositeOperation="destination-in",y.drawImage(h,0,0);const P=lh+3,T=_-g+1+P*2,L=b-M+1+P*2,D=P-g,O=P-M,F=c(n,i),k=F.getContext("2d");k.drawImage(h,0,0),k.globalCompositeOperation="source-in",k.fillStyle="#fff",k.fillRect(0,0,n,i);const B=c(T,L),z=B.getContext("2d");for(let U=0;U<32;U++)z.drawImage(F,D+Math.cos(U*Math.PI/16)*lh,O+Math.sin(U*Math.PI/16)*lh);z.drawImage(h,D,O);const K=c(T,L);K.getContext("2d").drawImage(u,D,O);const W=c(T,L);W.getContext("2d").drawImage(h,D,O);const R={dark:B.toDataURL(),full:K.toDataURL(),mask:W.toDataURL(),ratio:T/L,x:(A/v+D)/T*100,y:(S/v+O)/L*100,low:P/L*100,high:100-P/L*100};return oh.set(e.id,R),R}function*RR(t){const e=new Lo,n=new jn(20,1,1,60),i={},s=new In;Fu(e,Up(t),.5),e.add(s),Op(e);const r=new Kt({color:t2}),a=Object.fromEntries(Object.entries(AR).map(([l,c])=>[l,a1(...c)]));s.add(Xl(Li[0].id,Li[0].paint)),yield v0(t,e,n);for(const l of Li){s.clear();const c=Xl(l.id,l.paint);c.rotation.y=Math.PI-.85,s.add(c),e.background=a[l.tier];const f=new ds().setFromObject(c).max.y;n.position.set(0,3.6,12.6+Math.max(0,f-1.7)*3),n.lookAt(0,f*.46,0),i[l.id]=Of(t,e,n,320,260),yield,n2(c,r),i[`${l.id}?`]=Of(t,e,n,320,260),yield}r.dispose();const o=a1("#ffffff","#dfe9f7");e.background=o,n.position.set(0,2.6,8.4),n.lookAt(0,.05,0);for(const[l,c]of Object.entries(ER)){s.clear();const f=new Si;c(f);const u=f.build();u.rotation.set(0,-.6,0),s.add(u),i[l]=Of(t,e,n,320,260),yield}return o.dispose(),Object.values(a).forEach(l=>l.dispose()),i}const CR=matchMedia("(prefers-reduced-motion: reduce)"),PR=420,o1=[["#ff4f8b","#c22a63"],["#ffd23f","#e09a10"],["#35c8ff","#1588cc"],["#5fdc6a","#2c9c46"],["#9a6bff","#6a3fd0"],["#ff8a3d","#cc5a18"],["#ffffff","#c8d2ee"]],LR=Array.from({length:10},(t,e)=>{const n=e*Math.PI/5-Math.PI/2,i=e%2?.46:1;return[Math.cos(n)*i,Math.sin(n)*i]});let ra,En,da=[],xo=0,S0=0,Zi=1;const zn=(t,e)=>t+Math.random()*(e-t);function s2(t){const e=Math.min(.04,Math.max(0,t-S0)/1e3),n=innerHeight;S0=t,En.setTransform(Zi,0,0,Zi,0,0),En.clearRect(0,0,innerWidth,n);let i=0;for(const s of da){if(s.t+=e,s.t<0){da[i++]=s;continue}if(s.y>n+60&&s.vy>0)continue;da[i++]=s;const r=Math.exp(-e*s.drag);s.vx*=r,s.vy=s.vy*r+(1-r)*s.fall,s.x+=(s.vx+Math.sin(s.t*s.sway+s.a0)*52)*e,s.y+=s.vy*e,s.a+=s.spin*e;const a=Math.min(1,s.t*9),o=Math.cos(s.t*s.flip+s.a0),l=Math.cos(s.a)*Zi*a,c=Math.sin(s.a)*Zi*a;if(En.fillStyle=s.ink[o<0?1:0],s.kind==="curl"){En.setTransform(l,c,-c,l,s.x*Zi,s.y*Zi),En.strokeStyle=s.ink[0],En.lineWidth=s.w*.42,En.lineCap="round",En.beginPath();for(let f=0;f<=30;f++){const u=Math.sin(f*.38+s.t*7)*s.w*.6,h=(f-15)*s.h*.42;f?En.lineTo(u,h):En.moveTo(u,h)}En.stroke();continue}if(En.setTransform(l,c,-c*o,l*o,s.x*Zi,s.y*Zi),s.kind==="paper")En.fillRect(-s.w/2,-s.h/2,s.w,s.h);else{if(En.beginPath(),s.kind==="dot")En.arc(0,0,s.w*.5,0,6.3);else for(const[f,u]of LR)En.lineTo(f*s.w*.85,u*s.w*.85);En.fill()}}da.length=i,i?xo=requestAnimationFrame(s2):Fp()}function Fp(){cancelAnimationFrame(xo),xo=0,da=[],ra&&(ra.hidden=!0)}function Uo(t=1,e=1){if(CR.matches)return;ra||(ra=document.getElementById("confetti")),En||(En=ra.getContext("2d"));const n=innerWidth,i=innerHeight;xo||(Zi=Math.min(devicePixelRatio||1,1.5),ra.width=n*Zi,ra.height=i*Zi,ra.hidden=!1);const s=Math.max(.8,Math.min(1.25,i/760)),r=Math.min(1,.55+n*i/16e5)*t,a=(o,l,c,f,u,h=2.2)=>{if(da.length>=PR)return;const d=Math.random(),p=d<.62?"paper":d<.76?"dot":d<.9?"star":"curl";da.push({kind:p,t:-o,x:l,y:c,vx:f,vy:u,drag:h,fall:i*zn(.2,.42),a:zn(0,6.3),a0:zn(0,6.3),spin:zn(-4,4),sway:zn(2,5),flip:zn(5,12),w:zn(8,15)*s,h:(p==="curl"?zn(3,4.6):zn(6,14))*s,ink:o1[Math.floor(Math.random()*o1.length)]})};for(const[o,l]of[[0,1],[.32,.7],[.7,.55]])for(const c of[1,-1])for(let f=0;f<36*r*l;f++){const u=zn(.95,1.4),h=i*zn(1.3,3);a(o+zn(0,.09),c>0?-8:n+8,i*.96,c*Math.cos(u)*h*Math.max(.8,n/i),-Math.sin(u)*h)}for(const[o,l,c]of[[.45,.24,.26],[.85,.76,.2]])for(let f=0;f<26*r;f++){const u=zn(0,6.3),h=Math.min(n,i)*zn(.4,1.5);a(o,n*l,i*c,Math.cos(u)*h,Math.sin(u)*h,3.4)}for(let o=0;o<70*r*e;o++)a(zn(.5,2.6),zn(0,n),-30,0,i*.4);xo||(S0=performance.now(),xo=requestAnimationFrame(s2))}addEventListener("resize",Fp);const vo={rise:.42,more:1.5,until:14,most:900},l1=[["#ffd23f","#fff6c8"],["#ff5fa2","#ffd6e8"],["#4fd8ff","#e2faff"],["#7dff8a","#efffe8"],["#ff8a3c","#ffe9b0"],["#c79bff","#ffffff"]],DR=matchMedia("(prefers-reduced-motion: reduce)"),li=(t,e)=>t+Math.random()*(e-t);let aa,Wt,Pl=1,_o=[],Mo=[],Ll=[],yu=0,w0=0,gl=0,sn=null,c1=-1;const IR={ball:t=>Array.from({length:t},()=>[li(0,6.28),Math.sqrt(li(.05,1))]),ring:t=>Array.from({length:t},(e,n)=>n%3?[n/t*6.28,1]:[li(0,6.28),li(.1,.45)]),star:t=>Array.from({length:t},(e,n)=>{const i=n/t*10,s=Math.floor(i),r=i-s,a=s%2?.45:1,o=s%2?1:.45,l=s*.6283-1.5708,c=l+.6283,f=Math.cos(l)*a*(1-r)+Math.cos(c)*o*r,u=Math.sin(l)*a*(1-r)+Math.sin(c)*o*r;return[Math.atan2(u,f),Math.hypot(f,u)]}),willow:t=>Array.from({length:t},()=>[li(0,6.28),li(.45,.9)])};function NR({x:t,y:e,big:n=1,kind:i}){let s;do s=Math.floor(Math.random()*l1.length);while(s===c1);c1=s,i||(i=["ball","ring","ball","star","willow"][Math.floor(Math.random()*5)]),_o.push({t:0,x0:innerWidth*(t+(.5-t)*.25),x:innerWidth*t,y:innerHeight*e,big:n,kind:i,ink:l1[i==="willow"?0:s]}),sn==null||sn.sound("launch",_o.length)}function UR(t){const e=Math.min(innerWidth,innerHeight*1.2)*.38*t.big,n=Math.min(vo.most-Mo.length,Math.round((t.kind==="star"?80:96)*Math.sqrt(t.big)));if(n>0)for(const[i,s]of IR[t.kind](n)){const r=e*s*3.1;Mo.push({t:0,x:t.x,y:t.y,vx:Math.cos(i)*r,vy:Math.sin(i)*r,life:t.kind==="willow"?li(1.7,2.4):li(1.05,1.6),drop:t.kind==="willow"?190:110,ink:t.ink[Math.random()<.72?0:1],w:li(3.6,6)*Math.max(.75,Math.min(1.2,innerHeight/760)),wink:li(18,34)})}Ll.push({t:0,x:t.x,y:t.y,size:e*.95,ink:t.ink[0]}),sn==null||sn.sound("burst",t.big)}function r2(t){const e=Math.min(.04,(t-w0)/1e3);if(w0=t,gl+=e,Wt.setTransform(Pl,0,0,Pl,0,0),Wt.clearRect(0,0,innerWidth,innerHeight),Wt.globalCompositeOperation="lighter",Wt.lineCap="round",sn&&!sn.on())return Kl();for(;sn!=null&&sn.queue.length&&sn.queue[0].at<=gl;)NR(sn.queue.shift());if(sn&&!sn.queue.length&&gl<vo.until){const s=sn.side=-sn.side;sn.queue.push({at:gl+li(.7,1.3)*vo.more,x:.5+s*li(.2,.4),y:li(.14,.42),big:li(.65,1)})}_o=_o.filter(s=>{s.t+=e;const r=Math.min(1,s.t/vo.rise),a=u=>{const h=1-(1-u)**2;return[s.x0+(s.x-s.x0)*h,innerHeight+10+(s.y-innerHeight-10)*h]},[o,l]=a(r),[c,f]=a(Math.max(0,r-.16));return Wt.globalAlpha=.95,Wt.strokeStyle=s.ink[1],Wt.lineWidth=6,Wt.beginPath(),Wt.moveTo(c,f),Wt.lineTo(o,l),Wt.stroke(),r<1?!0:(UR(s),!1)}),Ll=Ll.filter(s=>{s.t+=e;const r=s.t/.45;if(r>=1)return!1;const a=s.size*(.35+.65*r),o=Wt.createRadialGradient(s.x,s.y,0,s.x,s.y,a);return o.addColorStop(0,"#ffffff"),o.addColorStop(.25,s.ink),o.addColorStop(1,s.ink+"00"),Wt.globalAlpha=(1-r)*.75,Wt.fillStyle=o,Wt.fillRect(s.x-a,s.y-a,a*2,a*2),!0});const n=Math.exp(-3.1*e);let i=0;for(const s of Mo){s.t+=e;const r=s.t/s.life;if(r>=1)continue;Mo[i++]=s,s.vx*=n,s.vy=s.vy*n+s.drop*e,s.x+=s.vx*e,s.y+=s.vy*e;const a=.12;Wt.globalAlpha=(r<.55?1:(1-r)/.45)*(r>.5?.65+.35*Math.sin(s.t*s.wink):1),Wt.strokeStyle=s.ink,Wt.lineWidth=s.w*(1-.5*r),Wt.beginPath(),Wt.moveTo(s.x-s.vx*a,s.y-s.vy*a),Wt.lineTo(s.x,s.y),Wt.stroke(),r<.7&&(Wt.fillStyle="#ffffff",Wt.beginPath(),Wt.arc(s.x,s.y,s.w*.42,0,6.3),Wt.fill())}Mo.length=i,i||_o.length||Ll.length||sn!=null&&sn.queue.length?yu=requestAnimationFrame(r2):Kl()}function Kl(){cancelAnimationFrame(yu),yu=0,_o=[],Mo=[],Ll=[],sn=null,aa&&(aa.hidden=!0)}function OR({beats:t,finale:e,on:n,sound:i}){if(DR.matches)return;Kl(),aa||(aa=document.getElementById("sky")),Wt||(Wt=aa.getContext("2d")),Pl=Math.min(devicePixelRatio||1,1.5),aa.width=innerWidth*Pl,aa.height=innerHeight*Pl,aa.hidden=!1,gl=0;const s=[[.2,.3],[.8,.26],[.5,.16]],r=t.map((a,o)=>({at:Math.max(0,a-vo.rise),x:s[o%3][0],y:s[o%3][1],big:.85+.1*o,kind:["ball","ring","star"][o%3]}));if(e)for(const[a,o,l,c,f]of[[0,.14,.4,.9,"ring"],[.1,.86,.38,.9,"ring"],[.32,.3,.2,1,"ball"],[.42,.7,.18,1,"ball"],[.8,.5,.24,1.5,"willow"]])r.push({at:e-vo.rise+a,x:o,y:l,big:c,kind:f});r.sort((a,o)=>a.at-o.at),sn={queue:r,on:n,sound:i,side:1},w0=performance.now(),yu=requestAnimationFrame(r2)}addEventListener("resize",Kl);const Su={en:"English",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",it:"Italiano",nl:"Nederlands",pl:"Polski",tr:"Türkçe",ru:"Русский",id:"Indonesia",vi:"Tiếng Việt",zh:"中文",ja:"日本語",ko:"한국어"},Ff={en:{turn:"Rotate your phone for the best experience.",play:"Play",garage:"Garage",passport:"Passport",settings:"Settings",endless:"Endless",help:"How to play",back:"Back",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"OR",lead:"Tap to switch lanes and dodge traffic!",gotIt:"Got it!",lesson:"Switch lane!",sound:"Sound",music:"Music",language:"Language",on:"On",off:"Off",reset:"Reset progress",sure:"Lose all levels, cars and coins?",cancel:"Cancel",resetYes:"Reset",credit:"Designed & developed by",pause:"Pause",paused:"Paused",resume:"Resume",menu:"Main menu",prev:"Previous",next:"Next",locked:"Locked",distance:"Distance",fever:"Fever",driving:"Driving",owned:"Owned",drive:"Drive",buy:"Buy",unlocked:"{n}% unlocked",newCar:"New car",sale:"New car!",aimTitle:"Escape!",aimEscape:"Escape",escaped:"Escaped",noHits:"No hits",coins:"coins",close:"close calls",smash:"smashed",wantSmash:"Smash {n} in Fever",free:"Endless!",best:"Best {n} m",all:"All 15 countries found!",done:"Lvl.{n} complete!",more:{one:"{n} more level to unlock {to}",other:"{n} more levels to unlock {to}"},moreAgain:{one:"{n} more level to {to}",other:"{n} more levels to {to}"},finished:"{to} complete!",continue:"Next",newPlace:"New destination|unlocked!",tourNew:"World Tour {n}|begins!",tour:"World Tour {n}",welcome:"Welcome to {to}!",welcomeBack:"Welcome back to {to}!",hit:"Let’s Go!",travel:"Travelling to {to}",busted:"Busted!",again:"Try again",newBest:"New best!",soClose:"So close!",sBest:"NEW BEST!",sShook:"SHOOK THEM!",sBehind:"BEHIND YOU!",sLight:"DODGE THE LIGHT!",sAir:"LOOK UP!",sTruck:"POLICE TRUCK!",sBlock:"ROADBLOCK!",sSprint:"FINAL SPRINT!",sClose:"CLOSE CALL!",sHit:"TOO CLOSE!",sFever:"FEVER MODE",sAll:"SMASH ALL CARS!",sPerfect:"PERFECT DODGE!",sNice:"NICE DODGE!",sRam:"RAMMED!",sMove:"MOVE!",sOut:"GET OUT!",sLost:"LOST THEM!",sJump:"PERFECT JUMP!",sCrashed:"CRASHED!",sWrecked:"WRECKED!",sCrushed:"CRUSHED!",sBlasted:"BLASTED!",sBusted:"BUSTED!",sWin:"NICE ESCAPE!"},es:{turn:"Gira el teléfono para disfrutar de la mejor experiencia.",play:"Jugar",garage:"Garaje",passport:"Pasaporte",settings:"Ajustes",endless:"Sin fin",help:"Cómo jugar",back:"Atrás",lvl:"Nv.{n}",level:"Nivel {n}",m:"m",or:"O",lead:"¡Toca para cambiar de carril y esquivar el tráfico!",gotIt:"¡Entendido!",lesson:"¡Cambia de carril!",sound:"Sonido",music:"Música",language:"Idioma",on:"Sí",off:"No",reset:"Borrar progreso",sure:"¿Perder todos los niveles, coches y monedas?",cancel:"Cancelar",resetYes:"Borrar",credit:"Diseñado y desarrollado por",pause:"Pausa",paused:"Pausa",resume:"Seguir",menu:"Menú principal",prev:"Anterior",next:"Siguiente",locked:"Bloqueado",distance:"Distancia",fever:"Turbo",driving:"En uso",owned:"Tuyo",drive:"Conducir",buy:"Comprar",unlocked:"{n} % desbloqueado",newCar:"Coche nuevo",sale:"¡Coche nuevo!",aimTitle:"¡Escapa!",aimEscape:"Escapa",escaped:"Escapaste",noHits:"Sin choques",coins:"monedas",close:"roces",smash:"en Turbo",wantSmash:"Choca {n} en Turbo",free:"¡Sin fin!",best:"Récord: {n} m",all:"¡Los 15 países encontrados!",done:"¡Nv.{n} completado!",more:{one:"{n} nivel más para {to}",other:"{n} niveles más para {to}"},finished:"¡{to}: completado!",continue:"Seguir",newPlace:"¡Nuevo destino|desbloqueado!",tourNew:"¡Empieza la|Gira Mundial {n}!",tour:"Gira Mundial {n}",welcome:"¡Hola, {to}!",welcomeBack:"¡Hola de nuevo, {to}!",hit:"¡Vamos!",travel:"Próxima parada: {to}",busted:"¡Atrapado!",again:"Reintentar",newBest:"¡Nuevo récord!",soClose:"¡Por poco!",sBest:"¡NUEVO RÉCORD!",sShook:"¡LOS DESPISTASTE!",sBehind:"¡DETRÁS DE TI!",sLight:"¡ESQUIVA LA LUZ!",sAir:"¡MIRA ARRIBA!",sTruck:"¡CAMIÓN POLICIAL!",sBlock:"¡CONTROL POLICIAL!",sSprint:"¡SPRINT FINAL!",sClose:"¡POR POCO!",sHit:"¡CUIDADO!",sFever:"MODO TURBO",sAll:"¡CHOCA TODOS LOS COCHES!",sPerfect:"¡ESQUIVE PERFECTO!",sNice:"¡BUEN ESQUIVE!",sRam:"¡TE EMBISTIERON!",sMove:"¡MUÉVETE!",sOut:"¡SAL DE AHÍ!",sLost:"¡TE PERDIERON!",sJump:"¡SALTO PERFECTO!",sCrashed:"¡CHOCASTE!",sWrecked:"¡DESTROZADO!",sCrushed:"¡APLASTADO!",sBlasted:"¡BUM!",sBusted:"¡ATRAPADO!",sWin:"¡GRAN ESCAPE!"},pt:{turn:"Gire o celular para ter a melhor experiência.",play:"Jogar",garage:"Garagem",passport:"Passaporte",settings:"Ajustes",endless:"Sem fim",help:"Como jogar",back:"Voltar",lvl:"Nv.{n}",level:"Nível {n}",m:"m",or:"OU",lead:"Toque para trocar de faixa e desviar do trânsito!",gotIt:"Entendi!",lesson:"Troque de faixa!",sound:"Som",music:"Música",language:"Idioma",on:"Sim",off:"Não",reset:"Apagar progresso",sure:"Perder todos os níveis, carros e moedas?",cancel:"Cancelar",resetYes:"Apagar",credit:"Criado e desenvolvido por",pause:"Pausar",paused:"Pausado",resume:"Continuar",menu:"Menu principal",prev:"Anterior",next:"Próximo",locked:"Bloqueado",distance:"Distância",fever:"Turbo",driving:"Em uso",owned:"Seu",drive:"Dirigir",buy:"Comprar",unlocked:"{n}% desbloqueado",newCar:"Carro novo",sale:"Carro novo!",aimTitle:"Fuja!",aimEscape:"Fuja",escaped:"Escapou",noHits:"Sem batidas",coins:"moedas",close:"raspões",smash:"no Turbo",wantSmash:"Bata em {n} no Turbo",free:"Sem fim!",best:"Recorde: {n} m",all:"Todos os 15 países!",done:"Nv.{n} completo!",more:{one:"Mais {n} nível para {to}",other:"Mais {n} níveis para {to}"},finished:"{to}: completo!",continue:"Seguir",newPlace:"Novo destino|desbloqueado!",tourNew:"Começa a|Volta ao Mundo {n}!",tour:"Volta ao Mundo {n}",welcome:"Olá, {to}!",welcomeBack:"Olá de novo, {to}!",hit:"Vamos lá!",travel:"Próxima parada: {to}",busted:"Pego!",again:"Repetir",newBest:"Novo recorde!",soClose:"Foi por pouco!",sBest:"NOVO RECORDE!",sShook:"DESPISTOU!",sBehind:"ATRÁS DE VOCÊ!",sLight:"DESVIE DA LUZ!",sAir:"OLHE PRA CIMA!",sTruck:"CAMINHÃO POLICIAL!",sBlock:"BLOQUEIO!",sSprint:"RETA FINAL!",sClose:"POR POUCO!",sHit:"CUIDADO!",sFever:"MODO TURBO",sAll:"BATA EM TODOS OS CARROS!",sPerfect:"DESVIO PERFEITO!",sNice:"BOM DESVIO!",sRam:"BATERAM EM VOCÊ!",sMove:"SAI DAÍ!",sOut:"SAIA DA LUZ!",sLost:"PERDERAM VOCÊ!",sJump:"SALTO PERFEITO!",sCrashed:"BATEU!",sWrecked:"DESTRUÍDO!",sCrushed:"ESMAGADO!",sBlasted:"BUM!",sBusted:"PEGO!",sWin:"BELA FUGA!"},fr:{turn:"Tournez votre téléphone pour une expérience optimale.",play:"Jouer",garage:"Garage",passport:"Passeport",settings:"Options",endless:"Sans fin",help:"Comment jouer",back:"Retour",lvl:"Niv.{n}",level:"Niveau {n}",m:"m",or:"OU",lead:"Touchez pour changer de voie et éviter les voitures !",gotIt:"Compris !",lesson:"Changez de voie !",sound:"Son",music:"Musique",language:"Langue",on:"Oui",off:"Non",reset:"Tout effacer",sure:"Perdre tous les niveaux, voitures et pièces ?",cancel:"Annuler",resetYes:"Effacer",credit:"Conçu et développé par",pause:"Pause",paused:"Pause",resume:"Reprendre",menu:"Menu principal",prev:"Précédent",next:"Suivant",locked:"Verrouillé",distance:"Distance",fever:"Turbo",driving:"Au volant",owned:"À vous",drive:"Conduire",buy:"Acheter",unlocked:"{n} % débloqué",newCar:"Nouvelle voiture",sale:"Nouvelle voiture !",aimTitle:"Fuyez !",aimEscape:"Fuir",escaped:"Échappé",noHits:"Aucun choc",coins:"pièces",close:"frôlées",smash:"percutées",wantSmash:"{n} percutées en Turbo",free:"Sans fin !",best:"Record : {n} m",all:"Les 15 pays trouvés !",done:"Niv.{n} terminé !",more:{one:"Encore {n} niveau avant : {to}",other:"Encore {n} niveaux avant : {to}"},finished:"{to} : terminé !",continue:"Suivant",newPlace:"Nouvelle|destination !",tourNew:"Le Tour du monde {n}|commence !",tour:"Tour du monde {n}",welcome:"Bonjour, {to} !",welcomeBack:"Rebonjour, {to} !",hit:"C’est parti !",travel:"Prochain arrêt : {to}",busted:"Attrapé !",again:"Réessayer",newBest:"Nouveau record !",soClose:"Si près du but !",sBest:"NOUVEAU RECORD !",sShook:"SEMÉS !",sBehind:"DERRIÈRE VOUS !",sLight:"ÉVITEZ LA LUMIÈRE !",sAir:"EN HAUT !",sTruck:"CAMION DE POLICE !",sBlock:"BARRAGE !",sSprint:"SPRINT FINAL !",sClose:"DE JUSTESSE !",sHit:"TROP PRÈS !",sFever:"MODE TURBO",sAll:"PERCUTEZ TOUT !",sPerfect:"ESQUIVE PARFAITE !",sNice:"BELLE ESQUIVE !",sRam:"PERCUTÉ !",sMove:"BOUGEZ !",sOut:"SORTEZ DE LÀ !",sLost:"ILS SONT PERDUS !",sJump:"SAUT PARFAIT !",sCrashed:"ACCIDENT !",sWrecked:"DÉTRUIT !",sCrushed:"ÉCRASÉ !",sBlasted:"BOUM !",sBusted:"ATTRAPÉ !",sWin:"BELLE ÉVASION !"},de:{turn:"Dreh dein Handy für das beste Spielerlebnis.",play:"Spielen",garage:"Garage",passport:"Reisepass",settings:"Optionen",endless:"Endlos",help:"So geht’s",back:"Zurück",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"ODER",lead:"Tippe, um die Spur zu wechseln und auszuweichen!",gotIt:"Alles klar!",lesson:"Spur wechseln!",sound:"Ton",music:"Musik",language:"Sprache",on:"An",off:"Aus",reset:"Zurücksetzen",sure:"Alle Level, Autos und Münzen verlieren?",cancel:"Abbrechen",resetYes:"Löschen",credit:"Design & Entwicklung:",pause:"Pause",paused:"Pause",resume:"Weiter",menu:"Hauptmenü",prev:"Zurück",next:"Weiter",locked:"Gesperrt",distance:"Strecke",fever:"Turbo",driving:"Fährst du",owned:"Gehört dir",drive:"Fahren",buy:"Kaufen",unlocked:"{n} % enthüllt",newCar:"Neues Auto",sale:"Neues Auto!",aimTitle:"Entkomme!",aimEscape:"Entkommen",escaped:"Entkommen",noHits:"Kein Unfall",coins:"Münzen",close:"knapp vorbei",smash:"gerammt",wantSmash:"{n} im Turbo rammen",free:"Endlos!",best:"Rekord: {n} m",all:"Alle 15 Länder entdeckt!",done:"Lvl.{n} geschafft!",more:{one:"Noch {n} Level bis {to}",other:"Noch {n} Level bis {to}"},finished:"{to} geschafft!",continue:"Weiter",newPlace:"Neues Ziel|freigeschaltet!",tourNew:"Welttour {n}|beginnt!",tour:"Welttour {n}",welcome:"Hallo, {to}!",welcomeBack:"Wieder da: {to}!",hit:"Los geht’s!",travel:"Nächster Halt: {to}",busted:"Erwischt!",again:"Nochmal",newBest:"Neuer Rekord!",soClose:"So knapp!",sBest:"NEUER REKORD!",sShook:"ABGEHÄNGT!",sBehind:"HINTER DIR!",sLight:"WEICH DEM LICHT AUS!",sAir:"SCHAU HOCH!",sTruck:"POLIZEI-LKW!",sBlock:"STRASSENSPERRE!",sSprint:"ENDSPURT!",sClose:"DAS WAR KNAPP!",sHit:"ZU NAH!",sFever:"TURBO-MODUS",sAll:"RAMM ALLE AUTOS!",sPerfect:"PERFEKT!",sNice:"GUT AUSGEWICHEN!",sRam:"GERAMMT!",sMove:"WEG DA!",sOut:"RAUS DA!",sLost:"ABGESCHÜTTELT!",sJump:"PERFEKTER SPRUNG!",sCrashed:"CRASH!",sWrecked:"SCHROTT!",sCrushed:"ZERQUETSCHT!",sBlasted:"BUMM!",sBusted:"ERWISCHT!",sWin:"ENTKOMMEN!"},it:{turn:"Ruota il telefono per un’esperienza ottimale.",play:"Gioca",garage:"Garage",passport:"Passaporto",settings:"Opzioni",endless:"Infinita",help:"Come si gioca",back:"Indietro",lvl:"Liv.{n}",level:"Livello {n}",m:"m",or:"O",lead:"Tocca per cambiare corsia e schivare il traffico!",gotIt:"Ho capito!",lesson:"Cambia corsia!",sound:"Suoni",music:"Musica",language:"Lingua",on:"Sì",off:"No",reset:"Azzera progressi",sure:"Perdere tutti i livelli, le auto e le monete?",cancel:"Annulla",resetYes:"Azzera",credit:"Ideato e sviluppato da",pause:"Pausa",paused:"Pausa",resume:"Riprendi",menu:"Menu principale",prev:"Precedente",next:"Successiva",locked:"Bloccata",distance:"Distanza",fever:"Turbo",driving:"In uso",owned:"Tua",drive:"Guida",buy:"Compra",unlocked:"{n}% sbloccata",newCar:"Nuova auto",sale:"Nuova auto!",aimTitle:"Scappa!",aimEscape:"Scappa",escaped:"In salvo",noHits:"Zero urti",coins:"monete",close:"sfiorate",smash:"travolte",wantSmash:"Travolgine {n} in Turbo",free:"Infinita!",best:"Record: {n} m",all:"Tutti i 15 Paesi trovati!",done:"Liv.{n} completato!",more:{one:"Ancora {n} livello: {to}",other:"Ancora {n} livelli: {to}"},finished:"{to}: completato!",continue:"Avanti",newPlace:"Nuova meta|sbloccata!",tourNew:"Inizia il|Giro del mondo {n}!",tour:"Giro del mondo {n}",welcome:"Ciao, {to}!",welcomeBack:"Ciao di nuovo, {to}!",hit:"Andiamo!",travel:"Prossima tappa: {to}",busted:"Beccato!",again:"Riprova",newBest:"Nuovo record!",soClose:"Per un pelo!",sBest:"NUOVO RECORD!",sShook:"SEMINATI!",sBehind:"DIETRO DI TE!",sLight:"EVITA LA LUCE!",sAir:"GUARDA SU!",sTruck:"CAMION POLIZIA!",sBlock:"POSTO DI BLOCCO!",sSprint:"SPRINT FINALE!",sClose:"PER UN PELO!",sHit:"TROPPO VICINO!",sFever:"MODALITÀ TURBO",sAll:"TRAVOLGI TUTTE LE AUTO!",sPerfect:"SCHIVATA PERFETTA!",sNice:"BELLA SCHIVATA!",sRam:"SPERONATO!",sMove:"SPOSTATI!",sOut:"VIA DI LÌ!",sLost:"TI HANNO PERSO!",sJump:"SALTO PERFETTO!",sCrashed:"SCHIANTO!",sWrecked:"DISTRUTTO!",sCrushed:"SCHIACCIATO!",sBlasted:"BUM!",sBusted:"BECCATO!",sWin:"BELLA FUGA!"},nl:{turn:"Draai je telefoon voor de beste ervaring.",play:"Spelen",garage:"Garage",passport:"Paspoort",settings:"Opties",endless:"Eindeloos",help:"Zo speel je",back:"Terug",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"OF",lead:"Tik om van baan te wisselen en verkeer te ontwijken!",gotIt:"Snap ik!",lesson:"Wissel van baan!",sound:"Geluid",music:"Muziek",language:"Taal",on:"Aan",off:"Uit",reset:"Opnieuw beginnen",sure:"Alle levels, auto’s en munten kwijt?",cancel:"Annuleer",resetYes:"Wissen",credit:"Ontworpen en gemaakt door",pause:"Pauze",paused:"Pauze",resume:"Verder",menu:"Hoofdmenu",prev:"Vorige",next:"Volgende",locked:"Op slot",distance:"Afstand",fever:"Turbo",driving:"In gebruik",owned:"Van jou",drive:"Rijden",buy:"Koop",unlocked:"{n}% ontgrendeld",newCar:"Nieuwe auto",sale:"Nieuwe auto!",aimTitle:"Ontsnap!",aimEscape:"Ontsnap",escaped:"Ontsnapt",noHits:"Geen botsing",coins:"munten",close:"keer rakelings",smash:"geramd",wantSmash:"Ram er {n} in Turbo",free:"Eindeloos!",best:"Record: {n} m",all:"Alle 15 landen gevonden!",done:"Lvl.{n} gehaald!",more:{one:"Nog {n} level tot {to}",other:"Nog {n} levels tot {to}"},finished:"{to} gehaald!",continue:"Verder",newPlace:"Nieuwe|bestemming!",tourNew:"Wereldreis {n}|begint!",tour:"Wereldreis {n}",welcome:"Hallo, {to}!",welcomeBack:"Weer terug: {to}!",hit:"Rijden maar!",travel:"Volgende stop: {to}",busted:"Gepakt!",again:"Opnieuw",newBest:"Nieuw record!",soClose:"Bijna!",sBest:"NIEUW RECORD!",sShook:"AFGESCHUD!",sBehind:"ACHTER JE!",sLight:"ONTWIJK HET LICHT!",sAir:"KIJK OMHOOG!",sTruck:"POLITIETRUCK!",sBlock:"WEGVERSPERRING!",sSprint:"EINDSPRINT!",sClose:"DAT SCHEELDE WEINIG!",sHit:"TE DICHTBIJ!",sFever:"TURBOMODUS",sAll:"RAM ALLE AUTO’S!",sPerfect:"PERFECT ONTWEKEN!",sNice:"GOED ONTWEKEN!",sRam:"GERAMD!",sMove:"WEG DAAR!",sOut:"UIT HET LICHT!",sLost:"ZE ZIJN JE KWIJT!",sJump:"PERFECTE SPRONG!",sCrashed:"GECRASHT!",sWrecked:"TOTAL LOSS!",sCrushed:"VERPLETTERD!",sBlasted:"BOEM!",sBusted:"GEPAKT!",sWin:"MOOI ONTSNAPT!"},pl:{turn:"Obróć telefon, aby grało się najlepiej.",play:"Graj",garage:"Garaż",passport:"Paszport",settings:"Opcje",endless:"Bez końca",help:"Jak grać",back:"Wróć",lvl:"Poz.{n}",level:"Poziom {n}",m:"m",or:"LUB",lead:"Dotknij, by zmienić pas i omijać auta!",gotIt:"Jasne!",lesson:"Zmień pas!",sound:"Dźwięk",music:"Muzyka",language:"Język",on:"Tak",off:"Nie",reset:"Usuń postępy",sure:"Stracić wszystkie poziomy, auta i monety?",cancel:"Anuluj",resetYes:"Usuń",credit:"Projekt i wykonanie:",pause:"Pauza",paused:"Pauza",resume:"Wznów",menu:"Menu główne",prev:"Poprzedni",next:"Następny",locked:"Zablokowane",distance:"Dystans",fever:"Turbo",driving:"Wybrane",owned:"Twoje",drive:"Jedź",buy:"Kup",unlocked:"Odkryto {n}%",newCar:"Nowe auto",sale:"Nowe auto!",aimTitle:"Uciekaj!",aimEscape:"Ucieknij",escaped:"Ucieczka",noHits:"Bez stłuczek",coins:"monet",close:"o włos",smash:"w Turbo",wantSmash:"Staranuj w Turbo: {n}",free:"Bez końca!",best:"Rekord: {n} m",all:"Odkryto 15 krajów!",done:"Poz.{n} ukończony!",more:{one:"{to}: jeszcze {n} poziom",few:"{to}: jeszcze {n} poziomy",many:"{to}: jeszcze {n} poziomów",other:"{to}: jeszcze {n} poziomu"},finished:"{to}: ukończono!",continue:"Dalej",newPlace:"Nowy cel|podróży!",tourNew:"Rusza|Światowa Trasa {n}!",tour:"Światowa Trasa {n}",welcome:"Cześć, {to}!",welcomeBack:"Witaj znów, {to}!",hit:"Ruszamy!",travel:"Następny przystanek: {to}",busted:"Mają cię!",again:"Jeszcze raz",newBest:"Nowy rekord!",soClose:"Tak blisko!",sBest:"NOWY REKORD!",sShook:"ZGUBIENI!",sBehind:"ZA TOBĄ!",sLight:"UNIKAJ ŚWIATŁA!",sAir:"SPÓJRZ W GÓRĘ!",sTruck:"WÓZ POLICYJNY!",sBlock:"BLOKADA!",sSprint:"OSTATNIA PROSTA!",sClose:"O WŁOS!",sHit:"ZA BLISKO!",sFever:"TRYB TURBO",sAll:"TARANUJ WSZYSTKIE AUTA!",sPerfect:"PERFEKCYJNY UNIK!",sNice:"NIEZŁY UNIK!",sRam:"STARANOWANY!",sMove:"RUSZ SIĘ!",sOut:"UCIEKAJ!",sLost:"ZGUBILI CIĘ!",sJump:"IDEALNY SKOK!",sCrashed:"KRAKSA!",sWrecked:"ROZBITY!",sCrushed:"ZGNIECIONY!",sBlasted:"BUM!",sBusted:"MAJĄ CIĘ!",sWin:"ŚWIETNA UCIECZKA!"},tr:{turn:"En iyi deneyim için telefonunu çevir.",play:"Oyna",garage:"Garaj",passport:"Pasaport",settings:"Ayarlar",endless:"Sonsuz",help:"Nasıl oynanır",back:"Geri",lvl:"Sv.{n}",level:"Seviye {n}",m:"m",or:"VEYA",lead:"Şerit değiştirip trafikten kaçmak için dokun!",gotIt:"Anladım!",lesson:"Şerit değiştir!",sound:"Ses",music:"Müzik",language:"Dil",on:"Açık",off:"Kapalı",reset:"İlerlemeyi sil",sure:"Tüm seviyeler, arabalar ve paralar silinsin mi?",cancel:"Vazgeç",resetYes:"Sil",credit:"Tasarım ve geliştirme:",pause:"Duraklat",paused:"Duraklatıldı",resume:"Devam et",menu:"Ana menü",prev:"Önceki",next:"Sonraki",locked:"Kilitli",distance:"Mesafe",fever:"Turbo",driving:"Kullanımda",owned:"Senin",drive:"Sür",buy:"Satın al",unlocked:"%{n} açıldı",newCar:"Yeni araba",sale:"Yeni araba!",aimTitle:"Kaç!",aimEscape:"Kaç",escaped:"Kurtuldun",noHits:"Çarpma yok",coins:"para",close:"kıl payı",smash:"Turbo’da",wantSmash:"Turbo’da {n} arabaya çarp",free:"Sonsuz!",best:"Rekor: {n} m",all:"15 ülkenin hepsi tamam!",done:"Sv.{n} tamam!",more:{one:"{to} için {n} seviye daha",other:"{to} için {n} seviye daha"},finished:"{to} tamam!",continue:"Devam",newPlace:"Yeni durak|açıldı!",tourNew:"Dünya Turu {n}|başlıyor!",tour:"Dünya Turu {n}",welcome:"Merhaba {to}!",welcomeBack:"Yeniden merhaba {to}!",hit:"Hadi gidelim!",travel:"Sıradaki durak: {to}",busted:"Yakalandın!",again:"Tekrar dene",newBest:"Yeni rekor!",soClose:"Çok yakındı!",sBest:"YENİ REKOR!",sShook:"ATLATTIN!",sBehind:"ARKANDA!",sLight:"IŞIKTAN KAÇ!",sAir:"YUKARI BAK!",sTruck:"POLİS KAMYONU!",sBlock:"BARİKAT!",sSprint:"SON DÜZLÜK!",sClose:"KIL PAYI!",sHit:"ÇOK YAKIN!",sFever:"TURBO MODU",sAll:"TÜM ARABALARA ÇARP!",sPerfect:"MÜKEMMEL KAÇIŞ!",sNice:"İYİ KAÇTIN!",sRam:"SANA ÇARPTILAR!",sMove:"ÇEKİL!",sOut:"ÇIK ORADAN!",sLost:"İZİNİ KAYBETTİLER!",sJump:"MÜKEMMEL ATLAYIŞ!",sCrashed:"KAZA!",sWrecked:"HURDA OLDUN!",sCrushed:"EZİLDİN!",sBlasted:"BUM!",sBusted:"YAKALANDIN!",sWin:"HARİKA KAÇIŞ!"},ru:{turn:"Поверните телефон, чтобы играть было удобнее.",play:"Играть",garage:"Гараж",passport:"Паспорт",settings:"Настройки",endless:"Без конца",help:"Как играть",back:"Назад",lvl:"Ур.{n}",level:"Уровень {n}",m:"м",or:"ИЛИ",lead:"Коснись, чтобы сменить полосу и объехать машины!",gotIt:"Понятно!",lesson:"Смени полосу!",sound:"Звук",music:"Музыка",language:"Язык",on:"Да",off:"Нет",reset:"Сбросить игру",sure:"Потерять все уровни, машины и монеты?",cancel:"Отмена",resetYes:"Сбросить",credit:"Дизайн и разработка:",pause:"Пауза",paused:"Пауза",resume:"Дальше",menu:"Главное меню",prev:"Назад",next:"Вперёд",locked:"Закрыто",distance:"Расстояние",fever:"Турбо",driving:"Выбрана",owned:"Твоя",drive:"Выбрать",buy:"Купить",unlocked:"Открыто {n}%",newCar:"Новая машина",sale:"Новая машина!",aimTitle:"Сбеги!",aimEscape:"Сбежать",escaped:"Побег",noHits:"Без аварий",coins:"монет",close:"впритык",smash:"в Турбо",wantSmash:"Протарань в Турбо: {n}",free:"Без конца!",best:"Рекорд: {n} м",all:"Все 15 стран открыты!",done:"Ур.{n} пройден!",more:{one:"{to}: ещё {n} уровень",few:"{to}: ещё {n} уровня",many:"{to}: ещё {n} уровней",other:"{to}: ещё {n} уровня"},finished:"{to}: пройдено!",continue:"Дальше",newPlace:"Открыто|новое место!",tourNew:"Начинается|мировой тур {n}!",tour:"Мировой тур {n}",welcome:"Привет, {to}!",welcomeBack:"Снова привет, {to}!",hit:"Поехали!",travel:"Следующая остановка: {to}",busted:"Попался!",again:"Ещё раз",newBest:"Новый рекорд!",soClose:"Почти!",sBest:"НОВЫЙ РЕКОРД!",sShook:"ОТОРВАЛСЯ!",sBehind:"СЗАДИ!",sLight:"УЙДИ ОТ СВЕТА!",sAir:"СМОТРИ ВВЕРХ!",sTruck:"ГРУЗОВИК ПОЛИЦИИ!",sBlock:"ЗАСЛОН!",sSprint:"ФИНИШНЫЙ РЫВОК!",sClose:"ВПРИТЫК!",sHit:"СЛИШКОМ БЛИЗКО!",sFever:"РЕЖИМ ТУРБО",sAll:"ТАРАНЬ ВСЕ МАШИНЫ!",sPerfect:"ИДЕАЛЬНЫЙ МАНЁВР!",sNice:"ОТЛИЧНЫЙ МАНЁВР!",sRam:"ТАРАН!",sMove:"УХОДИ!",sOut:"УЙДИ ИЗ СВЕТА!",sLost:"ТЕБЯ ПОТЕРЯЛИ!",sJump:"ИДЕАЛЬНЫЙ ПРЫЖОК!",sCrashed:"АВАРИЯ!",sWrecked:"ВДРЕБЕЗГИ!",sCrushed:"РАЗДАВЛЕН!",sBlasted:"БАБАХ!",sBusted:"ПОПАЛСЯ!",sWin:"КЛАССНЫЙ ПОБЕГ!"},id:{turn:"Putar ponselmu untuk pengalaman terbaik.",play:"Main",garage:"Garasi",passport:"Paspor",settings:"Setelan",endless:"Nonstop",help:"Cara bermain",back:"Kembali",lvl:"Lv.{n}",level:"Level {n}",m:"m",or:"ATAU",lead:"Ketuk untuk pindah jalur dan menghindari mobil!",gotIt:"Mengerti!",lesson:"Pindah jalur!",sound:"Suara",music:"Musik",language:"Bahasa",on:"Ya",off:"Tidak",reset:"Hapus progres",sure:"Hapus semua level, mobil, dan koin?",cancel:"Batal",resetYes:"Hapus",credit:"Dirancang & dibuat oleh",pause:"Jeda",paused:"Jeda",resume:"Lanjut",menu:"Menu utama",prev:"Sebelumnya",next:"Berikutnya",locked:"Terkunci",distance:"Jarak",fever:"Turbo",driving:"Dipakai",owned:"Milikmu",drive:"Pakai",buy:"Beli",unlocked:"{n}% terbuka",newCar:"Mobil baru",sale:"Mobil baru!",aimTitle:"Kabur!",aimEscape:"Kabur",escaped:"Lolos",noHits:"Tanpa tabrakan",coins:"koin",close:"nyaris kena",smash:"saat Turbo",wantSmash:"Tabrak {n} saat Turbo",free:"Nonstop!",best:"Rekor: {n} m",all:"Semua 15 negara ditemukan!",done:"Lv.{n} selesai!",more:{one:"{n} level lagi ke {to}",other:"{n} level lagi ke {to}"},finished:"{to} selesai!",continue:"Lanjut",newPlace:"Tujuan baru|terbuka!",tourNew:"Tur Dunia {n}|dimulai!",tour:"Tur Dunia {n}",welcome:"Halo, {to}!",welcomeBack:"Halo lagi, {to}!",hit:"Ayo berangkat!",travel:"Menuju {to}",busted:"Tertangkap!",again:"Coba lagi",newBest:"Rekor baru!",soClose:"Nyaris!",sBest:"REKOR BARU!",sShook:"MEREKA TERTINGGAL!",sBehind:"DI BELAKANGMU!",sLight:"HINDARI SOROTAN!",sAir:"LIHAT KE ATAS!",sTruck:"TRUK POLISI!",sBlock:"BLOKADE!",sSprint:"SPRINT AKHIR!",sClose:"NYARIS!",sHit:"TERLALU DEKAT!",sFever:"MODE TURBO",sAll:"TABRAK SEMUA MOBIL!",sPerfect:"HINDARAN SEMPURNA!",sNice:"HINDARAN BAGUS!",sRam:"DITABRAK!",sMove:"MINGGIR!",sOut:"KELUAR DARI SITU!",sLost:"KAMU LOLOS!",sJump:"LOMPATAN SEMPURNA!",sCrashed:"TABRAKAN!",sWrecked:"HANCUR!",sCrushed:"TERTIMPA!",sBlasted:"DUAR!",sBusted:"TERTANGKAP!",sWin:"KABUR YANG HEBAT!"},vi:{turn:"Xoay điện thoại để có trải nghiệm tốt nhất.",play:"Chơi",garage:"Ga-ra",passport:"Hộ chiếu",settings:"Cài đặt",endless:"Vô tận",help:"Cách chơi",back:"Quay lại",lvl:"Cấp {n}",level:"Cấp {n}",m:"m",or:"HOẶC",lead:"Chạm để đổi làn và né xe!",gotIt:"Đã hiểu!",lesson:"Đổi làn!",sound:"Âm thanh",music:"Nhạc",language:"Ngôn ngữ",on:"Bật",off:"Tắt",reset:"Xóa tiến trình",sure:"Mất hết cấp độ, xe và xu?",cancel:"Hủy",resetYes:"Xóa",credit:"Thiết kế & phát triển:",pause:"Tạm dừng",paused:"Tạm dừng",resume:"Tiếp tục",menu:"Menu chính",prev:"Trước",next:"Sau",locked:"Đã khóa",distance:"Quãng đường",fever:"Turbo",driving:"Đang lái",owned:"Đã có",drive:"Lái",buy:"Mua",unlocked:"Đã mở {n}%",newCar:"Xe mới",sale:"Xe mới!",aimTitle:"Chạy thoát!",aimEscape:"Thoát",escaped:"Đã thoát",noHits:"Không va chạm",coins:"xu",close:"lần lướt sát",smash:"xe bị húc",wantSmash:"Húc {n} xe khi Turbo",free:"Vô tận!",best:"Kỷ lục: {n} m",all:"Đã khám phá 15 nước!",done:"Hoàn thành cấp {n}!",more:{one:"Còn {n} cấp nữa đến {to}",other:"Còn {n} cấp nữa đến {to}"},finished:"Hoàn thành {to}!",continue:"Tiếp",newPlace:"Mở|điểm đến mới!",tourNew:"Bắt đầu|Vòng quanh thế giới {n}!",tour:"Vòng quanh thế giới {n}",welcome:"Xin chào, {to}!",welcomeBack:"Chào lại nhé, {to}!",hit:"Lên đường!",travel:"Đang đến {to}",busted:"Bị bắt!",again:"Thử lại",newBest:"Kỷ lục mới!",soClose:"Suýt được!",sBest:"KỶ LỤC MỚI!",sShook:"CẮT ĐUÔI!",sBehind:"PHÍA SAU!",sLight:"NÉ ĐÈN PHA!",sAir:"NHÌN LÊN!",sTruck:"XE TẢI CẢNH SÁT!",sBlock:"RÀO CHẮN!",sSprint:"NƯỚC RÚT!",sClose:"SUÝT THÌ VA!",sHit:"GẦN QUÁ!",sFever:"CHẾ ĐỘ TURBO",sAll:"HÚC BAY MỌI XE!",sPerfect:"NÉ HOÀN HẢO!",sNice:"NÉ ĐẸP LẮM!",sRam:"BỊ HÚC!",sMove:"TRÁNH RA!",sOut:"RA KHỎI ĐÓ!",sLost:"MẤT DẤU RỒI!",sJump:"CÚ NHẢY HOÀN HẢO!",sCrashed:"TAI NẠN!",sWrecked:"NÁT XE!",sCrushed:"BỊ ĐÈ BẸP!",sBlasted:"BÙM!",sBusted:"BỊ BẮT!",sWin:"THOÁT ĐẸP LẮM!"},zh:{turn:"请旋转手机，体验更佳。",play:"开始",garage:"车库",passport:"护照",settings:"设置",endless:"无尽模式",help:"玩法说明",back:"返回",lvl:"第{n}关",level:"第{n}关",m:"m",or:"或",lead:"点击切换车道，躲开车辆!",gotIt:"知道了!",lesson:"切换车道!",sound:"音效",music:"音乐",language:"语言",on:"开",off:"关",reset:"重置进度",sure:"清除所有关卡、车辆和金币?",cancel:"取消",resetYes:"重置",credit:"设计与开发",pause:"暂停",paused:"已暂停",resume:"继续",menu:"主菜单",prev:"上一个",next:"下一个",locked:"未解锁",distance:"距离",fever:"狂飙",driving:"使用中",owned:"已拥有",drive:"驾驶",buy:"购买",unlocked:"已解锁{n}%",newCar:"新车",sale:"新车!",aimTitle:"快逃!",aimEscape:"逃脱",escaped:"已逃脱",noHits:"零碰撞",coins:"金币",close:"擦身而过",smash:"撞飞",wantSmash:"狂飙撞飞{n}个",free:"无尽模式!",best:"最佳 {n} m",all:"已到访全部15个国家!",done:"第{n}关完成!",more:"再过{n}关解锁{to}",moreAgain:"再过{n}关到达{to}",finished:"{to}全部通关!",continue:"继续",newPlace:"新目的地|已解锁!",tourNew:"第{n}轮环球之旅|开始!",tour:"环球之旅 {n}",welcome:"欢迎来到{to}!",welcomeBack:"欢迎回到{to}!",hit:"出发!",travel:"前往{to}",busted:"被抓了!",again:"再试一次",newBest:"新纪录!",soClose:"就差一点!",sBest:"新纪录!",sShook:"甩掉他们!",sBehind:"小心后面!",sLight:"躲开探照灯!",sAir:"小心头顶!",sTruck:"警用卡车!",sBlock:"前方路障!",sSprint:"最后冲刺!",sClose:"好险!",sHit:"太近了!",sFever:"狂飙模式",sAll:"撞飞所有车!",sPerfect:"完美闪避!",sNice:"漂亮闪避!",sRam:"被撞了!",sMove:"快躲开!",sOut:"快离开!",sLost:"甩掉了!",sJump:"完美飞跃!",sCrashed:"撞车了!",sWrecked:"车毁了!",sCrushed:"被压扁了!",sBlasted:"被炸飞了!",sBusted:"被抓了!",sWin:"漂亮逃脱!"},ja:{turn:"デバイスを回して、最高のプレイを!",play:"プレイ",garage:"ガレージ",passport:"パスポート",settings:"設定",endless:"エンドレス",help:"遊び方",back:"戻る",lvl:"Lv.{n}",level:"レベル{n}",m:"m",or:"または",lead:"タップで車線を変えて車をよけよう!",gotIt:"OK!",lesson:"車線変更!",sound:"効果音",music:"音楽",language:"言語",on:"オン",off:"オフ",reset:"データをリセット",sure:"レベル、車、コインがすべて消えます。よろしいですか?",cancel:"キャンセル",resetYes:"リセット",credit:"企画・開発",pause:"一時停止",paused:"一時停止中",resume:"再開",menu:"メインメニュー",prev:"前へ",next:"次へ",locked:"ロック中",distance:"距離",fever:"フィーバー",driving:"使用中",owned:"購入済み",drive:"乗る",buy:"購入",unlocked:"{n}%解放",newCar:"新しい車",sale:"新車!",aimTitle:"逃げろ!",aimEscape:"逃げきる",escaped:"脱出成功",noHits:"ノーヒット",coins:"コイン",close:"ギリギリ",smash:"撃破",wantSmash:"フィーバーで{n}台撃破",free:"エンドレス!",best:"ベスト {n} m",all:"全15か国を制覇!",done:"Lv.{n}クリア!",more:"あと{n}レベルで{to}解放",moreAgain:"あと{n}レベルで{to}",finished:"{to}クリア!",continue:"次へ",newPlace:"新しい目的地を|解放!",tourNew:"ワールドツアー{n}|開始!",tour:"ワールドツアー{n}",welcome:"{to}へようこそ!",welcomeBack:"おかえり、{to}!",hit:"出発!",travel:"{to}へ移動中",busted:"逮捕!",again:"もう一度",newBest:"新記録!",soClose:"あと少し!",sBest:"新記録!",sShook:"振りきれ!",sBehind:"うしろだ!",sLight:"ライトをよけろ!",sAir:"上に注意!",sTruck:"警察トラック!",sBlock:"検問だ!",sSprint:"ラストスパート!",sClose:"ギリギリ!",sHit:"近すぎ!",sFever:"フィーバータイム",sAll:"車をすべて撃破!",sPerfect:"完ぺきな回避!",sNice:"ナイス回避!",sRam:"追突された!",sMove:"よけろ!",sOut:"抜け出せ!",sLost:"まいた!",sJump:"最高のジャンプ!",sCrashed:"クラッシュ!",sWrecked:"大破!",sCrushed:"ぺしゃんこ!",sBlasted:"吹っ飛んだ!",sBusted:"逮捕!",sWin:"脱出成功!"},ko:{turn:"기기를 돌려 최고로 플레이하세요!",play:"플레이",garage:"차고",passport:"여권",settings:"설정",endless:"무한 모드",help:"게임 방법",back:"뒤로",lvl:"Lv.{n}",level:"레벨 {n}",m:"m",or:"또는",lead:"탭해서 차선을 바꿔 차를 피하세요!",gotIt:"알겠어요!",lesson:"차선 변경!",sound:"효과음",music:"음악",language:"언어",on:"켬",off:"끔",reset:"진행 상황 초기화",sure:"모든 레벨, 자동차, 코인을 삭제할까요?",cancel:"취소",resetYes:"초기화",credit:"기획 및 개발",pause:"일시정지",paused:"일시정지",resume:"계속하기",menu:"메인 메뉴",prev:"이전",next:"다음",locked:"잠김",distance:"거리",fever:"피버",driving:"운전 중",owned:"보유 중",drive:"운전",buy:"구매",unlocked:"{n}% 해제",newCar:"새 자동차",sale:"새 자동차!",aimTitle:"도망쳐!",aimEscape:"탈출",escaped:"탈출 성공",noHits:"무사고",coins:"코인",close:"아슬아슬",smash:"격파",wantSmash:"피버로 {n}대 격파",free:"무한 모드!",best:"최고 {n} m",all:"15개국 모두 발견!",done:"Lv.{n} 완료!",more:"{to} 해제까지 {n}레벨",moreAgain:"{to}까지 {n}레벨",finished:"{to} 완료!",continue:"계속",newPlace:"새로운 목적지|해제!",tourNew:"월드 투어 {n}|시작!",tour:"월드 투어 {n}",welcome:"{to} 도착!",welcomeBack:"다시 만난 {to}!",hit:"출발!",travel:"{to}행 이동 중",busted:"체포!",again:"다시 하기",newBest:"신기록!",soClose:"아까워요!",sBest:"신기록!",sShook:"따돌려!",sBehind:"뒤를 조심해!",sLight:"조명을 피해!",sAir:"머리 위 조심!",sTruck:"경찰 트럭!",sBlock:"바리케이드!",sSprint:"마지막 질주!",sClose:"아슬아슬!",sHit:"너무 가까워!",sFever:"피버 모드",sAll:"모든 차를 들이받아요!",sPerfect:"완벽한 회피!",sNice:"멋진 회피!",sRam:"들이받혔다!",sMove:"피해!",sOut:"빠져나가!",sLost:"따돌렸다!",sJump:"완벽한 점프!",sCrashed:"충돌!",sWrecked:"박살!",sCrushed:"납작해졌다!",sBlasted:"폭발!",sBusted:"체포!",sWin:"멋진 탈출!"}},Bp={es:{tokyo:["Tokio","Japón"],miami:["Miami","EE. UU."],paris:["París","Francia"],alps:["Pueblo alpino","Suiza"],dubai:["Dubái","Emiratos"],rome:["Roma","Italia"],london:["Londres","Reino Unido"],sydney:["Sídney","Australia"],singapore:["Singapur","Singapur"],mumbai:["Bombay","India"],amsterdam:["Ámsterdam","Países Bajos"],santorini:["Santorini","Grecia"],vancouver:["Vancouver","Canadá"],rio:["Río de Janeiro","Brasil"],norway:["Pueblo del fiordo","Noruega"]},pt:{miami:["Miami","EUA"],tokyo:["Tóquio","Japão"],paris:["Paris","França"],alps:["Vila alpina","Suíça"],dubai:["Dubai","Emirados"],rome:["Roma","Itália"],london:["Londres","Reino Unido"],sydney:["Sydney","Austrália"],singapore:["Singapura","Singapura"],mumbai:["Mumbai","Índia"],amsterdam:["Amsterdã","Holanda"],santorini:["Santorini","Grécia"],vancouver:["Vancouver","Canadá"],rio:["Rio de Janeiro","Brasil"],norway:["Vila do fiorde","Noruega"]},fr:{miami:["Miami","États-Unis"],tokyo:["Tokyo","Japon"],paris:["Paris","France"],alps:["Village alpin","Suisse"],dubai:["Dubaï","Émirats"],rome:["Rome","Italie"],london:["Londres","Royaume-Uni"],sydney:["Sydney","Australie"],singapore:["Singapour","Singapour"],mumbai:["Mumbai","Inde"],amsterdam:["Amsterdam","Pays-Bas"],santorini:["Santorin","Grèce"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brésil"],norway:["Village du fjord","Norvège"]},de:{miami:["Miami","USA"],tokyo:["Tokio","Japan"],paris:["Paris","Frankreich"],alps:["Alpendorf","Schweiz"],dubai:["Dubai","VAE"],rome:["Rom","Italien"],london:["London","England"],sydney:["Sydney","Australien"],singapore:["Singapur","Singapur"],mumbai:["Mumbai","Indien"],amsterdam:["Amsterdam","Holland"],santorini:["Santorin","Griechenland"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brasilien"],norway:["Fjorddorf","Norwegen"]},it:{miami:["Miami","USA"],tokyo:["Tokyo","Giappone"],paris:["Parigi","Francia"],alps:["Borgo alpino","Svizzera"],dubai:["Dubai","Emirati"],rome:["Roma","Italia"],london:["Londra","Regno Unito"],sydney:["Sydney","Australia"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Paesi Bassi"],santorini:["Santorini","Grecia"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brasile"],norway:["Borgo sul fiordo","Norvegia"]},nl:{miami:["Miami","VS"],tokyo:["Tokio","Japan"],paris:["Parijs","Frankrijk"],alps:["Alpendorp","Zwitserland"],dubai:["Dubai","VAE"],rome:["Rome","Italië"],london:["Londen","Engeland"],sydney:["Sydney","Australië"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Nederland"],santorini:["Santorini","Griekenland"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brazilië"],norway:["Fjorddorp","Noorwegen"]},pl:{miami:["Miami","USA"],tokyo:["Tokio","Japonia"],paris:["Paryż","Francja"],alps:["Alpejska wieś","Szwajcaria"],dubai:["Dubaj","Emiraty"],rome:["Rzym","Włochy"],london:["Londyn","Anglia"],sydney:["Sydney","Australia"],singapore:["Singapur","Singapur"],mumbai:["Mumbaj","Indie"],amsterdam:["Amsterdam","Holandia"],santorini:["Santoryn","Grecja"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brazylia"],norway:["Wioska nad fiordem","Norwegia"]},tr:{miami:["Miami","ABD"],tokyo:["Tokyo","Japonya"],paris:["Paris","Fransa"],alps:["Alp Köyü","İsviçre"],dubai:["Dubai","BAE"],rome:["Roma","İtalya"],london:["Londra","İngiltere"],sydney:["Sidney","Avustralya"],singapore:["Singapur","Singapur"],mumbai:["Mumbai","Hindistan"],amsterdam:["Amsterdam","Hollanda"],santorini:["Santorini","Yunanistan"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brezilya"],norway:["Fiyort Köyü","Norveç"]},ru:{miami:["Майами","США"],tokyo:["Токио","Япония"],paris:["Париж","Франция"],alps:["Деревня в Альпах","Швейцария"],dubai:["Дубай","ОАЭ"],rome:["Рим","Италия"],london:["Лондон","Англия"],sydney:["Сидней","Австралия"],singapore:["Сингапур","Сингапур"],mumbai:["Мумбаи","Индия"],amsterdam:["Амстердам","Нидерланды"],santorini:["Санторини","Греция"],vancouver:["Ванкувер","Канада"],rio:["Рио-де-Жанейро","Бразилия"],norway:["Деревня у фьорда","Норвегия"]},id:{miami:["Miami","AS"],tokyo:["Tokyo","Jepang"],paris:["Paris","Prancis"],alps:["Desa Alpen","Swiss"],dubai:["Dubai","UEA"],rome:["Roma","Italia"],london:["London","Inggris"],sydney:["Sydney","Australia"],singapore:["Singapura","Singapura"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Belanda"],santorini:["Santorini","Yunani"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brasil"],norway:["Desa Fyord","Norwegia"]},vi:{miami:["Miami","Mỹ"],tokyo:["Tokyo","Nhật Bản"],paris:["Paris","Pháp"],alps:["Làng Alps","Thụy Sĩ"],dubai:["Dubai","UAE"],rome:["Rome","Ý"],london:["London","Anh"],sydney:["Sydney","Úc"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","Ấn Độ"],amsterdam:["Amsterdam","Hà Lan"],santorini:["Santorini","Hy Lạp"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brazil"],norway:["Làng Vịnh hẹp","Na Uy"]},zh:{miami:["迈阿密","美国"],tokyo:["东京","日本"],paris:["巴黎","法国"],alps:["阿尔卑斯小镇","瑞士"],dubai:["迪拜","阿联酋"],rome:["罗马","意大利"],london:["伦敦","英国"],sydney:["悉尼","澳大利亚"],singapore:["新加坡","新加坡"],mumbai:["孟买","印度"],amsterdam:["阿姆斯特丹","荷兰"],santorini:["圣托里尼","希腊"],vancouver:["温哥华","加拿大"],rio:["里约热内卢","巴西"],norway:["峡湾小镇","挪威"]},ja:{miami:["マイアミ","アメリカ"],tokyo:["東京","日本"],paris:["パリ","フランス"],alps:["アルプスの村","スイス"],dubai:["ドバイ","UAE"],rome:["ローマ","イタリア"],london:["ロンドン","イギリス"],sydney:["シドニー","オーストラリア"],singapore:["シンガポール","シンガポール"],mumbai:["ムンバイ","インド"],amsterdam:["アムステルダム","オランダ"],santorini:["サントリーニ","ギリシャ"],vancouver:["バンクーバー","カナダ"],rio:["リオデジャネイロ","ブラジル"],norway:["フィヨルドの村","ノルウェー"]},ko:{miami:["마이애미","미국"],tokyo:["도쿄","일본"],paris:["파리","프랑스"],alps:["알프스 마을","스위스"],dubai:["두바이","아랍에미리트"],rome:["로마","이탈리아"],london:["런던","영국"],sydney:["시드니","호주"],singapore:["싱가포르","싱가포르"],mumbai:["뭄바이","인도"],amsterdam:["암스테르담","네덜란드"],santorini:["산토리니","그리스"],vancouver:["밴쿠버","캐나다"],rio:["리우데자네이루","브라질"],norway:["피오르 마을","노르웨이"]}};let ui="en",a2=new Intl.PluralRules("en"),o2=new Intl.NumberFormat("en-US");const io=()=>ui,l2=t=>{for(const e of t){const n=String(e||"").toLowerCase().split(/[-_]/)[0];if(Object.hasOwn(Su,n))return n}return"en"};function c2(t){ui=l2([t]);const e={en:"en-US",pt:"pt-BR",zh:"zh-CN"}[ui]||ui;a2=new Intl.PluralRules(e),o2=new Intl.NumberFormat(e,{useGrouping:"always",maximumFractionDigits:0}),typeof document<"u"&&(document.documentElement.lang=ui==="en"?"en":e,kR())}const Hn=t=>o2.format(Math.round(t)).replace(/\u202f/g," ");function Ne(t,e={}){let n=Ff[ui][t]??(t==="moreAgain"?Ff[ui].more:Ff.en[t]);return n===void 0?t:(typeof n=="object"&&(n=n[a2.select(e.n)]??n.other),ui==="fr"&&(n=n.replace(/ ([!?:%])/g," $1")),n.replace(/\{(\w+)\}/g,(i,s)=>s==="n"&&typeof e.n=="number"?Hn(e.n):e[s]))}const FR=()=>[...new Set(JSON.stringify([Ff[ui],Bp[ui],Su[ui]]))].join(""),ro=t=>{var e,n;return((n=(e=Bp[ui])==null?void 0:e[t.id])==null?void 0:n[0])??t.city},kp=t=>{var e,n;return((n=(e=Bp[ui])==null?void 0:e[t.id])==null?void 0:n[1])??t.country},f2=t=>ui==="en"?SA(t.country):kp(t),BR=(t,e)=>{const[n,i]=Ne(t,e).split("|");return i?[n,i]:["",n]};function kR(t=document){for(const e of t.querySelectorAll("[data-t]"))e.textContent=Ne(e.dataset.t);for(const e of t.querySelectorAll("[data-a]"))e.setAttribute("aria-label",Ne(e.dataset.a))}const u2=t=>document.getElementById(t),d2=matchMedia("(prefers-reduced-motion: reduce)");let E0=0,Bf=0,A0=0,kf=!1;const T0=t=>{E0=t,u2("shells").textContent=Hn(t)};function h2(){A0++;for(const t of document.querySelectorAll(".coin"))t.remove()}function Hs(t){h2(),kf=!1,Bf=t,T0(t)}function zR(t,e,n,i,s){const r=A0,a=i.getBoundingClientRect(),o=a.left+a.width/2,l=a.top+a.height/2;let c=0;for(let f=0;f<n;f++){const u=document.createElement("div"),h=f/n*6.28+Math.random(),d=30+Math.random()*30,p=t+Math.cos(h)*d,x=e+Math.sin(h)*d*.7-20;u.className="coin",u.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-coin"/></svg>',document.body.append(u);const m=(g,_,M,b=0)=>`translate(${g}px, ${_}px) scale(${M}) rotateY(${b}deg)`;u.animate([{transform:m(t,e,.2),easing:"cubic-bezier(.1,.8,.3,1)"},{transform:m(p,x,1,360),offset:.36,easing:"cubic-bezier(.6,0,.8,.5)"},{transform:m(o,l,.7,720)}],{duration:560,delay:f*34,fill:"both"}).onfinish=()=>{u.remove(),r===A0&&(i.animate([{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:160}),s(++c))}}}function p2(t,e,n,i,s){if(d2.matches||!n){Hs(i);return}kf||T0(i-n),kf=!0,Bf=i;const r=Math.max(6,Math.min(12,Math.round(n/6)));zR(t,e,r,u2("purse").querySelector(".ico"),a=>{a%2&&s(a),T0(a===r?Bf:E0+(Bf-E0)/(r-a+1)),a===r&&(kf=!1)})}const wu=()=>d2.matches,Dn={opens:25,first:4,climb:7,most:260,spread:30,order:["","searchlight","","airdrop","","truck","","roadblock"],gaps:[.35,.5,.7,.9,1.2,1.6,2.2],ahead:25,pace:{to:1.2,over:6e3},crowd:2600,mark:1e3,bonus:50},HR=90;function zp(t,e){const n=Dn,i=n.order[e%n.order.length]||null,s=Math.min(n.most,n.first+n.climb*e),r=yi(t*7919+e*104729+1),a=[];for(let o=s;o<=s+HR&&(o<=s+(e?Math.min(n.spread,6+2*e):2)||!a.length);o++)nv(o)===i&&a.push(o);return a[Math.floor(r()*a.length)]}const GR=["m","sg","cs","ce","db","off","drop"],f1=(t,e)=>{const n={...t};for(const i of GR)n[i]!==void 0&&(n[i]+=e);return n};function VR(t,e){const n=t.endless,i=cc(e.level),s=i.v,r=n.parts.at(-1),a=i.window*.3,o=e.list.filter(u=>u.m<9*s),l=r?t.list.filter(u=>u.m>r.to-4*s):[];let c=0;if(r)for(const u of Dn.gaps){c=r.to+u*s;const h=[...l,...o.map(x=>f1(x,c))],d=r.to-.2*s,p=c+5*s;if(!(u!==Dn.gaps.at(-1)&&!Ap(h))&&[0,1].every(x=>{const m=[x===0,x===1];return!Mi(l,d,r.to+.1*s,s,{lanes:m})||Mi(h,d,p,s,{lanes:m,pad:a})}))break}const f=n.count;n.count+=e.list.length,t.list.push(...e.list.map((u,h)=>({...f1(u,c),id:f+h,was:!1,inWay:!1,hit:!1,near:!1,done:!1}))),t.coins.push(...e.coins.map(u=>({...u,m:u.m+c,got:!1}))),t.drops.push(...e.drops.map(u=>({...u,m:u.m+c,lock:u.lock+c,lane:null,left:null,done:!1,hit:!1}))),t.rams.push(...e.rams.map(u=>({...u,at:u.at+c,end:u.end+c,hit:u.hit+f,done:!1,struck:!1,aimed:!1,off:!1,left:null}))),n.parts.push({level:e.level,finale:e.finale,from:c,to:c+i.goal,first:f,cfg:{...i,goal:1/0},coins:e.coins.length,way:e.way.map(u=>u+c)})}function WR(t,e=dv){const n=zp(t,0),i=hv({...cc(n),goal:1/0});return i.endless={seed:t,lay:e,made:0,at:-1,count:0,parts:[]},i.turn=u1,i.pace=Dn.pace,Hp(i),u1(i),i}const $R=t=>{const e=t.endless;return e.parts.at(-1).to-t.D<Dn.ahead*t.cfg.v?zp(e.seed,e.made):0};function Hp(t,e){const n=t.endless,i=zp(n.seed,n.made);e&&e.level!==i||(VR(t,e||n.lay(i)),n.made++)}function u1(t){const e=t.endless;e.parts.at(-1).to-t.D<170&&Hp(t);const n=e.parts[e.at+1];if(!n||t.D<n.from)return null;if(e.at++,t.cfg=n.cfg,t.per=n.coins,t.finale=n.finale,t.part=n,t.damage=0,t.beam=n.finale==="searchlight"?sv(n.level):null,t.lit=!1,t.beam&&(t.beam.from=n.from+2.5*n.cfg.v),e.at>1){const i=e.parts.shift();e.at--;const s=e.parts[0];t.list.splice(0,s.first-t.gone),t.gone=s.first;const r=t.coins.findIndex(a=>a.m>=i.to);t.coins.splice(0,r<0?0:r),t.coinAt=Math.max(0,t.coinAt-Math.max(0,r)),t.rams=t.rams.filter(a=>a.hit>=s.first),t.drops=t.drops.filter(a=>a.m>s.from)}return{type:"section",part:n}}const me=t=>document.getElementById(t),XR=["home","garage","upgrades","passport","daily","settings","help"],gf=["home","garage","passport","settings"];function qR(t){const e=(s,r,a=1)=>`<use href="#i-coin" x="${s-14*a}" y="${r-14*a}" width="${28*a}" height="${28*a}"/>`,n=(s,r,a)=>Array.from({length:a},(o,l)=>{const c=r-l*7;return`<path d="M${s-15} ${c-7}v6a15 5 0 0 0 30 0v-6z" fill="#d9861f"/><path d="M${s+5} ${c-7}v10.700a15 5 0 0 0 10-4.700v-6z" fill="#a95a18"/><path d="M${s-11} ${c-3}v5M${s-6} ${c-2}v5M${s-1} ${c-2}v5" stroke="#a95a18" stroke-width="1.300"/><ellipse cx="${s}" cy="${c-7}" rx="15" ry="5" fill="#ffc643"/><ellipse cx="${s}" cy="${c-7}" rx="10.500" ry="3.100" fill="#ffdc7d" stroke="#c47414" stroke-width="1"/>`}).join("");if(t===1)return jr(n(48,98,2)+e(78,90));if(t===2)return jr(n(42,96,4)+n(74,98,2)+e(98,94,.85));if(t===3)return jr(n(60,90,7)+n(34,98,4)+n(86,98,3));if(t===4)return jr(n(46,88,9)+n(78,88,7)+n(28,100,4)+n(60,102,3)+n(94,100,4));const i=s=>`${e(s-14,42,.9)}${e(s+14,42,.9)}${e(s,35)}<path d="M${s-25} 48q25 9 50 0l-5 12q20 14 14 34-3 12-15 12h-38q-12 0-15-12-6-20 14-34z" fill="#a34a24"/><path d="M${s-20} 60q20 7 40 0" stroke="#6b2c14" stroke-width="5" fill="none"/><path d="M${s-26} 84q-1 14 10 17" stroke="#c9713f" stroke-width="4" fill="none"/>${e(s,84,.9)}`;return jr(t===5?i(60):t===6?i(66)+n(24,104,5)+e(98,98,.9):`<path d="M18 46q4-32 42-32t42 32z" fill="#7a4a24"/><path d="M18 46q4-32 42-32t42 32" fill="none" stroke="#e7b23c" stroke-width="5"/>${[34,60,86].map(s=>e(s,54)).join("")}${e(47,45)}${e(73,45)}<path d="M16 62h88v42H16z" fill="#8d5629"/><path d="M16 62h88v7H16zM16 97h88v7H16zM22 62h7v42h-7zM91 62h7v42h-7z" fill="#e7b23c"/><path d="M52 66h16v18H52z" fill="#f6d064"/><circle cx="60" cy="74" r="3" fill="#5a3517"/>${e(14,102,.85)}${e(106,102,.85)}`)}const jr=t=>`<svg viewBox="0 0 120 116" aria-hidden="true">${t}</svg>`,YR=t=>`<span class="stars" role="img" aria-label="${[1,2,4].filter(e=>t&e).length}/3 ★">${[1,2,4].map(e=>`<svg class="ico${t&e?" lit":""}" aria-hidden="true"><use href="#i-star"/></svg>`).join("")}</span>`,KR=t=>[...t].reduce((e,n)=>e+(n>"⺀"?1.75:1),0);function JR(t,e,n){if(t===2)return`<i class="miss" aria-hidden="true">${e}/${n}</i>`;const i=Ne("noHits"),s=i.includes(" ")||i.length<5?i.split(" "):[i.slice(0,2),i.slice(2)];return`<i class="miss words" style="--long:${Math.max(...s.map(KR))}" aria-hidden="true">${s.map(r=>`<span>${r}</span>`).join(" ")}</i>`}const ZR=(t,e,n,{kind:i,need:s})=>[[1,Ne("escaped")],[2,`${t&2?"":`${n}/`}${s} ${Ne(i)}`],[4,Ne("noHits")]].map(([r,a],o)=>{const l=t&r;return`<li class="${l?"lit":""}${l&~e?" new":""}" style="--i:${o}" tabindex="0" aria-label="${a}: ${l?1:0}/1 ★"><svg class="ico" aria-hidden="true"><use href="#i-star3"/></svg>${l||r===1?"":JR(r,n,s)}<b>${a}</b></li>`}).join("");function QR(t,e,n,i,s){const r=t.size-i,a=r?Ne(e.lap===1?"more":"moreAgain",{n:r,to:f2(e.place)}):Ne("finished",{to:kp(t.place)});return`<span class="trip" role="img" aria-label="${i}/${t.size}, ${a}">${n}<i class="way${r?"":" full"}" style="--from:${(i-(s?1:0))/t.size*100}%;--at:${i/t.size*100}%"><em></em><b>${i}/${t.size}</b></i><span class="next${r?"":" open"}">${Ls(e.place.flag)}</span></span>`}const d1=(t,e)=>`<span class="tally" role="img" aria-label="${t}/${e}">${t}/${e}</span>`;function jR(t){const{save:e}=t;let n="home",i=e.ride,s=ma[0].id,r=null,a="";const o=R=>Li.find(U=>U.id===R)||Li[0],l=()=>t.coins(e.shells),c=()=>FE(Li.filter(R=>mo(e,R.id)),e.owned,e.shells),f=()=>BE(e.daily,Pg()),u=R=>c0(o(R),e.parts[R]);function h(R){var U;n=R;for(const J of XR)me(J).hidden=J!==R;me("menu").dataset.screen=R,me("menu").hidden=!1,l();for(const J of me("tabs").children)J.dataset.to===R?J.setAttribute("aria-current","page"):J.removeAttribute("aria-current");R!=="garage"&&t.stage.show(o(e.ride)),me("garageDot").hidden=!((U=c())!=null&&U.ready),{home:g,garage:M,upgrades:S,passport:D,daily:y,settings:k,help(){me("helpOk").focus({preventScroll:!0})}}[R]()}function d(R){if(!(me("menu").hidden||R===n)){if(t.sound("click"),R==="garage"){const U=c();i=U!=null&&U.ready?U.car.id:e.ride}h(R)}}const p=(R,U,J)=>{if(!U)return;const pe=R.getBoundingClientRect(),$=U.getBoundingClientRect();R.scrollTo({left:R.scrollLeft+$.left+$.width/2-pe.left-pe.width/2,behavior:J?"instant":"smooth"})},x='<svg class="ico" aria-hidden="true"><use href="#i-coin"/></svg>',m=(R,U,J)=>{me(R).disabled=J,me(R).innerHTML=`<span>${U}</span>`};function g(){const R=e.level,U=t.plan(R),J=Math.max(1,U.stop-2);t.home(R),me("playLvl").textContent=Ne("lvl",{n:R}),me("play").setAttribute("aria-label",`${Ne("play")}: ${Ne("level",{n:R})}`),go(me("play")),me("endless").classList.toggle("shut",R<=Dn.opens),me("eopens").textContent=`${R-1}/${Dn.opens}`,me("endless").setAttribute("aria-label",R<=Dn.opens?`${Ne("endless")}: ${Ne("locked")}, ${R-1}/${Dn.opens}`:Ne("endless")),me("route").innerHTML=Array.from({length:5},(pe,$)=>{const re=J+$,ye=t.plan(Rr(re)).place;return`<li class="${re===U.stop?"on":re<U.stop?"past":""}" aria-label="${ro(ye)}">${Ls(ye.flag)}${re<U.stop?'<svg class="ico" aria-hidden="true"><use href="#i-tick"/></svg>':re===U.stop?d1(U.part-1,U.size):""}</li>`}).join("")}function _(){const R=f(),U=new Date,J=new Date(U.getFullYear(),U.getMonth(),U.getDate()+1),pe=Math.ceil((J-U)/6e4),$=`${Math.floor(pe/60)}h ${pe%60}m`;n==="daily"&&!R.ready&&(me("dnote").textContent=`Next bonus in ${$}`)}function M(){const R=me("cars");if(r||(r=t.pictures()),!R.children.length)for(const U of Li){const J=document.createElement("button");J.className="tile",J.dataset.id=U.id,J.innerHTML=`<img alt="${U.name}"><em></em>`,J.addEventListener("click",()=>{t.sound("click"),b(U.id)}),R.append(J)}b(i,!0)}function b(R,U){var ke;i=R;const J=o(R),pe=e.owned.includes(R),$=mo(e,R),re=e.ride===R,ye=J.price>e.shells;t.stage.show(J,!1,!$),!U&&a!==R&&t.horn(R),a=R;for(const ce of me("cars").children){const oe=ce.dataset.id===R,Re=e.owned.includes(ce.dataset.id),we=mo(e,ce.dataset.id);ce.classList.toggle("on",oe),ce.classList.toggle("own",Re),ce.classList.toggle("open",we);const Je=r[we?ce.dataset.id:`${ce.dataset.id}?`],Ze=ce.firstElementChild;Ze.getAttribute("src")!==Je&&(Ze.src=Je),ce.style.setProperty("--part",`${((ke=El(e))==null?void 0:ke.id)===ce.dataset.id?El(e).part:0}%`),ce.setAttribute("aria-pressed",oe),ce.querySelector("em").innerHTML=Re?`<svg class="ico" aria-label="${Ne("owned")}"><use href="#i-tick"/></svg>`:`${x}${Hn(o(ce.dataset.id).price)}`,oe&&p(me("cars"),ce,U)}if(me("vpay").hidden=!re,me("gcar").hidden=$,t.stage.hide(!$),!$){const ce=El(e),oe=(ce==null?void 0:ce.id)===R?ce.part:0,Re=t.shape(J),we=me("gcar");we.querySelector(".dark").src=Re.dark,we.querySelector(".full").src=Re.full;for(const[Je,Ze]of[["--ratio",Re.ratio],["--x",`${Re.x}%`],["--y",`${Re.y}%`],["--up",`${oe?Re.low+oe/100*(Re.high-Re.low):0}%`]])we.style.setProperty(Je,Ze);we.querySelector(".pct").textContent=oe?`${oe}%`:"",we.setAttribute("aria-label",`${J.name}: ${oe?Ne("unlocked",{n:oe}):Ne("locked")}`)}me("take").toggleAttribute("hidden",re),m("take",re?Ne("driving"):pe?Ne("drive"):`${x}${Hn(J.price)}`,re||!pe&&(ye||!$)),me("take").setAttribute("aria-label",re?Ne("driving"):pe?`${Ne("drive")}: ${J.name}`:$?`${Ne("buy")}: ${J.name}, ${Hn(J.price)} ${Ne("coins")}`:`${J.name}: ${Ne("locked")}`)}function A(){const R=o(i);if(e.owned.includes(R.id))t.sound("click");else{if(!Fx(e,R.id))return;t.sound("win"),t.cheer()}e.ride=R.id,t.store(),h("garage")}function S(){r||(r=t.pictures());const R=e.parts[e.ride],U=u(e.ride);me("uname").textContent=o(e.ride).name,me("parts").innerHTML=ma.map((J,pe)=>{const $=Ux(J.id,R),re=$.cost===null,ye=re?null:c0(o(e.ride),{...R,[J.id]:$.at+1}),ke=Cg(U)[pe].text;return`<div class="part${J.id===s?" on":""}" data-id="${J.id}"><i class="lvl" aria-label="Level ${$.at} of ${$.most}"><small>LVL</small>${$.at}</i><img alt="" src="${r[J.id]}"><div><b>${J.name}</b><p>${J.stat}</p><p class="gain">${ke}${re?"":` <span aria-label="then">▸</span> <em>${Cg(ye)[pe].text}</em>`}</p></div><button class="btn green" data-buy="${J.id}" aria-label="${re?`${J.name} is at its best`:`Buy ${J.name} for ${Hn($.cost)} coins`}"${re||$.cost>e.shells?" disabled":""}><span>${re?"Max":`${x}${Hn($.cost)}`}</span></button></div>`}).join("")}function v(R){if(s=R,!OE(e,R))return;t.store(),t.sound("perfect"),h("upgrades");const U=me("parts").querySelector(`[data-id=${R}]`);U.classList.add("pop"),U.querySelector("button").focus({preventScroll:!0})}function y(){const R=f();me("days").innerHTML=ia.map((U,J)=>{const pe=J<R.done?"done":J===R.done&&R.ready?"now":"shut";return`<li class="${pe}"><div class="card3"><span class="day">Day ${J+1}</span>${qR(J+1)}<strong>${Hn(U)}</strong></div><span class="tag"><span>${pe==="done"?"Collected":pe==="now"?"Today":"Locked"}</span></span></li>`}).join(""),me("collect").disabled=!R.ready,me("collectText").textContent=R.ready?`Collect ${Hn(ia[R.done])}`:"Collected",me("dnote").textContent=R.ready?"Come back each day. The bonus grows, and a missed day never resets it.":"",_()}function P(){var J;const R=f();if(!R.ready)return;e.shells+=ia[R.done],e.lifetime+=ia[R.done],e.daily={count:(((J=e.daily)==null?void 0:J.count)||0)+1,last:Pg()},t.store(),t.sound("win");const U=me("collect").getBoundingClientRect();t.fly(U.left+U.width/2,U.top+U.height/2,ia[R.done]),y()}const T=R=>{for(let U=jx(e.level),J=0;U>0&&J<90;U--,J++)if(t.plan(Rr(U)).place.id===R)return U;return 0};function L(R){if(me("stamps").hidden=!!R,me("levels").hidden=!R,me("pback").hidden=!R,!R)return;const U=Rr(R),J=t.plan(U).place;me("ptitle").innerHTML=`${Ls(J.flag)} ${ro(J)}`,me("levels").classList.toggle("many",d0(R)>5),me("levels").innerHTML=Array.from({length:d0(R)},(pe,$)=>{const re=U+$,ye=re<=e.level;return`<li><button class="btn ${re===e.level?"green":"blue"}" data-level="${re}"${ye?"":" disabled"} aria-label="${Ne("level",{n:re})}"><span><b>${re}</b>${YR(ye?t.stars(re):0)}</span></button></li>`}).join("")}function D(){me("ptitle").innerHTML=`${Ne("passport")} <span id="pcount"></span>`,L(0);const R=t.plan(e.level);me("pcount").textContent=`${e.stamps.length}/${Br}`,me("stamps").innerHTML=Dr.map((U,J)=>{const pe=e.stamps.includes(U.id),$=!pe&&U===R.place,re=pe||$?T(U.id):0,ye=re?`button data-stop="${re}" aria-label="${ro(U)}"`:"div";return`<li class="${pe?"got":$?"here":""}"><${ye} class="tile2">${pe?Uv(U,J):`<span class="blank"><span class="where" role="img" aria-label="${ro(U)}" title="${ro(U)}">${Ls(U.flag)}</span>${$?d1(R.part-1,R.size):Ne("level",{n:Rr(J+1)})}</span>`}</${re?"button":"div"}></li>`}).join("")}const O=R=>{me("sure").hidden=!R,me("menu").inert=R,R&&me("resetNo").focus({preventScroll:!0})},F=R=>{var U;me("settings").classList.toggle("picking",R),me("langs").hidden=!R,me("setLang").setAttribute("aria-expanded",R),R&&((U=me("langs").querySelector("[aria-pressed=true]"))==null||U.focus({preventScroll:!0}))};function k(){F(!1);const R=me("setLang").querySelector(".which");R.innerHTML=`${Ls(qg[io()])}<span class="full">${Su[io()]}</span><span class="code">${io().toUpperCase()}</span>`,R.lang=io(),me("langs").innerHTML=Object.entries(Su).map(([U,J])=>`<button class="btn ${U===io()?"green":"blue"}" lang="${U}" data-lang="${U}" aria-label="${J}" aria-pressed="${U===io()}"><span>${Ls(qg[U])}<span class="full">${J}</span><span class="code">${U.toUpperCase()}</span></span></button>`).join("");for(const[U,J]of[["setSound",!e.muted],["setMusic",e.music]])me(U).setAttribute("aria-checked",J),me(U).querySelector("em").textContent=Ne(J?"on":"off")}const B=(R,U,J)=>R[(R.findIndex(pe=>pe.id===U)+J+R.length)%R.length].id;function z(R){if(n==="garage")b(B(Li,i,R));else if(n==="upgrades")s=B(ma,s,R),S();else return!1;return!0}const K=()=>{t.sound("click"),me("play").blur(),t.play(e.level)};for(const R of me("tabs").children)R.addEventListener("click",()=>d(R.dataset.to));me("howto").addEventListener("click",()=>{me("howto").blur(),d("help")}),me("social").addEventListener("click",R=>{const U=R.target.closest("a");U&&(U.blur(),t.sound("click"))}),me("helpOk").addEventListener("click",()=>{me("helpOk").blur(),d("home")}),window.ResizeObserver&&new ResizeObserver(()=>{const R=me("cars");if(!R.clientWidth)return;const U=getComputedStyle(R),J=parseFloat(U.columnGap),pe=R.clientWidth-parseFloat(U.paddingLeft)*2;R.style.setProperty("--n",Math.max(1,Math.round((pe+J)/(parseFloat(U.getPropertyValue("--tile"))+J)))),p(R,R.querySelector(".on"),!0)}).observe(me("cars"));for(const R of document.querySelectorAll(".arrow"))R.addEventListener("click",()=>{t.sound("click"),z(Number(R.dataset.go))});me("take").addEventListener("click",A),me("parts").addEventListener("click",R=>{const U=R.target.closest("[data-buy]");U&&v(U.dataset.buy)}),me("collect").addEventListener("click",P),me("play").addEventListener("click",K),me("endless").addEventListener("click",()=>{const R=me("endless");if(R.blur(),e.level<=Dn.opens){t.sound("wonky"),R.classList.remove("no"),R.offsetWidth,R.classList.add("no");return}t.sound("click"),t.endless()}),me("stamps").addEventListener("click",R=>{var J;const U=R.target.closest("[data-stop]");U&&(t.sound("click"),L(Number(U.dataset.stop)),(J=me("levels").querySelector("button:not(:disabled)"))==null||J.focus({preventScroll:!0}))}),me("levels").addEventListener("click",R=>{const U=R.target.closest("[data-level]");U&&(t.sound("click"),t.play(Number(U.dataset.level)))}),me("pback").addEventListener("click",()=>{t.sound("click"),D()});const W=()=>{t.sound("click"),O(!1),me("reset").focus({preventScroll:!0})};return me("reset").addEventListener("click",()=>{t.sound("click"),O(!0)}),me("resetNo").addEventListener("click",W),me("sure").addEventListener("click",R=>{R.target===me("sure")&&W()}),me("resetYes").addEventListener("click",()=>{t.sound("click"),O(!1),i="pip",t.reset()}),me("setLang").addEventListener("click",()=>{t.sound("click"),F(!0)}),me("langs").addEventListener("click",R=>{const U=R.target.closest("[data-lang]");U&&(t.sound("click"),t.speak(U.dataset.lang),h("settings"),me("setLang").focus({preventScroll:!0}))}),me("setSound").addEventListener("click",()=>{e.muted=!e.muted,t.store(),t.audio(),t.sound("click"),k()}),me("setMusic").addEventListener("click",()=>{e.music=!e.music,t.store(),t.audio(),t.sound("click"),k()}),setInterval(()=>{me("menu").hidden||_()},2e4),{show:h,screen:()=>n,refresh:()=>h(n),faces:R=>{r||(r=R)},key(R){if(!me("sure").hidden){if(R==="Escape")W();else if(R==="ArrowLeft"||R==="ArrowRight")me(R==="ArrowLeft"?"resetNo":"resetYes").focus();else return!1;return!0}if(R==="Escape"&&!me("levels").hidden&&n==="passport")return D(),!0;if(R==="Escape"&&n==="settings"&&!me("langs").hidden)return F(!1),!0;if(R==="Escape"&&n!=="home")return d("home"),!0;if(R==="KeyQ"||R==="KeyE"){const U=gf.indexOf(n);return d(gf[(U+(R==="KeyE"?1:-1)+gf.length)%gf.length]),!0}if(R==="ArrowLeft"||R==="ArrowRight")return z(R==="ArrowLeft"?-1:1);if(R==="Enter"){const U=document.activeElement;if(U&&U!==document.body&&!U.closest("#tabs, .tile"))return!1;const J={home:me("play"),garage:me("take"),upgrades:me("parts").querySelector(".on button")}[n];return J?(J.click(),!0):!1}return!1}}}const Tn={level:1,again:2,within:.35,slow:.3,settle:.7,back:1.5,holds:2,soon:1.4,sooner:1.9,room:.32,stop:23,brake:10},ch=t=>Math.min(1,Math.max(0,t)),e5=t=>t*t*(3-2*t),t5=(t,e=Tn.stop,n=1)=>({from:t,stop:e,k:n,t:0,up:0,base:n,done:!1});function n5(t,e,n){t.t+=n;const i=t.k+(Tn.slow-t.k)*e5(ch(t.t/Tn.settle));return e.lane===t.from&&!t.done?(t.up=0,t.base=i*ch((t.stop-e.D)/Tn.brake)):(t.up+=n,t.base+(1-t.base)*(1-(1-ch(t.up/Tn.back))**2.4))}const i5=(t,e)=>e.lane!==t.from&&e.p===e.lane,s5=t=>t.done&&t.up>=Tn.back,m2=t=>Math.min(...t.list.filter(e=>!e.hit&&!e.over&&!e.pack&&(e.to??e.lane)===t.lane).map(e=>e.m-rs(e)).filter(e=>e>t.D+Tn.room*.5*t.cfg.v))-t.D,xf=(t,e=Tn.sooner)=>t.p===t.lane&&!rv(t)&&m2(t)<e*t.cfg.v,g2=(t=!1)=>({once:t,lesson:null,count:0,k:1,to:null});function r5(t,e,n){if(t.once)return t.to!==null?(e.lane===t.to||e.hot||!xf(e))&&(t.to=null):!t.count&&!e.hot&&e.D<e.cfg.goal*Tn.within&&xf(e)&&(t.to=1-e.lane,t.count=1),1;let i=t.lesson;const s=t.count===0;return(!i||i.done)&&t.to===null&&!e.hot&&(s||xf(e,t.count<Tn.holds?Tn.soon:Tn.sooner))&&(t.to=1-e.lane,t.count++<Tn.holds&&(i=t.lesson=t5(e.lane,s?Tn.stop:e.D+m2(e)-Tn.room*e.cfg.v,t.k))),i&&!i.done?t.to=e.lane===i.from?1-i.from:null:t.to!==null&&(e.lane===t.to||e.hot||!xf(e))&&(t.to=null),t.k=1,i&&(t.k=n5(i,e,n),!i.done&&i5(i,e)&&(i.done=!0),s5(i)&&(t.lesson=null)),t.k}const Hr={ram:2,ramp:1,at:2,slow:.3,stroll:.45,sees:36,near:11,calls:1.5,down:5,up:4,soft:2.6,most:5,brake:9,spare:.14},a5=(t={},e=!0)=>({ramps:e,ram:t.ram||0,ramp:t.ramp||0,on:null,what:null,to:null,k:1,plan:null,lane:-1,up:Hr.up}),o5=(t,e)=>e.aimed&&!e.off&&!e.done&&t.lane===e.lane&&t.D>e.at-Hr.calls*t.cfg.v&&t.D<e.at;function l5(t,e){const{v:n,goal:i}=t.cfg,s=Math.min(i,e),r=[...t.list.filter(o=>!o.hit&&o.m>t.D-50&&o.m<s+60),...t.rams.filter(o=>!o.done&&!o.off).map(ql)],a=(o,l)=>{var c;return(c=Mi(r,o,s,n,{lanes:[t.lane===0,t.lane===1],pad:l}))==null?void 0:c.taps[0]};for(const o of[t.cfg.window*.15,0]){const l=Mi(r,t.D,s,n,{lanes:[t.lane===0,t.lane===1],pad:o});if(!l)continue;if(!l.taps.length)return null;const c=l.taps[0];let f=c;for(;f<s&&a(f+1,o)<=f+1.5;)f++;return{from:c,stop:Math.max(c+1.5,f-Hr.spare*n)}}return!1}function c5(t,e,n){const{v:i}=e.cfg,s=Hr;let r=1;if(!t.on&&!e.hot&&!e.air&&!e.over&&e.p===e.lane){const a=t.ram<s.ram&&e.rams.find(c=>o5(e,c)),o=t.ramps&&t.ramp<s.ramp&&e.list.find(c=>c.type==="ramp"&&!c.done&&c.lane!==e.lane&&e.D>c.m-c.l-s.sees&&e.D<c.m-c.l-s.near),l=a||o;l&&l!==t.what&&!e.drops.some(c=>!c.done&&c.m>e.D&&c.lock<e.D+60)&&(t.what=l,t.on=a?"ram":"ramp",t.lane=-1)}if(t.on){const a=t.what,o=a.m-a.l;t.up=s.up,e.p===e.lane&&t.lane!==e.lane&&(t.lane=e.lane,t.plan=l5(e,t.on==="ram"?a.end+.6*i:a.m));const l=e.lane===t.lane&&t.plan,c=e.hot||e.over||t.plan===!1||(t.on==="ram"?e.lane!==a.lane||a.done||e.D>=a.at:e.D>o-s.near&&e.lane===a.lane||e.D>o);t.to=!c&&l&&e.D>=l.from?1-e.lane:null,c?(t.on==="ramp"&&(t.up=s.soft),t.plan!==!1&&!e.hot&&!e.over&&t[t.on]++,t.on=null):r=l&&e.D>l.from-3?s.slow:s.stroll;const f=t.k;return t.k+=(r-t.k)*(1-Math.exp(-n*(r<t.k?s.down:t.up))),!c&&l&&(t.k=Math.max(Math.min(t.k,Math.max(0,(l.stop-e.D)/s.brake)),f-s.most*n)),t.k}return t.to=null,t.k<1&&(t.k+=(1-t.k)*(1-Math.exp(-n*t.up)),t.k>.995&&(t.k=1)),t.k}const j=t=>document.getElementById(t),dc=zA,zf=t=>{var e;return(e=window.loaded)==null?void 0:e.call(window,t)};zf(60);const Ct=matchMedia("(prefers-reduced-motion: reduce)").matches,f5=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;document.body.classList.toggle("touch",f5);const x2=()=>document.documentElement.classList.add("finger");matchMedia("(pointer: coarse)").matches&&x2();addEventListener("pointerdown",t=>{t.pointerType==="touch"&&x2()},!0);const v2="park-it-escape",u5=["park-it-chase","pier-pressure"],ge={level:1,shells:0,lifetime:0,stamps:[],owned:["pip"],open:[],ride:"pip",muted:!1,music:!0,daily:null,parts:{},progress:{},stars:{},best:{},endless:0,fevers:0,met:null,gen:du},_2=t=>ge.stars[t]|(t<ge.level?1:0);try{const t=JSON.parse(localStorage.getItem(v2));if(t&&typeof t=="object")Object.assign(ge,t);else for(const e of u5){const n=JSON.parse(localStorage.getItem(e));if(!(!n||typeof n!="object")){for(const i of["shells","lifetime","owned","ride","muted","music"])n[i]!==void 0&&(ge[i]=n[i]);break}}}catch{}Number.isInteger(ge.level)&&ge.level>0||(ge.level=1);for(const t of["stamps","owned","open"])Array.isArray(ge[t])||(ge[t]=t==="owned"?["pip"]:[]);(!ge.progress||typeof ge.progress!="object")&&(ge.progress={});ge.owned.includes("pip")||ge.owned.unshift("pip");ge.owned.includes(ge.ride)||(ge.ride="pip");(!ge.parts||typeof ge.parts!="object")&&(ge.parts={});for(const t of["shells","endless","fevers"])Number.isFinite(ge[t])||(ge[t]=0);for(const t of["stars","best"])(!ge[t]||typeof ge[t]!="object")&&(ge[t]={});HE(ge);ge.gen=du;ge.stamps=Dr.filter((t,e)=>Rr(e+2)<=ge.level).map(t=>t.id);const Gs=()=>{try{localStorage.setItem(v2,JSON.stringify(ge))}catch{}};c2(l2([new URLSearchParams(location.search).get("lang"),ge.lang,...navigator.languages||[navigator.language]]));const _n=new LE({canvas:j("view"),antialias:!1,powerPreference:"high-performance"});_n.debug.checkShaderErrors=!1;_n.shadowMap.enabled=!0;_n.toneMapping=X0;const d5=matchMedia("(pointer: coarse)").matches,xl=NT();wT(_n);const St=new Lo,An=new jn(18,1,4,420);St.background=new Be;St.fog=new rp("#fff",60,130);const Hf=new _x,Gn=new o0;Gn.castShadow=!0;Gn.shadow.mapSize.set(...d5?lo.map:lo.wide);Gn.shadow.normalBias=.05;Gn.shadow.radius=1;Object.assign(Gn.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:130});const sr=wR(_n),Gp=ST();let Ds=null;St.add(Hf,Gn,Gn.target,Gp.group);const h5=new pr(1,1).rotateX(-Math.PI/2),Ht=new bn,Jl=new Be,Eu=1800,Ns=new Pr(h5,new Kt({color:"#15121d",transparent:!0,opacity:.6,depthWrite:!1}),Eu);Ns.frustumCulled=!1;Ns.renderOrder=2;St.add(Ns);let vf=0;const Us=[null,null],Oo=420,ts=new Pr(new Lu(1,2),new mr({emissive:"#ffffff",emissiveIntensity:.12}),Oo);ts.frustumCulled=!1;ts.castShadow=!0;ts.setColorAt(0,Jl.set("#ffffff"));St.add(ts);const R0=new n0(new Float32Array(Oo),1),Vp=new Kt({transparent:!0,depthWrite:!1,map:Xn(128,128,t=>{const e=(n,i)=>{t.fillStyle=n;for(const[s,r,a]of i)t.beginPath(),t.arc(s,r,a,0,7),t.fill()};t.filter="blur(1.5px)",e("#c9cfe6",[[64,70,40],[34,74,25],[94,74,25],[50,44,27],[82,46,25]]),e("#ffffff",[[62,62,37],[36,68,21],[90,66,21],[50,42,23],[80,44,21]])})});Vp.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float fade; varying float vFade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFade = fade;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFade;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a *= vFade;`)};const Ci=new Pr(new pr(1,1),Vp,Oo);Ci.geometry.setAttribute("fade",R0);Ci.frustumCulled=!1;Ci.renderOrder=5;Ci.setColorAt(0,Jl);St.add(Ci);ts.count=Ci.count=1;const M2=Array.from({length:Oo},()=>({life:0}));let fh=0;const b2="#ff2418",y2="#2458ff",Gf=new Lb("#fff",0,46,1.55),h1=[b2,y2].map(t=>new Be(t));St.add(Gf);const p5=[b2,y2].map(t=>{const e=ti(new Kt({color:t,map:ku().map,transparent:!0,blending:ya,depthWrite:!1,fog:!1,opacity:0}),22,13,0,.07,0,!1);return e.renderOrder=4,e.material.color.multiplyScalar(1.8),St.add(e),e}),Zl=new Cb("#ffe2a0",0,26,.5,.7,1.2);St.add(Zl,Zl.target);function Nt(t,e){for(let n=0;n<t;n++){const i=Math.random()*6.28,s=Math.random(),r=fh;fh=(fh+1)%Oo;const a=e.life*(.6+s*.5);M2[r]={x:e.x+Math.cos(i)*s*(e.spread||.3),y:e.y,z:e.z+Math.sin(i)*s*(e.spread||.3),vx:Math.cos(i)*e.out*s+(e.vx||0),vy:e.up*(.5+s),vz:Math.sin(i)*e.out*s+(e.vz||0),g:e.g,life:a,full:a,size:e.size*(.6+Math.random()*.6),grow:!!e.grow,dye:new Be(e.grow&&!e.dye?"#ffffff":Array.isArray(e.color)?e.color[n%e.color.length]:e.color)}}}let Oe="menu",It=0,cn=0,Vn=!1,Pn,Yt=1,je,V=null,Ql=0,Un=0,Lt=null,Ke=null,dn,p1,Wp=0;const X={x:-2.1,s:0,yaw:0,speed:0},Ln={roll:0,pitch:0,nose:0},Co={yawV:0,rollV:0,out:0,outV:0,side:0};let bi=Rp("pip"),rr=null,jl=0,Wu=[],cr=0,C0=!1,ln=null;const Ir=[],ec=QE(),Pa=eA(),ls=ti(new Kt({color:"#ff2a3c",transparent:!0,depthWrite:!1,opacity:0}),3.1,12,0,.055,0,!1);ls.renderOrder=2;const ha=hA(),gi=pA(),Es=dA(),Ji=gA(),S2=()=>(V==null?void 0:V.finale)==="searchlight"||(V==null?void 0:V.finale)==="airdrop";let _f=0;for(const t of[ec,Pa,ls,ha,gi,Es,Ji])t.visible=!1,St.add(t);const Vf=new Map,m5=t=>new Promise(e=>setTimeout(e,t));async function tc(t){const e=dc(t).place.id;for(;!Vf.has(e);)try{Vf.set(e,await aT(e))}catch{await m5(1500)}return Vf.get(e)}const vl=6;let Wf=[],m1=0,sl=null;function g5(){if(m1===Yt)return;m1=Yt;const t=Vf.get(je.place.id);Pn=wv(je,t.sky);for(const e of Wf)St.remove(e),bT(e);Ds&&(St.remove(Ds.group),Ds.dispose()),St.background.set(Pn.sky),St.fog.color.set(Pn.sky),Gn.color.set(Pn.sun),Gn.intensity=Pn.sunI,Hf.color.set(Pn.fill),Hf.groundColor.set(Pn.shade),Hf.intensity=Pn.amb,Zl.intensity=Pn.night*105,Vp.color.set("#ffffff").lerp(Jl.set("#8f9cc8"),Pn.night*.6),Gp.set(Pn.weather),sl==null||sl.dispose(),sl=Ev(_n,Pn),Fu(St,sl,.5),Ds=JE({...t.traffic,line:t.road.line}),St.add(Ds.group),Wf=Array.from({length:vl},(e,n)=>MT(n,t,Pn,je.seed)),St.add(...Wf)}function w2(){for(let t=Ql-1;t<Ql-1+vl;t++){const e=(t%vl+vl)%vl;Wf[e].position.z=-(t-e)*ys}}const P0=vR(j("veil"),j("fog"),Ct);let fr=!1,E2;const L0=new Promise(t=>{E2=t}),x5=!!_n.getContext().getExtension("KHR_parallel_shader_compile");async function Fo(t,e,n=!1){if(fr)return;fr=!0;const i=dc(t).place;j("veilText").textContent="";const s=P0.cover(n);qe("smoke",+n);const r=setTimeout(()=>{j("veilText").textContent=Ne("travel",{to:ro(i)})},900);await Promise.all([tc(t),L0,s]),clearTimeout(r),e(),_c(0),fr=!1,j("veilText").textContent="",requestAnimationFrame(()=>{P0.clear(),qe("clear",+n)}),tc(t+1)}function v5(){V=null,Us[0]=Us[1]=null,Ht.scale.setScalar(0),Ht.updateMatrix();for(let t=0;t<Eu;t++)Ns.setMatrixAt(t,Ht.matrix);Ns.instanceMatrix.clearUpdateRanges(),Ns.instanceMatrix.addUpdateRange(0,Eu*16),Ns.instanceMatrix.needsUpdate=!0,Wu=[],jl=0,Mu(!1),document.body.classList.remove("hot","ebb");for(const t of[ec,Pa,ls,ha,gi,Es,Ji,...Ir])t.visible=!1;j("seen").hidden=!0,ln&&(ln.visible=!1);for(const t of Object.values(xi))for(const e of t)e.visible=!1;Dl.count=_a.count=0,Ds==null||Ds.set([]),va.count=0}function _5(t){dn&&St.remove(dn),dn=Xl(t.id,t.paint),dn.rotation.order="YXZ",St.add(dn),bi=Rp(t.id),rr=jE(bi.fever.flames),rr.visible=!1,dn.add(rr),document.documentElement.style.setProperty("--fire-out",bi.fever.flames[0]),document.documentElement.style.setProperty("--fire",bi.fever.flames[1]),Us[0]=Us[1]=null}let La="",Bo=!1;const g1=t=>`${t} ${ge.ride}`,oa=()=>Oe!=="menu"&&!Bo;function $p(){jt=!1,Oe="menu",Vn=!1,$2(),Kp(),La="",Bo=!1,q2(),$u();for(const t of["card","done","unlock","hud","arrive"])j(t).hidden=!0;document.body.classList.remove("playing"),Zp(),Hs(ge.shells),hc.show("home")}function Xp(t){La!==g1(t)&&(w5(t),La=g1(t))}function M5(){Po=!1,Object.assign(ge,{level:1,shells:0,lifetime:0,stamps:[],owned:["pip"],open:[],ride:"pip",daily:null,parts:{},progress:{},stars:{},best:{},endless:0,fevers:0,met:null}),Wp=0,Gs(),Fo(1,$p)}let jt=!1,Zs,uh=0;function b5(){if(fr)return;const t=1+Math.floor(Math.random()*(ge.level-1));(()=>{jt=!0,La="",Fo(t,()=>pc(t))})()}function y5(){const t=$R(V);if(!(!t||uh===t)){if(uh=t,Zs===void 0)try{Zs=new Worker(new URL(""+new URL("layer-BdIF5W2S.js",import.meta.url).href,import.meta.url),{type:"module"}),Zs.onmessage=e=>{uh=0,V!=null&&V.endless&&!V.over&&Hp(V,e.data)},Zs.onerror=()=>{Zs=null}}catch{Zs=null}Zs==null||Zs.postMessage({level:t})}}const A2=()=>V.list.forEach(t=>{t.show||(t.show={type:"clear",car:{x:0,s:0,yaw:0,kind:t.kind,paint:t.paint,l:t.l,w:t.w}}),t.jolt??(t.jolt=0)});let D0=0,I0=null;function S5(){V.endless.made!==D0&&(D0=V.endless.made,A2()),y5(),V.part!==I0&&(I0=V.part,je.v=V.cfg.v,Au=!1);const t=Math.floor(V.D/Dn.mark);t>N0&&(N0=t,sc(Dn.bonus),xn(`${Hn(t*Dn.mark)} ${Ne("m").toUpperCase()}!`,"best"),qe("good"),H0(Dn.bonus,1))}let N0=0;const hc=jR({speak:t=>{ge.lang=t,Gs(),c2(t)},reset:M5,save:ge,coins:Hs,cheer:()=>Uo(.8),fly:(t,e,n)=>p2(t,e,n,ge.shells,W2),plan:dc,store:Gs,stage:sr,sound:t=>{_u(),qe(t)},audio:()=>{Lp(ge.muted),$v(ge.music)},endless:b5,play:t=>{if(fr)return;jt=!1;const e=Po&&t===ge.level?Z2:pc;Fo(t,()=>e(t))},stars:_2,shape:t=>{const e=_n.domElement.width,n=i2(_n,t);return _n.domElement.width!==e&&(ko(),_c(0)),n},horn:t=>{_u(),bu(Rp(t).horn)},home:t=>Xp(t),pictures:()=>{for(;!T2(1e9););return nc}});let x1=null,nc=null,dh=!1;function T2(t){var i;if(nc)return!0;if(dh&&t<1e9)return!1;x1||(x1=RR(_n));const e=performance.now()+t;let n;do if(n=x1.next(),(i=n.value)!=null&&i.then&&t<1e9)return dh=!0,n.value.then(()=>{dh=!1}),!1;while(!n.done&&performance.now()<e);return n.done&&(nc=n.value),ko(),_c(0),n.done}const v1=new Set;let R2=!1;function C2(){if(B0(0),B0(1),(jt||S2())&&!ln&&(ln=qx(),ln.visible=!1,St.add(ln)),!R2)return;const t=[ec,Pa,ls,ha,gi,Es,...Ir,...ln?[ln]:[],...Object.values(xi).map(i=>i[0])],e=[...t,rr].filter(i=>!v1.has(i));if(!e.length)return;const n=e.map(i=>[i,i.visible,i.position.clone()]);for(const i of e)i.visible=!0,i!==rr&&i.position.set(0,0,-6),v1.add(i);for(const i of Ir)i.children.forEach(s=>{s.visible=!0});ls.material.opacity=.01,ar=!0,e_(0),Cp(_n,St,An);for(const[i,s,r]of n)i.visible=s,i.position.copy(r);ar=!0}function w5(t){Yt=t,je={...dc(t)},p1=Li.find(e=>e.id===ge.ride)||Li[0],Vn=!1,La="",Kp(),$2(),v5(),Un=Ql=0,ar=!0,g5(),w2(),V=jt?WR(1+Math.floor(Math.random()*1e6)):JA(t),jt&&(je.goal=1/0,je.v=V.cfg.v,D0=V.endless.made,I0=V.part,N0=0),na=9,A2(),Yp.position.z=jt?1e4:-(je.goal+2),Object.assign(X,{x:V.x,s:0,yaw:0,speed:0}),Ln.roll=Ln.pitch=Ln.nose=Il=Tu=Fs=er=Xf=0,_l=!1,F0=-9,qf=1,Yv(0);for(const e in Co)Co[e]=0;_5(p1),dn.position.set(X.x,0,0),ta.at=null,U2(),C2(),cr=(jt?ge.endless:Math.min(ge.best[t]||0,je.goal-1))||0,C0=!1,Pa.visible=cr>80,Pa.position.z=-cr}const P2=()=>V.finale==="truck";let Au=!1;function L2(){Bo=!1,q2(),j("unlock").hidden=!0,h2(),Hs(ge.shells),j("menu").hidden=j("card").hidden=j("done").hidden=j("arrive").hidden=!0,j("hud").hidden=!1,document.body.classList.add("playing"),Zp(),q5()}function pc(t){Xp(t),La="",L2(),Oe="drive",It=uo=0,Jf=1,Ke={model:P2()?Xx():Fr(),x:X.x,s:-V.gap,lean:0,mates:vt.crowd.slice(1).map((e,n)=>{const i=Fr();return i.userData.dim(.25),i.visible=!1,St.add(i),{m:i,from:e,x:n?ss:-2.1,rel:-26,back:5.6+n*5.2}})},Ke.model.userData.dim(.35),St.add(Ke.model),Jp(),Au=!1,qe("start"),bu(bi.horn),$u(),Zt=a5(ge.met||(ge.level>9?Hr:{}),Yt===Hr.at&&!jt),Yt===Tn.level&&!jt?E5():(D2(),Yt===Tn.again&&!jt&&(Rn=g2(!0)))}const D2=()=>{jt&&xn(Ne("free"),"best")};let Rn=null,Zt=null,U0=!1;function E5(){Rn=g2(),U0=!1,document.body.classList.add("learning")}function $u(){Rn=Zt=null,j("lesson").hidden=!0,document.body.classList.remove("learning")}function A5(t){var i,s;const e=(i=Rn.lesson)==null?void 0:i.done,n=r5(Rn,V,t);return(s=Rn.lesson)!=null&&s.done&&!e&&(qe("good"),U0||(U0=!0,document.body.classList.remove("learning"),D2())),n}function T5(){const t=Rn||Zt,e=j("lesson"),n=!!t&&Oe==="drive"&&t.to!==null;e.hidden===n&&(e.hidden=!n),j("say").classList.toggle("hold",(Zt==null?void 0:Zt.on)==="ram"&&Oe==="drive"&&performance.now()-H2>600)}const R5=t=>(Rn!=null&&Rn.once&&Zt&&Rn.to===null&&V.D>V.cfg.goal*Tn.within&&(Rn=null),Rn?A5(t):Zt?c5(Zt,V,t):1),O0=()=>{var n,i;if(!Zt)return;const{ram:t,ramp:e}=Zt;((n=ge.met)==null?void 0:n.ram)===t&&((i=ge.met)==null?void 0:i.ramp)===e||(ge.met={ram:t,ramp:e},Gs())};function C5(t){const e=Zt==null?void 0:Zt.what,n=Oe==="drive"&&(Zt==null?void 0:Zt.on)==="ramp"&&e.type==="ramp"&&!V.hot;if(Ji.material.opacity+=((n?.8:0)-Ji.material.opacity)*(1-Math.exp(-t*7)),Ji.visible=Ji.material.opacity>.02&&!!e&&e.type==="ramp",!Ji.visible)return;const i=e.m-e.l,s=Math.min(i-.5,V.D-1),r=i-s;Ji.position.set(Xt(e.lane),.05,-(s+i)/2),Ji.scale.z=r,Ji.material.map.repeat.y=r/7,Ji.material.map.offset.y=Ct?0:-(performance.now()/900)%1}const P5=t=>{La="",pc(t)},I2=()=>Fo(Yt,()=>P5(Yt),!0),ta={at:null,list:[]},rl=[];function _1(t,e){const n=yi(je.seed*131+t*977+(e>0?5:2)),i=n()<.1,s=n()<.2,r=e<0&&n()<.07,a=r?Qi.big:s?Qi.small:Qi.car,o=e*6.95,l=(t+.5)*xp;return{type:"car",x:o,s:l,car:i?null:{x:o+(n()-.5)*.2,s:l+(n()-.5)*.4,yaw:e<0?Math.PI:0,kind:r?4:s?5:Math.floor(n()*4),paint:Math.floor(n()*12),...a}}}const Fa=t=>t.toss?t.toss.s:t.free?t.free.s:Oi(t,V.D),dr=t=>(t.toss?t.toss.x:t.free?t.free.x:zs(t,V.D,je.v))+t.jolt,ea=(t,e)=>Array.from({length:t},()=>{const n=e();return n.visible=!1,St.add(n),n}),xi={works:ea(8,lA),ramp:ea(3,cA),boost:ea(3,vA),cargo:ea(6,mA),container:ea(2,fA),police:ea(6,()=>{const t=Fr();return t.userData.dim(.3),t}),rollers:ea(7,()=>{const t=Fr();return t.userData.dim(.22),t})},al={},Dl=_A(60);St.add(Dl);const N2=(t,e)=>new Pr(new pr(1,1).rotateX(-Math.PI/2),new Kt({transparent:!0,depthWrite:!1,fog:!1,map:Xn(64,64,n=>{const i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,t),i.addColorStop(.3,e),i.addColorStop(.46,e+"aa"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,64,64)})}),24),va=N2("#fff0b0","#ff9a00");va.frustumCulled=!1;va.renderOrder=5;St.add(va);const _a=N2("#ffd0c0","#ff1a08");_a.frustumCulled=!1;_a.renderOrder=5;St.add(_a);const qp=t=>t.r0===void 0?t.r:(Oi(t,V.D+.2)-Oi(t,V.D))*5,Yp=ti(new mr({transparent:!0,depthWrite:!1,map:Xn(256,96,t=>{for(let e=0;e<3;e++)for(let n=0;n<8;n++)t.fillStyle=(n+e)%2?"#f6f4ee":"#23263a",t.fillRect(n*32,e*32,32,32)})}),8.4,3.2,0,.034,0);Yp.renderOrder=1;St.add(Yp);const $f={size:.86,far:38,near:28};let M1=0;function L5(t){let e=1-Mt.smoothstep(t.m-V.D,$f.near,$f.far);if(!t.y)for(const n of V.list){if(n.type==="boost"||n.type==="ramp"||n.toss||Math.abs(n.m-V.D)>160)continue;const i=Math.abs(Fa(n)-t.m)-n.l;i<2.4&&Math.abs(dr(n)-t.x)<n.w+.75&&(e*=Mt.smoothstep(i,.7,2.4))}return e*$f.size}function U2(){var l,c;if(M1=Mt.degToRad(An.aspect<1?mu.tall:mu.wide)+(Ct?0:.65*Math.sin(It*3)),!V||!Ds)return;const t=Math.floor(Un/xp);if(ta.at!==t){ta.at=t,ta.list=[];for(let f=t-5;f<t+14;f++)ta.list.push(_1(f,-1),_1(f,1));for(const f of V.list)if(f.kerb){const u=Oi(f,f.db-20),h=f.lane?1:-1;for(const d of ta.list)Math.sign(d.x)===h&&d.s>u-5.6&&d.s<u+13&&(d.car=null)}}rl.length=0;for(const f of ta.list)f.s>xl.seen.from&&f.s<xl.seen.to&&rl.push(f);let e=0,n=0,i=0;for(const f in xi)al[f]=0;const s=V.D,r=je.v,a=Ct||It*2.6%1<.55;Kx().opacity=Ct?.95:.75+.25*Math.sin(It*12);const o=(f,u,h,d,p,x)=>u>23?u:(Ht.position.set(h,d,-p),Ht.rotation.set(.7,0,0),Ht.scale.setScalar(x),Ht.updateMatrix(),f.setMatrixAt(u,Ht.matrix),u+1);for(let f=0;f<V.list.length;f++){const u=V.list[f],h=Fa(u.off>s?V.list[f+u.truck]:u);if(h<Un-30||h>Un+88||h<xl.seen.from-4||h>xl.seen.to+4)continue;const d=dr(u);if(xi[u.type]){const m=xi[u.type][al[u.type]++];if(!m)continue;if(m.visible=!0,m.position.set(d,0,-h),m.rotation.set(0,0,0),u.toss){m.position.y=u.toss.y,m.rotation.set(u.toss.roll*.6,-u.toss.yaw,u.toss.roll);continue}u.type==="police"?(m.rotation.y=u.lane?1.95:1.2,m.userData.flash(Ct?!!u.lane:(It*1.7+u.lane*.5)%1<.5)):u.type==="cargo"&&D5(m,u,V.list[f+u.truck]);continue}if(u.cop&&al.rollers<xi.rollers.length){const m=xi.rollers[al.rollers++],g=u.toss;m.visible=!0,m.position.set(d,g?g.y:0,-h),m.rotation.set(g?g.roll*.6:0,-(g?g.yaw:u.free?u.free.yaw:0),g?g.roll:0),m.userData.flash(Ct?!!u.lane:(It*1.7+u.id*.37)%1<.5);continue}const p=u.show.car,x=u.cs===void 0||u.free?0:Math.atan2(zs(u,s+1)-zs(u,s),Math.max(.35,qp(u)));if(p.x=d+(Ke&&!u.free?Math.sign(d)*.95*Mt.smoothstep(s-h,4.5,9):0),p.s=h,p.y=((l=u.toss)==null?void 0:l.y)||0,p.roll=((c=u.toss)==null?void 0:c.roll)||0,u.toss){p.x=d,p.yaw=u.toss.yaw,rl.push(u.show);continue}if(p.yaw=u.free?u.free.yaw:x*.8+u.jolt*.12,rl.push(u.show),!u.free){if(u.cs!==void 0&&a&&s>u.sg&&s<u.ce){const m=u.kerb?u.lane?-1:1:u.to>u.lane?1:-1;for(const g of[-1,1])e=o(va,e,d+m*1.02,1.05,h+g*u.l*.92,2.1)}if(u.r0&&s>u.db-.4*r)for(const m of[-1,1])n=o(_a,n,d+m*.62,.95,h-u.l*1.02,2)}}for(const f in xi)for(let u=al[f];u<xi[f].length;u++)xi[f][u].visible=!1;for(let f=V.coinAt;f<V.coins.length&&i<60;f++){const u=V.coins[f];if(u.m>s+$f.far)break;if(u.got)continue;const h=L5(u);h<.05||(Ht.position.set(u.x,.8+u.y,-u.m),Ht.rotation.set(0,M1,0),Ht.scale.setScalar(h),Ht.updateMatrix(),Dl.setMatrixAt(i++,Ht.matrix))}Dl.count=i,va.count=e,_a.count=n,Dl.instanceMatrix.needsUpdate=va.instanceMatrix.needsUpdate=_a.instanceMatrix.needsUpdate=!0,Ds.set(rl)}function D5(t,e,n){const i=V.D,s=je.v,r=Ii,a=(i-e.off)/s,o=(e.nth?-.42:.3)*(e.lane?1:-1),l=e.nth?.16:-.1,c=r.bed[e.nth||0];if(a<0){const M=dr(n),b=Ct?0:Mt.smoothstep(a,-1.5,-.2),A=Math.sin(It*16+(e.nth||0)*2)*b;t.position.set(M+A*.09,cu+Math.abs(A)*.05,-(Fa(n)-c)),t.rotation.set(0,o*.25*b,A*.12);return}if(i>=e.drop){t.position.x+=l,t.rotation.y=o;return}const f=e.m-wp(s),u=r.quick*s,h=Math.min(1,a/r.fall),d=Math.min(Math.max(0,a-r.fall),r.slide),p=d/r.slide,x=Xt(e.lane)+l*Math.min(1,a/(r.fall+r.slide)),m=f+u*(Math.min(a,r.fall)+d-d*d/(2*r.slide)),g=h<1?cu*(1-h*h)+Math.sin(h*Math.PI)*.5:Ct?0:p<.56?Math.sin(p/.56*Math.PI)*.62:p<1?Math.sin((p-.56)/.44*Math.PI)*.17:0;t.position.set(x,g,-m);const _=Ct?1:h<1?.55*h*h:.55+.45*Math.min(1,p/.56);t.rotation.set(-_*Math.PI,o*Math.min(1,a/(r.fall+r.slide)),h<1||p>=1?0:Math.sin(p*9)*.12*(1-p)),_>0&&(t.position.y+=.62*(1-Math.cos(_*Math.PI))),t.position.z+=.62*Math.sin(_*Math.PI),e.free&&(t.position.y=0,t.rotation.set(0,o,0))}function I5(t){const e=t.m-wp(je.v)+Ii.quick*je.v*Ii.fall,n=Xt(t.lane);qe("box",t.nth),Nt(9,{x:n,y:.25,z:-e,out:2.6,up:1.1,g:-1,life:.55,size:.5,grow:!0,color:"#e9dcc6"}),Ct||Nt(5,{x:n,y:.5,z:-e,out:2.4,up:3.2,g:-11,life:.6,size:.16,color:"#c98a45"})}function Kp(){if(Ke){St.remove(Ke.model);for(const t of Ke.mates||[])St.remove(t.m)}Ke=null}let er=0,Xf=0,_l=!1,F0=-9,qf=1;function N5(t){const e=Oe==="drive"&&!V.hot?Math.max(Mt.clamp((9-V.gap)/4,0,1),V.sprint*.55):0;if(er+=(e-er)*(1-Math.exp(-t*6)),Oe!=="drive"){_l=!1;return}Xf-=t,er>.12&&Xf<=0&&(qe("heart",.4+.6*er),Xf=.95-.5*er),V.gap<7.5?_l=!0:_l&&V.gap>12.5&&(_l=!1,!V.sprinting&&(jt||Yt>tv)&&(xn(Ne("sShook"),"best"),qe("good")))}function Jp(){Ke.model.position.set(Ke.x,Ke.y||0,-Ke.s),Ke.model.rotation.set(Ke.nose||0,-(Ke.lean||0),0)}function U5(t){if(!Ke)return;const e=Ke.x,n=er*Math.max(0,Math.sin(It*4.2))**3*Math.max(0,Math.min(3,V.gap-4.6));Ke.s+=(X.s-V.gap+n-Ke.s)*Math.min(1,t*(6+6*er));let i=1/0,s=1/0;for(const l of V.list){const c=Fa(l)-Ke.s;if(c<-5.5||c>15)continue;const f=dr(l);f<.9&&(i=Math.min(i,Math.abs(c))),f>-.9&&(s=Math.min(s,Math.abs(c)))}const r=[i===1/0,s===1/0],a=V.list.find(l=>l.type==="ramp"&&l.done&&Ke.s>l.m-24&&Ke.s<l.m+l.l+l.fly),o=a?a.lane?ss:-2.1:r[0]&&r[1]?V.lane?ss:-2.1:0;if(Ke.x+=Mt.clamp(o-Ke.x,-13*t,13*t)*.85,Ke.lean=Mt.lerp(Ke.lean,Mt.clamp((Ke.x-e)/t/Math.max(8,X.speed),-.35,.35),Math.min(1,t*12)),Ke.y=Ke.nose=0,a){const l=a.m+a.l,c=(Ke.s-l)/a.fly;c>=0?(Ke.y=Tp(c),Ke.nose=.18-.32*c):Ke.s>l-5.2&&(Ke.y=Ta.lip*(1+(Ke.s-l)/5.2),Ke.nose=.18)}Jp();for(const l of Ke.mates){if(V.D<(jt?Dn.crowd:je.goal)*l.from)continue;l.rel+=(-l.back-l.rel)*Math.min(1,t*1.4);const c=Ke.s+l.rel,f=Mt.clamp((r[0]&&r[1]?-Math.sign(o||1):Math.sign(l.x))*(r[0]&&r[1]?ss:.6),-2.1,ss);l.x+=Mt.clamp(f-l.x,-7*t,7*t),l.m.visible=c>Un-32,l.m.position.set(l.x,0,-c),l.m.userData.flash(Ct||(It*2.1+l.back)%1<.5)}}function hh(t,e){const n=Math.sign(t.x-X.x)||Math.sign(t.x)||1,i=.8+Math.random()*.4;return Object.assign(t,{y:.05,roll:0,left:2.2},e==="smash"?{vx:n*8*i,vy:9.5*i,vs:X.speed*1.22,w:n*4*i,wr:-n*6*i}:e==="hurt"?{vx:0,vy:0,vs:X.speed*(V.over?.15:.55),w:n*.5,wr:0}:e==="cop"?{vx:Math.sign(t.x)*1.4,vy:0,vs:X.speed*.6,w:Math.sign(t.x)*1.5,wr:0}:{vx:Math.sign(t.x)*3.4*i,vy:1.7,vs:X.speed*.94,w:-Math.sign(t.x)*2.7,wr:0}),Wu.push(t),t}function O5(){for(const t of Wu)if(!(t.left<=0)){if(t.left-=Qe,t.vy-=24*Qe,t.x+=t.vx*Qe,t.y+=t.vy*Qe,t.s+=t.vs*Qe,t.yaw+=t.w*Qe,t.roll+=t.wr*Qe,t.y<0){if(t.y=0,t.vy<-3)t.vy*=-.38,t.vx*=.75;else{t.vy=0;const e=Math.exp(-Qe*4);t.vs*=e,t.w*=e,t.vx*=e}t.wr*=.6,t.vy||(t.roll+=(Math.round(t.roll/6.283)*6.283-t.roll)*Qe*9)}Math.abs(t.x)>9.5&&(t.vx*=-.3),Os(.06)&&Nt(1,{x:t.x,y:t.y+.7,z:-t.s,out:.6,up:1.4,g:0,life:.9,size:.34,grow:!0,color:"#ffffff"})}}function Ma(t,e){Nt(e,{x:t.x,y:.9,z:-t.s,out:7,up:7,g:-18,life:.8,size:.13,vz:-X.speed*.8,color:["#ffffff","#ffd23f","#5a6078",...bi.fever.bits]}),Nt(4,{x:t.x,y:.7,z:-t.s,out:2,up:1.6,g:0,life:.7,size:.5,grow:!0,vz:-X.speed*.6,color:"#ffffff"})}const B0=t=>{if(!Ir[t]){const e=Fr(),n=Xx(),i=new In;e.userData.dim(.5),n.userData.dim(.5),i.add(e,n),i.userData={set:s=>{e.visible=!s,n.visible=s},flash:s=>{e.userData.flash(s),n.userData.flash(s)}},i.visible=!1,St.add(i),Ir[t]=i}return Ir[t]};function F5(){const t=V.D,e=je.v;for(const s of V.list)s.flung&&!s.toss&&(s.toss=hh({x:zs(s,t),s:Oi(s,t),yaw:0},s.flung),s.jolt=0,Ma(s.toss,s.flung==="smash"?16:20));for(const s of V.rams)s.off||(!s.told&&s.aimed&&t>s.at-1.5*e&&(s.told=!0,qe("ram"),Zt&&Zt.ram<Hr.ram&&!V.hot&&xn(Ne("sBehind"),"warn")),s.done&&!s.toss&&(s.toss=hh({x:s.x??Xt(s.lane),s:t+iv(s,t,e),yaw:0},s.struck?V.hot?"smash":"hurt":"cop")),s.toss&&!s.hurt&&(s.hurt=!0,Ma(s.toss,14)));if(Pa.visible&&!C0&&t>cr&&(C0=!0,xn(Ne("sBest"),"best"),qe("good")),V.lit){if(_f-=Qe,_f<=0){const s=V.beam.meter;_f=.26-.19*s,qe("seen",s)}}else _f=0;for(const s of V.list)s.type==="cargo"&&!s.spilt&&t>=s.off+Ii.fall*e&&(s.spilt=!0,t<s.m&&I5(s));for(const s of V.drops)!s.thunk&&t>=s.m&&(s.thunk=!0,V.hot&&s.hit?(s.toss=hh({x:Xt(s.lane),s:s.m,yaw:0},"smash"),Ma(s.toss,24)):F2(Xt(s.lane),s.m));V.finale&&!Au&&t>O2()&&(Au=!0,xn(Ne({searchlight:"sLight",airdrop:"sAir",truck:"sTruck",roadblock:"sBlock"}[V.finale]),"warn"),qe("ram")),jl+=((V.hot?1:0)-jl)*Qe*(V.hot?14:7);const n=V.hot>0;if(Os(Ct?0:n?.55:.2)){const s=n?bi.fever.bits:bi.trail.colors;Nt(1,{x:X.x+(Math.random()-.5)*1.3,y:.5+V.y,z:-X.s+2.1,out:.5,up:n?2.4:bi.trail.up||.8,g:n?0:-2,life:n?.55:.5,size:(n?1.5:1.15)*bi.trail.size,vz:-X.speed*(n?.25:.42),color:s[Math.floor(Math.random()*s.length)]})}}const O2=()=>{var t,e;return V.finale==="searchlight"?((t=V.beam)==null?void 0:t.from)??je.goal*vt.light.from:V.finale==="airdrop"&&V.drops.length?V.drops[0].lock-1.8*je.v:(((e=V.part)==null?void 0:e.from)||0)+je.v*1.3};let na=9;function F2(t,e){qe("thunk"),cn=Math.max(cn,.42),Nt(22,{x:t,y:.3,z:-e,out:7,up:2,g:-3,life:.7,size:.46,grow:!0,spread:1.6,color:["#ffffff","#e9e2d2"]}),Ur(t,e,16)}const B5=.5,b1=new Bi(0,0,0,"ZXY"),y1=new fs;let la=_v(),ph=0;const Mf=(t,e)=>{var n;(n=t.userData).size||(n.size=t.scale.clone()),t.scale.copy(t.userData.size).multiplyScalar(e)};function k5(t,e,n){const i=V.D,s=je.v;let r=0,a=0;ha.visible=Es.visible=!1;for(const o of xi.container)o.visible=!1;for(const o of V.drops){if(i<o.lock-2*s||o.m<Un-32&&!o.toss||r>=xi.container.length)continue;const l=xi.container[r],c=Xt(o.lane??0),f=la,u=o.m-B5*s,h=Mt.clamp((i-u)/(o.m-u),0,1);if(Mf(l,1),o.toss){if(o.toss.s<Un-32)continue;r++,l.visible=!0,l.position.set(o.toss.x,o.toss.y,-o.toss.s),l.rotation.set(o.toss.roll*.6,-o.toss.yaw,o.toss.roll);continue}if(r++,l.visible=!0,(Lt==null?void 0:Lt.crush)===o){l.position.set(X.x,.62,-X.s),l.rotation.set(0,.16,.07);continue}if(i<u){const d=1-(1-Mt.clamp((i-o.lock+2*s)/(.45*s),0,1))**3,p=u0*(.25+.75*d);Mf(l,.3+.7*d),b1.set(Ct?0:f.nod,.35,Ct?0:f.swing),Es.quaternion.setFromEuler(b1),Es.position.set(t,e-1.2,-n),Es.scale.set(1,p/u0,1),Es.visible=!0,l.quaternion.copy(Es.quaternion),l.position.set(0,-p-uA*(.3+.7*d),0).applyQuaternion(l.quaternion).add(Es.position),o.from={x:l.position.x,y:l.position.y,s:-l.position.z,turn:l.quaternion.clone()}}else if(h<1){o.free||(o.free=!0,tT(la));const d=o.from||(o.from={x:c,y:5,s:o.m,turn:y1});l.position.set(d.x+(c-d.x)*Mt.smoothstep(h,0,.8),d.y*(1-h*h),-(d.s+(o.m-d.s)*h)),l.quaternion.slerpQuaternions(d.turn,y1,Mt.smoothstep(h,0,.85))}else{const d=(i-o.m)/s;l.position.set(c,Ct?0:Math.abs(Math.sin(d*14))*.35*Math.exp(-d*8),-o.m),l.rotation.set(0,0,0)}if(o.lane!==null&&h<1&&Oe==="drive"){const d=Mt.clamp((i-o.lock)/(o.m-o.lock),0,1),{frame:p,shade:x}=ha.userData;ha.visible=!0,ha.position.set(c,0,-o.m);const m=1+.5*Math.max(0,1-d*5),g=.35+.65*d;Mf(p,m),p.material.opacity=Ct?.9:.72+.28*Math.sin(It*(14+22*d)),Mf(x,g),x.material.opacity=.15+.5*d,V.lane===o.lane&&!V.hot&&(a=.6+.4*d)}}a&&(ls.visible=!0,ls.position.set(Xt(V.lane),.055,-(i+4)),ls.material.opacity=a*(Ct?.35:.26+.18*Math.sin(It*24)))}let S1=-1;function z5(){const t=j("seen"),e=!!(V!=null&&V.beam)&&Oe==="drive"&&V.beam.meter>.015;if(t.hidden===e&&(t.hidden=!e),!e)return;const n=z2.set(X.x,0,-X.s+3.6).project(An);t.style.left=`${(n.x+1)/2*innerWidth}px`,t.style.top=`${(1-n.y)/2*innerHeight}px`;const i=Math.round(V.beam.meter*100);i!==S1&&(S1=i,j("sfill").style.transform=`scaleX(${i/100})`,t.setAttribute("aria-valuenow",i),t.className=V.beam.meter>vt.light.alarm?"hot":"")}function H5(t){if(rr&&(rr.visible=jl>.03,rr.visible)){const B=V!=null&&V.hot&&V.hot<1?.75+.25*Math.sin(It*30):1;rr.userData.burn(ir.value,jl*B)}let e=0,n=0;if(V&&Oe!=="menu"){const B=V.D,z=je.v,K=P2();for(const W of V.rams){const R=W.toss;if(W.off||!W.aimed||(W.in=Math.min(1,(W.in||0)+t*1.2),!R&&(B<W.at-1.9*z||B>W.end+z)||R&&R.s<Un-32))continue;const U=B0(e++),J=R?R.s:B+iv(W,B,z)-16*(1-W.in)**2,pe=Mt.smoothstep(J-B,-11.5,-5.5);R||(W.x=Xt(W.lane)*pe),U.userData.set(K),U.visible=!0,U.position.set(R?R.x:W.x,R?R.y:0,-J),U.rotation.set(R?R.roll*.6:0,R?-R.yaw:0,R?R.roll:0),U.userData.flash(Ct||It*4%1<.5),!R&&!V.hot&&Oe==="drive"&&(n=Mt.smoothstep(B,W.at-1.3*z,W.at-.8*z),ls.position.set(Xt(W.lane),.055,-(B-4.5)))}}for(let B=e;B<Ir.length;B++)Ir[B].visible=!1;ls.visible=n>.02,ls.material.opacity=n*(Ct?.35:.24+.2*Math.sin(It*22));const i=!!V&&S2()&&["drive","won","busted","over"].includes(Oe),s=V==null?void 0:V.beam;if(ec.visible=i&&!!s,ln&&(ln.visible=i),fR(i&&["drive","busted"].includes(Oe)?.7:0),z5(),!i&&jt&&Oe==="drive"&&ln&&na<1.6&&(na+=t,ln.visible=!0,ln.position.x-=na*30*t,ln.position.y+=na*15*t,ln.position.z-=X.speed*t,ln.userData.spin(Ct?.4:ir.value*26)),!i)return;const r=na>0;na=0,ln||(ln=qx(),St.add(ln));const a=je.v,o=Oe==="busted"||Oe==="over",l=Oe==="won"?It:0,c=Mt.clamp((O2()+.2*a-V.D)/(1.5*a),0,1),f=X.x,u=V.drops.find(B=>V.D<B.m),h=u&&u.lane!==null?Xt(u.lane):f,d=u&&V.D<u.lock-2*a?1:0,p=s?o?f:s.x:h,x=(o?X.s:V.D)+(s&&!o?s.ahead:0),m=s?-5.5+p*.45:-3.4+p*.7-d*1.5,g=-c*c*26-l*l*16;r&&(la=_v(m),ph=g),nT(la,m,t,{keen:!s&&(u==null?void 0:u.lane)!==null&&!!u,extra:t>0?(g-ph)/t:0}),ph=g;const _=la.x+g,M=8.6+la.lift+Math.sin(ir.value*1.7)*.35+l*l*7+c*c*6,b=x+(s?5:10)+l*14;if(ln.position.set(_,M,-b),ln.rotation.set(-.12,.35+l*.8,.06+(Ct?0:la.bank),"ZXY"),ln.userData.spin(Ct?.4:ir.value*26),!s){k5(_,M,b);return}const{ray:A,spot:S}=ec.userData,v=s.meter,y=s.rest<=0,P=G5.lerpColors(V5,W5,Mt.smoothstep(v,0,vt.light.alarm)),T=(l?Math.max(0,1-l*2):1-c)*(y||o?1:.55);S.position.set(p,.1,-x),S.material.color.copy(P),S.material.opacity=T*.95,A.material.color.copy(P),A.material.opacity=T*(.3+.16*v),A.position.set(_,M-1,-b);const L=p-_,D=.1-(M-1),O=-x+b,F=Math.hypot(L,D,O);A.scale.set(1,F,1),A.quaternion.setFromUnitVectors($5,X5.set(L/F,D/F,O/F));const k=Lt==null?void 0:Lt.shot;if(gi.visible=!!k&&It<k,gi.visible){const B=It/k;gi.position.set(_+(X.x-_)*B,M-1+(.8-M+1)*B,-(b+(X.s-b)*B)),gi.lookAt(gi.position.x*2-X.x,gi.position.y*2-.8,gi.position.z*2+X.s),Nt(2,{x:gi.position.x,y:gi.position.y,z:gi.position.z,out:.6,up:.5,g:0,life:.4,size:.3,grow:!0,dye:!0,color:["#ffffff","#ffb347"]})}}const G5=new Be,V5=new Be("#fff0a0"),W5=new Be("#ff3b3b"),$5=new I(0,-1,0),X5=new I,B2=()=>V.D<cr?cr:(Math.floor(V.D/Dn.mark)+1)*Dn.mark;let As=0;function q5(){As=jt?B2():je.goal,j("hud").classList.toggle("free",jt),j("hud").classList.toggle("first",Yt===1&&!jt),j("gflag").innerHTML=Ls(je.place.flag),j("goal").textContent=`/ ${Hn(As)} ${Ne("m")}`,j("bar").setAttribute("aria-valuemax",As),k0=z0=-1,Nr=h0(V),j("aneed").textContent=Nr.need,j("aword").textContent=Ne(Nr.kind),k2()}const Y5=[...document.querySelectorAll("#rim > *")].map(t=>[...t.children]);function K5(t){const e=[innerWidth,innerHeight,innerWidth,innerHeight];let n=(1-Math.min(1,t))*2*(innerWidth+innerHeight);e.forEach((i,s)=>{const r=Math.max(0,Math.min(1,1-n/i));n-=i;for(const a of Y5)a[s].style.transform=s%2?`scaleY(${r})`:`scaleX(${r})`})}let k0=-1,z0=-1,Nr={kind:"coins",need:0};function k2(){const t=Math.min(je.goal,Math.floor(V.D));t!==k0&&(k0=t,j("got").textContent=Hn(t),jt&&t>=As&&(As=B2(),j("goal").textContent=`/ ${Hn(As)} ${Ne("m")}`,j("bar").setAttribute("aria-valuemax",As)),j("fill").style.transform=`translateX(${(t/As-1)*100}%)`,j("dot").style.transform=`translateX(${t/As*100}%)`,j("dot").hidden=t>=As,t%25===0&&j("bar").setAttribute("aria-valuenow",t));const e=Sp(V,Nr.kind);e!==z0&&(z0=e,j("ahave").textContent=Math.min(e,Nr.need),j("acoins").className=e>=Nr.need?"done":"");const n=V.bumps||V.over&&V.over!=="won"?"lost":V.over==="won"?"done":"";j("aclean").className!==n&&(j("aclean").className=n);const i=V.over==="won"?"disc there":V.sprinting&&!V.over?"disc near":"disc";j("gflag").className!==i&&(j("gflag").className=i),document.body.classList.toggle("ebb",V.hot>0&&V.hot<1.3),V.hot&&K5(V.hot/vt.fever.secs)}const z2=new I;function H0(t,e){const n=z2.set(X.x,2.6,-X.s).project(An),i=j("plus");i.className="",i.textContent=`+${t}`,i.style.setProperty("--k",e),i.style.left=`${(n.x+1)/2*innerWidth}px`,i.style.top=`${(1-n.y)/2*innerHeight}px`,i.offsetWidth,i.className="go"}let ic=0,H2=0;function G2(t,e=innerWidth*.94){t.style.fontSize="";const n=Math.max(t.offsetWidth,t.scrollWidth);n>e&&(t.style.fontSize=`${Math.floor(parseFloat(getComputedStyle(t).fontSize)*(e/n)*10)/10}px`)}const V2=()=>{for(const t of["ctitle","aname","dcheer","anew"])j(t).offsetWidth&&G2(j(t));go(j("dnext"),!0),go(j("play")),go(j("utitle"))};function J5(){const t=document.querySelector(".gauge").getBoundingClientRect();return j("say").style.top=t.height?`${t.bottom+12}px`:"",innerWidth*.94}const Z5=2,w1=t=>`<b aria-label="${t}">${[...t].map((e,n)=>`<i aria-hidden="true" style="--i:${n}">${e===" "?"&nbsp;":e}</i>`).join("")}</b>`;let E1=!1;function xn(t,e="fine",n="",i=!1){if(E1&&ic>.5&&!["warn","bad","good"].includes(e)||(E1=i,(Zt==null?void 0:Zt.on)==="ram"&&!V.hot&&!V.over&&t!==Ne("sBehind")))return;const s=j("say").firstElementChild;s.className="",s.offsetWidth,n&&(e+=i?" two first":" two"),s.innerHTML=w1(t)+(n?w1(n):""),s.className=e;const r=J5();for(const a of s.children)G2(a,r);s.className=`go ${e}`,H2=performance.now(),ic=i?5:n?3.2:2}const Zp=()=>{ic=0,j("say").firstElementChild.className=""},W2=t=>qe("coin",t);function sc(t){ge.shells+=t,ge.lifetime+=t}const Ur=(t,e,n)=>Nt(n,{x:t,y:.6,z:-e,out:6,up:5,g:-18,life:.6,size:.09,color:["#ffd98a","#ffb347","#fff6dc"],vz:-X.speed*.6});function Q5(t){const{type:e,e:n}=t;if(e==="sprint"&&(xn(Ne("sSprint"),"fire"),qe("sprint"),cn=Math.max(cn,.22),Nt(18,{x:X.x,y:.4,z:-X.s+1.6,out:2.4,up:1.6,g:0,life:.6,size:.36,grow:!0,vz:-X.speed*.3,color:"#ffffff"})),e==="close"&&(sc(t.pays),t.hair&&V.time-F0>10&&(F0=V.time,Fs=Math.max(Fs,.24),qe("hair")),Hs(ge.shells),qe("near",t.chain),eC(n),n.jolt=(Math.sign(dr(n)-X.x)||1)*.5,t.chain%2&&qe("honk",n.id),H0(t.pays,gv(t.chain)),t.chain%4===0&&!V.hot&&(bu(bi.horn),xn(Ne("sClose"),"best"))),e==="bump"){const i=Math.sign(dr(n)-X.x)||1;n.r&&(n.jolt=i*.42),cn=.35,Ur(X.x+i,X.s+.5,22),qe("scrape"),xn(Ne("sHit"),"warn")}e==="boost"&&(qe("boost"),Nt(14,{x:X.x,y:.4,z:-X.s+1.4,out:2,up:1.4,g:0,life:.5,size:.24,grow:!0,color:["#7fe6ff","#ffffff"]})),e==="smash"&&(cn=Math.max(cn,.22),qe("smash",V.smashed)),e==="fever"&&(qe("fever"),bu(bi.horn),Mu(!0),document.body.classList.add("hot"),ge.fevers++,Gs(),xn(Ne("sFever"),"fire",ge.fevers<=Z5&&Ne("sAll"),ge.fevers===1),cn=.2,Nt(30,{x:X.x,y:.8,z:-X.s,out:7,up:4,g:-6,life:.7,size:.2,vz:-X.speed*.7,color:bi.fever.bits})),e==="cool"&&(qe("cool"),Mu(!1),document.body.classList.remove("hot"),Nt(8,{x:X.x,y:.6,z:-X.s+1.6,out:1.4,up:1.4,g:0,life:.7,size:.34,grow:!0,vz:-X.speed*.6,color:"#ffffff"})),e==="dodge"&&(O0(),qe("smash",2),cn=Math.max(cn,[.1,.18,.28][t.grade]),t.grade&&xn(Ne(t.grade>1?"sPerfect":"sNice"),"best"),t.grade===1&&qe("good"),t.grade>1&&(qe("whoosh"),Fs=.34)),e==="rammed"&&(qe("slam"),cn=.45,Ur(X.x,X.s-1.8,24),xn(Ne("sRam"),"warn"),uo=1,Ma({x:X.x,s:X.s-2},18)),e==="locked"&&(qe("locked"),!V.hot&&V.drops[0]===t.drop&&xn(Ne("sMove"),"warn")),e==="missed"&&(t.pays&&(sc(t.pays),Hs(ge.shells),H0(t.pays,1)),t.grade&&(xn(Ne(t.grade>1?"sPerfect":"sNice"),"best"),qe(t.grade>1?"whoosh":"good")),t.grade>1&&(Fs=.34)),e==="alarm"&&(xn(Ne("sOut"),"warn"),qe("ram"),cn=Math.max(cn,.12)),e==="lost"&&(xn(Ne("sLost"),"best"),qe("good")),e==="crushed"&&iC(t.drop),e==="blasted"&&sC(),e==="wrecked"&&nC(),e==="jump"&&(Zt&&(Zt.ramp=Hr.ramp),O0(),qe("jump"),Nt(10,{x:X.x,y:1,z:-X.s+1,out:2,up:1.5,g:-4,life:.6,size:.26,grow:!0,color:"#ffffff"})),e==="land"&&(qe("land"),cn=.3,Il=1,xn(Ne("sJump"),"best"),Nt(26,{x:X.x,y:.3,z:-X.s,out:6,up:1.6,g:-2,life:.7,size:.42,grow:!0,spread:1.4,vz:-X.speed*.4,color:["#ffffff","#e9e2d2"]}),Ur(X.x,X.s-.8,14)),e==="crash"&&tC(n),e==="caught"&&(gc(),Lt={x:X.x,s:X.s+X.speed/5.5,roll:X.speed,siren:!1,cops:null},Lt.cops=xc(Lt.s),mc(Ne("sBusted")),qe("skid"),qe("radio")),e==="won"&&oC()}let uo=0,Il=0,Tu=0;function j5(){const t=V.got+V.extra-Tu;Tu=V.got+V.extra,sc(t),Hs(ge.shells),qe("coin",V.got%12),Nt(5,{x:X.x,y:1+V.y,z:-X.s-1,out:2.6,up:3,g:-9,life:.4,size:.1,vz:-X.speed*.8,color:["#ffd23f","#fff3b0"]})}function eC(t){const e=(X.x+dr(t))/2,n=(X.s+Fa(t))/2;Ct||Nt(9,{x:e,y:.9,z:-n,out:1.2,up:1.4,g:0,life:.32,size:.1,color:["#ffffff","#fff3c4"],vz:X.speed*.35,spread:1})}const ca={part:0,best:0,fresh:!1};function mc(t){X2();const e=Math.min(V.D,je.goal-1);Object.assign(ca,{part:Math.floor(e/je.goal*100),best:cr/je.goal*100,fresh:e>cr+1}),ca.metres=Math.floor(e),jt?ca.fresh&&(ge.endless=ca.metres):ca.fresh&&(ge.best[Yt]=Math.round(e)),Gs(),Oe="busted",It=0,$u(),xn(t,"bad")}function gc(t){for(const e of V.list){const n=Fa(e),i=dr(e),s=qp(e)*je.v;e.free={s:n,x:i,yaw:0,v:e===t?0:n>X.s-1?s:0,stop:n<=X.s-1?s:0},e.jolt=0}}function tC(t){gc(t);const e=t.free,n=X.speed*(1-t.r),i=Math.sign(X.x-e.x)||(t.id%2?1:-1),s=X.s+ei.l,r=!t.r;X.yaw+=i*.1,Lt={x:X.x,s,e:r?null:t,mvx:i*1.6,mvs:r?2.5:t.r*je.v*.8,mw:i*1.5,os:t.r*je.v+n*.45,ox:-i*.9,ow:-i*.8,siren:!1,cops:xc(X.s+2.5)},mc(Ne("sCrashed")),cn=Math.min(.9,.3+n*.035),qe("crash"),qe("glass"),Nt(26,{x:X.x,y:.9,z:-s,out:7,up:6,g:-18,life:.9,size:.09,color:["#cfe3ea","#20262b","#e9edf0","#b8bdc2"]}),Nt(5,{x:X.x,y:.7,z:-s,out:1,up:1.2,g:0,life:1.5,size:.8,grow:!0,color:"#fff"}),r&&Nt(12,{x:e.x,y:.8,z:-s,out:6,up:6,g:-16,life:.9,size:.15,color:["#d2601f","#e9e6dd","#b3271d","#8a7359"]}),Ur(X.x,s,16)}function nC(){gc();const t=X.x<0?1:-1,e=8;Lt={x:X.x,s:X.s-ei.l,e:null,mvx:t*2.4,mvs:e,mw:t*6.5,siren:!1,cops:xc(X.s+e/4.2)},mc(Ne("sWrecked")),cn=.8,qe("crash"),qe("glass"),Ma({x:X.x,s:X.s-2},28),Ur(X.x,X.s-1.8,30),Nt(6,{x:X.x,y:.9,z:-X.s,out:1.4,up:1.6,g:0,life:1.6,size:.8,grow:!0,color:"#5a6078"})}function iC(t){gc();const e=9;Lt={x:X.x,s:X.s+e/5.5,roll:e,siren:!1,cops:null,crush:t,flat:!0},Lt.cops=xc(Lt.s),t.thunk=!0,mc(Ne("sCrushed")),cn=.85,F2(X.x,X.s),qe("glass"),Ma({x:X.x,s:X.s},26)}function sC(){gc(),Lt={x:X.x,s:X.s+10,e:null,mvx:0,mvs:X.speed*.75,mw:0,siren:!1,cops:xc(X.s+8),shot:Ct?.02:.2},mc(Ne("sBlasted")),qe("hair")}function rC(t){t.boomed=!0,t.mvx=(X.x<0?1:-1)*3,t.mw=(X.x<0?1:-1)*5,t.mvs=14,cn=.9,qe("blast"),qe("glass"),Ma({x:X.x,s:X.s},30),Ur(X.x,X.s,30),Nt(34,{x:X.x,y:.9,z:-X.s,out:7,up:6,g:-4,life:.8,size:.75,grow:!0,dye:!0,color:["#ffd23f","#ff8a1c","#ff4b2b","#fff3b0"]}),Nt(12,{x:X.x,y:1.2,z:-X.s,out:3,up:4,g:0,life:1.6,size:.7,grow:!0,dye:!0,color:["#5a6078","#3b4058"]})}function $2(){if(Lt!=null&&Lt.cops)for(const t of Lt.cops)St.remove(t.model);Lt=null}function xc(t){const e=X.x<0?-1:1,n=Ke?Ke.s:t-46,i=Ke?Ke.x:0;Kp();const s=[],r=(u,h)=>s.some(d=>Math.abs(d.s-h)<4.4&&Math.abs(d.x-u)<1.95);for(const u of V.list){if(u.toss)continue;const h=u.free,d=h.s+h.stop/6;u.type!=="boost"&&!h.v&&d<t+2&&u!==(Lt==null?void 0:Lt.e)&&s.push({s:d,x:h.stop?Math.sign(h.x)*3.15:h.x})}for(const{toss:u}of V.rams)u&&Math.abs(u.s-X.s)<14&&s.push({s:u.s-1.8,x:u.x},{s:u.s+2,x:u.x});const a=(u,h)=>{for(let d=0;d<12;d++)for(const p of[u,u*.4,-u*.6])if(!r(p,h-d))return s.push({s:h-d,x:p}),{x:p,s:h-d};return{x:u,s:h}},o=a(X.x-e*1.2,t-6.8),l=a(-e*1.6,o.s-5.4),c=u=>!V.list.some(h=>{if(h.type==="boost"||h.toss)return!1;const d=h.free.s-t;return d>0&&d<55&&Math.abs(h.free.x-u)<2.4}),f=[-e*2.6,e*2.6].find(c);return[{...o,from:n,fromX:i,yaw:e*.42,wait:0},{...l,from:t-62,fromX:0,yaw:-e*.3,wait:.35},...f===void 0?[]:[{x:f,s:t+6.4,from:t+58,yaw:Math.PI+Math.sign(f)*.45,wait:.5}]].map(u=>{const h=Fr();return h.visible=!1,St.add(h),{...u,model:h}})}function aC(){const t=Lt,e=Math.exp(-Qe*4.2);if(t.shot&&!t.boomed&&It>=t.shot&&rC(t),t.roll&&(X.s+=t.roll*Qe,t.roll*=Math.exp(-Qe*5.5)),t.mw!==void 0){if(X.x=Mt.clamp(X.x+t.mvx*Qe,-3.4,3.4),X.s+=t.mvs*Qe,X.yaw+=t.mw*Qe,t.mvx*=e,t.mvs*=e,t.mw*=e,t.e){const i=t.e.free;i.s+=t.os*Qe,i.x=Mt.clamp(i.x+t.ox*Qe,-3.2,3.2),i.yaw+=t.ow*Qe,t.os*=e,t.ox*=e,t.ow*=e}It<.7&&Os(.3)&&Nt(1,{x:X.x,y:.3,z:-X.s,out:1,up:1,g:0,life:.9,size:.34,grow:!0,color:"#fff"})}for(const i of V.list)i.free&&(i.free.s+=(i.free.v+i.free.stop)*Qe,i.free.stop&&!i.kerb&&i!==t.e&&(i.free.x+=(Math.sign(i.free.x)*3.15-i.free.x)*Qe*5),i.free.stop*=Math.exp(-Qe*6));const n=t.boomed?Math.min(1,(It-t.shot)/.75):0;dn.position.set(X.x,Ct?0:Math.sin(n*Math.PI)*2.4,-X.s),dn.rotation.set(0,-X.yaw,Ct?0:-Math.sign(t.mw||1)*n*6.283),t.flat&&dn.scale.set(1.12,.45,1.06),t.boomed&&Os(.3)&&Nt(1,{x:X.x,y:1.1,z:-X.s,out:.6,up:2,g:0,life:1.3,size:.55,grow:!0,dye:!0,color:Math.random()<.35?"#ff8a1c":"#4a5068"}),It>.1&&!t.siren&&(t.siren=!0,Vu(!0)),t.e&&Os(.05)&&Nt(1,{x:t.x,y:.8,z:-t.s,out:.4,up:1.4,g:0,life:1.6,size:.6,grow:!0,color:"#fff"}),t.cops.forEach((i,s)=>{const r=Mt.clamp((It-i.wait)/1.1,0,1);if(!r&&i.wait)return;const a=1-(1-r)**2.4,o=Mt.smoothstep(r,.45,1),l=Math.abs(i.yaw)>2?Math.PI*Math.sign(i.yaw):0;i.model.visible=!0,i.model.position.set(i.fromX===void 0?i.x:i.fromX+(i.x-i.fromX)*a,0,-(i.from+(i.s-i.from)*a)),i.model.rotation.set(r<1?-.05*Math.sin(r*Math.PI):0,-(l+(i.yaw-l)*o),0),i.model.userData.flash(Ct?s%2===0:(It*1.7+s*.5)%1<.5)}),!t.told&&It>1.05&&(t.told=!0,t.mw!==void 0&&xn(Ne("sBusted"),"bad")),It>2.1&&j("card").hidden&&Q2(!0)}const X2=()=>{Mu(!1),document.body.classList.remove("hot","ebb"),Pa.visible=!1};let Tr=null,Nl=null,G0=!1,Yf=!1,Po=!1,un=null,bo=null;const q2=()=>{Fp(),Kl()};function oC(){Oe="won",It=0,O0(),$u(),Fs=.55;const t=_2(Yt),e=IA(V),n=Yt>=ge.level;Tr={before:t,now:t|e,run:e},Nl=eT(V,{first:n,fresh:av(Tr.now&~t&6)}),sc(Nl.level+Nl.stars),ge.stars[Yt]=Tr.now,delete ge.best[Yt],X2(),un=n?zE(ge):un!=null&&un.won&&!ge.owned.includes(un.id)?{...un,from:un.to}:null,Yf=je.last&&!ge.stamps.includes(je.place.id),Po=je.last&&(n||Po&&Yt===ge.level-1),Yf&&ge.stamps.push(je.place.id),G0=Yf&&ge.stamps.length===Br,ge.level=Math.max(ge.level,Yt+1),Gs(),tc(Yt+1),lC(),bo={v:X.speed,cam:X.speed,cop:X.speed},V.lane=Math.round(V.p),qe("boost"),qe("perfect"),Uo(),xn(Ne("sWin"),"good"),Nt(16,{x:X.x,y:.4,z:-X.s+1.4,out:2.2,up:1.6,g:0,life:.8,size:.42,grow:!0,spread:1.2,color:"#ffffff"})}const Y2=()=>Oe==="drive"||Oe==="won"&&!(bo!=null&&bo.shown);function lC(){for(const t of V.list)t.free={s:Fa(t),x:dr(t),yaw:0,v:qp(t)*je.v,stop:0},t.jolt=0}function cC(){const t=bo;t.v=Math.min(120,t.v+(30+150*It)*Qe),t.cam*=Math.exp(-Qe*1.5),t.cop*=Math.exp(-Qe*3.2),X.speed=t.v,X.s+=t.v*Qe,j("done").hidden&&(Un+=t.cam*Qe),V.p=Math.max(0,Math.min(1,V.p+(V.lane?Qe:-Qe)/kr)),X.x=V.x=Hu(V.p),X.yaw*=T1(),Ln.roll*=T1(),Ln.pitch+=((It<.7?.11:0)-Ln.pitch)*Qe*12,dn.position.set(X.x,0,-X.s),dn.rotation.set(Ln.pitch,-X.yaw,Ln.roll),dn.visible=X.s-Un<95;for(const e of V.list)e.free.s+=e.free.v*Qe;Ke&&(Ke.s+=t.cop*Qe,Ke.lean*=.97,Jp(),Ke.model.visible=Ke.s>Un-26),It<.4&&Os(.35)&&Nt(1,{x:X.x,y:.3,z:-X.s+1.3,out:1,up:1,g:0,life:.6,size:.3,grow:!0,color:"#ffffff"}),It>1.15&&j("done").hidden&&j("unlock").hidden&&fC()}let vc=0;const Sr={first:250,gap:300,hit:170};let A1=0;function fC(){bo.shown=!0;const t=je.place,e=El(ge),n=un||e&&{id:e.id,from:e.part};j("done").hidden=!1,Uo(.35,.3),j("done").classList.toggle("tour",G0),j("dtrip").innerHTML=QR(je,dc(Yt-je.part+je.size+1),Yf?`<span id="dstamp">${Uv(t,Dr.indexOf(t))}</span>`:Ls(t.flag),Math.min(je.size,ge.level-1-Yt+je.part),ge.level===Yt+1),j("dstars").innerHTML=ZR(Tr.now,Tr.before,Sp(V,Nr.kind),Nr),[1,2,4].forEach((o,l)=>Tr.now&o&&setTimeout(()=>{j("done").hidden||qe("star",l)},Sr.first+l*Sr.gap+Sr.hit));const i=av(Tr.run);Ru(G0?Ne("all"):Ne("done",{n:Yt}),"dcheer"),j("done").dataset.stars=i;const s=Nl.level+Nl.stars,r=++A1;if(Hs(wu()?ge.shells:ge.shells-s),s&&!wu()&&setTimeout(()=>{if(r!==A1||j("done").hidden)return;const o=j("dstars").getBoundingClientRect();p2(o.left+o.width/2,o.top+o.height/2,s,ge.shells,W2)},Sr.first+3*Sr.gap+250),rc=0,j("dnew").hidden=!n,n){const o=Li.find(c=>c.id===n.id),l=Kf=i2(_n,o);ko(),_c(0),j("cdark").src=l.dark,j("cfull").src=l.full;for(const[c,f]of[["--ratio",l.ratio],["--mask",`url(${l.mask})`],["--x",`${l.x}%`],["--y",`${l.y}%`]])j("dcar").style.setProperty(c,f);K2(n.from),un&&(rc=requestAnimationFrame(c=>uC(c+420)))}qe(ge.music?"cheer":"win");const a=[1,2,4].flatMap((o,l)=>Tr.now&o?[(Sr.first+l*Sr.gap+Sr.hit)/1e3]:[]);OR({beats:a,finale:i===3?1.75:0,on:()=>!j("done").hidden||!j("unlock").hidden,sound:(o,l)=>{!document.hidden&&!j("done").hidden&&qe(o,l)}}),j("nextLvl").textContent=Ne("lvl",{n:Yt+1}),go(j("dnext"),!0),j("dnext").setAttribute("aria-label",`${Ne("continue")}: ${Ne("level",{n:Yt+1})}`),vc=performance.now(),j("dnext").focus({preventScroll:!0})}let rc=0,Kf={low:0,high:100};function K2(t){const e=Kf.low+t/100*(Kf.high-Kf.low);j("dcar").style.setProperty("--up",`${t>=100?100:t?e:0}%`),j("cpct").textContent=`${Math.round(t)}%`}function uC(t){if(!un||j("done").hidden)return;const{from:e,to:n,won:i}=un,s=wu()?1:850;let r=0;const a=o=>{if(j("done").hidden||!un)return;const l=Mt.clamp((o-t)/s,0,1),c=e+(n-e)*(1-(1-l)**3);K2(c);const f=Math.floor(10*(c-e)/(n-e));if(f>r&&(r=f,qe("fill",f)),j("dcar").classList.toggle("busy",l>0&&l<1),l<1){rc=requestAnimationFrame(a);return}j("dcar").classList.add("pop"),setTimeout(()=>j("dcar").classList.remove("pop"),400),i&&setTimeout(J2,380)};rc=requestAnimationFrame(a)}function J2(){if(!(un!=null&&un.won)||Oe!=="won"||j("done").hidden)return;const t=Li.find(e=>e.id===un.id);un.won=!1,cancelAnimationFrame(rc),Bo=!0,Hs(ge.shells),j("done").hidden=j("hud").hidden=!0,j("unlock").hidden=!1,go(j("utitle")),j("uname2").textContent=t.name,j("uname2").style.setProperty("--name",t.paint),j("uprice").textContent=Hn(t.price),j("ubuy").disabled=t.price>ge.shells,j("ulater").disabled=!1,document.body.classList.remove("playing"),sr.show(t,!0),Uo(1.2),qe("unlock"),vc=performance.now(),j(j("ubuy").disabled?"ulater":"ubuy").focus({preventScroll:!0})}const Qp=()=>{const t=Yt+1;Fo(t,Po?()=>Z2(t):()=>pc(t))};let V0=0;function Z2(t){Po=!1,Xp(t),L2(),j("hud").hidden=!0,Oe="arrive",V0=0,ar=!0;const{place:e,lap:n,stop:i}=je,s=n===1,r=(i-1)%Br===0,a=s?"newPlace":r?"tourNew":"tour",o=kp(e),[l,c]=BR(a,{n}),f=u=>`<b class="back">${u}</b><b class="front">${u}</b>`;j("atop").innerHTML=f(l),j("atop").hidden=!l,j("amain").innerHTML=f(c),j("anew").setAttribute("aria-label",`${l} ${c}`.trim()),Ru(o,"awelcome"),j("awelcome").setAttribute("aria-label",Ne(s?"welcome":"welcomeBack",{to:f2(e)}));for(const[u,h]of[["anew",c],["aname",o]])j(u).classList.toggle("tall",new RegExp("\\p{Lu}\\p{M}","u").test(h.toLocaleUpperCase(document.documentElement.lang).normalize("NFD")));j("aflag").innerHTML=Ls(e.flag,!0),j("arrive").hidden=!1,qe("unlock"),setTimeout(()=>{Oe==="arrive"&&Uo(1)},650),vc=performance.now(),j("ago").focus({preventScroll:!0})}function Ru(t,e="ctitle"){const n=i=>`<span class="${i}" aria-hidden="true">${[...t].map((s,r)=>`<i style="--i:${r}">${s}</i>`).join("")}</span>`;j(e).setAttribute("aria-label",t),j(e).innerHTML=n("back")+n("front"),requestAnimationFrame(V2)}function dC(){const{part:t,best:e,fresh:n}=ca,i=j("cfar");j("cflag").innerHTML=Ls(je.place.flag),i.classList.toggle("free",jt),i.style.setProperty("--at",`${t}%`),i.classList.remove("go"),i.offsetWidth,i.classList.add("go"),j("cnote").textContent=jt?n?Ne("newBest"):Ne("best",{n:cr}):t>=75?Ne("soClose"):n&&e>3?Ne("newBest"):"";const s=performance.now(),r=a=>{const o=wu()?1:Mt.clamp((a-s-500)/800,0,1),l=1-(1-o)**3;j("cpart").innerHTML=`${Hn(Math.round(ca.metres*l))}${jt?` ${Ne("m")}`:` <small>/ ${Hn(je.goal)} ${Ne("m")}</small>`}`,o<1&&!j("card").hidden&&requestAnimationFrame(r)};r(s)}function Q2(t){j("card").hidden=!1,j("card").dataset.kind=t?"busted":"paused",j("cfar").hidden=!t,t?(Ru(Ne("busted")),dC()):Ru(Ne("paused")),j("cmain").innerHTML=`<span>${t?'<svg class="ico" aria-hidden="true"><use href="#i-retry"/></svg>'+Ne("again"):'<svg class="ico" aria-hidden="true"><use href="#i-play"/></svg>'+Ne("resume")}</span>`,t&&(Vu(!1),Oe="over",Gs(),qe("lose"),Zp()),vc=performance.now(),j("cmain").focus({preventScroll:!0})}const j2=()=>{Gr(!1)};function Gr(t){["menu","over","won","arrive"].includes(Oe)||t===Vn||(Vn=t,Oe==="busted"&&Lt.siren&&Vu(!t),t?Q2(!1):j("card").hidden=!0)}let Qe=1/120;const Os=t=>Math.random()<t*Qe*120,T1=()=>.94**(Qe*120);function hC(){const t=Mt.clamp(V.side*.021,-.5,.5),e=Mt.clamp(V.side*.012,-.22,.22),n=Co;n.yawV+=((t-X.yaw)*1200-n.yawV*34)*Qe,X.yaw+=n.yawV*Qe,n.rollV+=((e-Ln.roll)*420-n.rollV*13)*Qe,Ln.roll+=n.rollV*Qe;const i=n.side-V.side;Math.sign(i)===Math.sign(n.side)&&Math.abs(V.side)<Math.abs(n.side)&&(n.outV+=i*.17),n.side=V.side,n.outV-=(n.out*210+n.outV*15)*Qe,n.out=Mt.clamp(n.out+n.outV*Qe,-.45,.45)}function pC(){if(It+=Qe,Wu.length&&O5(),Oe==="drive"){const t=X.speed,e=jA(V,Qe);jt&&S5(),X.x=V.x,X.s=V.D,X.speed=xv(V),V.time<.75&&Os(.22)&&Nt(1,{x:X.x+(Math.random()<.5?-.75:.75),y:.25,z:-X.s+1.35,out:.8,up:.9,g:0,life:.8,size:.3,grow:!0,vz:2.4,color:"#ffffff"}),V.got+V.extra>Tu&&j5(),F5(),Il=Math.max(0,Il-Qe*4.5),hC(),Ln.pitch+=(Mt.clamp((X.speed-t)/Qe*.0035,-.07,.07)-Ln.pitch)*Qe*9;const n=V.air?(V.D-V.air.from)/(V.air.to-V.air.from):-1,i=n>=0?.2-.36*n:V.y>0?.18:0;Ln.nose+=(i-Ln.nose)*Qe*22,dn.scale.y=1-.16*Math.sin(Math.min(1,Il)*Math.PI),V.rush>.2&&Os(.35)&&Nt(1,{x:X.x+(Math.random()-.5)*1.8,y:.6,z:-X.s+2,out:.3,up:.3,g:0,life:.35,size:.16,color:["#8feaff"],vz:6}),dn.position.set(X.x+Co.out,V.y,-X.s);const s=uo*Math.sin((1-uo)*15);dn.rotation.set(Ln.pitch+Ln.nose,-X.yaw-s*.38,Ln.roll+s*.12),uo=Math.max(0,uo-Qe*1.5),V.damage&&(Os(.3)&&Nt(1,{x:X.x+(Math.random()-.5)*.8,y:1.1+V.y,z:-X.s-1,out:.5,up:2.2,g:0,life:1,size:.42,grow:!0,color:["#4a4f66","#6a7088"]}),Os(.12)&&Ur(X.x+.6,X.s-1.9,2)),V.y?Us[0]=Us[1]=null:mC(),e&&Q5(e)}else if(Oe==="busted")Lt&&aC();else if(Oe==="won")Bo||cC();else return;(Oe==="drive"||Oe==="won")&&(Oe==="drive"&&(Un=X.s),Math.floor(Un/ys)!==Ql&&(Ql=Math.floor(Un/ys),w2()),Oe==="drive"&&U5(Qe))}function mC(){const t=Math.abs(V.side),e=t>9,n=Math.sin(X.yaw),i=Math.cos(X.yaw);[-.78,.78].forEach((s,r)=>{const a=X.x-n*1.15+i*s,o=X.s-i*1.15-n*s,l=Us[r];if(!e){Us[r]=null;return}if(!l){Us[r]=[a,o];return}const c=Math.hypot(a-l[0],o-l[1]);c<.14||(Ht.position.set((a+l[0])/2,.075,-(o+l[1])/2),Ht.rotation.set(0,-Math.atan2(a-l[0],o-l[1]),0),Ht.scale.set(.24,1,c),Ht.updateMatrix(),Ns.setMatrixAt(vf,Ht.matrix),Ns.instanceMatrix.addUpdateRange(vf*16,16),vf=(vf+1)%Eu,Ns.instanceMatrix.needsUpdate=!0,Us[r]=[a,o],Math.random()<.3&&Nt(1,{x:a,y:.3,z:-o,out:1.1,up:1,g:0,life:.6,size:.24,grow:!0,vz:-X.speed*.3,spread:.2,color:"#ffffff"}))})}const R1=Mt.degToRad(OT/2),C1=new I,P1=new I,Ul=new I,mh=new I,bf=new I,gC=new I,xC=new I;let ol=0,ar=!0,Jf=0,gh=!0;const vC=t=>{St.fog.near=t*1.05,St.fog.far=t*(1.2+1.1*Pn.far**4)};function _C(){const t=j("go").getBoundingClientRect(),e=j("route").getBoundingClientRect(),n=e.height>e.width,i=innerHeight<541?7:14,s=(n?6:e.bottom+25)+i,r=t.top-12-i;return t.height?{h:Math.max(60,r-s)/innerHeight,mid:.5-(s+r)/2/innerHeight}:{h:.4,mid:.08}}function MC(){const t=j("unlock"),e=j("utitle"),n=innerHeight<541?10:20,i=a=>{let o=0;for(;a&&a!==t;a=a.offsetParent)o+=a.offsetTop;return o},s=i(e)+e.offsetHeight+8+n,r=i(j("uname2"))-n;return{h:Math.max(60,r-s)/innerHeight,mid:.5-(s+r)/2/innerHeight}}function L1(){const t=innerWidth<innerHeight,e=innerHeight<541,n=t?j("purse").getBoundingClientRect().bottom+8:e?8:26,i=j("cars").getBoundingClientRect().top-(e?48:92);return{h:Math.max(60,i-n)/innerHeight,mid:.5-(n+i)/2/innerHeight}}function e_(t){const e=An.aspect,n=e<1;if(oa()){const a=Mt.degToRad(n?$g.tall:$g.wide),o=Mt.degToRad(n?mu.tall:mu.wide),l=FT(e),c=l/(2*Math.tan(R1)),f=Lt&&(Oe==="busted"||Oe==="over"),u=Oe==="drive"?V.y:0,h=f?c*.7:c*(1-.045*u+(Oe==="drive"?.06*V.rush:0))*qf,d=Ct||Oe!=="drive"?1:Mt.clamp(1+Mt.clamp((X.speed/je.v-.95)*.35,0,Jd.far-1)-.09*er-.04*V.sprint,n?1:Jd.near,Jd.far);qf+=(d-qf)*(1-Math.exp(-t*2.5));const p=f?Lt.x*.4:(n?M0:_0).x,x=f?1-Lt.s:-(Un+l*(n?M0:_0).ahead);let m=0;Oe==="arrive"&&(V0+=t,m=Ct?0:(1-Math.min(1,V0/3.2))**3,ar=!0);const g=x-m*62,_=o+m*.42,M=h*(1+m*.22);bf.set(p,u*.5,g),mh.set(p+M*Math.cos(a)*Math.sin(_),u*.5+M*Math.sin(a),g+M*Math.cos(a)*Math.cos(_)),vC(c)}else{const a=Bo?"unlock":hc.screen();sr.update(t,Ct,a);const o=innerHeight<521&&!n,l=n?a==="upgrades"?.74:a==="garage"?.86:1.08:a==="upgrades"?o?.35:.42:.62,c=n?.34:a==="garage"?o?.42:.47:.52,f=sr.high(),u=a==="garage"?L1():null,h=2*Math.tan(R1),d=a==="home"?_C():a==="unlock"?MC():null,p=d&&sr.frame(d.h,d.mid,5.1/(l*e)/h,h),x=p?p.d:Math.max(5.1/(l*e),u?(f+.95)/u.h:(f+1.3)/c)/h,m=h*x,g=n?a==="upgrades"?-.24:-.08:a==="garage"?-.05:-.03;bf.set(0,p?p.y:u?f/2-.12-u.mid*m:f*.42+g*m,0),mh.set(0,bf.y+x*.24,x*.97)}gh!==oa()&&(gh=!gh,ar=!0);const i=t*(oa()?Oe==="busted"||Oe==="over"?3:29-26.2*Jf:14);Jf=Math.max(0,Jf-t/1.1);for(const[a,o,l]of[[P1,gC,mh],[Ul,xC,bf]]){if(ar)a.copy(l);else for(const c of["x","y","z"])a[c]=PT(a[c],o[c],l[c],i);o.copy(l)}if(ar=!1,An.position.copy(P1),An.lookAt(Ul),!oa()&&!j("garage").hidden){An.updateMatrixWorld();const a=c=>(1-c.project(An).y)/2*innerHeight,o=a(C1.set(0,sr.high(),-.6)),l=a(C1.set(0,0,1.75));j("hold").style.translate=`${innerWidth/2}px ${l}px`,j("garage").style.setProperty("--car",`${l-o}px`),j("garage").style.setProperty("--mid",`${(.5-L1().mid)*innerHeight}px`)}cn>0&&(cn-=t,Ct||(ol+=t,An.position.x+=cn*.4*(.6*Math.sin(ol*61)+.4*Math.sin(ol*97)),An.position.y+=cn*.4*(.6*Math.sin(ol*71+1)+.4*Math.sin(ol*89))));const s=Math.round(Ul.z/2)*2,r=Pn.dir;if(Gn.target.position.set(0,0,s),Gn.position.set(r[0],r[1],r[2]+s),oa()){const a=xl.fit(An,r,s,`${Oe==="arrive"} ${e} ${r}`);a&&([Gn.shadow.camera.left,Gn.shadow.camera.right,Gn.shadow.camera.bottom,Gn.shadow.camera.top]=a,Gn.shadow.camera.updateProjectionMatrix())}}const D1=new wt().makeScale(0,0,0);function bC(t){if(ir.value+=t,Gp.update(t,Ul.x,Ul.z,_n.domElement.height/900),fT(ir.value),V&&oa()){U2(),H5(t),k2();for(const s of V.list)s.jolt&&(s.jolt*=Math.exp(-t*5))}V&&(N5(t),Yv(Oe==="drive"?Math.max(jt?.8*Math.min(1,V.D/4e3):.65*V.D/je.goal,V.sprint):Oe==="won"?1:0)),ic>0&&(ic-=t);let e=0,n=0;for(let s=0;s<Oo;s++){const r=M2[s];if(!(r.life>0))continue;r.life-=t,r.vy+=r.g*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.g&&r.y<.1&&r.vy<0&&Math.abs(r.x)<9&&r.y>-.6&&(r.vy*=-.35);const a=r.life/r.full;if(!(a<=0)){if(Ht.position.set(r.x,r.y,r.z),!r.grow){Ht.rotation.set(0,0,0),Ht.scale.setScalar(r.size*Math.min(1,a*2)),Ht.updateMatrix(),ts.setMatrixAt(e,Ht.matrix),ts.setColorAt(e++,r.dye);continue}Ht.quaternion.copy(An.quaternion),Ht.rotateZ((s%7-3)*.16),Ht.scale.setScalar(r.size*(2.2+4.4*(1-a*a))),Ht.updateMatrix(),Ci.setMatrixAt(n,Ht.matrix),Ci.setColorAt(n,r.dye),R0.setX(n++,Math.min(1,(1-a)*9)*Math.min(1,a*1.7)*.72)}}if(e||ts.setMatrixAt(0,D1),n||Ci.setMatrixAt(0,D1),ts.count=Math.max(1,e),Ci.count=Math.max(1,n),ts.instanceMatrix.needsUpdate=ts.instanceColor.needsUpdate=Ci.instanceMatrix.needsUpdate=Ci.instanceColor.needsUpdate=R0.needsUpdate=!0,Pn.night&&dn){Zl.position.set(dn.position.x,2.4,dn.position.z);const s=dn.rotation.y;Zl.target.position.set(dn.position.x-Math.sin(s)*9,0,dn.position.z-Math.cos(s)*9)}yC(t);const i=Y2();Oe!=="busted"&&Vu(!1),Kv(i?X.speed*(Oe==="drive"?1+1.8*Math.max(-.08,X.speed/je.v-1)*Math.min(1,V.time/3):1):0,Oe==="drive"?Math.min(.55,Math.abs(V.side)/45):0)}let I1=0,ll=0;function yC(t){const e=Ke?[Ke]:Lt?Lt.cops.filter(c=>c.model.visible):[],n=e[0];I1+=Ct?0:t*1.7;const i=Ct?.5:(Math.sin(I1*6.283)+1)/2,s=[i**1.6,(1-i)**1.6];Ke&&Ke.model.userData.flash(Ct||i>.5);const r=Ke&&V?V.gap:99;Wx.on=!Lt,Lt&&(ll=0);const a=(n&&!Lt?1:0)*(.45+.55*Pn.night);Gf.intensity=135*a,Gf.color.setRGB(0,0,0).add(Jl.copy(h1[0]).multiplyScalar(s[0])).add(Jl.copy(h1[1]).multiplyScalar(s[1])),n&&Gf.position.set(n.model.position.x,2.3,n.model.position.z),p5.forEach((c,f)=>{c.visible=!!n&&je.place.id==="miami",n&&(c.position.set(-30.5+Math.sin(ir.value*1.3+f)*.6,.09,-Un-8+Mt.clamp((n.model.position.z+Un)*.4,-6,5)+(f?2:-2)),c.rotation.y=-.68,c.scale.z=13*(1+.12*Math.sin(ir.value*5+f*2)),c.material.opacity=a*s[f])});const o=Ke&&Oe==="drive",l=o?Mt.clamp(1-(r-vn.gap.caught)/11,0,1):0;ll+=(l-ll)*(1-Math.exp(-t*5)),j("heat").style.visibility=ll>.01?"":"hidden",j("heat").style.opacity=(ll*.9).toFixed(3),j("heat").firstElementChild.style.opacity=s[0].toFixed(2),j("heat").lastElementChild.style.opacity=s[1].toFixed(2),Zv(Ke&&Y2()?Mt.clamp(1.1-r/34,.03,1):0,Oe==="won"?.92:1.02)}let Fs=0,yf=1;const SC=CT(),t_=()=>!!(Rn!=null&&Rn.lesson)&&!Rn.lesson.done,wC=()=>Vn?"paused":Oe==="drive"?t_()?"learn":"chase":Oe==="busted"||Oe==="over"?"bust":Oe==="won"||Oe==="arrive"?"won":"menu";function _c(t){lR(wC()),Vn||(yf+=((Fs>0&&Oe==="won"?.32:Fs>0&&Oe==="drive"?.5:1)-yf)*(1-Math.exp(-t*14)));const e=Vn?t:t*((Rn||Zt)&&Oe==="drive"?Math.min(yf,R5(t)):yf);if(Vn||(Fs=Math.max(0,Fs-t)),Vn)Kv(0,0),Zv(0);else{const n=e>1e-5?Math.max(1,Math.round(e*120)):0;n&&(Qe=e/n);for(let i=0;i<n;i++)pC();bC(e)}e_(e),T5(),C5(t),Cp(_n,oa()?St:sr.scene,An)}let Zf=performance.now(),xh=0,Ol,pa;const n_="oops-look",EC=()=>{try{const t=localStorage.getItem(n_);if(t!==null)return+t||0}catch{}return(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?2:0};function AC(){xh!==(devicePixelRatio||1)&&(xh=devicePixelRatio||1,Ol=AT(xh),pa=RT(Ol.length,EC()),Rv(Ol[pa.at][1]))}function i_(t){j("turn").hidden||Gr(!0);const e=Oe==="drive"&&!Vn&&It>=1;if(!e&&Oe!=="menu"||fr||!nc||document.hidden)pa.rest();else if(pa.feel(t-Zf,e)){const[n,i]=Ol[pa.at];Rv(i),_n.setPixelRatio(n);try{localStorage.setItem(n_,pa.at)}catch{}}_c(Math.min(.1,SC(t-Zf)/1e3)),Zf=t,requestAnimationFrame(i_)}function TC(){if(V.over||V.y)return;const t=V.lane?1:-1;qe("turn",Wp%3),Co.yawV+=t*3.2,Co.rollV+=t*1.1,Nt(3,{x:X.x-t*.8,y:.3,z:-X.s+1.3,out:1.3,up:1,g:0,life:.5,size:.26,grow:!0,vz:-X.speed*.25,spread:.3,color:"#ffffff"})}function s_(){_u(),!(Vn||Oe!=="drive")&&(ZA(V),Wp++,TC())}j("view").addEventListener("pointerdown",t=>{Oe!=="menu"&&(t.preventDefault(),s_())});document.addEventListener("contextmenu",t=>{Oe!=="menu"&&t.preventDefault()});const RC={ArrowLeft:0,KeyA:0,ArrowRight:1,KeyD:1},CC=/^(Arrow|Space$|Enter$|Key[WASD]$)/;addEventListener("keydown",t=>{var e,n;if((["ArrowUp","ArrowDown"].includes(t.code)||t.code==="Space"&&!((n=(e=t.target).closest)!=null&&n.call(e,"button")))&&t.preventDefault(),fr){t.preventDefault();return}if(Oe==="won"&&j("done").hidden&&j("unlock").hidden){t.preventDefault();return}if(!["menu","over","won","arrive"].includes(Oe)&&!Vn&&CC.test(t.code)){t.preventDefault(),!t.repeat&&(t_()||V.lane!==RC[t.code])&&s_();return}if(!t.repeat){if(Oe==="menu"){hc.key(t.code)&&t.preventDefault();return}(t.code==="Escape"||t.code==="KeyP")&&(Vn?j2():Gr(!0)),t.code==="KeyM"&&PC()}});addEventListener("blur",()=>Gr(!0));document.addEventListener("visibilitychange",()=>{document.hidden&&Gr(!0)});function PC(){ge.muted=!ge.muted,Gs(),Lp(ge.muted),Oe==="menu"&&hc.refresh()}const gr=(t,e)=>j(t).addEventListener("click",()=>{fr||(_u(),qe("click"),e())});addEventListener("wheel",t=>{var s,r;t.preventDefault();const e=document.querySelector("#menu > section:not([hidden]) .strip");e&&(e.scrollLeft+=t.deltaY+t.deltaX);const n=(r=(s=t.target).closest)==null?void 0:r.call(s,".sheet"),i=(n==null?void 0:n.querySelector(".roll"))||n;i&&(i.scrollTop+=t.deltaY)},{passive:!1});gr("pause",()=>Gr(!0));const Vr=()=>performance.now()-vc<350;gr("cmain",()=>{Vr()&&!Vn||(j("cmain").blur(),Vn?j2():I2())});gr("cback",()=>{(Vn||!Vr())&&r_()});gr("ago",()=>{Vr()||Oe!=="arrive"||(j("ago").blur(),pc(Yt))});gr("dnext",()=>{Vr()||(j("dnext").blur(),un!=null&&un.won?J2():Qp())});gr("ulater",()=>{Vr()||(j("ulater").blur(),Qp())});gr("ubuy",()=>{Vr()||!Fx(ge,un.id)||(ge.ride=un.id,Gs(),Hs(ge.shells),j("ubuy").blur(),j("ubuy").disabled=j("ulater").disabled=!0,qe("win"),Uo(1),setTimeout(Qp,1100))});gr("dback",()=>{Vr()||r_()});gr("dagain",()=>{Vr()||(j("dagain").blur(),I2())});const r_=()=>Fo(ge.level,$p);function ko(){AC(),_n.setPixelRatio(Ol[pa.at][0]),_n.setSize(innerWidth,innerHeight,!1),An.aspect=innerWidth/innerHeight,An.updateProjectionMatrix(),ar=!0}UT();addEventListener("resize",ko);addEventListener("resize",V2);Lp(ge.muted);$v(ge.music);ko();Promise.all([tc(ge.level),...['900 92px "Overpass"',`italic 900 92px ${getComputedStyle(document.body).fontFamily}`,`italic 700 20px ${getComputedStyle(document.body).fontFamily}`].map(t=>document.fonts.load(t,FR().replace(/\s/g,"")).catch(()=>{}))]).then(LC);async function LC(){zf(80),$p(),sr.update(0,Ct,"home");const t=v0(_n,sr.scene,An);v0(_n,St,An).then(()=>{R2=!0,Oe==="menu"&&(C2(),ko()),E2()}),await t,zf(96),x5||await L0,p_(j("turn"),()=>Gr(!0)),requestAnimationFrame(n=>{Zf=n,i_(n),zf(100),setTimeout(()=>{j("boot").classList.add("gone"),setTimeout(()=>j("boot").remove(),400),rR()},60)}),tc(ge.level+1),await L0,P0.prepare();const e=()=>{if(Oe==="menu"&&!document.hidden&&!fr&&T2(6))return hc.faces(nc);setTimeout(e,60)};setTimeout(e,700)}export{Vs as C,FC as P,pT as T,x0 as a,UC as b,Qa as c,IC as d,NC as e,us as f,dT as g,Yd as h,Ra as p,Di as r,Nn as s,OC as t};
