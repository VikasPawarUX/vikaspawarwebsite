var s_=Object.defineProperty;var r_=(t,e,n)=>e in t?s_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var yc=(t,e,n)=>r_(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const z0="188",a_=0,pm=1,o_=2,yf=1,l_=2,ul=3,va=0,Vn=1,Ai=2,fo=0,yl=1,_a=2,mm=3,gm=4,c_=5,no=100,f_=101,u_=102,d_=103,h_=104,p_=200,m_=201,g_=202,x_=203,U1=204,O1=205,v_=206,__=207,M_=208,b_=209,y_=210,S_=211,w_=212,E_=213,T_=214,ph=0,mh=1,gh=2,Bl=3,xh=4,vh=5,_h=6,Mh=7,H0=0,A_=1,R_=2,or=0,F1=1,B1=2,k1=3,z1=4,H1=5,G1=6,G0=7,V1=300,Nr=301,Ma=302,Sf=303,wf=304,kl=1e3,er=1001,bh=1002,ln=1003,Xu=1004,xm=1005,ai=1006,C_=1007,yo=1008,mi=1009,W1=1010,$1=1011,zl=1012,V0=1013,Fs=1014,gi=1015,os=1016,W0=1017,$0=1018,So=1020,X1=35902,X0=35899,q1=1021,q0=1022,Ds=1023,ur=1026,Zs=1027,Y0=1028,K0=1029,ba=1030,J0=1031,Z0=1033,Ef=33776,Tf=33777,Af=33778,Rf=33779,yh=35840,Sh=35841,wh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37488,Ph=37489,Jf=37490,Lh=37491,Dh=37808,Ih=37809,Nh=37810,Uh=37811,Oh=37812,Fh=37813,Bh=37814,kh=37815,zh=37816,Hh=37817,Gh=37818,Vh=37819,Wh=37820,$h=37821,Xh=36492,qh=36494,Yh=36495,Kh=36283,Jh=36284,Zf=36285,Zh=36286,P_=3200,Qf=0,L_=1,wr="",si="srgb",jf="srgb-linear",eu="linear",Bt="srgb",qu=7680,D_=519,I_=512,N_=513,U_=514,Y1=515,O_=516,F_=517,K1=518,J1=519,B_=35044,vm="300 es",es=2e3,Hl=2001;function k_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function tu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function z_(){const t=tu("canvas");return t.style.display="block",t}const _m={};function Mm(...t){const e="THREE."+t.shift();console.log(e,...t)}function Z1(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function et(...t){t=Z1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ut(...t){t=Z1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function tr(...t){const e=t.join(" ");e in _m||(_m[e]=!0,et(...t))}function H_(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const G_={[ph]:ph,[gh]:_h,[xh]:xh,[Bl]:vh,[mh]:mh,[_h]:gh,[Mh]:Mh,[vh]:Bl};class Ca{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bm=1234567;const Sl=Math.PI/180,wo=180/Math.PI;function Pa(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[t&255]+Bn[t>>8&255]+Bn[t>>16&255]+Bn[t>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[n&63|128]+Bn[n>>8&255]+"-"+Bn[n>>16&255]+Bn[n>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function xt(t,e,n){return Math.max(e,Math.min(n,t))}function Q0(t,e){return(t%e+e)%e}function V_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function W_(t,e,n){return t!==e?(n-t)/(e-t):0}function wl(t,e,n){return(1-n)*t+n*e}function $_(t,e,n,i){return wl(t,e,1-Math.exp(-n*i))}function X_(t,e=1){return e-Math.abs(Q0(t,e*2)-e)}function q_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Y_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function K_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function J_(t,e){return t+Math.random()*(e-t)}function Z_(t){return t*(.5-Math.random())}function Q_(t){t!==void 0&&(bm=t);let e=bm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j_(t){return t*Sl}function eM(t){return t*wo}function tM(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function nM(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function nu(t){return Math.pow(2,Math.floor(Math.log2(t)))}function iM(t,e,n,i,s){const r=Math.cos,a=Math.sin,o=r(n/2),c=a(n/2),l=r((e+i)/2),f=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(o*f,c*u,c*h,o*l);break;case"YZY":t.set(c*h,o*f,c*u,o*l);break;case"ZXZ":t.set(c*u,c*h,o*f,o*l);break;case"XZX":t.set(o*f,c*p,c*d,o*l);break;case"YXY":t.set(c*d,o*f,c*p,o*l);break;case"ZYZ":t.set(c*p,c*d,o*f,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function j0(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Q1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=j0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function j1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=j0(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const _t={DEG2RAD:Sl,RAD2DEG:wo,generateUUID:Pa,clamp:xt,euclideanModulo:Q0,mapLinear:V_,inverseLerp:W_,lerp:wl,damp:$_,pingpong:X_,smoothstep:q_,smootherstep:Y_,randInt:K_,randFloat:J_,randFloatSpread:Z_,seededRandom:Q_,degToRad:j_,radToDeg:eM,isPowerOfTwo:tM,ceilPowerOfTwo:nM,floorPowerOfTwo:nu,setQuaternionFromProperEuler:iM,normalize:j1,denormalize:Q1},jp=class jp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jp.prototype.isVector2=!0;let de=jp;class ls{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==h||l!==d||f!==p){let m=c*h+l*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o}else{c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o;const _=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=_,l*=_,f*=_,u*=_}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+f*u+c*d-l*h,e[n+1]=c*p+f*h+l*u-o*d,e[n+2]=l*p+f*d+o*h-c*u,e[n+3]=f*p-o*u-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),u=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],c=n[9],l=n[2],f=n[6],u=n[10],h=i+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,n=Math.sin(n*l)/f,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const em=class em{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ym.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+c*l+a*u-o*f,this.y=i+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,c=n.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};em.prototype.isVector3=!0;let I=em;const Yu=new I,ym=new ls,tm=class tm{constructor(e,n,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,c,l)}set(e,n,i,s,r,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],b=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*m+o*M+c*S,r[6]=a*g+o*b+c*v,r[1]=l*x+f*_+u*T,r[4]=l*m+f*M+u*S,r[7]=l*g+f*b+u*v,r[2]=h*x+d*_+p*T,r[5]=h*m+d*M+p*S,r[8]=h*g+d*b+p*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return n*a*f-n*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,p=n*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*l-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(f*n-s*c)*x,e[5]=(s*r-o*n)*x,e[6]=d*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,n)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,n){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tm.prototype.isMatrix3=!0;let lt=tm;const Ku=new lt,Sm=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sM(){const t={enabled:!0,workingColorSpace:jf,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wr?eu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[jf]:{primaries:e,whitePoint:i,transfer:eu,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:Bt,toXYZ:Sm,fromXYZ:wm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),t}const Ct=sM();function lr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function uo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ua;class rM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ua===void 0&&(Ua=tu("canvas")),Ua.width=e.width,Ua.height=e.height;const s=Ua.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ua}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=tu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=lr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aM=0;class ep{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Pa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ju(s[a].image)):r.push(Ju(s[a]))}else r=Ju(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Ju(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?rM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let oM=0;const Zu=new I;class Wn extends Ca{constructor(e=Wn.DEFAULT_IMAGE,n=Wn.DEFAULT_MAPPING,i=er,s=er,r=ai,a=yo,o=Ds,c=mi,l=Wn.DEFAULT_ANISOTROPY,f=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=Pa(),this.name="",this.source=new ep(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){et(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){et(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==V1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kl:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kl:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=V1;Wn.DEFAULT_ANISOTROPY=1;const nm=class nm{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=xt(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(l+1)/2,b=(d+1)/2,T=(g+1)/2,S=(f+h)/4,v=(u+x)/4,y=(p+m)/4;return M>b&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=v/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=y/r),this.set(i,s,r,n),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this.w=xt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this.w=xt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nm.prototype.isVector4=!0;let Jt=nm;class lM extends Ca{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Jt(0,0,e,n),this.scissorTest=!1,this.viewport=new Jt(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=n,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new ep(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends lM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class ex extends Wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cM extends Wn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ru=class Ru{constructor(e,n,i,s,r,a,o,c,l,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,c,l,f,u,h,d,p,x,m)}set(e,n,i,s,r,a,o,c,l,f,u,h,d,p,x,m){const g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ru().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/Oa.setFromMatrixColumn(e,0).length(),r=1/Oa.setFromMatrixColumn(e,1).length(),a=1/Oa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,p=o*f,x=o*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=d+p*l,n[5]=h-x*l,n[9]=-o*c,n[2]=x-h*l,n[6]=p+d*l,n[10]=a*c}else if(e.order==="YXZ"){const h=c*f,d=c*u,p=l*f,x=l*u;n[0]=h+x*o,n[4]=p*o-d,n[8]=a*l,n[1]=a*u,n[5]=a*f,n[9]=-o,n[2]=d*o-p,n[6]=x+h*o,n[10]=a*c}else if(e.order==="ZXY"){const h=c*f,d=c*u,p=l*f,x=l*u;n[0]=h-x*o,n[4]=-a*u,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*f,n[9]=x-h*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const h=a*f,d=a*u,p=o*f,x=o*u;n[0]=c*f,n[4]=p*l-d,n[8]=h*l+x,n[1]=c*u,n[5]=x*l+h,n[9]=d*l-p,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const h=a*c,d=a*l,p=o*c,x=o*l;n[0]=c*f,n[4]=x-h*u,n[8]=p*u+d,n[1]=u,n[5]=a*f,n[9]=-o*f,n[2]=-l*f,n[6]=d*u+p,n[10]=h-x*u}else if(e.order==="XZY"){const h=a*c,d=a*l,p=o*c,x=o*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=h*u+x,n[5]=a*f,n[9]=d*u-p,n[2]=p*u-d,n[6]=o*f,n[10]=x*u+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fM,e,uM)}lookAt(e,n,i){const s=this.elements;return fi.subVectors(e,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),xr.crossVectors(i,fi),xr.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),xr.crossVectors(i,fi)),xr.normalize(),Sc.crossVectors(fi,xr),s[0]=xr.x,s[4]=Sc.x,s[8]=fi.x,s[1]=xr.y,s[5]=Sc.y,s[9]=fi.y,s[2]=xr.z,s[6]=Sc.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],M=i[7],b=i[11],T=i[15],S=s[0],v=s[4],y=s[8],P=s[12],A=s[1],D=s[5],L=s[9],O=s[13],F=s[2],W=s[6],B=s[10],G=s[14],Z=s[3],X=s[7],R=s[11],U=s[15];return r[0]=a*S+o*A+c*F+l*Z,r[4]=a*v+o*D+c*W+l*X,r[8]=a*y+o*L+c*B+l*R,r[12]=a*P+o*O+c*G+l*U,r[1]=f*S+u*A+h*F+d*Z,r[5]=f*v+u*D+h*W+d*X,r[9]=f*y+u*L+h*B+d*R,r[13]=f*P+u*O+h*G+d*U,r[2]=p*S+x*A+m*F+g*Z,r[6]=p*v+x*D+m*W+g*X,r[10]=p*y+x*L+m*B+g*R,r[14]=p*P+x*O+m*G+g*U,r[3]=_*S+M*A+b*F+T*Z,r[7]=_*v+M*D+b*W+T*X,r[11]=_*y+M*L+b*B+T*R,r[15]=_*P+M*O+b*G+T*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=c*d-l*h,M=o*d-l*u,b=o*h-c*u,T=a*d-l*f,S=a*h-c*f,v=a*u-o*f;return n*(x*_-m*M+g*b)-i*(p*_-m*T+g*S)+s*(p*M-x*T+g*v)-r*(p*b-x*S+m*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return n*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=n*o-i*a,M=n*c-s*a,b=n*l-r*a,T=i*c-s*o,S=i*l-r*o,v=s*l-r*c,y=f*x-u*p,P=f*m-h*p,A=f*g-d*p,D=u*m-h*x,L=u*g-d*x,O=h*g-d*m,F=_*O-M*L+b*D+T*A-S*P+v*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/F;return e[0]=(o*O-c*L+l*D)*W,e[1]=(s*L-i*O-r*D)*W,e[2]=(x*v-m*S+g*T)*W,e[3]=(h*S-u*v-d*T)*W,e[4]=(c*A-a*O-l*P)*W,e[5]=(n*O-s*A+r*P)*W,e[6]=(m*b-p*v-g*M)*W,e[7]=(f*v-h*b+d*M)*W,e[8]=(a*L-o*A+l*y)*W,e[9]=(i*A-n*L-r*y)*W,e[10]=(p*S-x*b+g*_)*W,e[11]=(u*b-f*S-d*_)*W,e[12]=(o*P-a*D-c*y)*W,e[13]=(n*D-i*P+s*y)*W,e[14]=(x*M-p*T-m*_)*W,e[15]=(f*T-u*M+h*_)*W,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,c=n._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,p=r*u,x=a*f,m=a*u,g=o*u,_=c*l,M=c*f,b=c*u,T=i.x,S=i.y,v=i.z;return s[0]=(1-(x+g))*T,s[1]=(d+b)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(h+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+M)*v,s[9]=(m-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Oa.set(s[0],s[1],s[2]).length();const o=Oa.set(s[4],s[5],s[6]).length(),c=Oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zi.copy(this);const l=1/a,f=1/o,u=1/c;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=f,zi.elements[5]*=f,zi.elements[6]*=f,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,n.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,s,r,a,o=es,c=!1){const l=this.elements,f=2*r/(n-e),u=2*r/(i-s),h=(n+e)/(n-e),d=(i+s)/(i-s);let p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===es)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hl)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=es,c=!1){const l=this.elements,f=2/(n-e),u=2/(i-s),h=-(n+e)/(n-e),d=-(i+s)/(i-s);let p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===es)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hl)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ru.prototype.isMatrix4=!0;let yt=Ru;const Oa=new I,zi=new yt,fM=new I(0,0,0),uM=new I(1,1,1),xr=new I,Sc=new I,fi=new I,Em=new yt,Tm=new ls;class Oi{constructor(e=0,n=0,i=0,s=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class tx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dM=0;const Am=new I,Fa=new ls,Ws=new yt,wc=new I,Wo=new I,hM=new I,pM=new ls,Rm=new I(1,0,0),Cm=new I(0,1,0),Pm=new I(0,0,1),Lm={type:"added"},mM={type:"removed"},Ba={type:"childadded",child:null},Qu={type:"childremoved",child:null};let ju=!0,ed=!0;class bn extends Ca{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new I,n=new Oi,i=new ls,s=new I(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new lt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=ju,this.matrixWorldAutoUpdate=ed,this.matrixWorldNeedsUpdate=!1,this.layers=new tx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Fa.setFromAxisAngle(e,n),this.quaternion.multiply(Fa),this}rotateOnWorldAxis(e,n){return Fa.setFromAxisAngle(e,n),this.quaternion.premultiply(Fa),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Cm,e)}rotateZ(e){return this.rotateOnAxis(Pm,e)}translateOnAxis(e,n){return Am.copy(e).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Cm,e)}translateZ(e){return this.translateOnAxis(Pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?wc.copy(e):wc.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(Wo,wc,this.up):Ws.lookAt(wc,Wo,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),Fa.setFromRotationMatrix(Ws),this.quaternion.premultiply(Fa.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lm),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(mM),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lm),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,hM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,pM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ju=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed=e}}bn.DEFAULT_UP=new I(0,1,0);class In extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const m=n.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new In;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function nd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=Ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=Ct.workingColorSpace){if(e=Q0(e,1),n=xt(n,0,1),i=xt(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=nd(a,r,e+1/3),this.g=nd(a,r,e),this.b=nd(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,n=si){function i(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=si){const i=nx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Ct.workingToColorSpace(kn.copy(this),e),Math.round(xt(kn.r*255,0,255))*65536+Math.round(xt(kn.g*255,0,255))*256+Math.round(xt(kn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ct.workingColorSpace){Ct.workingToColorSpace(kn.copy(this),n);const i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=Ct.workingColorSpace){return Ct.workingToColorSpace(kn.copy(this),n),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=si){Ct.workingToColorSpace(kn.copy(this),e);const n=kn.r,i=kn.g,s=kn.b;return e!==si?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+n,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Hi),e.getHSL(Wr),Hi.s===0&&(Hi.h=Wr.h),Wr.s===0&&(Wr.h=Hi.h);const i=wl(Hi.h,Wr.h,n),s=wl(Hi.s,Wr.s,n),r=wl(Hi.l,Wr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new ke;ke.NAMES=nx;class tp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=n,this.far=i}clone(){return new tp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Do extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Gi=new I,$s=new I,id=new I,Xs=new I,ka=new I,za=new I,Dm=new I,sd=new I,rd=new I,ad=new I,od=new Jt,ld=new Jt,cd=new Jt;class Er{constructor(e=new I,n=new I,i=new I){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Gi.subVectors(e,n),s.cross(Gi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Gi.subVectors(s,n),$s.subVectors(i,n),id.subVectors(e,n);const a=Gi.dot(Gi),o=Gi.dot($s),c=Gi.dot(id),l=$s.dot($s),f=$s.dot(id),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*c-o*f)*h,p=(a*f-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,n,i,s,r,a,o,c){return this.getBarycoord(e,n,i,s,Xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xs.x),c.addScaledVector(a,Xs.y),c.addScaledVector(o,Xs.z),c)}static getInterpolatedAttribute(e,n,i,s,r,a){return od.setScalar(0),ld.setScalar(0),cd.setScalar(0),od.fromBufferAttribute(e,n),ld.fromBufferAttribute(e,i),cd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(od,r.x),a.addScaledVector(ld,r.y),a.addScaledVector(cd,r.z),a}static isFrontFacing(e,n,i,s){return Gi.subVectors(i,n),$s.subVectors(e,n),Gi.cross($s).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),$s.subVectors(this.a,this.b),Gi.cross($s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Er.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Er.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Er.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Er.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Er.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,o;ka.subVectors(s,i),za.subVectors(r,i),sd.subVectors(e,i);const c=ka.dot(sd),l=za.dot(sd);if(c<=0&&l<=0)return n.copy(i);rd.subVectors(e,s);const f=ka.dot(rd),u=za.dot(rd);if(f>=0&&u<=f)return n.copy(s);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),n.copy(i).addScaledVector(ka,a);ad.subVectors(e,r);const d=ka.dot(ad),p=za.dot(ad);if(p>=0&&d<=p)return n.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),n.copy(i).addScaledVector(za,o);const m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Dm.subVectors(r,s),o=(u-f)/(u-f+(d-p)),n.copy(s).addScaledVector(Dm,o);const g=1/(m+x+h);return a=x*g,o=h*g,n.copy(i).addScaledVector(ka,a).addScaledVector(za,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fs{constructor(e=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(e.matrixWorld),this.union(Ec)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($o),Tc.subVectors(this.max,$o),Ha.subVectors(e.a,$o),Ga.subVectors(e.b,$o),Va.subVectors(e.c,$o),!fd(xM,Ha,Ga,Va,Tc)))return!1;vr.subVectors(Ga,Ha),_r.subVectors(Va,Ga),$r.subVectors(Ha,Va);let n=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-$r.z,$r.y,vr.z,0,-vr.x,_r.z,0,-_r.x,$r.z,0,-$r.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-$r.y,$r.x,0];return fd(n,Ha,Ga,Va,Tc)?(Ac.crossVectors(vr,_r),n=[Ac.x,Ac.y,Ac.z],fd(n,Ha,Ga,Va,Tc)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qs=[new I,new I,new I,new I,new I,new I,new I,new I],Vi=new I,Ec=new fs,Ha=new I,Ga=new I,Va=new I,vr=new I,_r=new I,$r=new I,$o=new I,Tc=new I,Ac=new I,Xr=new I,xM=[1,0,0,0,1,0,0,0,1];function fd(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Xr.fromArray(t,r);const o=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),c=e.dot(Xr),l=n.dot(Xr),f=i.dot(Xr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const mn=new I,Rc=new de;let vM=0;class Ii extends Ca{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=B_,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?j0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Rc.fromBufferAttribute(this,n),Rc.applyMatrix3(e),this.setXY(n,Rc.x,Rc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Q1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):j1(e,this.array)}}class ix extends Ii{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class sx extends Ii{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class St extends Ii{constructor(e,n,i){super(new Float32Array(e),n,i)}}const _M=new fs,Xo=new I,ud=new I;class La{constructor(e=new I,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_M.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);const n=Xo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(ud)),this.expandByPoint(Xo.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let MM=0;const bi=new yt,dd=new bn,Wa=new I,ui=new fs,qo=new fs,hs=new I,Cc=new I,Pc=new I;class jt extends Ca{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k_(e)?sx:ix)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,n,i){return bi.makeTranslation(e,n,i),this.applyMatrix4(bi),this}scale(e,n,i){return bi.makeScale(e,n,i),this.applyMatrix4(bi),this}lookAt(e){return dd.lookAt(e),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wa).negate(),this.translate(Wa.x,Wa.y,Wa.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,ui.min),Pc.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Pc)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];qo.setFromBufferAttribute(o),this.morphTargetsRelative?(Cc.addVectors(ui.min,qo.min),Pc.addVectors(ui.max,qo.max),ui.expandByPoint(Cc),ui.expandByPoint(Pc)):(ui.expandByPoint(qo.min),ui.expandByPoint(qo.max))}ui.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hs));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)hs.fromBufferAttribute(o,l),c&&(Wa.fromBufferAttribute(e,l),hs.add(Wa)),s=Math.max(s,i.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ii(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,c[P]=new I;const f=new I,u=new I,h=new I,d=new de,p=new de,x=new de,m=new I,g=new I;function _(P,A,D){l[P]=l[A]=l[D]=1,f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(f),h.sub(f),p.sub(d),x.sub(d);const L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[P].add(m),o[A].add(m),o[D].add(m),c[P].add(g),c[A].add(g),c[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,A=M.length;P<A;++P){const D=M[P],L=D.start,O=D.count;for(let F=L,W=Math.min(e.count,L+O);F<W;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new I,T=new I,S=new I,v=new I;function y(P){S.fromBufferAttribute(s,P),v.copy(S);const A=o[P];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,A);const L=T.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,A=i.count;P<A;++P)l[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ii(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,f=new I,u=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=n.count;h<d;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)hs.fromBufferAttribute(e,n),hs.normalize(),e.setXYZ(n,hs.x,hs.y,hs.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let g=0;g<f;g++)h[p++]=l[d++]}return new Ii(h,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new jt,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);n.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=e(h,i);c.push(d)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(n))}const r=e.morphAttributes;for(const l in r){const f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new I,bM=new I,yM=new lt;class Sr{constructor(e=new I(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=hd.subVectors(i,n).cross(bM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(hd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||yM.getNormalMatrix(e),s=this.coplanarPoint(hd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let SM=0;class hr extends Ca{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=yl,this.side=va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=U1,this.blendDst=O1,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qu,this.stencilZFail=qu,this.stencilZPass=qu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){et(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){et(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ys=new I,pd=new I,Lc=new I,Dc=new I;class np{constructor(e=new I,n=new I(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ys)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ys.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ys.copy(this.origin).addScaledVector(this.direction,n),Ys.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){pd.copy(e).add(n).multiplyScalar(.5),Lc.copy(n).sub(e).normalize(),Dc.copy(this.origin).sub(pd);const r=e.distanceTo(n)*.5,a=-this.direction.dot(Lc),o=Dc.dot(this.direction),c=-Dc.dot(Lc),l=Dc.lengthSq(),f=Math.abs(1-a*a);let u,h,d,p;if(f>0)if(u=a*c-o,h=a*o-c,p=r*f,u>=0)if(h>=-p)if(h<=p){const x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pd).addScaledVector(Lc,h),d}intersectSphere(e,n){if(e.radius<0)return null;Ys.subVectors(e.center,this.origin);const i=Ys.dot(this.direction),s=Ys.dot(Ys)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Ys)!==null}intersectTriangle(e,n,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=n.x-a.x,x=n.y-a.y,m=n.z-a.z,g=i.x-a.x,_=i.y-a.y,M=i.z-a.z,b=Math.abs(c),T=Math.abs(l),S=Math.abs(f);let v,y,P,A,D,L,O,F,W,B,G,Z;if(b>=T&&b>=S?(P=c,L=u,W=p,Z=g,c>=0?(v=l,y=f,A=h,D=d,O=x,F=m,B=_,G=M):(v=f,y=l,A=d,D=h,O=m,F=x,B=M,G=_)):T>=S?(P=l,L=h,W=x,Z=_,l>=0?(v=f,y=c,A=d,D=u,O=m,F=p,B=M,G=g):(v=c,y=f,A=u,D=d,O=p,F=m,B=g,G=M)):(P=f,L=d,W=m,Z=M,f>=0?(v=c,y=l,A=u,D=h,O=p,F=x,B=g,G=_):(v=l,y=c,A=h,D=u,O=x,F=p,B=_,G=g)),P===0)return null;const X=v/P,R=y/P,U=1/P,V=A-X*L,ne=D-R*L,$=O-X*W,re=F-R*W,ge=B-X*Z,ze=G-R*Z,le=ge*re-ze*$,Ne=V*ze-ne*ge,Ye=$*ne-re*V;if(s){if(le<0||Ne<0||Ye<0)return null}else if((le<0||Ne<0||Ye<0)&&(le>0||Ne>0||Ye>0))return null;const Fe=le+Ne+Ye;if(Fe===0)return null;const at=U*(le*L+Ne*W+Ye*Z);return(Fe>0?at<0:at>0)?null:this.at(at/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=H0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Im=new yt,qr=new np,Ic=new La,Nm=new I,Nc=new I,Uc=new I,Oc=new I,Um=new I,Om=new I,Fm=new I,Fc=new de,Bc=new de,kc=new de,md=new Jt,zc=new Jt,Bm=new I,Hc=new I;class Zt extends bn{constructor(e=new jt,n=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);const c=this.morphTargetInfluences;if(a&&c){zc.setScalar(0);for(let l=0,f=a.length;l<f;l++){const u=c[l];u!==0&&(md.fromBufferAttribute(a[l],n),o?zc.addScaledVector(md,u):zc.addScaledVector(md.sub(i),u))}i.add(zc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(Ic.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Ic,Nm)===null||qr.origin.distanceToSquared(Nm)>(e.far-e.near)**2))&&(Im.copy(r).invert(),qr.copy(e.ray).applyMatrix4(Im),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,qr)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,T=M;b<T;b+=3){const S=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);s=Gc(this,g,e,i,l,f,u,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Gc(this,a,e,i,l,f,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){const m=h[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,T=M;b<T;b+=3){const S=b,v=b+1,y=b+2;s=Gc(this,g,e,i,l,f,u,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=m,M=m+1,b=m+2;s=Gc(this,a,e,i,l,f,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}}function wM(t,e,n,i,s,r,a,o){let c;if(e.side===Vn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===va,o),c===null)return null;Hc.copy(o),Hc.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Hc);return l<n.near||l>n.far?null:{distance:l,point:Hc.clone(),object:t}}function Gc(t,e,n,i,s,r,a,o,c,l){t.getVertexAttribute("position",o,Nc),t.getVertexAttribute("position",c,Uc),t.getVertexAttribute("position",l,Oc);const f=wM(t,e,n,i,Nc,Uc,Oc,Bm);if(f){const u=new I;Er.getBarycoord(Bm,Nc,Uc,Oc,u),s&&(t.getVertexAttribute("uv",o,Fc),t.getVertexAttribute("uv",c,Bc),t.getVertexAttribute("uv",l,kc),f.uv=new de().addScaledVector(Fc,u.x).addScaledVector(Bc,u.y).addScaledVector(kc,u.z)),r&&(t.getVertexAttribute("uv1",o,Fc),t.getVertexAttribute("uv1",c,Bc),t.getVertexAttribute("uv1",l,kc),f.uv1=new de().addScaledVector(Fc,u.x).addScaledVector(Bc,u.y).addScaledVector(kc,u.z)),a&&(t.getVertexAttribute("normal",o,Um),t.getVertexAttribute("normal",c,Om),t.getVertexAttribute("normal",l,Fm),f.normal=new I().addScaledVector(Um,u.x).addScaledVector(Om,u.y).addScaledVector(Fm,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new I,materialIndex:0};Er.getNormal(Nc,Uc,Oc,h.normal),f.face=h,f.barycoord=u}return f}class rx extends Wn{constructor(e=null,n=1,i=1,s,r,a,o,c,l=ln,f=ln,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qh extends Ii{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $a=new yt,km=new yt,Vc=[],zm=new fs,EM=new yt,Yo=new Zt,Ko=new La;class Cr extends Zt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,EM)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new fs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$a),zm.copy(e.boundingBox).applyMatrix4($a),this.boundingBox.union(zm)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new La),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$a),Ko.copy(e.boundingSphere).applyMatrix4($a),this.boundingSphere.union(Ko)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){const i=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$a),km.multiplyMatrices(i,$a),Yo.matrixWorld=km,Yo.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){const c=Vc[a];c.instanceId=r,c.object=this,n.push(c)}Vc.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Qh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rx(new Float32Array(s*this.count),s,this.count,Y0,gi));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Yr=new La,TM=new de(.5,.5),Wc=new I;class Gl{constructor(e=new Sr,n=new Sr,i=new Sr,s=new Sr,r=new Sr,a=new Sr){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=es,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,d-f,g-p,T-_).normalize(),s[1].setComponents(l+a,d+f,g+p,T+_).normalize(),s[2].setComponents(l+o,d+u,g+x,T+M).normalize(),s[3].setComponents(l-o,d-u,g-x,T-M).normalize(),i)s[4].setComponents(c,h,m,b).normalize(),s[5].setComponents(l-c,d-h,g-m,T-b).normalize();else if(s[4].setComponents(l-c,d-h,g-m,T-b).normalize(),n===es)s[5].setComponents(l+c,d+h,g+m,T+b).normalize();else if(n===Hl)s[5].setComponents(c,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);const n=TM.distanceTo(e.center);return Yr.radius=.7071067811865476+n,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Wc.x=s.normal.x>0?e.max.x:e.min.x,Wc.y=s.normal.y>0?e.max.y:e.min.y,Wc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Hm=new yt;class ip{constructor(){this.coordinateSystem=es,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];Hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gl),i[s].setFromProjectionMatrix(Hm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Gl),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new ip().copy(this)}}class AM extends hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const iu=new I,su=new I,Gm=new yt,Jo=new np,$c=new La,gd=new I,Vm=new I;class RM extends bn{constructor(e=new jt,n=new AM){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)iu.fromBufferAttribute(n,s-1),su.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=iu.distanceTo(su);e.setAttribute("lineDistance",new St(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Gm.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Gm);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){const g=f.getX(x),_=f.getX(x+1),M=Xc(this,e,Jo,c,g,_,x);M&&n.push(M)}if(this.isLineLoop){const x=f.getX(p-1),m=f.getX(d),g=Xc(this,e,Jo,c,x,m,p-1);g&&n.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){const g=Xc(this,e,Jo,c,x,x+1,x);g&&n.push(g)}if(this.isLineLoop){const x=Xc(this,e,Jo,c,p-1,d,p-1);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xc(t,e,n,i,s,r,a){const o=t.geometry.attributes.position;if(iu.fromBufferAttribute(o,s),su.fromBufferAttribute(o,r),n.distanceSqToSegment(iu,su,gd,Vm)>i)return;gd.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(gd);if(!(l<e.near||l>e.far))return{distance:l,point:Vm.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const Wm=new I,$m=new I;class CM extends RM{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Wm.fromBufferAttribute(n,s),$m.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wm.distanceTo($m);e.setAttribute("lineDistance",new St(i,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class PM extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xm=new yt,jh=new np,qc=new La,Yc=new I;class LM extends bn{constructor(e=new jt,n=new PM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qc.copy(i.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,e.ray.intersectsSphere(qc)===!1)return;Xm.copy(s).invert(),jh.copy(e.ray).applyMatrix4(Xm);const o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,x=d;p<x;p++){const m=l.getX(p);Yc.fromBufferAttribute(u,m),qm(Yc,m,c,s,e,n,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,x=d;p<x;p++)Yc.fromBufferAttribute(u,p),qm(Yc,p,c,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qm(t,e,n,i,s,r,a){const o=jh.distanceSqToPoint(t);if(o<n){const c=new I;jh.closestPointToPoint(t,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ax extends Wn{constructor(e=[],n=Nr,i,s,r,a,o,c,l,f){super(e,n,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ox extends Wn{constructor(e,n,i,s,r,a,o,c,l){super(e,n,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ya extends Wn{constructor(e,n,i=Fs,s,r,a,o=ln,c=ln,l,f=ur,u=1){if(f!==ur&&f!==Zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:u};super(h,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ep(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class lx extends ya{constructor(e,n=Fs,i=Nr,s,r,a=ln,o=ln,c,l=ur){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,n,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cx extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class us extends jt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],u=[];let h=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function p(x,m,g,_,M,b,T,S,v,y,P){const A=b/v,D=T/y,L=b/2,O=T/2,F=S/2,W=v+1,B=y+1;let G=0,Z=0;const X=new I;for(let R=0;R<B;R++){const U=R*D-O;for(let V=0;V<W;V++){const ne=V*A-L;X[x]=ne*_,X[m]=U*M,X[g]=F,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,f.push(X.x,X.y,X.z),u.push(V/v),u.push(1-R/y),G+=1}}for(let R=0;R<y;R++)for(let U=0;U<v;U++){const V=h+U+W*R,ne=h+U+W*(R+1),$=h+(U+1)+W*(R+1),re=h+(U+1)+W*R;c.push(V,ne,re),c.push(ne,$,re),Z+=6}o.addGroup(d,Z,P),d+=Z,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gs extends jt{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let p=0;const x=[],m=i/2;let g=0;_(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2));function _(){const b=new I,T=new I;let S=0;const v=(n-e)/i;for(let y=0;y<=r;y++){const P=[],A=y/r,D=A*(n-e)+e;for(let L=0;L<=s;L++){const O=L/s,F=O*c+o,W=Math.sin(F),B=Math.cos(F);T.x=D*W,T.y=-A*i+m,T.z=D*B,u.push(T.x,T.y,T.z),b.set(W,v,B).normalize(),h.push(b.x,b.y,b.z),d.push(O,1-A),P.push(p++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){const A=x[P][y],D=x[P+1][y],L=x[P+1][y+1],O=x[P][y+1];(e>0||P!==0)&&(f.push(A,D,O),S+=3),(n>0||P!==r-1)&&(f.push(D,L,O),S+=3)}l.addGroup(g,S,0),g+=S}function M(b){const T=p,S=new de,v=new I;let y=0;const P=b===!0?e:n,A=b===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*A,0),h.push(0,A,0),d.push(.5,.5),p++;const D=p;for(let L=0;L<=s;L++){const F=L/s*c+o,W=Math.cos(F),B=Math.sin(F);v.x=P*B,v.y=m*A,v.z=P*W,u.push(v.x,v.y,v.z),h.push(0,A,0),S.x=W*.5+.5,S.y=B*.5*A+.5,d.push(S.x,S.y),p++}for(let L=0;L<s;L++){const O=T+L,F=D+L;b===!0?f.push(F,F+1,O):f.push(F+1,F,O),y+=3}l.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sp extends Gs{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new sp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cu extends jt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};const r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new I,b=new I,T=new I;for(let S=0;S<n.length;S+=3)d(n[S+0],M),d(n[S+1],b),d(n[S+2],T),c(M,b,T,_)}function c(_,M,b,T){const S=T+1,v=[];for(let y=0;y<=S;y++){v[y]=[];const P=_.clone().lerp(b,y/S),A=M.clone().lerp(b,y/S),D=S-y;for(let L=0;L<=D;L++)L===0&&y===S?v[y][L]=P:v[y][L]=P.clone().lerp(A,L/D)}for(let y=0;y<S;y++)for(let P=0;P<2*(S-y)-1;P++){const A=Math.floor(P/2);P%2===0?(h(v[y][A+1]),h(v[y+1][A]),h(v[y][A])):(h(v[y][A+1]),h(v[y+1][A+1]),h(v[y+1][A]))}}function l(_){const M=new I;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function f(){const _=new I;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const b=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(b,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const M=a[_+0],b=a[_+2],T=a[_+4],S=Math.max(M,b,T),v=Math.min(M,b,T);S>.9&&v<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,M){const b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function p(){const _=new I,M=new I,b=new I,T=new I,S=new de,v=new de,y=new de;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),S.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),T.copy(_).add(M).add(b).divideScalar(3);const D=m(T);x(S,A+0,_,D),x(v,A+2,M,D),x(y,A+4,b,D)}}function x(_,M,b,T){T<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.vertices,e.indices,e.radius,e.detail)}}class Vs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let s=0;const r=i.length;let a;n?a=n:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],h=i[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=n||(a.isVector2?new de:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new I,s=[],r=[],a=[],o=new I,c=new yt;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rp extends Vs{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,n=new de){const i=n,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class DM extends rp{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ap(){let t=0,e=0,n=0,i=0;function s(r,a,o,c){t=r,e=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return t+e*r+n*a+i*o}}}const Ym=new I,Km=new I,xd=new ap,vd=new ap,_d=new ap;class IM extends Vs{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new I){const i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(Km.subVectors(s[0],s[1]).add(s[0]),l=Km);const u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ym.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ym),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),xd.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,p,x,m),vd.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,p,x,m),_d.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),vd.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),_d.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return i.set(xd.calc(c),vd.calc(c),_d.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jm(t,e,n,i,s){const r=(i-e)*.5,a=(s-n)*.5,o=t*t,c=t*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*t+n}function NM(t,e){const n=1-t;return n*n*e}function UM(t,e){return 2*(1-t)*t*e}function OM(t,e){return t*t*e}function El(t,e,n,i){return NM(t,e)+UM(t,n)+OM(t,i)}function FM(t,e){const n=1-t;return n*n*n*e}function BM(t,e){const n=1-t;return 3*n*n*t*e}function kM(t,e){return 3*(1-t)*t*t*e}function zM(t,e){return t*t*t*e}function Tl(t,e,n,i,s){return FM(t,e)+BM(t,n)+kM(t,i)+zM(t,s)}class fx extends Vs{constructor(e=new de,n=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new de){const i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Tl(e,s.x,r.x,a.x,o.x),Tl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class HM extends Vs{constructor(e=new I,n=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new I){const i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Tl(e,s.x,r.x,a.x,o.x),Tl(e,s.y,r.y,a.y,o.y),Tl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ux extends Vs{constructor(e=new de,n=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new de){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new de){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GM extends Vs{constructor(e=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new I){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dx extends Vs{constructor(e=new de,n=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new de){const i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(El(e,s.x,r.x,a.x),El(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class VM extends Vs{constructor(e=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new I){const i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(El(e,s.x,r.x,a.x),El(e,s.y,r.y,a.y),El(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hx extends Vs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new de){const i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Jm(o,c.x,l.x,f.x,u.x),Jm(o,c.y,l.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new de().fromArray(s))}return this}}var e0=Object.freeze({__proto__:null,ArcCurve:DM,CatmullRomCurve3:IM,CubicBezierCurve:fx,CubicBezierCurve3:HM,EllipseCurve:rp,LineCurve:ux,LineCurve3:GM,QuadraticBezierCurve:dx,QuadraticBezierCurve3:VM,SplineCurve:hx});class WM extends Vs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new e0[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const s=e.curves[n];this.curves.push(new e0[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Zm extends WM{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new ux(this.currentPoint.clone(),new de(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){const r=new dx(this.currentPoint.clone(),new de(e,n),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){const o=new fx(this.currentPoint.clone(),new de(e,n),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new hx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,n+c,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,n+f,i,s,r,a,o,c),this}absellipse(e,n,i,s,r,a,o,c){const l=new rp(e,n,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class rc extends Zm{constructor(e){super(e),this.uuid=Pa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const s=e.holes[n];this.holes.push(new Zm().fromJSON(s))}return this}}function $M(t,e,n=2){const i=e&&e.length,s=i?e[0]*n:t.length;let r=px(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=JM(t,e,r,n)),t.length>80*n){o=t[0],c=t[1];let f=o,u=c;for(let h=n;h<s;h+=n){const d=t[h],p=t[h+1];d<o&&(o=d),p<c&&(c=p),d>f&&(f=d),p>u&&(u=p)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return Vl(r,a,n,o,c,l,0),a}function px(t,e,n,i,s){let r;if(s===ob(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Qm(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Qm(a/i|0,t[a],t[a+1],r);return r&&Eo(r,r.next)&&($l(r),r=r.next),r}function Sa(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Eo(n,n.next)||nn(n.prev,n,n.next)===0)){if($l(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Vl(t,e,n,i,s,r,a){if(!t)return;!a&&r&&tb(t,i,s,r);let o=t;for(;t.prev!==t.next;){const c=t.prev,l=t.next;if(r?qM(t,i,s,r):XM(t)){e.push(c.i,t.i,l.i),$l(t),t=l.next,o=l.next;continue}if(t=l,t===o){a?a===1?(t=YM(Sa(t),e),Vl(t,e,n,i,s,r,2)):a===2&&KM(t,e,n,i,s,r):Vl(Sa(t),e,n,i,s,r,1);break}}}function XM(t){const e=t.prev,n=t,i=t.next;if(nn(e,n,i)>=0)return!1;const s=e.x,r=n.x,a=i.x,o=e.y,c=n.y,l=i.y,f=Math.min(s,r,a),u=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l);let p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&dl(s,o,r,c,a,l,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qM(t,e,n,i){const s=t.prev,r=t,a=t.next;if(nn(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,c,l),p=Math.min(f,u,h),x=Math.max(o,c,l),m=Math.max(f,u,h),g=t0(d,p,e,n,i),_=t0(x,m,e,n,i);let M=t.prevZ,b=t.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&dl(o,f,c,u,l,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&dl(o,f,c,u,l,h,b.x,b.y)&&nn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&dl(o,f,c,u,l,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&dl(o,f,c,u,l,h,b.x,b.y)&&nn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function YM(t,e){let n=t;do{const i=n.prev,s=n.next.next;!Eo(i,s)&&gx(i,n,n.next,s)&&Wl(i,s)&&Wl(s,i)&&(e.push(i.i,n.i,s.i),$l(n),$l(n.next),n=t=s),n=n.next}while(n!==t);return Sa(n)}function KM(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sb(a,o)){let c=xx(a,o);a=Sa(a,a.next),c=Sa(c,c.next),Vl(a,e,n,i,s,r,0),Vl(c,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function JM(t,e,n,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:t.length,l=px(t,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ib(l))}s.sort(ZM);for(let r=0;r<s.length;r++)n=QM(s[r],n);return n}function ZM(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function QM(t,e){const n=jM(t,e);if(!n)return e;const i=xx(n,t);return Sa(i,i.next),Sa(n,n.next)}function jM(t,e){let n=e;const i=t.x,s=t.y;let r=-1/0,a;if(Eo(t,n))return n;do{if(Eo(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){const u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r&&(r=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let f=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&mx(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){const u=Math.abs(s-n.y)/(i-n.x);Wl(n,t)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&eb(a,n)))&&(a=n,f=u)}n=n.next}while(n!==o);return a}function eb(t,e){return nn(t.prev,t,e.prev)<0&&nn(e.next,t,t.next)<0}function tb(t,e,n,i){let s=t;do s.z===0&&(s.z=t0(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,nb(s)}function nb(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function t0(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function ib(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function mx(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function dl(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&mx(t,e,n,i,s,r,a,o)}function sb(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!rb(t,e)&&(Wl(t,e)&&Wl(e,t)&&ab(t,e)&&(nn(t.prev,t,e.prev)||nn(t,e.prev,e))||Eo(t,e)&&nn(t.prev,t,t.next)>0&&nn(e.prev,e,e.next)>0)}function nn(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Eo(t,e){return t.x===e.x&&t.y===e.y}function gx(t,e,n,i){const s=Jc(nn(t,e,n)),r=Jc(nn(t,e,i)),a=Jc(nn(n,i,t)),o=Jc(nn(n,i,e));return!!(s!==r&&a!==o||s===0&&Kc(t,n,e)||r===0&&Kc(t,i,e)||a===0&&Kc(n,t,i)||o===0&&Kc(n,e,i))}function Kc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Jc(t){return t>0?1:t<0?-1:0}function rb(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&gx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Wl(t,e){return nn(t.prev,t,t.next)<0?nn(t,e,t.next)>=0&&nn(t,t.prev,e)>=0:nn(t,e,t.prev)<0||nn(t,t.next,e)<0}function ab(t,e){let n=t,i=!1;const s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function xx(t,e){const n=n0(t.i,t.x,t.y),i=n0(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Qm(t,e,n,i){const s=n0(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $l(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function n0(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ob(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class lb{static triangulate(e,n,i=2){return $M(e,n,i)}}class so{static area(e){const n=e.length;let i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return so.area(e)<0}static triangulateShape(e,n){const i=[],s=[],r=[];jm(e),eg(i,e);let a=e.length;n.forEach(jm);for(let c=0;c<n.length;c++)s.push(a),a+=n[c].length,eg(i,n[c]);const o=lb.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function jm(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function eg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Io extends jt{constructor(e=new rc([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){const c=[],l=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1;let h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const g=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:cb;let M,b=!1,T,S,v,y;if(g){M=g.getSpacedPoints(f),b=!0,h=!1;const ae=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(f,ae),S=new I,v=new I,y=new I}h||(m=0,d=0,p=0,x=0);const P=o.extractPoints(l);let A=P.shape;const D=P.holes;!so.isClockWise(A)&&(A=A.reverse());for(let ae=0,pe=D.length;ae<pe;ae++){const he=D[ae];so.isClockWise(he)&&(D[ae]=he.reverse())}function O(ae){const he=10000000000000001e-36;let Ue=ae[0];for(let Me=1;Me<=ae.length;Me++){const st=Me%ae.length,_e=ae[st],tt=_e.x-Ue.x,ct=_e.y-Ue.y,Nt=tt*tt+ct*ct,z=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Ue.x),Math.abs(Ue.y)),hn=he*z*z;if(Nt<=hn){ae.splice(st,1),Me--;continue}Ue=_e}}O(A),D.forEach(O);const F=D.length,W=A;for(let ae=0;ae<F;ae++){const pe=D[ae];A=A.concat(pe)}function B(ae,pe,he){return pe||Ut("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,he)}const G=A.length;function Z(ae,pe,he){let Ue,Me,st;const _e=ae.x-pe.x,tt=ae.y-pe.y,ct=he.x-ae.x,Nt=he.y-ae.y,z=_e*_e+tt*tt,hn=_e*Nt-tt*ct;if(Math.abs(hn)>Number.EPSILON){const Mt=Math.sqrt(z),Ht=Math.sqrt(ct*ct+Nt*Nt),be=pe.x-tt/Mt,sn=pe.y+_e/Mt,Ke=he.x-Nt/Ht,rt=he.y+ct/Ht,C=((Ke-be)*Nt-(rt-sn)*ct)/(_e*Nt-tt*ct);Ue=be+_e*C-ae.x,Me=sn+tt*C-ae.y;const w=Ue*Ue+Me*Me;if(w<=2)return new de(Ue,Me);st=Math.sqrt(w/2)}else{let Mt=!1;_e>Number.EPSILON?ct>Number.EPSILON&&(Mt=!0):_e<-Number.EPSILON?ct<-Number.EPSILON&&(Mt=!0):Math.sign(tt)===Math.sign(Nt)&&(Mt=!0),Mt?(Ue=-tt,Me=_e,st=Math.sqrt(z)):(Ue=_e,Me=tt,st=Math.sqrt(z/2))}return new de(Ue/st,Me/st)}const X=[];for(let ae=0,pe=W.length,he=pe-1,Ue=ae+1;ae<pe;ae++,he++,Ue++)he===pe&&(he=0),Ue===pe&&(Ue=0),X[ae]=Z(W[ae],W[he],W[Ue]);const R=[];let U,V=X.concat();for(let ae=0,pe=F;ae<pe;ae++){const he=D[ae];U=[];for(let Ue=0,Me=he.length,st=Me-1,_e=Ue+1;Ue<Me;Ue++,st++,_e++)st===Me&&(st=0),_e===Me&&(_e=0),U[Ue]=Z(he[Ue],he[st],he[_e]);R.push(U),V=V.concat(U)}let ne;if(m===0)ne=so.triangulateShape(W,D);else{const ae=[],pe=[];for(let he=0;he<m;he++){const Ue=he/m,Me=d*Math.cos(Ue*Math.PI/2),st=p*Math.sin(Ue*Math.PI/2)+x;for(let _e=0,tt=W.length;_e<tt;_e++){const ct=B(W[_e],X[_e],st);Ne(ct.x,ct.y,-Me),Ue===0&&ae.push(ct)}for(let _e=0,tt=F;_e<tt;_e++){const ct=D[_e];U=R[_e];const Nt=[];for(let z=0,hn=ct.length;z<hn;z++){const Mt=B(ct[z],U[z],st);Ne(Mt.x,Mt.y,-Me),Ue===0&&Nt.push(Mt)}Ue===0&&pe.push(Nt)}}ne=so.triangulateShape(ae,pe)}const $=ne.length,re=p+x;for(let ae=0;ae<G;ae++){const pe=h?B(A[ae],V[ae],re):A[ae];b?(v.copy(T.normals[0]).multiplyScalar(pe.x),S.copy(T.binormals[0]).multiplyScalar(pe.y),y.copy(M[0]).add(v).add(S),Ne(y.x,y.y,y.z)):Ne(pe.x,pe.y,0)}for(let ae=1;ae<=f;ae++)for(let pe=0;pe<G;pe++){const he=h?B(A[pe],V[pe],re):A[pe];b?(v.copy(T.normals[ae]).multiplyScalar(he.x),S.copy(T.binormals[ae]).multiplyScalar(he.y),y.copy(M[ae]).add(v).add(S),Ne(y.x,y.y,y.z)):Ne(he.x,he.y,u/f*ae)}for(let ae=m-1;ae>=0;ae--){const pe=ae/m,he=d*Math.cos(pe*Math.PI/2),Ue=p*Math.sin(pe*Math.PI/2)+x;for(let Me=0,st=W.length;Me<st;Me++){const _e=B(W[Me],X[Me],Ue);Ne(_e.x,_e.y,u+he)}for(let Me=0,st=D.length;Me<st;Me++){const _e=D[Me];U=R[Me];for(let tt=0,ct=_e.length;tt<ct;tt++){const Nt=B(_e[tt],U[tt],Ue);b?Ne(Nt.x,Nt.y+M[f-1].y,M[f-1].x+he):Ne(Nt.x,Nt.y,u+he)}}}ge(),ze();function ge(){const ae=s.length/3;if(h){let pe=0,he=G*pe;for(let Ue=0;Ue<$;Ue++){const Me=ne[Ue];Ye(Me[2]+he,Me[1]+he,Me[0]+he)}pe=f+m*2,he=G*pe;for(let Ue=0;Ue<$;Ue++){const Me=ne[Ue];Ye(Me[0]+he,Me[1]+he,Me[2]+he)}}else{for(let pe=0;pe<$;pe++){const he=ne[pe];Ye(he[2],he[1],he[0])}for(let pe=0;pe<$;pe++){const he=ne[pe];Ye(he[0]+G*f,he[1]+G*f,he[2]+G*f)}}i.addGroup(ae,s.length/3-ae,0)}function ze(){const ae=s.length/3;let pe=0;le(W,pe),pe+=W.length;for(let he=0,Ue=D.length;he<Ue;he++){const Me=D[he];le(Me,pe),pe+=Me.length}i.addGroup(ae,s.length/3-ae,1)}function le(ae,pe){let he=ae.length;for(;--he>=0;){const Ue=he;let Me=he-1;Me<0&&(Me=ae.length-1);for(let st=0,_e=f+m*2;st<_e;st++){const tt=G*st,ct=G*(st+1),Nt=pe+Ue+tt,z=pe+Me+tt,hn=pe+Me+ct,Mt=pe+Ue+ct;Fe(Nt,z,hn,Mt)}}}function Ne(ae,pe,he){c.push(ae),c.push(pe),c.push(he)}function Ye(ae,pe,he){at(ae),at(pe),at(he);const Ue=s.length/3,Me=_.generateTopUV(i,s,Ue-3,Ue-2,Ue-1);dt(Me[0]),dt(Me[1]),dt(Me[2])}function Fe(ae,pe,he,Ue){at(ae),at(pe),at(Ue),at(pe),at(he),at(Ue);const Me=s.length/3,st=_.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);dt(st[0]),dt(st[1]),dt(st[3]),dt(st[1]),dt(st[2]),dt(st[3])}function at(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function dt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return fb(n,i,e)}static fromJSON(e,n){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=n[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new e0[s.type]().fromJSON(s)),new Io(i,e.options)}}const cb={generateTopUV:function(t,e,n,i,s){const r=e[n*3],a=e[n*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],f=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,f)]},generateSideWallUV:function(t,e,n,i,s,r){const a=e[n*3],o=e[n*3+1],c=e[n*3+2],l=e[i*3],f=e[i*3+1],u=e[i*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(h,1-p),new de(x,1-g)]:[new de(o,1-c),new de(f,1-u),new de(d,1-p),new de(m,1-g)]}};function fb(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){const r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class Pu extends Cu{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Pu(e.radius,e.detail)}}class op extends jt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=xt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],f=1/n,u=new I,h=new de,d=new I,p=new I,x=new I;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let _=0;_<=n;_++){const M=i+_*f*s,b=Math.sin(M),T=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*T,a.push(u.x,u.y,u.z),h.x=_/n,h.y=S/(e.length-1),o.push(h.x,h.y);const v=c[3*S+0]*b,y=c[3*S+1],P=c[3*S+0]*T;l.push(v,y,P)}}for(let _=0;_<n;_++)for(let M=0;M<e.length-1;M++){const b=M+_*e.length,T=b,S=b+e.length,v=b+e.length+1,y=b+1;r.push(T,S,y),r.push(v,y,S)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new op(e.points,e.segments,e.phiStart,e.phiLength)}}class lp extends Cu{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lp(e.radius,e.detail)}}class pr extends jt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,u=e/o,h=n/c,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){const _=g*h-a;for(let M=0;M<l;M++){const b=M*u-r;p.push(b,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const M=_+l*g,b=_+l*(g+1),T=_+1+l*(g+1),S=_+1+l*g;d.push(M,b,S),d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends jt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const f=[],u=new I,h=new I,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const _=[],M=g/i,b=a+M*o,T=e*Math.cos(b),S=Math.sqrt(e*e-T*T);let v=0;g===0&&a===0?v=.5/n:g===i&&c===Math.PI&&(v=-.5/n);for(let y=0;y<=n;y++){const P=y/n,A=s+P*r;u.x=-S*Math.cos(A),u.y=T,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(P+v,1-M),_.push(l++)}f.push(_)}for(let g=0;g<i;g++)for(let _=0;_<n;_++){const M=f[g][_+1],b=f[g][_],T=f[g+1][_],S=f[g+1][_+1];(g!==0||a>0)&&d.push(M,b,S),(g!==i-1||c<Math.PI)&&d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lu extends jt{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],f=[],u=[],h=new I,d=new I,p=new I;for(let x=0;x<=i;x++){const m=a+x/i*o;for(let g=0;g<=s;g++){const _=g/s*r;d.x=(e+n*Math.cos(m))*Math.cos(_),d.y=(e+n*Math.cos(m))*Math.sin(_),d.z=n*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),f.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,b=(s+1)*x+m;c.push(g,_,b),c.push(_,M,b)}this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ub extends hr{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function To(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(tg(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(tg(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Kn(t){const e={};for(let n=0;n<t.length;n++){const i=To(t[n]);for(const s in i)e[s]=i[s]}return e}function tg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function db(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function vx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const hb={clone:To,merge:Kn};var pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bs extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gb extends Bs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cp extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kr extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=H0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xb extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vb extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Du extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class _x extends Du{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Md=new yt,ng=new I,ig=new I;class fp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ng.setFromMatrixPosition(e.matrixWorld),n.position.copy(ng),ig.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ig),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){Md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Md,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Hl||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(Md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zc=new I,Qc=new ls,ps=new I;class up extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=es,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zc,Qc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Qc,ps.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Zc,Qc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Qc,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Mr=new I,sg=new de,rg=new de;class Qn extends up{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,sg,rg),n.subVectors(rg,sg)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,n-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class _b extends fp{constructor(){super(new Qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Mb extends Du{constructor(e,n,i=0,s=Math.PI/3,r=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _b}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class bb extends fp{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class yb extends Du{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Mx extends up{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Sb extends fp{constructor(){super(new Mx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i0 extends Du{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Sb}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Xa=-90,qa=1;class dp extends bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qn(Xa,qa,e,n);s.layers=this.layers,this.add(s);const r=new Qn(Xa,qa,e,n);r.layers=this.layers,this.add(r);const a=new Qn(Xa,qa,e,n);a.layers=this.layers,this.add(a);const o=new Qn(Xa,qa,e,n);o.layers=this.layers,this.add(o);const c=new Qn(Xa,qa,e,n);c.layers=this.layers,this.add(c);const l=new Qn(Xa,qa,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,c]=n;for(const l of n)this.remove(l);if(e===es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class wb extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ag(t,e,n,i){const s=Eb(i);switch(n){case q1:return t*e;case Y0:return t*e/s.components*s.byteLength;case K0:return t*e/s.components*s.byteLength;case ba:return t*e*2/s.components*s.byteLength;case J0:return t*e*2/s.components*s.byteLength;case q0:return t*e*3/s.components*s.byteLength;case Ds:return t*e*4/s.components*s.byteLength;case Z0:return t*e*4/s.components*s.byteLength;case Ef:case Tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Af:case Rf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Eh:return Math.max(t,16)*Math.max(e,8)/4;case yh:case wh:return Math.max(t,8)*Math.max(e,8)/2;case Th:case Ah:case Ch:case Ph:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rh:case Jf:case Lh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Xh:case qh:case Yh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Kh:case Jh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Zf:case Zh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Eb(t){switch(t){case mi:case W1:return{byteLength:1,components:1};case zl:case $1:case os:return{byteLength:2,components:1};case W0:case $0:return{byteLength:2,components:4};case Fs:case V0:case gi:return{byteLength:4,components:1};case X1:case X0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:z0}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=z0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bx(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Tb(t){const e=new WeakMap;function n(c,l){const f=c.array,u=c.usage,h=f.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,f,u),c.onUploadCallback();let p;if(f instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=t.HALF_FLOAT;else if(f instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=t.SHORT;else if(f instanceof Uint32Array)p=t.UNSIGNED_INT;else if(f instanceof Int32Array)p=t.INT;else if(f instanceof Int8Array)p=t.BYTE;else if(f instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,f){const u=l.array,h=l.updateRanges;if(t.bindBuffer(f,c),h.length===0)t.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){const x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){const m=h[p];t.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=e.get(c);l&&(t.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=e.get(c);if(f===void 0)e.set(c,n(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ib=`#ifdef USE_AOMAP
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
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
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
#endif`,Ob=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zb=`#ifdef USE_IRIDESCENCE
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
#endif`,Hb=`#ifdef USE_BUMPMAP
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jb=`#define PI 3.141592653589793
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
} // validated`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hy=`#ifdef USE_GRADIENTMAP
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
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,my=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ANISOTROPY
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
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,by=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sy=`PhysicalMaterial material;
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
#endif`,wy=`uniform sampler2D dfgLUT;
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
}`,Ey=`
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ry=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oy=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uS=`float getShadowMask() {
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
}`,dS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform float backgroundBlurriness;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,IS=`#if DEPTH_PACKING == 3200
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
}`,NS=`#define DISTANCE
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
}`,US=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,kS=`uniform vec3 diffuse;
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
}`,zS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,GS=`#define LAMBERT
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define MATCAP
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
}`,$S=`#define MATCAP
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
}`,XS=`#define NORMAL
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
}`,qS=`#define NORMAL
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
}`,YS=`#define PHONG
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
}`,KS=`#define PHONG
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
}`,JS=`#define STANDARD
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
}`,ZS=`#define STANDARD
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
}`,QS=`#define TOON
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
}`,jS=`#define TOON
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
}`,ew=`uniform float size;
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
}`,tw=`uniform vec3 diffuse;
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
}`,nw=`#include <common>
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
}`,iw=`uniform vec3 color;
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
}`,sw=`uniform float rotation;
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
}`,rw=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Ab,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:Pb,alphatest_fragment:Lb,alphatest_pars_fragment:Db,aomap_fragment:Ib,aomap_pars_fragment:Nb,batching_pars_vertex:Ub,batching_vertex:Ob,begin_vertex:Fb,beginnormal_vertex:Bb,bsdfs:kb,iridescence_fragment:zb,bumpmap_pars_fragment:Hb,clipping_planes_fragment:Gb,clipping_planes_pars_fragment:Vb,clipping_planes_pars_vertex:Wb,clipping_planes_vertex:$b,color_fragment:Xb,color_pars_fragment:qb,color_pars_vertex:Yb,color_vertex:Kb,common:Jb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Qb,displacementmap_vertex:jb,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:sy,envmap_common_pars_fragment:ry,envmap_pars_fragment:ay,envmap_pars_vertex:oy,envmap_physical_pars_fragment:vy,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:fy,fog_fragment:uy,fog_pars_fragment:dy,gradientmap_pars_fragment:hy,lightmap_pars_fragment:py,lights_lambert_fragment:my,lights_lambert_pars_fragment:gy,lights_pars_begin:xy,lights_toon_fragment:_y,lights_toon_pars_fragment:My,lights_phong_fragment:by,lights_phong_pars_fragment:yy,lights_physical_fragment:Sy,lights_physical_pars_fragment:wy,lights_fragment_begin:Ey,lights_fragment_maps:Ty,lights_fragment_end:Ay,lightprobes_pars_fragment:Ry,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Dy,map_fragment:Iy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Oy,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:By,morphinstance_vertex:ky,morphcolor_vertex:zy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Vy,normal_fragment_begin:Wy,normal_fragment_maps:$y,normal_pars_fragment:Xy,normal_pars_vertex:qy,normal_vertex:Yy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:jy,opaque_fragment:eS,packing:tS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:sS,dithering_pars_fragment:rS,roughnessmap_fragment:aS,roughnessmap_pars_fragment:oS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:fS,shadowmask_pars_fragment:uS,skinbase_vertex:dS,skinning_pars_vertex:hS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:xS,tonemapping_fragment:vS,tonemapping_pars_fragment:_S,transmission_fragment:MS,transmission_pars_fragment:bS,uv_pars_fragment:yS,uv_pars_vertex:SS,uv_vertex:wS,worldpos_vertex:ES,background_vert:TS,background_frag:AS,backgroundCube_vert:RS,backgroundCube_frag:CS,cube_vert:PS,cube_frag:LS,depth_vert:DS,depth_frag:IS,distance_vert:NS,distance_frag:US,equirect_vert:OS,equirect_frag:FS,linedashed_vert:BS,linedashed_frag:kS,meshbasic_vert:zS,meshbasic_frag:HS,meshlambert_vert:GS,meshlambert_frag:VS,meshmatcap_vert:WS,meshmatcap_frag:$S,meshnormal_vert:XS,meshnormal_frag:qS,meshphong_vert:YS,meshphong_frag:KS,meshphysical_vert:JS,meshphysical_frag:ZS,meshtoon_vert:QS,meshtoon_frag:jS,points_vert:ew,points_frag:tw,shadow_vert:nw,shadow_frag:iw,sprite_vert:sw,sprite_frag:rw};class hp extends ss{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ax(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new Bs({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:fo});r.uniforms.tEquirect.value=n;const a=new Zt(s,r),o=n.minFilter;return n.minFilter===yo&&(n.minFilter=ai),new dp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}class yx{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new dp(1,10,null),this._boxMesh=new Zt(new us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Nr||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=og(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ru(t,e,n){return new hp(t,{minFilter:yo,generateMipmaps:e,type:os,colorSpace:jf,depthBuffer:n})}function No(t,e,n){return new Bs({name:t,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:n,side:Vn,blending:fo,depthTest:!1,depthWrite:!1})}function og(t){return No(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lg(t){return No(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const aw=256,cg=256,ow=512;class lw{constructor(e){this._cubeMapGenerator=new yx(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nu(6/r),16),aw),o=Math.min(2*a,cg),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ru(a,!1,!1),i.texture.minFilter=ai);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cw());const h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,s=e.mapping===Nr||e.mapping===Ma?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(nu(s),cg),ow);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function cw(){return No("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Le={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ts={basic:{uniforms:Kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Kn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Kn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Kn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Kn([Le.points,Le.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Kn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Kn([Le.common,Le.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Kn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Kn([Le.sprite,Le.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Kn([Le.common,Le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Kn([Le.lights,Le.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ts.physical={uniforms:Kn([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const jc={r:0,b:0,g:0},fw=new yt,Sx=new lt;Sx.set(-1,0,0,0,1,0,0,0,1);function uw(t,e,n,i,s,r){const a=new ke(0);let o=s===!0?0:1,c,l,f=null,u=0,h=null,d=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){const v=S.mapping;(v===Nr||v===Ma||v===Sf||v===wf)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){const S=T.background;let v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));const y=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){const P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new lw(t)),v.renderTarget=p.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function g(T){let S=!1;const v=x(T);v===null?M(a,o):v&&v.isColor&&(M(v,1),S=!0);const y=t.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(T,S){const v=x(S);v&&v.isCubeTexture?(l===void 0&&(l=new Zt(new us(1,1,1),new Bs({name:"BackgroundCubeMaterial",uniforms:To(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fw.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sx),l.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Bt,(f!==v||u!==v.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=t.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Zt(new pr(2,2),new Bs({name:"BackgroundMaterial",uniforms:To(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:va,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(v.colorSpace)!==Bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function M(T,S){T.getRGB(jc,vx(t)),n.buffers.color.setClear(jc.r,jc.g,jc.b,S,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:_,dispose:b}}function dw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(D,L,O,F,W){let B=!1;const G=u(D,F,O,L);r!==G&&(r=G,l(r.object)),B=d(D,F,O,W),B&&p(D,F,O,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(D,L,O,F),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return t.createVertexArray()}function l(D){return t.bindVertexArray(D)}function f(D){return t.deleteVertexArray(D)}function u(D,L,O,F){const W=F.wireframe===!0;let B=i[L.id];B===void 0&&(B={},i[L.id]=B);const G=D.isInstancedMesh===!0?D.id:0;let Z=B[G];Z===void 0&&(Z={},B[G]=Z);let X=Z[O.id];X===void 0&&(X={},Z[O.id]=X);let R=X[W];return R===void 0&&(R=h(c()),X[W]=R),R}function h(D){const L=[],O=[],F=[];for(let W=0;W<n;W++)L[W]=0,O[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:D,attributes:{},index:null}}function d(D,L,O,F){const W=r.attributes,B=L.attributes;let G=0;const Z=O.getAttributes();for(const X in Z)if(Z[X].location>=0){const U=W[X];let V=B[X];if(V===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(D,L,O,F){const W={},B=L.attributes;let G=0;const Z=O.getAttributes();for(const X in Z)if(Z[X].location>=0){let U=B[X];U===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(U=D.instanceColor));const V={};V.attribute=U,U&&U.data&&(V.data=U.data),W[X]=V,G++}r.attributes=W,r.attributesNum=G,r.index=F}function x(){const D=r.newAttributes;for(let L=0,O=D.length;L<O;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){const O=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;O[D]=1,F[D]===0&&(t.enableVertexAttribArray(D),F[D]=1),W[D]!==L&&(t.vertexAttribDivisor(D,L),W[D]=L)}function _(){const D=r.newAttributes,L=r.enabledAttributes;for(let O=0,F=L.length;O<F;O++)L[O]!==D[O]&&(t.disableVertexAttribArray(O),L[O]=0)}function M(D,L,O,F,W,B,G){G===!0?t.vertexAttribIPointer(D,L,O,W,B):t.vertexAttribPointer(D,L,O,F,W,B)}function b(D,L,O,F){x();const W=F.attributes,B=O.getAttributes(),G=L.defaultAttributeValues;for(const Z in B){const X=B[Z];if(X.location>=0){let R=W[Z];if(R===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(R=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(R=D.instanceColor)),R!==void 0){const U=R.normalized,V=R.itemSize,ne=e.get(R);if(ne===void 0)continue;const $=ne.buffer,re=ne.type,ge=ne.bytesPerElement,ze=re===t.INT||re===t.UNSIGNED_INT||R.gpuType===V0;if(R.isInterleavedBufferAttribute){const le=R.data,Ne=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ye=R.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)g(X.location+Fe,le.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)m(X.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Fe=0;Fe<X.locationSize;Fe++)M(X.location+Fe,V/X.locationSize,re,U,Ne*ge,(Ye+V/X.locationSize*Fe)*ge,ze)}else{if(R.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)g(X.location+le,R.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let le=0;le<X.locationSize;le++)m(X.location+le);t.bindBuffer(t.ARRAY_BUFFER,$);for(let le=0;le<X.locationSize;le++)M(X.location+le,V/X.locationSize,re,U,V*ge,V/X.locationSize*le*ge,ze)}}else if(G!==void 0){const U=G[Z];if(U!==void 0)switch(U.length){case 2:t.vertexAttrib2fv(X.location,U);break;case 3:t.vertexAttrib3fv(X.location,U);break;case 4:t.vertexAttrib4fv(X.location,U);break;default:t.vertexAttrib1fv(X.location,U)}}}}_()}function T(){P();for(const D in i){const L=i[D];for(const O in L){const F=L[O];for(const W in F){const B=F[W];for(const G in B)f(B[G].object),delete B[G];delete F[W]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;const L=i[D.id];for(const O in L){const F=L[O];for(const W in F){const B=F[W];for(const G in B)f(B[G].object),delete B[G];delete F[W]}}delete i[D.id]}function v(D){for(const L in i){const O=i[L];for(const F in O){const W=O[F];if(W[D.id]===void 0)continue;const B=W[D.id];for(const G in B)f(B[G].object),delete B[G];delete W[D.id]}}}function y(D){for(const L in i){const O=i[L],F=D.isInstancedMesh===!0?D.id:0,W=O[F];if(W!==void 0){for(const B in W){const G=W[B];for(const Z in G)f(G[Z].object),delete G[Z];delete W[B]}delete O[F],Object.keys(O).length===0&&delete i[L]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function hw(t,e,n){let i;function s(c){i=c}function r(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,f){f!==0&&(t.drawArraysInstanced(i,c,l,f),n.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let h=0;for(let d=0;d<f;d++)h+=l[d];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pw(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ds&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mi&&v!==gi&&!y&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(et("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:T,samples:S}}function mw(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new Sr,o=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){n=f(u,h,0)},this.setState=function(u,h,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=t.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):l();else{const _=r?0:i,M=_*4;let b=g.clippingState||null;c.value=b,b=f(p,h,M,d);for(let T=0;T!==M;++T)b[T]=n[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=d;M!==x;++M,b+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const fg=256,gw=3,xw=20,wx=256,Ex=16,vw=3,_w=new I,Mw=new ke;class Xl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yx(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:o=_w}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Mw));const m=new dp(i,s,f);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(fg,nu(e))}_fromTexture(e,n){e.mapping===Nr||e.mapping===Ma?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=ru(e,!1,!1),i=Math.log2(e)-gw;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ru(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bw(),this._integrationMaterial=yw());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Ex);for(let a=0;a<=i;a++){const o=Xl.lodToRoughness(a,i);if(a>i-vw)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(wx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Sw());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function bw(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function yw(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ex}},`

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
	`)}function Sw(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xw}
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
	`)}function ww(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Sf||d===wf)if(e.has(h)){const p=e.get(h).texture;return o(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new hp(p.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===Sf||d===wf,x=d===Nr||d===Ma;if(p||x){let m=n.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Xl(t)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const _=h.image;return p&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Xl(t)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===Sf?h.mapping=Nr:d===wf&&(h.mapping=Ma),h}function c(h){let d=0;const p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(h){const d=h.target;d.removeEventListener("dispose",f);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ew(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&tr("WebGLRenderer: "+i+" extension not supported."),s}}}function Tw(t,e,n,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(p){const x=p.attributes;for(const m in x)e.update(x[m],t.ARRAY_BUFFER)}function u(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=x!==null?x.count:m.count-1,M=m.count>=65535?sx:ix,b=new M(Math.ceil(_/3)*6,1),T=b.array;if(x!==null){const v=x.array;g=x.version;for(let y=0,P=0;y<_;y+=3){const A=v[y+0],D=v[y+1],L=v[y+2];T[P++]=A,T[P++]=D,T[P++]=D,T[P++]=L,T[P++]=L,T[P++]=A}}else{g=m.version;for(let v=0,y=0;v<_;v+=3){const P=v+0,A=v+1,D=v+2;T[y++]=P,T[y++]=A,T[y++]=A,T[y++]=D,T[y++]=D,T[y++]=P}}b.version=g;const S=r.get(p);S&&e.remove(S),r.set(p,b)}function h(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:h,dispose:d}}function Aw(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){t.drawElements(i,h,r,u*a),n.update(h,i,1)}function l(u,h,d){d!==0&&(t.drawElementsInstanced(i,h,r,u*a,d),n.update(h,i,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Rw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Cw(t,e,n){const i=new WeakMap,s=new Jt;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const S=new Float32Array(b*T*4*u),v=new ex(S,b,T,u);v.type=gi,v.needsUpdate=!0;const y=M*4;for(let A=0;A<u;A++){const D=m[A],L=g[A],O=_[A],F=b*T*4*A;for(let W=0;W<D.count;W++){const B=W*y;d===!0&&(s.fromBufferAttribute(D,W),S[F+B+0]=s.x,S[F+B+1]=s.y,S[F+B+2]=s.z,S[F+B+3]=0),p===!0&&(s.fromBufferAttribute(L,W),S[F+B+4]=s.x,S[F+B+5]=s.y,S[F+B+6]=s.z,S[F+B+7]=0),x===!0&&(s.fromBufferAttribute(O,W),S[F+B+8]=s.x,S[F+B+9]=s.y,S[F+B+10]=s.z,S[F+B+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new de(b,T)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(t,"morphTargetBaseInfluence",p),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function Pw(t,e,n,i,s){let r=new WeakMap;function a(l){const f=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const Lw={[F1]:"LINEAR_TONE_MAPPING",[B1]:"REINHARD_TONE_MAPPING",[k1]:"CINEON_TONE_MAPPING",[z1]:"ACES_FILMIC_TONE_MAPPING",[G1]:"AGX_TONE_MAPPING",[G0]:"NEUTRAL_TONE_MAPPING",[H1]:"CUSTOM_TONE_MAPPING"};function Dw(t,e,n,i,s,r){const a=new ss(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const f=new jt;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const u=new gb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Zt(f,u),d=new Mx(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,_=null,M=[],b=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let y=0;y<M.length;y++){const P=M[y];P.setSize&&P.setSize(S,v)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;const v=a.width,y=a.height;M.length>0&&o===null&&(o=new ss(v,y,{type:os,depthBuffer:!1,stencilBuffer:!1}),c=new ss(v,y,{type:os,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&M.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new ya(v,y),r===!0&&(l.format=Zs,l.type=So)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<M.length;A++){const D=M[A];D.setSize&&D.setSize(v,y),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,v){if(m||S.toneMapping===or&&M.length===0)return!1;if(_=v,v!==null){const y=v.width,P=v.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=or,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;const v=performance.now(),y=(v-T)/1e3;T=v;let P=a,A=o;for(let D=0;D<M.length;D++){const L=M[D];L.enabled!==!1&&(L.render(S,A,P,y),L.needsSwap!==!1&&(P=A,A=A===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ct.getTransfer(p)===Bt&&(u.defines.SRGB_TRANSFER="");const D=Lw[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(_),S.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const Tx=new Wn,Ax=new ya(1,1),Rx=new lx(1),Cx=new ex,Px=new cM,Lx=new ax,ug=[],dg=[],hg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function Uo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=ug[s];if(r===void 0&&(r=new Float32Array(s),ug[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function yn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Iu(t,e){let n=dg[e];n===void 0&&(n=new Int32Array(e),dg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Iw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Nw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2fv(this.addr,e),Sn(n,e)}}function Uw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;t.uniform3fv(this.addr,e),Sn(n,e)}}function Ow(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4fv(this.addr,e),Sn(n,e)}}function Fw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;mg.set(i),t.uniformMatrix2fv(this.addr,!1,mg),Sn(n,i)}}function Bw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;pg.set(i),t.uniformMatrix3fv(this.addr,!1,pg),Sn(n,i)}}function kw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(yn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,i))return;hg.set(i),t.uniformMatrix4fv(this.addr,!1,hg),Sn(n,i)}}function zw(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Hw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2iv(this.addr,e),Sn(n,e)}}function Gw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3iv(this.addr,e),Sn(n,e)}}function Vw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4iv(this.addr,e),Sn(n,e)}}function Ww(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function $w(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;t.uniform2uiv(this.addr,e),Sn(n,e)}}function Xw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;t.uniform3uiv(this.addr,e),Sn(n,e)}}function qw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;t.uniform4uiv(this.addr,e),Sn(n,e)}}function Nu(t){return t.version===0&&(t.compareFunction=J1,t.needsUpdate=!0),t}function Yw(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Nu(Ax):r=Tx,n.setTexture2D(e||r,s)}function Kw(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Px,s)}function Jw(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Nu(Rx):r=Lx,n.setTextureCube(e||r,s)}function Zw(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Cx,s)}function Qw(t){switch(t){case 5126:return Iw;case 35664:return Nw;case 35665:return Uw;case 35666:return Ow;case 35674:return Fw;case 35675:return Bw;case 35676:return kw;case 5124:case 35670:return zw;case 35667:case 35671:return Hw;case 35668:case 35672:return Gw;case 35669:case 35673:return Vw;case 5125:return Ww;case 36294:return $w;case 36295:return Xw;case 36296:return qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return Kw;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return Zw}}function jw(t,e){t.uniform1fv(this.addr,e)}function e3(t,e){const n=Uo(e,this.size,2);t.uniform2fv(this.addr,n)}function t3(t,e){const n=Uo(e,this.size,3);t.uniform3fv(this.addr,n)}function n3(t,e){const n=Uo(e,this.size,4);t.uniform4fv(this.addr,n)}function i3(t,e){const n=Uo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function s3(t,e){const n=Uo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function r3(t,e){const n=Uo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function a3(t,e){t.uniform1iv(this.addr,e)}function o3(t,e){t.uniform2iv(this.addr,e)}function l3(t,e){t.uniform3iv(this.addr,e)}function c3(t,e){t.uniform4iv(this.addr,e)}function f3(t,e){t.uniform1uiv(this.addr,e)}function u3(t,e){t.uniform2uiv(this.addr,e)}function d3(t,e){t.uniform3uiv(this.addr,e)}function h3(t,e){t.uniform4uiv(this.addr,e)}function p3(t,e,n){const i=this.cache,s=e.length,r=Iu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Nu(Ax):a=Tx;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function m3(t,e,n){const i=this.cache,s=e.length,r=Iu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Px,r[a])}function g3(t,e,n){const i=this.cache,s=e.length,r=Iu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Nu(Rx):a=Lx;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function x3(t,e,n){const i=this.cache,s=e.length,r=Iu(n,s);yn(i,r)||(t.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Cx,r[a])}function v3(t){switch(t){case 5126:return jw;case 35664:return e3;case 35665:return t3;case 35666:return n3;case 35674:return i3;case 35675:return s3;case 35676:return r3;case 5124:case 35670:return a3;case 35667:case 35671:return o3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return f3;case 36294:return u3;case 36295:return d3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return x3}}class _3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Qw(n.type)}}class M3{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=v3(n.type)}}class b3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,n[o.id],i)}}}const bd=/(\w+)(\])?(\[|\.)?/g;function gg(t,e){t.seq.push(e),t.map[e.id]=e}function y3(t,e,n){const i=t.name,s=i.length;for(bd.lastIndex=0;;){const r=bd.exec(i),a=bd.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gg(n,l===void 0?new _3(o,t,e):new M3(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new b3(o),gg(n,u)),n=u}}}class Cf{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);y3(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function xg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const S3=37297;let w3=0;function E3(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const vg=new lt;function T3(t){Ct._getMatrix(vg,Ct.workingColorSpace,t);const e=`mat3( ${vg.elements.map(n=>n.toFixed(4))} )`;switch(Ct.getTransfer(t)){case eu:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _g(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+E3(t.getShaderSource(e),o)}else return r}function A3(t,e){const n=T3(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const R3={[F1]:"Linear",[B1]:"Reinhard",[k1]:"Cineon",[z1]:"ACESFilmic",[G1]:"AgX",[G0]:"Neutral",[H1]:"Custom"};function C3(t,e){const n=R3[e];return n===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ef=new I;function P3(){Ct.getLuminanceCoefficients(ef);const t=ef.x.toFixed(4),e=ef.y.toFixed(4),n=ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L3(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function D3(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function I3(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function hl(t){return t!==""}function Mg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function s0(t){return t.replace(N3,U3)}function U3(t,e){const n=mt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return s0(n)}const O3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yg(t){return t.replace(O3,F3)}function F3(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const B3={[yf]:"SHADOWMAP_TYPE_PCF",[ul]:"SHADOWMAP_TYPE_VSM"};function k3(t){return B3[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z3={[Ma]:"ENVMAP_MODE_REFRACTION"};function H3(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":z3[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G3={[H0]:"ENVMAP_BLENDING_MULTIPLY",[A_]:"ENVMAP_BLENDING_MIX",[R_]:"ENVMAP_BLENDING_ADD"};function V3(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":G3[t.combine]||"ENVMAP_BLENDING_NONE"}function W3(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=k3(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=H3(n),u=V3(n),h=L3(n),d=D3(r),p=s.createProgram();let x,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(hl).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(hl).join(`
`),m.length>0&&(m+=`
`)):(x=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),m=[Sg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?mt.tonemapping_pars_fragment:"",n.toneMapping!==or?C3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,A3("linearToOutputTexel",n.outputColorSpace),P3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(hl).join(`
`)),a=s0(a),a=Mg(a,n),a=bg(a,n),o=s0(o),o=Mg(o,n),o=bg(o,n),a=yg(a),o=yg(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+x+a,M=g+m+o,b=xg(s,s.VERTEX_SHADER,_),T=xg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,T),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(t.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(T)||"",F=D.trim(),W=L.trim(),B=O.trim();let G=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,b,T);else{const X=_g(s,b,"vertex"),R=_g(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+X+`
`+R)}else F!==""?et("WebGLProgram: Program Info Log:",F):(W===""||B==="")&&(Z=!1);Z&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(T),v=new Cf(s,p),y=I3(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,S3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}let $3=0;class X3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new q3(e),n.set(e,i)),i}}class q3{constructor(e){this.id=$3++,this.code=e,this.usedTimes=0}}function Y3(t){return t===ba||t===Jf||t===Zf}function K3(t,e,n,i,s,r){const a=new tx,o=new X3,c=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,y,P,A,D,L){const O=A.fog,F=D.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||W,B),Z=h[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const R=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,U=R!==void 0?R.length:0;let V=0;F.morphAttributes.position!==void 0&&(V=1),F.morphAttributes.normal!==void 0&&(V=2),F.morphAttributes.color!==void 0&&(V=3);let ne,$,re,ge;if(Z){const Ce=Ts[Z];ne=Ce.vertexShader,$=Ce.fragmentShader}else{ne=v.vertexShader,$=v.fragmentShader;const Ce=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Ce,pt),re=Ce.id,ge=pt.id}const ze=t.getRenderTarget(),le=t.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,Fe=!!v.map,at=!!v.matcap,dt=!!G,ae=dt&&G.isPMREMTexture===!0,pe=!!v.aoMap,he=!!v.lightMap,Ue=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,st=!!v.displacementMap,_e=!!v.emissiveMap,tt=!!v.metalnessMap,ct=!!v.roughnessMap,Nt=v.anisotropy>0,z=v.clearcoat>0,hn=v.diffuseRoughness>0,Mt=v.dispersion>0,Ht=v.retroreflectivity>0,be=v.iridescence>0,sn=v.sheen>0,Ke=v.transmission>0,rt=Nt&&!!v.anisotropyMap,C=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,Y=z&&!!v.clearcoatRoughnessMap,ce=hn&&!!v.diffuseRoughnessMap,se=be&&!!v.iridescenceMap,ye=be&&!!v.iridescenceThicknessMap,we=sn&&!!v.sheenColorMap,te=sn&&!!v.sheenRoughnessMap,ie=!!v.specularMap,Se=!!v.specularColorMap,Be=!!v.specularIntensityMap,N=Ke&&!!v.transmissionMap,ee=Ke&&!!v.thicknessMap,fe=!!v.gradientMap,ve=!!v.alphaMap,Ae=v.alphaTest>0,Re=!!v.alphaHash,je=!!v.extensions;let ue=or;v.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ue=t.toneMapping);const ht=ae?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:$,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:ze===null?t.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:at,envMap:dt,envMapMode:dt&&G.mapping,envMapPMREM:ae,envMapMaxLod:ae?ht.length-1:null,envMapSize:ae?ht[0].width:null,aoMap:pe,lightMap:he,bumpMap:Ue,normalMap:Me,displacementMap:st,emissiveMap:_e,normalMapObjectSpace:Me&&v.normalMapType===L_,normalMapTangentSpace:Me&&v.normalMapType===Qf,packedNormalMap:Me&&v.normalMapType===Qf&&Y3(v.normalMap.format),metalnessMap:tt,roughnessMap:ct,anisotropy:Nt,anisotropyMap:rt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:hn,diffuseRoughnessMap:ce,dispersion:Mt,retroreflection:Ht,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:sn,sheenColorMap:we,sheenRoughnessMap:te,specularMap:ie,specularColorMap:Se,specularIntensityMap:Be,transmission:Ke,transmissionMap:N,thicknessMap:ee,gradientMap:fe,opaque:v.transparent===!1&&v.blending===yl&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ae,alphaHash:Re,combine:v.combine,mapUv:Fe&&d(v.map.channel),aoMapUv:pe&&d(v.aoMap.channel),lightMapUv:he&&d(v.lightMap.channel),bumpMapUv:Ue&&d(v.bumpMap.channel),normalMapUv:Me&&d(v.normalMap.channel),displacementMapUv:st&&d(v.displacementMap.channel),emissiveMapUv:_e&&d(v.emissiveMap.channel),metalnessMapUv:tt&&d(v.metalnessMap.channel),roughnessMapUv:ct&&d(v.roughnessMap.channel),anisotropyMapUv:rt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(v.sheenRoughnessMap.channel),specularMapUv:ie&&d(v.specularMap.channel),specularColorMapUv:Se&&d(v.specularColorMap.channel),specularIntensityMapUv:Be&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:ee&&d(v.thicknessMap.channel),alphaMapUv:ve&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||Nt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Fe||ve),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:V,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&Ct.getTransfer(v.map.colorSpace)===Bt,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(v.emissiveMap.colorSpace)===Bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ai,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)y.push(P),y.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(y,v),g(y,v)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const y=h[v.type];let P;if(y){const A=Ts[y];P=hb.clone(A.uniforms)}else P=v.uniforms;return P}function M(v,y){let P=f.get(y);return P!==void 0?++P.usedTimes:(P=new W3(t,y,v,s),l.push(P),f.set(y,P)),P}function b(v){if(--v.usedTimes===0){const y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:S}}function J3(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,c){t.get(a)[o]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Z3(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function wg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Eg(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let _=t[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},t[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function c(h,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);const M=o(h,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):n.push(M)}function l(h,d,p,x,m,g){const _=o(h,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):n.unshift(_)}function f(h,d){n.length>1&&n.sort(h||Z3),i.length>1&&i.sort(d||wg),s.length>1&&s.sort(d||wg)}function u(){for(let h=e,d=t.length;h<d;h++){const p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function Q3(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new Eg,t.set(i,[a])):s>=r.length?(a=new Eg,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function j3(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new ke};break;case"SpotLight":n={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":n={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return t[e.id]=n,n}}}function eE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let tE=0;function nE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function iE(t){const e=new j3,n=eE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new yt,a=new yt;function o(l){let f=0,u=0,h=0,d=0,p=0,x=0,m=0,g=0,_=0,M=0,b=0,T=0,S=0,v=0,y=0,P=0;l.sort(nE);for(let D=0,L=l.length;D<L;D++){const O=l[D],F=O.color,W=O.intensity,B=O.distance;let G=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ba?G=O.shadow.map.texture:G=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=F.r*W,u+=F.g*W,h+=F.b*W;else if(O.isSunLight){const Z=e.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const X=O.shadow,R=n.get(O);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=R,i.sunShadowMap[p]=G;const U=X.getViewportCount();for(let V=0;V<U;V++)i.sunShadowMatrix[x+V]=X.getMatrix(V),i.sunShadowCascade[x+V]=X._cascadeData[V];x+=U,p++}i.sun[d]=Z,d++}else if(O.isDirectionalLight){const Z=e.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const X=O.shadow,R=n.get(O);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.directionalShadow[m]=R,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=O.shadow.matrix,T++}i.directional[m]=Z,m++}else if(O.isSpotLight){const Z=e.get(O);Z.position.setFromMatrixPosition(O.matrixWorld),Z.color.copy(F).multiplyScalar(W),Z.distance=B,Z.coneCos=Math.cos(O.angle),Z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Z.decay=O.decay,i.spot[_]=Z;const X=O.shadow;if(O.map&&(i.spotLightMap[y]=O.map,y++,X.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[_]=X.matrix,O.castShadow){const R=n.get(O);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=G,v++}_++}else if(O.isRectAreaLight){const Z=e.get(O);Z.color.copy(F).multiplyScalar(W),Z.halfWidth.set(O.width*.5,0,0),Z.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=Z,M++}else if(O.isPointLight){const Z=e.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),Z.distance=O.distance,Z.decay=O.decay,O.castShadow){const X=O.shadow,R=n.get(O);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=O.shadow.matrix,S++}i.point[g]=Z,g++}else if(O.isHemisphereLight){const Z=e.get(O);Z.skyColor.copy(O.color).multiplyScalar(W),Z.groundColor.copy(O.groundColor).multiplyScalar(W),i.hemi[b]=Z,b++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=y,i.version=tE++)}function c(l,f){let u=0,h=0,d=0,p=0,x=0,m=0;const g=f.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){const b=l[_];if(b.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(b.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Tg(t){const e=new iE(t),n=[],i=[],s=[];function r(u){f.camera=u,n.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):n.push(u)}function o(u){i.push(u)}function c(){e.setup(n),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(n,u)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sE(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Tg(t),e.set(s,[o])):r>=a.length?(o=new Tg(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aE=`uniform sampler2D shadow_pass;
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
}`,oE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],lE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ag=new yt,Zo=new I,yd=new I;function cE(t,e,n){let i=new Gl;const s=new de,r=new de,a=new Jt,o=new xb,c=new vb,l={},f=n.maxTextureSize,u={[va]:Vn,[Vn]:va,[Ai]:Ai},h=new Bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:rE,fragmentShader:aE}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new jt;p.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Zt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let g=this.type;this.render=function(S,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===l_&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yf);const P=t.getRenderTarget(),A=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),L=t.state;L.setBlending(fo),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const O=g!==this.type;O&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=S.length;F<W;F++){const B=S[F],G=B.shadow;if(G===void 0){et("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));const X=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ul){if(B.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ss(s.x,s.y,{format:ba,type:os,minFilter:ai,magFilter:ai,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new ya(s.x,s.y,gi),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=ur,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln}else B.isPointLight?(G.map=new hp(s.x),G.map.depthTexture=new lx(s.x,Fs)):(G.map=new ss(s.x,s.y),G.map.depthTexture=new ya(s.x,s.y,Fs)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=ur,this.type===yf?(G.map.depthTexture.compareFunction=X?K1:Y1,G.map.depthTexture.minFilter=ai,G.map.depthTexture.magFilter=ai):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ln,G.map.depthTexture.magFilter=ln);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const R=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,y);const U=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let V=0;V<R;V++){const ne=G.getCamera(V);if(B.isPointLight){const $=G.camera,re=G.matrix,ge=B.distance||$.far;ge!==$.far&&($.far=ge,$.updateProjectionMatrix()),Zo.setFromMatrixPosition(B.matrixWorld),$.position.copy(Zo),yd.copy($.position),yd.add(oE[V]),$.up.copy(lE[V]),$.lookAt(yd),$.updateMatrixWorld(),re.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Ag.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ag,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,V),t.clear();else{V===0&&(t.setRenderTarget(G.map),t.clear());const $=G.getViewport(V);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}i=G.getFrustum(V),b(v,y,ne,B,U,this.type)}G.isPointLightShadow!==!0&&this.type===ul&&_(G,y),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(P,A,D)};function _(S,v){const y=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ss(s.x,s.y,{format:ba,type:os}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(v,null,y,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(v,null,y,d,x,null)}function M(S,v,y,P){let A=null;const D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?c:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=A.uuid,O=v.uuid;let F=l[L];F===void 0&&(F={},l[L]=F);let W=F[O];W===void 0&&(W=A.clone(),F[O]=W,v.addEventListener("dispose",T)),A=W}if(A.visible=v.visible,A.wireframe=v.wireframe,P===ul?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const L=t.properties.get(A);L.light=y}return A}function b(S,v,y,P,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===ul)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const F=e.update(S),W=S.material;if(Array.isArray(W)){const B=F.groups;for(let G=0,Z=B.length;G<Z;G++){const X=B[G],R=W[X.materialIndex];if(R&&R.visible){const U=M(S,R,P,D);S.onBeforeShadow(t,S,v,y,F,U,X),t.renderBufferDirect(y,null,F,U,S,X),S.onAfterShadow(t,S,v,y,F,U,X)}}}else if(W.visible){const B=M(S,W,P,D);S.onBeforeShadow(t,S,v,y,F,B,null),t.renderBufferDirect(y,null,F,B,S,null),S.onAfterShadow(t,S,v,y,F,B,null)}}const O=S.children;for(let F=0,W=O.length;F<W;F++)b(O[F],v,y,P,A,D)}function T(S){S.target.removeEventListener("dispose",T);for(const y in l){const P=l[y],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function fE(t,e){function n(){let N=!1;const ee=new Jt;let fe=null;const ve=new Jt(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!N&&(t.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Re,je,ue,ht){ht===!0&&(Ae*=ue,Re*=ue,je*=ue),ee.set(Ae,Re,je,ue),ve.equals(ee)===!1&&(t.clearColor(Ae,Re,je,ue),ve.copy(ee))},reset:function(){N=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,fe=null,ve=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){const je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;const ue=Ae;Ae=null,this.setClear(ue)}},getReversed:function(){return ee},setTest:function(Re){Re?le(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!N&&(t.depthMask(Re),fe=Re)},setFunc:function(Re){if(ee&&(Re=G_[Re]),ve!==Re){switch(Re){case ph:t.depthFunc(t.NEVER);break;case mh:t.depthFunc(t.ALWAYS);break;case gh:t.depthFunc(t.LESS);break;case Bl:t.depthFunc(t.LEQUAL);break;case xh:t.depthFunc(t.EQUAL);break;case vh:t.depthFunc(t.GEQUAL);break;case _h:t.depthFunc(t.GREATER);break;case Mh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ve=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),t.clearDepth(Re))},reset:function(){N=!1,fe=null,ve=null,Ae=null,ee=!1}}}function s(){let N=!1,ee=null,fe=null,ve=null,Ae=null,Re=null,je=null,ue=null,ht=null;return{setTest:function(We){N||(We?le(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(We){ee!==We&&!N&&(t.stencilMask(We),ee=We)},setFunc:function(We,Ce,pt){(fe!==We||ve!==Ce||Ae!==pt)&&(t.stencilFunc(We,Ce,pt),fe=We,ve=Ce,Ae=pt)},setOp:function(We,Ce,pt){(Re!==We||je!==Ce||ue!==pt)&&(t.stencilOp(We,Ce,pt),Re=We,je=Ce,ue=pt)},setLocked:function(We){N=We},setClear:function(We){ht!==We&&(t.clearStencil(We),ht=We)},reset:function(){N=!1,ee=null,fe=null,ve=null,Ae=null,Re=null,je=null,ue=null,ht=null}}}const r=new n,a=new i,o=new s;let c={};const l=new WeakMap;let f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,T=null,S=null,v=null,y=new ke(0,0,0),P=0,A=!1,D=null,L=null,O=null,F=null,W=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const X=t.getParameter(t.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Z>=2);let R=null,U={};const V=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),$=new Jt().fromArray(V),re=new Jt().fromArray(ne);function ge(N,ee,fe,ve){const Ae=new Uint8Array(4),Re=t.createTexture();t.bindTexture(N,Re),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let je=0;je<fe;je++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,ve,0,t.RGBA,t.UNSIGNED_BYTE,Ae):t.texImage2D(ee+je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ae);return Re}const ze={};ze[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),ze[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ze[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(t.DEPTH_TEST),a.setFunc(Bl),Me(!1),st(pm),le(t.CULL_FACE),he(fo);function le(N){f[N]!==!0&&(t.enable(N),f[N]=!0)}function Ne(N){f[N]!==!1&&(t.disable(N),f[N]=!1)}function Ye(N,ee){return N===t.FRAMEBUFFER?h[t.DRAW_FRAMEBUFFER]===ee&&h[t.READ_FRAMEBUFFER]===ee?!1:(t.bindFramebuffer(t.FRAMEBUFFER,ee),h[t.DRAW_FRAMEBUFFER]=ee,h[t.READ_FRAMEBUFFER]=ee,!0):h[N]===ee?!1:(t.bindFramebuffer(N,ee),h[N]=ee,!0)}function Fe(N){return N===t.FRAMEBUFFER&&(N=t.DRAW_FRAMEBUFFER),h[N]||null}function at(N,ee){let fe=p,ve=!1;if(N){fe=d.get(ee),fe===void 0&&(fe=[],d.set(ee,fe));const Ae=N.textures;if(fe.length!==Ae.length||fe[0]!==t.COLOR_ATTACHMENT0){for(let Re=0,je=Ae.length;Re<je;Re++)fe[Re]=t.COLOR_ATTACHMENT0+Re;fe.length=Ae.length,ve=!0}}else fe[0]!==t.BACK&&(fe[0]=t.BACK,ve=!0);ve&&t.drawBuffers(fe)}function dt(N){return x!==N?(t.useProgram(N),x=N,!0):!1}const ae={[no]:t.FUNC_ADD,[f_]:t.FUNC_SUBTRACT,[u_]:t.FUNC_REVERSE_SUBTRACT};ae[d_]=t.MIN,ae[h_]=t.MAX;const pe={[p_]:t.ZERO,[m_]:t.ONE,[g_]:t.SRC_COLOR,[U1]:t.SRC_ALPHA,[y_]:t.SRC_ALPHA_SATURATE,[M_]:t.DST_COLOR,[v_]:t.DST_ALPHA,[x_]:t.ONE_MINUS_SRC_COLOR,[O1]:t.ONE_MINUS_SRC_ALPHA,[b_]:t.ONE_MINUS_DST_COLOR,[__]:t.ONE_MINUS_DST_ALPHA,[S_]:t.CONSTANT_COLOR,[w_]:t.ONE_MINUS_CONSTANT_COLOR,[E_]:t.CONSTANT_ALPHA,[T_]:t.ONE_MINUS_CONSTANT_ALPHA};function he(N,ee,fe,ve,Ae,Re,je,ue,ht,We){if(N===fo){m===!0&&(Ne(t.BLEND),m=!1);return}if(m===!1&&(le(t.BLEND),m=!0),N!==c_){if(N!==g||We!==A){if((_!==no||T!==no)&&(t.blendEquation(t.FUNC_ADD),_=no,T=no),We)switch(N){case yl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _a:t.blendFunc(t.ONE,t.ONE);break;case mm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ut("WebGLState: Invalid blending: ",N);break}else switch(N){case yl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _a:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mm:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gm:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",N);break}M=null,b=null,S=null,v=null,y.set(0,0,0),P=0,g=N,A=We}return}Ae=Ae||ee,Re=Re||fe,je=je||ve,(ee!==_||Ae!==T)&&(t.blendEquationSeparate(ae[ee],ae[Ae]),_=ee,T=Ae),(fe!==M||ve!==b||Re!==S||je!==v)&&(t.blendFuncSeparate(pe[fe],pe[ve],pe[Re],pe[je]),M=fe,b=ve,S=Re,v=je),(ue.equals(y)===!1||ht!==P)&&(t.blendColor(ue.r,ue.g,ue.b,ht),y.copy(ue),P=ht),g=N,A=!1}function Ue(N,ee){N.side===Ai?Ne(t.CULL_FACE):le(t.CULL_FACE);let fe=N.side===Vn;ee&&(fe=!fe),Me(fe),N.blending===yl&&N.transparent===!1?he(fo):he(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){D!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),D=N)}function st(N){N!==a_?(le(t.CULL_FACE),N!==L&&(N===pm?t.cullFace(t.BACK):N===o_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),L=N}function _e(N){N!==O&&(G&&t.lineWidth(N),O=N)}function tt(N,ee,fe){N?(le(t.POLYGON_OFFSET_FILL),(F!==ee||W!==fe)&&(F=ee,W=fe,a.getReversed()&&(ee=-ee,fe=-fe),t.polygonOffset(ee,fe))):Ne(t.POLYGON_OFFSET_FILL)}function ct(N){N?le(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function Nt(N){N===void 0&&(N=t.TEXTURE0+B-1),R!==N&&(t.activeTexture(N),R=N)}function z(N,ee,fe){fe===void 0&&(R===null?fe=t.TEXTURE0+B-1:fe=R);let ve=U[fe];ve===void 0&&(ve={type:void 0,texture:void 0},U[fe]=ve),(ve.type!==N||ve.texture!==ee)&&(R!==fe&&(t.activeTexture(fe),R=fe),t.bindTexture(N,ee||ze[N]),ve.type=N,ve.texture=ee)}function hn(){const N=U[R];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Ht(){try{t.compressedTexImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function be(){try{t.texSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function sn(){try{t.texSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Ke(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function rt(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function C(){try{t.texStorage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function w(){try{t.texStorage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function Y(){try{t.texImage2D(...arguments)}catch(N){Ut("WebGLState:",N)}}function ce(){try{t.texImage3D(...arguments)}catch(N){Ut("WebGLState:",N)}}function se(N){return u[N]!==void 0?u[N]:t.getParameter(N)}function ye(N,ee){u[N]!==ee&&(t.pixelStorei(N,ee),u[N]=ee)}function we(N){$.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function te(N){re.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function ie(N,ee){let fe=l.get(ee);fe===void 0&&(fe=new WeakMap,l.set(ee,fe));let ve=fe.get(N);ve===void 0&&(ve=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,ve,ve),fe.set(N,ve))}function Se(N,ee,fe){const Ae=l.get(ee).get(N);c[Ae]!==fe&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ae,fe),c[Ae]=fe)}function Be(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},u={},R=null,U={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,T=null,S=null,v=null,y=new ke(0,0,0),P=0,A=!1,D=null,L=null,O=null,F=null,W=null,$.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ne,bindFramebuffer:Ye,getBoundFramebuffer:Fe,drawBuffers:at,useProgram:dt,setBlending:he,setMaterial:Ue,setFlipSided:Me,setCullFace:st,setLineWidth:_e,setPolygonOffset:tt,setScissorTest:ct,activeTexture:Nt,bindTexture:z,unbindTexture:hn,compressedTexImage2D:Mt,compressedTexImage3D:Ht,texImage2D:Y,texImage3D:ce,pixelStorei:ye,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:Se,texStorage2D:C,texStorage3D:w,texSubImage2D:be,texSubImage3D:sn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:rt,scissor:we,viewport:te,reset:Be}}function uE(t,e,n,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,f=new WeakMap,u=new Set;let h;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):tu("canvas")}function _(C,w,Y){let ce=1;const se=rt(C);if((se.width>Y||se.height>Y)&&(ce=Y/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ye=Math.floor(ce*se.width),we=Math.floor(ce*se.height);h===void 0&&(h=g(ye,we));const te=w?g(ye,we):h;return te.width=ye,te.height=we,te.getContext("2d").drawImage(C,0,0,ye,we),et("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+we+")."),te}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function M(C){return C.type===gi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){t.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(C,w,Y,ce,se,ye=!1){if(C!==null){if(t[C]!==void 0)return t[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;ce&&(we=e.get("EXT_texture_norm16"),we||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===t.RED&&(Y===t.FLOAT&&(te=t.R32F),Y===t.HALF_FLOAT&&(te=t.R16F),Y===t.UNSIGNED_BYTE&&(te=t.R8),Y===t.UNSIGNED_SHORT&&we&&(te=we.R16_EXT),Y===t.SHORT&&we&&(te=we.R16_SNORM_EXT)),w===t.RED_INTEGER&&(Y===t.UNSIGNED_BYTE&&(te=t.R8UI),Y===t.UNSIGNED_SHORT&&(te=t.R16UI),Y===t.UNSIGNED_INT&&(te=t.R32UI),Y===t.BYTE&&(te=t.R8I),Y===t.SHORT&&(te=t.R16I),Y===t.INT&&(te=t.R32I)),w===t.RG&&(Y===t.FLOAT&&(te=t.RG32F),Y===t.HALF_FLOAT&&(te=t.RG16F),Y===t.UNSIGNED_BYTE&&(te=t.RG8),Y===t.UNSIGNED_SHORT&&we&&(te=we.RG16_EXT),Y===t.SHORT&&we&&(te=we.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(Y===t.UNSIGNED_BYTE&&(te=t.RG8UI),Y===t.UNSIGNED_SHORT&&(te=t.RG16UI),Y===t.UNSIGNED_INT&&(te=t.RG32UI),Y===t.BYTE&&(te=t.RG8I),Y===t.SHORT&&(te=t.RG16I),Y===t.INT&&(te=t.RG32I)),w===t.RGB_INTEGER&&(Y===t.UNSIGNED_BYTE&&(te=t.RGB8UI),Y===t.UNSIGNED_SHORT&&(te=t.RGB16UI),Y===t.UNSIGNED_INT&&(te=t.RGB32UI),Y===t.BYTE&&(te=t.RGB8I),Y===t.SHORT&&(te=t.RGB16I),Y===t.INT&&(te=t.RGB32I)),w===t.RGBA_INTEGER&&(Y===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),Y===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),Y===t.UNSIGNED_INT&&(te=t.RGBA32UI),Y===t.BYTE&&(te=t.RGBA8I),Y===t.SHORT&&(te=t.RGBA16I),Y===t.INT&&(te=t.RGBA32I)),w===t.RGB&&(Y===t.UNSIGNED_SHORT&&we&&(te=we.RGB16_EXT),Y===t.SHORT&&we&&(te=we.RGB16_SNORM_EXT),Y===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),Y===t.UNSIGNED_INT_10F_11F_11F_REV&&(te=t.R11F_G11F_B10F)),w===t.RGBA){const ie=ye?eu:Ct.getTransfer(se);Y===t.FLOAT&&(te=t.RGBA32F),Y===t.HALF_FLOAT&&(te=t.RGBA16F),Y===t.UNSIGNED_BYTE&&(te=ie===Bt?t.SRGB8_ALPHA8:t.RGBA8),Y===t.UNSIGNED_SHORT&&we&&(te=we.RGBA16_EXT),Y===t.SHORT&&we&&(te=we.RGBA16_SNORM_EXT),Y===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),Y===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(C,w){let Y;return C?w===null||w===Fs||w===So?Y=t.DEPTH24_STENCIL8:w===gi?Y=t.DEPTH32F_STENCIL8:w===zl&&(Y=t.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fs||w===So?Y=t.DEPTH_COMPONENT24:w===gi?Y=t.DEPTH_COMPONENT32F:w===zl&&(Y=t.DEPTH_COMPONENT16),Y}function y(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==ai?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){const w=new WeakRef(C);i.get(C).__ref=w,p.add(w),x.register(C,w,w)}function A(C){const w=i.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function D(C){O(C.target)}function L(C){F(C.target)}function O(C){C.removeEventListener("dispose",D),A(C),B(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",L),A(C),Z(C)}function W(){for(const C of p){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):O(w))}p.clear(),u.clear()}function B(C){const w=i.get(C);if(w.__webglInit===void 0)return;const Y=C.source,ce=d.get(Y);if(ce){const se=ce[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(C),Object.keys(ce).length===0&&d.delete(Y)}i.remove(C)}function G(C){const w=i.get(C);t.deleteTexture(w.__webglTexture);const Y=C.source,ce=d.get(Y);delete ce[w.__cacheKey],a.memory.textures--}function Z(C){const w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Y=C.depthTexture;if(Y&&Y.renderTarget===C&&O(Y),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ye=0;ye<w.__webglFramebuffer[se].length;ye++)t.deleteFramebuffer(w.__webglFramebuffer[se][ye]);else t.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)t.deleteFramebuffer(w.__webglFramebuffer[se]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ce=C.textures;for(let se=0,ye=ce.length;se<ye;se++){const we=i.get(ce[se]);we.__webglTexture&&(t.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(ce[se])}i.remove(C)}let X=0;function R(){X=0}function U(){return X}function V(C){X=C}function ne(){const C=X;return C>=s.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function $(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function re(C,w){const Y=i.get(C);if(C.isVideoTexture&&sn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const ce=C.image;if(ce===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{he(Y,C,w);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Y.__webglTexture,t.TEXTURE0+w)}function ge(C,w){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){he(Y,C,w);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Y.__webglTexture,t.TEXTURE0+w)}function ze(C,w){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){he(Y,C,w);return}n.bindTexture(t.TEXTURE_3D,Y.__webglTexture,t.TEXTURE0+w)}function le(C,w){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){Ue(Y,C,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture,t.TEXTURE0+w)}const Ne={[kl]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[bh]:t.MIRRORED_REPEAT},Ye={[ln]:t.NEAREST,[Xu]:t.NEAREST_MIPMAP_NEAREST,[xm]:t.NEAREST_MIPMAP_LINEAR,[ai]:t.LINEAR,[C_]:t.LINEAR_MIPMAP_NEAREST,[yo]:t.LINEAR_MIPMAP_LINEAR},Fe={[I_]:t.NEVER,[J1]:t.ALWAYS,[N_]:t.LESS,[Y1]:t.LEQUAL,[U_]:t.EQUAL,[K1]:t.GEQUAL,[O_]:t.GREATER,[F_]:t.NOTEQUAL};function at(C,w){let Y=w.magFilter,ce=w.minFilter;if(w.type===gi&&w.format!==ur&&w.format!==Zs&&e.has("OES_texture_float_linear")===!1&&((Y!==ln||ce!==ln&&ce!==Xu)&&tr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=ln,ce=ce!==ln&&ce!==ai&&w.mipmaps.length>0?Xu:ln),t.texParameteri(C,t.TEXTURE_WRAP_S,Ne[w.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Ne[w.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Ne[w.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,Ye[Y]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Ye[ce]),w.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==xm&&w.minFilter!==yo||w.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function dt(C,w){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",D),P(w));const ce=w.source;let se=d.get(ce);se===void 0&&(se={},d.set(ce,se));const ye=$(w);if(ye!==C.__cacheKey){se[ye]===void 0&&(se[ye]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),se[ye].usedTimes++;const we=se[C.__cacheKey];we!==void 0&&(se[C.__cacheKey].usedTimes--,we.usedTimes===0&&G(w)),C.__cacheKey=ye,C.__webglTexture=se[ye].texture}return Y}function ae(C,w,Y){return Math.floor(Math.floor(C/Y)/w)}function pe(C,w,Y,ce){const ye=C.updateRanges;if(ye.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,Y,ce,w.data);else{ye.sort((Be,N)=>Be.start-N.start);let we=0;for(let Be=1;Be<ye.length;Be++){const N=ye[we],ee=ye[Be],fe=N.start+N.count,ve=ae(ee.start,w.width,4),Ae=ae(N.start,w.width,4);ee.start<=fe+1&&ve===Ae&&ae(ee.start+ee.count-1,w.width,4)===ve?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++we,ye[we]=ee)}ye.length=we+1;const te=n.getParameter(t.UNPACK_ROW_LENGTH),ie=n.getParameter(t.UNPACK_SKIP_PIXELS),Se=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let Be=0,N=ye.length;Be<N;Be++){const ee=ye[Be],fe=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ae=fe%w.width,Re=Math.floor(fe/w.width),je=ve,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,Re),n.texSubImage2D(t.TEXTURE_2D,0,Ae,Re,je,ue,Y,ce,w.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,te),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function he(C,w,Y){let ce=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=t.TEXTURE_3D);const se=dt(C,w),ye=w.source;n.bindTexture(ce,C.__webglTexture,t.TEXTURE0+Y);const we=i.get(ye);if(ye.version!==we.__version||se===!0){if(n.activeTexture(t.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ue=Ct.getPrimaries(Ct.workingColorSpace),ht=w.colorSpace===wr?null:Ct.getPrimaries(w.colorSpace),We=w.colorSpace===wr||ue===ht?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=_(w.image,!1,s.maxTextureSize);ie=Ke(w,ie);const Se=r.convert(w.format,w.colorSpace),Be=r.convert(w.type);let N=S(w.internalFormat,Se,Be,w.normalized,w.colorSpace,w.isVideoTexture);at(ce,w);let ee;const fe=w.mipmaps,ve=w.isVideoTexture!==!0,Ae=we.__version===void 0||se===!0,Re=ye.dataReady,je=y(w,ie);if(w.isDepthTexture)N=v(w.format===Zs,w.type),Ae&&(ve?n.texStorage2D(t.TEXTURE_2D,1,N,ie.width,ie.height):n.texImage2D(t.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,Be,null));else if(w.isDataTexture)if(fe.length>0){ve&&Ae&&n.texStorage2D(t.TEXTURE_2D,je,N,fe[0].width,fe[0].height);for(let ue=0,ht=fe.length;ue<ht;ue++)ee=fe[ue],ve?Re&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ee.width,ee.height,Se,Be,ee.data):n.texImage2D(t.TEXTURE_2D,ue,N,ee.width,ee.height,0,Se,Be,ee.data);w.generateMipmaps=!1}else ve?(Ae&&n.texStorage2D(t.TEXTURE_2D,je,N,ie.width,ie.height),Re&&pe(w,ie,Se,Be)):n.texImage2D(t.TEXTURE_2D,0,N,ie.width,ie.height,0,Se,Be,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Ae&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,N,fe[0].width,fe[0].height,ie.depth);for(let ue=0,ht=fe.length;ue<ht;ue++)if(ee=fe[ue],w.format!==Ds)if(Se!==null)if(ve){if(Re)if(w.layerUpdates.size>0){const We=ag(ee.width,ee.height,w.format,w.type);for(const Ce of w.layerUpdates){const pt=ee.data.subarray(Ce*We/ee.data.BYTES_PER_ELEMENT,(Ce+1)*We/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,Ce,ee.width,ee.height,1,Se,pt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,Se,ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,N,ee.width,ee.height,ie.depth,0,ee.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,Se,Be,ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,N,ee.width,ee.height,ie.depth,0,Se,Be,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Ae&&n.texStorage2D(t.TEXTURE_2D,je,N,fe[0].width,fe[0].height);for(let ue=0,ht=fe.length;ue<ht;ue++)ee=fe[ue],w.format!==Ds?Se!==null?ve?Re&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,ee.width,ee.height,Se,ee.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,N,ee.width,ee.height,0,ee.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ee.width,ee.height,Se,Be,ee.data):n.texImage2D(t.TEXTURE_2D,ue,N,ee.width,ee.height,0,Se,Be,ee.data)}else if(w.isDataArrayTexture)if(ve){if(Ae&&n.texStorage3D(t.TEXTURE_2D_ARRAY,je,N,ie.width,ie.height,ie.depth),Re)if(w.layerUpdates.size>0){const ue=ag(ie.width,ie.height,w.format,w.type);for(const ht of w.layerUpdates){const We=ie.data.subarray(ht*ue/ie.data.BYTES_PER_ELEMENT,(ht+1)*ue/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ht,ie.width,ie.height,1,Se,Be,We)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,Be,ie.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,ie.width,ie.height,ie.depth,0,Se,Be,ie.data);else if(w.isData3DTexture)ve?(Ae&&n.texStorage3D(t.TEXTURE_3D,je,N,ie.width,ie.height,ie.depth),Re&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,Be,ie.data)):n.texImage3D(t.TEXTURE_3D,0,N,ie.width,ie.height,ie.depth,0,Se,Be,ie.data);else if(w.isFramebufferTexture){if(Ae)if(ve)n.texStorage2D(t.TEXTURE_2D,je,N,ie.width,ie.height);else{let ue=ie.width,ht=ie.height;for(let We=0;We<je;We++)n.texImage2D(t.TEXTURE_2D,We,N,ue,ht,0,Se,Be,null),ue>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const ue=t.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ue){ue.appendChild(ie),u.add(w),ue.onpaint=pt=>{const pn=pt.changedElements;for(const Bi of u)pn.includes(Bi.image)&&(Bi.needsUpdate=!0)},ue.requestPaint();return}let ht;try{ht=ue.getElementImageDefaultSize(ie)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ue.requestPaint();return}const We=Math.ceil(ht.width),Ce=Math.ceil(ht.height);if(We===0||Ce===0)return;(Ae||C.__width!==We||C.__height!==Ce)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,We,Ce,0,t.RGBA,t.UNSIGNED_BYTE,null),C.__width=We,C.__height=Ce),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ie,{width:We,height:Ce}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Ae){const ue=rt(fe[0]);n.texStorage2D(t.TEXTURE_2D,je,N,ue.width,ue.height)}for(let ue=0,ht=fe.length;ue<ht;ue++)ee=fe[ue],ve?Re&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Se,Be,ee):n.texImage2D(t.TEXTURE_2D,ue,N,Se,Be,ee);w.generateMipmaps=!1}else if(ve){if(Ae){const ue=rt(ie);n.texStorage2D(t.TEXTURE_2D,je,N,ue.width,ue.height)}Re&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,Be,ie)}else n.texImage2D(t.TEXTURE_2D,0,N,Se,Be,ie);M(w)&&w.mipmapsAutoUpdate===!0&&b(ce),we.__version=ye.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ue(C,w,Y){if(w.image.length!==6)return;const ce=dt(C,w),se=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+Y);const ye=i.get(se);if(se.version!==ye.__version||ce===!0){n.activeTexture(t.TEXTURE0+Y);const we=Ct.getPrimaries(Ct.workingColorSpace),te=w.colorSpace===wr?null:Ct.getPrimaries(w.colorSpace),ie=w.colorSpace===wr||we===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const Se=w.isCompressedTexture||w.image[0].isCompressedTexture,Be=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Ce=0;Ce<6;Ce++)!Se&&!Be?N[Ce]=_(w.image[Ce],!0,s.maxCubemapSize):N[Ce]=Be?w.image[Ce].image:w.image[Ce],N[Ce]=Ke(w,N[Ce]);const ee=N[0],fe=r.convert(w.format,w.colorSpace),ve=r.convert(w.type);let Ae=S(w.internalFormat,fe,ve,w.normalized,w.colorSpace);const Re=w.isVideoTexture!==!0,je=ye.__version===void 0||ce===!0,ue=se.dataReady;let ht=y(w,ee);at(t.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ae=v(w.format===Zs,w.type),je)if(Re)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ee.width,ee.height,0,fe,ve,null)}else if(Se){Re&&je&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ht,Ae,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){We=N[Ce].mipmaps;for(let pt=0;pt<We.length;pt++){const pn=We[pt];w.format!==Ds?fe!==null?Re?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,pn.width,pn.height,fe,pn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,Ae,pn.width,pn.height,0,pn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,0,0,pn.width,pn.height,fe,ve,pn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt,Ae,pn.width,pn.height,0,fe,ve,pn.data)}}}else{if(We=w.mipmaps,Re&&je){We.length>0&&ht++;const Ce=rt(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ht,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Be){Re?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,N[Ce].width,N[Ce].height,fe,ve,N[Ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,N[Ce].width,N[Ce].height,0,fe,ve,N[Ce].data);for(let pt=0;pt<We.length;pt++){const Bi=We[pt].image[Ce].image;Re?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,Bi.width,Bi.height,fe,ve,Bi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,Ae,Bi.width,Bi.height,0,fe,ve,Bi.data)}}else{Re?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,ve,N[Ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,fe,ve,N[Ce]);for(let pt=0;pt<We.length;pt++){const pn=We[pt];Re?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,0,0,fe,ve,pn.image[Ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,pt+1,Ae,fe,ve,pn.image[Ce])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),ye.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Me(C,w,Y,ce,se,ye){const we=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),ie=S(Y.internalFormat,we,te,Y.normalized,Y.colorSpace),Se=i.get(w),Be=i.get(Y);if(Be.__renderTarget=w,!Se.__hasExternalTextures){const N=Math.max(1,w.width>>ye),ee=Math.max(1,w.height>>ye);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,ye,ie,N,ee,w.depth,0,we,te,null):n.texImage2D(se,ye,ie,N,ee,0,we,te,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),be(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,se,Be.__webglTexture,0,Ht(w)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,se,Be.__webglTexture,ye),n.bindFramebuffer(t.FRAMEBUFFER,null)}function st(C,w,Y){if(t.bindRenderbuffer(t.RENDERBUFFER,C),w.depthBuffer){const ce=w.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,ye=v(w.stencilBuffer,se),we=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;be(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ht(w),ye,w.width,w.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ht(w),ye,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ye,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,C)}else{const ce=w.textures;for(let se=0;se<ce.length;se++){const ye=ce[se],we=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),ie=S(ye.internalFormat,we,te,ye.normalized,ye.colorSpace);be(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ht(w),ie,w.width,w.height):Y?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ht(w),ie,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ie,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function _e(C,w,Y){const ce=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(w.depthTexture);se.__renderTarget=w;const ye=ce?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),ce?le(w.depthTexture,0):re(w.depthTexture,0);const we=se.__webglTexture,te=Ht(w),ie=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+Y:t.TEXTURE_2D,Se=w.depthTexture.format===Zs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===ur)be(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,ie,we,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,Se,ie,we,0);else if(w.depthTexture.format===Zs)be(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,ie,we,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,Se,ie,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(C){const w=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const ce=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=ce}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)_e(w.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?_e(w.__webglFramebuffer[0],C,0):_e(w.__webglFramebuffer,C,0);else if(Y){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=t.createRenderbuffer(),st(w.__webglDepthbuffer[ce],C,!1);else{const se=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,ye),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),st(w.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ye),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,ye)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ct(C,w,Y){const ce=i.get(C);w!==void 0&&Me(ce.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Y!==void 0&&tt(C)}function Nt(C){const w=C.texture,Y=i.get(C),ce=i.get(w);C.addEventListener("dispose",L),P(C);const se=C.textures,ye=C.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=w.version,a.memory.textures++),ye){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[te][ie]=t.createFramebuffer()}else Y.__webglFramebuffer[te]=t.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)Y.__webglFramebuffer[te]=t.createFramebuffer()}else Y.__webglFramebuffer=t.createFramebuffer();if(we)for(let te=0,ie=se.length;te<ie;te++){const Se=i.get(se[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){Y.__webglMultisampledFramebuffer=t.createFramebuffer(),Y.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){const ie=se[te];Y.__webglColorRenderbuffer[te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);const Se=r.convert(ie.format,ie.colorSpace),Be=r.convert(ie.type),N=S(ie.internalFormat,Se,Be,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),ee=Ht(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,N,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=t.createRenderbuffer(),st(Y.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ye){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),at(t.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Me(Y.__webglFramebuffer[te][ie],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Me(Y.__webglFramebuffer[te],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(w)?b(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(we){for(let te=0,ie=se.length;te<ie;te++){const Se=se[te],Be=i.get(Se);let N=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(N,Be.__webglTexture),at(N,Se),Me(Y.__webglFramebuffer,C,Se,t.COLOR_ATTACHMENT0+te,N,0),M(Se)&&b(N)}n.unbindTexture()}else{let te=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,ce.__webglTexture),at(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Me(Y.__webglFramebuffer[ie],C,w,t.COLOR_ATTACHMENT0,te,ie);else Me(Y.__webglFramebuffer,C,w,t.COLOR_ATTACHMENT0,te,0);M(w)?b(te):w.mipmaps.length>0&&t.texParameteri(te,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&tt(C)}function z(C){const w=C.textures;for(let Y=0,ce=w.length;Y<ce;Y++){const se=w[Y];if(M(se)&&se.mipmapsAutoUpdate===!0){const ye=T(C),we=i.get(se).__webglTexture;n.bindTexture(ye,we),b(ye),n.unbindTexture()}}}const hn=[];function Mt(C){if(C.samples>0){if(be(C)===!1){const w=C.textures,Y=C.width,ce=C.height;let se=t.COLOR_BUFFER_BIT;const ye=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(C),te=w.length>1;if(te)for(let Se=0;Se<w.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Be=i.get(w[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Be,0)}t.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,se,t.NEAREST),c===!0&&(hn.length=0,hn.push(t.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&hn.push(ye),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,hn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<w.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);const Be=i.get(w[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,Be,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const w=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function be(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function sn(C){const w=a.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function Ke(C,w){const Y=C.colorSpace,ce=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==jf&&Y!==wr&&(Ct.getTransfer(Y)===Bt?(ce!==Ds||se!==mi)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",Y)),w}function rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=R,this.getTextureUnits=U,this.setTextureUnits=V,this.setTexture2D=re,this.setTexture2DArray=ge,this.setTexture3D=ze,this.setTextureCube=le,this.rebindTextures=ct,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=be,this.dispose=W}function dE(t,e){function n(i,s=wr){let r;const a=Ct.getTransfer(s);if(i===mi)return t.UNSIGNED_BYTE;if(i===W0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===$0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===X1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===W1)return t.BYTE;if(i===$1)return t.SHORT;if(i===zl)return t.UNSIGNED_SHORT;if(i===V0)return t.INT;if(i===Fs)return t.UNSIGNED_INT;if(i===gi)return t.FLOAT;if(i===os)return t.HALF_FLOAT;if(i===q1)return t.ALPHA;if(i===q0)return t.RGB;if(i===Ds)return t.RGBA;if(i===ur)return t.DEPTH_COMPONENT;if(i===Zs)return t.DEPTH_STENCIL;if(i===Y0)return t.RED;if(i===K0)return t.RED_INTEGER;if(i===ba)return t.RG;if(i===J0)return t.RG_INTEGER;if(i===Z0)return t.RGBA_INTEGER;if(i===Ef||i===Tf||i===Af||i===Rf)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ef)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tf)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Af)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rf)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ef)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tf)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Af)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rf)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yh||i===Sh||i===wh||i===Eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Jf||i===Lh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ch)return r.COMPRESSED_R11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jf)return r.COMPRESSED_RG11_EAC;if(i===Lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dh||i===Ih||i===Nh||i===Uh||i===Oh||i===Fh||i===Bh||i===kh||i===zh||i===Hh||i===Gh||i===Vh||i===Wh||i===$h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wh)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$h)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===qh||i===Yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xh)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Jh||i===Zf||i===Zh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const hE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`;class mE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new cx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Bs({vertexShader:hE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Zt(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gE extends Ca{constructor(e,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new mE,g={},_=n.getContextAttributes();let M=null,b=null;const T=[],S=[],v=new de;let y=null,P=null;const A=new Qn;A.viewport=new Jt;const D=new Qn;D.viewport=new Jt;const L=[A,D],O=new wb;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=T[$];return re===void 0&&(re=new td,T[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=T[$];return re===void 0&&(re=new td,T[$]=re),re.getGripSpace()},this.getHand=function($){let re=T[$];return re===void 0&&(re=new td,T[$]=re),re.getHandSpace()};function B($){const re=S.indexOf($.inputSource);if(re===-1)return;const ge=T[re];ge!==void 0&&(ge.update($.inputSource,$.frame,l||a),ge.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<T.length;$++){const re=S[$];re!==null&&(S[$]=null,T[$].disconnect(re))}F=null,W=null,m.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(M),d=null,h=null,u=null,s=null,b=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ze=null,le=null;_.depth&&(le=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=_.stencil?Zs:ur,ze=_.stencil?So:Fs);const Ne={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new ss(h.textureWidth,h.textureHeight,{format:Ds,type:mi,depthTexture:new ya(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ss(d.framebufferWidth,d.framebufferHeight,{format:Ds,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let re=0;re<$.removed.length;re++){const ge=$.removed[re],ze=S.indexOf(ge);ze>=0&&(S[ze]=null,T[ze].disconnect(ge))}for(let re=0;re<$.added.length;re++){const ge=$.added[re];let ze=S.indexOf(ge);if(ze===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=S.length){S.push(ge),ze=Ne;break}else if(S[Ne]===null){S[Ne]=ge,ze=Ne;break}if(ze===-1)break}const le=T[ze];le&&le.connect(ge)}}function X($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,ge=$.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),O.near=D.near=A.near=re,O.far=D.far=A.far=ge,(F!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,W=O.far),O.layers.mask=$.layers.mask|6,A.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;const ze=$.parent,le=O.cameras;X(O,ze);for(let Ne=0;Ne<le.length;Ne++)X(le[Ne],ze);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),R($,O,ze)};function R($,re,ge){ge===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return g[$]};let U=null;function V($,re){if(f=re.getViewerPose(l||a),p=re,f!==null){const ge=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ze=!1;ge.length!==O.cameras.length&&(O.cameras.length=0,ze=!0);for(let Fe=0;Fe<ge.length;Fe++){const at=ge[Fe];let dt=null;if(d!==null)dt=d.getViewport(at);else{const pe=u.getViewSubImage(h,at);dt=pe.viewport,Fe===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let ae=L[Fe];ae===void 0&&(ae=new Qn,ae.layers.enable(Fe),ae.viewport=new Jt,L[Fe]=ae),ae.matrix.fromArray(at.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(at.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(dt.x,dt.y,dt.width,dt.height),Fe===0&&(O.matrix.copy(ae.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ze===!0&&O.cameras.push(ae)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Fe=u.getDepthInformation(ge[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Fe=0;Fe<ge.length;Fe++){const at=ge[Fe].camera;if(at){let dt=g[at];dt||(dt=new cx,g[at]=dt);const ae=u.getCameraImage(at);dt.sourceTexture=ae}}}}for(let ge=0;ge<T.length;ge++){const ze=S[ge],le=T[ge];ze!==null&&le!==void 0&&le.update(ze,re,l||a)}U&&U($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}const ne=new bx;ne.setAnimationLoop(V),this.setAnimationLoop=function($){U=$},this.dispose=function(){}}}const xE=new yt,Dx=new lt;Dx.set(-1,0,0,0,1,0,0,0,1);function vE(t,e){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vx(t)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(xE.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _E(t,e,n,i){let s={},r={};function a(_,M){const b=M.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,M){let b=s[_.id];b===void 0&&(p(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",m));const T=M.program;i.updateUBOMapping(_,T);const S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){const M=t.createBuffer(),b=_.__size,T=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,b,T),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function l(_){const M=s[_.id],b=_.uniforms,T=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let S=0,v=b.length;S<v;S++){const y=b[S];if(Array.isArray(y))for(let P=0,A=y.length;P<A;P++)f(y[P],S,P,T);else f(y,S,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(_,M,b,T){if(h(_,M,b,T)===!0){const S=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let P=0;P<v.length;P++){const A=v[P],D=x(A,!0);u(A,_.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function h(_,M,b,T){const S=_.value,v=M+"_"+b;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);const y=T[v];let P=!1;for(let A=0;A<S.length;A++)d(S[A],y,A)===!0&&(P=!0);return P}return d(S,T,v)}function d(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{const T=M[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const M=_.uniforms;let b=0;const T=16;for(let v=0,y=M.length;v<y;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,D=P.length;A<D;A++){const L=P[A],O=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(M[v])||Array.isArray(L.value);let W=b;for(let G=0,Z=O.length;G<Z;G++){const X=O[G],R=x(X,F),U=b%T,V=U%R.boundary,ne=U+V;b+=V,ne!==0&&T-ne<R.storage&&(b+=T-ne),G===0&&(W=b),b+=R.storage}const B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((b-W)/Float32Array.BYTES_PER_ELEMENT),L.__offset=W}}const S=b%T;return S>0&&(b+=T-S),_.__size=b,_.__cache={},this}function x(_,M){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){const M=_.target;M.removeEventListener("dispose",m),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const _ in s)t.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}const ME=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ms=null;function bE(){return ms===null&&(ms=new rx(ME,16,16,ba,os),ms.name="DFG_LUT",ms.minFilter=ai,ms.magFilter=ai,ms.wrapS=er,ms.wrapT=er,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}class yE{constructor(e={}){const{canvas:n=z_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=mi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const x=d,m=new Set([Z0,J0,K0]),g=new Set([mi,Fs,zl,So,W0,$0]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,S=null;const v=[],y=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,L=null,O=null,F=null,W=null;this._outputColorSpace=si;let B=0,G=0,Z=null,X=-1,R=null;const U=new Jt,V=new Jt;let ne=null;const $=new ke(0);let re=0,ge=n.width,ze=n.height,le=1,Ne=null,Ye=null;const Fe=new Jt(0,0,ge,ze),at=new Jt(0,0,ge,ze);let dt=!1;const ae=new Gl,pe=new ip;let he=!1,Ue=!1;const Me=new yt,st=new I,_e=new Jt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Nt(){return Z===null?le:1}let z=i;function hn(E,k){return n.getContext(E,k)}let Mt,Ht,be,sn,Ke,rt,C,w,Y,ce,se,ye,we,te,ie,Se,Be,N,ee,fe,ve,Ae,Re;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${z0}`),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Ce,!1),z===null){const k="webgl2";if(z=hn(k,E),z===null)throw hn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Ce,!1),Ut("WebGLRenderer: "+E.message),E}function je(){Mt=new Ew(z),Mt.init(),ve=new dE(z,Mt),Ht=new pw(z,Mt,e,ve),be=new fE(z,Mt),Ht.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),O=z.createFramebuffer(),F=z.createFramebuffer(),W=z.createFramebuffer(),sn=new Rw(z),Ke=new J3,rt=new uE(z,Mt,be,Ke,Ht,ve,sn),C=new ww(A),w=new Tb(z),Ae=new dw(z,w),Y=new Tw(z,w,sn,Ae),ce=new Pw(z,Y,w,Ae,sn),N=new Cw(z,Ht,rt),ie=new mw(Ke),se=new K3(A,C,Mt,Ht,Ae,ie),ye=new vE(A,Ke),we=new Q3,te=new sE(Mt),Be=new uw(A,C,be,ce,p,c),Se=new cE(A,ce,Ht),Re=new _E(z,sn,Ht,be),ee=new hw(z,Mt,sn),fe=new Aw(z,Mt,sn),sn.programs=se.programs,A.capabilities=Ht,A.extensions=Mt,A.properties=Ke,A.renderLists=we,A.shadowMap=Se,A.state=be,A.info=sn}x!==mi&&(P=new Dw(x,n.width,n.height,o,s,r));const ue=new gE(A,z);this.xr=ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E===void 0||E===le||(le=E,this.setSize(ge,ze,!1))},this.getSize=function(E){return E.set(ge,ze)},this.setSize=function(E,k,Q=!0){if(ue.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=E,ze=k,n.width=Math.floor(E*le),n.height=Math.floor(k*le),Q===!0&&(n.style.width=E+"px",n.style.height=k+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(ge*le,ze*le).floor()},this.setDrawingBufferSize=function(E,k,Q){ge=E,ze=k,le=Q,n.width=Math.floor(E*Q),n.height=Math.floor(k*Q),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x===mi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,k,Q,K){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,k,Q,K),be.viewport(U.copy(Fe).multiplyScalar(Nt()).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,k,Q,K){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,k,Q,K),be.scissor(V.copy(at).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(E){be.setScissorTest(dt=E)},this.setOpaqueSort=function(E){Ne=E},this.setTransparentSort=function(E){Ye=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Q=!0){let K=0;if(E){let J=!1;if(Z!==null){const Ee=Z.texture.format;J=m.has(Ee)}if(J){const Ee=Z.texture.type,He=g.has(Ee),Te=Be.getClearColor(),De=Be.getClearAlpha(),Xe=Te.r,nt=Te.g,Tt=Te.b;He?(_[0]=Xe,_[1]=nt,_[2]=Tt,_[3]=De,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=Xe,M[1]=nt,M[2]=Tt,M[3]=De,z.clearBufferiv(z.COLOR,0,M))}else K|=z.COLOR_BUFFER_BIT}k&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Ce,!1),P!==null&&P.dispose(),Be.dispose(),we.dispose(),te.dispose(),rt.dispose(),Ke.dispose(),C.dispose(),ce.dispose(),Y.dispose(),Ae.dispose(),Re.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",sm),ue.removeEventListener("sessionend",rm),Hr.stop()};function ht(E){E.preventDefault(),Mm("WebGLRenderer: Context Lost."),D=!0}function We(){Mm("WebGLRenderer: Context Restored."),D=!1;const E=sn.autoReset,k=Se.enabled,Q=Se.autoUpdate,K=Se.needsUpdate,J=Se.type;je(),sn.autoReset=E,Se.enabled=k,Se.autoUpdate=Q,Se.needsUpdate=K,Se.type=J}function Ce(E){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){const k=E.target;k.removeEventListener("dispose",pt),pn(k)}function pn(E){Bi(E),Ke.remove(E)}function Bi(E){const k=Ke.get(E).programs;k!==void 0&&(k.forEach(function(Q){se.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Q,K,J,Ee){k===null&&(k=tt);const He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=t_(E,k,Q,K,J);be.setMaterial(K,He);let De=Q.index,Xe=1;if(K.wireframe===!0){if(De=Y.getWireframeAttribute(Q),De===void 0)return;Xe=2}const nt=Q.drawRange,Tt=Q.attributes.position;let Ve=nt.start*Xe,bt=(nt.start+nt.count)*Xe;Ee!==null&&(Ve=Math.max(Ve,Ee.start*Xe),bt=Math.min(bt,(Ee.start+Ee.count)*Xe)),De!==null?(Ve=Math.max(Ve,0),bt=Math.min(bt,De.count)):Tt!=null&&(Ve=Math.max(Ve,0),bt=Math.min(bt,Tt.count));const rn=bt-Ve;if(rn<0||rn===1/0)return;Ae.setup(J,K,Te,Q,De);let qt,Gt=ee;if(De!==null&&(qt=w.get(De),Gt=fe,Gt.setIndex(qt)),J.isMesh)K.wireframe===!0?(be.setLineWidth(K.wireframeLinewidth*Nt()),Gt.setMode(z.LINES)):Gt.setMode(z.TRIANGLES);else if(J.isLine){let On=K.linewidth;On===void 0&&(On=1),be.setLineWidth(On*Nt()),J.isLineSegments?Gt.setMode(z.LINES):J.isLineLoop?Gt.setMode(z.LINE_LOOP):Gt.setMode(z.LINE_STRIP)}else J.isPoints?Gt.setMode(z.POINTS):J.isSprite&&Gt.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const On=J._multiDrawStarts,Ge=J._multiDrawCounts,Xn=J._multiDrawCount,Ft=De?w.get(De).bytesPerElement:1,Gr=Ke.get(K).currentProgram.getUniforms();for(let Fn=0;Fn<Xn;Fn++)Gr.setValue(z,"_gl_DrawID",Fn),Gt.render(On[Fn]/Ft,Ge[Fn])}else if(J.isInstancedMesh)Gt.renderInstances(Ve,rn,J.count);else if(Q.isInstancedBufferGeometry){const On=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,On);Gt.renderInstances(Ve,rn,Ge)}else Gt.render(Ve,rn)};function im(E,k,Q,K){L!==null&&E.isNodeMaterial&&L.setObject(K,E),he===!0&&ie.setState(E,Q,!1),E.transparent===!0&&E.side===Ai&&E.forceSinglePass===!1?(E.side=Vn,E.needsUpdate=!0,Vo(E,k,K),E.side=va,E.needsUpdate=!0,Vo(E,k,K),E.side=Ai):Vo(E,k,K)}this.compile=function(E,k,Q=null){Q===null&&(Q=E),L!==null&&L.renderStart(E,k,Q),S=te.get(Q),S.init(k),y.push(S),Q.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),E!==Q&&E.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Ue=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Ue),he===!0&&ie.setGlobalState(this.clippingPlanes,k),L!==null&&Se.render(S.state.shadowsArray,Q,k);const K=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let He=0;He<Ee.length;He++){const Te=Ee[He];im(Te,Q,k,J),K.add(Te)}else im(Ee,Q,k,J),K.add(Ee)}),S=y.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(E,k,Q=null){const K=this.compile(E,k,Q);return new Promise(J=>{function Ee(){if(K.forEach(function(He){const De=Ke.get(He).currentProgram;(De===void 0||De.isReady())&&K.delete(He)}),K.size===0){J(E);return}setTimeout(Ee,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Wu=null;function j2(E){Wu&&Wu(E)}function sm(){Hr.stop()}function rm(){Hr.start()}const Hr=new bx;Hr.setAnimationLoop(j2),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(E){Wu=E,ue.setAnimationLoop(E),E===null?Hr.stop():Hr.start()},ue.addEventListener("sessionstart",sm),ue.addEventListener("sessionend",rm),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(E,k);const Q=ue.enabled===!0&&ue.isPresenting===!0,K=P!==null&&(Z===null||Q)&&P.begin(A,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(k),k=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,k,Z),S=te.get(E,y.length),S.init(k),S.state.textureUnits=rt.getTextureUnits(),y.push(S),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pe.setFromArrayCamera(k):ae.setFromProjectionMatrix(Me,es,k.reversedDepth),Ue=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Ue),T=we.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const He=A.xr.getDepthSensingMesh();He!==null&&$u(He,k,-1/0,A.sortObjects)}$u(E,k,0,A.sortObjects),T.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Ne,Ye),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&Be.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&ie.beginShadows();const J=S.state.shadowsArray;if(Se.render(J,E,k),he===!0&&ie.endShadows(),(K&&P.hasRenderPass())===!1){const He=T.opaque,Te=T.transmissive;if(S.setupLights(),k.isArrayCamera){const De=k.cameras;if(Te.length>0)for(let Xe=0,nt=De.length;Xe<nt;Xe++){const Tt=De[Xe];om(He,Te,E,Tt)}ct&&Be.render(E);for(let Xe=0,nt=De.length;Xe<nt;Xe++){const Tt=De[Xe];am(T,E,Tt,Tt.viewport)}}else Te.length>0&&om(He,Te,E,k),ct&&Be.render(E),am(T,E,k)}Z!==null&&G===0&&(rt.updateMultisampleRenderTarget(Z),rt.updateRenderTargetMipmap(Z)),K&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,k),Ae.resetDefaultState(),X=-1,R=null,y.pop(),y.length>0?(S=y[y.length-1],rt.setTextureUnits(S.state.textureUnits),he===!0&&ie.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,L!==null&&L.renderEnd()};function $u(E,k,Q,K){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const He=k.isArrayCamera?pe:ae;if(!E.frustumCulled||E.intersectsFrustum(He)){K&&_e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);const Te=ce.update(E),De=E.material;De.visible&&T.push(E,Te,De,Q,_e.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const He=k.isArrayCamera?pe:ae;if(!E.frustumCulled||E.intersectsFrustum(He)){const Te=ce.update(E),De=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_e.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),_e.copy(Te.boundingSphere.center)),_e.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(De)){const Xe=Te.groups;for(let nt=0,Tt=Xe.length;nt<Tt;nt++){const Ve=Xe[nt],bt=De[Ve.materialIndex];bt&&bt.visible&&T.push(E,Te,bt,Q,_e.z,Ve,k)}}else De.visible&&T.push(E,Te,De,Q,_e.z,null,k)}}}const Ee=E.children;for(let He=0,Te=Ee.length;He<Te;He++)$u(Ee[He],k,Q,K)}function am(E,k,Q,K){const{opaque:J,transmissive:Ee,transparent:He}=E;S.setupLightsView(Q),he===!0&&ie.setGlobalState(A.clippingPlanes,Q),K&&be.viewport(U.copy(K)),J.length>0&&Mc(J,k,Q),Ee.length>0&&Mc(Ee,k,Q),He.length>0&&Mc(He,k,Q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function om(E,k,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){const Ve=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new ss(1,1,{generateMipmaps:!0,type:Ve?os:mi,minFilter:yo,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const Ee=S.state.transmissionRenderTarget[K.id],He=K.viewport||U;Ee.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);const Te=A.getRenderTarget(),De=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor($),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),ct&&Be.render(Q);const nt=A.toneMapping;A.toneMapping=or;const Tt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),he===!0&&ie.setGlobalState(A.clippingPlanes,K),Mc(E,Q,K),rt.updateMultisampleRenderTarget(Ee),rt.updateRenderTargetMipmap(Ee),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let bt=0,rn=k.length;bt<rn;bt++){const qt=k[bt],{object:Gt,geometry:On,material:Ge,group:Xn}=qt;if(Ge.side===Ai&&Gt.layers.test(K.layers)){const Ft=Ge.side;Ge.side=Vn,Ge.needsUpdate=!0,lm(Gt,Q,K,On,Ge,Xn),Ge.side=Ft,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(rt.updateMultisampleRenderTarget(Ee),rt.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Te,De,Xe),A.setClearColor($,re),Tt!==void 0&&(K.viewport=Tt),A.toneMapping=nt}function Mc(E,k,Q){const K=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Ee=E.length;J<Ee;J++){const He=E[J],{object:Te,geometry:De,group:Xe}=He;let nt=He.material;nt.allowOverride===!0&&K!==null&&(nt=K),Te.layers.test(Q.layers)&&lm(Te,k,Q,De,nt,Xe)}}function lm(E,k,Q,K,J,Ee){L!==null&&J.isNodeMaterial&&L.setObject(E,J),E.onBeforeRender(A,k,Q,K,J,Ee),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(A,k,Q,K,E,Ee),J.transparent===!0&&J.side===Ai&&J.forceSinglePass===!1?(J.side=Vn,J.needsUpdate=!0,A.renderBufferDirect(Q,k,K,J,E,Ee),J.side=va,J.needsUpdate=!0,A.renderBufferDirect(Q,k,K,J,E,Ee),J.side=Ai):A.renderBufferDirect(Q,k,K,J,E,Ee),E.onAfterRender(A,k,Q,K,J,Ee)}function cm(E){let k=0;for(const Q of E)Q.texture!==null&&k++;return k}function Vo(E,k,Q){k.isScene!==!0&&(k=tt);const K=Ke.get(E),J=S.state.lights,Ee=S.state.shadowsArray,He=J.state.version,Te=se.getParameters(E,J.state,Ee,k,Q,S.state.lightProbeGridArray),De=se.getProgramCacheKey(Te);let Xe=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;const nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=C.get(E.envMap||K.environment,nt),K.envMapRotation=K.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",pt),Xe=new Map,K.programs=Xe,K.programVariants=new Map);let Tt=Xe.get(De);if(Tt!==void 0){if(K.currentProgram===Tt&&K.lightsStateVersion===He)return um(E,Te),Tt}else Te.uniforms=se.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Q,Te),E.onBeforeCompile(Te,A),Tt=se.acquireProgram(Te,De),Xe.set(De,Tt),K.uniforms=Te.uniforms;const Ve=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),um(E,Te),K.needsLights=i_(E),K.lightsStateVersion=He,K.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.sunLights.value=J.state.sun,Ve.sunLightShadows.value=J.state.sunShadow,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.sunShadowMatrix.value=J.state.sunShadowMatrix,Ve.sunShadowCascade.value=J.state.sunShadowCascade,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=cm(S.state.lightProbeGridArray),K.currentProgram=Tt,K.uniformsList=null,Tt}function e_(E,k,Q,K,J){const Ee=Ke.get(E),He=Ee.currentProgram.id+","+K+","+J;let Te=Ee.programVariants.get(He);return Te===void 0?(Te=Vo(E,k,Q),Ee.programVariants.set(He,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=K,Ee.toneMapping=J),Te}function fm(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Cf.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function um(E,k){const Q=Ke.get(E);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function t_(E,k,Q,K,J){k.isScene!==!0&&(k=tt),rt.resetTextureUnits();const Ee=k.fog,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Te=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ct.workingColorSpace,De=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xe=C.get(K.envMap||He,De),nt=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Tt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!Q.morphAttributes.position,bt=!!Q.morphAttributes.normal,rn=!!Q.morphAttributes.color;let qt=or;K.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(qt=A.toneMapping);const Gt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,On=Gt!==void 0?Gt.length:0,Ge=Ke.get(K),Xn=S.state.lights;if(he===!0&&(Ue===!0||E!==R)){const Kt=E===R&&K.id===X;ie.setState(K,E,Kt)}let Ft=!1,Gr=!1;K.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Xn.state.version||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Xe||K.fog===!0&&Ge.fog!==Ee||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ie.numPlanes||Ge.numIntersection!==ie.numIntersection)||Ge.vertexAlphas!==nt||Ge.vertexTangents!==Tt||Ge.morphTargets!==Ve||Ge.morphNormals!==bt||Ge.morphColors!==rn||Ge.morphTargetsCount!==On||Ge.numLightProbeGrids!==cm(S.state.lightProbeGridArray)?Ft=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==qt)&&(Gr=!0):(Ft=!0,Ge.__version=K.version);let Fn=Ge.currentProgram;(Ft===!0||Gr===!0)&&(Fn=Gr===!0?e_(K,k,J,Te,qt):Vo(K,k,J),L&&K.isNodeMaterial&&L.onUpdateProgram(K,Fn,Ge));let bc=!1,gr=!1,Vr=!1;const Lt=Fn.getUniforms(),wn=Ge.uniforms;if(be.useProgram(Fn.program)&&(bc=!0,gr=!0,Vr=!0),K.id!==X&&(X=K.id,gr=!0),bc||R!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(z,"projectionMatrix",E.projectionMatrix),Lt.setValue(z,"viewMatrix",E.matrixWorldInverse);const Mn=Lt.map.cameraPosition;Mn!==void 0&&Mn.setValue(z,st.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&Lt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Lt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),R!==E&&(R=E,gr=!0,Vr=!0)}if(Ge.needsLights&&(Xn.state.sunShadowMap.length>0&&Lt.setValue(z,"sunShadowMap",Xn.state.sunShadowMap,rt),Xn.state.directionalShadowMap.length>0&&Lt.setValue(z,"directionalShadowMap",Xn.state.directionalShadowMap,rt),Xn.state.spotShadowMap.length>0&&Lt.setValue(z,"spotShadowMap",Xn.state.spotShadowMap,rt),Xn.state.pointShadowMap.length>0&&Lt.setValue(z,"pointShadowMap",Xn.state.pointShadowMap,rt)),J.isSkinnedMesh){Lt.setOptional(z,J,"bindMatrix"),Lt.setOptional(z,J,"bindMatrixInverse");const Kt=J.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Lt.setValue(z,"boneTexture",Kt.boneTexture,rt))}J.isBatchedMesh&&(Lt.setOptional(z,J,"batchingTexture"),Lt.setValue(z,"batchingTexture",J._matricesTexture,rt),Lt.setOptional(z,J,"batchingIdTexture"),Lt.setValue(z,"batchingIdTexture",J._indirectTexture,rt),Lt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(z,"batchingColorTexture",J._colorsTexture,rt));const ki=Q.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&N.update(J,Q,Fn),(gr||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,Lt.setValue(z,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(wn.envMapIntensity.value=k.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=bE()),gr){if(Lt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ge.needsLights&&n_(wn,Vr),Ee&&K.fog===!0&&ye.refreshFogUniforms(wn,Ee),ye.refreshMaterialUniforms(wn,K,le,ze,S.state.transmissionRenderTarget[E.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Kt=b;let Mn=0;for(const ds of S.state.lightProbeGridArray)ds.texture!==null&&(Kt.textures[Mn]=ds.texture,Kt.min[Mn]=ds.boundingBox.min,Kt.max[Mn]=ds.boundingBox.max,Kt.resolution[Mn]=ds.resolution,Kt.intensity[Mn]=ds.intensity,Mn++);for(const ds in Kt)Kt[ds].length=Mn;wn.probesSH.value=Kt.textures,wn.probesMin.value=Kt.min,wn.probesMax.value=Kt.max,wn.probesResolution.value=Kt.resolution,wn.probesIntensity.value=Kt.intensity}Cf.upload(z,fm(Ge),wn,rt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Cf.upload(z,fm(Ge),wn,rt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Lt.setValue(z,"center",J.center),Lt.setValue(z,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(z,"normalMatrix",J.normalMatrix),Lt.setValue(z,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Kt=K.uniformsGroups;for(let Mn=0,ds=Kt.length;Mn<ds;Mn++){const hm=Kt[Mn];Re.update(hm,Fn),Re.bind(hm,Fn)}}return Fn}function n_(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function i_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,k,Q){const K=Ke.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ke.get(E.texture).__webglTexture=k,Ke.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const Q=Ke.get(E);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Q=0){Z=E,B=k,G=Q;let K=null,J=!1,Ee=!1;if(E){const Te=Ke.get(E);if(Te.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),U.copy(E.viewport),V.copy(E.scissor),ne=E.scissorTest,be.viewport(U),be.scissor(V),be.setScissorTest(ne),X=-1;return}else if(Te.__webglFramebuffer===void 0)rt.setupRenderTarget(E);else if(Te.__hasExternalTextures)rt.rebindTextures(E,Ke.get(E.texture).__webglTexture,Ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&Ke.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);const Xe=Ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?K=Xe[k][Q]:K=Xe[k],J=!0):E.samples>0&&rt.useMultisampledRTT(E)===!1?K=Ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[Q]:K=Xe,U.copy(E.viewport),V.copy(E.scissor),ne=E.scissorTest}else U.copy(Fe).multiplyScalar(le).round(),V.copy(at).multiplyScalar(le).round(),ne=dt;if(Q!==0&&(K=O),be.bindFramebuffer(z.FRAMEBUFFER,K)&&be.drawBuffers(E,K),be.viewport(U),be.scissor(V),be.setScissorTest(ne),J){const Te=Ke.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,Q)}else if(Ee){const Te=k;for(let De=0;De<E.textures.length;De++){const Xe=Ke.get(E.textures[De]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+De,Xe.__webglTexture,Q,Te)}}else if(E!==null&&Q!==0){const Te=Ke.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,Q)}X=-1};function dm(E){const k=Ke.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ht.textureFormatReadable(E.format),k.__typeReadable=Ht.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Q,K,J,Ee,He,Te=0){if(!(E&&E.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He]),Array.isArray(De)&&(De=De[0]),De){const Xe=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,De);try{const nt=E.textures[Te],Tt=nt.format,Ve=nt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const bt=dm(nt);if(bt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-K&&Q>=0&&Q<=E.height-J&&z.readPixels(k,Q,K,J,ve.convert(Tt),ve.convert(Ve),Ee)}finally{be.bindFramebuffer(z.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,k,Q,K,J,Ee,He,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(De=De[He]),Array.isArray(De)&&(De=De[0]),De)if(k>=0&&k<=E.width-K&&Q>=0&&Q<=E.height-J){const Xe=be.getBoundFramebuffer(z.READ_FRAMEBUFFER);be.bindFramebuffer(z.READ_FRAMEBUFFER,De);const nt=E.textures[Te],Tt=nt.format,Ve=nt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const bt=dm(nt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(k,Q,K,J,ve.convert(Tt),ve.convert(Ve),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(z.READ_FRAMEBUFFER,Xe);const qt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await H_(z,qt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(rn),z.deleteSync(qt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Q=0){const K=Math.pow(2,-Q),J=Math.floor(E.image.width*K),Ee=Math.floor(E.image.height*K),He=k!==null?k.x:0,Te=k!==null?k.y:0;rt.setTexture2D(E,0),be.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,He,Te,J,Ee),be.unbindTexture()},this.copyTextureToTexture=function(E,k,Q=null,K=null,J=0,Ee=0){let He,Te,De,Xe,nt,Tt,Ve,bt,rn;const qt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(Q!==null)He=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,Xe=Q.min.x,nt=Q.min.y,Tt=Q.isBox3?Q.min.z:0;else{const Lt=Math.pow(2,-J);He=Math.floor(E.width*Lt),Te=Math.floor(E.height*Lt),E.isDataArrayTexture?De=qt.depth:E.isData3DTexture?De=Math.floor(qt.depth*Lt):De=1,Xe=0,nt=0,Tt=0}K!==null?(Ve=K.x,bt=K.y,rn=K.z):(Ve=0,bt=0,rn=0);const Gt=ve.convert(k.format),On=ve.convert(k.type);let Ge;k.isData3DTexture?(rt.setTexture3D(k,0),Ge=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(rt.setTexture2DArray(k,0),Ge=z.TEXTURE_2D_ARRAY):(rt.setTexture2D(k,0),Ge=z.TEXTURE_2D),be.activeTexture(z.TEXTURE0),be.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),be.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),be.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const Xn=be.getParameter(z.UNPACK_ROW_LENGTH),Ft=be.getParameter(z.UNPACK_IMAGE_HEIGHT),Gr=be.getParameter(z.UNPACK_SKIP_PIXELS),Fn=be.getParameter(z.UNPACK_SKIP_ROWS),bc=be.getParameter(z.UNPACK_SKIP_IMAGES);be.pixelStorei(z.UNPACK_ROW_LENGTH,qt.width),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qt.height),be.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(z.UNPACK_SKIP_ROWS,nt),be.pixelStorei(z.UNPACK_SKIP_IMAGES,Tt);const gr=E.isDataArrayTexture||E.isData3DTexture,Vr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const Lt=Ke.get(E),wn=Ke.get(k),ki=Ke.get(Lt.__renderTarget),Kt=Ke.get(wn.__renderTarget);be.bindFramebuffer(z.READ_FRAMEBUFFER,ki.__webglFramebuffer),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Mn=0;Mn<De;Mn++)gr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.get(E).__webglTexture,J,Tt+Mn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ke.get(k).__webglTexture,Ee,rn+Mn)),z.blitFramebuffer(Xe,nt,Xe+He,nt+Te,Ve,bt,Ve+He,bt+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Ke.has(E)){const Lt=Ke.get(E),wn=Ke.get(k);be.bindFramebuffer(z.READ_FRAMEBUFFER,F),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let ki=0;ki<De;ki++)gr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.__webglTexture,J,Tt+ki):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,J),Vr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wn.__webglTexture,Ee,rn+ki):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wn.__webglTexture,Ee),J!==0?z.blitFramebuffer(Xe,nt,Xe+He,nt+Te,Ve,bt,Ve+He,bt+Te,z.COLOR_BUFFER_BIT,z.NEAREST):Vr?z.copyTexSubImage3D(Ge,Ee,Ve,bt,rn+ki,Xe,nt,He,Te):z.copyTexSubImage2D(Ge,Ee,Ve,bt,Xe,nt,He,Te);be.bindFramebuffer(z.READ_FRAMEBUFFER,null),be.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Vr?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ge,Ee,Ve,bt,rn,He,Te,De,Gt,On,qt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,Ee,Ve,bt,rn,qt.width,qt.height,De,Gt,qt.data):z.texSubImage3D(Ge,Ee,Ve,bt,rn,He,Te,De,Gt,On,qt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,Ve,bt,He,Te,Gt,On,qt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,Ve,bt,qt.width,qt.height,Gt,qt.data):z.texSubImage2D(z.TEXTURE_2D,Ee,Ve,bt,He,Te,Gt,On,qt);be.pixelStorei(z.UNPACK_ROW_LENGTH,Xn),be.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft),be.pixelStorei(z.UNPACK_SKIP_PIXELS,Gr),be.pixelStorei(z.UNPACK_SKIP_ROWS,Fn),be.pixelStorei(z.UNPACK_SKIP_IMAGES,bc),Ee===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ge),be.unbindTexture()},this.initRenderTarget=function(E){Ke.get(E).__webglFramebuffer===void 0&&rt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?rt.setTextureCube(E,0):E.isData3DTexture?rt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?rt.setTexture2DArray(E,0):rt.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){B=0,G=0,Z=null,be.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ct._getUnpackColorSpace()}}const Ms=30,au={pace:14,spin:3.5,wind:6,carve:3.1,scrub:4,settle:24,hook:8,stop:26};function _i(t){let e=t*2654435761>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Ix=(t,e,n)=>Math.max(e,Math.min(n,t)),SE=(t,e,n,i=1)=>({x:t,s:e,side:i,v0:n,phase:"cruise",yaw:0,vx:0,vs:n,w:0,slip:0,speed:n,drift:0,held:0});function wE(t,e,n,i=au){if(t.phase==="cruise"&&e?t.phase="drift":t.phase==="drift"&&!e&&(t.phase="bite"),t.phase==="cruise"){t.s+=t.vs*n;return}if(t.phase==="rejoin"){EE(t,n);return}const s=t.v0/i.pace,r=n*s,a=t.phase==="drift";let o=t.speed/s,c=Math.atan2(t.vx,t.vs);a?(t.w+=(t.side*i.spin*Math.min(1,o/3)-t.w)*(1-Math.exp(-i.wind*r)),t.held+=n):t.w*=Math.exp(-i.settle*r),t.yaw+=t.w*r;const l=Math.atan2(Math.sin(t.yaw-c),Math.cos(t.yaw-c));c+=l*(1-Math.exp(-(a?i.carve:i.hook)*r)),o=Math.max(0,o-(a?i.scrub:i.stop)*r),t.speed=o*s,t.vx=Math.sin(c)*t.speed,t.vs=Math.cos(c)*t.speed,t.x+=t.vx*n,t.s+=t.vs*n,t.slip=o>1?Math.abs(l):0,t.drift+=t.slip*o*r}function EE(t,e){const n=a=>Math.atan2(Math.sin(a),Math.cos(a)),i=t.v0/au.pace,s=n(Math.atan2(-t.x*.45,1.6)-t.yaw);t.speed=Math.min(t.v0,t.speed+(Math.abs(s)>.7&&t.speed>6*i?0:(t.fresh?40:16)*i*e));const r=t.fresh?4.4:4.6;t.w=Ix(s*(t.fresh?6:7),-r,r)*Math.min(1,.12+t.speed/(4.5*i))*i,t.yaw+=t.w*e,t.slip=0,t.vx=Math.sin(t.yaw)*t.speed,t.vs=Math.cos(t.yaw)*t.speed,t.x+=t.vx*e,t.s+=t.vs*e,Math.abs(t.x)<.12&&Math.abs(n(t.yaw))<.06&&Object.assign(t,{phase:"cruise",x:0,yaw:0,vx:0,vs:t.v0,speed:t.v0,w:0,drift:0,held:0,fresh:!1})}function Rg(t,e,n){const i=SE(0,0,t,e),s=1/480;let r=0;for(;r<6&&(wE(i,r<n,s),r+=s,!(i.speed<.01)););return i}const TE=t=>1-Math.exp(-(t-1)/16);(()=>{let t=.05,e=1.7;for(let i=0;i<26;i++){const s=(t+e)/2;Rg(au.pace,1,s).yaw<Math.PI?t=s:e=s}const n=Rg(au.pace,1,t);return{hold:t,x:n.x,s:n.s,speed:n.speed}})();const pp=6.4,da=[{id:"engine",name:"Engine",stat:"Earnings",adds:.1,costs:[100,200,350,550,800],text:"Every park pays more."},{id:"turbo",name:"Turbo",stat:"Streak bonus",adds:.05,costs:[80,160,280,440,650],text:"Perfect parks in a row pay more."},{id:"tyres",name:"Tyres",stat:"Perfect zone",adds:.07,costs:[120,240,400,600,900],text:"Perfect is easier to hit."},{id:"bumper",name:"Bumper",stat:"Spare crashes",adds:1,costs:[300,900],text:"Rail and roadworks hits are forgiven."}],Sd=t=>Math.round(t*100)/100,Nx=(t,e)=>Ix(Math.floor(Number(t==null?void 0:t[e])||0),0,da.find(n=>n.id===e).costs.length);function r0(t,e){const n=Object.fromEntries(da.map(i=>[i.id,i.adds*Nx(e,i.id)]));return{...t,mult:Sd(t.mult+n.engine),combo:Sd((t.combo||.25)+n.turbo),ease:Sd((t.window?1.35:1)+n.tyres),floats:t.floats||0,tough:(t.tough||0)+n.bumper}}function Cg(t){const e=t.ease?t:r0(t),n=e.floats+e.tough;return[[e.mult/3.5,`x${e.mult}`],[e.combo/.85,`+${Math.round(e.combo*100)}%`],[(e.ease-.6)/1.1,`x${e.ease}`],[n/5,`${n}`]].map(([i,s],r)=>({name:da[r].stat,part:Math.min(1,i),text:s}))}function Ux(t,e){const n=da.find(s=>s.id===t),i=Nx(e,t);return{part:n,at:i,most:n.costs.length,cost:n.costs[i]??null}}function AE(t,e){const n=t.parts[t.ride],{at:i,cost:s}=Ux(e,n);return s===null||t.shells<s?0:(t.shells-=s,t.parts[t.ride]={...n,[e]:i+1},s)}function RE(t,e,n){const i=t.filter(a=>!e.includes(a.id)).sort((a,o)=>a.price-o.price);if(!i.length)return null;const s=i.filter(a=>a.price<=n),r=s.at(-1)||i[0];return{car:r,ready:s.length>0,part:Math.min(1,n/r.price)}}const na=[50,75,100,150,200,300,500],Pg=(t=new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;function CE(t,e){const n=(t==null?void 0:t.count)||0,i=!(t!=null&&t.last)||t.last<e;return{ready:i,done:i?n%na.length:(n-1)%na.length+1}}const ac={pip:{tier:"common",levels:0,price:0},scoop:{tier:"common",levels:2,price:250},loaf:{tier:"common",levels:3,price:500},posy:{tier:"common",levels:4,price:800},nook:{tier:"rare",levels:5,price:1200},tubby:{tier:"rare",levels:6,price:1800},clod:{tier:"rare",levels:8,price:2600},marlin:{tier:"rare",levels:9,price:3500},kettle:{tier:"premium",levels:10,price:4500},zip:{tier:"premium",levels:11,price:6e3},duchess:{tier:"premium",levels:12,price:8e3}},Ox=Object.keys(ac),PE=(t,e)=>{var n;return Math.max(0,Math.min(99,Number((n=t.progress)==null?void 0:n[e])||0))},ho=(t,e)=>{var n;return t.owned.includes(e)||!!((n=t.open)!=null&&n.includes(e))};function Al(t){const e=Ox.find(n=>!ho(t,n));return e?{id:e,part:PE(t,e)}:null}function LE(t){const e=Al(t);if(!e)return null;const{levels:n}=ac[e.id],i=Math.min(100,Math.round((Math.round(e.part*n/100)+1)*100/n)),s=i>=100;return t.progress||(t.progress={}),s?((t.open||(t.open=[])).push(e.id),delete t.progress[e.id]):t.progress[e.id]=i,{id:e.id,from:e.part,to:i,won:s}}function DE(t){var n;let e=0;for(const i of Ox){if(e+=ac[i].levels,e>t.level-1)break;ho(t,i)||((t.open||(t.open=[])).push(i),(n=t.progress)==null||delete n[i])}}function Fx(t,e){const n=ac[e];return!n||t.owned.includes(e)||!ho(t,e)||t.shells<n.price?!1:(t.shells-=n.price,t.owned.push(e),t.open=t.open.filter(i=>i!==e),!0)}const Qo=new I;function yi(t,e,n,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Qo.copy(e),Qo[i]=0,Qo.normalize();const l=.5*a/(a+o),f=1-Qo.angleTo(t)/c;return Math.sign(Qo[n])===1?f*l:o/(a+o)+l+l*(1-f)}class Uu extends us{constructor(e=1,n=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,n/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new I,l=new I,f=new I(e,n,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new I,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=f.x*Math.sign(c.x)+l.x*r,u[g+1]=f.y*Math.sign(c.y)+l.y*r,u[g+2]=f.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[_+0]=yi(x,l,"z","y",r,i),d[_+1]=1-yi(x,l,"y","z",r,n);break;case 1:x.set(-1,0,0),d[_+0]=1-yi(x,l,"z","y",r,i),d[_+1]=1-yi(x,l,"y","z",r,n);break;case 2:x.set(0,1,0),d[_+0]=1-yi(x,l,"x","z",r,e),d[_+1]=yi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-yi(x,l,"x","z",r,e),d[_+1]=1-yi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-yi(x,l,"x","y",r,e),d[_+1]=1-yi(x,l,"y","x",r,n);break;case 5:x.set(0,0,-1),d[_+0]=yi(x,l,"x","y",r,e),d[_+1]=1-yi(x,l,"y","x",r,n);break}}static fromJSON(e){return new Uu(e.width,e.height,e.depth,e.segments,e.radius)}}function IE(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},a={},o=t[0].morphTargetsRelative,c=new jt;c.morphTargetsRelative=o;let l=0;for(let f=0;f<t.length;++f){const u=t[f];let h=0,d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==t[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,f),l+=p}}if(n){let f=0;const u=[];for(let h=0;h<t.length;++h){const d=t[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=t[h].attributes.position.count}c.setIndex(u)}for(const f in r){const u=Lg(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][h]);const p=Lg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}}return c}function Lg(t){let e,n,i,s=-1,r=0;for(let l=0;l<t.length;++l){const f=t[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=f.isInterleavedBufferAttribute?gi:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*n}const a=new e(r),o=new Ii(a,n,i);let c=0;for(let l=0;l<t.length;++l){const f=t[l];if(f.isInterleavedBufferAttribute){const u=c/n;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<n;p++){const x=f.getComponent(h,p);o.setComponent(h+u,p,x)}}else a.set(f.array,c);c+=f.count*n}return s!==void 0&&(o.gpuType=s),o}const NE=new Float64Array(1);new Int32Array(NE.buffer);const zt="#2a3a5c",Oe="#2b2c3d",br="#fff6e2",Pf="#b5763c",Ou="#eef1f6",Ri=[{id:"pip",name:"Pip",paint:"#ff3b3f"},{id:"scoop",name:"Scoop",paint:"#ff7fb5"},{id:"loaf",name:"Loaf",paint:"#ff9a3c"},{id:"posy",name:"Posy",paint:"#37c763"},{id:"nook",name:"Nook",paint:"#17b9c9"},{id:"tubby",name:"Tubby",paint:"#3f7bff"},{id:"clod",name:"Clod",paint:"#ff7a1f"},{id:"marlin",name:"Marlin",paint:"#1f8fff"},{id:"kettle",name:"Kettle",paint:"#6a55e8"},{id:"zip",name:"Zip",paint:"#ffc414"},{id:"duchess",name:"Duchess",paint:"#a63df0"}].map(t=>({...t,...ac[t.id]})),Ya=(t,e=0,n)=>new cp({vertexColors:!0,roughness:t,metalness:e,...n}),oc={solid:Ya(.86),paint:Ya(.62),glass:Ya(.25,.1),chrome:Ya(.55,.1),trim:Ya(.8),leaf:Ya(.85,0,{side:Ai}),glow:new Yt({vertexColors:!0})},nr={value:0};function Bx(t,{low:e=.82,high:n=3.2,sway:i=!1}={}){return t.onBeforeCompile=s=>{s.uniforms.uWind=nr,s.vertexShader=`varying vec3 vW; uniform float uWind;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vW = (modelMatrix * vec4(transformed, 1.)).xyz;
      ${i?"float lift = max(0., vW.y - .4); transformed.x += sin(uWind*1.3 + vW.x*.5 + vW.z*.7)*.012*lift; transformed.z += sin(uWind*1.7 + vW.x*.9)*.009*lift;":""}`),s.fragmentShader=`varying vec3 vW;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb = mix(diffuseColor.rgb * vec3(${e}, ${(e*.97).toFixed(3)}, ${(e*1.12).toFixed(3)}), diffuseColor.rgb, smoothstep(0., ${n.toFixed(1)}, vW.y));`)},t.customProgramCacheKey=()=>`${e},${n},${i}`,t}Bx(oc.solid);Bx(oc.leaf,{low:.7,high:4,sway:!0});const wd=new Map,Nn=(t,e)=>{if(!wd.has(t)){const n=e();wd.set(t,n.index?n.toNonIndexed():n)}return wd.get(t)};function cs(t){const e=t.index?t.toNonIndexed():t;return e.attributes.uv||e.setAttribute("uv",new St(new Float32Array(e.attributes.position.count*2),2)),e.computeVertexNormals(),e}const kx=["#1f5a4e","#28685a","#184a45","#6f8a35","#8da03c","#54742f","#e08a24","#f0a92e","#c9601f","#c99a3a"];class Mi{constructor(){yc(this,"parts",{solid:[],paint:[],glass:[],chrome:[],glow:[],trim:[],leaf:[]});yc(this,"car",!1);yc(this,"row",!1)}kind(e,n,i){return n?"glow":i||(this.car?e===zt?"glass":e===Ou?"chrome":e===Oe||e===Pf||this.row&&e!=="#ffffff"?"trim":"paint":kx.includes(e)?"leaf":"solid")}add(e,n,i,s,r,{rx:a=0,ry:o=0,rz:c=0,s:l=1,glow:f=!1,m:u=""}={}){const h=e.clone(),d=h.attributes.position.count,p=new ke(n),x=new Float32Array(d*3);for(let g=0;g<d;g++)p.toArray(x,g*3);h.setAttribute("color",new Ii(x,3));const m=Array.isArray(l)?new I(...l):new I(l,l,l);return h.applyMatrix4(new yt().compose(new I(i,s,r),new ls().setFromEuler(new Oi(a,o,c)),m)),this.parts[this.kind(n,f,u)].push(h),this}box(e,n,i,s,r,a,o,c=.25,l){return c=Math.min(c,e/2.05,n/2.05,i/2.05),this.add(Nn(`b${e},${n},${i},${c}`,()=>c<=.03?new us(e,n,i):new Uu(e,n,i,1,c)),s,r,a,o,l)}cyl(e,n,i,s,r,a,o,c){return this.add(Nn(`c${e},${n},${i}`,()=>new Gs(e,n,i,14)),s,r,a,o,c)}ball(e,n,i,s,r,a){return this.add(Nn(`s${e}`,()=>new Da(e,12,8)),n,i,s,r,a)}at(e,n,i,s,r,a){const o=Object.fromEntries(Object.entries(this.parts).map(([l,f])=>[l,f.length]));a(this);const c=new yt().compose(new I(e,n,i),new ls().setFromEuler(new Oi(0,s,0)),new I(r,r,r));for(const l in o)for(let f=o[l];f<this.parts[l].length;f++)this.parts[l][f].applyMatrix4(c);return this}build(){const e=new In;for(const[n,i]of Object.entries(oc)){if(!this.parts[n].length)continue;const s=new Zt(IE(this.parts[n]),i);s.castShadow=n!=="glow",s.receiveShadow=!0,e.add(s),this.parts[n].forEach(r=>r.dispose())}return e}}const oi=(t,e)=>Nn(`hull${t}`,()=>{const n=[],i=([l,f,u,h,d,p])=>[[f,h,l],[f,d-p,l],[u,d,l],[-u,d,l],[-f,d-p,l],[-f,h,l]],s=(...l)=>l.forEach(f=>n.push(...f)),r=e.map(i);for(let l=0;l+1<r.length;l++)for(let f=0;f<6;f++){const u=(f+1)%6,h=r[l],d=r[l+1];s(h[f],h[u],d[f]),s(h[u],d[u],d[f])}const a=r[0],o=r.at(-1);for(let l=1;l<5;l++)s(a[0],a[l+1],a[l]),s(o[0],o[l],o[l+1]);const c=new jt;return c.setAttribute("position",new St(n,3)),cs(c)});function tf(t,e,n,i,s){const r=new I(...e),a=new I(...n),o=new Gs(i,i,r.distanceTo(a),8).toNonIndexed();o.applyQuaternion(new ls().setFromUnitVectors(new I(0,1,0),a.clone().sub(r).normalize())),t.add(o,s,(r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2)}function Pr(t,e=.76,n=-1.16,i=1.14,s=.37,r=Ou){if(t.toy){t.toy.push([e,n,i,s,r]);return}for(const a of[-e,e])for(const o of[n,i]){const c=Math.sign(a),l=s>.45?.38:.27;s<.45&&t.cyl(s+.07,s+.07,.2,Oe,a-c*.01,s+.02,o,{rz:Math.PI/2}),t.cyl(s,s,l,Oe,a,s,o,{rz:Math.PI/2}).cyl(s*.86,s*.86,l+.05,Oe,a,s,o,{rz:Math.PI/2}).cyl(s*.56,s*.56,l+.09,r,a,s,o,{rz:Math.PI/2}).cyl(s*.2,s*.2,l+.13,Oe,a,s,o,{rz:Math.PI/2})}}function Jn(t,e,{hub:n,rolling:i=!0,arches:s=!0}={}){t.add(oi("body",[[-1.92,.8,.76,.34,.64,.05],[-1.84,.86,.79,.24,.72,.08],[-.86,.89,.79,.2,.9,.1],[1.5,.89,.8,.2,.98,.1],[1.84,.86,.79,.26,.95,.09],[1.92,.82,.77,.36,.86,.05]]),e,0,0,0),i&&Pr(t,.79,-1.16,1.14,.37,n);for(const r of[-1,1]){t.box(.4,.17,.06,"#fff3cf",r*.52,.55,-1.92,.01,{glow:!0}).box(.16,.1,.06,"#f08a24",r*.62,.38,-1.93,.01).box(.42,.17,.05,"#d92b22",r*.54,.7,1.92,.01).box(.1,.17,.055,"#f08a24",r*.27,.7,1.92,.01),t.box(.03,.15,2,Oe,r*.89,.36,0,.005).box(.3,.13,.12,Oe,r*.87,.95,-.62,.02);for(const a of[-.5,.45])t.box(.012,.42,.022,Oe,r*.888,.65,a,.003);if(t.box(.02,.04,.17,Oe,r*.89,.76,.28,.004),s)for(const a of[-1.16,1.14])t.box(.03,.12,1.02,Oe,r*.885,.8,a,.005)}t.box(.6,.13,.05,Oe,0,.55,-1.92,.01).box(1.66,.13,.14,Oe,0,.33,-1.92,.02).box(1.66,.14,.14,Oe,0,.4,1.92,.02).box(1.5,.25,.03,Oe,0,.7,1.905,.01).box(.4,.13,.04,"#f4f4ee",0,.7,1.935,.01)}function ni(t,e,n,[i,s,r,a],o=1.44){t.add(oi(`${e}G`,[[i,.74,.71,.84,.9,.03],[s,.74,.59,.84,o-.03,o-.95],[r,.74,.59,.84,o-.03,o-.95],[a,.74,.71,.84,.96,.03]]),zt,0,0,0).add(oi(`${e}R`,[[s-.05,.6,.55,o-.05,o+.02,.05],[r+.05,.6,.55,o-.05,o+.02,.05]]),n,0,0,0);for(const c of[-1,1])tf(t,[c*.73,.9,i],[c*.6,o-.03,s],.045,n),tf(t,[c*.745,.92,(s+r)/2+.1],[c*.6,o-.03,(s+r)/2+.1],.045,n),tf(t,[c*.73,.95,a],[c*.6,o-.03,r],.07,n);tf(t,[-.5,.96,i+.13],[.1,1,i+.17],.012,Oe)}const zx=(t,e,n=.2)=>ni(t,`cabin${n}`,e,[-1+n,-.36+n,.72+n,1.3+n]);function Dg(t,e,n,i,s=2){t.add(oi("boxLow",[[-1.92,.84,.82,.3,.8,.05],[-1.84,.88,.86,.22,1.06,.06],[1.86,.89,.86,.22,1.08,.06],[1.92,.86,.84,.34,1.04,.05]]),n,0,0,0),t.add(oi(`${e}Up`,[[-1.8,.85,.84,1.02,1.1,.03],[-1.36,.85,.74,1.02,s,s-1.15],[1.84,.85,.74,1.02,s+.02,s-1.15],[1.9,.83,.73,1.02,s-.04,s-1.15]]),i,0,0,0),Pr(t,.8);const r=Math.hypot(.44,s-1.1),a=Math.atan2(s-1.1,.44),o=Math.atan2(.11,s-1.15);t.box(1.42,.04,r*.76,zt,0,(s+1.1)/2+.03,-1.6,.01,{rx:-a}).box(1.68,.14,.14,Oe,0,.36,-1.92,.02).box(1.68,.14,.14,Oe,0,.38,1.92,.02).box(.4,.13,.03,"#f4f4ee",0,.6,1.93,.01).box(1.2,(s-1.15)*.6,.04,zt,0,(s+1.15)/2,1.89,.01).box(.02,.8,.03,Oe,0,.8,1.91,.004);for(const c of[-1,1])t.box(.3,.2,.06,"#fff3cf",c*.6,.66,-1.91,.01,{glow:!0}).box(.14,.1,.06,"#f08a24",c*.66,.5,-1.92,.01).box(.16,.36,.05,"#d92b22",c*.74,.8,1.91,.01).box(.26,.24,.1,Oe,c*.94,1.32,-1.42,.02).box(.02,.7,.022,Oe,c*.885,.72,-.35,.003).box(.02,.05,.17,Oe,c*.89,.92,-.55,.004);return(c,l,f,u,h=zt,d=.01)=>{for(const p of[-1,1])t.box(.04,f,l,h,p*(.85-.11*(u-1.15)/(s-1.15)+d),u,c,.008,{rz:p*o})}}const Rn=(t,e,n,i,s=0,r=3.6,a=.893)=>{for(const o of[-1,1])t.box(.014,i,r,e,o*a,n,s,.003)},nf=(t,e,n,i,s=.11)=>{for(const r of e)t.cyl(s*1.25,s*1.25,.1,Oe,r,n,i,{rx:Math.PI/2}).cyl(s,s,.08,"#fff3cf",r,n,i-.03,{rx:Math.PI/2,glow:!0})},Ed=(t,e,n=.37)=>{for(const i of[-1,1])for(const s of[-1.16,1.14])t.box(.12,.13,n*2.5,e,i*.91,n*2+.08,s,.02).box(.12,.3,.12,e,i*.91,n*2-.1,s-n*1.22,.02).box(.12,.3,.12,e,i*.91,n*2-.1,s+n*1.22,.02)},UE={pip:(t,e)=>{Jn(t,e),ni(t,"pip",e,[-.78,-.12,1,1.72],1.42);for(const n of[-.2,.2])t.box(.2,.012,.99,"#f4efe2",n,.818,-1.35,.004,{rx:-.183}).box(.2,.012,1.1,"#f4efe2",n,1.447,.44,.004);t.box(1.3,.05,.26,Oe,0,1.45,1.13,.01,{rx:-.12}).box(1.5,.05,.22,Oe,0,1.03,1.8,.01);for(const n of[-.6,.6])t.box(.06,.1,.12,Oe,n,.98,1.8,.01);Rn(t,"#f4efe2",.55,.1,0,2.5)},scoop:(t,e)=>{const n=Dg(t,"scoop",e,br,2.05);n(-.85,.6,.48,1.55),n(.6,1.7,.6,1.5,Oe),n(.6,1.56,.46,1.52,"#ffd98a",.02),Rn(t,"#ffffff",.86,.1);for(const i of[-1,1]){t.box(.24,.05,1.8,"#ffffff",i*.96,1.16,.6,.01);for(let s=0;s<7;s++)t.box(.44,.05,.27,s%2?"#ffffff":e,i*.98,1.88,-.21+s*.27,.01,{rz:-i*.45})}t.box(1,.1,1,e,0,2.1,.5,.02).add(Nn("cone6",()=>cs(new Gs(.34,.06,.62,8))),"#d99a4e",0,2.44,.5).ball(.36,"#f7a9c4",0,2.86,.5).ball(.25,"#fff6e6",0,3.18,.5).ball(.08,"#d92b22",0,3.45,.5)},loaf:(t,e)=>{Jn(t,e,{arches:!1}),ni(t,"loaf",e,[-.8,-.2,1.55,1.86],1.46),Rn(t,"#d9a869",.68,.28,.02,3.3),Rn(t,"#f0d9ae",.83,.04,.02,3.3,.896),Rn(t,"#f0d9ae",.53,.04,.02,3.3,.896);for(const n of[-.5,.5])t.box(.05,.07,1.75,Oe,n,1.52,.68,.01);for(const n of[.2,1.12]){t.box(1.1,.24,.8,Pf,0,1.66,n,.01).box(.98,.06,.68,"#5b3f2a",0,1.77,n,.01);for(let i=0;i<3;i++)t.box(.26,.24,.6,["#e3a45c","#d18a43","#eab56e"][i],-.32+i*.32,1.86,n,.1).box(.2,.03,.06,"#f6dba8",-.32+i*.32,1.975,n-.12,.01).box(.2,.03,.06,"#f6dba8",-.32+i*.32,1.975,n+.1,.01)}},posy:(t,e)=>{t.add(oi("posyCab",[[-1.92,.84,.82,.3,.8,.05],[-1.84,.88,.85,.22,1.04,.06],[-1.4,.88,.74,.22,1.84,.76],[-.62,.88,.74,.22,1.88,.8],[-.56,.86,.73,.24,1.84,.78]]),e,0,0,0),Pr(t,.8),t.box(1.4,.04,.68,zt,0,1.46,-1.64,.01,{rx:-1.07}).box(1.3,.44,.04,zt,0,1.52,-.56,.01).box(1.68,.14,.14,Oe,0,.36,-1.92,.02).box(1.5,.22,2.6,Oe,0,.5,.6,.02).box(1.68,.12,.1,Oe,0,.42,1.9,.02).box(.4,.13,.03,"#f4f4ee",0,.56,1.95,.01).box(1.3,.1,.04,br,0,.86,-1.89,.01);for(const i of[-1,1])t.box(.3,.2,.06,"#fff3cf",i*.6,.62,-1.91,.01,{glow:!0}).box(.04,.42,.56,zt,i*.82,1.46,-1.02,.01,{rz:i*.18}).box(.26,.24,.1,Oe,i*.94,1.3,-1.45,.02).box(.3,.12,.05,"#d92b22",i*.62,.62,1.93,.01).box(.05,.32,2.4,Pf,i*.87,.94,.7,.01).box(.06,.05,2.4,br,i*.87,1.12,.7,.01);t.box(1.78,.12,2.42,"#6b4a35",0,.74,.7,.01).box(1.7,.32,.05,Pf,0,.94,1.88,.01);const n=["#e8553f","#f5bd3b","#f29ab8","#f7f1e4","#9b78c9","#f08a24"];for(let i=0;i<15;i++){const s=(i%3-1)*.54,r=-.2+Math.floor(i/3)*.45,a=1.3+i*7%4*.07;t.box(.36,.24,.34,"#a9603a",s,.92,r,.02).add(o0(i%5),kx[3+i%3],s,1.12,r,{s:[.27,.2,.24],ry:i});for(let o=0;o<4;o++)t.add(o0(o),n[(i*5+i%2)%6],s+Math.cos(o*1.6+i)*.13,a+o%2*.06,r+Math.sin(o*1.6+i)*.12,{s:.1})}},nook:(t,e)=>{const n=Dg(t,"nook",e,br,1.92);n(-.92,.56,.44,1.5),n(.1,.95,.44,1.5),n(1.2,.9,.44,1.5);for(const i of[-.26,.46,.86,1.54])n(i,.14,.42,1.5,"#e8a03a",.022);Rn(t,"#f0a92e",.98,.07),Rn(t,br,.86,.05),t.box(1.24,.3,1.7,"#e8a03a",0,2.04,.65,.02).box(1.36,.1,1.95,br,0,2.26,.62,.02,{rx:.09}).box(.9,.24,.66,"#8f4a34",0,2.06,-.75,.03).box(.94,.05,.08,Oe,0,2.1,-.75,.01).cyl(.34,.34,.16,Oe,0,.86,1.98,{rx:Math.PI/2}).cyl(.25,.25,.18,br,0,.86,1.98,{rx:Math.PI/2})},tubby:(t,e)=>{Jn(t,e,{hub:"#f7f1e4"}),ni(t,"tubby","#f7f1e4",[-1.02,-.55,1.2,1.72],1.66),Ed(t,"#f7f1e4"),Rn(t,"#f7f1e4",.62,.12,0,1.4);for(const n of[-1.98,1.98]){t.box(1.86,.22,.2,Oe,0,.44,n,.06);for(const i of[-.42,.42])t.box(.1,.5,.1,"#8c909a",i,.66,n,.02);t.box(1.1,.08,.1,"#8c909a",0,.9,n,.02)}nf(t,[-.22,.22],.76,-2.02),t.box(.9,.2,1.1,e,0,1.78,.4,.05).box(.92,.03,1.12,Oe,0,1.76,.4,.01)},clod:(t,e)=>{t.at(0,.36,0,0,1,()=>{Jn(t,e,{rolling:!1}),ni(t,"clod",e,[-.78,-.28,.32,.5],1.5),Ed(t,Oe),Rn(t,"#6b4a35",.34,.16,0,3.5),Rn(t,"#f7e3b8",.7,.1,0,1.4),t.box(1.44,.06,1.16,"#2b2832",0,.99,1.22,.01);for(const n of[-1,1])t.box(.1,.12,1.24,e,n*.76,1.03,1.22,.01).cyl(.045,.045,.62,Oe,n*.62,1.28,.74);t.box(1.5,.12,.08,e,0,1.03,1.84,.01).box(1.34,.09,.09,Oe,0,1.6,.74,.02),nf(t,[-.45,-.15,.15,.45],1.72,.7,.1);for(let n=0;n<2;n++)t.box(.62,.36,.84,["#d9b04c","#c99a3a"][n],-.33+n*.66,1.16,1.3,.02).box(.64,.38,.05,"#8c6a2c",-.33+n*.66,1.16,1.3,.005);t.box(1.3,.34,.08,"#55505f",0,.62,-2,.02)}),Pr(t,.83,-1.16,1.14,.56,"#f0b63c"),t.box(1.2,.2,2.9,Oe,0,.56,0,.02)},marlin:(t,e)=>{Jn(t,e,{arches:!1}),ni(t,"marlin",e,[-.36,.2,.8,1.78],1.34),Rn(t,"#f4efe2",.72,.07,0,3.5),Rn(t,"#f08a24",.62,.06,0,3.5),t.box(.5,.07,1.1,Oe,0,.88,-1.05,.02,{rx:-.12}).box(.6,.012,.62,"#f4efe2",0,1.366,.5,.004).box(1.76,.2,.18,"#cfcdd2",0,.4,-1.98,.03).box(1.76,.2,.18,"#cfcdd2",0,.42,1.98,.03);for(const n of[-1,1]){t.box(.07,.3,.85,e,n*.78,1.08,1.45,.01,{rx:-.2}).box(.08,.05,.9,"#f4efe2",n*.78,1.23,1.43,.01,{rx:-.2});for(let i=0;i<3;i++)t.box(.02,.2,.05,Oe,n*.89,.66,-.66+i*.1,.004,{rx:.3})}nf(t,[-.2,.2],.56,-1.95,.09)},kettle:(t,e)=>{const n="#d9773a";Jn(t,e,{hub:n}),ni(t,"kettle",e,[-.74,-.16,1.36,1.74],1.46),Ed(t,e),Rn(t,n,.64,.14,0,1.4),t.box(.66,.2,.62,n,0,.93,-1.2,.03,{rx:-.1}).box(.54,.11,.04,Oe,0,.93,-1.52,.01).box(1.4,.07,.4,n,0,1.56,1.4,.01,{rx:-.16}),nf(t,[-.57,-.19,.19,.57],.78,-1.98,.13);for(const i of[-1,1])t.box(.06,.18,.2,Oe,i*.5,1.47,1.36,.01).cyl(.075,.075,.8,n,i*.92,1.22,.42).cyl(.1,.1,.14,"#e4e2dc",i*.92,1.66,.42).cyl(.06,.06,.01,Oe,i*.92,1.736,.42);t.box(.24,.012,1.4,n,0,1.487,.55,.004)},zip:(t,e)=>{t.add(oi("zip",[[-1.96,.8,.76,.26,.42,.04],[-1.84,.88,.8,.2,.5,.06],[-.5,.9,.78,.18,.86,.12],[1.3,.92,.8,.18,.96,.12],[1.86,.88,.8,.26,.94,.08],[1.93,.84,.78,.36,.88,.05]]),e,0,0,0),Pr(t,.8,-1.16,1.14,.37),ni(t,"zip",e,[-.72,.1,.62,1.3],1.22);for(let n=0;n<5;n++)t.box(1,.05,.1,Oe,0,1.17-n*.045,.86+n*.16,.01,{rx:.2});t.box(1.86,.06,.42,e,0,1.36,1.72,.01,{rx:-.1}).box(1.7,.1,.16,Oe,0,.27,-1.92,.02).box(1.5,.2,.03,Oe,0,.72,1.92,.01).box(.4,.13,.04,"#f4f4ee",0,.5,1.93,.01);for(const n of[-1,1])t.box(.07,.42,.3,Oe,n*.62,1.15,1.72,.01).box(.05,.22,.46,e,n*.93,1.36,1.72,.01).box(.36,.16,.2,e,n*.55,.72,-1.42,.02).box(.3,.11,.05,"#fff3cf",n*.55,.73,-1.53,.01,{glow:!0}).box(.4,.13,.05,"#d92b22",n*.52,.74,1.93,.01).box(.03,.2,.42,Oe,n*.905,.66,.42,.005).cyl(.08,.08,.16,"#cfcdd2",n*.24,.32,1.95,{rx:Math.PI/2});Rn(t,Oe,.36,.14,0,2,.905)},duchess:(t,e)=>{const n="#e6b34a";Jn(t,e,{hub:"#f7f1e4",arches:!1}),ni(t,"duchess",br,[-.5,-.12,1.16,1.44],1.52),Rn(t,n,.84,.045,0,3.6),Rn(t,n,.45,.05,0,3.4),t.box(.72,.5,.2,n,0,.74,-1.95,.02).box(.6,.38,.03,Oe,0,.74,-2.05,.01);for(let i=0;i<5;i++)t.box(.035,.38,.04,n,-.24+i*.12,.74,-2.06,.005);t.box(.16,.16,1.2,e,0,.86,-1.3,.03,{rx:-.06}).box(.06,.18,.1,n,0,1.04,-1.88,.01),t.box(1.8,.14,.18,n,0,.36,-1.98,.03).box(1.8,.14,.18,n,0,.42,1.98,.03).box(1,.16,.5,e,0,1.02,1.62,.05);for(const i of[-1,1])t.box(.2,.12,3.3,e,i*.72,.95,.05,.03).cyl(.012,.012,.4,n,i*.7,1.1,-1.5).box(.02,.13,.2,"#f7f1e4",i*.7,1.24,-1.4,.004)}},OE=[t=>{Jn(t,"#ffffff"),zx(t,"#ffffff",.12)},t=>{Jn(t,"#ffffff"),ni(t,"hatch","#ffffff",[-.72,-.12,1.4,1.8],1.5)},t=>{Jn(t,"#ffffff"),ni(t,"suv","#ffffff",[-.82,-.36,1.6,1.82],1.68);for(const e of[-.5,.5])t.box(.06,.07,1.8,Oe,e,1.74,.62,.01);t.cyl(.33,.33,.16,Oe,0,.98,1.98,{rx:Math.PI/2})},t=>{t.add(oi("van",[[-1.92,.82,.78,.32,.82,.06],[-1.84,.88,.82,.22,.98,.1],[-1.5,.89,.8,.2,1.12,.12],[-.95,.89,.74,.2,1.96,.7],[1.86,.89,.76,.22,2,.7],[1.92,.86,.74,.34,1.94,.7]]),"#ffffff",0,0,0),Pr(t,.8),t.box(1.4,.04,.86,zt,0,1.56,-1.24,.01,{rx:-.99}).box(1.66,.14,.12,Oe,0,.36,-1.92,.02).box(1.66,.14,.12,Oe,0,.38,1.94,.02).box(.7,.12,.05,Oe,0,.66,-1.92,.01).box(.42,.13,.03,"#f4f4ee",0,.62,1.94,.01).box(.02,1.3,.03,Oe,0,1.15,1.93,.004);for(const e of[-1,1])t.box(.04,.42,.66,zt,e*.855,1.42,-.52,.01).box(.02,1,.025,Oe,e*.89,.8,0,.004).box(.02,.1,3,Oe,e*.89,.42,0,.004).box(.34,.18,.06,"#fff3cf",e*.56,.66,-1.92,.01,{glow:!0}).box(.16,.36,.05,"#d92b22",e*.74,.92,1.92,.01).box(.14,.24,.1,Oe,e*1,1.28,-1,.02).box(.5,.4,.03,zt,e*.36,1.5,1.93,.01)},t=>{t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04),t.add(oi("cab",[[-2.6,1,.96,.42,1.42,.06],[-2.22,1.03,.92,.4,2.4,.4],[-1.05,1.03,.92,.4,2.46,.4]]),"#ffffff",0,0,0),t.box(1.72,.05,.92,zt,0,1.86,-2.4,.02,{rx:-1.24});for(const n of[-1,1])t.box(.03,.6,.72,zt,n*1.03,1.85,-1.65,.014).box(.3,.17,.06,"#fff7dc",n*.7,.86,-2.6,.02,{glow:!0}).box(.1,.42,.18,"#1d1f22",n*1.2,1.85,-2.25,.03).box(.24,.16,.05,"#a81c18",n*.86,.72,2.6,.02);t.box(2.2,2.35,3.55,"#e8e6df",0,2.05,.82,.02);for(let n=0;n<7;n++)for(const i of[-1,1])t.box(.03,2.2,.04,"#c4c2ba",i*1.11,2.05,-.8+n*.53,.004);for(const n of[-1,1])t.box(.05,.36,3.5,"#ffffff",n*1.115,2.55,.82,.01).box(.05,2.3,.05,"#8d8f92",n*1.09,2.05,2.6,.01);t.box(.03,2.2,.03,"#55585c",0,2.05,2.61,.005).box(2.25,.05,3.6,"#d5d3cb",0,3.24,.82,.02).box(2.1,.12,.1,"#2b2d30",0,.5,2.6,.02);for(const n of[-.92,.92])for(const i of[-1.75,.95,1.8])t.cyl(.46,.46,.3,Oe,n,.46,i,{rz:Math.PI/2}).cyl(.25,.25,.32,"#b9bdc0",n,.46,i,{rz:Math.PI/2})}],ou=1.02,FE=t=>{const e="#c98a45",n="#8a5a2a";t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04).add(oi("opencab",[[-2.6,1,.96,.42,1.42,.06],[-2.22,1.03,.92,.4,2.4,.4],[-1.25,1.03,.92,.4,2.46,.4]]),"#ffffff",0,0,0),t.box(1.72,.05,.92,zt,0,1.86,-2.4,.02,{rx:-1.24}).box(2.2,.2,3.7,"#a9744a",0,.9,.75,.02).box(2.2,.95,.12,"#ffffff",0,1.45,-1.04,.02).box(1.5,.5,.04,zt,0,2.05,-1.2,.01);for(const i of[-1,1]){t.box(.03,.6,.72,zt,i*1.03,1.85,-1.75,.014).box(.3,.17,.06,"#fff7dc",i*.7,.86,-2.6,.02,{glow:!0}).box(.1,.42,.18,"#1d1f22",i*1.2,1.85,-2.25,.03).box(.3,.2,.06,"#e0301f",i*.8,.68,2.6,.02).box(.09,.34,3.6,"#ffffff",i*1.07,1.16,.76,.02);for(const s of[-.9,.75,2.4])t.box(.1,.46,.12,"#2b2d30",i*1.09,1.12,s,.01)}t.box(1.3,1.16,.95,e,0,ou+.58,-.45,.04);for(const i of[.09,1.08])t.box(1.4,.15,1.05,n,0,ou+i,-.45,.02);for(const i of[-.92,.92])for(const s of[-1.75,.95,1.8])t.cyl(.46,.46,.3,Oe,i,.46,s,{rz:Math.PI/2}).cyl(.25,.25,.32,"#b9bdc0",i,.46,s,{rz:Math.PI/2})},pl=(t,e,n,i)=>t.cyl(i,i,.26,Oe,e,i,n,{rz:Math.PI/2}).cyl(i*.55,i*.55,.28,"#b9bdc0",e,i,n,{rz:Math.PI/2});function Td(t,e,n,i,s){t.box(2.2,i-.35,5.15,e,0,.35+(i-.35)/2,0,.12).box(2.05,.1,4.9,n,0,i+.03,0,.04);const r=i>3.4?[1.75,3.35]:[1.95];for(const a of r){for(const o of[-1,1])for(let c=0;c<5;c++)t.box(.05,.78,.82,zt,o*1.095,a,-1.95+c*.96,.01);t.box(1.9,.95,.05,zt,0,a+.02,-2.575,.01).box(1.7,.72,.05,zt,0,a+.05,2.575,.01)}if(s)for(const a of[-1,1])t.box(.03,.16,5,s,a*1.105,i>3.4?2.5:1.25,0,.005);for(const a of[-1,1])t.box(.34,.18,.06,"#fff7dc",a*.76,.75,-2.58,.02,{glow:!0}).box(.16,.36,.05,"#b3211b",a*.9,.9,2.58,.01).box(.08,.36,.16,Oe,a*1.2,2,-2.45,.02);t.box(2.2,.2,.1,Oe,0,.42,-2.56,.02).box(2.2,.2,.1,Oe,0,.42,2.56,.02);for(const a of[-.98,.98])for(const o of[-1.6,1.6])pl(t,a,o,.46)}const sf={doubledecker:t=>Td(t,"#b3161b","#c9c6be",4.3,"#e6dcc6"),citybus:t=>Td(t,"#e9ecec","#cfd4d6",2.95,"#2a7d6a"),bluebus:t=>Td(t,"#2459a6","#dfe4e6",2.95,"#f0c22e"),lorry:t=>{t.box(2,.24,5.1,"#2b2d30",0,.62,0,.04).box(2.1,1.95,1.35,"#d9791e",0,1.6,-1.9,.08).box(2.24,.5,1.1,"#1f7a55",0,2.75,-1.95,.08).box(1.8,.72,.05,zt,0,1.95,-2.59,.02).box(1.7,.34,.05,"#f0c22e",0,2.76,-2.52,.01),t.box(2.2,1.25,3.6,"#a8432b",0,1.45,.78,.03).box(2.05,.6,3.4,"#a88f63",0,2.2,.78,.25);for(let e=0;e<5;e++)for(const n of[-1,1])t.box(.05,1.05,.52,["#f0c22e","#1d6a9c","#1f7a55"][e%3],n*1.11,1.45,-.7+e*.74,.01);t.box(2.1,.9,.05,"#f0c22e",0,1.45,2.59,.01).box(1.5,.4,.06,"#1d6a9c",0,1.45,2.6,.01);for(const e of[-1,1]){t.box(.3,.2,.06,"#fff7dc",e*.7,.95,-2.59,.02,{glow:!0}).box(.03,.55,.7,zt,e*1.05,1.95,-1.9,.01).box(.24,.16,.05,"#a81c18",e*.86,.75,2.59,.02);for(const n of[-1.8,.9,1.75])pl(t,e*.92,n,.46)}},camper:t=>{t.box(2.1,.24,5.1,"#2b2d30",0,.55,0,.04).add(oi("camp",[[-2.58,.98,.94,.4,1.05,.06],[-1.95,1.02,.9,.38,2.1,.5],[-1.4,1.04,.95,.38,2.2,.4]]),"#ffffff",0,0,0).box(2.18,2.3,3.95,"#f1efe9",0,1.75,.6,.12).box(2.12,.62,1.1,"#f1efe9",0,2.55,-1.6,.12).box(1.7,.05,.95,zt,0,1.62,-2.3,.02,{rx:-1.03});for(const e of[-1,1]){t.box(.04,.2,3.9,"#c98a3c",e*1.09,1.2,.6,.01).box(.04,.09,3.9,"#2f6f8f",e*1.09,1.42,.6,.01).box(.05,.6,1,zt,e*1.09,2.05,.3,.01).box(.05,.5,.6,zt,e*1.09,2.1,1.7,.01).box(.3,.18,.06,"#fff7dc",e*.68,.8,-2.57,.02,{glow:!0}).box(.16,.36,.05,"#b3211b",e*.88,.95,2.58,.01);for(const n of[-1.7,1.5])pl(t,e*.95,n,.42)}t.box(1.1,.8,.05,zt,0,2.1,2.57,.01).box(1.2,.16,.7,"#d9d7d0",0,2.98,.9,.04)},micro:t=>t.at(0,0,0,0,.78,()=>{Jn(t,"#ffffff"),ni(t,"micro","#ffffff",[-.95,-.35,1.25,1.74],1.62)}),kei:t=>t.at(0,0,0,0,.78,()=>{Jn(t,"#ffffff"),ni(t,"kei","#ffffff",[-1.35,-.98,1.72,1.84],2.02)}),roadster:t=>t.at(0,0,0,0,.78,()=>{Jn(t,"#ffffff"),t.box(1.4,.1,1.5,"#6b4a34",0,.96,.45,.04).box(1.36,.36,.05,zt,0,1.14,-.42,.01,{rx:-.5});for(const e of[-.36,.36])t.box(.56,.5,.18,"#8a6244",e,1.15,.72,.06)}),rickshaw:t=>{const e="#e8b820",n="#1f6a45";t.box(1.3,.5,2.2,n,0,.62,.3,.12).add(oi("rick",[[-1.46,.28,.22,.3,.8,.05],[-1,.6,.55,.3,1.1,.08],[-.7,.66,.62,.3,1.12,.06]]),n,0,0,0).box(1.34,.12,2.1,e,0,1.92,.25,.05).box(1.3,.6,.1,e,0,1.6,1.28,.03).box(1.05,.62,.04,zt,0,1.48,-.84,.01,{rx:-.2}).box(1.1,.35,.5,"#2b2b2f",0,1,.8,.05);for(const i of[-1,1])t.box(.06,1,.06,e,i*.62,1.42,-.7,.01).box(.06,1,.06,e,i*.62,1.42,.35,.01).box(.12,.12,.05,"#d92b22",i*.5,.75,1.42,.01),pl(t,i*.6,.85,.27);pl(t,0,-1.1,.27),t.cyl(.11,.11,.06,"#fff3cf",0,.86,-1.48,{rx:Math.PI/2,glow:!0})},cab:t=>{Jn(t,"#15161a"),ni(t,"cab","#15161a",[-.86,-.42,1.3,1.76],1.72),t.box(.5,.15,.16,"#f2a922",0,1.8,-.2,.03,{glow:!0}),Rn(t,Ou,.56,.05)},supercar:t=>{t.add(oi("sup",[[-1.92,.84,.8,.24,.5,.04],[-1,.89,.8,.18,.78,.12],[.2,.89,.8,.18,.86,.12],[1.6,.89,.8,.2,.94,.12],[1.92,.86,.8,.34,.9,.08]]),"#ffffff",0,0,0).add(oi("supG",[[-.95,.7,.66,.74,.8,.03],[-.05,.7,.52,.76,1.14,.3],[.75,.7,.52,.8,1.14,.3],[1.5,.66,.6,.84,.94,.04]]),zt,0,0,0).box(1.6,.05,.3,Oe,0,1.12,1.78,.02).box(1.5,.12,.05,Oe,0,.5,1.93,.01),Pr(t,.8,-1.16,1.14,.38);for(const e of[-1,1])t.box(.42,.07,.05,"#f4f8ff",e*.55,.52,-1.86,.01,{glow:!0}).box(.5,.06,.05,"#ff3326",e*.52,.76,1.93,.01).box(.06,.2,.05,Oe,e*.6,1.02,1.78,.01)}},BE=["#f4f6fb","#ffd34d","#5b6b9a","#58b7f0","#ff6b5e","#8ad06a","#fff","#b48cf0","#ff9f4a","#7fd8d2","#4f86d9","#f49ac2"];function kE({big:t,small:e="micro",extra:n={},coats:i=BE,line:s="#f2efe6"}={},r=80){i=i.map(d=>{const p=new ke(d),x=p.getHSL({});return x.s<.14?x.l<.4?p.setHSL(.65,.22,.4):p:p.setHSL(x.h,Math.min(.92,x.s+.25),_t.clamp(x.l+.08,.42,.72))});const a=[...OE,sf[e],FE];sf[t]&&(a[4]=sf[t]);for(const d in n)a[d]=sf[n[d]];const o=new In,c=a.map(d=>{const p=new Mi;return p.car=p.row=!0,d(p),p.build().children.map(x=>{const m=new Cr(x.geometry,x.material,r);return m.castShadow=x.castShadow,m.receiveShadow=!0,m.frustumCulled=!1,m.count=0,x.material===oc.paint&&m.setColorAt(0,new ke("#fff")),o.add(m),m})}),l=new Cr(a0,mp(),r*2),f=new Cr(a0,new kr({map:YE(),color:s,transparent:!0,depthWrite:!1}),r*2),u=new bn,h=new ke;for(const d of[l,f])d.frustumCulled=!1,d.count=0,o.add(d);return f.receiveShadow=!0,f.renderOrder=1,l.renderOrder=2,{group:o,dispose(){c.flat().forEach(d=>{d.geometry.dispose(),d.dispose()}),l.dispose(),f.dispose(),f.material.dispose()},set(d){const p=c.map(()=>0);let x=0,m=0;u.scale.set(1,1,1);for(const g of d){m<r*2&&g.type!=="clear"&&(u.position.set(g.x,.028,-g.s),u.rotation.set(0,0,0),u.scale.set(4.5,1,pp+.16),u.updateMatrix(),f.setMatrixAt(m++,u.matrix));const _=g.car;if(!(!_||p[_.kind]>=r)){u.rotation.set(0,-_.yaw,0),u.position.set(_.x,.045,-_.s),u.scale.set(_.w*3.3,1,_.l*2.65),u.updateMatrix(),l.setMatrixAt(x++,u.matrix),u.position.y=_.y||0,_.roll&&u.rotation.set(_.roll*.6,-_.yaw,_.roll),u.scale.set(1,1,1),u.updateMatrix(),h.set(i[_.paint%i.length]);for(const M of c[_.kind])M.setMatrixAt(p[_.kind],u.matrix),M.instanceColor&&M.setColorAt(p[_.kind],h);p[_.kind]++}}c.forEach((g,_)=>g.forEach(M=>{M.count=p[_],M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0)})),l.count=x,f.count=m,l.instanceMatrix.needsUpdate=f.instanceMatrix.needsUpdate=!0}}}let zE;const mp=()=>zE||(zE=new Yt({transparent:!0,depthWrite:!1,map:$n(128,128,t=>{t.filter="blur(9px)",t.fillStyle="rgba(10,10,14,.62)",t.beginPath(),t.roundRect(30,22,68,84,16),t.fill()})}));let Ad,Hx;function Ur(){if(!Ad){const t=new Mi;t.car=!0;const e="#1c2f52";Jn(t,"#f2f3f3"),zx(t,"#f2f3f3",.12);for(const n of[-1,1])t.box(.03,.2,2.5,e,n*.89,.72,.05,.01).box(.034,.07,2.5,"#e2b63a",n*.89,.56,.05,.01);t.box(1.2,.05,.75,e,0,.965,-1.2,.02).box(1.12,.07,.24,"#202327",0,1.56,.3,.03).box(1.3,.3,.07,"#202327",0,.6,-1.98,.03),Ad=t.build(),Hx=new Uu(.46,.16,.24,2,.05)}return Vx(Ad.clone(),1.66,.3)}const Gx={on:!0};function Vx(t,e,n){const i=(o,c)=>{const l=new Zt(Hx,new Yt({color:o})),f=ei(new Yt({color:o,map:Fu().map,transparent:!0,blending:_a,depthWrite:!1,depthTest:!1,fog:!1,opacity:.7}),13,13,c*6,.09,n,!1);return l.position.set(c,e,n),f.renderOrder=4,t.add(l,f),[l,f]},s=i("#ff2a1f",-.3),r=i("#2f66ff",.3),a=ei(mp(),3,5,0,.045,0,!1);return a.renderOrder=2,t.add(a),t.userData.flash=o=>{for(const[c,l]of[[s,o],[r,!o]])c[0].material.color.setScalar(1).set(c===s?"#ff2a1f":"#2f66ff").multiplyScalar(l?1:.22),c[1].visible=l&&Gx.on},t.userData.dim=o=>{s[1].material.opacity=r[1].material.opacity=o},t.userData.flash(!0),t}const lu=Math.PI/2;let Rd;function Wx(){if(Ur(),!Rd){const e=new Mi,n="#20407c",i="#f2f5fb",s="#23283a";e.car=!0;for(const r of[-1,1])for(const a of[-1.45,.3,1.5])e.cyl(.56,.56,.42,"#23252e",r*.92,.56,a,{rz:lu,m:"trim"}).cyl(.28,.28,.46,"#ffffff",r*.92,.56,a,{rz:lu,m:"chrome"});e.box(1.9,.4,4.6,s,0,.72,0,.06,{m:"trim"}).box(2.1,1.75,3,n,0,1.75,.75,.16).box(2.14,.34,3.04,i,0,1.62,.75,.05).box(2.02,1.25,1.45,i,0,1.45,-1.5,.2).box(1.8,.5,.1,"#27385c",0,1.7,-2.21,.04,{rx:-.1,m:"glass"});for(const r of[-1,1])e.box(.06,.46,.75,"#27385c",r*1,1.7,-1.55,.02,{m:"glass"}).box(.34,.2,.06,"#fff3cf",r*.66,.98,-2.26,.01,{glow:!0}).box(.2,.9,.2,"#ffc414",r*.7,.8,-2.5,.04);e.box(2.3,.34,.24,"#ffc414",0,.62,-2.66,.08).box(2.3,.2,.2,"#ffc414",0,1.12,-2.62,.06).box(1.24,.1,.34,s,0,2.13,-1.35,.03),Rd=e.build()}return Vx(Rd.clone(),2.26,-1.35)}let Cd,Pd;function $x(){if(Ur(),!Cd){const s=new Mi,r="#f4f7ff",a="#24519e",o="#2a2f45";s.car=!0,s.ball(1.25,r,0,0,0,{s:[.95,.95,1.35],m:"paint"}).ball(1.12,"#79d4ff",0,.12,-.62,{s:[.92,.86,1.1],m:"glass"}).box(2.42,.34,2.1,a,0,-.3,.3,.16),s.cyl(.2,.42,3.2,r,0,.25,2.9,{rx:lu,m:"paint"}).box(.16,1.5,.8,a,0,.85,4.35,.07).box(1.5,.12,.5,a,0,.3,4.1,.05).cyl(.2,.26,.6,o,0,1.35,.1,{m:"trim"});for(const c of[-1,1]){s.cyl(.09,.09,3,o,c*.95,-1.55,0,{rx:lu,m:"trim"});for(const l of[-.7,.8])s.cyl(.07,.07,.8,o,c*.82,-1.2,l,{rz:c*.3,m:"trim"})}Cd=s.build(),Pd=new us(7.6,.07,.42)}const t=Cd.clone(),e=new kr({color:"#2a2f45"}),n=new In,i=new Zt(Pd,e);for(const s of[0,Math.PI/2]){const r=new Zt(Pd,e);r.rotation.y=s,r.castShadow=!0,n.add(r)}return n.position.set(0,1.72,.1),i.scale.set(.24,.8,.5),i.position.set(.2,.95,4.4),t.add(n,i),t.userData.spin=s=>{n.rotation.y=s,i.rotation.set(s*1.4,0,Math.PI/2)},t}function HE(){const t=new In,e=new Gs(.18,1.9,1,28,1,!0).translate(0,-.5,0),n=$n(4,128,r=>{const a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"#ffffff"),a.addColorStop(1,"#444444"),r.fillStyle=a,r.fillRect(0,0,4,128)}),i=new Zt(e,new Yt({map:n,transparent:!0,opacity:.3,blending:_a,depthWrite:!1,side:Ai,fog:!1})),s=ei(new Yt({transparent:!0,depthWrite:!1,fog:!1,map:$n(256,256,r=>{r.beginPath(),r.arc(128,128,118,0,7),r.fillStyle="#ffffff70",r.fill(),r.lineWidth=12,r.strokeStyle="#ffffff",r.stroke()})}),4.2,5.4,0,.1,0,!1);return i.renderOrder=6,s.renderOrder=3,t.add(i,s),t.userData={ray:i,spot:s},t}function GE([t,e,n]){const i=new In,s=[],r=Nn("flame",()=>{const o=new Da(.5,12,10),c=o.attributes.position;for(let l=0;l<c.count;l++){const f=c.getZ(l);f>0&&c.setXYZ(l,c.getX(l)*(1-f*1.5),c.getY(l)*(1-f*1.5),f*4.4)}return o.computeVertexNormals(),o});for(const o of[-.5,.5])[[t,1,1],[e,.72,.8],[n,.42,.56]].forEach(([c,l,f],u)=>{const h=new Zt(r,new Yt({color:c,fog:!1,transparent:!0,depthWrite:!1,opacity:[.62,.85,1][u]}));h.position.set(o,.72+u*.05,1.95+u*.05),h.renderOrder=7+u,i.add(h),s.push({m:h,w:l,l:f,at:o*3+u*1.7})});const a=ei(new Yt({color:e,map:Fu().map,transparent:!0,blending:_a,depthWrite:!1,fog:!1}),9,13,0,.08,.6,!1);return a.renderOrder=4,a.material.color.multiplyScalar(1.6),i.add(a),i.userData.burn=(o,c)=>{for(const l of s){const f=.86+.14*Math.sin(o*31+l.at*5)+.12*Math.sin(o*47+l.at);l.m.scale.set(l.w*c*1.25,l.w*c*1.2,l.l*c*f*1.6),l.m.rotation.y=.07*Math.sin(o*23+l.at)}a.material.opacity=c*.9},i.userData.burn(0,1),i}function VE(){const t=new Mi;for(const i of[-1,1])t.cyl(.07,.07,3.1,"#ffffff",i*4.75,1.55,0,{glow:!0}).ball(.16,"#ffc414",i*4.75,3.15,0,{glow:!0}).box(1.5,.92,.07,"#ff3b6b",i*4.75+.8,2.58,0,.03,{glow:!0}).box(1.52,.2,.09,"#ffffff",i*4.75+.8,2.58,0,.02,{glow:!0});const e=t.build(),n=ei(new Yt({color:"#ff3b6b",transparent:!0,opacity:.85,depthWrite:!1}),8.4,.5,0,.05,0,!1);return n.renderOrder=1,e.add(n),e}const Ld=new Map;function ql(t,e){const n=t+e;if(!Ld.has(n)){const i=new Mi;i.car=!0,i.toy=[],i.at(0,0,0,0,1,()=>UE[t](i,e));const s=i.toy.map(([c,l,f,u,h])=>[c+.09,l,f,Math.max(.5,u),h===Ou?"#ffffff":h]);i.toy=null;const r=t==="clod"?0:.2;for(const c of Object.values(i.parts))for(const l of c)l.translate(0,r,0);for(const c of s)Pr(i,...c);i.box(1.1,.16,2.8,"#4a4f6a",0,.42,0,.03,{m:"trim"});const a=i.build(),o=ei(mp(),3,5,0,.045,0,!1);o.renderOrder=2,a.add(o),Ld.set(n,a)}return Ld.get(n).clone()}function $n(t,e,n){const i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);const s=new ox(i);return s.colorSpace=si,s.anisotropy=8,s}let WE,$E;const XE=()=>WE||(WE=new kr({map:$n(128,128,t=>{t.fillStyle="#eceae4",t.fillRect(0,0,128,128),t.fillStyle="#2b62a8",t.fillRect(9,9,110,110),t.fillStyle="#eef2f4",t.font='900 104px "Overpass", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("P",64,70)})})),Fu=()=>$E||($E=new Yt({color:"#b4b9cc",transparent:!0,blending:_a,depthWrite:!1,fog:!1,map:$n(128,128,t=>{const e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#a08560"),e.addColorStop(.4,"#4a3d2e"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,128,128)})})),a0=new pr(1,1).rotateX(-Math.PI/2),ei=(t,e,n,i,s,r,a=!0)=>{const o=new Zt(a0,t);return o.scale.set(e,1,n),o.position.set(i,s,r),o.receiveShadow=a,o},o0=t=>Nn(`rock${t}`,()=>{const e=new Da(1,14,9),n=e.attributes.position;for(let i=0;i<n.count;i++){const s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=1+.17*Math.sin(s*3.1+t*2)*Math.cos(a*2.7+t)+.1*Math.sin(r*5+t*3+s*4)+.06*Math.cos(a*9+s*7);n.setXYZ(i,Math.round(s*o*9)/9*.35+s*o*.65,r*o*.78,Math.round(a*o*9)/9*.35+a*o*.65)}return e.computeVertexNormals(),e});let qE;const YE=()=>qE||(qE=KE((t,e,n)=>{t.strokeStyle="#ffffff",t.lineWidth=19,t.strokeRect(10,10,e-20,n-20)},13,.16));function KE(t,e,n){return $n(512,896,r=>{const a=_i(e);t(r,512,896),r.globalCompositeOperation="destination-out";for(let o=0;o<900*n;o++){r.strokeStyle=`rgba(0,0,0,${.12+a()*.5})`,r.lineWidth=.6+a()*1.7;const c=a()*512,l=a()*896,f=14+a()*110;r.beginPath(),r.moveTo(c,l),r.lineTo(c+(a()-.5)*4,l+f),r.stroke()}for(let o=0;o<46*n;o++){const c=a()*512,l=a()*896,f=10+a()*46;for(let u=0;u<34;u++){const h=a()*6.3,d=a()*f;r.fillStyle=`rgba(0,0,0,${a()*.6})`,r.beginPath(),r.ellipse(c+Math.cos(h)*d*1.6,l+Math.sin(h)*d*.6,1+a()*5,.8+a()*2,0,0,7),r.fill()}}r.globalCompositeOperation="source-over"})}let rf,Ig;function JE(){if(!rf){const t=new Mi,e="#d2601f",n="#e9e6dd",i=(r,a,o)=>{const l=(o-a)/7;for(const f of[.55,.98])for(let u=0;u<7;u++)t.box(l,.24,.07,u%2?n:"#b3271d",a+l*(u+.5),f,r,.01);for(const f of[a+.15,o-.15])t.box(.09,1.25,.09,"#6d7072",f,.62,r,.01).box(.3,.1,.8,"#33363a",f,.05,r,.02)};i(2.45,-1.15,1.15),i(-2.45,-1.15,1.15),t.box(1.7,.02,2.3,"#15110e",0,.035,.1,.004);for(let r=0;r<4;r++)t.box(.32,.08,1.9,["#9b8468","#8a7359","#a99275","#7f6a53"][r],.55+r%2*.12,.1+r*.085,-1.15,.01,{ry:1.45+r*.07});for(let r=0;r<9;r++)t.add(o0(r%5),["#a08d72","#8d7b62"][r%2],-.75+r%3*.2,.08+r%2*.1,1.35+Math.floor(r/3)*.2,{s:.24});for(const[r,a]of[[-1.05,1.5],[-1.05,-.2],[-1.05,-1.7],[1.05,1.1],[1.05,-.6]])t.box(.46,.05,.46,"#2b2b2c",r,.03,a,.02).cyl(.045,.19,.68,e,r,.38,a).cyl(.09,.125,.15,n,r,.44,a);rf=t.build(),Ig=new kr({map:$n(384,288,r=>{r.fillStyle="#1b1b1b",r.fillRect(0,0,384,288),r.fillStyle="#f0a81c",r.beginPath(),r.roundRect(9,9,366,270,14),r.fill(),r.fillStyle="#161616",r.textAlign="center",r.textBaseline="middle",r.font='900 98px "Overpass", Arial',r.fillText("WORK IN",192,96,330),r.fillText("PROGRESS",192,204,330)})});const s=new Zt(new us(2.3,1.7,.06),Ig);s.position.set(0,1.7,2.3),s.rotation.x=-.6,s.castShadow=!0,rf.add(s)}return rf.clone()}let Dd;function ZE(){if(!Dd){const t=new Mi,e=new rc,n=Math.atan(.95/5.2),i=(r,a=0)=>.95*(2.6-r)/5.2+a;e.moveTo(0,0),e.lineTo(5.2,0),e.lineTo(5.2,.95),e.lineTo(0,0);const s=new Io(e,{depth:3.3,bevelEnabled:!1});s.translate(-2.6,0,-1.65),s.rotateY(Math.PI/2),t.add(s,"#ffb81f",0,.01,0);for(const r of[-1,1])for(let a=0;a<6;a++)t.box(.3,.05,.84,a%2?"#f7f4ea":"#e23b2e",r*1.52,i(2.1-a*.85,.035),2.1-a*.85,.01,{rx:n});for(let r=0;r<3;r++)for(const a of[-1,1])t.box(1.15,.05,.36,"#ffffff",a*.44,i(1.5-r*1.45,.045),1.5-r*1.45,.01,{rx:n,ry:-a*.62,glow:!0});Dd=t.build()}return Dd.clone()}let Id;function QE(){if(!Id){const t=new Mi,e="#ff7a2f",n="#c94f12",i="#fff3d6",s="#2a2f45";t.box(2.5,2.2,4.4,e,0,1.15,0,.06);for(let r=-1.7;r<=1.71;r+=.68)t.box(2.62,1.7,.26,n,0,1.15,r,.03);for(const r of[.12,2.2])for(const a of[-1.22,1.22])t.box(.2,.2,4.5,s,a,r,0,.03);for(const r of[-1.2,1.2])for(const a of[-2.17,2.17])t.box(.22,2.25,.2,s,r,1.15,a,.03);t.box(1.5,.05,2.6,i,0,2.27,0,.02).box(.42,.06,1.9,e,0,2.29,0,.02),Id=t.build()}return Id.clone()}let jo;const l0=1.4,jE=2.25;function eT(){if(!jo){const t=new kr({color:"#2a2f45"}),e=new I(0,1,0);jo=new In;for(const i of[-1.1,1.1])for(const s of[-2,2]){const r=new I(i,-l0,s),a=r.length(),o=new Zt(new Gs(.05,.05,a,5),t);o.position.copy(r).multiplyScalar(.5),o.quaternion.setFromUnitVectors(e,r.normalize().negate()),jo.add(o)}const n=new Zt(new us(.34,.34,.34),t);jo.add(n)}return jo.clone()}function tT(){const t=new In,e=ei(new Yt({color:"#ff2a3c",transparent:!0,depthWrite:!1,fog:!1,map:$n(192,288,i=>{i.fillStyle="#ffffff55",i.beginPath(),i.roundRect(8,8,176,272,22),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=15,i.stroke(),i.lineCap="round",i.beginPath(),i.moveTo(56,92),i.lineTo(136,196),i.moveTo(136,92),i.lineTo(56,196),i.stroke()})}),3.6,6,0,.06,0,!1),n=ei(new Yt({color:"#0d0f1f",transparent:!0,depthWrite:!1,fog:!1,opacity:0}),2.6,4.5,0,.07,0,!1);return e.renderOrder=3,n.renderOrder=4,t.add(n,e),t.userData={frame:e,shade:n},t}function nT(){const t=new Mi;return t.cyl(.17,.17,1.5,"#f4f7ff",0,0,0,{rx:Math.PI/2}).ball(.2,"#ff3b4a",0,0,-.8,{s:[.9,.9,1.5]}).box(.8,.06,.4,"#ff3b4a",0,0,.6,.02).box(.06,.8,.4,"#ff3b4a",0,0,.6,.02),t.build()}let Nd;function iT(){if(!Nd){const t=new Mi,e="#c98a45",n="#8a5a2a";t.box(1.35,1.2,1.35,e,0,.62,0,.04);for(const i of[.1,1.14])for(const s of[-.66,.66])t.box(1.46,.17,.12,n,0,i,s,.02).box(.12,.17,1.46,n,s,i,0,.02);for(const i of[-.7,.7])t.box(.14,1.36,.06,n,0,.62,i,.01,{rz:.72}).box(.06,1.36,.14,n,i,.62,0,.01,{rx:.72});Nd=t.build()}return Nd.clone()}function sT(){const t=document.createElement("canvas");t.width=64,t.height=128;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,128);for(let r=0;r<=12;r++)n.addColorStop(r/12,`rgba(255,255,255,${(.42+.26*Math.cos(r/6*Math.PI)).toFixed(3)})`);e.fillStyle=n,e.fillRect(0,0,64,128),e.fillStyle="#ffffff",e.fillRect(0,0,5,128),e.fillRect(59,0,5,128);const i=new ox(t);i.wrapT=kl,i.colorSpace=si;const s=ei(new Yt({color:"#3dff7c",map:i,transparent:!0,depthWrite:!1,fog:!1,opacity:0}),3.3,1,0,.05,0,!1);return s.renderOrder=2,s}let rT;const Xx=()=>rT||(rT=new Yt({transparent:!0,depthWrite:!1,fog:!1,map:$n(192,288,t=>{t.fillStyle="#12b8ff66",t.beginPath(),t.roundRect(4,4,184,280,26),t.fill(),t.lineJoin="round";for(let e=0;e<3;e++){const n=92+e*82;t.beginPath(),t.moveTo(30,n),t.lineTo(96,n-62),t.lineTo(162,n),t.lineTo(162,n+26),t.lineTo(96,n-34),t.lineTo(30,n+26),t.closePath(),t.fillStyle="#eaffff",t.fill()}})}));function aT(){const t=new In,e=ei(Xx(),3.1,4.9,0,.05,0,!1);return e.renderOrder=3,t.add(e),t}function oT(t){const r=new op([[0,-.11000000000000001],[.47,-.11000000000000001],[.47,-.17],[.72,-.17],[.72,.17],[.47,.17],[.47,.11000000000000001],[0,.11000000000000001]].flatMap(([p,x],m,g)=>m&&m<g.length-1?[new de(p,x),new de(p,x)]:[new de(p,x)]),40).toNonIndexed().rotateX(Math.PI/2);r.computeVertexNormals();const a=r.attributes.position,o=new Float32Array(a.count*3),c=new ke;for(let p=0;p<a.count;p+=3){const x=Math.abs(r.attributes.normal.getZ(p))>.5,m=Math.max(...[0,1,2].map(g=>Math.hypot(a.getX(p+g),a.getY(p+g))));c.set(x?m>.47+.02?"#ffe04a":"#ffbe2b":"#e8961f");for(let g=0;g<3;g++)c.toArray(o,(p+g)*3)}r.setAttribute("color",new Ii(o,3));const l=new Gs(.72+.075,.72+.075,.17*2+.13,40).toNonIndexed().rotateX(Math.PI/2),f=new jt,u=a.count,h=l.attributes.position.count;for(const p of["position","normal","color"]){const x=new Float32Array((u+h)*3);x.set(r.attributes[p].array),l.attributes[p]&&x.set(l.attributes[p].array,u*3),f.setAttribute(p,new Ii(x,3))}f.addGroup(0,u,0),f.addGroup(u,h,1);const d=new Cr(f,[new kr({vertexColors:!0,emissive:"#ffc414",emissiveIntensity:.3,side:Ai}),new Yt({color:"#1f2340",side:Vn})],t);return d.castShadow=!0,d.frustumCulled=!1,d.count=0,d}const Lr=[{id:"miami",city:"Miami",country:"USA",flag:"us",looks:["day clear","sunset clear","night clear","day rain"]},{id:"tokyo",city:"Tokyo",country:"Japan",flag:"jp",looks:["night clear","night rain","day clear","sunset clear"]},{id:"paris",city:"Paris",country:"France",flag:"fr",looks:["sunset clear","day clear","night clear","day rain"]},{id:"alps",city:"Alpine Village",country:"Switzerland",flag:"ch",looks:["day snow","day clear","sunset clear","night snow"]},{id:"dubai",city:"Dubai",country:"UAE",flag:"ae",looks:["day clear","sunset clear","night clear","day haze"]},{id:"rome",city:"Rome",country:"Italy",flag:"it",looks:["sunset clear","day clear","night clear"]},{id:"london",city:"London",country:"UK",flag:"gb",looks:["day rain","day haze","night rain","sunset clear"]},{id:"sydney",city:"Sydney",country:"Australia",flag:"au",looks:["day clear","sunset clear","night clear"]},{id:"singapore",city:"Singapore",country:"Singapore",flag:"sg",looks:["night clear","day clear","day rain","sunset clear"]},{id:"mumbai",city:"Mumbai",country:"India",flag:"in",looks:["day haze","day rain","sunset clear","night clear"]},{id:"amsterdam",city:"Amsterdam",country:"Netherlands",flag:"nl",looks:["day clear","sunset clear","day rain","night clear"]},{id:"santorini",city:"Santorini",country:"Greece",flag:"gr",looks:["day clear","sunset clear","night clear"]},{id:"vancouver",city:"Vancouver",country:"Canada",flag:"ca",looks:["day haze","sunset clear","day rain","night snow"]},{id:"rio",city:"Rio de Janeiro",country:"Brazil",flag:"br",looks:["sunset clear","day clear","night clear","day rain"]},{id:"norway",city:"Fjord Village",country:"Norway",flag:"no",looks:["day clear","night clear","sunset clear","day snow"]}],ts={targets:[50,75,100,125,150,175,200,225,250,275,300,325,350,375,400],endless:{gain:200,span:12,round:25},parks:{first:3,most:10.5,over:14},usualPay:{first:27,most:36},stay:{first:3,more:1,again:[5,10]},chase:{every:3,again:2},rest:6},Or=Lr.length,Bu=2027,gp=(t,e)=>(Math.imul(t^1540483477,2654435761)^Math.imul(e+2135587861,2246822507))>>>0,qx=(t,e)=>1+gp(t,e)%1e6;function Yx(t){const e=ts.targets,n=ts.endless;return t<=e.length?e[t-1]:Math.ceil((e.at(-1)+n.gain*Math.log(1+(t-e.length)/n.span))/n.round)*n.round}const lT=t=>ts.parks.first+(ts.parks.most-ts.parks.first)*(1-Math.exp(-(t-1)/ts.parks.over));function cT(t){const e=ts.usualPay;return Yx(t)/(lT(t)*(e.first+(e.most-e.first)*TE(t)))}const Ud=new Map;function fT(t,e){Ud.has(t)||Ud.set(t,{stops:[],last:Lr.map(()=>0),looks:Lr.map(()=>-1)});const n=Ud.get(t);for(;n.stops.length<e;){const i=n.stops.length+1,s=_i(gp(t,i*31+7));let r=i-1;if(i>Or){const l=n.last.map(u=>i-u>ts.rest?(i-u)**2:0);let f=s()*l.reduce((u,h)=>u+h);r=l.findIndex(u=>(f-=u)<0),r<0&&(r=l.indexOf(Math.max(...l)))}const a=Lr[r].looks,o=n.looks[r],c=o<0?0:(o+1+Math.floor(s()*(a.length-1)))%a.length;n.last[r]=i,n.looks[r]=(c+c0(i)-1)%a.length,n.stops.push([r,c])}return n.stops[e-1]}const el=[];function xp(t){for(;el.length<t;){const e=el.length+1,n=el.at(-1),i=ts.stay,[s,r]=i.again,a=e<=Or?i.first+(e-1)*i.more:s+Math.floor(_i(gp(Bu,e*97+3))()*(r-s+1));el.push({from:n?n.from+n.size:1,size:a,every:e<=Or?ts.chase.every:ts.chase.again,big:n?n.big+Kx(n):0})}return el[t-1]}const Kx=({size:t,every:e})=>Math.floor((t-2)/e)+1,c0=t=>xp(t).size,Ar=t=>xp(t).from;function Jx(t){let e=16;for(;Ar(e)<=t;)e*=2;let n=1;for(;e-n>1;){const i=n+e>>1;Ar(i)<=t?n=i:e=i}return n}const uT=t=>/^(U|Neth)/.test(t)?`the ${t}`:t;Ar(Or+1)-1;function Zx(t,e=Bu){const n=Jx(t),{from:i,size:s,every:r,big:a}=xp(n),o=t-i+1,c=s-o,[l,f]=fT(e,n),u=Lr[l],[h,d]=u.looks[(f+o-1)%u.looks.length].split(" ");return{level:t,stop:n,part:o,size:s,last:!c,lap:Math.ceil(n/Or),chase:c%r===0&&o>1?a+Kx({size:s,every:r})-c/r:0,place:u,time:h,weather:d,target:Yx(t),scale:cT(t),seed:qx(e,t)}}const oe=(t,e,n,i,s=.67,r={})=>({id:t,road:e,d:n,from:i,pace:s,...r}),af={convoy:!0},Ng={barrier:!0},ro=[oe("stagger","a.bb",1,1),oe("pair-stagger","aa.bb",1.2,1),oe("stagger-pair","aab.a",1.4,1),oe("three-step","a.b.aa",1.8,1),oe("pairs","aa.bb.aa",1.6,1),oe("pairs-and-one","aa.b.aab",2.1,1),oe("wide-zigzag","a.b.a.bb",2.4,2),oe("quick-step","ab",2.2,2),oe("swap-row","ab.bb",2.6,2),oe("tight-pairs","aabb",2.8,3),oe("zigzag","aba",3.3,3),oe("zigzag-hold","ab.aab",3.6,4),oe("pairs-chain","aabbaa",3.9,5),oe("zigzag-four","abab",4.4,6),oe("late-double","aab.ab",4.1,5),oe("row-zigzag","aababb",5,8),oe("zigzag-five","ababa",5.6,11),oe("syncopated","abaabab",6.2,15),oe("zigzag-rows","aabbabab",6.8,20),oe("zigzag-seven","abababa",7.6,28),oe("zigzag-nine","ababababa",8.8,50),oe("truck","A.b",1.7,2,.57),oe("truck-then-cars","A.bb",2.1,2,.57),oe("truck-tail","aA.b",2.5,3,.57),oe("truck-swap","Aba",3.4,4,.59),oe("car-truck-car","aBa",3.8,5,.59),oe("convoy","AA.bb",3,4,.57),oe("two-trucks","AB",3.6,6,.57),oe("truck-zigzag","AbAb",5.2,11,.59),oe("heavy-zigzag","ABA",5.8,15,.57),oe("long-haul","aAbBaAb",7,26,.59),oe("roadworks","x.bb",2.4,4),oe("long-closure","xx.bbb",2.9,5),oe("works-after-car","bx.b",3.5,6),oe("works-swap","xbb",4,8),oe("works-truck","xBb",4.2,9,.59),oe("works-weave","xb.x",5,13),oe("works-chicane","xy",5.7,17),oe("works-gauntlet","abxbbb",6.5,24),oe("double-chicane","xyx",7.7,38),oe("lane-changer","c.a",3.2,7,.6),oe("changer-then-cars","c.aa",3.6,8,.6),oe("car-then-changer","ab...c",4.3,10,.6),oe("two-changers","c.d",5,14,.6),oe("changer-swap","cab",5.4,16,.6),oe("changer-row","bb...ca",5.7,18,.6),oe("changer-truck","cAb",6.1,22,.6),oe("changer-zigzag","caba",6.9,30,.6),oe("changer-chain","cd",7.2,36,.6),oe("changer-works","cx",6.5,28,.6),oe("fast-stagger","a.bb",2.7,6,.7),oe("fast-swap","aba",4.6,10,.7),oe("fast-row","aabba",5,13,.7),oe("fast-weave","ababa",7.3,32,.7),oe("slow-stagger","a.b.a",2.9,6,.49),oe("slow-zigzag","abab",5.3,14,.49),oe("slow-rush","ababab",7.4,34,.49),oe("convoy-pass","aaa.b",2.3,3,.67,af),oe("two-convoys","aaa.bbb",3.2,3,.67,af),oe("convoy-weave","aabbaa",5.1,12,.68,af),oe("convoy-gap","aaabaabb",7.1,30,.68,af),oe("braker","e.b",2.6,5),oe("car-then-braker","be.b",3.7,7),oe("two-brakers","e.f",4.8,11),oe("braker-weave","beb",5.6,17),oe("braker-rush","babe",7,30),oe("all-brakes","efe",8.3,48),oe("boost","!a.bb",2.8,6),oe("boost-weave","!aba",4.5,10),oe("boost-rows","!aabbab",6.2,22),oe("boost-brake","!abe",7.3,36),oe("boost-rush","!ababab",8,44),oe("ramp","r",3,5),oe("swap-ramp","b.r",4,8),oe("ramp-weave","rab",5.2,15),oe("barrier-ramp","br",6,20,.67,Ng),oe("double-ramp","r.s",5.6,17),oe("ramp-swap-ramp","r.sb",6.4,24,.67,Ng),oe("stunt-run","rs.b",7.4,36),oe("triple-ramp","r.s.r",8.4,50),oe("merger","m.b",3.2,9),oe("car-then-merger","bm",4.2,11),oe("merger-weave","mba",5.3,18),oe("two-mergers","m.n",6,24),oe("merger-rush","mbab",7.2,34),oe("hidden-works","h",3.6,10),oe("hidden-then-car","h.a",4.6,13),oe("car-then-hidden","bh",5.4,19),oe("hidden-weave","hab",6.5,28,.5),oe("hidden-then-merger","h.n",7.6,42),oe("cargo","u.b",3.9,11),oe("cargo-weave","u.ba",5,16,.46),oe("car-then-cargo","bu.b",5.8,23),oe("cargo-chain","bb.u.b",7.3,38),oe("brake-then-ramp","e.s",6,27),oe("merge-then-ramp","m.s",6.8,33),oe("ramp-then-works","rb.x",6.9,35),oe("cargo-then-changer","u.c",7.5,40,.46),oe("merge-and-brake","mbe",7.7,45),oe("ramp-then-boost","r!aba",8.2,52),oe("hidden-and-brake","f.h",8.4,56),oe("cargo-and-merge","u.n",8.1,54),oe("everything","mbu.be",9.2,75),oe("rush-hour","abAbaBab",7.8,36,.61),oe("gridlock","aAbBabAb",8.3,45,.61),oe("works-rush","abababx",8.5,50),oe("grand-tour","ab...cabab",8.7,60,.6),oe("no-rest","ababAbabab",9.3,80,.61),oe("storm","aBabAbabx",9.8,110,.61)],As={trucks:{from:2,has:/[ABut]/},convoys:{from:3,has:null},roadworks:{from:4,has:/[xyhi]/},boosts:{from:7,has:/!/},brakers:{from:6,has:/[ef]/},changers:{from:8,has:/[cd]/},ramps:{from:5,has:/[rs]/},mergers:{from:9,has:/[mn]/},hidden:{from:10,has:/[hi]/},cargo:{from:11,has:/[ut]/}},ml=t=>Object.keys(As).filter(e=>{var n;return(n=As[e].has)==null?void 0:n.test(t.road)});for(const t of ro)t.from=Math.max(t.from,t.convoy?As.convoys.from:0,...ml(t).map(e=>As[e].from));const gt={fever:{close:.08,coins:1.6,dodge:.2,secs:5,times:2,smash:2},ram:{from:4,more:16,every:8,most:6,start:.3,apart:4.5,lead:.28,slack:.26,closing:12,wide:1.3,hits:2,look:1.9,commit:.9,nice:1.2,perfect:.45},light:{from:.1,wide:1.6,react:.36,speed:8,fill:[1.7,1.3],boxed:.35,cap:.65,room:.8,over:30,drain:1.9,alarm:.6,bored:.3,rest:2.4,come:.9,soft:{15:1,27:.5,39:.2},ease:{fill:1.4,react:.3,speed:-2.5,drain:-.7,rest:1.4}},drop:{from:.14,every:[4.6,3.2],over:30,lock:1.15,react:.42,gap:1.3,land:.74,l:2.2,wide:1.8,nice:.75,perfect:.36,pay:3},crowd:[0,.34,.68],stars:{coins:.85,close:[.16,.36],smash:[2,5],over:60,plain:3,pay:25}},Ug=["searchlight","truck","airdrop","roadblock"],Qx=3;function jx(t){const e=t>Qx&&Zx(t).chase;return e?Ug[(e-1)%Ug.length]:null}const dT=(t,e)=>gt.light.soft[t]===1?0:Math.max(e==="truck"?3:0,t<gt.ram.from?0:Math.min(gt.ram.most,1+Math.max(0,1+Math.floor((t-gt.ram.more)/gt.ram.every)))+(e==="truck"?2:0));function hT(t,e,n,i,s){const r=dT(t,s),a=e.v,o=gt.ram,c=n.filter(d=>d.type==="ramp"),l=[];if(!r)return[];let f=0;for(const d of i){const p=f;if(f=1-f,d<e.goal*o.start||d>e.goal-2.5*a)continue;let x=null;for(const b of n)b.type!=="boost"&&b.type!=="ramp"&&!b.over&&(b.to??b.lane)===p&&b.m>d&&(!x||b.m-is(b)<x.m-is(x))&&(x=b);if(!x||!x.r||x.cs!==void 0||x.r0!==void 0||x.type!=="car"&&x.type!=="big")continue;const m=x.m-is(x);if(m-d>1.6*a||c.some(b=>m>b.m-2.5*a&&m<b.m+b.l+b.fly+2*a))continue;let g=-1e9;for(const b of n)b.type!=="boost"&&b!==x&&(b.lane!==p||b.to===1-p||b.kerb)&&b.m<m+.2*a&&(g=Math.max(g,b.m+is(b)));const _=(m-g)/a,M=Math.max(0,Math.min(o.lead,_-o.slack-Fr*.5));_<.2||l.push({lane:p,at:m-M*a,end:m,hit:x.id,slack:M*2})}const u=_i(t*3511+5),h=[];l.forEach(d=>{d.luck=d.slack+u()*.35+d.end/e.goal*.3});for(const d of l.sort((p,x)=>x.luck-p.luck)){if(h.length>=r)break;h.every(p=>Math.abs(p.end-d.end)>o.apart*a)&&h.push({lane:d.lane,at:d.at,end:d.end,hit:d.hit})}return h.sort((d,p)=>d.end-p.end)}const Yl=t=>({type:"ram",lane:t.lane,r:0,l:1,w:.45,m:(t.at+t.end)/2,from:t.at,to:t.end});function ev(t,e,n){const i=Math.max(0,t.end-e)/n,s=Math.max(.1,(t.end-t.at)/n);return i<s?-.2-3.4*i/s:-3.6-(i-s)*gt.ram.closing}const cu=(t,[e,n],i)=>e+(n-e)*(1-Math.exp(-(t-1)/i)),tv=t=>{const e=gt.light,n=e.soft[t]||0,i=s=>e[s]+n*e.ease[s];return{x:0,lane:0,wait:0,ahead:14,rest:1e9,meter:0,peak:0,lit:!1,alarm:!1,fill:cu(t,e.fill,e.over)+n*e.ease.fill,react:i("react"),speed:i("speed"),drain:i("drain"),away:i("rest")}};function nv(t){if(t.air)return!0;if(t.hot)return!1;const e=t.cfg.v,n=Xt(1-t.lane);for(const i of t.list)if(!(i.hit||i.over||i.type==="boost"||Math.abs(i.m-t.D)>5*e)){if(i.type==="ramp"){if(t.D>i.m-i.l-1.2*e&&t.D<i.m+i.l+i.fly)return!0;continue}for(let s=0;s<=gt.light.room;s+=.11){const r=t.D+s*e;if(Math.abs(Ni(i,r)-r)<i.l+jn.l+.4&&Math.abs(ks(i,r)-n)<i.w+jn.w)return!0}}return t.rams.some(i=>!i.done&&i.lane!==t.lane&&t.D>i.at-1.2*e)}function pT(t,e){if(t.hot)return!0;const n=t.cfg.v,i=t.D+(Fr+.05)*n,s=Math.min(t.cfg.goal,t.D+3.4*n);if(s-i<n)return!0;if(e.asked!==void 0&&t.D-e.asked<.08*n&&e.askedLane===t.lane)return e.open;e.asked=t.D,e.askedLane=t.lane;const r=t.list.filter(a=>!a.hit&&a.m>t.D-60&&a.m<t.D+5.5*n);return e.open=!!Li([...r,...t.rams.filter(a=>!a.done).map(Yl)],i,s,n,{lanes:[t.lane===1,t.lane===0],pad:t.cfg.window*.25})}function mT(t,e,n){const i=gt.light;if(t.lit=!1,t.rest>1e6&&e.D>=(t.from??e.cfg.goal*i.from)&&(t.rest=.01),t.rest>0)return t.rest-=n,t.ahead=Math.min(14,t.ahead+30*n),t.x+=(Math.sin(e.D/17)*5-t.x)*Math.min(1,4*n),t.rest>0?null:(t.rest=0,t.lane=e.lane,t.wait=0,"found");t.ahead=Math.max(0,t.ahead-14/i.come*n),e.lane!==t.lane?(t.wait+=n,t.wait>=t.react&&(t.lane=e.lane,t.wait=0)):t.wait=Math.max(0,t.wait-n);const s=Xt(t.lane),r=t.speed*n;return t.x+=Math.max(-r,Math.min(r,s-t.x)),t.lit=t.ahead<1.5&&Math.abs(e.x-t.x)<i.wide,t.lit?!nv(e)&&(t.meter<i.cap||pT(e,t))?t.meter+=n/t.fill:t.meter<i.cap&&(t.meter=Math.min(i.cap,t.meter+n/t.fill*i.boxed)):t.meter=Math.max(0,t.meter-n/t.drain),t.peak=Math.max(t.peak,t.meter),t.meter>=1?"blast":!t.meter&&!t.lit&&t.peak>i.bored?(t.rest=t.away,t.peak=0,t.alarm=!1,"lost"):t.meter>i.alarm&&!t.alarm?(t.alarm=!0,"alarm"):(t.meter<i.alarm*.7&&(t.alarm=!1),null)}const Od=t=>cu(t,gt.drop.every,gt.drop.over),vp=(t,e=t.lane)=>({type:"ram",lane:e,r:0,l:1,w:.45,wide:gt.drop.wide+.15,m:t.m,from:t.m-1.5,to:t.m+gt.drop.l+3.6});function gT(t,e,n){const i=gt.drop,s=Xt(n);for(const r of e)if(!(r.type==="boost"||Math.abs(r.m-t.m)>90)){for(let a=t.m;a<=t.m+10;a+=2)if(!(a<r.drop)&&Math.abs(Ni(r,a)-t.m)<r.l+i.l&&Math.abs(ks(r,a)-s)<r.w+1.25)return!1}return!0}function xT(t,e,n,i,s){const r=Math.min(i,t.m+2.5*n);return[0,1].every(a=>{const o=[a===0,a===1];return!Li(e,t.lock,r,n,{lanes:o})||gT(t,e,a)&&Li([...e,vp(t,a)],t.lock+gt.drop.react*n,r,n,{lanes:o,pad:s})})}const Og=(t,e)=>t.filter(n=>n<e).length%2;function vT(t){if(t.air||t.p>0&&t.p<1||t.list.some(i=>i.type==="ramp"&&t.D>i.m-i.l&&t.D<i.m+i.l+i.fly))return!1;const e=t.cfg.v,n=t.list.filter(i=>!i.hit&&i.m>t.D-60&&i.m<t.D+5*e);return!!Li([...n,...t.rams.filter(i=>!i.done).map(Yl),...t.drops.filter(i=>!i.done&&i.lane!==null).map(i=>vp(i))],t.D,Math.min(t.cfg.goal,t.D+2.8*e),e,{lanes:[t.lane===0,t.lane===1],pad:t.cfg.window*.3})}const Fg=["coins","close","smash"],_T={coins:"got",close:"close",smash:"smashed"},MT=t=>t<=gt.stars.plain?"coins":Fg[t%Fg.length];function f0(t){const e=gt.stars,{level:n,goal:i,v:s}=t.cfg,r=Number.isFinite(i)?MT(n):"coins";return{kind:r,need:r==="coins"?Math.ceil(t.coins.length*e.coins):r==="close"?Math.max(4,Math.round(i/s*cu(n,e.close,e.over))):Math.round(cu(n,e.smash,e.over))}}const _p=(t,e)=>t[_T[e]],bT=t=>t.over==="won"?1+(_p(t,f0(t).kind)>=f0(t).need?2:0)+(t.bumps?0:4):0,iv=t=>[1,2,4].filter(e=>t&e).length,fu=4,ns=2.1,Fr=.15,jn={l:1.7,w:.85},bs={car:{l:1.9,w:.88},small:{l:1.5,w:.74},big:{l:2.6,w:1.12},works:{l:2.55,w:1.15},police:{l:1.35,w:1.6},cargo:{l:.8,w:.85},ramp:{l:2.6,w:1.2}},wa={secs:.98,lip:.95,high:2.3,gap:13},Pi={ahead:28.5,bed:[1.85,.42],quick:.7,slow:.45,fall:.42,slide:.52,next:.24,twice:.45,from:14},Mp=t=>Pi.quick*t*(Pi.fall+Pi.slide/2),yT=t=>Pi.next*Pi.quick*t+Pi.bed[0]-Pi.bed[1],Ao=1.2,Bg=39,vn={early:{ease:[1,.88,.75,.54,.45,.38,.31,.24,.16,.08],speed:6.5,window:.6,rest:.5,bump:.75,saves:[3,3,2,1,1,1,1,1,1,1,1],lift:[0,.1,.2,.9,.78,.65,.52,.4,.26,.13],lead:[0,2]},intro:{15:{secs:28,speed:2.5,window:.22,rest:.75,aim:-2.4,quiet:.7}},launch:2.6,seconds:[[1,25],[5,30],[15,40],[30,45],[50,50],[100,57],[250,60],[500,66]],speed:{slow:30,fast:34.5,over:30},window:{wide:.4,tight:.29,over:40},rest:{long:.05,short:0,over:14},mix:{low:.04,high:.1,over:20},difficulty:{low:1.2,high:9.4,over:46},gap:{start:[11,9],most:26,caught:4.4,regain:[.5,.3],bump:[4.6,6],close:.9,over:60},coins:{level:60,perLevel:4,most:300,close:1},coin:2,trail:{row:[3,5],apart:4.6,rest:[2,3.2]},near:{ahead:.18,behind:.09,chain:2.4,most:4,kick:.06,fade:1.1,hair:.025},pace:{from:.92,to:[1.07,1.15],over:14,sprint:.05,last:150,share:.22,surge:1.6}},jr=(t,e)=>1-Math.exp(-(t-1)/e),hi=(t,e,n)=>t+(e-t)*n;function ST(t,e){const n=t.findIndex(([o])=>o>=e);if(n===0)return t[0][1];if(n<0)return t.at(-1)[1];const[i,s]=t[n-1],[r,a]=t[n];return hi(s,a,(e-i)/(r-i))}const bp=t=>vn.early.ease[t-1]||0,wT=t=>vn.early.lift[t-1]||0;function lc(t){const e=vn,n=bp(t),i=e.intro[t],s=hi(e.speed.slow,e.speed.fast,jr(t,e.speed.over))-n*e.early.speed-((i==null?void 0:i.speed)||0),r=jr(t,e.gap.over);return{level:t,v:s,goal:Math.round(((i==null?void 0:i.secs)||ST(e.seconds,t))*s/25)*25,window:hi(e.window.wide,e.window.tight,jr(t,e.window.over))+n*e.early.window+((i==null?void 0:i.window)||0),rest:hi(e.rest.long,e.rest.short,jr(t,e.rest.over))+n*e.early.rest+((i==null?void 0:i.rest)||0),saves:e.early.saves[t-1]||0,mix:hi(e.mix.low,e.mix.high,jr(t,e.mix.over)),aim:hi(e.difficulty.low,e.difficulty.high,jr(t,e.difficulty.over))+wT(t)+((i==null?void 0:i.aim)||0),gap:hi(...e.gap.start,r),regain:hi(...e.gap.regain,r),bump:hi(...e.gap.bump,r)*(1-n*e.early.bump),coins:Math.min(e.coins.most,e.coins.level+e.coins.perLevel*(t-1))}}const ET=t=>({...Zx(t,Bu),...lc(t)}),TT=t=>t<=-3?t:t>=3?0:-((3-t)**2)/12,Ni=(t,e)=>t.m+t.r*(e-t.m)+(t.r0===void 0?0:(t.r0-t.r)*TT(e-t.db)),Fd={signal:3.4,start:2.1,end:1.25},AT=6.95,u0=t=>t*t*(3-2*t),Ro=t=>Math.max(0,Math.min(1,t)),Xt=t=>t?ns:-ns;function ks(t,e){if(t.cs===void 0)return Xt(t.lane);const n=t.kerb?Math.sign(Xt(t.lane))*AT:Xt(t.lane),i=Xt(t.to??t.lane),s=Math.sign(i-n)*(t.kerb?.3:.22)*u0(Ro((e-t.sg)/(t.cs-t.sg)));return hi(n+s,i,u0(Ro((e-t.cs)/(t.ce-t.cs))))}const ku=t=>hi(-ns,ns,.7*t+.3*u0(t)),is=t=>(t.l+jn.l)/(1-t.r),d0=t=>t.type==="ramp"||t.type==="boost",RT=t=>t.filter(e=>e.type==="boost").map(e=>[e.m,e.m+e.len]),of=.5;function Li(t,e,n,i,{lanes:s=[!0,!0],pad:r=0}={}){const a=RT(t),o=M=>a.some(([b,T])=>M>=b-2&&M<T)?i*Ao:i,c=Math.ceil(Fr*i*Ao/of),l=Math.ceil((n-e)/of),f=[new Int32Array(l+c+2).fill(-2),new Int32Array(l+c+2).fill(-2)],u=t.filter(M=>M.type!=="boost"&&!M.over&&M.m+is(M)+50>e&&M.m-is(M)-20<n),h=M=>e+M*of,d=Array.from({length:l+c+1},()=>[]);s.forEach((M,b)=>{M&&(f[b][0]=-1)});for(const M of u)for(let b=0;b<d.length;b++){const T=h(b),S=o(T);M.type==="ramp"?T>M.m-M.l-2-r*S&&T<M.m+M.l+M.fly&&d[b].push([1.75,Xt(1-M.lane)]):M.type==="ram"?T>M.from-r*S&&T<M.to&&d[b].push([M.wide??gt.ram.wide,Xt(M.lane)]):Math.abs(Ni(M,T)-T)<M.l+jn.l+r*S*(1-M.r)&&d[b].push([M.w+jn.w,ks(M,T)])}const p=(M,b)=>{for(const[T,S]of d[M])if(Math.abs(S-b)<T)return!0;return!1};for(let M=0;M<l;M++)for(const b of[0,1]){if(f[b][M]===-2)continue;if(p(M,Xt(b))){f[b][M]=-2;continue}f[b][M+1]=-1;const T=Math.max(1,Math.ceil(Fr*o(h(M))/of));let S=!0;for(let v=0;v<=T&&S;v++)S=!p(M+v,ku(b?1-v/T:v/T));S&&f[1-b][M+T]===-2&&(f[1-b][M+T]=M)}const x=[0,1].map(M=>f[M][l]!==-2&&!p(l,Xt(M)));if(!x[0]&&!x[1])return null;const m=[];let g=x[0]?0:1,_=l;for(;_>0;)f[g][_]>=0?(_=f[g][_],g=1-g,m.unshift(h(_))):_--;return{lanes:x,taps:m,start:g}}function sv(t){const e=t.filter(i=>i.type!=="boost"),n=(i,s)=>{if(s<i.drop)return!1;const r=Ni(i,s)-s;return r<58&&r>-20};for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){const r=e[i],a=e[s];if(!(!r.r&&!a.r)){for(let o=Math.min(r.m,a.m)-180;o<Math.max(r.m,a.m)+40;o+=2)if(n(r,o)&&n(a,o)&&Math.abs(Ni(r,o)-Ni(a,o))<r.l+a.l+.8&&Math.abs(ks(r,o)-ks(a,o))<r.w+a.w+.1)return!1}}return!0}const CT=(t,e)=>(Math.min(Bg,t.off===void 0?Bg:t.m-t.off)-t.l-jn.l)/(e*(1-t.r))-Fr,PT={a:"car",b:"car",c:"car",d:"car",e:"car",f:"car",m:"car",n:"car",A:"big",B:"big",u:"big",t:"big",x:"works",y:"works",h:"works",i:"works",r:"ramp",s:"ramp"},rv=/[aAxcehrmu]/,LT=t=>rv.test(t.road.replace(/[^a-z]/gi,"")[0]);function DT(t,e,n,i,s,r=0,a=[-1e9,-1e9]){a=[...a];const o=.8+s()*.2,c=e.level%2,l=e.mix*(.6+.4*s()),f=t.convoy?[Math.floor(s()*4),Math.floor(s()*12)]:null,u=[];let h=n+r,d=null,p=0,x=e.v,m=null;for(const g of t.road){if(g==="."){p+=.15;continue}if(g==="!"){m={type:"boost",lane:-1,kind:-1,r:0,l:2.4,w:1.5,paint:0,m:(d?d.end:h)+.2*x,len:0},u.push(m),x=e.v*Ao,d?d.end+=.35*x:h+=.35*x;continue}const _=PT[g],M=rv.test(g)===i?1:0,b=1-M,T=g==="c"||g==="d",S=T?b:M,v=d&&S===d.ends;let y=d?d.end+((v?.02:e.window)+p*e.window)*x:h;p=0,(m==null?void 0:m.lane)===-1&&(m.lane=1-S);const P=(F,W)=>{const B={type:F,lane:M,kind:-1,r:0,...bs[F],paint:0,...W};return u.push(B),B};if(_==="ramp"){y+=.75*x;const F=y+2.6,W=wa.secs*e.v,B=F+2.6+wa.gap,G=t.barrier?"works":"police";P("ramp",{m:F,fly:W}),P(G,{m:B,over:!0}),P(G,{lane:b,m:B}),a[0]=a[1]=B,d={ends:b,end:F+2.6+W+.35*x};continue}if(g==="h"||g==="i"){const F=y+bs.works.l+jn.l,W=.5,B={type:"car",lane:M,to:b,kind:Math.floor(s()*3),r:W,...bs.car,paint:Math.floor(s()*12)};B.m=F+bs.works.l+jn.l+e.window*x+is(B);const G=(B.m-F)*(1-W)/W;B.ce=F-G-7/W,B.cs=B.ce-.5*x,B.sg=B.cs-.9*x,P("works",{m:F}),u.push(B),a[M]=F,d={ends:b,end:B.m+is(B)};continue}if(g==="u"||g==="t"){const F=Pi,W=y+bs.cargo.l+jn.l,B=W-(F.ahead-F.bed[0]+Mp(x)),G=e.level>=F.from&&s()<F.twice?2:1,Z={type:"big",lane:M,kind:6,r:F.slow,r0:F.quick,...bs.big,paint:Math.floor(s()*12)};Z.db=B+((G-1)*F.next+F.fall+F.slide)*x,Z.m=B+(F.ahead+(Z.r0-Z.r)*(Z.db-B))/(1-Z.r);for(let X=0;X<G;X++){const R=B+X*F.next*x;P("cargo",{m:W+X*yT(x),off:R,drop:R+(F.fall+F.slide)*x,nth:X,truck:G-X})}u.push(Z),d={ends:M,end:Z.m+is(Z)};continue}const A=_==="big"?4:_==="works"?-1:f?f[0]:s()<.14?5:Math.floor(s()*4),D=bs[A===5?"small":_],L={type:_,lane:M,kind:A,r:_==="works"?0:t.pace+(M===c?l:-l)/2+(s()-.5)*.012,l:D.l,w:D.w,paint:f?f[1]:Math.floor(s()*12)};if(T&&(L.to=b),(g==="e"||g==="f")&&(L.r=.38,L.r0=.72),(g==="m"||g==="n")&&(L.r=.5,L.r0=0,L.kerb=!0),L.r&&!T&&!L.kerb){const F=y+(L.l+jn.l)/.6-a[M];L.r=Math.min(L.r,Math.max(.28,(F-7)/(F+60)*o))}const O=is(L);L.m=y+O,_==="works"&&(a[M]=L.m),T&&(L.sg=L.m-Fd.signal*x,L.cs=L.m-Fd.start*x,L.ce=L.m-Fd.end*x),L.kerb?(L.sg=L.m-3.4*x,L.cs=L.db=L.m-2.15*x,L.ce=L.m-1.2*x):L.r0&&(L.db=L.m-1.5*x),d={ends:S,end:L.m+O},u.push(L)}return m&&(m.len=Math.min(3.2*x,d.end-m.m)),u.stop=d.end,u.held=d.ends,u}const kg=new Map(ro.map(t=>[t.id,t])),Ka=new Map;function av(t){var R,U;if(Ka.has(t))return Ka.get(t);const e=jx(t),n=ro.filter(V=>V.from<=t&&!V.barrier&&/[rs]/.test(V.road)).sort((V,ne)=>V.d-ne.d).slice(0,4);let i=e==="roadblock"&&n.length>0;const s=lc(t),r=s.v,a=_i(1+(Math.imul(qx(Bu,t),7919)+fu*104729)%1e9),o=s.window*.36,c=[],l=[],f=s.goal-r*.7,u=ro.filter(V=>V.from<=t),h=Object.keys(As).find(V=>As[V].from===t),d=Object.keys(As).filter(V=>As[V].from<=t&&As[V].has),p=[d[t%d.length],d[Math.floor(a()*d.length)]];let x=r*(.6+(vn.early.lead[t-1]||0)),m=[!0,!1],g=0,_=0,M=1,b=0,T=0;const S=[-1e9,-1e9],v=[],y=gt.drop;let P=s.goal*y.from-Od(t)*r,A=((R=vn.intro[t])==null?void 0:R.quiet)||0;for(;x<f;){A&&x>s.goal*gt.light.from&&(x+=A*r,A=0),e==="airdrop"&&x>P+(Od(t)-y.land)*r&&x>s.goal*y.from&&x<f-2.6*r&&(P=x+y.land*r,v.push({m:P,lock:P-y.lock*r}),x+=y.gap*r);const V=x/s.goal,ne=s.aim+(V<.25?-1.2:V>.68?.9:0),$=l.slice(-Math.min(5,u.length-2));let re=!1;for(let ge=0;ge<24&&!re;ge++){const ze=l.slice(-2).flatMap(_e=>ml(kg.get(_e))),le=u.map(_e=>{const tt=ml(_e);return($.includes(_e.id)?0:Math.exp(-(((_e.d-ne)/1.2)**2))+(tt.length?.004:1e-4))*(h&&tt.includes(h)?5:1)*(tt.some(ct=>p.includes(ct))?2.6:1)*(tt.some(ct=>ze.includes(ct))?.25:1)*(tt.includes("ramps")&&l.filter(ct=>ml(kg.get(ct)).includes("ramps")).length>=1+Math.floor(t/25)?0:1)});let Ne=a()*le.reduce((_e,tt)=>_e+tt),Ye=u[Math.max(0,le.findIndex(_e=>(Ne-=_e)<0))];h&&l.length===1&&ge<6&&(Ye=u.filter(_e=>As[h].has?ml(_e).includes(h):_e.convoy).sort((_e,tt)=>_e.d-tt.d)[0]),ge>14&&(Ye=ro[l.at(-1)===ro[0].id?1:0]);const Fe=i&&x>s.goal-r*8&&ge<12;Fe&&(Ye=n[ge%n.length]);const at=t>60&&a()<Math.min(.6,(t-60)/400),dt=(s.window+(at?0:s.rest*(.7+a()*.6))+Math.max(0,ge-14)*.15)*r,ae=a()<.88?1-M:M,pe=DT(ge>4&&b&&!/[^abAB.xy]/.test(Ye.road)?{...Ye,pace:b}:Ye,s,x,LT(Ye)===(ae===1),a,dt,S),he=pe.stop;if(Ye.id===l.at(-1)&&!Fe||i&&!Fe&&x<=s.goal-r*8&&he>s.goal-r*5)continue;if(he>f){if(_++,_>12)break;continue}const Ue=[...c.slice(-18),...pe];if(!sv(Ue)||pe.some(_e=>!d0(_e)&&!_e.over&&!_e.nth&&CT(_e,r*(_e.r?1:pe[0].type==="boost"?Ao:1))<.85))continue;const Me=Li(Ue,g,he+1,r,{lanes:m,pad:o});if(!Me)continue;const st=Me.taps.length?Me.taps:[T];ge<12&&!/[rsut]/.test(Ye.road)&&he-st.at(-1)>(2.3+2*bp(t)**3)*r||(pe.forEach(_e=>{_e.pattern=Ye.id}),c.push(...pe),l.push(Ye.id),Fe&&(i=!1),x=he,g=he+1,m=Me.lanes,M=pe.held,pe.forEach(_e=>{(_e.type==="works"||_e.type==="police")&&(S[_e.lane]=_e.m)}),re=!0,T=st.at(-1),b=((U=pe.findLast(_e=>_e.r))==null?void 0:U.r)??b)}if(!re){if(_>12)break;x+=12}}c.forEach((V,ne)=>{V.id=ne});const D=Li(c,0,s.goal,r,{lanes:[!0,!1],pad:o*.9});if(!D)throw new Error(`level ${t} has no way through`);const L=[],O={lanes:[!0,!1],pad:o*.9},F=()=>L.map(V=>vp(V)),W=V=>L.every(ne=>Og(V,ne.lock)===ne.lane&&!V.some($=>Math.abs($-ne.lock)<1.5));let B=D.taps;const G=V=>{const ne={m:V,lock:V-y.lock*r};if(!xT(ne,c,r,s.goal,o*.9))return!1;L.push({...ne,lane:Og(B,ne.lock)});const $=Li([...c,...F()],0,s.goal,r,O);return $&&W($.taps)?(B=$.taps,!0):(L.pop(),!1)};for(const{m:V}of v)[0,.1,-.1,.2,-.2,.3].some(ne=>G(V+ne*r));if(e==="airdrop"){const V=Od(t)*r*.85;for(let ne=s.goal*y.from;ne<s.goal-2.2*r;ne+=.18*r){const $=L.find(re=>Math.abs(re.m-ne)<V);$?ne=Math.max(ne,$.m+V-.18*r):G(ne)}L.sort((ne,$)=>ne.m-$.m)}const Z=[];for(const V of hT(t,s,c,B,e)){if(L.some($=>V.end>$.m-3*r&&V.at<$.m+1.8*r))continue;const ne=Li([...c,...F(),...Z.map(Yl),Yl(V)],0,s.goal,r,O);ne&&W(ne.taps)&&(Z.push(V),B=ne.taps)}if(e==="roadblock"){let V=0;for(const ne of c)ne.type==="car"&&ne.kind!==5&&ne.r&&!ne.r0&&ne.cs===void 0&&ne.m>s.goal*.4&&!Z.some($=>$.hit===ne.id)&&V++%2===0&&(ne.cop=!0)}const X={level:t,gen:fu,list:c,used:l,way:B,finale:e,rams:Z,drops:L.map(({m:V,lock:ne})=>({m:V,lock:ne})),coins:IT(t,s,c,B)};return Ka.size>4&&Ka.delete(Ka.keys().next().value),Ka.set(t,X),X}const yp=t=>wa.lip*(1-t)+wa.high*4*t*(1-t);function IT(t,e,n,i){const s=_i(t*6007+11),r=e.v,a=Fr*r,o=[],c=n.filter(d=>d.type==="ramp"),l=d=>c.some(p=>d>p.m-34&&d<p.m+p.l+p.fly+8),f=d=>{let p=0,x=-ns;for(const m of i){if(m>d)break;const g=Ro((d-m)/a);x=ku(p?1-g:g),p=1-p}return x},u=(d,p,x=0)=>o.push({m:d,x:p,y:x}),h=vn.trail;for(let d=45+s()*15;d<e.goal-30;){const p=i.filter(M=>M<=d).at(-1)??-99,x=Math.max(d,p+a+3),m=Math.min(e.goal-20,(i.find(M=>M>d)??1e9)-2),g=Math.min(h.row[0]+Math.floor(s()*(h.row[1]-h.row[0]+1)),1+Math.floor((m-x)/h.apart));if(g<h.row[0]){d=m+2.5;continue}let _=0;for(let M=0;M<g;M++)l(x+M*h.apart)||(u(x+M*h.apart,f(x+M*h.apart)),_++);d=x+g*h.apart+(_?r*(h.rest[0]+s()*(h.rest[1]-h.rest[0])):0)}for(const d of c){for(let p=0;p<3;p++)u(d.m-d.l-16+p*h.apart,Xt(d.lane));for(let p=1;p<5;p++)u(d.m+d.l+d.fly*p/5,Xt(d.lane),yp(p/5))}return o.sort((d,p)=>d.m-p.m)}const ov=t=>({cfg:t,finale:null,beam:null,lit:!1,drops:[],rams:[],list:[],coins:[],sprint:0,sprinting:!1,surge:0,kick:0,closePay:0,fever:0,hot:0,hotTime:0,fevers:0,extra:0,smashed:0,dodged:0,gone:0,per:0,coinAt:0,got:0,y:0,air:null,boostTo:-1,rush:0,saves:t.saves,D:0,p:0,lane:0,x:-ns,side:0,slow:0,gap:t.gap,bumps:0,damage:0,close:0,chain:0,chainAt:-9,time:0,over:null});function NT(t){const e=lc(t),{list:n,coins:i,rams:s,drops:r,finale:a}=av(t);return{...ov(e),finale:a,beam:a==="searchlight"?tv(t):null,drops:r.map(o=>({...o,lane:null,left:null,done:!1,hit:!1})),rams:s.map(o=>({...o,done:!1,struck:!1,aimed:!1,off:!1,left:null})),list:n.map(o=>({...o,was:!1,inWay:!1,hit:!1,near:!1,done:!1})),coins:i.map(o=>({...o,got:!1}))}}const UT=t=>{t.over||(t.lane=1-t.lane)},lv=t=>t>=vn.launch?1:Math.sin(Math.max(0,t)/vn.launch*Math.PI/2)**1.25,OT=t=>t.goal-Math.min(vn.pace.last,t.goal*vn.pace.share);function cv(t){const e=vn.pace,n=t.pace,i=n?n.to:hi(...e.to,jr(t.cfg.level,e.over));return hi(e.from,i,Ro(t.D/(n?n.over:t.cfg.goal)))+e.sprint*t.sprint+vn.near.kick*t.kick}const fv=t=>Math.max(1,Math.min(vn.near.most,t)),uv=t=>t.cfg.v*cv(t)*lv(t.time)*(1-.3*t.slow)*(1+(Ao-1)*t.rush);function FT(t,e){var c;if(t.over)return null;(c=t.turn)==null||c.call(t,t);const{cfg:n}=t,i=vn.gap,s=t.x;t.time+=e,t.slow=Math.max(0,t.slow-e*1.4),t.kick=Math.max(0,t.kick-e/vn.near.fade);const r=cv(t),a=t.D;t.rush=Ro(t.rush+(t.D<t.boostTo||t.hot>.6?5:-2)*e),t.D+=uv(t)*e,t.p=Ro(t.p+(t.lane?e:-e)/Fr*r*Math.max(.12,lv(t.time))),t.x=ku(t.p),t.side=(t.x-s)/e,t.gap=Math.min(i.most,t.gap+n.regain*e);let o=null;if(t.y=0,!t.sprinting&&t.D>=OT(n)&&(t.sprinting=!0,t.surge=1,o={type:"sprint"}),t.sprinting&&(t.sprint=Math.min(1,t.sprint+e/.7)),t.surge>0){t.surge-=e;const l=i.caught+n.bump+vn.pace.surge;t.gap>l&&(t.gap=Math.max(l,t.gap-26*e))}if(t.air){const l=(t.D-t.air.from)/(t.air.to-t.air.from);l>=1?(t.air=null,o={type:"land"}):t.y=yp(Math.max(0,l))}for(const l of t.list)if(d0(l)&&!l.done&&Math.abs(l.m-t.D)<12&&Math.abs(Xt(l.lane)-t.x)<(l.type==="ramp"?1.4:1.8)){if(l.type==="boost"){a<l.m&&t.D>=l.m&&(l.done=!0,t.boostTo=l.m+l.len,o||(o={type:"boost",e:l}));continue}const f=l.m+l.l,u=l.m-l.l;t.D>=u&&t.D<f&&(t.y=wa.lip*(t.D-u)/(f-u)),a<f&&t.D>=f&&(l.done=!0,t.air={from:f,to:f+l.fly},t.y=wa.lip,o={type:"jump",e:l})}for(;t.coinAt<t.coins.length&&t.coins[t.coinAt].m<t.D-2;)t.coinAt++;for(let l=t.coinAt;l<t.coins.length&&t.coins[l].m<t.D+2;l++){const f=t.coins[l];!f.got&&Math.abs(f.x-t.x)<1.25&&Math.abs(f.y-t.y)<1.5&&(f.got=!0,t.got++,t.extra+=vn.coin*(t.hot?gt.fever.times:1)-1,t.hot||(t.fever+=gt.fever.coins*(1+.5*bp(n.level))/(t.per||t.coins.length)))}if(!t.air)for(const l of t.list){if(l.hit||d0(l)||t.D<l.drop||Math.abs(l.m-t.D)>40)continue;const f=Ni(l,t.D),u=ks(l,t.D),h=l.l+jn.l-Math.abs(f-t.D),d=l.w+jn.w-Math.abs(u-t.x);if(h>0&&d>0){if(t.hot){l.hit=!0,l.flung="smash",t.smashed++,t.extra+=gt.fever.smash,o||(o={type:"smash",e:l});continue}if(!l.was&&d>.35&&t.saves>0){t.saves--,l.hit=!0,l.flung="smash",t.slow=1,t.bumps++,t.chain=0,t.gap-=n.bump,o={type:"saved",e:l};continue}if(!l.was&&d>.35)return t.over="crash",{type:"crash",e:l};if(l.hit=!0,t.lane=t.x>u?1:0,t.slow=1,t.bumps++,t.chain=0,t.gap-=n.bump,t.gap<=i.caught)return t.over="caught",{type:"caught",e:l};o={type:"bump",e:l}}const p=n.v*(1-l.r),x=vn.near;if(!l.near&&!l.hit&&(f>t.D?l.inWay&&d<=0&&-h<x.ahead*p:h<0&&!l.inWay&&d>0&&-h<x.behind*p)){l.near=!0,t.close++,t.chain=t.time-t.chainAt<x.chain?t.chain+1:1,t.chainAt=t.time,t.kick=Math.min(1,.4+.15*t.chain);const m=vn.coins.close*fv(t.chain),g=f>t.D&&-h<x.hair*p;t.closePay+=m,t.gap=Math.min(i.most,t.gap+i.close),t.hot||(t.fever+=gt.fever.close),o||(o={type:"close",e:l,chain:t.chain,pays:m,hair:g})}l.inWay=d>0,l.was=h>0}for(const l of t.rams){const f=gt.ram,u=t.lane===l.lane;if(l.done||t.D<l.at-f.look*n.v)continue;if(!l.aimed)if(u&&t.D<=l.at-f.commit*n.v)l.aimed=!0;else{t.D>l.at-f.commit*n.v&&(l.done=l.off=!0);continue}if(u?l.left=null:l.left??(l.left=t.D),t.D<l.at)continue;const h=t.list[l.hit-t.gone];if(!t.air&&Math.abs(t.x-Xt(l.lane))<gt.ram.wide){if(l.struck=!0,t.hot){l.done=!0,t.smashed++,t.extra+=gt.fever.smash,o||(o={type:"smash",ram:l});continue}if(t.bumps++,t.damage++,t.chain=0,t.slow=Math.max(t.slow,.7),t.gap-=n.bump,l.done=!0,t.damage>=gt.ram.hits)return t.over="wrecked",{type:"wrecked",ram:l};if(t.gap<=i.caught)return t.over="caught",{type:"caught",ram:l};o={type:"rammed",ram:l};continue}if(t.D>=l.end){l.done=!0,t.dodged++,h.hit||(h.hit=!0,h.flung="ram");const p=l.left===null?0:(l.end-l.left)/n.v,x=p<=f.perfect?2:p<=f.nice?1:0;t.hot||(t.fever+=gt.fever.dodge*[.25,.75,1.25][x]),t.gap=Math.min(i.most,t.gap+i.close*[0,2,3][x]),o||(o={type:"dodge",e:h,ram:l,grade:x})}}for(const l of t.drops){if(l.done||t.D<l.lock)continue;const f=gt.drop;if(l.lane===null&&(l.lane=t.lane,o||(o={type:"locked",drop:l})),t.lane===l.lane?l.left=null:l.left??(l.left=t.D),t.D<l.m)continue;if(!t.air&&Math.abs(t.x-Xt(l.lane))<f.wide){if(!t.hot)return t.over="crushed",{type:"crushed",drop:l};l.done=l.hit=!0,t.smashed++,t.extra+=gt.fever.smash,o||(o={type:"smash",drop:l});continue}if(t.D<l.m+f.l+jn.l)continue;l.done=!0,t.dodged++;const u=l.left===null?9:(l.m-l.left)/n.v,h=u<=f.perfect?2:u<=f.nice?1:0,d=h*f.pay;t.closePay+=d,t.hot||(t.fever+=gt.fever.dodge*[.4,.75,1.25][h]),t.gap=Math.min(i.most,t.gap+i.close*[1,2,3][h]),o||(o={type:"missed",drop:l,grade:h,pays:d})}if(t.beam){const l=mT(t.beam,t,(t.D-a)/n.v/(t.hot?1+(Ao-1)*t.rush:1));if(t.lit=t.beam.lit,l==="blast")return t.over="blasted",{type:"blasted"};l&&(o||(o={type:l}))}return t.D>=n.goal?(t.over="won",{type:"won"}):(t.hot?(t.hot=Math.max(.001,t.hot-e),t.hotTime+=e,t.hot<=.001&&!o&&Math.floor(t.time*12)!==Math.floor((t.time-e)*12)&&vT(t)&&(t.hot=t.fever=0,o={type:"cool"})):t.fever>=1&&!o&&(t.hot=gt.fever.secs,t.fevers++,o={type:"fever"}),o)}const BT=(t,{first:e=!0,fresh:n=0}={})=>{const i=e?t.cfg.coins:0,s=t.closePay,r=n*gt.stars.pay,a=t.got+t.extra;return{level:i,close:s,stars:r,got:a,total:i+s+r+a}},dv={calm:3.4,keen:6.5,damp:.86,push:26,bank:{speed:.022,most:.32,quick:7},swing:{pull:15,damp:1.7,arm:.17,most:.42},lift:{kick:3.2,pull:26,damp:5.5}},Bd=(t,e)=>Math.max(-e,Math.min(e,t)),zg=1/120,hv=(t=0)=>({x:t,v:0,push:0,bank:0,swing:0,swingV:0,nod:0,lift:0,liftV:0,time:0}),kT=t=>{t.liftV+=dv.lift.kick};function zT(t,e,n,{keen:i=!1,extra:s=0}={}){const r=dv,a=i?r.keen:r.calm;for(let o=Math.min(n,.25);o>1e-6;o-=zg){const c=Math.min(o,zg);t.time+=c,t.push=Bd(a*a*(e-t.x)-2*r.damp*a*t.v,r.push),t.v+=t.push*c,t.x+=t.v*c;const l=Bd(-.013*t.push-r.bank.speed*(t.v+s),r.bank.most);t.bank+=(l-t.bank)*Math.min(1,r.bank.quick*c),t.swingV-=(r.swing.pull*t.swing+r.swing.damp*t.swingV+r.swing.arm*t.push)*c,t.swing=Bd(t.swing+t.swingV*c,r.swing.most),t.nod=.05*Math.sin(t.time*2.3),t.liftV-=(r.lift.pull*t.lift+r.lift.damp*t.liftV)*c,t.lift+=t.liftV*c}return t}const Hg={pip:{horn:{hz:[415,523],beeps:[.07,.16]},trail:{colors:["#ffffff","#ffd0d0"],size:.13},fever:{flames:["#ff4a1c","#ffb01f","#fff6c8"],bits:["#ff7a1c","#ffd23f"]}},scoop:{horn:{hz:[494,587],beeps:[.07,.07,.2]},trail:{colors:["#ff8fc4","#fff3d6","#8fe8d0"],size:.17,up:1.6},fever:{flames:["#ff4fa3","#ff9fd0","#ffffff"],bits:["#ff8fc4","#fff3d6","#8fe8d0"]}},loaf:{horn:{hz:[330,415],beeps:[.3]},trail:{colors:["#ffc46b","#c97f35"],size:.15},fever:{flames:["#e2661a","#ffa63d","#ffe9b0"],bits:["#ffc46b","#a85f22"]}},posy:{horn:{hz:[440,554],beeps:[.09,.2]},trail:{colors:["#ff7fb5","#ffe14d","#ffffff"],size:.17,up:1.4},fever:{flames:["#18b352","#8cf06a","#f7ffd0"],bits:["#ff7fb5","#ffe14d","#7dff8a"]}},nook:{horn:{hz:[466,587],beeps:[.07,.14]},trail:{colors:["#7ff2ff","#d9fcff"],size:.15,up:1.8},fever:{flames:["#00a5c9","#5cf0ff","#ffffff"],bits:["#7ff2ff","#ffffff"]}},tubby:{horn:{hz:[262,330],beeps:[.14,.34]},trail:{colors:["#8fb6ff","#ffffff"],size:.2},fever:{flames:["#1f5cff","#6fb0ff","#ffffff"],bits:["#6fb0ff","#ffffff"]}},clod:{horn:{hz:[156,196,233],beeps:[.55]},trail:{colors:["#8a6238","#b98a55","#6b4a28"],size:.21,up:2.6},fever:{flames:["#c22a0a","#ff6a1a","#ffd45c"],bits:["#8a6238","#ff6a1a"]}},marlin:{horn:{hz:[349,440],beeps:[.4]},trail:{colors:["#4fc3ff","#e2f7ff"],size:.16,up:2.4},fever:{flames:["#0077e6","#38d0ff","#f0ffff"],bits:["#4fc3ff","#ffffff"]}},kettle:{horn:{hz:[523,659],beeps:[.06,.12]},trail:{colors:["#ffffff","#ddd8ff"],size:.2,up:2.6},fever:{flames:["#5b35ff","#a78bff","#ffffff"],bits:["#c5b5ff","#ffffff"]}},zip:{horn:{hz:[466,622],beeps:[.05,.05,.18]},trail:{colors:["#ffe14d","#fff9c9"],size:.12},fever:{flames:["#ff9d00","#ffee33","#ffffff"],bits:["#ffee33","#ffffff","#3b3f6b"]}},duchess:{horn:{hz:[311,392,466],beeps:[.45]},trail:{colors:["#ffd84d","#d58bff","#ffffff"],size:.15,up:1.2},fever:{flames:["#8a1fe0","#e36bff","#fff0c0"],bits:["#ffd84d","#e36bff"]}}},Sp=t=>Hg[t]||Hg.pip,HT="modulepreload",GT=function(t,e){return new URL(t,e).href},Gg={},qn=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){let a=function(f){return Promise.all(f.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=a(n.map(f=>{if(f=GT(f,i),f in Gg)return;Gg[f]=!0;const u=f.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!i)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===f&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":HT,u||(p.as="script"),p.crossOrigin="",p.href=f,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},VT=Object.assign({"./alps.js":()=>qn(()=>import("./alps-BALFt8fI.js"),[],import.meta.url),"./amsterdam.js":()=>qn(()=>import("./amsterdam-BL-l_2oB.js"),[],import.meta.url),"./dubai.js":()=>qn(()=>import("./dubai-s86sv553.js"),[],import.meta.url),"./london.js":()=>qn(()=>import("./london-Cx0Qs6-z.js"),[],import.meta.url),"./miami.js":()=>qn(()=>import("./miami-COHAmduz.js"),[],import.meta.url),"./mumbai.js":()=>qn(()=>import("./mumbai-C27wgM6e.js"),[],import.meta.url),"./norway.js":()=>qn(()=>import("./norway-CnaC3Us8.js"),[],import.meta.url),"./paris.js":()=>qn(()=>import("./paris-Bt4t3yN4.js"),[],import.meta.url),"./rio.js":()=>qn(()=>import("./rio-DLNPURVC.js"),[],import.meta.url),"./rome.js":()=>qn(()=>import("./rome-G4_CzHxi.js"),[],import.meta.url),"./santorini.js":()=>qn(()=>import("./santorini-Bw7wH710.js"),[],import.meta.url),"./singapore.js":()=>qn(()=>import("./singapore-BEgl7c_F.js"),[],import.meta.url),"./sydney.js":()=>qn(()=>import("./sydney-C7MoKMgZ.js"),[],import.meta.url),"./tokyo.js":()=>qn(()=>import("./tokyo-B8H_uq8b.js"),[],import.meta.url),"./vancouver.js":()=>qn(()=>import("./vancouver-BeTpBdr8.js"),[],import.meta.url)}),lf=new Map;function WT(t){if(!lf.has(t)){const e=()=>VT[`./${t}.js`]();lf.set(t,e().catch(e).then(n=>n.default).catch(n=>{throw lf.delete(t),n}))}return lf.get(t)}const qi="#24262c",$T="#767c85",pv="#efede8",mv="#1f3f49",Ea=(t,e)=>e[Math.floor(t()*e.length)],At=512,gv=(t,e)=>{for(const n of[-At,0,At])for(const i of[-At,0,At])t.save(),t.translate(n,i),e(),t.restore()},tl=(t,e,n,i,s=1.6)=>{i*=.12,n*=.3;for(let r=0;r<n;r++)t.fillStyle=e()<.5?`rgba(0,0,0,${e()*i})`:`rgba(255,255,255,${e()*i})`,t.fillRect(e()*At,e()*At,e()*s+.6,e()*s+.6)},kd=(t,e,n)=>{const i=new ke(e),s={};return i.getHSL(s),`#${i.setHSL(s.h,s.s,Math.max(0,Math.min(1,s.l+(t()-.5)*n))).getHexString()}`},zd=(t,e,n,i,s,r,a)=>{for(let o=0;o<n;o++){const c=e()*At,l=e()*At,f=r+e()*(a-r),u=Ea(e,i),h=.5+e()*.5;gv(t,()=>{t.globalAlpha=Math.min(s,.6),t.fillStyle=u,t.beginPath(),t.ellipse(c,l,f,f*h,0,0,7),t.fill()})}t.globalAlpha=1},Hd=(t,e,n=.6)=>`#${new ke(t).lerp(new ke(e),n).getHexString()}`,XT={asphalt(t,e,{base:n,wear:i=.05,cracks:s=0,patches:r=0}){t.fillStyle=Hd(n,"#a3a8b8",.38),t.fillRect(0,0,At,At),zd(t,e,12,["#000","#fff"],i*.18,50,120),s=0,tl(t,e,16e3,.16);for(let a=0;a<r;a++)t.fillStyle="rgba(0,0,0,.06)",t.fillRect(40+e()*300,40+e()*300,50+e()*90,40+e()*110);t.strokeStyle="rgba(0,0,0,.35)",t.lineWidth=1.4;for(let a=0;a<s;a++){let o=40+e()*430,c=30+e()*200;t.beginPath(),t.moveTo(o,c);for(let l=0;l<8;l++)t.lineTo(o+=(e()-.5)*34,c+=e()*32);t.stroke()}},blocks(t,e,{base:n,joint:i,cols:s=8,rows:r=8,by:a=.1,round:o=3,gap:c=2,colors:l}){a*=.5,t.fillStyle=Hd(i,l?l[0]:n),t.fillRect(0,0,At,At);const f=At/s,u=At/r;for(let h=0;h<r;h++)for(let d=0;d<=s;d++){const p=(d-h%2/2)*f,x=l?Ea(e,l):n;t.fillStyle=kd(_i(d%s*97+h*13+5),x,a),t.beginPath(),t.roundRect(p+c/2,h*u+c/2,f-c,u-c,o),t.fill()}tl(t,e,9e3,.12)},brick(t,e,{base:n,joint:i,by:s=.1}){s*=.5,t.fillStyle=Hd(i,n),t.fillRect(0,0,At,At);const r=32;for(let a=-1;a<17;a++)for(let o=-2;o<17;o++){const c=((o-a)%4+4)%4;(c===0||c===2)&&(t.fillStyle=kd(_i((o+32)%16*31+(a+32)%16*7),n,s),c===0?t.fillRect(o*r+1,a*r+1,r*2-2,r-2):t.fillRect(o*r+1,a*r+1,r-2,r*2-2))}tl(t,e,9e3,.12)},planks(t,e,{base:n,n:i=16}){const s=At/i;for(let r=0;r<i;r++){t.fillStyle=kd(e,n,.1),t.fillRect(0,r*s,At,s-2),t.fillStyle="rgba(30,18,8,.75)",t.fillRect(0,r*s+s-2,At,2),t.strokeStyle="rgba(60,36,18,.2)";for(let a=0;a<3;a++){const o=r*s+4+e()*(s-8);t.beginPath(),t.moveTo(0,o),t.lineTo(At,o),t.stroke()}}tl(t,e,6e3,.12)},ground(t,e,{base:n,spots:i,n:s=90,a:r=.3,lo:a=8,hi:o=46,fine:c=.16}){t.fillStyle=n,t.fillRect(0,0,At,At),zd(t,e,s,i,r,a,o),tl(t,e,14e3,c,2.4)},water(t,e,{base:n,light:i}){t.fillStyle=n,t.fillRect(0,0,At,At),zd(t,e,24,["#000814",i],.1,40,130);for(let s=0;s<230;s++){const r=e()*At,a=e()*At,o=14+e()*60;gv(t,()=>{t.strokeStyle=i,t.globalAlpha=.1+o/74*.3,t.lineWidth=1+o/40,t.beginPath(),t.moveTo(r,a),t.quadraticCurveTo(r+o/2,a-6,r+o,a),t.stroke()})}t.globalAlpha=1},waves(t,e,{base:n,dark:i}){t.fillStyle=n,t.fillRect(0,0,At,At),t.fillStyle=i;for(let s=-1;s<5;s++){t.beginPath();for(let r=0;r<=At;r+=8)t.lineTo(s*128+40*Math.sin(r/At*12.566),r);for(let r=At;r>=0;r-=8)t.lineTo(s*128+58+40*Math.sin(r/At*12.566),r);t.fill()}t.strokeStyle="rgba(120,115,105,.3)",t.lineWidth=1;for(let s=0;s<64;s++)t.beginPath(),t.moveTo(0,s*8),t.lineTo(At,s*8),t.moveTo(s*8,0),t.lineTo(s*8,At),t.stroke()}};let Gd=new Map,xv=[];function qT(t,e){const n=JSON.stringify(t)+e;if(Gd.has(n))return Gd.get(n);const[i,s,,r=.92]=t,a=$n(At,At,c=>XT[i](c,_i(7),s));a.wrapS=a.wrapT=kl;const o=new cp({map:a,roughness:i==="water"?.16:e?.24:r,metalness:i==="water"?.25:0,color:e&&i!=="water"?"#a4a9b2":"#ffffff"});return i==="water"&&xv.push(a),Gd.set(n,o),o}const YT=t=>{for(const e of xv)e.offset.set(Math.sin(t*.3)*.03,t*.018)},Vd=new Map;function KT(t,e,n,i,s,r,a){const o=t[2]||7.5,c=`${n},${i},${o}`;if(!Vd.has(c)){const f=new pr(n,i).rotateX(-Math.PI/2),u=f.attributes.uv;for(let h=0;h<4;h++)u.setXY(h,u.getX(h)*n/o,u.getY(h)*i/o);Vd.set(c,f)}const l=new Zt(Vd.get(c),qT(t,e));return l.position.set(s,r,a),l.receiveShadow=!0,l}const h0=(t,e,n)=>Nn(`cone${t},${e},${n}`,()=>cs(new sp(t,e,n))),Ja=t=>Nn(`clump${t}`,()=>{const e=new Pu(1,1),n=e.attributes.position;for(let i=0;i<n.count;i++){const s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=1+.17*Math.sin(s*5+t*2.1)*Math.cos(a*4+t)+.09*Math.sin(r*9+t)+.05*Math.sin(s*13+a*11);n.setXYZ(i,s*o,r*o,a*o)}return cs(e)}),lC=(t=18)=>Nn(`dome${t}`,()=>new Da(1,t,9,0,6.2832,0,1.5708).toNonIndexed()),JT=(t,e,n)=>Nn(`gable${t},${e},${n}`,()=>cs(new Io(new rc([new de(-t/2,0),new de(t/2,0),new de(0,e)]),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2))),Wd=(t,e,n,i,s)=>Nn(`hip${t},${e},${n},${i},${s}`,()=>{const r=[[-t,-e],[t,-e],[t,e],[-t,e]].map(([f,u])=>[f/2,0,u/2]),a=[[-i,-s],[i,-s],[i,s],[-i,s]].map(([f,u])=>[f/2,n,u/2]),o=[],c=(f,u,h,d)=>o.push(...f,...h,...u,...f,...d,...h);for(let f=0;f<4;f++){const u=(f+1)%4;c(r[f],r[u],a[u],a[f])}c(a[0],a[1],a[2],a[3]);const l=new jt;return l.setAttribute("position",new St(o,3)),cs(l)}),cC=(t,e,n,i)=>Nn(`arch${t},${e},${n},${i}`,()=>{const s=new rc;return s.moveTo(-t/2-n,0),s.lineTo(-t/2-n,e+n),s.lineTo(t/2+n,e+n),s.lineTo(t/2+n,0),s.lineTo(t/2,0),s.lineTo(t/2,e-t/2),s.absarc(0,e-t/2,t/2,0,Math.PI,!1),s.lineTo(-t/2,0),cs(new Io(s,{depth:i,bevelEnabled:!1,curveSegments:8}).translate(0,0,-i/2))}),Ci=(t,e,n,i,s,r={})=>{const a=new I(...e),o=new I(...n),c=new Gs(i*(r.taper||1),i,a.distanceTo(o),6).toNonIndexed();c.applyQuaternion(new ls().setFromUnitVectors(new I(0,1,0),o.clone().sub(a).normalize())),t.add(c,s,(a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2,r)},Vg=Nn("frond",()=>{const t=[],n=(s,r)=>{const a=s/6,o=Math.sin(Math.min(1,a*1.15+.12)*Math.PI)*.3;return[a*2.6,.55*Math.sin(a*2.2)-a*a*1.35-(r?.14:0),r*o]};for(let s=0;s<6;s++)for(const r of[-1,1])t.push(...n(s,0),...n(s+1,0),...n(s,r),...n(s+1,0),...n(s+1,r),...n(s,r));const i=new jt;return i.setAttribute("position",new St(t,3)),cs(i)}),ZT=cs(new lp(1,0)),gs={m:"leaf"},Lf=["#3f6b34","#4f7d3c","#335a2e"],Wg=["#2f7a3c","#3f9148","#22622f"],QT={palm(t,e,n,{trunk:i="#8d7458",tones:s=Wg,n:r=11,size:a=1}={}){const o=(n()-.5)*1.6;let c=[0,0,0];for(let l=1;l<=6;l++){const f=l/6,u=[o*f*f,e*f,o*.4*f*f];Ci(t,c,u,.2-f*.08,l%2?i:"#7d664d"),c=u}for(let l=0;l<r;l++)t.add(Vg,s[l%s.length],c[0],c[1]-.05,c[2],{ry:l*2.4,rz:l%3*.2-.12,s:a*(.85+n()*.3),...gs});for(let l=0;l<3;l++)t.ball(.14,"#7a5a2e",c[0]+Math.cos(l*2)*.22,c[1]-.25,c[2]+Math.sin(l*2)*.22)},round(t,e,n,{trunk:i="#5d4a3b",tones:s=Lf,wide:r=1,n:a=11}={}){Ci(t,[0,0,0],[.1,e*.55,0],.17,i,{taper:.7});for(let o=0;o<3;o++)Ci(t,[.08,e*.45,0],[Math.cos(o*2.1)*r,e*.72,Math.sin(o*2.1)*r],.08,i);for(let o=0;o<a;o++){const c=o*2.4,l=Math.sqrt(o/a)*1.5*r;t.add(Ja(o%6),s[o%s.length],Math.cos(c)*l,e*(.72+.16*(1-o/a))+o%3*.16,Math.sin(c)*l,{s:(.62+n()*.34)*Math.max(.8,r*.85),ry:n()*6,...gs})}},umbrella(t,e,n,{trunk:i="#7a5a44",tones:s=["#3b6236","#4a743d","#2f5230"],wide:r=2.4}={}){Ci(t,[0,0,0],[.25,e*.7,0],.2,i,{taper:.7});for(let a=0;a<5;a++)Ci(t,[.22,e*.62,0],[Math.cos(a*1.26)*r*.7,e*.9,Math.sin(a*1.26)*r*.7],.07,i);for(let a=0;a<14;a++){const o=a*2.4,c=Math.sqrt(a/14)*r;t.add(Ja(a%6),s[a%3],Math.cos(o)*c,e*.95+(n()-.5)*.25,Math.sin(o)*c,{s:[.95,.48,.95],ry:n()*6,...gs})}},cypress(t,e,n){t.cyl(.1,.14,.6,"#5d4a3b",0,.3,0);for(let i=0;i<7;i++){const s=i/7;t.add(Ja(i%6),["#2c4d32","#365a39","#244229"][i%3],0,.7+e*s*.92,0,{s:[.62*Math.sin((s*.8+.22)*Math.PI)+.08,e*.13,.62*Math.sin((s*.8+.22)*Math.PI)+.08],ry:i+n(),...gs})}},pine(t,e,n,{snow:i=!1,tones:s=["#27503f","#2f5d47","#1f4336"],wide:r=1}={}){t.cyl(.12,.2,e*.3,"#5b4638",0,e*.13,0);for(let a=0;a<7;a++){const o=a/7,c=e*.24*(1.06-o)*r;t.add(h0(1,1,9),s[(n+a)%3],Math.sin(a*2+n)*.08,e*(.26+o*.68),0,{ry:a*.9+n,s:[c,e*.24,c],...gs}),i&&t.add(h0(1,1,9),"#f2f6fa",Math.sin(a*2+n)*.08,e*(.26+o*.68)+e*.045,0,{ry:a*.9+n,s:[c*.8,e*.19,c*.8]})}},bush(t,e,n=Lf,i=5,s=1){for(let r=0;r<i;r++)t.add(Ja(r%6),n[r%n.length],(e()-.5)*1.7*s,(.3+e()*.3)*s,(e()-.5)*1.7*s,{s:[(.5+e()*.35)*s,(.42+e()*.28)*s,(.5+e()*.35)*s],ry:e()*6,...gs})},fern(t,e,{tones:n=Wg,size:i=1,n:s=8}={}){for(let r=0;r<s;r++)t.add(Vg,n[r%n.length],0,.2,0,{ry:r*2.4+e(),rz:.5+e()*.3,s:i*(.55+e()*.25),...gs})},hedge(t,e,n=Lf,i=.9,s=.9){const r=Math.ceil(e/.6);t.box(s*.9,i*.8,e,n[2],0,i*.4,0,.1,gs);for(let a=0;a<r;a++)for(const o of[-.24,.24])t.add(Ja((a+(o>0?2:0))%6),n[(a*2+(o>0?1:0))%n.length],o*s,i*.72,-e/2+(a+.5)*(e/r),{s:[s*.46,i*.42,.42],ry:a,...gs})},flowers(t,e,n,i=26,s=1.4,r=1.4,a=.5){for(let o=0;o<i;o++)t.add(ZT,Ea(e,n),(e()-.5)*s,a+(e()-.5)*.35,(e()-.5)*r,{s:.09+e()*.09,...gs})},rock(t,e,n=["#77757a","#8a878b","#646267"],i=1){t.add(Ja(Math.floor(e()*6)),Ea(e,n),0,.08*i,0,{s:[(.5+e()*.5)*i,(.35+e()*.35)*i,(.5+e()*.5)*i],ry:e()*6})}},uu=["#ffd48a","#ffe2ae","#f7bf70"];function fC(t,e,n){const{w:i=7,d:s=7,h:r=9,wall:a="#ddd",trim:o=pv,floors:c=3,cols:l=3,roof:f="flat",tiles:u="#7a4a3a",lit:h=!1,cam:d=1,ground:p=null,base:x=0,ww:m=.9,wh:g=1.35,sill:_=!0,balcony:M=null,shutters:b=null,awning:T=null,door:S=null,win:v=mv,arched:y=!1,rise:P=1.9,rail:A=qi}=n;t.box(i,r,s,a,0,r/2,0,.01);const D=i/2,L=r/c,O=d*s/2;x&&t.box(i+.1,x,s+.1,n.baseColor||"#8e8a84",0,x/2,0,.01);const F=(B,G,Z,X)=>{const R=h&&e()<.62,U=R?Ea(e,uu):v,V=R?{glow:!0}:{m:"glass"},ne=X==="end",$=(re,ge,ze,le,Ne,Ye,Fe)=>ne?t.box(ze,ge,re,le,B,G+Ye,Z+d*Ne,.01,Fe):t.box(re,ge,ze,le,B+Ne,G+Ye,Z,.01,Fe);if($(.08,g+.22,m+.22,o,.02,0),$(.08,g,m,U,.05,0,V),$(.1,.05,m,o,.055,.1),_&&$(.24,.08,m+.36,o,.09,-g/2-.12),y&&$(.09,.2,m*.6,o,.03,g/2+.16),b)for(const re of[-1,1])ne?t.box(.34,g,.07,b,B+re*(m/2+.26),G,Z+d*.05,.01):t.box(.07,g,.34,b,B+.05,G,Z+re*(m/2+.26),.01)},W=s/l;for(let B=p?1:0;B<c;B++){const G=L*(B+.52);for(let Z=0;Z<l;Z++){const X=-s/2+W*(Z+.5);if(!B&&S&&Z===Math.floor(l/2)){t.box(.1,2.15,1.05,o,D+.03,1.08,X,.01).box(.12,1.95,.85,S,D+.05,.98,X,.01).box(.7,.16,1.3,"#a9a5a0",D+.35,.08,X,.01);continue}if(F(D,G,X),M&&B>=(M.from??1)&&(M.every||Z%2===0)){t.box(.85,.1,M.every?W:m+.7,M.slab||o,D+.42,G-g/2-.2,X,.01);const R=M.every?W:m+.7;if(M.glass)t.box(.05,.75,R,"#9fc4c8",D+.82,G-g/2+.2,X,.01,{m:"glass"});else{t.box(.05,.05,R,A,D+.82,G-g/2+.55,X,.01);for(let U=0;U<6;U++)t.box(.035,.68,.035,A,D+.82,G-g/2+.2,X-R/2+(U+.5)*(R/6),.005)}}}for(let Z=0;Z<Math.max(1,Math.round(i/3));Z++)F(-i/2+i/Math.max(1,Math.round(i/3))*(Z+.5),G,O,"end")}if(p){t.box(.1,L*.82,s*.92,p,D+.02,L*.45,0,.01).box(.1,L*.55,s*.8,h?"#ffdf9c":v,D+.06,L*.42,0,.01,h?{glow:!0}:{m:"glass"}).box(.24,.42,s*.96,p,D+.08,L*.9,0,.01);for(const B of[-.18,.18])t.box(.13,L*.6,.08,p,D+.07,L*.42,B*s,.01);if(T){const B=Math.round(s/.7);for(let G=0;G<B;G++)t.box(1.35,.06,s*.92/B,T[G%T.length],D+.72,L*.76,-s*.46+(G+.5)*(s*.92/B),.01,{rz:-.34})}}if(f==="flat")t.box(i+.3,.42,s+.3,o,0,r+.1,0,.02).box(i-.3,.06,s-.3,n.top||"#8f8d8a",0,r+.33,0,.01);else if(f==="gable"){const B=Math.atan2(P,s/2+.4),G=Math.hypot(P,s/2+.55);t.add(JT(s,P,i-.02),a,0,r,0,{ry:Math.PI/2});for(const Z of[-1,1])t.box(i+.9,.18,G,u,.05,r+P/2-.02,Z*(s/4+.14),.01,{rx:Z*B})}else if(f==="hip")t.box(i+.7,.16,s+.7,o,0,r+.05,0,.01).add(Wd(i+.8,s+.8,P,i*.35,s*.12),u,0,r+.12,0);else if(f==="mansard"){t.box(i+.4,.22,s+.3,o,0,r+.05,0,.02).add(Wd(i,s,1.9,i-1.3,s-.9),u,0,r+.14,0).add(Wd(i-1.3,s-.9,.5,i-3.6,s-2.6),"#6c757e",0,r+2.04,0);for(let B=0;B<l;B++){const G=-s/2+W*(B+.5),Z=h&&e()<.5;t.box(.75,1.2,.95,o,D-.38,r+.98,G,.02).box(.08,.85,.62,Z?uu[0]:v,D+.01,r+.95,G,.01,Z?{glow:!0}:{m:"glass"})}for(const B of[-1,1])t.box(.7,1.3,1.1,"#b9a68b",-.6,r+2.9,B*(s/2-.7),.02)}}function uC(t,e,{w:n=9,d:i=9,h:s=26,glass:r="#4c7684",frame:a="#dfe3e4",lit:o=!1,cam:c=1,step:l=2.4,fins:f=!0}){t.box(n,s,i,r,0,s/2,0,.02,{m:"glass"});const u=Math.floor(s/l);for(let h=1;h<=u;h++)if(t.box(n+.16,.16,i+.16,a,0,h*l,0,.01),o)for(let d=0;d<4;d++)e()<.45&&t.box(.05,l*.6,i/4-.35,Ea(e,uu),n/2+.03,(h-.5)*l,-i/2+(d+.5)*(i/4),.01,{glow:!0}),e()<.4&&t.box(n/4-.35,l*.6,.05,Ea(e,uu),-n/2+(d+.5)*(n/4),(h-.5)*l,c*(i/2+.03),.01,{glow:!0});if(f)for(let h=0;h<=4;h++)t.box(.12,s,.1,a,n/2+.05,s/2,-i/2+h*i/4,.01).box(.1,s,.12,a,-n/2+h*n/4,s/2,c*(i/2+.05),.01);t.box(n+.5,3.1,i+.5,o?"#ffe3b0":"#33454c",0,1.6,0,.02,o?{glow:!0}:{m:"glass"}).box(n+1.6,.22,i+1.2,a,.3,3.25,0,.03)}const dC={table(t,e="#8a6a48",n){t.cyl(.42,.42,.05,n||e,0,.74,0).cyl(.04,.05,.72,qi,0,.37,0).cyl(.24,.26,.04,qi,0,.03,0);for(const i of[-.72,.72])t.box(.4,.05,.4,e,0,.45,i,.01).box(.4,.45,.05,e,0,.7,i*1.26,.01).box(.32,.43,.32,qi,0,.22,i,.01)},parasol(t,e,n=e,i=2.3,s=1.25){t.cyl(.035,.035,i,"#cfc9bd",0,i/2,0);for(let r=0;r<8;r++)t.add(Nn(`para${s}`,()=>{const o=new jt;return o.setAttribute("position",new St([0,.42,0,s*Math.cos(-.3927),0,s*Math.sin(-.3927)*-1,s*Math.cos(.3927),0,-s*Math.sin(.3927)],3)),cs(o)}),r%2?n:e,0,i,0,{ry:r*.7854,m:"leaf"})},lounger(t,e){t.box(1.7,.08,.6,e,0,.3,0,.02).box(.65,.08,.6,e,-.95,.5,0,.02,{rz:-.7});for(const n of[-.7,.7])t.box(.05,.28,.5,"#d8d2c6",n,.14,0,.01)},bike(t,e){const n=Nn("ring",()=>new Lu(.33,.028,5,14).toNonIndexed());for(const i of[-.52,.52])t.add(n,qi,0,.35,i,{ry:Math.PI/2});Ci(t,[0,.35,.52],[0,.8,.28],.025,e),Ci(t,[0,.35,.52],[0,.38,.05],.025,e),Ci(t,[0,.38,.05],[0,.8,.28],.025,e),Ci(t,[0,.38,.05],[0,.82,-.36],.025,e),Ci(t,[0,.35,-.52],[0,1,-.34],.025,e),t.box(.5,.04,.05,qi,0,1.02,-.32,.01).box(.13,.06,.26,qi,0,.88,.3,.02)},bench(t,e="#7d5c3e"){for(let n=0;n<3;n++)t.box(.13,.05,1.7,e,-.17+n*.17,.46,0,.01).box(.05,.13,1.7,e,-.32-n*.03,.62+n*.16,0,.01);for(const n of[-.65,.65])t.box(.5,.45,.07,qi,0,.22,n,.01).box(.06,.6,.07,qi,-.36,.72,n,.01)},boat(t,e,n="#c9b08a",i=null,s=5){t.add(Nn(`boat${s}`,()=>{const r=new rc;return r.moveTo(-.9,-s/2),r.lineTo(.9,-s/2),r.lineTo(1.05,s*.1),r.quadraticCurveTo(.8,s*.38,0,s/2),r.quadraticCurveTo(-.8,s*.38,-1.05,s*.1),cs(new Io(r,{depth:.75,bevelEnabled:!1}).rotateX(-Math.PI/2))}),e,0,-.1,0).box(1.5,.05,s*.62,n,0,.66,s*.14,.01),i&&t.box(1.2,.85,s*.28,i,0,1.05,s*.12,.05).box(1.22,.3,s*.24,mv,0,1.2,s*.12,.02,{m:"glass"}).box(1.4,.08,s*.34,pv,0,1.5,s*.12,.02)},bin:(t,e="#3c5a4a")=>t.cyl(.26,.23,.85,e,0,.45,0).cyl(.28,.28,.07,qi,0,.9,0),planter(t,e,n=1.6,i=Lf,s="#a08d7a"){t.box(.7,.5,n,s,0,.25,0,.03),QT.hedge(t,n-.15,i,1,.7)},vending(t,e,n="#d8dde0"){t.box(.8,1.95,1.1,n,0,.98,0,.04).box(.06,.95,.92,e?"#f2fbff":"#c4d8de",.4,1.3,0,.01,e?{glow:!0}:{m:"glass"});for(let i=0;i<10;i++)t.box(.05,.22,.1,["#c93a2b","#2b66b0","#3a8a55","#e0a52a","#efefef"][i%5],.44,i<5?1.5:1.12,-.34+i%5*.17,.01);t.box(.06,.18,.7,qi,.4,.42,0,.01)},mast(t,e,n=0){t.cyl(.13,.17,e,"#77746f",0,e/2,0).box(.12,.12,1.9,"#5c5a58",0,e-.6,0,.01).box(.12,.12,1.4,"#5c5a58",0,e-1.3,0,.01).cyl(.24,.24,.8,"#8b9092",.32,e-2.2,0);for(let i=0;i<n;i++)t.box(.022,.022,15,"#1e1e22",0,e-.55-i%2*.7,0,.004)}},jT={guard(t,e,n="#b9bfc3"){t.box(.07,.3,e,n,0,.62,0,.01,{m:"trim"}).box(.1,.07,e,"#dfe3e5",.02,.7,0,.01,{m:"trim"});for(let i=-e/2+1;i<e/2;i+=2)t.box(.1,.7,.12,"#8b9195",-.07,.35,i,.01)},timber(t,e,n="#7a5a3e",i){for(const s of[.42,.82])t.box(.1,.17,e,n,0,s,0,.01);for(let s=-e/2+1;s<e/2;s+=2)t.box(.18,1.02,.18,"#694c34",0,.51,s,.01);i&&t.box(.18,.09,e,"#f4f8fb",0,.94,0,.03)},rope(t,e){for(let n=-e/2+1;n<e/2;n+=2)t.cyl(.1,.12,.95,"#a98b66",0,.47,n).cyl(.12,.12,.06,"#efe7d8",0,.96,n);for(const n of[.5,.8])t.box(.06,.06,e,"#d8c7a4",0,n,0,.02)},iron(t,e,n="#1d2023"){for(const i of[.18,.92])t.box(.05,.05,e,n,0,i,0,.01,{m:"trim"});for(let i=-e/2+.25;i<e/2;i+=.5)t.box(.035,.98,.035,n,0,.52,i,.005,{m:"trim"});for(let i=-e/2+1;i<e/2;i+=3)t.box(.1,1.08,.1,n,0,.54,i,.01).ball(.08,n,0,1.12,i)},stone(t,e,n="#c9b796",i="#ddd0b6"){t.box(.34,.72,e,n,0,.36,0,.02).box(.46,.12,e,i,0,.78,0,.02);for(let s=-e/2+1;s<e/2;s+=3)t.box(.48,.96,.48,i,0,.48,s,.03)},plaster(t,e){t.box(.42,.74,e,"#f7f5f0",0,.37,0,.12)},glass(t,e){t.box(.16,.14,e,"#cfd4d6",0,.07,0,.02).box(.07,.06,e,"#d9dee0",0,1,0,.02,{m:"chrome"});for(let n=-e/2+1;n<e/2;n+=2)t.box(.035,.72,1.86,"#a9cdd2",0,.55,n,.008,{m:"glass"})},striped(t,e,n="#e6b422",i="#26272b"){for(let s=0,r=e/1.5;s<r;s++)t.box(.3,.52,1.5,s%2?n:i,0,.26,-e/2+(s+.5)*1.5,.03)},bollards(t,e,n="#3b4a50"){for(let i=-e/2+.75;i<e/2;i+=1.5)t.cyl(.09,.11,.9,n,0,.45,i).cyl(.1,.1,.08,"#e8e4da",0,.76,i);t.box(.05,.05,e,n,0,.6,0,.01)}},eA={modern(t,e,n="#8d949a"){Ci(t,[0,0,0],[0,7.2,0],.1,n),Ci(t,[0,7.1,0],[2.3,7.6,0],.06,n),t.box(1.1,.09,.3,n,2.5,7.62,0,.03).box(.9,.04,.22,e?"#fff0cc":"#e3e8e8",2.5,7.56,0,.01,{glow:e})},lantern(t,e,n="#1e2124",i=1){t.cyl(.16,.2,.7,n,0,.35,0).cyl(.07,.09,4.2,n,0,2.6,0).cyl(.12,.12,.1,n,0,3.6,0);const s=r=>t.cyl(.24,.14,.5,e?"#ffdd97":"#d6dcd6",r,4.95,0,{glow:e}).add(h0(.32,.3,6),n,r,5.36,0).box(.34,.05,.34,n,r,4.68,0,.01);i>1?(t.box(1.5,.06,.06,n,0,4.5,0,.01),s(-.7),s(.7)):s(0)},globe(t,e,n="#d9dcda"){t.cyl(.07,.1,4.4,n,0,2.2,0).ball(.34,e?"#ffeec4":"#f3f3ee",0,4.65,0,{glow:e})},timber(t,e){t.box(.2,4.6,.2,"#6b4e36",0,2.3,0,.02).box(1,.14,.14,"#6b4e36",.4,4.4,0,.02).box(.34,.5,.34,e?"#ffd690":"#e2dccb",.8,4,0,.02,{glow:e}).box(.44,.08,.44,"#2c2a28",.8,4.3,0,.01)}},$d=new Map,$g=new us(1,1,1);function tA(t,{bg:e="#b5281e",fg:n="#fff",tall:i=!1,lit:s=!1,edge:r=""}={}){const a=`${t}|${e}|${n}|${i}|${s}`;if($d.has(a))return $d.get(a);const o=i?96:320,c=i?320:96,l=$n(o,c,u=>{if(u.fillStyle=e,u.fillRect(0,0,o,c),u.strokeStyle=r||n,u.lineWidth=4,u.strokeRect(6,6,o-12,c-12),u.fillStyle=n,u.textAlign="center",u.textBaseline="middle",i){const h=[...t],d=Math.min(72,280/h.length);u.font=`900 ${d*.92}px "Overpass", sans-serif`,h.forEach((p,x)=>u.fillText(p,o/2,c/2+(x-(h.length-1)/2)*d))}else u.font='900 56px "Overpass", sans-serif',u.fillText(t,o/2,c/2+5,o-34)}),f=s?new Yt({map:l}):new cp({map:l,roughness:.6});return $d.set(a,f),f}const nA=.93;function iA(t,e,n,i,s,r){const a=Object.fromEntries(Object.entries(t.parts).map(([d,p])=>[d,p.length]));t.at(e,0,n,i,s,()=>r(t));const o=Object.entries(t.parts).flatMap(([d,p])=>p.slice(a[d])),c=new fs;for(const d of o)d.computeBoundingBox(),c.union(d.boundingBox);const l=e>=17&&c.max.x-c.min.x>4,f=Math.max(2.4,((l?c.min.x:e)-9.7)/nA),u=f/c.max.y;if(u>=1)return;const h=new yt().makeTranslation(e,0,n).multiply(new yt().makeScale(l?1:u,u,l?1:u)).multiply(new yt().makeTranslation(-e,0,-n));for(const d of o)d.applyMatrix4(h)}function sA(t,e,n,i=1){const s=new In,r=new Mi,a=n.lit,o=n.wet,c=-t*Ms,l=c-Ms/2,f=e.road,u=_i(i*31+t*7+303),h=n.weather==="snow"||!!e.snow,d=(M,b,T,S)=>s.add(KT(M,o,b,Ms,T,S,l));d(f.lane,8.4,0,.012);for(const M of[-1,1])d(f.bay,5.4,M*6.9,.012);const p=f.line||"#e9e7e2",x=f.kerb||"#bdbab4";if(f.dash!==!1)for(let M=0;M<5;M++)r.box(.15,.02,2.7,p,0,.018,c-3-M*6,.004);for(const M of[-1,1]){const b=_i(i*131+t*17+(M>0?5:2)),T=M>0?Math.PI:0,S={k:r,r:b,side:M,lit:a,wet:o,snow:h,cam:1,index:t+60,sea:M===(e.sea||0),put:(v,y,P,A=0,D=1)=>{M<0?r.at(-v,0,c-y,A,D,()=>P(r)):iA(r,v,c-y,v>=17?A:T+A,D,P)},ground:(v,y,P,A=.02)=>d(v,P-y,M*(y+P)/2,A),sign:(v,y,P,A,D,L,O={})=>{const F=new Zt($g,tA(v,{...O,tall:L>D,lit:a&&O.neon!==!1})),W=M>0&&P>2?.58:1;F.scale.set(D*(L>D?W:1),L*W,.12),F.position.set(M>0&&y>14?40-y:M*y,P*W,c-A),O.road&&(F.rotation.y=Math.PI/2),F.castShadow=!0,s.add(F)}};r.box(.16,.02,Ms,p,M*4.25,.018,l,.004).box(.32,.2,Ms,x,M*9.75,.06,l,.02),d(f.walk,2.6,M*11.2,.09),d(S.snow&&f.snowy?f.snowy:M<0?f.left:f.right,60,M*42.4,-.02),r.at(M*9.88,.1,l,T,1,()=>jT[S.sea&&e.seaRail||e.rail](r,Ms,e.railColor,S.snow));for(const v of e.lamps||(a?[7,22]:[M<0?7:22]))if(r.at(M*10.5,0,c-v,T,M<0?1:.8,()=>eA[e.lamp](r,a,e.lampColor)),a){const y=ei(Fu(),16,20,M*7.4,.06,c-v,!1);s.add(y)}e.build(S)}const m=u()<.5?-1:1,g=c-Ms*.44;r.cyl(.05,.05,2.7,$T,m*10.7,1.3,g);const _=new Zt($g,XE());return _.scale.set(.95,.95,.06),_.position.set(m*10.7,2.6,g),_.castShadow=!0,s.add(_),s.add(r.build()),s}function rA(t){const e=new Set(Object.values(oc));t.traverse(n=>{n.isMesh&&e.has(n.material)&&n.geometry.dispose()})}const aA={day:{sky:"#a5cfe6",sun:"#fff2dc",sunI:3,fill:"#d3e4f0",shade:"#8d86a8",amb:1.55,dir:[-11,27,15],night:0},sunset:{sky:"#eab48c",sun:"#ffd09a",sunI:3.3,fill:"#efd6e6",shade:"#a583b4",amb:1.95,dir:[-19,20,12],night:.35},night:{sky:"#2c3f68",sun:"#d3d8f2",sunI:1.9,fill:"#a9b9e4",shade:"#7672a6",amb:2.3,dir:[-11,26,14],night:1}},nl=(t,e,n)=>`#${new ke(t).lerp(new ke(e),n).getHexString()}`;function vv({time:t,weather:e},n={}){const i={...aA[t],time:t,weather:e,lit:t==="night",far:1,wet:e==="rain"};i.sky=n[t]||i.sky,i.lit&&(i.sky=nl(i.sky,"#5870a8",.35));const s=t==="night"?"#334264":t==="sunset"?"#b79c93":"#a9b3ba";return e==="rain"&&Object.assign(i,{sky:nl(i.sky,s,.75),sun:nl(i.sun,"#cfd8e0",.6),sunI:i.sunI*.42,amb:i.amb*1.3,far:.88}),e==="snow"&&Object.assign(i,{sky:nl(i.sky,t==="night"?"#46577c":"#dbe4ea",.6),sunI:i.sunI*.7,amb:i.amb*1.1,far:.92}),e==="haze"&&Object.assign(i,{sky:nl(i.sky,n.haze||"#d3d3cb",.6),sunI:i.sunI*.8,amb:i.amb*1.1,far:.84}),i}function _v(t,e){const n=new Do,i=new Da(10,24,16),s=i.attributes.position,r=[],a=new ke(e.sky),o=new ke(e.shade).multiplyScalar(.6),c=a.clone().lerp(new ke("#ffffff"),e.night===1?.05:.35),l=new ke,f=new I(...e.dir).normalize(),u=new I;for(let x=0;x<s.count;x++){u.fromBufferAttribute(s,x).normalize(),l.copy(u.y>0?c:o).lerp(a,1-Math.min(1,Math.abs(u.y)*2.2));const m=Math.max(0,u.dot(f))**24;l.lerp(new ke(e.sun).multiplyScalar(1+e.sunI),m*.8),l.toArray(r,x*3)}i.setAttribute("color",new St(r,3));const h=new Yt({vertexColors:!0,side:Vn});n.add(new Zt(i,h));const d=new Xl(t),p=d.fromScene(n,.04);return d.dispose(),i.dispose(),h.dispose(),p}function oA(){const e=new I(56,26,70),n={value:0},i={value:new I},s=c=>{const l=[],f=[];for(let p=0;p<900;p++){const x=[Math.random()*e.x,Math.random()*e.y,Math.random()*e.z];for(const m of c?[0,1]:[0])l.push(...x),f.push(m)}const u=new jt;u.setAttribute("position",new St(l,3)),u.setAttribute("end",new St(f,1));const h=new Bs({transparent:!0,depthWrite:!1,uniforms:{t:n,at:i,box:{value:e},px:{value:1}},vertexShader:`attribute float end; uniform float t, px; uniform vec3 at, box; void main(){ vec3 p = position; p.y -= t * ${c?"34.":"3.2"}; ${c?"p.x += t * 3.;":"p.x += sin(t * .7 + position.z) * 1.4; p.z += cos(t * .5 + position.x) * 1.1;"} p = mod(p - at, box) + at; p.x -= box.x * .5; p.z -= box.z * .5; p.y = mod(position.y - t * ${c?"34.":"3.2"}, box.y); ${c?"p.y += end * 1.1; p.x -= end * .1;":""} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${c?"":"gl_PointSize = px * (70. + 50. * fract(position.x * 7.)) / gl_Position.w;"} }`,fragmentShader:c?"void main(){ gl_FragColor = vec4(.82, .88, .95, .3); }":"void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(1., 1., 1., .85 * smoothstep(.5, .2, d)); }"}),d=c?new CM(u,h):new LM(u,h);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=6,d},r=s(!0),a=s(!1),o=new In;return o.add(r,a),{group:o,set(c){r.visible=c==="rain",a.visible=c==="snow"},update(c,l,f,u){n.value+=c,i.value.set(l,0,f),a.material.uniforms.px.value=u}}}let Di,Mv=4,bv=!1;function lA(t){if(!t.extensions.has("EXT_color_buffer_float"))return;const e=t.getContext(),n=e.createFramebuffer(),i=e.createRenderbuffer();e.bindFramebuffer(e.FRAMEBUFFER,n),e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,2,e.R11F_G11F_B10F,4,4),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,i),bv=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&e.getError()===e.NO_ERROR,e.deleteFramebuffer(n),e.deleteRenderbuffer(i),t.resetState()}function yv(t){Mv=t,Di&&Di.target.samples!==t&&(Di.target.dispose(),Di.target.samples=t)}function Sv(){const t=new ss(1,1,{...bv?{type:X0,format:q0}:{type:os},samples:Mv,depthTexture:new ya(1,1)}),e=new Bs({depthTest:!1,depthWrite:!1,uniforms:{pic:{value:t.texture},deep:{value:t.depthTexture},size:{value:new de},near:{value:1},far:{value:100},unit:{value:1},fade:{value:0}},vertexShader:"varying vec2 at; void main(){ at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform sampler2D pic, deep; uniform vec2 size; uniform float near, far, unit, fade; varying vec2 at;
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
      }`}),n=new jt;n.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3));const i=new Zt(n,e);i.frustumCulled=!1;const s=new Do;return s.add(i),{target:t,mat:e,scene:s,cam:new up}}const cA=6e3;function p0(t,e,n){Di||(Di=Sv()),t.setRenderTarget(Di.target);const i=t.compileAsync(e,n);return t.setRenderTarget(null),t.compile(Di.scene,Di.cam),Promise.race([i,new Promise(s=>setTimeout(s,cA))])}const Za=new de;function wp(t,e,n,i=0){Di||(Di=Sv()),t.getDrawingBufferSize(Za);const{target:s,mat:r}=Di,a=r.uniforms;(s.width!==Za.x||s.height!==Za.y)&&s.setSize(Za.x,Za.y),a.size.value.copy(Za),a.fade.value=i,a.near.value=n.near,a.far.value=n.far,a.unit.value=t.getPixelRatio(),t.setRenderTarget(s),t.render(e,n),t.setRenderTarget(null),t.render(Di.scene,Di.cam)}const Kr={window:60,slow:21,helped:.88,calm:900,most:8};function fA(t,e){const n=Math.min(t,2);return[[n,e&&t>=2?2:4],...n>1.5?[[1.75,2],[1.5,2]]:[[n,2]]].filter(([i,s],r,a)=>!r||i!==a[r-1][0]||s!==a[r-1][1])}const uA=t=>[...t].sort((e,n)=>e-n)[t.length>>1];function dA(t){let e=0,n=[],i=0,s="",r=0,a=Kr.calm,o=!1;const c=l=>{const f=e;return e=l,n=[],r=0,f!==l};return{get at(){return e},rest(){n=[]},feel(l){if(o||t<2||(n.push(l),n.length<Kr.window))return!1;const f=uA(n),u=f>Kr.slow;return n=[],s==="soft"&&(s="",f>i*Kr.helped)?(o=!0,c(0)):s==="sharp"&&(s="",u)?(a=Math.min(a*2,Kr.calm*Kr.most),c(e+1)):u?(r=0,e===t-1?!1:(i=f,s="soft",c(t-1))):(r+=Kr.window,e&&r>=a?(s="sharp",c(e-1)):!1)}}}const cf={near:2.5,learn:.08,back:.1,lost:6};function hA(){let t=0,e=0,n=0;return i=>{if(!t||Math.abs(i-t)>cf.near){(!t||++n>=cf.lost)&&(t=i,n=0);const r=Math.max(0,i+e);return e=0,r}n=0,t+=(i-t)*cf.learn,e+=i-t;const s=e*cf.back;return e-=s,t+s}}const pA=(t,e,n,i)=>{const s=Math.exp(-i);return n+(t-e)*s-(n-e)*(i<1e-4?1-i/2:(1-s)/i)},ao={map:[1536,1024],wide:[1792,1280],roof:12,step:2,spare:1.5,most:52,cars:7},mA=[[-1,-1],[1,-1],[-1,1],[1,1]],gA=new I,xA=new I(0,1,0);function vA(){let t="",e=null;const n=new yt,i=new I,s=new I,r=new I,a={from:-1e9,to:1e9};return{seen:a,fit(o,c,l,f){o.updateMatrixWorld(),n.lookAt(i.fromArray(c),gA,xA).invert();const u=[1e9,-1e9,1e9,-1e9];let h=-1e9,d=1e9,p=!1;for(const[b,T]of mA){if(s.set(b,T,.5).unproject(o).sub(o.position).normalize(),s.y>-.05){p=!0;break}for(const S of[0,ao.roof])r.copy(o.position).addScaledVector(s,(S-o.position.y)/s.y),S||(h=Math.max(h,r.z),d=Math.min(d,r.z)),r.z-=l,r.applyMatrix4(n),u[0]=Math.min(u[0],r.x),u[1]=Math.max(u[1],r.x),u[2]=Math.min(u[2],r.y),u[3]=Math.max(u[3],r.y)}p?(a.from=-1e9,a.to=1e9):(a.from=-h-ao.cars,a.to=-d+ao.cars),f!==t&&(t=f,e=null);const x=e||[0,0,0,0],{step:m,spare:g,most:_}=ao,M=x.map((b,T)=>{if(p)return T%2?_:-_;const S=T%2?1:-1;return S*Math.min(_,Math.max(S*b,Math.ceil((S*u[T]+g)/m)*m))});return e&&M.every((b,T)=>b===e[T])?null:e=M}}}function _A(t=document){for(const e of t.querySelectorAll(".roll")){const n=document.createElement("i");n.className="bar",n.setAttribute("aria-hidden","true"),n.append(document.createElement("b")),e.after(n);const i=n.firstElementChild,s=()=>{const c=e.clientHeight,l=e.scrollHeight,f=c>0&&l>c+2;if(e.classList.toggle("long",f),e.classList.toggle("more",f&&e.scrollTop<l-c-3),n.hidden=!f,!f)return;n.style.top=`${e.offsetTop+4}px`,n.style.height=`${c-8}px`;const u=Math.max(30,(c-8)*c/l);i.style.height=`${u}px`,i.style.transform=`translateY(${e.scrollTop/(l-c)*(c-8-u)}px)`};e.addEventListener("scroll",s,{passive:!0});const r=new ResizeObserver(s);r.observe(e);for(const c of e.children)r.observe(c);new MutationObserver(s).observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden","class"]});let a=null;n.addEventListener("pointerdown",c=>{a=[c.clientY,e.scrollTop],n.setPointerCapture(c.pointerId),c.preventDefault()}),n.addEventListener("pointermove",c=>{a&&(e.scrollTop=a[1]+(c.clientY-a[0])*(e.scrollHeight-e.clientHeight)/Math.max(1,n.clientHeight-i.offsetHeight))});for(const c of["pointerup","pointercancel"])n.addEventListener(c,()=>{a=null});const o=e.closest(".sheet");new MutationObserver(()=>{o.hidden||(e.scrollTop=0,s())}).observe(o,{attributes:!0,attributeFilter:["hidden"]})}}function po(t,e){if(t.style.fontSize=t.style.maxWidth="",!t.offsetWidth)return;const n=getComputedStyle(t);e&&(t.style.maxWidth=n.minWidth);for(let i=0;i<5;i++){const s=t.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight),r=t.firstElementChild.offsetWidth;if(r<=s+.5)return;t.style.fontSize=`${Math.floor(parseFloat(n.fontSize)*(s/r)*10)/10}px`}}const m0={high:23.5,wide:36,ahead:.56,x:-1},g0={high:33,wide:20.4,ahead:.32,x:-.5},Xg={wide:40,tall:43},du={wide:42,tall:18},MA=18,Xd={near:.96,far:1.03},bA=t=>{const e=t<1?g0:m0;return Math.max(e.high,e.wide/t)},ut=(t,e,n,i,s)=>`<path d="M${t} ${e}h${n}v${i}h${-n}z" fill="${s}"/>`,Rs=(...t)=>t.map((e,n)=>ut(0,n*20/t.length,30,20/t.length+.05,e)).join(""),hu=(t,...e)=>e.map((n,i)=>ut(i*t/e.length,0,t/e.length+.05,20,n)).join(""),ys=(t,e,n,i="#fff",s=0,r=5)=>`<path fill="${i}" d="M${Array.from({length:r*2},(a,o)=>{const c=s-Math.PI/2+o*Math.PI/r,l=o%2?n*(r===7?.45:.382):n;return`${(t+Math.cos(c)*l).toFixed(2)} ${(e+Math.sin(c)*l).toFixed(2)}`}).join("L")}z"/>`,la=(t,e,n)=>`<path d="${t}" stroke="${n}" stroke-width="${e}" fill="none"/>`,pu=t=>{const e=Math.hypot(t,20),n=20/e*.67,i=t/e*.67,s=t/2,r=(a,o,c)=>`M${s-c*a*o*n} ${10+c*i}l${a*s*1.2} ${o*12}`;return ut(0,0,t,20,"#012169")+la(`M0 0L${t} 20M${t} 0L0 20`,4,"#fff")+la(r(-1,-1,1)+r(1,-1,-1)+r(1,1,-1)+r(-1,1,1),1.34,"#c8102e")+la(`M${s} 0v20M0 10h${t}`,6.67,"#fff")+la(`M${s} 0v20M0 10h${t}`,4,"#c8102e")},wv=(t,e,n)=>`<path fill="#d52b1e" transform="translate(${t} ${e}) scale(${n})" d="m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z"/>`,Ev=(t,e)=>`<circle cx="${t}" cy="${e}" r="3.300" fill="#fff"/><circle cx="${t+1.6}" cy="${e}" r="3.300" fill="#ef3340"/>`+[0,1,2,3,4].map(n=>{const i=n*Math.PI*2/5-Math.PI/2;return ys(t+3.5+Math.cos(i)*1.9,e+Math.sin(i)*1.9,.92)}).join(""),Tv=Array.from({length:13},(t,e)=>ut(0,e*20/13,30,1.58,e%2?"#fff":"#b22234")).join(""),Av=Array.from({length:9},(t,e)=>ut(0,e*20/9,30,2.26,e%2?"#fff":"#0d5eaf")).join("")+ut(0,0,11.1,11.1,"#0d5eaf")+ut(4.44,0,2.22,11.1,"#fff")+ut(0,4.44,11.1,2.22,"#fff"),Rv=(t,e)=>`<circle cx="${t}" cy="10" r="${e}" fill="#002776"/>`+la(`M${t-e*.93} ${10-e*.2}Q${t+e*.2} ${10-e*.36} ${t+e*.86} ${10+e*.45}`,e*.2,"#fff")+[[-.45,.3],[0,.35],[.35,.65],[-.2,.7],[.3,-.5]].map(([n,i])=>`<circle cx="${t+n*e}" cy="${10+i*e}" r="${e*.07}" fill="#fff"/>`).join(""),yA={us:Tv+ut(0,0,12,10.77,"#3c3b6e")+Array.from({length:18},(t,e)=>`<circle cx="${1.3+e%6*1.88}" cy="${2+Math.floor(e/6)*3.4}" r=".62" fill="#fff"/>`).join(""),jp:ut(0,0,30,20,"#fff")+'<circle cx="15" cy="10" r="6" fill="#bc002d"/>',fr:hu(30,"#0055a4","#fff","#ef4135"),ch:ut(0,0,30,20,"#d52b1e")+ut(13,3.5,4,13,"#fff")+ut(8.5,8,13,4,"#fff"),ae:Rs("#00732f","#fff","#111")+ut(0,0,7.5,20,"#f00"),it:hu(30,"#009246","#fff","#ce2b37"),gb:pu(30),au:ut(0,0,30,20,"#012169")+`<svg width="15" height="10" viewBox="0 0 30 20">${pu(30)}</svg>`+[[7.5,15,3],[22.5,3.6,1.45],[22.5,16.4,1.45],[18.8,9,1.45],[26,7.6,1.45]].map(([t,e,n])=>ys(t,e,n,"#fff",0,7)).join("")+ys(24,11,.85),sg:Rs("#ef3340","#fff")+Ev(5.6,5),in:Rs("#ff9933","#fff","#138808")+'<circle cx="15" cy="10" r="2.600" fill="none" stroke="#000080" stroke-width=".5"/><circle cx="15" cy="10" r=".55" fill="#000080"/>'+Array.from({length:12},(t,e)=>`<path d="M12.400 10h5.200" stroke="#000080" stroke-width=".17" transform="rotate(${e*15} 15 10)"/>`).join(""),nl:Rs("#ae1c28","#fff","#21468b"),gr:Av,ca:ut(0,0,30,20,"#fff")+ut(0,0,7.5,20,"#d52b1e")+ut(22.5,0,7.5,20,"#d52b1e")+wv(15,10,.0031),br:ut(0,0,30,20,"#009c3b")+'<path d="M15 1.900L27.500 10 15 18.100 2.500 10z" fill="#ffdf00"/>'+Rv(15,4.6),no:ut(0,0,30,20,"#ba0c2f")+ut(8,0,5,20,"#fff")+ut(0,7.5,30,5,"#fff")+ut(9.25,0,2.5,20,"#00205b")+ut(0,8.75,30,2.5,"#00205b")},qd=[6.7,9.2],SA=[[12.6,4.4],[15,7.2],[15,10.9],[12.6,13.8]],ff=(t,e,n,i)=>`<g transform="translate(${t} ${e}) rotate(${n})">${[-1.15,0,1.15].map((s,r)=>i[r]?la(`M-1.700 ${s}h1.450M.25 ${s}h1.450`,.75,"#111"):la(`M-1.700 ${s}h3.400`,.75,"#111")).join("")}</g>`,qg={us:Tv+ut(0,0,10,10.77,"#3c3b6e")+[[7.6,1.7],[5.2,3.5],[8.4,3.9],[3.2,5.4],[6.2,5.9],[8.9,6.3],[1.8,7.9],[4.4,8.2],[7.2,8.7]].map(([t,e])=>ys(t,e,.95)).join(""),fr:hu(20,"#0055a4","#fff","#ef4135"),it:hu(20,"#009246","#fff","#ce2b37"),gb:pu(20),gr:Av,ae:Rs("#00732f","#fff","#111")+ut(0,0,6,20,"#f00"),au:ut(0,0,20,20,"#012169")+`<svg width="10" height="10" viewBox="0 0 20 20">${pu(20)}</svg>`+[[6.4,14.4,2.5],[14.6,4,1.3],[14.6,15.8,1.3],[12.1,9.2,1.3],[17.2,8,1.3]].map(([t,e,n])=>ys(t,e,n,"#fff",0,7)).join("")+ys(15.9,11.2,.8),sg:Rs("#ef3340","#fff")+Ev(7,5.4),ca:ut(0,0,20,20,"#fff")+ut(0,0,4.2,20,"#d52b1e")+ut(15.8,0,4.2,20,"#d52b1e")+wv(10,10,.00255),br:ut(0,0,20,20,"#009c3b")+'<path d="M10 3.700L18.800 10 10 16.300 1.200 10z" fill="#ffdf00"/>'+Rv(10,3.7),no:ut(0,0,20,20,"#ba0c2f")+ut(5.2,0,5,20,"#fff")+ut(0,7.5,20,5,"#fff")+ut(6.45,0,2.5,20,"#00205b")+ut(0,8.75,20,2.5,"#00205b"),es:ut(0,0,20,20,"#c60b1e")+ut(0,5,20,10,"#ffc400"),de:Rs("#111","#dd0000","#ffce00"),pl:Rs("#fff","#dc143c"),ru:Rs("#fff","#0039a6","#d52b1e"),id:Rs("#e70011","#fff"),vn:ut(0,0,20,20,"#da251d")+ys(10,10.4,6,"#ff0"),cn:ut(0,0,20,20,"#de2910")+ys(...qd,4,"#ffde00")+SA.map(([t,e])=>ys(t,e,1.5,"#ffde00",Math.atan2(qd[1]-e,qd[0]-t)+Math.PI/2)).join(""),tr:ut(0,0,20,20,"#e30a17")+'<circle cx="8" cy="10" r="5" fill="#fff"/><circle cx="9.250" cy="10" r="4" fill="#e30a17"/>'+ys(14.3,10,2.5,"#fff",-Math.PI/2),kr:ut(0,0,20,20,"#fff")+'<g transform="rotate(33.7 10 10)"><path d="M5.800 10a4.200 4.200 0 0 1 8.400 0z" fill="#cd2e3a"/><path d="M5.800 10a4.200 4.200 0 0 0 8.400 0z" fill="#0047a0"/><circle cx="7.900" cy="10" r="2.100" fill="#cd2e3a"/><circle cx="12.100" cy="10" r="2.100" fill="#0047a0"/></g>'+ff(4.3,6.2,-56.3,[0,0,0])+ff(15.7,13.8,-56.3,[1,1,1])+ff(15.7,6.2,56.3,[1,0,1])+ff(4.3,13.8,56.3,[0,1,0])},Yg={en:"us",es:"es",pt:"br",fr:"fr",de:"de",it:"it",nl:"nl",pl:"pl",tr:"tr",ru:"ru",id:"id",vi:"vn",zh:"cn",ja:"jp",ko:"kr"},Ps=(t,e=!1)=>`<svg class="flag" viewBox="${e?"0 0 30 20":qg[t]?"0 0 20 20":"5 0 20 20"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${!e&&qg[t]||yA[t]}</svg>`,Qs="#1f2340",ot=(t,e,n="")=>`<path d="${t}" fill="${e}" ${n}/>`,Si=(t,e,n,i,s="")=>`<circle cx="${t}" cy="${e}" r="${n}" fill="${i}" ${s}/>`,wt=(t,e,n,i,s,r="")=>ot(`M${t} ${e}h${n}v${i}h${-n}z`,s,r),Wi='stroke="none"',xs=(t,e,n=2)=>`<path d="${t}" fill="none" stroke="${e}" stroke-width="${n}"/>`,il=(t,e,n,i)=>ot(`M${t} ${e}l${7*n} ${12*n}h${-3*n}l${6*n} ${11*n}h${-20*n}l${6*n} ${-11*n}h${-3*n}z`,i),wA={miami:{sky:"#ff9ccb",band:"#ff4f9a",art:Si(68,42,19,"#ffd94a",Wi)+wt(10,54,100,40,"#2fb4f5")+xs("M66 60q4-3 8 0t8 0 8 0","#fff")+ot("M10 66q24-12 52 0v20H10z","#ffe2a0")+ot("M43 64q5-16 1-32l5-1q6 17 1 33z","#b9713a")+ot("M46 32q-15-12-23 4 12-5 23-4zM46 32q-13-1-14 14 6-11 14-14zM46 32q1-17 17-14-5 10-17 14zM46 32q17-9 21 8-10-7-21-8zM46 32q11 3 9 16-6-10-9-16z","#37c25a")},tokyo:{sky:"#bfe6ff",band:"#ff4450",art:ot("M12 70l36-46q12-6 24 0l36 46z","#7f8fd8")+ot("M39 36l9-12q12-6 24 0l9 12-8-2-5 6-8-6-8 6-5-6z","#fff")+wt(10,60,100,30,"#7ed36a")+wt(40,40,7,30,"#ff4450")+wt(73,40,7,30,"#ff4450")+wt(36,46,48,6,"#ff4450")+ot("M28 31q32 8 64 0l-3 10H31z","#e02c3c")},paris:{sky:"#ffc27a",band:"#3f7dff",art:Si(84,28,8,"#fff3c4",Wi)+wt(10,61,100,30,"#7ed36a")+ot("M57 14h6l3 24 6 14 9 14H69q-9-14-18 0H39l9-14 6-14z","#a8683c")+ot("M49 46h22l2 6H47zM54 33h12l1 5H53z","#d9955a")+Si(26,61,9,"#37b558")+Si(95,61,9,"#37b558")},alps:{sky:"#8fdcff",band:"#31b562",art:ot("M8 72l28-44 18 26 16-34 40 52z","#8d9fd0")+ot("M27 42l9-14 9 13-5 4-4-4-4 5zM62 37l8-17 13 17-6 5-6-5-5 5z","#fff")+wt(10,62,100,30,"#7ed36a")+wt(50,52,22,18,"#c5803f")+ot("M44 54l17-13 17 13z","#ff5a4e")+wt(57,57,8,7,"#ffe27a")+il(30,44,1,"#2f9d57")+il(92,46,.95,"#2f9d57")},dubai:{sky:"#ffd66b",band:"#ff8a1f",art:Si(30,26,8,"#fff6cf",Wi)+wt(10,62,100,30,"#f6bd72")+wt(76,40,14,30,"#8f7bff")+wt(88,48,12,22,"#6cc6ff")+ot("M56 70V44l4-4V30l3-3V12l3 15 3 3v10l4 4v26z","#4bc4f2")+xs("M65 40v26M60 48v18M70 48v18","#fff",1.6)+ot("M26 70q0-26 22-36 0 20-4 36z","#fff")+xs("M31 58h14M36 48h11","#4bc4f2")},rome:{sky:"#ffab7c",band:"#e2523c",art:Si(92,24,8,"#fff0b8",Wi)+wt(10,62,100,30,"#8ed068")+ot("M27 68V34q33-14 66 0v11l-8 4v19z","#f6cf8f")+xs("M27 47q33-9 60 0",Qs,2)+[33,45,57,69].map(t=>ot(`M${t} 68v-9q4.500-6 9 0v9zM${t} 43v-3q4.500-5 9 0v2z`,"#8c4f3a",'stroke-width="1.600"')).join("")},london:{sky:"#c3cffa",band:"#d93345",art:ot("M20 32q3-8 11-5 8-6 12 4 7 1 4 6H20z","#fff",Wi)+wt(10,62,100,30,"#8a93b5")+wt(20,48,27,20,"#e8b65a")+ot("M64 12l9 16H55zM55 28h18v42H55z","#f0c263")+Si(64,38,6,"#fff")+xs("M64 34.500v3.500h3",Qs,1.6)+ot("M76 46h30q3 0 3 3v20H76z","#f0323f")+wt(80,50,6,5,"#d5f1ff",'stroke-width="1.500"')+wt(89,50,6,5,"#d5f1ff",'stroke-width="1.500"')+wt(98,50,6,5,"#d5f1ff",'stroke-width="1.500"')+wt(80,59,24,5,"#d5f1ff",'stroke-width="1.500"')},sydney:{sky:"#6fd0ff",band:"#1f8fe8",art:xs("M12 58q48-50 96 0",Qs,7)+xs("M12 58q48-50 96 0","#9aa8cc",3)+xs("M10 56h100",Qs,3)+wt(10,62,100,30,"#2f8df0")+ot("M28 63q2-20 18-29 5 15-1 29zM46 63q3-26 23-36 5 19-3 36zM67 63q4-17 21-25 2 14-3 25z","#fff")+wt(24,61,70,6,"#e8b98c")},singapore:{sky:"#6a55dc",band:"#12b5a5",art:Si(34,24,1.4,"#fff",Wi)+Si(84,20,1.4,"#fff",Wi)+Si(60,16,1.2,"#fff",Wi)+wt(10,62,100,30,"#2f8df0")+ot("M45 34l-2 34h11V34zM60 34v34h11l-1-34zM76 34l2 34h11l-4-34z","#ffe08a")+xs("M45 44h8M44 52h9M61 44h9M61 52h9M78 44h8M79 52h8","#ff9d3c",1.8)+ot("M37 30q28 5 58-4-4 11-14 11H45q-6 0-8-7z","#fff")+ot("M26 68l2-20q-10 0-13-9 13 4 30 0-3 9-12 9l2 20z","#ff6fb5")},mumbai:{sky:"#ffbe55",band:"#ff7a1a",art:Si(60,28,15,"#fff0b0",Wi)+wt(10,63,100,30,"#35a9e8")+ot("M34 68V36h52v32H73V54q-13-15-26 0v14z","#f3bd74")+wt(31,34,58,5,"#ffd899")+ot("M36 34v-8q4-8 8 0v8zM76 34v-8q4-8 8 0v8zM51 34q9-15 18 0z","#ffd899")+ot("M38 68V55q3-5 6 0v13zM76 68V55q3-5 6 0v13z","#8c4f3a",'stroke-width="1.600"')},amsterdam:{sky:"#9fe3ff",band:"#ff6a2b",art:ot("M24 68V38l5-4v-5h12v5l5 4v30z","#ff6f61")+ot("M47 68V30l4-3q2-9 10-9t10 9l4 3v38z","#ffd04a")+ot("M76 68V38l10-13 10 13v30z","#4fb0ff")+[[29,42],[38,42],[29,52],[38,52],[53,36],[64,36],[53,47],[64,47],[81,42],[88,42],[81,52],[88,52]].map(([t,e])=>wt(t,e,5,6,"#fff",'stroke-width="1.500"')).join("")+wt(10,63,100,30,"#2f8df0")},santorini:{sky:"#ffc3dc",band:"#2a6cf0",art:wt(10,52,100,40,"#38b6f5")+ot("M8 74V58l24-4 44-6 36 10v20z","#d9a27a")+wt(66,44,26,26,"#fff")+wt(28,48,20,22,"#fff")+wt(44,40,26,30,"#fff")+ot("M43 40q0-17 14-17t14 17z","#2a6cf0")+xs("M57 23v-8M53.500 18h7",Qs,2.4)+ot("M53 70V56q4-6 8 0v14z","#2a6cf0")+wt(75,51,7,7,"#2a6cf0")+wt(33,55,7,7,"#2a6cf0")+Si(89,66,6,"#ff5aa5")},vancouver:{sky:"#a5ecdc",band:"#d93345",art:ot("M8 66l24-34 14 16 18-30 24 32 8-8 16 24z","#7da2d6")+ot("M55 32l9-14 10 14-5 4-5-4-4 4z","#fff")+wt(10,60,100,30,"#2f9fe8")+il(28,34,1.2,"#239158")+il(92,36,1.15,"#239158")+il(76,46,.8,"#37b86c")+ot("M41 58q18 6 36 0-3 9-10 9H51q-7 0-10-9z","#ff4450")},rio:{sky:"#ffe173",band:"#1faa59",art:wt(10,56,100,40,"#2fb4f5")+ot("M66 68q2-34 16-34 12 0 16 34z","#3fae62")+ot("M14 70q12-4 22-24 6-9 13 0 8 18 21 24z","#57c86e")+ot("M39 44V30H26v-6l13-1q-1-9 4-9t4 9l13 1v6H47v14z","#fff")+ot("M8 72q50-12 104 0v14H8z","#ffe9b0")},norway:{sky:"#34418f",band:"#7a4dff",art:ot("M10 34q22-22 46-10t54-14v14q-30 22-54 12T10 48z","#58e6a0",Wi)+ot("M10 28q20-14 40-8l-2 5Q28 22 10 38z","#a4f7c4",Wi)+ot("M8 68l28-34 18 24 22-30 36 40z","#6f82c9")+ot("M29 43l7-9 7 9-4 3-3-3-3 4zM68 39l8-11 9 11-4 4-5-4-4 4z","#fff")+wt(10,62,100,30,"#2a7fd8")+wt(48,52,22,15,"#f0323f")+ot("M44 54l15-12 15 12z","#fff")+wt(55,57,8,6,"#ffe27a")}},Kg=['<circle cx="60" cy="43" r="38"/>','<rect x="14" y="7" width="92" height="72" rx="13"/>','<path d="M60 4l42 20q4 2 4 6v26q0 4-4 6L60 82 18 62q-4-2-4-6V30q0-4 4-6z"/>','<path d="M34 6h52l20 20v34L86 80H34L14 60V26z"/>','<path d="M60 4q18 8 44 6 4 48-44 72Q12 58 16 10q26 2 44-6z"/>'];let EA=0;function Cv(t,e){const{sky:n,band:i,art:s}=wA[t.id],r=Kg[e%Kg.length],a=`st${EA++}`,o=t.city.toUpperCase(),c=o.length>11?10.5:o.length>8?13:15,l=Math.min(114,o.length*c*.67+18);return`<svg class="stamp" viewBox="0 0 120 100" style="rotate:${[-5,4,-3,5,-4,3,4][(e*5+1)%7]}deg" role="img" aria-label="${t.city} stamp"><clipPath id="${a}">${r}</clipPath><g fill="${Qs}" stroke="${Qs}" stroke-width="9" stroke-linejoin="round">${r}</g><g fill="${n}">${r}</g><g clip-path="url(#${a})" stroke="${Qs}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${s}</g><g fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round">${r}</g><rect x="${60-l/2}" y="69" width="${l}" height="24" rx="7" fill="${i}" stroke="${Qs}" stroke-width="3"/><path d="M${60-l/2+7} 73.500h${l-14}" stroke="#ffffff70" stroke-width="3" stroke-linecap="round"/><text x="60" y="${81+c*.36}" text-anchor="middle" font-size="${c}">${o}</text></svg>`}const TA="surf",ti=Math.PI*2,Ss=t=>261.63*2**(t/12);let Yd=7;const Yi=()=>(Yd=Yd*16807%2147483647,Yd/2147483647*2-1);function oo(t,e,{secs:n=1.5,bright:i=.5,ring:s=1.4,pick:r=.14,damp:a=.5}={}){const o=new Float32Array(Math.floor(t*n)),c=t/e-a,l=Math.floor(c),f=c-l,u=.001**(1/(e*s)),h=new Float32Array(l);let d=0,p=0;for(let m=0;m<l;m++)d+=i*(Yi()-d),h[m]=d,p+=d;const x=Math.max(1,Math.floor(l*r));for(let m=0;m<o.length;m++){const g=v=>v>=0?o[v]:0,_=g(m-l),M=g(m-l-1),b=g(m-l-2),T=_*(1-f)+M*f,S=M*(1-f)+b*f;o[m]=(m<l?h[m]-p/l-(m>=x?h[m-x]-p/l:0):0)+u*((1-a)*T+a*S)}return o}const vs=(t,e,n)=>{const i=new Float32Array(Math.floor(t*e));for(let s=0;s<i.length;s++)i[s]=n(s/t);return i},Jg=(t,e,n)=>{const i=oo(t,Ss(e),n);return[[7,.8],[12,.6]].forEach(([s,r])=>{const a=oo(t,Ss(e+s)*1.0015,n);for(let o=0;o<i.length;o++)i[o]+=a[o]*r}),i};function uf(t,e,n,i,s=95){let r=1e-6;for(const d of e)r=Math.max(r,Math.abs(d));const a=1-Math.exp(-ti*i/t),o=1-Math.exp(-ti*s/t),c=new Float32Array(e.length);let l=0,f=0,u=0,h=0;for(let d=0;d<e.length;d++){const p=e[d]/r*n,x=Math.tanh(p+.25)-.245;l+=a*(x-l),f+=a*(l-f),u+=a*(f-u),h+=o*(u-h),c[d]=u-h}return c}const Pv={twang:(t,e)=>oo(t,Ss(e),{bright:.75,ring:2.2,pick:.09,damp:.42}),clean:(t,e)=>oo(t,Ss(e),{bright:.4,ring:1.8,pick:.24}),bass:(t,e)=>{const n=oo(t,Ss(e),{secs:1.1,bright:.22,ring:1.5,pick:.2});let i=0;for(const s of n)i=Math.max(i,Math.abs(s));for(let s=0;s<n.length;s++)n[s]=n[s]/i+.7*Math.sin(ti*Ss(e)*s/t)*Math.exp(-3*s/t);return n},power:(t,e)=>uf(t,Jg(t,e,{secs:1.9,ring:3.2,bright:.6,pick:.13}),5,3300),mute:(t,e)=>uf(t,Jg(t,e,{secs:.26,ring:.3,bright:.5,pick:.1}),5,2500),lead:(t,e)=>uf(t,oo(t,Ss(e),{secs:1.6,bright:.7,ring:4,pick:.12,damp:.4}),7,4200),grit:(t,e)=>uf(t,Pv.bass(t,e),2.2,1900,30),drum:t=>vs(t,.36,e=>Math.tanh(2.2*Math.sin(ti*(50*e+4.6*(1-Math.exp(-e*42))))*Math.exp(-e*12))+Yi()*.5*Math.exp(-e*330)),crack:t=>{let e=0;return vs(t,.42,n=>{const i=Yi();return e+=.5*(i-e),Math.tanh(1.7*((i-e*.6)*(.85*Math.exp(-n*24)+.16*Math.exp(-n*8))+(Math.sin(ti*196*n)+.6*Math.sin(ti*338*n))*.9*Math.exp(-n*24)))})},pulse:(t,e)=>vs(t,.2,n=>{const i=ti*Ss(e)*n;let s=0;for(let r=1;r<14;r++)s+=Math.sin(i*r)/r*Math.exp(-n*(9+r*5));return s*Math.min(1,n*400)}),kick:t=>vs(t,.32,e=>Math.sin(ti*(48*e+5.2*(1-Math.exp(-e*34))))*Math.exp(-e*11)+Yi()*.25*Math.exp(-e*420)),snare:t=>{let e=0;return vs(t,.3,n=>{const i=Yi();return e+=.55*(i-e),(i-e*.55)*.75*Math.exp(-n*19)+(Math.sin(ti*188*n)+.5*Math.sin(ti*331*n))*.65*Math.exp(-n*26)})},hat:t=>{let e=0;return vs(t,.07,n=>{const i=Yi(),s=i-e;return e=i,s*Math.exp(-n*75)})},ride:t=>{let e=0;return vs(t,.4,n=>{const i=Yi(),s=i-e;return e=i,s*.35*Math.exp(-n*26)+(Math.sin(ti*5230*n)+Math.sin(ti*6870*n)+Math.sin(ti*8110*n))*.12*Math.exp(-n*10)})},crash:t=>{let e=0;return vs(t,1.6,n=>{const i=Yi(),s=i-e*.8;return e=i,s*Math.exp(-n*3.4)})},shake:t=>{let e=0;return vs(t,.09,n=>{const i=Yi(),s=i-e;return e=i,s*Math.min(1,n*60)*Math.exp(-n*48)})},tom:(t,e)=>vs(t,.4,n=>Math.sin(ti*(Ss(e)*n+1.6*(1-Math.exp(-n*26))))*Math.exp(-n*9)+Yi()*.12*Math.exp(-n*160))},AA={kick:.78,bass:.8,twang:2.1,clean:1.4,power:1,mute:1,lead:1,grit:.9,drum:.95,crack:.9,pulse:1},RA=1.5,CA=.72,Kd=new Map;function PA(t,e,n){const i=t.sampleRate,s=`${i}${e}${n??""}`;if(Kd.has(s))return Kd.get(s);const r=Pv[e](i,n),a=Math.min(400,r.length);let o=1e-6;for(const l of r)o=Math.max(o,Math.abs(l));for(let l=0;l<r.length;l++)r[l]/=o;for(let l=0;l<a;l++)r[r.length-1-l]*=l/a;const c=t.createBuffer(1,r.length,i);return c.getChannelData(0).set(r),Kd.set(s,c),c}function LA(t,e){let n=!1,i=1;const s=t.createConvolver(),r=t.createGain(),a=t.sampleRate,o=t.createBuffer(2,Math.floor(a*1.3),a);for(let d=0;d<2;d++){const p=o.getChannelData(d);let x=0;for(let m=0;m<p.length;m++)x+=(.6-.45*(m/p.length))*(Yi()-x),p[m]=x*Math.exp(-5.2*m/p.length)}s.buffer=o,r.connect(s).connect(e);const c=t.createGain();c.connect(e);function l(d,p,x,m,{len:g,pan:_=0,wet:M=.12,bus:b=e,cut:T}={}){const S=PA(t,d,p);if(n)return;m*=(AA[d]||1)*i;const v=t.createBufferSource(),y=t.createGain();v.buffer=S;let P=y;if(y.gain.setValueAtTime(m,x),g&&(y.gain.setValueAtTime(m,x+g),y.gain.setTargetAtTime(0,x+g,.025)),T){const A=t.createBiquadFilter();A.type="bandpass",A.Q.value=2.2,A.frequency.setValueAtTime(T[0],x),A.frequency.exponentialRampToValueAtTime(T[1],x+(T[2]||.12)),v.connect(A).connect(y)}else v.connect(y);if(_&&t.createStereoPanner){const A=t.createStereoPanner();A.pan.value=_,y.connect(A),P=A}if(P.connect(b),M){const A=t.createGain();A.gain.value=M,P.connect(A).connect(r)}v.start(x),g&&v.stop(x+g+.2)}function f(d,p,x,m,g=900){if(n)return;const _=t.createBiquadFilter(),M=t.createGain();_.type="lowpass",_.frequency.value=g,M.gain.setValueAtTime(0,p),M.gain.linearRampToValueAtTime(m,p+.06),M.gain.setValueAtTime(m,p+x),M.gain.linearRampToValueAtTime(0,p+x+.15),_.connect(M).connect(c),M.connect(r);for(const b of d)for(const T of[-8,7]){const S=t.createOscillator();S.type="sawtooth",S.detune.value=T,S.frequency.value=Ss(b),S.connect(_),S.start(p),S.stop(p+x+.2)}}const h={hit:l,pad:f,duck:(d,p)=>{n||(c.gain.setValueAtTime(.3,d),c.gain.linearRampToValueAtTime(1,d+p*3))}};return{strum:(d,p,x,m,g)=>{l("power",d,p,m,{len:x,bus:g,wet:.2}),l("power",d-12,p,m*.6,{len:x,bus:g,wet:0})},tempo:(d,p,x,m)=>{const g=Zd[d].bpm;return p==="chase"?g.chase+(g.fever-g.chase)*(m?1:.6*x):g[p]},play:(d,p,x,m,g,_,M,b=0)=>{const T=x%16,S=Math.floor(x/16)%16;i=p==="menu"?RA:CA,Zd[d][p](h,{n:x,s:T,bar:S,t:m,six:g,drive:_,wild:M,heat:b,soft:1-.12*(x*7%3)})},warm:(d,p)=>{const x=[];for(const g of["menu","chase"])for(let _=0;_<16;_++)x.push([g,_]);const m=()=>{const g=x.shift();if(g){n=!0;for(let _=0;_<16;_++)Zd[d][g[0]](h,{n:g[1]*16+_,s:_,bar:g[1],t:0,six:.1,drive:1,wild:!0,heat:1,soft:1});n=!1,p(m)}};p(m)}}}const Zg=(t,e,n)=>{for(const[i,s,r]of t||[])i===e&&n(s,r)},Qa=[4,7,11],DA=[2,7,11],Qg=[4,9,12],IA=[4,9,13],jg=[4,7,12],NA=[2,6,9],Jd=[3,9,11],Jr={chords:[Qa,Qa,DA,IA,Qa,Qa,jg,Jd,Qg,Qg,Qa,Qa,jg,NA,Jd,Jd],roots:[4,4,7,9,4,4,0,-1,9,9,4,4,0,2,-1,-1],lead:[[[0,-8,3],[3,-5,3],[6,-3,2],[8,-1,4],[12,-3,2],[14,-5,2]],[[0,-8,6],[8,-10,2],[10,-8,6]],[[0,-5,3],[3,-1,3],[6,2,2],[8,-1,4],[12,-5,2],[14,-1,2]],[[0,-3,6],[8,1,2],[10,-3,4],[14,-5,2]],[[0,-8,3],[3,-5,3],[6,-3,2],[8,-1,4],[12,-3,2],[14,-5,2]],[[0,4,6],[8,2,2],[10,-1,6]],[[0,0,3],[3,-1,3],[6,-3,2],[8,-5,4],[12,-8,2],[14,-5,2]],[[0,-1,6],[8,-9,2],[10,-6,2],[12,-1,4]]],roll:[[[0,9,8],[8,12,8]],[[0,12,4],[4,9,4],[8,4,4],[12,4,4]],[[0,7,8],[8,11,8]],[[0,9,4],[4,7,4],[8,4,8]],[[0,4,8],[8,7,8]],[[0,6,8],[8,9,8]],[[0,11,8],[8,15,8]],[[0,11,12]]]},UA={bpm:{menu:104,chase:152,fever:170},chase({hit:t},{n:e,s:n,bar:i,t:s,six:r,drive:a,wild:o,heat:c,soft:l}){const f=Jr.roots[i],u=f>4?f-24:f-12,h=o||a>.45,d=i%8===7&&n>=12,p=i%4===3&&n>=14;if((e===0||n===0&&i%(h?4:8)===0)&&t("crash",void 0,s,.17),(n===0||n===8||n===10||h&&n===3)&&t("drum",void 0,s,n===3?.42:.62,{wet:0}),d?t("tom",[-12,-12,-17,-20][n-12],s,.46):n===4||n===12?t("crack",void 0,s,.42,{wet:.2}):(n===7||p)&&t("crack",void 0,s,.1,{wet:.05}),n%2===0?t(h?"ride":"hat",void 0,s,(n%4?.13:.17)*l,{pan:.25,wet:.04}):o&&t("hat",void 0,s,.07,{pan:.25,wet:0}),n%2===0&&t("grit",f-24+[0,0,0,0,0,0,7,10][n/2]*(h||n<12?1:0),s,.3*l,{len:r*1.75,wet:0}),h&&(n===0||n===6||n===12))for(const m of[-.55,.55])t("power",u,s+(m>0?.011:0),n?.1:.12,{len:r*(n===12?3:5),pan:m,wet:.08});else n%4!==1&&!(h&&n%6<3)&&t("mute",u,s,(n%4?.1:.15)*l,{pan:n%4===3?.45:-.45,wet:.04});(c>.6||o)&&t("pulse",4+(n%8===6?3:n%8===3?12:0),s,.09*Math.min(1,o?.8:(c-.6)*4)*l,{pan:n%2?.6:-.6,wet:.1});const x=(m,g,_)=>{t("lead",m,s,.17*_,{len:r*g,wet:.3,pan:.08}),t("twang",m,s,.12*_,{len:r*g,wet:.3,pan:-.15}),o&&t("lead",m+12,s,.09*_,{len:r*g,wet:.3,pan:-.3})};if(i<8)Zg(Jr.lead[i],n,(m,g)=>x(m,g,1));else for(const[m,g,_]of Jr.roll[i-8])n>=m&&n<m+_&&x(g,1.1,n%2?.5:n===m?.9:.68)},menu({hit:t},{s:e,bar:n,t:i,six:s,soft:r}){const a=Jr.chords[n],o=Jr.roots[n]-24,c=e%4===2?s*.3:0;if((e===0||e===10)&&t("kick",void 0,i,.28,{wet:0}),(e===4||e===12)&&t("snare",void 0,i,.08),e%2===0&&t("shake",void 0,i+c,.08*r,{pan:.3}),(e===0||e===6||e===8||e===14)&&t("bass",o+{0:0,6:7,8:0,14:7}[e],i,.2,{len:s*3,wet:0}),(e===0||e===8)&&a.forEach((l,f)=>t("clean",l,i+f*.035,.085,{wet:.25,pan:-.3,len:s*7})),n<8)Zg(Jr.lead[n],e,(l,f)=>t("twang",l+12,i,.12,{len:s*f,wet:.45,pan:.15}));else for(const[l,f,u]of Jr.roll[n-8])e===l&&t("clean",f,i,.15,{len:s*u,wet:.45,pan:.15})}},Zd={surf:UA},Ot=44100,Ui=Math.PI*2;let Wt=11;const Br=()=>(Wt=Wt*16807%2147483647,Wt/2147483647*2-1),Ia=()=>(Br()+1)/2,rs=(t,e)=>t+(e-t)*Ia(),OA=(t,e)=>t*(e/t)**Ia(),Zn=t=>new Float32Array(Math.floor(Ot*t)),zu=t=>Math.exp(-1/(Ot*t)),it=(t,e,n=1,i=0)=>{const s=Math.floor(i*Ot),r=Math.min(e.length,t.length-s);for(let a=0;a<r;a++)t[s+a]+=e[a]*n;return t},Et=(t,e=1)=>{let n=1e-6;for(const i of t)n=Math.max(n,Math.abs(i));for(let i=0;i<t.length;i++)t[i]*=e/n;return t},Ei=(t,e)=>{for(let n=0;n<t.length;n++)t[n]=Math.tanh(t[n]*e);return t};function Fi(t,e,n,i=.8){const s=new Float32Array(t.length),r=typeof n=="function";let a=0,o=0,c=0;const l=1/i;for(let f=0;f<t.length;f++){f%16===0&&(r||!f)&&(c=Math.tan(Math.PI*Math.min(18e3,r?n(f/Ot):n)/Ot));const u=(t[f]-(l+c)*o-a)/(1+c*(c+l)),h=c*u+o,d=c*h+a;o=c*u+h,a=c*h+d,s[f]=e==="low"?d:e==="high"?u:h*l}return s}const Lv=(t,e)=>{const n=Zn(t);for(let i=0;i<n.length;i++)n[i]=Br()*e(i/Ot);return n},an=(t,e,n,i,s)=>Fi(Lv(t,s),e,n,i),wi=(t,e,n,i)=>{const s=Zn(t);let r=0;for(let a=0;a<s.length;a++){const o=a/Ot;r+=(n+(e-n)*Math.exp(-o*28))/Ot,s[a]=Math.sin(Ui*r)*Math.exp(-o/i)*Math.min(1,o*900)}return s};function Zi(t,e){const n=new Float32Array(t.length);for(const[i,s,r]of e){const a=zu(s),o=2*a*Math.cos(Ui*i/Ot),c=-a*a,l=r*Math.sin(Ui*i/Ot);let f=0,u=0;for(let h=0;h<t.length;h++){const d=l*t[h]+o*f+c*u;u=f,f=d,n[h]+=d}}return n}const ha=(t,e,n,i)=>Array.from({length:t},()=>{const s=OA(e,n);return[s,i*(e/s)**.45*rs(.6,1.4),rs(.4,1)*(e/s)**.25]});function ii(t,e,n,{bend:i=2,tau:s=[.001,.005],from:r=0}={}){const a=Zn(t);for(let o=0;o<e;o++){const c=Ia()**i,l=Math.floor((r+c*n)*Ot),f=zu(rs(...s));let u=rs(.25,1)*(1-.75*c);for(let h=l;u>.004&&h<a.length;h++)a[h]+=Br()*u,u*=f}return a}function Ep(t,e,n){const i=an(t,"high",4200,.7,s=>.5*Math.exp(-s/.028));for(let s=0;s<e;s++){const r=Ia()**1.7,a=Math.floor((.004+r*n)*Ot),o=rs(.05,.3)*(1-.7*r);for(let c=0;c<3;c++){const l=rs(2600,9800),f=rs(.006,.045),u=Ui*l/Ot,h=zu(f),d=Math.min(i.length-a,Math.floor(f*6*Ot));let p=o/(c+1);for(let x=0;x<d;x++)i[a+x]+=Math.sin(u*x)*p,p*=h}}return i}function Qi(t,e=.3){const n=Fi(t,"low",1900,.6),i=t.slice();for(const[s,r]of[[.019,.5],[.037,.42],[.061,.36],[.097,.3],[.143,.22],[.211,.16],[.307,.1]])it(i,n,r*e,s);return i}const FA=(t,e=.06)=>{const n=Math.min(t.length,Math.floor(e*Ot));for(let i=0;i<n;i++)t[t.length-1-i]*=i/n;return t},xn=(t,e)=>Et(FA(t,e)),e1=(t,e)=>{const n=Math.floor(e*Ot),i=t.slice(0,t.length-n);for(let s=0;s<n;s++){const r=s/n;i[s]=i[s]*Math.sqrt(r)+t[i.length+s]*Math.sqrt(1-r)}return Et(i)},Dv=(t,e)=>{const n=new Float32Array(t.length*2);return n.set(t),n.set(t,t.length),Et(e(n).slice(t.length))};function sl(t,e,n){const i=Zn(t),s=[[1,1],[1.073,.55],[1.52,.3]].map(([c,l])=>({r:c,v:l,p:Ia()}));let r=0,a=0;for(let c=0;c<i.length;c++){r+=6e-4*(Br()-r),a+=.03*(Br()-a);const l=e*(1+r*2.2+a*.35);let f=0;for(const u of s){u.p+=l*u.r/Ot;const h=u.p%1;f+=u.v*(Math.sin(Ui*h)+.5*Math.sin(Ui*2*h)+.28*Math.sin(Ui*3*h))}i[c]=f*(.55+2.4*Math.abs(a))*n(c/Ot)}const o=an(t,"band",e*2.1,1.1,c=>.9*n(c));return Fi(it(i,o,.9),"high",420,.7)}function t1(t,e){const n=Math.round(Ot/t),i=new Float32Array(n*32),s=[1,.82,.94,.76];for(let a=0;a<32;a++){const o=a*n+Math.floor(Ia()*n*.03),c=s[a%4]*rs(.92,1.05),l=n*.3;for(let f=0;f<n;f++){const u=f/l;i[(o+f)%i.length]+=c*(u*Math.exp(1-u*2.6)*1.5+Br()*e*Math.exp(-u*2.2))}}let r=0;for(const a of i)r+=a/i.length;for(let a=0;a<i.length;a++)i[a]-=r;return Dv(i,a=>{const o=Fi(a,"low",700,.7);for(const[c,l,f]of[[96,2,.9],[210,2.4,.9],[430,2.6,.6],[860,2,.34],[1750,1.6,.2]])it(o,Fi(a,"band",c,l),f);return Ei(Et(o),1.9)})}function n1(t,e,n){const i=Zn(t),s=c=>620*(1480/620)**n(c*e/t%1);let r=0;for(let c=0;c<i.length;c++)r+=s(c/Ot)/Ot;const a=Math.round(r)/r;let o=0;for(let c=0;c<i.length;c++)o+=s(c/Ot)*a/Ot,i[c]=Math.tanh(3*Math.sin(Ui*o)+.8*Math.sin(Ui*2*o));return Dv(i,c=>{const l=Fi(c,"band",1150,.8);return it(l,Fi(c,"band",2500,1.6),.4),Qi(l,.55)})}const Qd=t=>()=>{Wt=101+t*977;const e=2.1,n=it(ii(e,70,.34),ii(e,5,.03,{tau:[.006,.016]}),2),i=Zn(e);return it(i,wi(e,118,41+t*3,.13),1.5),it(i,Et(an(e,"low",s=>260+2600*Math.exp(-s*16),.7,s=>Math.exp(-s/.085))),1.5),it(i,Et(Zi(n,ha(26,170+t*20,3400,.042))),1.25),it(i,Et(Fi(n,"band",1500,.5)),.75),Ei(i,1.5),it(i,Et(Ep(e,60,.8)),.3,.02),it(i,Et(Zi(ii(e,13,1.1,{from:.32,bend:1.4}),ha(9,900,5200,.05))),.16),it(i,Et(an(e,"band",700,.6,s=>(s>.12?Math.exp(-(s-.12)/.3):0)*(.6+.4*Math.abs(Br())))),.1),xn(Qi(i,.42),.3)},jd=t=>()=>{Wt=311+t*613;const e=.95,n=it(ii(e,30,.13),ii(e,3,.015,{tau:[.005,.012]}),2),i=Zn(e);return it(i,wi(e,135,52,.09),1.5),it(i,Et(an(e,"low",s=>300+3e3*Math.exp(-s*26),.7,s=>Math.exp(-s/.05))),1.4),it(i,Et(Zi(n,ha(20,230,3800,.035))),1.15),Ei(i,1.6),it(i,Et(Ep(e,22,.4)),.2,.01),xn(Qi(i,.32),.15)},i1=t=>()=>{Wt=523+t*419;const e=.75,n=it(Lv(e,s=>(.35+.65*Math.abs(Math.sin(s*61+Math.sin(s*23)*2)))*Math.min(1,s*80)*Math.exp(-s/.13)*.5),ii(e,26,.24)),i=Et(Zi(n,ha(22,420,5200,.03)));return it(i,wi(e,125,60,.07),1.1),it(i,Et(an(e,"low",700,.7,s=>Math.exp(-s/.045))),.8),xn(Qi(Ei(i,1.4),.25),.15)},s1=t=>()=>{Wt=401+t*733;const e=2.2,n=wi(e,84+t*9,40,.17);it(n,Et(an(e,"low",s=>130+1500*Math.exp(-s*13),.6,s=>Math.min(1,s*260)*(Math.exp(-s/.1)+.22*Math.exp(-s/.45)))),1.3),Ei(n,1.3);const i=Zn(e);for(let s=0;s<110;s++){const r=Ia(),a=Math.floor((.28+r*1.25)*Ot),o=zu(rs(7e-4,.0028));let c=rs(.15,1)**2*Math.sin(Math.PI*(.12+.88*r));for(let l=a;c>.003&&l<i.length;l++)i[l]+=Br()*c,c*=o}return it(n,Et(Fi(Fi(i,"high",900,.6),"low",6500,.6)),.36),xn(Qi(n,.6),.35)},Iv={crash0:Qd(0),crash1:Qd(1),crash2:Qd(2),smash0:jd(0),smash1:jd(1),smash2:jd(2),scrape0:i1(0),scrape1:i1(1),glass:()=>(Wt=71,xn(Ep(1.3,80,.75),.2)),steel:()=>{Wt=91;const t=1.9,e=it(ii(t,6,.02,{tau:[.004,.012]}),ii(t,9,.35,{from:.16}),.45),n=Et(Zi(e,ha(24,74,1500,.24)));return it(n,wi(t,92,36,.2),1.3),it(n,Et(an(t,"low",900,.7,i=>Math.exp(-i/.07))),.9),xn(Qi(Ei(n,1.5),.45),.4)},blast:()=>{Wt=131;const t=3,e=wi(t,105,31,.36);return it(e,Et(an(t,"low",n=>90+5200*Math.exp(-n*7),.6,n=>Math.min(1,n*400)*(Math.exp(-n/.16)+.42*Math.exp(-n/.75)))),2),it(e,Et(an(t,"low",n=>150+60*Math.sin(n*9),.8,n=>Math.exp(-n/.8)*(.6+.4*Math.sin(n*17+Math.sin(n*5))))),.8),Ei(e,2.1),it(e,Et(Zi(ii(t,34,1.7,{from:.25,bend:1.3}),ha(12,500,4600,.04))),.14),xn(Qi(e,.5),.8)},land:()=>{Wt=151;const t=.75,e=wi(t,96,47,.11);return it(e,Et(an(t,"low",420,.8,n=>Math.exp(-n/.06))),.7),it(e,Et(Zi(ii(t,12,.16),ha(12,240,2200,.022))),.35),it(e,Et(sl(.2,760,n=>Math.min(1,n*90)*Math.exp(-n/.055))),.28,.02),xn(Ei(e,1.4),.15)},hit:()=>{Wt=171;const t=1.7,e=wi(t,88,38,.34);return it(e,Et(an(t,"low",n=>120+1500*Math.exp(-n*20),.7,n=>Math.exp(-n/.09))),.7),xn(Qi(Ei(e,1.5),.5),.5)},chirp0:()=>(Wt=191,xn(sl(.2,830,t=>Math.min(1,t*120)*Math.exp(-t/.05)),.05)),chirp1:()=>(Wt=197,xn(sl(.2,960,t=>Math.min(1,t*120)*Math.exp(-t/.045)),.05)),skid:()=>(Wt=211,xn(sl(1.05,790,t=>Math.min(1,t*25)*(1-t/1.05)**.8*(.8+.2*Math.sin(t*31))),.15)),skidding:()=>(Wt=223,e1(sl(1.7,860,()=>1),.3)),low:()=>(Wt=241,t1(62,.3)),high:()=>(Wt=251,t1(128,.42)),tyres:()=>(Wt=261,e1(it(an(2.2,"low",520,.6,()=>1),an(2.2,"band",1300,.5,()=>.5)),.4)),turbo:()=>{Wt=271;const t=1.15,e=an(t,"band",n=>500+2900*Math.min(1,n*2.6),1.1,n=>Math.min(1,n*22)*Math.exp(-n/.42));return Et(e),it(e,Et(an(t,"low",n=>240+500*Math.exp(-n*4),.9,n=>Math.min(1,n*60)*Math.exp(-n/.24))),.9),it(e,wi(t,105,48,.12),.8),xn(Ei(e,1.3),.3)},pass:()=>{Wt=281;const t=.5,e=.17,n=o=>1/(1+((o-e)/.055)**2),i=o=>1.22-.4/(1+Math.exp(-(o-e)*38)),s=Et(an(t,"band",o=>1050*i(o)**2,.7,n));it(s,Et(an(t,"low",380,.8,n)),.6);const r=Zn(t);let a=0;for(let o=0;o<r.length;o++){const c=o/Ot;a+=118*i(c)/Ot,r[o]=Math.tanh(2*Math.sin(Ui*a)+Math.sin(Ui*2*a+1))*n(c)}return it(s,r,.34),xn(s,.12)},blades:()=>{Wt=291;const t=.576,e=Zn(t);for(let n=0;n<6;n++)it(e,it(Et(an(.095,"low",540,1,i=>Math.min(1,i*160)*Math.exp(-i/.018))),wi(.095,92,58,.03),.9),rs(.85,1),n*.096);return it(e,an(t,"band",2900,5,()=>.12)),Et(e)},wail:()=>n1(4.4,1,t=>t<.34?1-(1-t/.34)**2:(1-(t-.34)/.66)**1.25),yelp:()=>n1(1.2,4,t=>t<.42?t/.42:1-(t-.42)/.58),airhorn:()=>{const e=Zn(.34);let n=0,i=0;for(let s=0;s<e.length;s++){const r=s/Ot,a=1-.12*Math.exp(-r*60);n+=233*a/Ot,i+=294*a/Ot,e[s]=(2*(n%1)-1+(2*(i%1)-1))*Math.min(1,r*70)*Math.min(1,(.34-r)*24)}return xn(Qi(Ei(it(Fi(e,"band",620,.7),Fi(e,"band",1900,1.2),.6),2.4),.4),.03)},radio:()=>{Wt=311;const t=.95,e=an(t,"band",1500,.7,n=>(n<.3?Math.min(1,n*200):n>.55&&n<.72?.8:.02)*(.7+.3*Math.sin(n*130)));Et(e);for(const n of[.34,.44]){const i=Zn(.07);for(let s=0;s<i.length;s++)i[s]=Math.sin(Ui*1180*s/Ot)*Math.min(1,s/90,(i.length-s)/90);it(e,i,.4,n)}return xn(Ei(e,1.5),.05)},firework0:s1(0),firework1:s1(1),clink:()=>{Wt=331;const t=Zn(.42);t[0]=1,t[Math.floor(.034*Ot)]=.6;const e=Zi(t,[[3140,.05,.8],[4420,.07,1],[6510,.05,.7],[8230,.035,.5],[10400,.02,.3]]);return xn(it(Et(e),an(.42,"high",5e3,.7,n=>Math.exp(-n/.002)),.4),.1)},crate:()=>{Wt=371;const t=Zn(.75);for(const[n,i]of[[0,1],[.29,.5],[.52,.18]])it(t,ii(.2,4,.02,{tau:[.001,.003]}),i,n);const e=Et(Zi(t,[[165,.05,1],[272,.04,.9],[430,.03,.7],[690,.02,.45],[1040,.012,.25]]));return it(e,wi(.75,105,55,.06),.5),xn(Qi(e,.2),.2)},latch:()=>{Wt=341;const t=Zn(.12);return it(t,ii(.12,1,.001,{tau:[.001,.0012]})),it(t,ii(.12,1,.001,{tau:[.001,.0012]}),.55,.022),xn(Et(Zi(t,[[1150,.006,1],[2300,.005,.8],[3700,.004,.6],[320,.012,.7]])),.02)},bolt:()=>{Wt=351;const t=ii(.6,3,.012,{tau:[.001,.003]}),e=Et(Zi(t,[[410,.05,.7],[1130,.06,.8],[1870,.07,1],[2960,.06,.7],[4610,.05,.5]]));return it(e,wi(.6,120,55,.07),.9),xn(Qi(e,.25),.15)}},eh=new Map;function Nv(t){return eh.has(t)||eh.set(t,Iv[t]()),eh.get(t)}const BA=["latch","low","high","tyres","wail","yelp","chirp0","chirp1","skidding","pass","clink","crash0"];function kA(t){const e=[...new Set([...BA,...Object.keys(Iv)])],n=()=>{const i=e.shift();i&&(Nv(i),t(n))};t(n)}let Je,gl,ci,Df,lo,mu,Rl,x0,Uv=!1,Ov=!0,Fv=!1;const Bv=.85,kv=.36,zA={seen:2.2,fill:1.8,good:1.6,hair:1.4,whoosh:1.2},HA=t=>261.63*2**(t/12);function GA(t){Je=t,_s=xl=Nf=null,If.clear(),gl=Cs(Uv?0:Bv);const e=Je.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=12,e.attack.value=.002,e.release.value=.16;const n=Cs(.8);gl.connect(e).connect(n).connect(Je.destination),ci=Cs(1),ci.connect(gl),lo=Je.createBiquadFilter(),lo.type="lowpass",lo.frequency.value=18e3,mu=Cs(1),Rl=Cs(1),Df=Cs(Ov?kv:0),Df.connect(lo).connect(mu).connect(Rl).connect(gl),fc=LA(Je,Df),x0=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);const i=x0.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1}const Cs=t=>{const e=Je.createGain();return e.gain.value=t,e},cc=(t,e,n=.8)=>{const i=Je.createBiquadFilter();return i.type=t,i.frequency.value=e,i.Q.value=n,i};function Oo(t){Fv=t,Je&&(t?Je.suspend():Je.resume())}function gu(){if(Fv)return;if(Je){Je.state==="suspended"&&Je.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(GA(new t),fc.warm(Ap,Gv),pa=Je.currentTime+.1,setInterval(()=>{document.hidden||Je.state!=="running"?pa=Je.currentTime+.1:$A(Je.currentTime+.22)},60))}function Tp(t){Uv=t,Je&&gl.gain.setTargetAtTime(t?0:Bv,Je.currentTime,.02)}function zv(t){Ov=t,Je&&Df.gain.setTargetAtTime(t?kv:0,Je.currentTime,.05)}function $i(t,e,n){Rl.gain.cancelScheduledValues(t),Rl.gain.setTargetAtTime(e,t,.02),Rl.gain.setTargetAtTime(1,t+n,.25)}const If=new Map,r1={},VA=()=>kA(Gv);function Hv(t){if(!If.has(t)){const e=Nv(t),n=Je.createBuffer(1,e.length,Ot);n.getChannelData(0).set(e),If.set(t,n)}return If.get(t)}function ft(t,e,n,{rate:i=1,cut:s,pan:r,len:a}={}){const o=Je.createBufferSource(),c=Cs(n*Ta);o.buffer=Hv(t),o.playbackRate.value=i;let l=o;if(s){const f=cc("lowpass",s,.7);l.connect(f),l=f}if(l.connect(c),l=c,r&&Je.createStereoPanner){const f=Je.createStereoPanner();f.pan.setValueAtTime(r[0],e),f.pan.linearRampToValueAtTime(r[1],e+o.buffer.duration/i),c.connect(f),l=f}a&&(c.gain.setValueAtTime(n*Ta,e+a),c.gain.setTargetAtTime(0,e+a,.03)),l.connect(ci),o.start(e),a&&o.stop(e+a+.3)}const ja=(t,e,n,i,s={})=>{let r=Math.floor(Math.random()*e);r===r1[t]&&(r=(r+1)%e),r1[t]=r,ft(t+r,n,i,{...s,rate:(s.rate||1)*(.94+Math.random()*.12)})};function Rr(t,e){const n=Je.createBufferSource(),i=Cs(0);return n.buffer=Hv(t),n.loop=!0,n.connect(i).connect(e),n.start(),{s:n,g:i}}function ca(t,e,n,i,{type:s="sine",to:r,cut:a,q:o,up:c=.004,hold:l=0,bus:f=ci,twin:u=0,pan:h}={}){f===ci&&(i*=Ta);const d=Je.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(i,e+c),l>c&&d.gain.setValueAtTime(i,e+l),d.gain.exponentialRampToValueAtTime(1e-4,e+Math.max(n,c+.02));let p=d;if(a){const x=cc("lowpass",a[0],o);x.frequency.setValueAtTime(a[0],e),x.frequency.exponentialRampToValueAtTime(a[1],e+n),d.connect(x),p=x}if(h&&Je.createStereoPanner){const x=Je.createStereoPanner();x.pan.value=h,p.connect(x),p=x}p.connect(f);for(const x of u?[-u,u]:[0]){const m=Je.createOscillator();m.type=s,m.detune.value=x,m.frequency.setValueAtTime(t,e),r&&m.frequency.exponentialRampToValueAtTime(r,e+n),m.connect(d),m.start(e),m.stop(e+n+.03)}}function Xi(t,e,n,i,{type:s="bandpass",to:r,q:a=.8,up:o=.002,bus:c=ci,pan:l}={}){c===ci&&(i*=Ta);const f=Je.createBufferSource(),u=cc(s,t,a),h=Je.createGain();f.buffer=x0,f.loop=!0,u.frequency.setValueAtTime(t,e),r&&u.frequency.exponentialRampToValueAtTime(r,e+n),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i,e+o),h.gain.exponentialRampToValueAtTime(1e-4,e+Math.max(n,o+.02)),f.connect(u).connect(h);let d=h;if(l&&Je.createStereoPanner){const p=Je.createStereoPanner();p.pan.value=l,h.connect(p),d=p}d.connect(c),f.start(e,Math.random()*.8),f.stop(e+n+.03)}let fc,Ap=TA,v0=0,pa=0,Cl="menu",Rp=0,Cp=!1,a1="";const WA=()=>fc.tempo(Ap,Cl,Rp,Cp);function $A(t){for(;pa<t;){const e=60/WA()/4;fc.play(Ap,Cl,v0,pa,e,Rp,Cp,$v),v0++,pa+=e}}const Gv=t=>setTimeout(t,15);function XA(t){if(!Je||t===a1)return;const e=Je.currentTime,n=t==="chase"||t==="won"||t==="learn"||t==="paused"&&Cl==="chase"?"chase":"menu";a1=t,n!==Cl&&(Cl=n,v0=0,pa=Math.max(pa,e+(t==="bust"?1.6:.02))),lo.frequency.cancelScheduledValues(e),lo.frequency.setTargetAtTime({paused:420,bust:520,learn:750}[t]||18e3,e,t==="chase"?.35:.12),mu.gain.cancelScheduledValues(e),mu.gain.setTargetAtTime({paused:.4,bust:.6,won:.5}[t]||1,e,t==="won"?.4:.15)}const xu=t=>{Cp=t},Vv=t=>{Rp=t};let Nf;const qA=[9,17,26,42];function Wv(t,e){if(!Je)return;const n=Je.currentTime;if(!Nf){const u=cc("lowpass",900,.8),h=Cs(0);u.connect(h).connect(ci),Nf={tone:u,all:h,low:Rr("low",u),high:Rr("high",u),road:Rr("tyres",ci),skid:Rr("skidding",ci),gear:0,shift:0}}const i=Nf,s=qA;let r=i.gear;for(;r<3&&t>s[r];)r++;for(;r>0&&t<s[r-1]*.8;)r--;r!==i.gear&&(r>i.gear&&(i.shift=n+.11),i.gear=r);const a=Math.min(1.25,t/s[r]),o=52+108*a,c=Math.min(1,Math.max(0,(o-70)/60)),l=n<i.shift?.35:1,f=t>0?1:0;i.low.s.playbackRate.setTargetAtTime(o/62,n,.05),i.high.s.playbackRate.setTargetAtTime(o/128,n,.05),i.low.g.gain.setTargetAtTime(Math.cos(c*1.45)*.9,n,.05),i.high.g.gain.setTargetAtTime(Math.sin(c*1.45)*.8,n,.05),i.tone.frequency.setTargetAtTime(420+1500*a*l,n,.04),i.all.gain.setTargetAtTime(f*l*(.15+.08*a),n,.035),i.road.g.gain.setTargetAtTime(f*Math.min(1,t/40)*.07,n,.1),i.skid.s.playbackRate.setTargetAtTime(.92+e*.3,n,.04),i.skid.g.gain.setTargetAtTime(e>.05?e*.14:0,n,.025)}let _s,$v=0;function Xv(t,e=1){if($v=t,!Je||!t&&!_s)return;const n=Je.currentTime;if(!_s){const s=cc("lowpass",600,.6),r=Cs(0);s.connect(r).connect(ci),_s={far:s,all:r,slow:Rr("wail",s),fast:Rr("yelp",s)}}const i=t>.72?1:0;_s.all.gain.setTargetAtTime(t*t*.15,n,.12),_s.far.frequency.setTargetAtTime(500+5200*t*t,n,.15),_s.slow.g.gain.setTargetAtTime(1-i,n,.06),_s.fast.g.gain.setTargetAtTime(i,n,.06);for(const s of[_s.slow,_s.fast])s.s.playbackRate.setTargetAtTime(e,n,.15)}let eo=null;function Hu(t){if(!Je||t===!!eo)return;const e=Je.currentTime;if(!t){eo.g.gain.setTargetAtTime(0,e,.15),eo.s.stop(e+1),eo=null;return}eo=Rr("wail",ci),eo.g.gain.setTargetAtTime(.07,e,.4)}let xl;function YA(t){!Je||!t&&!xl||(xl||(xl=Rr("blades",ci)),xl.g.gain.setTargetAtTime(t*.42,Je.currentTime,.15))}function vu({hz:t,beeps:e}){if(!Je)return;let n=Je.currentTime+.001;for(const i of e){for(const s of t)qv(s,n,i,.07);n+=i+.07}}const qv=(t,e,n,i,s,r=t)=>{ca(t,e,n+.05,i,{type:"sawtooth",to:r,twin:5,up:.012,hold:n,cut:[3e3,2600],pan:s}),ca(t*2,e,n+.05,i*.4,{type:"square",to:r*2,up:.012,hold:n,cut:[2600,2200],pan:s})},df=(t,e,n,i,s,r)=>t.forEach((a,o)=>ca(HA(a),e+o*n,i,s,r)),rl=(t,e,n,i)=>fc.strum(e,t,n,i*Ta,ci),hf={type:"triangle"},th={click:t=>ft("latch",t,.5),wonky:t=>{ft("latch",t,.4,{rate:.6}),ft("latch",t+.09,.35,{rate:.5})},good:t=>df([14,21],t,.07,.3,.1,hf),perfect:t=>{ft("bolt",t,.5),df([14,21,26],t+.04,.06,.4,.09,hf)},fill:(t,e)=>ft("latch",t,.16,{rate:1+e*.05}),star:(t,e)=>{ft("hit",t,.45,{rate:1.3}),df([[14,19,26],[14,23,31],[19,26,35]][e%3],t+.02,.035,.45,.09,hf)},unlock:t=>{$i(t,.45,1.5),Xi(300,t,.5,.2,{to:2600,up:.42}),ft("hit",t+.5,.42),ft("bolt",t+.5,.25),rl(t+.5,-20,.28,.2),rl(t+.82,-17,1.3,.24),df([26,31,35,38],t+.95,.06,.5,.045,hf)},start:t=>{ft("skid",t,.2,{rate:1.08,len:.42}),ft("turbo",t+.05,.14,{rate:.85})},turn:t=>{ja("chirp",2,t,.15),Xi(700,t,.16,.3,{to:1900,q:1})},near:(t,e)=>{const n=Math.min(e,8),i=e%2?-1:1;ft("pass",t,.27+n*.018,{rate:.96+n*.045,pan:[i*.7,i*.35]}),ft("hit",t+.02,.05+n*.008,{rate:1.7,len:.12})},hair:t=>{$i(t,.45,.25),ft("pass",t,.7,{rate:.6,pan:[-.5,.5]}),ft("hit",t,.25,{rate:.85})},honk:(t,e)=>{const n=392+e%4*23,i=e%2?.45:-.45;for(const s of[1,1.22])qv(n*s,t,.38,.042,i,n*s*.84)},coin:(t,e)=>ft("clink",t,.3,{rate:.9+e%12*.022}),jump:t=>{ft("turbo",t,.22,{rate:1.1}),ft("land",t,.24,{rate:1.25}),Xi(350,t,.8,.4,{to:1500,up:.2,q:.6})},land:t=>{ft("land",t,.6),ft("chirp0",t+.04,.16,{rate:.9})},boost:t=>ft("turbo",t,.42),crash:t=>{$i(t,.12,1),ja("crash",3,t,.8)},scrape:t=>{$i(t,.45,.25),ja("scrape",2,t,.7)},slam:t=>{$i(t,.3,.5),ja("smash",3,t,.9,{rate:.86}),ft("chirp1",t+.05,.2,{rate:.85})},glass:t=>ft("glass",t+.02,.3),smash:(t,e)=>ja("smash",3,t,.5,{rate:1+Math.min(e,8)*.012}),box:(t,e)=>ft("crate",t,e?.42:.55,{rate:e?1.14:1}),thunk:t=>{$i(t,.35,.5),ft("steel",t,.95)},blast:t=>{$i(t,.08,1.6),ft("blast",t,1)},skid:t=>{$i(t,.25,.8),ft("skid",t,.42),ft("land",t+.62,.4,{rate:.9})},radio:t=>ft("radio",t+.95,.22),ram:t=>{ft("airhorn",t,.17,{len:.12}),ft("airhorn",t+.2,.19)},seen:(t,e)=>ca(1050+e*500,t,.05,.04+e*.04),locked:t=>{[0,.1,.2].forEach(e=>ca(1180,t+e,.06,.13)),Xi(1900,t+.3,.85,.5,{to:320,up:.55,q:1.2})},heart:(t,e)=>{ca(74,t,.14,.6*e,{to:42}),ca(62,t+.17,.18,.5*e,{to:38})},whoosh:t=>{$i(t,.5,.3),ft("pass",t,.65,{rate:.7,pan:[.5,-.5]}),ft("hit",t+.1,.4,{rate:1.1})},sprint:t=>{Xi(400,t,.95,.4,{to:5e3,up:.85}),ft("hit",t+.95,.75),ft("turbo",t+.95,.35)},fever:t=>{$i(t,.35,.5),Xi(300,t,.35,.5,{to:4e3,up:.3}),ft("hit",t+.33,.9),ft("turbo",t+.33,.6,{rate:.85}),rl(t+.33,-20,.9,.16)},cool:t=>{Xi(2400,t,.6,.35,{to:260}),ft("chirp1",t+.1,.08,{rate:.8})},win:t=>{$i(t,.2,1.6),[[0,-17,.13],[.17,-17,.13],[.34,-15,.3],[.68,-12,1.4]].forEach(([e,n,i])=>{rl(t+e,n,i,.24),ft("bolt",t+e,.22)}),ft("hit",t+.68,.7),Xi(5200,t+.68,1.3,.16,{type:"highpass"})},cheer:t=>{ft("hit",t,.85),Xi(400,t,.5,.35,{to:5e3,up:.3}),Xi(5200,t,1.6,.2,{type:"highpass"})},launch:(t,e)=>Xi(900,t,.45,.32,{to:3200,up:.12,q:1.6,pan:e%2?.4:-.4}),burst:(t,e)=>ja("firework",2,t,.32*e,{rate:1.12-.12*e}),lose:t=>{ft("hit",t,.42,{rate:.8}),rl(t+.02,-20,1.9,.1)}};let Ta=1;function $e(t,e=0,n){var i;Je&&(Ta=zA[t]||1,(i=th[t])==null||i.call(th,Je.currentTime+.001,e),Ta=1)}const mo=()=>window.PokiSDK;let Pp=!1,Lp=!1,o1=!1,Yv=!1;function KA(){mo()&&Promise.resolve().then(()=>mo().init()).then(()=>{Pp=!0,Lp&&mo().gameLoadingFinished()}).catch(()=>{})}function JA(){Lp=!0,Pp&&mo().gameLoadingFinished()}function ZA(t){!Pp||!Lp||Yv||t===o1||(o1=t,t?mo().gameplayStart():mo().gameplayStop())}const Kv=()=>Yv;function Fo(t,e){{e();return}}let QA;const Dp=t=>QA||(QA=_v(t,vv({time:"day",weather:"clear"})).texture),jA={home:["#ff6fae","#ffb15c","#ffc98a"],garage:["#6a5cff","#3f8dff","#8fb6ff"],upgrades:["#ff9d52","#ffb765","#ffd59a"],passport:["#9a52ff","#6a4dff","#b58cff"],daily:["#9a52ff","#6a4dff","#b58cff"],settings:["#22b6f2","#3f7dff","#8fd6ff"],help:["#22b6f2","#3f7dff","#8fd6ff"],unlock:["#ffb52e","#ff6a3d","#fff0a8"]};function eR([t,e,n]){return $n(512,512,i=>{const s=i.createLinearGradient(0,0,0,512);s.addColorStop(0,t),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,512,512);const r=i.createRadialGradient(256,270,10,256,270,230);r.addColorStop(0,`${n}cc`),r.addColorStop(1,`${n}00`),i.fillStyle=r,i.fillRect(0,0,512,512)})}function tR(){const t=new jt;t.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3));const e=new Zt(t,new Bs({transparent:!0,depthWrite:!1,uniforms:{at:{value:0}},vertexShader:"varying vec2 p; void main(){ p = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:"uniform float at; varying vec2 p; void main(){ float a = dFdy(p.y) / dFdx(p.x), u = (p.x * a - p.y * .52) / (.42 * clamp(a, .55, 1.)) - at, /* the same slant on every shape of screen */ d = abs(fract(u) - .5), w = fwidth(u); gl_FragColor = vec4(1., 1., 1., .06 * (1. - smoothstep(.25 - w, .25 + w, d))); }"}));return e.frustumCulled=!1,e.renderOrder=-1,e}const nR=.11;function Ip(t,e){const n=new i0("#fff6e6",2.9),i=new i0("#cfd4ff",.9);n.position.set(-4,8,6),i.position.set(6,3,5),t.add(n,i,new _x("#ffffff","#a79ad0",1.7)),e&&(n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.radius=3,n.shadow.normalBias=.03,Object.assign(n.shadow.camera,{left:-5,right:5,top:5,bottom:-5,far:24}))}const nh=Math.PI-.85,Jv="#1f2340",Zv=(t,e)=>t.traverse(n=>{n.isMesh&&!n.material.transparent&&(n.material=e)});function iR(t){const e=new Do,n=new In,i=ei(new ub({color:"#3a1f5c",opacity:.34,depthWrite:!1}),30,30,0,.002,0);Ip(e,!0),e.add(n,i),e.environment=Dp(t),e.environmentIntensity=.5;const s=tR();e.add(s);const r={},a=new Yt({color:Jv});let o=0,c="",l=1.7,f=!1,u=null;const h=(d,p)=>{u=null,n.clear();const x=ql(d.id,d.paint);p&&Zv(x,a),l=new fs().setFromObject(x).max.y,n.add(x)};return{scene:e,high:()=>l,frame(d,p,x,m){const g=[d,p,x].map(P=>P.toFixed(3)).join();if((u==null?void 0:u.key)===g)return u;const _=n.children[0];let M=x,b=.8;if(!_)return{d:M,y:b};const T=new I,S=new yt,v=new yt,y=[];_.updateMatrixWorld(!0),v.copy(_.matrixWorld).invert(),_.traverse(P=>{if(!P.isMesh)return;const A=P.geometry.attributes.position;S.multiplyMatrices(v,P.matrixWorld);for(let D=0;D<A.count;D+=4){T.fromBufferAttribute(A,D).applyMatrix4(S);for(const L of[-.3,0,.3])y.push(T.y,T.z*Math.cos(nh+L)-T.x*Math.sin(nh+L))}});for(let P=0;P<7;P++){let A=9,D=-9;for(let L=0;L<y.length;L+=2){const O=y[L]-b,F=y[L+1],W=(O*.9707-F*.2402)/(M-F*.9707-O*.2402)/m;W<A&&(A=W),W>D&&(D=W)}M=Math.max(x,M*(D-A)/d),b+=((D+A)/2-p)*m*M}return u={key:g,d:M,y:b}},hide(d){f=d},show(d,p,x=!1){const m=d.id+x;(c!==m||p)&&(c=m,h(d,x),o=0)},update(d,p,x){o+=p?0:d;const m=s.material.uniforms.at;m.value=(m.value+(p?0:d*nR))%1,n.visible=i.visible=!(f&&x==="garage")&&["home","garage","upgrades","unlock"].includes(x),e.background=r[x]||(r[x]=eR(jA[x])),n.rotation.y=nh+Math.sin(o*.5)*.3-(x==="unlock"&&!p?5*Math.exp(-o*3.2):0);const g=p?0:Math.exp(-o*5)*Math.cos(o*16)*.12;n.scale.set(1+g*.6,1-g,1+g*.6)}}}const gn={m:"chrome"},Ks={m:"trim"},al={m:"paint"},Yn=Math.PI/2,sR={engine(t){t.box(1.1,.9,1.7,"#7c7f86",0,-.35,0,.06,gn).box(.8,.3,1.5,"#3a3b40",0,-.9,0,.05,Ks);for(const e of[-1,1]){t.box(.46,.62,1.6,"#8f9299",e*.5,.18,0,.05,{rz:-e*.6,...gn}).box(.4,.2,1.66,"#c23a2c",e*.74,.5,0,.06,{rz:-e*.6,...al});for(let n=0;n<4;n++)t.cyl(.09,.09,.62,"#b9bcc2",e*.92,-.12,-.6+n*.4,{rz:e*.9,...gn})}t.box(.5,.26,1.1,"#a5a8ae",0,.5,0,.05,gn).cyl(.52,.52,.24,"#d5d7db",0,.8,0,gn).cyl(.12,.12,.34,"#2a2b2f",0,.84,0,Ks);for(const[e,n,i]of[[0,-.55,.34],[-.42,0,.22],[.42,.02,.2]])t.cyl(i,i,.14,"#2a2b2f",e,n,.95,{rx:Yn,...Ks}).cyl(i*.6,i*.6,.18,"#c9ccd1",e,n,.96,{rx:Yn,...gn})},turbo(t){const e=new Lu(.62,.32,12,28).toNonIndexed();t.add(e,"#c3c6cc",0,0,.35,gn).add(e,"#8a6a52",0,0,-.55,{s:[.92,.92,.92],...gn}).cyl(.4,.4,.9,"#55575d",0,0,-.1,{rx:Yn,...gn}),t.cyl(.46,.4,.5,"#d5d7db",0,0,.72,{rx:Yn,...gn}).cyl(.36,.36,.04,"#1c1d21",0,0,.97,{rx:Yn,...Ks});for(let n=0;n<8;n++)t.box(.05,.3,.05,"#aeb1b7",Math.cos(n*.785)*.19,Math.sin(n*.785)*.19,.99,.01,{rz:n*.785-Yn,...gn});t.cyl(.27,.27,1,"#c3c6cc",.68,.5,.35,gn).cyl(.34,.34,.12,"#9a9da3",.68,.98,.35,gn).cyl(.25,.25,.9,"#8a6a52",-.62,-.4,-.55,gn).cyl(.33,.33,.12,"#6f5542",-.62,-.84,-.55,gn)},tyres(t){const e=(n,i,s,r)=>t.at(n,i,s,r,1,a=>{a.cyl(.88,.88,.56,"#1d1e22",0,0,0,{rx:Yn,...Ks}).cyl(.6,.6,.6,"#c6c9ce",0,0,0,{rx:Yn,...gn}).cyl(.5,.5,.62,"#2a2b2f",0,0,0,{rx:Yn,...Ks});for(let o=0;o<5;o++)a.box(.13,.52,.08,"#d9dbdf",Math.cos(o*1.257)*.28,Math.sin(o*1.257)*.28,.31,.02,{rz:o*1.257-Yn,...gn});a.cyl(.14,.14,.7,"#e3b432",0,0,.01,{rx:Yn,...al});for(let o=0;o<26;o++)a.box(.12,.08,.58,"#2b2c31",Math.cos(o*.2417)*.89,Math.sin(o*.2417)*.89,0,.01,{rz:o*.2417+Yn,...Ks})});e(-.62,0,-.35,.5),e(.6,0,.35,.95)},bumper(t){t.box(3,.34,.26,"#c9ccd1",0,-.35,0,.08,gn).box(2.5,.12,.3,"#2a2b2f",0,-.35,.03,.02,Ks);for(const e of[-1,1])t.box(.5,.34,.26,"#c9ccd1",e*1.62,-.35,-.16,.08,{ry:e*.6,...gn}).box(.16,.18,.9,"#55575d",e*.8,-.35,-.5,.03,gn).cyl(.08,.08,.95,"#e3b432",e*.75,.15,.02,al).cyl(.24,.24,.2,"#2a2b2f",e*.42,.12,.1,{rx:Yn,...Ks}).cyl(.2,.2,.22,"#f3e6bd",e*.42,.12,.11,{rx:Yn,...al});t.cyl(.08,.08,1.6,"#e3b432",0,.6,.02,{rz:Yn,...al})}};function Uf(t,e,n,i,s,r){return t.setPixelRatio(1),t.setSize(i,s,!1),n.aspect=i/s,n.updateProjectionMatrix(),wp(t,e,n),r?null:t.domElement.toDataURL("image/jpeg",.86)}const l1=(t,e)=>$n(64,200,n=>{const i=n.createLinearGradient(0,0,0,200);i.addColorStop(0,t),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,64,200)}),rR={common:["#c9f2ff","#8fdcff"],rare:["#e6d4ff","#c39bff"],premium:["#ffeaa6","#ffcf4d"]},ih=new Map,aR=new Yt({color:"#000000"}),sh=7;function Qv(t,e){if(ih.has(e.id))return ih.get(e.id);const n=760,i=600,s=new Do,r=new Qn(20,1,1,60),a=ql(e.id,e.paint);s.environment=Dp(t),s.environmentIntensity=.5,s.background=new ke("#1f2340"),Ip(s),a.rotation.y=Math.PI-.85,s.add(a),a.traverse(U=>{U.isMesh&&U.material.transparent&&(U.visible=!1)});const o=new fs().setFromObject(a),c=o.max.y;r.position.set(0,3.6,13.4+Math.max(0,c-1.7)*3),r.lookAt(0,c*.46,0);const l=(U,V)=>{const ne=document.createElement("canvas");return ne.width=U,ne.height=V,ne},f=()=>{Uf(t,s,r,n,i,!0);const U=l(n,i);return U.getContext("2d").drawImage(t.domElement,0,0,n,i),U},u=f();a.traverse(U=>{U.isMesh&&(U.material=aR)}),s.background=new ke("#ffffff");const h=f(),d=h.getContext("2d"),p=d.getImageData(0,0,n,i),x=p.data,m=x[0];let g=n,_=0,M=i,b=0,T=0,S=0,v=0;for(let U=0;U<x.length;U+=4){const V=Math.max(0,Math.min(1,(m-x[U])/(m-70)));if(x[U]=31,x[U+1]=35,x[U+2]=64,x[U+3]=V*255,V>.5){const ne=U/4%n,$=Math.floor(U/4/n);g=Math.min(g,ne),_=Math.max(_,ne),M=Math.min(M,$),b=Math.max(b,$),T+=ne,S+=$,v++}}d.putImageData(p,0,0);const y=u.getContext("2d");y.globalCompositeOperation="destination-in",y.drawImage(h,0,0);const P=sh+3,A=_-g+1+P*2,D=b-M+1+P*2,L=P-g,O=P-M,F=l(n,i),W=F.getContext("2d");W.drawImage(h,0,0),W.globalCompositeOperation="source-in",W.fillStyle="#fff",W.fillRect(0,0,n,i);const B=l(A,D),G=B.getContext("2d");for(let U=0;U<32;U++)G.drawImage(F,L+Math.cos(U*Math.PI/16)*sh,O+Math.sin(U*Math.PI/16)*sh);G.drawImage(h,L,O);const Z=l(A,D);Z.getContext("2d").drawImage(u,L,O);const X=l(A,D);X.getContext("2d").drawImage(h,L,O);const R={dark:B.toDataURL(),full:Z.toDataURL(),mask:X.toDataURL(),ratio:A/D,x:(T/v+L)/A*100,y:(S/v+O)/D*100,low:P/D*100,high:100-P/D*100};return ih.set(e.id,R),R}function*oR(t){const e=new Do,n=new Qn(20,1,1,60),i={},s=new In;e.environment=Dp(t),e.environmentIntensity=.5,e.add(s),Ip(e);const r=new Yt({color:Jv}),a=Object.fromEntries(Object.entries(rR).map(([c,l])=>[c,l1(...l)]));s.add(ql(Ri[0].id,Ri[0].paint)),yield p0(t,e,n);for(const c of Ri){s.clear();const l=ql(c.id,c.paint);l.rotation.y=Math.PI-.85,s.add(l),e.background=a[c.tier];const f=new fs().setFromObject(l).max.y;n.position.set(0,3.6,12.6+Math.max(0,f-1.7)*3),n.lookAt(0,f*.46,0),i[c.id]=Uf(t,e,n,320,260),yield,Zv(l,r),i[`${c.id}?`]=Uf(t,e,n,320,260),yield}r.dispose();const o=l1("#ffffff","#dfe9f7");e.background=o,n.position.set(0,2.6,8.4),n.lookAt(0,.05,0);for(const[c,l]of Object.entries(sR)){s.clear();const f=new Mi;l(f);const u=f.build();u.rotation.set(0,-.6,0),s.add(u),i[c]=Uf(t,e,n,320,260),yield}return o.dispose(),Object.values(a).forEach(c=>c.dispose()),i}const lR=matchMedia("(prefers-reduced-motion: reduce)"),cR=420,c1=[["#ff4f8b","#c22a63"],["#ffd23f","#e09a10"],["#35c8ff","#1588cc"],["#5fdc6a","#2c9c46"],["#9a6bff","#6a3fd0"],["#ff8a3d","#cc5a18"],["#ffffff","#c8d2ee"]],fR=Array.from({length:10},(t,e)=>{const n=e*Math.PI/5-Math.PI/2,i=e%2?.46:1;return[Math.cos(n)*i,Math.sin(n)*i]});let ia,En,fa=[],go=0,_0=0,Ji=1;const zn=(t,e)=>t+Math.random()*(e-t);function jv(t){const e=Math.min(.04,Math.max(0,t-_0)/1e3),n=innerHeight;_0=t,En.setTransform(Ji,0,0,Ji,0,0),En.clearRect(0,0,innerWidth,n);let i=0;for(const s of fa){if(s.t+=e,s.t<0){fa[i++]=s;continue}if(s.y>n+60&&s.vy>0)continue;fa[i++]=s;const r=Math.exp(-e*s.drag);s.vx*=r,s.vy=s.vy*r+(1-r)*s.fall,s.x+=(s.vx+Math.sin(s.t*s.sway+s.a0)*52)*e,s.y+=s.vy*e,s.a+=s.spin*e;const a=Math.min(1,s.t*9),o=Math.cos(s.t*s.flip+s.a0),c=Math.cos(s.a)*Ji*a,l=Math.sin(s.a)*Ji*a;if(En.fillStyle=s.ink[o<0?1:0],s.kind==="curl"){En.setTransform(c,l,-l,c,s.x*Ji,s.y*Ji),En.strokeStyle=s.ink[0],En.lineWidth=s.w*.42,En.lineCap="round",En.beginPath();for(let f=0;f<=30;f++){const u=Math.sin(f*.38+s.t*7)*s.w*.6,h=(f-15)*s.h*.42;f?En.lineTo(u,h):En.moveTo(u,h)}En.stroke();continue}if(En.setTransform(c,l,-l*o,c*o,s.x*Ji,s.y*Ji),s.kind==="paper")En.fillRect(-s.w/2,-s.h/2,s.w,s.h);else{if(En.beginPath(),s.kind==="dot")En.arc(0,0,s.w*.5,0,6.3);else for(const[f,u]of fR)En.lineTo(f*s.w*.85,u*s.w*.85);En.fill()}}fa.length=i,i?go=requestAnimationFrame(jv):Np()}function Np(){cancelAnimationFrame(go),go=0,fa=[],ia&&(ia.hidden=!0)}function Bo(t=1,e=1){if(lR.matches)return;ia||(ia=document.getElementById("confetti")),En||(En=ia.getContext("2d"));const n=innerWidth,i=innerHeight;go||(Ji=Math.min(devicePixelRatio||1,1.5),ia.width=n*Ji,ia.height=i*Ji,ia.hidden=!1);const s=Math.max(.8,Math.min(1.25,i/760)),r=Math.min(1,.55+n*i/16e5)*t,a=(o,c,l,f,u,h=2.2)=>{if(fa.length>=cR)return;const d=Math.random(),p=d<.62?"paper":d<.76?"dot":d<.9?"star":"curl";fa.push({kind:p,t:-o,x:c,y:l,vx:f,vy:u,drag:h,fall:i*zn(.2,.42),a:zn(0,6.3),a0:zn(0,6.3),spin:zn(-4,4),sway:zn(2,5),flip:zn(5,12),w:zn(8,15)*s,h:(p==="curl"?zn(3,4.6):zn(6,14))*s,ink:c1[Math.floor(Math.random()*c1.length)]})};for(const[o,c]of[[0,1],[.32,.7],[.7,.55]])for(const l of[1,-1])for(let f=0;f<36*r*c;f++){const u=zn(.95,1.4),h=i*zn(1.3,3);a(o+zn(0,.09),l>0?-8:n+8,i*.96,l*Math.cos(u)*h*Math.max(.8,n/i),-Math.sin(u)*h)}for(const[o,c,l]of[[.45,.24,.26],[.85,.76,.2]])for(let f=0;f<26*r;f++){const u=zn(0,6.3),h=Math.min(n,i)*zn(.4,1.5);a(o,n*c,i*l,Math.cos(u)*h,Math.sin(u)*h,3.4)}for(let o=0;o<70*r*e;o++)a(zn(.5,2.6),zn(0,n),-30,0,i*.4);go||(_0=performance.now(),go=requestAnimationFrame(jv))}addEventListener("resize",Np);const xo={rise:.42,more:1.5,until:14,most:900},f1=[["#ffd23f","#fff6c8"],["#ff5fa2","#ffd6e8"],["#4fd8ff","#e2faff"],["#7dff8a","#efffe8"],["#ff8a3c","#ffe9b0"],["#c79bff","#ffffff"]],uR=matchMedia("(prefers-reduced-motion: reduce)"),ri=(t,e)=>t+Math.random()*(e-t);let sa,Vt,Pl=1,vo=[],_o=[],Ll=[],_u=0,M0=0,vl=0,en=null,u1=-1;const dR={ball:t=>Array.from({length:t},()=>[ri(0,6.28),Math.sqrt(ri(.05,1))]),ring:t=>Array.from({length:t},(e,n)=>n%3?[n/t*6.28,1]:[ri(0,6.28),ri(.1,.45)]),star:t=>Array.from({length:t},(e,n)=>{const i=n/t*10,s=Math.floor(i),r=i-s,a=s%2?.45:1,o=s%2?1:.45,c=s*.6283-1.5708,l=c+.6283,f=Math.cos(c)*a*(1-r)+Math.cos(l)*o*r,u=Math.sin(c)*a*(1-r)+Math.sin(l)*o*r;return[Math.atan2(u,f),Math.hypot(f,u)]}),willow:t=>Array.from({length:t},()=>[ri(0,6.28),ri(.45,.9)])};function hR({x:t,y:e,big:n=1,kind:i}){let s;do s=Math.floor(Math.random()*f1.length);while(s===u1);u1=s,i||(i=["ball","ring","ball","star","willow"][Math.floor(Math.random()*5)]),vo.push({t:0,x0:innerWidth*(t+(.5-t)*.25),x:innerWidth*t,y:innerHeight*e,big:n,kind:i,ink:f1[i==="willow"?0:s]}),en==null||en.sound("launch",vo.length)}function pR(t){const e=Math.min(innerWidth,innerHeight*1.2)*.38*t.big,n=Math.min(xo.most-_o.length,Math.round((t.kind==="star"?80:96)*Math.sqrt(t.big)));if(n>0)for(const[i,s]of dR[t.kind](n)){const r=e*s*3.1;_o.push({t:0,x:t.x,y:t.y,vx:Math.cos(i)*r,vy:Math.sin(i)*r,life:t.kind==="willow"?ri(1.7,2.4):ri(1.05,1.6),drop:t.kind==="willow"?190:110,ink:t.ink[Math.random()<.72?0:1],w:ri(3.6,6)*Math.max(.75,Math.min(1.2,innerHeight/760)),wink:ri(18,34)})}Ll.push({t:0,x:t.x,y:t.y,size:e*.95,ink:t.ink[0]}),en==null||en.sound("burst",t.big)}function e2(t){const e=Math.min(.04,(t-M0)/1e3);if(M0=t,vl+=e,Vt.setTransform(Pl,0,0,Pl,0,0),Vt.clearRect(0,0,innerWidth,innerHeight),Vt.globalCompositeOperation="lighter",Vt.lineCap="round",en&&!en.on())return Kl();for(;en!=null&&en.queue.length&&en.queue[0].at<=vl;)hR(en.queue.shift());if(en&&!en.queue.length&&vl<xo.until){const s=en.side=-en.side;en.queue.push({at:vl+ri(.7,1.3)*xo.more,x:.5+s*ri(.2,.4),y:ri(.14,.42),big:ri(.65,1)})}vo=vo.filter(s=>{s.t+=e;const r=Math.min(1,s.t/xo.rise),a=u=>{const h=1-(1-u)**2;return[s.x0+(s.x-s.x0)*h,innerHeight+10+(s.y-innerHeight-10)*h]},[o,c]=a(r),[l,f]=a(Math.max(0,r-.16));return Vt.globalAlpha=.95,Vt.strokeStyle=s.ink[1],Vt.lineWidth=6,Vt.beginPath(),Vt.moveTo(l,f),Vt.lineTo(o,c),Vt.stroke(),r<1?!0:(pR(s),!1)}),Ll=Ll.filter(s=>{s.t+=e;const r=s.t/.45;if(r>=1)return!1;const a=s.size*(.35+.65*r),o=Vt.createRadialGradient(s.x,s.y,0,s.x,s.y,a);return o.addColorStop(0,"#ffffff"),o.addColorStop(.25,s.ink),o.addColorStop(1,s.ink+"00"),Vt.globalAlpha=(1-r)*.75,Vt.fillStyle=o,Vt.fillRect(s.x-a,s.y-a,a*2,a*2),!0});const n=Math.exp(-3.1*e);let i=0;for(const s of _o){s.t+=e;const r=s.t/s.life;if(r>=1)continue;_o[i++]=s,s.vx*=n,s.vy=s.vy*n+s.drop*e,s.x+=s.vx*e,s.y+=s.vy*e;const a=.12;Vt.globalAlpha=(r<.55?1:(1-r)/.45)*(r>.5?.65+.35*Math.sin(s.t*s.wink):1),Vt.strokeStyle=s.ink,Vt.lineWidth=s.w*(1-.5*r),Vt.beginPath(),Vt.moveTo(s.x-s.vx*a,s.y-s.vy*a),Vt.lineTo(s.x,s.y),Vt.stroke(),r<.7&&(Vt.fillStyle="#ffffff",Vt.beginPath(),Vt.arc(s.x,s.y,s.w*.42,0,6.3),Vt.fill())}_o.length=i,i||vo.length||Ll.length||en!=null&&en.queue.length?_u=requestAnimationFrame(e2):Kl()}function Kl(){cancelAnimationFrame(_u),_u=0,vo=[],_o=[],Ll=[],en=null,sa&&(sa.hidden=!0)}function mR({beats:t,finale:e,on:n,sound:i}){if(uR.matches)return;Kl(),sa||(sa=document.getElementById("sky")),Vt||(Vt=sa.getContext("2d")),Pl=Math.min(devicePixelRatio||1,1.5),sa.width=innerWidth*Pl,sa.height=innerHeight*Pl,sa.hidden=!1,vl=0;const s=[[.2,.3],[.8,.26],[.5,.16]],r=t.map((a,o)=>({at:Math.max(0,a-xo.rise),x:s[o%3][0],y:s[o%3][1],big:.85+.1*o,kind:["ball","ring","star"][o%3]}));if(e)for(const[a,o,c,l,f]of[[0,.14,.4,.9,"ring"],[.1,.86,.38,.9,"ring"],[.32,.3,.2,1,"ball"],[.42,.7,.18,1,"ball"],[.8,.5,.24,1.5,"willow"]])r.push({at:e-xo.rise+a,x:o,y:c,big:l,kind:f});r.sort((a,o)=>a.at-o.at),en={queue:r,on:n,sound:i,side:1},M0=performance.now(),_u=requestAnimationFrame(e2)}addEventListener("resize",Kl);const Mu={en:"English",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",it:"Italiano",nl:"Nederlands",pl:"Polski",tr:"Türkçe",ru:"Русский",id:"Indonesia",vi:"Tiếng Việt",zh:"中文",ja:"日本語",ko:"한국어"},Of={en:{play:"Play",garage:"Garage",passport:"Passport",settings:"Settings",endless:"Endless",help:"How to play",back:"Back",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"OR",space:"Space",lead:"Switch lanes to dodge",tip1:"Make it to the finish to escape!",tip2:"Crash and the cops get closer!",tip3:"Close calls fill Fever.",tip3b:"Fever Mode? Smash cars!",tip4:"Go for all 3 stars!",gotIt:"Got it!",tap:"Tap to switch lanes!",lesson:"Switch lane!",sound:"Sound",music:"Music",language:"Language",on:"On",off:"Off",reset:"Reset progress",sure:"Lose all levels, cars and coins?",cancel:"Cancel",resetYes:"Reset",credit:"Designed & developed by",pause:"Pause",paused:"Paused",resume:"Resume",menu:"Main menu",prev:"Previous",next:"Next",locked:"Locked",distance:"Distance",fever:"Fever",driving:"Driving",owned:"Owned",drive:"Drive",buy:"Buy",unlocked:"{n}% unlocked",newCar:"New car",sale:"New car!",aimTitle:"Escape!",aimEscape:"Escape",escaped:"Escaped",noHits:"No hits",coins:"coins",close:"close calls",smash:"smashed",wantSmash:"Smash {n} in Fever",free:"Endless!",best:"Best {n} m",all:"All 15 countries found!",done:"Lvl.{n} complete!",more:{one:"{n} more level to unlock {to}",other:"{n} more levels to unlock {to}"},moreAgain:{one:"{n} more level to {to}",other:"{n} more levels to {to}"},finished:"{to} complete!",continue:"Next",newPlace:"New destination|unlocked!",tourNew:"World Tour {n}|begins!",tour:"World Tour {n}",welcome:"Welcome to {to}!",welcomeBack:"Welcome back to {to}!",hit:"Let’s Go!",travel:"Travelling to {to}",busted:"Busted!",again:"Try again",newBest:"New best!",soClose:"So close!",sBest:"NEW BEST!",sShook:"SHOOK THEM!",sBehind:"BEHIND YOU!",sLight:"DODGE THE LIGHT!",sAir:"LOOK UP!",sTruck:"POLICE TRUCK!",sBlock:"ROADBLOCK!",sSprint:"FINAL SPRINT!",sClose:"CLOSE CALL!",sHit:"TOO CLOSE!",sFever:"FEVER MODE",sAll:"SMASH ALL CARS!",sPerfect:"PERFECT DODGE!",sNice:"NICE DODGE!",sRam:"RAMMED!",sMove:"MOVE!",sOut:"GET OUT!",sLost:"LOST THEM!",sJump:"PERFECT JUMP!",sCrashed:"CRASHED!",sWrecked:"WRECKED!",sCrushed:"CRUSHED!",sBlasted:"BLASTED!",sBusted:"BUSTED!",sWin:"NICE ESCAPE!"},es:{play:"Jugar",garage:"Garaje",passport:"Pasaporte",settings:"Ajustes",endless:"Sin fin",help:"Cómo jugar",back:"Atrás",lvl:"Nv.{n}",level:"Nivel {n}",m:"m",or:"O",space:"Espacio",lead:"Cambia de carril para esquivar",tip1:"¡Llega a la meta para escapar!",tip2:"¡Si chocas, la policía se acerca!",tip3:"Pasa rozando y llena el Turbo.",tip3b:"¿Modo Turbo? ¡Choca coches!",tip4:"¡Consigue las 3 estrellas!",gotIt:"¡Entendido!",tap:"¡Toca para cambiar de carril!",lesson:"¡Cambia de carril!",sound:"Sonido",music:"Música",language:"Idioma",on:"Sí",off:"No",reset:"Borrar progreso",sure:"¿Perder todos los niveles, coches y monedas?",cancel:"Cancelar",resetYes:"Borrar",credit:"Diseñado y desarrollado por",pause:"Pausa",paused:"Pausa",resume:"Seguir",menu:"Menú principal",prev:"Anterior",next:"Siguiente",locked:"Bloqueado",distance:"Distancia",fever:"Turbo",driving:"En uso",owned:"Tuyo",drive:"Conducir",buy:"Comprar",unlocked:"{n} % desbloqueado",newCar:"Coche nuevo",sale:"¡Coche nuevo!",aimTitle:"¡Escapa!",aimEscape:"Escapa",escaped:"Escapaste",noHits:"Sin choques",coins:"monedas",close:"roces",smash:"en Turbo",wantSmash:"Choca {n} en Turbo",free:"¡Sin fin!",best:"Récord: {n} m",all:"¡Los 15 países encontrados!",done:"¡Nv.{n} completado!",more:{one:"{n} nivel más para {to}",other:"{n} niveles más para {to}"},finished:"¡{to}: completado!",continue:"Seguir",newPlace:"¡Nuevo destino|desbloqueado!",tourNew:"¡Empieza la|Gira Mundial {n}!",tour:"Gira Mundial {n}",welcome:"¡Hola, {to}!",welcomeBack:"¡Hola de nuevo, {to}!",hit:"¡Vamos!",travel:"Próxima parada: {to}",busted:"¡Atrapado!",again:"Reintentar",newBest:"¡Nuevo récord!",soClose:"¡Por poco!",sBest:"¡NUEVO RÉCORD!",sShook:"¡LOS DESPISTASTE!",sBehind:"¡DETRÁS DE TI!",sLight:"¡ESQUIVA LA LUZ!",sAir:"¡MIRA ARRIBA!",sTruck:"¡CAMIÓN POLICIAL!",sBlock:"¡CONTROL POLICIAL!",sSprint:"¡SPRINT FINAL!",sClose:"¡POR POCO!",sHit:"¡CUIDADO!",sFever:"MODO TURBO",sAll:"¡CHOCA TODOS LOS COCHES!",sPerfect:"¡ESQUIVE PERFECTO!",sNice:"¡BUEN ESQUIVE!",sRam:"¡TE EMBISTIERON!",sMove:"¡MUÉVETE!",sOut:"¡SAL DE AHÍ!",sLost:"¡TE PERDIERON!",sJump:"¡SALTO PERFECTO!",sCrashed:"¡CHOCASTE!",sWrecked:"¡DESTROZADO!",sCrushed:"¡APLASTADO!",sBlasted:"¡BUM!",sBusted:"¡ATRAPADO!",sWin:"¡GRAN ESCAPE!"},pt:{play:"Jogar",garage:"Garagem",passport:"Passaporte",settings:"Ajustes",endless:"Sem fim",help:"Como jogar",back:"Voltar",lvl:"Nv.{n}",level:"Nível {n}",m:"m",or:"OU",space:"Espaço",lead:"Troque de faixa para desviar",tip1:"Chegue ao final para escapar!",tip2:"Se bater, a polícia chega perto!",tip3:"Passe raspando e encha o Turbo.",tip3b:"Modo Turbo? Bata nos carros!",tip4:"Conquiste as 3 estrelas!",gotIt:"Entendi!",tap:"Toque para trocar de faixa!",lesson:"Troque de faixa!",sound:"Som",music:"Música",language:"Idioma",on:"Sim",off:"Não",reset:"Apagar progresso",sure:"Perder todos os níveis, carros e moedas?",cancel:"Cancelar",resetYes:"Apagar",credit:"Criado e desenvolvido por",pause:"Pausar",paused:"Pausado",resume:"Continuar",menu:"Menu principal",prev:"Anterior",next:"Próximo",locked:"Bloqueado",distance:"Distância",fever:"Turbo",driving:"Em uso",owned:"Seu",drive:"Dirigir",buy:"Comprar",unlocked:"{n}% desbloqueado",newCar:"Carro novo",sale:"Carro novo!",aimTitle:"Fuja!",aimEscape:"Fuja",escaped:"Escapou",noHits:"Sem batidas",coins:"moedas",close:"raspões",smash:"no Turbo",wantSmash:"Bata em {n} no Turbo",free:"Sem fim!",best:"Recorde: {n} m",all:"Todos os 15 países!",done:"Nv.{n} completo!",more:{one:"Mais {n} nível para {to}",other:"Mais {n} níveis para {to}"},finished:"{to}: completo!",continue:"Seguir",newPlace:"Novo destino|desbloqueado!",tourNew:"Começa a|Volta ao Mundo {n}!",tour:"Volta ao Mundo {n}",welcome:"Olá, {to}!",welcomeBack:"Olá de novo, {to}!",hit:"Vamos lá!",travel:"Próxima parada: {to}",busted:"Pego!",again:"Repetir",newBest:"Novo recorde!",soClose:"Foi por pouco!",sBest:"NOVO RECORDE!",sShook:"DESPISTOU!",sBehind:"ATRÁS DE VOCÊ!",sLight:"DESVIE DA LUZ!",sAir:"OLHE PRA CIMA!",sTruck:"CAMINHÃO POLICIAL!",sBlock:"BLOQUEIO!",sSprint:"RETA FINAL!",sClose:"POR POUCO!",sHit:"CUIDADO!",sFever:"MODO TURBO",sAll:"BATA EM TODOS OS CARROS!",sPerfect:"DESVIO PERFEITO!",sNice:"BOM DESVIO!",sRam:"BATERAM EM VOCÊ!",sMove:"SAI DAÍ!",sOut:"SAIA DA LUZ!",sLost:"PERDERAM VOCÊ!",sJump:"SALTO PERFEITO!",sCrashed:"BATEU!",sWrecked:"DESTRUÍDO!",sCrushed:"ESMAGADO!",sBlasted:"BUM!",sBusted:"PEGO!",sWin:"BELA FUGA!"},fr:{play:"Jouer",garage:"Garage",passport:"Passeport",settings:"Options",endless:"Sans fin",help:"Comment jouer",back:"Retour",lvl:"Niv.{n}",level:"Niveau {n}",m:"m",or:"OU",space:"Espace",lead:"Changez de voie pour esquiver",tip1:"Atteignez l’arrivée pour vous échapper !",tip2:"Un choc, et la police se rapproche !",tip3:"Frôlez les autos : le Turbo monte.",tip3b:"Mode Turbo ? Foncez dedans !",tip4:"Visez les 3 étoiles !",gotIt:"Compris !",tap:"Touchez pour changer de voie !",lesson:"Changez de voie !",sound:"Son",music:"Musique",language:"Langue",on:"Oui",off:"Non",reset:"Tout effacer",sure:"Perdre tous les niveaux, voitures et pièces ?",cancel:"Annuler",resetYes:"Effacer",credit:"Conçu et développé par",pause:"Pause",paused:"Pause",resume:"Reprendre",menu:"Menu principal",prev:"Précédent",next:"Suivant",locked:"Verrouillé",distance:"Distance",fever:"Turbo",driving:"Au volant",owned:"À vous",drive:"Conduire",buy:"Acheter",unlocked:"{n} % débloqué",newCar:"Nouvelle voiture",sale:"Nouvelle voiture !",aimTitle:"Fuyez !",aimEscape:"Fuir",escaped:"Échappé",noHits:"Aucun choc",coins:"pièces",close:"frôlées",smash:"percutées",wantSmash:"{n} percutées en Turbo",free:"Sans fin !",best:"Record : {n} m",all:"Les 15 pays trouvés !",done:"Niv.{n} terminé !",more:{one:"Encore {n} niveau avant : {to}",other:"Encore {n} niveaux avant : {to}"},finished:"{to} : terminé !",continue:"Suivant",newPlace:"Nouvelle|destination !",tourNew:"Le Tour du monde {n}|commence !",tour:"Tour du monde {n}",welcome:"Bonjour, {to} !",welcomeBack:"Rebonjour, {to} !",hit:"C’est parti !",travel:"Prochain arrêt : {to}",busted:"Attrapé !",again:"Réessayer",newBest:"Nouveau record !",soClose:"Si près du but !",sBest:"NOUVEAU RECORD !",sShook:"SEMÉS !",sBehind:"DERRIÈRE VOUS !",sLight:"ÉVITEZ LA LUMIÈRE !",sAir:"EN HAUT !",sTruck:"CAMION DE POLICE !",sBlock:"BARRAGE !",sSprint:"SPRINT FINAL !",sClose:"DE JUSTESSE !",sHit:"TROP PRÈS !",sFever:"MODE TURBO",sAll:"PERCUTEZ TOUT !",sPerfect:"ESQUIVE PARFAITE !",sNice:"BELLE ESQUIVE !",sRam:"PERCUTÉ !",sMove:"BOUGEZ !",sOut:"SORTEZ DE LÀ !",sLost:"ILS SONT PERDUS !",sJump:"SAUT PARFAIT !",sCrashed:"ACCIDENT !",sWrecked:"DÉTRUIT !",sCrushed:"ÉCRASÉ !",sBlasted:"BOUM !",sBusted:"ATTRAPÉ !",sWin:"BELLE ÉVASION !"},de:{play:"Spielen",garage:"Garage",passport:"Reisepass",settings:"Optionen",endless:"Endlos",help:"So geht’s",back:"Zurück",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"ODER",space:"Leertaste",lead:"Spur wechseln zum Ausweichen",tip1:"Schaff es ins Ziel und entkomme!",tip2:"Bei Unfällen holt die Polizei auf!",tip3:"Knapp vorbei füllt den Turbo.",tip3b:"Turbo an? Ramm Autos weg!",tip4:"Hol dir alle 3 Sterne!",gotIt:"Alles klar!",tap:"Tippe zum Spurwechsel!",lesson:"Spur wechseln!",sound:"Ton",music:"Musik",language:"Sprache",on:"An",off:"Aus",reset:"Zurücksetzen",sure:"Alle Level, Autos und Münzen verlieren?",cancel:"Abbrechen",resetYes:"Löschen",credit:"Design & Entwicklung:",pause:"Pause",paused:"Pause",resume:"Weiter",menu:"Hauptmenü",prev:"Zurück",next:"Weiter",locked:"Gesperrt",distance:"Strecke",fever:"Turbo",driving:"Fährst du",owned:"Gehört dir",drive:"Fahren",buy:"Kaufen",unlocked:"{n} % enthüllt",newCar:"Neues Auto",sale:"Neues Auto!",aimTitle:"Entkomme!",aimEscape:"Entkommen",escaped:"Entkommen",noHits:"Kein Unfall",coins:"Münzen",close:"knapp vorbei",smash:"gerammt",wantSmash:"{n} im Turbo rammen",free:"Endlos!",best:"Rekord: {n} m",all:"Alle 15 Länder entdeckt!",done:"Lvl.{n} geschafft!",more:{one:"Noch {n} Level bis {to}",other:"Noch {n} Level bis {to}"},finished:"{to} geschafft!",continue:"Weiter",newPlace:"Neues Ziel|freigeschaltet!",tourNew:"Welttour {n}|beginnt!",tour:"Welttour {n}",welcome:"Hallo, {to}!",welcomeBack:"Wieder da: {to}!",hit:"Los geht’s!",travel:"Nächster Halt: {to}",busted:"Erwischt!",again:"Nochmal",newBest:"Neuer Rekord!",soClose:"So knapp!",sBest:"NEUER REKORD!",sShook:"ABGEHÄNGT!",sBehind:"HINTER DIR!",sLight:"WEICH DEM LICHT AUS!",sAir:"SCHAU HOCH!",sTruck:"POLIZEI-LKW!",sBlock:"STRASSENSPERRE!",sSprint:"ENDSPURT!",sClose:"DAS WAR KNAPP!",sHit:"ZU NAH!",sFever:"TURBO-MODUS",sAll:"RAMM ALLE AUTOS!",sPerfect:"PERFEKT!",sNice:"GUT AUSGEWICHEN!",sRam:"GERAMMT!",sMove:"WEG DA!",sOut:"RAUS DA!",sLost:"ABGESCHÜTTELT!",sJump:"PERFEKTER SPRUNG!",sCrashed:"CRASH!",sWrecked:"SCHROTT!",sCrushed:"ZERQUETSCHT!",sBlasted:"BUMM!",sBusted:"ERWISCHT!",sWin:"ENTKOMMEN!"},it:{play:"Gioca",garage:"Garage",passport:"Passaporto",settings:"Opzioni",endless:"Infinita",help:"Come si gioca",back:"Indietro",lvl:"Liv.{n}",level:"Livello {n}",m:"m",or:"O",space:"Spazio",lead:"Cambia corsia per schivare",tip1:"Arriva al traguardo per scappare!",tip2:"Se sbatti, la polizia si avvicina!",tip3:"Sfiora le auto e riempi il Turbo.",tip3b:"Turbo attivo? Travolgi le auto!",tip4:"Conquista tutte e 3 le stelle!",gotIt:"Ho capito!",tap:"Tocca per cambiare corsia!",lesson:"Cambia corsia!",sound:"Suoni",music:"Musica",language:"Lingua",on:"Sì",off:"No",reset:"Azzera progressi",sure:"Perdere tutti i livelli, le auto e le monete?",cancel:"Annulla",resetYes:"Azzera",credit:"Ideato e sviluppato da",pause:"Pausa",paused:"Pausa",resume:"Riprendi",menu:"Menu principale",prev:"Precedente",next:"Successiva",locked:"Bloccata",distance:"Distanza",fever:"Turbo",driving:"In uso",owned:"Tua",drive:"Guida",buy:"Compra",unlocked:"{n}% sbloccata",newCar:"Nuova auto",sale:"Nuova auto!",aimTitle:"Scappa!",aimEscape:"Scappa",escaped:"In salvo",noHits:"Zero urti",coins:"monete",close:"sfiorate",smash:"travolte",wantSmash:"Travolgine {n} in Turbo",free:"Infinita!",best:"Record: {n} m",all:"Tutti i 15 Paesi trovati!",done:"Liv.{n} completato!",more:{one:"Ancora {n} livello: {to}",other:"Ancora {n} livelli: {to}"},finished:"{to}: completato!",continue:"Avanti",newPlace:"Nuova meta|sbloccata!",tourNew:"Inizia il|Giro del mondo {n}!",tour:"Giro del mondo {n}",welcome:"Ciao, {to}!",welcomeBack:"Ciao di nuovo, {to}!",hit:"Andiamo!",travel:"Prossima tappa: {to}",busted:"Beccato!",again:"Riprova",newBest:"Nuovo record!",soClose:"Per un pelo!",sBest:"NUOVO RECORD!",sShook:"SEMINATI!",sBehind:"DIETRO DI TE!",sLight:"EVITA LA LUCE!",sAir:"GUARDA SU!",sTruck:"CAMION POLIZIA!",sBlock:"POSTO DI BLOCCO!",sSprint:"SPRINT FINALE!",sClose:"PER UN PELO!",sHit:"TROPPO VICINO!",sFever:"MODALITÀ TURBO",sAll:"TRAVOLGI TUTTE LE AUTO!",sPerfect:"SCHIVATA PERFETTA!",sNice:"BELLA SCHIVATA!",sRam:"SPERONATO!",sMove:"SPOSTATI!",sOut:"VIA DI LÌ!",sLost:"TI HANNO PERSO!",sJump:"SALTO PERFETTO!",sCrashed:"SCHIANTO!",sWrecked:"DISTRUTTO!",sCrushed:"SCHIACCIATO!",sBlasted:"BUM!",sBusted:"BECCATO!",sWin:"BELLA FUGA!"},nl:{play:"Spelen",garage:"Garage",passport:"Paspoort",settings:"Opties",endless:"Eindeloos",help:"Zo speel je",back:"Terug",lvl:"Lvl.{n}",level:"Level {n}",m:"m",or:"OF",space:"Spatie",lead:"Wissel van baan om te ontwijken",tip1:"Haal de finish en ontsnap!",tip2:"Bots je, dan komt de politie dichterbij!",tip3:"Rakelings langs vult de Turbo.",tip3b:"Turbo aan? Ram auto’s weg!",tip4:"Ga voor alle 3 de sterren!",gotIt:"Snap ik!",tap:"Tik om van baan te wisselen!",lesson:"Wissel van baan!",sound:"Geluid",music:"Muziek",language:"Taal",on:"Aan",off:"Uit",reset:"Opnieuw beginnen",sure:"Alle levels, auto’s en munten kwijt?",cancel:"Annuleer",resetYes:"Wissen",credit:"Ontworpen en gemaakt door",pause:"Pauze",paused:"Pauze",resume:"Verder",menu:"Hoofdmenu",prev:"Vorige",next:"Volgende",locked:"Op slot",distance:"Afstand",fever:"Turbo",driving:"In gebruik",owned:"Van jou",drive:"Rijden",buy:"Koop",unlocked:"{n}% ontgrendeld",newCar:"Nieuwe auto",sale:"Nieuwe auto!",aimTitle:"Ontsnap!",aimEscape:"Ontsnap",escaped:"Ontsnapt",noHits:"Geen botsing",coins:"munten",close:"keer rakelings",smash:"geramd",wantSmash:"Ram er {n} in Turbo",free:"Eindeloos!",best:"Record: {n} m",all:"Alle 15 landen gevonden!",done:"Lvl.{n} gehaald!",more:{one:"Nog {n} level tot {to}",other:"Nog {n} levels tot {to}"},finished:"{to} gehaald!",continue:"Verder",newPlace:"Nieuwe|bestemming!",tourNew:"Wereldreis {n}|begint!",tour:"Wereldreis {n}",welcome:"Hallo, {to}!",welcomeBack:"Weer terug: {to}!",hit:"Rijden maar!",travel:"Volgende stop: {to}",busted:"Gepakt!",again:"Opnieuw",newBest:"Nieuw record!",soClose:"Bijna!",sBest:"NIEUW RECORD!",sShook:"AFGESCHUD!",sBehind:"ACHTER JE!",sLight:"ONTWIJK HET LICHT!",sAir:"KIJK OMHOOG!",sTruck:"POLITIETRUCK!",sBlock:"WEGVERSPERRING!",sSprint:"EINDSPRINT!",sClose:"DAT SCHEELDE WEINIG!",sHit:"TE DICHTBIJ!",sFever:"TURBOMODUS",sAll:"RAM ALLE AUTO’S!",sPerfect:"PERFECT ONTWEKEN!",sNice:"GOED ONTWEKEN!",sRam:"GERAMD!",sMove:"WEG DAAR!",sOut:"UIT HET LICHT!",sLost:"ZE ZIJN JE KWIJT!",sJump:"PERFECTE SPRONG!",sCrashed:"GECRASHT!",sWrecked:"TOTAL LOSS!",sCrushed:"VERPLETTERD!",sBlasted:"BOEM!",sBusted:"GEPAKT!",sWin:"MOOI ONTSNAPT!"},pl:{play:"Graj",garage:"Garaż",passport:"Paszport",settings:"Opcje",endless:"Bez końca",help:"Jak grać",back:"Wróć",lvl:"Poz.{n}",level:"Poziom {n}",m:"m",or:"LUB",space:"Spacja",lead:"Zmieniaj pas, by omijać auta",tip1:"Dojedź do mety, by uciec!",tip2:"Po stłuczce policja jest bliżej!",tip3:"Mijaj o włos i ładuj Turbo.",tip3b:"Tryb Turbo? Taranuj auta!",tip4:"Zdobądź wszystkie 3 gwiazdki!",gotIt:"Jasne!",tap:"Dotknij, by zmienić pas!",lesson:"Zmień pas!",sound:"Dźwięk",music:"Muzyka",language:"Język",on:"Tak",off:"Nie",reset:"Usuń postępy",sure:"Stracić wszystkie poziomy, auta i monety?",cancel:"Anuluj",resetYes:"Usuń",credit:"Projekt i wykonanie:",pause:"Pauza",paused:"Pauza",resume:"Wznów",menu:"Menu główne",prev:"Poprzedni",next:"Następny",locked:"Zablokowane",distance:"Dystans",fever:"Turbo",driving:"Wybrane",owned:"Twoje",drive:"Jedź",buy:"Kup",unlocked:"Odkryto {n}%",newCar:"Nowe auto",sale:"Nowe auto!",aimTitle:"Uciekaj!",aimEscape:"Ucieknij",escaped:"Ucieczka",noHits:"Bez stłuczek",coins:"monet",close:"o włos",smash:"w Turbo",wantSmash:"Staranuj w Turbo: {n}",free:"Bez końca!",best:"Rekord: {n} m",all:"Odkryto 15 krajów!",done:"Poz.{n} ukończony!",more:{one:"{to}: jeszcze {n} poziom",few:"{to}: jeszcze {n} poziomy",many:"{to}: jeszcze {n} poziomów",other:"{to}: jeszcze {n} poziomu"},finished:"{to}: ukończono!",continue:"Dalej",newPlace:"Nowy cel|podróży!",tourNew:"Rusza|Światowa Trasa {n}!",tour:"Światowa Trasa {n}",welcome:"Cześć, {to}!",welcomeBack:"Witaj znów, {to}!",hit:"Ruszamy!",travel:"Następny przystanek: {to}",busted:"Mają cię!",again:"Jeszcze raz",newBest:"Nowy rekord!",soClose:"Tak blisko!",sBest:"NOWY REKORD!",sShook:"ZGUBIENI!",sBehind:"ZA TOBĄ!",sLight:"UNIKAJ ŚWIATŁA!",sAir:"SPÓJRZ W GÓRĘ!",sTruck:"WÓZ POLICYJNY!",sBlock:"BLOKADA!",sSprint:"OSTATNIA PROSTA!",sClose:"O WŁOS!",sHit:"ZA BLISKO!",sFever:"TRYB TURBO",sAll:"TARANUJ WSZYSTKIE AUTA!",sPerfect:"PERFEKCYJNY UNIK!",sNice:"NIEZŁY UNIK!",sRam:"STARANOWANY!",sMove:"RUSZ SIĘ!",sOut:"UCIEKAJ!",sLost:"ZGUBILI CIĘ!",sJump:"IDEALNY SKOK!",sCrashed:"KRAKSA!",sWrecked:"ROZBITY!",sCrushed:"ZGNIECIONY!",sBlasted:"BUM!",sBusted:"MAJĄ CIĘ!",sWin:"ŚWIETNA UCIECZKA!"},tr:{play:"Oyna",garage:"Garaj",passport:"Pasaport",settings:"Ayarlar",endless:"Sonsuz",help:"Nasıl oynanır",back:"Geri",lvl:"Sv.{n}",level:"Seviye {n}",m:"m",or:"VEYA",space:"Boşluk",lead:"Kaçmak için şerit değiştir",tip1:"Kurtulmak için bitişe ulaş!",tip2:"Çarparsan polis yaklaşır!",tip3:"Kıl payı geçişler Turbo’yu doldurur.",tip3b:"Turbo Modu? Arabalara çarp!",tip4:"3 yıldızın hepsini topla!",gotIt:"Anladım!",tap:"Şerit değiştirmek için dokun!",lesson:"Şerit değiştir!",sound:"Ses",music:"Müzik",language:"Dil",on:"Açık",off:"Kapalı",reset:"İlerlemeyi sil",sure:"Tüm seviyeler, arabalar ve paralar silinsin mi?",cancel:"Vazgeç",resetYes:"Sil",credit:"Tasarım ve geliştirme:",pause:"Duraklat",paused:"Duraklatıldı",resume:"Devam et",menu:"Ana menü",prev:"Önceki",next:"Sonraki",locked:"Kilitli",distance:"Mesafe",fever:"Turbo",driving:"Kullanımda",owned:"Senin",drive:"Sür",buy:"Satın al",unlocked:"%{n} açıldı",newCar:"Yeni araba",sale:"Yeni araba!",aimTitle:"Kaç!",aimEscape:"Kaç",escaped:"Kurtuldun",noHits:"Çarpma yok",coins:"para",close:"kıl payı",smash:"Turbo’da",wantSmash:"Turbo’da {n} arabaya çarp",free:"Sonsuz!",best:"Rekor: {n} m",all:"15 ülkenin hepsi tamam!",done:"Sv.{n} tamam!",more:{one:"{to} için {n} seviye daha",other:"{to} için {n} seviye daha"},finished:"{to} tamam!",continue:"Devam",newPlace:"Yeni durak|açıldı!",tourNew:"Dünya Turu {n}|başlıyor!",tour:"Dünya Turu {n}",welcome:"Merhaba {to}!",welcomeBack:"Yeniden merhaba {to}!",hit:"Hadi gidelim!",travel:"Sıradaki durak: {to}",busted:"Yakalandın!",again:"Tekrar dene",newBest:"Yeni rekor!",soClose:"Çok yakındı!",sBest:"YENİ REKOR!",sShook:"ATLATTIN!",sBehind:"ARKANDA!",sLight:"IŞIKTAN KAÇ!",sAir:"YUKARI BAK!",sTruck:"POLİS KAMYONU!",sBlock:"BARİKAT!",sSprint:"SON DÜZLÜK!",sClose:"KIL PAYI!",sHit:"ÇOK YAKIN!",sFever:"TURBO MODU",sAll:"TÜM ARABALARA ÇARP!",sPerfect:"MÜKEMMEL KAÇIŞ!",sNice:"İYİ KAÇTIN!",sRam:"SANA ÇARPTILAR!",sMove:"ÇEKİL!",sOut:"ÇIK ORADAN!",sLost:"İZİNİ KAYBETTİLER!",sJump:"MÜKEMMEL ATLAYIŞ!",sCrashed:"KAZA!",sWrecked:"HURDA OLDUN!",sCrushed:"EZİLDİN!",sBlasted:"BUM!",sBusted:"YAKALANDIN!",sWin:"HARİKA KAÇIŞ!"},ru:{play:"Играть",garage:"Гараж",passport:"Паспорт",settings:"Настройки",endless:"Без конца",help:"Как играть",back:"Назад",lvl:"Ур.{n}",level:"Уровень {n}",m:"м",or:"ИЛИ",space:"Пробел",lead:"Меняй полосу и уклоняйся",tip1:"Доберись до финиша и сбеги!",tip2:"Авария — и полиция ближе!",tip3:"Впритык — копишь Турбо.",tip3b:"Режим Турбо? Тарань машины!",tip4:"Собери все 3 звезды!",gotIt:"Понятно!",tap:"Коснись, чтобы сменить полосу!",lesson:"Смени полосу!",sound:"Звук",music:"Музыка",language:"Язык",on:"Да",off:"Нет",reset:"Сбросить игру",sure:"Потерять все уровни, машины и монеты?",cancel:"Отмена",resetYes:"Сбросить",credit:"Дизайн и разработка:",pause:"Пауза",paused:"Пауза",resume:"Дальше",menu:"Главное меню",prev:"Назад",next:"Вперёд",locked:"Закрыто",distance:"Расстояние",fever:"Турбо",driving:"Выбрана",owned:"Твоя",drive:"Выбрать",buy:"Купить",unlocked:"Открыто {n}%",newCar:"Новая машина",sale:"Новая машина!",aimTitle:"Сбеги!",aimEscape:"Сбежать",escaped:"Побег",noHits:"Без аварий",coins:"монет",close:"впритык",smash:"в Турбо",wantSmash:"Протарань в Турбо: {n}",free:"Без конца!",best:"Рекорд: {n} м",all:"Все 15 стран открыты!",done:"Ур.{n} пройден!",more:{one:"{to}: ещё {n} уровень",few:"{to}: ещё {n} уровня",many:"{to}: ещё {n} уровней",other:"{to}: ещё {n} уровня"},finished:"{to}: пройдено!",continue:"Дальше",newPlace:"Открыто|новое место!",tourNew:"Начинается|мировой тур {n}!",tour:"Мировой тур {n}",welcome:"Привет, {to}!",welcomeBack:"Снова привет, {to}!",hit:"Поехали!",travel:"Следующая остановка: {to}",busted:"Попался!",again:"Ещё раз",newBest:"Новый рекорд!",soClose:"Почти!",sBest:"НОВЫЙ РЕКОРД!",sShook:"ОТОРВАЛСЯ!",sBehind:"СЗАДИ!",sLight:"УЙДИ ОТ СВЕТА!",sAir:"СМОТРИ ВВЕРХ!",sTruck:"ГРУЗОВИК ПОЛИЦИИ!",sBlock:"ЗАСЛОН!",sSprint:"ФИНИШНЫЙ РЫВОК!",sClose:"ВПРИТЫК!",sHit:"СЛИШКОМ БЛИЗКО!",sFever:"РЕЖИМ ТУРБО",sAll:"ТАРАНЬ ВСЕ МАШИНЫ!",sPerfect:"ИДЕАЛЬНЫЙ МАНЁВР!",sNice:"ОТЛИЧНЫЙ МАНЁВР!",sRam:"ТАРАН!",sMove:"УХОДИ!",sOut:"УЙДИ ИЗ СВЕТА!",sLost:"ТЕБЯ ПОТЕРЯЛИ!",sJump:"ИДЕАЛЬНЫЙ ПРЫЖОК!",sCrashed:"АВАРИЯ!",sWrecked:"ВДРЕБЕЗГИ!",sCrushed:"РАЗДАВЛЕН!",sBlasted:"БАБАХ!",sBusted:"ПОПАЛСЯ!",sWin:"КЛАССНЫЙ ПОБЕГ!"},id:{play:"Main",garage:"Garasi",passport:"Paspor",settings:"Setelan",endless:"Nonstop",help:"Cara bermain",back:"Kembali",lvl:"Lv.{n}",level:"Level {n}",m:"m",or:"ATAU",space:"Spasi",lead:"Pindah jalur untuk menghindar",tip1:"Capai garis finis untuk kabur!",tip2:"Kalau menabrak, polisi makin dekat!",tip3:"Nyaris kena mengisi Turbo.",tip3b:"Mode Turbo? Tabrak mobil!",tip4:"Raih semua 3 bintang!",gotIt:"Mengerti!",tap:"Ketuk untuk pindah jalur!",lesson:"Pindah jalur!",sound:"Suara",music:"Musik",language:"Bahasa",on:"Ya",off:"Tidak",reset:"Hapus progres",sure:"Hapus semua level, mobil, dan koin?",cancel:"Batal",resetYes:"Hapus",credit:"Dirancang & dibuat oleh",pause:"Jeda",paused:"Jeda",resume:"Lanjut",menu:"Menu utama",prev:"Sebelumnya",next:"Berikutnya",locked:"Terkunci",distance:"Jarak",fever:"Turbo",driving:"Dipakai",owned:"Milikmu",drive:"Pakai",buy:"Beli",unlocked:"{n}% terbuka",newCar:"Mobil baru",sale:"Mobil baru!",aimTitle:"Kabur!",aimEscape:"Kabur",escaped:"Lolos",noHits:"Tanpa tabrakan",coins:"koin",close:"nyaris kena",smash:"saat Turbo",wantSmash:"Tabrak {n} saat Turbo",free:"Nonstop!",best:"Rekor: {n} m",all:"Semua 15 negara ditemukan!",done:"Lv.{n} selesai!",more:{one:"{n} level lagi ke {to}",other:"{n} level lagi ke {to}"},finished:"{to} selesai!",continue:"Lanjut",newPlace:"Tujuan baru|terbuka!",tourNew:"Tur Dunia {n}|dimulai!",tour:"Tur Dunia {n}",welcome:"Halo, {to}!",welcomeBack:"Halo lagi, {to}!",hit:"Ayo berangkat!",travel:"Menuju {to}",busted:"Tertangkap!",again:"Coba lagi",newBest:"Rekor baru!",soClose:"Nyaris!",sBest:"REKOR BARU!",sShook:"MEREKA TERTINGGAL!",sBehind:"DI BELAKANGMU!",sLight:"HINDARI SOROTAN!",sAir:"LIHAT KE ATAS!",sTruck:"TRUK POLISI!",sBlock:"BLOKADE!",sSprint:"SPRINT AKHIR!",sClose:"NYARIS!",sHit:"TERLALU DEKAT!",sFever:"MODE TURBO",sAll:"TABRAK SEMUA MOBIL!",sPerfect:"HINDARAN SEMPURNA!",sNice:"HINDARAN BAGUS!",sRam:"DITABRAK!",sMove:"MINGGIR!",sOut:"KELUAR DARI SITU!",sLost:"KAMU LOLOS!",sJump:"LOMPATAN SEMPURNA!",sCrashed:"TABRAKAN!",sWrecked:"HANCUR!",sCrushed:"TERTIMPA!",sBlasted:"DUAR!",sBusted:"TERTANGKAP!",sWin:"KABUR YANG HEBAT!"},vi:{play:"Chơi",garage:"Ga-ra",passport:"Hộ chiếu",settings:"Cài đặt",endless:"Vô tận",help:"Cách chơi",back:"Quay lại",lvl:"Cấp {n}",level:"Cấp {n}",m:"m",or:"HOẶC",space:"Phím cách",lead:"Đổi làn để né xe",tip1:"Về đích để trốn thoát!",tip2:"Va chạm là cảnh sát tới gần hơn!",tip3:"Lướt sát xe để đầy Turbo.",tip3b:"Có Turbo? Húc bay xe!",tip4:"Giành đủ 3 sao!",gotIt:"Đã hiểu!",tap:"Chạm để đổi làn!",lesson:"Đổi làn!",sound:"Âm thanh",music:"Nhạc",language:"Ngôn ngữ",on:"Bật",off:"Tắt",reset:"Xóa tiến trình",sure:"Mất hết cấp độ, xe và xu?",cancel:"Hủy",resetYes:"Xóa",credit:"Thiết kế & phát triển:",pause:"Tạm dừng",paused:"Tạm dừng",resume:"Tiếp tục",menu:"Menu chính",prev:"Trước",next:"Sau",locked:"Đã khóa",distance:"Quãng đường",fever:"Turbo",driving:"Đang lái",owned:"Đã có",drive:"Lái",buy:"Mua",unlocked:"Đã mở {n}%",newCar:"Xe mới",sale:"Xe mới!",aimTitle:"Chạy thoát!",aimEscape:"Thoát",escaped:"Đã thoát",noHits:"Không va chạm",coins:"xu",close:"lần lướt sát",smash:"xe bị húc",wantSmash:"Húc {n} xe khi Turbo",free:"Vô tận!",best:"Kỷ lục: {n} m",all:"Đã khám phá 15 nước!",done:"Hoàn thành cấp {n}!",more:{one:"Còn {n} cấp nữa đến {to}",other:"Còn {n} cấp nữa đến {to}"},finished:"Hoàn thành {to}!",continue:"Tiếp",newPlace:"Mở|điểm đến mới!",tourNew:"Bắt đầu|Vòng quanh thế giới {n}!",tour:"Vòng quanh thế giới {n}",welcome:"Xin chào, {to}!",welcomeBack:"Chào lại nhé, {to}!",hit:"Lên đường!",travel:"Đang đến {to}",busted:"Bị bắt!",again:"Thử lại",newBest:"Kỷ lục mới!",soClose:"Suýt được!",sBest:"KỶ LỤC MỚI!",sShook:"CẮT ĐUÔI!",sBehind:"PHÍA SAU!",sLight:"NÉ ĐÈN PHA!",sAir:"NHÌN LÊN!",sTruck:"XE TẢI CẢNH SÁT!",sBlock:"RÀO CHẮN!",sSprint:"NƯỚC RÚT!",sClose:"SUÝT THÌ VA!",sHit:"GẦN QUÁ!",sFever:"CHẾ ĐỘ TURBO",sAll:"HÚC BAY MỌI XE!",sPerfect:"NÉ HOÀN HẢO!",sNice:"NÉ ĐẸP LẮM!",sRam:"BỊ HÚC!",sMove:"TRÁNH RA!",sOut:"RA KHỎI ĐÓ!",sLost:"MẤT DẤU RỒI!",sJump:"CÚ NHẢY HOÀN HẢO!",sCrashed:"TAI NẠN!",sWrecked:"NÁT XE!",sCrushed:"BỊ ĐÈ BẸP!",sBlasted:"BÙM!",sBusted:"BỊ BẮT!",sWin:"THOÁT ĐẸP LẮM!"},zh:{play:"开始",garage:"车库",passport:"护照",settings:"设置",endless:"无尽模式",help:"玩法说明",back:"返回",lvl:"第{n}关",level:"第{n}关",m:"m",or:"或",space:"空格",lead:"切换车道，躲开车辆",tip1:"冲到终点就能逃脱!",tip2:"撞车会让警察逼近!",tip3:"擦身而过可积攒狂飙。",tip3b:"狂飙模式? 尽情撞车!",tip4:"拿下全部3颗星!",gotIt:"知道了!",tap:"点击切换车道!",lesson:"切换车道!",sound:"音效",music:"音乐",language:"语言",on:"开",off:"关",reset:"重置进度",sure:"清除所有关卡、车辆和金币?",cancel:"取消",resetYes:"重置",credit:"设计与开发",pause:"暂停",paused:"已暂停",resume:"继续",menu:"主菜单",prev:"上一个",next:"下一个",locked:"未解锁",distance:"距离",fever:"狂飙",driving:"使用中",owned:"已拥有",drive:"驾驶",buy:"购买",unlocked:"已解锁{n}%",newCar:"新车",sale:"新车!",aimTitle:"快逃!",aimEscape:"逃脱",escaped:"已逃脱",noHits:"零碰撞",coins:"金币",close:"擦身而过",smash:"撞飞",wantSmash:"狂飙撞飞{n}个",free:"无尽模式!",best:"最佳 {n} m",all:"已到访全部15个国家!",done:"第{n}关完成!",more:"再过{n}关解锁{to}",moreAgain:"再过{n}关到达{to}",finished:"{to}全部通关!",continue:"继续",newPlace:"新目的地|已解锁!",tourNew:"第{n}轮环球之旅|开始!",tour:"环球之旅 {n}",welcome:"欢迎来到{to}!",welcomeBack:"欢迎回到{to}!",hit:"出发!",travel:"前往{to}",busted:"被抓了!",again:"再试一次",newBest:"新纪录!",soClose:"就差一点!",sBest:"新纪录!",sShook:"甩掉他们!",sBehind:"小心后面!",sLight:"躲开探照灯!",sAir:"小心头顶!",sTruck:"警用卡车!",sBlock:"前方路障!",sSprint:"最后冲刺!",sClose:"好险!",sHit:"太近了!",sFever:"狂飙模式",sAll:"撞飞所有车!",sPerfect:"完美闪避!",sNice:"漂亮闪避!",sRam:"被撞了!",sMove:"快躲开!",sOut:"快离开!",sLost:"甩掉了!",sJump:"完美飞跃!",sCrashed:"撞车了!",sWrecked:"车毁了!",sCrushed:"被压扁了!",sBlasted:"被炸飞了!",sBusted:"被抓了!",sWin:"漂亮逃脱!"},ja:{play:"プレイ",garage:"ガレージ",passport:"パスポート",settings:"設定",endless:"エンドレス",help:"遊び方",back:"戻る",lvl:"Lv.{n}",level:"レベル{n}",m:"m",or:"または",space:"スペース",lead:"車線を変えてよけよう",tip1:"ゴールまで逃げろ!",tip2:"ぶつかると警察が近づく!",tip3:"ギリギリでフィーバーがたまる。",tip3b:"フィーバー中は体当たり!",tip4:"星を3つ集めよう!",gotIt:"OK!",tap:"タップで車線変更!",lesson:"車線変更!",sound:"効果音",music:"音楽",language:"言語",on:"オン",off:"オフ",reset:"データをリセット",sure:"レベル、車、コインがすべて消えます。よろしいですか?",cancel:"キャンセル",resetYes:"リセット",credit:"企画・開発",pause:"一時停止",paused:"一時停止中",resume:"再開",menu:"メインメニュー",prev:"前へ",next:"次へ",locked:"ロック中",distance:"距離",fever:"フィーバー",driving:"使用中",owned:"購入済み",drive:"乗る",buy:"購入",unlocked:"{n}%解放",newCar:"新しい車",sale:"新車!",aimTitle:"逃げろ!",aimEscape:"逃げきる",escaped:"脱出成功",noHits:"ノーヒット",coins:"コイン",close:"ギリギリ",smash:"撃破",wantSmash:"フィーバーで{n}台撃破",free:"エンドレス!",best:"ベスト {n} m",all:"全15か国を制覇!",done:"Lv.{n}クリア!",more:"あと{n}レベルで{to}解放",moreAgain:"あと{n}レベルで{to}",finished:"{to}クリア!",continue:"次へ",newPlace:"新しい目的地を|解放!",tourNew:"ワールドツアー{n}|開始!",tour:"ワールドツアー{n}",welcome:"{to}へようこそ!",welcomeBack:"おかえり、{to}!",hit:"出発!",travel:"{to}へ移動中",busted:"逮捕!",again:"もう一度",newBest:"新記録!",soClose:"あと少し!",sBest:"新記録!",sShook:"振りきれ!",sBehind:"うしろだ!",sLight:"ライトをよけろ!",sAir:"上に注意!",sTruck:"警察トラック!",sBlock:"検問だ!",sSprint:"ラストスパート!",sClose:"ギリギリ!",sHit:"近すぎ!",sFever:"フィーバータイム",sAll:"車をすべて撃破!",sPerfect:"完ぺきな回避!",sNice:"ナイス回避!",sRam:"追突された!",sMove:"よけろ!",sOut:"抜け出せ!",sLost:"まいた!",sJump:"最高のジャンプ!",sCrashed:"クラッシュ!",sWrecked:"大破!",sCrushed:"ぺしゃんこ!",sBlasted:"吹っ飛んだ!",sBusted:"逮捕!",sWin:"脱出成功!"},ko:{play:"플레이",garage:"차고",passport:"여권",settings:"설정",endless:"무한 모드",help:"게임 방법",back:"뒤로",lvl:"Lv.{n}",level:"레벨 {n}",m:"m",or:"또는",space:"스페이스",lead:"차선을 바꿔 피하세요",tip1:"결승선까지 도망치세요!",tip2:"부딪히면 경찰이 가까워져요!",tip3:"아슬아슬하면 피버가 차요.",tip3b:"피버 모드? 차를 들이받아요!",tip4:"별 3개를 모두 모으세요!",gotIt:"알겠어요!",tap:"탭해서 차선 변경!",lesson:"차선 변경!",sound:"효과음",music:"음악",language:"언어",on:"켬",off:"끔",reset:"진행 상황 초기화",sure:"모든 레벨, 자동차, 코인을 삭제할까요?",cancel:"취소",resetYes:"초기화",credit:"기획 및 개발",pause:"일시정지",paused:"일시정지",resume:"계속하기",menu:"메인 메뉴",prev:"이전",next:"다음",locked:"잠김",distance:"거리",fever:"피버",driving:"운전 중",owned:"보유 중",drive:"운전",buy:"구매",unlocked:"{n}% 해제",newCar:"새 자동차",sale:"새 자동차!",aimTitle:"도망쳐!",aimEscape:"탈출",escaped:"탈출 성공",noHits:"무사고",coins:"코인",close:"아슬아슬",smash:"격파",wantSmash:"피버로 {n}대 격파",free:"무한 모드!",best:"최고 {n} m",all:"15개국 모두 발견!",done:"Lv.{n} 완료!",more:"{to} 해제까지 {n}레벨",moreAgain:"{to}까지 {n}레벨",finished:"{to} 완료!",continue:"계속",newPlace:"새로운 목적지|해제!",tourNew:"월드 투어 {n}|시작!",tour:"월드 투어 {n}",welcome:"{to} 도착!",welcomeBack:"다시 만난 {to}!",hit:"출발!",travel:"{to}행 이동 중",busted:"체포!",again:"다시 하기",newBest:"신기록!",soClose:"아까워요!",sBest:"신기록!",sShook:"따돌려!",sBehind:"뒤를 조심해!",sLight:"조명을 피해!",sAir:"머리 위 조심!",sTruck:"경찰 트럭!",sBlock:"바리케이드!",sSprint:"마지막 질주!",sClose:"아슬아슬!",sHit:"너무 가까워!",sFever:"피버 모드",sAll:"모든 차를 들이받아요!",sPerfect:"완벽한 회피!",sNice:"멋진 회피!",sRam:"들이받혔다!",sMove:"피해!",sOut:"빠져나가!",sLost:"따돌렸다!",sJump:"완벽한 점프!",sCrashed:"충돌!",sWrecked:"박살!",sCrushed:"납작해졌다!",sBlasted:"폭발!",sBusted:"체포!",sWin:"멋진 탈출!"}},Up={es:{tokyo:["Tokio","Japón"],miami:["Miami","EE. UU."],paris:["París","Francia"],alps:["Pueblo alpino","Suiza"],dubai:["Dubái","Emiratos"],rome:["Roma","Italia"],london:["Londres","Reino Unido"],sydney:["Sídney","Australia"],singapore:["Singapur","Singapur"],mumbai:["Bombay","India"],amsterdam:["Ámsterdam","Países Bajos"],santorini:["Santorini","Grecia"],vancouver:["Vancouver","Canadá"],rio:["Río de Janeiro","Brasil"],norway:["Pueblo del fiordo","Noruega"]},pt:{miami:["Miami","EUA"],tokyo:["Tóquio","Japão"],paris:["Paris","França"],alps:["Vila alpina","Suíça"],dubai:["Dubai","Emirados"],rome:["Roma","Itália"],london:["Londres","Reino Unido"],sydney:["Sydney","Austrália"],singapore:["Singapura","Singapura"],mumbai:["Mumbai","Índia"],amsterdam:["Amsterdã","Holanda"],santorini:["Santorini","Grécia"],vancouver:["Vancouver","Canadá"],rio:["Rio de Janeiro","Brasil"],norway:["Vila do fiorde","Noruega"]},fr:{miami:["Miami","États-Unis"],tokyo:["Tokyo","Japon"],paris:["Paris","France"],alps:["Village alpin","Suisse"],dubai:["Dubaï","Émirats"],rome:["Rome","Italie"],london:["Londres","Royaume-Uni"],sydney:["Sydney","Australie"],singapore:["Singapour","Singapour"],mumbai:["Mumbai","Inde"],amsterdam:["Amsterdam","Pays-Bas"],santorini:["Santorin","Grèce"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brésil"],norway:["Village du fjord","Norvège"]},de:{miami:["Miami","USA"],tokyo:["Tokio","Japan"],paris:["Paris","Frankreich"],alps:["Alpendorf","Schweiz"],dubai:["Dubai","VAE"],rome:["Rom","Italien"],london:["London","England"],sydney:["Sydney","Australien"],singapore:["Singapur","Singapur"],mumbai:["Mumbai","Indien"],amsterdam:["Amsterdam","Holland"],santorini:["Santorin","Griechenland"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brasilien"],norway:["Fjorddorf","Norwegen"]},it:{miami:["Miami","USA"],tokyo:["Tokyo","Giappone"],paris:["Parigi","Francia"],alps:["Borgo alpino","Svizzera"],dubai:["Dubai","Emirati"],rome:["Roma","Italia"],london:["Londra","Regno Unito"],sydney:["Sydney","Australia"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Paesi Bassi"],santorini:["Santorini","Grecia"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brasile"],norway:["Borgo sul fiordo","Norvegia"]},nl:{miami:["Miami","VS"],tokyo:["Tokio","Japan"],paris:["Parijs","Frankrijk"],alps:["Alpendorp","Zwitserland"],dubai:["Dubai","VAE"],rome:["Rome","Italië"],london:["Londen","Engeland"],sydney:["Sydney","Australië"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Nederland"],santorini:["Santorini","Griekenland"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brazilië"],norway:["Fjorddorp","Noorwegen"]},pl:{miami:["Miami","USA"],tokyo:["Tokio","Japonia"],paris:["Paryż","Francja"],alps:["Alpejska wieś","Szwajcaria"],dubai:["Dubaj","Emiraty"],rome:["Rzym","Włochy"],london:["Londyn","Anglia"],sydney:["Sydney","Australia"],singapore:["Singapur","Singapur"],mumbai:["Mumbaj","Indie"],amsterdam:["Amsterdam","Holandia"],santorini:["Santoryn","Grecja"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brazylia"],norway:["Wioska nad fiordem","Norwegia"]},tr:{miami:["Miami","ABD"],tokyo:["Tokyo","Japonya"],paris:["Paris","Fransa"],alps:["Alp Köyü","İsviçre"],dubai:["Dubai","BAE"],rome:["Roma","İtalya"],london:["Londra","İngiltere"],sydney:["Sidney","Avustralya"],singapore:["Singapur","Singapur"],mumbai:["Mumbai","Hindistan"],amsterdam:["Amsterdam","Hollanda"],santorini:["Santorini","Yunanistan"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brezilya"],norway:["Fiyort Köyü","Norveç"]},ru:{miami:["Майами","США"],tokyo:["Токио","Япония"],paris:["Париж","Франция"],alps:["Деревня в Альпах","Швейцария"],dubai:["Дубай","ОАЭ"],rome:["Рим","Италия"],london:["Лондон","Англия"],sydney:["Сидней","Австралия"],singapore:["Сингапур","Сингапур"],mumbai:["Мумбаи","Индия"],amsterdam:["Амстердам","Нидерланды"],santorini:["Санторини","Греция"],vancouver:["Ванкувер","Канада"],rio:["Рио-де-Жанейро","Бразилия"],norway:["Деревня у фьорда","Норвегия"]},id:{miami:["Miami","AS"],tokyo:["Tokyo","Jepang"],paris:["Paris","Prancis"],alps:["Desa Alpen","Swiss"],dubai:["Dubai","UEA"],rome:["Roma","Italia"],london:["London","Inggris"],sydney:["Sydney","Australia"],singapore:["Singapura","Singapura"],mumbai:["Mumbai","India"],amsterdam:["Amsterdam","Belanda"],santorini:["Santorini","Yunani"],vancouver:["Vancouver","Kanada"],rio:["Rio de Janeiro","Brasil"],norway:["Desa Fyord","Norwegia"]},vi:{miami:["Miami","Mỹ"],tokyo:["Tokyo","Nhật Bản"],paris:["Paris","Pháp"],alps:["Làng Alps","Thụy Sĩ"],dubai:["Dubai","UAE"],rome:["Rome","Ý"],london:["London","Anh"],sydney:["Sydney","Úc"],singapore:["Singapore","Singapore"],mumbai:["Mumbai","Ấn Độ"],amsterdam:["Amsterdam","Hà Lan"],santorini:["Santorini","Hy Lạp"],vancouver:["Vancouver","Canada"],rio:["Rio de Janeiro","Brazil"],norway:["Làng Vịnh hẹp","Na Uy"]},zh:{miami:["迈阿密","美国"],tokyo:["东京","日本"],paris:["巴黎","法国"],alps:["阿尔卑斯小镇","瑞士"],dubai:["迪拜","阿联酋"],rome:["罗马","意大利"],london:["伦敦","英国"],sydney:["悉尼","澳大利亚"],singapore:["新加坡","新加坡"],mumbai:["孟买","印度"],amsterdam:["阿姆斯特丹","荷兰"],santorini:["圣托里尼","希腊"],vancouver:["温哥华","加拿大"],rio:["里约热内卢","巴西"],norway:["峡湾小镇","挪威"]},ja:{miami:["マイアミ","アメリカ"],tokyo:["東京","日本"],paris:["パリ","フランス"],alps:["アルプスの村","スイス"],dubai:["ドバイ","UAE"],rome:["ローマ","イタリア"],london:["ロンドン","イギリス"],sydney:["シドニー","オーストラリア"],singapore:["シンガポール","シンガポール"],mumbai:["ムンバイ","インド"],amsterdam:["アムステルダム","オランダ"],santorini:["サントリーニ","ギリシャ"],vancouver:["バンクーバー","カナダ"],rio:["リオデジャネイロ","ブラジル"],norway:["フィヨルドの村","ノルウェー"]},ko:{miami:["마이애미","미국"],tokyo:["도쿄","일본"],paris:["파리","프랑스"],alps:["알프스 마을","스위스"],dubai:["두바이","아랍에미리트"],rome:["로마","이탈리아"],london:["런던","영국"],sydney:["시드니","호주"],singapore:["싱가포르","싱가포르"],mumbai:["뭄바이","인도"],amsterdam:["암스테르담","네덜란드"],santorini:["산토리니","그리스"],vancouver:["밴쿠버","캐나다"],rio:["리우데자네이루","브라질"],norway:["피오르 마을","노르웨이"]}};let li="en",t2=new Intl.PluralRules("en"),n2=new Intl.NumberFormat("en-US");const to=()=>li,i2=t=>{for(const e of t){const n=String(e||"").toLowerCase().split(/[-_]/)[0];if(Object.hasOwn(Mu,n))return n}return"en"};function s2(t){li=i2([t]);const e={en:"en-US",pt:"pt-BR",zh:"zh-CN"}[li]||li;t2=new Intl.PluralRules(e),n2=new Intl.NumberFormat(e,{useGrouping:"always",maximumFractionDigits:0}),typeof document<"u"&&(document.documentElement.lang=li==="en"?"en":e,vR())}const Hn=t=>n2.format(Math.round(t)).replace(/\u202f/g," ");function Pe(t,e={}){let n=Of[li][t]??(t==="moreAgain"?Of[li].more:Of.en[t]);return n===void 0?t:(typeof n=="object"&&(n=n[t2.select(e.n)]??n.other),li==="fr"&&(n=n.replace(/ ([!?:%])/g," $1")),n.replace(/\{(\w+)\}/g,(i,s)=>s==="n"&&typeof e.n=="number"?Hn(e.n):e[s]))}const gR=()=>[...new Set(JSON.stringify([Of[li],Up[li],Mu[li]]))].join(""),io=t=>{var e,n;return((n=(e=Up[li])==null?void 0:e[t.id])==null?void 0:n[0])??t.city},Op=t=>{var e,n;return((n=(e=Up[li])==null?void 0:e[t.id])==null?void 0:n[1])??t.country},r2=t=>li==="en"?uT(t.country):Op(t),xR=(t,e)=>{const[n,i]=Pe(t,e).split("|");return i?[n,i]:["",n]};function vR(t=document){for(const e of t.querySelectorAll("[data-t]"))e.textContent=Pe(e.dataset.t);for(const e of t.querySelectorAll("[data-a]"))e.setAttribute("aria-label",Pe(e.dataset.a))}const a2=t=>document.getElementById(t),o2=matchMedia("(prefers-reduced-motion: reduce)");let b0=0,Ff=0,y0=0,Bf=!1;const S0=t=>{b0=t,a2("shells").textContent=Hn(t)};function l2(){y0++;for(const t of document.querySelectorAll(".coin"))t.remove()}function zs(t){l2(),Bf=!1,Ff=t,S0(t)}function _R(t,e,n,i,s){const r=y0,a=i.getBoundingClientRect(),o=a.left+a.width/2,c=a.top+a.height/2;let l=0;for(let f=0;f<n;f++){const u=document.createElement("div"),h=f/n*6.28+Math.random(),d=30+Math.random()*30,p=t+Math.cos(h)*d,x=e+Math.sin(h)*d*.7-20;u.className="coin",u.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-coin"/></svg>',document.body.append(u);const m=(g,_,M,b=0)=>`translate(${g}px, ${_}px) scale(${M}) rotateY(${b}deg)`;u.animate([{transform:m(t,e,.2),easing:"cubic-bezier(.1,.8,.3,1)"},{transform:m(p,x,1,360),offset:.36,easing:"cubic-bezier(.6,0,.8,.5)"},{transform:m(o,c,.7,720)}],{duration:560,delay:f*34,fill:"both"}).onfinish=()=>{u.remove(),r===y0&&(i.animate([{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:160}),s(++l))}}}function c2(t,e,n,i,s){if(o2.matches||!n){zs(i);return}Bf||S0(i-n),Bf=!0,Ff=i;const r=Math.max(6,Math.min(12,Math.round(n/6)));_R(t,e,r,a2("purse").querySelector(".ico"),a=>{a%2&&s(a),S0(a===r?Ff:b0+(Ff-b0)/(r-a+1)),a===r&&(Bf=!1)})}const bu=()=>o2.matches,Dn={opens:25,first:4,climb:7,most:260,spread:30,order:["","searchlight","","airdrop","","truck","","roadblock"],gaps:[.35,.5,.7,.9,1.2,1.6,2.2],ahead:25,pace:{to:1.2,over:6e3},crowd:2600,mark:1e3,bonus:50},MR=90;function Fp(t,e){const n=Dn,i=n.order[e%n.order.length]||null,s=Math.min(n.most,n.first+n.climb*e),r=_i(t*7919+e*104729+1),a=[];for(let o=s;o<=s+MR&&(o<=s+(e?Math.min(n.spread,6+2*e):2)||!a.length);o++)jx(o)===i&&a.push(o);return a[Math.floor(r()*a.length)]}const bR=["m","sg","cs","ce","db","off","drop"],d1=(t,e)=>{const n={...t};for(const i of bR)n[i]!==void 0&&(n[i]+=e);return n};function yR(t,e){const n=t.endless,i=lc(e.level),s=i.v,r=n.parts.at(-1),a=i.window*.3,o=e.list.filter(u=>u.m<9*s),c=r?t.list.filter(u=>u.m>r.to-4*s):[];let l=0;if(r)for(const u of Dn.gaps){l=r.to+u*s;const h=[...c,...o.map(x=>d1(x,l))],d=r.to-.2*s,p=l+5*s;if(!(u!==Dn.gaps.at(-1)&&!sv(h))&&[0,1].every(x=>{const m=[x===0,x===1];return!Li(c,d,r.to+.1*s,s,{lanes:m})||Li(h,d,p,s,{lanes:m,pad:a})}))break}const f=n.count;n.count+=e.list.length,t.list.push(...e.list.map((u,h)=>({...d1(u,l),id:f+h,was:!1,inWay:!1,hit:!1,near:!1,done:!1}))),t.coins.push(...e.coins.map(u=>({...u,m:u.m+l,got:!1}))),t.drops.push(...e.drops.map(u=>({...u,m:u.m+l,lock:u.lock+l,lane:null,left:null,done:!1,hit:!1}))),t.rams.push(...e.rams.map(u=>({...u,at:u.at+l,end:u.end+l,hit:u.hit+f,done:!1,struck:!1,aimed:!1,off:!1,left:null}))),n.parts.push({level:e.level,finale:e.finale,from:l,to:l+i.goal,first:f,cfg:{...i,goal:1/0},coins:e.coins.length,way:e.way.map(u=>u+l)})}function SR(t,e=av){const n=Fp(t,0),i=ov({...lc(n),goal:1/0});return i.endless={seed:t,lay:e,made:0,at:-1,count:0,parts:[]},i.turn=h1,i.pace=Dn.pace,Bp(i),h1(i),i}const wR=t=>{const e=t.endless;return e.parts.at(-1).to-t.D<Dn.ahead*t.cfg.v?Fp(e.seed,e.made):0};function Bp(t,e){const n=t.endless,i=Fp(n.seed,n.made);e&&e.level!==i||(yR(t,e||n.lay(i)),n.made++)}function h1(t){const e=t.endless;e.parts.at(-1).to-t.D<170&&Bp(t);const n=e.parts[e.at+1];if(!n||t.D<n.from)return null;if(e.at++,t.cfg=n.cfg,t.per=n.coins,t.finale=n.finale,t.part=n,t.damage=0,t.beam=n.finale==="searchlight"?tv(n.level):null,t.lit=!1,t.beam&&(t.beam.from=n.from+2.5*n.cfg.v),e.at>1){const i=e.parts.shift();e.at--;const s=e.parts[0];t.list.splice(0,s.first-t.gone),t.gone=s.first;const r=t.coins.findIndex(a=>a.m>=i.to);t.coins.splice(0,r<0?0:r),t.coinAt=Math.max(0,t.coinAt-Math.max(0,r)),t.rams=t.rams.filter(a=>a.hit>=s.first),t.drops=t.drops.filter(a=>a.m>s.from)}return{type:"section",part:n}}const xe=t=>document.getElementById(t),ER=["home","garage","upgrades","passport","daily","settings","help"],pf=["home","garage","passport","settings"];function TR(t){const e=(s,r,a=1)=>`<use href="#i-coin" x="${s-14*a}" y="${r-14*a}" width="${28*a}" height="${28*a}"/>`,n=(s,r,a)=>Array.from({length:a},(o,c)=>{const l=r-c*7;return`<path d="M${s-15} ${l-7}v6a15 5 0 0 0 30 0v-6z" fill="#d9861f"/><path d="M${s+5} ${l-7}v10.700a15 5 0 0 0 10-4.700v-6z" fill="#a95a18"/><path d="M${s-11} ${l-3}v5M${s-6} ${l-2}v5M${s-1} ${l-2}v5" stroke="#a95a18" stroke-width="1.300"/><ellipse cx="${s}" cy="${l-7}" rx="15" ry="5" fill="#ffc643"/><ellipse cx="${s}" cy="${l-7}" rx="10.500" ry="3.100" fill="#ffdc7d" stroke="#c47414" stroke-width="1"/>`}).join("");if(t===1)return Zr(n(48,98,2)+e(78,90));if(t===2)return Zr(n(42,96,4)+n(74,98,2)+e(98,94,.85));if(t===3)return Zr(n(60,90,7)+n(34,98,4)+n(86,98,3));if(t===4)return Zr(n(46,88,9)+n(78,88,7)+n(28,100,4)+n(60,102,3)+n(94,100,4));const i=s=>`${e(s-14,42,.9)}${e(s+14,42,.9)}${e(s,35)}<path d="M${s-25} 48q25 9 50 0l-5 12q20 14 14 34-3 12-15 12h-38q-12 0-15-12-6-20 14-34z" fill="#a34a24"/><path d="M${s-20} 60q20 7 40 0" stroke="#6b2c14" stroke-width="5" fill="none"/><path d="M${s-26} 84q-1 14 10 17" stroke="#c9713f" stroke-width="4" fill="none"/>${e(s,84,.9)}`;return Zr(t===5?i(60):t===6?i(66)+n(24,104,5)+e(98,98,.9):`<path d="M18 46q4-32 42-32t42 32z" fill="#7a4a24"/><path d="M18 46q4-32 42-32t42 32" fill="none" stroke="#e7b23c" stroke-width="5"/>${[34,60,86].map(s=>e(s,54)).join("")}${e(47,45)}${e(73,45)}<path d="M16 62h88v42H16z" fill="#8d5629"/><path d="M16 62h88v7H16zM16 97h88v7H16zM22 62h7v42h-7zM91 62h7v42h-7z" fill="#e7b23c"/><path d="M52 66h16v18H52z" fill="#f6d064"/><circle cx="60" cy="74" r="3" fill="#5a3517"/>${e(14,102,.85)}${e(106,102,.85)}`)}const Zr=t=>`<svg viewBox="0 0 120 116" aria-hidden="true">${t}</svg>`,AR=t=>`<span class="stars" role="img" aria-label="${[1,2,4].filter(e=>t&e).length}/3 ★">${[1,2,4].map(e=>`<svg class="ico${t&e?" lit":""}" aria-hidden="true"><use href="#i-star"/></svg>`).join("")}</span>`,RR=t=>[...t].reduce((e,n)=>e+(n>"⺀"?1.75:1),0);function CR(t,e,n){if(t===2)return`<i class="miss" aria-hidden="true">${e}/${n}</i>`;const i=Pe("noHits"),s=i.includes(" ")||i.length<5?i.split(" "):[i.slice(0,2),i.slice(2)];return`<i class="miss words" style="--long:${Math.max(...s.map(RR))}" aria-hidden="true">${s.map(r=>`<span>${r}</span>`).join(" ")}</i>`}const PR=(t,e,n,{kind:i,need:s})=>[[1,Pe("escaped")],[2,`${t&2?"":`${n}/`}${s} ${Pe(i)}`],[4,Pe("noHits")]].map(([r,a],o)=>{const c=t&r;return`<li class="${c?"lit":""}${c&~e?" new":""}" style="--i:${o}" tabindex="0" aria-label="${a}: ${c?1:0}/1 ★"><svg class="ico" aria-hidden="true"><use href="#i-star3"/></svg>${c||r===1?"":CR(r,n,s)}<b>${a}</b></li>`}).join("");function LR(t,e,n,i,s){const r=t.size-i,a=r?Pe(e.lap===1?"more":"moreAgain",{n:r,to:r2(e.place)}):Pe("finished",{to:Op(t.place)});return`<span class="trip" role="img" aria-label="${i}/${t.size}, ${a}">${n}<i class="way${r?"":" full"}" style="--from:${(i-(s?1:0))/t.size*100}%;--at:${i/t.size*100}%"><em></em><b>${i}/${t.size}</b></i><span class="next${r?"":" open"}">${Ps(e.place.flag)}</span></span>`}const p1=(t,e)=>`<span class="tally" role="img" aria-label="${t}/${e}">${t}/${e}</span>`;function DR(t){const{save:e}=t;let n="home",i=e.ride,s=da[0].id,r=null,a="";const o=R=>Ri.find(U=>U.id===R)||Ri[0],c=()=>t.coins(e.shells),l=()=>RE(Ri.filter(R=>ho(e,R.id)),e.owned,e.shells),f=()=>CE(e.daily,Pg()),u=R=>r0(o(R),e.parts[R]);function h(R){var U;n=R;for(const V of ER)xe(V).hidden=V!==R;xe("menu").dataset.screen=R,xe("menu").hidden=!1,c();for(const V of xe("tabs").children)V.dataset.to===R?V.setAttribute("aria-current","page"):V.removeAttribute("aria-current");R!=="garage"&&t.stage.show(o(e.ride)),xe("garageDot").hidden=!((U=l())!=null&&U.ready),{home:g,garage:M,upgrades:S,passport:L,daily:y,settings:W,help(){xe("helpOk").focus({preventScroll:!0})}}[R]()}function d(R){if(!(xe("menu").hidden||R===n)){if(t.sound("click"),R==="garage"){const U=l();i=U!=null&&U.ready?U.car.id:e.ride}h(R)}}const p=(R,U,V)=>{if(!U)return;const ne=R.getBoundingClientRect(),$=U.getBoundingClientRect();R.scrollTo({left:R.scrollLeft+$.left+$.width/2-ne.left-ne.width/2,behavior:V?"instant":"smooth"})},x='<svg class="ico" aria-hidden="true"><use href="#i-coin"/></svg>',m=(R,U,V)=>{xe(R).disabled=V,xe(R).innerHTML=`<span>${U}</span>`};function g(){const R=e.level,U=t.plan(R),V=Math.max(1,U.stop-2);t.home(R),xe("playLvl").textContent=Pe("lvl",{n:R}),xe("play").setAttribute("aria-label",`${Pe("play")}: ${Pe("level",{n:R})}`),po(xe("play")),xe("endless").classList.toggle("shut",R<=Dn.opens),xe("eopens").textContent=`${R-1}/${Dn.opens}`,xe("endless").setAttribute("aria-label",R<=Dn.opens?`${Pe("endless")}: ${Pe("locked")}, ${R-1}/${Dn.opens}`:Pe("endless")),xe("route").innerHTML=Array.from({length:5},(ne,$)=>{const re=V+$,ge=t.plan(Ar(re)).place;return`<li class="${re===U.stop?"on":re<U.stop?"past":""}" aria-label="${io(ge)}">${Ps(ge.flag)}${re<U.stop?'<svg class="ico" aria-hidden="true"><use href="#i-tick"/></svg>':re===U.stop?p1(U.part-1,U.size):""}</li>`}).join("")}function _(){const R=f(),U=new Date,V=new Date(U.getFullYear(),U.getMonth(),U.getDate()+1),ne=Math.ceil((V-U)/6e4),$=`${Math.floor(ne/60)}h ${ne%60}m`;n==="daily"&&!R.ready&&(xe("dnote").textContent=`Next bonus in ${$}`)}function M(){const R=xe("cars");if(r||(r=t.pictures()),!R.children.length)for(const U of Ri){const V=document.createElement("button");V.className="tile",V.dataset.id=U.id,V.innerHTML=`<img alt="${U.name}"><b><svg class="ico lock" aria-hidden="true"><use href="#i-lock"/></svg></b><em></em>`,V.addEventListener("click",()=>{t.sound("click"),b(U.id)}),R.append(V)}b(i,!0)}function b(R,U){var ze;i=R;const V=o(R),ne=e.owned.includes(R),$=ho(e,R),re=e.ride===R,ge=V.price>e.shells;t.stage.show(V,!1,!$),!U&&a!==R&&t.horn(R),a=R;for(const le of xe("cars").children){const Ne=le.dataset.id===R,Ye=e.owned.includes(le.dataset.id),Fe=ho(e,le.dataset.id);le.classList.toggle("on",Ne),le.classList.toggle("own",Ye),le.classList.toggle("open",Fe);const at=r[Fe?le.dataset.id:`${le.dataset.id}?`],dt=le.firstElementChild;dt.getAttribute("src")!==at&&(dt.src=at),le.style.setProperty("--part",`${((ze=Al(e))==null?void 0:ze.id)===le.dataset.id?Al(e).part:0}%`),le.setAttribute("aria-pressed",Ne),le.querySelector("em").innerHTML=Ye?`<svg class="ico" aria-label="${Pe("owned")}"><use href="#i-tick"/></svg>`:`${x}${Hn(o(le.dataset.id).price)}`,Ne&&p(xe("cars"),le,U)}if(xe("vpay").hidden=!re,xe("gcar").hidden=$,t.stage.hide(!$),!$){const le=Al(e),Ne=(le==null?void 0:le.id)===R?le.part:0,Ye=t.shape(V),Fe=xe("gcar");Fe.querySelector(".dark").src=Ye.dark,Fe.querySelector(".full").src=Ye.full;for(const[at,dt]of[["--ratio",Ye.ratio],["--x",`${Ye.x}%`],["--y",`${Ye.y}%`],["--up",`${Ne?Ye.low+Ne/100*(Ye.high-Ye.low):0}%`]])Fe.style.setProperty(at,dt);Fe.querySelector(".pct").textContent=Ne?`${Ne}%`:"",Fe.setAttribute("aria-label",`${V.name}: ${Ne?Pe("unlocked",{n:Ne}):Pe("locked")}`)}xe("take").toggleAttribute("hidden",re),m("take",re?Pe("driving"):ne?Pe("drive"):`${x}${Hn(V.price)}`,re||!ne&&(ge||!$)),xe("take").setAttribute("aria-label",re?Pe("driving"):ne?`${Pe("drive")}: ${V.name}`:$?`${Pe("buy")}: ${V.name}, ${Hn(V.price)} ${Pe("coins")}`:`${V.name}: ${Pe("locked")}`)}function T(){const R=o(i);if(e.owned.includes(R.id))t.sound("click");else{if(!Fx(e,R.id))return;t.sound("win"),t.cheer()}e.ride=R.id,t.store(),h("garage")}function S(){r||(r=t.pictures());const R=e.parts[e.ride],U=u(e.ride);xe("uname").textContent=o(e.ride).name,xe("parts").innerHTML=da.map((V,ne)=>{const $=Ux(V.id,R),re=$.cost===null,ge=re?null:r0(o(e.ride),{...R,[V.id]:$.at+1}),ze=Cg(U)[ne].text;return`<div class="part${V.id===s?" on":""}" data-id="${V.id}"><i class="lvl" aria-label="Level ${$.at} of ${$.most}"><small>LVL</small>${$.at}</i><img alt="" src="${r[V.id]}"><div><b>${V.name}</b><p>${V.stat}</p><p class="gain">${ze}${re?"":` <span aria-label="then">▸</span> <em>${Cg(ge)[ne].text}</em>`}</p></div><button class="btn green" data-buy="${V.id}" aria-label="${re?`${V.name} is at its best`:`Buy ${V.name} for ${Hn($.cost)} coins`}"${re||$.cost>e.shells?" disabled":""}><span>${re?"Max":`${x}${Hn($.cost)}`}</span></button></div>`}).join("")}function v(R){if(s=R,!AE(e,R))return;t.store(),t.sound("perfect"),h("upgrades");const U=xe("parts").querySelector(`[data-id=${R}]`);U.classList.add("pop"),U.querySelector("button").focus({preventScroll:!0})}function y(){const R=f();xe("days").innerHTML=na.map((U,V)=>{const ne=V<R.done?"done":V===R.done&&R.ready?"now":"shut";return`<li class="${ne}"><div class="card3"><span class="day">Day ${V+1}</span>${TR(V+1)}<strong>${Hn(U)}</strong></div><span class="tag"><span>${ne==="done"?"Collected":ne==="now"?"Today":"Locked"}</span></span></li>`}).join(""),xe("collect").disabled=!R.ready,xe("collectText").textContent=R.ready?`Collect ${Hn(na[R.done])}`:"Collected",xe("dnote").textContent=R.ready?"Come back each day. The bonus grows, and a missed day never resets it.":"",_()}function P(){var V;const R=f();if(!R.ready)return;e.shells+=na[R.done],e.lifetime+=na[R.done],e.daily={count:(((V=e.daily)==null?void 0:V.count)||0)+1,last:Pg()},t.store(),t.sound("win");const U=xe("collect").getBoundingClientRect();t.fly(U.left+U.width/2,U.top+U.height/2,na[R.done]),y()}const A=R=>{for(let U=Jx(e.level),V=0;U>0&&V<90;U--,V++)if(t.plan(Ar(U)).place.id===R)return U;return 0};function D(R){if(xe("stamps").hidden=!!R,xe("levels").hidden=!R,xe("pback").hidden=!R,!R)return;const U=Ar(R),V=t.plan(U).place;xe("ptitle").innerHTML=`${Ps(V.flag)} ${io(V)}`,xe("levels").classList.toggle("many",c0(R)>5),xe("levels").innerHTML=Array.from({length:c0(R)},(ne,$)=>{const re=U+$,ge=re<=e.level;return`<li><button class="btn ${re===e.level?"green":"blue"}" data-level="${re}"${ge?"":" disabled"} aria-label="${Pe("level",{n:re})}"><span><b>${re}</b>${AR(ge?t.stars(re):0)}</span></button></li>`}).join("")}function L(){xe("ptitle").innerHTML=`${Pe("passport")} <span id="pcount"></span>`,D(0);const R=t.plan(e.level);xe("pcount").textContent=`${e.stamps.length}/${Or}`,xe("stamps").innerHTML=Lr.map((U,V)=>{const ne=e.stamps.includes(U.id),$=!ne&&U===R.place,re=ne||$?A(U.id):0,ge=re?`button data-stop="${re}" aria-label="${io(U)}"`:"div";return`<li class="${ne?"got":$?"here":""}"><${ge} class="tile2">${ne?Cv(U,V):`<span class="blank"><span class="where" role="img" aria-label="${io(U)}" title="${io(U)}">${Ps(U.flag)}</span>${$?p1(R.part-1,R.size):Pe("level",{n:Ar(V+1)})}</span>`}</${re?"button":"div"}></li>`}).join("")}const O=R=>{xe("sure").hidden=!R,xe("menu").inert=R,R&&xe("resetNo").focus({preventScroll:!0})},F=R=>{var U;xe("settings").classList.toggle("picking",R),xe("langs").hidden=!R,xe("setLang").setAttribute("aria-expanded",R),R&&((U=xe("langs").querySelector("[aria-pressed=true]"))==null||U.focus({preventScroll:!0}))};function W(){F(!1);const R=xe("setLang").querySelector(".which");R.innerHTML=`${Ps(Yg[to()])}<span class="full">${Mu[to()]}</span><span class="code">${to().toUpperCase()}</span>`,R.lang=to(),xe("langs").innerHTML=Object.entries(Mu).map(([U,V])=>`<button class="btn ${U===to()?"green":"blue"}" lang="${U}" data-lang="${U}" aria-label="${V}" aria-pressed="${U===to()}"><span>${Ps(Yg[U])}<span class="full">${V}</span><span class="code">${U.toUpperCase()}</span></span></button>`).join("");for(const[U,V]of[["setSound",!e.muted],["setMusic",e.music]])xe(U).setAttribute("aria-checked",V),xe(U).querySelector("em").textContent=Pe(V?"on":"off")}const B=(R,U,V)=>R[(R.findIndex(ne=>ne.id===U)+V+R.length)%R.length].id;function G(R){if(n==="garage")b(B(Ri,i,R));else if(n==="upgrades")s=B(da,s,R),S();else return!1;return!0}const Z=()=>{t.sound("click"),xe("play").blur(),t.play(e.level)};for(const R of xe("tabs").children)R.addEventListener("click",()=>d(R.dataset.to));xe("howto").addEventListener("click",()=>{xe("howto").blur(),d("help")}),xe("helpOk").addEventListener("click",()=>{xe("helpOk").blur(),d("home")}),window.ResizeObserver&&new ResizeObserver(()=>{const R=xe("cars");if(!R.clientWidth)return;const U=getComputedStyle(R),V=parseFloat(U.columnGap),ne=R.clientWidth-parseFloat(U.paddingLeft)*2;R.style.setProperty("--n",Math.max(1,Math.round((ne+V)/(parseFloat(U.getPropertyValue("--tile"))+V)))),p(R,R.querySelector(".on"),!0)}).observe(xe("cars"));for(const R of document.querySelectorAll(".arrow"))R.addEventListener("click",()=>{t.sound("click"),G(Number(R.dataset.go))});xe("take").addEventListener("click",T),xe("parts").addEventListener("click",R=>{const U=R.target.closest("[data-buy]");U&&v(U.dataset.buy)}),xe("collect").addEventListener("click",P),xe("play").addEventListener("click",Z),xe("endless").addEventListener("click",()=>{const R=xe("endless");if(R.blur(),e.level<=Dn.opens){t.sound("wonky"),R.classList.remove("no"),R.offsetWidth,R.classList.add("no");return}t.sound("click"),t.endless()}),xe("stamps").addEventListener("click",R=>{var V;const U=R.target.closest("[data-stop]");U&&(t.sound("click"),D(Number(U.dataset.stop)),(V=xe("levels").querySelector("button:not(:disabled)"))==null||V.focus({preventScroll:!0}))}),xe("levels").addEventListener("click",R=>{const U=R.target.closest("[data-level]");U&&(t.sound("click"),t.play(Number(U.dataset.level)))}),xe("pback").addEventListener("click",()=>{t.sound("click"),L()});const X=()=>{t.sound("click"),O(!1),xe("reset").focus({preventScroll:!0})};return xe("reset").addEventListener("click",()=>{t.sound("click"),O(!0)}),xe("resetNo").addEventListener("click",X),xe("sure").addEventListener("click",R=>{R.target===xe("sure")&&X()}),xe("resetYes").addEventListener("click",()=>{t.sound("click"),O(!1),i="pip",t.reset()}),xe("setLang").addEventListener("click",()=>{t.sound("click"),F(!0)}),xe("langs").addEventListener("click",R=>{const U=R.target.closest("[data-lang]");U&&(t.sound("click"),t.speak(U.dataset.lang),h("settings"),xe("setLang").focus({preventScroll:!0}))}),xe("setSound").addEventListener("click",()=>{e.muted=!e.muted,t.store(),t.audio(),t.sound("click"),W()}),xe("setMusic").addEventListener("click",()=>{e.music=!e.music,t.store(),t.audio(),t.sound("click"),W()}),setInterval(()=>{xe("menu").hidden||_()},2e4),{show:h,screen:()=>n,refresh:()=>h(n),faces:R=>{r||(r=R)},key(R){if(!xe("sure").hidden){if(R==="Escape")X();else if(R==="ArrowLeft"||R==="ArrowRight")xe(R==="ArrowLeft"?"resetNo":"resetYes").focus();else return!1;return!0}if(R==="Escape"&&!xe("levels").hidden&&n==="passport")return L(),!0;if(R==="Escape"&&n==="settings"&&!xe("langs").hidden)return F(!1),!0;if(R==="Escape"&&n!=="home")return d("home"),!0;if(R==="KeyQ"||R==="KeyE"){const U=pf.indexOf(n);return d(pf[(U+(R==="KeyE"?1:-1)+pf.length)%pf.length]),!0}if(R==="ArrowLeft"||R==="ArrowRight")return G(R==="ArrowLeft"?-1:1);if(R==="Enter"){const U=document.activeElement;if(U&&U!==document.body&&!U.closest("#tabs, .tile"))return!1;const V={home:xe("play"),garage:xe("take"),upgrades:xe("parts").querySelector(".on button")}[n];return V?(V.click(),!0):!1}return!1}}}const Pn={level:1,again:2,within:.35,slow:.3,settle:.7,back:1.5,holds:2,soon:1.4,sooner:1.9,room:.32,stop:23,brake:10},rh=t=>Math.min(1,Math.max(0,t)),IR=t=>t*t*(3-2*t),NR=(t,e=Pn.stop,n=1)=>({from:t,stop:e,k:n,t:0,up:0,base:n,done:!1});function UR(t,e,n){t.t+=n;const i=t.k+(Pn.slow-t.k)*IR(rh(t.t/Pn.settle));return e.lane===t.from&&!t.done?(t.up=0,t.base=i*rh((t.stop-e.D)/Pn.brake)):(t.up+=n,t.base+(1-t.base)*(1-(1-rh(t.up/Pn.back))**2.4))}const OR=(t,e)=>e.lane!==t.from&&e.p===e.lane,FR=t=>t.done&&t.up>=Pn.back,f2=t=>Math.min(...t.list.filter(e=>!e.hit&&!e.over&&(e.to??e.lane)===t.lane).map(e=>e.m-is(e)).filter(e=>e>t.D+Pn.room*.5*t.cfg.v))-t.D,mf=(t,e=Pn.sooner)=>t.p===t.lane&&!nv(t)&&f2(t)<e*t.cfg.v,u2=(t=!1)=>({once:t,lesson:null,count:0,k:1,to:null});function BR(t,e,n){if(t.once)return t.to!==null?(e.lane===t.to||e.hot||!mf(e))&&(t.to=null):!t.count&&!e.hot&&e.D<e.cfg.goal*Pn.within&&mf(e)&&(t.to=1-e.lane,t.count=1),1;let i=t.lesson;const s=t.count===0;return(!i||i.done)&&t.to===null&&!e.hot&&(s||mf(e,t.count<Pn.holds?Pn.soon:Pn.sooner))&&(t.to=1-e.lane,t.count++<Pn.holds&&(i=t.lesson=NR(e.lane,s?Pn.stop:e.D+f2(e)-Pn.room*e.cfg.v,t.k))),i&&!i.done?t.to=e.lane===i.from?1-i.from:null:t.to!==null&&(e.lane===t.to||e.hot||!mf(e))&&(t.to=null),t.k=1,i&&(t.k=UR(i,e,n),!i.done&&OR(i,e)&&(i.done=!0),FR(i)&&(t.lesson=null)),t.k}const ko={ram:2,ramp:2,slow:.3,stroll:.45,sees:36,near:11,calls:1.5,down:5,up:4,soft:2.6,most:5,brake:9,spare:.14},kR=(t={})=>({ram:t.ram||0,ramp:t.ramp||0,on:null,what:null,to:null,k:1,plan:null,lane:-1,up:ko.up}),zR=(t,e)=>e.aimed&&!e.off&&!e.done&&t.lane===e.lane&&t.D>e.at-ko.calls*t.cfg.v&&t.D<e.at;function HR(t,e){const{v:n,goal:i}=t.cfg,s=Math.min(i,e),r=[...t.list.filter(o=>!o.hit&&o.m>t.D-50&&o.m<s+60),...t.rams.filter(o=>!o.done&&!o.off).map(Yl)],a=(o,c)=>{var l;return(l=Li(r,o,s,n,{lanes:[t.lane===0,t.lane===1],pad:c}))==null?void 0:l.taps[0]};for(const o of[t.cfg.window*.15,0]){const c=Li(r,t.D,s,n,{lanes:[t.lane===0,t.lane===1],pad:o});if(!c)continue;if(!c.taps.length)return null;const l=c.taps[0];let f=l;for(;f<s&&a(f+1,o)<=f+1.5;)f++;return{from:l,stop:Math.max(l+1.5,f-ko.spare*n)}}return!1}function GR(t,e,n){const{v:i}=e.cfg,s=ko;let r=1;if(!t.on&&!e.hot&&!e.air&&!e.over&&e.p===e.lane){const a=t.ram<s.ram&&e.rams.find(l=>zR(e,l)),o=t.ramp<s.ramp&&e.list.find(l=>l.type==="ramp"&&!l.done&&e.D>l.m-l.l-s.sees&&e.D<l.m-l.l-s.near),c=a||o;c&&c!==t.what&&!e.drops.some(l=>!l.done&&l.m>e.D&&l.lock<e.D+60)&&(t.what=c,t.on=a?"ram":"ramp",t.lane=-1)}if(t.on){const a=t.what,o=a.m-a.l;t.up=s.up,e.p===e.lane&&t.lane!==e.lane&&(t.lane=e.lane,t.plan=HR(e,t.on==="ram"?a.end+.6*i:a.m));const c=e.lane===t.lane&&t.plan,l=e.hot||e.over||t.plan===!1||(t.on==="ram"?e.lane!==a.lane||a.done||e.D>=a.at:e.D>o-s.near&&e.lane===a.lane||e.D>o);t.to=!l&&c&&e.D>=c.from?1-e.lane:null,l?(t.on==="ramp"&&(t.up=s.soft),t.plan!==!1&&!e.hot&&!e.over&&t[t.on]++,t.on=null):r=c&&e.D>c.from-3?s.slow:s.stroll;const f=t.k;return t.k+=(r-t.k)*(1-Math.exp(-n*(r<t.k?s.down:t.up))),!l&&c&&(t.k=Math.max(Math.min(t.k,Math.max(0,(c.stop-e.D)/s.brake)),f-s.most*n)),t.k}return t.to=null,t.k<1&&(t.k+=(1-t.k)*(1-Math.exp(-n*t.up)),t.k>.995&&(t.k=1)),t.k}const j=t=>document.getElementById(t),uc=ET,kf=t=>{var e;return(e=window.loaded)==null?void 0:e.call(window,t)};kf(60);const Rt=matchMedia("(prefers-reduced-motion: reduce)").matches,VR=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0;document.body.classList.toggle("touch",VR);const d2=()=>document.documentElement.classList.add("finger");matchMedia("(pointer: coarse)").matches&&d2();addEventListener("pointerdown",t=>{t.pointerType==="touch"&&d2()},!0);const h2="park-it-escape",WR=["park-it-chase","pier-pressure"],me={level:1,shells:0,lifetime:0,stamps:[],owned:["pip"],open:[],ride:"pip",muted:!1,music:!0,daily:null,parts:{},progress:{},stars:{},best:{},endless:0,fevers:0,met:null,gen:fu},p2=t=>me.stars[t]|(t<me.level?1:0);try{const t=JSON.parse(localStorage.getItem(h2));if(t&&typeof t=="object")Object.assign(me,t);else for(const e of WR){const n=JSON.parse(localStorage.getItem(e));if(!(!n||typeof n!="object")){for(const i of["shells","lifetime","owned","ride","muted","music"])n[i]!==void 0&&(me[i]=n[i]);break}}}catch{}Number.isInteger(me.level)&&me.level>0||(me.level=1);for(const t of["stamps","owned","open"])Array.isArray(me[t])||(me[t]=t==="owned"?["pip"]:[]);(!me.progress||typeof me.progress!="object")&&(me.progress={});me.owned.includes("pip")||me.owned.unshift("pip");me.owned.includes(me.ride)||(me.ride="pip");(!me.parts||typeof me.parts!="object")&&(me.parts={});for(const t of["shells","endless","fevers"])Number.isFinite(me[t])||(me[t]=0);for(const t of["stars","best"])(!me[t]||typeof me[t]!="object")&&(me[t]={});DE(me);me.gen=fu;me.stamps=Lr.filter((t,e)=>Ar(e+2)<=me.level).map(t=>t.id);const Hs=()=>{try{localStorage.setItem(h2,JSON.stringify(me))}catch{}};s2(i2([new URLSearchParams(location.search).get("lang"),me.lang,...navigator.languages||[navigator.language]]));const _n=new yE({canvas:j("view"),antialias:!1,powerPreference:"high-performance"});_n.debug.checkShaderErrors=!1;_n.shadowMap.enabled=!0;_n.toneMapping=G0;const Mo=matchMedia("(pointer: coarse)").matches,_l=vA();Mo&&lA(_n);const vt=new Do,Tn=new Qn(18,1,4,420);vt.background=new ke;vt.fog=new tp("#fff",60,130);const zf=new _x,Gn=new i0;Gn.castShadow=!0;Gn.shadow.mapSize.set(...Mo?ao.map:ao.wide);Gn.shadow.normalBias=.05;Gn.shadow.radius=1;Object.assign(Gn.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:130});vt.environmentIntensity=.5;const ir=iR(_n),kp=oA();let Ls=null;vt.add(zf,Gn,Gn.target,kp.group);const $R=new pr(1,1).rotateX(-Math.PI/2),kt=new bn,Jl=new ke,yu=1800,Is=new Cr($R,new Yt({color:"#15121d",transparent:!0,opacity:.6,depthWrite:!1}),yu);Is.frustumCulled=!1;Is.renderOrder=2;vt.add(Is);let gf=0;const Ns=[null,null],zo=420,ji=new Cr(new Pu(1,2),new kr({emissive:"#ffffff",emissiveIntensity:.12}),zo);ji.frustumCulled=!1;ji.castShadow=!0;ji.setColorAt(0,Jl.set("#ffffff"));vt.add(ji);const w0=new Qh(new Float32Array(zo),1),zp=new Yt({transparent:!0,depthWrite:!1,map:$n(128,128,t=>{const e=(n,i)=>{t.fillStyle=n;for(const[s,r,a]of i)t.beginPath(),t.arc(s,r,a,0,7),t.fill()};t.filter="blur(1.5px)",e("#c9cfe6",[[64,70,40],[34,74,25],[94,74,25],[50,44,27],[82,46,25]]),e("#ffffff",[[62,62,37],[36,68,21],[90,66,21],[50,42,23],[80,44,21]])})});zp.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float fade; varying float vFade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFade = fade;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFade;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a *= vFade;`)};const Ti=new Cr(new pr(1,1),zp,zo);Ti.geometry.setAttribute("fade",w0);Ti.frustumCulled=!1;Ti.renderOrder=5;Ti.setColorAt(0,Jl);vt.add(Ti);ji.count=Ti.count=1;const m2=Array.from({length:zo},()=>({life:0}));let ah=0;const Hp="#ff2418",Gp="#2458ff",g2=(Mo?["#fff"]:[Hp,Gp]).map(t=>new yb(t,0,46,1.55)),m1=[Hp,Gp].map(t=>new ke(t));vt.add(...g2);const XR=[Hp,Gp].map(t=>{const e=ei(new Yt({color:t,map:Fu().map,transparent:!0,blending:_a,depthWrite:!1,fog:!1,opacity:0}),22,13,0,.07,0,!1);return e.renderOrder=4,e.material.color.multiplyScalar(1.8),vt.add(e),e}),Zl=new Mb("#ffe2a0",0,26,.5,.7,1.2);vt.add(Zl,Zl.target);function It(t,e){for(let n=0;n<t;n++){const i=Math.random()*6.28,s=Math.random(),r=ah;ah=(ah+1)%zo;const a=e.life*(.6+s*.5);m2[r]={x:e.x+Math.cos(i)*s*(e.spread||.3),y:e.y,z:e.z+Math.sin(i)*s*(e.spread||.3),vx:Math.cos(i)*e.out*s+(e.vx||0),vy:e.up*(.5+s),vz:Math.sin(i)*e.out*s+(e.vz||0),g:e.g,life:a,full:a,size:e.size*(.6+Math.random()*.6),grow:!!e.grow,dye:new ke(e.grow&&!e.dye?"#ffffff":Array.isArray(e.color)?e.color[n%e.color.length]:e.color)}}}let Ie="menu",Dt=0,tn=0,An=!1,Cn,$t=1,Qe,H=null,Ql=0,Un=0,Pt=null,qe=null,fn,g1,Vp=0;const q={x:-2.1,s:0,yaw:0,speed:0},Ln={roll:0,pitch:0,nose:0},Co={yawV:0,rollV:0,out:0,outV:0,side:0};let xi=Sp("pip"),sr=null,jl=0,Gu=[],cr=0,E0=!1,on=null;const Dr=[],ec=HE(),Aa=VE(),as=ei(new Yt({color:"#ff2a3c",transparent:!0,depthWrite:!1,opacity:0}),3.1,12,0,.055,0,!1);as.renderOrder=2;const ua=tT(),di=nT(),ws=eT(),Ki=sT(),x2=()=>(H==null?void 0:H.finale)==="searchlight"||(H==null?void 0:H.finale)==="airdrop";let xf=0;for(const t of[ec,Aa,as,ua,di,ws,Ki])t.visible=!1,vt.add(t);const Hf=new Map,v2=t=>new Promise(e=>setTimeout(e,t));async function tc(t){const e=uc(t).place.id;for(;!Hf.has(e);)try{Hf.set(e,await WT(e))}catch{await v2(1500)}return Hf.get(e)}const Ml=6;let Gf=[],T0=0,ol=null;function qR(){if(T0===$t)return;T0=$t;const t=Hf.get(Qe.place.id);Cn=vv(Qe,t.sky);for(const e of Gf)vt.remove(e),rA(e);Ls&&(vt.remove(Ls.group),Ls.dispose()),vt.background.set(Cn.sky),vt.fog.color.set(Cn.sky),Gn.color.set(Cn.sun),Gn.intensity=Cn.sunI,zf.color.set(Cn.fill),zf.groundColor.set(Cn.shade),zf.intensity=Cn.amb,Zl.intensity=Cn.night*70,zp.color.set("#ffffff").lerp(Jl.set("#8f9cc8"),Cn.night*.6),kp.set(Cn.weather),ol==null||ol.dispose(),ol=_v(_n,Cn),vt.environment=ol.texture,Ls=kE({...t.traffic,line:t.road.line}),vt.add(Ls.group),Gf=Array.from({length:Ml},(e,n)=>sA(n,t,Cn,Qe.seed)),vt.add(...Gf)}function _2(){for(let t=Ql-1;t<Ql-1+Ml;t++){const e=(t%Ml+Ml)%Ml;Gf[e].position.z=-(t-e)*Ms}}let fr=!1,M2;const A0=new Promise(t=>{M2=t}),YR=!!_n.getContext().getExtension("KHR_parallel_shader_compile");async function dc(t,e){if(fr)return;fr=!0;const n=j("veil"),i=uc(t).place;j("veilText").textContent="",n.classList.add("on");const s=setTimeout(()=>{j("veilText").textContent=Pe("travel",{to:io(i)})},900);await Promise.all([tc(t),A0,v2(Rt?0:280)]),clearTimeout(s),e(),_c(0),fr=!1,requestAnimationFrame(()=>n.classList.remove("on")),tc(t+1)}function KR(){H=null,Ns[0]=Ns[1]=null,kt.scale.setScalar(0),kt.updateMatrix();for(let t=0;t<yu;t++)Is.setMatrixAt(t,kt.matrix);Is.instanceMatrix.clearUpdateRanges(),Is.instanceMatrix.addUpdateRange(0,yu*16),Is.instanceMatrix.needsUpdate=!0,Gu=[],jl=0,xu(!1),document.body.classList.remove("hot","ebb");for(const t of[ec,Aa,as,ua,di,ws,Ki,...Dr])t.visible=!1;j("seen").hidden=!0,on&&(on.visible=!1);for(const t of Object.values(pi))for(const e of t)e.visible=!1;Dl.count=ga.count=0,Ls==null||Ls.set([]),ma.count=0}function JR(t){fn&&vt.remove(fn),fn=ql(t.id,t.paint),fn.rotation.order="YXZ",vt.add(fn),xi=Sp(t.id),sr=GE(xi.fever.flames),sr.visible=!1,fn.add(sr),document.documentElement.style.setProperty("--fire-out",xi.fever.flames[0]),document.documentElement.style.setProperty("--fire",xi.fever.flames[1]),Ns[0]=Ns[1]=null}let Ra="",Ho=!1;const x1=t=>`${t} ${me.ride}`,ra=()=>Ie!=="menu"&&!Ho;function Su(){Qt=!1,Ie="menu",An=!1,k2(),Kp(),Ra="",Ho=!1,H2(),Vu();for(const t of["card","done","unlock","hud","arrive"])j(t).hidden=!0;document.body.classList.remove("playing"),Zp(),zs(me.shells),hc.show("home")}function Wp(t){Ra!==x1(t)&&(t5(t),Ra=x1(t))}function ZR(){Po=!1,Object.assign(me,{level:1,shells:0,lifetime:0,stamps:[],owned:["pip"],open:[],ride:"pip",daily:null,parts:{},progress:{},stars:{},best:{},endless:0,fevers:0,met:null}),Vp=0,Hs(),dc(1,Su)}let Qt=!1,Js,oh=0;function QR(){if(fr)return;const t=1+Math.floor(Math.random()*(me.level-1)),e=()=>{Qt=!0,Ra="",dc(t,()=>pc(t))};Xp?Fo(Oo,e):e()}function jR(){const t=wR(H);if(!(!t||oh===t)){if(oh=t,Js===void 0)try{Js=new Worker(new URL(""+new URL("layer-B8J1QHJS.js",import.meta.url).href,import.meta.url),{type:"module"}),Js.onmessage=e=>{oh=0,H!=null&&H.endless&&!H.over&&Bp(H,e.data)},Js.onerror=()=>{Js=null}}catch{Js=null}Js==null||Js.postMessage(t)}}const b2=()=>H.list.forEach(t=>{t.show||(t.show={type:"clear",car:{x:0,s:0,yaw:0,kind:t.kind,paint:t.paint,l:t.l,w:t.w}}),t.jolt??(t.jolt=0)});let R0=0,C0=null;function e5(){H.endless.made!==R0&&(R0=H.endless.made,b2()),jR(),H.part!==C0&&(C0=H.part,Qe.v=H.cfg.v,Eu=!1);const t=Math.floor(H.D/Dn.mark);t>P0&&(P0=t,ic(Dn.bonus),dn(`${Hn(t*Dn.mark)} ${Pe("m").toUpperCase()}!`,"best"),$e("good"),F0(Dn.bonus,1))}let P0=0;const hc=DR({speak:t=>{me.lang=t,Hs(),s2(t)},reset:ZR,save:me,coins:zs,cheer:()=>Bo(.8),fly:(t,e,n)=>c2(t,e,n,me.shells,B2),plan:uc,store:Hs,stage:ir,sound:t=>{gu(),$e(t)},audio:()=>{Tp(me.muted),zv(me.music)},endless:QR,play:t=>{if(fr)return;Qt=!1;const e=Po&&t===me.level?$2:pc,n=()=>$p&&t===$t&&T0===t?e(t):dc(t,()=>e(t));Xp?Fo(Oo,n):n()},stars:p2,shape:t=>{const e=_n.domElement.width,n=Qv(_n,t);return _n.domElement.width!==e&&(Go(),_c(0)),n},horn:t=>{gu(),vu(Sp(t).horn)},home:t=>Wp(t),pictures:()=>{for(;!y2(1e9););return wu}});let v1=null,wu=null,lh=!1;function y2(t){var i;if(wu)return!0;if(lh&&t<1e9)return!1;v1||(v1=oR(_n));const e=performance.now()+t;let n;do if(n=v1.next(),(i=n.value)!=null&&i.then&&t<1e9)return lh=!0,n.value.then(()=>{lh=!1}),!1;while(!n.done&&performance.now()<e);return n.done&&(wu=n.value),Go(),_c(0),n.done}const _1=new Set;let $p=!1;function S2(){if(N0(0),N0(1),(Qt||x2())&&!on&&(on=$x(),on.visible=!1,vt.add(on)),!$p)return;const t=[ec,Aa,as,ua,di,ws,...Dr,...on?[on]:[],...Object.values(pi).map(i=>i[0])],e=[...t,sr].filter(i=>!_1.has(i));if(!e.length)return;const n=e.map(i=>[i,i.visible,i.position.clone()]);for(const i of e)i.visible=!0,i!==sr&&i.position.set(0,0,-6),_1.add(i);for(const i of Dr)i.children.forEach(s=>{s.visible=!0});as.material.opacity=.01,ar=!0,Y2(0),wp(_n,vt,Tn);for(const[i,s,r]of n)i.visible=s,i.position.copy(r);ar=!0}function t5(t){$t=t,Qe={...uc(t)},g1=Ri.find(e=>e.id===me.ride)||Ri[0],An=!1,Ra="",Kp(),k2(),KR(),Un=Ql=0,ar=!0,qR(),_2(),H=Qt?SR(1+Math.floor(Math.random()*1e6)):NT(t),Qt&&(Qe.goal=1/0,Qe.v=H.cfg.v,R0=H.endless.made,C0=H.part,P0=0),ta=9,b2(),Yp.position.z=Qt?1e4:-(Qe.goal+2),Object.assign(q,{x:H.x,s:0,yaw:0,speed:0}),Ln.roll=Ln.pitch=Ln.nose=Il=Tu=Os=js=Wf=0,bl=!1,I0=-9,$f=1,Vv(0);for(const e in Co)Co[e]=0;JR(g1),fn.position.set(q.x,0,0),ea.at=null,C2(),S2(),cr=(Qt?me.endless:Math.min(me.best[t]||0,Qe.goal-1))||0,E0=!1,Aa.visible=cr>80,Aa.position.z=-cr}const w2=()=>H.finale==="truck";let Eu=!1,Xp=0;function E2(){Xp++,Ho=!1,H2(),j("unlock").hidden=!0,l2(),zs(me.shells),j("menu").hidden=j("card").hidden=j("done").hidden=j("arrive").hidden=!0,j("hud").hidden=!1,document.body.classList.add("playing"),Zp(),S5()}function pc(t){Wp(t),Ra="",E2(),Ie="drive",Dt=co=0,Yf=1,qe={model:w2()?Wx():Ur(),x:q.x,s:-H.gap,lean:0,mates:gt.crowd.slice(1).map((e,n)=>{const i=Ur();return i.userData.dim(.25),i.visible=!1,vt.add(i),{m:i,from:e,x:n?ns:-2.1,rel:-26,back:5.6+n*5.2}})},qe.model.userData.dim(.35),vt.add(qe.model),Jp(),Eu=!1,$e("start"),vu(xi.horn),Vu(),un=kR(me.met||(me.level>9?ko:{})),$t===Pn.level&&!Qt?n5():(T2(),$t===Pn.again&&!Qt&&(vi=u2(!0)))}const T2=()=>{Qt&&dn(Pe("free"),"best")};let vi=null,un=null,L0=!1;function n5(){vi=u2(),L0=!1,document.body.classList.add("learning")}function Vu(){vi=un=null,j("lesson").hidden=!0,document.body.classList.remove("learning")}function i5(t){var i,s;const e=(i=vi.lesson)==null?void 0:i.done,n=BR(vi,H,t);return(s=vi.lesson)!=null&&s.done&&!e&&($e("good"),L0||(L0=!0,document.body.classList.remove("learning"),T2())),n}function s5(){const t=vi||un,e=j("lesson"),n=!!t&&Ie==="drive"&&t.to!==null;e.hidden===n&&(e.hidden=!n),j("say").classList.toggle("hold",(un==null?void 0:un.on)==="ram"&&Ie==="drive"&&performance.now()-U2>600)}const r5=t=>vi?i5(t):un?GR(un,H,t):1,D0=()=>{var n,i;if(!un)return;const{ram:t,ramp:e}=un;((n=me.met)==null?void 0:n.ram)===t&&((i=me.met)==null?void 0:i.ramp)===e||(me.met={ram:t,ramp:e},Hs())};function a5(t){const e=un==null?void 0:un.what,n=Ie==="drive"&&(un==null?void 0:un.on)==="ramp"&&e.type==="ramp"&&!H.hot;if(Ki.material.opacity+=((n?.8:0)-Ki.material.opacity)*(1-Math.exp(-t*7)),Ki.visible=Ki.material.opacity>.02&&!!e&&e.type==="ramp",!Ki.visible)return;const i=e.m-e.l,s=Math.min(i-.5,H.D-1),r=i-s;Ki.position.set(Xt(e.lane),.05,-(s+i)/2),Ki.scale.z=r,Ki.material.map.repeat.y=r/7,Ki.material.map.offset.y=Rt?0:-(performance.now()/900)%1}const A2=t=>{Ra="",pc(t)},ea={at:null,list:[]},ll=[];function M1(t,e){const n=_i(Qe.seed*131+t*977+(e>0?5:2)),i=n()<.1,s=n()<.2,r=e<0&&n()<.07,a=r?bs.big:s?bs.small:bs.car,o=e*6.95,c=(t+.5)*pp;return{type:"car",x:o,s:c,car:i?null:{x:o+(n()-.5)*.2,s:c+(n()-.5)*.4,yaw:e<0?Math.PI:0,kind:r?4:s?5:Math.floor(n()*4),paint:Math.floor(n()*12),...a}}}const Na=t=>t.toss?t.toss.s:t.free?t.free.s:Ni(t,H.D),dr=t=>(t.toss?t.toss.x:t.free?t.free.x:ks(t,H.D,Qe.v))+t.jolt,Qr=(t,e)=>Array.from({length:t},()=>{const n=e();return n.visible=!1,vt.add(n),n}),pi={works:Qr(8,JE),ramp:Qr(3,ZE),boost:Qr(3,aT),cargo:Qr(6,iT),container:Qr(2,QE),police:Qr(6,()=>{const t=Ur();return t.userData.dim(.3),t}),rollers:Qr(7,()=>{const t=Ur();return t.userData.dim(.22),t})},cl={},Dl=oT(60);vt.add(Dl);const R2=(t,e)=>new Cr(new pr(1,1).rotateX(-Math.PI/2),new Yt({transparent:!0,depthWrite:!1,fog:!1,map:$n(64,64,n=>{const i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,t),i.addColorStop(.3,e),i.addColorStop(.46,e+"aa"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,64,64)})}),24),ma=R2("#fff0b0","#ff9a00");ma.frustumCulled=!1;ma.renderOrder=5;vt.add(ma);const ga=R2("#ffd0c0","#ff1a08");ga.frustumCulled=!1;ga.renderOrder=5;vt.add(ga);const qp=t=>t.r0===void 0?t.r:(Ni(t,H.D+.2)-Ni(t,H.D))*5,Yp=ei(new kr({transparent:!0,depthWrite:!1,map:$n(256,96,t=>{for(let e=0;e<3;e++)for(let n=0;n<8;n++)t.fillStyle=(n+e)%2?"#f6f4ee":"#23263a",t.fillRect(n*32,e*32,32,32)})}),8.4,3.2,0,.034,0);Yp.renderOrder=1;vt.add(Yp);const Vf={size:.86,far:38,near:28};let b1=0;function o5(t){let e=1-_t.smoothstep(t.m-H.D,Vf.near,Vf.far);if(!t.y)for(const n of H.list){if(n.type==="boost"||n.type==="ramp"||n.toss||Math.abs(n.m-H.D)>160)continue;const i=Math.abs(Na(n)-t.m)-n.l;i<2.4&&Math.abs(dr(n)-t.x)<n.w+.75&&(e*=_t.smoothstep(i,.7,2.4))}return e*Vf.size}function C2(){var c,l;if(b1=_t.degToRad(Tn.aspect<1?du.tall:du.wide)+(Rt?0:.65*Math.sin(Dt*3)),!H||!Ls)return;const t=Math.floor(Un/pp);if(ea.at!==t){ea.at=t,ea.list=[];for(let f=t-5;f<t+14;f++)ea.list.push(M1(f,-1),M1(f,1));for(const f of H.list)if(f.kerb){const u=Ni(f,f.db-20),h=f.lane?1:-1;for(const d of ea.list)Math.sign(d.x)===h&&d.s>u-5.6&&d.s<u+13&&(d.car=null)}}ll.length=0;for(const f of ea.list)f.s>_l.seen.from&&f.s<_l.seen.to&&ll.push(f);let e=0,n=0,i=0;for(const f in pi)cl[f]=0;const s=H.D,r=Qe.v,a=Rt||Dt*2.6%1<.55;Xx().opacity=Rt?.95:.75+.25*Math.sin(Dt*12);const o=(f,u,h,d,p,x)=>u>23?u:(kt.position.set(h,d,-p),kt.rotation.set(.7,0,0),kt.scale.setScalar(x),kt.updateMatrix(),f.setMatrixAt(u,kt.matrix),u+1);for(let f=0;f<H.list.length;f++){const u=H.list[f],h=Na(u.off>s?H.list[f+u.truck]:u);if(h<Un-30||h>Un+88||h<_l.seen.from-4||h>_l.seen.to+4)continue;const d=dr(u);if(pi[u.type]){const m=pi[u.type][cl[u.type]++];if(!m)continue;if(m.visible=!0,m.position.set(d,0,-h),m.rotation.set(0,0,0),u.toss){m.position.y=u.toss.y,m.rotation.set(u.toss.roll*.6,-u.toss.yaw,u.toss.roll);continue}u.type==="police"?(m.rotation.y=u.lane?1.95:1.2,m.userData.flash(Rt?!!u.lane:(Dt*1.7+u.lane*.5)%1<.5)):u.type==="cargo"&&l5(m,u,H.list[f+u.truck]);continue}if(u.cop&&cl.rollers<pi.rollers.length){const m=pi.rollers[cl.rollers++],g=u.toss;m.visible=!0,m.position.set(d,g?g.y:0,-h),m.rotation.set(g?g.roll*.6:0,-(g?g.yaw:u.free?u.free.yaw:0),g?g.roll:0),m.userData.flash(Rt?!!u.lane:(Dt*1.7+u.id*.37)%1<.5);continue}const p=u.show.car,x=u.cs===void 0||u.free?0:Math.atan2(ks(u,s+1)-ks(u,s),Math.max(.35,qp(u)));if(p.x=d+(qe&&!u.free?Math.sign(d)*.95*_t.smoothstep(s-h,4.5,9):0),p.s=h,p.y=((c=u.toss)==null?void 0:c.y)||0,p.roll=((l=u.toss)==null?void 0:l.roll)||0,u.toss){p.x=d,p.yaw=u.toss.yaw,ll.push(u.show);continue}if(p.yaw=u.free?u.free.yaw:x*.8+u.jolt*.12,ll.push(u.show),!u.free){if(u.cs!==void 0&&a&&s>u.sg&&s<u.ce){const m=u.kerb?u.lane?-1:1:u.to>u.lane?1:-1;for(const g of[-1,1])e=o(ma,e,d+m*1.02,1.05,h+g*u.l*.92,2.1)}if(u.r0&&s>u.db-.4*r)for(const m of[-1,1])n=o(ga,n,d+m*.62,.95,h-u.l*1.02,2)}}for(const f in pi)for(let u=cl[f];u<pi[f].length;u++)pi[f][u].visible=!1;for(let f=H.coinAt;f<H.coins.length&&i<60;f++){const u=H.coins[f];if(u.m>s+Vf.far)break;if(u.got)continue;const h=o5(u);h<.05||(kt.position.set(u.x,.8+u.y,-u.m),kt.rotation.set(0,b1,0),kt.scale.setScalar(h),kt.updateMatrix(),Dl.setMatrixAt(i++,kt.matrix))}Dl.count=i,ma.count=e,ga.count=n,Dl.instanceMatrix.needsUpdate=ma.instanceMatrix.needsUpdate=ga.instanceMatrix.needsUpdate=!0,Ls.set(ll)}function l5(t,e,n){const i=H.D,s=Qe.v,r=Pi,a=(i-e.off)/s,o=(e.nth?-.42:.3)*(e.lane?1:-1),c=e.nth?.16:-.1,l=r.bed[e.nth||0];if(a<0){const M=dr(n),b=Rt?0:_t.smoothstep(a,-1.5,-.2),T=Math.sin(Dt*16+(e.nth||0)*2)*b;t.position.set(M+T*.09,ou+Math.abs(T)*.05,-(Na(n)-l)),t.rotation.set(0,o*.25*b,T*.12);return}if(i>=e.drop){t.position.x+=c,t.rotation.y=o;return}const f=e.m-Mp(s),u=r.quick*s,h=Math.min(1,a/r.fall),d=Math.min(Math.max(0,a-r.fall),r.slide),p=d/r.slide,x=Xt(e.lane)+c*Math.min(1,a/(r.fall+r.slide)),m=f+u*(Math.min(a,r.fall)+d-d*d/(2*r.slide)),g=h<1?ou*(1-h*h)+Math.sin(h*Math.PI)*.5:Rt?0:p<.56?Math.sin(p/.56*Math.PI)*.62:p<1?Math.sin((p-.56)/.44*Math.PI)*.17:0;t.position.set(x,g,-m);const _=Rt?1:h<1?.55*h*h:.55+.45*Math.min(1,p/.56);t.rotation.set(-_*Math.PI,o*Math.min(1,a/(r.fall+r.slide)),h<1||p>=1?0:Math.sin(p*9)*.12*(1-p)),_>0&&(t.position.y+=.62*(1-Math.cos(_*Math.PI))),t.position.z+=.62*Math.sin(_*Math.PI),e.free&&(t.position.y=0,t.rotation.set(0,o,0))}function c5(t){const e=t.m-Mp(Qe.v)+Pi.quick*Qe.v*Pi.fall,n=Xt(t.lane);$e("box",t.nth),It(9,{x:n,y:.25,z:-e,out:2.6,up:1.1,g:-1,life:.55,size:.5,grow:!0,color:"#e9dcc6"}),Rt||It(5,{x:n,y:.5,z:-e,out:2.4,up:3.2,g:-11,life:.6,size:.16,color:"#c98a45"})}function Kp(){if(qe){vt.remove(qe.model);for(const t of qe.mates||[])vt.remove(t.m)}qe=null}let js=0,Wf=0,bl=!1,I0=-9,$f=1;function f5(t){const e=Ie==="drive"&&!H.hot?Math.max(_t.clamp((9-H.gap)/4,0,1),H.sprint*.55):0;if(js+=(e-js)*(1-Math.exp(-t*6)),Ie!=="drive"){bl=!1;return}Wf-=t,js>.12&&Wf<=0&&($e("heart",.4+.6*js),Wf=.95-.5*js),H.gap<7.5?bl=!0:bl&&H.gap>12.5&&(bl=!1,!H.sprinting&&(Qt||$t>Qx)&&(dn(Pe("sShook"),"best"),$e("good")))}function Jp(){qe.model.position.set(qe.x,qe.y||0,-qe.s),qe.model.rotation.set(qe.nose||0,-(qe.lean||0),0)}function u5(t){if(!qe)return;const e=qe.x,n=js*Math.max(0,Math.sin(Dt*4.2))**3*Math.max(0,Math.min(3,H.gap-4.6));qe.s+=(q.s-H.gap+n-qe.s)*Math.min(1,t*(6+6*js));let i=1/0,s=1/0;for(const c of H.list){const l=Na(c)-qe.s;if(l<-5.5||l>15)continue;const f=dr(c);f<.9&&(i=Math.min(i,Math.abs(l))),f>-.9&&(s=Math.min(s,Math.abs(l)))}const r=[i===1/0,s===1/0],a=H.list.find(c=>c.type==="ramp"&&c.done&&qe.s>c.m-24&&qe.s<c.m+c.l+c.fly),o=a?a.lane?ns:-2.1:r[0]&&r[1]?H.lane?ns:-2.1:0;if(qe.x+=_t.clamp(o-qe.x,-13*t,13*t)*.85,qe.lean=_t.lerp(qe.lean,_t.clamp((qe.x-e)/t/Math.max(8,q.speed),-.35,.35),Math.min(1,t*12)),qe.y=qe.nose=0,a){const c=a.m+a.l,l=(qe.s-c)/a.fly;l>=0?(qe.y=yp(l),qe.nose=.18-.32*l):qe.s>c-5.2&&(qe.y=wa.lip*(1+(qe.s-c)/5.2),qe.nose=.18)}Jp();for(const c of qe.mates){if(H.D<(Qt?Dn.crowd:Qe.goal)*c.from)continue;c.rel+=(-c.back-c.rel)*Math.min(1,t*1.4);const l=qe.s+c.rel,f=_t.clamp((r[0]&&r[1]?-Math.sign(o||1):Math.sign(c.x))*(r[0]&&r[1]?ns:.6),-2.1,ns);c.x+=_t.clamp(f-c.x,-7*t,7*t),c.m.visible=l>Un-32,c.m.position.set(c.x,0,-l),c.m.userData.flash(Rt||(Dt*2.1+c.back)%1<.5)}}function ch(t,e){const n=Math.sign(t.x-q.x)||Math.sign(t.x)||1,i=.8+Math.random()*.4;return Object.assign(t,{y:.05,roll:0,left:2.2},e==="smash"?{vx:n*8*i,vy:9.5*i,vs:q.speed*1.22,w:n*4*i,wr:-n*6*i}:e==="hurt"?{vx:0,vy:0,vs:q.speed*(H.over?.15:.55),w:n*.5,wr:0}:e==="cop"?{vx:Math.sign(t.x)*1.4,vy:0,vs:q.speed*.6,w:Math.sign(t.x)*1.5,wr:0}:{vx:Math.sign(t.x)*3.4*i,vy:1.7,vs:q.speed*.94,w:-Math.sign(t.x)*2.7,wr:0}),Gu.push(t),t}function d5(){for(const t of Gu)if(!(t.left<=0)){if(t.left-=Ze,t.vy-=24*Ze,t.x+=t.vx*Ze,t.y+=t.vy*Ze,t.s+=t.vs*Ze,t.yaw+=t.w*Ze,t.roll+=t.wr*Ze,t.y<0){if(t.y=0,t.vy<-3)t.vy*=-.38,t.vx*=.75;else{t.vy=0;const e=Math.exp(-Ze*4);t.vs*=e,t.w*=e,t.vx*=e}t.wr*=.6,t.vy||(t.roll+=(Math.round(t.roll/6.283)*6.283-t.roll)*Ze*9)}Math.abs(t.x)>9.5&&(t.vx*=-.3),Us(.06)&&It(1,{x:t.x,y:t.y+.7,z:-t.s,out:.6,up:1.4,g:0,life:.9,size:.34,grow:!0,color:"#ffffff"})}}function xa(t,e){It(e,{x:t.x,y:.9,z:-t.s,out:7,up:7,g:-18,life:.8,size:.13,vz:-q.speed*.8,color:["#ffffff","#ffd23f","#5a6078",...xi.fever.bits]}),It(4,{x:t.x,y:.7,z:-t.s,out:2,up:1.6,g:0,life:.7,size:.5,grow:!0,vz:-q.speed*.6,color:"#ffffff"})}const N0=t=>{if(!Dr[t]){const e=Ur(),n=Wx(),i=new In;e.userData.dim(.5),n.userData.dim(.5),i.add(e,n),i.userData={set:s=>{e.visible=!s,n.visible=s},flash:s=>{e.userData.flash(s),n.userData.flash(s)}},i.visible=!1,vt.add(i),Dr[t]=i}return Dr[t]};function h5(){const t=H.D,e=Qe.v;for(const s of H.list)s.flung&&!s.toss&&(s.toss=ch({x:ks(s,t),s:Ni(s,t),yaw:0},s.flung),s.jolt=0,xa(s.toss,s.flung==="smash"?16:20));for(const s of H.rams)s.off||(!s.told&&s.aimed&&t>s.at-1.5*e&&(s.told=!0,$e("ram"),un&&un.ram<ko.ram&&!H.hot&&dn(Pe("sBehind"),"warn")),s.done&&!s.toss&&(s.toss=ch({x:s.x??Xt(s.lane),s:t+ev(s,t,e),yaw:0},s.struck?H.hot?"smash":"hurt":"cop")),s.toss&&!s.hurt&&(s.hurt=!0,xa(s.toss,14)));if(Aa.visible&&!E0&&t>cr&&(E0=!0,dn(Pe("sBest"),"best"),$e("good")),H.lit){if(xf-=Ze,xf<=0){const s=H.beam.meter;xf=.26-.19*s,$e("seen",s)}}else xf=0;for(const s of H.list)s.type==="cargo"&&!s.spilt&&t>=s.off+Pi.fall*e&&(s.spilt=!0,t<s.m&&c5(s));for(const s of H.drops)!s.thunk&&t>=s.m&&(s.thunk=!0,H.hot&&s.hit?(s.toss=ch({x:Xt(s.lane),s:s.m,yaw:0},"smash"),xa(s.toss,24)):L2(Xt(s.lane),s.m));H.finale&&!Eu&&t>P2()&&(Eu=!0,dn(Pe({searchlight:"sLight",airdrop:"sAir",truck:"sTruck",roadblock:"sBlock"}[H.finale]),"warn"),$e("ram")),jl+=((H.hot?1:0)-jl)*Ze*(H.hot?14:7);const n=H.hot>0;if(Us(Rt?0:n?.55:.2)){const s=n?xi.fever.bits:xi.trail.colors;It(1,{x:q.x+(Math.random()-.5)*1.3,y:.5+H.y,z:-q.s+2.1,out:.5,up:n?2.4:xi.trail.up||.8,g:n?0:-2,life:n?.55:.5,size:(n?1.5:1.15)*xi.trail.size,vz:-q.speed*(n?.25:.42),color:s[Math.floor(Math.random()*s.length)]})}}const P2=()=>{var t,e;return H.finale==="searchlight"?((t=H.beam)==null?void 0:t.from)??Qe.goal*gt.light.from:H.finale==="airdrop"&&H.drops.length?H.drops[0].lock-1.8*Qe.v:(((e=H.part)==null?void 0:e.from)||0)+Qe.v*1.3};let ta=9;function L2(t,e){$e("thunk"),tn=Math.max(tn,.42),It(22,{x:t,y:.3,z:-e,out:7,up:2,g:-3,life:.7,size:.46,grow:!0,spread:1.6,color:["#ffffff","#e9e2d2"]}),rr(t,e,16)}const p5=.5,y1=new Oi(0,0,0,"ZXY"),S1=new ls;let aa=hv(),fh=0;const vf=(t,e)=>{var n;(n=t.userData).size||(n.size=t.scale.clone()),t.scale.copy(t.userData.size).multiplyScalar(e)};function m5(t,e,n){const i=H.D,s=Qe.v;let r=0,a=0;ua.visible=ws.visible=!1;for(const o of pi.container)o.visible=!1;for(const o of H.drops){if(i<o.lock-2*s||o.m<Un-32&&!o.toss||r>=pi.container.length)continue;const c=pi.container[r],l=Xt(o.lane??0),f=aa,u=o.m-p5*s,h=_t.clamp((i-u)/(o.m-u),0,1);if(vf(c,1),o.toss){if(o.toss.s<Un-32)continue;r++,c.visible=!0,c.position.set(o.toss.x,o.toss.y,-o.toss.s),c.rotation.set(o.toss.roll*.6,-o.toss.yaw,o.toss.roll);continue}if(r++,c.visible=!0,(Pt==null?void 0:Pt.crush)===o){c.position.set(q.x,.62,-q.s),c.rotation.set(0,.16,.07);continue}if(i<u){const d=1-(1-_t.clamp((i-o.lock+2*s)/(.45*s),0,1))**3,p=l0*(.25+.75*d);vf(c,.3+.7*d),y1.set(Rt?0:f.nod,.35,Rt?0:f.swing),ws.quaternion.setFromEuler(y1),ws.position.set(t,e-1.2,-n),ws.scale.set(1,p/l0,1),ws.visible=!0,c.quaternion.copy(ws.quaternion),c.position.set(0,-p-jE*(.3+.7*d),0).applyQuaternion(c.quaternion).add(ws.position),o.from={x:c.position.x,y:c.position.y,s:-c.position.z,turn:c.quaternion.clone()}}else if(h<1){o.free||(o.free=!0,kT(aa));const d=o.from||(o.from={x:l,y:5,s:o.m,turn:S1});c.position.set(d.x+(l-d.x)*_t.smoothstep(h,0,.8),d.y*(1-h*h),-(d.s+(o.m-d.s)*h)),c.quaternion.slerpQuaternions(d.turn,S1,_t.smoothstep(h,0,.85))}else{const d=(i-o.m)/s;c.position.set(l,Rt?0:Math.abs(Math.sin(d*14))*.35*Math.exp(-d*8),-o.m),c.rotation.set(0,0,0)}if(o.lane!==null&&h<1&&Ie==="drive"){const d=_t.clamp((i-o.lock)/(o.m-o.lock),0,1),{frame:p,shade:x}=ua.userData;ua.visible=!0,ua.position.set(l,0,-o.m);const m=1+.5*Math.max(0,1-d*5),g=.35+.65*d;vf(p,m),p.material.opacity=Rt?.9:.72+.28*Math.sin(Dt*(14+22*d)),vf(x,g),x.material.opacity=.15+.5*d,H.lane===o.lane&&!H.hot&&(a=.6+.4*d)}}a&&(as.visible=!0,as.position.set(Xt(H.lane),.055,-(i+4)),as.material.opacity=a*(Rt?.35:.26+.18*Math.sin(Dt*24)))}let w1=-1;function g5(){const t=j("seen"),e=!!(H!=null&&H.beam)&&Ie==="drive"&&H.beam.meter>.015;if(t.hidden===e&&(t.hidden=!e),!e)return;const n=N2.set(q.x,0,-q.s+3.6).project(Tn);t.style.left=`${(n.x+1)/2*innerWidth}px`,t.style.top=`${(1-n.y)/2*innerHeight}px`;const i=Math.round(H.beam.meter*100);i!==w1&&(w1=i,j("sfill").style.transform=`scaleX(${i/100})`,t.setAttribute("aria-valuenow",i),t.className=H.beam.meter>gt.light.alarm?"hot":"")}function x5(t){if(sr&&(sr.visible=jl>.03,sr.visible)){const B=H!=null&&H.hot&&H.hot<1?.75+.25*Math.sin(Dt*30):1;sr.userData.burn(nr.value,jl*B)}let e=0,n=0;if(H&&Ie!=="menu"){const B=H.D,G=Qe.v,Z=w2();for(const X of H.rams){const R=X.toss;if(X.off||!X.aimed||(X.in=Math.min(1,(X.in||0)+t*1.2),!R&&(B<X.at-1.9*G||B>X.end+G)||R&&R.s<Un-32))continue;const U=N0(e++),V=R?R.s:B+ev(X,B,G)-16*(1-X.in)**2,ne=_t.smoothstep(V-B,-11.5,-5.5);R||(X.x=Xt(X.lane)*ne),U.userData.set(Z),U.visible=!0,U.position.set(R?R.x:X.x,R?R.y:0,-V),U.rotation.set(R?R.roll*.6:0,R?-R.yaw:0,R?R.roll:0),U.userData.flash(Rt||Dt*4%1<.5),!R&&!H.hot&&Ie==="drive"&&(n=_t.smoothstep(B,X.at-1.3*G,X.at-.8*G),as.position.set(Xt(X.lane),.055,-(B-4.5)))}}for(let B=e;B<Dr.length;B++)Dr[B].visible=!1;as.visible=n>.02,as.material.opacity=n*(Rt?.35:.24+.2*Math.sin(Dt*22));const i=!!H&&x2()&&["drive","won","busted","over"].includes(Ie),s=H==null?void 0:H.beam;if(ec.visible=i&&!!s,on&&(on.visible=i),YA(i&&["drive","busted"].includes(Ie)?.7:0),g5(),!i&&Qt&&Ie==="drive"&&on&&ta<1.6&&(ta+=t,on.visible=!0,on.position.x-=ta*30*t,on.position.y+=ta*15*t,on.position.z-=q.speed*t,on.userData.spin(Rt?.4:nr.value*26)),!i)return;const r=ta>0;ta=0,on||(on=$x(),vt.add(on));const a=Qe.v,o=Ie==="busted"||Ie==="over",c=Ie==="won"?Dt:0,l=_t.clamp((P2()+.2*a-H.D)/(1.5*a),0,1),f=q.x,u=H.drops.find(B=>H.D<B.m),h=u&&u.lane!==null?Xt(u.lane):f,d=u&&H.D<u.lock-2*a?1:0,p=s?o?f:s.x:h,x=(o?q.s:H.D)+(s&&!o?s.ahead:0),m=s?-5.5+p*.45:-3.4+p*.7-d*1.5,g=-l*l*26-c*c*16;r&&(aa=hv(m),fh=g),zT(aa,m,t,{keen:!s&&(u==null?void 0:u.lane)!==null&&!!u,extra:t>0?(g-fh)/t:0}),fh=g;const _=aa.x+g,M=8.6+aa.lift+Math.sin(nr.value*1.7)*.35+c*c*7+l*l*6,b=x+(s?5:10)+c*14;if(on.position.set(_,M,-b),on.rotation.set(-.12,.35+c*.8,.06+(Rt?0:aa.bank),"ZXY"),on.userData.spin(Rt?.4:nr.value*26),!s){m5(_,M,b);return}const{ray:T,spot:S}=ec.userData,v=s.meter,y=s.rest<=0,P=v5.lerpColors(_5,M5,_t.smoothstep(v,0,gt.light.alarm)),A=(c?Math.max(0,1-c*2):1-l)*(y||o?1:.55);S.position.set(p,.1,-x),S.material.color.copy(P),S.material.opacity=A*.95,T.material.color.copy(P),T.material.opacity=A*(.3+.16*v),T.position.set(_,M-1,-b);const D=p-_,L=.1-(M-1),O=-x+b,F=Math.hypot(D,L,O);T.scale.set(1,F,1),T.quaternion.setFromUnitVectors(b5,y5.set(D/F,L/F,O/F));const W=Pt==null?void 0:Pt.shot;if(di.visible=!!W&&Dt<W,di.visible){const B=Dt/W;di.position.set(_+(q.x-_)*B,M-1+(.8-M+1)*B,-(b+(q.s-b)*B)),di.lookAt(di.position.x*2-q.x,di.position.y*2-.8,di.position.z*2+q.s),It(2,{x:di.position.x,y:di.position.y,z:di.position.z,out:.6,up:.5,g:0,life:.4,size:.3,grow:!0,dye:!0,color:["#ffffff","#ffb347"]})}}const v5=new ke,_5=new ke("#fff0a0"),M5=new ke("#ff3b3b"),b5=new I(0,-1,0),y5=new I,D2=()=>H.D<cr?cr:(Math.floor(H.D/Dn.mark)+1)*Dn.mark;let Es=0;function S5(){Es=Qt?D2():Qe.goal,j("hud").classList.toggle("free",Qt),j("hud").classList.toggle("first",$t===1&&!Qt),j("gflag").innerHTML=Ps(Qe.place.flag),j("goal").textContent=`/ ${Hn(Es)} ${Pe("m")}`,j("bar").setAttribute("aria-valuemax",Es),U0=O0=-1,Ir=f0(H),j("aneed").textContent=Ir.need,j("aword").textContent=Pe(Ir.kind),I2()}const w5=[...document.querySelectorAll("#rim > *")].map(t=>[...t.children]);function E5(t){const e=[innerWidth,innerHeight,innerWidth,innerHeight];let n=(1-Math.min(1,t))*2*(innerWidth+innerHeight);e.forEach((i,s)=>{const r=Math.max(0,Math.min(1,1-n/i));n-=i;for(const a of w5)a[s].style.transform=s%2?`scaleY(${r})`:`scaleX(${r})`})}let U0=-1,O0=-1,Ir={kind:"coins",need:0};function I2(){const t=Math.min(Qe.goal,Math.floor(H.D));t!==U0&&(U0=t,j("got").textContent=Hn(t),Qt&&t>=Es&&(Es=D2(),j("goal").textContent=`/ ${Hn(Es)} ${Pe("m")}`,j("bar").setAttribute("aria-valuemax",Es)),j("fill").style.transform=`translateX(${(t/Es-1)*100}%)`,j("dot").style.transform=`translateX(${t/Es*100}%)`,j("dot").hidden=t>=Es,t%25===0&&j("bar").setAttribute("aria-valuenow",t));const e=_p(H,Ir.kind);e!==O0&&(O0=e,j("ahave").textContent=Math.min(e,Ir.need),j("acoins").className=e>=Ir.need?"done":"");const n=H.bumps||H.over&&H.over!=="won"?"lost":H.over==="won"?"done":"";j("aclean").className!==n&&(j("aclean").className=n);const i=H.over==="won"?"disc there":H.sprinting&&!H.over?"disc near":"disc";j("gflag").className!==i&&(j("gflag").className=i),document.body.classList.toggle("ebb",H.hot>0&&H.hot<1.3),H.hot&&E5(H.hot/gt.fever.secs)}const N2=new I;function F0(t,e){const n=N2.set(q.x,2.6,-q.s).project(Tn),i=j("plus");i.className="",i.textContent=`+${t}`,i.style.setProperty("--k",e),i.style.left=`${(n.x+1)/2*innerWidth}px`,i.style.top=`${(1-n.y)/2*innerHeight}px`,i.offsetWidth,i.className="go"}let nc=0,U2=0;function O2(t,e=innerWidth*.94){t.style.fontSize="";const n=Math.max(t.offsetWidth,t.scrollWidth);n>e&&(t.style.fontSize=`${Math.floor(parseFloat(getComputedStyle(t).fontSize)*(e/n)*10)/10}px`)}const F2=()=>{for(const t of["ctitle","aname","dcheer","anew"])j(t).offsetWidth&&O2(j(t));po(j("dnext"),!0),po(j("play")),po(j("utitle"))};function T5(){const t=document.querySelector(".gauge").getBoundingClientRect();return j("say").style.top=t.height?`${t.bottom+12}px`:"",innerWidth*.94}const A5=2,E1=t=>`<b aria-label="${t}">${[...t].map((e,n)=>`<i aria-hidden="true" style="--i:${n}">${e===" "?"&nbsp;":e}</i>`).join("")}</b>`;let T1=!1;function dn(t,e="fine",n="",i=!1){if(T1&&nc>.5&&!["warn","bad","good"].includes(e)||(T1=i,(un==null?void 0:un.on)==="ram"&&!H.hot&&!H.over&&t!==Pe("sBehind")))return;const s=j("say").firstElementChild;s.className="",s.offsetWidth,n&&(e+=i?" two first":" two"),s.innerHTML=E1(t)+(n?E1(n):""),s.className=e;const r=T5();for(const a of s.children)O2(a,r);s.className=`go ${e}`,U2=performance.now(),nc=i?5:n?3.2:2}const Zp=()=>{nc=0,j("say").firstElementChild.className=""},B2=t=>$e("coin",t);function ic(t){me.shells+=t,me.lifetime+=t}const rr=(t,e,n)=>It(n,{x:t,y:.6,z:-e,out:6,up:5,g:-18,life:.6,size:.09,color:["#ffd98a","#ffb347","#fff6dc"],vz:-q.speed*.6});function R5(t){const{type:e,e:n}=t;if(e==="sprint"&&(dn(Pe("sSprint"),"fire"),$e("sprint"),tn=Math.max(tn,.22),It(18,{x:q.x,y:.4,z:-q.s+1.6,out:2.4,up:1.6,g:0,life:.6,size:.36,grow:!0,vz:-q.speed*.3,color:"#ffffff"})),e==="close"&&(ic(t.pays),t.hair&&H.time-I0>10&&(I0=H.time,Os=Math.max(Os,.24),$e("hair")),zs(me.shells),$e("near",t.chain),P5(n),n.jolt=(Math.sign(dr(n)-q.x)||1)*.5,t.chain%2&&$e("honk",n.id),F0(t.pays,fv(t.chain)),t.chain%4===0&&!H.hot&&(vu(xi.horn),dn(Pe("sClose"),"best"))),e==="saved"&&(tn=.45,rr(q.x,q.s+1.8,26),$e("slam"),dn(Pe("sHit"),"warn")),e==="bump"){const i=Math.sign(dr(n)-q.x)||1;n.r&&(n.jolt=i*.42),tn=.35,rr(q.x+i,q.s+.5,22),$e("scrape"),dn(Pe("sHit"),"warn")}e==="boost"&&($e("boost"),It(14,{x:q.x,y:.4,z:-q.s+1.4,out:2,up:1.4,g:0,life:.5,size:.24,grow:!0,color:["#7fe6ff","#ffffff"]})),e==="smash"&&(tn=Math.max(tn,.22),$e("smash",H.smashed)),e==="fever"&&($e("fever"),vu(xi.horn),xu(!0),document.body.classList.add("hot"),me.fevers++,Hs(),dn(Pe("sFever"),"fire",me.fevers<=A5&&Pe("sAll"),me.fevers===1),tn=.2,It(30,{x:q.x,y:.8,z:-q.s,out:7,up:4,g:-6,life:.7,size:.2,vz:-q.speed*.7,color:xi.fever.bits})),e==="cool"&&($e("cool"),xu(!1),document.body.classList.remove("hot"),It(8,{x:q.x,y:.6,z:-q.s+1.6,out:1.4,up:1.4,g:0,life:.7,size:.34,grow:!0,vz:-q.speed*.6,color:"#ffffff"})),e==="dodge"&&(D0(),$e("smash",2),tn=Math.max(tn,[.1,.18,.28][t.grade]),t.grade&&dn(Pe(t.grade>1?"sPerfect":"sNice"),"best"),t.grade===1&&$e("good"),t.grade>1&&($e("whoosh"),Os=.34)),e==="rammed"&&($e("slam"),tn=.45,rr(q.x,q.s-1.8,24),dn(Pe("sRam"),"warn"),co=1,xa({x:q.x,s:q.s-2},18)),e==="locked"&&($e("locked"),!H.hot&&H.drops[0]===t.drop&&dn(Pe("sMove"),"warn")),e==="missed"&&(t.pays&&(ic(t.pays),zs(me.shells),F0(t.pays,1)),t.grade&&(dn(Pe(t.grade>1?"sPerfect":"sNice"),"best"),$e(t.grade>1?"whoosh":"good")),t.grade>1&&(Os=.34)),e==="alarm"&&(dn(Pe("sOut"),"warn"),$e("ram"),tn=Math.max(tn,.12)),e==="lost"&&(dn(Pe("sLost"),"best"),$e("good")),e==="crushed"&&I5(t.drop),e==="blasted"&&N5(),e==="wrecked"&&D5(),e==="jump"&&(D0(),$e("jump"),It(10,{x:q.x,y:1,z:-q.s+1,out:2,up:1.5,g:-4,life:.6,size:.26,grow:!0,color:"#ffffff"})),e==="land"&&($e("land"),tn=.3,Il=1,dn(Pe("sJump"),"best"),It(26,{x:q.x,y:.3,z:-q.s,out:6,up:1.6,g:-2,life:.7,size:.42,grow:!0,spread:1.4,vz:-q.speed*.4,color:["#ffffff","#e9e2d2"]}),rr(q.x,q.s-.8,14)),e==="crash"&&L5(n),e==="caught"&&(gc(),Pt={x:q.x,s:q.s+q.speed/5.5,roll:q.speed,siren:!1,cops:null},Pt.cops=xc(Pt.s),mc(Pe("sBusted")),$e("skid"),$e("radio")),e==="won"&&F5()}let co=0,Il=0,Tu=0;function C5(){const t=H.got+H.extra-Tu;Tu=H.got+H.extra,ic(t),zs(me.shells),$e("coin",H.got%12),It(5,{x:q.x,y:1+H.y,z:-q.s-1,out:2.6,up:3,g:-9,life:.4,size:.1,vz:-q.speed*.8,color:["#ffd23f","#fff3b0"]})}function P5(t){const e=(q.x+dr(t))/2,n=(q.s+Na(t))/2;Rt||It(9,{x:e,y:.9,z:-n,out:1.2,up:1.4,g:0,life:.32,size:.1,color:["#ffffff","#fff3c4"],vz:q.speed*.35,spread:1})}const oa={part:0,best:0,fresh:!1};function mc(t){z2();const e=Math.min(H.D,Qe.goal-1);Object.assign(oa,{part:Math.floor(e/Qe.goal*100),best:cr/Qe.goal*100,fresh:e>cr+1}),oa.metres=Math.floor(e),Qt?oa.fresh&&(me.endless=oa.metres):oa.fresh&&(me.best[$t]=Math.round(e)),Hs(),Ie="busted",Dt=0,Vu(),dn(t,"bad")}function gc(t){for(const e of H.list){const n=Na(e),i=dr(e),s=qp(e)*Qe.v;e.free={s:n,x:i,yaw:0,v:e===t?0:n>q.s-1?s:0,stop:n<=q.s-1?s:0},e.jolt=0}}function L5(t){gc(t);const e=t.free,n=q.speed*(1-t.r),i=Math.sign(q.x-e.x)||(t.id%2?1:-1),s=q.s+jn.l,r=!t.r;q.yaw+=i*.1,Pt={x:q.x,s,e:r?null:t,mvx:i*1.6,mvs:r?2.5:t.r*Qe.v*.8,mw:i*1.5,os:t.r*Qe.v+n*.45,ox:-i*.9,ow:-i*.8,siren:!1,cops:xc(q.s+2.5)},mc(Pe("sCrashed")),tn=Math.min(.9,.3+n*.035),$e("crash"),$e("glass"),It(26,{x:q.x,y:.9,z:-s,out:7,up:6,g:-18,life:.9,size:.09,color:["#cfe3ea","#20262b","#e9edf0","#b8bdc2"]}),It(5,{x:q.x,y:.7,z:-s,out:1,up:1.2,g:0,life:1.5,size:.8,grow:!0,color:"#fff"}),r&&It(12,{x:e.x,y:.8,z:-s,out:6,up:6,g:-16,life:.9,size:.15,color:["#d2601f","#e9e6dd","#b3271d","#8a7359"]}),rr(q.x,s,16)}function D5(){gc();const t=q.x<0?1:-1,e=8;Pt={x:q.x,s:q.s-jn.l,e:null,mvx:t*2.4,mvs:e,mw:t*6.5,siren:!1,cops:xc(q.s+e/4.2)},mc(Pe("sWrecked")),tn=.8,$e("crash"),$e("glass"),xa({x:q.x,s:q.s-2},28),rr(q.x,q.s-1.8,30),It(6,{x:q.x,y:.9,z:-q.s,out:1.4,up:1.6,g:0,life:1.6,size:.8,grow:!0,color:"#5a6078"})}function I5(t){gc();const e=9;Pt={x:q.x,s:q.s+e/5.5,roll:e,siren:!1,cops:null,crush:t,flat:!0},Pt.cops=xc(Pt.s),t.thunk=!0,mc(Pe("sCrushed")),tn=.85,L2(q.x,q.s),$e("glass"),xa({x:q.x,s:q.s},26)}function N5(){gc(),Pt={x:q.x,s:q.s+10,e:null,mvx:0,mvs:q.speed*.75,mw:0,siren:!1,cops:xc(q.s+8),shot:Rt?.02:.2},mc(Pe("sBlasted")),$e("hair")}function U5(t){t.boomed=!0,t.mvx=(q.x<0?1:-1)*3,t.mw=(q.x<0?1:-1)*5,t.mvs=14,tn=.9,$e("blast"),$e("glass"),xa({x:q.x,s:q.s},30),rr(q.x,q.s,30),It(34,{x:q.x,y:.9,z:-q.s,out:7,up:6,g:-4,life:.8,size:.75,grow:!0,dye:!0,color:["#ffd23f","#ff8a1c","#ff4b2b","#fff3b0"]}),It(12,{x:q.x,y:1.2,z:-q.s,out:3,up:4,g:0,life:1.6,size:.7,grow:!0,dye:!0,color:["#5a6078","#3b4058"]})}function k2(){if(Pt!=null&&Pt.cops)for(const t of Pt.cops)vt.remove(t.model);Pt=null}function xc(t){const e=q.x<0?-1:1,n=qe?qe.s:t-46,i=qe?qe.x:0;Kp();const s=[],r=(u,h)=>s.some(d=>Math.abs(d.s-h)<4.4&&Math.abs(d.x-u)<1.95);for(const u of H.list){if(u.toss)continue;const h=u.free,d=h.s+h.stop/6;u.type!=="boost"&&!h.v&&d<t+2&&u!==(Pt==null?void 0:Pt.e)&&s.push({s:d,x:h.stop?Math.sign(h.x)*3.15:h.x})}for(const{toss:u}of H.rams)u&&Math.abs(u.s-q.s)<14&&s.push({s:u.s-1.8,x:u.x},{s:u.s+2,x:u.x});const a=(u,h)=>{for(let d=0;d<12;d++)for(const p of[u,u*.4,-u*.6])if(!r(p,h-d))return s.push({s:h-d,x:p}),{x:p,s:h-d};return{x:u,s:h}},o=a(q.x-e*1.2,t-6.8),c=a(-e*1.6,o.s-5.4),l=u=>!H.list.some(h=>{if(h.type==="boost"||h.toss)return!1;const d=h.free.s-t;return d>0&&d<55&&Math.abs(h.free.x-u)<2.4}),f=[-e*2.6,e*2.6].find(l);return[{...o,from:n,fromX:i,yaw:e*.42,wait:0},{...c,from:t-62,fromX:0,yaw:-e*.3,wait:.35},...f===void 0?[]:[{x:f,s:t+6.4,from:t+58,yaw:Math.PI+Math.sign(f)*.45,wait:.5}]].map(u=>{const h=Ur();return h.visible=!1,vt.add(h),{...u,model:h}})}function O5(){const t=Pt,e=Math.exp(-Ze*4.2);if(t.shot&&!t.boomed&&Dt>=t.shot&&U5(t),t.roll&&(q.s+=t.roll*Ze,t.roll*=Math.exp(-Ze*5.5)),t.mw!==void 0){if(q.x=_t.clamp(q.x+t.mvx*Ze,-3.4,3.4),q.s+=t.mvs*Ze,q.yaw+=t.mw*Ze,t.mvx*=e,t.mvs*=e,t.mw*=e,t.e){const i=t.e.free;i.s+=t.os*Ze,i.x=_t.clamp(i.x+t.ox*Ze,-3.2,3.2),i.yaw+=t.ow*Ze,t.os*=e,t.ox*=e,t.ow*=e}Dt<.7&&Us(.3)&&It(1,{x:q.x,y:.3,z:-q.s,out:1,up:1,g:0,life:.9,size:.34,grow:!0,color:"#fff"})}for(const i of H.list)i.free&&(i.free.s+=(i.free.v+i.free.stop)*Ze,i.free.stop&&!i.kerb&&i!==t.e&&(i.free.x+=(Math.sign(i.free.x)*3.15-i.free.x)*Ze*5),i.free.stop*=Math.exp(-Ze*6));const n=t.boomed?Math.min(1,(Dt-t.shot)/.75):0;fn.position.set(q.x,Rt?0:Math.sin(n*Math.PI)*2.4,-q.s),fn.rotation.set(0,-q.yaw,Rt?0:-Math.sign(t.mw||1)*n*6.283),t.flat&&fn.scale.set(1.12,.45,1.06),t.boomed&&Us(.3)&&It(1,{x:q.x,y:1.1,z:-q.s,out:.6,up:2,g:0,life:1.3,size:.55,grow:!0,dye:!0,color:Math.random()<.35?"#ff8a1c":"#4a5068"}),Dt>.1&&!t.siren&&(t.siren=!0,Hu(!0)),t.e&&Us(.05)&&It(1,{x:t.x,y:.8,z:-t.s,out:.4,up:1.4,g:0,life:1.6,size:.6,grow:!0,color:"#fff"}),t.cops.forEach((i,s)=>{const r=_t.clamp((Dt-i.wait)/1.1,0,1);if(!r&&i.wait)return;const a=1-(1-r)**2.4,o=_t.smoothstep(r,.45,1),c=Math.abs(i.yaw)>2?Math.PI*Math.sign(i.yaw):0;i.model.visible=!0,i.model.position.set(i.fromX===void 0?i.x:i.fromX+(i.x-i.fromX)*a,0,-(i.from+(i.s-i.from)*a)),i.model.rotation.set(r<1?-.05*Math.sin(r*Math.PI):0,-(c+(i.yaw-c)*o),0),i.model.userData.flash(Rt?s%2===0:(Dt*1.7+s*.5)%1<.5)}),!t.told&&Dt>1.05&&(t.told=!0,t.mw!==void 0&&dn(Pe("sBusted"),"bad")),Dt>2.1&&j("card").hidden&&X2(!0)}const z2=()=>{xu(!1),document.body.classList.remove("hot","ebb"),Aa.visible=!1};let Tr=null,Nl=null,B0=!1,Xf=!1,Po=!1,cn=null,bo=null;const H2=()=>{Np(),Kl()};function F5(){Ie="won",Dt=0,D0(),Vu(),Os=.55;const t=p2($t),e=bT(H),n=$t>=me.level;Tr={before:t,now:t|e,run:e},Nl=BT(H,{first:n,fresh:iv(Tr.now&~t&6)}),ic(Nl.level+Nl.stars),me.stars[$t]=Tr.now,delete me.best[$t],z2(),cn=n?LE(me):cn!=null&&cn.won&&!me.owned.includes(cn.id)?{...cn,from:cn.to}:null,Xf=Qe.last&&!me.stamps.includes(Qe.place.id),Po=Qe.last&&(n||Po&&$t===me.level-1),Xf&&me.stamps.push(Qe.place.id),B0=Xf&&me.stamps.length===Or,me.level=Math.max(me.level,$t+1),Hs(),tc($t+1),B5(),bo={v:q.speed,cam:q.speed,cop:q.speed},H.lane=Math.round(H.p),$e("boost"),$e("perfect"),Bo(),dn(Pe("sWin"),"good"),It(16,{x:q.x,y:.4,z:-q.s+1.4,out:2.2,up:1.6,g:0,life:.8,size:.42,grow:!0,spread:1.2,color:"#ffffff"})}const G2=()=>Ie==="drive"||Ie==="won"&&!(bo!=null&&bo.shown);function B5(){for(const t of H.list)t.free={s:Na(t),x:dr(t),yaw:0,v:qp(t)*Qe.v,stop:0},t.jolt=0}function k5(){const t=bo;t.v=Math.min(120,t.v+(30+150*Dt)*Ze),t.cam*=Math.exp(-Ze*1.5),t.cop*=Math.exp(-Ze*3.2),q.speed=t.v,q.s+=t.v*Ze,j("done").hidden&&(Un+=t.cam*Ze),H.p=Math.max(0,Math.min(1,H.p+(H.lane?Ze:-Ze)/Fr)),q.x=H.x=ku(H.p),q.yaw*=R1(),Ln.roll*=R1(),Ln.pitch+=((Dt<.7?.11:0)-Ln.pitch)*Ze*12,fn.position.set(q.x,0,-q.s),fn.rotation.set(Ln.pitch,-q.yaw,Ln.roll),fn.visible=q.s-Un<95;for(const e of H.list)e.free.s+=e.free.v*Ze;qe&&(qe.s+=t.cop*Ze,qe.lean*=.97,Jp(),qe.model.visible=qe.s>Un-26),Dt<.4&&Us(.35)&&It(1,{x:q.x,y:.3,z:-q.s+1.3,out:1,up:1,g:0,life:.6,size:.3,grow:!0,color:"#ffffff"}),Dt>1.15&&j("done").hidden&&j("unlock").hidden&&z5()}let vc=0;const yr={first:250,gap:300,hit:170};let A1=0;function z5(){bo.shown=!0;const t=Qe.place,e=Al(me),n=cn||e&&{id:e.id,from:e.part};j("done").hidden=!1,Bo(.35,.3),j("done").classList.toggle("tour",B0),j("dtrip").innerHTML=LR(Qe,uc($t-Qe.part+Qe.size+1),Xf?`<span id="dstamp">${Cv(t,Lr.indexOf(t))}</span>`:Ps(t.flag),Math.min(Qe.size,me.level-1-$t+Qe.part),me.level===$t+1),j("dstars").innerHTML=PR(Tr.now,Tr.before,_p(H,Ir.kind),Ir),[1,2,4].forEach((o,c)=>Tr.now&o&&setTimeout(()=>{j("done").hidden||$e("star",c)},yr.first+c*yr.gap+yr.hit));const i=iv(Tr.run);Au(B0?Pe("all"):Pe("done",{n:$t}),"dcheer"),j("done").dataset.stars=i;const s=Nl.level+Nl.stars,r=++A1;if(zs(bu()?me.shells:me.shells-s),s&&!bu()&&setTimeout(()=>{if(r!==A1||j("done").hidden)return;const o=j("dstars").getBoundingClientRect();c2(o.left+o.width/2,o.top+o.height/2,s,me.shells,B2)},yr.first+3*yr.gap+250),sc=0,j("dnew").hidden=!n,n){const o=Ri.find(l=>l.id===n.id),c=qf=Qv(_n,o);Go(),_c(0),j("cdark").src=c.dark,j("cfull").src=c.full;for(const[l,f]of[["--ratio",c.ratio],["--mask",`url(${c.mask})`],["--x",`${c.x}%`],["--y",`${c.y}%`]])j("dcar").style.setProperty(l,f);V2(n.from),cn&&(sc=requestAnimationFrame(l=>H5(l+420)))}$e(me.music?"cheer":"win");const a=[1,2,4].flatMap((o,c)=>Tr.now&o?[(yr.first+c*yr.gap+yr.hit)/1e3]:[]);mR({beats:a,finale:i===3?1.75:0,on:()=>!j("done").hidden||!j("unlock").hidden,sound:(o,c)=>{!document.hidden&&!j("done").hidden&&$e(o,c)}}),j("nextLvl").textContent=Pe("lvl",{n:$t+1}),po(j("dnext"),!0),j("dnext").setAttribute("aria-label",`${Pe("continue")}: ${Pe("level",{n:$t+1})}`),vc=performance.now(),j("dnext").focus({preventScroll:!0})}let sc=0,qf={low:0,high:100};function V2(t){const e=qf.low+t/100*(qf.high-qf.low);j("dcar").style.setProperty("--up",`${t>=100?100:t?e:0}%`),j("cpct").textContent=`${Math.round(t)}%`}function H5(t){if(!cn||j("done").hidden)return;const{from:e,to:n,won:i}=cn,s=bu()?1:850;let r=0;const a=o=>{if(j("done").hidden||!cn)return;const c=_t.clamp((o-t)/s,0,1),l=e+(n-e)*(1-(1-c)**3);V2(l);const f=Math.floor(10*(l-e)/(n-e));if(f>r&&(r=f,$e("fill",f)),j("dcar").classList.toggle("busy",c>0&&c<1),c<1){sc=requestAnimationFrame(a);return}j("dcar").classList.add("pop"),setTimeout(()=>j("dcar").classList.remove("pop"),400),i&&setTimeout(W2,380)};sc=requestAnimationFrame(a)}function W2(){if(!(cn!=null&&cn.won)||Ie!=="won"||j("done").hidden)return;const t=Ri.find(e=>e.id===cn.id);cn.won=!1,cancelAnimationFrame(sc),Ho=!0,zs(me.shells),j("done").hidden=j("hud").hidden=!0,j("unlock").hidden=!1,po(j("utitle")),j("uname2").textContent=t.name,j("uname2").style.setProperty("--name",t.paint),j("uprice").textContent=Hn(t.price),j("ubuy").disabled=t.price>me.shells,j("ulater").disabled=!1,document.body.classList.remove("playing"),ir.show(t,!0),Bo(1.2),$e("unlock"),vc=performance.now(),j(j("ubuy").disabled?"ulater":"ubuy").focus({preventScroll:!0})}const Qp=()=>{const t=$t+1,e=Po?()=>$2(t):()=>pc(t);Fo(Oo,()=>dc(t,e))};let k0=0;function $2(t){Po=!1,Wp(t),E2(),j("hud").hidden=!0,Ie="arrive",k0=0,ar=!0;const{place:e,lap:n,stop:i}=Qe,s=n===1,r=(i-1)%Or===0,a=s?"newPlace":r?"tourNew":"tour",o=Op(e),[c,l]=xR(a,{n}),f=u=>`<b class="back">${u}</b><b class="front">${u}</b>`;j("atop").innerHTML=f(c),j("atop").hidden=!c,j("amain").innerHTML=f(l),j("anew").setAttribute("aria-label",`${c} ${l}`.trim()),Au(o,"awelcome"),j("awelcome").setAttribute("aria-label",Pe(s?"welcome":"welcomeBack",{to:r2(e)}));for(const[u,h]of[["anew",l],["aname",o]])j(u).classList.toggle("tall",new RegExp("\\p{Lu}\\p{M}","u").test(h.toLocaleUpperCase(document.documentElement.lang).normalize("NFD")));j("aflag").innerHTML=Ps(e.flag,!0),j("arrive").hidden=!1,$e("unlock"),setTimeout(()=>{Ie==="arrive"&&Bo(1)},650),vc=performance.now(),j("ago").focus({preventScroll:!0})}function Au(t,e="ctitle"){const n=i=>`<span class="${i}" aria-hidden="true">${[...t].map((s,r)=>`<i style="--i:${r}">${s}</i>`).join("")}</span>`;j(e).setAttribute("aria-label",t),j(e).innerHTML=n("back")+n("front"),requestAnimationFrame(F2)}function G5(){const{part:t,best:e,fresh:n}=oa,i=j("cfar");j("cflag").innerHTML=Ps(Qe.place.flag),i.classList.toggle("free",Qt),i.style.setProperty("--at",`${t}%`),i.classList.remove("go"),i.offsetWidth,i.classList.add("go"),j("cnote").textContent=Qt?n?Pe("newBest"):Pe("best",{n:cr}):t>=75?Pe("soClose"):n&&e>3?Pe("newBest"):"";const s=performance.now(),r=a=>{const o=bu()?1:_t.clamp((a-s-500)/800,0,1),c=1-(1-o)**3;j("cpart").innerHTML=`${Hn(Math.round(oa.metres*c))}${Qt?` ${Pe("m")}`:` <small>/ ${Hn(Qe.goal)} ${Pe("m")}</small>`}`,o<1&&!j("card").hidden&&requestAnimationFrame(r)};r(s)}function X2(t){j("card").hidden=!1,j("card").dataset.kind=t?"busted":"paused",j("cfar").hidden=!t,t?(Au(Pe("busted")),G5()):Au(Pe("paused")),j("cmain").innerHTML=`<span>${t?'<svg class="ico" aria-hidden="true"><use href="#i-retry"/></svg>'+Pe("again"):'<svg class="ico" aria-hidden="true"><use href="#i-play"/></svg>'+Pe("resume")}</span>`,t&&(Hu(!1),Ie="over",Hs(),$e("lose"),Zp()),vc=performance.now(),j("cmain").focus({preventScroll:!0})}const q2=()=>{Ie==="busted"?Lo(!1):Fo(Oo,()=>Lo(!1))};function Lo(t){["menu","over","won","arrive"].includes(Ie)||t===An||(An=t,Ie==="busted"&&Pt.siren&&Hu(!t),t?X2(!1):j("card").hidden=!0)}let Ze=1/120;const Us=t=>Math.random()<t*Ze*120,R1=()=>.94**(Ze*120);function V5(){const t=_t.clamp(H.side*.021,-.5,.5),e=_t.clamp(H.side*.012,-.22,.22),n=Co;n.yawV+=((t-q.yaw)*1200-n.yawV*34)*Ze,q.yaw+=n.yawV*Ze,n.rollV+=((e-Ln.roll)*420-n.rollV*13)*Ze,Ln.roll+=n.rollV*Ze;const i=n.side-H.side;Math.sign(i)===Math.sign(n.side)&&Math.abs(H.side)<Math.abs(n.side)&&(n.outV+=i*.17),n.side=H.side,n.outV-=(n.out*210+n.outV*15)*Ze,n.out=_t.clamp(n.out+n.outV*Ze,-.45,.45)}function W5(){if(Dt+=Ze,Gu.length&&d5(),Ie==="drive"){const t=q.speed,e=FT(H,Ze);Qt&&e5(),q.x=H.x,q.s=H.D,q.speed=uv(H),H.time<.75&&Us(.22)&&It(1,{x:q.x+(Math.random()<.5?-.75:.75),y:.25,z:-q.s+1.35,out:.8,up:.9,g:0,life:.8,size:.3,grow:!0,vz:2.4,color:"#ffffff"}),H.got+H.extra>Tu&&C5(),h5(),Il=Math.max(0,Il-Ze*4.5),V5(),Ln.pitch+=(_t.clamp((q.speed-t)/Ze*.0035,-.07,.07)-Ln.pitch)*Ze*9;const n=H.air?(H.D-H.air.from)/(H.air.to-H.air.from):-1,i=n>=0?.2-.36*n:H.y>0?.18:0;Ln.nose+=(i-Ln.nose)*Ze*22,fn.scale.y=1-.16*Math.sin(Math.min(1,Il)*Math.PI),H.rush>.2&&Us(.35)&&It(1,{x:q.x+(Math.random()-.5)*1.8,y:.6,z:-q.s+2,out:.3,up:.3,g:0,life:.35,size:.16,color:["#8feaff"],vz:6}),fn.position.set(q.x+Co.out,H.y,-q.s);const s=co*Math.sin((1-co)*15);fn.rotation.set(Ln.pitch+Ln.nose,-q.yaw-s*.38,Ln.roll+s*.12),co=Math.max(0,co-Ze*1.5),H.damage&&(Us(.3)&&It(1,{x:q.x+(Math.random()-.5)*.8,y:1.1+H.y,z:-q.s-1,out:.5,up:2.2,g:0,life:1,size:.42,grow:!0,color:["#4a4f66","#6a7088"]}),Us(.12)&&rr(q.x+.6,q.s-1.9,2)),H.y?Ns[0]=Ns[1]=null:$5(),e&&R5(e)}else if(Ie==="busted")Pt&&O5();else if(Ie==="won")Ho||k5();else return;(Ie==="drive"||Ie==="won")&&(Ie==="drive"&&(Un=q.s),Math.floor(Un/Ms)!==Ql&&(Ql=Math.floor(Un/Ms),_2()),Ie==="drive"&&u5(Ze))}function $5(){const t=Math.abs(H.side),e=t>9,n=Math.sin(q.yaw),i=Math.cos(q.yaw);[-.78,.78].forEach((s,r)=>{const a=q.x-n*1.15+i*s,o=q.s-i*1.15-n*s,c=Ns[r];if(!e){Ns[r]=null;return}if(!c){Ns[r]=[a,o];return}const l=Math.hypot(a-c[0],o-c[1]);l<.14||(kt.position.set((a+c[0])/2,.075,-(o+c[1])/2),kt.rotation.set(0,-Math.atan2(a-c[0],o-c[1]),0),kt.scale.set(.24,1,l),kt.updateMatrix(),Is.setMatrixAt(gf,kt.matrix),Is.instanceMatrix.addUpdateRange(gf*16,16),gf=(gf+1)%yu,Is.instanceMatrix.needsUpdate=!0,Ns[r]=[a,o],Math.random()<.3&&It(1,{x:a,y:.3,z:-o,out:1.1,up:1,g:0,life:.6,size:.24,grow:!0,vz:-q.speed*.3,spread:.2,color:"#ffffff"}))})}const C1=_t.degToRad(MA/2),P1=new I,L1=new I,Ul=new I,uh=new I,_f=new I,X5=new I,q5=new I;let fl=0,ar=!0,Yf=0,dh=!0;const Y5=t=>{vt.fog.near=t*1.05,vt.fog.far=t*(1.2+1.1*Cn.far**4)};function K5(){const t=j("go").getBoundingClientRect(),e=j("route").getBoundingClientRect(),n=e.height>e.width,i=innerHeight<541?7:14,s=(n?6:e.bottom+25)+i,r=t.top-12-i;return t.height?{h:Math.max(60,r-s)/innerHeight,mid:.5-(s+r)/2/innerHeight}:{h:.4,mid:.08}}function J5(){const t=j("unlock"),e=j("utitle"),n=innerHeight<541?10:20,i=a=>{let o=0;for(;a&&a!==t;a=a.offsetParent)o+=a.offsetTop;return o},s=i(e)+e.offsetHeight+8+n,r=i(j("uname2"))-n;return{h:Math.max(60,r-s)/innerHeight,mid:.5-(s+r)/2/innerHeight}}function D1(){const t=innerWidth<innerHeight,e=innerHeight<541,n=t?j("purse").getBoundingClientRect().bottom+8:e?8:26,i=j("cars").getBoundingClientRect().top-(e?48:92);return{h:Math.max(60,i-n)/innerHeight,mid:.5-(n+i)/2/innerHeight}}function Y2(t){const e=Tn.aspect,n=e<1;if(ra()){const a=_t.degToRad(n?Xg.tall:Xg.wide),o=_t.degToRad(n?du.tall:du.wide),c=bA(e),l=c/(2*Math.tan(C1)),f=Pt&&(Ie==="busted"||Ie==="over"),u=Ie==="drive"?H.y:0,h=f?l*.7:l*(1-.045*u+(Ie==="drive"?.06*H.rush:0))*$f,d=Rt||Ie!=="drive"?1:_t.clamp(1+_t.clamp((q.speed/Qe.v-.95)*.35,0,Xd.far-1)-.09*js-.04*H.sprint,n?1:Xd.near,Xd.far);$f+=(d-$f)*(1-Math.exp(-t*2.5));const p=f?Pt.x*.4:(n?g0:m0).x,x=f?1-Pt.s:-(Un+c*(n?g0:m0).ahead);let m=0;Ie==="arrive"&&(k0+=t,m=Rt?0:(1-Math.min(1,k0/3.2))**3,ar=!0);const g=x-m*62,_=o+m*.42,M=h*(1+m*.22);_f.set(p,u*.5,g),uh.set(p+M*Math.cos(a)*Math.sin(_),u*.5+M*Math.sin(a),g+M*Math.cos(a)*Math.cos(_)),Y5(l)}else{const a=Ho?"unlock":hc.screen();ir.update(t,Rt,a);const o=innerHeight<521&&!n,c=n?a==="upgrades"?.74:a==="garage"?.86:1.08:a==="upgrades"?o?.35:.42:.62,l=n?.34:a==="garage"?o?.42:.47:.52,f=ir.high(),u=a==="garage"?D1():null,h=2*Math.tan(C1),d=a==="home"?K5():a==="unlock"?J5():null,p=d&&ir.frame(d.h,d.mid,5.1/(c*e)/h,h),x=p?p.d:Math.max(5.1/(c*e),u?(f+.95)/u.h:(f+1.3)/l)/h,m=h*x,g=n?a==="upgrades"?-.24:-.08:a==="garage"?-.05:-.03;_f.set(0,p?p.y:u?f/2-.12-u.mid*m:f*.42+g*m,0),uh.set(0,_f.y+x*.24,x*.97)}dh!==ra()&&(dh=!dh,ar=!0);const i=t*(ra()?Ie==="busted"||Ie==="over"?3:29-26.2*Yf:14);Yf=Math.max(0,Yf-t/1.1);for(const[a,o,c]of[[L1,X5,uh],[Ul,q5,_f]]){if(ar)a.copy(c);else for(const l of["x","y","z"])a[l]=pA(a[l],o[l],c[l],i);o.copy(c)}if(ar=!1,Tn.position.copy(L1),Tn.lookAt(Ul),!ra()&&!j("garage").hidden){Tn.updateMatrixWorld();const a=l=>(1-l.project(Tn).y)/2*innerHeight,o=a(P1.set(0,ir.high(),-.6)),c=a(P1.set(0,0,1.75));j("hold").style.translate=`${innerWidth/2}px ${c}px`,j("garage").style.setProperty("--car",`${c-o}px`),j("garage").style.setProperty("--mid",`${(.5-D1().mid)*innerHeight}px`)}tn>0&&(tn-=t,Rt||(fl+=t,Tn.position.x+=tn*.4*(.6*Math.sin(fl*61)+.4*Math.sin(fl*97)),Tn.position.y+=tn*.4*(.6*Math.sin(fl*71+1)+.4*Math.sin(fl*89))));const s=Math.round(Ul.z/2)*2,r=Cn.dir;if(Gn.target.position.set(0,0,s),Gn.position.set(r[0],r[1],r[2]+s),ra()){const a=_l.fit(Tn,r,s,`${Ie==="arrive"} ${e} ${r}`);a&&([Gn.shadow.camera.left,Gn.shadow.camera.right,Gn.shadow.camera.bottom,Gn.shadow.camera.top]=a,Gn.shadow.camera.updateProjectionMatrix())}}const I1=new yt().makeScale(0,0,0);function Z5(t){if(nr.value+=t,kp.update(t,Ul.x,Ul.z,_n.domElement.height/900),YT(nr.value),H&&ra()){C2(),x5(t),I2();for(const s of H.list)s.jolt&&(s.jolt*=Math.exp(-t*5))}H&&(f5(t),Vv(Ie==="drive"?Math.max(Qt?.8*Math.min(1,H.D/4e3):.65*H.D/Qe.goal,H.sprint):Ie==="won"?1:0)),nc>0&&(nc-=t);let e=0,n=0;for(let s=0;s<zo;s++){const r=m2[s];if(!(r.life>0))continue;r.life-=t,r.vy+=r.g*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.g&&r.y<.1&&r.vy<0&&Math.abs(r.x)<9&&r.y>-.6&&(r.vy*=-.35);const a=r.life/r.full;if(!(a<=0)){if(kt.position.set(r.x,r.y,r.z),!r.grow){kt.rotation.set(0,0,0),kt.scale.setScalar(r.size*Math.min(1,a*2)),kt.updateMatrix(),ji.setMatrixAt(e,kt.matrix),ji.setColorAt(e++,r.dye);continue}kt.quaternion.copy(Tn.quaternion),kt.rotateZ((s%7-3)*.16),kt.scale.setScalar(r.size*(2.2+4.4*(1-a*a))),kt.updateMatrix(),Ti.setMatrixAt(n,kt.matrix),Ti.setColorAt(n,r.dye),w0.setX(n++,Math.min(1,(1-a)*9)*Math.min(1,a*1.7)*.72)}}if(e||ji.setMatrixAt(0,I1),n||Ti.setMatrixAt(0,I1),ji.count=Math.max(1,e),Ti.count=Math.max(1,n),ji.instanceMatrix.needsUpdate=ji.instanceColor.needsUpdate=Ti.instanceMatrix.needsUpdate=Ti.instanceColor.needsUpdate=w0.needsUpdate=!0,Cn.night&&fn){Zl.position.set(fn.position.x,2.4,fn.position.z);const s=fn.rotation.y;Zl.target.position.set(fn.position.x-Math.sin(s)*9,0,fn.position.z-Math.cos(s)*9)}Q5(t);const i=G2();Ie!=="busted"&&Hu(!1),Wv(i?q.speed*(Ie==="drive"?1+1.8*Math.max(-.08,q.speed/Qe.v-1)*Math.min(1,H.time/3):1):0,Ie==="drive"?Math.min(.55,Math.abs(H.side)/45):0)}let N1=0,Mf=0;function Q5(t){const e=qe?[qe]:Pt?Pt.cops.filter(l=>l.model.visible):[],n=e[0];N1+=Rt?0:t*1.7;const i=Rt?.5:(Math.sin(N1*6.283)+1)/2,s=[i**1.6,(1-i)**1.6];qe&&qe.model.userData.flash(Rt||i>.5);const r=qe&&H?H.gap:99;Gx.on=!Pt,Pt&&(Mf=0);const a=(n&&!Pt?1:0)*(.45+.55*Cn.night);g2.forEach((l,f)=>{l.intensity=135*a*(Mo?1:s[f]),Mo&&l.color.setRGB(0,0,0).add(Jl.copy(m1[0]).multiplyScalar(s[0])).add(Jl.copy(m1[1]).multiplyScalar(s[1])),n&&l.position.set(n.model.position.x+(Mo?0:f?.7:-.7),2.3,n.model.position.z)}),XR.forEach((l,f)=>{l.visible=!!n&&Qe.place.id==="miami",n&&(l.position.set(-30.5+Math.sin(nr.value*1.3+f)*.6,.09,-Un-8+_t.clamp((n.model.position.z+Un)*.4,-6,5)+(f?2:-2)),l.rotation.y=-.68,l.scale.z=13*(1+.12*Math.sin(nr.value*5+f*2)),l.material.opacity=a*s[f])});const o=qe&&Ie==="drive",c=o?_t.clamp(1-(r-vn.gap.caught)/11,0,1):0;Mf+=(c-Mf)*(1-Math.exp(-t*5)),j("heat").style.opacity=(Mf*.9).toFixed(3),j("heat").firstElementChild.style.opacity=s[0].toFixed(2),j("heat").lastElementChild.style.opacity=s[1].toFixed(2),Xv(qe&&G2()?_t.clamp(1.1-r/34,.03,1):0,Ie==="won"?.92:1.02)}let Os=0,bf=1;const j5=hA(),K2=()=>!!(vi!=null&&vi.lesson)&&!vi.lesson.done,eC=()=>An?"paused":Ie==="drive"?K2()?"learn":"chase":Ie==="busted"||Ie==="over"?"bust":Ie==="won"||Ie==="arrive"?"won":"menu";function _c(t){XA(eC()),An||(bf+=((Os>0&&Ie==="won"?.32:Os>0&&Ie==="drive"?.5:1)-bf)*(1-Math.exp(-t*14)));const e=An?t:t*((vi||un)&&Ie==="drive"?Math.min(bf,r5(t)):bf);if(An||(Os=Math.max(0,Os-t)),ZA(!An&&Ie==="drive"),An)Wv(0,0),Xv(0);else{const n=e>1e-5?Math.max(1,Math.round(e*120)):0;n&&(Ze=e/n);for(let i=0;i<n;i++)W5();Z5(e)}Y2(e),s5(),a5(t),wp(_n,ra()?vt:ir.scene,Tn)}let Kf=performance.now(),hh=0,Ol,Fl;function tC(){hh!==(devicePixelRatio||1)&&(hh=devicePixelRatio||1,Ol=fA(hh,matchMedia("(pointer: coarse)").matches),Fl=dA(Ol.length),yv(Ol[0][1]))}function J2(t){if(Ie!=="drive"||An||fr||document.hidden||Dt<1)Fl.rest();else if(Fl.feel(t-Kf)){const[e,n]=Ol[Fl.at];yv(n),_n.setPixelRatio(e)}_c(Math.min(.1,j5(t-Kf)/1e3)),Kf=t,requestAnimationFrame(J2)}function nC(){if(H.over||H.y)return;const t=H.lane?1:-1;$e("turn",Vp%3),Co.yawV+=t*3.2,Co.rollV+=t*1.1,It(3,{x:q.x-t*.8,y:.3,z:-q.s+1.3,out:1.3,up:1,g:0,life:.5,size:.26,grow:!0,vz:-q.speed*.25,spread:.3,color:"#ffffff"})}function Z2(){gu(),!(An||Ie!=="drive")&&(UT(H),Vp++,nC())}j("view").addEventListener("pointerdown",t=>{Ie!=="menu"&&(t.preventDefault(),Z2())});document.addEventListener("contextmenu",t=>{Ie!=="menu"&&t.preventDefault()});const iC={ArrowLeft:0,KeyA:0,ArrowRight:1,KeyD:1},sC=/^(Arrow|Space$|Enter$|Key[WASD]$)/;addEventListener("keydown",t=>{var e,n;if((["ArrowUp","ArrowDown"].includes(t.code)||t.code==="Space"&&!((n=(e=t.target).closest)!=null&&n.call(e,"button")))&&t.preventDefault(),Kv()){t.preventDefault();return}if(fr){t.preventDefault();return}if(Ie==="won"&&j("done").hidden&&j("unlock").hidden){t.preventDefault();return}if(!["menu","over","won","arrive"].includes(Ie)&&!An&&sC.test(t.code)){t.preventDefault(),!t.repeat&&(K2()||H.lane!==iC[t.code])&&Z2();return}if(!t.repeat){if(Ie==="menu"){hc.key(t.code)&&t.preventDefault();return}(t.code==="Escape"||t.code==="KeyP")&&(An?q2():Lo(!0)),t.code==="KeyM"&&rC()}});addEventListener("blur",()=>Lo(!0));document.addEventListener("visibilitychange",()=>{document.hidden&&Lo(!0)});function rC(){me.muted=!me.muted,Hs(),Tp(me.muted),Ie==="menu"&&hc.refresh()}const mr=(t,e)=>j(t).addEventListener("click",()=>{Kv()||fr||(gu(),$e("click"),e())});addEventListener("wheel",t=>{var s,r;t.preventDefault();const e=document.querySelector("#menu > section:not([hidden]) .strip");e&&(e.scrollLeft+=t.deltaY+t.deltaX);const n=(r=(s=t.target).closest)==null?void 0:r.call(s,".sheet"),i=(n==null?void 0:n.querySelector(".roll"))||n;i&&(i.scrollTop+=t.deltaY)},{passive:!1});mr("pause",()=>Lo(!0));const zr=()=>performance.now()-vc<350;mr("cmain",()=>{zr()&&!An||(j("cmain").blur(),An?q2():Fo(Oo,()=>A2($t)))});mr("cback",()=>{(An||!zr())&&Q2()});mr("ago",()=>{zr()||Ie!=="arrive"||(j("ago").blur(),pc($t))});mr("dnext",()=>{zr()||(j("dnext").blur(),cn!=null&&cn.won?W2():Qp())});mr("ulater",()=>{zr()||(j("ulater").blur(),Qp())});mr("ubuy",()=>{zr()||!Fx(me,cn.id)||(me.ride=cn.id,Hs(),zs(me.shells),j("ubuy").blur(),j("ubuy").disabled=j("ulater").disabled=!0,$e("win"),Bo(1),setTimeout(Qp,1100))});mr("dback",()=>{zr()||Q2()});mr("dagain",()=>{zr()||(j("dagain").blur(),Fo(Oo,()=>A2($t)))});const Q2=()=>{An=!1,$t===me.level?Su():dc(me.level,Su)};function Go(){tC(),_n.setPixelRatio(Ol[Fl.at][0]),_n.setSize(innerWidth,innerHeight,!1),Tn.aspect=innerWidth/innerHeight,Tn.updateProjectionMatrix(),ar=!0}KA();_A();addEventListener("resize",Go);addEventListener("resize",F2);Tp(me.muted);zv(me.music);Go();Promise.all([tc(me.level),...['900 92px "Overpass"',`italic 900 92px ${getComputedStyle(document.body).fontFamily}`,`italic 700 20px ${getComputedStyle(document.body).fontFamily}`].map(t=>document.fonts.load(t,gR().replace(/\s/g,"")).catch(()=>{}))]).then(aC);async function aC(){kf(80),Su(),ir.update(0,Rt,"home");const t=p0(_n,ir.scene,Tn);p0(_n,vt,Tn).then(()=>{$p=!0,Ie==="menu"&&(S2(),Go()),M2()}),await t,kf(96),YR||await A0,j("veil").classList.remove("on"),requestAnimationFrame(n=>{Kf=n,J2(n),kf(100),setTimeout(()=>{JA(),j("boot").classList.add("gone"),setTimeout(()=>j("boot").remove(),400),VA()},60)}),tc(me.level+1),await A0;const e=()=>{if(Ie==="menu"&&!document.hidden&&!fr&&y2(6))return hc.faces(wu);setTimeout(e,60)};setTimeout(e,700)}export{Gs as C,dC as P,QT as T,h0 as a,fC as b,Ja as c,lC as d,cC as e,cs as f,JT as g,Wd as h,Ea as p,Ci as r,Nn as s,uC as t};
