var yA=0,zl=1,SA=2;var yo=1,IA=2,Zn=3,fi=0,qt=1,St=2,pi=0,os=1,So=2,Jl=3,Wl=4,bA=5,Pi=100,TA=101,_A=102,FA=103,RA=104,UA=200,LA=201,PA=202,GA=203,wa=204,Ea=205,kA=206,NA=207,HA=208,OA=209,YA=210,VA=211,zA=212,JA=213,WA=214,qa=0,ja=1,$a=2,as=3,ec=4,tc=5,nc=6,ic=7,Io=0,KA=1,XA=2,mi=0,ZA=1,qA=2,jA=3,$A=4,eu=5,tu=6,nu=7;var Kl=300,As=301,us=302,sc=303,rc=304,bo=306,Xs=1e3,Li=1001,Ca=1002,gn=1003,iu=1004;var To=1005;var Cn=1006,oc=1007;var qn=1008;var On=1009,Xl=1010,Zl=1011,cr=1012,ac=1013,Ji=1014,Yn=1015,lr=1016,cc=1017,lc=1018,hr=1020,ql=35902,jl=35899,$l=1021,eh=1022,Tn=1023,Zs=1026,Ar=1027,hc=1028,Ac=1029,th=1030,uc=1031;var fc=1033,_o=33776,Fo=33777,Ro=33778,Uo=33779,dc=35840,gc=35841,pc=35842,mc=35843,Bc=36196,wc=37492,Ec=37496,Cc=37808,xc=37809,Mc=37810,Qc=37811,vc=37812,Dc=37813,yc=37814,Sc=37815,Ic=37816,bc=37817,Tc=37818,_c=37819,Fc=37820,Rc=37821,Uc=36492,Lc=36494,Pc=36495,Gc=36283,kc=36284,Nc=36285,Hc=36286;var Kr=2300,xa=2301,ma=2302,Pl=2400,Gl=2401,kl=2402;var su=3200,ru=3201;var Lo=0,ou=1,Bi="",Wt="srgb",cs="srgb-linear",Xr="linear",gt="srgb";var rs=7680;var Nl=519,au=512,cu=513,lu=514,nh=515,hu=516,Au=517,uu=518,fu=519,Ma=35044,jn=35048;var ih="300 es",Pn=2e3,Zr=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,Vr=Math.PI/180,qs=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function rd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function od(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function ad(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function cd(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ad(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ud(i,e){return i+Math.random()*(e-i)}function fd(i){return i*(.5-Math.random())}function dd(i){i!==void 0&&(qh=i);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gd(i){return i*Vr}function pd(i){return i*qs}function md(i){return(i&i-1)===0&&i!==0}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),A=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),u=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*A,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*A,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*A,a*l);break;case"XZX":i.set(a*A,c*g,c*u,a*l);break;case"YXY":i.set(c*u,a*A,c*g,a*l);break;case"ZYZ":i.set(c*g,c*u,a*A,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vn={DEG2RAD:Vr,RAD2DEG:qs,generateUUID:Ai,clamp:nt,euclideanModulo:sh,mapLinear:rd,inverseLerp:od,lerp:zr,damp:ad,pingpong:cd,smoothstep:ld,smootherstep:hd,randInt:Ad,randFloat:ud,randFloatSpread:fd,seededRandom:dd,degToRad:gd,radToDeg:pd,isPowerOfTwo:md,ceilPowerOfTwo:Bd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Ed,normalize:dt,denormalize:Ln},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],f=r[o+0],u=r[o+1],g=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=A,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=m;return}if(h!==m||c!==f||l!==u||A!==g){let p=1-a,d=c*f+l*u+A*g+h*m,B=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let C=Math.sqrt(E),Q=Math.atan2(C,d*B);p=Math.sin(p*Q)/C,a=Math.sin(a*Q)/C}let w=a*B;if(c=c*p+f*w,l=l*p+u*w,A=A*p+g*w,h=h*p+m*w,p===1-a){let C=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=C,l*=C,A*=C,h*=C}}e[t]=c,e[t+1]=l,e[t+2]=A,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+A*h+c*u-l*f,e[t+1]=c*g+A*f+l*h-a*u,e[t+2]=l*g+A*u+a*f-c*h,e[t+3]=A*g-a*h-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),h=a(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*A*h+l*u*g,this._y=l*u*h-f*A*g,this._z=l*A*g+f*u*h,this._w=l*A*h-f*u*g;break;case"YXZ":this._x=f*A*h+l*u*g,this._y=l*u*h-f*A*g,this._z=l*A*g-f*u*h,this._w=l*A*h+f*u*g;break;case"ZXY":this._x=f*A*h-l*u*g,this._y=l*u*h+f*A*g,this._z=l*A*g+f*u*h,this._w=l*A*h-f*u*g;break;case"ZYX":this._x=f*A*h-l*u*g,this._y=l*u*h+f*A*g,this._z=l*A*g-f*u*h,this._w=l*A*h+f*u*g;break;case"YZX":this._x=f*A*h+l*u*g,this._y=l*u*h+f*A*g,this._z=l*A*g-f*u*h,this._w=l*A*h-f*u*g;break;case"XZY":this._x=f*A*h-l*u*g,this._y=l*u*h-f*A*g,this._z=l*A*g+f*u*h,this._w=l*A*h+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],A=t[6],h=t[10],f=n+a+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(A-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(A-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+A)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+A)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,A=t._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),A=Math.atan2(l,a),h=Math.sin((1-t)*A)/l,f=Math.sin(t*A)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),A=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*A,this.y=n+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new _,jh=new lt,Ze=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let A=this.elements;return A[0]=e,A[1]=s,A[2]=a,A[3]=t,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],h=n[7],f=n[2],u=n[5],g=n[8],m=s[0],p=s[3],d=s[6],B=s[1],E=s[4],w=s[7],C=s[2],Q=s[5],v=s[8];return r[0]=o*m+a*B+c*C,r[3]=o*p+a*E+c*Q,r[6]=o*d+a*w+c*v,r[1]=l*m+A*B+h*C,r[4]=l*p+A*E+h*Q,r[7]=l*d+A*w+h*v,r[2]=f*m+u*B+g*C,r[5]=f*p+u*E+g*Q,r[8]=f*d+u*w+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],A=e[8];return t*o*A-t*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],A=e[8],h=A*o-a*l,f=a*c-A*r,u=l*r-o*c,g=t*h+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=h*m,e[1]=(s*l-A*n)*m,e[2]=(a*n-s*o)*m,e[3]=f*m,e[4]=(A*t-s*c)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new Ze;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=js("canvas");return i.style.display="block",i}var $h={};function $s(i){i in $h||($h[i]=!0,console.warn(i))}function gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var eA=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tA=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:eA,fromXYZ:tA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:eA,fromXYZ:tA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var at=Cd();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=js("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xd=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fl(s[o].image)):r.push(fl(s[o]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,dl=new _,sn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Cn,o=qn,a=Tn,c=On,l=i.DEFAULT_ANISOTROPY,A=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ai(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Kl;sn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],A=c[4],h=c[8],f=c[1],u=c[5],g=c[9],m=c[2],p=c[6],d=c[10];if(Math.abs(A-f)<.01&&Math.abs(h-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(A+f)<.1&&Math.abs(h+m)<.1&&Math.abs(g+p)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(u+1)/2,C=(d+1)/2,Q=(A+f)/4,v=(h+m)/4,y=(g+p)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=Q/n,r=v/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=Q/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=y/r),this.set(n,s,r,t),this}let B=Math.sqrt((p-g)*(p-g)+(h-m)*(h-m)+(f-A)*(f-A));return Math.abs(B)<.001&&(B=1),this.x=(p-g)/B,this.y=(h-m)/B,this.z=(f-A)/B,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Wo.subVectors(this.max,Pr),Us.subVectors(e.a,Pr),Ls.subVectors(e.b,Pr),Ps.subVectors(e.c,Pr),Ii.subVectors(Ls,Us),bi.subVectors(Ps,Ls),ts.subVectors(Us,Ps);let t=[0,-Ii.z,Ii.y,0,-bi.z,bi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,bi.z,0,-bi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-bi.y,bi.x,0,-ts.y,ts.x,0];return!gl(t,Us,Ls,Ps,Wo)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,Us,Ls,Ps,Wo))?!1:(Ko.crossVectors(Ii,bi),t=[Ko.x,Ko.y,Ko.z],gl(t,Us,Ls,Ps,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new _,new _,new _,new _,new _,new _,new _,new _],Fn=new _,Jo=new pn,Us=new _,Ls=new _,Ps=new _,Ii=new _,bi=new _,ts=new _,Pr=new _,Wo=new _,Ko=new _,ns=new _;function gl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),l=t.dot(ns),A=n.dot(ns);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var Qd=new pn,Gr=new _,pl=new _,_t=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(pl)),this.expandByPoint(Gr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ai=new _,ml=new _,Xo=new _,Ti=new _,Bl=new _,Zo=new _,wl=new _,tr=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xo),a=Ti.dot(this.direction),c=-Ti.dot(Xo),l=Ti.lengthSq(),A=Math.abs(1-o*o),h,f,u,g;if(A>0)if(h=o*c-a,f=o*a-c,g=r*A,h>=0)if(f>=-g)if(f<=g){let m=1/A;h*=m,f*=m,u=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(Xo,f),u}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),A>=0?(r=(e.min.y-f.y)*A,o=(e.max.y-f.y)*A):(r=(e.max.y-f.y)*A,o=(e.min.y-f.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){Bl.subVectors(t,e),Zo.subVectors(n,e),wl.crossVectors(Bl,Zo);let o=this.direction.dot(wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Zo.crossVectors(Ti,Zo));if(c<0)return null;let l=a*this.direction.dot(Bl.cross(Ti));if(l<0||c+l>o)return null;let A=-a*Ti.dot(wl);return A<0?null:this.at(A/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,c,l,A,h,f,u,g,m,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,A,h,f,u,g,m,p)}set(e,t,n,s,r,o,a,c,l,A,h,f,u,g,m,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=A,d[10]=h,d[14]=f,d[3]=u,d[7]=g,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*A,u=o*h,g=a*A,m=a*h;t[0]=c*A,t[4]=-c*h,t[8]=l,t[1]=u+g*l,t[5]=f-m*l,t[9]=-a*c,t[2]=m-f*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*A,u=c*h,g=l*A,m=l*h;t[0]=f+m*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*h,t[5]=o*A,t[9]=-a,t[2]=u*a-g,t[6]=m+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*A,u=c*h,g=l*A,m=l*h;t[0]=f-m*a,t[4]=-o*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*A,t[9]=m-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*A,u=o*h,g=a*A,m=a*h;t[0]=c*A,t[4]=g*l-u,t[8]=f*l+m,t[1]=c*h,t[5]=m*l+f,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,u=o*l,g=a*c,m=a*l;t[0]=c*A,t[4]=m-f*h,t[8]=g*h+u,t[1]=h,t[5]=o*A,t[9]=-a*A,t[2]=-l*A,t[6]=u*h+g,t[10]=f-m*h}else if(e.order==="XZY"){let f=o*c,u=o*l,g=a*c,m=a*l;t[0]=c*A,t[4]=-h,t[8]=l*A,t[1]=f*h+m,t[5]=o*A,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*A,t[10]=m*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,Dd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),_i.crossVectors(n,wn),_i.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),_i.crossVectors(n,wn)),_i.normalize(),qo.crossVectors(wn,_i),s[0]=_i.x,s[4]=qo.x,s[8]=wn.x,s[1]=_i.y,s[5]=qo.y,s[9]=wn.y,s[2]=_i.z,s[6]=qo.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],h=n[5],f=n[9],u=n[13],g=n[2],m=n[6],p=n[10],d=n[14],B=n[3],E=n[7],w=n[11],C=n[15],Q=s[0],v=s[4],y=s[8],M=s[12],x=s[1],T=s[5],F=s[9],U=s[13],k=s[2],P=s[6],H=s[10],X=s[14],O=s[3],se=s[7],R=s[11],ue=s[15];return r[0]=o*Q+a*x+c*k+l*O,r[4]=o*v+a*T+c*P+l*se,r[8]=o*y+a*F+c*H+l*R,r[12]=o*M+a*U+c*X+l*ue,r[1]=A*Q+h*x+f*k+u*O,r[5]=A*v+h*T+f*P+u*se,r[9]=A*y+h*F+f*H+u*R,r[13]=A*M+h*U+f*X+u*ue,r[2]=g*Q+m*x+p*k+d*O,r[6]=g*v+m*T+p*P+d*se,r[10]=g*y+m*F+p*H+d*R,r[14]=g*M+m*U+p*X+d*ue,r[3]=B*Q+E*x+w*k+C*O,r[7]=B*v+E*T+w*P+C*se,r[11]=B*y+E*F+w*H+C*R,r[15]=B*M+E*U+w*X+C*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],A=e[2],h=e[6],f=e[10],u=e[14],g=e[3],m=e[7],p=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*u-n*c*u)+m*(+t*c*u-t*l*f+r*o*f-s*o*u+s*l*A-r*c*A)+p*(+t*l*h-t*a*u-r*o*h+n*o*u+r*a*A-n*l*A)+d*(-s*a*A-t*c*h+t*a*f+s*o*h-n*o*f+n*c*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],A=e[8],h=e[9],f=e[10],u=e[11],g=e[12],m=e[13],p=e[14],d=e[15],B=h*p*l-m*f*l+m*c*u-a*p*u-h*c*d+a*f*d,E=g*f*l-A*p*l-g*c*u+o*p*u+A*c*d-o*f*d,w=A*m*l-g*h*l+g*a*u-o*m*u-A*a*d+o*h*d,C=g*h*c-A*m*c-g*a*f+o*m*f+A*a*p-o*h*p,Q=t*B+n*E+s*w+r*C;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/Q;return e[0]=B*v,e[1]=(m*f*r-h*p*r-m*s*u+n*p*u+h*s*d-n*f*d)*v,e[2]=(a*p*r-m*c*r+m*s*l-n*p*l-a*s*d+n*c*d)*v,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*u-n*c*u)*v,e[4]=E*v,e[5]=(A*p*r-g*f*r+g*s*u-t*p*u-A*s*d+t*f*d)*v,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*d-t*c*d)*v,e[7]=(o*f*r-A*c*r+A*s*l-t*f*l-o*s*u+t*c*u)*v,e[8]=w*v,e[9]=(g*h*r-A*m*r-g*n*u+t*m*u+A*n*d-t*h*d)*v,e[10]=(o*m*r-g*a*r+g*n*l-t*m*l-o*n*d+t*a*d)*v,e[11]=(A*a*r-o*h*r-A*n*l+t*h*l+o*n*u-t*a*u)*v,e[12]=C*v,e[13]=(A*m*s-g*h*s+g*n*f-t*m*f-A*n*p+t*h*p)*v,e[14]=(g*a*s-o*m*s-g*n*c+t*m*c+o*n*p-t*a*p)*v,e[15]=(o*h*s-A*a*s+A*n*c-t*h*c-o*n*f+t*a*f)*v,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,A=o+o,h=a+a,f=r*l,u=r*A,g=r*h,m=o*A,p=o*h,d=a*h,B=c*l,E=c*A,w=c*h,C=n.x,Q=n.y,v=n.z;return s[0]=(1-(m+d))*C,s[1]=(u+w)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(u-w)*Q,s[5]=(1-(f+d))*Q,s[6]=(p+B)*Q,s[7]=0,s[8]=(g+E)*v,s[9]=(p-B)*v,s[10]=(1-(f+m))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,A=1/o,h=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=A,Rn.elements[5]*=A,Rn.elements[6]*=A,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn,c=!1){let l=this.elements,A=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),g,m;if(c)g=r/(o-r),m=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Zr)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,c=!1){let l=this.elements,A=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),g,m;if(c)g=1/(o-r),m=o/(o-r);else if(a===Pn)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===Zr)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new _,Rn=new ct,vd=new _(0,0,0),Dd=new _(1,1,1),_i=new _,qo=new _,wn=new _,nA=new ct,iA=new lt,Ft=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iA.setFromEuler(this),this.setFromQuaternion(iA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ft.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yd=0,sA=new _,ks=new lt,ci=new ct,jo=new _,kr=new _,Sd=new _,Id=new lt,rA=new _(1,0,0),oA=new _(0,1,0),aA=new _(0,0,1),cA={type:"added"},bd={type:"removed"},Ns={type:"childadded",child:null},El={type:"childremoved",child:null},It=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Ft,n=new lt,s=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(rA,e)}rotateY(e){return this.rotateOnAxis(oA,e)}rotateZ(e){return this.rotateOnAxis(aA,e)}translateOnAxis(e,t){return sA.copy(e).applyQuaternion(this.quaternion),this.position.add(sA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rA,e)}translateY(e){return this.translateOnAxis(oA,e)}translateZ(e){return this.translateOnAxis(aA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(kr,jo,this.up):ci.lookAt(jo,kr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(ci),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cA),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cA),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),A=o(e.images),h=o(e.shapes),f=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new _(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new _,li=new _,Cl=new _,hi=new _,Hs=new _,Os=new _,lA=new _,xl=new _,Ml=new _,Ql=new _,vl=new Mt,Dl=new Mt,yl=new Mt,Ui=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),li.subVectors(n,t),Cl.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(li),c=Un.dot(Cl),l=li.dot(li),A=li.dot(Cl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,u=(l*c-a*A)*f,g=(o*A-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vl.setScalar(0),Dl.setScalar(0),yl.setScalar(0),vl.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),li.subVectors(e,t),Un.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Os.subVectors(r,n),xl.subVectors(e,n);let c=Hs.dot(xl),l=Os.dot(xl);if(c<=0&&l<=0)return t.copy(n);Ml.subVectors(e,s);let A=Hs.dot(Ml),h=Os.dot(Ml);if(A>=0&&h<=A)return t.copy(s);let f=c*h-A*l;if(f<=0&&c>=0&&A<=0)return o=c/(c-A),t.copy(n).addScaledVector(Hs,o);Ql.subVectors(e,r);let u=Hs.dot(Ql),g=Os.dot(Ql);if(g>=0&&u<=g)return t.copy(r);let m=u*l-c*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Os,a);let p=A*g-u*h;if(p<=0&&h-A>=0&&u-g>=0)return lA.subVectors(r,s),a=(h-A)/(h-A+(u-g)),t.copy(s).addScaledVector(lA,a);let d=1/(p+m+f);return o=m*d,a=f*d,t.copy(n).addScaledVector(Hs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=sh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return at.workingToColorSpace(nn.copy(this),e),Math.round(nt(nn.r*255,0,255))*65536+Math.round(nt(nn.g*255,0,255))*256+Math.round(nt(nn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=A,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Wt){at.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL($o);let n=zr(Fi.h,$o.h,t),s=zr(Fi.s,$o.s,t),r=zr(Fi.l,$o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new pe;pe.NAMES=pu;var Td=0,In=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=os,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ea,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new _,ea=new Re,_d=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}},$r=class extends Dt{constructor(e,t,n){super(new Int8Array(e),t,n)}},ls=class extends Dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var eo=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var to=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Le=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fd=0,yn=new ct,Il=new It,Ys=new _,En=new pn,Nr=new pn,Jt=new _,qe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?to:eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(En.min,Nr.min),En.expandByPoint(Jt),Jt.addVectors(En.max,Nr.max),En.expandByPoint(Jt)):(En.expandByPoint(Nr.min),En.expandByPoint(Nr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)Jt.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(e,l),Jt.add(Ys)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let y=0;y<n.count;y++)a[y]=new _,c[y]=new _;let l=new _,A=new _,h=new _,f=new Re,u=new Re,g=new Re,m=new _,p=new _;function d(y,M,x){l.fromBufferAttribute(n,y),A.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,y),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),A.sub(l),h.sub(l),u.sub(f),g.sub(f);let T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(m.copy(A).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(T),p.copy(h).multiplyScalar(u.x).addScaledVector(A,-g.x).multiplyScalar(T),a[y].add(m),a[M].add(m),a[x].add(m),c[y].add(p),c[M].add(p),c[x].add(p))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let y=0,M=B.length;y<M;++y){let x=B[y],T=x.start,F=x.count;for(let U=T,k=T+F;U<k;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new _,w=new _,C=new _,Q=new _;function v(y){C.fromBufferAttribute(s,y),Q.copy(C);let M=a[y];E.copy(M),E.sub(C.multiplyScalar(C.dot(M))).normalize(),w.crossVectors(Q,M);let T=w.dot(c[y])<0?-1:1;o.setXYZW(y,E.x,E.y,E.z,T)}for(let y=0,M=B.length;y<M;++y){let x=B[y],T=x.start,F=x.count;for(let U=T,k=T+F;U<k;U+=3)v(e.getX(U+0)),v(e.getX(U+1)),v(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new _,r=new _,o=new _,a=new _,c=new _,l=new _,A=new _,h=new _;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),m=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(A),c.add(A),l.add(A),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),n.setXYZ(f+0,A.x,A.y,A.z),n.setXYZ(f+1,A.x,A.y,A.z),n.setXYZ(f+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,A=a.itemSize,h=a.normalized,f=new l.constructor(c.length*A),u=0,g=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*A;for(let d=0;d<A;d++)f[g++]=l[u++]}return new Dt(f,A,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let f=l[A],u=e(f,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];A.push(u.toJSON(e.data))}A.length>0&&(s[c]=A,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(t))}let r=e.morphAttributes;for(let l in r){let A=[],h=r[l];for(let f=0,u=h.length;f<u;f++)A.push(h[f].clone(t));this.morphAttributes[l]=A}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hA=new ct,is=new tr,ta=new _t,AA=new _,na=new _,ia=new _,sa=new _,bl=new _,ra=new _,uA=new _,oa=new _,it=class extends It{constructor(e=new qe,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=a[c],h=r[c];A!==0&&(bl.fromBufferAttribute(h,e),o?ra.addScaledVector(bl,A):ra.addScaledVector(bl.sub(t),A))}t.add(ra)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(ta.containsPoint(is.origin)===!1&&(is.intersectSphere(ta,AA)===null||is.origin.distanceToSquared(AA)>(e.far-e.near)**2))&&(hA.copy(r).invert(),is.copy(e.ray).applyMatrix4(hA),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){let p=f[g],d=o[p.materialIndex],B=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let w=B,C=E;w<C;w+=3){let Q=a.getX(w),v=a.getX(w+1),y=a.getX(w+2);s=aa(this,d,e,n,l,A,h,Q,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=g,d=m;p<d;p+=3){let B=a.getX(p),E=a.getX(p+1),w=a.getX(p+2);s=aa(this,o,e,n,l,A,h,B,E,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){let p=f[g],d=o[p.materialIndex],B=Math.max(p.start,u.start),E=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let w=B,C=E;w<C;w+=3){let Q=w,v=w+1,y=w+2;s=aa(this,d,e,n,l,A,h,Q,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let p=g,d=m;p<d;p+=3){let B=p,E=p+1,w=p+2;s=aa(this,o,e,n,l,A,h,B,E,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Rd(i,e,t,n,s,r,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===fi,a),c===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function aa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,sa);let A=Rd(i,e,t,n,na,ia,sa,uA);if(A){let h=new _;Ui.getBarycoord(uA,na,ia,sa,h),s&&(A.uv=Ui.getInterpolatedAttribute(s,a,c,l,h,new Re)),r&&(A.uv1=Ui.getInterpolatedAttribute(r,a,c,l,h,new Re)),o&&(A.normal=Ui.getInterpolatedAttribute(o,a,c,l,h,new _),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new _,materialIndex:0};Ui.getNormal(na,ia,sa,f.normal),A.face=f,A.barycoord=h}return A}var Xn=class i extends qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(A,3)),this.setAttribute("uv",new Le(h,2));function g(m,p,d,B,E,w,C,Q,v,y,M){let x=w/v,T=C/y,F=w/2,U=C/2,k=Q/2,P=v+1,H=y+1,X=0,O=0,se=new _;for(let R=0;R<H;R++){let ue=R*T-U;for(let Fe=0;Fe<P;Fe++){let Ke=Fe*x-F;se[m]=Ke*B,se[p]=ue*E,se[d]=k,l.push(se.x,se.y,se.z),se[m]=0,se[p]=0,se[d]=Q>0?1:-1,A.push(se.x,se.y,se.z),h.push(Fe/v),h.push(1-R/y),X+=1}}for(let R=0;R<y;R++)for(let ue=0;ue<v;ue++){let Fe=f+ue+P*R,Ke=f+ue+P*(R+1),$e=f+(ue+1)+P*(R+1),Oe=f+(ue+1)+P*R;c.push(Fe,Ke,Oe),c.push(Ke,$e,Oe),O+=6}a.addGroup(u,O,M),u+=O,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ud(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var mu={clone:fs,merge:on},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},no=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new _,fA=new Re,dA=new Re,Lt=class extends no{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,fA,dA),t.subVectors(dA,fA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,zs=1,nr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Vs,zs,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Vs,zs,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Vs,zs,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Vs,zs,e,t);a.layers=this.layers,this.add(a);let c=new Lt(Vs,zs,e,t);c.layers=this.layers,this.add(c);let l=new Lt(Vs,zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,A),e.setRenderTarget(h,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},io=class extends sn{constructor(e=[],t=As,n,s,r,o,a,c,l,A){super(e,t,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:pi});r.uniforms.tEquirect.value=t;let o=new it(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Cn),new nr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Pt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),d=this._getHandJoint(l,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=A.position.distanceTo(h.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ro=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new _,Gi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ca=new _,gA=new _,ao=class extends It{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ca.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(ca);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ca.setFromMatrixPosition(e.matrixWorld),gA.setFromMatrixPosition(this.matrixWorld);let n=ca.distanceTo(gA)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let o=t[s].distance;if(t[s].object.visible&&(o-=o*t[s].hysteresis),n>=o)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}};var ya=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=gn,A=gn,h,f){super(null,o,a,c,l,A,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new ct,pA=new ct,la=[],mA=new pn,kd=new ct,Hr=new it,Or=new _t,kn=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),mA.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(mA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Or.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),pA.multiplyMatrices(n,Js),Hr.matrixWorld=pA,Hr.raycast(e,la);for(let o=0,a=la.length;o<a;o++){let c=la[o];c.instanceId=r,c.object=this,t.push(c)}la.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,hc,Yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tl=new _,Nd=new _,Hd=new Ze,Kn=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tl.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new _t,Od=new Re(.5,.5),ha=new _,ki=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],f=r[6],u=r[7],g=r[8],m=r[9],p=r[10],d=r[11],B=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-o,u-A,d-g,C-B).normalize(),s[1].setComponents(l+o,u+A,d+g,C+B).normalize(),s[2].setComponents(l+a,u+h,d+m,C+E).normalize(),s[3].setComponents(l-a,u-h,d-m,C-E).normalize(),n)s[4].setComponents(c,f,p,w).normalize(),s[5].setComponents(l-c,u-f,d-p,C-w).normalize();else if(s[4].setComponents(l-c,u-f,d-p,C-w).normalize(),t===Pn)s[5].setComponents(l+c,u+f,d+p,C+w).normalize();else if(t===Zr)s[5].setComponents(c,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=Od.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ni=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new _,Ia=new _,BA=new ct,Yr=new tr,Aa=new _t,_l=new _,wA=new _,or=class extends It{constructor(e=new qe,t=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),Ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(Ia);e.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;BA.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(BA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,A=n.index,f=n.attributes.position;if(A!==null){let u=Math.max(0,o.start),g=Math.min(A.count,o.start+o.count);for(let m=u,p=g-1;m<p;m+=l){let d=A.getX(m),B=A.getX(m+1),E=ua(this,e,Yr,c,d,B,m);E&&t.push(E)}if(this.isLineLoop){let m=A.getX(g-1),p=A.getX(u),d=ua(this,e,Yr,c,m,p,g-1);d&&t.push(d)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let m=u,p=g-1;m<p;m+=l){let d=ua(this,e,Yr,c,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=ua(this,e,Yr,c,g-1,u,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ua(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,Ia,_l,wA)>n)return;_l.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_l);if(!(l<e.near||l>e.far))return{distance:l,point:wA.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var EA=new _,CA=new _,co=class extends or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)EA.fromBufferAttribute(t,s),CA.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+EA.distanceTo(CA);e.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ba=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xA=new ct,Hl=new tr,fa=new _t,da=new _,lo=class extends It{constructor(e=new qe,t=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;xA.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(xA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,m=u;g<m;g++){let p=l.getX(g);da.fromBufferAttribute(h,p),MA(da,p,c,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let g=f,m=u;g<m;g++)da.fromBufferAttribute(h,g),MA(da,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function MA(i,e,t,n,s,r,o){let a=Hl.distanceSqToPoint(i);if(a<t){let c=new _;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends sn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ao=class extends sn{constructor(e,t,n=Ji,s,r,o,a=gn,c=gn,l,A=Zs,h=1){if(A!==Zs&&A!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uo=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var fo=class i extends qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new _,A=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let u=n+h/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[f]/e+1)/2,A.y=(o[f+1]/e+1)/2,c.push(A.x,A.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gi=class i extends qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],f=[],u=[],g=0,m=[],p=n/2,d=0;B(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(A),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(u,2));function B(){let w=new _,C=new _,Q=0,v=(t-e)/n;for(let y=0;y<=r;y++){let M=[],x=y/r,T=x*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,k=U*c+a,P=Math.sin(k),H=Math.cos(k);C.x=T*P,C.y=-x*n+p,C.z=T*H,h.push(C.x,C.y,C.z),w.set(P,v,H).normalize(),f.push(w.x,w.y,w.z),u.push(U,1-x),M.push(g++)}m.push(M)}for(let y=0;y<s;y++)for(let M=0;M<r;M++){let x=m[M][y],T=m[M+1][y],F=m[M+1][y+1],U=m[M][y+1];(e>0||M!==0)&&(A.push(x,T,U),Q+=3),(t>0||M!==r-1)&&(A.push(T,F,U),Q+=3)}l.addGroup(d,Q,0),d+=Q}function E(w){let C=g,Q=new Re,v=new _,y=0,M=w===!0?e:t,x=w===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*x,0),f.push(0,x,0),u.push(.5,.5),g++;let T=g;for(let F=0;F<=s;F++){let k=F/s*c+a,P=Math.cos(k),H=Math.sin(k);v.x=M*H,v.y=p*x,v.z=M*P,h.push(v.x,v.y,v.z),f.push(0,x,0),Q.x=P*.5+.5,Q.y=H*.5*x+.5,u.push(Q.x,Q.y),g++}for(let F=0;F<s;F++){let U=C+F,k=T+F;w===!0?A.push(k,k+1,U):A.push(k+1,k,U),y+=3}l.addGroup(d,y,w===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ta=class i extends qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),A(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(B){let E=new _,w=new _,C=new _;for(let Q=0;Q<t.length;Q+=3)u(t[Q+0],E),u(t[Q+1],w),u(t[Q+2],C),c(E,w,C,B)}function c(B,E,w,C){let Q=C+1,v=[];for(let y=0;y<=Q;y++){v[y]=[];let M=B.clone().lerp(w,y/Q),x=E.clone().lerp(w,y/Q),T=Q-y;for(let F=0;F<=T;F++)F===0&&y===Q?v[y][F]=M:v[y][F]=M.clone().lerp(x,F/T)}for(let y=0;y<Q;y++)for(let M=0;M<2*(Q-y)-1;M++){let x=Math.floor(M/2);M%2===0?(f(v[y][x+1]),f(v[y+1][x]),f(v[y][x])):(f(v[y][x+1]),f(v[y+1][x+1]),f(v[y+1][x]))}}function l(B){let E=new _;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(B),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function A(){let B=new _;for(let E=0;E<r.length;E+=3){B.x=r[E+0],B.y=r[E+1],B.z=r[E+2];let w=p(B)/2/Math.PI+.5,C=d(B)/Math.PI+.5;o.push(w,1-C)}g(),h()}function h(){for(let B=0;B<o.length;B+=6){let E=o[B+0],w=o[B+2],C=o[B+4],Q=Math.max(E,w,C),v=Math.min(E,w,C);Q>.9&&v<.1&&(E<.2&&(o[B+0]+=1),w<.2&&(o[B+2]+=1),C<.2&&(o[B+4]+=1))}}function f(B){r.push(B.x,B.y,B.z)}function u(B,E){let w=B*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function g(){let B=new _,E=new _,w=new _,C=new _,Q=new Re,v=new Re,y=new Re;for(let M=0,x=0;M<r.length;M+=9,x+=6){B.set(r[M+0],r[M+1],r[M+2]),E.set(r[M+3],r[M+4],r[M+5]),w.set(r[M+6],r[M+7],r[M+8]),Q.set(o[x+0],o[x+1]),v.set(o[x+2],o[x+3]),y.set(o[x+4],o[x+5]),C.copy(B).add(E).add(w).divideScalar(3);let T=p(C);m(Q,x+0,B,T),m(v,x+2,E,T),m(y,x+4,w,T)}}function m(B,E,w,C){C<0&&B.x===1&&(o[E]=B.x-1),w.x===0&&w.z===0&&(o[E]=C/2/Math.PI+.5)}function p(B){return Math.atan2(B.z,-B.x)}function d(B){return Math.atan2(-B.y,Math.sqrt(B.x*B.x+B.z*B.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},go=class i extends Ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let A=n[s],f=n[s+1]-A,u=(o-A)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new _);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new _,s=[],r=[],o=[],a=new _,c=new ct;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new _)}r[0]=new _,o[0]=new _;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);A<=l&&(l=A,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(nt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},po=class extends bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*A-u*h+this.aX,l=f*h+u*A+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_a=class extends po{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let f=(o-r)/l-(a-r)/(l+A)+(a-o)/A,u=(a-o)/A-(c-o)/(A+h)+(c-a)/h;f*=A,u*=A,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ga=new _,Fl=new ah,Rl=new ah,Ul=new ah,Hi=class extends bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(A),u);m<1e-4&&(m=1),g<1e-4&&(g=m),p<1e-4&&(p=m),Fl.initNonuniformCatmullRom(l.x,h.x,f.x,A.x,g,m,p),Rl.initNonuniformCatmullRom(l.y,h.y,f.y,A.y,g,m,p),Ul.initNonuniformCatmullRom(l.z,h.z,f.z,A.z,g,m,p)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(l.x,h.x,f.x,A.x,this.tension),Rl.initCatmullRom(l.y,h.y,f.y,A.y,this.tension),Ul.initCatmullRom(l.z,h.z,f.z,A.z,this.tension));return n.set(Fl.calc(c),Rl.calc(c),Ul.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function QA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Yd(i,e){let t=1-i;return t*t*e}function Vd(i,e){return 2*(1-i)*i*e}function zd(i,e){return i*i*e}function Jr(i,e,t,n){return Yd(i,e)+Vd(i,t)+zd(i,n)}function Jd(i,e){let t=1-i;return t*t*t*e}function Wd(i,e){let t=1-i;return 3*t*t*i*e}function Kd(i,e){return 3*(1-i)*i*i*e}function Xd(i,e){return i*i*i*e}function Wr(i,e,t,n,s){return Jd(i,e)+Wd(i,t)+Kd(i,n)+Xd(i,s)}var Fa=class extends bn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,s.x,r.x,o.x,a.x),Wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends bn{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,s.x,r.x,o.x,a.x),Wr(e,s.y,r.y,o.y,a.y),Wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends bn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends bn{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends bn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oi=class extends bn{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y),Jr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(QA(a,c.x,l.x,A.x,h.x),QA(a,c.y,l.y,A.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Zd=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:Hi,CubicBezierCurve:Fa,CubicBezierCurve3:Ra,EllipseCurve:po,LineCurve:Ua,LineCurve3:La,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Oi,SplineCurve:Ga});var Nn=class i extends qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,h=e/a,f=t/c,u=[],g=[],m=[],p=[];for(let d=0;d<A;d++){let B=d*f-o;for(let E=0;E<l;E++){let w=E*h-r;g.push(w,-B,0),m.push(0,0,1),p.push(E/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let B=0;B<a;B++){let E=B+l*d,w=B+l*(d+1),C=B+1+l*(d+1),Q=B+1+l*d;u.push(E,w,Q),u.push(w,C,Q)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xn=class i extends qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new _,f=new _,u=[],g=[],m=[],p=[];for(let d=0;d<=n;d++){let B=[],E=d/n,w=0;d===0&&o===0?w=.5/t:d===n&&c===Math.PI&&(w=-.5/t);for(let C=0;C<=t;C++){let Q=C/t;h.x=-e*Math.cos(s+Q*r)*Math.sin(o+E*a),h.y=e*Math.cos(o+E*a),h.z=e*Math.sin(s+Q*r)*Math.sin(o+E*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),p.push(Q+w,1-E),B.push(l++)}A.push(B)}for(let d=0;d<n;d++)for(let B=0;B<t;B++){let E=A[d][B+1],w=A[d][B],C=A[d+1][B],Q=A[d+1][B+1];(d!==0||o>0)&&u.push(E,w,Q),(d!==n-1||c<Math.PI)&&u.push(w,C,Q)}this.setIndex(u),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(m,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mo=class i extends qe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],A=new _,h=new _,f=new _;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let m=g/s*r,p=u/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(m),h.y=(e+t*Math.cos(p))*Math.sin(m),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),A.x=e*Math.cos(m),A.y=e*Math.sin(m),f.subVectors(h,A).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let m=(s+1)*u+g-1,p=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,B=(s+1)*u+g;o.push(m,p,B),o.push(p,d,B)}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yi=class i extends qe{constructor(e=new Oi(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new _,c=new _,l=new Re,A=new _,h=[],f=[],u=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(u,2));function m(){for(let E=0;E<t;E++)p(E);p(r===!1?t:0),B(),d()}function p(E){A=e.getPointAt(E/t,A);let w=o.normals[E],C=o.binormals[E];for(let Q=0;Q<=s;Q++){let v=Q/s*Math.PI*2,y=Math.sin(v),M=-Math.cos(v);c.x=M*w.x+y*C.x,c.y=M*w.y+y*C.y,c.z=M*w.z+y*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=A.x+n*c.x,a.y=A.y+n*c.y,a.z=A.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let E=1;E<=t;E++)for(let w=1;w<=s;w++){let C=(s+1)*(E-1)+(w-1),Q=(s+1)*E+(w-1),v=(s+1)*E+w,y=(s+1)*(E-1)+w;g.push(C,Q,y),g.push(Q,v,y)}}function B(){for(let E=0;E<=t;E++)for(let w=0;w<=s;w++)l.x=E/t,l.y=w/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rn=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bo=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hn=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ka=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gl:r=e,a=2*t-n;break;case kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gl:o=e,c=2*n-t;break;case kl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,A=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),m=g*g,p=m*g,d=-f*p+2*f*m-f*g,B=(1+f)*p+(-1.5-2*f)*m+(-.5+f)*g+1,E=(-1-u)*p+(1.5+u)*m+.5*g,w=u*p-u*m;for(let C=0;C!==a;++C)r[C]=d*o[A+C]+B*o[l+C]+E*o[c+C]+w*o[h+C];return r}},Oa=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,A=(n-t)/(s-t),h=1-A;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*A;return r}},Ya=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],A=e[a+1];if(l!==A&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,u=h+n;for(let g=0;g!==n;++g){let m=t[h+g];if(m!==t[f+g]||m!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[h+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=xa;var Vi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Kr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var za=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var Ja=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let A=l+a;l!==A;l+=4)lt.slerpFlat(r,0,o,l-a,o,l,c);return r}},wo=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Mn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Kr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ka=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],g=l[h+1];if(u.global&&(u.lastIndex=0),u.test(A))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Oc=new Ka,ar=class{constructor(e){this.manager=e!==void 0?e:Oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new WeakMap,Xa=class extends ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ws.get(o);h===void 0&&(h=[],Ws.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=js("img");function c(){A(),t&&t(this);let h=Ws.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];u.onLoad&&u.onLoad(this)}Ws.delete(this),r.manager.itemEnd(e)}function l(h){A(),s&&s(h),Ba.remove(`image:${e}`);let f=Ws.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(h)}Ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function A(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Eo=class extends ar{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new Xa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Co=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xo=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new ct,vA=new _,DA=new _,Ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vA.setFromMatrixPosition(e.matrixWorld),t.position.copy(vA),DA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(DA),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mo=class extends no{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yl=class extends Ol{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qo=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vo=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Za=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ch="\\[\\]\\.:\\/",jd=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",$d="[^"+ch.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",lh),tg=/(WCOD+)?/.source.replace("WCOD",$d),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),sg=new RegExp("^"+eg+tg+ng+ig+"$"),rg=["material","materials","bones","map"],Vl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let A=0;A<e.length;A++)if(e[A].name===l){l=A;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Vl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zw=new Float32Array(1);var Do=class extends oo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function hh(i,e,t,n){let s=og(n);switch(t){case $l:return i*e;case hc:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case th:return i*e*2/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case _o:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case mc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(i,8)*Math.max(e,8)/2;case Bc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Lc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function og(i){switch(i){case On:case Xl:return{byteLength:1,components:1};case cr:case Zl:case lr:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case Ji:case ac:case Yn:return{byteLength:4,components:1};case ql:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ag(i){let e=new WeakMap;function t(a,c){let l=a.array,A=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,A),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let A=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,A);else{h.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<h.length;u++){let g=h[f],m=h[u];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,h[f]=m)}h.length=f+1;for(let u=0,g=h.length;u<g;u++){let m=h[u];i.bufferSubData(l,m.start*A.BYTES_PER_ELEMENT,A,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=e.get(a);(!A||A.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,hp=`struct PhysicalMaterial {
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
}`,Ap=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,_m=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ug,alphahash_pars_fragment:fg,alphamap_fragment:dg,alphamap_pars_fragment:gg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:Bg,aomap_pars_fragment:wg,batching_pars_vertex:Eg,batching_vertex:Cg,begin_vertex:xg,beginnormal_vertex:Mg,bsdfs:Qg,iridescence_fragment:vg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:bg,color_fragment:Tg,color_pars_fragment:_g,color_pars_vertex:Fg,color_vertex:Rg,common:Ug,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Gg,displacementmap_vertex:kg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Hg,colorspace_fragment:Og,colorspace_pars_fragment:Yg,envmap_fragment:Vg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:sp,envmap_vertex:Kg,fog_vertex:Xg,fog_pars_vertex:Zg,fog_fragment:qg,fog_pars_fragment:jg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:op,lights_phong_fragment:ap,lights_phong_pars_fragment:cp,lights_physical_fragment:lp,lights_physical_pars_fragment:hp,lights_fragment_begin:Ap,lights_fragment_maps:up,lights_fragment_end:fp,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:Bp,map_pars_fragment:wp,map_particle_fragment:Ep,map_particle_pars_fragment:Cp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Qp,morphcolor_vertex:vp,morphnormal_vertex:Dp,morphtarget_pars_vertex:yp,morphtarget_vertex:Sp,normal_fragment_begin:Ip,normal_fragment_maps:bp,normal_pars_fragment:Tp,normal_pars_vertex:_p,normal_vertex:Fp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Gp,opaque_fragment:kp,packing:Np,premultiplied_alpha_fragment:Hp,project_vertex:Op,dithering_fragment:Yp,dithering_pars_fragment:Vp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Zp,skinbase_vertex:qp,skinning_pars_vertex:jp,skinning_vertex:$p,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:om,uv_pars_fragment:am,uv_pars_vertex:cm,uv_vertex:lm,worldpos_vertex:hm,background_vert:Am,background_frag:um,backgroundCube_vert:fm,backgroundCube_frag:dm,cube_vert:gm,cube_frag:pm,depth_vert:mm,depth_frag:Bm,distanceRGBA_vert:wm,distanceRGBA_frag:Em,equirect_vert:Cm,equirect_frag:xm,linedashed_vert:Mm,linedashed_frag:Qm,meshbasic_vert:vm,meshbasic_frag:Dm,meshlambert_vert:ym,meshlambert_frag:Sm,meshmatcap_vert:Im,meshmatcap_frag:bm,meshnormal_vert:Tm,meshnormal_frag:_m,meshphong_vert:Fm,meshphong_frag:Rm,meshphysical_vert:Um,meshphysical_frag:Lm,meshtoon_vert:Pm,meshtoon_frag:Gm,points_vert:km,points_frag:Nm,shadow_vert:Hm,shadow_frag:Om,sprite_vert:Ym,sprite_frag:Vm},xe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},$n={basic:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:on([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:on([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:on([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:on([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:on([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:on([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:on([xe.common,xe.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:on([xe.lights,xe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Yc={r:0,b:0,g:0},ds=new Ft,zm=new ct;function Jm(i,e,t,n,s,r,o){let a=new pe(0),c=r===!0?0:1,l,A,h=null,f=0,u=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function m(E){let w=!1,C=g(E);C===null?d(a,c):C&&C.isColor&&(d(C,1),w=!0);let Q=i.xr.getEnvironmentBlendMode();Q==="additive"?n.buffers.color.setClear(0,0,0,1,o):Q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,w){let C=g(w);C&&(C.isCubeTexture||C.mapping===bo)?(A===void 0&&(A=new it(new Xn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:fs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(Q,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(A)),ds.copy(w.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),A.material.uniforms.envMap.value=C,A.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(ds)),A.material.toneMapped=at.getTransfer(C.colorSpace)!==gt,(h!==C||f!==C.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,h=C,f=C.version,u=i.toneMapping),A.layers.enableAll(),E.unshift(A,A.geometry,A.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new it(new Nn(2,2),new yt({name:"BackgroundMaterial",uniforms:fs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(C.colorSpace)!==gt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,f=C.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,w){E.getRGB(Yc,oh(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,w,o)}function B(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),c=w,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(a,c)},render:m,addToRenderList:p,dispose:B}}function Wm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,T,F,U,k){let P=!1,H=h(U,F,T);r!==H&&(r=H,l(r.object)),P=u(x,U,F,k),P&&g(x,U,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,w(x,T,F,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function A(x){return i.deleteVertexArray(x)}function h(x,T,F){let U=F.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let P=k[T.id];P===void 0&&(P={},k[T.id]=P);let H=P[U];return H===void 0&&(H=f(c()),P[U]=H),H}function f(x){let T=[],F=[],U=[];for(let k=0;k<t;k++)T[k]=0,F[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:U,object:x,attributes:{},index:null}}function u(x,T,F,U){let k=r.attributes,P=T.attributes,H=0,X=F.getAttributes();for(let O in X)if(X[O].location>=0){let R=k[O],ue=P[O];if(ue===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor)),R===void 0||R.attribute!==ue||ue&&R.data!==ue.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(x,T,F,U){let k={},P=T.attributes,H=0,X=F.getAttributes();for(let O in X)if(X[O].location>=0){let R=P[O];R===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(R=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(R=x.instanceColor));let ue={};ue.attribute=R,R&&R.data&&(ue.data=R.data),k[O]=ue,H++}r.attributes=k,r.attributesNum=H,r.index=U}function m(){let x=r.newAttributes;for(let T=0,F=x.length;T<F;T++)x[T]=0}function p(x){d(x,0)}function d(x,T){let F=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;F[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),k[x]!==T&&(i.vertexAttribDivisor(x,T),k[x]=T)}function B(){let x=r.newAttributes,T=r.enabledAttributes;for(let F=0,U=T.length;F<U;F++)T[F]!==x[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function E(x,T,F,U,k,P,H){H===!0?i.vertexAttribIPointer(x,T,F,k,P):i.vertexAttribPointer(x,T,F,U,k,P)}function w(x,T,F,U){m();let k=U.attributes,P=F.getAttributes(),H=T.defaultAttributeValues;for(let X in P){let O=P[X];if(O.location>=0){let se=k[X];if(se===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),se!==void 0){let R=se.normalized,ue=se.itemSize,Fe=e.get(se);if(Fe===void 0)continue;let Ke=Fe.buffer,$e=Fe.type,Oe=Fe.bytesPerElement,z=$e===i.INT||$e===i.UNSIGNED_INT||se.gpuType===ac;if(se.isInterleavedBufferAttribute){let j=se.data,ve=j.stride,Ie=se.offset;if(j.isInstancedInterleavedBuffer){for(let ie=0;ie<O.locationSize;ie++)d(O.location+ie,j.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<O.locationSize;ie++)p(O.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ie=0;ie<O.locationSize;ie++)E(O.location+ie,ue/O.locationSize,$e,R,ve*Oe,(Ie+ue/O.locationSize*ie)*Oe,z)}else{if(se.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)d(O.location+j,se.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let j=0;j<O.locationSize;j++)p(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let j=0;j<O.locationSize;j++)E(O.location+j,ue/O.locationSize,$e,R,ue*Oe,ue/O.locationSize*j*Oe,z)}}else if(H!==void 0){let R=H[X];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(O.location,R);break;case 3:i.vertexAttrib3fv(O.location,R);break;case 4:i.vertexAttrib4fv(O.location,R);break;default:i.vertexAttrib1fv(O.location,R)}}}}B()}function C(){y();for(let x in n){let T=n[x];for(let F in T){let U=T[F];for(let k in U)A(U[k].object),delete U[k];delete T[F]}delete n[x]}}function Q(x){if(n[x.id]===void 0)return;let T=n[x.id];for(let F in T){let U=T[F];for(let k in U)A(U[k].object),delete U[k];delete T[F]}delete n[x.id]}function v(x){for(let T in n){let F=n[T];if(F[x.id]===void 0)continue;let U=F[x.id];for(let k in U)A(U[k].object),delete U[k];delete F[x.id]}}function y(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:Q,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:p,disableUnusedAttributes:B}}function Km(i,e,t){let n;function s(l){n=l}function r(l,A){i.drawArrays(n,l,A),t.update(A,n,1)}function o(l,A,h){h!==0&&(i.drawArraysInstanced(n,l,A,h),t.update(A,n,h))}function a(l,A,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,A,0,h);let u=0;for(let g=0;g<h;g++)u+=A[g];t.update(u,n,1)}function c(l,A,h,f){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],A[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,A,0,f,0,h);let g=0;for(let m=0;m<h;m++)g+=A[m]*f[m];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==Yn&&!y)}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",A=c(l);A!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,Q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:B,maxVaryings:E,maxFragmentUniforms:w,vertexTextures:C,maxSamples:Q}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||n!==0||s;return s=f,n=h.length,u},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=A(h,f,0)},this.setState=function(h,f,u){let g=h.clippingPlanes,m=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?A(null):l();else{let B=r?0:n,E=B*4,w=d.clippingState||null;c.value=w,w=A(g,f,E,u);for(let C=0;C!==E;++C)w[C]=t[C];d.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=B}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function A(h,f,u,g){let m=h!==null?h.length:0,p=null;if(m!==0){if(p=c.value,g!==!0||p===null){let d=u+m*4,B=f.matrixWorldInverse;a.getNormalMatrix(B),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,w=u;E!==m;++E,w+=4)o.copy(h[E]).applyMatrix4(B,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}function qm(i){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=As:a===rc&&(o.mapping=us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ir(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fr=4,Bu=[.125,.215,.35,.446,.526,.582],ms=20,Ah=new Mo,wu=new pe,uh=null,fh=0,dh=0,gh=!1,ps=(1+Math.sqrt(5))/2,ur=1/ps,Eu=[new _(-ps,ur,0),new _(ps,ur,0),new _(-ur,0,ps),new _(ur,0,ps),new _(0,ps,-ur),new _(0,ps,ur),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],jm=new _,Jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jm}=r;uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,fh,dh),this._renderer.xr.enabled=gh,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:lr,format:Tn,colorSpace:cs,depthBuffer:!1},s=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=eB(r,e,t)}return s}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,n,s,r){let c=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(wu),h.toneMapping=mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let m=new Gn({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),p=new it(new Xn,m),d=!1,B=e.background;B?B.isColor&&(m.color.copy(B),e.background=null,d=!0):(m.color.copy(wu),d=!0);for(let E=0;E<6;E++){let w=E%3;w===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+A[E],r.y,r.z)):w===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+A[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+A[E]));let C=this._cubeSize;Vc(s,w*C,E>2?C:0,C,C),h.setRenderTarget(s),d&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=B}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Vc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let A=3,h=new it(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ms-1),m=r/g,p=isFinite(r)?1+Math.floor(A*m):ms;p>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ms}`);let d=[],B=0;for(let v=0;v<ms;++v){let y=v/m,M=Math.exp(-y*y/2);d.push(M),v===0?B+=M:v<p&&(B+=2*M)}for(let v=0;v<d.length;v++)d[v]=d[v]/B;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;let w=this._sizeLods[s],C=3*w*(s>E-fr?s-E+fr:0),Q=4*(this._cubeSize-w);Vc(t,C,Q,3*w,2*w),c.setRenderTarget(t),c.render(h,Ah)}};function $m(i){let e=[],t=[],n=[],s=i,r=i-fr+1+Bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-fr?c=Bu[o-i+fr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),A=-l,h=1+l,f=[A,A,h,A,h,h,A,A,h,h,A,h],u=6,g=6,m=3,p=2,d=1,B=new Float32Array(m*g*u),E=new Float32Array(p*g*u),w=new Float32Array(d*g*u);for(let Q=0;Q<u;Q++){let v=Q%3*2/3-1,y=Q>2?0:-1,M=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];B.set(M,m*g*Q),E.set(f,p*g*Q);let x=[Q,Q,Q,Q,Q,Q];w.set(x,d*g*Q)}let C=new qe;C.setAttribute("position",new Dt(B,m)),C.setAttribute("uv",new Dt(E,p)),C.setAttribute("faceIndex",new Dt(w,d)),e.push(C),s>fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){let n=new Sn(i,e,t);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function eB(i,e,t){let n=new Float32Array(ms),s=new _(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xu(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Mu(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function tB(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===rc,A=c===As||c===us;if(l||A){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Jc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return l&&u&&u.height>0||A&&u&&s(u)?(t===null&&(t=new Jc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let A=0;A<l;A++)a[A]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nB(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function iB(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let u in f)e.update(f[u],i.ARRAY_BUFFER)}function l(h){let f=[],u=h.index,g=h.attributes.position,m=0;if(u!==null){let B=u.array;m=u.version;for(let E=0,w=B.length;E<w;E+=3){let C=B[E+0],Q=B[E+1],v=B[E+2];f.push(C,Q,Q,v,v,C)}}else if(g!==void 0){let B=g.array;m=g.version;for(let E=0,w=B.length/3-1;E<w;E+=3){let C=E+0,Q=E+1,v=E+2;f.push(C,Q,Q,v,v,C)}}else return;let p=new(rh(f)?to:eo)(f,1);p.version=m;let d=r.get(h);d&&e.remove(d),r.set(h,p)}function A(h){let f=r.get(h);if(f){let u=h.index;u!==null&&f.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:A}}function sB(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*o,g),t.update(u,n,g))}function A(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];t.update(p,n,1)}function h(f,u,g,m){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,u[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,m,0,g);let d=0;for(let B=0;B<g;B++)d+=u[B]*m[B];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A,this.renderMultiDrawInstances=h}function rB(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function oB(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],B=a.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),m===!0&&(E=3);let w=a.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let Q=new Float32Array(w*C*4*h),v=new qr(Q,w,C,h);v.type=Yn,v.needsUpdate=!0;let y=E*4;for(let x=0;x<h;x++){let T=p[x],F=d[x],U=B[x],k=w*C*4*x;for(let P=0;P<T.count;P++){let H=P*y;u===!0&&(s.fromBufferAttribute(T,P),Q[k+H+0]=s.x,Q[k+H+1]=s.y,Q[k+H+2]=s.z,Q[k+H+3]=0),g===!0&&(s.fromBufferAttribute(F,P),Q[k+H+4]=s.x,Q[k+H+5]=s.y,Q[k+H+6]=s.z,Q[k+H+7]=0),m===!0&&(s.fromBufferAttribute(U,P),Q[k+H+8]=s.x,Q[k+H+9]=s.y,Q[k+H+10]=s.z,Q[k+H+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Re(w,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function aB(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,A=c.geometry,h=e.get(c,A);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ou=new sn,Qu=new Ao(1,1),Yu=new qr,Vu=new Da,zu=new io,vu=[],Du=[],yu=new Float32Array(16),Su=new Float32Array(9),Iu=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kc(i,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cB(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function hB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function AB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function uB(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),kt(t,n)}}function fB(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),kt(t,n)}}function dB(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Gt(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),kt(t,n)}}function gB(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function mB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function BB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function wB(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function EB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function CB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function xB(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function MB(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=nh,r=Qu):r=Ou,t.setTexture2D(e||r,s)}function QB(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vu,s)}function vB(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zu,s)}function DB(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function yB(i){switch(i){case 5126:return cB;case 35664:return lB;case 35665:return hB;case 35666:return AB;case 35674:return uB;case 35675:return fB;case 35676:return dB;case 5124:case 35670:return gB;case 35667:case 35671:return pB;case 35668:case 35672:return mB;case 35669:case 35673:return BB;case 5125:return wB;case 36294:return EB;case 36295:return CB;case 36296:return xB;case 35678:case 36198:case 36298:case 36306:case 35682:return MB;case 35679:case 36299:case 36307:return QB;case 35680:case 36300:case 36308:case 36293:return vB;case 36289:case 36303:case 36311:case 36292:return DB}}function SB(i,e){i.uniform1fv(this.addr,e)}function IB(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function bB(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function TB(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function _B(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function FB(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function RB(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function UB(i,e){i.uniform1iv(this.addr,e)}function LB(i,e){i.uniform2iv(this.addr,e)}function PB(i,e){i.uniform3iv(this.addr,e)}function GB(i,e){i.uniform4iv(this.addr,e)}function kB(i,e){i.uniform1uiv(this.addr,e)}function NB(i,e){i.uniform2uiv(this.addr,e)}function HB(i,e){i.uniform3uiv(this.addr,e)}function OB(i,e){i.uniform4uiv(this.addr,e)}function YB(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ou,r[o])}function VB(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vu,r[o])}function zB(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zu,r[o])}function JB(i,e,t){let n=this.cache,s=e.length,r=Kc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yu,r[o])}function WB(i){switch(i){case 5126:return SB;case 35664:return IB;case 35665:return bB;case 35666:return TB;case 35674:return _B;case 35675:return FB;case 35676:return RB;case 5124:case 35670:return UB;case 35667:case 35671:return LB;case 35668:case 35672:return PB;case 35669:case 35673:return GB;case 5125:return kB;case 36294:return NB;case 36295:return HB;case 36296:return OB;case 35678:case 36198:case 36298:case 36306:case 35682:return YB;case 35679:case 36299:case 36307:return VB;case 35680:case 36300:case 36308:case 36293:return zB;case 36289:case 36303:case 36311:case 36292:return JB}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yB(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WB(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function bu(i,e){i.seq.push(e),i.map[e.id]=e}function KB(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bu(t,l===void 0?new mh(a,i,e):new Bh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wh(a),bu(t,h)),t=h}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);KB(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var XB=37297,ZB=0;function qB(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _u=new Ze;function jB(i){at._getMatrix(_u,at.workingColorSpace,i);let e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qB(i.getShaderSource(e),a)}else return r}function $B(i,e){let t=jB(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e0(i,e){let t;switch(e){case ZA:t="Linear";break;case qA:t="Reinhard";break;case jA:t="Cineon";break;case $A:t="ACESFilmic";break;case tu:t="AgX";break;case nu:t="Neutral";break;case eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new _;function t0(){at.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function i0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Po(i){return i!==""}function Ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(r0,a0)}var o0=new Map;function a0(i,e){let t=tt[e];if(t===void 0){let n=o0.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(c0,l0)}function l0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===IA?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function A0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case us:e="ENVMAP_TYPE_CUBE";break;case bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function f0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:e="ENVMAP_BLENDING_MULTIPLY";break;case KA:e="ENVMAP_BLENDING_MIX";break;case XA:e="ENVMAP_BLENDING_ADD";break}return e}function d0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=h0(t),l=A0(t),A=u0(t),h=f0(t),f=d0(t),u=n0(t),g=i0(r),m=s.createProgram(),p,d,B=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Po).join(`
`),d.length>0&&(d+=`
`)):(p=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),d=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+A:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?tt.tonemapping_pars_fragment:"",t.toneMapping!==mi?e0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,$B("linearToOutputTexel",t.outputColorSpace),t0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=Eh(o),o=Ru(o,t),o=Uu(o,t),a=Eh(a),a=Ru(a,t),a=Uu(a,t),o=Lu(o),a=Lu(a),t.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=B+p+o,w=B+d+a,C=Tu(s,s.VERTEX_SHADER,E),Q=Tu(s,s.FRAGMENT_SHADER,w);s.attachShader(m,C),s.attachShader(m,Q),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(C)||"",k=s.getShaderInfoLog(Q)||"",P=F.trim(),H=U.trim(),X=k.trim(),O=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,Q);else{let R=Fu(s,C,"vertex"),ue=Fu(s,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+R+`
`+ue)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(se=!1);se&&(T.diagnostics={runnable:O,programLog:P,vertexShader:{log:H,prefix:p},fragmentShader:{log:X,prefix:d}})}s.deleteShader(C),s.deleteShader(Q),y=new dr(s,m),M=s0(s,m)}let y;this.getUniforms=function(){return y===void 0&&v(this),y};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(m,XB)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZB++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=Q,this}var p0=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=p0++,this.code=e,this.usedTimes=0}};function m0(i,e,t,n,s,r,o){let a=new jr,c=new Ch,l=new Set,A=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,x,T,F,U){let k=F.fog,P=U.geometry,H=M.isMeshStandardMaterial?F.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),O=X&&X.mapping===bo?X.image.height:null,se=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let R=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ue=R!==void 0?R.length:0,Fe=0;P.morphAttributes.position!==void 0&&(Fe=1),P.morphAttributes.normal!==void 0&&(Fe=2),P.morphAttributes.color!==void 0&&(Fe=3);let Ke,$e,Oe,z;if(se){let ot=$n[se];Ke=ot.vertexShader,$e=ot.fragmentShader}else Ke=M.vertexShader,$e=M.fragmentShader,c.update(M),Oe=c.getVertexShaderID(M),z=c.getFragmentShaderID(M);let j=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,ze=!!M.map,V=!!M.matcap,b=!!X,De=!!M.aoMap,Me=!!M.lightMap,fe=!!M.bumpMap,Ee=!!M.normalMap,Xe=!!M.displacementMap,we=!!M.emissiveMap,We=!!M.metalnessMap,wt=!!M.roughnessMap,st=M.anisotropy>0,I=M.clearcoat>0,D=M.dispersion>0,Y=M.iridescence>0,$=M.sheen>0,ne=M.transmission>0,q=st&&!!M.anisotropyMap,be=I&&!!M.clearcoatMap,Ae=I&&!!M.clearcoatNormalMap,ge=I&&!!M.clearcoatRoughnessMap,Te=Y&&!!M.iridescenceMap,ae=Y&&!!M.iridescenceThicknessMap,me=$&&!!M.sheenColorMap,Pe=$&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,Be=!!M.specularColorMap,Je=!!M.specularIntensityMap,L=ne&&!!M.transmissionMap,ce=ne&&!!M.thicknessMap,he=!!M.gradientMap,ye=!!M.alphaMap,oe=M.alphaTest>0,te=!!M.alphaHash,Ce=!!M.extensions,Ye=mi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let ft={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:Ke,fragmentShader:$e,defines:M.defines,customVertexShaderID:Oe,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:cs,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:V,envMap:b,envMapMode:b&&X.mapping,envMapCubeUVHeight:O,aoMap:De,lightMap:Me,bumpMap:fe,normalMap:Ee,displacementMap:f&&Xe,emissiveMap:we,normalMapObjectSpace:Ee&&M.normalMapType===ou,normalMapTangentSpace:Ee&&M.normalMapType===Lo,metalnessMap:We,roughnessMap:wt,anisotropy:st,anisotropyMap:q,clearcoat:I,clearcoatMap:be,clearcoatNormalMap:Ae,clearcoatRoughnessMap:ge,dispersion:D,iridescence:Y,iridescenceMap:Te,iridescenceThicknessMap:ae,sheen:$,sheenColorMap:me,sheenRoughnessMap:Pe,specularMap:Ue,specularColorMap:Be,specularIntensityMap:Je,transmission:ne,transmissionMap:L,thicknessMap:ce,gradientMap:he,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:oe,alphaHash:te,combine:M.combine,mapUv:ze&&m(M.map.channel),aoMapUv:De&&m(M.aoMap.channel),lightMapUv:Me&&m(M.lightMap.channel),bumpMapUv:fe&&m(M.bumpMap.channel),normalMapUv:Ee&&m(M.normalMap.channel),displacementMapUv:Xe&&m(M.displacementMap.channel),emissiveMapUv:we&&m(M.emissiveMap.channel),metalnessMapUv:We&&m(M.metalnessMap.channel),roughnessMapUv:wt&&m(M.roughnessMap.channel),anisotropyMapUv:q&&m(M.anisotropyMap.channel),clearcoatMapUv:be&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&m(M.sheenRoughnessMap.channel),specularMapUv:Ue&&m(M.specularMap.channel),specularColorMapUv:Be&&m(M.specularColorMap.channel),specularIntensityMapUv:Je&&m(M.specularIntensityMap.channel),transmissionMapUv:L&&m(M.transmissionMap.channel),thicknessMapUv:ce&&m(M.thicknessMap.channel),alphaMapUv:ye&&m(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||st),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(ze||ye),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:we&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function d(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)x.push(T),x.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(B(x,M),E(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function B(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function E(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function w(M){let x=g[M.type],T;if(x){let F=$n[x];T=mu.clone(F.uniforms)}else T=M.uniforms;return T}function C(M,x){let T;for(let F=0,U=A.length;F<U;F++){let k=A[F];if(k.cacheKey===x){T=k,++T.usedTimes;break}}return T===void 0&&(T=new g0(i,x,M,r),A.push(T)),T}function Q(M){if(--M.usedTimes===0){let x=A.indexOf(M);A[x]=A[A.length-1],A.pop(),M.destroy()}}function v(M){c.remove(M)}function y(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:w,acquireProgram:C,releaseProgram:Q,releaseShaderCache:v,programs:A,dispose:y}}function B0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,u,g,m,p){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:u,groupOrder:g,renderOrder:h.renderOrder,z:m,group:p},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=u,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=m,d.group=p),e++,d}function a(h,f,u,g,m,p){let d=o(h,f,u,g,m,p);u.transmission>0?n.push(d):u.transparent===!0?s.push(d):t.push(d)}function c(h,f,u,g,m,p){let d=o(h,f,u,g,m,p);u.transmission>0?n.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||w0),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function A(){for(let h=e,f=i.length;h<f;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:A,sort:l}}function E0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new pe};break;case"SpotLight":t={position:new _,direction:new _,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var M0=0;function Q0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v0(i){let e=new C0,t=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new _);let s=new _,r=new ct,o=new ct;function a(l){let A=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,g=0,m=0,p=0,d=0,B=0,E=0,w=0,C=0,Q=0,v=0;l.sort(Q0);for(let M=0,x=l.length;M<x;M++){let T=l[M],F=T.color,U=T.intensity,k=T.distance,P=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)A+=F.r*U,h+=F.g*U,f+=F.b*U;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],U);v++}else if(T.isDirectionalLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let X=T.shadow,O=t.get(T);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=P,n.directionalShadowMatrix[u]=T.shadow.matrix,B++}n.directional[u]=H,u++}else if(T.isSpotLight){let H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=k,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[m]=H;let X=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,X.updateMatrices(T),T.castShadow&&Q++),n.spotLightMatrix[m]=X.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[m]=O,n.spotShadowMap[m]=P,w++}m++}else if(T.isRectAreaLight){let H=e.get(T);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=H,p++}else if(T.isPointLight){let H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let X=T.shadow,O=t.get(T);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=T.shadow.matrix,E++}n.point[g]=H,g++}else if(T.isHemisphereLight){let H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(U),H.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[d]=H,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=f;let y=n.hash;(y.directionalLength!==u||y.pointLength!==g||y.spotLength!==m||y.rectAreaLength!==p||y.hemiLength!==d||y.numDirectionalShadows!==B||y.numPointShadows!==E||y.numSpotShadows!==w||y.numSpotMaps!==C||y.numLightProbes!==v)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=B,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=w+C-Q,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=v,y.directionalLength=u,y.pointLength=g,y.spotLength=m,y.rectAreaLength=p,y.hemiLength=d,y.numDirectionalShadows=B,y.numPointShadows=E,y.numSpotShadows=w,y.numSpotMaps=C,y.numLightProbes=v,n.version=M0++)}function c(l,A){let h=0,f=0,u=0,g=0,m=0,p=A.matrixWorldInverse;for(let d=0,B=l.length;d<B;d++){let E=l[d];if(E.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(E.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(E.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Nu(i){let e=new v0(i),t=[],n=[];function s(A){l.camera=A,t.length=0,n.length=0}function r(A){t.push(A)}function o(A){n.push(A)}function a(){e.setup(t)}function c(A){e.setupView(t,A)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nu(i),e.set(s,[a])):r>=o.length?(a=new Nu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function I0(i,e,t){let n=new ki,s=new Re,r=new Re,o=new Mt,a=new ka({depthPacking:ru}),c=new Na,l={},A=t.maxTextureSize,h={[fi]:qt,[qt]:fi,[St]:St},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:y0,fragmentShader:S0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new it(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let d=this.type;this.render=function(Q,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||Q.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=d!==Zn&&this.type===Zn,k=d===Zn&&this.type!==Zn;for(let P=0,H=Q.length;P<H;P++){let X=Q[P],O=X.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let se=O.getFrameExtents();if(s.multiply(se),r.copy(O.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/se.x),s.x=r.x*se.x,O.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/se.y),s.y=r.y*se.y,O.mapSize.y=r.y)),O.map===null||U===!0||k===!0){let ue=this.type!==Zn?{minFilter:gn,magFilter:gn}:{};O.map!==null&&O.map.dispose(),O.map=new Sn(s.x,s.y,ue),O.map.texture.name=X.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let R=O.getViewportCount();for(let ue=0;ue<R;ue++){let Fe=O.getViewport(ue);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),F.viewport(o),O.updateMatrices(X,ue),n=O.getFrustum(),w(v,y,O.camera,X,this.type)}O.isPointLightShadow!==!0&&this.type===Zn&&B(O,y),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(M,x,T)};function B(Q,v){let y=e.update(m);f.defines.VSM_SAMPLES!==Q.blurSamples&&(f.defines.VSM_SAMPLES=Q.blurSamples,u.defines.VSM_SAMPLES=Q.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),Q.mapPass===null&&(Q.mapPass=new Sn(s.x,s.y)),f.uniforms.shadow_pass.value=Q.map.texture,f.uniforms.resolution.value=Q.mapSize,f.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.mapPass),i.clear(),i.renderBufferDirect(v,null,y,f,m,null),u.uniforms.shadow_pass.value=Q.mapPass.texture,u.uniforms.resolution.value=Q.mapSize,u.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.map),i.clear(),i.renderBufferDirect(v,null,y,u,m,null)}function E(Q,v,y,M){let x=null,T=y.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(T!==void 0)x=T;else if(x=y.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=x.uuid,U=v.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let P=k[U];P===void 0&&(P=x.clone(),k[U]=P,v.addEventListener("dispose",C)),x=P}if(x.visible=v.visible,x.wireframe=v.wireframe,M===Zn?x.side=v.shadowSide!==null?v.shadowSide:v.side:x.side=v.shadowSide!==null?v.shadowSide:h[v.side],x.alphaMap=v.alphaMap,x.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,x.map=v.map,x.clipShadows=v.clipShadows,x.clippingPlanes=v.clippingPlanes,x.clipIntersection=v.clipIntersection,x.displacementMap=v.displacementMap,x.displacementScale=v.displacementScale,x.displacementBias=v.displacementBias,x.wireframeLinewidth=v.wireframeLinewidth,x.linewidth=v.linewidth,y.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=i.properties.get(x);F.light=y}return x}function w(Q,v,y,M,x){if(Q.visible===!1)return;if(Q.layers.test(v.layers)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&x===Zn)&&(!Q.frustumCulled||n.intersectsObject(Q))){Q.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,Q.matrixWorld);let U=e.update(Q),k=Q.material;if(Array.isArray(k)){let P=U.groups;for(let H=0,X=P.length;H<X;H++){let O=P[H],se=k[O.materialIndex];if(se&&se.visible){let R=E(Q,se,M,x);Q.onBeforeShadow(i,Q,v,y,U,R,O),i.renderBufferDirect(y,null,U,R,Q,O),Q.onAfterShadow(i,Q,v,y,U,R,O)}}}else if(k.visible){let P=E(Q,k,M,x);Q.onBeforeShadow(i,Q,v,y,U,P,null),i.renderBufferDirect(y,null,U,P,Q,null),Q.onAfterShadow(i,Q,v,y,U,P,null)}}let F=Q.children;for(let U=0,k=F.length;U<k;U++)w(F[U],v,y,M,x)}function C(Q){Q.target.removeEventListener("dispose",C);for(let y in l){let M=l[y],x=Q.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var b0={[qa]:ja,[$a]:nc,[ec]:ic,[as]:tc,[ja]:qa,[nc]:$a,[ic]:ec,[tc]:as};function T0(i,e){function t(){let L=!1,ce=new Mt,he=null,ye=new Mt(0,0,0,0);return{setMask:function(oe){he!==oe&&!L&&(i.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){L=oe},setClear:function(oe,te,Ce,Ye,ft){ft===!0&&(oe*=Ye,te*=Ye,Ce*=Ye),ce.set(oe,te,Ce,Ye),ye.equals(ce)===!1&&(i.clearColor(oe,te,Ce,Ye),ye.copy(ce))},reset:function(){L=!1,he=null,ye.set(-1,0,0,0)}}}function n(){let L=!1,ce=!1,he=null,ye=null,oe=null;return{setReversed:function(te){if(ce!==te){let Ce=e.get("EXT_clip_control");te?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ce=te;let Ye=oe;oe=null,this.setClear(Ye)}},getReversed:function(){return ce},setTest:function(te){te?j(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(te){he!==te&&!L&&(i.depthMask(te),he=te)},setFunc:function(te){if(ce&&(te=b0[te]),ye!==te){switch(te){case qa:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=te}},setLocked:function(te){L=te},setClear:function(te){oe!==te&&(ce&&(te=1-te),i.clearDepth(te),oe=te)},reset:function(){L=!1,he=null,ye=null,oe=null,ce=!1}}}function s(){let L=!1,ce=null,he=null,ye=null,oe=null,te=null,Ce=null,Ye=null,ft=null;return{setTest:function(ot){L||(ot?j(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!L&&(i.stencilMask(ot),ce=ot)},setFunc:function(ot,hn,An){(he!==ot||ye!==hn||oe!==An)&&(i.stencilFunc(ot,hn,An),he=ot,ye=hn,oe=An)},setOp:function(ot,hn,An){(te!==ot||Ce!==hn||Ye!==An)&&(i.stencilOp(ot,hn,An),te=ot,Ce=hn,Ye=An)},setLocked:function(ot){L=ot},setClear:function(ot){ft!==ot&&(i.clearStencil(ot),ft=ot)},reset:function(){L=!1,ce=null,he=null,ye=null,oe=null,te=null,Ce=null,Ye=null,ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,A={},h={},f=new WeakMap,u=[],g=null,m=!1,p=null,d=null,B=null,E=null,w=null,C=null,Q=null,v=new pe(0,0,0),y=0,M=!1,x=null,T=null,F=null,U=null,k=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,X=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=X>=2);let se=null,R={},ue=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Ke=new Mt().fromArray(ue),$e=new Mt().fromArray(Fe);function Oe(L,ce,he,ye){let oe=new Uint8Array(4),te=i.createTexture();i.bindTexture(L,te),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<he;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ce+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return te}let z={};z[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(as),fe(!1),Ee(zl),j(i.CULL_FACE),De(pi);function j(L){A[L]!==!0&&(i.enable(L),A[L]=!0)}function ve(L){A[L]!==!1&&(i.disable(L),A[L]=!1)}function Ie(L,ce){return h[L]!==ce?(i.bindFramebuffer(L,ce),h[L]=ce,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function ie(L,ce){let he=u,ye=!1;if(L){he=f.get(ce),he===void 0&&(he=[],f.set(ce,he));let oe=L.textures;if(he.length!==oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ce=oe.length;te<Ce;te++)he[te]=i.COLOR_ATTACHMENT0+te;he.length=oe.length,ye=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ye=!0);ye&&i.drawBuffers(he)}function ze(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let V={[Pi]:i.FUNC_ADD,[TA]:i.FUNC_SUBTRACT,[_A]:i.FUNC_REVERSE_SUBTRACT};V[FA]=i.MIN,V[RA]=i.MAX;let b={[UA]:i.ZERO,[LA]:i.ONE,[PA]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[YA]:i.SRC_ALPHA_SATURATE,[HA]:i.DST_COLOR,[kA]:i.DST_ALPHA,[GA]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[OA]:i.ONE_MINUS_DST_COLOR,[NA]:i.ONE_MINUS_DST_ALPHA,[VA]:i.CONSTANT_COLOR,[zA]:i.ONE_MINUS_CONSTANT_COLOR,[JA]:i.CONSTANT_ALPHA,[WA]:i.ONE_MINUS_CONSTANT_ALPHA};function De(L,ce,he,ye,oe,te,Ce,Ye,ft,ot){if(L===pi){m===!0&&(ve(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),L!==bA){if(L!==p||ot!==M){if((d!==Pi||w!==Pi)&&(i.blendEquation(i.FUNC_ADD),d=Pi,w=Pi),ot)switch(L){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}B=null,E=null,C=null,Q=null,v.set(0,0,0),y=0,p=L,M=ot}return}oe=oe||ce,te=te||he,Ce=Ce||ye,(ce!==d||oe!==w)&&(i.blendEquationSeparate(V[ce],V[oe]),d=ce,w=oe),(he!==B||ye!==E||te!==C||Ce!==Q)&&(i.blendFuncSeparate(b[he],b[ye],b[te],b[Ce]),B=he,E=ye,C=te,Q=Ce),(Ye.equals(v)===!1||ft!==y)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ft),v.copy(Ye),y=ft),p=L,M=!1}function Me(L,ce){L.side===St?ve(i.CULL_FACE):j(i.CULL_FACE);let he=L.side===qt;ce&&(he=!he),fe(he),L.blending===os&&L.transparent===!1?De(pi):De(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ye=L.stencilWrite;a.setTest(ye),ye&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),we(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function Ee(L){L!==yA?(j(i.CULL_FACE),L!==T&&(L===zl?i.cullFace(i.BACK):L===SA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),T=L}function Xe(L){L!==F&&(H&&i.lineWidth(L),F=L)}function we(L,ce,he){L?(j(i.POLYGON_OFFSET_FILL),(U!==ce||k!==he)&&(i.polygonOffset(ce,he),U=ce,k=he)):ve(i.POLYGON_OFFSET_FILL)}function We(L){L?j(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function wt(L){L===void 0&&(L=i.TEXTURE0+P-1),se!==L&&(i.activeTexture(L),se=L)}function st(L,ce,he){he===void 0&&(se===null?he=i.TEXTURE0+P-1:he=se);let ye=R[he];ye===void 0&&(ye={type:void 0,texture:void 0},R[he]=ye),(ye.type!==L||ye.texture!==ce)&&(se!==he&&(i.activeTexture(he),se=he),i.bindTexture(L,ce||z[L]),ye.type=L,ye.texture=ce)}function I(){let L=R[se];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){Ke.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ke.copy(L))}function Pe(L){$e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),$e.copy(L))}function Ue(L,ce){let he=l.get(ce);he===void 0&&(he=new WeakMap,l.set(ce,he));let ye=he.get(L);ye===void 0&&(ye=i.getUniformBlockIndex(ce,L.name),he.set(L,ye))}function Be(L,ce){let ye=l.get(ce).get(L);c.get(ce)!==ye&&(i.uniformBlockBinding(ce,ye,L.__bindingPointIndex),c.set(ce,ye))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),A={},se=null,R={},h={},f=new WeakMap,u=[],g=null,m=!1,p=null,d=null,B=null,E=null,w=null,C=null,Q=null,v=new pe(0,0,0),y=0,M=!1,x=null,T=null,F=null,U=null,k=null,Ke.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ve,bindFramebuffer:Ie,drawBuffers:ie,useProgram:ze,setBlending:De,setMaterial:Me,setFlipSided:fe,setCullFace:Ee,setLineWidth:Xe,setPolygonOffset:we,setScissorTest:We,activeTexture:wt,bindTexture:st,unbindTexture:I,compressedTexImage2D:D,compressedTexImage3D:Y,texImage2D:Te,texImage3D:ae,updateUBOMapping:Ue,uniformBlockBinding:Be,texStorage2D:Ae,texStorage3D:ge,texSubImage2D:$,texSubImage3D:ne,compressedTexSubImage2D:q,compressedTexSubImage3D:be,scissor:me,viewport:Pe,reset:Je}}function _0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,A=new WeakMap,h,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,D){return u?new OffscreenCanvas(I,D):js("canvas")}function m(I,D,Y){let $=1,ne=st(I);if((ne.width>Y||ne.height>Y)&&($=Y/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor($*ne.width),be=Math.floor($*ne.height);h===void 0&&(h=g(q,be));let Ae=D?g(q,be):h;return Ae.width=q,Ae.height=be,Ae.getContext("2d").drawImage(I,0,0,q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+q+"x"+be+")."),Ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function B(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,D,Y,$,ne=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=D;if(D===i.RED&&(Y===i.FLOAT&&(q=i.R32F),Y===i.HALF_FLOAT&&(q=i.R16F),Y===i.UNSIGNED_BYTE&&(q=i.R8)),D===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.R8UI),Y===i.UNSIGNED_SHORT&&(q=i.R16UI),Y===i.UNSIGNED_INT&&(q=i.R32UI),Y===i.BYTE&&(q=i.R8I),Y===i.SHORT&&(q=i.R16I),Y===i.INT&&(q=i.R32I)),D===i.RG&&(Y===i.FLOAT&&(q=i.RG32F),Y===i.HALF_FLOAT&&(q=i.RG16F),Y===i.UNSIGNED_BYTE&&(q=i.RG8)),D===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RG8UI),Y===i.UNSIGNED_SHORT&&(q=i.RG16UI),Y===i.UNSIGNED_INT&&(q=i.RG32UI),Y===i.BYTE&&(q=i.RG8I),Y===i.SHORT&&(q=i.RG16I),Y===i.INT&&(q=i.RG32I)),D===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Y===i.UNSIGNED_INT&&(q=i.RGB32UI),Y===i.BYTE&&(q=i.RGB8I),Y===i.SHORT&&(q=i.RGB16I),Y===i.INT&&(q=i.RGB32I)),D===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Y===i.UNSIGNED_INT&&(q=i.RGBA32UI),Y===i.BYTE&&(q=i.RGBA8I),Y===i.SHORT&&(q=i.RGBA16I),Y===i.INT&&(q=i.RGBA32I)),D===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),D===i.RGBA){let be=ne?Xr:at.getTransfer($);Y===i.FLOAT&&(q=i.RGBA32F),Y===i.HALF_FLOAT&&(q=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(q=be===gt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function w(I,D){let Y;return I?D===null||D===Ji||D===hr?Y=i.DEPTH24_STENCIL8:D===Yn?Y=i.DEPTH32F_STENCIL8:D===cr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Ji||D===hr?Y=i.DEPTH_COMPONENT24:D===Yn?Y=i.DEPTH_COMPONENT32F:D===cr&&(Y=i.DEPTH_COMPONENT16),Y}function C(I,D){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Cn?Math.log2(Math.max(D.width,D.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?D.mipmaps.length:1}function Q(I){let D=I.target;D.removeEventListener("dispose",Q),y(D),D.isVideoTexture&&A.delete(D)}function v(I){let D=I.target;D.removeEventListener("dispose",v),x(D)}function y(I){let D=n.get(I);if(D.__webglInit===void 0)return;let Y=I.source,$=f.get(Y);if($){let ne=$[D.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(I),Object.keys($).length===0&&f.delete(Y)}n.remove(I)}function M(I){let D=n.get(I);i.deleteTexture(D.__webglTexture);let Y=I.source,$=f.get(Y);delete $[D.__cacheKey],o.memory.textures--}function x(I){let D=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(D.__webglFramebuffer[$]))for(let ne=0;ne<D.__webglFramebuffer[$].length;ne++)i.deleteFramebuffer(D.__webglFramebuffer[$][ne]);else i.deleteFramebuffer(D.__webglFramebuffer[$]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[$])}else{if(Array.isArray(D.__webglFramebuffer))for(let $=0;$<D.__webglFramebuffer.length;$++)i.deleteFramebuffer(D.__webglFramebuffer[$]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let $=0;$<D.__webglColorRenderbuffer.length;$++)D.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[$]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Y=I.textures;for(let $=0,ne=Y.length;$<ne;$++){let q=n.get(Y[$]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(Y[$])}n.remove(I)}let T=0;function F(){T=0}function U(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function k(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()}function P(I,D){let Y=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,I,D);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+D)}function H(I,D){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){z(Y,I,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+D)}function X(I,D){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){z(Y,I,D);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+D)}function O(I,D){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){j(Y,I,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+D)}let se={[Xs]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},R={[gn]:i.NEAREST,[iu]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[oc]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},ue={[au]:i.NEVER,[fu]:i.ALWAYS,[cu]:i.LESS,[nh]:i.LEQUAL,[lu]:i.EQUAL,[uu]:i.GEQUAL,[hu]:i.GREATER,[Au]:i.NOTEQUAL};function Fe(I,D){if(D.type===Yn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Cn||D.magFilter===oc||D.magFilter===To||D.magFilter===qn||D.minFilter===Cn||D.minFilter===oc||D.minFilter===To||D.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,se[D.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,se[D.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,se[D.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,R[D.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,R[D.minFilter]),D.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ue[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===gn||D.minFilter!==To&&D.minFilter!==qn||D.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Ke(I,D){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,D.addEventListener("dispose",Q));let $=D.source,ne=f.get($);ne===void 0&&(ne={},f.set($,ne));let q=k(D);if(q!==I.__cacheKey){ne[q]===void 0&&(ne[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ne[q].usedTimes++;let be=ne[I.__cacheKey];be!==void 0&&(ne[I.__cacheKey].usedTimes--,be.usedTimes===0&&M(D)),I.__cacheKey=q,I.__webglTexture=ne[q].texture}return Y}function $e(I,D,Y){return Math.floor(Math.floor(I/Y)/D)}function Oe(I,D,Y,$){let q=I.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,Y,$,D.data);else{q.sort((ae,me)=>ae.start-me.start);let be=0;for(let ae=1;ae<q.length;ae++){let me=q[be],Pe=q[ae],Ue=me.start+me.count,Be=$e(Pe.start,D.width,4),Je=$e(me.start,D.width,4);Pe.start<=Ue+1&&Be===Je&&$e(Pe.start+Pe.count-1,D.width,4)===Be?me.count=Math.max(me.count,Pe.start+Pe.count-me.start):(++be,q[be]=Pe)}q.length=be+1;let Ae=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let ae=0,me=q.length;ae<me;ae++){let Pe=q[ae],Ue=Math.floor(Pe.start/4),Be=Math.ceil(Pe.count/4),Je=Ue%D.width,L=Math.floor(Ue/D.width),ce=Be,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Je,L,ce,he,Y,$,D.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function z(I,D,Y){let $=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&($=i.TEXTURE_3D);let ne=Ke(I,D),q=D.source;t.bindTexture($,I.__webglTexture,i.TEXTURE0+Y);let be=n.get(q);if(q.version!==be.__version||ne===!0){t.activeTexture(i.TEXTURE0+Y);let Ae=at.getPrimaries(at.workingColorSpace),ge=D.colorSpace===Bi?null:at.getPrimaries(D.colorSpace),Te=D.colorSpace===Bi||Ae===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ae=m(D.image,!1,s.maxTextureSize);ae=wt(D,ae);let me=r.convert(D.format,D.colorSpace),Pe=r.convert(D.type),Ue=E(D.internalFormat,me,Pe,D.colorSpace,D.isVideoTexture);Fe($,D);let Be,Je=D.mipmaps,L=D.isVideoTexture!==!0,ce=be.__version===void 0||ne===!0,he=q.dataReady,ye=C(D,ae);if(D.isDepthTexture)Ue=w(D.format===Ar,D.type),ce&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ue,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ae.width,ae.height,0,me,Pe,null));else if(D.isDataTexture)if(Je.length>0){L&&ce&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,Je[0].width,Je[0].height);for(let oe=0,te=Je.length;oe<te;oe++)Be=Je[oe],L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Be.width,Be.height,me,Pe,Be.data):t.texImage2D(i.TEXTURE_2D,oe,Ue,Be.width,Be.height,0,me,Pe,Be.data);D.generateMipmaps=!1}else L?(ce&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,ae.width,ae.height),he&&Oe(D,ae,me,Pe)):t.texImage2D(i.TEXTURE_2D,0,Ue,ae.width,ae.height,0,me,Pe,ae.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){L&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ue,Je[0].width,Je[0].height,ae.depth);for(let oe=0,te=Je.length;oe<te;oe++)if(Be=Je[oe],D.format!==Tn)if(me!==null)if(L){if(he)if(D.layerUpdates.size>0){let Ce=hh(Be.width,Be.height,D.format,D.type);for(let Ye of D.layerUpdates){let ft=Be.data.subarray(Ye*Ce/Be.data.BYTES_PER_ELEMENT,(Ye+1)*Ce/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ye,Be.width,Be.height,1,me,ft)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Be.width,Be.height,ae.depth,me,Be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ue,Be.width,Be.height,ae.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Be.width,Be.height,ae.depth,me,Pe,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ue,Be.width,Be.height,ae.depth,0,me,Pe,Be.data)}else{L&&ce&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,Je[0].width,Je[0].height);for(let oe=0,te=Je.length;oe<te;oe++)Be=Je[oe],D.format!==Tn?me!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Be.width,Be.height,me,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ue,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Be.width,Be.height,me,Pe,Be.data):t.texImage2D(i.TEXTURE_2D,oe,Ue,Be.width,Be.height,0,me,Pe,Be.data)}else if(D.isDataArrayTexture)if(L){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ue,ae.width,ae.height,ae.depth),he)if(D.layerUpdates.size>0){let oe=hh(ae.width,ae.height,D.format,D.type);for(let te of D.layerUpdates){let Ce=ae.data.subarray(te*oe/ae.data.BYTES_PER_ELEMENT,(te+1)*oe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,me,Pe,Ce)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,Pe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ae.width,ae.height,ae.depth,0,me,Pe,ae.data);else if(D.isData3DTexture)L?(ce&&t.texStorage3D(i.TEXTURE_3D,ye,Ue,ae.width,ae.height,ae.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,Pe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ae.width,ae.height,ae.depth,0,me,Pe,ae.data);else if(D.isFramebufferTexture){if(ce)if(L)t.texStorage2D(i.TEXTURE_2D,ye,Ue,ae.width,ae.height);else{let oe=ae.width,te=ae.height;for(let Ce=0;Ce<ye;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ue,oe,te,0,me,Pe,null),oe>>=1,te>>=1}}else if(Je.length>0){if(L&&ce){let oe=st(Je[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ue,oe.width,oe.height)}for(let oe=0,te=Je.length;oe<te;oe++)Be=Je[oe],L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me,Pe,Be):t.texImage2D(i.TEXTURE_2D,oe,Ue,me,Pe,Be);D.generateMipmaps=!1}else if(L){if(ce){let oe=st(ae);t.texStorage2D(i.TEXTURE_2D,ye,Ue,oe.width,oe.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Pe,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ue,me,Pe,ae);p(D)&&d($),be.__version=q.version,D.onUpdate&&D.onUpdate(D)}I.__version=D.version}function j(I,D,Y){if(D.image.length!==6)return;let $=Ke(I,D),ne=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let q=n.get(ne);if(ne.version!==q.__version||$===!0){t.activeTexture(i.TEXTURE0+Y);let be=at.getPrimaries(at.workingColorSpace),Ae=D.colorSpace===Bi?null:at.getPrimaries(D.colorSpace),ge=D.colorSpace===Bi||be===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Te=D.isCompressedTexture||D.image[0].isCompressedTexture,ae=D.image[0]&&D.image[0].isDataTexture,me=[];for(let te=0;te<6;te++)!Te&&!ae?me[te]=m(D.image[te],!0,s.maxCubemapSize):me[te]=ae?D.image[te].image:D.image[te],me[te]=wt(D,me[te]);let Pe=me[0],Ue=r.convert(D.format,D.colorSpace),Be=r.convert(D.type),Je=E(D.internalFormat,Ue,Be,D.colorSpace),L=D.isVideoTexture!==!0,ce=q.__version===void 0||$===!0,he=ne.dataReady,ye=C(D,Pe);Fe(i.TEXTURE_CUBE_MAP,D);let oe;if(Te){L&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,Pe.width,Pe.height);for(let te=0;te<6;te++){oe=me[te].mipmaps;for(let Ce=0;Ce<oe.length;Ce++){let Ye=oe[Ce];D.format!==Tn?Ue!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,0,0,Ye.width,Ye.height,Ue,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,Je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,0,0,Ye.width,Ye.height,Ue,Be,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce,Je,Ye.width,Ye.height,0,Ue,Be,Ye.data)}}}else{if(oe=D.mipmaps,L&&ce){oe.length>0&&ye++;let te=st(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,te.width,te.height)}for(let te=0;te<6;te++)if(ae){L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me[te].width,me[te].height,Ue,Be,me[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,me[te].width,me[te].height,0,Ue,Be,me[te].data);for(let Ce=0;Ce<oe.length;Ce++){let ft=oe[Ce].image[te].image;L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,0,0,ft.width,ft.height,Ue,Be,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,Je,ft.width,ft.height,0,Ue,Be,ft.data)}}else{L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ue,Be,me[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,Ue,Be,me[te]);for(let Ce=0;Ce<oe.length;Ce++){let Ye=oe[Ce];L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,0,0,Ue,Be,Ye.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ce+1,Je,Ue,Be,Ye.image[te])}}}p(D)&&d(i.TEXTURE_CUBE_MAP),q.__version=ne.version,D.onUpdate&&D.onUpdate(D)}I.__version=D.version}function ve(I,D,Y,$,ne,q){let be=r.convert(Y.format,Y.colorSpace),Ae=r.convert(Y.type),ge=E(Y.internalFormat,be,Ae,Y.colorSpace),Te=n.get(D),ae=n.get(Y);if(ae.__renderTarget=D,!Te.__hasExternalTextures){let me=Math.max(1,D.width>>q),Pe=Math.max(1,D.height>>q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,q,ge,me,Pe,D.depth,0,be,Ae,null):t.texImage2D(ne,q,ge,me,Pe,0,be,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ne,ae.__webglTexture,0,Xe(D)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ne,ae.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,D,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),D.depthBuffer){let $=D.depthTexture,ne=$&&$.isDepthTexture?$.type:null,q=w(D.stencilBuffer,ne),be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Xe(D);we(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,q,D.width,D.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,q,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,q,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,I)}else{let $=D.textures;for(let ne=0;ne<$.length;ne++){let q=$[ne],be=r.convert(q.format,q.colorSpace),Ae=r.convert(q.type),ge=E(q.internalFormat,be,Ae,q.colorSpace),Te=Xe(D);Y&&we(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ge,D.width,D.height):we(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,ge,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ge,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(I,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(D.depthTexture);$.__renderTarget=D,(!$.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);let ne=$.__webglTexture,q=Xe(D);if(D.depthTexture.format===Zs)we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(D.depthTexture.format===Ar)we(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ze(I){let D=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),$){let ne=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),D.__depthDisposeCallback=ne}D.__boundDepthTexture=$}if(I.depthTexture&&!D.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?ie(D.__webglFramebuffer[0],I):ie(D.__webglFramebuffer,I)}else if(Y){D.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[$]),D.__webglDepthbuffer[$]===void 0)D.__webglDepthbuffer[$]=i.createRenderbuffer(),Ie(D.__webglDepthbuffer[$],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=D.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Ie(D.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function V(I,D,Y){let $=n.get(I);D!==void 0&&ve($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ze(I)}function b(I){let D=I.texture,Y=n.get(I),$=n.get(D);I.addEventListener("dispose",v);let ne=I.textures,q=I.isWebGLCubeRenderTarget===!0,be=ne.length>1;if(be||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=D.version,o.memory.textures++),q){Y.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer[Ae]=[];for(let ge=0;ge<D.mipmaps.length;ge++)Y.__webglFramebuffer[Ae][ge]=i.createFramebuffer()}else Y.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ae=0;Ae<D.mipmaps.length;Ae++)Y.__webglFramebuffer[Ae]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(be)for(let Ae=0,ge=ne.length;Ae<ge;Ae++){let Te=n.get(ne[Ae]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ne.length;Ae++){let ge=ne[Ae];Y.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae]);let Te=r.convert(ge.format,ge.colorSpace),ae=r.convert(ge.type),me=E(ge.internalFormat,Te,ae,ge.colorSpace,I.isXRRenderTarget===!0),Pe=Xe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,D);for(let Ae=0;Ae<6;Ae++)if(D.mipmaps&&D.mipmaps.length>0)for(let ge=0;ge<D.mipmaps.length;ge++)ve(Y.__webglFramebuffer[Ae][ge],I,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ge);else ve(Y.__webglFramebuffer[Ae],I,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(D)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let Ae=0,ge=ne.length;Ae<ge;Ae++){let Te=ne[Ae],ae=n.get(Te),me=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ae.__webglTexture),Fe(me,Te),ve(Y.__webglFramebuffer,I,Te,i.COLOR_ATTACHMENT0+Ae,me,0),p(Te)&&d(me)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,$.__webglTexture),Fe(Ae,D),D.mipmaps&&D.mipmaps.length>0)for(let ge=0;ge<D.mipmaps.length;ge++)ve(Y.__webglFramebuffer[ge],I,D,i.COLOR_ATTACHMENT0,Ae,ge);else ve(Y.__webglFramebuffer,I,D,i.COLOR_ATTACHMENT0,Ae,0);p(D)&&d(Ae),t.unbindTexture()}I.depthBuffer&&ze(I)}function De(I){let D=I.textures;for(let Y=0,$=D.length;Y<$;Y++){let ne=D[Y];if(p(ne)){let q=B(I),be=n.get(ne).__webglTexture;t.bindTexture(q,be),d(q),t.unbindTexture()}}}let Me=[],fe=[];function Ee(I){if(I.samples>0){if(we(I)===!1){let D=I.textures,Y=I.width,$=I.height,ne=i.COLOR_BUFFER_BIT,q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(I),Ae=D.length>1;if(Ae)for(let Te=0;Te<D.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ge=I.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Te=0;Te<D.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let ae=n.get(D[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,Y,$,0,0,Y,$,ne,i.NEAREST),c===!0&&(Me.length=0,fe.length=0,Me.push(i.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Me.push(q),fe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Te=0;Te<D.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,be.__webglColorRenderbuffer[Te]);let ae=n.get(D[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Xe(I){return Math.min(s.maxSamples,I.samples)}function we(I){let D=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function We(I){let D=o.render.frame;A.get(I)!==D&&(A.set(I,D),I.update())}function wt(I,D){let Y=I.colorSpace,$=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==cs&&Y!==Bi&&(at.getTransfer(Y)===gt?($!==Tn||ne!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),D}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=O,this.rebindTextures=V,this.setupRenderTarget=b,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we}function F0(i,e){function t(n,s=Bi){let r,o=at.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===eh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Zs)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===th)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===_o||n===Fo||n===Ro||n===Uo)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===gc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===wc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cc||n===xc||n===Mc||n===Qc||n===vc||n===Dc||n===yc||n===Sc||n===Ic||n===bc||n===Tc||n===_c||n===Fc||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Lc||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===kc||n===Nc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U0=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:R0,fragmentShader:U0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,f=null,u=null,g=null,m=typeof XRWebGLBinding<"u",p=new Mh,d={},B=t.getContextAttributes(),E=null,w=null,C=[],Q=[],v=new Re,y=null,M=new Lt;M.viewport=new Mt;let x=new Lt;x.viewport=new Mt;let T=[M,x],F=new Za,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=C[z];return j===void 0&&(j=new sr,C[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=C[z];return j===void 0&&(j=new sr,C[z]=j),j.getGripSpace()},this.getHand=function(z){let j=C[z];return j===void 0&&(j=new sr,C[z]=j),j.getHandSpace()};function P(z){let j=Q.indexOf(z.inputSource);if(j===-1)return;let ve=C[j];ve!==void 0&&(ve.update(z.inputSource,z.frame,l||o),ve.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",X);for(let z=0;z<C.length;z++){let j=Q[z];j!==null&&(Q[z]=null,C[z].disconnect(j))}U=null,k=null,p.reset();for(let z in d)delete d[z];e.setRenderTarget(E),u=null,f=null,h=null,s=null,w=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",H),s.addEventListener("inputsourceschange",X),B.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ie=null,ie=null;B.depth&&(ie=B.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=B.stencil?Ar:Zs,Ie=B.stencil?hr:Ji);let ze={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Sn(f.textureWidth,f.textureHeight,{format:Tn,type:On,depthTexture:new Ao(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:B.stencil,colorSpace:e.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Sn(u.framebufferWidth,u.framebufferHeight,{format:Tn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(z){for(let j=0;j<z.removed.length;j++){let ve=z.removed[j],Ie=Q.indexOf(ve);Ie>=0&&(Q[Ie]=null,C[Ie].disconnect(ve))}for(let j=0;j<z.added.length;j++){let ve=z.added[j],Ie=Q.indexOf(ve);if(Ie===-1){for(let ze=0;ze<C.length;ze++)if(ze>=Q.length){Q.push(ve),Ie=ze;break}else if(Q[ze]===null){Q[ze]=ve,Ie=ze;break}if(Ie===-1)break}let ie=C[Ie];ie&&ie.connect(ve)}}let O=new _,se=new _;function R(z,j,ve){O.setFromMatrixPosition(j.matrixWorld),se.setFromMatrixPosition(ve.matrixWorld);let Ie=O.distanceTo(se),ie=j.projectionMatrix.elements,ze=ve.projectionMatrix.elements,V=ie[14]/(ie[10]-1),b=ie[14]/(ie[10]+1),De=(ie[9]+1)/ie[5],Me=(ie[9]-1)/ie[5],fe=(ie[8]-1)/ie[0],Ee=(ze[8]+1)/ze[0],Xe=V*fe,we=V*Ee,We=Ie/(-fe+Ee),wt=We*-fe;if(j.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(wt),z.translateZ(We),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ie[10]===-1)z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let st=V+We,I=b+We,D=Xe-wt,Y=we+(Ie-wt),$=De*b/I*st,ne=Me*b/I*st;z.projectionMatrix.makePerspective(D,Y,$,ne,st,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function ue(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let j=z.near,ve=z.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),F.near=x.near=M.near=j,F.far=x.far=M.far=ve,(U!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,k=F.far),F.layers.mask=z.layers.mask|6,M.layers.mask=F.layers.mask&3,x.layers.mask=F.layers.mask&5;let Ie=z.parent,ie=F.cameras;ue(F,Ie);for(let ze=0;ze<ie.length;ze++)ue(ie[ze],Ie);ie.length===2?R(F,M,x):F.projectionMatrix.copy(M.projectionMatrix),Fe(z,F,Ie)};function Fe(z,j,ve){ve===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(ve.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=qs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(z){return d[z]};let Ke=null;function $e(z,j){if(A=j.getViewerPose(l||o),g=j,A!==null){let ve=A.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Ie=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Ie=!0);for(let b=0;b<ve.length;b++){let De=ve[b],Me=null;if(u!==null)Me=u.getViewport(De);else{let Ee=h.getViewSubImage(f,De);Me=Ee.viewport,b===0&&(e.setRenderTargetTextures(w,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(w))}let fe=T[b];fe===void 0&&(fe=new Lt,fe.layers.enable(b),fe.viewport=new Mt,T[b]=fe),fe.matrix.fromArray(De.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(De.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Me.x,Me.y,Me.width,Me.height),b===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ie===!0&&F.cameras.push(fe)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let b=h.getDepthInformation(ve[0]);b&&b.isValid&&b.texture&&p.init(b,s.renderState)}if(ie&&ie.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let b=0;b<ve.length;b++){let De=ve[b].camera;if(De){let Me=d[De];Me||(Me=new uo,d[De]=Me);let fe=h.getCameraImage(De);Me.sourceTexture=fe}}}}for(let ve=0;ve<C.length;ve++){let Ie=Q[ve],ie=C[ve];Ie!==null&&ie!==void 0&&ie.update(Ie,j,l||o)}Ke&&Ke(z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Oe=new Hu;Oe.setAnimationLoop($e),this.setAnimationLoop=function(z){Ke=z},this.dispose=function(){}}},gs=new Ft,L0=new ct;function P0(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,oh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,B,E,w){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),A(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&u(p,d,w)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,B,E):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===qt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===qt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let B=e.get(d),E=B.envMap,w=B.envMapRotation;E&&(p.envMap.value=E,gs.copy(w),gs.x*=-1,gs.y*=-1,gs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),p.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(gs)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,B,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*B,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function A(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,B){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=B.texture,p.transmissionSamplerSize.value.set(B.width,B.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){let B=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(B.matrixWorld),p.nearDistance.value=B.shadow.camera.near,p.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(B,E){let w=E.program;n.uniformBlockBinding(B,w)}function l(B,E){let w=s[B.id];w===void 0&&(g(B),w=A(B),s[B.id]=w,B.addEventListener("dispose",p));let C=E.program;n.updateUBOMapping(B,C);let Q=e.render.frame;r[B.id]!==Q&&(f(B),r[B.id]=Q)}function A(B){let E=h();B.__bindingPointIndex=E;let w=i.createBuffer(),C=B.__size,Q=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,C,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,w),w}function h(){for(let B=0;B<a;B++)if(o.indexOf(B)===-1)return o.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(B){let E=s[B.id],w=B.uniforms,C=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let Q=0,v=w.length;Q<v;Q++){let y=Array.isArray(w[Q])?w[Q]:[w[Q]];for(let M=0,x=y.length;M<x;M++){let T=y[M];if(u(T,Q,M,C)===!0){let F=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],k=0;for(let P=0;P<U.length;P++){let H=U[P],X=m(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,F+k,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(B,E,w,C){let Q=B.value,v=E+"_"+w;if(C[v]===void 0)return typeof Q=="number"||typeof Q=="boolean"?C[v]=Q:C[v]=Q.clone(),!0;{let y=C[v];if(typeof Q=="number"||typeof Q=="boolean"){if(y!==Q)return C[v]=Q,!0}else if(y.equals(Q)===!1)return y.copy(Q),!0}return!1}function g(B){let E=B.uniforms,w=0,C=16;for(let v=0,y=E.length;v<y;v++){let M=Array.isArray(E[v])?E[v]:[E[v]];for(let x=0,T=M.length;x<T;x++){let F=M[x],U=Array.isArray(F.value)?F.value:[F.value];for(let k=0,P=U.length;k<P;k++){let H=U[k],X=m(H),O=w%C,se=O%X.boundary,R=O+se;w+=se,R!==0&&C-R<X.storage&&(w+=C-R),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=X.storage}}}let Q=w%C;return Q>0&&(w+=C-Q),B.__size=w,B.__cache={},this}function m(B){let E={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(E.boundary=4,E.storage=4):B.isVector2?(E.boundary=8,E.storage=8):B.isVector3||B.isColor?(E.boundary=16,E.storage=12):B.isVector4?(E.boundary=16,E.storage=16):B.isMatrix3?(E.boundary=48,E.storage=48):B.isMatrix4?(E.boundary=64,E.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),E}function p(B){let E=B.target;E.removeEventListener("dispose",p);let w=o.indexOf(E.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let B in s)i.deleteBuffer(s[B]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Wc=class{constructor(e={}){let{canvas:t=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),m=new Int32Array(4),p=null,d=null,B=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1;this._outputColorSpace=Wt;let Q=0,v=0,y=null,M=-1,x=null,T=new Mt,F=new Mt,U=null,k=new pe(0),P=0,H=t.width,X=t.height,O=1,se=null,R=null,ue=new Mt(0,0,H,X),Fe=new Mt(0,0,H,X),Ke=!1,$e=new ki,Oe=!1,z=!1,j=new ct,ve=new _,Ie=new Mt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function V(){return y===null?O:1}let b=n;function De(S,G){return t.getContext(S,G)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",oe,!1),b===null){let G="webgl2";if(b=De(G,S),b===null)throw De(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Me,fe,Ee,Xe,we,We,wt,st,I,D,Y,$,ne,q,be,Ae,ge,Te,ae,me,Pe,Ue,Be,Je;function L(){Me=new nB(b),Me.init(),Ue=new F0(b,Me),fe=new Xm(b,Me,e,Ue),Ee=new T0(b,Me),fe.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),Xe=new rB(b),we=new B0,We=new _0(b,Me,Ee,we,fe,Ue,Xe),wt=new qm(w),st=new tB(w),I=new Ag(b),Be=new Wm(b,I),D=new iB(b,I,Xe,Be),Y=new aB(b,D,I,Xe),ae=new oB(b,fe,We),Ae=new Zm(we),$=new m0(w,wt,st,Me,fe,Be,Ae),ne=new P0(w,we),q=new E0,be=new D0(Me),Te=new Jm(w,wt,st,Ee,Y,u,c),ge=new I0(w,Y,fe),Je=new G0(b,Xe,fe,Ee),me=new Km(b,Me,Xe),Pe=new sB(b,Me,Xe),Xe.programs=$.programs,w.capabilities=fe,w.extensions=Me,w.properties=we,w.renderLists=q,w.shadowMap=ge,w.state=Ee,w.info=Xe}L();let ce=new Qh(w,b);this.xr=ce,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let S=Me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(H,X,!1))},this.getSize=function(S){return S.set(H,X)},this.setSize=function(S,G,W=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,X=G,t.width=Math.floor(S*O),t.height=Math.floor(G*O),W===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(H*O,X*O).floor()},this.setDrawingBufferSize=function(S,G,W){H=S,X=G,O=W,t.width=Math.floor(S*W),t.height=Math.floor(G*W),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,G,W,K){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,G,W,K),Ee.viewport(T.copy(ue).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,G,W,K){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,G,W,K),Ee.scissor(F.copy(Fe).multiplyScalar(O).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(S){Ee.setScissorTest(Ke=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){R=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,W=!0){let K=0;if(S){let N=!1;if(y!==null){let ee=y.texture.format;N=ee===fc||ee===uc||ee===Ac}if(N){let ee=y.texture.type,de=ee===On||ee===Ji||ee===cr||ee===hr||ee===cc||ee===lc,Qe=Te.getClearColor(),Se=Te.getClearAlpha(),ke=Qe.r,Ve=Qe.g,Ge=Qe.b;de?(g[0]=ke,g[1]=Ve,g[2]=Ge,g[3]=Se,b.clearBufferuiv(b.COLOR,0,g)):(m[0]=ke,m[1]=Ve,m[2]=Ge,m[3]=Se,b.clearBufferiv(b.COLOR,0,m))}else K|=b.COLOR_BUFFER_BIT}G&&(K|=b.DEPTH_BUFFER_BIT),W&&(K|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Te.dispose(),q.dispose(),be.dispose(),we.dispose(),wt.dispose(),st.dispose(),Y.dispose(),Be.dispose(),Je.dispose(),$.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",An),ce.removeEventListener("sessionend",Ss),vn.stop()};function he(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=Xe.autoReset,G=ge.enabled,W=ge.autoUpdate,K=ge.needsUpdate,N=ge.type;L(),Xe.autoReset=S,ge.enabled=G,ge.autoUpdate=W,ge.needsUpdate=K,ge.type=N}function oe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let G=S.target;G.removeEventListener("dispose",te),Ce(G)}function Ce(S){Ye(S),we.remove(S)}function Ye(S){let G=we.get(S).programs;G!==void 0&&(G.forEach(function(W){$.releaseProgram(W)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,W,K,N,ee){G===null&&(G=ie);let de=N.isMesh&&N.matrixWorld.determinant()<0,Qe=ji(S,G,W,K,N);Ee.setMaterial(K,de);let Se=W.index,ke=1;if(K.wireframe===!0){if(Se=D.getWireframeAttribute(W),Se===void 0)return;ke=2}let Ve=W.drawRange,Ge=W.attributes.position,et=Ve.start*ke,ht=(Ve.start+Ve.count)*ke;ee!==null&&(et=Math.max(et,ee.start*ke),ht=Math.min(ht,(ee.start+ee.count)*ke)),Se!==null?(et=Math.max(et,0),ht=Math.min(ht,Se.count)):Ge!=null&&(et=Math.max(et,0),ht=Math.min(ht,Ge.count));let Qt=ht-et;if(Qt<0||Qt===1/0)return;Be.setup(N,K,Qe,W,Se);let pt,ut=me;if(Se!==null&&(pt=I.get(Se),ut=Pe,ut.setIndex(pt)),N.isMesh)K.wireframe===!0?(Ee.setLineWidth(K.wireframeLinewidth*V()),ut.setMode(b.LINES)):ut.setMode(b.TRIANGLES);else if(N.isLine){let Ne=K.linewidth;Ne===void 0&&(Ne=1),Ee.setLineWidth(Ne*V()),N.isLineSegments?ut.setMode(b.LINES):N.isLineLoop?ut.setMode(b.LINE_LOOP):ut.setMode(b.LINE_STRIP)}else N.isPoints?ut.setMode(b.POINTS):N.isSprite&&ut.setMode(b.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ne=N._multiDrawStarts,Et=N._multiDrawCounts,rt=N._multiDrawCount,Xt=Se?I.get(Se).bytesPerElement:1,Si=we.get(K).currentProgram.getUniforms();for(let Zt=0;Zt<rt;Zt++)Si.setValue(b,"_gl_DrawID",Zt),ut.render(Ne[Zt]/Xt,Et[Zt])}else if(N.isInstancedMesh)ut.renderInstances(et,Qt,N.count);else if(W.isInstancedBufferGeometry){let Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,Ne);ut.renderInstances(et,Qt,Et)}else ut.render(et,Qt)};function ft(S,G,W){S.transparent===!0&&S.side===St&&S.forceSinglePass===!1?(S.side=qt,S.needsUpdate=!0,un(S,G,W),S.side=fi,S.needsUpdate=!0,un(S,G,W),S.side=St):un(S,G,W)}this.compile=function(S,G,W=null){W===null&&(W=S),d=be.get(W),d.init(G),E.push(d),W.traverseVisible(function(N){N.isLight&&N.layers.test(G.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),S!==W&&S.traverseVisible(function(N){N.isLight&&N.layers.test(G.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let K=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let de=0;de<ee.length;de++){let Qe=ee[de];ft(Qe,W,N),K.add(Qe)}else ft(ee,W,N),K.add(ee)}),d=E.pop(),K},this.compileAsync=function(S,G,W=null){let K=this.compile(S,G,W);return new Promise(N=>{function ee(){if(K.forEach(function(de){we.get(de).currentProgram.isReady()&&K.delete(de)}),K.size===0){N(S);return}setTimeout(ee,10)}Me.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ot=null;function hn(S){ot&&ot(S)}function An(){vn.stop()}function Ss(){vn.start()}let vn=new Hu;vn.setAnimationLoop(hn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(S){ot=S,ce.setAnimationLoop(S),S===null?vn.stop():vn.start()},ce.addEventListener("sessionstart",An),ce.addEventListener("sessionend",Ss),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,G,y),d=be.get(S,E.length),d.init(G),E.push(d),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$e.setFromProjectionMatrix(j,Pn,G.reversedDepth),z=this.localClippingEnabled,Oe=Ae.init(this.clippingPlanes,z),p=q.get(S,B.length),p.init(),B.push(p),ce.enabled===!0&&ce.isPresenting===!0){let ee=w.xr.getDepthSensingMesh();ee!==null&&Is(ee,G,-1/0,w.sortObjects)}Is(S,G,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(se,R),ze=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ze&&Te.addToRenderList(p,S),this.info.render.frame++,Oe===!0&&Ae.beginShadows();let W=d.state.shadowsArray;ge.render(W,S,G),Oe===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,N=p.transmissive;if(d.setupLights(),G.isArrayCamera){let ee=G.cameras;if(N.length>0)for(let de=0,Qe=ee.length;de<Qe;de++){let Se=ee[de];bs(K,N,S,Se)}ze&&Te.render(S);for(let de=0,Qe=ee.length;de<Qe;de++){let Se=ee[de];Rr(p,S,Se,Se.viewport)}}else N.length>0&&bs(K,N,S,G),ze&&Te.render(S),Rr(p,S,G);y!==null&&v===0&&(We.updateMultisampleRenderTarget(y),We.updateRenderTargetMipmap(y)),S.isScene===!0&&S.onAfterRender(w,S,G),Be.resetDefaultState(),M=-1,x=null,E.pop(),E.length>0?(d=E[E.length-1],Oe===!0&&Ae.setGlobalState(w.clippingPlanes,d.state.camera)):d=null,B.pop(),B.length>0?p=B[B.length-1]:p=null};function Is(S,G,W,K){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$e.intersectsSprite(S)){K&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);let de=Y.update(S),Qe=S.material;Qe.visible&&p.push(S,de,Qe,W,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$e.intersectsObject(S))){let de=Y.update(S),Qe=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ie.copy(de.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(Qe)){let Se=de.groups;for(let ke=0,Ve=Se.length;ke<Ve;ke++){let Ge=Se[ke],et=Qe[Ge.materialIndex];et&&et.visible&&p.push(S,de,et,W,Ie.z,Ge)}}else Qe.visible&&p.push(S,de,Qe,W,Ie.z,null)}}let ee=S.children;for(let de=0,Qe=ee.length;de<Qe;de++)Is(ee[de],G,W,K)}function Rr(S,G,W,K){let N=S.opaque,ee=S.transmissive,de=S.transparent;d.setupLightsView(W),Oe===!0&&Ae.setGlobalState(w.clippingPlanes,W),K&&Ee.viewport(T.copy(K)),N.length>0&&Dn(N,G,W),ee.length>0&&Dn(ee,G,W),de.length>0&&Dn(de,G,W),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function bs(S,G,W,K){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?lr:On,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ee=d.state.transmissionRenderTarget[K.id],de=K.viewport||T;ee.setSize(de.z*w.transmissionResolutionScale,de.w*w.transmissionResolutionScale);let Qe=w.getRenderTarget(),Se=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(ee),w.getClearColor(k),P=w.getClearAlpha(),P<1&&w.setClearColor(16777215,.5),w.clear(),ze&&Te.render(W);let Ve=w.toneMapping;w.toneMapping=mi;let Ge=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),Oe===!0&&Ae.setGlobalState(w.clippingPlanes,K),Dn(S,W,K),We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee),Me.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ht=0,Qt=G.length;ht<Qt;ht++){let pt=G[ht],ut=pt.object,Ne=pt.geometry,Et=pt.material,rt=pt.group;if(Et.side===St&&ut.layers.test(K.layers)){let Xt=Et.side;Et.side=qt,Et.needsUpdate=!0,Ut(ut,W,K,Ne,Et,rt),Et.side=Xt,Et.needsUpdate=!0,et=!0}}et===!0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee))}w.setRenderTarget(Qe,Se,ke),w.setClearColor(k,P),Ge!==void 0&&(K.viewport=Ge),w.toneMapping=Ve}function Dn(S,G,W){let K=G.isScene===!0?G.overrideMaterial:null;for(let N=0,ee=S.length;N<ee;N++){let de=S[N],Qe=de.object,Se=de.geometry,ke=de.group,Ve=de.material;Ve.allowOverride===!0&&K!==null&&(Ve=K),Qe.layers.test(W.layers)&&Ut(Qe,G,W,Se,Ve,ke)}}function Ut(S,G,W,K,N,ee){S.onBeforeRender(w,G,W,K,N,ee),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(w,G,W,K,S,ee),N.transparent===!0&&N.side===St&&N.forceSinglePass===!1?(N.side=qt,N.needsUpdate=!0,w.renderBufferDirect(W,G,K,N,S,ee),N.side=fi,N.needsUpdate=!0,w.renderBufferDirect(W,G,K,N,S,ee),N.side=St):w.renderBufferDirect(W,G,K,N,S,ee),S.onAfterRender(w,G,W,K,N,ee)}function un(S,G,W){G.isScene!==!0&&(G=ie);let K=we.get(S),N=d.state.lights,ee=d.state.shadowsArray,de=N.state.version,Qe=$.getParameters(S,N.state,ee,G,W),Se=$.getProgramCacheKey(Qe),ke=K.programs;K.environment=S.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(S.isMeshStandardMaterial?st:wt).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",te),ke=new Map,K.programs=ke);let Ve=ke.get(Se);if(Ve!==void 0){if(K.currentProgram===Ve&&K.lightsStateVersion===de)return fn(S,Qe),Ve}else Qe.uniforms=$.getUniforms(S),S.onBeforeCompile(Qe,w),Ve=$.acquireProgram(Qe,Se),ke.set(Se,Ve),K.uniforms=Qe.uniforms;let Ge=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=Ae.uniform),fn(S,Qe),K.needsLights=Wn(S),K.lightsStateVersion=de,K.needsLights&&(Ge.ambientLightColor.value=N.state.ambient,Ge.lightProbe.value=N.state.probe,Ge.directionalLights.value=N.state.directional,Ge.directionalLightShadows.value=N.state.directionalShadow,Ge.spotLights.value=N.state.spot,Ge.spotLightShadows.value=N.state.spotShadow,Ge.rectAreaLights.value=N.state.rectArea,Ge.ltc_1.value=N.state.rectAreaLTC1,Ge.ltc_2.value=N.state.rectAreaLTC2,Ge.pointLights.value=N.state.point,Ge.pointLightShadows.value=N.state.pointShadow,Ge.hemisphereLights.value=N.state.hemi,Ge.directionalShadowMap.value=N.state.directionalShadowMap,Ge.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ge.spotShadowMap.value=N.state.spotShadowMap,Ge.spotLightMatrix.value=N.state.spotLightMatrix,Ge.spotLightMap.value=N.state.spotLightMap,Ge.pointShadowMap.value=N.state.pointShadowMap,Ge.pointShadowMatrix.value=N.state.pointShadowMatrix),K.currentProgram=Ve,K.uniformsList=null,Ve}function Ur(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=dr.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function fn(S,G){let W=we.get(S);W.outputColorSpace=G.outputColorSpace,W.batching=G.batching,W.batchingColor=G.batchingColor,W.instancing=G.instancing,W.instancingColor=G.instancingColor,W.instancingMorph=G.instancingMorph,W.skinning=G.skinning,W.morphTargets=G.morphTargets,W.morphNormals=G.morphNormals,W.morphColors=G.morphColors,W.morphTargetsCount=G.morphTargetsCount,W.numClippingPlanes=G.numClippingPlanes,W.numIntersection=G.numClipIntersection,W.vertexAlphas=G.vertexAlphas,W.vertexTangents=G.vertexTangents,W.toneMapping=G.toneMapping}function ji(S,G,W,K,N){G.isScene!==!0&&(G=ie),We.resetTextureUnits();let ee=G.fog,de=K.isMeshStandardMaterial?G.environment:null,Qe=y===null?w.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:cs,Se=(K.isMeshStandardMaterial?st:wt).get(K.envMap||de),ke=K.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,ht=!!W.morphAttributes.color,Qt=mi;K.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Qt=w.toneMapping);let pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=pt!==void 0?pt.length:0,Ne=we.get(K),Et=d.state.lights;if(Oe===!0&&(z===!0||S!==x)){let Vt=S===x&&K.id===M;Ae.setState(K,S,Vt)}let rt=!1;K.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Et.state.version||Ne.outputColorSpace!==Qe||N.isBatchedMesh&&Ne.batching===!1||!N.isBatchedMesh&&Ne.batching===!0||N.isBatchedMesh&&Ne.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ne.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ne.instancing===!1||!N.isInstancedMesh&&Ne.instancing===!0||N.isSkinnedMesh&&Ne.skinning===!1||!N.isSkinnedMesh&&Ne.skinning===!0||N.isInstancedMesh&&Ne.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ne.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ne.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ne.instancingMorph===!1&&N.morphTexture!==null||Ne.envMap!==Se||K.fog===!0&&Ne.fog!==ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ae.numPlanes||Ne.numIntersection!==Ae.numIntersection)||Ne.vertexAlphas!==ke||Ne.vertexTangents!==Ve||Ne.morphTargets!==Ge||Ne.morphNormals!==et||Ne.morphColors!==ht||Ne.toneMapping!==Qt||Ne.morphTargetsCount!==ut)&&(rt=!0):(rt=!0,Ne.__version=K.version);let Xt=Ne.currentProgram;rt===!0&&(Xt=un(K,G,N));let Si=!1,Zt=!1,$i=!1,Ct=Xt.getUniforms(),dn=Ne.uniforms;if(Ee.useProgram(Xt.program)&&(Si=!0,Zt=!0,$i=!0),K.id!==M&&(M=K.id,Zt=!0),Si||x!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ct.setValue(b,"projectionMatrix",S.projectionMatrix),Ct.setValue(b,"viewMatrix",S.matrixWorldInverse);let en=Ct.map.cameraPosition;en!==void 0&&en.setValue(b,ve.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&Ct.setValue(b,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ct.setValue(b,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Zt=!0,$i=!0)}if(N.isSkinnedMesh){Ct.setOptional(b,N,"bindMatrix"),Ct.setOptional(b,N,"bindMatrixInverse");let Vt=N.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ct.setValue(b,"boneTexture",Vt.boneTexture,We))}N.isBatchedMesh&&(Ct.setOptional(b,N,"batchingTexture"),Ct.setValue(b,"batchingTexture",N._matricesTexture,We),Ct.setOptional(b,N,"batchingIdTexture"),Ct.setValue(b,"batchingIdTexture",N._indirectTexture,We),Ct.setOptional(b,N,"batchingColorTexture"),N._colorsTexture!==null&&Ct.setValue(b,"batchingColorTexture",N._colorsTexture,We));let cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&ae.update(N,W,Xt),(Zt||Ne.receiveShadow!==N.receiveShadow)&&(Ne.receiveShadow=N.receiveShadow,Ct.setValue(b,"receiveShadow",N.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(dn.envMap.value=Se,dn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),Zt&&(Ct.setValue(b,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&si(dn,$i),ee&&K.fog===!0&&ne.refreshFogUniforms(dn,ee),ne.refreshMaterialUniforms(dn,K,O,X,d.state.transmissionRenderTarget[S.id]),dr.upload(b,Ur(Ne),dn,We)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(dr.upload(b,Ur(Ne),dn,We),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ct.setValue(b,"center",N.center),Ct.setValue(b,"modelViewMatrix",N.modelViewMatrix),Ct.setValue(b,"normalMatrix",N.normalMatrix),Ct.setValue(b,"modelMatrix",N.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Vt=K.uniformsGroups;for(let en=0,Lr=Vt.length;en<Lr;en++){let ri=Vt[en];Je.update(ri,Xt),Je.bind(ri,Xt)}}return Xt}function si(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Wn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(S,G,W){let K=we.get(S);K.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),we.get(S.texture).__webglTexture=G,we.get(S.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:W,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){let W=we.get(S);W.__webglFramebuffer=G,W.__useDefaultFramebuffer=G===void 0};let Ts=b.createFramebuffer();this.setRenderTarget=function(S,G=0,W=0){y=S,Q=G,v=W;let K=!0,N=null,ee=!1,de=!1;if(S){let Se=we.get(S);if(Se.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(b.FRAMEBUFFER,null),K=!1;else if(Se.__webglFramebuffer===void 0)We.setupRenderTarget(S);else if(Se.__hasExternalTextures)We.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(Se.__boundDepthTexture!==Ge){if(Ge!==null&&we.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(de=!0);let Ve=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?N=Ve[G][W]:N=Ve[G],ee=!0):S.samples>0&&We.useMultisampledRTT(S)===!1?N=we.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[W]:N=Ve,T.copy(S.viewport),F.copy(S.scissor),U=S.scissorTest}else T.copy(ue).multiplyScalar(O).floor(),F.copy(Fe).multiplyScalar(O).floor(),U=Ke;if(W!==0&&(N=Ts),Ee.bindFramebuffer(b.FRAMEBUFFER,N)&&K&&Ee.drawBuffers(S,N),Ee.viewport(T),Ee.scissor(F),Ee.setScissorTest(U),ee){let Se=we.get(S.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,W)}else if(de){let Se=G;for(let ke=0;ke<S.textures.length;ke++){let Ve=we.get(S.textures[ke]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,W,Se)}}else if(S!==null&&W!==0){let Se=we.get(S.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Se.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(S,G,W,K,N,ee,de,Qe=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){Ee.bindFramebuffer(b.FRAMEBUFFER,Se);try{let ke=S.textures[Qe],Ve=ke.format,Ge=ke.type;if(!fe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-K&&W>=0&&W<=S.height-N&&(S.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Qe),b.readPixels(G,W,K,N,Ue.convert(Ve),Ue.convert(Ge),ee))}finally{let ke=y!==null?we.get(y).__webglFramebuffer:null;Ee.bindFramebuffer(b.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,G,W,K,N,ee,de,Qe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se)if(G>=0&&G<=S.width-K&&W>=0&&W<=S.height-N){Ee.bindFramebuffer(b.FRAMEBUFFER,Se);let ke=S.textures[Qe],Ve=ke.format,Ge=ke.type;if(!fe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,et),b.bufferData(b.PIXEL_PACK_BUFFER,ee.byteLength,b.STREAM_READ),S.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Qe),b.readPixels(G,W,K,N,Ue.convert(Ve),Ue.convert(Ge),0);let ht=y!==null?we.get(y).__webglFramebuffer:null;Ee.bindFramebuffer(b.FRAMEBUFFER,ht);let Qt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await gu(b,Qt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,et),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ee),b.deleteBuffer(et),b.deleteSync(Qt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,W=0){let K=Math.pow(2,-W),N=Math.floor(S.image.width*K),ee=Math.floor(S.image.height*K),de=G!==null?G.x:0,Qe=G!==null?G.y:0;We.setTexture2D(S,0),b.copyTexSubImage2D(b.TEXTURE_2D,W,0,0,de,Qe,N,ee),Ee.unbindTexture()};let _s=b.createFramebuffer(),Fs=b.createFramebuffer();this.copyTextureToTexture=function(S,G,W=null,K=null,N=0,ee=null){ee===null&&(N!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let de,Qe,Se,ke,Ve,Ge,et,ht,Qt,pt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(W!==null)de=W.max.x-W.min.x,Qe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Ve=W.min.y,Ge=W.isBox3?W.min.z:0;else{let cn=Math.pow(2,-N);de=Math.floor(pt.width*cn),Qe=Math.floor(pt.height*cn),S.isDataArrayTexture?Se=pt.depth:S.isData3DTexture?Se=Math.floor(pt.depth*cn):Se=1,ke=0,Ve=0,Ge=0}K!==null?(et=K.x,ht=K.y,Qt=K.z):(et=0,ht=0,Qt=0);let ut=Ue.convert(G.format),Ne=Ue.convert(G.type),Et;G.isData3DTexture?(We.setTexture3D(G,0),Et=b.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(We.setTexture2DArray(G,0),Et=b.TEXTURE_2D_ARRAY):(We.setTexture2D(G,0),Et=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,G.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,G.unpackAlignment);let rt=b.getParameter(b.UNPACK_ROW_LENGTH),Xt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Si=b.getParameter(b.UNPACK_SKIP_PIXELS),Zt=b.getParameter(b.UNPACK_SKIP_ROWS),$i=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,pt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,pt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,ke),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ve),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ge);let Ct=S.isDataArrayTexture||S.isData3DTexture,dn=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){let cn=we.get(S),Vt=we.get(G),en=we.get(cn.__renderTarget),Lr=we.get(Vt.__renderTarget);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,en.__webglFramebuffer),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let ri=0;ri<Se;ri++)Ct&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,we.get(S).__webglTexture,N,Ge+ri),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,we.get(G).__webglTexture,ee,Qt+ri)),b.blitFramebuffer(ke,Ve,de,Qe,et,ht,de,Qe,b.DEPTH_BUFFER_BIT,b.NEAREST);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||we.has(S)){let cn=we.get(S),Vt=we.get(G);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,_s),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,Fs);for(let en=0;en<Se;en++)Ct?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,cn.__webglTexture,N,Ge+en):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,cn.__webglTexture,N),dn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Vt.__webglTexture,ee,Qt+en):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Vt.__webglTexture,ee),N!==0?b.blitFramebuffer(ke,Ve,de,Qe,et,ht,de,Qe,b.COLOR_BUFFER_BIT,b.NEAREST):dn?b.copyTexSubImage3D(Et,ee,et,ht,Qt+en,ke,Ve,de,Qe):b.copyTexSubImage2D(Et,ee,et,ht,ke,Ve,de,Qe);Ee.bindFramebuffer(b.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else dn?S.isDataTexture||S.isData3DTexture?b.texSubImage3D(Et,ee,et,ht,Qt,de,Qe,Se,ut,Ne,pt.data):G.isCompressedArrayTexture?b.compressedTexSubImage3D(Et,ee,et,ht,Qt,de,Qe,Se,ut,pt.data):b.texSubImage3D(Et,ee,et,ht,Qt,de,Qe,Se,ut,Ne,pt):S.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ee,et,ht,de,Qe,ut,Ne,pt.data):S.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ee,et,ht,pt.width,pt.height,ut,pt.data):b.texSubImage2D(b.TEXTURE_2D,ee,et,ht,de,Qe,ut,Ne,pt);b.pixelStorei(b.UNPACK_ROW_LENGTH,rt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Xt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Si),b.pixelStorei(b.UNPACK_SKIP_ROWS,Zt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,$i),ee===0&&G.generateMipmaps&&b.generateMipmap(Et),Ee.unbindTexture()},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&We.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?We.setTextureCube(S,0):S.isData3DTexture?We.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?We.setTexture2DArray(S,0):We.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){Q=0,v=0,y=null,Ee.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Ju({lighting:i,night:e}){return{active:!1,seat:-1,peers:[],score:"",tick(){},change(){i(!e())}}}var ei=[{id:"rainbow",name:"G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131",tip:"K\u0131z\u0131l sinek \xB7 12\u201318 m, g\xFCn do\u011Fumu",lure:[3,2,6],range:[.9,2,1],night:.64,base:31,span:17,depth:.31,build:1,turn:1,run:1,jump:.75},{id:"brown",name:"Benekli alabal\u0131k",tip:"Bak\u0131r ka\u015F\u0131k \xB7 12\u201318 m, gece",lure:[4,1,3],range:[1.1,1.4,.85],night:2.5,base:33,span:17,depth:.36,build:1.09,turn:.86,run:1.11,jump:.44},{id:"perch",name:"Tatl\u0131 su levre\u011Fi",tip:"G\xFCm\xFC\u015F yem \xB7 8\u201312 m, k\u0131y\u0131ya yak\u0131n",lure:[2,6,1],range:[3,.81,.29],night:.72,base:27,span:12,depth:.14,build:1.36,turn:1.38,run:.78,jump:0},{id:"char",name:"Alp alas\u0131",tip:"Bak\u0131r ka\u015F\u0131k \xB7 18 m \xFCst\xFC, a\xE7\u0131k su",lure:[4,3,1],range:[.24,.73,5.7],night:1.27,base:30,span:16,depth:.39,build:.98,turn:.75,run:1.17,jump:.16}],wi=i=>ei.find(e=>e.id===i)??ei[0];function Wu(i,e,t,n,s){let r=e<12?0:e<=18?1:2,o=ei.map(c=>([.04,.32,.68][n.indexOf(c.id)]??1)*c.lure[i]*c.range[r]*(t?c.night:1)),a=s*o.reduce((c,l)=>c+l);for(let c=0;c<o.length;c++)if((a-=o[c])<0)return ei[c];return ei.at(-1)}var k0={rainbow:["#245651","#85ab97","#d78d98","#dde8dc","#486e62"],brown:["#493a2c","#ac7941","#d5a055","#f7e2ac","#95633e"],char:["#1d3840","#37625d","#8a8e68","#ed7d41","#a84928"],perch:["#254638","#788c41","#c2ba52","#f7ebbe","#db572d"]},N0=0;function Xc(i){let e="turna-"+ ++N0+"-",t=i==="perch",n=i==="char",s=i==="brown",r=!t&&!n&&!s,[o,a,c,l,A]=k0[t?"perch":n?"char":s?"brown":"rainbow"],h=t?"M100 84C161 82 200 28 294 34Q358 36 406 68L444 90Q421 117 373 130Q277 151 179 116Q136 101 100 105Z":"M98 82C178 73 212 42 307 48Q361 51 409 72Q453 83 446 92L428 107C389 128 312 136 236 126Q144 104 98 102Z",f=t||n?"M110 85Q68 59 32 50L63 92L32 136Q72 130 110 101Z":"M108 84Q54 57 33 54Q46 91 32 129Q71 120 113 100Z",u=t?"M211 56L202 26L216 35L217 16L229 31L234 11L244 26L252 8L263 24L274 8L282 21L295 9L301 24L314 14L321 42Z M142 83Q142 49 174 39L196 62Z":"M195 65Q205 59 205 26Q222 20 248 37L271 55Z M128 82Q133 74 129 66Q141 62 154 76Z",g="",m="",p="";for(let d=0;d<13;d++){let B=56+d*6;m+='<path d="M102 '+(87+d)+"L"+((t||n?64:45)-Math.abs(6-d)*(t||n?4:1))+" "+B+'"/>'}for(let d=0;d<6;d++)p+='<path d="M339 '+(101+d)+"L"+(287+d*3)+" "+(124+d*3)+'"/>';if(t)for(let d=0;d<7;d++){let B=135+d*35,E=[100,109,117,124,126,120,104][d];g+='<path fill="#1c3f33" opacity=".76" d="M'+(B-15)+" 32Q"+(B-11)+" 87 "+B+" "+E+"Q"+(B+7)+" 75 "+(B+14)+' 27Z"/>'}else{let d=1103,B=()=>((d=Math.imul(1664525,d)+1013904223)>>>0)/4294967296;for(let E=0;E<(r?164:84);E++){let w=Math.round(119+B()*282),C=Math.round(46+B()*(r?49:67));if(w>356&&C>64)continue;let Q=E%4===0,v=n?Q?"#ef8460":"#ffe7a2":s&&Q?"#bb381e":"#1e2d2c",y=(r?1.02+1.1*B():1.55+1.83*B()).toFixed(1);g+='<circle cx="'+w+'" cy="'+C+'" r="'+y+'" fill="'+v+'"'+(s?' stroke="#f2deae" stroke-width="1.35"':"")+"/>"}}return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 176" width="100%" role="img" aria-label="T\xFCr \xE7izimi">
 <defs>
  <linearGradient id="${e}Body" x1="0" y1="0" x2="0" y2="1">
   <stop stop-color="${o}"/><stop offset=".38" stop-color="${a}"/>
   <stop offset=".61" stop-color="${c}"/><stop offset="1" stop-color="${l}"/>
  </linearGradient>
  <clipPath id="${e}Side"><path d="${h}"/></clipPath>
 </defs>
 <rect width="480" height="176" fill="#f2ebd5"/>
 <ellipse cx="247" cy="148" rx="157" ry="4.8" fill="#375650" opacity=".09"/>
 <g stroke-linejoin="round" stroke-linecap="round" stroke="#283e3c" stroke-width="1.5">
  <path fill="${o}" d="${u}" opacity=".88"/>
  <path fill="${n||t?o:A}" d="${f}"/>
  <g stroke="#efe1be" opacity=".45" stroke-width=".93">${m}</g>
  <path fill="${A}" d="M143 104Q166 136 191 139L194 115Z M197 119Q201 146 233 155L256 124Z"/>
  <path d="${h}" fill="url(#${e}Body)"/>
  <g clip-path="url(#${e}Side)" stroke="none">
    ${r?'<path d="M105 91Q246 71 374 80L381 98Q248 92 105 95Z" fill="#d25d79" opacity=".57"/>':""}
    ${g}
    <path fill="none" stroke="#f6e2b7" opacity=".65" d="M102 94Q214 81 355 87"/>
    <path fill="#ebd9ae" opacity=".25" d="M344 54Q386 87 348 125L448 112L452 58Z"/>
    <path fill="${r?"#bb6271":a}" opacity=".8" d="M359 65Q396 85 366 110Q350 100 359 65"/>
  </g>
  <path fill="${A}" d="M350 99Q346 119 300 141Q293 131 284 121Q301 107 350 99Z"/>
  <g fill="none" stroke="#fce6bd" opacity=".6" stroke-width="1">${p}</g>
  ${n?'<path stroke="#fff6d6" stroke-width="3" fill="none" d="M348 104Q326 131 300 140M253 128L232 154"/>':""}
  <path fill="none" opacity=".78" d="M359 63Q384 104 351 121M367 70Q392 96 368 111M446 91L405 96L398 92"/>
  <circle cx="398" cy="82" r="7.8" fill="#e9b14b"/><circle cx="399" cy="82" r="4.8" fill="#142529"/>
  <circle cx="401" cy="80" r="1.8" fill="white" stroke="none"/>
 </g>
 </svg>`}var H0=new Set(ei.map(i=>i.id)),Ku="alpine.turna.logbook.1",Dh=i=>i&&Number.isInteger(i.length)&&i.length>0&&i.length<300&&Number.isFinite(i.weight)&&i.weight>0&&i.weight<100&&Number.isFinite(i.distance)&&i.distance>=0&&i.distance<=80&&typeof i.bait=="string"&&i.bait.length<=42&&Number.isSafeInteger(i.time)&&i.time>0&&i.time<864e13,Zc=i=>typeof i=="string"&&i.length<16e4&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(i),Xu=12,Zu=(i,e)=>!e||i.length>e.length||i.length===e.length&&i.weight>e.weight;function qu(i){let{time:e,bait:t,length:n,weight:s,distance:r}=i,o={time:e,bait:t,length:n,weight:s,distance:r,night:!!i.night,species:wi(i.species).id};return Zc(i.shot)&&(o.shot=i.shot),o}function O0(i){let e={count:0,best:null,list:[],seen:[]},t=!0,n=!1;try{i??=window.localStorage;let a=i.getItem(Ku);if(a){let c=JSON.parse(a),l=(Array.isArray(c.list)?c.list:[]).filter(Dh).slice(0,Xu).map(qu),A=new Set((Array.isArray(c.seen)?c.seen:[]).filter(m=>H0.has(m))),h=Dh(c.best)?qu(c.best):null;h&&A.add(h.species);for(let m of l)A.add(m.species);let f=h&&l.find(m=>m.time===h.time&&m.length===h.length&&m.weight===h.weight);f&&h.shot&&!f.shot&&(f.shot=h.shot),h&&!l.length&&l.push(h);let u=l.reduceRight((m,p)=>Zu(p,m)?p:m,f||h),g=Number.isSafeInteger(c.count)&&c.count>=l.length?c.count:l.length;e={list:l,best:u,count:g,seen:[...A]}}}catch{t=!1}function s(){if(!i)return;let a={...e,best:e.list.includes(e.best)?null:e.best},c=f=>{try{return i.setItem(Ku,JSON.stringify(f)),!0}catch{return!1}};if(c(a)){t=!0,n=!1;return}let l=[...e.list,...a.best?[a.best]:[]].filter(f=>f.shot);l.sort((f,u)=>f.shot.length-u.shot.length||+(u===e.best)-+(f===e.best));let A=0,h=l.length-1;for(t=!1;A<=h;){let f=A+h>>1,u=new Set(l.slice(0,f)),g=m=>m?.shot&&!u.has(m)?{...m,shot:void 0}:m;c({...a,best:g(a.best),list:a.list.map(g)})?(t=!0,n=!0,A=f+1):h=f-1}}function r(a,c,l=Date.now()){let A={time:l,bait:a.bait,length:a.length,weight:a.weight,species:wi(a.species).id,distance:Math.round(a.castDistance*10)/10,night:!!c};if(!Dh(A))return;let h=Zu(A,e.best);return h&&(e.best=A),e.seen.includes(A.species)||e.seen.push(A.species),e.list.unshift(A),e.list.length=Math.min(Xu,e.list.length),e.count++,s(),{record:h,row:A}}function o(a,c){!Zc(c)||!e.list.includes(a)&&e.best!==a||(a.shot=c,s())}return{log:r,photo:o,get data(){return e},get saving(){return t},get limited(){return n}}}var yh=(i,e=0)=>i.toFixed(e).replace(".",","),ju=new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),Kt=i=>document.getElementById(i);function $u(){let i=O0(),e=null,t=0,n=null,s=!1,r=Kt("album");function o(A){n=A;let h=wi(A.species).name;Kt("albumName").textContent=(i.data.best===A?"En uzun av\u0131n \xB7 ":"")+h,Kt("detail").textContent=A.length+" cm  \xB7  "+yh(A.weight,2)+" kg",Kt("when").textContent=ju.format(A.time)+"  \xB7  "+(A.night?"Kuzey \u0131\u015F\u0131klar\u0131":"G\xFCn do\u011Fumu"),Kt("how").textContent=A.bait+"  \xB7  "+yh(A.distance,1)+" m at\u0131\u015F";let f=Kt("memory"),u=Kt("saveImage"),g=Kt("illustration");u.hidden=!0,u.removeAttribute("href"),u.removeAttribute("download");let m=()=>{n===A&&(f.onerror=f.onload=null,f.hidden=!0,f.removeAttribute("src"),g.innerHTML=Xc(A.species)+"<figcaption>T\xFCr \xE7izimi</figcaption>",g.hidden=!1)};Zc(A.shot)?(g.hidden=!0,f.hidden=!1,f.alt="\u0130skelede yakalad\u0131\u011F\u0131n "+h,f.onerror=m,f.onload=()=>{n!==A||!f.naturalWidth||(u.href=A.shot,u.download="Turna-"+A.length+"cm-"+A.time+".jpg",u.hidden=!1)},f.src=A.shot):m();for(let p of Kt("entries").children)p.setAttribute("aria-pressed",String(p.dataset.k===String(A.time)))}function a(){let{best:A,count:h,list:f}=i.data;if(Kt("journalInfo").textContent=i.saving?i.limited?"\xD6l\xE7\xFCler kaydedildi. Yer s\u0131n\u0131rl\u0131 oldu\u011Fu i\xE7in baz\u0131 foto\u011Fraflar yaln\u0131zca bu oturumda g\xF6r\xFCnecek.":h?"Son 12 av ve rekorun bu taray\u0131c\u0131da saklan\u0131r.":"\u0130lk bal\u0131\u011F\u0131n\u0131 yakalad\u0131\u011F\u0131nda boyu, a\u011F\u0131rl\u0131\u011F\u0131 ve kulland\u0131\u011F\u0131n yem burada g\xF6r\xFCnecek.":"Taray\u0131c\u0131 kayd\u0131na eri\u015Filemedi. Bu oturumda saklan\u0131r.",Kt("entries").replaceChildren(),Kt("entry").hidden=Kt("stats").hidden=Kt("rowsTitle").hidden=!f.length,!!f.length){Kt("total").textContent=String(h),Kt("best").textContent=A.length+" cm",Kt("jumpToBest").onclick=()=>o(A);for(let u of f){let g=document.createElement("button");g.dataset.k=u.time;let m=[u.length+" cm",yh(u.weight,2)+" kg",wi(u.species).name,ju.format(u.time)];for(let p of m){let d=document.createElement("span");d.textContent=p,g.append(d)}g.onclick=()=>o(u),Kt("entries").append(g)}o(f[0])}}function c(A,h,f,u){let g=i.log(A,h);g&&(s=g.record,e=g.row,t=f+.78)}function l(A,h,f){if(!e)return;if(A.phase!=="landed"){e=null;return}if(h<t)return;let u=e;try{let g=typeof f=="function",m=g?f():document.createElement("canvas");if(!g){if(!f?.width||!f.height)return;let p=f.width/f.height,d=Math.min(f.width,Math.round(f.height*1.52)),B=Math.min(f.height,Math.round(d*.53)),E=Math.min(f.height-B,Math.max(0,Math.round(f.height*(p<.86?.622:.672)-B*.55)));m.width=640,m.height=Math.round(m.width*B/d),m.getContext("2d").drawImage(f,(f.width-d)/2,E,d,B,0,0,m.width,m.height)}if(!m?.width||!m.height)return;for(let p of[.84,.68,.47]){let d=m.toDataURL("image/jpeg",p);if(Zc(d)){i.photo(u,d),r.open&&n===u&&o(u);break}}}catch{}finally{e=null}}return{render:a,register:c,shot:l,get pending(){return!!e},get count(){return i.data.count},get record(){return s},get seen(){return i.data.seen},get recentSpecies(){return i.data.list.slice(0,3).map(A=>A.species)}}}var ef=9.81,tf=64,pr=11,Y0=193273,{sin:V0,cos:z0,sqrt:J0,min:Sh,max:Ih}=Math,W0=`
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
`,K0=`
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
`;function nf(i){let e=new Float32Array(tf*pr),t=new Do(e,pr);t.setUsage(jn);let n=new vo;n.setAttribute("position",new Le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("source",new Gi(t,4,0)),n.setAttribute("launch",new Gi(t,4,4)),n.setAttribute("bead",new Gi(t,3,8));let s={value:0},r=i.children.find(B=>B.isDirectionalLight),o=new yt({uniforms:{now:s,lamp:{value:r?.color??new pe(16765854)}},vertexShader:W0,fragmentShader:K0,depthWrite:!1,transparent:!0}),a=new it(n,o);a.name="Su damlalar\u0131",a.frustumCulled=!1,a.renderOrder=2,i.add(a);let c,l,A,h,f,u;function g(){return l=Math.imul(1664525,l)+1013904223>>>0,l/4294967296}function m(){c=n.instanceCount=s.value=0,a.visible=!1,l=Y0,A=1/0,h=-1/0,f=u=0}m();function p(B,E){if(!E||!Number.isFinite(E.x+E.z))return;let w=Number.isFinite(E.strength)?Sh(1,Ih(0,E.strength)):.5;if(w===0)return;let C=E.x,Q=E.z,v=s.value-h<.062&&(C-f)**2+(Q-u)**2<.16,y,M,x,T=!1;switch(B){case"splash":if(v)return;y=7+Math.round(w*17),M=.87+w*2.04,x=.54+w*1.17;break;case"bite":y=8,M=1.05,x=.66;break;case"hook":y=22,M=2.78,x=1.42;break;case"pull":y=14,M=2.26,x=1.64;break;case"land":y=9,M=1.1,x=.86;break;case"release":y=6,M=.18,x=.22,T=!0;break;case"ripple":if(w<.4||v)return;y=4,M=.77,x=.58;break;default:return}let F=s.value;B!=="ripple"&&(h=F,f=C,u=Q);let U=g()*6.283185,k=Number.isFinite(E.y)?E.y:0,P=T?Ih(.025,k-.041):B==="land"?Ih(.032,k):.014;for(let H=0;H<y&&c<tf;H++){let X=U+H*2.39996+g()*.64,O=z0(X),se=V0(X),R=g(),ue=T?.035+.12*g():.048+.054*g(),Fe=x*(.24+.76*g()),Ke=M*(.41+.59*g())-(T?g()*.42:0),$e=P+.014*g(),Oe=(Ke+J0(Ke*Ke+2*ef*$e))/ef,z=pr*c++;e[z]=C+O*ue,e[z+1]=$e,e[z+2]=Q+se*ue*(T?.32:1),e[z+3]=F,e[z+4]=O*Fe,e[z+5]=Ke,e[z+6]=se*Fe-(T?.45:0),e[z+7]=Oe,e[z+8]=(.003+.0085*R*R)*(T?.57:.82+.43*w),e[z+9]=.52+.43*g(),e[z+10]=g()*6.283185,A=Sh(A,F+Oe)}n.instanceCount=c,t.needsUpdate=!0,a.visible=!0}function d(B){if(!c||!(B>0))return;let E=s.value+=B;if(E<A)return;A=1/0;let w=0;for(let C=0;C<c;C++){let Q=C*pr,v=e[Q+3]+e[Q+7];E>=v||(A=Sh(A,v),w!==C&&e.copyWithin(w*pr,Q,Q+pr),w++)}w!==c&&w&&(t.needsUpdate=!0),n.instanceCount=c=w,w||(a.visible=!1,s.value=0,h=-1/0)}return{emit:p,update:d,reset:m}}function ti(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new qe,l=0;for(let A=0;A<i.length;++A){let h=i[A],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,A),l+=u}}if(t){let A=0,h=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+A);A+=i[f].attributes.position.count}c.setIndex(h)}for(let A in r){let h=sf(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let f=0;f<h;++f){let u=[];for(let m=0;m<o[A].length;++m)u.push(o[A][m][f]);let g=sf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(g)}}return c}function sf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(e===void 0&&(e=A.array.constructor),e!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let h=c/t;for(let f=0,u=A.count;f<u;f++)for(let g=0;g<t;g++){let m=A.getComponent(f,g);a.setComponent(f+h,g,m)}}else o.set(A.array,c);c+=A.count*t}return s!==void 0&&(a.gpuType=s),a}function rf(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new _,new _,new _],r=new _,o=new _,a=new _,c=new _;function l(m){let p=~~(m.x*n),d=~~(m.y*n),B=~~(m.z*n);return`${p},${d},${B}`}let A=i.index?i.toNonIndexed():i,h=A.attributes.position,f={};for(let m=0,p=h.count/3;m<p;m++){let d=3*m,B=s[0].fromBufferAttribute(h,d+0),E=s[1].fromBufferAttribute(h,d+1),w=s[2].fromBufferAttribute(h,d+2);r.subVectors(w,E),o.subVectors(B,E);let C=new _().crossVectors(r,o).normalize();for(let Q=0;Q<3;Q++){let v=s[Q],y=l(v);y in f||(f[y]=[]),f[y].push(C)}}let u=new Float32Array(h.count*3),g=new Dt(u,3,!1);for(let m=0,p=h.count/3;m<p;m++){let d=3*m,B=s[0].fromBufferAttribute(h,d+0),E=s[1].fromBufferAttribute(h,d+1),w=s[2].fromBufferAttribute(h,d+2);r.subVectors(w,E),o.subVectors(B,E),a.crossVectors(r,o).normalize();for(let C=0;C<3;C++){let Q=s[C],v=l(Q),y=f[v];c.set(0,0,0);for(let M=0,x=y.length;M<x;M++){let T=y[M];a.dot(T)>t&&c.add(T)}c.normalize(),g.setXYZ(d+C,c.x,c.y,c.z)}}return A.setAttribute("normal",g),A}var Br={id:62,name:"Turna Kona\u011F\u0131",x:0,z:50,y:3.06770542887984,width:9,depth:10},of=[[23.716,-66.124,.912],[-91.032,-111.802,1.461],[54.42,-115.903,.56],[71.43,-87.261,.785],[-97.581,-125.181,.659],[-99.393,-102.596,.556],[-118.755,-99.535,.639],[-40.559,-74.71,1.049],[-45.1,-85.502,1.521],[-64.464,-71.575,.551],[-104.989,-70.841,.772],[-30.497,-106.418,1.052],[-61.233,-108.828,.901],[-22.083,-116.075,1.105],[-45.745,-127.286,.578],[-67.696,-118.934,.701],[-24.461,-98.083,1.431],[-4.539,-64.18,1.343],[-125.388,-83.861,1.043],[-122.164,-119.96,1.493],[-5.531,-126.33,.943],[-81.164,-85.092,.956],[51.562,-74.805,1.035],[-77.605,-125.708,.925],[-59.223,-79.012,.5],[-40.776,-70.044,1.217],[-116.021,-95.936,.611],[-42.08,-65.103,1.005],[-45.066,-105.813,1.396],[47.872,-114.954,1],[-15.656,-75.395,1.16],[-94.581,-92.868,1.479],[-51.376,-73.187,.546],[-72.868,-101.33,1.27],[-47.106,-76.752,1.344],[3.826,-121.129,1.456],[-56.017,-107.857,1.411],[-97.965,-85.977,1.102],[-50.601,-93.153,.714],[68.688,-63.39,.485],[-38.076,-65.072,1.119],[-93.069,-97.428,.67],[-6.271,-77.664,1.498],[18.685,-93.513,1.378],[-72.104,-120.857,.876],[13.92,-90.916,.942],[-31.097,-66.274,.724],[25.088,-61.375,1.005],[-125.129,-115.396,.933],[25.707,-111.185,.703],[-109.353,-103.418,1.149],[-88.052,-67.455,.852],[-109.637,-113.802,1.251],[-58.713,-127.541,1.238],[-111.339,-126.792,1.19],[40.112,-67.51,.513],[-53.808,-69.103,1.097],[21.787,-103.464,.666],[-24.23,-104.926,1.14],[-93.445,-90.743,.929],[71.836,-84.145,1.024],[-29.776,-85.278,.931],[54.31,-116.996,1.108],[-46.012,-78.745,1.036],[16.339,-62.084,.798],[-111.409,-80.228,.761],[-107.099,-72.155,.879],[-108.42,-67.548,1.233],[-114.387,-62.799,1.068],[16.97,-100.149,1.265],[18.083,-92.792,1.182],[17.483,-80.687,1.12],[49.01,-100.251,1.198],[48.643,-93.824,1.26],[46.521,-81.382,1.302],[-110.089,32.41,.704],[-21.748,-55.875,.752],[-80.495,-37.543,.713],[-46.469,68.289,1.077],[11.637,78.341,.754],[-66.901,-25.805,.884],[17.684,-52.901,1.392],[-55.062,1.752,.896],[-31.519,-10.717,.62],[-89.507,-14.077,.921],[-41.893,47.136,1.354],[-93.451,85.434,1.176],[-115.045,-47.55,.776],[-22.772,17.47,.507],[30.017,-58.009,1.307],[57.302,-56.13,.853],[-6.312,22.874,.979],[-14.145,64.023,.832],[-95.119,79.566,1.298],[-93.594,61.685,.816],[-43.096,6.751,1.295],[-3.546,24.511,1.195],[-47.407,-1.264,.814],[-18.707,-27.863,1.023],[-15.193,86.596,1.263],[-32.11,77.389,.535],[-13.767,99.291,.521],[-10.311,27.896,.936],[-62.167,-7.119,1.216],[-71.123,-39.061,1.212],[15.364,-26.448,1.355],[-64.34,102.879,1.392],[-88.247,41.569,1.36],[-7.956,-22.003,1.078],[24.105,-1.381,.704],[-104.997,79.687,1.374],[-116.204,-22.737,.665],[-116.863,15.869,.776],[11.739,125.409,1.065],[-98.962,54.771,.752],[-53.432,-34.582,.897],[42.956,110.776,.722],[8.44,-29.162,.566],[-35.192,61.089,.623],[-96.571,98.613,.672],[-125.674,99.791,.842],[-9.636,64.852,1.449],[38.155,-31.929,1.367],[35.051,60.939,1.158],[-38.049,55.502,.919],[-33.185,-46.841,.495],[3.663,105.795,.851],[14.642,36.177,.992],[-38.368,-60.208,.889],[-38.012,-12.167,1.288],[4.342,72.935,.606],[-121.99,11.462,.528],[-34.858,-33.564,.541],[-15.797,56.181,1.474],[-47.434,23.946,1.399],[-34.319,18.326,1.257],[-48.903,-19.713,.852],[26.78,-37.587,1.087],[41.322,-25.908,.512],[23.567,125.206,1.528],[1.206,111.164,.646],[31.651,71.859,1.229],[-126.708,83.706,.736],[-.209,100.493,1.342],[13.818,68.31,1.216],[-63.848,-48.301,1.306],[-2.626,-59.355,1.204],[1.147,113.456,1.521],[-61.599,-41.441,1.122],[-2.402,30.118,.837],[-37.314,-52.994,1.127],[68.608,117.967,1.185],[-118.303,42.487,.493],[3.734,-9.113,1.407],[16.117,85.415,1.019],[-13.65,-1.312,.917],[16.637,28.738,1.174],[-98.797,-13.94,.736],[-89.327,105.951,1.307],[-121.389,49.333,.548],[22.587,124.122,1.195],[.894,74.665,1.009],[-70.054,-22.879,.878],[-18.609,-50.105,.883],[-13.966,22.013,.803],[-3.105,4.45,.791],[8.254,100.989,.981],[-104.578,31.908,1.528],[2.409,-57.049,.789],[-63.002,-34.917,.9],[-114.747,112.604,.686],[-20.702,-25.336,1.151],[-6.731,30.033,.595],[-22.319,-29.219,1.173],[15.871,42.128,1.352],[48.324,-.176,1.043],[-51.647,-48.061,1.471],[10.462,-1.071,.99],[2.953,16.791,.95],[-34.941,29.097,.9],[43.99,-12.516,1.256],[15.201,124.846,.644],[-55.971,-60.723,1.131],[-30.576,-43.698,.486],[-125.69,55.124,.566],[-2.195,5.505,.71],[-119.405,17.412,.575],[-15.136,-10.121,.603],[-4.332,-9.096,1.026],[-107.466,23.325,1.469],[-101.03,48.471,.666],[-48.824,-59.287,.492],[37.855,119.799,1.06],[-86.771,36.027,.878],[-32.954,-34.635,.64],[-3.595,93.538,.653],[-109.144,-26.958,.887],[17.04,.991,1.342],[-59.201,21.476,1.325],[23.331,34.61,1.442],[-70.372,102.084,1.059],[-5.039,-11.42,1.138],[-85.735,104.599,1.416],[-44.691,64.803,.923],[-117.005,11.956,.87],[-3.182,-38.723,1.228],[-10.266,22.354,1.228],[-30.665,65.934,1.007],[-63.371,-29.745,1.405],[-6.259,75.781,1.127],[35.685,-1.549,.684],[-105.665,40.406,.507],[-76.944,88.291,.594],[-27.808,56.551,1.175],[-10.824,-17.31,.629],[-16.644,-16.783,1.162],[-73.985,-59.593,1.347],[-14.48,90.91,.515],[-105.197,-33.44,1.49],[-13.959,92.702,.5],[7.611,65.75,.78],[47.51,-7.672,.96],[-126.259,89.592,.578],[-15.124,39.666,1.073],[-16.402,44.958,1.08],[-16.094,51.407,1.37],[-14.741,55.196,1.358],[9.478,37.542,1.315],[10.861,45.266,.825],[10.993,50.627,1.227],[14.357,55.953,1.306],[79.547,-65.421,1.197],[79.54,-67.613,1.193],[97.393,38.3,1.261],[91.021,43.839,.976],[92.98,50.879,1.034],[98.392,57.994,.954],[124.715,37.239,.756],[124.152,44.812,1.007],[124.239,50.304,1.349],[120.528,55.372,1.264]],mr=new Int16Array(66049);{let i=atob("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XRJkEmsSchJ6EkkSqRG0EIIPKg7EDGQLHgoFCSoInQdrB5oH3QchCGYIqwjyCDkJggnLCRUKYAqsCvkKRwuVC+ULNAyEDNUMJQ12DcYNFw5nDrYOBg9WD6YP9g9HEJcQuwboBhgHSAd7B60H3gcJCDUIWwh1CIQIhQh1CFcIKwjzB7QHbgcoB+UGoAZgBigG+AXPBa8FlwWBBWsFVAU8BSUFDQX2BOAEywS3BKUElASGBHoEcARoBGEEXARYBFQEUgRQBE4ETARJBEcEQwQ/BDkEMgQqBCAEFgQMBAEE9gPrA+AD1QPLA8IDuQOyA6wDqAOkA6EDnwOcA5kDlgOSA4wDhQN8A3EDZANVA0YDNgMnAxgDCgP7Au0C3wLSAsMCtQKnApgCiAJ4AmgCWAJJAjkCKgIbAg0C/gHwAeEB0wHGAbgBqgGcAY4BfgFtAVsBSQE2ASMBEAH+AO0A3QDPAMIAtwCvAKoAqQCrALEAuQDCAM0A2ADjAO0A9gD9AAIBBAEBAf0A+QD0APAA6wDmAOAA2gDUAM4AxwDCAL0AugC3ALYAtACzALMAswCzALQAtQC3ALoAvQDCAMgAzwD/AMAB/QKZBHUGdAh/CnoMSA7PD/MQmBG2Eb0RwxHIEc8R1hHdEeQR6xHyEfkRABIHEg4SFRIdEiQSKxIyEjkSQBJIEk8SVxJeEmUSXRLsERgR/A+vDkkN4AuIClQJVwihB0IHRweIB8sHDghSCJgI3ggkCWwJtQn+CUgKlArhCi4LfAvLCxoMagy6DAoNWg2qDfoNSQ6YDucONw+GD9YPJhB2EMcG9QYlB1YHiQe7B+kHFwhBCGYIhAidCK8ItAioCIkIXggkCOIHmgdTBwUHugZ3BjMG9wXDBZgFcwVYBUEFKgUTBfwE5gTQBLsEqASWBIYEeARsBGIEWgRUBE8ESwRIBEUEQwRCBEAEPgQ7BDgENAQvBCgEIAQXBA4EBAT5A+8D5APZA88DxQO8A7QDrQOnA6MDnwOdA5oDmAOVA5EDjQOHA4ADdwNsA18DUANAAzEDIQMTAwQD9gLoAtoCzAK+Aq8CoQKSAoICcgJiAlICQgIzAiQCFQIGAvgB6gHcAc4BwAGyAaQBlwGIAXkBaAFWAUQBMQEeAQwB+gDpANkAywC/ALUArACoAKcAqgCvALcAwQDLANYA4gDsAPUA/AABAQMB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4hFXEWkQNA/QDVYM3Ap3CTsIPAeNBjsGUgaNBskGBQdDB4EHvwf/B0AIgQjECAgJTQmTCdoJIwptCrgKBAtQC54L7As6DIgM1gwkDXENvg0KDlYOog7uDjoPhw/TDxAHRQd3B6oH2wcMCDcIXgiACJsIrgi4CLkIrwibCIEIYgg+CBcI7Ae9B5AHXgcqB/4GywaYBnIGQgYLBtUFowVqBTUFDwXlBMEEpQSPBH8EcwRoBF8EVwRQBEsERgRCBD8EPAQ5BDYENAQxBC4EKwQnBCIEHAQWBA8ECAQABPkD8QPpA+ED2gPTA8wDxgPAA7kDsQOpA6EDlwONA4IDdgNqA1wDTgM/Ay8DIAMQAwAD8QLjAtQCxgK4AqoCnQKPAoECcwJkAlUCRgI2AigCGgINAgEC9QHpAd4B0gHHAbwBsAGlAZkBjQGAAXIBYwFUAUQBNAElARYBBwH5AOwA4ADWAM0AxgDBAL0AuwC5ALgAuAC5ALkAugC7ALsAuwC7ALkAtwC0ALIAsQCwAK8ArwCuAK0ArACqAKcApAChAJ8AngCdAJ4AoACjAKgArQCzALoAwQDJANEADgHdASUDyASqBqwItAqlDGIOzg/MED0RRBFLEVIRWBFfEWURbBFzEXkRgBGGEYwRkxGaEaERqBGvEbURvBHFEcwR0xHaEeER6BHsEZURzxC4D2YO8gxzC/8JqwiLB7EGLwYVBksGhQbABvwGOAd1B7MH8gcyCHIItAj3CDsJgQnHCRAKWQqkCvAKPAuJC9cLJQxzDMEMDg1bDagN8w0+DooO1g4iD20PuQ8dB1IHhQe3B+sHGQhDCGgIiQihCLIIuQi3CKkIkgh2CFUIMAgGCNkHrAd7B0gHFgfmBrMGfwZYBikG+wXcBawFegVSBScF/gTaBL8EpASNBHsEcARmBF4EVwRSBE0ESAREBEEEPgQ7BDgENQQyBC8EKwQmBCEEGwQUBA4EBwT/A/gD8QPqA+ID3APVA88DyAPBA7gDrwOlA5oDjgOBA3QDZQNWA0YDNgMmAxcDBwP4AukC2gLLAr0CsAKiApQChgJ5AmsCXAJNAj4CLwIhAhQCCAL8AfAB5QHbAdABxQG7AbABpQGZAY0BgQFzAWUBVgFHATgBKQEbAQwB/wDyAOcA3QDVAM4AyQDEAMAAvQC6ALcAtQCzALEArwCtAKsAqQCnAKQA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Twy/CjoJ2AevBtEFUAU+BXEFpgXbBREGRgZ8BrMG6gYhB1oHkwfNBwkIRQiDCMMIBAlICY0J1AkcCmYKsQr8CkgLlAvhCy0MeAzDDA0NVg2eDecNMA55DsMODA80BjkGRQZaBnUGmQbGBvcGLAdjB5YHwQfhB/oHBQj9B+sHxweNB1sHJwfrBrgGhQZNBh4G8QXEBZ0FeQVaBT8FJwUXBQgF/gT5BPME7ATlBNoEzgS8BKcEkwSABHAEZwRhBFwEVwRSBE4ESQRFBEAEPAQ3BDMELgQoBCMEHgQYBBIEDAQGBP8D+QPyA+sD4wPYA8sDuwOqA5cDgwNuA1gDQwMtAxgDBAPxAuEC0gLDArQCpgKZAosCfgJxAmUCWAJLAj4CMQIkAhYCCQL+AfMB6gHiAdoB0wHMAcUBvgG3AbABpwGeAZQBiQF+AXMBZwFbAU8BQwE4ASwBIgEYAQ4BBgH+APgA8QDnANwA0ADDALUApgCYAIkAfABvAGMAWQBRAEsASABGAEUARgBHAEkASwBNAE8ATwBPAE4ATQBLAEkASABKAE8AVwBhAG0AegCIAKUASwF5Ag8E7gX2BwgKAAzCDTkPRRDJENUQ2xDhEOcQ7RDzEPkQ/hADEQkRDxEWERwRIhEoES8RNRE7EUQRSxFSEVgRXxFlEWwRTxG4EL4PeA4BDXIL4wlqCB4HFAZfBRIFMQVkBZgFzQUCBjcGbAaiBtgGDwdGB38HuAfzBy8IbAirCOwILwlzCboJAgpLCpUK4AosC3cLwwsPDFoMpAzuDDYNfg3GDQ8OWA6hDusOIgYgBh4GHQYkBjIGSgZpBo8GvAbpBhQHPAdfB3UHiAePB38HagdEBwUH0gafBmMGNAYGBtQFrAWHBWQFRwUuBRsFCwUABfoE8wTtBOcE4ATdBNMExQSzBJ8EiwR3BGgEYARbBFYEUQRMBEcEQwQ+BDoENQQwBCsEJQQgBBoEFAQOBAgEAgT7A/QD7QPmA94D0wPFA7UDowOQA3wDZgNRAzsDJQMQA/sC6QLZAsoCuwKsAp4CkQKEAncCagJeAlECRQI4AisCHgIRAgQC+QHvAeYB3gHXAdABygHDAb0BtgGvAacBngGVAYoBfwF0AWgBXQFRAUUBOgEvASUBGwESAQkBAgH7APQA6gDfANIAxAC1AKYAlwCIAHoAbABgAFYATQBHAEMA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YgWVBDMERgR1BKUE1gQGBTgFaAWZBcgF+AUnBlcGhwa3BukGHAdQB4YHvgf4BzQIcwizCPUIOQl+CcMJCgpRCpgK4AooC28Ltgv8C0EMhgzMDBMNWw2jDe0N2wXaBdkF2AXXBdUF0gXNBcgFwAW2BaoFnQWOBX0FbAVaBUcFNQUqBScFLAUyBTIFNQUqBScFHwUNBQMF9wTxBOoE5ATdBNkE1ATQBMsEyATGBMMEwAS9BLwEuwS0BKMEiwRuBE4EMQQdBBQEDgQIBAIE/AP2A/AD6gPkA90D1gPQA8kDwQO6A7IDqgOhA5cDigN7A2oDWANEAy8DGQMDA+wC1wLCAq4CnAKMAn4CcgJmAlwCUwJLAkMCPAI1Ai4CJgIeAhYCDAIBAvYB6wHgAdYBzAHCAbkBsAGmAZ4BlQGMAYQBewFzAWsBYwFdAVYBUQFLAUYBQQE9ATgBMwEtASgBIQEbARIBCAH8AO4A3wDPAL4ArgCdAI0AfQBvAGIAVwBOAEcAQQA9ADsAOAA3ADYANAAzADEALgAqACYAIwAfABwAGwAcACAAJQAsAE4ABgFIAvED4QX2BxAKDgzPDTQPGxBnEGwQcRB2EHoQehB/EIQQihCPEJQQmhCfEKUQqhCvELUQuhDEEMoQzxDVENsQ4RDnEMAQExD6Dp0NCAxdCrcILgfbBdYEMwQIBDUEZQSVBMYE9wQoBVgFhwW1BeMFEQY/Bm4GnQbNBv4GMQdmB5wH1QcRCE8IjgjQCBIJVgmbCeAJJwptCrQK+wpBC4cLzQsRDFYMnAziDCoNcg28DdIF0gXRBdAFzwXOBcsFxwXBBboFsAWlBZgFigV7BWwFWwVKBToFKQUYBRAFDQUOBQkFCgUIBf4E/AT1BPEE6wTlBN0E2ATUBM8EywTIBMUEwgS/BL0EvAS7BLkEuASuBJoEfQRbBDkEGwQJBAIE/AP1A+8D6QPjA90D1gPQA8kDwgO7A7QDrAOkA5wDkwOJA3wDbANbA0gDNAMfAwkD8wLdAscCsgKeAo0CfQJvAmMCWAJPAkcCQAI6AjQCLgIoAiICHAIUAgsCAQL2AeoB3wHUAcoBvwG1AaoBoAGWAY0BgwF7AXIBagFiAVwBVgFRAU0BSQFGAUIBPwE8ATgBNAEvASkBIgEaAQ8BAwH1AOUA1QDFALQAowCSAIMAdABnAFsAUQBKAEQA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awOfA9MDBwQ6BGwEnQTLBPcEIAVIBW4FkwW4Bd0FAgYpBlEGewaoBtcGCgdBB3oHtQfyBy8IbgitCO0ILglwCbIJ8wk2CncKuQr7Cj0LgAvGCwwMVAydDKMFpAWlBaUFpgWmBaUFowWfBZoFkgWKBYIFegVyBWsFYwVcBVQFTQVFBT4FNgUuBSYFHQUTBQgF+wTqBNoEywTCBL4EvQS8BLsEuQS4BLcEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BKkEiQRaBCQE7wPGA7QDrQOmA58DmAORA4kDggN6A3IDaQNgA1YDTANAAzEDIAMOA/oC5QLPArgCogKLAnYCYQJOAjwCLQIhAhgCEQINAgoCCgIKAgwCDQIOAg8CDgILAgYC/wH1AekB3QHPAcABsQGiAZMBhAF2AWgBXAFRAUgBQQE8AToBOgE8AT8BRAFJAU4BUwFXAVoBWwFaAVYBTwFFATkBLAEcAQwB+wDoANYAwwCxAJ8AjgB+AG8AYwBXAE4ARQA+ADcAMQAsACYAIQAbABQADQAHAAEA+//1//D/6//o/+X/QAA/Ab8CnASyBtwI9graDGcOeQ/wD/cP+g/+DwIQBhAKEA4QEhAWEBkQHRAhECUQKRAtEDEQOhA/EEMQSBBNEFIQVhBYEPAP/w6nDQYMRwp9CMoGSQUXBEwDAAMpA1wDkAPFA/kDLAReBI4EvATnBBAFNgVbBYAFowXHBesFEQY4BmEGjAa6BuwGIgdbB5YH0QcOCEwIiwjKCAoJSwmMCc0JDwpQCpEK0goUC1cLnAviCyoMcwybBZwFnQWeBZ4FnwWeBZwFmQWUBYwFhAV9BXUFbgVoBWEFWgVUBU0FRwVABTkFMQUqBSIFGAUNBQAF8QTfBM4EwQS6BLcEuAS5BLgEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BLYEtgS0BJ4EdQRABAcE1QO0A6kDogOaA5MDjAOFA30DdQNsA2QDWgNQA0UDOQMqAxkDBgPyAt0CxwKwApkCgwJtAlkCRQI0AiUCGQIQAgkCBQIEAgQCBQIHAgkCCwIMAgwCCQIFAv4B9AHpAdwBzgHAAbABoQGSAYMBdAFnAVsBUAFHAUABOwE6AToBPQFBAUYBTAFSAVgBXAFfAWEBYAFcAVUBSwE/ATEBIQERAf8A7ADZAMYAtAChAJAAfwBwAGMAVwBNAEQAPAA1AC4AKAAiABwAFQAPAAcAAQD6//T/7v/o/+P/3//e/1MAZwH1AtwE9gYgCTYLEw2TDpMP7w/yD/MP8w/zD/UP+A/8DwAQBBAIEAwQEBAUEBgQGxAfECMQJxArEC8QPBBBEEYQOBCmD5QOJA10C6YJ2AcqBroEqQMFA+kCGwNPA4MDuAPsAx8EUASABK4E2AQABSYFSgVtBZAFswXWBfoFIAZIBnIGoAbRBgcHPwd5B7MH8ActCGsIqgjpCCkJaQmqCesJKwpsCq0K7goxC3YLvAsEDE0MkgWTBZQFlQWWBZYFlgWUBZEFjAWGBX4FdwVwBWkFYwVdBVcFUQVLBUUFPgU4BTEFKgUiBRkFDgUBBfIE4gTQBMEEtgSyBLMEtgS2BLYEtgS2BLYEtQS2BLYEtgS2BLYEtgS3BLcEtwStBI0EXQQlBO0DvwOoA6EDmQOSA4oDggN6A3IDaQNgA1YDTANBAzQDJQMUAwED7ALXAsECqgKTAn0CZwJSAj8CLgIfAhMCCgIEAgAC/wH/AQECAwIFAggCCQIJAgcCAwL8AfMB6AHbAc4BvwGwAaEBkgGDAXUBaAFbAVEBSAFBAT0BPAE9AUABRAFKAVABVgFcAWEBZQFmAWUBYQFaAVABQwE1ASUBFAECAe8A3ADIALUAogCQAH8AcABiAFUASwBBADgAMQAqACMAHAAWAA8ACAAAAPn/8//s/+b/4P/b/9b/2/9qAJIBLwMeBTwHZAlyC0INsQ6aD90P3w/iD+UP6A/rD+0P8A/zD/MP9g/6D/4PAhAGEAoQDhASEBYQGRAdECEQJRApEAAQUQ8iDpwM4QoPCUYHpQVKBFED0gLeAhADQwN3A6sD3wMSBEMEcgSfBMkE8AQVBTkFWwV9BZ8FwgXlBQsGMgZbBogGuQbuBiUHXgeZB9QHEAhOCIwIywgKCUoJignKCQoKSwqLCssKDgtTC5kL4AsqDIgFiQWKBYsFjAWNBYwFiwWIBYQFfQV1BW4FaAViBVwFVgVQBUoFRQU/BTkFMwUsBSUFHgUVBQsF/gTwBOIE0QTBBLUErgSuBLEEtQS2BLYEtQS1BLYEtgS2BLYEtgS3BLcEtwS3BLcEtgSiBHoERAQIBNIDrQOhA5kDkQOJA4EDeQNwA2cDXgNTA0kDPQMwAyEDEAP9AugC0wK8AqYCjwJ5AmMCTgI7AioCGwIPAgYCAAL9AfsB/AH+AQACAwIFAgcCBwIGAgIC+wHyAecB2wHOAcABsQGjAZQBhQF3AWsBXwFUAUwBRQFBAUABQQFEAUkBTgFUAVoBYAFlAWgBaQFoAWQBXAFSAUYBNwEnARYBBAHxAN0AygC2AKMAkQCAAHAAYQBUAEkAPwA2AC0AJQAeABcAEAAIAAAA+P/x/+r/4//d/9f/0v/N/93/hQDAAWsDYgWCB6cJrQtwDcsOnA/KD80P0A/TD9UP2A/bD94P4Q/jD+YP6Q/sD+4P9A/4D/wPABAEEAgQDBAQEBQQFxDQD/YOrA0RDEcKegi5BigF5QMKA7EC1AIGAzgDbAOfA9IDBAQ1BGQEkAS5BOAEBAUoBUoFawWNBa8F0gX3BR4GRwZ0BqQG2AYPB0cHgQe7B/cHNAhxCK8I7ggtCWwJrAnrCSsKagqrCu0KMgt4C8ALCQx8BX0FfgV/BYAFgQWABX8FfAV4BXIFawVkBV0FVwVRBUwFRgVABTsFNQUvBSkFIwUdBRYFDQUDBfgE6wTdBM8EwASzBKsEqgStBLMEtgS1BLYEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEsASRBGAEJQTqA7oDoQOZA5EDiAOAA3cDbgNkA1oDUANFAzkDLAMcAwsD+ALkAs4CuAKiAowCdgJgAkwCOQIpAhoCDgIFAv8B+wH6AfsB/AH/AQICBAIGAgYCBQICAvsB8gHoAdwB0AHCAbQBpgGXAYkBfAFvAWQBWgFSAUwBSAFHAUgBSgFOAVMBWAFeAWMBZwFpAWoBaAFjAVwBUQFFATcBJwEWAQQB8gDfAMwAuQCmAJQAgwByAGMAVgBKAD8ANQArACMAGgASAAoAAQD5//D/6P/h/9r/0//N/8j/xP/g/58A7QGnA6cFywfsCecLmw3iDpsPuA+7D74PwA/DD8YPyQ/LD84P0Q/UD9YP2Q/cD98P4g/kD+cP6g/tD/oP/g8CEAMQmQ+kDkYNnwvQCfkHPAa3BIkDzgKdAssC+wItA18DkgPEA/UDJQRTBH4EpwTOBPIEFQU3BVkFewWdBcEF5QUMBjYGYgaRBsUG+wYzB2sHpQfgBxsIVwiUCNIIEAlOCY0JzAkLCkoKigrMChELVwufC+kLbgVvBXAFcQVyBXMFcwVxBW8FawVkBV0FVwVRBUoFRQU/BTkFNAUuBSkFIwUdBRcFEAUKBQIF+QTvBOME1wTLBL4EsQSpBKYEqQSvBLQEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLcEpAR7BEMEBgTOA6YDmAOPA4cDfQN0A2oDYANWA0sDQAM0AyYDFwMGA/MC3wLKArUCnwKKAnQCYAJMAjoCKQIaAg4CBgIAAvwB+wH7Af0B/wECAgQCBgIHAgYCAgL8AfQB6gHeAdIBxQG4AaoBnAGPAYIBdgFrAWIBWgFUAVABTwFPAVEBVAFYAVwBYAFkAWcBaAFoAWUBYAFYAU0BQQE0ASUBFQEEAfIA4QDOALwAqgCYAIcAdwBoAFoATQBBADYAKwAhABcADgAEAPv/8f/n/9//1//Q/8n/w/+//7v/4v+uAAoCzgPXBQAIJAodDMcN/g6fD64Prg+uD64PsQ+zD7YPuQ+8D78PwQ/ED8cPyg/MD88P0g/VD9gP2g/dD+AP4w/aD04PTQ7dDCsLWQmGB9IFXQRFA6QClALCAvECIQNSA4QDtAPlAxMEQARrBJQEugTfBAIFJQVHBWkFjAWwBdUF/QUmBlIGgga1BuoGIQdZB5EHywcFCEAIewi3CPQIMQluCawJ6gkpCmkKqwrwCjcLgAvLC2AFYAVhBWIFYwVjBWMFYgVgBVsFVgVPBUgFQgU8BTYFMAUqBSUFHwUZBRQFDgUIBQIF+wT0BOwE4wTZBM8ExQS6BK8EqASkBKYEqwSyBLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLIEkgRgBCME5QOyA5gDjgOFA3sDcQNnA1wDUQNGAzoDLgMgAxEDAAPuAtsCxwKyAp0CiAJ0AmACTQI7AisCHAIRAggCAgL+Af0B/QH+AQECAwIGAggCCAIHAgQC/gH2AewB4QHWAckBvAGvAaIBlgGKAX4BdAFrAWMBXgFaAVgBWAFZAVoBXQFfAWIBZAFmAWYBZAFgAVoBUgFHATwBLwEhARIBAwHzAOIA0QDAAK8AnwCOAH4AbwBgAFIARQA5AC0AIQAWAAsAAAD1/+r/3//V/83/xf+//7n/tf+y/+P/vAAgAuoD9QUeCD4KMgzVDQMPmA+iD6QPpQ+nD6gPqQ+rD6wPrQ+uD68Psg+1D7cPug+9D8APwg/FD8gPyw/ND9APvA8aD/kNeQy8CuQIEwdnBQkECAOEAo0CuQLnAhYDRQN1A6QD0wMBBC0EVwR/BKYEywTuBBIFNQVYBXwFoQXHBe8FGQZFBnUGpwbcBhIHSAd/B7cH8AcpCGMInQjYCBQJUAmNCcoJCApICooKzwoXC2ELrQtQBVEFUQVSBVMFUwVTBVIFTwVLBUUFPwU4BTIFLAUmBSAFGgUUBQ4FCAUCBf0E9wTwBOoE5ATdBNUEzgTGBL4EtQStBKYEowSkBKkErwS1BLYEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLgEuQS4BKUEegRABP8DxAObA40DgwN4A24DYwNXA0wDQAM0AygDGgMLA/oC6QLWAsMCsAKcAogCdAJiAk8CPgIuAiACFAILAgUCAQIAAgACAQIDAgYCCAIKAgoCCQIGAgAC+QHvAeUB2gHOAcIBtgGqAZ4BkgGHAX4BdQFuAWkBZQFjAWEBYQFhAWIBYgFjAWQBYwFhAV4BWQFSAUoBPwE0ASgBHAEOAQEB8gDkANQAxQC2AKYAlgCHAHcAaABZAEsAPQAvACIAFQAIAPz/7//i/9b/zP/D/7v/tP+v/6z/qv/m/8sANwIGBBQGOwhXCkQM3g0BD4gPjw+RD5IPkw+VD5YPmA+ZD5oPnA+dD58PoA+hD6MPpA+lD6cPqA+2D7gPuw++D5oP5A6zDSkMaAqRCMQGIgXKA9oCbgKGArEC3QIKAzgDZgOUA8ED7gMZBEIEagSRBLYE2wT/BCMFSAVtBZMFugXjBQ0GOgZqBpwG0AYFBzoHbwemB9wHFAhMCIQIvgj4CDMJbgmrCegJJwpqCq8K+ApDC5ALQQVBBUEFQgVCBUIFQgVABT4FOgU0BS4FKAUhBRsFFQUOBQgFAgX8BPYE8ATqBOQE3gTYBNIEzATHBMEEuwS2BLAEqwSmBKMEpASnBK0EswS3BLcEtwS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQSyBJEEXAQbBNsDpgOLA4ADdQNqA18DUwNHAzsDLgMhAxQDBQP1AuQC0gLAAq4CmwKJAnYCZAJTAkICMwIlAhkCEAIKAgYCBAIEAgUCBwIJAgsCDQINAgwCCQIEAvwB8wHqAd8B1AHJAb0BsQGmAZwBkQGIAYABegF1AXEBbgFrAWoBaAFnAWUBZAFiAWABXAFXAVEBSQFAATYBLAEhARYBCgH+APIA5QDYAMsAvQCuAJ8AkACBAHEAYQBRAEIAMwAkABUABgD4/+r/3P/O/8P/uf+x/6r/pv+j/6L/6v/bAFACJAQzBlkIcQpXDOcN/g54D3wPfQ9/D4APgg+DD4QPhg+HD4kPig+LD40Pjg+QD5EPkg+UD5UPlg+YD5kPmw9oD6AOYA3MCwYKPwh4BuAElgO4AmACgAKpAtMC/wIrA1cDgwOvA9oDBAQtBFUEewShBMcE7AQSBTcFXgWFBa4F2AUDBjEGYAaSBsYG+QYtB2EHlQfKBwAINghtCKQI3AgWCVAJiwnICQcKSgqQCtoKJgt0CzEFMAUwBTEFMQUxBTAFLwUsBSgFIwUdBRYFEAUKBQMF/QT2BO8E6QTjBNwE1gTQBMoExQS/BLsEtwSzBLAErgSrBKgEpgSkBKUEqASsBLEEtgS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQSjBHYEOAT1A7cDjQN+A3MDZwNbA04DQgM1AygDGwMNA/8C7wLfAs8CvgKtApsCigJ4AmcCVwJHAjkCKwIfAhYCDwILAgkCCQIJAgsCDQIPAhACEQIQAg0CBwIAAvgB7gHlAdoBzwHFAboBrwGlAZwBlAGMAYYBgQF9AXkBdgFzAW8BbAFoAWUBYQFcAVYBUAFIAUABNgEsASIBGQEPAQUB+wDxAOcA3ADQAMQAtwCqAJsAiwB7AGoAWQBIADcAJwAWAAUA9f/l/9X/x/+6/7D/p/+h/53/m/+b/+//6gBnAkEEUwZ4CIwKawzxDfsOZw9pD2oPbA9tD28PcA9xD3MPdA91D3cPeA96D3sPfA9+D38PgQ+CD4MPhQ+GD4gPSw96DjUNngvYCQMIQAavBG8DngJYAnsCogLKAvQCHgNIA3IDnQPHA/ADGAQ/BGYEjQSzBNoEAQUoBVAFeQWjBc4F+wUpBlgGiga9Bu8GIgdUB4cHugftByEIVgiLCMII+ggzCW0JqQnoCSsKcgq8CgkLWQshBSAFIAUgBSAFIAUfBR0FGwUXBRIFDAUFBf8E+ATxBOoE5ATdBNYEzwTJBMIEvAS2BLEErASpBKcEpgSlBKUEpQSmBKYEpgSoBKoErQSxBLUEtwS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEsQSNBFQEEATMA5YDfANwA2QDVwNKAz0DMAMiAxUDBwP5AuoC2wLMArwCrAKcAosCewJrAlwCTQI/AjECJQIcAhYCEQIPAg4CDwIQAhICEwIUAhUCEwIRAgsCBAL8AfQB6gHhAdcBzQHDAbkBsAGnAZ8BmAGSAY4BigGFAYABewF2AXEBawFlAV8BWAFQAUgBPwE1ASsBIgEZARABCAEAAfkA8QDpAOAA1gDMAMEAtACmAJYAhQB0AGIATwA9ACoAGAAFAPP/4f/Q/8D/sv+n/57/mP+V/5T/lf/t/+wAbQJKBF4GhQiZCnYM+g0AD2cPZw9nD2cPZg9mD2YPZg9lD2UPZQ9lD2QPZA9kD2MPYw9jD20Pbw9wD3IPcw90Dy4PVA4JDXALqgnYBxoGkARYA5ACUwJ2ApsCwgLpAhEDOgNiA4sDtAPcAwMEKgRSBHkEoATIBPEEGgVDBW4FmQXFBfMFIgZSBoMGtQbmBhcHSAd5B6oH2wcNCEAIdAioCN8IFglQCYsJygkNClQKoAruCkALEgURBRAFEAUQBQ8FDgUMBQoFBgUBBfsE9QTuBOcE4ATZBNIEygTDBLwEtQSvBKkEowSeBJoEmASXBJgEmgSdBKAEowSmBKkEqwSuBLAEsgS1BLcEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLkEoARuBCwE5AOlA3wDbgNhA1MDRgM4AysDHQMQAwID9ALmAtgCyQK6AqsCnQKOAn8CcAJhAlMCRgI4AiwCIwIcAhcCFQIUAhQCFQIWAhgCGQIZAhgCFQIQAgkCAQL5AfAB5wHeAdUBywHCAboBsgGqAaQBngGaAZYBkQGLAYQBfQF2AW4BZQFdAVQBSgFAATYBLAEhARcBDwEIAQIB/AD2APEA6wDkAN0A1ADKAL8AsQChAJAAfQBqAFcAQgAuABoABQDy/97/y/+6/6z/oP+X/5H/jv+N/5D/5v/kAGQCPwRRBnUIhgpiDOQN6w5TD1QPUw9TD1MPUg9SD1IPUg9RD1EPUQ9RD1APUA9QD08PTw9PD08PTg9OD04PTQ8GDysO4gxLC4kJvAcEBn8ETAOJAlACcgKVAroC3wIGAywDUwN6A6IDyQPwAxcEPgRmBI4EuAThBAwFNwVjBZAFvgXsBRsGTAZ9Bq4G3gYOBz0HbAebB8sH+wcrCF0IkAjFCPsIMwluCa0J8Ak4CoQK1AonCwMFAgUBBQEFAAX/BP4E/AT6BPYE8QTrBOUE3gTXBNAEyATBBLkEsgSqBKMEnQSWBJEEiwSIBIcEiASLBI8ElASaBKAEpgSrBLAEswS1BLYEtgS3BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BK4EhgRIBAAEuQODA2wDXgNQA0MDNQMnAxkDCwP9AvAC4gLVAscCuQKsAp4CkAKCAnUCZwJaAkwCPwIzAioCIwIeAhsCGgIaAhoCHAIdAh0CHQIcAhkCFAIOAgYC/wH2Ae4B5QHcAdQBzAHEAbwBtQGvAaoBpgGiAZwBlQGNAYQBegFwAWYBWwFQAUUBOQEuASIBFwEOAQYBAAH8APgA9ADxAO0A6ADjANwA1ADJALwArQCbAIcAcwBeAEkAMwAcAAYA8f/c/8j/tf+m/5n/kP+K/4j/iP+M/+H/3QBaAjMEQwZkCHMKTQzODdUOPw9AD0APPw8/Dz8PPg8+Dz4PPg89Dz0PPQ88DzwPPA88DzsPOw87DzsPOg86DzoP9A4dDtcMRAuFCbsHBQaBBE8DigJOAm4CkAKzAtcC+wIgA0UDawORA7cD3QMEBCwEVAR+BKgE0wT/BCwFWgWIBbYF5gUWBkYGdwaoBtcGBQczB2AHjQe7B+kHGAhICHkIrAjhCBkJUwmRCdUJHQpqCrsKDwv2BPUE9ATzBPIE8QTwBO4E6wTnBOME3QTWBNAEyATBBLkEsQSpBKEEmgSTBIwEhQSABHsEeAR4BHoEfwSFBI0ElQSeBKYErQS0BLgEugS6BLgEuAS4BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BLsEuwS4BJoEYwQcBNEDkANrA10DTgNAAzIDIwMVAwcD+gLtAt8C0wLGArkCrQKgApMChgJ6Am0CYAJTAkYCOgIxAioCJAIhAiACHwIgAiECIQIiAiICIAIdAhkCEgILAgQC/AH0AewB5AHcAdQBzQHGAb8BugG1AbEBrAGmAZ4BlQGKAX8BcwFnAVoBTQFAATMBJgEaAQ8BBgH/APoA9wD0APMA8QDvAO0A6QDkAN0A0wDHALcApQCRAHwAZgBPADcAIAAIAPH/2//F/7L/ov+V/4v/hf+D/4X/if/d/9cAUgIpBDYGVAhhCjkMuQ2/DisPLA8sDysPKw8rDysPKg8qDyoPKg8pDykPKQ8oDygPKA8oDycPGQ8XDxUPEg8QD9AOAQ7FDDwLiAnHBxcGlwRkA5gCTwJrAowCrQLPAvECFQM5A10DggOnA80D8wMbBEQEbwSaBMYE9AQiBVAFgAWwBeAFEAZBBnIGoQbQBv0GKQdVB4AHrAfYBwUINAhkCJUIyQgACTkJdwm7CQQKUgqjCvgK6gTpBOcE5gTlBOQE4wThBN4E2gTWBNAEygTDBLsEtASrBKMEmwSTBIsEhAR9BHcEcQRsBGoEawRvBHUEfQSGBJEEmwSmBK8EtwS9BMAEvwS8BLkEuAS5BLkEugS6BLoEugS6BLoEugS6BLsEuwS7BLsEuwSqBHsEOATrA6IDbwNcA00DPgMwAyEDEwMFA/cC6gLeAtECxgK6Aq4CogKWAooCfgJyAmYCWgJNAkECNwIwAioCJwIlAiUCJQImAiYCJwImAiUCIgIdAhcCEAIJAgIC+gHyAesB4wHcAdUBzwHJAcMBvwG7AbYBrwGnAZwBkAGDAXYBaAFZAUsBPQEuASEBFAEIAf8A+QD1APMA8gDyAPIA8gDxAO8A6wDlAN0A0QDBAK4AmgCEAG0AVQA8ACMACgDy/9r/xP+w/5//kv+I/4L/gf+D/4j/2v/SAEsCHwQqBkYIUQooDKgNsA4fDyEPIQ8hDyEPIQ8hDx8PHQ8bDxkPFw8UDxIPEA8ODwwPCQ8HDwUPAw8BD/4O/A7LDgsO2wxcC64J8QdBBr0EggOrAlMCaQKIAqgCyALpAgsDLgNRA3UDmQO+A+UDDQQ2BGEEjQS7BOkEGAVIBXgFqQXaBQsGOwZsBpsGyAb0Bh8HSgd0B54HyQf0ByEIUAiACLMI6QghCV8JownsCTsKjQrjCuAE3wTdBNwE2wTaBNgE1gTTBNAEywTGBL8EuASxBKkEoQSYBJAEiASABHgEcQRrBGUEYQRfBGAEZQRtBHYEgQSNBJkEpQSwBLoEwQTFBMUEwAS7BLkEuQS6BLoEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEtQSQBFMEBwS5A3oDWwNNAz4DLwMgAxIDBAP2AukC3QLRAsYCuwKwAqUCmgKOAoMCeAJsAl8CUwJHAj0CNgIwAiwCKgIqAioCKgIrAisCKgIpAiYCIQIbAhQCDgIHAv8B+AHxAeoB4wHcAdYB0QHLAccBwwG/AbcBrgGiAZYBhwF5AWkBWgFKATsBKwEdARABBAH7APUA8gDxAPEA8gD0APUA9QD1APIA7QDlANkAygC3AKIAiwBzAFsAQQAnAA0A9P/b/8T/r/+e/5D/h/+B/4D/g/+J/9P/xAA3AgYEDQYnCDEKCgyNDZwOFg8YDxYPFA8SDxAPDQ8LDwkPBw8FDwIPAA/+DvwO+g73DvUO8w7xDu8O7A7qDugOww4TDt8McAvRCR8Idwb0BLQDzgJeAmcChQKkAsMC4wIEAyUDRwNqA44DswPZAwEEKgRWBIMEsQTgBBAFQAVxBaIF1AUFBjUGZQaUBsEG7AYWBz8HaAeRB7oH5AcQCD0IbQifCNQIDAlJCY0J1wklCngKzgrZBNcE1QTUBNME0QTQBM4EywTIBMMEvgS3BLAEqQShBJkEkASIBIAEeARwBGkEYwRdBFkEVwRZBF8EZwRxBH4EiwSYBKUEsQS7BMQEyQTJBMQEvgS6BLkEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLsEogRtBCQE1AOMA14DTQM+Ay8DIQMSAwQD9wLqAt4C0wLIAr0CsgKoAp0CkgKHAnwCcQJkAlgCTAJCAjoCNQIxAi8CLgIuAi4CLwIvAi4CLQIqAiUCHwIYAhICCwIEAv0B9gHvAegB4gHcAdcB0gHOAcoBxQG+AbQBqAGaAYsBfAFsAVsBSwE7ASsBHAEOAQMB+gD0APIA8QDyAPQA9gD4APoA+gD4APMA7ADgANEAvgCpAJIAeQBgAEYAKwARAPf/3v/G/7H/n/+R/4j/gv+B/4T/i//J/6oAEALVA9QF6QfyCcwLVw1yDv0OBA8CDwAP/g77DvkO9w71DvMO8A7uDuwO6g7oDuYO4w7hDt8O0g7ODsoOxw7DDqwOFg4LDasLFgppCMAGOAXsA/UCbgJmAoMCoQK/At4C/gIfA0ADYgOGA6oD0AP3AyEETQR6BKgE2AQIBTkFagWcBc0F/gUvBl4GjAa4BuMGDAc0B1wHhAesB9YHAAgtCFsIjQjBCPkINgl5CcMJEQpkCrsK0wTRBNAEzwTNBMwEywTJBMYEwwS+BLkEswSsBKQEnASUBIwEgwR7BHMEbARlBF4EWQRVBFMEVQRbBGQEbwR8BIkElwSkBLEEvATFBMsEywTHBMAEuwS5BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLwEvAS8BLAEhARABO8DoQNnA1ADQQMyAyMDFAMGA/kC7ALhAtUCygLAArUCqwKhApYCiwKAAnQCaAJcAlACRgI+AjkCNQIzAjICMQIyAjICMgIyAjACLQIoAiICHAIVAg4CCAIBAvoB8wHtAeYB4AHbAdYB0gHOAcoBwgG4AawBngGPAX8BbwFeAU4BPQEtAR4BEAEFAfwA9gD0APQA9QD3APoA/AD+AP4A/AD4APEA5gDWAMMArgCXAH4AZQBKADAAFQD7/+H/yf+0/6P/lf+L/4b/hf+I/4//v/+PAOcBoAOXBagHsAmOCyANRw7iDvAO7g7sDuoO5w7lDuMO4Q7fDtwO2g7YDtQO0Q7NDskOxQ7CDr4Oug62DrMOrw6kDigOMw3kC1kKqggJB4EFLgQpA4oCZgKCAp8CvQLcAvsCGwM8A14DgQOkA8oD8gMbBEcEdASiBNEEAQUyBWMFlAXFBfYFJwZWBoQGrwbZBgIHKQdRB3gHoAfIB/IHHghMCH0IsQjoCCUJaAmxCQAKUgqpCtEEzwTNBMwEygTJBMcExQTDBL8EuwS2BK8EqQShBJoEkgSKBIEEeQRyBGoEZAReBFgEVARTBFUEWwRkBG8EewSJBJYEpASwBLsExATKBMwEyATBBLsEuQS6BLsEuwS7BLsEuwS7BLwEvAS8BLwEvAS8BLwEvAS5BJcEWgQMBLoDdgNTA0QDNQMnAxgDCgP9AvAC5QLZAs8CxAK6Aq8CpQKaAo8ChAJ5AmwCYAJUAkoCQgI8AjkCNgI1AjUCNQI2AjYCNQIzAjACLAImAh8CGQISAgsCBAL9AfYB8AHqAeQB3gHaAdUB0gHNAcYBvAGwAaIBkwGEAXQBYwFTAUMBMwEkARYBCwECAf0A+gD5APoA/AD/AAEBAwEDAQEB/AD1AOoA2gDHALIAmwCCAGkATwA0ABoAAADm/8//uv+o/5v/kf+M/4v/jv+V/7n/dwDAAW0DXAVoB28JTwvoDBoOxA7cDtoO2A7YDtgO2A7XDtMOzw7MDsgOxA7ADr0OuQ61DrEOrg6qDqYOog6fDpsOlg4rDlANGAyiCggJaAfbBX0EZQOsAmkCggKfArwC2wL5AhkDOgNbA34DoQPGA+0DFwRCBG4EnATLBPsELAVcBY0FvgXvBR8GTgZ7BqYG0Ab4Bh8HRgdtB5UHvQfnBxMIQAhxCKQI2wgXCVoJownxCUMKmArRBM8EzQTLBMkExwTFBMIEvwS8BLcEsgSsBKYEnwSYBJAEiASBBHkEcgRrBGUEXwRaBFYEVARXBFwEZQRwBHwEiQSWBKMErwS6BMIEyATLBMgEwQS7BLgEuQS7BLsEuwS8BLwEvAS8BLwEvAS8BLwEvAS9BL0EvQSnBHIEKATWA4sDWgNJAzoDKwMdAw8DAgP2AuoC3wLUAsoCvwK1AqoCoAKVAooCfgJyAmUCWQJPAkgCQgI+AjsCOgI6AjoCOgI6AjkCOAI1AjACKgIkAh0CFgIPAggCAQL6AfQB7QHoAeYB4QHdAdkB1QHOAcUBuQGtAZ8BkAGBAXIBYwFUAUUBNwEqAR8BFgEQAQ0BDAENAQ4BEAERARIBEQEPAQoBAgH3AOAAywC2AJ8AhwBtAFQAOQAfAAUA7P/V/8H/r/+i/5j/k/+T/5b/nf+4/2MAnAE9AyMFKwcxCRULtQz0DbEO2A7WDtIOzg7KDscOww6/DrsOuA60DrAOrA6pDqUOoQ6dDpoOlg6KDoYOgQ58DngOOg58DVsM9AplCcgHOAbMBKkD2wJ5AoQCoAK8AtoC+AIXAzgDWAOQA7ID1QP8AyQETQR5BKUE0wQBBTAFXwWPBb4F7QUbBkkGdQafBscG7gYVBzsHYQeHB64H1wcBCC4IXQiOCMQI/gg+CYQJzwkeCosK1ATRBM4EywTIBMYEwwTABL0EuQS0BK8EqQSjBJ0ElgSPBIgEgQR6BHMEbQRnBGIEXQRZBFcEWgRfBGcEcQR9BIkElgSiBK4EuATABMUEyATGBMAEuQS2BLcEuwS8BLwEvAS8BLwEvAS8BLwEvQS9BL0EvQS9BL0EswSIBEQE8wOjA2YDTgNAAzIDJAMWAwkD/QLxAuYC2wLRAsYCvAKyAqcCnAKRAoUCeQJsAmACVgJOAkgCRAJCAkACQAJAAkACPwI+Aj0COgI1Ai8CKAIiAhsCFAINAgYC/wH4AfIB7QHtAe4B6gHnAeMB3QHVAcsBwAG1AagBmwGOAYEBdAFmAVoBTgFEATwBNgEzATEBMQExATEBMgExATABLAEnAR8BBgHkAM4AuQCjAIsAcgBZAD8AJQAMAPP/3f/J/7j/q/+h/5z/nP+f/6b/uf9QAHgBCgPlBOQG5gjJCm8Mug2KDsUOwg6+DroOtg6zDq8Oqw6nDqQOoA6cDpgOlQ6ODooOhQ6ADnwOdw5yDm0OaQ5kDkIOog2ZDDkLuwkqCJ8GMwX+AxcDlAKGAqECvQLaAvgCFgM1A1YDjQPmAwcEKgRPBHUEnQTGBPEEHAVHBXMFnwXKBfYFIQZKBnMGmga/BuMGBwcqB04HcgeXB7wH5AcNCDgIZgiXCM0ICAlICYwJFAp/CtkE1QTRBM0EyQTFBMIEvgS6BLYEsQSsBKcEoQSbBJUEjwSIBIIEfAR2BHAEawRmBGIEXgRcBF4EYwRqBHMEfgSKBJYEoQSsBLUEvQTCBMQEwgS9BLcEswS1BLkEvAS8BLwEvAS8BL0EvQS9BL0EvQS9BL0EvQS9BLsEmwRdBA8EvAN4A1QDRgM5AysDHgMRAwUD+QLuAuQC2QLPAsQCugKvAqQCmQKNAoECdAJoAl4CVgJQAksCSQJHAkYCRgJGAkUCRAJCAj8COwI1Ai4CJwIgAhkCEgILAgQC/QH2AfEB8gH4AfwB+QH2AfEB6wHjAdoB0QHHAbwBsgGnAZwBkgGHAX0BdAFtAWgBZAFiAWABXwFeAV0BXAFZAVUBUAE1AQkB5wDSAL0ApwCQAHcAXgBFACwAEwD8/+X/0v/B/7X/rP+n/6b/qf+x/73/OABHAcUCjwSEBoEIaAoXDHINWg6xDq4Oqg6mDqIOnw6bDpcOkw6RDo4OiQ6EDoAOew52DnIObQ5oDmMOXw5aDlUOUQ42DrkNzwyVCyUKnAgQB50FWQRbA7sCigKkAr8C2wL3AhUDNANTA4oD4wNSBHEEkQSzBNcE+wQgBUYFbQWTBboF4QUHBiwGUQZ1BpcGuAbYBvgGGAc4B1gHeAeaB70H4gcICDEIXAiKCL4I9giHCQ0KdgrfBNoE1QTQBMsExgTBBLwEuASzBK4EqQSkBJ8EmQSUBI8EiQSEBH8EegR1BHAEbARnBGQEYgRjBGcEbgR2BIAEigSVBKAEqQSyBLkEvQS/BL0EuQSzBLAEsQS3BLwEvAS9BL0EvQS9BL0EvQS9BL0EvQS9BL4EvgS+BKkEdQQqBNgDjQNdA04DQAMzAyYDGgMOAwID9wLtAuMC2ALOAsMCuQKuAqIClwKKAn0CcQJnAl8CWAJUAlECTwJOAk0CTQJMAksCSQJGAkECOwI1Ai4CJwIfAhgCEQIJAgIC/AH2AfcB/QEIAg4CCwIIAgMC/QH3AfAB6QHhAdkB0QHJAcEBuQGxAaoBowGeAZsBmAGWAZQBkgGQAY0BigGGAWkBOAEMAeoA1QDBAKsAlAB9AGUATAA0ABwABADv/9z/zP/A/7f/sv+y/7X/vP/G/yIAFgF/AjkEJAYdCAYKvgsoDSUOmQ6aDpYOkg6RDpEOjQ6JDoQOfw56DnYOcQ5sDmgOYw5eDlkOVQ5QDkQOPg45DjMOLQ7XDQwN6guLCgsJggcIBr0ErwPyApoCpwLBAtwC9wIUAzIDUQOHA+ADTwTJBOUEAQUfBT0FXQV9BZ0FvQXeBf4FHgY+BlwGegaXBrMGzgbpBgQHHwc6B1YHcweQB68HzwfxBxUIPAhnCPQIgwkICm8K5wThBNoE1ATNBMcEwQS7BLYEsASrBKYEogSdBJgElASPBIsEhgSCBH4EegR2BHIEbgRqBGgEaQRsBHIEeQSCBIsElQSeBKcErgS0BLgEuQS4BLMErgSrBK0EswS7BL0EvQS9BL0EvQS9BL0EvQS+BL4EvgS+BL4EvgS1BIkERQT0A6YDbANWA0kDPAMvAyMDFwMMAwID9wLtAuMC2ALOAsMCuAKtAqEClAKHAnsCcQJpAmICXQJaAlgCVgJVAlUCVAJSAlACTQJIAkICPAI1Ai0CJgIfAhcCEAIIAgIC/AH8AQECDAIbAiECHwIcAhgCFAIPAgoCBQIAAvsB9QHvAekB4wHeAdkB1AHRAc4BywHJAcYBwwHAAb0BoQFuATwBEAHuANkAxQCwAJoAgwBrAFQAPAAlAA4A+f/n/9j/zP/D/7//vv/C/8n/0/8TAOsAPgLnA8cFuwekCWQL2wzvDYEOkQ6NDogOgw5+DnoOdQ5wDmwOZw5iDl4OWQ5UDk8ORw5CDjwONg4xDisOJg4gDhsO6Q1ADTgM5wp5CfwHhwYwBQ4ENQO5AqoCxALdAvgCFAMxA08DhQPdA00ExwRCBVgFcAWIBaEFugXTBe0FBwYgBjoGUgZrBoIGmQavBsUG2gbwBgUHGwcyB0gHYAd5B5IHrQfJB+gHZwjzCIEJBAppCvAE6ATgBNgE0ATJBMIEuwS0BK4EqQSkBJ8EmwSXBJMEkASMBIkEhgSDBH8EfAR5BHUEcQRvBG8EcgR3BH0EhASMBJQEnASkBKoErwSyBLMEsgStBKcEpQSnBK4EuAS9BL0EvQS9BL0EvgS+BL4EvgS+BL4EvgS+BL4EvASbBF4EEATAA34DXgNSA0YDOQMtAyIDFwMMAwID+ALuAuQC2QLOAsMCuAKsAp8CkgKGAnwCcwJsAmcCYwJhAl8CXgJdAlwCWgJYAlUCUAJKAkMCPAI1Ai0CJgIeAhcCDwIIAgICAgIHAhECHgIuAjUCMwIxAi4CKwIpAiYCIwIfAhwCGAIUAhACDAIIAgUCAgL/Af0B+gH3AfQB8QHYAaYBcgFAARQB8gDdAMoAtQCfAIkAcwBcAEUALwAZAAUA8//l/9n/0f/M/8z/z//W/+D/CgDHAAICmgNuBVwHRgkLC40Msg1eDn4OeQ50DnAOaw5mDmIOXQ5YDlMOTw5KDkUOPw46DjQOLw4pDiMOHg4YDhMODQ7+DecNZQ1/DFEL8gl8CAYHpwVzBIMD6AKxAscC3wL5AhQDMANOA4MD2wNLBMYEQAWyBcMF1QXnBfkFDAYfBjEGRAZWBmgGegaLBpwGrAa8BswG3AbsBvwGDQceBy8HQQdUB2cHfAfpB2kI9AiBCQEKZAr6BPEE5wTeBNQEywTDBLsEswStBKcEogSeBJoElwSUBJEEjgSMBIoEiASFBIIEfwR8BHgEdgR1BHcEewSABIYEjASTBJoEoASmBKoErAStBKsEpgSgBJ4EoASoBLQEvQS9BL4EvgS+BL4EvgS+BL4EvgS+BL8EvwS/BL8EqQR0BCsE2wOUA2kDXANQA0QDOAMtAyIDGAMOAwQD+gLvAuUC2gLPAsMCtwKrAp4CkgKHAn4CdwJyAm4CawJpAmgCZgJlAmMCYQJdAlgCUgJMAkUCPQI2Ai4CJgIeAhcCDwIJAggCDAIVAiICMQJAAkcCRgJEAkMCQgJAAj8CPQI7AjkCNwI0AjICLwItAisCKQImAiQCIgIgAgoC3QGrAXcBRQEZAfcA4gDPALsApgCQAHoAZABPADkAJAARAAAA8v/n/9//2v/a/93/5P/u/wgApgDHAUgDCgXsBtAImQopDGMNLQ5qDmYOYQ5cDlgOUw5ODkoOSA5DDj0OOA4yDiwOJw4hDhwOFg4RDgsO/g34DfIN6w3kDYsNxwyyC2UK+giDByQG6ATiAyYDxwLKAuIC+wIVAzADTQOBA9oDSQTEBD8FsQUSBh0GKQY1BkEGTgZaBmYGcgZ+BokGlAafBqoGtAa/BskG1AbfBuoG9QYABwwHGAclB34H7AdsCPYIgQkACmEKBAX5BO4E4wTYBM4ExAS7BLMEqwSlBKAEnASZBJYElASSBJEEjwSOBIwEiwSJBIYEgwR/BHwEewR8BH8EgwSHBI0EkgSYBJ0EoQSkBKYEpgSkBJ8EmQSWBJgEoQSvBLsEvgS+BL4EvgS+BL4EvgS/BL8EvwS/BL8EvwS/BLUEiQRGBPgDrgN4A2UDWgNPA0MDOQMuAyQDGgMQAwYD/ALxAuYC2wLQAsQCtwKqAp4CkwKKAoMCfQJ5AnYCcwJyAnACbgJsAmoCZgJhAlsCVQJOAkYCPgI2Ai4CJgIfAhcCEQIPAhMCGwInAjQCQwJQAlYCVQJVAlQCVAJTAlMCUgJRAlACTwJNAkwCSwJJAkgCRgJFAkMCMwIOAuEBsAF8AUoBHgH8AOgA1QDBAK0AmACDAG4AWQBEADAAHgAOAAAA9f/t/+n/6f/s//P//f8MAIUAhgHvAp8EdwZYCCUKwQsPDfQNVQ5SDk4OSg5KDkYOQA47DjUOMA4qDiUOHw4ZDhQODg4JDv8N+Q3yDewN5g3fDdkN0w2jDQINAQzQCncJDwitBmUFSwRyA+0CzgLlAv0CFgMwA00DgQPZA0gEwwQ/BbAFEQZcBmMGaQZwBnYGfQaDBooGkAaWBpwGogaoBq4Gswa5Br8GxQbLBtEG1wbeBuQGJweAB+8Hbwj5CIMJAApeCg4FAgX2BOkE3QTRBMYEvASyBKoEpASfBJsEmASWBJUElASTBJIEkgSRBJAEjwSMBIkEhgSCBIEEgQSDBIUEiQSNBJEElQSZBJwEngSfBJ8EnQSZBJEEjQSPBJkEqAS3BL4EvgS+BL4EvwS/BL8EvwS/BL8EvwS/BL8EvwS8BJsEXwQTBMgDiwNvA2UDWgNPA0QDOgMwAyYDHQMTAwkD/gLzAugC3ALQAsQCtwKqAp8ClgKPAokChAKBAn4CfAJ6AngCdgJ0AnACawJlAl8CVwJQAkgCPwI3Ai8CJwIgAhkCFwIaAiECLAI4AkUCUgJcAmACYAJgAmACYAJgAl8CXwJfAl4CXgJdAl0CXAJcAlsCWwJRAjYCEgLnAbYBggFQASQBAgHuANwAyQC1AKEAjAB4AGQAUAA8ACsAHAAPAAQA/f/4//j/+/8CAAwAGQBrAEwBnAI5BAUG4gexCVcLtwy3DT0OSQ5EDj4OOQ4zDi4OKA4iDh0OFw4SDgwOBw4ADvkN8w3tDeYN4A3aDdMNzQ3HDbcNpA0tDVoMQQv5CZkINwfmBboEzQMoA90C6AL/AhcDMQNNA4AD2ANIBMMEPgWwBREGXAaNBpAGkgaUBpcGmQacBp4GoAaiBqUGpwapBqsGrQavBrEGtAa2BrgGuwblBigHgwfyB3II+wiECQAKXAoYBQsF/QTvBOIE1QTIBL0EswSqBKMEngSbBJgElgSVBJUElQSVBJUElQSVBJQEkgSPBIsEhwSFBIUEhQSHBIkEjASPBJIElQSXBJgEmQSYBJYEkgSKBIUEhgSQBKAEsgS+BL8EvwS/BL8EvwS/BL8EvwS/BL8EwATABMAEwASpBHUELwTjA6IDewNvA2UDWgNQA0YDPQMzAyoDIAMWAwsDAAP1AukC3QLRAsMCtwKsAqMCmwKVApACjAKJAocChQKDAoECfgJ6AnUCcAJpAmICWgJSAkkCQQI5AjECKQIiAiACIgIoAjECPAJJAlQCXQJkAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmECUgI5AhYC7AG8AYkBVwErAQkB9gDjANEAvgCqAJYAgwBvAFwASQA5ACoAHgAUAAwACAAIAAsAEgAcACgAXAAbAU8C2AOXBW4HQAnvCl4Mcw0XDjYOMQ4rDiYOIA4bDhUODw4KDgQOAA76DfQN7Q3nDeEN2g3UDc4Nxw3BDbQNrQ2mDZ4NVQ2lDKgLdAofCb8HbwY8BTcEcgP/AuwCAgMZAzIDTgOBA9gDSATDBD4FsAURBlwGjQakBqQGpAalBqUGpQalBqUGpgamBqYGpgamBqYGpwanBqcGpwanBrsG5gYqB4UH9Qd1CP4IhgkAClsKIgUTBQQF9QTnBNgEywS/BLQEqwSjBJ4EmwSYBJcElgSWBJcEmASYBJkEmQSYBJYElASPBIsEiQSHBIcEiASJBIsEjQSPBJAEkgSSBJIEkQSPBIsEhAR8BHwEhgSXBKsEuwS/BL8EvwS/BL8EvwS/BMAEwATABMAEwATABMAEtQSKBEkE/wO6A4oDegNwA2YDXANSA0kDQAM2Ay0DIwMYAw4DAgP3AuoC3gLQAsQCuQKvAqgCoQKcApgClQKTApACjgKMAokChQKAAnoCdAJsAmUCXAJUAkwCQwI7AjMCLAIpAioCLwI3AkECTAJWAl4CZAJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJiAlQCPAIbAvEBwgGQAV8BMwESAf4A7ADaAMcAtAChAI4AewBpAFcARwA5AC0AIwAcABgAGAAbACIAKwA4AFYA8gAKAnwDKgXzBr4IcArsCxoN4A0jDh4OGA4TDg0OCA4DDgEO+g30De4N5w3hDdsN1A3ODcgNwQ23DbANqQ2iDZsNlA2NDWsN4gz8C+QKpQlSCAEHwgWqBMoDMwP2AgUDHAM0A08DggPZA0kEwwQ/BbEFEgZcBo0GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpwa7BucGLAeHB/gHeAgBCYgJAApZCioFGwULBfsE7ATcBM4EwQS1BKwEpASfBJsEmQSYBJcEmASZBJoEmwSbBJwEmwSZBJcEkgSOBIsEiQSIBIgEiASJBIoEiwSMBIwEjQSMBIsEiQSEBH0EdQRzBHsEjQSjBLcEvwS/BL8EwATABMAEwATABMAEwATABMAEwATABL0EnARiBBsE1AOcA4QDewNxA2cDXgNVA0wDQwM6AzADJgMbAxADBAP3AusC3QLRAsYCvAK0Aq4CqQKkAqECnwKcApoClwKUApACjAKGAn8CeAJwAmgCXwJXAk4CRgI+AjcCMwIzAjcCPQJGAk8CWAJgAmQCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYgJVAj8CHwL3AckBmAFoATwBGwEIAfcA5ADSAMAArQCbAIgAdgBlAFUASAA8ADMALAAoACcAKwAyADsASABYAM0AwgEXA68EbQY2COwJdgu7DJ8NCg4LDgUOAw4BDvsN9Q3uDegN4g3bDdUNzw3IDcINug2zDawNpQ2eDZcNkA2JDYINew1nDQsNUwxXCyoK4giSB0wGJQUyBHwDFQMJAx8DNwNSA4QD2wNKBMUEQAWxBRIGXQaNBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAboBi0HiQf6B3oIAwmJCQAKVwoxBSEFEQUABfAE4ATRBMQEuAStBKYEoAScBJoEmQSYBJkEmgSbBJwEnQSdBJwEmwSYBJMEjgSLBIgEhwSGBIYEhgSGBIcEhwSHBIcEhgSFBIMEfgR3BG4EagRxBIIEmgSyBL8EwATABMAEwATABMAEwATABMAEwQTBBMEEwQTBBKoEeAQ1BO4DsgOPA4UDfANzA2oDYQNZA1ADRgM9AzMDKAMdAxEDBAP4AuoC3gLTAskCwQK6ArUCsQKtAqsCqAKmAqMCoAKcApgCkgKLAoQCfAJ0AmsCYwJaAlICSgJDAj8CPQI/AkQCSwJTAlsCYQJkAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmICVgJBAiMC/QHRAaEBcQFHAScBEwECAfAA3gDMALoAqACWAIQAcwBkAFcATABCADsANwA3ADsAQQBLAFgAZgCwAH8BuAI7BOwFrgdoCf0KVAxUDeoNAg78DfUN7w3pDeIN3A3WDc8NyQ3DDbwNtg2vDagNoQ2aDZMNjA2FDX4NcQ1pDWINWg0rDZsMvQumCmsJIAjeBrAFqATWA0kDEgMjAzsDVQOHA94DTATHBEEFsgUTBl0GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6AYuB4oH+wd8CAQJiQn/CVUKNwUnBRYFBQX0BOQE1QTHBLoEsASoBKIEngSbBJoEmQSaBJoEmwScBJ0EnQScBJoElwSSBI0EiQSGBIQEgwSCBIIEggSCBIIEggSCBIEEgAR9BHkEcgRpBGIEZwR4BJAEqwS9BMAEwATABMAEwATABMEEwQTBBMEEwQTBBMEEwQS2BIwETgQJBMkDnQOPA4YDfQN1A20DZANcA1MDSQM/AzUDKQMeAxEDBAP3AuoC3wLWAs0CxwLBAr0CugK3ArUCsgKwAq0CqQKkAp8CmAKRAokCgQJ4Am8CZwJfAlcCUAJLAkgCSQJMAlECVwJdAmICZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlgCRAInAgMC2AGqAXwBUwEzASABDwH9AOwA2gDIALYApACSAIIAcwBmAFsAUgBLAEcARwBKAFEAWwBnAHUAnwBIAWECzQNvBSoH5AiECu4LBQ25DfAN6Q3jDd0N1g3QDcoNww29DbkNsg2rDaQNnQ2WDY8NiA2BDXoNbg1nDV8NWA1QDUkNOA3SDA0MFQvyCbYIdQdABicFPASQAzEDKAM/A1kDiwPhA08EyQRDBbQFFAZdBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BukGLgeLB/wHfAgDCYgJ/QlSCjwFLAUbBQoF+QToBNkEygS9BLMEqgSkBKAEnQSbBJoEmgSbBJsEnAScBJwEmwSYBJUEkASKBIYEgwSABH8EfgR9BH0EfAR8BHwEewR6BHkEdgRyBGsEYwRaBF0EbQSGBKMEugTABMAEwQTBBMEEwQTBBMEEwQTBBMEEwQTBBMEEvQSdBGYEIwThA64DmAOQA4gDgAN4A3ADaANfA1YDTANBAzYDKgMeAxEDBAP3AuwC4gLaAtMCzgLJAsYCwwLBAr4CvAK5ArUCsAKrAqQCnQKVAo0ChQJ8AnQCbAJkAl0CVwJUAlMCVAJXAlwCYAJjAmUCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJZAkYCLAIJAuABtAGIAWABQQEuAR0BDAH6AOgA1gDEALMAoQCRAIIAdQBqAGIAWwBXAFcAWgBhAGoAdgCEAJkAGgETAmYD9QSlBlgI+QltC54MdA3XDdcN0A3KDcQNvQ28DbUNrg2nDaANmQ2SDYsNhA19DXQNbA1lDV0NVg1ODUYNPw03DSgN8AxdDIMLdgpICQsI0gatBbME7ANnAzIDRANdA48D5QNTBMwERQW1BRUGXgaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAbpBi8HjAf8B3wIAwmHCfsJTwpDBTIFIQUPBf4E7QTdBM4EwAS1BKwEpgShBJ4EnASbBJsEmwSbBJsEmwSbBJkElwSTBI0EhwSDBH8EfAR5BHcEdgR1BHQEcwRyBHEEcARuBGwEaARhBFkEUARSBGEEfASbBLYEwQTBBMEEwQTBBMEEwQTBBMEEwQTCBMIEwgTCBMEEqwR7BDwE+gPCA6IDmgOTA4sDhAN8A3QDbANjA1kDTwNDAzgDKwMeAxEDBAP5Au8C5gLfAtoC1QLSAs4CzALJAsYCwwK/ArsCtQKvAqgCoAKYApACiAKAAngCcAJpAmMCXwJcAlwCXQJgAmICZAJlAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmMCWgJJAi8CDwLoAb4BlAFtAU8BPQEsARoBCQH3AOYA1ADCALEAoQCTAIYAfABzAGwAaABoAGsAcQB6AIUAkgCfAPUAyAH6AnAEEAa/B2QJ5gouDCQNrw3EDb4NvA24DbENqg2jDZwNlQ2ODYcNgA15DXINag1jDVsNUw1MDUQNPQ01DScNHw0XDQMNmwzjC+8K0gmcCGkHQgY3BVYEsANSA0gDYQOTA+gDVQTOBEcFtwUWBl4GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6QYwB40H/gd+CAUJiAn7CU8KSwU5BScFFQUDBfEE4QTRBMMEuASvBKgEowSfBJ0EnASbBJsEmwSbBJsEmgSYBJUEkQSLBIUEfwR7BHcEcwRwBG4EbARqBGgEZgRlBGMEYQReBFoEVQROBEYERQRVBHAEkgSwBMAEwQTBBMEEwQTBBMIEwgTCBMIEwgTCBMIEwgTCBLcEjwRVBBQE2QOwA6QDnQOWA48DiAOBA3gDcANmA1wDUQNFAzkDLAMeAxEDBgP8AvMC7ALmAuEC3QLZAtYC0wLQAs0CyQLEAr8CuAKyAqoCowKbApMCiwKEAn0CdgJvAmoCZgJkAmMCZAJlAmUCZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlsCSwIzAhUC8AHIAaABewFeAUwBOwEqARgBBwH2AOQA0wDCALIApACYAI4AhQB/AHsAegB8AIEAiQCSAJ4AqgDWAH4BjwLsA3wFJQfMCFkKtQvHDHwNuw20Da0Npg2fDZgNkQ2KDYMNfA11DW8NaA1gDVkNUQ1KDUINOw0zDScNHw0XDQ8NBw3+DMQMMgxXC1QKMwkFCNoGwgXNBAoEiQNTA2UDlgPrA1gE0ARJBbgFFwZfBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BuoGMQePBwEIgQgICYsJ/QlPClQFQgUvBRwFCQX3BOUE1QTHBLoEsQSqBKQEoQSeBJ0EnASbBJsEmwSaBJkElwSUBI8EiQSCBHwEdgRxBG0EaQRlBGIEXgRcBFkEVgRTBFEETgRLBEYEQAQ6BDgESARlBIgEqgS/BMEEwQTCBMIEwgTCBMIEwgTCBMIEwgTCBMIEwwS+BKAEbAQuBPEDwgOvA6gDogObA5UDjQOGA30DdANqA18DUwNGAzoDLAMfAxQDCQMAA/gC8QLsAucC4wLgAtwC2QLVAtECzALHAsECugK0AqwCpQKeApYCjwKJAoICewJ1AnACbAJpAmgCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJcAk0CNwIaAvgB0wGsAYkBbQFbAUoBOQEoARcBBgH1AOQA0wDEALYAqwChAJgAkgCOAIwAjgCRAJcAoACpALMAxQBAAS0CbwPsBIsGMgjKCTkLZAw4DaANog2bDZQNjg2HDYANeQ11DW0NZg1eDVcNTw1HDUANOA0xDSYNHg0WDQ4NBg3+DPYM7gzRDGsMuwvSCsMJnQhzB1EGUAV4BNYDdwNoA5gD7QNaBNIESgW5BRcGXwaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvQbrBjMHkgcFCIYIDAmPCQAKUQpeBUwFOAUkBRAF/QTqBNkEygS9BLMErASmBKIEnwSeBJ0EnASbBJsEmgSYBJYEkwSOBIcEgAR5BHIEbARmBGEEWwRXBFIETgRKBEYEQwRABD0EOgQ2BDIELQQrBDsEWgR/BKMEvATCBMIEwgTCBMIEwgTCBMIEwgTDBMMEwwTDBMMEwgStBIEERgQJBNYDugO0A64DqAOhA5oDkwOLA4IDeANtA2EDVQNIAzoDLQMhAxYDDQMEA/0C9wLyAu0C6QLlAuEC3QLZAtQCzwLJAsMCvAK2Aq8CqAKhApsClAKOAocCgAJ5AnQCbwJsAmkCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXAJPAjoCIAIAAt0BuQGXAXwBagFZAUkBOAEnARYBBgH1AOUA1gDJAL4AtACsAKYAoQCfAJ8AogCmAKwAtAC8AMQADwHUAfgCYQT0BZYHLgmlCugL3gxxDZENig2DDXwNdQ1zDWsNZA1cDVQNTQ1FDT4NNg0tDSUNHQ0VDQ0NBQ39DPUM7QzfDNcMzgyXDA0MQgtICisJCwjtBuAF8wQ1BLIDdwOaA+8DWwTTBEsFugUYBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr0G7QY1B5YHCQiKCBEJkwkEClMKagVWBUIFLQUYBQMF8ATeBM4EwQS3BK8EqQSkBKEEnwSeBJ0EnAScBJoEmQSWBJIEjQSGBH4EdgRuBGcEYARZBFIESwRFBEAEOgQ1BDEELQQqBCgEJQQjBCAEHwQuBE4EdgScBLkEwgTCBMIEwgTCBMIEwwTDBMMEwwTDBMMEwwTDBMMEuASTBF4EIgTsA8kDwAO6A7QDrgOoA6EDmQOQA4cDfANwA2MDVgNJAzwDMAMkAxoDEQMJAwID/AL3AvIC7QLpAuUC4ALbAtYC0QLLAsUCvgK4ArICrAKmAqACmgKTAosCgwJ8AnUCcAJsAmgCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl0CUQI+AiUCCALnAcUBpQGLAXkBaQFYAUgBNwEnARcBBwH3AOkA3ADRAMgAwAC6ALUAsgCxALIAtAC4AL0AwwDJAOwAhgGHAtMDUQXqBoQICQphC3UMMQ19DXgNdQ1wDWkNYQ1aDVINSw1DDTwNNA0tDSUNHQ0VDQ0NBQ38DPQM7AzgDNcMzwzGDL4MqwxLDKILvwq+CaYIiQd1BngFogQBBKADnQPwA1wE1ARMBbsFGAZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa+Bu4GOAeZBw4IkAgXCZkJCApWCnYFYgVMBTYFIAULBfcE5ATTBMUEugSyBKwEpwSkBKIEoASfBJ4EnQSbBJkElgSSBI0EhQR9BHQEawRiBFoEUQRIBEAEOAQxBCsEJQQfBBsEGAQVBBQEEwQTBBMEIgRDBG0ElgS1BMIEwgTDBMMEwwTDBMMEwwTDBMMEwwTDBMMEwwTEBL8EowRzBDoEAwTaA8sDxgPBA7wDtgOvA6cDnwOVA4sDfwNyA2UDWANKAz4DMgMnAx4DFQMNAwcDAAP7AvYC8QLsAucC4gLdAtgC0gLNAscCwQK8ArYCsQKsAqcCnwKWAo0CgwJ7AnQCbgJpAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJeAlICQQIrAg8C8QHRAbMBmQGIAXgBaAFYAUgBOAEoARgBCQH7AO8A5QDcANQAzgDJAMUAwwDCAMIAxADGAMoAzQDWAEABGAJGA7AEPwbZB2cJ0QoADOEMYQ1uDWcNXw1YDVANSA1BDTkNMg0sDSQNHA0UDQwNBA38DPQM7AzgDNgM0AzHDL8MtgyuDKUMbgzuCzALRQo8CSQIDAcFBh8FZATgA7MD8QNdBNUETQW7BRkGYAaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvgbvBjoHnQcTCJUIHQmeCQwKWAqEBW8FWAVBBSoFFAX+BOoE2QTKBL8EtgSwBKsEpwSlBKMEoQSgBJ8EnQSbBJgEkwSNBIUEfARzBGkEXgRUBEoEPwQ1BCwEIwQbBBQEDgQJBAUEAwQDBAQEBgQJBBcEOQRkBI8EsQTCBMMEwwTDBMMEwwTDBMMEwwTDBMQExATEBMQExATDBLAEhwRRBBsE7gPXA9MDzgPJA8MDvQO2A60DpAOZA44DgQN0A2cDWQNMA0ADNQMqAyEDGAMRAwoDBAP+AvgC8wLuAukC5ALfAtoC1QLQAssCxgLBArwCtwKzAqsCoQKWAosCgQJ4AnACagJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXwJUAkUCMAIXAvsB3QHBAagBlwGHAXcBZwFYAUgBOQEqARsBDgECAfgA7wDoAOIA3QDYANQA0QDPAM8AzwDQANEA0wAJAbYBwgIWBJcFLQfBCDwKhQuDDCcNXQ1VDU4NRg0/DTcNMA0rDSMNGw0TDQsNAw37DPMM6wzhDNkM0AzIDL8MtwyuDKYMmAyPDH8MKwyQC78KyAm3CKYHnQaoBdcENAThA/YDXgTVBE0FuwUZBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr8G8AY9B6AHFwibCCIJowkQClsKkwV8BWUFTQU1BR0FBwXyBOAE0ATFBLwEtQSwBKwEqQSnBKUEowSiBKAEnQSaBJUEjgSGBH0EcgRnBFsETwRDBDcELAQhBBYEDQQEBP0D+AP0A/ID8wP1A/oDAAQNBC8EXASJBK0EwQTDBMMEwwTDBMMExATEBMQExATEBMQExATEBMQExAS5BJgEZwQyBAME5gPfA9sD1gPRA8sDxAO8A7MDqAOdA5ADgwN1A2gDWwNOA0IDNwMtAyQDGwMTAwwDBgMAA/oC9QLwAusC5gLiAt0C2ALUAs8CywLHAsMCvwK3AqwCoAKTAocCfAJyAmsCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl8CVgJIAjUCHgIFAukBzgG3AaUBlgGGAXcBaAFYAUoBOwEtASABFQELAQIB+wD1APAA6wDlAOEA3QDaANgA1gDUANQA5ABjAUsCgwP0BIQGFwiWCe8KDAzYDEANRA09DTUNLg0rDSMNGw0TDQsNAw36DPIM6gziDNkM0QzIDMAMtwyvDKYMmgyRDIgMfwx2DE8M3AskC0cKTQlDCDcHOQZVBZkEJwQVBF4E1QRNBbwFGQZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa/BvIGPwekBxsInwgnCacJFApdCqIFiwVzBVkFQAUoBRAF+wToBNgEywTCBLsEtQSxBK4EqwSpBKgEpgSkBKEEnQSXBJEEiAR+BHIEZgRZBEsEPgQwBCMEFgQKBP8D9gPuA+gD4wPiA+QD6APvA/cDBAQmBFQEgwSpBL8EwwTEBMQExATEBMQExATEBMQExATEBMQExATFBMUEwASmBHsESQQZBPcD7APoA+MD3gPZA9IDygPBA7cDqwOeA5EDhAN2A2kDWwNPA0MDOQMvAyYDHQMVAw4DCAMCA/wC9wLyAu4C6QLlAuEC3QLZAtUC0gLOAsoCwgK3AqkCmwKNAoACdQJsAmcCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJgAlgCSwI6AiYCDgL0AdsBxAGzAaQBlQGGAXcBaAFZAUsBPQExAScBHQEVAQ4BCAEDAfwA9gDvAOkA5ADgANsA2ADVANQAIQHhAfoCUATPBV4H5ghQCogLeAwMDTMNLg0qDSINGg0SDQoNAg36DPIM6gzjDNoM0gzJDMEMuAywDKcMnAyTDIoMgQx4DG8MZgxaDA0MgQvACtkJ2gjRB80G3QUQBYEESgRrBNUETQW8BRkGYQaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvwbzBkEHpwcfCKQIKwmrCRYKXgqyBZoFgQVnBU0FMwUbBQQF8ATgBNMEyQTCBLwEtwS0BLEErwStBKsEqASlBKAEmwSUBIsEgARzBGYEWARJBDoEKgQcBA0EAAT0A+kD4APaA9UD1APXA9wD5QPvA/0DHgRNBH0EpQS9BMQExATEBMQExATEBMQExATEBMUExQTFBMUExQTFBMQEsgSNBF4ELwQJBPgD9APwA+wD5gPgA9gDzwPFA7kDrQOgA5IDhAN2A2kDXANQA0QDOgMwAycDHgMXAxADCQMDA/4C+gL1AvEC7QLqAuYC4wLgAt0C2gLWAs0CwQKyAqICkgKDAncCbQJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmUCYQJZAk4CPwIsAhcC/wHnAdIBwQGxAaIBkwGFAXYBaAFaAU0BQgE3AS4BJgEfARoBFAENAQUB/QD1AO4A6ADhANsA1gDTAPAAgAFyAq8DHQWmBjIIqgn4CgcMyQwjDSENGQ0RDQkNAQ35DPEM6QzjDNsM0gzKDMEMuQywDKgMngyVDIwMgwx6DHEMaAxfDFEMSAwsDMkLKAtYCmkJZghmB3EGlAXsBJUEkATYBE0FvAUZBmEGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBsAG9AZCB6kHIginCC8JrgkYCl4KwwWqBZAFdQVaBUAFJgUPBfsE6QTcBNIEygTEBL8EuwS4BLUEswSwBK4EqgSlBJ8EmASOBIMEdgRnBFgERwQ3BCYEFgQHBPgD6wPfA9YDzgPJA8gDzAPTA90D6QP4AxcERwR4BKEEuwTEBMQExATEBMQExQTFBMUExQTFBMUExQTFBMUExQTFBLsEnARyBEQEHQQFBAAE/QP5A/MD7QPmA90D0wPHA7oDrQOgA5IDhAN2A2gDXANQA0QDOgMwAygDHwMYAxEDCwMGAwED/QL5AvYC8gLvAu0C6gLnAuUC4QLYAssCuwKpApgChwJ5Am4CZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJlAmUCZQJlAmECWwJRAkQCMwIfAgkC8wHeAc0BvgGvAaABkgGEAXYBaAFcAVABRgE+ATYBLwEqASQBHAETAQoBAQH4AO8A5wDfANgA0wDVADIB+wEZA3QE8gV+B/4IYgqMC2wM8gwRDQkNAQ34DPAM6AzkDNwM0wzLDMIMugyxDKkMnwyXDI4MhQx8DHMMagxhDFQMSwxCDDkMLwz4C3wLxArsCfwIAQgIBx8GYwXwBM0E7wRMBbsFGQZhBo8GpAakBqQGpQalBqUGpQamBqYGpgamBqYGpwanBqcGpwanBqgGqAbABvQGRAerByQIqQgwCa8JGApcCtQFuwWgBYQFaAVNBTMFGwUGBfQE5wTcBNQEzQTIBMQEwAS9BLoEuAS0BLAEqwSlBJ0EkwSHBHkEaQRZBEgENgQkBBMEAgTzA+QD2APOA8YDwQPAA8QDzAPXA+UD9QMSBEEEcwSdBLkExATFBMUExQTFBMUExQTFBMUExQTFBMUExQTFBMYExgTBBKkEhARYBDAEFQQMBAkEBQQABPoD8wPqA+AD1APIA7oDrQOfA5ADggN0A2cDWwNPA0UDOwMxAykDIQMaAxQDDwMKAwYDAgP/AvwC+QL3AvQC8gLwAuwC4wLVAsQCsAKdAosCewJvAmsCagJqAmoCaQJpAmgCaAJnAmcCZgJmAmUCZQJlAmQCZAJiAlwCVAJIAjkCJwITAv0B6QHYAckBugGsAZ4BkAGCAXUBaQFeAVQBSwFEAT0BOAEyASkBIAEWAQsBAQH3AO0A5ADcANUA0QD6AJcBkgLUA0UFzAZNCLgJ9wr5C6sM+wz4DPAM6AzlDNwM1AzLDMMMugyyDKkMoQyZDJAMhwx+DHUMbAxjDFcMTgxFDDwMMwwqDCAMDgy2CycLaQqKCZgIoAewBuYFXgUcBRwFVgW7BRkGYAaPBpEGlAaXBpkGnAaeBqAGogalBqcGqQasBq4GsQazBrYGuAa7Br4GwAb1BkQHrAclCKoIMQmuCRYKWQrmBcwFsAWUBXgFXAVBBSkFEwUBBfME6ATfBNgE0gTOBMoExwTDBMAEvAS4BLIEqwSjBJgEjAR9BG0EXARKBDcEJQQSBAEE8QPiA9QDygPBA7wDuwO/A8gD1APjA/QDDwQ9BG8EmgS3BMQExQTFBMUExQTFBMUExQTFBMYExgTGBMYExgTGBMYExQS0BJMEbAREBCUEGAQVBBEEDQQHBAAE9wPtA+ED1APHA7kDqwOdA44DgANzA2YDWwNPA0UDPAMzAysDJAMdAxgDFAMQAwwDCQMGAwMDAQP/Av0C+wL3Au4C3wLMArcCogKOAn0CdQJ1AnQCcwJyAnECcAJuAm0CbAJqAmkCZwJmAmUCZAJjAmICYQJeAlcCTAI/Ai4CGwIHAvMB4wHTAcUBtgGpAZsBjQGAAXQBaQFgAVcBUAFKAUQBPgE1ASsBIAEVAQoB/wD0AOoA4ADZANQA3ABIARwCQAOYBBAGkAcFCVgKdgtODM0M5wzlDN0M1AzMDMMMuwyyDKoMoQyaDJIMiQyADHcMbgxlDFwMUQxIDD8MNgwtDCMMGgwMDAMM3Qt0C9QKCwonCTMIRgd0BtgFewVdBXYFvQUYBmAGZwZuBnUGfAaDBooGkAaWBpwGogapBq8Gtga8BsMGygbSBtkG4AbnBu4G9QZEB6sHJQipCC8JqwkSClQK9wXdBcEFpQWIBWwFUQU4BSIFDwUBBfUE7ATlBN8E2QTVBNEEzgTKBMYEwQS7BLMEqgSfBJIEgwRzBGEETgQ7BCgEFQQDBPID4wPVA8oDwQO8A7sDvwPIA9QD4wP1Aw0EOQRqBJYEtATDBMUExQTFBMUExgTGBMYExgTGBMYExgTGBMYExgTGBMYEvAShBH0EVwQ3BCQEIQQdBBkEEwQMBAQE+QPuA+ED0wPGA7cDqQOaA4wDfwNyA2YDWwNQA0cDPgM2Ay8DKAMjAx4DGgMXAxQDEQMOAwwDCgMIAwYDAgP4AugC1AK+AqcCkgKHAoYChAKDAoECfwJ9AnoCeAJ2AnMCcAJuAmsCaQJnAmUCYwJhAmACXgJZAlACRAI1AiMCEAL8AewB3QHOAcABsgGkAZcBiQF+AXMBaQFhAVoBUwFOAUgBPwE1ASkBHgESAQcB+wDxAOcA3wDaANgADwG1AbMC8QNaBdUGTgiwCeYK4AuPDNkM1QzNDMQMvAyzDKsMogycDJQMiwyCDHkMcAxnDF4MVAxLDEIMOQwwDCYMHQwQDAcM/Qv0C+gLqgstC3kKqwnJCN8HBgdaBucFrQWqBdEFGAYkBjEGPgZLBlgGZAZxBn0GiQaUBp8Gqga2BsMGzwbcBukG9gYEBxEHHgcrBzcHQweqByMIpggrCaYJDApNCggG7gXSBbUFmAV8BWEFSAUyBR8FEAUEBfoE8wTsBOcE4gTeBNoE1QTRBMsExQS9BLQEqASbBIsEegRoBFUEQQQuBBsECAT3A+cD2QPOA8UDwAO+A8IDywPXA+YD+AMOBDYEZgSSBLIEwwTGBMYExgTGBMYExgTGBMYExgTGBMYExgTGBMcExwTHBMIErQSNBGkESQQyBCwEKQQlBB8EGAQPBAUE+QPsA98D0QPDA7QDpgOYA4oDfQNxA2YDXANSA0kDQQM6AzQDLgMqAyYDIgMfAx0DGgMYAxYDFAMSAw8DBAPzAt0CxQKsAqACngKcApkClwKUApECjQKKAoYCggJ+AnoCdgJyAm4CawJoAmUCYgJgAl0CWgJUAkgCOgIpAhYCAwLyAeMB1AHGAbgBqgGdAY8BhAF5AW8BZwFgAVkBVAFOAUUBOwEwASUBGQEOAQMB+QDvAOgA4wDgAO8AYwE5AlkDrgQfBpcHAwlQCmELMAyrDMUMvAy0DKsMowyeDJUMjQyEDHsMcgxpDGAMVwxODEUMPAwzDCkMIAwXDAsMAQz4C+4L5QvbC8ULawvfCikKVgl0CJoH4wZeBg8G8AX6BdcF3gXxBQUGGAYsBkAGUwZmBngGiAaZBqsGvQbQBuQG+AYMByAHNAdIB1wHcAeDB5YHqAcfCKEIJAmeCQMKQwoXBv0F4gXFBakFjAVxBVgFQgUvBR8FEwUJBQEF+wT1BPAE7ATnBOME3gTZBNIEygTABLQEpgSWBIUEcgReBEsENwQjBBAE/wPvA+ED1QPMA8YDxQPIA9AD3APrA/wDEAQ1BGMEjgSvBMEExgTGBMYExgTGBMYExgTGBMYExwTHBMcExwTHBMcExwTGBLYEmwR6BFoEQQQ3BDQELwQqBCMEGgQQBAQE9wPpA9sDzQO+A7ADogOVA4gDfANxA2cDXQNUA0wDRQM/AzoDNQMxAy4DKwMpAyYDJQMjAyEDHwMcAxED/wLnAs0CvwK9AroCtwKzArACrAKoAqMCngKZApQCjgKIAoMCfQJ4AnMCbwJqAmYCYgJdAlgCUwJLAjwCKwIYAgUC9QHlAdYByAG6AawBngGRAYUBegFxAWgBYQFaAVUBTgFGAT0BMwEoAR4BFAEKAQEB+ADyAO0A6wDtACsB1QHSAg0EcAXjBk4IoQnMCrwLYgyvDKwMpAygDJcMjwyGDH0MdAxrDGIMWQxRDEgMPww2DCwMIwwaDA8MBQz8C/IL6QvfC9YLyAu+C5YLLguVCtgJAwkrCHIH4AZ8BkUG5AWoBZcFrQXHBeIF/QUXBjEGSgZjBnoGkQapBsIG3Ab3BhIHLgdJB2UHgAecB7cH0QfqBwMIGgiaCBwJlAn3CTYKJQYLBvAF1AW4BZ0FggVpBVMFPwUwBSMFGQURBQoFBAX/BPsE9wTyBO4E6AThBNkEzwTCBLQEpASSBH4EagRWBEIELgQbBAkE+QPqA94D1QPPA80D0QPYA+MD8gMCBBQENARgBIsErATABMYExgTGBMYExgTHBMcExwTHBMcExwTHBMcExwTHBMcExwS+BKcEiQRqBFAEQgQ+BDoENAQtBCQEGgQOBAAE8wPlA9YDyAO5A6sDngOSA4YDewNxA2gDXwNXA1ADSgNFA0ADPAM5AzcDNQMzAzIDMAMvAy4DKwMfAwwD8wLkAuEC3gLaAtcC0gLOAskCwwK9ArcCsQKqAqMCmwKUAo0ChgJ/AnkCcgJsAmUCXwJYAlECSQI9AisCGAIEAvQB5AHVAcYBuAGqAZsBjgGCAXcBbQFlAV0BVgFRAUsBQwE7ATIBKQEgARgBEAEIAQIB/AD5APgA+gAOAYcBXgJ6A8MEJgaQB+0IKgo3CwMMfwygDJkMkAyIDH8MdgxtDGQMWwxUDEsMQgw5DDAMJgwdDBQMCQwADPYL7QvjC9oL0AvDC7kLsAukC2YL7gpLCoYJvQgDCGcH8gZdBuYFlAVpBWoFigWrBcwF7AUMBiwGSgZnBoUGowbDBuQGBgcoB0sHbgeRB7QH1gf4BxkIOQhYCHYIkggSCYgJ6AkmCjIGGQb/BeMFyAWtBZMFegVkBVAFQQU0BSoFIQUaBRUFEAUMBQgFBAX/BPkE8gTqBOAE0wTEBLMEoQSNBHkEZARPBDsEKAQWBAUE9gPqA+ED2gPYA9sD4gPsA/oDCQQaBDYEXwSIBKoEvgTGBMcExwTHBMcExwTHBMcExwTHBMcExwTHBMgEyATIBMgEwwSxBJcEegRfBE4ESAREBD4ENgQuBCMEFgQJBPsD7QPeA9ADwgO0A6cDmwOPA4UDewNyA2kDYgNbA1UDTwNLA0cDRANCA0EDQAM/Az4DPQM8AzoDLgMZAwwDCQMGAwID/gL5AvQC7gLoAuIC2wLTAssCwwK7ArICqQKgApcCjgKGAn0CdAJqAmECVwJNAkMCOAIoAhQCAALvAeAB0AHBAbMBpAGVAYcBewFwAWYBXQFVAU8BSQFDATwBNQEuAScBIQEbARUBEAELAQgBBgEGAQkBDgFRAfkB7gIdBHAF0wY0CH8JowqTCzoMigyKDIEMeAxvDGYMXQxXDE4MRQw8DDMMKQwgDBcMDQwEDPoL8QvnC94L1QvIC74LtQurC6ELlwuBCywLqQoBCkYJkAjuBzcHkgYIBp4FWgU/BVEFdgWcBcIF5wUMBi8GUgZ0BpkGvwbmBg4HNwdhB4oHtAfeBwcILwhWCHwIoQjDCOUIBQl5CdcJEwo+BiYGDQbyBdgFvQWkBYwFdgViBVIFRQU7BTIFLAUmBSIFHgUaBRYFEgUMBQUF/QTyBOUE1gTFBLIEngSJBHQEXwRKBDcEJAQTBAQE+APuA+cD5QPnA+0D9wMDBBEEIQQ5BF4EhgSnBL0ExgTHBMcExwTHBMcExwTHBMcEyATIBMgEyATIBMgEyATIBMYEuASiBIcEbQRaBFEETQRHBD8ENgQrBB4EEQQDBPQD5gPYA8oDvAOvA6MDmAOOA4QDewNzA2sDZQNfA1kDVQNSA08DTgNNA0wDTANMA0wDTANKAz0DMwMxAy0DKgMlAyEDGwMWAw8DCAMBA/kC8QLoAt4C1QLLAsACtgKrAqAClAKJAn0CcAJjAlcCSQI8Ai4CIAIOAvkB6AHZAckBugGqAZsBjAF+AXEBZgFbAVIBSgFDAT0BOAEyAS0BJwEjAR8BHAEZARYBFAETARMBFQEYAR0BNAGpAXUChQPCBBoGeQfPCAYKDAvVC1QMegxxDGgMXwxZDFEMSAw/DDYMLAwjDBoMEQwIDP4L9QvrC+IL2QvPC8MLuguwC6YLnAuTC4kLewtWC/cKawrDCRUJUAiVB+YGSgbLBW0FNgUqBUkFcgWaBcMF6wUTBjkGYQaKBrUG4QYPBz0HbAebB8oH+QcoCFUIgQisCNUI/AgiCUUJaAnECf4JSgYzBhsGAgboBc4FtQWeBYgFdQVlBVgFTQVFBT4FOQU1BTEFLgUqBSYFIQUaBREFBwX5BOoE2ATFBLAEmwSGBHAEWwRHBDUEIwQUBAcE/QP2A/MD9QP6AwMEDgQbBCoEPQRfBIQEpQS7BMYExwTHBMcExwTIBMgEyATIBMgEyATIBMgEyATHBMcExgTFBLsEqASRBHkEZQRaBFUETwRHBD4EMwQmBBgECgT7A+0D3gPQA8MDtwOrA6ADlgONA4QDfAN1A24DaANjA14DWwNZA1gDWANYA1kDWgNaA1sDWQNUA1MDUQNOA0kDRQNAAzoDNAMtAyUDHQMVAwwDAgP4Au0C4gLXAswCvwKyAqMClQKFAnYCZgJVAkUCNAIjAhMCAwLwAd8BzwG/Aa8BoAGQAYABcgFkAVgBTgFEATwBNQEvASoBJQEhAR4BHAEbARsBGwEbARwBHgEgASMBJwEtATQBcgERAv0CIARoBcAGEwhTCXAKWgsDDFwMYQxZDFQMSwxCDDkMLwwmDB0MFAwMDAIM+QvwC+YL3QvTC8gLvgu1C6sLoQuYC44LgQt3C20LYQsrC78KLwqACccICghTB6oGGAajBVMFKQUqBVAFegWkBc4F9wUhBksGdwamBtUGBwc5B2sHngfRBwQINghmCJYIxAjwCBoJQQlnCYwJrwnoCVcGQQYpBhEG+AXgBcgFsQWcBYgFeAVrBWAFWAVRBUwFSQVFBUIFPwU7BTYFMAUnBR0FDwX/BO0E2QTEBK8EmQSDBG4EWgRGBDUEJQQYBA4EBwQEBAQECQQQBBoEJgQzBEMEYASDBKMEuQTFBMgEyATIBMgEyATIBMgEyATIBMgExwTGBMUExATDBMEEwAS6BKsEmASDBHAEYwRdBFYETgRFBDkELAQeBBAEAQTzA+QD1wPJA70DsgOnA50DlAOMA4QDfQN3A3EDbANnA2QDYwNiA2MDZANlA2cDaANqA2sDawNqA2gDZANgA1sDVgNQA0kDQgM7AzMDKgMgAxYDDAMBA/YC6gLeAtACwAKwAp8CjQJ6AmcCUwJAAi0CGgIHAvUB5QHUAcQBswGjAZMBgwFzAWMBVgFJAT4BNAEsASQBHgEaARYBFAETARQBFgEZARwBIAEjASgBLAExATYBPAFDAVcBxAGHAooDuAT/BVAHmAjGCcwKmgsgDFcMTgxFDDwMMgwpDCAMFwwQDAYM/Qv0C+oL4QvXC84Lwwu6C7ALpgucC5MLiQt8C3ILaAtfC1ULQgv8CoQK7glDCYwI1AckB4MG/gWWBVAFMQU8BWQFjQW3BeEFCwY2BmMGkwbEBvYGKgdeB5IHxwf6By4IYAiQCL8I7AgWCT4JZQmJCawJzwlkBk8GOAYhBgoG8gXbBcUFsAWdBYwFfgV0BWsFZQVhBV0FWwVYBVUFUgVNBUcFPwU0BSYFFQUDBe4E2QTEBK0ElwSCBG0EWgRIBDgEKwQgBBkEFQQVBBgEHgQnBDEEPQRKBGMEgwShBLgExQTIBMgEyATIBMgEyATHBMcExgTGBMUEwwTCBMAEvgS8BLoEtwSsBJwEigR5BGwEZARdBFUESwQ/BDIEIwQVBAYE+APqA9wDzwPDA7gDrgOkA5wDlAOMA4UDfwN5A3QDbwNtA2wDbANtA28DcQNzA3YDeAN5A3oDegN4A3QDcANrA2UDYANZA1IDSgNCAzkDMAMmAxsDEQMFA/kC7ALdAs0CugKmApICfAJnAlECOwIlAhAC/AHqAdgByAG3AaYBlQGFAXQBYwFUAUUBOAEtASIBGgESAQwBBwEFAQUBBgEKAQ8BFQEcASMBKQEwATcBPgFEAUoBUAFXAY4BIAL8Ag4ERAWNBtcHEwkvCiALzgswDD8MNgwsDCMMGgwSDAsMAQz4C+4L5QvbC9ILyAu/C7ULqwuhC5gLjguCC3gLbgtkC1oLUAtGCzgLGwvKCk8KtwkMCVkIpwcCB24G8gWTBVcFQQVVBXwFpAXNBfYFIQZPBn4GsAbiBhYHSgd+B7IH5gcZCEsIfAiqCNcIAQkoCU0JcQmTCbQJcQZeBkgGMgYcBgUG7wXZBcUFsgWhBZMFiAWABXoFdgVzBXEFbwVtBWoFZQVfBVcFTAU+BSwFGgUFBfAE2QTDBK0ElwSCBG4EXARMBD4EMwQrBCcEJgQpBC4ENQQ+BEgEVARoBIQEoAS2BMQEyATIBMgExwTHBMcExgTFBMQEwwTBBL8EvQS7BLkEtwS0BLEEqgSeBI8EgQR0BGsEZARbBFEERQQ3BCgEGgQLBPwD7gPhA9QDyAO+A7QDqgOiA5oDkwOMA4YDgAN7A3cDdAN0A3QDdgN5A3wDfwOCA4UDhwOIA4gDhwODA38DeQN0A24DZwNgA1kDUQNIAz4DNAMqAx8DEwMHA/oC6gLXAsMCrQKWAn4CZgJNAjUCHQIGAvAB3QHLAboBqQGYAYcBdQFkAVMBQwE0ASYBGgEQAQYB/gD4APQA8wD0APgA/gAHARABGgEkAS4BNwFAAUgBUAFWAVwBYQFwAc8BgAJyA5EEzQUVB1kIhQmJClsL6wsrDCYMHQwUDA8MBQz8C/IL6QvfC9YLzAvEC7oLsAumC50LkwuJC34LdAtqC2ALVgtMC0ILNQsrCyAL9gqaChoKfAnWCCoIgQfjBlcG5AWPBV0FUAVqBZAFuAXhBQwGOQZpBpoGzAYABzQHaAecB9AHAwg1CGUIlAjACOoIEAk1CVcJeAmYCYEGbgZZBkQGLwYZBgMG7gXaBcgFtwWpBZ4FlgWQBYwFigWIBYYFhQWCBX4FeAVwBWUFVgVFBTEFHQUHBfAE2QTDBK0ElwSDBHEEYARSBEcEPwQ6BDkEOgQ+BEQESwRUBF4EbgSHBKAEtATBBMYExgTGBMYExQTFBMQEwwTCBMAEvgS8BLkEtgS0BLEErwSsBKgEnwSSBIYEewRxBGkEYARWBEoEPAQtBB4EDwQABPID5QPYA80DwgO5A7ADqAOgA5kDkwONA4cDgQN9A3sDewN8A34DgQOFA4kDjQORA5MDlQOVA5QDkAOMA4YDgQN7A3QDbQNmA10DVANLA0EDNgMrAyADFAMGA/QC4QLKArICmQJ+AmMCSAItAhQC+wHkAc8BvQGsAZoBiQF3AWUBUwFCATEBIgEUAQcB/ADyAOoA5ADgAOAA4wDpAPIA/QAJARYBIwEwATwBRwFRAVkBXwFlAWkBbgGWARkC5QLpAxQFUwaSB8cI4QnRCokL+gsXDBIMCQwADPYL7QvjC9oL0AvIC78LtQurC6ILmAuOC4QLegtwC2YLXAtSC0gLOwsxCycLHQsTCwULzgpmCuQJSwmmCP4HWwfCBkAG1gWKBWAFWwV7BaEFygX1BSIGUQaCBrUG6AYcB1EHhQe5B+wHHQhOCHwIqAjRCPcIGwk8CVwJewmSBn8GbAZYBkMGLgYZBgUG8QXfBc4FvwW0BawFpwWkBaEFoAWfBZ0FmwWXBZEFiQV+BW8FXQVKBTQFHgUHBfAE2QTDBK0EmQSGBHUEZwRbBFMETgRMBEwETwRTBFoEYQRqBHYEigSgBLIEvwTEBMUExQTEBMQEwwTCBMEEvwS9BLsEuAS2BLMEsAStBKsEpwSkBJ0ElASLBIAEdwRvBGUEWgROBEAEMQQhBBIEBAT2A+kD3APRA8cDvQO0A60DpQOeA5gDkgOMA4cDggOAA4ADggOFA4kDjQOSA5YDmgOeA6ADoAOfA5sDlwORA4wDhgN/A3gDcANoA18DVQNLA0EDNQMqAx0DDwP9AugC0AK2ApoCfQJgAkMCJgIKAu8B1wHBAa4BnQGMAXoBZwFVAUMBMAEfAQ8BAQH0AOgA3wDWANAAzADNANEA2QDkAPIAAQERASABLwE+AUsBVgFfAWYBagFuAXIBeQHIAWoCTQNcBIoFxgYACCoJNAoPC60LAQwEDPoL8QvnC94L1AvLC8QLuguwC6YLnQuTC4kLfwt1C2sLYQtYC04LRAs3Cy0LIwsZCw8LBQv7CuMKoQo4CrIJGgl3CNAHNAemBioGyAWEBWIFZgWKBbIF3AUKBjkGagacBtAGBAc4B2wHoAfTBwQINAhjCI4ItwjcCP8IIAk/CV0JpQaTBoEGbQZZBkUGMAYcBgkG9wXlBdcFzAXEBb8FuwW5BbgFtwW2BbQFsQWrBaMFlwWIBXYFYgVNBTYFHwUIBfAE2gTEBK8EnASLBHwEcARnBGIEXwRfBGAEZARpBG8EdgR/BI8EoQSxBLwEwgTDBMMEwwTDBMIEwQTABL4EvAS5BLYEswSwBK0EqgSnBKUEogSbBJUEjQSFBHwEcwRqBF8EUgRDBDQEJQQVBAcE+QPsA98D1APKA8EDuAOxA6kDowOcA5YDkQOLA4cDhQOFA4cDigOPA5QDmQOeA6IDpgOoA6kDqAOkA58DmgOUA44DhwOAA3gDcANnA10DUwNIAz0DMQMlAxYDAwPsAtMCtwKaAnsCWwI8Ah0CAALkAcoBtAGgAY8BfQFrAVgBRQEyAR8BDgH+AO8A4QDVAMsAwwC8ALgAugDAAMkA1gDmAPcACQEbASwBPQFLAVgBYgFoAWwBcAFyAXQBjwEAAroCrAPGBPkFNQdpCIcJgwpDC8ML9AvrC+IL2AvPC8kLvwu1C6sLoguYC44LhAt7C3ELZwtdC1MLSQs/CzQLKgsfCxULCwsBC/QK6QrfCsIKeAoJCoEJ5ghHCKgHEQeIBhMGuAV+BWUFcgWZBcMF8AUgBlAGgwa2BuoGHgdSB4YHuQfqBxoISAhzCJwIwQjjCAMJIQk+CboGqQaXBoQGcQZdBkkGNQYiBg8G/gXvBeQF3QXXBdQF0gXRBdEF0AXOBcoFxQW9BbEFogWPBXsFZQVOBTcFHwUIBfAE2gTFBLIEoASRBIUEfAR2BHMEcQRyBHUEeQR+BIQEiwSXBKUEsgS7BMEEwwTDBMMEwwTDBMIEwAS+BLsEuQS1BLIErwSrBKgEpQSjBKAEmwSWBI4EhwSABHcEbQRiBFUERgQ2BCcEGAQJBPsD7gPiA9cDzQPDA7sDswOsA6YDnwOZA5QDjgOJA4gDiAOKA44DkgOYA50DogOnA6sDrgOvA60DqgOkA58DmQOTA4wDhQN9A3QDawNhA1cDTANBAzUDKAMZAwUD7gLTArYClwJ3AlYCNQIUAvUB2AG+AaYBkwGBAW8BXAFJATYBIgEPAf0A7QDdANAAwwC5ALAAqQCmAKgArgC5AMgA2QDsAAABEwEmATgBSAFVAV8BZgFqAW0BbgFvAXABqwE5AgkDDAQwBWcGowfNCNkJvApmC8kL3AvTC8sLxAu6C7ALpwudC5MLiQuBC3cLbQtjC1kLTwtFCzoLMAsmCxwLEgsHC/0K8ArmCtwK0QrHCqAKTQrXCU4JuAgbCH8H7QZpBv0FrAV6BWoFgAWqBdcFBgY3BmkGnQbQBgUHOQdsB58H0Af/By0IWAiACKUIxgjlCAMJHwnSBsIGsAadBooGdgZjBk8GPAYpBhgGCQb+BfYF8QXuBewF6wXqBekF6AXkBd8F1gXLBbsFqAWUBX4FZwVPBTcFHwUHBfEE3ATIBLYEpwSaBJEEigSGBIUEhQSGBIkEjgSTBJkEoQSsBLYEvQTCBMQExQTGBMYExQTEBMIEwAS9BLoEtgSzBK8EqwSoBKUEowSeBJsElgSQBIoEgwR6BHAEZARXBEgEOAQpBBkECwT9A+8D4wPYA84DxQO8A7UDrgOnA6EDmwOVA48DigOIA4kDiwOPA5MDmQOeA6QDqQOtA68DsAOvA6sDpgOgA5oDkwONA4UDfQN1A2sDYQNXA0wDQAM0AycDGAMEA+sC0AKyApICcAJOAiwCCwLqAc0BsQGZAYYBdAFhAU4BOwEnARMBAAHuAN0AzQC/ALMAqACfAJgAlACXAJ4AqgC5AMsA3wD0AAkBHAEvAT8BTQFYAV4BYgFkAWUBZQFlAXEBzgF3AlwDbQSaBc4GAAggCR4K7Qp+C8ULyQu/C7ULqwuiC5gLjguFC30LcwtpC18LVQtLC0ELNwssCyILGAsOCwQL+grtCuMK2QrOCsQKugqpCngKIAqqCSAJiQjuB1YHygZQBusFogV5BXQFkwXABe8FHwZRBoQGuAbsBiAHUweGB7cH5gcTCD4IZgiKCKsIygjnCAIJ7gbdBssGuQalBpIGfgZqBlcGRAYzBiQGGAYQBgsGCAYGBgUGBAYDBgEG/gX4BfAF5AXUBcEFrAWWBX4FZgVOBTYFHgUHBfIE3gTMBLwErwSlBJ8EmgSYBJcEmASbBJ4EowSoBK4EtgS9BMMExgTJBMoEywTLBMoEyATGBMQEwAS9BLkEtQSxBK0EqQSmBKMEoAScBJgEkwSNBIUEfARyBGYEWARJBDkEKgQaBAsE/QPwA+QD2APOA8UDvQO1A64DpwOgA5oDlAOOA4kDhwOHA4oDjQOSA5cDnQOiA6cDqwOtA64DrAOoA6MDnQOXA5ADiQOBA3kDcANnA10DUgNHAzsDLwMiAxID/QLlAskCqgKJAmcCRQIiAgAC4AHBAaYBjgF5AWcBVQFBAS4BGgEGAfIA4ADOAL8AsQCkAJkAkACIAIUAhwCPAJoAqgC8ANEA5gD7AA8BIQEyAUABSgFRAVUBVgFXAVcBVgFUAXwB+AG7Aq8DyAT3BSwHWQhuCVwKGAuQC7oLsAunC50LkwuJC4ILeAtuC2QLWwtRC0cLPQszCykLHwsUCwoLAAv0CuoK4ArVCssKwQq2CqkKngqNClQK9gl8Ce0IWQjDBzIHrAY5Bt0FngWABYQFqQXYBQkGOwZuBqEG1QYJBzwHbgefB84H+wcmCE0IcQiRCLAIzAjnCAsH+wbpBtYGwwavBpsGiAZ0BmIGUAZABjUGLQYnBiQGIgYgBh8GHgYcBhgGEgYJBv0F7QXaBcUFrgWXBX8FZgVOBTYFHwUJBfUE4wTTBMUEuwS0BK8ErASrBKsErQSwBLQEuAS9BMIExwTLBM0EzwTRBNEE0QTRBM8EzATJBMYEwgS9BLkEtASwBKwEqQSnBKQEoASbBJYEjwSHBH4EcwRnBFkESQQ5BCoEGgQLBP0D7wPjA9gDzgPEA7wDtAOtA6YDoAOZA5MDjQOIA4UDhQOHA4oDjgOTA5gDnQOiA6UDpwOoA6YDogOcA5YDjwOIA4EDeQNxA2gDXwNUA0oDPgMyAyYDGQMJA/QC2wK/AqECgAJeAjsCGQL3AdYBuAGcAYQBcAFdAUoBNwEjAQ8B+wDnANQAwwCzAKUAmACNAIQAfAB5AHsAggCNAJwArgDCANcA6wD/ABEBIQEvATkBQAFDAUUBRQFFAUQBQgFGAZABJwL8AgAEIwVWBokHrwi5CZIKNAuSC6ILmAuOC4ULfgt0C2oLYAtWC0wLQgs5Cy8LJQsbCxELBwv8CvEK5wrcCtIKyAq9CrMKpgqcCpEKhwpvCi4KxwlNCcIILwicBw8HjwYlBtMFnwWKBZcFwgXyBSQGVwaKBr4G8QYkB1YHhge1B+IHDAgzCFcIdwiVCLIIzQgrBxoHCAf2BuMGzwa7BqgGlAaCBnAGYAZUBkwGRgZCBj8GPQY8BjoGNwYzBiwGIwYXBgYG8wXeBcgFsAWYBYAFaAVQBTkFIwUPBfwE7ATfBNUEzQTHBMMEwQTABMEEwwTFBMgEzATPBNIE1ATWBNcE2ATZBNkE2ATWBNME0ATNBMgExAS/BLsEtgSzBLAErQSpBKUEnwSZBJIEiQR/BHMEZgRYBEgEOAQoBBgECQT7A+0D4QPWA8wDwwO7A7MDrAOlA58DmQOSA4wDhgOEA4MDhAOHA4oDjgOTA5cDmgOdA58DnwOcA5gDkgOLA4UDfgN3A28DZgNeA1QDSgM/AzQDKAMbAw4D/gLpAtACtQKWAnYCVQIzAhEC7wHPAbEBlQF9AWgBVgFDAS8BGwEHAfMA3wDMALsAqwCdAJAAhQB7AHMAcABxAHgAggCQAKIAtQDIANwA7gAAAQ8BHAEmASwBMAExATIBMgExATABLgFEAawBXAJEA1UEgAW3BuQH/AjyCboKRwuLC4oLhAt6C3ALZgtcC1ILSAs+CzYLKwshCxcLDQsDC/kK7grkCtkKzwrFCroKrgqjCpkKjgqECnkKbwpMCgUKngkhCZcIBQh0B+8GeAYXBs4FowWYBawF2wUMBj4GcQakBtcGCQc7B2sHmQfGB+8HFgg6CFsIeQiWCLIISwc7BykHFwcEB/EG3QbKBrcGpAaSBoMGdgZtBmcGYgZfBlwGWgZXBlQGTwZIBj4GMQYhBg0G+AXiBcsFswWbBYMFbAVVBT8FKwUZBQkF+wTxBOgE4gTdBNoE1wTWBNYE1wTYBNoE3ATdBN4E3gTfBOAE4ATgBN8E3QTbBNgE1ATQBMwExwTDBL8EuwS4BLQErwSqBKQEnQSUBIoEfwRzBGUEVgRGBDUEJAQUBAUE9wPqA94D0wPKA8EDuQOyA6sDpQOeA5gDkgOLA4UDggOBA4EDgwOFA4gDiwOOA5EDkwOTA5MDkAOLA4QDfgN3A3EDaQNiA1oDUQNIAz4DMwMnAxsDDwMBA/EC3ALEAqkCjAJsAkwCKgIJAugByQGrAZABeAFjAVEBPQEqARYBAQHtANkAxgC1AKUAlwCKAH4AdQBtAGkAagBvAHkAhgCWAKgAugDMAN0A7gD8AAgBEgEYARsBHQEdAR0BHQEcARsBGgFNAdIBmQKTA68E2wULBzEIPwkmCtsKUQt/C3YLbAtiC1gLTgtECzwLMgsoCx4LEwsJC/8K9QrrCuAK1grMCsEKtwqrCqEKlgqMCoEKdgpsCl8KVAosCt8JdQn2CGoI3QdUB9QGZQYMBswFqwWnBcIF8gUkBlYGiAa7BuwGHQdNB3oHpgfQB/cHGgg8CFsIeQiWCGwHXQdMBzoHJwcUBwEH7gbbBskGtwanBpsGkQaKBoQGgAZ9BnoGdgZyBmwGZAZaBk0GPAYoBhMG/QXnBc8FuAWgBYkFcwVeBUoFOAUoBRoFDwUGBf8E+QT0BPAE7QTrBOoE6QTpBOkE6ATnBOcE5wToBOgE5wTmBOQE4gTgBNwE2QTVBNEEzQTIBMQEwAS8BLcEsASpBKAElwSMBH8EcgRjBFMEQgQxBCAEEAQABPID5gPaA9ADxwO+A7cDsAOqA6QDngOYA5EDigOEA4EDfgN+A34DfwOBA4MDhAOGA4YDhgOEA4EDewN1A24DaANhA1oDUgNLA0IDOQMvAyUDGQMNAwED8wLjAs8CtwKdAoACYgJCAiICAgLiAcQBpwGMAXQBYAFNAToBJgERAf0A6ADVAMIAsQChAJIAhQB6AHAAaABkAGQAaQBxAHwAiwCbAKsAvADMANoA6ADzAPwAAQEEAQYBBwEIAQgBCAEHAQcBEAFjAQIC2wLfAwAFLwZdB3sIfQlXCvcKVQtnC14LVAtKC0ALOAsuCyQLGgsQCwYL+wryCucK3QrTCsgKvgq0CqgKngqTCokKfgp0CmcKXApRCkcKOgoLCrkJSQnLCEQIugc1B7wGVAYEBs4FtAW3BdcFCAY6BmsGnQbNBv0GLAdZB4UHrgfVB/kHGwg8CFsIeQiPB38HbwdeB0wHOgcnBxQHAgfvBt0GzQbBBrYGrgaoBqMGnwaaBpYGkAaKBoEGdgZpBlgGRAYvBhoGAwbtBdYFvwWpBZMFfgVrBVkFSQU8BTAFJwUeBRcFEAUKBQUFAQX9BPoE+AT2BPME8QTwBO8E7gTuBO4E7QTrBOkE5wTkBOEE3gTaBNcE0wTOBMoExAS+BLcErgSkBJkEjQR/BHAEYARPBD0EKwQaBAkE+gPsA+AD1QPLA8MDuwO0A64DqAOjA50DlwORA4oDgwN/A3sDegN5A3gDeAN5A3kDeQN4A3YDdANwA2oDYwNcA1YDTwNIA0EDOgMxAykDHwMVAwoD/gLxAuMC0wK/AqkCjwJ0AlcCOAIaAvsB3QG/AaMBiQFyAV0BSgE3ASMBDgH6AOUA0QC/AK4AngCPAIIAdwBtAGUAYABfAGMAagBzAIAAjgCcAKsAuQDGANIA3ADkAOkA7ADuAPAA8QDyAPIA8wDzAPQAEQGBATQCHQMtBFQFgwasB8MItAl5CgYLTgtPC0ULPQs1CyoLIAsWCwwLAgv4Cu8K5AraCtAKxQq7CrEKpQqbCpAKhgp7CnEKZApaCk8KRAo6Ci8KHwrnCZEJIwmkCB4ImAcYB6cGSQYBBtIFvwXHBesFHAZMBn0GrQbcBgoHNwdhB4oHsQfWB/kHGwg8CFwIsgejB5MHgwdxB2AHTgc8BykHFwcFB/UG6AbdBtQGzQbHBsEGvAa2BrAGqAafBpMGhQZ0BmEGTAY3BiEGCwb1Bd8FyQW0BaAFjQV8BWwFXgVTBUkFPwU2BS0FJQUeBRcFEQUMBQcFAgX+BPoE+AT2BPUE9ATzBPIE8QTvBO4E7ATqBOcE5AThBN0E2ATTBM0ExgS9BLMEqASbBI0EfgRuBF0ESwQ4BCUEEwQCBPMD5QPZA88DxQO+A7cDsQOrA6YDoQOcA5YDkAOJA4IDfAN4A3UDcgNwA28DbgNsA2oDaANlA2EDXANWA08DSQNCAzwDNQMuAycDHwMXAw4DBAP5Au0C4ALSAsICrwKZAoACZgJLAi4CEQL0AdcBuwGgAYcBcAFbAUgBNAEgAQwB9wDiAM8AvACrAJsAjQCAAHQAagBiAFwAWwBdAGIAagB1AIEAjQCZAKUAsQC7AMQAywDQANMA1QDXANkA2gDcAN0A3gDgAOMAHQGlAW0CZQN+BKoF1AbzB/sI4AmVCg4LPws7CzELJwsdCxILCAv+CvYK6wrhCtcKzArCCrgKrQqjCpgKjgqDCnkKbgpiClcKTQpCCjcKLQofChUKAArGCWwJ/Ah+CPoHeQcBB5cGQAb/BdcFyQXWBf0FLQZcBosGuQbnBhIHPQdlB4wHsQfWB/oHHQg/CNYHxwe4B6gHmAeHB3UHZAdSB0AHLgceBxAHBQf7BvMG7AblBt8G2AbQBsgGvgaxBqMGkgZ+BmoGVQZABioGFQYABusF1wXDBbEFoAWRBYMFdwVsBWEFVgVMBUIFOAUvBSYFHgUWBQ8FCQUEBQAF/QT7BPkE+AT3BPYE9QT1BPQE8gTxBO4E6wTnBOME3QTWBM0EwwS4BKsEnQSNBHwEawRYBEUEMQQeBAsE+gPrA90D0gPIA78DuAOyA60DqAOkA58DmgOVA48DhwOAA3kDdANvA2sDaANlA2EDXgNbA1cDUwNOA0gDQQM6AzMDLQMmAyADGgMTAwwDBAP7AvEC5wLbAs4CwAKwAp0CiAJxAlgCPgIjAggC7AHRAbYBnAGEAW0BWQFFATEBHQEJAfQA3wDMALkAqACYAIoAfQBxAGcAXwBZAFYAVwBbAGEAaQBzAH0AhwCRAJoAowCrALEAtQC4ALsAvQC/AMIAxADGAMkAywDOANsAMgHSAawCsAPLBPMFGQcyCDAJBwqsChMLLQsjCxkLDwsFC/oK8groCt4K0wrJCr8KtAqqCqAKlQqLCoAKdgprCmAKVQpKCkAKNQoqCh0KEgoICv0J4wmkCUcJ1QhaCNsHXwftBokGOAb/Bd0F1AXkBQwGOwZpBpYGwgbtBhcHPwdmB4wHsgfYB/0HIQj6B+wH3gfOB78HrgeeB4wHewdpB1gHRwc5By0HIwcaBxEHCgcCB/oG8QboBt0G0AbBBrAGnAaIBnQGXwZLBjYGIgYOBvoF6AXWBcUFtgWoBZwFkAWEBXgFbAVfBVMFRwU7BTAFJgUdBRQFDQUHBQMFAAX9BPwE/AT7BPsE+wT7BPsE+gT4BPUE8gTtBOYE3gTUBMkEvASuBJ4EjAR6BGcEUwQ/BCoEFgQDBPED4gPVA8kDwAO4A7IDrAOoA6QDoAOcA5gDkwONA4UDfQN2A28DaQNkA14DWQNUA08DSgNFAz8DOQMyAysDIwMdAxYDEAMKAwQD/gL3Au8C5wLeAtMCyAK7Aq0CnQKKAnYCYAJJAjACFwL9AeMBygGwAZgBgAFqAVUBQgEuARkBBQHwANwAyAC2AKUAlQCGAHkAbgBjAFsAVABRAFAAUgBWAFwAZABrAHMAewCDAIoAkACVAJkAnACfAKIApQCoAKsArwCyALYAugC+AN4AUAEDAukC8wMSBTkGXAdtCGQJKwq8CgwLFQsLCwEL9wrvCuUK2wrQCsYKvAqxCqgKnQqTCogKfgpzCmgKXQpTCkgKPQoyCigKGwoQCgYK+wnwCeUJwwmACSIJswg6CL4HRwfaBn4GNAb/BeIF3QXwBRkGRgZyBp4GyAbxBhkHQAdnB44HtQfcBwQIHggRCAMI9QfmB9YHxge1B6QHkweCB3EHYwdWB0sHQQc3By8HJgcdBxMHCQf9Bu8G4AbOBrsGqAaUBoAGbAZYBkQGMQYfBg0G+wXrBdwFzgXCBbUFqAWaBYwFfQVuBWAFUQVEBTcFKwUgBRcFDwUJBQUFAwUBBQEFAQUBBQIFAwUDBQMFAgX/BPwE9gTvBOYE2wTOBMAEsASeBIsEdwRjBE0EOAQiBA0E+QPoA9gDywPAA7cDsAOqA6YDogOfA5wDmAOVA5ADiQOCA3kDcQNpA2IDWwNUA00DRgM/AzgDMQMqAyMDGwMUAwwDBQP/AvkC8wLtAucC4QLaAtICyQK/ArQCpwKZAokCdwJjAk4COAIhAgoC8QHZAcEBqQGSAXsBZQFRAT0BKQEUAQAB6wDWAMMAsQCfAJAAgQB0AGgAXgBVAE4ASgBIAEgASgBOAFMAWQBeAGQAagBvAHQAeAB8AH8AggCGAIkAjQCRAJYAmgCfAKQAqQCvAOkAcAE0AiUDNQRXBX4GnQekCIkJQgrDCgAL/Qr2CuwK4grXCs0Kwwq4Cq8KpQqaCpAKhQp7CnAKZQpbClAKRQo7CjAKJQoZCg4KBAr5Ce4J4wnWCcoJpglgCQEJkggZCKIHMgfLBnQGLwb/BecF5QX7BSMGTwZ5BqMGywbzBhoHQQdqB5MHvAfmB0MINggpCBsIDQj+B+4H3gfOB70HqwebB4wHfwdzB2gHXgdUB0oHQAc1ByoHHQcPBwAH7gbbBsgGtAahBo4GegZoBlUGQwYyBiEGEgYDBvUF6AXbBcwFvQWtBZwFigV5BWgFWAVIBToFLQUhBRgFEQUMBQgFBwUGBQcFCAUJBQoFCwULBQsFCQUFBf8E9wTtBOEE0wTCBLEEnQSJBHQEXQRHBDAEGQQEBO8D3QPOA8EDtwOuA6gDowOfA5wDmQOXA5QDkAOLA4UDfQN0A2sDYwNaA1EDSANAAzcDLwMmAx4DFQMNAwQD/AL0Au0C5wLhAtwC1gLRAssCxAK8ArQCqgKfApICgwJzAmICTwI7AiYCEQL7AeQBzgG3AaABigF0AV8BSgE2ASIBDQH4AOQAzwC8AKkAmACJAHoAbQBhAFcATgBGAEEAPgA8ADwAPgBBAEQASABMAFAAUwBXAFsAXgBhAGUAaABtAHEAdgB8AIEAhgCMAJIAmACmAPoAlAFnAmEDeQSaBbwG0gfQCKsJVgrFCvIK6QreCtQKygq/CrUKrQqiCpcKjQqCCngKbQpjClgKTgpDCjgKLgojChcKDAoBCvcJ7AnhCdQJyQm+CbEJiAk/Cd0IcQj+B4sHHwe9BmoGKwYBBusF7AUDBiwGVQZ+BqYGzQb0Bh0HRgdxB5wHyAdoCFsITwhCCDQIJQgWCAcI9wfmB9UHxAe1B6cHmwePB4QHeQduB2QHWAdMBz8HMAcgBw4H+wboBtUGwwawBp4GiwZ6BmgGWAZHBjgGKQYbBg4GAAbxBeAFzQW6BacFkwWABW0FWwVKBToFLQUiBRkFEwUPBQ0FDQUNBQ4FEAUSBRMFFAUTBREFDQUHBf4E8wTlBNYExASxBJwEhgRvBFgEQAQoBBAE+gPlA9MDxAO3A60DpAOeA5oDlwOUA5IDkAOOA4oDhgOAA3gDbgNkA1oDUANGAzwDMgMnAx0DEwMJAwAD9gLtAuQC3ALVAs8CyQLEAr8CuQK0Aq0CpgKeApQCiQJ8Am0CXQJMAjoCJwITAv8B6wHVAcABqwGVAYABagFVAUEBLQEYAQMB7wDaAMUAsgCfAI4AfwBwAGMAVwBMAEMAOwA1ADEALgAsACwALQAuADAAMgA0ADYAOQA8AD8AQgBGAEoATwBUAFoAYABmAG0AcwB6AIEAiAClABABvAGaApsDsgTUBfMGBAj6CMkJZwrFCtsK0QrHCrwKsgqqCp8KlQqKCoAKdQprCmEKVgpLCkEKNgorCiAKFQoKCv8J9QnqCd8J0gnHCbwJsQmmCZgJaAkeCb8IVAjkB3UHDAewBmMGKQYCBu8F8wULBjIGWwaCBqkG0Ab5BiMHTwd8B6oHjAiACHQIZwhaCEwIPgguCB8IDgj9B+wH3QfPB8IHtgeqB54HkweHB3sHbgdhB1IHQQcvBx0HCgf3BuUG0wbBBq8GngaNBn0GbQZeBk8GQQY0BiUGFQYCBu4F2QXEBa4FmAWDBW4FWwVKBToFLQUjBRwFGAUVBRQFFAUWBRcFGQUbBRsFGgUYBRQFDQUEBfgE6QTYBMUEsASZBIIEagRRBDgEHwQHBPAD2wPIA7kDrAOiA5oDlQORA44DjAOKA4kDhwODA38DeQNwA2YDXANRA0YDOgMvAyMDFwMMAwAD9QLqAuAC1gLNAsQCvQK3ArECrAKnAqICnAKWAo8ChwJ9AnICZgJXAkcCNgIkAhIC/wHsAdgBxQGwAZwBhwFzAV4BSQE1ASABCwH2AOIAzQC4AKUAkgCBAHEAYwBVAEkAPwA1AC0AJgAgABwAGQAXABcAFgAWABYAFwAYABoAHAAfACIAJgArADAANgA8AEMASgBRAFgAYABnAG8AdgCpACcB4AHHAs4D6gQMBikHNgggCeEJbgq7CsMKuQqvCqcKnAqSCocKfQpyCmkKXgpUCkkKPgo0CikKHgoTCggK/QnyCegJ3QnQCcUJugmvCaQJmQmMCXwJSwkACaEIOAjJB18H/QalBl0GJgYCBvMF+QUSBjkGYAaGBq0G1gYCBy8HXQeMB7AIpQiZCIwIfwhyCGQIVQhFCDUIJAgTCAQI9gfoB9sHzwfDB7cHqweeB5EHgwd0B2MHUQc/BywHGgcIB/YG5QbUBsMGsgaiBpMGgwZ1BmYGWQZJBjgGJAYPBvgF4QXJBbEFmQWDBW4FWgVJBTsFLwUnBSIFHgUdBR0FHgUfBSEFIgUiBSEFHgUaBRIFCAX6BOoE2ATDBK0ElgR9BGQESgQwBBYE/QPmA9ADvgOuA6EDlwOQA4oDhwOEA4MDgQOAA34DewN2A3ADZwNdA1EDRgM6Ay0DIAMTAwcD+gLtAuEC1QLKAr8CtgKtAqUCnwKZApQCjwKKAoUCfwJ4AnACZgJbAk4CPwIvAh4CDQL8AeoB1wHEAbEBngGKAXYBYgFOATkBJQEQAfsA5gDRALwApwCTAIEAcABgAFEARAA4AC0AIwAaABMADAAHAAMAAAD9//z/+v/5//n/+f/6//z//v8BAAUACgAQABYAHQAkACwANAA8AEQASwBTAFsAZgCvAD0BAwLzAgIEIAVDBloHWwg9CfIJcQquCq8KpAqaCo8KhQp6CnAKZwpcClEKRgo8CjEKJgocChEKBgr7CfAJ5gnaCc8JxAm5Ca4JowmYCYsJgAl0CWEJLgniCIMIHAizB00H7gabBlYGJAYFBvgF/wUZBj8GZQaMBrYG4gYQBz8HbwfUCMgIvQiwCKQIlgiJCHoIawhbCEoIOQgpCBsIDQgACPQH5wfbB88Hwge0B6YHlweGB3QHYQdPBz0HKwcaBwgH+AbnBtcGxwa3BqgGmQaKBnwGbQZaBkUGLwYXBv4F5AXKBbEFmQWCBW0FWgVKBT4FNAUuBSkFJwUmBSYFJwUoBSkFKAUnBSMFHgUVBQoF+wTqBNYEwQSpBJEEdwRdBEIEJwQNBPQD3APGA7MDowOXA40DhQOAA3wDegN4A3cDdgNzA3ADbANlA1wDUQNFAzkDLAMfAxEDAwP1AugC2gLNAsECtQKqAp8ClgKPAogCggJ9AngCcwJuAmgCYQJZAk8CRAI3AigCFwIHAvUB5AHSAcABrgGcAYkBdQFiAU4BOgElARAB+wDmANEAvACmAJIAfgBrAFoASgA7AC0AIQAWAAwAAwD7//T/7v/o/+X/4f/f/9z/2//Z/9n/2f/a/9z/4P/k/+n/7//1//3/BAAMABQAHQAlAC0ANQA9AEUAWQC1AFMBJgIgAzMEUQVwBoMHfghXCQAKcwqfCpcKjAqCCncKbQpkClkKTwpECjkKLwokChoKDwoECvkJ7gnkCdgJzQnCCbcJrAmhCZYJiQl+CXMJaAldCUcJEAnDCGgIBAieBzwH4AaSBlMGJAYIBv4FBwYiBkcGbgaXBsQG8gYhB1IH9wjrCOAI0wjHCLoIrAidCI4IfghtCFwITQg+CDEIJAgXCAsI/wfyB+UH2AfJB7oHqgeYB4UHcwdhB08HPQcsBxsHCwf7BuoG2wbLBrwGrQaeBo4GewZlBk4GNQYbBgAG5QXKBbEFmQWCBW4FXQVOBUQFPAU2BTMFMQUwBTAFMAUvBS4FKwUmBSAFFgUKBfoE5wTTBLwEpASKBHAEVQQ5BB4EBATqA9IDvAOpA5kDjAOCA3oDdQNxA24DbQNrA2oDZwNkA18DWANPA0MDNwMqAx0DDwMBA/IC5ALWAsgCugKtAqAClQKKAoECeQJyAmwCZwJhAlwCVwJRAkoCQQI4AiwCHwIQAv8B7gHdAcwBugGoAZYBgwFwAV0BSQE1ASEBDAH3AOIAzAC3AKEAjAB3AGMAUAA/AC8AIAASAAUA+v/w/+b/3v/W/9D/yv/G/8L/v/+8/7r/uP+3/7f/uP+6/73/wv/H/83/0//b/+L/6v/z//v/BAAMABQAHAAkACsATgC8AGoBRgJGA1wEfAWaBqoHnwhvCQwKbQqJCn8KdApqCmIKVwpMCkIKNwosCiIKGAoNCgIK9wnsCeEJ1gnLCcAJtQmqCZ8JlAmICX0JcglmCVsJUAlDCSoJ9AioCE4I7QeJBysH1gaMBlEGJgYNBgYGEQYsBlIGfAaoBtYGBQc1BxoJDwkDCfYI6gjcCM8IwAixCKEIkAh/CHAIYghUCEcIOgguCCEIFQgICPoH7AfdB8wHugenB5UHgwdyB2AHTwc+By4HHgcOB/4G7gbfBs8GwAavBpwGhgZtBlMGOAYdBgEG5gXLBbIFmgWFBXIFYwVXBU0FRgVCBT4FPAU6BTgFNgUzBS8FKQUhBRYFCAX3BOQEzgS2BJ0EgwRoBEwEMAQVBPoD4APHA7EDngOOA4EDdgNvA2kDZQNiA18DXgNcA1kDVQNQA0gDPwMzAyYDGQMLA/0C7gLfAtACwgKzAqUCmAKLAn8CdAJqAmICWwJVAk8CSgJEAj4COAIxAikCHwITAgYC9gHlAdQBwwGxAZ8BjQF6AWcBVAFAASwBGAEDAe4A2QDEAK4AmACDAG0AWABEADEAHwAPAAAA8f/l/9n/z//F/73/tf+u/6j/pP+g/5z/mf+X/5X/lP+U/5X/l/+a/57/o/+p/6//t/++/8b/z//X/9//6P/w//j/AAAHAA0ARADCAHwBYgJpA4UEpwXGBs8Huwh+CQ8KYwpyCmkKXwpVCkoKPwo1CioKIAoWCgsKAAr1CeoJ3wnVCcoJvwm0CakJngmSCYYJewlwCWUJWglPCUIJNgkrCRAJ2QiNCDMI1gd4Bx4HzQaIBlEGKgYUBhAGGwY5BmIGjQa7BukGGQc/CTMJJwkbCQ4JAQnzCOQI1QjFCLQIowiUCIUIdwhqCF0IUAhDCDYIKQgbCAwI/QfsB9oHyAe2B6QHkweCB3EHYQdQB0AHMAchBxEHAgfyBuMG0Qa9BqcGjgZ0BlgGPAYgBgQG6QXPBbYFoAWMBXsFbgVjBVoFUwVOBUoFRgVCBT4FOQUzBSwFIgUWBQcF9QTgBMkEsQSXBHsEXwRDBCcECwTvA9UDvAOmA5MDggN1A2oDYgNbA1cDUwNQA04DSwNIA0MDPQM1AysDHwMSAwQD9gLnAtgCyQK6AqoCnAKNAn8CcgJmAloCUAJIAkECOgI0Ai8CKQIkAh0CFgIOAgQC+AHrAdsBygG4AaYBlAGCAW8BXAFIATUBIQEMAfgA4wDNALgAogCMAHYAYQBLADYAIQAOAP3/7P/d/87/wf+2/6v/of+Z/5H/iv+E/3//e/94/3X/cv9x/3D/cP9w/3L/df95/37/g/+K/5H/mP+g/6j/sP+4/8H/yf/R/9n/4P/m//D/OQDHAI4BfwKOA64EzgXnBusH0QiLCREKWgpdClIKSAo9CjIKJwoeChQKCQr+CfMJ6AndCdMJyAm9CbIJpwmcCZAJhQl6CW8JYwlYCUwJQAk1CSoJHgkTCfYIvAhyCB0IwgdoBxMHxQaFBlMGLwYcBhkGKAZJBnQGoAbNBvsGZglZCU0JQAkzCSYJGAkJCfoI6gjZCMgIuQiqCJsIjQiACHIIZAhXCEkIOggrCBsICgj4B+UH1AfDB7IHoQeRB4IHcgdjB1MHRAc0ByUHFQcGB/QG3wbJBrAGlQZ6Bl0GQQYlBgkG7gXVBb4FqQWXBYgFewVxBWgFYQVaBVQFTgVIBUEFOQUvBSQFFgUGBfME3QTFBKsEkAR0BFcEOgQdBAAE5APKA7EDmgOHA3YDaANdA1QDTQNHA0MDPwM8AzgDNAMvAygDIAMVAwgD+wLtAt4CzwK/ArACoAKQAoECcgJkAlYCSgI+AjQCKwIjAh0CFwIRAgwCBgIAAvkB8QHnAdsBzgG+AawBmgGIAXUBYgFPATsBJwETAf4A6QDUAL8AqQCTAH0AZwBRADsAJgAQAPz/6f/X/8f/t/+p/5z/kP+F/3v/cv9q/2P/Xf9Z/1X/Uf9P/0z/S/9K/0r/Sv9M/0//U/9X/1z/Yv9p/3D/eP9//4f/j/+X/5//p/+v/7b/vP/C/9X/MADPAKIBnAKuA84E8AUHBwcI5QiYCREKSQpFCjoKMAolChwKEgoHCvwJ8QnmCdsJ0QnGCbsJsAmlCZoJjwmECXgJbQliCVcJSwk/CTQJKQkdCRIJBQn5CNoIoghZCAYIrgdYBwgHwAaDBlUGNAYkBiQGNwZaBoUGsQbdBo0JgQl0CWcJWglMCT4JLwkgCRAJ/wjuCN4Izwi/CLEIogiTCIUIdghnCFgISAg3CCYIFAgCCPAH4AfPB8AHsQeiB5MHhAd2B2cHWAdJBzkHKQcXBwIH6wbSBrgGnAaABmMGRwYrBhAG9gXeBckFtQWlBZYFigV/BXUFbAVjBVsFUgVJBT8FMwUmBRcFBQXxBNoEwQSmBIoEbARPBDEEEwT1A9kDvgOlA44DegNpA1sDTwNFAz0DNwMxAy0DKAMjAx4DGAMRAwgD/ALwAuIC0wLEArQCpAKUAoQCdAJkAlUCRgI4AisCHwIUAgsCBAL9AfcB8gHtAecB4gHbAdMByQG9Aa8BnwGNAXsBaAFVAUEBLQEZAQQB7wDaAMQArgCYAIIAbABWAEAAKgAUAP7/6f/V/8L/sP+g/5D/gv91/2j/Xf9T/0r/Qv87/zX/Mf8t/yr/J/8l/yP/I/8j/yP/Jf8o/yv/L/80/zr/QP9H/07/Vf9c/2T/bP90/3v/g/+L/5H/l/+c/73/KwDWALMBtALMA+8EEgYmByII9widCQoKNgotCiMKGgoPCgUK+gnvCeQJ2gnPCcQJuQmuCaMJmAmNCYIJdwlsCWEJVQlJCT4JMwknCRwJEQkECfgI7QjhCMAIiQhACPAHnQdLB/4GugaBBlYGOgYtBjEGRwZrBpUGvwa1CagJmwmOCYAJcwlkCVUJRgk2CSUJFAkECfQI5AjUCMQItAilCJUIhAh0CGMIUghACC4IHAgLCPsH7AfdB88HwQezB6YHmAeKB3sHbAddB0wHOgclBw4H9QbbBsAGowaHBmsGTwY0BhkGAQbqBdYFwwWzBaUFlwWLBX8FdAVpBV4FUgVFBTcFKAUXBQQF7wTXBLwEoASDBGUERgQnBAgE6gPNA7IDmQOCA24DXANOA0EDNgMtAyYDHwMZAxMDDQMHAwAD+ALuAuIC1QLHArgCqAKYAogCdwJmAlYCRgI2AicCGAILAv4B8wHqAeMB3AHWAdEBzAHHAcIBuwGzAakBngGQAYABbQFbAUcBNAEfAQoB9QDgAMoAtACdAIcAcABaAEMALQAXAAEA6//V/8D/rP+Z/4f/d/9n/1n/TP9A/zT/Kv8h/xn/Ev8M/wj/BP8B//7+/P77/vv++/77/v3+//4D/wb/C/8Q/xb/HP8i/yn/MP83/z//Rv9O/1b/Xv9k/2r/cP92/6j/JQDdAMQBzQLrAxIFMwZCBzUIAwmfCQEKIQoYCg0KAwr4Ce0J4gnZCc4Jwwm4Ca0JogmXCYwJgQl1CWoJXwlUCUgJPQkxCSYJGwkQCQMJ9wjsCOAI1QjICKUIbggpCNwHjAc+B/QGtQaABlkGQAY3Bj4GVAZ4BqAG3gnRCcMJtgmoCZoJiwl8CWwJXAlMCTsJKgkZCQgJ9wjmCNUIxAiyCKEIjwh+CGwIWQhHCDUIJQgWCAcI+gfsB+AH0wfHB7oHrQefB5AHgAdwB10HSAcxBxgH/gbjBsgGqwaPBnMGWAY+BiUGDQb3BeQF0QXBBbEFogWUBYYFeAVqBVsFTAU8BSsFGAUEBe0E1AS4BJsEfQRdBD4EHgT+A98DwgOmA4wDdQNhA08DQAMyAycDHQMUAwwDBQP+AvcC7wLnAt4C0wLHArkCqwKbAosCewJqAlgCRwI2AiYCFQIGAvcB6QHcAdEByAHAAboBtAGvAasBpgGhAZoBkwGJAX4BcAFfAU0BOgEmAREB/ADnANAAugCjAIwAdQBeAEcAMAAZAAIA7P/W/8D/q/+W/4L/b/9e/03/Pv8v/yL/Fv8K/wD/9/7u/uf+4v7e/tr+1/7V/tP+0v7S/tL+0/7V/tf+2v7d/uH+5v7r/vD+9v78/gP/Cv8R/xj/IP8o/y//Nv89/0P/Sf9R/5b/IgDnANkB6gIKBC4FTQZZB0cIDQmjCfkJCwoBCvYJ6wngCdcJzAnBCbYJqwmgCZUJigl/CXQJaQleCVMJRwk8CTAJJQkaCQ4JAgn2COsI3wjUCMgIuwiuCIwIVggSCMgHegcwB+wGsAZ/BlsGRQZABkgGXgaABgcK+QnsCd4JzwnBCbIJowmTCYMJcglhCVAJPgksCRoJCAn1COMI0Ai9CKoIlwiFCHIIXwhOCD4ILwgiCBUICQj+B/IH5wfbB88HwgezB6QHkweAB2sHVAc7ByIHBwfsBtAGtAaYBn0GYwZJBjEGGgYEBvAF3QXLBbkFqAWXBYcFdgVkBVMFQAUtBRkFAwXrBNEEtASWBHYEVgQ1BBQE9APUA7YDmgN/A2gDUwNCAzIDJAMXAwwDAgP5AvAC6ALfAtYCzQLDArgCqwKdAo4CfgJtAlwCSwI5AigCFgIFAvQB5AHVAccBugGuAaUBnQGXAZIBjQGJAYQBfwF5AXIBaQFdAU8BPwEsARgBBAHvANkAwgCrAJQAfABkAE0ANQAdAAUA7v/X/8H/q/+V/4D/a/9X/0X/M/8j/xT/Bf/4/uv+4P7V/sz+xP69/rf+s/6w/q7+rP6q/qn+qf6p/qr+rP6u/rD+s/63/rv+wP7E/sr+z/7V/tz+4v7p/vH++f4A/wj/Dv8V/xv/Iv8y/4j/IgD0AOwBAAMkBEoFZwZwB1oIFgmeCeoJ9AnpCd4J1QnKCb8JtAmpCZ4JlAmJCX4JcwlnCVwJUQlGCToJLwkkCRgJDQkBCfUI6gjeCNMIyAi7CK8IowiVCHMIPQj6B7MHagckB+MGqwZ9Bl0GSwZGBk8GYwYwCiIKFAoFCvcJ6AnZCckJugmqCZkJiAl2CWMJUAk9CSkJFQkBCe0I2AjECLAInQiKCHcIZghWCEgIPAgwCCYIGwgRCAcI/AfxB+QH1gfHB7YHogeNB3YHXgdFByoHEAf0BtkGvQaiBocGbQZUBjwGJQYPBvoF5QXRBb0FqQWWBYIFbgVZBUUFLwUZBQIF6QTOBLAEkARwBE4ELAQKBOkDyQOqA40DcwNbA0YDNAMkAxUDBwP7AvAC5QLbAtECyAK+ArMCqAKcAo8CgQJxAmECUAI+AiwCGgIIAvYB5QHTAcMBswGkAZcBiwGCAXoBdAFvAWsBZwFiAV4BWAFRAUgBPQEvAR4BCwH3AOIAzAC1AJ4AhgBuAFUAPQAkAAsA8//b/8P/rP+W/4D/av9V/0D/LP8a/wn/+f7p/tv+zv7B/rX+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");for(let e=0;e<mr.length;e++)mr[e]=i.charCodeAt(e*2)|i.charCodeAt(e*2+1)<<8}function bh(i,e){let t=Math.max(0,Math.min(256,i+128)),n=Math.max(0,Math.min(256,e+128)),s=Math.min(255,t|0),r=Math.min(255,n|0),o=t-s,a=n-r,c=s+257*r;return((mr[c]*(1-o)+mr[c+1]*o)*(1-a)+(mr[c+257]*(1-o)+mr[c+258]*o)*a)/200}var{sin:Go,cos:af,PI:lf,pow:X0,min:Z0,max:q0}=Math,wr=2*lf,cf=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function hf(i,e=535){let t=cf(e),n=cf(e*319+7747),s=[],r=[],o=v=>new pe(v),a=o(e%2?2840144:2774361),c=o(1718326),l=o(4354403),A=o(5587253),h=o(11257557),f=o(15267067),u=(t()-.5)*.048,g=(t()-.5)*.039,m=(t()-.5)*.023,p=v=>[u*v+m*Go(v*5),v,g*v+m*.45*Go(v*7)],d=(v,y,M)=>{let x=p(y);return x[0]+=Go(v)*M,x[2]+=af(v)*M,x};function B(v,y,M,x,T=x,F=x,U=1){s.push(...v,...y,...M),r.push(x.r*U,x.g*U,x.b*U,T.r*U,T.g*U,T.b*U,F.r*U,F.g*U,F.b*U)}let E=[3,5,8][i];for(let v=0;v<E;v++){let y=v*wr/E,M=(v+1)*wr/E,x=.65+.5*n(),T=d(y,0,.014),F=d(y,.939,.0035),U=d(M,0,.014),k=d(M,.939,.0035);B(T,U,F,A,A,c,x),B(U,k,F,A,c,c,x)}for(let v=0;v<6;v++){let y=v*wr/6,M=(v+1)*wr/6;B(d(y,.139,.098),d(M,.139,.098),p(.994),c,a,c,.78),B(p(1),d(y,.902+.041*n(),.027+n()*.013),d(M,.872+.042*n(),.009),v%2?h:l,a,a,.88)}let w=[6,6,6,6,5,5,5,5,4,4],C=t()*wr;for(let v=0;v<w.length;v++){let y=v/(w.length-1),M=.265+.675*y,x=.199*X0(1-.85*y,.76)*(.97+.07*t());C+=2.38+t()*.55;for(let T=0;T<w[v];T++){let F=C+wr*(T+.22*t())/w[v],U=x*(.72+.41*t()),k=M+(.5-t())*.058+(T%2?1:-1)*.014,P=.43+.34*t()+.28*y,H=(t()-.5)*.36,X=t()<.65+.17*y,O=.68+.49*t()+.17*y,se=.32+.125*t(),R=(V,b,De)=>{let Me=(b+H*V*V)*U,fe=d(F,q0(.016,k+Z0(.052,(De-P*V-.076*Go(V*lf))*U)),V*U);return fe[0]+=af(F)*Me,fe[2]-=Go(F)*Me,fe},ue=R(-.02,0,.089),Fe=R(.99,0,-.04);if(!i){let V=n()<.5?-1:1;B(ue,R(.49,V*se*.81,-.38),Fe,X?h:a,c,X?h:l,O*.78);continue}let Ke=R(.53,0,.028),$e=R(.69,0,-.29);i===2&&B(ue,R(.17,0,-.35),Fe,c,c,a,O);for(let V of[-1,1]){let b=R(.28,V*se*.68,-.12),De=R(.62+.12*n(),V*se,-.22-.105*n());if(B(ue,De,Ke,c,a,a,O),B(Ke,De,Fe,a,l,a,O),i!==2){B(Ke,De,R(.777,V*se*.65,-.31-.17*n()),a,a,l,O*.7);continue}B(ue,b,De,c,a,a,O),B(Ke,$e,De,a,c,a,O),B(Ke,$e,Fe,a,c,l,O);for(let Me=0;Me<4;Me++){let fe=.11+Me*.17+.035*n(),Ee=se*(1.12-.64*fe),Xe=O*(.62+.59*n()),we=R(fe,V*.035,0),We=R(fe+.141,V*Ee*.76,-.111),wt=R(fe+.22+n()*.084,V*Ee,-.26-.19*n());B(we,We,wt,c,a,l,Xe),B(We,R(fe+.29,V*Ee*.63,-.19),wt,a,a,l,Xe),B(We,R(fe+.18,V*Ee*.62,-.09),R(fe+.26,V*Ee*1.17,-.3-.17*n()),a,a,l,Xe*.95)}}if(!X)continue;let Oe=O*(.94+.21*n()),z=R(.39,0,.137),j=R(.808+.133*n(),0,.015),ve=R(.55,-se*(.655+.24*n()),-.097),Ie=R(.56,se*(.65+.24*n()),-.064);if(i===1){B(z,ve,j,f,h,f,Oe),B(z,j,Ie,f,f,h,Oe),T%2&&B(ve,z,R(.15,0,.061),h,f,h,Oe);continue}let ze=[R(.04,0,.106),R(.204,-se*.58,.012),ve,R(.746,-se*.46,-.049),j,R(.823,se*.34,-.069),Ie,R(.291,se*.66,.004)];for(let V=0;V<ze.length;V++){let b=ze[V],De=ze[(V+1)%ze.length];B(z,b,De,f,h,h,Oe)}for(let V of[-1,1]){let b=.22+.34*n(),De=R(b+.23,V*se*.89,-.132),Me=R(b+.084,V*se*.5,.038);B(R(b-.1,0,.085),Me,De,f,f,h,Oe),B(Me,R(b+.28,V*se*.4,-.07),De,f,h,h,Oe)}}}let Q=new qe;return Q.setAttribute("position",new Le(s,3)),Q.setAttribute("color",new Le(r,3)),Q.computeVertexNormals(),Q.computeBoundingSphere(),Q}var{sin:Bs,cos:uf,floor:Af,min:ko,max:Th,abs:Nt,hypot:ff,atan2:_h,PI:df,exp:Zx}=Math,Ei=2*df,xi=(i=1901)=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,j0=i=>ko(1,Th(0,i)),ws=(i,e,t)=>i+(e-i)*t;function Bn(i,e,t){let n=j0((t-i)/(e-i));return n*n*(3-2*n)}var qc=Float32Array.from({length:65536},xi(145));function Ht(i,e){let t=Af(i),n=Af(e),s=i-t,r=e-n;s*=s*(3-2*s),r*=r*(3-2*r);let o=t+n*256;return ws(ws(qc[o&65535],qc[o+1&65535],s),ws(qc[o+256&65535],qc[o+257&65535],s),r)-.5}function Er(i){return 1+(.041*Bs(5*i)+.033*Bs(8*i+1.3)+.023*Bs(13*i+.4)+.012*Bs(23*i))*Bn(.04,.8,Nt(Math.sin(i)))}function Mi(i,e){return ff(i/30,e/20)/Er(_h(i/30,e/20))}function vt(i,e){let t=Mi(i,e),n=bh(i,e);if(t>1.59)return n;let s=Ht(i*.57,e*.57)*.105+.24*Ht(i*.21,e*.21)+.052*Ht(i*1.45,e*1.45);if(t<1)return Th(-4.3,(t-1)*5.9)+s*2*Bn(1,.82,t);let r=.19*Bn(1,1.055,t)+.26*Bn(1,1.28,t)+s*Bn(1,1.06,t);return ws(r,Th(n,.29),Bn(1.02,1.5,t))+ko(0,n-.29)*Bn(1.46,1.59,t)}function Ci(i){let e=new Eo().load("./assets/"+i+".png");return e.wrapS=e.wrapT=Xs,e.anisotropy=2,e}function Cr(i,e){let t=e.isColor?e:new pe(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,3*r);return i.setAttribute("color",new Dt(s,3)),i}function Es(i,e,t,n=!0){let s=new it(e,t);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function $0(i){let e=[],t=[],n=[],s=[],r=[0];for(let B=0;B<132;)B+=B<34?.625:B<62?1.28:3.6,r.push(B),r.unshift(-B);let o=r.length,a=new pe(15135485),c=new pe(1399141),l=new pe(7574152),A=new pe(10798800),h=new pe(12242397),f=new pe;for(let B=0;B<o;B++)for(let E=0;E<o;E++){let w=r[E],C=r[B],Q=Mi(w,C),v=vt(w,C);E*B&&E<o-1&&B<o-1&&Nt(Q-1)>.065&&Nt(w)<32&&Nt(C)<32&&(w+=Ht(w*4+5,C*3)*.18,C+=Ht(w*3,C*4)*.18,v=vt(w,C)),e.push(w,v,C),t.push(w*.24,C*.24);let y=Ht(w*1.7,C*1.7)*.14+Ht(w*.28,C*.28)*.15,M=Bn(1.72,.68,Nt(w-(3.8+Bs(.27*C)*.95)*Bn(21,35,C)))*Bn(20,22,C)*Bn(45,41,C);v<0&&Q<1?f.copy(c).lerp(l,Bn(-1.9,0,v)).multiplyScalar(.83+y*4):f.copy(A).lerp(a,Bn(.01,.26,v)).lerp(h,M*.48).multiplyScalar(.89+y),n.push(f.r,f.g,f.b);let x=E+B*o;E&&B&&s.push(x-o-1,x-1,x,x-o-1,x,x-o)}let u=new qe;for(let[B,E,w]of[["position",e,3],["color",n,3],["uv",t,2]])u.setAttribute(B,new Le(E,w));u.setIndex(s),u.computeVertexNormals();let g=new Hn({vertexColors:!0,normalMap:Ci("snow"),normalScale:new Re(.38,.38)}),m=Ci("granite");g.onBeforeCompile=B=>{B.uniforms.cliffMap={value:m},B.vertexShader=`varying vec3 cliffPoint;varying float grade;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cliffPoint=position;grade=normal.y;`),B.fragmentShader=`uniform sampler2D cliffMap;varying vec3 cliffPoint;varying float grade;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(grade<.89 && cliffPoint.x>38.){
   vec2 uv=vec2(cliffPoint.z-.29*cliffPoint.y,cliffPoint.y)*.089;
   vec4 grain=texture2D(cliffMap,uv);
   float rock=(1.-smoothstep(.56,.855,grade+.67*(grain.a-.51)))*smoothstep(38.,46.,cliffPoint.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.132,.165)*(.32+grain.a),rock);
  }`)};let p=[],d=54;for(let B=0;B<o-1;B+=d)for(let E=0;E<o-1;E+=d){let w=new qe,C=[];for(let y=B;y<ko(B+d,o-1);y++)for(let M=E;M<ko(E+d,o-1);M++){let x=M+y*o;C.push(x,x+o,x+o+1,x,x+o+1,x+1)}for(let y in u.attributes)w.setAttribute(y,u.attributes[y]);w.setIndex(C);let Q=new pn,v=new _;for(let y of C)Q.expandByPoint(v.fromBufferAttribute(u.attributes.position,y));w.userData.terrainBounds=Q,w.boundingSphere=Q.getBoundingSphere(new _t),p.push(Es(i,w,g,!1))}return p}var jc=[];function ew(i){let e=[],t=[],n=xi(901);for(let r=0;r<250;r++){let o=n()*Ei,a=.94+.26*n(),c=.13+2.1*n()**3;r<62&&(o=(r%2?1:-1)*(.36+n()*.38),c*=.58);let l=30*Bs(o)*Er(o)*a,A=20*uf(o)*Er(o)*a;if(Nt(l)<3.6&&A>0||l<-18&&l>-26&&A<-12&&A>-21)continue;let h=vt(l,A)-.12,f=c*(.31+.64*n()),u=c*(.5+.75*n()),g=new go(1,0),m=g.attributes.position,p=n()*7;for(let B=0;B<m.count;B++){let E=m.getX(B),w=m.getY(B),C=m.getZ(B);m.setXYZ(B,E+.19*w,ko(.71+.15*E,w)+.16*Ht(E*5+p,C*7),C+.18*E)}g=rf(g,df*.142),g.scale(c,f,u),g.rotateY(p),g.translate(l,h,A);let d=new pe([5592162,4475223,3751494,6972772,4739422][r%5]).multiplyScalar(.62+n()*.6);if(e.push(Cr(g,d)),c>.7&&h>-.34&&jc.push([l,A,c*.72]),c>.46&&n()<.82&&h+f*.68>0){let B=new xn(1,9,5),E=B.attributes.position;for(let w=0;w<E.count;w++){let C=E.getX(w),Q=E.getY(w),v=E.getZ(w);E.setXYZ(w,.14+.86*C,.58+Q*.29+.12*C+Ht(C*3+p,v*3)*.11,v*.83)}B.computeVertexNormals(),B.scale(c,f,u),B.rotateY(p),B.translate(l,h,A),t.push(B)}}let s=Ci("granite");Es(i,ti(e),new rn({vertexColors:!0,roughness:.87,normalMap:s,normalScale:new Re(1.8,1.8)})),Es(i,ti(t),new Hn({color:15003640}))}function tw(i){let e=xi(307),t=[],n=[],s=new Hn({vertexColors:!0,side:St}),r=(w,C,Q,v=!1)=>{if(Mi(w,C)<1.1||w>-26&&w<-18&&C<-12&&C>-21||Nt(w)<7&&C>16&&C<61)return;let y=vt(w,C),M=new ct().makeRotationY(e()*Ei);M.scale(new _(Q,Q,Q)).setPosition(w,y-.18,C);let x=e()<.56?0:1;!v&&Math.abs(w)<7&&C>=61&&C<74||(t.push({x:w,z:C,y,h:Q,a:M,k:x,level:-1}),jc.push([w,C,.021*Q]))};for(let[w,C,Q]of of)r(w,C,Q*9.7,!0);for(let w=0;w<720;w++){let C=e()*Ei,Q=1.19+e()**1.37*4.35,v=30*Bs(C)*Q,y=20*uf(C)*Q;Nt(v)>121||Nt(y)>120||y<0&&Nt(v)<13&&Q<2.1||Nt(v)>40&&Nt(v)<75&&v>0&&bh(v,y)>10||t.some(M=>(M.x-v)**2+(M.z-y)**2<6.8)||r(v,y,(4.5+9*e())*ws(.53,1,Bn(1.22,2,Q)))}for(let w=0;w<134;w++){let C=-104+153*e(),Q=43-.27*C+e()*13,v=vt(Q,C);v>7&&(vt(Q+1,C)-vt(Q-1,C)>1.2||v<13)&&r(Q,C,4.5+6*e())}for(let w=0;w<6;w++){let C=new kn(hf(w>>1,535+w%2),s,t.length);C.frustumCulled=!1,C.castShadow=w>=2,C.receiveShadow=!0,i.add(C),n.push(C)}let o=new ki,a=new ct,c=new _t,l=new _,A=new lt,h=new ct,f=i.children.filter(w=>w.geometry?.userData.terrainBounds),u=1e6,g=1e6,m=0,p=-1,d=-1,B=!1;function E(w,C,Q,v,y){if(y<48)return!1;let M=(v.x-w)/y,x=(v.z-Q)/y;for(let T=10;T<y-8;T+=4){let F=C+(v.y+v.h*1.1-C)*T/y+1.4,U=w+M*T,k=Q+x*T;if(vt(U,k)<F)continue;let P=1.25+.23*v.h*T/y;if(vt(U+x*P,k-M*P)>F&&vt(U-x*P,k+M*P)>F)return!0}return!1}return function(C,Q=!1,v=!1,y=null){let{x:M,z:x,y:T}=C.position;if(y){o.setFromProjectionMatrix(a.multiplyMatrices(y,C.matrixWorldInverse));for(let P of f)P.visible=o.intersectsBox(P.geometry.userData.terrainBounds)}else if(B||v)for(let P of f)P.visible=!0;let F=v||Nt(M-u)+Nt(x-g)+Nt(T-m)>=.42||d!==v;if(!F&&Nt(A.dot(C.quaternion))>Math.cos(.085/2)&&p===Q&&B===!!y&&(!y||h.equals(y)))return;l.set(0,0,-1).applyQuaternion(C.quaternion);let U=_h(l.x,l.z);B=!!y,y&&h.copy(y),u=M,g=x,m=T,A.copy(C.quaternion),p=Q,d=v;for(let P of n)P.count=0;let k=0;for(let P of t){let H=P.x-M,X=P.z-x,O=ff(H,X);if(!v&&O>13&&Math.abs(l.y)<.78&&Math.cos(_h(H,X)-U)<(Q?-.04:.12))continue;if((F||P.fromX===void 0||Nt(P.fromX-M)+Nt(P.fromZ-x)>.7)&&(P.hidden=E(M,T,x,P,O),P.fromX=M,P.fromZ=x),P.hidden){k++;continue}let se=O/P.h*(Q?1.54:1.12),R=se<(P.level===2?3.45:3.03)?2:se<(P.level>=1?8.1:7.22)?1:0;if(P.level=R,y&&(c.center.set(P.x,P.y+.48*P.h-.18,P.z),c.radius=.65*P.h+.5+.09*(O+Nt(T-c.center.y)),!o.intersectsSphere(c)))continue;let ue=n[R*2+P.k];ue.setMatrixAt(ue.count++,P.a)}for(let P of n)P.instanceMatrix.needsUpdate=!0,P.visible=!!P.count;i.userData.forest={culled:k,trees:t.length,lod:n.map(P=>P.count)}}}function gf(i){return $0(i),ew(i),tw(i)}var{sin:_n,cos:xr,abs:Fh,max:nw,min:nM,exp:iM,pow:iw,PI:sw,floor:pf}=Math,rw=new _(-.48,.292,-1).normalize();function ow(i,e){let t=(s,r,o)=>o*Math.exp(-Math.pow(Math.abs((i-s)/r),1.23)),n=.154+.06*_n(7*i+e)+.035*xr(20*i-1.2*e)+.04*_n(i*5+e);return e?e===1?n*.72+t(.2,.26,.29)+t(.52,.13,.145)+t(-.95,.17,.24)+t(-.14,.12,.105)+.15*Fh(_n(i))*Fh(_n(i*4)):.1+n*.78+t(.09,.105,.21)+t(-.22,.16,.14)+t(-.86,.26,.23)+t(.68,.17,.245)+.125*_n(4*i+.8)**2:.088+.02*xr(17*i)+.035*_n(i*9)+t(.85,.38,.22)+t(-1,.41,.125)}function aw(i,e,t){let n=[448,896,640][e],s=[12,27,17][e],r=[164,330,580][e],o=[],a=[];for(let A=0;A<=s;A++)for(let h=0;h<=n;h++){let f=A/s,u=(h/n-.5)*Ei,g=_n(u),m=-xr(u),p=g*14+e*18,d=m*14+f*2,B=Fh(Ht(p*2,d*2)+.51*Ht(p*6,d*6))+.36*Ht(p*13,d*13),E=ow(u,e)+.085*Ht(18*g+2*e,m*18)+.048*Ht(g*47+e,m*47)+.028*Ht(g*118,m*118),w=r*(.73+.29*f+Ht(p*.53,d*.53)*.17+.069*B),C=r*(ws(-.079,E,iw(f,1.18))+.084*_n(f*sw)*B+.012*Ht(p*16,d*15));o.push(w*g,C,w*m);let Q=h+A*(n+1);A&&h&&a.push(Q-n-2,Q-n-1,Q,Q-n-2,Q,Q-1)}let c=new qe;c.setAttribute("position",new Le(o,3)),c.setIndex(a),c.computeVertexNormals();let l=new yt({uniforms:{dark:t,layer:{value:e},dep:{value:r},tex:{value:Ci("granite")}},vertexShader:`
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
 }`});for(let A=0;A<12;A++){let h=new qe,f=[],u=new pn,g=new _;for(let p=0;p<s;p++)for(let d=pf(n*A/12);d<pf(n*(A+1)/12);d++){let B=d+(n+1)*p;f.push(B,B+1,B+n+2,B,B+n+2,B+n+1),u.expandByPoint(g.fromBufferAttribute(c.attributes.position,B)),u.expandByPoint(g.fromBufferAttribute(c.attributes.position,B+n+2)),u.expandByPoint(g.fromBufferAttribute(c.attributes.position,B+1)),u.expandByPoint(g.fromBufferAttribute(c.attributes.position,B+n+1))}h.setAttribute("position",c.attributes.position),h.setAttribute("normal",c.attributes.normal),h.userData.terrainBounds=u,h.setIndex(f),h.boundingSphere=u.expandByScalar(3).getBoundingSphere(new _t);let m=new it(h,l);m.renderOrder=1+e,i.add(m)}}function mf(i){let e={value:0},t={value:0};i.background=new pe(16768958),i.fog=new so(12768742,.0069);let n=new it(new xn(990,36,24),new yt({side:qt,depthWrite:!1,uniforms:{dark:e,clock:t,sun:{value:rw},noiseMap:{value:Ci("granite")}},vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 sun;uniform sampler2D noiseMap;uniform float dark,clock;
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
 }`}));n.renderOrder=8,n.frustumCulled=!1,i.add(n);let s=new xo(16775411,9023444,1.87);i.add(s);let r=new Qo(16765854,2.23);r.position.set(-74,45,-61),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:57,bottom:-57,near:2,far:209}),r.shadow.normalBias=.046,r.shadow.bias=-24e-5,r.shadow.radius=1.45,r.shadow.camera.updateProjectionMatrix(),i.add(r,r.target);for(let A=0;A<3;A++)aw(i,A,e);let o=xi(829),a=[],c=[];for(let A=0;A<4600;A++){let h=o()*Ei,f=97+o()*129,u=_n(h)*f,g=-xr(h)*f,m=vt(u,g)*.6+nw(0,(f-120)*(.05+.098*_n(h*7+1.2)))+Ht(u*.04,g*.04)*6-.4;if(f<125&&vt(u,g)<1||u>40&&vt(u,g)>11&&f<137)continue;let p=4+o()*14,d=.145*p,B=new pe(A%3?2377813:5467509).multiplyScalar(.62+o()*.7);a.push(u-xr(h)*d,m-6,g-_n(h)*d,u+xr(h)*d,m-6,g+_n(h)*d,u,m+p,g);for(let E=0;E<3;E++)c.push(B.r,B.g,B.b)}let l=new qe;return l.setAttribute("position",new Le(a,3)),l.setAttribute("color",new Le(c,3)),i.add(new it(l,new Gn({side:St,vertexColors:!0}))),{clock:t,dark:e,change(A){e.value=A?1:0,i.fog.color.set(A?2639974:12768742),s.color.set(A?11323903:16775411),s.intensity=A?.86:1.87,s.groundColor.set(A?4548236:9023444),r.color.set(A?7976956:16765854),r.intensity=A?1.14:2.23}}}function Bf(i){let e=xi(129),t=[],n=[];for(let a=0;a<430;a++)t.push((e()-.5)*62,e()*19,(e()-.5)*62),n.push(.55+e()*.95);let s=new qe;s.setAttribute("position",new Le(t,3)),s.setAttribute("size",new Le(n,1));let r=new yt({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
 attribute float size;uniform float time; varying float a;
 void main(){vec3 p=position;
 p.x=mod(p.x+time*.51+sin(time*.55+p.z)*.6-cameraPosition.x+31.,62.)-31.+cameraPosition.x;
 p.y=mod(p.y-time*size*.74,19.)+.12;
 p.z=mod(p.z+time*.14-cameraPosition.z+31.,62.)-31.+cameraPosition.z;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(size*22./max(1.,-mv.z),1.,5.);a=smoothstep(.45,3.,-mv.z)*(.64-.008*abs(mv.z));}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.98,.92,a*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));}"}),o=new lo(s,r);return o.frustumCulled=!1,o.renderOrder=5,i.add(o),(a,c)=>{r.uniforms.time.value=a,s.setDrawRange(0,c?180:430)}}var cw=`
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
`;function lw(){let i=new Hn({vertexColors:!0,side:St});i.name="Turna \xB7 ceviz, kar ve \u0131\u015F\u0131kl\u0131 pencereler";let e=`varying vec3 vCabinPoint; varying vec3 vCabinInfo;
`;return i.onBeforeCompile=t=>{t.vertexShader=e+`attribute vec3 cabin;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCabinPoint=position;vCabinInfo=cabin;`),t.fragmentShader=e+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+cw)},i.customProgramCacheKey=()=>"turna-winter-1",i}function hw(i,e,t,n,s){let a=(c,l,A,h,f,u,g)=>{let m=i.length/3,p=127/Math.hypot(h,f,u);return i.push(c,l,A),e.push(Math.round(h*p),Math.round(f*p),Math.round(u*p)),t.push(Math.round(g*.92),Math.round(g*.975),g),n.push(6,0,0),m};for(let c of[-1,1])for(let l of[-1,1]){let A;for(let h=0;h<=24;h++){let f=h/24,u=5.87*f,g=5.76-.54*u,m=.026*Math.sin(25*f+l)+.019*Math.cos(41*f+c),p=[a(c*u,g+.565,l*6.76,.54*c,1,0,255),a(c*u,g+.541+m,l*6.94,.54*c,.92,l*.75,253),a(c*u,g+.41+m,l*(7+m),.54*c,.3,l,242),a(c*u,g+.245+m*2,l*6.87,.54*c,-1,l,225)];if(A)for(let C=0;C<3;C++){let Q=A[C],v=p[C],y=p[C+1],M=A[C+1];c*l===1?s.push(Q,M,v,M,y,v):s.push(Q,v,M,v,y,M)}if(A=p,h<2||h===24||Math.sin(12.3*h+l*c)<.03)continue;let d=.028+.025*Math.sin(h*1.7)**2,B=.2+.26*Math.sin(h*7.4)**2,E=i.length/3;for(let C=0;C<5;C++){let Q=C*Math.PI*.4,v=Math.cos(Q),y=Math.sin(Q);a(c*u+d*v,g+.34+m,l*6.93+d*y,v,-.12,y,247)}let w=a(c*u,g+.34+m-B,l*6.93,0,-1,0,190);for(let C=0;C<5;C++)s.push(E+C,E+(C+1)%5,w)}}}function wf(i,e,t,n,s){let r=new DataView(i,e,t*16),o=[],a=[],c=[],l=[],A=new pe;for(let g=0;g<t;g++){let m=g*16,p=r.getUint8(m+12);for(let w=0;w<3;w++)o.push(r.getInt16(m+2*w,!0)*5e-4),a.push(r.getInt8(m+6+w));let d=r.getUint8(m+9),B=r.getUint8(m+10),E=r.getUint8(m+11);l.push(p,p===1?d/255:0,p===1?B/255:0),A.setRGB(d/255,B/255,E/255,Wt),c.push(Math.round(A.r*255),Math.round(A.g*255),Math.round(A.b*255))}let h=Array.from(new Uint16Array(i,e+t*16,n));s&&hw(o,a,c,l,h);let f=new qe;if(f.setIndex(h),f.setAttribute("position",new Le(o,3)),f.setAttribute("normal",new $r(a,3,!0)),f.setAttribute("color",new ls(c,3,!0)),f.setAttribute("cabin",new Le(l,3)),f.computeBoundingSphere(),!s)return f;let u=new qe;for(let[g,m]of Object.entries(f.attributes))u.setAttribute(g,m);return u.setIndex(f.index),u.boundingSphere=f.boundingSphere.clone(),u.setDrawRange(0,s),[f,u]}async function Ef(i){let e=await fetch("./assets/turna-lodge.bin");if(!e.ok)throw Error("Turna Kona\u011F\u0131 y\xFCklenemedi ("+e.status+")");let t=await e.arrayBuffer(),[n,s,r,o,a,c]=new Uint32Array(t,0,6),l=24+s*16+r*2;if(n!==827081812||l+a*16+c*2!==t.byteLength)throw Error("Ge\xE7ersiz Turna modeli");let[A,h]=wf(t,24,s,r,o),f=wf(t,l,a,c,0),u=new Pt,g=new ao,m=lw();u.name=Br.name,u.position.set(Br.x,Br.y,Br.z);for(let[p,d]of[[A,0],[h,54],[f,96]]){let B=new it(p,m);B.name=Br.name+" \xB7 "+d,B.receiveShadow=!0,B.castShadow=!0,B.matrixAutoUpdate=!1,B.visible=!d,g.addLevel(B,d,.09)}return u.add(g),i.add(u),u}function xf(i){let e=new Pt,t=new Pt;return e.name="Tek ki\u015Filik iskele",t.name="Alt\u0131 ki\u015Filik T iskele",t.visible=!1,i.add(e,t),Cf(e,!1),Aw(i),n=>{n&&!t.children.length&&Cf(t,!0),e.visible=!n,t.visible=!!n}}function Cf(i,e){let t=[],n=[],s=xi(550),r=(h,f,u,g,m,p,d,B=0)=>{let E=new Xn(g,m,p);E.rotateY(B),E.translate(h,f,u),t.push(Cr(E,d))},o=(h,f,u,g,m,p,d,B=16)=>{let E=new gi(g,m,p,B);E.translate(h,f,u),n.push(Cr(E,d))};if(e){for(let h=0;h<39;h++){let f=13.27+h*.244,u=.543+(s()-.5)*.004,g=h<16;for(let m=0;m<(g?6:1);m++){let p=g?-7.5+3*m:0,d=g?2.992:3.5;r(p,u,f,d,.112,.233,new pe(11433552).multiplyScalar(.68+s()*.42));for(let B of[-1,1])if(o(p+B*(d*.5-.13),u+.056,f,.014,.014,.005,4206375,5),!g||Math.abs(p+B*1.5)>8.9){let E=.042+s()*.115;r(p+B*(d-E)/2,u+.061,f,E,.018+s()*.021,.205,16186623)}}}for(let h of[-1,1]){r(h*1.39,.395,19.87,.18,.19,5.62,5848369);for(let f=0;f<3;f++)r(h*(1.5+f*3),.414,15.1,.18,.15,3.89,6307372)}for(let h of[13.32,16.82]){r(0,.372,h,17.97,.205,.22,6635309);for(let f=-2;f<=2;f++){let u=3*f,g=vt(u,h)-.28;o(u,(.5+g)/2,h,.115,.146,.5-g,5257001,10)}}for(let h=-2;h<=2;h++){r(3*h,.6,14.56,.033,.009,2.77,13148521);for(let f of[-1,1])r(3*h+.065*f,.6,15.92,.127,.009,.032,13148521)}for(let h of[-1,1]){let f=[[8.82,13.36],[8.82,15.1],[8.82,16.86],[6.04,16.86],[3.62,16.86],[1.64,16.86],[1.64,19.39],[1.64,21.82]];for(let u=0;u<f.length;u++){let g=h*f[u][0],m=f[u][1],p=vt(g,m)-.38;o(g,(1.115+p)/2,m,.109,.139,1.115-p,6767405,10);for(let d=0;d<3;d++)o(g,.793+.036*d,m,.12,.12,.035,12885093,9);if(o(g,1.125,m,.119,.135,.063,16186108,10),!u||u===7){o(g,1.213,m,.091,.119,.12,2636102,8),o(g,1.354,m,.078,.086,.209,16756795,8),o(g,1.497,m,.032,.14,.107,2636102,8);for(let d of[-1,1])for(let B of[-1,1])o(g+.061*d,1.344,m+.061*B,.009,.009,.22,3485477,5)}if(u){let d=h*f[u-1][0],B=f[u-1][1],E=new Oi(new _(g,.85,m),new _((g+d)/2,.53,(m+B)/2),new _(d,.85,B));n.push(Cr(new Yi(E,8,.022,5),13148787))}}}}else{for(let h=0;h<39;h++){let f=13.27+h*.244,u=.54+.006*(s()-.5);r(.02*(s()-.5),u,f,3.5+s()*.042,.112,.233,new pe(11302482).multiplyScalar(.59+s()*.5),.001*(s()-.5));for(let g of[-1,1]){o(g*1.408,u+.057,f,.018,.02,.004,3419432,6);let m=.08+s()*.37;r(g*(1.75-m/2),u+.056,f,m,.028+s()*.034,.208,16119541)}}for(let h of[-1,1]){r(1.39*h,.398,17.91,.19,.192,9.54,5387048);for(let f=0;f<4;f++){let u=h*1.64,g=13.36+f*2.82;o(u,-.66,g,.121,.142,3.5,6374449);for(let m=0;m<4;m++)o(u,.78+.033*m,g,.135,.135,.03,12491365);if(o(u,1.108,g,.127,.14,.062,16382719),!f||f===3){o(u,1.186,g,.097,.115,.12,2897728),o(u,1.348,g,.078,.086,.215,16756795,8),o(u,1.501,g,.025,.14,.11,3160133,8);for(let m of[-1,1])for(let p of[-1,1])o(u+.061*m,1.344,g+.061*p,.009,.009,.22,3485477,5)}}for(let f=0;f<3;f++){let u=h*1.64,g=13.36+f*2.82,m=new Oi(new _(u,.84,g),new _(u,.45,g+1.41),new _(u,.84,g+2.82));n.push(Cr(new Yi(m,12,.024,6),12097644))}}}let a=new rn({vertexColors:!0,normalMap:Ci("timber"),normalScale:new Re(.7,.7),roughness:.78});a.customProgramCacheKey=()=>e?"pier-six":"pier-solo",a.normalMap.repeat.set(1.4,.36),a.onBeforeCompile=h=>{h.vertexShader=`varying vec2 deck;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
deck=position.xz;`),h.fragmentShader=`varying vec2 deck;
`+h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  diffuseColor.rgb*=.67+.63*texture2D(normalMap,vNormalMapUv).a;
  vec2 dv=vec2(abs(deck.x)-${e?"(deck.y<17.59?8.82:1.64)":"1.64"},abs(deck.y-17.59)-4.23);
  totalEmissiveRadiance+=vec3(.36,.113,.023)*exp(-1.9*dot(dv,dv));`)},Es(i,ti(t),a);let c=new rn({vertexColors:!0,roughness:.76});c.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vColor.r>.94&&vColor.g<.52)totalEmissiveRadiance+=vec3(1.36,.59,.12);`)},Es(i,ti(n),c);let l=new yt({depthWrite:!1,transparent:!0,blending:So,vertexShader:`
 varying vec2 coord;void main(){coord=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;p.z+=.135;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 coord;void main(){float d=dot(coord,coord);gl_FragColor=vec4(1.,.64,.22,.47*exp(-6.4*d));}"}),A=new Nn(.86,.86);for(let h of[-1,1])for(let f of[13.36,21.82]){let u=new it(A,l);u.position.set((e&&f<14?8.82:1.64)*h,1.34,f),u.renderOrder=4,i.add(u)}}function Aw(i){let e=xi(550);for(let r=0;r<351;r++)e();let t=[],n=[];for(let r=0;r<44;r++){let o=Ei*e();if(!(Math.abs(Math.sin(o))<.115))for(let a=0;a<16;a++){let c=o+.08*e(),l=Er(c)*(.962+.09*e()),A=30*Math.sin(c)*l,h=20*Math.cos(c)*l,f=vt(A,h)-.14,u=f+.45+e()*.68,g=e()*.29-.13;t.push(A-.016,f,h,A+.016,f,h,A+g,u,h+.12),n.push(.22,.085,.023,.25,.15,.06,.68,.41,.19),e()<.38&&(t.push(A+g-.028,u-.17,h+.1,A+g+.028,u-.16,h+.1,A+g,u+.06,h+.14),n.push(.155,.074,.039,.28,.102,.037,.72,.42,.19))}}let s=new qe;s.setAttribute("position",new Le(t,3)),s.setAttribute("color",new Le(n,3)),Es(i,s,new Gn({vertexColors:!0,side:St}),!1)}function Rh(i,e,t,n){let s=n||new ir(t?384:768,{generateMipmaps:!0,minFilter:qn}),r=new nr(.075,1400,s);return r.position.set(0,.095,12.9),r.update(i,e),s}function Mf(i,e,t){let n=[0,0,0],s=[],r=[0],o=192;for(let u=1;u<=37;u++)for(let g=0;g<o;g++){let m=Ei*g/o,p=u/36,d=Er(m)*p;n.push(Math.sin(m)*30*d,0,Math.cos(m)*20*d),r.push(p);let B=(u-1)*o+1+g,E=(u-1)*o+1+(g+1)%o;u===1?s.push(0,B,E):s.push(B-o,B,E,E,E-o,B-o)}let a=new qe;a.setAttribute("position",new Le(n,3)),a.setAttribute("rad",new Le(r,1)),a.setIndex(s);let c=Array.from({length:5},()=>new Mt(0,0,-999,0)),l=0,A={dark:t,waterMap:{value:Ci("water")},refl:{value:e.texture},time:{value:0},hits:{value:c}},h=new yt({uniforms:A,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),f=new it(a,h);return f.renderOrder=1,i.add(f),{tick(u){A.time.value=u},splash(u,g,m=.68){Number.isFinite(u+g)&&c[l++%5].set(u,g,A.time.value,m)}}}var{PI:Ph,sin:Cs,cos:Mr,min:xs,max:Qr,abs:Qf,sqrt:uw}=Math,$c=Ph*2,el=new pe,Df=i=>Qr(0,xs(1,i)),fw=(i,e,t)=>i+(e-i)*t,tl=(i,e,t)=>i.map((n,s)=>fw(n,e[s],t)),Ms=class{constructor(){this.p=[],this.c=[],this.i=[],this.tags=[],this.tag=0}vertex(e,t,n,s,r=1,o=0){let a=typeof s=="number"?el.setHex(s):s;return this.p.push(e,t,n),this.c.push(a.r*r,a.g*r,a.b*r),this.tags.push(this.tag,o),this.p.length/3-1}patch(e,t,n,s=!0){let r=this.p.length/3,o=t+(s?0:1);for(let a=0;a<=e;a++)for(let c=0;c<o;c++)if(n(a/e,c/t,a,c),a&&c<t){let l=r+(a-1)*o+c,A=l+o,h=(c+1)%o-c;this.i.push(l,A,A+h,l,A+h,l+h)}}oval(e,t,n,s,r,o,a,c=10,l=6,A=0){this.patch(l,c,(h,f)=>{let u=(h-.5)*(Ph-.002),g=$c*f,m=Mr(u),p=s*Cs(u),d=r*m*Cs(g);this.vertex(e+p*Mr(A)-d*Cs(A),t+d*Mr(A)+p*Cs(A),n+o*m*Mr(g),a)})}tube(e,t,n=6){let s=new _,r=new _,o=new _;this.patch(e.length-1,n,(a,c,l,A)=>{if(A===0){let B=e[Qr(0,l-1)],E=e[xs(e.length-1,l+1)];s.set(E[0]-B[0],E[1]-B[1],E[2]-B[2]).normalize(),l||o.set(0,Qf(s.z)>.92?1:0,Qf(s.z)>.92?0:1),r.crossVectors(o,s).normalize(),o.crossVectors(s,r)}let[h,f,u,g,m=g]=e[l],p=Cs(c*$c)*g,d=Mr(c*$c)*m;this.vertex(h+p*r.x+d*o.x,f+p*r.y+d*o.y,u+p*r.z+d*o.z,typeof t=="function"?t(a,c,l):t)})}build(e=1){let t=new qe;return t.setAttribute("position",new Le(this.p,3)),t.setAttribute("color",new Le(this.c,3)),t.setAttribute("anatomy",new Le(this.tags,2)),t.setIndex(this.i),t.scale(e,e,e),t.computeVertexNormals(),t.computeBoundingSphere(),t}},yf=[[-201,4,1,1],[-194,4,14,6],[-180,4,17,7],[-156,4,19,10],[-131,4,24,13],[-100,3,32,17],[-63,2,40,22],[-25,1,48,26],[20,1,54,30],[69,0,56,32],[108,0,54,32],[143,0,50,30],[161,0,46,29],[177,1,42,27],[197,2,36,23],[216,2,30,20],[235,1,22,16],[248,1,16,12],[257,2,9,8],[260,3,.5,.6]];function Uh(i,e,t){return yf.map(([n,s,r,o],a)=>a<i.length?[n,e[a]??s,i[a],o*t]:[n,s,r,o])}var nl={rainbow:{kind:0,body:yf,colors:[16051685,14936281,12901588,12895680,14125189,13194602,12482181,9545893,7443074,5601123,3231049]},brown:{kind:1,body:Uh([1,16,20,23,28,36,44,52,59,62,60,55,49,43,37],[4,4,4,4,4,4,4,4,4,3,2,2,1],1.09),colors:[16774355,16768928,15318378,14198354,13014342,12882760,12355394,10709554,8148013,5520165,3681570]},char:{kind:2,body:Uh([1,12,14,16,20,28,37,45,50,52,51,48,45,41],[4,4,4,4,4,3,2,1,0,-1,-1],.94),colors:[16759416,16410413,14632227,12735547,9787226,6445413,4872807,3691873,2902866,2177346,1452344]},perch:{kind:3,body:Uh([1,15,19,23,30,42,55,68,78,83,80,69,61,53,44,34],[5,5,5,5,5,5,6,8,11,13,12,10,8,6,4,3],1.12),colors:[16773074,15456411,14007644,12364881,10723403,9738055,8884803,7701311,5795122,4149803,2439469]}},dw=[-1,-.71,-.41,-.23,-.1,.03,.14,.31,.57,.81,1];for(let i of Object.values(nl))i.palette=i.colors.map((e,t)=>[dw[t],new pe(e)]);function gw(i,e){let t=xs(i.length-2,Math.floor(e)),n=e-t,s=i[t],r=i[t+1],o=i[Qr(t-1,0)],a=i[xs(i.length-1,t+2)];return s.map((c,l)=>{let A=c-o[l],h=r[l]-c,f=a[l]-r[l],u=h*A>0?2*h*A/(h+A):0,g=h*f>0?2*h*f/(h+f):0;return c+n*(u+n*(3*h-2*u-g+n*(u+g-2*h)))})}function vf(i,e,t){let n=0;for(;n<i.length-2&&e>i[n+1][0];)n++;let[s,r,o,a]=tl(i[n],i[n+1],Df((e-i[n][0])/(i[n+1][0]-i[n][0])));return a*uw(Qr(0,1-((t-r)/o)**2))}function pw(i,e,t){let n=1;for(;n<i.length-1&&e>i[n][0];)n++;let[s,r]=i[n-1],[o,a]=i[n];if(el.copy(r).lerp(a,(e-s)/(o-s)),t>153){let c=Df((t-153)*.015);el.lerp(new pe(e>.5?5399380:e>-.5?10912110:14668982),c*.65)}return el}function Lh(i,e="rainbow"){let{body:t,palette:n}=nl[e],s=e==="perch",r=e==="char",o=e==="brown",a=new Ms,c=t.length-1;a.tag=1,a.patch(c*(i?3:1),i?32:10,(h,f)=>{let[u,g,m,p]=gw(t,h*c),d=$c*f,B=Cs(d);a.vertex(u,g+m*B,p*Mr(d),pw(n,B,u),1,B)});function l(h,f,u,g,m=!1,p=!1,d=!1){a.tag=m?2:3;let B=u.length-1;a.patch(i?4:1,B*(i&&!d?4:1),(E,w,C,Q)=>{let v=w*B,y=xs(B-1,Math.floor(v)),M=tl(u[y],u[y+1],v-y),[x,T,F]=tl(tl(h,f,w),M,E),U=i&&Q%2===0,k=(U?1.22:.78)*(.74+.39*E),P=Math.sign(F||1)*E*(1-E)*(U?5:2),H=g;p&&i&&(H=Q<=1?16774348:Q===2?2432033:g),d&&(H=w>.72&&w<.97&&E>.46?1516833:U?11579770:g),a.vertex(x-4*E*(1-E),T,F+P,H,k)},!1)}if(s){l([-174,-12,0],[-174,20,0],[[-260,-52,0],[-252,-38,0],[-236,-12,0],[-225,4,0],[-240,26,0],[-258,54,0],[-260,62,0]],14178084);let h=[];for(let f=0;f<=24;f++){let u=f/24;h.push([114-u*163,128+Cs(Ph*u)*16-48*u*u-(f%2?10:0),0])}l([134,73,0],[-31,69,0],h,7044433,!1,!1,!0),l([-36,65,0],[-128,27,0],[[-65,97,0],[-86,90,0],[-106,78,0],[-125,62,0],[-135,46,0]],8816979),l([-58,-45,0],[-117,-29,0],[[-87,-81,0],[-101,-77,0],[-116,-65,0],[-124,-52,0]],16012576)}else l([-174,-10,0],[-174,18,0],o?[[-256,-43,0],[-260,-37,0],[-258,-22,0],[-255,-9,0],[-254,4,0],[-255,18,0],[-258,34,0],[-260,48,0],[-257,54,0]]:r?[[-260,-53,0],[-256,-39,0],[-242,-22,0],[-230,-9,0],[-223,4,0],[-231,18,0],[-245,34,0],[-259,51,0],[-260,61,0]]:[[-254,-46,0],[-256,-37,0],[-247,-22,0],[-240,-9,0],[-238,4,0],[-241,18,0],[-250,34,0],[-260,51,0],[-257,57,0]],o?9987129:r?6702161:9140589,!0),l([31,r?48:51,0],[-46,38,0],o?[[5,94,0],[-14,92,0],[-34,88,0],[-51,77,0],[-57,69,0],[-60,55,0]]:r?[[-12,84,0],[-25,80,0],[-35,75,0],[-46,65,0],[-55,54,0],[-58,46,0]]:[[-9,88,0],[-24,86,0],[-35,81,0],[-46,72,0],[-54,62,0],[-60,52,0]],o?10712895:r?4478560:7240808,!0),l([-116,r?24:28,0],[-141,r?18:21,0],[[-130,35,0],[-142,38,0],[-148,35,0],[-146,31,0]],o?11751984:r?4807015:6576973,!0),l([-71,r?-31:-35,0],[-111,-24,0],[[-113,-57,0],[-127,-53,0],[-131,-47,0],[-132,-39,0]],o?13403698:r?13058081:12220763,!1,r);for(let h of[-1,1]){if(l([145,-21,25*h],[136,-32,19*h],[[85,-33,56*h],[88,-44,51*h],[94,-52,45*h],[114,-54,34*h]],s?14190386:o?11697986:r?14112564:12025700,!1,r),s?l([111,-56,15*h],[93,-54,12*h],[[80,-94,36*h],[68,-91,31*h],[58,-85,25*h],[55,-78,15*h]],16008729):l([6,r?-42:-46,13*h],[-12,-42,12*h],[[-36,-71,30*h],[-47,-69,27*h],[-52,-65,23*h],[-46,-59,16*h]],o?13861426:r?13844515:12484709,!1,r),!i)continue;a.tag=0;let f=(g,m,p=1)=>{let d=new Hi(g.map(B=>new _(...B)));a.tube(d.getPoints(2*(g.length-1)).map(({x:B,y:E,z:w})=>[B,E,h*(p+vf(t,B,E)),Qr(.08,w)]),m,6)};f([[173,31,.1],[158,21,.95],[149,10,1.15],[147,-5,1.4],[152,-20,1.35],[167,-35,.1]],5258810),f([[172,28,.1],[160,20,.95],[152,10,1.4],[150,-5,2.2],[155,-20,1.8],[169,-34,.1]],15314818),f([[180,14,.15],[170,4,.78],[169,-9,.85],[175,-22,.65],[187,-30,.16]],9195851),f([[259,2,.55],[252,0,1.1],[239,-5,1.2],[226,-9,1.3],[211,-13,1.55],[205,-12,.15]],3612193),f([[258,-.5,.7],[252,-2.5,1.1],[239,-7.4,1.2],[226,-11.5,1.3],[211,-15.4,.9],[206,-14,.1]],15253404),f([[190,-26,.1],[213,-26,1],[227,-20,.8],[236,-15,.15]],15454123),a.oval(239,9,14*h,2.4,1.25,1.3,4405554,9,4,.22);let u=vf(t,212,12);a.oval(212,12,h*u,10.9,10.6,3.9,2108456,16,8),a.oval(212,12,h*(u+1.3),9.4,9.15,3.75,s?16041538:r?11184278:14527839,16,8),a.oval(213,12.3,h*(u+2.75),6.4,6.25,3.2,529434,16,7),a.oval(214.7,15.2,h*(u+5.54),1.75,1.5,.76,16580607,10,5)}let A=a.build(.001);return A.userData={species:e,fine:i},A.boundingSphere.radius+=.06,A}var mw=`
uniform float troutKind;
varying vec4 vTrout;
vec3 scaleHash(vec2 cell) {
  vec3 p=fract(cell.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+31.32);
  return fract((p.xxy+p.yxx)*p.zyx);
}
`,Bw=`
vec2 mm=vTrout.xy;
float style=vTrout.z;
float hFish=vTrout.w;
float footprint=max(.01,length(fwidth(mm)));
if(style>.5 && style<2.5){
  if(troutKind<.5){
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
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.016,.014),dark*(1.-smoothstep(2.,6.,footprint)));
  }else if(troutKind>2.5){
    // Uneven bars taper toward the belly and follow the arc of the back.
    float band=(mm.x+183.)*.0208+.14*hFish+.067*sin(mm.x*.038+mm.y*.052)+.024*sin(mm.y*.21);
    float end=-.6+.32*sin(floor(band)*2.13);
    float width=(.048+.16*smoothstep(end,.88,hFish))*(1.-smoothstep(132.,153.,mm.x));
    float blur=.035+min(.2,footprint*.013);
    float mask=1.-smoothstep(width-blur,width+blur,abs(fract(band)-.5));
    mask*=smoothstep(end-.12,end+.16,hFish)*(1.-smoothstep(130.,156.,mm.x));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.006,.018,.012),.91*mask);
  }else if(style<1.5 || (troutKind<1.5 && mm.y>45. && mm.x>-90.)){
    // Brown trout have both crimson and coal spots with ivory halos.
    // Arctic char carry pale, soft-edged flecks on a blue-black back.
    bool isChar=troutKind>1.5;
    vec2 cells=mm*(isChar?vec2(.068,.085):vec2(.054,.063));
    cells+=.18*sin(mm.yx*.072)+.16*sin(mm.xy*.047+mm.yx*.031);
    cells.x+=.5*mod(floor(cells.y),2.);
    vec3 noiseSpot=scaleHash(floor(cells));
    float d=length(fract(cells)-.23-.54*noiseSpot.xy);
    float r=.063+.128*noiseSpot.z;
    float blur=.02+min(.23,.032*footprint);
    float visible=smoothstep(-.62,-.25,hFish+.48*(noiseSpot.x-.5));
    visible*=(1.-smoothstep(143.,202.,mm.x))*(1.-smoothstep(3.,10.,footprint));
    if(!isChar){
      float halo=1.-smoothstep(r+.036-blur,r+.075+blur,d);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.84,.56),.86*halo*visible);
    }
    vec3 spotTone=isChar?mix(vec3(1.,.29,.12),vec3(.91,.73,.42),noiseSpot.y):
      ((noiseSpot.y<.44 && hFish<.56)?vec3(.66,.013,.005):vec3(.015,.011,.009));
    diffuseColor.rgb=mix(diffuseColor.rgb,spotTone,(1.-smoothstep(r-blur,r+blur,d))*visible);
  }
  if(style<1.5){
    vec2 tile=mm*vec2(.386,.5);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 sc=fract(tile)-.5;
    float ridge=1.-smoothstep(.01,.2,abs(sc.x+.27-sc.y*sc.y*.9));
    vec3 rand=scaleHash(floor(tile));
    float strength=(1.-smoothstep(.5,2.8,footprint))*(1.-smoothstep(141.,162.,mm.x));
    diffuseColor.rgb*=1.+strength*(.25*rand.x-.16*ridge-.08);
    diffuseColor.rgb+=strength*vec3(.10,.16,.21)*ridge*rand.y*rand.y;
    float sheen=1.-smoothstep(.0,.26,abs(hFish-.46+.044*sin(mm.x*.035)));
    diffuseColor.rgb+=vec3(.09,.13,.16)*sheen*(.44+.56*rand.y)*(1.-smoothstep(132.,180.,mm.x));
    float line=(1.-smoothstep(.05,.55+footprint,abs(mm.y-1.3-.007*mm.x)));
    diffuseColor.rgb*=1.-line*(.16+.46*step(.78,fract(mm.x*.27)))*strength;
  }
}
`;function Sf(i,e,t,n){let s=new Bo({color:i?16777215:10084829,vertexColors:!0,side:St,specular:i?6782082:4417127,shininess:i?64:22});return s.customProgramCacheKey=()=>i?"turna-trout-v5-detail":"turna-trout-v5-shoal",s.onBeforeCompile=r=>{r.uniforms.troutPhase=e,r.uniforms.troutBend=t,i&&(r.uniforms.troutKind=n),r.vertexShader=`
      uniform float troutPhase, troutBend;
      attribute vec2 anatomy;
      varying vec4 vTrout;
    `+r.vertexShader.replace("#include <beginnormal_vertex>",`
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
      `),i||(r.vertexShader=r.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        #ifdef USE_INSTANCING
          int member=gl_InstanceID%6;
          if(member==1 || member==4){
            float lightSide=1.-smoothstep(-.75,.94,anatomy.y);
            vec3 brown=mix(vec3(.045,.025,.01),vec3(.95,.68,.24),lightSide);
            vec3 arctic=mix(vec3(.025,.07,.09),vec3(.84,.14,.04),lightSide*lightSide);
            vColor.rgb=member==1?brown:arctic;
            if(anatomy.x>1.5) vColor.rgb*=.66;
          }
        #endif
      `)),i&&(r.fragmentShader=mw+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Bw).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        if(style>.5&&style<1.5){
          float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          diffuseColor.rgb+=rim*vec3(.045,.13,.155);
          if(troutKind<.5) diffuseColor.rb+=vec2(.1,.067)*(1.-smoothstep(0.,.32,abs(hFish)))*(.28+rim);
        }
      `))},s}function If(){let i={value:0},e={value:.036},t={value:0},n={rainbow:Lh(!0)},s={},r=new it(n.rainbow,Sf(!0,i,e,t)),o=r.userData;o.setDetail=c=>{let l=c?n:s,A=o.species;r.geometry=l[A]??=Lh(!!c,A)},o.setSpecies=c=>((typeof c!="string"||!Object.hasOwn(nl,c))&&(c="rainbow"),o.species=c,r.name=o.speciesName=wi(c).name,t.value=nl[c].kind,o.setDetail(r.geometry.userData.fine!==!1),c),o.setSpecies("rainbow");let a=-1;return o.swim=(c,l=1)=>{r.geometry.userData.species!==o.species&&o.setDetail(r.geometry.userData.fine!==!1);let A=Qr(0,xs(4,l));a>=0&&c>=a?i.value+=(c-a)*A*8.4:i.value=c*A*8.4,a=c,e.value=.05*xs(1.25,A)/(1+.24*A)},r}function bf(i){let e={value:0},t={value:.032},n=new kn(Lh(!1),Sf(!1,e,t),i);return n.instanceMatrix.setUsage(jn),n.name="K\u0131y\u0131daki alabal\u0131klar",n.userData.swim=s=>{e.value=s*6.8},n}var{PI:kh,cos:Wi,sin:an,max:fM,min:Tf,atan2:Gh,hypot:ww}=Math,il=2*kh;function _f(i,e,t,n){let s=e?7817008:9656889,r=e?9458738:10840130,o=e?6043950:9458226,a=13144935,c=3155752,l=15057559,A=2431772,h=12754549,f=t?12:7,u=t?8:5,g=(C,Q,v=u)=>i.tube(C,Q,v),m=(C,Q,v,y,M,x,T,F=0)=>i.oval(C,Q,v,y,M,x,T,f,u,F);g([[-.72,1.05,0,.01],[-.66,1.06,0,.162,.118],[-.54,1.048,0,.243,.203],[-.34,1.01,0,.258,.212],[-.14,.99,0,.272,.193],[.09,.99,0,.292,.206],[.3,1,0,.299,.216],[.44,1.035,0,.238,.163],[.54,1.058,0,.137,.128],[.6,1.07,0,.035]],(C,Q)=>an(Q*il)>.48?s:an(Q*il)<-.77?a:r,t?17:10),m(-.628,1.054,0,.101,.18,.143,l,-.16),i.tag=4,g([[-.644,1.206,0,.046],[-.72,1.16,0,.058],[-.744,1.065,0,.044],[-.735,1.002,0,.006]],s),i.tag=0;for(let C of[-1,1]){let Q=-.505+C*.092,v=.383-C*.085,y=.142*C,M=n(Q,y),x=n(v,y);g([[-.506,1.238,y*.68,.024],[-.472,1.079,y*.72,.185,.124],[-.463,.896,y*.78,.177,.114],[-.395,.712,y*.82,.108,.076],[Q-.058,.473+M*.3,y,.057,.053],[Q-.065,.442+M*.35,y,.042],[Q-.016,.143+M,y,.031],[Q-.025,.102+M,y,.041],[Q+.006,M+.024,y,.026]],(T,F,U)=>U>4?o:r),g([[.326,1.157,y*.62,.056],[.28,.931,y*.74,.141,.114],[.283,.734,y*.83,.082,.067],[v,.5+x*.36,y,.049],[v,.46+x*.42,y,.042],[v-.017,.143+x,y,.028],[v-.019,.099+x,y,.035],[v+.012,x+.023,y,.031]],(T,F,U)=>U>3?o:r);for(let[T,F]of[[Q,M],[v,x]])g([[T+.021,F-.04,y,.066,.046],[T+.021,F+.034,y,.066,.044],[T+.003,F+.075,y,.034,.033]],c)}i.tag=1;let d=i.tags.length,B=new pe(r),E=new pe(o);g([[.285,1.02,0,.192,.157],[.38,1.118,0,.234,.177],[.474,1.233,0,.215,.156],[.594,1.395,0,.173,.123],[.67,1.51,0,.114,.094],[.737,1.56,0,.086]],(C,Q)=>an(Q*il)<-.56&&!e?a:B.setHex(r).lerp(E,Tf(1,1.65*C)),f);for(let C=d;C<i.tags.length;C+=2)i.tags[C+1]=Tf(1,(C-d)/(f*2)*.335);i.tag=2,m(.72,1.52,0,.162,.151,.111,r,-.22),g([[.733,1.512,0,.126,.102],[.84,1.49,0,.104,.081],[.949,1.422,0,.074,.065],[1.016,1.39,0,.056,.054]],(C,Q)=>an(Q*il)<-.4?l:s,f),m(1.016,1.394,0,.052,.045,.056,A,-.59),t&&m(.93,1.376,0,.1,.024,.048,l,-.43);for(let C of[-1,1]){if(t&&(m(.825,1.546,C*.088,.037,.025,.013,l,-.25),m(.827,1.548,C*.096,.024,.019,.013,A,-.25),m(.833,1.555,C*.109,.0045,.0045,.0045,16774875)),i.tag=3,g([[.682,1.594,C*.076,.03,.021],[.627,1.68,C*.148,.055,.031],[.564,1.736,C*.206,.04,.028],[.526,1.776,C*.232,.004]],s),t&&g([[.676,1.62,C*.096,.01,.008],[.64,1.686,C*.166,.033,.02],[.558,1.74,C*.222,.001]],l),i.tag=2,!e)continue;let Q=v=>g(v.map(([y,M,x,T])=>[y,M,C*x,T]),h,t?7:4);Q([[.747,1.612,.064,.034],[.743,1.76,.124,.029],[.681,1.915,.201,.026],[.598,2.022,.268,.022],[.458,2.136,.328,.017],[.391,2.206,.342,.002]]),Q([[.741,1.738,.119,.019],[.844,1.816,.146,.015],[.901,1.901,.128,.002]]),Q([[.69,1.878,.196,.018],[.746,1.997,.205,.014],[.747,2.096,.204,.001]]),Q([[.605,2.016,.26,.017],[.596,2.147,.271,.012],[.572,2.236,.295,.001]]),Q([[.496,2.096,.304,.016],[.423,2.131,.414,.011],[.36,2.184,.47,.001]])}let w=i.build();return w.boundingSphere.radius+=.6,w}function Ff(i,e,t,n){let s=new Hn({vertexColors:!0,side:St});return s.customProgramCacheKey=()=>n,s.onBeforeCompile=r=>{r.uniforms.wildTime=t,r.vertexShader=`uniform float wildTime;
attribute vec2 anatomy;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+i).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e)},s}function Ew(i){return Ff(`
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
  `,i,"turna-deer")}function Cw(){let i=new Ms,e=4010029,t=3155240,n=8347202;i.tube([[-.39,.01,0,.014,.105],[-.24,.004,0,.025,.08],[-.155,0,0,.057],[.016,.007,0,.081],[.157,.036,0,.067],[.233,.044,0,.05],[.259,.041,0,.028]],(s,r,o)=>o<4?t:n,7),i.tube([[.238,.045,0,.023],[.28,.048,0,.018],[.3,.027,0,.003]],13076788,4);for(let s of[-1,1]){let r=[[.032,-.192,.134,.014],[.19,-.208,.093,.043],[.39,-.195,.066,.069],[.565,-.168,.112,.069],[.715,-.116,.093,.052],[.828,-.064,.073,.038]];i.tag=s,i.patch(r.length-1,3,(o,a,c)=>{let[l,A,h,f]=r[c];i.vertex(A+(h-A)*a,f+.023*an(a*kh),l*s,c>3?t:a>.6?e:n,1,o)},!1);for(let o=0;o<6;o++){let a=o/5,c=.136*a-.067,l=.867+.075*an(kh*a),A=i.p.length/3;i.vertex(c-.022,.04,s*.82,t,1,1),i.vertex(c+.022,.04,s*.82,t,1,1),i.vertex(c-.054,.057,l*s,t,1,1),i.i.push(A,A+1,A+2)}}return i.build()}function xw(i){return Ff(`
    float tick=wildTime+float(gl_InstanceID)*3.32;
    float wSign=anatomy.x;
    float flap=smoothstep(.52,.92,sin(tick*.87));
    float sweep=flap*.65*sin(13.4*tick-.56*anatomy.y)+.062*sin(tick*1.25);
    mat2 wingR=mat2(cos(sweep),-wSign*sin(sweep),wSign*sin(sweep),cos(sweep));
    if(wSign!=0.)objectNormal.yz=wingR*objectNormal.yz;
  `,`
    if(wSign!=0.)transformed.yz=wingR*transformed.yz;
  `,i,"turna-eagle")}function Rf(i,e){let t={value:0},n=Ew(t),s=[[-23.9,-16.8,-.17,1.09],[-20.25,-17.12,-2.96,.94]].map(([l,A,h,f],u)=>{let g=e(l,A),m=(E,w)=>(e(l+f*(E*Wi(h)+w*an(h)),A+f*(w*Wi(h)-E*an(h)))-g)/f,p=_f(new Ms,!u,!1,m),d=_f(new Ms,!u,!0,m),B=new it(p,n);return B.position.set(l,g,A),B.rotation.y=h,B.scale.setScalar(f),B.castShadow=!0,B.receiveShadow=!0,B.name=u?"Geyik":"K\u0131z\u0131l geyik",i.add(B),{mesh:B,near:d,low:p}}),r=new kn(Cw(),xw(t),3);r.name="Da\u011F kartallar\u0131",r.instanceMatrix.setUsage(jn),r.boundingSphere=new _t(new _(0,11,-25),39);let o=bf(6);o.boundingSphere=new _t(new _(0,-.28,9.65),6.7),i.add(r,o);let a=new It;function c(l,A,h,f,u,g,m,p,d){a.position.set(h,f,u),a.rotation.set(d,m,p,"YZX"),a.scale.setScalar(g),a.updateMatrix(),l.setMatrixAt(A,a.matrix)}return function(A,h,f,u=!1){t.value=h;let g=f.position;for(let m of s){let p=m.mesh,d=p.position.distanceToSquared(g);p.visible=d<8100;let B=(u?12:20)+(p.geometry===m.near?2:0);p.geometry=d<B*B?m.near:m.low}r.count=u?2:3;for(let m=0;m<r.count;m++){let p=h*(.148+m*.024)+m*1.92-1.17,d=23-m*3,B=Wi(p)*d,E=-25+an(p)*12-m*1.7,w=Gh(-Wi(p)*12,-an(p)*d);c(r,m,B,10+m*2+an(p*2.1)*1.54,E,1.17-m*.11,w,.073*Wi(2.1*p),.23+.11*an(.65*h+m))}if(r.instanceMatrix.needsUpdate=!0,o.visible=o.boundingSphere.center.distanceToSquared(g)<(u?256:625),!!o.visible){o.count=u?3:6,o.userData.swim(h);for(let m=0;m<o.count;m++){let p=(.286+.022*m)*h+m*2.86,d=4.15-.42*m,B=2.12-.15*m,E=-d*an(p),w=B*Wi(p),C=(m%2?1:-1)*1.32+Wi(p)*d,Q=10.35-.63*m+B*an(p),v=-.25-.042*m+.067*an(p*3.1);c(o,m,C,v,Q,1.13-.085*m,Gh(-w,E),Gh(.21*Wi(p*3.1),ww(E,w)),.11*an(p))}o.instanceMatrix.needsUpdate=!0}}}async function Uf(){let i=matchMedia("(pointer: coarse)").matches,e=new ro,t=new Wc({canvas:document.querySelector("#view"),antialias:!0,powerPreference:"high-performance",alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=yo,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let n=new Lt,s=new Pt,r=new Lt(64,innerWidth/innerHeight,.032,1420);s.add(r),e.add(s),s.position.set(0,.6,14.4),r.position.y=1.61,r.rotation.order="YXZ",r.rotation.x=-.097;let o=()=>{t.xr.isPresenting||(r.aspect=innerWidth/innerHeight,r.fov=r.aspect<.89?78:r.aspect>1.94?57:64,r.updateProjectionMatrix(),n.aspect=r.aspect,n.fov=r.fov,t.setPixelRatio(Math.min(devicePixelRatio,i?1.45:1.7)),t.setSize(innerWidth,innerHeight,!1))};o(),addEventListener("resize",o);let a,c=new Promise(Q=>a=Q);Oc.onLoad=a;let l=Ef(e),A=mf(e),h=gf(e),f=xf(e);await Promise.all([l,c]);function u(){r.updateWorldMatrix(!0,!1),r.matrixWorld.decompose(n.position,n.quaternion,n.scale),n.updateMatrixWorld()}u(),h(n,i,!0);let g=Rh(t,e,i),m=e.children.length,p=Mf(e,g,A.dark);function d(Q){A.change(Q);let v=e.children.slice(m).filter(y=>y.visible);for(let y of v)y.visible=!1;h(n,i,!0);try{Rh(t,e,i,g)}finally{for(let y of v)y.visible=!0}}let B=Rf(e,vt),E=Bf(e);function w(Q,v,y=i){h(n,y,!1,t.xr.isPresenting?null:r.projectionMatrix),A.clock.value=v,p.tick(v),B(Q,v,n,y),E(v,y),t.render(e,r)}return{cam:r,scene:e,renderer:t,head:n,rig:s,headPose:u,water:p,draw:w,info:()=>({...t.info.render,...t.info.memory,...e.userData.forest}),low:i,resize:o,setNight:d,groupPier:f}}var{sin:Qs,cos:rl,PI:vr,sqrt:Lf}=Math,{clamp:Mw,smoothstep:Pf}=Vn,vi=(i,e,t)=>new _(i,e,t),Nh=2*vr,No=.336,Qi=.174,Qw=new lt().setFromAxisAngle(vi(1,0,0),.53),vw=new lt().setFromAxisAngle(vi(0,1,0),vr),sl=i=>vi(No*rl(i),0,Qi*Qs(i)),Gf=i=>vi(rl(i)/No,0,Qs(i)/Qi).normalize();function Dw(){let i=[],e=[],t=[],n=[],s=[],a=[10047530,11493936,13996875,8141600,15976318,8141600,12877377,10574383,8733732,10244654,12022070,12154681,7422249,10245159,11428657,9982512];for(let m=0;m<88;m++){let p=m*Nh/88,d=sl(p),B=Gf(p);for(let E=0;E<16;E++){let w=E*Nh/16,C=rl(w),Q=Qs(w),v=new pe(a[E]).multiplyScalar(.94+.067*Qs(p*17+Qs(7*p+E*.34))+.024*Qs(p*33-E));e.push(d.x+.0085*C*B.x,Q*.0105,d.z+.0085*C*B.z),t.push(B.x*C,Q,B.z*C),n.push(v.r,v.g,v.b);let y=m*16+E,M=m*16+(E+1)%16,x=(m+1)%88*16+E,T=(m+1)%88*16+(E+1)%16;s.push(y,M,x,M,T,x)}}let c=new qe;c.setIndex(s);for(let[m,p]of[["position",e],["normal",t],["color",n]])c.setAttribute(m,new Le(p,3));i.push(c);function l(m,p,d,B,E,w=12){let C=p.clone().sub(m),Q=m.clone().lerp(p,.5),v=new gi(B,d,C.length(),w);v.applyQuaternion(new lt().setFromUnitVectors(vi(0,1,0),C.normalize())),v.translate(Q.x,Q.y,Q.z),v.deleteAttribute("uv");let y=new pe(E),M=new Le(new Float32Array(v.attributes.position.count*3),3);for(let x=0;x<M.count;x++)M.setXYZ(x,y.r,y.g,y.b);v.setAttribute("color",M),i.push(v)}for(let m=0;m<44;m++){let p=Nh*m/44,d=sl(p),B=d.clone().addScaledVector(Gf(p),-.014);B.y=-.012,d.y=-.007,l(d,B,.0015,.0015,2111796,5)}let A=sl(vr-.59),h=vi(-.66,-.12,.74).normalize(),f=m=>A.clone().addScaledVector(h,m);for(let m of[vr-.39,vr-.79])l(sl(m),f(.07),.009,.017,10113834);let u=(m,p,d,B,E)=>l(f(m),f(p),d,B,E,16);u(-.003,.092,.013,.019,12218940),u(.066,.088,.019,.02,1786181),u(.086,.095,.021,.021,14327890),u(.094,.299,.021,.025,14130521);for(let m=0;m<16;m++){let p=.101+m*.0124,d=.02137+24e-5*m;u(p,p+.001,d,d,m%4?11433790:8999721)}u(.298,.31,.0254,.0254,1786181),u(.309,.314,.0255,.0255,14327890),u(.314,.34,.025,.017,7421734);let g=ti(i);for(let m of i)m.dispose();return new it(g,new rn({vertexColors:!0,roughness:.62}))}function yw(){let i=[];for(let s of[-1,1])for(let r=-18;r<=18;r++){let o=r*.019,a=s*.81,c=1/(No*No)+a*a/(Qi*Qi),l=2*a*o/(Qi*Qi),A=o*o/(Qi*Qi)-1,h=l*l-4*c*A;if(h<=0)continue;let f=(-l-Lf(h))/(2*c),u=Lf(h)/c,g=24,m;for(let p=0;p<=g;p++){let d=f+u*(.5-.5*rl(vr*p/g)),B=a*d+o,E=.008+.059*Math.pow(Math.max(0,1-(d/No)**2-(B/Qi)**2),.58),w=[d,-E,B];p&&i.push(...m,...w),m=w}}let t=new qe;t.setAttribute("position",new Le(i,3));let n=new co(t,new Ni({color:731949,transparent:!0,opacity:.62,depthWrite:!1}));return n.name="Yumu\u015Fak a\u011F",n.renderOrder=2,n}function kf(i){let e=new Pt,t=Dw(),n=yw(),s=vi();e.name="Alabal\u0131k kep\xE7esi",e.add(t,n),e.visible=!1,i.add(e);let r=0,o=1,a=vi(),c=new lt,l=new lt().setFromAxisAngle(vi(1,0,0),.28);function A(u,g,m,p,d=0){r=0,o=p?-1:1,e.visible=!0;let B=u.scale.x,E=Mw(g/2.4,.15,1),w=Math.exp(-m*4.8)*Qs(m*15);e.quaternion.copy(u.quaternion),p&&e.quaternion.multiply(vw),e.quaternion.multiply(Qw);let C=(.006+.009*E+.017*E*w)*B;e.position.copy(u.position).add(s.set(0,C-.19*d,0).applyQuaternion(e.quaternion)),e.scale.set(o*(.35+.65*B),B,.64+.36*B),n.renderOrder=e.position.y>.12?2:0,n.material.opacity=.48+.14*(1-Pf(e.position.y,.04,.32)),n.scale.y=.94+E*.18+w*.11}function h(u){if(!e.visible)return;r||(a.copy(e.position),c.copy(e.quaternion)),r+=u;let g=Pf(r,0,.41);e.position.copy(a),e.position.x-=g*.39*o,e.position.y-=.85*g,e.position.z+=.11*g,e.quaternion.copy(c).multiply(l).slerp(c,1-g),g>=1&&f()}function f(){e.visible=!1,r=0}return{support:A,withdraw:h,hide:f}}var Qn=(i,e,t)=>new _(i,e,t),Sw=Qn(0,1,0),Rt=14787923,ni=10928070,Bt=1320242,jt=1270889,Hh=13998168;var Dr=15223333,Oh=16774093,Sr=2*Math.PI,Iw=11982226,Ho=1.97,Ki=Qn(-.113,-.134,.034),Di=.064,Xi=Qn(-.39,1.49,14.02),Ir=Qn(.37,1.57,14.035),vs=["Bak\u0131r ka\u015F\u0131k","G\xFCm\xFC\u015F yem","K\u0131z\u0131l sinek"],yr=[[-.032,-.11,-.063],[-.415,-.054,-.031],[-.799,-.041,-.021],[-1.124,-.031,-.015],[-1.41,-.024,-.011],[-1.65,-.019,-.008],[-1.823,-.016,-.007],[-Ho,-.012,-.005]];function yi(){let i=[];function e(l,A,h=0,f=0,u=0){let g=new pe(A),m=l.getAttribute("position").count,p=new ls(new Uint8Array(m*3),3,!0);for(let d=0;d<m;d++)p.setXYZ(d,g.r,g.g,g.b);l.setAttribute("color",p),l.deleteAttribute("uv"),i.push(l.translate(h,f,u))}function t(l,A,h,f,u=h,g=10,m=1,p=!1){let d=Qn(...A).sub(Qn(...l)),B=d.length(),E=new lt().setFromUnitVectors(Sw,d.normalize());e(new gi(u,h,B,g,m,p).applyQuaternion(E),f,(l[0]+A[0])/2,(l[1]+A[1])/2,(l[2]+A[2])/2)}function n(l,A,h,f,u,g,m=0,p=18){e(new mo(f,u,f<.022?4:5,f<.022?Math.min(12,p):p).rotateY(m),g,l,A,h)}function s(l,A,h,f){e(new fo(1,5).scale(f,61e-5,1).rotateY(Math.PI/2).rotateZ(l),9394475,Math.cos(l)*h,Math.sin(l)*h,A)}function r(l,A,h,f=9,u=14){let g=new Hi(l.map(E=>Qn(...E))),m=new Yi(g,u,1,f,!1),p=m.getAttribute("position"),d=Qn(),B=Qn();for(let E=0;E<=u;E++){g.getPointAt(E/u,d);let w=E/u*(A.length-1),C=Math.min(A.length-2,Math.floor(w)),Q=Vn.lerp(A[C],A[C+1],w-C);for(let v=0;v<=f;v++){let y=E*(f+1)+v;B.fromBufferAttribute(p,y).sub(d).multiplyScalar(Q).add(d),p.setXYZ(y,B.x,B.y,B.z)}}m.computeVertexNormals(),e(m,h)}function o(l,A,h,f,u,g,m,p=12){e(new xn(1,p,Math.ceil(p*.615)).scale(f,u,g),m,l,A,h)}function a(l,A,h,f,u,g,m){e(new Xn(f,u,g),m,l,A,h)}function c(l,A){let h=ti(i);for(let u of i)u.dispose();let f=new it(h,l);return f.name=A,f}return{beam:t,ring:n,oval:o,box:a,pore:s,curve:r,mesh:c,add:e}}function bw(i){let e=yi(),t=1590097,n=1387575,s=859688,r=4218986,o=15169841;e.oval(.046,0,.038,.0255,.044,.071,t,16),e.oval(.041,.016,.053,.022,.028,.058,t),e.oval(.027,.023,.022,.021,.018,.053,t);let a=[[.049,-.002,.051],[.071,-.008,.094],[.104,-.025,.136],[.157,-.075,.214],[.21,-.143,.325]];e.curve(a,[.039,.044,.046,.049,.056],t,14,12),e.beam([.092,-.019,.121],[.117,-.036,.155],.051,s,.054,18),e.beam([.102,-.026,.135],[.108,-.03,.143],.054,o,.055,18),e.beam([.112,-.032,.147],[.116,-.035,.154],.055,r,.056,18),e.curve([[.112,-.033,.15],[.127,-.044,.173],[.153,-.069,.208],[.211,-.147,.349]],[.058,.063,.059,.073,.091],2381671,14,12);for(let c=0;c<4;c++){let l=[-.016,.011,.038,.09][c],A=[.0136,.0138,.0131,.0119][c],h=c===3?.005:0,f=[[.053,-.009,l+.005],[.029,-.029,l],[.005,-.036,l],[-.017,-.032,l],[-.034,-.011,l],[-.034,.01-h,l-.002],[-.025,.023-h,l-.004],[-.019,.027-h,l-.005]];e.curve(f,[A*.91,A,A,A*.98,A,A,A*.96,A*.93,A*.91,A*.87,A*.75],c===0?t:n,10,18),e.oval(-.019,.027-h,l-.005,A*.89,A*.89,A*.9,c===0?t:n,11);let u=[[.008,-.035-A,l],[-.019,-.032-A*.87,l],[-.034-A,-.011,l],[-.034-A*.91,.01-h,l-.002],[-.025-A*.68,.023+A*.72-h,l-.004]];e.curve(u,[2e-4,77e-5,79e-5,6e-4,2e-4],c===0?o:r,4,9)}return e.curve([[.05,.011,.07],[.036,.027,.036],[.023,.034,.011],[.009,.035,-.017],[-.006,.034,-.036],[-.011,.031,-.047]],[.023,.023,.022,.021,.02,.019,.018,.016,.014,.011],t,12,20),e.curve([[.002,.05,-.031],[.008,.054,-.017],[.019,.055,.003],[.027,.052,.016],[.037,.047,.033]],[3e-4,.001,.001,.001,3e-4],r,5,10),e.oval(-.01,.032,-.044,.015,.014,.019,n,14),e.mesh(i,"K\u0131\u015F eldiveni")}function Tw(i){let e=yi(),t=(s,r,o,a,c=o)=>e.beam([0,0,s],[0,0,r],o,a,c,16,1,Math.abs(s-r)<.003);t(.356,.306,.019,Bt,.024),t(.336,.329,.0224,Rt),t(.312,.208,.024,Hh,.02),t(.224,.127,.0185,jt),t(.222,.206,.021,Rt,.02),t(.155,.132,.019,ni),t(.135,.067,.022,Bt,.019),t(.126,.118,.0225,jt),t(.105,-.093,.021,Hh,.019),t(-.091,-.115,.02,Bt,.017),t(-.112,-.125,.0175,Rt,.017),t(-.125,-.164,.017,jt,.0135);for(let s of[.147,.137,.082,.072,-.101,-.112,-.139])t(s,s-.0025,s<0?.0208:.0225,Rt);for(let s=0;s<12;s++)t(.302-s*.008,.301-s*.008,.024-3e-4*s,10709044);for(let s=0;s<17;s++)t(.096-s*.0108,.0954-s*.0108,.0212-113e-6*s,11498810);for(let s=0;s<81;s++){let r=2.39996*s,o=s<54?.101-s*.0035:.306-(s-54)*.0036,a=o<.2?.021-(.104-o)*.0101:.0239-(.31-o)*.034;e.pore(r,o,a+12e-5,.001+9e-4*Math.sin(s*7.2))}e.beam([0,-.012,.068],[0,-.088,.068],.01,Bt,.012),e.beam([0,-.088,.068],[0,-.111,.036],.012,Bt,.017),e.oval(0,-.133,.037,.034,.039,.056,jt,16),e.oval(0,-.136,.066,.028,.032,.035,Bt),e.beam([-.041,-.134,.034],[.041,-.134,.034],.029,Bt,.029,18);for(let s of[-1,1]){e.ring(.041*s,-.134,.034,.023,.0021,Rt,Math.PI/2),e.oval(.042*s,-.134,.034,.003,.017,.017,jt);for(let r=0;r<3;r++){let o=r*Sr/3;e.oval(.043*s,-.134+Math.cos(o)*.02,.034+Math.sin(o)*.02,.002,.002,.002,ni,6)}}let n=(s,r,o,a,c=o)=>e.beam([0,-.134,s],[0,-.134,r],o,a,c,18);n(.032,-.032,.023,Bt,.04),n(-.035,-.04,.041,Rt),n(-.031,-.08,.031,Iw);for(let s=0;s<7;s++)n(-.039-s*.006,-.041-s*.006,.0314,s%2?10599311:13426592);return n(-.076,-.081,.038,Rt),n(-.081,-.087,.028,Bt,.021),n(-.087,-.093,.018,jt,.009),e.mesh(i,"Mantar sap ve makine")}function _w(i){let e=yi();for(let s of[-1,1])e.beam([s*.032,0,.02],[s*.052,0,-.027],.009,jt,.007),e.oval(s*.052,0,-.031,.009,.011,.012,Bt),e.oval(s*.061,0,-.031,.002,.006,.006,Rt,8);let t=s=>[Math.cos(s)*.052,Math.sin(s)*.048,-.032-Math.sin(s)*.069];for(let s=0;s<14;s++)e.beam(t(Math.PI*s/14),t(Math.PI*(s+1)/14),.0018,ni,.0018,6);let n=e.mesh(i,"Misina teli");return n.position.set(0,-.134,-.019),n}function Fw(i){let e=yi();e.beam([-.042,0,0],[-.065,0,0],.011,Rt,.009,14),e.beam([-.065,0,0],[-.078,Di,0],.008,ni,.006,12),e.beam([-.078,Di,0],[Ki.x-.015,Di,0],.007,Rt,.007,12),e.oval(Ki.x,Di,0,.026,.014,.019,Bt,16),e.oval(Ki.x-.024,Di,0,.002,.006,.007,Rt);let t=e.mesh(i,"Sarma kolu");return t.position.set(0,Ki.y,Ki.z),t}function Rw(i){let e=yi(),t=Ho,n=h=>.0125-.0097*(h/t);e.beam([0,0,-.145],[0,0,-t],n(.145),1333085,n(t),10,38);for(let h of[.184,.191,.213,.25,.254,.689,.697,.705,1.155,1.161,1.173,1.9,1.93,1.96])e.beam([0,0,-h],[0,0,-h-.005],n(h)+5e-4,h>1.89?Oh:Rt);for(let h=1;h<yr.length;h++){let[f,u,g]=yr[h],m=-g;e.ring(0,u,f,m,.0015,ni),e.ring(0,u,f,m-.0013,88e-5,Bt);for(let p of[-1,1])e.beam([0,0,f+.035],[p*m*.8,u+m*.56,f],.0014,Bt,.001,5);for(let p=0;p<3;p++){let d=f+.026+.008*p;e.beam([0,0,d],[0,0,d+.008],n(-d)+86e-5,p===1?Rt:Bt)}}let s=e.mesh(i,"Karbon kam\u0131\u015F"),r=s.geometry.attributes.position,o=r.array.slice();r.setUsage(jn),s.geometry.boundingSphere=new _t(Qn(0,-.12,-1.05),1.18);let a=-5,c=-5;function l(h,f){if(Math.abs(h-a)+Math.abs(f-c)<45e-5)return;a=h,c=f;let u=r.array,g=.6*(h*h+f*f)/t;for(let m=0;m<o.length;m+=3){let p=o[m+2],d=-p/t,B=d*d*(1.5-.5*d);u[m]=o[m]+h*B,u[m+1]=o[m+1]+f*B,u[m+2]=p+g*d*B}r.needsUpdate=!0}function A(h,f){let[u,g]=yr[h],m=-u/t,p=m*m*(1.5-.5*m);return f.set(a*p,g+c*p,u+.6*(a*a+c*c)/t*m*p)}return{obj:s,bend:l,eye:A}}function Uw(i){let e=yi();for(let[o,a,c]of[Xi,Ir]){let l=c+.06;e.beam([o,.597,l],[o,.63,l],.083,Bt,.069,12),e.beam([o,.63,l],[o,a-.094,l],.021,jt,.021,14);for(let A of[.666,.92,a-.149])e.beam([o,A,l],[o,A+.024,l],.024,Rt,.024,14);for(let A=0;A<4;A++)e.oval(o+.054*Math.sin(A*Sr/4),.634,l+.054*Math.cos(A*Sr/4),.0045,.0045,.0045,ni,6)}let{x:t,y:n,z:s}=Xi;e.beam([t,n-.13,s+.06],[t,n-.061,s+.06],.03,Bt),e.box(t,n-.058,s,.338,.065,.184,jt),e.box(t,n-.023,s,.344,.009,.188,Rt),e.box(t,n-.014,s,.33,.011,.178,Bt);for(let o of[-1,1])e.box(t,n-.003,s+o*.09,.346,.032,.009,jt);for(let o of[-1.5,-.5,.5,1.5])e.box(t+o*.112,n-.004,s,.009,.033,.175,jt);e.box(t,n-.046,s+.096,.057,.039,.011,Rt),e.box(t,n-.05,s+.103,.036,.017,.005,Bt);let r=Ir;e.beam([r.x,r.y-.114,r.z+.06],[r.x-.017,r.y-.081,r.z+.19],.015,jt);for(let o of[-1,1])e.beam([r.x-.017,r.y-.081,r.z+.19],[r.x-.017+o*.046,r.y-.03,r.z+.19],.009,Bt);e.beam([r.x,r.y-.14,r.z+.06],[r.x+.015,r.y+.032,r.z-.17],.014,jt);for(let o of[-1,1])e.beam([r.x+.015,r.y+.032,r.z-.17],[r.x+.015+o*.034,r.y+.074,r.z-.17],.008,Bt);return e.mesh(i,"Olta sehpas\u0131 ve yem kutusu")}function Lw(i,e){let t=yi(),n=[Rt,ni,Dr][i];if(t.ring(0,0,-.054,.005,.00135,ni,Math.PI*.5,9),i===0){t.oval(0,0,-.002,.018,.005,.044,13993774,16),t.oval(0,.005,-.002,.012,.002,.034,16767875);for(let s=0;s<3;s++)t.oval(0,.007,-.016+s*.015,.005,.002,.005,Bt,7)}else if(i===1)t.oval(0,0,0,.014,.009,.05,ni),t.oval(.005,.005,0,.008,.004,.044,jt),t.oval(-.006,.007,-.033,.005,.0035,.005,Bt,8),t.oval(-.006,.011,-.033,.002,.001,.002,Rt,6);else{t.beam([0,0,-.05],[0,0,.042],.009,Bt,.005);for(let s=0;s<7;s++)t.oval(0,0,-.036+s*.009,.01-s*6e-4,.01-s*6e-4,.006,s%2?Dr:Rt,9);for(let s=0;s<9;s++){let r=s*Sr/9;t.beam([0,0,-.014],[.021*Math.sin(r),.008*Math.cos(r),.034],.0034,s%2?16616758:Dr,35e-5,5)}}t.beam([0,0,-.05],[0,0,.056],.00135,n,.00135,6);for(let s of[-1,1]){let r=o=>[s*.0065*(1-Math.cos(o)),.001,.054+.008*Math.sin(o)];for(let o=0;o<6;o++)t.beam(r(o*.6),r((o+1)*.6),.001,ni,o===5?15e-5:.001,5)}return t.mesh(e,vs[i])}function Pw(i){let e=yi();return e.beam([0,-.102,0],[0,.136,0],.0055,Bt,.004,10),e.add(new xn(1,18,6,0,Sr,Math.PI/2,Math.PI/2).scale(.031,.056,.031),Oh),e.add(new xn(1,18,6,0,Sr,0,Math.PI/2).scale(.031,.061,.031),Dr),e.beam([0,.068,0],[0,.095,0],.006,Oh),e.beam([0,.095,0],[0,.147,0],.0065,Dr,.0068),e.oval(0,.149,0,.008,.009,.008,16768619),e.mesh(i,"\u015Eamand\u0131ra")}function Gw(){let i=new it(new Nn(2,2),new yt({transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
  `}));return i.position.y=.126,i.visible=!1,i.name="Gece \u015Famand\u0131ras\u0131",i}function kw(i){let e=yi();for(let s of[Ir,Xi]){let{x:r,y:o,z:a}=s;e.beam([r,.6,a+.06],[r,o-.02,a+.06],.026,jt,.026,6),e.beam([r,.6,a+.06],[r,.65,a+.06],.085,Bt,.06,6)}e.box(Xi.x,Xi.y-.03,Xi.z,.344,.09,.186,jt);let t=new lt().setFromEuler(new Ft(.304,-.093,0,"YXZ")),n=(s,r=0)=>Qn(0,r,s).applyQuaternion(t).add(Ir).toArray();return e.beam(n(.356),n(-.125),.024,Hh,.021,8),e.beam(n(-.125),n(-Ho),.016,jt,.006,6),e.beam(n(.07),n(.042,-.14),.014,Bt,.018,6),e.beam(n(.08,-.13),n(-.08,-.13),.036,Bt,.04,8),e.beam(n(-.038,-.13),n(-.078,-.13),.042,Rt,.042,8),e.beam(n(-Ho,-.6),n(-Ho,-.5),.032,Dr,.009,6),e.mesh(i,"Olta \u2022 uzak g\xF6r\xFCn\xFCm")}function Nf(i,e=!0){let t=new rn({vertexColors:!0,roughness:.58,metalness:.17}),n=new rn({vertexColors:!0,roughness:.32,metalness:.46}),s=new rn({vertexColors:!0,roughness:.27,metalness:.04}),r=new Pt,o=Fw(n),a=_w(n),c=Rw(t),l=e?bw(t):null;l&&(l.visible=!1,r.add(l));let A=Uw(t),h=Pw(s),f=Gw();h.add(f);let u=Ir.clone(),g=vs.map((U,k)=>Lw(k,s)),m=g.map((U,k)=>Xi.clone().add(Qn((k-1)*.112,.005,0))),p=g[0].clone(),d=yr.map(()=>Qn());r.name="Olta",r.add(Tw(t),o,a,c.obj);let B=new Pt,E=kw(t);B.add(r,A,h,...g,p),E.visible=!1,i.add(B,E);let w=new qe,C=new Le(new Float32Array((yr.length+29)*3),3);C.setUsage(jn),w.setAttribute("position",C);let Q=new Ni({color:15922389,transparent:!0,opacity:.77,depthWrite:!1}),v=new or(w,Q);v.name="Misina",v.frustumCulled=!1,v.renderOrder=3,B.add(v);function y(U){A.position.x=E.position.x=U,u.x=Ir.x+U;for(let k=0;k<m.length;k++)m[k].x=Xi.x+(k-1)*.112+U}function M(U,k){return E.visible=k&&U.distanceToSquared(u)>(E.visible?49:64),B.visible=!E.visible,E.visible}function x(U,k,P){c.bend(U,k),o.rotation.x=P,a.rotation.z=P*4.6,r.updateMatrix();for(let H=0;H<yr.length;H++)c.eye(H,d[H]).applyMatrix4(r.matrix)}let T=d.at(-1);function F(U,k,P){Q.color.setHex(P>.85?16746855:15922389);let H=0;for(let X of d)C.setXYZ(H++,X.x,X.y,X.z);for(let X=1;X<=28;X++){let O=X/28;C.setXYZ(H++,T.x+(U.x-T.x)*O,T.y+(U.y-T.y)*O-4*O*(1-O)*k,T.z+(U.z-T.z)*O)}p.visible&&C.setXYZ(H++,p.position.x,p.position.y,p.position.z),w.setDrawRange(0,H),C.needsUpdate=!0}return{rod:r,bob:h,baits:g,rest:m,onLine:p,pose:x,tip:T,thread:F,distant:M,glove:l,grip:u,setStation:y,lamp:f}}var{max:$t,min:ii,sin:je,cos:zn,abs:Yo,sqrt:Hf,PI:Ot,atan2:br}=Math,{clamp:Jn,lerp:Ds,smoothstep:Yt}=Vn,bt=(i,e,t)=>new _(i,e,t),ys=["left","right"],Tr=Ot*2,Nw=()=>({left:"",right:""}),Yh=[.52,.39,.17],Of=(i,e,t)=>1-Yt(Yo(i-e),0,t),Hw=new lt().setFromAxisAngle(bt(1,0,0),.22),_r=(i,e)=>Jn(i,-e,e),Oo=i=>i.point||i.position,Vh=()=>({present:!1,grip:!1,trigger:!1,object:"",index:-1,angle:0,opening:0,absent:0,turn:0,wound:0,dir:0}),Yf=bt(0,0,1).applyEuler(new Ft(.304,-.093,0,"YXZ")),Fr={rack:["Oltay\u0131 al","Sa\u011Fdaki oltay\u0131 al. Soldaki kutudan yem se\xE7ebilirsin."],ready:["At\u0131\u015F yap","Bas\u0131l\u0131 tut, g\xF6le do\u011Fru b\u0131rak."],casting:["At\u0131\u015F","\u015Eamand\u0131ray\u0131 izle."],waiting:["Misina sar","\u015Eamand\u0131ra batt\u0131\u011F\u0131nda \xE7ek."],bite:["\u015Eimdi \xE7ek!","Hemen \xE7ek, bal\u0131k yemi ald\u0131!"],fight:["Misina sar","Bas\u0131l\u0131 tutarak sar. Gerilim y\xFCkselince b\u0131rak."],lost:["Tekrar dene","Bal\u0131k kurtuldu."],landed:["Av\u0131n",""]},Vf={rack:"Sa\u011Fdaki mantar sap\u0131 kavra veya teti\u011Fe bas.",ready:"Teti\u011Fi bas\u0131l\u0131 tut, kam\u0131\u015F\u0131 g\xF6le savurup teti\u011Fi b\u0131rak.",casting:"\u015Eamand\u0131ray\u0131 izle.",waiting:"\u015Eamand\u0131ra bat\u0131nca bile\u011Fini yukar\u0131 kald\u0131r.",bite:"Kam\u0131\u015F\u0131 kald\u0131r veya teti\u011Fe bas!",fight:"Di\u011Fer elinle kolu \xE7evir veya teti\u011Fi bas\u0131l\u0131 tut.",lost:"Yeniden at\u0131\u015F yap.",landed:"Di\u011Fer elinle tutup b\u0131rak veya A / X ile suya b\u0131rak."},zf={rack:"Sap\u0131 ba\u015F ve orta parmakla kavra.",ready:"Geri \xE7ekip \xF6ne savur. Ba\u015F ve i\u015Faret parma\u011F\u0131yla da atabilirsin.",bite:"Bile\u011Fini kald\u0131r veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir.",fight:"Di\u011Fer elinle sar veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir.",landed:"Bal\u0131\u011F\u0131 di\u011Fer elinle kavra, suya b\u0131rakmak i\xE7in elini a\xE7."};function Jf({scene:i,emit:e=()=>{},desktopGlove:t=!0,recentSpecies:n=[]}){let s=Nf(i,t),{rod:r,bob:o,baits:a,rest:c,onLine:l,tip:A,grip:h}=s,f=bt(0,.01,13.04),u=If(),g=kf(i),m=new lt,p=new lt,d=.97,B=!1,E=!1,w=n.slice(0,3),C=wi(),Q=!1,v=bt(),y=bt(),M=bt(),x=new lt,T=0,F=0,U=0,k=0,P=1,H=0,X=0,O=0,se=!1;u.visible=!1,i.add(u);let R={phase:"rack",label:Fr.rack[0],hint:Fr.rack[1],bait:vs[0],charge:0,tension:0,species:"",canRelease:!1,distance:0,count:0,weight:0,length:0,report:"",held:Nw(),xr:!1},ue={left:Vh(),right:Vh()},Fe={left:null,right:null},Ke=bt(0,2.24,14.4),$e=new lt,Oe=bt(),z=bt(),j=bt(),ve=bt(),Ie=bt(),ie=bt(),ze=bt(),V=bt(),b=bt(),De=new lt,Me=new lt,fe=new Ft(0,0,0,"YXZ"),Ee=bt(),Xe=bt(),we=bt(),We=bt(),wt=bt(),st=0,I=0,D="",Y=!1,$=0,ne=0,q=!1,be=!1,Ae=1,ge=0,Te=0,ae=0,me=0,Pe=.5,Ue=0,Be=0,Je=0,L=0,ce=0,he=0,ye=0,oe=0,te=0,Ce=1,Ye=.5,ft=1,ot=0,hn=0,An=0,Ss=0,vn=0,Is=0,Rr=1,bs=0,Dn=0,Ut="",un=0,Ur="",fn=0,ji=0,si=0,Wn=0,Ts=!0,_s,Fs,S=J=>Math.imul(J,1664525)+1013904223>>>0,G=()=>(_s=S(_s))/4294967296;function W(J=0,Z=74553){if(!Number.isFinite(J)||Yo(J)>7.5)throw new RangeError("\u0130skele konumu");Se(),_s=Z>>>0,Fs=_s^13057,w.splice(0,w.length,...n.slice(0,3)),f.x=J,s.setStation(J),Ve(),Pe=.5,oe=0,Ue=Be=0;for(let re of ys)Fe[re]=null,ue[re]=Vh();R.xr=!1,r.position.copy(h),r.rotation.set(.304,-.093,0,"YXZ"),r.scale.x=1,s.pose(0,0,Pe),Kh()}function K(J){s.lamp.visible=Q=!!J,u.material.color.setScalar(Q&&R.phase==="landed"?1.72:1)}function N(){let J=Fe[D==="left"?"right":"left"],Z=new Array(15);r.position.toArray(Z,0),A.toArray(Z,3),o.position.toArray(Z,6),(u.visible?u.position:o.position).toArray(Z,9),(J?Oo(J):r.position).toArray(Z,12);let re=u.visible&&(R.phase==="landed"||R.phase==="fight");return{phase:R.phase,points:Z,species:re?C.id:"",length:re?U:0,weight:re?k:0}}function ee(J,Z=r.position,re=.5,le=D||"right"){e(J,{x:Z.x,y:Z.y,z:Z.z,strength:re,side:le})}function de(J){R.phase=J,I=0,R.canRelease=!1,u.material.color.setScalar(Q&&J==="landed"?1.72:1),(J==="rack"||J==="ready")&&(R.species=""),R.label=Fr[J][0],R.hint=R.xr?Vf[J]:Fr[J][1]}function Qe(J,Z){J&&(R.held[J]=Z,ue[J].object=Z)}function Se(){D&&ee("drop");for(let J of ys)Qe(J,""),ue[J].opening=0;D=Ut="",be=q=Y=!1,Wn=si=ye=he=L=Je=ce=ji=ge=un=te=$=0,we.set(0,0,0),T=U=k=H=X=O=0,R.distance=R.weight=R.length=R.tension=R.charge=0,R.report="",u.visible=!1,g.hide(),o.visible=l.visible=!0,Ts=!0,de("rack"),Ve()}function ke(){de("ready"),!un&&!O&&(u.visible=!1),X=H=0,be=!1,Wn=si=ye=he=L=Je=ce=ji=ge=0,R.distance=R.charge=R.tension=0;for(let J of ys)ue[J].object==="crank"&&Qe(J,"")}function Ve(){a.forEach((J,Z)=>{J.position.copy(c[Z]),J.rotation.set(0,0,0)}),l.geometry=a[ne].geometry,l.rotation.x=Ot*.5}function Ge(J,Z){R.phase!=="rack"&&R.phase!=="ready"||(ne=J,R.bait=vs[J],te=2.65,l.geometry=a[J].geometry,ee("bait",a[J].position,.45,Z))}function et(J="",Z=!1){D=J,Y=Z,D&&Qe(D,"rod"),ke(),Ts=!0,ee("grab",h,.5)}function ht(){if(R.phase!=="ready")return;be=!1;let J=Jn(.1+R.charge*.9+.042*Wn,0,1);Oe.set(0,0,-1).applyQuaternion(R.xr?r.quaternion:$e),R.xr&&Wn>2&&We.z<-.15&&(z.copy(We),z.y=0,z.normalize(),Oe.lerp(z,.32)),Te=_r(br(Oe.x,-Oe.z),1.025),j.set(je(Te),0,-zn(Te));let Z=(j.x/27)**2+(j.z/17.5)**2,re=2*(f.x*j.x/729+f.z*j.z/17.5**2),le=(f.x/27)**2+(f.z/17.5)**2-1;ae=(-re+Hf(re*re-4*Z*le))/(2*Z);for(let He=1.5;He<ae;He+=.35){let At=f.x+He*j.x,mt=f.z+He*j.z,zt=ii(2.35,.31*He);if(Mi(At,mt)>.88||Mi(At+zt*j.z,mt-zt*j.x)>.92||Mi(At-zt*j.z,mt+zt*j.x)>.92){ae=He;break}}ge=ii(ae-1.6,6.8+18*J),T=ge,F=ne,ve.copy(f).addScaledVector(j,ge),Ie.copy(o.position),(Ie.y<.1||Ie.distanceTo(r.position)>3.4)&&Ie.copy(A),Ie.y=$t(.35,Ie.y),Ae=.59+ge*.031,R.charge=R.weight=R.length=0,R.report="",te=fn=0,de("casting"),ee("cast",A,J)}function Qt(){de("waiting"),g.hide(),me=3.5+G()*2.8+[.5,0,-.35][F];let J=G(),Z=.96+G()*.26;Fs=S(Fs),C=Wu(F,T,Q,w,Fs/4294967296),u.userData.setDetail(!1),u.userData.setSpecies(C.id),U=Math.round(C.base+J*C.span+ge*C.depth+[3,1,0][F]),k=+(U**3*Z*C.build/1e5).toFixed(2),u.scale.setScalar(U/52),u.visible=!0,P=Math.abs(Te)>.28?Math.sign(Te):U%2?1:-1,X=H=O=un=0,se=!1,Wh(me),fn=1.2,R.distance=ge,ee("splash",ve,.45)}function pt(){de("bite"),X=0,Ie.copy(ie),fn=.32,ee("bite",ie,.88),ee("ripple",ie,.69)}function ut(){R.phase==="bite"&&(R.species=C.id,R.length=U,R.weight=k,y.copy(v),x.copy(u.quaternion),ie.copy(v),de("fight"),R.tension=.4,ji=.65,ce=L=Je=he=0,Ye=Jn((k-.4)/1.7,0,1),Ce=1,ft=(1.39+.58*G()-.21*Ye)*C.turn,Dn=G()*Tr,Vt(!0),ee("hook",ie,1),ee("splash",ie,.63),fn=.22)}function Ne(J){Ur=J,de("lost"),O=1.68,V.copy(u.position),Me.copy(u.quaternion),M.set(-V.x*.13-P*.46,0,-V.z*.13-.35).normalize(),Ie.copy(ie),ee("lost",ie,.58),ee("splash",ie,.28)}function Et(){de("landed"),R.distance=R.tension=0,R.count++,q=!1,w.unshift(C.id),w.length=ii(3,w.length),R.report=C.name+" \xB7 "+R.length+" cm \xB7 "+R.weight.toFixed(2).replace(".",",")+" kg",V.copy(u.position),Me.copy(u.quaternion),g.support(u,k,0,D==="left",1);for(let le of ys)ue[le].object==="crank"&&Qe(le,"");let{x:J,y:Z,z:re}=u.position;e("land",{x:J,y:Z,z:re,side:D||"right",strength:.8,length:U,weight:k,species:C.id,bait:vs[F],castDistance:T})}function rt(){R.canRelease&&(B=!!Ut,E=!1,Ut&&Qe(Ut,""),Ut="",un=d,V.copy(u.position),m.copy(u.quaternion),p.setFromAxisAngle(Oe.set(0,1,0),D==="left"?Ot:0),b.set(f.x+_r(u.position.x-f.x,1.4),ii(-.055,u.position.y),12.48),ke())}function Xt(J,Z=!0){if(R.phase==="landed"){J==="release"&&Z&&rt();return}if(J==="reset"&&Z){Se();return}if(J==="bait"&&Z){Ge((ne+1)%vs.length,"left");return}if(!(J!=="primary"||Z===q)){if(q=Z,!Z){be&&ht();return}switch(R.phase){case"rack":et();break;case"ready":be=!0;break;case"bite":ut();break;case"lost":ke();break}}}function Si(J){let Z=J.side,re=Oo(J),le=ue[Z];if(Z===D){Y=!1;return}if(R.canRelease&&Z!==D&&!Ut&&re.distanceToSquared(u.position)<.28**2){Qe(Z,"fish"),Ut=Z,ee("grab",re,.47,Z);return}if(R.phase==="rack"||R.phase==="ready"){let He=-1,At=.165**2;for(let mt=0;mt<3;mt++){let zt=re.distanceToSquared(a[mt].position);zt<At&&!ys.some(es=>ue[es].object==="bait"&&ue[es].index===mt)&&(At=zt,He=mt)}if(He>=0){Qe(Z,"bait"),le.index=He,ee("grab",re,.27,Z);return}}if(R.phase==="rack"&&(z.copy(re).sub(h),z.addScaledVector(Yf,-Jn(z.dot(Yf),-.103,.124)),z.lengthSq()<(J.hand?.086:.126)**2)){et(Z);return}if(D&&R.phase!=="landed"&&R.phase!=="lost"){z.copy(re).sub(r.position).applyQuaternion(De.copy(r.quaternion).invert()),z.x*=r.scale.x,z.sub(Ki);let He=z.y-Di*zn(Pe),At=z.z-Di*je(Pe);z.x**2+He*He+At*At<(J.hand?.078:.106)**2&&(Qe(Z,"crank"),le.angle=br(z.z,z.y),le.dir=le.turn=le.wound=0,ee("grab",re,.29,Z))}}function Zt(J){let Z=ue[J];if(Z.object==="rod"){R.phase==="landed"?Y=!0:Y||Se();return}if(Z.object==="fish"){rt();return}if(Z.object==="bait"){let re=a[Z.index],le=re.position;le.distanceToSquared(r.position)<.3**2||le.distanceToSquared(l.position)<.33**2?Ge(Z.index,J):ee("drop",le,.15,J),le.copy(c[Z.index]),re.rotation.set(0,0,0),Z.index=-1}Qe(J,"")}function $i(J,Z){Fe.left=Fe.right=null;for(let re of J)(re.side==="left"||re.side==="right")&&(Fe[re.side]=re);D&&!Fe[D]?($+=Z,si=Wn=0,$>.45&&R.phase!=="landed"&&Se()):$=0;for(let re of ys){let le=ue[re],He=Fe[re];if(!He){if(le.absent+=Z,re===D&&$<.45||le.object&&re!==D&&le.absent<.21)continue;le.object==="fish"?(Ut="",Qe(re,"")):le.present&&re!==D&&le.object&&Zt(re),le.present=le.grip=le.trigger=!1;continue}le.absent>0&&le.object==="crank"&&(le.angle=NaN),le.present=!0,le.absent=0;let At=le.object;if(He.grip&&!le.grip&&(le.opening=0,Si(He)),!He.grip&&le.grip&&(He.hand&&le.object==="rod"?le.opening=.18:Zt(re)),le.opening>0&&(He.trigger?(le.opening=0,Y=!0):(le.opening-=Z)<=0&&Zt(re)),le.object==="bait"){let mt=a[le.index];mt.position.copy(Oo(He)),mt.quaternion.copy(He.quaternion)}He.trigger&&!le.trigger&&le.object!=="bait"&&!(At===""&&le.object==="rod")&&(R.phase==="rack"?et(re,!0):re===D&&Xt("primary",!0)),!He.trigger&&le.trigger&&re===D&&Xt("primary",!1),le.grip=!!He.grip,le.trigger=!!He.trigger}}function Ct(J){let Z=R.phase,re=Fe[D];s.glove&&(s.glove.visible=Z!=="rack"&&!R.xr);let le=.019;if(Z==="rack")r.position.copy(h),r.rotation.set(.304,-.093,0,"YXZ"),r.scale.x=1;else if(re)r.position.copy(re.position),r.quaternion.copy(re.quaternion).multiply(Hw),r.scale.x=D==="left"?-1:1;else if(!D){r.scale.x=1;let At=.083+.011*je(st*1.5),mt=-.092,zt=.192;Z==="ready"&&(At+=.79*R.charge),Z==="casting"&&(At+=.23*Math.exp(-4*I)*zn(13*I)),(Z==="waiting"||Z==="bite")&&(At-=.051),Z==="fight"&&(At+=.16+.31*ji+.025*je(7*I),mt+=.094*je(I*1.57),zt=.21),Z==="landed"&&(At=.33,mt=-.19,zt=.304),fe.setFromQuaternion($e,"YXZ"),r.position.set(zt,-.136,-.592).applyQuaternion($e).add(Ke),r.rotation.set(Jn(fe.x+At,-.34,1.15),fe.y+mt,-.13,"YXZ")}Z==="casting"&&(le+=Math.exp(-I*5)*.205*je(I*15)),Z==="bite"&&(le+=.068+.049*je(16*I)),Z==="fight"&&(le+=.082+.51*R.tension+.052*je(I*11)),Z==="landed"&&!Ut&&(le+=.019),z.copy(ie).sub(r.position).applyQuaternion(De.copy(r.quaternion).invert());let He=Z==="fight"?_r(z.x/$t(2,ge),.72):0;Ue=Ds(Ue,.6*le*He*r.scale.x,1-Math.exp(-J*13)),Be=Ds(Be,-le,1-Math.exp(-J*17)),s.pose(Ue,Be,Pe)}function dn(J){!D||!Fe[D]||Ts||J<1e-4?(we.set(0,0,0),Ts=!!D&&!Fe[D]):(wt.copy(A).sub(Ee).multiplyScalar(.63/J),wt.addScaledVector(Oe.copy(r.position).sub(Xe),.37/J).clampLength(0,16),we.lerp(wt,1-Math.exp(-J*24)),si=$t(0,si-J),Wn*=Math.exp(-J*5),(we.z>1.4||we.y>2.7)&&(si=.82),-we.z>Wn&&(Wn=-we.z,We.copy(we)),R.phase==="ready"&&I>.42&&!be&&si>0&&we.z<-3.6&&A.z<r.position.z-.55&&ht(),R.phase==="bite"&&we.y>1.75&&we.z>-.65&&ut()),Ee.copy(A),Xe.copy(r.position),ye=0;for(let Z of ys){let re=ue[Z],le=Fe[Z];if(re.object!=="crank"||!le)continue;if(z.copy(Oo(le)).sub(r.position).applyQuaternion(De.copy(r.quaternion).invert()),z.x*=r.scale.x,z.sub(Ki),z.lengthSq()>.224**2||Yo(z.x)>.15){Qe(Z,"");continue}if(z.y**2+z.z**2<(Di*.38)**2){re.angle=NaN;continue}let He=br(z.z,z.y),At=He-re.angle;if(re.angle=He,!Number.isFinite(At)||Yo(br(je(At),zn(At)))>1.64)continue;let mt=_r(br(je(At),zn(At)),J*18);re.turn+=mt,!re.dir&&Yo(re.turn)>.28&&(re.dir=Math.sign(re.turn)),re.dir&&(ye=ii(J*18,$t(0,re.turn*re.dir-re.wound)),re.wound+=ye,Pe+=ye*re.dir)}}function cn(J){let Z=q?1.55:0;Z&&ye===0&&(Pe+=Z*Tr*J);let re=$t(Z,ye/$t(1e-4,J*Tr)),le=Math.floor(Pe*3/Tr);re>.3&&le!==oe&&ee("reel",r.position,.11,ue.left.object==="crank"?"left":ue.right.object==="crank"?"right":D||"right"),oe=le,he=Ds(he,ii(1.27,re/1.38),1-Math.exp(-J*16))}function Vt(J=!1){ot=I+(J?1.14+G()*.91:1.13+G()*2.14+(1-Ce)*1.48),hn=.18+G()*.155+(1-Ce)*.17,An=(.52+.48*Ce+.24*Ye+.26*G())*C.run,Ss=.32+.39*G(),vn=ot+hn+An+Ss,Is=(.86+.14*Ce)*(.954+.085*G()),Rr=G()>.5?1:-1,bs=G()<C.jump*Ce?(.24+.31*G())*(.64+.36*Ce):0}function en(J){cn(J),I>=vn&&Vt();let Z=I-ot,re=Is*Yt(Z,0,hn)*(1-Yt(I,vn-Ss,vn));re>.42&&ce<=.42&&ee("pull",ie,.72),ce=re,ji*=Math.exp(-J*6),Ce=$t(.17,Ce-J*(.013+.028*re+.027*R.tension+.011*he)/(.81+.54*Ye)),Dn+=J*ft*(.79+.21*Ce);let le=.7*je(Dn)+.19*je(2.24*Dn),He=Ds(le,Rr,.57*re),At=_r((A.x-r.position.x)*He*.39,1),mt=_r(we.y*.018,.13),es=.11+.028*je(Dn*2.1)+re*(.535+.145*Ce+.094*Ye+At*.11)+he*.439+mt;if(R.tension=Jn(Ds(R.tension,es,1-Math.exp(-J*4.35)),.02,1),L=$t(0,L+J*(R.tension>.994?1:-3)),Je=$t(0,Je+J*(he<.055&&we.y<.46?1:-2)),L>.61){Ne("Misina koptu. Gerilim art\u0131nca sarmay\u0131 b\u0131rak.");return}if(Je>5.8){Ne("Misina gev\u015Fedi. Bal\u0131k kurtuldu.");return}let cl=re*(1.25+.55*Ye)*Ce+.115,ll=(2.21-.25*Ye+.44*(1-Ce))*he*(1-re*.4)-cl;ge=Jn(ge-J*ll,.73,ae-.71),R.distance=ge;let Xh=ii(ge*.19,1.89)*He*Yt(I,0,.7),Zh=Jn((Z-.04)/(hn+An+.11),0,1),hl=bs?je(Ot*Zh)**2:0;ie.copy(f).addScaledVector(j,ge),ie.x-=j.z*Xh,ie.z+=j.x*Xh,ie.y=-.032+.035*je(I*11)+bs*hl;let zo=Yt(I,0,.41);zo<1&&ie.lerp(y,1-zo);let id=-Ot*.5-Te+.94*zn(Dn)+.34*zn(2.24*Dn),sd=.27-.12*zn(6*I)+.66*je(Tr*Zh)*Hf(hl);u.rotation.set(0,id,sd,"YXZ"),zo<1&&u.quaternion.slerp(x,1-zo),al(ie,1.1+.6*Ce+re*1.62),I>fn&&hl<.16&&(ee("ripple",ie,.47+.3*re),re>.68&&ee("splash",ie,.46),fn=I+.34),ge<=.75&&Et()}function Lr(J,Z){R.canRelease=I>=.8,u.userData.setDetail(!0);let re=Ut&&Fe[Ut];if(Ut)g.withdraw(J),re&&(u.position.copy(Oo(re)),u.quaternion.copy(re.quaternion),u.rotateZ(Ut==="right"?.26:-.26),u.rotateY(Ut==="right"?Ot:0));else{let le=Yt(I,0,.77),He=u.scale.x,At=!R.xr&&Z.aspect<.86,mt=.778+.085*$t(0,He-.9),zt=At?$t(mt,(.35+.65*He)*.354/(Z.aspect*Math.tan(Z.fov*Ot/360))):mt;ze.set(At?0:D==="left"?.043:-.044,(-.137+.009*je(3*I)-.012*Ye)*zt/mt,-zt).applyQuaternion($e).add(Ke),D&&(Oe.copy(r.position).sub(Ke).clampLength(0,.69),ze.addScaledVector(Oe,.11),ze.y-=.062),u.position.lerpVectors(V,ze,le),u.position.y+=.071*je(Ot*le),u.quaternion.copy($e),u.rotateX(.017*je(4*I)),u.rotateZ((D==="left"?-1:1)*(.16+.014*je(3*I))),D==="left"&&u.rotateY(Ot),le<1&&u.quaternion.slerp(Me,1-le),g.support(u,k,I,D==="left",1-Yt(I,0,.28))}u.userData.swim(st,.27+.13*je(I*3)),ie.copy(u.position).add(Oe.set(.26*u.scale.x,0,0).applyQuaternion(u.quaternion))}function ri(J){un=$t(0,un-J);let Z=1-un/d,re=Yt(Z,0,.76),le=Yt(Z,.83,1);u.position.lerpVectors(V,b,Yt(Z,0,.61)),u.position.y=Ds(V.y,b.y,re)-.225*le,u.position.z-=.34*le,u.quaternion.copy(m).slerp(p,re),u.rotateY((D==="left"?-1:1)*1.34*Yt(Z,.79,1)),u.rotateZ(-.32*le),u.userData.swim(st,.2+1.84*le),B?g.withdraw(J):Z<.94?g.support(u,k,1,D==="left",Yt(Z,.72,.92)):g.hide(),!E&&re>=.98&&(E=!0,ee("release",b,.18),ee("splash",b,.12),ee("ripple",b,.39)),un||(u.visible=!1,g.hide())}function al(J,Z){u.position.copy(J).sub(Oe.set(.26*u.scale.x,.003*u.scale.x,0).applyQuaternion(u.quaternion));let re=u.position.distanceToSquared(Ke);re>32?u.userData.setDetail(!1):re<24&&u.userData.setDetail(!0),u.userData.swim(st,Z)}function Wh(J){let Z=Jn(1-J/me,0,1),re=1-Yt(J,0,.45),le=Yt(me-J,0,me-1.13),He=1-le,At=(.144-X*.133)*(1-re),mt=P*(He*2.6+At+.057*je(le*Ot*2)),zt=.42*je(le*Ot)+.26*He;v.copy(ie),v.x+=j.z*mt+j.x*zt,v.z-=j.x*mt-j.z*zt;let es=Yh[F],cl=es+4.5*(1-Yt(Z,0,.36))-(es-.125)*je(Ot*le)+.028*(1-re)*(1-X)*je(st*4);v.y-=cl;let ll=(P<0?Ot:0)-Te+P*.43*zn(le*Ot)-P*.35*X;u.rotation.set(.09*je(Z*Tr),ll,.12+.64*He-.34*je(Ot*le),"YXZ"),al(v,.72+1.15*He+X*.89+re*.84),!se&&le>.48&&(se=!0,ee("ripple",u.position,.17))}function jf(){let J=Yt(I,0,.18);ie.copy(Ie),ie.y=Ds(Ie.y,-.158*o.scale.y-.055+.035*je(I*12),J);let Z=P*.18*J*je(I*4);ie.x-=j.z*Z,ie.z+=j.x*Z,v.copy(ie),v.y-=Yh[F],u.rotation.set(.083*je(I*11),(P<0?Ot:0)-Te-P*(.43+.4*je(I*4)),.12+.21*je(I*6),"YXZ"),al(v,1.18+.51*zn(I*11))}function $f(J){O=$t(0,O-J);let Z=1-O/1.68,re=Yt(Z,0,.17);u.rotation.set(.15*je(Ot*Z),br(-M.z,M.x),-.28-.87*Z,"YXZ"),re<1&&u.quaternion.slerp(Me,1-re),u.position.copy(V).addScaledVector(M,3.14*Z*(1.37-.37*Z)),u.position.y-=.58*Z+4.8*Z*Z,u.userData.swim(st,3.1-Z),Z>=1&&(u.visible=!1)}function ed(J){if(cn(J),ge-=J*he*1.37,ge<1.29){ke();return}R.distance=ge;let Z=$t(0,me-I);X=.87*Of(Z,.94,.18)+Of(Z,.51,.14),ie.copy(f).addScaledVector(j,ge),ie.y=.022+.011*je(st*3.54)+.009*je(st*4.1+.47)-.035*X,ie.x+=.044*je(I*1.96)+.023*X*P,Wh(Z),H===0&&Z<=.98||H===1&&Z<=.55?(ee("ripple",ie,H===0?.21:.29),H++,fn=I+.68):I>fn&&Z>1.2&&(ee("ripple",ie,.11),fn=I+1.2),I>=me&&pt()}function Kh(){let J=R.phase,Z=J==="waiting"||J==="bite",re=J==="fight"||J==="landed"&&!Ut;o.visible=!re,l.visible=J==="ready"||J==="rack"||J==="casting"||Z;let le=.011;if(J==="rack"||J==="ready"||Ut){let He=Jn(A.y-.34,.18,.61);ie.set(-we.x*.024+.022*je(st*1.12),-He,.029*je(st*2)-we.z*.024),ie.clampLength(He,He).add(A),ie.y=$t(.16,ie.y)}else if(J==="casting"){let He=ii(1,I/Ae);ie.lerpVectors(Ie,ve,He),ie.y+=4.905*Ae*Ae*He*(1-He),le=.43*je(He*Ot)+.04}else if(J==="lost"){ze.copy(A),ze.y-=.55;let He=Yt(I,0,.76);ie.lerpVectors(Ie,ze,He),ie.y+=.71*je(Ot*He)}else J==="fight"?le=.088*(1-ii(1,R.tension)):J==="landed"?le=.104:Z&&(le=.043+.0052*ge);o.position.copy(ie),o.rotation.set(.083*je(st*3),0,.073*zn(st*2)+(J==="bite"?.68*Yt(I,0,.18):.19*X*P)),o.scale.setScalar(Z||J==="casting"?1+.045*$t(0,ge-6):1),l.position.copy(ie),l.position.y-=Z?Yh[F]:.21,l.rotation.y=.35*je(st*1.1),s.thread(ie,le,R.tension)}function td(){let J=R.phase;R.label=Fr[J][0],R.hint=R.xr?Vf[J]:Fr[J][1];let Z=(Fe[D]||Fe.right||Fe.left)?.hand;Z&&zf[J]&&(R.hint=zf[J]),J==="lost"&&(R.hint=Ur),J==="ready"&&be&&(R.label="B\u0131rak",R.hint=Z?"\u0130\u015Faret parma\u011F\u0131n\u0131 a\xE7.":R.xr?"\u015Eimdi teti\u011Fi b\u0131rak.":"Atmak i\xE7in b\u0131rak."),J==="fight"&&(R.tension>.775?(R.label="Gev\u015Fet",R.hint="Sarmay\u0131 b\u0131rak. Kam\u0131\u015F\u0131 biraz indir."):Je>3.25&&(R.label="\xC7abuk sar",R.hint="Misina gev\u015Fiyor. Yeniden sar!")),J==="landed"&&!R.xr&&(R.hint=R.report),te>0&&!be&&(R.hint=Q?["Benekli alabal\u0131k \xB7 12\u201318 m","Levrek \xB7 8\u201312 m","Benekli alabal\u0131k \xB7 12\u201318 m"][ne]:["Alp alas\u0131 \xB7 18 m \xFCst\xFC","Levrek \xB7 8\u201312 m","G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131 \xB7 12\u201318 m"][ne]),(ue.left.object==="bait"||ue.right.object==="bait")&&(R.hint="Yemi sap\u0131n yan\u0131na getirip b\u0131rak.")}function nd(J,Z,re,le=[]){if(J=Jn(J,0,.08),st=Z,re.getWorldPosition(Ke),s.distant(Ke,R.phase==="rack"))return R;switch(re.getWorldQuaternion($e),R.phase!=="landed"&&R.xr!==!!le.length&&(le.length||!D||$>=.45)&&(R.phase!=="rack"&&Se(),R.xr=!!le.length),I+=J,te=$t(0,te-J),$i(le,J),be&&(R.charge=ii(1,R.charge+J/1.14)),Ct(J),dn(J),un&&ri(J),O&&$f(J),R.phase){case"casting":I>=Ae&&(ie.copy(ve),Qt());break;case"waiting":ed(J);break;case"bite":jf(),I>fn&&(ee("ripple",ie,.41),fn=I+.36),I>(R.xr?3.5:2.95)&&Ne("Bal\u0131k yemi b\u0131rakt\u0131. \u015Eamand\u0131ra bat\u0131nca \xE7ek.");break;case"fight":en(J);break;case"landed":Lr(J,re);break;case"lost":R.tension*=Math.exp(-J*6),I>3.5&&ke();break}return Kh(),td(),R}return W(),{update:nd,action:Xt,status:R,reset:Se,setStation:W,setNight:K,pose:N}}var Ow=[[0,7.5],[7.5,13.75],[13.75,15],[15,15.7],[15.7,15.9],[15.9,16.2],[16.2,16.6],[16.6,17],[17,17.6],[17.6,18.6],[18.6,19.5],[19.5,20.25]],Yw={grab:[5,.47,1.12,.11,1.5],drop:[5,.58,.77,.1,1.6],bait:[11,.4,1.3,.22,1.5],cast:[3,.66,1,.37,2],splash:[2,.91,1.27,.26,9],bite:[6,.85,1.07,.23,12],hook:[7,.48,1.19,.19,9],reel:[4,.45,1.07,.047,2],pull:[7,.4,.86,.21,8],land:[8,.68,.94,.38,2.8],release:[2,.69,.8,.39,4],lost:[6,.5,.66,.4,8],ripple:[6,.18,.78,.36,7]};function Wf(){let i,e,t,n,s=!1,r=0,o=0,a=0,c,l,A=Object.create(null),h=new lt,f=new _,u=new _,g=new _;function m(w,C,Q,v,y,M,x=1,T=!1,F=0){let[U,k]=Ow[w],P=i.createBufferSource(),H=i.createGain();P.buffer=t,P.playbackRate.value=Q,H.gain.value=C,P.connect(H);let X;Number.isFinite(v)&&Number.isFinite(y)&&Number.isFinite(M)?(X=i.createPanner(),X.panningModel="equalpower",X.refDistance=x,X.rolloffFactor=.82,X.distanceModel="inverse",X.setPosition(v,y,M),H.connect(X),X.connect(e)):H.connect(e);let O=i.currentTime+F;return T?(P.loop=!0,P.loopStart=U,P.loopEnd=k,P.start(O,U+(k-U)*Math.random())):(r++,P.onended=()=>{r--,P.disconnect(),H.disconnect(),X?.disconnect()},P.start(O,U,k-U)),H.gain}async function p(){let w=await fetch("./assets/sound-shore.wav");if(!w.ok)throw Error(String(w.status));t=await i.decodeAudioData(await w.arrayBuffer()),c=m(0,.097,.94,void 0,0,0,1,!0),m(0,.073,1.06,14,5,5,11,!0),l=m(1,.148,.933,-3,0,12.6,3.7,!0),m(1,.143,1.074,3.8,0,11,4.7,!0),o=i.currentTime+3.6,a=i.currentTime+1.2,s&&e.gain.setTargetAtTime(.77,i.currentTime,.27)}function d(w){s=!!w;let C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!C||!s&&!i))try{i||(i=new C({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,e.connect(i.destination)),s&&(i.state!=="running"&&i.resume().catch(()=>{}),n||(n=p().catch(()=>{n=null,t=null}))),e.gain.setTargetAtTime(s&&t?.77:0,i.currentTime,s?.092:.024)}catch{s=!1}}function B(w,C={}){let Q=Yw[w];if(!s||!t||!Q||r>=17)return;let v=i.currentTime,[y,M,x,T,F]=Q;if(v-(A[w]??-100)<T)return;A[w]=v;let U=Math.min(1,Math.max(0,C.strength??.75)),{x:k,y:P,z:H}=C,X=M*(.48+.52*U);m(y,X,x*(.92+.16*Math.random()),k,P,H,F),(w==="bite"||w==="hook")&&m(4,.27,w==="bite"?1.41:.9,k,P,H,12,!1,.06),(w==="grab"||w==="drop")&&m(11,.16,1.36,k,P,H,1.5,!1,.016)}function E(w,C,Q){if(!s||!t||!Q||i.state!=="running")return;Q.getWorldPosition?Q.getWorldPosition(g):g.copy(Q.position),Q.getWorldQuaternion?Q.getWorldQuaternion(h):h.copy(Q.quaternion),f.set(0,0,-1).applyQuaternion(h),u.set(0,1,0).applyQuaternion(h);let v=i.listener;v.positionX?(v.positionX.value=g.x,v.positionY.value=g.y,v.positionZ.value=g.z,v.forwardX.value=f.x,v.forwardY.value=f.y,v.forwardZ.value=f.z,v.upX.value=u.x,v.upY.value=u.y,v.upZ.value=u.z):(v.setPosition(g.x,g.y,g.z),v.setOrientation(f.x,f.y,f.z,u.x,u.y,u.z));let y=i.currentTime;if(y>=o){let M=Math.random()*Math.PI*2;m(Math.random()<.62?9:10,.073,.87+Math.random()*.26,22*Math.sin(M),6,17*Math.cos(M),13),o=y+8.4+19.7*Math.random()}if(y>=a){let M=Math.random()>.5?1:-1;m(8,.076,.65+Math.random()*.26,M*(2+Math.random()*4),0,14+Math.random()*4,4),c.setTargetAtTime(.067+Math.random()*.053,y,1.7),l.setTargetAtTime(.102+Math.random()*.069,y,1.5),a=y+2.7+4.5*Math.random()}}return{enable:d,emit:B,update:E}}var Zi=_,zh=lt,ol=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip",...["index","middle","ring","pinky"].flatMap(i=>["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(e=>i+"-finger-"+e))],Vw=[4,9,14,19,24],zw=new Zi(0,1,0),Jw=new Zi,qi=new Zi,Kf=new Zi,Jh=new zh,Xf=new ct;function Zf(i,e){let t=new kn(new xn(1,8,5),new rn({roughness:.78}),32);t.frustumCulled=!1,t.visible=!1,i.add(t);let n=new pe(2114388),s=new pe(16294219),r=new pe(3562600),o={side:e,position:new Zi,quaternion:new zh,grip:!1,trigger:!1,hand:!1,point:new Zi},a=ol.map(()=>new Zi),c=new zh,l=new Zi,A=e==="left"?-1:1;function h(g,m,p,d,B,E){Xf.compose(g,m,l.set(p,d,B)),t.setMatrixAt(t.count,Xf),t.setColorAt(t.count++,E)}function f(){let{position:g,quaternion:m,grip:p,trigger:d,hand:B}=o,E=(w,C,Q)=>Jw.set(w*A,C,Q).applyQuaternion(m).add(g);if(t.visible=!0,t.count=0,B)for(let w=1;w<ol.length;w++){let C=a[w],Q=a[w===1||w%5===0?0:w-1];qi.subVectors(C,Q);let v=qi.length();if(v>.21||v<.002)continue;let y=w%5===0?.014:.009;Jh.setFromUnitVectors(zw,qi.normalize()),h(Kf.addVectors(Q,C).multiplyScalar(.5),Jh,y,v*.52+.006,y,Vw.includes(w)?s:r)}else{h(E(.026,-.002,.019),m,.034,.055,.06,n),h(E(.035,-.026,.072),m,.034,.049,.042,r),h(E(.035,-.024,.086),m,.036,.051,.017,s);for(let w=0;w<4;w++){let C=.031-w*.023,Q=w?p:d||p;h(E(.006,C,-.027),m,.03,.013,.017,r),h(E(-.019,C,Q?-.011:-.048),m,.014,.012,Q?.027:.032,Q?n:r)}h(E(-.015,.042,.007),m,.029,.016,.022,s)}t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}function u(g,m,p,d){let B=g.hand,E=g.gripSpace&&m.getPose(g.gripSpace,p)?.transform;if(o.hand=!!B,B){for(let w=0;w<ol.length;w++){let C=B.get(ol[w]);if(!C)return null;let Q=m.getJointPose(C,p);if(!Q)return null;a[w].copy(Q.transform.position).applyMatrix4(d.matrixWorld)}o.point.lerpVectors(a[4],a[9],.5),o.position.lerpVectors(a[0],a[10],.71),o.grip=a[4].distanceTo(a[14])<(o.grip?.043:.026)||a[19].distanceTo(a[0])<(o.grip?.09:.071),o.trigger=a[4].distanceTo(a[9])<(o.trigger?.038:.023),o.grip&&!o.trigger&&o.point.lerpVectors(a[4],a[14],.5)}else{if(!E)return null;o.position.copy(E.position).applyMatrix4(d.matrixWorld),o.point.copy(o.position),o.grip=(g.gamepad?.buttons[1]?.value??0)>(o.grip?.3:.56),o.trigger=(g.gamepad?.buttons[0]?.value??0)>(o.trigger?.22:.54)}return E?o.quaternion.copy(d.quaternion).multiply(c.copy(E.orientation)):o.quaternion.setFromUnitVectors(qi.set(0,0,-1),Kf.subVectors(a[10],a[0]).normalize()),f(),o}return{mesh:t,pose:u}}function Ww(i){let e=document.createElement("canvas");e.width=1024,e.height=154;let t=e.getContext("2d"),n=new ho(e);n.colorSpace=Wt,n.minFilter=Cn,n.generateMipmaps=!1;let s=new it(new Nn(1.94,.292),new Gn({map:n,transparent:!0,depthWrite:!1}));s.position.set(0,1.14,11.78),s.rotation.x=-.32,s.visible=!1,i.add(s);let r="";return{mesh:s,update(o,a=!1,c=""){let l=o.xr?o.hint:"Sap\u0131 kavra  \xB7  El takibinde ba\u015F ve orta parma\u011F\u0131 birle\u015Ftir",A=Math.round(Math.min(1,o.phase==="fight"?o.tension:o.charge)*36),h=o.label+l+A+o.report+a+c;if(r===h)return;r=h,t.clearRect(0,0,1024,154),t.fillStyle="#0b232dd4",t.beginPath(),t.roundRect(0,0,1024,154,30),t.fill(),t.textAlign="center",t.font="bold 41px sans-serif",t.fillStyle="#ffcb87";let f=c&&["rack","ready","waiting","lost"].includes(o.phase);t.fillText(o.phase==="landed"?(a?"Yeni rekor \xB7 ":"")+o.report:o.label+(f?"     \u2022     "+c:""),512,54,955),t.font="34px sans-serif",t.fillStyle="#ffffff",t.fillText(l,512,108,972),t.fillStyle=o.tension>.77?"#ff7251":"#68ebcd",t.fillRect(44,130,26*A,8),n.needsUpdate=!0}}}function qf(i,e,t){let{rig:n,renderer:s,scene:r,cam:o}=i,a=s.xr;a.enabled=!0,a.cameraAutoUpdate=!1,a.setReferenceSpaceType("local-floor");let c={left:Zf(r,"left"),right:Zf(r,"right")},l=Ww(r),A=0,h=!1,f=!1,u=!1,g=null,m=[];async function p(){if(g)return;let C=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking","bounded-floor"]});g=C,C.addEventListener("end",()=>{g=null,l.mesh.visible=!1;for(let Q of Object.values(c))Q.mesh.visible=!1;n.rotation.set(0,0,0),n.position.set(A,.6,14.4),o.position.set(0,1.61,0),o.rotation.set(-.092,0,0,"YXZ"),h=f=u=!1,e.reset(),t(),queueMicrotask(i.resize)},{once:!0});try{await a.setSession(C),a.setFoveation?.(.5)}catch(Q){throw await C.end(),Q}l.mesh.visible=!0}function d(C){let Q=a.getReferenceSpace(),v=C.getViewerPose(Q);if(m.length=0,!v){for(let x of Object.values(c))x.mesh.visible=!1;return m}if(!h){let x=v.transform.position,T=new Ft().setFromQuaternion(Jh.copy(v.transform.orientation),"YXZ");n.rotation.y=-T.y,qi.set(x.x,x.y,x.z).applyQuaternion(n.quaternion),n.position.set(A-qi.x,.6+Math.max(0,1.52-qi.y),14.4-qi.z),h=!0}n.updateMatrixWorld(!0);for(let x of Object.values(c))x.mesh.visible=!1;let y=!1,M=!1;for(let x of g.inputSources){let T=x.handedness;if(!c[T])continue;let F=c[T].pose(x,C,Q,n);F&&m.push(F),y||=!!x.gamepad?.buttons[4]?.pressed,M||=!!x.gamepad?.buttons[5]?.pressed}return y&&!f&&e.action(e.status.phase==="landed"?"release":"bait"),M&&!u&&(e.action("reset"),h=!1),u=M,f=y,a.updateCamera(o),m}function B(C,Q){if(!(!g||!["grab","bait","cast","bite","hook","pull","land","lost","reel"].includes(C)))for(let v of g.inputSources)v.handedness===Q.side&&v.gamepad?.hapticActuators?.[0]?.pulse?.(Math.min(1,Q.strength||.3),C==="bite"?210:C==="reel"?12:72)?.catch?.(()=>{})}function E(C){A=C,l.mesh.position.x=C,h=!1}function w(){let v=new Uint8Array(870400),y=new Lt(34,640/340,.032,o.far);y.position.copy(i.head.position),y.quaternion.copy(i.head.quaternion),y.rotateX(-.245);let M=new Sn(640,340,{colorSpace:Wt}),x=s.getRenderTarget(),T=a.enabled,F=l.mesh.visible;try{a.enabled=!1,l.mesh.visible=!1,s.setRenderTarget(M),s.render(r,y),s.readRenderTargetPixels(M,0,0,640,340,v)}finally{s.setRenderTarget(x),a.enabled=T,l.mesh.visible=F,M.dispose()}let U=document.createElement("canvas");U.width=640,U.height=340;let k=U.getContext("2d"),P=k.createImageData(640,340);for(let H=0;H<340;H++)P.data.set(v.subarray(H*640*4,(H+1)*640*4),(340-H-1)*640*4);return k.putImageData(P,0,0),U}return{start:p,scan:d,pulse:B,show:l.update,setStation:E,snapshot:w}}var _e=i=>document.getElementById(i),Kw={waves:"M2 12q2-3 5 0t5 0q2-3 5 0t5 0M2 18q2-3 5 0t5 0q2-3 5 0t5 0M12 1v6m-3-3 3 3 3-3",crew:"M2 20v-1a6 6 0 0 1 12 0v1M8 3a4 4 0 1 0 .01 8A4 4 0 0 0 8 3M15 4a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 5 5v1",book:"M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3zM12 7v13",save:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",moon:"M20.5 14a9 9 0 0 1-11-11 9.4 9.4 0 1 0 11 11M17 2v6m-3-3h6M20 9v3m-1.5-1.5h3",dawn:"M7 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",hook:"M12 6V15a5 5 0 0 1-10 0v-4l4 4M12 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4 M16 4q6 3 5 10 M18 15l3 4 2-4",compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16.5 7.5l-3 6-6 3 3-6z",vr:"M5 5h14q3 0 3 3v9q0 2-3 2h-3l-4-4-4 4H5q-3 0-3-2V8q0-3 3-3M9 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M18 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",fish:"M22 12Q14 2 5 11L1 7v10l4-4q9 9 17-1M16 11h1M9 8l1-3 4 2",sound:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14",off:"M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5",close:"M6 6l12 12m0-12L6 18",look:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 12h.1",help:"M9 9a3.2 3.2 0 1 1 5 2.6Q12 13 12 14M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",full:"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5",reset:"M4 10a8 8 0 1 1 2 8M4 5v6h6"},Vo=i=>'<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+Kw[i]+'"/></svg>';for(let i of document.querySelectorAll("[data-icon]"))i.innerHTML=Vo(i.dataset.icon);for(let i of["look","reset","help","full","close"])_e(i).innerHTML=Vo(i);async function Xw(){let i=await Uf(),{cam:e,rig:t,renderer:n,scene:s,head:r,water:o}=i,a=Wf(),c=0,l,A,h="intro",f=0,u=!1,g=!1,m=null,p,d=!1,B=$u(),E=nf(s),w=null,C=Jf({scene:s,recentSpecies:B.recentSpecies,emit(V,b){V==="land"&&B.register(b,x,f,h==="xr"),E.emit(V,b),(V==="ripple"||V==="splash")&&o.splash(b.x,b.z,b.strength),a.emit(V,b),A?.pulse(V,b)}});A=qf(i,C,()=>U("intro")),B.count&&C.setStation(0,74553+Math.imul(B.count,2654435761));let Q=new Set,v=new Re;function y(V){u=V,a.enable(u),_e("sound").innerHTML=Vo(u?"sound":"off"),_e("sound").setAttribute("aria-label",u?"Sesi kapat":"Sesi a\xE7")}y(!1),_e("sound").onclick=()=>{g=!0,y(!u)};function M(){!u&&!g&&y(!0)}let x=!1;_e("dusk").innerHTML=Vo("moon"),_e("dusk").onclick=()=>l.change();function T(V){x=V,i.setNight(x),C.setNight(x),_e("dusk").innerHTML=Vo(x?"dawn":"moon"),_e("dusk").title=x?"G\xFCn do\u011Fumu":"Kuzey \u0131\u015F\u0131klar\u0131",_e("dusk").setAttribute("aria-label",_e("dusk").title),h==="intro"&&(e.rotation.x=x?.148:.022)}function F(){e.rotation.set(-.037,0,0,"YXZ")}function U(V){w=null,_e("release").hidden=_e("release").disabled=!0,h=V,document.body.dataset.mode=h,C.reset(),E.reset(),Q.clear(),v.set(0,0),t.rotation.set(0,0,0),e.position.set(0,1.61,0),h==="intro"?(t.position.set(-2.87,1.34,21.42),e.rotation.set(x?.148:.022,e.aspect<.9?-.205:-.124,0,"YXZ")):h==="walk"?(t.position.set(1.2,vt(1.2,67),67),e.rotation.set(.088,.052,0,"YXZ")):(t.position.set(c,.6,14.4),F(),h==="fish"&&(C.action("primary",!0),C.action("primary",!1))),i.headPose(),C.update(.001,f,r,[])}U("intro");function k(){h==="fish"&&C.action("primary",!1),Q.clear(),v.set(0,0),m=null,d=!0}function P(){document.querySelector("dialog[open]")||(d=!1,p=void 0)}function H(V,b,De){if(c=V,i.groupPier(De),n.shadowMap.needsUpdate=!0,i.setNight(x),C.setStation(V,b||74553),C.setNight(x),A.setStation(V),h==="xr"){t.position.x=V;return}De||h==="fish"?U("fish"):h==="walk"&&U("intro")}l=Ju({o:i,fish:C,station:H,lighting:T,night:()=>x,mode:()=>h,suspend:k,resume:P,startSound:M}),_e("start").onclick=_e("back").onclick=()=>{M(),U("fish")},_e("walk").onclick=()=>{M(),U("walk")};function X(V){B.pending?w=V:V()}_e("home").onclick=()=>X(()=>U("intro")),_e("look").onclick=F,_e("reset").onclick=()=>{C.status.phase!=="landed"&&(C.reset(),E.reset())},_e("release").onclick=()=>{h==="fish"&&!d&&!B.pending&&C.action("release")},_e("bait").onclick=()=>C.action("bait"),_e("full").hidden=!document.fullscreenEnabled,_e("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{_e("full").hidden=!0}};function O(V){_e("screenGuide").hidden=V,_e("vrGuide").hidden=!V,_e("headset").classList.toggle("on",V),_e("normal").classList.toggle("on",!V)}_e("normal").onclick=()=>O(!1),_e("headset").onclick=()=>O(!0),_e("help").onclick=()=>X(()=>{O(!1),k(),_e("guide").showModal()}),_e("close").onclick=()=>{_e("guide").close(),P()},_e("guide").onclose=_e("album").onclose=P;function se(){k(),B.render();let V=B.seen;_e("discovered").textContent=V.length+" / "+ei.length,_e("speciesGuide").open=!B.count,_e("profiles").innerHTML=ei.map(b=>"<div>"+Xc(b.id)+"<div><b>"+b.name+"</b>"+(V.includes(b.id)?'<span aria-label="Yakaland\u0131" title="Yakaland\u0131">\u2713</span>':"")+"<small>"+b.tip+"</small></div></div>").join(""),_e("album").showModal(),_e("album").scrollTop=0}_e("log").onclick=_e("openLog").onclick=()=>{n.xr.isPresenting||X(se)},_e("closeBook").onclick=()=>{_e("album").close(),P()},navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(V=>_e("vr").hidden=!V).catch(()=>{}),_e("vr").onclick=async()=>{try{M(),U("xr"),await A.start()}catch(V){U("intro"),O(!0),_e("guide").showModal(),console.warn("VR oturumu ba\u015Flayamad\u0131",V)}},document.addEventListener("visibilitychange",()=>{Q.clear(),document.hidden&&C.action("primary",!1),a.enable(u&&!document.hidden)}),window.addEventListener("keydown",V=>{d||V.target?.tagName==="INPUT"||n.xr.isPresenting||V.altKey||V.ctrlKey||V.metaKey||(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(V.code)&&V.preventDefault(),!V.repeat&&(V.code==="Enter"&&document.activeElement?.tagName==="BUTTON"||(Q.add(V.code),V.code==="Escape"&&_e("home").click(),V.code==="KeyM"&&_e("sound").click(),V.code==="KeyN"&&_e("dusk").click(),V.code==="KeyJ"&&_e("log").click(),h==="intro"&&V.code==="Enter"&&(_e("start").click(),V.preventDefault()),h==="fish"&&(V.code==="Space"&&C.action("primary",!0),V.code==="KeyY"&&C.action("bait"),V.code==="KeyB"&&_e("release").click(),V.code==="KeyR"&&_e("reset").click()))))}),window.addEventListener("keyup",V=>{Q.delete(V.code),h==="fish"&&V.code==="Space"&&C.action("primary",!1)}),window.addEventListener("blur",()=>{Q.clear(),C.action("primary",!1),v.set(0,0),m=null});function R(V,b,De,Me){let fe=-1;V.addEventListener("pointerdown",Xe=>{fe<0&&Xe.button===0&&(fe=Xe.pointerId,V.setPointerCapture(fe),b(Xe))}),V.addEventListener("pointermove",Xe=>{Xe.pointerId===fe&&De(Xe)});let Ee=Xe=>{fe===Xe.pointerId&&(fe=-1,Me(Xe))};for(let Xe of["pointerup","pointercancel","lostpointercapture"])V.addEventListener(Xe,Ee)}R(_e("cast"),()=>C.action("primary",!0),()=>{},()=>C.action("primary",!1)),R(_e("view"),V=>{m=[V.clientX,V.clientY]},V=>{if(!m||d)return;let b=2.14/Math.max(innerHeight,470),De=h==="fish"?l.active?2.28:1.02:1/0;e.rotation.y=Vn.clamp(e.rotation.y-(V.clientX-m[0])*b,-De,De),e.rotation.x=Vn.clamp(e.rotation.x-(V.clientY-m[1])*b,-1.38,1.38),m=[V.clientX,V.clientY]},()=>{m=null});let ue=_e("stick");function Fe(V){let b=ue.getBoundingClientRect();v.set((V.clientX-b.left-49)/32,(V.clientY-b.top-49)/32).clampLength(0,1),ue.firstChild.style.transform="translate("+v.x*30+"px,"+v.y*30+"px)"}R(ue,Fe,Fe,()=>{v.set(0,0),ue.firstChild.style.transform=""});function Ke(V,b){return Math.abs(V)>41||b>71||b<-41?null:l.active&&Math.abs(V)<8.78&&b>13.38&&b<16.83||Math.abs(V)<1.52&&b>13.38&&b<22.65?.6:Math.abs(V)<4.9&&Math.abs(b-50)<5.35?Math.abs(V)<.77&&b>51.2?3.3:null:Mi(V,b)<1.035||jc.some(([De,Me,fe])=>(V-De)**2+(b-Me)**2<(fe+.245)**2)?null:vt(V,b)}let $e=new _,Oe=new _(0,1,0);function z(V){let b=(Me,fe)=>+(Q.has(Me)||Q.has(fe));$e.set(v.x+b("KeyD","ArrowRight")-b("KeyA","ArrowLeft"),0,v.y+b("KeyS","ArrowDown")-b("KeyW","ArrowUp")),$e.clampLength(0,1).applyAxisAngle(Oe,e.rotation.y).multiplyScalar(V*(Q.has("ShiftLeft")?6.45:3.45));let De=t.position;for(let Me of["x","z"]){let fe=De[Me];De[Me]+=$e[Me];let Ee=Ke(De.x,De.z);Ee===null||Math.abs(Ee-De.y)>.83?De[Me]=fe:De.y=Vn.lerp(De.y,Ee,1-Math.exp(-19*V))}}let j=document.querySelector(".meter"),ve=j.firstChild;function Ie(V,b){_e(V).textContent!==b&&(_e(V).textContent=b)}function ie(V){let b=V.phase==="landed",De=_e("release");Ie("n",String(B.count)),Ie("cast",V.label),Ie("hint",b&&B.record&&B.count>1?"Yeni rekor \xB7 "+V.report:V.hint);let Me=b&&V.canRelease&&!B.pending;De.hidden===Me&&(De.hidden=De.disabled=!Me),Ie("bait",V.distance>0?V.distance.toFixed(1).replace(".",",")+" m":V.bait+"  \u21BB");let fe=!["ready","rack"].includes(V.phase);_e("bait").disabled!==fe&&(_e("bait").disabled=fe),_e("action").dataset.phase!==V.phase&&(_e("action").dataset.phase=V.phase),_e("action").classList.toggle("hot",V.tension>.775),j.hidden=V.phase!=="fight"&&!V.charge,j.hidden||(ve.style.transform="scaleX("+Math.min(1,V.tension||V.charge)+")")}function ze(V,b){if(d&&!b)return;let De=p===void 0?.016:Math.max(0,Math.min(.064,(V-p)*.001));p=V,f+=De,h==="walk"&&z(De);let Me=b?A.scan(b):[];i.headPose();let fe=C.update(De,f,r,Me);if(b?A.show(fe,B.record&&B.count>1,l.score):h==="fish"&&ie(fe),a.update(De,f,r),E.update(De),l.tick(De,fe),i.draw(De,f,i.low||!!b),B.pending&&(B.shot(fe,f,b?A.snapshot:n.domElement),!B.pending&&w)){let Ee=w;w=null,Ee()}document.body.classList.contains("loaded")||document.body.classList.add("loaded")}n.setAnimationLoop(ze)}Xw().catch(i=>{console.error(i),document.querySelector("#load small").textContent="G\xF6l y\xFCklenemedi. Sayfay\u0131 yenileyip tekrar dene."});
