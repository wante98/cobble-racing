var Xf=0,wh=1,Yf=2;var Ds=1,Jf=2,Qr=3,os=0,Jt=1,Ut=2,li=0,Gr=1,bh=2,Th=3,Bh=4,jf=5;var Fs=100,Zf=101,$f=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,Rh=204,Lh=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,fd=212,dd=213,Ad=214,ll=0,cl=1,hl=2,Ir=3,ul=4,fl=5,dl=6,Al=7,Dh=0,pd=1,gd=2,Kn=0,Fh=1,Ph=2,Uh=3,Za=4,Nh=5,Oh=6,Qh=7;var Gh=300,Ri=301,Ps=302,Nl=303,Ol=304,$a=306,es=1e3,Hn=1001,pl=1002,Tt=1003,Ql=1004;var eo=1005;var _t=1006,Gl=1007;var mn=1008;var Le=1009,kh=1010,Vh=1011,Li=1012,kl=1013,qn=1014,Ht=1015,Nt=1016,Vl=1017,Hl=1018,kr=1020,Vr=35902,Hr=35899,Hh=1021,Us=1022,It=1023,si=1026,ls=1027,ci=1028,zl=1029,_n=1030,Wl=1031;var Kl=1033,cs=33776,Di=33777,to=33778,Fi=33779,zr=35840,ql=35841,hs=35842,Ns=35843,Wr=36196,Os=37492,Qs=37496,Kr=37488,qr=37489,Gs=37490,Xr=37491,Pi=37808,Xl=37809,Yl=37810,Jl=37811,us=37812,jl=37813,Zl=37814,$l=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,fs=36492,ac=36494,Yr=36495,Jr=36283,jr=36284,ks=36285,Zr=36286;var Ra=2300,gl=2301,al=2302,_h=2303,xh=2400,yh=2401,vh=2402;var md=3200;var oc=0,_d=1,an="",bt="srgb",Ts="srgb-linear",wr="linear",nt="srgb";var ol=7680;var xd=519,yd=512,vd=513,Ed=514,lc=515,Md=516,Sd=517,cc=518,Cd=519,Id=35044,zh=35048;var Wh="300 es",zn=2e3,br=2001;function Sg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=Tr("canvas");return i.style.display="block",i}var vf={},Br=null;function Kh(...i){let e="THREE."+i.shift();Br?Br("log",e,...i):console.log(e,...i)}function bd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=bd(i);let e="THREE."+i.shift();if(Br)Br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Re(...i){i=bd(i);let e="THREE."+i.shift();if(Br)Br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bs(...i){let e=i.join(" ");e in vf||(vf[e]=!0,Te(...i))}function Td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bd={[ll]:cl,[hl]:dl,[ul]:Al,[Ir]:fl,[cl]:ll,[dl]:hl,[Al]:ul,[fl]:Ir},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Ta=Math.PI/180,Rr=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function qh(i,e){return(i%e+e)%e}function Ig(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ba(i,e,t){return(1-t)*i+t*e}function bg(i,e,t,n){return Ba(i,e,1-Math.exp(-t*n))}function Tg(i,e=1){return e-Math.abs(qh(i,e*2)-e)}function Bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Fg(i){return i*(.5-Math.random())}function Pg(i){i!==void 0&&(Ef=i);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(i){return i*Ta}function Ng(i){return i*Rr}function Og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),p=a((e+n)/2),A=r((e-n)/2),d=a((e-n)/2),c=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*p,l*A,l*d,o*h);break;case"YZY":i.set(l*d,o*p,l*A,o*h);break;case"ZXZ":i.set(l*A,l*d,o*p,o*h);break;case"XZX":i.set(o*p,l*f,l*c,o*h);break;case"YXY":i.set(l*c,o*p,l*f,o*h);break;case"ZYZ":i.set(l*f,l*c,o*p,o*h);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var hi={DEG2RAD:Ta,RAD2DEG:Rr,generateUUID:$r,clamp:qe,euclideanModulo:qh,mapLinear:Ig,inverseLerp:wg,lerp:Ba,damp:bg,pingpong:Tg,smoothstep:Bg,smootherstep:Rg,randInt:Lg,randFloat:Dg,randFloatSpread:Fg,seededRandom:Pg,degToRad:Ug,radToDeg:Ng,isPowerOfTwo:Og,ceilPowerOfTwo:Qg,floorPowerOfTwo:Gg,setQuaternionFromProperEuler:kg,normalize:ct,denormalize:ii},ke=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],p=n[s+2],A=n[s+3],d=r[a+0],c=r[a+1],f=r[a+2],m=r[a+3];if(A!==m||l!==d||h!==c||p!==f){let g=l*d+h*c+p*f+A*m;g<0&&(d=-d,c=-c,f=-f,m=-m,g=-g);let u=1-o;if(g<.9995){let v=Math.acos(g),C=Math.sin(v);u=Math.sin(u*v)/C,o=Math.sin(o*v)/C,l=l*u+d*o,h=h*u+c*o,p=p*u+f*o,A=A*u+m*o}else{l=l*u+d*o,h=h*u+c*o,p=p*u+f*o,A=A*u+m*o;let v=1/Math.sqrt(l*l+h*h+p*p+A*A);l*=v,h*=v,p*=v,A*=v}}e[t]=l,e[t+1]=h,e[t+2]=p,e[t+3]=A}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],p=n[s+3],A=r[a],d=r[a+1],c=r[a+2],f=r[a+3];return e[t]=o*f+p*A+l*c-h*d,e[t+1]=l*f+p*d+h*A-o*c,e[t+2]=h*f+p*c+o*d-l*A,e[t+3]=p*f-o*A-l*d-h*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),p=o(s/2),A=o(r/2),d=l(n/2),c=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*p*A+h*c*f,this._y=h*c*A-d*p*f,this._z=h*p*f+d*c*A,this._w=h*p*A-d*c*f;break;case"YXZ":this._x=d*p*A+h*c*f,this._y=h*c*A-d*p*f,this._z=h*p*f-d*c*A,this._w=h*p*A+d*c*f;break;case"ZXY":this._x=d*p*A-h*c*f,this._y=h*c*A+d*p*f,this._z=h*p*f+d*c*A,this._w=h*p*A-d*c*f;break;case"ZYX":this._x=d*p*A-h*c*f,this._y=h*c*A+d*p*f,this._z=h*p*f-d*c*A,this._w=h*p*A+d*c*f;break;case"YZX":this._x=d*p*A+h*c*f,this._y=h*c*A+d*p*f,this._z=h*p*f-d*c*A,this._w=h*p*A-d*c*f;break;case"XZY":this._x=d*p*A-h*c*f,this._y=h*c*A-d*p*f,this._z=h*p*f+d*c*A,this._w=h*p*A+d*c*f;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],p=t[6],A=t[10],d=n+o+A;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(p-l)*c,this._y=(r-h)*c,this._z=(a-s)*c}else if(n>o&&n>A){let c=2*Math.sqrt(1+n-o-A);this._w=(p-l)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+h)/c}else if(o>A){let c=2*Math.sqrt(1+o-n-A);this._w=(r-h)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(l+p)/c}else{let c=2*Math.sqrt(1+A-n-o);this._w=(a-s)/c,this._x=(r+h)/c,this._y=(l+p)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,p=t._w;return this._x=n*p+a*o+s*h-r*l,this._y=s*p+a*l+r*o-n*h,this._z=r*p+a*h+n*l-s*o,this._w=a*p-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);l=Math.sin(l*h)/p,t=Math.sin(t*h)/p,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),p=2*(o*t-r*s),A=2*(r*n-a*t);return this.x=t+l*h+a*A-o*p,this.y=n+l*p+o*h-r*A,this.z=s+l*A+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new O,Mf=new rn,Fe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=l,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],p=n[4],A=n[7],d=n[2],c=n[5],f=n[8],m=s[0],g=s[3],u=s[6],v=s[1],C=s[4],y=s[7],E=s[2],S=s[5],w=s[8];return r[0]=a*m+o*v+l*E,r[3]=a*g+o*C+l*S,r[6]=a*u+o*y+l*w,r[1]=h*m+p*v+A*E,r[4]=h*g+p*C+A*S,r[7]=h*u+p*y+A*w,r[2]=d*m+c*v+f*E,r[5]=d*g+c*C+f*S,r[8]=d*u+c*y+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],p=e[8];return t*a*p-t*o*h-n*r*p+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],p=e[8],A=p*a-o*h,d=o*l-p*r,c=h*r-a*l,f=t*A+n*d+s*c;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=A*m,e[1]=(s*h-p*n)*m,e[2]=(o*n-s*a)*m,e[3]=d*m,e[4]=(p*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=c*m,e[7]=(n*l-h*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Fe,Sf=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Sf,fromXYZ:Cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Sf,fromXYZ:Cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var ze=Vg();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Tr("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hg=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var zg=0,eh=new O,qt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=_t,a=mn,o=It,l=Le,h=i.DEFAULT_ANISOTROPY,p=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=$r(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Gh;qt.DEFAULT_ANISOTROPY=1;var yt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],p=l[4],A=l[8],d=l[1],c=l[5],f=l[9],m=l[2],g=l[6],u=l[10];if(Math.abs(p-d)<.01&&Math.abs(A-m)<.01&&Math.abs(f-g)<.01){if(Math.abs(p+d)<.1&&Math.abs(A+m)<.1&&Math.abs(f+g)<.1&&Math.abs(h+c+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(h+1)/2,y=(c+1)/2,E=(u+1)/2,S=(p+d)/4,w=(A+m)/4,_=(f+g)/4;return C>y&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=w/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-f)*(g-f)+(A-m)*(A-m)+(d-p)*(d-p));return Math.abs(v)<.001&&(v=1),this.x=(g-f)/v,this.y=(A-m)/v,this.z=(d-p)/v,this.w=Math.acos((h+c+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new qt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,h,p,A,d,c,f,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,p,A,d,c,f,m,g)}set(e,t,n,s,r,a,o,l,h,p,A,d,c,f,m,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=h,u[6]=p,u[10]=A,u[14]=d,u[3]=c,u[7]=f,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),p=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let d=a*p,c=a*A,f=o*p,m=o*A;t[0]=l*p,t[4]=-l*A,t[8]=h,t[1]=c+f*h,t[5]=d-m*h,t[9]=-o*l,t[2]=m-d*h,t[6]=f+c*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*p,c=l*A,f=h*p,m=h*A;t[0]=d+m*o,t[4]=f*o-c,t[8]=a*h,t[1]=a*A,t[5]=a*p,t[9]=-o,t[2]=c*o-f,t[6]=m+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*p,c=l*A,f=h*p,m=h*A;t[0]=d-m*o,t[4]=-a*A,t[8]=f+c*o,t[1]=c+f*o,t[5]=a*p,t[9]=m-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*p,c=a*A,f=o*p,m=o*A;t[0]=l*p,t[4]=f*h-c,t[8]=d*h+m,t[1]=l*A,t[5]=m*h+d,t[9]=c*h-f,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,c=a*h,f=o*l,m=o*h;t[0]=l*p,t[4]=m-d*A,t[8]=f*A+c,t[1]=A,t[5]=a*p,t[9]=-o*p,t[2]=-h*p,t[6]=c*A+f,t[10]=d-m*A}else if(e.order==="XZY"){let d=a*l,c=a*h,f=o*l,m=o*h;t[0]=l*p,t[4]=-A,t[8]=h*p,t[1]=d*A+m,t[5]=a*p,t[9]=c*A-f,t[2]=f*A-c,t[6]=o*p,t[10]=m*A+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wg,e,Kg)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Xi.crossVectors(n,vn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Xi.crossVectors(n,vn)),Xi.normalize(),No.crossVectors(vn,Xi),s[0]=Xi.x,s[4]=No.x,s[8]=vn.x,s[1]=Xi.y,s[5]=No.y,s[9]=vn.y,s[2]=Xi.z,s[6]=No.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],p=n[1],A=n[5],d=n[9],c=n[13],f=n[2],m=n[6],g=n[10],u=n[14],v=n[3],C=n[7],y=n[11],E=n[15],S=s[0],w=s[4],_=s[8],I=s[12],T=s[1],D=s[5],R=s[9],L=s[13],B=s[2],N=s[6],G=s[10],z=s[14],j=s[3],W=s[7],Z=s[11],q=s[15];return r[0]=a*S+o*T+l*B+h*j,r[4]=a*w+o*D+l*N+h*W,r[8]=a*_+o*R+l*G+h*Z,r[12]=a*I+o*L+l*z+h*q,r[1]=p*S+A*T+d*B+c*j,r[5]=p*w+A*D+d*N+c*W,r[9]=p*_+A*R+d*G+c*Z,r[13]=p*I+A*L+d*z+c*q,r[2]=f*S+m*T+g*B+u*j,r[6]=f*w+m*D+g*N+u*W,r[10]=f*_+m*R+g*G+u*Z,r[14]=f*I+m*L+g*z+u*q,r[3]=v*S+C*T+y*B+E*j,r[7]=v*w+C*D+y*N+E*W,r[11]=v*_+C*R+y*G+E*Z,r[15]=v*I+C*L+y*z+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],p=e[2],A=e[6],d=e[10],c=e[14],f=e[3],m=e[7],g=e[11],u=e[15],v=l*c-h*d,C=o*c-h*A,y=o*d-l*A,E=a*c-h*p,S=a*d-l*p,w=a*A-o*p;return t*(m*v-g*C+u*y)-n*(f*v-g*E+u*S)+s*(f*C-m*E+u*w)-r*(f*y-m*S+g*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],p=e[10];return t*(a*p-o*h)-n*(r*p-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],p=e[8],A=e[9],d=e[10],c=e[11],f=e[12],m=e[13],g=e[14],u=e[15],v=t*o-n*a,C=t*l-s*a,y=t*h-r*a,E=n*l-s*o,S=n*h-r*o,w=s*h-r*l,_=p*m-A*f,I=p*g-d*f,T=p*u-c*f,D=A*g-d*m,R=A*u-c*m,L=d*u-c*g,B=v*L-C*R+y*D+E*T-S*I+w*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/B;return e[0]=(o*L-l*R+h*D)*N,e[1]=(s*R-n*L-r*D)*N,e[2]=(m*w-g*S+u*E)*N,e[3]=(d*S-A*w-c*E)*N,e[4]=(l*T-a*L-h*I)*N,e[5]=(t*L-s*T+r*I)*N,e[6]=(g*y-f*w-u*C)*N,e[7]=(p*w-d*y+c*C)*N,e[8]=(a*R-o*T+h*_)*N,e[9]=(n*T-t*R-r*_)*N,e[10]=(f*S-m*y+u*v)*N,e[11]=(A*y-p*S-c*v)*N,e[12]=(o*I-a*D-l*_)*N,e[13]=(t*D-n*I+s*_)*N,e[14]=(m*C-f*E-g*v)*N,e[15]=(p*E-A*C+d*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,p*o+n,p*l-s*a,0,h*l-s*o,p*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,p=a+a,A=o+o,d=r*h,c=r*p,f=r*A,m=a*p,g=a*A,u=o*A,v=l*h,C=l*p,y=l*A,E=n.x,S=n.y,w=n.z;return s[0]=(1-(m+u))*E,s[1]=(c+y)*E,s[2]=(f-C)*E,s[3]=0,s[4]=(c-y)*S,s[5]=(1-(d+u))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(f+C)*w,s[9]=(g-v)*w,s[10]=(1-(d+m))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let h=1/a,p=1/o,A=1/l;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=p,Qn.elements[5]*=p,Qn.elements[6]*=p,Qn.elements[8]*=A,Qn.elements[9]*=A,Qn.elements[10]*=A,t.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){let h=this.elements,p=2*r/(t-e),A=2*r/(n-s),d=(t+e)/(t-e),c=(n+s)/(n-s),f,m;if(l)f=r/(a-r),m=a*r/(a-r);else if(o===zn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===br)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=A,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){let h=this.elements,p=2/(t-e),A=2/(n-s),d=-(t+e)/(t-e),c=-(n+s)/(n-s),f,m;if(l)f=1/(a-r),m=a/(a-r);else if(o===zn)f=-2/(a-r),m=-(a+r)/(a-r);else if(o===br)f=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=A,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new O,Qn=new tt,Wg=new O(0,0,0),Kg=new O(1,1,1),Xi=new O,No=new O,vn=new O,If=new tt,wf=new rn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],p=s[9],A=s[2],d=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-A,c),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,c),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wf.setFromEuler(this),this.setFromQuaternion(wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var La=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,bf=new O,ur=new rn,_i=new tt,Oo=new O,Ma=new O,Xg=new O,Yg=new rn,Tf=new O(1,0,0),Bf=new O(0,1,0),Rf=new O(0,0,1),Lf={type:"added"},Jg={type:"removed"},fr={type:"childadded",child:null},th={type:"childremoved",child:null},Xt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Wn,n=new rn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Fe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Bf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Bf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ma,Oo,this.up):_i.lookAt(Oo,Ma,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(_i),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Re("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lf),fr.child=e,this.dispatchEvent(fr),fr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jg),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lf),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,Xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,p=l.length;h<p;h++){let A=l[h];r(e.shapes,A)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),p=a(e.images),A=a(e.shapes),d=a(e.skeletons),c=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),A.length>0&&(n.shapes=A),d.length>0&&(n.skeletons=d),c.length>0&&(n.animations=c),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let h in o){let p=o[h];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new O(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jg={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),u=this._getHandJoint(h,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let p=h.joints["index-finger-tip"],A=h.joints["thumb-tip"],d=p.position.distanceTo(A.position),c=.02,f=.005;h.inputState.pinching&&d>c+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=c-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ze.workingColorSpace){if(e=qh(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nh(a,r,e+1/3),this.g=nh(a,r,e),this.b=nh(a,r,e-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ze.workingToColorSpace(nn.copy(this),e),Math.round(qe(nn.r*255,0,255))*65536+Math.round(qe(nn.g*255,0,255))*256+Math.round(qe(nn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,p=(o+a)/2;if(o===a)l=0,h=0;else{let A=a-o;switch(h=p<=.5?A/(a+o):A/(2-a-o),a){case n:l=(s-r)/A+(s<r?6:0);break;case s:l=(r-n)/A+2;break;case r:l=(n-s)/A+4;break}l/=6}return e.h=l,e.s=h,e.l=p,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=bt){ze.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Qo);let n=Ba(Yi.h,Qo.h,t),s=Ba(Yi.s,Qo.s,t),r=Ba(Yi.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Pe;Pe.NAMES=Rd;var Da=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new O,xi=new O,ih=new O,yi=new O,dr=new O,Ar=new O,Df=new O,sh=new O,rh=new O,ah=new O,oh=new yt,lh=new yt,ch=new yt,$i=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),xi.subVectors(n,t),ih.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(xi),l=Gn.dot(ih),h=xi.dot(xi),p=xi.dot(ih),A=a*h-o*o;if(A===0)return r.set(0,0,0),null;let d=1/A,c=(h*l-o*p)*d,f=(a*p-o*l)*d;return r.set(1-c-f,f,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(lh,r.y),a.addScaledVector(ch,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),xi.subVectors(e,t),Gn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Gn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),Ar.subVectors(r,n),sh.subVectors(e,n);let l=dr.dot(sh),h=Ar.dot(sh);if(l<=0&&h<=0)return t.copy(n);rh.subVectors(e,s);let p=dr.dot(rh),A=Ar.dot(rh);if(p>=0&&A<=p)return t.copy(s);let d=l*A-p*h;if(d<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(dr,a);ah.subVectors(e,r);let c=dr.dot(ah),f=Ar.dot(ah);if(f>=0&&c<=f)return t.copy(r);let m=c*h-l*f;if(m<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(Ar,o);let g=p*f-c*A;if(g<=0&&A-p>=0&&c-f>=0)return Df.subVectors(r,s),o=(A-p)/(A-p+(c-f)),t.copy(s).addScaledVector(Df,o);let u=1/(g+m+d);return a=m*u,o=d*u,t.copy(n).addScaledVector(dr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),ko.subVectors(this.max,Sa),pr.subVectors(e.a,Sa),gr.subVectors(e.b,Sa),mr.subVectors(e.c,Sa),Ji.subVectors(gr,pr),ji.subVectors(mr,gr),Ss.subVectors(pr,mr);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return!hh(t,pr,gr,mr,ko)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,pr,gr,mr,ko))?!1:(Vo.crossVectors(Ji,ji),t=[Vo.x,Vo.y,Vo.z],hh(t,pr,gr,mr,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new O,new O,new O,new O,new O,new O,new O,new O],kn=new O,Go=new Ln,pr=new O,gr=new O,mr=new O,Ji=new O,ji=new O,Ss=new O,Sa=new O,ko=new O,Vo=new O,Cs=new O;function hh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),h=t.dot(Cs),p=n.dot(Cs);if(Math.max(-Math.max(l,h,p),Math.min(l,h,p))>o)return!1}return!0}var Si=Zg();function Zg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,p=0;for(;(h&8388608)===0;)h<<=1,p-=8388608;h&=-8388609,p+=947912704,r[l]=h|p}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function En(i){Math.abs(i)>65504&&Te("DataUtils.toHalfFloat(): Value out of range."),i=qe(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function Ho(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var Dt=new O,zo=new ke,$g=0,ht=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=Ht,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Fa=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pa=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ua=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ho(this.array[e*this.itemSize]);return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=En(t),this}getY(e){let t=Ho(this.array[e*this.itemSize+1]);return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=En(t),this}getZ(e){let t=Ho(this.array[e*this.itemSize+2]);return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=En(t),this}getW(e){let t=Ho(this.array[e*this.itemSize+3]);return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=En(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this.array[e+2]=En(s),this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=En(t),this.array[e+1]=En(n),this.array[e+2]=En(s),this.array[e+3]=En(r),this}},Ye=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=new Ln,Ca=new O,uh=new O,Ii=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(uh)),this.expandByPoint(Ca.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,Rn=new tt,fh=new Xt,_r=new O,Mn=new Ln,Ia=new Ln,Vt=new O,vt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sg(e)?Pa:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return fh.lookAt(e),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Mn.min,Ia.min),Mn.expandByPoint(Vt),Vt.addVectors(Mn.max,Ia.max),Mn.expandByPoint(Vt)):(Mn.expandByPoint(Ia.min),Mn.expandByPoint(Ia.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Vt.fromBufferAttribute(o,h),l&&(_r.fromBufferAttribute(e,h),Vt.add(_r)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new O,l[_]=new O;let h=new O,p=new O,A=new O,d=new ke,c=new ke,f=new ke,m=new O,g=new O;function u(_,I,T){h.fromBufferAttribute(n,_),p.fromBufferAttribute(n,I),A.fromBufferAttribute(n,T),d.fromBufferAttribute(r,_),c.fromBufferAttribute(r,I),f.fromBufferAttribute(r,T),p.sub(h),A.sub(h),c.sub(d),f.sub(d);let D=1/(c.x*f.y-f.x*c.y);isFinite(D)&&(m.copy(p).multiplyScalar(f.y).addScaledVector(A,-c.y).multiplyScalar(D),g.copy(A).multiplyScalar(c.x).addScaledVector(p,-f.x).multiplyScalar(D),o[_].add(m),o[I].add(m),o[T].add(m),l[_].add(g),l[I].add(g),l[T].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let _=0,I=v.length;_<I;++_){let T=v[_],D=T.start,R=T.count;for(let L=D,B=D+R;L<B;L+=3)u(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let C=new O,y=new O,E=new O,S=new O;function w(_){E.fromBufferAttribute(s,_),S.copy(E);let I=o[_];C.copy(I),C.sub(E.multiplyScalar(E.dot(I))).normalize(),y.crossVectors(S,I);let D=y.dot(l[_])<0?-1:1;a.setXYZW(_,C.x,C.y,C.z,D)}for(let _=0,I=v.length;_<I;++_){let T=v[_],D=T.start,R=T.count;for(let L=D,B=D+R;L<B;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,c=n.count;d<c;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,p=new O,A=new O;if(e)for(let d=0,c=e.count;d<c;d+=3){let f=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),p.subVectors(a,r),A.subVectors(s,r),p.cross(A),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,g),o.add(p),l.add(p),h.add(p),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,c=t.count;d<c;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),p.subVectors(a,r),A.subVectors(s,r),p.cross(A),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let h=o.array,p=o.itemSize,A=o.normalized,d=new h.constructor(l.length*p),c=0,f=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?c=l[m]*o.data.stride+o.offset:c=l[m]*p;for(let u=0;u<p;u++)d[f++]=h[c++]}return new ht(d,p,A)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let p=0,A=h.length;p<A;p++){let d=h[p],c=e(d,n);l.push(c)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],p=[];for(let A=0,d=h.length;A<d;A++){let c=h[A];p.push(c.toJSON(e.data))}p.length>0&&(s[l]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],A=r[h];for(let d=0,c=A.length;d<c;d++)p.push(A[d].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let A=a[h];this.addGroup(A.start,A.count,A.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new O,nm=new O,im=new Fe,Vn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dh.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,wi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Gr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Lh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new O,Ah=new O,Wo=new O,Ko=new O,Na=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ah.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=Ko.dot(this.direction),l=-Ko.dot(Wo),h=Ko.lengthSq(),p=Math.abs(1-a*a),A,d,c,f;if(p>0)if(A=a*l-o,d=a*o-l,f=r*p,A>=0)if(d>=-f)if(d<=f){let m=1/p;A*=m,d*=m,c=A*(A+a*d+2*o)+d*(a*A+d+2*l)+h}else d=r,A=Math.max(0,-(a*d+o)),c=-A*A+d*(d+2*l)+h;else d=-r,A=Math.max(0,-(a*d+o)),c=-A*A+d*(d+2*l)+h;else d<=-f?(A=Math.max(0,-(-a*r+o)),d=A>0?-r:Math.min(Math.max(-r,-l),r),c=-A*A+d*(d+2*l)+h):d<=f?(A=0,d=Math.min(Math.max(-r,-l),r),c=d*(d+2*l)+h):(A=Math.max(0,-(a*r+o)),d=A>0?r:Math.min(Math.max(-r,-l),r),c=-A*A+d*(d+2*l)+h);else d=a>0?-r:r,A=Math.max(0,-(a*d+o)),c=-A*A+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(Ah).addScaledVector(Wo,d),c}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,p=1/this.direction.y,A=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),p>=0?(r=(e.min.y-d.y)*p,a=(e.max.y-d.y)*p):(r=(e.max.y-d.y)*p,a=(e.min.y-d.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),A>=0?(o=(e.min.z-d.z)*A,l=(e.max.z-d.z)*A):(o=(e.max.z-d.z)*A,l=(e.min.z-d.z)*A),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,p=o.z,A=e.x-a.x,d=e.y-a.y,c=e.z-a.z,f=t.x-a.x,m=t.y-a.y,g=t.z-a.z,u=n.x-a.x,v=n.y-a.y,C=n.z-a.z,y=Math.abs(l),E=Math.abs(h),S=Math.abs(p),w,_,I,T,D,R,L,B,N,G,z,j;if(y>=E&&y>=S?(I=l,R=A,N=f,j=u,l>=0?(w=h,_=p,T=d,D=c,L=m,B=g,G=v,z=C):(w=p,_=h,T=c,D=d,L=g,B=m,G=C,z=v)):E>=S?(I=h,R=d,N=m,j=v,h>=0?(w=p,_=l,T=c,D=A,L=g,B=f,G=C,z=u):(w=l,_=p,T=A,D=c,L=f,B=g,G=u,z=C)):(I=p,R=c,N=g,j=C,p>=0?(w=l,_=h,T=A,D=d,L=f,B=m,G=u,z=v):(w=h,_=l,T=d,D=A,L=m,B=f,G=v,z=u)),I===0)return null;let W=w/I,Z=_/I,q=1/I,re=T-W*R,ue=D-Z*R,je=L-W*N,Oe=B-Z*N,Je=G-W*j,X=z-Z*j,te=Je*Oe-X*je,_e=re*X-ue*Je,De=je*ue-Oe*re;if(s){if(te<0||_e<0||De<0)return null}else if((te<0||_e<0||De<0)&&(te>0||_e>0||De>0))return null;let me=te+_e+De;if(me===0)return null;let Ne=q*(te*R+_e*N+De*j);return(me>0?Ne<0:Ne>0)?null:this.at(Ne/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ff=new tt,Is=new Na,qo=new Ii,Pf=new O,Xo=new O,Yo=new O,Jo=new O,ph=new O,jo=new O,Uf=new O,Zo=new O,it=class extends Xt{constructor(e=new vt,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let p=o[l],A=r[l];p!==0&&(ph.fromBufferAttribute(A,e),a?jo.addScaledVector(ph,p):jo.addScaledVector(ph.sub(t),p))}t.add(jo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(qo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(qo,Pf)===null||Is.origin.distanceToSquared(Pf)>(e.far-e.near)**2))&&(Ff.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Ff),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,A=r.attributes.normal,d=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let g=d[f],u=a[g.materialIndex],v=Math.max(g.start,c.start),C=Math.min(o.count,Math.min(g.start+g.count,c.start+c.count));for(let y=v,E=C;y<E;y+=3){let S=o.getX(y),w=o.getX(y+1),_=o.getX(y+2);s=$o(this,u,e,n,h,p,A,S,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,c.start),m=Math.min(o.count,c.start+c.count);for(let g=f,u=m;g<u;g+=3){let v=o.getX(g),C=o.getX(g+1),y=o.getX(g+2);s=$o(this,a,e,n,h,p,A,v,C,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,m=d.length;f<m;f++){let g=d[f],u=a[g.materialIndex],v=Math.max(g.start,c.start),C=Math.min(l.count,Math.min(g.start+g.count,c.start+c.count));for(let y=v,E=C;y<E;y+=3){let S=y,w=y+1,_=y+2;s=$o(this,u,e,n,h,p,A,S,w,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,c.start),m=Math.min(l.count,c.start+c.count);for(let g=f,u=m;g<u;g+=3){let v=g,C=g+1,y=g+2;s=$o(this,a,e,n,h,p,A,v,C,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function rm(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===os,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Zo);return h<t.near||h>t.far?null:{distance:h,point:Zo.clone(),object:i}}function $o(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,Xo),i.getVertexPosition(l,Yo),i.getVertexPosition(h,Jo);let p=rm(i,e,t,n,Xo,Yo,Jo,Uf);if(p){let A=new O;$i.getBarycoord(Uf,Xo,Yo,Jo,A),s&&(p.uv=$i.getInterpolatedAttribute(s,o,l,h,A,new ke)),r&&(p.uv1=$i.getInterpolatedAttribute(r,o,l,h,A,new ke)),a&&(p.normal=$i.getInterpolatedAttribute(a,o,l,h,A,new O),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new O,materialIndex:0};$i.getNormal(Xo,Yo,Jo,d.normal),p.face=d,p.barycoord=A}return p}var bi=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=Tt,p=Tt,A,d){super(null,a,o,l,h,p,s,r,A,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oa=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new tt,Nf=new tt,el=[],Of=new Ln,am=new tt,wa=new it,ba=new Ii,oi=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Of.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),ba.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Nf.multiplyMatrices(n,xr),wa.matrixWorld=Nf,wa.raycast(e,el);for(let a=0,o=el.length;a<o;a++){let l=el[a];l.instanceId=r,l.object=this,t.push(l)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,ci,Ht));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new Ii,om=new ke(.5,.5),tl=new O,Ur=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],p=r[4],A=r[5],d=r[6],c=r[7],f=r[8],m=r[9],g=r[10],u=r[11],v=r[12],C=r[13],y=r[14],E=r[15];if(s[0].setComponents(h-a,c-p,u-f,E-v).normalize(),s[1].setComponents(h+a,c+p,u+f,E+v).normalize(),s[2].setComponents(h+o,c+A,u+m,E+C).normalize(),s[3].setComponents(h-o,c-A,u-m,E-C).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(h-l,c-d,u-g,E-y).normalize();else if(s[4].setComponents(h-l,c-d,u-g,E-y).normalize(),t===zn)s[5].setComponents(h+l,c+d,u+g,E+y).normalize();else if(t===br)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=om.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xl=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new tt,Eh=new Na,nl=new Ii,il=new O,Qa=class extends Xt{constructor(e=new vt,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Qf.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(Qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,A=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),c=Math.min(h.count,a.start+a.count);for(let f=d,m=c;f<m;f++){let g=h.getX(f);il.fromBufferAttribute(A,g),Gf(il,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),c=Math.min(A.count,a.start+a.count);for(let f=d,m=c;f<m;f++)il.fromBufferAttribute(A,f),Gf(il,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gf(i,e,t,n,s,r,a){let o=Eh.distanceSqToPoint(i);if(o<t){let l=new O;Eh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ts=class extends qt{constructor(e,t,n,s,r,a,o,l,h,p,A,d){super(null,a,o,l,h,p,s,r,A,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Rs=class extends ts{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Hn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ga=class extends ts{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ri),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ka=class extends qt{constructor(e=[],t=Ri,n,s,r,a,o,l,h,p){super(e,t,n,s,r,a,o,l,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nr=class extends qt{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends qt{constructor(e,t,n=qn,s,r,a,o=Tt,l=Tt,h,p=si,A=1){if(p!==si&&p!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:A};super(d,s,r,a,o,l,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends ns{constructor(e,t=qn,n=Ri,s,r,a=Tt,o=Tt,l,h=si){let p={width:e,height:e,depth:1},A=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,o,l,h),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],p=[],A=[],d=0,c=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(A,2));function f(m,g,u,v,C,y,E,S,w,_,I){let T=y/w,D=E/_,R=y/2,L=E/2,B=S/2,N=w+1,G=_+1,z=0,j=0,W=new O;for(let Z=0;Z<G;Z++){let q=Z*D-L;for(let re=0;re<N;re++){let ue=re*T-R;W[m]=ue*v,W[g]=q*C,W[u]=B,h.push(W.x,W.y,W.z),W[m]=0,W[g]=0,W[u]=S>0?1:-1,p.push(W.x,W.y,W.z),A.push(re/w),A.push(1-Z/_),z+=1}}for(let Z=0;Z<_;Z++)for(let q=0;q<w;q++){let re=d+q+N*Z,ue=d+q+N*(Z+1),je=d+(q+1)+N*(Z+1),Oe=d+(q+1)+N*Z;l.push(re,ue,Oe),l.push(ue,je,Oe),j+=6}o.addGroup(c,j,I),c+=j,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ha=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new O,p=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let A=0,d=3;A<=t;A++,d+=3){let c=n+A/t*s;h.x=e*Math.cos(c),h.y=e*Math.sin(c),a.push(h.x,h.y,h.z),o.push(0,0,1),p.x=(a[d]/e+1)/2,p.y=(a[d+1]/e+1)/2,l.push(p.x,p.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(o,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],A=[],d=[],c=[],f=0,m=[],g=n/2,u=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(p),this.setAttribute("position",new Ye(A,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(c,2));function v(){let y=new O,E=new O,S=0,w=(t-e)/n;for(let _=0;_<=r;_++){let I=[],T=_/r,D=T*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,B=L*l+o,N=Math.sin(B),G=Math.cos(B);E.x=D*N,E.y=-T*n+g,E.z=D*G,A.push(E.x,E.y,E.z),y.set(N,w,G).normalize(),d.push(y.x,y.y,y.z),c.push(L,1-T),I.push(f++)}m.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let T=m[I][_],D=m[I+1][_],R=m[I+1][_+1],L=m[I][_+1];(e>0||I!==0)&&(p.push(T,D,L),S+=3),(t>0||I!==r-1)&&(p.push(D,R,L),S+=3)}h.addGroup(u,S,0),u+=S}function C(y){let E=f,S=new ke,w=new O,_=0,I=y===!0?e:t,T=y===!0?1:-1;for(let R=1;R<=s;R++)A.push(0,g*T,0),d.push(0,T,0),c.push(.5,.5),f++;let D=f;for(let R=0;R<=s;R++){let B=R/s*l+o,N=Math.cos(B),G=Math.sin(B);w.x=I*G,w.y=g*T,w.z=I*N,A.push(w.x,w.y,w.z),d.push(0,T,0),S.x=N*.5+.5,S.y=G*.5*T+.5,c.push(S.x,S.y),f++}for(let R=0;R<s;R++){let L=E+R,B=D+R;y===!0?p.push(B,B+1,L):p.push(B+1,B,L),_+=3}h.addGroup(u,_,y===!0?1:2),u+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class i extends Sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var is=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,p=l+1,A=e/o,d=t/l,c=[],f=[],m=[],g=[];for(let u=0;u<p;u++){let v=u*d-a;for(let C=0;C<h;C++){let y=C*A-r;f.push(y,-v,0),m.push(0,0,1),g.push(C/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let C=v+h*u,y=v+h*(u+1),E=v+1+h*(u+1),S=v+1+h*u;c.push(C,y,S),c.push(y,E,S)}this.setIndex(c),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(m,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ti=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,p=[],A=new O,d=new O,c=[],f=[],m=[],g=[];for(let u=0;u<=n;u++){let v=[],C=u/n,y=a+C*o,E=e*Math.cos(y),S=Math.sqrt(e*e-E*E),w=0;u===0&&a===0?w=.5/t:u===n&&l===Math.PI&&(w=-.5/t);for(let _=0;_<=t;_++){let I=_/t,T=s+I*r;A.x=-S*Math.cos(T),A.y=E,A.z=S*Math.sin(T),f.push(A.x,A.y,A.z),d.copy(A).normalize(),m.push(d.x,d.y,d.z),g.push(I+w,1-C),v.push(h++)}p.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let C=p[u][v+1],y=p[u][v],E=p[u+1][v],S=p[u+1][v+1];(u!==0||a>0)&&c.push(C,y,S),(u!==n-1||l<Math.PI)&&c.push(y,E,S)}this.setIndex(c),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(m,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wa=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],p=[],A=[],d=new O,c=new O,f=new O;for(let m=0;m<=n;m++){let g=a+m/n*o;for(let u=0;u<=s;u++){let v=u/s*r;c.x=(e+t*Math.cos(g))*Math.cos(v),c.y=(e+t*Math.cos(g))*Math.sin(v),c.z=t*Math.sin(g),h.push(c.x,c.y,c.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(c,d).normalize(),p.push(f.x,f.y,f.z),A.push(u/s),A.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let u=(s+1)*m+g-1,v=(s+1)*(m-1)+g-1,C=(s+1)*(m-1)+g,y=(s+1)*m+g;l.push(u,v,y),l.push(v,C,y)}this.setIndex(l),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kf(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}var hc={clone:Vs,merge:on},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var El=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=e,o=2*t-n;break;case vh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*n-t;break;case vh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,p=this._offsetPrev,A=this._offsetNext,d=this._weightPrev,c=this._weightNext,f=(n-t)/(s-t),m=f*f,g=m*f,u=-d*g+2*d*m-d*f,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*f+1,C=(-1-c)*g+(1.5+c)*m+.5*f,y=c*g-c*m;for(let E=0;E!==o;++E)r[E]=u*a[p+E]+v*a[h+E]+C*a[l+E]+y*a[A+E];return r}},Cl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,p=(n-t)/(s-t),A=1-p;for(let d=0;d!==o;++d)r[d]=a[h+d]*A+a[l+d]*p;return r}},Il=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,p=this.inTangents,A=this.outTangents;if(!p||!A){let f=(n-t)/(s-t),m=1-f;for(let g=0;g!==o;++g)r[g]=a[h+g]*m+a[l+g]*f;return r}let d=o*2,c=e-1;for(let f=0;f!==o;++f){let m=a[h+f],g=a[l+f],u=c*d+f*2,v=A[u],C=A[u+1],y=e*d+f*2,E=p[y],S=p[y+1],w=fm(n,t,v,E,s);r[f]=Ld(w,m,C,S,g)}return r}};function Ld(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function um(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ld(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=um(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gh(e.settings)&&(n.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case gl:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gh(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Re("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Re("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],p=e[o+1];if(h!==p&&(o!==1||h!==e[0]))if(s)l=!0;else{let A=o*n,d=A-n,c=A+n;for(let f=0;f!==n;++f){let m=t[A+f];if(m!==t[d+f]||m!==t[c+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let A=o*n,d=a*n;for(let c=0;c!==n;++c)t[d+c]=t[A+c]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=gl;var rs=class extends Cn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ra;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="color";var Tl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="number";var Bl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let p=h+o;h!==p;h+=4)rn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ka=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Cn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ra;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="vector";var Cr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,A){return h.push(p,A),this},this.removeHandler=function(p){let A=h.indexOf(p);return A!==-1&&h.splice(A,2),this},this.getHandler=function(p){for(let A=0,d=h.length;A<d;A+=2){let c=h[A],f=h[A+1];if(c.global&&(c.lastIndex=0),c.test(p))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new Ll,Bi=class{constructor(e){this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},Ls=class extends Bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Cr.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let p=Mi[e],A=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),c=d?parseInt(d):0,f=c!==0,m=0,g=new ReadableStream({start(u){v();function v(){A.read().then(({done:C,value:y})=>{if(C)u.close();else{m+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:c});for(let S=0,w=p.length;S<w;S++){let _=p[S];_.onProgress&&_.onProgress(E)}u.enqueue(y),v()}},C=>{u.error(C)})}}});return new Response(g)}else throw new Mh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(p=>new DOMParser().parseFromString(p,o));case"json":return h.json();default:if(o==="")return h.text();{let A=/charset="?([^;"\s]*)"?/i.exec(o),d=A&&A[1]?A[1].toLowerCase():void 0,c=new TextDecoder(d);return h.arrayBuffer().then(f=>c.decode(f))}}}).then(h=>{Cr.add(`file:${e}`,h);let p=Mi[e];delete Mi[e];for(let A=0,d=p.length;A<d;A++){let c=p[A];c.onLoad&&c.onLoad(h)}}).catch(h=>{let p=Mi[e];if(p===void 0)throw this.manager.itemError(e),h;delete Mi[e];for(let A=0,d=p.length;A<d;A++){let c=p[A];c.onError&&c.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,Dl=class extends Bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Cr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let A=vr.get(a);A===void 0&&(A=[],vr.set(a,A)),A.push({onLoad:t,onError:s})}return a}let o=Tr("img");function l(){p(),t&&t(this);let A=vr.get(this)||[];for(let d=0;d<A.length;d++){let c=A[d];c.onLoad&&c.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function h(A){p(),s&&s(A),Cr.remove(`image:${e}`);let d=vr.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onError&&f.onError(A)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cr.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var qa=class extends Bi{constructor(e){super(e)}load(e,t,n,s){let r=new qt,a=new Dl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xa=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ya=class extends Xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new tt,zf=new O,Wf=new O,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Le,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=new O,rl=new rn,ni=new O,Ja=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sl,rl,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new O,Kf=new ke,qf=new ke,sn=class extends Ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,qf),t.subVectors(qf,Kf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Or=class extends Ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends Fl{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Mr=1,Pl=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Er,Mr,e,t);s.layers=this.layers,this.add(s);let r=new sn(Er,Mr,e,t);r.layers=this.layers,this.add(r);let a=new sn(Er,Mr,e,t);a.layers=this.layers,this.add(a);let o=new sn(Er,Mr,e,t);o.layers=this.layers,this.add(o);let l=new sn(Er,Mr,e,t);l.layers=this.layers,this.add(l);let h=new sn(Er,Mr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,p]=this.children,A=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(A,d,c),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ul=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yh="\\[\\]\\.:\\/",dm=new RegExp("["+Yh+"]","g"),Jh="[^"+Yh+"]",Am="[^"+Yh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Jh),gm=/(WCOD+)?/.source.replace("WCOD",Am),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),xm=new RegExp("^"+pm+gm+mm+_m+"$"),ym=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Re("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ch;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AE=new Float32Array(1);var Ih=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function jh(i,e,t,n){let s=vm(n);switch(t){case Hh:return i*e;case ci:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case _n:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case Us:return i*e*3/s.components*s.byteLength;case It:return i*e*4/s.components*s.byteLength;case Kl:return i*e*4/s.components*s.byteLength;case cs:case Di:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case Fi:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:case Ns:return Math.max(i,16)*Math.max(e,8)/4;case zr:case hs:return Math.max(i,8)*Math.max(e,8)/2;case Wr:case Os:case Kr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case Gs:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pi:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case us:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fs:case ac:case Yr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jr:case jr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ks:case Zr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vm(i){switch(i){case Le:case kh:return{byteLength:1,components:1};case Li:case Vh:case Nt:return{byteLength:2,components:1};case Vl:case Hl:return{byteLength:2,components:4};case qn:case kl:case Ht:return{byteLength:4,components:1};case Vr:case Hr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function tA(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){let e=new WeakMap;function t(o,l){let h=o.array,p=o.usage,A=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,p),o.onUploadCallback();let c;if(h instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=i.SHORT;else if(h instanceof Uint32Array)c=i.UNSIGNED_INT;else if(h instanceof Int32Array)c=i.INT;else if(h instanceof Int8Array)c=i.BYTE;else if(h instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:A}}function n(o,l,h){let p=l.array,A=l.updateRanges;if(i.bindBuffer(h,o),A.length===0)i.bufferSubData(h,0,p);else{A.sort((c,f)=>c.start-f.start);let d=0;for(let c=1;c<A.length;c++){let f=A[d],m=A[c];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++d,A[d]=m)}A.length=d+1;for(let c=0,f=A.length;c<f;c++){let m=A[c];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,E0=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,M0=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,k_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,V_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,K_=`#define PHONG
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
}`,q_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,X_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
}`,J_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Sm,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:wm,alphatest_fragment:bm,alphatest_pars_fragment:Tm,aomap_fragment:Bm,aomap_pars_fragment:Rm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Fm,beginnormal_vertex:Pm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:zm,color_pars_vertex:Wm,color_vertex:Km,common:qm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:$m,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:o0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:A0,lights_pars_begin:p0,lights_toon_fragment:m0,lights_toon_pars_fragment:_0,lights_phong_fragment:x0,lights_phong_pars_fragment:y0,lights_physical_fragment:v0,lights_physical_pars_fragment:E0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:B0,map_fragment:R0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:F0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:U0,morphinstance_vertex:N0,morphcolor_vertex:O0,morphnormal_vertex:Q0,morphtarget_pars_vertex:G0,morphtarget_vertex:k0,normal_fragment_begin:V0,normal_fragment_maps:H0,normal_pars_fragment:z0,normal_pars_vertex:W0,normal_vertex:K0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:j0,opaque_fragment:Z0,packing:$0,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:d_,specularmap_fragment:A_,specularmap_pars_fragment:p_,tonemapping_fragment:g_,tonemapping_pars_fragment:m_,transmission_fragment:__,transmission_pars_fragment:x_,uv_pars_fragment:y_,uv_pars_vertex:v_,uv_vertex:E_,worldpos_vertex:M_,background_vert:S_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:w_,cube_vert:b_,cube_frag:T_,depth_vert:B_,depth_frag:R_,distance_vert:L_,distance_frag:D_,equirect_vert:F_,equirect_frag:P_,linedashed_vert:U_,linedashed_frag:N_,meshbasic_vert:O_,meshbasic_frag:Q_,meshlambert_vert:G_,meshlambert_frag:k_,meshmatcap_vert:V_,meshmatcap_frag:H_,meshnormal_vert:z_,meshnormal_frag:W_,meshphong_vert:K_,meshphong_frag:q_,meshphysical_vert:X_,meshphysical_frag:Y_,meshtoon_vert:J_,meshtoon_frag:j_,points_vert:Z_,points_frag:$_,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},de={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},fi={basic:{uniforms:on([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:on([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:on([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:on([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:on([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:on([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:on([de.points,de.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:on([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:on([de.common,de.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:on([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:on([de.sprite,de.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:on([de.common,de.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:on([de.lights,de.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};fi.physical={uniforms:on([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var uc={r:0,b:0,g:0},sx=new tt,nA=new Fe;nA.set(-1,0,0,0,1,0,0,0,1);function rx(i,e,t,n,s,r){let a=new Pe(0),o=s===!0?0:1,l,h,p=null,A=0,d=null;function c(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){let y=v.backgroundBlurriness>0;C=e.get(C,y)}return C}function f(v){let C=!1,y=c(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),C=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,C){let y=c(C);y&&(y.isCubeTexture||y.mapping===$a)?(h===void 0&&(h=new it(new fn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Vs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(nA),h.material.toneMapped=ze.getTransfer(y.colorSpace)!==nt,(p!==y||A!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,p=y,A=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new it(new is(2,2),new Yt({name:"BackgroundMaterial",uniforms:Vs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=ze.getTransfer(y.colorSpace)!==nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||A!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=y,A=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,C){v.getRGB(uc,Xh(i)),t.buffers.color.setClear(uc.r,uc.g,uc.b,C,r)}function u(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:f,addToRenderList:m,dispose:u}}function ax(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,R,L,B,N){let G=!1,z=A(D,B,L,R);r!==z&&(r=z,h(r.object)),G=c(D,B,L,N),G&&f(D,B,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(D,R,L,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function h(D){return i.bindVertexArray(D)}function p(D){return i.deleteVertexArray(D)}function A(D,R,L,B){let N=B.wireframe===!0,G=n[R.id];G===void 0&&(G={},n[R.id]=G);let z=D.isInstancedMesh===!0?D.id:0,j=G[z];j===void 0&&(j={},G[z]=j);let W=j[L.id];W===void 0&&(W={},j[L.id]=W);let Z=W[N];return Z===void 0&&(Z=d(l()),W[N]=Z),Z}function d(D){let R=[],L=[],B=[];for(let N=0;N<t;N++)R[N]=0,L[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function c(D,R,L,B){let N=r.attributes,G=R.attributes,z=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let q=N[W],re=G[W];if(re===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function f(D,R,L,B){let N={},G=R.attributes,z=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let q=G[W];q===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),N[W]=re,z++}r.attributes=N,r.attributesNum=z,r.index=B}function m(){let D=r.newAttributes;for(let R=0,L=D.length;R<L;R++)D[R]=0}function g(D){u(D,0)}function u(D,R){let L=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;L[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),N[D]!==R&&(i.vertexAttribDivisor(D,R),N[D]=R)}function v(){let D=r.newAttributes,R=r.enabledAttributes;for(let L=0,B=R.length;L<B;L++)R[L]!==D[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function C(D,R,L,B,N,G,z){z===!0?i.vertexAttribIPointer(D,R,L,N,G):i.vertexAttribPointer(D,R,L,B,N,G)}function y(D,R,L,B){m();let N=B.attributes,G=L.getAttributes(),z=R.defaultAttributeValues;for(let j in G){let W=G[j];if(W.location>=0){let Z=N[j];if(Z===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let q=Z.normalized,re=Z.itemSize,ue=e.get(Z);if(ue===void 0)continue;let je=ue.buffer,Oe=ue.type,Je=ue.bytesPerElement,X=Oe===i.INT||Oe===i.UNSIGNED_INT||Z.gpuType===kl;if(Z.isInterleavedBufferAttribute){let te=Z.data,_e=te.stride,De=Z.offset;if(te.isInstancedInterleavedBuffer){for(let me=0;me<W.locationSize;me++)u(W.location+me,te.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,je);for(let me=0;me<W.locationSize;me++)C(W.location+me,re/W.locationSize,Oe,q,_e*Je,(De+re/W.locationSize*me)*Je,X)}else{if(Z.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)u(W.location+te,Z.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,je);for(let te=0;te<W.locationSize;te++)C(W.location+te,re/W.locationSize,Oe,q,re*Je,re/W.locationSize*te*Je,X)}}else if(z!==void 0){let q=z[j];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(W.location,q);break;case 3:i.vertexAttrib3fv(W.location,q);break;case 4:i.vertexAttrib4fv(W.location,q);break;default:i.vertexAttrib1fv(W.location,q)}}}}v()}function E(){I();for(let D in n){let R=n[D];for(let L in R){let B=R[L];for(let N in B){let G=B[N];for(let z in G)p(G[z].object),delete G[z];delete B[N]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let L in R){let B=R[L];for(let N in B){let G=B[N];for(let z in G)p(G[z].object),delete G[z];delete B[N]}}delete n[D.id]}function w(D){for(let R in n){let L=n[R];for(let B in L){let N=L[B];if(N[D.id]===void 0)continue;let G=N[D.id];for(let z in G)p(G[z].object),delete G[z];delete N[D.id]}}}function _(D){for(let R in n){let L=n[R],B=D.isInstancedMesh===!0?D.id:0,N=L[B];if(N!==void 0){for(let G in N){let z=N[G];for(let j in z)p(z[j].object),delete z[j];delete N[G]}delete L[B],Object.keys(L).length===0&&delete n[R]}}}function I(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:w,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function ox(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),t.update(h,n,p))}function o(l,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let d=0;for(let c=0;c<p;c++)d+=h[c];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==It&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let _=w===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Le&&w!==Ht&&!_&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=l(h);p!==h&&(Te("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let A=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:A,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:y,maxSamples:E,samples:S}}function cx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(A,d){let c=A.length!==0||d||n!==0||s;return s=d,n=A.length,c},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,d){t=p(A,d,0)},this.setState=function(A,d,c){let f=A.clippingPlanes,m=A.clipIntersection,g=A.clipShadows,u=i.get(A);if(!s||f===null||f.length===0||r&&!g)r?p(null):h();else{let v=r?0:n,C=v*4,y=u.clippingState||null;l.value=y,y=p(f,d,C,c);for(let E=0;E!==C;++E)y[E]=t[E];u.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(A,d,c,f){let m=A!==null?A.length:0,g=null;if(m!==0){if(g=l.value,f!==!0||g===null){let u=c+m*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let C=0,y=c;C!==m;++C,y+=4)a.copy(A[C]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}var ta=4,hx=6,ux=20,fx=256,no=new Or,Fd=new Pe,Zh=null,$h=0,eu=0,tu=!1,dx=new O,Hs=new O,ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=dx}=r;Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,$h,eu),this._renderer.xr.enabled=tu,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),$h=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:Nt,format:It,colorSpace:Ts,depthBuffer:!1},s=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ax(r)),this._blurMaterial=gx(r,e,t),this._ggxMaterial=px(r,e,t)}return s}_compileMaterial(e){let t=new it(new vt,e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,s,r){let l=new sn(90,1,t,n),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],A=this._renderer,d=A.autoClear,c=A.toneMapping;A.getClearColor(Fd),A.toneMapping=Kn,A.autoClear=!1,A.state.buffers.depth.getReversed()&&(A.setRenderTarget(s),A.clearDepth(),A.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new it(new fn,new ai({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,g=m.material,u=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,u=!0):(g.color.copy(Fd),u=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(l.up.set(0,h[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+p[C],r.y,r.z)):y===1?(l.up.set(0,0,h[C]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+p[C],r.z)):(l.up.set(0,h[C],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+p[C]));let E=this._cubeSize;ea(s,y*E,C>2?E:0,E,E),A.setRenderTarget(s),u&&A.render(m,l),A.render(e,l)}A.toneMapping=c,A.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ri||e.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ea(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,no)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,h=n/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),A=Math.sqrt(h*h-p*p),d=h*1.25,c=A*d,{_lodMax:f}=this,m=this._sizeLods[n],g=3*m*(n>f-ta?n-f+ta:0),u=4*(this._cubeSize-m);l.envMap.value=e.texture,l.roughness.value=c,l.mipInt.value=f-t,ea(r,g,u,3*m,2*m),s.setRenderTarget(r),s.render(o,no),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=f-n,ea(e,g,u,3*m,2*m),s.setRenderTarget(e),s.render(o,no)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-n;let p=this._sizeLods[s],A=3*p*(s>this._lodMax-ta?s-this._lodMax+ta:0),d=4*(this._cubeSize-p);ea(t,A,d,3*p,2*p),a.setRenderTarget(t),a.render(l,no)}};function Ax(i){let e=[],t=[],n=i,s=i-ta+1+hx;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),l=-o,h=1+o,p=[l,l,h,l,h,h,l,l,h,h,l,h],A=6,d=6,c=3,f=new Float32Array(c*d*A),m=new Float32Array(c*d*A);for(let u=0;u<A;u++){let v=u%3*2/3-1,C=u>2?0:-1,y=[v,C,0,v+2/3,C,0,v+2/3,C+1,0,v,C,0,v+2/3,C+1,0,v,C+1,0];f.set(y,c*d*u);for(let E=0;E<d;E++){let S=p[E*2]*2-1,w=p[E*2+1]*2-1;u===0?Hs.set(1,w,S):u===1?Hs.set(-S,1,-w):u===2?Hs.set(-S,w,1):u===3?Hs.set(-1,w,-S):u===4?Hs.set(-S,-1,w):Hs.set(S,w,-1),Hs.toArray(m,(u*d+E)*c)}}let g=new vt;g.setAttribute("position",new ht(f,c)),g.setAttribute("outputDirection",new ht(m,c)),t.push(new it(g,null)),n>ta&&n--}return{lodMeshes:t,sizeLods:e}}function Pd(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function px(i,e,t){return new Yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function gx(i,e,t){return new Yt({name:"SphericalGaussianBlur",defines:{SAMPLES:ux,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ud(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Nd(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var dc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:li});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===mn&&(t.minFilter=_t),new Pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,c=!1){return d==null?null:c?a(d):r(d)}function r(d){if(d&&d.isTexture){let c=d.mapping;if(c===Nl||c===Ol)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let m=new dc(f.height);return m.fromEquirectangularTexture(i,d),e.set(d,m),d.addEventListener("dispose",h),o(m.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let c=d.mapping,f=c===Nl||c===Ol,m=c===Ri||c===Ps;if(f||m){let g=t.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new ia(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return f&&v&&v.height>0||m&&v&&l(v)?(n===null&&(n=new ia(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",p),g.texture):null}}}return d}function o(d,c){return c===Nl?d.mapping=Ri:c===Ol&&(d.mapping=Ps),d}function l(d){let c=0,f=6;for(let m=0;m<f;m++)d[m]!==void 0&&c++;return c===f}function h(d){let c=d.target;c.removeEventListener("dispose",h);let f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function p(d){let c=d.target;c.removeEventListener("dispose",p);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function A(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:A}}function _x(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bs("WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,e,t,n){let s={},r=new WeakMap;function a(A){let d=A.target;d.index!==null&&e.remove(d.index);for(let f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",a),delete s[d.id];let c=r.get(d);c&&(e.remove(c),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(A,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(A){let d=A.attributes;for(let c in d)e.update(d[c],i.ARRAY_BUFFER)}function h(A){let d=[],c=A.index,f=A.attributes.position,m=0;if(f===void 0)return;if(c!==null){let v=c.array;m=c.version;for(let C=0,y=v.length;C<y;C+=3){let E=v[C+0],S=v[C+1],w=v[C+2];d.push(E,S,S,w,w,E)}}else{let v=f.array;m=f.version;for(let C=0,y=v.length/3-1;C<y;C+=3){let E=C+0,S=C+1,w=C+2;d.push(E,S,S,w,w,E)}}let g=new(f.count>=65535?Pa:Fa)(d,1);g.version=m;let u=r.get(A);u&&e.remove(u),r.set(A,g)}function p(A){let d=r.get(A);if(d){let c=A.index;c!==null&&d.version<c.version&&h(A)}else h(A);return r.get(A)}return{get:o,update:l,getWireframeAttribute:p}}function yx(i,e,t){let n;function s(A){n=A}let r,a;function o(A){r=A.type,a=A.bytesPerElement}function l(A,d){i.drawElements(n,d,r,A*a),t.update(d,n,1)}function h(A,d,c){c!==0&&(i.drawElementsInstanced(n,d,r,A*a,c),t.update(d,n,c))}function p(A,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,A,0,c);let m=0;for(let g=0;g<c;g++)m+=d[g];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=p}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,l){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,A=p!==void 0?p.length:0,d=n.get(o);if(d===void 0||d.count!==A){let I=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let c=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;c===!0&&(C=1),f===!0&&(C=2),m===!0&&(C=3);let y=o.attributes.position.count*C,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*E*4*A),w=new Bs(S,y,E,A);w.type=Ht,w.needsUpdate=!0;let _=C*4;for(let T=0;T<A;T++){let D=g[T],R=u[T],L=v[T],B=y*E*4*T;for(let N=0;N<D.count;N++){let G=N*_;c===!0&&(s.fromBufferAttribute(D,N),S[B+G+0]=s.x,S[B+G+1]=s.y,S[B+G+2]=s.z,S[B+G+3]=0),f===!0&&(s.fromBufferAttribute(R,N),S[B+G+4]=s.x,S[B+G+5]=s.y,S[B+G+6]=s.z,S[B+G+7]=0),m===!0&&(s.fromBufferAttribute(L,N),S[B+G+8]=s.x,S[B+G+9]=s.y,S[B+G+10]=s.z,S[B+G+11]=L.itemSize===4?s.w:1)}}d={count:A,texture:w,size:new ke(y,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let c=0;for(let m=0;m<h.length;m++)c+=h[m];let f=o.morphTargetsRelative?1:1-c;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Mx(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,A=h.geometry,d=e.get(h,A);if(r.get(d)!==p&&(e.update(d),r.set(d,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let c=h.skeleton;r.get(c)!==p&&(c.update(),r.set(c,p))}return d}function o(){r=new WeakMap}function l(h){let p=h.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}var Sx={[Fh]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new vt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let p=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new it(h,p),d=new Or(-1,1,1,-1,0,1),c=null,f=null,m=!1,g,u=null,v=[],C=!1;this.setSize=function(y,E){a.setSize(y,E),o!==null&&o.setSize(y,E),l!==null&&l.setSize(y,E);for(let S=0;S<v.length;S++){let w=v[S];w.setSize&&w.setSize(y,E)}},this.setEffects=function(y){v=y,C=v.length>0&&v[0].isRenderPass===!0;let E=a.width,S=a.height;v.length>0&&o===null&&(o=new gn(E,S,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),l=new gn(E,S,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<v.length;w++){let _=v[w];_.setSize&&_.setSize(E,S)}},this.begin=function(y,E){if(m||y.toneMapping===Kn&&v.length===0)return!1;if(u=E,E!==null){let S=E.width,w=E.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return C===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Kn,!0},this.hasRenderPass=function(){return C},this.end=function(y,E){y.toneMapping=g,m=!0;let S=a,w=o;for(let _=0;_<v.length;_++){let I=v[_];I.enabled!==!1&&(I.render(y,w,S,E),I.needsSwap!==!1&&(S=w,w=w===o?l:o))}if(c!==y.outputColorSpace||f!==y.toneMapping){c=y.outputColorSpace,f=y.toneMapping,p.defines={},ze.getTransfer(c)===nt&&(p.defines.SRGB_TRANSFER="");let _=Sx[f];_&&(p.defines[_]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(u),y.render(A,d),u=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var iA=new qt,su=new ns(1,1),sA=new Bs,rA=new Dr,aA=new ka,Od=[],Qd=[],Gd=new Float32Array(16),kd=new Float32Array(9),Vd=new Float32Array(4);function sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Ot(t,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Qt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Ot(t,n))return;kd.set(n),i.uniformMatrix3fv(this.addr,!1,kd),Qt(t,n)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Ot(t,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Qt(t,n)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(su.compareFunction=t.isReversedDepthBuffer()?cc:lc,r=su):r=iA,t.setTexture2D(e||r,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rA,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||aA,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sA,s)}function Wx(i){switch(i){case 5126:return Ix;case 35664:return wx;case 35665:return bx;case 35666:return Tx;case 35674:return Bx;case 35675:return Rx;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Fx;case 35668:case 35672:return Px;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Ox;case 36295:return Qx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return zx}}function Kx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=sa(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=sa(e,this.size,3);i.uniform3fv(this.addr,t)}function Yx(i,e){let t=sa(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jx(i,e){let t=sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zx(i,e){let t=sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function ey(i,e){i.uniform2iv(this.addr,e)}function ty(i,e){i.uniform3iv(this.addr,e)}function ny(i,e){i.uniform4iv(this.addr,e)}function iy(i,e){i.uniform1uiv(this.addr,e)}function sy(i,e){i.uniform2uiv(this.addr,e)}function ry(i,e){i.uniform3uiv(this.addr,e)}function ay(i,e){i.uniform4uiv(this.addr,e)}function oy(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=su:a=iA;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ly(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rA,r[a])}function cy(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||aA,r[a])}function hy(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sA,r[a])}function uy(i){switch(i){case 5126:return Kx;case 35664:return qx;case 35665:return Xx;case 35666:return Yx;case 35674:return Jx;case 35675:return jx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function Hd(i,e){i.seq.push(e),i.map[e.id]=e}function fy(i,e,t){let n=i.name,s=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),a=nu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Hd(t,h===void 0?new ru(o,i,e):new au(o,i,e));break}else{let A=t.map[o];A===void 0&&(A=new ou(o),Hd(t,A)),t=A}}}var na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dy=37297,Ay=0;function py(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wd=new Fe;function gy(i){ze._getMatrix(Wd,ze.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(ze.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+py(i.getShaderSource(e),o)}else return r}function my(i,e){let t=gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var _y={[Fh]:"Linear",[Ph]:"Reinhard",[Uh]:"Cineon",[Za]:"ACESFilmic",[Oh]:"AgX",[Qh]:"Neutral",[Nh]:"Custom"};function xy(i,e){let t=_y[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new O;function yy(){ze.getLuminanceCoefficients(fc);let i=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function My(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function so(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(Sy,Iy)}var Cy=new Map;function Iy(i,e){let t=Ge[e];if(t===void 0){let n=Cy.get(e);if(n!==void 0)t=Ge[n],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lu(t)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(wy,by)}function by(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ty={[Ds]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function By(i){return Ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[Ri]:"ENVMAP_TYPE_CUBE",[Ps]:"ENVMAP_TYPE_CUBE",[$a]:"ENVMAP_TYPE_CUBE_UV"};function Ly(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ry[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Dy={[Ps]:"ENVMAP_MODE_REFRACTION"};function Fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Py={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Py[i.combine]||"ENVMAP_BLENDING_NONE"}function Ny(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=By(t),h=Ly(t),p=Fy(t),A=Uy(t),d=Ny(t),c=vy(t),f=Ey(r),m=s.createProgram(),g,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),u.length>0&&(u+=`
`)):(g=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),u=[Jd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+A:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Kn?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=lu(a),a=qd(a,t),a=Xd(a,t),o=lu(o),o=qd(o,t),o=Xd(o,t),a=Yd(a),o=Yd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let C=v+g+a,y=v+u+o,E=zd(s,s.VERTEX_SHADER,C),S=zd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,E),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(D){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(S)||"",N=R.trim(),G=L.trim(),z=B.trim(),j=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,S);else{let Z=Kd(s,E,"vertex"),q=Kd(s,S,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+Z+`
`+q)}else N!==""?Te("WebGLProgram: Program Info Log:",N):(G===""||z==="")&&(W=!1);W&&(D.diagnostics={runnable:j,programLog:N,vertexShader:{log:G,prefix:g},fragmentShader:{log:z,prefix:u}})}s.deleteShader(E),s.deleteShader(S),_=new na(s,m),I=My(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let I;this.getAttributes=function(){return I===void 0&&w(this),I};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,dy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ay++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=S,this}var Qy=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=Qy++,this.code=e,this.usedTimes=0}};function Gy(i){return i===_n||i===Gs||i===ks}function ky(i,e,t,n,s,r){let a=new La,o=new cu,l=new Set,h=[],p=new Map,A=n.logarithmicDepthBuffer,d=n.precision,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,I,T,D,R,L){let B=D.fog,N=R.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,j=e.get(_.envMap||G,z),W=j&&j.mapping===$a?j.image.height:null,Z=c[_.type];_.precision!==null&&(d=n.getMaxPrecision(_.precision),d!==_.precision&&Te("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=q!==void 0?q.length:0,ue=0;N.morphAttributes.position!==void 0&&(ue=1),N.morphAttributes.normal!==void 0&&(ue=2),N.morphAttributes.color!==void 0&&(ue=3);let je,Oe,Je,X;if(Z){let At=fi[Z];je=At.vertexShader,Oe=At.fragmentShader}else{je=_.vertexShader,Oe=_.fragmentShader;let At=o.getVertexShaderStage(_),rt=o.getFragmentShaderStage(_);o.update(_,At,rt),Je=At.id,X=rt.id}let te=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),De=R.isInstancedMesh===!0,me=R.isBatchedMesh===!0,Ne=!!_.map,Ct=!!_.matcap,We=!!j,et=!!_.aoMap,dt=!!_.lightMap,Xe=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,kt=!!_.displacementMap,An=!!_.emissiveMap,St=!!_.metalnessMap,Rt=!!_.roughnessMap,U=_.anisotropy>0,$t=_.clearcoat>0,ot=_.dispersion>0,b=_.retroreflectivity>0,x=_.iridescence>0,Q=_.sheen>0,H=_.transmission>0,Y=U&&!!_.anisotropyMap,se=$t&&!!_.clearcoatMap,ae=$t&&!!_.clearcoatNormalMap,J=$t&&!!_.clearcoatRoughnessMap,ee=x&&!!_.iridescenceMap,oe=x&&!!_.iridescenceThicknessMap,Ie=Q&&!!_.sheenColorMap,fe=Q&&!!_.sheenRoughnessMap,le=!!_.specularMap,we=!!_.specularColorMap,Be=!!_.specularIntensityMap,Ue=H&&!!_.transmissionMap,P=H&&!!_.thicknessMap,ce=!!_.gradientMap,$=!!_.alphaMap,he=_.alphaTest>0,ge=!!_.alphaHash,ie=!!_.extensions,be=Kn;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(be=i.toneMapping);let Se={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:je,fragmentShader:Oe,defines:_.defines,customVertexShaderID:Je,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:me,batchingColor:me&&R._colorsTexture!==null,instancing:De,instancingColor:De&&R.instanceColor!==null,instancingMorph:De&&R.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:Ct,envMap:We,envMapMode:We&&j.mapping,envMapCubeUVHeight:W,aoMap:et,lightMap:dt,bumpMap:Xe,normalMap:xt,displacementMap:kt,emissiveMap:An,normalMapObjectSpace:xt&&_.normalMapType===_d,normalMapTangentSpace:xt&&_.normalMapType===oc,packedNormalMap:xt&&_.normalMapType===oc&&Gy(_.normalMap.format),metalnessMap:St,roughnessMap:Rt,anisotropy:U,anisotropyMap:Y,clearcoat:$t,clearcoatMap:se,clearcoatNormalMap:ae,clearcoatRoughnessMap:J,dispersion:ot,retroreflection:b,iridescence:x,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Q,sheenColorMap:Ie,sheenRoughnessMap:fe,specularMap:le,specularColorMap:we,specularIntensityMap:Be,transmission:H,transmissionMap:Ue,thicknessMap:P,gradientMap:ce,opaque:_.transparent===!1&&_.blending===Gr&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:he,alphaHash:ge,combine:_.combine,mapUv:Ne&&f(_.map.channel),aoMapUv:et&&f(_.aoMap.channel),lightMapUv:dt&&f(_.lightMap.channel),bumpMapUv:Xe&&f(_.bumpMap.channel),normalMapUv:xt&&f(_.normalMap.channel),displacementMapUv:kt&&f(_.displacementMap.channel),emissiveMapUv:An&&f(_.emissiveMap.channel),metalnessMapUv:St&&f(_.metalnessMap.channel),roughnessMapUv:Rt&&f(_.roughnessMap.channel),anisotropyMapUv:Y&&f(_.anisotropyMap.channel),clearcoatMapUv:se&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(_.sheenRoughnessMap.channel),specularMapUv:le&&f(_.specularMap.channel),specularColorMapUv:we&&f(_.specularColorMap.channel),specularIntensityMapUv:Be&&f(_.specularIntensityMap.channel),transmissionMapUv:Ue&&f(_.transmissionMap.channel),thicknessMapUv:P&&f(_.thicknessMap.channel),alphaMapUv:$&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||U),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Ne||$),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:_e,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ue,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&ze.getTransfer(_.map.colorSpace)===nt,decodeVideoTextureEmissive:An&&_.emissiveMap.isVideoTexture===!0&&ze.getTransfer(_.emissiveMap.colorSpace)===nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function g(_){let I=[];if(_.shaderID?I.push(_.shaderID):(I.push(_.customVertexShaderID),I.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)I.push(T),I.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(u(I,_),v(I,_),I.push(i.outputColorSpace)),I.push(_.customProgramCacheKey),I.join()}function u(_,I){_.push(I.precision),_.push(I.outputColorSpace),_.push(I.envMapMode),_.push(I.envMapCubeUVHeight),_.push(I.mapUv),_.push(I.alphaMapUv),_.push(I.lightMapUv),_.push(I.aoMapUv),_.push(I.bumpMapUv),_.push(I.normalMapUv),_.push(I.displacementMapUv),_.push(I.emissiveMapUv),_.push(I.metalnessMapUv),_.push(I.roughnessMapUv),_.push(I.anisotropyMapUv),_.push(I.clearcoatMapUv),_.push(I.clearcoatNormalMapUv),_.push(I.clearcoatRoughnessMapUv),_.push(I.iridescenceMapUv),_.push(I.iridescenceThicknessMapUv),_.push(I.sheenColorMapUv),_.push(I.sheenRoughnessMapUv),_.push(I.specularMapUv),_.push(I.specularColorMapUv),_.push(I.specularIntensityMapUv),_.push(I.transmissionMapUv),_.push(I.thicknessMapUv),_.push(I.combine),_.push(I.fogExp2),_.push(I.sizeAttenuation),_.push(I.morphTargetsCount),_.push(I.morphAttributeCount),_.push(I.numSunLights),_.push(I.numDirLights),_.push(I.numPointLights),_.push(I.numSpotLights),_.push(I.numSpotLightMaps),_.push(I.numHemiLights),_.push(I.numRectAreaLights),_.push(I.numSunLightShadows),_.push(I.numDirLightShadows),_.push(I.numPointLightShadows),_.push(I.numSpotLightShadows),_.push(I.numSpotLightShadowsWithMaps),_.push(I.numLightProbes),_.push(I.shadowMapType),_.push(I.toneMapping),_.push(I.numClippingPlanes),_.push(I.numClipIntersection),_.push(I.depthPacking)}function v(_,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let I=c[_.type],T;if(I){let D=fi[I];T=hc.clone(D.uniforms)}else T=_.uniforms;return T}function y(_,I){let T=p.get(I);return T!==void 0?++T.usedTimes:(T=new Oy(i,I,_,s),h.push(T),p.set(I,T)),T}function E(_){if(--_.usedTimes===0){let I=h.indexOf(_);h[I]=h[h.length-1],h.pop(),p.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:C,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:w}}function Vy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let c=0;return d.isInstancedMesh&&(c+=2),d.isSkinnedMesh&&(c+=1),c}function o(d,c,f,m,g,u){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:c,material:f,materialVariant:a(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:u},i[e]=v):(v.id=d.id,v.object=d,v.geometry=c,v.material=f,v.materialVariant=a(d),v.groupOrder=m,v.renderOrder=d.renderOrder,v.z=g,v.group=u),e++,v}function l(d,c,f,m,g,u,v){v.reversedDepth===!0&&(g=-g);let C=o(d,c,f,m,g,u);f.transmission>0?n.push(C):f.transparent===!0?s.push(C):t.push(C)}function h(d,c,f,m,g,u){let v=o(d,c,f,m,g,u);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):t.unshift(v)}function p(d,c){t.length>1&&t.sort(d||Hy),n.length>1&&n.sort(c||jd),s.length>1&&s.sort(c||jd)}function A(){for(let d=e,c=i.length;d<c;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:A,sort:p}}function zy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Pe};break;case"SpotLight":t={position:new O,direction:new O,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qy=0;function Xy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yy(i){let e=new Wy,t=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new O);let s=new O,r=new tt,a=new tt;function o(h){let p=0,A=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let c=0,f=0,m=0,g=0,u=0,v=0,C=0,y=0,E=0,S=0,w=0,_=0,I=0,T=0;h.sort(Xy);for(let R=0,L=h.length;R<L;R++){let B=h[R],N=B.color,G=B.intensity,z=B.distance,j=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===_n?j=B.shadow.map.texture:j=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)p+=N.r*G,A+=N.g*G,d+=N.b*G;else if(B.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(B.sh.coefficients[W],G);T++}else if(B.isSunLight){let W=e.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=j;let re=Z.getViewportCount();for(let ue=0;ue<re;ue++)n.sunShadowMatrix[m+ue]=Z.getMatrix(ue),n.sunShadowCascade[m+ue]=Z._cascadeData[ue];m+=re,f++}n.sun[c]=W,c++}else if(B.isDirectionalLight){let W=e.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=B.shadow.matrix,E++}n.directional[g]=W,g++}else if(B.isSpotLight){let W=e.get(B);W.position.setFromMatrixPosition(B.matrixWorld),W.color.copy(N).multiplyScalar(G),W.distance=z,W.coneCos=Math.cos(B.angle),W.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),W.decay=B.decay,n.spot[v]=W;let Z=B.shadow;if(B.map&&(n.spotLightMap[_]=B.map,_++,Z.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[v]=Z.matrix,B.castShadow){let q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=j,w++}v++}else if(B.isRectAreaLight){let W=e.get(B);W.color.copy(N).multiplyScalar(G),W.halfWidth.set(B.width*.5,0,0),W.halfHeight.set(0,B.height*.5,0),n.rectArea[C]=W,C++}else if(B.isPointLight){let W=e.get(B);if(W.color.copy(B.color).multiplyScalar(B.intensity),W.distance=B.distance,W.decay=B.decay,B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[u]=q,n.pointShadowMap[u]=j,n.pointShadowMatrix[u]=B.shadow.matrix,S++}n.point[u]=W,u++}else if(B.isHemisphereLight){let W=e.get(B);W.skyColor.copy(B.color).multiplyScalar(G),W.groundColor.copy(B.groundColor).multiplyScalar(G),n.hemi[y]=W,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=A,n.ambient[2]=d;let D=n.hash;(D.sunLength!==c||D.directionalLength!==g||D.pointLength!==u||D.spotLength!==v||D.rectAreaLength!==C||D.hemiLength!==y||D.numSunShadows!==f||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==w||D.numSpotMaps!==_||D.numLightProbes!==T)&&(n.sun.length=c,n.directional.length=g,n.spot.length=v,n.rectArea.length=C,n.point.length=u,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=T,D.sunLength=c,D.directionalLength=g,D.pointLength=u,D.spotLength=v,D.rectAreaLength=C,D.hemiLength=y,D.numSunShadows=f,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=w,D.numSpotMaps=_,D.numLightProbes=T,n.version=qy++)}function l(h,p){let A=0,d=0,c=0,f=0,m=0,g=0,u=p.matrixWorldInverse;for(let v=0,C=h.length;v<C;v++){let y=h[v];if(y.isSunLight){let E=n.sun[A];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),A++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),d++}else if(y.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),f++}else if(y.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),a.identity(),r.copy(y.matrixWorld),r.premultiply(u),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let E=n.point[c];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),c++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:n}}function $d(i){let e=new Yy(i),t=[],n=[],s=[];function r(d){A.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function h(){e.setup(t)}function p(d){e.setupView(t,d)}let A={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:h,setupLightsView:p,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Jy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $d(i),e.set(s,[o])):r>=a.length?(o=new $d(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,$y=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ev=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],eA=new tt,io=new O,iu=new O;function tv(i,e,t){let n=new Ur,s=new ke,r=new ke,a=new yt,o=new El,l=new Ml,h={},p=t.maxTextureSize,A={[os]:Jt,[Jt]:os,[Ut]:Ut},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:jy,fragmentShader:Zy}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let f=new vt;f.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new it(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let u=this.type;this.render=function(S,w,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Jf&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(li),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=u!==this.type;L&&w.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(N=>N.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,N=S.length;B<N;B++){let G=S[B],z=G.shadow;if(z===void 0){Te("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qr){if(G.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:_n,type:Nt,minFilter:_t,magFilter:_t,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new ns(s.x,s.y,Ht),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=si,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt}else G.isPointLight?(z.map=new dc(s.x),z.map.depthTexture=new yl(s.x,qn)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new ns(s.x,s.y,qn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=si,this.type===Ds?(z.map.depthTexture.compareFunction=W?cc:lc,z.map.depthTexture.minFilter=_t,z.map.depthTexture.magFilter=_t):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,_);for(let q=0;q<Z;q++){let re=z.getCamera(q);if(G.isPointLight){let ue=z.camera,je=z.matrix,Oe=G.distance||ue.far;Oe!==ue.far&&(ue.far=Oe,ue.updateProjectionMatrix()),io.setFromMatrixPosition(G.matrixWorld),ue.position.copy(io),iu.copy(ue.position),iu.add($y[q]),ue.up.copy(ev[q]),ue.lookAt(iu),ue.updateMatrixWorld(),je.makeTranslation(-io.x,-io.y,-io.z),eA.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),z._frustum.setFromProjectionMatrix(eA,ue.coordinateSystem,ue.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,q),i.clear();else{q===0&&(i.setRenderTarget(z.map),i.clear());let ue=z.getViewport(q);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(a)}n=z.getFrustum(q),y(w,_,re,G,this.type)}z.isPointLightShadow!==!0&&this.type===Qr&&v(z,_),z.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(I,T,D)};function v(S,w){let _=e.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,c.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:_n,type:Nt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,_,d,m,null),c.uniforms.shadow_pass.value=S.mapPass.texture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,_,c,m,null)}function C(S,w,_,I){let T=null,D=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=_.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=T.uuid,L=w.uuid,B=h[R];B===void 0&&(B={},h[R]=B);let N=B[L];N===void 0&&(N=T.clone(),B[L]=N,w.addEventListener("dispose",E)),T=N}if(T.visible=w.visible,T.wireframe=w.wireframe,I===Qr?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:A[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=_}return T}function y(S,w,_,I,T){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Qr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let L=e.update(S),B=S.material;if(Array.isArray(B)){let N=L.groups;for(let G=0,z=N.length;G<z;G++){let j=N[G],W=B[j.materialIndex];if(W&&W.visible){let Z=C(S,W,I,T);S.onBeforeShadow(i,S,w,_,L,Z,j),i.renderBufferDirect(_,null,L,Z,S,j),S.onAfterShadow(i,S,w,_,L,Z,j)}}}else if(B.visible){let N=C(S,B,I,T);S.onBeforeShadow(i,S,w,_,L,N,null),i.renderBufferDirect(_,null,L,N,S,null),S.onAfterShadow(i,S,w,_,L,N,null)}}let R=S.children;for(let L=0,B=R.length;L<B;L++)y(R[L],w,_,I,T)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in h){let I=h[_],T=S.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function nv(i,e){function t(){let P=!1,ce=new yt,$=null,he=new yt(0,0,0,0);return{setMask:function(ge){$!==ge&&!P&&(i.colorMask(ge,ge,ge,ge),$=ge)},setLocked:function(ge){P=ge},setClear:function(ge,ie,be,Se,At){At===!0&&(ge*=Se,ie*=Se,be*=Se),ce.set(ge,ie,be,Se),he.equals(ce)===!1&&(i.clearColor(ge,ie,be,Se),he.copy(ce))},reset:function(){P=!1,$=null,he.set(-1,0,0,0)}}}function n(){let P=!1,ce=!1,$=null,he=null,ge=null;return{setReversed:function(ie){if(ce!==ie){let be=e.get("EXT_clip_control");ie?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ce=ie;let Se=ge;ge=null,this.setClear(Se)}},getReversed:function(){return ce},setTest:function(ie){ie?te(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ie){$!==ie&&!P&&(i.depthMask(ie),$=ie)},setFunc:function(ie){if(ce&&(ie=Bd[ie]),he!==ie){switch(ie){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ie}},setLocked:function(ie){P=ie},setClear:function(ie){ge!==ie&&(ge=ie,ce&&(ie=1-ie),i.clearDepth(ie))},reset:function(){P=!1,$=null,he=null,ge=null,ce=!1}}}function s(){let P=!1,ce=null,$=null,he=null,ge=null,ie=null,be=null,Se=null,At=null;return{setTest:function(rt){P||(rt?te(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(rt){ce!==rt&&!P&&(i.stencilMask(rt),ce=rt)},setFunc:function(rt,On,ei){($!==rt||he!==On||ge!==ei)&&(i.stencilFunc(rt,On,ei),$=rt,he=On,ge=ei)},setOp:function(rt,On,ei){(ie!==rt||be!==On||Se!==ei)&&(i.stencilOp(rt,On,ei),ie=rt,be=On,Se=ei)},setLocked:function(rt){P=rt},setClear:function(rt){At!==rt&&(i.clearStencil(rt),At=rt)},reset:function(){P=!1,ce=null,$=null,he=null,ge=null,ie=null,be=null,Se=null,At=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap,p={},A={},d={},c=new WeakMap,f=[],m=null,g=!1,u=null,v=null,C=null,y=null,E=null,S=null,w=null,_=new Pe(0,0,0),I=0,T=!1,D=null,R=null,L=null,B=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=j>=2);let Z=null,q={},re=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),je=new yt().fromArray(re),Oe=new yt().fromArray(ue);function Je(P,ce,$,he){let ge=new Uint8Array(4),ie=i.createTexture();i.bindTexture(P,ie),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<$;be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ie}let X={};X[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Ir),Xe(!1),xt(wh),te(i.CULL_FACE),et(li);function te(P){p[P]!==!0&&(i.enable(P),p[P]=!0)}function _e(P){p[P]!==!1&&(i.disable(P),p[P]=!1)}function De(P,ce){return d[P]!==ce?(i.bindFramebuffer(P,ce),d[P]=ce,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function me(P,ce){let $=f,he=!1;if(P){$=c.get(ce),$===void 0&&($=[],c.set(ce,$));let ge=P.textures;if($.length!==ge.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,be=ge.length;ie<be;ie++)$[ie]=i.COLOR_ATTACHMENT0+ie;$.length=ge.length,he=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,he=!0);he&&i.drawBuffers($)}function Ne(P){return m!==P?(i.useProgram(P),m=P,!0):!1}let Ct={[Fs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};Ct[ed]=i.MIN,Ct[td]=i.MAX;let We={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function et(P,ce,$,he,ge,ie,be,Se,At,rt){if(P===li){g===!0&&(_e(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),P!==jf){if(P!==u||rt!==T){if((v!==Fs||E!==Fs)&&(i.blendEquation(i.FUNC_ADD),v=Fs,E=Fs),rt)switch(P){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",P);break}else switch(P){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",P);break}C=null,y=null,S=null,w=null,_.set(0,0,0),I=0,u=P,T=rt}return}ge=ge||ce,ie=ie||$,be=be||he,(ce!==v||ge!==E)&&(i.blendEquationSeparate(Ct[ce],Ct[ge]),v=ce,E=ge),($!==C||he!==y||ie!==S||be!==w)&&(i.blendFuncSeparate(We[$],We[he],We[ie],We[be]),C=$,y=he,S=ie,w=be),(Se.equals(_)===!1||At!==I)&&(i.blendColor(Se.r,Se.g,Se.b,At),_.copy(Se),I=At),u=P,T=!1}function dt(P,ce){P.side===Ut?_e(i.CULL_FACE):te(i.CULL_FACE);let $=P.side===Jt;ce&&($=!$),Xe($),P.blending===Gr&&P.transparent===!1?et(li):et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let he=P.stencilWrite;o.setTest(he),he&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),An(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function xt(P){P!==Xf?(te(i.CULL_FACE),P!==R&&(P===wh?i.cullFace(i.BACK):P===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),R=P}function kt(P){P!==L&&(z&&i.lineWidth(P),L=P)}function An(P,ce,$){P?(te(i.POLYGON_OFFSET_FILL),(B!==ce||N!==$)&&(B=ce,N=$,a.getReversed()&&(ce=-ce),i.polygonOffset(ce,$))):_e(i.POLYGON_OFFSET_FILL)}function St(P){P?te(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Rt(P){P===void 0&&(P=i.TEXTURE0+G-1),Z!==P&&(i.activeTexture(P),Z=P)}function U(P,ce,$){$===void 0&&(Z===null?$=i.TEXTURE0+G-1:$=Z);let he=q[$];he===void 0&&(he={type:void 0,texture:void 0},q[$]=he),(he.type!==P||he.texture!==ce)&&(Z!==$&&(i.activeTexture($),Z=$),i.bindTexture(P,ce||X[P]),he.type=P,he.texture=ce)}function $t(){let P=q[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(P){Re("WebGLState:",P)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(P){Re("WebGLState:",P)}}function x(){try{i.texSubImage2D(...arguments)}catch(P){Re("WebGLState:",P)}}function Q(){try{i.texSubImage3D(...arguments)}catch(P){Re("WebGLState:",P)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Re("WebGLState:",P)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Re("WebGLState:",P)}}function se(){try{i.texStorage2D(...arguments)}catch(P){Re("WebGLState:",P)}}function ae(){try{i.texStorage3D(...arguments)}catch(P){Re("WebGLState:",P)}}function J(){try{i.texImage2D(...arguments)}catch(P){Re("WebGLState:",P)}}function ee(){try{i.texImage3D(...arguments)}catch(P){Re("WebGLState:",P)}}function oe(P){return A[P]!==void 0?A[P]:i.getParameter(P)}function Ie(P,ce){A[P]!==ce&&(i.pixelStorei(P,ce),A[P]=ce)}function fe(P){je.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),je.copy(P))}function le(P){Oe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Oe.copy(P))}function we(P,ce){let $=h.get(ce);$===void 0&&($=new WeakMap,h.set(ce,$));let he=$.get(P);he===void 0&&(he=i.getUniformBlockIndex(ce,P.name),$.set(P,he))}function Be(P,ce){let he=h.get(ce).get(P);l.get(ce)!==he&&(i.uniformBlockBinding(ce,he,P.__bindingPointIndex),l.set(ce,he))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},A={},Z=null,q={},d={},c=new WeakMap,f=[],m=null,g=!1,u=null,v=null,C=null,y=null,E=null,S=null,w=null,_=new Pe(0,0,0),I=0,T=!1,D=null,R=null,L=null,B=null,N=null,je.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:_e,bindFramebuffer:De,drawBuffers:me,useProgram:Ne,setBlending:et,setMaterial:dt,setFlipSided:Xe,setCullFace:xt,setLineWidth:kt,setPolygonOffset:An,setScissorTest:St,activeTexture:Rt,bindTexture:U,unbindTexture:$t,compressedTexImage2D:ot,compressedTexImage3D:b,texImage2D:J,texImage3D:ee,pixelStorei:Ie,getParameter:oe,updateUBOMapping:we,uniformBlockBinding:Be,texStorage2D:se,texStorage3D:ae,texSubImage2D:x,texSubImage3D:Q,compressedTexSubImage2D:H,compressedTexSubImage3D:Y,scissor:fe,viewport:le,reset:Ue}}function iv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ke,p=new WeakMap,A=new Set,d,c=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return f?new OffscreenCanvas(b,x):Tr("canvas")}function g(b,x,Q){let H=1,Y=ot(b);if((Y.width>Q||Y.height>Q)&&(H=Q/Math.max(Y.width,Y.height)),H<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let se=Math.floor(H*Y.width),ae=Math.floor(H*Y.height);d===void 0&&(d=m(se,ae));let J=x?m(se,ae):d;return J.width=se,J.height=ae,J.getContext("2d").drawImage(b,0,0,se,ae),Te("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+se+"x"+ae+")."),J}else return"data"in b&&Te("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function u(b){return b.generateMipmaps}function v(b){i.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,x,Q,H,Y,se=!1){if(b!==null){if(i[b]!==void 0)return i[b];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ae;H&&(ae=e.get("EXT_texture_norm16"),ae||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(Q===i.FLOAT&&(J=i.R32F),Q===i.HALF_FLOAT&&(J=i.R16F),Q===i.UNSIGNED_BYTE&&(J=i.R8),Q===i.UNSIGNED_SHORT&&ae&&(J=ae.R16_EXT),Q===i.SHORT&&ae&&(J=ae.R16_SNORM_EXT)),x===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.R8UI),Q===i.UNSIGNED_SHORT&&(J=i.R16UI),Q===i.UNSIGNED_INT&&(J=i.R32UI),Q===i.BYTE&&(J=i.R8I),Q===i.SHORT&&(J=i.R16I),Q===i.INT&&(J=i.R32I)),x===i.RG&&(Q===i.FLOAT&&(J=i.RG32F),Q===i.HALF_FLOAT&&(J=i.RG16F),Q===i.UNSIGNED_BYTE&&(J=i.RG8),Q===i.UNSIGNED_SHORT&&ae&&(J=ae.RG16_EXT),Q===i.SHORT&&ae&&(J=ae.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RG8UI),Q===i.UNSIGNED_SHORT&&(J=i.RG16UI),Q===i.UNSIGNED_INT&&(J=i.RG32UI),Q===i.BYTE&&(J=i.RG8I),Q===i.SHORT&&(J=i.RG16I),Q===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Q===i.UNSIGNED_INT&&(J=i.RGB32UI),Q===i.BYTE&&(J=i.RGB8I),Q===i.SHORT&&(J=i.RGB16I),Q===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Q===i.UNSIGNED_INT&&(J=i.RGBA32UI),Q===i.BYTE&&(J=i.RGBA8I),Q===i.SHORT&&(J=i.RGBA16I),Q===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(Q===i.UNSIGNED_SHORT&&ae&&(J=ae.RGB16_EXT),Q===i.SHORT&&ae&&(J=ae.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let ee=se?wr:ze.getTransfer(Y);Q===i.FLOAT&&(J=i.RGBA32F),Q===i.HALF_FLOAT&&(J=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(J=ee===nt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ae&&(J=ae.RGBA16_EXT),Q===i.SHORT&&ae&&(J=ae.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(b,x){let Q;return b?x===null||x===qn||x===kr?Q=i.DEPTH24_STENCIL8:x===Ht?Q=i.DEPTH32F_STENCIL8:x===Li&&(Q=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qn||x===kr?Q=i.DEPTH_COMPONENT24:x===Ht?Q=i.DEPTH_COMPONENT32F:x===Li&&(Q=i.DEPTH_COMPONENT16),Q}function S(b,x){return u(b)===!0||b.isFramebufferTexture&&b.minFilter!==Tt&&b.minFilter!==_t?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){let x=b.target;x.removeEventListener("dispose",w),I(x),x.isVideoTexture&&p.delete(x),x.isHTMLTexture&&A.delete(x)}function _(b){let x=b.target;x.removeEventListener("dispose",_),D(x)}function I(b){let x=n.get(b);if(x.__webglInit===void 0)return;let Q=b.source,H=c.get(Q);if(H){let Y=H[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(b),Object.keys(H).length===0&&c.delete(Q)}n.remove(b)}function T(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let Q=b.source,H=c.get(Q);delete H[x.__cacheKey],a.memory.textures--}function D(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let Y=0;Y<x.__webglFramebuffer[H].length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[H][Y]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=b.textures;for(let H=0,Y=Q.length;H<Y;H++){let se=n.get(Q[H]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(Q[H])}n.remove(b)}let R=0;function L(){R=0}function B(){return R}function N(b){R=b}function G(){let b=R;return b>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function z(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function j(b,x){let Q=n.get(b);if(b.isVideoTexture&&U(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&Q.__version!==b.version){let H=b.image;if(H===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Q,b,x);return}}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+x)}function W(b,x){let Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){_e(Q,b,x);return}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+x)}function Z(b,x){let Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){_e(Q,b,x);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+x)}function q(b,x){let Q=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&Q.__version!==b.version){De(Q,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+x)}let re={[es]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},ue={[Tt]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},je={[yd]:i.NEVER,[Cd]:i.ALWAYS,[vd]:i.LESS,[lc]:i.LEQUAL,[Ed]:i.EQUAL,[cc]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function Oe(b,x){if(x.type===Ht&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===_t||x.magFilter===Gl||x.magFilter===eo||x.magFilter===mn||x.minFilter===_t||x.minFilter===Gl||x.minFilter===eo||x.minFilter===mn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,re[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,re[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,re[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,je[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==eo&&x.minFilter!==mn||x.type===Ht&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(b,x){let Q=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",w));let H=x.source,Y=c.get(H);Y===void 0&&(Y={},c.set(H,Y));let se=z(x);if(se!==b.__cacheKey){Y[se]===void 0&&(Y[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),Y[se].usedTimes++;let ae=Y[b.__cacheKey];ae!==void 0&&(Y[b.__cacheKey].usedTimes--,ae.usedTimes===0&&T(x)),b.__cacheKey=se,b.__webglTexture=Y[se].texture}return Q}function X(b,x,Q){return Math.floor(Math.floor(b/Q)/x)}function te(b,x,Q,H){let se=b.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,Q,H,x.data);else{se.sort((Ie,fe)=>Ie.start-fe.start);let ae=0;for(let Ie=1;Ie<se.length;Ie++){let fe=se[ae],le=se[Ie],we=fe.start+fe.count,Be=X(le.start,x.width,4),Ue=X(fe.start,x.width,4);le.start<=we+1&&Be===Ue&&X(le.start+le.count-1,x.width,4)===Be?fe.count=Math.max(fe.count,le.start+le.count-fe.start):(++ae,se[ae]=le)}se.length=ae+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ie=0,fe=se.length;Ie<fe;Ie++){let le=se[Ie],we=Math.floor(le.start/4),Be=Math.ceil(le.count/4),Ue=we%x.width,P=Math.floor(we/x.width),ce=Be,$=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Ue,P,ce,$,Q,H,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function _e(b,x,Q){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let Y=Je(b,x),se=x.source;t.bindTexture(H,b.__webglTexture,i.TEXTURE0+Q);let ae=n.get(se);if(se.version!==ae.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let $=ze.getPrimaries(ze.workingColorSpace),he=x.colorSpace===an?null:ze.getPrimaries(x.colorSpace),ge=x.colorSpace===an||$===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=g(x.image,!1,s.maxTextureSize);ee=$t(x,ee);let oe=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),fe=y(x.internalFormat,oe,Ie,x.normalized,x.colorSpace,x.isVideoTexture);Oe(H,x);let le,we=x.mipmaps,Be=x.isVideoTexture!==!0,Ue=ae.__version===void 0||Y===!0,P=se.dataReady,ce=S(x,ee);if(x.isDepthTexture)fe=E(x.format===ls,x.type),Ue&&(Be?t.texStorage2D(i.TEXTURE_2D,1,fe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,fe,ee.width,ee.height,0,oe,Ie,null));else if(x.isDataTexture)if(we.length>0){Be&&Ue&&t.texStorage2D(i.TEXTURE_2D,ce,fe,we[0].width,we[0].height);for(let $=0,he=we.length;$<he;$++)le=we[$],Be?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,oe,Ie,le.data):t.texImage2D(i.TEXTURE_2D,$,fe,le.width,le.height,0,oe,Ie,le.data);x.generateMipmaps=!1}else Be?(Ue&&t.texStorage2D(i.TEXTURE_2D,ce,fe,ee.width,ee.height),P&&te(x,ee,oe,Ie)):t.texImage2D(i.TEXTURE_2D,0,fe,ee.width,ee.height,0,oe,Ie,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Be&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,fe,we[0].width,we[0].height,ee.depth);for(let $=0,he=we.length;$<he;$++)if(le=we[$],x.format!==It)if(oe!==null)if(Be){if(P)if(x.layerUpdates.size>0){let ge=jh(le.width,le.height,x.format,x.type);for(let ie of x.layerUpdates){let be=le.data.subarray(ie*ge/le.data.BYTES_PER_ELEMENT,(ie+1)*ge/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ie,le.width,le.height,1,oe,be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ee.depth,oe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,fe,le.width,le.height,ee.depth,0,le.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ee.depth,oe,Ie,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,fe,le.width,le.height,ee.depth,0,oe,Ie,le.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Be&&Ue&&t.texStorage2D(i.TEXTURE_2D,ce,fe,we[0].width,we[0].height);for(let $=0,he=we.length;$<he;$++)le=we[$],x.format!==It?oe!==null?Be?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,oe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,$,fe,le.width,le.height,0,le.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,le.width,le.height,oe,Ie,le.data):t.texImage2D(i.TEXTURE_2D,$,fe,le.width,le.height,0,oe,Ie,le.data)}else if(x.isDataArrayTexture)if(Be){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,fe,ee.width,ee.height,ee.depth),P)if(x.layerUpdates.size>0){let $=jh(ee.width,ee.height,x.format,x.type);for(let he of x.layerUpdates){let ge=ee.data.subarray(he*$/ee.data.BYTES_PER_ELEMENT,(he+1)*$/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ee.width,ee.height,1,oe,Ie,ge)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,oe,Ie,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,ee.width,ee.height,ee.depth,0,oe,Ie,ee.data);else if(x.isData3DTexture)Be?(Ue&&t.texStorage3D(i.TEXTURE_3D,ce,fe,ee.width,ee.height,ee.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,oe,Ie,ee.data)):t.texImage3D(i.TEXTURE_3D,0,fe,ee.width,ee.height,ee.depth,0,oe,Ie,ee.data);else if(x.isFramebufferTexture){if(Ue)if(Be)t.texStorage2D(i.TEXTURE_2D,ce,fe,ee.width,ee.height);else{let $=ee.width,he=ee.height;for(let ge=0;ge<ce;ge++)t.texImage2D(i.TEXTURE_2D,ge,fe,$,he,0,oe,Ie,null),$>>=1,he>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ee.parentNode!==$){$.appendChild(ee),A.add(x),$.onpaint=he=>{let ge=he.changedElements;for(let ie of A)ge.includes(ie.image)&&(ie.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let ge=i.RGBA,ie=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ge,ie,be,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(Be&&Ue){let $=ot(we[0]);t.texStorage2D(i.TEXTURE_2D,ce,fe,$.width,$.height)}for(let $=0,he=we.length;$<he;$++)le=we[$],Be?P&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,oe,Ie,le):t.texImage2D(i.TEXTURE_2D,$,fe,oe,Ie,le);x.generateMipmaps=!1}else if(Be){if(Ue){let $=ot(ee);t.texStorage2D(i.TEXTURE_2D,ce,fe,$.width,$.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Ie,ee)}else t.texImage2D(i.TEXTURE_2D,0,fe,oe,Ie,ee);u(x)&&v(H),ae.__version=se.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function De(b,x,Q){if(x.image.length!==6)return;let H=Je(b,x),Y=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+Q);let se=n.get(Y);if(Y.version!==se.__version||H===!0){t.activeTexture(i.TEXTURE0+Q);let ae=ze.getPrimaries(ze.workingColorSpace),J=x.colorSpace===an?null:ze.getPrimaries(x.colorSpace),ee=x.colorSpace===an||ae===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let oe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ie=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let ie=0;ie<6;ie++)!oe&&!Ie?fe[ie]=g(x.image[ie],!0,s.maxCubemapSize):fe[ie]=Ie?x.image[ie].image:x.image[ie],fe[ie]=$t(x,fe[ie]);let le=fe[0],we=r.convert(x.format,x.colorSpace),Be=r.convert(x.type),Ue=y(x.internalFormat,we,Be,x.normalized,x.colorSpace),P=x.isVideoTexture!==!0,ce=se.__version===void 0||H===!0,$=Y.dataReady,he=S(x,le);Oe(i.TEXTURE_CUBE_MAP,x);let ge;if(oe){P&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,le.width,le.height);for(let ie=0;ie<6;ie++){ge=fe[ie].mipmaps;for(let be=0;be<ge.length;be++){let Se=ge[be];x.format!==It?we!==null?P?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ue,Se.width,Se.height,0,Se.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,Se.width,Se.height,we,Be,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ue,Se.width,Se.height,0,we,Be,Se.data)}}}else{if(ge=x.mipmaps,P&&ce){ge.length>0&&he++;let ie=ot(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ue,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Ie){P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,fe[ie].width,fe[ie].height,we,Be,fe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ue,fe[ie].width,fe[ie].height,0,we,Be,fe[ie].data);for(let be=0;be<ge.length;be++){let At=ge[be].image[ie].image;P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,At.width,At.height,we,Be,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ue,At.width,At.height,0,we,Be,At.data)}}else{P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we,Be,fe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ue,we,Be,fe[ie]);for(let be=0;be<ge.length;be++){let Se=ge[be];P?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,we,Be,Se.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ue,we,Be,Se.image[ie])}}}u(x)&&v(i.TEXTURE_CUBE_MAP),se.__version=Y.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function me(b,x,Q,H,Y,se){let ae=r.convert(Q.format,Q.colorSpace),J=r.convert(Q.type),ee=y(Q.internalFormat,ae,J,Q.normalized,Q.colorSpace),oe=n.get(x),Ie=n.get(Q);if(Ie.__renderTarget=x,!oe.__hasExternalTextures){let fe=Math.max(1,x.width>>se),le=Math.max(1,x.height>>se);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,se,ee,fe,le,x.depth,0,ae,J,null):t.texImage2D(Y,se,ee,fe,le,0,ae,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Y,Ie.__webglTexture,0,St(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Y,Ie.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(b,x,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let H=x.depthTexture,Y=H&&H.isDepthTexture?H.type:null,se=E(x.stencilBuffer,Y),ae=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(x),se,x.width,x.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,b)}else{let H=x.textures;for(let Y=0;Y<H.length;Y++){let se=H[Y],ae=r.convert(se.format,se.colorSpace),J=r.convert(se.type),ee=y(se.internalFormat,ae,J,se.normalized,se.colorSpace);Rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(x),ee,x.width,x.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(b,x,Q){let H=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(x.depthTexture);if(Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),H){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,x.depthTexture);let oe=r.convert(x.depthTexture.format),Ie=r.convert(x.depthTexture.type),fe;x.depthTexture.format===si?fe=i.DEPTH_COMPONENT24:x.depthTexture.format===ls&&(fe=i.DEPTH24_STENCIL8);for(let le=0;le<6;le++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,fe,x.width,x.height,0,oe,Ie,null)}}else j(x.depthTexture,0);let se=Y.__webglTexture,ae=St(x),J=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,ee=x.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===si)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,se,0);else if(x.depthTexture.format===ls)Rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(b){let x=n.get(b),Q=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let H=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",Y)};H.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=H}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(Q)for(let H=0;H<6;H++)Ct(x.__webglFramebuffer[H],b,H);else{let H=b.texture.mipmaps;H&&H.length>0?Ct(x.__webglFramebuffer[0],b,0):Ct(x.__webglFramebuffer,b,0)}else if(Q){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Ne(x.__webglDepthbuffer[H],b,!1);else{let Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}}else{let H=b.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ne(x.__webglDepthbuffer,b,!1);else{let Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(b,x,Q){let H=n.get(b);x!==void 0&&me(H.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&We(b)}function dt(b){let x=b.texture,Q=n.get(b),H=n.get(x);b.addEventListener("dispose",_);let Y=b.textures,se=b.isWebGLCubeRenderTarget===!0,ae=Y.length>1;if(ae||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,a.memory.textures++),se){Q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer[J]=[];for(let ee=0;ee<x.mipmaps.length;ee++)Q.__webglFramebuffer[J][ee]=i.createFramebuffer()}else Q.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)Q.__webglFramebuffer[J]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ae)for(let J=0,ee=Y.length;J<ee;J++){let oe=n.get(Y[J]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Rt(b)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let J=0;J<Y.length;J++){let ee=Y[J];Q.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[J]);let oe=r.convert(ee.format,ee.colorSpace),Ie=r.convert(ee.type),fe=y(ee.internalFormat,oe,Ie,ee.normalized,ee.colorSpace,b.isXRRenderTarget===!0),le=St(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,fe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Q.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(Q.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps&&x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)me(Q.__webglFramebuffer[J][ee],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else me(Q.__webglFramebuffer[J],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);u(x)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let J=0,ee=Y.length;J<ee;J++){let oe=Y[J],Ie=n.get(oe),fe=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(fe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ie.__webglTexture),Oe(fe,oe),me(Q.__webglFramebuffer,b,oe,i.COLOR_ATTACHMENT0+J,fe,0),u(oe)&&v(fe)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,H.__webglTexture),Oe(J,x),x.mipmaps&&x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)me(Q.__webglFramebuffer[ee],b,x,i.COLOR_ATTACHMENT0,J,ee);else me(Q.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,J,0);u(x)&&v(J),t.unbindTexture()}b.depthBuffer&&We(b)}function Xe(b){let x=b.textures;for(let Q=0,H=x.length;Q<H;Q++){let Y=x[Q];if(u(Y)){let se=C(b),ae=n.get(Y).__webglTexture;t.bindTexture(se,ae),v(se),t.unbindTexture()}}}let xt=[],kt=[];function An(b){if(b.samples>0){if(Rt(b)===!1){let x=b.textures,Q=b.width,H=b.height,Y=i.COLOR_BUFFER_BIT,se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(b),J=x.length>1;if(J)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);let ee=b.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);let Ie=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,Q,H,0,0,Q,H,Y,i.NEAREST),l===!0&&(xt.length=0,kt.length=0,xt.push(i.COLOR_ATTACHMENT0+oe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&(xt.push(se),kt.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);let Ie=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function St(b){return Math.min(s.maxSamples,b.samples)}function Rt(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(b){let x=a.render.frame;p.get(b)!==x&&(p.set(b,x),b.update())}function $t(b,x){let Q=b.colorSpace,H=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||Q!==Ts&&Q!==an&&(ze.getTransfer(Q)===nt?(H!==It||Y!==Le)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",Q)),x}function ot(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.getTextureUnits=B,this.setTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=et,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function sv(i,e){function t(n,s=an){let r,a=ze.getTransfer(s);if(n===Le)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hr)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===Li)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Ht)return i.FLOAT;if(n===Nt)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Us)return i.RGB;if(n===It)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===ci)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===_n)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===cs||n===Di||n===to||n===Fi)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Di)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Di)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===ql||n===hs||n===Ns)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ns)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Os||n===Qs||n===Kr||n===qr||n===Gs||n===Xr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wr||n===Os)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qs)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gs)return r.COMPRESSED_RG11_EAC;if(n===Xr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pi||n===Xl||n===Yl||n===Jl||n===us||n===jl||n===Zl||n===$l||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pi)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===us)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fs||n===ac||n===Yr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fs)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jr||n===jr||n===ks||n===Zr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:rv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,p=null,A=null,d=null,c=null,f=null,m=typeof XRWebGLBinding<"u",g=new uu,u={},v=t.getContextAttributes(),C=null,y=null,E=[],S=[],w=new ke,_=null,I=null,T=new sn;T.viewport=new yt;let D=new sn;D.viewport=new yt;let R=[T,D],L=new Ul,B=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=E[X];return te===void 0&&(te=new Fr,E[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=E[X];return te===void 0&&(te=new Fr,E[X]=te),te.getGripSpace()},this.getHand=function(X){let te=E[X];return te===void 0&&(te=new Fr,E[X]=te),te.getHandSpace()};function G(X){let te=S.indexOf(X.inputSource);if(te===-1)return;let _e=E[te];_e!==void 0&&(_e.update(X.inputSource,X.frame,h||a),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let X=0;X<E.length;X++){let te=S[X];te!==null&&(S[X]=null,E[X].disconnect(te))}B=null,N=null,g.reset();for(let X in u)delete u[X];if(e.setRenderTarget(C),c=null,d=null,A=null,s=null,y=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(w.width,w.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return A===null&&m&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(w),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,De=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?ls:si,De=v.stencil?kr:qn);let Ne={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};A=this.getBinding(),d=A.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:It,type:Le,depthTexture:new ns(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new gn(c.framebufferWidth,c.framebufferHeight,{format:It,type:Le,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(X){for(let te=0;te<X.removed.length;te++){let _e=X.removed[te],De=S.indexOf(_e);De>=0&&(S[De]=null,E[De].disconnect(_e))}for(let te=0;te<X.added.length;te++){let _e=X.added[te],De=S.indexOf(_e);if(De===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=S.length){S.push(_e),De=Ne;break}else if(S[Ne]===null){S[Ne]=_e,De=Ne;break}if(De===-1)break}let me=E[De];me&&me.connect(_e)}}let W=new O,Z=new O;function q(X,te,_e){W.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(_e.matrixWorld);let De=W.distanceTo(Z),me=te.projectionMatrix.elements,Ne=_e.projectionMatrix.elements,Ct=me[14]/(me[10]-1),We=me[14]/(me[10]+1),et=(me[9]+1)/me[5],dt=(me[9]-1)/me[5],Xe=(me[8]-1)/me[0],xt=(Ne[8]+1)/Ne[0],kt=Ct*Xe,An=Ct*xt,St=De/(-Xe+xt),Rt=St*-Xe;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Rt),X.translateZ(St),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),me[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let U=Ct+St,$t=We+St,ot=kt-Rt,b=An+(De-Rt),x=et*We/$t*U,Q=dt*We/$t*U;X.projectionMatrix.makePerspective(ot,b,x,Q,U,$t),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,_e=X.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),L.near=D.near=T.near=te,L.far=D.far=T.far=_e,(B!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,N=L.far),L.layers.mask=X.layers.mask|6,T.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let De=X.parent,me=L.cameras;re(L,De);for(let Ne=0;Ne<me.length;Ne++)re(me[Ne],De);me.length===2?q(L,T,D):L.projectionMatrix.copy(T.projectionMatrix),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),ue(X,L,De)};function ue(X,te,_e){_e===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Rr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(X){return u[X]};let je=null;function Oe(X,te){if(p=te.getViewerPose(h||a),f=te,p!==null){let _e=p.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let De=!1;_e.length!==L.cameras.length&&(L.cameras.length=0,De=!0);for(let We=0;We<_e.length;We++){let et=_e[We],dt=null;if(c!==null)dt=c.getViewport(et);else{let xt=A.getViewSubImage(d,et);dt=xt.viewport,We===0&&(e.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(y))}let Xe=R[We];Xe===void 0&&(Xe=new sn,Xe.layers.enable(We),Xe.viewport=new yt,R[We]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(dt.x,dt.y,dt.width,dt.height),We===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),De===!0&&L.cameras.push(Xe)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){A=n.getBinding();let We=A.getDepthInformation(_e[0]);We&&We.isValid&&We.texture&&g.init(We,s.renderState)}if(me&&me.includes("camera-access")&&m){e.state.unbindTexture(),A=n.getBinding();for(let We=0;We<_e.length;We++){let et=_e[We].camera;if(et){let dt=u[et];dt||(dt=new Va,u[et]=dt);let Xe=A.getCameraImage(et);dt.sourceTexture=Xe}}}}for(let _e=0;_e<E.length;_e++){let De=S[_e],me=E[_e];De!==null&&me!==void 0&&me.update(De,te,h||a)}je&&je(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),f=null}let Je=new tA;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(X){je=X},this.dispose=function(){}}},ov=new tt,oA=new Fe;oA.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Xh(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,C,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),A(g,u)):u.isMeshPhongMaterial?(r(g,u),p(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&c(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),f(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),m(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,v,C):u.isSpriteMaterial?h(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Jt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Jt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=e.get(u),C=v.envMap,y=v.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(oA),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,C){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=C*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function p(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function A(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function c(g,u,v){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let v=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,E){let S=E.program;n.uniformBlockBinding(y,S)}function h(y,E){let S=s[y.id];S===void 0&&(g(y),S=p(y),s[y.id]=S,y.addEventListener("dispose",v));let w=E.program;n.updateUBOMapping(y,w);let _=e.render.frame;r[y.id]!==_&&(d(y),r[y.id]=_)}function p(y){let E=A();y.__bindingPointIndex=E;let S=i.createBuffer(),w=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function A(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let E=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let _=0,I=S.length;_<I;_++){let T=S[_];if(Array.isArray(T))for(let D=0,R=T.length;D<R;D++)c(T[D],_,D,w);else c(T,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,E,S,w){if(m(y,E,S,w)===!0){let _=y.__offset,I=y.value;if(Array.isArray(I)){let T=0;for(let D=0;D<I.length;D++){let R=I[D],L=u(R);f(R,y.__data,T),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(T+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(I,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function f(y,E,S){typeof y=="number"||typeof y=="boolean"?E[0]=y:y.isMatrix3?(E[0]=y.elements[0],E[1]=y.elements[1],E[2]=y.elements[2],E[3]=0,E[4]=y.elements[3],E[5]=y.elements[4],E[6]=y.elements[5],E[7]=0,E[8]=y.elements[6],E[9]=y.elements[7],E[10]=y.elements[8],E[11]=0):ArrayBuffer.isView(y)?E.set(new y.constructor(y.buffer,y.byteOffset,E.length)):y.toArray(E,S)}function m(y,E,S,w){let _=y.value,I=E+"_"+S;if(w[I]===void 0)return typeof _=="number"||typeof _=="boolean"?w[I]=_:ArrayBuffer.isView(_)?w[I]=_.slice():w[I]=_.clone(),!0;{let T=w[I];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[I]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(y){let E=y.uniforms,S=0,w=16;for(let I=0,T=E.length;I<T;I++){let D=Array.isArray(E[I])?E[I]:[E[I]];for(let R=0,L=D.length;R<L;R++){let B=D[R],N=Array.isArray(B.value)?B.value:[B.value];for(let G=0,z=N.length;G<z;G++){let j=N[G],W=u(j),Z=S%w,q=Z%W.boundary,re=Z+q;S+=q,re!==0&&w-re<W.storage&&(S+=w-re),B.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=S,S+=W.storage}}}let _=S%w;return _>0&&(S+=w-_),y.__size=S,y.__cache={},this}function u(y){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",y),E}function v(y){let E=y.target;E.removeEventListener("dispose",v);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function C(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:C}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function uv(){return ui===null&&(ui=new bi(hv,16,16,_n,Nt),ui.name="DFG_LUT",ui.minFilter=_t,ui.magFilter=_t,ui.wrapS=Hn,ui.wrapT=Hn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Ac=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:d=!1,outputBufferType:c=Le}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=c,g=new Set([Kl,Wl,zl]),u=new Set([Le,qn,Li,kr,Vl,Hl]),v=new Uint32Array(4),C=new Int32Array(4),y=new O,E=null,S=null,w=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,R=null,L=null,B=null,N=null;this._outputColorSpace=bt;let G=0,z=0,j=null,W=-1,Z=null,q=new yt,re=new yt,ue=null,je=new Pe(0),Oe=0,Je=t.width,X=t.height,te=1,_e=null,De=null,me=new yt(0,0,Je,X),Ne=new yt(0,0,Je,X),Ct=!1,We=new Ur,et=!1,dt=!1,Xe=new tt,xt=new O,kt=new yt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Rt(){return j===null?te:1}let U=n;function $t(M,F){return t.getContext(M,F)}let ot,b,x,Q,H,Y,se,ae,J,ee,oe,Ie,fe,le,we,Be,Ue,P,ce,$,he,ge,ie;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",On,!1),U===null){let F="webgl2";if(U=$t(F,M),U===null)throw $t(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(M){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",On,!1),Re("WebGLRenderer: "+M.message),M}function be(){ot=new _x(U),ot.init(),he=new sv(U,ot),b=new lx(U,ot,e,he),x=new nv(U,ot),b.reversedDepthBuffer&&d&&x.buffers.depth.setReversed(!0),L=U.createFramebuffer(),B=U.createFramebuffer(),N=U.createFramebuffer(),Q=new vx(U),H=new Vy,Y=new iv(U,ot,x,H,b,he,Q),se=new mx(T),ae=new Mm(U),ge=new ax(U,ae),J=new xx(U,ae,Q,ge),ee=new Mx(U,J,ae,ge,Q),P=new Ex(U,b,Y),we=new cx(H),oe=new ky(T,se,ot,b,ge,we),Ie=new lv(T,H),fe=new zy,le=new Jy(ot),Ue=new rx(T,se,x,ee,f,l),Be=new tv(T,ee,b),ie=new cv(U,Q,b,x),ce=new ox(U,ot,Q),$=new yx(U,ot,Q),Q.programs=oe.programs,T.capabilities=b,T.extensions=ot,T.properties=H,T.renderLists=fe,T.shadowMap=Be,T.state=x,T.info=Q}m!==Le&&(I=new Cx(m,t.width,t.height,o,s,r));let Se=new fu(T,U);this.xr=Se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ot.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ot.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(M){M!==void 0&&(te=M,this.setSize(Je,X,!1))},this.getSize=function(M){return M.set(Je,X)},this.setSize=function(M,F,K=!0){if(Se.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=M,X=F,t.width=Math.floor(M*te),t.height=Math.floor(F*te),K===!0&&(t.style.width=M+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Je*te,X*te).floor()},this.setDrawingBufferSize=function(M,F,K){Je=M,X=F,te=K,t.width=Math.floor(M*K),t.height=Math.floor(F*K),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(m===Le){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(me)},this.setViewport=function(M,F,K,k){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,F,K,k),x.viewport(q.copy(me).multiplyScalar(te).round())},this.getScissor=function(M){return M.copy(Ne)},this.setScissor=function(M,F,K,k){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,F,K,k),x.scissor(re.copy(Ne).multiplyScalar(te).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(M){x.setScissorTest(Ct=M)},this.setOpaqueSort=function(M){_e=M},this.setTransparentSort=function(M){De=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,K=!0){let k=0;if(M){let V=!1;if(j!==null){let pe=j.texture.format;V=g.has(pe)}if(V){let pe=j.texture.type,ye=u.has(pe),Ae=Ue.getClearColor(),Ee=Ue.getClearAlpha(),Ce=Ae.r,Qe=Ae.g,Ke=Ae.b;ye?(v[0]=Ce,v[1]=Qe,v[2]=Ke,v[3]=Ee,U.clearBufferuiv(U.COLOR,0,v)):(C[0]=Ce,C[1]=Qe,C[2]=Ke,C[3]=Ee,U.clearBufferiv(U.COLOR,0,C))}else k|=U.COLOR_BUFFER_BIT}F&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),R=M},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",On,!1),Ue.dispose(),fe.dispose(),le.dispose(),H.dispose(),se.dispose(),ee.dispose(),ge.dispose(),ie.dispose(),oe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ff),Se.removeEventListener("sessionend",df),Ms.stop()};function At(M){M.preventDefault(),Kh("WebGLRenderer: Context Lost."),D=!0}function rt(){Kh("WebGLRenderer: Context Restored."),D=!1;let M=Q.autoReset,F=Be.enabled,K=Be.autoUpdate,k=Be.needsUpdate,V=Be.type;be(),Q.autoReset=M,Be.enabled=F,Be.autoUpdate=K,Be.needsUpdate=k,Be.type=V}function On(M){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ei(M){let F=M.target;F.removeEventListener("dispose",ei),mg(F)}function mg(M){_g(M),H.remove(M)}function _g(M){let F=H.get(M).programs;F!==void 0&&(F.forEach(function(K){oe.releaseProgram(K)}),M.isShaderMaterial&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,K,k,V,pe){F===null&&(F=An);let ye=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ae=vg(M,F,K,k,V);x.setMaterial(k,ye);let Ee=K.index,Ce=1;if(k.wireframe===!0){if(Ee=J.getWireframeAttribute(K),Ee===void 0)return;Ce=2}let Qe=K.drawRange,Ke=K.attributes.position,Me=Qe.start*Ce,at=(Qe.start+Qe.count)*Ce;pe!==null&&(Me=Math.max(Me,pe.start*Ce),at=Math.min(at,(pe.start+pe.count)*Ce)),Ee!==null?(Me=Math.max(Me,0),at=Math.min(at,Ee.count)):Ke!=null&&(Me=Math.max(Me,0),at=Math.min(at,Ke.count));let Lt=at-Me;if(Lt<0||Lt===1/0)return;ge.setup(V,k,Ae,K,Ee);let gt,ut=ce;if(Ee!==null&&(gt=ae.get(Ee),ut=$,ut.setIndex(gt)),V.isMesh)k.wireframe===!0?(x.setLineWidth(k.wireframeLinewidth*Rt()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(V.isLine){let en=k.linewidth;en===void 0&&(en=1),x.setLineWidth(en*Rt()),V.isLineSegments?ut.setMode(U.LINES):V.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else V.isPoints?ut.setMode(U.POINTS):V.isSprite&&ut.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))ut.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,xe=V._multiDrawCounts,un=V._multiDrawCount,Ze=Ee?ae.get(Ee).bytesPerElement:1,Bn=H.get(k).currentProgram.getUniforms();for(let ti=0;ti<un;ti++)Bn.setValue(U,"_gl_DrawID",ti),ut.render(en[ti]/Ze,xe[ti])}else if(V.isInstancedMesh)ut.renderInstances(Me,Lt,V.count);else if(K.isInstancedBufferGeometry){let en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xe=Math.min(K.instanceCount,en);ut.renderInstances(Me,Lt,xe)}else ut.render(Me,Lt)};function uf(M,F,K,k){R!==null&&M.isNodeMaterial&&R.setObject(k,M),et===!0&&we.setState(M,K,!1),M.transparent===!0&&M.side===Ut&&M.forceSinglePass===!1?(M.side=Jt,M.needsUpdate=!0,Uo(M,F,k),M.side=os,M.needsUpdate=!0,Uo(M,F,k),M.side=Ut):Uo(M,F,k)}this.compile=function(M,F,K=null){K===null&&(K=M),R!==null&&R.renderStart(M,F,K),S=le.get(K),S.init(F),_.push(S),K.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),M!==K&&M.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,et=we.init(this.clippingPlanes,dt),et===!0&&we.setGlobalState(this.clippingPlanes,F),R!==null&&Be.render(S.state.shadowsArray,K,F);let k=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pe=V.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let Ae=pe[ye];uf(Ae,K,F,V),k.add(Ae)}else uf(pe,K,F,V),k.add(pe)}),S=_.pop(),R!==null&&R.renderEnd(),k},this.compileAsync=function(M,F,K=null){let k=this.compile(M,F,K);return new Promise(V=>{function pe(){if(k.forEach(function(ye){let Ee=H.get(ye).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(ye)}),k.size===0){V(M);return}setTimeout(pe,10)}ot.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Yc=null;function xg(M){Yc&&Yc(M)}function ff(){Ms.stop()}function df(){Ms.start()}let Ms=new tA;Ms.setAnimationLoop(xg),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(M){Yc=M,Se.setAnimationLoop(M),M===null?Ms.stop():Ms.start()},Se.addEventListener("sessionstart",ff),Se.addEventListener("sessionend",df),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(M,F);let K=Se.enabled===!0&&Se.isPresenting===!0,k=I!==null&&(j===null||K)&&I.begin(T,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(F),F=Se.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,F,j),S=le.get(M,_.length),S.init(F),S.state.textureUnits=Y.getTextureUnits(),_.push(S),Xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),We.setFromProjectionMatrix(Xe,zn,F.reversedDepth),dt=this.localClippingEnabled,et=we.init(this.clippingPlanes,dt),E=fe.get(M,w.length),E.init(),w.push(E),Se.enabled===!0&&Se.isPresenting===!0){let ye=T.xr.getDepthSensingMesh();ye!==null&&Jc(ye,F,-1/0,T.sortObjects)}Jc(M,F,0,T.sortObjects),E.finish(),R!==null&&R.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(_e,De),St=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,St&&Ue.addToRenderList(E,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),et===!0&&we.beginShadows();let V=S.state.shadowsArray;if(Be.render(V,M,F),et===!0&&we.endShadows(),(k&&I.hasRenderPass())===!1){let ye=E.opaque,Ae=E.transmissive;if(S.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(Ae.length>0)for(let Ce=0,Qe=Ee.length;Ce<Qe;Ce++){let Ke=Ee[Ce];pf(ye,Ae,M,Ke)}St&&Ue.render(M);for(let Ce=0,Qe=Ee.length;Ce<Qe;Ce++){let Ke=Ee[Ce];Af(E,M,Ke,Ke.viewport)}}else Ae.length>0&&pf(ye,Ae,M,F),St&&Ue.render(M),Af(E,M,F)}j!==null&&z===0&&(Y.updateMultisampleRenderTarget(j),Y.updateRenderTargetMipmap(j)),k&&I.end(T),M.isScene===!0&&M.onAfterRender(T,M,F),ge.resetDefaultState(),W=-1,Z=null,_.pop(),_.length>0?(S=_[_.length-1],Y.setTextureUnits(S.state.textureUnits),et===!0&&we.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?E=w[w.length-1]:E=null,R!==null&&R.renderEnd()};function Jc(M,F,K,k){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLightProbeGrid)S.pushLightProbeGrid(M);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||M.intersectsFrustum(We)){k&&kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Xe);let ye=ee.update(M),Ae=M.material;Ae.visible&&E.push(M,ye,Ae,K,kt.z,null,F)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||M.intersectsFrustum(We))){let ye=ee.update(M),Ae=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),kt.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),kt.copy(ye.boundingSphere.center)),kt.applyMatrix4(M.matrixWorld).applyMatrix4(Xe)),Array.isArray(Ae)){let Ee=ye.groups;for(let Ce=0,Qe=Ee.length;Ce<Qe;Ce++){let Ke=Ee[Ce],Me=Ae[Ke.materialIndex];Me&&Me.visible&&E.push(M,ye,Me,K,kt.z,Ke,F)}}else Ae.visible&&E.push(M,ye,Ae,K,kt.z,null,F)}}let pe=M.children;for(let ye=0,Ae=pe.length;ye<Ae;ye++)Jc(pe[ye],F,K,k)}function Af(M,F,K,k){let{opaque:V,transmissive:pe,transparent:ye}=M;S.setupLightsView(K),et===!0&&we.setGlobalState(T.clippingPlanes,K),k&&x.viewport(q.copy(k)),V.length>0&&Po(V,F,K),pe.length>0&&Po(pe,F,K),ye.length>0&&Po(ye,F,K),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function pf(M,F,K,k){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Me=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new gn(1,1,{generateMipmaps:!0,type:Me?Nt:Le,minFilter:mn,samples:Math.max(4,b.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let pe=S.state.transmissionRenderTarget[k.id],ye=k.viewport||q;pe.setSize(ye.z*T.transmissionResolutionScale,ye.w*T.transmissionResolutionScale);let Ae=T.getRenderTarget(),Ee=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(je),Oe=T.getClearAlpha(),Oe<1&&T.setClearColor(16777215,.5),T.clear(),St&&Ue.render(K);let Qe=T.toneMapping;T.toneMapping=Kn;let Ke=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),et===!0&&we.setGlobalState(T.clippingPlanes,k),Po(M,K,k),Y.updateMultisampleRenderTarget(pe),Y.updateRenderTargetMipmap(pe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let at=0,Lt=F.length;at<Lt;at++){let gt=F[at],{object:ut,geometry:en,material:xe,group:un}=gt;if(xe.side===Ut&&ut.layers.test(k.layers)){let Ze=xe.side;xe.side=Jt,xe.needsUpdate=!0,gf(ut,K,k,en,xe,un),xe.side=Ze,xe.needsUpdate=!0,Me=!0}}Me===!0&&(Y.updateMultisampleRenderTarget(pe),Y.updateRenderTargetMipmap(pe))}T.setRenderTarget(Ae,Ee,Ce),T.setClearColor(je,Oe),Ke!==void 0&&(k.viewport=Ke),T.toneMapping=Qe}function Po(M,F,K){let k=F.isScene===!0?F.overrideMaterial:null;for(let V=0,pe=M.length;V<pe;V++){let ye=M[V],{object:Ae,geometry:Ee,group:Ce}=ye,Qe=ye.material;Qe.allowOverride===!0&&k!==null&&(Qe=k),Ae.layers.test(K.layers)&&gf(Ae,F,K,Ee,Qe,Ce)}}function gf(M,F,K,k,V,pe){R!==null&&V.isNodeMaterial&&R.setObject(M,V),M.onBeforeRender(T,F,K,k,V,pe),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(T,F,K,k,M,pe),V.transparent===!0&&V.side===Ut&&V.forceSinglePass===!1?(V.side=Jt,V.needsUpdate=!0,T.renderBufferDirect(K,F,k,V,M,pe),V.side=os,V.needsUpdate=!0,T.renderBufferDirect(K,F,k,V,M,pe),V.side=Ut):T.renderBufferDirect(K,F,k,V,M,pe),M.onAfterRender(T,F,K,k,V,pe)}function Uo(M,F,K){F.isScene!==!0&&(F=An);let k=H.get(M),V=S.state.lights,pe=S.state.shadowsArray,ye=V.state.version,Ae=oe.getParameters(M,V.state,pe,F,K,S.state.lightProbeGridArray),Ee=oe.getProgramCacheKey(Ae),Ce=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=se.get(M.envMap||k.environment,Qe),k.envMapRotation=k.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",ei),Ce=new Map,k.programs=Ce);let Ke=Ce.get(Ee);if(Ke!==void 0){if(k.currentProgram===Ke&&k.lightsStateVersion===ye)return _f(M,Ae),Ke}else Ae.uniforms=oe.getUniforms(M),R!==null&&M.isNodeMaterial&&R.build(M,K,Ae),M.onBeforeCompile(Ae,T),Ke=oe.acquireProgram(Ae,Ee),Ce.set(Ee,Ke),k.uniforms=Ae.uniforms;let Me=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Me.clippingPlanes=we.uniform),_f(M,Ae),k.needsLights=Mg(M),k.lightsStateVersion=ye,k.needsLights&&(Me.ambientLightColor.value=V.state.ambient,Me.lightProbe.value=V.state.probe,Me.sunLights.value=V.state.sun,Me.sunLightShadows.value=V.state.sunShadow,Me.directionalLights.value=V.state.directional,Me.directionalLightShadows.value=V.state.directionalShadow,Me.spotLights.value=V.state.spot,Me.spotLightShadows.value=V.state.spotShadow,Me.rectAreaLights.value=V.state.rectArea,Me.ltc_1.value=V.state.rectAreaLTC1,Me.ltc_2.value=V.state.rectAreaLTC2,Me.pointLights.value=V.state.point,Me.pointLightShadows.value=V.state.pointShadow,Me.hemisphereLights.value=V.state.hemi,Me.sunShadowMatrix.value=V.state.sunShadowMatrix,Me.sunShadowCascade.value=V.state.sunShadowCascade,Me.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Me.spotLightMatrix.value=V.state.spotLightMatrix,Me.spotLightMap.value=V.state.spotLightMap,Me.pointShadowMatrix.value=V.state.pointShadowMatrix),k.lightProbeGrid=S.state.lightProbeGridArray.length>0,k.currentProgram=Ke,k.uniformsList=null,Ke}function mf(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=na.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function _f(M,F){let K=H.get(M);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function yg(M,F){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let K=0,k=M.length;K<k;K++){let V=M[K];if(V.texture!==null&&V.boundingBox.containsPoint(y))return V}return null}function vg(M,F,K,k,V){F.isScene!==!0&&(F=An),Y.resetTextureUnits();let pe=F.fog,ye=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,Ae=j===null?T.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ze.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ce=se.get(k.envMap||ye,Ee),Qe=k.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Me=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Lt=!!K.morphAttributes.color,gt=Kn;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(gt=T.toneMapping);let ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=ut!==void 0?ut.length:0,xe=H.get(k),un=S.state.lights;if(et===!0&&(dt===!0||M!==Z)){let pt=M===Z&&k.id===W;we.setState(k,M,pt)}let Ze=!1;k.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==un.state.version||xe.outputColorSpace!==Ae||V.isBatchedMesh&&xe.batching===!1||!V.isBatchedMesh&&xe.batching===!0||V.isBatchedMesh&&xe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&xe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&xe.instancing===!1||!V.isInstancedMesh&&xe.instancing===!0||V.isSkinnedMesh&&xe.skinning===!1||!V.isSkinnedMesh&&xe.skinning===!0||V.isInstancedMesh&&xe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&xe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&xe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&xe.instancingMorph===!1&&V.morphTexture!==null||xe.envMap!==Ce||k.fog===!0&&xe.fog!==pe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==we.numPlanes||xe.numIntersection!==we.numIntersection)||xe.vertexAlphas!==Qe||xe.vertexTangents!==Ke||xe.morphTargets!==Me||xe.morphNormals!==at||xe.morphColors!==Lt||xe.toneMapping!==gt||xe.morphTargetsCount!==en||!!xe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ze=!0):(Ze=!0,xe.__version=k.version);let Bn=xe.currentProgram;Ze===!0&&(Bn=Uo(k,F,V),R&&k.isNodeMaterial&&R.onUpdateProgram(k,Bn,xe));let ti=!1,Wi=!1,or=!1,lt=Bn.getUniforms(),wt=xe.uniforms;if(x.useProgram(Bn.program)&&(ti=!0,Wi=!0,or=!0),k.id!==W&&(W=k.id,Wi=!0),xe.needsLights){let pt=yg(S.state.lightProbeGridArray,V);xe.lightProbeGrid!==pt&&(xe.lightProbeGrid=pt,Wi=!0)}if(ti||Z!==M){x.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(U,"projectionMatrix",M.projectionMatrix),lt.setValue(U,"viewMatrix",M.matrixWorldInverse);let qi=lt.map.cameraPosition;qi!==void 0&&qi.setValue(U,xt.setFromMatrixPosition(M.matrixWorld)),b.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&lt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,Wi=!0,or=!0)}if(xe.needsLights&&(un.state.sunShadowMap.length>0&&lt.setValue(U,"sunShadowMap",un.state.sunShadowMap,Y),un.state.directionalShadowMap.length>0&&lt.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,Y),un.state.spotShadowMap.length>0&&lt.setValue(U,"spotShadowMap",un.state.spotShadowMap,Y),un.state.pointShadowMap.length>0&&lt.setValue(U,"pointShadowMap",un.state.pointShadowMap,Y)),V.isSkinnedMesh){lt.setOptional(U,V,"bindMatrix"),lt.setOptional(U,V,"bindMatrixInverse");let pt=V.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),lt.setValue(U,"boneTexture",pt.boneTexture,Y))}V.isBatchedMesh&&(lt.setOptional(U,V,"batchingTexture"),lt.setValue(U,"batchingTexture",V._matricesTexture,Y),lt.setOptional(U,V,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",V._indirectTexture,Y),lt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",V._colorsTexture,Y));let Ki=K.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&P.update(V,K,Bn),(Wi||xe.receiveShadow!==V.receiveShadow)&&(xe.receiveShadow=V.receiveShadow,lt.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(wt.envMapIntensity.value=F.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=uv()),Wi){if(lt.setValue(U,"toneMappingExposure",T.toneMappingExposure),xe.needsLights&&Eg(wt,or),pe&&k.fog===!0&&Ie.refreshFogUniforms(wt,pe),Ie.refreshMaterialUniforms(wt,k,te,X,S.state.transmissionRenderTarget[M.id]),xe.needsLights&&xe.lightProbeGrid){let pt=xe.lightProbeGrid;wt.probesSH.value=pt.texture,wt.probesMin.value.copy(pt.boundingBox.min),wt.probesMax.value.copy(pt.boundingBox.max),wt.probesResolution.value.copy(pt.resolution)}na.upload(U,mf(xe),wt,Y)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(na.upload(U,mf(xe),wt,Y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&lt.setValue(U,"center",V.center),lt.setValue(U,"modelViewMatrix",V.modelViewMatrix),lt.setValue(U,"normalMatrix",V.normalMatrix),lt.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let pt=k.uniformsGroups;for(let qi=0,lr=pt.length;qi<lr;qi++){let yf=pt[qi];ie.update(yf,Bn),ie.bind(yf,Bn)}}return Bn}function Eg(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Mg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,F,K){let k=H.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),H.get(M.texture).__webglTexture=F,H.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:K,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let K=H.get(M);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,K=0){j=M,G=F,z=K;let k=null,V=!1,pe=!1;if(M){let Ae=H.get(M);if(Ae.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(U.FRAMEBUFFER,Ae.__webglFramebuffer),q.copy(M.viewport),re.copy(M.scissor),ue=M.scissorTest,x.viewport(q),x.scissor(re),x.setScissorTest(ue),W=-1;return}else if(Ae.__webglFramebuffer===void 0)Y.setupRenderTarget(M);else if(Ae.__hasExternalTextures)Y.rebindTextures(M,H.get(M.texture).__webglTexture,H.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qe=M.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&H.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(M)}}let Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);let Ce=H.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?k=Ce[F][K]:k=Ce[F],V=!0):M.samples>0&&Y.useMultisampledRTT(M)===!1?k=H.get(M).__webglMultisampledFramebuffer:Array.isArray(Ce)?k=Ce[K]:k=Ce,q.copy(M.viewport),re.copy(M.scissor),ue=M.scissorTest}else q.copy(me).multiplyScalar(te).floor(),re.copy(Ne).multiplyScalar(te).floor(),ue=Ct;if(K!==0&&(k=L),x.bindFramebuffer(U.FRAMEBUFFER,k)&&x.drawBuffers(M,k),x.viewport(q),x.scissor(re),x.setScissorTest(ue),V){let Ae=H.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,K)}else if(pe){let Ae=F;for(let Ee=0;Ee<M.textures.length;Ee++){let Ce=H.get(M.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,Ce.__webglTexture,K,Ae)}}else if(M!==null&&K!==0){let Ae=H.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ae.__webglTexture,K)}W=-1};function xf(M){let F=H.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=b.textureFormatReadable(M.format),F.__typeReadable=b.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,K,k,V,pe,ye,Ae=0){if(!(M&&M.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=H.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){x.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Ce=M.textures[Ae],Qe=Ce.format,Ke=Ce.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);let Me=xf(Ce);if(Me.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-k&&K>=0&&K<=M.height-V&&U.readPixels(F,K,k,V,he.convert(Qe),he.convert(Ke),pe)}finally{let Ce=j!==null?H.get(j).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(M,F,K,k,V,pe,ye,Ae=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=H.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(F>=0&&F<=M.width-k&&K>=0&&K<=M.height-V){x.bindFramebuffer(U.FRAMEBUFFER,Ee);let Ce=M.textures[Ae],Qe=Ce.format,Ke=Ce.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae);let Me=xf(Ce);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(F,K,k,V,he.convert(Qe),he.convert(Ke),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Lt=j!==null?H.get(j).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Lt);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Td(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(at),U.deleteSync(gt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,K=0){let k=Math.pow(2,-K),V=Math.floor(M.image.width*k),pe=Math.floor(M.image.height*k),ye=F!==null?F.x:0,Ae=F!==null?F.y:0;Y.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,ye,Ae,V,pe),x.unbindTexture()},this.copyTextureToTexture=function(M,F,K=null,k=null,V=0,pe=0){let ye,Ae,Ee,Ce,Qe,Ke,Me,at,Lt,gt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(K!==null)ye=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Qe=K.min.y,Ke=K.isBox3?K.min.z:0;else{let wt=Math.pow(2,-V);ye=Math.floor(gt.width*wt),Ae=Math.floor(gt.height*wt),M.isDataArrayTexture?Ee=gt.depth:M.isData3DTexture?Ee=Math.floor(gt.depth*wt):Ee=1,Ce=0,Qe=0,Ke=0}k!==null?(Me=k.x,at=k.y,Lt=k.z):(Me=0,at=0,Lt=0);let ut=he.convert(F.format),en=he.convert(F.type),xe;F.isData3DTexture?(Y.setTexture3D(F,0),xe=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Y.setTexture2DArray(F,0),xe=U.TEXTURE_2D_ARRAY):(Y.setTexture2D(F,0),xe=U.TEXTURE_2D),x.activeTexture(U.TEXTURE0),x.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),x.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),x.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let un=x.getParameter(U.UNPACK_ROW_LENGTH),Ze=x.getParameter(U.UNPACK_IMAGE_HEIGHT),Bn=x.getParameter(U.UNPACK_SKIP_PIXELS),ti=x.getParameter(U.UNPACK_SKIP_ROWS),Wi=x.getParameter(U.UNPACK_SKIP_IMAGES);x.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),x.pixelStorei(U.UNPACK_SKIP_PIXELS,Ce),x.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let or=M.isDataArrayTexture||M.isData3DTexture,lt=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let wt=H.get(M),Ki=H.get(F),pt=H.get(wt.__renderTarget),qi=H.get(Ki.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,pt.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let lr=0;lr<Ee;lr++)or&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,H.get(M).__webglTexture,V,Ke+lr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,H.get(F).__webglTexture,pe,Lt+lr)),U.blitFramebuffer(Ce,Qe,ye,Ae,Me,at,ye,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||H.has(M)){let wt=H.get(M),Ki=H.get(F);x.bindFramebuffer(U.READ_FRAMEBUFFER,B),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let pt=0;pt<Ee;pt++)or?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,V,Ke+pt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,V),lt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ki.__webglTexture,pe,Lt+pt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ki.__webglTexture,pe),V!==0?U.blitFramebuffer(Ce,Qe,ye,Ae,Me,at,ye,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):lt?U.copyTexSubImage3D(xe,pe,Me,at,Lt+pt,Ce,Qe,ye,Ae):U.copyTexSubImage2D(xe,pe,Me,at,Ce,Qe,ye,Ae);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else lt?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(xe,pe,Me,at,Lt,ye,Ae,Ee,ut,en,gt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,pe,Me,at,Lt,ye,Ae,Ee,ut,gt.data):U.texSubImage3D(xe,pe,Me,at,Lt,ye,Ae,Ee,ut,en,gt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Me,at,ye,Ae,ut,en,gt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Me,at,gt.width,gt.height,ut,gt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Me,at,ye,Ae,ut,en,gt);x.pixelStorei(U.UNPACK_ROW_LENGTH,un),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ze),x.pixelStorei(U.UNPACK_SKIP_PIXELS,Bn),x.pixelStorei(U.UNPACK_SKIP_ROWS,ti),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Wi),pe===0&&F.generateMipmaps&&U.generateMipmap(xe),x.unbindTexture()},this.initRenderTarget=function(M){H.get(M).__webglFramebuffer===void 0&&Y.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Y.setTextureCube(M,0):M.isData3DTexture?Y.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Y.setTexture2DArray(M,0):Y.setTexture2D(M,0),x.unbindTexture()},this.resetState=function(){G=0,z=0,j=null,x.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}};var mc=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=s,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var zs=class{constructor(e,t,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=s,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==t&&s<e;)s++,this._offset++;return s<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},FS=new Uint8Array([0]),dn=[171,75,84,88,32,50,48,187,13,10,26,10];function lA(i){return new TextDecoder().decode(i)}function cA(i){let e=new Uint8Array(i.buffer,i.byteOffset,dn.length);if(e[0]!==dn[0]||e[1]!==dn[1]||e[2]!==dn[2]||e[3]!==dn[3]||e[4]!==dn[4]||e[5]!==dn[5]||e[6]!==dn[6]||e[7]!==dn[7]||e[8]!==dn[8]||e[9]!==dn[9]||e[10]!==dn[10]||e[11]!==dn[11])throw new Error("Missing KTX 2.0 identifier.");let t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new zs(i,dn.length,n,!0);t.vkFormat=s._nextUint32(),t.typeSize=s._nextUint32(),t.pixelWidth=s._nextUint32(),t.pixelHeight=s._nextUint32(),t.pixelDepth=s._nextUint32(),t.layerCount=s._nextUint32(),t.faceCount=s._nextUint32(),t.levelCount=s._nextUint32(),t.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),l=s._nextUint32(),h=s._nextUint64(),p=s._nextUint64(),A=3*Math.max(t.levelCount,1)*8,d=new zs(i,dn.length+n,A,!0);for(let q=0,re=Math.max(t.levelCount,1);q<re;q++)t.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});let c=new zs(i,r,a,!0);c._skip(4);let f=c._nextUint16(),m=c._nextUint16(),g=c._nextUint16(),u=c._nextUint16(),v={vendorId:f,descriptorType:m,versionNumber:g,colorModel:c._nextUint8(),colorPrimaries:c._nextUint8(),transferFunction:c._nextUint8(),flags:c._nextUint8(),texelBlockDimension:[c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8()],bytesPlane:[c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8()],samples:[]},C=(u/4-6)/4;for(let q=0;q<C;q++){let re={bitOffset:c._nextUint16(),bitLength:c._nextUint8(),channelType:c._nextUint8(),samplePosition:[c._nextUint8(),c._nextUint8(),c._nextUint8(),c._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&re.channelType?(re.sampleLower=c._nextInt32(),re.sampleUpper=c._nextInt32()):(re.sampleLower=c._nextUint32(),re.sampleUpper=c._nextUint32()),v.samples[q]=re}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(v);let y=new zs(i,o,l,!0);for(;y._offset<l;){let q=y._nextUint32(),re=y._scan(q),ue=lA(re);if(t.keyValue[ue]=y._nextUint8Array(q-re.byteLength-1),ue.match(/^ktx/i)){let je=lA(t.keyValue[ue]);t.keyValue[ue]=je.substring(0,je.lastIndexOf("\0"))}y._skip(q%4?4-q%4:0)}if(p<=0)return t;let E=new zs(i,h,p,!0),S=E._nextUint16(),w=E._nextUint16(),_=E._nextUint32(),I=E._nextUint32(),T=E._nextUint32(),D=E._nextUint32(),R=[];for(let q=0,re=Math.max(t.levelCount,1);q<re;q++)R.push({imageFlags:E._nextUint32(),rgbSliceByteOffset:E._nextUint32(),rgbSliceByteLength:E._nextUint32(),alphaSliceByteOffset:E._nextUint32(),alphaSliceByteLength:E._nextUint32()});let L=h+E._offset,B=L+_,N=B+I,G=N+T,z=new Uint8Array(i.buffer,i.byteOffset+L,_),j=new Uint8Array(i.buffer,i.byteOffset+B,I),W=new Uint8Array(i.buffer,i.byteOffset+N,T),Z=new Uint8Array(i.buffer,i.byteOffset+G,D);return t.globalData={endpointCount:S,selectorCount:w,imageDescs:R,endpointsData:z,selectorsData:j,tablesData:W,extendedData:Z},t}var Au,Ui,gu,pu={env:{emscripten_notify_memory_growth:function(i){gu=new Uint8Array(Ui.exports.memory.buffer)}}},_c=class{init(){return Au||(Au=typeof fetch<"u"?fetch("data:application/wasm;base64,"+hA).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,pu)).then(this._init):WebAssembly.instantiate(Buffer.from(hA,"base64"),pu).then(this._init),Au)}_init(e){Ui=e.instance,pu.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Ui)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,s=Ui.exports.malloc(n);gu.set(e,s),t=t||Number(Ui.exports.ZSTD_findDecompressedSize(s,n));let r=Ui.exports.malloc(t),a=Ui.exports.ZSTD_decompress(r,t,s,n),o=gu.slice(r,r+a);return Ui.exports.free(s),Ui.exports.free(r),o}},hA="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var uA="display-p3",fA="display-p3-linear";var OS={...ze.spaces[bt],outputColorSpaceConfig:{drawingBufferColorSpace:bt,toneMappingMode:"extended"}};var _v=new URL("./basis/basis_transcoder.wasm",import.meta.url).toString(),xv=new URL("./basis/basis_transcoder.js",import.meta.url).toString(),mu=new WeakMap,_u=0,xu,di=class i extends Bi{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new mc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let e=new Ls(this.manager);e.setWithCredentials(this.withCredentials);let t=new Ls(this.manager);t.setWithCredentials(this.withCredentials),t.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=e.loadAsync(xv),s=t.loadAsync(_v)):(e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.js"),t.setPath(this.transcoderPath),s=t.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,a])=>{let o=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let h=new Worker(this.workerSourceURL),p=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:p},[p]),h})}),_u>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),_u++}return this.transcoderPending}load(e,t,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ls(this.manager);r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(mu.has(e))return mu.get(e).promise.then(t).catch(n);this._createTexture(e).then(s=>t?t(s):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:s,data:{faces:r,width:a,height:o,format:l,type:h,dfdFlags:p}}=e;if(n==="error")return Promise.reject(s);let A;if(t.faceCount===6)A=new Ga(r,l,h);else{let d=r[0].mipmaps;A=t.layerCount>1?new Rs(d,a,o,t.layerCount,l,h):new ts(d,a,o,l,h)}return A.minFilter=r[0].mipmaps.length===1?_t:mn,A.magFilter=_t,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=np(t),A.premultiplyAlpha=!!(p&1),A}async _createTexture(e,t={}){let n=cA(new Uint8Array(e)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return Ev(n);let a=t,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:a},[e])).then(l=>this._createTextureFrom(l.data,n));return mu.set(e,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),_u--}};di.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};di.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};di.EngineFormat={RGBAFormat:It,RGBA_ASTC_4x4_Format:Pi,RGB_BPTC_UNSIGNED_Format:Yr,RGBA_BPTC_Format:fs,RGBA_ETC2_EAC_Format:Qs,RGBA_PVRTC_4BPPV1_Format:hs,RGBA_S3TC_DXT5_Format:Fi,RGB_ETC1_Format:Wr,RGB_ETC2_Format:Os,RGB_PVRTC_4BPPV1_Format:zr,RGBA_S3TC_DXT1_Format:Di};di.EngineType={UnsignedByteType:Le,HalfFloatType:Nt,FloatType:Ht};di.BasisWorker=function(){let i,e,t,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(f){let m=f.data;switch(m.type){case"init":i=m.config,o(m.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:g,buffers:u,width:v,height:C,hasAlpha:y,format:E,type:S,dfdFlags:w}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:v,height:C,hasAlpha:y,format:E,type:S,dfdFlags:w}},u)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function o(f){e=new Promise(m=>{t={wasmBinary:f,onRuntimeInitialized:m},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(f){let m=new t.KTX2File(new Uint8Array(f));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let u;if(m.isUASTC())u=a.UASTC;else if(m.isETC1S())u=a.ETC1S;else if(m.isHDR())u=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let v=m.getWidth(),C=m.getHeight(),y=m.getLayers()||1,E=m.getLevels(),S=m.getFaces(),w=m.getHasAlpha(),_=m.getDFDFlags(),{transcoderFormat:I,engineFormat:T,engineType:D}=A(u,v,C,w);if(!v||!C||!E)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let R=[],L=[];for(let B=0;B<S;B++){let N=[];for(let G=0;G<E;G++){let z=[],j,W;for(let q=0;q<y;q++){let re=m.getImageLevelInfo(G,q,B);B===0&&G===0&&q===0&&(re.origWidth%4!==0||re.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(j=re.origWidth,W=re.origHeight):(j=re.width,W=re.height);let ue=new Uint8Array(m.getImageTranscodedSizeInBytes(G,q,0,I)),je=m.transcodeImage(ue,G,q,B,I,0,-1,-1);if(D===s.HalfFloatType&&(ue=new Uint16Array(ue.buffer,ue.byteOffset,ue.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!je)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");z.push(ue)}let Z=c(z);N.push({data:Z,width:j,height:W}),L.push(Z.buffer)}R.push({mipmaps:N,width:v,height:C,format:T,type:D})}return g(),{faces:R,buffers:L,width:v,height:C,hasAlpha:w,dfdFlags:_,format:T,type:D}}let h=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],p={[a.ETC1S]:h.filter(f=>f.basisFormat.includes(a.ETC1S)).sort((f,m)=>f.priorityETC1S-m.priorityETC1S),[a.UASTC]:h.filter(f=>f.basisFormat.includes(a.UASTC)).sort((f,m)=>f.priorityUASTC-m.priorityUASTC),[a.UASTC_HDR]:h.filter(f=>f.basisFormat.includes(a.UASTC_HDR)).sort((f,m)=>f.priorityHDR-m.priorityHDR)};function A(f,m,g,u){let v=p[f];for(let C=0;C<v.length;C++){let y=v[C];if(y.if&&!i[y.if]||!y.basisFormat.includes(f)||u&&y.transcoderFormat.length<2||y.needsPowerOfTwo&&!(d(m)&&d(g)))continue;let E=y.transcoderFormat[u?1:0],S=y.engineFormat[u?1:0],w=y.engineType[0];return{transcoderFormat:E,engineFormat:S,engineType:w}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(f){return f<=2?!0:(f&f-1)===0&&f!==0}function c(f){if(f.length===1)return f[0];let m=0;for(let v=0;v<f.length;v++){let C=f[v];m+=C.byteLength}let g=new Uint8Array(m),u=0;for(let v=0;v<f.length;v++){let C=f[v];g.set(C,u),u+=C.byteLength}return g}};var yv=new Set([It,Us,_n,ci]),vv=new Set([91]),yu={109:It,103:_n,100:ci,97:It,83:_n,76:ci,91:It,43:It,37:It,22:_n,16:_n,15:ci,9:ci,123:Us,122:Us,152:Qs,148:Os,153:Kr,154:qr,155:Gs,156:Xr,1000066e3:Pi,158:Pi,157:Pi,1000066004:us,166:us,165:us,134:Di,133:Di,132:cs,131:cs,138:Fi,137:Fi,140:jr,139:Jr,142:Zr,141:ks,146:fs,145:fs,1000054005:hs,1000054001:hs,1000054004:Ns,1000054e3:Ns},Ws={109:Ht,103:Ht,100:Ht,97:Nt,83:Nt,76:Nt,91:Li,43:Le,37:Le,22:Le,16:Le,15:Le,9:Le,123:Vr,122:Hr,152:Le,148:Le,153:Le,154:Le,155:Le,156:Le,1000066e3:Nt,158:Le,157:Le,1000066004:Nt,166:Le,165:Le,134:Le,133:Le,132:Le,131:Le,138:Le,137:Le,140:Le,139:Le,142:Le,141:Le,146:Le,145:Le,1000054005:Le,1000054001:Le,1000054004:Le,1000054e3:Le};async function Ev(i){let{vkFormat:e}=i;if(yu[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);Ws[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;i.supercompressionScheme===2&&(xu||(xu=new Promise(async a=>{let o=new _c;await o.init(),a(o)})),t=await xu);let n=[];for(let a=0;a<i.levels.length;a++){let o=Math.max(1,i.pixelWidth>>a),l=Math.max(1,i.pixelHeight>>a),h=i.pixelDepth?Math.max(1,i.pixelDepth>>a):0,p=i.levels[a],A;if(i.supercompressionScheme===0)A=p.levelData;else if(i.supercompressionScheme===2)A=t.decode(p.levelData,p.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Ws[e]===Ht?d=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Ws[e]===Nt||Ws[e]===Li?d=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ws[e]===Vr||Ws[e]===Hr?d=new Uint32Array(A.buffer,A.byteOffset,A.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=A,n.push({data:d,width:o,height:l,depth:h})}let s=i.levelCount===0||n.length>1,r;if(yv.has(yu[e]))r=i.pixelDepth===0?new bi(n[0].data,i.pixelWidth,i.pixelHeight):new Dr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.minFilter=s?Ql:Tt,r.magFilter=Tt,r.generateMipmaps=i.levelCount===0,r.normalized=vv.has(e);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new ts(n,i.pixelWidth,i.pixelHeight),r.minFilter=s?mn:_t,r.magFilter=_t}return r.mipmaps=n,r.type=Ws[e],r.format=yu[e],r.colorSpace=np(i),r.needsUpdate=!0,Promise.resolve(r)}function np(i){let e=i.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?bt:Ts:e.colorPrimaries===10?e.transferFunction===2?uA:fA:e.colorPrimaries===0?an:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),an)}var ra=class i extends it{constructor(){let e=i.SkyShader,t=new Yt({name:e.name,uniforms:hc.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jt,depthWrite:!1});super(new fn(1,1,1),t),this.isSky=!0}};ra.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Dn=Uint8Array,aa=Uint16Array,Mv=Int32Array,ip=new Dn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sp=new Dn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sv=new Dn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),rp=function(i,e){for(var t=new aa(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Mv(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},ap=rp(ip,2),op=ap.b,Cv=ap.r;op[28]=258,Cv[258]=28;var lp=rp(sp,0),Iv=lp.b,XS=lp.r,Cu=new aa(32768);for(st=0;st<32768;++st)Ni=(st&43690)>>1|(st&21845)<<1,Ni=(Ni&52428)>>2|(Ni&13107)<<2,Ni=(Ni&61680)>>4|(Ni&3855)<<4,Cu[st]=((Ni&65280)>>8|(Ni&255)<<8)>>1;var Ni,st,ro=(function(i,e,t){for(var n=i.length,s=0,r=new aa(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new aa(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new aa(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],p=e-i[s],A=a[i[s]-1]++<<p,d=A|(1<<p)-1;A<=d;++A)o[Cu[A]>>l]=h}else for(o=new aa(n),s=0;s<n;++s)i[s]&&(o[s]=Cu[a[i[s]-1]++]>>15-i[s]);return o}),ao=new Dn(288);for(st=0;st<144;++st)ao[st]=8;var st;for(st=144;st<256;++st)ao[st]=9;var st;for(st=256;st<280;++st)ao[st]=7;var st;for(st=280;st<288;++st)ao[st]=8;var st,cp=new Dn(32);for(st=0;st<32;++st)cp[st]=5;var st;var wv=ro(ao,9,1);var bv=ro(cp,5,1),Mu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Xn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Su=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Tv=function(i){return(i+7)/8|0},Bv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Dn(i.subarray(e,t))};var Rv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Yn=function(i,e,t){var n=new Error(e||Rv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Yn),!t)throw n;return n},Lv=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Dn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Dn(s*3));var h=function(me){var Ne=t.length;if(me>Ne){var Ct=new Dn(Math.max(Ne*2,me));Ct.set(t),t=Ct}},p=e.f||0,A=e.p||0,d=e.b||0,c=e.l,f=e.d,m=e.m,g=e.n,u=s*8;do{if(!c){p=Xn(i,A,1);var v=Xn(i,A+1,3);if(A+=3,v)if(v==1)c=wv,f=bv,m=9,g=5;else if(v==2){var S=Xn(i,A,31)+257,w=Xn(i,A+10,15)+4,_=S+Xn(i,A+5,31)+1;A+=14;for(var I=new Dn(_),T=new Dn(19),D=0;D<w;++D)T[Sv[D]]=Xn(i,A+D*3,7);A+=w*3;for(var R=Mu(T),L=(1<<R)-1,B=ro(T,R,1),D=0;D<_;){var N=B[Xn(i,A,L)];A+=N&15;var C=N>>4;if(C<16)I[D++]=C;else{var G=0,z=0;for(C==16?(z=3+Xn(i,A,3),A+=2,G=I[D-1]):C==17?(z=3+Xn(i,A,7),A+=3):C==18&&(z=11+Xn(i,A,127),A+=7);z--;)I[D++]=G}}var j=I.subarray(0,S),W=I.subarray(S);m=Mu(j),g=Mu(W),c=ro(j,m,1),f=ro(W,g,1)}else Yn(1);else{var C=Tv(A)+4,y=i[C-4]|i[C-3]<<8,E=C+y;if(E>s){l&&Yn(0);break}o&&h(d+y),t.set(i.subarray(C,E),d),e.b=d+=y,e.p=A=E*8,e.f=p;continue}if(A>u){l&&Yn(0);break}}o&&h(d+131072);for(var Z=(1<<m)-1,q=(1<<g)-1,re=A;;re=A){var G=c[Su(i,A)&Z],ue=G>>4;if(A+=G&15,A>u){l&&Yn(0);break}if(G||Yn(2),ue<256)t[d++]=ue;else if(ue==256){re=A,c=null;break}else{var je=ue-254;if(ue>264){var D=ue-257,Oe=ip[D];je=Xn(i,A,(1<<Oe)-1)+op[D],A+=Oe}var Je=f[Su(i,A)&q],X=Je>>4;Je||Yn(3),A+=Je&15;var W=Iv[X];if(X>3){var Oe=sp[X];W+=Su(i,A)&(1<<Oe)-1,A+=Oe}if(A>u){l&&Yn(0);break}o&&h(d+131072);var te=d+je;if(d<W){var _e=r-W,De=Math.min(W,te);for(_e+d<0&&Yn(3);d<De;++d)t[d]=n[_e+d]}for(;d<te;++d)t[d]=t[d-W]}}e.l=c,e.p=re,e.b=d,e.f=p,c&&(p=1,e.m=m,e.d=f,e.n=g)}while(!p);return d!=t.length&&a?Bv(t,0,d):t.subarray(0,d)};var Dv=new Dn(0);var Fv=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Yn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Yn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function hp(i,e){return Lv(i.subarray(Fv(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Pv=typeof TextDecoder<"u"&&new TextDecoder,Uv=0;try{Pv.decode(Dv,{stream:!0}),Uv=1}catch{}var Nv={value:0},Ov={value:0},fp,dp=i=>fp=i,Qv={value:matchMedia("(max-width:700px),(pointer:coarse)").matches},up=Qv.value,Gv=`uniform float uNight,uShow; varying vec4 vC; varying vec2 vT; vec3 srcTint(int s,vec3 c){float l=dot(c,vec3(.3,.59,.11));vec3 t=s==1?vec3(.80,.30,.012):s==2?vec3(.50,.022,.012):vec3(.012,.24,.07);return s==0?c:mix(c,t*(.55+l*.7),uShow);}
`,xc=(i,e,t,n={})=>(i.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNight:Nv,uShow:Ov},n),s.vertexShader=`attribute vec4 cc; varying vec4 vC; varying vec2 vT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vC=cc;vT=uv;`),s.fragmentShader=t(Gv+s.fragmentShader)},i.customProgramCacheKey=()=>e,i),Iu=(i,e=()=>fp,t="")=>xc(new Ft({side:Ut,flatShading:i}),"arr"+i+t,n=>(`uniform mediump sampler2DArray uLay;
const float RG[12]=float[12](.88,.88,.8,.88,.88,.62,.5,.28,.6,.78,.6,.35);const float MT[12]=float[12](0.,0.,0.,0.,0.,.15,.6,1.,0.,0.,0.,0.);
`+n).replace("#include <color_fragment>",`int cd=int(vC.a*255.+.5),st=cd>>6;cd=cd&63; bool kt=cd>11; vec3 tx=texture(uLay,vec3(vT.x,1.-vT.y,float(kt?cd-6:min(cd,5)))).rgb; float bl=cd>11&&cd<29?smoothstep(.005,.016,tx.b-tx.r)*(1.-smoothstep(.34,.46,dot(tx,vec3(.3,.6,.1)))):0.; if(cd==28&&fract(vT.y)>.5)bl=0.; if(cd>20&&cd<25)bl*=.5; if(kt)tx=mix(tx,vec3(dot(tx,vec3(.3,.6,.1)))*vec3(.85,.95,1.1),bl*.62); diffuseColor.rgb=kt?tx*mix(vC.rgb*2.,vec3(1.),cd<29?max(bl,smoothstep(.56,.7,dot(tx,vec3(.3,.6,.1)))):0.):vC.rgb*(cd<6?tx:vec3(1.));
  float rnd=fract(sin(dot(floor(vT*vec2(2.,1.)),vec2(12.9,78.2)))*43758.5),lum=dot(tx,vec3(.3,.6,.1)); vec2 q=fract(vT*vec2(2.,1.)); float pane=cd==0?(1.-smoothstep(.10,.34,lum))*step(.2,q.x)*step(q.x,.8)*step(.15,q.y)*step(q.y,.85):kt?bl:0.; if(kt)rnd=fract(sin(dot(floor(vT*(cd==20?vec2(2.,1.):vec2(2.))),vec2(12.9,78.2))+floor(vC.r*255.+.5))*43758.5); diffuseColor.rgb=srcTint(st,diffuseColor.rgb);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(cd<12?RG[cd]:cd==36?.34:.87,.07,pane*(1.-uShow));").replace("#include <metalnessmap_fragment>","float metalnessFactor=cd<12?MT[cd]:0.;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.56,.22)*pane*uNight*step(.42,rnd)*(.35+rnd*.75); if(cd==11)totalEmissiveRadiance+=vec3(1.,.46,.1)*uNight*6.; if(cd==28&&fract(vT.y)>.5)totalEmissiveRadiance+=tx*uNight*1.4;"+t),{get uLay(){return{value:e()}}}),yc=(i,e)=>xc(new Ft({map:i,side:Ut,flatShading:!0,bumpMap:up||e<0?null:i,bumpScale:1.6}),"front"+(up||e<0),t=>(`uniform int uSt;
`+t).replace("#include <color_fragment>","int kd=int(vC.a*255.+.5),st=uSt<0?kd>>6:uSt;kd=kd&63; float rnd=vC.r,lum=dot(diffuseColor.rgb,vec3(.3,.6,.1)),pane=kd==1?1.-smoothstep(.10,.34,lum):0.; diffuseColor.rgb=kd==0?diffuseColor.rgb*vC.rgb*vec3(.552,.527,.479):kd==2?vC.rgb:diffuseColor.rgb; diffuseColor.rgb=srcTint(st,diffuseColor.rgb);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(kd==1?.6:.88,.07,pane*(1.-uShow));").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.56,.22)*pane*uNight*step(.42,rnd)*(.35+rnd*.75);"),{uSt:{value:e}});var kv={kogge:{m:1400,W:1.786,L:4.72,base:2.8,top:32.6,acc:5.7,brake:10,grip:9.1,turn:.94,pace:1.03},ostsee:{m:650,W:1.504,L:3.555,base:2.02,top:30.4,acc:5.3,brake:10.5,grip:10.2,turn:1,pace:1},hanse:{m:920,W:1.644,L:4.22,base:2.45,top:31,acc:5.1,brake:9.5,grip:9.3,turn:.95,pace:1.065},hafen:{m:1300,W:1.86,L:4.52,base:2.4,top:29.6,acc:5,brake:8.5,grip:8.2,turn:.9,pace:1.13},moewe:{m:700,W:1.7,L:3.86,base:2.4,top:33.5,acc:6.6,brake:11,grip:10.6,turn:1,pace:.93}},Vv=[.78,.88,1],jt=(i,e,t)=>i<e?e:i>t?t:i,oo=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};function Ap(i){let e=i.p,t=e.length,n={...i,n:t,step:i.len/t,tx:[],ty:[]};for(let a=0;a<t;a++){let o=e[(a+t-1)%t],l=e[(a+1)%t],h=Math.hypot(l[0]-o[0],l[1]-o[1]);n.tx.push((l[0]-o[0])/h),n.ty.push((l[1]-o[1])/h)}let s=a=>(a%t+t)%t,r=(a,o,l)=>a[o]*(1-l)+a[(o+1)%t]*l;return n.md=s,n.at=(a,o=0)=>{let l=s(a/n.step),h=Math.floor(l)%t,p=l-Math.floor(l),A=(h+1)%t,d=n.tx[h]*(1-p)+n.tx[A]*p,c=n.ty[h]*(1-p)+n.ty[A]*p,f=Math.hypot(d,c);return d/=f,c/=f,{x:e[h][0]*(1-p)+e[A][0]*p-c*o,y:e[h][1]*(1-p)+e[A][1]*p+d*o,tx:d,ty:c,i:h,u:p}},n.val=(a,o)=>{let l=s(o/n.step),h=Math.floor(l)%t;return r(a,h,l-Math.floor(l))},n.find=(a,o,l,h=5)=>{let p=1e9,A=null;for(let d=-h;d<=h;d++){let c=s(l+d),f=(c+1)%t,m=e[c][0],g=e[c][1],u=e[f][0]-m,v=e[f][1]-g,C=u*u+v*v,y=jt(((a-m)*u+(o-g)*v)/C,0,1),E=a-m-u*y,S=o-g-v*y,w=E*E+S*S;if(w<p){p=w;let _=Math.sqrt(C);A={i:c,u:y,s:(c+y)*n.step,lat:Math.sign(u*S-v*E)*Math.sqrt(w),ex:u/_,ey:v/_}}}return A.l=r(i.l,A.i,A.u),A.r=r(i.r,A.i,A.u),A},n.hgt=a=>{let o=jt(a.lat>0?a.lat/a.l:a.lat/a.r,-1,1)*2+2,l=Math.min(3,Math.floor(o)),h=o-l,p=i.z[a.i],A=i.z[(a.i+1)%t];return(p[l]*(1-h)+p[l+1]*h)*(1-a.u)+(A[l]*(1-h)+A[l+1]*h)*a.u},n}var vc=i=>["moewe","hanse","hafen","kogge"].filter(e=>e!==i).slice(0,3),oa=10;function pp(i,{laps:e=3,level:t=1,car:n="ostsee",order:s=[...vc(n),n],rnd:r=Math.random}={}){let a={T:i,laps:e,level:t,t:0,going:!1,cars:[],hits:[]};if(s.forEach((c,f)=>{let m=-7-f*6.5,g=(f%2?-1:1)*1.7,u={k:c,...kv[c],you:c===n,pen:0,lapPen:0,back:0,grid:f,gas:0,stop:0,steer:0,hand:0,w:0,v:0,u:0,slip:0,lapT:0,lapsT:[],best:0,end:0,stuck:0,wrong:0,aim:0,err:0,nextErr:14+r()*10,rev:0},v=i.at(m,g);u.x=v.x,u.y=v.y,u.h=Math.atan2(v.ty,v.tx),u.vx=u.vy=0,u.p=i.find(u.x,u.y,v.i),u.d=m,u.lap=0,a.cars.push(u)}),a.you=a.cars.find(c=>c.you),a.auto=!1,a.things=[],t===2){let m=i.len-60;for(let g=0;g<9;g++){let u=90+(m-90)*(g+.15+r()*.7)/9,v=g%2===1,C=r()<.5?1:-1;a.things.push(v?{bike:v,s:u,v:4.4+r()*1.6,ph:r()*6,lat:0,hop:0,safe:0,dir:1,x:0,y:0,look:r()}:{bike:v,s:u,v:1.15+r()*.5,dir:-C,lat:C*9,wait:r()*3,hop:0,safe:0,x:0,y:0,look:r()})}}let o=(c,f)=>{let m=i.val(i.l,c.s)-.42,g=-i.val(i.r,c.s)+.42;if(c.safe=Math.max(0,c.safe-f),c.walk=!1,c.hop>0)c.hop-=f,c.lat=jt(c.lat+c.away*3.4*f,g,m);else if(c.bike){if(c.safe<1.4){c.walk=!0,c.s=(c.s+c.v*f)%i.len;let v=g+.75+.45*Math.sin(a.t*.5+c.ph);c.lat+=jt(v-c.lat,-f*.9,f*.9)}c.lat=jt(c.lat,g,m)}else c.wait>0?(c.lat=jt(c.lat,g,m),c.wait-=f,c.wait<=0&&a.cars.some(v=>((c.s-v.d)%i.len+i.len)%i.len<16+v.v*.9)&&(c.wait=.4)):(c.walk=!0,c.lat+=c.dir*c.v*f,(c.lat>=m||c.lat<=g)&&(c.lat=jt(c.lat,g,m),c.dir=c.lat>0?-1:1,c.wait=1.2+r()*4));let u=i.at(c.s,c.lat);c.x=u.x,c.y=u.y,c.tx=u.tx,c.ty=u.ty,c.i=u.i,c.u=u.u};for(let c of a.things)o(c,0);let l=(c,f)=>{let m=f.x-c.x,g=f.y-c.y;if(f.safe>0||c.end||m*m+g*g>14)return;let u=Math.cos(c.h),v=Math.sin(c.h),C=m*u+g*v,y=-m*v+g*u,E=f.bike?.42:.26;Math.abs(C)>c.L/2+E||Math.abs(y)>c.W/2+E||c.v<.8||(f.hop=.7,f.safe=4,f.away=f.lat>=c.p.lat?1:-1,f.wait=2.5,c.pen++,c.lapPen++,c.vx*=.55,c.vy*=.55,a.hits.push({c,v:2.5,thing:f}))};a.rank=()=>[...a.cars].sort((c,f)=>c.end&&f.end?c.end-f.end:c.end?-1:f.end?1:f.d-c.d),a.reset=c=>{let f=i.at(c.p.s,i.val(i.o,c.p.s)*.6);c.x=f.x,c.y=f.y,c.h=Math.atan2(f.ty,f.tx),c.vx=f.tx*3,c.vy=f.ty*3,c.w=0,c.back=0,c.stuck=c.wrong=0,c.p=i.find(c.x,c.y,f.i)};function h(c,f){let m=c.you?.9:Vv[a.level],g=c.u,u=c.p.s,v=Math.sqrt(c.grip/9.4)*m*c.pace,C=i.val(i.o,u+5+g*.42),y=i.val(i.v,u+1+g*.12)*v,E=c.k;if(E==="moewe"&&(c.nextErr-=f,c.nextErr<0&&(c.err=1.7,c.nextErr=16+r()*14),c.err>0&&(c.err-=f,y*=1.22,C*=.3)),!c.you&&!a.auto&&!a.you.end){let R=c.d-a.you.d;y*=1-jt(R/260,-.05,[.16,.1,.03][a.level])}let S=0;for(let R of a.cars){if(R===c)continue;let L=((R.d-c.d)%i.len+i.len*1.5)%i.len-i.len/2;if(L>0&&L<5+g*.75&&R.u<g+1.2){let B=i.val(i.l,u+L)-R.p.lat,N=R.p.lat+i.val(i.r,u+L),G=R.W+c.W*.5+.35;(Math.abs(R.p.lat-C)<(R.W+c.W)/2+.35||Math.abs(R.p.lat-c.p.lat)<(R.W+c.W)/2)&&(S=(c.side=c.side&&Math.min(B,N)>G?c.side:B>N?1:-1)*1,C=R.p.lat+S*((R.W+c.W)/2+.55)),L<c.L/2+R.L/2+1.2+Math.max(0,g-R.u)*.5&&Math.abs(R.p.lat-c.p.lat)<(R.W+c.W)/2-.1&&(y=Math.min(y,R.u-.3))}E==="hafen"&&L<-3&&L>-12&&!S&&Math.sin(a.t*.45)>.1&&(C+=(R.p.lat-C)*.5)}for(let R of a.things){if(R.safe>0)continue;let L=((R.s-u)%i.len+i.len)%i.len;if(L>9+g*1.25)continue;let B=L/Math.max(4,g-(R.bike?R.v:0)),N=R.lat+(R.bike||R.wait>0?0:R.dir*R.v*Math.min(B,1.6)),G=c.W/2+.95;if(Math.abs(N-C)<G||Math.abs(R.lat-C)<G){let z=i.val(i.l,R.s)-Math.max(N,R.lat),j=Math.min(N,R.lat)+i.val(i.r,R.s);C=z>j?Math.max(N,R.lat)+G:Math.min(N,R.lat)-G,(Math.max(z,j)<c.W+1||Math.abs(R.lat-c.p.lat)<G)&&(y=Math.min(y,Math.max(5,L*.75)))}}S||(c.side=0),c.aim+=jt(C-c.aim,-f*3.2,f*3.2);let w=u+4.2+g*.42,_=c.W/2+.35,I=i.at(w,jt(c.aim,-i.val(i.r,w)+_,i.val(i.l,w)-_)),T=oo(Math.atan2(I.y-c.y,I.x-c.x)-c.h);c.steer=jt(T*2.3,-1,1);let D=y-g;c.gas=D>0?jt(D*.9+.25,0,1):0,c.stop=D<-.6?jt(-D*.45,0,1):0,Math.abs(T)>.9&&g<3&&(c.gas=.6),g<1.2&&a.going?(c.stuck+=f)>2.2&&a.reset(c):c.stuck=0}function p(c,f){let m=Math.cos(c.h),g=Math.sin(c.h),u=c.vx*m+c.vy*g,v=-c.vx*g+c.vy*m,C=c.back&&!c.end,y=a.going&&!C?c.gas:0,E=0;C&&a.going&&c.gas&&(u>.6?E-=c.gas*c.brake:u>-7.5&&(E-=c.gas*4.2)),y&&(E+=y*c.acc*Math.max(0,1-(Math.max(0,u)/c.top)**2)*(u<1.5?1.1:1)),c.stop&&(u>.6?E-=c.stop*c.brake:u<-.6&&C?E+=c.stop*c.brake:a.going&&!C&&(E-=c.stop*3.6*(u>-7.5))),E-=u*.035+Math.sign(u)*Math.min(Math.abs(u)/f,y||c.stop||C&&c.gas?0:.7),c.hand&&(E-=Math.sign(u)*Math.min(Math.abs(u)/f,4.2));let S=c.grip*(c.hand?.5:1),w=u*Math.tan(c.steer*.56*c.turn/(1+Math.abs(u)*.052))/c.base*(c.hand?1.55:1),_=S*1.12/Math.max(3,Math.abs(u));c.w+=(jt(w,-_,_)-c.w)*Math.min(1,f*(c.hand?7:11));let I=jt(v*9,-S,S)*f;v-=Math.abs(I)>Math.abs(v)?v:I,Math.abs(v)>1.5&&(E-=Math.sign(u)*Math.min(2.4,Math.abs(v)*.35)),u+=E*f,c.slip=Math.abs(v),c.v=Math.hypot(u,v),c.u=u,c.acl=E,c.vx=u*m-v*g,c.vy=u*g+v*m,c.h=oo(c.h+c.w*f),c.x+=c.vx*f,c.y+=c.vy*f}function A(c,f){let m=i.find(c.x,c.y,c.p.i),g=oo(c.h-Math.atan2(m.ey,m.ex)),u=Math.abs(Math.cos(g))*c.W/2+Math.abs(Math.sin(g))*c.L/2*.9,v=-m.r+u,C=m.l-u,y=v>C?(v+C)/2:jt(m.lat,v,C);if(Math.abs(y-m.lat)>1e-4){let S=y-m.lat,w=-m.ey,_=m.ex;c.x+=w*S,c.y+=_*S;let I=c.vx*w+c.vy*_;if(I*S<0){let T=Math.abs(I);c.vx-=w*I*1.22,c.vy-=_*I*1.22;let D=1-Math.min(.35,T*.035);c.vx*=D,c.vy*=D;let R=oo((Math.cos(g)>=0?0:Math.PI)-g);c.h=oo(c.h+jt(R,-.05,.05)*Math.min(1,T*.5)),T>1.2&&f&&a.hits.push({c,v:T,wall:1})}m=i.find(c.x,c.y,m.i)}let E=m.s-c.p.s;E>i.len/2&&(E-=i.len),E<-i.len/2&&(E+=i.len),c.d+=E,c.p=m}function d(c,f){let m=c.L/2-c.W/2,g=f.L/2-f.W/2;if(!(Math.hypot(c.x-f.x,c.y-f.y)>5.5))for(let u of[-1,0,1])for(let v of[-1,0,1]){let C=c.x+Math.cos(c.h)*m*u,y=c.y+Math.sin(c.h)*m*u,E=f.x+Math.cos(f.h)*g*v,S=f.y+Math.sin(f.h)*g*v,w=Math.hypot(E-C,S-y)||.01,_=(c.W+f.W)/2-w;if(_<=0)continue;let I=(E-C)/w,T=(S-y)/w,D=c.m+f.m;c.x-=I*_*f.m/D,c.y-=T*_*f.m/D,f.x+=I*_*c.m/D,f.y+=T*_*c.m/D;let R=(f.vx-c.vx)*I+(f.vy-c.vy)*T;if(R<0){let L=-1.25*R*c.m*f.m/D;c.vx-=I*L/c.m,c.vy-=T*L/c.m,f.vx+=I*L/f.m,f.vy+=T*L/f.m,-R>.8&&a.hits.push({c,o:f,v:-R})}}}return a.step=c=>{a.going&&(a.t+=c);for(let f of a.cars)(!f.you||a.auto||f.end)&&h(f,c),f.end&&(f.gas*=.4,f.hand=0),p(f,c);if(a.going)for(let f of a.things){o(f,c);for(let m of a.cars)l(m,f)}for(let f=0;f<a.cars.length;f++)for(let m=f+1;m<a.cars.length;m++)d(a.cars[f],a.cars[m]);for(let f of a.cars){A(f,!0);let m=Math.floor(f.d/i.len)+1;if(!f.end&&m>f.lap){if(f.lap>0){let u=a.t-f.lapT+f.lapPen*oa;f.lapPen=0,f.lapsT.push(u),(!f.best||u<f.best)&&(f.best=u)}f.lapT=f.lap?a.t:0,f.lap=m,m>e&&(f.end=a.t+f.pen*oa,f.lap=e)}let g=Math.cos(f.h)*f.p.ex+Math.sin(f.h)*f.p.ey;f.wrong=g<-.35&&f.v>2?f.wrong+c:0}},a.finish=()=>{let c=a.cars.map(C=>({...C,lapsT:[...C.lapsT]})),f=a.t,m=a.auto,g=a.things.map(C=>({...C}));a.auto=!0;let u=0;for(;a.cars.some(C=>!C.end)&&u++<120*400;)a.step(1/60);let v=a.rank().map(C=>({k:C.k,you:C.you,end:C.end,best:C.best,pen:C.pen}));return a.cars.forEach((C,y)=>Object.assign(C,c[y])),a.things.forEach((C,y)=>Object.assign(C,g[y])),a.t=f,a.auto=m,a.hits.length=0,v},a}var lo=(...i)=>{let e=[],t=[],n=[],s=[];for(let[a,o]of i){let l=e.length/3,h=a.attributes.position,p=a.attributes.normal,A=new Pe(o);for(let d=0;d<h.count;d++)e.push(h.getX(d),h.getY(d),h.getZ(d)),t.push(p.getX(d),p.getY(d),p.getZ(d)),n.push(A.r,A.g,A.b);s.push(...[...a.index.array].map(d=>d+l)),a.dispose()}let r=new vt;return r.setAttribute("position",new Ye(e,3)),r.setAttribute("normal",new Ye(t,3)),r.setAttribute("color",new Ye(n,3)),r.setIndex(s),r},ln=(i,e,t,n=t)=>{let s=new O(...i),r=new O(...e),a=r.clone().sub(s);return new Sn(n,t,a.length(),7).applyQuaternion(new rn().setFromUnitVectors(new O(0,1,0),a.clone().normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2)},la=(i,e,t,n,s=1)=>new Ti(n,10,7).scale(1,s,1).translate(i,e,t),gp=(i,e,t)=>new Wa(t,.022,5,20).translate(i,e,0),Hv=["#e4572e","#f2c230","#2f7fb8","#e9e4d8","#3d9a63","#b0407a"],zv=["#e0ac8a","#8a5a3c","#f0c5a3"],Wv=["#2a1c14","#8a6a3c","#5b3a22"],Kv=["#26364a","#4a4038","#6d7f8c"],ca=(i,e,t=1)=>i[Math.floor(e*t*97)%i.length],co=new Ft({vertexColors:!0,roughness:.85}),qv=new ai({color:16762394,toneMapped:!1}),mp=new za(.17,.3,3).rotateX(Math.PI);function _p(i){let e=new pn,t=i.look,n=ca(Hv,t),s=ca(zv,t,3),r=ca(Wv,t,5),a=ca(Kv,t,7),o=[];if(i.bike){let h=[-.52,.34,0],p=[.55,.34,0],A=[-.16,.92,0],d=[.42,.98,0],c=[-.05,.36,0];e.add(new it(lo([gp(-.52,.34,.32),"#15181a"],[gp(.55,.34,.32),"#15181a"],[ln(h,c,.016),n],[ln(h,A,.016),n],[ln(c,A,.018),n],[ln(c,d,.02),n],[ln(A,d,.018),n],[ln(p,[.43,1.06,0],.018),n],[ln([.4,1.06,-.24],[.4,1.06,.24],.016),"#2a2c2e"],[new fn(.24,.05,.14).translate(-.18,.95,0),"#1c1c1c"],[ln([-.17,1,0],[.04,1.5,0],.14,.17),n],[ln([.05,1.45,.18],[.4,1.1,.2],.05,.04),n],[ln([.05,1.45,-.18],[.4,1.1,-.2],.05,.04),n],[la(.1,1.7,0,.115,1.1),s],[la(.085,1.76,0,.128,.8),ca(["#f4f4f0","#d5281e","#2c5f8c"],t,11)]),co));for(let f of[1,-1]){let m=new it(lo([ln([0,0,0],[.3,-.16,0],.075,.06),a],[ln([.3,-.16,0],[.18,-.56,0],.055,.045),a],[new fn(.22,.06,.08).translate(.22,-.58,0),"#1c1c1c"]),co);m.position.set(-.14,.99,f*.11),e.add(m),o.push(m)}}else{e.add(new it(lo([ln([0,.8,0],[0,1.42,0],.15,.19),n],[la(0,1.4,0,.19,.5),n],[ln([0,1.45,0],[0,1.56,0],.05),s],[la(.01,1.66,0,.115,1.12),s],[la(-.02,1.71,0,.125,.85),r],[new fn(.24,.3,.1).translate(0,.86,.27),ca(["#7a4a2b","#c9a452","#37474f"],t,11)]),co));for(let h of[1,-1]){let p=new it(lo([ln([0,0,0],[0,-.74,0],.085,.06),a],[new fn(.24,.08,.1).translate(.05,-.77,0),"#1c1c1c"]),co);p.position.set(0,.82,h*.085),e.add(p),o.push(p);let A=new it(lo([ln([0,0,0],[.04,-.52,0],.055,.045),n],[la(.05,-.57,0,.05),s]),co);A.position.set(0,1.38,h*.225),e.add(A),o.push(A)}}let l=new it(mp,qv);return l.position.y=2.25,e.add(l),e.traverse(h=>{h.castShadow=!1,h.receiveShadow=!0}),e.userData={legs:o,m:l,ph:0},e}function xp(i,e,t,n,s,r){let a=i.userData,o=e.hop>0?Math.sin(Math.PI*e.hop/.7)*.9:0;e.walk&&(a.ph+=s*(e.bike?e.v*1.5:e.v*5.2)),i.position.set(e.x,t+o,-e.y);let l=Math.atan2(e.ty,e.tx),h=e.bike?l:l+(e.dir>0?Math.PI/2:-Math.PI/2);i.rotation.set(0,h,e.hop>0?Math.sin(e.hop*9)*.25:0);let p=e.walk||e.hop>0?1:0;if(e.bike)a.legs.forEach((A,d)=>A.rotation.z=Math.sin(a.ph+d*Math.PI)*.34-.1);else{let A=Math.sin(a.ph+(e.hop>0?n*20:0))*.55*p;a.legs[0].rotation.z=A,a.legs[2].rotation.z=-A,a.legs[1].rotation.z=e.hop>0?2.6:-A*.8,a.legs[3].rotation.z=e.hop>0?2.6:A*.8}a.m.visible=!(e.safe>0),a.m.position.y=(e.bike?2.15:2.1)+(r?0:Math.sin(n*5)*.06),a.m.rotation.y=n*2}var wu=i=>i.traverse(e=>{e.isMesh&&e.geometry!==mp&&e.geometry.dispose()});var ho={"../data/a-1_-2.json":["1f50ef7b",116897],"../data/a-1_0.json":["8a624782",84649],"../data/a-1_3.json":["3592ca63",90589],"../data/a-2_-2.json":["0ed37571",129145],"../data/a-2_-3.json":["301011dc",128245],"../data/a-2_-4.json":["be2a8fee",121357],"../data/a-2_-6.json":["63ce7c52",39221],"../data/a-2_0.json":["89c5a3ad",124761],"../data/a-2_2.json":["124d6302",125417],"../data/a-2_3.json":["1f67b094",81829],"../data/a-3_-1.json":["a2095094",78653],"../data/a-3_-3.json":["80488999",84237],"../data/a-3_0.json":["f488aceb",83177],"../data/a-3_1.json":["5689dac6",72813],"../data/a-3_2.json":["a6d66cc9",62169],"../data/a-3_3.json":["f219596f",75533],"../data/a-4_-1.json":["c47911cf",57181],"../data/a-4_-2.json":["a0deebc2",129437],"../data/a-4_-3.json":["97987908",80233],"../data/a-4_-4.json":["d9946e91",98153],"../data/a-4_-6.json":["ef413668",35505],"../data/a-4_0.json":["e6db3c35",75709],"../data/a-4_1.json":["3b21b7c1",75357],"../data/a-4_2.json":["32131701",89825],"../data/a-4_3.json":["7074e217",100321],"../data/a-5_-2.json":["222da458",131005],"../data/a-5_0.json":["8494f644",80209],"../data/a-5_1.json":["87533fa7",99381],"../data/a-5_2.json":["14695cc4",95853],"../data/a-6_-2.json":["b5c0a692",94285],"../data/a-6_-3.json":["a15bd98f",63829],"../data/a-6_0.json":["dcbadae8",67369],"../data/a-6_1.json":["806a9719",63553],"../data/a-6_2.json":["78e8d510",61965],"../data/a-7_0.json":["32bf97fe",131593],"../data/a-8_-1.json":["e2074323",50801],"../data/a-8_0.json":["bc52a8c5",26985],"../data/a-8_2.json":["067ad15d",31389],"../data/a0_-2.json":["336fd440",117777],"../data/a0_-4.json":["87af08c0",99565],"../data/a0_0.json":["2abe40ea",101813],"../data/a0_2.json":["0bc416cc",120005],"../data/a0_3.json":["54102e7e",92049],"../data/a1_-2.json":["f9ff58c3",87213],"../data/a1_0.json":["b5848a38",122953],"../data/alt.json":["d3fc13b4",145769],"../data/basis.json":["eb96a124",703114],"../data/cars.json":["98605c38",451933],"../data/f0.json":["4dd4be19",176142],"../data/f1.json":["73556f6a",373362],"../data/f10.json":["a1864559",481879],"../data/f11.json":["b2db6a86",459195],"../data/f12.json":["968b5c77",509575],"../data/f15.json":["2df9c7b9",532499],"../data/f18.json":["c8f8f884",573903],"../data/f2.json":["e3a1d15b",586383],"../data/f3.json":["8b17f34e",217986],"../data/f7.json":["3a00d7b9",468307],"../data/f8.json":["5dabab59",396323],"../data/f9.json":["cda3390c",206026],"../data/fountain.json":["85198534",334389],"../data/h-K1.json":["4dd2be68",19901],"../data/h-K11.json":["5de11e53",10928],"../data/h-K13.json":["317490e6",19158],"../data/h-K3.json":["aec2066d",31946],"../data/h-K4.json":["c1d5ee12",18136],"../data/h-K5.json":["d3c3c1ce",13229],"../data/h-K6.json":["153243df",15945],"../data/h-K7.json":["a2bfc5fe",33848],"../data/h-K8.json":["4ebb0f57",16849],"../data/h-K9.json":["15617251",14136],"../data/h-M11.json":["d0dc9178",48181],"../data/h-M14.json":["013d04b6",31782],"../data/h-M15.json":["6f0fca09",46205],"../data/h-M16.json":["d405673c",32970],"../data/h-M1a.json":["4c3f566f",16109],"../data/h-M1b.json":["08edb114",82478],"../data/h-M2.json":["a6eb6f43",14345],"../data/h-M8.json":["34335a99",10007],"../data/h-M9.json":["ebcc206e",36271],"../data/track.json":["ec8384b2",26365],"../data/world.json":["e2533920",1493537],"../data/x-alite.json":["6a610de0",1312390],"../data/x-ao.json":["4b71194b",345062],"../data/x-cobble.json":["f074dca6",295662],"../data/x-h-K1.json":["6050cfc7",118836],"../data/x-h-K11.json":["2ad8e151",87064],"../data/x-h-K13.json":["adfcfc5b",189093],"../data/x-h-K3.json":["3505d070",208801],"../data/x-h-K4.json":["f6ce56eb",172693],"../data/x-h-K5.json":["384c4f75",137561],"../data/x-h-K6.json":["838e692a",171817],"../data/x-h-K7.json":["b09fa97c",169549],"../data/x-h-K8.json":["7aa6e60e",162933],"../data/x-h-K9.json":["4c1cd16a",210485],"../data/x-h-M11.json":["891268de",492350],"../data/x-h-M14.json":["373cd4b4",343558],"../data/x-h-M15.json":["4081b670",521342],"../data/x-h-M16.json":["a52172f8",376498],"../data/x-h-M1a.json":["678b7fee",145237],"../data/x-h-M1b.json":["02272b8b",270909],"../data/x-h-M2.json":["92a68bef",268449],"../data/x-h-M8.json":["ac50d181",237405],"../data/x-h-M9.json":["80dd75e2",333630],"../data/x-kit-s.json":["b7275a19",638184],"../data/x-kit.json":["5fd10295",1447912],"../data/x-lite.json":["d91cf6bd",766030],"../data/x-paver.json":["885c25a8",261118],"../data/x-sett.json":["2bb8c41c",296202],"../data/x-slab.json":["cc02e5f5",265290],"../tex/alite.jpg":["8a053a5a",411436],"../tex/cobble.jpg":["d9b0b9f2",214676],"../tex/cobble_n.jpg":["286d1d9a",136314],"../tex/kit.jpg":["4ecdc54d",1060110],"../tex/lite.jpg":["58c6ad0c",654159],"../tex/paver.jpg":["3162c8f5",162682],"../tex/paver_n.jpg":["1e3d0d80",88676],"../tex/sett.jpg":["a7688704",237994],"../tex/sett_n.jpg":["daf8bf6e",154133],"../tex/slab.jpg":["9dc7a8da",166966],"../tex/slab_n.jpg":["3dcc2767",58798],"../lib/basis_transcoder.js":["8478b5b6",57529],"data/hamburg/a-2_-2.json":["8e678ee0",76953],"data/hamburg/a-2_-4.json":["9a173493",30281],"data/hamburg/a-2_0.json":["bfae3275",63761],"data/hamburg/a-2_2.json":["722f03f5",1273],"data/hamburg/a-3_0.json":["6489bc79",65941],"data/hamburg/a-4_-2.json":["0731c0d4",88289],"data/hamburg/a-4_-4.json":["c868d8ab",42213],"data/hamburg/a-4_0.json":["0b4d4e7a",97161],"data/hamburg/a-4_2.json":["4befd591",757],"data/hamburg/a-5_-2.json":["f166975f",73425],"data/hamburg/a-5_2.json":["3add9a5e",5449],"data/hamburg/a-6_-2.json":["fbabe10b",63125],"data/hamburg/a-6_-4.json":["9351104b",31541],"data/hamburg/a-6_0.json":["6fa5c148",55265],"data/hamburg/a-7_-3.json":["938263ab",233],"data/hamburg/a-8_-1.json":["0b11b373",43865],"data/hamburg/a-8_0.json":["cfbbf90a",18081],"data/hamburg/a0_-2.json":["8acad1b0",109785],"data/hamburg/a0_-3.json":["0e23ac54",24913],"data/hamburg/a0_0.json":["92c7ad8a",99709],"data/hamburg/a1_2.json":["4d7bf456",225],"data/hamburg/a2_-2.json":["27db82b0",89585],"data/hamburg/a2_-3.json":["3c22af5c",30429],"data/hamburg/a2_0.json":["e27e531e",98517],"data/hamburg/a2_2.json":["d03a892c",42153],"data/hamburg/a3_0.json":["c180a54d",59421],"data/hamburg/a4_-2.json":["28faeb59",48845],"data/hamburg/a4_-3.json":["917755f5",9981],"data/hamburg/a4_0.json":["2710bce9",109013],"data/hamburg/a4_2.json":["6e246679",74537],"data/hamburg/a5_-2.json":["738b9d24",79709],"data/hamburg/a6_-2.json":["d783baae",19357],"data/hamburg/a6_0.json":["a3652b4c",23921],"data/hamburg/a6_2.json":["13755111",4269],"data/hamburg/track.json":["10097717",15877],"data/hamburg/world.json":["2cb955dd",476957],"data/rostock/a-1_-2.json":["cbe92f6f",91301],"data/rostock/a-1_0.json":["9dfc73d6",79957],"data/rostock/a-1_2.json":["8c919d6f",105657],"data/rostock/a-2_-2.json":["ef42daf7",112333],"data/rostock/a-2_0.json":["7449add3",82961],"data/rostock/a-2_1.json":["16ab6b9c",83373],"data/rostock/a-2_2.json":["e58d29e3",98057],"data/rostock/a-3_-1.json":["52f3acbc",57145],"data/rostock/a-3_-2.json":["3f89069d",69365],"data/rostock/a-3_0.json":["196295b7",82717],"data/rostock/a-4_-1.json":["6b3f6faf",78133],"data/rostock/a-4_-2.json":["5f060216",83281],"data/rostock/a-4_0.json":["b87edace",53037],"data/rostock/a-4_2.json":["d9410f48",89533],"data/rostock/a-6_-1.json":["968fd509",92497],"data/rostock/a-6_-2.json":["f03f30ee",93185],"data/rostock/a-6_0.json":["b2317065",96489],"data/rostock/a-6_1.json":["b50f48e6",96005],"data/rostock/a-6_2.json":["5de7a2d0",55033],"data/rostock/a-7_-2.json":["1169218b",18517],"data/rostock/a-7_0.json":["438b5cf4",39421],"data/rostock/a-7_2.json":["6681c9b9",7837],"data/rostock/a0_-2.json":["aa16115f",121441],"data/rostock/a0_-3.json":["f871f951",3141],"data/rostock/a0_0.json":["418b0793",140217],"data/rostock/a0_1.json":["352ad32f",103753],"data/rostock/a0_2.json":["6a5ef87d",70657],"data/rostock/a0_3.json":["5be5227e",47293],"data/rostock/a0_4.json":["47ae487b",72541],"data/rostock/a1_-2.json":["f80bfb16",87609],"data/rostock/a1_2.json":["fee17b63",82721],"data/rostock/a1_3.json":["b96eba44",90277],"data/rostock/a1_6.json":["3e2dff28",257],"data/rostock/a2_-2.json":["8c76ae5c",126073],"data/rostock/a2_0.json":["13b6e07a",93621],"data/rostock/a2_1.json":["78d117ae",98553],"data/rostock/a2_2.json":["01e8109b",120817],"data/rostock/a2_3.json":["6395e198",85313],"data/rostock/a2_4.json":["3b4c5ca3",104117],"data/rostock/a2_6.json":["18a44675",521],"data/rostock/a3_0.json":["a53af786",40449],"data/rostock/a3_3.json":["f98a16b9",64517],"data/rostock/a4_-2.json":["a36ed9a5",59361],"data/rostock/a4_0.json":["3895bb9b",91797],"data/rostock/a4_2.json":["ae1fa0e6",109933],"data/rostock/a4_4.json":["004aebd6",23325],"data/rostock/a5_0.json":["f9cdb6e7",49949],"data/rostock/a5_2.json":["1ab3dad7",47741],"data/rostock/track.json":["b57dea3a",38037],"data/rostock/world.json":["f855e662",613177],"data/schwerin/a-1_-2.json":["2bfdc15b",99233],"data/schwerin/a-1_-5.json":["487272bc",293],"data/schwerin/a-1_0.json":["7ebf6ee7",93585],"data/schwerin/a-1_2.json":["1ae568be",106673],"data/schwerin/a-1_4.json":["187782bb",6073],"data/schwerin/a-2_-2.json":["e9fb4777",92369],"data/schwerin/a-2_-3.json":["494e6baf",84153],"data/schwerin/a-2_0.json":["ad9ad913",67701],"data/schwerin/a-2_1.json":["3e6a1f39",127629],"data/schwerin/a-2_2.json":["e494f8ca",39993],"data/schwerin/a-3_-2.json":["b4ce1423",37413],"data/schwerin/a-3_-3.json":["5e51fc4b",7837],"data/schwerin/a-3_0.json":["4847ef89",38553],"data/schwerin/a0_-2.json":["77c1a59d",82289],"data/schwerin/a0_-4.json":["3edf764a",92581],"data/schwerin/a0_-5.json":["8e1e75c2",29429],"data/schwerin/a0_0.json":["8e55d4a6",105361],"data/schwerin/a0_2.json":["274f457c",80569],"data/schwerin/a0_3.json":["9c0a3710",63129],"data/schwerin/a0_4.json":["a16db02c",119197],"data/schwerin/a0_5.json":["9798259f",71965],"data/schwerin/a1_-2.json":["a025061c",95325],"data/schwerin/a1_0.json":["861149f1",101949],"data/schwerin/a1_2.json":["648154ad",80489],"data/schwerin/a1_3.json":["49cd6740",77589],"data/schwerin/a1_6.json":["3ff1768b",2917],"data/schwerin/a2_-2.json":["d2bd7303",97869],"data/schwerin/a2_-4.json":["666d22ff",36953],"data/schwerin/a2_-5.json":["60f32ebb",8945],"data/schwerin/a2_0.json":["370248d9",69637],"data/schwerin/a2_1.json":["fc7f2fc2",52001],"data/schwerin/a2_2.json":["3192588d",101169],"data/schwerin/a2_3.json":["a8c2633d",107909],"data/schwerin/a2_4.json":["40736062",120137],"data/schwerin/a2_5.json":["65da6860",106949],"data/schwerin/a2_6.json":["a1163e8c",17297],"data/schwerin/a3_-2.json":["8f2a0074",98945],"data/schwerin/a3_0.json":["62c6d902",61477],"data/schwerin/a3_1.json":["9629c998",56533],"data/schwerin/a4_-2.json":["6bb0d945",68309],"data/schwerin/a4_-3.json":["962e4404",15577],"data/schwerin/a4_0.json":["a680887f",26177],"data/schwerin/a4_2.json":["4002fbad",71465],"data/schwerin/a4_4.json":["0d420d25",38205],"data/schwerin/track.json":["f272b24f",27349],"data/schwerin/world.json":["b34bd2c2",612469]};var uo={de:{title:"Cobble Racing Deluxe",start:"Rennen starten",loading:"Strecke wird geladen",gp:"Grand Prix",gpSub:"4 St\xE4dte, eine Wertung",freeRace:"Freies Rennen",freeSub:"Eine Stadt nach Wahl",stagesT:"Etappen",townsT:"Strecke",standings:"Gesamtstand",stageOf:"Rennen {n} von 4",placed:"Platz {n}, {p} Punkte",gpStart:"Rennen {n}: {c}",next:"Weiter nach {c}",newGp:"Neuer Grand Prix",renew:"Neu beginnen",points:"Punkte",thisRace:"Rennen",quick:"schnellste Runde",gpNote:"10, 6, 4 und 2 Punkte, dazu 1 f\xFCr die schnellste Runde. Wer f\xFChrt, startet beim n\xE4chsten Rennen hinten. Der Stand wird in diesem Browser gespeichert.",final:"Endstand",classic:"Zur klassischen Ausgabe",raceT:"Ergebnis",champ:["Grand-Prix-Sieg f\xFCr den {c}!","Zweiter im Grand Prix.","Dritter im Grand Prix.","Vierter im Grand Prix. Beim n\xE4chsten Mal!"],tour:{wismar:"Wismar: einmal um die Altstadt, vom Markt \xFCber die Dankwartstra\xDFe und die L\xFCbsche Stra\xDFe zur\xFCck.",schwerin:"Schwerin: vom Alten Garten mit Blick aufs Schloss die Seeseite entlang, durch die Altstadt, am Dom und am Markt vorbei.",rostock:"Rostock: vom Neuen Markt die Kr\xF6peliner Stra\xDFe hinauf, um das Kr\xF6peliner Tor, \xFCber die Lange Stra\xDFe hinunter zum Stadthafen.",hamburg:"Hamburg: vom Zollkanal unter der Hochbahn zum Baumwall, \xFCber die Niederbaumbr\xFCcke auf die Elbphilharmonie zu und durch die Speicherstadt zur\xFCck."},code:"de",name:"Deutsch",color:"Farbe",laps:"Runden",level:"Gegner",levels:["gem\xFCtlich","sportlich","gnadenlos"],rivals:"Im Rennen",fail:"Laden unterbrochen. Hier tippen und neu versuchen.",best:"Beste Runde",none:"noch keine",keys:"Lenken und Gas: Pfeiltasten oder W A S D. Handbremse: Leertaste. X R\xFCckw\xE4rtsgang, C Kamera, R zur\xFCck auf die Stra\xDFe, P Pause.",photo:"Fotofassaden laden",photos:["Automatisch","An","Aus"],photoNote:"Echte Fotos an den H\xE4usern, im Hintergrund geladen, rund 9 MB. Automatisch l\xE4dt sie nur bei schneller Verbindung.",car:"Dein Auto",steer:"Lenkung",ctls:["Tasten","Lenkrad","Neigen"],touches:["Links lenken, rechts Gas und Bremse. R schaltet den R\xFCckw\xE4rtsgang.","Lenkrad links drehen, rechts Gas und Bremse. R schaltet den R\xFCckw\xE4rtsgang.","Handy wie ein Lenkrad neigen, rechts Gas und Bremse. R schaltet den R\xFCckw\xE4rtsgang. Am besten die Bildschirmdrehung sperren."],noTilt:"Dieses Ger\xE4t meldet keine Neigung oder der Zugriff wurde abgelehnt. Es geht mit Tasten weiter.",danger:"Fu\xDFg\xE4nger und Radfahrer sind unterwegs. Jeder Zusammensto\xDF kostet 10 Sekunden.",rev:"R\xFCckw\xE4rtsgang",lap:"Runde",pos:"Platz",of:"von",time:"Zeit",go:"LOS!",wrong:"Falsche Richtung",last:"Letzte Runde",newbest:"Bestzeit",pause:"Pause",resume:"Weiterfahren",again:"Noch einmal",menu:"Zum Start",quit:"Rennen beenden",sound:"Ton",cam:"Kamera",back:"Zur\xFCck auf die Stra\xDFe",left:"Links lenken",right:"Rechts lenken",gas:"Gas",brake:"Bremse",result:["Sieg f\xFCr den {c}!","Zweiter Platz.","Dritter Platz.","Vierter Platz. Das geht besser."],total:"Gesamt",bestlap:"Beste Runde",you:"Du",src:"Quellen",imp:"Impressum und Datenschutz",close:"Schlie\xDFen",km:"km/h",cars:{ostsee:["Ostsee 601","26 PS, leicht und wendig"],hanse:["Hanse 353","f\xE4hrt sauber und gleichm\xE4\xDFig"],hafen:["Hafen-Bus","langsam in Kurven, l\xE4sst kaum jemanden vorbei"],moewe:["M\xF6we RS","der Schnellste, macht aber Fehler"],kogge:["Kogge 280","stark auf der Geraden, schwer in Kurven"]},paint:["Papyruswei\xDF","Gletscherblau","Delphingrau","Biberbraun","Monsungelb","Champagnerbeige"],credit:"H\xE4user, H\xF6hen und D\xE4cher in Wismar, Schwerin und Rostock: \xA9 GeoBasis-DE/M-V 2026 (3D-Geb\xE4udemodell LoD2, CC BY 4.0), ver\xE4ndert. Hamburg, alle Stra\xDFen, Gew\xE4sser, Laternen und fehlende H\xE4user: \xA9 OpenStreetMap-Mitwirkende (ODbL), \xFCber die Overture Maps Foundation; in Hamburg sind viele Haush\xF6hen gesch\xE4tzt. Fahrzeuge selbst gezeichnet, Fahrleistungen f\xFCrs Spiel angepasst. Fassadenfotos in Wismar:"},zh:{title:"Cobble Racing Deluxe",start:"\u958B\u59CB\u6BD4\u8CFD",loading:"\u6B63\u5728\u8F09\u5165\u8CFD\u9053",gp:"Grand Prix",gpSub:"\u56DB\u5EA7\u57CE\u5E02\uFF0C\u7D2F\u8A08\u7A4D\u5206",freeRace:"\u81EA\u7531\u6A21\u5F0F",freeSub:"\u81EA\u9078\u4E00\u5EA7\u57CE\u5E02",stagesT:"\u8CFD\u7A0B",townsT:"\u9078\u64C7\u5730\u5716",standings:"\u7E3D\u7A4D\u5206",stageOf:"\u7B2C {n} \u7AD9\uFF0C\u5171 4 \u7AD9",placed:"\u7B2C {n} \u540D\uFF0C{p} \u5206",gpStart:"\u7B2C {n} \u7AD9\uFF1A{c}",next:"\u524D\u5F80\u4E0B\u4E00\u7AD9 {c}",newGp:"\u518D\u4F86\u4E00\u6B21 Grand Prix",renew:"\u91CD\u65B0\u958B\u59CB",points:"\u7A4D\u5206",thisRace:"\u672C\u7AD9",quick:"\u6700\u5FEB\u55AE\u5708",gpNote:"\u524D\u56DB\u540D\u5F97 10\u30016\u30014\u30012 \u5206\uFF0C\u6700\u5FEB\u55AE\u5708\u518D\u52A0 1 \u5206\u3002\u7A4D\u5206\u9818\u5148\u7684\u8ECA\uFF0C\u4E0B\u4E00\u7AD9\u6392\u5728\u6700\u5F8C\u8D77\u8DD1\u3002\u9032\u5EA6\u6703\u5B58\u5728\u9019\u500B\u700F\u89BD\u5668\u3002",final:"\u6700\u7D42\u6392\u540D",classic:"\u524D\u5F80\u7D93\u5178\u7248",raceT:"\u6210\u7E3E",champ:["Grand Prix \u7E3D\u51A0\u8ECD\uFF01{c} \u8D0F\u4E86\u3002","Grand Prix \u7E3D\u6392\u540D\u7B2C\u4E8C\u3002","Grand Prix \u7E3D\u6392\u540D\u7B2C\u4E09\u3002","Grand Prix \u7E3D\u6392\u540D\u7B2C\u56DB\uFF0C\u4E0B\u6B21\u518D\u4F86\uFF01"],tour:{wismar:"Wismar\uFF1A\u7E5E\u8001\u57CE\u5340\u4E00\u5708\uFF0C\u5F9E\u5E02\u96C6\u5EE3\u5834\u7D93 Dankwartstra\xDFe \u548C L\xFCbsche Stra\xDFe \u8FD4\u56DE\u3002",schwerin:"Schwerin\uFF1A\u5F9E Alter Garten \u9060\u671B\u57CE\u5821\uFF0C\u6CBF\u8457\u6E56\u5CB8\u524D\u9032\uFF0C\u518D\u7A7F\u904E\u8001\u57CE\uFF0C\u7D93\u904E\u5927\u6559\u5802\u8207\u5E02\u96C6\u3002",rostock:"Rostock\uFF1A\u5F9E Neuer Markt \u6CBF Kr\xF6peliner Stra\xDFe \u524D\u9032\uFF0C\u7E5E\u904E Kr\xF6peliner Tor \u57CE\u9580\uFF0C\u7D93 Lange Stra\xDFe \u4E0B\u5230\u6E2F\u53E3\u3002",hamburg:"Hamburg\uFF1A\u5F9E Zollkanal \u904B\u6CB3\u7D93\u9AD8\u67B6\u9435\u8DEF\u65C1\u7684 Baumwall\uFF0C\u904E Niederbaumbr\xFCcke \u6642\u6B63\u5C0D\u6613\u5317\u611B\u6A02\u5EF3\uFF0C\u518D\u7A7F\u904E\u5009\u5EAB\u57CE\u8FD4\u56DE\u3002"},code:"zh-Hant",name:"\u7E41\u9AD4\u4E2D\u6587",color:"\u8ECA\u8272",laps:"\u5708\u6578",level:"\u5C0D\u624B\u5F37\u5EA6",levels:["\u8F15\u9B06","\u6A19\u6E96","\u7121\u60C5"],rivals:"\u53C3\u8CFD\u8ECA\u8F1B",fail:"\u8F09\u5165\u4E2D\u65B7\u4E86\uFF0C\u9EDE\u9019\u88E1\u518D\u8A66\u4E00\u6B21",best:"\u6700\u5FEB\u55AE\u5708",none:"\u5C1A\u7121\u7D00\u9304",keys:"\u65B9\u5411\u9375\u6216 W A S D \u8F49\u5411\u8207\u52A0\u901F\uFF0C\u7A7A\u767D\u9375\u624B\u715E\u8ECA\u3002X \u5012\u8ECA\uFF0CC \u5207\u63DB\u8996\u89D2\uFF0CR \u56DE\u5230\u8DEF\u4E2D\u592E\uFF0CP \u66AB\u505C\u3002",photo:"\u4E0B\u8F09\u7167\u7247\u7ACB\u9762",photos:["\u81EA\u52D5","\u958B","\u95DC"],photoNote:"\u623F\u5C4B\u4E0A\u7684\u771F\u5BE6\u7167\u7247\uFF0C\u5728\u80CC\u666F\u4E0B\u8F09\uFF0C\u7D04 9 MB\u3002\u81EA\u52D5\uFF1A\u7DB2\u8DEF\u5920\u5FEB\u624D\u4E0B\u8F09\u3002",car:"\u4F60\u7684\u8ECA",steer:"\u8F49\u5411\u65B9\u5F0F",ctls:["\u5DE6\u53F3\u6309\u9375","\u65B9\u5411\u76E4","\u9640\u87BA\u5100"],touches:["\u5DE6\u624B\u8F49\u5411\uFF0C\u53F3\u624B\u6CB9\u9580\u8207\u715E\u8ECA\u3002\u6309 R \u5207\u63DB\u5012\u8ECA\u3002","\u5DE6\u624B\u8F49\u65B9\u5411\u76E4\uFF0C\u53F3\u624B\u6CB9\u9580\u8207\u715E\u8ECA\u3002\u6309 R \u5207\u63DB\u5012\u8ECA\u3002","\u628A\u624B\u6A5F\u7576\u65B9\u5411\u76E4\u5DE6\u53F3\u50BE\u659C\uFF0C\u53F3\u624B\u6CB9\u9580\u8207\u715E\u8ECA\u3002\u6309 R \u5207\u63DB\u5012\u8ECA\u3002\u5EFA\u8B70\u5148\u9396\u5B9A\u87A2\u5E55\u65CB\u8F49\u3002"],noTilt:"\u9019\u53F0\u88DD\u7F6E\u6C92\u6709\u50BE\u659C\u611F\u61C9\uFF0C\u6216\u6C92\u6709\u5141\u8A31\u4F7F\u7528\uFF0C\u5DF2\u6539\u56DE\u5DE6\u53F3\u6309\u9375\u3002",danger:"\u8CFD\u9053\u4E0A\u6703\u51FA\u73FE\u8DEF\u4EBA\u548C\u8173\u8E0F\u8ECA\uFF0C\u6BCF\u649E\u5230\u4E00\u6B21\u52A0 10 \u79D2\u3002",rev:"\u5012\u8ECA",lap:"\u5708\u6578",pos:"\u540D\u6B21",of:"\uFF0F",time:"\u6642\u9593",go:"\u51FA\u767C\uFF01",wrong:"\u65B9\u5411\u932F\u4E86",last:"\u6700\u5F8C\u4E00\u5708",newbest:"\u6700\u5FEB\u55AE\u5708",pause:"\u66AB\u505C",resume:"\u7E7C\u7E8C\u6BD4\u8CFD",again:"\u518D\u8DD1\u4E00\u6B21",menu:"\u56DE\u5230\u8D77\u9EDE",quit:"\u7D50\u675F\u6BD4\u8CFD",sound:"\u8072\u97F3",cam:"\u8996\u89D2",back:"\u56DE\u5230\u8DEF\u4E2D\u592E",left:"\u5DE6\u8F49",right:"\u53F3\u8F49",gas:"\u6CB9\u9580",brake:"\u715E\u8ECA",result:["\u51A0\u8ECD\uFF01{c} \u8D0F\u4E86\u3002","\u7B2C\u4E8C\u540D\u3002","\u7B2C\u4E09\u540D\u3002","\u7B2C\u56DB\u540D\uFF0C\u518D\u6311\u6230\u4E00\u6B21\u3002"],total:"\u7E3D\u6642\u9593",bestlap:"\u6700\u5FEB\u55AE\u5708",you:"\u4F60",src:"\u8CC7\u6599\u4F86\u6E90",imp:"\u7DB2\u7AD9\u8CC7\u8A0A\u8207\u96B1\u79C1",close:"\u95DC\u9589",km:"km/h",cars:{ostsee:["Ostsee 601","26 \u5339\u99AC\u529B\uFF0C\u8F15\u5DE7\u9748\u6D3B"],hanse:["Hanse 353","\u958B\u5F97\u7A69\uFF0C\u5F88\u5C11\u5931\u8AA4"],hafen:["Hafen-Bus","\u904E\u5F4E\u6162\uFF0C\u4F46\u5F88\u6703\u64CB\u8DEF"],moewe:["M\xF6we RS","\u901F\u5EA6\u6700\u5FEB\uFF0C\u4F46\u6703\u5931\u8AA4"],kogge:["Kogge 280","\u76F4\u7DDA\u5F88\u5F37\uFF0C\u8ECA\u8EAB\u91CD\u3001\u904E\u5F4E\u8F03\u6162"]},paint:["\u7D19\u838E\u8349\u767D","\u51B0\u6CB3\u85CD","\u6D77\u8C5A\u7070","\u6D77\u72F8\u68D5","\u5B63\u98A8\u9EC3","\u9999\u6AB3\u7C73"],credit:"Wismar\u3001Schwerin\u3001Rostock \u7684\u623F\u5C4B\u5E73\u9762\u3001\u9AD8\u5EA6\u8207\u5C4B\u9802\uFF1A\xA9 GeoBasis-DE/M-V 2026\uFF083D \u5EFA\u7BC9\u6A21\u578B LoD2\uFF0CCC BY 4.0\uFF09\uFF0C\u7D93\u904E\u4FEE\u6539\u3002Hamburg\u3001\u6240\u6709\u8857\u9053\u3001\u6C34\u57DF\u3001\u8857\u71C8\u8207\u7F3A\u5C11\u7684\u623F\u5C4B\uFF1A\xA9 OpenStreetMap \u8CA2\u737B\u8005\uFF08ODbL\uFF09\uFF0C\u7D93 Overture Maps Foundation \u53D6\u5F97\uFF1BHamburg \u8A31\u591A\u623F\u5C4B\u7684\u9AD8\u5EA6\u662F\u4F30\u8A08\u503C\u3002\u8ECA\u8F1B\u70BA\u81EA\u884C\u7E6A\u88FD\uFF0C\u6027\u80FD\u4F9D\u904A\u6232\u9700\u8981\u8ABF\u6574\u3002Wismar \u7684\u5916\u7246\u7167\u7247\uFF1A"},en:{title:"Cobble Racing Deluxe",start:"Start the race",loading:"Loading the course",gp:"Grand Prix",gpSub:"4 cities, one table",freeRace:"Free race",freeSub:"Pick any city",stagesT:"Stages",townsT:"Course",standings:"Standings",stageOf:"Race {n} of 4",placed:"Place {n}, {p} points",gpStart:"Race {n}: {c}",next:"On to {c}",newGp:"New Grand Prix",renew:"Start over",points:"Points",thisRace:"Race",quick:"fastest lap",gpNote:"10, 6, 4 and 2 points, plus 1 for the fastest lap. Whoever leads starts the next race from the back. Progress is kept in this browser.",final:"Final standings",classic:"To the classic edition",raceT:"Result",champ:["Grand Prix won by the {c}!","Second in the Grand Prix.","Third in the Grand Prix.","Fourth in the Grand Prix. Next time!"],tour:{wismar:"Wismar: once around the old town, from the market square along Dankwartstra\xDFe and L\xFCbsche Stra\xDFe and back.",schwerin:"Schwerin: from Alter Garten with a view of the castle, along the lake, through the old town, past the cathedral and the market.",rostock:"Rostock: from Neuer Markt up Kr\xF6peliner Stra\xDFe, around the Kr\xF6pelin Gate, along Lange Stra\xDFe and down to the harbour.",hamburg:"Hamburg: from the customs canal past the elevated railway to Baumwall, over Niederbaumbr\xFCcke towards the Elbphilharmonie and back through the warehouse district."},code:"en",name:"English",color:"Colour",laps:"Laps",level:"Rivals",levels:["easy","sporty","ruthless"],rivals:"On the grid",fail:"Loading was interrupted. Tap here to try again.",best:"Best lap",none:"none yet",keys:"Steer and accelerate with the arrow keys or W A S D. Handbrake: space. X reverse gear, C camera, R back to the road, P pause.",photo:"Load photo fa\xE7ades",photos:["Automatic","On","Off"],photoNote:"Real photos on the houses, loaded in the background, about 9 MB. Automatic loads them on a fast connection only.",car:"Your car",steer:"Steering",ctls:["Buttons","Wheel","Tilt"],touches:["Steer on the left, throttle and brake on the right. R switches to reverse.","Turn the wheel on the left, throttle and brake on the right. R switches to reverse.","Tilt the phone like a steering wheel, throttle and brake on the right. R switches to reverse. Best with screen rotation locked."],noTilt:"This device reports no tilt, or access was refused. Steering is back on buttons.",danger:"People and cyclists are on the course. Every collision costs 10 seconds.",rev:"Reverse gear",lap:"Lap",pos:"Place",of:"of",time:"Time",go:"GO!",wrong:"Wrong way",last:"Final lap",newbest:"Best lap",pause:"Paused",resume:"Keep racing",again:"Race again",menu:"Back to the start",quit:"End the race",sound:"Sound",cam:"Camera",back:"Back to the road",left:"Steer left",right:"Steer right",gas:"Throttle",brake:"Brake",result:["Victory for the {c}!","Second place.","Third place.","Fourth place. You can do better."],total:"Total",bestlap:"Best lap",you:"You",src:"Sources",imp:"Legal notice and privacy",close:"Close",km:"km/h",cars:{ostsee:["Ostsee 601","26 hp, light and nimble"],hanse:["Hanse 353","drives cleanly and steadily"],hafen:["Hafen-Bus","slow in bends, hard to pass"],moewe:["M\xF6we RS","the fastest, but makes mistakes"],kogge:["Kogge 280","strong on the straights, heavy in bends"]},paint:["Papyrus white","Glacier blue","Dolphin grey","Beaver brown","Monsoon yellow","Champagne beige"],credit:"Houses, heights and roofs in Wismar, Schwerin and Rostock: \xA9 GeoBasis-DE/M-V 2026 (3D building model LoD2, CC BY 4.0), changed. Hamburg, all streets, water, lamps and missing houses: \xA9 OpenStreetMap contributors (ODbL), through the Overture Maps Foundation; many house heights in Hamburg are estimates. Cars drawn for this game, performance adjusted for play. Fa\xE7ade photos in Wismar:"}};var ds=["wismar","schwerin","rostock","hamburg"],vp=[10,6,4,2],bu=[.55,.02,.015],Tu=[.9,.88,.82],yp=[.02,.11,.42],Xv=[.86,.55,.05],Jn={wismar:{wismar:!0,dir:"../data/",name:"Wismar",ring:"ALTSTADTRING",pen:[bu,Tu]},schwerin:{dir:"data/schwerin/",name:"Schwerin",ring:"SCHLOSSRING",pen:[yp,Xv]},rostock:{dir:"data/rostock/",name:"Rostock",ring:"HANSERING",pen:[yp,Tu,bu]},hamburg:{dir:"data/hamburg/",name:"Hamburg",ring:"SPEICHERSTADTRING",pen:[Tu,bu]}},Bu={wismar:{len:1566,d:"M92 27L92 28L92 29L92 31L91 32L91 33L89 33L88 33L87 34L87 35L87 37L86 38L86 39L85 40L85 41L84 42L83 44L83 45L82 46L81 47L81 48L80 49L79 50L79 51L78 52L77 53L76 54L76 56L75 57L74 58L74 59L73 60L72 61L72 62L71 63L70 64L70 65L69 66L68 68L68 69L67 70L66 71L66 72L65 73L64 74L63 75L62 76L62 77L61 78L61 79L60 80L59 82L59 83L58 84L57 85L57 86L56 87L55 87L54 87L53 86L52 85L50 85L49 84L48 83L47 82L46 82L45 81L44 80L43 79L42 79L41 78L40 77L39 77L37 76L36 76L35 75L34 75L33 74L32 74L30 73L29 72L29 71L28 70L28 69L27 68L27 67L26 66L25 65L24 64L23 63L22 62L21 61L20 60L20 59L19 58L18 57L17 56L16 55L16 54L15 53L14 52L13 51L13 50L12 49L11 48L11 47L10 46L9 44L9 43L8 42L8 41L8 40L9 39L11 39L12 38L13 38L14 38L16 38L17 37L18 37L20 37L21 37L22 36L23 36L25 36L26 35L26 34L25 33L25 32L25 30L25 29L24 28L24 26L24 25L25 24L26 24L28 24L29 23L30 23L31 23L33 23L34 23L35 22L36 22L38 22L39 21L40 21L41 21L43 20L44 20L45 20L46 19L48 19L49 18L50 18L51 17L52 17L54 16L55 16L56 16L57 15L59 15L60 15L61 15L62 15L64 15L65 14L66 14L67 14L69 14L70 14L71 14L73 14L74 13L75 13L76 13L78 13L79 13L80 13L82 13L83 13L84 13L85 13L87 13L88 13L89 14L90 15L91 16L91 17L91 18L92 19L92 21L92 22L92 23L92 25L92 26z"},schwerin:{len:1829,d:"M29 76L30 77L30 78L31 79L31 79L32 80L33 81L33 81L34 82L35 83L35 84L36 84L36 85L37 86L38 86L38 87L39 88L40 88L40 89L41 90L42 90L42 91L43 92L44 92L45 92L46 91L46 91L47 90L48 90L49 89L50 89L50 88L51 88L52 87L53 87L54 87L55 86L55 86L56 85L57 85L58 85L59 84L60 84L61 83L61 83L62 82L63 82L64 81L65 81L65 80L66 80L67 79L68 79L69 78L69 77L69 77L70 76L70 75L70 74L70 73L70 72L70 71L70 70L71 69L71 68L71 67L71 66L71 65L71 64L71 64L72 63L72 62L72 61L72 60L72 59L72 58L72 57L72 56L72 55L72 54L73 53L73 52L73 51L73 50L73 49L73 48L73 48L73 47L73 46L74 45L74 44L74 43L74 42L74 41L74 40L74 39L74 38L75 37L75 36L75 35L75 34L75 34L75 33L75 32L75 31L76 30L76 29L76 28L76 27L76 26L76 25L76 24L77 23L77 22L77 21L77 20L76 20L75 19L75 19L74 18L73 17L73 17L72 16L71 15L70 15L70 14L69 13L69 13L68 12L67 11L67 10L66 10L66 9L65 8L64 8L63 8L63 9L62 9L61 10L61 11L60 12L60 12L59 13L59 14L58 15L57 16L57 16L56 17L56 18L55 19L55 19L54 20L54 21L53 22L53 23L52 23L52 24L51 25L51 26L50 26L49 27L49 28L48 28L48 29L47 30L46 31L46 31L45 32L45 33L44 34L43 34L43 35L42 36L41 36L40 35L40 35L39 34L38 34L37 34L36 35L36 36L35 36L35 37L34 38L34 39L33 40L33 40L32 41L32 42L31 43L31 44L31 44L30 45L30 46L30 47L29 48L29 49L29 50L28 51L28 52L28 52L28 53L28 54L27 55L27 56L27 57L27 58L27 59L27 60L27 61L26 62L26 63L26 64L26 64L25 65L25 66L24 67L24 68L23 69L23 69L24 70L25 71L25 72L26 72L26 73L27 74L28 75L28 75L29 76z"},rostock:{len:2553,d:"M78 67L77 67L76 67L75 68L75 68L74 68L73 68L72 68L72 69L71 69L70 69L70 69L69 69L68 69L67 70L67 70L66 70L65 70L64 70L64 70L63 70L62 70L61 71L61 71L60 71L59 71L58 71L58 71L57 71L56 71L55 71L55 71L54 71L53 71L52 71L51 71L51 71L50 71L49 71L48 71L48 71L47 71L46 71L45 71L45 71L44 71L43 71L42 71L42 71L41 71L40 71L39 71L39 71L38 71L37 71L36 70L36 70L35 70L34 70L33 70L33 70L32 70L31 70L30 70L30 70L29 70L28 70L27 70L27 70L26 70L25 70L24 70L23 70L23 70L22 70L21 70L20 70L20 71L19 71L19 71L18 71L17 71L17 70L18 69L18 69L17 68L16 68L15 68L15 68L14 68L13 68L12 69L12 69L11 69L10 68L9 68L9 68L8 67L8 67L8 66L8 65L8 64L8 63L8 63L8 62L8 61L8 60L8 60L9 59L10 59L10 58L11 58L12 58L12 57L13 57L14 57L14 57L15 56L16 56L17 56L17 56L18 56L19 56L20 56L20 56L21 55L22 55L23 55L23 55L24 55L25 55L26 55L26 55L27 55L28 55L29 55L29 55L30 55L31 55L32 55L32 54L33 54L34 54L35 54L35 54L36 54L37 54L38 54L38 54L39 54L40 54L41 54L41 54L42 54L43 54L44 54L44 54L45 54L46 54L47 54L47 54L48 54L49 54L50 54L51 54L51 54L52 54L53 54L54 54L54 54L55 54L56 54L57 54L57 54L58 54L59 54L60 54L60 54L61 54L62 54L63 54L63 54L64 54L65 54L66 54L66 54L67 54L68 54L69 54L69 54L70 54L71 53L72 53L72 53L73 53L74 53L74 52L74 51L74 50L74 50L74 49L74 48L74 47L73 47L73 46L73 45L73 44L73 44L73 43L73 42L73 41L73 41L73 40L73 39L73 38L73 38L73 37L73 36L74 35L74 35L74 34L74 33L74 32L74 32L74 31L75 30L75 30L75 29L76 29L77 29L78 29L78 29L79 29L80 29L81 29L81 29L82 29L82 30L83 30L83 31L82 32L82 33L82 33L82 34L82 35L82 36L82 36L82 37L82 38L82 39L82 39L83 40L83 40L84 40L85 40L86 40L86 40L87 40L88 40L89 40L90 40L90 40L91 41L91 42L91 42L91 43L91 44L91 45L91 45L91 46L91 47L91 48L91 48L91 49L92 50L92 51L92 51L92 52L92 53L91 53L91 54L90 54L90 54L89 55L88 55L87 55L87 56L86 56L85 56L85 57L86 58L86 58L86 59L87 60L87 61L87 61L87 62L87 63L87 64L87 64L87 65L87 66L87 67L87 67L87 68L87 69L86 69L85 69L85 69L84 69L83 68L83 68L83 67L82 67L81 67L81 67L80 67L79 67L78 67z"},hamburg:{len:2284,d:"M48 52L48 51L47 51L46 51L46 51L45 51L44 51L44 51L43 51L42 51L42 51L41 51L40 51L40 51L39 51L38 51L37 51L37 51L36 51L35 51L35 51L34 51L33 51L33 50L32 50L31 50L31 50L30 50L29 50L29 50L28 50L27 50L27 49L26 49L25 49L25 49L24 49L23 48L23 48L22 48L22 48L21 48L20 47L20 47L19 47L18 47L18 47L17 47L17 48L17 48L16 49L16 49L15 50L15 50L14 51L14 51L13 51L12 52L12 52L11 53L11 53L10 53L10 54L9 54L8 55L8 55L8 56L8 56L9 57L9 57L9 58L10 59L10 59L11 60L11 60L11 61L12 61L12 62L13 63L13 63L14 63L15 63L15 62L16 62L17 62L17 62L18 62L19 62L19 62L20 62L21 62L21 62L22 62L23 62L23 62L24 62L25 62L25 62L26 61L27 61L27 61L28 61L29 61L29 61L30 61L31 61L31 61L32 61L33 61L34 60L34 60L35 60L35 60L36 60L37 59L37 59L38 59L39 59L39 59L40 59L41 59L41 59L42 58L43 58L43 58L44 58L45 58L46 58L46 58L47 58L47 59L48 59L49 59L49 59L50 59L51 58L51 58L52 58L53 58L53 58L54 58L55 58L55 58L56 58L57 58L57 58L58 58L59 58L60 58L60 58L61 58L62 58L62 58L63 58L64 58L64 58L65 58L66 58L66 58L67 58L68 58L68 58L69 58L70 58L70 58L71 57L72 57L72 57L73 57L74 57L74 57L75 57L76 57L76 57L77 57L78 57L79 57L79 56L80 56L81 56L81 56L82 56L83 56L83 56L84 56L85 56L85 55L86 55L86 55L87 55L88 54L88 54L89 54L89 53L90 53L91 53L91 52L92 52L92 51L92 51L92 50L92 49L92 49L91 48L91 47L91 47L91 46L91 45L91 45L91 44L91 43L91 43L91 42L90 41L90 41L90 40L90 39L90 39L90 38L89 37L89 37L88 38L88 38L87 38L86 39L86 39L85 39L85 40L84 40L83 40L83 40L82 41L81 41L81 41L80 42L80 42L79 42L79 43L78 43L77 44L77 44L76 44L76 45L75 45L75 45L74 46L73 46L73 47L72 47L72 47L71 48L71 48L70 49L70 49L69 49L68 50L68 50L67 51L67 51L66 51L66 52L65 52L64 52L64 52L63 53L62 53L62 53L61 53L60 52L60 52L59 52L58 52L58 52L57 52L56 52L56 52L55 52L54 52L53 52L53 52L52 52L51 52L51 52L50 52L49 52L49 52z"}};var Ve,Oi,Lu,fo,Ao,Du=[],Ep={hafen:32,hanse:42,moewe:50,kogge:30,ostsee:38},Mp={hafen:84,hanse:100,moewe:150,kogge:88,ostsee:112},Ks=!0,Ru=(i,e,t)=>{let n=Ve.createOscillator(),s=Ve.createGain();return n.type=i,s.gain.value=e,n.connect(s).connect(t),n.start(),n};function Ec(i){let e=Ve.createGain(),t=Ve.createBiquadFilter(),n=Ve.createWaveShaper();e.gain.value=0,t.type="bandpass",t.frequency.value=i?420:700,t.Q.value=.55;let s=new Float32Array(257);for(let l=0;l<257;l++)s[l]=Math.tanh((l/128-1)*2.6);n.curve=s;let r=[Ru("sawtooth",.5,n),Ru("square",.34,n),Ru("sawtooth",.2,n)],a=Ve.createGain(),o=Ve.createBufferSource();return o.buffer=Ao,o.loop=!0,a.gain.value=.1,o.connect(a).connect(n),o.start(),n.connect(t).connect(e).connect(Oi),(l,h)=>{let p=Ve.currentTime;r[0].frequency.setTargetAtTime(l,p,.03),r[1].frequency.setTargetAtTime(l/2,p,.03),r[2].frequency.setTargetAtTime(l*1.007*2,p,.03),t.frequency.setTargetAtTime(330+l*2.6,p,.05),e.gain.setTargetAtTime(h,p,.05)}}function Cp(){try{if(Ve){Ve.resume();return}Ve=new(window.AudioContext||window.webkitAudioContext),Oi=Ve.createGain(),Oi.gain.value=Ks?.55:0,Oi.connect(Ve.destination),Ao=Ve.createBuffer(1,Ve.sampleRate,Ve.sampleRate);let i=Ao.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;Lu=Ec(),Du=[Ec(),Ec(1),Ec()];let e=Ve.createBufferSource(),t=Ve.createBiquadFilter();fo=Ve.createGain(),fo.gain.value=0,e.buffer=Ao,e.loop=!0,t.type="bandpass",t.frequency.value=1500,t.Q.value=3,e.connect(t).connect(fo).connect(Oi),e.start()}catch(i){Ve=null,console.info("no sound",i.message)}}function Fu(i){Ks=i,Ve&&Oi.gain.setTargetAtTime(i?.55:0,Ve.currentTime,.03)}var Mc=[0,7.5,14,22,40],Sp=i=>{i=Math.abs(i);let e=1;for(;e<4&&i>Mc[e];)e++;let t=e>1?.52:.18;return t+(1-t)*Math.min(1,(i-Mc[e-1]*(e>1?1:0))/(Mc[e]-Mc[e-1]))};function Ip(i,e){Ve&&(Lu(Ep[i.k]+Sp(i.u)*Mp[i.k]*(.8+.2*i.gas)+i.gas*8,.16+.15*i.gas),fo.gain.setTargetAtTime(Math.min(.22,Math.max(0,i.slip-1.6)*.05),Ve.currentTime,.05),e.forEach((t,n)=>Du[n](Ep[t.c.k]+Sp(t.c.u)*Mp[t.c.k],.3/(1+(t.d/7)**2))))}function Sc(){if(!Ve)return;let i=Ve.currentTime;Lu(38,0),Du.forEach(e=>e(38,0)),fo.gain.setTargetAtTime(0,i,.05)}function Pu(i,e=.16,t=.25){if(!Ve)return;let n=Ve.createOscillator(),s=Ve.createGain(),r=Ve.currentTime;n.type="square",n.frequency.value=i,s.gain.setValueAtTime(t,r),s.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(s).connect(Oi),n.start(),n.stop(r+e)}function wp(){if(Ve)for(let i of[0,.13])for(let e of[2100,3180]){let t=Ve.createOscillator(),n=Ve.createGain(),s=Ve.currentTime+i;t.frequency.value=e,n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.14,s+.005),n.gain.exponentialRampToValueAtTime(.001,s+.3),t.connect(n).connect(Oi),t.start(s),t.stop(s+.32)}}function Uu(i){if(!Ve)return;let e=Ve.createBufferSource(),t=Ve.createBiquadFilter(),n=Ve.createGain(),s=Ve.currentTime;e.buffer=Ao,t.type="lowpass",t.frequency.value=320+i*40,n.gain.setValueAtTime(Math.min(.9,.15+i*.08),s),n.gain.exponentialRampToValueAtTime(.001,s+.22),e.connect(t).connect(n).connect(Oi),e.start(s,Math.random()*.5,.25)}var ne=i=>document.querySelector(i),Op=matchMedia("(pointer:coarse)").matches,sr=Op||matchMedia("(max-width:700px)").matches,Dc=matchMedia("(prefers-reduced-motion:reduce)").matches,Mt={get(i){try{return localStorage.getItem("deluxe-"+i)}catch{return null}},set(i,e){try{localStorage.setItem("deluxe-"+i,e)}catch{}}},Zt=(i,e,t)=>new O(i,t,-e),Vu=(new URLSearchParams(location.search).get("lang")||"").slice(0,2).toLowerCase(),nr=uo[Vu]?Vu:uo[Mt.get("lang")]?Mt.get("lang"):"de",Vi=3,hn="gp",Tn="wismar",zt=Jn.wismar,Et=0,$e=null,da=1,ys=1,Wt="ostsee",Hi="keys",Un=()=>uo[nr],Aa=["#e9e4d2","#9fc0cf","#8f9795","#74523c","#d79f2f","#cbb78f"],xa=["ostsee","hanse","hafen","moewe","kogge"],bp={ostsee:["#9fc0cf","#9fc0cf"],hanse:["#2c5f8c","#2c5f8c"],hafen:["#4f7d55","#e6e1cf"],moewe:["#c9231a","#c9231a"],kogge:["#59636b","#59636b"]},Zs={ostsee:[Aa[ys],Aa[ys]],hanse:["#2c5f8c","#2c5f8c"],hafen:["#4f7d55","#e6e1cf"],moewe:["#c9231a","#c9231a"]},Qp=ne("#c"),Kt=new Ac({canvas:Qp,antialias:!0,powerPreference:"high-performance"});Kt.toneMapping=Za;Kt.toneMappingExposure=.7;Kt.shadowMap.enabled=!0;Kt.shadowMap.type=Ds;Kt.shadowMap.autoUpdate=!1;var fa=Math.min(devicePixelRatio,sr?1.5:2),Pt=new Pr,ft=new sn(55,1,.2,2500);Pt.fog=new Da(12175826,.0016);var Gp=new O(-.5,.56,.66).normalize(),wn=new ja(16772299,3.4);wn.castShadow=!0;wn.shadow.mapSize.setScalar(sr?1536:2560);Object.assign(wn.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:10,far:420});wn.shadow.bias=-4e-4;wn.shadow.normalBias=.07;Pt.add(wn,wn.target,new Ya(16772304,9075304,1.5));var Ju=new ra;Ju.scale.setScalar(2e3);Pt.add(Ju);var ya=Ju.material.uniforms;ya.turbidity.value=2.2;ya.rayleigh.value=1.1;ya.mieCoefficient.value=.003;ya.mieDirectionalG.value=.8;ya.sunPosition.value.copy(Gp);{let i=new ia(Kt),e=new Pr,t=new ra;t.scale.setScalar(1e3),t.material.uniforms=ya,e.add(t);let n=new it(new Ha(900,24).rotateX(-Math.PI/2),new ai({color:7826012}));n.position.y=-4,e.add(n),Pt.environment=i.fromScene(e,0,1,2e3).texture,Pt.environmentIntensity=.45,i.dispose()}var Fn=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t},kp=Math.min(sr?4:8,Kt.capabilities.getMaxAnisotropy()),Jv=new qa,$s=0,bo=!1,ju=11e5,Vp=sr?"x-kit-s":"x-kit",Nn=i=>`../data/${i}.json`,Js=i=>zt.dir+i+".json",Hp=["cobble","sett","paver","slab"],pa=new Set,xn={n:0,t:0,b:0,ms:0},Hu=i=>{let e=performance.now();xn.n&&(xn.ms+=e-xn.t),xn.t=e,xn.n+=i,xn.b>6e6&&(xn.b/=2,xn.ms/=2)},zp=()=>(Hu(0),xn.b<3e5?1/0:xn.b/xn.ms*1e3),Wp=(i,e)=>Promise.race([i,new Promise((t,n)=>setTimeout(()=>n(Error("slow")),e))]),Zu=["cobble-files","cobble-deluxe"].map(async i=>{try{return await Wp(caches.open(i),1500)}catch{return null}}),Kp=i=>Zu[i.startsWith("../")?0:1],$u=i=>`./${i}?v=${ho[i]?.[0]||0}`,Nu=performance.now(),jv=12e3,zu=new Set,Wu=()=>Error("stale"),Hc=async(i,e)=>{let t=$u(i),n=await Kp(i);if(n)try{let a=await Wp(n.match(t),3e3);if(a){let o=await a.blob();return pa.has(i)&&($s+=o.size,pi()),o}}catch{}let s=pa.has(i)&&!e,r={town:i.startsWith(zt.dir)&&!jp.has(i),dead:!1};zu.add(r);try{for(let a=0;;a++){let o=0;if(r.dead)throw Wu();Hu(1);let l=r.stop=new AbortController;Nu=performance.now();let h=setInterval(()=>{performance.now()-Nu>jv&&l.abort()},1e3);try{let p=await fetch(t,{signal:l.signal});if(!p.ok)throw Error(i+" "+p.status);let A;if(p.body?.getReader){let d=[],c=p.body.getReader();for(;;){let{done:f,value:m}=await c.read();if(f)break;d.push(m),o+=m.length,xn.b+=m.length,Nu=performance.now(),s&&($s+=m.length,pi())}A=new Blob(d,{type:p.headers.get("content-type")||""})}else A=await p.blob(),o=A.size,xn.b+=o,s&&($s+=o,pi());return n&&n.put(t,new Response(A)).catch(()=>{}),A}catch(p){if(r.dead)throw Wu();if(s&&($s-=o,pi()),a>3)throw p;await new Promise(A=>setTimeout(A,700*(a+1)))}finally{clearInterval(h),Hu(-1)}}}finally{zu.delete(r)}},Zv=async()=>{let i=await Zu[1];if(i)try{let e=new Set(Object.keys(ho).filter(t=>!t.startsWith("../")).map(t=>new URL($u(t),location.href).href));for(let t of await i.keys())e.has(t.url)||await i.delete(t)}catch{}},Zn=async i=>{let e=JSON.parse(await(await Hc(i)).text());return e.z?qp(e.z):e},qp=async i=>{let e=Fn(i);return typeof DecompressionStream=="function"?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).json():JSON.parse(new TextDecoder().decode(hp(e)))},er=new di;er.setWorkerLimit(sr?1:2).detectSupport(Kt);er.workerConfig.bptcSupported=!1;var ga=null,Fc,Xp=new Promise((i,e)=>Fc=t=>{ga=t,e(t)});Xp.catch(()=>{});{let i=async()=>{let[e,t]=await Promise.all([Hc("../lib/basis_transcoder.js").then(l=>l.text()),Zn(Nn("basis"))]),n=di,s=n.BasisWorker.toString(),r=["let _EngineFormat="+JSON.stringify(n.EngineFormat),"let _EngineType="+JSON.stringify(n.EngineType),"let _TranscoderFormat="+JSON.stringify(n.TranscoderFormat),"let _BasisFormat="+JSON.stringify(n.BasisFormat),e,s.slice(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`),a=URL.createObjectURL(new Blob([r],{type:"text/javascript"})),o=Fn(t).buffer;er.workerPool.setWorkerCreator(()=>{let l=new Worker(a),h=o.slice(0);return l.onerror=p=>Fc(Error(p.message||"decoder")),l.postMessage({type:"init",config:er.workerConfig,transcoderBinary:h},[h]),l})};er.init=()=>er.transcoderPending??=i().catch(e=>{throw Fc(e),e})}var Yp=async i=>{let e=URL.createObjectURL(await Hc(`../tex/${i}.jpg`));try{return await Jv.loadAsync(e)}finally{URL.revokeObjectURL(e)}},To=(i,e,t)=>(i.anisotropy=kp,i.colorSpace=t?bt:an,e&&(i.wrapS=i.wrapT=es),i.needsUpdate=!0,i),ef=async i=>{if(ga)throw ga;try{return await Promise.race([Xp,new Promise((e,t)=>{setTimeout(()=>t(Error("timeout")),2e4),er.parse(Fn(i).buffer,e,t)})])}catch(e){throw Fc(e),e}},go=async(i,e,t=!0)=>{if(ga)throw ga;return To(await ef((await Zn(Nn("x-"+i))).b),e,t)},bc=async(i,e,t=!0)=>{let n=await Yp(i);return n.flipY=!1,To(n,e,t)},$v=async()=>{let{l:i}=await Zn(Nn(Vp)),e=await Promise.all(i.map(ef)),t=e[0],n=t.mipmaps.map((r,a)=>{let o=new Uint8Array(r.data.byteLength*e.length);return e.forEach((l,h)=>{let p=l.mipmaps[a].data;o.set(new Uint8Array(p.buffer,p.byteOffset,p.byteLength),h*r.data.byteLength)}),{data:o,width:r.width,height:r.height}}),s=new Rs(n,n[0].width,n[0].height,e.length,t.format,t.type);return s.minFilter=mn,s.magFilter=_t,To(s,1,1),s.onUpdate=()=>{s.mipmaps.forEach(r=>r.data=null),s.onUpdate=null},s},eE=async(i,e)=>{let t=await Yp(i),n=document.createElement("canvas");n.width=512,n.height=e*512;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(t.image,0,0);let r=new Bs(new Uint8Array(s.getImageData(0,0,512,e*512).data.buffer),512,512,e);return r.format=It,r.generateMipmaps=!0,r.minFilter=mn,r.magFilter=_t,To(r,1,1),n.width=0,r};function Jp(i){let e=new vt,t=new Uint16Array(Fn(i.p).buffer);e.setAttribute("position",new ht(t,4,!0)),i.c&&(e.setAttribute("uv",new Ua(new Uint16Array(Fn(i.u).buffer),2)),e.setAttribute("cc",new ht(Fn(i.c),4,!0))),i.r&&e.setAttribute("normal",new ht(new Int8Array(Fn(i.r).buffer),4,!0));let n=Fn(i.i).buffer;return e.setIndex(new ht(i.n<65536?new Uint16Array(n):new Uint32Array(n),1)),e}var Qi=(i,e,t=!0)=>{let n=new it(Jp(i),e);return n.position.copy(Zt(...i.o)),n.rotation.x=-Math.PI/2,n.scale.setScalar(i.s*65535),n.updateMatrixWorld(),n.matrixAutoUpdate=!1,n.castShadow=t,n.receiveShadow=!0,yn.add(n),n},Tp=(i,e)=>{let t=i.geometry.index.count;i.onBeforeShadow=()=>i.geometry.setDrawRange(0,Math.floor(t*e/3)*3),i.onAfterShadow=()=>i.geometry.setDrawRange(0,1/0)},yn=new pn,Bt,ve,He,gi={},bn=!0,ua,Tc,Pc,Mo,Uc,mo={},_o=new Set,zc=[],So={h:new Set,f:new Set},Nc=[],Ou=(i,e,t)=>{let n=i.geometry.attributes.position.array,s=i.geometry.index.array,r=0;for(let a=0;a<e.length;a+=3)t(n[e[a]*4+3])||(s[r]=e[a],s[r+1]=e[a+1],s[r+2]=e[a+2],r+=3);i.geometry.setDrawRange(0,r),i.geometry.index.needsUpdate=!0},Ku=(i,e)=>(mo[e]=i.geometry.index.array.slice(),i.geometry.index.setUsage(zh),i);function gs(){if(Mo){let i=gs.of??=new Map(Bt.alt.of.map(e=>[e[0],e]));Ou(Mo,mo.a,e=>{let t=i.get(e);return!t||So.f.has(t[1])||!_o.has(t[2])})}Pc&&Ou(Pc,mo.l,i=>So.h.has(i)||!_o.has(Bt.houses[i].t)),Ou(Uc,mo.m,i=>_o.has(i)),Kt.shadowMap.needsUpdate=bn=!0}function pi(){if(rr)return;if(bo){ne("#start i").style.transform="scaleX(1)",ne("#start span").textContent=Un().fail;return}let i=ju;for(let t of pa)i+=ho[t]?.[1]||0;let e=Math.min(.99,pi.k=Math.max(pi.k||0,$s/i));ne("#start i").style.transform=`scaleX(${1-e})`,ne("#start span").textContent=`${Un().loading} ${Math.round(e*100)} %`}var rr=!1,Bc=null,jp=new Set([Nn("cars"),Nn("basis"),"../lib/basis_transcoder.js",Nn(Vp)]),tE=async i=>{let e=Et;for(;;)try{return e!==Et?void 0:await i()}catch(t){if(e!==Et)return;console.info("again",t.message),await new Promise(n=>setTimeout(n,6e3))}},qu=async(i,e,t)=>{let n=[...i],s=Et;await Promise.all(Array.from({length:e},async()=>{for(;n.length&&s===Et;)await t(n.shift())}))},Bp=(i,e,t=0)=>{let n=new bi(new Uint8Array(i),1,1);return n.colorSpace=e,n.channel=t,n.wrapS=n.wrapT=es,n.needsUpdate=!0,n};function nE(){Et++;for(let e of zu)e.town&&(e.dead=!0,e.stop?.abort());Pt.remove(yn);let i=new Set;yn.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.dispose?.()),e.material&&e.material!==ua&&e.material!==Tc&&i.add(e.material)});for(let e of i){for(let t of["map","normalMap","aoMap","bumpMap"])e[t]?.dispose();e.dispose()}for(let e of ma)Pt.remove(e),wu(e);ma=[],yn=new pn,Pt.add(yn),zc.length=Nc.length=0,_o.clear(),So.h.clear(),So.f.clear(),yo.clear(),mo={},gs.of=Bt=ve=He=Pc=Mo=Uc=Xu=Xc=null;for(let e in gi)gi[e].g.visible=!1;xs&&(xs.count=0),_s&&(_s.count=0),rr=bo=!1,window.__ready=window.__town=window.__all=!1,$s=0,ju=zt.wismar?11e5:7e5,pi.k=0}async function Zp(i){if(i===Tn&&(rr||xo===i))return;Tn=i,zt=Jn[i],xo=i,nE();let e=Et;iE(),pa=new Set([Js("world"),Js("track"),...Bc?[]:jp,...zt.wismar?Hp.map(t=>Nn("x-"+t)):[]]),pi(),ne("#start").disabled=!0;try{await rE(e)}catch(t){if(e!==Et)return;console.error(t),bo=!0,xo=null,pi(),ne("#start").disabled=!1}}var xo=null,Rp=null,Lp=null,iE=()=>{let i=ne("#still");i.hidden=!1,i.classList.remove("off"),i.src=`./tex/${Tn}.jpg`},sE=async i=>{if(!await Kp(Jn[i].dir)||Jn[i].wismar||navigator.connection?.saveData)return;let t=Et;try{for(let n of Object.keys(ho).filter(s=>s.startsWith(Jn[i].dir))){if(t!==Et)return;await Hc(n,!0)}}catch{}};async function rE(i){let e=()=>{if(i!==Et)throw Wu()};Bc??=Promise.all([Zn(Nn("cars")),$v().catch(()=>eE("kit",31))]).then(([u,v])=>{oE(u),dp(v),ua=Iu(!0),Tc=Iu(!1)}).catch(u=>{throw Bc=null,u});let[t,n,,...s]=await Promise.all([Zn(Js("world")),Zn(Js("track")),Bc,...zt.wismar?Hp.map(u=>go(u,1).catch(()=>bc(u,1))):[]]);e(),Bt=t,ve=Ap(n),xs.count=4,_s.count=16;let r=(u,v)=>Math.hypot(Math.max(v[0]-u[0],0,u[0]-v[3]),Math.max(v[1]-u[1],0,u[1]-v[4])),a=Bt.tiles.map(u=>{let v=9999;for(let y=0;y<ve.n&&v===9999;y++)r(ve.p[y],u.b)<70&&(v=y*ve.step);let C=r(ve.p[0],u.b);return{q:u,first:v<=250||C<120,key:v===9999?v+C:v}}).sort((u,v)=>u.key-v.key);for(let u of a)u.first&&pa.add(Js(u.q.k));ju=0;let o=async u=>{let v=await Zn(Js(u.k));if(i!==Et)return;let C=Qi(v,ua);if(zc.push({m:C,far:v.far,box:new Ln().setFromPoints([Zt(...u.b.slice(0,3)),Zt(...u.b.slice(3))])}),v.sh!==void 0){let y=C.geometry;C.castShadow=v.sh>0;let E;C.onBeforeShadow=()=>{E=y.drawRange.count,y.drawRange.count=v.sh},C.onAfterShadow=()=>y.drawRange.count=E}_o.add(u.i),Uc&&gs()},l={};zt.wismar&&(Rp??=Bp([128,128,255,255],an),Lp??=Bp([255,255,255,255],an,1));let h=qu(a.filter(u=>u.first),4,u=>o(u.q));h.catch(()=>{}),zt.wismar&&Object.entries({cobble:4.4,sett:4.2,paver:3.4,slab:3.2}).forEach(([u,v],C)=>{let y=s[C],E=Bt.ground[u],S=l[u]=Qi(E,new Ft({map:y,normalMap:Rp,normalScale:new ke(1.1,-1.1),aoMap:Lp,aoMapIntensity:1.15,roughness:u==="paver"?.85:.72,color:14078150,flatShading:!0}),!1),w=S.geometry.attributes.position.array,_=new Float32Array(E.n*2),I=new Float32Array(E.n*2);for(let T=0;T<E.n;T++){let D=w[T*4]*E.s+E.o[0],R=w[T*4+1]*E.s+E.o[1];_[T*2]=D/v,_[T*2+1]=R/v,I[T*2]=(D+165)/280,I[T*2+1]=(R+125)/417}S.geometry.setAttribute("uv",new ht(_,2)),S.geometry.setAttribute("uv1",new ht(I,2))}),Qi(Bt.far,ua,!1),Uc=Ku(Qi(Bt.mass,ua,!1),"m"),Bt.marien&&Qi(Bt.marien,ua);let p=Bt.lite,A=new tt,d=new rn,c=new O(0,1,0),f=new rn().setFromAxisAngle(new O(1,0,0),-Math.PI/2),m=(u,v)=>u.flatMap(C=>{let y=ve.find(C[0],C[1],0,ve.n>>1),E=v==="umb"?2.1:v==="tree"?1:.55,S=y.l+E,w=-y.r-E;if(y.lat>=S||y.lat<=w)return[C];if(v!=="lamp"&&v!=="flamp")return[];let _=(y.lat>0||-y.lat<y.r*.2?S:w)-y.lat;return[[C[0]-y.ey*_,C[1]+y.ex*_,...C.slice(2)]]});for(let[u,v]of Object.entries(Bt.inst||{})){let C=v.g,y=m(v.at,u),E=new oi(Jp(C),Tc,y.length),S=new tt().compose(Zt(...C.o),f,new O().setScalar(C.s*65535));y.forEach(([w,_,I,T,D],R)=>E.setMatrixAt(R,A.compose(Zt(w,_,I),d.setFromAxisAngle(c,T),new O().setScalar(D)).multiply(S))),Tp(E,u==="tree"?.2:.45),E.castShadow=u!=="pot",E.receiveShadow=!0,E.computeBoundingSphere(),yn.add(E),Nc.push([E,y.map(w=>Zt(w[0],w[1],w[2])),{pot:45,umb:110,flamp:90}[u]||160])}Bt.ground=Bt.far=Bt.mass=Bt.marien=Bt.lite=Bt.inst=null,gs(),nf(),Lo(),ar(),Fo(),await h,e(),gs(),Kt.render(Pt,ft),ne("#still").classList.add("off"),ku.on||(ku.on=1,ku()),rr=!0,xo=null,ne("#start").disabled=!1,ne("#start i").style.transform="scaleX(0)",mi(),window.__ready=!0;let g=[zt.wismar&&(async()=>{let u=await Zn(Js("fountain"));if(i!==Et)return;let v=Qi(u,Tc);Tp(v,.3),Nc.push([v,[Zt(4,0,0)],140]),Kt.shadowMap.needsUpdate=bn=!0}),...a.filter(u=>!u.first).map(u=>()=>o(u.q)),...zt.wismar?[async()=>{let u=await go("lite").catch(()=>bc("lite"));if(i!==Et)return u.dispose();Pc=Ku(Qi(p,yc(u,-1)),"l"),gs()},...Object.keys(l).map(u=>async()=>{let v=await bc(u+"_n",1,!1);if(i!==Et)return v.dispose();l[u].material.normalMap=v,bn=!0}),async()=>{let u=await go("ao",0,!1).catch(()=>null);if(u){if(i!==Et)return u.dispose();u.channel=1;for(let v in l)l[v].material.aoMap=u;bn=!0}}]:[]].filter(Boolean);await qu(g,3,tE),i===Et&&(window.__town=!0,Zv(),await eg(),i===Et&&(window.__all=!0))}var Co="auto",Xu=null,yo=new Set,$p=()=>{if(Co!=="auto")return Co==="on";let i=navigator.connection;return!i?.saveData&&!/2g|3g/.test(i?.effectiveType||"")&&zp()>45e4},aE=async i=>{let e=await Zu[0];if(!e)return!1;try{for(let t of i)if(!await e.match($u(Nn(t))))return!1;return!0}catch{return!1}},eg=()=>zt.wismar?Xu??=(async()=>{let i=Et,e=async n=>i===Et&&!ga&&($p()||await aE(n)),t=n=>Math.hypot(n[0]-ve.p[0][0],n[1]-ve.p[0][1]);if(!Mo&&await e(["alt","x-alite"]))try{let[n,s]=await Promise.all([Zn(Nn("alt")),go("alite").catch(()=>bc("alite"))]);if(i!==Et)return s.dispose();Mo=Ku(Qi(n,yc(s,3)),"a"),gs()}catch(n){console.info("fronts",n.message)}await qu([...Bt.houses.map((n,s)=>({h:n,i:s,k:"h",d:t(n.c)})).filter(n=>n.h.d<60),...Bt.alt.use.map((n,s)=>({n,k:"f",d:t(Bt.alt.c[s])}))].sort((n,s)=>n.d-s.d),2,async n=>{let s=n.k+(n.k==="f"?n.n:n.i);if(!(yo.has(s)||!await e(n.k==="f"?["f"+n.n]:["h-"+n.h.k,"x-h-"+n.h.src]))){yo.add(s);try{let r,a;if(n.k==="f"){let o=await Zn(Nn("f"+n.n));if([r,a]=await Promise.all([qp(o.g),ef(o.t.b)]),To(a,0,!0),s!==Et)return a.dispose()}else[r,a]=await Promise.all([Zn(Nn("h-"+n.h.k)),go("h-"+n.h.src)]);if(s!==Et)return a.dispose();Qi(r,yc(a,3)),So[n.k].add(n.k==="f"?n.n:n.i),gs()}catch(r){yo.delete(s),console.info(n.k,r.message)}}}),i===Et&&(Xu=null)})():Promise.resolve(),_s,xs,Pn,ir={};function oE(i){let e=(o,l=1)=>{let h=new vt,p=new Int16Array(Fn(o.p).buffer),A=new Int8Array(Fn(o.n).buffer),d=new Float32Array(p.length),c=new Float32Array(p.length);for(let f=0;f<p.length;f+=3)d[f]=p[f]/1e4,d[f+1]=p[f+2]/1e4,d[f+2]=-p[f+1]/1e4,c[f]=A[f]/127,c[f+1]=A[f+2]/127,c[f+2]=-A[f+1]/127;return h.setAttribute("position",new ht(d,3)),h.setAttribute("normal",new ht(c,3)),h.setAttribute("uv",new ht(new Float32Array(p.length/3*2),2)),h.setAttribute("cc",new ht(Fn(o.c),4,!0)),h.setIndex(new ht(new Uint16Array(Fn(o.i).buffer),1)),h},t=o=>{let l={uP:{value:new Pe},uR:{value:new Pe},uB:{value:0}};return ir[o]=l,xc(new Ft({side:Ut}),"car",h=>(`uniform vec3 uP,uR;uniform float uB;
`+h).replace("#include <color_fragment>","int mt=int(vC.a*255.+.5); vec3 cv=vC.rgb*vC.rgb; diffuseColor.rgb=mt==0?cv*uP:mt==6?cv*uR:cv;").replace("#include <roughnessmap_fragment>","float roughnessFactor=mt==0||mt==6?.30:mt==1?.8:mt==2?.05:mt==3?.24:.25;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mt==3?.9:0.;").replace("#include <emissivemap_fragment>","if(mt==5)totalEmissiveRadiance+=vec3(.9,.03,.01)*(.12+uB*1.6);"),l)};for(let o of xa){let l=new pn,h=new it(e(i[o]),t(o));l.rotation.order=h.rotation.order="YZX",l.add(h),l.visible=!1,Pt.add(l),gi[o]={g:l,b:h,ax:i[o].ax,R:i[o].R,W:i[o].W,L:i[o].L,H:i[o].H,spin:0,st:0,pitch:0,roll:0}}_s=new oi(e(i.wheel),t("wheel"),16),_s.frustumCulled=!1,Pt.add(_s),Bo();let n=(o,l)=>{let h=document.createElement("canvas");h.width=h.height=64;let p=h.getContext("2d"),A=p.createRadialGradient(32,32,2,32,32,32);return A.addColorStop(0,o),A.addColorStop(.55,l),A.addColorStop(1,"#0000"),p.fillStyle=A,p.fillRect(0,0,64,64),new Nr(h)};xs=new oi(new is(1,1).rotateX(-Math.PI/2),new ai({map:n("#000d","#000a"),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),4),xs.frustumCulled=!1,Pt.add(xs);let s=70,r=new vt;r.setAttribute("position",new ht(new Float32Array(s*3).fill(-999),3)),r.setAttribute("a",new ht(new Float32Array(s*2),2));let a=new Yt({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec2 a;varying float v;uniform float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=a.y;gl_Position=projectionMatrix*p;gl_PointSize=min(160.,a.x*h/-p.z);}",fragmentShader:"varying float v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.77,.86,v*smoothstep(1.,.0,d));}"});Pn=new Qa(r,a),Pn.frustumCulled=!1,Pn.userData={i:0,v:Array.from({length:s},()=>({life:0}))},Pt.add(Pn)}var Bo=()=>{for(let i of xa)Zs[i]=i===Wt?[Aa[ys],i==="hafen"?bp.hafen[1]:Aa[ys]]:bp[i];for(let i in Zs)ir[i].uP.value.set(Zs[i][0]),ir[i].uR.value.set(Zs[i][1]);bn=!0},Dp=(i,e,t,n,s)=>{let r=Pn.userData,a=r.v[r.i=(r.i+1)%r.v.length];Object.assign(a,{x:i,y:e,z:t,s:n,a:s,life:1,dx:(Math.random()-.5)*.5,dz:(Math.random()-.5)*.5})},ps=new tt,Qu=new tt,Oc=new Wn,vo=new rn,Rc=new O,Ai=new O;function tf(i){let e=He.you;He.things.forEach((t,n)=>{let s=ma[n];s.visible=Math.abs(t.x-e.x)+Math.abs(t.y-e.y)<170,s.visible&&xp(s,t,ve.hgt({lat:t.lat,l:ve.l[t.i],r:ve.r[t.i],i:t.i,u:t.u}),He.t,i,Dc)}),He.cars.forEach((t,n)=>{let s=gi[t.k],r=ve.hgt(t.p),a=Math.cos(t.h),o=Math.sin(t.h),l=(m,g)=>ve.hgt(ve.find(t.x+a*m-o*g,t.y+o*m+a*g,t.p.i,3)),h=l(1.1,0),p=l(-1.1,0),A=l(0,.65),d=l(0,-.65),c=Gt!=="menu"||t.you;s.g.visible=c,s.g.position.copy(Zt(t.x,t.y,(h+p)/2*.5+r*.5)),s.g.rotation.set(Math.atan2(d-A,1.3),t.h,Math.atan2(h-p,2.2));let f=Math.min(1,i*7);s.pitch+=((t.acl||0)*.0042-s.pitch)*f,s.roll+=(t.w*t.u*.0062-s.roll)*f,s.b.rotation.set(s.roll,0,s.pitch),s.b.position.y=He.going&&!vs?Math.sin(He.t*61+n)*.002:0,s.b.visible=!(Gi===1&&t.you&&Gt==="race"),s.st+=(t.steer*.5-s.st)*Math.min(1,i*12),s.spin-=t.u*i/s.R,ir[t.k].uB.value=t.stop>.1?1:0,s.g.updateMatrixWorld();for(let m=0;m<4;m++){let g=m<2,u=m%2?-1:1;Oc.set(0,(u<0?Math.PI:0)+(g?s.st:0),0,"YXZ"),vo.setFromEuler(Oc),ps.compose(Ai.set(s.ax[g?0:1],s.R,-u*(s.W/2-.085)),vo,Rc.setScalar(c?s.R:0)),ps.multiply(Qu.makeRotationZ(s.spin*u)),_s.setMatrixAt(n*4+m,Qu.multiplyMatrices(s.g.matrixWorld,ps))}ps.makeScale(c?s.L*1.22:0,1,c?s.W*1.42:0).setPosition(0,.03,0),xs.setMatrixAt(n,Qu.multiplyMatrices(s.g.matrixWorld,ps))}),_s.instanceMatrix.needsUpdate=xs.instanceMatrix.needsUpdate=!0}function tg(i){let e=Pn.userData,t=Pn.geometry.attributes.position.array,n=Pn.geometry.attributes.a.array;e.v.forEach((s,r)=>{s.life>0&&(s.life-=i*1.15,s.y+=i*.55,s.x+=s.dx*i,s.z+=s.dz*i,s.s+=i*.9),t[r*3]=s.x||0,t[r*3+1]=s.life>0?s.y:-999,t[r*3+2]=s.z||0,n[r*2]=s.s||0,n[r*2+1]=Math.max(0,s.life)*(s.a||0)}),Pn.geometry.attributes.position.needsUpdate=Pn.geometry.attributes.a.needsUpdate=!0}var ng={uT:{value:0}};function nf(){let i=ve.n,e=(f,m,g)=>{let u=document.createElement("canvas");u.width=f,u.height=m,g(u.getContext("2d"));let v=new Nr(u);return v.colorSpace=bt,v.anisotropy=kp,v},t=(f=>()=>(f=f*16807%2147483647,f/2147483647))(4711),n=(f,m,g=0)=>{f=ve.md(f);let u=m>0?ve.l[f]:ve.r[f];return Zt(ve.p[f][0]-ve.ty[f]*m*(u+g),ve.p[f][1]+ve.tx[f]*m*(u+g),ve.z[f][m>0?4:0])},s=f=>{let m=ve.md(f-2),g=ve.md(f+2);return Math.asin(hi.clamp(ve.tx[m]*ve.ty[g]-ve.ty[m]*ve.tx[g],-1,1))/(4*ve.step)},r=(f,m,g,u,v=!0)=>{let C=new vt;C.setAttribute("position",new Ye(f,3)),C.setAttribute("uv",new Ye(m,2)),C.setIndex(g),C.computeVertexNormals();let y=new it(C,u);return y.castShadow=v,y.receiveShadow=!0,yn.add(y),y},a=(f,m,g,u,v,C,y,E,S)=>{let w=f.length/3;for(let _ of[u,v,C,y])f.push(_.x,_.y,_.z);m.push(E,0,S,0,S,1,E,1),g.push(w,w+1,w+2,w,w+2,w+3)},o=f=>new O(0,f,0),l=[],h=[],p=[],A=[],d=[],c=(f,m)=>(m>0?ve.bl:ve.br)[ve.md(f)];for(let f of[1,-1])for(let m=0;m<i;m++){let g=[-2,0,2].some(y=>s(m+y)*f<-.045)&&c(m,f);if(!c(m,f)&&!c(m+1,f))continue;let u=n(m,f,.06),v=n(m+1,f,.06);if(g){let y=u.distanceTo(v),E=Math.max(1,Math.round(y/1.02));for(let S=0;S<E;S++)for(let w=0;w<2;w++){let _=u.clone().lerp(v,(S+.5+(w?.3*(t()-.5):0))/E);A.push([_.x,_.y+.22+w*.44,_.z,Math.atan2(-(v.z-u.z),v.x-u.x)+(t()-.5)*.14,.97+t()*.06])}}else{let y=m%12/12;a(l,h,p,...f>0?[u,v]:[v,u],...(f>0?[v,u]:[u,v]).map(E=>E.clone().add(o(.92))),f>0?y:1-y-1/12,f>0?y+1/12:1-y)}let C=m<46||m>i-40||Math.abs(s(m))>.03;for(let y=C?2:1;y--;)if(c(m,f)&&t()<(C?.7:.1)*(sr?.6:1)){let E=n(m,f,.6+t()*.5+y*.7);d.push([E.x,E.y,E.z,Math.atan2(ve.ty[m],ve.tx[m])+(f>0?-Math.PI/2:Math.PI/2)+(t()-.5)*.7,.9+t()*.18])}}r(l,h,p,new Ft({side:Ut,roughness:.7,map:e(2048,80,f=>{for(let m=0;m<12;m++)f.fillStyle=m%2?"#f3efe6":"#c4261d",f.fillRect(m*2048/12,0,2048/12+1,80);f.font='800 52px "Barlow Condensed",sans-serif',f.textAlign="center",f.textBaseline="middle",[zt.name.toUpperCase(),"","COBBLE RACING DELUXE","",zt.ring,""].forEach((m,g)=>{m&&(f.fillStyle=g===2?"#f3efe6":"#fff",f.fillText(m,(g*2+.5)*2048/12,42,2048/12-14))})})}));{let f=new oi(new fn(1,.44,.5),new Ft({roughness:.95,map:e(256,128,m=>{m.fillStyle="#c9a452",m.fillRect(0,0,256,128);for(let g=0;g<1500;g++){m.strokeStyle=["#e6c77c","#a98437","#d8b564","#8f6e2c"][g&3],m.globalAlpha=.6;let u=t()*256,v=t()*128;m.beginPath(),m.moveTo(u,v),m.lineTo(u+t()*26-8,v+t()*6-3),m.stroke()}m.globalAlpha=1,m.fillStyle="#8f3d23",m.fillRect(66,0,5,128),m.fillRect(184,0,5,128)})}),A.length);A.forEach((m,g)=>f.setMatrixAt(g,ps.compose(Ai.set(m[0],m[1],m[2]),vo.setFromEuler(Oc.set(0,m[3],0)),Rc.setScalar(m[4])))),f.castShadow=f.receiveShadow=!0,f.computeBoundingSphere(),yn.add(f)}{let f=[],m=[],g=[],u=-99;for(let v=0;v<i;v++){let C=s(v);if(Math.abs(C)<.05||v-u<14)continue;let y=v;for(;Math.abs(s(y+1))>Math.abs(s(y));)y++;u=y;let E=C>0?-1:1;for(let S of[-3,-1,1]){let w=n(y+S,E,.5),_=n(y+S+1,E,.5),I=_.clone().sub(w).setY(0).normalize().multiplyScalar(1.5),T=w.clone().add(o(.95)),D=T.clone().add(I);E>0?a(f,m,g,T,D,D.clone().add(o(.75)),T.clone().add(o(.75)),0,1):a(f,m,g,D,T,T.clone().add(o(.75)),D.clone().add(o(.75)),1,0)}}r(f,m,g,new Ft({side:Ut,roughness:.5,map:e(256,128,v=>{v.fillStyle="#fff",v.fillRect(0,0,256,128),v.fillStyle="#c4261d";for(let C of[6,134])v.beginPath(),v.moveTo(C,8),v.lineTo(C+56,8),v.lineTo(C+108,64),v.lineTo(C+56,120),v.lineTo(C,120),v.lineTo(C+52,64),v.fill()})}))}{let f=[],m=[],g=[],u=(E,S)=>{for(let w of[Ai.set(0,.022,0).clone(),S.clone().sub(E).setY(0).normalize().cross(o(1)).multiplyScalar(.022)]){let _=[E.clone().sub(w),S.clone().sub(w),S.clone().add(w),E.clone().add(w)];for(let I of[0,1,2,0,2,3])f.push(_[I].x,_[I].y,_[I].z),m.push(.75,.72,.66)}},v=0;for(let E=26;E<i-10;E+=19){if([-3,0,3].some(L=>Math.abs(s(E+L))>.03))continue;let S=L=>{let B=(L>0?ve.wl:ve.wr)[E],N=B>=0;return{p:n(E,L,N?B:c(E,L)?.35:0),wall:N}},w=S(1),_=S(-1),I=Math.max(w.p.y,_.p.y)+7.1,T=Math.hypot(w.p.x-_.p.x,w.p.z-_.p.z),D=Math.round(T/.46),R=L=>{let B=w.p.clone().lerp(_.p,L);return B.y=I-T*.07*4*L*(1-L),B};for(let L of[w,_])L.wall||g.push([L.p.x,L.p.y,L.p.z,I+.12-L.p.y]);v++;for(let L=0;L<D;L++){u(R(L/D),R((L+1)/D));let B=R((L+.14)/D),N=R((L+.86)/D),G=R((L+.5)/D);G.y-=.42;for(let W of[B,N,G])f.push(W.x,W.y,W.z);let z=Jn[Tn].pen,j=z[L%z.length];m.push(...j,...j,...j)}}let C=new vt;C.setAttribute("position",new Ye(f,3)),C.setAttribute("color",new Ye(m,3)),C.computeVertexNormals(),yn.add(new it(C,new Ft({vertexColors:!0,side:Ut,roughness:.9,emissive:2232593})));let y=new oi(new Sn(.045,.065,1,8).translate(0,.5,0),new Ft({color:15262938,roughness:.5}),g.length);g.forEach((E,S)=>y.setMatrixAt(S,ps.compose(Ai.set(E[0],E[1],E[2]),vo.identity(),Rc.set(1,E[3],1)))),y.castShadow=y.receiveShadow=!0,y.computeBoundingSphere(),yn.add(y),nf.lines={count:v,poles:g.length}}{let f=[[new Sn(.13,.15,.82,6,1,!0),0,.41,0,0],[new Sn(.17,.16,.62,7),0,1.12,0,1],[new Ti(.12,7,4),0,1.6,0,2],[new Ti(.135,7,2,0,6.2832,0,1.5),0,1.63,-.015,3],[new Sn(.045,.05,.56,4,1,!0).rotateZ(-.3),.28,1.64,.02,1],[new Sn(.05,.045,.6,4,1,!0).rotateZ(-.1),-.235,1.1,.03,1],[new Ti(.05,5,3),.365,1.93,.02,2]],m=[],g=[],u=[],v=[];for(let[S,w,_,I,T]of f){let D=m.length/3,R=S.attributes.position,L=S.attributes.normal;for(let B=0;B<R.count;B++)m.push(R.getX(B)+w,R.getY(B)+_,R.getZ(B)+I),g.push(L.getX(B),L.getY(B),L.getZ(B)),v.push(T);u.push(...[...S.index.array].map(B=>B+D))}let C=new vt;C.setAttribute("position",new Ye(m,3)),C.setAttribute("normal",new Ye(g,3)),C.setAttribute("pk",new Ye(v,1)),C.setIndex(u);let y=new Ft({roughness:.9});y.onBeforeCompile=S=>{S.uniforms.uT=ng.uT,S.vertexShader=`uniform float uT;attribute float pk;varying vec3 vP;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   float r=fract(sin(instanceMatrix[3].x*12.9+instanceMatrix[3].z*78.2)*4375.5),q=fract(r*7.3),w=fract(r*31.7); transformed.y+=step(.45,q)*max(0.,sin(uT*(6.+r*3.)+r*20.))*.10; vec3 cl=.5+.5*cos(6.28*(vec3(0.,.33,.67)+r)); cl=mix(vec3(dot(cl,vec3(.333))),cl,.55);
   vP=pk<.5?mix(vec3(.03,.045,.09),vec3(.11,.09,.07),q):pk<1.5?mix(cl*cl*.5,vec3(.55),step(.75,w)):pk<2.5?mix(vec3(.52,.30,.20),vec3(.20,.10,.06),step(.8,w)):mix(vec3(.03,.02,.015),vec3(.32,.20,.09),w);`),S.fragmentShader=`varying vec3 vP;
`+S.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vP;")};let E=new oi(C,y,d.length);d.forEach((S,w)=>E.setMatrixAt(w,ps.compose(Ai.set(S[0],S[1],S[2]),vo.setFromEuler(Oc.set(0,S[3]+Math.PI/2,0)),Rc.setScalar(S[4])))),E.castShadow=!1,E.receiveShadow=!0,E.computeBoundingSphere(),yn.add(E)}{let f=n(0,1,-.15),m=n(0,-1,-.15),g=Math.max(f.y,m.y),u=m.clone().sub(f).setY(0),v=u.length(),C=new pn,y=new Ft({color:11871002,roughness:.5}),E=new Sn(.13,.16,5.6,12),S=e(1024,140,L=>{L.fillStyle="#c4261d",L.fillRect(0,0,1024,140);for(let B=0;B<4;B++)for(let N of[0,904])for(let G=0;G<4;G++)L.fillStyle=(B+G)%2?"#fff":"#16282c",L.fillRect(N+G*30,B*35,30,35);L.fillStyle="#fff",L.font='800 104px "Barlow Condensed",sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("START \xB7 ZIEL   "+zt.name.toUpperCase(),512,76,740)});for(let L of[f,m]){let B=new it(E,y);B.position.copy(L).setY(L.y+2.8),B.castShadow=!0,C.add(B)}for(let L of[0,Math.PI]){let B=new it(new is(v,1.3),new Ft({map:S,roughness:.7}));B.position.copy(f).addScaledVector(u,.5).setY(g+4.8),B.rotation.y=Math.atan2(-u.z,u.x)+L,B.translateZ(.14),B.castShadow=!L,C.add(B)}yn.add(C);let w=[],_=[],I=[],T=24;for(let L=0;L<T;L++){let B=(j,W)=>{let Z=ve.l[0]-(ve.l[0]+ve.r[0])*j,q=ve.at(W,Z);return Zt(q.x,q.y,ve.hgt({lat:Z,l:ve.l[0],r:ve.r[0],i:q.i,u:q.u})+.025)},N=L/T,G=(L+1)/T,z=w.length/3;for(let j of[B(N,-.6),B(G,-.6),B(G,.6),B(N,.6)])w.push(j.x,j.y,j.z);_.push(N*6,0,G*6,0,G*6,1,N*6,1),I.push(z,z+1,z+2,z,z+2,z+3)}let D=e(64,64,L=>{L.fillStyle="#eee",L.fillRect(0,0,64,64),L.fillStyle="#181818",L.fillRect(0,0,32,32),L.fillRect(32,32,32,32)});D.wrapS=es;let R=r(w,_,I,new Ft({map:D,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:Ut}),!1);R.receiveShadow=!0}}var Gt="menu",vs=!1,Gi=0,In=0,tr=0,ms=null;var Cc=[],Qc=0,Io=0,po=0,Gu=!1,ha=new O,Ic={v:0},Yu=0,ig=.62,ma=[],Gc=(i,e=$e)=>e.log.reduce((t,n)=>t+(n.pts[i]||0),0),sf=(i=$e)=>[...i.cars].sort((e,t)=>Gc(t,i)-Gc(e,i)||i.log.filter(n=>n.res[0]===t).length-i.log.filter(n=>n.res[0]===e).length||i.log.reduce((n,s)=>n||s.res.indexOf(e)-s.res.indexOf(t),0)),Ro=()=>Mt.set("gp",$e?JSON.stringify($e):""),rf=()=>$e?Math.min($e.log.length,3):0,zi=()=>!!$e&&$e.log.length>=4,lE=()=>hn==="gp"&&$e?.log.length&&!zi()?sf().reverse():[...vc(Wt),Wt];function cE(i){let e=i.filter(n=>n.best).sort((n,s)=>n.best-s.best)[0]?.k,t={};i.forEach((n,s)=>t[n.k]=vp[s]+(n.k===e?1:0)),$e??={cars:i.map(n=>n.k),car:Wt,laps:Vi,level:da,log:[]},$e.log.push({city:Tn,res:i.map(n=>n.k),pts:t,quick:e}),Ro(),zi()||sE(ds[$e.log.length])}function Lo(){He=pp(ve,{laps:Vi,level:da,car:Wt,order:lE()}),Xc=null;for(let i in gi)gi[i].spin=0,gi[i].g.visible=!1;for(let i of ma)Pt.remove(i),wu(i);ma=He.things.map(i=>{let e=_p(i);return Pt.add(e),e}),tf(.001),bn=!0}function ar(){let i=He.you,e=i.h+ig,t=(ft.aspect<1.1?5.9:5.3)+(gi[i.k].L-3.55)*1.25,n=ve.hgt(i.p),s=i.x+Math.cos(e)*t,r=i.y+Math.sin(e)*t,a=ve.find(s,r,i.p.i,8),o=hi.clamp(a.lat,-a.r+.35,a.l+2.5);s+=-a.ey*(o-a.lat),r+=a.ex*(o-a.lat),ft.position.copy(Zt(s,r,n+1.35+Yu)),ft.lookAt(Zt(i.x,i.y,n+.68)),bn=!0}function Fp(i,e){let t=Zt(Math.round(i/30)*30,Math.round(e/30)*30,0);(t.distanceTo(wn.target.position)>1||!wn.userData.set)&&(wn.userData.set=1,wn.target.position.copy(t),wn.target.updateMatrixWorld(),wn.position.copy(t).addScaledVector(Gp,220),Kt.shadowMap.needsUpdate=!0)}var wo=0;function Pp(i){if(i-wo<200)return;wo=i;let e=ft.position;for(let t of zc)t.far&&t.m.geometry.setDrawRange(0,t.box.distanceToPoint(e)>(sr?50:70)?t.far:1/0);for(let[t,n,s]of Nc)t.visible=n.some(r=>r.distanceTo(e)<s)}function va(i,e){let t=He.you,n=ve.hgt(t.p),s=gi[t.k];if(Gi===1){let g=Math.cos(t.h),u=Math.sin(t.h);ft.position.copy(Zt(t.x+g*.25,t.y+u*.25,n+s.H*.86)),ft.lookAt(Zt(t.x+g*9,t.y+u*9,ve.hgt(ve.find(t.x+g*9,t.y+u*9,t.p.i,8))+1)),ft.rotateZ(-s.roll*.6),ft.fov=ft.aspect<1?78:66,ft.updateProjectionMatrix();return}let r=t.v>2&&t.u>0?Math.atan2(t.vy+Math.sin(t.h)*t.v,t.vx+Math.cos(t.h)*t.v):t.h,a=e?1:1-Math.exp(-i*5.2),o=r-Ic.v;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;Ic.v+=o*a;let l=(Gi===2?9.5:5.7)+(s.L-3.55)*.6+t.v*.035,h=(Gi===2?4.6:2.15)+(s.H-1.43)*.9,p=Math.cos(Ic.v),A=Math.sin(Ic.v),d=t.x-p*l,c=t.y-A*l,f=ve.find(d,c,t.p.i,9),m=hi.clamp(f.lat,-f.r+.45,f.l-.45);d-=f.ey*(m-f.lat),c+=f.ex*(m-f.lat),f.lat=m,Ai.copy(Zt(d,c,ve.hgt(f)+h)),e?ha.copy(Ai):(ha.x=Ai.x,ha.z=Ai.z,ha.y+=(Ai.y-ha.y)*(1-Math.exp(-i*9))),ft.position.copy(ha),tr>0&&!Dc&&(ft.position.x+=(Math.random()-.5)*tr*.14,ft.position.y+=(Math.random()-.5)*tr*.14),ft.lookAt(Zt(t.x+p*5,t.y+A*5,n+(Gi===2?.5:1))),ft.fov=(ft.aspect<1?72:54)+(Dc?0:t.v*.34),ft.updateProjectionMatrix()}function Wc(){if(bo){let i=Tn;return Tn="",Zp(i)}if(rr){if(hn==="gp"&&zi()&&($e=null,Ro(),Tn!==ds[0])){Kc();return}Cp(),Hi==="tilt"&&!ki.on&&og(),qs=0,Lo(),Gt="race",vs=!1,In=3.7,Qc=0,po=0,Io=0,ms=null,document.body.classList.add("race"),ne("#menu").hidden=!0,ne("#hud").hidden=!1,ne("#result").hidden=ne("#paused").hidden=!0,ne("#msg").textContent="",Fo(),hf(),va(0,!0),wo=0,Ag(!0),js=performance.now()}}function Kc(){Gt="menu",vs=!1,Sc(),document.body.classList.remove("race"),ne("#menu").hidden=!1,ne("#hud").hidden=ne("#result").hidden=ne("#paused").hidden=!0,Fo(),ft.fov=46,ft.updateProjectionMatrix(),wo=0,ve&&(Lo(),ar()),Ea(),mi(),ne("#menu").scrollTop=0,ne("#start").focus({preventScroll:!0})}var Ea=()=>{hn==="gp"&&$e&&!zi()?(Wt=$e.car,Vi=$e.laps,da=$e.level,ir.ostsee&&Bo()):Vi=hn==="gp"?sg:rg;let i=hn==="gp"?ds[rf()]:qc;i!==Tn||!xo&&!rr&&!bo?Zp(i):He&&(Lo(),ar())},qc="wismar",sg=2,rg=3;function Do(i){if(!(Gt!=="race"||Qc&&i)){vs=i,ne("#paused").hidden=!i;for(let e in cn)delete cn[e];i?(Sc(),ne("#go").focus()):js=performance.now()}}var _a=i=>i?`${Math.floor(i/60)}:${(i%60).toFixed(2).padStart(5,"0")}`:"\u2013",kc=(i=Tn)=>`best-${i}-${Wt}`,hE=()=>{let i=+Mt.get(kc());ne("#best").textContent=i?_a(i):Un().none;for(let e of document.querySelectorAll("[data-best]")){let t=+Mt.get(kc(e.dataset.best));e.textContent=t?_a(t):""}};function ag(i){Gt="result",Sc();let e=i.findIndex(s=>s.you),t=Un();ms=i,ne("#rt").textContent=t.result[e].replace("{c}",t.cars[Wt][0]),ne("#rb").innerHTML=i.map((s,r)=>`<tr class="${s.you?"me":""}"><td>${r+1}</td><td>${t.cars[s.k][0]}${s.you?` (${t.you})`:""}</td><td>${_a(s.end)}${s.pen?`<small>+${s.pen*oa} s</small>`:""}</td><td>${_a(s.best)}</td></tr>`).join("");let n=hn==="gp";if(ne("#rn").textContent=n?t.stageOf.replace("{n}",$e.log.length)+" \xB7 "+zt.name:zt.name,ne("#rpts").hidden=ne("#rp").hidden=!n,n){let s=$e.log.at(-1),r=zi(),a=sf();r&&(ne("#rt").textContent=t.champ[a.indexOf(Wt)].replace("{c}",t.cars[a[0]][0])),ne("#rpt").textContent=r?t.final:t.standings,ne("#rp").innerHTML=a.map((o,l)=>`<tr class="${o===Wt?"me":""}"><td>${l+1}</td><td>${t.cars[o][0]}${o===Wt?` (${t.you})`:""}</td><td>+${s.pts[o]}${s.quick===o?"<small>"+t.quick+"</small>":""}</td><td>${Gc(o)}</td></tr>`).join(""),ne("#podium").hidden=!r,r&&(ne("#podium").innerHTML=[1,0,2].map(o=>`<div class="p${o+1}"><b>${t.cars[a[o]][0]}</b><i style="background:${Zs[a[o]][0]}">${o+1}</i></div>`).join("")),ne("#re2").textContent=r?t.newGp:t.next.replace("{c}",Jn[ds[$e.log.length]].name)}else ne("#podium").hidden=!0,ne("#re2").textContent=t.again;ne("#result").hidden=!1,ne("#hud").hidden=!0,ne("#re2").focus({preventScroll:!0})}var cn={},$n={bl:0,br:0,bb:0,bg:0},qs=0,Vc=Op;Vc&&document.body.classList.add("touch");addEventListener("keydown",i=>{if(i.target.matches?.("select")||ne("#dlg").open)return;let e=i.key.toLowerCase();if(Gt==="race"&&((e.startsWith("arrow")||e===" ")&&i.preventDefault(),!i.repeat)){if(e==="p"||e==="escape")return Do(!vs);vs||(cn[e]=1,e==="c"&&lg(),e==="r"&&cg(),e==="x"&&cf(),e==="m"&&hg())}});addEventListener("keyup",i=>delete cn[i.key.toLowerCase()]);addEventListener("blur",()=>{for(let i in cn)delete cn[i];for(let i in $n)$n[i]=0});document.addEventListener("visibilitychange",()=>{document.hidden&&Do(!0)});addEventListener("pointerdown",i=>{i.pointerType==="touch"&&!Vc&&(Vc=!0,document.body.classList.add("touch"),mi())},!0);for(let i in $n){let e=ne("#"+i),t=n=>{$n[i]=n,e.classList.toggle("on",!!n)};e.addEventListener("pointerdown",n=>{n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}t(1)});for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,()=>t(0));e.addEventListener("contextmenu",n=>n.preventDefault())}function uE(i,e){let t=(cn.arrowleft||cn.a||$n.bl?1:0)-(cn.arrowright||cn.d||$n.br?1:0),n=cn.arrowup||cn.w||$n.bg?1:0,s=cn.arrowdown||cn.s||$n.bb?1:0,r=cn[" "]?1:0,a=!1;try{let l=navigator.getGamepads?.()[0];if(l){let h=l.axes[0];Math.abs(h)>.12&&(t=-h,a=!0),n=Math.max(n,l.buttons[7]?.value||0,l.buttons[0]?.value||0),s=Math.max(s,l.buttons[6]?.value||0),r=r||l.buttons[1]?.pressed?1:0}}catch{}!t&&Hi==="wheel"&&(jn||As)&&(t=-hi.clamp(jn/95,-1,1),a=!0),!t&&Hi==="tilt"&&ki.on&&(t=-ki.v,a=!0);let o=t?Math.sign(t)!==Math.sign(qs)&&qs?9:3.6:6;qs=a?t:qs+hi.clamp(t-qs,-e*o,e*o),i.steer=qs,i.gas=n,i.stop=s,i.hand=r,!As&&jn&&(jn*=Math.exp(-e*11),Math.abs(jn)<1&&(jn=0),af())}var jn=0,As=null,Xs=ne("#wheel"),af=()=>Xs.firstElementChild.style.transform=`rotate(${jn}deg)`,ki={on:!1,v:0,seen:0};{let i=e=>{let t=Xs.getBoundingClientRect();return Math.atan2(e.clientY-t.top-t.height/2,e.clientX-t.left-t.width/2)*180/Math.PI};Xs.addEventListener("pointerdown",e=>{e.preventDefault();try{Xs.setPointerCapture(e.pointerId)}catch{}As={id:e.pointerId,a:i(e)}}),Xs.addEventListener("pointermove",e=>{if(As?.id!==e.pointerId)return;let t=i(e),n=t-As.a;n>180&&(n-=360),n<-180&&(n+=360),As.a=t,jn=hi.clamp(jn+n,-125,125),af()});for(let e of["pointerup","pointercancel","lostpointercapture"])Xs.addEventListener(e,t=>{As?.id===t.pointerId&&(As=null)});Xs.addEventListener("contextmenu",e=>e.preventDefault())}var wc={rest:3,full:40,bend:1.35},Eo=i=>{if(i.beta==null||i.gamma==null)return;let e=i.beta*Math.PI/180,t=i.gamma*Math.PI/180,n=Math.cos(e)*Math.sin(t),s=-Math.sin(e),r=((screen.orientation?.angle??window.orientation??0)%360+360)%360,a=r===90?-s:r===270?s:r===180?-n:n,o=Math.asin(hi.clamp(a,-1,1))*180/Math.PI;ki.seen=performance.now(),ki.on=!0;let l=Math.max(0,Math.abs(o)-wc.rest)/(wc.full-wc.rest);ki.v=Math.sign(o)*Math.min(1,l**wc.bend)};function og(){let i=window.DeviceOrientationEvent,e=()=>{Hi==="tilt"&&(lf("keys"),of=!0,mi())};if(!i)return e();let t=()=>{removeEventListener("deviceorientation",Eo),addEventListener("deviceorientation",Eo),setTimeout(()=>{Hi==="tilt"&&!ki.on&&e()},2500)};addEventListener("deviceorientation",Eo),typeof i.requestPermission=="function"?i.requestPermission().then(n=>n==="denied"?e():t()).catch(e):t()}var of=!1;function lf(i,e){Hi=i,of=!1,Mt.set("ctl",i),document.body.classList.toggle("wheel",i==="wheel"),document.body.classList.toggle("tilt",i==="tilt");for(let t in $n)$n[t]=0;jn=0,af(),i==="tilt"?e&&og():(removeEventListener("deviceorientation",Eo),ki.on=!1)}var cf=i=>{let e=He?.you;!e||Gt!=="race"||(e.back=i===void 0?+!e.back:i,hf())},hf=()=>{let i=!!He.you.back;ne("#rev").classList.toggle("on",i),ne("#rev").setAttribute("aria-pressed",i),ne("#gr").textContent=i?"R":"km/h"};ne("#rev").addEventListener("pointerdown",i=>{i.preventDefault(),cf()});ne("#rev").addEventListener("click",i=>{i.detail||cf()});var lg=()=>{Gi=(Gi+1)%3,va(0,!0)},cg=()=>{He.going&&Gt==="race"&&(He.reset(He.you),hf(),va(0,!0))},hg=()=>{Fu(!Ks),Mt.set("mute",Ks?"":"1"),ug()},ug=()=>{ne("#wave").style.opacity=Ks?1:0,ne("#snd").setAttribute("aria-pressed",Ks)};ne("#snd").onclick=hg;ne("#cam").onclick=lg;ne("#reset").onclick=cg;ne("#stop").onclick=()=>Do(!0);ne("#go").onclick=()=>Do(!1);ne("#re1").onclick=Wc;ne("#re2").onclick=()=>{if(hn!=="gp")return Wc();zi()&&($e=null,Ro()),Kc()};ne("#qu1").onclick=ne("#qu2").onclick=Kc;ne("#start").onclick=Wc;ne("#cr").onclick=()=>ne("#dlg").showModal();ne("#dx").onclick=()=>ne("#dlg").close();{let i=null;Qp.addEventListener("pointerdown",e=>{Gt==="menu"&&(i=[e.clientX,e.clientY])}),addEventListener("pointermove",e=>{!i||!He||(ig-=(e.clientX-i[0])*.008,Yu=hi.clamp(Yu+(e.clientY-i[1])*.008,-.75,2.5),i=[e.clientX,e.clientY],ar())}),addEventListener("pointerup",()=>i=null),addEventListener("pointercancel",()=>i=null)}var fg,Xc,dg=i=>-90+Math.min(125,i)*1.5;{let i='<path d="M8 120a100 100 0 0 1 200 0z" fill="#f1ecd9" stroke="#16282c" stroke-width="5"/>';for(let e=0;e<=120;e+=10){let t=(dg(e)-90)*Math.PI/180,n=e%20?82:76,s=Math.cos(t),r=Math.sin(t);i+=`<path d="M${108+s*90} ${118+r*90}L${108+s*n} ${118+r*n}" stroke="#16282c" stroke-width="${e%20?1.5:3}"/>`,e%20===0&&e>0&&e<120&&(i+=`<text x="${108+s*62}" y="${123+r*62}" font-size="16">${e}</text>`)}ne("#gauge").innerHTML=i+'<text id="gr" x="108" y="100" font-size="14">km/h</text><path id="nd" d="M105.500 118L108 34L110.500 118z" fill="#d5281e"/><circle cx="108" cy="118" r="9" fill="#16282c"/>',ne("#gauge").insertAdjacentHTML("beforeend",'<text id="kmh" x="222" y="120"></text>'),fg=ne("#nd")}function fE(){let i=ve.p.map(h=>h[0]),e=ve.p.map(h=>-h[1]),t=Math.min(...i)-18,n=Math.min(...e)-18,s=Math.max(...i)-t+18,r=Math.max(...e)-n+18,a=s/150,o="M"+ve.p.filter((h,p)=>p%3===0).map(h=>h[0].toFixed(0)+" "+(-h[1]).toFixed(0)).join("L")+"z",l=ne("#map");l.setAttribute("viewBox",`${t} ${n} ${s} ${r}`),l.innerHTML=`<path d="${o}" style="stroke-width:${7*a}"/><path class="in" d="${o}" style="stroke-width:${4*a}"/>`+He.cars.map(h=>h.k).map(h=>`<circle r="${(h===Wt?6:4.6)*a}" id="d-${h}" style="stroke-width:${1.6*a}"/>`).join(""),Xc=!0}var Ys=(i,e)=>{let t=ne(i);t.textContent!==e&&(t.textContent=e)};function Ag(i){Xc||fE();let e=He.you,t=Un(),n=Math.abs(e.u)*3.6;fg.setAttribute("transform",`rotate(${dg(n).toFixed(1)} 108 118)`),Ys("#kmh",String(Math.round(n))),Ys("#hp",String(He.rank().indexOf(e)+1)),Ys("#ho"," "+t.of+" 4"),Ys("#hl",`${Math.max(1,Math.min(Vi,e.lap))} / ${Vi}`);let s=He.t+e.pen*oa;Ys("#ht",`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`),Ys("#street",ve.names[Math.floor(e.p.i/8)%ve.names.length]);for(let r of He.cars){let a=ne("#d-"+r.k);a.setAttribute("cx",r.x.toFixed(1)),a.setAttribute("cy",(-r.y).toFixed(1)),i&&a.setAttribute("fill",Zs[r.k][0])}}function Lc(i){let e=Un(),t=He.you,n="",s=!0;if(In>0){let a=Math.ceil(In-.7+1e-4);n=In>.7?String(Math.min(3,a)):e.go,s=!1}else t.wrong>1?n=e.wrong:Io>0&&(Io-=i,n=Lc.t);ne("#msg").classList.toggle("small",s),Ys("#msg",n)}function pg(i){let e=He.you;if(In>0){let n=Math.ceil(In-.7),s=In;In-=i,(Math.ceil(In-.7)!==n&&In>.7||s===3.7)&&Pu(440),s>.7&&In<=.7&&(He.going=!0,Pu(880,.5))}uE(e,i);let t=Math.max(1,Math.ceil(i*120));for(let n=0;n<t;n++)He.step(i/t);for(let n of He.hits)if(n.thing)n.c===e&&(Uu(3),n.thing.bike&&wp(),tr=1,Lc.t=`+${oa} s`,Io=2,ne("#ht").animate?.([{color:"#ff8a7a"},{color:"#fff"}],1600));else if((n.c===e||n.o===e)&&(Uu(n.v),tr=Math.min(1.6,n.v*.3),n.v>4))for(let s=0;s<5;s++)Dp(e.x,ve.hgt(e.p)+.4,-e.y,.5,.3);if(He.hits.length=0,tr=Math.max(0,tr-i*4),e.lapsT.length>po){po=e.lapsT.length;let n=e.lapsT.at(-1),s=+Mt.get(kc()),r=`${Un().lap} ${po}: ${_a(n)}`;!s||n<s?(Mt.set(kc(),n.toFixed(3)),r=`${Un().newbest}  ${_a(n)}`):po===Vi-1&&(r=Un().last),Lc.t=r,Io=2.4}for(let n of He.cars){if(n.k==="kogge"||n.k==="hafen"&&Math.random()>.5)continue;if(Math.hypot(n.x-e.x,n.y-e.y)<45&&Math.random()<i*(In>0?7:n.gas>.5?n.v<12?13:4:2)){let r=gi[n.k],a=-r.L/2-.1,o=-.4;Dp(n.x+Math.cos(n.h)*a-Math.sin(n.h)*o,ve.hgt(n.p)+.28,-(n.y+Math.sin(n.h)*a+Math.cos(n.h)*o),.28,.34)}}e.end&&(Qc+=i,ms||(ms=He.finish()),Qc>2.6&&(hn==="gp"&&cE(ms),ag(ms))),Ip(e,He.cars.filter(n=>!n.you).map(n=>({c:n,d:Math.hypot(n.x-e.x,n.y-e.y)}))),Lc(i)}var js=0;function ku(){requestAnimationFrame(gg)}function gg(i){requestAnimationFrame(gg);let e=(i-js)/1e3;if(!He)return;if(Gt==="menu"){if(i-js<30||(js=i,!bn))return;bn=!1,Pp(i+1e6),wo=0,Fp(He.you.x,He.you.y),Kt.render(Pt,ft);return}if(Gt!=="race"||vs){js=i,bn&&(bn=!1,Kt.render(Pt,ft));return}if(e<.0075)return;js=i,Gu&&(Gu=!1,Fo());let t=Math.min(.05,e);if(pg(t),Gt!=="race")return;tf(t),tg(t),ng.uT.value+=Dc?0:t,va(t);let n=He.you,s=ve.at(n.p.s+38);if(Fp(s.x,s.y),Pp(i),Ag(),Kt.render(Pt,ft),bn=!1,In<=0&&(Cc.push(e),Cc.length===50)){let r=Cc.sort((a,o)=>a-o)[25];Cc=[],r>.027&&fa>.75&&(fa=Math.max(.75,fa*.85),Gu=!0)}}function Fo(){let i=ne("#stage").clientWidth,e=ne("#stage").clientHeight;!i||!e||(Kt.setPixelRatio(fa),Kt.setSize(i,e,!1),ft.aspect=i/e,Gt==="menu"&&(ft.fov=46),ft.updateProjectionMatrix(),Pn&&(Pn.material.uniforms.h.value=e*fa),He&&ve&&(Gt==="menu"?ar():Gt==="race"&&vs&&va(0,!0)),bn=!0)}new ResizeObserver(Fo).observe(ne("#stage"));function mi(){let i=Un();document.documentElement.lang=i.code,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=i[t.dataset.t]),document.querySelectorAll("[data-a]").forEach(t=>{t.setAttribute("aria-label",i[t.dataset.a]),t.title=i[t.dataset.a]}),ne("#lang").value=nr,document.querySelector("a[data-t=imp]").href="../impressum.html?lang="+nr,ne("#classic").href="../?lang="+nr,dE(),ne("#how").textContent=Vc?i.touches[["keys","wheel","tilt"].indexOf(Hi)]:i.keys,ne("#cname").textContent=i.paint[ys];let e=(t,n,s)=>ne(t).innerHTML=n.map(([r,a])=>`<button data-v="${r}" aria-pressed="${r===s}">${a}</button>`).join("");e("#laps",[1,2,3,5].map(t=>[t,t]),Vi),e("#level",i.levels.map((t,n)=>[n,t]),da),e("#photo",["auto","on","off"].map((t,n)=>[t,i.photos[n]]),Co),ne("#cars").innerHTML=xa.map(t=>`<button data-v="${t}" aria-pressed="${t===Wt}">${i.cars[t][0]}</button>`).join(""),ne("#about").textContent=i.cars[Wt][1],ne("#danger").hidden=da!==2;for(let t of["#ctl","#ctl2"])e(t,["keys","wheel","tilt"].map((n,s)=>[n,i.ctls[s]]),Hi);ne("#note").hidden=ne("#note2").hidden=!of,ne("#note").textContent=ne("#note2").textContent=i.noTilt,ne("#colors").innerHTML=Aa.map((t,n)=>`<button data-v="${n}" style="background:${t}" aria-label="${i.paint[n]}" title="${i.paint[n]}" aria-pressed="${n===ys}"></button>`).join(""),ne("#rivals").innerHTML=vc(Wt).map(t=>`<li><i style="background:${Zs[t][0]}"></i><b>${i.cars[t][0]}</b><span>${i.cars[t][1]}</span></li>`).join(""),hE(),rr?ne("#start span").textContent=hn==="gp"?zi()?i.newGp:i.gpStart.replace("{n}",rf()+1).replace("{c}",zt.name):i.start:pi(),Gt==="result"&&ms&&ag(ms)}var Up=(i,e="")=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${Bu[i].d}"/>${e}</svg>`,Np=i=>(Bu[i].len/1e3).toLocaleString(Un().code,{minimumFractionDigits:1,maximumFractionDigits:1})+" km";function dE(){let i=Un(),e=hn==="gp",t=e&&$e&&!zi();for(let n of ne("#mode").children){let s=n.dataset.v===hn;n.setAttribute("aria-pressed",s),n.firstElementChild.textContent=i[n.dataset.v==="gp"?"gp":"freeRace"],n.lastElementChild.textContent=i[n.dataset.v==="gp"?"gpSub":"freeSub"]}ne("#sub").textContent=i.tour[Tn],ne("#gpbox").hidden=!e,ne("#freebox").hidden=e;for(let n of["#carbox","#lapbox","#levelbox"])ne(n).hidden=!!t;ne("#photobox").hidden=!zt.wismar,ne("#gpnote").textContent=t?"":i.gpNote,ne("#renew").hidden=!$e,ne("#stages").innerHTML=ds.map((n,s)=>{let r=$e?.log[s],a=s===rf()&&!zi();return`<li class="${r?"done":a?"now":""}">${Up(n)}<b>${Jn[n].name}</b><span>${r?i.placed.replace("{n}",r.res.indexOf($e.car)+1).replace("{p}",r.pts[$e.car]):Np(n)}</span></li>`}).join(""),ne("#stand").hidden=!$e,$e&&(ne("#stand").innerHTML=sf().map((n,s)=>`<tr class="${n===$e.car?"me":""}"><td>${s+1}</td><td>${i.cars[n][0]}</td><td>${Gc(n)}</td></tr>`).join("")),ne("#towns").innerHTML=ds.map(n=>`<button data-v="${n}" aria-pressed="${n===qc}">${Up(n)}<b>${Jn[n].name}</b><span>${Np(n)}</span><em data-best="${n}"></em></button>`).join("")}var Es=(i,e)=>ne(i).onclick=t=>{let n=t.target.closest("button");if(!n)return;let s=n.dataset.v;e(isNaN(s)?s:+s),mi(),ne(`${i} [data-v="${n.dataset.v}"]`).focus()};Es("#laps",i=>{Vi=i,hn==="gp"?sg=i:rg=i});Es("#level",i=>da=i);Es("#mode",i=>{if(i!==hn){if(hn=i,Mt.set("play",i),i==="free"){let e=Mt.get("car");xa.includes(e)&&(Wt=e),ir.ostsee&&Bo()}Ea()}});Es("#towns",i=>{qc=i,Mt.set("town",i),Ea()});ne("#renew").onclick=()=>{$e=null,Ro(),Ea(),mi(),ne("#start").focus({preventScroll:!0})};Es("#cars",i=>{Wt=i,Mt.set("car",i),He&&(Bo(),Lo(),ar())});for(let i of["#ctl","#ctl2"])Es(i,e=>lf(e,!0));Es("#photo",i=>{Co=i,Mt.set("photo",i),window.__town&&eg()});Es("#colors",i=>{ys=i,Mt.set("paint",i),ir.ostsee&&Bo()});ne("#lang").innerHTML=Object.entries(uo).map(([i,e])=>`<option value="${i}">${e.name}</option>`).join("");ne("#lang").onchange=i=>{if(nr=i.target.value,Mt.set("lang",nr),Vu)try{history.replaceState(null,"","?lang="+nr)}catch{}mi()};{let i=Mt.get("photo");(i==="on"||i==="off")&&(Co=i)}{let i=Mt.get("car");xa.includes(i)&&(Wt=i);let e=Mt.get("ctl");lf(e==="wheel"||e==="tilt"?e:"keys")}{let i=Mt.get("play"),e=Mt.get("town");i==="free"&&(hn=i),Jn[e]&&(qc=e);try{let t=JSON.parse(Mt.get("gp")||"null");t?.cars?.length===4&&Array.isArray(t.log)&&t.log.length<4&&t.log.every((n,s)=>n.city===ds[s]&&n.res.length===4)&&xa.includes(t.car)&&($e=t)}catch{}}{let i=Mt.get("paint");i!==null&&Aa[+i]&&(ys=+i)}Mt.get("mute")&&Fu(!1);ug();mi();fetch("../credits.json").then(i=>i.json()).then(i=>{let e=(t,n)=>{let s=document.createElement("a");return s.href=/^https?:/.test(t)?t.replace(/^http:/,"https:"):"#",s.target="_blank",s.rel="noopener",s.textContent=n,s};for(let t of i){let n=document.createElement("li");n.append(e(t.src,t.t),`, ${t.by}, `,t.lu?e(t.lu,t.lic):t.lic),ne("#src").append(n)}}).catch(()=>{});(document.fonts?Promise.race([Promise.all([document.fonts.load('800 50px "Barlow Condensed"'),document.fonts.load('600 16px "Barlow Condensed"')]),new Promise(i=>setTimeout(i,2500))]):Promise.resolve()).catch(()=>{}).then(()=>{Pt.add(yn),Tn="",Ea(),mi()});window.__game={speed:zp,wanted:$p,get need(){return pa},done:yo,get gp(){return $e},set gp(i){$e=i,Ro()},get city(){return Tn},get play(){return hn},settle:Ea,words:mi,get town(){return yn},tiles:zc,menuView:ar,get line(){return xn},get folk(){return ma},onTilt:Eo,tilt:ki,get ctl(){return Hi},get wheelRot(){return jn},get lines(){return nf.lines},get race(){return He},get mode(){return Gt},get T(){return ve},renderer:Kt,camera:ft,scene:Pt,start:Wc,toMenu:Kc,pause:Do,get got(){return $s},get view(){return Gi},set view(i){Gi=i},tickFor(i){for(let e=0;e<i;e+=.03)Gt==="race"&&(pg(.03),tf(.03),tg(.03))},chase:va,get ratio(){return fa},keys:cn,press:$n};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/
