function ns(e){return e.length?e.reduce((t,i)=>t+i,0)/e.length:NaN}var qo=[NaN,12.706,4.303,3.182,2.776,2.571,2.447,2.365,2.306,2.262,2.228,2.201,2.179,2.16,2.145,2.131,2.12,2.11,2.101,2.093,2.086];function fd(e){let t=e.length,i=ns(e);if(t<2)return{mean:i,half:NaN};let n=e.reduce((r,a)=>r+(a-i)**2,0)/(t-1);return{mean:i,half:(qo[t-1]??1.96)*Math.sqrt(n/t)}}function md(e){let t=e.length,i=e.map((n,r)=>[...n,...n.map((a,s)=>+(r===s))]);for(let n=0;n<t;n++){let r=i[n],a=r[n];for(let s=0;s<2*t;s++)r[s]/=a;for(let[s,o]of i.entries()){let h=o[n];if(s!==n&&h)for(let l=0;l<2*t;l++)o[l]-=h*r[l]}}return i.map(n=>n.slice(t))}function gd(e,t,i){let n=i.flatMap((p,M)=>p>0?[M]:[]),r=e.length,a=r-1-n.length;if(!n.length||a<1)return fd(e);let s=ns(e),o=n.map(p=>ns(t.map(M=>M[p]))),h=t.map(p=>n.map((M,S)=>p[M]-o[S])),l=n.map((p,M)=>n.map((S,x)=>h.reduce((w,A)=>w+A[M]*A[x],0))),c=n.map((p,M)=>h.reduce((S,x,w)=>S+x[M]*(e[w]-s),0)),u=Math.max(...e)/2,d=e.reduce((p,M)=>p+(M-s)**2,0)/(r-1),m=[],g=[];for(let p=0;p<3;p++){let M=Math.max(d,1e-9)/u**2;g=md(l.map((S,x)=>S.map((w,A)=>w+(x===A?M:0)))),m=g.map(S=>S.reduce((x,w,A)=>x+w*(c[A]-M*u),0)),d=h.reduce((S,x,w)=>S+(e[w]-s-x.reduce((A,_,y)=>A+_*m[y],0))**2,0)/a}let v=n.map((p,M)=>i[p]-o[M]),f=1/r+v.reduce((p,M,S)=>p+M*g[S].reduce((x,w,A)=>x+w*v[A],0),0);return{mean:s+v.reduce((p,M,S)=>p+M*m[S],0),half:(qo[a]??1.96)*Math.sqrt(Math.max(d,1e-9)*f)}}function zt(e,t,i){let n=0,r=e;for(;n<r;){let a=n+r>>1;t(a)>i?r=a:n=a+1}return n}function tr(e,t,i,n){return Math.max(0,Math.min(t,n)-Math.max(e,i))}function _d(e){let t=e|0;return()=>{t=t+2654435769|0;let i=t^t>>>16;return i=Math.imul(i,569420461),i^=i>>>15,i=Math.imul(i,1935289751),(i^i>>>15)>>>0}}var _n=class{a;b;c;d;constructor(e,t){let i=(2166136261^e)>>>0;for(let r=0;r<t.length;r++)i=Math.imul(i^t.charCodeAt(r),16777619)>>>0;let n=_d(i);this.a=n(),this.b=n(),this.c=n(),this.d=n();for(let r=0;r<12;r++)this.next()}next(){let{a:e,b:t,c:i,d:n}=this,r=(e+t|0)+n|0;return n=n+1|0,e=t^t>>>9,t=i+(i<<3)|0,i=i<<21|i>>>11,i=i+r|0,this.a=e,this.b=t,this.c=i,this.d=n,(r>>>0)/4294967296}exp(e){return-e*Math.log(1-this.next())}normal(){let e=1-this.next(),t=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}time(e,t){if(t<=0||e<=0)return e;let i=Math.log(1+t*t);return e*Math.exp(Math.sqrt(i)*this.normal()-i/2)}},vd=class{less;items=[];constructor(e){this.less=e}get size(){return this.items.length}peek(){return this.items[0]}push(e){let t=this.items;t.push(e);let i=t.length-1;for(;i>0;){let n=i-1>>1;if(!this.less(t[i],t[n]))break;[t[i],t[n]]=[t[n],t[i]],i=n}}pop(){let e=this.items,t=e[0],i=e.pop();if(e.length>0&&i!==void 0){e[0]=i;let n=0;for(;;){let r=2*n+1,a=r+1,s=n;if(r<e.length&&this.less(e[r],e[s])&&(s=r),a<e.length&&this.less(e[a],e[s])&&(s=a),s===n)break;[e[n],e[s]]=[e[s],e[n]],n=s}}return t}},Yo=class{now=0;processed=0;seq=0;fel=new vd((e,t)=>e.t<t.t||e.t===t.t&&(e.pri<t.pri||e.pri===t.pri&&e.seq<t.seq));at(e,t,i=0){if(!(e>=this.now))throw Error(`Cannot schedule at ${e}; clock is ${this.now}`);let n={t:e,pri:i,seq:this.seq++,fn:t,dead:!1};return this.fel.push(n),n}after(e,t,i=0){return this.at(this.now+Math.max(0,e),t,i)}cancel(e){e&&(e.dead=!0)}get pending(){return this.fel.size}run(e){for(;;){let t=this.fel.peek();if(!t||t.t>e)break;this.fel.pop(),t.dead||(this.now=t.t,this.processed++,t.fn())}this.now=e}};function rs(e){let t=Object.values(e).filter(i=>typeof i=="number");return Object.entries(e).filter(([i,n])=>t.indexOf(+i)===-1).map(([i,n])=>n)}function Ko(e,t="|"){return e.map(i=>nl(i)).join(t)}function as(e,t){return typeof t=="bigint"?t.toString():t}var xd=class{constructor(e){this._getter=e,this._value=void 0}get value(){let e=this._getter;return e!==void 0&&(this._value=e(),this._getter=void 0),this._value}};function ss(e){return new xd(e)}function yd(e){return e==null}function os(e){let t=+!!e.startsWith("^"),i=e.endsWith("$")?e.length-1:e.length;return e.slice(t,i)}function Md(e,t){let i=e/t,n=Math.round(i),r=4*2**-52*Math.max(Math.abs(i),1);return Math.abs(i-n)<r?0:i-n}function Ji(e,t,i){Object.defineProperty(e,t,{value:i,writable:!0,enumerable:!0,configurable:!0})}function Jo(e){let t=Object.getOwnPropertyDescriptor(e,"shape");return t?.get?t.get.raw:t?.value}function bi(e){return Jo(e._zod.def)??e._zod.def.shape}function Qo(e,t,i){Object.defineProperty(e,t,{get(){let n=i();return Ji(this,t,n),n},enumerable:!0,configurable:!0})}function el(e,t,i){t in e?Ji(e,t,i):e[t]=i}function Qi(e,t,i,n){let r=bi(t);for(let a of i){let s=Object.getOwnPropertyDescriptor(r,a);s.enumerable&&(s.get?Qo(e,a,()=>{let o=t._zod.def.shape[a];return n?n(o,a):o}):el(e,a,n?n(s.value,a):s.value))}}function bd(e,t){for(let i of Reflect.ownKeys(t)){let n=Object.getOwnPropertyDescriptor(t,i);n.enumerable&&(n.get?Qo(e,i,()=>t[i]):el(e,i,n.value))}}function qt(...e){let t={};for(let i of e){let n=Object.getOwnPropertyDescriptors(i);Object.assign(t,n)}return Object.defineProperties({},t)}function Sd(e){return JSON.stringify(e)}function Ed(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}var tl="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Br(e){return typeof e=="object"&&!!e&&!Array.isArray(e)}var wd=ss(()=>{if(ui.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{return Function(""),!0}catch{return!1}});function ir(e){if(Br(e)===!1)return!1;let t=e.constructor;if(t===void 0||typeof t!="function")return!0;let i=t.prototype;return Br(i)!==!1&&Object.prototype.hasOwnProperty.call(i,"isPrototypeOf")!==!1}function il(e){return ir(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}var Td=new Set(["string","number","symbol"]);function vn(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Ii(e,t,i){let n=new e._zod.constr(t??e._zod.def);return(!t||i?.parent)&&(n._zod.parent=e),n}function be(e){let t=e;if(!t)return{};if(typeof t=="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error=="string"?{...t,error:()=>t.error}:t}function nl(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function Ad(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout==="optional")}var rl={safeint:[-(2**53-1),2**53-1],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},Rd={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function Pd(e,t){let i=e._zod.def,n=i.checks;if(n&&n.length>0)throw Error(".pick() cannot be used on object schemas containing refinements");let r={};return Qi(r,e,Hr(e,t)),Ii(e,qt(i,{shape:r,checks:[]}))}function Hr(e,t){let i=bi(e),n=[];for(let r of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(i,r)?.enumerable)throw Error(`Unrecognized key: "${String(r)}"`);t[r]&&n.push(r)}return n}function Cd(e,t){let i=e._zod.def,n=i.checks;if(n&&n.length>0)throw Error(".omit() cannot be used on object schemas containing refinements");let r=new Set(Hr(e,t)),a={};return Qi(a,e,Reflect.ownKeys(bi(e)).filter(s=>!r.has(s))),Ii(e,qt(i,{shape:a,checks:[]}))}function Ld(e,t){if(!ir(t))throw Error("Invalid input to extend: expected a plain object");let i=e._zod.def.checks;if(i&&i.length>0){let n=bi(e);for(let r of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(n,r)!==void 0)throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Ii(e,qt(e._zod.def,{shape:al(e,t)}))}function al(e,t){let i={};return Qi(i,e,Reflect.ownKeys(bi(e))),bd(i,t),i}function Nd(e,t){if(!ir(t))throw Error("Invalid input to safeExtend: expected a plain object");return Ii(e,qt(e._zod.def,{shape:al(e,t)}))}function Dd(e,t){if(!t?._zod?.def)throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");let i={};return Qi(i,e,Reflect.ownKeys(bi(e))),Qi(i,t,Reflect.ownKeys(bi(t))),Ii(e,qt(e._zod.def,{shape:i,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]}))}function sl(e,t,i,n="partial"){let r=t._zod.def.checks;if(r&&r.length>0)throw Error(`.${n}() cannot be used on object schemas containing refinements`);let a=i?new Set(Hr(t,i)):void 0,s={};return Qi(s,t,Reflect.ownKeys(bi(t)),e&&((o,h)=>a&&!a.has(h)?o:new e({type:"optional",innerType:o}))),Ii(t,qt(t._zod.def,{shape:s,checks:[]}))}function Id(e,t,i){let n=i?new Set(Hr(t,i)):void 0,r={};return Qi(r,t,Reflect.ownKeys(bi(t)),(a,s)=>n&&!n.has(s)?a:new e({type:"nonoptional",innerType:a})),Ii(t,qt(t._zod.def,{shape:r}))}function Si(e,t=0){if(e.aborted===!0)return!0;for(let i=t;i<e.issues.length;i++)if(e.issues[i]?.continue!==!0)return!0;return!1}function Ud(e,t=0){if(e.aborted===!0)return!0;for(let i=t;i<e.issues.length;i++)if(e.issues[i]?.continue===!1)return!0;return!1}function ol(e,t){return t.map(i=>{var n;return(n=i).path??(n.path=[]),i.path.unshift(e),i})}function nr(e){return typeof e=="string"?e:e?.message}function ll(e){let t=[];for(let i of e??[]){let n=i._zod.def;if(!/_(length|size)$|_equals$/.test(n.check))break;let r=n.maximum??n.length??n.size;r>=0&&t.push([r,i])}return t}function ls(e,t,i){var n;for(let r=t;r<e.length;r++)(n=e[r]).schema??(n.schema=i)}function xn(e,t,i){var n;let r=e.inst?._zod?.traits;r?.has("$ZodType")&&(r.has("$ZodCheck")?(n=e).schema??(n.schema=e.inst):e.schema=e.inst);let a=e.schema===e.inst?void 0:e.schema?._zod.def?.error,s=e.message?e.message:nr(e.inst?._zod.def?.error?.(e))??nr(a?.(e))??nr(t?.error?.(e))??nr(i.customError?.(e))??nr(i.localeError?.(e))??"Invalid input",o={};for(let h of Object.keys(e))h!=="inst"&&h!=="schema"&&h!=="continue"&&h!=="input"&&h!=="__proto__"&&(o[h]=e[h]);return o.path??=[],o.message=s,t?.reportInput&&(o.input=e.input),o}var Od=/[\uD800-\uDBFF]/;function hs(e){let t=e.length;if(!Od.test(e))return t;let i=t;for(let n=0;n<t-1;n++)(e.charCodeAt(n)&64512)==55296&&(e.charCodeAt(n+1)&64512)==56320&&(i--,n++);return i}function cs(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Fd(e){let t=typeof e;switch(t){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";let i=e;if(i&&Object.getPrototypeOf(i)!==Object.prototype&&"constructor"in i&&i.constructor)return i.constructor.name}}return t}function rr(...e){let[t,i,n]=e;return typeof t=="string"?{message:t,code:"custom",input:i,inst:n}:{...t}}function zd(e,t){for(let i in t){let n=Object.getOwnPropertyDescriptor(t,i);n.get?Object.defineProperty(e,i,{...n,enumerable:!1}):kd(e,i,n.value)}}function Ui(e,t,i,n=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:n,value:i}),i}function hl(e,t,i){return Ui(e,t,i,!1)}function cl(e,t){for(let i in e){let n=e[i];Object.defineProperty(t,i,{configurable:!0,enumerable:!0,get(){return Ui(this,i,n(this))},set(r){Ui(this,i,r)}})}return t}function kd(e,t,i){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?i:Ui(this,t,i.bind(this))},set(n){Ui(this,t,n)}})}function Bd(e,t){let i=Object.getPrototypeOf(e);return t in i?void 0:i}var us,yn=!1,Hd={configurable:!0,get(){yn=!0}};function tt(e,t,i){let n=Object.getPrototypeOf(e._zod);t in n&&us!==e._zod?us=void 0:(us=e._zod,Object.defineProperty(n,t,{configurable:!0,get(){Object.defineProperty(this,t,Hd);let r=yn;yn=!1;try{let a=i(this);return yn?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:a}),yn||=r,a}catch(a){throw delete this[t],yn||=r,a}},set(r){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:r})}}))}function Gd(e,t,i,n){let r=Bd(e,t);r&&Object.defineProperty(r,t,{configurable:!0,get(){let a={configurable:!0,writable:!0,enumerable:n,value:void 0};return Object.defineProperty(this,t,a),a.value=i(this),Object.defineProperty(this,t,a),a.value},set(a){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:n,value:a})}})}var Vd="~constantCatch";function Wd(e){let t=()=>e;return t[Vd]=!0,t}var ul,ds={value:void 0,enumerable:!1},dl="captureStackTrace"in Error?Error:null;function jd(e){let t=dl;if(t){let i=t.stackTraceLimit;if(typeof i=="number"){try{t.stackTraceLimit=0}catch{return dl=null,new e}try{return new e}finally{t.stackTraceLimit=i}}}return new e}function J(e,t,i,n){let r={};function a(d){this.def=d,this.constr=u,this.traits=new Set}a.prototype=r;let s=i,o=s&&new WeakSet;function h(d,m){if(d._zod){if(d._zod.traits.has(e))return}else{ds.value=new a(m);try{Object.defineProperty(d,"_zod",ds)}finally{ds.value=void 0}}if(d._zod.traits.add(e),t(d,m),o){let v=Object.getPrototypeOf(d),f=d._zod.constr.prototype,p=v;for(;p&&p!==f;)p=Object.getPrototypeOf(p);let M=p??v;o.has(M)||(o.add(M),zd(M,s))}let g=u.prototype;for(let v in g)Object.prototype.hasOwnProperty.call(g,v)&&(v in d||(d[v]=g[v].bind(d)))}let l=n?.Parent??Object;class c extends l{}Object.defineProperty(c,"name",{value:e});function u(d){let m=n?.Parent?jd(c):this;h(m,d);let g=m._zod.deferred;if(g){for(let f of g)f();m._zod.deferred=void 0}let v=globalThis.__zod_globalConfig?.postProcessor;return v&&v(m),m}return Object.defineProperty(u,"init",{value:h}),Object.defineProperty(u,Symbol.hasInstance,{value:d=>n?.Parent&&d instanceof n.Parent?!0:d?._zod?.traits?.has(e)}),Object.defineProperty(u,"name",{value:e}),u}var en=class extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}},pl=class extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`),this.name="ZodEncodeError"}};(ul=globalThis).__zod_globalConfig??(ul.__zod_globalConfig={});var ui=globalThis.__zod_globalConfig;function Oi(e){return e&&Object.assign(ui,e),ui}function Xd(){let e=this._zod;return e.message??=JSON.stringify(e.def,as,2),e.message}function $d(e){this._zod.message=e}var Zd={get:Xd,set:$d,enumerable:!0,configurable:!0},ps={value:void 0,enumerable:!1},fl=new WeakSet([Object.prototype,Error.prototype]),qd=J("$ZodError",(e,t)=>{e.name="$ZodError",ps.value=t,Object.defineProperty(e,"issues",ps),ps.value=void 0,Object.defineProperty(e,"message",Zd);let i=Object.getPrototypeOf(e);fl.has(i)||(fl.add(i),Object.defineProperty(i,"toString",{configurable:!0,enumerable:!1,get(){let n=()=>this.message;return Object.defineProperty(this,"toString",{value:n,configurable:!0,writable:!0}),n},set(n){Object.defineProperty(this,"toString",{value:n,configurable:!0,writable:!0})}}))});function Yd(e,t,i){return Object.prototype.hasOwnProperty.call(e,t)||(t==="__proto__"?Object.defineProperty(e,t,{value:i(),writable:!0,enumerable:!0,configurable:!0}):e[t]=i()),e[t]}function Kd(e,t=i=>i.message){let i={},n=[];for(let r of e.issues)r.path.length>0?Yd(i,r.path[0],()=>[]).push(t(r)):n.push(t(r));return{formErrors:n,fieldErrors:i}}function Jd(e,t=i=>i.message){let i={_errors:[]},n=(r,a=[])=>{for(let s of r.issues)if(s.code==="invalid_union"&&s.errors.length)s.errors.map(o=>n({issues:o},[...a,...s.path]));else if(s.code==="invalid_key")n({issues:s.issues},[...a,...s.path]);else if(s.code==="invalid_element")n({issues:s.issues},[...a,...s.path]);else{let o=[...a,...s.path];if(o.length===0)i._errors.push(t(s));else{let h=i,l=0;for(;l<o.length;){let c=o[l],u=l===o.length-1;if(c==="_errors"){u&&h._errors.push(t(s)),l++;continue}Object.prototype.hasOwnProperty.call(h,c)||Object.defineProperty(h,c,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});let d=h[c];u&&d._errors.push(t(s)),h=d,l++}}}};return n(e),i}function Gr(e,t){return{callee:t?.callee??e,Err:t?.Err}}var fs=e=>{let t=(i,n,r,a)=>{let s=r?{...r,async:!1}:{async:!1},o=i._zod.run({value:n,issues:[]},s);if(o instanceof Promise)throw new en;if(o.issues.length){let h=new(a?.Err??e)(o.issues.map(l=>xn(l,s,Oi())));throw tl(h,a?.callee??t),h}return o.value};return t},ms=e=>{let t=async(i,n,r,a)=>{let s=r?{...r,async:!0}:{async:!0},o=i._zod.run({value:n,issues:[]},s);if(o instanceof Promise&&(o=await o),o.issues.length){let h=new(a?.Err??e)(o.issues.map(l=>xn(l,s,Oi())));throw tl(h,a?.callee??t),h}return o.value};return t},gs=e=>(t,i,n)=>{let r=n?{...n,async:!1}:{async:!1},a=t._zod.run({value:i,issues:[]},r);if(a instanceof Promise)throw new en;return a.issues.length?ml(e,a.issues,r):{success:!0,data:a.value}};function ml(e,t,i){let n;return{success:!1,get error(){return n||(n=new e(t.map(r=>xn(r,i,Oi()))),t=void 0,i=void 0),n},set error(r){n=r,t=void 0,i=void 0}}}var _s=e=>async(t,i,n)=>{let r=n?{...n,async:!0}:{async:!0},a=t._zod.run({value:i,issues:[]},r);return a instanceof Promise&&(a=await a),a.issues.length?ml(e,a.issues,r):{success:!0,data:a.value}},Qd=Symbol.for("zod.compile.invalid"),ep=Symbol.for("zod.compile.fallback"),tp=((e,t,i)=>{let n=e._zod.bag.validator;if(n!==void 0){if(n(t)!==Qd)return!0;if(n.definite===!0&&i===void 0)return!1}return ip(e,t,i)});function ip(e,t,i){let n=i?{...i,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},r=e._zod.bag.fallbackRun,a;if(r?(n[ep]=!0,a=r({value:t,issues:[]},n)):a=e._zod.run({value:t,issues:[]},n),a instanceof Promise)throw new en;return a.issues.length===0}var np=async(e,t,i)=>{let n=i?{...i,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0},r=e._zod.run({value:t,issues:[]},n);return r instanceof Promise&&(r=await r),r.issues.length===0},rp=e=>{let t=fs(e),i=(n,r,a,s)=>{let o=a?{...a,direction:"backward"}:{direction:"backward"};return t(n,r,o,Gr(i,s))};return i},ap=e=>{let t=fs(e),i=(n,r,a,s)=>t(n,r,a,Gr(i,s));return i},sp=e=>{let t=ms(e),i=async(n,r,a,s)=>{let o=a?{...a,direction:"backward"}:{direction:"backward"};return await t(n,r,o,Gr(i,s))};return i},op=e=>{let t=ms(e),i=async(n,r,a,s)=>await t(n,r,a,Gr(i,s));return i},lp=e=>(t,i,n)=>{let r=n?{...n,direction:"backward"}:{direction:"backward"};return gs(e)(t,i,r)},hp=e=>(t,i,n)=>gs(e)(t,i,n),cp=e=>async(t,i,n)=>{let r=n?{...n,direction:"backward"}:{direction:"backward"};return _s(e)(t,i,r)},up=e=>async(t,i,n)=>_s(e)(t,i,n),dp=/^[cC][0-9a-z]{6,}$/,pp=/^[0-9a-z]+$/,fp=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,mp=/^[0-9a-vA-V]{20}$/,gp=/^[A-Za-z0-9]{27}$/,_p=/^[a-zA-Z0-9_-]{21}$/;function vp(e){return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}var xp=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,yp=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,gl=e=>e?RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Mp=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,bp="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Sp(){return new RegExp(bp,"u")}var Ep=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,wp=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Tp=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Ap=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Rp=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Pp=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Cp=/^https?$/,Lp=/^\+[1-9]\d{6,14}$/,_l="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Np(e){return RegExp(`^${e}$`)}var Dp=Np(_l);function vs(e){let t="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Ip(e){return RegExp(`^${vs(e)}$`)}function Up(e){let t=["Z"];e.offset&&t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");let i=`${vs({precision:e.precision,seconds:!0})}(?:${t.join("|")})`,n=e.local?`${i}|${vs({precision:e.precision})}`:i;return RegExp(`^${_l}T(?:${n})$`)}var Op=/^[\s\S]{0,}$/,Fp=/^-?\d+(?:\.\d+)?$/,zp=/^(?:true|false)$/i,kp=/^[^A-Z]*$/,Bp=/^[^a-z]*$/,Wt=J("$ZodCheck",(e,t)=>{var i;e._zod??={},e._zod.def=t,(i=e._zod).onattach??(i.onattach=[])}),xs=e=>{let t=e.value;return!yd(t)&&t.length!==void 0},Vr={number:"number",bigint:"bigint",object:"date"},vl=J("$ZodCheckLessThan",(e,t)=>{Wt.init(e,t);let i=Vr[typeof t.value];e._zod.check=n=>{(t.inclusive?n.value<=t.value:n.value<t.value)||n.issues.push({origin:Vr[typeof n.value]??i,code:"too_big",maximum:typeof t.value=="object"?t.value.getTime():t.value,input:n.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),xl=J("$ZodCheckGreaterThan",(e,t)=>{Wt.init(e,t);let i=Vr[typeof t.value];e._zod.check=n=>{(t.inclusive?n.value>=t.value:n.value>t.value)||n.issues.push({origin:Vr[typeof n.value]??i,code:"too_small",minimum:typeof t.value=="object"?t.value.getTime():t.value,input:n.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),Hp=J("$ZodCheckMultipleOf",(e,t)=>{Wt.init(e,t),e._zod.check=i=>{if(typeof i.value!=typeof t.value)throw Error("Cannot mix number and bigint in multiple_of check.");(typeof i.value=="bigint"?t.value!==BigInt(0)&&i.value%t.value===BigInt(0):Md(i.value,t.value)===0)||i.issues.push({origin:typeof i.value,code:"not_multiple_of",divisor:t.value,input:i.value,inst:e,continue:!t.abort})}}),Gp=J("$ZodCheckNumberFormat",(e,t)=>{Wt.init(e,t),t.format=t.format||"float64";let i=t.format?.includes("int"),n=i?"int":"number",[r,a]=rl[t.format];e._zod.check=s=>{let o=s.value;if(i){if(!Number.isInteger(o)){s.issues.push({expected:n,format:t.format,code:"invalid_type",continue:!1,input:o,inst:e});return}if(!Number.isSafeInteger(o)){o>0?s.issues.push({input:o,code:"too_big",maximum:2**53-1,note:"Integers must be within the safe integer range.",inst:e,origin:n,inclusive:!0,continue:!t.abort}):s.issues.push({input:o,code:"too_small",minimum:-(2**53-1),note:"Integers must be within the safe integer range.",inst:e,origin:n,inclusive:!0,continue:!t.abort});return}}o<r&&s.issues.push({origin:"number",input:o,code:"too_small",minimum:r,inclusive:!0,inst:e,continue:!t.abort}),o>a&&s.issues.push({origin:"number",input:o,code:"too_big",maximum:a,inclusive:!0,inst:e,continue:!t.abort})}}),Vp=J("$ZodCheckMaxLength",(e,t)=>{var i;Wt.init(e,t),(i=e._zod.def).when??(i.when=xs),e._zod.check=n=>{let r=n.value,a=r.length;if((typeof r=="string"&&a>t.maximum?hs(r):a)<=t.maximum)return;let s=cs(r);n.issues.push({origin:s,code:"too_big",maximum:t.maximum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),Wp=J("$ZodCheckMinLength",(e,t)=>{var i;Wt.init(e,t),(i=e._zod.def).when??(i.when=xs),e._zod.check=n=>{let r=n.value,a=r.length;if((typeof r=="string"&&a>=t.minimum&&a<t.minimum*2?hs(r):a)>=t.minimum)return;let s=cs(r);n.issues.push({origin:s,code:"too_small",minimum:t.minimum,inclusive:!0,input:r,inst:e,continue:!t.abort})}}),jp=J("$ZodCheckLengthEquals",(e,t)=>{var i;Wt.init(e,t),(i=e._zod.def).when??(i.when=xs),e._zod.check=n=>{let r=n.value,a=r.length,s=typeof r=="string"&&a>=t.length&&a<=t.length*2?hs(r):a;if(s===t.length)return;let o=cs(r),h=s>t.length;n.issues.push({origin:o,...h?{code:"too_big",maximum:t.length}:{code:"too_small",minimum:t.length},inclusive:!0,exact:!0,input:n.value,inst:e,continue:!t.abort})}}),Wr=J("$ZodCheckStringFormat",(e,t)=>{var i,n;Wt.init(e,t),t.pattern?(i=e._zod).check??(i.check=r=>{t.pattern.lastIndex=0,t.pattern.test(r.value)||r.issues.push({origin:"string",code:"invalid_format",format:t.format,input:r.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(n=e._zod).check??(n.check=()=>{})}),Xp=J("$ZodCheckRegex",(e,t)=>{Wr.init(e,t),e._zod.check=i=>{t.pattern.lastIndex=0,t.pattern.test(i.value)||i.issues.push({origin:"string",code:"invalid_format",format:"regex",input:i.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),$p=J("$ZodCheckLowerCase",(e,t)=>{t.pattern??=kp,Wr.init(e,t)}),Zp=J("$ZodCheckUpperCase",(e,t)=>{t.pattern??=Bp,Wr.init(e,t)}),qp=J("$ZodCheckIncludes",(e,t)=>{Wt.init(e,t);let i=vn(t.includes);t.pattern=new RegExp(typeof t.position=="number"?`^.{${t.position},}${i}`:i),e._zod.check=n=>{n.value.includes(t.includes,t.position)||n.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:t.includes,input:n.value,inst:e,continue:!t.abort})}}),Yp=J("$ZodCheckStartsWith",(e,t)=>{Wt.init(e,t);let i=RegExp(`^${vn(t.prefix)}.*`);t.pattern??=i,e._zod.check=n=>{n.value.startsWith(t.prefix)||n.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:t.prefix,input:n.value,inst:e,continue:!t.abort})}}),Kp=J("$ZodCheckEndsWith",(e,t)=>{Wt.init(e,t);let i=RegExp(`.*${vn(t.suffix)}$`);t.pattern??=i,e._zod.check=n=>{n.value.endsWith(t.suffix)||n.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:t.suffix,input:n.value,inst:e,continue:!t.abort})}}),Jp=J("$ZodCheckOverwrite",(e,t)=>{Wt.init(e,t),e._zod.check=i=>{i.value=t.tx(i.value)}}),Qp=class{constructor(e=[],t={}){this.content=[],this.indent=0,this.args=e,this.closed=t}indented(e){this.indent+=1;try{e(this)}finally{--this.indent}}write(e){if(typeof e=="function"){e(this,{execution:"sync"}),e(this,{execution:"async"});return}let t=e.split(`
`).filter(r=>r),i=Math.min(...t.map(r=>r.length-r.trimStart().length)),n=t.map(r=>r.slice(i)).map(r=>" ".repeat(this.indent*2)+r);for(let r of n)this.content.push(r)}compile(){let e=Function,t=this?.content??[""];return new e(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed))}},ef={major:4,minor:6,patch:7},ut=J("$ZodType",(e,t)=>{var i;e??={},e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=ef;let n=e._zod.def.checks,r=e._zod.traits.has("$ZodCheck")?[e,...n??[]]:n?.length?[...n]:[];for(let a of r)for(let s of a._zod.onattach)s(e);if(r.length===0)(i=e._zod).deferred??(i.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let a=(o,h,l)=>{if(o.memo)return o;let c=Si(o),u;for(let d of h){if(d._zod.def.when){if(Ud(o)||!d._zod.def.when(o))continue}else if(c)continue;let m=o.issues.length,g=d._zod.check(o);if(g instanceof Promise&&l?.async===!1)throw new en;if(u||g instanceof Promise)u=(u??Promise.resolve()).then(async()=>{await g,o.issues.length!==m&&(ls(o.issues,m,e),c||=Si(o,m))});else{if(o.issues.length===m)continue;ls(o.issues,m,e),c||=Si(o,m)}}return u?u.then(()=>o):o},s=(o,h,l)=>{if(Si(o))return o.aborted=!0,o;let c=a(h,r,l);if(c instanceof Promise){if(l.async===!1)throw new en;return c.then(u=>e._zod.parse(u,l))}return e._zod.parse(c,l)};e._zod.run=(o,h)=>{if(h.skipChecks)return e._zod.parse(o,h);if(h.direction==="backward"){let c=e._zod.parse({value:o.value,issues:[]},{...h,skipChecks:!0});return c instanceof Promise?c.then(u=>s(u,o,h)):s(c,o,h)}let l=e._zod.parse(o,h);if(l instanceof Promise){if(h.async===!1)throw new en;return l.then(c=>a(c,r,h))}return a(l,r,h)}}},{get"~standard"(){return hl(this,"~standard",Ml(this))},set"~standard"(e){Ui(this,"~standard",e)}}),yl=(e,t)=>e.issues.length?{issues:e.issues.map(i=>xn(i,t,Oi()))}:{value:e.value};async function tf(e,t){let i={async:!0};return yl(await e._zod.run({value:t,issues:[]},i),i)}function Ml(e){return{validate:t=>{let i={async:!1};try{let n=e._zod.run({value:t,issues:[]},i);if(!(n instanceof Promise))return yl(n,i)}catch{}return tf(e,t)},vendor:"zod",version:1}}var ys=J("$ZodString",(e,t)=>{ut.init(e,t),e._zod.pattern=t.pattern??Op,e._zod.parse=(i,n)=>{if(t.coerce)try{i.value=String(i.value)}catch{}return typeof i.value=="string"||i.issues.push({expected:"string",code:"invalid_type",input:i.value,inst:e}),i}}),lt=J("$ZodStringFormat",(e,t)=>{Wr.init(e,t),ys.init(e,t)}),nf=J("$ZodGUID",(e,t)=>{t.pattern??=yp,lt.init(e,t)}),rf=J("$ZodUUID",(e,t)=>{if(t.version){let i={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(i===void 0)throw Error(`Invalid UUID version: "${t.version}"`);t.pattern??=gl(i)}else t.pattern??=gl();lt.init(e,t)}),af=J("$ZodEmail",(e,t)=>{t.pattern??=Mp,lt.init(e,t)});function bl(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function sf(e,t){return!("normalize"in t)&&!("hostname"in t)&&!("protocol"in t)?bl(e)||2:of(e,t)}function of(e,t){if(!t.normalize&&t.protocol?.source===Cp.source&&!/^https?:\/\//i.test(e))return 1;try{if(typeof URL<"u"){let i=URL;if(typeof i.parse=="function")return i.parse(e)??2}return new URL(e)}catch{return 2}}var lf=/[\t\n\r]/g;function Sl(e){return e.replace(lf,"")}function hf(e,t){return t.lastIndex=0,t.test(e.hostname)}function cf(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}var uf=J("$ZodURL",(e,t)=>{lt.init(e,t),e._zod.check=i=>{try{let n=i.value.trim(),r=sf(n,t);if(r===1){i.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:i.value,inst:e,continue:!t.abort});return}if(r===2){i.issues.push({code:"invalid_format",format:"url",input:i.value,inst:e,continue:!t.abort});return}if(r===!0){i.value=Sl(n);return}t.hostname&&!hf(r,t.hostname)&&i.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:t.hostname.source,input:i.value,inst:e,continue:!t.abort}),t.protocol&&!cf(r,t.protocol)&&i.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:t.protocol.source,input:i.value,inst:e,continue:!t.abort}),i.value=t.normalize?r.href:Sl(n);return}catch{i.issues.push({code:"invalid_format",format:"url",input:i.value,inst:e,continue:!t.abort})}}}),df=J("$ZodEmoji",(e,t)=>{t.pattern??=Sp(),lt.init(e,t)}),pf=J("$ZodNanoID",(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw Error(`Invalid nanoid length: ${t.length}`);t.pattern??=t.length===void 0?_p:vp(t.length),lt.init(e,t)}),ff=J("$ZodCUID",(e,t)=>{t.pattern??=dp,lt.init(e,t)}),mf=J("$ZodCUID2",(e,t)=>{t.pattern??=pp,lt.init(e,t)}),gf=J("$ZodULID",(e,t)=>{t.pattern??=fp,lt.init(e,t)}),_f=J("$ZodXID",(e,t)=>{t.pattern??=mp,lt.init(e,t)}),vf=J("$ZodKSUID",(e,t)=>{t.pattern??=gp,lt.init(e,t)}),xf=J("$ZodISODateTime",(e,t)=>{t.pattern??=Up(t),lt.init(e,t)}),yf=J("$ZodISODate",(e,t)=>{t.pattern??=Dp,lt.init(e,t)}),Mf=J("$ZodISOTime",(e,t)=>{t.pattern??=Ip(t),lt.init(e,t)}),bf=J("$ZodISODuration",(e,t)=>{t.pattern??=xp,lt.init(e,t)}),Sf=J("$ZodIPv4",(e,t)=>{t.pattern??=Ep,lt.init(e,t)}),Ef=/^[0-9a-fA-F:.]+$/;function El(e){return Ef.test(e)?bl(`http://[${e}]`):!1}var wf=J("$ZodIPv6",(e,t)=>{t.pattern??=wp,lt.init(e,t),e._zod.check=i=>{El(i.value)||i.issues.push({code:"invalid_format",format:"ipv6",input:i.value,inst:e,continue:!t.abort})}}),Tf=J("$ZodCIDRv4",(e,t)=>{t.pattern??=Tp,lt.init(e,t)});function Af(e){let t=e.split("/");if(t.length!==2)return!1;let[i,n]=t;if(!n)return!1;let r=Number(n);return`${r}`!==n||r<0||r>128?!1:El(i)}var Rf=J("$ZodCIDRv6",(e,t)=>{t.pattern??=Ap,lt.init(e,t),e._zod.check=i=>{Af(i.value)||i.issues.push({code:"invalid_format",format:"cidrv6",input:i.value,inst:e,continue:!t.abort})}});function wl(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!=0)return!1;try{return atob(e),!0}catch{return!1}}var Tl=/^[0-9a-zA-Z+/]*={0,2}$/,Pf=J("$ZodBase64",(e,t)=>{t.pattern??=Tl,lt.init(e,t),e._zod.check=i=>{wl(i.value)||i.issues.push({code:"invalid_format",format:"base64",input:i.value,inst:e,continue:!t.abort})}}),Ms=/^[A-Za-z0-9_-]*$/;function Cf(e){if(!Ms.test(e))return!1;let t=e.replace(/[-_]/g,i=>i==="-"?"+":"/");return wl(t.padEnd(Math.ceil(t.length/4)*4,"="))}var Lf=J("$ZodBase64URL",(e,t)=>{t.pattern??=Ms,lt.init(e,t),e._zod.check=i=>{Cf(i.value)||i.issues.push({code:"invalid_format",format:"base64url",input:i.value,inst:e,continue:!t.abort})}}),Nf=J("$ZodE164",(e,t)=>{t.pattern??=Lp,lt.init(e,t)});function Df(e,t=null){try{let i=e.split(".");if(i.length!==3)return!1;let[n]=i;if(!n)return!1;let r=JSON.parse(atob(n));return!("typ"in r&&r?.typ!=="JWT"||!r.alg||t&&(!("alg"in r)||r.alg!==t))}catch{return!1}}var If=J("$ZodJWT",(e,t)=>{lt.init(e,t),e._zod.check=i=>{Df(i.value,t.alg)||i.issues.push({code:"invalid_format",format:"jwt",input:i.value,inst:e,continue:!t.abort})}}),Al=J("$ZodNumber",(e,t)=>{ut.init(e,t),e._zod.pattern=Fp,e._zod.parse=(i,n)=>{if(t.coerce)try{i.value=Number(i.value)}catch{}let r=i.value;if(typeof r=="number"&&!Number.isNaN(r)&&Number.isFinite(r))return i;let a=typeof r=="number"?Number.isNaN(r)?"NaN":Number.isFinite(r)?void 0:String(r):void 0;return i.issues.push({expected:"number",code:"invalid_type",input:r,inst:e,...a?{received:a}:{}}),i}}),Uf=J("$ZodNumberFormat",(e,t)=>{Gp.init(e,t),Al.init(e,t)}),Of=J("$ZodBoolean",(e,t)=>{ut.init(e,t),e._zod.pattern=zp,e._zod.parse=(i,n)=>{if(t.coerce)try{i.value=!!i.value}catch{}let r=i.value;return typeof r=="boolean"||i.issues.push({expected:"boolean",code:"invalid_type",input:r,inst:e}),i}}),Ff=J("$ZodUnknown",(e,t)=>{ut.init(e,t),e._zod.parse=i=>i}),zf=J("$ZodNever",(e,t)=>{ut.init(e,t),e._zod.parse=(i,n)=>(i.issues.push({expected:"never",code:"invalid_type",input:i.value,inst:e}),i)});function kf(e,t){let i=ll(e._zod.def.checks);if(!i.length)return;let n=Math.min(...i.map(a=>a[0])),r=e._zod.parse;e._zod.parse=(a,s)=>{let o=t(a.value);if(o>n&&!s?.skipChecks&&s?.direction!=="backward"){for(let[h,l]of ll(e._zod.def.checks))if(o>h&&l._zod.def.when(a)){let c=a.issues.length;return l._zod.check(a),a.issues[c].continue=!1,ls(a.issues,c,e),a}}return r(a,s)}}var Bf=e=>Array.isArray(e)?e.length:-1;function Rl(e,t,i){e.issues.length&&t.issues.push(...ol(i,e.issues)),t.value[i]=e.value}var Hf=J("$ZodArray",(e,t)=>{ut.init(e,t);let i=ui.memoizer;i?.attach(e),e._zod.parse=(n,r)=>{let a=n.value;if(!Array.isArray(a))return n.issues.push({expected:"array",code:"invalid_type",input:a,inst:e}),n;n.value=i?i.alloc(e,n,Array(a.length),r):Array(a.length);let s=[],o=r?.abortEarly;for(let h=0;h<a.length;h++){let l=a[h],c=t.element._zod.run({value:l,issues:[]},r);if(c instanceof Promise)s.push(c.then(u=>Rl(u,n,h)));else if(Rl(c,n,h),o&&c.issues.length!==0&&Si(c))break}return s.length?Promise.all(s).then(()=>n):n},kf(e,Bf)});function jr(e,t,i,n,r,a){let s=i in n,o=a==="optional";if(s||!o||r!=="optional"){if(e.issues.length){if(r!==void 0&&o&&!s)return;t.issues.push(...ol(i,e.issues))}!s&&r===void 0?e.issues.length||t.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[i]}):e.value===void 0?(s||r==="defaulted"&&!o)&&(t.value[i]=void 0):t.value[i]=e.value}}var Gf=[];function Pl(e){let t=Object.keys(e.shape),i=Object.getOwnPropertySymbols(e.shape),n=i.length?i:Gf,r=n.length?[...t,...n]:t;for(let s of r)if(!e.shape?.[s]?._zod?.traits?.has("$ZodType"))throw Error(`Invalid element at key "${String(s)}": expected a Zod schema`);let a=Ad(e.shape);return{...e,allKeys:r,symbolKeys:n,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(a)}}function Cl(e,t,i,n,r,a,s){let o=[],h=r.keySet,l=r.catchall._zod,c=l.def.type,u=l.optin,d=l.optout,m=0;for(let g in t){if(s&&i.issues.length!==m){if(Si(i,m))break;m=i.issues.length}if(h.has(g))continue;if(g==="__proto__"){c==="never"&&o.push(g);continue}if(c==="never"){o.push(g);continue}let v=l.run({value:t[g],issues:[]},n);v instanceof Promise?e.push(v.then(f=>jr(f,i,g,t,u,d))):jr(v,i,g,t,u,d)}return o.length&&i.issues.push({code:"unrecognized_keys",keys:o,input:t,inst:a,continue:!0}),e.length?Promise.all(e).then(()=>i):i}var Vf=J("$ZodObject",(e,t)=>{ut.init(e,t);let i=Object.getOwnPropertyDescriptor(t,"shape"),n=i?.get?i.get.raw:t.shape??{};if(n){let l=()=>{let c={...n};return Object.defineProperty(t,"shape",{value:c}),l.raw=c,c};l.raw=n,Object.defineProperty(t,"shape",{get:l})}let r=ss(()=>Pl(t));tt(e,"propValues",l=>{let c=l.def.shape,u={};for(let d in c){let m=c[d]._zod;if(m.values){Object.prototype.hasOwnProperty.call(u,d)||Ji(u,d,new Set);for(let g of m.values)u[d].add(g);m.optin!==void 0&&u[d].add(void 0)}}return u});let a=Br,s=t.catchall,o,h=ui.memoizer;h?.attach(e),e._zod.parse=(l,c)=>{o??=r.value;let u=l.value;if(!a(u))return l.issues.push({expected:"object",code:"invalid_type",input:u,inst:e}),l;l.value=h?h.alloc(e,l,{},c):{};let d=[],m=o.shape,g=c?.abortEarly,v=l.issues.length;for(let f of o.allKeys){if(g&&l.issues.length!==v){if(Si(l,v))break;v=l.issues.length}if(f==="__proto__")continue;let p=m[f],M=p._zod.optin,S=p._zod.optout,x=p._zod.run({value:u[f],issues:[]},c);x instanceof Promise?d.push(x.then(w=>jr(w,l,f,u,M,S))):jr(x,l,f,u,M,S)}return s?Cl(d,u,l,c,r.value,e,g===!0):d.length?Promise.all(d).then(()=>l):l}}),Wf=J("$ZodObjectJIT",(e,t)=>{Vf.init(e,t);let i=e._zod.parse,n=ss(()=>Pl(t)),r=ui.memoizer,a=d=>{let m=n.value,g=m.symbolKeys,v=new Qp(["payload","ctx"],{shape:d,inst:e,memo:r,syms:g}),f=x=>`shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`,p=(x,w)=>`
          let ${x}_ab = false;
          for (let i = 0; i < ${x}.issues.length; i++) {
            const iss = ${x}.issues[i];
            iss.path = iss.path ? [${w}, ...iss.path] : [${w}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${x}_ab = true;
          }
          if (${x}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;v.write("const input = payload.value;");let M=Object.create(null),S=0;for(let x of m.allKeys)M[x]=`key_${S++}`;v.write(r?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(let x of m.allKeys){if(x==="__proto__")continue;let w=M[x],A=typeof x=="symbol"?`syms[${g.indexOf(x)}]`:Sd(x),_=`${A} in input`,y=d[x],P=y?._zod?.optin,N=P!==void 0,L=y?._zod?.optout==="optional";if(v.write(`const ${w} = ${f(A)};`),N&&L){let D=P==="optional"?`${w}_present`:`${w}.value !== undefined || ${w}_present`;v.write(`
        const ${w}_present = ${_};
        if (!${w}.issues.length || ${w}_present) {
          if (${w}.issues.length) {${p(w,A)}
          }

          if (${D}) {
            newResult[${A}] = ${w}.value;
          }
        }

      `)}else N?(v.write(`
        if (${w}.issues.length) {${p(w,A)}
        }
      `),P==="defaulted"?v.write(`newResult[${A}] = ${w}.value;`):v.write(`
        if (${w}.value !== undefined || ${_}) {
          newResult[${A}] = ${w}.value;
        }
      `)):v.write(`
        const ${w}_present = ${_};
        if (${w}.issues.length) {${p(w,A)}
        }
        if (!${w}_present && !${w}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${A}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${w}_present) {
          newResult[${A}] = ${w}.value;
        }

      `)}return v.write("payload.value = newResult;"),v.write("return payload;"),v.compile()},s,o=Br,h=!ui.jitless,l=h&&wd.value,c=t.catchall,u;e._zod.parse=(d,m)=>{u??=n.value;let g=d.value;return o(g)?h&&l&&m?.async===!1&&m.jitless!==!0?(s||=a(t.shape),d=s(d,m),c?Cl([],g,d,m,u,e,m?.abortEarly===!0):d):i(d,m):(d.issues.push({expected:"object",code:"invalid_type",input:g,inst:e}),d)}});function Ll(e,t,i,n){for(let a of e)if(a.issues.length===0)return t.value=a.value,t;let r=e.filter(a=>!Si(a));return r.length===1?(t.value=r[0].value,r[0]):(t.issues.push({code:"invalid_union",input:t.value,inst:i,errors:e.map(a=>a.issues.map(s=>xn(s,n,Oi())))}),t)}var jf=J("$ZodUnion",(e,t)=>{ut.init(e,t),tt(e,"optin",n=>n.def.options.some(r=>r._zod.optin==="defaulted")?"defaulted":n.def.options.some(r=>r._zod.optin!==void 0)?"optional":void 0),tt(e,"optout",n=>n.def.options.some(r=>r._zod.optout==="optional")?"optional":void 0),tt(e,"values",n=>{if(n.def.options.every(r=>r._zod.values))return new Set(n.def.options.flatMap(r=>Array.from(r._zod.values)))}),tt(e,"pattern",n=>{if(n.def.options.every(r=>r._zod.pattern)){let r=n.def.options.map(a=>a._zod.pattern);return RegExp(`^(${r.map(a=>os(a.source)).join("|")})$`)}});let i=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(n,r)=>{if(i)return i(n,r);let a=!1,s=[];for(let o of t.options){let h=o._zod.run({value:n.value,issues:[]},r);if(h instanceof Promise)s.push(h),a=!0;else{if(h.issues.length===0)return h;s.push(h)}}return a?Promise.all(s).then(o=>Ll(o,n,e,r)):Ll(s,n,e,r)}}),Xf=J("$ZodIntersection",(e,t)=>{ut.init(e,t),e._zod.parse=(i,n)=>{let r=i.value,a=t.left._zod.run({value:r,issues:[]},n),s=t.right._zod.run({value:r,issues:[]},n);return a instanceof Promise||s instanceof Promise?Promise.all([a,s]).then(([o,h])=>Nl(i,o,h)):Nl(i,a,s)}});function bs(e,t){if(e===t||e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(ir(e)&&ir(t)){let i=Object.keys(t),n=Object.keys(e).filter(a=>i.indexOf(a)!==-1),r={...e,...t};Object.prototype.hasOwnProperty.call(r,"__proto__")&&delete r.__proto__;for(let a of n){if(a==="__proto__")continue;let s=bs(e[a],t[a]);if(!s.valid)return{valid:!1,mergeErrorPath:[a,...s.mergeErrorPath]};r[a]=s.data}return{valid:!0,data:r}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};let i=[];for(let n=0;n<e.length;n++){let r=bs(e[n],t[n]);if(!r.valid)return{valid:!1,mergeErrorPath:[n,...r.mergeErrorPath]};i.push(r.data)}return{valid:!0,data:i}}return{valid:!1,mergeErrorPath:[]}}function Nl(e,t,i){let n=new Map,r,a=new Map,s=(l,c)=>{let u;if(l.code==="unrecognized_keys"&&!l.path?.length)r??=l,u=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){let d=String(l.path[0]);a.has(d)||a.set(d,l),u=[d]}else return!1;for(let d of u)n.has(d)||n.set(d,{}),n.get(d)[c]=!0;return!0};for(let l of t.issues)s(l,"l")||e.issues.push(l);for(let l of i.issues)s(l,"r")||e.issues.push(l);let o=[...n].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(o.length){let l=r?o.filter(c=>r.keys.includes(c)):[];l.length&&e.issues.push({...r,keys:l});for(let c of o)!l.includes(c)&&a.has(c)&&e.issues.push(a.get(c))}let h=bs(t.value,i.value);if(!h.valid){if(Si(e))return e;throw Error(`Unmergable intersection. Error path: ${JSON.stringify(h.mergeErrorPath)}`)}return e.value=h.data,e}var $f=J("$ZodEnum",(e,t)=>{ut.init(e,t);let i=rs(t.entries),n=new Set(i);e._zod.values=n,tt(e,"pattern",r=>{let a=rs(r.def.entries).filter(s=>Td.has(typeof s));return RegExp(a.length?`^(${a.map(s=>vn(s.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,a)=>{let s=r.value;return n.has(s)||r.issues.push({code:"invalid_value",values:i,input:s,inst:e}),r}}),Zf=J("$ZodLiteral",(e,t)=>{ut.init(e,t);let i=new Set(t.values);e._zod.values=i,tt(e,"pattern",n=>{let r=n.def.values;return RegExp(r.length?`^(${r.map(a=>typeof a=="string"?vn(a):a?vn(a.toString()):String(a)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(n,r)=>{let a=n.value;return i.has(a)||n.issues.push({code:"invalid_value",values:t.values,input:a,inst:e}),n}}),qf=J("$ZodTransform",(e,t)=>{ut.init(e,t),e._zod.optin="optional",ui.memoizer?.guard(e),e._zod.parse=(i,n)=>{if(n.direction==="backward")throw new pl(e.constructor.name);let r=t.transform(i.value,i);if(n.async)return(r instanceof Promise?r:Promise.resolve(r)).then(a=>(i.value=a,i));if(r instanceof Promise)throw new en;return i.value=r,i}});function Dl(e,t){return e.value=t.issues.length?void 0:t.value,e}var Il=J("$ZodOptional",(e,t)=>{ut.init(e,t),tt(e,"optin",i=>i.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",tt(e,"values",i=>{let n=i.def.innerType._zod.values;return n?new Set([...n,void 0]):void 0}),tt(e,"pattern",i=>{let n=i.def.innerType._zod.pattern;return n?RegExp(`^(${os(n.source)})?$`):void 0}),e._zod.parse=(i,n)=>{if(i.value===void 0){if(t.innerType._zod.optin!=="defaulted")return i;let r=t.innerType._zod.run({value:i.value,issues:[]},n);return r instanceof Promise?r.then(a=>Dl(i,a)):Dl(i,r)}return t.innerType._zod.run(i,n)}}),Yf=J("$ZodExactOptional",(e,t)=>{Il.init(e,t),tt(e,"values",i=>i.def.innerType._zod.values),tt(e,"pattern",i=>i.def.innerType._zod.pattern),e._zod.parse=(i,n)=>t.innerType._zod.run(i,n)}),Kf=J("$ZodNullable",(e,t)=>{ut.init(e,t),tt(e,"optin",i=>i.def.innerType._zod.optin),tt(e,"optout",i=>i.def.innerType._zod.optout),tt(e,"pattern",i=>{let n=i.def.innerType._zod.pattern;return n?RegExp(`^(${os(n.source)}|null)$`):void 0}),tt(e,"values",i=>i.def.innerType._zod.values?new Set([...i.def.innerType._zod.values,null]):void 0),e._zod.parse=(i,n)=>i.value===null?i:t.innerType._zod.run(i,n)}),Jf=J("$ZodDefault",(e,t)=>{ut.init(e,t),e._zod.optin="defaulted",tt(e,"values",i=>i.def.innerType._zod.values),e._zod.parse=(i,n)=>{if(n.direction==="backward")return t.innerType._zod.run(i,n);if(i.value===void 0)return i.value=t.defaultValue,i;let r=t.innerType._zod.run(i,n);return r instanceof Promise?r.then(a=>Ul(a,t)):Ul(r,t)}});function Ul(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}var Qf=J("$ZodPrefault",(e,t)=>{ut.init(e,t),e._zod.optin="defaulted",tt(e,"values",i=>i.def.innerType._zod.values),e._zod.parse=(i,n)=>(n.direction==="backward"||i.value===void 0&&(i.value=t.defaultValue),t.innerType._zod.run(i,n))}),em=J("$ZodNonOptional",(e,t)=>{ut.init(e,t),tt(e,"values",i=>{let n=i.def.innerType._zod.values;return n?new Set([...n].filter(r=>r!==void 0)):void 0}),e._zod.parse=(i,n)=>{let r=t.innerType._zod.run(i,n);return r instanceof Promise?r.then(a=>Ol(a,e)):Ol(r,e)}});function Ol(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t}),e}function Fl(e,t,i,n){return t.issues.length?(e.value=i.catchValue({...t,value:e.value,error:{issues:t.issues.map(r=>xn(r,n,Oi()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}var tm=J("$ZodCatch",(e,t)=>{ut.init(e,t),tt(e,"optin",i=>i.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),tt(e,"optout",i=>i.def.innerType._zod.optout),tt(e,"values",i=>i.def.innerType._zod.values),e._zod.parse=(i,n)=>{if(n.direction==="backward")return t.innerType._zod.run(i,n);let r=t.innerType._zod.run({value:i.value,issues:[]},n);return r instanceof Promise?r.then(a=>Fl(i,a,t,n)):Fl(i,r,t,n)}}),im=J("$ZodPipe",(e,t)=>{ut.init(e,t),tt(e,"values",i=>i.def.in._zod.values),tt(e,"optin",i=>i.def.in._zod.optin),tt(e,"optout",i=>i.def.out._zod.optout),tt(e,"propValues",i=>i.def.in._zod.propValues),e._zod.parse=(i,n)=>{if(n.direction==="backward"){let a=t.out._zod.run(i,n);return a instanceof Promise?a.then(s=>Xr(s,t.in,n)):Xr(a,t.in,n)}let r=t.in._zod.run(i,n);return r instanceof Promise?r.then(a=>Xr(a,t.out,n)):Xr(r,t.out,n)}});function Xr(e,t,i){return e.issues.some(n=>n.code!=="unrecognized_keys")?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},i)}var nm=J("$ZodReadonly",(e,t)=>{ut.init(e,t),tt(e,"propValues",i=>i.def.innerType._zod.propValues),tt(e,"values",i=>i.def.innerType._zod.values),tt(e,"optin",i=>i.def.innerType?._zod?.optin),tt(e,"optout",i=>i.def.innerType?._zod?.optout),e._zod.parse=(i,n)=>{if(n.direction==="backward")return t.innerType._zod.run(i,n);let r=t.innerType._zod.run(i,n);return r instanceof Promise?r.then(zl):zl(r)}});function zl(e){return e.memo||(e.value=Object.freeze(e.value)),e}var rm=J("$ZodCustom",(e,t)=>{Wt.init(e,t),ut.init(e,t),e._zod.parse=(i,n)=>i,e._zod.check=i=>{let n=i.value,r=t.fn(n);if(r instanceof Promise)return r.then(a=>kl(a,i,n,e));kl(r,i,n,e)}});function kl(e,t,i,n){if(!e){let r={code:"custom",input:i,inst:n,path:[...n._zod.def.path??[]],continue:!n._zod.def.abort};n._zod.def.params&&(r.params=n._zod.def.params),t.issues.push(rr(r))}}var am=class extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}},Ss="~memo",Bl=[];function Hl(e){return typeof e=="object"&&!!e}function Es(e){return e.map(t=>t.path?{...t,path:t.path.slice()}:{...t})}var Gl=new WeakMap,ar=0,$r=1,sr=2;function Zr(e,t,i){let n=Gl.get(e);if(n!==void 0)return n?sr:ar;if(t.has(e))return sr;t.add(e);let r=ar,a=l=>{if(r!==sr&&l?._zod){let c=Zr(l,t,i);c>r&&(r=c)}},s=(l,c)=>{let u=ar;for(let d of Reflect.ownKeys(l)){let m=Object.getOwnPropertyDescriptor(l,d);if(c&&!m.enumerable)continue;let g=m.get?$r:m.value?._zod?Zr(m.value,t,i):ar;g>u&&(u=g)}return u},o=l=>{l>r&&(r=l)},h=e._zod.def;switch(h.type){case"object":{let l=Jo(h);o(l?s(l,!0):$r),a(h.catchall);break}case"array":a(h.element);break;case"tuple":for(let l of h.items)a(l);a(h.rest);break;case"record":case"map":a(h.keyType),a(h.valueType);break;case"set":a(h.valueType);break;case"union":for(let l of h.options)a(l);break;case"intersection":a(h.left),a(h.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":a(h.innerType);break;case"pipe":a(h.in),a(h.out);break;case"function":a(h.input),a(h.output);break;case"lazy":{let l=h._cachedInner??(i?e._zod.innerType:void 0);o(l?Zr(l,t,!1):$r);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(let l in h){let c=Object.getOwnPropertyDescriptor(h,l);if(!c||c.get)continue;let u=c.value;if(u&&typeof u=="object"){if(u._zod)a(u);else if(Array.isArray(u))for(let d of u)a(d)}}}return t.delete(e),sm(e,r)}function sm(e,t){return t!==$r&&Gl.set(e,t===sr),t}function om(e,t){let i=e.buckets.get(t);return i||(i=new WeakMap,e.buckets.set(t,i)),i}var qr,Yr=[],lm={alloc(e,t,i){let n=qr;if(!n)return i;qr=void 0;let r={value:i,issues:null};return n.set(t.value,r),Yr.push(r),i},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let i=e._zod.parse,n=(r,a)=>{if(a.direction!=="backward"&&cm(a,r.value))throw new am;return i(r,a)};e._zod.parse=n,e._zod.run===i&&(e._zod.run=n)})},attach(e){var t;let i,n=!1,r,a;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{let s=e._zod.parse,o=(h,l)=>{if(i===void 0){let p=Zr(e,new Set,!1);if(p===ar)return e._zod.parse=s,e._zod.run===o&&(e._zod.run=s),s(h,l);p===sr||n?i=!0:n=!0}let c=h.value;if(!Hl(c))return s(h,l);let u=l[Ss];u||(u={buckets:new WeakMap,backEdges:void 0},l[Ss]=u);let d;r===l?d=a:(d=om(u,e),r=l,a=d);let m=d.get(c);if(m)return h.value=m.value,m.issues?m.issues.length&&h.issues.push(...Es(m.issues)):(h.memo=!0,u.backEdges??(u.backEdges=new WeakSet),u.backEdges.add(m.value)),h;qr=d;let g=Yr.length,v=s(h,l);qr=void 0;let f=Yr.length>g?Yr.pop():void 0;return v instanceof Promise?v.then(p=>(f&&(f.issues=p.issues.length?Es(p.issues):Bl),p)):(f&&(f.issues=v.issues.length?Es(v.issues):Bl),v)};e._zod.parse=o,e._zod.run===s&&(e._zod.run=o)})}};function hm(){return lm}function cm(e,t){let i=e[Ss]?.backEdges;return i!==void 0&&Hl(t)&&i.has(t)}var um=()=>{let e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function t(a){return e[a]??null}let i={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},n={nan:"NaN"};function r(a,s){return a==="number"&&typeof s=="number"&&!Number.isFinite(s)?String(s):n[a]??a}return a=>{switch(a.code){case"invalid_type":return`Invalid input: expected ${r(a.expected)}, received ${r(Fd(a.input),a.input)}`;case"invalid_value":return a.values.length===1?`Invalid input: expected ${nl(a.values[0])}`:`Invalid option: expected one of ${Ko(a.values,"|")}`;case"too_big":{let s=a.exact?"exactly ":a.inclusive?"<=":"<",o=t(a.origin);return o?`Too big: expected ${a.origin??"value"} to have ${s}${a.maximum.toString()} ${o.unit??"elements"}`:`Too big: expected ${a.origin??"value"} to be ${s}${a.maximum.toString()}`}case"too_small":{let s=a.exact?"exactly ":a.inclusive?">=":">",o=t(a.origin);return o?`Too small: expected ${a.origin} to have ${s}${a.minimum.toString()} ${o.unit}`:`Too small: expected ${a.origin} to be ${s}${a.minimum.toString()}`}case"invalid_format":{let s=a;return s.format==="starts_with"?`Invalid string: must start with "${s.prefix}"`:s.format==="ends_with"?`Invalid string: must end with "${s.suffix}"`:s.format==="includes"?`Invalid string: must include "${s.includes}"`:s.format==="regex"?`Invalid string: must match pattern ${s.pattern}`:`Invalid ${i[s.format]??a.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${a.divisor}`;case"unrecognized_keys":return`Unrecognized key${a.keys.length>1?"s":""}: ${Ko(a.keys,", ")}`;case"invalid_key":return`Invalid key in ${a.origin}`;case"invalid_union":return a.options&&Array.isArray(a.options)&&a.options.length>0?`Invalid discriminator value. Expected ${a.options.map(s=>`'${s}'`).join(" | ")}`:a.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${a.origin}`;default:return"Invalid input"}}};function dm(){return{localeError:um()}}var Vl,pm=class{constructor(){this._map=new WeakMap,this._idmap=new Map}add(e,...t){let i=t[0];return this._map.set(e,i),i&&typeof i=="object"&&"id"in i&&this._idmap.set(i.id,e),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(e){let t=this._map.get(e);return t&&typeof t=="object"&&"id"in t&&this._idmap.delete(t.id),this._map.delete(e),this}get(e){let t=e._zod.parent;if(t){let i={...this.get(t)??{}};delete i.id;let n={...i,...this._map.get(e)};return Object.keys(n).length?n:void 0}return this._map.get(e)}has(e){return this._map.has(e)}};function fm(){return new pm}(Vl=globalThis).__zod_globalRegistry??(Vl.__zod_globalRegistry=fm());var or=globalThis.__zod_globalRegistry;function Wl(e){return e.checks&&=[...e.checks],e}function mm(e,t){return new e(Wl({type:"string",...be(t)}))}function gm(e,t){return new e({type:"string",format:"email",check:"string_format",abort:!1,...be(t)})}function _m(e,t){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...be(t)})}function vm(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...be(t)})}function xm(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...be(t)})}function ym(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...be(t)})}function Mm(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...be(t)})}function bm(e,t){return new e({type:"string",format:"url",check:"string_format",abort:!1,...be(t)})}function Sm(e,t){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...be(t)})}function Em(e,t){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...be(t)})}function wm(e,t){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...be(t)})}function Tm(e,t){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...be(t)})}function Am(e,t){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...be(t)})}function Rm(e,t){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...be(t)})}function Pm(e,t){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...be(t)})}function Cm(e,t){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...be(t)})}function Lm(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...be(t)})}function Nm(e,t){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...be(t)})}function Dm(e,t){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...be(t)})}function Im(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...be(t)})}function Um(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...be(t)})}function Om(e,t){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...be(t)})}function Fm(e,t){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...be(t)})}function zm(e,t){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...be(t)})}function km(e,t){return new e({type:"string",format:"date",check:"string_format",...be(t)})}function Bm(e,t){return new e({type:"string",format:"time",check:"string_format",precision:null,...be(t)})}function Hm(e,t){return new e({type:"string",format:"duration",check:"string_format",...be(t)})}function Gm(e,t){return new e(Wl({type:"number",checks:[],...be(t)}))}function Vm(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...be(t)})}function Wm(e,t){return new e({type:"boolean",...be(t)})}function jm(e){return new e({type:"unknown"})}function Xm(e,t){return new e({type:"never",...be(t)})}function jl(e,t){return new vl({check:"less_than",...be(t),value:e,inclusive:!1})}function ws(e,t){return new vl({check:"less_than",...be(t),value:e,inclusive:!0})}function Xl(e,t){return new xl({check:"greater_than",...be(t),value:e,inclusive:!1})}function Ts(e,t){return new xl({check:"greater_than",...be(t),value:e,inclusive:!0})}function $l(e,t){return new Hp({check:"multiple_of",...be(t),value:e})}function Zl(e,t){return new Vp({check:"max_length",...be(t),maximum:e})}function Kr(e,t){return new Wp({check:"min_length",...be(t),minimum:e})}function ql(e,t){return new jp({check:"length_equals",...be(t),length:e})}function $m(e,t){return new Xp({check:"string_format",format:"regex",...be(t),pattern:e})}function Zm(e){return new $p({check:"string_format",format:"lowercase",...be(e)})}function qm(e){return new Zp({check:"string_format",format:"uppercase",...be(e)})}function Ym(e,t){return new qp({check:"string_format",format:"includes",...be(t),includes:e})}function Km(e,t){return new Yp({check:"string_format",format:"starts_with",...be(t),prefix:e})}function Jm(e,t){return new Kp({check:"string_format",format:"ends_with",...be(t),suffix:e})}function Mn(e){return new Jp({check:"overwrite",tx:e})}function Qm(e){return Mn(t=>t.normalize(e))}function eg(){return Mn(e=>e.trim())}function tg(){return Mn(e=>e.toLowerCase())}function ig(){return Mn(e=>e.toUpperCase())}function ng(){return Mn(e=>Ed(e))}function rg(e,t,i){return new e({type:"array",element:t,...be(i)})}function ag(e,t,i){return new e({type:"custom",check:"custom",fn:t,...be(i)})}function sg(e,t){let i=og(n=>(n.addIssue=r=>{if(typeof r=="string")n.issues.push(rr(r,n.value,i._zod.def));else{let a=r;a.fatal&&(a.continue=!1),a.code??="custom","input"in a||(a.input=n.value),a.inst??=i,a.continue??=!i._zod.def.abort,n.issues.push(rr(a))}},e(n.value,n)),t);return i}function og(e,t){let i=new Wt({check:"custom",...be(t)});return i._zod.check=e,i}function lr(e,...t){for(let i of t)for(let n of Reflect.ownKeys(i))Object.prototype.propertyIsEnumerable.call(i,n)&&Ji(e,n,i[n]);return e}function Yl(e){let t=e?.target??"draft-2020-12";return t==="draft-4"&&(t="draft-04"),t==="draft-7"&&(t="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??or,target:t,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Fi(e,t,i,n,r){let a=typeof t.unrepresentable=="function"?t.unrepresentable({zodSchema:e,path:n.path,message:r}):t.unrepresentable;if(a==="any")return!1;if(a===void 0||a==="throw")throw Error(r);return Object.assign(i,a),!0}function Pt(e,t,i={path:[],schemaPath:[]}){var n;let r=e._zod.def,a=t.seen.get(e);if(a)return a.count++,i.schemaPath.includes(e)&&(a.cycle=i.path),a.schema;let s={schema:{},count:1,cycle:void 0,path:i.path};t.seen.set(e,s),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;let o=e._zod.toJSONSchema?.();if(o)s.schema=o;else{let l={...i,schemaPath:[...i.schemaPath,e],path:i.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,s.schema,l);else{let u=s.schema,d=t.processors[r.type];if(!d)throw Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);d(e,t,u,l)}let c=e._zod.parent;c&&(s.ref||=c,Pt(c,t,l),t.seen.get(c).isParent=!0)}let h=t.metadataRegistry.get(e);return h&&lr(s.schema,h),t.io==="input"&&kt(e)&&(delete s.schema.examples,delete s.schema.default),t.io==="input"&&"_prefault"in s.schema&&((n=s.schema).default??(n.default=s.schema._prefault)),delete s.schema._prefault,t.seen.get(e).schema}function Kl(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Jl(e,t){let i=e.seen.get(t);if(!i)throw Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;let n=new Map;for(let s of e.seen.entries()){let o=e.metadataRegistry.get(s[0])?.id;if(o){let h=n.get(o);if(h&&h!==s[0])throw Error(`Duplicate schema id "${o}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);n.set(o,s[0])}}let r=s=>{let o=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){let c=e.external.registry.get(s[0])?.id,u=e.external.uri??(m=>m);if(c)return{ref:u(c)};let d=s[1].defId??s[1].schema.id??`schema${e.counter++}`;return s[1].defId=d,{defId:d,ref:`${u("__shared")}#/${o}/${Kl(d)}`}}let h=`#/${o}/`;if(s[1]===i&&!s[1].schema.id)return{ref:"#"};let l=s[1].schema.id??`__schema${e.counter++}`;return{defId:l,ref:h+Kl(l)}},a=s=>{if(s[1].schema.$ref)return;let o=s[1],{ref:h,defId:l}=r(s);o.def={...o.schema},l&&(o.defId=l);let c=o.schema;for(let u in c)delete c[u];c.$ref=h};if(e.cycles==="throw")for(let s of e.seen.entries()){let o=s[1];if(o.cycle)throw Error(`Cycle detected: #/${o.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(let s of e.seen.entries()){let o=s[1];if(t===s[0])a(s);else{if(e.external){let h=e.external.registry.get(s[0])?.id;if(t!==s[0]&&h){a(s);continue}}(e.metadataRegistry.get(s[0])?.id||o.cycle||o.count>1&&e.reused==="ref")&&a(s)}}e.external&&(e.sharedDefsExtractedFor=e.external)}function Ql(e){let t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;let i=[];for(let n of t){if(!n||typeof n!="object")return;Ql(n);let r=Object.keys(n);if(r.length!==1||r[0]!=="type")return;let a=n.type;for(let s of Array.isArray(a)?a:[a]){if(typeof s!="string")return;i.includes(s)||i.push(s)}}delete e.anyOf,e.type=i.length===1?i[0]:i}var eh=new Set(["type","properties","required","additionalProperties"]),th=["oneOf","anyOf"];function ih(e){let t=e.additionalProperties;return t===void 0||t===!1||typeof t!="object"||!t?null:Object.keys(t).length?t:null}function As(e){let t=[];for(let a of e){if(typeof a!="object"||a.type!=="object")return null;for(let s in a)if(!eh.has(s))return null;t.push(a)}let i={},n=new Set;for(let a of t){for(let s in a.properties){if(Object.prototype.hasOwnProperty.call(i,s))continue;let o=[];for(let h of t){let l=h.properties?.[s]??ih(h);l!=null&&(o.some(c=>JSON.stringify(c)===JSON.stringify(l))||o.push(l))}Ji(i,s,o.length===1?o[0]:As(o)??{allOf:o})}for(let s of a.required??[])n.add(s)}let r={type:"object",properties:i};if(n.size&&(r.required=[...n]),t.every(a=>a.additionalProperties===!1))r.additionalProperties=!1;else{let a=[];for(let s of t){let o=ih(s);o&&!a.some(h=>JSON.stringify(h)===JSON.stringify(o))&&a.push(o)}a.length===1?r.additionalProperties=a[0]:a.length>1&&(r.additionalProperties={allOf:a})}return r}function lg(e){let t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(let r of eh)if(r in e)return;let i=t.filter(r=>th.some(a=>Array.isArray(r[a]))),n=null;if(!i.length)n=As(t);else{let r=i[0],a=th.find(h=>Array.isArray(r[h]));if(Object.keys(r).length!==1)return;let s=t.filter(h=>h!==r),o=r[a].map(h=>As([...s,h]));if(o.some(h=>!h))return;n={[a]:o}}n&&(delete e.allOf,lr(e,n))}function nh(e,t){let i=e.seen.get(t);if(!i)throw Error("Unprocessed schema. This is a bug in Zod.");let n=o=>{let h=e.seen.get(o);if(h.ref===null)return;let l=h.def??h.schema,c={...l},u=h.ref;if(h.ref=null,u){n(u);let m=e.seen.get(u),g=m.schema;if(g.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(g)):lr(l,g),lr(l,c),o._zod.parent===u)for(let v in l)v!=="$ref"&&v!=="allOf"&&(v in c||delete l[v]);if(g.$ref&&m.def)for(let v in l)v!=="$ref"&&v!=="allOf"&&v in m.def&&JSON.stringify(l[v])===JSON.stringify(m.def[v])&&delete l[v]}let d=o._zod.parent;if(d&&d!==u){n(d);let m=e.seen.get(d);if(m?.schema.$ref&&(l.$ref=m.schema.$ref,m.def))for(let g in l)g!=="$ref"&&g!=="allOf"&&g in m.def&&JSON.stringify(l[g])===JSON.stringify(m.def[g])&&delete l[g]}e.override({zodSchema:o,jsonSchema:l,path:h.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(let o of[...e.seen.entries()].reverse())n(o[0]);if(e.target!=="openapi-3.0")for(let o of e.seen.entries())Ql(o[1].def??o[1].schema);for(let o of e.deferred)o();if(e.intersections.length){let o=new Map;for(let h of e.seen.values())for(let l of[h.schema,h.def]){let c=l?.allOf;if(!Array.isArray(c))continue;let u=o.get(c);u?u.push(l):o.set(c,[l])}for(let h of e.intersections)for(let l of o.get(h)??[])lg(l)}}let r={};if(e.target==="draft-2020-12"?r.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?r.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?r.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){let o=e.external.registry.get(t)?.id;if(!o)throw Error("Schema is missing an `id` property");r.$id=e.external.uri(o)}lr(r,i.defId?i.schema:i.def??i.schema);let a=e.metadataRegistry.get(t)?.id;a!==void 0&&r.id===a&&delete r.id;let s=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(let o of e.seen.entries()){let h=o[1];h.def&&h.defId&&(h.def.id===h.defId&&delete h.def.id,Ji(s,h.defId,h.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(s).length>0&&(e.target==="draft-2020-12"?r.$defs=s:r.definitions=s);try{let o=JSON.parse(JSON.stringify(r));return Object.defineProperty(o,"~standard",{value:{...t["~standard"],jsonSchema:{input:Jr(t,"input",e.processors),output:Jr(t,"output",e.processors)}},enumerable:!1,writable:!1}),o}catch{throw Error("Error converting schema to JSON.")}}function kt(e,t){let i=t??{seen:new Set};if(i.seen.has(e))return!1;i.seen.add(e);let n=e._zod.def;if(n.type==="transform")return!0;if(n.type==="array")return kt(n.element,i);if(n.type==="set")return kt(n.valueType,i);if(n.type==="lazy")return kt(n.getter(),i);if(n.type==="promise"||n.type==="optional"||n.type==="nonoptional"||n.type==="nullable"||n.type==="readonly"||n.type==="default"||n.type==="prefault"||n.type==="catch")return kt(n.innerType,i);if(n.type==="intersection")return kt(n.left,i)||kt(n.right,i);if(n.type==="record"||n.type==="map")return kt(n.keyType,i)||kt(n.valueType,i);if(n.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:kt(n.in,i)||kt(n.out,i);if(n.type==="object"){for(let r in n.shape)if(kt(n.shape[r],i))return!0;return!1}if(n.type==="union"){for(let r of n.options)if(kt(r,i))return!0;return!1}if(n.type==="tuple"){for(let r of n.items)if(kt(r,i))return!0;return!!(n.rest&&kt(n.rest,i))}return!1}var hg=(e,t={})=>i=>{let n=Yl({...i,processors:t});return Pt(e,n),Jl(n,e),nh(n,e)},Jr=(e,t,i={})=>n=>{let{libraryOptions:r,target:a}=n??{},s=Yl({...r??{},target:a,io:t,processors:i});return Pt(e,s),Jl(s,e),nh(s,e)},bn=(e,t,i)=>{(e[t]===void 0||i>e[t])&&(e[t]=i)},Sn=(e,t,i)=>{(e[t]===void 0||i<e[t])&&(e[t]=i)},rh=(e,t)=>{bn(e,"minimum",t),Sn(e,"maximum",t)},ah=(e,t)=>{e.multipleOf??=[],e.multipleOf.includes(t)||e.multipleOf.push(t)},sh=(e,t)=>{e.patterns??=new Set,e.patterns.add(t)},oh=(e,t)=>{e.mime=e.mime?e.mime.filter(i=>t.includes(i)):[...t]},lh=(e,t)=>{e.format=t,t.includes("int")&&(e.isInt=!0)},hh=(e,t)=>bn(e,"minimum",t.minimum),ch=(e,t)=>Sn(e,"maximum",t.maximum),uh=e=>(t,i)=>{lh(t,i.format);let[n,r]=e[i.format];bn(t,"minimum",n),Sn(t,"maximum",r)},cg={greater_than:(e,t)=>bn(e,t.inclusive?"minimum":"exclusiveMinimum",t.value),less_than:(e,t)=>Sn(e,t.inclusive?"maximum":"exclusiveMaximum",t.value),multiple_of:(e,t)=>ah(e,t.value),number_format:uh(rl),bigint_format:uh(Rd),min_length:hh,max_length:ch,length_equals:(e,t)=>rh(e,t.length),min_size:hh,max_size:ch,size_equals:(e,t)=>rh(e,t.size),string_format:(e,t)=>{lh(e,t.format),t.pattern&&sh(e,t.pattern),(t.format==="base64"||t.format==="base64url")&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>oh(e,t.mime)};function di(e){let t={},i=e._zod.def,n=e._zod.traits.has("$ZodCheck")?[e,...i.checks??[]]:i.checks??[];for(let a of n)cg[a._zod.def.check]?.(t,a._zod.def);let r=e._zod.bag;r.minimum!==void 0&&bn(t,"minimum",r.minimum),r.exclusiveMinimum!==void 0&&bn(t,"exclusiveMinimum",r.exclusiveMinimum),r.maximum!==void 0&&Sn(t,"maximum",r.maximum),r.exclusiveMaximum!==void 0&&Sn(t,"exclusiveMaximum",r.exclusiveMaximum),r.multipleOf!==void 0&&ah(t,r.multipleOf),r.format!==void 0&&(t.format??=r.format,r.format.includes("int")&&(t.isInt=!0)),r.mime&&oh(t,r.mime);for(let a of r.patterns??[])sh(t,a);return t}var ug={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},dg=new Map([[Tl,Rp],[Ms,Pp]]),pg=e=>dg.get(e)??e,fg=(e,t,i,n)=>{let r=i;r.type="string";let{minimum:a,maximum:s,format:o,patterns:h,contentEncoding:l,laxFormat:c}=di(e);if(typeof a=="number"&&(r.minLength=a),typeof s=="number"&&(r.maxLength=s),o&&(r.format=ug[o]??o,r.format===""&&delete r.format,(o==="time"||c)&&delete r.format),l&&(r.contentEncoding=l),h&&h.size>0){let u=[...h].map(pg);u.length===1?r.pattern=u[0].source:u.length>1&&(r.allOf=[...u.map(d=>({...t.target==="draft-07"||t.target==="draft-04"||t.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))])}},mg=(e,t,i,n)=>{let r=i,{minimum:a,maximum:s,multipleOf:o,exclusiveMaximum:h,exclusiveMinimum:l,isInt:c}=di(e);r.type=c?"integer":"number";let u=typeof l=="number"&&l>=(a??-1/0),d=typeof h=="number"&&h<=(s??1/0),m=t.target==="draft-04"||t.target==="openapi-3.0";if(u?m?(r.minimum=l,r.exclusiveMinimum=!0):r.exclusiveMinimum=l:typeof a=="number"&&(r.minimum=a),d?m?(r.maximum=h,r.exclusiveMaximum=!0):r.exclusiveMaximum=h:typeof s=="number"&&(r.maximum=s),o){let g=new Set;for(let p of o)Number.isFinite(p)&&p!==0?g.add(Math.abs(p)):Fi(e,t,r,n,`A multipleOf divisor of ${p} cannot be represented in JSON Schema`);let[v,...f]=g;v!==void 0&&(r.multipleOf=v),f.length&&(r.allOf=[...r.allOf??[],...f.map(p=>({multipleOf:p}))])}},gg=(e,t,i,n)=>{i.type="boolean"},_g=(e,t,i,n)=>{i.not={}},vg=(e,t,i,n)=>{let r=rs(e._zod.def.entries);r.length===0?i.not={}:(r.every(a=>typeof a=="number")&&(i.type="number"),r.every(a=>typeof a=="string")&&(i.type="string"),i.enum=r)},xg=(e,t,i,n)=>{let r=e._zod.def;if(r.values.length===0){i.not={};return}let a=[];for(let s of r.values)if(s===void 0){if(Fi(e,t,i,n,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof s=="bigint"){if(Fi(e,t,i,n,"BigInt literals cannot be represented in JSON Schema"))return;a.push(Number(s))}else a.push(s);if(a.length!==0)if(a.length===1){let s=a[0];i.type=s===null?"null":typeof s,t.target==="draft-04"||t.target==="openapi-3.0"?i.enum=[s]:i.const=s}else a.every(s=>typeof s=="number")&&(i.type="number"),a.every(s=>typeof s=="string")&&(i.type="string"),a.every(s=>typeof s=="boolean")&&(i.type="boolean"),a.every(s=>s===null)&&(i.type="null"),i.enum=a},yg=(e,t,i,n)=>{Fi(e,t,i,n,"Custom types cannot be represented in JSON Schema")},Mg=(e,t,i,n)=>{Fi(e,t,i,n,"Transforms cannot be represented in JSON Schema")},bg=(e,t,i,n)=>{let r=i,a=e._zod.def,{minimum:s,maximum:o}=di(e);typeof s=="number"&&(r.minItems=s),typeof o=="number"&&(r.maxItems=o),r.type="array",r.items=Pt(a.element,t,{...n,path:[...n.path,"items"]})};function Rs(e){let t=e._zod.def;return t.type==="pipe"&&t.in._zod.traits.has("$ZodTransform")?Rs(t.out):t.type==="catch"?Rs(t.innerType):e._zod.optin}var Sg=(e,t,i,n)=>{let r=i,a=e._zod.def,s=a.shape;if(Object.getOwnPropertySymbols(s).length&&Fi(e,t,r,n,"Symbol keys cannot be represented in JSON Schema"))return;r.type="object",r.properties={};for(let h in s)Ji(r.properties,h,Pt(s[h],t,{...n,path:[...n.path,"properties",h]}));let o=[];for(let h of Object.keys(s)){let l=a.shape[h];(t.io==="input"?Rs(l)===void 0:l._zod.optout===void 0)&&o.push(h)}o.length>0&&(r.required=o),a.catchall?._zod.def.type==="never"?r.additionalProperties=!1:a.catchall?a.catchall&&(r.additionalProperties=Pt(a.catchall,t,{...n,path:[...n.path,"additionalProperties"]})):t.io==="output"&&(r.additionalProperties=!1)},Eg=(e,t,i,n)=>{let r=e._zod.def,a=r.inclusive===!1,s=r.options.map((o,h)=>Pt(o,t,{...n,path:[...n.path,a?"oneOf":"anyOf",h]}));a?i.oneOf=s:i.anyOf=s},wg=(e,t,i,n)=>{let r=e._zod.def,a=Pt(r.left,t,{...n,path:[...n.path,"allOf",0]}),s=Pt(r.right,t,{...n,path:[...n.path,"allOf",1]}),o=l=>"allOf"in l&&Object.keys(l).length===1,h=[...o(a)?a.allOf:[a],...o(s)?s.allOf:[s]];i.allOf=h,t.intersections.push(h)},Tg=(e,t,i,n)=>{let r=e._zod.def,a=Pt(r.innerType,t,n),s=t.seen.get(e);t.target==="openapi-3.0"?(s.ref=r.innerType,i.nullable=!0):i.anyOf=[a,{type:"null"}]},Ag=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);a.ref=r.innerType},Ps=Symbol();function dh(e,t,i,n,r){let a=!1,s=JSON.stringify(e,(o,h)=>typeof h=="bigint"?(a=!0,null):h);return a?(Fi(t,i,n,r,"BigInt defaults cannot be represented in JSON Schema"),Ps):JSON.parse(s)}var Rg=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);a.ref=r.innerType;let s=dh(r.defaultValue,e,t,i,n);s!==Ps&&(i.default=s)},Pg=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);if(a.ref=r.innerType,t.io!=="input")return;let s=dh(r.defaultValue,e,t,i,n);s!==Ps&&(i._prefault=s)},Cg=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);a.ref=r.innerType;let s;try{s=r.catchValue(void 0)}catch{Fi(e,t,i,n,"Dynamic catch values are not supported in JSON Schema");return}i.default=s},Lg=(e,t,i,n)=>{let r=e._zod.def,a=r.in._zod.traits.has("$ZodTransform"),s=t.io==="input"?a?r.out:r.in:r.out;Pt(s,t,n);let o=t.seen.get(e);o.ref=s},Ng=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);a.ref=r.innerType,i.readOnly=!0},ph=(e,t,i,n)=>{let r=e._zod.def;Pt(r.innerType,t,n);let a=t.seen.get(e);a.ref=r.innerType},fh=new WeakSet([Object.prototype,Error.prototype]);function Qr(e,t,i){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){let n=i(this);return Object.defineProperty(this,t,{value:n,configurable:!0,writable:!0}),n},set(n){Object.defineProperty(this,t,{value:n,configurable:!0,writable:!0})}})}var ti=J("ZodError",(e,t)=>{qd.init(e,t),e.name="ZodError";let i=Object.getPrototypeOf(e);fh.has(i)||(fh.add(i),Qr(i,"format",n=>r=>Jd(n,r)),Qr(i,"flatten",n=>r=>Kd(n,r)),Qr(i,"addIssue",n=>r=>{n.issues.push(r),n.message=JSON.stringify(n.issues,as,2)}),Qr(i,"addIssues",n=>r=>{n.issues.push(...r),n.message=JSON.stringify(n.issues,as,2)}),Object.defineProperty(i,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},void 0,{Parent:Error}),Dg=fs(ti),Ig=ms(ti),Ug=gs(ti),Og=_s(ti),Fg=rp(ti),zg=ap(ti),kg=sp(ti),Bg=op(ti),Hg=lp(ti),Gg=hp(ti),Vg=cp(ti),Wg=up(ti);function jg(){ui.localeError||Oi(dm())}function Cs(){ui.memoizer||Oi({memoizer:hm()})}var dt=J("ZodType",(e,t)=>(jg(),ut.init(e,t),e.def=t,e.type=t.type,e),{check(...e){let t=this.def;return this.clone(qt(t,{checks:[...t.checks??[],...e.map(i=>typeof i=="function"?{_zod:{check:i,def:{check:"custom"},onattach:[]}}:i)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return Ii(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(H0(e,t))},superRefine(e,t){return this.check(G0(e,t))},overwrite(e){return this.check(Mn(e))},optional(){return yh(this)},exactOptional(){return R0(this)},nullable(){return bh(this)},nullish(){return yh(bh(this))},nonoptional(e){return I0(this,e)},array(){return tn(this)},or(e){return vh([this,e])},and(e){return E0(this,e)},transform(e){return Eh(this,A0(e))},default(e){return L0(this,e)},prefault(e){return D0(this,e)},catch(e){return O0(this,e)},pipe(e){return Eh(this,e)},readonly(){return k0(this)},describe(e){let t=this.clone();return or.add(t,{description:e}),t},meta(...e){if(e.length===0)return or.get(this);let t=this.clone();return or.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return hl(this,"~standard",{...Ml(this),jsonSchema:{input:Jr(this,"input"),output:Jr(this,"output")}})},set"~standard"(e){Ui(this,"~standard",e)},parse:function e(t,i){return Dg(this,t,i,{callee:e})},parseAsync:async function e(t,i){return await Ig(this,t,i,{callee:e})},safeParse(e,t){return Ug(this,e,t)},async safeParseAsync(e,t){return Og(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){Ui(this,"spa",e)},validate(e,t){return tp(this,e,t)},validateAsync(e,t){return np(this,e,t)},encode:function e(t,i){return Fg(this,t,i,{callee:e})},decode:function e(t,i){return zg(this,t,i,{callee:e})},encodeAsync:async function e(t,i){return await kg(this,t,i,{callee:e})},decodeAsync:async function e(t,i){return await Bg(this,t,i,{callee:e})},safeEncode(e,t){return Hg(this,e,t)},safeDecode(e,t){return Gg(this,e,t)},async safeEncodeAsync(e,t){return Vg(this,e,t)},async safeDecodeAsync(e,t){return Wg(this,e,t)},toJSONSchema(e){return hg(this,{})(e)},get description(){return or.get(this)?.description},get _def(){return this._zod.def}}),mh=J("_ZodString",(e,t)=>{ys.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>fg(e,i,n,r)},cl({format:e=>di(e).format??null,minLength:e=>di(e).minimum??null,maxLength:e=>di(e).maximum??null},{regex(...e){return this.check($m(...e))},includes(...e){return this.check(Ym(...e))},startsWith(...e){return this.check(Km(...e))},endsWith(...e){return this.check(Jm(...e))},min(...e){return this.check(Kr(...e))},max(...e){return this.check(Zl(...e))},length(...e){return this.check(ql(...e))},nonempty(...e){return this.check(Kr(1,...e))},lowercase(e){return this.check(Zm(e))},uppercase(e){return this.check(qm(e))},trim(){return this.check(eg())},normalize(...e){return this.check(Qm(...e))},toLowerCase(){return this.check(tg())},toUpperCase(){return this.check(ig())},slugify(){return this.check(ng())}})),Xg=J("ZodString",(e,t)=>{ys.init(e,t),mh.init(e,t)},{email(e){return this.check(gm(Kg,e))},url(e){return this.check(bm(Qg,e))},jwt(e){return this.check(Fm(f0,e))},emoji(e){return this.check(Sm(e0,e))},guid(e){return this.check(_m(Jg,e))},uuid(e){return this.check(vm(ea,e))},uuidv4(e){return this.check(xm(ea,e))},uuidv6(e){return this.check(ym(ea,e))},uuidv7(e){return this.check(Mm(ea,e))},nanoid(e){return this.check(Em(t0,e))},cuid(e){return this.check(wm(i0,e))},cuid2(e){return this.check(Tm(n0,e))},ulid(e){return this.check(Am(r0,e))},base64(e){return this.check(Im(u0,e))},base64url(e){return this.check(Um(d0,e))},xid(e){return this.check(Rm(a0,e))},ksuid(e){return this.check(Pm(s0,e))},ipv4(e){return this.check(Cm(o0,e))},ipv6(e){return this.check(Lm(l0,e))},cidrv4(e){return this.check(Nm(h0,e))},cidrv6(e){return this.check(Dm(c0,e))},e164(e){return this.check(Om(p0,e))},datetime(e){return this.check(zm($g,e))},date(e){return this.check(km(Zg,e))},time(e){return this.check(Bm(qg,e))},duration(e){return this.check(Hm(Yg,e))}});function pi(e){return mm(Xg,e)}var ht=J("ZodStringFormat",(e,t)=>{lt.init(e,t),mh.init(e,t)}),$g=J("ZodISODateTime",(e,t)=>{xf.init(e,t),ht.init(e,t)}),Zg=J("ZodISODate",(e,t)=>{yf.init(e,t),ht.init(e,t)}),qg=J("ZodISOTime",(e,t)=>{Mf.init(e,t),ht.init(e,t)}),Yg=J("ZodISODuration",(e,t)=>{bf.init(e,t),ht.init(e,t)}),Kg=J("ZodEmail",(e,t)=>{af.init(e,t),ht.init(e,t)}),Jg=J("ZodGUID",(e,t)=>{nf.init(e,t),ht.init(e,t)}),ea=J("ZodUUID",(e,t)=>{rf.init(e,t),ht.init(e,t)}),Qg=J("ZodURL",(e,t)=>{uf.init(e,t),ht.init(e,t)}),e0=J("ZodEmoji",(e,t)=>{df.init(e,t),ht.init(e,t)}),t0=J("ZodNanoID",(e,t)=>{pf.init(e,t),ht.init(e,t)}),i0=J("ZodCUID",(e,t)=>{ff.init(e,t),ht.init(e,t)}),n0=J("ZodCUID2",(e,t)=>{mf.init(e,t),ht.init(e,t)}),r0=J("ZodULID",(e,t)=>{gf.init(e,t),ht.init(e,t)}),a0=J("ZodXID",(e,t)=>{_f.init(e,t),ht.init(e,t)}),s0=J("ZodKSUID",(e,t)=>{vf.init(e,t),ht.init(e,t)}),o0=J("ZodIPv4",(e,t)=>{Sf.init(e,t),ht.init(e,t)}),l0=J("ZodIPv6",(e,t)=>{wf.init(e,t),ht.init(e,t)}),h0=J("ZodCIDRv4",(e,t)=>{Tf.init(e,t),ht.init(e,t)}),c0=J("ZodCIDRv6",(e,t)=>{Rf.init(e,t),ht.init(e,t)}),u0=J("ZodBase64",(e,t)=>{Pf.init(e,t),ht.init(e,t)}),d0=J("ZodBase64URL",(e,t)=>{Lf.init(e,t),ht.init(e,t)}),p0=J("ZodE164",(e,t)=>{Nf.init(e,t),ht.init(e,t)}),f0=J("ZodJWT",(e,t)=>{If.init(e,t),ht.init(e,t)}),gh=J("ZodNumber",(e,t)=>{Al.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>mg(e,i,n,r),e.isFinite=!0},cl({minValue:e=>{let{minimum:t,exclusiveMinimum:i}=di(e);return Math.max(t??-1/0,i??-1/0)},maxValue:e=>{let{maximum:t,exclusiveMaximum:i}=di(e);return Math.min(t??1/0,i??1/0)},isInt:e=>{let{isInt:t,multipleOf:i}=di(e);return!!t||!!i?.some(Number.isSafeInteger)},format:e=>di(e).format??null},{gt(e,t){return this.check(Xl(e,t))},gte(e,t){return this.check(Ts(e,t))},min(e,t){return this.check(Ts(e,t))},lt(e,t){return this.check(jl(e,t))},lte(e,t){return this.check(ws(e,t))},max(e,t){return this.check(ws(e,t))},int(e){return this.check(_h(e))},safe(e){return this.check(_h(e))},positive(e){return this.check(Xl(0,e))},nonnegative(e){return this.check(Ts(0,e))},negative(e){return this.check(jl(0,e))},nonpositive(e){return this.check(ws(0,e))},multipleOf(e,t){return this.check($l(e,t))},step(e,t){return this.check($l(e,t))},finite(){return this}}));function Te(e){return Gm(gh,e)}var m0=J("ZodNumberFormat",(e,t)=>{Uf.init(e,t),gh.init(e,t)});function _h(e){return Vm(m0,e)}var g0=J("ZodBoolean",(e,t)=>{Of.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>gg(e,i,n,r)});function hr(e){return Wm(g0,e)}var _0=J("ZodUnknown",(e,t)=>{Ff.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>{}});function Ls(){return jm(_0)}var v0=J("ZodNever",(e,t)=>{zf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>_g(e,i,n,r)});function x0(e){return Xm(v0,e)}var y0=J("ZodArray",(e,t)=>{Cs(),Hf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>bg(e,i,n,r),e.element=t.element},{min(e,t){return this.check(Kr(e,t))},nonempty(e){return this.check(Kr(1,e))},max(e,t){return this.check(Zl(e,t))},length(e,t){return this.check(ql(e,t))},unwrap(){return this.element}});function tn(e,t){return rg(y0,e,t)}var M0=J("ZodObject",(e,t)=>{Cs(),Wf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Sg(e,i,n,r),Gd(e,"shape",i=>i._zod.def.shape,!1)},{keyof(){return En(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(qt(this._zod.def,{catchall:e}))},passthrough(){return this.clone(qt(this._zod.def,{catchall:Ls()}))},loose(){return this.clone(qt(this._zod.def,{catchall:Ls()}))},strict(){return this.clone(qt(this._zod.def,{catchall:x0()}))},strip(){return this.clone(qt(this._zod.def,{catchall:void 0}))},extend(e){return Ld(this,e)},safeExtend(e){return Nd(this,e)},merge(e){return Dd(this,e)},pick(e){return Pd(this,e)},omit(e){return Cd(this,e)},partial(...e){return sl(xh,this,e[0])},exactPartial(...e){return sl(Mh,this,e[0],"exactPartial")},required(...e){return Id(Sh,this,e[0])}});function jt(e,t){return new M0({type:"object",shape:e??{},...be(t)})}var b0=J("ZodUnion",(e,t)=>{jf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Eg(e,i,n,r),e.options=t.options});function vh(e,t){return new b0({type:"union",options:e,...be(t)})}var S0=J("ZodIntersection",(e,t)=>{Xf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>wg(e,i,n,r)});function E0(e,t){return new S0({type:"intersection",left:e,right:t})}var Ns=J("ZodEnum",(e,t)=>{$f.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(n,r,a)=>vg(e,n,r,a),e.enum=t.entries,e.options=[...e._zod.values];let i=new Set(Object.keys(t.entries));e.extract=(n,r)=>{let a={};for(let s of n)if(i.has(s))a[s]=t.entries[s];else throw Error(`Key ${s} not found in enum`);return new Ns({...t,checks:[],...be(r),entries:a})},e.exclude=(n,r)=>{let a={...t.entries};for(let s of n)if(i.has(s))delete a[s];else throw Error(`Key ${s} not found in enum`);return new Ns({...t,checks:[],...be(r),entries:a})}});function En(e,t){return new Ns({type:"enum",entries:Array.isArray(e)?Object.fromEntries(e.map(i=>[i,i])):e,...be(t)})}var w0=J("ZodLiteral",(e,t)=>{Zf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>xg(e,i,n,r),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function cr(e,t){return new w0({type:"literal",values:Array.isArray(e)?e:[e],...be(t)})}var T0=J("ZodTransform",(e,t)=>{Cs(),qf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Mg(e,i,n,r),e._zod.parse=(i,n)=>{if(n.direction==="backward")throw new pl(e.constructor.name);i.addIssue=a=>{if(typeof a=="string")i.issues.push(rr(a,i.value,t));else{let s=a;s.fatal&&(s.continue=!1),s.code??="custom","input"in s||(s.input=i.value),s.inst??=e,i.issues.push(rr(s))}};let r=t.transform(i.value,i);return r instanceof Promise?r.then(a=>(i.value=a,i)):(i.value=r,i)}});function A0(e){return new T0({type:"transform",transform:e})}var xh=J("ZodOptional",(e,t)=>{Il.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>ph(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function yh(e){return new xh({type:"optional",innerType:e})}var Mh=J("ZodExactOptional",(e,t)=>{Yf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>ph(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function R0(e){return new Mh({type:"optional",innerType:e})}var P0=J("ZodNullable",(e,t)=>{Kf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Tg(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function bh(e){return new P0({type:"nullable",innerType:e})}var C0=J("ZodDefault",(e,t)=>{Jf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Rg(e,i,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function L0(e,t){return new C0({type:"default",innerType:e,get defaultValue(){return typeof t=="function"?t():il(t)}})}var N0=J("ZodPrefault",(e,t)=>{Qf.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Pg(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function D0(e,t){return new N0({type:"prefault",innerType:e,get defaultValue(){return typeof t=="function"?t():il(t)}})}var Sh=J("ZodNonOptional",(e,t)=>{em.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Ag(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function I0(e,t){return new Sh({type:"nonoptional",innerType:e,...be(t)})}var U0=J("ZodCatch",(e,t)=>{tm.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Cg(e,i,n,r),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function O0(e,t){return new U0({type:"catch",innerType:e,catchValue:typeof t=="function"?t:Wd(t)})}var F0=J("ZodPipe",(e,t)=>{im.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Lg(e,i,n,r),e.in=t.in,e.out=t.out});function Eh(e,t){return new F0({type:"pipe",in:e,out:t})}var z0=J("ZodReadonly",(e,t)=>{nm.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>Ng(e,i,n,r),e.unwrap=()=>e._zod.def.innerType});function k0(e){return new z0({type:"readonly",innerType:e})}var B0=J("ZodCustom",(e,t)=>{rm.init(e,t),dt.init(e,t),e._zod.processJSONSchema=(i,n,r)=>yg(e,i,n,r)});function H0(e,t={}){return ag(B0,e,t)}function G0(e,t){return sg(e,t)}var ur=1e8,V0=jt({id:pi().regex(/^[a-z0-9]{1,12}$/),name:pi().min(1).max(60),in:Te().min(0).max(ur),work:Te().min(0).max(ur),out:Te().min(0).max(ur),fed:Te().min(0).max(ur).nullable().default(null),w:Te().min(.05).max(100).default(.8)}),dr={scara:{name:"SCARA robot",speed:2.5,accel:20,handle:.5,near:.5,reach:1.05},six:{name:"6-axis robot",speed:2.5,accel:15,handle:.6,near:.65,reach:1.65},cobot:{name:"Collaborative robot",speed:1,accel:4,handle:1,near:.6,reach:1.3},gantry:{name:"Gantry loader",speed:2,accel:8,handle:.8,near:0,reach:1/0}},W0=jt({type:En(["scara","six","cobot","gantry"]),grippers:vh([cr(1),cr(2)]),speed:Te().min(.05).max(10),accel:Te().min(.2).max(100),handle:Te().min(.05).max(30)});function j0(e,t){let{speed:i,accel:n,handle:r}=dr[e];return{type:e,grippers:t,speed:i,accel:n,handle:r}}var X0=jt({machine:V0.nullable().default(null),name:pi().min(1).max(40),part:pi().min(1).max(16),parts:Te().int().min(1).max(8),pickPlace:Te().min(.2).max(10),align:Te().min(0).max(5),failures:hr(),mtbfMin:Te().min(1).max(600),mttrMin:Te().min(.1).max(60)}),$0=3e6,Z0=jt({releaseEvery:Te().min(0).max(2*ur),releaseCv:Te().min(0).max(1),conv:En(["queue","belt"]).default("queue"),speed:Te().min(.02).max(1),convLen:Te().min(.4).max(6),boardLen:Te().min(.05).max(.5),gap:Te().min(.01).max(.3),clamp:Te().min(0).max(3),timeCv:Te().min(0).max(.5),cells:tn(X0).min(1).max(5),robot:W0.nullable().default(null),hours:Te().min(.25).max(24),warmupMin:Te().min(0).max(120),reps:Te().int().min(1).max(10),seed:Te().int().min(1).max(1e9)}).refine(e=>e.hours*3600/(e.releaseEvery||wh(e))*(e.cells.length+1)*e.reps<=$0,{path:["hours"],message:"too many boards to simulate here; use a shorter shift, fewer runs or a slower release"});function ta(e){let t=e.boardLen+e.gap,i=t/e.speed,n=i+e.clamp;return{pitch:t,travel:i,transfer:n,convCap:Math.floor(e.convLen/t+1e-9)+1,convTime:e.convLen/e.speed,cycle:e.cells.map(r=>e.robot?2*e.robot.handle+(r.machine?r.machine.fed??r.machine.work:r.align+r.parts*r.pickPlace):r.machine?r.machine.in+r.machine.work+r.machine.out:2*n+r.align+r.parts*r.pickPlace)}}function wh(e){let t=ta(e);return Math.max(...t.cycle,e.robot?2*(e.cells.length+1)*e.robot.handle:t.travel)}function Th(e){let t=ta(e);return t.cycle.reduce((i,n)=>i+n,0)+(e.robot?0:(e.cells.length+1)*t.convTime)}var q0=e=>Math.ceil(e/.8*2)/2,Ah=.72,Y0=[[-.46,-.16],[-.12,.2],[.24,.46]];function K0(e,t){let[i,n]=Y0[Math.min(e,2)],r=Ah/2-.06,a=[];if(e===1){let u=(n-i)/t;for(let d=0;d<t;d++)a.push({x:i+u*(d+.5),y:0,w:Math.min(.05,u*.6),h:r*1.5});return a}let s=t===1?1:2,o=Math.ceil(t/s),h=(n-i)/o,l=2*r/s,c=Math.min(h,l)*(e===0?.72:.55);for(let u=0;u<t;u++){let d=u%s,m=Math.floor(u/s);a.push({x:i+h*(m+.5),y:-.3+l*(d+.5),w:c,h:c})}return a}var Ds={machine:null,name:"Robot cell A",part:"CPU",parts:2,pickPlace:1.5,align:.5,failures:!1,mtbfMin:60,mttrMin:2},Rh={machine:null,name:"Robot cell B",part:"RAM",parts:4,pickPlace:1.15,align:.5,failures:!0,mtbfMin:30,mttrMin:2},pr={releaseEvery:11.5,releaseCv:.1,conv:"queue",speed:.15,convLen:1.2,boardLen:.25,gap:.05,clamp:.35,timeCv:.08,cells:[Ds,Rh],robot:null,hours:8,warmupMin:15,reps:5,seed:7};({...pr},{...Ds}),{...Rh},{...pr},{...pr},{...Ds},{...pr};var Ph=pr,J0=["place","align","in","out","blocked","starved","down"],Is=1e-9,Ch=class{sim;j;L;v;p;items=[];lastD=-1/0;headReady=!1;onHeadArrived=()=>{};waiter=null;retry=null;constructor(e,t,i,n,r){this.sim=e,this.j=t,this.L=i,this.v=n,this.p=r}tailPos(e){let t=this.lastD>-1/0?this.L+this.v*(e-this.lastD):1/0,i=1/0;for(let n of this.items)i=Math.min(this.v*(e-n.E[this.j]),t-this.p,this.L),t=i;return i}canEnter(e){return this.tailPos(e)>=this.p-Is}wait(e){this.waiter=e,this.scheduleRetry()}scheduleRetry(){if(this.sim.cancel(this.retry),this.retry=null,!this.waiter)return;let e=this.sim.now,t=this.tailPos(e),i=e;t<this.p-Is&&(i=e+(this.p-t)/this.v,this.tailPos(i)<this.p-Is)||(this.retry=this.sim.at(i,this.fire))}fire=()=>{this.retry=null;let e=this.waiter;this.waiter=null,e?.()};enter(e){e.E[this.j]=this.sim.now,this.items.push(e),this.items.length===1&&this.scheduleArrival()}arrival(e){return Math.max(e.E[this.j]+this.L/this.v,this.lastD+this.p/this.v,this.sim.now)}arrived(e){e.A[this.j]=this.sim.now,this.headReady=!0}scheduleArrival(){let e=this.items[0];e&&this.sim.at(this.arrival(e),()=>{this.arrived(e),this.onHeadArrived()})}depart(){let e=this.items.shift();if(!e||!this.headReady)throw Error(`Conveyor ${this.j}: no board at the end`);return e.D[this.j]=this.sim.now,this.lastD=this.sim.now,this.headReady=!1,this.scheduleArrival(),this.scheduleRetry(),e}},Q0=class extends Ch{ran=0;since=0;run(e){return this.ran+(this.headReady?0:this.v*(e-this.since))}tailPos(e){let t=this.items[this.items.length-1];return t?this.run(e)-t.on[this.j]:1/0}enter(e){(e.on??=[])[this.j]=this.run(this.sim.now),super.enter(e)}arrival(e){let t=this.sim.now;return t+Math.max(0,e.on[this.j]+this.L-this.run(t))/this.v}arrived(e){this.ran=e.on[this.j]+this.L,super.arrived(e)}depart(){return this.since=this.sim.now,super.depart()}},e_=class{sim;idx;cfg;up;dn;transfer;timeCv;rng;frng;trace={steps:[],states:[],down:[]};act="starved";shown="starved";spanStart=0;down=!1;downStart=0;board=null;cur=null;pending=null;remaining=-1;constructor(e,t,i,n,r,a,s,o,h){this.sim=e,this.idx=t,this.cfg=i,this.up=n,this.dn=r,this.transfer=a,this.timeCv=s,this.rng=o,this.frng=h,n.onHeadArrived=this.tryPull}start(){this.cfg.failures&&this.sim.after(this.frng.exp(this.cfg.mtbfMin*60),this.fail)}refresh(){let e=this.down?"down":this.act;if(e===this.shown)return;let t=this.sim.now;t>this.spanStart&&this.trace.states.push({s:this.spanStart,e:t,st:this.shown}),this.shown=e,this.spanStart=t}tryPull=()=>{if(this.down||this.board||!this.up.headReady)return;let e=this.up.depart();this.board=e,e.si[this.idx]=this.trace.steps.length,this.begin(0,0,this.cfg.machine?this.cfg.machine.in:this.transfer)};begin(e,t,i){let n={b:this.board.id,k:e,part:t,s:this.sim.now,e:NaN,dur:i};this.trace.steps.push(n),this.cur=n,this.act=e===0?"in":e===1?"align":e===2?"place":"out",this.refresh(),this.pending=this.sim.after(i,this.stepDone)}stepDone=()=>{let e=this.cur;e.e=this.sim.now,this.cur=null,this.pending=null;let{cfg:t,rng:i,timeCv:n}=this;switch(e.k){case 0:t.machine?this.begin(2,0,i.time(t.machine.work,n)):t.align>0?this.begin(1,0,i.time(t.align,n)):this.begin(2,0,i.time(t.pickPlace,n));break;case 1:this.begin(2,0,i.time(t.pickPlace,n));break;case 2:!t.machine&&e.part+1<t.parts?this.begin(2,e.part+1,i.time(t.pickPlace,n)):this.tryPush();break;case 3:{let r=this.board;this.board=null,this.dn.enter(r),this.act="starved",this.refresh(),this.tryPull();break}}};tryPush=()=>{!this.board||this.cur||this.down||(this.dn.canEnter(this.sim.now)?this.begin(3,0,this.cfg.machine?this.cfg.machine.out:this.transfer):(this.act="blocked",this.refresh(),this.dn.wait(this.tryPush)))};fail=()=>{this.down=!0,this.downStart=this.sim.now,this.pending&&=(this.remaining=this.pending.t-this.sim.now,this.sim.cancel(this.pending),null),this.refresh(),this.sim.after(this.frng.exp(this.cfg.mttrMin*60),this.repair)};repair=()=>{this.trace.down.push({s:this.downStart,e:this.sim.now}),this.down=!1,this.refresh(),this.remaining>=0&&this.cur?this.pending=this.sim.after(this.remaining,this.stepDone):this.board&&!this.cur?this.tryPush():this.board||this.tryPull(),this.remaining=-1,this.sim.after(this.frng.exp(this.cfg.mtbfMin*60),this.fail)};finish(e){e>this.spanStart&&this.trace.states.push({s:this.spanStart,e,st:this.shown}),this.down&&this.trace.down.push({s:this.downStart,e:1/0});for(let t of this.trace.steps)Number.isNaN(t.e)&&(t.e=1/0)}},t_=class{sim;conv;s;rng;make;queue=[];constructor(e,t,i,n,r){this.sim=e,this.conv=t,this.s=i,this.rng=n,this.make=r}start(){this.s.releaseEvery<=0?this.feedMax():this.release()}release=()=>{this.queue.push(this.make()),this.queue.length===1&&this.feed(),this.sim.after(this.rng.time(this.s.releaseEvery,this.s.releaseCv),this.release)};feed=()=>{let e=this.queue[0];e&&(this.conv.canEnter(this.sim.now)&&(this.queue.shift(),this.conv.enter(e)),this.queue.length&&this.conv.wait(this.feed))};feedMax=()=>{this.conv.canEnter(this.sim.now)&&this.conv.enter(this.make()),this.conv.wait(this.feedMax)}};function i_(e,t=e.seed){let i=ta(e),n=new Yo,r=e.cells.length,a=r+1,s=[],o=()=>{let m={id:s.length,rel:n.now,E:Array(a).fill(1/0),A:Array(a).fill(1/0),D:Array(a).fill(1/0),si:Array(r).fill(-1),done:1/0};return s.push(m),m},h=e.conv==="belt"?Q0:Ch,l=Array.from({length:a},(m,g)=>new h(n,g,e.convLen,e.speed,i.pitch)),c=e.cells.map((m,g)=>new e_(n,g,m,l[g],l[g+1],i.transfer,e.timeCv,new _n(t,`cell${g}`),new _n(t,`fail${g}`))),u=l[r];u.onHeadArrived=()=>{u.depart().done=n.now},new t_(n,l[0],e,new _n(t,"release"),o).start();for(let m of c)m.start();let d=e.hours*3600;n.run(d);for(let m of c)m.finish(d);return{scenario:e,d:i,horizon:d,boards:s,cells:c.map(m=>m.trace),events:n.processed}}function Us(e,t,i){let n=Math.abs(e),r=t*t/i;if(n>=r){let s=t/i,o=(n-r)/t;return{d:n,a:i,ta:s,tc:o,vp:t,t:2*s+o}}let a=Math.sqrt(n/i);return{d:n,a:i,ta:a,tc:0,vp:i*a,t:2*a}}function n_(e){return{d:1,a:4/(e*e),ta:e/2,tc:0,vp:2/e,t:e}}function Lh(e,t){if(t<=0)return 0;if(t>=e.t)return e.d;if(t<e.ta)return .5*e.a*t*t;if(t<e.ta+e.tc)return .5*e.a*e.ta*e.ta+e.vp*(t-e.ta);let i=e.t-t;return e.d-.5*e.a*i*i}var r_=.12,a_=.04,Nh=.3,s_=.05,Dh=e=>e.machine?.w??.5;function o_(e){let t=[Nh,...e.cells.map(Dh),Nh];if(e.robot?.type==="gantry"){let h=[0];for(let c=1;c<t.length;c++)h.push(h[c-1]+(t[c-1]+t[c])/2+.1);let l=h[h.length-1]/2;return{kind:"row",R:0,at:h.map(c=>({x:c-l,y:0,dir:Math.PI/2}))}}let i=h=>t.map(l=>Math.atan((l/2+a_)/(h-r_))),n=e.robot?dr[e.robot.type].near:.5;for(;i(n).reduce((h,l)=>h+2*l,0)>2*Math.PI*.97;)n+=.01;let r=i(n),a=(2*Math.PI-r.reduce((h,l)=>h+2*l,0))/t.length,s=-Math.PI/2-a/2-r[0],o=t.map((h,l)=>(l&&(s-=r[l-1]+a+r[l]),{x:n*Math.cos(s),y:n*Math.sin(s),dir:s}));return{kind:"circle",R:n,at:o}}function Ih(e,t,i){if(e.kind==="row")return e.at[i].x-e.at[t].x;let n=(e.at[i].dir-e.at[t].dir)%(2*Math.PI);return n>Math.PI?n-2*Math.PI:n<-Math.PI?n+2*Math.PI:n}function l_(e,t,i,n){let r=Math.abs(Ih(e,i,n))*(e.kind==="row"?1:e.R);return r<1e-9?0:Us(r,t.speed,t.accel).t+s_}var h_=class{sim;i;cfg;cv;rng;frng;changed;trace={steps:[],states:[],down:[]};phase="empty";down=!1;finish=1/0;board=null;act="starved";shown="starved";since=0;downAt=0;cur=null;pending=null;left=-1;held=!1;constructor(e,t,i,n,r,a,s){this.sim=e,this.i=t,this.cfg=i,this.cv=n,this.rng=r,this.frng=a,this.changed=s,i.failures&&e.after(a.exp(i.mtbfMin*60),this.fail)}get canLoad(){return this.phase==="empty"&&!this.down}get canTake(){return this.phase==="done"&&!this.down}show(e){this.act=e;let t=this.down?"down":e;if(t===this.shown)return;let i=this.sim.now;i>this.since&&this.trace.states.push({s:this.since,e:i,st:this.shown}),this.shown=t,this.since=i}open(e,t,i){this.cur={b:this.board.id,k:e,part:t,s:this.sim.now,e:NaN,dur:i},this.trace.steps.push(this.cur)}close(){this.cur&&(this.cur.e=this.sim.now),this.cur=null}load(e,t){this.board=e,this.phase="load",e.si[this.i]=this.trace.steps.length,this.open(0,0,t),this.show("in")}loaded(){this.close(),this.phase="work",this.down?this.held=!0:this.next(0,0)}unload(e){return this.phase="unload",this.open(3,0,e),this.show("out"),this.board}unloaded(){this.close(),this.board=null,this.phase="empty",this.show("starved")}next(e,t){let{cfg:i,rng:n,cv:r}=this,a=(s,o,h)=>{let l=n.time(h,r);this.open(s,o,l),this.show(s===1?"align":"place"),this.finish=this.sim.now+l,this.pending=this.sim.after(l,()=>{this.pending=null,this.close(),this.next(s,o)})};if(i.machine){if(e===0)return a(2,0,i.machine.fed??i.machine.work)}else{if(e===0&&i.align>0)return a(1,0,i.align);if(e===0||e===1)return a(2,0,i.pickPlace);if(t+1<i.parts)return a(2,t+1,i.pickPlace)}this.phase="done",this.finish=1/0,this.show("blocked"),this.changed()}fail=()=>{this.down=!0,this.downAt=this.sim.now,this.pending&&(this.left=this.pending.t-this.sim.now,this.sim.cancel(this.pending)),this.show(this.act),this.sim.after(this.frng.exp(this.cfg.mttrMin*60),this.repair)};repair=()=>{if(this.trace.down.push({s:this.downAt,e:this.sim.now}),this.down=!1,this.show(this.act),this.held)this.held=!1,this.next(0,0);else if(this.left>=0&&this.cur){let{k:e,part:t}=this.cur;this.finish=this.sim.now+this.left,this.pending=this.sim.after(this.left,()=>{this.pending=null,this.close(),this.next(e,t)})}this.left=-1,this.sim.after(this.frng.exp(this.cfg.mtbfMin*60),this.fail),this.changed()};end(e){e>this.since&&this.trace.states.push({s:this.since,e,st:this.shown}),this.down&&this.trace.down.push({s:this.downAt,e:1/0});for(let t of this.trace.steps)Number.isNaN(t.e)&&(t.e=1/0)}};function c_(e,t=e.seed){let i=e.robot,n=e.cells.length,r=n+1,a=o_(e),s=new Yo,o=[],h=[],l=[],c=[],u=e.releaseEvery<=0,d=()=>{let I=()=>Array(n+1).fill(1/0),$={id:o.length,rel:s.now,E:I(),A:I(),D:I(),si:Array(n).fill(-1),done:1/0};return o.push($),$},m=0,g=null,v=null,f=!1,p="starved",M=0,S=I=>{I!==p&&(s.now>M&&c.push({s:M,e:s.now,st:p}),p=I,M=s.now)},x=()=>{f&&(f=!1,z())},w=()=>{f=!0,S("starved")},A=e.cells.map((I,$)=>new h_(s,$,I,e.timeCv,new _n(t,`cell${$}`),new _n(t,`fail${$}`),x)),_=I=>{let $=l_(a,i,m,I);l.push({s:s.now,e:s.now+$,kind:"move",from:m,to:I,b:-1,hand:0}),S("in"),s.after($,()=>{m=I,z()})},y=(I,$,V,X)=>{l.push({s:s.now,e:s.now+i.handle,kind:I,from:m,to:m,b:$.id,hand:V}),S("place"),s.after(i.handle,X)},P=(I,$)=>{let V=m,X=V>0?A[V-1]:null,Q=X?X.unload(i.handle):h.shift()??d();Q.E[V]=s.now,y("pick",Q,I,()=>{X?.unloaded(),$({b:Q,to:V+1,hand:I})})},N=(I,$)=>{I.b.A[I.to-1]=I.b.D[I.to-1]=s.now;let V=I.to<=n?A[I.to-1]:null;V?.load(I.b,i.handle),y("place",I.b,I.hand,()=>{V?V.loaded():I.b.done=s.now,$()})},L=I=>I===0?u||h.length>0:A[I-1].canTake,D=I=>I===r||A[I-1].canLoad;function z(){if(v){if(!D(v.to))return w();let $=v;return v=null,N($,z)}if(g){let $=g;return m===$.to?D($.to)?(g=null,N($,z)):i.grippers===2&&A[$.to-1].canTake?P(+($.hand===0),V=>{v=$,g=V,z()}):w():_($.to)}if(i.grippers===2&&L(0))return m===0?P(0,$=>{g=$,z()}):_(0);for(let $=n;$>=0;$--)if(L($)&&(i.grippers!==1||D($+1)))return m===$?P(0,V=>{g=V,z()}):_($);let I=-1;for(let $=1;$<=n;$++){let V=A[$-1];V.phase==="work"&&!V.down&&(i.grippers===2||D($+1))&&(I<0||V.finish<A[I-1].finish)&&(I=$)}if(I<0&&(I=0),I!==m)return _(I);w()}let R=()=>{h.push(d()),s.after(O.time(e.releaseEvery,e.releaseCv),R),x()},O=new _n(t,"release");u||R(),z();let H=e.hours*3600;s.run(H);for(let I of A)I.end(H);return H>M&&c.push({s:M,e:H,st:p}),{scenario:e,d:ta(e),horizon:H,boards:o,cells:A.map(I=>I.trace),events:s.processed,robot:{map:a,tasks:l,states:c}}}var u_=.36,d_=.86;function p_(e,t,i){let n=e.cells[t].down,r=zt(n.length,a=>n[a].e,i);return r<n.length&&n[r].s<=i}function Os(e,t,i,n){let r=e.cells[t].down,a=0;for(let s=zt(r.length,o=>r[o].e,i);s<r.length&&r[s].s<n;s++)a+=tr(r[s].s,r[s].e,i,n);return a}function Uh(e,t,i){let n=e.cells[t].steps,r=zt(n.length,h=>n[h].s,i)-1,a=p_(e,t,i),s={step:null,last:null,board:-1,blocked:!1,down:a,elapsed:0,progress:0,state:a?"down":"starved"};if(r<0)return s;let o=n[r];if(i<o.e){let h=Math.max(0,i-o.s-Os(e,t,o.s,i)),l=o.dur>0?Math.min(1,h/o.dur):1,c=a?"down":o.k===2?"place":o.k===3?"out":o.k===0?"in":"align";return{step:o,last:o,board:o.b,blocked:!1,down:a,elapsed:h,progress:l,state:c}}return o.k===3?{...s,last:o}:{step:null,last:o,board:o.b,blocked:!0,down:a,elapsed:0,progress:0,state:a?"down":"blocked"}}function Oh(e,t,i){let n=e.scenario.speed;if(e.scenario.conv!=="belt")return n*i;let r=e.boards,a=r[zt(r.length,s=>r[s].A[t],i)-1];return a?a.on[t]+e.scenario.convLen+n*Math.max(0,i-a.D[t]):n*i}function f_(e,t,i,n=[]){let r=e.boards,a=r.length,s=e.scenario.speed,o=e.scenario.convLen,h=e.d.pitch,l=zt(a,d=>r[d].D[t],i),c=zt(a,d=>r[d].E[t],i);if(e.scenario.conv==="belt"){let d=Oh(e,t,i);for(let m=l;m<c;m++)n.push({b:r[m],x:Math.min(o,d-r[m].on[t])});return n}let u=l>0?o+s*(i-r[l-1].D[t]):1/0;for(let d=l;d<c;d++){let m=r[d],g=Math.min(s*(i-m.E[t]),u-h,o);n.push({b:m,x:g}),u=g}return n}function Fs(e,t){let i=e.boards;return zt(i.length,n=>i[n].rel,t)-zt(i.length,n=>i[n].E[0],t)}function ia(e,t){let i=e.boards;return zt(i.length,n=>i[n].done,t)}function m_(e,t,i,n,r){let a=t.si[i],s=e.cells[i].steps;if(a<0||n<s[a].s)return 0;let o=0;for(let h=a;h<s.length&&s[h].b===t.id;h++){let l=s[h];if(l.s>n)break;if(l.k===2)if(l.e<=n)o++;else{(r&&r.step===l?r.progress:Math.min(1,Math.max(0,n-l.s-Os(e,i,l.s,n))/l.dur))>=.86&&o++;break}}return o}function g_(e){let t=e.horizon;return[Math.min(e.scenario.warmupMin*60,t/2),t]}function __(e){let[t,i]=g_(e),n=i-t,r=0,a=0,s=0,o=0,h=0;for(let u of e.boards)u.done>=t&&u.done<=i&&(r++,a+=u.done-u.rel),s+=tr(u.E[0],u.done,t,i),o+=tr(u.rel,u.E[0],t,i),u.E[0]>i&&h++;let l=u=>{let d=Object.fromEntries(J0.map(m=>[m,0]));for(let m of u)d[m.st]+=tr(m.s,m.e,t,i)/n;return{frac:d,active:1-d.starved-d.blocked}},c=e.cells.map(u=>l(u.states));return{throughput:r/n*3600,lead:r?a/r:NaN,wip:s/n,queue:o/n,queueEnd:h,done:r,cells:c,robot:e.robot?l(e.robot.states):null}}var zs=(e,t=e.seed)=>(e.robot?c_:i_)(e,t),v_=(e,t)=>e.seed+t*7919,Fh=7,x_=4e4,y_=280,M_=1e5,zh=e=>Math.max(600,3*Th(e));function b_(e,t=4){let i=wh(e),n=Math.min(...e.cells.map(a=>a.failures?(a.mtbfMin+a.mttrMin)*60:1/0)),r=Math.min(zh(e)+y_*i,M_*n);return Math.min(Math.max(t,r/3600),x_*i/3600)}function S_(e,t,i){let n=b_(e,i),r=zs({...e,releaseEvery:0,hours:n},v_(e,t)),a=Math.min(zh(e),n*900),s=(r.horizon-a)/Fh,o=r.cells.flatMap(h=>h.down).sort((h,l)=>h.s-l.s);return Array.from({length:Fh},(h,l)=>{let c=a+l*s,u=0,d=c;for(let m of o)u+=tr(Math.max(m.s,d),m.e,c,c+s),d=Math.max(d,m.e);return{rate:(ia(r,c+s)-ia(r,c))/s*3600,down:[...e.cells.map((m,g)=>Os(r,g,c,c+s)/s),u/s]}})}function E_(e,t){let i=e.cells.map(r=>r.failures?r.mttrMin/(r.mtbfMin+r.mttrMin):0),n=i.filter(r=>r>0).length>1?1-i.reduce((r,a)=>r*(1-a),1):0;return gd(t.map(r=>r.rate),t.map(r=>r.down),[...i,n])}var w_=class extends Error{},T_=class{known=new Map;round=0;begin(){let e=++this.round,t=performance.now();return async i=>{let n=JSON.stringify({...i,releaseEvery:0,releaseCv:0,hours:0,warmupMin:0,reps:0}),r=[];for(;!this.known.has(n);){if(performance.now()-t>10&&(await new Promise(a=>setTimeout(a,0)),t=performance.now()),e!==this.round)throw new w_;r.push(S_(i,r.length,4)),r.length<4||(this.known.size>600&&this.known.clear(),this.known.set(n,E_(i,r.flat())))}return this.known.get(n)}}};Array.from({length:19},(e,t)=>Math.round((.05+t*.025)*1e3)/1e3);var fr={input:{x:-.33,y:-.06},output:{x:.33,y:-.06},cassetteY:-.76,botCam:{x:0,y:.08},sockets:[{x:-.05,y:.33},{x:.05,y:.33}],reject:{x:-.21,y:.33},target:{x:.21,y:.33},pickers:[0,.1,.05,.15],pitch:.1,camOff:-.08,dieSize:.01,diePitch:.012,waferR:.09,pickZ:.096,stroke:.03,armLead:.16,armPark:-.42,railX:.12,wallX:.68},na=1e-9;function kh(e){let t=[],i=0;e.forEach((r,a)=>{if(r.id!==a)throw Error(`step ${a} has id ${r.id}`);let s=0,o=-1;r.links.forEach((l,c)=>{let u=t[l.from];if(!u)throw Error(`step ${a} links to step ${l.from}, which is not earlier in the list`);let d=(l.type==="FS"?u.e:u.s)+l.lag;(o<0?d>=s:d>s+na)&&(s=d,o=c)});let h=s+r.dur;i=Math.max(i,h),t.push({...r,s,e:h,slack:0,bind:o})});let n=t.map(()=>i);for(let r=t.length-1;r>=0;r--){let a=t[r],s=n[r]-a.dur;a.slack=Math.max(0,n[r]-a.e),a.slack<na&&(a.slack=0);for(let o of a.links){let h=s-o.lag+(o.type==="SS"?t[o.from].dur:0);h<n[o.from]&&(n[o.from]=h)}}return t}function A_(e,t,i){let n=[],r=e[t],a=r.e;for(;;){let s=Math.max(r.s,i);if(a>s+na&&n.push({id:r.id,s,e:a}),r.s<=i+na||r.bind<0)break;a=r.s,r=e[r.links[r.bind].from]}return n.reverse()}jt({xSpeed:Te().min(.2).max(3),xAccel:Te().min(1).max(40),ySpeed:Te().min(.2).max(3),yAccel:Te().min(1).max(40),settle:Te().min(0).max(.3),zSpeed:Te().min(.05).max(1.5),zAccel:Te().min(1).max(50),vacuum:Te().min(.01).max(.5),headVision:Te().min(.02).max(1),botVision:Te().min(.02).max(1),test:Te().min(.05).max(30),loaderSpeed:Te().min(.1).max(1.5),loaderAccel:Te().min(.5).max(10),swapHead:hr(),flyVision:hr(),earlyStart:hr(),target:Te().min(.2).max(30),clearance:Te().min(0).max(.2)}),Object.fromEntries([{id:"inLift",name:"Input cassette lift",family:"load"},{id:"inLoader",name:"Input loader",family:"load"},{id:"ejector",name:"Die ejector",family:"pick"},{id:"gx",name:"Gantry X",family:"gantry"},{id:"gy",name:"Gantry Y",family:"gantry"},{id:"headCam",name:"Head camera",family:"vision"},{id:"p1",name:"Picker 1",family:"pick"},{id:"p2",name:"Picker 2",family:"pick"},{id:"p3",name:"Picker 3",family:"pick"},{id:"p4",name:"Picker 4",family:"pick"},{id:"botCam",name:"Bottom camera",family:"vision"},{id:"s1",name:"Test socket 1",family:"test"},{id:"s2",name:"Test socket 2",family:"test"},{id:"outLoader",name:"Output loader",family:"load"},{id:"outLift",name:"Output cassette lift",family:"load"}].map(e=>[e.id,e])),fr.input.y+fr.armLead,fr.cassetteY+fr.armLead,fr.armPark;var zi=pi().regex(/^[a-z0-9]{1,12}$/),ks=pi().trim().min(1).max(40),Bs=Te().min(-1e5).max(1e5),Hs=jt({src:pi().max(6e6).regex(/^data:image\/(png|jpeg|webp|svg\+xml)[;,]/,"must be an embedded PNG, JPEG, WebP or SVG"),x:Bs,y:Bs,w:Te().min(.5).max(1e5)}),R_=jt({id:zi,name:ks,kind:En(["gantry","pick","vision","test","load"]),dir:En(["x","y","z","none"]),on:zi.or(cr("")),speed:Te().min(.001).max(20),accel:Te().min(.01).max(500),settle:Te().min(0).max(10),fresh:hr(),img:Hs.nullable()}),P_=jt({id:zi,name:ks,img:Hs}),C_=jt({step:zi,type:En(["FS","SS"]),lag:Te().min(0).max(3600)}),L_=jt({id:zi,mod:zi,label:ks,to:Bs.nullable(),time:Te().min(0).max(3600).nullable(),links:tn(C_).max(12),part:jt({id:zi,to:zi.or(cr(""))}).nullable()}).refine(e=>e.to!==null||e.time!==null,{message:"needs a position or a time"}),ra=jt({v:cr(1),name:pi().trim().min(1).max(60),width:Te().min(10).max(1e5),height:Te().min(10).max(1e5),cycles:Te().int().min(1).max(8),target:Te().min(.05).max(3600),backdrop:Hs.nullable(),modules:tn(R_).min(1).max(24),parts:tn(P_).max(24),steps:tn(L_).min(1).max(150)}).superRefine((e,t)=>{let i=s=>t.addIssue({code:"custom",message:s}),n=new Map(e.modules.map(s=>[s.id,s])),r=new Set(e.parts.map(s=>s.id));(n.size!==e.modules.length||r.size!==e.parts.length)&&i("two modules or parts share an id");for(let s of e.modules){s.on&&!n.has(s.on)&&i(`${s.name} is carried by a module that does not exist`);let o=s.on;for(let h=0;o&&h<=e.modules.length;h++){if(o===s.id){i(`${s.name} cannot carry itself`);break}o=n.get(o)?.on}}let a=new Set;e.steps.forEach((s,o)=>{n.has(s.mod)||i(`step ${o+1} uses a module that does not exist`);for(let h of s.links)a.has(h.step)||i(`step ${o+1} waits for a step that is not above it`);s.part&&(!r.has(s.part.id)||s.part.to&&!n.has(s.part.to))&&i(`step ${o+1} hands over a part that does not exist`),a.has(s.id)&&i("two steps share an id"),a.add(s.id)})});function Gs(e,t){let i=new Map(e.modules.map(o=>[o.id,o])),n=o=>{let h=o;for(;i.get(h).on;)h=i.get(h).on;return h},r=new Map,a=new Map,s=[];for(let o=0;o<t;o++){let h=new Map,l=new Set,c=new Map(a);e.steps.forEach((u,d)=>{let m=i.get(u.mod),g=u.links.map(S=>({from:h.get(S.step),type:S.type,lag:S.lag})),v=a.get(u.mod);if(v!==void 0&&!g.some(S=>S.from===v&&S.type==="FS")&&g.push({from:v,type:"FS",lag:0}),!l.has(u.mod)){m.fresh&&r.set(u.mod,0);for(let[S,x]of c)S!==u.mod&&n(S)===n(u.mod)&&g.push({from:x,type:"FS",lag:0})}l.add(u.mod);let f=s.length,p={id:f,row:d,cycle:o,mod:u.mod,label:u.label,links:g,dur:u.time??0,settle:0,part:u.part},M=r.get(u.mod)??0;if(u.to!==null&&m.dir!=="none"&&Math.abs(u.to-M)>1e-9){if(u.time===null){let S=Us((u.to-M)/1e3,m.speed,m.accel);p.move={from:M,to:u.to,prof:S},p.settle=m.settle,p.dur=S.t+m.settle}else u.time>0&&(p.move={from:M,to:u.to,prof:n_(u.time)});r.set(u.mod,u.to)}h.set(u.id,f),a.set(u.mod,f),s.push(p)})}return s}function N_(e){let t=e.steps.length,i=Gs(e,3),n=[...new Map(e.steps.map((o,h)=>[o.mod,h])).values()],r=n.map(o=>{let h=[],l=[];for(let c of i.slice(2*t)){let u=-1/0;for(let d of c.links){let m=d.from-2*t;m>=0?u=Math.max(u,(d.type==="FS"?l:h)[m]+d.lag):m+t===o&&(u=Math.max(u,d.lag))}h.push(u),l.push(u+c.dur)}return n.map(c=>l[c])}),a=n.length,s=[n.map(()=>0)];for(let o=1;o<=a;o++)s.push(n.map((h,l)=>Math.max(...n.map((c,u)=>s[o-1][u]+r[u][l]))));return Math.max(...n.map((o,h)=>Math.min(...s.slice(0,a).map((l,c)=>(s[a][h]-l[h])/(a-c)))))}function Bh(e,t,i){let n=e.length/t,r=s=>e.slice(s*t,(s+1)*t).reduce((o,h)=>h.e>o.e?h:o),a=(s,o,h)=>Math.abs(s-o-h*i)<1e-6;for(let s=1;s<=Math.min(6,n-1);s++){let o=r(n-1);if(a(o.e,r(n-1-s).e,s))return{last:o,span:s};let h=e.slice(-t).find(l=>a(l.e,e[l.id-s*t].e,s));if(h)return{last:h,span:s}}return null}function D_(e){let t=e.steps.length,i=kh(Gs(e,e.cycles)),n=N_(e),r=i,a=Bh(r,t,n);for(let m=8;!a&&m<=64;m*=2)r=kh(Gs(e,m)),a=Bh(r,t,n);let{last:s,span:o}=a??{last:r.slice(-t).reduce((m,g)=>g.e>m.e?g:m),span:1},h=A_(r,s.id,s.e-o*n),l=new Map;for(let m of h){let g=r[m.id].mod;l.set(g,(l.get(g)??0)+(m.e-m.s)/o)}let c=r.length-i.length,u=h.map(m=>({...m,id:m.id>=c?m.id-c:m.id%t})),d=i[s.id-c].e;return{m:e,steps:i,total:i.reduce((m,g)=>Math.max(m,g.e),0),cycle:{s:Math.max(0,d-n),e:d,time:n,chain:u,parts:[...l].map(([m,g])=>({mod:m,time:g})).sort((m,g)=>g.time-m.time)}}}var I_=class{p;by=new Map;mods;constructor(e){this.p=e,this.mods=new Map(e.m.modules.map(t=>[t.id,t]));for(let t of e.steps){let i=this.by.get(t.mod);i?i.push(t):this.by.set(t.mod,[t])}}running(e,t){return(this.by.get(e)??[]).find(i=>i.s<=t&&t<i.e)??null}pos(e,t){let i=0,n=0;for(let r of this.by.get(e)??[]){if(r.s>t)break;if(r.cycle!==n&&(n=r.cycle,this.mods.get(e).fresh&&(i=0)),!r.move)continue;let{from:a,to:s,prof:o}=r.move;i=t>=r.s+o.t?s:a+(s-a)*Lh(o,t-r.s)/o.d}return i}offset(e,t){let i={x:0,y:0,z:0};for(let n=e;n;n=this.mods.get(n).on){let r=this.mods.get(n).dir;r!=="none"&&(i[r]+=this.pos(n,t))}return i}round(e,t){let i=0;for(let n of this.by.get(e)??[])n.s<=t&&(i=n.cycle);return i}freshRound(e,t){let i="";for(let n=e;n;n=this.mods.get(n).on)this.mods.get(n).fresh&&(i+=`${this.round(n,t)};`);return i}part(e,t,i){let n=this.p.steps.filter(h=>h.part?.id===e&&h.cycle===t).sort((h,l)=>h.e-l.e);if(t>0&&i<this.p.steps.filter(h=>h.part?.id===e&&h.cycle===t-1).reduce((h,l)=>Math.min(h,l.e),1/0))return null;let r={x:0,y:0,z:0},a="",s=0,o=h=>{if(!a)return!0;if(this.freshRound(a,s)!==this.freshRound(a,h))return!1;let l=this.offset(a,s),c=this.offset(a,h);return r.x+=c.x-l.x,r.y+=c.y-l.y,r.z+=c.z-l.z,!0};for(let h of n){if(h.e>i)break;if(!o(h.e))return null;a=h.part.to,s=h.e}return o(i)?{...r,on:a}:null}};function wn(e){let t=D_({...e,cycles:4}),i=new I_(t),n=t.cycle.time;for(let a of e.modules){if(!a.fresh||a.dir!=="x")continue;let s=t.steps.filter(d=>d.mod===a.id&&d.cycle===2&&d.move),o=s[0],h=s[s.length-1];if(!o||!h||o===h||h.move.to<=0)continue;let l=o.e-o.s,c=h.e-h.s,u=Math.min(1,n/(l+c));return{plan:t,rep:i,time:n,in:l*u,work:Math.max(0,n-(l+c)*u),out:c*u,product:a.id,at:{in0:o.s,in1:o.e,out0:h.s,out1:h.e},travel:h.move.to}}let r=t.steps.filter(a=>a.cycle===1).reduce((a,s)=>Math.max(a,s.e),0);return{plan:t,rep:i,time:n,in:0,work:n,out:0,product:null,at:{in0:r,in1:r,out0:r+n,out1:r+n},travel:e.width}}function U_(e,t){let i=wn(e).product;if(!i)return e;let n=e.steps.flatMap((r,a)=>r.mod===i&&r.to!==null?[a]:[]);return{...e,steps:e.steps.map((r,a)=>a===n[0]||a===n[n.length-1]?{...r,time:t/2}:r)}}function aa(e,t,i){let[n,r]=t==="in"?[e.at.in0,e.at.in1]:t==="work"?[e.at.in1,e.at.out0]:[e.at.out0,e.at.out1];return n+(r-n)*Math.min(1,Math.max(0,i))}var ki=(e,t,i)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e*2}" height="${t*2}" viewBox="0 0 ${e} ${t}" stroke="#1a2026" stroke-width="1">${i}</svg>`)}`,rt=(e,t,i,n,r,a=0,s="")=>`<rect x="${e}" y="${t}" width="${i}" height="${n}" rx="${a}" fill="${r}" ${s}/>`,mr=(e,t=2.2)=>e.map(([i,n])=>`<circle cx="${i}" cy="${n}" r="${t}" fill="#2a2f33" stroke="none"/>`).join(""),nn=e=>Array.from({length:e},(t,i)=>i),fi='stroke="none"',rn=800,Vs=500,mi={w:170,h:112,x:-175,y:329,stop:490,out:980},O_=[400,210],Hh=rt(1,1,32,32,"#1b1f23",2)+rt(7,7,20,20,"#aeb6bc",2,fi)+`<text x="17" y="20.5" font-family="sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1b1f23" ${fi}>CPU</text><circle cx="5" cy="5" r="1.4" fill="#d2a548" ${fi}/>`,F_=rt(.5,.5,11,61,"#256b8f",1)+nn(4).map(e=>rt(2.5,4+e*14,7,10,"#17191b",1,fi)).join("")+rt(1,59,10,2.5,"#d2a548",0,fi),Gh=[[38,33],[38,75]],Vh=nn(4).map(e=>[88+e*20,52]),z_=Gh.map((e,t)=>({name:`Processor ${t+1}`,img:ki(34,34,Hh),w:34,h:34,home:[111+t*46,80],pad:e})),k_=Vh.map((e,t)=>({name:`Memory ${t+1}`,img:ki(12,62,F_),w:12,h:62,home:[104+t*34,103],pad:e})),Wh=e=>ki(mi.w,mi.h,rt(.5,.5,169,111,"#1d6e45",3)+nn(4).map(t=>`<path d="M58 ${20+t*20}h12l8 6h84" fill="none" stroke="#3f9a68" stroke-width="1.4"/>`).join("")+Gh.map(([t,i])=>e?`<g transform="translate(${t-17} ${i-17})">${Hh}</g>`:rt(t-18,i-18,36,36,"none",1,'stroke="#d2a548" stroke-width="2.2"')).join("")+Vh.map(([t,i])=>rt(t-7,i-32,14,64,"#123c28",1,'stroke="#d2a548" stroke-width="1.4"')).join("")+nn(6).map(t=>rt(62+t*17,97,10,8,"#d2a548",0,fi)).join("")+mr([[8,8],[162,8],[8,104],[162,104]],3)),B_=(e,t)=>{let i=Math.min(...e.map(a=>a.home[0]-a.w/2))-24,n=Math.min(...e.map(a=>a.home[1]-a.h/2))-19,r=Math.max(...e.map(a=>a.home[1]+a.h/2))+19;return ki(rn,Vs,rt(0,0,rn,Vs,"#4b5055",0,fi)+rt(0,318,rn,134,"#2c3237",0,fi)+nn(54).map(a=>`<line x1="${a*15}" x2="${a*15}" y1="330" y2="440" stroke="#3a4147"/>`).join("")+rt(0,312,rn,14,"#c9cfd3")+rt(0,444,rn,14,"#c9cfd3")+mr(nn(14).flatMap(a=>[[30+a*57,319],[30+a*57,451]]))+rt(i,n,168,r-n,"#99a2a9",5)+rt(i+10,n+10,148,r-n-20,"#23282c",3)+e.map(a=>rt(a.home[0]-a.w/2-1,a.home[1]-a.h/2-1,a.w+2,a.h+2,"#343b41",2)).join("")+(t?rt(362,172,76,76,"#c9cfd3",4)+mr([[370,180],[430,180],[370,240],[430,240]],3)+'<circle cx="400" cy="210" r="29" fill="#17191b"/><circle cx="400" cy="210" r="21" fill="none" stroke="#f3f5f6" stroke-width="7"/><circle cx="400" cy="210" r="9" fill="#2a2f33"/>':"")+[22,754].map(a=>rt(a,24,24,284,"#aeb6bc")+rt(a+9,24,6,284,"#2a2f33",0,fi)).join(""))},H_=ki(210,18,rt(.5,.5,209,17,"#b4bbc0",2)+rt(20,4,40,10,"#c43d35",2)+rt(150,4,40,10,"#c43d35",2)),G_=ki(756,66,rt(.5,4,72,58,"#b4bbc0",3)+rt(683,4,72,58,"#b4bbc0",3)+rt(14,12,728,34,"#c9cfd3",2)+'<path d="M14 22H742M14 30H742" stroke="#99a2a9"/>'+rt(60,46,636,8,"#2a2f33",0,fi)+mr(nn(13).map(e=>[72+e*51,50]),1.8)),V_=ki(86,96,rt(4,.5,78,46,"#dde1e3",4)+mr([[12,9],[74,9],[12,38],[74,38]])+rt(28,46,30,22,"#99a2a9",2)+'<path d="M62 40c20 8 18 26 2 34" fill="none" stroke="#3a6ea8" stroke-width="3"/>'),W_=ki(34,34,'<circle cx="17" cy="17" r="15.5" fill="#c9cfd3"/><circle cx="17" cy="17" r="8.5" fill="#2a2f33"/><circle cx="17" cy="17" r="3.4" fill="#aeb6bc"/>'),Yt=(...e)=>e.map(t=>({step:t,type:"FS",lag:0}));function jh(e){let[t,i]=e.parts[0].home,n=[],r=(o,h,l,c,u,d=[],m=null)=>(n.push({id:o,mod:h,label:l,to:c,time:u,links:d,part:m}),o),a=(o,h,[l,c],u)=>[...Yt(r(`${o}x`,"gx",h,l-t,null,u)),...Yt(r(`${o}y`,"gy",h,i-c,null,u))];r("in","pcb","PCB in",mi.stop,null),r("clamp","clamp","Clamp",10,.2,Yt("in")),e.parts.forEach((o,h)=>{let l=h+1,c=a(`t${l}`,"To tray",o.home,h?Yt(`p${h}u`):[]);r(`g${l}d`,"pz","Down",-25,null,c),r(`g${l}v`,"pz","Vacuum on",null,.06,Yt(`g${l}d`),{id:`part${l}`,to:"pz"});let u=Yt(r(`g${l}u`,"pz","Up",0,null,Yt(`g${l}v`)));e.check!==null&&(u=Yt(r(`see${l}`,"cam",`Check part ${l}`,null,e.check,a(`c${l}`,"To camera",O_,u))));let d=a(`b${l}`,"To board",[mi.x+mi.stop+o.pad[0],mi.y+o.pad[1]],u);r(`p${l}d`,"pz","Down",-25,null,h?d:[...d,...Yt("clamp")]),r(`p${l}r`,"pz","Release",null,.06,Yt(`p${l}d`),{id:`part${l}`,to:"pcb"}),r(`p${l}u`,"pz","Up",0,null,Yt(`p${l}r`))}),r("open","clamp","Unclamp",0,.2,Yt(`p${e.parts.length}u`)),r("out","pcb","PCB out",mi.out,null,Yt("open"));let s={settle:0,fresh:!1,on:""};return{v:1,name:e.name,width:rn,height:Vs,cycles:3,target:e.target,backdrop:{src:B_(e.parts,e.check!==null),x:0,y:0,w:rn},modules:[{...s,id:"pcb",name:"PCB conveyor",kind:"load",dir:"x",speed:.3,accel:1.8,settle:.2,fresh:!0,img:{src:e.board,x:mi.x,y:mi.y,w:mi.w}},{...s,id:"clamp",name:"Board clamp",kind:"load",dir:"y",speed:.2,accel:2,img:{src:H_,x:295,y:450,w:210}},...e.check===null?[]:[{...s,id:"cam",name:"Bottom camera",kind:"vision",dir:"none",speed:1,accel:1,img:null}],{...s,id:"gy",name:"Gantry Y",kind:"gantry",dir:"y",speed:1,accel:8,settle:.04,img:{src:G_,x:22,y:i-78,w:756}},{...s,id:"gx",name:"Gantry X",kind:"gantry",dir:"x",on:"gy",speed:1.2,accel:10,settle:.04,img:{src:V_,x:t-43,y:i-62,w:86}},{...s,id:"pz",name:"Picker",kind:"pick",dir:"z",on:"gx",speed:.4,accel:8,img:{src:W_,x:t-17,y:i-17,w:34}}],parts:e.parts.map((o,h)=>({id:`part${h+1}`,name:o.name,img:{src:o.img,x:o.home[0]-o.w/2,y:o.home[1]-o.h/2,w:o.w}})),steps:n}}var j_=()=>jh({name:"Processor station",target:6,board:Wh(!1),parts:z_,check:.15}),X_=()=>jh({name:"Memory station",target:8,board:Wh(!0),parts:k_,check:null}),gr="eventsim.machines.v1",$_="eventsim.own.v1",Z_="1pdamyo",q_=jt({current:pi(),list:tn(jt({id:pi().regex(/^[a-z0-9]{1,12}$/),m:Ls()})).max(50)});function Y_(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return(t>>>0).toString(36)}var Ws=()=>[{id:"proc",m:ra.parse(j_())},{id:"mem",m:ra.parse(X_())}];function Xh(e){let t;try{t=JSON.parse(e??"null")}catch{return null}let i=q_.safeParse(t);if(!i.success)return null;let n=i.data.list.flatMap(r=>{let a=ra.safeParse(r.m);return a.success?[{id:r.id,m:a.data}]:[]});return n.length?{current:n.some(r=>r.id===i.data.current)?i.data.current:n[0].id,list:n}:null}function K_(e){let t=Xh(e(gr));if(t)return t;let i=Ws(),n=null;try{n=JSON.parse(e($_)??"null")}catch{}let r=ra.safeParse(n);return r.success&&Y_(JSON.stringify(r.data))!==Z_?(i.unshift({id:"mine",m:r.data}),{current:"mine",list:i}):{current:"proc",list:i}}function $h(){let e=crypto.getRandomValues(new Uint8Array(11));return`m${Array.from(e,t=>(t%36).toString(36)).join("")}`}var Zh=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t),J_=new class{store;data;seen=null;unsaved=new Map;watchers=[];constructor(e){this.store=e,this.data=K_(t=>this.read(t)),this.seen=this.read(gr)}get list(){return this.data.list}get current(){return this.get(this.data.current)??this.data.list[0]}get(e){return this.data.list.find(t=>t.id===e)}read(e){try{return this.store().getItem(e)}catch{return null}}pull(){let e=this.read(gr);if(e===null||e===this.seen)return;let t=Xh(e);if(t){this.seen=e,this.data.list=t.list.map(i=>{let n=this.get(i.id);return n&&Zh(n.m,i.m)?n:i});for(let[i,n]of this.unsaved)this.edit(i,n)}}edit(e,t){let{list:i}=this.data;t===null?i.length>1&&(this.data.list=i.filter(n=>n.id!==e)):this.data.list=this.get(e)?i.map(n=>n.id===e?{id:e,m:t}:n):[...i,{id:e,m:t}]}set(e,t){for(let[i,n]of t)this.unsaved.set(i,n);this.pull();for(let[i,n]of t)this.edit(i,n);this.data.current=this.get(e)?e:this.data.list[0].id;try{let i=JSON.stringify(this.data);return this.store().setItem(gr,i),this.seen=i,this.unsaved.clear(),!0}catch{return!1}}watch(e){this.watchers.push(e)}sync(){let e=this.data.list;if(this.pull(),this.data.list!==e)for(let t of this.watchers)t()}select(e){this.get(e)&&this.set(e,[])}put(e,t){return this.get(e)?.m===t?this.unsaved.size===0:this.set(this.data.current,[[e,t]])}add(e){let t=$h();return this.set(this.data.current,[[t,e]]),t}remove(e){this.data.list.length>1&&this.set(this.data.current,[[e,null]])}restore(){this.pull();let e=Ws().filter(t=>!this.get(t.id)&&!this.data.list.some(i=>Zh(i.m,t.m)));this.set(this.data.current,e.slice(0,Math.max(0,12-this.data.list.length)).map(t=>[$h(),t.m]))}}(()=>localStorage);typeof window<"u"&&window.addEventListener("storage",e=>{e.key===gr&&J_.sync()});var sa=e=>Math.round(e*1e4)/1e4,Q_=e=>({in:sa(e.in),work:sa(e.work),out:sa(e.out)}),ev=e=>e.grippers===2?2*e.handle:Math.max(10,10*e.handle),qh=(e,t)=>U_(e,ev(t));function Yh(e,t,i=null){return{name:e.m.name.slice(0,40),part:"part",parts:1,pickPlace:1,align:0,failures:t?.failures??!0,mtbfMin:t?.mtbfMin??60,mttrMin:t?.mttrMin??3,machine:{id:e.id,name:e.m.name,...Q_(wn(e.m)),fed:i?sa(wn(qh(e.m,i)).work):null,w:Math.min(100,Math.max(.05,e.m.width/1e3))}}}function tv(e){let t=wn(e).product,i=e.modules.find(n=>n.id===t)?.img;return i?Math.min(.5,Math.max(.05,i.w/1e3)):null}function iv(e){let t=e.slice(0,5),i=t.map(s=>Yh(s)),n=Math.max(...i.map(s=>s.machine.in+s.machine.work+s.machine.out)),r=t.map(s=>tv(s.m)).find(s=>s!==null)??Ph.boardLen,a={...Ph,speed:.3,convLen:.8,boardLen:r,timeCv:.02,releaseEvery:q0(n),cells:i};return Z0.parse({...a,warmupMin:Math.min(120,Math.max(a.warmupMin,Math.ceil(1.5*Th(a)/60)))})}function Kh(e,t){let i=!1,n=e.cells.map(r=>{let a=r.machine&&t(r.machine.id);if(!a)return r;let s=Yh(a,r,e.robot);return s.name===r.name&&["name","in","work","out","fed","w"].every(o=>s.machine[o]===r.machine[o])?r:(i=!0,s)});return i?{...e,cells:n}:e}var Jh=(e,t)=>t*(e.naturalHeight||1)/(e.naturalWidth||1);async function nv(e){let t=e.m,i=new Map,n=[["back",t.backdrop],...t.modules.map(l=>[`m:${l.id}`,l.img]),...t.parts.map(l=>[`p:${l.id}`,l.img])];await Promise.all(n.map(async([l,c])=>{if(!c)return;let u=new Image;u.src=c.src;try{await u.decode(),i.set(l,u)}catch{}}));let r=wn(t),a=t.modules.find(l=>l.id===r.product),s=a&&i.get(`m:${a.id}`),o=a?.img&&s?{w:a.img.w,h:Jh(s,a.img.w),src:s}:null,h={id:e.id,m:t,flow:r,fed:null,work:o?{x:a.img.x+r.rep.offset(a.id,r.at.in1).x+o.w/2,y:a.img.y+o.h/2}:{x:t.width/2,y:Math.max(t.height/2,t.height-120)},imgs:i,centre:o?a.img.y+o.h/2:t.height/2,front:o?a.img.x+o.w:0,board:o,finished:null};if(o){let l=r.at.out0-1e-6,c=oa(h,l,!0),u=c.find(f=>f.key===`m:${a.id}`),d=new Set(t.parts.flatMap(f=>r.rep.part(f.id,2,l)?.on===a.id?[`p:${f.id}:2`]:[])),m=Math.min(4,700/o.w),g=document.createElement("canvas");g.width=Math.round(o.w*m),g.height=Math.round(o.h*m);let v=g.getContext("2d");for(let f of c)(f===u||d.has(f.key))&&v.drawImage(f.img,(f.x-u.x)*m,(f.y-u.y)*m,f.w*m,f.h*m);h.finished=g}return h}function Tn(e,t){for(let i=t-1;i>=0;i--){let n=e[i];if(n?.board&&n.finished)return{img:n.finished,w:n.board.w,h:n.board.h}}for(let i=t;i<e.length;i++){let n=e[i];if(n?.board)return{img:n.board.src,w:n.board.w,h:n.board.h}}return null}function oa(e,t,i,n=e.flow){let{m:r,imgs:a}=e,s=[],o=(l,c,u,d,m)=>{let g=a.get(c);g&&s.push({key:l,img:g,x:u.x+d.x,y:u.y-d.y,w:u.w,h:Jh(g,u.w),layer:m,scale:Math.max(.8,Math.min(1.2,1+d.z*.0045))})};r.backdrop&&o("back","back",r.backdrop,{x:0,y:0,z:0},0);let h=new Map(r.modules.map((l,c)=>[l.id,10+c*10]));for(let l of r.modules)l.img&&(i||l.id!==n.product)&&o(`m:${l.id}`,`m:${l.id}`,l.img,n.rep.offset(l.id,t),h.get(l.id));for(let l of r.parts)for(let c=0;c<4;c++){let u=n.rep.part(l.id,c,t);if(!u||!i&&u.on===n.product)continue;let d=u.on&&r.modules.find(m=>m.id===u.on).dir==="z";o(`p:${l.id}:${c}`,`p:${l.id}`,l.img,u,u.on?h.get(u.on)+(d?-5:5):9)}return s.sort((l,c)=>l.layer-c.layer)}function Qh(e,t,i,n,r,a,s,o=t.flow){for(let h of oa(t,i,n,o)){let l=h.w*h.scale,c=h.h*h.scale;e.drawImage(h.img,r+(h.x+(h.w-l)/2)*s,a+(h.y+(h.h-c)/2)*s,l*s,c*s)}}function js(e,t){let i=e.convs;return t.conv==="belt"?i.flatMap((n,r)=>[{x0:n.x0,x1:n.x1,j:r},...i[r+1]?[{x0:n.x1,x1:i[r+1].x0,j:null}]:[]]):[{x0:i[0].x0,x1:i[i.length-1].x1,j:null}]}var _r=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},vr=(e,t,i)=>({x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i}),la=(e,t,i)=>(e-t)/(i-t);function ha(e,t,i,n){let r=n.x-e.x,a=n.y-e.y,s=Math.hypot(r,a),o=t+i-1e-6;s>o&&(r*=o/s,a*=o/s,s=o);let h=Math.max(-1,Math.min(1,(s*s-t*t-i*i)/(2*t*i))),l=-Math.acos(h),c=Math.atan2(a,r)-Math.atan2(i*Math.sin(l),t+i*Math.cos(l));return{tool:{x:e.x+r,y:e.y+a},elbow:{x:e.x+t*Math.cos(c),y:e.y+t*Math.sin(c)}}}function rv(e,t,i){let n=t.step,r=e.slots[i-1]??e.home;if(!n)return t.blocked?{tool:r,z:1,carry:!1}:{tool:e.home,z:1,carry:!1};let a=t.progress;switch(n.k){case 0:return{tool:e.home,z:1,carry:!1};case 1:return a<.5?{tool:vr(e.home,e.fid[0],_r(a/.5)),z:1,carry:!1}:{tool:vr(e.fid[0],e.fid[1],_r(la(a,.5,1))),z:1,carry:!1};case 3:return{tool:vr(r,e.home,_r(a/.4)),z:1,carry:!1};case 2:{let s=n.part===0?e.fid[1]:e.slots[n.part-1],o=e.pockets[(n.b*i+n.part)%e.pockets.length],h=e.slots[n.part];return a<.3?{tool:vr(s,o,_r(a/.3)),z:1,carry:!1}:a<.42?{tool:o,z:1-Math.sin(Math.PI*la(a,.3,.42)),carry:a>=u_}:a<.78?{tool:vr(o,h,_r(la(a,.42,.78))),z:1,carry:!0}:a<.94?{tool:h,z:1-Math.sin(Math.PI*la(a,.78,.94)),carry:a<d_}:{tool:h,z:1,carry:!1}}}return{tool:e.home,z:1,carry:!1}}function av(e,t,i){let n=e.scenario,r=n.speed,a=n.cells.length,s=n.cells.map((g,v)=>{let f=Uh(e,v,i),p=t.cells[v];if(g.machine){let x=p.machine?.art?.flow,w=f.step?.k,A=x?f.blocked?aa(x,"work",1):w===void 0?aa(x,"in",0):aa(x,w===0?"in":w===3?"out":"work",f.progress):0;return{now:f,robot:{tool:p.home,elbow:p.home,z:1,carry:!1},clock:A}}let M=rv(p,f,g.parts),S=ha(p.base,t.a1,t.a2,M.tool);return{now:f,robot:{tool:S.tool,elbow:S.elbow,z:M.z,carry:M.carry},clock:0}}),o=[],h=g=>{let v=e.boards[g];return n.cells.map((f,p)=>m_(e,v,p,i,s[p].now.board===g?s[p].now:void 0))};for(let g=0;g<=a;g++)for(let v of f_(e,g,i))o.push({id:v.b.id,x:t.convs[g].x0+v.x-t.bl/2,placed:h(v.b.id),after:g,inside:!1});s.forEach((g,v)=>{let f=g.now;if(f.board<0)return;let p=t.cells[v],M=p.machine;if(M){let x=M.art,w=x?.board&&x.flow.product?(x.front+x.flow.rep.offset(x.flow.product,g.clock).x)/1e3-t.bl/2:p.cx-M.origin.x;o.push({id:f.board,x:M.origin.x+w,placed:h(f.board),after:v,inside:!0});return}let S=p.x0+t.p;f.step?.k===0?S=p.x0+Math.min(t.p,f.elapsed*r):f.step?.k===3&&(S=p.x0+t.p+Math.min(t.p,Math.max(0,f.elapsed-n.clamp)*r)),o.push({id:f.board,x:S-t.bl/2,placed:h(f.board),after:v,inside:!1})});let l=e.boards,c=t.convs[a].x1,u=1.4*t.bl/r,d=zt(l.length,g=>l[g].D[a],i-u),m=zt(l.length,g=>l[g].D[a],i);for(let g=d;g<m;g++){let v=l[g];o.push({id:v.id,x:c+r*(i-v.D[a])-t.bl/2,placed:n.cells.map(f=>f.parts),after:a,inside:!1})}return{t:i,boards:o,cells:s,belts:js(t,n).map(g=>g.j===null?r*i:Oh(e,g.j,i)),queue:Fs(e,i),done:ia(e,i)}}var ec=(e,t)=>Tn(e.cells.map(i=>i.machine?.art??null),t),Xs={w:.8,h:.5,centre:.385};function sv(e,t,i=[]){let n=e.boardLen,r=n*Ah,a=t.pitch,s=e.convLen,o=r/2+.012,h=e.cells.map((f,p)=>f.machine?[]:K0(p,f.parts)),l=[],c=[],u=0;e.cells.forEach((f,p)=>{l.push({x0:u,x1:u+s}),u+=s;let M=u;if(f.machine){let P=i[p]??null,N=P?P.m.width/1e3:Xs.w,L=P?P.m.height/1e3:Xs.h,D=P?P.centre/1e3:Xs.centre,z={x:M-(P?P.front/1e3:0),y:D};u=P?.board?M+P.flow.travel/1e3:M+N+n;let R={x:z.x+N/2,y:D-L/2};c.push({x0:M,x1:u,cx:R.x,base:R,tray:{x0:R.x,x1:R.x,y0:R.y,y1:R.y},pockets:[R],home:R,fid:[R,R],slots:[R],housing:{x0:z.x,x1:z.x+N,y0:D-L,y1:D},machine:{origin:z,art:P}});return}let S=u+2*a;u=S;let x=M+a-n/2,w={x,y:o+.75*n},A={x0:x+.35*n,x1:x+.85*n,y0:o+.13*n,y1:o+.47*n},_=[];for(let P=0;P<2;P++)for(let N=0;N<3;N++)_.push({x:A.x0+(N+.5)*(A.x1-A.x0)/3,y:A.y0+(P+.5)*(A.y1-A.y0)/2});let y=.05*n;c.push({x0:M,x1:S,cx:x,base:w,tray:A,pockets:_,home:{x:(A.x0+A.x1)/2,y:A.y1+.08*n},fid:[{x:x-n/2+y,y:-r/2+y},{x:x+n/2-y,y:r/2-y}],slots:h[p].map(P=>({x:x+P.x*n,y:P.y*n})),housing:{x0:M-.03,x1:S+.03,y0:-o-.05,y1:w.y+.95*n},machine:null})}),l.push({x0:u,x1:u+s}),u+=s;let d={x0:-1.6*n,x1:-.06*n,y0:-o-.03,y1:o+.03},m={x0:u+.06*n,x1:u+1.6*n,y0:d.y0,y1:d.y1},g=Math.max(...c.map(f=>f.housing.y1)),v=Math.min(...c.map(f=>f.housing.y0));return{bl:n,bw:r,p:a,L:s,beltHalf:o,convs:l,cells:c,loader:d,unloader:m,a1:.85*n,a2:.85*n,boardSlots:h,bounds:{x0:d.x0-.05,x1:m.x1+.05,y0:v-.45*n,y1:g+.4*n}}}var $s=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},tc=.35;function ic(e,t){let i=e[t],n=e[t-1];return!!n&&n.kind!=="move"&&n.hand!==i.hand}var nc=(e,t)=>ic(e,t)?.675:.5,ca=(e,t)=>{let i=e[t];return i.s+(i.e-i.s)*nc(e,t)};function ov(e,t){let{map:i,tasks:n}=e.robot,r=e.scenario.robot,a=zt(n.length,v=>n[v].s,t)-1,s=v=>i.kind==="row"?i.at[v].x:i.at[v].dir;if(a<0)return{turn:s(0),reach:1,low:0,flip:0,held:[],task:null};let o=n[a],h=t<o.e,l=h?(t-o.s)/Math.max(1e-9,o.e-o.s):1,c=o.kind==="move"?a-1:a;for(;c>=0&&n[c].kind==="move";)c--;let u=c>=0?n[c].hand:0,d=a+1;for(;d<n.length&&n[d].kind==="move";)d++;let m=d<n.length?n[d].hand:u,g={turn:s(o.to),reach:1,low:0,flip:u,held:[],task:h?o:null};if(o.kind==="move"){let v=Ih(i,o.from,o.to),f=Math.abs(v)*(i.kind==="row"?1:i.R),p=f>0?Lh(Us(f,r.speed,r.accel),t-o.s)/f:1;g.turn=h?s(o.from)+v*p:s(o.to),g.reach=1-.3*Math.sin(Math.PI*Math.min(1,p))*Math.min(1,f/.6),g.flip=u+(m-u)*$s(p)}else if(h){let v=ic(n,a),f=v?(l-tc)/.65:l;v&&(g.flip=1-o.hand+(2*o.hand-1)*$s(l/tc)),g.low=f>0?Math.sin(Math.PI*f):0}for(let v=a;v>=0&&v>a-16;v--){let f=n[v];if(f.kind!=="pick"||ca(n,v)>t)continue;let p=!1;for(let M=v+1;M<=a&&!p;M++)p=n[M].kind==="place"&&n[M].b===f.b&&ca(n,M)<=t;p||g.held.push({b:f.b,hand:f.hand})}return g}function lv(e,t,i){let{tasks:n}=e.robot,r=g=>zt(n.length,v=>n[v].s,g-1e-7),a=e.cells.map((g,v)=>{let f=Uh(e,v,i),p=t[v]?.fed??t[v]?.flow,M=(y,P)=>p?aa(p,y,P):0,S=f.step;if(!S)return{now:f,clock:f.blocked?M("work",1):M("in",0),board:f.blocked};if(S.k===0||S.k===3){let y=nc(n,r(S.s));return S.k===0?f.progress<y?{now:f,clock:M("in",f.progress/y),board:!1}:{now:f,clock:M("in",1),board:!0}:f.progress<y?{now:f,clock:M("work",1),board:!0}:{now:f,clock:M("out",(f.progress-y)/(1-y)),board:!1}}let x=e.cells[v].steps,w=x.indexOf(S,Math.max(0,zt(x.length,y=>x[y].s,S.s-1e-7))),A=0,_=0;for(;w>0&&x[w-1].b===S.b&&x[w-1].k!==0;)w--;for(;w<x.length&&x[w].b===S.b&&x[w].k!==3;w++)_+=x[w].dur,x[w]===S&&(A=_-S.dur*(1-f.progress));return{now:f,clock:M("work",S.k===2&&_===S.dur?f.progress:A/_),board:!0}}),s=e.boards,o=zt(s.length,g=>s[g].E[0],i),h=e.scenario.releaseEvery<=0,l=o>0?r(s[o-1].E[0]):-1,c=l>=0&&n[l]?ca(n,l):-10,u=null;i<c?u=1:(h||Fs(e,i)>0)&&(u=$s((i-(h?c:Math.max(c,s[o]?.rel??c)))/.7));let d=[],m=ia(e,i);for(let g=Math.max(0,m-2);g<=m&&g<s.length;g++){let v=s[g],f=v.D[v.D.length-1];if(!Number.isFinite(f)||f>i)continue;let p=r(f);if(!n[p]||ca(n,p)>i)continue;let M=Math.max(0,(i-v.done)/1.4);(M<1||!Number.isFinite(M))&&d.push({b:v.id,u:Number.isFinite(M)?M:0})}return{t:i,robot:ov(e,i),machines:a,next:u,leaving:d,queue:Fs(e,i),done:m}}function hv(e,t){let i=t.robot.task,n=e.scenario.cells.length,r=s=>s===0?"the infeed":s>n?"the outfeed":e.scenario.cells[s-1].name;if(!i)return t.robot.held.length?"Waiting with a board":"Waiting";let a=`${(t.t-i.s).toFixed(1)} / ${(i.e-i.s).toFixed(1)} s`;return i.kind==="move"?`${t.robot.held.length?"Carrying a board":"Moving"} to ${r(i.to)} \xB7 ${a}`:`${i.kind==="pick"?"Picking up at":"Setting down at"} ${r(i.to)} \xB7 ${a}`}var ua='"Barlow Semi Condensed", "Barlow", system-ui, sans-serif',Zs={place:"Placing",align:"Aligning",in:"Board in",out:"Board out",blocked:"Blocked",starved:"Waiting for a board",down:"Stopped"},cv=class{canvas;focus=0;ctx;w=0;h=0;dpr=1;ovH=0;ov={s:1,ox:0,oy:0};constructor(e){this.canvas=e,this.ctx=e.getContext("2d")}resize(){let e=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2),this.w=e.width,this.h=e.height,this.canvas.width=Math.max(1,Math.round(e.width*this.dpr)),this.canvas.height=Math.max(1,Math.round(e.height*this.dpr))}pick(e,t,i){let n=this.canvas.getBoundingClientRect();if(t-n.top>this.ovH)return-1;let r=(e-n.left-this.ov.ox)/this.ov.s,a=-1,s=1/0;return i.cells.forEach((o,h)=>{let l=Math.abs((o.x0+o.x1)/2-r);l<s&&(s=l,a=h)}),a}draw(e,t,i,n){let{ctx:r,w:a,h:s}=this;if(a<10||s<10)return;r.setTransform(this.dpr,0,0,this.dpr,0,0),r.fillStyle=n.floor,r.fillRect(0,0,a,s);let o=t.bounds,h=t.cells.some(w=>w.machine),l=this.ovH=Math.round(Math.max(54,h?Math.min(s*.42,(a-24)/(o.x1-o.x0)*(o.y1-o.y0)+28):Math.min(92,s*.2))),c=h?14:0,u=Math.min((a-24)/(o.x1-o.x0),(l-14-c)/(o.y1-o.y0));this.ov={s:u,ox:(a-(o.x1-o.x0)*u)/2-o.x0*u,oy:(l+c)/2+(o.y1+o.y0)/2*u},this.scene(e,t,i,n,this.ov,!1);let d=t.cells[Math.min(this.focus,t.cells.length-1)],m=d.x1-d.x0+2*Math.min(t.L,1.1)*(d.machine?.3:.75),g=Math.max(m,1.3),v=s-l,f=Math.min((a-20)/g,(v-20)/(o.y1-o.y0)),p=(d.x0+d.x1)/2,M={s:f,ox:a/2-p*f,oy:l+v/2+(o.y1+o.y0)/2*f};r.save(),r.beginPath(),r.rect(0,l,a,v),r.clip(),this.scene(e,t,i,n,M,!0),r.restore(),r.strokeStyle=n.frame,r.lineWidth=1,r.beginPath(),r.moveTo(0,l+.5),r.lineTo(a,l+.5),r.stroke();let S=this.ov.ox+(0-M.ox)/f*u,x=this.ov.ox+(a-M.ox)/f*u;r.strokeStyle=n.accent,r.lineWidth=2,r.strokeRect(Math.max(2,S),4,Math.min(a-4,x)-Math.max(2,S),l-8)}scene(e,t,i,n,r,a){let s=this.ctx,o=e.scenario,h=f=>r.ox+f*r.s,l=f=>r.oy-f*r.s,c=f=>f*r.s,u=f=>[h(f.x0),l(f.y1),c(f.x1-f.x0),c(f.y1-f.y0)];if(a){s.save(),s.setLineDash([c(.04),c(.03)]),s.strokeStyle=n.mark,s.lineWidth=Math.max(2,c(.012));for(let f of t.cells){let p=.06;s.strokeRect(...u({x0:f.housing.x0-p,x1:f.housing.x1+p,y0:f.housing.y0-p,y1:f.housing.y1+p}))}s.restore()}for(let[f,p,M]of[[t.loader,i.queue,`Loader \xB7 ${i.queue} waiting`],[t.unloader,i.done,`Unloader \xB7 ${i.done.toLocaleString("en-IN")} done`]]){s.fillStyle=n.housing,s.fillRect(...u(f)),s.strokeStyle=n.frame,s.lineWidth=1,s.strokeRect(...u(f));let S=Math.min(p,8);for(let x=0;x<S;x++){let w=f.y0+.02+x*(f.y1-f.y0-.04)/8;s.fillStyle=n.pcb,s.fillRect(h(f.x0+.03),l(w+.006),c(f.x1-f.x0-.06),Math.max(1,c(.008)))}a&&this.text(M,h((f.x0+f.x1)/2),l(f.y0)+16,n.muted,12,"center")}t.cells.forEach((f,p)=>{f.machine||(s.fillStyle=n.housing,Rn(s,...u(f.housing),c(.03)),s.fill(),a||(s.strokeStyle=n.state[i.cells[p].now.state],s.lineWidth=2,s.stroke()))});let d=t.convs[0].x0,m=t.convs[t.convs.length-1].x1;if(s.fillStyle=n.belt,s.fillRect(h(d),l(t.beltHalf),c(m-d),c(2*t.beltHalf)),a){s.save(),s.beginPath(),s.rect(h(d),l(t.beltHalf),c(m-d),c(2*t.beltHalf)),s.clip(),s.strokeStyle=n.stripe,s.lineWidth=1;let f=.05;s.beginPath(),js(t,o).forEach((p,M)=>{for(let S=p.x0+i.belts[M]%f;S<p.x1;S+=f)s.moveTo(h(S),l(t.beltHalf)),s.lineTo(h(S),l(-t.beltHalf))}),s.stroke(),s.restore()}s.fillStyle=n.rail;let g=Math.max(1.5,c(.012));s.fillRect(h(d),l(t.beltHalf)-g,c(m-d),g),s.fillRect(h(d),l(-t.beltHalf),c(m-d),g),a&&t.convs.forEach((f,p)=>{let M=`${p===0?"Infeed":p===t.convs.length-1?"Outfeed":`Buffer ${p}`} \xB7 ${o.convLen} m \xB7 ${o.speed} m/s  \u2192`;s.font=`500 12px ${ua}`;let S=s.measureText(M).width/2+6,x=Math.max(h(f.x0+.1),0),w=Math.min(h(f.x1-.1),this.w);w-x<2*S||this.text(M,Math.min(Math.max((x+w)/2,x+S),w-S),l(-t.beltHalf)+18,n.muted,12,"center")}),t.cells.forEach((f,p)=>{let M=f.machine;M&&(M.art?Qh(s,M.art,i.cells[p].clock,i.cells[p].now.board>=0,h(M.origin.x),l(M.origin.y),r.s/1e3):(s.fillStyle=n.housing,s.fillRect(...u(f.housing))))}),t.cells.forEach((f,p)=>{if(f.machine||(s.fillStyle=n.tray,Rn(s,...u(f.tray),c(.008)),s.fill(),!a))return;let M=t.boardSlots[p][0],S=Math.min(M.w*t.bl,(f.tray.x1-f.tray.x0)/3*.7),x=Math.min(M.h*t.bl,(f.tray.y1-f.tray.y0)/2*.7);for(let w of f.pockets)this.chip(h(w.x-S/2),l(w.y+x/2),c(S),c(x),n,"")});let v=o.cells.map(f=>f.part);for(let f of i.boards){if(f.inside)continue;let p=ec(t,f.after);if(!p){this.board(f,t,n,h,l,c,a,v);continue}let M=c(p.w/1e3),S=c(p.h/1e3);s.drawImage(p.img,h(f.x)-M/2,l(0)-S/2,M,S)}t.cells.forEach((f,p)=>{let M=i.cells[p],S=M.now.state;f.machine||this.robot(f,M.robot,t,n,h,l,c,a,p),s.strokeStyle=f.machine?n.state[S]:n.frame,s.lineWidth=a||f.machine?2:1,Rn(s,...u(f.housing),f.machine?2:c(.03)),s.stroke();let x=f.machine?Math.min(6,c(.012)):Math.max(3,c(.014)),w=f.machine?l(f.housing.y1+.03):l(f.housing.y1)+x*2.2;[[["down"],n.state.down],[["blocked","starved"],n.state.blocked],[["place","align","in","out"],n.state.place]].forEach(([_,y],P)=>{(!f.machine||a)&&(s.beginPath(),s.arc(h(f.housing.x0)+x*((f.machine?1:2.4)+P*2.6),w,x,0,Math.PI*2),s.fillStyle=_.includes(S)?y:n.frame,s.fill())});let A=o.cells[p];if(a){let _=l(f.housing.y1+.06)-8,y=h(f.housing.x0-.06),P=h(f.housing.x1+.06),N=A.machine?`${e.d.cycle[p].toFixed(2)} s per board`:`places ${A.parts} \xD7 ${A.part}`;this.text(`${A.name}`,y,_,n.ink,15,"left",700);let L=s.measureText(A.name).width;s.font=`500 13px ${ua}`,y+L+12+s.measureText(N).width<=P&&this.text(N,P,_,n.muted,13,"right"),this.status(e,p,i,h((f.housing.x0+f.housing.x1)/2),l(f.housing.y0-.06)+20,n)}else this.text(f.machine?A.name:String.fromCharCode(65+p),h((f.housing.x0+f.housing.x1)/2),l(f.housing.y1)-3,n.ink,f.machine?12:11,"center",700)})}status(e,t,i,n,r,a){let s=i.cells[t].now,o=e.scenario.cells[t],h=Zs[s.state];if(s.state==="down"){let u=e.cells[t].down.find(d=>d.s<=i.t&&i.t<d.e);u&&Number.isFinite(u.e)&&(h=`Stopped \xB7 back in ${Math.ceil(u.e-i.t)} s`)}else if(s.step){let u=`${s.elapsed.toFixed(1)} / ${s.step.dur.toFixed(1)} s`;h=o.machine?`${s.step.k===0?"Board in":s.step.k===3?"Board out":"Working"} \xB7 ${u}`:s.state==="place"?`Placing ${o.part} ${s.step.part+1} of ${o.parts} \xB7 ${u}`:`${Zs[s.state]} \xB7 ${u}`}else s.state==="blocked"&&(h="Blocked \xB7 next conveyor full");let l=this.ctx;l.font=`600 13px ${ua}`;let c=l.measureText(h).width;l.beginPath(),l.arc(n-c/2-9,r-4.5,5,0,Math.PI*2),l.fillStyle=a.state[s.state],l.fill(),this.text(h,n+4,r,a.ink,13,"center",600)}board(e,t,i,n,r,a,s,o){let h=this.ctx,l=n(e.x-t.bl/2),c=r(t.bw/2),u=a(t.bl),d=a(t.bw);if(s&&(h.fillStyle=i.shadow,Rn(h,l+a(.006),c+a(.006),u,d,a(.008)),h.fill()),h.fillStyle=i.pcb,Rn(h,l,c,u,d,a(.008)),h.fill(),s){h.strokeStyle=i.pcbEdge,h.lineWidth=1,h.stroke(),h.strokeStyle=i.pcbEdge,h.beginPath();for(let m=1;m<5;m++){let g=c+d*m/5;h.moveTo(l+u*.04,g),h.lineTo(l+u*.96,g)}h.stroke(),t.boardSlots.forEach((m,g)=>{m.forEach((v,f)=>{let p=n(e.x+(v.x-v.w/2)*t.bl),M=r((v.y+v.h/2)*t.bl),S=a(v.w*t.bl),x=a(v.h*t.bl);if(f<(e.placed[g]??0))this.chip(p,M,S,x,i,o[g]??"");else{h.strokeStyle=i.pad,h.lineWidth=Math.max(1,a(.002)),h.strokeRect(p,M,S,x),h.fillStyle=i.pad;let w=Math.max(1,a(.003));for(let A=1;A<4;A++)h.fillRect(p+S*A/4-w/2,M-w*1.5,w,w),h.fillRect(p+S*A/4-w/2,M+x+w*.5,w,w)}})}),h.fillStyle=i.pad;for(let[m,g]of[[-.45,-.45],[.45,.45]])h.beginPath(),h.arc(n(e.x+m*t.bl),r(g*t.bw),Math.max(1.5,a(.004)),0,Math.PI*2),h.fill();u>70&&this.text(`#${e.id+1}`,l+4,c+d-4,"rgba(255,255,255,0.75)",10,"left")}}chip(e,t,i,n,r,a){let s=this.ctx;s.fillStyle=r.chip,Rn(s,e,t,i,n,Math.min(i,n)*.08),s.fill(),s.strokeStyle=r.chipEdge,s.lineWidth=1,s.stroke(),i>6&&(s.fillStyle=r.chipEdge,s.beginPath(),s.arc(e+i*.2,t+n*.2,Math.max(1,Math.min(i,n)*.07),0,Math.PI*2),s.fill()),a&&i>24&&n>12&&this.text(a,e+i/2,t+n/2+3.5,r.chipEdge,10,"center",600)}robot(e,t,i,n,r,a,s,o,h){let l=this.ctx,c=i.bl;if(!o){l.strokeStyle=n.robot,l.lineWidth=2,l.beginPath(),l.moveTo(r(e.base.x),a(e.base.y)),l.lineTo(r(t.elbow.x),a(t.elbow.y)),l.lineTo(r(t.tool.x),a(t.tool.y)),l.stroke();return}let u=s(.01+.012*t.z);l.save(),l.translate(u,u),l.strokeStyle=n.shadow,l.lineCap="round",l.lineWidth=s(.11*c),An(l,r(e.base.x),a(e.base.y),r(t.elbow.x),a(t.elbow.y)),l.lineWidth=s(.09*c),An(l,r(t.elbow.x),a(t.elbow.y),r(t.tool.x),a(t.tool.y)),l.restore(),l.beginPath(),l.arc(r(e.base.x),a(e.base.y),s(.17*c),0,Math.PI*2),l.fillStyle=n.base,l.fill(),l.strokeStyle=n.robotEdge,l.lineWidth=1,l.stroke(),l.lineCap="round",l.strokeStyle=n.robotEdge,l.lineWidth=s(.11*c)+2,An(l,r(e.base.x),a(e.base.y),r(t.elbow.x),a(t.elbow.y)),l.strokeStyle=n.robot,l.lineWidth=s(.11*c),An(l,r(e.base.x),a(e.base.y),r(t.elbow.x),a(t.elbow.y)),l.strokeStyle=n.robotEdge,l.lineWidth=s(.09*c)+2,An(l,r(t.elbow.x),a(t.elbow.y),r(t.tool.x),a(t.tool.y)),l.strokeStyle=n.robot,l.lineWidth=s(.09*c),An(l,r(t.elbow.x),a(t.elbow.y),r(t.tool.x),a(t.tool.y)),l.lineCap="butt";for(let[d,m]of[[e.base,.06],[t.elbow,.05]])l.beginPath(),l.arc(r(d.x),a(d.y),s(m*c),0,Math.PI*2),l.fillStyle=n.robotEdge,l.fill();if(t.carry){let d=i.boardSlots[h][0],m=s(d.w*c),g=s(d.h*c);this.chip(r(t.tool.x)-m/2,a(t.tool.y)-g/2,m,g,n,"")}l.beginPath(),l.arc(r(t.tool.x),a(t.tool.y),s((.03+.025*t.z)*c),0,Math.PI*2),l.fillStyle=n.base,l.fill(),l.strokeStyle=n.robotEdge,l.lineWidth=1.5,l.stroke()}text(e,t,i,n,r,a,s=500){let o=this.ctx;o.font=`${s} ${r}px ${ua}`,o.textAlign=a,o.fillStyle=n,o.fillText(e,t,i)}};function An(e,t,i,n,r){e.beginPath(),e.moveTo(t,i),e.lineTo(n,r),e.stroke()}function Rn(e,t,i,n,r,a){let s=Math.max(0,Math.min(a,n/2,r/2));e.beginPath(),e.roundRect(t,i,n,r,s)}var xr='"Barlow Semi Condensed", "Barlow", system-ui, sans-serif',uv={scara:{arm:"#f2b705",edge:"#6e5500",base:.11,a:.1,b:.075},six:{arm:"#e8702a",edge:"#6b2f0c",base:.17,a:.13,b:.09},cobot:{arm:"#dfe5ea",edge:"#3b7fb8",base:.1,a:.085,b:.07},gantry:{arm:"#f2b705",edge:"#6e5500",base:0,a:.09,b:.07}},dv="#4b5055";function da(e,t,i){if(i)return{x0:-i.work.x/1e3,x1:(i.m.width-i.work.x)/1e3,y0:-(i.m.height-i.work.y)/1e3,y1:i.work.y/1e3};let n=Dh(e.scenario.cells[t]);return{x0:-n/2,x1:n/2,y0:-.12,y1:.36}}var pv=class{canvas;ctx;w=0;h=0;dpr=1;spots=[];constructor(e){this.canvas=e,this.ctx=e.getContext("2d")}resize(){let e=this.canvas.getBoundingClientRect();this.dpr=Math.min(window.devicePixelRatio||1,2),this.w=e.width,this.h=e.height,this.canvas.width=Math.max(1,Math.round(e.width*this.dpr)),this.canvas.height=Math.max(1,Math.round(e.height*this.dpr))}pick(e,t){let i=this.canvas.getBoundingClientRect(),n=this.spots.map(r=>({c:r.c,d:Math.hypot(r.x-(e-i.left),r.y-(t-i.top))})).sort((r,a)=>r.d-a.d)[0];return n&&n.d<160?n.c:-1}draw(e,t,i,n,r){let{ctx:a,w:s,h:o}=this;if(s<10||o<10)return;let h=e.scenario,l=e.robot.map,c=l.kind==="row",u=h.cells.length;a.setTransform(this.dpr,0,0,this.dpr,0,0),a.fillStyle=n.floor,a.fillRect(0,0,s,o);let d={x0:-.3,x1:.3,y0:c?-.62:-.3,y1:.3};l.at.forEach((y,P)=>{let N=P===0||P===u+1?{x0:-.17,x1:.17,y0:-.14,y1:.46}:da(e,P-1,t[P-1]??null);for(let[L,D]of[[N.x0,N.y0],[N.x1,N.y0],[N.x0,N.y1],[N.x1,N.y1]]){let z=y.x+L*Math.sin(y.dir)+D*Math.cos(y.dir),R=y.y-L*Math.cos(y.dir)+D*Math.sin(y.dir);d.x0=Math.min(d.x0,z),d.x1=Math.max(d.x1,z),d.y0=Math.min(d.y0,R),d.y1=Math.max(d.y1,R)}});let m=s>560?96:s>440?66:34,g=Math.max(20,Math.min((s-2*m)/(d.x1-d.x0),(o-30-92)/(d.y1-d.y0))),v=y=>s/2+(y-(d.x0+d.x1)/2)*g,f=y=>30+(o-30)/2-(y-(d.y0+d.y1)/2)*g;a.save(),a.setLineDash([g*.05,g*.035]),a.strokeStyle=n.mark,a.lineWidth=Math.min(3,Math.max(2,g*.014)),a.strokeRect(v(d.x0)-m+8,f(d.y1)-46+4,(d.x1-d.x0)*g+2*m-16,(d.y1-d.y0)*g+92-8),a.restore();let p=(y,P,N,L)=>{a.save(),a.translate(v(y),f(P)),a.rotate(Math.PI/2-N),a.scale(g,g),L(),a.restore()},M=(y,P,N,L,D=1)=>{let z=Tn(t,y),R=(z?z.w/1e3:h.boardLen)*D,O=(z?z.h/1e3:h.boardLen*.72)*D;p(P,N,L,()=>{z?a.drawImage(z.img,-R/2,-O/2,R,O):(a.fillStyle=n.pcb,a.fillRect(-R/2,-O/2,R,O))})};for(let y of[0,u+1]){let P=l.at[y];p(P.x,P.y,P.dir,()=>{a.fillStyle=n.rail,a.fillRect(-.14,-.46,.28,.56),a.fillStyle=n.belt,a.fillRect(-.12,-.46,.24,.54),a.fillStyle=n.stripe;for(let N=-.44;N<.06;N+=.05)a.fillRect(-.12,N,.24,.006)})}let S=l.at[0];if(i.next!==null){let y=.36*(1-i.next);M(0,S.x+y*Math.cos(S.dir),S.y+y*Math.sin(S.dir),S.dir)}let x=l.at[u+1];for(let y of i.leaving){let P=.42*y.u;a.globalAlpha=Math.min(1,2.2*(1-y.u)),M(u,x.x+P*Math.cos(x.dir),x.y+P*Math.sin(x.dir),x.dir),a.globalAlpha=1}this.spots=[],i.machines.forEach((y,P)=>{let N=l.at[P+1],L=t[P]??null,D=da(e,P,L);p(N.x,N.y,N.dir,()=>{if(L)Qh(a,L,y.clock,y.board,-L.work.x/1e3,-L.work.y/1e3,.001,L.fed??L.flow);else{a.fillStyle=dv,a.fillRect(D.x0,-D.y1,D.x1-D.x0,D.y1-D.y0);let R=h.boardLen+.03;a.fillStyle=n.belt,a.fillRect(-R/2,-.36*R,R,.72*R)}a.strokeStyle=n.state[y.now.state],a.lineWidth=(P===r?4:2.4)/g,a.strokeRect(D.x0,-D.y1,D.x1-D.x0,D.y1-D.y0)}),!L&&y.board&&M(P+1,N.x,N.y,N.dir);let z=D.y1*.5;this.spots.push({x:v(N.x+z*Math.cos(N.dir)),y:f(N.y+z*Math.sin(N.dir)),c:P})}),this.robot(l,i,e,t,n,g,v,f,M);let w=(y,P,N,L,D,z,R)=>{let O=l.at[y],H=Math.cos(O.dir),I=Math.sin(O.dir);this.tag(v(O.x+P*I+N*H),f(O.y-P*H+N*I),H,I,L,D,z,R,n)};i.machines.forEach((y,P)=>{let N=da(e,P,t[P]??null),L=y.now.step?`${this.word(y.now.state)} ${y.now.elapsed.toFixed(1)} / ${y.now.step.dur.toFixed(1)} s`:this.word(y.now.state);w(P+1,(N.x0+N.x1)/2,N.y1,h.cells[P].name,L,"Robot unloading 0.0 / 0.0 s",n.state[y.now.state])}),w(0,0,.46,"Infeed",`${i.queue} waiting`,"00 waiting",null),w(u+1,0,.46,"Outfeed",`${i.done.toLocaleString("en-IN")} done`,"0,000 done",null),a.font=`700 15px ${xr}`,a.textAlign="left",a.textBaseline="alphabetic",a.fillStyle=n.ink;let A=dr[h.robot.type].name;a.fillText(A,14,22);let _=a.measureText(A).width;a.font=`500 14px ${xr}`,a.fillStyle=n.muted,a.fillText(hv(e,i),14+_+10,22,Math.max(60,s-_-40))}word(e){return e==="place"?"Working":e==="in"?"Robot loading":e==="out"?"Robot unloading":e==="blocked"?"Done, waiting":e==="starved"?"Empty":Zs[e]}tag(e,t,i,n,r,a,s,o,h){let{ctx:l}=this;l.font=`700 13px ${xr}`;let c=l.measureText(r).width;l.font=`500 12px ${xr}`;let u=Math.max(c+(o?14:0),l.measureText(a).width,l.measureText(s).width)+14,d=Math.abs(i)*u/2+Math.abs(n)*18+5,m=Math.min(Math.max(e+i*d-u/2,3),this.w-u-3),g=Math.min(Math.max(t-n*d-18,30),this.h-39);l.globalAlpha=.9,l.fillStyle=h.floor,l.beginPath(),l.roundRect(m,g,u,36,5),l.fill(),l.globalAlpha=1,l.textAlign="left",l.textBaseline="alphabetic",l.fillStyle=h.muted,l.fillText(a,m+7,g+30),l.font=`700 13px ${xr}`,l.fillStyle=h.ink,l.fillText(r,m+7+(o?14:0),g+15),o&&(l.fillStyle=o,l.beginPath(),l.arc(m+12,g+10.5,4.5,0,Math.PI*2),l.fill())}robot(e,t,i,n,r,a,s,o,h){let{ctx:l}=this,c=t.robot,u=i.scenario.robot.type,d=uv[u],m=e.kind==="row",g=m?Math.PI/2:c.turn,v=m?{x:c.turn,y:-(1-c.reach)*.7}:{x:e.R*c.reach*Math.cos(g),y:e.R*c.reach*Math.sin(g)},f=Tn(n,0),p=(f?f.h/1e3:i.scenario.boardLen*.72)+.05,M=i.scenario.robot.grippers===2,S=M?{x:v.x-p/2*Math.cos(g),y:v.y-p/2*Math.sin(g)}:v,x=(_,y,P,N,L,D)=>{l.lineCap="round",l.strokeStyle=d.edge,l.lineWidth=L*a+2,l.beginPath(),l.moveTo(s(_),o(y)),l.lineTo(s(P),o(N)),l.stroke(),l.strokeStyle=D,l.lineWidth=L*a,l.stroke()},w=(_,y,P,N)=>{l.beginPath(),l.arc(s(_),o(y),P*a,0,Math.PI*2),l.fillStyle=N,l.fill(),l.strokeStyle=d.edge,l.lineWidth=1.4,l.stroke()};if(m){let _=e.at[0].x-.2,y=e.at[e.at.length-1].x+.2;l.fillStyle=r.rail,l.fillRect(s(_),o(-.4),(y-_)*a,.1*a),l.fillStyle=r.frame,l.fillRect(s(_),o(-.435),(y-_)*a,.03*a),l.fillStyle=d.arm,l.strokeStyle=d.edge,l.lineWidth=1.5,l.fillRect(s(v.x-.11),o(-.37),.22*a,.16*a),l.strokeRect(s(v.x-.11),o(-.37),.22*a,.16*a),x(v.x,-.42,S.x,S.y,d.b,d.arm)}else{if(w(0,0,d.base*1.35,r.frame),w(0,0,d.base,r.base),u==="scara"){let _=Math.max(.2,e.R*.56),y=ha({x:0,y:0},_,_,S);x(0,0,y.elbow.x,y.elbow.y,d.a,d.arm),x(y.elbow.x,y.elbow.y,S.x,S.y,d.b,d.arm),w(y.elbow.x,y.elbow.y,d.b*.42,d.edge)}else{let _=S.x*.52,y=S.y*.52;x(_,y,S.x,S.y,d.b,d.arm),x(0,0,_,y,d.a,d.arm),w(_,y,d.a*.5,u==="cobot"?d.edge:r.base)}w(0,0,d.base*.5,d.edge)}let A=i.scenario.cells.length;for(let _ of M?[1,0]:[0]){let y=g+(M?(c.flip-_)*Math.PI:0),P=M?S.x+p/2*Math.cos(y):v.x,N=M?S.y+p/2*Math.sin(y):v.y,L=c.held.find(D=>D.hand===_);if(L){let D=i.boards[L.b],z=0;for(;z<A&&D.E[z+1]<=t.t;)z++;h(z,P,N,y,1.07-.07*c.low)}M&&x(S.x,S.y,P,N,d.b*.55,r.base),w(P,N,.028-.006*c.low,"#2a2f33")}w(S.x,S.y,d.b*.5,r.base)}},Pn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pa=1e3,Ei=1001,qs=1002,Bt=1003,fv=1004,mv=1005,ai=1006,gv=1007,fa=1008,Bi=1009,_v=1010,vv=1011,rc=1012,xv=1013,an=1014,ma=1015,Hi=1016,ac=1017,sc=1018,Ys=1020,yv=35902,Mv=35899,bv=1021,Sv=1022,ga=1023,yr=1026,_a=1027,Ev=1028,oc=1029,va=1030,lc=1031,hc=1033,wv=33776,Tv=33777,Av=33778,Rv=33779,Pv=35840,Cv=35841,Lv=35842,Nv=35843,Dv=36196,Iv=37492,Uv=37496,Ov=37488,Fv=37489,zv=37490,kv=37491,Bv=37808,Hv=37809,Gv=37810,Vv=37811,Wv=37812,jv=37813,Xv=37814,$v=37815,Zv=37816,qv=37817,Yv=37818,Kv=37819,Jv=37820,Qv=37821,ex=36492,tx=36494,ix=36495,nx=36283,rx=36284,ax=36285,sx=36286,xa=2300,Ks=2301,Js=2302,cc=2303,uc=2400,dc=2401,pc=2402,ox=3200,Ht="srgb",Qs="srgb-linear",ya="linear",Ma="srgb",eo=7680,lx=35044,sn=2e3;function hx(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function cx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ba(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ux(){let e=ba("canvas");return e.style.display="block",e}var fc={};function mc(...e){let t="THREE."+e.shift();console.log(t,...e)}function gc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ae(...e){e=gc(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Le(...e){e=gc(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Sa(...e){let t=e.join(" ");t in fc||(fc[t]=!0,Ae(...e))}function dx(e,t,i){return new Promise(function(n,r){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:n()}}setTimeout(a,i)})}var px={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},It="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),_c=1234567,Mr=Math.PI/180,br=180/Math.PI;function Ln(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[e&255]+It[e>>8&255]+It[e>>16&255]+It[e>>24&255]+"-"+It[t&255]+It[t>>8&255]+"-"+It[t>>16&15|64]+It[t>>24&255]+"-"+It[i&63|128]+It[i>>8&255]+"-"+It[i>>16&255]+It[i>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Be(e,t,i){return Math.max(t,Math.min(i,e))}function to(e,t){return(e%t+t)%t}function fx(e,t,i,n,r){return n+(e-t)*(r-n)/(i-t)}function mx(e,t,i){return e===t?0:(i-e)/(t-e)}function Sr(e,t,i){return(1-i)*e+i*t}function gx(e,t,i,n){return Sr(e,t,1-Math.exp(-i*n))}function _x(e,t=1){return t-Math.abs(to(e,t*2)-t)}function vx(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function xx(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function yx(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Mx(e,t){return e+Math.random()*(t-e)}function bx(e){return e*(.5-Math.random())}function Sx(e){e!==void 0&&(_c=e);let t=_c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ex(e){return e*Mr}function wx(e){return e*br}function Tx(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ax(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function vc(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Rx(e,t,i,n,r){let a=Math.cos,s=Math.sin,o=a(i/2),h=s(i/2),l=a((t+n)/2),c=s((t+n)/2),u=a((t-n)/2),d=s((t-n)/2),m=a((n-t)/2),g=s((n-t)/2);switch(r){case"XYX":e.set(o*c,h*u,h*d,o*l);break;case"YZY":e.set(h*d,o*c,h*u,o*l);break;case"ZXZ":e.set(h*u,h*d,o*c,o*l);break;case"XZX":e.set(o*c,h*g,h*m,o*l);break;case"YXY":e.set(h*m,o*c,h*g,o*l);break;case"ZYZ":e.set(h*g,h*m,o*c,o*l);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function io(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xc(e,t){if(t.constructor===Float32Array)return e;let i=io(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function yc(e,t){if(t.constructor===Float32Array)return e;let i=io(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var no={DEG2RAD:Mr,RAD2DEG:br,generateUUID:Ln,clamp:Be,euclideanModulo:to,mapLinear:fx,inverseLerp:mx,lerp:Sr,damp:gx,pingpong:_x,smoothstep:vx,smootherstep:xx,randInt:yx,randFloat:Mx,randFloatSpread:bx,seededRandom:Sx,degToRad:Ex,radToDeg:wx,isPowerOfTwo:Tx,ceilPowerOfTwo:Ax,floorPowerOfTwo:vc,setQuaternionFromProperEuler:Rx,normalize:yc,denormalize:xc},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,s){let o=i[n+0],h=i[n+1],l=i[n+2],c=i[n+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(c!==g||o!==u||h!==d||l!==m){let v=o*u+h*d+l*m+c*g;v<0&&(u=-u,d=-d,m=-m,g=-g,v=-v);let f=1-s;if(v<.9995){let p=Math.acos(v),M=Math.sin(p);f=Math.sin(f*p)/M,s=Math.sin(s*p)/M,o=o*f+u*s,h=h*f+d*s,l=l*f+m*s,c=c*f+g*s}else{o=o*f+u*s,h=h*f+d*s,l=l*f+m*s,c=c*f+g*s;let p=1/Math.sqrt(o*o+h*h+l*l+c*c);o*=p,h*=p,l*=p,c*=p}}e[t]=o,e[t+1]=h,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,n,r,a){let s=i[n],o=i[n+1],h=i[n+2],l=i[n+3],c=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=s*m+l*c+o*d-h*u,e[t+1]=o*m+l*u+h*c-s*d,e[t+2]=h*m+l*d+s*u-o*c,e[t+3]=l*m-s*c-o*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,s=Math.cos,o=Math.sin,h=s(i/2),l=s(n/2),c=s(r/2),u=o(i/2),d=o(n/2),m=o(r/2);switch(a){case"XYZ":this._x=u*l*c+h*d*m,this._y=h*d*c-u*l*m,this._z=h*l*m+u*d*c,this._w=h*l*c-u*d*m;break;case"YXZ":this._x=u*l*c+h*d*m,this._y=h*d*c-u*l*m,this._z=h*l*m-u*d*c,this._w=h*l*c+u*d*m;break;case"ZXY":this._x=u*l*c-h*d*m,this._y=h*d*c+u*l*m,this._z=h*l*m+u*d*c,this._w=h*l*c-u*d*m;break;case"ZYX":this._x=u*l*c-h*d*m,this._y=h*d*c+u*l*m,this._z=h*l*m-u*d*c,this._w=h*l*c+u*d*m;break;case"YZX":this._x=u*l*c+h*d*m,this._y=h*d*c+u*l*m,this._z=h*l*m-u*d*c,this._w=h*l*c-u*d*m;break;case"XZY":this._x=u*l*c-h*d*m,this._y=h*d*c-u*l*m,this._z=h*l*m+u*d*c,this._w=h*l*c+u*d*m;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],s=t[5],o=t[9],h=t[2],l=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-o)*d,this._y=(r-h)*d,this._z=(a-n)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(l-o)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+h)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(r-h)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(o+l)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(a-n)/d,this._x=(r+h)/d,this._y=(o+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,s=t._x,o=t._y,h=t._z,l=t._w;return this._x=i*l+a*s+n*h-r*o,this._y=n*l+a*o+r*s-i*h,this._z=r*l+a*h+i*o-n*s,this._w=a*l-i*s-n*o-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,s=this.dot(e);s<0&&(i=-i,n=-n,r=-r,a=-a,s=-s);let o=1-t;if(s<.9995){let h=Math.acos(s),l=Math.sin(h);o=Math.sin(o*h)/l,t=Math.sin(t*h)/l,this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+n*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,s=e.z,o=e.w,h=2*(a*n-s*i),l=2*(s*t-r*n),c=2*(r*i-a*t);return this.x=t+o*h+a*c-s*l,this.y=i+o*l+s*h-r*c,this.z=n+o*c+r*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,s=t.y,o=t.z;return this.x=n*o-r*s,this.y=r*a-i*o,this.z=i*s-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Be(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new B,Mc=new wi,Oe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,s,o,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,s,o,h)}set(e,t,i,n,r,a,s,o,h){let l=this.elements;return l[0]=e,l[1]=n,l[2]=s,l[3]=t,l[4]=r,l[5]=o,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],s=i[3],o=i[6],h=i[1],l=i[4],c=i[7],u=i[2],d=i[5],m=i[8],g=n[0],v=n[3],f=n[6],p=n[1],M=n[4],S=n[7],x=n[2],w=n[5],A=n[8];return r[0]=a*g+s*p+o*x,r[3]=a*v+s*M+o*w,r[6]=a*f+s*S+o*A,r[1]=h*g+l*p+c*x,r[4]=h*v+l*M+c*w,r[7]=h*f+l*S+c*A,r[2]=u*g+d*p+m*x,r[5]=u*v+d*M+m*w,r[8]=u*f+d*S+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],s=e[5],o=e[6],h=e[7],l=e[8];return t*a*l-t*s*h-i*r*l+i*s*o+n*r*h-n*a*o}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],s=e[5],o=e[6],h=e[7],l=e[8],c=l*a-s*h,u=s*o-l*r,d=h*r-a*o,m=t*c+i*u+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=c*g,e[1]=(n*h-l*i)*g,e[2]=(s*i-n*a)*g,e[3]=u*g,e[4]=(l*t-n*o)*g,e[5]=(n*r-s*t)*g,e[6]=d*g,e[7]=(i*o-h*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,s){let o=Math.cos(r),h=Math.sin(r);return this.set(i*o,i*h,-i*(o*a+h*s)+a+e,-n*h,n*o,-n*(-h*a+o*s)+s+t,0,0,1),this}scale(e,t){return Sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ao.makeScale(e,t)),this}rotate(e){return Sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return Sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ao=new Oe,bc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){let e={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer==="srgb"&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Nn(r.r),r.g=Nn(r.g),r.b=Nn(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[Qs]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:bc,fromXYZ:Sc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:bc,fromXYZ:Sc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),e}var je=Px();function Ti(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Nn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Dn,Cx=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Dn===void 0&&(Dn=ba("canvas")),Dn.width=e.width,Dn.height=e.height;let n=Dn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Dn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lx=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?r.push(oo(n[a].image)):r.push(oo(n[a]))}else r=oo(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function oo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Cx.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Nx=0,lo=new B,Xt=class Qa extends Gi{constructor(t=Qa.DEFAULT_IMAGE,i=Qa.DEFAULT_MAPPING,n=Ei,r=Ei,a=ai,s=fa,o=ga,h=Bi,l=Qa.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ln(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lo).x}get height(){return this.source.getSize(lo).y}get depth(){return this.source.getSize(lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let n=t[i];if(n===void 0){Ae(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];r===void 0?Ae(`Texture.setValues(): property '${i}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x-=Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y-=Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=300,Xt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,a=.01,s=.1,o=e.elements,h=o[0],l=o[4],c=o[8],u=o[1],d=o[5],m=o[9],g=o[2],v=o[6],f=o[10];if(Math.abs(l-u)<a&&Math.abs(c-g)<a&&Math.abs(m-v)<a){if(Math.abs(l+u)<s&&Math.abs(c+g)<s&&Math.abs(m+v)<s&&Math.abs(h+d+f-3)<s)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,S=(d+1)/2,x=(f+1)/2,w=(l+u)/4,A=(c+g)/4,_=(m+v)/4;return M>S&&M>x?M<a?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=w/i,r=A/i):S>x?S<a?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=w/n,r=_/n):x<a?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(x),i=A/r,n=_/r),this.set(i,n,r,t),this}let p=Math.sqrt((v-m)*(v-m)+(c-g)*(c-g)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(v-m)/p,this.y=(c-g)/p,this.z=(u-l)/p,this.w=Math.acos((h+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Be(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dx=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new so(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Dx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ec=class extends Xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ix=class extends Xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vt=class Qu{static{this.prototype.isMatrix4=!0}constructor(t,i,n,r,a,s,o,h,l,c,u,d,m,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,r,a,s,o,h,l,c,u,d,m,g,v,f)}set(t,i,n,r,a,s,o,h,l,c,u,d,m,g,v,f){let p=this.elements;return p[0]=t,p[4]=i,p[8]=n,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qu().fromArray(this.elements)}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){let i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,n=t.elements,r=1/In.setFromMatrixColumn(t,0).length(),a=1/In.setFromMatrixColumn(t,1).length(),s=1/In.setFromMatrixColumn(t,2).length();return i[0]=n[0]*r,i[1]=n[1]*r,i[2]=n[2]*r,i[3]=0,i[4]=n[4]*a,i[5]=n[5]*a,i[6]=n[6]*a,i[7]=0,i[8]=n[8]*s,i[9]=n[9]*s,i[10]=n[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,n=t.x,r=t.y,a=t.z,s=Math.cos(n),o=Math.sin(n),h=Math.cos(r),l=Math.sin(r),c=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let d=s*c,m=s*u,g=o*c,v=o*u;i[0]=h*c,i[4]=-h*u,i[8]=l,i[1]=m+g*l,i[5]=d-v*l,i[9]=-o*h,i[2]=v-d*l,i[6]=g+m*l,i[10]=s*h}else if(t.order==="YXZ"){let d=h*c,m=h*u,g=l*c,v=l*u;i[0]=d+v*o,i[4]=g*o-m,i[8]=s*l,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=m*o-g,i[6]=v+d*o,i[10]=s*h}else if(t.order==="ZXY"){let d=h*c,m=h*u,g=l*c,v=l*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+m*o,i[1]=m+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*l,i[6]=o,i[10]=s*h}else if(t.order==="ZYX"){let d=s*c,m=s*u,g=o*c,v=o*u;i[0]=h*c,i[4]=g*l-m,i[8]=d*l+v,i[1]=h*u,i[5]=v*l+d,i[9]=m*l-g,i[2]=-l,i[6]=o*h,i[10]=s*h}else if(t.order==="YZX"){let d=s*h,m=s*l,g=o*h,v=o*l;i[0]=h*c,i[4]=v-d*u,i[8]=g*u+m,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-l*c,i[6]=m*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*h,m=s*l,g=o*h,v=o*l;i[0]=h*c,i[4]=-u,i[8]=l*c,i[1]=d*u+v,i[5]=s*c,i[9]=m*u-g,i[2]=g*u-m,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Ox)}lookAt(t,i,n){let r=this.elements;return Kt.subVectors(t,i),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Vi.crossVectors(n,Kt),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Vi.crossVectors(n,Kt)),Vi.normalize(),Ea.crossVectors(Kt,Vi),r[0]=Vi.x,r[4]=Ea.x,r[8]=Kt.x,r[1]=Vi.y,r[5]=Ea.y,r[9]=Kt.y,r[2]=Vi.z,r[6]=Ea.z,r[10]=Kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,r=i.elements,a=this.elements,s=n[0],o=n[4],h=n[8],l=n[12],c=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],f=n[10],p=n[14],M=n[3],S=n[7],x=n[11],w=n[15],A=r[0],_=r[4],y=r[8],P=r[12],N=r[1],L=r[5],D=r[9],z=r[13],R=r[2],O=r[6],H=r[10],I=r[14],$=r[3],V=r[7],X=r[11],Q=r[15];return a[0]=s*A+o*N+h*R+l*$,a[4]=s*_+o*L+h*O+l*V,a[8]=s*y+o*D+h*H+l*X,a[12]=s*P+o*z+h*I+l*Q,a[1]=c*A+u*N+d*R+m*$,a[5]=c*_+u*L+d*O+m*V,a[9]=c*y+u*D+d*H+m*X,a[13]=c*P+u*z+d*I+m*Q,a[2]=g*A+v*N+f*R+p*$,a[6]=g*_+v*L+f*O+p*V,a[10]=g*y+v*D+f*H+p*X,a[14]=g*P+v*z+f*I+p*Q,a[3]=M*A+S*N+x*R+w*$,a[7]=M*_+S*L+x*O+w*V,a[11]=M*y+S*D+x*H+w*X,a[15]=M*P+S*z+x*I+w*Q,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[12],s=t[1],o=t[5],h=t[9],l=t[13],c=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],f=t[11],p=t[15],M=h*m-l*d,S=o*m-l*u,x=o*d-h*u,w=s*m-l*c,A=s*d-h*c,_=s*u-o*c;return i*(v*M-f*S+p*x)-n*(g*M-f*w+p*A)+r*(g*S-v*w+p*_)-a*(g*x-v*A+f*_)}determinantAffine(){let t=this.elements,i=t[0],n=t[4],r=t[8],a=t[1],s=t[5],o=t[9],h=t[2],l=t[6],c=t[10];return i*(s*c-o*l)-n*(a*c-o*h)+r*(a*l-s*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=n),this}invert(){let t=this.elements,i=t[0],n=t[1],r=t[2],a=t[3],s=t[4],o=t[5],h=t[6],l=t[7],c=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],f=t[14],p=t[15],M=i*o-n*s,S=i*h-r*s,x=i*l-a*s,w=n*h-r*o,A=n*l-a*o,_=r*l-a*h,y=c*v-u*g,P=c*f-d*g,N=c*p-m*g,L=u*f-d*v,D=u*p-m*v,z=d*p-m*f,R=M*z-S*D+x*L+w*N-A*P+_*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*z-h*D+l*L)*O,t[1]=(r*D-n*z-a*L)*O,t[2]=(v*_-f*A+p*w)*O,t[3]=(d*A-u*_-m*w)*O,t[4]=(h*N-s*z-l*P)*O,t[5]=(i*z-r*N+a*P)*O,t[6]=(f*x-g*_-p*S)*O,t[7]=(c*_-d*x+m*S)*O,t[8]=(s*D-o*N+l*y)*O,t[9]=(n*N-i*D-a*y)*O,t[10]=(g*A-v*x+p*M)*O,t[11]=(u*x-c*A-m*M)*O,t[12]=(o*P-s*L-h*y)*O,t[13]=(i*L-n*P+r*y)*O,t[14]=(v*S-g*w-f*M)*O,t[15]=(c*w-u*S+d*M)*O,this}scale(t){let i=this.elements,n=t.x,r=t.y,a=t.z;return i[0]*=n,i[4]*=r,i[8]*=a,i[1]*=n,i[5]*=r,i[9]*=a,i[2]*=n,i[6]*=r,i[10]*=a,i[3]*=n,i[7]*=r,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,r))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let n=Math.cos(i),r=Math.sin(i),a=1-n,s=t.x,o=t.y,h=t.z,l=a*s,c=a*o;return this.set(l*s+n,l*o-r*h,l*h+r*o,0,l*o+r*h,c*o+n,c*h-r*s,0,l*h-r*o,c*h+r*s,a*h*h+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,r,a,s){return this.set(1,n,a,0,t,1,s,0,i,r,1,0,0,0,0,1),this}compose(t,i,n){let r=this.elements,a=i._x,s=i._y,o=i._z,h=i._w,l=a+a,c=s+s,u=o+o,d=a*l,m=a*c,g=a*u,v=s*c,f=s*u,p=o*u,M=h*l,S=h*c,x=h*u,w=n.x,A=n.y,_=n.z;return r[0]=(1-(v+p))*w,r[1]=(m+x)*w,r[2]=(g-S)*w,r[3]=0,r[4]=(m-x)*A,r[5]=(1-(d+p))*A,r[6]=(f+M)*A,r[7]=0,r[8]=(g+S)*_,r[9]=(f-M)*_,r[10]=(1-(d+v))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),i.identity(),this;let s=In.set(r[0],r[1],r[2]).length(),o=In.set(r[4],r[5],r[6]).length(),h=In.set(r[8],r[9],r[10]).length();a<0&&(s=-s),si.copy(this);let l=1/s,c=1/o,u=1/h;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,i.setFromRotationMatrix(si),n.x=s,n.y=o,n.z=h,this}makePerspective(t,i,n,r,a,s,o=sn,h=!1){let l=this.elements,c=2*a/(i-t),u=2*a/(n-r),d=(i+t)/(i-t),m=(n+r)/(n-r),g,v;if(h)g=a/(s-a),v=s*a/(s-a);else if(o===2e3)g=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===2001)g=-s/(s-a),v=-s*a/(s-a);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,n,r,a,s,o=sn,h=!1){let l=this.elements,c=2/(i-t),u=2/(n-r),d=-(i+t)/(i-t),m=-(n+r)/(n-r),g,v;if(h)g=1/(s-a),v=s/(s-a);else if(o===2e3)g=-2/(s-a),v=-(s+a)/(s-a);else if(o===2001)g=-1/(s-a),v=-a/(s-a);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,n=t.elements;for(let r=0;r<16;r++)if(i[r]!==n[r])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}},In=new B,si=new vt,Ux=new B(0,0,0),Ox=new B(1,1,1),Vi=new B,Ea=new B,Kt=new B,wc=new vt,Tc=new wi,on=class ed{constructor(t=0,i=0,n=0,r=ed.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,r=this._order){return this._x=t,this._y=i,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){let r=t.elements,a=r[0],s=r[4],o=r[8],h=r[1],l=r[5],c=r[9],u=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Be(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Ac=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Fx=0,Rc=new B,Un=new wi,Ai=new vt,wa=new B,Er=new B,zx=new B,kx=new wi,Pc=new B(1,0,0),Cc=new B(0,1,0),Lc=new B(0,0,1),Nc={type:"added"},Bx={type:"removed"},On={type:"childadded",child:null},ho={type:"childremoved",child:null},Jt=class es extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=es.DEFAULT_UP.clone();let t=new B,i=new on,n=new wi,r=new B(1,1,1);function a(){n.setFromEuler(i,!1)}function s(){i.setFromQuaternion(n,void 0,!1)}i._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new Oe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=es.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=es.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.multiply(Un),this}rotateOnWorldAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.premultiply(Un),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,i){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?wa.copy(t):wa.set(t,i,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Er,wa,this.up):Ai.lookAt(wa,Er,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),Un.setFromRotationMatrix(Ai),this.quaternion.premultiply(Un.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),On.child=t,this.dispatchEvent(On),On.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Bx),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,kx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=i-a[0]*i-a[4]*n-a[8]*r,a[13]+=n-a[1]*i-a[5]*n-a[9]*r,a[14]+=r-a[2]*i-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let n=0,r=i.length;n<r;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(t){let i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];a(t.shapes,u)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(a(t.materials,this.material[h]));r.material=o}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(a(t.animations,h))}}if(i){let o=s(t.geometries),h=s(t.materials),l=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),m=s(t.animations),g=s(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new B(0,1,0),Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hx={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,s=this._targetRay,o=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let d of e.hand.values()){let m=t.getJointPose(d,i),g=this._getHandJoint(h,d);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let l=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=l.position.distanceTo(c.position);h.inputState.pinching&&u>.025?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=.015&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Hx)))}return s!==null&&(s.visible=n!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function uo(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=to(e,1),t=Be(t,0,1),i=Be(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uo(a,r,e+1/3),this.g=uo(a,r,e),this.b=uo(a,r,e-1/3)}return je.colorSpaceToWorking(this,n),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Dc[e.toLowerCase()];return i===void 0?Ae("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return je.workingToColorSpace(Ut.copy(this),e),Math.round(Be(Ut.r*255,0,255))*65536+Math.round(Be(Ut.g*255,0,255))*256+Math.round(Be(Ut.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,n=Ut.g,r=Ut.b,a=Math.max(i,n,r),s=Math.min(i,n,r),o,h,l=(s+a)/2;if(s===a)o=0,h=0;else{let c=a-s;switch(h=l<=.5?c/(a+s):c/(2-a-s),a){case i:o=(n-r)/c+(n<r?6:0);break;case n:o=(r-i)/c+2;break;case r:o=(i-n)/c+4}o/=6}return e.h=o,e.s=h,e.l=l,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Ht){je.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,n=Ut.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ta);let i=Sr(Wi.h,Ta.h,t),n=Sr(Wi.s,Ta.s,t),r=Sr(Wi.l,Ta.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ne;Ne.NAMES=Dc;var Ic=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new B,Ri=new B,po=new B,Pi=new B,Fn=new B,zn=new B,Uc=new B,fo=new B,mo=new B,go=new B,_o=new _t,vo=new _t,xo=new _t,wr=class Jn{constructor(t=new B,i=new B,n=new B){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,r){r.subVectors(n,i),oi.subVectors(t,i),r.cross(oi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,i,n,r,a){oi.subVectors(r,i),Ri.subVectors(n,i),po.subVectors(t,i);let s=oi.dot(oi),o=oi.dot(Ri),h=oi.dot(po),l=Ri.dot(Ri),c=Ri.dot(po),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,m=(l*h-o*c)*d,g=(s*c-o*h)*d;return a.set(1-m-g,g,m)}static containsPoint(t,i,n,r){return this.getBarycoord(t,i,n,r,Pi)!==null&&Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,i,n,r,a,s,o,h){return this.getBarycoord(t,i,n,r,Pi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Pi.x),h.addScaledVector(s,Pi.y),h.addScaledVector(o,Pi.z),h)}static getInterpolatedAttribute(t,i,n,r,a,s){return _o.setScalar(0),vo.setScalar(0),xo.setScalar(0),_o.fromBufferAttribute(t,i),vo.fromBufferAttribute(t,n),xo.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(_o,a.x),s.addScaledVector(vo,a.y),s.addScaledVector(xo,a.z),s}static isFrontFacing(t,i,n,r){return oi.subVectors(n,i),Ri.subVectors(t,i),oi.cross(Ri).dot(r)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,r){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,n,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),oi.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Jn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,r,a){return Jn.getInterpolation(t,this.a,this.b,this.c,i,n,r,a)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let n=this.a,r=this.b,a=this.c,s,o;Fn.subVectors(r,n),zn.subVectors(a,n),fo.subVectors(t,n);let h=Fn.dot(fo),l=zn.dot(fo);if(h<=0&&l<=0)return i.copy(n);mo.subVectors(t,r);let c=Fn.dot(mo),u=zn.dot(mo);if(c>=0&&u<=c)return i.copy(r);let d=h*u-c*l;if(d<=0&&h>=0&&c<=0&&h-c>0)return s=h/(h-c),i.copy(n).addScaledVector(Fn,s);go.subVectors(t,a);let m=Fn.dot(go),g=zn.dot(go);if(g>=0&&m<=g)return i.copy(a);let v=m*l-h*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),i.copy(n).addScaledVector(zn,o);let f=c*g-m*u;if(f<=0&&u-c>=0&&m-g>=0)return Uc.subVectors(a,r),o=(u-c)/(u-c+(m-g)),i.copy(r).addScaledVector(Uc,o);let p=1/(f+v+d);return s=v*p,o=d*p,i.copy(n).addScaledVector(Fn,s).addScaledVector(zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,s=r.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Ra.subVectors(this.max,Tr),Bn.subVectors(e.a,Tr),Hn.subVectors(e.b,Tr),Gn.subVectors(e.c,Tr),ji.subVectors(Hn,Bn),Xi.subVectors(Gn,Hn),ln.subVectors(Bn,Gn);let t=[0,-ji.z,ji.y,0,-Xi.z,Xi.y,0,-ln.z,ln.y,ji.z,0,-ji.x,Xi.z,0,-Xi.x,ln.z,0,-ln.x,-ji.y,ji.x,0,-Xi.y,Xi.x,0,-ln.y,ln.x,0];return!yo(t,Bn,Hn,Gn,Ra)||(t=[1,0,0,0,1,0,0,0,1],!yo(t,Bn,Hn,Gn,Ra))?!1:(Pa.crossVectors(ji,Xi),t=[Pa.x,Pa.y,Pa.z],yo(t,Bn,Hn,Gn,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new B,new B,new B,new B,new B,new B,new B,new B],li=new B,Aa=new kn,Bn=new B,Hn=new B,Gn=new B,ji=new B,Xi=new B,ln=new B,Tr=new B,Ra=new B,Pa=new B,hn=new B;function yo(e,t,i,n,r){for(let a=0,s=e.length-3;a<=s;a+=3){hn.fromArray(e,a);let o=r.x*Math.abs(hn.x)+r.y*Math.abs(hn.y)+r.z*Math.abs(hn.z),h=t.dot(hn),l=i.dot(hn),c=n.dot(hn);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var xt=new B,Ca=new Ie,Gx=0,cn=class extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gx++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=lx,this.updateRanges=[],this.gpuType=ma,this.version=0,this._normalizationScale=e===void 0?void 0:io(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xc(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yc(e,this.array):Math.round(e*t)}},Oc=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Fc=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Gt=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vx=new kn,Ar=new B,Mo=new B,bo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Vx.setFromPoints(e).getCenter(i):i.copy(t);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Mo)),this.expandByPoint(Ar.copy(e.center).sub(Mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wx=0,ii=new vt,So=new Jt,Vn=new B,ei=new kn,Rr=new kn,Tt=new B,un=class td extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(hx(t)?Fc:Oc)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Oe().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,i,n){return ii.makeTranslation(t,i,n),this.applyMatrix4(ii),this}scale(t,i,n){return ii.makeScale(t,i,n),this.applyMatrix4(ii),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let s=t[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,i.count);for(let r=0;r<n;r++){let a=t[r];i.setXYZ(r,a.x,a.y,a.z||0)}t.length>i.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,r=i.length;n<r;n++){let a=i[n];ei.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);else if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(ei.min,Rr.min),ei.expandByPoint(Tt),Tt.addVectors(ei.max,Rr.max),ei.expandByPoint(Tt)):(ei.expandByPoint(Rr.min),ei.expandByPoint(Rr.max))}ei.getCenter(n);let r=0;for(let a=0,s=t.count;a<s;a++)Tt.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(Tt));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Tt.fromBufferAttribute(o,l),h&&(Vn.fromBufferAttribute(t,l),Tt.add(Vn)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=i.position,r=i.normal,a=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],h=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new B,h[P]=new B;let c=new B,u=new B,d=new B,m=new Ie,g=new Ie,v=new Ie,f=new B,p=new B;function M(P,N,L){l[P]=l[N]=l[L]=1,c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,L),m.fromBufferAttribute(a,P),g.fromBufferAttribute(a,N),v.fromBufferAttribute(a,L),u.sub(c),d.sub(c),g.sub(m),v.sub(m);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(D),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(D),o[P].add(f),o[N].add(f),o[L].add(f),h[P].add(p),h[N].add(p),h[L].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,N=S.length;P<N;++P){let L=S[P],D=L.start,z=L.count;for(let R=D,O=D+z;R<O;R+=3)M(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new B,w=new B,A=new B,_=new B;function y(P){A.fromBufferAttribute(r,P),_.copy(A);let N=o[P];x.copy(N),x.sub(A.multiplyScalar(A.dot(N))).normalize(),w.crossVectors(_,N);let L=w.dot(h[P])<0?-1:1;s.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,N=n.count;P<N;++P)l[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new cn(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new B,a=new B,s=new B,o=new B,h=new B,l=new B,c=new B,u=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);r.fromBufferAttribute(i,g),a.fromBufferAttribute(i,v),s.fromBufferAttribute(i,f),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)Tt.fromBufferAttribute(t,i),Tt.normalize(),t.setXYZ(i,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(h.length*c),m=0,g=0;for(let v=0,f=h.length;v<f;v++){m=o.isInterleavedBufferAttribute?h[v]*o.data.stride+o.offset:h[v]*c;for(let p=0;p<c;p++)d[g++]=l[m++]}return new cn(d,c,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new td,n=this.index.array,r=this.attributes;for(let o in r){let h=t(r[o],n);i.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let h=[],l=a[o];for(let c=0,u=l.length;c<u;c++){let d=t(l[c],n);h.push(d)}i.morphAttributes[o]=h}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,h=s.length;o<h;o++){let l=s[o];i.addGroup(l.start,l.count,l.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let r={},a=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];c.push(m.toJSON(t.data))}c.length>0&&(r[h]=c,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(i))}let a=t.morphAttributes;for(let l in a){let c=[],u=a[l];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(i));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=new B,jx=new B,Xx=new Oe,Li=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Eo.subVectors(i,t).cross(jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Eo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xx.getNormalMatrix(e),n=this.coplanarPoint(Eo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$x=0,Wn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n===void 0?Ae(`Material: '${t}' is not a property of THREE.${this.type}.`):n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let s in r){let o=r[s];delete o.metadata,a.push(o)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=new B,wo=new B,La=new B,Na=new B,zc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){wo.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),s=Na.dot(this.direction),o=-Na.dot(La),h=Na.lengthSq(),l=Math.abs(1-a*a),c,u,d,m;if(l>0)if(c=a*o-s,u=a*s-o,m=r*l,c>=0)if(u>=-m)if(u<=m){let g=1/l;c*=g,u*=g,d=c*(c+a*u+2*s)+u*(a*c+u+2*o)+h}else u=r,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+h;else u=-r,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+h;else u<=-m?(c=Math.max(0,-(-a*r+s)),u=c>0?-r:Math.min(Math.max(-r,-o),r),d=-c*c+u*(u+2*o)+h):u<=m?(c=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+h):(c=Math.max(0,-(a*r+s)),u=c>0?r:Math.min(Math.max(-r,-o),r),d=-c*c+u*(u+2*o)+h);else u=a>0?-r:r,c=Math.max(0,-(a*u+s)),d=-c*c+u*(u+2*o)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),n&&n.copy(wo).addScaledVector(La,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,s,o,h=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,n=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,n=(e.min.x-u.x)*h),l>=0?(r=(e.min.y-u.y)*l,a=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,a=(e.min.y-u.y)*l),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>n)||((s>i||i!==i)&&(i=s),(o<n||n!==n)&&(n=o),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,s=this.direction,o=s.x,h=s.y,l=s.z,c=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,v=t.z-a.z,f=i.x-a.x,p=i.y-a.y,M=i.z-a.z,S=Math.abs(o),x=Math.abs(h),w=Math.abs(l),A,_,y,P,N,L,D,z,R,O,H,I;if(S>=x&&S>=w?(y=o,L=c,R=m,I=f,o>=0?(A=h,_=l,P=u,N=d,D=g,z=v,O=p,H=M):(A=l,_=h,P=d,N=u,D=v,z=g,O=M,H=p)):x>=w?(y=h,L=u,R=g,I=p,h>=0?(A=l,_=o,P=d,N=c,D=v,z=m,O=M,H=f):(A=o,_=l,P=c,N=d,D=m,z=v,O=f,H=M)):(y=l,L=d,R=v,I=M,l>=0?(A=o,_=h,P=c,N=u,D=m,z=g,O=f,H=p):(A=h,_=o,P=u,N=c,D=g,z=m,O=p,H=f)),y===0)return null;let $=A/y,V=_/y,X=1/y,Q=P-$*L,_e=N-V*L,K=D-$*R,te=z-V*R,le=O-$*I,ve=H-V*I,Se=le*te-ve*K,he=Q*ve-_e*le,Fe=K*_e-te*Q;if(n){if(Se<0||he<0||Fe<0)return null}else if((Se<0||he<0||Fe<0)&&(Se>0||he>0||Fe>0))return null;let He=Se+he+Fe;if(He===0)return null;let ge=X*(Se*L+he*R+Fe*I);return(He>0?ge<0:ge>0)?null:this.at(ge/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Da=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kc=new vt,dn=new zc,Ia=new bo,Bc=new B,Ua=new B,Oa=new B,Fa=new B,To=new B,za=new B,Hc=new B,ka=new B,nt=class extends Jt{constructor(e=new un,t=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(r&&s){za.set(0,0,0);for(let o=0,h=r.length;o<h;o++){let l=s[o],c=r[o];l!==0&&(To.fromBufferAttribute(c,e),a?za.addScaledVector(To,l):za.addScaledVector(To.sub(t),l))}t.add(za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),dn.copy(e.ray).recast(e.near),Ia.containsPoint(dn.origin)===!1&&(dn.intersectSphere(Ia,Bc)===null||dn.origin.distanceToSquared(Bc)>(e.far-e.near)**2)||(kc.copy(r).invert(),dn.copy(e.ray).applyMatrix4(kc),(i.boundingBox===null||dn.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,s=r.index,o=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,u=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=a[v.materialIndex],p=Math.max(v.start,d.start),M=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let S=p,x=M;S<x;S+=3){let w=s.getX(S),A=s.getX(S+1),_=s.getX(S+2);n=Ba(this,f,e,i,h,l,c,w,A,_),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=v.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=s.getX(v),M=s.getX(v+1),S=s.getX(v+2);n=Ba(this,a,e,i,h,l,c,p,M,S),n&&(n.faceIndex=Math.floor(v/3),t.push(n))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let v=u[m],f=a[v.materialIndex],p=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let S=p,x=M;S<x;S+=3){let w=S,A=S+1,_=S+2;n=Ba(this,f,e,i,h,l,c,w,A,_),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=v.materialIndex,t.push(n))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=m,f=g;v<f;v+=3){let p=v,M=v+1,S=v+2;n=Ba(this,a,e,i,h,l,c,p,M,S),n&&(n.faceIndex=Math.floor(v/3),t.push(n))}}}};function Zx(e,t,i,n,r,a,s,o){let h;if(h=t.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,t.side===0,o),h===null)return null;ka.copy(o),ka.applyMatrix4(e.matrixWorld);let l=i.ray.origin.distanceTo(ka);return l<i.near||l>i.far?null:{distance:l,point:ka.clone(),object:e}}function Ba(e,t,i,n,r,a,s,o,h,l){e.getVertexPosition(o,Ua),e.getVertexPosition(h,Oa),e.getVertexPosition(l,Fa);let c=Zx(e,t,i,n,Ua,Oa,Fa,Hc);if(c){let u=new B;wr.getBarycoord(Hc,Ua,Oa,Fa,u),r&&(c.uv=wr.getInterpolatedAttribute(r,o,h,l,u,new Ie)),a&&(c.uv1=wr.getInterpolatedAttribute(a,o,h,l,u,new Ie)),s&&(c.normal=wr.getInterpolatedAttribute(s,o,h,l,u,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new B,materialIndex:0};wr.getNormal(Ua,Oa,Fa,d.normal),c.face=d,c.barycoord=u}return c}var qx=class extends Xt{constructor(e=null,t=1,i=1,n,r,a,s,o,h=Bt,l=Bt,c,u){super(null,a,s,o,h,l,n,r,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=new bo,Yx=new Ie(.5,.5),Ha=new B,Pr=class{constructor(e=new Li,t=new Li,i=new Li,n=new Li,r=new Li,a=new Li){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(n),s[4].copy(r),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sn,i=!1){let n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],h=r[3],l=r[4],c=r[5],u=r[6],d=r[7],m=r[8],g=r[9],v=r[10],f=r[11],p=r[12],M=r[13],S=r[14],x=r[15];if(n[0].setComponents(h-a,d-l,f-m,x-p).normalize(),n[1].setComponents(h+a,d+l,f+m,x+p).normalize(),n[2].setComponents(h+s,d+c,f+g,x+M).normalize(),n[3].setComponents(h-s,d-c,f-g,x-M).normalize(),i)n[4].setComponents(o,u,v,S).normalize(),n[5].setComponents(h-o,d-u,f-v,x-S).normalize();else if(n[4].setComponents(h-o,d-u,f-v,x-S).normalize(),t===2e3)n[5].setComponents(h+o,d+u,f+v,x+S).normalize();else if(t===2001)n[5].setComponents(o,u,v,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(e){return pn.center.set(0,0,0),pn.radius=.7071067811865476+Yx.distanceTo(e.center),pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Ha.x=n.normal.x>0?e.max.x:e.min.x,Ha.y=n.normal.y>0?e.max.y:e.min.y,Ha.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new vt,Kx=class id{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,n=this._frustums;for(let r=0;r<i.length;r++){let a=i[r];Gc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Pr),n[r].setFromProjectionMatrix(Gc,a.coordinateSystem,a.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)i[r]===void 0&&(i[r]=new Pr),i[r].copy(n[r]);return this._count=t._count,this}clone(){return new id().copy(this)}},Vc=class extends Xt{constructor(e=[],t=301,i,n,r,a,s,o,h,l){super(e,t,i,n,r,a,s,o,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends Xt{constructor(e,t,i,n,r,a,s,o,h){super(e,t,i,n,r,a,s,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},jn=class extends Xt{constructor(e,t,i=an,n,r,a,s=Bt,o=Bt,h,l=yr,c=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:c},n,r,a,s,o,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jc=class extends jn{constructor(e,t=an,i=301,n,r,a=Bt,s=Bt,o,h=yr){let l={width:e,height:e,depth:1},c=[l,l,l,l,l,l];super(e,e,t,i,n,r,a,s,o,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xc=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class nd extends un{constructor(t=1,i=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let h=[],l=[],c=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,i,t,s,a,0),g("z","y","x",1,-1,n,i,-t,s,a,1),g("x","z","y",1,1,t,n,i,r,s,2),g("x","z","y",1,-1,t,n,-i,r,s,3),g("x","y","z",1,-1,t,i,n,r,a,4),g("x","y","z",-1,-1,t,i,-n,r,a,5),this.setIndex(h),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(u,2));function g(v,f,p,M,S,x,w,A,_,y,P){let N=x/_,L=w/y,D=x/2,z=w/2,R=A/2,O=_+1,H=y+1,I=0,$=0,V=new B;for(let X=0;X<H;X++){let Q=X*L-z;for(let _e=0;_e<O;_e++)V[v]=(_e*N-D)*M,V[f]=Q*S,V[p]=R,l.push(V.x,V.y,V.z),V[v]=0,V[f]=0,V[p]=A>0?1:-1,c.push(V.x,V.y,V.z),u.push(_e/_),u.push(1-X/y),I+=1}for(let X=0;X<y;X++)for(let Q=0;Q<_;Q++){let _e=d+Q+O*X,K=d+Q+O*(X+1),te=d+(Q+1)+O*(X+1),le=d+(Q+1)+O*X;h.push(_e,K,le),h.push(K,te,le),$+=6}o.addGroup(m,$,P),m+=$,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$i=class rd extends un{constructor(t=1,i=1,n=1,r=32,a=1,s=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:h};let l=this;r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],m=[],g=0,v=[],f=n/2,p=0;M(),s===!1&&(t>0&&S(!0),i>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(m,2));function M(){let x=new B,w=new B,A=0,_=(i-t)/n;for(let y=0;y<=a;y++){let P=[],N=y/a,L=N*(i-t)+t;for(let D=0;D<=r;D++){let z=D/r,R=z*h+o,O=Math.sin(R),H=Math.cos(R);w.x=L*O,w.y=-N*n+f,w.z=L*H,u.push(w.x,w.y,w.z),x.set(O,_,H).normalize(),d.push(x.x,x.y,x.z),m.push(z,1-N),P.push(g++)}v.push(P)}for(let y=0;y<r;y++)for(let P=0;P<a;P++){let N=v[P][y],L=v[P+1][y],D=v[P+1][y+1],z=v[P][y+1];(t>0||P!==0)&&(c.push(N,L,z),A+=3),(i>0||P!==a-1)&&(c.push(L,D,z),A+=3)}l.addGroup(p,A,0),p+=A}function S(x){let w=g,A=new Ie,_=new B,y=0,P=x===!0?t:i,N=x===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,f*N,0),d.push(0,N,0),m.push(.5,.5),g++;let L=g;for(let D=0;D<=r;D++){let z=D/r*h+o,R=Math.cos(z),O=Math.sin(z);_.x=P*O,_.y=f*N,_.z=P*R,u.push(_.x,_.y,_.z),d.push(0,N,0),A.x=R*.5+.5,A.y=O*.5*N+.5,m.push(A.x,A.y),g++}for(let D=0;D<r;D++){let z=w+D,R=L+D;x===!0?c.push(R,R+1,z):c.push(R+1,R,z),y+=3}l.addGroup(p,y,x===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fn=class ad extends un{constructor(t=1,i=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:n,heightSegments:r};let a=t/2,s=i/2,o=Math.floor(n),h=Math.floor(r),l=o+1,c=h+1,u=t/o,d=i/h,m=[],g=[],v=[],f=[];for(let p=0;p<c;p++){let M=p*d-s;for(let S=0;S<l;S++){let x=S*u-a;g.push(x,-M,0),v.push(0,0,1),f.push(S/o),f.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<o;M++){let S=M+l*p,x=M+l*(p+1),w=M+1+l*(p+1),A=M+1+l*p;m.push(S,x,A),m.push(x,w,A)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ad(t.width,t.height,t.widthSegments,t.heightSegments)}},Jx=class sd extends un{constructor(t=1,i=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),n=Math.max(2,Math.floor(n));let h=Math.min(s+o,Math.PI),l=0,c=[],u=new B,d=new B,m=[],g=[],v=[],f=[];for(let p=0;p<=n;p++){let M=[],S=p/n,x=s+S*o,w=t*Math.cos(x),A=Math.sqrt(t*t-w*w),_=0;p===0&&s===0?_=.5/i:p===n&&h===Math.PI&&(_=-.5/i);for(let y=0;y<=i;y++){let P=y/i,N=r+P*a;u.x=-A*Math.cos(N),u.y=w,u.z=A*Math.sin(N),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(P+_,1-S),M.push(l++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<i;M++){let S=c[p][M+1],x=c[p][M],w=c[p+1][M],A=c[p+1][M+1];(p!==0||s>0)&&m.push(S,x,A),(p!==n-1||h<Math.PI)&&m.push(x,w,A)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Xn(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];if($c(r))r.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=r.clone();else if(Array.isArray(r))if($c(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();t[i][n]=a}else t[i][n]=r.slice();else t[i][n]=r}}return t}function Vt(e){let t={};for(let i=0;i<e.length;i++){let n=Xn(e[i]);for(let r in n)t[r]=n[r]}return t}function $c(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qx(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Zc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var ey={clone:Xn,merge:Vt},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xn(e.uniforms),this.uniformsGroups=Qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"v3":this.uniforms[i].value=new B().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ny=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ry=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ay=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sy=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ga(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n===void 0?new t.constructor(i):n,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let s=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oy=class extends Cr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,s=n[r],o=n[a];if(s===void 0)switch(this.getSettings_().endingStart){case dc:r=e,s=2*t-i;break;case pc:r=n.length-2,s=t+n[r]-n[r+1];break;default:r=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case dc:a=e,o=2*i-t;break;case pc:a=1,o=i+n[1]-n[0];break;default:a=e-1,o=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-s),this._weightNext=h/(o-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,h=o-s,l=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(n-t),g=m*m,v=g*m,f=-u*v+2*u*g-u*m,p=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*m+1,M=(-1-d)*v+(1.5+d)*g+.5*m,S=d*v-d*g;for(let x=0;x!==s;++x)r[x]=f*a[l+x]+p*a[h+x]+M*a[o+x]+S*a[c+x];return r}},ly=class extends Cr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,h=o-s,l=(i-t)/(n-t),c=1-l;for(let u=0;u!==s;++u)r[u]=a[h+u]*c+a[o+u]*l;return r}},hy=class extends Cr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},cy=class extends Cr{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,h=o-s,l=this.inTangents,c=this.outTangents;if(!l||!c){let m=(i-t)/(n-t),g=1-m;for(let v=0;v!==s;++v)r[v]=a[h+v]*g+a[o+v]*m;return r}let u=s*2,d=e-1;for(let m=0;m!==s;++m){let g=a[h+m],v=a[o+m],f=d*u+m*2,p=c[f],M=c[f+1],S=e*u+m*2,x=l[S],w=l[S+1],A=dy(i,t,p,x,n);r[m]=qc(A,g,M,w,v)}return r}};function qc(e,t,i,n,r){let a=1-e;return a*a*a*t+3*a*a*e*i+3*a*e*e*n+e*e*e*r}function uy(e,t,i,n,r){let a=1-e;return 3*a*a*(i-t)+6*a*e*(n-i)+3*e*e*(r-n)}function dy(e,t,i,n,r){let a=(e-t)/(r-t);for(let s=0;s<8;s++){let o=qc(a,t,i,n,r)-e;if(Math.abs(o)<1e-10)break;let h=uy(a,t,i,n,r);if(Math.abs(h)<1e-10)break;a=Math.max(0,Math.min(1,a-o/h))}return a}var _i=class{constructor(e,t,i,n){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zn(t,this.TimeBufferType),this.values=Zn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zn(e.times,Array),values:Zn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Ga(e.settings)&&(i.settings={inTangents:Zn(e.settings.inTangents,Array),outTangents:Zn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ly(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cy(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case Js:t=this.InterpolantFactoryMethodSmooth;break;case cc:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Ae("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return Js;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Ga(this.settings)&&(Yc(this.settings.inTangents,e),Yc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Ga(this.settings)&&(Kc(this.settings.inTangents,e),Kc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let s=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==r;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Le("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){Le("KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(n!==void 0&&cx(n))for(let s=0,o=n.length;s!==o;++s){let h=n[s];if(isNaN(h)){Le("KeyframeTrack: Value is not a valid number.",this,s,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Js,r=e.length-1,a=1;for(let s=1;s<r;++s){let o=!1,h=e[s];if(h!==e[s+1]&&(s!==1||h!==e[0]))if(n)o=!0;else{let l=s*i,c=l-i,u=l+i;for(let d=0;d!==i;++d){let m=t[l+d];if(m!==t[c+d]||m!==t[u+d]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let l=s*i,c=a*i;for(let u=0;u!==i;++u)t[c+u]=t[l+u]}++a}}if(r>0){e[a]=e[r];for(let s=r*i,o=a*i,h=0;h!==i;++h)t[o+h]=t[s+h];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yc(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function Kc(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}_i.prototype.ValueTypeName="",_i.prototype.TimeBufferType=Float32Array,_i.prototype.ValueBufferType=Float32Array,_i.prototype.DefaultInterpolation=Ks;var Lr=class extends _i{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="bool",Lr.prototype.ValueBufferType=Array,Lr.prototype.DefaultInterpolation=xa,Lr.prototype.InterpolantFactoryMethodLinear=void 0,Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var py=class extends _i{constructor(e,t,i,n){super(e,t,i,n)}};py.prototype.ValueTypeName="color";var fy=class extends _i{constructor(e,t,i,n){super(e,t,i,n)}};fy.prototype.ValueTypeName="number";var my=class extends Cr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(n-t),h=e*s;for(let l=h+s;h!==l;h+=4)wi.slerpFlat(r,0,a,h-s,a,h,o);return r}},Jc=class extends _i{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new my(this.times,this.values,this.getValueSize(),e)}};Jc.prototype.ValueTypeName="quaternion",Jc.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends _i{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="string",Nr.prototype.ValueBufferType=Array,Nr.prototype.DefaultInterpolation=xa,Nr.prototype.InterpolantFactoryMethodLinear=void 0,Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var gy=class extends _i{constructor(e,t,i,n){super(e,t,i,n)}};gy.prototype.ValueTypeName="vector";var Qc=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eu=class extends Qc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ao=new vt,tu=new B,iu=new B,_y=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ao,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,s=n?n.w/r.y:1,o=n?n.x/r.x:0,h=n?n.y/r.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*s,0,.5*s+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*s,0,.5*s+h,0,0,.5,.5,0,0,0,1),t.multiply(Ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new B,Wa=new wi,vi=new B,nu=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Wa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Va,Wa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new B,ru=new Ie,au=new Ie,ni=class extends nu{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,ru,au),t.subVectors(au,ru)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/o,t-=a.offsetY*i/h,n*=a.width/o,i*=a.height/h}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends nu{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,s=n+t,o=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,s-=l*this.view.offsetY,o=s-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vy=class extends _y{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ou=class extends Qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new vy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},qn=-90,Yn=1,Ro=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(qn,Yn,e,t);n.layers=this.layers,this.add(n);let r=new ni(qn,Yn,e,t);r.layers=this.layers,this.add(r);let a=new ni(qn,Yn,e,t);a.layers=this.layers,this.add(a);let s=new ni(qn,Yn,e,t);s.layers=this.layers,this.add(s);let o=new ni(qn,Yn,e,t);o.layers=this.layers,this.add(o);let h=new ni(qn,Yn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,s,o]=t;for(let h of t)this.remove(h);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,s,o,h,l]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;v=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xy=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yy="\\[\\]\\.:\\/",My=RegExp("[\\[\\]\\.:\\/]","g"),Po="[^\\[\\]\\.:\\/]",by="[^"+yy.replace("\\.","")+"]",Sy="((?:WC+[\\/:])*)".replace("WC",Po),Ey="(WCOD+)?".replace("WCOD",by),wy="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",Po),Ty="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",Po),Ay=RegExp("^"+Sy+Ey+wy+Ty+"$"),Ry=["material","materials","bones","map"],Py=class{constructor(e,t,i){let n=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class Qn{constructor(t,i,n){this.path=i,this.parsedPath=n||Qn.parseTrackName(i),this.node=Qn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new Qn.Composite(t,i,n):new Qn(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(My,"")}static parseTrackName(t){let i=Ay.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Ry.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let h=n(o.children);if(h)return h}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[i++]=n[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,n=i.objectName,r=i.propertyName,a=i.propertyIndex;if(t||(t=Qn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=i.objectIndex;switch(n){case"materials":if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[r];if(s===void 0){Le("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(h=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Py,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lu=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=Be(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Be(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}});var Cy=class extends Gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hu(e,t,i,n){let r=Ly(n);switch(i){case bv:return e*t;case Ev:case oc:return e*t/r.components*r.byteLength;case va:case lc:return e*t*2/r.components*r.byteLength;case Sv:return e*t*3/r.components*r.byteLength;case ga:case hc:return e*t*4/r.components*r.byteLength;case wv:case Tv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Av:case Rv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cv:case Nv:return Math.max(e,16)*Math.max(t,8)/4;case Pv:case Lv:return Math.max(e,8)*Math.max(t,8)/2;case Dv:case Iv:case Ov:case Fv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Uv:case zv:case kv:case Bv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Hv:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gv:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vv:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Wv:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case jv:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xv:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $v:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Zv:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qv:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Yv:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Kv:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Jv:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Qv:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ex:case tx:case ix:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nx:case rx:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ax:case sx:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function Ly(e){switch(e){case Bi:case _v:return{byteLength:1,components:1};case rc:case vv:case Hi:return{byteLength:2,components:1};case ac:case sc:return{byteLength:2,components:4};case an:case xv:case ma:return{byteLength:4,components:1};case yv:case Mv:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cu(){let e=null,t=!1,i=null,n=null;function r(a,s){n=e.requestAnimationFrame(r),i(a,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(n=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function Ny(e){let t=new WeakMap;function i(o,h){let l=o.array,c=o.usage,u=l.byteLength,d=e.createBuffer();e.bindBuffer(h,d),e.bufferData(h,l,c),o.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=e.HALF_FLOAT;else if(l instanceof Uint16Array)m=o.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,l){let c=h.array,u=h.updateRanges;if(e.bindBuffer(l,o),u.length===0)e.bufferSubData(l,0,c);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];e.bufferSubData(l,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(e.deleteBuffer(h.buffer),t.delete(o))}function s(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,i(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:r,remove:a,update:s}}var ke={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
}`},de={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},xi={basic:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Vt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Vt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Vt([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Vt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Vt([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Vt([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Vt([de.common,de.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Vt([de.lights,de.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};xi.physical={uniforms:Vt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var ja={r:0,b:0,g:0},Dy=new vt,uu=new Oe;uu.set(-1,0,0,0,1,0,0,0,1);function Iy(e,t,i,n,r,a){let s=new Ne(0),o=r===!0?0:1,h,l,c=null,u=0,d=null;function m(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let x=M.backgroundBlurriness>0;S=t.get(S,x)}return S}function g(M){let S=!1,x=m(M);x===null?f(s,o):x&&x.isColor&&(f(x,1),S=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(M,S){let x=m(S);x&&x.isCubeTexture?(l===void 0&&(l=new nt(new hi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Xn(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uu),l.material.toneMapped=je.getTransfer(x.colorSpace)!==Ma,(c!==x||u!==x.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,d=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new nt(new fn(2,2),new mn({name:"BackgroundMaterial",uniforms:Xn(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=je.getTransfer(x.colorSpace)!==Ma,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function f(M,S){M.getRGB(ja,Zc(e)),i.buffers.color.setClear(ja.r,ja.g,ja.b,S,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,S=1){s.set(M),o=S,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(s,o)},render:g,addToRenderList:v,dispose:p}}function Uy(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},r=d(null),a=r,s=!1;function o(L,D,z,R,O){let H=!1,I=u(L,R,z,D);a!==I&&(a=I,l(a.object)),H=m(L,R,z,O),H&&g(L,R,z,O),O!==null&&t.update(O,e.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,x(L,D,z,R),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function h(){return e.createVertexArray()}function l(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function u(L,D,z,R){let O=R.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let I=L.isInstancedMesh===!0?L.id:0,$=H[I];$===void 0&&($={},H[I]=$);let V=$[z.id];V===void 0&&(V={},$[z.id]=V);let X=V[O];return X===void 0&&(X=d(h()),V[O]=X),X}function d(L){let D=[],z=[],R=[];for(let O=0;O<i;O++)D[O]=0,z[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:R,object:L,attributes:{},index:null}}function m(L,D,z,R){let O=a.attributes,H=D.attributes,I=0,$=z.getAttributes();for(let V in $)if($[V].location>=0){let X=O[V],Q=H[V];if(Q===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;I++}return a.attributesNum!==I||a.index!==R}function g(L,D,z,R){let O={},H=D.attributes,I=0,$=z.getAttributes();for(let V in $)if($[V].location>=0){let X=H[V];X===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),O[V]=Q,I++}a.attributes=O,a.attributesNum=I,a.index=R}function v(){let L=a.newAttributes;for(let D=0,z=L.length;D<z;D++)L[D]=0}function f(L){p(L,0)}function p(L,D){let z=a.newAttributes,R=a.enabledAttributes,O=a.attributeDivisors;z[L]=1,R[L]===0&&(e.enableVertexAttribArray(L),R[L]=1),O[L]!==D&&(e.vertexAttribDivisor(L,D),O[L]=D)}function M(){let L=a.newAttributes,D=a.enabledAttributes;for(let z=0,R=D.length;z<R;z++)D[z]!==L[z]&&(e.disableVertexAttribArray(z),D[z]=0)}function S(L,D,z,R,O,H,I){I===!0?e.vertexAttribIPointer(L,D,z,O,H):e.vertexAttribPointer(L,D,z,R,O,H)}function x(L,D,z,R){v();let O=R.attributes,H=z.getAttributes(),I=D.defaultAttributeValues;for(let $ in H){let V=H[$];if(V.location>=0){let X=O[$];if(X===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let Q=X.normalized,_e=X.itemSize,K=t.get(X);if(K===void 0)continue;let te=K.buffer,le=K.type,ve=K.bytesPerElement,Se=le===e.INT||le===e.UNSIGNED_INT||X.gpuType===1013;if(X.isInterleavedBufferAttribute){let he=X.data,Fe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,He=X.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)p(V.location+ge,he.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<V.locationSize;ge++)f(V.location+ge);e.bindBuffer(e.ARRAY_BUFFER,te);for(let ge=0;ge<V.locationSize;ge++)S(V.location+ge,_e/V.locationSize,le,Q,Fe*ve,(He+_e/V.locationSize*ge)*ve,Se)}else{if(X.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)p(V.location+he,X.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let he=0;he<V.locationSize;he++)f(V.location+he);e.bindBuffer(e.ARRAY_BUFFER,te);for(let he=0;he<V.locationSize;he++)S(V.location+he,_e/V.locationSize,le,Q,_e*ve,_e/V.locationSize*he*ve,Se)}}else if(I!==void 0){let Q=I[$];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(V.location,Q);break;case 3:e.vertexAttrib3fv(V.location,Q);break;case 4:e.vertexAttrib4fv(V.location,Q);break;default:e.vertexAttrib1fv(V.location,Q)}}}}M()}function w(){P();for(let L in n){let D=n[L];for(let z in D){let R=D[z];for(let O in R){let H=R[O];for(let I in H)c(H[I].object),delete H[I];delete R[O]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let z in D){let R=D[z];for(let O in R){let H=R[O];for(let I in H)c(H[I].object),delete H[I];delete R[O]}}delete n[L.id]}function _(L){for(let D in n){let z=n[D];for(let R in z){let O=z[R];if(O[L.id]===void 0)continue;let H=O[L.id];for(let I in H)c(H[I].object),delete H[I];delete O[L.id]}}}function y(L){for(let D in n){let z=n[D],R=L.isInstancedMesh===!0?L.id:0,O=z[R];if(O!==void 0){for(let H in O){let I=O[H];for(let $ in I)c(I[$].object),delete I[$];delete O[H]}delete z[R],Object.keys(z).length===0&&delete n[D]}}}function P(){N(),s=!0,a!==r&&(a=r,l(a.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function Oy(e,t,i){let n;this.setMode=function(r){n=r},this.render=function(r,a){e.drawArrays(n,r,a),i.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(e.drawArraysInstanced(n,r,a,s),i.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let h=0;h<s;h++)o+=a[h];i.update(o,n,1)}}function Fy(e,t,i,n){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(_){return _===1023||n.convert(_)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function o(_){let y=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!y&&n.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=i.precision===void 0?"highp":i.precision,c=h(l);c!==l&&(Ae("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&u===!1;i.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:A}}function zy(e){let t=this,i=null,n=0,r=!1,a=!1,s=new Li,o=new Oe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||r;return r=d,n=u.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,p=e.get(u);if(!r||g===null||g.length===0||a&&!f)a?c(null):l();else{let M=a?0:n,S=M*4,x=p.clippingState||null;h.value=x,x=c(g,d,S,m);for(let w=0;w!==S;++w)x[w]=i[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){h.value!==i&&(h.value=i,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,m,g){let v=u===null?0:u.length,f=null;if(v!==0){if(f=h.value,g!==!0||f===null){let p=m+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let S=0,x=m;S!==v;++S,x+=4)s.copy(u[S]).applyMatrix4(M,o),s.normal.toArray(f,x),f[x+3]=s.constant}h.value=f,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var Co=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Vc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new hi(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new nt(n,r),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=ai),new Ro(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},du=256,ky=3,By=20,pu=256,fu=16,Hy=3,Gy=new B,Vy=new Ne,mu=class od{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new nt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,n=.1,r=100,a={}){let{size:s=256,position:o=Gy}=a,h=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,d=h.autoClearColor,m=h.autoClearDepth,g=h.autoClearStencil,v=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(t.background=h.getClearColor(Vy));let f=new Ro(n,r,c);return f.position.copy(o),f.update(h,t),h.autoClear=u,h.autoClearColor=d,h.autoClearDepth=m,h.autoClearStencil=g,t.background=v,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,i)),this._applyPMREM(l),l}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(du,vc(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,i=gu(t,!1,!1),n=Math.log2(t)-ky;for(let r=0;r<=n;r++)i.texture.mipmaps.push({width:t>>r,height:t>>r});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==i||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gu(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=t,a.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),a.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wy(),this._integrationMaterial=jy());let i=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(i/fu);for(let s=0;s<=n;s++){let o=od.lodToRoughness(s,n);if(s>n-Hy)a.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let h=o>0?Math.log2(i)+.5*Math.log2(6/(pu*o**4))+.5:0;r.roughness.value=o,r.lodBias.value=h,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Xy());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(a,0,n)}};function gu(e,t,i){return new Co(e,{minFilter:fa,generateMipmaps:t,type:Hi,colorSpace:Qs,depthBuffer:i})}function Dr(e,t,i){return new mn({name:e,uniforms:t,vertexShader:ke.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Wy(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pu}u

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
	`)}function jy(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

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
	`)}function Xy(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${By}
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
	`)}function _u(){return Dr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vu(){return Dr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $y(e){let t=new WeakMap,i=new WeakMap,n=null;function r(d,m=!1){return d==null?null:m?s(d):a(d)}function a(d){if(d&&d.isTexture){let m=d.mapping;if(m===303||m===304){if(t.has(d))return o(t.get(d).texture,d.mapping);{let g=d.image;if(g&&g.height>0){let v=new Co(g.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}return null}}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===303||m===304,v=m===301||m===302;if(g||v){let f=i.get(d),p=f===void 0?0:f.texture.pmremVersion;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new mu(e)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return g&&M&&M.height>0||v&&M&&h(M)?(n===null&&(n=new mu(e)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,i.set(d,f),d.addEventListener("dispose",c),f.texture):null}}}return d}function o(d,m){return m===303?d.mapping=301:m===304&&(d.mapping=302),d}function h(d){let m=0;for(let g=0;g<6;g++)d[g]!==void 0&&m++;return m===6}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=i.get(m);g!==void 0&&(i.delete(m),g.dispose())}function u(){t=new WeakMap,i=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Zy(e){let t={};function i(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){let r=i(n);return r===null&&Sa("WebGLRenderer: "+n+" extension not supported."),r}}}function qy(e,t,i,n){let r={},a=new WeakMap,s=new FinalizationRegistry(g=>delete r[g]);function o(g){h(g.target)}function h(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete r[g.id],s.unregister(g);let v=a.get(g);v&&(t.remove(v),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function l(g,v){return r[v.id]===void 0&&(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),s.register(v,v.id,v),i.memory.geometries++),v}function c(g){let v=g.attributes;for(let f in v)t.update(v[f],e.ARRAY_BUFFER)}function u(g){let v=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let M=v===null?f.array.length/3-1:v.array.length,S=new(f.count>=65535?Fc:Oc)(Math.ceil(M/3)*6,1),x=S.array;if(v!==null){let A=v.array;p=v.version;for(let _=0,y=0;_<M;_+=3){let P=A[_+0],N=A[_+1],L=A[_+2];x[y++]=P,x[y++]=N,x[y++]=N,x[y++]=L,x[y++]=L,x[y++]=P}}else{p=f.version;for(let A=0,_=0;A<M;A+=3){let y=A+0,P=A+1,N=A+2;x[_++]=y,x[_++]=P,x[_++]=P,x[_++]=N,x[_++]=N,x[_++]=y}}S.version=p;let w=a.get(g);w&&t.remove(w),a.set(g,S)}function d(g){let v=a.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&u(g)}else u(g);return a.get(g)}function m(){for(let g in r){let v=r[g].deref();v!==void 0&&h(v)}}return{get:l,update:c,getWireframeAttribute:d,dispose:m}}function Yy(e,t,i){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){e.drawElements(n,o,r,s*a),i.update(o,n,1)},this.renderInstances=function(s,o,h){h!==0&&(e.drawElementsInstanced(n,o,r,s*a,h),i.update(o,n,h))},this.renderMultiDraw=function(s,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,h);let l=0;for(let c=0;c<h;c++)l+=o[c];i.update(l,n,1)}}function Ky(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=a/3*o;break;case e.LINES:i.lines+=a/2*o;break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:Le("WebGLInfo: Unknown draw mode:",s)}}function r(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:r,update:n}}function Jy(e,t,i){let n=new WeakMap,r=new _t;function a(s,o,h){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c===void 0?0:c.length,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=o.attributes.position.count*S,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*w*4*u),_=new Ec(A,x,w,u);_.type=ma,_.needsUpdate=!0;let y=S*4;for(let N=0;N<u;N++){let L=f[N],D=p[N],z=M[N],R=x*w*4*N;for(let O=0;O<L.count;O++){let H=O*y;m===!0&&(r.fromBufferAttribute(L,O),A[R+H+0]=r.x,A[R+H+1]=r.y,A[R+H+2]=r.z,A[R+H+3]=0),g===!0&&(r.fromBufferAttribute(D,O),A[R+H+4]=r.x,A[R+H+5]=r.y,A[R+H+6]=r.z,A[R+H+7]=0),v===!0&&(r.fromBufferAttribute(z,O),A[R+H+8]=r.x,A[R+H+9]=r.y,A[R+H+10]=r.z,A[R+H+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:_,size:new Ie(x,w)},n.set(o,d),o.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(e,"morphTargetBaseInfluence",g),h.getUniforms().setValue(e,"morphTargetInfluences",l)}h.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),h.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function Qy(e,t,i,n,r){let a=new WeakMap;function s(l){let c=r.render.frame,u=l.geometry,d=t.get(l,u);if(a.get(d)!==c&&(t.update(d),a.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),a.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;a.get(m)!==c&&(m.update(),a.set(m,c))}return d}function o(){a=new WeakMap}function h(l){let c=l.target;c.removeEventListener("dispose",h),n.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var e1={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function t1(e,t,i,n,r,a){let s=new gi(t,i,{type:e,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,l=null,c=new un;c.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new ny({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(c,u),m=new su(-1,1,1,-1,0,1),g=null,v=null,f=!1,p,M=null,S=[],x=!1;this.setSize=function(w,A){s.setSize(w,A),o!==null&&o.setSize(w,A),h!==null&&h.setSize(w,A);for(let _=0;_<S.length;_++){let y=S[_];y.setSize&&y.setSize(w,A)}},this.setEffects=function(w){S=w,x=S.length>0&&S[0].isRenderPass===!0;let A=s.width,_=s.height;S.length>0&&o===null&&(o=new gi(A,_,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),h=new gi(A,_,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let y=r===!0&&S.some(P=>P.needsDepthTexture===!0);y!==(s.depthTexture!==null)&&(y===!0&&l===null&&(l=new jn(A,_),a===!0&&(l.format=_a,l.type=Ys)),s.dispose(),s.depthTexture=y?l:null,s.resolveDepthBuffer=y,s.storeMultisampledDepthBuffer=y);for(let P=0;P<S.length;P++){let N=S[P];N.setSize&&N.setSize(A,_),y&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(w,A){if(f||w.toneMapping===0&&S.length===0)return!1;if(M=A,A!==null){let _=A.width,y=A.height;(s.width!==_||s.height!==y)&&this.setSize(_,y)}return x===!1&&w.setRenderTarget(s),p=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(w,A){w.toneMapping=p,f=!0;let _=s,y=o;for(let P=0;P<S.length;P++){let N=S[P];N.enabled!==!1&&(N.render(w,y,_,A),N.needsSwap!==!1&&(_=y,y=y===o?h:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,u.defines={},je.getTransfer(g)==="srgb"&&(u.defines.SRGB_TRANSFER="");let P=e1[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(M),w.render(d,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var xu=new Xt,yu=new jn(1,1),Mu=new jc(1),bu=new Ec,Su=new Ix,Eu=new Vc,wu=[],Tu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Pu=new Float32Array(4);function Kn(e,t,i){let n=e[0];if(n<=0||n>0)return e;let r=t*i,a=wu[r];if(a===void 0&&(a=new Float32Array(r),wu[r]=a),t!==0){n.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function yt(e,t){if(e.length!==t.length)return!1;for(let i=0,n=e.length;i<n;i++)if(e[i]!==t[i])return!1;return!0}function Mt(e,t){for(let i=0,n=t.length;i<n;i++)e[i]=t[i]}function Xa(e,t){let i=Tu[t];i===void 0&&(i=new Int32Array(t),Tu[t]=i);for(let n=0;n!==t;++n)i[n]=e.allocateTextureUnit();return i}function i1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function n1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2fv(this.addr,t),Mt(i,t)}}function r1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yt(i,t))return;e.uniform3fv(this.addr,t),Mt(i,t)}}function a1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4fv(this.addr,t),Mt(i,t)}}function s1(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(yt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,n))return;Pu.set(n),e.uniformMatrix2fv(this.addr,!1,Pu),Mt(i,n)}}function o1(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(yt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,n))return;Ru.set(n),e.uniformMatrix3fv(this.addr,!1,Ru),Mt(i,n)}}function l1(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(yt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,n))return;Au.set(n),e.uniformMatrix4fv(this.addr,!1,Au),Mt(i,n)}}function h1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function c1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2iv(this.addr,t),Mt(i,t)}}function u1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3iv(this.addr,t),Mt(i,t)}}function d1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4iv(this.addr,t),Mt(i,t)}}function p1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function f1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2uiv(this.addr,t),Mt(i,t)}}function m1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3uiv(this.addr,t),Mt(i,t)}}function g1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4uiv(this.addr,t),Mt(i,t)}}function $a(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _1(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r);let a;a=this.type===e.SAMPLER_2D_SHADOW?$a(yu):xu,i.setTexture2D(t||a,r)}function v1(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),i.setTexture3D(t||Su,r)}function x1(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$a(Mu):Eu,i.setTextureCube(t||a,r)}function y1(e,t,i){let n=this.cache,r=i.allocateTextureUnit();n[0]!==r&&(e.uniform1i(this.addr,r),n[0]=r),i.setTexture2DArray(t||bu,r)}function M1(e){switch(e){case 5126:return i1;case 35664:return n1;case 35665:return r1;case 35666:return a1;case 35674:return s1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return h1;case 35667:case 35671:return c1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return f1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return y1}}function b1(e,t){e.uniform1fv(this.addr,t)}function S1(e,t){let i=Kn(t,this.size,2);e.uniform2fv(this.addr,i)}function E1(e,t){let i=Kn(t,this.size,3);e.uniform3fv(this.addr,i)}function w1(e,t){let i=Kn(t,this.size,4);e.uniform4fv(this.addr,i)}function T1(e,t){let i=Kn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function A1(e,t){let i=Kn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function R1(e,t){let i=Kn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function P1(e,t){e.uniform1iv(this.addr,t)}function C1(e,t){e.uniform2iv(this.addr,t)}function L1(e,t){e.uniform3iv(this.addr,t)}function N1(e,t){e.uniform4iv(this.addr,t)}function D1(e,t){e.uniform1uiv(this.addr,t)}function I1(e,t){e.uniform2uiv(this.addr,t)}function U1(e,t){e.uniform3uiv(this.addr,t)}function O1(e,t){e.uniform4uiv(this.addr,t)}function F1(e,t,i){let n=this.cache,r=t.length,a=Xa(i,r);yt(n,a)||(e.uniform1iv(this.addr,a),Mt(n,a));let s;s=this.type===e.SAMPLER_2D_SHADOW?$a(yu):xu;for(let o=0;o!==r;++o)i.setTexture2D(t[o]||s,a[o])}function z1(e,t,i){let n=this.cache,r=t.length,a=Xa(i,r);yt(n,a)||(e.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==r;++s)i.setTexture3D(t[s]||Su,a[s])}function k1(e,t,i){let n=this.cache,r=t.length,a=Xa(i,r);yt(n,a)||(e.uniform1iv(this.addr,a),Mt(n,a));let s;s=this.type===e.SAMPLER_CUBE_SHADOW?$a(Mu):Eu;for(let o=0;o!==r;++o)i.setTextureCube(t[o]||s,a[o])}function B1(e,t,i){let n=this.cache,r=t.length,a=Xa(i,r);yt(n,a)||(e.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==r;++s)i.setTexture2DArray(t[s]||bu,a[s])}function H1(e){switch(e){case 5126:return b1;case 35664:return S1;case 35665:return E1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return P1;case 35667:case 35671:return C1;case 35668:case 35672:return L1;case 35669:case 35673:return N1;case 5125:return D1;case 36294:return I1;case 36295:return U1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return B1}}var G1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M1(t.type)}},V1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}},W1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let s=n[r];s.setValue(e,t[s.id],i)}}},Lo=/(\w+)(\])?(\[|\.)?/g;function Cu(e,t){e.seq.push(t),e.map[t.id]=t}function j1(e,t,i){let n=e.name,r=n.length;for(Lo.lastIndex=0;;){let a=Lo.exec(n),s=Lo.lastIndex,o=a[1],h=a[2]==="]",l=a[3];if(h&&(o|=0),l===void 0||l==="["&&s+2===r){Cu(i,l===void 0?new G1(o,e,t):new V1(o,e,t));break}{let c=i.map[o];c===void 0&&(c=new W1(o),Cu(i,c)),i=c}}}var Za=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let s=e.getActiveUniform(t,a);j1(s,e.getUniformLocation(t,s.name),this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let s=t[r],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Lu(e,t,i){let n=e.createShader(t);return e.shaderSource(n,i),e.compileShader(n),n}var X1=37297,$1=0;function Z1(e,t){let i=e.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return n.join(`
`)}var Nu=new Oe;function q1(e){je._getMatrix(Nu,je.workingColorSpace,e);let t=`mat3( ${Nu.elements.map(i=>i.toFixed(4))} )`;switch(je.getTransfer(e)){case ya:return[t,"LinearTransferOETF"];case Ma:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Du(e,t,i){let n=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+r+`

`+Z1(e.getShaderSource(t),s)}return r}function Y1(e,t){let i=q1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K1={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function J1(e,t){let i=K1[t];return i===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var qa=new B;function Q1(){return je.getLuminanceCoefficients(qa),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${qa.x.toFixed(4)}, ${qa.y.toFixed(4)}, ${qa.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function tM(e){let t=[];for(let i in e){let n=e[i];n!==!1&&t.push("#define "+i+" "+n)}return t.join(`
`)}function iM(e,t){let i={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=e.getActiveAttrib(t,r),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ir(e){return e!==""}function Iu(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(e){return e.replace(nM,rM)}function rM(e,t){let i=ke[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return No(i)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(e){return e.replace(aM,sM)}function sM(e,t,i,n){let r="";for(let a=parseInt(t);a<parseInt(i);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Fu(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var oM={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function lM(e){return oM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={302:"ENVMAP_MODE_REFRACTION"};function cM(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uM={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function dM(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":uM[e.combine]||"ENVMAP_BLENDING_NONE"}function pM(e,t,i,n){let r=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,h=lM(i),l=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=cM(i),u=dM(i),d=eM(i),m=tM(a),g=r.createProgram(),v,f,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Ir).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Ir).join(`
`),f.length>0&&(f+=`
`)):(v=[Fu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),f=[Fu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":ke.tonemapping_pars_fragment,i.toneMapping===0?"":J1("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Y1("linearToOutputTexel",i.outputColorSpace),Q1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ir).join(`
`)),s=No(s),s=Iu(s,i),s=Uu(s,i),o=No(o),o=Iu(o,i),o=Uu(o,i),s=Ou(s),o=Ou(o),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=p+v+s,S=p+f+o,x=Lu(r,r.VERTEX_SHADER,M),w=Lu(r,r.FRAGMENT_SHADER,S);r.attachShader(g,x),r.attachShader(g,w),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"):r.bindAttribLocation(g,0,i.index0AttributeName),r.linkProgram(g);function A(N){if(e.debug.checkShaderErrors){let L=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(x)||"",z=r.getShaderInfoLog(w)||"",R=L.trim(),O=D.trim(),H=z.trim(),I=!0,$=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,g,x,w);else{let V=Du(r,x,"vertex"),X=Du(r,w,"fragment");Le("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+V+`
`+X)}else R===""?(O===""||H==="")&&($=!1):Ae("WebGLProgram: Program Info Log:",R);$&&(N.diagnostics={runnable:I,programLog:R,vertexShader:{log:O,prefix:v},fragmentShader:{log:H,prefix:f}})}r.deleteShader(x),r.deleteShader(w),_=new Za(r,g),y=iM(r,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,X1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var fM=0,mM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gM(e),t.set(e,i)),i}},gM=class{constructor(e){this.id=fM++,this.code=e,this.usedTimes=0}};function _M(e){return e===1030||e===37490||e===36285}function vM(e,t,i,n,r,a){let s=new Ac,o=new mM,h=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,y,P,N,L,D){let z=N.fog,R=L.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||O,H),$=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Ae("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let X=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=X===void 0?0:X.length,_e=0;R.morphAttributes.position!==void 0&&(_e=1),R.morphAttributes.normal!==void 0&&(_e=2),R.morphAttributes.color!==void 0&&(_e=3);let K,te,le,ve;if($){let wt=xi[$];K=wt.vertexShader,te=wt.fragmentShader}else{K=_.vertexShader,te=_.fragmentShader;let wt=o.getVertexShaderStage(_),Fr=o.getFragmentShaderStage(_);o.update(_,wt,Fr),le=wt.id,ve=Fr.id}let Se=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Fe=L.isInstancedMesh===!0,He=L.isBatchedMesh===!0,ge=!!_.map,At=!!_.matcap,ct=!!I,ft=ct&&I.isPMREMTexture===!0,at=!!_.aoMap,mt=!!_.lightMap,it=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,Et=!!_.displacementMap,Ot=!!_.emissiveMap,C=!!_.metalnessMap,b=!!_.roughnessMap,T=_.anisotropy>0,ie=_.clearcoat>0,Z=_.diffuseRoughness>0,se=_.dispersion>0,q=_.retroreflectivity>0,k=_.iridescence>0,Y=_.sheen>0,ee=_.transmission>0,xe=T&&!!_.anisotropyMap,ne=ie&&!!_.clearcoatMap,De=ie&&!!_.clearcoatNormalMap,Re=ie&&!!_.clearcoatRoughnessMap,Ue=Z&&!!_.diffuseRoughnessMap,Xe=k&&!!_.iridescenceMap,qe=k&&!!_.iridescenceThicknessMap,fe=Y&&!!_.sheenColorMap,Pe=Y&&!!_.sheenRoughnessMap,Ge=!!_.specularMap,Ve=!!_.specularColorMap,U=!!_.specularIntensityMap,oe=ee&&!!_.transmissionMap,re=ee&&!!_.thicknessMap,Me=!!_.gradientMap,Ce=!!_.alphaMap,we=_.alphaTest>0,Je=!!_.alphaHash,ze=!!_.extensions,Ct=0;_.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ct=e.toneMapping);let Qe=ft?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Lt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:K,fragmentShader:te,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:He,batchingColor:He&&L._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,outputColorSpace:Se===null?e.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:At,envMap:ct,envMapMode:ct&&I.mapping,envMapPMREM:ft,envMapMaxLod:ft?Qe.length-1:null,envMapSize:ft?Qe[0].width:null,aoMap:at,lightMap:mt,bumpMap:it,normalMap:St,displacementMap:Et,emissiveMap:Ot,normalMapObjectSpace:St&&_.normalMapType===1,normalMapTangentSpace:St&&_.normalMapType===0,packedNormalMap:St&&_.normalMapType===0&&_M(_.normalMap.format),metalnessMap:C,roughnessMap:b,anisotropy:T,anisotropyMap:xe,clearcoat:ie,clearcoatMap:ne,clearcoatNormalMap:De,clearcoatRoughnessMap:Re,diffuseRoughness:Z,diffuseRoughnessMap:Ue,dispersion:se,retroreflection:q,iridescence:k,iridescenceMap:Xe,iridescenceThicknessMap:qe,sheen:Y,sheenColorMap:fe,sheenRoughnessMap:Pe,specularMap:Ge,specularColorMap:Ve,specularIntensityMap:U,transmission:ee,transmissionMap:oe,thicknessMap:re,gradientMap:Me,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:we,alphaHash:Je,combine:_.combine,mapUv:ge&&m(_.map.channel),aoMapUv:at&&m(_.aoMap.channel),lightMapUv:mt&&m(_.lightMap.channel),bumpMapUv:it&&m(_.bumpMap.channel),normalMapUv:St&&m(_.normalMap.channel),displacementMapUv:Et&&m(_.displacementMap.channel),emissiveMapUv:Ot&&m(_.emissiveMap.channel),metalnessMapUv:C&&m(_.metalnessMap.channel),roughnessMapUv:b&&m(_.roughnessMap.channel),anisotropyMapUv:xe&&m(_.anisotropyMap.channel),clearcoatMapUv:ne&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:De&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ue&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:Xe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&m(_.sheenRoughnessMap.channel),specularMapUv:Ge&&m(_.specularMap.channel),specularColorMapUv:Ve&&m(_.specularColorMap.channel),specularIntensityMapUv:U&&m(_.specularIntensityMap.channel),transmissionMapUv:oe&&m(_.transmissionMap.channel),thicknessMapUv:re&&m(_.thicknessMap.channel),alphaMapUv:Ce&&m(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(St||T),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ge||Ce),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ze&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&_.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=h.has(1),Lt.vertexUv2s=h.has(2),Lt.vertexUv3s=h.has(3),h.clear(),Lt}function v(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(f(y,_),p(y,_),y.push(e.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function f(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function p(_,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function M(_){let y=d[_.type],P;if(y){let N=xi[y];P=ey.clone(N.uniforms)}else P=_.uniforms;return P}function S(_,y){let P=c.get(y);return P===void 0?(P=new pM(e,y,_,r),l.push(P),c.set(y,P)):++P.usedTimes,P}function x(_){if(--_.usedTimes===0){let y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:A}}function xM(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function n(s){e.delete(s)}function r(s,o,h){e.get(s)[o]=h}function a(){e=new WeakMap}return{has:t,get:i,remove:n,update:r,dispose:a}}function yM(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ku(){let e=[],t=0,i=[],n=[],r=[];function a(){t=0,i.length=0,n.length=0,r.length=0}function s(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,v,f,p){let M=e[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:g,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:p},e[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=g,M.materialVariant=s(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=f,M.group=p),t++,M}function h(d,m,g,v,f,p,M){M.reversedDepth===!0&&(f=-f);let S=o(d,m,g,v,f,p);g.transmission>0?n.push(S):g.transparent===!0?r.push(S):i.push(S)}function l(d,m,g,v,f,p){let M=o(d,m,g,v,f,p);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):i.unshift(M)}function c(d,m){i.length>1&&i.sort(d||yM),n.length>1&&n.sort(m||zu),r.length>1&&r.sort(m||zu)}function u(){for(let d=t,m=e.length;d<m;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:n,transparent:r,init:a,push:h,unshift:l,finish:u,sort:c}}function MM(){let e=new WeakMap;function t(n,r){let a=e.get(n),s;return a===void 0?(s=new ku,e.set(n,[s])):r>=a.length?(s=new ku,a.push(s)):s=a[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function bM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new B,color:new Ne};break;case"SpotLight":i={position:new B,direction:new B,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new B,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":i={direction:new B,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":i={color:new Ne,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=i,i}}}function SM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=i,i}}}var EM=0;function wM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function TM(e){let t=new bM,i=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,a=new vt,s=new vt;function o(l){let c=0,u=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let m=0,g=0,v=0,f=0,p=0,M=0,S=0,x=0,w=0,A=0,_=0,y=0,P=0,N=0;l.sort(wM);for(let D=0,z=l.length;D<z;D++){let R=l[D],O=R.color,H=R.intensity,I=R.distance,$=null;if(R.shadow&&R.shadow.map&&($=R.shadow.map.texture.format===1030?R.shadow.map.texture:R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=O.r*H,u+=O.g*H,d+=O.b*H;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],H);N++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Q=i.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=$;let _e=X.getViewportCount();for(let K=0;K<_e;K++)n.sunShadowMatrix[v+K]=X.getMatrix(K),n.sunShadowCascade[v+K]=X._cascadeData[K];v+=_e,g++}n.sun[m]=V,m++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Q=i.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=R.shadow.matrix,w++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(H),V.distance=I,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[M]=V;let X=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,X.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[M]=X.matrix,R.castShadow){let Q=i.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=$,_++}M++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(O).multiplyScalar(H),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=V,S++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let X=R.shadow,Q=i.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=V,p++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(H),V.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[x]=V,x++}}S>0&&(e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==m||L.directionalLength!==f||L.pointLength!==p||L.spotLength!==M||L.rectAreaLength!==S||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==A||L.numSpotShadows!==_||L.numSpotMaps!==y||L.numLightProbes!==N)&&(n.sun.length=m,n.directional.length=f,n.spot.length=M,n.rectArea.length=S,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=N,L.sunLength=m,L.directionalLength=f,L.pointLength=p,L.spotLength=M,L.rectAreaLength=S,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=A,L.numSpotShadows=_,L.numSpotMaps=y,L.numLightProbes=N,n.version=EM++)}function h(l,c){let u=0,d=0,m=0,g=0,v=0,f=0,p=c.matrixWorldInverse;for(let M=0,S=l.length;M<S;M++){let x=l[M];if(x.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(x.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),s.identity(),a.copy(x.matrixWorld),a.premultiply(p),s.extractRotation(a),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),m++}else if(x.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),f++}}}return{setup:o,setupView:h,state:n}}function Bu(e){let t=new TM(e),i=[],n=[],r=[];function a(u){c.camera=u,i.length=0,n.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):i.push(u)}function o(u){n.push(u)}function h(){t.setup(i),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(i,u)}let c={lightsArray:i,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:h,setupLightsView:l,pushLight:s,pushShadow:o}}function AM(e){let t=new WeakMap;function i(r,a=0){let s=t.get(r),o;return s===void 0?(o=new Bu(e),t.set(r,[o])):a>=s.length?(o=new Bu(e),s.push(o)):o=s[a],o}function n(){t=new WeakMap}return{get:i,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`,CM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],LM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Hu=new vt,Ur=new B,Do=new B;function NM(e,t,i){let n=new Pr,r=new Ie,a=new Ie,s=new _t,o=new ay,h=new sy,l={},c=i.maxTextureSize,u={0:1,1:0,2:2},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:RM,fragmentShader:PM}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(A,_,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===2&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let P=e.getRenderTarget(),N=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),D=e.state;D.setBlending(0),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==this.type;z&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=A.length;R<O;R++){let H=A[R],I=H.shadow;if(I===void 0){Ae("WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);let $=I.getFrameExtents();r.multiply($),a.copy(I.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/$.x),r.x=a.x*$.x,I.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/$.y),r.y=a.y*$.y,I.mapSize.y=a.y));let V=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||z===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===3){if(H.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new gi(r.x,r.y,{format:va,type:Hi,minFilter:ai,magFilter:ai,generateMipmaps:!1}),I.map.texture.name=H.name+".shadowMap",I.map.depthTexture=new jn(r.x,r.y,ma),I.map.depthTexture.name=H.name+".shadowMapDepth",I.map.depthTexture.format=yr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Bt,I.map.depthTexture.magFilter=Bt}else H.isPointLight?(I.map=new Co(r.x),I.map.depthTexture=new jc(r.x,an)):(I.map=new gi(r.x,r.y),I.map.depthTexture=new jn(r.x,r.y,an)),I.map.depthTexture.name=H.name+".shadowMap",I.map.depthTexture.format=yr,this.type===1?(I.map.depthTexture.compareFunction=V?518:515,I.map.depthTexture.minFilter=ai,I.map.depthTexture.magFilter=ai):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Bt,I.map.depthTexture.magFilter=Bt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);let X=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();H.isPointLight!==!0&&I.updateMatrices(H,y);let Q=I.camera.layers.mask&4294967294?I.camera.layers:y.layers;for(let _e=0;_e<X;_e++){let K=I.getCamera(_e);if(H.isPointLight){let te=I.camera,le=I.matrix,ve=H.distance||te.far;ve!==te.far&&(te.far=ve,te.updateProjectionMatrix()),Ur.setFromMatrixPosition(H.matrixWorld),te.position.copy(Ur),Do.copy(te.position),Do.add(CM[_e]),te.up.copy(LM[_e]),te.lookAt(Do),te.updateMatrixWorld(),le.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Hu.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Hu,te.coordinateSystem,te.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,_e),e.clear();else{_e===0&&(e.setRenderTarget(I.map),e.clear());let te=I.getViewport(_e);s.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),D.viewport(s)}n=I.getFrustum(_e),x(_,y,K,H,Q,this.type)}I.isPointLightShadow!==!0&&this.type===3&&M(I,y),I.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(P,N,L)};function M(A,_){let y=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new gi(r.x,r.y,{format:va,type:Hi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,y,d,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,y,m,v,null)}function S(A,_,y,P){let N=null,L=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)N=L;else if(N=y.isPointLight===!0?h:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=N.uuid,z=_.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let O=R[z];O===void 0&&(O=N.clone(),R[z]=O,_.addEventListener("dispose",w)),N=O}if(N.visible=_.visible,N.wireframe=_.wireframe,P===3?N.side=_.shadowSide===null?_.side:_.shadowSide:N.side=_.shadowSide===null?u[_.side]:_.shadowSide,N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let D=e.properties.get(N);D.light=y}return N}function x(A,_,y,P,N,L){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===3)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let z=t.update(A),R=A.material;if(Array.isArray(R)){let O=z.groups;for(let H=0,I=O.length;H<I;H++){let $=O[H],V=R[$.materialIndex];if(V&&V.visible){let X=S(A,V,P,L);A.onBeforeShadow(e,A,_,y,z,X,$),e.renderBufferDirect(y,null,z,X,A,$),A.onAfterShadow(e,A,_,y,z,X,$)}}}else if(R.visible){let O=S(A,R,P,L);A.onBeforeShadow(e,A,_,y,z,O,null),e.renderBufferDirect(y,null,z,O,A,null),A.onAfterShadow(e,A,_,y,z,O,null)}}let D=A.children;for(let z=0,R=D.length;z<R;z++)x(D[z],_,y,P,N,L)}function w(A){A.target.removeEventListener("dispose",w);for(let _ in l){let y=l[_],P=A.target.uuid;P in y&&(y[P].dispose(),delete y[P])}}}function DM(e,t){function i(){let U=!1,oe=new _t,re=null,Me=new _t(0,0,0,0);return{setMask:function(Ce){re!==Ce&&!U&&(e.colorMask(Ce,Ce,Ce,Ce),re=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,we,Je,ze,Ct){Ct===!0&&(Ce*=ze,we*=ze,Je*=ze),oe.set(Ce,we,Je,ze),Me.equals(oe)===!1&&(e.clearColor(Ce,we,Je,ze),Me.copy(oe))},reset:function(){U=!1,re=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,re=null,Me=null,Ce=null;return{setReversed:function(we){if(oe!==we){let Je=t.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),oe=we;let ze=Ce;Ce=null,this.setClear(ze)}},getReversed:function(){return oe},setTest:function(we){we?he(e.DEPTH_TEST):Fe(e.DEPTH_TEST)},setMask:function(we){re!==we&&!U&&(e.depthMask(we),re=we)},setFunc:function(we){if(oe&&(we=px[we]),Me!==we){switch(we){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=we}},setLocked:function(we){U=we},setClear:function(we){Ce!==we&&(Ce=we,oe&&(we=1-we),e.clearDepth(we))},reset:function(){U=!1,re=null,Me=null,Ce=null,oe=!1}}}function r(){let U=!1,oe=null,re=null,Me=null,Ce=null,we=null,Je=null,ze=null,Ct=null;return{setTest:function(Qe){U||(Qe?he(e.STENCIL_TEST):Fe(e.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!U&&(e.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,Lt,wt){(re!==Qe||Me!==Lt||Ce!==wt)&&(e.stencilFunc(Qe,Lt,wt),re=Qe,Me=Lt,Ce=wt)},setOp:function(Qe,Lt,wt){(we!==Qe||Je!==Lt||ze!==wt)&&(e.stencilOp(Qe,Lt,wt),we=Qe,Je=Lt,ze=wt)},setLocked:function(Qe){U=Qe},setClear:function(Qe){Ct!==Qe&&(e.clearStencil(Qe),Ct=Qe)},reset:function(){U=!1,oe=null,re=null,Me=null,Ce=null,we=null,Je=null,ze=null,Ct=null}}}let a=new i,s=new n,o=new r,h={},l=new WeakMap,c={},u={},d={},m=new WeakMap,g=[],v=null,f=!1,p=null,M=null,S=null,x=null,w=null,A=null,_=null,y=new Ne(0,0,0),P=0,N=!1,L=null,D=null,z=null,R=null,O=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,$=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")===-1?V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=$>=2):($=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=$>=1);let X=null,Q={},_e=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),te=new _t().fromArray(_e),le=new _t().fromArray(K);function ve(U,oe,re,Me){let Ce=new Uint8Array(4),we=e.createTexture();e.bindTexture(U,we),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Je=0;Je<re;Je++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(oe,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,Ce):e.texImage2D(oe+Je,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ce);return we}let Se={};Se[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),Se[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Se[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),he(e.DEPTH_TEST),s.setFunc(3),it(!1),St(1),he(e.CULL_FACE),at(0);function he(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function Fe(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function He(U,oe){return d[U]!==oe&&(e.bindFramebuffer(U,oe),d[U]=oe,U===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=oe),U===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=oe),!0)}function ge(U,oe){let re=g,Me=!1;if(U){re=m.get(oe),re===void 0&&(re=[],m.set(oe,re));let Ce=U.textures;if(re.length!==Ce.length||re[0]!==e.COLOR_ATTACHMENT0){for(let we=0,Je=Ce.length;we<Je;we++)re[we]=e.COLOR_ATTACHMENT0+we;re.length=Ce.length,Me=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,Me=!0);Me&&e.drawBuffers(re)}function At(U){return v!==U&&(e.useProgram(U),v=U,!0)}let ct={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ct[103]=e.MIN,ct[104]=e.MAX;let ft={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function at(U,oe,re,Me,Ce,we,Je,ze,Ct,Qe){if(U===0)f===!0&&(Fe(e.BLEND),f=!1);else if(f===!1&&(he(e.BLEND),f=!0),U!==5){if(U!==p||Qe!==N){if((M!==100||w!==100)&&(e.blendEquation(e.FUNC_ADD),M=100,w=100),Qe)switch(U){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Le("WebGLState: Invalid blending: ",U)}else switch(U){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",U)}S=null,x=null,A=null,_=null,y.set(0,0,0),P=0,p=U,N=Qe}}else Ce||=oe,we||=re,Je||=Me,(oe!==M||Ce!==w)&&(e.blendEquationSeparate(ct[oe],ct[Ce]),M=oe,w=Ce),(re!==S||Me!==x||we!==A||Je!==_)&&(e.blendFuncSeparate(ft[re],ft[Me],ft[we],ft[Je]),S=re,x=Me,A=we,_=Je),(ze.equals(y)===!1||Ct!==P)&&(e.blendColor(ze.r,ze.g,ze.b,Ct),y.copy(ze),P=Ct),p=U,N=!1}function mt(U,oe){U.side===2?Fe(e.CULL_FACE):he(e.CULL_FACE);let re=U.side===1;oe&&(re=!re),it(re),U.blending===1&&U.transparent===!1?at(0):at(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);let Me=U.stencilWrite;o.setTest(Me),Me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){L!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),L=U)}function St(U){U===0?Fe(e.CULL_FACE):(he(e.CULL_FACE),U!==D&&(U===1?e.cullFace(e.BACK):U===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=U}function Et(U){U!==z&&(I&&e.lineWidth(U),z=U)}function Ot(U,oe,re){U?(he(e.POLYGON_OFFSET_FILL),(R!==oe||O!==re)&&(R=oe,O=re,s.getReversed()&&(oe=-oe,re=-re),e.polygonOffset(oe,re))):Fe(e.POLYGON_OFFSET_FILL)}function C(U){U?he(e.SCISSOR_TEST):Fe(e.SCISSOR_TEST)}function b(U){U===void 0&&(U=e.TEXTURE0+H-1),X!==U&&(e.activeTexture(U),X=U)}function T(U,oe,re){re===void 0&&(re=X===null?e.TEXTURE0+H-1:X);let Me=Q[re];Me===void 0&&(Me={type:void 0,texture:void 0},Q[re]=Me),(Me.type!==U||Me.texture!==oe)&&(X!==re&&(e.activeTexture(re),X=re),e.bindTexture(U,oe||Se[U]),Me.type=U,Me.texture=oe)}function ie(){let U=Q[X];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{e.compressedTexImage2D(...arguments)}catch(U){Le("WebGLState:",U)}}function se(){try{e.compressedTexImage3D(...arguments)}catch(U){Le("WebGLState:",U)}}function q(){try{e.texSubImage2D(...arguments)}catch(U){Le("WebGLState:",U)}}function k(){try{e.texSubImage3D(...arguments)}catch(U){Le("WebGLState:",U)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(U){Le("WebGLState:",U)}}function ee(){try{e.compressedTexSubImage3D(...arguments)}catch(U){Le("WebGLState:",U)}}function xe(){try{e.texStorage2D(...arguments)}catch(U){Le("WebGLState:",U)}}function ne(){try{e.texStorage3D(...arguments)}catch(U){Le("WebGLState:",U)}}function De(){try{e.texImage2D(...arguments)}catch(U){Le("WebGLState:",U)}}function Re(){try{e.texImage3D(...arguments)}catch(U){Le("WebGLState:",U)}}function Ue(U){return u[U]===void 0?e.getParameter(U):u[U]}function Xe(U,oe){u[U]!==oe&&(e.pixelStorei(U,oe),u[U]=oe)}function qe(U){te.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function fe(U){le.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function Pe(U,oe){let re=l.get(oe);re===void 0&&(re=new WeakMap,l.set(oe,re));let Me=re.get(U);Me===void 0&&(Me=e.getUniformBlockIndex(oe,U.name),e.uniformBlockBinding(oe,Me,Me),re.set(U,Me))}function Ge(U,oe,re){let Me=l.get(oe).get(U);h[Me]!==re&&(e.bindBufferBase(e.UNIFORM_BUFFER,Me,re),h[Me]=re)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},u={},X=null,Q={},d={},h={},m=new WeakMap,g=[],v=null,f=!1,p=null,M=null,S=null,x=null,w=null,A=null,_=null,y=new Ne(0,0,0),P=0,N=!1,L=null,D=null,z=null,R=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:he,disable:Fe,bindFramebuffer:He,drawBuffers:ge,useProgram:At,setBlending:at,setMaterial:mt,setFlipSided:it,setCullFace:St,setLineWidth:Et,setPolygonOffset:Ot,setScissorTest:C,activeTexture:b,bindTexture:T,unbindTexture:ie,compressedTexImage2D:Z,compressedTexImage3D:se,texImage2D:De,texImage3D:Re,pixelStorei:Xe,getParameter:Ue,updateUBOMapping:Pe,uniformBlockBinding:Ge,texStorage2D:xe,texStorage3D:ne,texSubImage2D:q,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:ee,scissor:qe,viewport:fe,reset:Ve}}function IM(e,t,i,n,r,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,c=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return f?new OffscreenCanvas(C,b):ba("canvas")}function M(C,b,T){let ie=1,Z=Ot(C);if((Z.width>T||Z.height>T)&&(ie=T/Math.max(Z.width,Z.height)),ie<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(ie*Z.width),q=Math.floor(ie*Z.height);d===void 0&&(d=p(se,q));let k=b?p(se,q):d;return k.width=se,k.height=q,k.getContext("2d").drawImage(C,0,0,se,q),Ae("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+q+")."),k}return"data"in C&&Ae("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C}return C}function S(C){return C.generateMipmaps}function x(C){e.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(C,b,T,ie,Z,se=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q;ie&&(q=t.get("EXT_texture_norm16"),q||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=b;if(b===e.RED&&(T===e.FLOAT&&(k=e.R32F),T===e.HALF_FLOAT&&(k=e.R16F),T===e.UNSIGNED_BYTE&&(k=e.R8),T===e.UNSIGNED_SHORT&&q&&(k=q.R16_EXT),T===e.SHORT&&q&&(k=q.R16_SNORM_EXT)),b===e.RED_INTEGER&&(T===e.UNSIGNED_BYTE&&(k=e.R8UI),T===e.UNSIGNED_SHORT&&(k=e.R16UI),T===e.UNSIGNED_INT&&(k=e.R32UI),T===e.BYTE&&(k=e.R8I),T===e.SHORT&&(k=e.R16I),T===e.INT&&(k=e.R32I)),b===e.RG&&(T===e.FLOAT&&(k=e.RG32F),T===e.HALF_FLOAT&&(k=e.RG16F),T===e.UNSIGNED_BYTE&&(k=e.RG8),T===e.UNSIGNED_SHORT&&q&&(k=q.RG16_EXT),T===e.SHORT&&q&&(k=q.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(T===e.UNSIGNED_BYTE&&(k=e.RG8UI),T===e.UNSIGNED_SHORT&&(k=e.RG16UI),T===e.UNSIGNED_INT&&(k=e.RG32UI),T===e.BYTE&&(k=e.RG8I),T===e.SHORT&&(k=e.RG16I),T===e.INT&&(k=e.RG32I)),b===e.RGB_INTEGER&&(T===e.UNSIGNED_BYTE&&(k=e.RGB8UI),T===e.UNSIGNED_SHORT&&(k=e.RGB16UI),T===e.UNSIGNED_INT&&(k=e.RGB32UI),T===e.BYTE&&(k=e.RGB8I),T===e.SHORT&&(k=e.RGB16I),T===e.INT&&(k=e.RGB32I)),b===e.RGBA_INTEGER&&(T===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),T===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),T===e.UNSIGNED_INT&&(k=e.RGBA32UI),T===e.BYTE&&(k=e.RGBA8I),T===e.SHORT&&(k=e.RGBA16I),T===e.INT&&(k=e.RGBA32I)),b===e.RGB&&(T===e.UNSIGNED_SHORT&&q&&(k=q.RGB16_EXT),T===e.SHORT&&q&&(k=q.RGB16_SNORM_EXT),T===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),T===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),b===e.RGBA){let Y=se?ya:je.getTransfer(Z);T===e.FLOAT&&(k=e.RGBA32F),T===e.HALF_FLOAT&&(k=e.RGBA16F),T===e.UNSIGNED_BYTE&&(k=Y==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),T===e.UNSIGNED_SHORT&&q&&(k=q.RGBA16_EXT),T===e.SHORT&&q&&(k=q.RGBA16_SNORM_EXT),T===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),T===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function _(C,b){let T;return C?b===null||b===1014||b===1020?T=e.DEPTH24_STENCIL8:b===1015?T=e.DEPTH32F_STENCIL8:b===1012&&(T=e.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?T=e.DEPTH_COMPONENT24:b===1015?T=e.DEPTH_COMPONENT32F:b===1012&&(T=e.DEPTH_COMPONENT16),T}function y(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),v.register(C,b,b)}function N(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function L(C){z(C.target)}function D(C){R(C.target)}function z(C){C.removeEventListener("dispose",L),N(C),O(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",D),N(C),I(C)}function O(C){let b=n.get(C);if(b.__webglInit===void 0)return;let T=C.source,ie=m.get(T);if(ie){let Z=ie[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(ie).length===0&&m.delete(T)}n.remove(C)}function H(C){let b=n.get(C);e.deleteTexture(b.__webglTexture);let T=C.source,ie=m.get(T);delete ie[b.__cacheKey],s.memory.textures--}function I(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let T=C.depthTexture;if(T&&T.renderTarget===C&&z(T),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let se=0;se<b.__webglFramebuffer[Z].length;se++)e.deleteFramebuffer(b.__webglFramebuffer[Z][se]);else e.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)e.deleteFramebuffer(b.__webglFramebuffer[Z]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=C.textures;for(let Z=0,se=ie.length;Z<se;Z++){let q=n.get(ie[Z]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),s.memory.textures--),n.remove(ie[Z])}n.remove(C)}let $=0;function V(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function X(C,b){let T=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&T.__version!==C.version){let ie=C.image;if(ie===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(T,C,b);return}}else C.isExternalTexture&&(T.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,T.__webglTexture,e.TEXTURE0+b)}function Q(C,b){let T=n.get(C);C.version>0&&T.__version!==C.version?He(T,C,b):i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+b)}let _e={[pa]:e.REPEAT,[Ei]:e.CLAMP_TO_EDGE,[qs]:e.MIRRORED_REPEAT},K={[Bt]:e.NEAREST,[fv]:e.NEAREST_MIPMAP_NEAREST,[mv]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[gv]:e.LINEAR_MIPMAP_NEAREST,[fa]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(C,b){if(b.type===1015&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,_e[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,_e[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,_e[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,K[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003||b.minFilter!==1005&&b.minFilter!==1008||b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let T=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ve(C,b){let T=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L),P(b));let ie=b.source,Z=m.get(ie);Z===void 0&&(Z={},m.set(ie,Z));let se=V(b);if(se!==C.__cacheKey){Z[se]===void 0&&(Z[se]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,T=!0),Z[se].usedTimes++;let q=Z[C.__cacheKey];q!==void 0&&(Z[C.__cacheKey].usedTimes--,q.usedTimes===0&&H(b)),C.__cacheKey=se,C.__webglTexture=Z[se].texture}return T}function Se(C,b,T){return Math.floor(Math.floor(C/T)/b)}function he(C,b,T,ie){let Z=C.updateRanges;if(Z.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,T,ie,b.data);else{Z.sort((ee,xe)=>ee.start-xe.start);let se=0;for(let ee=1;ee<Z.length;ee++){let xe=Z[se],ne=Z[ee],De=xe.start+xe.count,Re=Se(ne.start,b.width,4),Ue=Se(xe.start,b.width,4);ne.start<=De+1&&Re===Ue&&Se(ne.start+ne.count-1,b.width,4)===Re?xe.count=Math.max(xe.count,ne.start+ne.count-xe.start):(++se,Z[se]=ne)}Z.length=se+1;let q=i.getParameter(e.UNPACK_ROW_LENGTH),k=i.getParameter(e.UNPACK_SKIP_PIXELS),Y=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let ee=0,xe=Z.length;ee<xe;ee++){let ne=Z[ee],De=Math.floor(ne.start/4),Re=Math.ceil(ne.count/4),Ue=De%b.width,Xe=Math.floor(De/b.width),qe=Re;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(e.UNPACK_SKIP_ROWS,Xe),i.texSubImage2D(e.TEXTURE_2D,0,Ue,Xe,qe,1,T,ie,b.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,q),i.pixelStorei(e.UNPACK_SKIP_PIXELS,k),i.pixelStorei(e.UNPACK_SKIP_ROWS,Y)}}function Fe(C,b,T){let ie=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=e.TEXTURE_3D);let Z=ve(C,b),se=b.source;i.bindTexture(ie,C.__webglTexture,e.TEXTURE0+T);let q=n.get(se);if(se.version!==q.__version||Z===!0){if(i.activeTexture(e.TEXTURE0+T),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let fe=je.getPrimaries(je.workingColorSpace),Pe=b.colorSpace===""?null:je.getPrimaries(b.colorSpace),Ge=b.colorSpace===""||fe===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}i.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let k=M(b.image,!1,r.maxTextureSize);k=Et(b,k);let Y=a.convert(b.format,b.colorSpace),ee=a.convert(b.type),xe=A(b.internalFormat,Y,ee,b.normalized,b.colorSpace,b.isVideoTexture);le(ie,b);let ne,De=b.mipmaps,Re=b.isVideoTexture!==!0,Ue=q.__version===void 0||Z===!0,Xe=se.dataReady,qe=y(b,k);if(b.isDepthTexture)xe=_(b.format===_a,b.type),Ue&&(Re?i.texStorage2D(e.TEXTURE_2D,1,xe,k.width,k.height):i.texImage2D(e.TEXTURE_2D,0,xe,k.width,k.height,0,Y,ee,null));else if(b.isDataTexture)if(De.length>0){Re&&Ue&&i.texStorage2D(e.TEXTURE_2D,qe,xe,De[0].width,De[0].height);for(let fe=0,Pe=De.length;fe<Pe;fe++)ne=De[fe],Re?Xe&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,ne.width,ne.height,Y,ee,ne.data):i.texImage2D(e.TEXTURE_2D,fe,xe,ne.width,ne.height,0,Y,ee,ne.data);b.generateMipmaps=!1}else Re?(Ue&&i.texStorage2D(e.TEXTURE_2D,qe,xe,k.width,k.height),Xe&&he(b,k,Y,ee)):i.texImage2D(e.TEXTURE_2D,0,xe,k.width,k.height,0,Y,ee,k.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,qe,xe,De[0].width,De[0].height,k.depth);for(let fe=0,Pe=De.length;fe<Pe;fe++)if(ne=De[fe],b.format!==1023)if(Y!==null)if(Re){if(Xe)if(b.layerUpdates.size>0){let Ge=hu(ne.width,ne.height,b.format,b.type);for(let Ve of b.layerUpdates){let U=ne.data.subarray(Ve*Ge/ne.data.BYTES_PER_ELEMENT,(Ve+1)*Ge/ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,Ve,ne.width,ne.height,1,Y,U)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,Y,ne.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,xe,ne.width,ne.height,k.depth,0,ne.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Xe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,Y,ee,ne.data):i.texImage3D(e.TEXTURE_2D_ARRAY,fe,xe,ne.width,ne.height,k.depth,0,Y,ee,ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Ue&&i.texStorage2D(e.TEXTURE_2D,qe,xe,De[0].width,De[0].height);for(let fe=0,Pe=De.length;fe<Pe;fe++)ne=De[fe],b.format===1023?Re?Xe&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,ne.width,ne.height,Y,ee,ne.data):i.texImage2D(e.TEXTURE_2D,fe,xe,ne.width,ne.height,0,Y,ee,ne.data):Y===null?Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Xe&&i.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,ne.width,ne.height,Y,ne.data):i.compressedTexImage2D(e.TEXTURE_2D,fe,xe,ne.width,ne.height,0,ne.data)}else if(b.isDataArrayTexture)if(Re){if(Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,qe,xe,k.width,k.height,k.depth),Xe)if(b.layerUpdates.size>0){let fe=hu(k.width,k.height,b.format,b.type);for(let Pe of b.layerUpdates){let Ge=k.data.subarray(Pe*fe/k.data.BYTES_PER_ELEMENT,(Pe+1)*fe/k.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,k.width,k.height,1,Y,ee,Ge)}b.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Y,ee,k.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,xe,k.width,k.height,k.depth,0,Y,ee,k.data);else if(b.isData3DTexture)Re?(Ue&&i.texStorage3D(e.TEXTURE_3D,qe,xe,k.width,k.height,k.depth),Xe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Y,ee,k.data)):i.texImage3D(e.TEXTURE_3D,0,xe,k.width,k.height,k.depth,0,Y,ee,k.data);else if(b.isFramebufferTexture){if(Ue)if(Re)i.texStorage2D(e.TEXTURE_2D,qe,xe,k.width,k.height);else{let fe=k.width,Pe=k.height;for(let Ge=0;Ge<qe;Ge++)i.texImage2D(e.TEXTURE_2D,Ge,xe,fe,Pe,0,Y,ee,null),fe>>=1,Pe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let fe=e.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),k.parentNode!==fe){fe.appendChild(k),u.add(b),fe.onpaint=Pe=>{let Ge=Pe.changedElements;for(let Ve of u)Ge.includes(Ve.image)&&(Ve.needsUpdate=!0)},fe.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,k);else{let Pe=e.RGBA,Ge=e.RGBA,Ve=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Pe,Ge,Ve,k)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(De.length>0){if(Re&&Ue){let fe=Ot(De[0]);i.texStorage2D(e.TEXTURE_2D,qe,xe,fe.width,fe.height)}for(let fe=0,Pe=De.length;fe<Pe;fe++)ne=De[fe],Re?Xe&&i.texSubImage2D(e.TEXTURE_2D,fe,0,0,Y,ee,ne):i.texImage2D(e.TEXTURE_2D,fe,xe,Y,ee,ne);b.generateMipmaps=!1}else if(Re){if(Ue){let fe=Ot(k);i.texStorage2D(e.TEXTURE_2D,qe,xe,fe.width,fe.height)}Xe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Y,ee,k)}else i.texImage2D(e.TEXTURE_2D,0,xe,Y,ee,k);S(b)&&b.mipmapsAutoUpdate===!0&&x(ie),q.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function He(C,b,T){if(b.image.length!==6)return;let ie=ve(C,b),Z=b.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+T);let se=n.get(Z);if(Z.version!==se.__version||ie===!0){i.activeTexture(e.TEXTURE0+T);let q=je.getPrimaries(je.workingColorSpace),k=b.colorSpace===""?null:je.getPrimaries(b.colorSpace),Y=b.colorSpace===""||q===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ee=b.isCompressedTexture||b.image[0].isCompressedTexture,xe=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let U=0;U<6;U++)!ee&&!xe?ne[U]=M(b.image[U],!0,r.maxCubemapSize):ne[U]=xe?b.image[U].image:b.image[U],ne[U]=Et(b,ne[U]);let De=ne[0],Re=a.convert(b.format,b.colorSpace),Ue=a.convert(b.type),Xe=A(b.internalFormat,Re,Ue,b.normalized,b.colorSpace),qe=b.isVideoTexture!==!0,fe=se.__version===void 0||ie===!0,Pe=Z.dataReady,Ge=y(b,De);le(e.TEXTURE_CUBE_MAP,b);let Ve;if(b.isDepthTexture){if(Xe=_(b.format===_a,b.type),fe)if(qe)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Xe,De.width,De.height);else for(let U=0;U<6;U++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Xe,De.width,De.height,0,Re,Ue,null)}else if(ee){qe&&fe&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,Xe,De.width,De.height);for(let U=0;U<6;U++){Ve=ne[U].mipmaps;for(let oe=0;oe<Ve.length;oe++){let re=Ve[oe];b.format===1023?qe?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe,0,0,re.width,re.height,Re,Ue,re.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe,Xe,re.width,re.height,0,Re,Ue,re.data):Re===null?Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Pe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe,0,0,re.width,re.height,Re,re.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe,Xe,re.width,re.height,0,re.data)}}}else{if(Ve=b.mipmaps,qe&&fe){Ve.length>0&&Ge++;let U=Ot(ne[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,Xe,U.width,U.height)}for(let U=0;U<6;U++)if(xe){qe?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,ne[U].width,ne[U].height,Re,Ue,ne[U].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Xe,ne[U].width,ne[U].height,0,Re,Ue,ne[U].data);for(let oe=0;oe<Ve.length;oe++){let re=Ve[oe].image[U].image;qe?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe+1,0,0,re.width,re.height,Re,Ue,re.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe+1,Xe,re.width,re.height,0,Re,Ue,re.data)}}else{qe?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Re,Ue,ne[U]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Xe,Re,Ue,ne[U]);for(let oe=0;oe<Ve.length;oe++){let re=Ve[oe];qe?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe+1,0,0,Re,Ue,re.image[U]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+U,oe+1,Xe,Re,Ue,re.image[U])}}}S(b)&&b.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),se.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ge(C,b,T,ie,Z,se){let q=a.convert(T.format,T.colorSpace),k=a.convert(T.type),Y=A(T.internalFormat,q,k,T.normalized,T.colorSpace),ee=n.get(b),xe=n.get(T);if(xe.__renderTarget=b,!ee.__hasExternalTextures){let ne=Math.max(1,b.width>>se),De=Math.max(1,b.height>>se);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?i.texImage3D(Z,se,Y,ne,De,b.depth,0,q,k,null):i.texImage2D(Z,se,Y,ne,De,0,q,k,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),it(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,Z,xe.__webglTexture,0,mt(b)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ie,Z,xe.__webglTexture,se),i.bindFramebuffer(e.FRAMEBUFFER,null)}function At(C,b,T){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let ie=b.depthTexture,Z=ie&&ie.isDepthTexture?ie.type:null,se=_(b.stencilBuffer,Z),q=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;it(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(b),se,b.width,b.height):T?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(b),se,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,se,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,C)}else{let ie=b.textures;for(let Z=0;Z<ie.length;Z++){let se=ie[Z],q=a.convert(se.format,se.colorSpace),k=a.convert(se.type),Y=A(se.internalFormat,q,k,se.normalized,se.colorSpace);it(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(b),Y,b.width,b.height):T?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(b),Y,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Y,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ct(C,b,T){let ie=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(b.depthTexture);Z.__renderTarget=b;let se=ie?b.depthTexture.image[0]:b.depthTexture.image;Z.__webglTexture&&se.width===b.width&&se.height===b.height||(se.width=b.width,se.height=b.height,b.depthTexture.needsUpdate=!0),ie?Q(b.depthTexture,0):X(b.depthTexture,0);let q=Z.__webglTexture,k=mt(b),Y=ie?e.TEXTURE_CUBE_MAP_POSITIVE_X+T:e.TEXTURE_2D,ee=b.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===1026)it(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Y,q,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Y,q,0);else if(b.depthTexture.format===1027)it(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Y,q,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Y,q,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(C){let b=n.get(C),T=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",Z)};ie.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=ie}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(T)for(let ie=0;ie<6;ie++)ct(b.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?ct(b.__webglFramebuffer[0],C,0):ct(b.__webglFramebuffer,C,0);else if(T){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=e.createRenderbuffer(),At(b.__webglDepthbuffer[ie],C,!1);else{let Z=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[ie];e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),At(b.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Z)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let at=[];function mt(C){return Math.min(r.maxSamples,C.samples)}function it(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(C){let b=s.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function Et(C,b){let T=C.colorSpace,ie=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||T!=="srgb-linear"&&T!==""&&(je.getTransfer(T)==="srgb"?(ie!==1023||Z!==1009)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",T)),b}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=function(){let C=$;return C>=r.maxTextures&&Ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,C},this.resetTextureUnits=function(){$=0},this.getTextureUnits=function(){return $},this.setTextureUnits=function(C){$=C},this.setTexture2D=X,this.setTexture2DArray=function(C,b){let T=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&T.__version!==C.version?Fe(T,C,b):(C.isExternalTexture&&(T.__webglTexture=C.sourceTexture?C.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,T.__webglTexture,e.TEXTURE0+b))},this.setTexture3D=function(C,b){let T=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&T.__version!==C.version?Fe(T,C,b):i.bindTexture(e.TEXTURE_3D,T.__webglTexture,e.TEXTURE0+b)},this.setTextureCube=Q,this.rebindTextures=function(C,b,T){let ie=n.get(C);b!==void 0&&ge(ie.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),T!==void 0&&ft(C)},this.setupRenderTarget=function(C){let b=C.texture,T=n.get(C),ie=n.get(b);C.addEventListener("dispose",D),P(C);let Z=C.textures,se=C.isWebGLCubeRenderTarget===!0,q=Z.length>1;if(q||(ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture()),ie.__version=b.version,s.memory.textures++),se){T.__webglFramebuffer=[];for(let k=0;k<6;k++)if(b.mipmaps.length>0){T.__webglFramebuffer[k]=[];for(let Y=0;Y<b.mipmaps.length;Y++)T.__webglFramebuffer[k][Y]=e.createFramebuffer()}else T.__webglFramebuffer[k]=e.createFramebuffer()}else{if(b.mipmaps.length>0){T.__webglFramebuffer=[];for(let k=0;k<b.mipmaps.length;k++)T.__webglFramebuffer[k]=e.createFramebuffer()}else T.__webglFramebuffer=e.createFramebuffer();if(q)for(let k=0,Y=Z.length;k<Y;k++){let ee=n.get(Z[k]);ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&it(C)===!1){T.__webglMultisampledFramebuffer=e.createFramebuffer(),T.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let k=0;k<Z.length;k++){let Y=Z[k];T.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,T.__webglColorRenderbuffer[k]);let ee=a.convert(Y.format,Y.colorSpace),xe=a.convert(Y.type),ne=A(Y.internalFormat,ee,xe,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),De=mt(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,ne,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,T.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(T.__webglDepthRenderbuffer=e.createRenderbuffer(),At(T.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(se){i.bindTexture(e.TEXTURE_CUBE_MAP,ie.__webglTexture),le(e.TEXTURE_CUBE_MAP,b);for(let k=0;k<6;k++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)ge(T.__webglFramebuffer[k][Y],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,Y);else ge(T.__webglFramebuffer[k],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);S(b)?x(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}else if(q){for(let k=0,Y=Z.length;k<Y;k++){let ee=Z[k],xe=n.get(ee),ne=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ne,xe.__webglTexture),le(ne,ee),ge(T.__webglFramebuffer,C,ee,e.COLOR_ATTACHMENT0+k,ne,0),S(ee)&&x(ne)}i.unbindTexture()}else{let k=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(k,ie.__webglTexture),le(k,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)ge(T.__webglFramebuffer[Y],C,b,e.COLOR_ATTACHMENT0,k,Y);else ge(T.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,k,0);S(b)?x(k):b.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&ft(C)},this.updateRenderTargetMipmap=function(C){let b=C.textures;for(let T=0,ie=b.length;T<ie;T++){let Z=b[T];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let se=w(C),q=n.get(Z).__webglTexture;i.bindTexture(se,q),x(se),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(it(C)===!1){let b=C.textures,T=C.width,ie=C.height,Z=e.COLOR_BUFFER_BIT,se=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=n.get(C),k=b.length>1;if(k)for(let Y=0;Y<b.length;Y++)i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,q.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let Y=0;Y<b.length;Y++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,q.__webglColorRenderbuffer[Y]);let ee=n.get(b[Y]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,T,ie,0,0,T,ie,Z,e.NEAREST),h===!0&&(at.length=0,at.push(e.COLOR_ATTACHMENT0+Y),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&at.push(se),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,at))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let Y=0;Y<b.length;Y++){i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,q.__webglColorRenderbuffer[Y]);let ee=n.get(b[Y]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,q.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.TEXTURE_2D,ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&h){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=it,this.dispose=function(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):z(b))}g.clear(),u.clear()}}function UM(e,t){function i(n,r=""){let a,s=je.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(s==="srgb")if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===36196||n===37492)return s==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return a.COMPRESSED_R11_EAC;if(n===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return a.COMPRESSED_RG11_EAC;if(n===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===37808)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===36492)return s==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:i}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,zM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:OM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kM=class extends Gi{constructor(e,t){super();let i=this,n=null,r=1,a=null,s="local-floor",o=1,h=null,l=null,c=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",v=new zM,f={},p=t.getContextAttributes(),M=null,S=null,x=[],w=[],A=new Ie,_=null,y=null,P=new ni;P.viewport=new _t;let N=new ni;N.viewport=new _t;let L=[P,N],D=new xy,z=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=x[K];return te===void 0&&(te=new co,x[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=x[K];return te===void 0&&(te=new co,x[K]=te),te.getGripSpace()},this.getHand=function(K){let te=x[K];return te===void 0&&(te=new co,x[K]=te),te.getHandSpace()};function O(K){let te=w.indexOf(K.inputSource);if(te===-1)return;let le=x[te];le!==void 0&&(le.update(K.inputSource,K.frame,h||a),le.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",I);for(let K=0;K<x.length;K++){let te=w[K];te!==null&&(w[K]=null,x[K].disconnect(te))}z=null,R=null,v.reset();for(let K in f)delete f[K];if(e.setRenderTarget(M),d=null,u=null,c=null,n=null,S=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,i.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return u===null?d:u},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(n,t)),c},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(M=e.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",H),n.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,le=null,ve=null;p.depth&&(ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?_a:yr,le=p.stencil?Ys:an);let Se={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};c=this.getBinding(),u=c.createProjectionLayer(Se),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new gi(u.textureWidth,u.textureHeight,{format:ga,type:Bi,depthTexture:new jn(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,t,te),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new gi(d.framebufferWidth,d.framebufferHeight,{format:ga,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await n.requestReferenceSpace(s),_e.setContext(n),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(K){for(let te=0;te<K.removed.length;te++){let le=K.removed[te],ve=w.indexOf(le);ve>=0&&(w[ve]=null,x[ve].disconnect(le))}for(let te=0;te<K.added.length;te++){let le=K.added[te],ve=w.indexOf(le);if(ve===-1){for(let he=0;he<x.length;he++)if(he>=w.length){w.push(le),ve=he;break}else if(w[he]===null){w[he]=le,ve=he;break}if(ve===-1)break}let Se=x[ve];Se&&Se.connect(le)}}function $(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let te=K.near,le=K.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(le=v.depthFar)),D.near=N.near=P.near=te,D.far=N.far=P.far=le,(z!==D.near||R!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,R=D.far),D.layers.mask=K.layers.mask|6,P.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let ve=K.parent,Se=D.cameras;$(D,ve);for(let he=0;he<Se.length;he++)$(Se[he],ve);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),y===null&&K.isPerspectiveCamera&&(y={camera:K,fov:K.fov,zoom:K.zoom}),V(K,D,ve)};function V(K,te,le){le===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(le.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=br*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(u!==null||d!==null)return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(K){return f[K]};let X=null;function Q(K,te){if(l=te.getViewerPose(h||a),m=te,l!==null){let le=l.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ve=!1;le.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let he=0;he<le.length;he++){let Fe=le[he],He=null;if(d!==null)He=d.getViewport(Fe);else{let At=c.getViewSubImage(u,Fe);He=At.viewport,he===0&&(e.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(S))}let ge=L[he];ge===void 0&&(ge=new ni,ge.layers.enable(he),ge.viewport=new _t,L[he]=ge),ge.matrix.fromArray(Fe.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Fe.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(He.x,He.y,He.width,He.height),he===0&&(D.matrix.copy(ge.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(ge)}let Se=n.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){c=i.getBinding();let he=c.getDepthInformation(le[0]);he&&he.isValid&&he.texture&&v.init(he,n.renderState)}if(Se&&Se.includes("camera-access")&&g){e.state.unbindTexture(),c=i.getBinding();for(let he=0;he<le.length;he++){let Fe=le[he].camera;if(Fe){let He=f[Fe];He||(He=new Xc,f[Fe]=He);let ge=c.getCameraImage(Fe);He.sourceTexture=ge}}}}for(let le=0;le<x.length;le++){let ve=w[le],Se=x[le];ve!==null&&Se!==void 0&&Se.update(ve,te,h||a)}X&&X(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let _e=new cu;_e.setAnimationLoop(Q),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},BM=new vt,Gu=new Oe;Gu.set(-1,0,0,0,1,0,0,0,1);function HM(e,t){function i(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Zc(e)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,M,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(f,p):p.isMeshLambertMaterial?(a(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(f,p),u(f,p)):p.isMeshPhongMaterial?(a(f,p),c(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,x)):p.isMeshMatcapMaterial?(a(f,p),g(f,p)):p.isMeshDepthMaterial?a(f,p):p.isMeshDistanceMaterial?(a(f,p),v(f,p)):p.isMeshNormalMaterial?a(f,p):p.isLineBasicMaterial?(s(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?h(f,p,M,S):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,i(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===1&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,i(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===1&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,i(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,i(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=t.get(p),S=M.envMap,x=M.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Gu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,f.aoMapTransform))}function s(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function h(f,p,M,S){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=S*.5,p.map&&(f.map.value=p.map,i(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let M=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function GM(e,t,i,n){let r={},a={};function s(M,S){let x=S.program;n.uniformBlockBinding(M,x,r[M.id])}function o(M,S){let x=r[M.id];x===void 0&&(g(M),x=h(M),r[M.id]=x,M.addEventListener("dispose",f));let w=S.program;n.updateUBOMapping(M,w);let A=t.render.frame;a[M.id]!==A&&(l(M),a[M.id]=A)}function h(M){let S=e.createBuffer(),x=M.__size,w=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,w),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function l(M){let S=r[M.id],x=M.uniforms,w=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,_=x.length;A<_;A++){let y=x[A];if(Array.isArray(y))for(let P=0,N=y.length;P<N;P++)c(y[P],A,P,w);else c(y,A,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(M,S,x,w){if(d(M,S,x,w)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){let N=_[P],L=v(N,!0);u(N,M.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function u(M,S,x){typeof M=="number"||typeof M=="boolean"?S[x]=M:M.isMatrix3?(S[x]=M.elements[0],S[x+1]=M.elements[1],S[x+2]=M.elements[2],S[x+3]=0,S[x+4]=M.elements[3],S[x+5]=M.elements[4],S[x+6]=M.elements[5],S[x+7]=0,S[x+8]=M.elements[6],S[x+9]=M.elements[7],S[x+10]=M.elements[8],S[x+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-x),x):M.toArray(S,x)}function d(M,S,x,w){let A=M.value,_=S+"_"+x;if(Array.isArray(A)){w[_]===void 0&&(w[_]=[]);let y=w[_],P=!1;for(let N=0;N<A.length;N++)m(A[N],y,N)===!0&&(P=!0);return P}return m(A,w,_)}function m(M,S,x){if(S[x]===void 0)return S[x]=typeof M=="number"||typeof M=="boolean"?M:ArrayBuffer.isView(M)?M.slice():M.clone(),!0;{let w=S[x];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return S[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let S=M.uniforms,x=0;for(let A=0,_=S.length;A<_;A++){let y=Array.isArray(S[A])?S[A]:[S[A]];for(let P=0,N=y.length;P<N;P++){let L=y[P],D=Array.isArray(L.value)?L.value:[L.value],z=Array.isArray(S[A])||Array.isArray(L.value),R=x;for(let O=0,H=D.length;O<H;O++){let I=v(D[O],z),$=x%16,V=$%I.boundary,X=$+V;x+=V,X!==0&&16-X<I.storage&&(x+=16-X),O===0&&(R=x),x+=I.storage}L.__data=new(L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array)((x-R)/Float32Array.BYTES_PER_ELEMENT),L.__offset=R}}let w=x%16;return w>0&&(x+=16-w),M.__size=x,M.__cache={},this}function v(M,S){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(M){let S=M.target;S.removeEventListener("dispose",f),e.deleteBuffer(r[S.id]),delete r[S.id],delete a[S.id]}function p(){for(let M in r)e.deleteBuffer(r[M]);r={},a={}}return{bind:s,update:o,dispose:p}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function WM(){return yi===null&&(yi=new qx(VM,16,16,va,Hi),yi.name="DFG_LUT",yi.minFilter=ai,yi.magFilter=ai,yi.wrapS=Ei,yi.wrapT=Ei,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Vu=class{constructor(e={}){let{canvas:t=ux(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=d,v=new Set([hc,lc,oc]),f=new Set([Bi,an,rc,Ys,ac,sc]),p=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},x=null,w=null,A=[],_=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,L=null,D=null,z=null,R=null;this._outputColorSpace=Ht;let O=0,H=0,I=null,$=-1,V=null,X=new _t,Q=new _t,_e=null,K=new Ne(0),te=0,le=t.width,ve=t.height,Se=1,he=null,Fe=null,He=new _t(0,0,le,ve),ge=new _t(0,0,le,ve),At=!1,ct=new Pr,ft=new Kx,at=!1,mt=!1,it=new vt,St=new B,Et=new _t,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},C=!1;function b(){return I===null?Se:1}let T=i;function ie(E,F){return t.getContext(E,F)}let Z,se,q,k,Y,ee,xe,ne,De,Re,Ue,Xe,qe,fe,Pe,Ge,Ve,U,oe,re,Me,Ce,we;try{let E={alpha:!0,depth:n,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Lt,!1),T===null){let F="webgl2";if(T=ie(F,E),T===null)throw ie(F)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Lt,!1),Le("WebGLRenderer: "+E.message),E}function Je(){Z=new Zy(T),Z.init(),Me=new UM(T,Z),se=new Fy(T,Z,e,Me),q=new DM(T,Z),se.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),D=T.createFramebuffer(),z=T.createFramebuffer(),R=T.createFramebuffer(),k=new Ky(T),Y=new xM,ee=new IM(T,Z,q,Y,se,Me,k),xe=new $y(P),ne=new Ny(T),Ce=new Uy(T,ne),De=new qy(T,ne,k,Ce),Re=new Qy(T,De,ne,Ce,k),U=new Jy(T,se,ee),Pe=new zy(Y),Ue=new vM(P,xe,Z,se,Ce,Pe),Xe=new HM(P,Y),qe=new MM,fe=new AM(Z),Ve=new Iy(P,xe,q,Re,m,o),Ge=new NM(P,Re,se),we=new GM(T,k,se,q),oe=new Oy(T,Z,k),re=new Yy(T,Z,k),k.programs=Ue.programs,P.capabilities=se,P.extensions=Z,P.properties=Y,P.renderLists=qe,P.shadowMap=Ge,P.state=q,P.info=k}g!==1009&&(y=new t1(g,t.width,t.height,s,n,r));let ze=new kM(P,T);this.xr=ze,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let E=Z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(E){E!==void 0&&(Se=E,this.setSize(le,ve,!1))},this.getSize=function(E){return E.set(le,ve)},this.setSize=function(E,F,j=!0){ze.isPresenting?Ae("WebGLRenderer: Can't change size while VR device is presenting."):(le=E,ve=F,t.width=Math.floor(E*Se),t.height=Math.floor(F*Se),j===!0&&(t.style.width=E+"px",t.style.height=F+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,E,F))},this.getDrawingBufferSize=function(E){return E.set(le*Se,ve*Se).floor()},this.setDrawingBufferSize=function(E,F,j){le=E,ve=F,Se=j,t.width=Math.floor(E*j),t.height=Math.floor(F*j),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(g===1009)Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(E||[])}},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(He)},this.setViewport=function(E,F,j,W){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,F,j,W),q.viewport(X.copy(He).multiplyScalar(b()).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,F,j,W){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,F,j,W),q.scissor(Q.copy(ge).multiplyScalar(b()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(E){q.setScissorTest(At=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){Fe=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,j=!0){let W=0;if(E){let G=!1;if(I!==null){let ae=I.texture.format;G=v.has(ae)}if(G){let ae=I.texture.type,ue=f.has(ae),ce=Ve.getClearColor(),pe=Ve.getClearAlpha(),Ee=ce.r,We=ce.g,$e=ce.b;ue?(p[0]=Ee,p[1]=We,p[2]=$e,p[3]=pe,T.clearBufferuiv(T.COLOR,0,p)):(M[0]=Ee,M[1]=We,M[2]=$e,M[3]=pe,T.clearBufferiv(T.COLOR,0,M))}else W|=T.COLOR_BUFFER_BIT}F&&(W|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&T.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Lt,!1),Ve.dispose(),qe.dispose(),fe.dispose(),ee.dispose(),Y.dispose(),xe.dispose(),Re.dispose(),De.dispose(),Ce.dispose(),we.dispose(),Ue.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",ko),ze.removeEventListener("sessionend",Bo),qi.stop()};function Ct(E){E.preventDefault(),mc("WebGLRenderer: Context Lost."),N=!0}function Qe(){mc("WebGLRenderer: Context Restored."),N=!1;let E=k.autoReset,F=Ge.enabled,j=Ge.autoUpdate,W=Ge.needsUpdate,G=Ge.type;Je(),k.autoReset=E,Ge.enabled=F,Ge.autoUpdate=j,Ge.needsUpdate=W,Ge.type=G}function Lt(E){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let F=E.target;F.removeEventListener("dispose",wt),Fr(F)}function Fr(E){ld(E),Y.remove(E)}function ld(E){let F=Y.get(E).programs;F!==void 0&&(F.forEach(function(j){Ue.releaseProgram(j)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,j,W,G,ae){F===null&&(F=Ot);let ue=G.isMesh&&G.matrixWorld.determinantAffine()<0,ce=ud(E,F,j,W,G);q.setMaterial(W,ue);let pe=j.index,Ee=1;if(W.wireframe===!0){if(pe=De.getWireframeAttribute(j),pe===void 0)return;Ee=2}let We=j.drawRange,$e=j.attributes.position,me=We.start*Ee,et=(We.start+We.count)*Ee;ae!==null&&(me=Math.max(me,ae.start*Ee),et=Math.min(et,(ae.start+ae.count)*Ee)),pe===null?$e!=null&&(me=Math.max(me,0),et=Math.min(et,$e.count)):(me=Math.max(me,0),et=Math.min(et,pe.count));let gt=et-me;if(gt<0||gt===1/0)return;Ce.setup(G,W,ce,j,pe);let st,Ye=oe;if(pe!==null&&(st=ne.get(pe),Ye=re,Ye.setIndex(st)),G.isMesh)W.wireframe===!0?(q.setLineWidth(W.wireframeLinewidth*b()),Ye.setMode(T.LINES)):Ye.setMode(T.TRIANGLES);else if(G.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),q.setLineWidth(Nt*b()),G.isLineSegments?Ye.setMode(T.LINES):G.isLineLoop?Ye.setMode(T.LINE_LOOP):Ye.setMode(T.LINE_STRIP)}else G.isPoints?Ye.setMode(T.POINTS):G.isSprite&&Ye.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))Ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Nt=G._multiDrawStarts,ye=G._multiDrawCounts,Zt=G._multiDrawCount,ci=pe?ne.get(pe).bytesPerElement:1,Yi=Y.get(W).currentProgram.getUniforms();for(let Dt=0;Dt<Zt;Dt++)Yi.setValue(T,"_gl_DrawID",Dt),Ye.render(Nt[Dt]/ci,ye[Dt])}else if(G.isInstancedMesh)Ye.renderInstances(me,gt,G.count);else if(j.isInstancedBufferGeometry){let Nt=j._maxInstanceCount===void 0?1/0:j._maxInstanceCount,ye=Math.min(j.instanceCount,Nt);Ye.renderInstances(me,gt,ye)}else Ye.render(me,gt)};function zo(E,F,j,W){L!==null&&E.isNodeMaterial&&L.setObject(W,E),at===!0&&Pe.setState(E,j,!1),E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,er(E,F,W),E.side=0,E.needsUpdate=!0,er(E,F,W),E.side=2):er(E,F,W)}this.compile=function(E,F,j=null){j===null&&(j=E),L!==null&&L.renderStart(E,F,j),w=fe.get(j),w.init(F),_.push(w),j.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==j&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),mt=this.localClippingEnabled,at=Pe.init(this.clippingPlanes,mt),at===!0&&Pe.setGlobalState(this.clippingPlanes,F),L!==null&&Ge.render(w.state.shadowsArray,j,F);let W=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ae=G.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){let ce=ae[ue];zo(ce,j,F,G),W.add(ce)}else zo(ae,j,F,G),W.add(ae)}),w=_.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(E,F,j=null){let W=this.compile(E,F,j);return new Promise(G=>{function ae(){W.forEach(function(ue){let ce=Y.get(ue).currentProgram;(ce===void 0||ce.isReady())&&W.delete(ue)}),W.size===0?G(E):setTimeout(ae,10)}Z.get("KHR_parallel_shader_compile")===null?setTimeout(ae,10):ae()})};let ts=null;function hd(E){ts&&ts(E)}function ko(){qi.stop()}function Bo(){qi.start()}let qi=new cu;qi.setAnimationLoop(hd),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(E){ts=E,ze.setAnimationLoop(E),E===null?qi.stop():qi.start()},ze.addEventListener("sessionstart",ko),ze.addEventListener("sessionend",Bo),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(E,F);let j=ze.enabled===!0&&ze.isPresenting===!0,W=y!==null&&(I===null||j)&&y.begin(P,I);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(F),F=ze.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,F,I),w=fe.get(E,_.length),w.init(F),w.state.textureUnits=ee.getTextureUnits(),_.push(w),it.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ft.setFromArrayCamera(F):ct.setFromProjectionMatrix(it,sn,F.reversedDepth),mt=this.localClippingEnabled,at=Pe.init(this.clippingPlanes,mt),x=qe.get(E,A.length),x.init(),A.push(x),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){let ae=P.xr.getDepthSensingMesh();ae!==null&&is(ae,F,-1/0,P.sortObjects)}is(E,F,0,P.sortObjects),x.finish(),L!==null&&L.updateLights(w.state.lightsArray),P.sortObjects===!0&&x.sort(he,Fe),C=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,C&&Ve.addToRenderList(x,E),this.info.autoReset===!0&&this.info.reset(),at===!0&&Pe.beginShadows();let G=w.state.shadowsArray;if(Ge.render(G,E,F),at===!0&&Pe.endShadows(),(W&&y.hasRenderPass())===!1){let ae=x.opaque,ue=x.transmissive;if(w.setupLights(),F.isArrayCamera){let ce=F.cameras;if(ue.length>0)for(let pe=0,Ee=ce.length;pe<Ee;pe++)Go(ae,ue,E,ce[pe]);C&&Ve.render(E);for(let pe=0,Ee=ce.length;pe<Ee;pe++){let We=ce[pe];Ho(x,E,We,We.viewport)}}else ue.length>0&&Go(ae,ue,E,F),C&&Ve.render(E),Ho(x,E,F)}I!==null&&H===0&&(ee.updateMultisampleRenderTarget(I),ee.updateRenderTargetMipmap(I)),W&&y.end(P),E.isScene===!0&&E.onAfterRender(P,E,F),Ce.resetDefaultState(),$=-1,V=null,_.pop(),_.length>0?(w=_[_.length-1],ee.setTextureUnits(w.state.textureUnits),at===!0&&Pe.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,A.pop(),x=A.length>0?A[A.length-1]:null,L!==null&&L.renderEnd()};function is(E,F,j,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ae=F.isArrayCamera?ft:ct;if(!E.frustumCulled||E.intersectsFrustum(ae)){W&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(it);let ue=Re.update(E),ce=E.material;ce.visible&&x.push(E,ue,ce,j,Et.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let ae=F.isArrayCamera?ft:ct;if(!E.frustumCulled||E.intersectsFrustum(ae)){let ue=Re.update(E),ce=E.material;if(W&&(E.boundingSphere===void 0?(ue.boundingSphere===null&&ue.computeBoundingSphere(),Et.copy(ue.boundingSphere.center)):(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(it)),Array.isArray(ce)){let pe=ue.groups;for(let Ee=0,We=pe.length;Ee<We;Ee++){let $e=pe[Ee],me=ce[$e.materialIndex];me&&me.visible&&x.push(E,ue,me,j,Et.z,$e,F)}}else ce.visible&&x.push(E,ue,ce,j,Et.z,null,F)}}}let G=E.children;for(let ae=0,ue=G.length;ae<ue;ae++)is(G[ae],F,j,W)}function Ho(E,F,j,W){let{opaque:G,transmissive:ae,transparent:ue}=E;w.setupLightsView(j),at===!0&&Pe.setGlobalState(P.clippingPlanes,j),W&&q.viewport(X.copy(W)),G.length>0&&zr(G,F,j),ae.length>0&&zr(ae,F,j),ue.length>0&&zr(ue,F,j),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Go(E,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let $e=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new gi(1,1,{generateMipmaps:!0,type:$e?Hi:Bi,minFilter:fa,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let G=w.state.transmissionRenderTarget[W.id],ae=W.viewport||X;G.setSize(ae.z*P.transmissionResolutionScale,ae.w*P.transmissionResolutionScale);let ue=P.getRenderTarget(),ce=P.getActiveCubeFace(),pe=P.getActiveMipmapLevel();P.setRenderTarget(G),P.getClearColor(K),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),C&&Ve.render(j);let Ee=P.toneMapping;P.toneMapping=0;let We=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),at===!0&&Pe.setGlobalState(P.clippingPlanes,W),zr(E,j,W),ee.updateMultisampleRenderTarget(G),ee.updateRenderTargetMipmap(G),Z.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let me=0,et=F.length;me<et;me++){let{object:gt,geometry:st,material:Ye,group:Nt}=F[me];if(Ye.side===2&&gt.layers.test(W.layers)){let ye=Ye.side;Ye.side=1,Ye.needsUpdate=!0,Vo(gt,j,W,st,Ye,Nt),Ye.side=ye,Ye.needsUpdate=!0,$e=!0}}$e===!0&&(ee.updateMultisampleRenderTarget(G),ee.updateRenderTargetMipmap(G))}P.setRenderTarget(ue,ce,pe),P.setClearColor(K,te),We!==void 0&&(W.viewport=We),P.toneMapping=Ee}function zr(E,F,j){let W=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ae=E.length;G<ae;G++){let ue=E[G],{object:ce,geometry:pe,group:Ee}=ue,We=ue.material;We.allowOverride===!0&&W!==null&&(We=W),ce.layers.test(j.layers)&&Vo(ce,F,j,pe,We,Ee)}}function Vo(E,F,j,W,G,ae){L!==null&&G.isNodeMaterial&&L.setObject(E,G),E.onBeforeRender(P,F,j,W,G,ae),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(P,F,j,W,E,ae),G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=1,G.needsUpdate=!0,P.renderBufferDirect(j,F,W,G,E,ae),G.side=0,G.needsUpdate=!0,P.renderBufferDirect(j,F,W,G,E,ae),G.side=2):P.renderBufferDirect(j,F,W,G,E,ae),E.onAfterRender(P,F,j,W,G,ae)}function Wo(E){let F=0;for(let j of E)j.texture!==null&&F++;return F}function er(E,F,j){F.isScene!==!0&&(F=Ot);let W=Y.get(E),G=w.state.lights,ae=w.state.shadowsArray,ue=G.state.version,ce=Ue.getParameters(E,G.state,ae,F,j,w.state.lightProbeGridArray),pe=Ue.getProgramCacheKey(ce),Ee=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=xe.get(E.envMap||W.environment,We),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",wt),Ee=new Map,W.programs=Ee,W.programVariants=new Map);let $e=Ee.get(pe);if($e!==void 0){if(W.currentProgram===$e&&W.lightsStateVersion===ue)return Xo(E,ce),$e}else ce.uniforms=Ue.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,j,ce),E.onBeforeCompile(ce,P),$e=Ue.acquireProgram(ce,pe),Ee.set(pe,$e),W.uniforms=ce.uniforms;let me=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(me.clippingPlanes=Pe.uniform),Xo(E,ce),W.needsLights=pd(E),W.lightsStateVersion=ue,W.needsLights&&(me.ambientLightColor.value=G.state.ambient,me.lightProbe.value=G.state.probe,me.sunLights.value=G.state.sun,me.sunLightShadows.value=G.state.sunShadow,me.directionalLights.value=G.state.directional,me.directionalLightShadows.value=G.state.directionalShadow,me.spotLights.value=G.state.spot,me.spotLightShadows.value=G.state.spotShadow,me.rectAreaLights.value=G.state.rectArea,me.ltc_1.value=G.state.rectAreaLTC1,me.ltc_2.value=G.state.rectAreaLTC2,me.pointLights.value=G.state.point,me.pointLightShadows.value=G.state.pointShadow,me.hemisphereLights.value=G.state.hemi,me.sunShadowMatrix.value=G.state.sunShadowMatrix,me.sunShadowCascade.value=G.state.sunShadowCascade,me.directionalShadowMatrix.value=G.state.directionalShadowMatrix,me.spotLightMatrix.value=G.state.spotLightMatrix,me.spotLightMap.value=G.state.spotLightMap,me.pointShadowMatrix.value=G.state.pointShadowMatrix),W.numLightProbeGrids=Wo(w.state.lightProbeGridArray),W.currentProgram=$e,W.uniformsList=null,$e}function cd(E,F,j,W,G){let ae=Y.get(E),ue=ae.currentProgram.id+","+W+","+G,ce=ae.programVariants.get(ue);return ce===void 0?(ce=er(E,F,j),ae.programVariants.set(ue,ce)):(ae.currentProgram=ce,ae.uniformsList=null,ae.outputColorSpace=W,ae.toneMapping=G),ce}function jo(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Za.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Xo(E,F){let j=Y.get(E);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function ud(E,F,j,W,G){F.isScene!==!0&&(F=Ot),ee.resetTextureUnits();let ae=F.fog,ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,ce=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:je.workingColorSpace,pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ee=xe.get(W.envMap||ue,pe),We=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),me=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,gt=!!j.morphAttributes.color,st=0;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(st=P.toneMapping);let Ye=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Nt=Ye===void 0?0:Ye.length,ye=Y.get(W),Zt=w.state.lights;if(at===!0&&(mt===!0||E!==V)){let ot=E===V&&W.id===$;Pe.setState(W,E,ot)}let ci=!1,Yi=!1;W.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Zt.state.version||G.isBatchedMesh&&ye.batching===!1||!G.isBatchedMesh&&ye.batching===!0||G.isBatchedMesh&&ye.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ye.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ye.instancing===!1||!G.isInstancedMesh&&ye.instancing===!0||G.isSkinnedMesh&&ye.skinning===!1||!G.isSkinnedMesh&&ye.skinning===!0||G.isInstancedMesh&&ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ye.instancingMorph===!1&&G.morphTexture!==null?ci=!0:ye.envMap===Ee?W.fog===!0&&ye.fog!==ae||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Pe.numPlanes||ye.numIntersection!==Pe.numIntersection)?ci=!0:ye.vertexAlphas===We&&ye.vertexTangents===$e&&ye.morphTargets===me&&ye.morphNormals===et&&ye.morphColors===gt&&ye.morphTargetsCount===Nt&&ye.numLightProbeGrids===Wo(w.state.lightProbeGridArray)?(ye.outputColorSpace!==ce||ye.toneMapping!==st)&&(Yi=!0):ci=!0:ci=!0:(ci=!0,ye.__version=W.version);let Dt=ye.currentProgram;(ci===!0||Yi===!0)&&(Dt=Yi===!0?cd(W,F,G,ce,st):er(W,F,G),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Dt,ye));let kr=!1,Di=!1,Ki=!1,Ze=Dt.getUniforms(),Rt=ye.uniforms;if(q.useProgram(Dt.program)&&(kr=!0,Di=!0,Ki=!0),W.id!==$&&($=W.id,Di=!0),kr||V!==E){q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ze.setValue(T,"projectionMatrix",E.projectionMatrix),Ze.setValue(T,"viewMatrix",E.matrixWorldInverse);let ot=Ze.map.cameraPosition;ot!==void 0&&ot.setValue(T,St.setFromMatrixPosition(E.matrixWorld)),se.logarithmicDepthBuffer&&Ze.setValue(T,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ze.setValue(T,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,Di=!0,Ki=!0)}if(ye.needsLights&&(Zt.state.sunShadowMap.length>0&&Ze.setValue(T,"sunShadowMap",Zt.state.sunShadowMap,ee),Zt.state.directionalShadowMap.length>0&&Ze.setValue(T,"directionalShadowMap",Zt.state.directionalShadowMap,ee),Zt.state.spotShadowMap.length>0&&Ze.setValue(T,"spotShadowMap",Zt.state.spotShadowMap,ee),Zt.state.pointShadowMap.length>0&&Ze.setValue(T,"pointShadowMap",Zt.state.pointShadowMap,ee)),G.isSkinnedMesh){Ze.setOptional(T,G,"bindMatrix"),Ze.setOptional(T,G,"bindMatrixInverse");let ot=G.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Ze.setValue(T,"boneTexture",ot.boneTexture,ee))}G.isBatchedMesh&&(Ze.setOptional(T,G,"batchingTexture"),Ze.setValue(T,"batchingTexture",G._matricesTexture,ee),Ze.setOptional(T,G,"batchingIdTexture"),Ze.setValue(T,"batchingIdTexture",G._indirectTexture,ee),Ze.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&Ze.setValue(T,"batchingColorTexture",G._colorsTexture,ee));let ri=j.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&U.update(G,j,Dt),(Di||ye.receiveShadow!==G.receiveShadow)&&(ye.receiveShadow=G.receiveShadow,Ze.setValue(T,"receiveShadow",G.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Rt.envMapIntensity.value=F.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=WM()),Di){if(Ze.setValue(T,"toneMappingExposure",P.toneMappingExposure),ye.needsLights&&dd(Rt,Ki),ae&&W.fog===!0&&Xe.refreshFogUniforms(Rt,ae),Xe.refreshMaterialUniforms(Rt,W,Se,ve,w.state.transmissionRenderTarget[E.id]),ye.needsLights&&ye.numLightProbeGrids>0){let ot=S,Ft=0;for(let Mi of w.state.lightProbeGridArray)Mi.texture!==null&&(ot.textures[Ft]=Mi.texture,ot.min[Ft]=Mi.boundingBox.min,ot.max[Ft]=Mi.boundingBox.max,ot.resolution[Ft]=Mi.resolution,Ft++);for(let Mi in ot)ot[Mi].length=Ft;Rt.probesSH.value=ot.textures,Rt.probesMin.value=ot.min,Rt.probesMax.value=ot.max,Rt.probesResolution.value=ot.resolution}Za.upload(T,jo(ye),Rt,ee)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Za.upload(T,jo(ye),Rt,ee),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ze.setValue(T,"center",G.center),Ze.setValue(T,"modelViewMatrix",G.modelViewMatrix),Ze.setValue(T,"normalMatrix",G.normalMatrix),Ze.setValue(T,"modelMatrix",G.matrixWorld),W.uniformsGroups!==void 0){let ot=W.uniformsGroups;for(let Ft=0,Mi=ot.length;Ft<Mi;Ft++){let Zo=ot[Ft];we.update(Zo,Dt),we.bind(Zo,Dt)}}return Dt}function dd(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function pd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,F,j){let W=Y.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=F,Y.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let j=Y.get(E);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,j=0){I=E,O=F,H=j;let W=null,G=!1,ae=!1;if(E){let ue=Y.get(E);if(ue.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(T.FRAMEBUFFER,ue.__webglFramebuffer),X.copy(E.viewport),Q.copy(E.scissor),_e=E.scissorTest,q.viewport(X),q.scissor(Q),q.setScissorTest(_e),$=-1;return}if(ue.__webglFramebuffer===void 0)ee.setupRenderTarget(E);else if(ue.__hasExternalTextures)ee.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ee=E.depthTexture;if(ue.__boundDepthTexture!==Ee){if(Ee!==null&&Y.has(Ee)&&(E.width!==Ee.image.width||E.height!==Ee.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(E)}}let ce=E.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(ae=!0);let pe=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(W=Array.isArray(pe[F])?pe[F][j]:pe[F],G=!0):W=E.samples>0&&ee.useMultisampledRTT(E)===!1?Y.get(E).__webglMultisampledFramebuffer:Array.isArray(pe)?pe[j]:pe,X.copy(E.viewport),Q.copy(E.scissor),_e=E.scissorTest}else X.copy(He).multiplyScalar(Se).floor(),Q.copy(ge).multiplyScalar(Se).floor(),_e=At;if(j!==0&&(W=D),q.bindFramebuffer(T.FRAMEBUFFER,W)&&q.drawBuffers(E,W),q.viewport(X),q.scissor(Q),q.setScissorTest(_e),G){let ue=Y.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+F,ue.__webglTexture,j)}else if(ae){let ue=F;for(let ce=0;ce<E.textures.length;ce++){let pe=Y.get(E.textures[ce]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+ce,pe.__webglTexture,j,ue)}}else if(E!==null&&j!==0){let ue=Y.get(E.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ue.__webglTexture,j)}$=-1};function $o(E){let F=Y.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=se.textureFormatReadable(E.format),F.__typeReadable=se.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,j,W,G,ae,ue,ce=0){if(!(E&&E.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue],Array.isArray(pe)&&(pe=pe[0])),pe){q.bindFramebuffer(T.FRAMEBUFFER,pe);try{let Ee=E.textures[ce],We=Ee.format,$e=Ee.type;E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ce);let me=$o(Ee);if(me.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&j>=0&&j<=E.height-G&&T.readPixels(F,j,W,G,Me.convert(We),Me.convert($e),ae)}finally{let Ee=I===null?null:Y.get(I).__webglFramebuffer;q.bindFramebuffer(T.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,F,j,W,G,ae,ue,ce=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue],Array.isArray(pe)&&(pe=pe[0])),pe){if(F>=0&&F<=E.width-W&&j>=0&&j<=E.height-G){q.bindFramebuffer(T.FRAMEBUFFER,pe);let Ee=E.textures[ce],We=Ee.format,$e=Ee.type;E.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+ce);let me=$o(Ee);if(me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.bufferData(T.PIXEL_PACK_BUFFER,ae.byteLength,T.STREAM_READ),T.readPixels(F,j,W,G,Me.convert(We),Me.convert($e),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let gt=I===null?null:Y.get(I).__webglFramebuffer;q.bindFramebuffer(T.FRAMEBUFFER,gt);let st=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await dx(T,st,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,et),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ae),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(et),T.deleteSync(st),ae}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,j=0){let W=2**-j,G=Math.floor(E.image.width*W),ae=Math.floor(E.image.height*W),ue=F===null?0:F.x,ce=F===null?0:F.y;ee.setTexture2D(E,0),T.copyTexSubImage2D(T.TEXTURE_2D,j,0,0,ue,ce,G,ae),q.unbindTexture()},this.copyTextureToTexture=function(E,F,j=null,W=null,G=0,ae=0){let ue,ce,pe,Ee,We,$e,me,et,gt,st=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(j!==null)ue=j.max.x-j.min.x,ce=j.max.y-j.min.y,pe=j.isBox3?j.max.z-j.min.z:1,Ee=j.min.x,We=j.min.y,$e=j.isBox3?j.min.z:0;else{let Ze=2**-G;ue=Math.floor(st.width*Ze),ce=Math.floor(st.height*Ze),pe=E.isDataArrayTexture?st.depth:E.isData3DTexture?Math.floor(st.depth*Ze):1,Ee=0,We=0,$e=0}W===null?(me=0,et=0,gt=0):(me=W.x,et=W.y,gt=W.z);let Ye=Me.convert(F.format),Nt=Me.convert(F.type),ye;F.isData3DTexture?(ee.setTexture3D(F,0),ye=T.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),ye=T.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),ye=T.TEXTURE_2D),q.activeTexture(T.TEXTURE0),q.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,F.flipY),q.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),q.pixelStorei(T.UNPACK_ALIGNMENT,F.unpackAlignment);let Zt=q.getParameter(T.UNPACK_ROW_LENGTH),ci=q.getParameter(T.UNPACK_IMAGE_HEIGHT),Yi=q.getParameter(T.UNPACK_SKIP_PIXELS),Dt=q.getParameter(T.UNPACK_SKIP_ROWS),kr=q.getParameter(T.UNPACK_SKIP_IMAGES);q.pixelStorei(T.UNPACK_ROW_LENGTH,st.width),q.pixelStorei(T.UNPACK_IMAGE_HEIGHT,st.height),q.pixelStorei(T.UNPACK_SKIP_PIXELS,Ee),q.pixelStorei(T.UNPACK_SKIP_ROWS,We),q.pixelStorei(T.UNPACK_SKIP_IMAGES,$e);let Di=E.isDataArrayTexture||E.isData3DTexture,Ki=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Ze=Y.get(E),Rt=Y.get(F),ri=Y.get(Ze.__renderTarget),ot=Y.get(Rt.__renderTarget);q.bindFramebuffer(T.READ_FRAMEBUFFER,ri.__webglFramebuffer),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Ft=0;Ft<pe;Ft++)Di&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,G,$e+Ft),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Y.get(F).__webglTexture,ae,gt+Ft)),T.blitFramebuffer(Ee,We,Ee+ue,We+ce,me,et,me+ue,et+ce,T.DEPTH_BUFFER_BIT,T.NEAREST);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Y.has(E)){let Ze=Y.get(E),Rt=Y.get(F);q.bindFramebuffer(T.READ_FRAMEBUFFER,z),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,R);for(let ri=0;ri<pe;ri++)Di?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ze.__webglTexture,G,$e+ri):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ze.__webglTexture,G),Ki?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Rt.__webglTexture,ae,gt+ri):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,ae),G===0?Ki?T.copyTexSubImage3D(ye,ae,me,et,gt+ri,Ee,We,ue,ce):T.copyTexSubImage2D(ye,ae,me,et,Ee,We,ue,ce):T.blitFramebuffer(Ee,We,Ee+ue,We+ce,me,et,me+ue,et+ce,T.COLOR_BUFFER_BIT,T.NEAREST);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ki?E.isDataTexture||E.isData3DTexture?T.texSubImage3D(ye,ae,me,et,gt,ue,ce,pe,Ye,Nt,st.data):F.isCompressedArrayTexture?T.compressedTexSubImage3D(ye,ae,me,et,gt,ue,ce,pe,Ye,st.data):T.texSubImage3D(ye,ae,me,et,gt,ue,ce,pe,Ye,Nt,st):E.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ae,me,et,ue,ce,Ye,Nt,st.data):E.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ae,me,et,st.width,st.height,Ye,st.data):T.texSubImage2D(T.TEXTURE_2D,ae,me,et,ue,ce,Ye,Nt,st);q.pixelStorei(T.UNPACK_ROW_LENGTH,Zt),q.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ci),q.pixelStorei(T.UNPACK_SKIP_PIXELS,Yi),q.pixelStorei(T.UNPACK_SKIP_ROWS,Dt),q.pixelStorei(T.UNPACK_SKIP_IMAGES,kr),ae===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&T.generateMipmap(ye),q.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ee.setTextureCube(E,0):E.isData3DTexture?ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ee.setTexture2DArray(E,0):ee.setTexture2D(E,0),q.unbindTexture()},this.resetState=function(){O=0,H=0,I=null,q.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}},Wu={type:"change"},Io={type:"start"},ju={type:"end"},Ya=new zc,Xu=new Li,jM=Math.cos(70*no.DEG2RAD),bt=new B,$t=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uo=1e-6,$u=class extends Cy{constructor(e,t=null){super(e,t),this.state=Ke.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pn.ROTATE,MIDDLE:Pn.DOLLY,RIGHT:Pn.PAN},this.touches={ONE:Cn.ROTATE,TWO:Cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new wi,this._lastTargetPosition=new B,this._quat=new wi().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lu,this._sphericalDelta=new lu,this._scale=1,this._panOffset=new B,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new B,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$M.bind(this),this._onPointerDown=XM.bind(this),this._onPointerUp=ZM.bind(this),this._onContextMenu=tb.bind(this),this._onMouseWheel=KM.bind(this),this._onKeyDown=JM.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=eb.bind(this),this._onMouseDown=qM.bind(this),this._onMouseMove=YM.bind(this),this._interceptControlDown=ib.bind(this),this._interceptControlUp=nb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Ke.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=$t:i>Math.PI&&(i-=$t),n<-Math.PI?n+=$t:n>Math.PI&&(n-=$t),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let s=bt.length();a=this._clampDistance(s*this._scale);let o=s-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let s=new B(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let h=new B(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(s),this.object.updateMatrixWorld(),a=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<jM?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uo||this._lastTargetPosition.distanceToSquared(this.target)>Uo?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?$t/60/60*this.autoRotateSpeed:$t/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;bt.copy(n).sub(this.target);let r=bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,r=t-i.top,a=i.width,s=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(r/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(a,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function XM(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $M(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function ZM(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ju),this.state=Ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y})}}function qM(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ke.DOLLY;break;case Pn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ke.ROTATE}break;case Pn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Io)}function YM(e){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function KM(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Ke.NONE&&(e.preventDefault(),this.dispatchEvent(Io),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ju))}function JM(e){this.enabled!==!1&&this._handleKeyDown(e)}function QM(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Cn.ROTATE:if(this.enableRotate===!1){this.state=Ke.NONE;break}this._handleTouchStartRotate(e),this.state=Ke.TOUCH_ROTATE;break;case Cn.PAN:if(this.enablePan===!1){this.state=Ke.NONE;break}this._handleTouchStartPan(e),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case Cn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ke.TOUCH_DOLLY_PAN;break;case Cn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(Io)}function eb(e){switch(this._trackPointer(e),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ke.NONE}}function tb(e){this.enabled!==!1&&e.preventDefault()}function ib(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nb(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Or=.85,rb=.16,Ka=1.9500000000000002,Zu={scara:{arm:15906565,joint:3817542,r:.045},six:{arm:15233066,joint:3817542,r:.07},cobot:{arm:14673386,joint:3899320,r:.045},gantry:{arm:15906565,joint:3817542,r:.05}},qu=class{host;renderer;scene=new Ic;camera=new ni(32,1,.1,60);controls;root=new Qt;cards=[];textures=new Map;limbs=[];joints=[];hands=[];bar=null;show=[];framed="";waiting=null;leaving=[];lamps=[];tr=null;arts=[];constructor(e){this.host=e,this.renderer=new Vu({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.domElement.setAttribute("aria-label","3D view of the robot cell; drag to look around"),this.controls=new $u(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI*.47,this.controls.maxDistance=16,this.scene.add(new eu(16777215,9081496,1.9));let t=new ou(16777215,1.9);t.position.set(-2.2,5,2.6),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.bias=-6e-4,Object.assign(t.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),this.scene.add(t,this.root),new ResizeObserver(()=>this.resize()).observe(e)}attach(e){e!==this.renderer.domElement.isConnected&&(e?this.host.append(this.renderer.domElement):this.renderer.domElement.remove(),this.resize())}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;if(!e||!t||!this.renderer.domElement.isConnected)return;this.renderer.setSize(e,t);let i=Math.abs(e/t/this.camera.aspect-1)>.15;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),i&&this.frame()}frame(){if(!this.show.length)return;let e=this.tr?.robot?.map.kind==="row",t=new kn().setFromPoints(this.show).getCenter(new B),i=new B(e?-.2:-.28,e?.62:.82,.92).normalize(),n=new B(0,1,0).cross(i).normalize(),r=i.clone().cross(n),a=Math.tan(no.degToRad(this.camera.fov/2)),s=1;for(let o of this.show){let h=o.clone().sub(t);s=Math.max(s,h.dot(i)+Math.abs(h.dot(r))/a,h.dot(i)+Math.abs(h.dot(n))/(a*this.camera.aspect))}this.controls.maxDistance=Math.max(16,s*1.6),this.controls.target.copy(t),this.camera.position.copy(t).addScaledVector(i,s*1.03),this.controls.update()}texture(e){let t=this.textures.get(e);return t||(t=new Xt(e),t.colorSpace=Ht,t.anisotropy=4,t.needsUpdate=!0,this.textures.set(e,t)),t}box(e,t,i,n,r,a,s,o){let h=new nt(new hi(n-i,a-r,o-s),t);return h.position.set((i+n)/2,(r+a)/2,(s+o)/2),h.castShadow=h.receiveShadow=!0,e.add(h),h}build(e,t,i){this.clear(),this.tr=e,this.arts=t;let n=e.robot.map,r=e.scenario,a=r.robot.type,s=r.cells.length,o=D=>new ry({color:new Ne(D)});this.scene.background=new Ne(i.floor).lerp(new Ne(9081496),.35);let h=new nt(new fn(24,24),o(8226188));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,this.root.add(h);let l=D=>{let z=new Qt;return z.position.set(D.x,0,-D.y),z.rotation.y=D.dir-Math.PI/2,this.root.add(z),z};this.show=[];let c=(D,z,R,O,H,I)=>{D.updateWorldMatrix(!0,!1);for(let $ of[z,R])for(let V of[0,O])for(let X of[H,I])this.show.push(D.localToWorld(new B($,V,X)))},u=o(13883612),d=o(4935765),m=o(11844803),g=o(2896439),v=o(i.mark),f=.6;r.cells.forEach((D,z)=>{let R=l(n.at[z+1]),O=da(e,z,t[z]??null);f=Math.max(f,Math.hypot(n.at[z+1].x,n.at[z+1].y)+O.y1),this.box(R,u,O.x0+.02,O.x1-.02,.06,.82,-O.y1+.02,-O.y0-.02),this.box(R,d,O.x0,O.x1,.82,Or,-O.y1,-O.y0),this.box(R,m,O.x1-.05,O.x1-.03,Or,1.15,-O.y1+.03,-O.y1+.05);let H=o(5593952),I=new nt(new $i(.03,.03,.09,16),H);I.position.set(O.x1-.04,1.19,-O.y1+.04),R.add(I),this.lamps.push(H),this.cards.push({group:R,map:new Map}),c(R,O.x0,O.x1,1.25,-O.y1,-O.y0)});for(let D of[0,s+1]){let z=l(n.at[D]);this.box(z,m,-.14,.14,.7999999999999999,.838,-.46,.1),this.box(z,g,-.12,.12,.838,Or,-.46,.08);for(let R of[-.11,.09])for(let O of[-.43,.05])this.box(z,m,R,R+.02,0,.7999999999999999,O,O+.02);c(z,-.14,.14,Or,-.46,.1)}let p=n.kind==="row"?{x:n.at[s+1].x+.55,z0:-.75,z1:.85}:{x:f+.2,z0:-f-.2,z1:f*.8};for(let D of[p.z0,p.z1])this.box(this.root,v,-p.x,p.x,.001,.004,D-.02,D+.02).castShadow=!1;for(let D of[-p.x,p.x])this.box(this.root,v,D-.02,D+.02,.001,.004,p.z0,p.z1).castShadow=!1;let M=Zu[a],S=o(M.arm),x=o(M.joint);if(a==="gantry"){let D=n.at[s+1].x+.3;this.box(this.root,m,-D,D,1.8900000000000001,2.0100000000000002,.28,.4),this.box(this.root,x,-D,D,2.0100000000000002,2.0300000000000002,.31,.37);for(let z of[-D+.05,D-.05])this.box(this.root,m,z-.05,z+.05,0,1.8900000000000001,.29,.39);c(this.root,-D,D,2.0300000000000002,.28,.4)}else{let D=a==="scara"?1.01:.6,z=new nt(new $i(M.r*2.1,M.r*2.5,D,32),u);z.position.y=D/2,z.castShadow=!0,this.root.add(z)}let w=a==="gantry";for(let D=0;D<4;D++){let z=new nt(w?new hi(2,1,2):new $i(1,1,1,20),S);z.castShadow=!0;let R=new nt(w?new hi(2,2,2):new Jx(1,20,14),x);R.castShadow=!0,this.root.add(z,R),this.limbs.push(z),this.joints.push(R)}let A=Tn(t,0),_=A?A.w/1e3:r.boardLen,y=A?A.h/1e3:r.boardLen*.72,P=()=>{let D=new nt(new fn(_,y),new Da({color:A?16777215:new Ne(i.pcb),transparent:!0,side:2}));return D.rotation.x=-Math.PI/2,D.renderOrder=200,D.visible=!1,D};for(let D=0;D<r.robot.grippers;D++){let z=new nt(new hi(_*.55,.02,y*.4),x);z.castShadow=!0;let R=P();R.position.y=-.014,z.add(R),this.root.add(z),this.hands.push({pad:z,board:R})}r.robot.grippers===2&&(this.bar=new nt(new hi(y+.09,.025,.035),x),this.bar.castShadow=!0,this.root.add(this.bar)),this.waiting=P(),l(n.at[0]).add(this.waiting);let N=l(n.at[s+1]);for(let D=0;D<3;D++){let z=P();N.add(z),this.leaving.push(z)}let L=`${n.kind} ${f.toFixed(2)} ${n.at.map(D=>`${D.x.toFixed(2)},${D.y.toFixed(2)}`).join(" ")}`;L!==this.framed&&this.frame(),this.framed=L}limb(e,t,i,n){let r=this.limbs[e],a=i.clone().sub(t),s=Math.max(1e-4,a.length());r.visible=!0,r.position.copy(t).addScaledVector(a,.5),r.scale.set(n,s,n),r.quaternion.setFromUnitVectors(new B(0,1,0),a.divideScalar(s))}ball(e,t,i){let n=this.joints[e];n.visible=!0,n.position.copy(t),n.scale.setScalar(i)}update(e){let t=this.tr;if(!t)return;let i=t.scenario,n=i.cells.length,r=t.robot.map,a=i.robot.type,s=Zu[a];e.machines.forEach((p,M)=>{let{group:S,map:x}=this.cards[M];x.forEach(_=>_.visible=!1);let w=this.arts[M],A=p.now.state;if(this.lamps[M].color.set(A==="down"?15020589:A==="blocked"||A==="starved"?14256640:3124836),this.lamps[M].emissive.copy(this.lamps[M].color).multiplyScalar(.5),w)for(let _ of oa(w,p.clock,p.board,w.fed??w.flow)){let y=x.get(_.key);y||(y=new nt(new fn(_.w/1e3,_.h/1e3),new Da({map:this.texture(_.img),transparent:!0,alphaTest:.02})),y.rotation.x=-Math.PI/2,y.renderOrder=1+_.layer,S.add(y),x.set(_.key,y)),y.visible=!0,y.scale.setScalar(_.scale),y.position.set((_.x+_.w/2-w.work.x)/1e3,.854+_.layer*.0022,(_.y+_.h/2-w.work.y)/1e3)}});let o=e.robot,h=r.kind==="row"?Math.PI/2:o.turn,l=new B(Math.cos(h),0,-Math.sin(h)),c=r.kind==="row"?new B(o.turn,0,(1-o.reach)*.7):l.clone().multiplyScalar(r.R*o.reach),u=Tn(this.arts,0),d=(u?u.h/1e3:i.boardLen*.72)+.05,m=i.robot.grippers===2,g=m?c.clone().addScaledVector(l,-d/2):c.clone(),v=.895+rb*(1-o.low);g.y=v+.05,this.limbs.forEach(p=>p.visible=!1),this.joints.forEach(p=>p.visible=!1);let f=g.clone();if(a==="gantry"){f.y=Ka;let p=new B(g.x,Ka,.34);this.limb(0,p,new B(g.x,Ka,-.12),s.r),this.limb(1,f.clone().setY(g.y+Ka-Or),g,s.r*.6),this.ball(0,p,s.r*2),this.ball(1,f,s.r*1.35)}else if(a==="scara"){let p=1.21,M=Math.max(.2,r.R*.56),S=ha({x:0,y:0},M,M,{x:g.x,y:-g.z}),x=new B(0,1.16,0),w=new B(S.elbow.x,p,-S.elbow.y);f.y=1.26,this.limb(0,new B(0,.95,0),x,s.r*1.5),this.limb(1,new B(0,p,0),w,s.r),this.limb(2,w.clone().setY(1.26),f,s.r*.85),this.limb(3,f.clone().setY(1.41),g,s.r*.35),this.ball(0,new B(0,p,0),s.r*1.6),this.ball(1,w,s.r*1.3),this.ball(2,f,s.r*1.15)}else{let p=.7999999999999999;f.y=g.y+.13;let M=Math.hypot(f.x,f.z),S=Math.max(.34,.58*Math.hypot(r.R,.42)),x=new B(f.x,0,f.z).normalize(),w=ha({x:0,y:p},S,S,{x:M,y:f.y}),A=w.elbow.y>=p+(f.y-p)*w.elbow.x/Math.max(1e-6,M),_={x:w.tool.x/2,y:(p+w.tool.y)/2},y=A?w.elbow:{x:2*_.x-w.elbow.x,y:2*_.y-w.elbow.y},P=new B(0,p,0),N=x.clone().multiplyScalar(y.x).setY(y.y);this.limb(0,new B(0,.55,0),P,s.r*1.5),this.limb(1,P,N,s.r),this.limb(2,N,f,s.r*.8),this.limb(3,f,g,s.r*.6),this.ball(0,P,s.r*1.6),this.ball(1,N,s.r*1.35),this.ball(2,f,s.r)}this.bar&&(this.bar.position.set(g.x,v+.04,g.z),this.bar.rotation.y=h+o.flip*Math.PI),this.hands.forEach(({pad:p,board:M},S)=>{let x=h+(m?(o.flip-S)*Math.PI:0),w=m?g.clone().add(new B(Math.cos(x),0,-Math.sin(x)).multiplyScalar(d/2)):g;p.position.set(w.x,v+.02,w.z),p.rotation.y=x-Math.PI/2;let A=o.held.find(P=>P.hand===S);if(M.visible=!!A,!A)return;let _=t.boards[A.b],y=0;for(;y<n&&_.E[y+1]<=e.t;)y++;this.dress(M,y)}),this.waiting&&(this.waiting.visible=e.next!==null,this.waiting.position.set(0,.862,-.36*(1-(e.next??0))),this.dress(this.waiting,0)),this.leaving.forEach((p,M)=>{let S=e.leaving[M];p.visible=!!S,S&&(p.position.set(0,.862,-.36*S.u),this.dress(p,n))})}dress(e,t){let i=Tn(this.arts,t),n=e.material,r=i?this.texture(i.img):null;n.map!==r&&(n.map=r,n.needsUpdate=!0)}render(){this.controls.update(),this.renderer.render(this.scene,this.camera)}clear(){this.root.traverse(e=>{e instanceof nt&&(e.geometry.dispose(),e.material.dispose())}),this.scene.remove(this.root),this.root=new Qt,this.scene.add(this.root),this.textures.forEach(e=>e.dispose()),this.textures.clear(),this.cards=[],this.limbs=[],this.joints=[],this.hands=[],this.bar=null,this.leaving=[],this.lamps=[]}},Yu=.9,ab=1.2,Ku=class{host;renderer;scene=new Ic;camera=new ni(35,1,.05,80);controls;ro;root=new Qt;boards=[];robots=[];cards=[];textures=new Map;lamps=[];stacks=[];belts=[];boardTex=null;lay=null;s=null;pal=null;constructor(e){this.host=e,this.renderer=new Vu({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.domElement.setAttribute("aria-label","3D view of the placement line; drag to orbit, scroll to zoom"),e.appendChild(this.renderer.domElement),this.controls=new $u(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minDistance=.4,this.controls.maxDistance=14,this.scene.add(this.root),this.scene.add(new eu(16777215,6975606,2.3));let t=new ou(16777215,2.6);t.position.set(-3,6,4),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.bias=-4e-4,this.scene.add(t),this.scene.add(t.target),this.sun=t,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize()}sun;resize(){let e=this.host.clientWidth,t=this.host.clientHeight;e&&t&&(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}build(e,t,i,n){this.clear(),this.lay=e,this.s=t,this.pal=i,this.scene.background=new Ne(i.floor).lerp(new Ne(9081496),.35);let r=(R,O={})=>new $n({color:new Ne(R),roughness:.65,metalness:.05,...O}),a=(R,O,H,I,$,V,X,Q=this.root)=>{let _e=new nt(new hi(R,O,H),I);return _e.position.set($,V,X),_e.castShadow=!0,_e.receiveShadow=!0,Q.add(_e),_e},s=e.bounds,o=(s.x0+s.x1)/2,h=s.x1-s.x0,l=new nt(new fn(h+6,7),r("#7d858c",{roughness:.95}));l.rotation.x=-Math.PI/2,l.position.set(o,0,0),l.receiveShadow=!0,this.root.add(l);let c=r(i.mark,{roughness:.8});for(let R of e.cells){let O=.12,H=R.housing,I=H.x1-H.x0+2*O,$=H.y1-H.y0+2*O,V=(H.x0+H.x1)/2,X=-(H.y0+H.y1)/2;a(I,.002,.03,c,V,.001,X-$/2).castShadow=!1,a(I,.002,.03,c,V,.001,X+$/2).castShadow=!1,a(.03,.002,$,c,V-I/2,.001,X).castShadow=!1,a(.03,.002,$,c,V+I/2,.001,X).castShadow=!1}let u=e.convs[0].x0,d=e.convs[e.convs.length-1].x1,m=document.createElement("canvas");m.width=64,m.height=16;let g=m.getContext("2d");g.fillStyle=i.belt,g.fillRect(0,0,64,16),g.fillStyle=i.stripe,g.fillRect(0,0,6,16);for(let R of js(e,t)){let O=new Wc(m);O.colorSpace=Ht,O.wrapS=pa,O.repeat.set((R.x1-R.x0)/.05,1),this.belts.push(O),a(R.x1-R.x0,.03,2*e.beltHalf,r(i.belt,{map:O,roughness:.9}),(R.x0+R.x1)/2,.885,0)}let v=r(i.rail,{metalness:.6,roughness:.35});for(let R of[-1,1]){a(d-u,.035,.012,v,(u+d)/2,.904,R*(e.beltHalf+.006));for(let O=u+.1;O<d;O+=.8)a(.035,.87,.035,v,O,.435,R*e.beltHalf)}let f=r("#c7cdd2",{roughness:.5}),p=r("#b4bcc3",{metalness:.6,roughness:.35}),M=new $n({color:12571878,transparent:!0,opacity:.12,roughness:.1,depthWrite:!1}),S=r(i.robot,{roughness:.4}),x=r(i.base,{roughness:.5}),w=r(i.tray,{roughness:.8}),A=r(i.chip,{roughness:.5});e.cells.forEach((R,O)=>{let H=R.housing,I=H.x1-H.x0,$=H.y1-H.y0,V=(H.x0+H.x1)/2,X=-(H.y0+H.y1)/2;a(I,.865,$,f,V,.4325,X);let Q=1.52;for(let[it,St]of[[H.x0,-H.y0],[H.x1,-H.y0],[H.x0,-H.y1],[H.x1,-H.y1]])a(.03,.62,.03,p,it,1.21,St);a(I,.03,.03,p,V,Q,-H.y0),a(I,.03,.03,p,V,Q,-H.y1),a(.03,.03,$,p,H.x0,Q,X),a(.03,.03,$,p,H.x1,Q,X);let _e=a(I,.62,.004,M,V,1.21,-H.y1);_e.castShadow=!1;let K=a(I,.004,$,M,V,Q,X);K.castShadow=!1;let te=["down","blocked","place"].map(it=>new $n({color:3817284,emissive:new Ne(i.state[it]),emissiveIntensity:0}));if(te.forEach((it,St)=>{let Et=new nt(new $i(.03,.03,.05,16),it);Et.position.set(H.x0+.02,1.58+(2-St)*.055,-H.y0),this.root.add(Et)}),this.lamps.push(te),this.cards.push(new Map),R.machine){this.robots.push(null);return}let le=R.tray;a(le.x1-le.x0,.012,le.y1-le.y0,w,(le.x0+le.x1)/2,.906,-(le.y0+le.y1)/2);let ve=e.boardSlots[O][0],Se=Math.min(ve.w*e.bl,(le.x1-le.x0)/3*.7),he=Math.min(ve.h*e.bl,(le.y1-le.y0)/2*.7);for(let it of R.pockets)a(Se,.006,he,A,it.x,.915,-it.y);let Fe=new nt(new $i(.09*e.bl,.12*e.bl,.29999999999999993,24),x);Fe.position.set(R.base.x,1.05,-R.base.y),Fe.castShadow=!0,this.root.add(Fe);let He=new Qt;He.position.set(R.base.x,ab,-R.base.y),a(e.a1,.045,.1*e.bl,S,e.a1/2,0,0,He),this.root.add(He);let ge=new Qt;a(e.a2,.035,.085*e.bl,S,e.a2/2,0,0,ge);let At=new nt(new $i(.05*e.bl,.05*e.bl,.05,20),x);ge.add(At),this.root.add(ge);let ct=new Qt,ft=new nt(new $i(.012,.012,.3,12),p);ft.position.y=.15,ft.castShadow=!0,ct.add(ft);let at=new nt(new $i(.006,.01,.03,12),x);at.position.y=.015,ct.add(at);let mt=a(ve.w*e.bl,.006,ve.h*e.bl,A,0,-.003,0,ct);mt.visible=!1,this.root.add(ct),this.robots.push({l1:He,l2:ge,quill:ct,chip:mt})});let _=r(i.pcb,{roughness:.6});[e.loader,e.unloader].forEach(R=>{let O=R.x1-R.x0,H=R.y1-R.y0;a(O,.88,H,f,(R.x0+R.x1)/2,.44,0);let I=[];for(let $=0;$<8;$++){let V=a(O*.8,.004,e.bw,_,(R.x0+R.x1)/2,.92+$*.03,0);V.visible=!1,I.push(V)}a(.02,.3,H,p,R.x0+.01,1.05,0),a(.02,.3,H,p,R.x1-.01,1.05,0),this.stacks.push(I)});let y=document.createElement("canvas");y.width=512,y.height=Math.round(512*(e.bw/e.bl));let P=y.getContext("2d");P.fillStyle=i.pcb,P.fillRect(0,0,y.width,y.height),P.strokeStyle=i.pcbEdge,P.lineWidth=2;for(let R=1;R<6;R++)P.beginPath(),P.moveTo(12,y.height*R/6),P.lineTo(y.width-12,y.height*R/6),P.stroke();P.strokeStyle=i.pad,P.lineWidth=3;let N=R=>(R+.5)*y.width,L=R=>(.5-R/(e.bw/e.bl))*y.height;e.boardSlots.forEach(R=>R.forEach(O=>P.strokeRect(N(O.x-O.w/2),L(O.y+O.h/2),O.w*y.width,O.h*e.bl/e.bw*y.height))),P.fillStyle=i.pad;for(let[R,O]of[[.05,.93],[.95,.07]])P.beginPath(),P.arc(R*y.width,O*y.height,6,0,Math.PI*2),P.fill();this.boardTex=new Wc(y),this.boardTex.colorSpace=Ht;let D=h+2,z=this.sun.shadow.camera;z.left=-D/2,z.right=D/2,z.top=3,z.bottom=-3,z.updateProjectionMatrix(),this.sun.position.set(o-2,6,4),this.sun.target.position.set(o,0,0),this.focus(n)}focus(e){let t=this.lay?.cells[Math.min(e,(this.lay?.cells.length??1)-1)];if(!t||!this.lay)return;let i=Math.max(1,this.lay.bl/.25,(t.x1-t.x0)/.75);this.controls.target.set(t.cx+.05*i,.85,-.15*i),t.machine?this.camera.position.set(t.cx+.55*i,Yu+1.75*i,1.45*i):this.camera.position.set(t.cx+1.15*i,Yu+1.35*i,2.25*i),this.controls.update()}board(e){let t=this.boards[e];if(t)return t;let i=this.lay,n=this.pal,r=new Qt,a=new $n({color:new Ne(n.pcb),roughness:.6}),s=new $n({map:this.boardTex,roughness:.55}),o=new nt(new hi(i.bl,.004,i.bw),[a,a,s,a,a,a]);o.castShadow=!0,o.receiveShadow=!0,r.add(o);let h=new $n({color:new Ne(n.chip),roughness:.45}),l=i.boardSlots.map((u,d)=>u.map(m=>{let g=d===0?.008:.005,v=new nt(new hi(m.w*i.bl,g,m.h*i.bl),h);return v.position.set(m.x*i.bl,.002+g/2,-m.y*i.bl),v.castShadow=!0,r.add(v),v}));this.root.add(r);let c={g:r,chips:l,top:s};return this.boards[e]=c,c}texture(e){let t=this.textures.get(e);return t||(t=new Xt(e),t.colorSpace=Ht,t.anisotropy=4,t.needsUpdate=!0,this.textures.set(e,t)),t}machine(e,t,i){let n=this.lay.cells[e].machine,r=this.cards[e];if(r.forEach(a=>a.visible=!1),n?.art)for(let a of oa(n.art,t,i)){let s=r.get(a.key);s||(s=new nt(new fn(a.w/1e3,a.h/1e3),new Da({map:this.texture(a.img),transparent:!0,alphaTest:.02})),s.rotation.x=-Math.PI/2,s.renderOrder=1+a.layer,this.root.add(s),r.set(a.key,s)),s.visible=!0,s.scale.setScalar(a.scale),s.position.set(n.origin.x+(a.x+a.w/2)/1e3,.91+a.layer*.0026,-(n.origin.y-(a.y+a.h/2)/1e3))}}update(e){let t=this.lay,i=this.s;if(!t||!i)return;this.belts.forEach((r,a)=>r.offset.x=-((e.belts[a]??0)/.05)%1),e.boards.forEach((r,a)=>{let s=this.board(a);s.g.visible=!r.inside,s.g.position.set(r.x,.904,0);let o=ec(t,r.after);s.g.scale.set(o?o.w/1e3/t.bl:1,1,o?o.h/1e3/t.bw:1);let h=o?this.texture(o.img):this.boardTex;s.top.map!==h&&(s.top.map=h,s.top.needsUpdate=!0),s.chips.forEach((l,c)=>l.forEach((u,d)=>u.visible=d<(r.placed[c]??0)))});for(let r=e.boards.length;r<this.boards.length;r++)this.boards[r].g.visible=!1;e.cells.forEach((r,a)=>{let s=this.robots[a],o=t.cells[a],h=r.robot;s?(s.l1.rotation.y=Math.atan2(h.elbow.y-o.base.y,h.elbow.x-o.base.x),s.l2.position.set(h.elbow.x,1.24,-h.elbow.y),s.l2.rotation.y=Math.atan2(h.tool.y-h.elbow.y,h.tool.x-h.elbow.x),s.quill.position.set(h.tool.x,.918+h.z*.08,-h.tool.y),s.chip.visible=h.carry):this.machine(a,r.clock,r.now.board>=0);let l=r.now.state,c=[l==="down",l==="blocked"||l==="starved",l==="place"||l==="align"||l==="in"||l==="out"];this.lamps[a].forEach((u,d)=>u.emissiveIntensity=c[d]?1.6:0)});let n=[e.queue,Math.min(8,Math.ceil(e.done/25))];this.stacks.forEach((r,a)=>r.forEach((s,o)=>s.visible=o<Math.min(8,n[a]??0)))}render(){this.controls.update(),this.renderer.render(this.scene,this.camera)}clear(){this.root.traverse(e=>{if(e instanceof nt){e.geometry.dispose();let t=e.material;(Array.isArray(t)?t:[t]).forEach(i=>i.dispose())}}),this.scene.remove(this.root),this.root=new Qt,this.scene.add(this.root),this.belts.forEach(e=>e.dispose()),this.belts=[],this.boardTex?.dispose(),this.boards=[],this.robots=[],this.cards=[],this.textures.forEach(e=>e.dispose()),this.textures.clear(),this.lamps=[],this.stacks=[]}attach(e){e!==this.renderer.domElement.isConnected&&(e?this.host.append(this.renderer.domElement):this.renderer.domElement.remove(),this.resize())}dispose(){this.clear(),this.ro.disconnect(),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},Oo=Ws(),Ju=e=>Oo.find(t=>t.id===e),gn=.8,Ja={floor:"#dfe5e2",mark:"#f7be17",belt:"#2f3439",stripe:"#475057",rail:"#98a1a9",housing:"#f8f8f6",frame:"#b7bdc2",pcb:"#1c6a3e",pcbEdge:"#2b8150",pad:"#d8a93d",chip:"#1a1c1f",chipEdge:"#8e979e",robot:"#f2b705",robotEdge:"#8a6a00",base:"#e8ebed",tray:"#3a4046",ink:"#15181b",muted:"#59626a",accent:"#f7be17",shadow:"rgba(0,0,0,.16)",state:{place:"#1f9d55",align:"#1f9d55",in:"#3b82c4",out:"#3b82c4",blocked:"#d98a00",starved:"#b9c0c6",down:"#e5322d"}};function Fo(e){let t=iv(Oo);return Kh({...t,releaseEvery:0,hours:1,warmupMin:10,cells:t.cells.map(i=>({...i,failures:e.stoppages})),robot:e.link==="conveyors"?null:j0(e.link,e.grippers)},Ju)}var sb=new T_;async function ob(e){let t=sb.begin(),i=Fo(e),{mean:n,half:r}=await t(i),a=i.cells.map((l,c)=>{let u=l.machine,d={...l,machine:{...u,in:u.in*gn,work:u.work*gn,out:u.out*gn,fed:u.fed===null?null:u.fed*gn}};return{name:l.name,s:{...i,cells:i.cells.map((m,g)=>g===c?d:m)}}});if(i.robot){let l=i.robot;a.push({name:dr[l.type].name,s:Kh({...i,robot:{...l,speed:l.speed/gn,accel:l.accel/gn**2,handle:l.handle*gn}},Ju)})}let s=[];for(let l of a)s.push({name:l.name,adds:(await t(l.s)).mean-n});let o=__(zs({...i,hours:4})),h=(l,c)=>({name:l,waiting:c.starved+c.blocked,stopped:c.down,working:Math.max(0,1-c.starved-c.blocked-c.down)});return{perHour:n,within:r,shares:[...o.cells.map((l,c)=>h(i.cells[c].name,l.frac)),...o.robot&&i.robot?[h(dr[i.robot.type].name,o.robot.frac)]:[]],gains:s.sort((l,c)=>c.adds-l.adds)}}async function lb(e,t,i,n){let r=[];for(let N of Oo)await n(),r.push(await nv(N));await n();let a,s=[],o,h=600,l=0,c=1,u=!1,d=0,m=0,g=0,v=null,f=null,p=null,M=N=>N.stopPropagation();e.addEventListener("wheel",M,{capture:!0,passive:!0});let S=()=>e.querySelectorAll("canvas").forEach(N=>{N.style.touchAction="pan-y",N.style.display="block"});try{t.link==="conveyors"?v=new Ku(e):f=new qu(e)}catch{e.replaceChildren();let N=document.createElement("canvas");N.style.cssText="width:100%;height:100%;display:block",e.append(N),p={canvas:N,line:new cv(N),robot:new pv(N)}}let x=()=>{if(!v||!e.clientWidth)return;let N=v,L=o.bounds,D=(L.x1-L.x0)/2,z=new B(-.42,.55,.9).normalize(),R=Math.tan(no.degToRad(N.camera.fov/2))*N.camera.aspect;N.controls.maxDistance=30,N.controls.target.set((L.x0+L.x1)/2,.8,0),N.camera.position.copy(N.controls.target).addScaledVector(z,D*.94/R+D*.42),N.controls.update()},w=()=>{if(a.robot){let L=lv(a,s,h);p?p.robot.draw(a,s,L,Ja,0):(f.update(L),f.render()),A(L.done);return}let N=av(a,o,h);p?p.line.draw(a,o,N,Ja):(v.update(N),v.render()),A(N.done)},A=N=>{h===600&&(l=N);let L=performance.now();L-g<250&&h!==600||(g=L,i(h-600,Math.max(0,N-l)))},_=N=>{u?(h+=Math.min(.1,(N-m)/1e3)*c,m=N,h>=a.horizon-1&&(h=600),w(),d=requestAnimationFrame(_)):d=0},y=new ResizeObserver(()=>{p?.line.resize(),p?.robot.resize(),a&&!a.robot&&x(),a&&!u&&requestAnimationFrame(w)});y.observe(e),await n();let P={show(N){let L=Fo(N);a=zs(L),s=L.cells.map(D=>{let z=r.find(R=>R.id===D.machine?.id)??null;return z&&L.robot?{...z,fed:wn(qh(z.m,L.robot))}:z}),o=sv(L,a.d,s),h=600,p?(p.line.resize(),p.robot.resize()):(L.robot?(v?.attach(!1),f??=new qu(e),f.attach(!0),f.build(a,s,Ja)):(f?.attach(!1),v??=new Ku(e),v.attach(!0),v.build(o,L,Ja,0),x()),S()),w()},play(N){u=N,u&&!d&&(m=performance.now(),d=requestAnimationFrame(_))},rate(N){c=N},dispose(){u=!1,cancelAnimationFrame(d),y.disconnect(),e.removeEventListener("wheel",M,{capture:!0});for(let N of[v,f]){let L=N?.renderer;L?.dispose(),L?.forceContextLoss()}e.replaceChildren()}};return P.show(t),P}export{lb as createPlayer,ob as measure,Fo as scenarioOf};
