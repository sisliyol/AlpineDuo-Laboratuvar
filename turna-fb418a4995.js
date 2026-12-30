var RA=0,ul=1,UA=2;var Xr=1,LA=2,Ln=3,Kn=0,kt=1,Ct=2,qn=0,_i=1,Zr=2,fl=3,dl=4,PA=5,ui=100,GA=101,NA=102,kA=103,HA=104,OA=200,YA=201,VA=202,zA=203,Vo=204,zo=205,JA=206,WA=207,KA=208,XA=209,ZA=210,qA=211,jA=212,$A=213,eh=214,Ca=0,Ma=1,xa=2,Fi=3,Qa=4,Da=5,va=6,ya=7,qr=0,th=1,nh=2,jn=0,ih=1,sh=2,rh=3,oh=4,ah=5,ch=6,lh=7;var gl=300,ki=301,Hi=302,Sa=303,Ia=304,jr=306,Cs=1e3,hi=1001,Jo=1002,jt=1003,Ah=1004;var $r=1005;var cn=1006,ba=1007;var Pn=1008;var bn=1009,pl=1010,ml=1011,Us=1012,Ta=1013,pi=1014,Tn=1015,Ls=1016,_a=1017,Fa=1018,Ps=1020,Bl=35902,wl=35899,El=1021,Cl=1022,Bn=1023,Ms=1026,Gs=1027,Ra=1028,Ua=1029,Ml=1030,La=1031;var Pa=1033,eo=33776,to=33777,no=33778,io=33779,Ga=35840,Na=35841,ka=35842,Ha=35843,Oa=36196,Ya=37492,Va=37496,za=37808,Ja=37809,Wa=37810,Ka=37811,Xa=37812,Za=37813,qa=37814,ja=37815,$a=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,cc=36283,lc=36284,Ac=36285,hc=36286;var Er=2300,Wo=2301,Oo=2302,il=2400,sl=2401,rl=2402;var hh=3200,uh=3201;var so=0,fh=1,$n="",Gt="srgb",Ri="srgb-linear",Cr="linear",lt="srgb";var Ti=7680;var ol=519,dh=512,gh=513,ph=514,xl=515,mh=516,Bh=517,wh=518,Eh=519,al=35044,mi=35048;var Ql="300 es",vn=2e3,Mr=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oA=1234567,pr=Math.PI/180,xs=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Dl(i,e){return(i%e+e)%e}function Ou(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Yu(i,e,t){return i!==e?(t-i)/(e-i):0}function mr(i,e,t){return(1-t)*i+t*e}function Vu(i,e,t,n){return mr(i,e,1-Math.exp(-t*n))}function zu(i,e=1){return e-Math.abs(Dl(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ku(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xu(i,e){return i+Math.random()*(e-i)}function Zu(i){return i*(.5-Math.random())}function qu(i){i!==void 0&&(oA=i);let e=oA+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ju(i){return i*pr}function $u(i){return i*xs}function ef(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),A=o(t/2),c=r((e+n)/2),h=o((e+n)/2),l=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,A*l,A*d,a*c);break;case"YZY":i.set(A*d,a*h,A*l,a*c);break;case"ZXZ":i.set(A*l,A*d,a*h,a*c);break;case"XZX":i.set(a*h,A*p,A*u,a*c);break;case"YXY":i.set(A*u,a*h,A*p,a*c);break;case"ZYZ":i.set(A*p,A*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ei={DEG2RAD:pr,RAD2DEG:xs,generateUUID:Ns,clamp:qe,euclideanModulo:Dl,mapLinear:Ou,inverseLerp:Yu,lerp:mr,damp:Vu,pingpong:zu,smoothstep:Ju,smootherstep:Wu,randInt:Ku,randFloat:Xu,randFloatSpread:Zu,seededRandom:qu,degToRad:ju,radToDeg:$u,isPowerOfTwo:ef,ceilPowerOfTwo:tf,floorPowerOfTwo:nf,setQuaternionFromProperEuler:sf,normalize:Xt,denormalize:ws},Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],c=n[s+1],h=n[s+2],l=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=A,e[t+1]=c,e[t+2]=h,e[t+3]=l;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=m;return}if(l!==m||A!==d||c!==u||h!==p){let g=1-a,f=A*d+c*u+h*p+l*m,B=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let C=Math.sqrt(E),Q=Math.atan2(C,f*B);g=Math.sin(g*Q)/C,a=Math.sin(a*Q)/C}let w=a*B;if(A=A*g+d*w,c=c*g+u*w,h=h*g+p*w,l=l*g+m*w,g===1-a){let C=1/Math.sqrt(A*A+c*c+h*h+l*l);A*=C,c*=C,h*=C,l*=C}}e[t]=A,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],h=n[s+3],l=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+h*l+A*u-c*d,e[t+1]=A*p+h*d+c*l-a*u,e[t+2]=c*p+h*u+a*d-A*l,e[t+3]=h*p-a*l-A*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,c=a(n/2),h=a(s/2),l=a(r/2),d=A(n/2),u=A(s/2),p=A(r/2);switch(o){case"XYZ":this._x=d*h*l+c*u*p,this._y=c*u*l-d*h*p,this._z=c*h*p+d*u*l,this._w=c*h*l-d*u*p;break;case"YXZ":this._x=d*h*l+c*u*p,this._y=c*u*l-d*h*p,this._z=c*h*p-d*u*l,this._w=c*h*l+d*u*p;break;case"ZXY":this._x=d*h*l-c*u*p,this._y=c*u*l+d*h*p,this._z=c*h*p+d*u*l,this._w=c*h*l-d*u*p;break;case"ZYX":this._x=d*h*l-c*u*p,this._y=c*u*l+d*h*p,this._z=c*h*p-d*u*l,this._w=c*h*l+d*u*p;break;case"YZX":this._x=d*h*l+c*u*p,this._y=c*u*l+d*h*p,this._z=c*h*p-d*u*l,this._w=c*h*l-d*u*p;break;case"XZY":this._x=d*h*l-c*u*p,this._y=c*u*l-d*h*p,this._z=c*h*p+d*u*l,this._w=c*h*l+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],c=t[2],h=t[6],l=t[10],d=n+a+l;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-A)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>l){let u=2*Math.sqrt(1+n-a-l);this._w=(h-A)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>l){let u=2*Math.sqrt(1+a-n-l);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(A+h)/u}else{let u=2*Math.sqrt(1+l-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(A+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*A,this._y=s*h+o*A+r*a-n*c,this._z=r*h+o*c+n*A-s*a,this._w=o*h-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let A=1-a*a;if(A<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(A),h=Math.atan2(c,a),l=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*l+this._w*d,this._x=n*l+this._x*d,this._y=s*l+this._y*d,this._z=r*l+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(aA.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(aA.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+A*c+o*l-a*h,this.y=n+A*h+a*c-r*l,this.z=s+A*l+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new _,aA=new xt,Xe=class i{constructor(e,t,n,s,r,o,a,A,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c)}set(e,t,n,s,r,o,a,A,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=A,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],h=n[4],l=n[7],d=n[2],u=n[5],p=n[8],m=s[0],g=s[3],f=s[6],B=s[1],E=s[4],w=s[7],C=s[2],Q=s[5],v=s[8];return r[0]=o*m+a*B+A*C,r[3]=o*g+a*E+A*Q,r[6]=o*f+a*w+A*v,r[1]=c*m+h*B+l*C,r[4]=c*g+h*E+l*Q,r[7]=c*f+h*w+l*v,r[2]=d*m+u*B+p*C,r[5]=d*g+u*E+p*Q,r[8]=d*f+u*w+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*A+s*r*c-s*o*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],h=e[8],l=h*o-a*c,d=a*A-h*r,u=c*r-o*A,p=t*l+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=l*m,e[1]=(s*c-h*n)*m,e[2]=(a*n-s*o)*m,e[3]=d*m,e[4]=(h*t-s*A)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(n*A-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+e,-s*c,s*A,-s*(-c*o+A*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new Xe;function vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Qs("canvas");return i.style.display="block",i}var cA={};function Ds(i){i in cA||(cA[i]=!0,console.warn(i))}function Mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lA=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),AA=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:lA,fromXYZ:AA,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:lA,fromXYZ:AA,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var tt=rf();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=Qs("canvas")),rs.width=e.width,rs.height=e.height;let s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var af=0,Rc=new _,zt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=cn,o=Pn,a=Bn,A=bn,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ns(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=gl;zt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,c=A[0],h=A[4],l=A[8],d=A[1],u=A[5],p=A[9],m=A[2],g=A[6],f=A[10];if(Math.abs(h-d)<.01&&Math.abs(l-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(l+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(u+1)/2,C=(f+1)/2,Q=(h+d)/4,v=(l+m)/4,y=(p+g)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=Q/n,r=v/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=Q/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=y/r),this.set(n,s,r,t),this}let B=Math.sqrt((g-p)*(g-p)+(l-m)*(l-m)+(d-h)*(d-h));return Math.abs(B)<.001&&(B=1),this.x=(g-p)/B,this.y=(l-m)/B,this.z=(d-h)/B,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new zt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $t=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),Bo.subVectors(this.max,lr),os.subVectors(e.a,lr),as.subVectors(e.b,lr),cs.subVectors(e.c,lr),si.subVectors(as,os),ri.subVectors(cs,as),yi.subVectors(os,cs);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-yi.z,yi.y,si.z,0,-si.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-si.y,si.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!Uc(t,os,as,cs,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Uc(t,os,as,cs,Bo))?!1:(wo.crossVectors(si,ri),t=[wo.x,wo.y,wo.z],Uc(t,os,as,cs,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new _,new _,new _,new _,new _,new _,new _,new _],xn=new _,mo=new $t,os=new _,as=new _,cs=new _,si=new _,ri=new _,yi=new _,lr=new _,Bo=new _,wo=new _,Si=new _;function Uc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Si.fromArray(i,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),A=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(A,c,h),Math.min(A,c,h))>a)return!1}return!0}var cf=new $t,Ar=new _,Lc=new _,bt=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Lc)),this.expandByPoint(Ar.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yn=new _,Pc=new _,Eo=new _,oi=new _,Gc=new _,Co=new _,Nc=new _,ys=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=oi.dot(this.direction),A=-oi.dot(Eo),c=oi.lengthSq(),h=Math.abs(1-o*o),l,d,u,p;if(h>0)if(l=o*A-a,d=o*a-A,p=r*h,l>=0)if(d>=-p)if(d<=p){let m=1/h;l*=m,d*=m,u=l*(l+o*d+2*a)+d*(o*l+d+2*A)+c}else d=r,l=Math.max(0,-(o*d+a)),u=-l*l+d*(d+2*A)+c;else d=-r,l=Math.max(0,-(o*d+a)),u=-l*l+d*(d+2*A)+c;else d<=-p?(l=Math.max(0,-(-o*r+a)),d=l>0?-r:Math.min(Math.max(-r,-A),r),u=-l*l+d*(d+2*A)+c):d<=p?(l=0,d=Math.min(Math.max(-r,-A),r),u=d*(d+2*A)+c):(l=Math.max(0,-(o*r+a)),d=l>0?r:Math.min(Math.max(-r,-A),r),u=-l*l+d*(d+2*A)+c);else d=o>0?-r:r,l=Math.max(0,-(o*d+a)),u=-l*l+d*(d+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Pc).addScaledVector(Eo,d),u}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-d.z)*l,A=(e.max.z-d.z)*l):(a=(e.max.z-d.z)*l,A=(e.min.z-d.z)*l),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){Gc.subVectors(t,e),Co.subVectors(n,e),Nc.crossVectors(Gc,Co);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);let A=a*this.direction.dot(Co.crossVectors(oi,Co));if(A<0)return null;let c=a*this.direction.dot(Gc.cross(oi));if(c<0||A+c>o)return null;let h=-a*oi.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,A,c,h,l,d,u,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c,h,l,d,u,p,m,g)}set(e,t,n,s,r,o,a,A,c,h,l,d,u,p,m,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=A,f[2]=c,f[6]=h,f[10]=l,f[14]=d,f[3]=u,f[7]=p,f[11]=m,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),h=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*l,p=a*h,m=a*l;t[0]=A*h,t[4]=-A*l,t[8]=c,t[1]=u+p*c,t[5]=d-m*c,t[9]=-a*A,t[2]=m-d*c,t[6]=p+u*c,t[10]=o*A}else if(e.order==="YXZ"){let d=A*h,u=A*l,p=c*h,m=c*l;t[0]=d+m*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*l,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=m+d*a,t[10]=o*A}else if(e.order==="ZXY"){let d=A*h,u=A*l,p=c*h,m=c*l;t[0]=d-m*a,t[4]=-o*l,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=m-d*a,t[2]=-o*c,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let d=o*h,u=o*l,p=a*h,m=a*l;t[0]=A*h,t[4]=p*c-u,t[8]=d*c+m,t[1]=A*l,t[5]=m*c+d,t[9]=u*c-p,t[2]=-c,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let d=o*A,u=o*c,p=a*A,m=a*c;t[0]=A*h,t[4]=m-d*l,t[8]=p*l+u,t[1]=l,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*l+p,t[10]=d-m*l}else if(e.order==="XZY"){let d=o*A,u=o*c,p=a*A,m=a*c;t[0]=A*h,t[4]=-l,t[8]=c*h,t[1]=d*l+m,t[5]=o*h,t[9]=u*l-p,t[2]=p*l-u,t[6]=a*h,t[10]=m*l+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,Af)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ai.crossVectors(n,on),ai.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ai.crossVectors(n,on)),ai.normalize(),Mo.crossVectors(on,ai),s[0]=ai.x,s[4]=Mo.x,s[8]=on.x,s[1]=ai.y,s[5]=Mo.y,s[9]=on.y,s[2]=ai.z,s[6]=Mo.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],h=n[1],l=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],f=n[14],B=n[3],E=n[7],w=n[11],C=n[15],Q=s[0],v=s[4],y=s[8],x=s[12],M=s[1],b=s[5],F=s[9],L=s[13],N=s[2],J=s[6],V=s[10],j=s[14],U=s[3],Z=s[7],te=s[11],H=s[15];return r[0]=o*Q+a*M+A*N+c*U,r[4]=o*v+a*b+A*J+c*Z,r[8]=o*y+a*F+A*V+c*te,r[12]=o*x+a*L+A*j+c*H,r[1]=h*Q+l*M+d*N+u*U,r[5]=h*v+l*b+d*J+u*Z,r[9]=h*y+l*F+d*V+u*te,r[13]=h*x+l*L+d*j+u*H,r[2]=p*Q+m*M+g*N+f*U,r[6]=p*v+m*b+g*J+f*Z,r[10]=p*y+m*F+g*V+f*te,r[14]=p*x+m*L+g*j+f*H,r[3]=B*Q+E*M+w*N+C*U,r[7]=B*v+E*b+w*J+C*Z,r[11]=B*y+E*F+w*V+C*te,r[15]=B*x+E*L+w*j+C*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],c=e[13],h=e[2],l=e[6],d=e[10],u=e[14],p=e[3],m=e[7],g=e[11],f=e[15];return p*(+r*A*l-s*c*l-r*a*d+n*c*d+s*a*u-n*A*u)+m*(+t*A*u-t*c*d+r*o*d-s*o*u+s*c*h-r*A*h)+g*(+t*c*l-t*a*u-r*o*l+n*o*u+r*a*h-n*c*h)+f*(-s*a*h-t*A*l+t*a*d+s*o*l-n*o*d+n*A*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],h=e[8],l=e[9],d=e[10],u=e[11],p=e[12],m=e[13],g=e[14],f=e[15],B=l*g*c-m*d*c+m*A*u-a*g*u-l*A*f+a*d*f,E=p*d*c-h*g*c-p*A*u+o*g*u+h*A*f-o*d*f,w=h*m*c-p*l*c+p*a*u-o*m*u-h*a*f+o*l*f,C=p*l*A-h*m*A-p*a*d+o*m*d+h*a*g-o*l*g,Q=t*B+n*E+s*w+r*C;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/Q;return e[0]=B*v,e[1]=(m*d*r-l*g*r-m*s*u+n*g*u+l*s*f-n*d*f)*v,e[2]=(a*g*r-m*A*r+m*s*c-n*g*c-a*s*f+n*A*f)*v,e[3]=(l*A*r-a*d*r-l*s*c+n*d*c+a*s*u-n*A*u)*v,e[4]=E*v,e[5]=(h*g*r-p*d*r+p*s*u-t*g*u-h*s*f+t*d*f)*v,e[6]=(p*A*r-o*g*r-p*s*c+t*g*c+o*s*f-t*A*f)*v,e[7]=(o*d*r-h*A*r+h*s*c-t*d*c-o*s*u+t*A*u)*v,e[8]=w*v,e[9]=(p*l*r-h*m*r-p*n*u+t*m*u+h*n*f-t*l*f)*v,e[10]=(o*m*r-p*a*r+p*n*c-t*m*c-o*n*f+t*a*f)*v,e[11]=(h*a*r-o*l*r-h*n*c+t*l*c+o*n*u-t*a*u)*v,e[12]=C*v,e[13]=(h*m*s-p*l*s+p*n*d-t*m*d-h*n*g+t*l*g)*v,e[14]=(p*a*s-o*m*s-p*n*A+t*m*A+o*n*g-t*a*g)*v,e[15]=(o*l*s-h*a*s+h*n*A-t*l*A-o*n*d+t*a*d)*v,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,h*a+n,h*A-s*o,0,c*A-s*a,h*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,c=r+r,h=o+o,l=a+a,d=r*c,u=r*h,p=r*l,m=o*h,g=o*l,f=a*l,B=A*c,E=A*h,w=A*l,C=n.x,Q=n.y,v=n.z;return s[0]=(1-(m+f))*C,s[1]=(u+w)*C,s[2]=(p-E)*C,s[3]=0,s[4]=(u-w)*Q,s[5]=(1-(d+f))*Q,s[6]=(g+B)*Q,s[7]=0,s[8]=(p+E)*v,s[9]=(g-B)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,h=1/o,l=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=l,Qn.elements[9]*=l,Qn.elements[10]*=l,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vn,A=!1){let c=this.elements,h=2*r/(t-e),l=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,m;if(A)p=r/(o-r),m=o*r/(o-r);else if(a===vn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Mr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vn,A=!1){let c=this.elements,h=2/(t-e),l=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,m;if(A)p=1/(o-r),m=o/(o-r);else if(a===vn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Mr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=l,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new _,Qn=new ot,lf=new _(0,0,0),Af=new _(1,1,1),ai=new _,Mo=new _,on=new _,hA=new ot,uA=new xt,Tt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],h=s[9],l=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hA,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uA.setFromEuler(this),this.setFromQuaternion(uA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hf=0,fA=new _,As=new xt,Vn=new ot,xo=new _,hr=new _,uf=new _,ff=new xt,dA=new _(1,0,0),gA=new _(0,1,0),pA=new _(0,0,1),mA={type:"added"},df={type:"removed"},hs={type:"childadded",child:null},kc={type:"childremoved",child:null},Qt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Tt,n=new xt,s=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Xe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(dA,e)}rotateY(e){return this.rotateOnAxis(gA,e)}rotateZ(e){return this.rotateOnAxis(pA,e)}translateOnAxis(e,t){return fA.copy(e).applyQuaternion(this.quaternion),this.position.add(fA.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dA,e)}translateY(e){return this.translateOnAxis(gA,e)}translateZ(e){return this.translateOnAxis(pA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(hr,xo,this.up):Vn.lookAt(xo,hr,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Vn),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mA),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mA),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,h=A.length;c<h;c++){let l=A[c];r(e.shapes,l)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),c=o(e.textures),h=o(e.images),l=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let A=[];for(let c in a){let h=a[c];delete h.metadata,A.push(h)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new _(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new _,zn=new _,Hc=new _,Jn=new _,us=new _,fs=new _,BA=new _,Oc=new _,Yc=new _,Vc=new _,zc=new pt,Jc=new pt,Wc=new pt,Ai=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),zn.subVectors(n,t),Hc.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(zn),A=Dn.dot(Hc),c=zn.dot(zn),h=zn.dot(Hc),l=o*c-a*a;if(l===0)return r.set(0,0,0),null;let d=1/l,u=(c*A-a*h)*d,p=(o*h-a*A)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,Jn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Jn.x),A.addScaledVector(o,Jn.y),A.addScaledVector(a,Jn.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return zc.setScalar(0),Jc.setScalar(0),Wc.setScalar(0),zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),zn.subVectors(e,t),Dn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Dn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),fs.subVectors(r,n),Oc.subVectors(e,n);let A=us.dot(Oc),c=fs.dot(Oc);if(A<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=us.dot(Yc),l=fs.dot(Yc);if(h>=0&&l<=h)return t.copy(s);let d=A*l-h*c;if(d<=0&&A>=0&&h<=0)return o=A/(A-h),t.copy(n).addScaledVector(us,o);Vc.subVectors(e,r);let u=us.dot(Vc),p=fs.dot(Vc);if(p>=0&&u<=p)return t.copy(r);let m=u*c-A*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(fs,a);let g=h*p-u*l;if(g<=0&&l-h>=0&&u-p>=0)return BA.subVectors(r,s),a=(l-h)/(l-h+(u-p)),t.copy(s).addScaledVector(BA,a);let f=1/(g+m+d);return o=m*f,a=d*f,t.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Dl(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=xh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return tt.workingToColorSpace(Vt.copy(this),e),Math.round(qe(Vt.r*255,0,255))*65536+Math.round(qe(Vt.g*255,0,255))*256+Math.round(qe(Vt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,h=(a+o)/2;if(a===o)A=0,c=0;else{let l=o-a;switch(c=h<=.5?l/(o+a):l/(2-o-a),o){case n:A=(s-r)/l+(s<r?6:0);break;case s:A=(r-n)/l+2;break;case r:A=(n-s)/l+4;break}A/=6}return e.h=A,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Gt){tt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Qo);let n=mr(ci.h,Qo.h,t),s=mr(ci.s,Qo.s,t),r=mr(ci.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new de;de.NAMES=xh;var gf=0,pn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=_i,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=zo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new _,Do=new Qe,pf=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}},Dr=class extends Mt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ui=class extends Mt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var vr=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mf=0,gn=new ot,Xc=new Qt,ds=new _,an=new $t,ur=new $t,Lt=new _,je=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(an.min,ur.min),an.expandByPoint(Lt),Lt.addVectors(an.max,ur.max),an.expandByPoint(Lt)):(an.expandByPoint(ur.min),an.expandByPoint(ur.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Lt.fromBufferAttribute(a,c),A&&(ds.fromBufferAttribute(e,c),Lt.add(ds)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let y=0;y<n.count;y++)a[y]=new _,A[y]=new _;let c=new _,h=new _,l=new _,d=new Qe,u=new Qe,p=new Qe,m=new _,g=new _;function f(y,x,M){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),d.fromBufferAttribute(r,y),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,M),h.sub(c),l.sub(c),u.sub(d),p.sub(d);let b=1/(u.x*p.y-p.x*u.y);isFinite(b)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(l,-u.y).multiplyScalar(b),g.copy(l).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(b),a[y].add(m),a[x].add(m),a[M].add(m),A[y].add(g),A[x].add(g),A[M].add(g))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let y=0,x=B.length;y<x;++y){let M=B[y],b=M.start,F=M.count;for(let L=b,N=b+F;L<N;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new _,w=new _,C=new _,Q=new _;function v(y){C.fromBufferAttribute(s,y),Q.copy(C);let x=a[y];E.copy(x),E.sub(C.multiplyScalar(C.dot(x))).normalize(),w.crossVectors(Q,x);let b=w.dot(A[y])<0?-1:1;o.setXYZW(y,E.x,E.y,E.z,b)}for(let y=0,x=B.length;y<x;++y){let M=B[y],b=M.start,F=M.count;for(let L=b,N=b+F;L<N;L+=3)v(e.getX(L+0)),v(e.getX(L+1)),v(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new _,r=new _,o=new _,a=new _,A=new _,c=new _,h=new _,l=new _;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),a.fromBufferAttribute(n,p),A.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),A.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,A.x,A.y,A.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),l.subVectors(s,r),h.cross(l),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,A){let c=a.array,h=a.itemSize,l=a.normalized,d=new c.constructor(A.length*h),u=0,p=0;for(let m=0,g=A.length;m<g;m++){a.isInterleavedBufferAttribute?u=A[m]*a.data.stride+a.offset:u=A[m]*h;for(let f=0;f<h;f++)d[p++]=c[u++]}return new Mt(d,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=e(A,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let h=0,l=c.length;h<l;h++){let d=c[h],u=e(d,n);A.push(u)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(e[c]=A[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let c=n[A];e.data.attributes[A]=c.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],h=[];for(let l=0,d=c.length;l<d;l++){let u=c[l];h.push(u.toJSON(e.data))}h.length>0&&(s[A]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],l=r[c];for(let d=0,u=l.length;d<u;d++)h.push(l[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let l=o[c];this.addGroup(l.start,l.count,l.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wA=new ot,Ii=new ys,vo=new bt,EA=new _,yo=new _,So=new _,Io=new _,Zc=new _,bo=new _,CA=new _,To=new _,nt=class extends Qt{constructor(e=new je,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let h=a[A],l=r[A];h!==0&&(Zc.fromBufferAttribute(l,e),o?bo.addScaledVector(Zc,h):bo.addScaledVector(Zc.sub(t),h))}t.add(bo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(vo.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(vo,EA)===null||Ii.origin.distanceToSquared(EA)>(e.far-e.near)**2))&&(wA.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(wA),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,l=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],f=o[g.materialIndex],B=Math.max(g.start,u.start),E=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let w=B,C=E;w<C;w+=3){let Q=a.getX(w),v=a.getX(w+1),y=a.getX(w+2);s=_o(this,f,e,n,c,h,l,Q,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let g=p,f=m;g<f;g+=3){let B=a.getX(g),E=a.getX(g+1),w=a.getX(g+2);s=_o(this,o,e,n,c,h,l,B,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],f=o[g.materialIndex],B=Math.max(g.start,u.start),E=Math.min(A.count,Math.min(g.start+g.count,u.start+u.count));for(let w=B,C=E;w<C;w+=3){let Q=w,v=w+1,y=w+2;s=_o(this,f,e,n,c,h,l,Q,v,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),m=Math.min(A.count,u.start+u.count);for(let g=p,f=m;g<f;g+=3){let B=g,E=g+1,w=g+2;s=_o(this,o,e,n,c,h,l,B,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bf(i,e,t,n,s,r,o,a){let A;if(e.side===kt?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===Kn,a),A===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:i}}function _o(i,e,t,n,s,r,o,a,A,c){i.getVertexPosition(a,yo),i.getVertexPosition(A,So),i.getVertexPosition(c,Io);let h=Bf(i,e,t,n,yo,So,Io,CA);if(h){let l=new _;Ai.getBarycoord(CA,yo,So,Io,l),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,A,c,l,new Qe)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,A,c,l,new Qe)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,A,c,l,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:A,c,normal:new _,materialIndex:0};Ai.getNormal(yo,So,Io,d.normal),h.face=d,h.barycoord=l}return h}var Un=class i extends je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],h=[],l=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(l,2));function p(m,g,f,B,E,w,C,Q,v,y,x){let M=w/v,b=C/y,F=w/2,L=C/2,N=Q/2,J=v+1,V=y+1,j=0,U=0,Z=new _;for(let te=0;te<V;te++){let H=te*b-L;for(let ce=0;ce<J;ce++){let be=ce*M-F;Z[m]=be*B,Z[g]=H*E,Z[f]=N,c.push(Z.x,Z.y,Z.z),Z[m]=0,Z[g]=0,Z[f]=Q>0?1:-1,h.push(Z.x,Z.y,Z.z),l.push(ce/v),l.push(1-te/y),j+=1}}for(let te=0;te<y;te++)for(let H=0;H<v;H++){let ce=d+H+J*te,be=d+H+J*(te+1),ke=d+(H+1)+J*(te+1),Te=d+(H+1)+J*te;A.push(ce,be,Te),A.push(be,ke,Te),U+=6}a.addGroup(u,U,x),u+=U,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Oi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Oi(i[t]);for(let s in n)e[s]=n[s]}return e}function wf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Qh={clone:Oi,merge:Jt},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new _,MA=new Qe,xA=new Qe,Nt=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,MA,xA),t.subVectors(xA,MA)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,ps=1,Ss=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(gs,ps,e,t);s.layers=this.layers,this.add(s);let r=new Nt(gs,ps,e,t);r.layers=this.layers,this.add(r);let o=new Nt(gs,ps,e,t);o.layers=this.layers,this.add(o);let a=new Nt(gs,ps,e,t);a.layers=this.layers,this.add(a);let A=new Nt(gs,ps,e,t);A.layers=this.layers,this.add(A);let c=new Nt(gs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,h]=this.children,l=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,A),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(l,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ir=class extends zt{constructor(e=[],t=ki,n,s,r,o,a,A,c,h){super(e,t,n,s,r,o,a,A,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:qn});r.uniforms.tEquirect.value=t;let o=new nt(s,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=cn),new Ss(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),f=this._getHandJoint(c,m);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],d=h.position.distanceTo(l.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},br=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Tr=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tt,this.environmentIntensity=1,this.environmentRotation=new Tt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fo=new _,QA=new _,_r=class extends Qt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Fo.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Fo);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Fo.setFromMatrixPosition(e.matrixWorld),QA.setFromMatrixPosition(this.matrixWorld);let n=Fo.distanceTo(QA)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let o=t[s].distance;if(t[s].object.visible&&(o-=o*t[s].hysteresis),n>=o)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}};var qo=class extends zt{constructor(e=null,t=1,n=1,s,r,o,a,A,c=jt,h=jt,l,d){super(null,o,a,A,c,h,s,r,l,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new ot,DA=new ot,Ro=[],vA=new $t,xf=new ot,fr=new nt,dr=new bt,Sn=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),vA.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(vA)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),dr.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),DA.multiplyMatrices(n,ms),fr.matrixWorld=DA,fr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){let A=Ro[o];A.instanceId=r,A.object=this,t.push(A)}Ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(s*this.count),s,this.count,Ra,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;r[A]=a,r.set(n,A+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qc=new _,Qf=new _,Df=new Xe,Fn=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qc.subVectors(n,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Df.getNormalMatrix(e),s=this.coplanarPoint(qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new bt,vf=new Qe(.5,.5),Uo=new _,_s=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],c=r[3],h=r[4],l=r[5],d=r[6],u=r[7],p=r[8],m=r[9],g=r[10],f=r[11],B=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,u-h,f-p,C-B).normalize(),s[1].setComponents(c+o,u+h,f+p,C+B).normalize(),s[2].setComponents(c+a,u+l,f+m,C+E).normalize(),s[3].setComponents(c-a,u-l,f-m,C-E).normalize(),n)s[4].setComponents(A,d,g,w).normalize(),s[5].setComponents(c-A,u-d,f-g,C-w).normalize();else if(s[4].setComponents(c-A,u-d,f-g,C-w).normalize(),t===vn)s[5].setComponents(c+A,u+d,f+g,C+w).normalize();else if(t===Mr)s[5].setComponents(A,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=vf.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jo=new _,$o=new _,yA=new ot,gr=new ys,Lo=new bt,jc=new _,SA=new _,Fr=class extends Qt{constructor(e=new je,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jo.fromBufferAttribute(t,s-1),$o.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jo.distanceTo($o);e.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;yA.copy(s).invert(),gr.copy(e.ray).applyMatrix4(yA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let f=h.getX(m),B=h.getX(m+1),E=Po(this,e,gr,A,f,B,m);E&&t.push(E)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(u),f=Po(this,e,gr,A,m,g,p-1);f&&t.push(f)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,g=p-1;m<g;m+=c){let f=Po(this,e,gr,A,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=Po(this,e,gr,A,p-1,u,p-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Po(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(jo.fromBufferAttribute(a,s),$o.fromBufferAttribute(a,r),t.distanceSqToSegment(jo,$o,jc,SA)>n)return;jc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jc);if(!(c<e.near||c>e.far))return{distance:c,point:SA.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ea=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},IA=new ot,cl=new ys,Go=new bt,No=new _,Rr=class extends Qt{constructor(e=new je,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;IA.copy(s).invert(),cl.copy(e.ray).applyMatrix4(IA);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,c=n.index,l=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,m=u;p<m;p++){let g=c.getX(p);No.fromBufferAttribute(l,g),bA(No,g,A,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=d,m=u;p<m;p++)No.fromBufferAttribute(l,p),bA(No,p,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bA(i,e,t,n,s,r,o){let a=cl.distanceSqToPoint(i);if(a<t){let A=new _;cl.closestPointToPoint(i,A),A.applyMatrix4(n);let c=s.ray.origin.distanceTo(A);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends zt{constructor(e,t,n,s,r,o,a,A,c){super(e,t,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends zt{constructor(e,t,n=pi,s,r,o,a=jt,A=jt,c,h=Ms,l=1){if(h!==Ms&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:l};super(d,s,r,o,a,A,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pr=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gr=class i extends je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],A=[],c=new _,h=new Qe;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let l=0,d=3;l<=t;l++,d+=3){let u=n+l/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,A.push(h.x,h.y)}for(let l=1;l<=t;l++)r.push(l,l+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Li=class i extends je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],l=[],d=[],u=[],p=0,m=[],g=n/2,f=0;B(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2));function B(){let w=new _,C=new _,Q=0,v=(t-e)/n;for(let y=0;y<=r;y++){let x=[],M=y/r,b=M*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,N=L*A+a,J=Math.sin(N),V=Math.cos(N);C.x=b*J,C.y=-M*n+g,C.z=b*V,l.push(C.x,C.y,C.z),w.set(J,v,V).normalize(),d.push(w.x,w.y,w.z),u.push(L,1-M),x.push(p++)}m.push(x)}for(let y=0;y<s;y++)for(let x=0;x<r;x++){let M=m[x][y],b=m[x+1][y],F=m[x+1][y+1],L=m[x][y+1];(e>0||x!==0)&&(h.push(M,b,L),Q+=3),(t>0||x!==r-1)&&(h.push(b,F,L),Q+=3)}c.addGroup(f,Q,0),f+=Q}function E(w){let C=p,Q=new Qe,v=new _,y=0,x=w===!0?e:t,M=w===!0?1:-1;for(let F=1;F<=s;F++)l.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),p++;let b=p;for(let F=0;F<=s;F++){let N=F/s*A+a,J=Math.cos(N),V=Math.sin(N);v.x=x*V,v.y=g*M,v.z=x*J,l.push(v.x,v.y,v.z),d.push(0,M,0),Q.x=J*.5+.5,Q.y=V*.5*M+.5,u.push(Q.x,Q.y),p++}for(let F=0;F<s;F++){let L=C+F,N=b+F;w===!0?h.push(N,N+1,L):h.push(N+1,N,L),y+=3}c.addGroup(f,y,w===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ta=class i extends je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(B){let E=new _,w=new _,C=new _;for(let Q=0;Q<t.length;Q+=3)u(t[Q+0],E),u(t[Q+1],w),u(t[Q+2],C),A(E,w,C,B)}function A(B,E,w,C){let Q=C+1,v=[];for(let y=0;y<=Q;y++){v[y]=[];let x=B.clone().lerp(w,y/Q),M=E.clone().lerp(w,y/Q),b=Q-y;for(let F=0;F<=b;F++)F===0&&y===Q?v[y][F]=x:v[y][F]=x.clone().lerp(M,F/b)}for(let y=0;y<Q;y++)for(let x=0;x<2*(Q-y)-1;x++){let M=Math.floor(x/2);x%2===0?(d(v[y][M+1]),d(v[y+1][M]),d(v[y][M])):(d(v[y][M+1]),d(v[y+1][M+1]),d(v[y+1][M]))}}function c(B){let E=new _;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(B),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let B=new _;for(let E=0;E<r.length;E+=3){B.x=r[E+0],B.y=r[E+1],B.z=r[E+2];let w=g(B)/2/Math.PI+.5,C=f(B)/Math.PI+.5;o.push(w,1-C)}p(),l()}function l(){for(let B=0;B<o.length;B+=6){let E=o[B+0],w=o[B+2],C=o[B+4],Q=Math.max(E,w,C),v=Math.min(E,w,C);Q>.9&&v<.1&&(E<.2&&(o[B+0]+=1),w<.2&&(o[B+2]+=1),C<.2&&(o[B+4]+=1))}}function d(B){r.push(B.x,B.y,B.z)}function u(B,E){let w=B*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function p(){let B=new _,E=new _,w=new _,C=new _,Q=new Qe,v=new Qe,y=new Qe;for(let x=0,M=0;x<r.length;x+=9,M+=6){B.set(r[x+0],r[x+1],r[x+2]),E.set(r[x+3],r[x+4],r[x+5]),w.set(r[x+6],r[x+7],r[x+8]),Q.set(o[M+0],o[M+1]),v.set(o[M+2],o[M+3]),y.set(o[M+4],o[M+5]),C.copy(B).add(E).add(w).divideScalar(3);let b=g(C);m(Q,M+0,B,b),m(v,M+2,E,b),m(y,M+4,w,b)}}function m(B,E,w,C){C<0&&B.x===1&&(o[E]=B.x-1),w.x===0&&w.z===0&&(o[E]=C/2/Math.PI+.5)}function g(B){return Math.atan2(B.z,-B.x)}function f(B){return Math.atan2(-B.y,Math.sqrt(B.x*B.x+B.z*B.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Nr=class i extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=t||(o.isVector2?new Qe:new _);return A.copy(a).sub(o).normalize(),A}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new _,s=[],r=[],o=[],a=new _,A=new ot;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new _)}r[0]=new _,o[0]=new _;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),l=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(A.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(qe(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(A.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(e,t=new Qe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),d=A-this.aX,u=c-this.aY;A=d*h-u*l+this.aX,c=d*l+u*h+this.aY}return n.set(A,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},na=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let i=0,e=0,t=0,n=0;function s(r,o,a,A){i=r,e=a,t=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,h,l){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(A-o)/(h+l)+(A-a)/l;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ko=new _,$c=new Sl,el=new Sl,tl=new Sl,fi=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),c=ko);let l=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(l),u),m=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),$c.initNonuniformCatmullRom(c.x,l.x,d.x,h.x,p,m,g),el.initNonuniformCatmullRom(c.y,l.y,d.y,h.y,p,m,g),tl.initNonuniformCatmullRom(c.z,l.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,l.x,d.x,h.x,this.tension),el.initCatmullRom(c.y,l.y,d.y,h.y,this.tension),tl.initCatmullRom(c.z,l.z,d.z,h.z,this.tension));return n.set($c.calc(A),el.calc(A),tl.calc(A)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function TA(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,A=i*a;return(2*t-2*n+r+o)*A+(-3*t+3*n-2*r-o)*a+r*i+t}function yf(i,e){let t=1-i;return t*t*e}function Sf(i,e){return 2*(1-i)*i*e}function If(i,e){return i*i*e}function Br(i,e,t,n){return yf(i,e)+Sf(i,t)+If(i,n)}function bf(i,e){let t=1-i;return t*t*t*e}function Tf(i,e){let t=1-i;return 3*t*t*i*e}function _f(i,e){return 3*(1-i)*i*i*e}function Ff(i,e){return i*i*i*e}function wr(i,e,t,n,s){return bf(i,e)+Tf(i,t)+_f(i,n)+Ff(i,s)}var ia=class extends mn{constructor(e=new Qe,t=new Qe,n=new Qe,s=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends mn{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,s.x,r.x,o.x,a.x),wr(e,s.y,r.y,o.y,a.y),wr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends mn{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends mn{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends mn{constructor(e=new Qe,t=new Qe,n=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Qe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pi=class extends mn{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y),Br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],l=s[o>s.length-3?s.length-1:o+2];return n.set(TA(a,A.x,c.x,h.x,l.x),TA(a,A.y,c.y,h.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Qe().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:fi,CubicBezierCurve:ia,CubicBezierCurve3:sa,EllipseCurve:kr,LineCurve:ra,LineCurve3:oa,QuadraticBezierCurve:aa,QuadraticBezierCurve3:Pi,SplineCurve:ca});var Zn=class i extends je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),c=a+1,h=A+1,l=e/a,d=t/A,u=[],p=[],m=[],g=[];for(let f=0;f<h;f++){let B=f*d-o;for(let E=0;E<c;E++){let w=E*l-r;p.push(w,-B,0),m.push(0,0,1),g.push(E/a),g.push(1-f/A)}}for(let f=0;f<A;f++)for(let B=0;B<a;B++){let E=B+c*f,w=B+c*(f+1),C=B+1+c*(f+1),Q=B+1+c*f;u.push(E,w,Q),u.push(w,C,Q)}this.setIndex(u),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class i extends je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,h=[],l=new _,d=new _,u=[],p=[],m=[],g=[];for(let f=0;f<=n;f++){let B=[],E=f/n,w=0;f===0&&o===0?w=.5/t:f===n&&A===Math.PI&&(w=-.5/t);for(let C=0;C<=t;C++){let Q=C/t;l.x=-e*Math.cos(s+Q*r)*Math.sin(o+E*a),l.y=e*Math.cos(o+E*a),l.z=e*Math.sin(s+Q*r)*Math.sin(o+E*a),p.push(l.x,l.y,l.z),d.copy(l).normalize(),m.push(d.x,d.y,d.z),g.push(Q+w,1-E),B.push(c++)}h.push(B)}for(let f=0;f<n;f++)for(let B=0;B<t;B++){let E=h[f][B+1],w=h[f][B],C=h[f+1][B],Q=h[f+1][B+1];(f!==0||o>0)&&u.push(E,w,Q),(f!==n-1||A<Math.PI)&&u.push(w,C,Q)}this.setIndex(u),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],A=[],c=[],h=new _,l=new _,d=new _;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let m=p/s*r,g=u/n*Math.PI*2;l.x=(e+t*Math.cos(g))*Math.cos(m),l.y=(e+t*Math.cos(g))*Math.sin(m),l.z=t*Math.sin(g),a.push(l.x,l.y,l.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),d.subVectors(l,h).normalize(),A.push(d.x,d.y,d.z),c.push(p/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let m=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,f=(s+1)*(u-1)+p,B=(s+1)*u+p;o.push(m,g,B),o.push(g,f,B)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(A,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gi=class i extends je{constructor(e=new Pi(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new _,A=new _,c=new Qe,h=new _,l=[],d=[],u=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2));function m(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),B(),f()}function g(E){h=e.getPointAt(E/t,h);let w=o.normals[E],C=o.binormals[E];for(let Q=0;Q<=s;Q++){let v=Q/s*Math.PI*2,y=Math.sin(v),x=-Math.cos(v);A.x=x*w.x+y*C.x,A.y=x*w.y+y*C.y,A.z=x*w.z+y*C.z,A.normalize(),d.push(A.x,A.y,A.z),a.x=h.x+n*A.x,a.y=h.y+n*A.y,a.z=h.z+n*A.z,l.push(a.x,a.y,a.z)}}function f(){for(let E=1;E<=t;E++)for(let w=1;w<=s;w++){let C=(s+1)*(E-1)+(w-1),Q=(s+1)*E+(w-1),v=(s+1)*E+w,y=(s+1)*(E-1)+w;p.push(C,Q,y),p.push(Q,v,y)}}function B(){for(let E=0;E<=t;E++)for(let w=0;w<=s;w++)c.x=E/t,c.y=w/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Rf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var en=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Or=class extends pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var In=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sl:r=e,a=2*t-n;break;case rl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case sl:o=e,A=2*n-t;break;case rl:o=1,A=n+s[1]-s[0];break;default:o=e-1,A=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(A-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,h=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),m=p*p,g=m*p,f=-d*g+2*d*m-d*p,B=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,E=(-1-u)*g+(1.5+u)*m+.5*p,w=u*g-u*m;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+B*o[c+C]+E*o[A+C]+w*o[l+C];return r}},ua=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,h=(n-t)/(s-t),l=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*l+o[A+d]*h;return r}},fa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(s!==void 0&&Uf(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)A=!0;else{let l=a*n,d=l-n,u=l+n;for(let p=0;p!==n;++p){let m=t[l+p];if(m!==t[d+p]||m!==t[u+p]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let l=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[l+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)t[A+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Wo;var di=class extends An{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Er;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="color";var ga=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="number";var pa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xt.slerpFlat(r,0,o,c-a,o,c,A);return r}},Yr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends An{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Er;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="vector";var Yo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ba=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return A?A(h):h},this.setURLModifier=function(h){return A=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);return l!==-1&&c.splice(l,2),this},this.getHandler=function(h){for(let l=0,d=c.length;l<d;l+=2){let u=c[l],p=c[l+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uc=new Ba,Rs=class{constructor(e){this.manager=e!==void 0?e:uc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,wa=class extends Rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let l=Bs.get(o);l===void 0&&(l=[],Bs.set(o,l)),l.push({onLoad:t,onError:s})}return o}let a=Qs("img");function A(){h(),t&&t(this);let l=Bs.get(this)||[];for(let d=0;d<l.length;d++){let u=l[d];u.onLoad&&u.onLoad(this)}Bs.delete(this),r.manager.itemEnd(e)}function c(l){h(),s&&s(l),Yo.remove(`image:${e}`);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(l)}Bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",A,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Vr=class extends Rs{constructor(e){super(e)}load(e,t,n,s){let r=new zt,o=new wa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Jr=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new ot,_A=new _,FA=new _,ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_A.setFromMatrixPosition(e.matrixWorld),t.position.copy(_A),FA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(FA),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wr=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,A=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends ll{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ea=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Il="\\[\\]\\.:\\/",Lf=new RegExp("["+Il+"]","g"),bl="[^"+Il+"]",Pf="[^"+Il.replace("\\.","")+"]",Gf=/((?:WC+[\/:])*)/.source.replace("WC",bl),Nf=/(WCOD+)?/.source.replace("WCOD",Pf),kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),Of=new RegExp("^"+Gf+Nf+kf+Hf+"$"),Yf=["material","materials","bones","map"],hl=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(e){let t=Of.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=hl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B0=new Float32Array(1);function Tl(i,e,t,n){let s=Vf(n);switch(t){case El:return i*e;case Ra:return i*e/s.components*s.byteLength;case Ua:return i*e/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case La:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case ka:return Math.max(i,8)*Math.max(e,8)/2;case Oa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ac:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vf(i){switch(i){case bn:case pl:return{byteLength:1,components:1};case Us:case ml:case Ls:return{byteLength:2,components:1};case _a:case Fa:return{byteLength:2,components:4};case pi:case Ta:case Tn:return{byteLength:4,components:1};case Bl:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qf(i){let e=new WeakMap;function t(a,A){let c=a.array,h=a.usage,l=c.byteLength,d=i.createBuffer();i.bindBuffer(A,d),i.bufferData(A,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,A,c){let h=A.array,l=A.updateRanges;if(i.bindBuffer(c,a),l.length===0)i.bufferSubData(c,0,h);else{l.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<l.length;u++){let p=l[d],m=l[u];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++d,l[d]=m)}l.length=d+1;for(let u=0,p=l.length;u<p;u++){let m=l[u];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=e.get(a);A&&(i.deleteBuffer(A.buffer),e.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:s,remove:r,update:o}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,Zd=`struct PhysicalMaterial {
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
}`,qd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,sp=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Mp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,Qp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:jf,alphahash_pars_fragment:$f,alphamap_fragment:ed,alphamap_pars_fragment:td,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:od,batching_vertex:ad,begin_vertex:cd,beginnormal_vertex:ld,bsdfs:Ad,iridescence_fragment:hd,bumpmap_pars_fragment:ud,clipping_planes_fragment:fd,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:gd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:Bd,color_pars_vertex:wd,color_vertex:Ed,common:Cd,cube_uv_reflection_fragment:Md,defaultnormal_vertex:xd,displacementmap_pars_vertex:Qd,displacementmap_vertex:Dd,emissivemap_fragment:vd,emissivemap_pars_fragment:yd,colorspace_fragment:Sd,colorspace_pars_fragment:Id,envmap_fragment:bd,envmap_common_pars_fragment:Td,envmap_pars_fragment:_d,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Vd,envmap_vertex:Rd,fog_vertex:Ud,fog_pars_vertex:Ld,fog_fragment:Pd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:kd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Od,lights_pars_begin:Yd,lights_toon_fragment:zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Kd,lights_physical_fragment:Xd,lights_physical_pars_fragment:Zd,lights_fragment_begin:qd,lights_fragment_maps:jd,lights_fragment_end:$d,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:cg,metalnessmap_pars_fragment:lg,morphinstance_vertex:Ag,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:gg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:Bg,normal_vertex:wg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:Qg,opaque_fragment:Dg,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Sg,dithering_fragment:Ig,dithering_pars_fragment:bg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Lg,skinbase_vertex:Pg,skinning_pars_vertex:Gg,skinning_vertex:Ng,skinnormal_vertex:kg,specularmap_fragment:Hg,specularmap_pars_fragment:Og,tonemapping_fragment:Yg,tonemapping_pars_fragment:Vg,transmission_fragment:zg,transmission_pars_fragment:Jg,uv_pars_fragment:Wg,uv_pars_vertex:Kg,uv_vertex:Xg,worldpos_vertex:Zg,background_vert:qg,background_frag:jg,backgroundCube_vert:$g,backgroundCube_frag:ep,cube_vert:tp,cube_frag:np,depth_vert:ip,depth_frag:sp,distanceRGBA_vert:rp,distanceRGBA_frag:op,equirect_vert:ap,equirect_frag:cp,linedashed_vert:lp,linedashed_frag:Ap,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:fp,meshlambert_frag:dp,meshmatcap_vert:gp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:Bp,meshphong_vert:wp,meshphong_frag:Ep,meshphysical_vert:Cp,meshphysical_frag:Mp,meshtoon_vert:xp,meshtoon_frag:Qp,points_vert:Dp,points_frag:vp,shadow_vert:yp,shadow_frag:Sp,sprite_vert:Ip,sprite_frag:bp},ue={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Gn={basic:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new de(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Jt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Jt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new de(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Jt([ue.points,ue.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Jt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Jt([ue.common,ue.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Jt([ue.sprite,ue.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Jt([ue.common,ue.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Jt([ue.lights,ue.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Gn.physical={uniforms:Jt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var fc={r:0,b:0,g:0},Yi=new Tt,Tp=new ot;function _p(i,e,t,n,s,r,o){let a=new de(0),A=r===!0?0:1,c,h,l=null,d=0,u=null;function p(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function m(E){let w=!1,C=p(E);C===null?f(a,A):C&&C.isColor&&(f(C,1),w=!0);let Q=i.xr.getEnvironmentBlendMode();Q==="additive"?n.buffers.color.setClear(0,0,0,1,o):Q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,w){let C=p(w);C&&(C.isCubeTexture||C.mapping===jr)?(h===void 0&&(h=new nt(new Un(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Oi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(Q,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(w.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Yi)),h.material.toneMapped=tt.getTransfer(C.colorSpace)!==lt,(l!==C||d!==C.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,l=C,d=C.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new nt(new Zn(2,2),new Pt({name:"BackgroundMaterial",uniforms:Oi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=tt.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(l!==C||d!==C.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=C,d=C.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,w){E.getRGB(fc,yl(i)),n.buffers.color.setClear(fc.r,fc.g,fc.b,w,o)}function B(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),A=w,f(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(E){A=E,f(a,A)},render:m,addToRenderList:g,dispose:B}}function Fp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,b,F,L,N){let J=!1,V=l(L,F,b);r!==V&&(r=V,c(r.object)),J=u(M,L,F,N),J&&p(M,L,F,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(M,b,F,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function A(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function l(M,b,F){let L=F.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let J=N[b.id];J===void 0&&(J={},N[b.id]=J);let V=J[L];return V===void 0&&(V=d(A()),J[L]=V),V}function d(M){let b=[],F=[],L=[];for(let N=0;N<t;N++)b[N]=0,F[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:F,attributeDivisors:L,object:M,attributes:{},index:null}}function u(M,b,F,L){let N=r.attributes,J=b.attributes,V=0,j=F.getAttributes();for(let U in j)if(j[U].location>=0){let te=N[U],H=J[U];if(H===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),te===void 0||te.attribute!==H||H&&te.data!==H.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(M,b,F,L){let N={},J=b.attributes,V=0,j=F.getAttributes();for(let U in j)if(j[U].location>=0){let te=J[U];te===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));let H={};H.attribute=te,te&&te.data&&(H.data=te.data),N[U]=H,V++}r.attributes=N,r.attributesNum=V,r.index=L}function m(){let M=r.newAttributes;for(let b=0,F=M.length;b<F;b++)M[b]=0}function g(M){f(M,0)}function f(M,b){let F=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;F[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),N[M]!==b&&(i.vertexAttribDivisor(M,b),N[M]=b)}function B(){let M=r.newAttributes,b=r.enabledAttributes;for(let F=0,L=b.length;F<L;F++)b[F]!==M[F]&&(i.disableVertexAttribArray(F),b[F]=0)}function E(M,b,F,L,N,J,V){V===!0?i.vertexAttribIPointer(M,b,F,N,J):i.vertexAttribPointer(M,b,F,L,N,J)}function w(M,b,F,L){m();let N=L.attributes,J=F.getAttributes(),V=b.defaultAttributeValues;for(let j in J){let U=J[j];if(U.location>=0){let Z=N[j];if(Z===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let te=Z.normalized,H=Z.itemSize,ce=e.get(Z);if(ce===void 0)continue;let be=ce.buffer,ke=ce.type,Te=ce.bytesPerElement,O=ke===i.INT||ke===i.UNSIGNED_INT||Z.gpuType===Ta;if(Z.isInterleavedBufferAttribute){let q=Z.data,pe=q.stride,Le=Z.offset;if(q.isInstancedInterleavedBuffer){for(let ve=0;ve<U.locationSize;ve++)f(U.location+ve,q.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<U.locationSize;ve++)g(U.location+ve);i.bindBuffer(i.ARRAY_BUFFER,be);for(let ve=0;ve<U.locationSize;ve++)E(U.location+ve,H/U.locationSize,ke,te,pe*Te,(Le+H/U.locationSize*ve)*Te,O)}else{if(Z.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)f(U.location+q,Z.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let q=0;q<U.locationSize;q++)g(U.location+q);i.bindBuffer(i.ARRAY_BUFFER,be);for(let q=0;q<U.locationSize;q++)E(U.location+q,H/U.locationSize,ke,te,H*Te,H/U.locationSize*q*Te,O)}}else if(V!==void 0){let te=V[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(U.location,te);break;case 3:i.vertexAttrib3fv(U.location,te);break;case 4:i.vertexAttrib4fv(U.location,te);break;default:i.vertexAttrib1fv(U.location,te)}}}}B()}function C(){y();for(let M in n){let b=n[M];for(let F in b){let L=b[F];for(let N in L)h(L[N].object),delete L[N];delete b[F]}delete n[M]}}function Q(M){if(n[M.id]===void 0)return;let b=n[M.id];for(let F in b){let L=b[F];for(let N in L)h(L[N].object),delete L[N];delete b[F]}delete n[M.id]}function v(M){for(let b in n){let F=n[b];if(F[M.id]===void 0)continue;let L=F[M.id];for(let N in L)h(L[N].object),delete L[N];delete F[M.id]}}function y(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:Q,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:B}}function Rp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,l){l!==0&&(i.drawArraysInstanced(n,c,h,l),t.update(h,n,l))}function a(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,l);let u=0;for(let p=0;p<l;p++)u+=h[p];t.update(u,n,1)}function A(c,h,l,d){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,l);let p=0;for(let m=0;m<l;m++)p+=h[m]*d[m];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function Up(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Bn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===Ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==Tn&&!y)}function A(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=A(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let l=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,Q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:l,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:B,maxVaryings:E,maxFragmentUniforms:w,vertexTextures:C,maxSamples:Q}}function Lp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fn,a=new Xe,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(l,d){let u=l.length!==0||d||n!==0||s;return s=d,n=l.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,d){t=h(l,d,0)},this.setState=function(l,d,u){let p=l.clippingPlanes,m=l.clipIntersection,g=l.clipShadows,f=i.get(l);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let B=r?0:n,E=B*4,w=f.clippingState||null;A.value=w,w=h(p,d,E,u);for(let C=0;C!==E;++C)w[C]=t[C];f.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=B}};function c(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,d,u,p){let m=l!==null?l.length:0,g=null;if(m!==0){if(g=A.value,p!==!0||g===null){let f=u+m*4,B=d.matrixWorldInverse;a.getNormalMatrix(B),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,w=u;E!==m;++E,w+=4)o.copy(l[E]).applyMatrix4(B,a),o.normal.toArray(g,w),g[w+3]=o.constant}A.value=g,A.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function Pp(i){let e=new WeakMap;function t(o,a){return a===Sa?o.mapping=ki:a===Ia&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===Ia)if(e.has(o)){let A=e.get(o).texture;return t(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let c=new Is(A.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let A=e.get(a);A!==void 0&&(e.delete(a),A.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hs=4,Dh=[.125,.215,.35,.446,.526,.582],Ji=20,_l=new Wr,vh=new de,Fl=null,Rl=0,Ul=0,Ll=!1,zi=(1+Math.sqrt(5))/2,ks=1/zi,yh=[new _(-zi,ks,0),new _(zi,ks,0),new _(-ks,0,zi),new _(ks,0,zi),new _(0,zi,-ks),new _(0,zi,ks),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],Gp=new _,pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gp}=r;Fl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let A=this._allocateTargets();return A.depthBuffer=!0,this._sceneToCubeUV(e,n,s,A,a),t>0&&this._blur(A,0,0,t),this._applyPMREM(A),this._cleanup(A),A}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Rl,Ul),this._renderer.xr.enabled=Ll,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ls,format:Bn,colorSpace:Ri,depthBuffer:!1},s=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(r)),this._blurMaterial=kp(r,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,_l)}_sceneToCubeUV(e,t,n,s,r){let A=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(vh),l.toneMapping=jn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(s),l.clearDepth(),l.setRenderTarget(null));let m=new yn({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new nt(new Un,m),f=!1,B=e.background;B?B.isColor&&(m.color.copy(B),e.background=null,f=!0):(m.color.copy(vh),f=!0);for(let E=0;E<6;E++){let w=E%3;w===0?(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x+h[E],r.y,r.z)):w===1?(A.up.set(0,0,c[E]),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y+h[E],r.z)):(A.up.set(0,c[E],0),A.position.set(r.x,r.y,r.z),A.lookAt(r.x,r.y,r.z+h[E]));let C=this._cubeSize;dc(s,w*C,E>2?C:0,C,C),l.setRenderTarget(s),f&&l.render(g,A),l.render(e,A)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=u,l.autoClear=d,e.background=B}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ki||e.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let A=this._cubeSize;dc(t,0,0,3*A,2*A),n.setRenderTarget(t),n.render(o,_l)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yh[(s-r-1)%yh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new nt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ji-1),m=r/p,g=isFinite(r)?1+Math.floor(h*m):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);let f=[],B=0;for(let v=0;v<Ji;++v){let y=v/m,x=Math.exp(-y*y/2);f.push(x),v===0?B+=x:v<g&&(B+=2*x)}for(let v=0;v<f.length;v++)f[v]=f[v]/B;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=p,d.mipInt.value=E-n;let w=this._sizeLods[s],C=3*w*(s>E-Hs?s-E+Hs:0),Q=4*(this._cubeSize-w);dc(t,C,Q,3*w,2*w),A.setRenderTarget(t),A.render(l,_l)}};function Np(i){let e=[],t=[],n=[],s=i,r=i-Hs+1+Dh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let A=1/a;o>i-Hs?A=Dh[o-i+Hs-1]:o===0&&(A=0),n.push(A);let c=1/(a-2),h=-c,l=1+c,d=[h,h,l,h,l,l,h,h,l,l,h,l],u=6,p=6,m=3,g=2,f=1,B=new Float32Array(m*p*u),E=new Float32Array(g*p*u),w=new Float32Array(f*p*u);for(let Q=0;Q<u;Q++){let v=Q%3*2/3-1,y=Q>2?0:-1,x=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];B.set(x,m*p*Q),E.set(d,g*p*Q);let M=[Q,Q,Q,Q,Q,Q];w.set(M,f*p*Q)}let C=new je;C.setAttribute("position",new Mt(B,m)),C.setAttribute("uv",new Mt(E,g)),C.setAttribute("faceIndex",new Mt(w,f)),e.push(C),s>Hs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sh(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function kp(i,e,t){let n=new Float32Array(Ji),s=new _(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ih(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function bh(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Hp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let A=a.mapping,c=A===Sa||A===Ia,h=A===ki||A===Hi;if(c||h){let l=e.get(a),d=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new pc(i)),l=c?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new pc(i)),l=c?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let A=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&A++;return A===c}function r(a){let A=a.target;A.removeEventListener("dispose",r);let c=e.get(A);c!==void 0&&(e.delete(A),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Op(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,e,t,n){let s={},r=new WeakMap;function o(l){let d=l.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(l,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function A(l){let d=l.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function c(l){let d=[],u=l.index,p=l.attributes.position,m=0;if(u!==null){let B=u.array;m=u.version;for(let E=0,w=B.length;E<w;E+=3){let C=B[E+0],Q=B[E+1],v=B[E+2];d.push(C,Q,Q,v,v,C)}}else if(p!==void 0){let B=p.array;m=p.version;for(let E=0,w=B.length/3-1;E<w;E+=3){let C=E+0,Q=E+1,v=E+2;d.push(C,Q,Q,v,v,C)}}else return;let g=new(vl(d)?yr:vr)(d,1);g.version=m;let f=r.get(l);f&&e.remove(f),r.set(l,g)}function h(l){let d=r.get(l);if(d){let u=l.index;u!==null&&d.version<u.version&&c(l)}else c(l);return r.get(l)}return{get:a,update:A,getWireframeAttribute:h}}function Vp(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function A(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let g=0;for(let f=0;f<p;f++)g+=u[f];t.update(g,n,1)}function l(d,u,p,m){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,u[f],m[f]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,m,0,p);let f=0;for(let B=0;B<p;B++)f+=u[B]*m[B];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=l}function zp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jp(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,A){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==l){let x=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],B=a.morphAttributes.color||[],E=0;u===!0&&(E=1),p===!0&&(E=2),m===!0&&(E=3);let w=a.attributes.position.count*E,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let Q=new Float32Array(w*C*4*l),v=new xr(Q,w,C,l);v.type=Tn,v.needsUpdate=!0;let y=E*4;for(let M=0;M<l;M++){let b=g[M],F=f[M],L=B[M],N=w*C*4*M;for(let J=0;J<b.count;J++){let V=J*y;u===!0&&(s.fromBufferAttribute(b,J),Q[N+V+0]=s.x,Q[N+V+1]=s.y,Q[N+V+2]=s.z,Q[N+V+3]=0),p===!0&&(s.fromBufferAttribute(F,J),Q[N+V+4]=s.x,Q[N+V+5]=s.y,Q[N+V+6]=s.z,Q[N+V+7]=0),m===!0&&(s.fromBufferAttribute(L,J),Q[N+V+8]=s.x,Q[N+V+9]=s.y,Q[N+V+10]=s.z,Q[N+V+11]=L.itemSize===4?s.w:1)}}d={count:l,texture:v,size:new Qe(w,C)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let p=a.morphTargetsRelative?1:1-u;A.getUniforms().setValue(i,"morphTargetBaseInfluence",p),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wp(i,e,t,n){let s=new WeakMap;function r(A){let c=n.render.frame,h=A.geometry,l=e.get(A,h);if(s.get(l)!==c&&(e.update(l),s.set(l,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),s.get(A)!==c&&(t.update(A.instanceMatrix,i.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,i.ARRAY_BUFFER),s.set(A,c))),A.isSkinnedMesh){let d=A.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return l}function o(){s=new WeakMap}function a(A){let c=A.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Xh=new zt,Th=new Lr(1,1),Zh=new xr,qh=new Zo,jh=new Ir,_h=[],Fh=[],Rh=new Float32Array(16),Uh=new Float32Array(9),Lh=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function jp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(_t(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Ft(t,n)}}function $p(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(_t(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Ft(t,n)}}function em(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(_t(t,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),Ft(t,n)}}function tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=xl,r=Th):r=Xh,t.setTexture2D(e||r,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qh,s)}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function fm(i){switch(i){case 5126:return Kp;case 35664:return Xp;case 35665:return Zp;case 35666:return qp;case 35674:return jp;case 35675:return $p;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function dm(i,e){i.uniform1fv(this.addr,e)}function gm(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function pm(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function mm(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Bm(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wm(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Em(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cm(i,e){i.uniform1iv(this.addr,e)}function Mm(i,e){i.uniform2iv(this.addr,e)}function xm(i,e){i.uniform3iv(this.addr,e)}function Qm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function vm(i,e){i.uniform2uiv(this.addr,e)}function ym(i,e){i.uniform3uiv(this.addr,e)}function Sm(i,e){i.uniform4uiv(this.addr,e)}function Im(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xh,r[o])}function bm(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qh,r[o])}function Tm(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jh,r[o])}function _m(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zh,r[o])}function Fm(i){switch(i){case 5126:return dm;case 35664:return gm;case 35665:return pm;case 35666:return mm;case 35674:return Bm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Cm;case 35667:case 35671:return Mm;case 35668:case 35672:return xm;case 35669:case 35673:return Qm;case 5125:return Dm;case 36294:return vm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return _m}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fm(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Ph(i,e){i.seq.push(e),i.map[e.id]=e}function Rm(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),o=Pl.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){Ph(t,c===void 0?new Gl(a,i,e):new Nl(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new kl(a),Ph(t,l)),t=l}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Rm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Um=37297,Lm=0;function Pm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Nh=new Xe;function Gm(i){tt._getMatrix(Nh,tt.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Pm(i.getShaderSource(e),a)}else return r}function Nm(i,e){let t=Gm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function km(i,e){let t;switch(e){case ih:t="Linear";break;case sh:t="Reinhard";break;case rh:t="Cineon";break;case oh:t="ACESFilmic";break;case ch:t="AgX";break;case lh:t="Neutral";break;case ah:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new _;function Hm(){tt.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Ym(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function Hh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(zm,Wm)}var Jm=new Map;function Wm(i,e){let t=Ze[e];if(t===void 0){let n=Jm.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hl(t)}var Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Km,Xm)}function Xm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Zm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===LA?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function qm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:e="ENVMAP_MODE_REFRACTION";break}return e}function $m(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qr:e="ENVMAP_BLENDING_MULTIPLY";break;case th:e="ENVMAP_BLENDING_MIX";break;case nh:e="ENVMAP_BLENDING_ADD";break}return e}function eB(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tB(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=Zm(t),c=qm(t),h=jm(t),l=$m(t),d=eB(t),u=Om(t),p=Ym(r),m=s.createProgram(),g,f,B=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),f.length>0&&(f+=`
`)):(g=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),f=[Vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==jn?km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Nm("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=Hl(o),o=Hh(o,t),o=Oh(o,t),a=Hl(a),a=Hh(a,t),a=Oh(a,t),o=Yh(o),a=Yh(a),t.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=B+g+o,w=B+f+a,C=Gh(s,s.VERTEX_SHADER,E),Q=Gh(s,s.FRAGMENT_SHADER,w);s.attachShader(m,C),s.attachShader(m,Q),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(b){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(C)||"",N=s.getShaderInfoLog(Q)||"",J=F.trim(),V=L.trim(),j=N.trim(),U=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,Q);else{let te=kh(s,C,"vertex"),H=kh(s,Q,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+J+`
`+te+`
`+H)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(V===""||j==="")&&(Z=!1);Z&&(b.diagnostics={runnable:U,programLog:J,vertexShader:{log:V,prefix:g},fragmentShader:{log:j,prefix:f}})}s.deleteShader(C),s.deleteShader(Q),y=new Os(s,m),x=Vm(s,m)}let y;this.getUniforms=function(){return y===void 0&&v(this),y};let x;this.getAttributes=function(){return x===void 0&&v(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,Um)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=Q,this}var nB=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=nB++,this.code=e,this.usedTimes=0}};function iB(i,e,t,n,s,r,o){let a=new Qr,A=new Ol,c=new Set,h=[],l=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,b,F,L){let N=F.fog,J=L.geometry,V=x.isMeshStandardMaterial?F.environment:null,j=(x.isMeshStandardMaterial?t:e).get(x.envMap||V),U=j&&j.mapping===jr?j.image.height:null,Z=p[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,H=te!==void 0?te.length:0,ce=0;J.morphAttributes.position!==void 0&&(ce=1),J.morphAttributes.normal!==void 0&&(ce=2),J.morphAttributes.color!==void 0&&(ce=3);let be,ke,Te,O;if(Z){let it=Gn[Z];be=it.vertexShader,ke=it.fragmentShader}else be=x.vertexShader,ke=x.fragmentShader,A.update(x),Te=A.getVertexShaderID(x),O=A.getFragmentShaderID(x);let q=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,Ke=!!x.map,Oe=!!x.matcap,T=!!j,Je=!!x.aoMap,Fe=!!x.lightMap,me=!!x.bumpMap,ge=!!x.normalMap,rt=!!x.displacementMap,Be=!!x.emissiveMap,Re=!!x.metalnessMap,ct=!!x.roughnessMap,mt=x.anisotropy>0,I=x.clearcoat>0,D=x.dispersion>0,k=x.iridescence>0,W=x.sheen>0,ne=x.transmission>0,K=mt&&!!x.anisotropyMap,Se=I&&!!x.clearcoatMap,ee=I&&!!x.clearcoatNormalMap,Ee=I&&!!x.clearcoatRoughnessMap,we=k&&!!x.iridescenceMap,se=k&&!!x.iridescenceThicknessMap,Ae=W&&!!x.sheenColorMap,Ne=W&&!!x.sheenRoughnessMap,Ie=!!x.specularMap,he=!!x.specularColorMap,We=!!x.specularIntensityMap,R=ne&&!!x.transmissionMap,ae=ne&&!!x.thicknessMap,le=!!x.gradientMap,Ce=!!x.alphaMap,re=x.alphaTest>0,$=!!x.alphaHash,xe=!!x.extensions,ze=jn;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ze=i.toneMapping);let at={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:ke,defines:x.defines,customVertexShaderID:Te,customFragmentShaderID:O,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ri,alphaToCoverage:!!x.alphaToCoverage,map:Ke,matcap:Oe,envMap:T,envMapMode:T&&j.mapping,envMapCubeUVHeight:U,aoMap:Je,lightMap:Fe,bumpMap:me,normalMap:ge,displacementMap:d&&rt,emissiveMap:Be,normalMapObjectSpace:ge&&x.normalMapType===fh,normalMapTangentSpace:ge&&x.normalMapType===so,metalnessMap:Re,roughnessMap:ct,anisotropy:mt,anisotropyMap:K,clearcoat:I,clearcoatMap:Se,clearcoatNormalMap:ee,clearcoatRoughnessMap:Ee,dispersion:D,iridescence:k,iridescenceMap:we,iridescenceThicknessMap:se,sheen:W,sheenColorMap:Ae,sheenRoughnessMap:Ne,specularMap:Ie,specularColorMap:he,specularIntensityMap:We,transmission:ne,transmissionMap:R,thicknessMap:ae,gradientMap:le,opaque:x.transparent===!1&&x.blending===_i&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:re,alphaHash:$,combine:x.combine,mapUv:Ke&&m(x.map.channel),aoMapUv:Je&&m(x.aoMap.channel),lightMapUv:Fe&&m(x.lightMap.channel),bumpMapUv:me&&m(x.bumpMap.channel),normalMapUv:ge&&m(x.normalMap.channel),displacementMapUv:rt&&m(x.displacementMap.channel),emissiveMapUv:Be&&m(x.emissiveMap.channel),metalnessMapUv:Re&&m(x.metalnessMap.channel),roughnessMapUv:ct&&m(x.roughnessMap.channel),anisotropyMapUv:K&&m(x.anisotropyMap.channel),clearcoatMapUv:Se&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ee&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:se&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&m(x.sheenRoughnessMap.channel),specularMapUv:Ie&&m(x.specularMap.channel),specularColorMapUv:he&&m(x.specularColorMap.channel),specularIntensityMapUv:We&&m(x.specularIntensityMap.channel),transmissionMapUv:R&&m(x.transmissionMap.channel),thicknessMapUv:ae&&m(x.thicknessMap.channel),alphaMapUv:Ce&&m(x.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ge||mt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!J.attributes.uv&&(Ke||Ce),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ke&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ct,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function f(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let b in x.defines)M.push(b),M.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(B(M,x),E(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function B(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function E(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function w(x){let M=p[x.type],b;if(M){let F=Gn[M];b=Qh.clone(F.uniforms)}else b=x.uniforms;return b}function C(x,M){let b;for(let F=0,L=h.length;F<L;F++){let N=h[F];if(N.cacheKey===M){b=N,++b.usedTimes;break}}return b===void 0&&(b=new tB(i,M,x,r),h.push(b)),b}function Q(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function v(x){A.remove(x)}function y(){A.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:w,acquireProgram:C,releaseProgram:Q,releaseShaderCache:v,programs:h,dispose:y}}function sB(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rB(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,d,u,p,m,g){let f=i[e];return f===void 0?(f={id:l.id,object:l,geometry:d,material:u,groupOrder:p,renderOrder:l.renderOrder,z:m,group:g},i[e]=f):(f.id=l.id,f.object=l,f.geometry=d,f.material=u,f.groupOrder=p,f.renderOrder=l.renderOrder,f.z=m,f.group=g),e++,f}function a(l,d,u,p,m,g){let f=o(l,d,u,p,m,g);u.transmission>0?n.push(f):u.transparent===!0?s.push(f):t.push(f)}function A(l,d,u,p,m,g){let f=o(l,d,u,p,m,g);u.transmission>0?n.unshift(f):u.transparent===!0?s.unshift(f):t.unshift(f)}function c(l,d){t.length>1&&t.sort(l||rB),n.length>1&&n.sort(d||zh),s.length>1&&s.sort(d||zh)}function h(){for(let l=e,d=i.length;l<d;l++){let u=i[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:A,finish:h,sort:c}}function oB(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function aB(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new de};break;case"SpotLight":t={position:new _,direction:new _,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function cB(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lB=0;function AB(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hB(i){let e=new aB,t=cB(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new _);let s=new _,r=new ot,o=new ot;function a(c){let h=0,l=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let u=0,p=0,m=0,g=0,f=0,B=0,E=0,w=0,C=0,Q=0,v=0;c.sort(AB);for(let x=0,M=c.length;x<M;x++){let b=c[x],F=b.color,L=b.intensity,N=b.distance,J=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=F.r*L,l+=F.g*L,d+=F.b*L;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],L);v++}else if(b.isDirectionalLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let j=b.shadow,U=t.get(b);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.directionalShadow[u]=U,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=b.shadow.matrix,B++}n.directional[u]=V,u++}else if(b.isSpotLight){let V=e.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(F).multiplyScalar(L),V.distance=N,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[m]=V;let j=b.shadow;if(b.map&&(n.spotLightMap[C]=b.map,C++,j.updateMatrices(b),b.castShadow&&Q++),n.spotLightMatrix[m]=j.matrix,b.castShadow){let U=t.get(b);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.spotShadow[m]=U,n.spotShadowMap[m]=J,w++}m++}else if(b.isRectAreaLight){let V=e.get(b);V.color.copy(F).multiplyScalar(L),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[g]=V,g++}else if(b.isPointLight){let V=e.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){let j=b.shadow,U=t.get(b);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,U.shadowCameraNear=j.camera.near,U.shadowCameraFar=j.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=b.shadow.matrix,E++}n.point[p]=V,p++}else if(b.isHemisphereLight){let V=e.get(b);V.skyColor.copy(b.color).multiplyScalar(L),V.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[f]=V,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=d;let y=n.hash;(y.directionalLength!==u||y.pointLength!==p||y.spotLength!==m||y.rectAreaLength!==g||y.hemiLength!==f||y.numDirectionalShadows!==B||y.numPointShadows!==E||y.numSpotShadows!==w||y.numSpotMaps!==C||y.numLightProbes!==v)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=B,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=w+C-Q,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=v,y.directionalLength=u,y.pointLength=p,y.spotLength=m,y.rectAreaLength=g,y.hemiLength=f,y.numDirectionalShadows=B,y.numPointShadows=E,y.numSpotShadows=w,y.numSpotMaps=C,y.numLightProbes=v,n.version=lB++)}function A(c,h){let l=0,d=0,u=0,p=0,m=0,g=h.matrixWorldInverse;for(let f=0,B=c.length;f<B;f++){let E=c[f];if(E.isDirectionalLight){let w=n.directional[l];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),l++}else if(E.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(E.isRectAreaLight){let w=n.rectArea[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(E.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:A,state:n}}function Wh(i){let e=new hB(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function A(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:A,pushLight:r,pushShadow:o}}function uB(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wh(i),e.set(s,[a])):r>=o.length?(a=new Wh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dB=`uniform sampler2D shadow_pass;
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
}`;function gB(i,e,t){let n=new _s,s=new Qe,r=new Qe,o=new pt,a=new la({depthPacking:uh}),A=new Aa,c={},h=t.maxTextureSize,l={[Kn]:kt,[kt]:Kn,[Ct]:Ct},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:fB,fragmentShader:dB}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new nt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let f=this.type;this.render=function(Q,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||Q.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=f!==Ln&&this.type===Ln,N=f===Ln&&this.type!==Ln;for(let J=0,V=Q.length;J<V;J++){let j=Q[J],U=j.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();if(s.multiply(Z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y)),U.map===null||L===!0||N===!0){let H=this.type!==Ln?{minFilter:jt,magFilter:jt}:{};U.map!==null&&U.map.dispose(),U.map=new Rn(s.x,s.y,H),U.map.texture.name=j.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let te=U.getViewportCount();for(let H=0;H<te;H++){let ce=U.getViewport(H);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),F.viewport(o),U.updateMatrices(j,H),n=U.getFrustum(),w(v,y,U.camera,j,this.type)}U.isPointLightShadow!==!0&&this.type===Ln&&B(U,y),U.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(x,M,b)};function B(Q,v){let y=e.update(m);d.defines.VSM_SAMPLES!==Q.blurSamples&&(d.defines.VSM_SAMPLES=Q.blurSamples,u.defines.VSM_SAMPLES=Q.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),Q.mapPass===null&&(Q.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=Q.map.texture,d.uniforms.resolution.value=Q.mapSize,d.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,m,null),u.uniforms.shadow_pass.value=Q.mapPass.texture,u.uniforms.resolution.value=Q.mapSize,u.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.map),i.clear(),i.renderBufferDirect(v,null,y,u,m,null)}function E(Q,v,y,x){let M=null,b=y.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(b!==void 0)M=b;else if(M=y.isPointLight===!0?A:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=M.uuid,L=v.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let J=N[L];J===void 0&&(J=M.clone(),N[L]=J,v.addEventListener("dispose",C)),M=J}if(M.visible=v.visible,M.wireframe=v.wireframe,x===Ln?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:l[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=y}return M}function w(Q,v,y,x,M){if(Q.visible===!1)return;if(Q.layers.test(v.layers)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&M===Ln)&&(!Q.frustumCulled||n.intersectsObject(Q))){Q.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,Q.matrixWorld);let L=e.update(Q),N=Q.material;if(Array.isArray(N)){let J=L.groups;for(let V=0,j=J.length;V<j;V++){let U=J[V],Z=N[U.materialIndex];if(Z&&Z.visible){let te=E(Q,Z,x,M);Q.onBeforeShadow(i,Q,v,y,L,te,U),i.renderBufferDirect(y,null,L,te,Q,U),Q.onAfterShadow(i,Q,v,y,L,te,U)}}}else if(N.visible){let J=E(Q,N,x,M);Q.onBeforeShadow(i,Q,v,y,L,J,null),i.renderBufferDirect(y,null,L,J,Q,null),Q.onAfterShadow(i,Q,v,y,L,J,null)}}let F=Q.children;for(let L=0,N=F.length;L<N;L++)w(F[L],v,y,x,M)}function C(Q){Q.target.removeEventListener("dispose",C);for(let y in c){let x=c[y],M=Q.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var pB={[Ca]:Ma,[xa]:va,[Qa]:ya,[Fi]:Da,[Ma]:Ca,[va]:xa,[ya]:Qa,[Da]:Fi};function mB(i,e){function t(){let R=!1,ae=new pt,le=null,Ce=new pt(0,0,0,0);return{setMask:function(re){le!==re&&!R&&(i.colorMask(re,re,re,re),le=re)},setLocked:function(re){R=re},setClear:function(re,$,xe,ze,at){at===!0&&(re*=ze,$*=ze,xe*=ze),ae.set(re,$,xe,ze),Ce.equals(ae)===!1&&(i.clearColor(re,$,xe,ze),Ce.copy(ae))},reset:function(){R=!1,le=null,Ce.set(-1,0,0,0)}}}function n(){let R=!1,ae=!1,le=null,Ce=null,re=null;return{setReversed:function($){if(ae!==$){let xe=e.get("EXT_clip_control");$?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ae=$;let ze=re;re=null,this.setClear(ze)}},getReversed:function(){return ae},setTest:function($){$?q(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function($){le!==$&&!R&&(i.depthMask($),le=$)},setFunc:function($){if(ae&&($=pB[$]),Ce!==$){switch($){case Ca:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=$}},setLocked:function($){R=$},setClear:function($){re!==$&&(ae&&($=1-$),i.clearDepth($),re=$)},reset:function(){R=!1,le=null,Ce=null,re=null,ae=!1}}}function s(){let R=!1,ae=null,le=null,Ce=null,re=null,$=null,xe=null,ze=null,at=null;return{setTest:function(it){R||(it?q(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(it){ae!==it&&!R&&(i.stencilMask(it),ae=it)},setFunc:function(it,Mn,un){(le!==it||Ce!==Mn||re!==un)&&(i.stencilFunc(it,Mn,un),le=it,Ce=Mn,re=un)},setOp:function(it,Mn,un){($!==it||xe!==Mn||ze!==un)&&(i.stencilOp(it,Mn,un),$=it,xe=Mn,ze=un)},setLocked:function(it){R=it},setClear:function(it){at!==it&&(i.clearStencil(it),at=it)},reset:function(){R=!1,ae=null,le=null,Ce=null,re=null,$=null,xe=null,ze=null,at=null}}}let r=new t,o=new n,a=new s,A=new WeakMap,c=new WeakMap,h={},l={},d=new WeakMap,u=[],p=null,m=!1,g=null,f=null,B=null,E=null,w=null,C=null,Q=null,v=new de(0,0,0),y=0,x=!1,M=null,b=null,F=null,L=null,N=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=j>=1):U.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=j>=2);let Z=null,te={},H=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),be=new pt().fromArray(H),ke=new pt().fromArray(ce);function Te(R,ae,le,Ce){let re=new Uint8Array(4),$=i.createTexture();i.bindTexture(R,$),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<le;xe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ae+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return $}let O={};O[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Fi),me(!1),ge(ul),q(i.CULL_FACE),Je(qn);function q(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function pe(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Le(R,ae){return l[R]!==ae?(i.bindFramebuffer(R,ae),l[R]=ae,R===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ae),R===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ve(R,ae){let le=u,Ce=!1;if(R){le=d.get(ae),le===void 0&&(le=[],d.set(ae,le));let re=R.textures;if(le.length!==re.length||le[0]!==i.COLOR_ATTACHMENT0){for(let $=0,xe=re.length;$<xe;$++)le[$]=i.COLOR_ATTACHMENT0+$;le.length=re.length,Ce=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(le)}function Ke(R){return p!==R?(i.useProgram(R),p=R,!0):!1}let Oe={[ui]:i.FUNC_ADD,[GA]:i.FUNC_SUBTRACT,[NA]:i.FUNC_REVERSE_SUBTRACT};Oe[kA]=i.MIN,Oe[HA]=i.MAX;let T={[OA]:i.ZERO,[YA]:i.ONE,[VA]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[ZA]:i.SRC_ALPHA_SATURATE,[KA]:i.DST_COLOR,[JA]:i.DST_ALPHA,[zA]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[XA]:i.ONE_MINUS_DST_COLOR,[WA]:i.ONE_MINUS_DST_ALPHA,[qA]:i.CONSTANT_COLOR,[jA]:i.ONE_MINUS_CONSTANT_COLOR,[$A]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Je(R,ae,le,Ce,re,$,xe,ze,at,it){if(R===qn){m===!0&&(pe(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),R!==PA){if(R!==g||it!==x){if((f!==ui||w!==ui)&&(i.blendEquation(i.FUNC_ADD),f=ui,w=ui),it)switch(R){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}B=null,E=null,C=null,Q=null,v.set(0,0,0),y=0,g=R,x=it}return}re=re||ae,$=$||le,xe=xe||Ce,(ae!==f||re!==w)&&(i.blendEquationSeparate(Oe[ae],Oe[re]),f=ae,w=re),(le!==B||Ce!==E||$!==C||xe!==Q)&&(i.blendFuncSeparate(T[le],T[Ce],T[$],T[xe]),B=le,E=Ce,C=$,Q=xe),(ze.equals(v)===!1||at!==y)&&(i.blendColor(ze.r,ze.g,ze.b,at),v.copy(ze),y=at),g=R,x=!1}function Fe(R,ae){R.side===Ct?pe(i.CULL_FACE):q(i.CULL_FACE);let le=R.side===kt;ae&&(le=!le),me(le),R.blending===_i&&R.transparent===!1?Je(qn):Je(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let Ce=R.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Be(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(R){M!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),M=R)}function ge(R){R!==RA?(q(i.CULL_FACE),R!==b&&(R===ul?i.cullFace(i.BACK):R===UA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),b=R}function rt(R){R!==F&&(V&&i.lineWidth(R),F=R)}function Be(R,ae,le){R?(q(i.POLYGON_OFFSET_FILL),(L!==ae||N!==le)&&(i.polygonOffset(ae,le),L=ae,N=le)):pe(i.POLYGON_OFFSET_FILL)}function Re(R){R?q(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ct(R){R===void 0&&(R=i.TEXTURE0+J-1),Z!==R&&(i.activeTexture(R),Z=R)}function mt(R,ae,le){le===void 0&&(Z===null?le=i.TEXTURE0+J-1:le=Z);let Ce=te[le];Ce===void 0&&(Ce={type:void 0,texture:void 0},te[le]=Ce),(Ce.type!==R||Ce.texture!==ae)&&(Z!==le&&(i.activeTexture(le),Z=le),i.bindTexture(R,ae||O[R]),Ce.type=R,Ce.texture=ae)}function I(){let R=te[Z];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ne(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ee(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function we(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function se(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ae(R){be.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),be.copy(R))}function Ne(R){ke.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ke.copy(R))}function Ie(R,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let Ce=le.get(R);Ce===void 0&&(Ce=i.getUniformBlockIndex(ae,R.name),le.set(R,Ce))}function he(R,ae){let Ce=c.get(ae).get(R);A.get(ae)!==Ce&&(i.uniformBlockBinding(ae,Ce,R.__bindingPointIndex),A.set(ae,Ce))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,te={},l={},d=new WeakMap,u=[],p=null,m=!1,g=null,f=null,B=null,E=null,w=null,C=null,Q=null,v=new de(0,0,0),y=0,x=!1,M=null,b=null,F=null,L=null,N=null,be.set(0,0,i.canvas.width,i.canvas.height),ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:pe,bindFramebuffer:Le,drawBuffers:ve,useProgram:Ke,setBlending:Je,setMaterial:Fe,setFlipSided:me,setCullFace:ge,setLineWidth:rt,setPolygonOffset:Be,setScissorTest:Re,activeTexture:ct,bindTexture:mt,unbindTexture:I,compressedTexImage2D:D,compressedTexImage3D:k,texImage2D:we,texImage3D:se,updateUBOMapping:Ie,uniformBlockBinding:he,texStorage2D:ee,texStorage3D:Ee,texSubImage2D:W,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:Ae,viewport:Ne,reset:We}}function BB(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,l,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,D){return u?new OffscreenCanvas(I,D):Qs("canvas")}function m(I,D,k){let W=1,ne=mt(I);if((ne.width>k||ne.height>k)&&(W=k/Math.max(ne.width,ne.height)),W<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(W*ne.width),Se=Math.floor(W*ne.height);l===void 0&&(l=p(K,Se));let ee=D?p(K,Se):l;return ee.width=K,ee.height=Se,ee.getContext("2d").drawImage(I,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Se+")."),ee}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function g(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function B(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,D,k,W,ne=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=D;if(D===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),D===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),D===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),D===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),D===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),D===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),D===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),D===i.RGBA){let Se=ne?Cr:tt.getTransfer(W);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Se===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function w(I,D){let k;return I?D===null||D===pi||D===Ps?k=i.DEPTH24_STENCIL8:D===Tn?k=i.DEPTH32F_STENCIL8:D===Us&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===pi||D===Ps?k=i.DEPTH_COMPONENT24:D===Tn?k=i.DEPTH_COMPONENT32F:D===Us&&(k=i.DEPTH_COMPONENT16),k}function C(I,D){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==cn?Math.log2(Math.max(D.width,D.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?D.mipmaps.length:1}function Q(I){let D=I.target;D.removeEventListener("dispose",Q),y(D),D.isVideoTexture&&h.delete(D)}function v(I){let D=I.target;D.removeEventListener("dispose",v),M(D)}function y(I){let D=n.get(I);if(D.__webglInit===void 0)return;let k=I.source,W=d.get(k);if(W){let ne=W[D.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&x(I),Object.keys(W).length===0&&d.delete(k)}n.remove(I)}function x(I){let D=n.get(I);i.deleteTexture(D.__webglTexture);let k=I.source,W=d.get(k);delete W[D.__cacheKey],o.memory.textures--}function M(I){let D=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(D.__webglFramebuffer[W]))for(let ne=0;ne<D.__webglFramebuffer[W].length;ne++)i.deleteFramebuffer(D.__webglFramebuffer[W][ne]);else i.deleteFramebuffer(D.__webglFramebuffer[W]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[W])}else{if(Array.isArray(D.__webglFramebuffer))for(let W=0;W<D.__webglFramebuffer.length;W++)i.deleteFramebuffer(D.__webglFramebuffer[W]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let W=0;W<D.__webglColorRenderbuffer.length;W++)D.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[W]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let k=I.textures;for(let W=0,ne=k.length;W<ne;W++){let K=n.get(k[W]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[W])}n.remove(I)}let b=0;function F(){b=0}function L(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function N(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()}function J(I,D){let k=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let W=I.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(k,I,D);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+D)}function V(I,D){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){O(k,I,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+D)}function j(I,D){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){O(k,I,D);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+D)}function U(I,D){let k=n.get(I);if(I.version>0&&k.__version!==I.version){q(k,I,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+D)}let Z={[Cs]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},te={[jt]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},H={[dh]:i.NEVER,[Eh]:i.ALWAYS,[gh]:i.LESS,[xl]:i.LEQUAL,[ph]:i.EQUAL,[wh]:i.GEQUAL,[mh]:i.GREATER,[Bh]:i.NOTEQUAL};function ce(I,D){if(D.type===Tn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===cn||D.magFilter===ba||D.magFilter===$r||D.magFilter===Pn||D.minFilter===cn||D.minFilter===ba||D.minFilter===$r||D.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Z[D.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Z[D.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Z[D.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[D.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[D.minFilter]),D.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,H[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===jt||D.minFilter!==$r&&D.minFilter!==Pn||D.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function be(I,D){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,D.addEventListener("dispose",Q));let W=D.source,ne=d.get(W);ne===void 0&&(ne={},d.set(W,ne));let K=N(D);if(K!==I.__cacheKey){ne[K]===void 0&&(ne[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[K].usedTimes++;let Se=ne[I.__cacheKey];Se!==void 0&&(ne[I.__cacheKey].usedTimes--,Se.usedTimes===0&&x(D)),I.__cacheKey=K,I.__webglTexture=ne[K].texture}return k}function ke(I,D,k){return Math.floor(Math.floor(I/k)/D)}function Te(I,D,k,W){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,k,W,D.data);else{K.sort((se,Ae)=>se.start-Ae.start);let Se=0;for(let se=1;se<K.length;se++){let Ae=K[Se],Ne=K[se],Ie=Ae.start+Ae.count,he=ke(Ne.start,D.width,4),We=ke(Ae.start,D.width,4);Ne.start<=Ie+1&&he===We&&ke(Ne.start+Ne.count-1,D.width,4)===he?Ae.count=Math.max(Ae.count,Ne.start+Ne.count-Ae.start):(++Se,K[Se]=Ne)}K.length=Se+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let se=0,Ae=K.length;se<Ae;se++){let Ne=K[se],Ie=Math.floor(Ne.start/4),he=Math.ceil(Ne.count/4),We=Ie%D.width,R=Math.floor(Ie/D.width),ae=he,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,We,R,ae,le,k,W,D.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function O(I,D,k){let W=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(W=i.TEXTURE_3D);let ne=be(I,D),K=D.source;t.bindTexture(W,I.__webglTexture,i.TEXTURE0+k);let Se=n.get(K);if(K.version!==Se.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ee=tt.getPrimaries(tt.workingColorSpace),Ee=D.colorSpace===$n?null:tt.getPrimaries(D.colorSpace),we=D.colorSpace===$n||ee===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=m(D.image,!1,s.maxTextureSize);se=ct(D,se);let Ae=r.convert(D.format,D.colorSpace),Ne=r.convert(D.type),Ie=E(D.internalFormat,Ae,Ne,D.colorSpace,D.isVideoTexture);ce(W,D);let he,We=D.mipmaps,R=D.isVideoTexture!==!0,ae=Se.__version===void 0||ne===!0,le=K.dataReady,Ce=C(D,se);if(D.isDepthTexture)Ie=w(D.format===Gs,D.type),ae&&(R?t.texStorage2D(i.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,Ae,Ne,null));else if(D.isDataTexture)if(We.length>0){R&&ae&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,We[0].width,We[0].height);for(let re=0,$=We.length;re<$;re++)he=We[re],R?le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,Ae,Ne,he.data):t.texImage2D(i.TEXTURE_2D,re,Ie,he.width,he.height,0,Ae,Ne,he.data);D.generateMipmaps=!1}else R?(ae&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,se.width,se.height),le&&Te(D,se,Ae,Ne)):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,Ae,Ne,se.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){R&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ie,We[0].width,We[0].height,se.depth);for(let re=0,$=We.length;re<$;re++)if(he=We[re],D.format!==Bn)if(Ae!==null)if(R){if(le)if(D.layerUpdates.size>0){let xe=Tl(he.width,he.height,D.format,D.type);for(let ze of D.layerUpdates){let at=he.data.subarray(ze*xe/he.data.BYTES_PER_ELEMENT,(ze+1)*xe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ze,he.width,he.height,1,Ae,at)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,he.width,he.height,se.depth,Ae,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ie,he.width,he.height,se.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,he.width,he.height,se.depth,Ae,Ne,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ie,he.width,he.height,se.depth,0,Ae,Ne,he.data)}else{R&&ae&&t.texStorage2D(i.TEXTURE_2D,Ce,Ie,We[0].width,We[0].height);for(let re=0,$=We.length;re<$;re++)he=We[re],D.format!==Bn?Ae!==null?R?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,Ae,he.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ie,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,Ae,Ne,he.data):t.texImage2D(i.TEXTURE_2D,re,Ie,he.width,he.height,0,Ae,Ne,he.data)}else if(D.isDataArrayTexture)if(R){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ie,se.width,se.height,se.depth),le)if(D.layerUpdates.size>0){let re=Tl(se.width,se.height,D.format,D.type);for(let $ of D.layerUpdates){let xe=se.data.subarray($*re/se.data.BYTES_PER_ELEMENT,($+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,Ae,Ne,xe)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ae,Ne,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,Ae,Ne,se.data);else if(D.isData3DTexture)R?(ae&&t.texStorage3D(i.TEXTURE_3D,Ce,Ie,se.width,se.height,se.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ae,Ne,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,Ae,Ne,se.data);else if(D.isFramebufferTexture){if(ae)if(R)t.texStorage2D(i.TEXTURE_2D,Ce,Ie,se.width,se.height);else{let re=se.width,$=se.height;for(let xe=0;xe<Ce;xe++)t.texImage2D(i.TEXTURE_2D,xe,Ie,re,$,0,Ae,Ne,null),re>>=1,$>>=1}}else if(We.length>0){if(R&&ae){let re=mt(We[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Ie,re.width,re.height)}for(let re=0,$=We.length;re<$;re++)he=We[re],R?le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae,Ne,he):t.texImage2D(i.TEXTURE_2D,re,Ie,Ae,Ne,he);D.generateMipmaps=!1}else if(R){if(ae){let re=mt(se);t.texStorage2D(i.TEXTURE_2D,Ce,Ie,re.width,re.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ne,se)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Ae,Ne,se);g(D)&&f(W),Se.__version=K.version,D.onUpdate&&D.onUpdate(D)}I.__version=D.version}function q(I,D,k){if(D.image.length!==6)return;let W=be(I,D),ne=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let K=n.get(ne);if(ne.version!==K.__version||W===!0){t.activeTexture(i.TEXTURE0+k);let Se=tt.getPrimaries(tt.workingColorSpace),ee=D.colorSpace===$n?null:tt.getPrimaries(D.colorSpace),Ee=D.colorSpace===$n||Se===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let we=D.isCompressedTexture||D.image[0].isCompressedTexture,se=D.image[0]&&D.image[0].isDataTexture,Ae=[];for(let $=0;$<6;$++)!we&&!se?Ae[$]=m(D.image[$],!0,s.maxCubemapSize):Ae[$]=se?D.image[$].image:D.image[$],Ae[$]=ct(D,Ae[$]);let Ne=Ae[0],Ie=r.convert(D.format,D.colorSpace),he=r.convert(D.type),We=E(D.internalFormat,Ie,he,D.colorSpace),R=D.isVideoTexture!==!0,ae=K.__version===void 0||W===!0,le=ne.dataReady,Ce=C(D,Ne);ce(i.TEXTURE_CUBE_MAP,D);let re;if(we){R&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,We,Ne.width,Ne.height);for(let $=0;$<6;$++){re=Ae[$].mipmaps;for(let xe=0;xe<re.length;xe++){let ze=re[xe];D.format!==Bn?Ie!==null?R?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,0,0,ze.width,ze.height,Ie,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,We,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,0,0,ze.width,ze.height,Ie,he,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,We,ze.width,ze.height,0,Ie,he,ze.data)}}}else{if(re=D.mipmaps,R&&ae){re.length>0&&Ce++;let $=mt(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,We,$.width,$.height)}for(let $=0;$<6;$++)if(se){R?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ae[$].width,Ae[$].height,Ie,he,Ae[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Ae[$].width,Ae[$].height,0,Ie,he,Ae[$].data);for(let xe=0;xe<re.length;xe++){let at=re[xe].image[$].image;R?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,0,0,at.width,at.height,Ie,he,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,We,at.width,at.height,0,Ie,he,at.data)}}else{R?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,he,Ae[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Ie,he,Ae[$]);for(let xe=0;xe<re.length;xe++){let ze=re[xe];R?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,0,0,Ie,he,ze.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,We,Ie,he,ze.image[$])}}}g(D)&&f(i.TEXTURE_CUBE_MAP),K.__version=ne.version,D.onUpdate&&D.onUpdate(D)}I.__version=D.version}function pe(I,D,k,W,ne,K){let Se=r.convert(k.format,k.colorSpace),ee=r.convert(k.type),Ee=E(k.internalFormat,Se,ee,k.colorSpace),we=n.get(D),se=n.get(k);if(se.__renderTarget=D,!we.__hasExternalTextures){let Ae=Math.max(1,D.width>>K),Ne=Math.max(1,D.height>>K);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Ee,Ae,Ne,D.depth,0,Se,ee,null):t.texImage2D(ne,K,Ee,Ae,Ne,0,Se,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Be(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,ne,se.__webglTexture,0,rt(D)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,ne,se.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(I,D,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),D.depthBuffer){let W=D.depthTexture,ne=W&&W.isDepthTexture?W.type:null,K=w(D.stencilBuffer,ne),Se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=rt(D);Be(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,K,D.width,D.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,K,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,K,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,I)}else{let W=D.textures;for(let ne=0;ne<W.length;ne++){let K=W[ne],Se=r.convert(K.format,K.colorSpace),ee=r.convert(K.type),Ee=E(K.internalFormat,Se,ee,K.colorSpace),we=rt(D);k&&Be(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Ee,D.width,D.height):Be(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Ee,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(I,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(D.depthTexture);W.__renderTarget=D,(!W.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),J(D.depthTexture,0);let ne=W.__webglTexture,K=rt(D);if(D.depthTexture.format===Ms)Be(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(D.depthTexture.format===Gs)Be(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ke(I){let D=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==I.depthTexture){let W=I.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),W){let ne=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,W.removeEventListener("dispose",ne)};W.addEventListener("dispose",ne),D.__depthDisposeCallback=ne}D.__boundDepthTexture=W}if(I.depthTexture&&!D.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let W=I.texture.mipmaps;W&&W.length>0?ve(D.__webglFramebuffer[0],I):ve(D.__webglFramebuffer,I)}else if(k){D.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[W]),D.__webglDepthbuffer[W]===void 0)D.__webglDepthbuffer[W]=i.createRenderbuffer(),Le(D.__webglDepthbuffer[W],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=D.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}else{let W=I.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Le(D.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(I,D,k){let W=n.get(I);D!==void 0&&pe(W.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ke(I)}function T(I){let D=I.texture,k=n.get(I),W=n.get(D);I.addEventListener("dispose",v);let ne=I.textures,K=I.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=D.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(D.mipmaps&&D.mipmaps.length>0){k.__webglFramebuffer[ee]=[];for(let Ee=0;Ee<D.mipmaps.length;Ee++)k.__webglFramebuffer[ee][Ee]=i.createFramebuffer()}else k.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){k.__webglFramebuffer=[];for(let ee=0;ee<D.mipmaps.length;ee++)k.__webglFramebuffer[ee]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ee=0,Ee=ne.length;ee<Ee;ee++){let we=n.get(ne[ee]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Be(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let Ee=ne[ee];k.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);let we=r.convert(Ee.format,Ee.colorSpace),se=r.convert(Ee.type),Ae=E(Ee.internalFormat,we,se,Ee.colorSpace,I.isXRRenderTarget===!0),Ne=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ae,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,k.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),ce(i.TEXTURE_CUBE_MAP,D);for(let ee=0;ee<6;ee++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)pe(k.__webglFramebuffer[ee][Ee],I,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee);else pe(k.__webglFramebuffer[ee],I,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(D)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ee=0,Ee=ne.length;ee<Ee;ee++){let we=ne[ee],se=n.get(we),Ae=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,se.__webglTexture),ce(Ae,we),pe(k.__webglFramebuffer,I,we,i.COLOR_ATTACHMENT0+ee,Ae,0),g(we)&&f(Ae)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,W.__webglTexture),ce(ee,D),D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)pe(k.__webglFramebuffer[Ee],I,D,i.COLOR_ATTACHMENT0,ee,Ee);else pe(k.__webglFramebuffer,I,D,i.COLOR_ATTACHMENT0,ee,0);g(D)&&f(ee),t.unbindTexture()}I.depthBuffer&&Ke(I)}function Je(I){let D=I.textures;for(let k=0,W=D.length;k<W;k++){let ne=D[k];if(g(ne)){let K=B(I),Se=n.get(ne).__webglTexture;t.bindTexture(K,Se),f(K),t.unbindTexture()}}}let Fe=[],me=[];function ge(I){if(I.samples>0){if(Be(I)===!1){let D=I.textures,k=I.width,W=I.height,ne=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(I),ee=D.length>1;if(ee)for(let we=0;we<D.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Ee=I.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let we=0;we<D.length;we++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let se=n.get(D[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,k,W,0,0,k,W,ne,i.NEAREST),A===!0&&(Fe.length=0,me.length=0,Fe.push(i.COLOR_ATTACHMENT0+we),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Fe.push(K),me.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let we=0;we<D.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Se.__webglColorRenderbuffer[we]);let se=n.get(D[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&A){let D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function Be(I){let D=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Re(I){let D=o.render.frame;h.get(I)!==D&&(h.set(I,D),I.update())}function ct(I,D){let k=I.colorSpace,W=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Ri&&k!==$n&&(tt.getTransfer(k)===lt?(W!==Bn||ne!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),D}function mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=U,this.rebindTextures=Oe,this.setupRenderTarget=T,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Be}function wB(i,e){function t(n,s=$n){let r,o=tt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Cl)return i.RGB;if(n===Bn)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Ra)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Na||n===ka||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ya||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ya)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ja||n===Wa||n===Ka||n===Xa||n===Za||n===qa||n===ja||n===$a||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===lc||n===Ac||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var EB=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CB=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:EB,fragmentShader:CB,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,h=null,l=null,d=null,u=null,p=null,m=typeof XRWebGLBinding<"u",g=new Vl,f={},B=t.getContextAttributes(),E=null,w=null,C=[],Q=[],v=new Qe,y=null,x=new Nt;x.viewport=new pt;let M=new Nt;M.viewport=new pt;let b=[x,M],F=new Ea,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=C[O];return q===void 0&&(q=new bs,C[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=C[O];return q===void 0&&(q=new bs,C[O]=q),q.getGripSpace()},this.getHand=function(O){let q=C[O];return q===void 0&&(q=new bs,C[O]=q),q.getHandSpace()};function J(O){let q=Q.indexOf(O.inputSource);if(q===-1)return;let pe=C[q];pe!==void 0&&(pe.update(O.inputSource,O.frame,c||o),pe.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let O=0;O<C.length;O++){let q=Q[O];q!==null&&(Q[O]=null,C[O].disconnect(q))}L=null,N=null,g.reset();for(let O in f)delete f[O];e.setRenderTarget(E),u=null,d=null,l=null,s=null,w=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return l===null&&m&&(l=new XRWebGLBinding(s,t)),l},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),B.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Le=null,ve=null;B.depth&&(ve=B.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=B.stencil?Gs:Ms,Le=B.stencil?Ps:pi);let Ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};l=this.getBinding(),d=l.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Rn(d.textureWidth,d.textureHeight,{format:Bn,type:bn,depthTexture:new Lr(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:B.stencil,colorSpace:e.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Rn(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(O){for(let q=0;q<O.removed.length;q++){let pe=O.removed[q],Le=Q.indexOf(pe);Le>=0&&(Q[Le]=null,C[Le].disconnect(pe))}for(let q=0;q<O.added.length;q++){let pe=O.added[q],Le=Q.indexOf(pe);if(Le===-1){for(let Ke=0;Ke<C.length;Ke++)if(Ke>=Q.length){Q.push(pe),Le=Ke;break}else if(Q[Ke]===null){Q[Ke]=pe,Le=Ke;break}if(Le===-1)break}let ve=C[Le];ve&&ve.connect(pe)}}let U=new _,Z=new _;function te(O,q,pe){U.setFromMatrixPosition(q.matrixWorld),Z.setFromMatrixPosition(pe.matrixWorld);let Le=U.distanceTo(Z),ve=q.projectionMatrix.elements,Ke=pe.projectionMatrix.elements,Oe=ve[14]/(ve[10]-1),T=ve[14]/(ve[10]+1),Je=(ve[9]+1)/ve[5],Fe=(ve[9]-1)/ve[5],me=(ve[8]-1)/ve[0],ge=(Ke[8]+1)/Ke[0],rt=Oe*me,Be=Oe*ge,Re=Le/(-me+ge),ct=Re*-me;if(q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ct),O.translateZ(Re),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ve[10]===-1)O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let mt=Oe+Re,I=T+Re,D=rt-ct,k=Be+(Le-ct),W=Je*T/I*mt,ne=Fe*T/I*mt;O.projectionMatrix.makePerspective(D,k,W,ne,mt,I),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function H(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,pe=O.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),F.near=M.near=x.near=q,F.far=M.far=x.far=pe,(L!==F.near||N!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,N=F.far),F.layers.mask=O.layers.mask|6,x.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Le=O.parent,ve=F.cameras;H(F,Le);for(let Ke=0;Ke<ve.length;Ke++)H(ve[Ke],Le);ve.length===2?te(F,x,M):F.projectionMatrix.copy(x.projectionMatrix),ce(O,F,Le)};function ce(O,q,pe){pe===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(pe.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=xs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return A},this.setFoveation=function(O){A=O,d!==null&&(d.fixedFoveation=O),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(O){return f[O]};let be=null;function ke(O,q){if(h=q.getViewerPose(c||o),p=q,h!==null){let pe=h.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Le=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let T=0;T<pe.length;T++){let Je=pe[T],Fe=null;if(u!==null)Fe=u.getViewport(Je);else{let ge=l.getViewSubImage(d,Je);Fe=ge.viewport,T===0&&(e.setRenderTargetTextures(w,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(w))}let me=b[T];me===void 0&&(me=new Nt,me.layers.enable(T),me.viewport=new pt,b[T]=me),me.matrix.fromArray(Je.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Je.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),T===0&&(F.matrix.copy(me.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(me)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){l=n.getBinding();let T=l.getDepthInformation(pe[0]);T&&T.isValid&&T.texture&&g.init(T,s.renderState)}if(ve&&ve.includes("camera-access")&&m){e.state.unbindTexture(),l=n.getBinding();for(let T=0;T<pe.length;T++){let Je=pe[T].camera;if(Je){let Fe=f[Je];Fe||(Fe=new Pr,f[Je]=Fe);let me=l.getCameraImage(Je);Fe.sourceTexture=me}}}}for(let pe=0;pe<C.length;pe++){let Le=Q[pe],ve=C[pe];Le!==null&&ve!==void 0&&ve.update(Le,q,c||o)}be&&be(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}let Te=new Kh;Te.setAnimationLoop(ke),this.setAnimationLoop=function(O){be=O},this.dispose=function(){}}},Vi=new Tt,MB=new ot;function xB(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,yl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,B,E,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),l(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&u(g,f,w)):f.isMeshMatcapMaterial?(r(g,f),p(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),m(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?A(g,f,B,E):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===kt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===kt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let B=e.get(f),E=B.envMap,w=B.envMapRotation;E&&(g.envMap.value=E,Vi.copy(w),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),g.envMapRotation.value.setFromMatrix4(MB.makeRotationFromEuler(Vi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function A(g,f,B,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*B,g.scale.value=E*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function l(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,B){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=B.texture,g.transmissionSamplerSize.value.set(B.width,B.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,f){f.matcap&&(g.matcap.value=f.matcap)}function m(g,f){let B=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(B.matrixWorld),g.nearDistance.value=B.shadow.camera.near,g.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function QB(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function A(B,E){let w=E.program;n.uniformBlockBinding(B,w)}function c(B,E){let w=s[B.id];w===void 0&&(p(B),w=h(B),s[B.id]=w,B.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(B,C);let Q=e.render.frame;r[B.id]!==Q&&(d(B),r[B.id]=Q)}function h(B){let E=l();B.__bindingPointIndex=E;let w=i.createBuffer(),C=B.__size,Q=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,C,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,w),w}function l(){for(let B=0;B<a;B++)if(o.indexOf(B)===-1)return o.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(B){let E=s[B.id],w=B.uniforms,C=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let Q=0,v=w.length;Q<v;Q++){let y=Array.isArray(w[Q])?w[Q]:[w[Q]];for(let x=0,M=y.length;x<M;x++){let b=y[x];if(u(b,Q,x,C)===!0){let F=b.__offset,L=Array.isArray(b.value)?b.value:[b.value],N=0;for(let J=0;J<L.length;J++){let V=L[J],j=m(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+N,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(B,E,w,C){let Q=B.value,v=E+"_"+w;if(C[v]===void 0)return typeof Q=="number"||typeof Q=="boolean"?C[v]=Q:C[v]=Q.clone(),!0;{let y=C[v];if(typeof Q=="number"||typeof Q=="boolean"){if(y!==Q)return C[v]=Q,!0}else if(y.equals(Q)===!1)return y.copy(Q),!0}return!1}function p(B){let E=B.uniforms,w=0,C=16;for(let v=0,y=E.length;v<y;v++){let x=Array.isArray(E[v])?E[v]:[E[v]];for(let M=0,b=x.length;M<b;M++){let F=x[M],L=Array.isArray(F.value)?F.value:[F.value];for(let N=0,J=L.length;N<J;N++){let V=L[N],j=m(V),U=w%C,Z=U%j.boundary,te=U+Z;w+=Z,te!==0&&C-te<j.storage&&(w+=C-te),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=w,w+=j.storage}}}let Q=w%C;return Q>0&&(w+=C-Q),B.__size=w,B.__cache={},this}function m(B){let E={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(E.boundary=4,E.storage=4):B.isVector2?(E.boundary=8,E.storage=8):B.isVector3||B.isColor?(E.boundary=16,E.storage=12):B.isVector4?(E.boundary=16,E.storage=16):B.isMatrix3?(E.boundary=48,E.storage=48):B.isMatrix4?(E.boundary=64,E.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),E}function g(B){let E=B.target;E.removeEventListener("dispose",g);let w=o.indexOf(E.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let B in s)i.deleteBuffer(s[B]);o=[],s={},r={}}return{bind:A,update:c,dispose:f}}var mc=class{constructor(e={}){let{canvas:t=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,B=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1;this._outputColorSpace=Gt;let Q=0,v=0,y=null,x=-1,M=null,b=new pt,F=new pt,L=null,N=new de(0),J=0,V=t.width,j=t.height,U=1,Z=null,te=null,H=new pt(0,0,V,j),ce=new pt(0,0,V,j),be=!1,ke=new _s,Te=!1,O=!1,q=new ot,pe=new _,Le=new pt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Oe(){return y===null?U:1}let T=n;function Je(S,P){return t.getContext(S,P)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",re,!1),T===null){let P="webgl2";if(T=Je(P,S),T===null)throw Je(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Fe,me,ge,rt,Be,Re,ct,mt,I,D,k,W,ne,K,Se,ee,Ee,we,se,Ae,Ne,Ie,he,We;function R(){Fe=new Op(T),Fe.init(),Ie=new wB(T,Fe),me=new Up(T,Fe,e,Ie),ge=new mB(T,Fe),me.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),rt=new zp(T),Be=new sB,Re=new BB(T,Fe,ge,Be,me,Ie,rt),ct=new Pp(w),mt=new Hp(w),I=new qf(T),he=new Fp(T,I),D=new Yp(T,I,rt,he),k=new Wp(T,D,I,rt),se=new Jp(T,me,Re),ee=new Lp(Be),W=new iB(w,ct,mt,Fe,me,he,ee),ne=new xB(w,Be),K=new oB,Se=new uB(Fe),we=new _p(w,ct,mt,ge,k,u,A),Ee=new gB(w,k,me),We=new QB(T,rt,me,ge),Ae=new Rp(T,Fe,rt),Ne=new Vp(T,Fe,rt),rt.programs=W.programs,w.capabilities=me,w.extensions=Fe,w.properties=Be,w.renderLists=K,w.shadowMap=Ee,w.state=ge,w.info=rt}R();let ae=new zl(w,T);this.xr=ae,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let S=Fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(S){S!==void 0&&(U=S,this.setSize(V,j,!1))},this.getSize=function(S){return S.set(V,j)},this.setSize=function(S,P,Y=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,j=P,t.width=Math.floor(S*U),t.height=Math.floor(P*U),Y===!0&&(t.style.width=S+"px",t.style.height=P+"px"),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(V*U,j*U).floor()},this.setDrawingBufferSize=function(S,P,Y){V=S,j=P,U=Y,t.width=Math.floor(S*Y),t.height=Math.floor(P*Y),this.setViewport(0,0,S,P)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(H)},this.setViewport=function(S,P,Y,z){S.isVector4?H.set(S.x,S.y,S.z,S.w):H.set(S,P,Y,z),ge.viewport(b.copy(H).multiplyScalar(U).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,P,Y,z){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,P,Y,z),ge.scissor(F.copy(ce).multiplyScalar(U).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(S){ge.setScissorTest(be=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){te=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,Y=!0){let z=0;if(S){let G=!1;if(y!==null){let oe=y.texture.format;G=oe===Pa||oe===La||oe===Ua}if(G){let oe=y.texture.type,fe=oe===bn||oe===pi||oe===Us||oe===Ps||oe===_a||oe===Fa,ye=we.getClearColor(),Me=we.getClearAlpha(),He=ye.r,Ye=ye.g,Pe=ye.b;fe?(p[0]=He,p[1]=Ye,p[2]=Pe,p[3]=Me,T.clearBufferuiv(T.COLOR,0,p)):(m[0]=He,m[1]=Ye,m[2]=Pe,m[3]=Me,T.clearBufferiv(T.COLOR,0,m))}else z|=T.COLOR_BUFFER_BIT}P&&(z|=T.DEPTH_BUFFER_BIT),Y&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",re,!1),we.dispose(),K.dispose(),Se.dispose(),Be.dispose(),ct.dispose(),mt.dispose(),k.dispose(),he.dispose(),We.dispose(),W.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",un),ae.removeEventListener("sessionend",or),Hn.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=rt.autoReset,P=Ee.enabled,Y=Ee.autoUpdate,z=Ee.needsUpdate,G=Ee.type;R(),rt.autoReset=S,Ee.enabled=P,Ee.autoUpdate=Y,Ee.needsUpdate=z,Ee.type=G}function re(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $(S){let P=S.target;P.removeEventListener("dispose",$),xe(P)}function xe(S){ze(S),Be.remove(S)}function ze(S){let P=Be.get(S).programs;P!==void 0&&(P.forEach(function(Y){W.releaseProgram(Y)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,Y,z,G,oe){P===null&&(P=ve);let fe=G.isMesh&&G.matrixWorld.determinant()<0,ye=_e(S,P,Y,z,G);ge.setMaterial(z,fe);let Me=Y.index,He=1;if(z.wireframe===!0){if(Me=D.getWireframeAttribute(Y),Me===void 0)return;He=2}let Ye=Y.drawRange,Pe=Y.attributes.position,et=Ye.start*He,ht=(Ye.start+Ye.count)*He;oe!==null&&(et=Math.max(et,oe.start*He),ht=Math.min(ht,(oe.start+oe.count)*He)),Me!==null?(et=Math.max(et,0),ht=Math.min(ht,Me.count)):Pe!=null&&(et=Math.max(et,0),ht=Math.min(ht,Pe.count));let Et=ht-et;if(Et<0||Et===1/0)return;he.setup(G,z,ye,Y,Me);let dt,ut=Ae;if(Me!==null&&(dt=I.get(Me),ut=Ne,ut.setIndex(dt)),G.isMesh)z.wireframe===!0?(ge.setLineWidth(z.wireframeLinewidth*Oe()),ut.setMode(T.LINES)):ut.setMode(T.TRIANGLES);else if(G.isLine){let Ge=z.linewidth;Ge===void 0&&(Ge=1),ge.setLineWidth(Ge*Oe()),G.isLineSegments?ut.setMode(T.LINES):G.isLineLoop?ut.setMode(T.LINE_LOOP):ut.setMode(T.LINE_STRIP)}else G.isPoints?ut.setMode(T.POINTS):G.isSprite&&ut.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ge=G._multiDrawStarts,Bt=G._multiDrawCounts,st=G._multiDrawCount,sn=Me?I.get(Me).bytesPerElement:1,ss=Be.get(z).currentProgram.getUniforms();for(let rn=0;rn<st;rn++)ss.setValue(T,"_gl_DrawID",rn),ut.render(Ge[rn]/sn,Bt[rn])}else if(G.isInstancedMesh)ut.renderInstances(et,Et,G.count);else if(Y.isInstancedBufferGeometry){let Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bt=Math.min(Y.instanceCount,Ge);ut.renderInstances(et,Et,Bt)}else ut.render(et,Et)};function at(S,P,Y){S.transparent===!0&&S.side===Ct&&S.forceSinglePass===!1?(S.side=kt,S.needsUpdate=!0,is(S,P,Y),S.side=Kn,S.needsUpdate=!0,is(S,P,Y),S.side=Ct):is(S,P,Y)}this.compile=function(S,P,Y=null){Y===null&&(Y=S),f=Se.get(Y),f.init(P),E.push(f),Y.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),S!==Y&&S.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){let ye=oe[fe];at(ye,Y,G),z.add(ye)}else at(oe,Y,G),z.add(oe)}),f=E.pop(),z},this.compileAsync=function(S,P,Y=null){let z=this.compile(S,P,Y);return new Promise(G=>{function oe(){if(z.forEach(function(fe){Be.get(fe).currentProgram.isReady()&&z.delete(fe)}),z.size===0){G(S);return}setTimeout(oe,10)}Fe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let it=null;function Mn(S){it&&it(S)}function un(){Hn.stop()}function or(){Hn.start()}let Hn=new Kh;Hn.setAnimationLoop(Mn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(S){it=S,ae.setAnimationLoop(S),S===null?Hn.stop():Hn.start()},ae.addEventListener("sessionstart",un),ae.addEventListener("sessionend",or),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(P),P=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,P,y),f=Se.get(S,E.length),f.init(P),E.push(f),q.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ke.setFromProjectionMatrix(q,vn,P.reversedDepth),O=this.localClippingEnabled,Te=ee.init(this.clippingPlanes,O),g=K.get(S,B.length),g.init(),B.push(g),ae.enabled===!0&&ae.isPresenting===!0){let oe=w.xr.getDepthSensingMesh();oe!==null&&ar(oe,P,-1/0,w.sortObjects)}ar(S,P,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(Z,te),Ke=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ke&&we.addToRenderList(g,S),this.info.render.frame++,Te===!0&&ee.beginShadows();let Y=f.state.shadowsArray;Ee.render(Y,S,P),Te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,G=g.transmissive;if(f.setupLights(),P.isArrayCamera){let oe=P.cameras;if(G.length>0)for(let fe=0,ye=oe.length;fe<ye;fe++){let Me=oe[fe];go(z,G,S,Me)}Ke&&we.render(S);for(let fe=0,ye=oe.length;fe<ye;fe++){let Me=oe[fe];fo(g,S,Me,Me.viewport)}}else G.length>0&&go(z,G,S,P),Ke&&we.render(S),fo(g,S,P);y!==null&&v===0&&(Re.updateMultisampleRenderTarget(y),Re.updateRenderTargetMipmap(y)),S.isScene===!0&&S.onAfterRender(w,S,P),he.resetDefaultState(),x=-1,M=null,E.pop(),E.length>0?(f=E[E.length-1],Te===!0&&ee.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,B.pop(),B.length>0?g=B[B.length-1]:g=null};function ar(S,P,Y,z){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ke.intersectsSprite(S)){z&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(q);let fe=k.update(S),ye=S.material;ye.visible&&g.push(S,fe,ye,Y,Le.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ke.intersectsObject(S))){let fe=k.update(S),ye=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Le.copy(fe.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(q)),Array.isArray(ye)){let Me=fe.groups;for(let He=0,Ye=Me.length;He<Ye;He++){let Pe=Me[He],et=ye[Pe.materialIndex];et&&et.visible&&g.push(S,fe,et,Y,Le.z,Pe)}}else ye.visible&&g.push(S,fe,ye,Y,Le.z,null)}}let oe=S.children;for(let fe=0,ye=oe.length;fe<ye;fe++)ar(oe[fe],P,Y,z)}function fo(S,P,Y,z){let G=S.opaque,oe=S.transmissive,fe=S.transparent;f.setupLightsView(Y),Te===!0&&ee.setGlobalState(w.clippingPlanes,Y),z&&ge.viewport(b.copy(z)),G.length>0&&Di(G,P,Y),oe.length>0&&Di(oe,P,Y),fe.length>0&&Di(fe,P,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function go(S,P,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Rn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Ls:bn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let oe=f.state.transmissionRenderTarget[z.id],fe=z.viewport||b;oe.setSize(fe.z*w.transmissionResolutionScale,fe.w*w.transmissionResolutionScale);let ye=w.getRenderTarget(),Me=w.getActiveCubeFace(),He=w.getActiveMipmapLevel();w.setRenderTarget(oe),w.getClearColor(N),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),Ke&&we.render(Y);let Ye=w.toneMapping;w.toneMapping=jn;let Pe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),Te===!0&&ee.setGlobalState(w.clippingPlanes,z),Di(S,Y,z),Re.updateMultisampleRenderTarget(oe),Re.updateRenderTargetMipmap(oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ht=0,Et=P.length;ht<Et;ht++){let dt=P[ht],ut=dt.object,Ge=dt.geometry,Bt=dt.material,st=dt.group;if(Bt.side===Ct&&ut.layers.test(z.layers)){let sn=Bt.side;Bt.side=kt,Bt.needsUpdate=!0,po(ut,Y,z,Ge,Bt,st),Bt.side=sn,Bt.needsUpdate=!0,et=!0}}et===!0&&(Re.updateMultisampleRenderTarget(oe),Re.updateRenderTargetMipmap(oe))}w.setRenderTarget(ye,Me,He),w.setClearColor(N,J),Pe!==void 0&&(z.viewport=Pe),w.toneMapping=Ye}function Di(S,P,Y){let z=P.isScene===!0?P.overrideMaterial:null;for(let G=0,oe=S.length;G<oe;G++){let fe=S[G],ye=fe.object,Me=fe.geometry,He=fe.group,Ye=fe.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),ye.layers.test(Y.layers)&&po(ye,P,Y,Me,Ye,He)}}function po(S,P,Y,z,G,oe){S.onBeforeRender(w,P,Y,z,G,oe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(w,P,Y,z,S,oe),G.transparent===!0&&G.side===Ct&&G.forceSinglePass===!1?(G.side=kt,G.needsUpdate=!0,w.renderBufferDirect(Y,P,z,G,S,oe),G.side=Kn,G.needsUpdate=!0,w.renderBufferDirect(Y,P,z,G,S,oe),G.side=Ct):w.renderBufferDirect(Y,P,z,G,S,oe),S.onAfterRender(w,P,Y,z,G,oe)}function is(S,P,Y){P.isScene!==!0&&(P=ve);let z=Be.get(S),G=f.state.lights,oe=f.state.shadowsArray,fe=G.state.version,ye=W.getParameters(S,G.state,oe,P,Y),Me=W.getProgramCacheKey(ye),He=z.programs;z.environment=S.isMeshStandardMaterial?P.environment:null,z.fog=P.fog,z.envMap=(S.isMeshStandardMaterial?mt:ct).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",$),He=new Map,z.programs=He);let Ye=He.get(Me);if(Ye!==void 0){if(z.currentProgram===Ye&&z.lightsStateVersion===fe)return ie(S,ye),Ye}else ye.uniforms=W.getUniforms(S),S.onBeforeCompile(ye,w),Ye=W.acquireProgram(ye,Me),He.set(Me,Ye),z.uniforms=ye.uniforms;let Pe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),ie(S,ye),z.needsLights=$e(S),z.lightsStateVersion=fe,z.needsLights&&(Pe.ambientLightColor.value=G.state.ambient,Pe.lightProbe.value=G.state.probe,Pe.directionalLights.value=G.state.directional,Pe.directionalLightShadows.value=G.state.directionalShadow,Pe.spotLights.value=G.state.spot,Pe.spotLightShadows.value=G.state.spotShadow,Pe.rectAreaLights.value=G.state.rectArea,Pe.ltc_1.value=G.state.rectAreaLTC1,Pe.ltc_2.value=G.state.rectAreaLTC2,Pe.pointLights.value=G.state.point,Pe.pointLightShadows.value=G.state.pointShadow,Pe.hemisphereLights.value=G.state.hemi,Pe.directionalShadowMap.value=G.state.directionalShadowMap,Pe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pe.spotShadowMap.value=G.state.spotShadowMap,Pe.spotLightMatrix.value=G.state.spotLightMatrix,Pe.spotLightMap.value=G.state.spotLightMap,Pe.pointShadowMap.value=G.state.pointShadowMap,Pe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.currentProgram=Ye,z.uniformsList=null,Ye}function X(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=Os.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function ie(S,P){let Y=Be.get(S);Y.outputColorSpace=P.outputColorSpace,Y.batching=P.batching,Y.batchingColor=P.batchingColor,Y.instancing=P.instancing,Y.instancingColor=P.instancingColor,Y.instancingMorph=P.instancingMorph,Y.skinning=P.skinning,Y.morphTargets=P.morphTargets,Y.morphNormals=P.morphNormals,Y.morphColors=P.morphColors,Y.morphTargetsCount=P.morphTargetsCount,Y.numClippingPlanes=P.numClippingPlanes,Y.numIntersection=P.numClipIntersection,Y.vertexAlphas=P.vertexAlphas,Y.vertexTangents=P.vertexTangents,Y.toneMapping=P.toneMapping}function _e(S,P,Y,z,G){P.isScene!==!0&&(P=ve),Re.resetTextureUnits();let oe=P.fog,fe=z.isMeshStandardMaterial?P.environment:null,ye=y===null?w.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Ri,Me=(z.isMeshStandardMaterial?mt:ct).get(z.envMap||fe),He=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,ht=!!Y.morphAttributes.color,Et=jn;z.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Et=w.toneMapping);let dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=dt!==void 0?dt.length:0,Ge=Be.get(z),Bt=f.state.lights;if(Te===!0&&(O===!0||S!==M)){let Kt=S===M&&z.id===x;ee.setState(z,S,Kt)}let st=!1;z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Bt.state.version||Ge.outputColorSpace!==ye||G.isBatchedMesh&&Ge.batching===!1||!G.isBatchedMesh&&Ge.batching===!0||G.isBatchedMesh&&Ge.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ge.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ge.instancing===!1||!G.isInstancedMesh&&Ge.instancing===!0||G.isSkinnedMesh&&Ge.skinning===!1||!G.isSkinnedMesh&&Ge.skinning===!0||G.isInstancedMesh&&Ge.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ge.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ge.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ge.instancingMorph===!1&&G.morphTexture!==null||Ge.envMap!==Me||z.fog===!0&&Ge.fog!==oe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ee.numPlanes||Ge.numIntersection!==ee.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==Ye||Ge.morphTargets!==Pe||Ge.morphNormals!==et||Ge.morphColors!==ht||Ge.toneMapping!==Et||Ge.morphTargetsCount!==ut)&&(st=!0):(st=!0,Ge.__version=z.version);let sn=Ge.currentProgram;st===!0&&(sn=is(z,P,G));let ss=!1,rn=!1,cr=!1,wt=sn.getUniforms(),fn=Ge.uniforms;if(ge.useProgram(sn.program)&&(ss=!0,rn=!0,cr=!0),z.id!==x&&(x=z.id,rn=!0),ss||M!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),wt.setValue(T,"projectionMatrix",S.projectionMatrix),wt.setValue(T,"viewMatrix",S.matrixWorldInverse);let Zt=wt.map.cameraPosition;Zt!==void 0&&Zt.setValue(T,pe.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&wt.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&wt.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,rn=!0,cr=!0)}if(G.isSkinnedMesh){wt.setOptional(T,G,"bindMatrix"),wt.setOptional(T,G,"bindMatrixInverse");let Kt=G.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),wt.setValue(T,"boneTexture",Kt.boneTexture,Re))}G.isBatchedMesh&&(wt.setOptional(T,G,"batchingTexture"),wt.setValue(T,"batchingTexture",G._matricesTexture,Re),wt.setOptional(T,G,"batchingIdTexture"),wt.setValue(T,"batchingIdTexture",G._indirectTexture,Re),wt.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(T,"batchingColorTexture",G._colorsTexture,Re));let dn=Y.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&se.update(G,Y,sn),(rn||Ge.receiveShadow!==G.receiveShadow)&&(Ge.receiveShadow=G.receiveShadow,wt.setValue(T,"receiveShadow",G.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(fn.envMap.value=Me,fn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&P.environment!==null&&(fn.envMapIntensity.value=P.environmentIntensity),rn&&(wt.setValue(T,"toneMappingExposure",w.toneMappingExposure),Ge.needsLights&&De(fn,cr),oe&&z.fog===!0&&ne.refreshFogUniforms(fn,oe),ne.refreshMaterialUniforms(fn,z,U,j,f.state.transmissionRenderTarget[S.id]),Os.upload(T,X(Ge),fn,Re)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Os.upload(T,X(Ge),fn,Re),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&wt.setValue(T,"center",G.center),wt.setValue(T,"modelViewMatrix",G.modelViewMatrix),wt.setValue(T,"normalMatrix",G.normalMatrix),wt.setValue(T,"modelMatrix",G.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Kt=z.uniformsGroups;for(let Zt=0,bc=Kt.length;Zt<bc;Zt++){let vi=Kt[Zt];We.update(vi,sn),We.bind(vi,sn)}}return sn}function De(S,P){S.ambientLightColor.needsUpdate=P,S.lightProbe.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function $e(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(S,P,Y){let z=Be.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Be.get(S.texture).__webglTexture=P,Be.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let Y=Be.get(S);Y.__webglFramebuffer=P,Y.__useDefaultFramebuffer=P===void 0};let Ut=T.createFramebuffer();this.setRenderTarget=function(S,P=0,Y=0){y=S,Q=P,v=Y;let z=!0,G=null,oe=!1,fe=!1;if(S){let Me=Be.get(S);if(Me.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(Me.__webglFramebuffer===void 0)Re.setupRenderTarget(S);else if(Me.__hasExternalTextures)Re.rebindTextures(S,Be.get(S.texture).__webglTexture,Be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pe=S.depthTexture;if(Me.__boundDepthTexture!==Pe){if(Pe!==null&&Be.has(Pe)&&(S.width!==Pe.image.width||S.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(fe=!0);let Ye=Be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[P])?G=Ye[P][Y]:G=Ye[P],oe=!0):S.samples>0&&Re.useMultisampledRTT(S)===!1?G=Be.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[Y]:G=Ye,b.copy(S.viewport),F.copy(S.scissor),L=S.scissorTest}else b.copy(H).multiplyScalar(U).floor(),F.copy(ce).multiplyScalar(U).floor(),L=be;if(Y!==0&&(G=Ut),ge.bindFramebuffer(T.FRAMEBUFFER,G)&&z&&ge.drawBuffers(S,G),ge.viewport(b),ge.scissor(F),ge.setScissorTest(L),oe){let Me=Be.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+P,Me.__webglTexture,Y)}else if(fe){let Me=P;for(let He=0;He<S.textures.length;He++){let Ye=Be.get(S.textures[He]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+He,Ye.__webglTexture,Y,Me)}}else if(S!==null&&Y!==0){let Me=Be.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,Y)}x=-1},this.readRenderTargetPixels=function(S,P,Y,z,G,oe,fe,ye=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){ge.bindFramebuffer(T.FRAMEBUFFER,Me);try{let He=S.textures[ye],Ye=He.format,Pe=He.type;if(!me.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-z&&Y>=0&&Y<=S.height-G&&(S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ye),T.readPixels(P,Y,z,G,Ie.convert(Ye),Ie.convert(Pe),oe))}finally{let He=y!==null?Be.get(y).__webglFramebuffer:null;ge.bindFramebuffer(T.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,P,Y,z,G,oe,fe,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me)if(P>=0&&P<=S.width-z&&Y>=0&&Y<=S.height-G){ge.bindFramebuffer(T.FRAMEBUFFER,Me);let He=S.textures[ye],Ye=He.format,Pe=He.type;if(!me.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.bufferData(T.PIXEL_PACK_BUFFER,oe.byteLength,T.STREAM_READ),S.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ye),T.readPixels(P,Y,z,G,Ie.convert(Ye),Ie.convert(Pe),0);let ht=y!==null?Be.get(y).__webglFramebuffer:null;ge.bindFramebuffer(T.FRAMEBUFFER,ht);let Et=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Mh(T,Et,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,oe),T.deleteBuffer(et),T.deleteSync(Et),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,Y=0){let z=Math.pow(2,-Y),G=Math.floor(S.image.width*z),oe=Math.floor(S.image.height*z),fe=P!==null?P.x:0,ye=P!==null?P.y:0;Re.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,Y,0,0,fe,ye,G,oe),ge.unbindTexture()};let It=T.createFramebuffer(),_n=T.createFramebuffer();this.copyTextureToTexture=function(S,P,Y=null,z=null,G=0,oe=null){oe===null&&(G!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=G,G=0):oe=0);let fe,ye,Me,He,Ye,Pe,et,ht,Et,dt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(Y!==null)fe=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,Ye=Y.min.y,Pe=Y.isBox3?Y.min.z:0;else{let dn=Math.pow(2,-G);fe=Math.floor(dt.width*dn),ye=Math.floor(dt.height*dn),S.isDataArrayTexture?Me=dt.depth:S.isData3DTexture?Me=Math.floor(dt.depth*dn):Me=1,He=0,Ye=0,Pe=0}z!==null?(et=z.x,ht=z.y,Et=z.z):(et=0,ht=0,Et=0);let ut=Ie.convert(P.format),Ge=Ie.convert(P.type),Bt;P.isData3DTexture?(Re.setTexture3D(P,0),Bt=T.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Re.setTexture2DArray(P,0),Bt=T.TEXTURE_2D_ARRAY):(Re.setTexture2D(P,0),Bt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,P.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,P.unpackAlignment);let st=T.getParameter(T.UNPACK_ROW_LENGTH),sn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ss=T.getParameter(T.UNPACK_SKIP_PIXELS),rn=T.getParameter(T.UNPACK_SKIP_ROWS),cr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,dt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,dt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,He),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ye),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Pe);let wt=S.isDataArrayTexture||S.isData3DTexture,fn=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let dn=Be.get(S),Kt=Be.get(P),Zt=Be.get(dn.__renderTarget),bc=Be.get(Kt.__renderTarget);ge.bindFramebuffer(T.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,bc.__webglFramebuffer);for(let vi=0;vi<Me;vi++)wt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Be.get(S).__webglTexture,G,Pe+vi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Be.get(P).__webglTexture,oe,Et+vi)),T.blitFramebuffer(He,Ye,fe,ye,et,ht,fe,ye,T.DEPTH_BUFFER_BIT,T.NEAREST);ge.bindFramebuffer(T.READ_FRAMEBUFFER,null),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Be.has(S)){let dn=Be.get(S),Kt=Be.get(P);ge.bindFramebuffer(T.READ_FRAMEBUFFER,It),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,_n);for(let Zt=0;Zt<Me;Zt++)wt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,dn.__webglTexture,G,Pe+Zt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,dn.__webglTexture,G),fn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Kt.__webglTexture,oe,Et+Zt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Kt.__webglTexture,oe),G!==0?T.blitFramebuffer(He,Ye,fe,ye,et,ht,fe,ye,T.COLOR_BUFFER_BIT,T.NEAREST):fn?T.copyTexSubImage3D(Bt,oe,et,ht,Et+Zt,He,Ye,fe,ye):T.copyTexSubImage2D(Bt,oe,et,ht,He,Ye,fe,ye);ge.bindFramebuffer(T.READ_FRAMEBUFFER,null),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(Bt,oe,et,ht,Et,fe,ye,Me,ut,Ge,dt.data):P.isCompressedArrayTexture?T.compressedTexSubImage3D(Bt,oe,et,ht,Et,fe,ye,Me,ut,dt.data):T.texSubImage3D(Bt,oe,et,ht,Et,fe,ye,Me,ut,Ge,dt):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,oe,et,ht,fe,ye,ut,Ge,dt.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,oe,et,ht,dt.width,dt.height,ut,dt.data):T.texSubImage2D(T.TEXTURE_2D,oe,et,ht,fe,ye,ut,Ge,dt);T.pixelStorei(T.UNPACK_ROW_LENGTH,st),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ss),T.pixelStorei(T.UNPACK_SKIP_ROWS,rn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,cr),oe===0&&P.generateMipmaps&&T.generateMipmap(Bt),ge.unbindTexture()},this.initRenderTarget=function(S){Be.get(S).__webglFramebuffer===void 0&&Re.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Re.setTextureCube(S,0):S.isData3DTexture?Re.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Re.setTexture2DArray(S,0):Re.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){Q=0,v=0,y=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function Bi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new je,c=0;for(let h=0;h<i.length;++h){let l=i[h],d=0;if(t!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in l.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(l.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in l.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(l.morphAttributes[u])}if(e){let u;if(t)u=l.index.count;else if(l.attributes.position!==void 0)u=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;A.addGroup(c,u,h),c+=u}}if(t){let h=0,l=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)l.push(u.getX(p)+h);h+=i[d].attributes.position.count}A.setIndex(l)}for(let h in r){let l=$h(r[h]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;A.setAttribute(h,l)}for(let h in o){let l=o[h][0].length;if(l===0)break;A.morphAttributes=A.morphAttributes||{},A.morphAttributes[h]=[];for(let d=0;d<l;++d){let u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][d]);let p=$h(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;A.morphAttributes[h].push(p)}}return A}function $h(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,n),A=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let l=A/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let m=h.getComponent(d,p);a.setComponent(d+l,p,m)}}else o.set(h.array,A);A+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function eu(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new _,new _,new _],r=new _,o=new _,a=new _,A=new _;function c(m){let g=~~(m.x*n),f=~~(m.y*n),B=~~(m.z*n);return`${g},${f},${B}`}let h=i.index?i.toNonIndexed():i,l=h.attributes.position,d={};for(let m=0,g=l.count/3;m<g;m++){let f=3*m,B=s[0].fromBufferAttribute(l,f+0),E=s[1].fromBufferAttribute(l,f+1),w=s[2].fromBufferAttribute(l,f+2);r.subVectors(w,E),o.subVectors(B,E);let C=new _().crossVectors(r,o).normalize();for(let Q=0;Q<3;Q++){let v=s[Q],y=c(v);y in d||(d[y]=[]),d[y].push(C)}}let u=new Float32Array(l.count*3),p=new Mt(u,3,!1);for(let m=0,g=l.count/3;m<g;m++){let f=3*m,B=s[0].fromBufferAttribute(l,f+0),E=s[1].fromBufferAttribute(l,f+1),w=s[2].fromBufferAttribute(l,f+2);r.subVectors(w,E),o.subVectors(B,E),a.crossVectors(r,o).normalize();for(let C=0;C<3;C++){let Q=s[C],v=c(Q),y=d[v];A.set(0,0,0);for(let x=0,M=y.length;x<M;x++){let b=y[x];a.dot(b)>t&&A.add(b)}A.normalize(),p.setXYZ(f+C,A.x,A.y,A.z)}}return h.setAttribute("normal",p),h}var zs={id:62,name:"Turna Kona\u011F\u0131",x:0,z:50,y:3.06770542887984,width:9,depth:10},tu=[[23.716,-66.124,.912],[-91.032,-111.802,1.461],[54.42,-115.903,.56],[71.43,-87.261,.785],[-97.581,-125.181,.659],[-99.393,-102.596,.556],[-118.755,-99.535,.639],[-40.559,-74.71,1.049],[-45.1,-85.502,1.521],[-64.464,-71.575,.551],[-104.989,-70.841,.772],[-30.497,-106.418,1.052],[-61.233,-108.828,.901],[-22.083,-116.075,1.105],[-45.745,-127.286,.578],[-67.696,-118.934,.701],[-24.461,-98.083,1.431],[-4.539,-64.18,1.343],[-125.388,-83.861,1.043],[-122.164,-119.96,1.493],[-5.531,-126.33,.943],[-81.164,-85.092,.956],[51.562,-74.805,1.035],[-77.605,-125.708,.925],[-59.223,-79.012,.5],[-40.776,-70.044,1.217],[-116.021,-95.936,.611],[-42.08,-65.103,1.005],[-45.066,-105.813,1.396],[47.872,-114.954,1],[-15.656,-75.395,1.16],[-94.581,-92.868,1.479],[-51.376,-73.187,.546],[-72.868,-101.33,1.27],[-47.106,-76.752,1.344],[3.826,-121.129,1.456],[-56.017,-107.857,1.411],[-97.965,-85.977,1.102],[-50.601,-93.153,.714],[68.688,-63.39,.485],[-38.076,-65.072,1.119],[-93.069,-97.428,.67],[-6.271,-77.664,1.498],[18.685,-93.513,1.378],[-72.104,-120.857,.876],[13.92,-90.916,.942],[-31.097,-66.274,.724],[25.088,-61.375,1.005],[-125.129,-115.396,.933],[25.707,-111.185,.703],[-109.353,-103.418,1.149],[-88.052,-67.455,.852],[-109.637,-113.802,1.251],[-58.713,-127.541,1.238],[-111.339,-126.792,1.19],[40.112,-67.51,.513],[-53.808,-69.103,1.097],[21.787,-103.464,.666],[-24.23,-104.926,1.14],[-93.445,-90.743,.929],[71.836,-84.145,1.024],[-29.776,-85.278,.931],[54.31,-116.996,1.108],[-46.012,-78.745,1.036],[16.339,-62.084,.798],[-111.409,-80.228,.761],[-107.099,-72.155,.879],[-108.42,-67.548,1.233],[-114.387,-62.799,1.068],[16.97,-100.149,1.265],[18.083,-92.792,1.182],[17.483,-80.687,1.12],[49.01,-100.251,1.198],[48.643,-93.824,1.26],[46.521,-81.382,1.302],[-110.089,32.41,.704],[-21.748,-55.875,.752],[-80.495,-37.543,.713],[-46.469,68.289,1.077],[11.637,78.341,.754],[-66.901,-25.805,.884],[17.684,-52.901,1.392],[-55.062,1.752,.896],[-31.519,-10.717,.62],[-89.507,-14.077,.921],[-41.893,47.136,1.354],[-93.451,85.434,1.176],[-115.045,-47.55,.776],[-22.772,17.47,.507],[30.017,-58.009,1.307],[57.302,-56.13,.853],[-6.312,22.874,.979],[-14.145,64.023,.832],[-95.119,79.566,1.298],[-93.594,61.685,.816],[-43.096,6.751,1.295],[-3.546,24.511,1.195],[-47.407,-1.264,.814],[-18.707,-27.863,1.023],[-15.193,86.596,1.263],[-32.11,77.389,.535],[-13.767,99.291,.521],[-10.311,27.896,.936],[-62.167,-7.119,1.216],[-71.123,-39.061,1.212],[15.364,-26.448,1.355],[-64.34,102.879,1.392],[-88.247,41.569,1.36],[-7.956,-22.003,1.078],[24.105,-1.381,.704],[-104.997,79.687,1.374],[-116.204,-22.737,.665],[-116.863,15.869,.776],[11.739,125.409,1.065],[-98.962,54.771,.752],[-53.432,-34.582,.897],[42.956,110.776,.722],[8.44,-29.162,.566],[-35.192,61.089,.623],[-96.571,98.613,.672],[-125.674,99.791,.842],[-9.636,64.852,1.449],[38.155,-31.929,1.367],[35.051,60.939,1.158],[-38.049,55.502,.919],[-33.185,-46.841,.495],[3.663,105.795,.851],[14.642,36.177,.992],[-38.368,-60.208,.889],[-38.012,-12.167,1.288],[4.342,72.935,.606],[-121.99,11.462,.528],[-34.858,-33.564,.541],[-15.797,56.181,1.474],[-47.434,23.946,1.399],[-34.319,18.326,1.257],[-48.903,-19.713,.852],[26.78,-37.587,1.087],[41.322,-25.908,.512],[23.567,125.206,1.528],[1.206,111.164,.646],[31.651,71.859,1.229],[-126.708,83.706,.736],[-.209,100.493,1.342],[13.818,68.31,1.216],[-63.848,-48.301,1.306],[-2.626,-59.355,1.204],[1.147,113.456,1.521],[-61.599,-41.441,1.122],[-2.402,30.118,.837],[-37.314,-52.994,1.127],[68.608,117.967,1.185],[-118.303,42.487,.493],[3.734,-9.113,1.407],[16.117,85.415,1.019],[-13.65,-1.312,.917],[16.637,28.738,1.174],[-98.797,-13.94,.736],[-89.327,105.951,1.307],[-121.389,49.333,.548],[22.587,124.122,1.195],[.894,74.665,1.009],[-70.054,-22.879,.878],[-18.609,-50.105,.883],[-13.966,22.013,.803],[-3.105,4.45,.791],[8.254,100.989,.981],[-104.578,31.908,1.528],[2.409,-57.049,.789],[-63.002,-34.917,.9],[-114.747,112.604,.686],[-20.702,-25.336,1.151],[-6.731,30.033,.595],[-22.319,-29.219,1.173],[15.871,42.128,1.352],[48.324,-.176,1.043],[-51.647,-48.061,1.471],[10.462,-1.071,.99],[2.953,16.791,.95],[-34.941,29.097,.9],[43.99,-12.516,1.256],[15.201,124.846,.644],[-55.971,-60.723,1.131],[-30.576,-43.698,.486],[-125.69,55.124,.566],[-2.195,5.505,.71],[-119.405,17.412,.575],[-15.136,-10.121,.603],[-4.332,-9.096,1.026],[-107.466,23.325,1.469],[-101.03,48.471,.666],[-48.824,-59.287,.492],[37.855,119.799,1.06],[-86.771,36.027,.878],[-32.954,-34.635,.64],[-3.595,93.538,.653],[-109.144,-26.958,.887],[17.04,.991,1.342],[-59.201,21.476,1.325],[23.331,34.61,1.442],[-70.372,102.084,1.059],[-5.039,-11.42,1.138],[-85.735,104.599,1.416],[-44.691,64.803,.923],[-117.005,11.956,.87],[-3.182,-38.723,1.228],[-10.266,22.354,1.228],[-30.665,65.934,1.007],[-63.371,-29.745,1.405],[-6.259,75.781,1.127],[35.685,-1.549,.684],[-105.665,40.406,.507],[-76.944,88.291,.594],[-27.808,56.551,1.175],[-10.824,-17.31,.629],[-16.644,-16.783,1.162],[-73.985,-59.593,1.347],[-14.48,90.91,.515],[-105.197,-33.44,1.49],[-13.959,92.702,.5],[7.611,65.75,.78],[47.51,-7.672,.96],[-126.259,89.592,.578],[-15.124,39.666,1.073],[-16.402,44.958,1.08],[-16.094,51.407,1.37],[-14.741,55.196,1.358],[9.478,37.542,1.315],[10.861,45.266,.825],[10.993,50.627,1.227],[14.357,55.953,1.306],[79.547,-65.421,1.197],[79.54,-67.613,1.193],[97.393,38.3,1.261],[91.021,43.839,.976],[92.98,50.879,1.034],[98.392,57.994,.954],[124.715,37.239,.756],[124.152,44.812,1.007],[124.239,50.304,1.349],[120.528,55.372,1.264]],Vs=new Int16Array(66049);{let i=atob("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XRJkEmsSchJ6EkkSqRG0EIIPKg7EDGQLHgoFCSoInQdrB5oH3QchCGYIqwjyCDkJggnLCRUKYAqsCvkKRwuVC+ULNAyEDNUMJQ12DcYNFw5nDrYOBg9WD6YP9g9HEJcQuwboBhgHSAd7B60H3gcJCDUIWwh1CIQIhQh1CFcIKwjzB7QHbgcoB+UGoAZgBigG+AXPBa8FlwWBBWsFVAU8BSUFDQX2BOAEywS3BKUElASGBHoEcARoBGEEXARYBFQEUgRQBE4ETARJBEcEQwQ/BDkEMgQqBCAEFgQMBAEE9gPrA+AD1QPLA8IDuQOyA6wDqAOkA6EDnwOcA5kDlgOSA4wDhQN8A3EDZANVA0YDNgMnAxgDCgP7Au0C3wLSAsMCtQKnApgCiAJ4AmgCWAJJAjkCKgIbAg0C/gHwAeEB0wHGAbgBqgGcAY4BfgFtAVsBSQE2ASMBEAH+AO0A3QDPAMIAtwCvAKoAqQCrALEAuQDCAM0A2ADjAO0A9gD9AAIBBAEBAf0A+QD0APAA6wDmAOAA2gDUAM4AxwDCAL0AugC3ALYAtACzALMAswCzALQAtQC3ALoAvQDCAMgAzwD/AMAB/QKZBHUGdAh/CnoMSA7PD/MQmBG2Eb0RwxHIEc8R1hHdEeQR6xHyEfkRABIHEg4SFRIdEiQSKxIyEjkSQBJIEk8SVxJeEmUSXRLsERgR/A+vDkkN4AuIClQJVwihB0IHRweIB8sHDghSCJgI3ggkCWwJtQn+CUgKlArhCi4LfAvLCxoMagy6DAoNWg2qDfoNSQ6YDucONw+GD9YPJhB2EMcG9QYlB1YHiQe7B+kHFwhBCGYIhAidCK8ItAioCIkIXggkCOIHmgdTBwUHugZ3BjMG9wXDBZgFcwVYBUEFKgUTBfwE5gTQBLsEqASWBIYEeARsBGIEWgRUBE8ESwRIBEUEQwRCBEAEPgQ7BDgENAQvBCgEIAQXBA4EBAT5A+8D5APZA88DxQO8A7QDrQOnA6MDnwOdA5oDmAOVA5EDjQOHA4ADdwNsA18DUANAAzEDIQMTAwQD9gLoAtoCzAK+Aq8CoQKSAoICcgJiAlICQgIzAiQCFQIGAvgB6gHcAc4BwAGyAaQBlwGIAXkBaAFWAUQBMQEeAQwB+gDpANkAywC/ALUArACoAKcAqgCvALcAwQDLANYA4gDsAPUA/AABAQMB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4hFXEWkQNA/QDVYM3Ap3CTsIPAeNBjsGUgaNBskGBQdDB4EHvwf/B0AIgQjECAgJTQmTCdoJIwptCrgKBAtQC54L7As6DIgM1gwkDXENvg0KDlYOog7uDjoPhw/TDxAHRQd3B6oH2wcMCDcIXgiACJsIrgi4CLkIrwibCIEIYgg+CBcI7Ae9B5AHXgcqB/4GywaYBnIGQgYLBtUFowVqBTUFDwXlBMEEpQSPBH8EcwRoBF8EVwRQBEsERgRCBD8EPAQ5BDYENAQxBC4EKwQnBCIEHAQWBA8ECAQABPkD8QPpA+ED2gPTA8wDxgPAA7kDsQOpA6EDlwONA4IDdgNqA1wDTgM/Ay8DIAMQAwAD8QLjAtQCxgK4AqoCnQKPAoECcwJkAlUCRgI2AigCGgINAgEC9QHpAd4B0gHHAbwBsAGlAZkBjQGAAXIBYwFUAUQBNAElARYBBwH5AOwA4ADWAM0AxgDBAL0AuwC5ALgAuAC5ALkAugC7ALsAuwC7ALkAtwC0ALIAsQCwAK8ArwCuAK0ArACqAKcApAChAJ8AngCdAJ4AoACjAKgArQCzALoAwQDJANEADgHdASUDyASqBqwItAqlDGIOzg/MED0RRBFLEVIRWBFfEWURbBFzEXkRgBGGEYwRkxGaEaERqBGvEbURvBHFEcwR0xHaEeER6BHsEZURzxC4D2YO8gxzC/8JqwiLB7EGLwYVBksGhQbABvwGOAd1B7MH8gcyCHIItAj3CDsJgQnHCRAKWQqkCvAKPAuJC9cLJQxzDMEMDg1bDagN8w0+DooO1g4iD20PuQ8dB1IHhQe3B+sHGQhDCGgIiQihCLIIuQi3CKkIkgh2CFUIMAgGCNkHrAd7B0gHFgfmBrMGfwZYBikG+wXcBawFegVSBScF/gTaBL8EpASNBHsEcARmBF4EVwRSBE0ESAREBEEEPgQ7BDgENQQyBC8EKwQmBCEEGwQUBA4EBwT/A/gD8QPqA+ID3APVA88DyAPBA7gDrwOlA5oDjgOBA3QDZQNWA0YDNgMmAxcDBwP4AukC2gLLAr0CsAKiApQChgJ5AmsCXAJNAj4CLwIhAhQCCAL8AfAB5QHbAdABxQG7AbABpQGZAY0BgQFzAWUBVgFHATgBKQEbAQwB/wDyAOcA3QDVAM4AyQDEAMAAvQC6ALcAtQCzALEArwCtAKsAqQCnAKQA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Twy/CjoJ2AevBtEFUAU+BXEFpgXbBREGRgZ8BrMG6gYhB1oHkwfNBwkIRQiDCMMIBAlICY0J1AkcCmYKsQr8CkgLlAvhCy0MeAzDDA0NVg2eDecNMA55DsMODA80BjkGRQZaBnUGmQbGBvcGLAdjB5YHwQfhB/oHBQj9B+sHxweNB1sHJwfrBrgGhQZNBh4G8QXEBZ0FeQVaBT8FJwUXBQgF/gT5BPME7ATlBNoEzgS8BKcEkwSABHAEZwRhBFwEVwRSBE4ESQRFBEAEPAQ3BDMELgQoBCMEHgQYBBIEDAQGBP8D+QPyA+sD4wPYA8sDuwOqA5cDgwNuA1gDQwMtAxgDBAPxAuEC0gLDArQCpgKZAosCfgJxAmUCWAJLAj4CMQIkAhYCCQL+AfMB6gHiAdoB0wHMAcUBvgG3AbABpwGeAZQBiQF+AXMBZwFbAU8BQwE4ASwBIgEYAQ4BBgH+APgA8QDnANwA0ADDALUApgCYAIkAfABvAGMAWQBRAEsASABGAEUARgBHAEkASwBNAE8ATwBPAE4ATQBLAEkASABKAE8AVwBhAG0AegCIAKUASwF5Ag8E7gX2BwgKAAzCDTkPRRDJENUQ2xDhEOcQ7RDzEPkQ/hADEQkRDxEWERwRIhEoES8RNRE7EUQRSxFSEVgRXxFlEWwRTxG4EL4PeA4BDXIL4wlqCB4HFAZfBRIFMQVkBZgFzQUCBjcGbAaiBtgGDwdGB38HuAfzBy8IbAirCOwILwlzCboJAgpLCpUK4AosC3cLwwsPDFoMpAzuDDYNfg3GDQ8OWA6hDusOIgYgBh4GHQYkBjIGSgZpBo8GvAbpBhQHPAdfB3UHiAePB38HagdEBwUH0gafBmMGNAYGBtQFrAWHBWQFRwUuBRsFCwUABfoE8wTtBOcE4ATdBNMExQSzBJ8EiwR3BGgEYARbBFYEUQRMBEcEQwQ+BDoENQQwBCsEJQQgBBoEFAQOBAgEAgT7A/QD7QPmA94D0wPFA7UDowOQA3wDZgNRAzsDJQMQA/sC6QLZAsoCuwKsAp4CkQKEAncCagJeAlECRQI4AisCHgIRAgQC+QHvAeYB3gHXAdABygHDAb0BtgGvAacBngGVAYoBfwF0AWgBXQFRAUUBOgEvASUBGwESAQkBAgH7APQA6gDfANIAxAC1AKYAlwCIAHoAbABgAFYATQBHAEMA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YgWVBDMERgR1BKUE1gQGBTgFaAWZBcgF+AUnBlcGhwa3BukGHAdQB4YHvgf4BzQIcwizCPUIOQl+CcMJCgpRCpgK4AooC28Ltgv8C0EMhgzMDBMNWw2jDe0N2wXaBdkF2AXXBdUF0gXNBcgFwAW2BaoFnQWOBX0FbAVaBUcFNQUqBScFLAUyBTIFNQUqBScFHwUNBQMF9wTxBOoE5ATdBNkE1ATQBMsEyATGBMMEwAS9BLwEuwS0BKMEiwRuBE4EMQQdBBQEDgQIBAIE/AP2A/AD6gPkA90D1gPQA8kDwQO6A7IDqgOhA5cDigN7A2oDWANEAy8DGQMDA+wC1wLCAq4CnAKMAn4CcgJmAlwCUwJLAkMCPAI1Ai4CJgIeAhYCDAIBAvYB6wHgAdYBzAHCAbkBsAGmAZ4BlQGMAYQBewFzAWsBYwFdAVYBUQFLAUYBQQE9ATgBMwEtASgBIQEbARIBCAH8AO4A3wDPAL4ArgCdAI0AfQBvAGIAVwBOAEcAQQA9ADsAOAA3ADYANAAzADEALgAqACYAIwAfABwAGwAcACAAJQAsAE4ABgFIAvED4QX2BxAKDgzPDTQPGxBnEGwQcRB2EHoQehB/EIQQihCPEJQQmhCfEKUQqhCvELUQuhDEEMoQzxDVENsQ4RDnEMAQExD6Dp0NCAxdCrcILgfbBdYEMwQIBDUEZQSVBMYE9wQoBVgFhwW1BeMFEQY/Bm4GnQbNBv4GMQdmB5wH1QcRCE8IjgjQCBIJVgmbCeAJJwptCrQK+wpBC4cLzQsRDFYMnAziDCoNcg28DdIF0gXRBdAFzwXOBcsFxwXBBboFsAWlBZgFigV7BWwFWwVKBToFKQUYBRAFDQUOBQkFCgUIBf4E/AT1BPEE6wTlBN0E2ATUBM8EywTIBMUEwgS/BL0EvAS7BLkEuASuBJoEfQRbBDkEGwQJBAIE/AP1A+8D6QPjA90D1gPQA8kDwgO7A7QDrAOkA5wDkwOJA3wDbANbA0gDNAMfAwkD8wLdAscCsgKeAo0CfQJvAmMCWAJPAkcCQAI6AjQCLgIoAiICHAIUAgsCAQL2AeoB3wHUAcoBvwG1AaoBoAGWAY0BgwF7AXIBagFiAVwBVgFRAU0BSQFGAUIBPwE8ATgBNAEvASkBIgEaAQ8BAwH1AOUA1QDFALQAowCSAIMAdABnAFsAUQBKAEQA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awOfA9MDBwQ6BGwEnQTLBPcEIAVIBW4FkwW4Bd0FAgYpBlEGewaoBtcGCgdBB3oHtQfyBy8IbgitCO0ILglwCbIJ8wk2CncKuQr7Cj0LgAvGCwwMVAydDKMFpAWlBaUFpgWmBaUFowWfBZoFkgWKBYIFegVyBWsFYwVcBVQFTQVFBT4FNgUuBSYFHQUTBQgF+wTqBNoEywTCBL4EvQS8BLsEuQS4BLcEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BKkEiQRaBCQE7wPGA7QDrQOmA58DmAORA4kDggN6A3IDaQNgA1YDTANAAzEDIAMOA/oC5QLPArgCogKLAnYCYQJOAjwCLQIhAhgCEQINAgoCCgIKAgwCDQIOAg8CDgILAgYC/wH1AekB3QHPAcABsQGiAZMBhAF2AWgBXAFRAUgBQQE8AToBOgE8AT8BRAFJAU4BUwFXAVoBWwFaAVYBTwFFATkBLAEcAQwB+wDoANYAwwCxAJ8AjgB+AG8AYwBXAE4ARQA+ADcAMQAsACYAIQAbABQADQAHAAEA+//1//D/6//o/+X/QAA/Ab8CnASyBtwI9graDGcOeQ/wD/cP+g/+DwIQBhAKEA4QEhAWEBkQHRAhECUQKRAtEDEQOhA/EEMQSBBNEFIQVhBYEPAP/w6nDQYMRwp9CMoGSQUXBEwDAAMpA1wDkAPFA/kDLAReBI4EvATnBBAFNgVbBYAFowXHBesFEQY4BmEGjAa6BuwGIgdbB5YH0QcOCEwIiwjKCAoJSwmMCc0JDwpQCpEK0goUC1cLnAviCyoMcwybBZwFnQWeBZ4FnwWeBZwFmQWUBYwFhAV9BXUFbgVoBWEFWgVUBU0FRwVABTkFMQUqBSIFGAUNBQAF8QTfBM4EwQS6BLcEuAS5BLgEtgS2BLYEtgS2BLUEtQS2BLYEtgS2BLYEtgS0BJ4EdQRABAcE1QO0A6kDogOaA5MDjAOFA30DdQNsA2QDWgNQA0UDOQMqAxkDBgPyAt0CxwKwApkCgwJtAlkCRQI0AiUCGQIQAgkCBQIEAgQCBQIHAgkCCwIMAgwCCQIFAv4B9AHpAdwBzgHAAbABoQGSAYMBdAFnAVsBUAFHAUABOwE6AToBPQFBAUYBTAFSAVgBXAFfAWEBYAFcAVUBSwE/ATEBIQERAf8A7ADZAMYAtAChAJAAfwBwAGMAVwBNAEQAPAA1AC4AKAAiABwAFQAPAAcAAQD6//T/7v/o/+P/3//e/1MAZwH1AtwE9gYgCTYLEw2TDpMP7w/yD/MP8w/zD/UP+A/8DwAQBBAIEAwQEBAUEBgQGxAfECMQJxArEC8QPBBBEEYQOBCmD5QOJA10C6YJ2AcqBroEqQMFA+kCGwNPA4MDuAPsAx8EUASABK4E2AQABSYFSgVtBZAFswXWBfoFIAZIBnIGoAbRBgcHPwd5B7MH8ActCGsIqgjpCCkJaQmqCesJKwpsCq0K7goxC3YLvAsEDE0MkgWTBZQFlQWWBZYFlgWUBZEFjAWGBX4FdwVwBWkFYwVdBVcFUQVLBUUFPgU4BTEFKgUiBRkFDgUBBfIE4gTQBMEEtgSyBLMEtgS2BLYEtgS2BLYEtQS2BLYEtgS2BLYEtgS3BLcEtwStBI0EXQQlBO0DvwOoA6EDmQOSA4oDggN6A3IDaQNgA1YDTANBAzQDJQMUAwED7ALXAsECqgKTAn0CZwJSAj8CLgIfAhMCCgIEAgAC/wH/AQECAwIFAggCCQIJAgcCAwL8AfMB6AHbAc4BvwGwAaEBkgGDAXUBaAFbAVEBSAFBAT0BPAE9AUABRAFKAVABVgFcAWEBZQFmAWUBYQFaAVABQwE1ASUBFAECAe8A3ADIALUAogCQAH8AcABiAFUASwBBADgAMQAqACMAHAAWAA8ACAAAAPn/8//s/+b/4P/b/9b/2/9qAJIBLwMeBTwHZAlyC0INsQ6aD90P3w/iD+UP6A/rD+0P8A/zD/MP9g/6D/4PAhAGEAoQDhASEBYQGRAdECEQJRApEAAQUQ8iDpwM4QoPCUYHpQVKBFED0gLeAhADQwN3A6sD3wMSBEMEcgSfBMkE8AQVBTkFWwV9BZ8FwgXlBQsGMgZbBogGuQbuBiUHXgeZB9QHEAhOCIwIywgKCUoJignKCQoKSwqLCssKDgtTC5kL4AsqDIgFiQWKBYsFjAWNBYwFiwWIBYQFfQV1BW4FaAViBVwFVgVQBUoFRQU/BTkFMwUsBSUFHgUVBQsF/gTwBOIE0QTBBLUErgSuBLEEtQS2BLYEtQS1BLYEtgS2BLYEtgS3BLcEtwS3BLcEtgSiBHoERAQIBNIDrQOhA5kDkQOJA4EDeQNwA2cDXgNTA0kDPQMwAyEDEAP9AugC0wK8AqYCjwJ5AmMCTgI7AioCGwIPAgYCAAL9AfsB/AH+AQACAwIFAgcCBwIGAgIC+wHyAecB2wHOAcABsQGjAZQBhQF3AWsBXwFUAUwBRQFBAUABQQFEAUkBTgFUAVoBYAFlAWgBaQFoAWQBXAFSAUYBNwEnARYBBAHxAN0AygC2AKMAkQCAAHAAYQBUAEkAPwA2AC0AJQAeABcAEAAIAAAA+P/x/+r/4//d/9f/0v/N/93/hQDAAWsDYgWCB6cJrQtwDcsOnA/KD80P0A/TD9UP2A/bD94P4Q/jD+YP6Q/sD+4P9A/4D/wPABAEEAgQDBAQEBQQFxDQD/YOrA0RDEcKegi5BigF5QMKA7EC1AIGAzgDbAOfA9IDBAQ1BGQEkAS5BOAEBAUoBUoFawWNBa8F0gX3BR4GRwZ0BqQG2AYPB0cHgQe7B/cHNAhxCK8I7ggtCWwJrAnrCSsKagqrCu0KMgt4C8ALCQx8BX0FfgV/BYAFgQWABX8FfAV4BXIFawVkBV0FVwVRBUwFRgVABTsFNQUvBSkFIwUdBRYFDQUDBfgE6wTdBM8EwASzBKsEqgStBLMEtgS1BLYEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEsASRBGAEJQTqA7oDoQOZA5EDiAOAA3cDbgNkA1oDUANFAzkDLAMcAwsD+ALkAs4CuAKiAowCdgJgAkwCOQIpAhoCDgIFAv8B+wH6AfsB/AH/AQICBAIGAgYCBQICAvsB8gHoAdwB0AHCAbQBpgGXAYkBfAFvAWQBWgFSAUwBSAFHAUgBSgFOAVMBWAFeAWMBZwFpAWoBaAFjAVwBUQFFATcBJwEWAQQB8gDfAMwAuQCmAJQAgwByAGMAVgBKAD8ANQArACMAGgASAAoAAQD5//D/6P/h/9r/0//N/8j/xP/g/58A7QGnA6cFywfsCecLmw3iDpsPuA+7D74PwA/DD8YPyQ/LD84P0Q/UD9YP2Q/cD98P4g/kD+cP6g/tD/oP/g8CEAMQmQ+kDkYNnwvQCfkHPAa3BIkDzgKdAssC+wItA18DkgPEA/UDJQRTBH4EpwTOBPIEFQU3BVkFewWdBcEF5QUMBjYGYgaRBsUG+wYzB2sHpQfgBxsIVwiUCNIIEAlOCY0JzAkLCkoKigrMChELVwufC+kLbgVvBXAFcQVyBXMFcwVxBW8FawVkBV0FVwVRBUoFRQU/BTkFNAUuBSkFIwUdBRcFEAUKBQIF+QTvBOME1wTLBL4EsQSpBKYEqQSvBLQEtgS2BLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLcEpAR7BEMEBgTOA6YDmAOPA4cDfQN0A2oDYANWA0sDQAM0AyYDFwMGA/MC3wLKArUCnwKKAnQCYAJMAjoCKQIaAg4CBgIAAvwB+wH7Af0B/wECAgQCBgIHAgYCAgL8AfQB6gHeAdIBxQG4AaoBnAGPAYIBdgFrAWIBWgFUAVABTwFPAVEBVAFYAVwBYAFkAWcBaAFoAWUBYAFYAU0BQQE0ASUBFQEEAfIA4QDOALwAqgCYAIcAdwBoAFoATQBBADYAKwAhABcADgAEAPv/8f/n/9//1//Q/8n/w/+//7v/4v+uAAoCzgPXBQAIJAodDMcN/g6fD64Prg+uD64PsQ+zD7YPuQ+8D78PwQ/ED8cPyg/MD88P0g/VD9gP2g/dD+AP4w/aD04PTQ7dDCsLWQmGB9IFXQRFA6QClALCAvECIQNSA4QDtAPlAxMEQARrBJQEugTfBAIFJQVHBWkFjAWwBdUF/QUmBlIGgga1BuoGIQdZB5EHywcFCEAIewi3CPQIMQluCawJ6gkpCmkKqwrwCjcLgAvLC2AFYAVhBWIFYwVjBWMFYgVgBVsFVgVPBUgFQgU8BTYFMAUqBSUFHwUZBRQFDgUIBQIF+wT0BOwE4wTZBM8ExQS6BK8EqASkBKYEqwSyBLYEtgS2BLcEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLIEkgRgBCME5QOyA5gDjgOFA3sDcQNnA1wDUQNGAzoDLgMgAxEDAAPuAtsCxwKyAp0CiAJ0AmACTQI7AisCHAIRAggCAgL+Af0B/QH+AQECAwIGAggCCAIHAgQC/gH2AewB4QHWAckBvAGvAaIBlgGKAX4BdAFrAWMBXgFaAVgBWAFZAVoBXQFfAWIBZAFmAWYBZAFgAVoBUgFHATwBLwEhARIBAwHzAOIA0QDAAK8AnwCOAH4AbwBgAFIARQA5AC0AIQAWAAsAAAD1/+r/3//V/83/xf+//7n/tf+y/+P/vAAgAuoD9QUeCD4KMgzVDQMPmA+iD6QPpQ+nD6gPqQ+rD6wPrQ+uD68Psg+1D7cPug+9D8APwg/FD8gPyw/ND9APvA8aD/kNeQy8CuQIEwdnBQkECAOEAo0CuQLnAhYDRQN1A6QD0wMBBC0EVwR/BKYEywTuBBIFNQVYBXwFoQXHBe8FGQZFBnUGpwbcBhIHSAd/B7cH8AcpCGMInQjYCBQJUAmNCcoJCApICooKzwoXC2ELrQtQBVEFUQVSBVMFUwVTBVIFTwVLBUUFPwU4BTIFLAUmBSAFGgUUBQ4FCAUCBf0E9wTwBOoE5ATdBNUEzgTGBL4EtQStBKYEowSkBKkErwS1BLYEtwS3BLcEtwS3BLgEuAS4BLgEuAS4BLgEuQS4BKUEegRABP8DxAObA40DgwN4A24DYwNXA0wDQAM0AygDGgMLA/oC6QLWAsMCsAKcAogCdAJiAk8CPgIuAiACFAILAgUCAQIAAgACAQIDAgYCCAIKAgoCCQIGAgAC+QHvAeUB2gHOAcIBtgGqAZ4BkgGHAX4BdQFuAWkBZQFjAWEBYQFhAWIBYgFjAWQBYwFhAV4BWQFSAUoBPwE0ASgBHAEOAQEB8gDkANQAxQC2AKYAlgCHAHcAaABZAEsAPQAvACIAFQAIAPz/7//i/9b/zP/D/7v/tP+v/6z/qv/m/8sANwIGBBQGOwhXCkQM3g0BD4gPjw+RD5IPkw+VD5YPmA+ZD5oPnA+dD58PoA+hD6MPpA+lD6cPqA+2D7gPuw++D5oP5A6zDSkMaAqRCMQGIgXKA9oCbgKGArEC3QIKAzgDZgOUA8ED7gMZBEIEagSRBLYE2wT/BCMFSAVtBZMFugXjBQ0GOgZqBpwG0AYFBzoHbwemB9wHFAhMCIQIvgj4CDMJbgmrCegJJwpqCq8K+ApDC5ALQQVBBUEFQgVCBUIFQgVABT4FOgU0BS4FKAUhBRsFFQUOBQgFAgX8BPYE8ATqBOQE3gTYBNIEzATHBMEEuwS2BLAEqwSmBKMEpASnBK0EswS3BLcEtwS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQSyBJEEXAQbBNsDpgOLA4ADdQNqA18DUwNHAzsDLgMhAxQDBQP1AuQC0gLAAq4CmwKJAnYCZAJTAkICMwIlAhkCEAIKAgYCBAIEAgUCBwIJAgsCDQINAgwCCQIEAvwB8wHqAd8B1AHJAb0BsQGmAZwBkQGIAYABegF1AXEBbgFrAWoBaAFnAWUBZAFiAWABXAFXAVEBSQFAATYBLAEhARYBCgH+APIA5QDYAMsAvQCuAJ8AkACBAHEAYQBRAEIAMwAkABUABgD4/+r/3P/O/8P/uf+x/6r/pv+j/6L/6v/bAFACJAQzBlkIcQpXDOcN/g54D3wPfQ9/D4APgg+DD4QPhg+HD4kPig+LD40Pjg+QD5EPkg+UD5UPlg+YD5kPmw9oD6AOYA3MCwYKPwh4BuAElgO4AmACgAKpAtMC/wIrA1cDgwOvA9oDBAQtBFUEewShBMcE7AQSBTcFXgWFBa4F2AUDBjEGYAaSBsYG+QYtB2EHlQfKBwAINghtCKQI3AgWCVAJiwnICQcKSgqQCtoKJgt0CzEFMAUwBTEFMQUxBTAFLwUsBSgFIwUdBRYFEAUKBQMF/QT2BO8E6QTjBNwE1gTQBMoExQS/BLsEtwSzBLAErgSrBKgEpgSkBKUEqASsBLEEtgS3BLcEuAS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQSjBHYEOAT1A7cDjQN+A3MDZwNbA04DQgM1AygDGwMNA/8C7wLfAs8CvgKtApsCigJ4AmcCVwJHAjkCKwIfAhYCDwILAgkCCQIJAgsCDQIPAhACEQIQAg0CBwIAAvgB7gHlAdoBzwHFAboBrwGlAZwBlAGMAYYBgQF9AXkBdgFzAW8BbAFoAWUBYQFcAVYBUAFIAUABNgEsASIBGQEPAQUB+wDxAOcA3ADQAMQAtwCqAJsAiwB7AGoAWQBIADcAJwAWAAUA9f/l/9X/x/+6/7D/p/+h/53/m/+b/+//6gBnAkEEUwZ4CIwKawzxDfsOZw9pD2oPbA9tD28PcA9xD3MPdA91D3cPeA96D3sPfA9+D38PgQ+CD4MPhQ+GD4gPSw96DjUNngvYCQMIQAavBG8DngJYAnsCogLKAvQCHgNIA3IDnQPHA/ADGAQ/BGYEjQSzBNoEAQUoBVAFeQWjBc4F+wUpBlgGiga9Bu8GIgdUB4cHugftByEIVgiLCMII+ggzCW0JqQnoCSsKcgq8CgkLWQshBSAFIAUgBSAFIAUfBR0FGwUXBRIFDAUFBf8E+ATxBOoE5ATdBNYEzwTJBMIEvAS2BLEErASpBKcEpgSlBKUEpQSmBKYEpgSoBKoErQSxBLUEtwS4BLgEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEsQSNBFQEEATMA5YDfANwA2QDVwNKAz0DMAMiAxUDBwP5AuoC2wLMArwCrAKcAosCewJrAlwCTQI/AjECJQIcAhYCEQIPAg4CDwIQAhICEwIUAhUCEwIRAgsCBAL8AfQB6gHhAdcBzQHDAbkBsAGnAZ8BmAGSAY4BigGFAYABewF2AXEBawFlAV8BWAFQAUgBPwE1ASsBIgEZARABCAEAAfkA8QDpAOAA1gDMAMEAtACmAJYAhQB0AGIATwA9ACoAGAAFAPP/4f/Q/8D/sv+n/57/mP+V/5T/lf/t/+wAbQJKBF4GhQiZCnYM+g0AD2cPZw9nD2cPZg9mD2YPZg9lD2UPZQ9lD2QPZA9kD2MPYw9jD20Pbw9wD3IPcw90Dy4PVA4JDXALqgnYBxoGkARYA5ACUwJ2ApsCwgLpAhEDOgNiA4sDtAPcAwMEKgRSBHkEoATIBPEEGgVDBW4FmQXFBfMFIgZSBoMGtQbmBhcHSAd5B6oH2wcNCEAIdAioCN8IFglQCYsJygkNClQKoAruCkALEgURBRAFEAUQBQ8FDgUMBQoFBgUBBfsE9QTuBOcE4ATZBNIEygTDBLwEtQSvBKkEowSeBJoEmASXBJgEmgSdBKAEowSmBKkEqwSuBLAEsgS1BLcEuAS4BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLkEoARuBCwE5AOlA3wDbgNhA1MDRgM4AysDHQMQAwID9ALmAtgCyQK6AqsCnQKOAn8CcAJhAlMCRgI4AiwCIwIcAhcCFQIUAhQCFQIWAhgCGQIZAhgCFQIQAgkCAQL5AfAB5wHeAdUBywHCAboBsgGqAaQBngGaAZYBkQGLAYQBfQF2AW4BZQFdAVQBSgFAATYBLAEhARcBDwEIAQIB/AD2APEA6wDkAN0A1ADKAL8AsQChAJAAfQBqAFcAQgAuABoABQDy/97/y/+6/6z/oP+X/5H/jv+N/5D/5v/kAGQCPwRRBnUIhgpiDOQN6w5TD1QPUw9TD1MPUg9SD1IPUg9RD1EPUQ9RD1APUA9QD08PTw9PD08PTg9OD04PTQ8GDysO4gxLC4kJvAcEBn8ETAOJAlACcgKVAroC3wIGAywDUwN6A6IDyQPwAxcEPgRmBI4EuAThBAwFNwVjBZAFvgXsBRsGTAZ9Bq4G3gYOBz0HbAebB8sH+wcrCF0IkAjFCPsIMwluCa0J8Ak4CoQK1AonCwMFAgUBBQEFAAX/BP4E/AT6BPYE8QTrBOUE3gTXBNAEyATBBLkEsgSqBKMEnQSWBJEEiwSIBIcEiASLBI8ElASaBKAEpgSrBLAEswS1BLYEtgS3BLgEuQS5BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BK4EhgRIBAAEuQODA2wDXgNQA0MDNQMnAxkDCwP9AvAC4gLVAscCuQKsAp4CkAKCAnUCZwJaAkwCPwIzAioCIwIeAhsCGgIaAhoCHAIdAh0CHQIcAhkCFAIOAgYC/wH2Ae4B5QHcAdQBzAHEAbwBtQGvAaoBpgGiAZwBlQGNAYQBegFwAWYBWwFQAUUBOQEuASIBFwEOAQYBAAH8APgA9ADxAO0A6ADjANwA1ADJALwArQCbAIcAcwBeAEkAMwAcAAYA8f/c/8j/tf+m/5n/kP+K/4j/iP+M/+H/3QBaAjMEQwZkCHMKTQzODdUOPw9AD0APPw8/Dz8PPg8+Dz4PPg89Dz0PPQ88DzwPPA88DzsPOw87DzsPOg86DzoP9A4dDtcMRAuFCbsHBQaBBE8DigJOAm4CkAKzAtcC+wIgA0UDawORA7cD3QMEBCwEVAR+BKgE0wT/BCwFWgWIBbYF5gUWBkYGdwaoBtcGBQczB2AHjQe7B+kHGAhICHkIrAjhCBkJUwmRCdUJHQpqCrsKDwv2BPUE9ATzBPIE8QTwBO4E6wTnBOME3QTWBNAEyATBBLkEsQSpBKEEmgSTBIwEhQSABHsEeAR4BHoEfwSFBI0ElQSeBKYErQS0BLgEugS6BLgEuAS4BLkEuQS5BLkEuQS6BLoEugS6BLoEugS6BLsEuwS4BJoEYwQcBNEDkANrA10DTgNAAzIDIwMVAwcD+gLtAt8C0wLGArkCrQKgApMChgJ6Am0CYAJTAkYCOgIxAioCJAIhAiACHwIgAiECIQIiAiICIAIdAhkCEgILAgQC/AH0AewB5AHcAdQBzQHGAb8BugG1AbEBrAGmAZ4BlQGKAX8BcwFnAVoBTQFAATMBJgEaAQ8BBgH/APoA9wD0APMA8QDvAO0A6QDkAN0A0wDHALcApQCRAHwAZgBPADcAIAAIAPH/2//F/7L/ov+V/4v/hf+D/4X/if/d/9cAUgIpBDYGVAhhCjkMuQ2/DisPLA8sDysPKw8rDysPKg8qDyoPKg8pDykPKQ8oDygPKA8oDycPGQ8XDxUPEg8QD9AOAQ7FDDwLiAnHBxcGlwRkA5gCTwJrAowCrQLPAvECFQM5A10DggOnA80D8wMbBEQEbwSaBMYE9AQiBVAFgAWwBeAFEAZBBnIGoQbQBv0GKQdVB4AHrAfYBwUINAhkCJUIyQgACTkJdwm7CQQKUgqjCvgK6gTpBOcE5gTlBOQE4wThBN4E2gTWBNAEygTDBLsEtASrBKMEmwSTBIsEhAR9BHcEcQRsBGoEawRvBHUEfQSGBJEEmwSmBK8EtwS9BMAEvwS8BLkEuAS5BLkEugS6BLoEugS6BLoEugS6BLsEuwS7BLsEuwSqBHsEOATrA6IDbwNcA00DPgMwAyEDEwMFA/cC6gLeAtECxgK6Aq4CogKWAooCfgJyAmYCWgJNAkECNwIwAioCJwIlAiUCJQImAiYCJwImAiUCIgIdAhcCEAIJAgIC+gHyAesB4wHcAdUBzwHJAcMBvwG7AbYBrwGnAZwBkAGDAXYBaAFZAUsBPQEuASEBFAEIAf8A+QD1APMA8gDyAPIA8gDxAO8A6wDlAN0A0QDBAK4AmgCEAG0AVQA8ACMACgDy/9r/xP+w/5//kv+I/4L/gf+D/4j/2v/SAEsCHwQqBkYIUQooDKgNsA4fDyEPIQ8hDyEPIQ8hDx8PHQ8bDxkPFw8UDxIPEA8ODwwPCQ8HDwUPAw8BD/4O/A7LDgsO2wxcC64J8QdBBr0EggOrAlMCaQKIAqgCyALpAgsDLgNRA3UDmQO+A+UDDQQ2BGEEjQS7BOkEGAVIBXgFqQXaBQsGOwZsBpsGyAb0Bh8HSgd0B54HyQf0ByEIUAiACLMI6QghCV8JownsCTsKjQrjCuAE3wTdBNwE2wTaBNgE1gTTBNAEywTGBL8EuASxBKkEoQSYBJAEiASABHgEcQRrBGUEYQRfBGAEZQRtBHYEgQSNBJkEpQSwBLoEwQTFBMUEwAS7BLkEuQS6BLoEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEtQSQBFMEBwS5A3oDWwNNAz4DLwMgAxIDBAP2AukC3QLRAsYCuwKwAqUCmgKOAoMCeAJsAl8CUwJHAj0CNgIwAiwCKgIqAioCKgIrAisCKgIpAiYCIQIbAhQCDgIHAv8B+AHxAeoB4wHcAdYB0QHLAccBwwG/AbcBrgGiAZYBhwF5AWkBWgFKATsBKwEdARABBAH7APUA8gDxAPEA8gD0APUA9QD1APIA7QDlANkAygC3AKIAiwBzAFsAQQAnAA0A9P/b/8T/r/+e/5D/h/+B/4D/g/+J/9P/xAA3AgYEDQYnCDEKCgyNDZwOFg8YDxYPFA8SDxAPDQ8LDwkPBw8FDwIPAA/+DvwO+g73DvUO8w7xDu8O7A7qDugOww4TDt8McAvRCR8Idwb0BLQDzgJeAmcChQKkAsMC4wIEAyUDRwNqA44DswPZAwEEKgRWBIMEsQTgBBAFQAVxBaIF1AUFBjUGZQaUBsEG7AYWBz8HaAeRB7oH5AcQCD0IbQifCNQIDAlJCY0J1wklCngKzgrZBNcE1QTUBNME0QTQBM4EywTIBMMEvgS3BLAEqQShBJkEkASIBIAEeARwBGkEYwRdBFkEVwRZBF8EZwRxBH4EiwSYBKUEsQS7BMQEyQTJBMQEvgS6BLkEugS6BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLsEogRtBCQE1AOMA14DTQM+Ay8DIQMSAwQD9wLqAt4C0wLIAr0CsgKoAp0CkgKHAnwCcQJkAlgCTAJCAjoCNQIxAi8CLgIuAi4CLwIvAi4CLQIqAiUCHwIYAhICCwIEAv0B9gHvAegB4gHcAdcB0gHOAcoBxQG+AbQBqAGaAYsBfAFsAVsBSwE7ASsBHAEOAQMB+gD0APIA8QDyAPQA9gD4APoA+gD4APMA7ADgANEAvgCpAJIAeQBgAEYAKwARAPf/3v/G/7H/n/+R/4j/gv+B/4T/i//J/6oAEALVA9QF6QfyCcwLVw1yDv0OBA8CDwAP/g77DvkO9w71DvMO8A7uDuwO6g7oDuYO4w7hDt8O0g7ODsoOxw7DDqwOFg4LDasLFgppCMAGOAXsA/UCbgJmAoMCoQK/At4C/gIfA0ADYgOGA6oD0AP3AyEETQR6BKgE2AQIBTkFagWcBc0F/gUvBl4GjAa4BuMGDAc0B1wHhAesB9YHAAgtCFsIjQjBCPkINgl5CcMJEQpkCrsK0wTRBNAEzwTNBMwEywTJBMYEwwS+BLkEswSsBKQEnASUBIwEgwR7BHMEbARlBF4EWQRVBFMEVQRbBGQEbwR8BIkElwSkBLEEvATFBMsEywTHBMAEuwS5BLoEugS7BLsEuwS7BLsEuwS7BLsEvAS8BLwEvAS8BLAEhARABO8DoQNnA1ADQQMyAyMDFAMGA/kC7ALhAtUCygLAArUCqwKhApYCiwKAAnQCaAJcAlACRgI+AjkCNQIzAjICMQIyAjICMgIyAjACLQIoAiICHAIVAg4CCAIBAvoB8wHtAeYB4AHbAdYB0gHOAcoBwgG4AawBngGPAX8BbwFeAU4BPQEtAR4BEAEFAfwA9gD0APQA9QD3APoA/AD+AP4A/AD4APEA5gDWAMMArgCXAH4AZQBKADAAFQD7/+H/yf+0/6P/lf+L/4b/hf+I/4//v/+PAOcBoAOXBagHsAmOCyANRw7iDvAO7g7sDuoO5w7lDuMO4Q7fDtwO2g7YDtQO0Q7NDskOxQ7CDr4Oug62DrMOrw6kDigOMw3kC1kKqggJB4EFLgQpA4oCZgKCAp8CvQLcAvsCGwM8A14DgQOkA8oD8gMbBEcEdASiBNEEAQUyBWMFlAXFBfYFJwZWBoQGrwbZBgIHKQdRB3gHoAfIB/IHHghMCH0IsQjoCCUJaAmxCQAKUgqpCtEEzwTNBMwEygTJBMcExQTDBL8EuwS2BK8EqQShBJoEkgSKBIEEeQRyBGoEZAReBFgEVARTBFUEWwRkBG8EewSJBJYEpASwBLsExATKBMwEyATBBLsEuQS6BLsEuwS7BLsEuwS7BLwEvAS8BLwEvAS8BLwEvAS5BJcEWgQMBLoDdgNTA0QDNQMnAxgDCgP9AvAC5QLZAs8CxAK6Aq8CpQKaAo8ChAJ5AmwCYAJUAkoCQgI8AjkCNgI1AjUCNQI2AjYCNQIzAjACLAImAh8CGQISAgsCBAL9AfYB8AHqAeQB3gHaAdUB0gHNAcYBvAGwAaIBkwGEAXQBYwFTAUMBMwEkARYBCwECAf0A+gD5APoA/AD/AAEBAwEDAQEB/AD1AOoA2gDHALIAmwCCAGkATwA0ABoAAADm/8//uv+o/5v/kf+M/4v/jv+V/7n/dwDAAW0DXAVoB28JTwvoDBoOxA7cDtoO2A7YDtgO2A7XDtMOzw7MDsgOxA7ADr0OuQ61DrEOrg6qDqYOog6fDpsOlg4rDlANGAyiCggJaAfbBX0EZQOsAmkCggKfArwC2wL5AhkDOgNbA34DoQPGA+0DFwRCBG4EnATLBPsELAVcBY0FvgXvBR8GTgZ7BqYG0Ab4Bh8HRgdtB5UHvQfnBxMIQAhxCKQI2wgXCVoJownxCUMKmArRBM8EzQTLBMkExwTFBMIEvwS8BLcEsgSsBKYEnwSYBJAEiASBBHkEcgRrBGUEXwRaBFYEVARXBFwEZQRwBHwEiQSWBKMErwS6BMIEyATLBMgEwQS7BLgEuQS7BLsEuwS8BLwEvAS8BLwEvAS8BLwEvAS9BL0EvQSnBHIEKATWA4sDWgNJAzoDKwMdAw8DAgP2AuoC3wLUAsoCvwK1AqoCoAKVAooCfgJyAmUCWQJPAkgCQgI+AjsCOgI6AjoCOgI6AjkCOAI1AjACKgIkAh0CFgIPAggCAQL6AfQB7QHoAeYB4QHdAdkB1QHOAcUBuQGtAZ8BkAGBAXIBYwFUAUUBNwEqAR8BFgEQAQ0BDAENAQ4BEAERARIBEQEPAQoBAgH3AOAAywC2AJ8AhwBtAFQAOQAfAAUA7P/V/8H/r/+i/5j/k/+T/5b/nf+4/2MAnAE9AyMFKwcxCRULtQz0DbEO2A7WDtIOzg7KDscOww6/DrsOuA60DrAOrA6pDqUOoQ6dDpoOlg6KDoYOgQ58DngOOg58DVsM9AplCcgHOAbMBKkD2wJ5AoQCoAK8AtoC+AIXAzgDWAOQA7ID1QP8AyQETQR5BKUE0wQBBTAFXwWPBb4F7QUbBkkGdQafBscG7gYVBzsHYQeHB64H1wcBCC4IXQiOCMQI/gg+CYQJzwkeCosK1ATRBM4EywTIBMYEwwTABL0EuQS0BK8EqQSjBJ0ElgSPBIgEgQR6BHMEbQRnBGIEXQRZBFcEWgRfBGcEcQR9BIkElgSiBK4EuATABMUEyATGBMAEuQS2BLcEuwS8BLwEvAS8BLwEvAS8BLwEvQS9BL0EvQS9BL0EswSIBEQE8wOjA2YDTgNAAzIDJAMWAwkD/QLxAuYC2wLRAsYCvAKyAqcCnAKRAoUCeQJsAmACVgJOAkgCRAJCAkACQAJAAkACPwI+Aj0COgI1Ai8CKAIiAhsCFAINAgYC/wH4AfIB7QHtAe4B6gHnAeMB3QHVAcsBwAG1AagBmwGOAYEBdAFmAVoBTgFEATwBNgEzATEBMQExATEBMgExATABLAEnAR8BBgHkAM4AuQCjAIsAcgBZAD8AJQAMAPP/3f/J/7j/q/+h/5z/nP+f/6b/uf9QAHgBCgPlBOQG5gjJCm8Mug2KDsUOwg6+DroOtg6zDq8Oqw6nDqQOoA6cDpgOlQ6ODooOhQ6ADnwOdw5yDm0OaQ5kDkIOog2ZDDkLuwkqCJ8GMwX+AxcDlAKGAqECvQLaAvgCFgM1A1YDjQPmAwcEKgRPBHUEnQTGBPEEHAVHBXMFnwXKBfYFIQZKBnMGmga/BuMGBwcqB04HcgeXB7wH5AcNCDgIZgiXCM0ICAlICYwJFAp/CtkE1QTRBM0EyQTFBMIEvgS6BLYEsQSsBKcEoQSbBJUEjwSIBIIEfAR2BHAEawRmBGIEXgRcBF4EYwRqBHMEfgSKBJYEoQSsBLUEvQTCBMQEwgS9BLcEswS1BLkEvAS8BLwEvAS8BL0EvQS9BL0EvQS9BL0EvQS9BLsEmwRdBA8EvAN4A1QDRgM5AysDHgMRAwUD+QLuAuQC2QLPAsQCugKvAqQCmQKNAoECdAJoAl4CVgJQAksCSQJHAkYCRgJGAkUCRAJCAj8COwI1Ai4CJwIgAhkCEgILAgQC/QH2AfEB8gH4AfwB+QH2AfEB6wHjAdoB0QHHAbwBsgGnAZwBkgGHAX0BdAFtAWgBZAFiAWABXwFeAV0BXAFZAVUBUAE1AQkB5wDSAL0ApwCQAHcAXgBFACwAEwD8/+X/0v/B/7X/rP+n/6b/qf+x/73/OABHAcUCjwSEBoEIaAoXDHINWg6xDq4Oqg6mDqIOnw6bDpcOkw6RDo4OiQ6EDoAOew52DnIObQ5oDmMOXw5aDlUOUQ42DrkNzwyVCyUKnAgQB50FWQRbA7sCigKkAr8C2wL3AhUDNANTA4oD4wNSBHEEkQSzBNcE+wQgBUYFbQWTBboF4QUHBiwGUQZ1BpcGuAbYBvgGGAc4B1gHeAeaB70H4gcICDEIXAiKCL4I9giHCQ0KdgrfBNoE1QTQBMsExgTBBLwEuASzBK4EqQSkBJ8EmQSUBI8EiQSEBH8EegR1BHAEbARnBGQEYgRjBGcEbgR2BIAEigSVBKAEqQSyBLkEvQS/BL0EuQSzBLAEsQS3BLwEvAS9BL0EvQS9BL0EvQS9BL0EvQS9BL4EvgS+BKkEdQQqBNgDjQNdA04DQAMzAyYDGgMOAwID9wLtAuMC2ALOAsMCuQKuAqIClwKKAn0CcQJnAl8CWAJUAlECTwJOAk0CTQJMAksCSQJGAkECOwI1Ai4CJwIfAhgCEQIJAgIC/AH2AfcB/QEIAg4CCwIIAgMC/QH3AfAB6QHhAdkB0QHJAcEBuQGxAaoBowGeAZsBmAGWAZQBkgGQAY0BigGGAWkBOAEMAeoA1QDBAKsAlAB9AGUATAA0ABwABADv/9z/zP/A/7f/sv+y/7X/vP/G/yIAFgF/AjkEJAYdCAYKvgsoDSUOmQ6aDpYOkg6RDpEOjQ6JDoQOfw56DnYOcQ5sDmgOYw5eDlkOVQ5QDkQOPg45DjMOLQ7XDQwN6guLCgsJggcIBr0ErwPyApoCpwLBAtwC9wIUAzIDUQOHA+ADTwTJBOUEAQUfBT0FXQV9BZ0FvQXeBf4FHgY+BlwGegaXBrMGzgbpBgQHHwc6B1YHcweQB68HzwfxBxUIPAhnCPQIgwkICm8K5wThBNoE1ATNBMcEwQS7BLYEsASrBKYEogSdBJgElASPBIsEhgSCBH4EegR2BHIEbgRqBGgEaQRsBHIEeQSCBIsElQSeBKcErgS0BLgEuQS4BLMErgSrBK0EswS7BL0EvQS9BL0EvQS9BL0EvQS+BL4EvgS+BL4EvgS1BIkERQT0A6YDbANWA0kDPAMvAyMDFwMMAwID9wLtAuMC2ALOAsMCuAKtAqEClAKHAnsCcQJpAmICXQJaAlgCVgJVAlUCVAJSAlACTQJIAkICPAI1Ai0CJgIfAhcCEAIIAgIC/AH8AQECDAIbAiECHwIcAhgCFAIPAgoCBQIAAvsB9QHvAekB4wHeAdkB1AHRAc4BywHJAcYBwwHAAb0BoQFuATwBEAHuANkAxQCwAJoAgwBrAFQAPAAlAA4A+f/n/9j/zP/D/7//vv/C/8n/0/8TAOsAPgLnA8cFuwekCWQL2wzvDYEOkQ6NDogOgw5+DnoOdQ5wDmwOZw5iDl4OWQ5UDk8ORw5CDjwONg4xDisOJg4gDhsO6Q1ADTgM5wp5CfwHhwYwBQ4ENQO5AqoCxALdAvgCFAMxA08DhQPdA00ExwRCBVgFcAWIBaEFugXTBe0FBwYgBjoGUgZrBoIGmQavBsUG2gbwBgUHGwcyB0gHYAd5B5IHrQfJB+gHZwjzCIEJBAppCvAE6ATgBNgE0ATJBMIEuwS0BK4EqQSkBJ8EmwSXBJMEkASMBIkEhgSDBH8EfAR5BHUEcQRvBG8EcgR3BH0EhASMBJQEnASkBKoErwSyBLMEsgStBKcEpQSnBK4EuAS9BL0EvQS9BL0EvgS+BL4EvgS+BL4EvgS+BL4EvASbBF4EEATAA34DXgNSA0YDOQMtAyIDFwMMAwID+ALuAuQC2QLOAsMCuAKsAp8CkgKGAnwCcwJsAmcCYwJhAl8CXgJdAlwCWgJYAlUCUAJKAkMCPAI1Ai0CJgIeAhcCDwIIAgICAgIHAhECHgIuAjUCMwIxAi4CKwIpAiYCIwIfAhwCGAIUAhACDAIIAgUCAgL/Af0B+gH3AfQB8QHYAaYBcgFAARQB8gDdAMoAtQCfAIkAcwBcAEUALwAZAAUA8//l/9n/0f/M/8z/z//W/+D/CgDHAAICmgNuBVwHRgkLC40Msg1eDn4OeQ50DnAOaw5mDmIOXQ5YDlMOTw5KDkUOPw46DjQOLw4pDiMOHg4YDhMODQ7+DecNZQ1/DFEL8gl8CAYHpwVzBIMD6AKxAscC3wL5AhQDMANOA4MD2wNLBMYEQAWyBcMF1QXnBfkFDAYfBjEGRAZWBmgGegaLBpwGrAa8BswG3AbsBvwGDQceBy8HQQdUB2cHfAfpB2kI9AiBCQEKZAr6BPEE5wTeBNQEywTDBLsEswStBKcEogSeBJoElwSUBJEEjgSMBIoEiASFBIIEfwR8BHgEdgR1BHcEewSABIYEjASTBJoEoASmBKoErAStBKsEpgSgBJ4EoASoBLQEvQS9BL4EvgS+BL4EvgS+BL4EvgS+BL8EvwS/BL8EqQR0BCsE2wOUA2kDXANQA0QDOAMtAyIDGAMOAwQD+gLvAuUC2gLPAsMCtwKrAp4CkgKHAn4CdwJyAm4CawJpAmgCZgJlAmMCYQJdAlgCUgJMAkUCPQI2Ai4CJgIeAhcCDwIJAggCDAIVAiICMQJAAkcCRgJEAkMCQgJAAj8CPQI7AjkCNwI0AjICLwItAisCKQImAiQCIgIgAgoC3QGrAXcBRQEZAfcA4gDPALsApgCQAHoAZABPADkAJAARAAAA8v/n/9//2v/a/93/5P/u/wgApgDHAUgDCgXsBtAImQopDGMNLQ5qDmYOYQ5cDlgOUw5ODkoOSA5DDj0OOA4yDiwOJw4hDhwOFg4RDgsO/g34DfIN6w3kDYsNxwyyC2UK+giDByQG6ATiAyYDxwLKAuIC+wIVAzADTQOBA9oDSQTEBD8FsQUSBh0GKQY1BkEGTgZaBmYGcgZ+BokGlAafBqoGtAa/BskG1AbfBuoG9QYABwwHGAclB34H7AdsCPYIgQkACmEKBAX5BO4E4wTYBM4ExAS7BLMEqwSlBKAEnASZBJYElASSBJEEjwSOBIwEiwSJBIYEgwR/BHwEewR8BH8EgwSHBI0EkgSYBJ0EoQSkBKYEpgSkBJ8EmQSWBJgEoQSvBLsEvgS+BL4EvgS+BL4EvgS/BL8EvwS/BL8EvwS/BLUEiQRGBPgDrgN4A2UDWgNPA0MDOQMuAyQDGgMQAwYD/ALxAuYC2wLQAsQCtwKqAp4CkwKKAoMCfQJ5AnYCcwJyAnACbgJsAmoCZgJhAlsCVQJOAkYCPgI2Ai4CJgIfAhcCEQIPAhMCGwInAjQCQwJQAlYCVQJVAlQCVAJTAlMCUgJRAlACTwJNAkwCSwJJAkgCRgJFAkMCMwIOAuEBsAF8AUoBHgH8AOgA1QDBAK0AmACDAG4AWQBEADAAHgAOAAAA9f/t/+n/6f/s//P//f8MAIUAhgHvAp8EdwZYCCUKwQsPDfQNVQ5SDk4OSg5KDkYOQA47DjUOMA4qDiUOHw4ZDhQODg4JDv8N+Q3yDewN5g3fDdkN0w2jDQINAQzQCncJDwitBmUFSwRyA+0CzgLlAv0CFgMwA00DgQPZA0gEwwQ/BbAFEQZcBmMGaQZwBnYGfQaDBooGkAaWBpwGogaoBq4Gswa5Br8GxQbLBtEG1wbeBuQGJweAB+8Hbwj5CIMJAApeCg4FAgX2BOkE3QTRBMYEvASyBKoEpASfBJsEmASWBJUElASTBJIEkgSRBJAEjwSMBIkEhgSCBIEEgQSDBIUEiQSNBJEElQSZBJwEngSfBJ8EnQSZBJEEjQSPBJkEqAS3BL4EvgS+BL4EvwS/BL8EvwS/BL8EvwS/BL8EvwS8BJsEXwQTBMgDiwNvA2UDWgNPA0QDOgMwAyYDHQMTAwkD/gLzAugC3ALQAsQCtwKqAp8ClgKPAokChAKBAn4CfAJ6AngCdgJ0AnACawJlAl8CVwJQAkgCPwI3Ai8CJwIgAhkCFwIaAiECLAI4AkUCUgJcAmACYAJgAmACYAJgAl8CXwJfAl4CXgJdAl0CXAJcAlsCWwJRAjYCEgLnAbYBggFQASQBAgHuANwAyQC1AKEAjAB4AGQAUAA8ACsAHAAPAAQA/f/4//j/+/8CAAwAGQBrAEwBnAI5BAUG4gexCVcLtwy3DT0OSQ5EDj4OOQ4zDi4OKA4iDh0OFw4SDgwOBw4ADvkN8w3tDeYN4A3aDdMNzQ3HDbcNpA0tDVoMQQv5CZkINwfmBboEzQMoA90C6AL/AhcDMQNNA4AD2ANIBMMEPgWwBREGXAaNBpAGkgaUBpcGmQacBp4GoAaiBqUGpwapBqsGrQavBrEGtAa2BrgGuwblBigHgwfyB3II+wiECQAKXAoYBQsF/QTvBOIE1QTIBL0EswSqBKMEngSbBJgElgSVBJUElQSVBJUElQSVBJQEkgSPBIsEhwSFBIUEhQSHBIkEjASPBJIElQSXBJgEmQSYBJYEkgSKBIUEhgSQBKAEsgS+BL8EvwS/BL8EvwS/BL8EvwS/BL8EwATABMAEwASpBHUELwTjA6IDewNvA2UDWgNQA0YDPQMzAyoDIAMWAwsDAAP1AukC3QLRAsMCtwKsAqMCmwKVApACjAKJAocChQKDAoECfgJ6AnUCcAJpAmICWgJSAkkCQQI5AjECKQIiAiACIgIoAjECPAJJAlQCXQJkAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmECUgI5AhYC7AG8AYkBVwErAQkB9gDjANEAvgCqAJYAgwBvAFwASQA5ACoAHgAUAAwACAAIAAsAEgAcACgAXAAbAU8C2AOXBW4HQAnvCl4Mcw0XDjYOMQ4rDiYOIA4bDhUODw4KDgQOAA76DfQN7Q3nDeEN2g3UDc4Nxw3BDbQNrQ2mDZ4NVQ2lDKgLdAofCb8HbwY8BTcEcgP/AuwCAgMZAzIDTgOBA9gDSATDBD4FsAURBlwGjQakBqQGpAalBqUGpQalBqUGpgamBqYGpgamBqYGpwanBqcGpwanBrsG5gYqB4UH9Qd1CP4IhgkAClsKIgUTBQQF9QTnBNgEywS/BLQEqwSjBJ4EmwSYBJcElgSWBJcEmASYBJkEmQSYBJYElASPBIsEiQSHBIcEiASJBIsEjQSPBJAEkgSSBJIEkQSPBIsEhAR8BHwEhgSXBKsEuwS/BL8EvwS/BL8EvwS/BMAEwATABMAEwATABMAEtQSKBEkE/wO6A4oDegNwA2YDXANSA0kDQAM2Ay0DIwMYAw4DAgP3AuoC3gLQAsQCuQKvAqgCoQKcApgClQKTApACjgKMAokChQKAAnoCdAJsAmUCXAJUAkwCQwI7AjMCLAIpAioCLwI3AkECTAJWAl4CZAJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJiAlQCPAIbAvEBwgGQAV8BMwESAf4A7ADaAMcAtAChAI4AewBpAFcARwA5AC0AIwAcABgAGAAbACIAKwA4AFYA8gAKAnwDKgXzBr4IcArsCxoN4A0jDh4OGA4TDg0OCA4DDgEO+g30De4N5w3hDdsN1A3ODcgNwQ23DbANqQ2iDZsNlA2NDWsN4gz8C+QKpQlSCAEHwgWqBMoDMwP2AgUDHAM0A08DggPZA0kEwwQ/BbEFEgZcBo0GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpwa7BucGLAeHB/gHeAgBCYgJAApZCioFGwULBfsE7ATcBM4EwQS1BKwEpASfBJsEmQSYBJcEmASZBJoEmwSbBJwEmwSZBJcEkgSOBIsEiQSIBIgEiASJBIoEiwSMBIwEjQSMBIsEiQSEBH0EdQRzBHsEjQSjBLcEvwS/BL8EwATABMAEwATABMAEwATABMAEwATABL0EnARiBBsE1AOcA4QDewNxA2cDXgNVA0wDQwM6AzADJgMbAxADBAP3AusC3QLRAsYCvAK0Aq4CqQKkAqECnwKcApoClwKUApACjAKGAn8CeAJwAmgCXwJXAk4CRgI+AjcCMwIzAjcCPQJGAk8CWAJgAmQCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYgJVAj8CHwL3AckBmAFoATwBGwEIAfcA5ADSAMAArQCbAIgAdgBlAFUASAA8ADMALAAoACcAKwAyADsASABYAM0AwgEXA68EbQY2COwJdgu7DJ8NCg4LDgUOAw4BDvsN9Q3uDegN4g3bDdUNzw3IDcINug2zDawNpQ2eDZcNkA2JDYINew1nDQsNUwxXCyoK4giSB0wGJQUyBHwDFQMJAx8DNwNSA4QD2wNKBMUEQAWxBRIGXQaNBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAboBi0HiQf6B3oIAwmJCQAKVwoxBSEFEQUABfAE4ATRBMQEuAStBKYEoAScBJoEmQSYBJkEmgSbBJwEnQSdBJwEmwSYBJMEjgSLBIgEhwSGBIYEhgSGBIcEhwSHBIcEhgSFBIMEfgR3BG4EagRxBIIEmgSyBL8EwATABMAEwATABMAEwATABMAEwQTBBMEEwQTBBKoEeAQ1BO4DsgOPA4UDfANzA2oDYQNZA1ADRgM9AzMDKAMdAxEDBAP4AuoC3gLTAskCwQK6ArUCsQKtAqsCqAKmAqMCoAKcApgCkgKLAoQCfAJ0AmsCYwJaAlICSgJDAj8CPQI/AkQCSwJTAlsCYQJkAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmICVgJBAiMC/QHRAaEBcQFHAScBEwECAfAA3gDMALoAqACWAIQAcwBkAFcATABCADsANwA3ADsAQQBLAFgAZgCwAH8BuAI7BOwFrgdoCf0KVAxUDeoNAg78DfUN7w3pDeIN3A3WDc8NyQ3DDbwNtg2vDagNoQ2aDZMNjA2FDX4NcQ1pDWINWg0rDZsMvQumCmsJIAjeBrAFqATWA0kDEgMjAzsDVQOHA94DTATHBEEFsgUTBl0GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6AYuB4oH+wd8CAQJiQn/CVUKNwUnBRYFBQX0BOQE1QTHBLoEsASoBKIEngSbBJoEmQSaBJoEmwScBJ0EnQScBJoElwSSBI0EiQSGBIQEgwSCBIIEggSCBIIEggSCBIEEgAR9BHkEcgRpBGIEZwR4BJAEqwS9BMAEwATABMAEwATABMEEwQTBBMEEwQTBBMEEwQS2BIwETgQJBMkDnQOPA4YDfQN1A20DZANcA1MDSQM/AzUDKQMeAxEDBAP3AuoC3wLWAs0CxwLBAr0CugK3ArUCsgKwAq0CqQKkAp8CmAKRAokCgQJ4Am8CZwJfAlcCUAJLAkgCSQJMAlECVwJdAmICZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlgCRAInAgMC2AGqAXwBUwEzASABDwH9AOwA2gDIALYApACSAIIAcwBmAFsAUgBLAEcARwBKAFEAWwBnAHUAnwBIAWECzQNvBSoH5AiECu4LBQ25DfAN6Q3jDd0N1g3QDcoNww29DbkNsg2rDaQNnQ2WDY8NiA2BDXoNbg1nDV8NWA1QDUkNOA3SDA0MFQvyCbYIdQdABicFPASQAzEDKAM/A1kDiwPhA08EyQRDBbQFFAZdBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BukGLgeLB/wHfAgDCYgJ/QlSCjwFLAUbBQoF+QToBNkEygS9BLMEqgSkBKAEnQSbBJoEmgSbBJsEnAScBJwEmwSYBJUEkASKBIYEgwSABH8EfgR9BH0EfAR8BHwEewR6BHkEdgRyBGsEYwRaBF0EbQSGBKMEugTABMAEwQTBBMEEwQTBBMEEwQTBBMEEwQTBBMEEvQSdBGYEIwThA64DmAOQA4gDgAN4A3ADaANfA1YDTANBAzYDKgMeAxEDBAP3AuwC4gLaAtMCzgLJAsYCwwLBAr4CvAK5ArUCsAKrAqQCnQKVAo0ChQJ8AnQCbAJkAl0CVwJUAlMCVAJXAlwCYAJjAmUCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJZAkYCLAIJAuABtAGIAWABQQEuAR0BDAH6AOgA1gDEALMAoQCRAIIAdQBqAGIAWwBXAFcAWgBhAGoAdgCEAJkAGgETAmYD9QSlBlgI+QltC54MdA3XDdcN0A3KDcQNvQ28DbUNrg2nDaANmQ2SDYsNhA19DXQNbA1lDV0NVg1ODUYNPw03DSgN8AxdDIMLdgpICQsI0gatBbME7ANnAzIDRANdA48D5QNTBMwERQW1BRUGXgaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvAbpBi8HjAf8B3wIAwmHCfsJTwpDBTIFIQUPBf4E7QTdBM4EwAS1BKwEpgShBJ4EnASbBJsEmwSbBJsEmwSbBJkElwSTBI0EhwSDBH8EfAR5BHcEdgR1BHQEcwRyBHEEcARuBGwEaARhBFkEUARSBGEEfASbBLYEwQTBBMEEwQTBBMEEwQTBBMEEwQTCBMIEwgTCBMEEqwR7BDwE+gPCA6IDmgOTA4sDhAN8A3QDbANjA1kDTwNDAzgDKwMeAxEDBAP5Au8C5gLfAtoC1QLSAs4CzALJAsYCwwK/ArsCtQKvAqgCoAKYApACiAKAAngCcAJpAmMCXwJcAlwCXQJgAmICZAJlAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmMCWgJJAi8CDwLoAb4BlAFtAU8BPQEsARoBCQH3AOYA1ADCALEAoQCTAIYAfABzAGwAaABoAGsAcQB6AIUAkgCfAPUAyAH6AnAEEAa/B2QJ5gouDCQNrw3EDb4NvA24DbENqg2jDZwNlQ2ODYcNgA15DXINag1jDVsNUw1MDUQNPQ01DScNHw0XDQMNmwzjC+8K0gmcCGkHQgY3BVYEsANSA0gDYQOTA+gDVQTOBEcFtwUWBl4GjgakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBrwG6QYwB40H/gd+CAUJiAn7CU8KSwU5BScFFQUDBfEE4QTRBMMEuASvBKgEowSfBJ0EnASbBJsEmwSbBJsEmgSYBJUEkQSLBIUEfwR7BHcEcwRwBG4EbARqBGgEZgRlBGMEYQReBFoEVQROBEYERQRVBHAEkgSwBMAEwQTBBMEEwQTBBMIEwgTCBMIEwgTCBMIEwgTCBLcEjwRVBBQE2QOwA6QDnQOWA48DiAOBA3gDcANmA1wDUQNFAzkDLAMeAxEDBgP8AvMC7ALmAuEC3QLZAtYC0wLQAs0CyQLEAr8CuAKyAqoCowKbApMCiwKEAn0CdgJvAmoCZgJkAmMCZAJlAmUCZQJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJjAlsCSwIzAhUC8AHIAaABewFeAUwBOwEqARgBBwH2AOQA0wDCALIApACYAI4AhQB/AHsAegB8AIEAiQCSAJ4AqgDWAH4BjwLsA3wFJQfMCFkKtQvHDHwNuw20Da0Npg2fDZgNkQ2KDYMNfA11DW8NaA1gDVkNUQ1KDUINOw0zDScNHw0XDQ8NBw3+DMQMMgxXC1QKMwkFCNoGwgXNBAoEiQNTA2UDlgPrA1gE0ARJBbgFFwZfBo4GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa8BuoGMQePBwEIgQgICYsJ/QlPClQFQgUvBRwFCQX3BOUE1QTHBLoEsQSqBKQEoQSeBJ0EnASbBJsEmwSaBJkElwSUBI8EiQSCBHwEdgRxBG0EaQRlBGIEXgRcBFkEVgRTBFEETgRLBEYEQAQ6BDgESARlBIgEqgS/BMEEwQTCBMIEwgTCBMIEwgTCBMIEwgTCBMIEwwS+BKAEbAQuBPEDwgOvA6gDogObA5UDjQOGA30DdANqA18DUwNGAzoDLAMfAxQDCQMAA/gC8QLsAucC4wLgAtwC2QLVAtECzALHAsECugK0AqwCpQKeApYCjwKJAoICewJ1AnACbAJpAmgCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCYwJcAk0CNwIaAvgB0wGsAYkBbQFbAUoBOQEoARcBBgH1AOQA0wDEALYAqwChAJgAkgCOAIwAjgCRAJcAoACpALMAxQBAAS0CbwPsBIsGMgjKCTkLZAw4DaANog2bDZQNjg2HDYANeQ11DW0NZg1eDVcNTw1HDUANOA0xDSYNHg0WDQ4NBg3+DPYM7gzRDGsMuwvSCsMJnQhzB1EGUAV4BNYDdwNoA5gD7QNaBNIESgW5BRcGXwaOBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvQbrBjMHkgcFCIYIDAmPCQAKUQpeBUwFOAUkBRAF/QTqBNkEygS9BLMErASmBKIEnwSeBJ0EnASbBJsEmgSYBJYEkwSOBIcEgAR5BHIEbARmBGEEWwRXBFIETgRKBEYEQwRABD0EOgQ2BDIELQQrBDsEWgR/BKMEvATCBMIEwgTCBMIEwgTCBMIEwgTDBMMEwwTDBMMEwgStBIEERgQJBNYDugO0A64DqAOhA5oDkwOLA4IDeANtA2EDVQNIAzoDLQMhAxYDDQMEA/0C9wLyAu0C6QLlAuEC3QLZAtQCzwLJAsMCvAK2Aq8CqAKhApsClAKOAocCgAJ5AnQCbwJsAmkCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXAJPAjoCIAIAAt0BuQGXAXwBagFZAUkBOAEnARYBBgH1AOUA1gDJAL4AtACsAKYAoQCfAJ8AogCmAKwAtAC8AMQADwHUAfgCYQT0BZYHLgmlCugL3gxxDZENig2DDXwNdQ1zDWsNZA1cDVQNTQ1FDT4NNg0tDSUNHQ0VDQ0NBQ39DPUM7QzfDNcMzgyXDA0MQgtICisJCwjtBuAF8wQ1BLIDdwOaA+8DWwTTBEsFugUYBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr0G7QY1B5YHCQiKCBEJkwkEClMKagVWBUIFLQUYBQMF8ATeBM4EwQS3BK8EqQSkBKEEnwSeBJ0EnAScBJoEmQSWBJIEjQSGBH4EdgRuBGcEYARZBFIESwRFBEAEOgQ1BDEELQQqBCgEJQQjBCAEHwQuBE4EdgScBLkEwgTCBMIEwgTCBMIEwwTDBMMEwwTDBMMEwwTDBMMEuASTBF4EIgTsA8kDwAO6A7QDrgOoA6EDmQOQA4cDfANwA2MDVgNJAzwDMAMkAxoDEQMJAwID/AL3AvIC7QLpAuUC4ALbAtYC0QLLAsUCvgK4ArICrAKmAqACmgKTAosCgwJ8AnUCcAJsAmgCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl0CUQI+AiUCCALnAcUBpQGLAXkBaQFYAUgBNwEnARcBBwH3AOkA3ADRAMgAwAC6ALUAsgCxALIAtAC4AL0AwwDJAOwAhgGHAtMDUQXqBoQICQphC3UMMQ19DXgNdQ1wDWkNYQ1aDVINSw1DDTwNNA0tDSUNHQ0VDQ0NBQ38DPQM7AzgDNcMzwzGDL4MqwxLDKILvwq+CaYIiQd1BngFogQBBKADnQPwA1wE1ARMBbsFGAZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa+Bu4GOAeZBw4IkAgXCZkJCApWCnYFYgVMBTYFIAULBfcE5ATTBMUEugSyBKwEpwSkBKIEoASfBJ4EnQSbBJkElgSSBI0EhQR9BHQEawRiBFoEUQRIBEAEOAQxBCsEJQQfBBsEGAQVBBQEEwQTBBMEIgRDBG0ElgS1BMIEwgTDBMMEwwTDBMMEwwTDBMMEwwTDBMMEwwTEBL8EowRzBDoEAwTaA8sDxgPBA7wDtgOvA6cDnwOVA4sDfwNyA2UDWANKAz4DMgMnAx4DFQMNAwcDAAP7AvYC8QLsAucC4gLdAtgC0gLNAscCwQK8ArYCsQKsAqcCnwKWAo0CgwJ7AnQCbgJpAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJeAlICQQIrAg8C8QHRAbMBmQGIAXgBaAFYAUgBOAEoARgBCQH7AO8A5QDcANQAzgDJAMUAwwDCAMIAxADGAMoAzQDWAEABGAJGA7AEPwbZB2cJ0QoADOEMYQ1uDWcNXw1YDVANSA1BDTkNMg0sDSQNHA0UDQwNBA38DPQM7AzgDNgM0AzHDL8MtgyuDKUMbgzuCzALRQo8CSQIDAcFBh8FZATgA7MD8QNdBNUETQW7BRkGYAaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvgbvBjoHnQcTCJUIHQmeCQwKWAqEBW8FWAVBBSoFFAX+BOoE2QTKBL8EtgSwBKsEpwSlBKMEoQSgBJ8EnQSbBJgEkwSNBIUEfARzBGkEXgRUBEoEPwQ1BCwEIwQbBBQEDgQJBAUEAwQDBAQEBgQJBBcEOQRkBI8EsQTCBMMEwwTDBMMEwwTDBMMEwwTDBMQExATEBMQExATDBLAEhwRRBBsE7gPXA9MDzgPJA8MDvQO2A60DpAOZA44DgQN0A2cDWQNMA0ADNQMqAyEDGAMRAwoDBAP+AvgC8wLuAukC5ALfAtoC1QLQAssCxgLBArwCtwKzAqsCoQKWAosCgQJ4AnACagJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmQCXwJUAkUCMAIXAvsB3QHBAagBlwGHAXcBZwFYAUgBOQEqARsBDgECAfgA7wDoAOIA3QDYANQA0QDPAM8AzwDQANEA0wAJAbYBwgIWBJcFLQfBCDwKhQuDDCcNXQ1VDU4NRg0/DTcNMA0rDSMNGw0TDQsNAw37DPMM6wzhDNkM0AzIDL8MtwyuDKYMmAyPDH8MKwyQC78KyAm3CKYHnQaoBdcENAThA/YDXgTVBE0FuwUZBmAGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBr8G8AY9B6AHFwibCCIJowkQClsKkwV8BWUFTQU1BR0FBwXyBOAE0ATFBLwEtQSwBKwEqQSnBKUEowSiBKAEnQSaBJUEjgSGBH0EcgRnBFsETwRDBDcELAQhBBYEDQQEBP0D+AP0A/ID8wP1A/oDAAQNBC8EXASJBK0EwQTDBMMEwwTDBMMExATEBMQExATEBMQExATEBMQExAS5BJgEZwQyBAME5gPfA9sD1gPRA8sDxAO8A7MDqAOdA5ADgwN1A2gDWwNOA0IDNwMtAyQDGwMTAwwDBgMAA/oC9QLwAusC5gLiAt0C2ALUAs8CywLHAsMCvwK3AqwCoAKTAocCfAJyAmsCZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJkAl8CVgJIAjUCHgIFAukBzgG3AaUBlgGGAXcBaAFYAUoBOwEtASABFQELAQIB+wD1APAA6wDlAOEA3QDaANgA1gDUANQA5ABjAUsCgwP0BIQGFwiWCe8KDAzYDEANRA09DTUNLg0rDSMNGw0TDQsNAw36DPIM6gziDNkM0QzIDMAMtwyvDKYMmgyRDIgMfwx2DE8M3AskC0cKTQlDCDcHOQZVBZkEJwQVBF4E1QRNBbwFGQZgBo8GpAamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGqAa/BvIGPwekBxsInwgnCacJFApdCqIFiwVzBVkFQAUoBRAF+wToBNgEywTCBLsEtQSxBK4EqwSpBKgEpgSkBKEEnQSXBJEEiAR+BHIEZgRZBEsEPgQwBCMEFgQKBP8D9gPuA+gD4wPiA+QD6APvA/cDBAQmBFQEgwSpBL8EwwTEBMQExATEBMQExATEBMQExATEBMQExATFBMUEwASmBHsESQQZBPcD7APoA+MD3gPZA9IDygPBA7cDqwOeA5EDhAN2A2kDWwNPA0MDOQMvAyYDHQMVAw4DCAMCA/wC9wLyAu4C6QLlAuEC3QLZAtUC0gLOAsoCwgK3AqkCmwKNAoACdQJsAmcCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZAJgAlgCSwI6AiYCDgL0AdsBxAGzAaQBlQGGAXcBaAFZAUsBPQExAScBHQEVAQ4BCAEDAfwA9gDvAOkA5ADgANsA2ADVANQAIQHhAfoCUATPBV4H5ghQCogLeAwMDTMNLg0qDSINGg0SDQoNAg36DPIM6gzjDNoM0gzJDMEMuAywDKcMnAyTDIoMgQx4DG8MZgxaDA0MgQvACtkJ2gjRB80G3QUQBYEESgRrBNUETQW8BRkGYQaPBqQGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqgGvwbzBkEHpwcfCKQIKwmrCRYKXgqyBZoFgQVnBU0FMwUbBQQF8ATgBNMEyQTCBLwEtwS0BLEErwStBKsEqASlBKAEmwSUBIsEgARzBGYEWARJBDoEKgQcBA0EAAT0A+kD4APaA9UD1APXA9wD5QPvA/0DHgRNBH0EpQS9BMQExATEBMQExATEBMQExATEBMUExQTFBMUExQTFBMQEsgSNBF4ELwQJBPgD9APwA+wD5gPgA9gDzwPFA7kDrQOgA5IDhAN2A2kDXANQA0QDOgMwAycDHgMXAxADCQMDA/4C+gL1AvEC7QLqAuYC4wLgAt0C2gLWAs0CwQKyAqICkgKDAncCbQJnAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJmAmUCYQJZAk4CPwIsAhcC/wHnAdIBwQGxAaIBkwGFAXYBaAFaAU0BQgE3AS4BJgEfARoBFAENAQUB/QD1AO4A6ADhANsA1gDTAPAAgAFyAq8DHQWmBjIIqgn4CgcMyQwjDSENGQ0RDQkNAQ35DPEM6QzjDNsM0gzKDMEMuQywDKgMngyVDIwMgwx6DHEMaAxfDFEMSAwsDMkLKAtYCmkJZghmB3EGlAXsBJUEkATYBE0FvAUZBmEGjwakBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgamBqYGpgaoBsAG9AZCB6kHIginCC8JrgkYCl4KwwWqBZAFdQVaBUAFJgUPBfsE6QTcBNIEygTEBL8EuwS4BLUEswSwBK4EqgSlBJ8EmASOBIMEdgRnBFgERwQ3BCYEFgQHBPgD6wPfA9YDzgPJA8gDzAPTA90D6QP4AxcERwR4BKEEuwTEBMQExATEBMQExQTFBMUExQTFBMUExQTFBMUExQTFBLsEnARyBEQEHQQFBAAE/QP5A/MD7QPmA90D0wPHA7oDrQOgA5IDhAN2A2gDXANQA0QDOgMwAygDHwMYAxEDCwMGAwED/QL5AvYC8gLvAu0C6gLnAuUC4QLYAssCuwKpApgChwJ5Am4CZwJmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZgJlAmUCZQJlAmECWwJRAkQCMwIfAgkC8wHeAc0BvgGvAaABkgGEAXYBaAFcAVABRgE+ATYBLwEqASQBHAETAQoBAQH4AO8A5wDfANgA0wDVADIB+wEZA3QE8gV+B/4IYgqMC2wM8gwRDQkNAQ34DPAM6AzkDNwM0wzLDMIMugyxDKkMnwyXDI4MhQx8DHMMagxhDFQMSwxCDDkMLwz4C3wLxArsCfwIAQgIBx8GYwXwBM0E7wRMBbsFGQZhBo8GpAakBqQGpQalBqUGpQamBqYGpgamBqYGpwanBqcGpwanBqgGqAbABvQGRAerByQIqQgwCa8JGApcCtQFuwWgBYQFaAVNBTMFGwUGBfQE5wTcBNQEzQTIBMQEwAS9BLoEuAS0BLAEqwSlBJ0EkwSHBHkEaQRZBEgENgQkBBMEAgTzA+QD2APOA8YDwQPAA8QDzAPXA+UD9QMSBEEEcwSdBLkExATFBMUExQTFBMUExQTFBMUExQTFBMUExQTFBMYExgTBBKkEhARYBDAEFQQMBAkEBQQABPoD8wPqA+AD1APIA7oDrQOfA5ADggN0A2cDWwNPA0UDOwMxAykDIQMaAxQDDwMKAwYDAgP/AvwC+QL3AvQC8gLwAuwC4wLVAsQCsAKdAosCewJvAmsCagJqAmoCaQJpAmgCaAJnAmcCZgJmAmUCZQJlAmQCZAJiAlwCVAJIAjkCJwITAv0B6QHYAckBugGsAZ4BkAGCAXUBaQFeAVQBSwFEAT0BOAEyASkBIAEWAQsBAQH3AO0A5ADcANUA0QD6AJcBkgLUA0UFzAZNCLgJ9wr5C6sM+wz4DPAM6AzlDNwM1AzLDMMMugyyDKkMoQyZDJAMhwx+DHUMbAxjDFcMTgxFDDwMMwwqDCAMDgy2CycLaQqKCZgIoAewBuYFXgUcBRwFVgW7BRkGYAaPBpEGlAaXBpkGnAaeBqAGogalBqcGqQasBq4GsQazBrYGuAa7Br4GwAb1BkQHrAclCKoIMQmuCRYKWQrmBcwFsAWUBXgFXAVBBSkFEwUBBfME6ATfBNgE0gTOBMoExwTDBMAEvAS4BLIEqwSjBJgEjAR9BG0EXARKBDcEJQQSBAEE8QPiA9QDygPBA7wDuwO/A8gD1APjA/QDDwQ9BG8EmgS3BMQExQTFBMUExQTFBMUExQTFBMYExgTGBMYExgTGBMYExQS0BJMEbAREBCUEGAQVBBEEDQQHBAAE9wPtA+ED1APHA7kDqwOdA44DgANzA2YDWwNPA0UDPAMzAysDJAMdAxgDFAMQAwwDCQMGAwMDAQP/Av0C+wL3Au4C3wLMArcCogKOAn0CdQJ1AnQCcwJyAnECcAJuAm0CbAJqAmkCZwJmAmUCZAJjAmICYQJeAlcCTAI/Ai4CGwIHAvMB4wHTAcUBtgGpAZsBjQGAAXQBaQFgAVcBUAFKAUQBPgE1ASsBIAEVAQoB/wD0AOoA4ADZANQA3ABIARwCQAOYBBAGkAcFCVgKdgtODM0M5wzlDN0M1AzMDMMMuwyyDKoMoQyaDJIMiQyADHcMbgxlDFwMUQxIDD8MNgwtDCMMGgwMDAMM3Qt0C9QKCwonCTMIRgd0BtgFewVdBXYFvQUYBmAGZwZuBnUGfAaDBooGkAaWBpwGogapBq8Gtga8BsMGygbSBtkG4AbnBu4G9QZEB6sHJQipCC8JqwkSClQK9wXdBcEFpQWIBWwFUQU4BSIFDwUBBfUE7ATlBN8E2QTVBNEEzgTKBMYEwQS7BLMEqgSfBJIEgwRzBGEETgQ7BCgEFQQDBPID4wPVA8oDwQO8A7sDvwPIA9QD4wP1Aw0EOQRqBJYEtATDBMUExQTFBMUExgTGBMYExgTGBMYExgTGBMYExgTGBMYEvAShBH0EVwQ3BCQEIQQdBBkEEwQMBAQE+QPuA+ED0wPGA7cDqQOaA4wDfwNyA2YDWwNQA0cDPgM2Ay8DKAMjAx4DGgMXAxQDEQMOAwwDCgMIAwYDAgP4AugC1AK+AqcCkgKHAoYChAKDAoECfwJ9AnoCeAJ2AnMCcAJuAmsCaQJnAmUCYwJhAmACXgJZAlACRAI1AiMCEAL8AewB3QHOAcABsgGkAZcBiQF+AXMBaQFhAVoBUwFOAUgBPwE1ASkBHgESAQcB+wDxAOcA3wDaANgADwG1AbMC8QNaBdUGTgiwCeYK4AuPDNkM1QzNDMQMvAyzDKsMogycDJQMiwyCDHkMcAxnDF4MVAxLDEIMOQwwDCYMHQwQDAcM/Qv0C+gLqgstC3kKqwnJCN8HBgdaBucFrQWqBdEFGAYkBjEGPgZLBlgGZAZxBn0GiQaUBp8Gqga2BsMGzwbcBukG9gYEBxEHHgcrBzcHQweqByMIpggrCaYJDApNCggG7gXSBbUFmAV8BWEFSAUyBR8FEAUEBfoE8wTsBOcE4gTeBNoE1QTRBMsExQS9BLQEqASbBIsEegRoBFUEQQQuBBsECAT3A+cD2QPOA8UDwAO+A8IDywPXA+YD+AMOBDYEZgSSBLIEwwTGBMYExgTGBMYExgTGBMYExgTGBMYExgTGBMcExwTHBMIErQSNBGkESQQyBCwEKQQlBB8EGAQPBAUE+QPsA98D0QPDA7QDpgOYA4oDfQNxA2YDXANSA0kDQQM6AzQDLgMqAyYDIgMfAx0DGgMYAxYDFAMSAw8DBAPzAt0CxQKsAqACngKcApkClwKUApECjQKKAoYCggJ+AnoCdgJyAm4CawJoAmUCYgJgAl0CWgJUAkgCOgIpAhYCAwLyAeMB1AHGAbgBqgGdAY8BhAF5AW8BZwFgAVkBVAFOAUUBOwEwASUBGQEOAQMB+QDvAOgA4wDgAO8AYwE5AlkDrgQfBpcHAwlQCmELMAyrDMUMvAy0DKsMowyeDJUMjQyEDHsMcgxpDGAMVwxODEUMPAwzDCkMIAwXDAsMAQz4C+4L5QvbC8ULawvfCikKVgl0CJoH4wZeBg8G8AX6BdcF3gXxBQUGGAYsBkAGUwZmBngGiAaZBqsGvQbQBuQG+AYMByAHNAdIB1wHcAeDB5YHqAcfCKEIJAmeCQMKQwoXBv0F4gXFBakFjAVxBVgFQgUvBR8FEwUJBQEF+wT1BPAE7ATnBOME3gTZBNIEygTABLQEpgSWBIUEcgReBEsENwQjBBAE/wPvA+ED1QPMA8YDxQPIA9AD3APrA/wDEAQ1BGMEjgSvBMEExgTGBMYExgTGBMYExgTGBMYExwTHBMcExwTHBMcExwTGBLYEmwR6BFoEQQQ3BDQELwQqBCMEGgQQBAQE9wPpA9sDzQO+A7ADogOVA4gDfANxA2cDXQNUA0wDRQM/AzoDNQMxAy4DKwMpAyYDJQMjAyEDHwMcAxED/wLnAs0CvwK9AroCtwKzArACrAKoAqMCngKZApQCjgKIAoMCfQJ4AnMCbwJqAmYCYgJdAlgCUwJLAjwCKwIYAgUC9QHlAdYByAG6AawBngGRAYUBegFxAWgBYQFaAVUBTgFGAT0BMwEoAR4BFAEKAQEB+ADyAO0A6wDtACsB1QHSAg0EcAXjBk4IoQnMCrwLYgyvDKwMpAygDJcMjwyGDH0MdAxrDGIMWQxRDEgMPww2DCwMIwwaDA8MBQz8C/IL6QvfC9YLyAu+C5YLLguVCtgJAwkrCHIH4AZ8BkUG5AWoBZcFrQXHBeIF/QUXBjEGSgZjBnoGkQapBsIG3Ab3BhIHLgdJB2UHgAecB7cH0QfqBwMIGgiaCBwJlAn3CTYKJQYLBvAF1AW4BZ0FggVpBVMFPwUwBSMFGQURBQoFBAX/BPsE9wTyBO4E6AThBNkEzwTCBLQEpASSBH4EagRWBEIELgQbBAkE+QPqA94D1QPPA80D0QPYA+MD8gMCBBQENARgBIsErATABMYExgTGBMYExgTHBMcExwTHBMcExwTHBMcExwTHBMcExwS+BKcEiQRqBFAEQgQ+BDoENAQtBCQEGgQOBAAE8wPlA9YDyAO5A6sDngOSA4YDewNxA2gDXwNXA1ADSgNFA0ADPAM5AzcDNQMzAzIDMAMvAy4DKwMfAwwD8wLkAuEC3gLaAtcC0gLOAskCwwK9ArcCsQKqAqMCmwKUAo0ChgJ/AnkCcgJsAmUCXwJYAlECSQI9AisCGAIEAvQB5AHVAcYBuAGqAZsBjgGCAXcBbQFlAV0BVgFRAUsBQwE7ATIBKQEgARgBEAEIAQIB/AD5APgA+gAOAYcBXgJ6A8MEJgaQB+0IKgo3CwMMfwygDJkMkAyIDH8MdgxtDGQMWwxUDEsMQgw5DDAMJgwdDBQMCQwADPYL7QvjC9oL0AvDC7kLsAukC2YL7gpLCoYJvQgDCGcH8gZdBuYFlAVpBWoFigWrBcwF7AUMBiwGSgZnBoUGowbDBuQGBgcoB0sHbgeRB7QH1gf4BxkIOQhYCHYIkggSCYgJ6AkmCjIGGQb/BeMFyAWtBZMFegVkBVAFQQU0BSoFIQUaBRUFEAUMBQgFBAX/BPkE8gTqBOAE0wTEBLMEoQSNBHkEZARPBDsEKAQWBAUE9gPqA+ED2gPYA9sD4gPsA/oDCQQaBDYEXwSIBKoEvgTGBMcExwTHBMcExwTHBMcExwTHBMcExwTHBMgEyATIBMgEwwSxBJcEegRfBE4ESAREBD4ENgQuBCMEFgQJBPsD7QPeA9ADwgO0A6cDmwOPA4UDewNyA2kDYgNbA1UDTwNLA0cDRANCA0EDQAM/Az4DPQM8AzoDLgMZAwwDCQMGAwID/gL5AvQC7gLoAuIC2wLTAssCwwK7ArICqQKgApcCjgKGAn0CdAJqAmECVwJNAkMCOAIoAhQCAALvAeAB0AHBAbMBpAGVAYcBewFwAWYBXQFVAU8BSQFDATwBNQEuAScBIQEbARUBEAELAQgBBgEGAQkBDgFRAfkB7gIdBHAF0wY0CH8JowqTCzoMigyKDIEMeAxvDGYMXQxXDE4MRQw8DDMMKQwgDBcMDQwEDPoL8QvnC94L1QvIC74LtQurC6ELlwuBCywLqQoBCkYJkAjuBzcHkgYIBp4FWgU/BVEFdgWcBcIF5wUMBi8GUgZ0BpkGvwbmBg4HNwdhB4oHtAfeBwcILwhWCHwIoQjDCOUIBQl5CdcJEwo+BiYGDQbyBdgFvQWkBYwFdgViBVIFRQU7BTIFLAUmBSIFHgUaBRYFEgUMBQUF/QTyBOUE1gTFBLIEngSJBHQEXwRKBDcEJAQTBAQE+APuA+cD5QPnA+0D9wMDBBEEIQQ5BF4EhgSnBL0ExgTHBMcExwTHBMcExwTHBMcEyATIBMgEyATIBMgEyATIBMYEuASiBIcEbQRaBFEETQRHBD8ENgQrBB4EEQQDBPQD5gPYA8oDvAOvA6MDmAOOA4QDewNzA2sDZQNfA1kDVQNSA08DTgNNA0wDTANMA0wDTANKAz0DMwMxAy0DKgMlAyEDGwMWAw8DCAMBA/kC8QLoAt4C1QLLAsACtgKrAqAClAKJAn0CcAJjAlcCSQI8Ai4CIAIOAvkB6AHZAckBugGqAZsBjAF+AXEBZgFbAVIBSgFDAT0BOAEyAS0BJwEjAR8BHAEZARYBFAETARMBFQEYAR0BNAGpAXUChQPCBBoGeQfPCAYKDAvVC1QMegxxDGgMXwxZDFEMSAw/DDYMLAwjDBoMEQwIDP4L9QvrC+IL2QvPC8MLuguwC6YLnAuTC4kLewtWC/cKawrDCRUJUAiVB+YGSgbLBW0FNgUqBUkFcgWaBcMF6wUTBjkGYQaKBrUG4QYPBz0HbAebB8oH+QcoCFUIgQisCNUI/AgiCUUJaAnECf4JSgYzBhsGAgboBc4FtQWeBYgFdQVlBVgFTQVFBT4FOQU1BTEFLgUqBSYFIQUaBREFBwX5BOoE2ATFBLAEmwSGBHAEWwRHBDUEIwQUBAcE/QP2A/MD9QP6AwMEDgQbBCoEPQRfBIQEpQS7BMYExwTHBMcExwTIBMgEyATIBMgEyATIBMgEyATHBMcExgTFBLsEqASRBHkEZQRaBFUETwRHBD4EMwQmBBgECgT7A+0D3gPQA8MDtwOrA6ADlgONA4QDfAN1A24DaANjA14DWwNZA1gDWANYA1kDWgNaA1sDWQNUA1MDUQNOA0kDRQNAAzoDNAMtAyUDHQMVAwwDAgP4Au0C4gLXAswCvwKyAqMClQKFAnYCZgJVAkUCNAIjAhMCAwLwAd8BzwG/Aa8BoAGQAYABcgFkAVgBTgFEATwBNQEvASoBJQEhAR4BHAEbARsBGwEbARwBHgEgASMBJwEtATQBcgERAv0CIARoBcAGEwhTCXAKWgsDDFwMYQxZDFQMSwxCDDkMLwwmDB0MFAwMDAIM+QvwC+YL3QvTC8gLvgu1C6sLoQuYC44LgQt3C20LYQsrC78KLwqACccICghTB6oGGAajBVMFKQUqBVAFegWkBc4F9wUhBksGdwamBtUGBwc5B2sHngfRBwQINghmCJYIxAjwCBoJQQlnCYwJrwnoCVcGQQYpBhEG+AXgBcgFsQWcBYgFeAVrBWAFWAVRBUwFSQVFBUIFPwU7BTYFMAUnBR0FDwX/BO0E2QTEBK8EmQSDBG4EWgRGBDUEJQQYBA4EBwQEBAQECQQQBBoEJgQzBEMEYASDBKMEuQTFBMgEyATIBMgEyATIBMgEyATIBMgExwTGBMUExATDBMEEwAS6BKsEmASDBHAEYwRdBFYETgRFBDkELAQeBBAEAQTzA+QD1wPJA70DsgOnA50DlAOMA4QDfQN3A3EDbANnA2QDYwNiA2MDZANlA2cDaANqA2sDawNqA2gDZANgA1sDVgNQA0kDQgM7AzMDKgMgAxYDDAMBA/YC6gLeAtACwAKwAp8CjQJ6AmcCUwJAAi0CGgIHAvUB5QHUAcQBswGjAZMBgwFzAWMBVgFJAT4BNAEsASQBHgEaARYBFAETARQBFgEZARwBIAEjASgBLAExATYBPAFDAVcBxAGHAooDuAT/BVAHmAjGCcwKmgsgDFcMTgxFDDwMMgwpDCAMFwwQDAYM/Qv0C+oL4QvXC84Lwwu6C7ALpgucC5MLiQt8C3ILaAtfC1ULQgv8CoQK7glDCYwI1AckB4MG/gWWBVAFMQU8BWQFjQW3BeEFCwY2BmMGkwbEBvYGKgdeB5IHxwf6By4IYAiQCL8I7AgWCT4JZQmJCawJzwlkBk8GOAYhBgoG8gXbBcUFsAWdBYwFfgV0BWsFZQVhBV0FWwVYBVUFUgVNBUcFPwU0BSYFFQUDBe4E2QTEBK0ElwSCBG0EWgRIBDgEKwQgBBkEFQQVBBgEHgQnBDEEPQRKBGMEgwShBLgExQTIBMgEyATIBMgEyATHBMcExgTGBMUEwwTCBMAEvgS8BLoEtwSsBJwEigR5BGwEZARdBFUESwQ/BDIEIwQVBAYE+APqA9wDzwPDA7gDrgOkA5wDlAOMA4UDfwN5A3QDbwNtA2wDbANtA28DcQNzA3YDeAN5A3oDegN4A3QDcANrA2UDYANZA1IDSgNCAzkDMAMmAxsDEQMFA/kC7ALdAs0CugKmApICfAJnAlECOwIlAhAC/AHqAdgByAG3AaYBlQGFAXQBYwFUAUUBOAEtASIBGgESAQwBBwEFAQUBBgEKAQ8BFQEcASMBKQEwATcBPgFEAUoBUAFXAY4BIAL8Ag4ERAWNBtcHEwkvCiALzgswDD8MNgwsDCMMGgwSDAsMAQz4C+4L5QvbC9ILyAu/C7ULqwuhC5gLjguCC3gLbgtkC1oLUAtGCzgLGwvKCk8KtwkMCVkIpwcCB24G8gWTBVcFQQVVBXwFpAXNBfYFIQZPBn4GsAbiBhYHSgd+B7IH5gcZCEsIfAiqCNcIAQkoCU0JcQmTCbQJcQZeBkgGMgYcBgUG7wXZBcUFsgWhBZMFiAWABXoFdgVzBXEFbwVtBWoFZQVfBVcFTAU+BSwFGgUFBfAE2QTDBK0ElwSCBG4EXARMBD4EMwQrBCcEJgQpBC4ENQQ+BEgEVARoBIQEoAS2BMQEyATIBMgExwTHBMcExgTFBMQEwwTBBL8EvQS7BLkEtwS0BLEEqgSeBI8EgQR0BGsEZARbBFEERQQ3BCgEGgQLBPwD7gPhA9QDyAO+A7QDqgOiA5oDkwOMA4YDgAN7A3cDdAN0A3QDdgN5A3wDfwOCA4UDhwOIA4gDhwODA38DeQN0A24DZwNgA1kDUQNIAz4DNAMqAx8DEwMHA/oC6gLXAsMCrQKWAn4CZgJNAjUCHQIGAvAB3QHLAboBqQGYAYcBdQFkAVMBQwE0ASYBGgEQAQYB/gD4APQA8wD0APgA/gAHARABGgEkAS4BNwFAAUgBUAFWAVwBYQFwAc8BgAJyA5EEzQUVB1kIhQmJClsL6wsrDCYMHQwUDA8MBQz8C/IL6QvfC9YLzAvEC7oLsAumC50LkwuJC34LdAtqC2ALVgtMC0ILNQsrCyAL9gqaChoKfAnWCCoIgQfjBlcG5AWPBV0FUAVqBZAFuAXhBQwGOQZpBpoGzAYABzQHaAecB9AHAwg1CGUIlAjACOoIEAk1CVcJeAmYCYEGbgZZBkQGLwYZBgMG7gXaBcgFtwWpBZ4FlgWQBYwFigWIBYYFhQWCBX4FeAVwBWUFVgVFBTEFHQUHBfAE2QTDBK0ElwSDBHEEYARSBEcEPwQ6BDkEOgQ+BEQESwRUBF4EbgSHBKAEtATBBMYExgTGBMYExQTFBMQEwwTCBMAEvgS8BLkEtgS0BLEErwSsBKgEnwSSBIYEewRxBGkEYARWBEoEPAQtBB4EDwQABPID5QPYA80DwgO5A7ADqAOgA5kDkwONA4cDgQN9A3sDewN8A34DgQOFA4kDjQORA5MDlQOVA5QDkAOMA4YDgQN7A3QDbQNmA10DVANLA0EDNgMrAyADFAMGA/QC4QLKArICmQJ+AmMCSAItAhQC+wHkAc8BvQGsAZoBiQF3AWUBUwFCATEBIgEUAQcB/ADyAOoA5ADgAOAA4wDpAPIA/QAJARYBIwEwATwBRwFRAVkBXwFlAWkBbgGWARkC5QLpAxQFUwaSB8cI4QnRCokL+gsXDBIMCQwADPYL7QvjC9oL0AvIC78LtQurC6ILmAuOC4QLegtwC2YLXAtSC0gLOwsxCycLHQsTCwULzgpmCuQJSwmmCP4HWwfCBkAG1gWKBWAFWwV7BaEFygX1BSIGUQaCBrUG6AYcB1EHhQe5B+wHHQhOCHwIqAjRCPcIGwk8CVwJewmSBn8GbAZYBkMGLgYZBgUG8QXfBc4FvwW0BawFpwWkBaEFoAWfBZ0FmwWXBZEFiQV+BW8FXQVKBTQFHgUHBfAE2QTDBK0EmQSGBHUEZwRbBFMETgRMBEwETwRTBFoEYQRqBHYEigSgBLIEvwTEBMUExQTEBMQEwwTCBMEEvwS9BLsEuAS2BLMEsAStBKsEpwSkBJ0ElASLBIAEdwRvBGUEWgROBEAEMQQhBBIEBAT2A+kD3APRA8cDvQO0A60DpQOeA5gDkgOMA4cDggOAA4ADggOFA4kDjQOSA5YDmgOeA6ADoAOfA5sDlwORA4wDhgN/A3gDcANoA18DVQNLA0EDNQMqAx0DDwP9AugC0AK2ApoCfQJgAkMCJgIKAu8B1wHBAa4BnQGMAXoBZwFVAUMBMAEfAQ8BAQH0AOgA3wDWANAAzADNANEA2QDkAPIAAQERASABLwE+AUsBVgFfAWYBagFuAXIBeQHIAWoCTQNcBIoFxgYACCoJNAoPC60LAQwEDPoL8QvnC94L1AvLC8QLuguwC6YLnQuTC4kLfwt1C2sLYQtYC04LRAs3Cy0LIwsZCw8LBQv7CuMKoQo4CrIJGgl3CNAHNAemBioGyAWEBWIFZgWKBbIF3AUKBjkGagacBtAGBAc4B2wHoAfTBwQINAhjCI4ItwjcCP8IIAk/CV0JpQaTBoEGbQZZBkUGMAYcBgkG9wXlBdcFzAXEBb8FuwW5BbgFtwW2BbQFsQWrBaMFlwWIBXYFYgVNBTYFHwUIBfAE2gTEBK8EnASLBHwEcARnBGIEXwRfBGAEZARpBG8EdgR/BI8EoQSxBLwEwgTDBMMEwwTDBMIEwQTABL4EvAS5BLYEswSwBK0EqgSnBKUEogSbBJUEjQSFBHwEcwRqBF8EUgRDBDQEJQQVBAcE+QPsA98D1APKA8EDuAOxA6kDowOcA5YDkQOLA4cDhQOFA4cDigOPA5QDmQOeA6IDpgOoA6kDqAOkA58DmgOUA44DhwOAA3gDcANnA10DUwNIAz0DMQMlAxYDAwPsAtMCtwKaAnsCWwI8Ah0CAALkAcoBtAGgAY8BfQFrAVgBRQEyAR8BDgH+AO8A4QDVAMsAwwC8ALgAugDAAMkA1gDmAPcACQEbASwBPQFLAVgBYgFoAWwBcAFyAXQBjwEAAroCrAPGBPkFNQdpCIcJgwpDC8ML9AvrC+IL2AvPC8kLvwu1C6sLoguYC44LhAt7C3ELZwtdC1MLSQs/CzQLKgsfCxULCwsBC/QK6QrfCsIKeAoJCoEJ5ghHCKgHEQeIBhMGuAV+BWUFcgWZBcMF8AUgBlAGgwa2BuoGHgdSB4YHuQfqBxoISAhzCJwIwQjjCAMJIQk+CboGqQaXBoQGcQZdBkkGNQYiBg8G/gXvBeQF3QXXBdQF0gXRBdEF0AXOBcoFxQW9BbEFogWPBXsFZQVOBTcFHwUIBfAE2gTFBLIEoASRBIUEfAR2BHMEcQRyBHUEeQR+BIQEiwSXBKUEsgS7BMEEwwTDBMMEwwTDBMIEwAS+BLsEuQS1BLIErwSrBKgEpQSjBKAEmwSWBI4EhwSABHcEbQRiBFUERgQ2BCcEGAQJBPsD7gPiA9cDzQPDA7sDswOsA6YDnwOZA5QDjgOJA4gDiAOKA44DkgOYA50DogOnA6sDrgOvA60DqgOkA58DmQOTA4wDhQN9A3QDawNhA1cDTANBAzUDKAMZAwUD7gLTArYClwJ3AlYCNQIUAvUB2AG+AaYBkwGBAW8BXAFJATYBIgEPAf0A7QDdANAAwwC5ALAAqQCmAKgArgC5AMgA2QDsAAABEwEmATgBSAFVAV8BZgFqAW0BbgFvAXABqwE5AgkDDAQwBWcGowfNCNkJvApmC8kL3AvTC8sLxAu6C7ALpwudC5MLiQuBC3cLbQtjC1kLTwtFCzoLMAsmCxwLEgsHC/0K8ArmCtwK0QrHCqAKTQrXCU4JuAgbCH8H7QZpBv0FrAV6BWoFgAWqBdcFBgY3BmkGnQbQBgUHOQdsB58H0Af/By0IWAiACKUIxgjlCAMJHwnSBsIGsAadBooGdgZjBk8GPAYpBhgGCQb+BfYF8QXuBewF6wXqBekF6AXkBd8F1gXLBbsFqAWUBX4FZwVPBTcFHwUHBfEE3ATIBLYEpwSaBJEEigSGBIUEhQSGBIkEjgSTBJkEoQSsBLYEvQTCBMQExQTGBMYExQTEBMIEwAS9BLoEtgSzBK8EqwSoBKUEowSeBJsElgSQBIoEgwR6BHAEZARXBEgEOAQpBBkECwT9A+8D4wPYA84DxQO8A7UDrgOnA6EDmwOVA48DigOIA4kDiwOPA5MDmQOeA6QDqQOtA68DsAOvA6sDpgOgA5oDkwONA4UDfQN1A2sDYQNXA0wDQAM0AycDGAMEA+sC0AKyApICcAJOAiwCCwLqAc0BsQGZAYYBdAFhAU4BOwEnARMBAAHuAN0AzQC/ALMAqACfAJgAlACXAJ4AqgC5AMsA3wD0AAkBHAEvAT8BTQFYAV4BYgFkAWUBZQFlAXEBzgF3AlwDbQSaBc4GAAggCR4K7Qp+C8ULyQu/C7ULqwuiC5gLjguFC30LcwtpC18LVQtLC0ELNwssCyILGAsOCwQL+grtCuMK2QrOCsQKugqpCngKIAqqCSAJiQjuB1YHygZQBusFogV5BXQFkwXABe8FHwZRBoQGuAbsBiAHUweGB7cH5gcTCD4IZgiKCKsIygjnCAIJ7gbdBssGuQalBpIGfgZqBlcGRAYzBiQGGAYQBgsGCAYGBgUGBAYDBgEG/gX4BfAF5AXUBcEFrAWWBX4FZgVOBTYFHgUHBfIE3gTMBLwErwSlBJ8EmgSYBJcEmASbBJ4EowSoBK4EtgS9BMMExgTJBMoEywTLBMoEyATGBMQEwAS9BLkEtQSxBK0EqQSmBKMEoAScBJgEkwSNBIUEfARyBGYEWARJBDkEKgQaBAsE/QPwA+QD2APOA8UDvQO1A64DpwOgA5oDlAOOA4kDhwOHA4oDjQOSA5cDnQOiA6cDqwOtA64DrAOoA6MDnQOXA5ADiQOBA3kDcANnA10DUgNHAzsDLwMiAxID/QLlAskCqgKJAmcCRQIiAgAC4AHBAaYBjgF5AWcBVQFBAS4BGgEGAfIA4ADOAL8AsQCkAJkAkACIAIUAhwCPAJoAqgC8ANEA5gD7AA8BIQEyAUABSgFRAVUBVgFXAVcBVgFUAXwB+AG7Aq8DyAT3BSwHWQhuCVwKGAuQC7oLsAunC50LkwuJC4ILeAtuC2QLWwtRC0cLPQszCykLHwsUCwoLAAv0CuoK4ArVCssKwQq2CqkKngqNClQK9gl8Ce0IWQjDBzIHrAY5Bt0FngWABYQFqQXYBQkGOwZuBqEG1QYJBzwHbgefB84H+wcmCE0IcQiRCLAIzAjnCAsH+wbpBtYGwwavBpsGiAZ0BmIGUAZABjUGLQYnBiQGIgYgBh8GHgYcBhgGEgYJBv0F7QXaBcUFrgWXBX8FZgVOBTYFHwUJBfUE4wTTBMUEuwS0BK8ErASrBKsErQSwBLQEuAS9BMIExwTLBM0EzwTRBNEE0QTRBM8EzATJBMYEwgS9BLkEtASwBKwEqQSnBKQEoASbBJYEjwSHBH4EcwRnBFkESQQ5BCoEGgQLBP0D7wPjA9gDzgPEA7wDtAOtA6YDoAOZA5MDjQOIA4UDhQOHA4oDjgOTA5gDnQOiA6UDpwOoA6YDogOcA5YDjwOIA4EDeQNxA2gDXwNUA0oDPgMyAyYDGQMJA/QC2wK/AqECgAJeAjsCGQL3AdYBuAGcAYQBcAFdAUoBNwEjAQ8B+wDnANQAwwCzAKUAmACNAIQAfAB5AHsAggCNAJwArgDCANcA6wD/ABEBIQEvATkBQAFDAUUBRQFFAUQBQgFGAZABJwL8AgAEIwVWBokHrwi5CZIKNAuSC6ILmAuOC4ULfgt0C2oLYAtWC0wLQgs5Cy8LJQsbCxELBwv8CvEK5wrcCtIKyAq9CrMKpgqcCpEKhwpvCi4KxwlNCcIILwicBw8HjwYlBtMFnwWKBZcFwgXyBSQGVwaKBr4G8QYkB1YHhge1B+IHDAgzCFcIdwiVCLIIzQgrBxoHCAf2BuMGzwa7BqgGlAaCBnAGYAZUBkwGRgZCBj8GPQY8BjoGNwYzBiwGIwYXBgYG8wXeBcgFsAWYBYAFaAVQBTkFIwUPBfwE7ATfBNUEzQTHBMMEwQTABMEEwwTFBMgEzATPBNIE1ATWBNcE2ATZBNkE2ATWBNME0ATNBMgExAS/BLsEtgSzBLAErQSpBKUEnwSZBJIEiQR/BHMEZgRYBEgEOAQoBBgECQT7A+0D4QPWA8wDwwO7A7MDrAOlA58DmQOSA4wDhgOEA4MDhAOHA4oDjgOTA5cDmgOdA58DnwOcA5gDkgOLA4UDfgN3A28DZgNeA1QDSgM/AzQDKAMbAw4D/gLpAtACtQKWAnYCVQIzAhEC7wHPAbEBlQF9AWgBVgFDAS8BGwEHAfMA3wDMALsAqwCdAJAAhQB7AHMAcABxAHgAggCQAKIAtQDIANwA7gAAAQ8BHAEmASwBMAExATIBMgExATABLgFEAawBXAJEA1UEgAW3BuQH/AjyCboKRwuLC4oLhAt6C3ALZgtcC1ILSAs+CzYLKwshCxcLDQsDC/kK7grkCtkKzwrFCroKrgqjCpkKjgqECnkKbwpMCgUKngkhCZcIBQh0B+8GeAYXBs4FowWYBawF2wUMBj4GcQakBtcGCQc7B2sHmQfGB+8HFgg6CFsIeQiWCLIISwc7BykHFwcEB/EG3QbKBrcGpAaSBoMGdgZtBmcGYgZfBlwGWgZXBlQGTwZIBj4GMQYhBg0G+AXiBcsFswWbBYMFbAVVBT8FKwUZBQkF+wTxBOgE4gTdBNoE1wTWBNYE1wTYBNoE3ATdBN4E3gTfBOAE4ATgBN8E3QTbBNgE1ATQBMwExwTDBL8EuwS4BLQErwSqBKQEnQSUBIoEfwRzBGUEVgRGBDUEJAQUBAUE9wPqA94D0wPKA8EDuQOyA6sDpQOeA5gDkgOLA4UDggOBA4EDgwOFA4gDiwOOA5EDkwOTA5MDkAOLA4QDfgN3A3EDaQNiA1oDUQNIAz4DMwMnAxsDDwMBA/EC3ALEAqkCjAJsAkwCKgIJAugByQGrAZABeAFjAVEBPQEqARYBAQHtANkAxgC1AKUAlwCKAH4AdQBtAGkAagBvAHkAhgCWAKgAugDMAN0A7gD8AAgBEgEYARsBHQEdAR0BHQEcARsBGgFNAdIBmQKTA68E2wULBzEIPwkmCtsKUQt/C3YLbAtiC1gLTgtECzwLMgsoCx4LEwsJC/8K9QrrCuAK1grMCsEKtwqrCqEKlgqMCoEKdgpsCl8KVAosCt8JdQn2CGoI3QdUB9QGZQYMBswFqwWnBcIF8gUkBlYGiAa7BuwGHQdNB3oHpgfQB/cHGgg8CFsIeQiWCGwHXQdMBzoHJwcUBwEH7gbbBskGtwanBpsGkQaKBoQGgAZ9BnoGdgZyBmwGZAZaBk0GPAYoBhMG/QXnBc8FuAWgBYkFcwVeBUoFOAUoBRoFDwUGBf8E+QT0BPAE7QTrBOoE6QTpBOkE6ATnBOcE5wToBOgE5wTmBOQE4gTgBNwE2QTVBNEEzQTIBMQEwAS8BLcEsASpBKAElwSMBH8EcgRjBFMEQgQxBCAEEAQABPID5gPaA9ADxwO+A7cDsAOqA6QDngOYA5EDigOEA4EDfgN+A34DfwOBA4MDhAOGA4YDhgOEA4EDewN1A24DaANhA1oDUgNLA0IDOQMvAyUDGQMNAwED8wLjAs8CtwKdAoACYgJCAiICAgLiAcQBpwGMAXQBYAFNAToBJgERAf0A6ADVAMIAsQChAJIAhQB6AHAAaABkAGQAaQBxAHwAiwCbAKsAvADMANoA6ADzAPwAAQEEAQYBBwEIAQgBCAEHAQcBEAFjAQIC2wLfAwAFLwZdB3sIfQlXCvcKVQtnC14LVAtKC0ALOAsuCyQLGgsQCwYL+wryCucK3QrTCsgKvgq0CqgKngqTCokKfgp0CmcKXApRCkcKOgoLCrkJSQnLCEQIugc1B7wGVAYEBs4FtAW3BdcFCAY6BmsGnQbNBv0GLAdZB4UHrgfVB/kHGwg8CFsIeQiPB38HbwdeB0wHOgcnBxQHAgfvBt0GzQbBBrYGrgaoBqMGnwaaBpYGkAaKBoEGdgZpBlgGRAYvBhoGAwbtBdYFvwWpBZMFfgVrBVkFSQU8BTAFJwUeBRcFEAUKBQUFAQX9BPoE+AT2BPME8QTwBO8E7gTuBO4E7QTrBOkE5wTkBOEE3gTaBNcE0wTOBMoExAS+BLcErgSkBJkEjQR/BHAEYARPBD0EKwQaBAkE+gPsA+AD1QPLA8MDuwO0A64DqAOjA50DlwORA4oDgwN/A3sDegN5A3gDeAN5A3kDeQN4A3YDdANwA2oDYwNcA1YDTwNIA0EDOgMxAykDHwMVAwoD/gLxAuMC0wK/AqkCjwJ0AlcCOAIaAvsB3QG/AaMBiQFyAV0BSgE3ASMBDgH6AOUA0QC/AK4AngCPAIIAdwBtAGUAYABfAGMAagBzAIAAjgCcAKsAuQDGANIA3ADkAOkA7ADuAPAA8QDyAPIA8wDzAPQAEQGBATQCHQMtBFQFgwasB8MItAl5CgYLTgtPC0ULPQs1CyoLIAsWCwwLAgv4Cu8K5AraCtAKxQq7CrEKpQqbCpAKhgp7CnEKZApaCk8KRAo6Ci8KHwrnCZEJIwmkCB4ImAcYB6cGSQYBBtIFvwXHBesFHAZMBn0GrQbcBgoHNwdhB4oHsQfWB/kHGwg8CFwIsgejB5MHgwdxB2AHTgc8BykHFwcFB/UG6AbdBtQGzQbHBsEGvAa2BrAGqAafBpMGhQZ0BmEGTAY3BiEGCwb1Bd8FyQW0BaAFjQV8BWwFXgVTBUkFPwU2BS0FJQUeBRcFEQUMBQcFAgX+BPoE+AT2BPUE9ATzBPIE8QTvBO4E7ATqBOcE5AThBN0E2ATTBM0ExgS9BLMEqASbBI0EfgRuBF0ESwQ4BCUEEwQCBPMD5QPZA88DxQO+A7cDsQOrA6YDoQOcA5YDkAOJA4IDfAN4A3UDcgNwA28DbgNsA2oDaANlA2EDXANWA08DSQNCAzwDNQMuAycDHwMXAw4DBAP5Au0C4ALSAsICrwKZAoACZgJLAi4CEQL0AdcBuwGgAYcBcAFbAUgBNAEgAQwB9wDiAM8AvACrAJsAjQCAAHQAagBiAFwAWwBdAGIAagB1AIEAjQCZAKUAsQC7AMQAywDQANMA1QDXANkA2gDcAN0A3gDgAOMAHQGlAW0CZQN+BKoF1AbzB/sI4AmVCg4LPws7CzELJwsdCxILCAv+CvYK6wrhCtcKzArCCrgKrQqjCpgKjgqDCnkKbgpiClcKTQpCCjcKLQofChUKAArGCWwJ/Ah+CPoHeQcBB5cGQAb/BdcFyQXWBf0FLQZcBosGuQbnBhIHPQdlB4wHsQfWB/oHHQg/CNYHxwe4B6gHmAeHB3UHZAdSB0AHLgceBxAHBQf7BvMG7AblBt8G2AbQBsgGvgaxBqMGkgZ+BmoGVQZABioGFQYABusF1wXDBbEFoAWRBYMFdwVsBWEFVgVMBUIFOAUvBSYFHgUWBQ8FCQUEBQAF/QT7BPkE+AT3BPYE9QT1BPQE8gTxBO4E6wTnBOME3QTWBM0EwwS4BKsEnQSNBHwEawRYBEUEMQQeBAsE+gPrA90D0gPIA78DuAOyA60DqAOkA58DmgOVA48DhwOAA3kDdANvA2sDaANlA2EDXgNbA1cDUwNOA0gDQQM6AzMDLQMmAyADGgMTAwwDBAP7AvEC5wLbAs4CwAKwAp0CiAJxAlgCPgIjAggC7AHRAbYBnAGEAW0BWQFFATEBHQEJAfQA3wDMALkAqACYAIoAfQBxAGcAXwBZAFYAVwBbAGEAaQBzAH0AhwCRAJoAowCrALEAtQC4ALsAvQC/AMIAxADGAMkAywDOANsAMgHSAawCsAPLBPMFGQcyCDAJBwqsChMLLQsjCxkLDwsFC/oK8groCt4K0wrJCr8KtAqqCqAKlQqLCoAKdgprCmAKVQpKCkAKNQoqCh0KEgoICv0J4wmkCUcJ1QhaCNsHXwftBokGOAb/Bd0F1AXkBQwGOwZpBpYGwgbtBhcHPwdmB4wHsgfYB/0HIQj6B+wH3gfOB78HrgeeB4wHewdpB1gHRwc5By0HIwcaBxEHCgcCB/oG8QboBt0G0AbBBrAGnAaIBnQGXwZLBjYGIgYOBvoF6AXWBcUFtgWoBZwFkAWEBXgFbAVfBVMFRwU7BTAFJgUdBRQFDQUHBQMFAAX9BPwE/AT7BPsE+wT7BPsE+gT4BPUE8gTtBOYE3gTUBMkEvASuBJ4EjAR6BGcEUwQ/BCoEFgQDBPED4gPVA8kDwAO4A7IDrAOoA6QDoAOcA5gDkwONA4UDfQN2A28DaQNkA14DWQNUA08DSgNFAz8DOQMyAysDIwMdAxYDEAMKAwQD/gL3Au8C5wLeAtMCyAK7Aq0CnQKKAnYCYAJJAjACFwL9AeMBygGwAZgBgAFqAVUBQgEuARkBBQHwANwAyAC2AKUAlQCGAHkAbgBjAFsAVABRAFAAUgBWAFwAZABrAHMAewCDAIoAkACVAJkAnACfAKIApQCoAKsArwCyALYAugC+AN4AUAEDAukC8wMSBTkGXAdtCGQJKwq8CgwLFQsLCwEL9wrvCuUK2wrQCsYKvAqxCqgKnQqTCogKfgpzCmgKXQpTCkgKPQoyCigKGwoQCgYK+wnwCeUJwwmACSIJswg6CL4HRwfaBn4GNAb/BeIF3QXwBRkGRgZyBp4GyAbxBhkHQAdnB44HtQfcBwQIHggRCAMI9QfmB9YHxge1B6QHkweCB3EHYwdWB0sHQQc3By8HJgcdBxMHCQf9Bu8G4AbOBrsGqAaUBoAGbAZYBkQGMQYfBg0G+wXrBdwFzgXCBbUFqAWaBYwFfQVuBWAFUQVEBTcFKwUgBRcFDwUJBQUFAwUBBQEFAQUBBQIFAwUDBQMFAgX/BPwE9gTvBOYE2wTOBMAEsASeBIsEdwRjBE0EOAQiBA0E+QPoA9gDywPAA7cDsAOqA6YDogOfA5wDmAOVA5ADiQOCA3kDcQNpA2IDWwNUA00DRgM/AzgDMQMqAyMDGwMUAwwDBQP/AvkC8wLtAucC4QLaAtICyQK/ArQCpwKZAokCdwJjAk4COAIhAgoC8QHZAcEBqQGSAXsBZQFRAT0BKQEUAQAB6wDWAMMAsQCfAJAAgQB0AGgAXgBVAE4ASgBIAEgASgBOAFMAWQBeAGQAagBvAHQAeAB8AH8AggCGAIkAjQCRAJYAmgCfAKQAqQCvAOkAcAE0AiUDNQRXBX4GnQekCIkJQgrDCgAL/Qr2CuwK4grXCs0Kwwq4Cq8KpQqaCpAKhQp7CnAKZQpbClAKRQo7CjAKJQoZCg4KBAr5Ce4J4wnWCcoJpglgCQEJkggZCKIHMgfLBnQGLwb/BecF5QX7BSMGTwZ5BqMGywbzBhoHQQdqB5MHvAfmB0MINggpCBsIDQj+B+4H3gfOB70HqwebB4wHfwdzB2gHXgdUB0oHQAc1ByoHHQcPBwAH7gbbBsgGtAahBo4GegZoBlUGQwYyBiEGEgYDBvUF6AXbBcwFvQWtBZwFigV5BWgFWAVIBToFLQUhBRgFEQUMBQgFBwUGBQcFCAUJBQoFCwULBQsFCQUFBf8E9wTtBOEE0wTCBLEEnQSJBHQEXQRHBDAEGQQEBO8D3QPOA8EDtwOuA6gDowOfA5wDmQOXA5QDkAOLA4UDfQN0A2sDYwNaA1EDSANAAzcDLwMmAx4DFQMNAwQD/AL0Au0C5wLhAtwC1gLRAssCxAK8ArQCqgKfApICgwJzAmICTwI7AiYCEQL7AeQBzgG3AaABigF0AV8BSgE2ASIBDQH4AOQAzwC8AKkAmACJAHoAbQBhAFcATgBGAEEAPgA8ADwAPgBBAEQASABMAFAAUwBXAFsAXgBhAGUAaABtAHEAdgB8AIEAhgCMAJIAmACmAPoAlAFnAmEDeQSaBbwG0gfQCKsJVgrFCvIK6QreCtQKygq/CrUKrQqiCpcKjQqCCngKbQpjClgKTgpDCjgKLgojChcKDAoBCvcJ7AnhCdQJyQm+CbEJiAk/Cd0IcQj+B4sHHwe9BmoGKwYBBusF7AUDBiwGVQZ+BqYGzQb0Bh0HRgdxB5wHyAdoCFsITwhCCDQIJQgWCAcI9wfmB9UHxAe1B6cHmwePB4QHeQduB2QHWAdMBz8HMAcgBw4H+wboBtUGwwawBp4GiwZ6BmgGWAZHBjgGKQYbBg4GAAbxBeAFzQW6BacFkwWABW0FWwVKBToFLQUiBRkFEwUPBQ0FDQUNBQ4FEAUSBRMFFAUTBREFDQUHBf4E8wTlBNYExASxBJwEhgRvBFgEQAQoBBAE+gPlA9MDxAO3A60DpAOeA5oDlwOUA5IDkAOOA4oDhgOAA3gDbgNkA1oDUANGAzwDMgMnAx0DEwMJAwAD9gLtAuQC3ALVAs8CyQLEAr8CuQK0Aq0CpgKeApQCiQJ8Am0CXQJMAjoCJwITAv8B6wHVAcABqwGVAYABagFVAUEBLQEYAQMB7wDaAMUAsgCfAI4AfwBwAGMAVwBMAEMAOwA1ADEALgAsACwALQAuADAAMgA0ADYAOQA8AD8AQgBGAEoATwBUAFoAYABmAG0AcwB6AIEAiAClABABvAGaApsDsgTUBfMGBAj6CMkJZwrFCtsK0QrHCrwKsgqqCp8KlQqKCoAKdQprCmEKVgpLCkEKNgorCiAKFQoKCv8J9QnqCd8J0gnHCbwJsQmmCZgJaAkeCb8IVAjkB3UHDAewBmMGKQYCBu8F8wULBjIGWwaCBqkG0Ab5BiMHTwd8B6oHjAiACHQIZwhaCEwIPgguCB8IDgj9B+wH3QfPB8IHtgeqB54HkweHB3sHbgdhB1IHQQcvBx0HCgf3BuUG0wbBBq8GngaNBn0GbQZeBk8GQQY0BiUGFQYCBu4F2QXEBa4FmAWDBW4FWwVKBToFLQUjBRwFGAUVBRQFFAUWBRcFGQUbBRsFGgUYBRQFDQUEBfgE6QTYBMUEsASZBIIEagRRBDgEHwQHBPAD2wPIA7kDrAOiA5oDlQORA44DjAOKA4kDhwODA38DeQNwA2YDXANRA0YDOgMvAyMDFwMMAwAD9QLqAuAC1gLNAsQCvQK3ArECrAKnAqICnAKWAo8ChwJ9AnICZgJXAkcCNgIkAhIC/wHsAdgBxQGwAZwBhwFzAV4BSQE1ASABCwH2AOIAzQC4AKUAkgCBAHEAYwBVAEkAPwA1AC0AJgAgABwAGQAXABcAFgAWABYAFwAYABoAHAAfACIAJgArADAANgA8AEMASgBRAFgAYABnAG8AdgCpACcB4AHHAs4D6gQMBikHNgggCeEJbgq7CsMKuQqvCqcKnAqSCocKfQpyCmkKXgpUCkkKPgo0CikKHgoTCggK/QnyCegJ3QnQCcUJugmvCaQJmQmMCXwJSwkACaEIOAjJB18H/QalBl0GJgYCBvMF+QUSBjkGYAaGBq0G1gYCBy8HXQeMB7AIpQiZCIwIfwhyCGQIVQhFCDUIJAgTCAQI9gfoB9sHzwfDB7cHqweeB5EHgwd0B2MHUQc/BywHGgcIB/YG5QbUBsMGsgaiBpMGgwZ1BmYGWQZJBjgGJAYPBvgF4QXJBbEFmQWDBW4FWgVJBTsFLwUnBSIFHgUdBR0FHgUfBSEFIgUiBSEFHgUaBRIFCAX6BOoE2ATDBK0ElgR9BGQESgQwBBYE/QPmA9ADvgOuA6EDlwOQA4oDhwOEA4MDgQOAA34DewN2A3ADZwNdA1EDRgM6Ay0DIAMTAwcD+gLtAuEC1QLKAr8CtgKtAqUCnwKZApQCjwKKAoUCfwJ4AnACZgJbAk4CPwIvAh4CDQL8AeoB1wHEAbEBngGKAXYBYgFOATkBJQEQAfsA5gDRALwApwCTAIEAcABgAFEARAA4AC0AIwAaABMADAAHAAMAAAD9//z/+v/5//n/+f/6//z//v8BAAUACgAQABYAHQAkACwANAA8AEQASwBTAFsAZgCvAD0BAwLzAgIEIAVDBloHWwg9CfIJcQquCq8KpAqaCo8KhQp6CnAKZwpcClEKRgo8CjEKJgocChEKBgr7CfAJ5gnaCc8JxAm5Ca4JowmYCYsJgAl0CWEJLgniCIMIHAizB00H7gabBlYGJAYFBvgF/wUZBj8GZQaMBrYG4gYQBz8HbwfUCMgIvQiwCKQIlgiJCHoIawhbCEoIOQgpCBsIDQgACPQH5wfbB88Hwge0B6YHlweGB3QHYQdPBz0HKwcaBwgH+AbnBtcGxwa3BqgGmQaKBnwGbQZaBkUGLwYXBv4F5AXKBbEFmQWCBW0FWgVKBT4FNAUuBSkFJwUmBSYFJwUoBSkFKAUnBSMFHgUVBQoF+wTqBNYEwQSpBJEEdwRdBEIEJwQNBPQD3APGA7MDowOXA40DhQOAA3wDegN4A3cDdgNzA3ADbANlA1wDUQNFAzkDLAMfAxEDAwP1AugC2gLNAsECtQKqAp8ClgKPAogCggJ9AngCcwJuAmgCYQJZAk8CRAI3AigCFwIHAvUB5AHSAcABrgGcAYkBdQFiAU4BOgElARAB+wDmANEAvACmAJIAfgBrAFoASgA7AC0AIQAWAAwAAwD7//T/7v/o/+X/4f/f/9z/2//Z/9n/2f/a/9z/4P/k/+n/7//1//3/BAAMABQAHQAlAC0ANQA9AEUAWQC1AFMBJgIgAzMEUQVwBoMHfghXCQAKcwqfCpcKjAqCCncKbQpkClkKTwpECjkKLwokChoKDwoECvkJ7gnkCdgJzQnCCbcJrAmhCZYJiQl+CXMJaAldCUcJEAnDCGgIBAieBzwH4AaSBlMGJAYIBv4FBwYiBkcGbgaXBsQG8gYhB1IH9wjrCOAI0wjHCLoIrAidCI4IfghtCFwITQg+CDEIJAgXCAsI/wfyB+UH2AfJB7oHqgeYB4UHcwdhB08HPQcsBxsHCwf7BuoG2wbLBrwGrQaeBo4GewZlBk4GNQYbBgAG5QXKBbEFmQWCBW4FXQVOBUQFPAU2BTMFMQUwBTAFMAUvBS4FKwUmBSAFFgUKBfoE5wTTBLwEpASKBHAEVQQ5BB4EBATqA9IDvAOpA5kDjAOCA3oDdQNxA24DbQNrA2oDZwNkA18DWANPA0MDNwMqAx0DDwMBA/IC5ALWAsgCugKtAqAClQKKAoECeQJyAmwCZwJhAlwCVwJRAkoCQQI4AiwCHwIQAv8B7gHdAcwBugGoAZYBgwFwAV0BSQE1ASEBDAH3AOIAzAC3AKEAjAB3AGMAUAA/AC8AIAASAAUA+v/w/+b/3v/W/9D/yv/G/8L/v/+8/7r/uP+3/7f/uP+6/73/wv/H/83/0//b/+L/6v/z//v/BAAMABQAHAAkACsATgC8AGoBRgJGA1wEfAWaBqoHnwhvCQwKbQqJCn8KdApqCmIKVwpMCkIKNwosCiIKGAoNCgIK9wnsCeEJ1gnLCcAJtQmqCZ8JlAmICX0JcglmCVsJUAlDCSoJ9AioCE4I7QeJBysH1gaMBlEGJgYNBgYGEQYsBlIGfAaoBtYGBQc1BxoJDwkDCfYI6gjcCM8IwAixCKEIkAh/CHAIYghUCEcIOgguCCEIFQgICPoH7AfdB8wHugenB5UHgwdyB2AHTwc+By4HHgcOB/4G7gbfBs8GwAavBpwGhgZtBlMGOAYdBgEG5gXLBbIFmgWFBXIFYwVXBU0FRgVCBT4FPAU6BTgFNgUzBS8FKQUhBRYFCAX3BOQEzgS2BJ0EgwRoBEwEMAQVBPoD4APHA7EDngOOA4EDdgNvA2kDZQNiA18DXgNcA1kDVQNQA0gDPwMzAyYDGQMLA/0C7gLfAtACwgKzAqUCmAKLAn8CdAJqAmICWwJVAk8CSgJEAj4COAIxAikCHwITAgYC9gHlAdQBwwGxAZ8BjQF6AWcBVAFAASwBGAEDAe4A2QDEAK4AmACDAG0AWABEADEAHwAPAAAA8f/l/9n/z//F/73/tf+u/6j/pP+g/5z/mf+X/5X/lP+U/5X/l/+a/57/o/+p/6//t/++/8b/z//X/9//6P/w//j/AAAHAA0ARADCAHwBYgJpA4UEpwXGBs8Huwh+CQ8KYwpyCmkKXwpVCkoKPwo1CioKIAoWCgsKAAr1CeoJ3wnVCcoJvwm0CakJngmSCYYJewlwCWUJWglPCUIJNgkrCRAJ2QiNCDMI1gd4Bx4HzQaIBlEGKgYUBhAGGwY5BmIGjQa7BukGGQc/CTMJJwkbCQ4JAQnzCOQI1QjFCLQIowiUCIUIdwhqCF0IUAhDCDYIKQgbCAwI/QfsB9oHyAe2B6QHkweCB3EHYQdQB0AHMAchBxEHAgfyBuMG0Qa9BqcGjgZ0BlgGPAYgBgQG6QXPBbYFoAWMBXsFbgVjBVoFUwVOBUoFRgVCBT4FOQUzBSwFIgUWBQcF9QTgBMkEsQSXBHsEXwRDBCcECwTvA9UDvAOmA5MDggN1A2oDYgNbA1cDUwNQA04DSwNIA0MDPQM1AysDHwMSAwQD9gLnAtgCyQK6AqoCnAKNAn8CcgJmAloCUAJIAkECOgI0Ai8CKQIkAh0CFgIOAgQC+AHrAdsBygG4AaYBlAGCAW8BXAFIATUBIQEMAfgA4wDNALgAogCMAHYAYQBLADYAIQAOAP3/7P/d/87/wf+2/6v/of+Z/5H/iv+E/3//e/94/3X/cv9x/3D/cP9w/3L/df95/37/g/+K/5H/mP+g/6j/sP+4/8H/yf/R/9n/4P/m//D/OQDHAI4BfwKOA64EzgXnBusH0QiLCREKWgpdClIKSAo9CjIKJwoeChQKCQr+CfMJ6AndCdMJyAm9CbIJpwmcCZAJhQl6CW8JYwlYCUwJQAk1CSoJHgkTCfYIvAhyCB0IwgdoBxMHxQaFBlMGLwYcBhkGKAZJBnQGoAbNBvsGZglZCU0JQAkzCSYJGAkJCfoI6gjZCMgIuQiqCJsIjQiACHIIZAhXCEkIOggrCBsICgj4B+UH1AfDB7IHoQeRB4IHcgdjB1MHRAc0ByUHFQcGB/QG3wbJBrAGlQZ6Bl0GQQYlBgkG7gXVBb4FqQWXBYgFewVxBWgFYQVaBVQFTgVIBUEFOQUvBSQFFgUGBfME3QTFBKsEkAR0BFcEOgQdBAAE5APKA7EDmgOHA3YDaANdA1QDTQNHA0MDPwM8AzgDNAMvAygDIAMVAwgD+wLtAt4CzwK/ArACoAKQAoECcgJkAlYCSgI+AjQCKwIjAh0CFwIRAgwCBgIAAvkB8QHnAdsBzgG+AawBmgGIAXUBYgFPATsBJwETAf4A6QDUAL8AqQCTAH0AZwBRADsAJgAQAPz/6f/X/8f/t/+p/5z/kP+F/3v/cv9q/2P/Xf9Z/1X/Uf9P/0z/S/9K/0r/Sv9M/0//U/9X/1z/Yv9p/3D/eP9//4f/j/+X/5//p/+v/7b/vP/C/9X/MADPAKIBnAKuA84E8AUHBwcI5QiYCREKSQpFCjoKMAolChwKEgoHCvwJ8QnmCdsJ0QnGCbsJsAmlCZoJjwmECXgJbQliCVcJSwk/CTQJKQkdCRIJBQn5CNoIoghZCAYIrgdYBwgHwAaDBlUGNAYkBiQGNwZaBoUGsQbdBo0JgQl0CWcJWglMCT4JLwkgCRAJ/wjuCN4Izwi/CLEIogiTCIUIdghnCFgISAg3CCYIFAgCCPAH4AfPB8AHsQeiB5MHhAd2B2cHWAdJBzkHKQcXBwIH6wbSBrgGnAaABmMGRwYrBhAG9gXeBckFtQWlBZYFigV/BXUFbAVjBVsFUgVJBT8FMwUmBRcFBQXxBNoEwQSmBIoEbARPBDEEEwT1A9kDvgOlA44DegNpA1sDTwNFAz0DNwMxAy0DKAMjAx4DGAMRAwgD/ALwAuIC0wLEArQCpAKUAoQCdAJkAlUCRgI4AisCHwIUAgsCBAL9AfcB8gHtAecB4gHbAdMByQG9Aa8BnwGNAXsBaAFVAUEBLQEZAQQB7wDaAMQArgCYAIIAbABWAEAAKgAUAP7/6f/V/8L/sP+g/5D/gv91/2j/Xf9T/0r/Qv87/zX/Mf8t/yr/J/8l/yP/I/8j/yP/Jf8o/yv/L/80/zr/QP9H/07/Vf9c/2T/bP90/3v/g/+L/5H/l/+c/73/KwDWALMBtALMA+8EEgYmByII9widCQoKNgotCiMKGgoPCgUK+gnvCeQJ2gnPCcQJuQmuCaMJmAmNCYIJdwlsCWEJVQlJCT4JMwknCRwJEQkECfgI7QjhCMAIiQhACPAHnQdLB/4GugaBBlYGOgYtBjEGRwZrBpUGvwa1CagJmwmOCYAJcwlkCVUJRgk2CSUJFAkECfQI5AjUCMQItAilCJUIhAh0CGMIUghACC4IHAgLCPsH7AfdB88HwQezB6YHmAeKB3sHbAddB0wHOgclBw4H9QbbBsAGowaHBmsGTwY0BhkGAQbqBdYFwwWzBaUFlwWLBX8FdAVpBV4FUgVFBTcFKAUXBQQF7wTXBLwEoASDBGUERgQnBAgE6gPNA7IDmQOCA24DXANOA0EDNgMtAyYDHwMZAxMDDQMHAwAD+ALuAuIC1QLHArgCqAKYAogCdwJmAlYCRgI2AicCGAILAv4B8wHqAeMB3AHWAdEBzAHHAcIBuwGzAakBngGQAYABbQFbAUcBNAEfAQoB9QDgAMoAtACdAIcAcABaAEMALQAXAAEA6//V/8D/rP+Z/4f/d/9n/1n/TP9A/zT/Kv8h/xn/Ev8M/wj/BP8B//7+/P77/vv++/77/v3+//4D/wb/C/8Q/xb/HP8i/yn/MP83/z//Rv9O/1b/Xv9k/2r/cP92/6j/JQDdAMQBzQLrAxIFMwZCBzUIAwmfCQEKIQoYCg0KAwr4Ce0J4gnZCc4Jwwm4Ca0JogmXCYwJgQl1CWoJXwlUCUgJPQkxCSYJGwkQCQMJ9wjsCOAI1QjICKUIbggpCNwHjAc+B/QGtQaABlkGQAY3Bj4GVAZ4BqAG3gnRCcMJtgmoCZoJiwl8CWwJXAlMCTsJKgkZCQgJ9wjmCNUIxAiyCKEIjwh+CGwIWQhHCDUIJQgWCAcI+gfsB+AH0wfHB7oHrQefB5AHgAdwB10HSAcxBxgH/gbjBsgGqwaPBnMGWAY+BiUGDQb3BeQF0QXBBbEFogWUBYYFeAVqBVsFTAU8BSsFGAUEBe0E1AS4BJsEfQRdBD4EHgT+A98DwgOmA4wDdQNhA08DQAMyAycDHQMUAwwDBQP+AvcC7wLnAt4C0wLHArkCqwKbAosCewJqAlgCRwI2AiYCFQIGAvcB6QHcAdEByAHAAboBtAGvAasBpgGhAZoBkwGJAX4BcAFfAU0BOgEmAREB/ADnANAAugCjAIwAdQBeAEcAMAAZAAIA7P/W/8D/q/+W/4L/b/9e/03/Pv8v/yL/Fv8K/wD/9/7u/uf+4v7e/tr+1/7V/tP+0v7S/tL+0/7V/tf+2v7d/uH+5v7r/vD+9v78/gP/Cv8R/xj/IP8o/y//Nv89/0P/Sf9R/5b/IgDnANkB6gIKBC4FTQZZB0cIDQmjCfkJCwoBCvYJ6wngCdcJzAnBCbYJqwmgCZUJigl/CXQJaQleCVMJRwk8CTAJJQkaCQ4JAgn2COsI3wjUCMgIuwiuCIwIVggSCMgHegcwB+wGsAZ/BlsGRQZABkgGXgaABgcK+QnsCd4JzwnBCbIJowmTCYMJcglhCVAJPgksCRoJCAn1COMI0Ai9CKoIlwiFCHIIXwhOCD4ILwgiCBUICQj+B/IH5wfbB88HwgezB6QHkweAB2sHVAc7ByIHBwfsBtAGtAaYBn0GYwZJBjEGGgYEBvAF3QXLBbkFqAWXBYcFdgVkBVMFQAUtBRkFAwXrBNEEtASWBHYEVgQ1BBQE9APUA7YDmgN/A2gDUwNCAzIDJAMXAwwDAgP5AvAC6ALfAtYCzQLDArgCqwKdAo4CfgJtAlwCSwI5AigCFgIFAvQB5AHVAccBugGuAaUBnQGXAZIBjQGJAYQBfwF5AXIBaQFdAU8BPwEsARgBBAHvANkAwgCrAJQAfABkAE0ANQAdAAUA7v/X/8H/q/+V/4D/a/9X/0X/M/8j/xT/Bf/4/uv+4P7V/sz+xP69/rf+s/6w/q7+rP6q/qn+qf6p/qr+rP6u/rD+s/63/rv+wP7E/sr+z/7V/tz+4v7p/vH++f4A/wj/Dv8V/xv/Iv8y/4j/IgD0AOwBAAMkBEoFZwZwB1oIFgmeCeoJ9AnpCd4J1QnKCb8JtAmpCZ4JlAmJCX4JcwlnCVwJUQlGCToJLwkkCRgJDQkBCfUI6gjeCNMIyAi7CK8IowiVCHMIPQj6B7MHagckB+MGqwZ9Bl0GSwZGBk8GYwYwCiIKFAoFCvcJ6AnZCckJugmqCZkJiAl2CWMJUAk9CSkJFQkBCe0I2AjECLAInQiKCHcIZghWCEgIPAgwCCYIGwgRCAcI/AfxB+QH1gfHB7YHogeNB3YHXgdFByoHEAf0BtkGvQaiBocGbQZUBjwGJQYPBvoF5QXRBb0FqQWWBYIFbgVZBUUFLwUZBQIF6QTOBLAEkARwBE4ELAQKBOkDyQOqA40DcwNbA0YDNAMkAxUDBwP7AvAC5QLbAtECyAK+ArMCqAKcAo8CgQJxAmECUAI+AiwCGgIIAvYB5QHTAcMBswGkAZcBiwGCAXoBdAFvAWsBZwFiAV4BWAFRAUgBPQEvAR4BCwH3AOIAzAC1AJ4AhgBuAFUAPQAkAAsA8//b/8P/rP+W/4D/av9V/0D/LP8a/wn/+f7p/tv+zv7B/rX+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");for(let e=0;e<Vs.length;e++)Vs[e]=i.charCodeAt(e*2)|i.charCodeAt(e*2+1)<<8}function Wl(i,e){let t=Math.max(0,Math.min(256,i+128)),n=Math.max(0,Math.min(256,e+128)),s=Math.min(255,t|0),r=Math.min(255,n|0),o=t-s,a=n-r,A=s+257*r;return((Vs[A]*(1-o)+Vs[A+1]*o)*(1-a)+(Vs[A+257]*(1-o)+Vs[A+258]*o)*a)/200}var{sin:oo,cos:nu,PI:su,pow:DB,min:vB,max:yB}=Math,Js=2*su,iu=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function ru(i,e=535){let t=iu(e),n=iu(e*319+7747),s=[],r=[],o=v=>new de(v),a=o(e%2?2840144:2774361),A=o(1718326),c=o(4354403),h=o(5587253),l=o(11257557),d=o(15267067),u=(t()-.5)*.048,p=(t()-.5)*.039,m=(t()-.5)*.023,g=v=>[u*v+m*oo(v*5),v,p*v+m*.45*oo(v*7)],f=(v,y,x)=>{let M=g(y);return M[0]+=oo(v)*x,M[2]+=nu(v)*x,M};function B(v,y,x,M,b=M,F=M,L=1){s.push(...v,...y,...x),r.push(M.r*L,M.g*L,M.b*L,b.r*L,b.g*L,b.b*L,F.r*L,F.g*L,F.b*L)}let E=[3,5,8][i];for(let v=0;v<E;v++){let y=v*Js/E,x=(v+1)*Js/E,M=.65+.5*n(),b=f(y,0,.014),F=f(y,.939,.0035),L=f(x,0,.014),N=f(x,.939,.0035);B(b,L,F,h,h,A,M),B(L,N,F,h,A,A,M)}for(let v=0;v<6;v++){let y=v*Js/6,x=(v+1)*Js/6;B(f(y,.139,.098),f(x,.139,.098),g(.994),A,a,A,.78),B(g(1),f(y,.902+.041*n(),.027+n()*.013),f(x,.872+.042*n(),.009),v%2?l:c,a,a,.88)}let w=[6,6,6,6,5,5,5,5,4,4],C=t()*Js;for(let v=0;v<w.length;v++){let y=v/(w.length-1),x=.265+.675*y,M=.199*DB(1-.85*y,.76)*(.97+.07*t());C+=2.38+t()*.55;for(let b=0;b<w[v];b++){let F=C+Js*(b+.22*t())/w[v],L=M*(.72+.41*t()),N=x+(.5-t())*.058+(b%2?1:-1)*.014,J=.43+.34*t()+.28*y,V=(t()-.5)*.36,j=t()<.65+.17*y,U=.68+.49*t()+.17*y,Z=.32+.125*t(),te=(Oe,T,Je)=>{let Fe=(T+V*Oe*Oe)*L,me=f(F,yB(.016,N+vB(.052,(Je-J*Oe-.076*oo(Oe*su))*L)),Oe*L);return me[0]+=nu(F)*Fe,me[2]-=oo(F)*Fe,me},H=te(-.02,0,.089),ce=te(.99,0,-.04);if(!i){let Oe=n()<.5?-1:1;B(H,te(.49,Oe*Z*.81,-.38),ce,j?l:a,A,j?l:c,U*.78);continue}let be=te(.53,0,.028),ke=te(.69,0,-.29);i===2&&B(H,te(.17,0,-.35),ce,A,A,a,U);for(let Oe of[-1,1]){let T=te(.28,Oe*Z*.68,-.12),Je=te(.62+.12*n(),Oe*Z,-.22-.105*n());if(B(H,Je,be,A,a,a,U),B(be,Je,ce,a,c,a,U),i!==2){B(be,Je,te(.777,Oe*Z*.65,-.31-.17*n()),a,a,c,U*.7);continue}B(H,T,Je,A,a,a,U),B(be,ke,Je,a,A,a,U),B(be,ke,ce,a,A,c,U);for(let Fe=0;Fe<4;Fe++){let me=.11+Fe*.17+.035*n(),ge=Z*(1.12-.64*me),rt=U*(.62+.59*n()),Be=te(me,Oe*.035,0),Re=te(me+.141,Oe*ge*.76,-.111),ct=te(me+.22+n()*.084,Oe*ge,-.26-.19*n());B(Be,Re,ct,A,a,c,rt),B(Re,te(me+.29,Oe*ge*.63,-.19),ct,a,a,c,rt),B(Re,te(me+.18,Oe*ge*.62,-.09),te(me+.26,Oe*ge*1.17,-.3-.17*n()),a,a,c,rt*.95)}}if(!j)continue;let Te=U*(.94+.21*n()),O=te(.39,0,.137),q=te(.808+.133*n(),0,.015),pe=te(.55,-Z*(.655+.24*n()),-.097),Le=te(.56,Z*(.65+.24*n()),-.064);if(i===1){B(O,pe,q,d,l,d,Te),B(O,q,Le,d,d,l,Te),b%2&&B(pe,O,te(.15,0,.061),l,d,l,Te);continue}let Ke=[te(.04,0,.106),te(.204,-Z*.58,.012),pe,te(.746,-Z*.46,-.049),q,te(.823,Z*.34,-.069),Le,te(.291,Z*.66,.004)];for(let Oe=0;Oe<Ke.length;Oe++){let T=Ke[Oe],Je=Ke[(Oe+1)%Ke.length];B(O,T,Je,d,l,l,Te)}for(let Oe of[-1,1]){let T=.22+.34*n(),Je=te(T+.23,Oe*Z*.89,-.132),Fe=te(T+.084,Oe*Z*.5,.038);B(te(T-.1,0,.085),Fe,Je,d,d,l,Te),B(Fe,te(T+.28,Oe*Z*.4,-.07),Je,d,l,l,Te)}}}let Q=new je;return Q.setAttribute("position",new Ue(s,3)),Q.setAttribute("color",new Ue(r,3)),Q.computeVertexNormals(),Q.computeBoundingSphere(),Q}var{sin:Wi,cos:au,floor:ou,min:ao,max:Kl,abs:Dt,hypot:cu,atan2:Xl,PI:lu,exp:dC}=Math,ti=2*lu,wi=(i=1901)=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,SB=i=>ao(1,Kl(0,i)),Ki=(i,e,t)=>i+(e-i)*t;function tn(i,e,t){let n=SB((t-i)/(e-i));return n*n*(3-2*n)}var wc=Float32Array.from({length:65536},wi(145));function Rt(i,e){let t=ou(i),n=ou(e),s=i-t,r=e-n;s*=s*(3-2*s),r*=r*(3-2*r);let o=t+n*256;return Ki(Ki(wc[o&65535],wc[o+1&65535],s),Ki(wc[o+256&65535],wc[o+257&65535],s),r)-.5}function Ws(i){return 1+(.041*Wi(5*i)+.033*Wi(8*i+1.3)+.023*Wi(13*i+.4)+.012*Wi(23*i))*tn(.04,.8,Dt(Math.sin(i)))}function co(i,e){return cu(i/30,e/20)/Ws(Xl(i/30,e/20))}function vt(i,e){let t=co(i,e),n=Wl(i,e);if(t>1.59)return n;let s=Rt(i*.57,e*.57)*.105+.24*Rt(i*.21,e*.21)+.052*Rt(i*1.45,e*1.45);if(t<1)return Kl(-4.3,(t-1)*5.9)+s*2*tn(1,.82,t);let r=.19*tn(1,1.055,t)+.26*tn(1,1.28,t)+s*tn(1,1.06,t);return Ki(r,Kl(n,.29),tn(1.02,1.5,t))+ao(0,n-.29)*tn(1.46,1.59,t)}function ni(i){let e=new Vr().load("./assets/"+i+".png");return e.wrapS=e.wrapT=Cs,e.anisotropy=2,e}function lo(i,e){let t=e.isColor?e:new de(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(s,3*r);return i.setAttribute("color",new Mt(s,3)),i}function Xi(i,e,t,n=!0){let s=new nt(e,t);return s.castShadow=n,s.receiveShadow=!0,i.add(s),s}function IB(i){let e=[],t=[],n=[],s=[],r=[0];for(let B=0;B<132;)B+=B<34?.625:B<62?1.28:3.6,r.push(B),r.unshift(-B);let o=r.length,a=new de(15135485),A=new de(1399141),c=new de(7574152),h=new de(10798800),l=new de(12242397),d=new de;for(let B=0;B<o;B++)for(let E=0;E<o;E++){let w=r[E],C=r[B],Q=co(w,C),v=vt(w,C);E*B&&E<o-1&&B<o-1&&Dt(Q-1)>.065&&Dt(w)<32&&Dt(C)<32&&(w+=Rt(w*4+5,C*3)*.18,C+=Rt(w*3,C*4)*.18,v=vt(w,C)),e.push(w,v,C),t.push(w*.24,C*.24);let y=Rt(w*1.7,C*1.7)*.14+Rt(w*.28,C*.28)*.15,x=tn(1.72,.68,Dt(w-(3.8+Wi(.27*C)*.95)*tn(21,35,C)))*tn(20,22,C)*tn(45,41,C);v<0&&Q<1?d.copy(A).lerp(c,tn(-1.9,0,v)).multiplyScalar(.83+y*4):d.copy(h).lerp(a,tn(.01,.26,v)).lerp(l,x*.48).multiplyScalar(.89+y),n.push(d.r,d.g,d.b);let M=E+B*o;E&&B&&s.push(M-o-1,M-1,M,M-o-1,M,M-o)}let u=new je;for(let[B,E,w]of[["position",e,3],["color",n,3],["uv",t,2]])u.setAttribute(B,new Ue(E,w));u.setIndex(s),u.computeVertexNormals();let p=new In({vertexColors:!0,normalMap:ni("snow"),normalScale:new Qe(.38,.38)}),m=ni("granite");p.onBeforeCompile=B=>{B.uniforms.cliffMap={value:m},B.vertexShader=`varying vec3 cliffPoint;varying float grade;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cliffPoint=position;grade=normal.y;`),B.fragmentShader=`uniform sampler2D cliffMap;varying vec3 cliffPoint;varying float grade;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  if(grade<.89 && cliffPoint.x>38.){
   vec2 uv=vec2(cliffPoint.z-.29*cliffPoint.y,cliffPoint.y)*.089;
   vec4 grain=texture2D(cliffMap,uv);
   float rock=(1.-smoothstep(.56,.855,grade+.67*(grain.a-.51)))*smoothstep(38.,46.,cliffPoint.x);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.107,.132,.165)*(.32+grain.a),rock);
  }`)};let g=[],f=54;for(let B=0;B<o-1;B+=f)for(let E=0;E<o-1;E+=f){let w=new je,C=[];for(let y=B;y<ao(B+f,o-1);y++)for(let x=E;x<ao(E+f,o-1);x++){let M=x+y*o;C.push(M,M+o,M+o+1,M,M+o+1,M+1)}for(let y in u.attributes)w.setAttribute(y,u.attributes[y]);w.setIndex(C);let Q=new $t,v=new _;for(let y of C)Q.expandByPoint(v.fromBufferAttribute(u.attributes.position,y));w.boundingSphere=Q.getBoundingSphere(new bt),g.push(Xi(i,w,p,!1))}return g}var Ec=[];function bB(i){let e=[],t=[],n=wi(901);for(let r=0;r<250;r++){let o=n()*ti,a=.94+.26*n(),A=.13+2.1*n()**3;r<62&&(o=(r%2?1:-1)*(.36+n()*.38),A*=.58);let c=30*Wi(o)*Ws(o)*a,h=20*au(o)*Ws(o)*a;if(Dt(c)<3.6&&h>0||c<-18&&c>-26&&h<-12&&h>-21)continue;let l=vt(c,h)-.12,d=A*(.31+.64*n()),u=A*(.5+.75*n()),p=new Nr(1,0),m=p.attributes.position,g=n()*7;for(let B=0;B<m.count;B++){let E=m.getX(B),w=m.getY(B),C=m.getZ(B);m.setXYZ(B,E+.19*w,ao(.71+.15*E,w)+.16*Rt(E*5+g,C*7),C+.18*E)}p=eu(p,lu*.142),p.scale(A,d,u),p.rotateY(g),p.translate(c,l,h);let f=new de([5592162,4475223,3751494,6972772,4739422][r%5]).multiplyScalar(.62+n()*.6);if(e.push(lo(p,f)),A>.7&&l>-.34&&Ec.push([c,h,A*.72]),A>.46&&n()<.82&&l+d*.68>0){let B=new ln(1,9,5),E=B.attributes.position;for(let w=0;w<E.count;w++){let C=E.getX(w),Q=E.getY(w),v=E.getZ(w);E.setXYZ(w,.14+.86*C,.58+Q*.29+.12*C+Rt(C*3+g,v*3)*.11,v*.83)}B.computeVertexNormals(),B.scale(A,d,u),B.rotateY(g),B.translate(c,l,h),t.push(B)}}let s=ni("granite");Xi(i,Bi(e),new en({vertexColors:!0,roughness:.87,normalMap:s,normalScale:new Qe(1.8,1.8)})),Xi(i,Bi(t),new In({color:15003640}))}function TB(i){let e=wi(307),t=[],n=[],s=new In({vertexColors:!0,side:Ct}),r=(u,p,m,g=!1)=>{if(co(u,p)<1.1||u>-26&&u<-18&&p<-12&&p>-21||Dt(u)<7&&p>16&&p<61)return;let f=vt(u,p),B=new ot().makeRotationY(e()*ti);B.scale(new _(m,m,m)).setPosition(u,f-.18,p);let E=e()<.56?0:1;!g&&Math.abs(u)<7&&p>=61&&p<74||(t.push({x:u,z:p,y:f,h:m,a:B,k:E,level:-1}),Ec.push([u,p,.021*m]))};for(let[u,p,m]of tu)r(u,p,m*9.7,!0);for(let u=0;u<720;u++){let p=e()*ti,m=1.19+e()**1.37*4.35,g=30*Wi(p)*m,f=20*au(p)*m;Dt(g)>121||Dt(f)>120||f<0&&Dt(g)<13&&m<2.1||Dt(g)>40&&Dt(g)<75&&g>0&&Wl(g,f)>10||t.some(B=>(B.x-g)**2+(B.z-f)**2<6.8)||r(g,f,(4.5+9*e())*Ki(.53,1,tn(1.22,2,m)))}for(let u=0;u<134;u++){let p=-104+153*e(),m=43-.27*p+e()*13,g=vt(m,p);g>7&&(vt(m+1,p)-vt(m-1,p)>1.2||g<13)&&r(m,p,4.5+6*e())}for(let u=0;u<6;u++){let p=new Sn(ru(u>>1,535+u%2),s,t.length);p.frustumCulled=!1,p.castShadow=u>=2,p.receiveShadow=!0,i.add(p),n.push(p)}let o=1e6,a=1e6,A=0,c=0,h=-1,l=-1;function d(u,p,m,g,f){if(f<48)return!1;let B=(g.x-u)/f,E=(g.z-m)/f;for(let w=10;w<f-8;w+=4){let C=p+(g.y+g.h*1.1-p)*w/f+1.4,Q=u+B*w,v=m+E*w;if(vt(Q,v)<C)continue;let y=1.25+.23*g.h*w/f;if(vt(Q+E*y,v-B*y)>C&&vt(Q-E*y,v+B*y)>C)return!0}return!1}return function(p,m=!1,g=!1){let{x:f,z:B,y:E}=p.position,w=new _(0,0,-1).applyQuaternion(p.quaternion),C=Xl(w.x,w.z);if(!g&&Dt(f-o)+Dt(B-a)+Dt(E-A)<.42&&Dt(C-c)<.085&&h===m&&l===g)return;let Q=g||Dt(f-o)+Dt(B-a)+Dt(E-A)>=.42||l!==g;o=f,a=B,A=E,c=C,h=m,l=g;for(let y of n)y.count=0;let v=0;for(let y of t){let x=y.x-f,M=y.z-B,b=cu(x,M);if(!g&&b>13&&Math.abs(w.y)<.78&&Math.cos(Xl(x,M)-C)<(m?-.04:.12))continue;if((Q||y.fromX===void 0||Dt(y.fromX-f)+Dt(y.fromZ-B)>.7)&&(y.hidden=d(f,E,B,y,b),y.fromX=f,y.fromZ=B),y.hidden){v++;continue}let F=b/y.h*(m?1.54:1.12),L=F<(y.level===2?3.45:3.03)?2:F<(y.level>=1?8.1:7.22)?1:0;y.level=L;let N=n[L*2+y.k];N.setMatrixAt(N.count++,y.a)}for(let y of n)y.instanceMatrix.needsUpdate=!0,y.visible=!!y.count;i.userData.forest={culled:v,trees:t.length,lod:n.map(y=>y.count)}}}function Au(i){return IB(i),bB(i),TB(i)}var{sin:En,cos:Ks,abs:Zl,max:_B,min:EC,exp:CC,pow:FB,PI:RB,floor:hu}=Math,UB=new _(-.48,.292,-1).normalize();function LB(i,e){let t=(s,r,o)=>o*Math.exp(-Math.pow(Math.abs((i-s)/r),1.23)),n=.154+.06*En(7*i+e)+.035*Ks(20*i-1.2*e)+.04*En(i*5+e);return e?e===1?n*.72+t(.2,.26,.29)+t(.52,.13,.145)+t(-.95,.17,.24)+t(-.14,.12,.105)+.15*Zl(En(i))*Zl(En(i*4)):.1+n*.78+t(.09,.105,.21)+t(-.22,.16,.14)+t(-.86,.26,.23)+t(.68,.17,.245)+.125*En(4*i+.8)**2:.088+.02*Ks(17*i)+.035*En(i*9)+t(.85,.38,.22)+t(-1,.41,.125)}function PB(i,e,t){let n=[448,896,640][e],s=[12,27,17][e],r=[164,330,580][e],o=[],a=[];for(let h=0;h<=s;h++)for(let l=0;l<=n;l++){let d=h/s,u=(l/n-.5)*ti,p=En(u),m=-Ks(u),g=p*14+e*18,f=m*14+d*2,B=Zl(Rt(g*2,f*2)+.51*Rt(g*6,f*6))+.36*Rt(g*13,f*13),E=LB(u,e)+.085*Rt(18*p+2*e,m*18)+.048*Rt(p*47+e,m*47)+.028*Rt(p*118,m*118),w=r*(.73+.29*d+Rt(g*.53,f*.53)*.17+.069*B),C=r*(Ki(-.079,E,FB(d,1.18))+.084*En(d*RB)*B+.012*Rt(g*16,f*15));o.push(w*p,C,w*m);let Q=l+h*(n+1);h&&l&&a.push(Q-n-2,Q-n-1,Q,Q-n-2,Q,Q-1)}let A=new je;A.setAttribute("position",new Ue(o,3)),A.setIndex(a),A.computeVertexNormals();let c=new Pt({uniforms:{dark:t,layer:{value:e},dep:{value:r},tex:{value:ni("granite")}},vertexShader:`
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
 }`});for(let h=0;h<12;h++){let l=new je,d=[],u=new $t,p=new _;for(let g=0;g<s;g++)for(let f=hu(n*h/12);f<hu(n*(h+1)/12);f++){let B=f+(n+1)*g;d.push(B,B+1,B+n+2,B,B+n+2,B+n+1),u.expandByPoint(p.fromBufferAttribute(A.attributes.position,B)),u.expandByPoint(p.fromBufferAttribute(A.attributes.position,B+n+2))}l.setAttribute("position",A.attributes.position),l.setAttribute("normal",A.attributes.normal),l.setIndex(d),l.boundingSphere=u.expandByScalar(3).getBoundingSphere(new bt);let m=new nt(l,c);m.renderOrder=1+e,i.add(m)}}function uu(i){let e={value:0},t={value:0};i.background=new de(16768958),i.fog=new br(12768742,.0069);let n=new nt(new ln(990,36,24),new Pt({side:kt,depthWrite:!1,uniforms:{dark:e,clock:t,sun:{value:UB},noiseMap:{value:ni("granite")}},vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 sun;uniform sampler2D noiseMap;uniform float dark,clock;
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
 }`}));n.renderOrder=8,n.frustumCulled=!1,i.add(n);let s=new Jr(16775411,9023444,1.87);i.add(s);let r=new Kr(16765854,2.23);r.position.set(-74,45,-61),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-52,right:52,top:57,bottom:-57,near:2,far:209}),r.shadow.normalBias=.046,r.shadow.bias=-24e-5,r.shadow.radius=1.45,r.shadow.camera.updateProjectionMatrix(),i.add(r,r.target);for(let h=0;h<3;h++)PB(i,h,e);let o=wi(829),a=[],A=[];for(let h=0;h<4600;h++){let l=o()*ti,d=97+o()*129,u=En(l)*d,p=-Ks(l)*d,m=vt(u,p)*.6+_B(0,(d-120)*(.05+.098*En(l*7+1.2)))+Rt(u*.04,p*.04)*6-.4;if(d<125&&vt(u,p)<1||u>40&&vt(u,p)>11&&d<137)continue;let g=4+o()*14,f=.145*g,B=new de(h%3?2377813:5467509).multiplyScalar(.62+o()*.7);a.push(u-Ks(l)*f,m-6,p-En(l)*f,u+Ks(l)*f,m-6,p+En(l)*f,u,m+g,p);for(let E=0;E<3;E++)A.push(B.r,B.g,B.b)}let c=new je;return c.setAttribute("position",new Ue(a,3)),c.setAttribute("color",new Ue(A,3)),i.add(new nt(c,new yn({side:Ct,vertexColors:!0}))),{clock:t,dark:e,change(h){e.value=h?1:0,i.fog.color.set(h?2639974:12768742),s.color.set(h?11323903:16775411),s.intensity=h?.86:1.87,s.groundColor.set(h?4548236:9023444),r.color.set(h?7976956:16765854),r.intensity=h?1.14:2.23}}}function fu(i){let e=wi(129),t=[],n=[];for(let a=0;a<430;a++)t.push((e()-.5)*62,e()*19,(e()-.5)*62),n.push(.55+e()*.95);let s=new je;s.setAttribute("position",new Ue(t,3)),s.setAttribute("size",new Ue(n,1));let r=new Pt({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
 attribute float size;uniform float time; varying float a;
 void main(){vec3 p=position;
 p.x=mod(p.x+time*.51+sin(time*.55+p.z)*.6-cameraPosition.x+31.,62.)-31.+cameraPosition.x;
 p.y=mod(p.y-time*size*.74,19.)+.12;
 p.z=mod(p.z+time*.14-cameraPosition.z+31.,62.)-31.+cameraPosition.z;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(size*22./max(1.,-mv.z),1.,5.);a=smoothstep(.45,3.,-mv.z)*(.64-.008*abs(mv.z));}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,.98,.92,a*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5))));}"}),o=new Rr(s,r);return o.frustumCulled=!1,o.renderOrder=5,i.add(o),(a,A)=>{r.uniforms.time.value=a,s.setDrawRange(0,A?180:430)}}var GB=`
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
`;function NB(){let i=new In({vertexColors:!0,side:Ct});i.name="Turna \xB7 ceviz, kar ve \u0131\u015F\u0131kl\u0131 pencereler";let e=`varying vec3 vCabinPoint; varying vec3 vCabinInfo;
`;return i.onBeforeCompile=t=>{t.vertexShader=e+`attribute vec3 cabin;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCabinPoint=position;vCabinInfo=cabin;`),t.fragmentShader=e+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+GB)},i.customProgramCacheKey=()=>"turna-winter-1",i}function kB(i,e,t,n,s){let a=(A,c,h,l,d,u,p)=>{let m=i.length/3,g=127/Math.hypot(l,d,u);return i.push(A,c,h),e.push(Math.round(l*g),Math.round(d*g),Math.round(u*g)),t.push(Math.round(p*.92),Math.round(p*.975),p),n.push(6,0,0),m};for(let A of[-1,1])for(let c of[-1,1]){let h;for(let l=0;l<=24;l++){let d=l/24,u=5.87*d,p=5.76-.54*u,m=.026*Math.sin(25*d+c)+.019*Math.cos(41*d+A),g=[a(A*u,p+.565,c*6.76,.54*A,1,0,255),a(A*u,p+.541+m,c*6.94,.54*A,.92,c*.75,253),a(A*u,p+.41+m,c*(7+m),.54*A,.3,c,242),a(A*u,p+.245+m*2,c*6.87,.54*A,-1,c,225)];if(h)for(let C=0;C<3;C++){let Q=h[C],v=g[C],y=g[C+1],x=h[C+1];A*c===1?s.push(Q,x,v,x,y,v):s.push(Q,v,x,v,y,x)}if(h=g,l<2||l===24||Math.sin(12.3*l+c*A)<.03)continue;let f=.028+.025*Math.sin(l*1.7)**2,B=.2+.26*Math.sin(l*7.4)**2,E=i.length/3;for(let C=0;C<5;C++){let Q=C*Math.PI*.4,v=Math.cos(Q),y=Math.sin(Q);a(A*u+f*v,p+.34+m,c*6.93+f*y,v,-.12,y,247)}let w=a(A*u,p+.34+m-B,c*6.93,0,-1,0,190);for(let C=0;C<5;C++)s.push(E+C,E+(C+1)%5,w)}}}function du(i,e,t,n,s){let r=new DataView(i,e,t*16),o=[],a=[],A=[],c=[],h=new de;for(let p=0;p<t;p++){let m=p*16,g=r.getUint8(m+12);for(let w=0;w<3;w++)o.push(r.getInt16(m+2*w,!0)*5e-4),a.push(r.getInt8(m+6+w));let f=r.getUint8(m+9),B=r.getUint8(m+10),E=r.getUint8(m+11);c.push(g,g===1?f/255:0,g===1?B/255:0),h.setRGB(f/255,B/255,E/255,Gt),A.push(Math.round(h.r*255),Math.round(h.g*255),Math.round(h.b*255))}let l=Array.from(new Uint16Array(i,e+t*16,n));s&&kB(o,a,A,c,l);let d=new je;if(d.setIndex(l),d.setAttribute("position",new Ue(o,3)),d.setAttribute("normal",new Dr(a,3,!0)),d.setAttribute("color",new Ui(A,3,!0)),d.setAttribute("cabin",new Ue(c,3)),d.computeBoundingSphere(),!s)return d;let u=new je;for(let[p,m]of Object.entries(d.attributes))u.setAttribute(p,m);return u.setIndex(d.index),u.boundingSphere=d.boundingSphere.clone(),u.setDrawRange(0,s),[d,u]}async function gu(i){let e=await fetch("./assets/turna-lodge.bin");if(!e.ok)throw Error("Turna Kona\u011F\u0131 y\xFCklenemedi ("+e.status+")");let t=await e.arrayBuffer(),[n,s,r,o,a,A]=new Uint32Array(t,0,6),c=24+s*16+r*2;if(n!==827081812||c+a*16+A*2!==t.byteLength)throw Error("Ge\xE7ersiz Turna modeli");let[h,l]=du(t,24,s,r,o),d=du(t,c,a,A,0),u=new qt,p=new _r,m=NB();u.name=zs.name,u.position.set(zs.x,zs.y,zs.z);for(let[g,f]of[[h,0],[l,54],[d,96]]){let B=new nt(g,m);B.name=zs.name+" \xB7 "+f,B.receiveShadow=!0,B.castShadow=!0,B.matrixAutoUpdate=!1,B.visible=!f,p.addLevel(B,f,.09)}return u.add(p),i.add(u),u}function pu(i){let e=[],t=[],n=wi(550),s=(u,p,m,g,f,B,E,w=0)=>{let C=new Un(g,f,B);C.rotateY(w),C.translate(u,p,m),e.push(lo(C,E))},r=(u,p,m,g,f,B,E,w=16)=>{let C=new Li(g,f,B,w);C.translate(u,p,m),t.push(lo(C,E))};for(let u=0;u<39;u++){let p=13.27+u*.244,m=.54+.006*(n()-.5);s(.02*(n()-.5),m,p,3.5+n()*.042,.112,.233,new de(11302482).multiplyScalar(.59+n()*.5),.001*(n()-.5));for(let g of[-1,1]){r(g*1.408,m+.057,p,.018,.02,.004,3419432,6);let f=.08+n()*.37;s(g*(1.75-f/2),m+.056,p,f,.028+n()*.034,.208,16119541)}}for(let u of[-1,1]){s(1.39*u,.398,17.91,.19,.192,9.54,5387048);for(let p=0;p<4;p++){let m=u*1.64,g=13.36+p*2.82;r(m,-.66,g,.121,.142,3.5,6374449);for(let f=0;f<4;f++)r(m,.78+.033*f,g,.135,.135,.03,12491365);if(r(m,1.108,g,.127,.14,.062,16382719),!p||p===3){r(m,1.186,g,.097,.115,.12,2897728),r(m,1.348,g,.078,.086,.215,16756795,8),r(m,1.501,g,.025,.14,.11,3160133,8);for(let f of[-1,1])for(let B of[-1,1])r(m+.061*f,1.344,g+.061*B,.009,.009,.22,3485477,5)}}for(let p=0;p<3;p++){let m=u*1.64,g=13.36+p*2.82,f=new Pi(new _(m,.84,g),new _(m,.45,g+1.41),new _(m,.84,g+2.82));t.push(lo(new Gi(f,12,.024,6),12097644))}}let o=new en({vertexColors:!0,normalMap:ni("timber"),normalScale:new Qe(.7,.7),roughness:.78});o.normalMap.repeat.set(1.4,.36),o.onBeforeCompile=u=>{u.vertexShader=`varying vec2 deck;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
deck=position.xz;`),u.fragmentShader=`varying vec2 deck;
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  diffuseColor.rgb*=.67+.63*texture2D(normalMap,vNormalMapUv).a;
  vec2 dv=vec2(abs(deck.x)-1.64,abs(deck.y-17.59)-4.23);
  totalEmissiveRadiance+=vec3(.36,.113,.023)*exp(-1.9*dot(dv,dv));`)},Xi(i,Bi(e),o);let a=new en({vertexColors:!0,roughness:.76});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vColor.r>.94&&vColor.g<.52)totalEmissiveRadiance+=vec3(1.36,.59,.12);`)},Xi(i,Bi(t),a);let A=new Pt({depthWrite:!1,transparent:!0,blending:Zr,vertexShader:`
 varying vec2 coord;void main(){coord=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;p.z+=.135;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 coord;void main(){float d=dot(coord,coord);gl_FragColor=vec4(1.,.64,.22,.47*exp(-6.4*d));}"}),c=new Zn(.86,.86);for(let u of[-1,1])for(let p of[13.36,21.82]){let m=new nt(c,A);m.position.set(1.64*u,1.34,p),m.renderOrder=4,i.add(m)}let h=[],l=[];for(let u=0;u<44;u++){let p=ti*n();if(!(Math.abs(Math.sin(p))<.115))for(let m=0;m<16;m++){let g=p+.08*n(),f=Ws(g)*(.962+.09*n()),B=30*Math.sin(g)*f,E=20*Math.cos(g)*f,w=vt(B,E)-.14,C=w+.45+n()*.68,Q=n()*.29-.13;h.push(B-.016,w,E,B+.016,w,E,B+Q,C,E+.12),l.push(.22,.085,.023,.25,.15,.06,.68,.41,.19),n()<.38&&(h.push(B+Q-.028,C-.17,E+.1,B+Q+.028,C-.16,E+.1,B+Q,C+.06,E+.14),l.push(.155,.074,.039,.28,.102,.037,.72,.42,.19))}}let d=new je;d.setAttribute("position",new Ue(h,3)),d.setAttribute("color",new Ue(l,3)),Xi(i,d,new yn({vertexColors:!0,side:Ct}),!1)}function ql(i,e,t,n){let s=n||new Is(t?384:768,{generateMipmaps:!0,minFilter:Pn}),r=new Ss(.075,1400,s);return r.position.set(0,.095,12.9),r.update(i,e),s}function mu(i,e,t){let n=[0,0,0],s=[],r=[0],o=192;for(let u=1;u<=37;u++)for(let p=0;p<o;p++){let m=ti*p/o,g=u/36,f=Ws(m)*g;n.push(Math.sin(m)*30*f,0,Math.cos(m)*20*f),r.push(g);let B=(u-1)*o+1+p,E=(u-1)*o+1+(p+1)%o;u===1?s.push(0,B,E):s.push(B-o,B,E,E,E-o,B-o)}let a=new je;a.setAttribute("position",new Ue(n,3)),a.setAttribute("rad",new Ue(r,1)),a.setIndex(s);let A=Array.from({length:5},()=>new pt(0,0,-999,0)),c=0,h={dark:t,waterMap:{value:ni("water")},refl:{value:e.texture},time:{value:0},hits:{value:A}},l=new Pt({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),d=new nt(a,l);return d.renderOrder=1,i.add(d),{tick(u){h.time.value=u},splash(u,p,m=.68){Number.isFinite(u+p)&&A[c++%5].set(u,p,h.time.value,m)}}}var{PI:Eu,sin:Xs,cos:Zs,min:Zi,max:qs,abs:Bu,sqrt:HB}=Math,Mc=Eu*2,xc=new de,Cu=i=>qs(0,Zi(1,i)),OB=(i,e,t)=>i+(e-i)*t,Qc=(i,e,t)=>i.map((n,s)=>OB(n,e[s],t)),qi=class{constructor(){this.p=[],this.c=[],this.i=[],this.tags=[],this.tag=0}vertex(e,t,n,s,r=1,o=0){let a=typeof s=="number"?xc.setHex(s):s;return this.p.push(e,t,n),this.c.push(a.r*r,a.g*r,a.b*r),this.tags.push(this.tag,o),this.p.length/3-1}patch(e,t,n,s=!0){let r=this.p.length/3,o=t+(s?0:1);for(let a=0;a<=e;a++)for(let A=0;A<o;A++)if(n(a/e,A/t,a,A),a&&A<t){let c=r+(a-1)*o+A,h=c+o,l=(A+1)%o-A;this.i.push(c,h,h+l,c,h+l,c+l)}}oval(e,t,n,s,r,o,a,A=10,c=6,h=0){this.patch(c,A,(l,d)=>{let u=(l-.5)*(Eu-.002),p=Mc*d,m=Zs(u),g=s*Xs(u),f=r*m*Xs(p);this.vertex(e+g*Zs(h)-f*Xs(h),t+f*Zs(h)+g*Xs(h),n+o*m*Zs(p),a)})}tube(e,t,n=6){let s=new _,r=new _,o=new _;this.patch(e.length-1,n,(a,A,c,h)=>{if(h===0){let B=e[qs(0,c-1)],E=e[Zi(e.length-1,c+1)];s.set(E[0]-B[0],E[1]-B[1],E[2]-B[2]).normalize(),c||o.set(0,Bu(s.z)>.92?1:0,Bu(s.z)>.92?0:1),r.crossVectors(o,s).normalize(),o.crossVectors(s,r)}let[l,d,u,p,m=p]=e[c],g=Xs(A*Mc)*p,f=Zs(A*Mc)*m;this.vertex(l+g*r.x+f*o.x,d+g*r.y+f*o.y,u+g*r.z+f*o.z,typeof t=="function"?t(a,A,c):t)})}build(e=1){let t=new je;return t.setAttribute("position",new Ue(this.p,3)),t.setAttribute("color",new Ue(this.c,3)),t.setAttribute("anatomy",new Ue(this.tags,2)),t.setIndex(this.i),t.scale(e,e,e),t.computeVertexNormals(),t.computeBoundingSphere(),t}},nn=[[-201,4,1,1],[-194,4,14,6],[-180,4,17,7],[-156,4,19,10],[-131,4,24,13],[-100,3,32,17],[-63,2,40,22],[-25,1,48,26],[20,1,54,30],[69,0,56,32],[108,0,54,32],[143,0,50,30],[161,0,46,29],[177,1,42,27],[197,2,36,23],[216,2,30,20],[235,1,22,16],[248,1,16,12],[257,2,9,8],[260,3,.5,.6]];function YB(i){let e=Zi(nn.length-2,Math.floor(i)),t=i-e,n=nn[e],s=nn[e+1],r=nn[qs(e-1,0)],o=nn[Zi(nn.length-1,e+2)];return n.map((a,A)=>{let c=a-r[A],h=s[A]-a,l=o[A]-s[A],d=h*c>0?2*h*c/(h+c):0,u=h*l>0?2*h*l/(h+l):0;return a+t*(d+t*(3*h-2*d-u+t*(d+u-2*h)))})}function wu(i,e){let t=0;for(;t<nn.length-2&&i>nn[t+1][0];)t++;let[n,s,r,o]=Qc(nn[t],nn[t+1],Cu((i-nn[t][0])/(nn[t+1][0]-nn[t][0])));return o*HB(qs(0,1-((e-s)/r)**2))}var Cc=[[-1,16051685],[-.71,14936281],[-.41,12901588],[-.23,12895680],[-.1,14125189],[.03,13194602],[.14,12482181],[.31,9545893],[.57,7443074],[.81,5601123],[1,3231049]].map(([i,e])=>[i,new de(e)]);function VB(i,e){let t=1;for(;t<Cc.length-1&&i>Cc[t][0];)t++;let[n,s]=Cc[t-1],[r,o]=Cc[t];if(xc.copy(s).lerp(o,(i-n)/(r-n)),e>153){let a=Cu((e-153)*.015);xc.lerp(new de(i>.5?5399380:i>-.5?10912110:14668982),a*.65)}return xc}function Mu(i){let e=new qi,t=nn.length-1;e.tag=1,e.patch(t*(i?3:1),i?32:10,(r,o)=>{let[a,A,c,h]=YB(r*t),l=Mc*o,d=Xs(l);e.vertex(a,A+c*d,h*Zs(l),VB(d,a),1,d)});function n(r,o,a,A,c=!1){e.tag=c?2:3;let h=a.length-1;e.patch(i?4:1,h*(i?4:1),(l,d,u,p)=>{let m=d*h,g=Zi(h-1,Math.floor(m)),f=Qc(a[g],a[g+1],m-g),[B,E,w]=Qc(Qc(r,o,d),f,l),C=i&&p%2===0,Q=(C?1.22:.78)*(.74+.39*l),v=Math.sign(w||1)*l*(1-l)*(C?5:2);e.vertex(B-4*l*(1-l),E,w+v,A,Q)},!1)}n([-174,-10,0],[-174,18,0],[[-254,-46,0],[-256,-37,0],[-247,-22,0],[-240,-9,0],[-238,4,0],[-241,18,0],[-250,34,0],[-260,51,0],[-257,57,0]],9140589,!0),n([31,51,0],[-46,38,0],[[-9,88,0],[-24,86,0],[-35,81,0],[-46,72,0],[-54,62,0],[-60,52,0]],7240808,!0),n([-116,28,0],[-141,21,0],[[-130,35,0],[-142,38,0],[-148,35,0],[-146,31,0]],6576973,!0),n([-71,-35,0],[-111,-24,0],[[-113,-57,0],[-127,-53,0],[-131,-47,0],[-132,-39,0]],12220763);for(let r of[-1,1]){if(n([145,-21,25*r],[136,-32,19*r],[[85,-33,56*r],[88,-44,51*r],[94,-52,45*r],[114,-54,34*r]],12025700),n([6,-46,13*r],[-12,-42,12*r],[[-36,-71,30*r],[-47,-69,27*r],[-52,-65,23*r],[-46,-59,16*r]],12484709),!i)continue;e.tag=0;let o=(A,c,h=1)=>{let l=new fi(A.map(d=>new _(...d)));e.tube(l.getPoints(2*(A.length-1)).map(({x:d,y:u,z:p})=>[d,u,r*(h+wu(d,u)),qs(.08,p)]),c,6)};o([[173,31,.1],[158,21,.95],[149,10,1.15],[147,-5,1.4],[152,-20,1.35],[167,-35,.1]],5258810),o([[172,28,.1],[160,20,.95],[152,10,1.4],[150,-5,2.2],[155,-20,1.8],[169,-34,.1]],15314818),o([[180,14,.15],[170,4,.78],[169,-9,.85],[175,-22,.65],[187,-30,.16]],9195851),o([[259,2,.55],[252,0,1.1],[239,-5,1.2],[226,-9,1.3],[211,-13,1.55],[205,-12,.15]],3612193),o([[258,-.5,.7],[252,-2.5,1.1],[239,-7.4,1.2],[226,-11.5,1.3],[211,-15.4,.9],[206,-14,.1]],15253404),o([[190,-26,.1],[213,-26,1],[227,-20,.8],[236,-15,.15]],15454123),e.oval(239,9,14*r,2.4,1.25,1.3,4405554,9,4,.22);let a=wu(212,12);e.oval(212,12,r*a,10.9,10.6,3.9,2108456,16,8),e.oval(212,12,r*(a+1.3),9.4,9.15,3.75,14527839,16,8),e.oval(213,12.3,r*(a+2.75),6.4,6.25,3.2,529434,16,7),e.oval(214.7,15.2,r*(a+5.54),1.75,1.5,.76,16580607,10,5)}let s=e.build(.001);return s.boundingSphere.radius+=.06,s}var zB=`
varying vec4 vTrout;
vec3 scaleHash(vec2 cell) {
  vec3 p=fract(cell.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+31.32);
  return fract((p.xxy+p.yxx)*p.zyx);
}
`,JB=`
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
`;function xu(i,e,t){let n=new Or({color:i?16777215:10084829,vertexColors:!0,side:Ct,specular:i?6782082:4417127,shininess:i?64:22});return n.customProgramCacheKey=()=>i?"turna-trout-detail":"turna-trout-shoal",n.onBeforeCompile=s=>{s.uniforms.troutPhase=e,s.uniforms.troutBend=t,s.vertexShader=`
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
      `),i&&(s.fragmentShader=zB+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+JB).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        if(style>.5&&style<1.5){
          float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
          diffuseColor.rgb+=rim*vec3(.045,.13,.155);
          diffuseColor.rb+=vec2(.1,.067)*(1.-smoothstep(0.,.32,abs(hFish)))*(.28+rim);
        }
      `))},n}function Qu(){let i={value:0},e={value:.036},t=new nt(Mu(!0),xu(!0,i,e));t.name="G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131";let n=-1;return t.userData.swim=(s,r=1)=>{let o=qs(0,Zi(4,r));n>=0&&s>=n?i.value+=(s-n)*o*8.4:i.value=s*o*8.4,n=s,e.value=.05*Zi(1.25,o)/(1+.24*o)},t}function Du(i){let e={value:0},t={value:.032},n=new Sn(Mu(!1),xu(!1,e,t),i);return n.instanceMatrix.setUsage(mi),n.name="K\u0131y\u0131daki alabal\u0131klar",n.userData.swim=s=>{e.value=s*6.8},n}var{PI:$l,cos:Ei,sin:Wt,max:bC,min:vu,atan2:jl,hypot:WB}=Math,Dc=2*$l;function yu(i,e,t,n){let s=e?7817008:9656889,r=e?9458738:10840130,o=e?6043950:9458226,a=13144935,A=3155752,c=15057559,h=2431772,l=12754549,d=t?12:7,u=t?8:5,p=(C,Q,v=u)=>i.tube(C,Q,v),m=(C,Q,v,y,x,M,b,F=0)=>i.oval(C,Q,v,y,x,M,b,d,u,F);p([[-.72,1.05,0,.01],[-.66,1.06,0,.162,.118],[-.54,1.048,0,.243,.203],[-.34,1.01,0,.258,.212],[-.14,.99,0,.272,.193],[.09,.99,0,.292,.206],[.3,1,0,.299,.216],[.44,1.035,0,.238,.163],[.54,1.058,0,.137,.128],[.6,1.07,0,.035]],(C,Q)=>Wt(Q*Dc)>.48?s:Wt(Q*Dc)<-.77?a:r,t?17:10),m(-.628,1.054,0,.101,.18,.143,c,-.16),i.tag=4,p([[-.644,1.206,0,.046],[-.72,1.16,0,.058],[-.744,1.065,0,.044],[-.735,1.002,0,.006]],s),i.tag=0;for(let C of[-1,1]){let Q=-.505+C*.092,v=.383-C*.085,y=.142*C,x=n(Q,y),M=n(v,y);p([[-.506,1.238,y*.68,.024],[-.472,1.079,y*.72,.185,.124],[-.463,.896,y*.78,.177,.114],[-.395,.712,y*.82,.108,.076],[Q-.058,.473+x*.3,y,.057,.053],[Q-.065,.442+x*.35,y,.042],[Q-.016,.143+x,y,.031],[Q-.025,.102+x,y,.041],[Q+.006,x+.024,y,.026]],(b,F,L)=>L>4?o:r),p([[.326,1.157,y*.62,.056],[.28,.931,y*.74,.141,.114],[.283,.734,y*.83,.082,.067],[v,.5+M*.36,y,.049],[v,.46+M*.42,y,.042],[v-.017,.143+M,y,.028],[v-.019,.099+M,y,.035],[v+.012,M+.023,y,.031]],(b,F,L)=>L>3?o:r);for(let[b,F]of[[Q,x],[v,M]])p([[b+.021,F-.04,y,.066,.046],[b+.021,F+.034,y,.066,.044],[b+.003,F+.075,y,.034,.033]],A)}i.tag=1;let f=i.tags.length,B=new de(r),E=new de(o);p([[.285,1.02,0,.192,.157],[.38,1.118,0,.234,.177],[.474,1.233,0,.215,.156],[.594,1.395,0,.173,.123],[.67,1.51,0,.114,.094],[.737,1.56,0,.086]],(C,Q)=>Wt(Q*Dc)<-.56&&!e?a:B.setHex(r).lerp(E,vu(1,1.65*C)),d);for(let C=f;C<i.tags.length;C+=2)i.tags[C+1]=vu(1,(C-f)/(d*2)*.335);i.tag=2,m(.72,1.52,0,.162,.151,.111,r,-.22),p([[.733,1.512,0,.126,.102],[.84,1.49,0,.104,.081],[.949,1.422,0,.074,.065],[1.016,1.39,0,.056,.054]],(C,Q)=>Wt(Q*Dc)<-.4?c:s,d),m(1.016,1.394,0,.052,.045,.056,h,-.59),t&&m(.93,1.376,0,.1,.024,.048,c,-.43);for(let C of[-1,1]){if(t&&(m(.825,1.546,C*.088,.037,.025,.013,c,-.25),m(.827,1.548,C*.096,.024,.019,.013,h,-.25),m(.833,1.555,C*.109,.0045,.0045,.0045,16774875)),i.tag=3,p([[.682,1.594,C*.076,.03,.021],[.627,1.68,C*.148,.055,.031],[.564,1.736,C*.206,.04,.028],[.526,1.776,C*.232,.004]],s),t&&p([[.676,1.62,C*.096,.01,.008],[.64,1.686,C*.166,.033,.02],[.558,1.74,C*.222,.001]],c),i.tag=2,!e)continue;let Q=v=>p(v.map(([y,x,M,b])=>[y,x,C*M,b]),l,t?7:4);Q([[.747,1.612,.064,.034],[.743,1.76,.124,.029],[.681,1.915,.201,.026],[.598,2.022,.268,.022],[.458,2.136,.328,.017],[.391,2.206,.342,.002]]),Q([[.741,1.738,.119,.019],[.844,1.816,.146,.015],[.901,1.901,.128,.002]]),Q([[.69,1.878,.196,.018],[.746,1.997,.205,.014],[.747,2.096,.204,.001]]),Q([[.605,2.016,.26,.017],[.596,2.147,.271,.012],[.572,2.236,.295,.001]]),Q([[.496,2.096,.304,.016],[.423,2.131,.414,.011],[.36,2.184,.47,.001]])}let w=i.build();return w.boundingSphere.radius+=.6,w}function Su(i,e,t,n){let s=new In({vertexColors:!0,side:Ct});return s.customProgramCacheKey=()=>n,s.onBeforeCompile=r=>{r.uniforms.wildTime=t,r.vertexShader=`uniform float wildTime;
attribute vec2 anatomy;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+i).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e)},s}function KB(i){return Su(`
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
  `,i,"turna-deer")}function XB(){let i=new qi,e=4010029,t=3155240,n=8347202;i.tube([[-.39,.01,0,.014,.105],[-.24,.004,0,.025,.08],[-.155,0,0,.057],[.016,.007,0,.081],[.157,.036,0,.067],[.233,.044,0,.05],[.259,.041,0,.028]],(s,r,o)=>o<4?t:n,7),i.tube([[.238,.045,0,.023],[.28,.048,0,.018],[.3,.027,0,.003]],13076788,4);for(let s of[-1,1]){let r=[[.032,-.192,.134,.014],[.19,-.208,.093,.043],[.39,-.195,.066,.069],[.565,-.168,.112,.069],[.715,-.116,.093,.052],[.828,-.064,.073,.038]];i.tag=s,i.patch(r.length-1,3,(o,a,A)=>{let[c,h,l,d]=r[A];i.vertex(h+(l-h)*a,d+.023*Wt(a*$l),c*s,A>3?t:a>.6?e:n,1,o)},!1);for(let o=0;o<6;o++){let a=o/5,A=.136*a-.067,c=.867+.075*Wt($l*a),h=i.p.length/3;i.vertex(A-.022,.04,s*.82,t,1,1),i.vertex(A+.022,.04,s*.82,t,1,1),i.vertex(A-.054,.057,c*s,t,1,1),i.i.push(h,h+1,h+2)}}return i.build()}function ZB(i){return Su(`
    float tick=wildTime+float(gl_InstanceID)*3.32;
    float wSign=anatomy.x;
    float flap=smoothstep(.52,.92,sin(tick*.87));
    float sweep=flap*.65*sin(13.4*tick-.56*anatomy.y)+.062*sin(tick*1.25);
    mat2 wingR=mat2(cos(sweep),-wSign*sin(sweep),wSign*sin(sweep),cos(sweep));
    if(wSign!=0.)objectNormal.yz=wingR*objectNormal.yz;
  `,`
    if(wSign!=0.)transformed.yz=wingR*transformed.yz;
  `,i,"turna-eagle")}function Iu(i,e){let t={value:0},n=KB(t),s=[[-23.9,-16.8,-.17,1.09],[-20.25,-17.12,-2.96,.94]].map(([c,h,l,d],u)=>{let p=e(c,h),m=(E,w)=>(e(c+d*(E*Ei(l)+w*Wt(l)),h+d*(w*Ei(l)-E*Wt(l)))-p)/d,g=yu(new qi,!u,!1,m),f=yu(new qi,!u,!0,m),B=new nt(g,n);return B.position.set(c,p,h),B.rotation.y=l,B.scale.setScalar(d),B.castShadow=!0,B.receiveShadow=!0,B.name=u?"Geyik":"K\u0131z\u0131l geyik",i.add(B),{mesh:B,near:f,low:g}}),r=new Sn(XB(),ZB(t),3);r.name="Da\u011F kartallar\u0131",r.instanceMatrix.setUsage(mi),r.boundingSphere=new bt(new _(0,11,-25),39);let o=Du(6);o.boundingSphere=new bt(new _(0,-.28,9.65),6.7),i.add(r,o);let a=new Qt;function A(c,h,l,d,u,p,m,g,f){a.position.set(l,d,u),a.rotation.set(f,m,g,"YZX"),a.scale.setScalar(p),a.updateMatrix(),c.setMatrixAt(h,a.matrix)}return function(h,l,d,u=!1){t.value=l;let p=d.position;for(let m of s){let g=m.mesh,f=g.position.distanceToSquared(p);g.visible=f<8100;let B=(u?12:20)+(g.geometry===m.near?2:0);g.geometry=f<B*B?m.near:m.low}r.count=u?2:3;for(let m=0;m<r.count;m++){let g=l*(.148+m*.024)+m*1.92-1.17,f=23-m*3,B=Ei(g)*f,E=-25+Wt(g)*12-m*1.7,w=jl(-Ei(g)*12,-Wt(g)*f);A(r,m,B,10+m*2+Wt(g*2.1)*1.54,E,1.17-m*.11,w,.073*Ei(2.1*g),.23+.11*Wt(.65*l+m))}if(r.instanceMatrix.needsUpdate=!0,o.visible=o.boundingSphere.center.distanceToSquared(p)<(u?256:625),!!o.visible){o.count=u?3:6,o.userData.swim(l);for(let m=0;m<o.count;m++){let g=(.286+.022*m)*l+m*2.86,f=4.15-.42*m,B=2.12-.15*m,E=-f*Wt(g),w=B*Ei(g),C=(m%2?1:-1)*1.32+Ei(g)*f,Q=10.35-.63*m+B*Wt(g),v=-.25-.042*m+.067*Wt(g*3.1);A(o,m,C,v,Q,1.13-.085*m,jl(-w,E),jl(.21*Ei(g*3.1),WB(E,w)),.11*Wt(g))}o.instanceMatrix.needsUpdate=!0}}}async function bu(){let i=matchMedia("(pointer: coarse)").matches,e=new Tr,t=new mc({canvas:document.querySelector("#view"),antialias:!0,powerPreference:"high-performance",alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.type=Xr,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;let n=new qt,s=new Nt(64,innerWidth/innerHeight,.032,1420);n.add(s),e.add(n),n.position.set(0,.6,14.4),s.position.y=1.61,s.rotation.order="YXZ",s.rotation.x=-.097;let r=()=>{t.xr.isPresenting||(s.aspect=innerWidth/innerHeight,s.fov=s.aspect<.89?78:s.aspect>1.94?57:64,s.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,i?1.45:1.7)),t.setSize(innerWidth,innerHeight,!1))};r(),addEventListener("resize",r);let o,a=new Promise(C=>o=C);uc.onLoad=o;let A=gu(e),c=uu(e),h=Au(e);pu(e),await Promise.all([A,a]);let l=new Nt;function d(){s.updateWorldMatrix(!0,!1),s.matrixWorld.decompose(l.position,l.quaternion,l.scale),l.updateMatrixWorld()}d(),h(l,i,!0);let u=ql(t,e,i),p=e.children.length,m=mu(e,u,c.dark);function g(C){c.change(C);let Q=e.children.slice(p).filter(v=>v.visible);for(let v of Q)v.visible=!1;h(l,i,!0);try{ql(t,e,i,u)}finally{for(let v of Q)v.visible=!0}}let f=Iu(e,vt),B=fu(e);function E(C,Q,v=i){h(l,v),c.clock.value=Q,m.tick(Q),f(C,Q,l,v),B(Q,v),t.render(e,s)}return{cam:s,scene:e,renderer:t,head:l,rig:n,headPose:d,water:m,draw:E,info:()=>({...t.info.render,...t.info.memory,...e.userData.forest}),low:i,resize:r,setNight:g}}var hn=(i,e,t)=>new _(i,e,t),qB=hn(0,1,0),St=14787923,Nn=10928070,ft=1320242,Ht=1270889,eA=13998168;var js=15223333,tA=16774093,er=2*Math.PI,jB=11982226,Ao=1.97,Ci=hn(-.113,-.134,.034),ji=.064,$i=hn(-.39,1.49,14.02),kn=hn(.37,1.57,14.035),tr=["Bak\u0131r ka\u015F\u0131k","G\xFCm\xFC\u015F yem","K\u0131z\u0131l sinek"],$s=[[-.032,-.11,-.063],[-.415,-.054,-.031],[-.799,-.041,-.021],[-1.124,-.031,-.015],[-1.41,-.024,-.011],[-1.65,-.019,-.008],[-1.823,-.016,-.007],[-Ao,-.012,-.005]];function ii(){let i=[];function e(c,h,l=0,d=0,u=0){let p=new de(h),m=c.getAttribute("position").count,g=new Ui(new Uint8Array(m*3),3,!0);for(let f=0;f<m;f++)g.setXYZ(f,p.r,p.g,p.b);c.setAttribute("color",g),c.deleteAttribute("uv"),i.push(c.translate(l,d,u))}function t(c,h,l,d,u=l,p=10,m=1,g=!1){let f=hn(...h).sub(hn(...c)),B=f.length(),E=new xt().setFromUnitVectors(qB,f.normalize());e(new Li(u,l,B,p,m,g).applyQuaternion(E),d,(c[0]+h[0])/2,(c[1]+h[1])/2,(c[2]+h[2])/2)}function n(c,h,l,d,u,p,m=0,g=18){e(new Hr(d,u,d<.022?4:5,d<.022?Math.min(12,g):g).rotateY(m),p,c,h,l)}function s(c,h,l,d){e(new Gr(1,5).scale(d,61e-5,1).rotateY(Math.PI/2).rotateZ(c),9394475,Math.cos(c)*l,Math.sin(c)*l,h)}function r(c,h,l,d=9,u=14){let p=new fi(c.map(E=>hn(...E))),m=new Gi(p,u,1,d,!1),g=m.getAttribute("position"),f=hn(),B=hn();for(let E=0;E<=u;E++){p.getPointAt(E/u,f);let w=E/u*(h.length-1),C=Math.min(h.length-2,Math.floor(w)),Q=ei.lerp(h[C],h[C+1],w-C);for(let v=0;v<=d;v++){let y=E*(d+1)+v;B.fromBufferAttribute(g,y).sub(f).multiplyScalar(Q).add(f),g.setXYZ(y,B.x,B.y,B.z)}}m.computeVertexNormals(),e(m,l)}function o(c,h,l,d,u,p,m,g=12){e(new ln(1,g,Math.ceil(g*.615)).scale(d,u,p),m,c,h,l)}function a(c,h,l,d,u,p,m){e(new Un(d,u,p),m,c,h,l)}function A(c,h){let l=Bi(i);for(let u of i)u.dispose();let d=new nt(l,c);return d.name=h,d}return{beam:t,ring:n,oval:o,box:a,pore:s,curve:r,mesh:A,add:e}}function $B(i){let e=ii(),t=1590097,n=1387575,s=859688,r=4218986,o=15169841;e.oval(.046,0,.038,.0255,.044,.071,t,16),e.oval(.041,.016,.053,.022,.028,.058,t),e.oval(.027,.023,.022,.021,.018,.053,t);let a=[[.049,-.002,.051],[.071,-.008,.094],[.104,-.025,.136],[.157,-.075,.214],[.21,-.143,.325]];e.curve(a,[.039,.044,.046,.049,.056],t,14,12),e.beam([.092,-.019,.121],[.117,-.036,.155],.051,s,.054,18),e.beam([.102,-.026,.135],[.108,-.03,.143],.054,o,.055,18),e.beam([.112,-.032,.147],[.116,-.035,.154],.055,r,.056,18),e.curve([[.112,-.033,.15],[.127,-.044,.173],[.153,-.069,.208],[.211,-.147,.349]],[.058,.063,.059,.073,.091],2381671,14,12);for(let A=0;A<4;A++){let c=[-.016,.011,.038,.09][A],h=[.0136,.0138,.0131,.0119][A],l=A===3?.005:0,d=[[.053,-.009,c+.005],[.029,-.029,c],[.005,-.036,c],[-.017,-.032,c],[-.034,-.011,c],[-.034,.01-l,c-.002],[-.025,.023-l,c-.004],[-.019,.027-l,c-.005]];e.curve(d,[h*.91,h,h,h*.98,h,h,h*.96,h*.93,h*.91,h*.87,h*.75],A===0?t:n,10,18),e.oval(-.019,.027-l,c-.005,h*.89,h*.89,h*.9,A===0?t:n,11);let u=[[.008,-.035-h,c],[-.019,-.032-h*.87,c],[-.034-h,-.011,c],[-.034-h*.91,.01-l,c-.002],[-.025-h*.68,.023+h*.72-l,c-.004]];e.curve(u,[2e-4,77e-5,79e-5,6e-4,2e-4],A===0?o:r,4,9)}return e.curve([[.05,.011,.07],[.036,.027,.036],[.023,.034,.011],[.009,.035,-.017],[-.006,.034,-.036],[-.011,.031,-.047]],[.023,.023,.022,.021,.02,.019,.018,.016,.014,.011],t,12,20),e.curve([[.002,.05,-.031],[.008,.054,-.017],[.019,.055,.003],[.027,.052,.016],[.037,.047,.033]],[3e-4,.001,.001,.001,3e-4],r,5,10),e.oval(-.01,.032,-.044,.015,.014,.019,n,14),e.mesh(i,"K\u0131\u015F eldiveni")}function e0(i){let e=ii(),t=(s,r,o,a,A=o)=>e.beam([0,0,s],[0,0,r],o,a,A,16,1,Math.abs(s-r)<.003);t(.356,.306,.019,ft,.024),t(.336,.329,.0224,St),t(.312,.208,.024,eA,.02),t(.224,.127,.0185,Ht),t(.222,.206,.021,St,.02),t(.155,.132,.019,Nn),t(.135,.067,.022,ft,.019),t(.126,.118,.0225,Ht),t(.105,-.093,.021,eA,.019),t(-.091,-.115,.02,ft,.017),t(-.112,-.125,.0175,St,.017),t(-.125,-.164,.017,Ht,.0135);for(let s of[.147,.137,.082,.072,-.101,-.112,-.139])t(s,s-.0025,s<0?.0208:.0225,St);for(let s=0;s<12;s++)t(.302-s*.008,.301-s*.008,.024-3e-4*s,10709044);for(let s=0;s<17;s++)t(.096-s*.0108,.0954-s*.0108,.0212-113e-6*s,11498810);for(let s=0;s<81;s++){let r=2.39996*s,o=s<54?.101-s*.0035:.306-(s-54)*.0036,a=o<.2?.021-(.104-o)*.0101:.0239-(.31-o)*.034;e.pore(r,o,a+12e-5,.001+9e-4*Math.sin(s*7.2))}e.beam([0,-.012,.068],[0,-.088,.068],.01,ft,.012),e.beam([0,-.088,.068],[0,-.111,.036],.012,ft,.017),e.oval(0,-.133,.037,.034,.039,.056,Ht,16),e.oval(0,-.136,.066,.028,.032,.035,ft),e.beam([-.041,-.134,.034],[.041,-.134,.034],.029,ft,.029,18);for(let s of[-1,1]){e.ring(.041*s,-.134,.034,.023,.0021,St,Math.PI/2),e.oval(.042*s,-.134,.034,.003,.017,.017,Ht);for(let r=0;r<3;r++){let o=r*er/3;e.oval(.043*s,-.134+Math.cos(o)*.02,.034+Math.sin(o)*.02,.002,.002,.002,Nn,6)}}let n=(s,r,o,a,A=o)=>e.beam([0,-.134,s],[0,-.134,r],o,a,A,18);n(.032,-.032,.023,ft,.04),n(-.035,-.04,.041,St),n(-.031,-.08,.031,jB);for(let s=0;s<7;s++)n(-.039-s*.006,-.041-s*.006,.0314,s%2?10599311:13426592);return n(-.076,-.081,.038,St),n(-.081,-.087,.028,ft,.021),n(-.087,-.093,.018,Ht,.009),e.mesh(i,"Mantar sap ve makine")}function t0(i){let e=ii();for(let s of[-1,1])e.beam([s*.032,0,.02],[s*.052,0,-.027],.009,Ht,.007),e.oval(s*.052,0,-.031,.009,.011,.012,ft),e.oval(s*.061,0,-.031,.002,.006,.006,St,8);let t=s=>[Math.cos(s)*.052,Math.sin(s)*.048,-.032-Math.sin(s)*.069];for(let s=0;s<14;s++)e.beam(t(Math.PI*s/14),t(Math.PI*(s+1)/14),.0018,Nn,.0018,6);let n=e.mesh(i,"Misina teli");return n.position.set(0,-.134,-.019),n}function n0(i){let e=ii();e.beam([-.042,0,0],[-.065,0,0],.011,St,.009,14),e.beam([-.065,0,0],[-.078,ji,0],.008,Nn,.006,12),e.beam([-.078,ji,0],[Ci.x-.015,ji,0],.007,St,.007,12),e.oval(Ci.x,ji,0,.026,.014,.019,ft,16),e.oval(Ci.x-.024,ji,0,.002,.006,.007,St);let t=e.mesh(i,"Sarma kolu");return t.position.set(0,Ci.y,Ci.z),t}function i0(i){let e=ii(),t=Ao,n=l=>.0125-.0097*(l/t);e.beam([0,0,-.145],[0,0,-t],n(.145),1333085,n(t),10,38);for(let l of[.184,.191,.213,.25,.254,.689,.697,.705,1.155,1.161,1.173,1.9,1.93,1.96])e.beam([0,0,-l],[0,0,-l-.005],n(l)+5e-4,l>1.89?tA:St);for(let l=1;l<$s.length;l++){let[d,u,p]=$s[l],m=-p;e.ring(0,u,d,m,.0015,Nn),e.ring(0,u,d,m-.0013,88e-5,ft);for(let g of[-1,1])e.beam([0,0,d+.035],[g*m*.8,u+m*.56,d],.0014,ft,.001,5);for(let g=0;g<3;g++){let f=d+.026+.008*g;e.beam([0,0,f],[0,0,f+.008],n(-f)+86e-5,g===1?St:ft)}}let s=e.mesh(i,"Karbon kam\u0131\u015F"),r=s.geometry.attributes.position,o=r.array.slice();r.setUsage(mi),s.geometry.boundingSphere=new bt(hn(0,-.12,-1.05),1.18);let a=-5,A=-5;function c(l,d){if(Math.abs(l-a)+Math.abs(d-A)<45e-5)return;a=l,A=d;let u=r.array,p=.6*(l*l+d*d)/t;for(let m=0;m<o.length;m+=3){let g=o[m+2],f=-g/t,B=f*f*(1.5-.5*f);u[m]=o[m]+l*B,u[m+1]=o[m+1]+d*B,u[m+2]=g+p*f*B}r.needsUpdate=!0}function h(l,d){let[u,p]=$s[l],m=-u/t,g=m*m*(1.5-.5*m);return d.set(a*g,p+A*g,u+.6*(a*a+A*A)/t*m*g)}return{obj:s,bend:c,eye:h}}function s0(i){let e=ii();for(let[o,a,A]of[$i,kn]){let c=A+.06;e.beam([o,.597,c],[o,.63,c],.083,ft,.069,12),e.beam([o,.63,c],[o,a-.094,c],.021,Ht,.021,14);for(let h of[.666,.92,a-.149])e.beam([o,h,c],[o,h+.024,c],.024,St,.024,14);for(let h=0;h<4;h++)e.oval(o+.054*Math.sin(h*er/4),.634,c+.054*Math.cos(h*er/4),.0045,.0045,.0045,Nn,6)}let{x:t,y:n,z:s}=$i;e.beam([t,n-.13,s+.06],[t,n-.061,s+.06],.03,ft),e.box(t,n-.058,s,.338,.065,.184,Ht),e.box(t,n-.023,s,.344,.009,.188,St),e.box(t,n-.014,s,.33,.011,.178,ft);for(let o of[-1,1])e.box(t,n-.003,s+o*.09,.346,.032,.009,Ht);for(let o of[-1.5,-.5,.5,1.5])e.box(t+o*.112,n-.004,s,.009,.033,.175,Ht);e.box(t,n-.046,s+.096,.057,.039,.011,St),e.box(t,n-.05,s+.103,.036,.017,.005,ft);let r=kn;e.beam([r.x,r.y-.114,r.z+.06],[r.x-.017,r.y-.081,r.z+.19],.015,Ht);for(let o of[-1,1])e.beam([r.x-.017,r.y-.081,r.z+.19],[r.x-.017+o*.046,r.y-.03,r.z+.19],.009,ft);e.beam([r.x,r.y-.14,r.z+.06],[r.x+.015,r.y+.032,r.z-.17],.014,Ht);for(let o of[-1,1])e.beam([r.x+.015,r.y+.032,r.z-.17],[r.x+.015+o*.034,r.y+.074,r.z-.17],.008,ft);return e.mesh(i,"Olta sehpas\u0131 ve yem kutusu")}function r0(i,e){let t=ii(),n=[St,Nn,js][i];if(t.ring(0,0,-.054,.005,.00135,Nn,Math.PI*.5,9),i===0){t.oval(0,0,-.002,.018,.005,.044,13993774,16),t.oval(0,.005,-.002,.012,.002,.034,16767875);for(let s=0;s<3;s++)t.oval(0,.007,-.016+s*.015,.005,.002,.005,ft,7)}else if(i===1)t.oval(0,0,0,.014,.009,.05,Nn),t.oval(.005,.005,0,.008,.004,.044,Ht),t.oval(-.006,.007,-.033,.005,.0035,.005,ft,8),t.oval(-.006,.011,-.033,.002,.001,.002,St,6);else{t.beam([0,0,-.05],[0,0,.042],.009,ft,.005);for(let s=0;s<7;s++)t.oval(0,0,-.036+s*.009,.01-s*6e-4,.01-s*6e-4,.006,s%2?js:St,9);for(let s=0;s<9;s++){let r=s*er/9;t.beam([0,0,-.014],[.021*Math.sin(r),.008*Math.cos(r),.034],.0034,s%2?16616758:js,35e-5,5)}}t.beam([0,0,-.05],[0,0,.056],.00135,n,.00135,6);for(let s of[-1,1]){let r=o=>[s*.0065*(1-Math.cos(o)),.001,.054+.008*Math.sin(o)];for(let o=0;o<6;o++)t.beam(r(o*.6),r((o+1)*.6),.001,Nn,o===5?15e-5:.001,5)}return t.mesh(e,tr[i])}function o0(i){let e=ii();return e.beam([0,-.102,0],[0,.136,0],.0055,ft,.004,10),e.add(new ln(1,18,6,0,er,Math.PI/2,Math.PI/2).scale(.031,.056,.031),tA),e.add(new ln(1,18,6,0,er,0,Math.PI/2).scale(.031,.061,.031),js),e.beam([0,.068,0],[0,.095,0],.006,tA),e.beam([0,.095,0],[0,.147,0],.0065,js,.0068),e.oval(0,.149,0,.008,.009,.008,16768619),e.mesh(i,"\u015Eamand\u0131ra")}function a0(i){let e=ii();for(let s of[kn,$i]){let{x:r,y:o,z:a}=s;e.beam([r,.6,a+.06],[r,o-.02,a+.06],.026,Ht,.026,6),e.beam([r,.6,a+.06],[r,.65,a+.06],.085,ft,.06,6)}e.box($i.x,$i.y-.03,$i.z,.344,.09,.186,Ht);let t=new xt().setFromEuler(new Tt(.304,-.093,0,"YXZ")),n=(s,r=0)=>hn(0,r,s).applyQuaternion(t).add(kn).toArray();return e.beam(n(.356),n(-.125),.024,eA,.021,8),e.beam(n(-.125),n(-Ao),.016,Ht,.006,6),e.beam(n(.07),n(.042,-.14),.014,ft,.018,6),e.beam(n(.08,-.13),n(-.08,-.13),.036,ft,.04,8),e.beam(n(-.038,-.13),n(-.078,-.13),.042,St,.042,8),e.beam(n(-Ao,-.6),n(-Ao,-.5),.032,js,.009,6),e.mesh(i,"Olta \u2022 uzak g\xF6r\xFCn\xFCm")}function Tu(i,e=!0){let t=new en({vertexColors:!0,roughness:.58,metalness:.17}),n=new en({vertexColors:!0,roughness:.32,metalness:.46}),s=new en({vertexColors:!0,roughness:.27,metalness:.04}),r=new qt,o=n0(n),a=t0(n),A=i0(t),c=e?$B(t):null;c&&(c.visible=!1,r.add(c));let h=s0(t),l=o0(s),d=tr.map((M,b)=>r0(b,s)),u=d.map((M,b)=>$i.clone().add(hn((b-1)*.112,.005,0))),p=d[0].clone(),m=$s.map(()=>hn());r.name="Olta",r.add(e0(t),o,a,A.obj);let g=new qt,f=a0(t);g.add(r,h,l,...d,p),f.visible=!1,i.add(g,f);let B=new je,E=new Ue(new Float32Array(($s.length+29)*3),3);E.setUsage(mi),B.setAttribute("position",E);let w=new Fs({color:15922389,transparent:!0,opacity:.77,depthWrite:!1}),C=new Fr(B,w);C.name="Misina",C.frustumCulled=!1,C.renderOrder=3,g.add(C);function Q(M,b){return f.visible=b&&M.distanceToSquared(kn)>(f.visible?49:64),g.visible=!f.visible,f.visible}function v(M,b,F){A.bend(M,b),o.rotation.x=F,a.rotation.z=F*4.6,r.updateMatrix();for(let L=0;L<$s.length;L++)A.eye(L,m[L]).applyMatrix4(r.matrix)}let y=m.at(-1);function x(M,b,F){w.color.setHex(F>.85?16746855:15922389);let L=0;for(let N of m)E.setXYZ(L++,N.x,N.y,N.z);for(let N=1;N<=28;N++){let J=N/28;E.setXYZ(L++,y.x+(M.x-y.x)*J,y.y+(M.y-y.y)*J-4*J*(1-J)*b,y.z+(M.z-y.z)*J)}p.visible&&E.setXYZ(L++,p.position.x,p.position.y,p.position.z),B.setDrawRange(0,L),E.needsUpdate=!0}return{rod:r,bob:l,baits:d,rest:u,onLine:p,pose:v,tip:y,thread:x,distant:Q,glove:c}}var{max:Cn,min:nr,sin:At,cos:es,abs:nA,sqrt:_u,PI:Mi,atan2:vc}=Math,{clamp:ns,lerp:yc,smoothstep:ts}=ei,Ot=(i,e,t)=>new _(i,e,t),ir=["left","right"],ho=Ot(0,.01,13.04),iA=Mi*2,c0=()=>({left:"",right:""}),l0=new xt().setFromAxisAngle(Ot(1,0,0),.22),sr=(i,e)=>ns(i,-e,e),Sc=i=>i.point||i.position,Fu=()=>({present:!1,grip:!1,trigger:!1,object:"",index:-1,angle:0,opening:0}),rr={rack:["Oltay\u0131 al","Sa\u011Fdaki oltay\u0131 al. Soldaki kutudan yem se\xE7ebilirsin."],ready:["At\u0131\u015F yap","Bas\u0131l\u0131 tut, g\xF6le do\u011Fru b\u0131rak."],casting:["At\u0131\u015F","\u015Eamand\u0131ray\u0131 izle."],waiting:["Misina sar","\u015Eamand\u0131ra batt\u0131\u011F\u0131nda \xE7ek."],bite:["\u015Eimdi \xE7ek!","Hemen \xE7ek, bal\u0131k yemi ald\u0131!"],fight:["Misina sar","Bas\u0131l\u0131 tutarak sar. Gerilim y\xFCkselince b\u0131rak."],lost:["Tekrar dene","Bal\u0131k kurtuldu."],landed:["Suya b\u0131rak","G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131"]},Ru={rack:"Sa\u011Fdaki mantar sap\u0131 kavra veya teti\u011Fe bas.",ready:"Teti\u011Fi bas\u0131l\u0131 tut, kam\u0131\u015F\u0131 g\xF6le savurup teti\u011Fi b\u0131rak.",casting:"\u015Eamand\u0131ray\u0131 izle.",waiting:"\u015Eamand\u0131ra bat\u0131nca bile\u011Fini yukar\u0131 kald\u0131r.",bite:"Kam\u0131\u015F\u0131 kald\u0131r veya teti\u011Fe bas!",fight:"Di\u011Fer elinle kolu \xE7evir veya teti\u011Fi bas\u0131l\u0131 tut.",lost:"Yeniden at\u0131\u015F yap.",landed:"Bal\u0131\u011F\u0131 di\u011Fer elinle tut, b\u0131rak\u0131nca suya d\xF6ner."},Uu={rack:"Sap\u0131 ba\u015F ve orta parmakla kavra.",ready:"Geri \xE7ekip \xF6ne savur. Ba\u015F ve i\u015Faret parma\u011F\u0131yla da atabilirsin.",bite:"Bile\u011Fini kald\u0131r veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir.",fight:"Di\u011Fer elinle sar veya ba\u015F ve i\u015Faret parma\u011F\u0131n\u0131 birle\u015Ftir."};function Lu({scene:i,emit:e=()=>{},desktopGlove:t=!0}){let n=Tu(i,t),{rod:s,bob:r,baits:o,rest:a,onLine:A,tip:c}=n,h=Qu();h.visible=!1,i.add(h);let l={phase:"rack",label:rr.rack[0],hint:rr.rack[1],bait:tr[0],charge:0,tension:0,distance:0,count:0,weight:0,length:0,report:"",held:c0(),xr:!1},d={left:Fu(),right:Fu()},u={left:null,right:null},p=Ot(0,2.24,14.4),m=new xt,g=Ot(),f=Ot(),B=Ot(),E=Ot(),w=Ot(),C=Ot(),Q=Ot(),v=Ot(),y=Ot(),x=new xt,M=new xt,b=new Tt(0,0,0,"YXZ"),F=Ot(),L=Ot(),N=Ot(),J=Ot(),V=Ot(),j=0,U=0,Z="",te=!1,H=0,ce=0,be=!1,ke=!1,Te=1,O=0,q=0,pe=0,Le=0,ve=.5,Ke=0,Oe=0,T=0,Je=0,Fe=0,me=0,ge=0,rt=0,Be=0,Re="",ct=0,mt="",I=0,D=0,k=0,W=0,ne=!0,K=74553,Se=()=>(K=Math.imul(K,1664525)+1013904223>>>0)/4294967296;function ee(X,ie=s.position,_e=.5,De=Z||"right"){e(X,{x:ie.x,y:ie.y,z:ie.z,strength:_e,side:De})}function Ee(X){l.phase=X,U=0,l.label=rr[X][0],l.hint=l.xr?Ru[X]:rr[X][1]}function we(X,ie){X&&(l.held[X]=ie,d[X].object=ie)}function se(){Z&&ee("drop");for(let X of ir)we(X,""),d[X].opening=0;Z=Re="",ke=be=te=!1,W=k=ge=me=Je=T=Fe=D=O=ct=Be=H=0,N.set(0,0,0),l.distance=l.weight=l.length=l.tension=l.charge=0,l.report="",h.visible=!1,r.visible=A.visible=!0,ne=!0,Ee("rack"),Ne()}function Ae(){Ee("ready"),ke=!1,W=k=ge=me=Je=T=Fe=D=O=0,l.distance=l.charge=l.tension=0;for(let X of ir)d[X].object==="crank"&&we(X,"")}function Ne(){o.forEach((X,ie)=>{X.position.copy(a[ie]),X.rotation.set(0,0,0)}),A.geometry=o[ce].geometry,A.rotation.x=Mi*.5}function Ie(X,ie){l.phase!=="rack"&&l.phase!=="ready"||(ce=X,l.bait=tr[X],Be=1.4,A.geometry=o[X].geometry,ee("bait",o[X].position,.45,ie))}function he(X="",ie=!1){Z=X,te=ie,Z&&we(Z,"rod"),Ae(),ne=!0,ee("grab",kn,.5)}function We(){if(l.phase!=="ready")return;ke=!1;let X=ns(.1+l.charge*.9+.042*W,0,1);g.set(0,0,-1).applyQuaternion(l.xr?s.quaternion:m),l.xr&&W>2&&J.z<-.15&&(f.copy(J),f.y=0,f.normalize(),g.lerp(f,.32)),q=sr(vc(g.x,-g.z),1.025),B.set(At(q),0,-es(q));let ie=(B.x/27)**2+(B.z/17.5)**2,_e=2*ho.z*B.z/17.5**2,De=(ho.z/17.5)**2-1;pe=(-_e+_u(_e*_e-4*ie*De))/(2*ie),O=nr(pe-1.6,6.8+18*X),E.copy(ho).addScaledVector(B,O),w.copy(r.position),(w.y<.1||w.distanceTo(s.position)>3.4)&&w.copy(c),w.y=Cn(.35,w.y),Te=.59+O*.031,l.charge=l.weight=l.length=0,l.report="",Be=I=0,Ee("casting"),ee("cast",c,X)}function R(){Ee("waiting"),Le=3.5+Se()*2.8+[.5,0,-.35][ce],I=1.2,l.distance=O,ee("splash",E,.45)}function ae(){Ee("bite"),ee("bite",C,.88),ee("ripple",C,.69)}function le(){l.phase==="bite"&&(l.length=Math.round(31+Se()*17+O*.31+[3,1,0][ce]),l.weight=+(l.length**3*(.96+Se()*.26)/1e5).toFixed(2),Ee("fight"),l.tension=.4,D=.65,Fe=Je=T=me=0,h.scale.setScalar(l.length/52),h.visible=!0,ee("hook",C,1),ee("splash",C,.63),I=.22)}function Ce(X){mt=X,Ee("lost"),h.visible=!1,w.copy(C),ee("lost",C,.58),ee("splash",C,.28)}function re(){Ee("landed"),l.distance=l.tension=0,l.count++,l.report="G\xF6kku\u015Fa\u011F\u0131 alabal\u0131\u011F\u0131 \xB7 "+l.length+" cm \xB7 "+l.weight.toFixed(2).replace(".",",")+" kg",v.copy(h.position),M.copy(h.quaternion);for(let X of ir)d[X].object==="crank"&&we(X,"");ee("land",h.position,.8)}function $(){l.phase==="landed"&&(Re&&we(Re,""),Re="",ct=.86,v.copy(h.position),y.set(sr(h.position.x,1.4),-.08,11.5),ee("release",h.position,.39),Ae())}function xe(X,ie=!0){if(X==="reset"&&ie){se();return}if(X==="bait"&&ie){Ie((ce+1)%tr.length,"left");return}if(!(X!=="primary"||ie===be)){if(be=ie,!ie){ke&&We();return}switch(l.phase){case"rack":he();break;case"ready":ke=!0;break;case"bite":le();break;case"lost":Ae();break;case"landed":$();break}}}function ze(X){let ie=X.side,_e=Sc(X),De=d[ie];if(l.phase==="landed"&&ie!==Z&&!Re&&_e.distanceToSquared(h.position)<.28**2){we(ie,"fish"),Re=ie,ee("grab",_e,.47,ie);return}if(l.phase==="rack"||l.phase==="ready"){let $e=-1,Ut=.165**2;for(let It=0;It<3;It++){let _n=_e.distanceToSquared(o[It].position);_n<Ut&&!ir.some(S=>d[S].object==="bait"&&d[S].index===It)&&(Ut=_n,$e=It)}if($e>=0){we(ie,"bait"),De.index=$e,ee("grab",_e,.27,ie);return}}if(l.phase==="rack"&&_e.distanceToSquared(kn)<.3**2){he(ie);return}if(ie===Z){te=!1;return}Z&&l.phase!=="landed"&&l.phase!=="lost"&&(f.copy(_e).sub(s.position).applyQuaternion(x.copy(s.quaternion).invert()),f.x*=s.scale.x,f.sub(Ci),f.lengthSq()<.216**2&&(we(ie,"crank"),De.angle=vc(f.z,f.y),ee("grab",_e,.29,ie)))}function at(X){let ie=d[X];if(ie.object==="rod"){te||se();return}if(ie.object==="fish"){$();return}if(ie.object==="bait"){let _e=o[ie.index],De=_e.position;De.distanceToSquared(s.position)<.3**2||De.distanceToSquared(A.position)<.33**2?Ie(ie.index,X):ee("drop",De,.15,X),De.copy(a[ie.index]),_e.rotation.set(0,0,0),ie.index=-1}we(X,"")}function it(X,ie){u.left=u.right=null;for(let _e of X)(_e.side==="left"||_e.side==="right")&&(u[_e.side]=_e);Z&&!u[Z]?(H+=ie,H>.45&&se()):H=0;for(let _e of ir){let De=d[_e],$e=u[_e];if(!$e){if(_e===Z&&H<.45)continue;De.present&&_e!==Z&&De.object&&at(_e),De.present=De.grip=De.trigger=!1;continue}De.present=!0;let Ut=De.object;if($e.grip&&!De.grip&&(De.opening=0,ze($e)),!$e.grip&&De.grip&&($e.hand&&De.object==="rod"?De.opening=.18:at(_e)),De.opening>0&&($e.trigger?(De.opening=0,te=!0):(De.opening-=ie)<=0&&at(_e)),De.object==="bait"){let It=o[De.index];It.position.copy(Sc($e)),It.quaternion.copy($e.quaternion)}$e.trigger&&!De.trigger&&De.object!=="bait"&&!(Ut===""&&De.object==="rod")&&(l.phase==="rack"?he(_e,!0):_e===Z&&xe("primary",!0)),!$e.trigger&&De.trigger&&_e===Z&&xe("primary",!1),De.grip=!!$e.grip,De.trigger=!!$e.trigger}}function Mn(X){let ie=l.phase,_e=u[Z];n.glove&&(n.glove.visible=ie!=="rack"&&!l.xr);let De=.019;if(ie==="rack")s.position.copy(kn),s.rotation.set(.304,-.093,0,"YXZ"),s.scale.x=1;else if(_e)s.position.copy(_e.position),s.quaternion.copy(_e.quaternion).multiply(l0),s.scale.x=Z==="left"?-1:1;else if(!Z){s.scale.x=1;let Ut=.083+.011*At(j*1.5),It=-.092,_n=.192;ie==="ready"&&(Ut+=.79*l.charge),ie==="casting"&&(Ut+=.23*Math.exp(-4*U)*es(13*U)),(ie==="waiting"||ie==="bite")&&(Ut-=.051),ie==="fight"&&(Ut+=.16+.31*D+.025*At(7*U),It+=.094*At(U*1.57),_n=.21),ie==="landed"&&(Ut=.33,It=-.19,_n=.304),b.setFromQuaternion(m,"YXZ"),s.position.set(_n,-.136,-.592).applyQuaternion(m).add(p),s.rotation.set(ns(b.x+Ut,-.34,1.15),b.y+It,-.13,"YXZ")}ie==="casting"&&(De+=Math.exp(-U*5)*.205*At(U*15)),ie==="bite"&&(De+=.068+.049*At(16*U)),ie==="fight"&&(De+=.082+.51*l.tension+.052*At(U*11)),ie==="landed"&&!Re&&(De+=.072+.028*l.weight),f.copy(C).sub(s.position).applyQuaternion(x.copy(s.quaternion).invert());let $e=ie==="fight"?sr(f.x/Cn(2,O),.72):0;Ke=yc(Ke,.6*De*$e*s.scale.x,1-Math.exp(-X*13)),Oe=yc(Oe,-De,1-Math.exp(-X*17)),n.pose(Ke,Oe,ve)}function un(X){!Z||!u[Z]||ne||X<1e-4?(N.set(0,0,0),ne=!1):(V.copy(c).sub(F).multiplyScalar(.63/X),V.addScaledVector(g.copy(s.position).sub(L),.37/X).clampLength(0,16),N.lerp(V,1-Math.exp(-X*24)),k=Cn(0,k-X),W*=Math.exp(-X*5),(N.z>1.4||N.y>2.7)&&(k=.82),-N.z>W&&(W=-N.z,J.copy(N)),l.phase==="ready"&&U>.42&&!ke&&k>0&&N.z<-3.6&&c.z<s.position.z-.55&&We(),l.phase==="bite"&&N.y>1.75&&N.z>-.65&&le()),F.copy(c),L.copy(s.position),ge=0;for(let ie of ir){let _e=d[ie],De=u[ie];if(_e.object!=="crank"||!De)continue;if(f.copy(Sc(De)).sub(s.position).applyQuaternion(x.copy(s.quaternion).invert()),f.x*=s.scale.x,f.sub(Ci),f.lengthSq()>.33**2){we(ie,"");continue}let $e=vc(f.z,f.y),Ut=$e-_e.angle;if(_e.angle=$e,f.y**2+f.z**2<(ji*.34)**2)continue;let It=sr(vc(At(Ut),es(Ut)),X*18);nA(It)>.65*X&&(ge=nA(It),ve+=It)}}function or(X){let ie=be?1.55:0;ie&&ge===0&&(ve+=ie*iA*X);let _e=Cn(ie,ge/Cn(1e-4,X*iA)),De=Math.floor(ve*3/iA);_e>.3&&De!==rt&&ee("reel",s.position,.11,d.left.object==="crank"?"left":d.right.object==="crank"?"right":Z||"right"),rt=De,me=yc(me,nr(1.27,_e/1.38),1-Math.exp(-X*16))}function Hn(X){or(X);let ie=(U+1.59)%4.68,_e=ts(ie,3,3.23)*(1-ts(ie,4.25,4.61));_e>.42&&Fe<=.42&&ee("pull",C,.72),Fe=_e,D*=Math.exp(-X*6);let De=At(U*1.62)*.76+At(U*3.73)*.21,$e=sr((c.x-s.position.x)*De*.39,1),Ut=sr(N.y*.018,.13),_n=.11+.029*At(U*3.6)+_e*(.67+.055*l.weight+$e*.12)+me*.439+Ut;if(l.tension=ns(yc(l.tension,_n,1-Math.exp(-X*4.35)),.02,1),Je=Cn(0,Je+X*(l.tension>.994?1:-3)),T=Cn(0,T+X*(me<.055&&N.y<.46?1:-2)),Je>.61){Ce("Misina koptu. Gerilim art\u0131nca sarmay\u0131 b\u0131rak.");return}if(T>5.8){Ce("Misina gev\u015Fedi. Bal\u0131k kurtuldu.");return}let S=Cn(.31,1-U*.036),P=_e*1.54*S+.118,Y=(2.06+.45*(1-S))*me*(1-_e*.4)-P;O=ns(O-X*Y,.73,pe-.71),l.distance=O;let z=nr(O*.19,1.89)*De*ts(U,0,.7),G=ts(ie,3,3.65)*(1-ts(ie,3.65,4.3));C.copy(ho).addScaledVector(B,O),C.x-=B.z*z,C.z+=B.x*z,C.y=-.032+.035*At(U*11)+.496*G;let oe=-Mi*.5-q+.94*es(U*1.62)+.34*es(U*3.73),fe=.27-.12*es(6*U)-.66*At((ie-3.65)*4.4)*_u(G);h.rotation.set(0,oe,fe,"YXZ"),h.position.copy(C).sub(g.set(.26*h.scale.x,0,0).applyQuaternion(h.quaternion)),h.userData.swim(j,1.7+_e*1.62),U>I&&G<.16&&(ee("ripple",C,.47+.3*_e),_e>.68&&ee("splash",C,.46),I=U+.34),O<=.75&&re()}function ar(){let X=Re&&u[Re];if(X)h.position.copy(Sc(X)),h.quaternion.copy(X.quaternion),h.rotateZ(Re==="right"?.26:-.26),h.rotateY(Re==="right"?Mi:0);else{let ie=ts(U,0,.77);Q.set(Z==="left"?.024:-.028,-.173+.025*At(3*U),-.718).applyQuaternion(m).add(p),Z&&(g.copy(s.position).sub(p).clampLength(0,.69),Q.addScaledVector(g,.11),Q.y-=.062),h.position.lerpVectors(v,Q,ie),h.position.y+=.234*At(Mi*ie),h.quaternion.copy(m),h.rotateX(.054*At(4*U)),h.rotateZ(.347+.055*At(3*U)),Z==="left"&&h.rotateY(Mi),ie<1&&h.quaternion.slerp(M,1-ie)}h.userData.swim(j,.54+.27*At(U*3)),C.copy(h.position).add(g.set(.26*h.scale.x,0,0).applyQuaternion(h.quaternion))}function fo(X){ct=Cn(0,ct-X);let ie=1-ct/.86;h.position.lerpVectors(v,y,ie),h.position.y+=1.58*ie*(1-ie),h.rotateZ(-X*1.35),h.userData.swim(j,2.15),ct||(h.visible=!1,ee("splash",y,.82),ee("ripple",y,.95))}function go(X){if(or(X),O-=X*me*1.37,O<1.29){Ae();return}l.distance=O;let ie=U>Le-.85?.051*nA(At((Le-U)*9)):0;C.copy(ho).addScaledVector(B,O),C.y=.022+.011*At(j*3.54)+.009*At(j*4.1+.47)-ie,C.x+=.044*At(U*1.96),U>I&&(ee("ripple",C,ie?.24:.11),I=U+1.2),U>=Le&&ae()}function Di(){let X=l.phase,ie=X==="waiting"||X==="bite",_e=X==="fight"||X==="landed"&&!Re;r.visible=!_e,A.visible=X==="ready"||X==="rack"||X==="casting"||ie;let De=.011;if(X==="rack"||X==="ready"||Re){let $e=ns(c.y-.34,.18,.61);C.set(-N.x*.024+.022*At(j*1.12),-$e,.029*At(j*2)-N.z*.024),C.clampLength($e,$e).add(c),C.y=Cn(.16,C.y)}else if(X==="casting"){let $e=nr(1,U/Te);C.lerpVectors(w,E,$e),C.y+=4.905*Te*Te*$e*(1-$e),De=.43*At($e*Mi)+.04}else if(X==="lost"){Q.copy(c),Q.y-=.55;let $e=ts(U,0,.76);C.lerpVectors(w,Q,$e),C.y+=.71*At(Mi*$e)}else X==="fight"?De=.088*(1-nr(1,l.tension)):ie&&(De=.043+.0052*O);r.position.copy(C),r.rotation.set(.083*At(j*3),0,.073*es(j*2)+(X==="bite"?.68:0)),r.scale.setScalar(ie||X==="casting"?1+.045*Cn(0,O-6):1),A.position.copy(C),A.position.y-=ie?.52:.21,A.rotation.y=.35*At(j*1.1),n.thread(C,De,l.tension)}function po(){let X=l.phase;l.label=rr[X][0],l.hint=l.xr?Ru[X]:rr[X][1];let ie=(u[Z]||u.right||u.left)?.hand;ie&&Uu[X]&&(l.hint=Uu[X]),X==="lost"&&(l.hint=mt),X==="ready"&&ke&&(l.label="B\u0131rak",l.hint=ie?"\u0130\u015Faret parma\u011F\u0131n\u0131 a\xE7.":l.xr?"\u015Eimdi teti\u011Fi b\u0131rak.":"Atmak i\xE7in b\u0131rak."),X==="fight"&&(l.tension>.775?(l.label="Gev\u015Fet",l.hint="Sarmay\u0131 b\u0131rak. Kam\u0131\u015F\u0131 biraz indir."):T>3.25&&(l.label="\xC7abuk sar",l.hint="Misina gev\u015Fiyor. Yeniden sar!")),X==="landed"&&!l.xr&&(l.hint=l.report),Be>0&&(l.hint=l.bait+" tak\u0131ld\u0131."),(d.left.object==="bait"||d.right.object==="bait")&&(l.hint="Yemi sap\u0131n yan\u0131na getirip b\u0131rak.")}function is(X,ie,_e,De=[]){if(X=ns(X,0,.08),j=ie,_e.getWorldPosition(p),n.distant(p,l.phase==="rack"))return l;switch(_e.getWorldQuaternion(m),l.xr!==!!De.length&&(De.length||!Z||H>=.45)&&(l.phase!=="rack"&&se(),l.xr=!!De.length),U+=X,Be=Cn(0,Be-X),it(De,X),ke&&(l.charge=nr(1,l.charge+X/1.14)),Mn(X),un(X),ct&&fo(X),l.phase){case"casting":U>=Te&&(C.copy(E),R());break;case"waiting":go(X);break;case"bite":C.y=-.182+.091*At(U*12),U>I&&(ee("ripple",C,.41),I=U+.36),U>(l.xr?3.5:2.95)&&Ce("Bal\u0131k yemi b\u0131rakt\u0131. \u015Eamand\u0131ra bat\u0131nca \xE7ek.");break;case"fight":Hn(X);break;case"landed":ar();break;case"lost":l.tension*=Math.exp(-X*6),U>1.89&&Ae();break}return Di(),po(),l}return se(),s.position.copy(kn),s.rotation.set(.304,-.093,0,"YXZ"),n.pose(0,0,ve),Di(),{update:is,action:xe,status:l,reset:se}}var A0=[[0,7.5],[7.5,13.75],[13.75,15],[15,15.7],[15.7,15.9],[15.9,16.2],[16.2,16.6],[16.6,17],[17,17.6],[17.6,18.6],[18.6,19.5],[19.5,20.25]],h0={grab:[5,.47,1.12,.11,1.5],drop:[5,.58,.77,.1,1.6],bait:[11,.4,1.3,.22,1.5],cast:[3,.66,1,.37,2],splash:[2,.91,1.27,.26,9],bite:[6,.85,1.07,.23,12],hook:[7,.48,1.19,.19,9],reel:[4,.45,1.07,.047,2],pull:[7,.4,.86,.21,8],land:[8,.68,.94,.38,2.8],release:[2,.69,.8,.39,4],lost:[6,.5,.66,.4,8],ripple:[6,.18,.78,.36,7]};function Pu(){let i,e,t,n,s=!1,r=0,o=0,a=0,A,c,h=Object.create(null),l=new xt,d=new _,u=new _,p=new _;function m(w,C,Q,v,y,x,M=1,b=!1,F=0){let[L,N]=A0[w],J=i.createBufferSource(),V=i.createGain();J.buffer=t,J.playbackRate.value=Q,V.gain.value=C,J.connect(V);let j;Number.isFinite(v)&&Number.isFinite(y)&&Number.isFinite(x)?(j=i.createPanner(),j.panningModel="equalpower",j.refDistance=M,j.rolloffFactor=.82,j.distanceModel="inverse",j.setPosition(v,y,x),V.connect(j),j.connect(e)):V.connect(e);let U=i.currentTime+F;return b?(J.loop=!0,J.loopStart=L,J.loopEnd=N,J.start(U,L+(N-L)*Math.random())):(r++,J.onended=()=>{r--,J.disconnect(),V.disconnect(),j?.disconnect()},J.start(U,L,N-L)),V.gain}async function g(){let w=await fetch("./assets/sound-shore.wav");if(!w.ok)throw Error(String(w.status));t=await i.decodeAudioData(await w.arrayBuffer()),A=m(0,.097,.94,void 0,0,0,1,!0),m(0,.073,1.06,14,5,5,11,!0),c=m(1,.148,.933,-3,0,12.6,3.7,!0),m(1,.143,1.074,3.8,0,11,4.7,!0),o=i.currentTime+3.6,a=i.currentTime+1.2,s&&e.gain.setTargetAtTime(.77,i.currentTime,.27)}function f(w){s=!!w;let C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!(!C||!s&&!i))try{i||(i=new C({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,e.connect(i.destination)),s&&(i.state!=="running"&&i.resume().catch(()=>{}),n||(n=g().catch(()=>{n=null,t=null}))),e.gain.setTargetAtTime(s&&t?.77:0,i.currentTime,s?.092:.024)}catch{s=!1}}function B(w,C={}){let Q=h0[w];if(!s||!t||!Q||r>=17)return;let v=i.currentTime,[y,x,M,b,F]=Q;if(v-(h[w]??-100)<b)return;h[w]=v;let L=Math.min(1,Math.max(0,C.strength??.75)),{x:N,y:J,z:V}=C,j=x*(.48+.52*L);m(y,j,M*(.92+.16*Math.random()),N,J,V,F),(w==="bite"||w==="hook")&&m(4,.27,w==="bite"?1.41:.9,N,J,V,12,!1,.06),(w==="grab"||w==="drop")&&m(11,.16,1.36,N,J,V,1.5,!1,.016)}function E(w,C,Q){if(!s||!t||!Q||i.state!=="running")return;Q.getWorldPosition?Q.getWorldPosition(p):p.copy(Q.position),Q.getWorldQuaternion?Q.getWorldQuaternion(l):l.copy(Q.quaternion),d.set(0,0,-1).applyQuaternion(l),u.set(0,1,0).applyQuaternion(l);let v=i.listener;v.positionX?(v.positionX.value=p.x,v.positionY.value=p.y,v.positionZ.value=p.z,v.forwardX.value=d.x,v.forwardY.value=d.y,v.forwardZ.value=d.z,v.upX.value=u.x,v.upY.value=u.y,v.upZ.value=u.z):(v.setPosition(p.x,p.y,p.z),v.setOrientation(d.x,d.y,d.z,u.x,u.y,u.z));let y=i.currentTime;if(y>=o){let x=Math.random()*Math.PI*2;m(Math.random()<.62?9:10,.073,.87+Math.random()*.26,22*Math.sin(x),6,17*Math.cos(x),13),o=y+8.4+19.7*Math.random()}if(y>=a){let x=Math.random()>.5?1:-1;m(8,.076,.65+Math.random()*.26,x*(2+Math.random()*4),0,14+Math.random()*4,4),A.setTargetAtTime(.067+Math.random()*.053,y,1.7),c.setTargetAtTime(.102+Math.random()*.069,y,1.5),a=y+2.7+4.5*Math.random()}}return{enable:f,emit:B,update:E}}var xi=_,sA=xt,Ic=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip",...["index","middle","ring","pinky"].flatMap(i=>["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(e=>i+"-finger-"+e))],u0=[4,9,14,19,24],f0=new xi(0,1,0),d0=new xi,Qi=new xi,Gu=new xi,rA=new sA,Nu=new ot;function ku(i,e){let t=new Sn(new ln(1,8,5),new en({roughness:.78}),32);t.frustumCulled=!1,t.visible=!1,i.add(t);let n=new de(2114388),s=new de(16294219),r=new de(3562600),o={side:e,position:new xi,quaternion:new sA,grip:!1,trigger:!1,hand:!1,point:new xi},a=Ic.map(()=>new xi),A=new sA,c=new xi,h=e==="left"?-1:1;function l(p,m,g,f,B,E){Nu.compose(p,m,c.set(g,f,B)),t.setMatrixAt(t.count,Nu),t.setColorAt(t.count++,E)}function d(){let{position:p,quaternion:m,grip:g,trigger:f,hand:B}=o,E=(w,C,Q)=>d0.set(w*h,C,Q).applyQuaternion(m).add(p);if(t.visible=!0,t.count=0,B)for(let w=1;w<Ic.length;w++){let C=a[w],Q=a[w===1||w%5===0?0:w-1];Qi.subVectors(C,Q);let v=Qi.length();if(v>.21||v<.002)continue;let y=w%5===0?.014:.009;rA.setFromUnitVectors(f0,Qi.normalize()),l(Gu.addVectors(Q,C).multiplyScalar(.5),rA,y,v*.52+.006,y,u0.includes(w)?s:r)}else{l(E(.026,-.002,.019),m,.034,.055,.06,n),l(E(.035,-.026,.072),m,.034,.049,.042,r),l(E(.035,-.024,.086),m,.036,.051,.017,s);for(let w=0;w<4;w++){let C=.031-w*.023,Q=w?g:f||g;l(E(.006,C,-.027),m,.03,.013,.017,r),l(E(-.019,C,Q?-.011:-.048),m,.014,.012,Q?.027:.032,Q?n:r)}l(E(-.015,.042,.007),m,.029,.016,.022,s)}t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}function u(p,m,g,f){let B=p.hand,E=p.gripSpace&&m.getPose(p.gripSpace,g)?.transform;if(o.hand=!!B,B){for(let w=0;w<Ic.length;w++){let C=B.get(Ic[w]);if(!C)return null;let Q=m.getJointPose(C,g);if(!Q)return null;a[w].copy(Q.transform.position).applyMatrix4(f.matrixWorld)}o.point.lerpVectors(a[4],a[9],.5),o.position.lerpVectors(a[0],a[10],.71),o.grip=a[4].distanceTo(a[14])<(o.grip?.043:.026)||a[19].distanceTo(a[0])<(o.grip?.09:.071),o.trigger=a[4].distanceTo(a[9])<(o.trigger?.038:.023),o.grip&&!o.trigger&&o.point.lerpVectors(a[4],a[14],.5)}else{if(!E)return null;o.position.copy(E.position).applyMatrix4(f.matrixWorld),o.point.copy(o.position),o.grip=(p.gamepad?.buttons[1]?.value??0)>(o.grip?.3:.56),o.trigger=(p.gamepad?.buttons[0]?.value??0)>(o.trigger?.22:.54)}return E?o.quaternion.copy(f.quaternion).multiply(A.copy(E.orientation)):o.quaternion.setFromUnitVectors(Qi.set(0,0,-1),Gu.subVectors(a[10],a[0]).normalize()),d(),o}return{mesh:t,pose:u}}function g0(i){let e=document.createElement("canvas");e.width=1024,e.height=154;let t=e.getContext("2d"),n=new Ur(e);n.colorSpace=Gt,n.minFilter=cn,n.generateMipmaps=!1;let s=new nt(new Zn(1.94,.292),new yn({map:n,transparent:!0,depthWrite:!1}));s.position.set(0,1.14,11.78),s.rotation.x=-.32,s.visible=!1,i.add(s);let r="";return{mesh:s,update(o){let a=o.xr?o.hint:"Sap\u0131 kavra  \xB7  El takibinde ba\u015F ve orta parma\u011F\u0131 birle\u015Ftir",A=Math.round(Math.min(1,o.phase==="fight"?o.tension:o.charge)*36),c=o.label+a+A+o.report;r!==c&&(r=c,t.clearRect(0,0,1024,154),t.fillStyle="#0b232dd4",t.beginPath(),t.roundRect(0,0,1024,154,30),t.fill(),t.textAlign="center",t.font="bold 41px sans-serif",t.fillStyle="#ffcb87",t.fillText(o.phase==="landed"?o.report:o.label,512,54,955),t.font="34px sans-serif",t.fillStyle="#ffffff",t.fillText(a,512,108,972),t.fillStyle=o.tension>.77?"#ff7251":"#68ebcd",t.fillRect(44,130,26*A,8),n.needsUpdate=!0)}}}function Hu(i,e,t){let{rig:n,renderer:s,scene:r,cam:o}=i,a=s.xr;a.enabled=!0,a.cameraAutoUpdate=!1,a.setReferenceSpaceType("local-floor");let A={left:ku(r,"left"),right:ku(r,"right")},c=g0(r),h=!1,l=!1,d=!1,u=null,p=[];async function m(){if(u)return;let B=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"],optionalFeatures:["hand-tracking","bounded-floor"]});u=B,B.addEventListener("end",()=>{u=null,c.mesh.visible=!1;for(let E of Object.values(A))E.mesh.visible=!1;n.rotation.set(0,0,0),n.position.set(0,.6,14.4),o.position.set(0,1.61,0),o.rotation.set(-.092,0,0,"YXZ"),h=l=d=!1,e.reset(),t(),queueMicrotask(i.resize)},{once:!0});try{await a.setSession(B),a.setFoveation?.(.5)}catch(E){throw await B.end(),E}c.mesh.visible=!0}function g(B){let E=a.getReferenceSpace(),w=B.getViewerPose(E);if(p.length=0,!w){for(let v of Object.values(A))v.mesh.visible=!1;return p}if(!h){let v=w.transform.position,y=new Tt().setFromQuaternion(rA.copy(w.transform.orientation),"YXZ");n.rotation.y=-y.y,Qi.set(v.x,v.y,v.z).applyQuaternion(n.quaternion),n.position.set(-Qi.x,.6+Math.max(0,1.52-Qi.y),14.4-Qi.z),h=!0}n.updateMatrixWorld(!0);for(let v of Object.values(A))v.mesh.visible=!1;let C=!1,Q=!1;for(let v of u.inputSources){let y=v.handedness;if(!A[y])continue;let x=A[y].pose(v,B,E,n);x&&p.push(x),C||=!!v.gamepad?.buttons[4]?.pressed,Q||=!!v.gamepad?.buttons[5]?.pressed}return C&&!l&&e.action("bait"),Q&&!d&&(e.reset(),h=!1),d=Q,l=C,a.updateCamera(o),p}function f(B,E){if(!(!u||!["grab","bait","cast","bite","hook","pull","land","lost","reel"].includes(B)))for(let w of u.inputSources)w.handedness===E.side&&w.gamepad?.hapticActuators?.[0]?.pulse?.(Math.min(1,E.strength||.3),B==="bite"?210:B==="reel"?12:72)?.catch?.(()=>{})}return{start:m,scan:g,pulse:f,show:c.update}}var Ve=i=>document.getElementById(i),p0={moon:"M20.5 14a9 9 0 0 1-11-11 9.4 9.4 0 1 0 11 11M17 2v6m-3-3h6M20 9v3m-1.5-1.5h3",dawn:"M7 12a5 5 0 1 1 10 0 5 5 0 0 1-10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",hook:"M12 6V15a5 5 0 0 1-10 0v-4l4 4M12 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4 M16 4q6 3 5 10 M18 15l3 4 2-4",compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16.5 7.5l-3 6-6 3 3-6z",vr:"M5 5h14q3 0 3 3v9q0 2-3 2h-3l-4-4-4 4H5q-3 0-3-2V8q0-3 3-3M9 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M18 11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",fish:"M22 12Q14 2 5 11L1 7v10l4-4q9 9 17-1M16 11h1M9 8l1-3 4 2",sound:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14",off:"M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5",close:"M6 6l12 12m0-12L6 18",look:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 12h.1",help:"M9 9a3.2 3.2 0 1 1 5 2.6Q12 13 12 14M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",full:"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5",reset:"M4 10a8 8 0 1 1 2 8M4 5v6h6"},uo=i=>'<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+p0[i]+'"/></svg>';for(let i of document.querySelectorAll("[data-icon]"))i.innerHTML=uo(i.dataset.icon);for(let i of["look","reset","help","full","close"])Ve(i).innerHTML=uo(i);async function m0(){let i=await bu(),{cam:e,rig:t,renderer:n,scene:s,head:r,water:o}=i,a=Pu(),A,c="intro",h=0,l=!1,d=!1,u=null,p,m=!1,g=Lu({scene:s,emit(H,ce){(H==="ripple"||H==="splash")&&o.splash(ce.x,ce.z,ce.strength),a.emit(H,ce),A?.pulse(H,ce)}});A=Hu(i,g,()=>v("intro"));let f=new Set,B=new Qe;function E(H){l=H,a.enable(l),Ve("sound").innerHTML=uo(l?"sound":"off"),Ve("sound").setAttribute("aria-label",l?"Sesi kapat":"Sesi a\xE7")}E(!1),Ve("sound").onclick=()=>{d=!0,E(!l)};function w(){!l&&!d&&E(!0)}let C=!1;Ve("dusk").innerHTML=uo("moon"),Ve("dusk").onclick=()=>{C=!C,i.setNight(C),Ve("dusk").innerHTML=uo(C?"dawn":"moon"),Ve("dusk").title=C?"G\xFCn do\u011Fumu":"Kuzey \u0131\u015F\u0131klar\u0131",Ve("dusk").setAttribute("aria-label",Ve("dusk").title),c==="intro"&&(e.rotation.x=C?.148:.022)};function Q(){e.rotation.set(-.037,0,0,"YXZ")}function v(H){c=H,document.body.dataset.mode=c,g.reset(),f.clear(),B.set(0,0),t.rotation.set(0,0,0),e.position.set(0,1.61,0),c==="intro"?(t.position.set(-2.87,1.34,21.42),e.rotation.set(C?.148:.022,e.aspect<.9?-.205:-.124,0,"YXZ")):c==="walk"?(t.position.set(1.2,vt(1.2,67),67),e.rotation.set(.088,.052,0,"YXZ")):(t.position.set(0,.6,14.4),Q(),c==="fish"&&(g.action("primary",!0),g.action("primary",!1))),i.headPose(),g.update(.001,h,r,[])}v("intro"),Ve("start").onclick=Ve("back").onclick=()=>{w(),v("fish")},Ve("walk").onclick=()=>{w(),v("walk")},Ve("home").onclick=()=>v("intro"),Ve("look").onclick=Q,Ve("reset").onclick=()=>g.reset(),Ve("bait").onclick=()=>g.action("bait"),Ve("full").hidden=!document.fullscreenEnabled,Ve("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ve("full").hidden=!0}};function y(H){Ve("screenGuide").hidden=H,Ve("vrGuide").hidden=!H,Ve("headset").classList.toggle("on",H),Ve("normal").classList.toggle("on",!H)}Ve("normal").onclick=()=>y(!1),Ve("headset").onclick=()=>y(!0),Ve("help").onclick=()=>{y(!1),Ve("guide").showModal(),m=!0,f.clear()},Ve("close").onclick=()=>Ve("guide").close(),Ve("guide").onclose=()=>{m=!1,p=void 0},navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(H=>Ve("vr").hidden=!H).catch(()=>{}),Ve("vr").onclick=async()=>{try{w(),v("xr"),await A.start()}catch(H){v("intro"),y(!0),Ve("guide").showModal(),console.warn("VR oturumu ba\u015Flayamad\u0131",H)}},document.addEventListener("visibilitychange",()=>{f.clear(),document.hidden&&g.action("primary",!1),a.enable(l&&!document.hidden)}),window.addEventListener("keydown",H=>{m||n.xr.isPresenting||H.altKey||H.ctrlKey||H.metaKey||(["Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(H.code)&&H.preventDefault(),!H.repeat&&(H.code==="Enter"&&document.activeElement?.tagName==="BUTTON"||(f.add(H.code),H.code==="Escape"&&v("intro"),H.code==="KeyM"&&Ve("sound").click(),H.code==="KeyN"&&Ve("dusk").click(),c==="intro"&&H.code==="Enter"&&(Ve("start").click(),H.preventDefault()),c==="fish"&&(H.code==="Space"&&g.action("primary",!0),H.code==="KeyY"&&g.action("bait"),H.code==="KeyR"&&g.reset()))))}),window.addEventListener("keyup",H=>{f.delete(H.code),c==="fish"&&H.code==="Space"&&g.action("primary",!1)}),window.addEventListener("blur",()=>{f.clear(),g.action("primary",!1),B.set(0,0),u=null});function x(H,ce,be,ke){let Te=-1;H.addEventListener("pointerdown",q=>{Te<0&&q.button===0&&(Te=q.pointerId,H.setPointerCapture(Te),ce(q))}),H.addEventListener("pointermove",q=>{q.pointerId===Te&&be(q)});let O=q=>{Te===q.pointerId&&(Te=-1,ke(q))};for(let q of["pointerup","pointercancel","lostpointercapture"])H.addEventListener(q,O)}x(Ve("cast"),()=>g.action("primary",!0),()=>{},()=>g.action("primary",!1)),x(Ve("view"),H=>{u=[H.clientX,H.clientY]},H=>{if(!u||m)return;let ce=2.14/Math.max(innerHeight,470),be=c==="fish"?1.02:1/0;e.rotation.y=ei.clamp(e.rotation.y-(H.clientX-u[0])*ce,-be,be),e.rotation.x=ei.clamp(e.rotation.x-(H.clientY-u[1])*ce,-1.38,1.38),u=[H.clientX,H.clientY]},()=>{u=null});let M=Ve("stick");function b(H){let ce=M.getBoundingClientRect();B.set((H.clientX-ce.left-49)/32,(H.clientY-ce.top-49)/32).clampLength(0,1),M.firstChild.style.transform="translate("+B.x*30+"px,"+B.y*30+"px)"}x(M,b,b,()=>{B.set(0,0),M.firstChild.style.transform=""});function F(H,ce){return Math.abs(H)>41||ce>71||ce<-41?null:Math.abs(H)<1.52&&ce>13.38&&ce<22.65?.6:Math.abs(H)<4.9&&Math.abs(ce-50)<5.35?Math.abs(H)<.77&&ce>51.2?3.3:null:co(H,ce)<1.035||Ec.some(([be,ke,Te])=>(H-be)**2+(ce-ke)**2<(Te+.245)**2)?null:vt(H,ce)}let L=new _,N=new _(0,1,0);function J(H){let ce=(ke,Te)=>+(f.has(ke)||f.has(Te));L.set(B.x+ce("KeyD","ArrowRight")-ce("KeyA","ArrowLeft"),0,B.y+ce("KeyS","ArrowDown")-ce("KeyW","ArrowUp")),L.clampLength(0,1).applyAxisAngle(N,e.rotation.y).multiplyScalar(H*(f.has("ShiftLeft")?6.45:3.45));let be=t.position;for(let ke of["x","z"]){let Te=be[ke];be[ke]+=L[ke];let O=F(be.x,be.z);O===null||Math.abs(O-be.y)>.83?be[ke]=Te:be.y=ei.lerp(be.y,O,1-Math.exp(-19*H))}}let V=document.querySelector(".meter"),j=V.firstChild;function U(H,ce){Ve(H).textContent!==ce&&(Ve(H).textContent=ce)}function Z(H){U("n",String(H.count)),U("cast",H.label),U("hint",H.hint),U("bait",H.distance>0?H.distance.toFixed(1).replace(".",",")+" m":H.bait+"  \u21BB");let ce=!["ready","rack"].includes(H.phase);Ve("bait").disabled!==ce&&(Ve("bait").disabled=ce),Ve("action").dataset.phase!==H.phase&&(Ve("action").dataset.phase=H.phase),Ve("action").classList.toggle("hot",H.tension>.775),V.hidden=H.phase!=="fight"&&!H.charge,V.hidden||(j.style.transform="scaleX("+Math.min(1,H.tension||H.charge)+")")}function te(H,ce){if(m&&!ce)return;let be=p===void 0?.016:Math.max(0,Math.min(.064,(H-p)*.001));p=H,h+=be,c==="walk"&&J(be);let ke=ce?A.scan(ce):[];i.headPose();let Te=g.update(be,h,r,ke);ce?A.show(Te):c==="fish"&&Z(Te),a.update(be,h,r),i.draw(be,h,i.low||!!ce),document.body.classList.contains("loaded")||document.body.classList.add("loaded")}n.setAnimationLoop(te)}m0().catch(i=>{console.error(i),document.querySelector("#load small").textContent="G\xF6l y\xFCklenemedi. Sayfay\u0131 yenileyip tekrar dene."});
