var Ch=0,Ol=1,xh=2;var vo=1,Mh=2,jn=3,fi=0,Ke=1,Se=2,pi=0,as=1,Do=2,Yl=3,Vl=4,Qh=5,Ni=100,vh=101,Dh=102,yh=103,Sh=104,Ih=200,bh=201,Th=202,_h=203,Ba=204,wa=205,Fh=206,Rh=207,Uh=208,Lh=209,Ph=210,Gh=211,Nh=212,kh=213,Hh=214,Za=0,qa=1,ja=2,cs=3,$a=4,tc=5,ec=6,nc=7,yo=0,Oh=1,Yh=2,mi=0,Vh=1,zh=2,Jh=3,Wh=4,Kh=5,Xh=6,Zh=7;var zl=300,us=301,fs=302,ic=303,sc=304,So=306,Ws=1e3,Gi=1001,Ea=1002,dn=1003,qh=1004;var Io=1005;var xn=1006,rc=1007;var $n=1008;var Hn=1009,Jl=1010,Wl=1011,ar=1012,oc=1013,Wi=1014,On=1015,cr=1016,ac=1017,cc=1018,lr=1020,Kl=35902,Xl=35899,Zl=1021,ql=1022,bn=1023,Ks=1026,Ar=1027,lc=1028,Ac=1029,jl=1030,hc=1031;var uc=1033,bo=33776,To=33777,_o=33778,Fo=33779,fc=35840,dc=35841,gc=35842,pc=35843,mc=36196,Bc=37492,wc=37496,Ec=37808,Cc=37809,xc=37810,Mc=37811,Qc=37812,vc=37813,Dc=37814,yc=37815,Sc=37816,Ic=37817,bc=37818,Tc=37819,_c=37820,Fc=37821,Rc=36492,Uc=36494,Lc=36495,Pc=36283,Gc=36284,Nc=36285,kc=36286;var Jr=2300,Ca=2301,pa=2302,Rl=2400,Ul=2401,Ll=2402;var jh=3200,$h=3201;var Ro=0,tu=1,Bi="",Je="srgb",ls="srgb-linear",Wr="linear",ge="srgb";var os=7680;var Pl=519,eu=512,nu=513,iu=514,$l=515,su=516,ru=517,ou=518,au=519,xa=35044,ti=35048;var tA="300 es",Ln=2e3,Kr=2001;var di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zA=1234567,Or=Math.PI/180,Xs=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function eA(i,t){return(i%t+t)%t}function Xf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zf(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function jf(i,t=1){return t-Math.abs(eA(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(zA=i);let t=zA+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*Or}function od(i){return i*Xs}function ad(i){return(i&i-1)===0&&i!==0}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),A=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*A,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*A,a*c);break;case"ZXZ":i.set(l*A,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yn={DEG2RAD:Or,RAD2DEG:Xs,generateUUID:hi,clamp:ie,euclideanModulo:eA,mapLinear:Xf,inverseLerp:Zf,lerp:Yr,damp:qf,pingpong:jf,smoothstep:$f,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:od,isPowerOfTwo:ad,ceilPowerOfTwo:cd,floorPowerOfTwo:ld,setQuaternionFromProperEuler:Ad,normalize:de,denormalize:Un},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],A=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=A;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=m;return}if(A!==m||l!==h||c!==f||u!==g){let p=1-a,d=l*h+c*f+u*g+A*m,w=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let x=Math.sqrt(E),Q=Math.atan2(x,d*w);p=Math.sin(p*Q)/x,a=Math.sin(a*Q)/x}let B=a*w;if(l=l*p+h*B,c=c*p+f*B,u=u*p+g*B,A=A*p+m*B,p===1-a){let x=1/Math.sqrt(l*l+c*c+u*u+A*A);l*=x,c*=x,u*=x,A*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=A}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],A=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*A+l*f-c*h,t[e+1]=l*g+u*h+c*A-a*f,t[e+2]=c*g+u*f+a*h-l*A,t[e+3]=u*g-a*A-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),A=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*A+c*f*g,this._y=c*f*A-h*u*g,this._z=c*u*g+h*f*A,this._w=c*u*A-h*f*g;break;case"YXZ":this._x=h*u*A+c*f*g,this._y=c*f*A-h*u*g,this._z=c*u*g-h*f*A,this._w=c*u*A+h*f*g;break;case"ZXY":this._x=h*u*A-c*f*g,this._y=c*f*A+h*u*g,this._z=c*u*g+h*f*A,this._w=c*u*A-h*f*g;break;case"ZYX":this._x=h*u*A-c*f*g,this._y=c*f*A+h*u*g,this._z=c*u*g-h*f*A,this._w=c*u*A+h*f*g;break;case"YZX":this._x=h*u*A+c*f*g,this._y=c*f*A+h*u*g,this._z=c*u*g-h*f*A,this._w=c*u*A-h*f*g;break;case"XZY":this._x=h*u*A-c*f*g,this._y=c*f*A-h*u*g,this._z=c*u*g+h*f*A,this._w=c*u*A+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],A=e[10],h=n+a+A;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>A){let f=2*Math.sqrt(1+n-a-A);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>A){let f=2*Math.sqrt(1+a-n-A);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+A-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),A=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*A+this._w*h,this._x=n*A+this._x*h,this._y=s*A+this._y*h,this._z=r*A+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(JA.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(JA.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),A=2*(r*n-o*e);return this.x=e+l*c+o*A-a*u,this.y=n+l*u+a*c-r*A,this.z=s+l*A+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new _,JA=new fe,jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],A=n[7],h=n[2],f=n[5],g=n[8],m=s[0],p=s[3],d=s[6],w=s[1],E=s[4],B=s[7],x=s[2],Q=s[5],D=s[8];return r[0]=o*m+a*w+l*x,r[3]=o*p+a*E+l*Q,r[6]=o*d+a*B+l*D,r[1]=c*m+u*w+A*x,r[4]=c*p+u*E+A*Q,r[7]=c*d+u*B+A*D,r[2]=h*m+f*w+g*x,r[5]=h*p+f*E+g*Q,r[8]=h*d+f*B+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],A=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=e*A+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=A*m,t[1]=(s*c-u*n)*m,t[2]=(a*n-s*o)*m,t[3]=h*m,t[4]=(u*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ll.makeScale(t,e)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new jt;function nA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=Zs("canvas");return i.style.display="block",i}var WA={};function qs(i){i in WA||(WA[i]=!0,console.warn(i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var KA=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),XA=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:KA,fromXYZ:XA,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:KA,fromXYZ:XA,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var ce=hd();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Zs("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,hl=new _,tn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=xn,o=$n,a=bn,l=Hn,c=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=hi(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=zl;tn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],A=l[8],h=l[1],f=l[5],g=l[9],m=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(A-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(A+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,B=(f+1)/2,x=(d+1)/2,Q=(u+h)/4,D=(A+m)/4,y=(g+p)/4;return E>B&&E>x?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=Q/n,r=D/n):B>x?B<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(B),n=Q/s,r=y/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=D/r,s=y/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-g)*(p-g)+(A-m)*(A-m)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(A-m)/w,this.z=(h-u)/w,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new js(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=new _(1/0,1/0,1/0),e=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Jo.subVectors(this.max,Ur),Fs.subVectors(t.a,Ur),Rs.subVectors(t.b,Ur),Us.subVectors(t.c,Ur),Ti.subVectors(Rs,Fs),_i.subVectors(Us,Rs),ns.subVectors(Fs,Us);let e=[0,-Ti.z,Ti.y,0,-_i.z,_i.y,0,-ns.z,ns.y,Ti.z,0,-Ti.x,_i.z,0,-_i.x,ns.z,0,-ns.x,-Ti.y,Ti.x,0,-_i.y,_i.x,0,-ns.y,ns.x,0];return!ul(e,Fs,Rs,Us,Jo)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Fs,Rs,Us,Jo))?!1:(Wo.crossVectors(Ti,_i),e=[Wo.x,Wo.y,Wo.z],ul(e,Fs,Rs,Us,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new _,new _,new _,new _,new _,new _,new _,new _],_n=new _,zo=new gn,Fs=new _,Rs=new _,Us=new _,Ti=new _,_i=new _,ns=new _,Ur=new _,Jo=new _,Wo=new _,is=new _;function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dd=new gn,Lr=new _,fl=new _,Pe=class{constructor(t=new _,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(fl)),this.expandByPoint(Lr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ai=new _,dl=new _,Ko=new _,Fi=new _,gl=new _,Xo=new _,pl=new _,$s=class{constructor(t=new _,e=new _(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dl.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ko),a=Fi.dot(this.direction),l=-Fi.dot(Ko),c=Fi.lengthSq(),u=Math.abs(1-o*o),A,h,f,g;if(u>0)if(A=o*l-a,h=o*a-l,g=r*u,A>=0)if(h>=-g)if(h<=g){let m=1/u;A*=m,h*=m,f=A*(A+o*h+2*a)+h*(o*A+h+2*l)+c}else h=r,A=Math.max(0,-(o*h+a)),f=-A*A+h*(h+2*l)+c;else h=-r,A=Math.max(0,-(o*h+a)),f=-A*A+h*(h+2*l)+c;else h<=-g?(A=Math.max(0,-(-o*r+a)),h=A>0?-r:Math.min(Math.max(-r,-l),r),f=-A*A+h*(h+2*l)+c):h<=g?(A=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(A=Math.max(0,-(o*r+a)),h=A>0?r:Math.min(Math.max(-r,-l),r),f=-A*A+h*(h+2*l)+c);else h=o>0?-r:r,A=Math.max(0,-(o*h+a)),f=-A*A+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(dl).addScaledVector(Ko,h),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,A=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(t.min.z-h.z)*A,l=(t.max.z-h.z)*A):(a=(t.max.z-h.z)*A,l=(t.min.z-h.z)*A),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){gl.subVectors(e,t),Xo.subVectors(n,t),pl.crossVectors(gl,Xo);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(Xo.crossVectors(Fi,Xo));if(l<0)return null;let c=a*this.direction.dot(gl.cross(Fi));if(c<0||l+c>o)return null;let u=-a*Fi.dot(pl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,o,a,l,c,u,A,h,f,g,m,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,A,h,f,g,m,p)}set(t,e,n,s,r,o,a,l,c,u,A,h,f,g,m,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=A,d[14]=h,d[3]=f,d[7]=g,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),A=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*A,g=a*u,m=a*A;e[0]=l*u,e[4]=-l*A,e[8]=c,e[1]=f+g*c,e[5]=h-m*c,e[9]=-a*l,e[2]=m-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*A,g=c*u,m=c*A;e[0]=h+m*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*A,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=m+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*A,g=c*u,m=c*A;e[0]=h-m*a,e[4]=-o*A,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=m-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*A,g=a*u,m=a*A;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+m,e[1]=l*A,e[5]=m*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,g=a*l,m=a*c;e[0]=l*u,e[4]=m-h*A,e[8]=g*A+f,e[1]=A,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*A+g,e[10]=h-m*A}else if(t.order==="XZY"){let h=o*l,f=o*c,g=a*l,m=a*c;e[0]=l*u,e[4]=-A,e[8]=c*u,e[1]=h*A+m,e[5]=o*u,e[9]=f*A-g,e[2]=g*A-f,e[6]=a*u,e[10]=m*A+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,pd)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ri.crossVectors(n,En),Ri.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ri.crossVectors(n,En)),Ri.normalize(),Zo.crossVectors(En,Ri),s[0]=Ri.x,s[4]=Zo.x,s[8]=En.x,s[1]=Ri.y,s[5]=Zo.y,s[9]=En.y,s[2]=Ri.z,s[6]=Zo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],A=n[5],h=n[9],f=n[13],g=n[2],m=n[6],p=n[10],d=n[14],w=n[3],E=n[7],B=n[11],x=n[15],Q=s[0],D=s[4],y=s[8],C=s[12],M=s[1],b=s[5],F=s[9],L=s[13],k=s[2],K=s[6],O=s[10],q=s[14],V=s[3],P=s[7],tt=s[11],ut=s[15];return r[0]=o*Q+a*M+l*k+c*V,r[4]=o*D+a*b+l*K+c*P,r[8]=o*y+a*F+l*O+c*tt,r[12]=o*C+a*L+l*q+c*ut,r[1]=u*Q+A*M+h*k+f*V,r[5]=u*D+A*b+h*K+f*P,r[9]=u*y+A*F+h*O+f*tt,r[13]=u*C+A*L+h*q+f*ut,r[2]=g*Q+m*M+p*k+d*V,r[6]=g*D+m*b+p*K+d*P,r[10]=g*y+m*F+p*O+d*tt,r[14]=g*C+m*L+p*q+d*ut,r[3]=w*Q+E*M+B*k+x*V,r[7]=w*D+E*b+B*K+x*P,r[11]=w*y+E*F+B*O+x*tt,r[15]=w*C+E*L+B*q+x*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],A=t[6],h=t[10],f=t[14],g=t[3],m=t[7],p=t[11],d=t[15];return g*(+r*l*A-s*c*A-r*a*h+n*c*h+s*a*f-n*l*f)+m*(+e*l*f-e*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+p*(+e*c*A-e*a*f-r*o*A+n*o*f+r*a*u-n*c*u)+d*(-s*a*u-e*l*A+e*a*h+s*o*A-n*o*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],A=t[9],h=t[10],f=t[11],g=t[12],m=t[13],p=t[14],d=t[15],w=A*p*c-m*h*c+m*l*f-a*p*f-A*l*d+a*h*d,E=g*h*c-u*p*c-g*l*f+o*p*f+u*l*d-o*h*d,B=u*m*c-g*A*c+g*a*f-o*m*f-u*a*d+o*A*d,x=g*A*l-u*m*l-g*a*h+o*m*h+u*a*p-o*A*p,Q=e*w+n*E+s*B+r*x;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/Q;return t[0]=w*D,t[1]=(m*h*r-A*p*r-m*s*f+n*p*f+A*s*d-n*h*d)*D,t[2]=(a*p*r-m*l*r+m*s*c-n*p*c-a*s*d+n*l*d)*D,t[3]=(A*l*r-a*h*r-A*s*c+n*h*c+a*s*f-n*l*f)*D,t[4]=E*D,t[5]=(u*p*r-g*h*r+g*s*f-e*p*f-u*s*d+e*h*d)*D,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*D,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*f+e*l*f)*D,t[8]=B*D,t[9]=(g*A*r-u*m*r-g*n*f+e*m*f+u*n*d-e*A*d)*D,t[10]=(o*m*r-g*a*r+g*n*c-e*m*c-o*n*d+e*a*d)*D,t[11]=(u*a*r-o*A*r-u*n*c+e*A*c+o*n*f-e*a*f)*D,t[12]=x*D,t[13]=(u*m*s-g*A*s+g*n*h-e*m*h-u*n*p+e*A*p)*D,t[14]=(g*a*s-o*m*s-g*n*l+e*m*l+o*n*p-e*a*p)*D,t[15]=(o*A*s-u*a*s+u*n*l-e*A*l-o*n*h+e*a*h)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,A=a+a,h=r*c,f=r*u,g=r*A,m=o*u,p=o*A,d=a*A,w=l*c,E=l*u,B=l*A,x=n.x,Q=n.y,D=n.z;return s[0]=(1-(m+d))*x,s[1]=(f+B)*x,s[2]=(g-E)*x,s[3]=0,s[4]=(f-B)*Q,s[5]=(1-(h+d))*Q,s[6]=(p+w)*Q,s[7]=0,s[8]=(g+E)*D,s[9]=(p-w)*D,s[10]=(1-(h+m))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let c=1/r,u=1/o,A=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=A,Fn.elements[9]*=A,Fn.elements[10]*=A,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,u=2*r/(e-t),A=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),g,m;if(l)g=r/(o-r),m=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Kr)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=A,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,u=2/(e-t),A=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),g,m;if(l)g=1/(o-r),m=o/(o-r);else if(a===Ln)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===Kr)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=A,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ls=new _,Fn=new Ae,gd=new _(0,0,0),pd=new _(1,1,1),Ri=new _,Zo=new _,En=new _,ZA=new Ae,qA=new fe,Re=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],A=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-A,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ZA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ZA,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qA.setFromEuler(this),this.setFromQuaternion(qA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Re.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},md=0,jA=new _,Ps=new fe,ci=new Ae,qo=new _,Pr=new _,Bd=new _,wd=new fe,$A=new _(1,0,0),th=new _(0,1,0),eh=new _(0,0,1),nh={type:"added"},Ed={type:"removed"},Gs={type:"childadded",child:null},ml={type:"childremoved",child:null},Ie=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new _,e=new Re,n=new fe,s=new _(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new jt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis($A,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jA.copy(t).applyQuaternion(this.quaternion),this.position.add(jA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($A,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Pr,qo,this.up):ci.lookAt(qo,Pr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ci),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let A=l[c];r(t.shapes,A)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),A=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),A.length>0&&(n.shapes=A),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new _(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new _,li=new _,Bl=new _,Ai=new _,Ns=new _,ks=new _,ih=new _,wl=new _,El=new _,Cl=new _,xl=new Me,Ml=new Me,Ql=new Me,Pi=class i{constructor(t=new _,e=new _,n=new _){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),li.subVectors(n,e),Bl.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(li),l=Rn.dot(Bl),c=li.dot(li),u=li.dot(Bl),A=o*c-a*a;if(A===0)return r.set(0,0,0),null;let h=1/A,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xl.setScalar(0),Ml.setScalar(0),Ql.setScalar(0),xl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),li.subVectors(t,e),Rn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Rn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),ks.subVectors(r,n),wl.subVectors(t,n);let l=Ns.dot(wl),c=ks.dot(wl);if(l<=0&&c<=0)return e.copy(n);El.subVectors(t,s);let u=Ns.dot(El),A=ks.dot(El);if(u>=0&&A<=u)return e.copy(s);let h=l*A-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ns,o);Cl.subVectors(t,r);let f=Ns.dot(Cl),g=ks.dot(Cl);if(g>=0&&f<=g)return e.copy(r);let m=f*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ks,a);let p=u*g-f*A;if(p<=0&&A-u>=0&&f-g>=0)return ih.subVectors(r,s),a=(A-u)/(A-u+(f-g)),e.copy(s).addScaledVector(ih,a);let d=1/(p+m+h);return o=m*d,a=h*d,e.copy(n).addScaledVector(Ns,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},jo={h:0,s:0,l:0};function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=eA(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vl(o,r,t+1/3),this.g=vl(o,r,t),this.b=vl(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ce.workingToColorSpace($e.copy(this),t),Math.round(ie($e.r*255,0,255))*65536+Math.round(ie($e.g*255,0,255))*256+Math.round(ie($e.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let A=o-a;switch(c=u<=.5?A/(o+a):A/(2-o-a),o){case n:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-n)/A+2;break;case r:l=(n-s)/A+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Je){ce.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(jo);let n=Yr(Ui.h,jo.h,e),s=Yr(Ui.s,jo.s,e),r=Yr(Ui.l,jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new pt;pt.NAMES=Au;var Cd=0,Sn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=as,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=wa,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Re,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new _,$o=new bt,xd=0,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}},qr=class extends De{constructor(t,e,n){super(new Int8Array(t),e,n)}},As=class extends De{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var jr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=0,yn=new Ae,Dl=new Ie,Hs=new _,Cn=new gn,Gr=new gn,Ye=new _,$t=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nA(t)?$r:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Cn.min,Gr.min),Cn.expandByPoint(Ye),Ye.addVectors(Cn.max,Gr.max),Cn.expandByPoint(Ye)):(Cn.expandByPoint(Gr.min),Cn.expandByPoint(Gr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ye.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),Ye.add(Hs)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new _,l[y]=new _;let c=new _,u=new _,A=new _,h=new bt,f=new bt,g=new bt,m=new _,p=new _;function d(y,C,M){c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,C),A.fromBufferAttribute(n,M),h.fromBufferAttribute(r,y),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,M),u.sub(c),A.sub(c),f.sub(h),g.sub(h);let b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(A,-f.y).multiplyScalar(b),p.copy(A).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(b),a[y].add(m),a[C].add(m),a[M].add(m),l[y].add(p),l[C].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let y=0,C=w.length;y<C;++y){let M=w[y],b=M.start,F=M.count;for(let L=b,k=b+F;L<k;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let E=new _,B=new _,x=new _,Q=new _;function D(y){x.fromBufferAttribute(s,y),Q.copy(x);let C=a[y];E.copy(C),E.sub(x.multiplyScalar(x.dot(C))).normalize(),B.crossVectors(Q,C);let b=B.dot(l[y])<0?-1:1;o.setXYZW(y,E.x,E.y,E.z,b)}for(let y=0,C=w.length;y<C;++y){let M=w[y],b=M.start,F=M.count;for(let L=b,k=b+F;L<k;L+=3)D(t.getX(L+0)),D(t.getX(L+1)),D(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new _,r=new _,o=new _,a=new _,l=new _,c=new _,u=new _,A=new _;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),m=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),u.subVectors(o,r),A.subVectors(s,r),u.cross(A),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),A.subVectors(s,r),u.cross(A),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,A=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let d=0;d<u;d++)h[g++]=c[f++]}return new De(h,u,A)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,A=c.length;u<A;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let A=0,h=c.length;A<h;A++){let f=c[A];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],A=r[c];for(let h=0,f=A.length;h<f;h++)u.push(A[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let A=o[c];this.addGroup(A.start,A.count,A.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new Ae,ss=new $s,ta=new Pe,rh=new _,ea=new _,na=new _,ia=new _,yl=new _,sa=new _,oh=new _,ra=new _,se=class extends Ie{constructor(t=new $t,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],A=r[l];u!==0&&(yl.fromBufferAttribute(A,t),o?sa.addScaledVector(yl,u):sa.addScaledVector(yl.sub(e),u))}e.add(sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(ta.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ta,rh)===null||ss.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,A=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let B=w,x=E;B<x;B+=3){let Q=a.getX(B),D=a.getX(B+1),y=a.getX(B+2);s=oa(this,d,t,n,c,u,A,Q,D,y),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let w=a.getX(p),E=a.getX(p+1),B=a.getX(p+2);s=oa(this,o,t,n,c,u,A,w,E,B),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=h.length;g<m;g++){let p=h[g],d=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let B=w,x=E;B<x;B+=3){let Q=B,D=B+1,y=B+2;s=oa(this,d,t,n,c,u,A,Q,D,y),s&&(s.faceIndex=Math.floor(B/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=g,d=m;p<d;p+=3){let w=p,E=p+1,B=p+2;s=oa(this,o,t,n,c,u,A,w,E,B),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fi,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ea),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);let u=Qd(i,t,e,n,ea,na,ia,oh);if(u){let A=new _;Pi.getBarycoord(oh,ea,na,ia,A),s&&(u.uv=Pi.getInterpolatedAttribute(s,a,l,c,A,new bt)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,a,l,c,A,new bt)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,l,c,A,new _),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new _,materialIndex:0};Pi.getNormal(ea,na,ia,h.normal),u.face=h,u.barycoord=A}return u}var qn=class i extends $t{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],A=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(A,2));function g(m,p,d,w,E,B,x,Q,D,y,C){let M=B/D,b=x/y,F=B/2,L=x/2,k=Q/2,K=D+1,O=y+1,q=0,V=0,P=new _;for(let tt=0;tt<O;tt++){let ut=tt*b-L;for(let kt=0;kt<K;kt++){let Kt=kt*M-F;P[m]=Kt*w,P[p]=ut*E,P[d]=k,c.push(P.x,P.y,P.z),P[m]=0,P[p]=0,P[d]=Q>0?1:-1,u.push(P.x,P.y,P.z),A.push(kt/D),A.push(1-tt/y),q+=1}}for(let tt=0;tt<y;tt++)for(let ut=0;ut<D;ut++){let kt=h+ut+K*tt,Kt=h+ut+K*(tt+1),Zt=h+(ut+1)+K*(tt+1),Ct=h+(ut+1)+K*tt;l.push(kt,Kt,Ct),l.push(Kt,Zt,Ct),V+=6}a.addGroup(f,V,C),f+=V,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var hu={clone:ds,merge:nn},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},to=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new _,ah=new bt,ch=new bt,We=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,ah,ch),e.subVectors(ch,ah)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,Ys=1,tr=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Os,Ys,t,e);s.layers=this.layers,this.add(s);let r=new We(Os,Ys,t,e);r.layers=this.layers,this.add(r);let o=new We(Os,Ys,t,e);o.layers=this.layers,this.add(o);let a=new We(Os,Ys,t,e);a.layers=this.layers,this.add(a);let l=new We(Os,Ys,t,e);l.layers=this.layers,this.add(l);let c=new We(Os,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,A=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(A,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends tn{constructor(t=[],e=us,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},er=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:pi});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=xn),new tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Le=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),d=this._getHandJoint(c,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],A=c.joints["thumb-tip"],h=u.position.distanceTo(A.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},no=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Re,this.environmentIntensity=1,this.environmentRotation=new Re,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new _,ki=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var aa=new _,lh=new _,ro=class extends Ie{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){aa.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(aa);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){aa.setFromMatrixPosition(t.matrixWorld),lh.setFromMatrixPosition(this.matrixWorld);let n=aa.distanceTo(lh)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var Da=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=dn,u=dn,A,h){super(null,o,a,l,c,u,s,r,A,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Ae,Ah=new Ae,ca=[],hh=new gn,Id=new Ae,Nr=new se,kr=new Pe,Gn=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Id)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),hh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),kr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Ah.multiplyMatrices(n,Vs),Nr.matrixWorld=Ah,Nr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,lc,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new _,bd=new _,Td=new jt,Xn=class{constructor(t=new _(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Pe,_d=new bt(.5,.5),la=new _,sr=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],A=r[5],h=r[6],f=r[7],g=r[8],m=r[9],p=r[10],d=r[11],w=r[12],E=r[13],B=r[14],x=r[15];if(s[0].setComponents(c-o,f-u,d-g,x-w).normalize(),s[1].setComponents(c+o,f+u,d+g,x+w).normalize(),s[2].setComponents(c+a,f+A,d+m,x+E).normalize(),s[3].setComponents(c-a,f-A,d-m,x-E).normalize(),n)s[4].setComponents(l,h,p,B).normalize(),s[5].setComponents(c-l,f-h,d-p,x-B).normalize();else if(s[4].setComponents(c-l,f-h,d-p,x-B).normalize(),e===Ln)s[5].setComponents(c+l,f+h,d+p,x+B).normalize();else if(e===Kr)s[5].setComponents(l,h,p,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=_d.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hi=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ya=new _,Sa=new _,uh=new Ae,Hr=new $s,Aa=new Pe,Il=new _,fh=new _,rr=class extends Ie{constructor(t=new $t,e=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ya.fromBufferAttribute(e,s-1),Sa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ya.distanceTo(Sa);t.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;uh.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(uh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=c){let d=u.getX(m),w=u.getX(m+1),E=ha(this,t,Hr,l,d,w,m);E&&e.push(E)}if(this.isLineLoop){let m=u.getX(g-1),p=u.getX(f),d=ha(this,t,Hr,l,m,p,g-1);d&&e.push(d)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=f,p=g-1;m<p;m+=c){let d=ha(this,t,Hr,l,m,m+1,m);d&&e.push(d)}if(this.isLineLoop){let m=ha(this,t,Hr,l,g-1,f,g-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),Sa.fromBufferAttribute(a,r),e.distanceSqToSegment(ya,Sa,Il,fh)>n)return;Il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Il);if(!(c<t.near||c>t.far))return{distance:c,point:fh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dh=new _,gh=new _,oo=class extends rr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dh.fromBufferAttribute(e,s),gh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dh.distanceTo(gh);t.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ph=new Ae,Gl=new $s,ua=new Pe,fa=new _,ao=class extends Ie{constructor(t=new $t,e=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;ph.copy(s).invert(),Gl.copy(t.ray).applyMatrix4(ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,A=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,m=f;g<m;g++){let p=c.getX(g);fa.fromBufferAttribute(A,p),mh(fa,p,l,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(A.count,o.start+o.count);for(let g=h,m=f;g<m;g++)fa.fromBufferAttribute(A,g),mh(fa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mh(i,t,e,n,s,r,o){let a=Gl.distanceSqToPoint(i);if(a<e){let l=new _;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends tn{constructor(t,e,n=Wi,s,r,o,a=dn,l=dn,c,u=Ks,A=1){if(u!==Ks&&u!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:A};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ao=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ho=class i extends $t{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new _,u=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let A=0,h=3;A<=e;A++,h+=3){let f=n+A/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let A=1;A<=e;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class i extends $t{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],A=[],h=[],f=[],g=0,m=[],p=n/2,d=0;w(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Lt(A,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2));function w(){let B=new _,x=new _,Q=0,D=(e-t)/n;for(let y=0;y<=r;y++){let C=[],M=y/r,b=M*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,k=L*l+a,K=Math.sin(k),O=Math.cos(k);x.x=b*K,x.y=-M*n+p,x.z=b*O,A.push(x.x,x.y,x.z),B.set(K,D,O).normalize(),h.push(B.x,B.y,B.z),f.push(L,1-M),C.push(g++)}m.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let M=m[C][y],b=m[C+1][y],F=m[C+1][y+1],L=m[C][y+1];(t>0||C!==0)&&(u.push(M,b,L),Q+=3),(e>0||C!==r-1)&&(u.push(b,F,L),Q+=3)}c.addGroup(d,Q,0),d+=Q}function E(B){let x=g,Q=new bt,D=new _,y=0,C=B===!0?t:e,M=B===!0?1:-1;for(let F=1;F<=s;F++)A.push(0,p*M,0),h.push(0,M,0),f.push(.5,.5),g++;let b=g;for(let F=0;F<=s;F++){let k=F/s*l+a,K=Math.cos(k),O=Math.sin(k);D.x=C*O,D.y=p*M,D.z=C*K,A.push(D.x,D.y,D.z),h.push(0,M,0),Q.x=K*.5+.5,Q.y=O*.5*M+.5,f.push(Q.x,Q.y),g++}for(let F=0;F<s;F++){let L=x+F,k=b+F;B===!0?u.push(k,k+1,L):u.push(k+1,k,L),y+=3}c.addGroup(d,y,B===!0?1:2),d+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ba=class i extends $t{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let E=new _,B=new _,x=new _;for(let Q=0;Q<e.length;Q+=3)f(e[Q+0],E),f(e[Q+1],B),f(e[Q+2],x),l(E,B,x,w)}function l(w,E,B,x){let Q=x+1,D=[];for(let y=0;y<=Q;y++){D[y]=[];let C=w.clone().lerp(B,y/Q),M=E.clone().lerp(B,y/Q),b=Q-y;for(let F=0;F<=b;F++)F===0&&y===Q?D[y][F]=C:D[y][F]=C.clone().lerp(M,F/b)}for(let y=0;y<Q;y++)for(let C=0;C<2*(Q-y)-1;C++){let M=Math.floor(C/2);C%2===0?(h(D[y][M+1]),h(D[y+1][M]),h(D[y][M])):(h(D[y][M+1]),h(D[y+1][M+1]),h(D[y+1][M]))}}function c(w){let E=new _;for(let B=0;B<r.length;B+=3)E.x=r[B+0],E.y=r[B+1],E.z=r[B+2],E.normalize().multiplyScalar(w),r[B+0]=E.x,r[B+1]=E.y,r[B+2]=E.z}function u(){let w=new _;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let B=p(w)/2/Math.PI+.5,x=d(w)/Math.PI+.5;o.push(B,1-x)}g(),A()}function A(){for(let w=0;w<o.length;w+=6){let E=o[w+0],B=o[w+2],x=o[w+4],Q=Math.max(E,B,x),D=Math.min(E,B,x);Q>.9&&D<.1&&(E<.2&&(o[w+0]+=1),B<.2&&(o[w+2]+=1),x<.2&&(o[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function f(w,E){let B=w*3;E.x=t[B+0],E.y=t[B+1],E.z=t[B+2]}function g(){let w=new _,E=new _,B=new _,x=new _,Q=new bt,D=new bt,y=new bt;for(let C=0,M=0;C<r.length;C+=9,M+=6){w.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),B.set(r[C+6],r[C+7],r[C+8]),Q.set(o[M+0],o[M+1]),D.set(o[M+2],o[M+3]),y.set(o[M+4],o[M+5]),x.copy(w).add(E).add(B).divideScalar(3);let b=p(x);m(Q,M+0,w,b),m(D,M+2,E,b),m(y,M+4,B,b)}}function m(w,E,B,x){x<0&&w.x===1&&(o[E]=w.x-1),B.x===0&&B.z===0&&(o[E]=x/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},uo=class i extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new _);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new _,s=[],r=[],o=[],a=new _,l=new Ae;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),A=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),A<=c&&(c=A,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),A=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*A+this.aX,c=h*A+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends fo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sA(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,A){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+A)+(l-a)/A;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var da=new _,bl=new sA,Tl=new sA,_l=new sA,Oi=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new _){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let A=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(A),f),m=Math.pow(A.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),bl.initNonuniformCatmullRom(c.x,A.x,h.x,u.x,g,m,p),Tl.initNonuniformCatmullRom(c.y,A.y,h.y,u.y,g,m,p),_l.initNonuniformCatmullRom(c.z,A.z,h.z,u.z,g,m,p)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,A.x,h.x,u.x,this.tension),Tl.initCatmullRom(c.y,A.y,h.y,u.y,this.tension),_l.initCatmullRom(c.z,A.z,h.z,u.z,this.tension));return n.set(bl.calc(l),Tl.calc(l),_l.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fd(i,t){let e=1-i;return e*e*t}function Rd(i,t){return 2*(1-i)*i*t}function Ud(i,t){return i*i*t}function Vr(i,t,e,n){return Fd(i,t)+Rd(i,e)+Ud(i,n)}function Ld(i,t){let e=1-i;return e*e*e*t}function Pd(i,t){let e=1-i;return 3*e*e*i*t}function Gd(i,t){return 3*(1-i)*i*i*t}function Nd(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Ld(i,t)+Pd(i,e)+Gd(i,n)+Nd(i,s)}var _a=class extends In{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends In{constructor(t=new _,e=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends In{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends In{constructor(t=new _,e=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new _){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends In{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yi=class extends In{constructor(t=new _,e=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],A=s[o>s.length-3?s.length-1:o+2];return n.set(Bh(a,l.x,c.x,u.x,A.x),Bh(a,l.y,c.y,u.y,A.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},kd=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Oi,CubicBezierCurve:_a,CubicBezierCurve3:Fa,EllipseCurve:fo,LineCurve:Ra,LineCurve3:Ua,QuadraticBezierCurve:La,QuadraticBezierCurve3:Yi,SplineCurve:Pa});var Nn=class i extends $t{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,A=t/a,h=e/l,f=[],g=[],m=[],p=[];for(let d=0;d<u;d++){let w=d*h-o;for(let E=0;E<c;E++){let B=E*A-r;g.push(B,-w,0),m.push(0,0,1),p.push(E/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let E=w+c*d,B=w+c*(d+1),x=w+1+c*(d+1),Q=w+1+c*d;f.push(E,B,Q),f.push(B,x,Q)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(m,3)),this.setAttribute("uv",new Lt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mn=class i extends $t{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],A=new _,h=new _,f=[],g=[],m=[],p=[];for(let d=0;d<=n;d++){let w=[],E=d/n,B=0;d===0&&o===0?B=.5/e:d===n&&l===Math.PI&&(B=-.5/e);for(let x=0;x<=e;x++){let Q=x/e;A.x=-t*Math.cos(s+Q*r)*Math.sin(o+E*a),A.y=t*Math.cos(o+E*a),A.z=t*Math.sin(s+Q*r)*Math.sin(o+E*a),g.push(A.x,A.y,A.z),h.copy(A).normalize(),m.push(h.x,h.y,h.z),p.push(Q+B,1-E),w.push(c++)}u.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){let E=u[d][w+1],B=u[d][w],x=u[d+1][w],Q=u[d+1][w+1];(d!==0||o>0)&&f.push(E,B,Q),(d!==n-1||l<Math.PI)&&f.push(B,x,Q)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(m,3)),this.setAttribute("uv",new Lt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var go=class i extends $t{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new _,A=new _,h=new _;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let m=g/s*r,p=f/n*Math.PI*2;A.x=(t+e*Math.cos(p))*Math.cos(m),A.y=(t+e*Math.cos(p))*Math.sin(m),A.z=e*Math.sin(p),a.push(A.x,A.y,A.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),h.subVectors(A,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let m=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(m,p,w),o.push(p,d,w)}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vi=class i extends $t{constructor(t=new Yi(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new _,l=new _,c=new bt,u=new _,A=[],h=[],f=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Lt(A,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2));function m(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),w(),d()}function p(E){u=t.getPointAt(E/e,u);let B=o.normals[E],x=o.binormals[E];for(let Q=0;Q<=s;Q++){let D=Q/s*Math.PI*2,y=Math.sin(D),C=-Math.cos(D);l.x=C*B.x+y*x.x,l.y=C*B.y+y*x.y,l.z=C*B.z+y*x.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,A.push(a.x,a.y,a.z)}}function d(){for(let E=1;E<=e;E++)for(let B=1;B<=s;B++){let x=(s+1)*(E-1)+(B-1),Q=(s+1)*E+(B-1),D=(s+1)*E+B,y=(s+1)*(E-1)+B;g.push(x,Q,y),g.push(Q,D,y)}}function w(){for(let E=0;E<=e;E++)for(let B=0;B<=s;B++)c.x=E/e,c.y=B/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new kd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var en=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Re,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var po=class extends Sn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Re,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kn=class extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Re,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,a=2*e-n;break;case Ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:o=t,l=2*n-e;break;case Ll:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,A=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),m=g*g,p=m*g,d=-h*p+2*h*m-h*g,w=(1+h)*p+(-1.5-2*h)*m+(-.5+h)*g+1,E=(-1-f)*p+(1.5+f)*m+.5*g,B=f*p-f*m;for(let x=0;x!==a;++x)r[x]=d*o[u+x]+w*o[c+x]+E*o[l+x]+B*o[A+x];return r}},Ha=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),A=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*A+o[l+h]*u;return r}},Oa=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Hd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let A=a*n,h=A-n,f=A+n;for(let g=0;g!==n;++g){let m=e[A+g];if(m!==e[h+g]||m!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let A=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[A+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Ca;var zi=class extends Qn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Jr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="color";var Va=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="number";var za=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fe.slerpFlat(r,0,o,c-a,o,c,l);return r}},mo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Qn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Jr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="vector";var ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,A){return c.push(u,A),this},this.removeHandler=function(u){let A=c.indexOf(u);return A!==-1&&c.splice(A,2),this},this.getHandler=function(u){for(let A=0,h=c.length;A<h;A+=2){let f=c[A],g=c[A+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hc=new Wa,or=class{constructor(t){this.manager=t!==void 0?t:Hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,Ka=class extends or{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ma.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let A=zs.get(o);A===void 0&&(A=[],zs.set(o,A)),A.push({onLoad:e,onError:s})}return o}let a=Zs("img");function l(){u(),e&&e(this);let A=zs.get(this)||[];for(let h=0;h<A.length;h++){let f=A[h];f.onLoad&&f.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(A){u(),s&&s(A),ma.remove(`image:${t}`);let h=zs.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(A)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ma.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Bo=class extends or{constructor(t){super(t)}load(t,e,n,s){let r=new tn,o=new Ka(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},wo=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Eo=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new Ae,wh=new _,Eh=new _,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Co=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends Nl{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mo=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xa=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rA="\\[\\]\\.:\\/",Od=new RegExp("["+rA+"]","g"),oA="[^"+rA+"]",Yd="[^"+rA.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",oA),zd=/(WCOD+)?/.source.replace("WCOD",Yd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oA),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oA),Kd=new RegExp("^"+Vd+zd+Jd+Wd+"$"),Xd=["material","materials","bones","map"],Hl=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(t){let e=Kd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Hl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lw=new Float32Array(1);var Qo=class extends so{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function aA(i,t,e,n){let s=Zd(n);switch(e){case Zl:return i*t;case lc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case ql:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Uc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zd(i){switch(i){case Hn:case Jl:return{byteLength:1,components:1};case ar:case Wl:case cr:return{byteLength:2,components:1};case ac:case cc:return{byteLength:2,components:4};case Wi:case oc:case On:return{byteLength:4,components:1};case Kl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Uu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,A=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:A}}function n(a,l,c){let u=l.array,A=l.updateRanges;if(i.bindBuffer(c,a),A.length===0)i.bufferSubData(c,0,u);else{A.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<A.length;f++){let g=A[h],m=A[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++h,A[h]=m)}A.length=h+1;for(let f=0,g=A.length;f<g;f++){let m=A[f];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vg=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Sm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:cg,aomap_pars_fragment:lg,batching_pars_vertex:Ag,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:fg,bsdfs:dg,iridescence_fragment:gg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Eg,color_fragment:Cg,color_pars_fragment:xg,color_pars_vertex:Mg,color_vertex:Qg,common:vg,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Ig,emissivemap_fragment:bg,emissivemap_pars_fragment:Tg,colorspace_fragment:_g,colorspace_pars_fragment:Fg,envmap_fragment:Rg,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Lg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Kg,envmap_vertex:Gg,fog_vertex:Ng,fog_pars_vertex:kg,fog_fragment:Hg,fog_pars_fragment:Og,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Vg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Wg,lights_toon_fragment:Xg,lights_toon_pars_fragment:Zg,lights_phong_fragment:qg,lights_phong_pars_fragment:jg,lights_physical_fragment:$g,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:rp,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:ap,map_fragment:cp,map_pars_fragment:lp,map_particle_fragment:Ap,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:fp,morphinstance_vertex:dp,morphcolor_vertex:gp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:Bp,normal_fragment_begin:wp,normal_fragment_maps:Ep,normal_pars_fragment:Cp,normal_pars_vertex:xp,normal_vertex:Mp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Sp,opaque_fragment:Ip,packing:bp,premultiplied_alpha_fragment:Tp,project_vertex:_p,dithering_fragment:Fp,dithering_pars_fragment:Rp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Np,shadowmask_pars_fragment:kp,skinbase_vertex:Hp,skinning_pars_vertex:Op,skinning_vertex:Yp,skinnormal_vertex:Vp,specularmap_fragment:zp,specularmap_pars_fragment:Jp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Kp,transmission_fragment:Xp,transmission_pars_fragment:Zp,uv_pars_fragment:qp,uv_pars_vertex:jp,uv_vertex:$p,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:cm,distanceRGBA_vert:lm,distanceRGBA_frag:Am,equirect_vert:hm,equirect_frag:um,linedashed_vert:fm,linedashed_frag:dm,meshbasic_vert:gm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:Bm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Cm,meshnormal_frag:xm,meshphong_vert:Mm,meshphong_frag:Qm,meshphysical_vert:vm,meshphysical_frag:Dm,meshtoon_vert:ym,meshtoon_frag:Sm,points_vert:Im,points_frag:bm,shadow_vert:Tm,shadow_frag:_m,sprite_vert:Fm,sprite_frag:Rm},wt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new pt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new pt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:nn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:nn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:nn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:nn([wt.common,wt.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:nn([wt.lights,wt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ei.physical={uniforms:nn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Oc={r:0,b:0,g:0},gs=new Re,Um=new Ae;function Lm(i,t,e,n,s,r,o){let a=new pt(0),l=r===!0?0:1,c,u,A=null,h=0,f=null;function g(E){let B=E.isScene===!0?E.background:null;return B&&B.isTexture&&(B=(E.backgroundBlurriness>0?e:t).get(B)),B}function m(E){let B=!1,x=g(E);x===null?d(a,l):x&&x.isColor&&(d(x,1),B=!0);let Q=i.xr.getEnvironmentBlendMode();Q==="additive"?n.buffers.color.setClear(0,0,0,1,o):Q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||B)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,B){let x=g(B);x&&(x.isCubeTexture||x.mapping===So)?(u===void 0&&(u=new se(new qn(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:ds(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(Q,D,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(B.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(gs)),u.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,(A!==x||h!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,A=x,h=x.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new se(new Nn(2,2),new ye({name:"BackgroundMaterial",uniforms:ds(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(A!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,A=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,B){E.getRGB(Oc,iA(i)),n.buffers.color.setClear(Oc.r,Oc.g,Oc.b,B,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,B=1){a.set(E),l=B,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(a,l)},render:m,addToRenderList:p,dispose:w}}function Pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(M,b,F,L,k){let K=!1,O=A(L,F,b);r!==O&&(r=O,c(r.object)),K=f(M,L,F,k),K&&g(M,L,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,B(M,b,F,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function A(M,b,F){let L=F.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let K=k[b.id];K===void 0&&(K={},k[b.id]=K);let O=K[L];return O===void 0&&(O=h(l()),K[L]=O),O}function h(M){let b=[],F=[],L=[];for(let k=0;k<e;k++)b[k]=0,F[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:F,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,b,F,L){let k=r.attributes,K=b.attributes,O=0,q=F.getAttributes();for(let V in q)if(q[V].location>=0){let tt=k[V],ut=K[V];if(ut===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),tt===void 0||tt.attribute!==ut||ut&&tt.data!==ut.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function g(M,b,F,L){let k={},K=b.attributes,O=0,q=F.getAttributes();for(let V in q)if(q[V].location>=0){let tt=K[V];tt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor));let ut={};ut.attribute=tt,tt&&tt.data&&(ut.data=tt.data),k[V]=ut,O++}r.attributes=k,r.attributesNum=O,r.index=L}function m(){let M=r.newAttributes;for(let b=0,F=M.length;b<F;b++)M[b]=0}function p(M){d(M,0)}function d(M,b){let F=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;F[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),k[M]!==b&&(i.vertexAttribDivisor(M,b),k[M]=b)}function w(){let M=r.newAttributes,b=r.enabledAttributes;for(let F=0,L=b.length;F<L;F++)b[F]!==M[F]&&(i.disableVertexAttribArray(F),b[F]=0)}function E(M,b,F,L,k,K,O){O===!0?i.vertexAttribIPointer(M,b,F,k,K):i.vertexAttribPointer(M,b,F,L,k,K)}function B(M,b,F,L){m();let k=L.attributes,K=F.getAttributes(),O=b.defaultAttributeValues;for(let q in K){let V=K[q];if(V.location>=0){let P=k[q];if(P===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(P=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(P=M.instanceColor)),P!==void 0){let tt=P.normalized,ut=P.itemSize,kt=t.get(P);if(kt===void 0)continue;let Kt=kt.buffer,Zt=kt.type,Ct=kt.bytesPerElement,z=Zt===i.INT||Zt===i.UNSIGNED_INT||P.gpuType===oc;if(P.isInterleavedBufferAttribute){let nt=P.data,dt=nt.stride,U=P.offset;if(nt.isInstancedInterleavedBuffer){for(let et=0;et<V.locationSize;et++)d(V.location+et,nt.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let et=0;et<V.locationSize;et++)p(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let et=0;et<V.locationSize;et++)E(V.location+et,ut/V.locationSize,Zt,tt,dt*Ct,(U+ut/V.locationSize*et)*Ct,z)}else{if(P.isInstancedBufferAttribute){for(let nt=0;nt<V.locationSize;nt++)d(V.location+nt,P.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let nt=0;nt<V.locationSize;nt++)p(V.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let nt=0;nt<V.locationSize;nt++)E(V.location+nt,ut/V.locationSize,Zt,tt,ut*Ct,ut/V.locationSize*nt*Ct,z)}}else if(O!==void 0){let tt=O[q];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(V.location,tt);break;case 3:i.vertexAttrib3fv(V.location,tt);break;case 4:i.vertexAttrib4fv(V.location,tt);break;default:i.vertexAttrib1fv(V.location,tt)}}}}w()}function x(){y();for(let M in n){let b=n[M];for(let F in b){let L=b[F];for(let k in L)u(L[k].object),delete L[k];delete b[F]}delete n[M]}}function Q(M){if(n[M.id]===void 0)return;let b=n[M.id];for(let F in b){let L=b[F];for(let k in L)u(L[k].object),delete L[k];delete b[F]}delete n[M.id]}function D(M){for(let b in n){let F=n[b];if(F[M.id]===void 0)continue;let L=F[M.id];for(let k in L)u(L[k].object),delete L[k];delete F[M.id]}}function y(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:C,dispose:x,releaseStatesOfGeometry:Q,releaseStatesOfProgram:D,initAttributes:m,enableAttribute:p,disableUnusedAttributes:w}}function Gm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,A){A!==0&&(i.drawArraysInstanced(n,c,u,A),e.update(u,n,A))}function a(c,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,A);let f=0;for(let g=0;g<A;g++)f+=u[g];e.update(f,n,1)}function l(c,u,A,h){if(A===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,A);let g=0;for(let m=0;m<A;m++)g+=u[m]*h[m];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==bn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let y=D===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Hn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==On&&!y)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let A=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),B=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,Q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:A,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:B,vertexTextures:x,maxSamples:Q}}function km(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,h){let f=A.length!==0||h||n!==0||s;return s=h,n=A.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,h){e=u(A,h,0)},this.setState=function(A,h,f){let g=A.clippingPlanes,m=A.clipIntersection,p=A.clipShadows,d=i.get(A);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let w=r?0:n,E=w*4,B=d.clippingState||null;l.value=B,B=u(g,h,E,f);for(let x=0;x!==E;++x)B[x]=e[x];d.clippingState=B,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(A,h,f,g){let m=A!==null?A.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let d=f+m*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,B=f;E!==m;++E,B+=4)o.copy(A[E]).applyMatrix4(w,a),o.normal.toArray(p,B),p[B+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Hm(i){let t=new WeakMap;function e(o,a){return a===ic?o.mapping=us:a===sc&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new er(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ur=4,uu=[.125,.215,.35,.446,.526,.582],Bs=20,cA=new Co,fu=new pt,lA=null,AA=0,hA=0,uA=!1,ms=(1+Math.sqrt(5))/2,hr=1/ms,du=[new _(-ms,hr,0),new _(ms,hr,0),new _(-hr,0,ms),new _(hr,0,ms),new _(0,ms,-hr),new _(0,ms,hr),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],Om=new _,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Om}=r;lA=this._renderer.getRenderTarget(),AA=this._renderer.getActiveCubeFace(),hA=this._renderer.getActiveMipmapLevel(),uA=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lA,AA,hA),this._renderer.xr.enabled=uA,t.scissorTest=!1,Yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lA=this._renderer.getRenderTarget(),AA=this._renderer.getActiveCubeFace(),hA=this._renderer.getActiveMipmapLevel(),uA=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:cr,format:bn,colorSpace:ls,depthBuffer:!1},s=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ym(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,cA)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],A=this._renderer,h=A.autoClear,f=A.toneMapping;A.getClearColor(fu),A.toneMapping=mi,A.autoClear=!1,A.state.buffers.depth.getReversed()&&(A.setRenderTarget(s),A.clearDepth(),A.setRenderTarget(null));let m=new Pn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),p=new se(new qn,m),d=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,d=!0):(m.color.copy(fu),d=!0);for(let E=0;E<6;E++){let B=E%3;B===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):B===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));let x=this._cubeSize;Yc(s,B*x,E>2?x:0,x,x),A.setRenderTarget(s),d&&A.render(p,l),A.render(t,l)}p.geometry.dispose(),p.material.dispose(),A.toneMapping=f,A.autoClear=h,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Yc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cA)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=du[(s-r-1)%du.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,A=new se(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),m=r/g,p=isFinite(r)?1+Math.floor(u*m):Bs;p>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bs}`);let d=[],w=0;for(let D=0;D<Bs;++D){let y=D/m,C=Math.exp(-y*y/2);d.push(C),D===0?w+=C:D<p&&(w+=2*C)}for(let D=0;D<d.length;D++)d[D]=d[D]/w;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-n;let B=this._sizeLods[s],x=3*B*(s>E-ur?s-E+ur:0),Q=4*(this._cubeSize-B);Yc(e,x,Q,3*B,2*B),l.setRenderTarget(e),l.render(A,cA)}};function Ym(i){let t=[],e=[],n=[],s=i,r=i-ur+1+uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ur?l=uu[o-i+ur-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,A=1+c,h=[u,u,A,u,A,A,u,u,A,A,u,A],f=6,g=6,m=3,p=2,d=1,w=new Float32Array(m*g*f),E=new Float32Array(p*g*f),B=new Float32Array(d*g*f);for(let Q=0;Q<f;Q++){let D=Q%3*2/3-1,y=Q>2?0:-1,C=[D,y,0,D+2/3,y,0,D+2/3,y+1,0,D,y,0,D+2/3,y+1,0,D,y+1,0];w.set(C,m*g*Q),E.set(h,p*g*Q);let M=[Q,Q,Q,Q,Q,Q];B.set(M,d*g*Q)}let x=new $t;x.setAttribute("position",new De(w,m)),x.setAttribute("uv",new De(E,p)),x.setAttribute("faceIndex",new De(B,d)),t.push(x),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(i,t,e){let n=new Zn(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vm(i,t,e){let n=new Float32Array(Bs),s=new _(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xA(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function pu(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xA(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function mu(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xA(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xA(){return`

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
	`}function zm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ic||l===sc,u=l===us||l===fs;if(c||u){let A=t.get(a),h=A!==void 0?A.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new zc(i)),A=c?e.fromEquirectangular(a,A):e.fromCubemap(a,A),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),A.texture;if(A!==void 0)return A.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new zc(i)),A=c?e.fromEquirectangular(a):e.fromCubemap(a),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),a.addEventListener("dispose",r),A.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){let s={},r=new WeakMap;function o(A){let h=A.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(A,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(A){let h=A.attributes;for(let f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(A){let h=[],f=A.index,g=A.attributes.position,m=0;if(f!==null){let w=f.array;m=f.version;for(let E=0,B=w.length;E<B;E+=3){let x=w[E+0],Q=w[E+1],D=w[E+2];h.push(x,Q,Q,D,D,x)}}else if(g!==void 0){let w=g.array;m=g.version;for(let E=0,B=w.length/3-1;E<B;E+=3){let x=E+0,Q=E+1,D=E+2;h.push(x,Q,Q,D,D,x)}}else return;let p=new(nA(h)?$r:jr)(h,1);p.version=m;let d=r.get(A);d&&t.remove(d),r.set(A,p)}function u(A){let h=r.get(A);if(h){let f=A.index;f!==null&&h.version<f.version&&c(A)}else c(A);return r.get(A)}return{get:a,update:l,getWireframeAttribute:u}}function Km(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let p=0;for(let d=0;d<g;d++)p+=f[d];e.update(p,n,1)}function A(h,f,g,m){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)c(h[d]/o,f[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,m,0,g);let d=0;for(let w=0;w<g;w++)d+=f[w]*m[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=A}function Xm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zm(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==A){let C=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),m===!0&&(E=3);let B=a.attributes.position.count*E,x=1;B>t.maxTextureSize&&(x=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);let Q=new Float32Array(B*x*4*A),D=new Xr(Q,B,x,A);D.type=On,D.needsUpdate=!0;let y=E*4;for(let M=0;M<A;M++){let b=p[M],F=d[M],L=w[M],k=B*x*4*M;for(let K=0;K<b.count;K++){let O=K*y;f===!0&&(s.fromBufferAttribute(b,K),Q[k+O+0]=s.x,Q[k+O+1]=s.y,Q[k+O+2]=s.z,Q[k+O+3]=0),g===!0&&(s.fromBufferAttribute(F,K),Q[k+O+4]=s.x,Q[k+O+5]=s.y,Q[k+O+6]=s.z,Q[k+O+7]=0),m===!0&&(s.fromBufferAttribute(L,K),Q[k+O+8]=s.x,Q[k+O+9]=s.y,Q[k+O+10]=s.z,Q[k+O+11]=L.itemSize===4?s.w:1)}}h={count:A,texture:D,size:new bt(B,x)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,A=t.get(l,u);if(s.get(A)!==c&&(t.update(A),s.set(A,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return A}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Lu=new tn,Bu=new lo(1,1),Pu=new Xr,Gu=new va,Nu=new eo,wu=[],Eu=[],Cu=new Float32Array(16),xu=new Float32Array(9),Mu=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function tB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function eB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function nB(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),Ne(e,n)}}function iB(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Ne(e,n)}}function sB(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ge(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),Ne(e,n)}}function rB(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function oB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function aB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function cB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function lB(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function AB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function hB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function uB(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function fB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=$l,r=Bu):r=Lu,e.setTexture2D(t||r,s)}function dB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function gB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nu,s)}function pB(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pu,s)}function mB(i){switch(i){case 5126:return jm;case 35664:return $m;case 35665:return tB;case 35666:return eB;case 35674:return nB;case 35675:return iB;case 35676:return sB;case 5124:case 35670:return rB;case 35667:case 35671:return oB;case 35668:case 35672:return aB;case 35669:case 35673:return cB;case 5125:return lB;case 36294:return AB;case 36295:return hB;case 36296:return uB;case 35678:case 36198:case 36298:case 36306:case 35682:return fB;case 35679:case 36299:case 36307:return dB;case 35680:case 36300:case 36308:case 36293:return gB;case 36289:case 36303:case 36311:case 36292:return pB}}function BB(i,t){i.uniform1fv(this.addr,t)}function wB(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function EB(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function CB(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function xB(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function MB(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function QB(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vB(i,t){i.uniform1iv(this.addr,t)}function DB(i,t){i.uniform2iv(this.addr,t)}function yB(i,t){i.uniform3iv(this.addr,t)}function SB(i,t){i.uniform4iv(this.addr,t)}function IB(i,t){i.uniform1uiv(this.addr,t)}function bB(i,t){i.uniform2uiv(this.addr,t)}function TB(i,t){i.uniform3uiv(this.addr,t)}function _B(i,t){i.uniform4uiv(this.addr,t)}function FB(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lu,r[o])}function RB(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gu,r[o])}function UB(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nu,r[o])}function LB(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function PB(i){switch(i){case 5126:return BB;case 35664:return wB;case 35665:return EB;case 35666:return CB;case 35674:return xB;case 35675:return MB;case 35676:return QB;case 5124:case 35670:return vB;case 35667:case 35671:return DB;case 35668:case 35672:return yB;case 35669:case 35673:return SB;case 5125:return IB;case 36294:return bB;case 36295:return TB;case 36296:return _B;case 35678:case 36198:case 36298:case 36306:case 35682:return FB;case 35679:case 36299:case 36307:return RB;case 35680:case 36300:case 36308:case 36293:return UB;case 36289:case 36303:case 36311:case 36292:return LB}}var dA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mB(e.type)}},gA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=PB(e.type)}},pA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fA=/(\w+)(\])?(\[|\.)?/g;function Qu(i,t){i.seq.push(t),i.map[t.id]=t}function GB(i,t,e){let n=i.name,s=n.length;for(fA.lastIndex=0;;){let r=fA.exec(n),o=fA.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qu(e,c===void 0?new dA(a,i,t):new gA(a,i,t));break}else{let A=e.map[a];A===void 0&&(A=new pA(a),Qu(e,A)),e=A}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);GB(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var NB=37297,kB=0;function HB(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Du=new jt;function OB(i){ce._getMatrix(Du,ce.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+HB(i.getShaderSource(t),a)}else return r}function YB(i,t){let e=OB(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function VB(i,t){let e;switch(t){case Vh:e="Linear";break;case zh:e="Reinhard";break;case Jh:e="Cineon";break;case Wh:e="ACESFilmic";break;case Xh:e="AgX";break;case Zh:e="Neutral";break;case Kh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new _;function zB(){ce.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JB(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function WB(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function KB(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var XB=/^[ \t]*#include +<([\w\d./]+)>/gm;function mA(i){return i.replace(XB,qB)}var ZB=new Map;function qB(i,t){let e=ee[t];if(e===void 0){let n=ZB.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mA(e)}var jB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(jB,$B)}function $B(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function e0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function i0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yo:t="ENVMAP_BLENDING_MULTIPLY";break;case Oh:t="ENVMAP_BLENDING_MIX";break;case Yh:t="ENVMAP_BLENDING_ADD";break}return t}function s0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function r0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=t0(e),c=e0(e),u=n0(e),A=i0(e),h=s0(e),f=JB(e),g=WB(r),m=s.createProgram(),p,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),d.length>0&&(d+=`
`)):(p=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),d=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+A:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?VB("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,YB("linearToOutputTexel",e.outputColorSpace),zB(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=mA(o),o=Su(o,e),o=Iu(o,e),a=mA(a),a=Su(a,e),a=Iu(a,e),o=bu(o),a=bu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===tA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+p+o,B=w+d+a,x=vu(s,s.VERTEX_SHADER,E),Q=vu(s,s.FRAGMENT_SHADER,B);s.attachShader(m,x),s.attachShader(m,Q),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(b){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(x)||"",k=s.getShaderInfoLog(Q)||"",K=F.trim(),O=L.trim(),q=k.trim(),V=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,Q);else{let tt=yu(s,x,"vertex"),ut=yu(s,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+K+`
`+tt+`
`+ut)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(O===""||q==="")&&(P=!1);P&&(b.diagnostics={runnable:V,programLog:K,vertexShader:{log:O,prefix:p},fragmentShader:{log:q,prefix:d}})}s.deleteShader(x),s.deleteShader(Q),y=new fr(s,m),C=KB(s,m)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,NB)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kB++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=Q,this}var o0=0,BA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wA(t),e.set(t,n)),n}},wA=class{constructor(t){this.id=o0++,this.code=t,this.usedTimes=0}};function a0(i,t,e,n,s,r,o){let a=new Zr,l=new BA,c=new Set,u=[],A=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(C){return c.add(C),C===0?"uv":`uv${C}`}function p(C,M,b,F,L){let k=F.fog,K=L.geometry,O=C.isMeshStandardMaterial?F.environment:null,q=(C.isMeshStandardMaterial?e:t).get(C.envMap||O),V=q&&q.mapping===So?q.image.height:null,P=g[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=tt!==void 0?tt.length:0,kt=0;K.morphAttributes.position!==void 0&&(kt=1),K.morphAttributes.normal!==void 0&&(kt=2),K.morphAttributes.color!==void 0&&(kt=3);let Kt,Zt,Ct,z;if(P){let ae=ei[P];Kt=ae.vertexShader,Zt=ae.fragmentShader}else Kt=C.vertexShader,Zt=C.fragmentShader,l.update(C),Ct=l.getVertexShaderID(C),z=l.getFragmentShaderID(C);let nt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),U=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Bt=!!C.map,Tt=!!C.matcap,T=!!q,zt=!!C.aoMap,Mt=!!C.lightMap,Ft=!!C.bumpMap,Qt=!!C.normalMap,qt=!!C.displacementMap,St=!!C.emissiveMap,Jt=!!C.metalnessMap,re=!!C.roughnessMap,Et=C.anisotropy>0,I=C.clearcoat>0,v=C.dispersion>0,Y=C.iridescence>0,j=C.sheen>0,st=C.transmission>0,X=Et&&!!C.anisotropyMap,Rt=I&&!!C.clearcoatMap,it=I&&!!C.clearcoatNormalMap,Dt=I&&!!C.clearcoatRoughnessMap,_t=Y&&!!C.iridescenceMap,lt=Y&&!!C.iridescenceThicknessMap,gt=j&&!!C.sheenColorMap,Ht=j&&!!C.sheenRoughnessMap,Ut=!!C.specularMap,ft=!!C.specularColorMap,Wt=!!C.specularIntensityMap,R=st&&!!C.transmissionMap,rt=st&&!!C.thicknessMap,ht=!!C.gradientMap,yt=!!C.alphaMap,at=C.alphaTest>0,$=!!C.alphaHash,xt=!!C.extensions,Xt=mi;C.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let he={shaderID:P,shaderType:C.type,shaderName:C.name,vertexShader:Kt,fragmentShader:Zt,defines:C.defines,customVertexShaderID:Ct,customFragmentShaderID:z,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:U,instancingColor:U&&L.instanceColor!==null,instancingMorph:U&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ls,alphaToCoverage:!!C.alphaToCoverage,map:Bt,matcap:Tt,envMap:T,envMapMode:T&&q.mapping,envMapCubeUVHeight:V,aoMap:zt,lightMap:Mt,bumpMap:Ft,normalMap:Qt,displacementMap:h&&qt,emissiveMap:St,normalMapObjectSpace:Qt&&C.normalMapType===tu,normalMapTangentSpace:Qt&&C.normalMapType===Ro,metalnessMap:Jt,roughnessMap:re,anisotropy:Et,anisotropyMap:X,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:it,clearcoatRoughnessMap:Dt,dispersion:v,iridescence:Y,iridescenceMap:_t,iridescenceThicknessMap:lt,sheen:j,sheenColorMap:gt,sheenRoughnessMap:Ht,specularMap:Ut,specularColorMap:ft,specularIntensityMap:Wt,transmission:st,transmissionMap:R,thicknessMap:rt,gradientMap:ht,opaque:C.transparent===!1&&C.blending===as&&C.alphaToCoverage===!1,alphaMap:yt,alphaTest:at,alphaHash:$,combine:C.combine,mapUv:Bt&&m(C.map.channel),aoMapUv:zt&&m(C.aoMap.channel),lightMapUv:Mt&&m(C.lightMap.channel),bumpMapUv:Ft&&m(C.bumpMap.channel),normalMapUv:Qt&&m(C.normalMap.channel),displacementMapUv:qt&&m(C.displacementMap.channel),emissiveMapUv:St&&m(C.emissiveMap.channel),metalnessMapUv:Jt&&m(C.metalnessMap.channel),roughnessMapUv:re&&m(C.roughnessMap.channel),anisotropyMapUv:X&&m(C.anisotropyMap.channel),clearcoatMapUv:Rt&&m(C.clearcoatMap.channel),clearcoatNormalMapUv:it&&m(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&m(C.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&m(C.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(C.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(C.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&m(C.sheenRoughnessMap.channel),specularMapUv:Ut&&m(C.specularMap.channel),specularColorMapUv:ft&&m(C.specularColorMap.channel),specularIntensityMapUv:Wt&&m(C.specularIntensityMap.channel),transmissionMapUv:R&&m(C.transmissionMap.channel),thicknessMapUv:rt&&m(C.thicknessMap.channel),alphaMapUv:yt&&m(C.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Qt||Et),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!K.attributes.uv&&(Bt||yt),fog:!!k,useFog:C.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Bt&&C.map.isVideoTexture===!0&&ce.getTransfer(C.map.colorSpace)===ge,decodeVideoTextureEmissive:St&&C.emissiveMap.isVideoTexture===!0&&ce.getTransfer(C.emissiveMap.colorSpace)===ge,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Se,flipSided:C.side===Ke,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:xt&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&C.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function d(C){let M=[];if(C.shaderID?M.push(C.shaderID):(M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID)),C.defines!==void 0)for(let b in C.defines)M.push(b),M.push(C.defines[b]);return C.isRawShaderMaterial===!1&&(w(M,C),E(M,C),M.push(i.outputColorSpace)),M.push(C.customProgramCacheKey),M.join()}function w(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function E(C,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),C.push(a.mask)}function B(C){let M=g[C.type],b;if(M){let F=ei[M];b=hu.clone(F.uniforms)}else b=C.uniforms;return b}function x(C,M){let b;for(let F=0,L=u.length;F<L;F++){let k=u[F];if(k.cacheKey===M){b=k,++b.usedTimes;break}}return b===void 0&&(b=new r0(i,M,C,r),u.push(b)),b}function Q(C){if(--C.usedTimes===0){let M=u.indexOf(C);u[M]=u[u.length-1],u.pop(),C.destroy()}}function D(C){l.remove(C)}function y(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:B,acquireProgram:x,releaseProgram:Q,releaseShaderCache:D,programs:u,dispose:y}}function c0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(A,h,f,g,m,p){let d=i[t];return d===void 0?(d={id:A.id,object:A,geometry:h,material:f,groupOrder:g,renderOrder:A.renderOrder,z:m,group:p},i[t]=d):(d.id=A.id,d.object=A,d.geometry=h,d.material=f,d.groupOrder=g,d.renderOrder=A.renderOrder,d.z=m,d.group=p),t++,d}function a(A,h,f,g,m,p){let d=o(A,h,f,g,m,p);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(A,h,f,g,m,p){let d=o(A,h,f,g,m,p);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(A,h){e.length>1&&e.sort(A||l0),n.length>1&&n.sort(h||_u),s.length>1&&s.sort(h||_u)}function u(){for(let A=t,h=i.length;A<h;A++){let f=i[A];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function A0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fu,i.set(n,[o])):s>=r.length?(o=new Fu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function h0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new _,color:new pt};break;case"SpotLight":e={position:new _,direction:new _,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new _,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new _,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new _,halfWidth:new _,halfHeight:new _};break}return i[t.id]=e,e}}}function u0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f0=0;function d0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g0(i){let t=new h0,e=u0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);let s=new _,r=new Ae,o=new Ae;function a(c){let u=0,A=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,g=0,m=0,p=0,d=0,w=0,E=0,B=0,x=0,Q=0,D=0;c.sort(d0);for(let C=0,M=c.length;C<M;C++){let b=c[C],F=b.color,L=b.intensity,k=b.distance,K=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=F.r*L,A+=F.g*L,h+=F.b*L;else if(b.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(b.sh.coefficients[O],L);D++}else if(b.isDirectionalLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,V=e.get(b);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=b.shadow.matrix,w++}n.directional[f]=O,f++}else if(b.isSpotLight){let O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(F).multiplyScalar(L),O.distance=k,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,n.spot[m]=O;let q=b.shadow;if(b.map&&(n.spotLightMap[x]=b.map,x++,q.updateMatrices(b),b.castShadow&&Q++),n.spotLightMatrix[m]=q.matrix,b.castShadow){let V=e.get(b);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[m]=V,n.spotShadowMap[m]=K,B++}m++}else if(b.isRectAreaLight){let O=t.get(b);O.color.copy(F).multiplyScalar(L),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=O,p++}else if(b.isPointLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){let q=b.shadow,V=e.get(b);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=b.shadow.matrix,E++}n.point[g]=O,g++}else if(b.isHemisphereLight){let O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(L),O.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[d]=O,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=A,n.ambient[2]=h;let y=n.hash;(y.directionalLength!==f||y.pointLength!==g||y.spotLength!==m||y.rectAreaLength!==p||y.hemiLength!==d||y.numDirectionalShadows!==w||y.numPointShadows!==E||y.numSpotShadows!==B||y.numSpotMaps!==x||y.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=B,n.spotShadowMap.length=B,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=B+x-Q,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=D,y.directionalLength=f,y.pointLength=g,y.spotLength=m,y.rectAreaLength=p,y.hemiLength=d,y.numDirectionalShadows=w,y.numPointShadows=E,y.numSpotShadows=B,y.numSpotMaps=x,y.numLightProbes=D,n.version=f0++)}function l(c,u){let A=0,h=0,f=0,g=0,m=0,p=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let E=c[d];if(E.isDirectionalLight){let B=n.directional[A];B.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(p),A++}else if(E.isSpotLight){let B=n.spot[f];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(p),B.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(p),f++}else if(E.isRectAreaLight){let B=n.rectArea[g];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),B.halfWidth.applyMatrix4(o),B.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let B=n.point[h];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){let B=n.hemi[m];B.direction.setFromMatrixPosition(E.matrixWorld),B.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function Ru(i){let t=new g0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ru(i),t.set(s,[a])):r>=o.length?(a=new Ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`;function w0(i,t,e){let n=new sr,s=new bt,r=new bt,o=new Me,a=new Ga({depthPacking:$h}),l=new Na,c={},u=e.maxTextureSize,A={[fi]:Ke,[Ke]:fi,[Se]:Se},h=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:m0,fragmentShader:B0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new se(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let d=this.type;this.render=function(Q,D,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||Q.length===0)return;let C=i.getRenderTarget(),M=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),F=i.state;F.setBlending(pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=d!==jn&&this.type===jn,k=d===jn&&this.type!==jn;for(let K=0,O=Q.length;K<O;K++){let q=Q[K],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let P=V.getFrameExtents();if(s.multiply(P),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,V.mapSize.y=r.y)),V.map===null||L===!0||k===!0){let ut=this.type!==jn?{minFilter:dn,magFilter:dn}:{};V.map!==null&&V.map.dispose(),V.map=new Zn(s.x,s.y,ut),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let tt=V.getViewportCount();for(let ut=0;ut<tt;ut++){let kt=V.getViewport(ut);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),F.viewport(o),V.updateMatrices(q,ut),n=V.getFrustum(),B(D,y,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&w(V,y),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(C,M,b)};function w(Q,D){let y=t.update(m);h.defines.VSM_SAMPLES!==Q.blurSamples&&(h.defines.VSM_SAMPLES=Q.blurSamples,f.defines.VSM_SAMPLES=Q.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),Q.mapPass===null&&(Q.mapPass=new Zn(s.x,s.y)),h.uniforms.shadow_pass.value=Q.map.texture,h.uniforms.resolution.value=Q.mapSize,h.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.mapPass),i.clear(),i.renderBufferDirect(D,null,y,h,m,null),f.uniforms.shadow_pass.value=Q.mapPass.texture,f.uniforms.resolution.value=Q.mapSize,f.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.map),i.clear(),i.renderBufferDirect(D,null,y,f,m,null)}function E(Q,D,y,C){let M=null,b=y.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(b!==void 0)M=b;else if(M=y.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let F=M.uuid,L=D.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let K=k[L];K===void 0&&(K=M.clone(),k[L]=K,D.addEventListener("dispose",x)),M=K}if(M.visible=D.visible,M.wireframe=D.wireframe,C===jn?M.side=D.shadowSide!==null?D.shadowSide:D.side:M.side=D.shadowSide!==null?D.shadowSide:A[D.side],M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=y}return M}function B(Q,D,y,C,M){if(Q.visible===!1)return;if(Q.layers.test(D.layers)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&M===jn)&&(!Q.frustumCulled||n.intersectsObject(Q))){Q.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,Q.matrixWorld);let L=t.update(Q),k=Q.material;if(Array.isArray(k)){let K=L.groups;for(let O=0,q=K.length;O<q;O++){let V=K[O],P=k[V.materialIndex];if(P&&P.visible){let tt=E(Q,P,C,M);Q.onBeforeShadow(i,Q,D,y,L,tt,V),i.renderBufferDirect(y,null,L,tt,Q,V),Q.onAfterShadow(i,Q,D,y,L,tt,V)}}}else if(k.visible){let K=E(Q,k,C,M);Q.onBeforeShadow(i,Q,D,y,L,K,null),i.renderBufferDirect(y,null,L,K,Q,null),Q.onAfterShadow(i,Q,D,y,L,K,null)}}let F=Q.children;for(let L=0,k=F.length;L<k;L++)B(F[L],D,y,C,M)}function x(Q){Q.target.removeEventListener("dispose",x);for(let y in c){let C=c[y],M=Q.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}var E0={[Za]:qa,[ja]:ec,[$a]:nc,[cs]:tc,[qa]:Za,[ec]:ja,[nc]:$a,[tc]:cs};function C0(i,t){function e(){let R=!1,rt=new Me,ht=null,yt=new Me(0,0,0,0);return{setMask:function(at){ht!==at&&!R&&(i.colorMask(at,at,at,at),ht=at)},setLocked:function(at){R=at},setClear:function(at,$,xt,Xt,he){he===!0&&(at*=Xt,$*=Xt,xt*=Xt),rt.set(at,$,xt,Xt),yt.equals(rt)===!1&&(i.clearColor(at,$,xt,Xt),yt.copy(rt))},reset:function(){R=!1,ht=null,yt.set(-1,0,0,0)}}}function n(){let R=!1,rt=!1,ht=null,yt=null,at=null;return{setReversed:function($){if(rt!==$){let xt=t.get("EXT_clip_control");$?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),rt=$;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return rt},setTest:function($){$?nt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function($){ht!==$&&!R&&(i.depthMask($),ht=$)},setFunc:function($){if(rt&&($=E0[$]),yt!==$){switch($){case Za:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case ec:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=$}},setLocked:function($){R=$},setClear:function($){at!==$&&(rt&&($=1-$),i.clearDepth($),at=$)},reset:function(){R=!1,ht=null,yt=null,at=null,rt=!1}}}function s(){let R=!1,rt=null,ht=null,yt=null,at=null,$=null,xt=null,Xt=null,he=null;return{setTest:function(ae){R||(ae?nt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ae){rt!==ae&&!R&&(i.stencilMask(ae),rt=ae)},setFunc:function(ae,wn,An){(ht!==ae||yt!==wn||at!==An)&&(i.stencilFunc(ae,wn,An),ht=ae,yt=wn,at=An)},setOp:function(ae,wn,An){($!==ae||xt!==wn||Xt!==An)&&(i.stencilOp(ae,wn,An),$=ae,xt=wn,Xt=An)},setLocked:function(ae){R=ae},setClear:function(ae){he!==ae&&(i.clearStencil(ae),he=ae)},reset:function(){R=!1,rt=null,ht=null,yt=null,at=null,$=null,xt=null,Xt=null,he=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},A={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,w=null,E=null,B=null,x=null,Q=null,D=new pt(0,0,0),y=0,C=!1,M=null,b=null,F=null,L=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let P=null,tt={},ut=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Kt=new Me().fromArray(ut),Zt=new Me().fromArray(kt);function Ct(R,rt,ht,yt){let at=new Uint8Array(4),$=i.createTexture();i.bindTexture(R,$),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<ht;xt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(rt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return $}let z={};z[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(cs),Ft(!1),Qt(Ol),nt(i.CULL_FACE),zt(pi);function nt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function dt(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function U(R,rt){return A[R]!==rt?(i.bindFramebuffer(R,rt),A[R]=rt,R===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=rt),R===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function et(R,rt){let ht=f,yt=!1;if(R){ht=h.get(rt),ht===void 0&&(ht=[],h.set(rt,ht));let at=R.textures;if(ht.length!==at.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let $=0,xt=at.length;$<xt;$++)ht[$]=i.COLOR_ATTACHMENT0+$;ht.length=at.length,yt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ht)}function Bt(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let Tt={[Ni]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};Tt[yh]=i.MIN,Tt[Sh]=i.MAX;let T={[Ih]:i.ZERO,[bh]:i.ONE,[Th]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(R,rt,ht,yt,at,$,xt,Xt,he,ae){if(R===pi){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),R!==Qh){if(R!==p||ae!==C){if((d!==Ni||B!==Ni)&&(i.blendEquation(i.FUNC_ADD),d=Ni,B=Ni),ae)switch(R){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}w=null,E=null,x=null,Q=null,D.set(0,0,0),y=0,p=R,C=ae}return}at=at||rt,$=$||ht,xt=xt||yt,(rt!==d||at!==B)&&(i.blendEquationSeparate(Tt[rt],Tt[at]),d=rt,B=at),(ht!==w||yt!==E||$!==x||xt!==Q)&&(i.blendFuncSeparate(T[ht],T[yt],T[$],T[xt]),w=ht,E=yt,x=$,Q=xt),(Xt.equals(D)===!1||he!==y)&&(i.blendColor(Xt.r,Xt.g,Xt.b,he),D.copy(Xt),y=he),p=R,C=!1}function Mt(R,rt){R.side===Se?dt(i.CULL_FACE):nt(i.CULL_FACE);let ht=R.side===Ke;rt&&(ht=!ht),Ft(ht),R.blending===as&&R.transparent===!1?zt(pi):zt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let yt=R.stencilWrite;a.setTest(yt),yt&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),St(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(R){M!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),M=R)}function Qt(R){R!==Ch?(nt(i.CULL_FACE),R!==b&&(R===Ol?i.cullFace(i.BACK):R===xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),b=R}function qt(R){R!==F&&(O&&i.lineWidth(R),F=R)}function St(R,rt,ht){R?(nt(i.POLYGON_OFFSET_FILL),(L!==rt||k!==ht)&&(i.polygonOffset(rt,ht),L=rt,k=ht)):dt(i.POLYGON_OFFSET_FILL)}function Jt(R){R?nt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function re(R){R===void 0&&(R=i.TEXTURE0+K-1),P!==R&&(i.activeTexture(R),P=R)}function Et(R,rt,ht){ht===void 0&&(P===null?ht=i.TEXTURE0+K-1:ht=P);let yt=tt[ht];yt===void 0&&(yt={type:void 0,texture:void 0},tt[ht]=yt),(yt.type!==R||yt.texture!==rt)&&(P!==ht&&(i.activeTexture(ht),P=ht),i.bindTexture(R,rt||z[R]),yt.type=R,yt.texture=rt)}function I(){let R=tt[P];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function st(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Dt(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function _t(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function lt(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(R){Kt.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Kt.copy(R))}function Ht(R){Zt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Zt.copy(R))}function Ut(R,rt){let ht=c.get(rt);ht===void 0&&(ht=new WeakMap,c.set(rt,ht));let yt=ht.get(R);yt===void 0&&(yt=i.getUniformBlockIndex(rt,R.name),ht.set(R,yt))}function ft(R,rt){let yt=c.get(rt).get(R);l.get(rt)!==yt&&(i.uniformBlockBinding(rt,yt,R.__bindingPointIndex),l.set(rt,yt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},P=null,tt={},A={},h=new WeakMap,f=[],g=null,m=!1,p=null,d=null,w=null,E=null,B=null,x=null,Q=null,D=new pt(0,0,0),y=0,C=!1,M=null,b=null,F=null,L=null,k=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:dt,bindFramebuffer:U,drawBuffers:et,useProgram:Bt,setBlending:zt,setMaterial:Mt,setFlipSided:Ft,setCullFace:Qt,setLineWidth:qt,setPolygonOffset:St,setScissorTest:Jt,activeTexture:re,bindTexture:Et,unbindTexture:I,compressedTexImage2D:v,compressedTexImage3D:Y,texImage2D:_t,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:ft,texStorage2D:it,texStorage3D:Dt,texSubImage2D:j,texSubImage3D:st,compressedTexSubImage2D:X,compressedTexSubImage3D:Rt,scissor:gt,viewport:Ht,reset:Wt}}function x0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,A,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,v){return f?new OffscreenCanvas(I,v):Zs("canvas")}function m(I,v,Y){let j=1,st=Et(I);if((st.width>Y||st.height>Y)&&(j=Y/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(j*st.width),Rt=Math.floor(j*st.height);A===void 0&&(A=g(X,Rt));let it=v?g(X,Rt):A;return it.width=X,it.height=Rt,it.getContext("2d").drawImage(I,0,0,X,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+X+"x"+Rt+")."),it}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,v,Y,j,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=v;if(v===i.RED&&(Y===i.FLOAT&&(X=i.R32F),Y===i.HALF_FLOAT&&(X=i.R16F),Y===i.UNSIGNED_BYTE&&(X=i.R8)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.R8UI),Y===i.UNSIGNED_SHORT&&(X=i.R16UI),Y===i.UNSIGNED_INT&&(X=i.R32UI),Y===i.BYTE&&(X=i.R8I),Y===i.SHORT&&(X=i.R16I),Y===i.INT&&(X=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(X=i.RG32F),Y===i.HALF_FLOAT&&(X=i.RG16F),Y===i.UNSIGNED_BYTE&&(X=i.RG8)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RG8UI),Y===i.UNSIGNED_SHORT&&(X=i.RG16UI),Y===i.UNSIGNED_INT&&(X=i.RG32UI),Y===i.BYTE&&(X=i.RG8I),Y===i.SHORT&&(X=i.RG16I),Y===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGB16UI),Y===i.UNSIGNED_INT&&(X=i.RGB32UI),Y===i.BYTE&&(X=i.RGB8I),Y===i.SHORT&&(X=i.RGB16I),Y===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),Y===i.UNSIGNED_INT&&(X=i.RGBA32UI),Y===i.BYTE&&(X=i.RGBA8I),Y===i.SHORT&&(X=i.RGBA16I),Y===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let Rt=st?Wr:ce.getTransfer(j);Y===i.FLOAT&&(X=i.RGBA32F),Y===i.HALF_FLOAT&&(X=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(X=Rt===ge?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function B(I,v){let Y;return I?v===null||v===Wi||v===lr?Y=i.DEPTH24_STENCIL8:v===On?Y=i.DEPTH32F_STENCIL8:v===ar&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wi||v===lr?Y=i.DEPTH_COMPONENT24:v===On?Y=i.DEPTH_COMPONENT32F:v===ar&&(Y=i.DEPTH_COMPONENT16),Y}function x(I,v){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function Q(I){let v=I.target;v.removeEventListener("dispose",Q),y(v),v.isVideoTexture&&u.delete(v)}function D(I){let v=I.target;v.removeEventListener("dispose",D),M(v)}function y(I){let v=n.get(I);if(v.__webglInit===void 0)return;let Y=I.source,j=h.get(Y);if(j){let st=j[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&C(I),Object.keys(j).length===0&&h.delete(Y)}n.remove(I)}function C(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let Y=I.source,j=h.get(Y);delete j[v.__cacheKey],o.memory.textures--}function M(I){let v=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let st=0;st<v.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(v.__webglFramebuffer[j][st]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=I.textures;for(let j=0,st=Y.length;j<st;j++){let X=n.get(Y[j]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(Y[j])}n.remove(I)}let b=0;function F(){b=0}function L(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function k(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function K(I,v){let Y=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,I,v);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function O(I,v){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){z(Y,I,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function q(I,v){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){z(Y,I,v);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function V(I,v){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){nt(Y,I,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let P={[Ws]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},tt={[dn]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[rc]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ut={[eu]:i.NEVER,[au]:i.ALWAYS,[nu]:i.LESS,[$l]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function kt(I,v){if(v.type===On&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===xn||v.magFilter===rc||v.magFilter===Io||v.magFilter===$n||v.minFilter===xn||v.minFilter===rc||v.minFilter===Io||v.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,P[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,P[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,P[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tt[v.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tt[v.minFilter]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dn||v.minFilter!==Io&&v.minFilter!==$n||v.type===On&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(I,v){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",Q));let j=v.source,st=h.get(j);st===void 0&&(st={},h.set(j,st));let X=k(v);if(X!==I.__cacheKey){st[X]===void 0&&(st[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[X].usedTimes++;let Rt=st[I.__cacheKey];Rt!==void 0&&(st[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&C(v)),I.__cacheKey=X,I.__webglTexture=st[X].texture}return Y}function Zt(I,v,Y){return Math.floor(Math.floor(I/Y)/v)}function Ct(I,v,Y,j){let X=I.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,j,v.data);else{X.sort((lt,gt)=>lt.start-gt.start);let Rt=0;for(let lt=1;lt<X.length;lt++){let gt=X[Rt],Ht=X[lt],Ut=gt.start+gt.count,ft=Zt(Ht.start,v.width,4),Wt=Zt(gt.start,v.width,4);Ht.start<=Ut+1&&ft===Wt&&Zt(Ht.start+Ht.count-1,v.width,4)===ft?gt.count=Math.max(gt.count,Ht.start+Ht.count-gt.start):(++Rt,X[Rt]=Ht)}X.length=Rt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),_t=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let lt=0,gt=X.length;lt<gt;lt++){let Ht=X[lt],Ut=Math.floor(Ht.start/4),ft=Math.ceil(Ht.count/4),Wt=Ut%v.width,R=Math.floor(Ut/v.width),rt=ft,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),e.texSubImage2D(i.TEXTURE_2D,0,Wt,R,rt,ht,Y,j,v.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function z(I,v,Y){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);let st=Kt(I,v),X=v.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+Y);let Rt=n.get(X);if(X.version!==Rt.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);let it=ce.getPrimaries(ce.workingColorSpace),Dt=v.colorSpace===Bi?null:ce.getPrimaries(v.colorSpace),_t=v.colorSpace===Bi||it===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let lt=m(v.image,!1,s.maxTextureSize);lt=re(v,lt);let gt=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),Ut=E(v.internalFormat,gt,Ht,v.colorSpace,v.isVideoTexture);kt(j,v);let ft,Wt=v.mipmaps,R=v.isVideoTexture!==!0,rt=Rt.__version===void 0||st===!0,ht=X.dataReady,yt=x(v,lt);if(v.isDepthTexture)Ut=B(v.format===Ar,v.type),rt&&(R?e.texStorage2D(i.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,gt,Ht,null));else if(v.isDataTexture)if(Wt.length>0){R&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Ut,Wt[0].width,Wt[0].height);for(let at=0,$=Wt.length;at<$;at++)ft=Wt[at],R?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,gt,Ht,ft.data):e.texImage2D(i.TEXTURE_2D,at,Ut,ft.width,ft.height,0,gt,Ht,ft.data);v.generateMipmaps=!1}else R?(rt&&e.texStorage2D(i.TEXTURE_2D,yt,Ut,lt.width,lt.height),ht&&Ct(v,lt,gt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,gt,Ht,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){R&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Ut,Wt[0].width,Wt[0].height,lt.depth);for(let at=0,$=Wt.length;at<$;at++)if(ft=Wt[at],v.format!==bn)if(gt!==null)if(R){if(ht)if(v.layerUpdates.size>0){let xt=aA(ft.width,ft.height,v.format,v.type);for(let Xt of v.layerUpdates){let he=ft.data.subarray(Xt*xt/ft.data.BYTES_PER_ELEMENT,(Xt+1)*xt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Xt,ft.width,ft.height,1,gt,he)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ft.width,ft.height,lt.depth,gt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Ut,ft.width,ft.height,lt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,ft.width,ft.height,lt.depth,gt,Ht,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Ut,ft.width,ft.height,lt.depth,0,gt,Ht,ft.data)}else{R&&rt&&e.texStorage2D(i.TEXTURE_2D,yt,Ut,Wt[0].width,Wt[0].height);for(let at=0,$=Wt.length;at<$;at++)ft=Wt[at],v.format!==bn?gt!==null?R?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,gt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Ut,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ft.width,ft.height,gt,Ht,ft.data):e.texImage2D(i.TEXTURE_2D,at,Ut,ft.width,ft.height,0,gt,Ht,ft.data)}else if(v.isDataArrayTexture)if(R){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Ut,lt.width,lt.height,lt.depth),ht)if(v.layerUpdates.size>0){let at=aA(lt.width,lt.height,v.format,v.type);for(let $ of v.layerUpdates){let xt=lt.data.subarray($*at/lt.data.BYTES_PER_ELEMENT,($+1)*at/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,lt.width,lt.height,1,gt,Ht,xt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,gt,Ht,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,gt,Ht,lt.data);else if(v.isData3DTexture)R?(rt&&e.texStorage3D(i.TEXTURE_3D,yt,Ut,lt.width,lt.height,lt.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,gt,Ht,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,gt,Ht,lt.data);else if(v.isFramebufferTexture){if(rt)if(R)e.texStorage2D(i.TEXTURE_2D,yt,Ut,lt.width,lt.height);else{let at=lt.width,$=lt.height;for(let xt=0;xt<yt;xt++)e.texImage2D(i.TEXTURE_2D,xt,Ut,at,$,0,gt,Ht,null),at>>=1,$>>=1}}else if(Wt.length>0){if(R&&rt){let at=Et(Wt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Ut,at.width,at.height)}for(let at=0,$=Wt.length;at<$;at++)ft=Wt[at],R?ht&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt,Ht,ft):e.texImage2D(i.TEXTURE_2D,at,Ut,gt,Ht,ft);v.generateMipmaps=!1}else if(R){if(rt){let at=Et(lt);e.texStorage2D(i.TEXTURE_2D,yt,Ut,at.width,at.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ht,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,gt,Ht,lt);p(v)&&d(j),Rt.__version=X.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function nt(I,v,Y){if(v.image.length!==6)return;let j=Kt(I,v),st=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let X=n.get(st);if(st.version!==X.__version||j===!0){e.activeTexture(i.TEXTURE0+Y);let Rt=ce.getPrimaries(ce.workingColorSpace),it=v.colorSpace===Bi?null:ce.getPrimaries(v.colorSpace),Dt=v.colorSpace===Bi||Rt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let _t=v.isCompressedTexture||v.image[0].isCompressedTexture,lt=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let $=0;$<6;$++)!_t&&!lt?gt[$]=m(v.image[$],!0,s.maxCubemapSize):gt[$]=lt?v.image[$].image:v.image[$],gt[$]=re(v,gt[$]);let Ht=gt[0],Ut=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),Wt=E(v.internalFormat,Ut,ft,v.colorSpace),R=v.isVideoTexture!==!0,rt=X.__version===void 0||j===!0,ht=st.dataReady,yt=x(v,Ht);kt(i.TEXTURE_CUBE_MAP,v);let at;if(_t){R&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Ht.width,Ht.height);for(let $=0;$<6;$++){at=gt[$].mipmaps;for(let xt=0;xt<at.length;xt++){let Xt=at[xt];v.format!==bn?Ut!==null?R?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Xt.width,Xt.height,Ut,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,0,0,Xt.width,Xt.height,Ut,ft,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt,Wt,Xt.width,Xt.height,0,Ut,ft,Xt.data)}}}else{if(at=v.mipmaps,R&&rt){at.length>0&&yt++;let $=Et(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,$.width,$.height)}for(let $=0;$<6;$++)if(lt){R?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,gt[$].width,gt[$].height,Ut,ft,gt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Wt,gt[$].width,gt[$].height,0,Ut,ft,gt[$].data);for(let xt=0;xt<at.length;xt++){let he=at[xt].image[$].image;R?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,he.width,he.height,Ut,ft,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Wt,he.width,he.height,0,Ut,ft,he.data)}}else{R?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ut,ft,gt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Wt,Ut,ft,gt[$]);for(let xt=0;xt<at.length;xt++){let Xt=at[xt];R?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,0,0,Ut,ft,Xt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xt+1,Wt,Ut,ft,Xt.image[$])}}}p(v)&&d(i.TEXTURE_CUBE_MAP),X.__version=st.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function dt(I,v,Y,j,st,X){let Rt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),Dt=E(Y.internalFormat,Rt,it,Y.colorSpace),_t=n.get(v),lt=n.get(Y);if(lt.__renderTarget=v,!_t.__hasExternalTextures){let gt=Math.max(1,v.width>>X),Ht=Math.max(1,v.height>>X);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,X,Dt,gt,Ht,v.depth,0,Rt,it,null):e.texImage2D(st,X,Dt,gt,Ht,0,Rt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,st,lt.__webglTexture,0,qt(v)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,st,lt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(I,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let j=v.depthTexture,st=j&&j.isDepthTexture?j.type:null,X=B(v.stencilBuffer,st),Rt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=qt(v);St(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,X,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let j=v.textures;for(let st=0;st<j.length;st++){let X=j[st],Rt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),Dt=E(X.internalFormat,Rt,it,X.colorSpace),_t=qt(v);Y&&St(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Dt,v.width,v.height):St(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,Dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let st=j.__webglTexture,X=qt(v);if(v.depthTexture.format===Ks)St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(v.depthTexture.format===Ar)St(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Bt(I){let v=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=j}if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let j=I.texture.mipmaps;j&&j.length>0?et(v.__webglFramebuffer[0],I):et(v.__webglFramebuffer,I)}else if(Y){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),U(v.__webglDepthbuffer[j],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,X)}}else{let j=I.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),U(v.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(I,v,Y){let j=n.get(I);v!==void 0&&dt(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Bt(I)}function T(I){let v=I.texture,Y=n.get(I),j=n.get(v);I.addEventListener("dispose",D);let st=I.textures,X=I.isWebGLCubeRenderTarget===!0,Rt=st.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,o.memory.textures++),X){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let Dt=0;Dt<v.mipmaps.length;Dt++)Y.__webglFramebuffer[it][Dt]=i.createFramebuffer()}else Y.__webglFramebuffer[it]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)Y.__webglFramebuffer[it]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let it=0,Dt=st.length;it<Dt;it++){let _t=n.get(st[it]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<st.length;it++){let Dt=st[it];Y.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let _t=r.convert(Dt.format,Dt.colorSpace),lt=r.convert(Dt.type),gt=E(Dt.internalFormat,_t,lt,Dt.colorSpace,I.isXRRenderTarget===!0),Ht=qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,gt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),U(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),kt(i.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)dt(Y.__webglFramebuffer[it][Dt],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt);else dt(Y.__webglFramebuffer[it],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let it=0,Dt=st.length;it<Dt;it++){let _t=st[it],lt=n.get(_t),gt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,lt.__webglTexture),kt(gt,_t),dt(Y.__webglFramebuffer,I,_t,i.COLOR_ATTACHMENT0+it,gt,0),p(_t)&&d(gt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),kt(it,v),v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)dt(Y.__webglFramebuffer[Dt],I,v,i.COLOR_ATTACHMENT0,it,Dt);else dt(Y.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,it,0);p(v)&&d(it),e.unbindTexture()}I.depthBuffer&&Bt(I)}function zt(I){let v=I.textures;for(let Y=0,j=v.length;Y<j;Y++){let st=v[Y];if(p(st)){let X=w(I),Rt=n.get(st).__webglTexture;e.bindTexture(X,Rt),d(X),e.unbindTexture()}}}let Mt=[],Ft=[];function Qt(I){if(I.samples>0){if(St(I)===!1){let v=I.textures,Y=I.width,j=I.height,st=i.COLOR_BUFFER_BIT,X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),it=v.length>1;if(it)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Dt=I.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let lt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,Y,j,0,0,Y,j,st,i.NEAREST),l===!0&&(Mt.length=0,Ft.length=0,Mt.push(i.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Mt.push(X),Ft.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let lt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function qt(I){return Math.min(s.maxSamples,I.samples)}function St(I){let v=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Jt(I){let v=o.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function re(I,v){let Y=I.colorSpace,j=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==ls&&Y!==Bi&&(ce.getTransfer(Y)===ge?(j!==bn||st!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),v}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Tt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=St}function M0(i,t){function e(n,s=Bi){let r,o=ce.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===ql)return i.RGB;if(n===bn)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===jl)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===bo||n===To||n===_o||n===Fo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===gc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===Bc||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===Bc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===Cc||n===xc||n===Mc||n===Qc||n===vc||n===Dc||n===yc||n===Sc||n===Ic||n===bc||n===Tc||n===_c||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Uc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Gc||n===Nc||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v0=`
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

}`,EA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Q0,fragmentShader:v0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},CA=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,A=null,h=null,f=null,g=null,m=typeof XRWebGLBinding<"u",p=new EA,d={},w=e.getContextAttributes(),E=null,B=null,x=[],Q=[],D=new bt,y=null,C=new We;C.viewport=new Me;let M=new We;M.viewport=new Me;let b=[C,M],F=new Xa,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let nt=x[z];return nt===void 0&&(nt=new nr,x[z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(z){let nt=x[z];return nt===void 0&&(nt=new nr,x[z]=nt),nt.getGripSpace()},this.getHand=function(z){let nt=x[z];return nt===void 0&&(nt=new nr,x[z]=nt),nt.getHandSpace()};function K(z){let nt=Q.indexOf(z.inputSource);if(nt===-1)return;let dt=x[nt];dt!==void 0&&(dt.update(z.inputSource,z.frame,c||o),dt.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let z=0;z<x.length;z++){let nt=Q[z];nt!==null&&(Q[z]=null,x[z].disconnect(nt))}L=null,k=null,p.reset();for(let z in d)delete d[z];t.setRenderTarget(E),f=null,h=null,A=null,s=null,B=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return A===null&&m&&(A=new XRWebGLBinding(s,e)),A},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(D),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,U=null,et=null;w.depth&&(et=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=w.stencil?Ar:Ks,U=w.stencil?lr:Wi);let Bt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};A=this.getBinding(),h=A.createProjectionLayer(Bt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),B=new Zn(h.textureWidth,h.textureHeight,{format:bn,type:Hn,depthTexture:new lo(h.textureWidth,h.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let dt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),B=new Zn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(z){for(let nt=0;nt<z.removed.length;nt++){let dt=z.removed[nt],U=Q.indexOf(dt);U>=0&&(Q[U]=null,x[U].disconnect(dt))}for(let nt=0;nt<z.added.length;nt++){let dt=z.added[nt],U=Q.indexOf(dt);if(U===-1){for(let Bt=0;Bt<x.length;Bt++)if(Bt>=Q.length){Q.push(dt),U=Bt;break}else if(Q[Bt]===null){Q[Bt]=dt,U=Bt;break}if(U===-1)break}let et=x[U];et&&et.connect(dt)}}let V=new _,P=new _;function tt(z,nt,dt){V.setFromMatrixPosition(nt.matrixWorld),P.setFromMatrixPosition(dt.matrixWorld);let U=V.distanceTo(P),et=nt.projectionMatrix.elements,Bt=dt.projectionMatrix.elements,Tt=et[14]/(et[10]-1),T=et[14]/(et[10]+1),zt=(et[9]+1)/et[5],Mt=(et[9]-1)/et[5],Ft=(et[8]-1)/et[0],Qt=(Bt[8]+1)/Bt[0],qt=Tt*Ft,St=Tt*Qt,Jt=U/(-Ft+Qt),re=Jt*-Ft;if(nt.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(re),z.translateZ(Jt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),et[10]===-1)z.projectionMatrix.copy(nt.projectionMatrix),z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Et=Tt+Jt,I=T+Jt,v=qt-re,Y=St+(U-re),j=zt*T/I*Et,st=Mt*T/I*Et;z.projectionMatrix.makePerspective(v,Y,j,st,Et,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ut(z,nt){nt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(nt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let nt=z.near,dt=z.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(dt=p.depthFar)),F.near=M.near=C.near=nt,F.far=M.far=C.far=dt,(L!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,k=F.far),F.layers.mask=z.layers.mask|6,C.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let U=z.parent,et=F.cameras;ut(F,U);for(let Bt=0;Bt<et.length;Bt++)ut(et[Bt],U);et.length===2?tt(F,C,M):F.projectionMatrix.copy(C.projectionMatrix),kt(z,F,U)};function kt(z,nt,dt){dt===null?z.matrix.copy(nt.matrixWorld):(z.matrix.copy(dt.matrixWorld),z.matrix.invert(),z.matrix.multiply(nt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(nt.projectionMatrix),z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Xs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(z){return d[z]};let Kt=null;function Zt(z,nt){if(u=nt.getViewerPose(c||o),g=nt,u!==null){let dt=u.views;f!==null&&(t.setRenderTargetFramebuffer(B,f.framebuffer),t.setRenderTarget(B));let U=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,U=!0);for(let T=0;T<dt.length;T++){let zt=dt[T],Mt=null;if(f!==null)Mt=f.getViewport(zt);else{let Qt=A.getViewSubImage(h,zt);Mt=Qt.viewport,T===0&&(t.setRenderTargetTextures(B,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(B))}let Ft=b[T];Ft===void 0&&(Ft=new We,Ft.layers.enable(T),Ft.viewport=new Me,b[T]=Ft),Ft.matrix.fromArray(zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),T===0&&(F.matrix.copy(Ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),U===!0&&F.cameras.push(Ft)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){A=n.getBinding();let T=A.getDepthInformation(dt[0]);T&&T.isValid&&T.texture&&p.init(T,s.renderState)}if(et&&et.includes("camera-access")&&m){t.state.unbindTexture(),A=n.getBinding();for(let T=0;T<dt.length;T++){let zt=dt[T].camera;if(zt){let Mt=d[zt];Mt||(Mt=new Ao,d[zt]=Mt);let Ft=A.getCameraImage(zt);Mt.sourceTexture=Ft}}}}for(let dt=0;dt<x.length;dt++){let U=Q[dt],et=x[dt];U!==null&&et!==void 0&&et.update(U,nt,c||o)}Kt&&Kt(z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Ct=new Uu;Ct.setAnimationLoop(Zt),this.setAnimationLoop=function(z){Kt=z},this.dispose=function(){}}},ps=new Re,D0=new Ae;function y0(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,iA(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,E,B){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),A(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&f(p,d,B)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,w,E):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ke&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ke&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=t.get(d),E=w.envMap,B=w.envMapRotation;E&&(p.envMap.value=E,ps.copy(B),ps.x*=-1,ps.y*=-1,ps.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),p.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(ps)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=E*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function A(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let w=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let B=E.program;n.uniformBlockBinding(w,B)}function c(w,E){let B=s[w.id];B===void 0&&(g(w),B=u(w),s[w.id]=B,w.addEventListener("dispose",p));let x=E.program;n.updateUBOMapping(w,x);let Q=t.render.frame;r[w.id]!==Q&&(h(w),r[w.id]=Q)}function u(w){let E=A();w.__bindingPointIndex=E;let B=i.createBuffer(),x=w.__size,Q=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,x,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,B),B}function A(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let E=s[w.id],B=w.uniforms,x=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let Q=0,D=B.length;Q<D;Q++){let y=Array.isArray(B[Q])?B[Q]:[B[Q]];for(let C=0,M=y.length;C<M;C++){let b=y[C];if(f(b,Q,C,x)===!0){let F=b.__offset,L=Array.isArray(b.value)?b.value:[b.value],k=0;for(let K=0;K<L.length;K++){let O=L[K],q=m(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+k,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,E,B,x){let Q=w.value,D=E+"_"+B;if(x[D]===void 0)return typeof Q=="number"||typeof Q=="boolean"?x[D]=Q:x[D]=Q.clone(),!0;{let y=x[D];if(typeof Q=="number"||typeof Q=="boolean"){if(y!==Q)return x[D]=Q,!0}else if(y.equals(Q)===!1)return y.copy(Q),!0}return!1}function g(w){let E=w.uniforms,B=0,x=16;for(let D=0,y=E.length;D<y;D++){let C=Array.isArray(E[D])?E[D]:[E[D]];for(let M=0,b=C.length;M<b;M++){let F=C[M],L=Array.isArray(F.value)?F.value:[F.value];for(let k=0,K=L.length;k<K;k++){let O=L[k],q=m(O),V=B%x,P=V%q.boundary,tt=V+P;B+=P,tt!==0&&x-tt<q.storage&&(B+=x-tt),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=B,B+=q.storage}}}let Q=B%x;return Q>0&&(B+=x-Q),w.__size=B,w.__cache={},this}function m(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function p(w){let E=w.target;E.removeEventListener("dispose",p);let B=o.indexOf(E.__bindingPointIndex);o.splice(B,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Jc=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),m=new Int32Array(4),p=null,d=null,w=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,x=!1;this._outputColorSpace=Je;let Q=0,D=0,y=null,C=-1,M=null,b=new Me,F=new Me,L=null,k=new pt(0),K=0,O=e.width,q=e.height,V=1,P=null,tt=null,ut=new Me(0,0,O,q),kt=new Me(0,0,O,q),Kt=!1,Zt=new sr,Ct=!1,z=!1,nt=new Ae,dt=new _,U=new Me,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Tt(){return y===null?V:1}let T=n;function zt(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:A};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",at,!1),T===null){let N="webgl2";if(T=zt(N,S),T===null)throw zt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Mt,Ft,Qt,qt,St,Jt,re,Et,I,v,Y,j,st,X,Rt,it,Dt,_t,lt,gt,Ht,Ut,ft,Wt;function R(){Mt=new Jm(T),Mt.init(),Ut=new M0(T,Mt),Ft=new Nm(T,Mt,t,Ut),Qt=new C0(T,Mt),Ft.reversedDepthBuffer&&h&&Qt.buffers.depth.setReversed(!0),qt=new Xm(T),St=new c0,Jt=new x0(T,Mt,Qt,St,Ft,Ut,qt),re=new Hm(B),Et=new zm(B),I=new eg(T),ft=new Pm(T,I),v=new Wm(T,I,qt,ft),Y=new qm(T,v,I,qt),lt=new Zm(T,Ft,Jt),it=new km(St),j=new a0(B,re,Et,Mt,Ft,ft,it),st=new y0(B,St),X=new A0,Rt=new p0(Mt),_t=new Lm(B,re,Et,Qt,Y,f,l),Dt=new w0(B,Y,Ft),Wt=new S0(T,qt,Ft,Qt),gt=new Gm(T,Mt,qt),Ht=new Km(T,Mt,qt),qt.programs=j.programs,B.capabilities=Ft,B.extensions=Mt,B.properties=St,B.renderLists=X,B.shadowMap=Dt,B.state=Qt,B.info=qt}R();let rt=new CA(B,T);this.xr=rt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let S=Mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(O,q,!1))},this.getSize=function(S){return S.set(O,q)},this.setSize=function(S,N,H=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,q=N,e.width=Math.floor(S*V),e.height=Math.floor(N*V),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(O*V,q*V).floor()},this.setDrawingBufferSize=function(S,N,H){O=S,q=N,V=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(ut)},this.setViewport=function(S,N,H,J){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,N,H,J),Qt.viewport(b.copy(ut).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(kt)},this.setScissor=function(S,N,H,J){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,N,H,J),Qt.scissor(F.copy(kt).multiplyScalar(V).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(S){Qt.setScissorTest(Kt=S)},this.setOpaqueSort=function(S){P=S},this.setTransparentSort=function(S){tt=S},this.getClearColor=function(S){return S.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,H=!0){let J=0;if(S){let G=!1;if(y!==null){let ct=y.texture.format;G=ct===uc||ct===hc||ct===Ac}if(G){let ct=y.texture.type,mt=ct===Hn||ct===Wi||ct===ar||ct===lr||ct===ac||ct===cc,It=_t.getClearColor(),vt=_t.getClearAlpha(),Ot=It.r,Vt=It.g,Gt=It.b;mt?(g[0]=Ot,g[1]=Vt,g[2]=Gt,g[3]=vt,T.clearBufferuiv(T.COLOR,0,g)):(m[0]=Ot,m[1]=Vt,m[2]=Gt,m[3]=vt,T.clearBufferiv(T.COLOR,0,m))}else J|=T.COLOR_BUFFER_BIT}N&&(J|=T.DEPTH_BUFFER_BIT),H&&(J|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),_t.dispose(),X.dispose(),Rt.dispose(),St.dispose(),re.dispose(),Et.dispose(),Y.dispose(),ft.dispose(),Wt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",An),rt.removeEventListener("sessionend",$i),Jn.stop()};function ht(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let S=qt.autoReset,N=Dt.enabled,H=Dt.autoUpdate,J=Dt.needsUpdate,G=Dt.type;R(),qt.autoReset=S,Dt.enabled=N,Dt.autoUpdate=H,Dt.needsUpdate=J,Dt.type=G}function at(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $(S){let N=S.target;N.removeEventListener("dispose",$),xt(N)}function xt(S){Xt(S),St.remove(S)}function Xt(S){let N=St.get(S).programs;N!==void 0&&(N.forEach(function(H){j.releaseProgram(H)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,J,G,ct){N===null&&(N=et);let mt=G.isMesh&&G.matrixWorld.determinant()<0,It=si(S,N,H,J,G);Qt.setMaterial(J,mt);let vt=H.index,Ot=1;if(J.wireframe===!0){if(vt=v.getWireframeAttribute(H),vt===void 0)return;Ot=2}let Vt=H.drawRange,Gt=H.attributes.position,ne=Vt.start*Ot,le=(Vt.start+Vt.count)*Ot;ct!==null&&(ne=Math.max(ne,ct.start*Ot),le=Math.min(le,(ct.start+ct.count)*Ot)),vt!==null?(ne=Math.max(ne,0),le=Math.min(le,vt.count)):Gt!=null&&(ne=Math.max(ne,0),le=Math.min(le,Gt.count));let we=le-ne;if(we<0||we===1/0)return;ft.setup(G,J,It,H,vt);let me,ue=gt;if(vt!==null&&(me=I.get(vt),ue=Ht,ue.setIndex(me)),G.isMesh)J.wireframe===!0?(Qt.setLineWidth(J.wireframeLinewidth*Tt()),ue.setMode(T.LINES)):ue.setMode(T.TRIANGLES);else if(G.isLine){let Nt=J.linewidth;Nt===void 0&&(Nt=1),Qt.setLineWidth(Nt*Tt()),G.isLineSegments?ue.setMode(T.LINES):G.isLineLoop?ue.setMode(T.LINE_LOOP):ue.setMode(T.LINE_STRIP)}else G.isPoints?ue.setMode(T.POINTS):G.isSprite&&ue.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))ue.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Nt=G._multiDrawStarts,Ce=G._multiDrawCounts,oe=G._multiDrawCount,on=vt?I.get(vt).bytesPerElement:1,Ii=St.get(J).currentProgram.getUniforms();for(let an=0;an<oe;an++)Ii.setValue(T,"_gl_DrawID",an),ue.render(Nt[an]/on,Ce[an])}else if(G.isInstancedMesh)ue.renderInstances(ne,we,G.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ce=Math.min(H.instanceCount,Nt);ue.renderInstances(ne,we,Ce)}else ue.render(ne,we)};function he(S,N,H){S.transparent===!0&&S.side===Se&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,ts(S,N,H),S.side=fi,S.needsUpdate=!0,ts(S,N,H),S.side=Se):ts(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),d=Rt.get(H),d.init(N),E.push(d),H.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),S!==H&&S.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let J=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let mt=0;mt<ct.length;mt++){let It=ct[mt];he(It,H,G),J.add(It)}else he(ct,H,G),J.add(ct)}),d=E.pop(),J},this.compileAsync=function(S,N,H=null){let J=this.compile(S,N,H);return new Promise(G=>{function ct(){if(J.forEach(function(mt){St.get(mt).currentProgram.isReady()&&J.delete(mt)}),J.size===0){G(S);return}setTimeout(ct,10)}Mt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ae=null;function wn(S){ae&&ae(S)}function An(){Jn.stop()}function $i(){Jn.start()}let Jn=new Uu;Jn.setAnimationLoop(wn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(S){ae=S,rt.setAnimationLoop(S),S===null?Jn.stop():Jn.start()},rt.addEventListener("sessionstart",An),rt.addEventListener("sessionend",$i),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(B,S,N,y),d=Rt.get(S,E.length),d.init(N),E.push(d),nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Zt.setFromProjectionMatrix(nt,Ln,N.reversedDepth),z=this.localClippingEnabled,Ct=it.init(this.clippingPlanes,z),p=X.get(S,w.length),p.init(),w.push(p),rt.enabled===!0&&rt.isPresenting===!0){let ct=B.xr.getDepthSensingMesh();ct!==null&&Ss(ct,N,-1/0,B.sortObjects)}Ss(S,N,0,B.sortObjects),p.finish(),B.sortObjects===!0&&p.sort(P,tt),Bt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Bt&&_t.addToRenderList(p,S),this.info.render.frame++,Ct===!0&&it.beginShadows();let H=d.state.shadowsArray;Dt.render(H,S,N),Ct===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,G=p.transmissive;if(d.setupLights(),N.isArrayCamera){let ct=N.cameras;if(G.length>0)for(let mt=0,It=ct.length;mt<It;mt++){let vt=ct[mt];Wn(J,G,S,vt)}Bt&&_t.render(S);for(let mt=0,It=ct.length;mt<It;mt++){let vt=ct[mt];Is(p,S,vt,vt.viewport)}}else G.length>0&&Wn(J,G,S,N),Bt&&_t.render(S),Is(p,S,N);y!==null&&D===0&&(Jt.updateMultisampleRenderTarget(y),Jt.updateRenderTargetMipmap(y)),S.isScene===!0&&S.onAfterRender(B,S,N),ft.resetDefaultState(),C=-1,M=null,E.pop(),E.length>0?(d=E[E.length-1],Ct===!0&&it.setGlobalState(B.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Ss(S,N,H,J){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Zt.intersectsSprite(S)){J&&U.setFromMatrixPosition(S.matrixWorld).applyMatrix4(nt);let mt=Y.update(S),It=S.material;It.visible&&p.push(S,mt,It,H,U.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Zt.intersectsObject(S))){let mt=Y.update(S),It=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),U.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),U.copy(mt.boundingSphere.center)),U.applyMatrix4(S.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){let vt=mt.groups;for(let Ot=0,Vt=vt.length;Ot<Vt;Ot++){let Gt=vt[Ot],ne=It[Gt.materialIndex];ne&&ne.visible&&p.push(S,mt,ne,H,U.z,Gt)}}else It.visible&&p.push(S,mt,It,H,U.z,null)}}let ct=S.children;for(let mt=0,It=ct.length;mt<It;mt++)Ss(ct[mt],N,H,J)}function Is(S,N,H,J){let G=S.opaque,ct=S.transmissive,mt=S.transparent;d.setupLightsView(H),Ct===!0&&it.setGlobalState(B.clippingPlanes,H),J&&Qt.viewport(b.copy(J)),G.length>0&&_e(G,N,H),ct.length>0&&_e(ct,N,H),mt.length>0&&_e(mt,N,H),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function Wn(S,N,H,J){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new Zn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?cr:Hn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ct=d.state.transmissionRenderTarget[J.id],mt=J.viewport||b;ct.setSize(mt.z*B.transmissionResolutionScale,mt.w*B.transmissionResolutionScale);let It=B.getRenderTarget(),vt=B.getActiveCubeFace(),Ot=B.getActiveMipmapLevel();B.setRenderTarget(ct),B.getClearColor(k),K=B.getClearAlpha(),K<1&&B.setClearColor(16777215,.5),B.clear(),Bt&&_t.render(H);let Vt=B.toneMapping;B.toneMapping=mi;let Gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),Ct===!0&&it.setGlobalState(B.clippingPlanes,J),_e(S,H,J),Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let le=0,we=N.length;le<we;le++){let me=N[le],ue=me.object,Nt=me.geometry,Ce=me.material,oe=me.group;if(Ce.side===Se&&ue.layers.test(J.layers)){let on=Ce.side;Ce.side=Ke,Ce.needsUpdate=!0,Dn(ue,H,J,Nt,Ce,oe),Ce.side=on,Ce.needsUpdate=!0,ne=!0}}ne===!0&&(Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct))}B.setRenderTarget(It,vt,Ot),B.setClearColor(k,K),Gt!==void 0&&(J.viewport=Gt),B.toneMapping=Vt}function _e(S,N,H){let J=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ct=S.length;G<ct;G++){let mt=S[G],It=mt.object,vt=mt.geometry,Ot=mt.group,Vt=mt.material;Vt.allowOverride===!0&&J!==null&&(Vt=J),It.layers.test(H.layers)&&Dn(It,N,H,vt,Vt,Ot)}}function Dn(S,N,H,J,G,ct){S.onBeforeRender(B,N,H,J,G,ct),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(B,N,H,J,S,ct),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=Ke,G.needsUpdate=!0,B.renderBufferDirect(H,N,J,G,S,ct),G.side=fi,G.needsUpdate=!0,B.renderBufferDirect(H,N,J,G,S,ct),G.side=Se):B.renderBufferDirect(H,N,J,G,S,ct),S.onAfterRender(B,N,H,J,G,ct)}function ts(S,N,H){N.isScene!==!0&&(N=et);let J=St.get(S),G=d.state.lights,ct=d.state.shadowsArray,mt=G.state.version,It=j.getParameters(S,G.state,ct,N,H),vt=j.getProgramCacheKey(It),Ot=J.programs;J.environment=S.isMeshStandardMaterial?N.environment:null,J.fog=N.fog,J.envMap=(S.isMeshStandardMaterial?Et:re).get(S.envMap||J.environment),J.envMapRotation=J.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",$),Ot=new Map,J.programs=Ot);let Vt=Ot.get(vt);if(Vt!==void 0){if(J.currentProgram===Vt&&J.lightsStateVersion===mt)return Si(S,It),Vt}else It.uniforms=j.getUniforms(S),S.onBeforeCompile(It,B),Vt=j.acquireProgram(It,vt),Ot.set(vt,Vt),J.uniforms=It.uniforms;let Gt=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=it.uniform),Si(S,It),J.needsLights=bs(S),J.lightsStateVersion=mt,J.needsLights&&(Gt.ambientLightColor.value=G.state.ambient,Gt.lightProbe.value=G.state.probe,Gt.directionalLights.value=G.state.directional,Gt.directionalLightShadows.value=G.state.directionalShadow,Gt.spotLights.value=G.state.spot,Gt.spotLightShadows.value=G.state.spotShadow,Gt.rectAreaLights.value=G.state.rectArea,Gt.ltc_1.value=G.state.rectAreaLTC1,Gt.ltc_2.value=G.state.rectAreaLTC2,Gt.pointLights.value=G.state.point,Gt.pointLightShadows.value=G.state.pointShadow,Gt.hemisphereLights.value=G.state.hemi,Gt.directionalShadowMap.value=G.state.directionalShadowMap,Gt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Gt.spotShadowMap.value=G.state.spotShadowMap,Gt.spotLightMatrix.value=G.state.spotLightMatrix,Gt.spotLightMap.value=G.state.spotLightMap,Gt.pointShadowMap.value=G.state.pointShadowMap,Gt.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Vt,J.uniformsList=null,Vt}function hn(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=fr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Si(S,N){let H=St.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function si(S,N,H,J,G){N.isScene!==!0&&(N=et),Jt.resetTextureUnits();let ct=N.fog,mt=J.isMeshStandardMaterial?N.environment:null,It=y===null?B.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:ls,vt=(J.isMeshStandardMaterial?Et:re).get(J.envMap||mt),Ot=J.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!H.morphAttributes.position,ne=!!H.morphAttributes.normal,le=!!H.morphAttributes.color,we=mi;J.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(we=B.toneMapping);let me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ue=me!==void 0?me.length:0,Nt=St.get(J),Ce=d.state.lights;if(Ct===!0&&(z===!0||S!==M)){let ze=S===M&&J.id===C;it.setState(J,S,ze)}let oe=!1;J.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ce.state.version||Nt.outputColorSpace!==It||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==vt||J.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Vt||Nt.morphTargets!==Gt||Nt.morphNormals!==ne||Nt.morphColors!==le||Nt.toneMapping!==we||Nt.morphTargetsCount!==ue)&&(oe=!0):(oe=!0,Nt.__version=J.version);let on=Nt.currentProgram;oe===!0&&(on=ts(J,N,G));let Ii=!1,an=!1,bi=!1,Ee=on.getUniforms(),un=Nt.uniforms;if(Qt.useProgram(on.program)&&(Ii=!0,an=!0,bi=!0),J.id!==C&&(C=J.id,an=!0),Ii||M!==S){Qt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ee.setValue(T,"projectionMatrix",S.projectionMatrix),Ee.setValue(T,"viewMatrix",S.matrixWorldInverse);let Oe=Ee.map.cameraPosition;Oe!==void 0&&Oe.setValue(T,dt.setFromMatrixPosition(S.matrixWorld)),Ft.logarithmicDepthBuffer&&Ee.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,an=!0,bi=!0)}if(G.isSkinnedMesh){Ee.setOptional(T,G,"bindMatrix"),Ee.setOptional(T,G,"bindMatrixInverse");let ze=G.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ee.setValue(T,"boneTexture",ze.boneTexture,Jt))}G.isBatchedMesh&&(Ee.setOptional(T,G,"batchingTexture"),Ee.setValue(T,"batchingTexture",G._matricesTexture,Jt),Ee.setOptional(T,G,"batchingIdTexture"),Ee.setValue(T,"batchingIdTexture",G._indirectTexture,Jt),Ee.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&Ee.setValue(T,"batchingColorTexture",G._colorsTexture,Jt));let fn=H.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&lt.update(G,H,on),(an||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,Ee.setValue(T,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(un.envMap.value=vt,un.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),an&&(Ee.setValue(T,"toneMappingExposure",B.toneMappingExposure),Nt.needsLights&&Kn(un,bi),ct&&J.fog===!0&&st.refreshFogUniforms(un,ct),st.refreshMaterialUniforms(un,J,V,q,d.state.transmissionRenderTarget[S.id]),fr.upload(T,hn(Nt),un,Jt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(fr.upload(T,hn(Nt),un,Jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(T,"center",G.center),Ee.setValue(T,"modelViewMatrix",G.modelViewMatrix),Ee.setValue(T,"normalMatrix",G.normalMatrix),Ee.setValue(T,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let ze=J.uniformsGroups;for(let Oe=0,Ts=ze.length;Oe<Ts;Oe++){let ri=ze[Oe];Wt.update(ri,on),Wt.bind(ri,on)}}return on}function Kn(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function bs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(S,N,H){let J=St.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),St.get(S.texture).__webglTexture=N,St.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:H,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let H=St.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};let Rr=T.createFramebuffer();this.setRenderTarget=function(S,N=0,H=0){y=S,Q=N,D=H;let J=!0,G=null,ct=!1,mt=!1;if(S){let vt=St.get(S);if(vt.__useDefaultFramebuffer!==void 0)Qt.bindFramebuffer(T.FRAMEBUFFER,null),J=!1;else if(vt.__webglFramebuffer===void 0)Jt.setupRenderTarget(S);else if(vt.__hasExternalTextures)Jt.rebindTextures(S,St.get(S.texture).__webglTexture,St.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Gt=S.depthTexture;if(vt.__boundDepthTexture!==Gt){if(Gt!==null&&St.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(S)}}let Ot=S.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let Vt=St.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?G=Vt[N][H]:G=Vt[N],ct=!0):S.samples>0&&Jt.useMultisampledRTT(S)===!1?G=St.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[H]:G=Vt,b.copy(S.viewport),F.copy(S.scissor),L=S.scissorTest}else b.copy(ut).multiplyScalar(V).floor(),F.copy(kt).multiplyScalar(V).floor(),L=Kt;if(H!==0&&(G=Rr),Qt.bindFramebuffer(T.FRAMEBUFFER,G)&&J&&Qt.drawBuffers(S,G),Qt.viewport(b),Qt.scissor(F),Qt.setScissorTest(L),ct){let vt=St.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,H)}else if(mt){let vt=N;for(let Ot=0;Ot<S.textures.length;Ot++){let Vt=St.get(S.textures[Ot]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,H,vt)}}else if(S!==null&&H!==0){let vt=St.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,vt.__webglTexture,H)}C=-1},this.readRenderTargetPixels=function(S,N,H,J,G,ct,mt,It=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt){Qt.bindFramebuffer(T.FRAMEBUFFER,vt);try{let Ot=S.textures[It],Vt=Ot.format,Gt=Ot.type;if(!Ft.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-J&&H>=0&&H<=S.height-G&&(S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(N,H,J,G,Ut.convert(Vt),Ut.convert(Gt),ct))}finally{let Ot=y!==null?St.get(y).__webglFramebuffer:null;Qt.bindFramebuffer(T.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,J,G,ct,mt,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(vt=vt[mt]),vt)if(N>=0&&N<=S.width-J&&H>=0&&H<=S.height-G){Qt.bindFramebuffer(T.FRAMEBUFFER,vt);let Ot=S.textures[It],Vt=Ot.format,Gt=Ot.type;if(!Ft.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ne),T.bufferData(T.PIXEL_PACK_BUFFER,ct.byteLength,T.STREAM_READ),S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+It),T.readPixels(N,H,J,G,Ut.convert(Vt),Ut.convert(Gt),0);let le=y!==null?St.get(y).__webglFramebuffer:null;Qt.bindFramebuffer(T.FRAMEBUFFER,le);let we=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await lu(T,we,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ne),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ct),T.deleteBuffer(ne),T.deleteSync(we),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,H=0){let J=Math.pow(2,-H),G=Math.floor(S.image.width*J),ct=Math.floor(S.image.height*J),mt=N!==null?N.x:0,It=N!==null?N.y:0;Jt.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,H,0,0,mt,It,G,ct),Qt.unbindTexture()};let qe=T.createFramebuffer(),Yo=T.createFramebuffer();this.copyTextureToTexture=function(S,N,H=null,J=null,G=0,ct=null){ct===null&&(G!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=G,G=0):ct=0);let mt,It,vt,Ot,Vt,Gt,ne,le,we,me=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(H!==null)mt=H.max.x-H.min.x,It=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Ot=H.min.x,Vt=H.min.y,Gt=H.isBox3?H.min.z:0;else{let fn=Math.pow(2,-G);mt=Math.floor(me.width*fn),It=Math.floor(me.height*fn),S.isDataArrayTexture?vt=me.depth:S.isData3DTexture?vt=Math.floor(me.depth*fn):vt=1,Ot=0,Vt=0,Gt=0}J!==null?(ne=J.x,le=J.y,we=J.z):(ne=0,le=0,we=0);let ue=Ut.convert(N.format),Nt=Ut.convert(N.type),Ce;N.isData3DTexture?(Jt.setTexture3D(N,0),Ce=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Jt.setTexture2DArray(N,0),Ce=T.TEXTURE_2D_ARRAY):(Jt.setTexture2D(N,0),Ce=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);let oe=T.getParameter(T.UNPACK_ROW_LENGTH),on=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ii=T.getParameter(T.UNPACK_SKIP_PIXELS),an=T.getParameter(T.UNPACK_SKIP_ROWS),bi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,me.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,me.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ot),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Gt);let Ee=S.isDataArrayTexture||S.isData3DTexture,un=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let fn=St.get(S),ze=St.get(N),Oe=St.get(fn.__renderTarget),Ts=St.get(ze.__renderTarget);Qt.bindFramebuffer(T.READ_FRAMEBUFFER,Oe.__webglFramebuffer),Qt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ts.__webglFramebuffer);for(let ri=0;ri<vt;ri++)Ee&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(S).__webglTexture,G,Gt+ri),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,St.get(N).__webglTexture,ct,we+ri)),T.blitFramebuffer(Ot,Vt,mt,It,ne,le,mt,It,T.DEPTH_BUFFER_BIT,T.NEAREST);Qt.bindFramebuffer(T.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||St.has(S)){let fn=St.get(S),ze=St.get(N);Qt.bindFramebuffer(T.READ_FRAMEBUFFER,qe),Qt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Yo);for(let Oe=0;Oe<vt;Oe++)Ee?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,fn.__webglTexture,G,Gt+Oe):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,fn.__webglTexture,G),un?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ze.__webglTexture,ct,we+Oe):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ze.__webglTexture,ct),G!==0?T.blitFramebuffer(Ot,Vt,mt,It,ne,le,mt,It,T.COLOR_BUFFER_BIT,T.NEAREST):un?T.copyTexSubImage3D(Ce,ct,ne,le,we+Oe,Ot,Vt,mt,It):T.copyTexSubImage2D(Ce,ct,ne,le,Ot,Vt,mt,It);Qt.bindFramebuffer(T.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else un?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(Ce,ct,ne,le,we,mt,It,vt,ue,Nt,me.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Ce,ct,ne,le,we,mt,It,vt,ue,me.data):T.texSubImage3D(Ce,ct,ne,le,we,mt,It,vt,ue,Nt,me):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ct,ne,le,mt,It,ue,Nt,me.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ct,ne,le,me.width,me.height,ue,me.data):T.texSubImage2D(T.TEXTURE_2D,ct,ne,le,mt,It,ue,Nt,me);T.pixelStorei(T.UNPACK_ROW_LENGTH,oe),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,on),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ii),T.pixelStorei(T.UNPACK_SKIP_ROWS,an),T.pixelStorei(T.UNPACK_SKIP_IMAGES,bi),ct===0&&N.generateMipmaps&&T.generateMipmap(Ce),Qt.unbindTexture()},this.initRenderTarget=function(S){St.get(S).__webglFramebuffer===void 0&&Jt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Jt.setTextureCube(S,0):S.isData3DTexture?Jt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Jt.setTexture2DArray(S,0):Jt.setTexture2D(S,0),Qt.unbindTexture()},this.resetState=function(){Q=0,D=0,y=null,Qt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function ku({lighting:i,night:t}){return{active:!1,seat:-1,peers:[],score:"",tick(){},change(){i(!t())}}}var MA="alpine.turna.logbook.1",QA=i=>i&&Number.isInteger(i.length)&&i.length>0&&i.length<300&&Number.isFinite(i.weight)&&i.weight>0&&i.weight<100&&Number.isFinite(i.distance)&&i.distance>=0&&i.distance<=80&&typeof i.bait=="string"&&i.bait.length<=42&&Number.isSafeInteger(i.time)&&i.time>0&&i.time<864e13,Yu=i=>typeof i=="string"&&i.length<16e4&&i.startsWith("data:image/jpeg;base64,");var Hu=(i,t)=>!t||i.length>t.length||i.length===t.length&&i.weight>t.weight;function I0(i){let t={count:0,best:null,list:[]},e=!0;try{i??=window.localStorage;let o=i.getItem(MA);if(o){let a=JSON.parse(o),l=(Array.isArray(a.list)?a.list:[]).filter(QA).slice(0,12);if(l.length){let c=l.reduce((u,A)=>Hu(A,u)?A:u,QA(a.best)?a.best:null);t={list:l,best:c,count:Number.isSafeInteger(a.count)&&a.count>=l.length?a.count:l.length}}}}catch{e=!1}let n=()=>{if(i)try{i.setItem(MA,JSON.stringify(t)),e=!0}catch{try{i.setItem(MA,JSON.stringify(t,(o,a)=>o==="shot"?void 0:a)),e=!0}catch{e=!1}}};function s(o,a,l=Date.now()){let c={time:l,bait:o.bait,length:o.length,weight:o.weight,distance:Math.round(o.castDistance*10)/10,night:!!a};if(!QA(c))return;let u=Hu(c,t.best);return u&&(t.best=c),t.list.unshift(c),t.list.length=Math.min(12,t.list.length),t.count++,n(),{record:u,row:c}}function r(o,a){!Yu(a)||!t.list.includes(o)&&t.best!==o||(o.shot=a,n())}return{log:s,photo:r,get data(){return t},get saving(){return e}}}var vA=(i,t=0)=>i.toFixed(t).replace(".",","),Ou=new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),Xe=i=>document.getElementById(i);function Vu(){let i=I0(),t=null,e=0,n=null,s=!1,r=Xe("album");function o(u){n=u,Xe("albumName").textContent=i.data.best?.time===u.time?"En uzun av\u0131n":"G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131",Xe("detail").textContent=u.length+" cm  \xB7  "+vA(u.weight,2)+" kg",Xe("when").textContent=Ou.format(u.time)+"  \xB7  "+(u.night?"Kuzey \u0131\u015F\u0131klar\u0131":"G\xFCn do\u011Fumu"),Xe("how").textContent=u.bait+"  \xB7  "+vA(u.distance,1)+" m at\u0131\u015F";let A=Xe("memory"),h=Xe("saveImage");A.hidden=h.hidden=!Yu(u.shot),A.hidden?(A.removeAttribute("src"),h.removeAttribute("href")):(A.src=h.href=u.shot,h.download="Turna-"+u.length+"cm-"+u.time+".jpg");for(let f of Xe("entries").children)f.setAttribute("aria-pressed",String(f.dataset.k===String(u.time)))}function a(){let{best:u,count:A,list:h}=i.data;if(Xe("journalInfo").textContent=i.saving?A?"Son 12 av ve rekorun bu taray\u0131c\u0131da saklan\u0131r.":"\u0130lk bal\u0131\u011F\u0131n\u0131 yakalad\u0131\u011F\u0131nda boyu, a\u011F\u0131rl\u0131\u011F\u0131 ve kulland\u0131\u011F\u0131n yem burada g\xF6r\xFCnecek.":"Taray\u0131c\u0131 kayd\u0131na eri\u015Filemedi. Bu oturumda saklan\u0131r.",Xe("entries").replaceChildren(),Xe("entry").hidden=Xe("stats").hidden=Xe("rowsTitle").hidden=!h.length,!!h.length){Xe("total").textContent=String(A),Xe("best").textContent=u.length+" cm",Xe("jumpToBest").onclick=()=>o(u);for(let f of h){let g=document.createElement("button");g.dataset.k=f.time;let m=[f.length+" cm",vA(f.weight,2)+" kg",f.bait,Ou.format(f.time)];for(let p of m){let d=document.createElement("span");d.textContent=p,g.append(d)}g.onclick=()=>o(f),Xe("entries").append(g)}o(h[0])}}function l(u,A,h,f){let g=i.log(u,A);g&&(s=g.record,t=f?null:g.row,e=h+.81)}function c(u,A,h){if(!t)return;if(u.phase!=="landed"){t=null;return}if(A<e)return;let f=t;t=null;let g=document.createElement("canvas"),m=h.width/h.height,p=Math.min(h.width,Math.round(h.height*1.52)),d=Math.min(h.height,Math.round(p*.53)),w=Math.min(h.height-d,Math.max(0,Math.round(h.height*(m<.86?.644:.672)-d*.55)));g.width=640,g.height=Math.round(g.width*d/p);try{g.getContext("2d").drawImage(h,(h.width-p)/2,w,p,d,0,0,g.width,g.height),g.toBlob(E=>{if(!E)return;let B=new FileReader;B.onload=()=>{i.photo(f,B.result),r.open&&n===f&&o(f)},B.readAsDataURL(E)},"image/jpeg",.84)}catch{}}return{render:a,register:l,shot:c,get count(){return i.data.count},get record(){return s}}}var zu=9.81,Ju=64,gr=11,b0=193273,{sin:T0,cos:_0,sqrt:F0,min:DA,max:yA}=Math,R0=`
  attribute vec4 source;
  attribute vec4 launch;
  attribute vec3 bead;
  uniform float now;
  varying vec2 local, lightDir;
  varying float opacity, flash;
  void main() {
    float t=clamp(now-source.w,0.,launch.w);
    vec3 p=source.xyz+launch.xyz*t;
    p.y-=4.905*t*t;
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec3 motion=mat3(modelViewMatrix)*(launch.xyz-vec3(0.,9.81*t,0.));
    vec2 slope=motion.xy-motion.z*eye.xy/min(eye.z,-.02);
    float speed=length(slope);
    vec2 axis=speed>.001?slope/speed:vec2(0.,1.);
    vec2 side=vec2(axis.y,-axis.x);

    // Slight elongation along the projected velocity. Spread a distant
    // glint over a small angle, reducing its opacity to avoid aliasing.
    float radius=max(bead.x,min(.034,-eye.z*.00185));
    float aspect=1.+min(.81,speed*.29);
    eye.xy+=radius*(side*position.x+axis*position.y*aspect);
    gl_Position=projectionMatrix*eye;
    local=position.xy;
    vec3 light=mat3(viewMatrix)*normalize(vec3(-.48,.292,-1.));
    lightDir=vec2(dot(light.xy,side),dot(light.xy,axis))*.59;
    flash=.62+.38*sin(bead.z+t*28.+speed*.58);
    float fade=smoothstep(0.,.018,t)*smoothstep(0.,.058,launch.w-t);
    opacity=fade*bead.y*smoothstep(.18,.53,-eye.z)*(.5+.5*bead.x/radius);
  }
`,U0=`
  varying vec2 local, lightDir;
  varying float opacity, flash;
  uniform vec3 lamp;
  void main(){
    float r2=dot(local,local);
    float edge=1.-smoothstep(.47,1.,r2);
    vec2 h=local-lightDir;
    float glint=exp(-13.*dot(h,h))*flash;
    float rim=smoothstep(.16,.76,r2);
    float sun=smoothstep(.16,.98,lamp.r);
    vec3 tint=mix(vec3(.055,.24,.39),vec3(.43,.78,.94),rim);
    tint*=.53+.47*sun;
    tint+=glint*mix(vec3(.51,.83,1.08),vec3(1.36,1.49,1.54),sun);
    gl_FragColor=vec4(tint,edge*opacity*min(1.,.44+.46*rim+.79*glint));
    #include <colorspace_fragment>
  }
`;function Wu(i){let t=new Float32Array(Ju*gr),e=new Qo(t,gr);e.setUsage(ti);let n=new Mo;n.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("source",new ki(e,4,0)),n.setAttribute("launch",new ki(e,4,4)),n.setAttribute("bead",new ki(e,3,8));let s={value:0},r=i.children.find(w=>w.isDirectionalLight),o=new ye({uniforms:{now:s,lamp:{value:r?.color??new pt(16765854)}},vertexShader:R0,fragmentShader:U0,depthWrite:!1,transparent:!0}),a=new se(n,o);a.name="Su damlalar\u0131",a.frustumCulled=!1,a.renderOrder=2,i.add(a);let l,c,u,A,h,f;function g(){return c=Math.imul(1664525,c)+1013904223>>>0,c/4294967296}function m(){l=n.instanceCount=s.value=0,a.visible=!1,c=b0,u=1/0,A=-1/0,h=f=0}m();function p(w,E){if(!E||!Number.isFinite(E.x+E.z))return;let B=Number.isFinite(E.strength)?DA(1,yA(0,E.strength)):.5;if(B===0)return;let x=E.x,Q=E.z,D=s.value-A<.062&&(x-h)**2+(Q-f)**2<.16,y,C,M,b=!1;switch(w){case"splash":if(D)return;y=7+Math.round(B*17),C=.87+B*2.04,M=.54+B*1.17;break;case"bite":y=8,C=1.05,M=.66;break;case"hook":y=22,C=2.78,M=1.42;break;case"pull":y=14,C=2.26,M=1.64;break;case"land":y=9,C=1.1,M=.86;break;case"release":y=6,C=.18,M=.22,b=!0;break;case"ripple":if(B<.4||D)return;y=4,C=.77,M=.58;break;default:return}let F=s.value;w!=="ripple"&&(A=F,h=x,f=Q);let L=g()*6.283185,k=Number.isFinite(E.y)?E.y:0,K=b?yA(.025,k-.041):w==="land"?yA(.032,k):.014;for(let O=0;O<y&&l<Ju;O++){let q=L+O*2.39996+g()*.64,V=_0(q),P=T0(q),tt=g(),ut=b?.035+.12*g():.048+.054*g(),kt=M*(.24+.76*g()),Kt=C*(.41+.59*g())-(b?g()*.42:0),Zt=K+.014*g(),Ct=(Kt+F0(Kt*Kt+2*zu*Zt))/zu,z=gr*l++;t[z]=x+V*ut,t[z+1]=Zt,t[z+2]=Q+P*ut*(b?.32:1),t[z+3]=F,t[z+4]=V*kt,t[z+5]=Kt,t[z+6]=P*kt-(b?.45:0),t[z+7]=Ct,t[z+8]=(.003+.0085*tt*tt)*(b?.57:.82+.43*B),t[z+9]=.52+.43*g(),t[z+10]=g()*6.283185,u=DA(u,F+Ct)}n.instanceCount=l,e.needsUpdate=!0,a.visible=!0}function d(w){if(!l||!(w>0))return;let E=s.value+=w;if(E<u)return;u=1/0;let B=0;for(let x=0;x<l;x++){let Q=x*gr,D=t[Q+3]+t[Q+7];E>=D||(u=DA(u,D),B!==x&&t.copyWithin(B*gr,Q,Q+gr),B++)}B!==l&&B&&(e.needsUpdate=!0),n.instanceCount=l=B,B||(a.visible=!1,s.value=0,A=-1/0)}return{emit:p,update:d,reset:m}}function ni(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new $t,c=0;for(let u=0;u<i.length;++u){let A=i[u],h=0;if(e!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in A.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(A.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in A.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(A.morphAttributes[f])}if(t){let f;if(e)f=A.index.count;else if(A.attributes.position!==void 0)f=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,A=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let g=0;g<f.count;++g)A.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(A)}for(let u in r){let A=Ku(r[u]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,A)}for(let u in o){let A=o[u][0].length;if(A===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<A;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let g=Ku(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Ku(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new De(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let A=l/e;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<e;g++){let m=u.getComponent(h,g);a.setComponent(h+A,g,m)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Xu(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new _,new _,new _],r=new _,o=new _,a=new _,l=new _;function c(m){let p=~~(m.x*n),d=~~(m.y*n),w=~~(m.z*n);return`${p},${d},${w}`}let u=i.index?i.toNonIndexed():i,A=u.attributes.position,h={};for(let m=0,p=A.count/3;m<p;m++){let d=3*m,w=s[0].fromBufferAttribute(A,d+0),E=s[1].fromBufferAttribute(A,d+1),B=s[2].fromBufferAttribute(A,d+2);r.subVectors(B,E),o.subVectors(w,E);let x=new _().crossVectors(r,o).normalize();for(let Q=0;Q<3;Q++){let D=s[Q],y=c(D);y in h||(h[y]=[]),h[y].push(x)}}let f=new Float32Array(A.count*3),g=new De(f,3,!1);for(let m=0,p=A.count/3;m<p;m++){let d=3*m,w=s[0].fromBufferAttribute(A,d+0),E=s[1].fromBufferAttribute(A,d+1),B=s[2].fromBufferAttribute(A,d+2);r.subVectors(B,E),o.subVectors(w,E),a.crossVectors(r,o).normalize();for(let x=0;x<3;x++){let Q=s[x],D=c(Q),y=h[D];l.set(0,0,0);for(let C=0,M=y.length;C<M;C++){let b=y[C];a.dot(b)>e&&l.add(b)}l.normalize(),g.setXYZ(d+x,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}var mr={id:62,name:"Turna Kona\u011F\u0131",x:0,z:50,y:3.06770542887984,width:9,depth:10},Zu=[[23.716,-66.124,.912],[-91.032,-111.802,1.461],[54.42,-115.903,.56],[71.43,-87.261,.785],[-97.581,-125.181,.659],[-99.393,-102.596,.556],[-118.755,-99.535,.639],[-40.559,-74.71,1.049],[-45.1,-85.502,1.521],[-64.464,-71.575,.551],[-104.989,-70.841,.772],[-30.497,-106.418,1.052],[-61.233,-108.828,.901],[-22.083,-116.075,1.105],[-45.745,-127.286,.578],[-67.696,-118.934,.701],[-24.461,-98.083,1.431],[-4.539,-64.18,1.343],[-125.388,-83.861,1.043],[-122.164,-119.96,1.493],[-5.531,-126.33,.943],[-81.164,-85.092,.956],[51.562,-74.805,1.035],[-77.605,-125.708,.925],[-59.223,-79.012,.5],[-40.776,-70.044,1.217],[-116.021,-95.936,.611],[-42.08,-65.103,1.005],[-45.066,-105.813,1.396],[47.872,-114.954,1],[-15.656,-75.395,1.16],[-94.581,-92.868,1.479],[-51.376,-73.187,.546],[-72.868,-101.33,1.27],[-47.106,-76.752,1.344],[3.826,-121.129,1.456],[-56.017,-107.857,1.411],[-97.965,-85.977,1.102],[-50.601,-93.153,.714],[68.688,-63.39,.485],[-38.076,-65.072,1.119],[-93.069,-97.428,.67],[-6.271,-77.664,1.498],[18.685,-93.513,1.378],[-72.104,-120.857,.876],[13.92,-90.916,.942],[-31.097,-66.274,.724],[25.088,-61.375,1.005],[-125.129,-115.396,.933],[25.707,-111.185,.703],[-109.353,-103.418,1.149],[-88.052,-67.455,.852],[-109.637,-113.802,1.251],[-58.713,-127.541,1.238],[-111.339,-126.792,1.19],[40.112,-67.51,.513],[-53.808,-69.103,1.097],[21.787,-103.464,.666],[-24.23,-104.926,1.14],[-93.445,-90.743,.929],[71.836,-84.145,1.024],[-29.776,-85.278,.931],[54.31,-116.996,1.108],[-46.012,-78.745,1.036],[16.339,-62.084,.798],[-111.409,-80.228,.761],[-107.099,-72.155,.879],[-108.42,-67.548,1.233],[-114.387,-62.799,1.068],[16.97,-100.149,1.265],[18.083,-92.792,1.182],[17.483,-80.687,1.12],[49.01,-100.251,1.198],[48.643,-93.824,1.26],[46.521,-81.382,1.302],[-110.089,32.41,.704],[-21.748,-55.875,.752],[-80.495,-37.543,.713],[-46.469,68.289,1.077],[11.637,78.341,.754],[-66.901,-25.805,.884],[17.684,-52.901,1.392],[-55.062,1.752,.896],[-31.519,-10.717,.62],[-89.507,-14.077,.921],[-41.893,47.136,1.354],[-93.451,85.434,1.176],[-115.045,-47.55,.776],[-22.772,17.47,.507],[30.017,-58.009,1.307],[57.302,-56.13,.853],[-6.312,22.874,.979],[-14.145,64.023,.832],[-95.119,79.566,1.298],[-93.594,61.685,.816],[-43.096,6.751,1.295],[-3.546,24.511,1.195],[-47.407,-1.264,.814],[-18.707,-27.863,1.023],[-15.193,86.596,1.263],[-32.11,77.389,.535],[-13.767,99.291,.521],[-10.311,27.896,.936],[-62.167,-7.119,1.216],[-71.123,-39.061,1.212],[15.364,-26.448,1.355],[-64.34,102.879,1.392],[-88.247,41.569,1.36],[-7.956,-22.003,1.078],[24.105,-1.381,.704],[-104.997,79.687,1.374],[-116.204,-22.737,.665],[-116.863,15.869,.776],[11.739,125.409,1.065],[-98.962,54.771,.752],[-53.432,-34.582,.897],[42.956,110.776,.722],[8.44,-29.162,.566],[-35.192,61.089,.623],[-96.571,98.613,.672],[-125.674,99.791,.842],[-9.636,64.852,1.449],[38.155,-31.929,1.367],[35.051,60.939,1.158],[-38.049,55.502,.919],[-33.185,-46.841,.495],[3.663,105.795,.851],[14.642,36.177,.992],[-38.368,-60.208,.889],[-38.012,-12.167,1.288],[4.342,72.935,.606],[-121.99,11.462,.528],[-34.858,-33.564,.541],[-15.797,56.181,1.474],[-47.434,23.946,1.399],[-34.319,18.326,1.257],[-48.903,-19.713,.852],[26.78,-37.587,1.087],[41.322,-25.908,.512],[23.567,125.206,1.528],[1.206,111.164,.646],[31.651,71.859,1.229],[-126.708,83.706,.736],[-.209,100.493,1.342],[13.818,68.31,1.216],[-63.848,-48.301,1.306],[-2.626,-59.355,1.204],[1.147,113.456,1.521],[-61.599,-41.441,1.122],[-2.402,30.118,.837],[-37.314,-52.994,1.127],[68.608,117.967,1.185],[-118.303,42.487,.493],[3.734,-9.113,1.407],[16.117,85.415,1.019],[-13.65,-1.312,.917],[16.637,28.738,1.174],[-98.797,-13.94,.736],[-89.327,105.951,1.307],[-121.389,49.333,.548],[22.587,124.122,1.195],[.894,74.665,1.009],[-70.054,-22.879,.878],[-18.609,-50.105,.883],[-13.966,22.013,.803],[-3.105,4.45,.791],[8.254,100.989,.981],[-104.578,31.908,1.528],[2.409,-57.049,.789],[-63.002,-34.917,.9],[-114.747,112.604,.686],[-20.702,-25.336,1.151],[-6.731,30.033,.595],[-22.319,-29.219,1.173],[15.871,42.128,1.352],[48.324,-.176,1.043],[-51.647,-48.061,1.471],[10.462,-1.071,.99],[2.953,16.791,.95],[-34.941,29.097,.9],[43.99,-12.516,1.256],[15.201,124.846,.644],[-55.971,-60.723,1.131],[-30.576,-43.698,.486],[-125.69,55.124,.566],[-2.195,5.505,.71],[-119.405,17.412,.575],[-15.136,-10.121,.603],[-4.332,-9.096,1.026],[-107.466,23.325,1.469],[-101.03,48.471,.666],[-48.824,-59.287,.492],[37.855,119.799,1.06],[-86.771,36.027,.878],[-32.954,-34.635,.64],[-3.595,93.538,.653],[-109.144,-26.958,.887],[17.04,.991,1.342],[-59.201,21.476,1.325],[23.331,34.61,1.442],[-70.372,102.084,1.059],[-5.039,-11.42,1.138],[-85.735,104.599,1.416],[-44.691,64.803,.923],[-117.005,11.956,.87],[-3.182,-38.723,1.228],[-10.266,22.354,1.228],[-30.665,65.934,1.007],[-63.371,-29.745,1.405],[-6.259,75.781,1.127],[35.685,-1.549,.684],[-105.665,40.406,.507],[-76.944,88.291,.594],[-27.808,56.551,1.175],[-10.824,-17.31,.629],[-16.644,-16.783,1.162],[-73.985,-59.593,1.347],[-14.48,90.91,.515],[-105.197,-33.44,1.49],[-13.959,92.702,.5],[7.611,65.75,.78],[47.51,-7.672,.96],[-126.259,89.592,.578],[-15.124,39.666,1.073],[-16.402,44.958,1.08],[-16.094,51.407,1.37],[-14.741,55.196,1.358],[9.478,37.542,1.315],[10.861,45.266,.825],[10.993,50.627,1.227],[14.357,55.953,1.306],[79.547,-65.421,1.197],[79.54,-67.613,1.193],[97.393,38.3,1.261],[91.021,43.839,.976],[92.98,50.879,1.034],[98.392,57.994,.954],[124.715,37.239,.756],[124.152,44.812,1.007],[124.239,50.304,1.349],[120.528,55.372,1.264]],pr=new Int16Array(66049);{let i=atob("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XRJkEmsSchJ6EkkSqRG0EIIPKg7EDGQLHgoFCSoInQdrB5oH3QchCGYIqwjyCDkJggnLCRUKYAqsCvkKRwuVC+ULNAyEDNUMJQ12DcYNFw5nDrYOBg9WD6YP9g9HEJcQuwboBhgHSAd7B60H3gcJCDUIWwh1CIQIhQh1CFcIKwjzB7QHbgcoB+UGoAZgBigG+AXPBa8FlwWBBWsFVAU8BSUFDQX2BOAEywS3BKUElASGBHoEcARoBGEEXARYBFQEUgRQBE4ETARJBEcEQwQ/BDkEMgQqBCAEFgQMBAEE9gPrA+AD1QPLA8IDuQOyA6wDqAOkA6EDnwOcA5kDlgOSA4wDhQN8A3EDZANVA0YDNgMnAxgDCgP7Au0C3wLSAsMCtQKnApgCiAJ4AmgCWAJJAjkCKgIbAg0C/gHwAeEB0wHGAbgBqgGcAY4BfgFtAVsBSQE2ASMBEAH+AO0A3QDPAMIAtwCvAKoAqQCrALEAuQDCAM0A2ADjAO0A9gD9AAIBBAEBAf0A+QD0APAA6wDmAOAA2gDUAM4AxwDCAL0AugC3ALYAtACzALMAswCzALQAtQC3ALoAvQDCAMgAzwD/AMAB/QKZBHUGdAh/CnoMSA7PD/MQmBG2Eb0RwxHIEc8R1hHdEeQR6xHyEfkRABIHEg4SFRIdEiQSKxIyEjkSQBJIEk8SVxJeEmUSXRLsERgR/A+vDkkN4AuIClQJVwihB0IHRweIB8sHDghSCJgI3ggkCWwJtQn+CUgKlArhCi4LfAvLCxoMagy6DAoNWg2qDfoNSQ6YDucONw+GD9YPJhB2EMcG9QYlB1YHiQe7B+kHFwhBCGYIhAidCK8ItAioCIkIXggkCOIHmgdTBwUHugZ3BjMG9wXDBZgFcwVYBUEFKgUTBfwE5gTQBLsEqASWBIYEeARsBGIEWgRUBE8ESwRIBEUEQwRCBEAEPgQ7BDgENAQvBCgEIAQXBA4EBAT5A+8D5APZA88DxQO8A7QDrQOnA6MDnwOdA5oDmAOVA5EDjQOHA4ADdwNsA18DUANAAzEDIQMTAwQD9gLoAtoCzAK+Aq8CoQKSAoICcgJiAlICQgIzAiQCFQIGAvgB6gHcAc4BwAGyAaQBlwGIAXkBaAFWAUQBMQEeAQwB+gDpANkAywC/ALUArACoAKcAqgCvALcAwQDLANYA4gDsAPUA/AABAQMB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4hFXEWkQNA/QDVYM3Ap3CTsIPAeNBjsGUgaNBskGBQdDB4EHvwf/B0AIgQjECAgJTQmTCdoJIwptCrgKBAtQC54L7As6DIgM1gwkDXENvg0KDlYOog7uDjoPhw/TDxAHRQd3B6oH2wcMCDcIXgiACJsIrgi4CLkIrwibCIEIYgg+CBcI7Ae9B5AHXgcqB/4GywaYBnIGQgYLBtUFowVqBTUFDwXlBMEEpQSPBH8EcwRoBF8EVwRQBEsERgRCBD8EPAQ5BDYENAQxBC4EKwQnBCIEHAQWBA8ECAQABPkD8QPpA+ED2gPTA8wDxgPAA7kDsQOpA6EDlwONA4IDdgNqA1wDTgM/Ay8DIAMQAwAD8QLjAtQCxgK4AqoCnQKPAoECcwJkAlUCRgI2AigCGgINAgEC9QHpAd4B0gHHAbwBsAGlAZkBjQGAAXIBYwFUAUQBNAElARYBBwH5AOwA4ADWAM0AxgDBAL0AuwC5ALgAuAC5ALkAugC7ALsAuwC7ALkAtwC0ALIAsQCwAK8ArwCuAK0ArACqAKcApAChAJ8AngCdAJ4AoACjAKgArQCzALoAwQDJANEADgHdASUDyASqBqwItAqlDGIOzg/MED0RRBFLEVIRWBFfEWURbBFzEXkRgBGGEYwRkxGaEaERqBGvEbURvBHFEcwR0xHaEeER6BHsEZURzxC4D2YO8gxzC/8JqwiLB7EGLwYVBksGhQbABvwGOAd1B7MH8gcyCHIItAj3CDsJgQnHCRAKWQqkCvAKPAuJC9cLJQxzDMEMDg1bDagN8w0+DooO1g4iD20PuQ8dB1IHhQe3B+sHGQhDCGgIiQihCLIIuQi3CKkIkgh2CFUIMAgGCNkHrAd7B0gHFgfmBrMGfwZYBikG+wXcBawFegVSBScF/gTaBL8EpASNBHsEcARmBF4EVwRSBE0ESAREBEEEPgQ7BDgENQQyBC8EKwQmBCEEGwQUBA4EBwT/A/gD8QPqA+ID3APVA88DyAPBA7gDrwOlA5oDjgOBA3QDZQNWA0YDNgMmAxcDBwP4AukC2gLLAr0CsAKiApQChgJ5AmsCXAJNAj4CLwIhAhQCCAL8AfAB5QHbAdABxQG7AbABpQGZAY0BgQFzAWUBVgFHATgBKQEbAQwB/wDyAOcA3QDVAM4AyQDEAMAAvQC6ALcAtQCzALEArwCtAKsAqQCnAKQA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Twy/CjoJ2AevBtEFUAU+BXEFpgXbBREGRgZ8BrMG6gYhB1oHkwfNBwkIRQiDCMMIBAlICY0J1AkcCmYKsQr8CkgLlAvhCy0MeAzDDA0NVg2eDecNMA55DsMODA80BjkGRQZaBnUGmQbGBvcGLAdjB5YHwQfhB/oHBQj9B+sHxweNB1sHJwfrBrgGhQZNBh4G8QXEBZ0FeQVaBT8FJwUXBQgF/gT5BPME7ATlBNoEzgS8BKcEkwSABHAEZwRhBFwEVwRSBE4ESQRFBEAEPAQ3BDMELgQoBCMEHgQYBBIEDAQGBP8D+QPyA+sD4wPYA8sDuwOqA5cDgwNuA1gDQwMtAxgDBAPxAuEC0gLDArQCpgKZAosCfgJxAmUCWAJLAj4CMQIkAhYCCQL+AfMB6gHiAdoB0wHMAcUBvgG3AbABpwGeAZQBiQF+AXMBZwFbAU8BQwE4ASwBIgEYAQ4BBgH+APgA8QDnANwA0ADDALUApgCYAIkAfABvAGMAWQBRAEsASABGAEUARgBHAEkASwBNAE8ATwBPAE4ATQBLAEkASABKAE8AVwBhAG0AegCIAKUASwF5Ag8E7gX2BwgKAAzCDTkPRRDJENUQ2xDhEOcQ7RDzEPkQ/hADEQkRDxEWERwRIhEoES8RNRE7EUQRSxFSEVgRXxFlEWwRTxG4EL4PeA4BDXIL4wlqCB4HFAZfBRIFMQVkBZgFzQUCBjcGbAaiBtgGDwdGB38HuAfzBy8IbAirCOwILwlzCboJAgpLCpUK4AosC3cLwwsPDFoMpAzuDDYNfg3GDQ8OWA6hDusOIgYgBh4GHQYkBjIGSgZpBo8GvAbpBhQHPAdfB3UHiAePB38HagdEBwUH0gafBmMGNAYGBtQFrAWHBWQFRwUuBRsFCwUABfoE8wTtBOcE4ATdBNMExQSzBJ8EiwR3BGgEYARbBFYEUQRMBEcEQwQ+BDoENQQwBCsEJQQgBBoEFAQOBAgEAgT7A/QD7QPmA94D0wPFA7UDowOQA3wDZgNRAzsDJQMQA/sC6QLZAsoCuwKsAp4CkQKEAncCagJeAlECRQI4AisCHgIRAgQC+QHvAeYB3gHXAdABygHDAb0BtgGvAacBngGVAYoBfwF0AWgBXQFRAUUBOgEvASUBGwESAQkBAgH7APQA6gDfANIAxAC1AKYAlwCIAHoAbABgAFYATQBHAEMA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YgWVBDMERgR1BKUE1gQGBTgFaAWZBcgF+AUnBlcGhwa3BukGHAdQB4YHvgf4BzQIcwizCPUIOQl+CcMJCgpRCpgK4AooC28Ltgv8C0EMhgzMDBMNWw2jDe0N2wXaBdkF2AXXBdUF0gXNBcgFwAW2BaoFnQWOBX0FbAVaBUcFNQUqBScFLAUyBTIFNQUqBScFHwUNBQMF9wTxBOoE5ATdBNkE1ATQBMsEyATGBMMEwAS9BLwEuwS0BKMEiwRuBE4EMQQdBBQEDgQIBAIE/AP2A/AD6gPkA90D1gPQA8kDwQO6A7IDqgOhA5cDigN7A2oDWANEAy8DGQMDA+wC1wLCAq4CnAKMAn4CcgJmAlwCUwJLAkMCPAI1Ai4CJgIeAhYCDAIBAvYB6wHgAdYBzAHCAbkBsAGmAZ4BlQGMAYQBewFzAWsBYwFdAVYBUQFLAUYBQQE9ATgBMwEtASgBIQEbARIBCAH8AO4A3wDPAL4ArgCdAI0AfQBvAGIAVwBOAEcAQQA9ADsAOAA3ADYANAAzADEALgAqACYAIwAfABwAGwAcACAAJQAsAE4ABgFIAvED4QX2BxAKDgzPDTQPGxBnEGwQcRB2EHoQehB/EIQQihCPEJQQmhCfEKUQqhCvELUQuhDEEMoQzxDVENsQ4RDnEMAQExD6Dp0NCAxdCrcILgfbBdYEMwQIBDUEZQSVBMYE9wQoBVgFhwW1BeMFEQY/Bm4GnQbNBv4GMQdmB5wH1QcRCE8IjgjQCBIJVgmbCeAJJwptCrQK+wpBC4cLzQsRDFYMnAziDCoNcg28DdIF0gXRBdAFzwXOBcsFxwXBBboFsAWlBZgFigV7BWwFWwVKBToFKQUYBRAFDQUOBQkFCgUIBf4E/AT1BPEE6wTlBN0E2ATUBM8EywTIBMUEwgS/BL0EvAS7BLkEuASuBJoEfQRbBDkEGwQJBAIE/AP1A+8D6QPjA90D1gPQA8kDwgO7A7QDrAOkA5wDkwOJA3wDbANbA0gDNAMfAwkD8wLdAscCsgKeAo0CfQJvAmMCWAJPAkcCQAI6AjQCLgIoAiICHAIUAgsCAQL2AeoB3wHUAcoBvwG1AaoBoAGWAY0BgwF7AXIBagFiAVwBVgFRAU0BSQFGAUIBPwE8ATgBNAEvASkBIgEaAQ8BAwH1AOUA1QDFALQAowCSAIMAdABnAFsAUQBKAEQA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awOfA9MDBwQ6BGwEnQTLBPcEIAVIBW4FkwW4Bd0FAgYpBlEGewaoBtcGCgdBB3oHtQfyBy8IbgitCO0ILglwCbIJ8wk2CncKuQr7Cj0LgAvGCwwMVAydDKMFpAWlBaUFpgWmBaUFowWfBZoFkgWKBYIFegVyBWsFYwVcBVQFTQVFBT4FNgUuBSYFHQUTBQgF+wTqBNoEywTCBL4EvQS8BLsEuQS4BLcEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BKkEiQRaBCQE7wPGA7QDrQOmA58DmAORA4kDggN6A3IDaQNgA1YDTANAAzEDIAMOA/oC5QLPArgCogKLAnYCYQJOAjwCLQIhAhgCEQINAgoCCgIKAgwCDQIOAg8CDgILAgYC/wH1AekB3QHPAcABsQGiAZMBhAF2AWgBXAFRAUgBQQE8AToBOgE8AT8BRAFJAU4BUwFXAVoBWwFaAVYBTwFFATkBLAEcAQwB+wDoANYAwwCxAJ8AjgB+AG8AYwBXAE4ARQA+ADcAMQAsACYAIQAbABQADQAHAAEA+//1//D/6//o/+X/QAA/Ab8CnASyBtwI9graDGcOeQ/wD/cP+g/+DwIQBhAKEA4QEhAWEBkQHRAhECUQKRAtEDEQOhA/EEMQSBBNEFIQVhBYEPAP/w6nDQYMRwp9CMoGSQUXBEwDAAMpA1wDkAPFA/kDLAReBI4EvATnBBAFNgVbBYAFowXHBesFEQY4BmEGjAa6BuwGIgdbB5YH0QcOCEwIiwjKCAoJSwmMCc0JDwpQCpEK0goUC1cLnAviCyoMcwybBZwFnQWeBZ4FnwWeBZwFmQWUBYwFhAV9BXUFbgVoBWEFWgVUBU0FRwVABTkFMQUqBSIFGAUNBQAF8QTfBM4EwQS6BLcEuAS5BLgEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BLYEtgS0BJ4EdQRABAcE1QO0A6kDogOaA5MDjAOFA30DdQNsA2QDWgNQA0UDOQMqAxkDBgPyAt0CxwKwApkCgwJtAlkCRQI0AiUCGQIQAgkCBQIEAgQCBQIHAgkCCwIMAgwCCQIFAv4B9AHpAdwBzgHAAbABoQGSAYMBdAFnAVsBUAFHAUABOwE6AToBPQFBAUYBTAFSAVgBXAFfAWEBYAFcAVUBSwE/ATEBIQERAf8A7ADZAMYAtAChAJAAfwBwAGMAVwBNAEQAPAA1AC4AKAAiABwAFQAPAAcAAQD6//T/7v/o/+P/3//e/1MAZwH1AtwE9gYgCTYLEw2TDpMP7w/yD/MP8w/zD/UP+A/8DwAQBBAIEAwQEBAUEBgQGxAfECMQJxArEC8QPBBBEEYQOBCmD5QOJA10C6YJ2AcqBroEqQMFA+kCGwNPA4MDuAPsAx8EUASABK4E2AQABSYFSgVtBZAFswXWBfoFIAZIBnIGoAbRBgcHPwd5B7MH8ActCGsIqgjpCCkJaQmqCesJKwpsCq0K7goxC3YLvAsEDE0MkgWTBZQFlQWWBZYFlgWUBZEFjAWGBX4FdwVwBWkFYwVdBVcFUQVLBUUFPgU4BTEFKgUiBRkFDgUBBfIE4gTQBMEEtgSyBLMEtgS2BLYEtgS2BLYEtQS2BLYEtgS2BLYEtgS3BLcEtwStBI0EXQQlBO0DvwOoA6EDmQOSA4oDggN6A3IDaQNgA1YDTANBAzQDJQMUAwED7ALXAsECqgKTAn0CZwJSAj8CLgIfAhMCCgIEAgAC/wH/AQECAwIFAggCCQIJAgcCAwL8AfMB6AHbAc4BvwGwAaEBkgGDAXUBaAFbAVEBSAFBAT0BPAE9AUABRAFKAVABVgFcAWEBZQFmAWUBYQFaAVABQwE1ASUBFAECAe8A3ADIALUAogCQAH8AcABiAFUASwBBADgAMQAqACMAHAAWAA8ACAAAAPn/8//s/+b/4P/b/9b/2/9qAJIBLwMeBTwHZAlyC0INsQ6aD90P3w/iD+UP6A/rD+0P8A/zD/MP9g/6D/4PAhAGEAoQDhASEBYQGRAdECEQJRApEAAQUQ8iDpwM4QoPCUYHpQVKBFED0gLeAhADQwN3A6sD3wMSBEMEcgSfBMkE8AQVBTkFWwV9BZ8FwgXlBQsGMgZbBogGuQbuBiUHXgeZB9QHEAhOCIwIywgKCUoJignKCQoKSwqLCssKDgtTC5kL4AsqDIgFiQWKBYsFjAWNBYwFiwWIBYQFfQV1BW4FaAViBVwFVgVQBUoFRQU/BTkFMwUsBSUFHgUVBQsF/gTwBOIE0QTBBLUErgSuBLEEtQS2BLYEtQS1BLYEtgS2BLYEtgS3BLcEtwS3BLcEtgSiBHoERAQIBNIDrQOhA5kDkQOJA4EDeQNwA2cDXgNTA0kDPQMwAyEDEAP9AugC0wK8AqYCjwJ5AmMCTgI7AioCGwIPAgYCAAL9AfsB/AH+AQACAwIFAgcCBwIGAgIC+wHyAecB2wHOAcABsQGjAZQBhQF3AWsBXwFUAUwBRQFBAUABQQFEAUkBTgFUAVoBYAFlAWgBaQFoAWQBXAFSAUYBNwEnARYBBAHxAN0AygC2AKMAkQCAAHAAYQBUAEkAPwA2AC0AJQAeABcAEAAIAAAA+P/x/+r/4//d/9f/0v/N/93/hQDAAWsDYgWCB6cJrQtwDcsOnA/KD80P0A/TD9UP2A/bD94P4Q/jD+YP6Q/sD+4P9A/4D/wPABAEEAgQDBAQEBQQFxDQD/YOrA0RDEcKegi5BigF5QMKA7EC1AIGAzgDbAOfA9IDBAQ1BGQEkAS5BOAEBAUoBUoFawWNBa8F0gX3BR4GRwZ0BqQG2AYPB0cHgQe7B/cHNAhxCK8I7ggtCWwJrAnrCSsKagqrCu0KMgt4C8ALCQx8BX0FfgV/BYAFgQWABX8FfAV4BXIFawVkBV0FVwVRBUwFRgVABTsFNQUvBSkFIwUdBRYFDQUDBfgE6wTdBM8EwASzBKsEqgStBLMEtgS1BLYEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEsASRBGAEJQTqA7oDoQOZA5EDiAOAA3cDbgNkA1oDUANFAzkDLAMcAwsD+ALkAs4CuAKiAowCdgJgAkwCOQIpAhoCDgIFAv8B+wH6AfsB/AH/AQICBAIGAgYCBQICAvsB8gHoAdwB0AHCAbQBpgGXAYkBfAFvAWQBWgFSAUwBSAFHAUgBSgFOAVMBWAFeAWMBZwFpAWoBaAFjAVwBUQFFATcBJwEWAQQB8gDfAMwAuQCmAJQAgwByAGMAVgBKAD8ANQArACMAGgASAAoAAQD5//D/6P/h/9r/0//N/8j/xP/g/58A7QGnA6cFywfsCecLmw3iDpsPuA+7D74PwA/DD8YPyQ/LD84P0Q/UD9YP2Q/cD98P4g/kD+cP6g/tD/oP/g8CEAMQmQ+kDkYNnwvQCfkHPAa3BIkDzgKdAssC+wItA18DkgPEA/UDJQRTBH4EpwTOBPIEFQU3BVkFewWdBcEF5QUMBjYGYgaRBsUG+wYzB2sHpQfgBxsIVwiUCNIIEAlOCY0JzAkLCkoKigrMChELVwufC+kLbgVvBXAFcQVyBXMFcwVxBW8FawVkBV0FVwVRBUoFRQU/BTkFNAUuBSkFIwUdBRcFEAUKBQIF+QTvBOME1wTLBL4EsQSpBKYEqQSvBLQEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLcEpAR7BEMEBgTOA6YDmAOPA4cDfQN0A2oDYANWA0sDQAM0AyYDFwMGA/MC3wLKArUCnwKKAnQCYAJMAjoCKQIaAg4CBgIAAvwB+wH7Af0B/wECAgQCBgIHAgYCAgL8AfQB6gHeAdIBxQG4AaoBnAGPAYIBdgFrAWIBWgFUAVABTwFPAVEBVAFYAVwBYAFkAWcBaAFoAWUBYAFYAU0BQQE0ASUBFQEEAfIA4QDOALwAqgCYAIcAdwBoAFoATQBBADYAKwAhABcADgAEAPv/8f/n/9//1//Q/8n/w/+//7v/4v+uAAoCzgPXBQAIJAodDMcN/g6fD64Prg+uD64PsQ+zD7YPuQ+8D78PwQ/ED8cPyg/MD88P0g/VD9gP2g/dD+AP4w/aD04PTQ7dDCsLWQmGB9IFXQRFA6QClALCAvECIQNSA4QDtAPlAxMEQARrBJQEugTfBAIFJQVHBWkFjAWwBdUF/QUmBlIGgga1BuoGIQdZB5EHywcFCEAIewi3CPQIMQluCawJ6gkpCmkKqwrwCjcLgAvLC2AFYAVhBWIFYwVjBWMFYgVgBVsFVgVPBUgFQgU8BTYFMAUqBSUFHwUZBRQFDgUIBQIF+wT0BOwE4wTZBM8ExQS6BK8EqASkBKYEqwSyBLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLIEkgRgBCME5QOyA5gDjgOFA3sDcQNnA1wDUQNGAzoDLgMgAxEDAAPuAtsCxwKyAp0CiAJ0AmACTQI7AisCHAIRAggCAgL+Af0B/QH+AQECAwIGAggCCAIHAgQC/gH2AewB4QHWAckBvAGvAaIBlgGKAX4BdAFrAWMBXgFaAVgBWAFZAVoBXQFfAWIBZAFmAWYBZAFgAVoBUgFHATwBLwEhARIBAwHzAOIA0QDAAK8AnwCOAH4AbwBgAFIARQA5AC0AIQAWAAsAAAD1/+r/3//V/83/xf+//7n/tf+y/+P/vAAgAuoD9QUeCD4KMgzVDQMPmA+iD6QPpQ+nD6gPqQ+rD6wPrQ+uD68Psg+1D7cPug+9D8APwg/FD8gPyw/ND9APvA8aD/kNeQy8CuQIEwdnBQkECAOEAo0CuQLnAhYDRQN1A6QD0wMBBC0EVwR/BKYEywTuBBIFNQVYBXwFoQXHBe8FGQZFBnUGpwbcBhIHSAd/B7cH8AcpCGMInQjYCBQJUAmNCcoJCApICooKzwoXC2ELrQtQBVEFUQVSBVMFUwVTBVIFTwVLBUUFPwU4BTIFLAUmBSAFGgUUBQ4FCAUCBf0E9wTwBOoE5ATdBNUEzgTGBL4EtQStBKYEowSkBKkErwS1BLYEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLgEuQS4BKUEegRABP8DxAObA40DgwN4A24DYwNXA0wDQAM0AygDGgMLA/oC6QLWAsMCsAKcAogCdAJiAk8CPgIuAiACFAILAgUCAQIAAgACAQIDAgYCCAIKAgoCCQIGAgAC+QHvAeUB2gHOAcIBtgGqAZ4BkgGHAX4BdQFuAWkBZQFjAWEBYQFhAWIBYgFjAWQBYwFhAV4BWQFSAUoBPwE0ASgBHAEOAQEB8gDkANQAxQC2AKYAlgCHAHcAaABZAEsAPQAvACIAFQAIAPz/7//i/9b/zP/D/7v/tP+v/6z/qv/m/8sANwIGBBQGOwhXCkQM3g0BD4gPjw+RD5IPkw+VD5YPmA+ZD5oPnA+dD58PoA+hD6MPpA+lD6cPqA+2D7gPuw++D5oP5A6zDSkMaAqRCMQGIgXKA9oCbgKGArEC3QIKAzgDZgOUA8ED7gMZBEIEagSRBLYE2wT/BCMFSAVtBZMFugXjBQ0GOgZqBpwG0AYFBzoHbwemB9wHFAhMCIQIvgj4CDMJbgmrCegJJwpqCq8K+ApDC5ALQQVBBUEFQgVCBUIFQgVABT4FOgU0BS4FKAUhBRsFFQUOBQgFAgX8BPYE8ATqBOQE3gTYBNIEzATHBMEEuwS2BLAEqwSmBKMEpASnBK0EswS3BLcEtwS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQSyBJEEXAQbBNsDpgOLA4ADdQNqA18DUwNHAzsDLgMhAxQDBQP1AuQC0gLAAq4CmwKJAnYCZAJTAkICMwIlAhkCEAIKAgYCBAIEAgUCBwIJAgsCDQINAgwCCQIEAvwB8wHqAd8B1AHJAb0BsQGmAZwBkQGIAYABegF1AXEBbgFrAWoBaAFnAWUBZAFiAWABXAFXAVEBSQFAATYBLAEhARYBCgH+APIA5QDYAMsAvQCuAJ8AkACBAHEAYQBRAEIAMwAkABUABgD4/+r/3P/O/8P/uf+x/6r/pv+j/6L/6v/bAFACJAQzBlkIcQpXDOcN/g54D3wPfQ9/D4APgg+DD4QPhg+HD4kPig+LD40Pjg+QD5EPkg+UD5UPlg+YD5kPmw9oD6AOYA3MCwYKPwh4BuAElgO4AmACgAKpAtMC/wIrA1cDgwOvA9oDBAQtBFUEewShBMcE7AQSBTcFXgWFBa4F2AUDBjEGYAaSBsYG+QYtB2EHlQfKBwAINghtCKQI3AgWCVAJiwnICQcKSgqQCtoKJgt0CzEFMAUwBTEFMQUxBTAFLwUsBSgFIwUdBRYFEAUKBQMF/QT2BO8E6QTjBNwE1gTQBMoExQS/BLsEtwSzBLAErgSrBKgEpgSkBKUEqASsBLEEtgS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQSjBHYEOAT1A7cDjQN+A3MDZwNbA04DQgM1AygDGwMNA/8C7wLfAs8CvgKtApsCigJ4AmcCVwJHAjkCKwIfAhYCDwILAgkCCQIJAgsCDQIPAhACEQIQAg0CBwIAAvgB7gHlAdoBzwHFAboBrwGlAZwBlAGMAYYBgQF9AXkBdgFzAW8BbAFoAWUBYQFcAVYBUAFIAUABNgEsASIBGQEPAQUB+wDxAOcA3ADQAMQAtwCqAJsAiwB7AGoAWQBIADcAJwAWAAUA9f/l/9X/x/+6/7D/p/+h/53/m/+b/+//6gBnAkEEUwZ4CIwKawzxDfsOZw9pD2oPbA9tD28PcA9xD3MPdA91D3cPeA96D3sPfA9+D38PgQ+CD4MPhQ+GD4gPSw96DjUNngvYCQMIQAavBG8DngJYAnsCogLKAvQCHgNIA3IDnQPHA/ADGAQ/BGYEjQSzBNoEAQUoBVAFeQWjBc4F+wUpBlgGiga9Bu8GIgdUB4cHugftByEIVgiLCMII+ggzCW0JqQnoCSsKcgq8CgkLWQshBSAFIAUgBSAFIAUfBR0FGwUXBRIFDAUFBf8E+ATxBOoE5ATdBNYEzwTJBMIEvAS2BLEErASpBKcEpgSlBKUEpQSmBKYEpgSoBKoErQSxBLUEtwS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEsQSNBFQEEATMA5YDfANwA2QDVwNKAz0DMAMiAxUDBwP5AuoC2wLMArwCrAKcAosCewJrAlwCTQI/AjECJQIcAhYCEQIPAg4CDwIQAhICEwIUAhUCEwIRAgsCBAL8AfQB6gHhAdcBzQHDAbkBsAGnAZ8BmAGSAY4BigGFAYABewF2AXEBawFlAV8BWAFQAUgBPwE1ASsBIgEZARABCAEAAfkA8QDpAOAA1gDMAMEAtACmAJYAhQB0AGIATwA9ACoAGAAFAPP/4f/Q/8D/sv+n/57/mP+V/5T/lf/t/+wAbQJKBF4GhQiZCnYM+g0AD2cPZw9nD2cPZg9mD2YPZg9lD2UPZQ9lD2QPZA9kD2MPYw9jD20Pbw9wD3IPcw90Dy4PVA4JDXALqgnYBxoGkARYA5ACUwJ2ApsCwgLpAhEDOgNiA4sDtAPcAwMEKgRSBHkEoATIBPEEGgVDBW4FmQXFBfMFIgZSBoMGtQbmBhcHSAd5B6oH2wcNCEAIdAioCN8IFglQCYsJygkNClQKoAruCkALEgURBRAFEAUQBQ8FDgUMBQoFBgUBBfsE9QTuBOcE4ATZBNIEygTDBLwEtQSvBKkEowSeBJoEmASXBJgEmgSdBKAEowSmBKkEqwSuBLAEsgS1BLcEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLkEoARuBCwE5AOlA3wDbgNhA1MDRgM4AysDHQMQAwID9ALmAtgCyQK6AqsCnQKOAn8CcAJhAlMCRgI4AiwCIwIcAhcCFQIUAhQCFQIWAhgCGQIZAhgCFQIQAgkCAQL5AfAB5wHeAdUBywHCAboBsgGqAaQBngGaAZYBkQGLAYQBfQF2AW4BZQFdAVQBSgFAATYBLAEhARcBDwEIAQIB/AD2APEA6wDkAN0A1ADKAL8AsQChAJAAfQBqAFcAQgAuABoABQDy/97/y/+6/6z/oP+X/5H/jv+N/5D/5v/kAGQCPwRRBnUIhgpiDOQN6w5TD1QPUw9TD1MPUg9SD1IPUg9RD1EPUQ9RD1APUA9QD08PTw9PD08PTg9OD04PTQ8GDysO4gxLC4kJvAcEBn8ETAOJAlACcgKVAroC3wIGAywDUwN6A6IDyQPwAxcEPgRmBI4EuAThBAwFNwVjBZAFvgXsBRsGTAZ9Bq4G3gYOBz0HbAebB8sH+wcrCF0IkAjFCPsIMwluCa0J8Ak4CoQK1AonCwMFAgUBBQEFAAX/BP4E/AT6BPYE8QTrBOUE3gTXBNAEyATBBLkEsgSqBKMEnQSWBJEEiwSIBIcEiASLBI8ElASaBKAEpgSrBLAEswS1BLYEtgS3BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BK4EhgRIBAAEuQODA2wDXgNQA0MDNQMnAxkDCwP9AvAC4gLVAscCuQKsAp4CkAKCAnUCZwJaAkwCPwIzAioCIwIeAhsCGgIaAhoCHAIdAh0CHQIcAhkCFAIOAgYC/wH2Ae4B5QHcAdQBzAHEAbwBtQGvAaoBpgGiAZwBlQGNAYQBegFwAWYBWwFQAUUBOQEuASIBFwEOAQYBAAH8APgA9ADxAO0A6ADjANwA1ADJALwArQCbAIcAcwBeAEkAMwAcAAYA8f/c/8j/tf+m/5n/kP+K/4j/iP+M/+H/3QBaAjMEQwZkCHMKTQzODdUOPw9AD0APPw8/Dz8PPg8+Dz4PPg89Dz0PPQ88DzwPPA88DzsPOw87DzsPOg86DzoP9A4dDtcMRAuFCbsHBQaBBE8DigJOAm4CkAKzAtcC+wIgA0UDawORA7cD3QMEBCwEVAR+BKgE0wT/BCwFWgWIBbYF5gUWBkYGdwaoBtcGBQczB2AHjQe7B+kHGAhICHkIrAjhCBkJUwmRCdUJHQpqCrsKDwv2BPUE9ATzBPIE8QTwBO4E6wTnBOME3QTWBNAEyATBBLkEsQSpBKEEmgSTBIwEhQSABHsEeAR4BHoEfwSFBI0ElQSeBKYErQS0BLgEugS6BLgEuAS4BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BLsEuwS4BJoEYwQcBNEDkANrA10DTgNAAzIDIwMVAwcD+gLtAt8C0wLGArkCrQKgApMChgJ6Am0CYAJTAkYCOgIxAioCJAIhAiACHwIgAiECIQIiAiICIAIdAhkCEgILAgQC/AH0AewB5AHcAdQBzQHGAb8BugG1AbEBrAGmAZ4BlQGKAX8BcwFnAVoBTQFAATMBJgEaAQ8BBgH/APoA9wD0APMA8QDvAO0A6QDkAN0A0wDHALcApQCRAHwAZgBPADcAIAAIAPH/2//F/7L/ov+V/4v/hf+D/4X/if/d/9cAUgIpBDYGVAhhCjkMuQ2/DisPLA8sDysPKw8rDysPKg8qDyoPKg8pDykPKQ8oDygPKA8oDycPGQ8XDxUPEg8QD9AOAQ7FDDwLiAnHBxcGlwRkA5gCTwJrAowCrQLPAvECFQM5A10DggOnA80D8wMbBEQEbwSaBMYE9AQiBVAFgAWwBeAFEAZBBnIGoQbQBv0GKQdVB4AHrAfYBwUINAhkCJUIyQgACTkJdwm7CQQKUgqjCvgK6gTpBOcE5gTlBOQE4wThBN4E2gTWBNAEygTDBLsEtASrBKMEmwSTBIsEhAR9BHcEcQRsBGoEawRvBHUEfQSGBJEEmwSmBK8EtwS9BMAEvwS8BLkEuAS5BLkEugS6BLoEugS6BLoEugS6BLsEuwS7BLsEuwSqBHsEOATrA6IDbwNcA00DPgMwAyEDEwMFA/cC6gLeAtECxgK6Aq4CogKWAooCfgJyAmYCWgJNAkECNwIwAioCJwIlAiUCJQImAiYCJwImAiUCIgIdAhcCEAIJAgIC+gHyAesB4wHcAdUBzwHJAcMBvwG7AbYBrwGnAZwBkAGDAXYBaAFZAUsBPQEuASEBFAEIAf8A+QD1APMA8gDyAPIA8gDxAO8A6wDlAN0A0QDBAK4AmgCEAG0AVQA8ACMACgDy/9r/xP+w/5//kv+I/4L/gf+D/4j/2v/SAEsCHwQqBkYIUQooDKgNsA4fDyEPIQ8hDyEPIQ8hDx8PHQ8bDxkPFw8UDxIPEA8ODwwPCQ8HDwUPAw8BD/4O/A7LDgsO2wxcC64J8QdBBr0EggOrAlMCaQKIAqgCyALpAgsDLgNRA3UDmQO+A+UDDQQ2BGEEjQS7BOkEGAVIBXgFqQXaBQsGOwZsBpsGyAb0Bh8HSgd0B54HyQf0ByEIUAiACLMI6QghCV8JownsCTsKjQrjCuAE3wTdBNwE2wTaBNgE1gTTBNAEywTGBL8EuASxBKkEoQSYBJAEiASABHgEcQRrBGUEYQRfBGAEZQRtBHYEgQSNBJkEpQSwBLoEwQTFBMUEwAS7BLkEuQS6BLoEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEtQSQBFMEBwS5A3oDWwNNAz4DLwMgAxIDBAP2AukC3QLRAsYCuwKwAqUCmgKOAoMCeAJsAl8CUwJHAj0CNgIwAiwCKgIqAioCKgIrAisCKgIpAiYCIQIbAhQCDgIHAv8B+AHxAeoB4wHcAdYB0QHLAccBwwG/AbcBrgGiAZYBhwF5AWkBWgFKATsBKwEdARABBAH7APUA8gDxAPEA8gD0APUA9QD1APIA7QDlANkAygC3AKIAiwBzAFsAQQAnAA0A9P/b/8T/r/+e/5D/h/+B/4D/g/+J/9P/xAA3AgYEDQYnCDEKCgyNDZwOFg8YDxYPFA8SDxAPDQ8LDwkPBw8FDwIPAA/+DvwO+g73DvUO8w7xDu8O7A7qDugOww4TDt8McAvRCR8Idwb0BLQDzgJeAmcChQKkAsMC4wIEAyUDRwNqA44DswPZAwEEKgRWBIMEsQTgBBAFQAVxBaIF1AUFBjUGZQaUBsEG7AYWBz8HaAeRB7oH5AcQCD0IbQifCNQIDAlJCY0J1wklCngKzgrZBNcE1QTUBNME0QTQBM4EywTIBMMEvgS3BLAEqQShBJkEkASIBIAEeARwBGkEYwRdBFkEVwRZBF8EZwRxBH4EiwSYBKUEsQS7BMQEyQTJBMQEvgS6BLkEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLsEogRtBCQE1AOMA14DTQM+Ay8DIQMSAwQD9wLqAt4C0wLIAr0CsgKoAp0CkgKHAnwCcQJkAlgCTAJCAjoCNQIxAi8CLgIuAi4CLwIvAi4CLQIqAiUCHwIYAhICCwIEAv0B9gHvAegB4gHcAdcB0gHOAcoBxQG+AbQBqAGaAYsBfAFsAVsBSwE7ASsBHAEOAQMB+gD0APIA8QDyAPQA9gD4APoA+gD4APMA7ADgANEAvgCpAJIAeQBgAEYAKwARAPf/3v/G/7H/n/+R/4j/gv+B/4T/i//J/6oAEALVA9QF6QfyCcwLVw1yDv0OBA8CDwAP/g77DvkO9w71DvMO8A7uDuwO6g7oDuYO4w7hDt8O0g7ODsoOxw7DDqwOFg4LDasLFgppCMAGOAXsA/UCbgJmAoMCoQK/At4C/gIfA0ADYgOGA6oD0AP3AyEETQR6BKgE2AQIBTkFagWcBc0F/gUvBl4GjAa4BuMGDAc0B1wHhAesB9YHAAgtCFsIjQjBCPkINgl5CcMJEQpkCrsK0wTRBNAEzwTNBMwEywTJBMYEwwS+BLkEswSsBKQEnASUBIwEgwR7BHMEbARlBF4EWQRVBFMEVQRbBGQEbwR8BIkElwSkBLEEvATFBMsEywTHBMAEuwS5BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLwEvAS8BLAEhARABO8DoQNnA1ADQQMyAyMDFAMGA/kC7ALhAtUCygLAArUCqwKhApYCiwKAAnQCaAJcAlACRgI+AjkCNQIzAjICMQIyAjICMgIyAjACLQIoAiICHAIVAg4CCAIBAvoB8wHtAeYB4AHbAdYB0gHOAcoBwgG4AawBngGPAX8BbwFeAU4BPQEtAR4BEAEFAfwA9gD0APQA9QD3APoA/AD+AP4A/AD4APEA5gDWAMMArgCXAH4AZQBKADAAFQD7/+H/yf+0/6P/lf+L/4b/hf+I/4//v/+PAOcBoAOXBagHsAmOCyANRw7iDvAO7g7sDuoO5w7lDuMO4Q7fDtwO2g7YDtQO0Q7NDskOxQ7CDr4Oug62DrMOrw6kDigOMw3kC1kKqggJB4EFLgQpA4oCZgKCAp8CvQLcAvsCGwM8A14DgQOkA8oD8gMbBEcEdASiBNEEAQUyBWMFlAXFBfYFJwZWBoQGrwbZBgIHKQdRB3gHoAfIB/IHHghMCH0IsQjoCCUJaAmxCQAKUgqpCtEEzwTNBMwEygTJBMcExQTDBL8EuwS2BK8EqQShBJoEkgSKBIEEeQRyBGoEZAReBFgEVARTBFUEWwRkBG8EewSJBJYEpASwBLsExATKBMwEyATBBLsEuQS6BLsEuwS7BLsEuwS7BLwEvAS8BLwEvAS8BLwEvAS5BJcEWgQMBLoDdgNTA0QDNQMnAxgDCgP9AvAC5QLZAs8CxAK6Aq8CpQKaAo8ChAJ5AmwCYAJUAkoCQgI8AjkCNgI1AjUCNQI2AjYCNQIzAjACLAImAh8CGQISAgsCBAL9AfYB8AHqAeQB3gHaAdUB0gHNAcYBvAGwAaIBkwGEAXQBYwFTAUMBMwEkARYBCwECAf0A+gD5APoA/AD/AAEBAwEDAQEB/AD1AOoA2gDHALIAmwCCAGkATwA0ABoAAADm/8//uv+o/5v/kf+M/4v/jv+V/7n/dwDAAW0DXAVoB28JTwvoDBoOxA7cDtoO2A7YDtgO2A7XDtMOzw7MDsgOxA7ADr0OuQ61DrEOrg6qDqYOog6fDpsOlg4rDlANGAyiCggJaAfbBX0EZQOsAmkCggKfArwC2wL5AhkDOgNbA34DoQPGA+0DFwRCBG4EnATLBPsELAVcBY0FvgXvBR8GTgZ7BqYG0Ab4Bh8HRgdtB5UHvQfnBxMIQAhxCKQI2wgXCVoJownxCUMKmArRBM8EzQTLBMkExwTFBMIEvwS8BLcEsgSsBKYEnwSYBJAEiASBBHkEcgRrBGUEXwRaBFYEVARXBFwEZQRwBHwEiQSWBKMErwS6BMIEyATLBMgEwQS7BLgEuQS7BLsEuwS8BLwEvAS8BLwEvAS8BLwEvAS9BL0EvQSnBHIEKATWA4sDWgNJAzoDKwMdAw8DAgP2AuoC3wLUAsoCvwK1AqoCoAKVAooCfgJyAmUCWQJPAkgCQgI+AjsCOgI6AjoCOgI6AjkCOAI1AjACKgIkAh0CFgIPAggCAQL6AfQB7QHoAeYB4QHdAdkB1QHOAcUBuQGtAZ8BkAGBAXIBYwFUAUUBNwEqAR8BFgEQAQ0BDAENAQ4BEAERARIBEQEPAQoBAgH3AOAAywC2AJ8AhwBtAFQAOQAfAAUA7P/V/8H/r/+i/5j/k/+T/5b/nf+4/2MAnAE9AyMFKwcxCRULtQz0DbEO2A7WDtIOzg7KDscOww6/DrsOuA60DrAOrA6pDqUOoQ6dDpoOlg6KDoYOgQ58DngOOg58DVsM9AplCcgHOAbMBKkD2wJ5AoQCoAK8AtoC+AIXAzgDWAOQA7ID1QP8AyQETQR5BKUE0wQBBTAFXwWPBb4F7QUbBkkGdQafBscG7gYVBzsHYQeHB64H1wcBCC4IXQiOCMQI/gg+CYQJzwkeCosK1ATRBM4EywTIBMYEwwTABL0EuQS0BK8EqQSjBJ0ElgSPBIgEgQR6BHMEbQRnBGIEXQRZBFcEWgRfBGcEcQR9BIkElgSiBK4EuATABMUEyATGBMAEuQS2BLcEuwS8BLwEvAS8BLwEvAS8BLwEvQS9BL0EvQS9BL0EswSIBEQE8wOjA2YDTgNAAzIDJAMWAwkD/QLxAuYC2wLRAsYCvAKyAqcCnAKRAoUCeQJsAmACVgJOAkgCRAJCAkACQAJAAkACPwI+Aj0COgI1Ai8CKAIiAhsCFAINAgYC/wH4AfIB7QHtAe4B6gHnAeMB3QHVAcsBwAG1AagBmwGOAYEBdAFmAVoBTgFEATwBNgEzATEBMQExATEBMgExATABLAEnAR8BBgHkAM4AuQCjAIsAcgBZAD8AJQAMAPP/3f/J/7j/q/+h/5z/nP+f/6b/uf9QAHgBCgPlBOQG5gjJCm8Mug2KDsUOwg6+DroOtg6zDq8Oqw6nDqQOoA6cDpgOlQ6ODooOhQ6ADnwOdw5yDm0OaQ5kDkIOog2ZDDkLuwkqCJ8GMwX+AxcDlAKGAqECvQLaAvgCFgM1A1YDjQPmAwcEKgRPBHUEnQTGBPEEHAVHBXMFnwXKBfYFIQZKBnMGmga/BuMGBwcqB04HcgeXB7wH5AcNCDgIZgiXCM0ICAlICYwJFAp/CtkE1QTRBM0EyQTFBMIEvgS6BLYEsQSsBKcEoQSbBJUEjwSIBIIEfAR2BHAEawRmBGIEXgRcBF4EYwRqBHMEfgSKBJYEoQSsBLUEvQTCBMQEwgS9BLcEswS1BLkEvAS8BLwEvAS8BL0EvQS9BL0EvQS9BL0EvQS9BLsEmwRdBA8EvAN4A1QDRgM5AysDHgMRAwUD+QLuAuQC2QLPAsQCugKvAqQCmQKNAoECdAJoAl4CVgJQAksCSQJHAkYCRgJGAkUCRAJCAj8COwI1Ai4CJwIgAhkCEgILAgQC/QH2AfEB8gH4AfwB+QH2AfEB6wHjAdoB0QHHAbwBsgGnAZwBkgGHAX0BdAFtAWgBZAFiAWABXwFeAV0BXAFZAVUBUAE1AQkB5wDSAL0ApwCQAHcAXgBFACwAEwD8/+X/0v/B/7X/rP+n/6b/qf+x/73/OABHAcUCjwSEBoEIaAoXDHINWg6xDq4Oqg6mDqIOnw6bDpcOkw6RDo4OiQ6EDoAOew52DnIObQ5oDmMOXw5aDlUOUQ42DrkNzwyVCyUKnAgQB50FWQRbA7sCigKkAr8C2wL3AhUDNANTA4oD4wNSBHEEkQSzBNcE+wQgBUYFbQWTBboF4QUHBiwGUQZ1BpcGuAbYBvgGGAc4B1gHeAeaB70H4gcICDEIXAiKCL4I9giHCQ0KdgrfBNoE1QTQBMsExgTBBLwEuASzBK4EqQSkBJ8EmQSUBI8EiQSEBH8EegR1BHAEbARnBGQEYgRjBGcEbgR2BIAEigSVBKAEqQSyBLkEvQS/BL0EuQSzBLAEsQS3BLwEvAS9BL0EvQS9BL0EvQS9BL0EvQS9BL4EvgS+BKkEdQQqBNgDjQNdA04DQAMzAyYDGgMOAwID9wLtAuMC2ALOAsMCuQKuAqIClwKKAn0CcQJnAl8CWAJUAlECTwJOAk0CTQJMAksCSQJGAkECOwI1Ai4CJwIfAhgCEQIJAgIC/AH2AfcB/QEIAg4CCwIIAgMC/QH3AfAB6QHhAdkB0QHJAcEBuQGxAaoBowGeAZsBmAGWAZQBkgGQAY0BigGGAWkBOAEMAeoA1QDBAKsAlAB9AGUATAA0ABwABADv/9z/zP/A/7f/sv+y/7X/vP/G/yIAFgF/AjkEJAYdCAYKvgsoDSUOmQ6aDpYOkg6RDpEOjQ6JDoQOfw56DnYOcQ5sDmgOYw5eDlkOVQ5QDkQOPg45DjMOLQ7XDQwN6guLCgsJggcIBr0ErwPyApoCpwLBAtwC9wIUAzIDUQOHA+ADTwTJBOUEAQUfBT0FXQV9BZ0FvQXeBf4FHgY+BlwGegaXBrMGzgbpBgQHHwc6B1YHcweQB68HzwfxBxUIPAhnCPQIgwkICm8K5wThBNoE1ATNBMcEwQS7BLYEsASrBKYEogSdBJgElASPBIsEhgSCBH4EegR2BHIEbgRqBGgEaQRsBHIEeQSCBIsElQSeBKcErgS0BLgEuQS4BLMErgSrBK0EswS7BL0EvQS9BL0EvQS9BL0EvQS+BL4EvgS+BL4EvgS1BIkERQT0A6YDbANWA0kDPAMvAyMDFwMMAwID9wLtAuMC2ALOAsMCuAKtAqEClAKHAnsCcQJpAmICXQJaAlgCVgJVAlUCVAJSAlACTQJIAkICPAI1Ai0CJgIfAhcCEAIIAgIC/AH8AQECDAIbAiECHwIcAhgCFAIPAgoCBQIAAvsB9QHvAekB4wHeAdkB1AHRAc4BywHJAcYBwwHAAb0BoQFuATwBEAHuANkAxQCwAJoAgwBrAFQAPAAlAA4A+f/n/9j/zP/D/7//vv/C/8n/0/8TAOsAPgLnA8cFuwekCWQL2wzvDYEOkQ6NDogOgw5+DnoOdQ5wDmwOZw5iDl4OWQ5UDk8ORw5CDjwONg4xDisOJg4gDhsO6Q1ADTgM5wp5CfwHhwYwBQ4ENQO5AqoCxALdAvgCFAMxA08DhQPdA00ExwRCBVgFcAWIBaEFugXTBe0FBwYgBjoGUgZrBoIGmQavBsUG2gbwBgUHGwcyB0gHYAd5B5IHrQfJB+gHZwjzCIEJBAppCvAE6ATgBNgE0ATJBMIEuwS0BK4EqQSkBJ8EmwSXBJMEkASMBIkEhgSDBH8EfAR5BHUEcQRvBG8EcgR3BH0EhASMBJQEnASkBKoErwSyBLMEsgStBKcEpQSnBK4EuAS9BL0EvQS9BL0EvgS+BL4EvgS+BL4EvgS+BL4EvASbBF4EEATAA34DXgNSA0YDOQMtAyIDFwMMAwID+ALuAuQC2QLOAsMCuAKsAp8CkgKGAnwCcwJsAmcCYwJhAl8CXgJdAlwCWgJYAlUCUAJKAkMCPAI1Ai0CJgIeAhcCDwIIAgICAgIHAhECHgIuAjUCMwIxAi4CKwIpAiYCIwIfAhwCGAIUAhACDAIIAgUCAgL/Af0B+gH3AfQB8QHYAaYBcgFAARQB8gDdAMoAtQCfAIkAcwBcAEUALwAZAAUA8//l/9n/0f/M/8z/z//W/+D/CgDHAAICmgNuBVwHRgkLC40Msg1eDn4OeQ50DnAOaw5mDmIOXQ5YDlMOTw5KDkUOPw46DjQOLw4pDiMOHg4YDhMODQ7+DecNZQ1/DFEL8gl8CAYHpwVzBIMD6AKxAscC3wL5AhQDMANOA4MD2wNLBMYEQAWyBcMF1QXnBfkFDAYfBjEGRAZWBmgGegaLBpwGrAa8BswG3AbsBvwGDQceBy8HQQdUB2cHfAfpB2kI9AiBCQEKZAr6BPEE5wTeBNQEywTDBLsEswStBKcEogSeBJoElwSUBJEEjgSMBIoEiASFBIIEfwR8BHgEdgR1BHcEewSABIYEjASTBJoEoASmBKoErAStBKsEpgSgBJ4EoASoBLQEvQS9BL4EvgS+BL4EvgS+BL4EvgS+BL8EvwS/BL8EqQR0BCsE2wOUA2kDXANQA0QDOAMtAyIDGAMOAwQD+gLvAuUC2gLPAsMCtwKrAp4CkgKHAn4CdwJyAm4CawJpAmgCZgJlAmMCYQJdAlgCUgJMAkUCPQI2Ai4CJgIeAhcCDwIJAggCDAIVAiICMQJAAkcCRgJEAkMCQgJAAj8CPQI7AjkCNwI0AjICLwItAisCKQImAiQCIgIgAgoC3QGrAXcBRQEZAfcA4gDPALsApgCQAHoAZABPADkAJAARAAAA8v/n/9//2v/a/93/5P/u/wgApgDHAUgDCgXsBtAImQopDGMNLQ5qDmYOYQ5cDlgOUw5ODkoOSA5DDj0OOA4yDiwOJw4hDhwOFg4RDgsO/g34DfIN6w3kDYsNxwyyC2UK+giDByQG6ATiAyYDxwLKAuIC+wIVAzADTQOBA9oDSQTEBD8FsQUSBh0GKQY1BkEGTgZaBmYGcgZ+BokGlAafBqoGtAa/BskG1AbfBuoG9QYABwwHGAclB34H7AdsCPYIgQkACmEKBAX5BO4E4wTYBM4ExAS7BLMEqwSlBKAEnASZBJYElASSBJEEjwSOBIwEiwSJBIYEgwR/BHwEewR8BH8EgwSHBI0EkgSYBJ0EoQSkBKYEpgSkBJ8EmQSWBJgEoQSvBLsEvgS+BL4EvgS+BL4EvgS/BL8EvwS/BL8EvwS/BLUEiQRGBPgDrgN4A2UDWgNPA0MDOQMuAyQDGgMQAwYD/ALxAuYC2wLQAsQCtwKqAp4CkwKKAoMCfQJ5AnYCcwJyAnACbgJsAmoCZgJhAlsCVQJOAkYCPgI2Ai4CJgIfAhcCEQIPAhMCGwInAjQCQwJQAlYCVQJVAlQCVAJTAlMCUgJRAlACTwJNAkwCSwJJAkgCRgJFAkMCMwIOAuEBsAF8AUoBHgH8AOgA1QDBAK0AmACDAG4AWQBEADAAHgAOAAAA9f/t/+n/6f/s//P//f8MAIUAhgHvAp8EdwZYCCUKwQsPDfQNVQ5SDk4OSg5KDkYOQA47DjUOMA4qDiUOHw4ZDhQODg4JDv8N+Q3yDewN5g3fDdkN0w2jDQINAQzQCncJDwitBmUFSwRyA+0CzgLlAv0CFgMwA00DgQPZA0gEwwQ/BbAFEQZcBmMGaQZwBnYGfQaDBooGkAaWBpwGogaoBq4Gswa5Br8GxQbLBtEG1wbeBuQGJweAB+8Hbwj5CIMJAApeCg4FAgX2BOkE3QTRBMYEvASyBKoEpASfBJsEmASWBJUElASTBJIEkgSRBJAEjwSMBIkEhgSCBIEEgQSDBIUEiQSNBJEElQSZBJwEngSfBJ8EnQSZBJEEjQSPBJkEqAS3BL4EvgS+BL4EvwS/BL8EvwS/BL8EvwS/BL8EvwS8BJsEXwQTBMgDiwNvA2UDWgNPA0QDOgMwAyYDHQMTAwkD/gLzAugC3ALQAsQCtwKqAp8ClgKPAokChAKBAn4CfAJ6AngCdgJ0AnACawJlAl8CVwJQAkgCPwI3Ai8CJwIgAhkCFwIaAiECLAI4AkUCUgJcAmACYAJgAmACYAJgAl8CXwJfAl4CXgJdAl0CXAJcAlsCWwJRAjYCEgLnAbYBggFQASQBAgHuANwAyQC1AKEAjAB4AGQAUAA8ACsAHAAPAAQA/f/4//j/+/8CAAwAGQBrAEwBnAI5BAUG4gexCVcLtwy3DT0OSQ5EDj4OOQ4zDi4OKA4iDh0OFw4SDgwOBw4ADvkN8w3tDeYN4A3aDdMNzQ3HDbcNpA0tDVoMQQv5CZkINwfmBboEzQMoA90C6AL/AhcDMQNNA4AD2ANIBMMEPgWwBREGXAaNBpAGkgaUBpcGmQacBp4GoAaiBqUGpwapBqsGrQavBrEGtAa2BrgGuwblBigHgwfyB3II+wiECQAKXAoYBQsF/QTvBOIE1QTIBL0EswSqBKMEngSbBJgElgSVBJUElQSVBJUElQSVBJQEkgSPBIsEhwSFBIUEhQSHBIkEjASPBJIElQSXBJgEmQSYBJYEkgSKBIUEhgSQBKAEsgS+BL8EvwS/BL8EvwS/BL8EvwS/BL8EwATABMAEwASpBHUELwTjA6IDewNvA2UDWgNQA0YDPQMzAyoDIAMWAwsDAAP1AukC3QLRAsMCtwKsAqMCmwKVApACjAKJAocChQKDAoECfgJ6AnUCcAJpAmICWgJSAkkCQQI5AjECKQIiAiACIgIoAjECPAJJAlQCXQJkAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmECUgI5AhYC7AG8AYkBVwErAQkB9gDjANEAvgCqAJYAgwBvAFwASQA5ACoAHgAUAAwACAAIAAsAEgAcACgAXAAbAU8C2AOXBW4HQAnvCl4Mcw0XDjYOMQ4rDiYOIA4bDhUODw4KDgQOAA76DfQN7Q3nDeEN2g3UDc4Nxw3BDbQNrQ2mDZ4NVQ2lDKgLdAofCb8HbwY8BTcEcgP/AuwCAgMZAzIDTgOBA9gDSATDBD4FsAURBlwGjQakBqQGpAalBqUGpQalBqUGpgamBqYGpgamBqYGpwanBqcGpwanBrsG5gYqB4UH9Qd1CP4IhgkAClsKIgUTBQQF9QTnBNgEywS/BLQEqwSjBJ4EmwSYBJcElgSWBJcEmASYBJkEmQSYBJYElASPBIsEiQSHBIcEiASJBIsEjQSPBJAEkgSSBJIEkQSPBIsEhAR8BHwEhgSXBKsEuwS/BL8EvwS/BL8EvwS/BMAEwATABMAEwATABMAEtQSKBEkE/wO6A4oDegNwA2YDXANSA0kDQAM2Ay0DIwMYAw4DAgP3AuoC3gLQAsQCuQKvAqgCoQKcApgClQKTApACjgKMAokChQKAAnoCdAJsAmUCXAJUAkwCQwI7AjMCLAIpAioCLwI3AkECTAJWAl4CZAJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJiAlQCPAIbAvEBwgGQAV8BMwESAf4A7ADaAMcAtAChAI4AewBpAFcARwA5AC0AIwAcABgAGAAbACIAKwA4AFYA8gAKAnwDKgXzBr4IcArsCxoN4A0jDh4OGA4TDg0OCA4DDgEO+g30De4N5w3hDdsN1A3ODcgNwQ23DbANqQ2iDZsNlA2NDWsN4gz8C+QKpQlSCAEHwgWqBMoDMwP2AgUDHAM0A08DggPZA0kEwwQ/BbEFEgZcBo0GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpwa7BucGLAeHB/gHeAgBCYgJAApZCioFGwULBfsE7ATcBM4EwQS1BKwEpASfBJsEmQSYBJcEmASZBJoEmwSbBJwEmwSZBJcEkgSOBIsEiQSIBIgEiASJBIoEiwSMBIwEjQSMBIsEiQSEBH0EdQRzBHsEjQSjBLcEvwS/BL8EwATABMAEwATABMAEwATABMAEwATABL0EnARiBBsE1AOcA4QDewNxA2cDXgNVA0wDQwM6AzADJgMbAxADBAP3AusC3QLRAsYCvAK0Aq4CqQKkAqECnwKcApoClwKUApACjAKGAn8CeAJwAmgCXwJXAk4CRgI+AjcCMwIzAjcCPQJGAk8CWAJgAmQCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYgJVAj8CHwL3AckBmAFoATwBGwEIAfcA5ADSAMAArQCbAIgAdgBlAFUASAA8ADMALAAoACcAKwAyADsASABYAM0AwgEXA68EbQY2COwJdgu7DJ8NCg4LDgUOAw4BDvsN9Q3uDegN4g3bDdUNzw3IDcINug2zDawNpQ2eDZcNkA2JDYINew1nDQsNUwxXCyoK4giSB0wGJQUyBHwDFQMJAx8DNwNSA4QD2wNKBMUEQAWxBRIGXQaNBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAboBi0HiQf6B3oIAwmJCQAKVwoxBSEFEQUABfAE4ATRBMQEuAStBKYEoAScBJoEmQSYBJkEmgSbBJwEnQSdBJwEmwSYBJMEjgSLBIgEhwSGBIYEhgSGBIcEhwSHBIcEhgSFBIMEfgR3BG4EagRxBIIEmgSyBL8EwATABMAEwATABMAEwATABMAEwQTBBMEEwQTBBKoEeAQ1BO4DsgOPA4UDfANzA2oDYQNZA1ADRgM9AzMDKAMdAxEDBAP4AuoC3gLTAskCwQK6ArUCsQKtAqsCqAKmAqMCoAKcApgCkgKLAoQCfAJ0AmsCYwJaAlICSgJDAj8CPQI/AkQCSwJTAlsCYQJkAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmICVgJBAiMC/QHRAaEBcQFHAScBEwECAfAA3gDMALoAqACWAIQAcwBkAFcATABCADsANwA3ADsAQQBLAFgAZgCwAH8BuAI7BOwFrgdoCf0KVAxUDeoNAg78DfUN7w3pDeIN3A3WDc8NyQ3DDbwNtg2vDagNoQ2aDZMNjA2FDX4NcQ1pDWINWg0rDZsMvQumCmsJIAjeBrAFqATWA0kDEgMjAzsDVQOHA94DTATHBEEFsgUTBl0GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6AYuB4oH+wd8CAQJiQn/CVUKNwUnBRYFBQX0BOQE1QTHBLoEsASoBKIEngSbBJoEmQSaBJoEmwScBJ0EnQScBJoElwSSBI0EiQSGBIQEgwSCBIIEggSCBIIEggSCBIEEgAR9BHkEcgRpBGIEZwR4BJAEqwS9BMAEwATABMAEwATABMEEwQTBBMEEwQTBBMEEwQS2BIwETgQJBMkDnQOPA4YDfQN1A20DZANcA1MDSQM/AzUDKQMeAxEDBAP3AuoC3wLWAs0CxwLBAr0CugK3ArUCsgKwAq0CqQKkAp8CmAKRAokCgQJ4Am8CZwJfAlcCUAJLAkgCSQJMAlECVwJdAmICZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlgCRAInAgMC2AGqAXwBUwEzASABDwH9AOwA2gDIALYApACSAIIAcwBmAFsAUgBLAEcARwBKAFEAWwBnAHUAnwBIAWECzQNvBSoH5AiECu4LBQ25DfAN6Q3jDd0N1g3QDcoNww29DbkNsg2rDaQNnQ2WDY8NiA2BDXoNbg1nDV8NWA1QDUkNOA3SDA0MFQvyCbYIdQdABicFPASQAzEDKAM/A1kDiwPhA08EyQRDBbQFFAZdBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BukGLgeLB/wHfAgDCYgJ/QlSCjwFLAUbBQoF+QToBNkEygS9BLMEqgSkBKAEnQSbBJoEmgSbBJsEnAScBJwEmwSYBJUEkASKBIYEgwSABH8EfgR9BH0EfAR8BHwEewR6BHkEdgRyBGsEYwRaBF0EbQSGBKMEugTABMAEwQTBBMEEwQTBBMEEwQTBBMEEwQTBBMEEvQSdBGYEIwThA64DmAOQA4gDgAN4A3ADaANfA1YDTANBAzYDKgMeAxEDBAP3AuwC4gLaAtMCzgLJAsYCwwLBAr4CvAK5ArUCsAKrAqQCnQKVAo0ChQJ8AnQCbAJkAl0CVwJUAlMCVAJXAlwCYAJjAmUCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJZAkYCLAIJAuABtAGIAWABQQEuAR0BDAH6AOgA1gDEALMAoQCRAIIAdQBqAGIAWwBXAFcAWgBhAGoAdgCEAJkAGgETAmYD9QSlBlgI+QltC54MdA3XDdcN0A3KDcQNvQ28DbUNrg2nDaANmQ2SDYsNhA19DXQNbA1lDV0NVg1ODUYNPw03DSgN8AxdDIMLdgpICQsI0gatBbME7ANnAzIDRANdA48D5QNTBMwERQW1BRUGXgaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAbpBi8HjAf8B3wIAwmHCfsJTwpDBTIFIQUPBf4E7QTdBM4EwAS1BKwEpgShBJ4EnASbBJsEmwSbBJsEmwSbBJkElwSTBI0EhwSDBH8EfAR5BHcEdgR1BHQEcwRyBHEEcARuBGwEaARhBFkEUARSBGEEfASbBLYEwQTBBMEEwQTBBMEEwQTBBMEEwQTCBMIEwgTCBMEEqwR7BDwE+gPCA6IDmgOTA4sDhAN8A3QDbANjA1kDTwNDAzgDKwMeAxEDBAP5Au8C5gLfAtoC1QLSAs4CzALJAsYCwwK/ArsCtQKvAqgCoAKYApACiAKAAngCcAJpAmMCXwJcAlwCXQJgAmICZAJlAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmMCWgJJAi8CDwLoAb4BlAFtAU8BPQEsARoBCQH3AOYA1ADCALEAoQCTAIYAfABzAGwAaABoAGsAcQB6AIUAkgCfAPUAyAH6AnAEEAa/B2QJ5gouDCQNrw3EDb4NvA24DbENqg2jDZwNlQ2ODYcNgA15DXINag1jDVsNUw1MDUQNPQ01DScNHw0XDQMNmwzjC+8K0gmcCGkHQgY3BVYEsANSA0gDYQOTA+gDVQTOBEcFtwUWBl4GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6QYwB40H/gd+CAUJiAn7CU8KSwU5BScFFQUDBfEE4QTRBMMEuASvBKgEowSfBJ0EnASbBJsEmwSbBJsEmgSYBJUEkQSLBIUEfwR7BHcEcwRwBG4EbARqBGgEZgRlBGMEYQReBFoEVQROBEYERQRVBHAEkgSwBMAEwQTBBMEEwQTBBMIEwgTCBMIEwgTCBMIEwgTCBLcEjwRVBBQE2QOwA6QDnQOWA48DiAOBA3gDcANmA1wDUQNFAzkDLAMeAxEDBgP8AvMC7ALmAuEC3QLZAtYC0wLQAs0CyQLEAr8CuAKyAqoCowKbApMCiwKEAn0CdgJvAmoCZgJkAmMCZAJlAmUCZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlsCSwIzAhUC8AHIAaABewFeAUwBOwEqARgBBwH2AOQA0wDCALIApACYAI4AhQB/AHsAegB8AIEAiQCSAJ4AqgDWAH4BjwLsA3wFJQfMCFkKtQvHDHwNuw20Da0Npg2fDZgNkQ2KDYMNfA11DW8NaA1gDVkNUQ1KDUINOw0zDScNHw0XDQ8NBw3+DMQMMgxXC1QKMwkFCNoGwgXNBAoEiQNTA2UDlgPrA1gE0ARJBbgFFwZfBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BuoGMQePBwEIgQgICYsJ/QlPClQFQgUvBRwFCQX3BOUE1QTHBLoEsQSqBKQEoQSeBJ0EnASbBJsEmwSaBJkElwSUBI8EiQSCBHwEdgRxBG0EaQRlBGIEXgRcBFkEVgRTBFEETgRLBEYEQAQ6BDgESARlBIgEqgS/BMEEwQTCBMIEwgTCBMIEwgTCBMIEwgTCBMIEwwS+BKAEbAQuBPEDwgOvA6gDogObA5UDjQOGA30DdANqA18DUwNGAzoDLAMfAxQDCQMAA/gC8QLsAucC4wLgAtwC2QLVAtECzALHAsECugK0AqwCpQKeApYCjwKJAoICewJ1AnACbAJpAmgCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJcAk0CNwIaAvgB0wGsAYkBbQFbAUoBOQEoARcBBgH1AOQA0wDEALYAqwChAJgAkgCOAIwAjgCRAJcAoACpALMAxQBAAS0CbwPsBIsGMgjKCTkLZAw4DaANog2bDZQNjg2HDYANeQ11DW0NZg1eDVcNTw1HDUANOA0xDSYNHg0WDQ4NBg3+DPYM7gzRDGsMuwvSCsMJnQhzB1EGUAV4BNYDdwNoA5gD7QNaBNIESgW5BRcGXwaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvQbrBjMHkgcFCIYIDAmPCQAKUQpeBUwFOAUkBRAF/QTqBNkEygS9BLMErASmBKIEnwSeBJ0EnASbBJsEmgSYBJYEkwSOBIcEgAR5BHIEbARmBGEEWwRXBFIETgRKBEYEQwRABD0EOgQ2BDIELQQrBDsEWgR/BKMEvATCBMIEwgTCBMIEwgTCBMIEwgTDBMMEwwTDBMMEwgStBIEERgQJBNYDugO0A64DqAOhA5oDkwOLA4IDeANtA2EDVQNIAzoDLQMhAxYDDQMEA/0C9wLyAu0C6QLlAuEC3QLZAtQCzwLJAsMCvAK2Aq8CqAKhApsClAKOAocCgAJ5AnQCbwJsAmkCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXAJPAjoCIAIAAt0BuQGXAXwBagFZAUkBOAEnARYBBgH1AOUA1gDJAL4AtACsAKYAoQCfAJ8AogCmAKwAtAC8AMQADwHUAfgCYQT0BZYHLgmlCugL3gxxDZENig2DDXwNdQ1zDWsNZA1cDVQNTQ1FDT4NNg0tDSUNHQ0VDQ0NBQ39DPUM7QzfDNcMzgyXDA0MQgtICisJCwjtBuAF8wQ1BLIDdwOaA+8DWwTTBEsFugUYBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr0G7QY1B5YHCQiKCBEJkwkEClMKagVWBUIFLQUYBQMF8ATeBM4EwQS3BK8EqQSkBKEEnwSeBJ0EnAScBJoEmQSWBJIEjQSGBH4EdgRuBGcEYARZBFIESwRFBEAEOgQ1BDEELQQqBCgEJQQjBCAEHwQuBE4EdgScBLkEwgTCBMIEwgTCBMIEwwTDBMMEwwTDBMMEwwTDBMMEuASTBF4EIgTsA8kDwAO6A7QDrgOoA6EDmQOQA4cDfANwA2MDVgNJAzwDMAMkAxoDEQMJAwID/AL3AvIC7QLpAuUC4ALbAtYC0QLLAsUCvgK4ArICrAKmAqACmgKTAosCgwJ8AnUCcAJsAmgCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl0CUQI+AiUCCALnAcUBpQGLAXkBaQFYAUgBNwEnARcBBwH3AOkA3ADRAMgAwAC6ALUAsgCxALIAtAC4AL0AwwDJAOwAhgGHAtMDUQXqBoQICQphC3UMMQ19DXgNdQ1wDWkNYQ1aDVINSw1DDTwNNA0tDSUNHQ0VDQ0NBQ38DPQM7AzgDNcMzwzGDL4MqwxLDKILvwq+CaYIiQd1BngFogQBBKADnQPwA1wE1ARMBbsFGAZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa+Bu4GOAeZBw4IkAgXCZkJCApWCnYFYgVMBTYFIAULBfcE5ATTBMUEugSyBKwEpwSkBKIEoASfBJ4EnQSbBJkElgSSBI0EhQR9BHQEawRiBFoEUQRIBEAEOAQxBCsEJQQfBBsEGAQVBBQEEwQTBBMEIgRDBG0ElgS1BMIEwgTDBMMEwwTDBMMEwwTDBMMEwwTDBMMEwwTEBL8EowRzBDoEAwTaA8sDxgPBA7wDtgOvA6cDnwOVA4sDfwNyA2UDWANKAz4DMgMnAx4DFQMNAwcDAAP7AvYC8QLsAucC4gLdAtgC0gLNAscCwQK8ArYCsQKsAqcCnwKWAo0CgwJ7AnQCbgJpAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJeAlICQQIrAg8C8QHRAbMBmQGIAXgBaAFYAUgBOAEoARgBCQH7AO8A5QDcANQAzgDJAMUAwwDCAMIAxADGAMoAzQDWAEABGAJGA7AEPwbZB2cJ0QoADOEMYQ1uDWcNXw1YDVANSA1BDTkNMg0sDSQNHA0UDQwNBA38DPQM7AzgDNgM0AzHDL8MtgyuDKUMbgzuCzALRQo8CSQIDAcFBh8FZATgA7MD8QNdBNUETQW7BRkGYAaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvgbvBjoHnQcTCJUIHQmeCQwKWAqEBW8FWAVBBSoFFAX+BOoE2QTKBL8EtgSwBKsEpwSlBKMEoQSgBJ8EnQSbBJgEkwSNBIUEfARzBGkEXgRUBEoEPwQ1BCwEIwQbBBQEDgQJBAUEAwQDBAQEBgQJBBcEOQRkBI8EsQTCBMMEwwTDBMMEwwTDBMMEwwTDBMQExATEBMQExATDBLAEhwRRBBsE7gPXA9MDzgPJA8MDvQO2A60DpAOZA44DgQN0A2cDWQNMA0ADNQMqAyEDGAMRAwoDBAP+AvgC8wLuAukC5ALfAtoC1QLQAssCxgLBArwCtwKzAqsCoQKWAosCgQJ4AnACagJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXwJUAkUCMAIXAvsB3QHBAagBlwGHAXcBZwFYAUgBOQEqARsBDgECAfgA7wDoAOIA3QDYANQA0QDPAM8AzwDQANEA0wAJAbYBwgIWBJcFLQfBCDwKhQuDDCcNXQ1VDU4NRg0/DTcNMA0rDSMNGw0TDQsNAw37DPMM6wzhDNkM0AzIDL8MtwyuDKYMmAyPDH8MKwyQC78KyAm3CKYHnQaoBdcENAThA/YDXgTVBE0FuwUZBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr8G8AY9B6AHFwibCCIJowkQClsKkwV8BWUFTQU1BR0FBwXyBOAE0ATFBLwEtQSwBKwEqQSnBKUEowSiBKAEnQSaBJUEjgSGBH0EcgRnBFsETwRDBDcELAQhBBYEDQQEBP0D+AP0A/ID8wP1A/oDAAQNBC8EXASJBK0EwQTDBMMEwwTDBMMExATEBMQExATEBMQExATEBMQExAS5BJgEZwQyBAME5gPfA9sD1gPRA8sDxAO8A7MDqAOdA5ADgwN1A2gDWwNOA0IDNwMtAyQDGwMTAwwDBgMAA/oC9QLwAusC5gLiAt0C2ALUAs8CywLHAsMCvwK3AqwCoAKTAocCfAJyAmsCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl8CVgJIAjUCHgIFAukBzgG3AaUBlgGGAXcBaAFYAUoBOwEtASABFQELAQIB+wD1APAA6wDlAOEA3QDaANgA1gDUANQA5ABjAUsCgwP0BIQGFwiWCe8KDAzYDEANRA09DTUNLg0rDSMNGw0TDQsNAw36DPIM6gziDNkM0QzIDMAMtwyvDKYMmgyRDIgMfwx2DE8M3AskC0cKTQlDCDcHOQZVBZkEJwQVBF4E1QRNBbwFGQZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa/BvIGPwekBxsInwgnCacJFApdCqIFiwVzBVkFQAUoBRAF+wToBNgEywTCBLsEtQSxBK4EqwSpBKgEpgSkBKEEnQSXBJEEiAR+BHIEZgRZBEsEPgQwBCMEFgQKBP8D9gPuA+gD4wPiA+QD6APvA/cDBAQmBFQEgwSpBL8EwwTEBMQExATEBMQExATEBMQExATEBMQExATFBMUEwASmBHsESQQZBPcD7APoA+MD3gPZA9IDygPBA7cDqwOeA5EDhAN2A2kDWwNPA0MDOQMvAyYDHQMVAw4DCAMCA/wC9wLyAu4C6QLlAuEC3QLZAtUC0gLOAsoCwgK3AqkCmwKNAoACdQJsAmcCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJgAlgCSwI6AiYCDgL0AdsBxAGzAaQBlQGGAXcBaAFZAUsBPQExAScBHQEVAQ4BCAEDAfwA9gDvAOkA5ADgANsA2ADVANQAIQHhAfoCUATPBV4H5ghQCogLeAwMDTMNLg0qDSINGg0SDQoNAg36DPIM6gzjDNoM0gzJDMEMuAywDKcMnAyTDIoMgQx4DG8MZgxaDA0MgQvACtkJ2gjRB80G3QUQBYEESgRrBNUETQW8BRkGYQaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvwbzBkEHpwcfCKQIKwmrCRYKXgqyBZoFgQVnBU0FMwUbBQQF8ATgBNMEyQTCBLwEtwS0BLEErwStBKsEqASlBKAEmwSUBIsEgARzBGYEWARJBDoEKgQcBA0EAAT0A+kD4APaA9UD1APXA9wD5QPvA/0DHgRNBH0EpQS9BMQExATEBMQExATEBMQExATEBMUExQTFBMUExQTFBMQEsgSNBF4ELwQJBPgD9APwA+wD5gPgA9gDzwPFA7kDrQOgA5IDhAN2A2kDXANQA0QDOgMwAycDHgMXAxADCQMDA/4C+gL1AvEC7QLqAuYC4wLgAt0C2gLWAs0CwQKyAqICkgKDAncCbQJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmUCYQJZAk4CPwIsAhcC/wHnAdIBwQGxAaIBkwGFAXYBaAFaAU0BQgE3AS4BJgEfARoBFAENAQUB/QD1AO4A6ADhANsA1gDTAPAAgAFyAq8DHQWmBjIIqgn4CgcMyQwjDSENGQ0RDQkNAQ35DPEM6QzjDNsM0gzKDMEMuQywDKgMngyVDIwMgwx6DHEMaAxfDFEMSAwsDMkLKAtYCmkJZghmB3EGlAXsBJUEkATYBE0FvAUZBmEGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBsAG9AZCB6kHIginCC8JrgkYCl4KwwWqBZAFdQVaBUAFJgUPBfsE6QTcBNIEygTEBL8EuwS4BLUEswSwBK4EqgSlBJ8EmASOBIMEdgRnBFgERwQ3BCYEFgQHBPgD6wPfA9YDzgPJA8gDzAPTA90D6QP4AxcERwR4BKEEuwTEBMQExATEBMQExQTFBMUExQTFBMUExQTFBMUExQTFBLsEnARyBEQEHQQFBAAE/QP5A/MD7QPmA90D0wPHA7oDrQOgA5IDhAN2A2gDXANQA0QDOgMwAygDHwMYAxEDCwMGAwED/QL5AvYC8gLvAu0C6gLnAuUC4QLYAssCuwKpApgChwJ5Am4CZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJlAmUCZQJlAmECWwJRAkQCMwIfAgkC8wHeAc0BvgGvAaABkgGEAXYBaAFcAVABRgE+ATYBLwEqASQBHAETAQoBAQH4AO8A5wDfANgA0wDVADIB+wEZA3QE8gV+B/4IYgqMC2wM8gwRDQkNAQ34DPAM6AzkDNwM0wzLDMIMugyxDKkMnwyXDI4MhQx8DHMMagxhDFQMSwxCDDkMLwz4C3wLxArsCfwIAQgIBx8GYwXwBM0E7wRMBbsFGQZhBo8GpAakBqQGpQalBqUGpQamBqYGpgamBqYGpwanBqcGpwanBqgGqAbABvQGRAerByQIqQgwCa8JGApcCtQFuwWgBYQFaAVNBTMFGwUGBfQE5wTcBNQEzQTIBMQEwAS9BLoEuAS0BLAEqwSlBJ0EkwSHBHkEaQRZBEgENgQkBBMEAgTzA+QD2APOA8YDwQPAA8QDzAPXA+UD9QMSBEEEcwSdBLkExATFBMUExQTFBMUExQTFBMUExQTFBMUExQTFBMYExgTBBKkEhARYBDAEFQQMBAkEBQQABPoD8wPqA+AD1APIA7oDrQOfA5ADggN0A2cDWwNPA0UDOwMxAykDIQMaAxQDDwMKAwYDAgP/AvwC+QL3AvQC8gLwAuwC4wLVAsQCsAKdAosCewJvAmsCagJqAmoCaQJpAmgCaAJnAmcCZgJmAmUCZQJlAmQCZAJiAlwCVAJIAjkCJwITAv0B6QHYAckBugGsAZ4BkAGCAXUBaQFeAVQBSwFEAT0BOAEyASkBIAEWAQsBAQH3AO0A5ADcANUA0QD6AJcBkgLUA0UFzAZNCLgJ9wr5C6sM+wz4DPAM6AzlDNwM1AzLDMMMugyyDKkMoQyZDJAMhwx+DHUMbAxjDFcMTgxFDDwMMwwqDCAMDgy2CycLaQqKCZgIoAewBuYFXgUcBRwFVgW7BRkGYAaPBpEGlAaXBpkGnAaeBqAGogalBqcGqQasBq4GsQazBrYGuAa7Br4GwAb1BkQHrAclCKoIMQmuCRYKWQrmBcwFsAWUBXgFXAVBBSkFEwUBBfME6ATfBNgE0gTOBMoExwTDBMAEvAS4BLIEqwSjBJgEjAR9BG0EXARKBDcEJQQSBAEE8QPiA9QDygPBA7wDuwO/A8gD1APjA/QDDwQ9BG8EmgS3BMQExQTFBMUExQTFBMUExQTFBMYExgTGBMYExgTGBMYExQS0BJMEbAREBCUEGAQVBBEEDQQHBAAE9wPtA+ED1APHA7kDqwOdA44DgANzA2YDWwNPA0UDPAMzAysDJAMdAxgDFAMQAwwDCQMGAwMDAQP/Av0C+wL3Au4C3wLMArcCogKOAn0CdQJ1AnQCcwJyAnECcAJuAm0CbAJqAmkCZwJmAmUCZAJjAmICYQJeAlcCTAI/Ai4CGwIHAvMB4wHTAcUBtgGpAZsBjQGAAXQBaQFgAVcBUAFKAUQBPgE1ASsBIAEVAQoB/wD0AOoA4ADZANQA3ABIARwCQAOYBBAGkAcFCVgKdgtODM0M5wzlDN0M1AzMDMMMuwyyDKoMoQyaDJIMiQyADHcMbgxlDFwMUQxIDD8MNgwtDCMMGgwMDAMM3Qt0C9QKCwonCTMIRgd0BtgFewVdBXYFvQUYBmAGZwZuBnUGfAaDBooGkAaWBpwGogapBq8Gtga8BsMGygbSBtkG4AbnBu4G9QZEB6sHJQipCC8JqwkSClQK9wXdBcEFpQWIBWwFUQU4BSIFDwUBBfUE7ATlBN8E2QTVBNEEzgTKBMYEwQS7BLMEqgSfBJIEgwRzBGEETgQ7BCgEFQQDBPID4wPVA8oDwQO8A7sDvwPIA9QD4wP1Aw0EOQRqBJYEtATDBMUExQTFBMUExgTGBMYExgTGBMYExgTGBMYExgTGBMYEvAShBH0EVwQ3BCQEIQQdBBkEEwQMBAQE+QPuA+ED0wPGA7cDqQOaA4wDfwNyA2YDWwNQA0cDPgM2Ay8DKAMjAx4DGgMXAxQDEQMOAwwDCgMIAwYDAgP4AugC1AK+AqcCkgKHAoYChAKDAoECfwJ9AnoCeAJ2AnMCcAJuAmsCaQJnAmUCYwJhAmACXgJZAlACRAI1AiMCEAL8AewB3QHOAcABsgGkAZcBiQF+AXMBaQFhAVoBUwFOAUgBPwE1ASkBHgESAQcB+wDxAOcA3wDaANgADwG1AbMC8QNaBdUGTgiwCeYK4AuPDNkM1QzNDMQMvAyzDKsMogycDJQMiwyCDHkMcAxnDF4MVAxLDEIMOQwwDCYMHQwQDAcM/Qv0C+gLqgstC3kKqwnJCN8HBgdaBucFrQWqBdEFGAYkBjEGPgZLBlgGZAZxBn0GiQaUBp8Gqga2BsMGzwbcBukG9gYEBxEHHgcrBzcHQweqByMIpggrCaYJDApNCggG7gXSBbUFmAV8BWEFSAUyBR8FEAUEBfoE8wTsBOcE4gTeBNoE1QTRBMsExQS9BLQEqASbBIsEegRoBFUEQQQuBBsECAT3A+cD2QPOA8UDwAO+A8IDywPXA+YD+AMOBDYEZgSSBLIEwwTGBMYExgTGBMYExgTGBMYExgTGBMYExgTGBMcExwTHBMIErQSNBGkESQQyBCwEKQQlBB8EGAQPBAUE+QPsA98D0QPDA7QDpgOYA4oDfQNxA2YDXANSA0kDQQM6AzQDLgMqAyYDIgMfAx0DGgMYAxYDFAMSAw8DBAPzAt0CxQKsAqACngKcApkClwKUApECjQKKAoYCggJ+AnoCdgJyAm4CawJoAmUCYgJgAl0CWgJUAkgCOgIpAhYCAwLyAeMB1AHGAbgBqgGdAY8BhAF5AW8BZwFgAVkBVAFOAUUBOwEwASUBGQEOAQMB+QDvAOgA4wDgAO8AYwE5AlkDrgQfBpcHAwlQCmELMAyrDMUMvAy0DKsMowyeDJUMjQyEDHsMcgxpDGAMVwxODEUMPAwzDCkMIAwXDAsMAQz4C+4L5QvbC8ULawvfCikKVgl0CJoH4wZeBg8G8AX6BdcF3gXxBQUGGAYsBkAGUwZmBngGiAaZBqsGvQbQBuQG+AYMByAHNAdIB1wHcAeDB5YHqAcfCKEIJAmeCQMKQwoXBv0F4gXFBakFjAVxBVgFQgUvBR8FEwUJBQEF+wT1BPAE7ATnBOME3gTZBNIEygTABLQEpgSWBIUEcgReBEsENwQjBBAE/wPvA+ED1QPMA8YDxQPIA9AD3APrA/wDEAQ1BGMEjgSvBMEExgTGBMYExgTGBMYExgTGBMYExwTHBMcExwTHBMcExwTGBLYEmwR6BFoEQQQ3BDQELwQqBCMEGgQQBAQE9wPpA9sDzQO+A7ADogOVA4gDfANxA2cDXQNUA0wDRQM/AzoDNQMxAy4DKwMpAyYDJQMjAyEDHwMcAxED/wLnAs0CvwK9AroCtwKzArACrAKoAqMCngKZApQCjgKIAoMCfQJ4AnMCbwJqAmYCYgJdAlgCUwJLAjwCKwIYAgUC9QHlAdYByAG6AawBngGRAYUBegFxAWgBYQFaAVUBTgFGAT0BMwEoAR4BFAEKAQEB+ADyAO0A6wDtACsB1QHSAg0EcAXjBk4IoQnMCrwLYgyvDKwMpAygDJcMjwyGDH0MdAxrDGIMWQxRDEgMPww2DCwMIwwaDA8MBQz8C/IL6QvfC9YLyAu+C5YLLguVCtgJAwkrCHIH4AZ8BkUG5AWoBZcFrQXHBeIF/QUXBjEGSgZjBnoGkQapBsIG3Ab3BhIHLgdJB2UHgAecB7cH0QfqBwMIGgiaCBwJlAn3CTYKJQYLBvAF1AW4BZ0FggVpBVMFPwUwBSMFGQURBQoFBAX/BPsE9wTyBO4E6AThBNkEzwTCBLQEpASSBH4EagRWBEIELgQbBAkE+QPqA94D1QPPA80D0QPYA+MD8gMCBBQENARgBIsErATABMYExgTGBMYExgTHBMcExwTHBMcExwTHBMcExwTHBMcExwS+BKcEiQRqBFAEQgQ+BDoENAQtBCQEGgQOBAAE8wPlA9YDyAO5A6sDngOSA4YDewNxA2gDXwNXA1ADSgNFA0ADPAM5AzcDNQMzAzIDMAMvAy4DKwMfAwwD8wLkAuEC3gLaAtcC0gLOAskCwwK9ArcCsQKqAqMCmwKUAo0ChgJ/AnkCcgJsAmUCXwJYAlECSQI9AisCGAIEAvQB5AHVAcYBuAGqAZsBjgGCAXcBbQFlAV0BVgFRAUsBQwE7ATIBKQEgARgBEAEIAQIB/AD5APgA+gAOAYcBXgJ6A8MEJgaQB+0IKgo3CwMMfwygDJkMkAyIDH8MdgxtDGQMWwxUDEsMQgw5DDAMJgwdDBQMCQwADPYL7QvjC9oL0AvDC7kLsAukC2YL7gpLCoYJvQgDCGcH8gZdBuYFlAVpBWoFigWrBcwF7AUMBiwGSgZnBoUGowbDBuQGBgcoB0sHbgeRB7QH1gf4BxkIOQhYCHYIkggSCYgJ6AkmCjIGGQb/BeMFyAWtBZMFegVkBVAFQQU0BSoFIQUaBRUFEAUMBQgFBAX/BPkE8gTqBOAE0wTEBLMEoQSNBHkEZARPBDsEKAQWBAUE9gPqA+ED2gPYA9sD4gPsA/oDCQQaBDYEXwSIBKoEvgTGBMcExwTHBMcExwTHBMcExwTHBMcExwTHBMgEyATIBMgEwwSxBJcEegRfBE4ESAREBD4ENgQuBCMEFgQJBPsD7QPeA9ADwgO0A6cDmwOPA4UDewNyA2kDYgNbA1UDTwNLA0cDRANCA0EDQAM/Az4DPQM8AzoDLgMZAwwDCQMGAwID/gL5AvQC7gLoAuIC2wLTAssCwwK7ArICqQKgApcCjgKGAn0CdAJqAmECVwJNAkMCOAIoAhQCAALvAeAB0AHBAbMBpAGVAYcBewFwAWYBXQFVAU8BSQFDATwBNQEuAScBIQEbARUBEAELAQgBBgEGAQkBDgFRAfkB7gIdBHAF0wY0CH8JowqTCzoMigyKDIEMeAxvDGYMXQxXDE4MRQw8DDMMKQwgDBcMDQwEDPoL8QvnC94L1QvIC74LtQurC6ELlwuBCywLqQoBCkYJkAjuBzcHkgYIBp4FWgU/BVEFdgWcBcIF5wUMBi8GUgZ0BpkGvwbmBg4HNwdhB4oHtAfeBwcILwhWCHwIoQjDCOUIBQl5CdcJEwo+BiYGDQbyBdgFvQWkBYwFdgViBVIFRQU7BTIFLAUmBSIFHgUaBRYFEgUMBQUF/QTyBOUE1gTFBLIEngSJBHQEXwRKBDcEJAQTBAQE+APuA+cD5QPnA+0D9wMDBBEEIQQ5BF4EhgSnBL0ExgTHBMcExwTHBMcExwTHBMcEyATIBMgEyATIBMgEyATIBMYEuASiBIcEbQRaBFEETQRHBD8ENgQrBB4EEQQDBPQD5gPYA8oDvAOvA6MDmAOOA4QDewNzA2sDZQNfA1kDVQNSA08DTgNNA0wDTANMA0wDTANKAz0DMwMxAy0DKgMlAyEDGwMWAw8DCAMBA/kC8QLoAt4C1QLLAsACtgKrAqAClAKJAn0CcAJjAlcCSQI8Ai4CIAIOAvkB6AHZAckBugGqAZsBjAF+AXEBZgFbAVIBSgFDAT0BOAEyAS0BJwEjAR8BHAEZARYBFAETARMBFQEYAR0BNAGpAXUChQPCBBoGeQfPCAYKDAvVC1QMegxxDGgMXwxZDFEMSAw/DDYMLAwjDBoMEQwIDP4L9QvrC+IL2QvPC8MLuguwC6YLnAuTC4kLewtWC/cKawrDCRUJUAiVB+YGSgbLBW0FNgUqBUkFcgWaBcMF6wUTBjkGYQaKBrUG4QYPBz0HbAebB8oH+QcoCFUIgQisCNUI/AgiCUUJaAnECf4JSgYzBhsGAgboBc4FtQWeBYgFdQVlBVgFTQVFBT4FOQU1BTEFLgUqBSYFIQUaBREFBwX5BOoE2ATFBLAEmwSGBHAEWwRHBDUEIwQUBAcE/QP2A/MD9QP6AwMEDgQbBCoEPQRfBIQEpQS7BMYExwTHBMcExwTIBMgEyATIBMgEyATIBMgEyATHBMcExgTFBLsEqASRBHkEZQRaBFUETwRHBD4EMwQmBBgECgT7A+0D3gPQA8MDtwOrA6ADlgONA4QDfAN1A24DaANjA14DWwNZA1gDWANYA1kDWgNaA1sDWQNUA1MDUQNOA0kDRQNAAzoDNAMtAyUDHQMVAwwDAgP4Au0C4gLXAswCvwKyAqMClQKFAnYCZgJVAkUCNAIjAhMCAwLwAd8BzwG/Aa8BoAGQAYABcgFkAVgBTgFEATwBNQEvASoBJQEhAR4BHAEbARsBGwEbARwBHgEgASMBJwEtATQBcgERAv0CIARoBcAGEwhTCXAKWgsDDFwMYQxZDFQMSwxCDDkMLwwmDB0MFAwMDAIM+QvwC+YL3QvTC8gLvgu1C6sLoQuYC44LgQt3C20LYQsrC78KLwqACccICghTB6oGGAajBVMFKQUqBVAFegWkBc4F9wUhBksGdwamBtUGBwc5B2sHngfRBwQINghmCJYIxAjwCBoJQQlnCYwJrwnoCVcGQQYpBhEG+AXgBcgFsQWcBYgFeAVrBWAFWAVRBUwFSQVFBUIFPwU7BTYFMAUnBR0FDwX/BO0E2QTEBK8EmQSDBG4EWgRGBDUEJQQYBA4EBwQEBAQECQQQBBoEJgQzBEMEYASDBKMEuQTFBMgEyATIBMgEyATIBMgEyATIBMgExwTGBMUExATDBMEEwAS6BKsEmASDBHAEYwRdBFYETgRFBDkELAQeBBAEAQTzA+QD1wPJA70DsgOnA50DlAOMA4QDfQN3A3EDbANnA2QDYwNiA2MDZANlA2cDaANqA2sDawNqA2gDZANgA1sDVgNQA0kDQgM7AzMDKgMgAxYDDAMBA/YC6gLeAtACwAKwAp8CjQJ6AmcCUwJAAi0CGgIHAvUB5QHUAcQBswGjAZMBgwFzAWMBVgFJAT4BNAEsASQBHgEaARYBFAETARQBFgEZARwBIAEjASgBLAExATYBPAFDAVcBxAGHAooDuAT/BVAHmAjGCcwKmgsgDFcMTgxFDDwMMgwpDCAMFwwQDAYM/Qv0C+oL4QvXC84Lwwu6C7ALpgucC5MLiQt8C3ILaAtfC1ULQgv8CoQK7glDCYwI1AckB4MG/gWWBVAFMQU8BWQFjQW3BeEFCwY2BmMGkwbEBvYGKgdeB5IHxwf6By4IYAiQCL8I7AgWCT4JZQmJCawJzwlkBk8GOAYhBgoG8gXbBcUFsAWdBYwFfgV0BWsFZQVhBV0FWwVYBVUFUgVNBUcFPwU0BSYFFQUDBe4E2QTEBK0ElwSCBG0EWgRIBDgEKwQgBBkEFQQVBBgEHgQnBDEEPQRKBGMEgwShBLgExQTIBMgEyATIBMgEyATHBMcExgTGBMUEwwTCBMAEvgS8BLoEtwSsBJwEigR5BGwEZARdBFUESwQ/BDIEIwQVBAYE+APqA9wDzwPDA7gDrgOkA5wDlAOMA4UDfwN5A3QDbwNtA2wDbANtA28DcQNzA3YDeAN5A3oDegN4A3QDcANrA2UDYANZA1IDSgNCAzkDMAMmAxsDEQMFA/kC7ALdAs0CugKmApICfAJnAlECOwIlAhAC/AHqAdgByAG3AaYBlQGFAXQBYwFUAUUBOAEtASIBGgESAQwBBwEFAQUBBgEKAQ8BFQEcASMBKQEwATcBPgFEAUoBUAFXAY4BIAL8Ag4ERAWNBtcHEwkvCiALzgswDD8MNgwsDCMMGgwSDAsMAQz4C+4L5QvbC9ILyAu/C7ULqwuhC5gLjguCC3gLbgtkC1oLUAtGCzgLGwvKCk8KtwkMCVkIpwcCB24G8gWTBVcFQQVVBXwFpAXNBfYFIQZPBn4GsAbiBhYHSgd+B7IH5gcZCEsIfAiqCNcIAQkoCU0JcQmTCbQJcQZeBkgGMgYcBgUG7wXZBcUFsgWhBZMFiAWABXoFdgVzBXEFbwVtBWoFZQVfBVcFTAU+BSwFGgUFBfAE2QTDBK0ElwSCBG4EXARMBD4EMwQrBCcEJgQpBC4ENQQ+BEgEVARoBIQEoAS2BMQEyATIBMgExwTHBMcExgTFBMQEwwTBBL8EvQS7BLkEtwS0BLEEqgSeBI8EgQR0BGsEZARbBFEERQQ3BCgEGgQLBPwD7gPhA9QDyAO+A7QDqgOiA5oDkwOMA4YDgAN7A3cDdAN0A3QDdgN5A3wDfwOCA4UDhwOIA4gDhwODA38DeQN0A24DZwNgA1kDUQNIAz4DNAMqAx8DEwMHA/oC6gLXAsMCrQKWAn4CZgJNAjUCHQIGAvAB3QHLAboBqQGYAYcBdQFkAVMBQwE0ASYBGgEQAQYB/gD4APQA8wD0APgA/gAHARABGgEkAS4BNwFAAUgBUAFWAVwBYQFwAc8BgAJyA5EEzQUVB1kIhQmJClsL6wsrDCYMHQwUDA8MBQz8C/IL6QvfC9YLzAvEC7oLsAumC50LkwuJC34LdAtqC2ALVgtMC0ILNQsrCyAL9gqaChoKfAnWCCoIgQfjBlcG5AWPBV0FUAVqBZAFuAXhBQwGOQZpBpoGzAYABzQHaAecB9AHAwg1CGUIlAjACOoIEAk1CVcJeAmYCYEGbgZZBkQGLwYZBgMG7gXaBcgFtwWpBZ4FlgWQBYwFigWIBYYFhQWCBX4FeAVwBWUFVgVFBTEFHQUHBfAE2QTDBK0ElwSDBHEEYARSBEcEPwQ6BDkEOgQ+BEQESwRUBF4EbgSHBKAEtATBBMYExgTGBMYExQTFBMQEwwTCBMAEvgS8BLkEtgS0BLEErwSsBKgEnwSSBIYEewRxBGkEYARWBEoEPAQtBB4EDwQABPID5QPYA80DwgO5A7ADqAOgA5kDkwONA4cDgQN9A3sDewN8A34DgQOFA4kDjQORA5MDlQOVA5QDkAOMA4YDgQN7A3QDbQNmA10DVANLA0EDNgMrAyADFAMGA/QC4QLKArICmQJ+AmMCSAItAhQC+wHkAc8BvQGsAZoBiQF3AWUBUwFCATEBIgEUAQcB/ADyAOoA5ADgAOAA4wDpAPIA/QAJARYBIwEwATwBRwFRAVkBXwFlAWkBbgGWARkC5QLpAxQFUwaSB8cI4QnRCokL+gsXDBIMCQwADPYL7QvjC9oL0AvIC78LtQurC6ILmAuOC4QLegtwC2YLXAtSC0gLOwsxCycLHQsTCwULzgpmCuQJSwmmCP4HWwfCBkAG1gWKBWAFWwV7BaEFygX1BSIGUQaCBrUG6AYcB1EHhQe5B+wHHQhOCHwIqAjRCPcIGwk8CVwJewmSBn8GbAZYBkMGLgYZBgUG8QXfBc4FvwW0BawFpwWkBaEFoAWfBZ0FmwWXBZEFiQV+BW8FXQVKBTQFHgUHBfAE2QTDBK0EmQSGBHUEZwRbBFMETgRMBEwETwRTBFoEYQRqBHYEigSgBLIEvwTEBMUExQTEBMQEwwTCBMEEvwS9BLsEuAS2BLMEsAStBKsEpwSkBJ0ElASLBIAEdwRvBGUEWgROBEAEMQQhBBIEBAT2A+kD3APRA8cDvQO0A60DpQOeA5gDkgOMA4cDggOAA4ADggOFA4kDjQOSA5YDmgOeA6ADoAOfA5sDlwORA4wDhgN/A3gDcANoA18DVQNLA0EDNQMqAx0DDwP9AugC0AK2ApoCfQJgAkMCJgIKAu8B1wHBAa4BnQGMAXoBZwFVAUMBMAEfAQ8BAQH0AOgA3wDWANAAzADNANEA2QDkAPIAAQERASABLwE+AUsBVgFfAWYBagFuAXIBeQHIAWoCTQNcBIoFxgYACCoJNAoPC60LAQwEDPoL8QvnC94L1AvLC8QLuguwC6YLnQuTC4kLfwt1C2sLYQtYC04LRAs3Cy0LIwsZCw8LBQv7CuMKoQo4CrIJGgl3CNAHNAemBioGyAWEBWIFZgWKBbIF3AUKBjkGagacBtAGBAc4B2wHoAfTBwQINAhjCI4ItwjcCP8IIAk/CV0JpQaTBoEGbQZZBkUGMAYcBgkG9wXlBdcFzAXEBb8FuwW5BbgFtwW2BbQFsQWrBaMFlwWIBXYFYgVNBTYFHwUIBfAE2gTEBK8EnASLBHwEcARnBGIEXwRfBGAEZARpBG8EdgR/BI8EoQSxBLwEwgTDBMMEwwTDBMIEwQTABL4EvAS5BLYEswSwBK0EqgSnBKUEogSbBJUEjQSFBHwEcwRqBF8EUgRDBDQEJQQVBAcE+QPsA98D1APKA8EDuAOxA6kDowOcA5YDkQOLA4cDhQOFA4cDigOPA5QDmQOeA6IDpgOoA6kDqAOkA58DmgOUA44DhwOAA3gDcANnA10DUwNIAz0DMQMlAxYDAwPsAtMCtwKaAnsCWwI8Ah0CAALkAcoBtAGgAY8BfQFrAVgBRQEyAR8BDgH+AO8A4QDVAMsAwwC8ALgAugDAAMkA1gDmAPcACQEbASwBPQFLAVgBYgFoAWwBcAFyAXQBjwEAAroCrAPGBPkFNQdpCIcJgwpDC8ML9AvrC+IL2AvPC8kLvwu1C6sLoguYC44LhAt7C3ELZwtdC1MLSQs/CzQLKgsfCxULCwsBC/QK6QrfCsIKeAoJCoEJ5ghHCKgHEQeIBhMGuAV+BWUFcgWZBcMF8AUgBlAGgwa2BuoGHgdSB4YHuQfqBxoISAhzCJwIwQjjCAMJIQk+CboGqQaXBoQGcQZdBkkGNQYiBg8G/gXvBeQF3QXXBdQF0gXRBdEF0AXOBcoFxQW9BbEFogWPBXsFZQVOBTcFHwUIBfAE2gTFBLIEoASRBIUEfAR2BHMEcQRyBHUEeQR+BIQEiwSXBKUEsgS7BMEEwwTDBMMEwwTDBMIEwAS+BLsEuQS1BLIErwSrBKgEpQSjBKAEmwSWBI4EhwSABHcEbQRiBFUERgQ2BCcEGAQJBPsD7gPiA9cDzQPDA7sDswOsA6YDnwOZA5QDjgOJA4gDiAOKA44DkgOYA50DogOnA6sDrgOvA60DqgOkA58DmQOTA4wDhQN9A3QDawNhA1cDTANBAzUDKAMZAwUD7gLTArYClwJ3AlYCNQIUAvUB2AG+AaYBkwGBAW8BXAFJATYBIgEPAf0A7QDdANAAwwC5ALAAqQCmAKgArgC5AMgA2QDsAAABEwEmATgBSAFVAV8BZgFqAW0BbgFvAXABqwE5AgkDDAQwBWcGowfNCNkJvApmC8kL3AvTC8sLxAu6C7ALpwudC5MLiQuBC3cLbQtjC1kLTwtFCzoLMAsmCxwLEgsHC/0K8ArmCtwK0QrHCqAKTQrXCU4JuAgbCH8H7QZpBv0FrAV6BWoFgAWqBdcFBgY3BmkGnQbQBgUHOQdsB58H0Af/By0IWAiACKUIxgjlCAMJHwnSBsIGsAadBooGdgZjBk8GPAYpBhgGCQb+BfYF8QXuBewF6wXqBekF6AXkBd8F1gXLBbsFqAWUBX4FZwVPBTcFHwUHBfEE3ATIBLYEpwSaBJEEigSGBIUEhQSGBIkEjgSTBJkEoQSsBLYEvQTCBMQExQTGBMYExQTEBMIEwAS9BLoEtgSzBK8EqwSoBKUEowSeBJsElgSQBIoEgwR6BHAEZARXBEgEOAQpBBkECwT9A+8D4wPYA84DxQO8A7UDrgOnA6EDmwOVA48DigOIA4kDiwOPA5MDmQOeA6QDqQOtA68DsAOvA6sDpgOgA5oDkwONA4UDfQN1A2sDYQNXA0wDQAM0AycDGAMEA+sC0AKyApICcAJOAiwCCwLqAc0BsQGZAYYBdAFhAU4BOwEnARMBAAHuAN0AzQC/ALMAqACfAJgAlACXAJ4AqgC5AMsA3wD0AAkBHAEvAT8BTQFYAV4BYgFkAWUBZQFlAXEBzgF3AlwDbQSaBc4GAAggCR4K7Qp+C8ULyQu/C7ULqwuiC5gLjguFC30LcwtpC18LVQtLC0ELNwssCyILGAsOCwQL+grtCuMK2QrOCsQKugqpCngKIAqqCSAJiQjuB1YHygZQBusFogV5BXQFkwXABe8FHwZRBoQGuAbsBiAHUweGB7cH5gcTCD4IZgiKCKsIygjnCAIJ7gbdBssGuQalBpIGfgZqBlcGRAYzBiQGGAYQBgsGCAYGBgUGBAYDBgEG/gX4BfAF5AXUBcEFrAWWBX4FZgVOBTYFHgUHBfIE3gTMBLwErwSlBJ8EmgSYBJcEmASbBJ4EowSoBK4EtgS9BMMExgTJBMoEywTLBMoEyATGBMQEwAS9BLkEtQSxBK0EqQSmBKMEoAScBJgEkwSNBIUEfARyBGYEWARJBDkEKgQaBAsE/QPwA+QD2APOA8UDvQO1A64DpwOgA5oDlAOOA4kDhwOHA4oDjQOSA5cDnQOiA6cDqwOtA64DrAOoA6MDnQOXA5ADiQOBA3kDcANnA10DUgNHAzsDLwMiAxID/QLlAskCqgKJAmcCRQIiAgAC4AHBAaYBjgF5AWcBVQFBAS4BGgEGAfIA4ADOAL8AsQCkAJkAkACIAIUAhwCPAJoAqgC8ANEA5gD7AA8BIQEyAUABSgFRAVUBVgFXAVcBVgFUAXwB+AG7Aq8DyAT3BSwHWQhuCVwKGAuQC7oLsAunC50LkwuJC4ILeAtuC2QLWwtRC0cLPQszCykLHwsUCwoLAAv0CuoK4ArVCssKwQq2CqkKngqNClQK9gl8Ce0IWQjDBzIHrAY5Bt0FngWABYQFqQXYBQkGOwZuBqEG1QYJBzwHbgefB84H+wcmCE0IcQiRCLAIzAjnCAsH+wbpBtYGwwavBpsGiAZ0BmIGUAZABjUGLQYnBiQGIgYgBh8GHgYcBhgGEgYJBv0F7QXaBcUFrgWXBX8FZgVOBTYFHwUJBfUE4wTTBMUEuwS0BK8ErASrBKsErQSwBLQEuAS9BMIExwTLBM0EzwTRBNEE0QTRBM8EzATJBMYEwgS9BLkEtASwBKwEqQSnBKQEoASbBJYEjwSHBH4EcwRnBFkESQQ5BCoEGgQLBP0D7wPjA9gDzgPEA7wDtAOtA6YDoAOZA5MDjQOIA4UDhQOHA4oDjgOTA5gDnQOiA6UDpwOoA6YDogOcA5YDjwOIA4EDeQNxA2gDXwNUA0oDPgMyAyYDGQMJA/QC2wK/AqECgAJeAjsCGQL3AdYBuAGcAYQBcAFdAUoBNwEjAQ8B+wDnANQAwwCzAKUAmACNAIQAfAB5AHsAggCNAJwArgDCANcA6wD/ABEBIQEvATkBQAFDAUUBRQFFAUQBQgFGAZABJwL8AgAEIwVWBokHrwi5CZIKNAuSC6ILmAuOC4ULfgt0C2oLYAtWC0wLQgs5Cy8LJQsbCxELBwv8CvEK5wrcCtIKyAq9CrMKpgqcCpEKhwpvCi4KxwlNCcIILwicBw8HjwYlBtMFnwWKBZcFwgXyBSQGVwaKBr4G8QYkB1YHhge1B+IHDAgzCFcIdwiVCLIIzQgrBxoHCAf2BuMGzwa7BqgGlAaCBnAGYAZUBkwGRgZCBj8GPQY8BjoGNwYzBiwGIwYXBgYG8wXeBcgFsAWYBYAFaAVQBTkFIwUPBfwE7ATfBNUEzQTHBMMEwQTABMEEwwTFBMgEzATPBNIE1ATWBNcE2ATZBNkE2ATWBNME0ATNBMgExAS/BLsEtgSzBLAErQSpBKUEnwSZBJIEiQR/BHMEZgRYBEgEOAQoBBgECQT7A+0D4QPWA8wDwwO7A7MDrAOlA58DmQOSA4wDhgOEA4MDhAOHA4oDjgOTA5cDmgOdA58DnwOcA5gDkgOLA4UDfgN3A28DZgNeA1QDSgM/AzQDKAMbAw4D/gLpAtACtQKWAnYCVQIzAhEC7wHPAbEBlQF9AWgBVgFDAS8BGwEHAfMA3wDMALsAqwCdAJAAhQB7AHMAcABxAHgAggCQAKIAtQDIANwA7gAAAQ8BHAEmASwBMAExATIBMgExATABLgFEAawBXAJEA1UEgAW3BuQH/AjyCboKRwuLC4oLhAt6C3ALZgtcC1ILSAs+CzYLKwshCxcLDQsDC/kK7grkCtkKzwrFCroKrgqjCpkKjgqECnkKbwpMCgUKngkhCZcIBQh0B+8GeAYXBs4FowWYBawF2wUMBj4GcQakBtcGCQc7B2sHmQfGB+8HFgg6CFsIeQiWCLIISwc7BykHFwcEB/EG3QbKBrcGpAaSBoMGdgZtBmcGYgZfBlwGWgZXBlQGTwZIBj4GMQYhBg0G+AXiBcsFswWbBYMFbAVVBT8FKwUZBQkF+wTxBOgE4gTdBNoE1wTWBNYE1wTYBNoE3ATdBN4E3gTfBOAE4ATgBN8E3QTbBNgE1ATQBMwExwTDBL8EuwS4BLQErwSqBKQEnQSUBIoEfwRzBGUEVgRGBDUEJAQUBAUE9wPqA94D0wPKA8EDuQOyA6sDpQOeA5gDkgOLA4UDggOBA4EDgwOFA4gDiwOOA5EDkwOTA5MDkAOLA4QDfgN3A3EDaQNiA1oDUQNIAz4DMwMnAxsDDwMBA/EC3ALEAqkCjAJsAkwCKgIJAugByQGrAZABeAFjAVEBPQEqARYBAQHtANkAxgC1AKUAlwCKAH4AdQBtAGkAagBvAHkAhgCWAKgAugDMAN0A7gD8AAgBEgEYARsBHQEdAR0BHQEcARsBGgFNAdIBmQKTA68E2wULBzEIPwkmCtsKUQt/C3YLbAtiC1gLTgtECzwLMgsoCx4LEwsJC/8K9QrrCuAK1grMCsEKtwqrCqEKlgqMCoEKdgpsCl8KVAosCt8JdQn2CGoI3QdUB9QGZQYMBswFqwWnBcIF8gUkBlYGiAa7BuwGHQdNB3oHpgfQB/cHGgg8CFsIeQiWCGwHXQdMBzoHJwcUBwEH7gbbBskGtwanBpsGkQaKBoQGgAZ9BnoGdgZyBmwGZAZaBk0GPAYoBhMG/QXnBc8FuAWgBYkFcwVeBUoFOAUoBRoFDwUGBf8E+QT0BPAE7QTrBOoE6QTpBOkE6ATnBOcE5wToBOgE5wTmBOQE4gTgBNwE2QTVBNEEzQTIBMQEwAS8BLcEsASpBKAElwSMBH8EcgRjBFMEQgQxBCAEEAQABPID5gPaA9ADxwO+A7cDsAOqA6QDngOYA5EDigOEA4EDfgN+A34DfwOBA4MDhAOGA4YDhgOEA4EDewN1A24DaANhA1oDUgNLA0IDOQMvAyUDGQMNAwED8wLjAs8CtwKdAoACYgJCAiICAgLiAcQBpwGMAXQBYAFNAToBJgERAf0A6ADVAMIAsQChAJIAhQB6AHAAaABkAGQAaQBxAHwAiwCbAKsAvADMANoA6ADzAPwAAQEEAQYBBwEIAQgBCAEHAQcBEAFjAQIC2wLfAwAFLwZdB3sIfQlXCvcKVQtnC14LVAtKC0ALOAsuCyQLGgsQCwYL+wryCucK3QrTCsgKvgq0CqgKngqTCokKfgp0CmcKXApRCkcKOgoLCrkJSQnLCEQIugc1B7wGVAYEBs4FtAW3BdcFCAY6BmsGnQbNBv0GLAdZB4UHrgfVB/kHGwg8CFsIeQiPB38HbwdeB0wHOgcnBxQHAgfvBt0GzQbBBrYGrgaoBqMGnwaaBpYGkAaKBoEGdgZpBlgGRAYvBhoGAwbtBdYFvwWpBZMFfgVrBVkFSQU8BTAFJwUeBRcFEAUKBQUFAQX9BPoE+AT2BPME8QTwBO8E7gTuBO4E7QTrBOkE5wTkBOEE3gTaBNcE0wTOBMoExAS+BLcErgSkBJkEjQR/BHAEYARPBD0EKwQaBAkE+gPsA+AD1QPLA8MDuwO0A64DqAOjA50DlwORA4oDgwN/A3sDegN5A3gDeAN5A3kDeQN4A3YDdANwA2oDYwNcA1YDTwNIA0EDOgMxAykDHwMVAwoD/gLxAuMC0wK/AqkCjwJ0AlcCOAIaAvsB3QG/AaMBiQFyAV0BSgE3ASMBDgH6AOUA0QC/AK4AngCPAIIAdwBtAGUAYABfAGMAagBzAIAAjgCcAKsAuQDGANIA3ADkAOkA7ADuAPAA8QDyAPIA8wDzAPQAEQGBATQCHQMtBFQFgwasB8MItAl5CgYLTgtPC0ULPQs1CyoLIAsWCwwLAgv4Cu8K5AraCtAKxQq7CrEKpQqbCpAKhgp7CnEKZApaCk8KRAo6Ci8KHwrnCZEJIwmkCB4ImAcYB6cGSQYBBtIFvwXHBesFHAZMBn0GrQbcBgoHNwdhB4oHsQfWB/kHGwg8CFwIsgejB5MHgwdxB2AHTgc8BykHFwcFB/UG6AbdBtQGzQbHBsEGvAa2BrAGqAafBpMGhQZ0BmEGTAY3BiEGCwb1Bd8FyQW0BaAFjQV8BWwFXgVTBUkFPwU2BS0FJQUeBRcFEQUMBQcFAgX+BPoE+AT2BPUE9ATzBPIE8QTvBO4E7ATqBOcE5AThBN0E2ATTBM0ExgS9BLMEqASbBI0EfgRuBF0ESwQ4BCUEEwQCBPMD5QPZA88DxQO+A7cDsQOrA6YDoQOcA5YDkAOJA4IDfAN4A3UDcgNwA28DbgNsA2oDaANlA2EDXANWA08DSQNCAzwDNQMuAycDHwMXAw4DBAP5Au0C4ALSAsICrwKZAoACZgJLAi4CEQL0AdcBuwGgAYcBcAFbAUgBNAEgAQwB9wDiAM8AvACrAJsAjQCAAHQAagBiAFwAWwBdAGIAagB1AIEAjQCZAKUAsQC7AMQAywDQANMA1QDXANkA2gDcAN0A3gDgAOMAHQGlAW0CZQN+BKoF1AbzB/sI4AmVCg4LPws7CzELJwsdCxILCAv+CvYK6wrhCtcKzArCCrgKrQqjCpgKjgqDCnkKbgpiClcKTQpCCjcKLQofChUKAArGCWwJ/Ah+CPoHeQcBB5cGQAb/BdcFyQXWBf0FLQZcBosGuQbnBhIHPQdlB4wHsQfWB/oHHQg/CNYHxwe4B6gHmAeHB3UHZAdSB0AHLgceBxAHBQf7BvMG7AblBt8G2AbQBsgGvgaxBqMGkgZ+BmoGVQZABioGFQYABusF1wXDBbEFoAWRBYMFdwVsBWEFVgVMBUIFOAUvBSYFHgUWBQ8FCQUEBQAF/QT7BPkE+AT3BPYE9QT1BPQE8gTxBO4E6wTnBOME3QTWBM0EwwS4BKsEnQSNBHwEawRYBEUEMQQeBAsE+gPrA90D0gPIA78DuAOyA60DqAOkA58DmgOVA48DhwOAA3kDdANvA2sDaANlA2EDXgNbA1cDUwNOA0gDQQM6AzMDLQMmAyADGgMTAwwDBAP7AvEC5wLbAs4CwAKwAp0CiAJxAlgCPgIjAggC7AHRAbYBnAGEAW0BWQFFATEBHQEJAfQA3wDMALkAqACYAIoAfQBxAGcAXwBZAFYAVwBbAGEAaQBzAH0AhwCRAJoAowCrALEAtQC4ALsAvQC/AMIAxADGAMkAywDOANsAMgHSAawCsAPLBPMFGQcyCDAJBwqsChMLLQsjCxkLDwsFC/oK8groCt4K0wrJCr8KtAqqCqAKlQqLCoAKdgprCmAKVQpKCkAKNQoqCh0KEgoICv0J4wmkCUcJ1QhaCNsHXwftBokGOAb/Bd0F1AXkBQwGOwZpBpYGwgbtBhcHPwdmB4wHsgfYB/0HIQj6B+wH3gfOB78HrgeeB4wHewdpB1gHRwc5By0HIwcaBxEHCgcCB/oG8QboBt0G0AbBBrAGnAaIBnQGXwZLBjYGIgYOBvoF6AXWBcUFtgWoBZwFkAWEBXgFbAVfBVMFRwU7BTAFJgUdBRQFDQUHBQMFAAX9BPwE/AT7BPsE+wT7BPsE+gT4BPUE8gTtBOYE3gTUBMkEvASuBJ4EjAR6BGcEUwQ/BCoEFgQDBPED4gPVA8kDwAO4A7IDrAOoA6QDoAOcA5gDkwONA4UDfQN2A28DaQNkA14DWQNUA08DSgNFAz8DOQMyAysDIwMdAxYDEAMKAwQD/gL3Au8C5wLeAtMCyAK7Aq0CnQKKAnYCYAJJAjACFwL9AeMBygGwAZgBgAFqAVUBQgEuARkBBQHwANwAyAC2AKUAlQCGAHkAbgBjAFsAVABRAFAAUgBWAFwAZABrAHMAewCDAIoAkACVAJkAnACfAKIApQCoAKsArwCyALYAugC+AN4AUAEDAukC8wMSBTkGXAdtCGQJKwq8CgwLFQsLCwEL9wrvCuUK2wrQCsYKvAqxCqgKnQqTCogKfgpzCmgKXQpTCkgKPQoyCigKGwoQCgYK+wnwCeUJwwmACSIJswg6CL4HRwfaBn4GNAb/BeIF3QXwBRkGRgZyBp4GyAbxBhkHQAdnB44HtQfcBwQIHggRCAMI9QfmB9YHxge1B6QHkweCB3EHYwdWB0sHQQc3By8HJgcdBxMHCQf9Bu8G4AbOBrsGqAaUBoAGbAZYBkQGMQYfBg0G+wXrBdwFzgXCBbUFqAWaBYwFfQVuBWAFUQVEBTcFKwUgBRcFDwUJBQUFAwUBBQEFAQUBBQIFAwUDBQMFAgX/BPwE9gTvBOYE2wTOBMAEsASeBIsEdwRjBE0EOAQiBA0E+QPoA9gDywPAA7cDsAOqA6YDogOfA5wDmAOVA5ADiQOCA3kDcQNpA2IDWwNUA00DRgM/AzgDMQMqAyMDGwMUAwwDBQP/AvkC8wLtAucC4QLaAtICyQK/ArQCpwKZAokCdwJjAk4COAIhAgoC8QHZAcEBqQGSAXsBZQFRAT0BKQEUAQAB6wDWAMMAsQCfAJAAgQB0AGgAXgBVAE4ASgBIAEgASgBOAFMAWQBeAGQAagBvAHQAeAB8AH8AggCGAIkAjQCRAJYAmgCfAKQAqQCvAOkAcAE0AiUDNQRXBX4GnQekCIkJQgrDCgAL/Qr2CuwK4grXCs0Kwwq4Cq8KpQqaCpAKhQp7CnAKZQpbClAKRQo7CjAKJQoZCg4KBAr5Ce4J4wnWCcoJpglgCQEJkggZCKIHMgfLBnQGLwb/BecF5QX7BSMGTwZ5BqMGywbzBhoHQQdqB5MHvAfmB0MINggpCBsIDQj+B+4H3gfOB70HqwebB4wHfwdzB2gHXgdUB0oHQAc1ByoHHQcPBwAH7gbbBsgGtAahBo4GegZoBlUGQwYyBiEGEgYDBvUF6AXbBcwFvQWtBZwFigV5BWgFWAVIBToFLQUhBRgFEQUMBQgFBwUGBQcFCAUJBQoFCwULBQsFCQUFBf8E9wTtBOEE0wTCBLEEnQSJBHQEXQRHBDAEGQQEBO8D3QPOA8EDtwOuA6gDowOfA5wDmQOXA5QDkAOLA4UDfQN0A2sDYwNaA1EDSANAAzcDLwMmAx4DFQMNAwQD/AL0Au0C5wLhAtwC1gLRAssCxAK8ArQCqgKfApICgwJzAmICTwI7AiYCEQL7AeQBzgG3AaABigF0AV8BSgE2ASIBDQH4AOQAzwC8AKkAmACJAHoAbQBhAFcATgBGAEEAPgA8ADwAPgBBAEQASABMAFAAUwBXAFsAXgBhAGUAaABtAHEAdgB8AIEAhgCMAJIAmACmAPoAlAFnAmEDeQSaBbwG0gfQCKsJVgrFCvIK6QreCtQKygq/CrUKrQqiCpcKjQqCCngKbQpjClgKTgpDCjgKLgojChcKDAoBCvcJ7AnhCdQJyQm+CbEJiAk/Cd0IcQj+B4sHHwe9BmoGKwYBBusF7AUDBiwGVQZ+BqYGzQb0Bh0HRgdxB5wHyAdoCFsITwhCCDQIJQgWCAcI9wfmB9UHxAe1B6cHmwePB4QHeQduB2QHWAdMBz8HMAcgBw4H+wboBtUGwwawBp4GiwZ6BmgGWAZHBjgGKQYbBg4GAAbxBeAFzQW6BacFkwWABW0FWwVKBToFLQUiBRkFEwUPBQ0FDQUNBQ4FEAUSBRMFFAUTBREFDQUHBf4E8wTlBNYExASxBJwEhgRvBFgEQAQoBBAE+gPlA9MDxAO3A60DpAOeA5oDlwOUA5IDkAOOA4oDhgOAA3gDbgNkA1oDUANGAzwDMgMnAx0DEwMJAwAD9gLtAuQC3ALVAs8CyQLEAr8CuQK0Aq0CpgKeApQCiQJ8Am0CXQJMAjoCJwITAv8B6wHVAcABqwGVAYABagFVAUEBLQEYAQMB7wDaAMUAsgCfAI4AfwBwAGMAVwBMAEMAOwA1ADEALgAsACwALQAuADAAMgA0ADYAOQA8AD8AQgBGAEoATwBUAFoAYABmAG0AcwB6AIEAiAClABABvAGaApsDsgTUBfMGBAj6CMkJZwrFCtsK0QrHCrwKsgqqCp8KlQqKCoAKdQprCmEKVgpLCkEKNgorCiAKFQoKCv8J9QnqCd8J0gnHCbwJsQmmCZgJaAkeCb8IVAjkB3UHDAewBmMGKQYCBu8F8wULBjIGWwaCBqkG0Ab5BiMHTwd8B6oHjAiACHQIZwhaCEwIPgguCB8IDgj9B+wH3QfPB8IHtgeqB54HkweHB3sHbgdhB1IHQQcvBx0HCgf3BuUG0wbBBq8GngaNBn0GbQZeBk8GQQY0BiUGFQYCBu4F2QXEBa4FmAWDBW4FWwVKBToFLQUjBRwFGAUVBRQFFAUWBRcFGQUbBRsFGgUYBRQFDQUEBfgE6QTYBMUEsASZBIIEagRRBDgEHwQHBPAD2wPIA7kDrAOiA5oDlQORA44DjAOKA4kDhwODA38DeQNwA2YDXANRA0YDOgMvAyMDFwMMAwAD9QLqAuAC1gLNAsQCvQK3ArECrAKnAqICnAKWAo8ChwJ9AnICZgJXAkcCNgIkAhIC/wHsAdgBxQGwAZwBhwFzAV4BSQE1ASABCwH2AOIAzQC4AKUAkgCBAHEAYwBVAEkAPwA1AC0AJgAgABwAGQAXABcAFgAWABYAFwAYABoAHAAfACIAJgArADAANgA8AEMASgBRAFgAYABnAG8AdgCpACcB4AHHAs4D6gQMBikHNgggCeEJbgq7CsMKuQqvCqcKnAqSCocKfQpyCmkKXgpUCkkKPgo0CikKHgoTCggK/QnyCegJ3QnQCcUJugmvCaQJmQmMCXwJSwkACaEIOAjJB18H/QalBl0GJgYCBvMF+QUSBjkGYAaGBq0G1gYCBy8HXQeMB7AIpQiZCIwIfwhyCGQIVQhFCDUIJAgTCAQI9gfoB9sHzwfDB7cHqweeB5EHgwd0B2MHUQc/BywHGgcIB/YG5QbUBsMGsgaiBpMGgwZ1BmYGWQZJBjgGJAYPBvgF4QXJBbEFmQWDBW4FWgVJBTsFLwUnBSIFHgUdBR0FHgUfBSEFIgUiBSEFHgUaBRIFCAX6BOoE2ATDBK0ElgR9BGQESgQwBBYE/QPmA9ADvgOuA6EDlwOQA4oDhwOEA4MDgQOAA34DewN2A3ADZwNdA1EDRgM6Ay0DIAMTAwcD+gLtAuEC1QLKAr8CtgKtAqUCnwKZApQCjwKKAoUCfwJ4AnACZgJbAk4CPwIvAh4CDQL8AeoB1wHEAbEBngGKAXYBYgFOATkBJQEQAfsA5gDRALwApwCTAIEAcABgAFEARAA4AC0AIwAaABMADAAHAAMAAAD9//z/+v/5//n/+f/6//z//v8BAAUACgAQABYAHQAkACwANAA8AEQASwBTAFsAZgCvAD0BAwLzAgIEIAVDBloHWwg9CfIJcQquCq8KpAqaCo8KhQp6CnAKZwpcClEKRgo8CjEKJgocChEKBgr7CfAJ5gnaCc8JxAm5Ca4JowmYCYsJgAl0CWEJLgniCIMIHAizB00H7gabBlYGJAYFBvgF/wUZBj8GZQaMBrYG4gYQBz8HbwfUCMgIvQiwCKQIlgiJCHoIawhbCEoIOQgpCBsIDQgACPQH5wfbB88Hwge0B6YHlweGB3QHYQdPBz0HKwcaBwgH+AbnBtcGxwa3BqgGmQaKBnwGbQZaBkUGLwYXBv4F5AXKBbEFmQWCBW0FWgVKBT4FNAUuBSkFJwUmBSYFJwUoBSkFKAUnBSMFHgUVBQoF+wTqBNYEwQSpBJEEdwRdBEIEJwQNBPQD3APGA7MDowOXA40DhQOAA3wDegN4A3cDdgNzA3ADbANlA1wDUQNFAzkDLAMfAxEDAwP1AugC2gLNAsECtQKqAp8ClgKPAogCggJ9AngCcwJuAmgCYQJZAk8CRAI3AigCFwIHAvUB5AHSAcABrgGcAYkBdQFiAU4BOgElARAB+wDmANEAvACmAJIAfgBrAFoASgA7AC0AIQAWAAwAAwD7//T/7v/o/+X/4f/f/9z/2//Z/9n/2f/a/9z/4P/k/+n/7//1//3/BAAMABQAHQAlAC0ANQA9AEUAWQC1AFMBJgIgAzMEUQVwBoMHfghXCQAKcwqfCpcKjAqCCncKbQpkClkKTwpECjkKLwokChoKDwoECvkJ7gnkCdgJzQnCCbcJrAmhCZYJiQl+CXMJaAldCUcJEAnDCGgIBAieBzwH4AaSBlMGJAYIBv4FBwYiBkcGbgaXBsQG8gYhB1IH9wjrCOAI0wjHCLoIrAidCI4IfghtCFwITQg+CDEIJAgXCAsI/wfyB+UH2AfJB7oHqgeYB4UHcwdhB08HPQcsBxsHCwf7BuoG2wbLBrwGrQaeBo4GewZlBk4GNQYbBgAG5QXKBbEFmQWCBW4FXQVOBUQFPAU2BTMFMQUwBTAFMAUvBS4FKwUmBSAFFgUKBfoE5wTTBLwEpASKBHAEVQQ5BB4EBATqA9IDvAOpA5kDjAOCA3oDdQNxA24DbQNrA2oDZwNkA18DWANPA0MDNwMqAx0DDwMBA/IC5ALWAsgCugKtAqAClQKKAoECeQJyAmwCZwJhAlwCVwJRAkoCQQI4AiwCHwIQAv8B7gHdAcwBugGoAZYBgwFwAV0BSQE1ASEBDAH3AOIAzAC3AKEAjAB3AGMAUAA/AC8AIAASAAUA+v/w/+b/3v/W/9D/yv/G/8L/v/+8/7r/uP+3/7f/uP+6/73/wv/H/83/0//b/+L/6v/z//v/BAAMABQAHAAkACsATgC8AGoBRgJGA1wEfAWaBqoHnwhvCQwKbQqJCn8KdApqCmIKVwpMCkIKNwosCiIKGAoNCgIK9wnsCeEJ1gnLCcAJtQmqCZ8JlAmICX0JcglmCVsJUAlDCSoJ9AioCE4I7QeJBysH1gaMBlEGJgYNBgYGEQYsBlIGfAaoBtYGBQc1BxoJDwkDCfYI6gjcCM8IwAixCKEIkAh/CHAIYghUCEcIOgguCCEIFQgICPoH7AfdB8wHugenB5UHgwdyB2AHTwc+By4HHgcOB/4G7gbfBs8GwAavBpwGhgZtBlMGOAYdBgEG5gXLBbIFmgWFBXIFYwVXBU0FRgVCBT4FPAU6BTgFNgUzBS8FKQUhBRYFCAX3BOQEzgS2BJ0EgwRoBEwEMAQVBPoD4APHA7EDngOOA4EDdgNvA2kDZQNiA18DXgNcA1kDVQNQA0gDPwMzAyYDGQMLA/0C7gLfAtACwgKzAqUCmAKLAn8CdAJqAmICWwJVAk8CSgJEAj4COAIxAikCHwITAgYC9gHlAdQBwwGxAZ8BjQF6AWcBVAFAASwBGAEDAe4A2QDEAK4AmACDAG0AWABEADEAHwAPAAAA8f/l/9n/z//F/73/tf+u/6j/pP+g/5z/mf+X/5X/lP+U/5X/l/+a/57/o/+p/6//t/++/8b/z//X/9//6P/w//j/AAAHAA0ARADCAHwBYgJpA4UEpwXGBs8Huwh+CQ8KYwpyCmkKXwpVCkoKPwo1CioKIAoWCgsKAAr1CeoJ3wnVCcoJvwm0CakJngmSCYYJewlwCWUJWglPCUIJNgkrCRAJ2QiNCDMI1gd4Bx4HzQaIBlEGKgYUBhAGGwY5BmIGjQa7BukGGQc/CTMJJwkbCQ4JAQnzCOQI1QjFCLQIowiUCIUIdwhqCF0IUAhDCDYIKQgbCAwI/QfsB9oHyAe2B6QHkweCB3EHYQdQB0AHMAchBxEHAgfyBuMG0Qa9BqcGjgZ0BlgGPAYgBgQG6QXPBbYFoAWMBXsFbgVjBVoFUwVOBUoFRgVCBT4FOQUzBSwFIgUWBQcF9QTgBMkEsQSXBHsEXwRDBCcECwTvA9UDvAOmA5MDggN1A2oDYgNbA1cDUwNQA04DSwNIA0MDPQM1AysDHwMSAwQD9gLnAtgCyQK6AqoCnAKNAn8CcgJmAloCUAJIAkECOgI0Ai8CKQIkAh0CFgIOAgQC+AHrAdsBygG4AaYBlAGCAW8BXAFIATUBIQEMAfgA4wDNALgAogCMAHYAYQBLADYAIQAOAP3/7P/d/87/wf+2/6v/of+Z/5H/iv+E/3//e/94/3X/cv9x/3D/cP9w/3L/df95/37/g/+K/5H/mP+g/6j/sP+4/8H/yf/R/9n/4P/m//D/OQDHAI4BfwKOA64EzgXnBusH0QiLCREKWgpdClIKSAo9CjIKJwoeChQKCQr+CfMJ6AndCdMJyAm9CbIJpwmcCZAJhQl6CW8JYwlYCUwJQAk1CSoJHgkTCfYIvAhyCB0IwgdoBxMHxQaFBlMGLwYcBhkGKAZJBnQGoAbNBvsGZglZCU0JQAkzCSYJGAkJCfoI6gjZCMgIuQiqCJsIjQiACHIIZAhXCEkIOggrCBsICgj4B+UH1AfDB7IHoQeRB4IHcgdjB1MHRAc0ByUHFQcGB/QG3wbJBrAGlQZ6Bl0GQQYlBgkG7gXVBb4FqQWXBYgFewVxBWgFYQVaBVQFTgVIBUEFOQUvBSQFFgUGBfME3QTFBKsEkAR0BFcEOgQdBAAE5APKA7EDmgOHA3YDaANdA1QDTQNHA0MDPwM8AzgDNAMvAygDIAMVAwgD+wLtAt4CzwK/ArACoAKQAoECcgJkAlYCSgI+AjQCKwIjAh0CFwIRAgwCBgIAAvkB8QHnAdsBzgG+AawBmgGIAXUBYgFPATsBJwETAf4A6QDUAL8AqQCTAH0AZwBRADsAJgAQAPz/6f/X/8f/t/+p/5z/kP+F/3v/cv9q/2P/Xf9Z/1X/Uf9P/0z/S/9K/0r/Sv9M/0//U/9X/1z/Yv9p/3D/eP9//4f/j/+X/5//p/+v/7b/vP/C/9X/MADPAKIBnAKuA84E8AUHBwcI5QiYCREKSQpFCjoKMAolChwKEgoHCvwJ8QnmCdsJ0QnGCbsJsAmlCZoJjwmECXgJbQliCVcJSwk/CTQJKQkdCRIJBQn5CNoIoghZCAYIrgdYBwgHwAaDBlUGNAYkBiQGNwZaBoUGsQbdBo0JgQl0CWcJWglMCT4JLwkgCRAJ/wjuCN4Izwi/CLEIogiTCIUIdghnCFgISAg3CCYIFAgCCPAH4AfPB8AHsQeiB5MHhAd2B2cHWAdJBzkHKQcXBwIH6wbSBrgGnAaABmMGRwYrBhAG9gXeBckFtQWlBZYFigV/BXUFbAVjBVsFUgVJBT8FMwUmBRcFBQXxBNoEwQSmBIoEbARPBDEEEwT1A9kDvgOlA44DegNpA1sDTwNFAz0DNwMxAy0DKAMjAx4DGAMRAwgD/ALwAuIC0wLEArQCpAKUAoQCdAJkAlUCRgI4AisCHwIUAgsCBAL9AfcB8gHtAecB4gHbAdMByQG9Aa8BnwGNAXsBaAFVAUEBLQEZAQQB7wDaAMQArgCYAIIAbABWAEAAKgAUAP7/6f/V/8L/sP+g/5D/gv91/2j/Xf9T/0r/Qv87/zX/Mf8t/yr/J/8l/yP/I/8j/yP/Jf8o/yv/L/80/zr/QP9H/07/Vf9c/2T/bP90/3v/g/+L/5H/l/+c/73/KwDWALMBtALMA+8EEgYmByII9widCQoKNgotCiMKGgoPCgUK+gnvCeQJ2gnPCcQJuQmuCaMJmAmNCYIJdwlsCWEJVQlJCT4JMwknCRwJEQkECfgI7QjhCMAIiQhACPAHnQdLB/4GugaBBlYGOgYtBjEGRwZrBpUGvwa1CagJmwmOCYAJcwlkCVUJRgk2CSUJFAkECfQI5AjUCMQItAilCJUIhAh0CGMIUghACC4IHAgLCPsH7AfdB88HwQezB6YHmAeKB3sHbAddB0wHOgclBw4H9QbbBsAGowaHBmsGTwY0BhkGAQbqBdYFwwWzBaUFlwWLBX8FdAVpBV4FUgVFBTcFKAUXBQQF7wTXBLwEoASDBGUERgQnBAgE6gPNA7IDmQOCA24DXANOA0EDNgMtAyYDHwMZAxMDDQMHAwAD+ALuAuIC1QLHArgCqAKYAogCdwJmAlYCRgI2AicCGAILAv4B8wHqAeMB3AHWAdEBzAHHAcIBuwGzAakBngGQAYABbQFbAUcBNAEfAQoB9QDgAMoAtACdAIcAcABaAEMALQAXAAEA6//V/8D/rP+Z/4f/d/9n/1n/TP9A/zT/Kv8h/xn/Ev8M/wj/BP8B//7+/P77/vv++/77/v3+//4D/wb/C/8Q/xb/HP8i/yn/MP83/z//Rv9O/1b/Xv9k/2r/cP92/6j/JQDdAMQBzQLrAxIFMwZCBzUIAwmfCQEKIQoYCg0KAwr4Ce0J4gnZCc4Jwwm4Ca0JogmXCYwJgQl1CWoJXwlUCUgJPQkxCSYJGwkQCQMJ9wjsCOAI1QjICKUIbggpCNwHjAc+B/QGtQaABlkGQAY3Bj4GVAZ4BqAG3gnRCcMJtgmoCZoJiwl8CWwJXAlMCTsJKgkZCQgJ9wjmCNUIxAiyCKEIjwh+CGwIWQhHCDUIJQgWCAcI+gfsB+AH0wfHB7oHrQefB5AHgAdwB10HSAcxBxgH/gbjBsgGqwaPBnMGWAY+BiUGDQb3BeQF0QXBBbEFogWUBYYFeAVqBVsFTAU8BSsFGAUEBe0E1AS4BJsEfQRdBD4EHgT+A98DwgOmA4wDdQNhA08DQAMyAycDHQMUAwwDBQP+AvcC7wLnAt4C0wLHArkCqwKbAosCewJqAlgCRwI2AiYCFQIGAvcB6QHcAdEByAHAAboBtAGvAasBpgGhAZoBkwGJAX4BcAFfAU0BOgEmAREB/ADnANAAugCjAIwAdQBeAEcAMAAZAAIA7P/W/8D/q/+W/4L/b/9e/03/Pv8v/yL/Fv8K/wD/9/7u/uf+4v7e/tr+1/7V/tP+0v7S/tL+0/7V/tf+2v7d/uH+5v7r/vD+9v78/gP/Cv8R/xj/IP8o/y//Nv89/0P/Sf9R/5b/IgDnANkB6gIKBC4FTQZZB0cIDQmjCfkJCwoBCvYJ6wngCdcJzAnBCbYJqwmgCZUJigl/CXQJaQleCVMJRwk8CTAJJQkaCQ4JAgn2COsI3wjUCMgIuwiuCIwIVggSCMgHegcwB+wGsAZ/BlsGRQZABkgGXgaABgcK+QnsCd4JzwnBCbIJowmTCYMJcglhCVAJPgksCRoJCAn1COMI0Ai9CKoIlwiFCHIIXwhOCD4ILwgiCBUICQj+B/IH5wfbB88HwgezB6QHkweAB2sHVAc7ByIHBwfsBtAGtAaYBn0GYwZJBjEGGgYEBvAF3QXLBbkFqAWXBYcFdgVkBVMFQAUtBRkFAwXrBNEEtASWBHYEVgQ1BBQE9APUA7YDmgN/A2gDUwNCAzIDJAMXAwwDAgP5AvAC6ALfAtYCzQLDArgCqwKdAo4CfgJtAlwCSwI5AigCFgIFAvQB5AHVAccBugGuAaUBnQGXAZIBjQGJAYQBfwF5AXIBaQFdAU8BPwEsARgBBAHvANkAwgCrAJQAfABkAE0ANQAdAAUA7v/X/8H/q/+V/4D/a/9X/0X/M/8j/xT/Bf/4/uv+4P7V/sz+xP69/rf+s/6w/q7+rP6q/qn+qf6p/qr+rP6u/rD+s/63/rv+wP7E/sr+z/7V/tz+4v7p/vH++f4A/wj/Dv8V/xv/Iv8y/4j/IgD0AOwBAAMkBEoFZwZwB1oIFgmeCeoJ9AnpCd4J1QnKCb8JtAmpCZ4JlAmJCX4JcwlnCVwJUQlGCToJLwkkCRgJDQkBCfUI6gjeCNMIyAi7CK8IowiVCHMIPQj6B7MHagckB+MGqwZ9Bl0GSwZGBk8GYwYwCiIKFAoFCvcJ6AnZCckJugmqCZkJiAl2CWMJUAk9CSkJFQkBCe0I2AjECLAInQiKCHcIZghWCEgIPAgwCCYIGwgRCAcI/AfxB+QH1gfHB7YHogeNB3YHXgdFByoHEAf0BtkGvQaiBocGbQZUBjwGJQYPBvoF5QXRBb0FqQWWBYIFbgVZBUUFLwUZBQIF6QTOBLAEkARwBE4ELAQKBOkDyQOqA40DcwNbA0YDNAMkAxUDBwP7AvAC5QLbAtECyAK+ArMCqAKcAo8CgQJxAmECUAI+AiwCGgIIAvYB5QHTAcMBswGkAZcBiwGCAXoBdAFvAWsBZwFiAV4BWAFRAUgBPQEvAR4BCwH3AOIAzAC1AJ4AhgBuAFUAPQAkAAsA8//b/8P/rP+W/4D/av9V/0D/LP8a/wn/+f7p/tv+zv7B/rX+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");for(let t=0;t<pr.length;t++)pr[t]=i.charCodeAt(t*2)|i.charCodeAt(t*2+1)<<8}function SA(i,t){let e=Math.max(0,Math.min(256,i+128)),n=Math.max(0,Math.min(256,t+128)),s=Math.min(255,e|0),r=Math.min(255,n|0),o=e-s,a=n-r,l=s+257*r;return((pr[l]*(1-o)+pr[l+1]*o)*(1-a)+(pr[l+257]*(1-o)+pr[l+258]*o)*a)/200}var{sin:Lo,cos:qu,PI:$u,pow:L0,min:P0,max:G0}=Math,Br=2*$u,ju=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function tf(i,t=535){let e=ju(t),n=ju(t*319+7747),s=[],r=[],o=D=>new pt(D),a=o(t%2?2840144:2774361),l=o(1718326),c=o(4354403),u=o(5587253),A=o(11257557),h=o(15267067),f=(e()-.5)*.048,g=(e()-.5)*.039,m=(e()-.5)*.023,p=D=>[f*D+m*Lo(D*5),D,g*D+m*.45*Lo(D*7)],d=(D,y,C)=>{let M=p(y);return M[0]+=Lo(D)*C,M[2]+=qu(D)*C,M};function w(D,y,C,M,b=M,F=M,L=1){s.push(...D,...y,...C),r.push(M.r*L,M.g*L,M.b*L,b.r*L,b.g*L,b.b*L,F.r*L,F.g*L,F.b*L)}let E=[3,5,8][i];for(let D=0;D<E;D++){let y=D*Br/E,C=(D+1)*Br/E,M=.65+.5*n(),b=d(y,0,.014),F=d(y,.939,.0035),L=d(C,0,.014),k=d(C,.939,.0035);w(b,L,F,u,u,l,M),w(L,k,F,u,l,l,M)}for(let D=0;D<6;D++){let y=D*Br/6,C=(D+1)*Br/6;w(d(y,.139,.098),d(C,.139,.098),p(.994),l,a,l,.78),w(p(1),d(y,.902+.041*n(),.027+n()*.013),d(C,.872+.042*n(),.009),D%2?A:c,a,a,.88)}let B=[6,6,6,6,5,5,5,5,4,4],x=e()*Br;for(let D=0;D<B.length;D++){let y=D/(B.length-1),C=.265+.675*y,M=.199*L0(1-.85*y,.76)*(.97+.07*e());x+=2.38+e()*.55;for(let b=0;b<B[D];b++){let F=x+Br*(b+.22*e())/B[D],L=M*(.72+.41*e()),k=C+(.5-e())*.058+(b%2?1:-1)*.014,K=.43+.34*e()+.28*y,O=(e()-.5)*.36,q=e()<.65+.17*y,V=.68+.49*e()+.17*y,P=.32+.125*e(),tt=(Tt,T,zt)=>{let Mt=(T+O*Tt*Tt)*L,Ft=d(F,G0(.016,k+P0(.052,(zt-K*Tt-.076*Lo(Tt*$u))*L)),Tt*L);return Ft[0]+=qu(F)*Mt,Ft[2]-=Lo(F)*Mt,Ft},ut=tt(-.02,0,.089),kt=tt(.99,0,-.04);if(!i){let Tt=n()<.5?-1:1;w(ut,tt(.49,Tt*P*.81,-.38),kt,q?A:a,l,q?A:c,V*.78);continue}let Kt=tt(.53,0,.028),Zt=tt(.69,0,-.29);i===2&&w(ut,tt(.17,0,-.35),kt,l,l,a,V);for(let Tt of[-1,1]){let T=tt(.28,Tt*P*.68,-.12),zt=tt(.62+.12*n(),Tt*P,-.22-.105*n());if(w(ut,zt,Kt,l,a,a,V),w(Kt,zt,kt,a,c,a,V),i!==2){w(Kt,zt,tt(.777,Tt*P*.65,-.31-.17*n()),a,a,c,V*.7);continue}w(ut,T,zt,l,a,a,V),w(Kt,Zt,zt,a,l,a,V),w(Kt,Zt,kt,a,l,c,V);for(let Mt=0;Mt<4;Mt++){let Ft=.11+Mt*.17+.035*n(),Qt=P*(1.12-.64*Ft),qt=V*(.62+.59*n()),St=tt(Ft,Tt*.035,0),Jt=tt(Ft+.141,Tt*Qt*.76,-.111),re=tt(Ft+.22+n()*.084,Tt*Qt,-.26-.19*n());w(St,Jt,re,l,a,c,qt),w(Jt,tt(Ft+.29,Tt*Qt*.63,-.19),re,a,a,c,qt),w(Jt,tt(Ft+.18,Tt*Qt*.62,-.09),tt(Ft+.26,Tt*Qt*1.17,-.3-.17*n()),a,a,c,qt*.95)}}if(!q)continue;let Ct=V*(.94+.21*n()),z=tt(.39,0,.137),nt=tt(.808+.133*n(),0,.015),dt=tt(.55,-P*(.655+.24*n()),-.097),U=tt(.56,P*(.65+.24*n()),-.064);if(i===1){w(z,dt,nt,h,A,h,Ct),w(z,nt,U,h,h,A,Ct),b%2&&w(dt,z,tt(.15,0,.061),A,h,A,Ct);continue}let Bt=[tt(.04,0,.106),tt(.204,-P*.58,.012),dt,tt(.746,-P*.46,-.049),nt,tt(.823,P*.34,-.069),U,tt(.291,P*.66,.004)];for(let Tt=0;Tt<Bt.length;Tt++){let T=Bt[Tt],zt=Bt[(Tt+1)%Bt.length];w(z,T,zt,h,A,A,Ct)}for(let Tt of[-1,1]){let T=.22+.34*n(),zt=tt(T+.23,Tt*P*.89,-.132),Mt=tt(T+.084,Tt*P*.5,.038);w(tt(T-.1,0,.085),Mt,zt,h,h,A,Ct),w(Mt,tt(T+.28,Tt*P*.4,-.07),zt,h,A,A,Ct)}}}let Q=new $t;return Q.setAttribute("position",new Lt(s,3)),Q.setAttribute("color",new Lt(r,3)),Q.computeVertexNormals(),Q.computeBoundingSphere(),Q}var{sin:ws,cos:nf,floor:ef,min:Po,max:IA,abs:be,hypot:sf,atan2:bA,PI:rf,exp:_x}=Math,wi=2*rf,Ci=(i=1901)=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,N0=i=>Po(1,IA(0,i)),Es=(i,t,e)=>i+(t-i)*e;function mn(i,t,e){let n=N0((e-i)/(t-i));return n*n*(3-2*n)}var Kc=Float32Array.from({length:65536},Ci(145));function ke(i,t){let e=ef(i),n=ef(t),s=i-e,r=t-n;s*=s*(3-2*s),r*=r*(3-2*r);let o=e+n*256;return Es(Es(Kc[o&65535],Kc[o+1&65535],s),Es(Kc[o+256&65535],Kc[o+257&65535],s),r)-.5}function wr(i){return 1+(.041*ws(5*i)+.033*ws(8*i+1.3)+.023*ws(13*i+.4)+.012*ws(23*i))*mn(.04,.8,be(Math.sin(i)))}function xi(i,t){return sf(i/30,t/20)/wr(bA(i/30,t/20))}function ve(i,t){let e=xi(i,t),n=SA(i,t);if(e>1.59)return n;let s=ke(i*.57,t*.57)*.105+.24*ke(i*.21,t*.21)+.052*ke(i*1.45,t*1.45);if(e<1)return IA(-4.3,(e-1)*5.9)+s*2*mn(1,.82,e);let r=.19*mn(1,1.055,e)+.26*mn(1,1.28,e)+s*mn(1,1.06,e);return Es(r,IA(n,.29),mn(1.02,1.5,e))+Po(0,n-.29)*mn(1.46,1.59,e)}function Ei(i){let t=new Bo().load("./assets/"+i+".png");return t.wrapS=t.wrapT=Ws,t.anisotropy=2,t}function Er(i,t){let e=t.isColor?t:new pt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)e.toArray(s,3*r);return i.setAttribute("color",new De(s,3)),i}function Cs(i,t,e,n=!0){let s=new se(t,e);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function k0(i){let t=[],e=[],n=[],s=[],r=[0];for(let w=0;w<132;)w+=w<34?.625:w<62?1.28:3.6,r.push(w),r.unshift(-w);let o=r.length,a=new pt(15135485),l=new pt(1399141),c=new pt(7574152),u=new pt(10798800),A=new pt(12242397),h=new pt;for(let w=0;w<o;w++)for(let E=0;E<o;E++){let B=r[E],x=r[w],Q=xi(B,x),D=ve(B,x);E*w&&E<o-1&&w<o-1&&be(Q-1)>.065&&be(B)<32&&be(x)<32&&(B+=ke(B*4+5,x*3)*.18,x+=ke(B*3,x*4)*.18,D=ve(B,x)),t.push(B,D,x),e.push(B*.24,x*.24);let y=ke(B*1.7,x*1.7)*.14+ke(B*.28,x*.28)*.15,C=mn(1.72,.68,be(B-(3.8+ws(.27*x)*.95)*mn(21,35,x)))*mn(20,22,x)*mn(45,41,x);D<0&&Q<1?h.copy(l).lerp(c,mn(-1.9,0,D)).multiplyScalar(.83+y*4):h.copy(u).lerp(a,mn(.01,.26,D)).lerp(A,C*.48).multiplyScalar(.89+y),n.push(h.r,h.g,h.b);let M=E+w*o;E&&w&&s.push(M-o-1,M-1,M,M-o-1,M,M-o)}let f=new $t;for(let[w,E,B]of[["position",t,3],["color",n,3],["uv",e,2]])f.setAttribute(w,new Lt(E,B));f.setIndex(s),f.computeVertexNormals();let g=new kn({vertexColors:!0,normalMap:Ei("snow"),normalScale:new bt(.38,.38)}),m=Ei("granite");g.onBeforeCompile=w=>{w.uniforms.cliffMap={value:m},w.vertexShader=`varying vec3 cliffPoint;varying float grade;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cliffPoint=position;grade=normal.y;`),w.fragmentShader=`uniform sampler2D cliffMap;varying vec3 cliffPoint;varying float grade;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(grade<.89 && cliffPoint.x>38.){
   vec2 uv=vec2(cliffPoint.z-.29*cliffPoint.y,cliffPoint.y)*.089;
   vec4 grain=texture2D(cliffMap,uv);
   float rock=(1.-smoothstep(.56,.855,grade+.67*(grain.a-.51)))*smoothstep(38.,46.,cliffPoint.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.132,.165)*(.32+grain.a),rock);
  }`)};let p=[],d=54;for(let w=0;w<o-1;w+=d)for(let E=0;E<o-1;E+=d){let B=new $t,x=[];for(let y=w;y<Po(w+d,o-1);y++)for(let C=E;C<Po(E+d,o-1);C++){let M=C+y*o;x.push(M,M+o,M+o+1,M,M+o+1,M+1)}for(let y in f.attributes)B.setAttribute(y,f.attributes[y]);B.setIndex(x);let Q=new gn,D=new _;for(let y of x)Q.expandByPoint(D.fromBufferAttribute(f.attributes.position,y));B.boundingSphere=Q.getBoundingSphere(new Pe),p.push(Cs(i,B,g,!1))}return p}var Xc=[];function H0(i){let t=[],e=[],n=Ci(901);for(let r=0;r<250;r++){let o=n()*wi,a=.94+.26*n(),l=.13+2.1*n()**3;r<62&&(o=(r%2?1:-1)*(.36+n()*.38),l*=.58);let c=30*ws(o)*wr(o)*a,u=20*nf(o)*wr(o)*a;if(be(c)<3.6&&u>0||c<-18&&c>-26&&u<-12&&u>-21)continue;let A=ve(c,u)-.12,h=l*(.31+.64*n()),f=l*(.5+.75*n()),g=new uo(1,0),m=g.attributes.position,p=n()*7;for(let w=0;w<m.count;w++){let E=m.getX(w),B=m.getY(w),x=m.getZ(w);m.setXYZ(w,E+.19*B,Po(.71+.15*E,B)+.16*ke(E*5+p,x*7),x+.18*E)}g=Xu(g,rf*.142),g.scale(l,h,f),g.rotateY(p),g.translate(c,A,u);let d=new pt([5592162,4475223,3751494,6972772,4739422][r%5]).multiplyScalar(.62+n()*.6);if(t.push(Er(g,d)),l>.7&&A>-.34&&Xc.push([c,u,l*.72]),l>.46&&n()<.82&&A+h*.68>0){let w=new Mn(1,9,5),E=w.attributes.position;for(let B=0;B<E.count;B++){let x=E.getX(B),Q=E.getY(B),D=E.getZ(B);E.setXYZ(B,.14+.86*x,.58+Q*.29+.12*x+ke(x*3+p,D*3)*.11,D*.83)}w.computeVertexNormals(),w.scale(l,h,f),w.rotateY(p),w.translate(c,A,u),e.push(w)}}let s=Ei("granite");Cs(i,ni(t),new en({vertexColors:!0,roughness:.87,normalMap:s,normalScale:new bt(1.8,1.8)})),Cs(i,ni(e),new kn({color:15003640}))}function O0(i){let t=Ci(307),e=[],n=[],s=new kn({vertexColors:!0,side:Se}),r=(f,g,m,p=!1)=>{if(xi(f,g)<1.1||f>-26&&f<-18&&g<-12&&g>-21||be(f)<7&&g>16&&g<61)return;let d=ve(f,g),w=new Ae().makeRotationY(t()*wi);w.scale(new _(m,m,m)).setPosition(f,d-.18,g);let E=t()<.56?0:1;!p&&Math.abs(f)<7&&g>=61&&g<74||(e.push({x:f,z:g,y:d,h:m,a:w,k:E,level:-1}),Xc.push([f,g,.021*m]))};for(let[f,g,m]of Zu)r(f,g,m*9.7,!0);for(let f=0;f<720;f++){let g=t()*wi,m=1.19+t()**1.37*4.35,p=30*ws(g)*m,d=20*nf(g)*m;be(p)>121||be(d)>120||d<0&&be(p)<13&&m<2.1||be(p)>40&&be(p)<75&&p>0&&SA(p,d)>10||e.some(w=>(w.x-p)**2+(w.z-d)**2<6.8)||r(p,d,(4.5+9*t())*Es(.53,1,mn(1.22,2,m)))}for(let f=0;f<134;f++){let g=-104+153*t(),m=43-.27*g+t()*13,p=ve(m,g);p>7&&(ve(m+1,g)-ve(m-1,g)>1.2||p<13)&&r(m,g,4.5+6*t())}for(let f=0;f<6;f++){let g=new Gn(tf(f>>1,535+f%2),s,e.length);g.frustumCulled=!1,g.castShadow=f>=2,g.receiveShadow=!0,i.add(g),n.push(g)}let o=1e6,a=1e6,l=0,c=0,u=-1,A=-1;function h(f,g,m,p,d){if(d<48)return!1;let w=(p.x-f)/d,E=(p.z-m)/d;for(let B=10;B<d-8;B+=4){let x=g+(p.y+p.h*1.1-g)*B/d+1.4,Q=f+w*B,D=m+E*B;if(ve(Q,D)<x)continue;let y=1.25+.23*p.h*B/d;if(ve(Q+E*y,D-w*y)>x&&ve(Q-E*y,D+w*y)>x)return!0}return!1}return function(g,m=!1,p=!1){let{x:d,z:w,y:E}=g.position,B=new _(0,0,-1).applyQuaternion(g.quaternion),x=bA(B.x,B.z);if(!p&&be(d-o)+be(w-a)+be(E-l)<.42&&be(x-c)<.085&&u===m&&A===p)return;let Q=p||be(d-o)+be(w-a)+be(E-l)>=.42||A!==p;o=d,a=w,l=E,c=x,u=m,A=p;for(let y of n)y.count=0;let D=0;for(let y of e){let C=y.x-d,M=y.z-w,b=sf(C,M);if(!p&&b>13&&Math.abs(B.y)<.78&&Math.cos(bA(C,M)-x)<(m?-.04:.12))continue;if((Q||y.fromX===void 0||be(y.fromX-d)+be(y.fromZ-w)>.7)&&(y.hidden=h(d,E,w,y,b),y.fromX=d,y.fromZ=w),y.hidden){D++;continue}let F=b/y.h*(m?1.54:1.12),L=F<(y.level===2?3.45:3.03)?2:F<(y.level>=1?8.1:7.22)?1:0;y.level=L;let k=n[L*2+y.k];k.setMatrixAt(k.count++,y.a)}for(let y of n)y.instanceMatrix.needsUpdate=!0,y.visible=!!y.count;i.userData.forest={culled:D,trees:e.length,lod:n.map(y=>y.count)}}}function of(i){return k0(i),H0(i),O0(i)}var{sin:Tn,cos:Cr,abs:TA,max:Y0,min:Gx,exp:Nx,pow:V0,PI:z0,floor:af}=Math,J0=new _(-.48,.292,-1).normalize();function W0(i,t){let e=(s,r,o)=>o*Math.exp(-Math.pow(Math.abs((i-s)/r),1.23)),n=.154+.06*Tn(7*i+t)+.035*Cr(20*i-1.2*t)+.04*Tn(i*5+t);return t?t===1?n*.72+e(.2,.26,.29)+e(.52,.13,.145)+e(-.95,.17,.24)+e(-.14,.12,.105)+.15*TA(Tn(i))*TA(Tn(i*4)):.1+n*.78+e(.09,.105,.21)+e(-.22,.16,.14)+e(-.86,.26,.23)+e(.68,.17,.245)+.125*Tn(4*i+.8)**2:.088+.02*Cr(17*i)+.035*Tn(i*9)+e(.85,.38,.22)+e(-1,.41,.125)}function K0(i,t,e){let n=[448,896,640][t],s=[12,27,17][t],r=[164,330,580][t],o=[],a=[];for(let u=0;u<=s;u++)for(let A=0;A<=n;A++){let h=u/s,f=(A/n-.5)*wi,g=Tn(f),m=-Cr(f),p=g*14+t*18,d=m*14+h*2,w=TA(ke(p*2,d*2)+.51*ke(p*6,d*6))+.36*ke(p*13,d*13),E=W0(f,t)+.085*ke(18*g+2*t,m*18)+.048*ke(g*47+t,m*47)+.028*ke(g*118,m*118),B=r*(.73+.29*h+ke(p*.53,d*.53)*.17+.069*w),x=r*(Es(-.079,E,V0(h,1.18))+.084*Tn(h*z0)*w+.012*ke(p*16,d*15));o.push(B*g,x,B*m);let Q=A+u*(n+1);u&&A&&a.push(Q-n-2,Q-n-1,Q,Q-n-2,Q,Q-1)}let l=new $t;l.setAttribute("position",new Lt(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new ye({uniforms:{dark:e,layer:{value:t},dep:{value:r},tex:{value:Ei("granite")}},vertexShader:`
 varying vec3 p;varying vec3 nor;
 void main(){p=position;nor=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 uniform float layer,dep,dark;uniform sampler2D tex;
 varying vec3 p; varying vec3 nor;
 void main(){
 vec3 n=normalize(nor);
 vec2 uv=vec2(atan(p.x,-p.z)*dep,p.y)*.029;
 vec4 r=texture2D(tex,uv);
 vec4 s=texture2D(tex,uv*3.17);
 float h=p.y/dep;
 float grain=(r.a-.5)*.86+(s.a-.5)*.53;
 n=normalize(n+(r.xyz*2.-1.)*.43+vec3(0.,0.,-.43));
 float d=dot(n,normalize(vec3(-.95,.41,-.24)));
 float bright=smoothstep(-.1,.23,d+.11*grain);
 float powder=smoothstep(.46,.61,n.y+.38*grain+.88*h-.09);
 vec3 stone=mix(vec3(.055,.091,.15),vec3(.56,.324,.222),bright);
 vec3 snow=mix(vec3(.34,.475,.66),vec3(1.25,.80,.54),bright);
 vec3 base=mix(stone,snow,powder)*(.86+.21*grain+.14*d);
 float valley=1.-smoothstep(-.05,.25,h);
 float mist=clamp(.06+.13*layer+valley*.46,0.,.84);
 vec3 toP=normalize(p-cameraPosition);
 float halo=pow(max(0.,dot(toP,normalize(vec3(-.48,.292,-1.)))),11.);
 base=mix(base,vec3(.47,.618,.8),mist)+halo*vec3(.33,.13,.033);
 if(dark>.5){
  vec3 moonlight=mix(vec3(.011,.022,.053),vec3(.065,.152,.233),powder*(.48+.66*bright));
  base=mix(moonlight,vec3(.042,.079,.145),mist)+vec3(.005,.016,.022)*halo;
 }
 gl_FragColor=vec4(base,1.);
 #include <colorspace_fragment>
 }`});for(let u=0;u<12;u++){let A=new $t,h=[],f=new gn,g=new _;for(let p=0;p<s;p++)for(let d=af(n*u/12);d<af(n*(u+1)/12);d++){let w=d+(n+1)*p;h.push(w,w+1,w+n+2,w,w+n+2,w+n+1),f.expandByPoint(g.fromBufferAttribute(l.attributes.position,w)),f.expandByPoint(g.fromBufferAttribute(l.attributes.position,w+n+2))}A.setAttribute("position",l.attributes.position),A.setAttribute("normal",l.attributes.normal),A.setIndex(h),A.boundingSphere=f.expandByScalar(3).getBoundingSphere(new Pe);let m=new se(A,c);m.renderOrder=1+t,i.add(m)}}function cf(i){let t={value:0},e={value:0};i.background=new pt(16768958),i.fog=new no(12768742,.0069);let n=new se(new Mn(990,36,24),new ye({side:Ke,depthWrite:!1,uniforms:{dark:t,clock:e,sun:{value:J0},noiseMap:{value:Ei("granite")}},vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 sun;uniform sampler2D noiseMap;uniform float dark,clock;
 float n(vec2 p){return texture2D(noiseMap,p).a-.5;}
 float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 vec3 polar(vec3 r){
  vec3 col=mix(vec3(.039,.076,.14),vec3(.001,.005,.023),smoothstep(.11,.74,r.y));
  float angle=atan(r.x,-r.z),t=clock*.063;
  vec2 st=r.xz/(r.y+.65)*133.,id=floor(st);
  float point=length(fract(st)-.2-.6*vec2(hash(id+3.),hash(id+8.)));
  float seed=hash(id);
  col+=smoothstep(.941,.997,seed)*(1.-smoothstep(.031,.15,point))*(.65+.35*cos(clock*1.45+256.*seed))*smoothstep(.18,.35,r.y)*vec3(1.,.98,.87);
  for(int i=0;i<2;i++){
   float k=float(i),a=angle+k*3.+t*.09;
   float bend=.426+.096*k+.07*sin(a*3.+t)+.055*cos(a*6.-t)+.024*sin(13.*a-t*1.6)+.014*sin(a*22.+t);
   float diff=r.y-bend,beam=.65+.42*sin(11.*a+t)+.18*sin(47.*a-.86*t)+.15*cos(144.*a+t)+.06*sin(284.*a);
   float veil=smoothstep(-.02,.035,diff)*exp(-max(diff,0.)*11.5)*(.71+.26*cos(5.*a-t))+.13*exp(-abs(diff)*10.);
   col+=mix(vec3(.049,.85,.52),vec3(.33,.117,.72),smoothstep(.01,.2,diff))*(.92-.3*k)*max(.17,beam)*veil;
  }
  vec3 moon=normalize(vec3(-.55,.55,-1.));
  float d=length(r-moon);
  col+=vec3(.73,.886,1.)*(.13*exp(-d*11.)+.24*exp(-d*33.)+1.-smoothstep(.022,.023,d));
  return col;
 }
 void main(){
 vec3 r=normalize(ray);float h=max(.0,r.y),c=max(0.,dot(r,sun));
 vec3 sky=mix(vec3(.98,.74,.61),vec3(.18,.47,.75),smoothstep(.03,.59,h));
 sky=mix(sky,vec3(.027,.14,.35),smoothstep(.39,1.1,h));
 vec2 q=r.xz/(h+.017)*vec2(.024,.049);
 float f=n(q)+.48*n(q*2.25)+.21*n(q*5.7);
 float cloud=smoothstep(.045,.31,f)*smoothstep(.12,.42,h);
 sky=mix(sky,mix(vec3(.72,.767,.84),vec3(1.,.78,.65),c),cloud*.72);
 sky+=pow(c,9.)*vec3(.26,.112,.015)+pow(c,75.)*vec3(.7,.32,.09)+pow(c,410.)*vec3(.7,.44,.20);
 sky+=smoothstep(.99978,.99983,c)*vec3(2.);
 gl_FragColor=vec4(dark>.5?polar(r):sky,1.);
 #include <colorspace_fragment>
 }`}));n.renderOrder=8,n.frustumCulled=!1,i.add(n);let s=new Eo(16775411,9023444,1.87);i.add(s);let r=new xo(16765854,2.23);r.position.set(-74,45,-61),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:57,bottom:-57,near:2,far:209}),r.shadow.normalBias=.046,r.shadow.bias=-24e-5,r.shadow.radius=1.45,r.shadow.camera.updateProjectionMatrix(),i.add(r,r.target);for(let u=0;u<3;u++)K0(i,u,t);let o=Ci(829),a=[],l=[];for(let u=0;u<4600;u++){let A=o()*wi,h=97+o()*129,f=Tn(A)*h,g=-Cr(A)*h,m=ve(f,g)*.6+Y0(0,(h-120)*(.05+.098*Tn(A*7+1.2)))+ke(f*.04,g*.04)*6-.4;if(h<125&&ve(f,g)<1||f>40&&ve(f,g)>11&&h<137)continue;let p=4+o()*14,d=.145*p,w=new pt(u%3?2377813:5467509).multiplyScalar(.62+o()*.7);a.push(f-Cr(A)*d,m-6,g-Tn(A)*d,f+Cr(A)*d,m-6,g+Tn(A)*d,f,m+p,g);for(let E=0;E<3;E++)l.push(w.r,w.g,w.b)}let c=new $t;return c.setAttribute("position",new Lt(a,3)),c.setAttribute("color",new Lt(l,3)),i.add(new se(c,new Pn({side:Se,vertexColors:!0}))),{clock:e,dark:t,change(u){t.value=u?1:0,i.fog.color.set(u?2639974:12768742),s.color.set(u?11323903:16775411),s.intensity=u?.86:1.87,s.groundColor.set(u?4548236:9023444),r.color.set(u?7976956:16765854),r.intensity=u?1.14:2.23}}}function lf(i){let t=Ci(129),e=[],n=[];for(let a=0;a<430;a++)e.push((t()-.5)*62,t()*19,(t()-.5)*62),n.push(.55+t()*.95);let s=new $t;s.setAttribute("position",new Lt(e,3)),s.setAttribute("size",new Lt(n,1));let r=new ye({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
 attribute float size;uniform float time; varying float a;
 void main(){vec3 p=position;
 p.x=mod(p.x+time*.51+sin(time*.55+p.z)*.6-cameraPosition.x+31.,62.)-31.+cameraPosition.x;
 p.y=mod(p.y-time*size*.74,19.)+.12;
 p.z=mod(p.z+time*.14-cameraPosition.z+31.,62.)-31.+cameraPosition.z;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(size*22./max(1.,-mv.z),1.,5.);a=smoothstep(.45,3.,-mv.z)*(.64-.008*abs(mv.z));}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.98,.92,a*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));}"}),o=new ao(s,r);return o.frustumCulled=!1,o.renderOrder=5,i.add(o),(a,l)=>{r.uniforms.time.value=a,s.setDrawRange(0,l?180:430)}}var X0=`
  vec3 p=vCabinPoint;
  float key=vCabinInfo.x;
  if(key>0.5 && key<1.5) {
    vec2 pane=vCabinInfo.yz;
    vec2 edge=min(pane,1.-pane);
    vec2 px=max(fwidth(pane)*.56,vec2(.0005));
    vec2 rim=smoothstep(vec2(.036)-px,vec2(.036)+px,edge);
    vec2 mid=smoothstep(vec2(.021,.018)-px,vec2(.021,.018)+px,abs(pane-vec2(.5,.59)));
    float sash=rim.x*rim.y*mid.x*mid.y;
    float drape=1.-smoothstep(.0,.038,edge.x-.113*(1.-cos(4.*pane.y))*.5);
    float fringe=.09*sin(pane.x*113.)+.03*cos(pane.x*72.);
    float glow=1.-smoothstep(.0,.72,length((pane-vec2(.48,.39))*vec2(1.,.84)));
    vec3 light=mix(vec3(.96,.295,.054),vec3(2.35,1.09,.24),glow);
    light*=.88+.11*cos(2.05*floor((p.x+p.z+8.)/3.));
    light*=mix(1.,.32+fringe,drape);
    totalEmissiveRadiance+=light*sash;
    diffuseColor.rgb=mix(vec3(.088,.035,.018),vec3(.08,.048,.022),sash);
  } else if(key>1.5 && key<2.5){
    totalEmissiveRadiance+=diffuseColor.rgb*1.72;
  } else if(key>2.5 && key<3.5){
    totalEmissiveRadiance+=diffuseColor.rgb*.37;
  } else if(key>3.5 && key<4.5){
    float fireplace=length(p-vec3(0.,1.,-3.65));
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.49,.15)*(.22+2./(1.+fireplace*fireplace));
  } else if(key>4.5 && key<5.5){
    float h=p.y*4.15;
    float px=min(.32,max(.003,fwidth(h)*.53));
    float joint=1.-smoothstep(.04-px,.04+px,abs(fract(h)-.5));
    float wood=.96+.068*sin(floor(h+.5)*7.63);
    float grain=.028*cos(13.*h+sin(2.7*(p.x+p.z)));
    diffuseColor.rgb*=(wood+grain)*(1.-joint*.42);
  }
  if(key>4.5){
    vec2 facade=vec2(abs(p.x),abs(p.z));
    float fillet=1.-smoothstep(1.78,3.3,p.y);
    float s=facade.x>facade.y-.5?p.z*.9:p.x;
    float d=length(vec2((fract(s/3.+.5)-.5)*3.,p.y-1.61));
    float spill=(1.-smoothstep(.64,1.52,d))*fillet;
    if(p.z>4.5 && abs(p.x)<1.6)spill=0.;
    totalEmissiveRadiance+=vec3(.27,.083,.011)*spill;
    if(key<5.5 || key>6.5) diffuseColor.rgb*=mix(.72,1.,smoothstep(.05,.42,p.y));
  }
`;function Z0(){let i=new kn({vertexColors:!0,side:Se});i.name="Turna \xB7 ceviz, kar ve \u0131\u015F\u0131kl\u0131 pencereler";let t=`varying vec3 vCabinPoint; varying vec3 vCabinInfo;
`;return i.onBeforeCompile=e=>{e.vertexShader=t+`attribute vec3 cabin;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCabinPoint=position;vCabinInfo=cabin;`),e.fragmentShader=t+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+X0)},i.customProgramCacheKey=()=>"turna-winter-1",i}function q0(i,t,e,n,s){let a=(l,c,u,A,h,f,g)=>{let m=i.length/3,p=127/Math.hypot(A,h,f);return i.push(l,c,u),t.push(Math.round(A*p),Math.round(h*p),Math.round(f*p)),e.push(Math.round(g*.92),Math.round(g*.975),g),n.push(6,0,0),m};for(let l of[-1,1])for(let c of[-1,1]){let u;for(let A=0;A<=24;A++){let h=A/24,f=5.87*h,g=5.76-.54*f,m=.026*Math.sin(25*h+c)+.019*Math.cos(41*h+l),p=[a(l*f,g+.565,c*6.76,.54*l,1,0,255),a(l*f,g+.541+m,c*6.94,.54*l,.92,c*.75,253),a(l*f,g+.41+m,c*(7+m),.54*l,.3,c,242),a(l*f,g+.245+m*2,c*6.87,.54*l,-1,c,225)];if(u)for(let x=0;x<3;x++){let Q=u[x],D=p[x],y=p[x+1],C=u[x+1];l*c===1?s.push(Q,C,D,C,y,D):s.push(Q,D,C,D,y,C)}if(u=p,A<2||A===24||Math.sin(12.3*A+c*l)<.03)continue;let d=.028+.025*Math.sin(A*1.7)**2,w=.2+.26*Math.sin(A*7.4)**2,E=i.length/3;for(let x=0;x<5;x++){let Q=x*Math.PI*.4,D=Math.cos(Q),y=Math.sin(Q);a(l*f+d*D,g+.34+m,c*6.93+d*y,D,-.12,y,247)}let B=a(l*f,g+.34+m-w,c*6.93,0,-1,0,190);for(let x=0;x<5;x++)s.push(E+x,E+(x+1)%5,B)}}}function Af(i,t,e,n,s){let r=new DataView(i,t,e*16),o=[],a=[],l=[],c=[],u=new pt;for(let g=0;g<e;g++){let m=g*16,p=r.getUint8(m+12);for(let B=0;B<3;B++)o.push(r.getInt16(m+2*B,!0)*5e-4),a.push(r.getInt8(m+6+B));let d=r.getUint8(m+9),w=r.getUint8(m+10),E=r.getUint8(m+11);c.push(p,p===1?d/255:0,p===1?w/255:0),u.setRGB(d/255,w/255,E/255,Je),l.push(Math.round(u.r*255),Math.round(u.g*255),Math.round(u.b*255))}let A=Array.from(new Uint16Array(i,t+e*16,n));s&&q0(o,a,l,c,A);let h=new $t;if(h.setIndex(A),h.setAttribute("position",new Lt(o,3)),h.setAttribute("normal",new qr(a,3,!0)),h.setAttribute("color",new As(l,3,!0)),h.setAttribute("cabin",new Lt(c,3)),h.computeBoundingSphere(),!s)return h;let f=new $t;for(let[g,m]of Object.entries(h.attributes))f.setAttribute(g,m);return f.setIndex(h.index),f.boundingSphere=h.boundingSphere.clone(),f.setDrawRange(0,s),[h,f]}async function hf(i){let t=await fetch("./assets/turna-lodge.bin");if(!t.ok)throw Error("Turna Kona\u011F\u0131 y\xFCklenemedi ("+t.status+")");let e=await t.arrayBuffer(),[n,s,r,o,a,l]=new Uint32Array(e,0,6),c=24+s*16+r*2;if(n!==827081812||c+a*16+l*2!==e.byteLength)throw Error("Ge\xE7ersiz Turna modeli");let[u,A]=Af(e,24,s,r,o),h=Af(e,c,a,l,0),f=new Le,g=new ro,m=Z0();f.name=mr.name,f.position.set(mr.x,mr.y,mr.z);for(let[p,d]of[[u,0],[A,54],[h,96]]){let w=new se(p,m);w.name=mr.name+" \xB7 "+d,w.receiveShadow=!0,w.castShadow=!0,w.matrixAutoUpdate=!1,w.visible=!d,g.addLevel(w,d,.09)}return f.add(g),i.add(f),f}function ff(i){let t=new Le,e=new Le;return t.name="Tek ki\u015Filik iskele",e.name="Alt\u0131 ki\u015Filik T iskele",e.visible=!1,i.add(t,e),uf(t,!1),j0(i),n=>{n&&!e.children.length&&uf(e,!0),t.visible=!n,e.visible=!!n}}function uf(i,t){let e=[],n=[],s=Ci(550),r=(A,h,f,g,m,p,d,w=0)=>{let E=new qn(g,m,p);E.rotateY(w),E.translate(A,h,f),e.push(Er(E,d))},o=(A,h,f,g,m,p,d,w=16)=>{let E=new gi(g,m,p,w);E.translate(A,h,f),n.push(Er(E,d))};if(t){for(let A=0;A<39;A++){let h=13.27+A*.244,f=.543+(s()-.5)*.004,g=A<16;for(let m=0;m<(g?6:1);m++){let p=g?-7.5+3*m:0,d=g?2.992:3.5;r(p,f,h,d,.112,.233,new pt(11433552).multiplyScalar(.68+s()*.42));for(let w of[-1,1])if(o(p+w*(d*.5-.13),f+.056,h,.014,.014,.005,4206375,5),!g||Math.abs(p+w*1.5)>8.9){let E=.042+s()*.115;r(p+w*(d-E)/2,f+.061,h,E,.018+s()*.021,.205,16186623)}}}for(let A of[-1,1]){r(A*1.39,.395,19.87,.18,.19,5.62,5848369);for(let h=0;h<3;h++)r(A*(1.5+h*3),.414,15.1,.18,.15,3.89,6307372)}for(let A of[13.32,16.82]){r(0,.372,A,17.97,.205,.22,6635309);for(let h=-2;h<=2;h++){let f=3*h,g=ve(f,A)-.28;o(f,(.5+g)/2,A,.115,.146,.5-g,5257001,10)}}for(let A=-2;A<=2;A++){r(3*A,.6,14.56,.033,.009,2.77,13148521);for(let h of[-1,1])r(3*A+.065*h,.6,15.92,.127,.009,.032,13148521)}for(let A of[-1,1]){let h=[[8.82,13.36],[8.82,15.1],[8.82,16.86],[6.04,16.86],[3.62,16.86],[1.64,16.86],[1.64,19.39],[1.64,21.82]];for(let f=0;f<h.length;f++){let g=A*h[f][0],m=h[f][1],p=ve(g,m)-.38;o(g,(1.115+p)/2,m,.109,.139,1.115-p,6767405,10);for(let d=0;d<3;d++)o(g,.793+.036*d,m,.12,.12,.035,12885093,9);if(o(g,1.125,m,.119,.135,.063,16186108,10),!f||f===7){o(g,1.213,m,.091,.119,.12,2636102,8),o(g,1.354,m,.078,.086,.209,16756795,8),o(g,1.497,m,.032,.14,.107,2636102,8);for(let d of[-1,1])for(let w of[-1,1])o(g+.061*d,1.344,m+.061*w,.009,.009,.22,3485477,5)}if(f){let d=A*h[f-1][0],w=h[f-1][1],E=new Yi(new _(g,.85,m),new _((g+d)/2,.53,(m+w)/2),new _(d,.85,w));n.push(Er(new Vi(E,8,.022,5),13148787))}}}}else{for(let A=0;A<39;A++){let h=13.27+A*.244,f=.54+.006*(s()-.5);r(.02*(s()-.5),f,h,3.5+s()*.042,.112,.233,new pt(11302482).multiplyScalar(.59+s()*.5),.001*(s()-.5));for(let g of[-1,1]){o(g*1.408,f+.057,h,.018,.02,.004,3419432,6);let m=.08+s()*.37;r(g*(1.75-m/2),f+.056,h,m,.028+s()*.034,.208,16119541)}}for(let A of[-1,1]){r(1.39*A,.398,17.91,.19,.192,9.54,5387048);for(let h=0;h<4;h++){let f=A*1.64,g=13.36+h*2.82;o(f,-.66,g,.121,.142,3.5,6374449);for(let m=0;m<4;m++)o(f,.78+.033*m,g,.135,.135,.03,12491365);if(o(f,1.108,g,.127,.14,.062,16382719),!h||h===3){o(f,1.186,g,.097,.115,.12,2897728),o(f,1.348,g,.078,.086,.215,16756795,8),o(f,1.501,g,.025,.14,.11,3160133,8);for(let m of[-1,1])for(let p of[-1,1])o(f+.061*m,1.344,g+.061*p,.009,.009,.22,3485477,5)}}for(let h=0;h<3;h++){let f=A*1.64,g=13.36+h*2.82,m=new Yi(new _(f,.84,g),new _(f,.45,g+1.41),new _(f,.84,g+2.82));n.push(Er(new Vi(m,12,.024,6),12097644))}}}let a=new en({vertexColors:!0,normalMap:Ei("timber"),normalScale:new bt(.7,.7),roughness:.78});a.customProgramCacheKey=()=>t?"pier-six":"pier-solo",a.normalMap.repeat.set(1.4,.36),a.onBeforeCompile=A=>{A.vertexShader=`varying vec2 deck;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
deck=position.xz;`),A.fragmentShader=`varying vec2 deck;
`+A.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  diffuseColor.rgb*=.67+.63*texture2D(normalMap,vNormalMapUv).a;
  vec2 dv=vec2(abs(deck.x)-${t?"(deck.y<17.59?8.82:1.64)":"1.64"},abs(deck.y-17.59)-4.23);
  totalEmissiveRadiance+=vec3(.36,.113,.023)*exp(-1.9*dot(dv,dv));`)},Cs(i,ni(e),a);let l=new en({vertexColors:!0,roughness:.76});l.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vColor.r>.94&&vColor.g<.52)totalEmissiveRadiance+=vec3(1.36,.59,.12);`)},Cs(i,ni(n),l);let c=new ye({depthWrite:!1,transparent:!0,blending:Do,vertexShader:`
 varying vec2 coord;void main(){coord=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;p.z+=.135;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 coord;void main(){float d=dot(coord,coord);gl_FragColor=vec4(1.,.64,.22,.47*exp(-6.4*d));}"}),u=new Nn(.86,.86);for(let A of[-1,1])for(let h of[13.36,21.82]){let f=new se(u,c);f.position.set((t&&h<14?8.82:1.64)*A,1.34,h),f.renderOrder=4,i.add(f)}}function j0(i){let t=Ci(550);for(let r=0;r<351;r++)t();let e=[],n=[];for(let r=0;r<44;r++){let o=wi*t();if(!(Math.abs(Math.sin(o))<.115))for(let a=0;a<16;a++){let l=o+.08*t(),c=wr(l)*(.962+.09*t()),u=30*Math.sin(l)*c,A=20*Math.cos(l)*c,h=ve(u,A)-.14,f=h+.45+t()*.68,g=t()*.29-.13;e.push(u-.016,h,A,u+.016,h,A,u+g,f,A+.12),n.push(.22,.085,.023,.25,.15,.06,.68,.41,.19),t()<.38&&(e.push(u+g-.028,f-.17,A+.1,u+g+.028,f-.16,A+.1,u+g,f+.06,A+.14),n.push(.155,.074,.039,.28,.102,.037,.72,.42,.19))}}let s=new $t;s.setAttribute("position",new Lt(e,3)),s.setAttribute("color",new Lt(n,3)),Cs(i,s,new Pn({vertexColors:!0,side:Se}),!1)}function _A(i,t,e,n){let s=n||new er(e?384:768,{generateMipmaps:!0,minFilter:$n}),r=new tr(.075,1400,s);return r.position.set(0,.095,12.9),r.update(i,t),s}function df(i,t,e){let n=[0,0,0],s=[],r=[0],o=192;for(let f=1;f<=37;f++)for(let g=0;g<o;g++){let m=wi*g/o,p=f/36,d=wr(m)*p;n.push(Math.sin(m)*30*d,0,Math.cos(m)*20*d),r.push(p);let w=(f-1)*o+1+g,E=(f-1)*o+1+(g+1)%o;f===1?s.push(0,w,E):s.push(w-o,w,E,E,E-o,w-o)}let a=new $t;a.setAttribute("position",new Lt(n,3)),a.setAttribute("rad",new Lt(r,1)),a.setIndex(s);let l=Array.from({length:5},()=>new Me(0,0,-999,0)),c=0,u={dark:e,waterMap:{value:Ei("water")},refl:{value:t.texture},time:{value:0},hits:{value:l}},A=new ye({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`
 attribute float rad;varying float r; varying vec3 p;uniform float time;
 void main(){r=rad;p=position;
 p.y=.008*sin(p.x*2.2+p.z*1.6+time*1.26)+.005*sin(p.x*1.2-p.z*3.1+time);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 uniform float dark;uniform samplerCube refl;uniform sampler2D waterMap;uniform float time;uniform vec4 hits[5];
 varying float r;varying vec3 p;
 void main(){
 vec3 eye=cameraPosition-p;float dist=length(eye);eye/=dist;
 vec4 a=texture2D(waterMap,p.xz*.075+vec2(time*.009,-time*.003));
 vec4 b=texture2D(waterMap,p.zx*.142+vec2(-time*.006,time*.011));
 vec4 c=texture2D(waterMap,p.xz*.31+vec2(time*.021,time*.009));
 vec2 slope=((a.xy-.5)+(b.yx-.5)*.62+(c.xy-.5)*.33)*.63;
 float wake=0.;
 for(int i=0;i<5;i++){
  float age=time-hits[i].z;
  if(age>=0.&&age<3.){
   vec2 diff=p.xz-hits[i].xy;float l=length(diff);float w=l-age*1.04;
   float s=sin(27.*w)*exp(-abs(w)*6.)*hits[i].w*(1.-age*.333);
   slope+=s*diff/(l+.005)*.28;wake+=max(0.,s);
  }
 }
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec3 dir=reflect(-eye,n);
 float grazing=pow(1.-clamp(dot(eye,n),0.,1.),4.3);
 vec3 ray=dir+vec3(p.x,0.,p.z-12.9)/mix(49.,260.,smoothstep(.065,.35,dir.y));
 vec3 sky=textureCube(refl,normalize(ray)).rgb;
 vec3 brine=mix(vec3(.012,.116,.159),vec3(.065,.36,.37),smoothstep(.62,1.,r));
 float shine=pow(max(0.,dot(dir,normalize(vec3(-.48,.292,-1.)))),340.);
 if(dark>.5){
  brine*=vec3(.11,.22,.32);
  shine*=.08;
  sky=sky*1.31+vec3(.002,.02,.017)*a.a;
 }
 float strand=smoothstep(.961,1.,r+.035*(c.a-.49));
 vec3 base=mix(brine,sky,.27+.61*grazing)+shine*vec3(1.4,.84,.39)+wake*.23;
 base=mix(base,vec3(.67,.86,.92)*(1.-dark*.78),strand*(.44+.49*a.a));
 gl_FragColor=vec4(base,clamp(.405+.58*grazing+.12*strand+shine,.43,.99));
 #include <colorspace_fragment>
 }`}),h=new se(a,A);return h.renderOrder=1,i.add(h),{tick(f){u.time.value=f},splash(f,g,m=.68){Number.isFinite(f+g)&&l[c++%5].set(f,g,u.time.value,m)}}}var{PI:mf,sin:xr,cos:Mr,min:xs,max:Qr,abs:gf,sqrt:$0}=Math,qc=mf*2,jc=new pt,Bf=i=>Qr(0,xs(1,i)),tw=(i,t,e)=>i+(t-i)*e,$c=(i,t,e)=>i.map((n,s)=>tw(n,t[s],e)),Ms=class{constructor(){this.p=[],this.c=[],this.i=[],this.tags=[],this.tag=0}vertex(t,e,n,s,r=1,o=0){let a=typeof s=="number"?jc.setHex(s):s;return this.p.push(t,e,n),this.c.push(a.r*r,a.g*r,a.b*r),this.tags.push(this.tag,o),this.p.length/3-1}patch(t,e,n,s=!0){let r=this.p.length/3,o=e+(s?0:1);for(let a=0;a<=t;a++)for(let l=0;l<o;l++)if(n(a/t,l/e,a,l),a&&l<e){let c=r+(a-1)*o+l,u=c+o,A=(l+1)%o-l;this.i.push(c,u,u+A,c,u+A,c+A)}}oval(t,e,n,s,r,o,a,l=10,c=6,u=0){this.patch(c,l,(A,h)=>{let f=(A-.5)*(mf-.002),g=qc*h,m=Mr(f),p=s*xr(f),d=r*m*xr(g);this.vertex(t+p*Mr(u)-d*xr(u),e+d*Mr(u)+p*xr(u),n+o*m*Mr(g),a)})}tube(t,e,n=6){let s=new _,r=new _,o=new _;this.patch(t.length-1,n,(a,l,c,u)=>{if(u===0){let w=t[Qr(0,c-1)],E=t[xs(t.length-1,c+1)];s.set(E[0]-w[0],E[1]-w[1],E[2]-w[2]).normalize(),c||o.set(0,gf(s.z)>.92?1:0,gf(s.z)>.92?0:1),r.crossVectors(o,s).normalize(),o.crossVectors(s,r)}let[A,h,f,g,m=g]=t[c],p=xr(l*qc)*g,d=Mr(l*qc)*m;this.vertex(A+p*r.x+d*o.x,h+p*r.y+d*o.y,f+p*r.z+d*o.z,typeof e=="function"?e(a,l,c):e)})}build(t=1){let e=new $t;return e.setAttribute("position",new Lt(this.p,3)),e.setAttribute("color",new Lt(this.c,3)),e.setAttribute("anatomy",new Lt(this.tags,2)),e.setIndex(this.i),e.scale(t,t,t),e.computeVertexNormals(),e.computeBoundingSphere(),e}},Bn=[[-201,4,1,1],[-194,4,14,6],[-180,4,17,7],[-156,4,19,10],[-131,4,24,13],[-100,3,32,17],[-63,2,40,22],[-25,1,48,26],[20,1,54,30],[69,0,56,32],[108,0,54,32],[143,0,50,30],[161,0,46,29],[177,1,42,27],[197,2,36,23],[216,2,30,20],[235,1,22,16],[248,1,16,12],[257,2,9,8],[260,3,.5,.6]];function ew(i){let t=xs(Bn.length-2,Math.floor(i)),e=i-t,n=Bn[t],s=Bn[t+1],r=Bn[Qr(t-1,0)],o=Bn[xs(Bn.length-1,t+2)];return n.map((a,l)=>{let c=a-r[l],u=s[l]-a,A=o[l]-s[l],h=u*c>0?2*u*c/(u+c):0,f=u*A>0?2*u*A/(u+A):0;return a+e*(h+e*(3*u-2*h-f+e*(h+f-2*u)))})}function pf(i,t){let e=0;for(;e<Bn.length-2&&i>Bn[e+1][0];)e++;let[n,s,r,o]=$c(Bn[e],Bn[e+1],Bf((i-Bn[e][0])/(Bn[e+1][0]-Bn[e][0])));return o*$0(Qr(0,1-((t-s)/r)**2))}var Zc=[[-1,16051685],[-.71,14936281],[-.41,12901588],[-.23,12895680],[-.1,14125189],[.03,13194602],[.14,12482181],[.31,9545893],[.57,7443074],[.81,5601123],[1,3231049]].map(([i,t])=>[i,new pt(t)]);function nw(i,t){let e=1;for(;e<Zc.length-1&&i>Zc[e][0];)e++;let[n,s]=Zc[e-1],[r,o]=Zc[e];if(jc.copy(s).lerp(o,(i-n)/(r-n)),t>153){let a=Bf((t-153)*.015);jc.lerp(new pt(i>.5?5399380:i>-.5?10912110:14668982),a*.65)}return jc}function wf(i){let t=new Ms,e=Bn.length-1;t.tag=1,t.patch(e*(i?3:1),i?32:10,(r,o)=>{let[a,l,c,u]=ew(r*e),A=qc*o,h=xr(A);t.vertex(a,l+c*h,u*Mr(A),nw(h,a),1,h)});function n(r,o,a,l,c=!1){t.tag=c?2:3;let u=a.length-1;t.patch(i?4:1,u*(i?4:1),(A,h,f,g)=>{let m=h*u,p=xs(u-1,Math.floor(m)),d=$c(a[p],a[p+1],m-p),[w,E,B]=$c($c(r,o,h),d,A),x=i&&g%2===0,Q=(x?1.22:.78)*(.74+.39*A),D=Math.sign(B||1)*A*(1-A)*(x?5:2);t.vertex(w-4*A*(1-A),E,B+D,l,Q)},!1)}n([-174,-10,0],[-174,18,0],[[-254,-46,0],[-256,-37,0],[-247,-22,0],[-240,-9,0],[-238,4,0],[-241,18,0],[-250,34,0],[-260,51,0],[-257,57,0]],9140589,!0),n([31,51,0],[-46,38,0],[[-9,88,0],[-24,86,0],[-35,81,0],[-46,72,0],[-54,62,0],[-60,52,0]],7240808,!0),n([-116,28,0],[-141,21,0],[[-130,35,0],[-142,38,0],[-148,35,0],[-146,31,0]],6576973,!0),n([-71,-35,0],[-111,-24,0],[[-113,-57,0],[-127,-53,0],[-131,-47,0],[-132,-39,0]],12220763);for(let r of[-1,1]){if(n([145,-21,25*r],[136,-32,19*r],[[85,-33,56*r],[88,-44,51*r],[94,-52,45*r],[114,-54,34*r]],12025700),n([6,-46,13*r],[-12,-42,12*r],[[-36,-71,30*r],[-47,-69,27*r],[-52,-65,23*r],[-46,-59,16*r]],12484709),!i)continue;t.tag=0;let o=(l,c,u=1)=>{let A=new Oi(l.map(h=>new _(...h)));t.tube(A.getPoints(2*(l.length-1)).map(({x:h,y:f,z:g})=>[h,f,r*(u+pf(h,f)),Qr(.08,g)]),c,6)};o([[173,31,.1],[158,21,.95],[149,10,1.15],[147,-5,1.4],[152,-20,1.35],[167,-35,.1]],5258810),o([[172,28,.1],[160,20,.95],[152,10,1.4],[150,-5,2.2],[155,-20,1.8],[169,-34,.1]],15314818),o([[180,14,.15],[170,4,.78],[169,-9,.85],[175,-22,.65],[187,-30,.16]],9195851),o([[259,2,.55],[252,0,1.1],[239,-5,1.2],[226,-9,1.3],[211,-13,1.55],[205,-12,.15]],3612193),o([[258,-.5,.7],[252,-2.5,1.1],[239,-7.4,1.2],[226,-11.5,1.3],[211,-15.4,.9],[206,-14,.1]],15253404),o([[190,-26,.1],[213,-26,1],[227,-20,.8],[236,-15,.15]],15454123),t.oval(239,9,14*r,2.4,1.25,1.3,4405554,9,4,.22);let a=pf(212,12);t.oval(212,12,r*a,10.9,10.6,3.9,2108456,16,8),t.oval(212,12,r*(a+1.3),9.4,9.15,3.75,14527839,16,8),t.oval(213,12.3,r*(a+2.75),6.4,6.25,3.2,529434,16,7),t.oval(214.7,15.2,r*(a+5.54),1.75,1.5,.76,16580607,10,5)}let s=t.build(.001);return s.boundingSphere.radius+=.06,s}var iw=`
varying vec4 vTrout;
vec3 scaleHash(vec2 cell) {
  vec3 p=fract(cell.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+31.32);
  return fract((p.xxy+p.yxx)*p.zyx);
}
`,sw=`
vec2 mm=vTrout.xy;
float style=vTrout.z;
float hFish=vTrout.w;
float footprint=max(.01,length(fwidth(mm)));
if(style>.5 && style<2.5){
  vec2 cells=mm*vec2(.112,.13)+sin(mm.yx*.069)*.45;
  cells.y+=.32*sin(mm.x*.022)+.071*sin(mm.x*.34);
  vec3 jitter=scaleHash(floor(cells));
  float distSpot=length(fract(cells)-.19-.62*jitter.xy);
  float radius=.043+.136*jitter.z;
  float edge=min(.26,footprint*.068);
  float dark=1.-smoothstep(radius-edge,radius+edge,distSpot);
  if(style<1.5){
    vec2 mottle=cells*1.79+3.247;
    vec3 tiny=scaleHash(floor(mottle));
    float fleck=length(fract(mottle)-.17-.66*tiny.rb);
    dark=max(dark,(1.-smoothstep(.014,.11+edge,fleck))*tiny.g*smoothstep(.05,.46,hFish));
    dark*=smoothstep(-.47,.43,hFish+.75*(jitter.z-.5));
    dark*=1.-.75*smoothstep(142.,184.,mm.x);
    vec2 tile=mm*vec2(.386,.5);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 sc=fract(tile)-.5;
    float ridge=1.-smoothstep(.01,.2,abs(sc.x+.27-sc.y*sc.y*.9));
    vec3 rand=scaleHash(floor(tile));
    float strength=(1.-smoothstep(.5,2.8,footprint))*(1.-smoothstep(141.,162.,mm.x));
    diffuseColor.rgb*=1.+strength*(.25*rand.x-.16*ridge-.08);
    diffuseColor.rgb+=strength*vec3(.10,.16,.21)*ridge*rand.y*rand.y;
    float line=(1.-smoothstep(.05,.55+footprint,abs(mm.y-1.3-.007*mm.x)));
    diffuseColor.rgb*=1.-line*(.16+.46*step(.78,fract(mm.x*.27)))*strength;
  }
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.016,.014),dark*(1.-smoothstep(2.,6.,footprint)));
}
`;function Ef(i,t,e){let n=new po({color:i?16777215:10084829,vertexColors:!0,side:Se,specular:i?6782082:4417127,shininess:i?64:22});return n.customProgramCacheKey=()=>i?"turna-trout-detail":"turna-trout-shoal",n.onBeforeCompile=s=>{s.uniforms.troutPhase=t,s.uniforms.troutBend=e,s.vertexShader=`
      uniform float troutPhase, troutBend;
      attribute vec2 anatomy;
      varying vec4 vTrout;
    `+s.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vTrout=vec4(position.xy*1000.,anatomy);
        float f=clamp((.20-position.x)/.46,0.,1.);
        float ph=troutPhase-f*5.1;
        #ifdef USE_INSTANCING
          ph+=float(gl_InstanceID)*1.75;
        #endif
        float displacement=troutBend*f*f*sin(ph);
        float slope=troutBend*f*(5.1*f*cos(ph)-2.*sin(ph))/.46;
        float d=inversesqrt(1.+slope*slope);
        mat2 turn=mat2(d,slope*d,-slope*d,d);
        objectNormal.xz=turn*objectNormal.xz;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed.xz=vec2(position.x,displacement)+turn*vec2(0.,position.z);
        transformed.x+=troutBend*troutBend*f*f*f*2.;
        if(anatomy.x>2.5) transformed.z+=.075*position.z*sin(1.28*ph);
      `),i&&(s.fragmentShader=iw+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+sw).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        if(style>.5&&style<1.5){
          float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          diffuseColor.rgb+=rim*vec3(.045,.13,.155);
          diffuseColor.rb+=vec2(.1,.067)*(1.-smoothstep(0.,.32,abs(hFish)))*(.28+rim);
        }
      `))},n}function Cf(){let i={value:0},t={value:.036},e=new se(wf(!0),Ef(!0,i,t));e.name="G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131";let n=-1;return e.userData.swim=(s,r=1)=>{let o=Qr(0,xs(4,r));n>=0&&s>=n?i.value+=(s-n)*o*8.4:i.value=s*o*8.4,n=s,t.value=.05*xs(1.25,o)/(1+.24*o)},e}function tl(i){let t={value:0},e={value:.032},n=new Gn(wf(!1),Ef(!1,t,e),i);return n.instanceMatrix.setUsage(ti),n.name="K\u0131y\u0131daki alabal\u0131klar",n.userData.swim=s=>{t.value=s*6.8},n}var{PI:RA,cos:Ki,sin:sn,max:Kx,min:xf,atan2:FA,hypot:rw}=Math,el=2*RA;function Mf(i,t,e,n){let s=t?7817008:9656889,r=t?9458738:10840130,o=t?6043950:9458226,a=13144935,l=3155752,c=15057559,u=2431772,A=12754549,h=e?12:7,f=e?8:5,g=(x,Q,D=f)=>i.tube(x,Q,D),m=(x,Q,D,y,C,M,b,F=0)=>i.oval(x,Q,D,y,C,M,b,h,f,F);g([[-.72,1.05,0,.01],[-.66,1.06,0,.162,.118],[-.54,1.048,0,.243,.203],[-.34,1.01,0,.258,.212],[-.14,.99,0,.272,.193],[.09,.99,0,.292,.206],[.3,1,0,.299,.216],[.44,1.035,0,.238,.163],[.54,1.058,0,.137,.128],[.6,1.07,0,.035]],(x,Q)=>sn(Q*el)>.48?s:sn(Q*el)<-.77?a:r,e?17:10),m(-.628,1.054,0,.101,.18,.143,c,-.16),i.tag=4,g([[-.644,1.206,0,.046],[-.72,1.16,0,.058],[-.744,1.065,0,.044],[-.735,1.002,0,.006]],s),i.tag=0;for(let x of[-1,1]){let Q=-.505+x*.092,D=.383-x*.085,y=.142*x,C=n(Q,y),M=n(D,y);g([[-.506,1.238,y*.68,.024],[-.472,1.079,y*.72,.185,.124],[-.463,.896,y*.78,.177,.114],[-.395,.712,y*.82,.108,.076],[Q-.058,.473+C*.3,y,.057,.053],[Q-.065,.442+C*.35,y,.042],[Q-.016,.143+C,y,.031],[Q-.025,.102+C,y,.041],[Q+.006,C+.024,y,.026]],(b,F,L)=>L>4?o:r),g([[.326,1.157,y*.62,.056],[.28,.931,y*.74,.141,.114],[.283,.734,y*.83,.082,.067],[D,.5+M*.36,y,.049],[D,.46+M*.42,y,.042],[D-.017,.143+M,y,.028],[D-.019,.099+M,y,.035],[D+.012,M+.023,y,.031]],(b,F,L)=>L>3?o:r);for(let[b,F]of[[Q,C],[D,M]])g([[b+.021,F-.04,y,.066,.046],[b+.021,F+.034,y,.066,.044],[b+.003,F+.075,y,.034,.033]],l)}i.tag=1;let d=i.tags.length,w=new pt(r),E=new pt(o);g([[.285,1.02,0,.192,.157],[.38,1.118,0,.234,.177],[.474,1.233,0,.215,.156],[.594,1.395,0,.173,.123],[.67,1.51,0,.114,.094],[.737,1.56,0,.086]],(x,Q)=>sn(Q*el)<-.56&&!t?a:w.setHex(r).lerp(E,xf(1,1.65*x)),h);for(let x=d;x<i.tags.length;x+=2)i.tags[x+1]=xf(1,(x-d)/(h*2)*.335);i.tag=2,m(.72,1.52,0,.162,.151,.111,r,-.22),g([[.733,1.512,0,.126,.102],[.84,1.49,0,.104,.081],[.949,1.422,0,.074,.065],[1.016,1.39,0,.056,.054]],(x,Q)=>sn(Q*el)<-.4?c:s,h),m(1.016,1.394,0,.052,.045,.056,u,-.59),e&&m(.93,1.376,0,.1,.024,.048,c,-.43);for(let x of[-1,1]){if(e&&(m(.825,1.546,x*.088,.037,.025,.013,c,-.25),m(.827,1.548,x*.096,.024,.019,.013,u,-.25),m(.833,1.555,x*.109,.0045,.0045,.0045,16774875)),i.tag=3,g([[.682,1.594,x*.076,.03,.021],[.627,1.68,x*.148,.055,.031],[.564,1.736,x*.206,.04,.028],[.526,1.776,x*.232,.004]],s),e&&g([[.676,1.62,x*.096,.01,.008],[.64,1.686,x*.166,.033,.02],[.558,1.74,x*.222,.001]],c),i.tag=2,!t)continue;let Q=D=>g(D.map(([y,C,M,b])=>[y,C,x*M,b]),A,e?7:4);Q([[.747,1.612,.064,.034],[.743,1.76,.124,.029],[.681,1.915,.201,.026],[.598,2.022,.268,.022],[.458,2.136,.328,.017],[.391,2.206,.342,.002]]),Q([[.741,1.738,.119,.019],[.844,1.816,.146,.015],[.901,1.901,.128,.002]]),Q([[.69,1.878,.196,.018],[.746,1.997,.205,.014],[.747,2.096,.204,.001]]),Q([[.605,2.016,.26,.017],[.596,2.147,.271,.012],[.572,2.236,.295,.001]]),Q([[.496,2.096,.304,.016],[.423,2.131,.414,.011],[.36,2.184,.47,.001]])}let B=i.build();return B.boundingSphere.radius+=.6,B}function Qf(i,t,e,n){let s=new kn({vertexColors:!0,side:Se});return s.customProgramCacheKey=()=>n,s.onBeforeCompile=r=>{r.uniforms.wildTime=e,r.vertexShader=`uniform float wildTime;
attribute vec2 anatomy;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+i).replace("#include <begin_vertex>",`#include <begin_vertex>
`+t)},s}function ow(i){return Qf(`
    float tick=wildTime+modelMatrix[3].x*1.864;
    float lower=smoothstep(.27,.84,sin(.442*tick));
    float turn=-1.44*lower+.043*sin(tick*1.52);
    float skin=anatomy.x==1. ? anatomy.y:1.;
    float b=anatomy.x>=2.?0.34*lower:0.;
    float a=turn*skin;
    float glance=(.37*sin(.86*tick)+.095*cos(1.83*tick))*(1.-.65*lower)*skin;
    mat2 neckR=mat2(cos(a),sin(a),-sin(a),cos(a));
    mat2 headR=mat2(cos(b),sin(b),-sin(b),cos(b));
    mat2 yawR=mat2(cos(glance),sin(glance),-sin(glance),cos(glance));
    if(anatomy.x>.5&&anatomy.x<3.5) {
      objectNormal.xy=neckR*headR*objectNormal.xy;
      objectNormal.xz=yawR*objectNormal.xz;
    }
  `,`
    if(anatomy.x==4.){
      transformed.z+=.08*sin(tick*4.)*smoothstep(.64,.74,-position.x)*smoothstep(-.15,.32,sin(tick*.95));
    } else if(anatomy.x>.5) {
      if(anatomy.x==3.)transformed.x+=.036*cos(8.*tick)*smoothstep(1.62,1.76,position.y)*smoothstep(.4,.9,sin(1.77*tick));
      vec2 shoulder=vec2(.388,1.096);
      vec2 poll=vec2(.72,1.517);
      transformed.xy=headR*(transformed.xy-poll)+poll;
      transformed.xy=neckR*(transformed.xy-shoulder)+shoulder;
      transformed.xz=yawR*(transformed.xz-vec2(shoulder.x,0.))+vec2(shoulder.x,0.);
    }
  `,i,"turna-deer")}function aw(){let i=new Ms,t=4010029,e=3155240,n=8347202;i.tube([[-.39,.01,0,.014,.105],[-.24,.004,0,.025,.08],[-.155,0,0,.057],[.016,.007,0,.081],[.157,.036,0,.067],[.233,.044,0,.05],[.259,.041,0,.028]],(s,r,o)=>o<4?e:n,7),i.tube([[.238,.045,0,.023],[.28,.048,0,.018],[.3,.027,0,.003]],13076788,4);for(let s of[-1,1]){let r=[[.032,-.192,.134,.014],[.19,-.208,.093,.043],[.39,-.195,.066,.069],[.565,-.168,.112,.069],[.715,-.116,.093,.052],[.828,-.064,.073,.038]];i.tag=s,i.patch(r.length-1,3,(o,a,l)=>{let[c,u,A,h]=r[l];i.vertex(u+(A-u)*a,h+.023*sn(a*RA),c*s,l>3?e:a>.6?t:n,1,o)},!1);for(let o=0;o<6;o++){let a=o/5,l=.136*a-.067,c=.867+.075*sn(RA*a),u=i.p.length/3;i.vertex(l-.022,.04,s*.82,e,1,1),i.vertex(l+.022,.04,s*.82,e,1,1),i.vertex(l-.054,.057,c*s,e,1,1),i.i.push(u,u+1,u+2)}}return i.build()}function cw(i){return Qf(`
    float tick=wildTime+float(gl_InstanceID)*3.32;
    float wSign=anatomy.x;
    float flap=smoothstep(.52,.92,sin(tick*.87));
    float sweep=flap*.65*sin(13.4*tick-.56*anatomy.y)+.062*sin(tick*1.25);
    mat2 wingR=mat2(cos(sweep),-wSign*sin(sweep),wSign*sin(sweep),cos(sweep));
    if(wSign!=0.)objectNormal.yz=wingR*objectNormal.yz;
  `,`
    if(wSign!=0.)transformed.yz=wingR*transformed.yz;
  `,i,"turna-eagle")}function vf(i,t){let e={value:0},n=ow(e),s=[[-23.9,-16.8,-.17,1.09],[-20.25,-17.12,-2.96,.94]].map(([c,u,A,h],f)=>{let g=t(c,u),m=(E,B)=>(t(c+h*(E*Ki(A)+B*sn(A)),u+h*(B*Ki(A)-E*sn(A)))-g)/h,p=Mf(new Ms,!f,!1,m),d=Mf(new Ms,!f,!0,m),w=new se(p,n);return w.position.set(c,g,u),w.rotation.y=A,w.scale.setScalar(h),w.castShadow=!0,w.receiveShadow=!0,w.name=f?"Geyik":"K\u0131z\u0131l geyik",i.add(w),{mesh:w,near:d,low:p}}),r=new Gn(aw(),cw(e),3);r.name="Da\u011F kartallar\u0131",r.instanceMatrix.setUsage(ti),r.boundingSphere=new Pe(new _(0,11,-25),39);let o=tl(6);o.boundingSphere=new Pe(new _(0,-.28,9.65),6.7),i.add(r,o);let a=new Ie;function l(c,u,A,h,f,g,m,p,d){a.position.set(A,h,f),a.rotation.set(d,m,p,"YZX"),a.scale.setScalar(g),a.updateMatrix(),c.setMatrixAt(u,a.matrix)}return function(u,A,h,f=!1){e.value=A;let g=h.position;for(let m of s){let p=m.mesh,d=p.position.distanceToSquared(g);p.visible=d<8100;let w=(f?12:20)+(p.geometry===m.near?2:0);p.geometry=d<w*w?m.near:m.low}r.count=f?2:3;for(let m=0;m<r.count;m++){let p=A*(.148+m*.024)+m*1.92-1.17,d=23-m*3,w=Ki(p)*d,E=-25+sn(p)*12-m*1.7,B=FA(-Ki(p)*12,-sn(p)*d);l(r,m,w,10+m*2+sn(p*2.1)*1.54,E,1.17-m*.11,B,.073*Ki(2.1*p),.23+.11*sn(.65*A+m))}if(r.instanceMatrix.needsUpdate=!0,o.visible=o.boundingSphere.center.distanceToSquared(g)<(f?256:625),!!o.visible){o.count=f?3:6,o.userData.swim(A);for(let m=0;m<o.count;m++){let p=(.286+.022*m)*A+m*2.86,d=4.15-.42*m,w=2.12-.15*m,E=-d*sn(p),B=w*Ki(p),x=(m%2?1:-1)*1.32+Ki(p)*d,Q=10.35-.63*m+w*sn(p),D=-.25-.042*m+.067*sn(p*3.1);l(o,m,x,D,Q,1.13-.085*m,FA(-B,E),FA(.21*Ki(p*3.1),rw(E,B)),.11*sn(p))}o.instanceMatrix.needsUpdate=!0}}}async function Df(){let i=matchMedia("(pointer: coarse)").matches,t=new io,e=new Jc({canvas:document.querySelector("#view"),antialias:!0,powerPreference:"high-performance",alpha:!1});e.shadowMap.enabled=!0,e.shadowMap.type=vo,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let n=new Le,s=new We(64,innerWidth/innerHeight,.032,1420);n.add(s),t.add(n),n.position.set(0,.6,14.4),s.position.y=1.61,s.rotation.order="YXZ",s.rotation.x=-.097;let r=()=>{e.xr.isPresenting||(s.aspect=innerWidth/innerHeight,s.fov=s.aspect<.89?78:s.aspect>1.94?57:64,s.updateProjectionMatrix(),e.setPixelRatio(Math.min(devicePixelRatio,i?1.45:1.7)),e.setSize(innerWidth,innerHeight,!1))};r(),addEventListener("resize",r);let o,a=new Promise(Q=>o=Q);Hc.onLoad=o;let l=hf(t),c=cf(t),u=of(t),A=ff(t);await Promise.all([l,a]);let h=new We;function f(){s.updateWorldMatrix(!0,!1),s.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.updateMatrixWorld()}f(),u(h,i,!0);let g=_A(e,t,i),m=t.children.length,p=df(t,g,c.dark);function d(Q){c.change(Q);let D=t.children.slice(m).filter(y=>y.visible);for(let y of D)y.visible=!1;u(h,i,!0);try{_A(e,t,i,g)}finally{for(let y of D)y.visible=!0}}let w=vf(t,ve),E=lf(t);function B(Q,D,y=i){u(h,y),c.clock.value=D,p.tick(D),w(Q,D,h,y),E(D,y),e.render(t,s)}return{cam:s,scene:t,renderer:e,head:h,rig:n,headPose:f,water:p,draw:B,info:()=>({...e.info.render,...e.info.memory,...t.userData.forest}),low:i,resize:r,setNight:d,groupPier:A}}var{sin:Qs,cos:il,PI:vr,sqrt:yf}=Math,{clamp:lw,smoothstep:Sf}=Yn,Qi=(i,t,e)=>new _(i,t,e),UA=2*vr,Go=.336,Mi=.174,Aw=new fe().setFromAxisAngle(Qi(1,0,0),.53),hw=new fe().setFromAxisAngle(Qi(0,1,0),vr),nl=i=>Qi(Go*il(i),0,Mi*Qs(i)),If=i=>Qi(il(i)/Go,0,Qs(i)/Mi).normalize();function uw(){let i=[],t=[],e=[],n=[],s=[],a=[10047530,11493936,13996875,8141600,15976318,8141600,12877377,10574383,8733732,10244654,12022070,12154681,7422249,10245159,11428657,9982512];for(let m=0;m<88;m++){let p=m*UA/88,d=nl(p),w=If(p);for(let E=0;E<16;E++){let B=E*UA/16,x=il(B),Q=Qs(B),D=new pt(a[E]).multiplyScalar(.94+.067*Qs(p*17+Qs(7*p+E*.34))+.024*Qs(p*33-E));t.push(d.x+.0085*x*w.x,Q*.0105,d.z+.0085*x*w.z),e.push(w.x*x,Q,w.z*x),n.push(D.r,D.g,D.b);let y=m*16+E,C=m*16+(E+1)%16,M=(m+1)%88*16+E,b=(m+1)%88*16+(E+1)%16;s.push(y,C,M,C,b,M)}}let l=new $t;l.setIndex(s);for(let[m,p]of[["position",t],["normal",e],["color",n]])l.setAttribute(m,new Lt(p,3));i.push(l);function c(m,p,d,w,E,B=12){let x=p.clone().sub(m),Q=m.clone().lerp(p,.5),D=new gi(w,d,x.length(),B);D.applyQuaternion(new fe().setFromUnitVectors(Qi(0,1,0),x.normalize())),D.translate(Q.x,Q.y,Q.z),D.deleteAttribute("uv");let y=new pt(E),C=new Lt(new Float32Array(D.attributes.position.count*3),3);for(let M=0;M<C.count;M++)C.setXYZ(M,y.r,y.g,y.b);D.setAttribute("color",C),i.push(D)}for(let m=0;m<44;m++){let p=UA*m/44,d=nl(p),w=d.clone().addScaledVector(If(p),-.014);w.y=-.012,d.y=-.007,c(d,w,.0015,.0015,2111796,5)}let u=nl(vr-.59),A=Qi(-.66,-.12,.74).normalize(),h=m=>u.clone().addScaledVector(A,m);for(let m of[vr-.39,vr-.79])c(nl(m),h(.07),.009,.017,10113834);let f=(m,p,d,w,E)=>c(h(m),h(p),d,w,E,16);f(-.003,.092,.013,.019,12218940),f(.066,.088,.019,.02,1786181),f(.086,.095,.021,.021,14327890),f(.094,.299,.021,.025,14130521);for(let m=0;m<16;m++){let p=.101+m*.0124,d=.02137+24e-5*m;f(p,p+.001,d,d,m%4?11433790:8999721)}f(.298,.31,.0254,.0254,1786181),f(.309,.314,.0255,.0255,14327890),f(.314,.34,.025,.017,7421734);let g=ni(i);for(let m of i)m.dispose();return new se(g,new en({vertexColors:!0,roughness:.62}))}function fw(){let i=[];for(let s of[-1,1])for(let r=-18;r<=18;r++){let o=r*.019,a=s*.81,l=1/(Go*Go)+a*a/(Mi*Mi),c=2*a*o/(Mi*Mi),u=o*o/(Mi*Mi)-1,A=c*c-4*l*u;if(A<=0)continue;let h=(-c-yf(A))/(2*l),f=yf(A)/l,g=24,m;for(let p=0;p<=g;p++){let d=h+f*(.5-.5*il(vr*p/g)),w=a*d+o,E=.008+.059*Math.pow(Math.max(0,1-(d/Go)**2-(w/Mi)**2),.58),B=[d,-E,w];p&&i.push(...m,...B),m=B}}let e=new $t;e.setAttribute("position",new Lt(i,3));let n=new oo(e,new Hi({color:731949,transparent:!0,opacity:.62,depthWrite:!1}));return n.name="Yumu\u015Fak a\u011F",n.renderOrder=2,n}function bf(i){let t=new Le,e=uw(),n=fw(),s=Qi();t.name="Alabal\u0131k kep\xE7esi",t.add(e,n),t.visible=!1,i.add(t);let r=0,o=1,a=Qi(),l=new fe,c=new fe().setFromAxisAngle(Qi(1,0,0),.28);function u(f,g,m,p,d=0){r=0,o=p?-1:1,t.visible=!0;let w=f.scale.x,E=lw(g/2.4,.15,1),B=Math.exp(-m*4.8)*Qs(m*15);t.quaternion.copy(f.quaternion),p&&t.quaternion.multiply(hw),t.quaternion.multiply(Aw);let x=(.006+.009*E+.017*E*B)*w;t.position.copy(f.position).add(s.set(0,x-.19*d,0).applyQuaternion(t.quaternion)),t.scale.set(o*(.35+.65*w),w,.64+.36*w),n.renderOrder=t.position.y>.12?2:0,n.material.opacity=.48+.14*(1-Sf(t.position.y,.04,.32)),n.scale.y=.94+E*.18+B*.11}function A(f){if(!t.visible)return;r||(a.copy(t.position),l.copy(t.quaternion)),r+=f;let g=Sf(r,0,.41);t.position.copy(a),t.position.x-=g*.39*o,t.position.y-=.85*g,t.position.z+=.11*g,t.quaternion.copy(l).multiply(c).slerp(l,1-g),g>=1&&h()}function h(){t.visible=!1,r=0}return{support:u,withdraw:A,hide:h}}var vn=(i,t,e)=>new _(i,t,e),dw=vn(0,1,0),Ue=14787923,ii=10928070,Be=1320242,Ze=1270889,LA=13998168;var Dr=15223333,PA=16774093,Sr=2*Math.PI,gw=11982226,No=1.97,Xi=vn(-.113,-.134,.034),vi=.064,Zi=vn(-.39,1.49,14.02),Ir=vn(.37,1.57,14.035),vs=["Bak\u0131r ka\u015F\u0131k","G\xFCm\xFC\u015F yem","K\u0131z\u0131l sinek"],yr=[[-.032,-.11,-.063],[-.415,-.054,-.031],[-.799,-.041,-.021],[-1.124,-.031,-.015],[-1.41,-.024,-.011],[-1.65,-.019,-.008],[-1.823,-.016,-.007],[-No,-.012,-.005]];function Di(){let i=[];function t(c,u,A=0,h=0,f=0){let g=new pt(u),m=c.getAttribute("position").count,p=new As(new Uint8Array(m*3),3,!0);for(let d=0;d<m;d++)p.setXYZ(d,g.r,g.g,g.b);c.setAttribute("color",p),c.deleteAttribute("uv"),i.push(c.translate(A,h,f))}function e(c,u,A,h,f=A,g=10,m=1,p=!1){let d=vn(...u).sub(vn(...c)),w=d.length(),E=new fe().setFromUnitVectors(dw,d.normalize());t(new gi(f,A,w,g,m,p).applyQuaternion(E),h,(c[0]+u[0])/2,(c[1]+u[1])/2,(c[2]+u[2])/2)}function n(c,u,A,h,f,g,m=0,p=18){t(new go(h,f,h<.022?4:5,h<.022?Math.min(12,p):p).rotateY(m),g,c,u,A)}function s(c,u,A,h){t(new ho(1,5).scale(h,61e-5,1).rotateY(Math.PI/2).rotateZ(c),9394475,Math.cos(c)*A,Math.sin(c)*A,u)}function r(c,u,A,h=9,f=14){let g=new Oi(c.map(E=>vn(...E))),m=new Vi(g,f,1,h,!1),p=m.getAttribute("position"),d=vn(),w=vn();for(let E=0;E<=f;E++){g.getPointAt(E/f,d);let B=E/f*(u.length-1),x=Math.min(u.length-2,Math.floor(B)),Q=Yn.lerp(u[x],u[x+1],B-x);for(let D=0;D<=h;D++){let y=E*(h+1)+D;w.fromBufferAttribute(p,y).sub(d).multiplyScalar(Q).add(d),p.setXYZ(y,w.x,w.y,w.z)}}m.computeVertexNormals(),t(m,A)}function o(c,u,A,h,f,g,m,p=12){t(new Mn(1,p,Math.ceil(p*.615)).scale(h,f,g),m,c,u,A)}function a(c,u,A,h,f,g,m){t(new qn(h,f,g),m,c,u,A)}function l(c,u){let A=ni(i);for(let f of i)f.dispose();let h=new se(A,c);return h.name=u,h}return{beam:e,ring:n,oval:o,box:a,pore:s,curve:r,mesh:l,add:t}}function pw(i){let t=Di(),e=1590097,n=1387575,s=859688,r=4218986,o=15169841;t.oval(.046,0,.038,.0255,.044,.071,e,16),t.oval(.041,.016,.053,.022,.028,.058,e),t.oval(.027,.023,.022,.021,.018,.053,e);let a=[[.049,-.002,.051],[.071,-.008,.094],[.104,-.025,.136],[.157,-.075,.214],[.21,-.143,.325]];t.curve(a,[.039,.044,.046,.049,.056],e,14,12),t.beam([.092,-.019,.121],[.117,-.036,.155],.051,s,.054,18),t.beam([.102,-.026,.135],[.108,-.03,.143],.054,o,.055,18),t.beam([.112,-.032,.147],[.116,-.035,.154],.055,r,.056,18),t.curve([[.112,-.033,.15],[.127,-.044,.173],[.153,-.069,.208],[.211,-.147,.349]],[.058,.063,.059,.073,.091],2381671,14,12);for(let l=0;l<4;l++){let c=[-.016,.011,.038,.09][l],u=[.0136,.0138,.0131,.0119][l],A=l===3?.005:0,h=[[.053,-.009,c+.005],[.029,-.029,c],[.005,-.036,c],[-.017,-.032,c],[-.034,-.011,c],[-.034,.01-A,c-.002],[-.025,.023-A,c-.004],[-.019,.027-A,c-.005]];t.curve(h,[u*.91,u,u,u*.98,u,u,u*.96,u*.93,u*.91,u*.87,u*.75],l===0?e:n,10,18),t.oval(-.019,.027-A,c-.005,u*.89,u*.89,u*.9,l===0?e:n,11);let f=[[.008,-.035-u,c],[-.019,-.032-u*.87,c],[-.034-u,-.011,c],[-.034-u*.91,.01-A,c-.002],[-.025-u*.68,.023+u*.72-A,c-.004]];t.curve(f,[2e-4,77e-5,79e-5,6e-4,2e-4],l===0?o:r,4,9)}return t.curve([[.05,.011,.07],[.036,.027,.036],[.023,.034,.011],[.009,.035,-.017],[-.006,.034,-.036],[-.011,.031,-.047]],[.023,.023,.022,.021,.02,.019,.018,.016,.014,.011],e,12,20),t.curve([[.002,.05,-.031],[.008,.054,-.017],[.019,.055,.003],[.027,.052,.016],[.037,.047,.033]],[3e-4,.001,.001,.001,3e-4],r,5,10),t.oval(-.01,.032,-.044,.015,.014,.019,n,14),t.mesh(i,"K\u0131\u015F eldiveni")}function mw(i){let t=Di(),e=(s,r,o,a,l=o)=>t.beam([0,0,s],[0,0,r],o,a,l,16,1,Math.abs(s-r)<.003);e(.356,.306,.019,Be,.024),e(.336,.329,.0224,Ue),e(.312,.208,.024,LA,.02),e(.224,.127,.0185,Ze),e(.222,.206,.021,Ue,.02),e(.155,.132,.019,ii),e(.135,.067,.022,Be,.019),e(.126,.118,.0225,Ze),e(.105,-.093,.021,LA,.019),e(-.091,-.115,.02,Be,.017),e(-.112,-.125,.0175,Ue,.017),e(-.125,-.164,.017,Ze,.0135);for(let s of[.147,.137,.082,.072,-.101,-.112,-.139])e(s,s-.0025,s<0?.0208:.0225,Ue);for(let s=0;s<12;s++)e(.302-s*.008,.301-s*.008,.024-3e-4*s,10709044);for(let s=0;s<17;s++)e(.096-s*.0108,.0954-s*.0108,.0212-113e-6*s,11498810);for(let s=0;s<81;s++){let r=2.39996*s,o=s<54?.101-s*.0035:.306-(s-54)*.0036,a=o<.2?.021-(.104-o)*.0101:.0239-(.31-o)*.034;t.pore(r,o,a+12e-5,.001+9e-4*Math.sin(s*7.2))}t.beam([0,-.012,.068],[0,-.088,.068],.01,Be,.012),t.beam([0,-.088,.068],[0,-.111,.036],.012,Be,.017),t.oval(0,-.133,.037,.034,.039,.056,Ze,16),t.oval(0,-.136,.066,.028,.032,.035,Be),t.beam([-.041,-.134,.034],[.041,-.134,.034],.029,Be,.029,18);for(let s of[-1,1]){t.ring(.041*s,-.134,.034,.023,.0021,Ue,Math.PI/2),t.oval(.042*s,-.134,.034,.003,.017,.017,Ze);for(let r=0;r<3;r++){let o=r*Sr/3;t.oval(.043*s,-.134+Math.cos(o)*.02,.034+Math.sin(o)*.02,.002,.002,.002,ii,6)}}let n=(s,r,o,a,l=o)=>t.beam([0,-.134,s],[0,-.134,r],o,a,l,18);n(.032,-.032,.023,Be,.04),n(-.035,-.04,.041,Ue),n(-.031,-.08,.031,gw);for(let s=0;s<7;s++)n(-.039-s*.006,-.041-s*.006,.0314,s%2?10599311:13426592);return n(-.076,-.081,.038,Ue),n(-.081,-.087,.028,Be,.021),n(-.087,-.093,.018,Ze,.009),t.mesh(i,"Mantar sap ve makine")}function Bw(i){let t=Di();for(let s of[-1,1])t.beam([s*.032,0,.02],[s*.052,0,-.027],.009,Ze,.007),t.oval(s*.052,0,-.031,.009,.011,.012,Be),t.oval(s*.061,0,-.031,.002,.006,.006,Ue,8);let e=s=>[Math.cos(s)*.052,Math.sin(s)*.048,-.032-Math.sin(s)*.069];for(let s=0;s<14;s++)t.beam(e(Math.PI*s/14),e(Math.PI*(s+1)/14),.0018,ii,.0018,6);let n=t.mesh(i,"Misina teli");return n.position.set(0,-.134,-.019),n}function ww(i){let t=Di();t.beam([-.042,0,0],[-.065,0,0],.011,Ue,.009,14),t.beam([-.065,0,0],[-.078,vi,0],.008,ii,.006,12),t.beam([-.078,vi,0],[Xi.x-.015,vi,0],.007,Ue,.007,12),t.oval(Xi.x,vi,0,.026,.014,.019,Be,16),t.oval(Xi.x-.024,vi,0,.002,.006,.007,Ue);let e=t.mesh(i,"Sarma kolu");return e.position.set(0,Xi.y,Xi.z),e}function Ew(i){let t=Di(),e=No,n=A=>.0125-.0097*(A/e);t.beam([0,0,-.145],[0,0,-e],n(.145),1333085,n(e),10,38);for(let A of[.184,.191,.213,.25,.254,.689,.697,.705,1.155,1.161,1.173,1.9,1.93,1.96])t.beam([0,0,-A],[0,0,-A-.005],n(A)+5e-4,A>1.89?PA:Ue);for(let A=1;A<yr.length;A++){let[h,f,g]=yr[A],m=-g;t.ring(0,f,h,m,.0015,ii),t.ring(0,f,h,m-.0013,88e-5,Be);for(let p of[-1,1])t.beam([0,0,h+.035],[p*m*.8,f+m*.56,h],.0014,Be,.001,5);for(let p=0;p<3;p++){let d=h+.026+.008*p;t.beam([0,0,d],[0,0,d+.008],n(-d)+86e-5,p===1?Ue:Be)}}let s=t.mesh(i,"Karbon kam\u0131\u015F"),r=s.geometry.attributes.position,o=r.array.slice();r.setUsage(ti),s.geometry.boundingSphere=new Pe(vn(0,-.12,-1.05),1.18);let a=-5,l=-5;function c(A,h){if(Math.abs(A-a)+Math.abs(h-l)<45e-5)return;a=A,l=h;let f=r.array,g=.6*(A*A+h*h)/e;for(let m=0;m<o.length;m+=3){let p=o[m+2],d=-p/e,w=d*d*(1.5-.5*d);f[m]=o[m]+A*w,f[m+1]=o[m+1]+h*w,f[m+2]=p+g*d*w}r.needsUpdate=!0}function u(A,h){let[f,g]=yr[A],m=-f/e,p=m*m*(1.5-.5*m);return h.set(a*p,g+l*p,f+.6*(a*a+l*l)/e*m*p)}return{obj:s,bend:c,eye:u}}function Cw(i){let t=Di();for(let[o,a,l]of[Zi,Ir]){let c=l+.06;t.beam([o,.597,c],[o,.63,c],.083,Be,.069,12),t.beam([o,.63,c],[o,a-.094,c],.021,Ze,.021,14);for(let u of[.666,.92,a-.149])t.beam([o,u,c],[o,u+.024,c],.024,Ue,.024,14);for(let u=0;u<4;u++)t.oval(o+.054*Math.sin(u*Sr/4),.634,c+.054*Math.cos(u*Sr/4),.0045,.0045,.0045,ii,6)}let{x:e,y:n,z:s}=Zi;t.beam([e,n-.13,s+.06],[e,n-.061,s+.06],.03,Be),t.box(e,n-.058,s,.338,.065,.184,Ze),t.box(e,n-.023,s,.344,.009,.188,Ue),t.box(e,n-.014,s,.33,.011,.178,Be);for(let o of[-1,1])t.box(e,n-.003,s+o*.09,.346,.032,.009,Ze);for(let o of[-1.5,-.5,.5,1.5])t.box(e+o*.112,n-.004,s,.009,.033,.175,Ze);t.box(e,n-.046,s+.096,.057,.039,.011,Ue),t.box(e,n-.05,s+.103,.036,.017,.005,Be);let r=Ir;t.beam([r.x,r.y-.114,r.z+.06],[r.x-.017,r.y-.081,r.z+.19],.015,Ze);for(let o of[-1,1])t.beam([r.x-.017,r.y-.081,r.z+.19],[r.x-.017+o*.046,r.y-.03,r.z+.19],.009,Be);t.beam([r.x,r.y-.14,r.z+.06],[r.x+.015,r.y+.032,r.z-.17],.014,Ze);for(let o of[-1,1])t.beam([r.x+.015,r.y+.032,r.z-.17],[r.x+.015+o*.034,r.y+.074,r.z-.17],.008,Be);return t.mesh(i,"Olta sehpas\u0131 ve yem kutusu")}function xw(i,t){let e=Di(),n=[Ue,ii,Dr][i];if(e.ring(0,0,-.054,.005,.00135,ii,Math.PI*.5,9),i===0){e.oval(0,0,-.002,.018,.005,.044,13993774,16),e.oval(0,.005,-.002,.012,.002,.034,16767875);for(let s=0;s<3;s++)e.oval(0,.007,-.016+s*.015,.005,.002,.005,Be,7)}else if(i===1)e.oval(0,0,0,.014,.009,.05,ii),e.oval(.005,.005,0,.008,.004,.044,Ze),e.oval(-.006,.007,-.033,.005,.0035,.005,Be,8),e.oval(-.006,.011,-.033,.002,.001,.002,Ue,6);else{e.beam([0,0,-.05],[0,0,.042],.009,Be,.005);for(let s=0;s<7;s++)e.oval(0,0,-.036+s*.009,.01-s*6e-4,.01-s*6e-4,.006,s%2?Dr:Ue,9);for(let s=0;s<9;s++){let r=s*Sr/9;e.beam([0,0,-.014],[.021*Math.sin(r),.008*Math.cos(r),.034],.0034,s%2?16616758:Dr,35e-5,5)}}e.beam([0,0,-.05],[0,0,.056],.00135,n,.00135,6);for(let s of[-1,1]){let r=o=>[s*.0065*(1-Math.cos(o)),.001,.054+.008*Math.sin(o)];for(let o=0;o<6;o++)e.beam(r(o*.6),r((o+1)*.6),.001,ii,o===5?15e-5:.001,5)}return e.mesh(t,vs[i])}function Mw(i){let t=Di();return t.beam([0,-.102,0],[0,.136,0],.0055,Be,.004,10),t.add(new Mn(1,18,6,0,Sr,Math.PI/2,Math.PI/2).scale(.031,.056,.031),PA),t.add(new Mn(1,18,6,0,Sr,0,Math.PI/2).scale(.031,.061,.031),Dr),t.beam([0,.068,0],[0,.095,0],.006,PA),t.beam([0,.095,0],[0,.147,0],.0065,Dr,.0068),t.oval(0,.149,0,.008,.009,.008,16768619),t.mesh(i,"\u015Eamand\u0131ra")}function Qw(){let i=new se(new Nn(2,2),new ye({transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
   varying vec2 offsetV, tipV;
   varying float radiusV, wetV;
   void main(){
    vec4 eye=modelViewMatrix*vec4(0.,0.,0.,1.);
    vec3 stem=(modelViewMatrix*vec4(0.,.026,0.,0.)).xyz;
    tipV=stem.xy;
    float d=length(eye.xyz);
    radiusV=max(.0095*length(modelMatrix[1].xyz),d*.00235);
    wetV=smoothstep(-.14,.015,modelMatrix[3].y);
    offsetV=position.xy*(length(stem)+radiusV*3.85);
    eye.xy+=offsetV;
    eye.z+=.011*length(modelMatrix[1].xyz);
    gl_Position=projectionMatrix*eye;
   }
  `,fragmentShader:`
   varying vec2 offsetV, tipV;
   varying float radiusV, wetV;
   void main(){
    float t=clamp(dot(offsetV,tipV)/max(dot(tipV,tipV),1e-8),-1.,1.);
    float r=length(offsetV-tipV*t)/radiusV;
    float edge=max(.07,.48*fwidth(r));
    float core=1.-smoothstep(1.-edge,1.+edge,r);
    float glow=.28*exp(-.37*r*r);
    vec3 neon=mix(vec3(.04,.8,.52),vec3(.56,1.,.035),wetV);
    neon=mix(neon,vec3(.91,1.,.45),.84*core*wetV);
    gl_FragColor=vec4(neon,min(1.,core+glow)*mix(.14,1.,wetV));
    #include <colorspace_fragment>
   }
  `}));return i.position.y=.126,i.visible=!1,i.name="Gece \u015Famand\u0131ras\u0131",i}function vw(i){let t=Di();for(let s of[Ir,Zi]){let{x:r,y:o,z:a}=s;t.beam([r,.6,a+.06],[r,o-.02,a+.06],.026,Ze,.026,6),t.beam([r,.6,a+.06],[r,.65,a+.06],.085,Be,.06,6)}t.box(Zi.x,Zi.y-.03,Zi.z,.344,.09,.186,Ze);let e=new fe().setFromEuler(new Re(.304,-.093,0,"YXZ")),n=(s,r=0)=>vn(0,r,s).applyQuaternion(e).add(Ir).toArray();return t.beam(n(.356),n(-.125),.024,LA,.021,8),t.beam(n(-.125),n(-No),.016,Ze,.006,6),t.beam(n(.07),n(.042,-.14),.014,Be,.018,6),t.beam(n(.08,-.13),n(-.08,-.13),.036,Be,.04,8),t.beam(n(-.038,-.13),n(-.078,-.13),.042,Ue,.042,8),t.beam(n(-No,-.6),n(-No,-.5),.032,Dr,.009,6),t.mesh(i,"Olta \u2022 uzak g\xF6r\xFCn\xFCm")}function Tf(i,t=!0){let e=new en({vertexColors:!0,roughness:.58,metalness:.17}),n=new en({vertexColors:!0,roughness:.32,metalness:.46}),s=new en({vertexColors:!0,roughness:.27,metalness:.04}),r=new Le,o=ww(n),a=Bw(n),l=Ew(e),c=t?pw(e):null;c&&(c.visible=!1,r.add(c));let u=Cw(e),A=Mw(s),h=Qw();A.add(h);let f=Ir.clone(),g=vs.map((L,k)=>xw(k,s)),m=g.map((L,k)=>Zi.clone().add(vn((k-1)*.112,.005,0))),p=g[0].clone(),d=yr.map(()=>vn());r.name="Olta",r.add(mw(e),o,a,l.obj);let w=new Le,E=vw(e);w.add(r,u,A,...g,p),E.visible=!1,i.add(w,E);let B=new $t,x=new Lt(new Float32Array((yr.length+29)*3),3);x.setUsage(ti),B.setAttribute("position",x);let Q=new Hi({color:15922389,transparent:!0,opacity:.77,depthWrite:!1}),D=new rr(B,Q);D.name="Misina",D.frustumCulled=!1,D.renderOrder=3,w.add(D);function y(L){u.position.x=E.position.x=L,f.x=Ir.x+L;for(let k=0;k<m.length;k++)m[k].x=Zi.x+(k-1)*.112+L}function C(L,k){return E.visible=k&&L.distanceToSquared(f)>(E.visible?49:64),w.visible=!E.visible,E.visible}function M(L,k,K){l.bend(L,k),o.rotation.x=K,a.rotation.z=K*4.6,r.updateMatrix();for(let O=0;O<yr.length;O++)l.eye(O,d[O]).applyMatrix4(r.matrix)}let b=d.at(-1);function F(L,k,K){Q.color.setHex(K>.85?16746855:15922389);let O=0;for(let q of d)x.setXYZ(O++,q.x,q.y,q.z);for(let q=1;q<=28;q++){let V=q/28;x.setXYZ(O++,b.x+(L.x-b.x)*V,b.y+(L.y-b.y)*V-4*V*(1-V)*k,b.z+(L.z-b.z)*V)}p.visible&&x.setXYZ(O++,p.position.x,p.position.y,p.position.z),B.setDrawRange(0,O),x.needsUpdate=!0}return{rod:r,bob:A,baits:g,rest:m,onLine:p,pose:M,tip:b,thread:F,distant:C,glove:c,grip:f,setStation:y,lamp:h}}var{max:rn,min:yi,sin:te,cos:Vn,abs:Ho,sqrt:_f,PI:Ve,atan2:br}=Math,{clamp:zn,lerp:Ds,smoothstep:He}=Yn,Te=(i,t,e)=>new _(i,t,e),ys=["left","right"],Tr=Ve*2,Dw=()=>({left:"",right:""}),GA=[.52,.39,.17],Ff=(i,t,e)=>1-He(Ho(i-t),0,e),yw=new fe().setFromAxisAngle(Te(1,0,0),.22),_r=(i,t)=>zn(i,-t,t),ko=i=>i.point||i.position,NA=()=>({present:!1,grip:!1,trigger:!1,object:"",index:-1,angle:0,opening:0,absent:0,turn:0,wound:0,dir:0}),Rf=Te(0,0,1).applyEuler(new Re(.304,-.093,0,"YXZ")),Fr={rack:["Oltay\u0131 al","Sa\u011Fdaki oltay\u0131 al. Soldaki kutudan yem se\xE7ebilirsin."],ready:["At\u0131\u015F yap","Bas\u0131l\u0131 tut, g\xF6le do\u011Fru b\u0131rak."],casting:["At\u0131\u015F","\u015Eamand\u0131ray\u0131 izle."],waiting:["Misina sar","\u015Eamand\u0131ra batt\u0131\u011F\u0131nda \xE7ek."],bite:["\u015Eimdi \xE7ek!","Hemen \xE7ek, bal\u0131k yemi ald\u0131!"],fight:["Misina sar","Bas\u0131l\u0131 tutarak sar. Gerilim y\xFCkselince b\u0131rak."],lost:["Tekrar dene","Bal\u0131k kurtuldu."],landed:["Suya b\u0131rak","G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131"]},Uf={rack:"Sa\u011Fdaki mantar sap\u0131 kavra veya teti\u011Fe bas.",ready:"Teti\u011Fi bas\u0131l\u0131 tut, kam\u0131\u015F\u0131 g\xF6le savurup teti\u011Fi b\u0131rak.",casting:"\u015Eamand\u0131ray\u0131 izle.",waiting:"\u015Eamand\u0131ra bat\u0131nca bile\u011Fini yukar\u0131 kald\u0131r.",bite:"Kam\u0131\u015F\u0131 kald\u0131r veya teti\u011Fe bas!",fight:"Di\u011Fer elinle kolu \xE7evir veya teti\u011Fi bas\u0131l\u0131 tut.",lost:"Yeniden at\u0131\u015F yap.",landed:"Bal\u0131\u011F\u0131 di\u011Fer elinle tut, b\u0131rak\u0131nca suya d\xF6ner."},Lf={rack:"Sap\u0131 ba\u015F ve orta parmakla kavra.",ready:"Geri \xE7ekip \xF6ne savur. Ba\u015F ve i\u015Faret parma\u011F\u0131yla da atabilirsin.",bite:"Bile\u011Fini kald\u0131r veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir.",fight:"Di\u011Fer elinle sar veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir."};function Pf({scene:i,emit:t=()=>{},desktopGlove:e=!0}){let n=Tf(i,e),{rod:s,bob:r,baits:o,rest:a,onLine:l,tip:c,grip:u}=n,A=Te(0,.01,13.04),h=Cf(),f=bf(i),g=new fe,m=new fe,p=.97,d=!1,w=!1,E=tl(1),B=E.geometry,x=h.geometry;E.material.dispose(),E.dispose();let Q=Te(),D=Te(),y=Te(),C=new fe,M=0,b=0,F=0,L=0,k=1,K=0,O=0,q=0,V=!1;h.visible=!1,i.add(h);let P={phase:"rack",label:Fr.rack[0],hint:Fr.rack[1],bait:vs[0],charge:0,tension:0,distance:0,count:0,weight:0,length:0,report:"",held:Dw(),xr:!1},tt={left:NA(),right:NA()},ut={left:null,right:null},kt=Te(0,2.24,14.4),Kt=new fe,Zt=Te(),Ct=Te(),z=Te(),nt=Te(),dt=Te(),U=Te(),et=Te(),Bt=Te(),Tt=Te(),T=new fe,zt=new fe,Mt=new Re(0,0,0,"YXZ"),Ft=Te(),Qt=Te(),qt=Te(),St=Te(),Jt=Te(),re=0,Et=0,I="",v=!1,Y=0,j=0,st=!1,X=!1,Rt=1,it=0,Dt=0,_t=0,lt=0,gt=.5,Ht=0,Ut=0,ft=0,Wt=0,R=0,rt=0,ht=0,yt=0,at=0,$=1,xt=.5,Xt=1,he=0,ae=0,wn=0,An=0,$i=0,Jn=0,Ss=1,Is=0,Wn=0,_e="",Dn=0,ts="",hn=0,Si=0,si=0,Kn=0,bs=!0,Rr=74553,qe=()=>(Rr=Math.imul(Rr,1664525)+1013904223>>>0)/4294967296;function Yo(W=0,Z=74553){if(!Number.isFinite(W)||Ho(W)>7.5)throw new RangeError("\u0130skele konumu");ct(),Rr=Z>>>0,A.x=W,n.setStation(W),It(),gt=.5,yt=0,Ht=Ut=0;for(let ot of ys)ut[ot]=null,tt[ot]=NA();P.xr=!1,s.position.copy(u),s.rotation.set(.304,-.093,0,"YXZ"),s.scale.x=1,n.pose(0,0,gt),OA()}function S(W){n.lamp.visible=!!W}function N(){let W=ut[I==="left"?"right":"left"],Z=new Array(15);s.position.toArray(Z,0),c.toArray(Z,3),r.position.toArray(Z,6),(h.visible?h.position:r.position).toArray(Z,9),(W?ko(W):s.position).toArray(Z,12);let ot=h.visible&&(P.phase==="landed"||P.phase==="fight");return{phase:P.phase,points:Z,length:ot?F:0,weight:ot?L:0}}function H(W,Z=s.position,ot=.5,At=I||"right"){t(W,{x:Z.x,y:Z.y,z:Z.z,strength:ot,side:At})}function J(W){P.phase=W,Et=0,P.label=Fr[W][0],P.hint=P.xr?Uf[W]:Fr[W][1]}function G(W,Z){W&&(P.held[W]=Z,tt[W].object=Z)}function ct(){I&&H("drop");for(let W of ys)G(W,""),tt[W].opening=0;I=_e="",X=st=v=!1,Kn=si=ht=rt=Wt=ft=R=Si=it=Dn=at=Y=0,qt.set(0,0,0),M=F=L=K=O=q=0,P.distance=P.weight=P.length=P.tension=P.charge=0,P.report="",h.visible=!1,f.hide(),r.visible=l.visible=!0,bs=!0,J("rack"),It()}function mt(){J("ready"),!Dn&&!q&&(h.visible=!1),O=K=0,X=!1,Kn=si=ht=rt=Wt=ft=R=Si=it=0,P.distance=P.charge=P.tension=0;for(let W of ys)tt[W].object==="crank"&&G(W,"")}function It(){o.forEach((W,Z)=>{W.position.copy(a[Z]),W.rotation.set(0,0,0)}),l.geometry=o[j].geometry,l.rotation.x=Ve*.5}function vt(W,Z){P.phase!=="rack"&&P.phase!=="ready"||(j=W,P.bait=vs[W],at=1.4,l.geometry=o[W].geometry,H("bait",o[W].position,.45,Z))}function Ot(W="",Z=!1){I=W,v=Z,I&&G(I,"rod"),mt(),bs=!0,H("grab",u,.5)}function Vt(){if(P.phase!=="ready")return;X=!1;let W=zn(.1+P.charge*.9+.042*Kn,0,1);Zt.set(0,0,-1).applyQuaternion(P.xr?s.quaternion:Kt),P.xr&&Kn>2&&St.z<-.15&&(Ct.copy(St),Ct.y=0,Ct.normalize(),Zt.lerp(Ct,.32)),Dt=_r(br(Zt.x,-Zt.z),1.025),z.set(te(Dt),0,-Vn(Dt));let Z=(z.x/27)**2+(z.z/17.5)**2,ot=2*(A.x*z.x/729+A.z*z.z/17.5**2),At=(A.x/27)**2+(A.z/17.5)**2-1;_t=(-ot+_f(ot*ot-4*Z*At))/(2*Z);for(let Yt=1.5;Yt<_t;Yt+=.35){let pe=A.x+Yt*z.x,Qe=A.z+Yt*z.z,cn=yi(2.35,.31*Yt);if(xi(pe,Qe)>.88||xi(pe+cn*z.z,Qe-cn*z.x)>.92||xi(pe-cn*z.z,Qe+cn*z.x)>.92){_t=Yt;break}}it=yi(_t-1.6,6.8+18*W),M=it,b=j,nt.copy(A).addScaledVector(z,it),dt.copy(r.position),(dt.y<.1||dt.distanceTo(s.position)>3.4)&&dt.copy(c),dt.y=rn(.35,dt.y),Rt=.59+it*.031,P.charge=P.weight=P.length=0,P.report="",at=hn=0,J("casting"),H("cast",c,W)}function Gt(){J("waiting"),f.hide(),lt=3.5+qe()*2.8+[.5,0,-.35][b],F=Math.round(31+qe()*17+it*.31+[3,1,0][b]),L=+(F**3*(.96+qe()*.26)/1e5).toFixed(2),h.scale.setScalar(F/52),h.visible=!0,h.geometry=B,k=Math.abs(Dt)>.28?Math.sign(Dt):F%2?1:-1,O=K=q=Dn=0,V=!1,Ts(lt),hn=1.2,P.distance=it,H("splash",nt,.45)}function ne(){J("bite"),O=0,dt.copy(U),hn=.32,H("bite",U,.88),H("ripple",U,.69)}function le(){P.phase==="bite"&&(P.length=F,P.weight=L,D.copy(Q),C.copy(h.quaternion),U.copy(Q),J("fight"),P.tension=.4,Si=.65,R=Wt=ft=rt=0,xt=zn((L-.4)/1.7,0,1),$=1,Xt=1.39+.58*qe()-.21*xt,Wn=qe()*Tr,Ee(!0),H("hook",U,1),H("splash",U,.63),hn=.22)}function we(W){ts=W,J("lost"),q=1.68,Bt.copy(h.position),zt.copy(h.quaternion),y.set(-Bt.x*.13-k*.46,0,-Bt.z*.13-.35).normalize(),dt.copy(U),H("lost",U,.58),H("splash",U,.28)}function me(){J("landed"),P.distance=P.tension=0,P.count++,P.report="G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131 \xB7 "+P.length+" cm \xB7 "+P.weight.toFixed(2).replace(".",",")+" kg",Bt.copy(h.position),zt.copy(h.quaternion),f.support(h,L,0,I==="left",1);for(let At of ys)tt[At].object==="crank"&&G(At,"");let{x:W,y:Z,z:ot}=h.position;t("land",{x:W,y:Z,z:ot,side:I||"right",strength:.8,length:F,weight:L,bait:vs[b],castDistance:M})}function ue(){P.phase==="landed"&&(d=!!_e,w=!1,_e&&G(_e,""),_e="",Dn=p,Bt.copy(h.position),g.copy(h.quaternion),m.setFromAxisAngle(Zt.set(0,1,0),I==="left"?Ve:0),Tt.set(A.x+_r(h.position.x-A.x,1.4),yi(-.055,h.position.y),12.48),mt())}function Nt(W,Z=!0){if(W==="reset"&&Z){ct();return}if(W==="bait"&&Z){vt((j+1)%vs.length,"left");return}if(!(W!=="primary"||Z===st)){if(st=Z,!Z){X&&Vt();return}switch(P.phase){case"rack":Ot();break;case"ready":X=!0;break;case"bite":le();break;case"lost":mt();break;case"landed":ue();break}}}function Ce(W){let Z=W.side,ot=ko(W),At=tt[Z];if(Z===I){v=!1;return}if(P.phase==="landed"&&Z!==I&&!_e&&ot.distanceToSquared(h.position)<.28**2){G(Z,"fish"),_e=Z,H("grab",ot,.47,Z);return}if(P.phase==="rack"||P.phase==="ready"){let Yt=-1,pe=.165**2;for(let Qe=0;Qe<3;Qe++){let cn=ot.distanceToSquared(o[Qe].position);cn<pe&&!ys.some(es=>tt[es].object==="bait"&&tt[es].index===Qe)&&(pe=cn,Yt=Qe)}if(Yt>=0){G(Z,"bait"),At.index=Yt,H("grab",ot,.27,Z);return}}if(P.phase==="rack"&&(Ct.copy(ot).sub(u),Ct.addScaledVector(Rf,-zn(Ct.dot(Rf),-.103,.124)),Ct.lengthSq()<(W.hand?.086:.126)**2)){Ot(Z);return}if(I&&P.phase!=="landed"&&P.phase!=="lost"){Ct.copy(ot).sub(s.position).applyQuaternion(T.copy(s.quaternion).invert()),Ct.x*=s.scale.x,Ct.sub(Xi);let Yt=Ct.y-vi*Vn(gt),pe=Ct.z-vi*te(gt);Ct.x**2+Yt*Yt+pe*pe<(W.hand?.078:.106)**2&&(G(Z,"crank"),At.angle=br(Ct.z,Ct.y),At.dir=At.turn=At.wound=0,H("grab",ot,.29,Z))}}function oe(W){let Z=tt[W];if(Z.object==="rod"){v||ct();return}if(Z.object==="fish"){ue();return}if(Z.object==="bait"){let ot=o[Z.index],At=ot.position;At.distanceToSquared(s.position)<.3**2||At.distanceToSquared(l.position)<.33**2?vt(Z.index,W):H("drop",At,.15,W),At.copy(a[Z.index]),ot.rotation.set(0,0,0),Z.index=-1}G(W,"")}function on(W,Z){ut.left=ut.right=null;for(let ot of W)(ot.side==="left"||ot.side==="right")&&(ut[ot.side]=ot);I&&!ut[I]?(Y+=Z,si=Kn=0,Y>.45&&ct()):Y=0;for(let ot of ys){let At=tt[ot],Yt=ut[ot];if(!Yt){if(At.absent+=Z,ot===I&&Y<.45||At.object&&ot!==I&&At.absent<.21)continue;At.present&&ot!==I&&At.object&&oe(ot),At.present=At.grip=At.trigger=!1;continue}At.absent>0&&At.object==="crank"&&(At.angle=NaN),At.present=!0,At.absent=0;let pe=At.object;if(Yt.grip&&!At.grip&&(At.opening=0,Ce(Yt)),!Yt.grip&&At.grip&&(Yt.hand&&At.object==="rod"?At.opening=.18:oe(ot)),At.opening>0&&(Yt.trigger?(At.opening=0,v=!0):(At.opening-=Z)<=0&&oe(ot)),At.object==="bait"){let Qe=o[At.index];Qe.position.copy(ko(Yt)),Qe.quaternion.copy(Yt.quaternion)}Yt.trigger&&!At.trigger&&At.object!=="bait"&&!(pe===""&&At.object==="rod")&&(P.phase==="rack"?Ot(ot,!0):ot===I&&Nt("primary",!0)),!Yt.trigger&&At.trigger&&ot===I&&Nt("primary",!1),At.grip=!!Yt.grip,At.trigger=!!Yt.trigger}}function Ii(W){let Z=P.phase,ot=ut[I];n.glove&&(n.glove.visible=Z!=="rack"&&!P.xr);let At=.019;if(Z==="rack")s.position.copy(u),s.rotation.set(.304,-.093,0,"YXZ"),s.scale.x=1;else if(ot)s.position.copy(ot.position),s.quaternion.copy(ot.quaternion).multiply(yw),s.scale.x=I==="left"?-1:1;else if(!I){s.scale.x=1;let pe=.083+.011*te(re*1.5),Qe=-.092,cn=.192;Z==="ready"&&(pe+=.79*P.charge),Z==="casting"&&(pe+=.23*Math.exp(-4*Et)*Vn(13*Et)),(Z==="waiting"||Z==="bite")&&(pe-=.051),Z==="fight"&&(pe+=.16+.31*Si+.025*te(7*Et),Qe+=.094*te(Et*1.57),cn=.21),Z==="landed"&&(pe=.33,Qe=-.19,cn=.304),Mt.setFromQuaternion(Kt,"YXZ"),s.position.set(cn,-.136,-.592).applyQuaternion(Kt).add(kt),s.rotation.set(zn(Mt.x+pe,-.34,1.15),Mt.y+Qe,-.13,"YXZ")}Z==="casting"&&(At+=Math.exp(-Et*5)*.205*te(Et*15)),Z==="bite"&&(At+=.068+.049*te(16*Et)),Z==="fight"&&(At+=.082+.51*P.tension+.052*te(Et*11)),Z==="landed"&&!_e&&(At+=.019),Ct.copy(U).sub(s.position).applyQuaternion(T.copy(s.quaternion).invert());let Yt=Z==="fight"?_r(Ct.x/rn(2,it),.72):0;Ht=Ds(Ht,.6*At*Yt*s.scale.x,1-Math.exp(-W*13)),Ut=Ds(Ut,-At,1-Math.exp(-W*17)),n.pose(Ht,Ut,gt)}function an(W){!I||!ut[I]||bs||W<1e-4?(qt.set(0,0,0),bs=!!I&&!ut[I]):(Jt.copy(c).sub(Ft).multiplyScalar(.63/W),Jt.addScaledVector(Zt.copy(s.position).sub(Qt),.37/W).clampLength(0,16),qt.lerp(Jt,1-Math.exp(-W*24)),si=rn(0,si-W),Kn*=Math.exp(-W*5),(qt.z>1.4||qt.y>2.7)&&(si=.82),-qt.z>Kn&&(Kn=-qt.z,St.copy(qt)),P.phase==="ready"&&Et>.42&&!X&&si>0&&qt.z<-3.6&&c.z<s.position.z-.55&&Vt(),P.phase==="bite"&&qt.y>1.75&&qt.z>-.65&&le()),Ft.copy(c),Qt.copy(s.position),ht=0;for(let Z of ys){let ot=tt[Z],At=ut[Z];if(ot.object!=="crank"||!At)continue;if(Ct.copy(ko(At)).sub(s.position).applyQuaternion(T.copy(s.quaternion).invert()),Ct.x*=s.scale.x,Ct.sub(Xi),Ct.lengthSq()>.224**2||Ho(Ct.x)>.15){G(Z,"");continue}if(Ct.y**2+Ct.z**2<(vi*.38)**2){ot.angle=NaN;continue}let Yt=br(Ct.z,Ct.y),pe=Yt-ot.angle;if(ot.angle=Yt,!Number.isFinite(pe)||Ho(br(te(pe),Vn(pe)))>1.64)continue;let Qe=_r(br(te(pe),Vn(pe)),W*18);ot.turn+=Qe,!ot.dir&&Ho(ot.turn)>.28&&(ot.dir=Math.sign(ot.turn)),ot.dir&&(ht=yi(W*18,rn(0,ot.turn*ot.dir-ot.wound)),ot.wound+=ht,gt+=ht*ot.dir)}}function bi(W){let Z=st?1.55:0;Z&&ht===0&&(gt+=Z*Tr*W);let ot=rn(Z,ht/rn(1e-4,W*Tr)),At=Math.floor(gt*3/Tr);ot>.3&&At!==yt&&H("reel",s.position,.11,tt.left.object==="crank"?"left":tt.right.object==="crank"?"right":I||"right"),yt=At,rt=Ds(rt,yi(1.27,ot/1.38),1-Math.exp(-W*16))}function Ee(W=!1){he=Et+(W?1.14+qe()*.91:1.13+qe()*2.14+(1-$)*1.48),ae=.18+qe()*.155+(1-$)*.17,wn=.52+.48*$+.24*xt+.26*qe(),An=.32+.39*qe(),$i=he+ae+wn+An,Jn=(.86+.14*$)*(.954+.085*qe()),Ss=qe()>.5?1:-1,Is=qe()<.75*$?(.24+.31*qe())*(.64+.36*$):0}function un(W){bi(W),Et>=$i&&Ee();let Z=Et-he,ot=Jn*He(Z,0,ae)*(1-He(Et,$i-An,$i));ot>.42&&R<=.42&&H("pull",U,.72),R=ot,Si*=Math.exp(-W*6),$=rn(.17,$-W*(.013+.028*ot+.027*P.tension+.011*rt)/(.81+.54*xt)),Wn+=W*Xt*(.79+.21*$);let At=.7*te(Wn)+.19*te(2.24*Wn),Yt=Ds(At,Ss,.57*ot),pe=_r((c.x-s.position.x)*Yt*.39,1),Qe=_r(qt.y*.018,.13),es=.11+.028*te(Wn*2.1)+ot*(.535+.145*$+.094*xt+pe*.11)+rt*.439+Qe;if(P.tension=zn(Ds(P.tension,es,1-Math.exp(-W*4.35)),.02,1),Wt=rn(0,Wt+W*(P.tension>.994?1:-3)),ft=rn(0,ft+W*(rt<.055&&qt.y<.46?1:-2)),Wt>.61){we("Misina koptu. Gerilim art\u0131nca sarmay\u0131 b\u0131rak.");return}if(ft>5.8){we("Misina gev\u015Fedi. Bal\u0131k kurtuldu.");return}let rl=ot*(1.25+.55*xt)*$+.115,ol=(2.21-.25*xt+.44*(1-$))*rt*(1-ot*.4)-rl;it=zn(it-W*ol,.73,_t-.71),P.distance=it;let YA=yi(it*.19,1.89)*Yt*He(Et,0,.7),VA=zn((Z-.04)/(ae+wn+.11),0,1),al=Is?te(Ve*VA)**2:0;U.copy(A).addScaledVector(z,it),U.x-=z.z*YA,U.z+=z.x*YA,U.y=-.032+.035*te(Et*11)+Is*al;let Vo=He(Et,0,.41);Vo<1&&U.lerp(D,1-Vo);let Wf=-Ve*.5-Dt+.94*Vn(Wn)+.34*Vn(2.24*Wn),Kf=.27-.12*Vn(6*Et)+.66*te(Tr*VA)*_f(al);h.rotation.set(0,Wf,Kf,"YXZ"),Vo<1&&h.quaternion.slerp(C,1-Vo),Oe(U,1.1+.6*$+ot*1.62),Et>hn&&al<.16&&(H("ripple",U,.47+.3*ot),ot>.68&&H("splash",U,.46),hn=Et+.34),it<=.75&&me()}function fn(W){h.geometry=x;let Z=_e&&ut[_e];if(_e)f.withdraw(W),Z&&(h.position.copy(ko(Z)),h.quaternion.copy(Z.quaternion),h.rotateZ(_e==="right"?.26:-.26),h.rotateY(_e==="right"?Ve:0));else{let ot=He(Et,0,.77),At=h.scale.x;et.set(I==="left"?.043:-.044,-.137+.009*te(3*Et)-.012*xt,-.778-.085*rn(0,At-.9)).applyQuaternion(Kt).add(kt),I&&(Zt.copy(s.position).sub(kt).clampLength(0,.69),et.addScaledVector(Zt,.11),et.y-=.062),h.position.lerpVectors(Bt,et,ot),h.position.y+=.071*te(Ve*ot),h.quaternion.copy(Kt),h.rotateX(.017*te(4*Et)),h.rotateZ((I==="left"?-1:1)*(.16+.014*te(3*Et))),I==="left"&&h.rotateY(Ve),ot<1&&h.quaternion.slerp(zt,1-ot),f.support(h,L,Et,I==="left",1-He(Et,0,.28))}h.userData.swim(re,.27+.13*te(Et*3)),U.copy(h.position).add(Zt.set(.26*h.scale.x,0,0).applyQuaternion(h.quaternion))}function ze(W){Dn=rn(0,Dn-W);let Z=1-Dn/p,ot=He(Z,0,.76),At=He(Z,.83,1);h.position.lerpVectors(Bt,Tt,He(Z,0,.61)),h.position.y=Ds(Bt.y,Tt.y,ot)-.225*At,h.position.z-=.34*At,h.quaternion.copy(g).slerp(m,ot),h.rotateY((I==="left"?-1:1)*1.34*He(Z,.79,1)),h.rotateZ(-.32*At),h.userData.swim(re,.2+1.84*At),d?f.withdraw(W):Z<.94?f.support(h,L,1,I==="left",He(Z,.72,.92)):f.hide(),!w&&ot>=.98&&(w=!0,H("release",Tt,.18),H("splash",Tt,.12),H("ripple",Tt,.39)),Dn||(h.visible=!1,f.hide())}function Oe(W,Z){h.position.copy(W).sub(Zt.set(.26*h.scale.x,.003*h.scale.x,0).applyQuaternion(h.quaternion));let ot=h.position.distanceToSquared(kt);ot>32?h.geometry=B:ot<24&&(h.geometry=x),h.userData.swim(re,Z)}function Ts(W){let Z=zn(1-W/lt,0,1),ot=1-He(W,0,.45),At=He(lt-W,0,lt-1.13),Yt=1-At,pe=(.144-O*.133)*(1-ot),Qe=k*(Yt*2.6+pe+.057*te(At*Ve*2)),cn=.42*te(At*Ve)+.26*Yt;Q.copy(U),Q.x+=z.z*Qe+z.x*cn,Q.z-=z.x*Qe-z.z*cn;let es=GA[b],rl=es+4.5*(1-He(Z,0,.36))-(es-.125)*te(Ve*At)+.028*(1-ot)*(1-O)*te(re*4);Q.y-=rl;let ol=(k<0?Ve:0)-Dt+k*.43*Vn(At*Ve)-k*.35*O;h.rotation.set(.09*te(Z*Tr),ol,.12+.64*Yt-.34*te(Ve*At),"YXZ"),Oe(Q,.72+1.15*Yt+O*.89+ot*.84),!V&&At>.48&&(V=!0,H("ripple",h.position,.17))}function ri(){let W=He(Et,0,.18);U.copy(dt),U.y=Ds(dt.y,-.158*r.scale.y-.055+.035*te(Et*12),W);let Z=k*.18*W*te(Et*4);U.x-=z.z*Z,U.z+=z.x*Z,Q.copy(U),Q.y-=GA[b],h.rotation.set(.083*te(Et*11),(k<0?Ve:0)-Dt-k*(.43+.4*te(Et*4)),.12+.21*te(Et*6),"YXZ"),Oe(Q,1.18+.51*Vn(Et*11))}function Yf(W){q=rn(0,q-W);let Z=1-q/1.68,ot=He(Z,0,.17);h.rotation.set(.15*te(Ve*Z),br(-y.z,y.x),-.28-.87*Z,"YXZ"),ot<1&&h.quaternion.slerp(zt,1-ot),h.position.copy(Bt).addScaledVector(y,3.14*Z*(1.37-.37*Z)),h.position.y-=.58*Z+4.8*Z*Z,h.userData.swim(re,3.1-Z),Z>=1&&(h.visible=!1)}function Vf(W){if(bi(W),it-=W*rt*1.37,it<1.29){mt();return}P.distance=it;let Z=rn(0,lt-Et);O=.87*Ff(Z,.94,.18)+Ff(Z,.51,.14),U.copy(A).addScaledVector(z,it),U.y=.022+.011*te(re*3.54)+.009*te(re*4.1+.47)-.035*O,U.x+=.044*te(Et*1.96)+.023*O*k,Ts(Z),K===0&&Z<=.98||K===1&&Z<=.55?(H("ripple",U,K===0?.21:.29),K++,hn=Et+.68):Et>hn&&Z>1.2&&(H("ripple",U,.11),hn=Et+1.2),Et>=lt&&ne()}function OA(){let W=P.phase,Z=W==="waiting"||W==="bite",ot=W==="fight"||W==="landed"&&!_e;r.visible=!ot,l.visible=W==="ready"||W==="rack"||W==="casting"||Z;let At=.011;if(W==="rack"||W==="ready"||_e){let Yt=zn(c.y-.34,.18,.61);U.set(-qt.x*.024+.022*te(re*1.12),-Yt,.029*te(re*2)-qt.z*.024),U.clampLength(Yt,Yt).add(c),U.y=rn(.16,U.y)}else if(W==="casting"){let Yt=yi(1,Et/Rt);U.lerpVectors(dt,nt,Yt),U.y+=4.905*Rt*Rt*Yt*(1-Yt),At=.43*te(Yt*Ve)+.04}else if(W==="lost"){et.copy(c),et.y-=.55;let Yt=He(Et,0,.76);U.lerpVectors(dt,et,Yt),U.y+=.71*te(Ve*Yt)}else W==="fight"?At=.088*(1-yi(1,P.tension)):W==="landed"?At=.104:Z&&(At=.043+.0052*it);r.position.copy(U),r.rotation.set(.083*te(re*3),0,.073*Vn(re*2)+(W==="bite"?.68*He(Et,0,.18):.19*O*k)),r.scale.setScalar(Z||W==="casting"?1+.045*rn(0,it-6):1),l.position.copy(U),l.position.y-=Z?GA[b]:.21,l.rotation.y=.35*te(re*1.1),n.thread(U,At,P.tension)}function zf(){let W=P.phase;P.label=Fr[W][0],P.hint=P.xr?Uf[W]:Fr[W][1];let Z=(ut[I]||ut.right||ut.left)?.hand;Z&&Lf[W]&&(P.hint=Lf[W]),W==="lost"&&(P.hint=ts),W==="ready"&&X&&(P.label="B\u0131rak",P.hint=Z?"\u0130\u015Faret parma\u011F\u0131n\u0131 a\xE7.":P.xr?"\u015Eimdi teti\u011Fi b\u0131rak.":"Atmak i\xE7in b\u0131rak."),W==="fight"&&(P.tension>.775?(P.label="Gev\u015Fet",P.hint="Sarmay\u0131 b\u0131rak. Kam\u0131\u015F\u0131 biraz indir."):ft>3.25&&(P.label="\xC7abuk sar",P.hint="Misina gev\u015Fiyor. Yeniden sar!")),W==="landed"&&!P.xr&&(P.hint=P.report),at>0&&(P.hint=P.bait+" tak\u0131ld\u0131."),(tt.left.object==="bait"||tt.right.object==="bait")&&(P.hint="Yemi sap\u0131n yan\u0131na getirip b\u0131rak.")}function Jf(W,Z,ot,At=[]){if(W=zn(W,0,.08),re=Z,ot.getWorldPosition(kt),n.distant(kt,P.phase==="rack"))return P;switch(ot.getWorldQuaternion(Kt),P.xr!==!!At.length&&(At.length||!I||Y>=.45)&&(P.phase!=="rack"&&ct(),P.xr=!!At.length),Et+=W,at=rn(0,at-W),on(At,W),X&&(P.charge=yi(1,P.charge+W/1.14)),Ii(W),an(W),Dn&&ze(W),q&&Yf(W),P.phase){case"casting":Et>=Rt&&(U.copy(nt),Gt());break;case"waiting":Vf(W);break;case"bite":ri(),Et>hn&&(H("ripple",U,.41),hn=Et+.36),Et>(P.xr?3.5:2.95)&&we("Bal\u0131k yemi b\u0131rakt\u0131. \u015Eamand\u0131ra bat\u0131nca \xE7ek.");break;case"fight":un(W);break;case"landed":fn(W);break;case"lost":P.tension*=Math.exp(-W*6),Et>3.5&&mt();break}return OA(),zf(),P}return Yo(),{update:Jf,action:Nt,status:P,reset:ct,setStation:Yo,setNight:S,pose:N}}var Sw=[[0,7.5],[7.5,13.75],[13.75,15],[15,15.7],[15.7,15.9],[15.9,16.2],[16.2,16.6],[16.6,17],[17,17.6],[17.6,18.6],[18.6,19.5],[19.5,20.25]],Iw={grab:[5,.47,1.12,.11,1.5],drop:[5,.58,.77,.1,1.6],bait:[11,.4,1.3,.22,1.5],cast:[3,.66,1,.37,2],splash:[2,.91,1.27,.26,9],bite:[6,.85,1.07,.23,12],hook:[7,.48,1.19,.19,9],reel:[4,.45,1.07,.047,2],pull:[7,.4,.86,.21,8],land:[8,.68,.94,.38,2.8],release:[2,.69,.8,.39,4],lost:[6,.5,.66,.4,8],ripple:[6,.18,.78,.36,7]};function Gf(){let i,t,e,n,s=!1,r=0,o=0,a=0,l,c,u=Object.create(null),A=new fe,h=new _,f=new _,g=new _;function m(B,x,Q,D,y,C,M=1,b=!1,F=0){let[L,k]=Sw[B],K=i.createBufferSource(),O=i.createGain();K.buffer=e,K.playbackRate.value=Q,O.gain.value=x,K.connect(O);let q;Number.isFinite(D)&&Number.isFinite(y)&&Number.isFinite(C)?(q=i.createPanner(),q.panningModel="equalpower",q.refDistance=M,q.rolloffFactor=.82,q.distanceModel="inverse",q.setPosition(D,y,C),O.connect(q),q.connect(t)):O.connect(t);let V=i.currentTime+F;return b?(K.loop=!0,K.loopStart=L,K.loopEnd=k,K.start(V,L+(k-L)*Math.random())):(r++,K.onended=()=>{r--,K.disconnect(),O.disconnect(),q?.disconnect()},K.start(V,L,k-L)),O.gain}async function p(){let B=await fetch("./assets/sound-shore.wav");if(!B.ok)throw Error(String(B.status));e=await i.decodeAudioData(await B.arrayBuffer()),l=m(0,.097,.94,void 0,0,0,1,!0),m(0,.073,1.06,14,5,5,11,!0),c=m(1,.148,.933,-3,0,12.6,3.7,!0),m(1,.143,1.074,3.8,0,11,4.7,!0),o=i.currentTime+3.6,a=i.currentTime+1.2,s&&t.gain.setTargetAtTime(.77,i.currentTime,.27)}function d(B){s=!!B;let x=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!x||!s&&!i))try{i||(i=new x({latencyHint:"interactive"}),t=i.createGain(),t.gain.value=0,t.connect(i.destination)),s&&(i.state!=="running"&&i.resume().catch(()=>{}),n||(n=p().catch(()=>{n=null,e=null}))),t.gain.setTargetAtTime(s&&e?.77:0,i.currentTime,s?.092:.024)}catch{s=!1}}function w(B,x={}){let Q=Iw[B];if(!s||!e||!Q||r>=17)return;let D=i.currentTime,[y,C,M,b,F]=Q;if(D-(u[B]??-100)<b)return;u[B]=D;let L=Math.min(1,Math.max(0,x.strength??.75)),{x:k,y:K,z:O}=x,q=C*(.48+.52*L);m(y,q,M*(.92+.16*Math.random()),k,K,O,F),(B==="bite"||B==="hook")&&m(4,.27,B==="bite"?1.41:.9,k,K,O,12,!1,.06),(B==="grab"||B==="drop")&&m(11,.16,1.36,k,K,O,1.5,!1,.016)}function E(B,x,Q){if(!s||!e||!Q||i.state!=="running")return;Q.getWorldPosition?Q.getWorldPosition(g):g.copy(Q.position),Q.getWorldQuaternion?Q.getWorldQuaternion(A):A.copy(Q.quaternion),h.set(0,0,-1).applyQuaternion(A),f.set(0,1,0).applyQuaternion(A);let D=i.listener;D.positionX?(D.positionX.value=g.x,D.positionY.value=g.y,D.positionZ.value=g.z,D.forwardX.value=h.x,D.forwardY.value=h.y,D.forwardZ.value=h.z,D.upX.value=f.x,D.upY.value=f.y,D.upZ.value=f.z):(D.setPosition(g.x,g.y,g.z),D.setOrientation(h.x,h.y,h.z,f.x,f.y,f.z));let y=i.currentTime;if(y>=o){let C=Math.random()*Math.PI*2;m(Math.random()<.62?9:10,.073,.87+Math.random()*.26,22*Math.sin(C),6,17*Math.cos(C),13),o=y+8.4+19.7*Math.random()}if(y>=a){let C=Math.random()>.5?1:-1;m(8,.076,.65+Math.random()*.26,C*(2+Math.random()*4),0,14+Math.random()*4,4),l.setTargetAtTime(.067+Math.random()*.053,y,1.7),c.setTargetAtTime(.102+Math.random()*.069,y,1.5),a=y+2.7+4.5*Math.random()}}return{enable:d,emit:w,update:E}}var qi=_,kA=fe,sl=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip",...["index","middle","ring","pinky"].flatMap(i=>["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(t=>i+"-finger-"+t))],bw=[4,9,14,19,24],Tw=new qi(0,1,0),_w=new qi,ji=new qi,Nf=new qi,HA=new kA,kf=new Ae;function Hf(i,t){let e=new Gn(new Mn(1,8,5),new en({roughness:.78}),32);e.frustumCulled=!1,e.visible=!1,i.add(e);let n=new pt(2114388),s=new pt(16294219),r=new pt(3562600),o={side:t,position:new qi,quaternion:new kA,grip:!1,trigger:!1,hand:!1,point:new qi},a=sl.map(()=>new qi),l=new kA,c=new qi,u=t==="left"?-1:1;function A(g,m,p,d,w,E){kf.compose(g,m,c.set(p,d,w)),e.setMatrixAt(e.count,kf),e.setColorAt(e.count++,E)}function h(){let{position:g,quaternion:m,grip:p,trigger:d,hand:w}=o,E=(B,x,Q)=>_w.set(B*u,x,Q).applyQuaternion(m).add(g);if(e.visible=!0,e.count=0,w)for(let B=1;B<sl.length;B++){let x=a[B],Q=a[B===1||B%5===0?0:B-1];ji.subVectors(x,Q);let D=ji.length();if(D>.21||D<.002)continue;let y=B%5===0?.014:.009;HA.setFromUnitVectors(Tw,ji.normalize()),A(Nf.addVectors(Q,x).multiplyScalar(.5),HA,y,D*.52+.006,y,bw.includes(B)?s:r)}else{A(E(.026,-.002,.019),m,.034,.055,.06,n),A(E(.035,-.026,.072),m,.034,.049,.042,r),A(E(.035,-.024,.086),m,.036,.051,.017,s);for(let B=0;B<4;B++){let x=.031-B*.023,Q=B?p:d||p;A(E(.006,x,-.027),m,.03,.013,.017,r),A(E(-.019,x,Q?-.011:-.048),m,.014,.012,Q?.027:.032,Q?n:r)}A(E(-.015,.042,.007),m,.029,.016,.022,s)}e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}function f(g,m,p,d){let w=g.hand,E=g.gripSpace&&m.getPose(g.gripSpace,p)?.transform;if(o.hand=!!w,w){for(let B=0;B<sl.length;B++){let x=w.get(sl[B]);if(!x)return null;let Q=m.getJointPose(x,p);if(!Q)return null;a[B].copy(Q.transform.position).applyMatrix4(d.matrixWorld)}o.point.lerpVectors(a[4],a[9],.5),o.position.lerpVectors(a[0],a[10],.71),o.grip=a[4].distanceTo(a[14])<(o.grip?.043:.026)||a[19].distanceTo(a[0])<(o.grip?.09:.071),o.trigger=a[4].distanceTo(a[9])<(o.trigger?.038:.023),o.grip&&!o.trigger&&o.point.lerpVectors(a[4],a[14],.5)}else{if(!E)return null;o.position.copy(E.position).applyMatrix4(d.matrixWorld),o.point.copy(o.position),o.grip=(g.gamepad?.buttons[1]?.value??0)>(o.grip?.3:.56),o.trigger=(g.gamepad?.buttons[0]?.value??0)>(o.trigger?.22:.54)}return E?o.quaternion.copy(d.quaternion).multiply(l.copy(E.orientation)):o.quaternion.setFromUnitVectors(ji.set(0,0,-1),Nf.subVectors(a[10],a[0]).normalize()),h(),o}return{mesh:e,pose:f}}function Fw(i){let t=document.createElement("canvas");t.width=1024,t.height=154;let e=t.getContext("2d"),n=new co(t);n.colorSpace=Je,n.minFilter=xn,n.generateMipmaps=!1;let s=new se(new Nn(1.94,.292),new Pn({map:n,transparent:!0,depthWrite:!1}));s.position.set(0,1.14,11.78),s.rotation.x=-.32,s.visible=!1,i.add(s);let r="";return{mesh:s,update(o,a=!1,l=""){let c=o.xr?o.hint:"Sap\u0131 kavra  \xB7  El takibinde ba\u015F ve orta parma\u011F\u0131 birle\u015Ftir",u=Math.round(Math.min(1,o.phase==="fight"?o.tension:o.charge)*36),A=o.label+c+u+o.report+a+l;if(r===A)return;r=A,e.clearRect(0,0,1024,154),e.fillStyle="#0b232dd4",e.beginPath(),e.roundRect(0,0,1024,154,30),e.fill(),e.textAlign="center",e.font="bold 41px sans-serif",e.fillStyle="#ffcb87";let h=l&&["rack","ready","waiting","lost"].includes(o.phase);e.fillText(o.phase==="landed"?a?"Yeni rekor \xB7 "+o.length+" cm \xB7 "+o.weight.toFixed(2).replace(".",",")+" kg":o.report:o.label+(h?"     \u2022     "+l:""),512,54,955),e.font="34px sans-serif",e.fillStyle="#ffffff",e.fillText(c,512,108,972),e.fillStyle=o.tension>.77?"#ff7251":"#68ebcd",e.fillRect(44,130,26*u,8),n.needsUpdate=!0}}}function Of(i,t,e){let{rig:n,renderer:s,scene:r,cam:o}=i,a=s.xr;a.enabled=!0,a.cameraAutoUpdate=!1,a.setReferenceSpaceType("local-floor");let l={left:Hf(r,"left"),right:Hf(r,"right")},c=Fw(r),u=0,A=!1,h=!1,f=!1,g=null,m=[];async function p(){if(g)return;let B=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking","bounded-floor"]});g=B,B.addEventListener("end",()=>{g=null,c.mesh.visible=!1;for(let x of Object.values(l))x.mesh.visible=!1;n.rotation.set(0,0,0),n.position.set(u,.6,14.4),o.position.set(0,1.61,0),o.rotation.set(-.092,0,0,"YXZ"),A=h=f=!1,t.reset(),e(),queueMicrotask(i.resize)},{once:!0});try{await a.setSession(B),a.setFoveation?.(.5)}catch(x){throw await B.end(),x}c.mesh.visible=!0}function d(B){let x=a.getReferenceSpace(),Q=B.getViewerPose(x);if(m.length=0,!Q){for(let C of Object.values(l))C.mesh.visible=!1;return m}if(!A){let C=Q.transform.position,M=new Re().setFromQuaternion(HA.copy(Q.transform.orientation),"YXZ");n.rotation.y=-M.y,ji.set(C.x,C.y,C.z).applyQuaternion(n.quaternion),n.position.set(u-ji.x,.6+Math.max(0,1.52-ji.y),14.4-ji.z),A=!0}n.updateMatrixWorld(!0);for(let C of Object.values(l))C.mesh.visible=!1;let D=!1,y=!1;for(let C of g.inputSources){let M=C.handedness;if(!l[M])continue;let b=l[M].pose(C,B,x,n);b&&m.push(b),D||=!!C.gamepad?.buttons[4]?.pressed,y||=!!C.gamepad?.buttons[5]?.pressed}return D&&!h&&t.action("bait"),y&&!f&&(t.reset(),A=!1),f=y,h=D,a.updateCamera(o),m}function w(B,x){if(!(!g||!["grab","bait","cast","bite","hook","pull","land","lost","reel"].includes(B)))for(let Q of g.inputSources)Q.handedness===x.side&&Q.gamepad?.hapticActuators?.[0]?.pulse?.(Math.min(1,x.strength||.3),B==="bite"?210:B==="reel"?12:72)?.catch?.(()=>{})}function E(B){u=B,c.mesh.position.x=B,A=!1}return{start:p,scan:d,pulse:w,show:c.update,setStation:E}}var Pt=i=>document.getElementById(i),Rw={crew:"M2 20v-1a6 6 0 0 1 12 0v1M8 3a4 4 0 1 0 .01 8A4 4 0 0 0 8 3M15 4a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 5 5v1",book:"M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3zM12 7v13",save:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",moon:"M20.5 14a9 9 0 0 1-11-11 9.4 9.4 0 1 0 11 11M17 2v6m-3-3h6M20 9v3m-1.5-1.5h3",dawn:"M7 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",hook:"M12 6V15a5 5 0 0 1-10 0v-4l4 4M12 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4 M16 4q6 3 5 10 M18 15l3 4 2-4",compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16.5 7.5l-3 6-6 3 3-6z",vr:"M5 5h14q3 0 3 3v9q0 2-3 2h-3l-4-4-4 4H5q-3 0-3-2V8q0-3 3-3M9 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M18 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",fish:"M22 12Q14 2 5 11L1 7v10l4-4q9 9 17-1M16 11h1M9 8l1-3 4 2",sound:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14",off:"M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5",close:"M6 6l12 12m0-12L6 18",look:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 12h.1",help:"M9 9a3.2 3.2 0 1 1 5 2.6Q12 13 12 14M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",full:"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5",reset:"M4 10a8 8 0 1 1 2 8M4 5v6h6"},Oo=i=>'<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+Rw[i]+'"/></svg>';for(let i of document.querySelectorAll("[data-icon]"))i.innerHTML=Oo(i.dataset.icon);for(let i of["look","reset","help","full","close"])Pt(i).innerHTML=Oo(i);async function Uw(){let i=await Df(),{cam:t,rig:e,renderer:n,scene:s,head:r,water:o}=i,a=Gf(),l=0,c,u,A="intro",h=0,f=!1,g=!1,m=null,p,d=!1,w=Vu(),E=Wu(s),B=Pf({scene:s,emit(U,et){U==="land"&&w.register(et,C,h,A==="xr"),E.emit(U,et),(U==="ripple"||U==="splash")&&o.splash(et.x,et.z,et.strength),a.emit(U,et),u?.pulse(U,et)}});u=Of(i,B,()=>F("intro"));let x=new Set,Q=new bt;function D(U){f=U,a.enable(f),Pt("sound").innerHTML=Oo(f?"sound":"off"),Pt("sound").setAttribute("aria-label",f?"Sesi kapat":"Sesi a\xE7")}D(!1),Pt("sound").onclick=()=>{g=!0,D(!f)};function y(){!f&&!g&&D(!0)}let C=!1;Pt("dusk").innerHTML=Oo("moon"),Pt("dusk").onclick=()=>c.change();function M(U){C=U,i.setNight(C),B.setNight(C),Pt("dusk").innerHTML=Oo(C?"dawn":"moon"),Pt("dusk").title=C?"G\xFCn do\u011Fumu":"Kuzey \u0131\u015F\u0131klar\u0131",Pt("dusk").setAttribute("aria-label",Pt("dusk").title),A==="intro"&&(t.rotation.x=C?.148:.022)}function b(){t.rotation.set(-.037,0,0,"YXZ")}function F(U){A=U,document.body.dataset.mode=A,B.reset(),E.reset(),x.clear(),Q.set(0,0),e.rotation.set(0,0,0),t.position.set(0,1.61,0),A==="intro"?(e.position.set(-2.87,1.34,21.42),t.rotation.set(C?.148:.022,t.aspect<.9?-.205:-.124,0,"YXZ")):A==="walk"?(e.position.set(1.2,ve(1.2,67),67),t.rotation.set(.088,.052,0,"YXZ")):(e.position.set(l,.6,14.4),b(),A==="fish"&&(B.action("primary",!0),B.action("primary",!1))),i.headPose(),B.update(.001,h,r,[])}F("intro");function L(){A==="fish"&&B.action("primary",!1),x.clear(),Q.set(0,0),m=null,d=!0}function k(){document.querySelector("dialog[open]")||(d=!1,p=void 0)}function K(U,et,Bt){if(l=U,i.groupPier(Bt),n.shadowMap.needsUpdate=!0,i.setNight(C),B.setStation(U,et||74553),B.setNight(C),u.setStation(U),A==="xr"){e.position.x=U;return}Bt||A==="fish"?F("fish"):A==="walk"&&F("intro")}c=ku({o:i,fish:B,station:K,lighting:M,night:()=>C,mode:()=>A,suspend:L,resume:k,startSound:y}),Pt("start").onclick=Pt("back").onclick=()=>{y(),F("fish")},Pt("walk").onclick=()=>{y(),F("walk")},Pt("home").onclick=()=>F("intro"),Pt("look").onclick=b,Pt("reset").onclick=()=>{B.reset(),E.reset()},Pt("bait").onclick=()=>B.action("bait"),Pt("full").hidden=!document.fullscreenEnabled,Pt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pt("full").hidden=!0}};function O(U){Pt("screenGuide").hidden=U,Pt("vrGuide").hidden=!U,Pt("headset").classList.toggle("on",U),Pt("normal").classList.toggle("on",!U)}Pt("normal").onclick=()=>O(!1),Pt("headset").onclick=()=>O(!0),Pt("help").onclick=()=>{O(!1),L(),Pt("guide").showModal()},Pt("close").onclick=()=>{Pt("guide").close(),k()},Pt("guide").onclose=Pt("album").onclose=k,Pt("log").onclick=Pt("openLog").onclick=()=>{n.xr.isPresenting||(L(),w.render(),Pt("album").showModal(),Pt("album").scrollTop=0)},Pt("closeBook").onclick=()=>{Pt("album").close(),k()},navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(U=>Pt("vr").hidden=!U).catch(()=>{}),Pt("vr").onclick=async()=>{try{y(),F("xr"),await u.start()}catch(U){F("intro"),O(!0),Pt("guide").showModal(),console.warn("VR oturumu ba\u015Flayamad\u0131",U)}},document.addEventListener("visibilitychange",()=>{x.clear(),document.hidden&&B.action("primary",!1),a.enable(f&&!document.hidden)}),window.addEventListener("keydown",U=>{d||U.target?.tagName==="INPUT"||n.xr.isPresenting||U.altKey||U.ctrlKey||U.metaKey||(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(U.code)&&U.preventDefault(),!U.repeat&&(U.code==="Enter"&&document.activeElement?.tagName==="BUTTON"||(x.add(U.code),U.code==="Escape"&&F("intro"),U.code==="KeyM"&&Pt("sound").click(),U.code==="KeyN"&&Pt("dusk").click(),U.code==="KeyJ"&&Pt("log").click(),A==="intro"&&U.code==="Enter"&&(Pt("start").click(),U.preventDefault()),A==="fish"&&(U.code==="Space"&&B.action("primary",!0),U.code==="KeyY"&&B.action("bait"),U.code==="KeyR"&&Pt("reset").click()))))}),window.addEventListener("keyup",U=>{x.delete(U.code),A==="fish"&&U.code==="Space"&&B.action("primary",!1)}),window.addEventListener("blur",()=>{x.clear(),B.action("primary",!1),Q.set(0,0),m=null});function q(U,et,Bt,Tt){let T=-1;U.addEventListener("pointerdown",Mt=>{T<0&&Mt.button===0&&(T=Mt.pointerId,U.setPointerCapture(T),et(Mt))}),U.addEventListener("pointermove",Mt=>{Mt.pointerId===T&&Bt(Mt)});let zt=Mt=>{T===Mt.pointerId&&(T=-1,Tt(Mt))};for(let Mt of["pointerup","pointercancel","lostpointercapture"])U.addEventListener(Mt,zt)}q(Pt("cast"),()=>B.action("primary",!0),()=>{},()=>B.action("primary",!1)),q(Pt("view"),U=>{m=[U.clientX,U.clientY]},U=>{if(!m||d)return;let et=2.14/Math.max(innerHeight,470),Bt=A==="fish"?c.active?2.28:1.02:1/0;t.rotation.y=Yn.clamp(t.rotation.y-(U.clientX-m[0])*et,-Bt,Bt),t.rotation.x=Yn.clamp(t.rotation.x-(U.clientY-m[1])*et,-1.38,1.38),m=[U.clientX,U.clientY]},()=>{m=null});let V=Pt("stick");function P(U){let et=V.getBoundingClientRect();Q.set((U.clientX-et.left-49)/32,(U.clientY-et.top-49)/32).clampLength(0,1),V.firstChild.style.transform="translate("+Q.x*30+"px,"+Q.y*30+"px)"}q(V,P,P,()=>{Q.set(0,0),V.firstChild.style.transform=""});function tt(U,et){return Math.abs(U)>41||et>71||et<-41?null:c.active&&Math.abs(U)<8.78&&et>13.38&&et<16.83||Math.abs(U)<1.52&&et>13.38&&et<22.65?.6:Math.abs(U)<4.9&&Math.abs(et-50)<5.35?Math.abs(U)<.77&&et>51.2?3.3:null:xi(U,et)<1.035||Xc.some(([Bt,Tt,T])=>(U-Bt)**2+(et-Tt)**2<(T+.245)**2)?null:ve(U,et)}let ut=new _,kt=new _(0,1,0);function Kt(U){let et=(Tt,T)=>+(x.has(Tt)||x.has(T));ut.set(Q.x+et("KeyD","ArrowRight")-et("KeyA","ArrowLeft"),0,Q.y+et("KeyS","ArrowDown")-et("KeyW","ArrowUp")),ut.clampLength(0,1).applyAxisAngle(kt,t.rotation.y).multiplyScalar(U*(x.has("ShiftLeft")?6.45:3.45));let Bt=e.position;for(let Tt of["x","z"]){let T=Bt[Tt];Bt[Tt]+=ut[Tt];let zt=tt(Bt.x,Bt.z);zt===null||Math.abs(zt-Bt.y)>.83?Bt[Tt]=T:Bt.y=Yn.lerp(Bt.y,zt,1-Math.exp(-19*U))}}let Zt=document.querySelector(".meter"),Ct=Zt.firstChild;function z(U,et){Pt(U).textContent!==et&&(Pt(U).textContent=et)}function nt(U){z("n",String(w.count)),z("cast",U.label),z("hint",U.phase==="landed"&&w.record&&w.count>1?"Yeni rekor \xB7 "+U.length+" cm \xB7 "+U.weight.toFixed(2).replace(".",",")+" kg":U.hint),z("bait",U.distance>0?U.distance.toFixed(1).replace(".",",")+" m":U.bait+"  \u21BB");let et=!["ready","rack"].includes(U.phase);Pt("bait").disabled!==et&&(Pt("bait").disabled=et),Pt("action").dataset.phase!==U.phase&&(Pt("action").dataset.phase=U.phase),Pt("action").classList.toggle("hot",U.tension>.775),Zt.hidden=U.phase!=="fight"&&!U.charge,Zt.hidden||(Ct.style.transform="scaleX("+Math.min(1,U.tension||U.charge)+")")}function dt(U,et){if(d&&!et)return;let Bt=p===void 0?.016:Math.max(0,Math.min(.064,(U-p)*.001));p=U,h+=Bt,A==="walk"&&Kt(Bt);let Tt=et?u.scan(et):[];i.headPose();let T=B.update(Bt,h,r,Tt);et?u.show(T,w.record&&w.count>1,c.score):A==="fish"&&nt(T),a.update(Bt,h,r),E.update(Bt),c.tick(Bt,T),i.draw(Bt,h,i.low||!!et),!et&&A==="fish"&&w.shot(T,h,n.domElement),document.body.classList.contains("loaded")||document.body.classList.add("loaded")}n.setAnimationLoop(dt)}Uw().catch(i=>{console.error(i),document.querySelector("#load small").textContent="G\xF6l y\xFCklenemedi. Sayfay\u0131 yenileyip tekrar dene."});
