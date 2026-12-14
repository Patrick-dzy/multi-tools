(function(){var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};let r=[`png`,`jpg`,`jpeg`,`bmp`,`webp`],i=[`pdf`];[...r,...i];let a={detection:`PP-OCRv6_tiny_det.ort`,recognition:`PP-OCRv6_tiny_rec.ort`,charactersDictionary:`ppocrv6_tiny_dict.txt`},o={PREPARING:`準備中`,INIT:`初始化 OCR 引擎與模型`,RECOGNIZING:`辨識文字`};var s=/* @__PURE__ */ n({InferenceSession:()=>Pe,LoraAdapter:()=>Ie,TRACE:()=>re,TRACE_EVENT_BEGIN:()=>ae,TRACE_EVENT_END:()=>oe,TRACE_FUNC_BEGIN:()=>A,TRACE_FUNC_END:()=>j,Tensor:()=>Ae,default:()=>af,env:()=>k,registerBackend:()=>b}),c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,ee,D,O,te,k,ne,re,ie,A,j,ae,oe,se,ce,le,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,M,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,N,vt,yt,bt,P,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,F,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,I,qt,Jt,Yt,L,Xt,Zt,Qt,$t,R,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,z,B,jn,Mn,V,H,U,W,Nn,Pn,Fn,G,In,K,q,Ln,Rn,zn,Bn,J,Vn,Hn,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr,$r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,Y,gi,_i,vi,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,X,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$s,ec,tc,nc,rc,ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,Z,hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc,Uc,Wc,Gc,Kc,qc,Jc,Yc,Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,Dl,Ol,kl,Al,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Cd,wd,Td,Ed,Dd,Od,kd,Ad,jd,Md,Nd,Pd,Fd,Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,Jd,Yd,Xd,Zd,Qd,$d,ef,tf,nf,rf,af,of=t((()=>{
/*!
* ONNX Runtime Web v1.31.1
* Copyright (c) Microsoft Corporation. All rights reserved.
* Licensed under the MIT License.
*/
c=Object.defineProperty,l=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyNames,d=Object.prototype.hasOwnProperty,f=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error(`Dynamic require of "`+e+`" is not supported`)}),p=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},m=(e,t)=>{for(var n in t)c(e,n,{get:t[n],enumerable:!0})},h=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of u(t))!d.call(e,i)&&i!==n&&c(e,i,{get:()=>t[i],enumerable:!(r=l(t,i))||r.enumerable});return e},g=e=>h(c({},`__esModule`,{value:!0}),e),w=p(()=>{"use strict";_=/* @__PURE__ */ new Map,v=[],y=/* @__PURE__ */ new WeakMap,b=(e,t,n)=>{if(t&&typeof t.init==`function`&&typeof t.createInferenceSessionHandler==`function`){let r=_.get(e);if(r===void 0)_.set(e,{backend:t,priority:n});else{if(r.priority>n)return;if(r.priority===n&&r.backend!==t)throw Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let t=v.indexOf(e);t!==-1&&v.splice(t,1);for(let t=0;t<v.length;t++)if(_.get(v[t]).priority<=n){v.splice(t,0,e);return}v.push(e)}}else throw TypeError(`not a valid backend`)},x=async e=>{let t=_.get(e);if(!t)return`backend not found.`;if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{if(!n){let n=t.backend,r=y.get(n);t.initPromise=r?r.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),y.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(e){return n||(t.error=`${e}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},S=async e=>{let t=e.executionProviders||[],n=t.map(e=>typeof e==`string`?e:e.name),r=n.length===0?v:n,i,a=[],o=/* @__PURE__ */ new Set;for(let e of r){let t=await x(e);typeof t==`string`?a.push({name:e,err:t}):(i||=t,i===t&&o.add(e))}if(!i)throw Error(`no available backend found. ERR: ${a.map(e=>`[${e.name}] ${e.err}`).join(`, `)}`);for(let{name:e,err:t}of a)n.includes(e)&&console.warn(`removing requested execution provider "${e}" from session options because it is not available: ${t}`);let s=t.filter(e=>o.has(typeof e==`string`?e:e.name));return[i,new Proxy(e,{get:(e,t)=>t===`executionProviders`?s:Reflect.get(e,t)})]},C=async()=>{let e=[];for(let t of v){if(typeof _.get(t).backend.createLoraAdapterHandler!=`function`)continue;let n=await x(t);if(typeof n!=`string`)return n;e.push({name:t,err:n})}let t=e.length===0?``:` ERR: ${e.map(e=>`[${e.name}] ${e.err}`).join(`, `)}`;throw Error(`no available backend supports LoRA adapters.${t}`)}}),T=p(()=>{"use strict";w()}),ee=p(()=>{"use strict";E=`1.31.1`}),te=p(()=>{"use strict";ee(),D=`warning`,O={wasm:{},webgl:{},webgpu:{},versions:{common:E},set logLevel(e){if(e!==void 0){if(typeof e!=`string`||[`verbose`,`info`,`warning`,`error`,`fatal`].indexOf(e)===-1)throw Error(`Unsupported logging level: ${e}`);D=e}},get logLevel(){return D}},Object.defineProperty(O,"logLevel",{enumerable:!0})}),ne=p(()=>{"use strict";te(),k=O}),se=p(()=>{"use strict";te(),re=(e,t)=>{(typeof O.trace>`u`?!O.wasm.trace:!O.trace)||console.timeStamp(`${e}::ORT::${t}`)},ie=(e,t)=>{let n=(/* @__PURE__ */ Error()).stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let i=0;i<n.length;i++){if(r&&!n[i].includes(`TRACE_FUNC`)){let r=`FUNC_${e}::${n[i].trim().split(` `)[1]}`;t&&(r+=`::${t}`),re(`CPU`,r);return}n[i].includes(`TRACE_FUNC`)&&(r=!0)}},A=e=>{(typeof O.trace>`u`?!O.wasm.trace:!O.trace)||ie(`BEGIN`,e)},j=e=>{(typeof O.trace>`u`?!O.wasm.trace:!O.trace)||ie(`END`,e)},ae=e=>{(typeof O.trace>`u`?!O.wasm.trace:!O.trace)||console.time(`ORT::${e}`)},oe=e=>{(typeof O.trace>`u`?!O.wasm.trace:!O.trace)||console.timeEnd(`ORT::${e}`)}}),le=p(()=>{"use strict";w(),se(),ce=class e{constructor(e,t){this.backend=e,this.handler=t}static async create(t){if(A(),typeof t!=`string`&&!(t instanceof Uint8Array))throw TypeError(`Unexpected argument[0]: must be 'path' or 'buffer'.`);let n=await C(),r=await n.createLoraAdapterHandler(t);return j(),new e(n,r)}async release(){return this.handler.dispose()}}}),fe=p(()=>{"use strict";ue=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let r=n.getContext(`2d`);if(r!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let o=t?.format===void 0?`RGB`:t.format,s=t?.norm,c,l;s===void 0||s.mean===void 0?c=[255,255,255,255]:typeof s.mean==`number`?c=[s.mean,s.mean,s.mean,s.mean]:(c=[s.mean[0],s.mean[1],s.mean[2],0],s.mean[3]!==void 0&&(c[3]=s.mean[3])),s===void 0||s.bias===void 0?l=[0,0,0,0]:typeof s.bias==`number`?l=[s.bias,s.bias,s.bias,s.bias]:(l=[s.bias[0],s.bias[1],s.bias[2],0],s.bias[3]!==void 0&&(l[3]=s.bias[3]));let u=a*i,d=0,f=u,p=u*2,m=-1;o===`RGBA`?(d=0,f=u,p=u*2,m=u*3):o===`RGB`?(d=0,f=u,p=u*2):o===`RBG`&&(d=0,p=u,f=u*2);for(let t=0;t<a;t++)for(let n=0;n<i;n++){let i=(e.data[d++]-l[0])*c[0],a=(e.data[f++]-l[1])*c[1],o=(e.data[p++]-l[2])*c[2],s=m===-1?255:(e.data[m++]-l[3])*c[3];r.fillStyle=`rgba(`+i+`,`+a+`,`+o+`,`+s+`)`,r.fillRect(n,t,1,1)}if(`toDataURL`in n)return n.toDataURL();throw Error(`toDataURL is not supported`)}throw Error(`Can not access image data`)},de=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`).getContext(`2d`):new OffscreenCanvas(1,1).getContext(`2d`),r;if(n!=null){let i,a,o;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[1],o=e.dims[3]):(i=e.dims[3],a=e.dims[2],o=e.dims[1]);let s=t!==void 0&&t.format!==void 0?t.format:`RGB`,c=t?.norm,l,u;c===void 0||c.mean===void 0?l=[255,255,255,255]:typeof c.mean==`number`?l=[c.mean,c.mean,c.mean,c.mean]:(l=[c.mean[0],c.mean[1],c.mean[2],255],c.mean[3]!==void 0&&(l[3]=c.mean[3])),c===void 0||c.bias===void 0?u=[0,0,0,0]:typeof c.bias==`number`?u=[c.bias,c.bias,c.bias,c.bias]:(u=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(u[3]=c.bias[3]));let d=a*i;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!==`RGBA`||o===3&&t.format!==`RGB`&&t.format!==`BGR`))throw Error(`Tensor format doesn't match input tensor dims`);let f=0,p=1,m=2,h=3,g=0,_=d,v=d*2,y=-1;s===`RGBA`?(g=0,_=d,v=d*2,y=d*3):s===`RGB`?(g=0,_=d,v=d*2):s===`RBG`&&(g=0,v=d,_=d*2),r=n.createImageData(i,a);for(let t=0;t<a*i;f+=4,p+=4,m+=4,h+=4,t++)r.data[f]=(e.data[g++]-u[0])*l[0],r.data[p]=(e.data[_++]-u[1])*l[1],r.data[m]=(e.data[v++]-u[2])*l[2],r.data[h]=y===-1?255:(e.data[y++]-u[3])*l[3]}else throw Error(`Can not access image data`);return r}}),ye=p(()=>{"use strict";ke(),pe=(e,t)=>{if(e===void 0)throw Error(`Image buffer must be defined`);if(t.height===void 0||t.width===void 0)throw Error(`Image height and width must be defined`);if(t.tensorLayout===`NHWC`)throw Error(`NHWC Tensor layout is not supported yet`);let{height:n,width:r}=t,i=t.norm??{mean:255,bias:0},a,o;a=typeof i.mean==`number`?[i.mean,i.mean,i.mean,i.mean]:[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],o=typeof i.bias==`number`?[i.bias,i.bias,i.bias,i.bias]:[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let s=t.format===void 0?`RGBA`:t.format,c=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:`RGB`,l=n*r,u=c===`RGBA`?new Float32Array(l*4):new Float32Array(l*3),d=4,f=0,p=1,m=2,h=3,g=0,_=l,v=l*2,y=-1;s===`RGB`&&(d=3,f=0,p=1,m=2,h=-1),c===`RGBA`?y=l*3:c===`RBG`?(g=0,v=l,_=l*2):c===`BGR`&&(v=0,_=l,g=l*2);for(let t=0;t<l;t++,f+=d,m+=d,p+=d,h+=d)u[g++]=(e[f]+o[0])/a[0],u[_++]=(e[p]+o[1])/a[1],u[v++]=(e[m]+o[2])/a[2],y!==-1&&h!==-1&&(u[y++]=(e[h]+o[3])/a[3]);return c===`RGBA`?new Oe(`float32`,u,[1,4,n,r]):new Oe(`float32`,u,[1,3,n,r])},me=async(e,t)=>{let n=typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement,r=typeof ImageData<`u`&&e instanceof ImageData,i=typeof ImageBitmap<`u`&&e instanceof ImageBitmap,a=typeof e==`string`,o,s=t??{},c=()=>{if(typeof document<`u`)return document.createElement(`canvas`);if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(1,1);throw Error(`Canvas is not supported`)},l=e=>typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||e instanceof OffscreenCanvas?e.getContext(`2d`):null;if(n){let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let n=e.height,i=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(n=t.resizedHeight,i=t.resizedWidth),t!==void 0){if(s=t,t.tensorFormat!==void 0)throw Error(`Image input config format must be RGBA for HTMLImageElement`);s.tensorFormat=`RGBA`,s.height=n,s.width=i}else s.tensorFormat=`RGBA`,s.height=n,s.width=i;r.drawImage(e,0,0),o=r.getImageData(0,0,i,n).data}else throw Error(`Can not access image data`)}else if(r){let n,r;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(n=t.resizedHeight,r=t.resizedWidth):(n=e.height,r=e.width),t!==void 0&&(s=t),s.format=`RGBA`,s.height=n,s.width=r,t!==void 0){let t=c();t.width=r,t.height=n;let i=l(t);if(i!=null)i.putImageData(e,0,0),o=i.getImageData(0,0,r,n).data;else throw Error(`Can not access image data`)}else o=e.data}else if(i){if(t===void 0)throw Error(`Please provide image config with format for Imagebitmap`);let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let t=e.height,n=e.width;return r.drawImage(e,0,0,n,t),o=r.getImageData(0,0,n,t).data,s.height=t,s.width=n,pe(o,s)}throw Error(`Can not access image data`)}else{if(a)return new Promise((t,n)=>{let r=c(),i=l(r);if(!e||!i)return n();let a=new Image;a.crossOrigin=`Anonymous`,a.src=e,a.onload=()=>{r.width=a.width,r.height=a.height,i.drawImage(a,0,0,r.width,r.height);let e=i.getImageData(0,0,r.width,r.height);s.height=r.height,s.width=r.width,t(pe(e.data,s))}});throw Error(`Input data provided is not supported - aborted tensor creation`)}if(o!==void 0)return pe(o,s);throw Error(`Input data provided is not supported - aborted tensor creation`)},he=(e,t)=>{let{width:n,height:r,download:i,dispose:a}=t;return new Oe({location:`texture`,type:`float32`,texture:e,dims:[1,r,n,4],download:i,dispose:a})},ge=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new Oe({location:`gpu-buffer`,type:n??`float32`,gpuBuffer:e,dims:r,download:i,dispose:a})},_e=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new Oe({location:`ml-tensor`,type:n??`float32`,mlTensor:e,dims:r,download:i,dispose:a})},ve=(e,t,n)=>new Oe({location:`cpu-pinned`,type:e,data:t,dims:n??[t.length]})}),we=p(()=>{"use strict";be=/* @__PURE__ */ new Map([[`float32`,Float32Array],[`uint8`,Uint8Array],[`int8`,Int8Array],[`uint16`,Uint16Array],[`int16`,Int16Array],[`int32`,Int32Array],[`bool`,Uint8Array],[`float64`,Float64Array],[`uint32`,Uint32Array],[`int4`,Uint8Array],[`uint4`,Uint8Array]]),xe=/* @__PURE__ */ new Map([[Float32Array,`float32`],[Uint8Array,`uint8`],[Int8Array,`int8`],[Uint16Array,`uint16`],[Int16Array,`int16`],[Int32Array,`int32`],[Float64Array,`float64`],[Uint32Array,`uint32`]]),Se=!1,Ce=()=>{if(!Se){Se=!0;let e=typeof BigInt64Array<`u`&&BigInt64Array.from,t=typeof BigUint64Array<`u`&&BigUint64Array.from,n=globalThis.Float16Array,r=typeof n<`u`&&n.from;e&&(be.set(`int64`,BigInt64Array),xe.set(BigInt64Array,`int64`)),t&&(be.set(`uint64`,BigUint64Array),xe.set(BigUint64Array,`uint64`)),r?(be.set(`float16`,n),xe.set(n,`float16`)):be.set(`float16`,Uint16Array)}}}),De=p(()=>{"use strict";ke(),Te=e=>{let t=1;for(let n=0;n<e.length;n++){let r=e[n];if(typeof r!=`number`||!Number.isSafeInteger(r))throw TypeError(`dims[${n}] must be an integer, got: ${r}`);if(r<0)throw RangeError(`dims[${n}] must be a non-negative integer, got: ${r}`);t*=r}return t},Ee=(e,t)=>{switch(e.location){case`cpu`:return new Oe(e.type,e.data,t);case`cpu-pinned`:return new Oe({location:`cpu-pinned`,data:e.data,type:e.type,dims:t});case`texture`:return new Oe({location:`texture`,texture:e.texture,type:e.type,dims:t});case`gpu-buffer`:return new Oe({location:`gpu-buffer`,gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case`ml-tensor`:return new Oe({location:`ml-tensor`,mlTensor:e.mlTensor,type:e.type,dims:t});default:throw Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ke=p(()=>{"use strict";fe(),ye(),we(),De(),Oe=class{constructor(e,t,n){Ce();let r,i;if(typeof e==`object`&&`location`in e)switch(this.dataLocation=e.location,r=e.type,i=e.dims,e.location){case`cpu-pinned`:{let t=be.get(r);if(!t)throw TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof t))throw TypeError(`buffer should be of type ${t.name}`);this.cpuData=e.data;break}case`texture`:if(r!==`float32`)throw TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break;case`gpu-buffer`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break;case`ml-tensor`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint64`&&r!==`int8`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break;default:throw Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e==`string`){if(r=e,o=n,e===`string`){if(!Array.isArray(t))throw TypeError(`A string tensor's data must be a string array.`);a=t}else{let n=be.get(e);if(n===void 0)throw TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e===`float16`&&n===Uint16Array||e===`uint4`||e===`int4`)throw TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${n.name} as data.`);a=e===`uint64`||e===`int64`?n.from(t,BigInt):n.from(t)}else if(t instanceof n)a=t;else if(t instanceof Uint8ClampedArray){if(e===`uint8`)a=Uint8Array.from(t);else throw TypeError(`A Uint8ClampedArray tensor's data must be type of uint8`)}else if(e===`float16`&&t instanceof Uint16Array&&n!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw TypeError(`A ${r} tensor's data must be type of ${n}`)}}else if(o=t,Array.isArray(e)){if(e.length===0)throw TypeError(`Tensor type cannot be inferred from an empty array.`);let t=typeof e[0];if(t===`string`)r=`string`,a=e;else if(t===`boolean`)r=`bool`,a=Uint8Array.from(e);else throw TypeError(`Invalid element type of data array: ${t}.`)}else if(e instanceof Uint8ClampedArray)r=`uint8`,a=Uint8Array.from(e);else{let t=xe.get(e.constructor);if(t===void 0)throw TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=t,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw TypeError(`A tensor's dims must be a number array`);i=o,this.cpuData=a,this.dataLocation=`cpu`}let a=Te(i);if(this.cpuData&&a!==this.cpuData.length&&(r!==`uint4`&&r!==`int4`||Math.ceil(a/2)!==this.cpuData.length))throw Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=i,this.size=a}static async fromImage(e,t){return me(e,t)}static fromTexture(e,t){return he(e,t)}static fromGpuBuffer(e,t){return ge(e,t)}static fromMLTensor(e,t){return _e(e,t)}static fromPinnedBuffer(e,t,n){return ve(e,t,n)}toDataURL(e){return ue(this,e)}toImageData(e){return de(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw Error(`The data is not stored as a WebGL texture.`);return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw Error(`The data is not stored as a WebGPU buffer.`);return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw Error(`The data is not stored as a WebNN MLTensor.`);return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case`cpu`:case`cpu-pinned`:return this.data;case`texture`:case`gpu-buffer`:case`ml-tensor`:if(!this.downloader)throw Error(`The current tensor is not created with a specified data downloader.`);if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation=`cpu`,this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}default:throw Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);this.disposer&&=(this.disposer(),void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation=`none`}ensureValid(){if(this.dataLocation===`none`)throw Error(`The tensor is disposed.`)}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw Error(`Cannot reshape a tensor that owns GPU resource.`);return Ee(this,e)}}}),je=p(()=>{"use strict";ke(),Ae=Oe}),Ne=p(()=>{"use strict";w(),le(),je(),se(),Me=class e{constructor(e,t){this.handler=e,this.backend=t}async run(e,t,n){A(),ae(`InferenceSession.run`);let r={},i={};if(typeof e!=`object`||!e||e instanceof Ae||Array.isArray(e))throw TypeError(`'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.`);let a=!0;if(typeof t==`object`){if(t===null)throw TypeError(`Unexpected argument[1]: cannot be null.`);if(t instanceof Ae)throw TypeError(`'fetches' cannot be a Tensor`);if(Array.isArray(t)){if(t.length===0)throw TypeError(`'fetches' cannot be an empty array.`);a=!1;for(let e of t){if(typeof e!=`string`)throw TypeError(`'fetches' must be a string array or an object.`);if(this.outputNames.indexOf(e)===-1)throw RangeError(`'fetches' contains invalid output name: ${e}.`);r[e]=null}if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else{let e=!1,o=Object.getOwnPropertyNames(t);for(let n of this.outputNames)if(o.indexOf(n)!==-1){let i=t[n];(i===null||i instanceof Ae)&&(e=!0,a=!1,r[n]=i)}if(e){if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else i=t}}else if(typeof t<`u`)throw TypeError(`Unexpected argument[1]: must be 'fetches' or 'options'.`);for(let t of this.inputNames)if(typeof e[t]>`u`)throw Error(`input '${t}' is missing in 'feeds'.`);if(a)for(let e of this.outputNames)r[e]=null;let o;if(i.activeLoraAdapters!==void 0){if(!Array.isArray(i.activeLoraAdapters))throw TypeError(`'activeLoraAdapters' must be an array.`);o=i.activeLoraAdapters.map(e=>{if(!(e instanceof ce))throw TypeError(`'activeLoraAdapters' must be an array of LoraAdapter objects.`);if(e.backend!==this.backend)throw Error(`LoRA adapter was created by a different backend than the session.`);return e.handler})}let s=await this.handler.run(e,r,i,o),c={};for(let e in s)if(Object.hasOwnProperty.call(s,e)){let t=s[e];c[e]=t instanceof Ae?t:new Ae(t.type,t.data,t.dims)}return oe(`InferenceSession.run`),j(),c}async release(){return this.handler.dispose()}static async create(t,n,r,i){A(),ae(`InferenceSession.create`);let a,o={};if(typeof t==`string`){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof Uint8Array){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&t instanceof SharedArrayBuffer){let e=t,s=0,c=t.byteLength;if(typeof n==`object`&&n)o=n;else if(typeof n==`number`){if(s=n,!Number.isSafeInteger(s))throw RangeError(`'byteOffset' must be an integer.`);if(s<0||s>=e.byteLength)throw RangeError(`'byteOffset' is out of range [0, ${e.byteLength}).`);if(c=t.byteLength-s,typeof r==`number`){if(c=r,!Number.isSafeInteger(c))throw RangeError(`'byteLength' must be an integer.`);if(c<=0||s+c>e.byteLength)throw RangeError(`'byteLength' is out of range (0, ${e.byteLength-s}].`);if(typeof i==`object`&&i)o=i;else if(typeof i<`u`)throw TypeError(`'options' must be an object.`)}else if(typeof r<`u`)throw TypeError(`'byteLength' must be a number.`)}else if(typeof n<`u`)throw TypeError(`'options' must be an object.`);a=new Uint8Array(e,s,c)}else throw TypeError(`Unexpected argument[0]: must be 'path' or 'buffer'.`);let[s,c]=await S(o),l=await s.createInferenceSessionHandler(a,c);return oe(`InferenceSession.create`),j(),new e(l,s)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Fe=p(()=>{"use strict";Ne(),Pe=Me}),Le=p(()=>{"use strict";le(),Ie=ce}),Re=p(()=>{"use strict";}),ze=p(()=>{"use strict";}),Be=p(()=>{"use strict";}),Ve=p(()=>{"use strict";}),He={},m(He,{InferenceSession:()=>Pe,LoraAdapter:()=>Ie,TRACE:()=>re,TRACE_EVENT_BEGIN:()=>ae,TRACE_EVENT_END:()=>oe,TRACE_FUNC_BEGIN:()=>A,TRACE_FUNC_END:()=>j,Tensor:()=>Ae,env:()=>k,registerBackend:()=>b}),M=p(()=>{"use strict";T(),ne(),Fe(),Le(),je(),Re(),ze(),se(),Be(),Ve()}),Ue=p(()=>{"use strict";}),We={},m(We,{default:()=>qe}),Je=p(()=>{"use strict";Sd(),vt(),lt(),Ge=`ort-wasm-proxy-worker`,Ke=globalThis.self?.name===Ge,Ke&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case`init-wasm`:_t(n.wasm).then(()=>{ad(n).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})})},e=>{postMessage({type:t,err:e})});break;case`init-ep`:{let{epName:e,env:r}=n;od(r,e).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})});break}case`copy-from`:{let{buffer:e}=n,r=ud(e);postMessage({type:t,out:r});break}case`create`:{let{model:e,options:r}=n;dd(e,r).then(e=>{postMessage({type:t,out:e})},e=>{postMessage({type:t,err:e})});break}case`release`:fd(n),postMessage({type:t});break;case`run`:{let{sessionId:e,inputIndices:r,inputs:i,outputIndices:a,options:o}=n;yd(e,r,i,a,Array(a.length).fill(null),o).then(e=>{e.some(e=>e[3]!==`cpu`)?postMessage({type:t,err:`Proxy does not support non-cpu tensor location.`}):postMessage({type:t,out:e},xd([...i,...e]))},e=>{postMessage({type:t,err:e})});break}case`end-profiling`:bd(n),postMessage({type:t})}}catch(e){postMessage({type:t,err:e})}}),qe=Ke?null:e=>new Worker(e??Qe,{type:`module`,name:Ge})}),lt=p(()=>{"use strict";Ue(),Ye=typeof location>`u`?void 0:location.origin,Xe=self.location.href>`file:`&&self.location.href<`file;`,Ze=()=>Xe?new URL(new URL(`ort.min.mjs`,self.location.href).href,Ye).href:self.location.href,Qe=Ze(),$e=()=>{if(Qe&&!Qe.startsWith(`blob:`))return Qe.substring(0,Qe.lastIndexOf(`/`)+1)},et=(e,t)=>{try{let n=t??Qe;return(n?new URL(e,n):new URL(e)).origin===Ye}catch{return!1}},tt=(e,t)=>{let n=t??Qe;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},nt=(e,t)=>`${t??`./`}${e}`,rt=async e=>{let t=await(await fetch(e,{credentials:`same-origin`})).blob();return URL.createObjectURL(t)},it=async e=>(await import(
/*webpackIgnore:true*/
/*@vite-ignore*/
e)).default,at=(Je(),g(We)).default,ot=async()=>{if(!Qe)throw Error(`Failed to load proxy worker: cannot determine the script source URL.`);if(et(Qe))return[void 0,at()];let e=await rt(Qe);return[e,at(e)]},st=void 0,ct=async(e,t,n,r)=>{let i=st&&!(e||t);if(i){if(Qe)i=et(Qe)||r&&!n;else if(r&&!n)i=!0;else throw Error(`cannot determine the script source URL.`)}if(i)return[void 0,st];{let r=`ort-wasm-simd-threaded.jsep.mjs`,i=e??tt(r,t),a=n&&i&&!et(i,t),o=a?await rt(i):i??nt(r,t);return[a?o:void 0,await it(o)]}}}),vt=p(()=>{"use strict";lt(),dt=!1,ft=!1,pt=!1,mt=()=>{if(typeof SharedArrayBuffer>`u`)return!1;try{return typeof MessageChannel<`u`&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},ht=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},gt=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},_t=async e=>{if(dt)return Promise.resolve();if(ft)throw Error(`multiple calls to 'initializeWebAssembly()' detected.`);if(pt)throw Error(`previous call to 'initializeWebAssembly()' failed.`);ft=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd===`relaxed`){if(!gt())throw Error(`Relaxed WebAssembly SIMD is not supported in the current environment.`)}else if(!ht())throw Error(`WebAssembly SIMD is not supported in the current environment.`)}let r=mt();n>1&&!r&&(typeof self<`u`&&!self.crossOriginIsolated&&console.warn(`env.wasm.numThreads is set to `+n+`, but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info.`),console.warn(`WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading.`),e.numThreads=n=1);let i=e.wasmPaths,a=typeof i==`string`?i:void 0,o=i?.mjs,s=o?.href??o,c=i?.wasm,l=c?.href??c,u=e.wasmBinary,[d,f]=await ct(s,a,n>1,!!u||!!l),p=!1,m=[];if(t>0&&m.push(new Promise(e=>{setTimeout(()=>{p=!0,e()},t)})),m.push(new Promise((e,t)=>{let r={numThreads:n};if(u)r.wasmBinary=u,r.locateFile=e=>e;else if(l||a)r.locateFile=e=>l??a+e;else if(s&&s.indexOf(`blob:`)!==0)r.locateFile=e=>new URL(e,s).href;else if(d){let e=$e();e&&(r.locateFile=t=>e+t)}f(r).then(t=>{ft=!1,dt=!0,ut=t,e(),d&&URL.revokeObjectURL(d)},e=>{ft=!1,pt=!0,t(e)})})),await Promise.race(m),p)throw Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},N=()=>{if(dt&&ut)return ut;throw Error(`WebAssembly is not initialized yet.`)}}),xt=p(()=>{"use strict";vt(),yt=(e,t)=>{let n=N(),r=n.lengthBytesUTF8(e)+1,i=n._malloc(r);return n.stringToUTF8(e,i,r),t.push(i),i},bt=(e,t,n,r)=>{if(typeof e==`object`&&e){if(n.has(e))throw Error(`Circular reference in options`);n.add(e)}Object.entries(e).forEach(([e,i])=>{let a=t?t+e:e;if(typeof i==`object`)bt(i,a+`.`,n,r);else if(typeof i==`string`||typeof i==`number`)r(a,i.toString());else if(typeof i==`boolean`)r(a,i?`1`:`0`);else throw Error(`Can't handle extra config type: ${typeof i}`)})},P=e=>{let t=N(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetLastError(r,r+n);let i=Number(t.getValue(r,n===4?`i32`:`i64`)),a=t.getValue(r+n,`*`),o=a?t.UTF8ToString(a):``;throw Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(n)}}}),Ct=p(()=>{"use strict";vt(),xt(),St=(e,t)=>{let n=N(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!=`number`||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!=`number`||!Number.isInteger(e.logVerbosityLevel))throw Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let o=0;e?.tag!==void 0&&(o=yt(e.tag,i)),r=n._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,o),r===0&&P(`Can't create run options.`),e?.extra!==void 0&&bt(e.extra,``,/* @__PURE__ */ new WeakSet,(e,t)=>{let a=yt(e,i),o=yt(t,i);n._OrtAddRunConfigEntry(r,a,o)!==0&&P(`Can't set a run config entry: ${e} - ${t}.`)});for(let e of t)n._OrtRunOptionsAddActiveLoraAdapter(r,e)!==0&&P(`Can't add an active LoRA adapter.`);return[r,i]}catch(e){throw r!==0&&n._OrtReleaseRunOptions(r),i.forEach(e=>n._free(e)),e}}}),At=p(()=>{"use strict";vt(),xt(),wt=e=>{switch(e){case`disabled`:return 0;case`basic`:return 1;case`extended`:return 2;case`layout`:return 3;case`all`:return 99;default:throw Error(`unsupported graph optimization level: ${e}`)}},Tt=e=>{switch(e){case`sequential`:return 0;case`parallel`:return 1;default:throw Error(`unsupported execution mode: ${e}`)}},Et=e=>{e.extra||={},e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||=`1`,e.executionProviders&&e.executionProviders.some(e=>(typeof e==`string`?e:e.name)===`webgpu`)&&(e.enableMemPattern=!1)},Dt=(e,t,n,r)=>{let i=yt(t,r),a=yt(n,r);N()._OrtAddSessionConfigEntry(e,i,a)!==0&&P(`Can't set a session config entry: ${t} - ${n}.`)},Ot=async(e,t,n)=>{let r=t.executionProviders;for(let t of r){let r=typeof t==`string`?t:t.name,i=[];switch(r){case`webnn`:if(r=`WEBNN`,Dt(e,`session.disable_quant_qdq`,`1`,n),Dt(e,`session.disable_qdq_constant_folding`,`1`,n),typeof t!=`string`){let r=t?.deviceType;r&&Dt(e,`deviceType`,r,n)}break;case`webgpu`:if(r=`JS`,typeof t!=`string`){let r=t;if(r?.preferredLayout){if(r.preferredLayout!==`NCHW`&&r.preferredLayout!==`NHWC`)throw Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${r.preferredLayout}`);Dt(e,`preferredLayout`,r.preferredLayout,n)}}break;case`wasm`:case`cpu`:continue;default:throw Error(`not supported execution provider: ${r}`)}let a=i.length,o=0,s=0;if(a>0){o=N()._malloc(a*N().PTR_SIZE),n.push(o),s=N()._malloc(a*N().PTR_SIZE),n.push(s);for(let e=0;e<a;e++)N().setValue(o+e*N().PTR_SIZE,i[e][0],`*`),N().setValue(s+e*N().PTR_SIZE,i[e][1],`*`)}let c;{let t=yt(r,n);c=await N()._OrtAppendExecutionProvider(e,t,o,s,a)}c!==0&&P(`Can't append execution provider: ${r}.`)}},kt=async e=>{let t=N(),n=0,r=[],i=e||{};Et(i);try{let e=wt(i.graphOptimizationLevel??`all`),a=Tt(i.executionMode??`sequential`),o=typeof i.logId==`string`?yt(i.logId,r):0,s=i.logSeverityLevel??2;if(!Number.isInteger(s)||s<0||s>4)throw Error(`log severity level is not valid: ${s}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw Error(`log verbosity level is not valid: ${c}`);let l=typeof i.optimizedModelFilePath==`string`?yt(i.optimizedModelFilePath,r):0;if(n=t._OrtCreateSessionOptions(e,!!i.enableCpuMemArena,!!i.enableMemPattern,a,!!i.enableProfiling,0,o,s,c,l),n===0&&P(`Can't create session options.`),i.executionProviders&&await Ot(n,i,r),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!=`boolean`)throw Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Dt(n,`enableGraphCapture`,i.enableGraphCapture.toString(),r)}if(i.freeDimensionOverrides)for(let[e,a]of Object.entries(i.freeDimensionOverrides)){if(typeof e!=`string`)throw Error(`free dimension override name must be a string: ${e}`);if(typeof a!=`number`||!Number.isInteger(a)||a<0)throw Error(`free dimension override value must be a non-negative integer: ${a}`);let i=yt(e,r);t._OrtAddFreeDimensionOverride(n,i,a)!==0&&P(`Can't set a free dimension override: ${e} - ${a}.`)}return i.extra!==void 0&&bt(i.extra,``,/* @__PURE__ */ new WeakSet,(e,t)=>{Dt(n,e,t,r)}),[n,r]}catch(e){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&P(`Can't release session options.`),r.forEach(e=>t._free(e)),e}}}),F=p(()=>{"use strict";jt=e=>{switch(e){case`int8`:return 3;case`uint8`:return 2;case`bool`:return 9;case`int16`:return 5;case`uint16`:return 4;case`int32`:return 6;case`uint32`:return 12;case`float16`:return 10;case`float32`:return 1;case`float64`:return 11;case`string`:return 8;case`int64`:return 7;case`uint64`:return 13;case`int4`:return 22;case`uint4`:return 21;default:throw Error(`unsupported data type: ${e}`)}},Mt=e=>{switch(e){case 3:return`int8`;case 2:return`uint8`;case 9:return`bool`;case 5:return`int16`;case 4:return`uint16`;case 6:return`int32`;case 12:return`uint32`;case 10:return`float16`;case 1:return`float32`;case 11:return`float64`;case 8:return`string`;case 7:return`int64`;case 13:return`uint64`;case 22:return`int4`;case 21:return`uint4`;default:throw Error(`unsupported data type: ${e}`)}},Nt=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t==`number`?t:t.reduce((e,t)=>e*t,1);return n>0?Math.ceil(r*n):void 0},Pt=e=>{switch(e){case`float16`:return typeof Float16Array<`u`?Float16Array:Uint16Array;case`float32`:return Float32Array;case`uint8`:return Uint8Array;case`int8`:return Int8Array;case`uint16`:return Uint16Array;case`int16`:return Int16Array;case`int32`:return Int32Array;case`bool`:return Uint8Array;case`float64`:return Float64Array;case`uint32`:return Uint32Array;case`int64`:return BigInt64Array;case`uint64`:return BigUint64Array;default:throw Error(`unsupported type: ${e}`)}},Ft=e=>{switch(e){case`verbose`:return 0;case`info`:return 1;case`warning`:return 2;case`error`:return 3;case`fatal`:return 4;default:throw Error(`unsupported logging level: ${e}`)}},It=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,Lt=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint64`||e===`int8`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,Rt=e=>{switch(e){case`none`:return 0;case`cpu`:return 1;case`cpu-pinned`:return 2;case`texture`:return 3;case`gpu-buffer`:return 4;case`ml-tensor`:return 5;default:throw Error(`unsupported data location: ${e}`)}}}),Bt=p(()=>{"use strict";Ue(),zt=async e=>{if(typeof e==`string`){let t=await fetch(e);if(!t.ok)throw Error(`failed to load external data file: ${e}`);let n=t.headers.get(`Content-Length`),r=n?parseInt(n,10):0;if(r<0x40000000)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(r)}catch(e){if(e instanceof RangeError){let e=Math.ceil(r/65536);i=new WebAssembly.Memory({initial:e,maximum:e}).buffer}else throw e}let a=0;for(;;){let{done:e,value:t}=await n.read();if(e)break;let r=t.byteLength;new Uint8Array(i,a,r).set(t),a+=r}return new Uint8Array(i,0,r)}}return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),qt=p(()=>{"use strict";F(),Vt=[`V`,`I`,`W`,`E`,`F`],Ht=(e,t)=>{console.log(`[${Vt[e]},${(/* @__PURE__ */ new Date()).toISOString()}]${t}`)},Gt=(e,t)=>{Ut=e,Wt=t},Kt=(e,t)=>{let n=Ft(e);n>=Ft(Ut)&&Ht(n,typeof t==`function`?t():t)},I=(...e)=>{Wt&&Kt(...e)}}),R=p(()=>{"use strict";Jt=class{static calcMatMulShape(e,t){return e[1]===t[0]?[e[0],t[1]]:void 0}},Yt=class{static calcShape(e,t,n=!1){let r=e.length,i=t.length;if(r===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),o=Array(a);if(n){if(r<2||i<2)return;let n=Jt.calcMatMulShape([e[r-2],e[r-1]],[t[i-2],t[i-1]]);if(n===void 0)return;[o[a-2],o[a-1]]=n}for(let s=n?3:1;s<=a;s++){let n=r-s<0?1:e[r-s],c=i-s<0?1:t[i-s];if(n!==c&&n>1&&c>1)return;let l=Math.max(n,c);if(n&&c)o[a-s]=Math.max(n,c);else{if(l>1)return;o[a-s]=0}}return o}static isValidBroadcast(e,t){let n=e.length,r=t.length;if(n>r)return!1;for(let i=1;i<=n;i++)if(e[n-i]!==1&&e[n-i]!==t[r-i])return!1;return!0}},L=class e{static size(t){return e.getSizeFromDimensionRange(t,0,t.length)}static convertShape(e,t=4){let n=e.length;if(n===0)return[];let r=Array(n),i=n-1;for(;i>=0;){if(e[i]%t===0){r[i]=e[i]/t;break}if(t%e[i]!==0)throw Error(`cannot convert shape`);r[i]=1,t/=e[i],i--}for(i--;i>=0;i--)r[i]=e[i];return r}static sizeFromDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return e.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(e,t,n){let r=1;for(let i=t;i<n;i++){if(e[i]<0)throw Error(`cannot get valid size from specified dimension range. Most likely the range contains negative values in them.`);r*=Number(e[i])}return r}static computeStrides(e){let t=e.length;if(t===0)return[];if(t===1)return[1];let n=Array(t);n[t-1]=1,n[t-2]=e[t-1];for(let r=t-3;r>=0;--r)n[r]=n[r+1]*e[r+1];return n}static normalizeAxis(e,t){if(e<-t&&e>=t)throw Error(`unsupported axis for this operation.`);return e<0?e+t:e}static normalizeAxes(e,t){return e.map(n=>this.normalizeAxis(n,t??e.length))}static sortBasedOnPerm(e,t){return t?t.map(t=>e[t]):e.slice().reverse()}static padShape(e,t){let n=e.length;return e.map((e,r)=>e+t[r]+t[r+n])}static areEqual(e,t){return e.length===t.length&&e.every((e,n)=>e===t[n])}},Xt=class e{static adjustPoolAttributes(e,t,n,r,i,a){if(!e&&n.length!==t.length-2)throw Error(`length of specified kernel shapes should be 2 less than length of input dimensions`);if(e)for(let e=0;e<t.length-2;e++)e>=n.length?n.push(t[e+2]):n[e]=t[e+2];for(let e=0;e<n.length;e++)if(e<r.length){if(r[e]<0)throw Error(`strides should be greater than or equal to 1`)}else r.push(1);for(let e=0;e<n.length;e++)if(e<i.length){if(i[e]<0)throw Error(`dilations should be greater than or equal to 1`)}else i.push(1);for(let e=0;e<n.length*2;e++)if(e<a.length){if(a[e]<0)throw Error(`pad should be greater than or equal to 1`)}else a.push(0);for(let e=0;e<n.length;e++){if(n[e]<=0)throw Error(`kernel shapes need to be greater than 0`);if(a[e]>=n[e]||a[e+n.length]>=n[e])throw Error(`pads should be smaller than kernel`)}}static adjustPadsBasedOnAutoPad(t,n,r,i,a,o,s){if(s){if(a.length!==2*(t.length-2))throw Error(`length of pads should be twice the length of data dimensions`);if(n.length!==t.length-2)throw Error(`length of strides should be the length of data dimensions`);if(i.length!==t.length-2)throw Error(`length of kernel shapes should be the length of data dimensions`);for(let c=0;c<t.length-2;c++)e.adjustPadAndReturnShape(t[c+(o?1:2)],n[c],r[c],i[c],a,c,c+t.length-2,s)}}static computePoolOutputShape(t,n,r,i,a,o,s,c=0){if(n.length<=0)throw Error(`input shape must be of size greater than 0`);let l=[n[0],n[1]];return e.computeShapeHelper(t,n,l,r,i,a,o,s,c),l}static computeConvOutputShape(t,n,r,i,a,o,s){if(t.length<=0||n.length<=0)throw Error(`invalid input tensor dims or invalid filter tensor dims`);let c=[t[0],n[0]];return e.computeShapeHelper(!1,t,c,r,i,a,o,s),c}static computeShapeHelper(t,n,r,i,a,o,s,c,l=0){if(t)for(let e=0;e<n.length-2;e++)r.push(1);else for(let t=0;t<n.length-2;t++)r.push(e.adjustPadAndReturnShape(n[t+2],i[t],a[t],o[t],s,t,t+n.length-2,c,l))}static computeOutputSize(e,t,n,r,i){let a=Math.floor(e/t)+1;return i===1&&(a=Math.ceil(e/t)+1,(a-1)*t>=n+r&&--a),a}static adjustPadAndReturnShape(t,n,r,i,a,o,s,c,l=0){let u=r*(i-1)+1;if(c&&c!==`NOTSET`)switch(c){case`VALID`:return a[o]=0,a[s]=0,e.computeOutputSize(t-u,n,t,0,l);case`SAME_LOWER`:case`SAME_UPPER`:if(r!==1)throw Error(`Dilation not supported for SAME_UPPER or SAME_LOWER`);{let r=(Math.floor((t+n-1)/n)-1)*n+i-t;return a[o]=Math.floor(c===`SAME_LOWER`?(r+1)/2:r/2),a[s]=r-a[o],e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}default:throw Error(`Unsupported AutoPad type`)}else return e.computeOutputSize(t+a[o]+a[s]-u,n,t,a[o],l)}},Zt=class{static getShapeOfGemmResult(e,t,n,r,i){if(e.length!==2||n.length!==2)throw Error(`shape need to be of size 2`);let a,o,s;t?(a=e[1],o=e[0]):(a=e[0],o=e[1]);let c=-1;if(r?(s=n[0],c=1):(s=n[1],c=0),n[c]!==o)throw Error(`dimension mismatch`);if(a<=0||s<=0||o<=0)throw Error(`invalid shape specified`);if(i&&!Yt.isValidBroadcast(i,[a,s]))throw Error(`gemm: invalid bias shape for broadcast`);return[a,s,o]}},Qt=-34028234663852886e22,$t=34028234663852886e22}),tn=p(()=>{"use strict";F(),en=(e,t)=>new(Pt(t))(e)}),mn=p(()=>{"use strict";F(),qt(),nn=/* @__PURE__ */ new Map([[`float32`,32],[`float16`,16],[`int32`,32],[`uint32`,32],[`int64`,64],[`uint64`,64],[`int8`,8],[`uint8`,8],[`int4`,4],[`uint4`,4]]),rn=(e,t)=>{if(t===`int32`)return e;let n=nn.get(t);if(!n)throw Error(`WebNN backend does not support data type: ${t}`);let r=n/8;if(e.byteLength%r!==0)throw Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let i=e.byteLength/r,a=new(Pt(t))(e.buffer,e.byteOffset,i);switch(t){case`int64`:case`uint64`:{let e=new Int32Array(i);for(let t=0;t<i;t++){let n=a[t];if(n>2147483647n||n<-2147483648n)throw Error(`Can not convert int64 data to int32 - value out of range.`);e[t]=Number(n)}return new Uint8Array(e.buffer)}case`int8`:case`uint8`:case`uint32`:{if(t===`uint32`&&a.some(e=>e>0x7fffffff))throw Error(`Can not convert uint32 data to int32 - value out of range.`);let e=Int32Array.from(a,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from ${t} to 'int32'`)}},an=(e,t)=>{if(t===`int32`)return e;if(e.byteLength%4!=0)throw Error(`Invalid Uint8Array length - must be a multiple of 4 (int32).`);let n=e.byteLength/4,r=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case`int64`:{let e=BigInt64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`uint64`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uin64 - negative value found.`);let e=BigUint64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`int8`:{if(r.some(e=>e<-128||e>127))throw Error(`Can not convert int32 data to int8 - value out of range.`);let e=Int8Array.from(r,Number);return new Uint8Array(e.buffer)}case`uint8`:if(r.some(e=>e<0||e>255))throw Error(`Can not convert int32 data to uint8 - value out of range.`);return Uint8Array.from(r,Number);case`uint32`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uint32 - negative value found.`);let e=Uint32Array.from(r,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from 'int32' to ${t}`)}},on=1,sn=()=>on++,cn=/* @__PURE__ */ new Map([[`int8`,`int32`],[`uint8`,`int32`],[`uint32`,`int32`],[`int64`,`int32`]]),ln=(e,t)=>{let n=nn.get(e);if(!n)throw Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((e,t)=>e*t)*n/8):0},un=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:r,dataType:i,shape:a,fallbackDataType:o}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=r,this.dataType=i,this.tensorShape=a,this.fallbackDataType=o}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return ln(this.dataType,this.tensorShape)}destroy(){I(`verbose`,()=>`[WebNN] TensorWrapper.destroy`),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=an(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}return new Uint8Array(n).buffer}return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((e,t)=>e===n[t])}setIsDataConverted(e){this.isDataConverted=e}},dn=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,r){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),o;if(!a?.input.dataTypes.includes(t)){if(o=cn.get(t),!o||!a?.input.dataTypes.includes(o))throw Error(`WebNN backend does not support data type: ${t}`);I(`verbose`,()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${o}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,n))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==ln(t,n))throw Error(`Unable to copy data to tensor with different size.`);this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>`u`?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,s,!0,!0,o),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType){if(this.wrapper.fallbackType===`int32`)t=rn(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`)}if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}I(`verbose`,()=>`Data size does not match tensor size. Releasing tensor.`),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?an(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}return t.buffer}if(!this.wrapper)throw Error(`Tensor has not been created.`);return e?this.wrapper.read(e):this.wrapper.read()}},fn=class{constructor(e){this.backend=e,this.tensorTrackersById=/* @__PURE__ */ new Map,this.freeTensors=[],this.externalTensors=/* @__PURE__ */ new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw Error(`MLContext not found for session.`);return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=sn();return this.tensorTrackersById.set(e,new dn(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,r,i){I(`verbose`,()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${r}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw Error(`Tensor not found.`);return a.ensureTensor(e,n,r,i)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);n.upload(t)}async download(e,t){I(`verbose`,()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,r){let i=this.getMLContext(e),a=sn(),o=new un({sessionId:e,context:i,tensor:t,dataType:n,shape:r});return this.tensorTrackersById.set(a,new dn(this,o)),this.externalTensors.add(o),a}async getCachedTensor(e,t,n,r,i,a,o){let s=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(s,t,n)){I(`verbose`,()=>`[WebNN] Reusing tensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}`);let i=this.freeTensors.splice(r,1)[0];return i.sessionId=e,i}I(`verbose`,()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}}`);let c=await s.createTensor({dataType:o??t,shape:n,dimensions:n,usage:r,writable:i,readable:a});return new un({sessionId:e,context:s,tensor:c,dataType:t,shape:n,fallbackDataType:o})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},pn=(...e)=>new fn(...e)}),vn=p(()=>{"use strict";F(),vt(),tn(),mn(),qt(),hn=/* @__PURE__ */ new Map([[1,`float32`],[10,`float16`],[6,`int32`],[12,`uint32`],[7,`int64`],[13,`uint64`],[22,`int4`],[21,`uint4`],[3,`int8`],[2,`uint8`],[9,`uint8`]]),gn=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length===r.length&&n.every((n,i)=>n===r[i]&&e[n]===t[n])},_n=class{constructor(e){this.tensorManager=pn(this),this.mlContextBySessionId=/* @__PURE__ */ new Map,this.sessionIdsByMLContext=/* @__PURE__ */ new Map,this.mlContextCache=[],this.sessionGraphInputs=/* @__PURE__ */ new Map,this.sessionGraphOutputs=/* @__PURE__ */ new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=/* @__PURE__ */ new Map,this.mlOpSupportLimitsBySessionId=/* @__PURE__ */ new Map,Gt(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw Error(`No active session`);return this.activeSessionId}onRunStart(e){I(`verbose`,()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){I(`verbose`,()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let e of t)I(`verbose`,()=>`[WebNN] releasing temporary tensor {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let t=this.mlContextCache.findIndex(t=>t.gpuDevice===e);if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:t}),t}}if(e===void 0){let e=this.mlContextCache.findIndex(e=>e.options===void 0&&e.gpuDevice===void 0);if(e!==-1)return this.mlContextCache[e].mlContext;{let e=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:e}),e}}let t=this.mlContextCache.findIndex(t=>gn(t.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:t}),t}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=/* @__PURE__ */ new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let e=this.mlContextCache.findIndex(e=>e.mlContext===t);e!==-1&&this.mlContextCache.splice(e,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){I(`verbose`,()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,r,i){let a=hn.get(n);if(!a)throw Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,r,i)}async createTemporaryTensor(e,t,n){I(`verbose`,()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let r=hn.get(t);if(!r)throw Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,r,n,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!N().shouldTransferToMLTensor)throw Error(`Trying to upload to a MLTensor while shouldTransferToMLTensor is false`);I(`verbose`,()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return en(n,t)}}registerMLTensor(e,t,n,r){let i=hn.get(n);if(!i)throw Error(`Unsupported ONNX data type: ${n}`);let a=this.tensorManager.registerTensor(e,t,i,r);return I(`verbose`,()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let r=hn.get(jt(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof r>`u`?!1:n?!!i?.input.dataTypes.includes(r):!!i?.output.dataTypes.includes(r)}flush(){}}}),yn=p(()=>{"use strict";}),kn=p(()=>{"use strict";qt(),yn(),bn=/* @__PURE__ */ new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[0xc00000,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[0x8000000,6],[0xa000000,6]]),xn=[],Sn=e=>Math.ceil(Number(e)/16)*16,Cn=e=>{for(let t=0;t<xn.length;t++){let n=xn[t];if(e<=n)return n}return Math.ceil(e/16)*16},wn=1,Tn=()=>wn++,En=async(e,t,n,r)=>{let i=Sn(n),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=e.getCommandEncoder();e.endComputePass(),o.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let s=a.getMappedRange();if(r){let e=r();return e.set(new Uint8Array(s,0,n)),e}return new Uint8Array(s.slice(0,n))}finally{a.destroy()}},Dn=class{constructor(e){this.backend=e,this.storageCache=/* @__PURE__ */ new Map,this.freeBuffers=/* @__PURE__ */ new Map,this.freeUniformBuffers=/* @__PURE__ */ new Map,this.buffersPending=[],this.capturedPendingBuffers=/* @__PURE__ */ new Map;for(let[e]of bn)xn.push(e),this.freeBuffers.set(e,[]),this.freeUniformBuffers.set(e,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,r=t.byteOffset,i=t.byteLength,a=Sn(i),o=this.storageCache.get(e);if(!o)throw Error(`gpu data for uploading does not exist`);if(Number(o.originalSize)!==i)throw Error(`inconsistent data size. gpu data size=${o.originalSize}, data size=${i}`);if(a===i&&r%4==0)this.backend.device.queue.writeBuffer(o.gpuData.buffer,0,n,r,i);else{let e=new Uint8Array(a);e.set(t),this.backend.device.queue.writeBuffer(o.gpuData.buffer,0,e,0,a)}I(`verbose`,()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw Error(`source gpu data for memcpy does not exist`);let r=this.storageCache.get(t);if(!r)throw Error(`destination gpu data for memcpy does not exist`);if(n.originalSize!==r.originalSize)throw Error(`inconsistent source and destination gpu data size`);let i=Sn(n.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(n.gpuData.buffer,0,r.gpuData.buffer,0,i)}registerExternalBuffer(e,t,n){let r;if(n){if(r=n[0],e===n[1])return I(`verbose`,()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=Tn();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:e},originalSize:t}),I(`verbose`,()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, registered.`),r}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),I(`verbose`,()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Cn(e),r,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let e=(i?this.freeBuffers:this.freeUniformBuffers).get(n);r=e&&e.length>0?e.pop():this.backend.device.createBuffer({size:n,usage:t})}else r=this.backend.device.createBuffer({size:n,usage:t});let o={id:Tn(),type:0,buffer:r};return this.storageCache.set(o.id,{gpuData:o,originalSize:Number(e)}),I(`verbose`,()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${o.id}`),o}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e==`bigint`?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw Error(`releasing data does not exist`)}return I(`verbose`,()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw Error(`data does not exist`);await En(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0){if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=bn.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(e=>{e.destroy()})}),this.storageCache=/* @__PURE__ */ new Map,this.freeBuffers=/* @__PURE__ */ new Map,this.freeUniformBuffers=/* @__PURE__ */ new Map,this.capturedPendingBuffers=/* @__PURE__ */ new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(e=>{e.destroy()}),this.capturedPendingBuffers.delete(e)),--this.sessionCount,this.sessionCount===0&&(I(`warning`,()=>`[WebGPU] Clearing webgpu buffer cache`),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.storageCache=/* @__PURE__ */ new Map)}},On=(...e)=>new Dn(...e)}),B=p(()=>{"use strict";An=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(`;`),this.key}},z=e=>new An(e)}),J=p(()=>{"use strict";F(),R(),jn=64,Mn=(e,t)=>{if(t===3)throw Error(`vec3 has same alignment as vec4, use vec4 instead`);switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:`f16`;case 1:return t>1?`vec${t}<f32>`:`f32`;case 6:return t>1?`vec${t}<i32>`:`i32`;case 12:return t>1?`vec${t}<u32>`:`u32`;case 7:if(t>1)throw Error(`currently not supported vecX of uint64 yet`);return[`vec2<u32>`,`i32`];case 13:if(t>1)throw Error(`currently not supported vecX of uint64 yet`);return[`vec2<u32>`,`u32`];case 9:if(t!==4)throw Error(`bool must be vec4`);return[`u32`,`vec4<bool>`];case 22:return`i32`;case 21:return`u32`;default:throw Error(`Unknown data type: ${e}`)}},V=(e,t=1)=>{let n=Mn(e,t);return typeof n==`string`?n:n[0]},H=(e,t=1)=>{let n=Mn(e,t);return typeof n==`string`?n:n[1]},U=(...e)=>{let t=[];return e.forEach(e=>{e.length!==0&&t.push({type:12,data:e},{type:12,data:L.computeStrides(e)})}),t},W=e=>e%4==0?4:e%2==0?2:1,Nn=(e=`f32`,t,n=`0`)=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,Pn=(e,t,n)=>e===`f32`?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,Fn=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,G=(e,t,n,r)=>e.startsWith(`uniforms.`)&&n>4?typeof t==`string`?r===`f16`?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:r===`f16`?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,In=(e,t,n,r,i)=>{let a=typeof n==`number`,o=a?n:n.length,s=[...Array(o).keys()],c=o<2?`u32`:o<=4?`vec${o}<u32>`:`array<u32, ${o}>`,l=Mn(t,i),u=typeof l==`string`?l:l[1],d={indices:c,value:u,storage:typeof l==`string`?l:l[0],tensor:t},f=e=>typeof e==`string`?e:`${e}u`,p={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},m=a?`uniforms.`:``,h=`${m}${e}_shape`,g=`${m}${e}_strides`,_=``;for(let e=0;e<o-1;e++)_+=`
    let dim${e} = current / ${G(g,e,o)};
    let rest${e} = current % ${G(g,e,o)};
    indices[${e}] = dim${e};
    current = rest${e};
    `;_+=`indices[${o-1}] = current;`;let v=o<2?``:`
  fn o2i_${e}(offset: u32) -> ${d.indices} {
    var indices: ${d.indices};
    var current = offset;
    ${_}
    return indices;
  }`,y=t=>(p.offsetToIndices=!0,o<2?t:`o2i_${e}(${t})`),b=[];if(o>=2)for(let e=o-1;e>=0;e--)b.push(`${G(g,e,o)} * (indices[${e}])`);let x=o<2?``:`
  fn i2o_${e}(indices: ${d.indices}) -> u32 {
    return ${b.join(`+`)};
  }`,S=t=>(p.indicesToOffset=!0,o<2?t:`i2o_${e}(${t})`),C=(...e)=>o===0?`0u`:`${d.indices}(${e.map(f).join(`,`)})`,w=(e,t)=>o<2?`${e}`:`${G(e,t,o)}`,T=(e,t,n)=>o<2?`${e}=${n};`:`${G(e,t,o)}=${n};`,E={},ee=(t,n)=>{p.broadcastedIndicesToOffset=!0;let r=`${n.name}broadcastedIndicesTo${e}Offset`;if(r in E)return`${r}(${t})`;let i=[];for(let e=o-1;e>=0;e--){let t=n.indicesGet(`outputIndices`,e+n.rank-o);i.push(`${w(g,e)} * (${t} % ${w(h,e)})`)}return E[r]=`fn ${r}(outputIndices: ${n.type.indices}) -> u32 {
             return ${i.length>0?i.join(`+`):`0u`};
           }`,`${r}(${t})`},D=(t,n)=>(()=>{if(d.storage===d.value)return`${e}[${t}]=${n};`;if(d.storage===`vec2<u32>`&&d.value===`i32`)return`${e}[${t}]=vec2<u32>(u32(${n}), select(0u, 0xFFFFFFFFu, ${n} < 0));`;if(d.storage===`vec2<u32>`&&d.value===`u32`)return`${e}[${t}]=vec2<u32>(u32(${n}), 0u);`;if(d.storage===`u32`&&d.value===`vec4<bool>`)return`${e}[${t}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${n}));`;throw Error(`not supported combination of storage type ${d.storage} and value type ${d.value} yet`)})(),O=t=>(()=>{if(d.storage===d.value)return`${e}[${t}]`;if(d.storage===`vec2<u32>`&&d.value===`i32`)return`i32(${e}[${t}].x)`;if(d.storage===`vec2<u32>`&&d.value===`u32`)return`u32(${e}[${t}].x)`;if(d.storage===`u32`&&d.value===`vec4<bool>`)return`vec4<bool>(bool(${e}[${t}] & 0xFFu), bool(${e}[${t}] & 0xFF00u), bool(${e}[${t}] & 0xFF0000u), bool(${e}[${t}] & 0xFF000000u))`;throw Error(`not supported combination of storage type ${d.storage} and value type ${d.value} yet`)})(),te=o<2?``:`
  fn get_${e}ByIndices(indices: ${d.indices}) -> ${u} {
    return ${O(`i2o_${e}(indices)`)};
  }`,k=o<2?``:(()=>{let t=s.map(e=>`d${e}: u32`).join(`, `),n=s.map(e=>`d${e}`).join(`, `);return`
  fn get_${e}(${t}) -> ${u} {
    return get_${e}ByIndices(${C(n)});
  }`})(),ne=(...t)=>{if(t.length!==o)throw Error(`indices length must be ${o}`);let n=t.map(f).join(`,`);return o===0?O(`0u`):o===1?O(n[0]):(p.get=!0,p.getByIndices=!0,p.indicesToOffset=!0,`get_${e}(${n})`)},re=t=>o<2?O(t):(p.getByIndices=!0,p.indicesToOffset=!0,`get_${e}ByIndices(${t})`),ie=o<2?``:`
  fn set_${e}ByIndices(indices: ${d.indices}, value: ${u}) {
    ${D(`i2o_${e}(indices)`,`value`)}
  }`,A=o<2?``:(()=>{let t=s.map(e=>`d${e}: u32`).join(`, `),n=s.map(e=>`d${e}`).join(`, `);return`
  fn set_${e}(${t}, value: ${u}) {
    set_${e}ByIndices(${C(n)}, value);
  }`})();return{impl:()=>{let e=[],t=!1;return p.offsetToIndices&&(e.push(v),t=!0),p.indicesToOffset&&(e.push(x),t=!0),p.broadcastedIndicesToOffset&&(Object.values(E).forEach(t=>e.push(t)),t=!0),p.set&&(e.push(A),t=!0),p.setByIndices&&(e.push(ie),t=!0),p.get&&(e.push(k),t=!0),p.getByIndices&&(e.push(te),t=!0),!a&&t&&e.unshift(`const ${h} = ${d.indices}(${n.join(`,`)});`,`const ${g} = ${d.indices}(${L.computeStrides(n).join(`,`)});`),e.join(`
`)},type:d,offsetToIndices:y,indicesToOffset:S,broadcastedIndicesToOffset:ee,indices:C,indicesGet:w,indicesSet:T,set:(...t)=>{if(t.length!==o+1)throw Error(`indices length must be ${o}`);let n=t[o];if(typeof n!=`string`)throw Error(`value must be string`);let r=t.slice(0,o).map(f).join(`,`);return o===0?D(`0u`,n):o===1?D(r[0],n):(p.set=!0,p.setByIndices=!0,p.indicesToOffset=!0,`set_${e}(${r}, ${n})`)},setByOffset:D,setByIndices:(t,n)=>o<2?D(t,n):(p.setByIndices=!0,p.indicesToOffset=!0,`set_${e}ByIndices(${t}, ${n});`),get:ne,getByOffset:O,getByIndices:re,usage:r,name:e,strides:g,shape:h,rank:o}},K=(e,t,n,r=1)=>In(e,t,n,`input`,r),q=(e,t,n,r=1)=>In(e,t,n,`output`,r),Ln=(e,t,n)=>In(e,t,n,`atomicOutput`,1),Rn=(e,t,n,r=1)=>In(e,t,n,`internal`,r),zn=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e==`number`?`${e}u`:e}) { return; }`}mainStart(e=jn){let t=typeof e==`number`?e:e[0],n=typeof e==`number`?1:e[1],r=typeof e==`number`?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*r>this.limits.maxComputeInvocationsPerWorkgroup)throw Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1;return`@compute @workgroup_size(${t}, ${n}, ${r})
  fn main(${i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`}) {
    ${i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*r}u + local_idx;`}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith(`uniforms.`)&&this.uniforms.push({name:e.shape.replace(`uniforms.`,``),type:`u32`,length:e.rank}),e.strides.startsWith(`uniforms.`)&&this.uniforms.push({name:e.strides.replace(`uniforms.`,``),type:`u32`,length:e.rank}))}declareVariable(e,t){if(e.usage===`internal`)throw Error(`cannot use internal variable with declareVariable(). use registerInternalVariables() instead.`);this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage===`input`?`read`:`read_write`,r=e.usage===`atomicOutput`?`atomic<i32>`:e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${r}>;`}declareVariables(...e){return e.map(e=>this.declareVariable(e,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!==`internal`)throw Error(`cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.`);this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(e=>this.registerInternalVariable(e)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return``;let e=[];for(let{name:t,type:n,length:r}of this.uniforms)if(r&&r>4)n===`f16`?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(r/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(r/4)}>`);else{let i=r==null||r===1?n:`vec${r}<${n}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(`, `)} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=e=>[12,10,1,6][[`u32`,`f16`,`f32`,`i32`].indexOf(e)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Bn=(e,t)=>new zn(e,t)}),Xn=p(()=>{"use strict";F(),R(),B(),J(),Vn=(e,t)=>{if(!e||e.length!==1)throw Error(`Transpose requires 1 input.`);if(t.length!==0&&t.length!==e[0].dims.length)throw Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Hn=(e,t)=>t.length===0?[...Array(e).keys()].reverse():t,Un=(e,t)=>L.sortBasedOnPerm(e,Hn(e.length,t)),Wn=(e,t,n,r)=>{let i=`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let n=0;n<t;++n)i+=`a[${e[n]}]=i[${n}];`;return i+=`return a;}`},Gn=(e,t)=>{let n=[],r=[];for(let i=0;i<e.length;++i)e[i]!==1&&n.push(e[i]),e[t[i]]!==1&&r.push(t[i]);return{newShape:n,newPerm:r}},Kn=(e,t)=>{let n=0;for(let r=0;r<e.length;++r)if(t[e[r]]!==1){if(e[r]<n)return!1;n=e[r]}return!0},qn=(e,t)=>{let n=e.dataType,r=e.dims.length,i=Hn(r,t),a=Un(e.dims,i),o=e.dims,s=a,c=r<2||Kn(i,e.dims),l;if(c)return l=e=>{let t=K(`input`,n,o,4),r=q(`output`,n,s,4);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    output[global_idx] = input[global_idx];
  }`},{name:`TransposeCopy`,shaderCache:{inputDependencies:[`type`]},getRunData:()=>{let t=L.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(t/64/4)},programUniforms:[{type:12,data:Math.ceil(t/4)}]}},getShaderSource:l};let{newShape:u,newPerm:d}=Gn(e.dims,i),f=L.areEqual(d,[2,3,1]),p=L.areEqual(d,[3,1,2]);return u.length===2||f||p?(o=f?[u[0],u[1]*u[2]]:p?[u[0]*u[1],u[2]]:u,s=[o[1],o[0]],l=e=>{let t=K(`a`,n,o.length),r=q(`output`,n,s.length);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,r)}
  var<workgroup> tile : array<array<${r.type.value}, 17>, 16>;
  ${e.mainStart([16,16,1])}
    let stride = (uniforms.output_shape[1] - 1) / 16 + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * 16u + local_id.x;
    let input_row = workgroup_id_x * 16u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${t.getByIndices(`${t.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * 16u + local_id.x;
    let output_row = workgroup_id_y * 16u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${r.setByIndices(`${r.type.indices}(output_row, output_col)`,`tile[local_id.x][local_id.y]`)}
    }
  }`},{name:`TransposeShared`,shaderCache:{inputDependencies:[`type`]},getRunData:()=>{let t=L.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(s[1]/16),y:Math.ceil(s[0]/16)},programUniforms:[{type:12,data:t},...U(o,s)]}},getShaderSource:l}):(l=e=>{let t=K(`a`,n,o.length),a=q(`output`,n,s.length);return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(t,a)}

  ${Wn(i,r,t,a)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let indices = ${a.offsetToIndices(`global_idx`)};
    let aIndices = perm(indices);

    ${a.setByOffset(`global_idx`,t.getByIndices(`aIndices`))}
  }`},{name:`Transpose`,shaderCache:{hint:`${t}`,inputDependencies:[`rank`]},getRunData:()=>{let t=L.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(t/64)},programUniforms:[{type:12,data:t},...U(o,s)]}},getShaderSource:l})},Jn=(e,t)=>{Vn(e.inputs,t.perm),e.compute(qn(e.inputs[0],t.perm))},Yn=e=>z({perm:e.perm})}),vr=p(()=>{"use strict";F(),R(),J(),Gr(),Xn(),Zn={max:`select(bestValue, candidate, candidate > bestValue)`,min:`select(bestValue, candidate, candidate < bestValue)`,mean:`bestValue + candidate`,sum:`bestValue + candidate`,prod:`bestValue * candidate`,sumSquare:`bestValue + candidate * candidate`,logSumExp:`bestValue + exp(candidate)`,l1:`bestValue + abs(candidate)`,l2:`bestValue + candidate * candidate`,logSum:`bestValue + candidate`},Qn={max:`select(bestValue, candidate, candidate > bestValue)`,min:`select(bestValue, candidate, candidate < bestValue)`,mean:`bestValue + candidate`,sum:`bestValue + candidate`,prod:`bestValue * candidate`,sumSquare:`bestValue + candidate`,logSumExp:`bestValue + candidate`,l1:`bestValue + candidate`,l2:`bestValue + candidate`,logSum:`bestValue + candidate`},$n={max:`_A[offset]`,min:`_A[offset]`,mean:`0`,sum:`0`,prod:`1`,sumSquare:`0`,logSumExp:`0`,l1:`0`,l2:`0`,logSum:`0`},er={max:`bestValue`,min:`bestValue`,sum:`bestValue`,prod:`bestValue`,sumSquare:`bestValue`,logSumExp:`log(bestValue)`,l1:`bestValue`,l2:`sqrt(bestValue)`,logSum:`log(bestValue)`},tr=(e,t)=>{let n=[];for(let r=t-e;r<t;++r)n.push(r);return n},nr=(e,t)=>{let n=[],r=e.length;for(let i=0;i<r;i++)t.indexOf(i)===-1&&n.push(e[i]);return[n,t.map(t=>e[t])]},rr=(e,t)=>{let n=e.length+t.length,r=[],i=0;for(let a=0;a<n;a++)t.indexOf(a)===-1?r.push(e[i++]):r.push(1);return r},ir=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},ar=(e,t)=>{let n=[];if(!ir(e,t)){for(let r=0;r<t;++r)e.indexOf(r)===-1&&n.push(r);e.forEach(e=>n.push(e))}return n},or=(e,t,n,r,i,a,o)=>{let s=n[0].dims,c=L.size(a),l=L.size(o),u=K(`_A`,n[0].dataType,s),d=q(`output`,i,a),f=64;c===1&&(f=256);let p=`
          var<workgroup> aBestValues : array<f32, ${f}>;
       `;return{name:e,shaderCache:{hint:`${t};${f}`,inputDependencies:[`type`]},getShaderSource:e=>`
        ${e.registerUniform(`reduceSize`,`u32`).declareVariables(u,d)}
        ${p}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${e.mainStart(f)}

          let outputIndex = global_idx / ${f};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${$n[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${f}) {
           let candidate = f32(${u.getByOffset(`offset + k`)});
           bestValue = ${Zn[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${f}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Qn[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${d.setByOffset(`outputIndex`,`${r===`mean`?`${d.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${d.type.storage}(${er[r]})`}`)};
         }
        }`,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:c},programUniforms:[{type:12,data:l}]})}},sr=(e,t,n,r)=>{let i=e.inputs.length===1?n:Sr(e.inputs,n),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((e,t)=>t));let o=L.normalizeAxes(a,e.inputs[0].dims.length),s=o,c=e.inputs[0],l=ar(s,e.inputs[0].dims.length);l.length>0&&(c=e.compute(qn(e.inputs[0],l),{inputs:[0],outputs:[-1]})[0],s=tr(s.length,c.dims.length));let[u,d]=nr(c.dims,s),f=u;i.keepDims&&(f=rr(u,o)),e.compute(or(t,i.cacheKey,[c],r,e.inputs[0].dataType,f,d),{inputs:[c]})},cr=(e,t)=>{sr(e,`ReduceMeanShared`,t,`mean`)},lr=(e,t)=>{sr(e,`ReduceL1Shared`,t,`l1`)},ur=(e,t)=>{sr(e,`ReduceL2Shared`,t,`l2`)},dr=(e,t)=>{sr(e,`ReduceLogSumExpShared`,t,`logSumExp`)},fr=(e,t)=>{sr(e,`ReduceMaxShared`,t,`max`)},pr=(e,t)=>{sr(e,`ReduceMinShared`,t,`min`)},mr=(e,t)=>{sr(e,`ReduceProdShared`,t,`prod`)},hr=(e,t)=>{sr(e,`ReduceSumShared`,t,`sum`)},gr=(e,t)=>{sr(e,`ReduceSumSquareShared`,t,`sumSquare`)},_r=(e,t)=>{sr(e,`ReduceLogSumShared`,t,`logSum`)}}),Gr=p(()=>{"use strict";F(),R(),B(),J(),vr(),yr=e=>{if(!e||e.length===0||e.length>2)throw Error(`Reduce op requires 1 or 2 inputs.`);if(e.length===2&&e[1].dims.length!==1)throw Error(`Invalid axes input dims.`)},br=e=>[``,``,`var value = ${e.getByIndices(`input_indices`)};`,``],xr=(e,t,n,r,i,a,o=!1,s=!1)=>{let c=[],l=n[0].dims,u=l.length,d=L.normalizeAxes(i,u),f=!s&&d.length===0;l.forEach((e,t)=>{f||d.indexOf(t)>=0?o&&c.push(1):c.push(e)});let p=c.length,m=L.size(c);return{name:e,shaderCache:t,getShaderSource:e=>{let t=[],i=K(`_A`,n[0].dataType,u),s=q(`output`,a,p),c=r(i,s,d),m=c[2];for(let e=0,n=0;e<u;e++)f||d.indexOf(e)>=0?(o&&n++,m=`for(var j${e}: u32 = 0; j${e} < ${l[e]}; j${e}++) {
                  ${c[2].includes(`last_index`)?`let last_index = j${e};`:``}
                  ${i.indicesSet(`input_indices`,e,`j${e}`)}
                  ${m}
                }`):(t.push(`${i.indicesSet(`input_indices`,e,s.indicesGet(`output_indices`,n))};`),n++);return`

        ${e.registerUniform(`output_size`,`u32`).declareVariables(i,s)}

        ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          var input_indices: ${i.type.indices};
          let output_indices = ${s.offsetToIndices(`global_idx`)};

          ${t.join(`
`)}
          ${c[0]}       // init ops for reduce max/min
          ${c[1]}
          ${m}
          ${c[3]}
          ${c.length===4?s.setByOffset(`global_idx`,`value`):c.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:c,dataType:a}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},...U(l,c)]})}},Sr=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(e=>n.push(Number(e))),z({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Cr=(e,t,n,r)=>{let i=e.inputs,a=i.length===1?n:Sr(i,n);e.compute(xr(t,{hint:a.cacheKey,inputDependencies:[`rank`]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?br:r,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},wr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceLogSum`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += ${e.getByIndices(`input_indices`)};`,`value = log(value);`])},Tr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceL1`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += abs(${e.getByIndices(`input_indices`)});`,``])},Er=(e,t)=>{yr(e.inputs),Cr(e,`ReduceL2`,t,(e,t)=>[`var t = ${t.type.value}(0); var value = ${t.type.value}(0);`,``,`t = ${e.getByIndices(`input_indices`)}; value += (t * t);`,`value = sqrt(value);`])},Dr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceLogSumExp`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += exp(${e.getByIndices(`input_indices`)});`,`value = log(value);`])},Or=(e,t)=>{yr(e.inputs),Cr(e,`ReduceMax`,t,(e,t,n)=>{let r=[];for(let t=0;t<e.rank;t++)(n.indexOf(t)>=0||n.length===0)&&r.push(e.indicesSet(`input_indices`,t,0));return[`${r.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};`,`value = max(value, ${e.getByIndices(`input_indices`)});`,``]})},kr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceMean`,t,(t,n,r)=>{let i=1;for(let n=0;n<t.rank;n++)(r.indexOf(n)>=0||r.length===0)&&(i*=e.inputs[0].dims[n]);return[`var sum = f32(0);`,``,`sum += f32(${t.getByIndices(`input_indices`)});`,`let value = ${n.type.value}(sum / ${i});`]})},Ar=(e,t)=>{yr(e.inputs),Cr(e,`ReduceMin`,t,(e,t,n)=>{let r=[];for(let t=0;t<e.rank;t++)(n.indexOf(t)>=0||n.length===0)&&r.push(`input_indices[${t}] = 0;`);return[`${r.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};`,`value = min(value, ${e.getByIndices(`input_indices`)});`,``]})},jr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceProd`,t,(e,t)=>[`var value = ${t.type.storage}(1);`,``,`value *= ${e.getByIndices(`input_indices`)};`,``])},Mr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceSum`,t,(e,t)=>[`var value = ${t.type.storage}(0);`,``,`value += ${e.getByIndices(`input_indices`)};`,``])},Nr=(e,t)=>{yr(e.inputs),Cr(e,`ReduceSumSquare`,t,(e,t)=>[`var t = ${t.type.value}(0); var value = ${t.type.value}(0);`,``,`t = ${e.getByIndices(`input_indices`)}; value += t * t;`,``])},Pr=(e,t,n)=>{if(t.length===0)return n;let r=1,i=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?r*=e[n]:i*=e[n];return i<32&&r>1024},Fr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?kr(e,t):cr(e,t)},Ir=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Tr(e,t):lr(e,t)},Lr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Er(e,t):ur(e,t)},Rr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dr(e,t):dr(e,t)},zr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Or(e,t):fr(e,t)},Br=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ar(e,t):pr(e,t)},Vr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?jr(e,t):mr(e,t)},Hr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Mr(e,t):hr(e,t)},Ur=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nr(e,t):gr(e,t)},Wr=(e,t)=>{Pr(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wr(e,t):_r(e,t)}}),Xr=p(()=>{"use strict";F(),B(),Gr(),Kr=e=>{if(!e||e.length===0||e.length>2)throw Error(`ArgMinMaxOp op requires 1 or 2 inputs.`);if(e[0].dataType!==1)throw Error(`Invalid input type.`)},qr=(e,t)=>{Kr(e.inputs),e.compute(xr(`ArgMin`,{hint:t.cacheKey,inputDependencies:[`rank`]},[e.inputs[0]],(e,n,r)=>{let i=[];for(let t=0;t<e.rank;t++)(r.indexOf(t)>=0||r.length===0)&&i.push(`input_indices[${t}] = 0;`);return[`${i.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};
var best_index : i32 = 0;`,`if (${e.getByIndices(`input_indices`)} ${t.selectLastIndex>0?`<=`:`<`} value) {
         value = ${e.getByIndices(`input_indices`)};
         best_index = i32(last_index);
       }`,``,n.setByOffset(`global_idx`,`best_index`)]},[t.axis],7,t.keepDims),{inputs:[0]})},Jr=(e,t)=>{Kr(e.inputs),e.compute(xr(`argMax`,{hint:t.cacheKey,inputDependencies:[`rank`]},[e.inputs[0]],(e,n,r)=>{let i=[];for(let t=0;t<e.rank;t++)(r.indexOf(t)>=0||r.length===0)&&i.push(`input_indices[${t}] = 0;`);return[`${i.join(`
`)}`,`var value = ${e.getByIndices(`input_indices`)};
var best_index : i32 = 0;`,`if (${e.getByIndices(`input_indices`)} ${t.selectLastIndex>0?`>=`:`>`} value) {
         value = ${e.getByIndices(`input_indices`)};
         best_index = i32(last_index);
       }`,``,n.setByOffset(`global_idx`,`best_index`)]},[t.axis],7,t.keepDims),{inputs:[0]})},Yr=e=>z(e)}),ai=p(()=>{"use strict";F(),R(),yn(),J(),Zr=(e,t)=>{let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5];if(o&&s)throw Error(`Attention cannot have both past and attention_bias`);if(n.dims.length!==3)throw Error(`Input "input" must have 3 dimensions`);let c=n.dims[0],l=n.dims[1],u=n.dims[2];if(i.dims.length!==1)throw Error(`Input "bias" is expected to have 1 dimensions`);if(r.dims.length!==2)throw Error(`Input "weights" is expected to have 2 dimensions`);if(r.dims[0]!==u)throw Error(`Input 1 dimension 0 should have same length as dimension 2 of input 0`);if(i.dims[0]!==r.dims[1])throw Error(`Input "bias" dimension 0 should have same length as dimension 1 of input "weights"`);let d=i.dims[0]/3,f=d,p=f;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw Error(`qkv_hidden_sizes attribute should have 3 elements`);for(let e of t.qkvHiddenSizes)if(e%t.numHeads!==0)throw Error(`qkv_hidden_sizes should be divisible by num_heads`);d=t.qkvHiddenSizes[0],f=t.qkvHiddenSizes[1],p=t.qkvHiddenSizes[2]}let m=l;if(d!==f)throw Error(`qkv_hidden_sizes first element should be same as the second`);if(i.dims[0]!==d+f+p)throw Error(`Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes`);let h=0;if(o){if(f!==p)throw Error(`Input "past" expect k_hidden_size == v_hidden_size`);if(o.dims.length!==5)throw Error(`Input "past" must have 5 dimensions`);if(o.dims[0]!==2)throw Error(`Input "past" first dimension must be 2`);if(o.dims[1]!==c)throw Error(`Input "past" second dimension must be batch_size`);if(o.dims[2]!==t.numHeads)throw Error(`Input "past" third dimension must be num_heads`);if(o.dims[4]!==f/t.numHeads)throw Error(`Input "past" fifth dimension must be k_hidden_size / num_heads`);t.pastPresentShareBuffer||(h=o.dims[3])}let g=m+h;if(a)throw Error(`Mask not supported`);if(o)throw Error(`past is not supported`);if(s){if(s.dims.length!==4)throw Error(`Input "attention_bias" must have 4 dimensions`);if(s.dims[0]!==c||s.dims[1]!==t.numHeads||s.dims[2]!==l||s.dims[3]!==g)throw Error(`Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)`)}return{batchSize:c,sequenceLength:l,pastSequenceLength:h,kvSequenceLength:m,totalSequenceLength:g,maxSequenceLength:-1,inputHiddenSize:u,hiddenSize:d,vHiddenSize:p,headSize:Math.floor(d/t.numHeads),vHeadSize:Math.floor(p/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:0,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Qr=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset(`0`)});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset(`batchIdx`)}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?`let past_sequence_length = uniforms.past_sequence_length`:``};
    let present_sequence_length = total_sequence_length;
    `,$r=(e,t,n,r,i,a,o,s)=>{let c=W(o?1:a),l=64,u=a/c;u<l&&(l=32);let d=Math.ceil(a/c/l),f=[{type:12,data:t},{type:12,data:n},{type:12,data:r},{type:12,data:i},{type:12,data:u},{type:12,data:d}],p=V(e.dataType,c),m=H(1,c),h=[`type`];return o&&h.push(`type`),s&&h.push(`type`),{name:`AttentionProbsSoftmax`,shaderCache:{hint:`${l};${p};${c}`,inputDependencies:h},getShaderSource:t=>{let n=q(`x`,e.dataType,e.dims,c),r=[n],i=o?K(`seq_lens`,o.dataType,o.dims):void 0;i&&r.push(i);let a=s?K(`total_sequence_length_input`,s.dataType,s.dims):void 0;a&&r.push(a);let u=H(e.dataType);return`
  var<workgroup> thread_max: array<f32, ${l}>;
  var<workgroup> thread_sum: array<f32, ${l}>;
  ${t.registerUniforms([{name:`batch_size`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`past_sequence_length`,type:`u32`},{name:`sequence_length`,type:`u32`},{name:`total_sequence_length`,type:`u32`},{name:`elements_per_thread`,type:`u32`}]).declareVariables(...r)}
  ${t.mainStart([l,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Qr(i,a,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${l}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${o?`u32(past_sequence_length + workgroup_id.y + 1)`:`total_sequence_length`};
    var thread_max_vector = ${m}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${m}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(c){case 1:return`thread_max_vector`;case 2:return`max(thread_max_vector.x, thread_max_vector.y)`;case 4:return`max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))`;default:throw Error(`Unsupported components: ${c}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${l}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${m}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${m}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(c){case 1:return`sum_vector`;case 2:return`sum_vector.x + sum_vector.y`;case 4:return`sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w`;default:throw Error(`Unsupported components: ${c}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${l}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${n.type.value}(${u}(1.0) / ${u}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${m}(x[offset + i]);
        x[offset + i] = ${n.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${o?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${n.type.value}(${u}(0));
        }`:``};
  }`},getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*n},programUniforms:f})}},ei=(e,t,n,r,i,a,o,s,c)=>{let l=o+a.kvSequenceLength,u=[a.batchSize,a.numHeads,a.sequenceLength,l],d=e>1&&r,f=a.kvNumHeads?a.kvNumHeads:a.numHeads,p=d?[a.batchSize,f,l,a.headSize]:void 0,m=a.nReps?a.nReps:1,h=a.scale===0?1/Math.sqrt(a.headSize):a.scale,g=W(a.headSize),_=a.headSize/g,v={x:Math.ceil(l/12),y:Math.ceil(a.sequenceLength/12),z:a.batchSize*a.numHeads},y=[{type:12,data:a.sequenceLength},{type:12,data:_},{type:12,data:l},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:h},{type:12,data:o},{type:12,data:a.kvSequenceLength},{type:12,data:m}],b=d&&r&&L.size(r.dims)>0,x=[`type`,`type`];b&&x.push(`type`),i&&x.push(`type`),s&&x.push(`type`),c&&x.push(`type`);let S=[{dims:u,dataType:t.dataType,gpuDataType:0}];return d&&S.push({dims:p,dataType:t.dataType,gpuDataType:0}),{name:`AttentionProbs`,shaderCache:{hint:`${g};${i!==void 0};${r!==void 0};${e}`,inputDependencies:x},getRunData:()=>({outputs:S,dispatchGroup:v,programUniforms:y}),getShaderSource:e=>{let a=K(`q`,t.dataType,t.dims,g),o=[a,K(`key`,n.dataType,n.dims,g)];if(b){let e=K(`past_key`,r.dataType,r.dims,g);o.push(e)}i&&o.push(K(`attention_bias`,i.dataType,i.dims));let l=s?K(`seq_lens`,s.dataType,s.dims):void 0;l&&o.push(l);let f=c?K(`total_sequence_length_input`,c.dataType,c.dims):void 0;f&&o.push(f);let h=q(`output`,t.dataType,u),_=[h];d&&_.push(q(`present_key`,t.dataType,p,g));let v=H(1,g);return`
  const TILE_SIZE = 12u;

  var<workgroup> tileQ: array<${a.type.storage}, 144>;
  var<workgroup> tileK: array<${a.type.storage}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`alpha`,type:`f32`},{name:`past_sequence_length`,type:`u32`},{name:`kv_sequence_length`,type:`u32`},{name:`n_reps`,type:`u32`}]).declareVariables(...o,..._)}
  ${e.mainStart([12,12,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${m===1?`headIdx`:`headIdx / uniforms.n_reps`};
    let kv_num_heads = ${m===1?`uniforms.num_heads`:`uniforms.num_heads / uniforms.n_reps`};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Qr(l,f,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${b&&d?`let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;`:``};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${d?`let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;`:``}
    var value = ${v}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${b&&d?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${d?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:``}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${v}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(g){case 1:return`value`;case 2:return`value.x + value.y`;case 4:return`value.x + value.y + value.z + value.w`;default:throw Error(`Unsupported components: ${g}`)}})()};
        output[outputIdx] = ${h.type.value} (sum * uniforms.alpha) + ${i?`attention_bias[outputIdx]`:`0.0`};
    }
  }`}}},ti=(e,t,n,r,i,a,o=void 0,s=void 0)=>{let c=a+i.kvSequenceLength,l=i.nReps?i.nReps:1,u=i.vHiddenSize*l,d=e>1&&r,f=i.kvNumHeads?i.kvNumHeads:i.numHeads,p=d?[i.batchSize,f,c,i.headSize]:void 0,m=[i.batchSize,i.sequenceLength,u],h={x:Math.ceil(i.vHeadSize/12),y:Math.ceil(i.sequenceLength/12),z:i.batchSize*i.numHeads},g=[{type:12,data:i.sequenceLength},{type:12,data:c},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:u},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:l}],_=d&&r&&L.size(r.dims)>0,v=[`type`,`type`];_&&v.push(`type`),o&&v.push(`type`),s&&v.push(`type`);let y=[{dims:m,dataType:t.dataType,gpuDataType:0}];return d&&y.push({dims:p,dataType:t.dataType,gpuDataType:0}),{name:`AttentionScore`,shaderCache:{hint:`${r!==void 0};${e}`,inputDependencies:v},getRunData:()=>({outputs:y,dispatchGroup:h,programUniforms:g}),getShaderSource:e=>{let i=K(`probs`,t.dataType,t.dims),a=[i,K(`v`,n.dataType,n.dims)];_&&a.push(K(`past_value`,r.dataType,r.dims));let c=o?K(`seq_lens`,o.dataType,o.dims):void 0;o&&a.push(c);let u=s?K(`total_sequence_length_input`,s.dataType,s.dims):void 0;s&&a.push(u);let f=[q(`output`,t.dataType,m)];return d&&f.push(q(`present_value`,t.dataType,p)),`
  const TILE_SIZE = 12u;
  var<workgroup> tileQ: array<${i.type.value}, 144>;
  var<workgroup> tileV: array<${i.type.value}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`v_hidden_size`,type:`u32`},{name:`past_sequence_length`,type:`u32`},{name:`kv_sequence_length`,type:`u32`},{name:`n_reps`,type:`u32`}]).declareVariables(...a,...f)}
  ${e.mainStart([12,12,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${l===1?`headIdx`:`headIdx / uniforms.n_reps`};
   let kv_num_heads = ${l===1?`uniforms.num_heads`:`uniforms.num_heads / uniforms.n_reps`};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Qr(c,u,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${_&&d?`let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;`:``};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${d?`let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;`:``}
   var value = ${i.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${_&&d?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${d?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:``}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`}}},ni=(e,t,n,r,i,a,o,s,c,l,u=void 0,d=void 0)=>{let f=Math.min(e.outputCount,1+ +!!o+ +!!s),p=f>1?o:void 0,m=f>1?s:void 0,h=f>1?l.pastSequenceLength:0,g=h+l.kvSequenceLength,_=c&&L.size(c.dims)>0?c:void 0,v=[t,n];p&&L.size(p.dims)>0&&v.push(p),_&&v.push(_),u&&v.push(u),d&&v.push(d);let y=e.compute(ei(f,t,n,p,_,l,h,u,d),{inputs:v,outputs:f>1?[-1,1]:[-1]})[0];e.compute($r(y,l.batchSize,l.numHeads,h,l.sequenceLength,g,u,d),{inputs:u&&d?[y,u,d]:[y],outputs:[]});let b=[y,r];m&&L.size(m.dims)>0&&b.push(m),u&&b.push(u),d&&b.push(d),e.compute(ti(f,y,r,m,l,h,u,d),{inputs:b,outputs:f>1?[0,2]:[0]})},ri=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],r=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,o={x:Math.ceil(t.headSize/12),y:Math.ceil(t.sequenceLength/12),z:t.batchSize*t.numHeads},s=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}];return e.compute({name:`AttentionPrepare`,shaderCache:{inputDependencies:[`type`,`type`,`type`]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:e=>{let t=q(`output_q`,s[0].dataType,n),r=q(`output_k`,s[0].dataType,n),i=q(`output_v`,s[0].dataType,n),a=K(`input`,s[0].dataType,s[0].dims),o=K(`weight`,s[1].dataType,s[1].dims),c=K(`bias`,s[2].dataType,s[2].dims),l=a.type.storage;return`
  const TILE_SIZE = 12u;
  var<workgroup> tileInput: array<${l}, 144>;
  var<workgroup> tileWeightQ: array<${l}, 144>;
  var<workgroup> tileWeightK: array<${l}, 144>;
  var<workgroup> tileWeightV: array<${l}, 144>;
  ${e.registerUniforms([{name:`M`,type:`u32`},{name:`K`,type:`u32`},{name:`N`,type:`u32`},{name:`num_heads`,type:`u32`},{name:`head_size`,type:`u32`},{name:`hidden_size`,type:`u32`},{name:`ldb`,type:`u32`}]).declareVariables(a,o,c,t,r,i)}
  ${e.mainStart([12,12,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${l}(0);
    var valueK = ${l}(0);
    var valueV = ${l}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`}},{inputs:s,outputs:[-1,-1,-1]})},ii=(e,t)=>{let n=Zr(e.inputs,t),[r,i,a]=ri(e,n);return ni(e,r,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),ui=p(()=>{"use strict";M(),F(),R(),B(),J(),oi=(e,t)=>{if(!e||e.length!==5)throw Error(`BatchNormalization requires 5 inputs`);let n=(e,t,n)=>{let r=t.length;if(r!==e.length)throw Error(`${n}: num dimensions != ${r}`);t.forEach((t,r)=>{if(t!==e[r])throw Error(`${n}: dim[${r}] do not match`)})};if(e[0].dims.length>1){let r=t.format===`NHWC`?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,r,`Invalid input scale`),n(e[2].dims,r,`Invalid input B`),n(e[3].dims,r,`Invalid input mean`),n(e[4].dims,r,`Invalid input var`)}else n(e[1].dims,[1],`Invalid input scale`),n(e[2].dims,[1],`Invalid input B`),n(e[3].dims,[1],`Invalid input mean`),n(e[4].dims,[1],`Invalid input var`)},si=(e,t)=>{let{epsilon:n,spatial:r,format:i}=t,a=e[0].dims,o=r?W(a[a.length-1]):1,s=i===`NHWC`&&a.length>1?o:1,c=L.size(a)/o,l=r,u=l?a.length:a,d=K(`x`,e[0].dataType,e[0].dims,o),f=K(`scale`,e[1].dataType,e[1].dims,s),p=K(`bias`,e[2].dataType,e[2].dims,s),m=K(`inputMean`,e[3].dataType,e[3].dims,s),h=K(`inputVar`,e[4].dataType,e[4].dims,s),g=q(`y`,e[0].dataType,u,o),_=()=>{let e=``;if(r)e=`let cOffset = ${a.length===1?`0u`:i===`NHWC`?`outputIndices[${a.length-1}] / ${o}`:`outputIndices[1]`};`;else if(i===`NCHW`)e=`
            ${g.indicesSet(`outputIndices`,`0`,`0`)}
            let cOffset = ${g.indicesToOffset(`outputIndices`)};`;else{e=`var cIndices = ${f.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let t=1;t<f.rank;t++)e+=`cIndices[${t}] = outputIndices[${t}];`;e+=`let cOffset = ${f.indicesToOffset(`cIndices`)};`}return e};return{name:`BatchNormalization`,shaderCache:{hint:`${t.epsilon}_${t.format}_${r}_${o}`,inputDependencies:l?[`rank`,`type`,`type`,`type`,`type`]:void 0},getShaderSource:e=>`
  const epsilon = ${n};
  ${e.registerUniform(`outputSize`,`u32`).declareVariables(d,f,p,m,h,g)}
  ${e.mainStart()}
  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
    var outputIndices = ${g.offsetToIndices(`global_idx * ${o}`)};
    ${_()}
    let scale = ${f.getByOffset(`cOffset`)};
    let bias = ${p.getByOffset(`cOffset`)};
    let inputMean = ${m.getByOffset(`cOffset`)};
    let inputVar = ${h.getByOffset(`cOffset`)};
    let x = ${d.getByOffset(`global_idx`)};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${g.setByOffset(`global_idx`,`value`)}
  }`,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:l?[{type:12,data:c},...U(a)]:[{type:12,data:c}]})}},ci=e=>z(e),li=(e,t)=>{let{inputs:n,outputCount:r}=e,i=ci({...t,outputCount:r});if(k.webgpu.validateInputContent&&oi(n,i),t.trainingMode)throw Error(`BatchNormalization trainingMode is not supported yet.`);e.compute(si(n,i))}}),mi=p(()=>{"use strict";R(),J(),di=e=>{if(e[0].dims.length!==3)throw Error(`input should have 3 dimensions`);if(![320,640,1280].includes(e[0].dims[2]))throw Error(`number of channels should be 320, 640 or 1280`);if(e[1].dims.length!==1)throw Error(`bias is expected to have 1 dimensions`);if(e[0].dims[2]!==e[1].dims[0])throw Error(`last dimension of input and bias are not the same`)},fi=e=>{let t=e[0].dims,n=e[0].dims[2],r=L.size(t)/4,i=e[0].dataType,a=K(`input`,i,t,4),o=K(`bias`,i,[n],4),s=K(`residual`,i,t,4),c=q(`output`,i,t,4);return{name:`BiasAdd`,getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:e=>`
  const channels = ${n}u / 4;
  ${e.declareVariables(a,o,s,c)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${a.getByOffset(`global_idx`)}
      + ${o.getByOffset(`global_idx % channels`)} + ${s.getByOffset(`global_idx`)};
    ${c.setByOffset(`global_idx`,`value`)}
  }`}},pi=e=>{di(e.inputs),e.compute(fi(e.inputs))}}),oa=p(()=>{"use strict";F(),R(),B(),J(),hi=(e,t,n,r,i,a,o)=>{let s=Math.ceil(t/4),c=``;c=typeof i==`string`?`${i}(a)`:i(`a`);let l=K(`inputData`,n,[s],4),u=q(`outputData`,r,[s],4),d=[{name:`vec_size`,type:`u32`}];return o&&d.push(...o),`
      ${e.registerUniforms(d).declareVariables(l,u)}

  ${a??``}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}

    let a = ${l.getByOffset(`global_idx`)};
    ${u.setByOffset(`global_idx`,c)}
  }`},Y=(e,t,n,r,i,a=e.dataType,o,s)=>{let c=[{type:12,data:Math.ceil(L.size(e.dims)/4)}];return o&&c.push(...o),{name:t,shaderCache:{hint:i,inputDependencies:[`type`]},getShaderSource:t=>hi(t,L.size(e.dims),e.dataType,a,n,r,s),getRunData:t=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(L.size(t[0].dims)/64/4)},programUniforms:c})}},gi=e=>{e.compute(Y(e.inputs[0],`Abs`,`abs`))},_i=e=>{e.compute(Y(e.inputs[0],`Acos`,`acos`))},vi=e=>{e.compute(Y(e.inputs[0],`Acosh`,`acosh`))},yi=e=>{e.compute(Y(e.inputs[0],`Asin`,`asin`))},bi=e=>{e.compute(Y(e.inputs[0],`Asinh`,`asinh`))},xi=e=>{e.compute(Y(e.inputs[0],`Atan`,`atan`))},Si=e=>{e.compute(Y(e.inputs[0],`Atanh`,`atanh`))},Ci=e=>z(e),wi=(e,t)=>{let n;switch(t.to){case 10:n=`vec4<f16>`;break;case 1:n=`vec4<f32>`;break;case 12:n=`vec4<u32>`;break;case 6:n=`vec4<i32>`;break;case 9:n=`vec4<bool>`;break;default:throw RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Y(e.inputs[0],`Cast`,n,void 0,t.cacheKey,t.to))},Ti=e=>{let t,n,r=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=r?e[1].getFloat32Array()[0]:-34028234663852886e22,n=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=r?e[1].getUint16Array()[0]:64511,n=i?e[2].getUint16Array()[0]:31743;break;default:throw Error(`Unsupport data type`)}return z({min:t,max:n})},Ei=(e,t)=>{let n=t||Ti(e.inputs),r=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`Clip`,e=>`clamp(${e}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:`min`,type:r},{name:`max`,type:r}]),{inputs:[0]})},Di=e=>{e.compute(Y(e.inputs[0],`Ceil`,`ceil`))},Oi=e=>{e.compute(Y(e.inputs[0],`Cos`,`cos`))},ki=e=>{e.compute(Y(e.inputs[0],`Cosh`,`cosh`))},Ai=e=>z(e),ji=(e,t)=>{let n=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`Elu`,e=>`elu_vf32(${e})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Mi=(e=`f32`)=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Ni=e=>{let t=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`Erf`,e=>`erf_vf32(${e})`,Mi(t)))},Pi=e=>{e.compute(Y(e.inputs[0],`Exp`,`exp`))},Fi=e=>{e.compute(Y(e.inputs[0],`Floor`,`floor`))},Ii=e=>{let t=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`Gelu`,e=>`0.5 * ${e} * (1.0 + erf_vf32(${e} * 0.7071067811865475))`,Mi(t)))},Li=(e,t)=>{let n=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`LeakyRelu`,e=>`select(leaky_relu_alpha_ * ${e}, ${e}, ${e} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Ri=e=>{e.compute(Y(e.inputs[0],`Not`,e=>`!${e}`))},zi=e=>{e.compute(Y(e.inputs[0],`Neg`,e=>`-${e}`))},Bi=e=>{e.compute(Y(e.inputs[0],`Reciprocal`,e=>`1.0/${e}`))},Vi=e=>{let t=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`Relu`,e=>`select(vec4<${t}>(0.0), ${e}, ${e} > vec4<${t}>(0.0))`))},Hi=e=>{e.compute(Y(e.inputs[0],`Sigmoid`,e=>`(1.0 / (1.0 + exp(-${e})))`))},Ui=e=>z(e),Wi=(e,t)=>{let n=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`HardSigmoid`,e=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${e} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},Gi=e=>{let t=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`HardSwish`,e=>`${e} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${e} + vec4<${t}>(0.5)))`))},Ki=e=>{e.compute(Y(e.inputs[0],`Sin`,`sin`))},qi=e=>{e.compute(Y(e.inputs[0],`Sinh`,`sinh`))},Ji=e=>{e.compute(Y(e.inputs[0],`Sqrt`,`sqrt`))},Yi=e=>{e.compute(Y(e.inputs[0],`Tan`,`tan`))},Xi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Zi=e=>{e.compute(Y(e.inputs[0],`Tanh`,Xi))},Qi=(e=`f32`)=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Xi(`v`)};
}
`,$i=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,ea=e=>{let t=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`FastGelu`,$i,Qi(t),void 0,e.inputs[0].dataType))},ta=(e,t)=>{let n=H(e.inputs[0].dataType);return e.compute(Y(e.inputs[0],`ThresholdedRelu`,e=>`select(vec4<${n}>(0.0), ${e}, ${e} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},na=e=>{e.compute(Y(e.inputs[0],`Log`,`log`))},ra=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,ia=e=>`quick_gelu_impl(${e})`,aa=(e,t)=>{let n=H(e.inputs[0].dataType);e.compute(Y(e.inputs[0],`QuickGelu`,ia,ra(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),ua=p(()=>{"use strict";R(),J(),oa(),sa=e=>{if(e[0].dims.length!==3)throw Error(`input should have 3 dimensions`);if(![2560,5120,10240].includes(e[0].dims[2]))throw Error(`hidden state should be 2560, 5120 or 10240`);if(e[1].dims.length!==1)throw Error(`bias is expected to have 1 dimensions`);if(e[0].dims[2]!==e[1].dims[0])throw Error(`last dimension of input and bias are not the same`)},ca=e=>{let t=e[0].dims.slice();t[2]/=2;let n=K(`input`,e[0].dataType,e[0].dims,4),r=K(`bias`,e[0].dataType,[e[0].dims[2]],4),i=q(`output`,e[0].dataType,t,4),a=L.size(t)/4,o=V(e[0].dataType);return{name:`BiasSplitGelu`,getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:t=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${t.declareVariables(n,r,i)}

  ${Mi(o)}

  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset(`global_idx`,`valueLeft * geluRight`)}
  }`}},la=e=>{sa(e.inputs),e.compute(ca(e.inputs))}}),wa=p(()=>{"use strict";F(),R(),J(),da=(e,t,n,r,i,a,o,s,c,l,u,d)=>{let f,p;typeof s==`string`?f=p=(e,t)=>`${s}((${e}),(${t}))`:typeof s==`function`?f=p=s:(f=s.scalar,p=s.vector);let m=q(`outputData`,u,r.length,4),h=K(`aData`,c,t.length,4),g=K(`bData`,l,n.length,4),_;if(i){if(a){let e=L.size(t)===1,r=L.size(n)===1,i=t.length>0&&t[t.length-1]%4==0,a=n.length>0&&n[n.length-1]%4==0;_=e||r?m.setByOffset(`global_idx`,p(e?`${h.type.value}(${h.getByOffset(`0`)}.x)`:h.getByOffset(`global_idx`),r?`${g.type.value}(${g.getByOffset(`0`)}.x)`:g.getByOffset(`global_idx`))):`
            let outputIndices = ${m.offsetToIndices(`global_idx * 4u`)};
            let offsetA = ${h.broadcastedIndicesToOffset(`outputIndices`,m)};
            let offsetB = ${g.broadcastedIndicesToOffset(`outputIndices`,m)};
            ${m.setByOffset(`global_idx`,p(o||i?h.getByOffset(`offsetA / 4u`):`${h.type.value}(${h.getByOffset(`offsetA / 4u`)}[offsetA % 4u])`,o||a?g.getByOffset(`offsetB / 4u`):`${g.type.value}(${g.getByOffset(`offsetB / 4u`)}[offsetB % 4u])`))}
          `}else _=m.setByOffset(`global_idx`,p(h.getByOffset(`global_idx`),g.getByOffset(`global_idx`)))}else{if(!a)throw Error(`no necessary to use scalar implementation for element-wise binary op implementation.`);let e=(e,t,n=``)=>{let r=`aData[indexA${t}][componentA${t}]`,i=`bData[indexB${t}][componentB${t}]`;return`
            let outputIndices${t} = ${m.offsetToIndices(`global_idx * 4u + ${t}u`)};
            let offsetA${t} = ${h.broadcastedIndicesToOffset(`outputIndices${t}`,m)};
            let offsetB${t} = ${g.broadcastedIndicesToOffset(`outputIndices${t}`,m)};
            let indexA${t} = offsetA${t} / 4u;
            let indexB${t} = offsetB${t} / 4u;
            let componentA${t} = offsetA${t} % 4u;
            let componentB${t} = offsetB${t} % 4u;
            ${e}[${t}] = ${n}(${f(r,i)});
          `};_=u===9?`
            var data = vec4<u32>(0);
            ${e(`data`,0,`u32`)}
            ${e(`data`,1,`u32`)}
            ${e(`data`,2,`u32`)}
            ${e(`data`,3,`u32`)}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${e(`outputData[global_idx]`,0)}
            ${e(`outputData[global_idx]`,1)}
            ${e(`outputData[global_idx]`,2)}
            ${e(`outputData[global_idx]`,3)}
          `}return`
        ${e.registerUniform(`vec_size`,`u32`).declareVariables(h,g,m)}

        ${d??``}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
        ${_}
      }`},fa=(e,t,n,r,i,a,o=n.dataType)=>{let s=n.dims.map(Number),c=r.dims.map(Number),l=!L.areEqual(s,c),u=s,d=L.size(s),f=!1,p=!1,m=[l];if(l){let e=Yt.calcShape(s,c,!1);if(!e)throw Error(`Can't perform binary op on the given tensors`);u=e.slice(),d=L.size(u);let t=L.size(s)===1,n=L.size(c)===1,r=s.length>0&&s[s.length-1]%4==0,i=c.length>0&&c[c.length-1]%4==0;m.push(t),m.push(n),m.push(r),m.push(i);let a=1;for(let e=1;e<u.length;e++){let t=s[s.length-e];if(t===c[c.length-e])a*=t;else break}a%4==0?(p=!0,f=!0):(t||n||r||i)&&(f=!0)}else f=!0;return m.push(f),{name:e,shaderCache:{hint:t+m.map(e=>e.toString()).join(`_`),inputDependencies:[`rank`,`rank`]},getShaderSource:e=>da(e,s,c,u,f,l,p,i,n.dataType,r.dataType,o,a),getRunData:()=>({outputs:[{dims:u,dataType:o}],dispatchGroup:{x:Math.ceil(d/64/4)},programUniforms:[{type:12,data:Math.ceil(L.size(u)/4)},...U(s,c,u)]})}},pa=(e,t,n,r,i,a)=>{e.compute(fa(t,i??``,e.inputs[0],e.inputs[1],n,r,a))},ma=e=>{pa(e,`Add`,(e,t)=>`${e}+${t}`)},ha=e=>{pa(e,`Div`,(e,t)=>`${e}/${t}`)},ga=e=>{pa(e,`Equal`,{scalar:(e,t)=>`u32(${e}==${t})`,vector:(e,t)=>`vec4<u32>(${e}==${t})`},void 0,void 0,9)},_a=e=>{pa(e,`Mul`,(e,t)=>`${e}*${t}`)},va=e=>{let t=K(`input`,e.inputs[0].dataType,e.inputs[0].dims).type.value;pa(e,`Pow`,{scalar:(e,t)=>`pow_custom(${e},${t})`,vector:(e,t)=>`pow_vector_custom(${e},${t})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t===`i32`?`round`:``}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},ya=e=>{pa(e,`Sub`,(e,t)=>`${e}-${t}`)},ba=e=>{pa(e,`Greater`,{scalar:(e,t)=>`u32(${e}>${t})`,vector:(e,t)=>`vec4<u32>(${e}>${t})`},void 0,void 0,9)},xa=e=>{pa(e,`Less`,{scalar:(e,t)=>`u32(${e}<${t})`,vector:(e,t)=>`vec4<u32>(${e}<${t})`},void 0,void 0,9)},Sa=e=>{pa(e,`GreaterOrEqual`,{scalar:(e,t)=>`u32(${e}>=${t})`,vector:(e,t)=>`vec4<u32>(${e}>=${t})`},void 0,void 0,9)},Ca=e=>{pa(e,`LessOrEqual`,{scalar:(e,t)=>`u32(${e}<=${t})`,vector:(e,t)=>`vec4<u32>(${e}<=${t})`},void 0,void 0,9)}}),ka=p(()=>{"use strict";F(),R(),B(),J(),Ta=(e,t)=>{if(!e||e.length<1)throw Error(`too few inputs`);let n=e[0],r=n.dataType,i=n.dims.length;e.forEach((e,a)=>{if(a!==0){if(e.dataType!==r)throw Error(`input tensors should be one type`);if(e.dims.length!==i)throw Error(`input tensors should have the same shape`);e.dims.forEach((e,r)=>{if(r!==t&&e!==n.dims[r])throw Error(`non concat dimensions must match`)})}})},Ea=(e,t,n,r,i=0)=>{let a=e.reduce((e,t)=>e+L.size(t.dims),0),o=Array(e.length),s=Array(e.length),c=Array(e.length),l=0,u=i,d=[],f=[],p=[{type:12,data:a}];for(let n=0;n<e.length;++n)o[n]=l,s[n]=u,l+=L.size(e[n].dims),u+=e[n].dims[t],f.push(e[n].dims.length),c[n]=K(`input${n}`,r,f[n]),d.push(`rank`),p.push({type:12,data:o[n]}),p.push({type:12,data:s[n]});for(let t=0;t<e.length;++t)p.push(...U(e[t].dims));p.push(...U(n));let m=q(`output`,r,n.length),h=c.map((n,r)=>{let i=`
        let inputOffset = global_idx - uniforms.inputOffset${r};
        var outputIndices = ${n.offsetToIndices(`inputOffset`)};
        ${m.indicesGet(`outputIndices`,t)} += uniforms.outputAxisOffset${r};
        ${m.setByIndices(`outputIndices`,n.getByOffset(`inputOffset`))}`;return e.length===1?i:r===0?`if (inputIndex == 0u) {${i}}`:r===e.length-1?`else {${i}}`:`else if (inputIndex == ${r}u) {${i}}`}).join(`
`);return{name:`Concat`,shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:r}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}),getShaderSource:t=>`

  ${(()=>{t.registerUniform(`outputSize`,`u32`);for(let n=0;n<e.length;n++)t.registerUniform(`inputOffset${n}`,`u32`),t.registerUniform(`outputAxisOffset${n}`,`u32`);return t.declareVariables(...c,m)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${c.slice(1).map((e,t)=>`if (global_idx < uniforms.inputOffset${t+1}) {
      return ${t}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

    let inputIndex = calculateInputIndex(global_idx);
    ${h}
  }`}},Da=(e,t)=>{let n=e.inputs,r=n[0].dims,i=L.normalizeAxis(t.axis,r.length);Ta(n,i);let a=r.slice();a[i]=n.reduce((e,t)=>e+(t.dims.length>i?t.dims[i]:0),0);let o=n.filter(e=>L.size(e.dims)>0);if(o.length===0){e.output(0,a);return}let s=e.deviceLimits.maxStorageBuffersPerShaderStage-1,c=0;for(let t=0;t<o.length;t+=s){let r=o.slice(t,t+s);e.compute(Ea(r,i,a,n[0].dataType,c),{inputs:r,outputs:[0]}),c+=r.reduce((e,t)=>e+t.dims[i],0)}},Oa=e=>z({axis:e.axis})}),Pa=p(()=>{"use strict";F(),R(),Aa=(e,t,n=`f32`)=>{switch(e.activation){case`Relu`:return`value = max(value, ${t}(0.0));`;case`Sigmoid`:return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case`Clip`:return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case`HardSigmoid`:return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case`LeakyRelu`:return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case`Tanh`:return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case``:return``;default:throw Error(`Unsupported activation ${e.activation}`)}},ja=(e,t)=>{e.activation===`Clip`?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation===`HardSigmoid`?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation===`LeakyRelu`&&t.push({type:1,data:e.alpha})},Ma=(e,t)=>{e.activation===`Clip`?t.push({name:`clip_max`,type:`f32`},{name:`clip_min`,type:`f32`}):e.activation===`HardSigmoid`?t.push({name:`alpha`,type:`f32`},{name:`beta`,type:`f32`}):e.activation===`LeakyRelu`&&t.push({name:`alpha`,type:`f32`})},Na=e=>{let t=e?.activation||``;if(t===`HardSigmoid`){let[n,r]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:r}}if(t===`Clip`){let[n,r]=e?.activation_params||[Qt,$t];return{activation:t,clipMax:r,clipMin:n}}if(t===`LeakyRelu`){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Ia=p(()=>{"use strict";X=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw Error(`${e}-component is not supported.`)}},Fa=e=>`
      ${e?`value = value + getBiasByOutputCoords(coords);`:``}
      `}),Ra=p(()=>{"use strict";La=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Va=p(()=>{"use strict";F(),R(),J(),Pa(),za=(e,t,n,r,i)=>{let a=r-n;return`
      ${Array.from({length:n}).map((n,o)=>`
      if (${G(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,G(i,o+a,r))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join(``)}
`},Ba=(e,t,n,r,i=!1,a)=>{let o=e[0].dims,s=e[1].dims,c=o[o.length-2],l=s[s.length-1],u=o[o.length-1],d=W(l),f=W(u),p=W(c),m=L.size(n)/d/p,h=e.length>2,g=r?r.slice(0,-2):n.slice(0,-2),_=[L.size(g),c,l],v=[{type:12,data:m},{type:12,data:c},{type:12,data:l},{type:12,data:u}];return ja(t,v),v.push(...U(g,o,s)),h&&v.push(...U(e[2].dims)),v.push(...U(_)),{name:`MatMulNaive`,shaderCache:{hint:`${t.activation};${d};${f};${p};${i}`,inputDependencies:h?[`rank`,`rank`,`rank`]:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:v}),getShaderSource:r=>{let a=Rn(`batch_dims`,e[0].dataType,g.length),c=K(`a`,e[0].dataType,o.length,f),l=K(`b`,e[1].dataType,s.length,d),u=q(`output`,e[0].dataType,_.length,d),m=V(u.type.tensor),v=Aa(t,u.type.value,m),y=[c,l],b=``;if(h){let t=i?d:1;y.push(K(`bias`,e[2].dataType,e[2].dims.length,t)),b=`${i?`value += bias[col / ${t}];`:`value += ${u.type.value}(bias[row + i]);`}`}let x=[{name:`output_size`,type:`u32`},{name:`M`,type:`u32`},{name:`N`,type:`u32`},{name:`K`,type:`u32`}];Ma(t,x);let S=()=>{let e=`var a_data: ${c.type.value};`;for(let t=0;t<f;t++)e+=`
              let b_data${t} = b[(b_offset + (k + ${t}) * uniforms.N + col) / ${d}];`;for(let t=0;t<p;t++){e+=`a_data = a[(a_offset + (row + ${t}) * uniforms.K + k) / ${f}];`;for(let n=0;n<f;n++)e+=`
            values[${t}] = fma(${l.type.value}(a_data${f===1?``:`[${n}]`}), b_data${n}, values[${t}]);
`}return e};return`
  ${r.registerUniforms(x).registerInternalVariables(a).declareVariables(...y,u)}
  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let col = (global_idx % (uniforms.N / ${d})) * ${d};
    var index1 = global_idx / (uniforms.N / ${d});
    let stride1 = uniforms.M / ${p};
    let row = (index1 % stride1) * ${p};
    let batch = index1 / stride1;

    ${n.length===2?``:`let batch_indices = ${a.offsetToIndices(`batch`)};`}

    var a_indices: ${c.type.indices};
    ${za(`a_indices`,c,c.rank-2,a.rank,`batch_indices`)}
    ${c.indicesSet(`a_indices`,c.rank-2,0)}
    ${c.indicesSet(`a_indices`,c.rank-1,0)}
    let a_offset = ${c.indicesToOffset(`a_indices`)};

    var b_indices: ${l.type.indices};
    ${za(`b_indices`,l,l.rank-2,a.rank,`batch_indices`)}
    ${l.indicesSet(`b_indices`,l.rank-2,0)}
    ${l.indicesSet(`b_indices`,l.rank-1,0)}
    let b_offset = ${l.indicesToOffset(`b_indices`)};
    var values: array<${u.type.value}, ${p}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${f}) {
      ${S()}
    }
    for (var i = 0u; i < ${p}u; i++) {
      var value = values[i];
      ${b}
      ${v}
      let cur_indices = ${u.type.indices}(batch, row + i, col);
      let offset = ${u.indicesToOffset(`cur_indices`)};
      ${u.setByOffset(`offset / ${d}`,`value`)};
    }
  }
  `}}}}),Xa=p(()=>{"use strict";F(),R(),J(),Pa(),Va(),Ia(),Ha=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?`, batchIndices`:``});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?`, batchIndices`:``});
        `,Ua=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?``:`let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];`}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?``:`acc[i] = BCached3 * ACached3[i] + acc[i];`}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?``:`acc[i] = BCached3 * ACached.w + acc[i];`}
        }`,Wa=(e,t,n=`f32`,r,i=!1,a=32,o=!1,s=32)=>{let c=t[1]*e[1],l=t[0]*e[0],u=i?c:a,d=i?a:c,f=u/t[0],p=a/t[1];if((!i||f!==4||e[1]!==4)&&(i||f!==3&&f!==4)||u%t[0]!==0||a%t[1]!==0||e[0]!==4)throw Error(`If transposeA ${i} is true, innerElementSize ${f} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${f} must be 3 or 4.
  tileAWidth ${u} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${f}<${n}>, ${u/f}>, ${d}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${l/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${f};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${o?`0`:`i32(globalId.z)`};
  ${r?`let batchIndices = ${r.offsetToIndices(`u32(batch)`)};`:``}
  let globalRowStart = i32(workgroupId.y) * ${c};

  let num_tiles = ${o?`${Math.ceil(s/a)}`:`(uniforms.dim_inner - 1) / tileInner + 1`};
  var kStart = ${o?`i32(globalId.z) * ${s}`:`0`};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${p};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Ha(i,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?`, batchIndices`:``});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${f===3?``:`let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];`}

          ${Ua(i,f)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ga=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?`, batchIndices`:``});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?`, batchIndices`:``});
            `,Ka=e=>e?`let ACached = mm_Asub[k][tileRow + innerRow];`:`let ACached = mm_Asub[tileRow + innerRow][k];`,qa=(e,t,n=`f32`,r,i=!1,a=32,o=!1,s=32,c=!1)=>{let l=e[1]*t[1],u=e[0]*t[0],d=i?l:a,f=i?a:l;if(f%t[1]!==0||d%t[0]!==0||a%t[1]!==0)throw Error(`tileAHight ${f} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let p=f/t[1],m=d/t[0],h=a/t[1],g=c?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${l};
    let globalColStart = i32(workgroupId.x) * ${u};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          ${Ga(i,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${u}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?`, batchIndices`:``});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${l};

let tileRowA = i32(localId.y) * ${p};
let tileColA = i32(localId.x) * ${m};
let tileRowB = i32(localId.y) * ${h};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${m}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ga(i,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?`, batchIndices`:``});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Ka(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${d}>, ${f}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${u}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${o?`0`:`i32(globalId.z)`};
    ${r?`let batchIndices = ${r.offsetToIndices(`u32(batch)`)};`:``}
    let num_tiles = ${o?`${Math.ceil(s/a)}`:`(uniforms.dim_inner - 1) / tileInner + 1`};
    var kStart = ${o?`i32(globalId.z) * ${s}`:`0`};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${g}
  }
`},Ja=(e,t,n,r,i=!1)=>{let[a,o,s,c]=r,l=V(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${X(e,l)} {
      var value = ${X(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${o.type.indices};
        ${za(`aIndices`,o,o.rank-2,a.rank,`batchIndices`)}
        ${o.indicesSet(`aIndices`,o.rank-2,`u32(row)`)}
        ${o.indicesSet(`aIndices`,o.rank-1,`u32(colIn)`)}
        value = ${o.getByIndices(`aIndices`)};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${X(e,l)} {
      var value = ${X(e,l)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${s.type.indices};
        ${za(`bIndices`,s,s.rank-2,a.rank,`batchIndices`)}
        ${s.indicesSet(`bIndices`,s.rank-2,`u32(row)`)}
        ${s.indicesSet(`bIndices`,s.rank-1,`u32(colIn)`)}
        value = ${s.getByIndices(`bIndices`)};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${X(e,l)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?`bias[colIn]`:`${X(e,l)}(bias[row])`};`:``}
        ${n}
        ${c.setByIndices(`vec3<u32>(coords)`,`value`)}
      }
    }
    `},Ya=(e,t,n,r,i=!1,a)=>{let o=e[0].dims,s=e[1].dims,c=o.slice(0,-2),l=s.slice(0,-2),u=r?r.slice(0,-2):n.slice(0,-2),d=L.size(u),f=o[o.length-2],p=o[o.length-1],m=s[s.length-1],h=p%4==0&&m%4==0,g=f<=8?[4,1,1]:[4,4,1],_=[8,8,1],v=[Math.ceil(m/_[0]/g[0]),Math.ceil(f/_[1]/g[1]),Math.ceil(d/_[2]/g[2])],y=h?4:1,b=[...c,f,p/y],x=b.length,S=[...l,p,m/y],C=S.length,w=[d,f,m/y],T=[{type:6,data:f},{type:6,data:m},{type:6,data:p}];ja(t,T),T.push(...U(u,b,S));let E=[`rank`,`rank`],ee=e.length>2;return ee&&(T.push(...U(e[2].dims)),E.push(`rank`)),T.push(...U(w)),{name:`MatMul`,shaderCache:{hint:`${g};${t.activation};${h};${i}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:v[0],y:v[1],z:v[2]},programUniforms:T}),getShaderSource:n=>{let r=u.length,a=Rn(`batchDims`,e[0].dataType,r,1),o=V(e[0].dataType),s=K(`a`,e[0].dataType,x,y),c=K(`b`,e[1].dataType,C,y),l=q(`result`,e[0].dataType,w.length,y),d=[s,c];if(ee){let t=i?y:1;d.push(K(`bias`,e[2].dataType,e[2].dims.length,t))}let f=[{name:`dim_a_outer`,type:`i32`},{name:`dim_b_outer`,type:`i32`},{name:`dim_inner`,type:`i32`}];Ma(t,f);let p=V(l.type.tensor),m=Aa(t,l.type.value,p),v=Ja(y,ee,m,[a,s,c,l],i);return`
  ${n.registerUniforms(f).registerInternalVariables(a).declareVariables(...d,l)}
  ${v}
  ${h?Wa(g,_,o,a):qa(g,_,o,a)}
                   `}}}}),$a=p(()=>{"use strict";F(),qt(),J(),Pa(),Ia(),Ra(),Xa(),Za=(e,t,n,r,i=!1,a,o=4,s=4,c=4,l=`f32`)=>{let u=e=>{switch(e){case 1:return`resData = x[xIndex];`;case 3:return`resData = vec3<${l}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return`resData = x[xIndex / 4];`;default:throw Error(`innerElementSize ${e} is not supported.`)}},d=e=>{switch(e){case 1:return`return w[row * i32(uniforms.w_shape[3]) + colIn];`;case 4:return`return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];`;default:throw Error(`innerElementSize ${e} is not supported.`)}},f=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,p=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,m=e?`i32(uniforms.x_shape[1])`:`i32(uniforms.x_shape[2])`,h=e?`i32(uniforms.x_shape[2])`:`i32(uniforms.x_shape[3])`,g=e?`row`:`col`,_=e?`col`:`row`,v=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?`i32(uniforms.result_shape[2])`:`i32(uniforms.result_shape[3])`};
    let outRow = ${g} / outWidth;
    let outCol = ${g} % outWidth;

    let WRow = ${_} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${_} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${_} % inChannels;
    var resData = ${X(o,l)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${m} && xCol >= 0 && xCol < ${h}) {
      ${f}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${u(o)}
    }
    return resData;`,y=e?t&&r?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${v}
    }
    return ${X(o,l)}(0.0);`:r&&n?`
    let col = colIn * ${o};
    ${v}`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${v}
    }
    return ${X(o,l)}(0.0);`,b=e?r&&n?d(s):`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${d(s)}
    }
    return ${X(s,l)}(0.0);`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${d(s)}
    }
    return ${X(s,l)}(0.0);`,x=X(c,l),S=X(e?o:s,l),C=X(e?s:o,l),w=Aa(a,x,l);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${S} {
      ${e?y:b}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?b:y}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${x}) {
      let col = colIn * ${c};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?`i32(uniforms.result_shape[2])`:`i32(uniforms.result_shape[3])`};
      ${p}
      ${Fa(i)}
      ${w}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Qa=(e,t,n,r,i,a,o,s,c)=>{let l=t.format===`NHWC`,u=l?e[0].dims[3]:e[0].dims[1],d=n[0],f=l?n[2]:n[3],p=l?n[1]:n[2],m=l?n[3]:n[1],h=l&&(u%4==0||u%3==0)&&m%4==0,g=l?m:f*p,_=l?f*p:m,v=[8,8,1],y=r<=8?[4,1,1]:[4,4,1],b=[Math.ceil(g/v[0]/y[0]),Math.ceil(_/v[1]/y[1]),Math.ceil(d/v[2]/y[2])];I(`verbose`,()=>`[conv2d_mm_webgpu] dispatch = ${b}`);let x=h?l&&u%4!=0?3:4:1,S=v[1]*y[1],C=v[0]*y[0],w=Math.max(v[0]*x,v[1]),T=r%S===0,E=i%C===0,ee=a%w===0,D=h?[x,4,4]:[1,1,1],O=[{type:6,data:r},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];ja(t,O),O.push(...U(e[0].dims,e[1].dims));let te=[`rank`,`rank`];return o&&(O.push(...U(e[2].dims)),te.push(`rank`)),O.push(...U(n)),{name:`Conv2DMatMul`,shaderCache:{hint:`${t.cacheKey};${x};${h};${T};${E};${ee};${S};${C};${w}`,inputDependencies:te},getRunData:()=>({outputs:[{dims:c?c(n):n,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:O}),getShaderSource:r=>{let i=[{name:`dim_a_outer`,type:`i32`},{name:`dim_b_outer`,type:`i32`},{name:`dim_inner`,type:`i32`},{name:`pad`,type:`i32`,length:2},{name:`stride`,type:`i32`,length:2},{name:`dilation`,type:`i32`,length:2}];Ma(t,i);let a=h?4:1,c=V(e[0].dataType),u=`
      fn setOutputAtIndex(flatIndex : i32, value : ${h?`vec4<${c}>`:c}) {
        result[flatIndex] = ${h?`vec4<${c}>`:c}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${h?`vec4<${c}>`:c}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${h?`/ 4`:``}, value);
      }`,d=[K(`x`,e[0].dataType,e[0].dims.length,x===3?1:x),K(`w`,e[1].dataType,e[1].dims.length,a)],f=q(`result`,e[0].dataType,n.length,a);if(o){let t=K(`bias`,e[2].dataType,e[2].dims.length,a);d.push(t),u+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${h?`vec4<${c}>`:c} {
          return bias[coords.${l?`w`:`y`}${h?`/ 4`:``}];
        }`}return`
        ${La(`uniforms.result_strides`)}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${r.registerUniforms(i).declareVariables(...d,f)}
        ${u}
        ${Za(l,T,E,ee,o,t,D[0],D[1],D[2],c)}
        ${h?Wa(y,v,c,void 0,!l,w):qa(y,v,c,void 0,!l,w,!1,void 0,s)}`}}}}),co=p(()=>{"use strict";F(),qt(),R(),J(),Pa(),Ia(),eo=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},to=e=>typeof e==`number`?[e,e,e]:e,no=(e,t)=>t<=1?e:e+(e-1)*(t-1),ro=(e,t,n,r=1)=>{let i=no(t,r);return Math.floor((e[0]*(n-1)-n+i)/2)},io=(e,t,n,r,i)=>{i??=ro(e,t[0],r[0]);let a=[0,0,0,n];for(let n=0;n<3;n++)e[n]+2*i>=t[n]&&(a[n]=Math.trunc((e[n]-t[n]+2*i)/r[n]+1));return a},ao=(e,t,n,r,i,a,o,s,c,l)=>{let u,d,f,p;if(e===`VALID`&&(e=0),typeof e==`number`){u={top:e,bottom:e,left:e,right:e,front:e,back:e};let m=io([t,n,r,1],[s,c,l],1,[i,a,o],e);d=m[0],f=m[1],p=m[2]}else if(Array.isArray(e)){if(!e.every((e,t,n)=>e===n[0]))throw Error(`Unsupported padding parameter: ${e}`);u={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let m=io([t,n,r,1],[s,c,l],1,[i,a,o],e[0]);d=m[0],f=m[1],p=m[2]}else if(e===`SAME_UPPER`){d=Math.ceil(t/i),f=Math.ceil(n/a),p=Math.ceil(r/o);let e=(d-1)*i+s-t,m=(f-1)*a+c-n,h=(p-1)*o+l-r,g=Math.floor(e/2),_=e-g,v=Math.floor(m/2),y=m-v,b=Math.floor(h/2);u={top:v,bottom:y,left:b,right:h-b,front:g,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:u,outDepth:d,outHeight:f,outWidth:p}},oo=(e,t,n,r,i,a=!1,o=`channelsLast`)=>{let s,c,l,u,d;if(o===`channelsLast`)[s,c,l,u,d]=e;else if(o===`channelsFirst`)[s,d,c,l,u]=e;else throw Error(`Unknown dataFormat ${o}`);let[f,,p,m,h]=t,[g,_,v]=to(n),[y,b,x]=to(r),S=no(p,y),C=no(m,b),w=no(h,x),{padInfo:T,outDepth:E,outHeight:ee,outWidth:D}=ao(i,c,l,u,g,_,v,S,C,w),O=a?f*d:f,te=[0,0,0,0,0];return o===`channelsFirst`?te=[s,O,E,ee,D]:o===`channelsLast`&&(te=[s,E,ee,D,O]),{batchSize:s,dataFormat:o,inDepth:c,inHeight:l,inWidth:u,inChannels:d,outDepth:E,outHeight:ee,outWidth:D,outChannels:O,padInfo:T,strideDepth:g,strideHeight:_,strideWidth:v,filterDepth:p,filterHeight:m,filterWidth:h,effectiveFilterDepth:S,effectiveFilterHeight:C,effectiveFilterWidth:w,dilationDepth:y,dilationHeight:b,dilationWidth:x,inShape:e,outShape:te,filterShape:t}},so=(e,t,n,r,i,a)=>{let o=a===`channelsLast`;o?e[0].dims[3]:e[0].dims[1];let s=[64,1,1],c={x:n.map((e,t)=>t)},l=[Math.ceil(eo(c.x.map(e=>n[e]))/s[0]),1,1];I(`verbose`,()=>`[conv3d_naive_webgpu] dispatch = ${l}`);let u=[{type:12,data:L.size(n)},{type:12,data:r},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];ja(t,u),u.push(...U(e[0].dims,e[1].dims));let d=[`rank`,`rank`],f=e.length===3;return f&&(u.push(...U(e[2].dims)),d.push(`rank`)),u.push(...U(n)),{name:`Conv3DNaive`,shaderCache:{hint:`${t.cacheKey};${o};1;${f}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:l[0],y:l[1],z:l[2]},programUniforms:u}),getShaderSource:a=>{let s=[{name:`output_size`,type:`u32`},{name:`filter_dims`,type:`u32`,length:r.length},{name:`pads`,type:`u32`,length:i.length},{name:`strides`,type:`u32`,length:t.strides.length},{name:`dilations`,type:`u32`,length:t.dilations.length}];Ma(t,s);let c=V(e[0].dataType),l=K(`x`,e[0].dataType,e[0].dims.length,1),u=K(`W`,e[1].dataType,e[1].dims.length,1),d=[l,u],p=q(`result`,e[0].dataType,n.length,1),m=``;if(f){let t=K(`bias`,e[2].dataType,e[2].dims.length,1);d.push(t),m+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${c} {
          return bias[${o?G(`coords`,4,5):G(`coords`,1,5)}];
        }`}let h=X(1,c),g=Aa(t,h,c);return`
            ${m}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${c} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${l.getByIndices(`aIndices`)};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${c} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${u.getByIndices(`aIndices`)};
            }
          ${a.registerUniforms(s).declareVariables(...d,p)}
          ${a.mainStart()}
          ${a.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
              let coords = ${p.offsetToIndices(`global_idx`)};
              let batch = ${G(`coords`,0,l.rank)};
              let d2 = ${o?G(`coords`,l.rank-1,l.rank):G(`coords`,1,l.rank)};
              let xFRCCorner = vec3<u32>(${o?G(`coords`,1,l.rank):G(`coords`,2,l.rank)},
              ${o?G(`coords`,2,l.rank):G(`coords`,3,l.rank)},
              ${o?G(`coords`,3,l.rank):G(`coords`,4,l.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${o?G(`uniforms.x_shape`,1,l.rank):G(`uniforms.x_shape`,2,l.rank)};
              let xShapeZ = ${o?G(`uniforms.x_shape`,2,l.rank):G(`uniforms.x_shape`,3,l.rank)};
              let xShapeW = ${o?G(`uniforms.x_shape`,3,l.rank):G(`uniforms.x_shape`,4,l.rank)};
              let xShapeU = ${o?G(`uniforms.x_shape`,4,l.rank):G(`uniforms.x_shape`,1,l.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${c}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${o?`let xValues = vec4<${c}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${c}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${c}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${o?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${o?`let xValues = vec2<${c}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${c}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${c}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${o?`let xValues = vec3<${c}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${c}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${c}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${f?`value = value + getBiasByOutputCoords(coords)`:``};
              ${g}
              result[global_idx] = ${c}(value);
          }`}}}}),fo=p(()=>{"use strict";F(),R(),J(),Pa(),lo=(e,t,n,r)=>{let i=e.length>2,a=i?`value += b[output_channel];`:``,o=e[0].dims,s=e[1].dims,c=t.format===`NHWC`,l=c?n[3]:n[1],u=l/t.group,d=c&&u>=4?W(l):1,f=L.size(n)/d,p=[{type:12,data:f},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:u}];ja(t,p),p.push(...U(o,[s[0],s[1],s[2],s[3]/d]));let m=i?[`rank`,`rank`,`rank`]:[`rank`,`rank`];return p.push(...U([n[0],n[1],n[2],n[3]/d])),{name:`GroupedConv`,shaderCache:{hint:`${t.cacheKey}_${d}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:p}),getShaderSource:r=>{let l=q(`output`,e[0].dataType,n.length,d),u=V(l.type.tensor),f=Aa(t,l.type.value,u),p=K(`x`,e[0].dataType,o.length),m=K(`w`,e[1].dataType,s.length,d),h=[p,m];i&&h.push(K(`b`,e[2].dataType,e[2].dims,d));let g=[{name:`output_size`,type:`u32`},{name:`dilations`,type:`u32`,length:t.dilations.length},{name:`strides`,type:`u32`,length:2},{name:`pads`,type:`u32`,length:2},{name:`output_channels_per_group`,type:`u32`}];Ma(t,g);let _=c?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${p.get(`batch`,`xHeight`,`xWidth`,`input_channel`)};
            let wVal = ${m.get(`wHeight`,`wWidth`,`wInChannel`,`output_channel`)};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${p.get(`batch`,`input_channel`,`xHeight`,`xWidth`)};
            let wVal = ${m.get(`output_channel`,`wInChannel`,`wHeight`,`wWidth`)};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${r.registerUniforms(g).declareVariables(...h,l)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let outputIndices = ${l.offsetToIndices(`global_idx`)};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${c?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${c?1:2}], outputIndices[${c?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${d} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${c?2:1}];

    var value: ${l.type.value} = ${l.type.value}(0);
    ${_}
    ${a}
    ${f}
    ${l.setByOffset(`global_idx`,`value`)}
  }`}}},uo=(e,t,n,r)=>{let i=e.length>2,a=W(n[3]),o=W(n[2]),s=L.size(n)/a/o,c=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],l=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],u=[n[0],n[1],n[2],n[3]/a],d=[{type:12,data:s},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];ja(t,d),d.push(...U(c,l,u));let f=(o-1)*t.strides[1]+l[1];return{name:`GroupedConv-Vectorize`,shaderCache:{hint:`${t.cacheKey};${a};${o};${f};${l[0]};${l[1]}`,inputDependencies:i?[`rank`,`rank`,`type`]:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:n=>{let r=q(`output`,e[0].dataType,u.length,a),s=V(r.type.tensor),d=Aa(t,r.type.value,s),p=K(`x`,e[0].dataType,c.length,a),m=K(`w`,e[1].dataType,l.length,a),h=[p,m];i&&h.push(K(`b`,e[2].dataType,e[2].dims,a));let g=i?`value += b[output_channel];`:``,_=[{name:`output_size`,type:`u32`},{name:`strides`,type:`i32`,length:2},{name:`pads`,type:`i32`,length:2}];return Ma(t,_),`
  ${n.registerUniforms(_).declareVariables(...h,r)}
  ${n.mainStart()}
    ${n.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${o}u;
    let col = (index1 % width1) * ${o}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${p.type.value}, ${f}>;
    var values: array<${r.type.value}, ${o}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${l[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${f}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${p.get(`batch`,`u32(x_height)`,`u32(x_width)`,`input_channel`)};
          } else {
            x_vals[i] = ${p.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${l[1]}; w_width++) {
          let w_val = ${m.get(`w_height`,`w_width`,`0`,`output_channel`)};
          for (var i = 0u; i < ${o}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${o}u; i++) {
      var value = values[i];
      ${g}
      ${d}
      ${r.set(`batch`,`row`,`col + i`,`output_channel`,`value`)};
    }
  }`}}}}),So=p(()=>{"use strict";R(),$a(),co(),Xa(),fo(),Pa(),Va(),Xn(),po=(e,t,n,r,i,a)=>{let o=e[0],s=e.slice(a?1:2,a?3:4),c=s.length,l=t[0],u=t.slice(2).map((e,t)=>e+(e-1)*(n[t]-1)),d=s.map((e,t)=>e+r[t]+r[t+c]).map((e,t)=>Math.floor((e-u[t]+i[t])/i[t]));return d.splice(0,0,o),d.splice(a?3:1,0,l),d},mo=[2,3,1,0],ho=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length>5)throw Error(`greater than 5D is not supported`);if(e[0].dims.length!==e[1].dims.length)throw Error(`filter does not have same dimension as input`);if(e[0].dims[t.format===`NHWC`?e[0].dims.length-1:1]!==e[1].dims[1]*t.group)throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw Error(`invalid bias`);let n=e[0].dims.length-2;if(t.dilations.length!==n)throw Error(`dilations should be ${n}D`);if(t.strides.length!==n)throw Error(`strides should be ${n}D`);if(t.pads.length!==n*2)throw Error(`pads should be ${n*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`)},go=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let e=2;e<t[1].dims.length;++e)n[e-2]===0&&(n[e-2]=t[1].dims[e]);let r=e.pads.slice();Xt.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,r,e.format===`NHWC`,e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:r}),i},_o=e=>{let t=Na(e),n=e.format;return{autoPad:[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][e.auto_pad],format:n,dilations:e.dilations,group:e.group,kernelShape:e.kernel_shape,pads:e.pads,strides:e.strides,wIsConst:e.w_is_const(),...t,cacheKey:`${e.format};${t.activation};`}},vo=(e,t,n,r)=>{let i=n.format===`NHWC`,a=po(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,i);if(n.group!==1){let o=[t[0]];if(i){let r=e.kernelCustomData.wT??e.compute(qn(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=r),o.push(r)}else o.push(t[1]);t.length===3&&o.push(t[2]),!e.adapterInfo.isArchitecture(`ampere`)&&i&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(uo(o,n,a,r),{inputs:o}):e.compute(lo(o,n,a,r),{inputs:o});return}let o=t.length===3,s=t[0].dims[i?1:2],c=t[0].dims[i?2:3],l=t[0].dims[i?3:1],u=t[1].dims[2],d=t[1].dims[3],f=a[i?1:2],p=a[i?2:3],m=a[i?3:1],h=i&&u===s&&d===c&&n.pads[0]===0&&n.pads[1]===0;if(h||u===1&&d===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let u=a[0],d,g,_,v=[];if(i){let r=e.kernelCustomData.wT??e.compute(qn(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=r),h){let e=s*c*l;d=t[0].reshape([1,u,e]),g=r.reshape([1,e,m]),_=[1,u,m]}else d=t[0].reshape([u,s*c,l]),g=r.reshape([1,l,m]),_=[u,f*p,m];v.push(d),v.push(g)}else d=t[0].reshape([u,l,s*c]),g=t[1].reshape([1,m,l]),_=[u,m,f*p],v.push(g),v.push(d);o&&v.push(t[2]);let y=_[2],b=v[0].dims[v[0].dims.length-1];y<8&&b<8?e.compute(Ba(v,n,a,_,i,r),{inputs:v}):e.compute(Ya(v,n,a,_,i,r),{inputs:v});return}let g=e.kernelCustomData.wT??e.compute(qn(t[1],mo),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=g);let _=[t[0],g];o&&_.push(t[2]);let v=i?f*p:m,y=i?m:f*p,b=u*d*l;e.compute(Qa(_,n,a,v,y,b,o,!0,r),{inputs:_})},yo=(e,t)=>{let n=t.format===`NHWC`,r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),o=[1].concat(t.dilations),s=[1].concat(t.kernelShape),c=go({...t,pads:i,strides:a,dilations:o,kernelShape:s},r);vo(e,r,c,e=>n?[e[0],e[2],e[3]]:[e[0],e[1],e[3]])},bo=(e,t,n)=>{let r=n.format===`NHWC`?`channelsLast`:`channelsFirst`,i=go(n,t),a=n.autoPad===`NOTSET`?n.pads:n.autoPad,o=oo(t[0].dims,t[1].dims,n.strides,n.dilations,a,!1,r);e.compute(so(t,i,o.outShape,[o.filterDepth,o.filterHeight,o.filterWidth],[o.padInfo.front,o.padInfo.top,o.padInfo.left],r))},xo=(e,t)=>{if(ho(e.inputs,t),e.inputs[0].dims.length===3)yo(e,t);else if(e.inputs[0].dims.length===5)bo(e,e.inputs,t);else{let n=go(t,e.inputs);vo(e,e.inputs,n)}}}),wo=p(()=>{"use strict";F(),qt(),R(),J(),Co=(e,t,n)=>{let r=e.length>2,i=t.outputShape,a=t.format===`NHWC`,o=t.group,s=e[1].dims,c=s[2]/o,l=s[3],u=a?W(c):1,d=a&&l===1&&c>=4,f=d?Math.floor(c/4)*4:Math.floor(c/u)*u,p=c-f,m=a?W(l):1,h=a?l===1?u:m:1,g=L.size(i)/m,_=[Math.ceil(g/64),1,1];I(`verbose`,()=>`[conv2d_backprop_webgpu] dispatch = ${_}`);let v=[`rank`,`rank`],y=[t.strides[0],t.strides[1]],b=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],x=[t.dilations[0],t.dilations[1]],S=[b[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),b[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],C=[S[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),S[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],w=[{type:12,data:g},{type:12,data:y},{type:12,data:b},{type:12,data:x},{type:12,data:S},{type:6,data:C},{type:12,data:f},{type:12,data:c},{type:12,data:l},...U(e[0].dims,e[1].dims)];return r&&(w.push(...U(e[2].dims)),v.push(`rank`)),w.push(...U(i)),{name:`ConvTranspose2D`,shaderCache:{hint:`${t.cacheKey};${u}${h}${m}${d}${p}`,inputDependencies:v},getRunData:()=>({dispatchGroup:{x:_[0],y:_[1],z:_[2]},outputs:[{dims:n?n(i):i,dataType:e[0].dataType}],programUniforms:w}),getShaderSource:t=>{let n=[{name:`output_size`,type:`u32`},{name:`strides`,type:`u32`,length:y.length},{name:`filter_dims`,type:`u32`,length:b.length},{name:`dilations`,type:`u32`,length:b.length},{name:`effective_filter_dims`,type:`u32`,length:S.length},{name:`pads`,type:`i32`,length:C.length},{name:`input_channels_per_group_int`,type:`u32`},{name:`input_channels_per_group`,type:`u32`},{name:`output_channels_per_group`,type:`u32`}],o=V(e[0].dataType),s=a?1:2,c=a?2:3,l=a?3:1,f=K(`W`,e[1].dataType,e[1].dims.length,h),g=K(`Dy`,e[0].dataType,e[0].dims.length,u),_=[g,f];r&&_.push(K(`bias`,e[2].dataType,[i[l]].length,m));let v=q(`result`,e[0].dataType,i.length,m),x=`
            let outputIndices = ${v.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${v.indicesGet(`outputIndices`,0)};
            let d1 = ${v.indicesGet(`outputIndices`,l)};
            let r = ${v.indicesGet(`outputIndices`,s)};
            let c = ${v.indicesGet(`outputIndices`,c)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${v.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${o}(dyRCorner) + ${o}(wR)) / ${o}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${o}(uniforms.Dy_shape[${s}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${o}(dyCCorner) + ${o}(wC)) / ${o}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${o}(uniforms.Dy_shape[${c}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${d?`
                var x_offset = ${g.indicesToOffset(`${g.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${u};
                var w_offset = ${f.indicesToOffset(`${f.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${h};
                  `:``}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${d?4:u}) {
                  ${(()=>{let e=``;if(d)u===4?e+=`
        let xValue = ${g.getByOffset(`x_offset`)};
        let wValue = ${f.getByOffset(`w_offset`)};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:u===2?e+=`
          dotProd = dotProd + dot(vec4<${o}>(${g.getByOffset(`x_offset`)}, ${g.getByOffset(`x_offset + 1u`)}), vec4<${o}>(${f.getByOffset(`w_offset`)}, ${f.getByOffset(`w_offset + 1u`)}));
          x_offset += 2u;
          w_offset += 2u;`:u===1&&(e+=`
          dotProd = dotProd + dot(vec4<${o}>(${g.getByOffset(`x_offset`)}, ${g.getByOffset(`x_offset + 1u`)}, ${g.getByOffset(`x_offset + 2u`)}, ${g.getByOffset(`x_offset + 3u`)}), vec4<${o}>(${f.getByOffset(`w_offset`)}, ${f.getByOffset(`w_offset + 1u`)}, ${f.getByOffset(`w_offset + 2u`)}, ${f.getByOffset(`w_offset + 3u`)}));
          x_offset += 4u;
          w_offset += 4u;`);else if(e+=`
                  let xValue = ${a?g.getByOffset(`${g.indicesToOffset(`${g.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${u}`):g.get(`batch`,`inputChannel`,`idyR`,`idyC`)};
        `,u===1)e+=`
          let w_offset = ${f.indicesToOffset(`${f.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${f.getByOffset(`w_offset / ${h}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let t=0;t<u;t++)e+=`
            let wValue${t} = ${f.getByOffset(`${f.indicesToOffset(`${f.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${t}, wOutChannel)`)} / ${h}`)};
            dotProd = dotProd + xValue[${t}] * wValue${t};`;return e})()}
                  inputChannel = inputChannel + ${d?4:u};
                }
                ${(()=>{if(p===0)return``;if(!d)throw Error(`packInputAs4 ${d} is not true.`);let e=``;if(u===1){e+=`dotProd = dotProd`;for(let t=0;t<p;t++)e+=`
            + ${g.getByOffset(`x_offset + ${t}`)} * ${f.getByOffset(`w_offset + ${t}`)}`;e+=`;`}else if(u===2){if(p!==2)throw Error(`Invalid inputChannelsRemainder ${p}.`);e+=`
          let xValue = ${g.getByOffset(`x_offset`)};
          let wValue = ${f.getByOffset(`w_offset`)};
          dotProd = dotProd + dot(xValue, wValue);`}return e})()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${m}]`:``};
            ${v.setByOffset(`global_idx`,`value`)};
          `;return`
    ${t.registerUniforms(n).declareVariables(..._,v)}
      ${t.mainStart()}
      ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)};
    ${x}}`}}}}),Po=p(()=>{"use strict";wo(),Pa(),Xn(),To=(e,t,n,r,i,a)=>(e-1)*t+n+(r-1)*i+1-a,Eo=(e,t,n,r,i)=>{let a=Math.floor(e/2);t===`SAME_UPPER`?(n[r]=a,n[i]=e-a):t===`SAME_LOWER`&&(n[r]=e-a,n[i]=a)},Do=(e,t,n,r,i,a,o,s,c,l)=>{let u=e.length-2,d=l.length===0;c.length<u&&c.push(...Array(u-c.length).fill(0));let f=e[0],p=t[s?3:1]*i;for(let i=0,f=e.length-u-+!!s;i<u;++i,++f){let s=e[f],p=d?s*o[i]:l[i],m=To(s,o[i],a[i],t[f],n[i],p);Eo(m,r,a,i,i+u),d&&l.push(o[i]*(s-1)+c[i]+(t[f]-1)*n[i]+1-a[i]-a[i+u])}l.splice(0,0,f),l.splice(s?3:1,0,p)},Oo=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((e,t)=>e*t,1)===0){n.length=0;for(let e=2;e<t[1].dims.length;++e)n.push(t[1].dims[e])}let r=e.format===`NHWC`;n.splice(0,0,t[1].dims[0]),n.splice(r?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),o=e.outputPadding.slice(),s=t[0].dims,c=e.dilations.slice();if(c.reduce((e,t)=>e+t,0)===0){let e=t[0].dims.length-2;c=Array(e).fill(1)}let l=e.strides.slice();if(l.reduce((e,t)=>e+t,0)===0){let e=t[0].dims.length-2;l=Array(e).fill(1)}Do(s,n,c,e.autoPad,e.group,i,l,r,o,a);let u=Object.assign({},e);return Object.assign(u,{kernelShape:n,pads:i,outputPadding:o,outputShape:a,dilations:c,strides:l}),u},ko=e=>{let t=Na(e),n=e.format,r=[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][typeof e.autoPad>`u`?0:e.autoPad],i=e.dilations,a=e.group??1,o=e.kernelShape,s=e.pads,c=e.strides,l=e.wIsConst();return{autoPad:r,format:n,dilations:i,group:a,kernelShape:o,outputPadding:e.outputPadding,outputShape:e.outputShape,pads:s,strides:c,wIsConst:l,...t,cacheKey:`${e.format};${t.activation};`}},Ao=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw Error(`Conv requires 2 or 3 inputs`);if(e[0].dims.length!==4&&e[0].dims.length!==3)throw Error(`currently only support 2-dimensional conv`);if(e[0].dims.length!==e[1].dims.length)throw Error(`filter does not have same dimension as input`);if(e[0].dims[t.format===`NHWC`?e[0].dims.length-1:1]!==e[1].dims[0])throw Error(`FILTER_IN_CHANNEL should be equal to DATA_CHANNEL`);let n=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==n))throw Error(`invalid bias`);let r=e[0].dims.length-2;if(t.dilations.reduce((e,t)=>e+t,0)>0&&t.dilations.length!==r)throw Error(`dilations should be ${r}D`);if(t.strides.reduce((e,t)=>e+t,0)>0&&t.strides.length!==r)throw Error(`strides should be ${r}D`);if(t.pads.reduce((e,t)=>e+t,0)>0&&t.pads.length!==r*2)throw Error(`pads should be ${r*2}D`);if(t.outputPadding.length!==r&&t.outputPadding.length!==0)throw Error(`output_padding should be ${r}D`);if(t.kernelShape.reduce((e,t)=>e+t,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw Error(`invalid kernel shape`);if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw Error(`invalid output shape`)},jo=(e,t,n,r)=>{let i=e.kernelCustomData.wT??e.compute(qn(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(Co(a,n,r),{inputs:a})},Mo=(e,t)=>{let n=t.format===`NHWC`,r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let o=t.strides;(o.length===0||o[0]===0)&&(o=[1]);let s=t.pads;s.length===0&&(s=[0,0]),s=[0,s[0],0,s[1]],o=[1].concat(o),a=[1].concat(a),i=[1].concat(i);let c=t.outputPadding;c=[0].concat(c);let l=Oo({...t,pads:s,strides:o,dilations:a,kernelShape:i,outputPadding:c},r);jo(e,r,l,e=>n?[e[0],e[2],e[3]]:[e[0],e[1],e[3]])},No=(e,t)=>{if(Ao(e.inputs,t),e.inputs[0].dims.length===3)Mo(e,t);else{let n=Oo(t,e.inputs);jo(e,e.inputs,n)}}}),Ro=p(()=>{"use strict";F(),R(),B(),J(),Fo=(e,t,n,r)=>{let i=L.size(t),a=t.length,o=K(`input`,e,a),s=q(`output`,e,a),c=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),l=L.normalizeAxis(c,a);return{name:`CumSum`,shaderCache:{hint:r.cacheKey,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:l},...U(t,t)]}),getShaderSource:e=>{let t=` i32(${o.indicesGet(`inputIndices`,`uniforms.axis`)}) `,n=G(`uniforms.input_shape`,`uniforms.axis`,a),i=r.reverse?t+(r.exclusive?` + 1`:``):`0`,c=r.reverse?n:t+(r.exclusive?``:` + 1`);return`
                ${e.registerUniform(`outputSize`,`u32`).registerUniform(`axis`,`u32`).declareVariables(o,s)}
                ${e.mainStart()}
                  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
                  var inputIndices = ${s.offsetToIndices(`global_idx`)};
                  var sum = ${s.type.value}(0);
                  let first : i32 = ${i};
                  let last : i32 = ${c};
                  for (var i : i32 = first; i < last; i++) {
                    ${o.indicesSet(`inputIndices`,`uniforms.axis`,`u32(i)`)};
                    sum = sum + ${o.getByIndices(`inputIndices`)};
                  }
                  ${s.setByOffset(`global_idx`,`sum`)};
                }`}}},Io=(e,t)=>{let n=e.inputs[0].dims,r=e.inputs[0].dataType,i=e.inputs[1];e.compute(Fo(r,n,i,t),{inputs:[0]})},Lo=e=>{let t=e.exclusive===1,n=e.reverse===1;return z({exclusive:t,reverse:n})}}),Wo=p(()=>{"use strict";F(),R(),B(),J(),zo=e=>{if(!e||e.length!==1)throw Error(`DepthToSpace requires 1 input.`);if(e[0].dims.length!==4)throw Error(`DepthToSpace requires 4D input.`)},Bo=(e,t,n,r)=>{let i=[];i.push(`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let r=0;r<t;++r)i.push(n.indicesSet(`a`,e[r],`i[${r}]`));return i.push(`return a;}`),i.join(`
`)},Vo=(e,t)=>{let n,r,i,a,o,s,c=t.format===`NHWC`,l=t.blocksize,u=t.mode===`DCR`;c?([n,r,i,a]=e.dims,o=u?[n,r,i,l,l,a/l**2]:[n,r,i,a/l**2,l,l],s=u?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,r,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],o=u?[n,l,l,a/l**2,r,i]:[n,a/l**2,l,l,r,i],s=u?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let d=e.reshape(o),f=d.dims.length,p=e.dataType,m=K(`a`,p,f),h=q(`output`,p,f);return{name:`DepthToSpace`,shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:[`rank`]},getRunData:e=>{let t=c?[n,r*l,i*l,a/l**2]:[n,a/l**2,r*l,i*l],o=L.size(t),u=d.dims,f=L.sortBasedOnPerm(u,s);return{outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:[{type:12,data:o},...U(u,f)]}},getShaderSource:e=>`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(m,h)}

  ${Bo(s,f,m,h)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

    let indices = ${h.offsetToIndices(`global_idx`)};
    let aIndices = perm(indices);

    ${h.setByOffset(`global_idx`,m.getByIndices(`aIndices`))}
  }`}},Ho=(e,t)=>{zo(e.inputs),e.compute(Vo(e.inputs[0],t))},Uo=e=>z({blocksize:e.blocksize,mode:e.mode,format:e.format})}),cs=p(()=>{"use strict";F(),R(),B(),J(),Go=256,Ko=512,qo=2*Math.PI,Jo=e=>{let t=[],n=e;for(let e of[4,2,3,5])for(;n%e===0;)t.push(e),n/=e;return n===1?t:void 0},Yo=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Xo=(e,t,n,r,i)=>{let a=n/e,o=Ko-r,s=e=>`smem[${o}u + base + ${e*t}u]`,c=`  for (var t = local_idx; t < ${a}u; t += ${Go}u) {
`;c+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,c+=`    var leg: array<vec2<f32>, 5>;
`;for(let n=0;n<e;n++){let o=`${r}u + t + ${n*a}u`;if(n===0)c+=`    leg[0] = smem[${o}];
`;else{let r=i*qo*n/(e*t);c+=`    { let a = ${Yo(r)} * angleUnit; leg[${n}] = cmul(smem[${o}], vec2<f32>(cos(a), sin(a))); }
`}}if(c+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)c+=`    ${s(0)} = leg[0] + leg[1];
    ${s(1)} = leg[0] - leg[1];
`;else if(e===4){let e=i<0?`vec2<f32>(oddDiff.y, -oddDiff.x)`:`vec2<f32>(-oddDiff.y, oddDiff.x)`;c+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,c+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,c+=`    let oddRot = ${e};
`,c+=`    ${s(0)} = evenSum + oddSum;
    ${s(1)} = evenDiff + oddRot;
`,c+=`    ${s(2)} = evenSum - oddSum;
    ${s(3)} = evenDiff - oddRot;
`}else for(let t=0;t<e;t++){let n=[`leg[0]`];for(let r=1;r<e;r++){let a=i*qo*(r*t)/e,o=Yo(Math.cos(a)),s=Yo(Math.sin(a));n.push(`vec2<f32>(leg[${r}].x*${o} - leg[${r}].y*${s}, leg[${r}].x*${s} + leg[${r}].y*${o})`)}c+=`    ${s(t)} = ${n.join(` + `)};
`}return`${c}  }
  workgroupBarrier();
`},Zo=(e,t,n)=>{let r=``,i=1,a=0;for(let o of e)r+=Xo(o,i,t,a,n),i*=o,a=Ko-a;return{code:r,resultOffset:a}},Qo=(e,t,n,r,i)=>{let a=e.dims,o=a.length,s=a[o-1],c=a[t],l=n&&r?(c-1)*2:c;i!==void 0&&(l=i);let u=n&&r?1:2,d=r&&!n?Math.floor(l/2)+1:l,f=a.slice();f[t]=d,f[o-1]=u;let p=1;for(let e=t+1;e<o-1;e++)p*=a[e];let m=L.size(a)/s/c;return{dataType:e.dataType,outputDims:f,length:l,signalLength:c,inner:p,batch:m,inputComponents:s,outputComponents:u,outputLength:d,inverse:n,onesided:r}},$o=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(`;`),es=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],ts=(e,t,n)=>e.registerUniform(`batch`,`u32`).registerUniform(`signalLength`,`u32`).registerUniform(`inner`,`u32`).registerUniform(`outputLength`,`u32`).declareVariables(t,n),ns=e=>{let{dataType:t,length:n,inputComponents:r,outputComponents:i,inverse:a,onesided:o}=e,s=H(t),c=a?1:-1,l=a?1/n:1,u=Jo(n);return{name:`DFT`,shaderCache:{hint:$o(e,`fft`),inputDependencies:[`type`]},getShaderSource:e=>{let d=K(`x`,t,[1]),f=q(`y`,t,[1]),p=e=>{let t=`inBase + (${e}) * uniforms.inner * ${r}u`;return`vec2<f32>(f32(${d.getByOffset(t)}), ${r===2?`f32(${d.getByOffset(`${t} + 1u`)})`:`0.0`})`},m;if(a&&o){let e=Math.floor(n/2)+1,t=n%2==0?`select(provided, provided - 1u, provided == ${e}u)`:`provided`;m=`
    let provided = min(uniforms.signalLength, ${e}u);
    for (var i = local_idx; i < ${n}u; i += ${Go}u) {
      if (i < provided) { smem[i] = ${p(`i`)}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${t}; k += ${Go}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else m=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${Go}u) {
      if (i < loadCount) { smem[i] = ${p(`i`)}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:h,resultOffset:g}=Zo(u,n,c),_=l===1?`smem[${g}u + i]`:`smem[${g}u + i] * ${Yo(l)}`,v=i===2?f.setByOffset(`off + 1u`,`${s}(v.y)`):``;return`
  ${ts(e,d,f)}
  var<workgroup> smem: array<vec2<f32>, ${2*Ko}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${e.mainStart(Go)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${r}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${m}
${h}    for (var i = local_idx; i < uniforms.outputLength; i += ${Go}u) {
      let v = ${_};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${f.setByOffset(`off`,`${s}(v.x)`)}
      ${v}
    }
  }`},getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:es(e),dispatchGroup:{x:e.batch}})}},rs=e=>{let{dataType:t,length:n,inputComponents:r,outputComponents:i,inverse:a,onesided:o}=e,s=H(t),c=a?1:-1,l=a?1/n:1;return{name:`DFT`,shaderCache:{hint:$o(e,`direct`),inputDependencies:[`type`]},getShaderSource:e=>{let u=K(`x`,t,[1]),d=q(`y`,t,[1]),f=e=>{let t=`inBase + (${e}) * uniforms.inner * ${r}u`;return`vec2<f32>(f32(${u.getByOffset(t)}), ${r===2?`f32(${u.getByOffset(`${t} + 1u`)})`:`0.0`})`},p=a&&o?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(n/2)+1}u);
    if (k < provided) { return ${f(`k`)}; }
    let m = ${n}u - k;
    if (m < provided) {
      let h = ${f(`m`)};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${f(`n`)}; }
    return vec2<f32>(0.0, 0.0);
  }`,m=`
      let angle = ${Yo(c*qo)} * f32(knMod) / ${Yo(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,h=i===2?d.setByOffset(`off + 1u`,`${s}(v.y)`):``,g=l===1?`acc`:`acc * ${Yo(l)}`;return`
  ${ts(e,u,d)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${p}
  ${e.mainStart(Go)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${r}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Go}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${m}
      }
      let v = ${g};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${d.setByOffset(`off`,`${s}(v.x)`)}
      ${h}
    }
  }`},getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:es(e),dispatchGroup:{x:e.batch}})}},is=e=>{if(!e||e.dataType===0)return;if(L.size(e.dims)!==1)throw Error(`DFT optional scalar inputs must have exactly 1 element.`);if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw Error(`DFT optional scalar inputs are out of JavaScript safe integer range.`);return t},as=e=>{if(!e||e.length<1)throw Error(`DFT requires at least 1 input.`);let t=e[0].dims;if(t.length<2)throw Error(`DFT input must have at least 2 dimensions.`);let n=t[t.length-1];if(n!==1&&n!==2)throw Error(`DFT input's innermost dimension must be 1 (real) or 2 (complex).`)},os=(e,t)=>{as(e.inputs);let n=e.inputs[0],r=n.dims.length,i=t.inverse!==0,a=t.onesided!==0,o=is(e.inputs[1]);if(o!==void 0&&o<=0)throw Error(`dft_length must be greater than zero.`);let s=L.normalizeAxis(is(e.inputs[2])??t.axis,r);if(s===r-1)throw Error(`DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.`);if(i&&a&&n.dims[r-1]!==2)throw Error(`Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).`);let c=Qo(n,s,i,a,o);if(c.length<=0)throw Error(`Invalid DFT length: ${c.length}`);let l=c.length<=Ko&&Jo(c.length)!==void 0?ns(c):rs(c);e.compute(l,{inputs:[0]})},ss=e=>z({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),bs=p(()=>{"use strict";F(),R(),B(),J(),ls=`[a-zA-Z]|\\.\\.\\.`,us=`(`+ls+`)+`,ds=`^`+us+`$`,fs=`(`+us+`,)*`+us,ps=`^`+fs+`$`,ms=class{constructor(e=-1){this.symbolToIndices=/* @__PURE__ */ new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},hs=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=/* @__PURE__ */ new Map,this.lhs=[],this.outputDims=[];let[n,r]=t.includes(`->`)?t.split(`->`,2):[t,``];if(!n.match(RegExp(ps)))throw Error(`Invalid LHS term`);if(n.split(`,`).forEach((t,n)=>{let r=e[n].dims.slice();if(!t.match(RegExp(ds)))throw Error(`Invalid LHS term`);let i=this.processTerm(t,!0,r,n);this.lhs.push(i)}),r===``)r+=[...this.symbolToInfo.entries()].filter(([e,t])=>t.count===1||e===`...`).map(([e])=>e).join(``);else if(!r.match(RegExp(us)))throw Error(`Invalid RHS`);r.match(RegExp(ls,`g`))?.forEach(e=>{if(e===`...`)this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let t=this.symbolToInfo.get(e);if(t===void 0)throw Error(`Invalid RHS symbol`);this.outputDims.push(t.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(e,t,n){let r=this.symbolToInfo.get(e);if(r!==void 0){if(r.dimValue!==t&&r.count!==1)throw Error(`Dimension mismatch`);r.count++,r.inputIndices.push(n)}else r={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,r)}processTerm(e,t,n,r=-1){let i=n.length,a=!1,o=[],s=0;if(!e.match(RegExp(ds))&&!t&&e!==``)throw Error(`Invalid LHS term`);let c=e.match(RegExp(ls,`g`)),l=new ms(r);return c?.forEach((e,u)=>{if(e===`...`){if(a)throw Error(`Only one ellipsis is allowed per input term`);a=!0;let e=i-c.length+1;if(e<0)throw Error(`Ellipsis out of bounds`);if(o=n.slice(s,s+e),this.hasEllipsis){if(this.ellipsisDims.length!==o.length||this.ellipsisDims.toString()!==o.toString())throw Error(`Ellipsis dimensions mismatch`)}else if(t)this.hasEllipsis=!0,this.ellipsisDims=o;else throw Error(`Ellipsis must be specified in the LHS`);for(let e=0;e<o.length;e++){let t=String.fromCharCode(48+e);l.addSymbol(t,u+e),this.addSymbol(t,n[s++],r)}}else l.addSymbol(e,u+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(e,n[s++],r)}),l}},gs=e=>e+`_max`,_s=(e,t,n,r)=>{let i=e.map(e=>e.length).map((e,n)=>K(`input${n}`,t,e)),a=L.size(r),o=q(`output`,t,r.length),s=[...n.symbolToInfo.keys()].filter(e=>!n.rhs.symbolToIndices.has(e));return{name:`Einsum`,shaderCache:{hint:n.equation,inputDependencies:e.map(()=>`rank`)},getRunData:()=>{let i=s.filter(e=>n.symbolToInfo.has(e)).map(e=>({type:12,data:n.symbolToInfo.get(e)?.dimValue||0}));i.push({type:12,data:a});let o=e.map((e,t)=>[...U(e)]).reduce((e,t)=>e.concat(t),i);return o.push(...U(r)),{outputs:[{dims:r,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o}},getShaderSource:e=>{let t=[],r=[],a=[],c=[],l=[],u=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((e,s)=>{if(n.rhs.symbolToIndices.has(s)){let r=n.rhs.symbolToIndices.get(s)?.[0];r!==void 0&&n.lhs.forEach((n,a)=>{if(e.inputIndices.includes(a)){let e=n.symbolToIndices.get(s);if(e===void 0)throw Error(`Invalid symbol error`);e.forEach(e=>{t.push(`${i[a].indicesSet(`input${a}Indices`,e,o.indicesGet(`outputIndices`,r))}`)})}})}else n.lhs.forEach((t,n)=>{if(e.inputIndices.includes(n)){let e=t.symbolToIndices.get(s);if(e===void 0)throw Error(`Invalid symbol error`);e.forEach(e=>{r.push(`${i[n].indicesSet(`input${n}Indices`,e,`${s}`)}`)}),l.push(`prod *= ${i[n].getByIndices(`input${n}Indices`)};`)}}),a.push(`for(var ${s}: u32 = 0; ${s} < uniforms.${gs(s)}; ${s}++) {`),c.push(`}`)});let d=u?[...t,`let sum = ${i.map((e,t)=>e.getByIndices(`input${t}Indices`)).join(` * `)};`]:[...t,`var sum = 0.0;`,...a,...r,`var prod = 1.0;`,...l,`sum += prod;`,...c];return`
            ${e.registerUniforms(s.map(e=>({name:`${gs(e)}`,type:`u32`}))).registerUniform(`outputSize`,`u32`).declareVariables(...i,o)}

            ${e.mainStart()}
            ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
            var outputIndices = ${o.offsetToIndices(`global_idx`)};
            ${i.map((e,t)=>`var input${t}Indices: ${i[t].type.indices};`).join(`
`)}
            ${d.join(`
`)};
            ${o.setByOffset(`global_idx`,`sum`)};
          }`}}},vs=(e,t)=>{let n=new hs(e.inputs,t.equation),r=n.outputDims,i=e.inputs.map((e,t)=>e.dims);e.compute(_s(i,e.inputs[0].dataType,n,r))},ys=e=>{let t=e.equation.replace(/\s+/g,``);return z({equation:t})}}),Es=p(()=>{"use strict";F(),R(),J(),xs=e=>{if(!e||e.length!==2)throw Error(`Expand requires 2 input.`);let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=n.length<t.length?0:n.length-t.length,i=t.length<n.length?0:t.length-n.length;for(;r<n.length&&i<t.length;++r,++i)if(n[r]!==t[i]&&n[r]!==1&&t[i]!==1)throw Error(`Expand requires shape to be broadcastable to input`)},Ss=(e,t)=>{let n=e.length-t.length,r=[];for(let t=0;t<n;++t)r.push(e[t]);for(let i=0;i<t.length;++i)r.push(t[i]===1?e[i+n]:t[i]);return r},Cs=(e,t)=>e.length>t.length?Ss(e,t):Ss(t,e),ws=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=Cs(t,n),i=e[0].dataType,a=i===9||L.size(t)===1,o=i===9||t.length>0&&t[t.length-1]%4==0?4:1,s=a||r.length>0&&r[r.length-1]%4==0?4:1,c=Math.ceil(L.size(r)/s),l=e=>{let n=K(`input`,i,t.length,o),a=q(`output`,i,r.length,s),c;if(i===9){let e=(e,t,r=``)=>`
          let outputIndices${t} = ${a.offsetToIndices(`outputOffset + ${t}u`)};
          let offset${t} = ${n.broadcastedIndicesToOffset(`outputIndices${t}`,a)};
          let index${t} = offset${t} / 4u;
          let component${t} = offset${t} % 4u;
          ${e}[${t}] = ${r}(${n.getByOffset(`index${t}`)}[component${t}]);
        `;c=`
        let outputOffset = global_idx * ${s};
        var data = vec4<u32>(0);
        ${e(`data`,0,`u32`)}
        ${e(`data`,1,`u32`)}
        ${e(`data`,2,`u32`)}
        ${e(`data`,3,`u32`)}
        ${a.setByOffset(`global_idx`,`data`)}
      }`}else c=`
        let outputIndices = ${a.offsetToIndices(`global_idx * ${s}`)};
        let inputOffset = ${n.broadcastedIndicesToOffset(`outputIndices`,a)};
        let data = ${a.type.value}(${n.getByOffset(`inputOffset / ${o}`)});
        ${a.setByOffset(`global_idx`,`data`)}
      }`;return`
    ${e.registerUniform(`vec_size`,`u32`).declareVariables(n,a)}
    ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
    ${c}`},u=[{type:12,data:c},...U(t,r)];return{name:`Expand`,shaderCache:{hint:`${r.length};${o}${s}`,inputDependencies:[`rank`]},getShaderSource:l,getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:u})}},Ts=e=>{xs(e.inputs),e.compute(ws(e.inputs),{inputs:[0]})}}),ks=p(()=>{"use strict";F(),R(),J(),oa(),Ds=e=>{let t=e[0].dataType,n=L.size(e[0].dims),r=L.size(e[1].dims),i=r%4==0;return{name:`FastGeluWithBias`,shaderCache:{hint:`${i}`,inputDependencies:[`type`,`type`]},getShaderSource:e=>{let n=K(`x`,t,[1],4),r=K(`bias`,t,[1],4),a=q(`y`,t,[1],4),o=[{name:`output_vec_size`,type:`u32`},{name:`bias_size`,type:`u32`}],s=e=>`
      let bias${e}_offset: u32 = (global_idx * 4 + ${e}) % uniforms.bias_size;
      let bias${e} = ${r.getByOffset(`bias${e}_offset / 4`)}[bias${e}_offset % 4];`,c=i?`
      let bias = ${r.getByOffset(`global_idx % (uniforms.bias_size / 4)`)};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${n.type.value}(bias0, bias1, bias2, bias3);`;return`${e.registerUniforms(o).declareVariables(n,r,a)}

    ${Qi(H(t))}

    ${e.mainStart(jn)}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_vec_size`)}

      let x = ${n.getByOffset(`global_idx`)};
      ${c}
      let x_in = x + bias;
      ${a.setByOffset(`global_idx`,$i(`x_in`))}
    }`},getRunData:e=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(n/jn/4)}})}},Os=e=>{e.inputs.length<2||L.size(e.inputs[1].dims)===0?ea(e):e.compute(Ds(e.inputs))}}),Ps=p(()=>{"use strict";F(),R(),B(),J(),As=e=>{if(!e||e.length!==2)throw Error(`Gather requires 2 inputs.`)},js=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=L.normalizeAxis(t.axis,i),o=n.slice(0);o.splice(a,1,...r);let s=n[a],c=e[0].dataType===9?4:1,l=Math.ceil(L.size(o)/c),u=[{type:12,data:l},{type:6,data:s},{type:12,data:a},...U(e[0].dims,e[1].dims,o)];return{name:`Gather`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:t=>{let n=K(`data`,e[0].dataType,e[0].dims.length,c),s=K(`inputIndices`,e[1].dataType,e[1].dims.length),l=q(`output`,e[0].dataType,o.length,c),u=e=>{let t=r.length,c=`var indicesIndices${e}  = ${s.type.indices}(0);`;for(let n=0;n<t;n++)c+=`${t>1?`indicesIndices${e}[${n}]`:`indicesIndices${e}`} = ${o.length>1?`outputIndices${e}[uniforms.axis + ${n}]`:`outputIndices${e}`};`;c+=`
          var idx${e} = ${s.getByIndices(`indicesIndices${e}`)};
          if (idx${e} < 0) {
            idx${e} = idx${e} + uniforms.axisDimLimit;
          }
          var dataIndices${e} : ${n.type.indices};
        `;for(let n=0,r=0;n<i;n++)n===a?(c+=`${i>1?`dataIndices${e}[${n}]`:`dataIndices${e}`} = u32(idx${e});`,r+=t):(c+=`${i>1?`dataIndices${e}[${n}]`:`dataIndices${e}`} = ${o.length>1?`outputIndices${e}[${r}]`:`outputIndices${e}`};`,r++);return c},d;if(e[0].dataType===9){let e=(e,t,r=``)=>`
          let outputIndices${t} = ${l.offsetToIndices(`outputOffset + ${t}u`)};
          ${u(t)};
          let offset${t} = ${n.indicesToOffset(`dataIndices${t}`)};
          let index${t} = offset${t} / 4u;
          let component${t} = offset${t} % 4u;
          ${e}[${t}] = ${r}(${n.getByOffset(`index${t}`)}[component${t}]);
        `;d=`
        let outputOffset = global_idx * ${c};
        var value = vec4<u32>(0);
        ${e(`value`,0,`u32`)}
        ${e(`value`,1,`u32`)}
        ${e(`value`,2,`u32`)}
        ${e(`value`,3,`u32`)}
        ${l.setByOffset(`global_idx`,`value`)}
      `}else d=`
      let outputIndices = ${l.offsetToIndices(`global_idx`)};
      ${u(``)};
      let value = ${n.getByIndices(`dataIndices`)};
      ${l.setByOffset(`global_idx`,`value`)};
      `;return`
      ${t.registerUniform(`outputSize`,`u32`).registerUniform(`axisDimLimit`,`i32`).registerUniform(`axis`,`u32`).declareVariables(n,s,l)}
      ${t.mainStart()}
        ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
        ${d}
      }`}}},Ms=e=>z({axis:e.axis}),Ns=(e,t)=>{let n=e.inputs;As(n),e.compute(js(e.inputs,t))}}),Rs=p(()=>{"use strict";F(),R(),J(),Fs=(e,t,n,r,i,a,o,s,c)=>{let l=[{type:12,data:a},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:o},{type:12,data:s},{type:12,data:c}],u=[a];return l.push(...U(t.dims,u)),e.compute({name:`computeSliceOffsets`,shaderCache:{hint:`${i.length}_${n.length}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:u,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:l}),getShaderSource:e=>{let r=[K(`indices_data`,t.dataType,t.dims.length),q(`input_slice_offsets_data`,12,1,1)],a=[{name:`output_size`,type:`u32`},{name:`batch_dims`,type:`u32`},{name:`input_dims`,type:`u32`,length:i.length},{name:`sizes_from_slice_dims_data`,type:`u32`,length:n.length},{name:`num_slices_per_batch`,type:`u32`},{name:`input_batch_stride`,type:`u32`},{name:`num_slice_dims`,type:`u32`}];return`
  ${e.registerUniforms(a).declareVariables(...r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?`index += i32(uniforms.input_dims);`:`index += i32(uniforms.input_dims[input_dim_idx]);`}
      }
      ${n.length===1?`relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);`:`relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);`}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`}},{inputs:[t],outputs:[-1]})[0]},Is=(e,t)=>{let n=e.inputs,r=n[0].dims,i=n[0].dataType,a=n[1].dims,o=a[a.length-1],s=L.sizeToDimension(a,a.length-1),c=L.sizeFromDimension(r,t.batchDims+o),l=L.sizeToDimension(r,t.batchDims),u=L.sizeFromDimension(r,t.batchDims),d=s/l,f=Array(o),p=c;for(let e=0;e<o;++e)f[o-1-e]=p,p*=r[t.batchDims+o-1-e];let m=Fs(e,n[1],f,t.batchDims,r,s,d,u,o),h=t.batchDims+o;if(h>r.length)throw Error(`last dimension of indices must not be larger than rank of input tensor`);let g=a.slice(0,-1).concat(r.slice(h)),_=L.size(g),v=[{type:12,data:_},{type:12,data:c},...U(n[0].dims,m.dims,g)];e.compute({name:`GatherND`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:g,dataType:i}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:v}),getShaderSource:e=>{let t=K(`data`,n[0].dataType,n[0].dims.length),r=K(`slice_offsets`,12,m.dims.length),i=q(`output`,n[0].dataType,g.length);return`
          ${e.registerUniform(`output_size`,`u32`).registerUniform(`slice_size`,`u32`).declareVariables(t,r,i)}
            ${e.mainStart()}
            ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`}},{inputs:[n[0],m]})},Ls=e=>({batchDims:e.batch_dims,cacheKey:``})}),Us=p(()=>{"use strict";F(),R(),B(),J(),zs=(e,t)=>{if(e.length<3||e.length>4)throw Error(`GatherBlockQuantized requires 3 or 4 inputs.`);let n=L.normalizeAxis(t.quantizeAxis,e[0].dims.length),r=t.blockSize,i=e[0],a=e[2],o=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((e,t)=>t===n?Math.ceil(e/r)===a.dims[t]:e===a.dims[t]).reduce((e,t)=>e&&t,!0))throw Error(`Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.`);if(o){if(o.dataType!==i.dataType)throw Error(`Zero point must have the same data type as the input tensor.`);if(o.dims.length!==a.dims.length||!o.dims.map((e,t)=>e===a.dims[t]).reduce((e,t)=>e&&t,!0))throw Error(`Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.`)}},Bs=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=L.normalizeAxis(t.gatherAxis,i),o=L.normalizeAxis(t.quantizeAxis,i),s=n.slice(0);s.splice(a,1,...r);let c=L.size(s),l=e[2].dataType,u=e[0].dataType===22,d=[{type:12,data:c},{type:12,data:o},{type:12,data:a},{type:12,data:t.blockSize},...U(...e.map((e,t)=>e.dims),s)];return{name:`GatherBlockQuantized`,shaderCache:{hint:`${t.cacheKey};${e.filter((e,t)=>t!==1).map(e=>e.dims.join(`_`)).join(`;`)}`,inputDependencies:Array.from({length:e.length},(e,t)=>`rank`)},getRunData:()=>({outputs:[{dims:s,dataType:l}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:d}),getShaderSource:t=>{let i=K(`data`,e[0].dataType,e[0].dims.length),o=K(`inputIndices`,e[1].dataType,e[1].dims.length),c=K(`scales`,e[2].dataType,e[2].dims.length),d=e.length>3?K(`zeroPoint`,e[3].dataType,e[3].dims.length):void 0,f=q(`output`,l,s.length),p=[i,o,c];return d&&p.push(d),`
        ${t.registerUniforms([{name:`output_size`,type:`u32`},{name:`quantize_axis`,type:`u32`},{name:`gather_axis`,type:`u32`},{name:`block_size`,type:`u32`}]).declareVariables(...p,f)}
        ${t.mainStart()}
        let output_indices = ${f.offsetToIndices(`global_idx`)};
        var indices_indices = ${o.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${f.indicesGet(`output_indices`,`uniforms.gather_axis + i`)};
            ${o.indicesSet(`indices_indices`,`i`,`index`)};
          }`:`indices_indices = ${f.indicesGet(`output_indices`,`uniforms.gather_axis`)};`};
        var data_indices = ${i.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${f.indicesGet(`output_indices`,`i`)};
          ${i.indicesSet(`data_indices`,`i`,`index`)};
        }
        var index_from_indices = ${o.getByIndices(`indices_indices`)};
        if (index_from_indices < 0) {
          index_from_indices += ${n[a]};
        }
        ${i.indicesSet(`data_indices`,`uniforms.gather_axis`,`u32(index_from_indices)`)};
        for (var i = uniforms.gather_axis + 1; i < ${s.length}; i++) {
          let index = ${f.indicesGet(`output_indices`,`i + ${r.length} - 1`)};
          ${i.indicesSet(`data_indices`,`i`,`index`)};
        }
        let data_offset = ${i.indicesToOffset(`data_indices`)};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${i.getByOffset(`data_offset / 8`)};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${u?`unpack4xI8`:`unpack4xU8`}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${c.indicesGet(`data_indices`,`uniforms.quantize_axis`)} / uniforms.block_size;
        ${c.indicesSet(`scale_indices`,`uniforms.quantize_axis`,`quantize_axis_index`)};
        var scale = ${c.getByIndices(`scale_indices`)};
        ${d?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${d.indicesToOffset(`zero_point_indices`)};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${d.getByOffset(`zero_point_offset / 8`)};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${u?`unpack4xI8`:`unpack4xU8`}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:`var zero_point = 0`};
        let dequantized_data = ${H(l)}(quantized_data - zero_point) * scale;
        ${f.setByOffset(`global_idx`,`dequantized_data`)};
    }`}}},Vs=(e,t)=>{let n=e.inputs;zs(n,t),e.compute(Bs(e.inputs,t))},Hs=e=>z({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Js=p(()=>{"use strict";F(),R(),B(),J(),Ws=e=>{if(!e||e.length!==2)throw Error(`GatherElements requires 2 inputs.`);if(e[0].dims.length<1)throw Error(`GatherElements requires that the data input be rank >= 1.`);if(e[0].dims.length!==e[1].dims.length)throw Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Gs=(e,t)=>{let n=e[0].dims,r=e[0].dataType,i=n.length,a=e[1].dims,o=e[1].dataType,s=L.normalizeAxis(t.axis,i),c=n[s],l=a.slice(0),u=L.size(l),d=K(`input`,r,i),f=K(`indicesInput`,o,a.length),p=q(`output`,r,l.length),m=[{type:12,data:u},{type:6,data:c},{type:12,data:s}];return m.push(...U(n,a,l)),{name:`GatherElements`,shaderCache:{inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:e=>`
      ${e.registerUniform(`outputSize`,`u32`).registerUniform(`axisDimLimit`,`i32`).registerUniform(`axis`,`u32`).declareVariables(d,f,p)}
      ${e.mainStart()}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

      let outputIndices = ${p.offsetToIndices(`global_idx`)};

      var idx = ${f.getByOffset(`global_idx`)};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${d.type.indices}(outputIndices);
      ${d.indicesSet(`inputIndices`,`uniforms.axis`,`u32(idx)`)};
      let value = ${d.getByIndices(`inputIndices`)};

      ${p.setByOffset(`global_idx`,`value`)};
  }`}},Ks=e=>z({axis:e.axis}),qs=(e,t)=>{let n=e.inputs;Ws(n),e.compute(Gs(e.inputs,t))}}),$s=p(()=>{"use strict";F(),R(),J(),Ys=e=>{if(!e)throw Error(`Input is missing`);if(e.length<2||e.length>3)throw Error(`Invaid input number.`);if(e.length===3&&e[2].dims.length>2)throw Error(`Invalid input shape of C`);if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw Error(`Input types are mismatched`)},Xs=(e,t)=>{let n=e[0].dims.slice(),r=e[1].dims.slice(),[i,a,o]=Zt.getShapeOfGemmResult(n,t.transA,r,t.transB,e.length===3?e[2].dims:void 0),s=[i,a];if(!s)throw Error(`Can't use gemm on the given tensors`);let c=Math.ceil(a/16),l=Math.ceil(i/16);L.size(s);let u=[{type:12,data:c},{type:12,data:i},{type:12,data:a},{type:12,data:o},{type:1,data:t.alpha},{type:1,data:t.beta}],d=[`type`,`type`];return e.length===3&&(u.push(...U(e[2].dims)),d.push(`rank`)),u.push(...U(s)),{name:`GemmShared`,shaderCache:{hint:`${t.cacheKey}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:c*l},programUniforms:u}),getShaderSource:n=>{let r=K(`a`,e[0].dataType,e[0].dims),i=K(`b`,e[1].dataType,e[1].dims),a=null,o=[r,i];e.length===3&&(a=K(`c`,e[2].dataType,e[2].dims.length),o.push(a));let c=q(`output`,e[0].dataType,s.length);o.push(c);let l=[{name:`num_tile_n`,type:`u32`},{name:`M`,type:`u32`},{name:`N`,type:`u32`},{name:`K`,type:`u32`},{name:`alpha`,type:`f32`},{name:`beta`,type:`f32`}],u=``,d=``;t.transA&&t.transB?(d=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[k][local_id.y] * tile_b[local_id.x][k];`):t.transA&&!t.transB?(d=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[k][local_id.y] * tile_b[k][local_id.x];`):!t.transA&&t.transB?(d=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[local_id.y][k] * tile_b[local_id.x][k];`):!t.transA&&!t.transB&&(d=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${r.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${i.type.value}(0);
      }
      `,u=`value += tile_a[local_id.y][k] * tile_b[k][local_id.x];`);let f=t.alpha===1?``:`value *= uniforms.alpha;`;return`
  ${n.registerUniforms(l).declareVariables(...o)}
  var<workgroup> tile_a: array<array<${r.type.storage}, 16>, 16>;
  var<workgroup> tile_b: array<array<${i.type.storage}, 16>, 16>;
  ${n.mainStart([16,16,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * 16;
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * 16;
    let num_tiles = (uniforms.K - 1) / 16 + 1;
    var k_start = 0u;
    var value = ${c.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${d}
      k_start = k_start + 16;
      workgroupBarrier();

      for (var k: u32 = 0u; k < 16; k++) {
        ${u}
      }
      workgroupBarrier();
    }

    ${f}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${a==null?``:`let cOffset = ${a.broadcastedIndicesToOffset(`vec2(m, n)`,c)}; value += ${c.type.value}(uniforms.beta) * ${a.getByOffset(`cOffset`)};`}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`}}},Zs=e=>({transA:e.transA,transB:e.transB,alpha:e.alpha,beta:e.beta,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}),Qs=(e,t)=>{Ys(e.inputs),e.compute(Xs(e.inputs,t))}}),mc=p(()=>{"use strict";F(),R(),B(),J(),[ec,tc,nc,rc]=[0,1,2,3],ic=e=>{if(e[0].dims.length!==4)throw Error(`only 4-D tensor is supported.`);if(e[0].dims.length!==e[1].dims.length)throw Error(`input dimensions must be equal to grid dimensions`);if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw Error(`grid batch size must match input batch size`)},ac=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,oc=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,sc=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,cc=e=>`
  ${e.paddingMode===`reflection`?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:``}
`,lc=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${ec}] = batch;
     indices[${tc}] = channel;`+(()=>{switch(n.paddingMode){case`zeros`:return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${nc}] = u32(r);
            indices[${rc}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case`border`:return`
          indices[${nc}] = u32(clamp(r, 0, H - 1));
          indices[${rc}] = u32(clamp(c, 0, W - 1));
        `;case`reflection`:return`
          indices[${nc}] = gs_reflect(r, border[1], border[3]);
          indices[${rc}] = gs_reflect(c, border[0], border[2]);
        `;default:throw Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices(`indices`)};
  }
`,uc=(e,t,n)=>(()=>{switch(n.mode){case`nearest`:return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${ec}], indices[${tc}], border);
        `;case`bilinear`:return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${ec}], indices[${tc}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${ec}], indices[${tc}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${ec}], indices[${tc}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${ec}], indices[${tc}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case`bicubic`:return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${ec}], indices[${tc}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset(`global_idx`,`result`)}`,dc=(e,t)=>{let n=K(`x`,e[0].dataType,e[0].dims.length),r=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=K(`grid`,e[1].dataType,r.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format===`NHWC`&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[ec,tc,nc,rc]=[0,3,1,2]);let o=q(`output`,e[0].dataType,a.length),s=n.type.value,c=[{type:12,data:L.size(a)},...U(e[0].dims,r,a)];return{name:`GridSample`,shaderCache:{hint:`${t.cacheKey}`,inputDependencies:[`type`,`type`]},getRunData:e=>{let t=L.size(a);return{outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(t/64)},programUniforms:c}},getShaderSource:e=>`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(n,i,o)}
  ${ac}
  ${oc(s)}
  ${sc(t)}
  ${cc(t)}
  ${lc(n,s,t)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let H_in = i32(uniforms.x_shape[${nc}]);
      let W_in = i32(uniforms.x_shape[${rc}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${o.offsetToIndices(`global_idx`)};
      var grid_indices = vec3<u32>(indices[${ec}], indices[${nc}], indices[${rc}]);
      let nxy = ${i.getByIndices(`grid_indices`)};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${uc(o,s,t)}
  }`}},fc=(e,t)=>{ic(e.inputs),e.compute(dc(e.inputs,t))},pc=e=>z({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),xc=p(()=>{"use strict";F(),R(),B(),yn(),ai(),J(),Xn(),Z=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,hc=(e,t)=>{let n=e[0],r=Z(e,1),i=Z(e,2),a=Z(e,3),o=Z(e,4),s=Z(e,5),c=Z(e,6),l=Z(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input query is expected to have 3 or 5 dimensions`);let u=n.dims[0],d=n.dims[1],f=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],p=d,m=0,h=0,g=Math.floor(f/t.numHeads);if(c&&l&&L.size(c.dims)&&L.size(l.dims)){if(c.dims.length!==4)throw Error(`Input "past_key" is expected to have 4 dimensions`);if(c.dims[0]!==u||c.dims[1]!==t.numHeads||c.dims[3]!==g)throw Error(`Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)`);if(l.dims[0]!==u||l.dims[1]!==t.numHeads||l.dims[3]!==g)throw Error(`Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)`);if(c.dims[2]!==l.dims[2])throw Error(`Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)`);if(l.dims.length!==4)throw Error(`Input "past_value" is expected to have 4 dimensions`);m=c.dims[2],h=c.dims[2]}else if(c&&L.size(c.dims)||l&&L.size(l.dims))throw Error(`Input "past_key" and "past_value" shall be both present or both absent`);let _;if(r&&L.size(r.dims)>0){if(n.dims.length!==3)throw Error(`Input "query" is expected to have 3 dimensions when key is given`);if(r.dims.length<3||r.dims.length>5)throw Error(`Input "key" is expected to have 3, 4, or 5 dimensions`);if(n.dims[0]!==r.dims[0])throw Error(`Input "query" and "key" shall have same dim 0 (batch size)`);if(r.dims.length===3){if(r.dims[2]!==n.dims[2])throw Error(`Input "query" and "key" shall have same dim 2 (hidden_size)`);_=2,p=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==g)throw Error(`Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv`);if(i)throw Error(`Expect "value" be none when "key" has packed kv format.`);_=5,p=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==g)throw Error(`Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key`);_=0,p=r.dims[2]}}else{if(n.dims.length!==5)throw Error(`Input "query" is expected to have 5 dimensions when key is empty`);if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw Error(`Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv`);_=3}if(a&&L.size(a.dims)>0){if(a.dims.length!==1)throw Error(`Input "bias" is expected to have 1 dimension`);if(r&&r.dims.length===5&&r.dims[3]===2)throw Error(`bias is not allowed for packed kv.`)}let v=m+p,y=0;if(o&&L.size(o.dims)>0){y=8;let e=o.dims;throw e.length===1?e[0]===u?y=1:e[0]===3*u+2&&(y=3):e.length===2&&e[0]===u&&e[1]===v&&(y=5),Error(y===8?`Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)`:`Mask not supported`)}let b=!1,x=f;if(i&&L.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw Error(`Input "value" is expected to have 3 or 4 dimensions`);if(n.dims[0]!==i.dims[0])throw Error(`Input "query" and "value" shall have same dim 0 (batch_size)`);if(i.dims.length===3){if(p!==i.dims[1])throw Error(`Input "key" and "value" shall have the same dim 1 (kv_sequence_length)`);x=i.dims[2]}else{if(p!==i.dims[2])throw Error(`Input "key" and "value" shall have the same dim 2 (kv_sequence_length)`);x=i.dims[1]*i.dims[3],b=!0}}if(o&&L.size(o.dims)>0)throw Error(`Key padding mask is not supported`);if(s&&L.size(s.dims)>0){if(s.dims.length!==4)throw Error(`Input "attention_bias" is expected to have 4 dimensions`);if(s.dims[0]!==u||s.dims[1]!==t.numHeads||s.dims[2]!==d||s.dims[3]!==v)throw Error(`Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:m,kvSequenceLength:p,totalSequenceLength:v,maxSequenceLength:h,inputHiddenSize:0,hiddenSize:f,vHiddenSize:x,headSize:g,vHeadSize:Math.floor(x/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:y,scale:t.scale,broadcastResPosBias:!1,passPastInKv:b,qkvFormat:_}},gc=e=>z({...e}),_c=z({perm:[0,2,1,3]}),vc=(e,t,n,r,i,a,o)=>{let s=[r,i,a],c=L.size(s),l=[{type:12,data:c},{type:12,data:o},{type:12,data:a}];return e.compute({name:`MultiHeadAttentionAddBias`,shaderCache:{inputDependencies:[`type`,`type`]},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:l}),getShaderSource:e=>{let r=q(`qkv_with_bias`,t.dataType,s),i=K(`qkv`,t.dataType,s),a=K(`bias`,n.dataType,s);return`
  ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`bias_offset`,type:`u32`},{name:`hidden_size`,type:`u32`}]).declareVariables(i,a,r)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`}},{inputs:[t,n],outputs:[-1]})[0]},yc=(e,t,n,r,i,a,o,s)=>{let c=a;if(o&&L.size(o.dims)>0){if(r===1)throw Error(`AddBiasReshape is not implemented. Please export your model with packed QKV or KV`);return c=vc(e,a,o,t,r,n*i,s),c=c.reshape([t,r,n,i]),n===1||r===1?c:e.compute(qn(c,_c.perm),{inputs:[c],outputs:[-1]})[0]}return a.dims.length===3&&(c=a.reshape([t,r,n,i])),n===1||r===1?c:e.compute(qn(c,_c.perm),{inputs:[c],outputs:[-1]})[0]},bc=(e,t)=>{let n=hc(e.inputs,t),r=e.inputs[0],i=Z(e.inputs,1),a=Z(e.inputs,2),o=Z(e.inputs,3),s=Z(e.inputs,4),c=Z(e.inputs,5),l=Z(e.inputs,6),u=Z(e.inputs,7);if(r.dims.length===5)throw Error(`Packed QKV is not implemented`);if(i?.dims.length===5)throw Error(`Packed KV is not implemented`);let d=i&&a&&i.dims.length===4&&a.dims.length===4,f=yc(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,r,o,0);if(d)return ni(e,f,i,a,s,void 0,l,u,c,n);if(!i||!a)throw Error(`key and value must be provided`);let p=yc(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,i,o,n.hiddenSize),m=yc(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,a,o,2*n.hiddenSize);ni(e,f,p,m,s,void 0,l,u,c,n)}}),kc=p(()=>{"use strict";F(),R(),B(),J(),Sc=e=>{if(!e||e.length<1)throw Error(`too few inputs`)},Cc=(e,t)=>{let n=[],r=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(e=>n.push(Number(e))),r=n.length),z({numOutputs:r,axis:t.axis,splitSizes:n})},wc=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${G(`uniforms.size_in_split_axis`,`i`,e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Tc=e=>{let t=e.length,n=[];for(let r=0;r<t;++r){let i=e[r].setByIndices(`indices`,`input[global_idx]`);t===1?n.push(i):r===0?n.push(`if (output_number == ${r}u) { ${i} }`):r===t-1?n.push(`else { ${i} }`):n.push(`else if (output_number == ${r}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},Ec=(e,t)=>{let n=e[0].dims,r=L.size(n),i=e[0].dataType,a=L.normalizeAxis(t.axis,n.length),o=Array(t.numOutputs),s=K(`input`,i,n.length),c=Array(t.numOutputs),l=[],u=[],d=0,f=[{type:12,data:r}];for(let r=0;r<t.numOutputs;r++){d+=t.splitSizes[r],c[r]=d;let s=n.slice();s[a]=t.splitSizes[r],u.push(s),o[r]=q(`output${r}`,i,s.length),l.push({dims:u[r],dataType:e[0].dataType})}return f.push({type:12,data:c},...U(n,...u)),{name:`Split`,shaderCache:{hint:t.cacheKey,inputDependencies:[`rank`]},getShaderSource:e=>`
  ${e.registerUniform(`input_size`,`u32`).registerUniform(`size_in_split_axis`,`u32`,c.length).declareVariables(s,...o)}
  ${wc(c.length)}
  ${Tc(o)}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.input_size`)}

    var indices = ${s.offsetToIndices(`global_idx`)};
    var index = ${s.indicesGet(`indices`,a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${G(`uniforms.size_in_split_axis`,`output_number - 1u`,c.length)};
      ${s.indicesSet(`indices`,a,`index`)};
    }
    writeBufferData(output_number, indices, global_idx);
  }`,getRunData:()=>({outputs:l,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:f})}},Dc=(e,t)=>{Sc(e.inputs);let n=e.inputs.length===1?t:Cc(e.inputs,t);e.compute(Ec(e.inputs,n),{inputs:[0]})},Oc=e=>{let t=e.axis,n=e.splitSizes,r=e.numOutputs<0?n.length:e.numOutputs;if(r!==n.length)throw Error(`numOutputs and splitSizes length must be equal`);return z({axis:t,numOutputs:r,splitSizes:n})}}),Nc=p(()=>{"use strict";F(),R(),B(),J(),Ac=(e,t)=>{let[n,r,i,a]=e,{numHeads:o,rotaryEmbeddingDim:s}=t;if(n.dims.length!==3&&n.dims.length!==4)throw Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!L.areEqual(r.dims,[])&&!L.areEqual(r.dims,[1])&&r.dims.length!==2)throw Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(i.dims.length!==2)throw Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!L.areEqual(i.dims,a.dims))throw Error(`Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape`);if(s>0&&o===0)throw Error(`num_heads must be provided if rotary_embedding_dim is specified`);let c=n.dims[0],l=n.dims[n.dims.length-2],u=i.dims[0],d=L.sizeFromDimension(n.dims,1)/l,f=s===0?i.dims[1]*2:d/o;if(s>f)throw Error(`rotary_embedding_dim must be less than or equal to head_size`);if(r.dims.length===2){if(c!==r.dims[0])throw Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(l!==r.dims[1])throw Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(l>u)throw Error(`Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported`);if(f/2!==i.dims[1]&&s/2!==i.dims[1])throw Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},jc=(e,t)=>{let{interleaved:n,numHeads:r,rotaryEmbeddingDim:i,scale:a}=t,o=e[0].dims[0],s=L.sizeFromDimension(e[0].dims,1),c=e[0].dims[e[0].dims.length-2],l=s/c,u=e[2].dims[1],d=i===0?u*2:l/r,f=[o,c,l/d,d-u],p=L.computeStrides(f),m=[{type:1,data:a},{type:12,data:f},{type:12,data:p},...e[0].dims.length===3?Array({type:12,data:[s,l,d,1]}):[],...e[0].dims.length===4?Array({type:12,data:[s,d,c*d,1]}):[],...U(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)];return{name:`RotaryEmbedding`,shaderCache:{hint:z({interleaved:n}).cacheKey,inputDependencies:[`rank`,`rank`,`rank`,`rank`]},getShaderSource:t=>{let r=K(`input`,e[0].dataType,e[0].dims.length),i=K(`position_ids`,e[1].dataType,e[1].dims.length),a=K(`cos_cache`,e[2].dataType,e[2].dims.length),o=K(`sin_cache`,e[3].dataType,e[3].dims.length),s=q(`output`,e[0].dataType,e[0].dims.length);return t.registerUniforms([{name:`scale`,type:`f32`},{name:`global_shape`,type:`u32`,length:f.length},{name:`global_strides`,type:`u32`,length:p.length},{name:`input_output_strides`,type:`u32`,length:p.length}]),`
        ${t.declareVariables(r,i,a,o,s)}

        ${t.mainStart(jn)}
          let half_rotary_emb_dim = uniforms.${a.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${t.guardAgainstOutOfBoundsWorkgroupSizes(`size`)}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${i.broadcastedIndicesToOffset(`bsnh.xy`,q(``,i.type.tensor,2))};
            let position_id =
                u32(${i.getByOffset(`position_ids_idx`)}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${r.getByOffset(`i`)} * ${a.get(`position_id`,`bsnh[3]`)} -
                ${r.getByOffset(`j`)} * ${o.get(`position_id`,`bsnh[3]`)};
            ${s.setByOffset(`i`,`re`)}
            let im = ${r.getByOffset(`i`)} * ${o.get(`position_id`,`bsnh[3]`)} +
                ${r.getByOffset(`j`)} * ${a.get(`position_id`,`bsnh[3]`)};
            ${s.setByOffset(`j`,`im`)}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${s.setByOffset(`k`,r.getByOffset(`k`))}
          }
        }`},getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(L.size(f)/jn)},programUniforms:m})}},Mc=(e,t)=>{Ac(e.inputs,t),e.compute(jc(e.inputs,t))}}),zc=p(()=>{"use strict";B(),F(),ai(),xc(),kc(),Xn(),Nc(),J(),Pc=(e,t)=>{if(t.doRotary&&e.length<=7)throw Error(`cos_cache and sin_cache inputs are required if do_rotary is specified`);let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4];if(t.doRotary!==0&&e.length<=7)throw Error(`cos_cast and sin_cache are expected if do_rotary attribute is non-zero`);if(t.localWindowSize!==-1)throw Error(`Local attention is not supported`);if(t.softcap!==0)throw Error(`Softcap is not supported`);if(t.rotaryInterleaved!==0)throw Error(`Rotary interleaved is not supported`);if(t.smoothSoftmax)throw Error(`Smooth softmax is not supported`);if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input query is expected to have 3 or 5 dimensions`);let s=n.dims[0],c=n.dims[1],l=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],u=c,d=0,f=!r||r.dims.length===0,p=Math.floor(f?l/(t.numHeads+2*t.kvNumHeads):l/t.numHeads);f&&(l=p*t.numHeads);let m=a&&a.dims.length!==0,h=o&&o.dims.length!==0;if(m&&a.dims.length===4&&a.dims[0]===s&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===p)throw Error(`BSNH pastKey/pastValue is not supported`);if(m&&h){if(a.dims.length!==4)throw Error(`Input "past_key" is expected to have 4 dimensions`);if(o.dims.length!==4)throw Error(`Input "past_value" is expected to have 4 dimensions`);d=a.dims[2]}else if(m||h)throw Error(`Input "past_key" and "past_value" shall be both present or both absent`);let g=1;if(r&&r.dims.length>0){if(n.dims.length!==3)throw Error(`Input "query" is expected to have 3 dimensions when key is given`);if(r.dims.length<3||r.dims.length>5)throw Error(`Input "key" is expected to have 3, 4, or 5 dimensions`);if(n.dims[0]!==r.dims[0])throw Error(`Input "query" and "key" shall have same dim 0 (batch size)`);if(r.dims.length===3){if(n.dims[2]%r.dims[2]!==0)throw Error(`Dimension 2 of "query" should be a multiple of "key"`);u=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==p)throw Error(`Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv`);if(i)throw Error(`Expect "value" be none when "key" has packed kv format.`);u=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==p)throw Error(`Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key`);u=r.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw Error(`Input "query" is expected to have 3 or 5 dimensions when key is empty`);if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw Error(`Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv`);g=3}let _=!1,v=t.kvNumHeads?p*t.kvNumHeads:l;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw Error(`Input "value" is expected to have 3 or 4 dimensions`);if(n.dims[0]!==i.dims[0])throw Error(`Input "query" and "value" shall have same dim 0 (batch_size)`);if(i.dims.length===3){if(u!==i.dims[1])throw Error(`Input "key" and "value" shall have the same dim 1 (kv_sequence_length)`);v=i.dims[2]}else{if(u!==i.dims[2])throw Error(`Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)`);v=i.dims[1]*i.dims[3],_=!0}}let y=e.length>4?e[5]:void 0;if(y){if(y.dims.length===0)throw Error(`seqlens_k must be at least 1D, got scalar.`);let e=y.dims.reduce((e,t)=>e*t,1);if(e!==s)throw Error(`seqlens_k must have batch_size (${s}) elements, got ${e}.`);for(let e=0;e<y.dims.length;e++)if(y.dims[e]!==1&&y.dims[e]!==s)throw Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${s}), got dims[${e}] = ${y.dims[e]}.`)}return{batchSize:s,sequenceLength:c,pastSequenceLength:d,kvSequenceLength:u,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:l,vHiddenSize:v,headSize:p,vHeadSize:Math.floor(v/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:0,scale:t.scale,broadcastResPosBias:!1,passPastInKv:_,qkvFormat:g}},Fc=z({perm:[0,2,1,3]}),Ic=(e,t,n)=>{let r=t,i=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(r=t.reshape([n.batchSize,n.kvSequenceLength,i,n.headSize]),r=e.compute(qn(r,Fc.perm),{inputs:[r],outputs:[-1]})[0]),r},Lc=(e,t,n,r)=>{let i=[`type`,`type`],a=[e*t],o=e*t,s=[{type:12,data:o},{type:12,data:t},{type:12,data:e}];return{name:`GeneratePositionIds`,shaderCache:{hint:`${e};${t}`,inputDependencies:i},getRunData:()=>({outputs:[{dims:a,dataType:7}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:e=>{let t=K(`seq_lens`,n.dataType,n.dims),i=K(`total_seq_lens`,r.dataType,r.dims),o=q(`pos_ids`,7,a);return`
  ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`sequence_length`,type:`u32`},{name:`batch_size`,type:`u32`}]).declareVariables(t,i,o)}
  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
    let total_sequence_length = u32(${i.getByOffset(`0`)});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${t.getByOffset(`batch_idx`)};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${o.setByOffset(`global_idx`,`pos_id`)}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${o.setByOffset(`global_idx`,`pos_id`)}
    } else if (global_idx < uniforms.batch_size) {
      ${o.setByOffset(`global_idx`,`seqlen`)}
    };
  }
  `}}},Rc=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw Error(`GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.`);let n=Pc(e.inputs,t);if(e.inputs[0].dims.length===5)throw Error(`Packed QKV is not implemented`);if(e.inputs[1]?.dims.length===5)throw Error(`Packed KV is not implemented`);let r=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,o=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,s=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,c=e.inputs.length>4?e.inputs[5]:void 0,l=e.inputs.length>5?e.inputs[6]:void 0,u=n.kvNumHeads?n.kvNumHeads:n.numHeads,d=z({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,u*n.headSize,u*n.headSize]}),[f,p,m]=!i&&!a?e.compute(Ec([r],d),{inputs:[r],outputs:[-1,-1,-1]}):[r,i,a],h,g;if(t.doRotary){let r=e.compute(Lc(n.batchSize,n.sequenceLength,c,l),{inputs:[c,l],outputs:[-1]})[0],i=e.inputs[7],a=e.inputs[8],o=z({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),s=[f,r,i,a],u=[-1];h=e.compute(jc(s,o),{inputs:s,outputs:u})[0],s.splice(0,1,p);let d=z({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});g=e.compute(jc(s,d),{inputs:s,outputs:u})[0]}let _=yc(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?h:f,void 0,0),v=Ic(e,t.doRotary?g:p,n),y=Ic(e,m,n);ni(e,_,v,y,void 0,void 0,o,s,void 0,n,c,l)}}),Wc=p(()=>{"use strict";F(),R(),Xn(),J(),Bc=(e,t,n,r,i,a,o,s)=>{let c=W(a),l=c===1?`f32`:`vec${c}f`,u=c===1?`vec2f`:`mat2x${c}f`,d=i*o,f=64;d===1&&(f=256);let p=[i,o,a/c],m=[i,o,2],h=[`rank`,`type`,`type`],g=[];return g.push(...U(p,m)),e.compute({name:`InstanceNormComputeChannelScaleShift`,shaderCache:{hint:`${c};${s};${f}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:m,dataType:1}],dispatchGroup:{x:d},programUniforms:g}),getShaderSource:e=>{let i=K(`x`,t.dataType,3,c),a=[i,K(`scale`,n.dataType,n.dims),K(`bias`,r.dataType,r.dims),q(`output`,1,3,2)];return`
  var<workgroup> workgroup_shared : array<${u}, ${f}>;
  const workgroup_size = ${f}u;
  ${e.declareVariables(...a)}
  ${e.mainStart(f)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${l}(0);
    var squared_sum = ${l}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${l}(${i.get(`batch`,`channel`,`h`)});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${u}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Fn(`workgroup_shared[0][0]`,c)} / f32(hight * ${c});
      let squared_sum_final = ${Fn(`workgroup_shared[0][1]`,c)} / f32(hight * ${c});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${s}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`}},{inputs:[t,n,r],outputs:[-1]})[0]},Vc=(e,t,n)=>{let r=t[0].dims,i=r,a=r[0],o=r[1],s=L.sizeFromDimension(r,2),c=W(s),l=L.size(i)/c,u=Bc(e,t[0],t[1],t[2],a,s,o,n.epsilon),d=[a,o,s/c],f=[a,o];e.compute({name:`InstanceNormalization`,shaderCache:{hint:`${c}`,inputDependencies:[`type`,`none`]},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},...U(d,f,d)]}),getShaderSource:e=>{let n=K(`x`,t[0].dataType,d.length,c),r=K(`scale_shift`,1,f.length,2),i=q(`output`,t[0].dataType,d.length,c),a=[n,r,i];return`
  ${e.registerUniform(`output_size`,`u32`).declareVariables(...a)}
  ${e.mainStart()}
  ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let outputIndices = ${i.offsetToIndices(`global_idx`)};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${r.getByIndices(`vec2<u32>(batch, channel)`)};
      let value = ${n.getByOffset(`global_idx`)} * ${i.type.value}(scale_shift.x) + ${i.type.value}(scale_shift.y);
      ${i.setByOffset(`global_idx`,`value`)};
  }`}},{inputs:[t[0],u]})},Hc=(e,t,n)=>{let r=t[0].dims,i=r,a=r[0],o=r[r.length-1],s=L.sizeFromDimension(r,1)/o,c=W(o),l=L.size(i)/c,u=[{type:12,data:s},{type:12,data:Math.floor(o/c)}],d=[`type`,`type`],f=!1,p=[0,r.length-1];for(let e=0;e<r.length-2;e++)f||=r[e+1]!==1,p.push(e+1);f&&=r[r.length-1]!==1;let m=f?e.compute(qn(e.inputs[0],p),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:r.length},(e,t)=>r[p[t]])),h=Bc(e,m,t[1],t[2],a,s,o,n.epsilon);e.compute({name:`InstanceNormalizationNHWC`,shaderCache:{hint:`${c}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:e=>{let n=V(t[0].dataType),r=c===1?`vec2f`:`mat${c}x2f`,a=e=>{let t=e===0?`x`:`y`,r=c===1?`f32`:`vec${c}f`;switch(c){case 1:return`${n}(${r}(scale.${t}))`;case 2:return`vec2<${n}>(${r}(scale[0].${t}, scale[1].${t}))`;case 4:return`vec4<${n}>(${r}(scale[0].${t}, scale[1].${t}, scale[2].${t}, scale[3].${t}))`;default:throw Error(`Not supported compoents ${c}`)}},o=K(`input`,t[0].dataType,t[0].dims,c),s=q(`output`,t[0].dataType,i,c);return`
  @group(0) @binding(0) var<storage, read> input : array<${o.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${r}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${s.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${e.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${a(0)}, ${a(1)});
  }`}},{inputs:[t[0],h]})},Uc=(e,t)=>{t.format===`NHWC`?Hc(e,e.inputs,t):Vc(e,e.inputs,t)}}),Jc=p(()=>{"use strict";F(),R(),J(),Gc=e=>{if(!e||e.length<2)throw Error(`layerNorm requires at least 2 inputs.`)},Kc=(e,t,n)=>{let r=t.simplified,i=e[0].dims,a=e[1],o=!r&&e[2],s=i,c=L.normalizeAxis(t.axis,i.length),l=L.sizeToDimension(i,c),u=L.sizeFromDimension(i,c),d=L.size(a.dims),f=o?L.size(o.dims):0;if(d!==u||o&&f!==u)throw Error(`Size of X.shape()[axis:] == ${u}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${d} and bias size of ${f}`);let p=[];for(let e=0;e<i.length;++e)e<c?p.push(i[e]):p.push(1);let m=W(u),h=[`type`,`type`],g=[{type:12,data:l},{type:1,data:u},{type:12,data:Math.floor(u/m)},{type:1,data:t.epsilon}];o&&h.push(`type`);let _=n>1,v=n>2,y=t=>{let n=V(e[0].dataType),i=[K(`x`,e[0].dataType,e[0].dims,m),K(`scale`,a.dataType,a.dims,m)];return o&&i.push(K(`bias`,o.dataType,o.dims,m)),i.push(q(`output`,e[0].dataType,s,m)),_&&i.push(q(`mean_data_output`,1,p)),v&&i.push(q(`inv_std_output`,1,p)),`
  ${t.registerUniforms([{name:`norm_count`,type:`u32`},{name:`norm_size`,type:`f32`},{name:`norm_size_vectorized`,type:`u32`},{name:`epsilon`,type:`f32`}]).declareVariables(...i)}
  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.norm_count`)}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Nn(`f32`,m)};
    var mean_square_vector = ${Nn(`f32`,m)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Pn(n,m,`x[h + offset]`)};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Fn(`mean_vector`,m)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Fn(`mean_square_vector`,m)} / uniforms.norm_size ${r?``:`- mean * mean`} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Pn(n,m,`x[j + offset]`)};
      let f32scale = ${Pn(n,m,`scale[j]`)};
      output[j + offset] = ${i[0].type.value}((f32input ${r?``:`- mean`}) * inv_std_dev * f32scale
        ${o?`+ ${Pn(n,m,`bias[j]`)}`:``}
      );
    }

    ${_?`mean_data_output[global_idx] = mean`:``};
    ${v?`inv_std_output[global_idx] = inv_std_dev`:``};
  }`},b=[{dims:s,dataType:e[0].dataType}];return _&&b.push({dims:p,dataType:1}),v&&b.push({dims:p,dataType:1}),{name:`LayerNormalization`,shaderCache:{hint:`${m};${n};${r}`,inputDependencies:h},getRunData:()=>({outputs:b,dispatchGroup:{x:Math.ceil(l/64)},programUniforms:g}),getShaderSource:y}},qc=(e,t)=>{Gc(e.inputs),e.compute(Kc(e.inputs,t,e.outputCount))}}),Zc=p(()=>{"use strict";R(),Va(),Xa(),Yc=e=>{if(!e||e.length!==2)throw Error(`MatMul requires 2 inputs.`);if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw Error(`shared dimension does not match.`)},Xc=e=>{Yc(e.inputs);let t=Yt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw Error(`Can't use matmul on the given tensors`);let n=t[t.length-1],r=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&r<8)e.compute(Ba(e.inputs,{activation:``},t));else{let i=t[t.length-2],a=L.size(e.inputs[0].dims.slice(0,-2)),o=L.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&o===1){let i=e.inputs[0].reshape([1,a,r]),o=e.inputs[1].reshape([1,r,n]),s=[1,a,n],c=[i,o];e.compute(Ya(c,{activation:``},t,s),{inputs:c})}else e.compute(Ya(e.inputs,{activation:``},t))}}}),rl=p(()=>{"use strict";F(),R(),B(),J(),Qc=(e,t)=>{if(e.length<3||e.length>4)throw Error(`MatMulNBits requires 3 or 4 inputs`);let n=e[0],r=n.dims.length;if(n.dims[r-1]!==t.k)throw Error(`The last dim of input shape does not match the k value`);let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,o=e[1];if(!L.areEqual(o.dims,[t.n,i,a]))throw Error(`The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize`);let s=e[2].dims;if(L.size(s)!==t.n*i)throw Error(`scales input size error.`);if(e.length===4){let n=e[3].dims,r=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(L.size(n)!==r)throw Error(`zeroPoints input size error.`)}},$c=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,o=t.n,s=n.slice(0,r-2),c=L.size(s),l=e[1].dims[2]/4,u=e[0].dataType,d=W(t.k),f=W(l),p=W(o),m=s.concat([i,o]),h=i>1&&o/p%2==0?2:1,g=L.size(m)/p/h,_=[],v=[c,i,a/d],y=L.convertShape(e[1].dims).slice();y.splice(-1,1,l/f),_.push(...U(v)),_.push(...U(y)),_.push(...U(e[2].dims)),e.length===4&&_.push(...U(L.convertShape(e[3].dims)));let b=[c,i,o/p];return _.push(...U(b)),{name:`MatMulNBits`,shaderCache:{hint:`${t.blockSize};${t.bits};${d};${f};${p};${h};64`,inputDependencies:Array(e.length).fill(`rank`)},getRunData:()=>({outputs:[{dims:m,dataType:u}],dispatchGroup:{x:g},programUniforms:_}),getShaderSource:n=>{let r=v.length,i=K(`a`,e[0].dataType,r,d),a=K(`b`,12,y.length,f),o=K(`scales`,e[2].dataType,e[2].dims.length),s=[i,a,o],c=e.length===4?K(`zero_points`,12,e[3].dims.length):void 0;c&&s.push(c);let u=b.length,m=q(`output`,e[0].dataType,u,p),g=V(e[0].dataType),_=(()=>{switch(d){case 1:return`array<${g}, 8>`;case 2:return`mat4x2<${g}>`;case 4:return`mat2x4<${g}>`;default:throw Error(`${d}-component is not supported.`)}})(),x=Math.floor(32/t.bits),S=Math.floor(x/8),C=()=>{let e=``;for(let n=0;n<S;n++){let r=n*t.bits*4,a=r+t.bits;e+=`
          // reuse a data (pass ${n})
            var input_offset${n>0?n:``} = ${n===0?i.indicesToOffset(`${i.type.indices}(batch, row, word_offset)`):`input_offset`};
            var a_data${n>0?n:``}: ${_};
            for (var j${n>0?n:``}: u32 = 0; j${n>0?n:``} < ${8/d}; j${n>0?n:``}++) {
              a_data${n>0?n:``}[j${n>0?n:``}] = ${i.getByOffset(`input_offset${n>0?n:``}`)};
              input_offset${n>0?n:``}++;
            }
          `;for(let i=0;i<p*h;i++)e+=`
            b_value = ${f===1?`b${i}_data`:`b${i}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${n*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${r}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${a}u) & b_mask);`}
            b_quantized_values = ${_}(${Array.from({length:4},(e,t)=>`${g}(b_value_lower[${t}]), ${g}(b_value_upper[${t}])`).join(`, `)});
            b_dequantized_values = ${d===1?`${_}(${Array.from({length:8},(e,t)=>`(b_quantized_values[${t}] - ${c?`zero_point${i}`:`zero_point`}) * scale${i}`).join(`, `)});`:`(b_quantized_values - ${_}(${Array(8).fill(`${c?`zero_point${i}`:`zero_point`}`).join(`,`)})) * scale${i};`};
            workgroup_shared[local_id.x * ${h} + ${Math.floor(i/p)}]${p>1?`[${i%p}]`:``} += ${Array.from({length:8/d},(e,t)=>`${d===1?`a_data${n>0?n:``}[${t}] * b_dequantized_values[${t}]`:`dot(a_data${n>0?n:``}[${t}], b_dequantized_values[${t}])`}`).join(` + `)};
          `}return e},w=()=>{let e=`
            var col_index = col * ${p};
            ${c?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${2**(t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${g}(${(2**(t.bits-1)).toFixed(1)});`}
            `;for(let n=0;n<p*h;n++)e+=`
            let scale${n} = ${o.getByOffset(`col_index * nBlocksPerCol + block`)};
            ${c?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${c.getByOffset(`zero_point_word_index`)} >> zero_point_bits_offset;
            let zero_point${n} = ${g}((zero_point_word) & ${t.bits===2?`0x3u`:`0xFu`});`:``}
            col_index += 1;`;return e},T=()=>{let e=`col_index = col * ${p};`;for(let t=0;t<p*h;t++)e+=`
            let b${t}_data = ${a.getByIndices(`${a.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return e+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?`0x03030303u`:`0x0F0F0F0Fu`};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${_};
            var b_dequantized_values: ${_};`,e};return`
        var<workgroup> workgroup_shared: array<${m.type.value}, ${h*64}>;
        ${n.declareVariables(...s,m)}
        ${n.mainStart([64,1,1])}
          let output_indices = ${m.offsetToIndices(`(global_idx / 64) * ${h}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += 64) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/d};
            ${w()}
            for (var word: u32 = 0; word < ${l}; word += ${f}) {
              ${T()}
              for (var i: u32 = 0; i < ${f}; i++) {
                ${C()}
                word_offset += ${x/d};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${h}) {
            var output_value: ${m.type.value} = ${m.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < 64u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${h};
            }
            ${m.setByIndices(`${m.type.indices}(batch, row, col + local_id.x)`,`output_value`)};
          }
        }`}}},el=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,o=t.n,s=n.slice(0,r-2),c=L.size(s),l=e[1].dims[2]/4,u=e[0].dataType,d=W(t.k),f=W(l),p=s.concat([i,o]),m=o%8==0?8:o%4==0?4:1,h=128/m,g=Math.floor(32/t.bits),_=h*f*g,v=_/d,y=_/t.blockSize,b=L.size(p)/m,x=[],S=[c,i,a/d],C=L.convertShape(e[1].dims).slice();C.splice(-1,1,l/f),x.push(...U(S)),x.push(...U(C)),x.push(...U(e[2].dims)),e.length===4&&x.push(...U(L.convertShape(e[3].dims)));let w=[c,i,o];return x.push(...U(w)),{name:`BlockwiseMatMulNBits32`,shaderCache:{hint:`${t.blockSize};${d};${f};${h};${m}`,inputDependencies:Array(e.length).fill(`rank`)},getRunData:()=>({outputs:[{dims:p,dataType:u}],dispatchGroup:{x:b},programUniforms:x}),getShaderSource:n=>{let r=S.length,i=K(`a`,e[0].dataType,r,d),a=K(`b`,12,C.length,f),o=K(`scales`,e[2].dataType,e[2].dims.length),s=[i,a,o],c=e.length===4?K(`zero_points`,12,e[3].dims.length):void 0;c&&s.push(c);let l=w.length,u=q(`output`,e[0].dataType,l),p=V(e[0].dataType),_=()=>{switch(d){case 1:return`
          let a_data0 = vec4<${p}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${p}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${p}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${p}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw Error(`${d}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${i.type.value}, ${v}>;
        var<workgroup> inter_results: array<array<${u.type.value}, ${h}>, ${m}>;
        ${n.declareVariables(...s,u)}
        ${n.mainStart([h,m,1])}
          let output_indices = ${u.offsetToIndices(`workgroup_index * ${m}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${y} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${v};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${v}; a_offset += 128)
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${i.getByIndices(`${i.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${i.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${y} + local_id.x;
            ${c?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${c.getByOffset(`zero_point_word_index`)} >> zero_point_bits_offset;
            let zero_point = ${p}((zero_point_word) & ${t.bits===2?`0x3u`:`0xFu`});`:`
            // The default zero point is ${2**(t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${p}(${(2**(t.bits-1)).toFixed(1)});`}
            let scale = ${o.getByOffset(`b_row * n_blocks_per_col + block`)};
            let b_data = ${a.getByIndices(`${a.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/d};
            for (var i: u32 = 0; i < ${f}; i++) {
              let b_value = ${f===1?`b_data`:`b_data[i]`};
              ${(()=>{let e=Math.floor(g/8),n=``;for(let r=0;r<e;r++){let e=r*t.bits*4,i=e+t.bits;n+=`
              ${_()}
              {${t.bits===2?`
                let half_word = b_value >> ${r*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${e}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${i}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${p}>(${Array.from({length:4},(e,t)=>`${p}(b_value_lower[${t}]), ${p}(b_value_upper[${t}])`).join(`, `)});
                let b_dequantized_values = (b_quantized_values - mat2x4<${p}>(${Array(8).fill(`zero_point`).join(`,`)})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(e,t)=>`dot(a_data${t}, b_dequantized_values[${t}])`).join(` + `)};
              }
              word_offset += ${8/d};`}return n})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${m}) {
            var output_value: ${u.type.value} = ${u.type.value}(0);
            for (var b = 0u; b < ${h}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${u.setByIndices(`${u.type.indices}(batch, row, col + local_idx)`,`output_value`)}
            }
          }
        }`}}},tl=(e,t)=>{Qc(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor(`intel`)&&e.adapterInfo.isArchitecture(`gen-12lp`)?e.compute(el(e.inputs,t)):e.compute($c(e.inputs,t))},nl=e=>z(e)}),pl=p(()=>{"use strict";F(),R(),J(),il=e=>{if(!e||e.length<1)throw Error(`Too few inputs`);if(e[0].dataType!==1&&e[0].dataType!==10)throw Error(`Input type must be float or float16.`);if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw Error(`The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].`)}},al=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
            k = i32(${e.indicesGet(`indices`,i)}) - ${G(`uniforms.pads`,i,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${G(`uniforms.x_shape`,i,t)})) {
              break;
            }
            offset += k * i32(${G(`uniforms.x_strides`,i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},ol=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${G(`uniforms.pads`,i,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${G(`uniforms.x_shape`,i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${G(`uniforms.x_shape`,i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${G(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},sl=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${G(`uniforms.pads`,i,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${G(`uniforms.x_shape`,i,t)})) {
                  k = i32(${G(`uniforms.x_shape`,i,t)}) - 1;
                }
                offset += k * i32(${G(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},cl=(e,t,n)=>{let r=``;for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet(`indices`,i)}) - ${G(`uniforms.pads`,i,n)};
                if (k < 0)  {
                  k += i32(${G(`uniforms.x_shape`,i,t)}]);
                }
                if (k >= i32(${G(`uniforms.x_shape`,i,t)})) {
                  k -= i32(${G(`uniforms.x_shape`,i,t)});
                }
                offset += k * i32(${G(`uniforms.x_strides`,i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},ll=(e,t,n)=>{switch(n.mode){case 0:return al(e,t,n.pads.length);case 1:return ol(e,t,n.pads.length);case 2:return sl(e,t,n.pads.length);case 3:return cl(e,t,n.pads.length);default:throw Error(`Invalid mode`)}},ul=(e,t)=>{let n=L.padShape(e[0].dims.slice(),t.pads),r=e[0].dims,i=[{type:12,data:L.size(n)},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;return t.mode===0&&i.push({type:a?e[2].dataType:1,data:t.value}),i.push(...U(e[0].dims,n)),{name:`Pad`,shaderCache:{hint:`${t.mode}${a}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(L.size(n)/64)},programUniforms:i}),getShaderSource:i=>{let o=q(`output`,e[0].dataType,n.length),s=K(`x`,e[0].dataType,r.length),c=s.type.value,l=ll(o,r.length,t),u=[{name:`output_size`,type:`u32`},{name:`pads`,type:`i32`,length:t.pads.length}];return t.mode===0&&u.push({name:`constant_value`,type:a?c:`f32`}),`
            ${i.registerUniforms(u).declareVariables(s,o)}
            ${i.mainStart()}
            ${i.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}

            let indices = ${o.offsetToIndices(`global_idx`)};

            var value = ${c}(0);
            ${l}
            output[global_idx] = value;
        }`}}},dl=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),r=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let t=e[3].getBigInt64Array();for(let e=0;e<t.length;e++)a[Number(t[e])]=Number(n[e]),a[Number(t[e])+i]=Number(n[e+t.length])}else n.forEach((e,t)=>a[Number(t)]=Number(e));let o=[];return a.forEach(e=>o.push(e)),{mode:t.mode,value:r,pads:o}}return t},fl=(e,t)=>{il(e.inputs);let n=dl(e.inputs,t);e.compute(ul(e.inputs,n),{inputs:[0]})}}),Nl=p(()=>{"use strict";M(),F(),R(),J(),ml=e=>{if(k.webgpu.validateInputContent&&(!e||e.length!==1))throw Error(`Pool ops requires 1 input.`)},hl=(e,t,n)=>{let r=t.format===`NHWC`,i=e.dims.slice();r&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,`dilations`),o=t.kernelShape.slice(),s=t.strides.slice(),c=a?t.dilations.slice():[],l=t.pads.slice();Xt.adjustPoolAttributes(n,i,o,s,c,l);let u=Xt.computePoolOutputShape(n,i,s,c,o,l,t.autoPad,t.ceilMode),d=Object.assign({},t);a?Object.assign(d,{kernelShape:o,strides:s,pads:l,dilations:c,cacheKey:t.cacheKey}):Object.assign(d,{kernelShape:o,strides:s,pads:l,cacheKey:t.cacheKey});let f=u.slice();return f.push(f.splice(1,1)[0]),[d,r?f:u]},gl=(e,t)=>{let n=t.format===`NHWC`,r=L.size(e),i=L.size(t.kernelShape),a=[{type:12,data:r},{type:12,data:i}],o=[{name:`outputSize`,type:`u32`},{name:`kernelSize`,type:`u32`}];if(t.kernelShape.length<=2){let e=t.kernelShape[t.kernelShape.length-1],n=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(r+i);a.push({type:12,data:e},{type:12,data:n},{type:12,data:r},{type:12,data:i}),o.push({name:`kw`,type:`u32`},{name:`sw`,type:`u32`},{name:`pwStart`,type:`u32`},{name:`pwEnd`,type:`u32`});let c=!1;if(t.kernelShape.length===2){let e=t.kernelShape[t.kernelShape.length-2],n=t.strides[t.strides.length-2],r=t.pads[t.pads.length/2-2],i=t.pads[t.pads.length-2];c=!!(r+i),a.push({type:12,data:e},{type:12,data:n},{type:12,data:r},{type:12,data:i}),o.push({name:`kh`,type:`u32`},{name:`sh`,type:`u32`},{name:`phStart`,type:`u32`},{name:`phEnd`,type:`u32`})}return[a,o,!0,s,c]}{if(n)throw Error(`Pooling with kernelShape.length > 2 is not supported for NHWC format.`);let e=L.computeStrides(t.kernelShape);return a.push({type:12,data:e},{type:12,data:t.pads},{type:12,data:t.strides}),o.push({name:`kernelStrides`,type:`u32`,length:e.length},{name:`pads`,type:`u32`,length:t.pads.length},{name:`strides`,type:`u32`,length:t.strides.length}),[a,o,!!t.pads.reduce((e,t)=>e+t),!1,!1]}},_l=(e,t,n,r,i,a,o,s,c,l,u,d)=>{let f=i.format===`NHWC`,p=t.type.value,m=q(`output`,t.type.tensor,r);if(i.kernelShape.length<=2){let r=``,l=``,h=``,g=n-(f?2:1);if(r=u?`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${g}] = indices[${g}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${g}] < 0 || xIndices[${g}]
                      >= uniforms.x_shape[${g}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset(`xIndices`)}];
                  ${a}
                }`:`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${g}] = indices[${g}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset(`xIndices`)}];
                  ${a}
                }`,i.kernelShape.length===2){let e=n-(f?3:2);l=d?`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${e}] = indices[${e}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${e}] < 0 || xIndices[${e}] >= uniforms.x_shape[${e}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${e}] = indices[${e}] * uniforms.sh - uniforms.phStart + j;
                `,h=`
              }
            `}return`
            ${e.registerUniforms(c).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}

              let indices = ${m.offsetToIndices(`global_idx`)};
              var xIndices = ${m.offsetToIndices(`global_idx`)};

              var value = ${p}(${s});
              var pad = 0;
              ${l}
              ${r}
              ${h}
              ${o}

              output[global_idx] = value;
            }`}{if(f)throw Error(`Pooling with kernelShape.length > 2 is not supported for NHWC format.`);let r=i.kernelShape.length,u=i.pads.length,d=``;return d=l?`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset(`xIndices`)}];
                ${a}
              }`:`
              }
              let x_val = x[${t.indicesToOffset(`xIndices`)}];
              ${a}
            `,`
            ${e.registerUniforms(c).declareVariables(t,m)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
              let indices = ${m.offsetToIndices(`global_idx`)};
              var xIndices = ${m.offsetToIndices(`global_idx`)};

              var offsets: array<u32, ${r}>;

              var value = ${p}(${s});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${r-1}u; j++) {
                  offsets[j] = offset / ${G(`uniforms.kernelStrides`,`j`,r)};
                  offset -= offsets[j] * ${G(`uniforms.kernelStrides`,`j`,r)};
                }
                offsets[${r-1}] = offset;

                isPad = false;
                for (var j = ${n-r}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${G(`uniforms.strides`,`j - ${n-r}u`,r)}
                    + offsets[j - ${n-r}u] - ${G(`uniforms.pads`,`j - 2u`,u)};
                  ${d}
              }
              ${o}

              output[global_idx] = value;
            }`}},vl=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,yl=e=>`${vl(e)};${e.countIncludePad}`,bl=e=>`${vl(e)};${e.storageOrder};${e.dilations}`,xl=e=>({format:e.format,autoPad:[`NOTSET`,`VALID`,`SAME_UPPER`,`SAME_LOWER`][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Sl=(e,t,n,r)=>{let[i,a]=hl(t,r,n),o=K(`x`,t.dataType,t.dims.length),s=o.type.value,c=``;i.countIncludePad?c+=`value /= ${s}(uniforms.kernelSize);`:c+=`value /= ${s}(i32(uniforms.kernelSize) - pad);`;let[l,u,d,f,p]=gl(a,i);return l.push(...U(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${d};${f};${p}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(L.size(a)/64)},programUniforms:l}),getShaderSource:e=>_l(e,o,t.dims.length,a.length,i,`value += x_val;`,c,0,u,d,f,p)}},Cl=e=>{let t=e.count_include_pad!==0,n=xl(e);if(n.ceilMode!==0)throw Error(`ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel`);let r={countIncludePad:t,...n,cacheKey:``};return{...r,cacheKey:yl(r)}},wl=(e,t)=>{ml(e.inputs),e.compute(Sl(`AveragePool`,e.inputs[0],!1,t))},Tl={autoPad:``,ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},El=e=>{let t=e.format;return{format:t,...Tl,cacheKey:t}},Dl=(e,t)=>{ml(e.inputs),e.compute(Sl(`GlobalAveragePool`,e.inputs[0],!0,t))},Ol=(e,t,n,r)=>{let[i,a]=hl(t,r,n),o=K(`x`,t.dataType,t.dims.length),s=[`rank`],[c,l,u,d,f]=gl(a,i);return c.push(...U(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${u};${d};${f}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(L.size(a)/64)},programUniforms:c}),getShaderSource:e=>_l(e,o,t.dims.length,a.length,i,`
      value = max(x_val, value);
    `,``,t.dataType===10?-65504:-1e5,l,u,d,f)}},kl=(e,t)=>{ml(e.inputs),e.compute(Ol(`MaxPool`,e.inputs[0],!1,t))},Al=e=>{let t=e.storage_order,n=e.dilations,r=xl(e);if(t!==0)throw Error(`column major storage order is not yet supported for MaxPool`);if(r.ceilMode!==0)throw Error(`ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel`);let i={storageOrder:t,dilations:n,...r,cacheKey:``};return{...i,cacheKey:bl(i)}},jl=e=>{let t=e.format;return{format:t,...Tl,cacheKey:t}},Ml=(e,t)=>{ml(e.inputs),e.compute(Ol(`GlobalMaxPool`,e.inputs[0],!0,t))}}),Rl=p(()=>{"use strict";F(),R(),B(),J(),Pl=(e,t)=>{if(e.length<2||e.length>3)throw Error(`DequantizeLinear requires 2 or 3 inputs.`);if(e.length===3&&e[1].dims===e[2].dims)throw Error(`x-scale and x-zero-point must have the same shape.`);if(e.length===3&&e[0].dataType!==e[2].dataType)throw Error(`x and x-zero-point must have the same data type.`);if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw Error(`scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.`);if(e.length>2){if(e[0].dataType!==e[2].dataType)throw Error(`x and x-zero-point must have the same data type.`);if(e[1].dims.length!==e[2].dims.length)throw Error(`scale and zero-point inputs must have the same rank.`);if(!e[1].dims.map((t,n)=>t===e[2].dims[n]).reduce((e,t)=>e&&t,!0))throw Error(`scale and zero-point inputs must have the same shape.`)}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw Error(`blockSize must be set only for block quantization.`);if(!e[1].dims.map((n,r)=>r===t.axis||n===e[0].dims[r]).reduce((e,t)=>e&&t,!0))throw Error(`For block qunatization, scale input shape to match the input shape except for the axis`);if(e[1].dims.length!==e[0].dims.length)throw Error(`For block qunatization the scale input rank must be the same as the x rank.`);let n=e[0].dims[t.axis],r=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/r)||t.blockSize>Math.ceil(n/(r-1)-1))throw Error(`blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].`)}},Fl=(e,t)=>{let n=L.normalizeAxis(t.axis,e[0].dims.length),r=e[0].dataType,i=r===3,a=e[0].dims,o=e[1].dataType,s=L.size(a),c=r===3||r===2,l=c?[Math.ceil(L.size(e[0].dims)/4)]:e[0].dims,u=e[1].dims,d=e.length>2?e[2]:void 0,f=d?c?[Math.ceil(L.size(d.dims)/4)]:d.dims:void 0,p=u.length===0||u.length===1&&u[0]===1,m=p===!1&&u.length===1,h=W(s),g=p&&(!c||h===4),_=g?h:1,v=g&&!c?h:1,y=K(`input`,c?12:r,l.length,v),b=K(`scale`,o,u.length),x=d?K(`zero_point`,c?12:r,f.length):void 0,S=q(`output`,o,a.length,_),C=[y,b];x&&C.push(x);let w=[l,u];d&&w.push(f);let T=[{type:12,data:s/_},{type:12,data:n},{type:12,data:t.blockSize},...U(...w,a)];return{name:`DequantizeLinear`,shaderCache:{hint:t.cacheKey,inputDependencies:x?[`rank`,`rank`,`rank`]:[`rank`,`rank`]},getShaderSource:e=>`
      ${e.registerUniforms([{name:`output_size`,type:`u32`},{name:`axis`,type:`u32`},{name:`block_size`,type:`u32`}]).declareVariables(...C,S)}
      ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
          let output_indices = ${S.offsetToIndices(`global_idx`)};

          // Set input x
          ${c?`
            let input = ${y.getByOffset(`global_idx / 4`)};
            let x_vec = ${i?`unpack4xI8(input)`:`unpack4xU8(input)`};
            let x_value = ${_===1?`x_vec[global_idx % 4]`:`x_vec`};`:`let x_value = ${y.getByOffset(`global_idx`)};`};

          // Set scale input
          ${p?`let scale_value= ${b.getByOffset(`0`)}`:m?`
            let scale_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
            let scale_value= ${b.getByOffset(`scale_index`)};`:`
            var scale_indices: ${b.type.indices} = output_indices;
            let index = ${b.indicesGet(`scale_indices`,`uniforms.axis`)} / uniforms.block_size;
            ${b.indicesSet(`scale_indices`,`uniforms.axis`,`index`)};
            let scale_value= ${b.getByIndices(`scale_indices`)};`};

          // Set zero-point input
          ${x?p?c?`
                let zero_point_input = ${x.getByOffset(`0`)};
                let zero_point_vec =  ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${x.getByOffset(`0`)}`:m?c?`
                let zero_point_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
                let zero_point_input = ${x.getByOffset(`zero_point_index / 4`)};
                let zero_point_vec =  ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${S.indicesGet(`output_indices`,`uniforms.axis`)};
                let zero_point_value = ${x.getByOffset(`zero_point_index`)};`:c?`
                let zero_point_offset = ${b.indicesToOffset(`scale_indices`)};
                let zero_point_input = ${x.getByOffset(`zero_point_offset / 4`)};
                let zero_point_vec = ${i?`unpack4xI8(zero_point_input)`:`unpack4xU8(zero_point_input)`};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${x.getByIndices(`scale_indices`)};`:`let zero_point_value = ${c?i?`i32`:`u32`:y.type.value}(0);`};
      // Compute and write output
      ${S.setByOffset(`global_idx`,`${S.type.value}(x_value - zero_point_value) * scale_value`)};
      }`,getRunData:()=>({outputs:[{dims:a,dataType:o}],dispatchGroup:{x:Math.ceil(s/_/64),y:1,z:1},programUniforms:T})}},Il=(e,t)=>{Pl(e.inputs,t),e.compute(Fl(e.inputs,t))},Ll=e=>z({axis:e.axis,blockSize:e.blockSize})}),Hl=p(()=>{"use strict";M(),F(),J(),zl=(e,t,n)=>{if(e===t||e<t&&n<0||e>t&&n>0)throw Error(`Range these inputs' contents are invalid.`)},Bl=(e,t,n,r)=>{let i=Math.abs(Math.ceil((t-e)/n)),a=[i],o=i,s=[{type:12,data:o},{type:r,data:e},{type:r,data:n},...U(a)];return{name:`Range`,shaderCache:{hint:`${r}`},getShaderSource:e=>{let t=q(`output`,r,a.length),n=t.type.value,i=[{name:`outputSize`,type:`u32`},{name:`start`,type:n},{name:`delta`,type:n}];return`
        ${e.registerUniforms(i).declareVariables(t)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
        output[global_idx] = uniforms.start + ${n}(global_idx) * uniforms.delta;
      }`},getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s})}},Vl=e=>{let t=0,n=0,r=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],r=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],r=e.inputs[2].getFloat32Array()[0]),k.webgpu.validateInputContent&&zl(t,n,r),e.compute(Bl(t,n,r,e.inputs[0].dataType),{inputs:[]})}}),ql=p(()=>{"use strict";F(),R(),B(),J(),Ul=(e,t,n,r)=>{if(e!==`none`&&r!==`i32`&&r!==`u32`&&r!==`f32`)throw Error(`Input ${r} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case`none`:return`${t}=${n};`;case`add`:return r===`i32`||r===`u32`?`atomicAdd(&${t}, bitcast<${r}>(${n}));`:`
              ${i}bitcast<${r}>(oldValue) + (${n})${a}`;case`max`:return r===`i32`||r===`u32`?`atomicMax(&${t}, bitcast<${r}>(${n}));`:`
                ${i}max(bitcast<f32>(oldValue), (${n}))${a}`;case`min`:return r===`i32`||r===`u32`?`atomicMin(&${t}, bitcast<${r}>(${n}));`:`${i}min(bitcast<${r}>(oldValue), (${n}))${a}`;case`mul`:return`${i}(bitcast<${r}>(oldValue) * (${n}))${a}`;default:throw Error(`Reduction ${e} is not supported.`)}},Wl=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n,a=Math.ceil(+L.sizeToDimension(r,r.length-1)),o=r[r.length-1],s=L.sizeFromDimension(n,o),c=[{type:12,data:a},{type:12,data:o},{type:12,data:s},...U(e[1].dims,e[2].dims,i)];return{name:`ScatterND`,shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:[`rank`,`rank`]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:n=>{let r=K(`indices`,e[1].dataType,e[1].dims.length),a=K(`updates`,e[2].dataType,e[2].dims.length,1),o=t.reduction!==`none`&&t.reduction!==``?Ln(`output`,e[0].dataType,i.length):q(`output`,e[0].dataType,i.length,1);return`
      ${n.registerUniform(`output_size`,`u32`).registerUniform(`last_index_dimension`,`u32`).registerUniform(`num_updates_elements`,`u32`).declareVariables(r,a,o)}
      ${n.mainStart()}
        ${n.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Ul(t.reduction,`output[data_offset + i]`,`value`,o.type.value)}
  }

      }`}}},Gl=e=>z({reduction:e.reduction}),Kl=(e,t)=>{e.compute(Wl(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),mu=p(()=>{"use strict";F(),R(),B(),J(),Jl=(e,t)=>{if(e.every(e=>e>0||(()=>{throw Error(`Resize requires scales input values to be positive`)})),e.length>0){if(t.mode===`linear`){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode===`cubic`&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw Error(`Resize requires scales input size to be 2 or 4 for cubic mode`)}},Yl=(e,t,n)=>{t.every(e=>e>=0&&e<n||(()=>{throw Error(`Resize requires axes input values to be positive and less than rank`)}));let r=Array(n).fill(1);return t.forEach((t,n)=>r[t]=e[n]),r},Xl=(e,t,n,r,i,a)=>{let[o,s,c]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],l=e[0].dims.length;if(o>0&&e.length>o&&e[o].dims.length>0)e[o].getFloat32Array().forEach(e=>a.push(e));else if(t.coordinateTransformMode===`tf_crop_and_resize`)throw Error(`Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize`);if(s>0&&e.length>s&&e[s].dims.length===1&&e[s].dims[0]>0){if(e[s].getFloat32Array().forEach(e=>r.push(e)),r.length!==0&&r.length!==l&&n>=18&&r.length!==t.axes.length)throw Error(`Resize requires scales input size to be same as input rank or axes size for opset 18 and up`);Jl(r,t),t.axes.length>0&&Yl(r,t.axes,l).forEach((e,t)=>r[t]=e)}if(c>0&&e.length>c&&e[c].dims.length===1&&e[c].dims[0]>0&&(e[c].getBigInt64Array().forEach(e=>i.push(Number(e))),i.length!==0&&i.length!==l&&n>=18&&i.length!==t.axes.length))throw Error(`Resize requires sizes input size to be same as input rank or axes size for opset 18 and up`);if(t.axes.length>0){if(r.length!==0&&r.length!==t.axes.length)throw Error(`Resize requires "scales" input size to be of axes rank when axes attributes is specified`);if(i.length!==0&&i.length!==t.axes.length)throw Error(`Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified`)}if(typeof r<`u`&&typeof i<`u`&&r.length>0&&i.length>l)throw Error(`Resize requires only of scales or sizes to be specified`)},Zl=(e,t,n,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${r}(big / (${n}));
  let fract = ${r}(big % (${n})) / ${r}(${n});
  return whole + fract;
`,Ql=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case`asymmetric`:return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Zl(`xResized`,`lengthOriginal`,`lengthResized`,t)}
          }
        `;case`pytorch_half_pixel`:return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case`tf_half_pixel_for_nn`:return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case`align_corners`:return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Zl(`xResized`,`lengthOriginal - 1`,`lengthResized - 1`,t)}
                  }`;case`tf_crop_and_resize`:return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case`half_pixel_symmetric`:return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case`half_pixel`:return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw Error(`Coordinate transform mode ${e} is not supported`)}})()+`}`,$l=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case`round_prefer_ceil`:return`if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }`;case`floor`:return`return floor(xOriginal);`;case`ceil`:return`return ceil(xOriginal);`;case`round_prefer_floor`:return`if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }`;default:if(t<11)return`if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }`;throw Error(`Nearest mode ${e} is not supported`)}})()+`}`,eu=(e,t,n)=>{let r=Array(n).fill(0).concat(Array(n).fill(1)),i=e.length===0?r:e.slice();return t.length>0?(t.forEach((e,a)=>{r[e]=i[a],r[a+n]=i[t.length+a]}),r):i},tu=(e,t,n,r)=>{let i=[];if(n.length>0){if(r.length>0){if(e.forEach(e=>i.push(e)),Math.max(...r)>e.length)throw Error(`axes is out of bound`);r.forEach((e,t)=>i[e]=n[t])}else n.forEach(e=>i.push(e))}else{if(t.length===0)throw Error(`Resize requires either scales or sizes.`);i=e.map((e,n)=>Math.round(e*t[n]))}return i},nu=(e,t,n)=>{let r=(()=>{switch(n.keepAspectRatioPolicy){case`not_larger`:return n.axes.length>0?Math.min(...n.axes.map(e=>t[e]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case`not_smaller`:return n.axes.length>0?Math.max(...n.axes.map(e=>t[e]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return n.axes.length>0?(n.axes.forEach(e=>t[e]=r),n.axes.forEach(n=>i[n]=Math.round(e[n]*t[n]))):(t.fill(r,0,t.length),i.forEach((e,n)=>i[n]=Math.round(e*t[n]))),i},ru=(e,t,n,r,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet(`output_indices`,`i`)};
        var scale = ${G(`uniforms.scales`,`i`,r)};
        var roi_low = ${G(`uniforms.roi`,`i`,i)};
        var roi_hi = ${G(`uniforms.roi`,`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${G(`uniforms.input_shape`,`i`,t.length)};
          var output_shape_i = ${G(`uniforms.output_shape`,`i`,n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,iu=(e,t,n,r,i,a,o)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${t.indicesGet(`output_indices`,`i`)};
        var input_index: u32;
        var scale = ${G(`uniforms.scales`,`i`,i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${G(`uniforms.roi`,`i`,a)};
          var roi_hi = ${G(`uniforms.roi`,`i + ${n.length}`,a)};
          var input_shape_i = ${G(`uniforms.input_shape`,`i`,n.length)};
          var output_shape_i = ${G(`uniforms.output_shape`,`i`,r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${o} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet(`input_indices`,`i`,`input_index`)}
      }
      return input_indices;
    }`,au=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet(`input_indices`,`i`)};
        if (input_index < 0 || input_index >= ${G(`uniforms.input_shape`,`i`,t.length)}) {
          return false;
        }
      }
      return true;
    }`,ou=(e,t,n,r)=>e.rank>r?`
    ${e.indicesSet(`input_indices`,t,`channel`)};
    ${e.indicesSet(`input_indices`,n,`batch`)};
`:``,su=(e,t,n,r,i)=>{let[a,o,s,c]=n.length===2?[-1,0,1,-1]:[0,2,3,1],l=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${l} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet(`input_indices`,o,`max(0, min(row, ${n[o]} - 1))`)};
      ${e.indicesSet(`input_indices`,s,`max(0, min(col, ${n[s]} - 1))`)};
      ${ou(e,c,a,2)}
      return ${e.getByIndices(`input_indices`)};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${l} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${l} = originalIndices[${o}];
      var col:${l} = originalIndices[${s}];
      ${r?`if (row < 0 || row > (${n[o]} - 1) || col < 0 || col > (${n[s]} - 1)) {
        return ${i};
      }`:``};
      row = max(0, min(row, ${n[o]} - 1));
      col = max(0, min(col, ${n[s]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${c}])`:`0`};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${a}])`:`0`};
      var x11: ${l} = getInputValue(batch, channel, row1, col1);
      var x12: ${l} = getInputValue(batch, channel, row1, col2);
      var x21: ${l} = getInputValue(batch, channel, row2, col1);
      var x22: ${l} = getInputValue(batch, channel, row2, col2);
      var dx1: ${l} = abs(row - ${l}(row1));
      var dx2: ${l} = abs(${l}(row2) - row);
      var dy1: ${l} = abs(col - ${l}(col1));
      var dy2: ${l} = abs(${l}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},cu=(e,t,n,r,i,a,o,s,c,l)=>{let[u,d]=n.length===2?[0,1]:[2,3],f=e.type.value,p=o=>{let d=o===u?`row`:`col`;return`
      fn ${d}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${f} {
        var output_index = ${t.indicesGet(`output_indices`,o)};
        var originalIdx: ${f} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[o]},
        ${r[o]}, ${n[o]}, ${a[o]}, ${a[o]} + ${n.length});
        var fractOriginalIdx: ${f} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${s} && (originalIdx < 0 || originalIdx > (${n[o]} - 1))) {
          return ${c};
        }
        var data: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${d}: ${f} = originalIdx + ${f}(i);
          if (${d} < 0 || ${d} >= ${n[o]}) {
            ${l?`coefs[i + 1] = 0.0;
                        continue;`:s?`return ${c};`:`${d} = max(0, min(${d}, ${n[o]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet(`input_indices_copy`,o,`u32(${d})`)};
          data[i + 1] = ${o===u?e.getByIndices(`input_indices_copy`):`rowCubicInterpolation(input_indices_copy, output_indices)`};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${p(u)};
    ${p(d)};
  fn getCubicInterpolationCoefs(s: ${f}) -> array<${f}, 4> {
    var absS = abs(s);
    var coeffs: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${f} = 1.0 - absS;
    var twoMinusAbsS: ${f} = 2.0 - absS;
    var onePlusAbsS: ${f} = 1.0 + absS;
    coeffs[0] = ((${o} * onePlusAbsS - 5 * ${o}) * onePlusAbsS + 8 * ${o}) * onePlusAbsS - 4 * ${o};
    coeffs[1] = ((${o} + 2) * absS - (${o} + 3)) * absS * absS + 1;
    coeffs[2] = ((${o} + 2) * oneMinusAbsS - (${o} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${o} * twoMinusAbsS - 5 * ${o}) * twoMinusAbsS + 8 * ${o}) * twoMinusAbsS - 4 * ${o};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${f}, 4>, coefs: array<${f}, 4>) -> ${f} {
    var coefsSum: ${f} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${f} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},lu=(e,t,n,r,i)=>{let[a,o,s,c,l]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],u=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${u} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet(`input_indices`,o,`max(0, min(depth, ${n[o]} - 1))`)};
      ${e.indicesSet(`input_indices`,s,`max(0, min(height, ${n[s]} - 1))`)};
      ${e.indicesSet(`input_indices`,c,`max(0, min(width, ${n[c]} - 1))`)};
      ${ou(e,l,a,3)}
      return ${e.getByIndices(`input_indices`)};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${u} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${u} = originalIndices[${o}];
      var height:${u} = originalIndices[${s}];
      var width:${u} = originalIndices[${c}];
      ${r?`if (depth < 0 || depth > (${n[o]} - 1) || height < 0 || height > (${n[s]} - 1) || width < 0 || (width > ${n[c]} - 1)) {
      return ${i};
        }`:``};

    depth = max(0, min(depth, ${n[o]} - 1));
      height = max(0, min(height, ${n[s]} - 1));
      width = max(0, min(width, ${n[c]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${l}])`:`0`};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${a}])`:`0`};

      var x111: ${u} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${u} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${u} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${u} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${u} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${u} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${u} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${u} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${u} = abs(depth - ${u}(depth1));
      var dx2: ${u} = abs(${u}(depth2) - depth);
      var dy1: ${u} = abs(height - ${u}(height1));
      var dy2: ${u} = abs(${u}(height2) - height);
      var dz1: ${u} = abs(width - ${u}(width1));
      var dz2: ${u} = abs(${u}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},uu=(e,t,n,r,i,a)=>{let o=e.dims,s=eu(a,t.axes,o.length),c=tu(o,r,i,t.axes),l=r.slice();r.length===0&&(l=o.map((e,t)=>e===0?1:c[t]/e),t.keepAspectRatioPolicy!==`stretch`&&(c=nu(o,l,t)));let u=q(`output`,e.dataType,c.length),d=K(`input`,e.dataType,o.length),f=L.size(c),p=o.length===c.length&&o.every((e,t)=>e===c[t]),m=t.coordinateTransformMode===`tf_crop_and_resize`,h=t.extrapolationValue,g=d.type.value;return{name:`Resize`,shaderCache:{hint:`${t.cacheKey}|${n}|${l.length>0?t.mode===`cubic`?l:l.length:``}|${i.length>0?i:``}|${s.length>0?s:``}|${p}|${t.mode===`nearest`?o.length:o}`,inputDependencies:[`rank`]},getShaderSource:e=>`
      ${p?``:`
      ${Ql(t.coordinateTransformMode,g)};
      ${(()=>{switch(t.mode){case`nearest`:return`
              ${au(d,o)};
              ${$l(t.nearestMode,n,g)};
              ${iu(d,u,o,c,l.length,s.length,m)};
              `;case`linear`:return`
              ${ru(u,o,c,l.length,s.length)};
              ${(()=>{if(o.length===2||o.length===4)return`${su(d,u,o,m,h)}`;if(o.length===3||o.length===5)return`${lu(d,u,o,m,h)}`;throw Error(`Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.`)})()};
            `;case`cubic`:return`
            ${(()=>{if(o.length===2||o.length===4)return`${cu(d,u,o,c,l,s,t.cubicCoeffA,m,t.extrapolationValue,t.excludeOutside)}`;throw Error(`Cubic mode only supports input dims 2 and 4 are supported in linear mode.`)})()};
            `;default:throw Error(`Invalid resize mode`)}})()};
      `}
      ${e.registerUniform(`output_size`,`u32`).registerUniform(`scales`,`f32`,l.length).registerUniform(`roi`,`f32`,s.length).declareVariables(d,u)}
      ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
        ${p?`output[global_idx] = input[global_idx];`:`
        let output_indices = ${u.offsetToIndices(`global_idx`)};
        var input_indices: ${d.type.indices};
        ${(()=>{switch(t.mode){case`nearest`:return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${d.getByIndices(`input_indices`)};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case`linear`:return`output[global_idx] = ${o.length===2||o.length===4?`bilinearInterpolation`:`trilinearInterpolation`}(output_indices);`;case`cubic`:return`output[global_idx] = bicubicInterpolation(output_indices);`;default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`,getRunData:()=>({outputs:[{dims:c,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},{type:1,data:l},{type:1,data:s},...U(o,c)]})}},du=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},fu=(e,t)=>{let n=[],r=[],i=[],a=du(e);if(t.antialias!==0)throw Error(`Only default value (0) for Antialias attribute is supported`);Xl(e.inputs,t,a,n,r,i),e.compute(uu(e.inputs[0],t,a,n,r,i),{inputs:[0]})},pu=e=>{let t=e.antialias,n=e.axes,r=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,o=e.extrapolationValue,s=e.keepAspectRatioPolicy,c=e.mode,l=e.nearestMode===``?`simple`:e.nearestMode;return z({antialias:t,axes:n,coordinateTransformMode:r,cubicCoeffA:i,excludeOutside:a,extrapolationValue:o,keepAspectRatioPolicy:s,mode:c,nearestMode:l})}}),vu=p(()=>{"use strict";F(),R(),J(),hu=e=>{if(!e||e.length<3)throw Error(`layerNorm requires at least 3 inputs.`);let t=e[0],n=e[1],r=e[2];if(t.dataType!==n.dataType||t.dataType!==r.dataType)throw Error(`All inputs must have the same data type`);if(t.dims.length!==3&&t.dims.length!==2)throw Error(`Input must be 2D or 3D`);if(n.dims.length!==3&&n.dims.length!==2)throw Error(`Skip must be 2D or 3D`);let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==i)throw Error(`Skip must have the same hidden size as input`);if(n.dims[n.dims.length-2]!==a)throw Error(`Skip must have the same sequence length as input`);if(r.dims.length!==1)throw Error(`Gamma must be 1D`);if(r.dims[r.dims.length-1]!==i)throw Error(`Gamma must have the same hidden size as input`);if(e.length>3){let t=e[3];if(t.dims.length!==1)throw Error(`Beta must be 1D`);if(t.dims[t.dims.length-1]!==i)throw Error(`Beta must have the same hidden size as input`)}if(e.length>4){let t=e[4];if(t.dims.length!==1)throw Error(`Bias must be 1D`);if(t.dims[t.dims.length-1]!==i)throw Error(`Bias must have the same hidden size as input`)}},gu=(e,t,n,r)=>{let i=t.simplified,a=e[0].dims,o=L.size(a),s=a,c=o,l=a.slice(-1)[0],u=r?a.slice(0,-1).concat(1):[],d=!i&&e.length>3,f=e.length>4,p=r&&n>1,m=r&&n>2,h=n>3,g=W(l),_=[{type:12,data:c},{type:12,data:g},{type:12,data:l},{type:1,data:t.epsilon}],v=t=>{let n=[{name:`output_size`,type:`u32`},{name:`components`,type:`u32`},{name:`hidden_size`,type:`u32`},{name:`epsilon`,type:`f32`}],r=[K(`x`,e[0].dataType,e[0].dims,g),K(`skip`,e[1].dataType,e[1].dims,g),K(`gamma`,e[2].dataType,e[2].dims,g)];d&&r.push(K(`beta`,e[3].dataType,e[3].dims,g)),f&&r.push(K(`bias`,e[4].dataType,e[4].dims,g)),r.push(q(`output`,e[0].dataType,s,g)),p&&r.push(q(`mean_output`,1,u)),m&&r.push(q(`inv_std_output`,1,u)),h&&r.push(q(`input_skip_bias_sum`,e[0].dataType,s,g));let a=V(e[0].dataType),o=V(1,g);return`

      ${t.registerUniforms(n).declareVariables(...r)}
      var<workgroup> sum_shared : array<${o}, 64>;
      var<workgroup> sum_squared_shared : array<${o}, 64>;

      ${t.mainStart([64,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / 64;

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / 64;
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == 63) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${f?`bias[offset1d + i]`:a+`(0.0)`};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${h?`input_skip_bias_sum[offset + i] = value;`:``}
          output[offset + i] = value;
          let f32_value = ${Pn(a,g,`value`)};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = 64;
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Fn(`sum`,g)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Fn(`square_sum`,g)} / f32(uniforms.hidden_size) ${i?``:`- mean * mean`} + uniforms.epsilon);
        ${p?`mean_output[global_idx] = mean;`:``}
        ${m?`inv_std_output[global_idx] = inv_std_dev;`:``}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?``:`- ${a}(mean)`}) *
            ${a}(inv_std_dev) * gamma[offset1d + i]
            ${d?`+ beta[offset1d + i]`:``};
        }
      }`},y=[{dims:s,dataType:e[0].dataType}];return n>1&&y.push({dims:u,dataType:1}),n>2&&y.push({dims:u,dataType:1}),n>3&&y.push({dims:a,dataType:e[0].dataType}),{name:`SkipLayerNormalization`,shaderCache:{hint:`${g};${p};${m};${h}`,inputDependencies:e.map((e,t)=>`type`)},getShaderSource:v,getRunData:()=>({outputs:y,dispatchGroup:{x:Math.ceil(c/l)},programUniforms:_})}},_u=(e,t)=>{hu(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(gu(e.inputs,t,e.outputCount,!1),{outputs:n})}}),Du=p(()=>{"use strict";F(),R(),B(),J(),yu=(e,t)=>{if(!e||e.length<1)throw Error(`too few inputs`);if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw Error(`axes, starts and ends must have the same length`)}else if(t.starts.length!==t.ends.length)throw Error(`starts and ends must have the same length`);e.slice(1).forEach((t,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw Error(`Input ${n} must be an array of int32 or int64`)})},bu=(e,t)=>{let n=[];if(e.length>t){if(e[t].dataType===7)e[t].getBigInt64Array().forEach(e=>n.push(Number(e)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(e=>n.push(Number(e)));else throw Error(`Input ${t} must be an array of int32 or int64`)}return n},xu=(e,t)=>{if(e.length>1){let t=bu(e,1),n=bu(e,2),r=bu(e,3);return r.length===0&&(r=[...Array(e[0].dims.length).keys()]),z({starts:t,ends:n,axes:r})}return t},Su=(e,t,n,r,i)=>{let a=e;return e<0&&(a+=n[r[t]]),i[t]<0?Math.max(0,Math.min(a,n[r[t]]-1)):Math.max(0,Math.min(a,n[r[t]]))},Cu=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${G(`uniforms.input_shape`,`i`,n.length)};
            let steps_i = ${G(`uniforms.steps`,`i`,n.length)};
            let signs_i = ${G(`uniforms.signs`,`i`,n.length)};
            let starts_i = ${G(`uniforms.starts`,`i`,n.length)};
            var output_index = ${t.indicesGet(`output_indices`,`i`)};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet(`input_indices`,`i`,`input_index`)};
          }
          return input_indices;
      }`,wu=(e,t)=>{let n=e[0].dims,r=L.size(n),i=t.axes.length>0?L.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],a=bu(e,4);a.forEach(e=>e!==0||(()=>{throw Error(`step cannot be 0`)})),a.length===0&&(a=Array(i.length).fill(1));let o=t.starts.map((e,t)=>Su(e,t,n,i,a)),s=t.ends.map((e,t)=>Su(e,t,n,i,a));if(i.length!==o.length||i.length!==s.length)throw Error(`start, ends and axes should have the same number of elements`);if(i.length!==n.length)for(let e=0;e<n.length;++e)i.includes(e)||(o.splice(e,0,0),s.splice(e,0,n[e]),a.splice(e,0,1));let c=a.map(e=>Math.sign(e));a.forEach((e,t,n)=>{if(e<0){let r=(s[t]-o[t])/e,i=o[t],c=i+r*a[t];o[t]=c,s[t]=i,n[t]=-e}});let l=n.slice(0);i.forEach((e,t)=>{l[e]=Math.ceil((s[e]-o[e])/a[e])});let u={dims:l,dataType:e[0].dataType},d=q(`output`,e[0].dataType,l.length),f=K(`input`,e[0].dataType,e[0].dims.length),p=L.size(l),m=[{name:`outputSize`,type:`u32`},{name:`starts`,type:`u32`,length:o.length},{name:`signs`,type:`i32`,length:c.length},{name:`steps`,type:`u32`,length:a.length}],h=[{type:12,data:p},{type:12,data:o},{type:6,data:c},{type:12,data:a},...U(e[0].dims,l)];return{name:`Slice`,shaderCache:{hint:`${c.length}_${o.length}_${a.length}`,inputDependencies:[`rank`]},getShaderSource:e=>`
      ${e.registerUniforms(m).declareVariables(f,d)}
        ${Cu(f,d,n)}
        ${e.mainStart()}
          ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.outputSize`)}
          let output_indices = ${d.offsetToIndices(`global_idx`)};
          let input_indices = calculateInputIndices(output_indices);
          ${d.setByOffset(`global_idx`,f.getByIndices(`input_indices`))}
      }`,getRunData:()=>({outputs:[u],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:h})}},Tu=(e,t)=>{yu(e.inputs,t);let n=xu(e.inputs,t);e.compute(wu(e.inputs,n),{inputs:[0]})},Eu=e=>{let t=e.starts,n=e.ends,r=e.axes;return z({starts:t,ends:n,axes:r})}}),Mu=p(()=>{"use strict";F(),R(),B(),Xn(),J(),Ou=e=>{if(!e||e.length!==1)throw Error(`Softmax op requires 1 input.`)},ku=(e,t)=>{let n=e.inputs[0],r=n.dims,i=L.size(r),a=r.length,o=L.normalizeAxis(t.axis,a),s=o<r.length-1,c,l=[];s?(l=Array.from({length:a},(e,t)=>t),l[o]=a-1,l[a-1]=o,c=e.compute(qn(n,l),{inputs:[n],outputs:[-1]})[0]):c=n;let u=c.dims,d=u[a-1],f=i/d,p=W(d),m=d/p,h=64;f===1&&(h=256);let g=(e,t)=>t===4?`max(max(${e}.x, ${e}.y), max(${e}.z, ${e}.w))`:t===2?`max(${e}.x, ${e}.y)`:t===3?`max(max(${e}.x, ${e}.y), ${e}.z)`:e,_=K(`x`,c.dataType,c.dims,p),v=q(`result`,c.dataType,c.dims,p),y=_.type.value,b=V(c.dataType)===`f32`?`var threadMax = ${y}(-3.4028234663852886e+38f);`:`var threadMax = ${y}(-65504.0h);`,x=e.compute({name:`Softmax`,shaderCache:{hint:`${p};${h}`,inputDependencies:[`type`]},getRunData:()=>({outputs:[{dims:u,dataType:c.dataType}],dispatchGroup:{x:f},programUniforms:[{type:6,data:m}]}),getShaderSource:e=>`
      var<workgroup> rowMaxShared : ${y};
      var<workgroup> rowSumShared : ${y};
      var<workgroup> threadShared : array<${y}, ${h}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${y} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${y}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${e.registerUniform(`packedCols`,`i32`).declareVariables(_,v)}
      ${e.mainStart(h)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${h};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${b}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${y}(${g(`threadShared[0]`,p)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${y}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${y}(${Fn(`threadShared[0]`,p)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${y}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`},{inputs:[c],outputs:[s?-1:0]})[0];s&&e.compute(qn(x,l),{inputs:[x]})},Au=(e,t)=>{Ou(e.inputs),ku(e,t)},ju=e=>z({axis:e.axis})}),Ru=p(()=>{"use strict";F(),R(),J(),Nu=e=>Array.from(e.getBigInt64Array(),Number),Pu=e=>{if(!e||e.length!==2)throw Error(`Tile requires 2 inputs.`);if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw Error(`Tile only support float, float16, int32, and uint32 data types`);if(e[1].dataType!==7)throw Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw Error("Tile `repeats` input should be 1-D");if(Nu(e[1]).length!==e[0].dims.length)throw Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Fu=(e,t)=>{let n=[];for(let r=0;r<e.length;++r)n.push(e[r]*t[r]);return n},Iu=(e,t)=>{let n=e[0].dims,r=t??Nu(e[1]),i=Fu(n,r),a=L.size(i),o=e[0].dataType,s=K(`input`,o,n.length),c=q(`output`,o,i.length);return{name:`Tile`,shaderCache:{hint:`${r}`,inputDependencies:[`rank`]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...U(e[0].dims,i)]}),getShaderSource:e=>`
      const inputShape = ${s.indices(...n)};
      ${e.registerUniform(`output_size`,`u32`).declareVariables(s,c)}
      ${e.mainStart()}
      ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.output_size`)}
      let output_indices = ${c.offsetToIndices(`global_idx`)};
      var input_indices: ${s.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${s.indicesGet(`uniforms.input_shape`,`i`)};
        let input_dim_value = ${c.indicesGet(`output_indices`,`i`)}  % input_dim_i;

        ${s.indicesSet(`input_indices`,`i`,`input_dim_value`)}
      }
      ${c.setByOffset(`global_idx`,s.getByIndices(`input_indices`))}
    }`}},Lu=e=>{Pu(e.inputs),e.compute(Iu(e.inputs),{inputs:[0]})}}),Hu=p(()=>{"use strict";F(),R(),J(),zu=(e,t,n,r,i)=>{let a=q(`output_data`,i,n.length,4),o=K(`a_data`,t[1].dataType,t[1].dims.length,4),s=K(`b_data`,t[2].dataType,t[2].dims.length,4),c=K(`c_data`,t[0].dataType,t[0].dims.length,4),l,u=(e,t,n)=>`select(${t}, ${e}, ${n})`;if(!r)l=a.setByOffset(`global_idx`,u(o.getByOffset(`global_idx`),s.getByOffset(`global_idx`),c.getByOffset(`global_idx`)));else{let e=(e,t,n=``)=>{let r=`a_data[index_a${t}][component_a${t}]`,i=`b_data[index_b${t}][component_b${t}]`,l=`bool(c_data[index_c${t}] & (0xffu << (component_c${t} * 8)))`;return`
            let output_indices${t} = ${a.offsetToIndices(`global_idx * 4u + ${t}u`)};
            let offset_a${t} = ${o.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let offset_b${t} = ${s.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let offset_c${t} = ${c.broadcastedIndicesToOffset(`output_indices${t}`,a)};
            let index_a${t} = offset_a${t} / 4u;
            let index_b${t} = offset_b${t} / 4u;
            let index_c${t} = offset_c${t} / 4u;
            let component_a${t} = offset_a${t} % 4u;
            let component_b${t} = offset_b${t} % 4u;
            let component_c${t} = offset_c${t} % 4u;
            ${e}[${t}] = ${n}(${u(r,i,l)});
          `};l=i===9?`
            var data = vec4<u32>(0);
            ${e(`data`,0,`u32`)}
            ${e(`data`,1,`u32`)}
            ${e(`data`,2,`u32`)}
            ${e(`data`,3,`u32`)}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:`
            ${e(`output_data[global_idx]`,0)}
            ${e(`output_data[global_idx]`,1)}
            ${e(`output_data[global_idx]`,2)}
            ${e(`output_data[global_idx]`,3)}
          `}return`
        ${e.registerUniform(`vec_size`,`u32`).declareVariables(c,o,s,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes(`uniforms.vec_size`)}
        ${l}
      }`},Bu=e=>{let t=e[1].dims,n=e[2].dims,r=e[0].dims,i=e[1].dataType,a=!(L.areEqual(t,n)&&L.areEqual(n,r)),o=t,s=L.size(t);if(a){let e=Yt.calcShape(Yt.calcShape(t,n,!1),r,!1);if(!e)throw Error(`Can't perform where op on the given tensors`);o=e,s=L.size(o)}let c=Math.ceil(s/4);return{name:`Where`,shaderCache:{inputDependencies:[`rank`,`rank`,`rank`]},getShaderSource:t=>zu(t,e,o,a,i),getRunData:()=>({outputs:[{dims:o,dataType:i}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:c},...U(r,t,n,o)]})}},Vu=e=>{e.compute(Bu(e.inputs))}}),Wu=p(()=>{"use strict";Xr(),ai(),ui(),mi(),ua(),wa(),ka(),So(),Po(),Ro(),Wo(),cs(),bs(),Es(),ks(),Ps(),Rs(),Us(),Js(),$s(),mc(),zc(),Wc(),Jc(),Zc(),rl(),xc(),pl(),Nl(),Rl(),Hl(),ql(),Gr(),mu(),Nc(),vu(),Du(),Mu(),kc(),Ru(),Xn(),oa(),Hu(),Uu=/* @__PURE__ */ new Map([[`Abs`,[gi]],[`Acos`,[_i]],[`Acosh`,[vi]],[`Add`,[ma]],[`ArgMax`,[Jr,Yr]],[`ArgMin`,[qr,Yr]],[`Asin`,[yi]],[`Asinh`,[bi]],[`Atan`,[xi]],[`Atanh`,[Si]],[`Attention`,[ii]],[`AveragePool`,[wl,Cl]],[`BatchNormalization`,[li]],[`BiasAdd`,[pi]],[`BiasSplitGelu`,[la]],[`Cast`,[wi,Ci]],[`Ceil`,[Di]],[`Clip`,[Ei]],[`Concat`,[Da,Oa]],[`Conv`,[xo,_o]],[`ConvTranspose`,[No,ko]],[`Cos`,[Oi]],[`Cosh`,[ki]],[`CumSum`,[Io,Lo]],[`DepthToSpace`,[Ho,Uo]],[`DequantizeLinear`,[Il,Ll]],[`DFT`,[os,ss]],[`Div`,[ha]],[`Einsum`,[vs,ys]],[`Elu`,[ji,Ai]],[`Equal`,[ga]],[`Erf`,[Ni]],[`Exp`,[Pi]],[`Expand`,[Ts]],[`FastGelu`,[Os]],[`Floor`,[Fi]],[`FusedConv`,[xo,_o]],[`Gather`,[Ns,Ms]],[`GatherElements`,[qs,Ks]],[`GatherBlockQuantized`,[Vs,Hs]],[`GatherND`,[Is,Ls]],[`Gelu`,[Ii]],[`Gemm`,[Qs,Zs]],[`GlobalAveragePool`,[Dl,El]],[`GlobalMaxPool`,[Ml,jl]],[`Greater`,[ba]],[`GreaterOrEqual`,[Sa]],[`GridSample`,[fc,pc]],[`GroupQueryAttention`,[Rc]],[`HardSigmoid`,[Wi,Ui]],[`HardSwish`,[Gi]],[`InstanceNormalization`,[Uc]],[`LayerNormalization`,[qc]],[`LeakyRelu`,[Li,Ai]],[`Less`,[xa]],[`LessOrEqual`,[Ca]],[`Log`,[na]],[`MatMul`,[Xc]],[`MatMulNBits`,[tl,nl]],[`MaxPool`,[kl,Al]],[`Mul`,[_a]],[`MultiHeadAttention`,[bc,gc]],[`Neg`,[zi]],[`Not`,[Ri]],[`Pad`,[fl]],[`Pow`,[va]],[`QuickGelu`,[aa,Ai]],[`Range`,[Vl]],[`Reciprocal`,[Bi]],[`ReduceMin`,[Br]],[`ReduceMean`,[Fr]],[`ReduceMax`,[zr]],[`ReduceSum`,[Hr]],[`ReduceProd`,[Vr]],[`ReduceL1`,[Ir]],[`ReduceL2`,[Lr]],[`ReduceLogSum`,[Wr]],[`ReduceLogSumExp`,[Rr]],[`ReduceSumSquare`,[Ur]],[`Relu`,[Vi]],[`Resize`,[fu,pu]],[`RotaryEmbedding`,[Mc]],[`ScatterND`,[Kl,Gl]],[`Sigmoid`,[Hi]],[`Sin`,[Ki]],[`Sinh`,[qi]],[`Slice`,[Tu,Eu]],[`SkipLayerNormalization`,[_u]],[`Split`,[Dc,Oc]],[`Sqrt`,[Ji]],[`Softmax`,[Au,ju]],[`Sub`,[ya]],[`Tan`,[Yi]],[`Tanh`,[Zi]],[`ThresholdedRelu`,[ta,Ai]],[`Tile`,[Lu]],[`Transpose`,[Jn,Yn]],[`Where`,[Vu]]])}),Ku=p(()=>{"use strict";M(),qt(),J(),Gu=class{constructor(e){this.backend=e,this.repo=/* @__PURE__ */ new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,r,i){A(e.programInfo.name);let a=this.backend.device,o=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let s=[];for(let e of t)s.push({binding:s.length,resource:{buffer:e.buffer}});for(let e of n)s.push({binding:s.length,resource:{buffer:e.buffer}});i&&s.push({binding:s.length,resource:i});let c=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:s,label:e.programInfo.name});if(this.backend.sessionStatus===`capturing`){let t={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:c,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(t)}o.setPipeline(e.computePipeline),o.setBindGroup(0,c),o.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType===`at-passes`)&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),j(e.programInfo.name)}dispose(){}build(e,t){A(e.name);let n=this.backend.device,r=[];[{feature:`shader-f16`,extension:`f16`},{feature:`subgroups`,extension:`subgroups`}].forEach(e=>{n.features.has(e.feature)&&r.push(`enable ${e.extension};`)});let i=Bn(t,this.backend.device.limits),a=e.getShaderSource(i),o=`${r.join(`
`)}
${i.additionalImplementations}
${a}`,s=n.createShaderModule({code:o,label:e.name});I(`verbose`,()=>`[WebGPU] ${e.name} shader code: ${o}`);let c=n.createComputePipeline({compute:{module:s,entryPoint:`main`},layout:`auto`,label:e.name});return j(e.name),{programInfo:e,computePipeline:c,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e==`number`?e:e.x,n=typeof e==`number`?1:e.y||1,r=typeof e==`number`?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&n<=i&&r<=i)return[t,n,r];let a=t*n*r,o=Math.ceil(Math.sqrt(a));if(o>i){if(o=Math.ceil(Math.cbrt(a)),o>i)throw Error(`Total dispatch size exceeds WebGPU maximum.`);return[o,o,o]}return[o,o,1]}}}),qu={},m(qu,{WebGpuBackend:()=>Zu}),Qu=p(()=>{"use strict";M(),F(),qt(),tn(),kn(),Wu(),Ku(),Ju=(e,t)=>{if(t.length!==e.length)throw Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let r=0;r<e.length;++r){let i=e[r].dataType;switch(t[r]){case`none`:n.push(``);break;case`type`:n.push(`${i}`);break;case`rank`:{let t=e[r].dims.length;n.push(`${i};${t}`);break}case`dims`:{let t=e[r].dims.join(`,`);n.push(`${i};${t}`);break}default:throw Error(`unsupported input dependency: ${t[r]}`)}}return n.join(`|`)},Yu=(e,t,n)=>{let r=e.name;return e.shaderCache?.hint&&(r+=`[`+e.shaderCache.hint+`]`),r+=`:`+n+`:${Ju(t,e.shaderCache?.inputDependencies??Array(t.length).fill(`dims`))}`,r},Xu=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Zu=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=/* @__PURE__ */ new Map,this.sessionStatus=`default`,this.capturedCommandList=/* @__PURE__ */ new Map,this.capturedPendingKernels=/* @__PURE__ */ new Map,this.sessionExternalDataMapping=/* @__PURE__ */ new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw Error(`currentKernelCustomData(): currentKernelId is null. (should not happen)`);let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},i=e=>t.features.has(e)&&n.push(e)&&!0;i(`chromium-experimental-timestamp-query-inside-passes`)||i(`timestamp-query`),i(`shader-f16`),i(`subgroups`),this.device=await t.requestDevice(r);let a=t,o=t.info??(typeof a.requestAdapterInfo==`function`?await a.requestAdapterInfo():void 0);this.adapterInfo=new Xu(o),this.gpuDataManager=On(this),this.programManager=new Gu(this),this.kernels=/* @__PURE__ */ new Map,this.kernelPersistentData=/* @__PURE__ */ new Map,this.kernelCustomData=/* @__PURE__ */ new Map,Gt(e.logLevel,!!e.debug),this.device.onuncapturederror=e=>{e.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${e.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<`u`&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||=this.device.createCommandEncoder(),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType===`at-passes`&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&=(this.computePassEncoder.end(),null)}flush(){if(!this.commandEncoder)return;A(),this.endComputePass();let e;this.queryType!==`none`&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!==`none`&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let e=0;e<t.length/2;e++){let r=n[e],i=r.kernelId,a=this.kernels.get(i),o=a.kernelType,s=a.kernelName,c=r.programName,l=r.inputTensorViews,u=r.outputTensorViews,d=t[e*2],f=t[e*2+1];typeof this.queryTimeBase>`u`&&(this.queryTimeBase=d);let p=Number(d-this.queryTimeBase),m=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(p)||!Number.isSafeInteger(m))throw RangeError(`incorrect timestamp range`);if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:l.map(e=>({dims:e.dims,dataType:Mt(e.dataType)})),outputsMetadata:u.map(e=>({dims:e.dims,dataType:Mt(e.dataType)})),kernelId:i,kernelType:o,kernelName:s,programName:c,startTime:p,endTime:m});else{let e=``;l.forEach((t,n)=>{e+=`input[${n}]: [${t.dims}] | ${Mt(t.dataType)}, `});let t=``;u.forEach((e,n)=>{t+=`output[${n}]: [${e.dims}] | ${Mt(e.dataType)}, `}),console.log(`[profiling] kernel "${i}|${o}|${s}|${c}" ${e}${t}start time: ${p} ns, execution time: ${m-p} ns`)}re(`GPU`,`${c}::${d}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),j()}run(e,t,n,r,i,a){A(e.name);let o=[];for(let e=0;e<t.length;++e){let n=t[e].data;if(n===0)continue;let r=this.gpuDataManager.get(n);if(!r)throw Error(`no GPU data for input: ${n}`);o.push(r)}let{outputs:s,dispatchGroup:c,programUniforms:l}=e.getRunData(t),u=n.length===0?s.map((e,t)=>t):n;if(u.length!==s.length)throw Error(`Output size ${u.length} must be equal to ${s.length}.`);let d=[],f=[];for(let e=0;e<s.length;++e){if(!Number.isInteger(u[e])||u[e]<-3||u[e]>=a)throw Error(`Invalid output index: ${u[e]}`);if(u[e]===-3)continue;let t=u[e]===-1,n=u[e]===-2,o=t||n?i(s[e].dataType,s[e].dims):r(u[e],s[e].dataType,s[e].dims);if(d.push(o),o.data===0)continue;let c=this.gpuDataManager.get(o.data);if(!c)throw Error(`no GPU data for output: ${o.data}`);if(t&&this.temporaryData.push(c),n){let e=this.kernelPersistentData.get(this.currentKernelId);e||(e=[],this.kernelPersistentData.set(this.currentKernelId,e)),e.push(c)}f.push(c)}if(o.length!==t.length||f.length!==d.length){if(f.length===0)return j(e.name),d;throw Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let p;if(l){let e=0,t=[];l.forEach(n=>{let r=typeof n.data==`number`?[n.data]:n.data;if(r.length===0)return;let i=n.type===10?2:4,a,o;n.type===10?(o=r.length>4?16:r.length>2?8:r.length*i,a=r.length>4?16:i*r.length):(o=r.length<=2?r.length*i:16,a=16),e=Math.ceil(e/o)*o,t.push(e);let s=n.type===10?8:4;e+=r.length>4?Math.ceil(r.length/s)*a:r.length*i}),e=Math.ceil(e/16)*16;let n=new ArrayBuffer(e);l.forEach((e,r)=>{let i=t[r],a=typeof e.data==`number`?[e.data]:e.data;if(e.type===6)new Int32Array(n,i,a.length).set(a);else if(e.type===12)new Uint32Array(n,i,a.length).set(a);else if(e.type===10)new Uint16Array(n,i,a.length).set(a);else if(e.type===1)new Float32Array(n,i,a.length).set(a);else throw Error(`Unsupported uniform type: ${Mt(e.type)}`)});let r=this.gpuDataManager.create(e,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(r.buffer,0,n,0,e),this.gpuDataManager.release(r.id),p={offset:0,size:e,buffer:r.buffer}}let m=this.programManager.normalizeDispatchGroupSize(c),h=m[1]===1&&m[2]===1,g=Yu(e,t,h),_=this.programManager.getArtifact(g);if(_||(_=this.programManager.build(e,m),this.programManager.setArtifact(g,_),I(`info`,()=>`[artifact] key: ${g}, programName: ${e.name}`)),l&&_.uniformVariablesInfo){if(l.length!==_.uniformVariablesInfo.length)throw Error(`Uniform variables count mismatch: expect ${_.uniformVariablesInfo.length}, got ${l.length} in program "${_.programInfo.name}".`);for(let e=0;e<l.length;e++){let t=l[e],n=t.type,r=typeof t.data==`number`?1:t.data.length,[i,a]=_.uniformVariablesInfo[e];if(n!==i||r!==a)throw Error(`Uniform variable ${e} mismatch: expect type ${i} with size ${a}, got type ${n} with size ${r} in program "${_.programInfo.name}".`)}}if(I(`info`,()=>`[ProgramManager] run "${e.name}" (key=${g}) with ${m[0]}x${m[1]}x${m[2]}`),this.queryType!==`none`||this.sessionStatus===`capturing`){let e={kernelId:this.currentKernelId,programName:_.programInfo.name,inputTensorViews:t,outputTensorViews:d};this.pendingKernels.push(e),this.sessionStatus===`capturing`&&this.capturedPendingKernels.get(this.currentSessionId).push(e)}return this.programManager.run(_,o,f,m,p),j(e.name),d}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,r){let i=Uu.get(e);if(!i)throw Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:r,kernelEntry:i[0],attributes:[i[1],n]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let e of t)this.gpuDataManager.release(e.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let r=this.kernels.get(e);if(!r)throw Error(`kernel not created: ${e}`);let i=r.kernelType,a=r.kernelName,o=r.kernelEntry,s=r.attributes;if(this.currentKernelId!==null)throw Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,s[0]&&=(s[1]=s[0](s[1]),void 0),I(`info`,()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let c=this.env.debug;this.temporaryData=[];try{return c&&this.device.pushErrorScope(`validation`),o(t,s[1]),0}catch(e){return n.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${e}`)),1}finally{c&&n.push(this.device.popErrorScope().then(e=>e?`GPU validation error for kernel "[${i}] ${a}": ${e.message}`:null));for(let e of this.temporaryData)this.gpuDataManager.release(e.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,r){let i=this.sessionExternalDataMapping.get(e);i||(i=/* @__PURE__ */ new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),o=this.gpuDataManager.registerExternalBuffer(n,r,a);return i.set(t,[o,n]),o}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(e=>this.gpuDataManager.unregisterExternalBuffer(e[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let r=await En(this,e,t);return en(r.buffer,n)}}writeTimestamp(e){this.queryType===`inside-passes`&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType=`none`,(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>`u`?this.env.wasm.trace:this.env.trace))&&(this.device.features.has(`chromium-experimental-timestamp-query-inside-passes`)?this.queryType=`inside-passes`:this.device.features.has(`timestamp-query`)&&(this.queryType=`at-passes`),this.queryType!==`none`&&typeof this.querySet>`u`&&(this.querySet=this.device.createQuerySet({type:`timestamp`,count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){I(`info`,`captureBegin`),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus=`capturing`}captureEnd(){I(`info`,`captureEnd`),this.flush(),this.sessionStatus=`default`}replay(){I(`info`,`replay`),this.sessionStatus=`replaying`;let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let r=0;r<n;r++){let n=this.getComputePassEncoder(),i=e[r];this.writeTimestamp(this.pendingDispatchNumber*2),n.setPipeline(i.computePipeline),n.setBindGroup(0,i.bindGroup),n.dispatchWorkgroups(...i.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!==`none`&&this.pendingKernels.push(t[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType===`at-passes`)&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus=`default`}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),$u={},m($u,{init:()=>nd}),rd=p(()=>{"use strict";F(),qt(),R(),vn(),ed=class e{constructor(e,t,n,r){this.module=e,this.dataType=t,this.data=n,this.dims=r}getFloat32Array(){if(this.dataType!==1)throw Error(`Invalid data type`);let e=L.size(this.dims);return e===0?/* @__PURE__ */ new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,e)}getBigInt64Array(){if(this.dataType!==7)throw Error(`Invalid data type`);let e=L.size(this.dims);return e===0?/* @__PURE__ */ new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,e)}getInt32Array(){if(this.dataType!==6)throw Error(`Invalid data type`);let e=L.size(this.dims);return e===0?/* @__PURE__ */ new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,e)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw Error(`Invalid data type`);let e=L.size(this.dims);return e===0?/* @__PURE__ */ new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,e)}reshape(t){if(L.size(t)!==L.size(this.dims))throw Error(`Invalid new shape`);return new e(this.module,this.dataType,this.data,t)}},td=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let r=e.PTR_SIZE,i=n/e.PTR_SIZE,a=r===4?`i32`:`i64`;this.opKernelContext=Number(e.getValue(r*i++,a));let o=Number(e.getValue(r*i++,a));this.outputCount=Number(e.getValue(r*i++,a)),this.customDataOffset=Number(e.getValue(r*i++,`*`)),this.customDataSize=Number(e.getValue(r*i++,a));let s=[];for(let t=0;t<o;t++){let t=Number(e.getValue(r*i++,a)),n=Number(e.getValue(r*i++,`*`)),o=Number(e.getValue(r*i++,a)),c=[];for(let t=0;t<o;t++)c.push(Number(e.getValue(r*i++,a)));s.push(new ed(e,t,n,c))}this.inputs=s}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(e=>typeof e==`number`?this.inputs[e]:e)??this.inputs,r=t?.outputs??[];return this.backend.run(e,n,r,(e,t,n)=>new ed(this.module,t,this.output(e,n),n),(e,t)=>{let n=Nt(e,t);if(!n)throw Error(`Unsupported data type: ${e}`);let r=n>0?this.backend.gpuDataManager.create(n).id:0;return new ed(this.module,e,r,t)},this.outputCount)}output(e,t){let n=this.module.stackSave();try{let n=this.module.PTR_SIZE,r=n===4?`i32`:`i64`,i=this.module.stackAlloc((1+t.length)*n);this.module.setValue(i,t.length,r);for(let e=0;e<t.length;e++)this.module.setValue(i+n*(e+1),t[e],r);return this.module._JsepOutput(this.opKernelContext,e,i)}catch(n){throw Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(n)}}},nd=async(e,t,n,r)=>{let i=t.jsepInit;if(!i)throw Error(`Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.`);if(e===`webgpu`){let e=new(Qu(),g(qu)).WebGpuBackend;await e.initialize(n,r),i(`webgpu`,[e,t=>e.alloc(Number(t)),t=>e.free(t),(n,r,i,a=!1)=>{if(a)I(`verbose`,()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(n)}, dst=${Number(r)}, size=${Number(i)}`),e.memcpy(Number(n),Number(r));else{I(`verbose`,()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(n)}, gpuDataId=${Number(r)}, size=${Number(i)}`);let a=t.HEAPU8.subarray(Number(n>>>0),Number(n>>>0)+Number(i));e.upload(Number(r),a)}},async(n,r,i)=>{I(`verbose`,()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${n}, dataOffset=${r}, size=${i}`),await e.download(Number(n),()=>t.HEAPU8.subarray(Number(r)>>>0,Number(r+i)>>>0))},(n,r,i)=>e.createKernel(n,Number(r),i,t.UTF8ToString(t._JsepGetNodeName(Number(r)))),t=>e.releaseKernel(t),(n,r,i,a)=>{I(`verbose`,()=>`[WebGPU] jsepRun: sessionHandle=${i}, kernel=${n}, contextDataOffset=${r}`);let o=new td(t,e,Number(r));return e.computeKernel(Number(n),o,a)},()=>e.captureBegin(),()=>e.captureEnd(),()=>e.replay()])}else{let e=new _n(n);i(`webnn`,[e,()=>e.reserveTensorId(),t=>e.releaseTensorId(t),async(t,n,r,i,a)=>e.ensureTensor(t,n,r,i,a),(t,n)=>{e.uploadTensor(t,n)},async(t,n)=>e.downloadTensor(t,n),(t,n)=>e.registerMLContext(t,n),!!n.trace])}}}),Sd=p(()=>{"use strict";M(),Ct(),At(),F(),vt(),xt(),Bt(),id=(e,t)=>{N()._OrtInit(e,t)!==0&&P(`Can't initialize onnxruntime.`)},ad=async e=>{id(e.wasm.numThreads,Ft(e.logLevel))},od=async(e,t)=>{N().asyncInit?.();let n=e.webgpu.adapter;if(t===`webgpu`){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU is not supported in current environment`);if(n){if(typeof n.limits!=`object`||typeof n.features!=`object`||typeof n.requestDevice!=`function`)throw Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let t=e.webgpu.powerPreference;if(t!==void 0&&t!==`low-power`&&t!==`high-performance`)throw Error(`Invalid powerPreference setting: "${t}"`);let r=e.webgpu.forceFallbackAdapter;if(r!==void 0&&typeof r!=`boolean`)throw Error(`Invalid forceFallbackAdapter setting: "${r}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:t,forceFallbackAdapter:r}),!n)throw Error(`Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.`)}}if(t===`webnn`&&(typeof navigator>`u`||!navigator.ml))throw Error(`WebNN is not supported in current environment`);{let r=(rd(),g($u)).init;t===`webgpu`&&await r(`webgpu`,N(),e,n),t===`webnn`&&await r(`webnn`,N(),e)}},sd=/* @__PURE__ */ new Map,cd=e=>{let t=N(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,r,r+n)!==0&&P(`Can't get session input/output count.`);let i=n===4?`i32`:`i64`;return[Number(t.getValue(r,i)),Number(t.getValue(r+n,i))]}finally{t.stackRestore(n)}},ld=(e,t)=>{let n=N(),r=n.stackSave(),i=0;try{let r=n.PTR_SIZE,a=n.stackAlloc(2*r);n._OrtGetInputOutputMetadata(e,t,a,a+r)!==0&&P(`Can't get session input/output metadata.`);let o=Number(n.getValue(a,`*`));i=Number(n.getValue(a+r,`*`));let s=n.HEAP32[i/4];if(s===0)return[o,0];let c=n.HEAPU32[i/4+1],l=[];for(let e=0;e<c;e++){let t=Number(n.getValue(i+8+e*r,`*`));l.push(t===0?Number(n.getValue(i+8+(e+c)*r,`*`)):n.UTF8ToString(t))}return[o,s,l]}finally{n.stackRestore(r),i!==0&&n._OrtFree(i)}},ud=e=>{let t=N(),n=t._malloc(e.byteLength);if(n===0)throw Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},dd=async(e,t)=>{let n,r,i=N();Array.isArray(e)?[n,r]=e:e.buffer===i.HEAPU8.buffer?[n,r]=[e.byteOffset,e.byteLength]:[n,r]=ud(e);let a=0,o=0,s=0,c=[],l=[],u=[];try{if([o,c]=await kt(t),t?.externalData&&i.mountExternalData){let e=[];for(let n of t.externalData){let t=typeof n==`string`?n:n.path,r=typeof n==`string`?n:n.data;e.push(zt(r).then(e=>{i.mountExternalData(t,e)}))}await Promise.all(e)}for(let e of t?.executionProviders??[])if((typeof e==`string`?e:e.name)===`webnn`){if(i.shouldTransferToMLTensor=!1,typeof e!=`string`){let t=e,n=t?.context,r=t?.gpuDevice,a=t?.deviceType,o=t?.powerPreference;i.currentContext=n||(r?await i.webnnCreateMLContext(r):await i.webnnCreateMLContext({deviceType:a,powerPreference:o}))}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(n,r,o),i.webgpuOnCreateSession?.(a),a===0&&P(`Can't create a session.`),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[e,d]=cd(a),f=!!t?.enableGraphCapture,p=[],m=[],h=[],g=[],_=[];for(let t=0;t<e;t++){let[e,n,r]=ld(a,t);e===0&&P(`Can't get an input name.`),l.push(e);let o=i.UTF8ToString(e);p.push(o),h.push(n===0?{name:o,isTensor:!1}:{name:o,isTensor:!0,type:Mt(n),shape:r})}for(let n=0;n<d;n++){let[r,o,s]=ld(a,n+e);r===0&&P(`Can't get an output name.`),u.push(r);let c=i.UTF8ToString(r);m.push(c),g.push(o===0?{name:c,isTensor:!1}:{name:c,isTensor:!0,type:Mt(o),shape:s});{if(f&&t?.preferredOutputLocation===void 0){_.push(`gpu-buffer`);continue}let e=typeof t?.preferredOutputLocation==`string`?t.preferredOutputLocation:t?.preferredOutputLocation?.[c]??`cpu`,n=i.webnnIsGraphOutput;if(e===`cpu`&&n&&n(a,c)){_.push(`ml-tensor-cpu-output`);continue}if(e!==`cpu`&&e!==`cpu-pinned`&&e!==`gpu-buffer`&&e!==`ml-tensor`)throw Error(`Not supported preferred output location: ${e}.`);if(f&&e!==`gpu-buffer`)throw Error(`Not supported preferred output location: ${e}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(e)}}let v=null;return _.some(e=>e===`gpu-buffer`||e===`ml-tensor`||e===`ml-tensor-cpu-output`)&&(s=i._OrtCreateBinding(a),s===0&&P(`Can't create IO binding.`),v={handle:s,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(e=>e===`ml-tensor-cpu-output`?`ml-tensor`:e).map(e=>Rt(e))}),sd.set(a,[a,l,u,v,f,!1]),[a,p,m,h,g]}catch(e){throw l.forEach(e=>i._OrtFree(e)),u.forEach(e=>i._OrtFree(e)),s!==0&&i._OrtReleaseBinding(s)!==0&&P(`Can't release IO binding.`),a!==0&&i._OrtReleaseSession(a)!==0&&P(`Can't release session.`),e}finally{i._free(n),o!==0&&i._OrtReleaseSessionOptions(o)!==0&&P(`Can't release session options.`),c.forEach(e=>i._free(e)),i.unmountExternalData?.()}},fd=e=>{let t=N(),n=sd.get(e);if(!n)throw Error(`cannot release session. invalid session id: ${e}`);let[r,i,a,o,s]=n;o&&(s&&t._OrtClearBoundOutputs(o.handle)!==0&&P(`Can't clear bound outputs.`),t._OrtReleaseBinding(o.handle)!==0&&P(`Can't release IO binding.`)),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(e=>t._OrtFree(e)),a.forEach(e=>t._OrtFree(e)),t._OrtReleaseSession(r)!==0&&P(`Can't release session.`),sd.delete(e)},pd=/* @__PURE__ */ new Map,md=1,hd=/* @__PURE__ */ new Map,gd=e=>{let t=N(),n=t._malloc(e.byteLength);if(n===0)throw Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,n);let r=t._OrtCreateLoraAdapter(n,e.byteLength);r===0&&P(`Can't create a LoRA adapter.`);let i=md++;return pd.set(i,r),i}finally{t._free(n)}},_d=e=>{let t=N(),n=pd.get(e);if(n===void 0)throw Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(hd.has(e))throw Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(n)!==0&&P(`Can't release LoRA adapter.`),pd.delete(e)},vd=async(e,t,n,r,i,a,o=!1)=>{if(!e){t.push(0);return}let s=N(),c=s.PTR_SIZE,l=e[0],u=e[1],d=e[3],f=d,p,m;if(l===`string`&&(d===`gpu-buffer`||d===`ml-tensor`))throw Error(`String tensor is not supported on GPU.`);if(o&&d!==`gpu-buffer`)throw Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(d===`gpu-buffer`){let t=e[2].gpuBuffer;m=Nt(jt(l),u);{let e=s.jsepRegisterBuffer;if(!e)throw Error(`Tensor location "gpu-buffer" is not supported without using WebGPU.`);p=e(r,a,t,m)}}else if(d===`ml-tensor`){let t=e[2].mlTensor;m=Nt(jt(l),u);let n=s.webnnRegisterMLTensor;if(!n)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);p=n(r,t,jt(l),u)}else{let t=e[2];if(Array.isArray(t)){m=c*t.length,p=s._malloc(m),n.push(p);for(let e=0;e<t.length;e++){if(typeof t[e]!=`string`)throw TypeError(`tensor data at index ${e} is not a string`);s.setValue(p+e*c,yt(t[e],n),`*`)}}else{let e=s.webnnIsGraphInput,a=s.webnnIsGraphOutput;if(l!==`string`&&e&&a){let o=s.UTF8ToString(i);if(e(r,o)||a(r,o)){let e=jt(l);m=Nt(e,u),f=`ml-tensor`;let n=s.webnnCreateTemporaryTensor,i=s.webnnUploadTensor;if(!n||!i)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);let a=await n(r,e,u);i(a,new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),p=a}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}}let h=s.stackSave(),g=s.stackAlloc(4*u.length);try{u.forEach((e,t)=>s.setValue(g+t*c,e,c===4?`i32`:`i64`));let e=s._OrtCreateTensor(jt(l),p,m,g,u.length,Rt(f));e===0&&P(`Can't create tensor for input/output. session=${r}, index=${a}.`),t.push(e)}finally{s.stackRestore(h)}},yd=async(e,t,n,r,i,a,o=[])=>{let s=N(),c=s.PTR_SIZE,l=sd.get(e);if(!l)throw Error(`cannot run inference. invalid session id: ${e}`);let u=l[0],d=l[1],f=l[2],p=l[3],m=l[4],h=l[5],g=[];if(o.length>0){if(p)throw Error(`LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.`);for(let e of o){let t=pd.get(e);if(t===void 0)throw Error(`cannot run inference. invalid LoRA adapter id: ${e}`);g.push(t)}}let _=t.length,v=r.length,y=0,b=[],x=[],S=[],C=[],w=[],T=s.stackSave(),E=s.stackAlloc(_*c),ee=s.stackAlloc(_*c),D=s.stackAlloc(v*c),O=s.stackAlloc(v*c);try{for(let e of o)hd.set(e,(hd.get(e)??0)+1);[y,b]=St(a,g),ae(`wasm prepareInputOutputTensor`);for(let r=0;r<_;r++)await vd(n[r],x,C,e,d[t[r]],t[r],m);for(let t=0;t<v;t++)await vd(i[t],S,C,e,f[r[t]],_+r[t],m);oe(`wasm prepareInputOutputTensor`);for(let e=0;e<_;e++)s.setValue(E+e*c,x[e],`*`),s.setValue(ee+e*c,d[t[e]],`*`);for(let e=0;e<v;e++)s.setValue(D+e*c,S[e],`*`),s.setValue(O+e*c,f[r[e]],`*`);if(p&&!h){let{handle:n,outputPreferredLocations:a,outputPreferredLocationsEncoded:o}=p;if(d.length!==_)throw Error(`input count from feeds (${_}) is expected to be always equal to model's input count (${d.length}).`);ae(`wasm bindInputsOutputs`);for(let r=0;r<_;r++){let i=t[r];await s._OrtBindInput(n,d[i],x[r])!==0&&P(`Can't bind input[${r}] for session=${e}.`)}for(let t=0;t<v;t++){let c=r[t];i[t]?.[3]?(w.push(S[t]),s._OrtBindOutput(n,f[c],S[t],0)!==0&&P(`Can't bind pre-allocated output[${t}] for session=${e}.`)):s._OrtBindOutput(n,f[c],0,o[c])!==0&&P(`Can't bind output[${t}] to ${a[t]} for session=${e}.`)}oe(`wasm bindInputsOutputs`),sd.set(e,[u,d,f,p,m,!0])}s.jsepOnRunStart?.(u),s.webnnOnRunStart?.(u);let l;l=p?await s._OrtRunWithBinding(u,p.handle,v,D,y):await s._OrtRun(u,ee,E,_,O,v,D,y),l!==0&&P(`failed to call OrtRun().`);let T=[],te=[];ae(`wasm ProcessOutputTensor`);for(let t=0;t<v;t++){let n=Number(s.getValue(D+t*c,`*`));if(n===S[t]||w.includes(S[t])){T.push(i[t]),n!==S[t]&&s._OrtReleaseTensor(n)!==0&&P(`Can't release tensor.`);continue}let a=s.stackSave(),o=s.stackAlloc(4*c),l=!1,u,d=0;try{s._OrtGetTensorData(n,o,o+c,o+2*c,o+3*c)!==0&&P(`Can't access output tensor data on index ${t}.`);let i=c===4?`i32`:`i64`,a=Number(s.getValue(o,i));d=s.getValue(o+c,`*`);let f=s.getValue(o+c*2,`*`),m=Number(s.getValue(o+c*3,i)),h=[];for(let e=0;e<m;e++)h.push(Number(s.getValue(f+e*c,i)));s._OrtFree(f)!==0&&P(`Can't free memory for tensor dims.`);let g=h.reduce((e,t)=>e*t,1);u=Mt(a);let _=p?.outputPreferredLocations[r[t]];if(u===`string`){if(_===`gpu-buffer`||_===`ml-tensor`)throw Error(`String tensor is not supported on GPU.`);let e=[];for(let t=0;t<g;t++){let n=s.getValue(d+t*c,`*`),r=s.getValue(d+(t+1)*c,`*`),i=t===g-1?void 0:r-n;e.push(s.UTF8ToString(n,i))}T.push([u,h,e,`cpu`])}else if(_===`gpu-buffer`&&g>0){let e=s.jsepGetBuffer;if(!e)throw Error(`preferredLocation "gpu-buffer" is not supported without using WebGPU.`);let t=e(d),r=Nt(a,g);if(r===void 0||!It(u))throw Error(`Unsupported data type: ${u}`);l=!0,T.push([u,h,{gpuBuffer:t,download:s.jsepCreateDownloader(t,r,u),dispose:()=>{s._OrtReleaseTensor(n)!==0&&P(`Can't release tensor.`)}},`gpu-buffer`])}else if(_===`ml-tensor`&&g>0){let t=s.webnnEnsureTensor,r=s.webnnIsGraphInputOutputTypeSupported;if(!t||!r)throw Error(`preferredLocation "ml-tensor" is not supported without using WebNN.`);if(Nt(a,g)===void 0||!Lt(u))throw Error(`Unsupported data type: ${u}`);if(!r(e,u,!1))throw Error(`preferredLocation "ml-tensor" for ${u} output is not supported by current WebNN Context.`);let i=await t(e,d,a,h,!1);l=!0,T.push([u,h,{mlTensor:i,download:s.webnnCreateMLTensorDownloader(d,u),dispose:()=>{s.webnnReleaseTensorId(d),s._OrtReleaseTensor(n)}},`ml-tensor`])}else if(_===`ml-tensor-cpu-output`&&g>0){let e=s.webnnCreateMLTensorDownloader(d,u)(),t=T.length;l=!0,te.push((async()=>{let r=[t,await e];return s.webnnReleaseTensorId(d),s._OrtReleaseTensor(n),r})()),T.push([u,h,[],`cpu`])}else{let e=new(Pt(u))(g);new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(s.HEAPU8.subarray(d,d+e.byteLength)),T.push([u,h,e,`cpu`])}}finally{s.stackRestore(a),u===`string`&&d&&s._free(d),l||s._OrtReleaseTensor(n)}}p&&!m&&(s._OrtClearBoundOutputs(p.handle)!==0&&P(`Can't clear bound outputs.`),sd.set(e,[u,d,f,p,m,!1]));for(let[e,t]of await Promise.all(te))T[e][2]=t;return oe(`wasm ProcessOutputTensor`),T}finally{s.webnnOnRunEnd?.(u),s.stackRestore(T),x.forEach(e=>s._OrtReleaseTensor(e)),S.forEach(e=>s._OrtReleaseTensor(e)),C.forEach(e=>s._free(e)),y!==0&&s._OrtReleaseRunOptions(y),b.forEach(e=>s._free(e));for(let e of o){let t=hd.get(e)-1;t===0?hd.delete(e):hd.set(e,t)}}},bd=e=>{let t=N(),n=sd.get(e);if(!n)throw Error(`invalid session id`);let r=n[0],i=t._OrtEndProfiling(r);i===0&&P(`Can't get an profile file name.`),t._OrtFree(i)},xd=e=>{let t=[];for(let n of e){let e=n[2];!Array.isArray(e)&&`buffer`in e&&t.push(e.buffer)}return t}}),Ud=p(()=>{"use strict";M(),Sd(),vt(),lt(),Bt(),Cd=()=>!!k.wasm.proxy&&typeof document<`u`,Td=!1,Ed=!1,Dd=!1,Ad=/* @__PURE__ */ new Map,jd=(e,t)=>{let n=Ad.get(e);n?n.push(t):Ad.set(e,[t])},Md=()=>{if(Td||!Ed||Dd||!wd)throw Error(`worker not ready`)},Nd=e=>{switch(e.data.type){case`init-wasm`:Td=!1,e.data.err?(Dd=!0,kd[1](e.data.err)):(Ed=!0,kd[0]()),Od&&=(URL.revokeObjectURL(Od),void 0);break;case`init-ep`:case`copy-from`:case`create`:case`release`:case`run`:case`end-profiling`:{let t=Ad.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Pd=async()=>{if(!Ed){if(Td)throw Error(`multiple calls to 'initWasm()' detected.`);if(Dd)throw Error(`previous call to 'initWasm()' failed.`);if(Td=!0,Cd())return new Promise((e,t)=>{wd?.terminate(),ot().then(([n,r])=>{try{wd=r,wd.onerror=e=>t(e),wd.onmessage=Nd,kd=[e,t];let i={type:`init-wasm`,in:k};if(!i.in.wasm.wasmPaths&&n){let e=$e();e&&(i.in.wasm.wasmPaths=e)}wd.postMessage(i),Od=n}catch(e){t(e)}},t)});try{await _t(k.wasm),await ad(k),Ed=!0}catch(e){throw Dd=!0,e}finally{Td=!1}}},Fd=async e=>{if(Cd())return Md(),new Promise((t,n)=>{jd(`init-ep`,[t,n]);let r={type:`init-ep`,in:{epName:e,env:k}};wd.postMessage(r)});await od(k,e)},Id=async e=>Cd()?(Md(),new Promise((t,n)=>{jd(`copy-from`,[t,n]);let r={type:`copy-from`,in:{buffer:e}};wd.postMessage(r,[e.buffer])})):ud(e),Ld=async(e,t)=>{if(Cd()){if(t?.preferredOutputLocation)throw Error(`session option "preferredOutputLocation" is not supported for proxy.`);return Md(),new Promise((n,r)=>{jd(`create`,[n,r]);let i={type:`create`,in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),wd.postMessage(i,a)})}return dd(e,t)},Rd=async e=>{if(Cd())return Md(),new Promise((t,n)=>{jd(`release`,[t,n]);let r={type:`release`,in:e};wd.postMessage(r)});fd(e)},zd=async e=>{if(Cd())throw Error(`LoRA adapter is not supported for proxy.`);let t=typeof e==`string`?await zt(e):e;return gd(t)},Bd=async e=>{if(Cd())throw Error(`LoRA adapter is not supported for proxy.`);_d(e)},Vd=async(e,t,n,r,i,a,o)=>{if(Cd()){if(o.length>0)throw Error(`LoRA adapter is not supported for proxy.`);if(n.some(e=>e[3]!==`cpu`))throw Error(`input tensor on GPU is not supported for proxy.`);if(i.some(e=>e))throw Error(`pre-allocated output tensor is not supported for proxy.`);return Md(),new Promise((i,o)=>{jd(`run`,[i,o]);let s=n,c={type:`run`,in:{sessionId:e,inputIndices:t,inputs:s,outputIndices:r,options:a}};wd.postMessage(c,xd(s))})}return yd(e,t,n,r,i,a,o)},Hd=async e=>{if(Cd())return Md(),new Promise((t,n)=>{jd(`end-profiling`,[t,n]);let r={type:`end-profiling`,in:e};wd.postMessage(r)});bd(e)}}),Gd=p(()=>{"use strict";M(),Ud(),Wd=class{async loadAdapter(e){A(),this.adapterId=await zd(e),j()}async dispose(){return Bd(this.adapterId)}}}),Yd=p(()=>{"use strict";M(),Gd(),Ud(),F(),Ue(),Bt(),Kd=(e,t)=>{switch(e.location){case`cpu`:return[e.type,e.dims,e.data,`cpu`];case`gpu-buffer`:return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},`gpu-buffer`];case`ml-tensor`:return[e.type,e.dims,{mlTensor:e.mlTensor},`ml-tensor`];default:throw Error(`invalid data location: ${e.location} for ${t()}`)}},qd=e=>{switch(e[3]){case`cpu`:return new Ae(e[0],e[2],e[1]);case`gpu-buffer`:{let t=e[0];if(!It(t))throw Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:r,dispose:i}=e[2];return Ae.fromGpuBuffer(n,{dataType:t,dims:e[1],download:r,dispose:i})}case`ml-tensor`:{let t=e[0];if(!Lt(t))throw Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:r,dispose:i}=e[2];return Ae.fromMLTensor(n,{dataType:t,dims:e[1],download:r,dispose:i})}default:throw Error(`invalid data location: ${e[3]}`)}},Jd=class{async fetchModelAndCopyToWasmMemory(e){return Id(await zt(e))}async loadModel(e,t){A();let n;n=typeof e==`string`?await this.fetchModelAndCopyToWasmMemory(e):e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Ld(n,t),j()}async dispose(){return Rd(this.sessionId)}async run(e,t,n,r=[]){A();let i=r.map(e=>{if(!(e instanceof Wd))throw Error(`LoRA adapter was not created by the WebAssembly backend.`);return e.adapterId}),a=[],o=[];Object.entries(e).forEach(e=>{let t=e[0],n=e[1],r=this.inputNames.indexOf(t);if(r===-1)throw Error(`invalid input '${t}'`);a.push(n),o.push(r)});let s=[],c=[];Object.entries(t).forEach(e=>{let t=e[0],n=e[1],r=this.outputNames.indexOf(t);if(r===-1)throw Error(`invalid output '${t}'`);s.push(n),c.push(r)});let l=a.map((e,t)=>Kd(e,()=>`input "${this.inputNames[o[t]]}"`)),u=s.map((e,t)=>e?Kd(e,()=>`output "${this.outputNames[c[t]]}"`):null),d=await Vd(this.sessionId,o,l,c,u,n,i),f={};for(let e=0;e<d.length;e++)f[this.outputNames[c[e]]]=s[e]??qd(d[e]);return j(),f}startProfiling(){}endProfiling(){Hd(this.sessionId)}}}),Zd=p(()=>{"use strict";Xd=e=>{if(e?.epContextDataRead)throw Error(`session option "epContextDataRead" is not supported by ONNX Runtime Web`)}}),Qd={},m(Qd,{OnnxruntimeWebAssemblyBackend:()=>ef,initializeFlags:()=>$d,wasmBackend:()=>tf}),nf=p(()=>{"use strict";M(),Gd(),Ud(),Yd(),Zd(),$d=()=>{(typeof k.wasm.initTimeout!=`number`||k.wasm.initTimeout<0)&&(k.wasm.initTimeout=0);let e=k.wasm.simd;if(typeof e!=`boolean`&&e!==void 0&&e!==`fixed`&&e!==`relaxed`&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),k.wasm.simd=!1),typeof k.wasm.proxy!=`boolean`&&(k.wasm.proxy=!1),typeof k.wasm.trace!=`boolean`&&(k.wasm.trace=!1),typeof k.wasm.numThreads!=`number`||!Number.isInteger(k.wasm.numThreads)||k.wasm.numThreads<=0){if(typeof self<`u`&&!self.crossOriginIsolated)k.wasm.numThreads=1;else{let e=typeof navigator>`u`?f(`node:os`).cpus().length:navigator.hardwareConcurrency;k.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}}},ef=class{async init(e){$d(),await Pd(),await Fd(e)}async createInferenceSessionHandler(e,t){Xd(t);let n=new Jd;return await n.loadModel(e,t),n}async createLoraAdapterHandler(e){let t=new Wd;return await t.loadAdapter(e),t}},tf=new ef}),M(),M(),M(),rf=`1.31.1`,af=He;{let e=(nf(),g(Qd)).wasmBackend;b(`webgpu`,e,5),b(`webnn`,e,5),b(`cpu`,e,10),b(`wasm`,e,10)}Object.defineProperty(k.versions,"web",{value:rf,enumerable:!0})}));
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
/**
* @license
* Copyright 2019 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function sf(e){let t={}.PPU_PADDLE_OCR_MODEL_MIRROR;return!t||t===`0`||t===`false`||!e.startsWith(`https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main`)?null:yf+e.slice(67)}var Q,$,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf=t((()=>{Q=`https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main`,$=`https://huggingface.co/snowfluke/ppu-paddle-ocr-models/resolve/main`,cf=`${Q}/correction/UVDoc_grid.onnx`,lf={lnet:`${Q}/correction/ArbDR_lnet.onnx`,cnet:`${Q}/correction/ArbDR_cnet.onnx`,fnet:`${Q}/correction/ArbDR_fnet.onnx`},uf=`${Q}/layout/PP-DocLayoutV3.onnx`,df=`${Q}/layout/PP-DocLayoutV4.onnx`,ff=`${Q}/correction/PP-LCNet_x1_0_doc_ori.onnx`,pf=`${Q}/correction/PP-LCNet_x0_25_textline_ori.onnx`,mf=`${Q}/table/SLANet_plus_official.onnx`,hf={structure:`${Q}/table/SLANeXt_wired.onnx`,cells:`${Q}/table/RT-DETR-L_wireless_table_cell_det_official.onnx`},gf={encoder:`${Q}/recognition/hebrew/light-svtrv2small_nrtr_encoder.onnx`,step:`${Q}/recognition/hebrew/light-svtrv2small_nrtr_decstep.onnx`,characters:`${$}/recognition/hebrew/charset_v2f.txt`},_f={encoder:`${Q}/formula/pix2text-mfr-int8_encoder.onnx`,decoder:`${Q}/formula/pix2text-mfr-int8_decoder.onnx`,decoderWithPast:`${Q}/formula/pix2text-mfr-int8_decoder_with_past.onnx`,tokenizer:`${Q}/formula/pix2text-mfr_tokenizer.json`},vf=[uf,ff,pf,mf,_f.encoder,_f.decoder,_f.decoderWithPast,_f.tokenizer],yf=`https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models/raw/main`,bf={detection:`${Q}/detection/ort/PP-OCRv6_small_det.ort`,recognition:`${Q}/recognition/ort/PP-OCRv6_small_rec.ort`,charactersDictionary:`${$}/recognition/ppocrv6_dict.txt`},xf={detection:`${Q}/detection/ort/PP-OCRv6_medium_det.ort`,recognition:`${Q}/recognition/ort/PP-OCRv6_medium_rec.ort`,charactersDictionary:`${$}/recognition/ppocrv6_dict.txt`},Sf={detection:`${Q}/detection/ort/PP-OCRv6_tiny_det.ort`,recognition:`${Q}/recognition/ort/PP-OCRv6_tiny_rec.ort`,charactersDictionary:`${$}/recognition/ppocrv6_tiny_dict.txt`},Cf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.ort`,recognition:`${Q}/recognition/multi/en/v5/en_PP-OCRv5_mobile_rec_infer.ort`,charactersDictionary:`${$}/recognition/multi/en/v5/ppocrv5_en_dict.txt`},wf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.ort`,recognition:`${Q}/recognition/multi/en/v5/en_PP-OCRv5_mobile_rec_infer_int8.ort`,charactersDictionary:`${$}/recognition/multi/en/v5/ppocrv5_en_dict.txt`},Tf={detection:`${Q}/detection/PP-OCRv5_server_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv5_server_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv5_dict.txt`},Ef={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv5_dict.txt`},Df={detection:`${Q}/detection/PP-OCRv5_server_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv5_server_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv5_dict.txt`},Of={detection:`${Q}/detection/PP-OCRv4_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/en/v4/en_PP-OCRv4_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/en/v4/en_dict.txt`},kf={detection:`${Q}/detection/PP-OCRv4_mobile_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv4_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv4_dict.txt`},Af={detection:`${Q}/detection/PP-OCRv4_server_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv4_server_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv4_dict.txt`},jf={detection:`${Q}/detection/PP-OCRv4_server_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv4_server_rec_doc_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv4_doc_dict.txt`},Mf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/PP-OCRv3_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/ppocrv3_dict.txt`},Nf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/japan/v3/japan_PP-OCRv3_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/japan/v3/japan_dict.txt`},Pf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/arabic/v5/arabic_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/arabic/v5/ppocrv5_arabic_dict.txt`},Ff={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/cyrillic/v5/cyrillic_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/cyrillic/v5/ppocrv5_cyrillic_dict.txt`},If={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/devanagari/v5/devanagari_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/devanagari/v5/ppocrv5_devanagari_dict.txt`},Lf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/el/v5/el_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/el/v5/ppocrv5_el_dict.txt`},Rf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/eslav/v5/eslav_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/eslav/v5/ppocrv5_eslav_dict.txt`},zf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/korean/v5/korean_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/korean/v5/ppocrv5_korean_dict.txt`},Bf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/latin/v5/latin_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/latin/v5/ppocrv5_latin_dict.txt`},Vf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/ta/v5/ta_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/ta/v5/ppocrv5_ta_dict.txt`},Hf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/te/v5/te_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/te/v5/ppocrv5_te_dict.txt`},Uf={detection:`${Q}/detection/PP-OCRv5_mobile_det_infer.onnx`,recognition:`${Q}/recognition/multi/th/v5/th_PP-OCRv5_mobile_rec_infer.onnx`,charactersDictionary:`${$}/recognition/multi/th/v5/ppocrv5_th_dict.txt`},Wf=Sf,Gf=Wf,Kf={"v6-small":bf,"v6-medium":xf,"v6-tiny":Sf,"v5-en-mobile":Cf,"v5-en-mobile-int8":wf,"v5-en-server":Tf,"v5-mobile":Ef,"v5-server":Df,"v5-arabic-mobile":Pf,"v5-cyrillic-mobile":Ff,"v5-devanagari-mobile":If,"v5-greek-mobile":Lf,"v5-eslav-mobile":Rf,"v5-korean-mobile":zf,"v5-latin-mobile":Bf,"v5-tamil-mobile":Vf,"v5-telugu-mobile":Hf,"v5-thai-mobile":Uf,"v4-en-mobile":Of,"v4-mobile":kf,"v4-server":Af,"v4-server-doc":jf,"v3-mobile":Mf,"v3-japanese-mobile":Nf}})),Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap=t((()=>{Jf={verbose:!1,debug:!1,debugFolder:`out`},Yf={mean:[.485,.456,.406],stdDeviation:[.229,.224,.225],maxSideLength:`auto`,minimumAreaThreshold:20,paddingVertical:.4,paddingHorizontal:.6},Xf={imageHeight:48,strategy:`per-line`,crossLineWidthFactor:1,minimumConfidence:.5,charactersDictionary:[],maxCropSourceSideLength:2e3,mainThreadYieldMs:0,recBatchSize:6,rotateVerticalCrops:!0,spaceRecovery:!1},Zf={executionProviders:[`cpu`],graphOptimizationLevel:`all`,enableCpuMemArena:!0,enableMemPattern:!0,executionMode:`sequential`,interOpNumThreads:0,intraOpNumThreads:0},Qf=`opencv`,$f={engine:Qf},ep={enabled:!0},tp={enabled:!1},np={enabled:!1,method:`uvdoc`,skipLandscape:!1},rp={enabled:!1,orientation:!0,deskew:!0,textlineOrientation:!0,tables:!0,formulas:!0,scripts:[]},ip={model:{},detection:Yf,recognition:Xf,debugging:Jf,session:Zf,processing:$f,text:ep,unwarping:np,pageOrientation:tp,document:rp}}));function op(e,...t){if(!t.length)return e;let n=t.shift();if(fp(n)){for(let t in n)if(Object.prototype.hasOwnProperty.call(n,t)){if(t===`__proto__`||t===`constructor`||t===`prototype`)continue;let r=n[t],i=e[t];fp(r)?(i&&fp(i)||(e[t]={}),op(e[t],r)):r!==void 0&&(e[t]=r)}}return op(e,...t)}function sp(e,t){let n=e.length,r=t.length;if(n===0)return r;if(r===0)return n;let i=new Uint16Array(r+1),a=new Uint16Array(r+1);for(let e=0;e<=r;e++)i[e]=e;for(let o=1;o<=n;o++){a[0]=o;for(let n=1;n<=r;n++){let r=e[o-1]===t[n-1]?0:1;a[n]=Math.min((a[n-1]??0)+1,(i[n]??0)+1,(i[n-1]??0)+r)}let n=i;i=a,a=n}return i[r]??0}function cp(e,t){if(!e)return null;let n=e.trim();if(n===``)return null;let r=Number(n);if(Number.isFinite(r))return r<=0?0:Math.min(r*1e3,pp);let i=Date.parse(n);return Number.isNaN(i)?null:Math.min(Math.max(i-t,0),pp)}function lp(e){let t=500*2**e;return t+Math.random()*t}async function up(e,t={}){let{timeoutMs:n=3e5,retries:r=2,fallbackUrl:i=sf(e)}=t,a;for(let t=0;t<=r;t++){let i=null;try{let t=await fetch(e,{signal:AbortSignal.timeout(n),referrerPolicy:`no-referrer`});if(!t.ok)throw i=cp(t.headers.get(`retry-after`),Date.now()),Error(`HTTP ${t.status} ${t.statusText}`);return await t.arrayBuffer()}catch(e){a=e,t<r&&await new Promise(e=>setTimeout(e,i??lp(t)))}}let o=/* @__PURE__ */ Error(`Failed to fetch ${e} after ${r+1} attempt(s): ${String(a)}`);if(!i)throw o;console.warn(`[ppu-paddle-ocr] ${o.message}
  retrying on ${i}`);try{return await up(i,{timeoutMs:n,retries:r,fallbackUrl:null})}catch(e){throw Error(`${o.message}; mirror also failed: ${String(e)}`,{cause:o})}}function dp(e){return(typeof e==`string`?e:new TextDecoder(`utf-8`).decode(e)).split(/\r?\n/)}function fp(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&!(e instanceof Date)&&!(e instanceof RegExp)&&!(e instanceof ArrayBuffer)&&!ArrayBuffer.isView(e)}var pp,mp=t((()=>{qf(),pp=6e4}));function hp(e,t){return e===`auto`?Math.min(1920,Math.max(960,Math.round(t*.75/32)*32)):e}function gp(e,t,n){let r=e,i=t,a=1;return Math.max(i,r)>n&&(a=n/(i>r?i:r),r=Math.round(r*a),i=Math.round(i*a)),{width:r,height:i,ratio:a}}function _p(e){return e.height>=jp*e.width}function vp(e){let t=bp(e);return e.map(e=>t&&_p(e)?`vertical`:`horizontal`)}function yp(e){let t=vp(e);return e.map((e,n)=>t[n]===`vertical`||_p(e)&&e.height>=Pp*e.width?`vertical`:`horizontal`)}function bp(e){let t=e=>e.width*e.height,n=e.reduce((e,n)=>e+t(n),0),r=e.filter(_p),i=r.reduce((e,n)=>e+t(n),0);return r.length>=Np&&n>0&&i/n>Mp}function xp(e){let t=e.filter(e=>e.direction!==`vertical`),n=e.filter(e=>e.direction===`vertical`);return[...[...t].sort((e,t)=>Math.abs(e.box.y-t.box.y)<(e.box.height+t.box.height)/4?e.box.x-t.box.x:e.box.y-t.box.y),...[...n].sort(Sp)]}function Sp(e,t){return t.box.x+t.box.width-(e.box.x+e.box.width)||e.box.y-t.box.y}function Cp(e,t,n,r,i,a=`horizontal`){let o=a===`vertical`,s=o?e.width:e.height,c=Math.round(s*(o?i:r)),l=Math.round(s*(o?r:i)),u=e.x-l,d=e.y-c;u=Math.max(0,u),d=Math.max(0,d);let f=Math.min(t,e.x+e.width+l),p=Math.min(n,e.y+e.height+c),m=f-u,h=p-d;return{x:u,y:d,width:m,height:h}}function wp(e,t,n,r){let i=e.x/t,a=e.y/t,o=e.width/t,s=e.height/t,c=Math.max(0,Math.round(i)),l=Math.max(0,Math.round(a));return{x:c,y:l,width:Math.min(n-c,Math.round(o)),height:Math.min(r-l,Math.round(s))}}function Tp(e,t,n,r,i,a){let o=yp(e),s=(e,o)=>a(Cp(e,t,n,r,i,o)),c=e=>e.width>5&&e.height>5;return e.map((e,t)=>{let n=o[t]??`horizontal`,r=s(e,n);if(n===`vertical`||!_p(e))return{box:r,direction:n};let i=s(e,`vertical`);return c(i)?{box:r,direction:`ambiguous`,verticalBox:i}:{box:r,direction:`horizontal`}}).filter(({box:e})=>c(e))}function Ep(e){let t=vp(e);return e.map((e,n)=>({box:e,direction:t[n]??`horizontal`}))}function Dp(e,t,n,r,i,a,o,s,c){let l=[];return e.iterate(t=>{try{let n=e.getRect(t);n.width*n.height>o&&l.push(n)}finally{t.delete()}}),Tp(l,t,n,s,c,e=>wp(e,r,i,a))}function Op(e,t,n,r,i,a,o,s){let c=e.map(({bbox:e})=>({x:e.x0,y:e.y0,width:e.x1-e.x0,height:e.y1-e.y0})),l=1/r;return Tp(c,t,n,o,s,e=>{let t=Math.max(0,Math.round(e.x*l)),n=Math.max(0,Math.round(e.y*l)),r=Math.min(i,Math.round((e.x+e.width)*l)),o=Math.min(a,Math.round((e.y+e.height)*l));return{x:t,y:n,width:r-t,height:o-n}})}function kp(e,t){return{x:Math.round(e.x*t),y:Math.round(e.y*t),width:Math.max(1,Math.round(e.width*t)),height:Math.max(1,Math.round(e.height*t))}}function Ap(e,t){return e.direction===`ambiguous`?{...e,box:kp(e.box,t),verticalBox:kp(e.verticalBox,t)}:{...e,box:kp(e.box,t)}}var jp,Mp,Np,Pp,Fp=t((()=>{jp=1.5,Mp=.5,Np=3,Pp=4}));function Ip(e,t,n,r,i){let a=e.getContext(`2d`).getImageData(0,0,t,n).data,o=n*t,s=new Float32Array(Rp*o),c=r[0]??.485,l=r[1]??.456,u=r[2]??.406,d=i[0]??.229,f=i[1]??.224,p=i[2]??.225,m=1/(255*d),h=1/(255*f),g=1/(255*p),_=c/d,v=l/f,y=u/p,b=o,x=o*2;for(let e=0,t=0;e<o;e++,t+=4){let n=a[t],r=a[t+1],i=a[t+2];s[e]=n*m-_,s[b+e]=r*h-v,s[x+e]=i*g-y}return s}function Lp(e,t,n,r){let i=r(t,n),a=i.getContext(`2d`),o=a.createImageData(t,n),s=o.data,c=t*n;for(let t=0;t<c;t++){let n=e[t]||0,r=Math.round(n*255),i=t*4;s[i]=r,s[i+1]=r,s[i+2]=r,s[i+3]=255}return a.putImageData(o,0,0),i}var Rp,zp=t((()=>{Rp=3})),Bp,Vp=t((()=>{ap(),Fp(),zp(),Bp=class{options;debugging;session;platform;engine;lastDetectionCanvas=null;constructor(e,t,n={},r={},i=`opencv`){this.platform=e,this.session=t,this.options={...Yf,...n},this.debugging={...Jf,...r},this.engine=i===`opencv`&&!this.platform.imageProcessor?`canvas-native`:i}log(e){this.debugging.verbose&&console.log(`[DetectionService] ${e}`)}async run(e){return(await this.runLines(e)).map(({box:e})=>e)}async runLines(e){this.log(`Starting text detection process`);try{let t;t=this.platform.isCanvas(e)?e:this.engine===`opencv`&&this.platform.imageProcessor?await this.platform.imageProcessor.prepareCanvas(e):await this.platform.canvas.prepareCanvas(e);let n=await this.preprocessDetection(t),r=await this.runInference(n.tensor,n.width,n.height);if(!r)return console.error(`Text detection failed (output tensor is null)`),[];let i=xp(this.postprocessDetection(r,n)),a=i.map(({box:e})=>e);if(this.debugging.debug&&this.debugging.debugFolder&&this.lastDetectionCanvas)try{await this.debugDetectionCanvas(this.lastDetectionCanvas,n.width,n.height),await this.debugDetectedBoxes(t,a)}catch(e){this.log(`Debug dump failed: ${e instanceof Error?e.message:String(e)}`)}return this.log(`Detected ${a.length} text boxes in image`),i}catch(e){return console.error(`Error during text detection:`,e instanceof Error?e.message:String(e)),[]}}async preprocessDetection(e){let{width:t,height:n}=e,{width:r,height:i,ratio:a}=gp(t,n,hp(this.options.maxSideLength??`auto`,Math.max(t,n))),o=Math.ceil(r/32)*32,s=Math.ceil(i/32)*32,c=this.platform.createCanvas(o,s);c.getContext(`2d`).drawImage(e,0,0,t,n,0,0,r,i);let l=Ip(c,o,s,this.options.mean??[.485,.456,.406],this.options.stdDeviation??[.229,.224,.225]);return this.log(`Detection preprocessed: original(${t}x${n}), model_input(${o}x${s}), resize_ratio: ${a.toFixed(4)}, engine: ${this.engine}`),{tensor:l,width:o,height:s,resizeRatio:a,originalWidth:t,originalHeight:n}}async runInference(e,t,n){let r;try{this.log(`Running detection inference...`),r=new this.platform.ort.Tensor(`float32`,e,[1,3,n,t]);let i={x:r},a=(await this.session.run(i))[this.session.outputNames[0]||`sigmoid_0.tmp_0`];return this.log(`Detection inference complete!`),a?a.data:(console.error(`Output tensor ${this.session.outputNames[0]} not found in detection results`),null)}catch(e){throw console.error(`Error during model inference:`,e instanceof Error?e.message:String(e)),e}finally{r?.dispose()}}postprocessDetection(e,t,n=this.options.minimumAreaThreshold??50,r=this.options.paddingVertical||.4,i=this.options.paddingHorizontal||.6){this.log(`Post-processing detection results...`);let{width:a,height:o,resizeRatio:s,originalWidth:c,originalHeight:l}=t;if(this.engine===`opencv`&&this.platform.imageProcessor)return this.lastDetectionCanvas=this.debugging.debug&&this.debugging.debugFolder?Lp(e,a,o,this.platform.createCanvas.bind(this.platform)):null,this.postprocessWithOpenCV(e,a,o,s,c,l,n,r,i);let u=Lp(e,a,o,this.platform.createCanvas.bind(this.platform));return this.lastDetectionCanvas=u,this.postprocessWithCanvasNative(u,s,c,l,n,r,i)}postprocessWithOpenCV(e,t,n,r,i,a,o,s,c){let l=this.platform.imageProcessor,u=new l.cv.Mat(n,t,l.cv.CV_8UC1),d=u.data,f=t*n;for(let t=0;t<f;t++){let n=e[t]||0;d[t]=Math.round(Math.min(Math.max(n,0),1)*255)}let p=new l.ImageProcessor(u);try{let e=new l.Contours(p.toMat(),{mode:l.cv.RETR_LIST,method:l.cv.CHAIN_APPROX_SIMPLE});try{let l=Dp(e,t,n,r,i,a,o,s,c);return this.log(`Found ${l.length} potential text boxes (opencv)`),l}finally{e.destroy()}}finally{p.destroy()}}postprocessWithCanvasNative(e,t,n,r,i,a,o){let s=Op(this.platform.canvas.createProcessor(e).grayscale().threshold({thresh:0}).findRegions({foreground:`light`,minArea:i,thresh:0}),e.width,e.height,t,n,r,a,o);return this.log(`Found ${s.length} potential text boxes (canvas-native)`),s}async debugDetectionCanvas(e,t,n){let r=this.debugging.debugFolder??``;await this.platform.saveDebugImage(e,`detection-debug`,r),this.log(`Probability map visualized and saved to: ${r}`)}async debugDetectedBoxes(e,t){let n=this.platform.isCanvas(e)?e:await this.platform.canvas.prepareCanvas(e),r=this.platform.createCanvas(n.width,n.height),i=r.getContext(`2d`);i.drawImage(n,0,0);for(let e of t){let{x:t,y:n,width:r,height:a}=e;this.platform.canvas.getToolkit().drawLine({ctx:i,x:t,y:n,width:r,height:a})}let a=this.debugging.debugFolder??``;await this.platform.saveDebugImage(r,`boxes-debug`,a),this.log(`Boxes visualized and saved to: ${a}`)}}}));function Hp(e){return e.reason instanceof Error?e.reason:new DOMException(`The batch operation was aborted.`,`AbortError`)}function Up(e){if(Symbol.asyncIterator in e)return e[Symbol.asyncIterator]();let t=e[Symbol.iterator]();return{next:()=>Promise.resolve(t.next()),return:e=>Promise.resolve(t.return?.(e)??{done:!0,value:void 0})}}async function Wp(e,t,n,r){let{settle:i,signal:a}=t,o=Math.max(1,Math.floor(t.concurrency));if(a?.aborted)throw Hp(a);let s=0,c=0,l=!1,u=!1,d,f=Array.isArray(e)?e:null,p=f?null:Up(e),m=Promise.resolve(),h=async()=>{let e=m,t;m=new Promise(e=>{t=e}),await e;try{return await p.next()}finally{t()}},g=()=>{l=!0};a?.addEventListener(`abort`,g,{once:!0});let _=async()=>{for(;!l;){let e,a;if(f){if(s>=f.length)return;a=s++,e=f[a]}else{let t=await h();if(t.done||l)return;a=s++,e=t.value}try{let t=await n(e,a);if(l)return;r({index:a,status:`fulfilled`,value:t})}catch(e){if(i)r({index:a,status:`rejected`,reason:e});else{l=!0,u=!0,d=e;return}}finally{c++,t.onProgress?.(c,t.total)}}};try{await Promise.all(Array.from({length:o},()=>_()))}finally{a?.removeEventListener(`abort`,g),await p?.return?.()}if(a?.aborted)throw Hp(a);if(u)throw d}function Gp(){let e=[],t=null,n=!1,r=null,i=()=>{let e=t;t=null,e?.()};return{push(t){e.push(t),i()},close(){n=!0,i()},fail(e){r={error:e},n=!0,i()},async*drain(){for(;;){for(;e.length>0;)yield e.shift();if(r)throw r.error;if(n)return;await new Promise(e=>{t=e})}}}}function Kp(e,t){return typeof e==`number`&&e>0?Math.floor(e):(t??[]).some(e=>{let t=(typeof e==`string`?e:e.name).toLowerCase();return t!==`cpu`&&t!==`wasm`})?1:Xp}function qp(e,t,n){return{concurrency:Kp(t?.concurrency,n),settle:t?.settle??!1,signal:t?.signal,onProgress:t?.onProgress,total:Array.isArray(e)?e.length:void 0}}async function Jp(e,t,n,r){let i=[];return await Wp(e,qp(e,t,n),r,e=>{i[e.index]=e}),t?.settle?i:i.map(e=>e.status===`fulfilled`?e.value:void 0)}async function*Yp(e,t,n,r){let i=Gp(),a=(async()=>{try{await Wp(e,qp(e,t,n),r,e=>i.push(e)),i.close()}catch(e){i.fail(e)}})();yield*i.drain(),await a}var Xp,Zp=t((()=>{Xp=4}));async function Qp(e,t,n,r){let i=e.canvas.getToolkit(),a=[];for(let[o,s]of n.entries()){let n=i.crop({bbox:{x0:s.x,y0:s.y,x1:s.x+s.width,y1:s.y+s.height},canvas:t});if(r.saveCropsTo&&e.saveImage){let t=`crop_${String(o).padStart(3,`0`)}.png`;await e.saveImage(n,[r.saveCropsTo,t].join(e.pathSeparator))}r.crop&&a.push(await $p(n))}return a}async function $p(e){let t=e;if(typeof t.toBuffer==`function`){let e=t.toBuffer(`image/png`);return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}if(typeof t.convertToBlob==`function`)return(await t.convertToBlob({type:`image/png`})).arrayBuffer();if(typeof t.toBlob==`function`){let e=t.toBlob.bind(t);return(await new Promise((t,n)=>e(e=>e?t(e):n(/* @__PURE__ */ Error(`Canvas toBlob() returned null`)),`image/png`))).arrayBuffer()}throw Error(`Canvas cannot be encoded to a PNG buffer on this platform`)}async function em(e,t){let n=typeof t==`string`?await e.loadResource(t,t):t,r=dp(new TextDecoder(`utf-8`).decode(n));if(r.length===0)throw Error(`Custom character dictionary is empty or could not be loaded.`);return r}var tm=t((()=>{mp()}));function nm(e){return e.length===0?{text:``,results:[],confidence:0}:{text:e.map(e=>e.text).join(` `),results:e,confidence:e.reduce((e,t)=>e+t.confidence,0)/e.length}}function rm({text:e,box:t,confidence:n}){return{text:e,box:t,confidence:n}}function im(e){if(e.length===0)return{text:``,lines:[],confidence:0};let t=e.map(rm),n=(t,n)=>e[n]?.direction===`vertical`,r=t.filter(n).sort(Sp),i=[...am(t.filter((e,t)=>!n(e,t))),...r.map(e=>[e])],a=i.map(e=>e.map(e=>e.text).join(` `)).join(`
`),o=i.reduce((e,t)=>e+t.length,0),s=i.reduce((e,t)=>e+t.reduce((e,t)=>e+t.confidence,0),0);return{text:a,lines:i,confidence:o>0?s/o:0}}function am(e){let t=[],n=e[0];if(!n)return t;let r=[],i=n.box.y,a=n.box.height;for(let n of e){let{box:e}=n;Math.abs(e.y-i)<a/2?(r.push(n),a=(a*(r.length-1)+e.height)/r.length):(r.sort((e,t)=>e.box.x-t.box.x),t.push(r),r=[n],i=e.y,a=e.height)}return r.sort((e,t)=>e.box.x-t.box.x),t.push(r),t}function om(e){if(e.length===0)return[];let t=e.filter(e=>e.direction===`vertical`).map(e=>[e]),n=e.filter(e=>e.direction!==`vertical`);if(n.length===0)return t;let r=[...n].sort((e,t)=>e.box.y-t.box.y||e.box.x-t.box.x),i=[],a=r[0];if(!a)return[];let o=[a],s=a.box.height,c=a.box.height;for(let e=1;e<r.length;e++){let t=r[e],n=r[e-1];t&&n&&(Math.abs(t.box.y-n.box.y)<=c*.5?(o.push(t),s+=t.box.height,c=s/o.length):(o.sort((e,t)=>e.box.x-t.box.x),i.push(o),o=[t],s=t.box.height,c=t.box.height))}return o.length>0&&(o.sort((e,t)=>e.box.x-t.box.x),i.push(o)),[...i,...t]}function sm(e,t,n,r){let i=Math.min(...t.map(e=>e.box.x)),a=Math.min(...t.map(e=>e.box.y)),o=Math.max(...t.map(e=>e.box.x+e.box.width)),s=Math.max(...t.map(e=>e.box.y+e.box.height)),c={x:i,y:a,width:o-i,height:s-a},l=s-a,u=Math.max(1,Math.round(l*.4)),d=t.map(({box:e})=>Math.max(1,Math.round(e.width*Math.min(l/e.height,dm)))),f=d.reduce((e,t)=>e+t,0)+u*(t.length-1);if(f>fm){let e=fm/f;d=d.map(t=>Math.max(1,Math.round(t*e))),u=Math.max(1,Math.floor(u*e))}let p=d.reduce((e,t)=>e+t,0)+u*(t.length-1),m=n(p,l),h=m.getContext(`2d`);h.fillStyle=`white`,h.fillRect(0,0,p,l);let g=0,_=[];for(let n=0;n<t.length;n++){let i=t[n],a=d[n];if(!i||a===void 0)continue;let{box:o}=i,s=r.getToolkit().crop({bbox:{x0:o.x,y0:o.y,x1:o.x+o.width,y1:o.y+o.height},canvas:e});h.drawImage(s,0,0,o.width,o.height,g,0,a,l);let c=n<t.length-1?u:0;_.push(a+c),g+=a+c}return{mergedCanvas:m,mergedBox:c,cropWidths:_}}function cm(e,t,n){let r=[...e];if(t.length!==r.length||n.length===0)return lm(e,n);let i=n.reduce((e,t)=>e+t,0),a=n.map(()=>``),o=0,s=(n[0]??0)/i;for(let e=0;e<r.length;e++){let c=t[e]??0;for(;c>=s&&o<n.length-1;)o++,s+=(n[o]??0)/i;a[o]+=r[e]??``}return a}function lm(e,t){if(t.length===1)return[e];let n=t.reduce((e,t)=>e+t,0),r=[...e],i=r.length>0?n/r.length:0,a=[],o=0;for(let e=0;e<t.length;e++){if(e===t.length-1){a.push(r.slice(o).join(``));break}let n=Math.min(o+Math.round((t[e]??0)/i),r.length),s=n,c=!1;for(let e=0;e<=pm&&!c;e++)for(let t of[n-e,n+e]){let e=r[t];if(t>o&&t<r.length&&e!==void 0&&/\s/.test(e)){s=t,c=!0;break}}a.push(r.slice(o,s).join(``)),o=c?s+1:s}return a}function um(e,t,n,r){let i=[...e].sort((e,n)=>t(n)-t(e)),a=[],o=[];for(let e of i){let i=!1;for(let s=0;s<a.length;s++){let c=a[s],l=o[s];if(c!==void 0&&l!==void 0&&l+r*c.length+t(e)<=n){c.push(e),o[s]=l+t(e),i=!0;break}}i||(a.push([e]),o.push(t(e)))}return a}var dm,fm,pm,mm=t((()=>{Fp(),dm=4,fm=16384,pm=4}));function hm(e){if(!e)return`none`;let t=ym.get(e);return t===void 0&&(t=bm++,ym.set(e,t)),String(t)}function gm(e){return!!(e?.noCache||e?.dictionary||e?.strategy!==void 0||e?.minimumConfidence!==void 0||e?.spaceRecovery!==void 0||e?.rotateVerticalCrops!==void 0||e?.recBatchSize!==void 0)}var _m,vm,ym,bm,xm,Sm=t((()=>{_m=class{cache=/* @__PURE__ */ new Map;maxSize;constructor(e=10){this.maxSize=e}get(e){let t=this.cache.get(e);if(t!==void 0)return this.cache.delete(e),this.cache.set(e,t),t}set(e,t){if(this.cache.has(e))this.cache.delete(e);else if(this.cache.size>=this.maxSize){let e=this.cache.keys().next().value;e!==void 0&&this.cache.delete(e)}this.cache.set(e,t)}clear(){this.cache.clear()}static generateKey(e){let t=new Uint8Array(e);if(t.length===0)return`0_0`;let n=Math.min(t.length,vm),r=t.length-1,i=0;for(let e=0;e<n;e++){let a=n===1?0:Math.round(e*r/(n-1));i=(i<<5)-i+(t[a]??0),i&=i}return`${i}_${t.length}`}},vm=4096,ym=/* @__PURE__ */ new WeakMap,bm=1,xm=new _m}));async function Cm(e,t){if(!t.startsWith(`http`)&&!t.startsWith(`/`))throw Error(Em);return e.loadResource(t,t)}async function wm(e,t){if(typeof t==`string`)return Cm(e,t);if(t instanceof ArrayBuffer)return t;if(typeof t.toBuffer==`function`){let e=t.toBuffer(`image/png`);return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}let n=t,r=n.getContext(`2d`,{willReadFrequently:!0}).getImageData(0,0,n.width,n.height).data;return r.buffer.slice(r.byteOffset,r.byteOffset+r.byteLength)}async function Tm(e,t){return typeof t==`string`?e.canvas.prepareCanvas(await Cm(e,t)):t instanceof ArrayBuffer?e.canvas.prepareCanvas(t):t}var Em,Dm=t((()=>{Em=`Invalid image string format. Must be an HTTP URL, an absolute path, ArrayBuffer, or Canvas`}));function Om(e,t){return{...e.session,...e.sessions?.[t]}}function km(e){let t=Object.values(e.sessions??{}).flatMap(e=>e?.executionProviders??[]);return[...e.session?.executionProviders??[],...t]}function Am(e,t,n){let r=e.sessions?.[t];if(r?.executionProviders){let i={...e.sessions,[t]:{...r,executionProviders:n}};return{...e,sessions:i}}return{...e,session:{...e.session,executionProviders:n}}}function jm(e){return typeof e==`string`?e:e.name}async function Mm(e,t,n,r,i){let{onSessionFallback:a,...o}=n??{};try{return await e.InferenceSession.create(t,o)}catch(n){let s=(o.executionProviders??[]).map(jm);if(s.every(e=>Nm.has(e))||s.length===0)throw n;let c=s.find(e=>Nm.has(e))??(s.includes(`wasm`)?`wasm`:`cpu`),l=n instanceof Error?n.message:String(n);r(`executionProviders=${JSON.stringify(s)} failed (${l}); falling back to ["${c}"].`);let u={...o,executionProviders:[c]};i?.({...u,onSessionFallback:a});let d=await e.InferenceSession.create(t,u);return a?.(n),d}}var Nm,Pm=t((()=>{Nm=/* @__PURE__ */ new Set([`cpu`,`wasm`])}));function Fm(e,t,n){let{width:r,height:i}=Gm,a=r*i,o=new Float32Array(3*a),s=t.width-1,c=t.height-1;for(let l=0,u=0;l<i;l++)for(let i=0;i<r;i++,u++){let{x:r,y:d}=n(i,l),f=Math.floor(r),p=Math.floor(d),m=r-f,h=d-p,g=0,_=0,v=0;for(let n=0;n<4;n++){let r=f+(n&1),i=p+(n>>1);if(r<0||i<0||r>s||i>c)continue;let a=(n&1?m:1-m)*(n>>1?h:1-h),o=(i*t.width+r)*4;g+=a*e[o],_+=a*e[o+1],v+=a*e[o+2]}o[u]=g/255,o[a+u]=_/255,o[2*a+u]=v/255}return o}function Im(e,t){let n=t.width/Gm.width,r=t.height/Gm.height,i=(e,t)=>Math.min(t,Math.max(0,e));return Fm(e,t,(e,a)=>({x:i((e+.5)*n-.5,t.width-1),y:i((a+.5)*r-.5,t.height-1)}))}function Lm(e,t,n){let{columns:r,rows:i,x:a,y:o}=n,{width:s,height:c}=Gm;return Fm(e,t,(e,n)=>{let l=e*(r-1)/(s-1),u=n*(i-1)/(c-1),d=Math.min(r-2,Math.floor(l)),f=Math.min(i-2,Math.floor(u)),p=l-d,m=u-f,h=f*r+d,g=h+r,_=e=>(e[h]*(1-p)+e[h+1]*p)*(1-m)+(e[g]*(1-p)+e[g+1]*p)*m;return{x:_(a)*(t.width-1),y:_(o)*(t.height-1)}})}function Rm(e,t){let n=e.map((e,n)=>[...e,t[n]??0]);for(let e=0;e<3;e++){let t=e;for(let r=e+1;r<3;r++)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t++){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i++)n[t][i]-=r*n[e][i]}}return n.map((e,t)=>e[3]/e[t])}function zm(e){let{columns:t,rows:n}=e,r=t*n,i=t=>e.x[t]*2-1,a=t=>e.y[t]*2-1,o=e=>Math.abs(i(e))<=1&&Math.abs(a(e))<=1,s=0;for(let e=0;e<r;e++)o(e)&&s++;let c=[[qm,0,0],[0,qm,0],[0,0,qm]],l=[0,0,0],u=[0,0,0];for(let e=0,r=0;e<n;e++)for(let d=0;d<t;d++,r++){if(s>=3&&!o(r))continue;let f=[i(r),a(r),1],p=[-1+2*d/(t-1),-1+2*e/(n-1)];for(let e=0;e<3;e++){for(let t=0;t<3;t++)c[e][t]+=f[e]*f[t];l[e]+=f[e]*p[0],u[e]+=f[e]*p[1]}}let d=Rm(c,l),f=Rm(c,u),p=1/0,m=1/0,h=-1/0,g=-1/0;for(let e=0;e<r;e++){let t=d[0]*i(e)+d[1]*a(e)+d[2],n=f[0]*i(e)+f[1]*a(e)+f[2];p=Math.min(p,t),h=Math.max(h,t),m=Math.min(m,n),g=Math.max(g,n)}let _=2/(h-p+qm),v=2/(g-m+qm),y=_*(1-2*Km)*d[0],b=_*(1-2*Km)*d[1],x=_*(1-2*Km)*d[2]-_*p-1,S=v*(1-2*Km)*f[0],C=v*(1-2*Km)*f[1],w=v*(1-2*Km)*f[2]-v*m-1,T=y*C-b*S;return[C/T,-b/T,(b*w-x*C)/T,-S/T,y/T,(x*S-y*w)/T]}function Bm(e,t=2,n=2){let r=new Float32Array(t*n),i=new Float32Array(t*n);for(let a=0,o=0;a<n;a++)for(let s=0;s<t;s++,o++){let c=-1+2*s/(t-1),l=-1+2*a/(n-1);r[o]=(e[0]*c+e[1]*l+e[2]+1)/2,i[o]=(e[3]*c+e[4]*l+e[5]+1)/2}return{columns:t,rows:n,x:r,y:i}}function Vm(e,t){let n=new Float32Array(e.x.length),r=new Float32Array(e.y.length);for(let i=0;i<e.x.length;i++){let a=e.x[i]*2-1,o=e.y[i]*2-1;n[i]=(t[0]*a+t[1]*o+t[2]+1)/2,r[i]=(t[3]*a+t[4]*o+t[5]+1)/2}return{columns:e.columns,rows:e.rows,x:n,y:r}}function Hm(e,t){if(t<=1)return 0;let n=2*(t-1),r=(e%n+n)%n;return r>=t?n-r:r}function Um(e,t){let{columns:n,rows:r}=e,i=t.x.length,a=new Float32Array(i),o=new Float32Array(i);for(let s=0;s<i;s++){let i=t.x[s]*(n-1),c=t.y[s]*(r-1),l=Math.floor(i),u=Math.floor(c),d=i-l,f=c-u,p=Hm(l,n),m=Hm(l+1,n),h=Hm(u,r)*n,g=Hm(u+1,r)*n,_=e=>e[h+p]*(1-d)*(1-f)+e[h+m]*d*(1-f)+e[g+p]*(1-d)*f+e[g+m]*d*f;a[s]=_(e.x),o[s]=_(e.y)}return{columns:t.columns,rows:t.rows,x:a,y:o}}function Wm(e){return e.x.every(Number.isFinite)&&e.y.every(Number.isFinite)}var Gm,Km,qm,Jm=t((()=>{Gm={width:488,height:712},Km=.03,qm=1e-8}));function Ym(e,t){let[n,r,i,a]=t;if(t.length!==4||n!==1||r!==2||i===void 0||a===void 0||i<2||a<2)throw Error(`Unwarping model returned shape [${t.join(`, `)}], expected [1, 2, rows, columns]. The model must output the deformation grid, not a corrected image.`);let o=i*a,s=new Float32Array(o),c=new Float32Array(o);for(let t=0;t<o;t++)s[t]=(e[t]+1)/2,c[t]=(e[o+t]+1)/2;return{columns:a,rows:i,x:s,y:c}}function Xm(e,t,n){let{columns:r,rows:i,x:a,y:o}=e,s=t*(r-1),c=n*(i-1),l=Math.min(r-2,Math.max(0,Math.floor(s))),u=Math.min(i-2,Math.max(0,Math.floor(c))),d=s-l,f=c-u,p=u*r+l,m=p+r,h=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[m]*(1-d)+e[m+1]*d)*f;return{x:h(a),y:h(o)}}function Zm(e,t){let{columns:n,rows:r,x:i,y:a}=e,o=t.width-1,s=t.height-1,c=new Float64Array(r);for(let e=0;e<r;e++){let t=0;for(let r=1;r<n;r++){let c=e*n+r;t+=Math.hypot((i[c]-i[c-1])*o,(a[c]-a[c-1])*s)}c[e]=t}let l=new Float64Array(n);for(let e=0;e<n;e++){let t=0;for(let c=1;c<r;c++){let r=c*n+e;t+=Math.hypot((i[r]-i[r-n])*o,(a[r]-a[r-n])*s)}l[e]=t}return{width:Math.max(1,Math.round(rh(c))+1),height:Math.max(1,Math.round(rh(l))+1)}}function Qm(e){return th(e)?`folded`:nh(e)>ih?`out-of-frame`:null}function $m(e,t){let{columns:n,rows:r,x:i,y:a}=e,o=t.width-1,s=t.height-1,c=0,l=0;for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t;if(t>0){let e=Math.atan2((a[r]-a[r-1])*s,(i[r]-i[r-1])*o);c+=e*e,l++}if(e>0){let e=Math.atan2((i[r]-i[r-n])*o,(a[r]-a[r-n])*s);c+=e*e,l++}}return Math.sqrt(c/l)*180/Math.PI}function eh(e,t){let n=t.x.length,r=new Float32Array(n),i=new Float32Array(n);for(let a=0;a<n;a++){let n=Xm(e,t.x[a],t.y[a]);r[a]=n.x,i[a]=n.y}return{columns:t.columns,rows:t.rows,x:r,y:i}}function th(e){let{columns:t,rows:n,x:r,y:i}=e,a=(e,t,n)=>(r[t]-r[e])*(i[n]-i[e])-(i[t]-i[e])*(r[n]-r[e]);for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n,i=r+1,o=r+t,s=o+1;if(a(r,i,o)<=0||a(s,o,i)<=0)return!0}return!1}function nh(e){let{x:t,y:n}=e,r=-.02,i=1.02,a=0;for(let e=0;e<t.length;e++)(t[e]<r||t[e]>i||n[e]<r||n[e]>i)&&a++;return a/t.length}function rh(e){let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}var ih,ah=t((()=>{ih=.2}));function oh({flatLimitDegrees:e}={}){if(e!==void 0&&(!Number.isFinite(e)||e<0))throw Error(`unwarping.flatLimitDegrees must be a number of 0 or more, got ${e}.`)}function sh(e,t,n){let r=t.width-1,i=t.height-1,a=[],o=[],s=[];for(let c=0;c<n.x.length;c++){let l=Math.round(n.x[c]*r),u=Math.round(n.y[c]*i);if(l<0||u<0||l>r||u>i)continue;let d=(u*t.width+l)*4;a.push(e[d]),o.push(e[d+1]),s.push(e[d+2])}if(a.length===0)return[255,255,255];let c=e=>e.sort((e,t)=>e-t)[e.length>>1];return[c(a),c(o),c(s)]}function ch(e,t,n,r,i){let{columns:a,rows:o,x:s,y:c}=n,{width:l,height:u}=t,{width:d,height:f}=r,p=new Uint8ClampedArray(d*f*4),m=new Uint32Array(p.buffer);p[0]=i[0],p[1]=i[1],p[2]=i[2],p[3]=255;let h=m[0],g=l-1,_=u-1,v=l*4,y=new Float64Array(a),b=new Float64Array(a),x=new Int32Array(a),S=d>1?(a-1)/(d-1):0;for(let e=1;e<a;e++)x[e]=e===a-1||S===0?d:Math.min(d,Math.ceil(e/S-1e-9));let C=f>1?(o-1)/(f-1):0;for(let t=0;t<f;t++){let n=t*C,r=Math.min(o-2,Math.floor(n)),i=n-r,l=r*a,u=l+a;for(let e=0;e<a;e++)y[e]=(s[l+e]*(1-i)+s[u+e]*i)*g,b[e]=(c[l+e]*(1-i)+c[u+e]*i)*_;let f=t*d;for(let t=0;t<a-1;t++){let n=x[t],r=x[t+1];if(n>=r)continue;let i=(y[t+1]-y[t])*S,a=(b[t+1]-b[t])*S,o=n*S-t,s=y[t]+(y[t+1]-y[t])*o,c=b[t]+(b[t+1]-b[t])*o;for(let t=n;t<r;t++,s+=i,c+=a){if(s<0||c<0||s>g||c>_){m[f+t]=h;continue}let n=s|0,r=c|0,i=s-n,a=c-r,o=r*v+n*4,l=n<g?o+4:o,u=r<_?o+v:o,d=n<g?u+4:u,y=(1-i)*(1-a),b=i*(1-a),x=(1-i)*a,S=i*a,C=(f+t)*4;p[C]=e[o]*y+e[l]*b+e[u]*x+e[d]*S,p[C+1]=e[o+1]*y+e[l+1]*b+e[u+1]*x+e[d+1]*S,p[C+2]=e[o+2]*y+e[l+2]*b+e[u+2]*x+e[d+2]*S,p[C+3]=255}}}return p}function lh(e,t,n){let r=new Float32Array(uh*347456),i=(t-1)/487,a=(n-1)/711,o=t-1,s=n-1,c=1/255;for(let n=0,l=0;n<712;n++){let u=n*a,d=Math.min(s,Math.floor(u)),f=Math.min(s,d+1),p=u-d,m=d*t*4,h=f*t*4;for(let t=0;t<488;t++,l++){let n=t*i,a=Math.min(o,Math.floor(n)),s=Math.min(o,a+1),u=n-a,d=(1-u)*(1-p)*c,f=u*(1-p)*c,g=(1-u)*p*c,_=u*p*c,v=m+a*4,y=m+s*4,b=h+a*4,x=h+s*4;r[l]=e[v+2]*d+e[y+2]*f+e[b+2]*g+e[x+2]*_,r[347456+l]=e[v+1]*d+e[y+1]*f+e[b+1]*g+e[x+1]*_,r[694912+l]=e[v]*d+e[y]*f+e[b]*g+e[x]*_}}return r}var uh,dh=t((()=>{uh=3}));function fh(e,t,n){if(n===void 0)return t;let{width:r,height:i,ratio:a}=gp(t.width,t.height,n);if(a===1)return t;let o=e.createCanvas(r,i);return o.getContext(`2d`).drawImage(t,0,0,t.width,t.height,0,0,r,i),o}function ph(e,t,n){let r=e.createCanvas(n.width,n.height),i=r.getContext(`2d`),a=i.createImageData(n.width,n.height);return a.data.set(t),i.putImageData(a,0,0),r}async function mh(e,t,n){let r=t.inputNames[0],i=t.outputNames[0];if(r===void 0||i===void 0)throw Error(`Unwarping model declares no input or no output.`);let a=new e.ort.Tensor(`float32`,n,[1,3,712,488]);try{let e=(await t.run({[r]:a}))[i];if(!e||!(e.data instanceof Float32Array))throw Error(`Unwarping model output "${i}" is missing or not float32.`);let n=Ym(e.data,e.dims);return e.dispose(),n}finally{a.dispose()}}var hh=t((()=>{Fp(),ah(),dh()})),gh,_h,vh,yh,bh,xh,Sh,Ch=t((()=>{ap(),ah(),dh(),hh(),gh=class{grid;page;source;constructor(e,t,n){this.grid=e,this.page=t,this.source=n}pointToSource(e,t){let n=this.page.width>1?e/(this.page.width-1):0,r=this.page.height>1?t/(this.page.height-1):0,i=Xm(this.grid,n,r);return{x:i.x*(this.source.width-1),y:i.y*(this.source.height-1)}}itemsToSource(e){return e.map(e=>({...e,box:this.boxToSource(e.box)}))}boxToSource(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of Sh){let s=this.pointToSource(e.x+e.width*a,e.y+e.height*o);s.x<t&&(t=s.x),s.x>r&&(r=s.x),s.y<n&&(n=s.y),s.y>i&&(i=s.y)}let a=Math.max(0,Math.floor(t+bh)),o=Math.max(0,Math.floor(n+bh));return{x:a,y:o,width:Math.max(0,Math.min(this.source.width,Math.ceil(r-bh))-a),height:Math.max(0,Math.min(this.source.height,Math.ceil(i-bh))-o)}}},_h=class{platform;session;debugging;flatLimit;skipLandscape;constructor(e,t,n={},r={}){this.platform=e,this.session=t,this.debugging={...Jf,...n},oh(r);let{flatLimitDegrees:i=vh,skipLandscape:a=!1}=r;this.flatLimit=i,this.skipLandscape=a}log(e){this.debugging.verbose&&console.log(`[UnwarpingService] ${e}`)}async run(e,t){let n={width:e.width,height:e.height};if(this.skipLandscape&&n.width>n.height)return this.skipped(e,`landscape`,null);let r=fh(this.platform,e,t),i={width:r.width,height:r.height},a=r.getContext(`2d`).getImageData(0,0,r.width,r.height).data,o=await mh(this.platform,this.session,lh(a,i.width,i.height)),s=$m(o,i),c=Qm(o);if(c)return this.skipped(e,c,s);if(s<this.flatLimit)return this.skipped(e,`flat`,s);let l=sh(a,i,o),u=ch(a,i,o,xh,l),d=await mh(this.platform,this.session,lh(u,xh.width,xh.height)),f=$m(d,Zm(o,i));if(this.log(`Distortion ${s.toFixed(2)} deg, ${f.toFixed(2)} deg after one step`),f>yh*s)return this.skipped(e,`no-gain`,s);let p=eh(o,d),m=Qm(p)===null?p:o,h=Zm(m,i),g=ch(a,i,m,h,l),_=ph(this.platform,g,h);if(this.log(`Unwarped ${n.width}x${n.height} photo to ${h.width}x${h.height} page`),this.debugging.debug&&this.debugging.debugFolder)try{await this.platform.saveDebugImage(_,`unwarped-debug`,this.debugging.debugFolder)}catch(e){this.log(`Debug dump failed: ${e instanceof Error?e.message:String(e)}`)}return{status:`unwarped`,canvas:_,mapping:new gh(m,h,n),distortion:s}}async release(){await this.session.release()}skipped(e,t,n){return this.log(`Skipped: ${t}`),{status:`skipped`,reason:t,canvas:e,distortion:n}}},vh=1,yh=.95,bh=.001,xh={width:488,height:712},Sh=[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]]}));function wh(e,t,n){return{status:`skipped`,reason:t,canvas:e,distortion:n}}var Th,Eh,Dh=t((()=>{Jm(),ah(),hh(),Ch(),Th=class{platform;sessions;flatLimit;skipLandscape;constructor(e,t,n={}){this.platform=e,this.sessions=t,oh(n);let{flatLimitDegrees:r=Eh,skipLandscape:i=!1}=n;this.flatLimit=r,this.skipLandscape=i}async run(e,t){let n={width:e.width,height:e.height};if(this.skipLandscape&&n.width>n.height)return wh(e,`landscape`,null);let r=fh(this.platform,e,t),i={width:r.width,height:r.height},a=r.getContext(`2d`).getImageData(0,0,i.width,i.height).data,{lnet:o,cnet:s,fnet:c}=this.sessions,l=zm(await mh(this.platform,o,Im(a,i)));if(!l.every(Number.isFinite))return wh(e,`out-of-frame`,null);let u=await mh(this.platform,s,Lm(a,i,Bm(l))),d=$m(u,Gm);if(!Number.isFinite(d))return wh(e,`out-of-frame`,null);if(d<this.flatLimit)return wh(e,`flat`,d);let f=Vm(u,l),p=Um(f,await mh(this.platform,c,Lm(a,i,f)));if(!Wm(p))return wh(e,`out-of-frame`,d);let m=Qm(p);if(m)return wh(e,m,d);let h=ch(a,i,p,i,sh(a,i,p));return{status:`unwarped`,canvas:ph(this.platform,h,i),mapping:new gh(p,i,n),distortion:d}}async release(){let{lnet:e,cnet:t,fnet:n}=this.sessions;await Promise.all([e.release(),t.release(),n.release()])}},Eh=2}));async function Oh(e,t,n,r){let{unwarping:i={},model:a={},debugging:o}=t,s=async(e,t)=>r(new Uint8Array(await n(e,t)),`unwarping`);if(i.method!==`arbdr`){let t=await s(a.unwarping,cf);return new _h(e,t,o,i)}if(a.unwarping!==void 0)throw Error(`model.unwarping is the UVDoc file. With unwarping.method "arbdr", set model.arbdrLnet, model.arbdrCnet and model.arbdrFnet.`);let c=[];try{let t=await s(a.arbdrLnet,lf.lnet);c.push(t);let n=await s(a.arbdrCnet,lf.cnet);c.push(n);let r=await s(a.arbdrFnet,lf.fnet);return c.push(r),new Th(e,{lnet:t,cnet:n,fnet:r},i)}catch(e){for(let e of c)await e.release();throw e}}var kh=t((()=>{qf(),Dh(),Ch()}));function Ah(e){return e.text?.enabled!==!1}function jh(e){if(e.document?.enabled&&!Ah(e))throw Error("The document pipeline reads text, so it cannot run with `text: { enabled: false }`.")}function Mh(e){if(!Ah(e))throw Error("Text detection and recognition are off on this service. Construct it without `text: { enabled: false }`.")}function Nh(e){return e}var Ph,Fh=t((()=>{ap(),mp(),Vp(),Zp(),tm(),mm(),Sm(),Dm(),Pm(),kh(),Ph=class{options=ip;detectionSession=null;recognitionSession=null;detector=null;recognitor=null;unwarper=null;platform;constructor(e,t){this.platform=e,this.options=op({},ip,t),this.options.session=this.options.session||ip.session,oh(this.options.unwarping),jh(this.options)}textEnabled(){return Ah(this.options)}log(e){this.options.debugging?.verbose&&console.log(`[PaddleOcrService:Base] ${e}`)}openSession(e,t,n,r){return Mm(e,t,Om(this.options,n),r,e=>{let{session:t,sessions:r}=Am(this.options,n,e.executionProviders);this.options.session=t,this.options.sessions=r})}isInitialized(){return(!this.textEnabled()||this.detectionSession!==null&&this.recognitionSession!==null)&&(!this.options.unwarping?.enabled||this.unwarper!==null)}async destroy(){await this.detectionSession?.release(),await this.recognitionSession?.release(),await this.unwarper?.release(),this.detectionSession=null,this.recognitionSession=null,this.detector=null,this.recognitor=null,this.unwarper=null}async initializeUnwarping(e,t){this.options.unwarping?.enabled&&(this.unwarper=await Oh(this.platform,this.options,e,t),this.log(`Unwarping model ${this.options.unwarping.method??`uvdoc`} loaded`))}async unwarp(e){return this.requireUnwarper().run(await Tm(this.platform,e))}requireUnwarper(){if(!this.unwarper)throw Error("Unwarping is not available on this service. Construct it with `unwarping: { enabled: true }` and call initialize().");return this.unwarper}async runUnwarping(e,t){return this.wantsUnwarping(t)?this.requireUnwarper().run(e,this.options.recognition?.maxCropSourceSideLength):null}wantsUnwarping(e){return e??this.options.unwarping?.enabled??!1}cacheKeyFor(e,t){return[_m.generateKey(e),hm(this.detectionSession),hm(this.recognitionSession),hm(this.options.recognition?.charactersDictionary),t?hm(this.unwarper):`plain`].join(`|`)}async recognize(e,t){Mh(this.options),this.detector&&this.recognitor||await this.initSessions();try{let n=await wm(this.platform,e),r=this.cacheKeyFor(n,this.wantsUnwarping(t?.unwarp));if(!gm(t)){let e=xm.get(r);if(e)return this.log(`Using cached OCR result`),t?.flatten?{text:e.text,results:e.lines.flat(),confidence:e.confidence}:e}let i=typeof e==`string`||e instanceof ArrayBuffer?await this.platform.canvas.prepareCanvas(n):e,a=await this.runUnwarping(i,t?.unwarp),o=a?a.canvas:i,s=await this.detector.runLines(o);if(s.length===0)return t?.flatten?{text:``,results:[],confidence:0}:{text:``,lines:[],confidence:0};let c=t?.dictionary?await em(this.platform,t.dictionary):this.options.recognition?.charactersDictionary,l=t?.strategy??this.options.recognition?.strategy??`per-line`,u=await this.recognitor.runLines(o,s,c,l,t),d=a?.status===`unwarped`?a.mapping:null,f=im(u),p=e=>d?d.itemsToSource(e):e,m={...f,lines:f.lines.map(p)};if(gm(t)||xm.set(r,m),!t?.flatten)return m;let h=nm(u.map(rm));return{...h,results:p(h.results)}}catch(e){if(this.options.debugging?.verbose){let t=e instanceof Error?e:Error(String(e));console.error(`recognize: error`,t.message,t.stack)}throw e}}async recognizeBoxes(e,t){Mh(this.options),this.recognitor||await this.initSessions();let n=await Tm(this.platform,e);return this.recognitor.readBoxes(n,t,this.options.recognition?.charactersDictionary)}async detect(e,t){Mh(this.options),this.detector||await this.initSessions();let{crop:n,saveCropsTo:r,unwarp:i,...a}=t??{},o=Object.keys(a).length>0?new Bp(this.platform,this.detectionSession,{...this.options.detection,...a},this.options.debugging,this.options.processing?.engine??`opencv`):Nh(this.detector),s=await Tm(this.platform,e),c=await this.runUnwarping(s,i),l=c?c.canvas:s,u=c?.status===`unwarped`?c.mapping:null,d=(await o.run(l)).filter(e=>e.width>0&&e.height>0),f=u?d.map(e=>u.boxToSource(e)):d;if(!n&&!r)return{boxes:f};let p=await Qp(this.platform,l,d,{crop:n,saveCropsTo:r});return n?{boxes:f,crops:p}:{boxes:f}}async batchRecognize(e,t){return Jp(e,t,km(this.options),e=>this.recognize(e,t))}async*batchRecognizeStream(e,t){yield*Yp(e,t,km(this.options),e=>this.recognize(e,t))}}}));function Ih(e,t){return t<=0?e:e.filter(e=>{let n=zh.test(e.text)?t:Math.min(Lh,t+Rh);return e.confidence>=n})}var Lh,Rh,zh,Bh=t((()=>{Lh=1,Rh=.3,zh=/[\p{L}\p{N}]/u}));function Vh(e,t,n,r,i){let a=e.createCanvas(r,i);return a.getContext(`2d`).drawImage(t,n.x,n.y,n.width,n.height,0,0,r,i),a}function Hh(e,t,n,r,i,a=0){let{width:o,height:s}=e,c=e.getContext(`2d`).getImageData(0,0,o,s).data,l=r*i,u=a*3*l;for(let e=0;e<3;e++){let i=t.order===`rgb`?e:2-e,a=1/(255*t.std[e]),d=t.mean[e]/t.std[e];for(let t=0;t<s;t++){let s=u+e*l+t*r,f=t*o*4+i;for(let e=0;e<o;e++,s++,f+=4)n[s]=c[f]*a-d}}}function Uh(e,t,n){let r=t===void 0?void 0:e[t];if(!r||!(r.data instanceof Float32Array))throw Error(`${n} model output "${t}" is missing or not float32.`);let i={data:Float32Array.from(r.data),dims:[...r.dims]};return r.dispose(),i}async function Wh(e,t,n,r,i){let a=t.inputNames[0];if(a===void 0)throw Error(`${i} model declares no input.`);let o=new e.ort.Tensor(`float32`,n,r);try{return await t.run({[a]:o})}finally{o.dispose()}}var Gh,Kh,qh=t((()=>{Gh=[.485,.456,.406],Kh=[.229,.224,.225]}));function Jh(e,t){return Zh[(e+t)/90%4]}function Yh(e,t,n){if(n===0)return t;let{width:r,height:i}=t,a=n===180?e.createCanvas(r,i):e.createCanvas(i,r),o=a.getContext(`2d`);return n===90?o.translate(0,r):n===180?o.translate(r,i):o.translate(i,0),o.rotate(-n*Math.PI/180),o.drawImage(t,0,0),a}function Xh(e,t,n){switch(t){case 0:return e;case 90:return{x:n.width-(e.y+e.height),y:e.x,width:e.height,height:e.width};case 180:return{x:n.width-(e.x+e.width),y:n.height-(e.y+e.height),width:e.width,height:e.height};case 270:return{x:e.y,y:n.height-(e.x+e.width),width:e.height,height:e.width}}}var Zh,Qh=t((()=>{Zh=[0,90,180,270]})),$h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg=t((()=>{qh(),Qh(),$h=class{platform;session;constructor(e,t){this.platform=e,this.session=t}async classify(e){let t=Math.min(e.width,e.height)*rg/ng,n={x:(e.width-t)/2,y:(e.height-t)/2,width:t,height:t},r=Vh(this.platform,e,n,rg,rg),i=new Float32Array(3*rg*rg);Hh(r,tg,i,rg,rg);let a=Uh(await Wh(this.platform,this.session,i,[1,3,rg,rg],`Page orientation`),this.session.outputNames[0],`Page orientation`).data;if(a.length!==Zh.length)throw Error(`Page orientation model returned ${a.length} scores, expected 4.`);let o=0;for(let e=1;e<a.length;e++)a[e]>a[o]&&(o=e);return{turn:Zh[o],score:a[o]}}},eg=class{platform;session;constructor(e,t){this.platform=e,this.session=t}async alternates(e){let t=[];for(let n=0;n<e.length;n+=og){let r=e.slice(n,n+og),i=await this.scoreBatch(r);r.forEach((e,n)=>{let r=i[n*2+sg]>=cg;t.push(r?Yh(this.platform,e,180):null)})}return t}async scoreBatch(e){let t=new Float32Array(e.length*3*ig*ag);e.forEach((e,n)=>{let r={x:0,y:0,width:e.width,height:e.height};Hh(Vh(this.platform,e,r,ig,ag),tg,t,ig,ag,n)});let n=Uh(await Wh(this.platform,this.session,t,[e.length,3,ag,ig],`Text line orientation`),this.session.outputNames[0],`Text line orientation`).data;if(n.length!==e.length*2)throw Error(`Text line orientation model returned ${n.length} scores for ${e.length} lines.`);return n}},tg={order:`rgb`,mean:Gh,std:Kh},ng=256,rg=224,ig=160,ag=80,og=16,sg=1,cg=.5}));function ug(e){return e.normalize(`NFKC`).replace(vg,`-`).replace(yg,`'`).replace(bg,`"`).replace(xg,`·`).replace(_g,``)}function dg(e,t){if(t.confidence<mg)return null;let n=ug(t.text),r=ug(e.before),i=ug(e.after);if(!n.startsWith(r)||!n.endsWith(i))return null;let a=n.length-r.length-i.length;return a>=1&&a<=gg?n.slice(r.length,r.length+a):null}function fg(e,t){let n=/* @__PURE__ */ new Map,r=0;for(let i of e.examples){let e=t.get(i),a=e?dg(i,e):null;a!==null&&(r++,n.set(a,(n.get(a)??0)+1))}for(let[t,i]of n){if(i<hg||i<=r/2)continue;let n=Cg.get(t)?.includes(e.text)??!1;return Sg.test(t)&&t!==ug(e.text)&&!n?t:null}return null}function pg(e,t){let n=/* @__PURE__ */ new Map;for(let[{text:e,uses:r},i]of t)for(let{word:t,index:a}of r)n.set(t,[...n.get(t)??[],{index:a,from:e,to:i}]);return e.map(e=>{let{text:t}=e;for(let{index:r,from:i,to:a}of(n.get(e)??[]).sort((e,t)=>t.index-e.index))t=t.slice(0,r)+a+t.slice(r+i.length);return t===e.text?e:{...e,text:t}})}var mg,hg,gg,_g,vg,yg,bg,xg,Sg,Cg,wg=t((()=>{mg=.9,hg=2,gg=3,_g=/\s+/gu,vg=/[\u00AD\u207B\u2010-\u2015\u2212]/gu,yg=/[`\u00B4\u02B9\u2018\u2019\u2032]/gu,bg=/[\u201C\u201D\u2033]/gu,xg=/[\u2022\u2219\u22C5]/gu,Sg=/^[\p{Sm}\p{So}]$/u,Cg=/* @__PURE__ */ new Map([[`|`,`1!/`],[`∣`,`1`],[`+`,`†‡`],[`<`,`(‹⟨〈`],[`>`,`)›⟩〉`],[`~`,`-–—`],[`=`,`-–—`],[`°`,`0`],[`○`,`0`],[`◯`,`0`],[`□`,`0`],[`●`,`.·•`],[`∃`,`3`],[`∞`,`8`]])}));function Tg(e,t){let n=Math.min(e.x+e.width,t.x+t.width)-Math.max(e.x,t.x),r=Math.min(e.y+e.height,t.y+t.height)-Math.max(e.y,t.y);return n>0&&r>0?n*r:0}function Eg(e,t){let n=e.width*e.height;return n>0?Tg(e,t)/n:0}function Dg(e,t){let n=Tg(e,t);return n===0?0:n/(e.width*e.height+t.width*t.height-n)}function Og(e,t){let n=t.x+t.width/2,r=t.y+t.height/2;return n>=e.x&&n<=e.x+e.width&&r>=e.y&&r<=e.y+e.height}function kg(e){let t=Math.min(...e.map(e=>e.x)),n=Math.min(...e.map(e=>e.y));return{x:t,y:n,width:Math.max(...e.map(e=>e.x+e.width))-t,height:Math.max(...e.map(e=>e.y+e.height))-n}}function Ag(e,t){let n=Math.max(0,Math.floor(e.x)),r=Math.max(0,Math.floor(e.y)),i=Math.min(t.width,Math.ceil(e.x+e.width))-n,a=Math.min(t.height,Math.ceil(e.y+e.height))-r;return i>0&&a>0?{x:n,y:r,width:i,height:a}:null}function jg({before:e,after:t},n){return(zg.test(e)||Bg.test(t)?Hg:Vg).test(n)}function Mg(e,t){let{before:n,after:r,missing:i}=e,a=t.text.replace(Rg,``);if(t.confidence<Fg||!a.startsWith(n)||!a.endsWith(r))return null;let o=a.length-n.length-r.length;if(o<1||o>i*Ig)return null;let s=a.slice(n.length,n.length+o);return jg(e,s)?{text:s,confidence:t.confidence}:null}function Ng(e){if(e.length===1)return{kind:`single`};for(let{text:t}of e){let n=e.filter(e=>e.text===t);if(n.length>=Lg&&n.length>e.length/2)return{kind:`agreed`,fill:{text:t,confidence:Math.min(...n.map(e=>e.confidence))}}}return{kind:`disputed`}}function Pg(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map;for(let[r,i]of e){let e=i&&Mg(r,i);e&&(t.set(r,e),r.glyph!==null&&n.set(r.glyph,[...n.get(r.glyph)??[],e]))}let r=new Map([...n].map(([e,t])=>[e,Ng(t)])),i=/* @__PURE__ */ new Map;for(let n of e.keys()){let e=n.glyph===null?void 0:r.get(n.glyph);if(e?.kind===`disputed`)continue;let a=e?.kind===`agreed`?e.fill:t.get(n);if(!a||!jg(n,a.text))continue;let o=n.before+a.text+n.after;i.set(n,{text:o,box:n.box,confidence:a.confidence})}return i}var Fg,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug=t((()=>{Fg=.9,Ig=3,Lg=2,Rg=/\s+/gu,zg=/\p{N}$/u,Bg=/^\p{N}/u,Vg=/^\p{L}+$/u,Hg=/^[^\p{L}\p{N}]+$/u}));async function Wg(e,t,n){if(e.length===0)return/* @__PURE__ */ new Map;let r=await n(e.map(e=>e.box));return new Map(e.map(e=>[e,r.find(n=>Dg(n.box,e.box)>t)]))}async function Gg(e,{incompleteWords:t=[],doubtfulCharacters:n=[]},r){let i=Pg(await Wg(t,Kg,r)),a=new Set([...i.keys()].flatMap(e=>e.pieces)),o=await Wg(n.flatMap(e=>e.examples),qg,r),s=/* @__PURE__ */ new Map;for(let e of n){let t=fg(e,o);t!==null&&s.set(e,t)}return[...pg(e.filter(e=>!a.has(e)),s),...i.values()]}var Kg,qg,Jg=t((()=>{wg(),Ug(),Kg=.5,qg=.9}));function Yg(e){return[...e.normalize(`NFKC`).toLowerCase()].filter(e=>a_.test(e))}function Xg(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2==1?t[n]:(t[n-1]+t[n])/2}function Zg(e,t,n){let r=new Set(n.flatMap(Yg)),i=[];for(let n of[...e].sort((e,t)=>e.y-t.y)){let e=Yg(t.filter(e=>Og(n,e.box)).sort((e,t)=>e.box.x-t.box.x).map(e=>e.text).join(``)),a=e.filter(e=>r.has(e)).length/e.length;e.length>=e_&&a>=n_&&i.push({box:n,characters:e})}if(i.length<=$g)return i;let a=(i.length-1)/7;return Array.from({length:$g},(e,t)=>i[Math.round(t*a)])}function Qg(e,t){let n=[];for(let{box:r,characters:i}of e){let e=t.find(e=>Dg(e.box,r)>i_);if(!e||e.confidence<t_)continue;let a=Yg(e.text),o=Math.max(a.length,i.length),s=sp(a.join(``),i.join(``));n.push(1-s/o)}return n.length===0||Xg(n)>=r_}var $g,e_,t_,n_,r_,i_,a_,o_=t((()=>{mp(),$g=8,e_=6,t_=.9,n_=.9,r_=.5,i_=.5,a_=/[\p{L}\p{M}\p{N}]/u}));function s_(e){return/\p{L}/u.test(e)?0:/\p{N}/u.test(e)?1:2}function c_(e,t){if(e.length<4)return;let n=[];for(let e=1;e<t.length;e++)n.push((t[e]??0)-(t[e-1]??0));let r=[...n].sort((e,t)=>e-t),i=r[Math.floor(r.length/2)]??0;if(i<=0)return;let a=r.find(e=>e>0)??0;if(!(a<=0))for(let n=e.length-1;n>=1;n--){let r=t[n-1]??0,o=t[n]??0,s=s_(e[n]??``)===s_(e[n-1]??``)?g_:h_;o-r>i+s*a&&e[n]!==` `&&e[n-1]!==` `&&e[n]!==e[n-1]&&(e.splice(n,0,` `),t.splice(n,0,(r+o)/2))}}function l_(e,t){for(let n=e.length-1;n>=1;n--)e[n]===` `&&e[n-1]===` `&&(e.splice(n,1),t.splice(n,1));if(!v_.test(e.join(``)))for(let t=0;t<e.length;t++){let n=e[t]?.codePointAt(0)??0;n>=65281&&n<=65374?e[t]=String.fromCodePoint(n-__):n===12288&&(e[t]=` `)}}function u_(e,t,n,r,i=!1){let a=r.length,o=a-1,s=[],c=-1,l=0,u=0,d=[];for(let f=0;f<t;f++){let p=f*n,m=e[p],h=0;for(let t=1;t<n;t++){let n=e[p+t];n>m&&(m=n,h=t)}if(h===0||h===c)c=h;else{if(h>=0&&h<a){i&&h!==o&&(e[p+o]??0)>.001&&s[s.length-1]!==` `&&(s.push(` `),d.push((f+.5)/t));let n=r[h]??``;h===o?n!==`<unk>`&&(s.push(` `),l+=m,u++,d.push((f+.5)/t)):(s.push(n),l+=m,u++,d.push((f+.5)/t))}c=h}}c_(s,d),l_(s,d);let f=u>0?l/u:0;return{text:s.join(``),confidence:f,positions:d}}function d_(e){let t=e.length;for(;t>0&&e[t-1]===``;)t--;return e.slice(0,t)}function f_(e,t){if(e.length===t)return e;let n=d_(e);if(n.length===t)return n;let r=[``,...n[0]===``?n.slice(1):n];return r.length===t-1&&r.push(``),r}function p_(e,t,n,r=!1,i=!1){let a=e.data,o=e.dims,s=o[1],c=o[2]??n;if(!t)return{text:``,confidence:0,positions:[]};let l=f_(t,c);return l.length!==c&&r&&console.warn(`Warning: Model output classes (${c}) does not match dictionary length (${t.length}).
 Consider using our model & dictionary catalogue at https://github.com/PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models.`),u_(a,s,c,l,i)}function m_(e,t,n,r,i=!1){return u_(e,t,n,f_(r,n),i)}var h_,g_,__,v_,y_=t((()=>{h_=1.5,g_=2.5,__=65248,v_=/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/}));async function b_(e,t,n,r){let i=e.width,a=e.height;if(a===0||i===0)throw Error(`Crop dimensions are zero: ${i}x${a}`);let o=i/a,s=Math.max(8,Math.round(t*o));if(n){let r=new n.ImageProcessor(e);try{r.resize({width:s,height:t});let e=r.toMat();return e.isContinuous()&&(e.channels()===4||e.channels()===1)?{imageTensor:C_(e,s,t),tensorWidth:s,tensorHeight:t}:{imageTensor:S_(r.toCanvas(),s,t),tensorWidth:s,tensorHeight:t}}finally{r.destroy()}}return{imageTensor:x_(r(e).resize({width:s,height:t}),s,t),tensorWidth:s,tensorHeight:t}}function x_(e,t,n){return S_(e.toCanvas(),t,n)}function S_(e,t,n){let r=e.getContext(`2d`).getImageData(0,0,t,n).data,i=n*t,a=new Float32Array(3*i);for(let e=0,t=0;e<i;e++,t+=4)a[e]=(r[t]??0)*.00784313725490196-1;return a.copyWithin(i,0,i),a.copyWithin(i*2,0,i),a}function C_(e,t,n){let r=e.channels(),i=e.data,a=n*t,o=new Float32Array(3*a);for(let e=0,t=0;e<a;e++,t+=r)o[e]=i[t]*.00784313725490196-1;return o.copyWithin(a,0,a),o.copyWithin(a*2,0,a),o}var w_=t((()=>{y_()}));async function T_(e,t,n){let r=t.options.imageHeight??48,i=Math.max(1,t.options.recBatchSize??6),a=n??t.options.charactersDictionary??[],o=t.options.spaceRecovery??!1,s=t.engine===`opencv`?t.platform.imageProcessor:void 0,c=await Promise.all(e.map(e=>b_(e,r,s,t.platform.canvas.createProcessor.bind(t.platform.canvas)))),l=c.map((e,t)=>t).sort((e,t)=>(c[e]?.tensorWidth??0)-(c[t]?.tensorWidth??0)),u=Array.from({length:e.length});for(let e=0;e<l.length;e+=i){let n=l.slice(e,e+i),s=Math.max(...n.map(e=>c[e]?.tensorWidth??1)),d=r*s,f=new Float32Array(n.length*3*d);n.forEach((e,t)=>{let n=c[e];if(!n)return;let i=t*3*d;for(let e=0;e<3;e++)for(let t=0;t<r;t++){let a=(e*r+t)*n.tensorWidth,o=i+(e*r+t)*s;f.set(n.imageTensor.subarray(a,a+n.tensorWidth),o);let c=n.imageTensor[a+n.tensorWidth-1]??0;f.fill(c,o+n.tensorWidth,o+s)}});let p;try{p=new t.platform.ort.Tensor(`float32`,f,[n.length,3,r,s]);let e=await t.runInference(p),[,i,l]=e.dims,d=e.data,m=(i??0)*(l??0);n.forEach((e,t)=>{let n=(c[e]?.tensorWidth??s)/s,r=Math.max(1,Math.min(i??0,Math.ceil((i??0)*n)));u[e]=m_(d.subarray(t*m,t*m+r*(l??0)),r,l??0,a,o)})}finally{p?.dispose()}}return u}async function E_(e,t,n){let r=await T_(e,t,n),i=(await t.alternateCrops?.(e)??[]).flatMap((e,t)=>e?[{crop:e,index:t}]:[]);if(i.length===0)return r;let a=await T_(i.map(({crop:e})=>e),t,n);for(let[e,{index:t}]of i.entries()){let n=a[e];n&&n.confidence>(r[t]?.confidence??0)&&(r[t]=n)}return r}function D_(e){let t=e.inputMetadata?.[0]?.shape?.[0];return typeof t!=`number`||t<0}var O_=t((()=>{y_(),w_()}));function k_(e,t){if(!(t.options.rotateVerticalCrops??!0)||e.height/e.width<1.5)return e;let n=t.platform.createCanvas(e.height,e.width),r=n.getContext(`2d`);return r.translate(0,e.width),r.rotate(-Math.PI/2),r.drawImage(e,0,0),n}function A_(e,t,n){return n.getToolkit().crop({bbox:{x0:t.x,y0:t.y,x1:t.x+t.width,y1:t.y+t.height},canvas:e})}async function j_(e,t,n){let{imageTensor:r,tensorWidth:i,tensorHeight:a}=await b_(e,t.options.imageHeight??48,t.engine===`opencv`?t.platform.imageProcessor:void 0,t.platform.canvas.createProcessor.bind(t.platform.canvas)),o;try{return o=new t.platform.ort.Tensor(`float32`,r,[1,3,a,i]),p_(await t.runInference(o),n??t.options.charactersDictionary??[],i,t.debugging.verbose)}finally{o?.dispose()}}async function M_(e,t,n,r,i){let a=n.debugging.debugFolder?`${n.debugging.debugFolder}${n.platform.pathSeparator}crops`:``;if(n.debugging.debug&&a){let e=n.platform.canvas.getToolkit();`clearOutput`in e&&typeof e.clearOutput==`function`&&e.clearOutput(a)}if(!n.debugging.debug){let r=await E_(t.map(({box:t})=>k_(A_(e,t,n.platform.canvas),n)),n,i);return xp(t.map(({box:e,direction:t},n)=>({text:r[n]?.text??``,box:e,confidence:r[n]?.confidence??0,direction:t})))}let o=[];for(let{box:n,index:s,direction:c}of t){let l=await r(e,n,s,t.length,a,i);l!==null&&o.push({...l,direction:c})}return xp(o)}async function N_(e,t,n,r){let i=om(t),a=[],o=[];for(let t of i){let r=t[0];if(r){if(t.length===1)o.push(k_(A_(e,r.box,n.platform.canvas),n)),a.push({lineBoxes:t,cropWidths:null});else{let{mergedCanvas:r,cropWidths:i}=sm(e,t,n.platform.createCanvas.bind(n.platform),n.platform.canvas);o.push(r),a.push({lineBoxes:t,cropWidths:i})}}}let s=await T_(o,n,r),c=[];return a.forEach((e,t)=>{let n=s[t];if(n){if(e.cropWidths===null){let t=e.lineBoxes[0];if(t){let{box:e,direction:r}=t;c.push({text:n.text,box:e,confidence:n.confidence,direction:r})}}else{let t=cm(n.text,n.positions,e.cropWidths);for(let r=0;r<e.lineBoxes.length;r++){let i=e.lineBoxes[r];i&&c.push({text:(t[r]??``).trim(),box:i.box,confidence:n.confidence,direction:i.direction})}}}}),xp(c)}async function P_(e,t,n,r){let i=om(t),a=n.options.imageHeight??48,o=[];for(let t of i)if(t.length===1){let r=t[0];if(!r)continue;let i=k_(A_(e,r.box,n.platform.canvas),n);o.push({canvas:i,boxes:t,cropWidths:[i.width]})}else{let{mergedCanvas:r,cropWidths:i}=sm(e,t,n.platform.createCanvas.bind(n.platform),n.platform.canvas);o.push({canvas:r,boxes:t,cropWidths:i})}let s=o.map(({canvas:e,boxes:t,cropWidths:n},r)=>{let i=e.width/e.height;return{canvas:e,boxes:t,cropWidths:n,resizedWidth:Math.max(8,Math.round(a*i)),originalHeight:e.height,index:r}}),c=Math.max(...s.map(e=>e.resizedWidth)),l=n.options.crossLineWidthFactor??1.5,u=um(s,e=>e.resizedWidth,Math.round(c*l),20),d=[];for(let e of u){let t=[...e].sort((e,t)=>e.index-t.index),i=Math.max(...t.map(e=>e.originalHeight)),o=t.map(e=>{if(e.originalHeight>=i)return e.resizedWidth;let t=i/e.originalHeight;return Math.max(8,Math.round(e.resizedWidth*t))}),s=o.reduce((e,t)=>e+t,0)+20*(t.length-1),c=n.platform.createCanvas(s,a),l=c.getContext(`2d`);l.fillStyle=`white`,l.fillRect(0,0,s,a);let u=0;for(let e=0;e<t.length;e++){let n=t[e],r=o[e];n!==void 0&&r!==void 0&&(l.drawImage(n.canvas,0,0,n.canvas.width,n.canvas.height,u,0,r,a),u+=r,e<t.length-1&&(u+=20))}let{text:f,confidence:p,positions:m}=await j_(c,n,r),h=[],g=[];for(let e=0;e<t.length;e++){let n=t[e],r=o[e];if(!n||r===void 0)continue;let i=r/n.canvas.width;for(let r=0;r<n.boxes.length;r++){let a=n.boxes[r];if(!a)continue;let o=(n.cropWidths[r]??0)*i;r===n.boxes.length-1&&e<t.length-1&&(o+=20),h.push(o),g.push(a)}}let _=cm(f,m,h);for(let e=0;e<g.length;e++){let t=g[e];t&&d.push({text:(_[e]??``).trim(),box:t.box,confidence:p,direction:t.direction})}}return xp(d)}var F_=t((()=>{Fp(),y_(),w_(),O_(),mm()}));function I_(e){return[...e].filter(e=>z_.test(e)).length}async function L_(e,t,n,r){let i=t.flatMap(e=>e.direction===`ambiguous`?[e]:[]),a=i.map(t=>k_(A_(e,t.verticalBox,n.platform.canvas),n)),o=a.length>0?await E_(a,n,r):[],s=[],c=/* @__PURE__ */ new Set;return i.forEach((e,t)=>{let n=o[t];if(!n||I_(n.text)<R_)return;c.add(e);let{text:r,confidence:i}=n;s.push({text:r,confidence:i,box:e.verticalBox,direction:`vertical`})}),{toRead:t.flatMap(e=>e.direction===`ambiguous`?c.has(e)?[]:[{box:e.box,direction:`horizontal`,index:e.index}]:[e]),readVertical:s}}var R_,z_,B_=t((()=>{O_(),F_(),R_=2,z_=/[\u3040-\u30ff\u3400-\u9fff]/u})),V_,H_,U_=t((()=>{ap(),Fp(),mm(),B_(),Bh(),O_(),F_(),V_=class{options;debugging;session;platform;engine;constructor(e,t,n={},r={},i=`opencv`){this.platform=e,this.session=t,this.options={...Xf,...n},this.debugging={...Jf,...r},this.engine=i===`opencv`&&!this.platform.imageProcessor?`canvas-native`:i}log(e){this.debugging.verbose&&console.log(`[RecognitionService] ${e}`)}async run(e,t,n,r=`per-line`,i,a={}){return(await this.runLines(e,Ep(t),n,r,i,a)).map(rm)}async runLines(e,t,n,r=`per-line`,i,a={}){this.log(`Starting text recognition process`);try{let o;o=this.platform.isCanvas(e)?e:this.engine===`opencv`&&this.platform.imageProcessor?await this.platform.imageProcessor.prepareCanvas(e):await this.platform.canvas.prepareCanvas(e);let s=this.filterValidBoxes(t);if(s.length===0)return[];let{canvas:c,ratio:l}=this.buildCropCanvas(o),u=l===1?s:s.map(e=>Ap(e,l)),d={...this.buildContext(i),...a},{toRead:f,readVertical:p}=await L_(c,u,d,n),m=[];if(f.length>0)switch(r){case`cross-line`:m=await P_(c,f,d,n);break;case`per-line`:m=await N_(c,f,d,n);break;default:m=await M_(c,f,d,(e,t,n,r,i,a)=>this.processBox(e,t,n,r,i,d,a),n)}m=xp([...m,...p]),l!==1&&(m=m.map(e=>({...e,box:kp(e.box,1/l)})));let h=i?.minimumConfidence??this.options.minimumConfidence??Xf.minimumConfidence??0;return Ih(m,h)}catch(e){return console.error(`Error during text recognition:`,e instanceof Error?e.message:String(e)),[]}}async readBoxes(e,t,n){for(let e of t)if(![e.x,e.y,e.width,e.height].every(Number.isFinite))throw Error(`A box to read is not finite numbers: ${JSON.stringify(e)}.`);let r=t.flatMap((e,t)=>e.width>0&&e.height>0?[{box:e,index:t}]:[]),i=t.map(e=>({text:``,confidence:0,box:e}));if(r.length===0)return i;let{canvas:a,ratio:o}=this.buildCropCanvas(e),s=this.buildContext(),c=await E_(r.map(({box:e})=>k_(A_(a,o===1?e:kp(e,o),this.platform.canvas),s)),s,n);return r.forEach(({box:e,index:t},n)=>{i[t]={text:c[n]?.text??``,confidence:c[n]?.confidence??0,box:e}}),i}buildContext(e){let t={...this.options,...e?.spaceRecovery===void 0?{}:{spaceRecovery:e.spaceRecovery},...e?.rotateVerticalCrops===void 0?{}:{rotateVerticalCrops:e.rotateVerticalCrops},...e?.recBatchSize===void 0?{}:{recBatchSize:e.recBatchSize}};return{platform:this.platform,options:D_(this.session)?t:{...t,recBatchSize:H_},debugging:this.debugging,engine:this.engine,runInference:e=>this.runInference(e)}}filterValidBoxes(e){return e.map((e,t)=>({...e,index:t})).filter(({box:e,index:t})=>this.isValidBox(e,t))}buildCropCanvas(e){let{width:t,height:n}=e,{width:r,height:i,ratio:a}=gp(t,n,this.options.maxCropSourceSideLength??2e3);if(a===1)return{canvas:e,ratio:1};let o=this.platform.createCanvas(r,i);return o.getContext(`2d`).drawImage(e,0,0,t,n,0,0,r,i),{canvas:o,ratio:a}}async processBox(e,t,n,r,i,a,o){let s=Date.now();try{let c=k_(A_(e,t,this.platform.canvas),a),[l]=await E_([c],a,o),u=l?.text??``,d=l?.confidence??0;if(this.debugging.debug&&i){await this.platform.saveDebugImage(c,`crop_${String(n).padStart(3,`0`)}.png`,i);let e=Date.now()-s;this.log(`Box ${n+1}/${r}: [x:${t.x}, y:${t.y}, w:${t.width}, h:${t.height}]
	 -> "${u}" (processed in ${e}ms)
`)}return{text:u,box:t,confidence:d}}catch(e){let t=e instanceof Error?e:Error(String(e));return console.error(`Error processing box ${n+1}: ${t.message}`,t.stack),null}}isValidBox(e,t){return e.width<=0||e.height<=0?(console.warn(`Skipping invalid box ${t+1}: w=${e.width}, h=${e.height}`),!1):!0}async runInference(e){let t=this.options.mainThreadYieldMs??0;t>0&&await new Promise(e=>setTimeout(e,t));let n={x:e},r=await this.session.run(n),i=Object.keys(r)[0],a=i?r[i]:void 0;if(!a)throw Error(`Recognition output tensor '${i}' not found. Available keys: ${Object.keys(r)}`);return a}},H_=1}));function W_(e){let t=0;for(let n=1;n<e.length;n++)e[n]>e[t]&&(t=n);let n=0;for(let r of e)n+=Math.exp(r-e[t]);return{id:t,probability:1/n}}function G_(e,t){let{data:n,dims:r}=Uh(e,t,`Formula decoder`),i=r[2]??0;if(i===0)throw Error(`Formula decoder returned [${r}].`);return W_(n.subarray(n.length-i))}var K_,q_,J_,Y_,X_,Z_,Q_=t((()=>{qh(),K_=class{platform;encoder;decoder;tokenizer;constructor(e,t,n,r){this.platform=e,this.encoder=t,this.decoder=n,this.tokenizer=r}async run(e,t){let n=Vh(this.platform,e,t,q_,q_),r=new Float32Array(3*q_*q_);Hh(n,J_,r,q_,q_);let i=await Wh(this.platform,this.encoder,r,[1,3,q_,q_],`Formula encoder`),a=this.encoder.outputNames[0],o=a===void 0?void 0:i[a];if(!o)throw Error(`Formula encoder returned no output.`);try{return await this.decode(o)}finally{o.dispose()}}async decode(e){let{boundary:t}=this.tokenizer,n=[t],r=/* @__PURE__ */ new Map,i=0;try{for(;n.length<=Y_;){let a=await this.nextToken(n,e,r);if(r=a.cache,a.id===t){let e=n.slice(1);return{latex:this.tokenizer.decode(e),confidence:e.length>0?i/e.length:0}}n.push(a.id),i+=a.probability}return{latex:``,confidence:0}}finally{for(let e of r.values())e.dispose()}}async nextToken(e,t,n){let{decoder:r}=this,i=r.kind===`full`?e:e.slice(-1),a=new this.platform.ort.Tensor(`int64`,BigInt64Array.from(i.map(BigInt)),[1,i.length]);try{let e=r.kind===`cached`&&n.size>0,i;i=r.kind===`full`?r.session:e?r.next:r.first;let o=await i.run(e?{input_ids:a,...Object.fromEntries(n)}:{input_ids:a,encoder_hidden_states:t}),s=/* @__PURE__ */ new Set;try{if(r.kind===`full`)return{...G_(o,i.outputNames[0]),cache:n};let e=new Map(n),t=[];for(let[r,i]of Object.entries(o)){if(!X_.test(r))continue;let a=r.replace(X_,Z_),o=n.get(a);o&&t.push(o),e.set(a,i)}if(e.size===0)throw Error(`Formula decoder returned no key and value cache.`);let a=G_(o,i.outputNames[0]);for(let t of e.values())s.add(t);for(let e of t)e.dispose();return{...a,cache:e}}finally{for(let e of Object.values(o))s.has(e)||e.dispose()}}finally{a.dispose()}}},q_=384,J_={order:`rgb`,mean:[.5,.5,.5],std:[.5,.5,.5]},Y_=256,X_=/^present\./,Z_=`past_key_values.`}));function $_(){let e=/* @__PURE__ */ new Map,t=256;for(let n=0;n<256;n++){let r=n>=33&&n<=126||n>=161&&n<=172||n>=174&&n<=255;e.set(String.fromCharCode(r?n:t++),n)}return e}function e1(e){let t=/* @__PURE__ */ new Map;if(typeof e!=`object`||!e||!(`model`in e))return t;let{model:n}=e;if(typeof n!=`object`||!n||!(`vocab`in n))return t;for(let[e,r]of Object.entries(n.vocab??{}))typeof r==`number`&&t.set(r,e);return t}function t1(e){let t=/* @__PURE__ */ new Set;if(typeof e!=`object`||!e||!(`added_tokens`in e)||!Array.isArray(e.added_tokens))return t;for(let n of e.added_tokens)typeof n?.id==`number`&&t.add(n.id);return t}function n1(e){let t=JSON.parse(new TextDecoder().decode(e)),n=e1(t),r=t1(t),i=[...n].find(([,e])=>e===r1)?.[0];if(i===void 0)throw Error(`Formula tokenizer has no "${r1}" token.`);let a=$_();return{boundary:i,decode:e=>{let t=[];for(let i of e){if(r.has(i))continue;let e=n.get(i);if(e===void 0)throw Error(`Formula tokenizer has no token ${i}.`);for(let n of e){let e=a.get(n);if(e===void 0)throw Error(`Formula token ${i} is not byte-level BPE text.`);t.push(e)}}return new TextDecoder().decode(Uint8Array.from(t)).trim()}}}var r1,i1=t((()=>{r1=`</s>`}));function a1(e,t,n){let r=e[t],{data:i}=r??{};if(!r||!(i instanceof Float32Array||i instanceof Int32Array||i instanceof BigInt64Array))throw Error(`${n} model output "${t}" is missing or not a number tensor.`);let a={data:i.slice(),dims:[...r.dims]};return r.dispose(),a}async function o1(e,t,n,r,i,a,o=[]){let s=Vh(e,n,r,i,i),c=new Float32Array(3*i*i);Hh(s,s1,c,i,i);let{Tensor:l}=e.ort,u={image:new l(`float32`,c,[1,3,i,i]),im_shape:new l(`float32`,Float32Array.of(i,i),[1,2]),scale_factor:new l(`float32`,Float32Array.of(i/r.height,i/r.width),[1,2])};try{let e=t.outputNames[0];if(e===void 0)throw Error(`${a} model declares no output.`);let n=o.map(e=>{let n=t.outputNames[e];if(n===void 0)throw Error(`${a} model has no output ${e}.`);return n}),r=await t.run(u,[e,...n]);return{rows:Uh(r,e,a),others:n.map(e=>a1(r,e,a))}}finally{for(let e of Object.values(u))e.dispose()}}var s1,c1=t((()=>{qh(),s1={order:`rgb`,mean:[0,0,0],std:[1,1,1]}}));function l1(e,t){let n=Array.from({length:e},()=>[]);for(let{from:e,to:r}of t)n[e].push(r);let r=Array.from({length:e},()=>!1),i=Array.from({length:e},()=>!1),a=(e,t)=>{r[e]=!0,i[e]=!0,t.push(e);for(let o of n[e])if(!r[o]){let e=a(o,t);if(e)return e}else if(i[o])return t.slice(t.indexOf(o));return t.pop(),i[e]=!1,null};for(let t=0;t<e;t++){if(r[t])continue;let e=a(t,[]);if(e)return e}return null}function u1(e,t){let n=[...t];for(let t=l1(e,n);t;t=l1(e,n)){let e=null;for(let[r,i]of t.entries()){let a=t[(r+1)%t.length],o=n.find(e=>e.from===i&&e.to===a);o&&(e===null||o.confidence<e.confidence)&&(e=o)}if(e===null)break;n=n.filter(t=>t!==e)}return n}function d1(e,t,n){let r=Array.from({length:e},()=>0),i=Array.from({length:e},()=>[]);for(let{from:e,to:n}of t)i[e].push(n),r[n]++;let a=[...Array(e).keys()].filter(e=>r[e]===0),o=[];for(;a.length>0;){let e=a[0];if(a.length>1){let t=-1;for(let r of a){let i=0;for(let e of a)e!==r&&(i+=n(r,e));(i>t||i===t&&r<e)&&(t=i,e=r)}}a.splice(a.indexOf(e),1),o.push(e);for(let t of i[e])r[t]--,r[t]===0&&a.push(t)}return o}function f1(e,t){let n=[...Array(e).keys()],r=e=>{let t=e;for(;n[t]!==t;)n[t]=n[n[t]],t=n[t];return t};for(let{from:e,to:i}of t){let[t,a]=[r(e),r(i)];t!==a&&(n[t]=a)}let i=/* @__PURE__ */ new Map;for(let t=0;t<e;t++){let e=r(t);i.set(e,[...i.get(e)??[],t])}return[...i.values()]}function p1(e){let t=Math.exp(-Math.abs(e));return e>=0?1/(1+t):t/(1+t)}function m1(e,t,n){let r=[];for(let n=0;n<e;n++)for(let i=0;i<e;i++){let e=t(n,i);n!==i&&e>0&&r.push({from:n,to:i,confidence:e})}let i=u1(e,r),a=f1(e,i),o=(e,t)=>e===t?0:p1(n(e,t)),s=[...Array(e).keys()].map(t=>{let n=0;for(let r=0;r<e;r++)n+=o(r,t);return n}),c=a.map(e=>{if(e.length===1)return e;let t=[...e].sort((e,t)=>e-t),n=new Map(t.map((e,t)=>[e,t])),r=i.flatMap(({from:e,to:t})=>{let[r,i]=[n.get(e),n.get(t)];return r===void 0||i===void 0?[]:[{from:r,to:i}]});return d1(t.length,r,(e,n)=>o(t[e],t[n])).map(e=>t[e])}),l=e=>e.reduce((e,t)=>e+s[t],0)/e.length,u=a.map((e,t)=>({vote:l(e),i:t})).sort((e,t)=>e.vote-t.vote||e.i-t.i),d=Array.from({length:e},()=>0),f=0;for(let{i:e}of u)for(let t of c[e])d[t]=f++;return d}function h1(e,t,n){if(e.length<=1)return e.map(()=>0);let r=[...new Set(e)].sort((e,t)=>e-t),i=e=>(t,n)=>e.data[r[t]*e.size+r[n]],a=m1(r.length,i(n),i(t));return e.map(e=>a[r.indexOf(e)])}function g1(e,t){let n=[],r=[];for(let i=0;i<t;i++)n.push(e[2+2*i]),r.push(e[3+2*i]);let i=Math.min(...n),a=Math.min(...r),o={x:i,y:a,width:Math.max(...n)-i,height:Math.max(...r)-a};return{id:e[0],score:e[1],box:o}}function _1(e,t){let{rows:n}=e,[r=0,i=0]=n.dims,a=e.kind===`ranked`?E1:D1,o=e.kind===`ranked`?i===a||i===a+1:i===a;if(n.dims.length!==2||!o)throw Error(`Layout model returned [${n.dims}], expected [regions, ${a}]. Use PP-DocLayoutV2, V3 or V4.`);let s=[];for(let a=0;a<r;a++){let{id:r,score:o,box:c}=g1(n.data.subarray(a*i,a*i+i),e.kind===`ranked`?2:4);if(o<C1)continue;let l=x1[Math.round(r)];if(l===void 0)throw Error(`Layout model returned unknown class ${r}.`);let u=Ag(c,t);u&&s.push({region:{label:l,box:u,score:o},at:a})}let c=e.kind===`ranked`?s.map(({at:e})=>n.data[e*i+6]):h1(s.map(({at:t})=>e.queries[t]),e.relative,e.roor),l=s.map(({region:e},t)=>({region:e,rank:c[t]}));return l.sort((e,t)=>e.rank-t.rank),y1(l.map(e=>e.region))}function v1(e){let t=e.dims.at(-1)??0;if(!(e.data instanceof Float32Array)||e.dims.at(-2)!==t)throw Error(`Layout model returned an order matrix of [${e.dims}], expected [1, n, n].`);return{data:e.data,size:t}}function y1(e){let t=/* @__PURE__ */ new Set;for(let[n,r]of e.entries())for(let i of e.slice(n+1)){if(t.has(r))break;if(t.has(i))continue;let[e,n]=r.box.width*r.box.height<i.box.width*i.box.height?[r,i]:[i,r];r.label===i.label&&Eg(e.box,n.box)>w1?t.add(e):Dg(r.box,i.box)>T1&&t.add(r.score<i.score?r:i)}return e.filter(e=>!t.has(e))}var b1,x1,S1,C1,w1,T1,E1,D1,O1,k1=t((()=>{c1(),b1=class{platform;session;constructor(e,t){this.platform=e,this.session=t}async run(e){let{width:t,height:n}=e,r={x:0,y:0,width:t,height:n},i=this.session.outputNames.length>=6,{rows:a,others:o}=await o1(this.platform,this.session,e,r,S1,`Layout`,i?O1:[]),[s,c,l]=o;return _1(s&&c&&l?{kind:`quads`,rows:a,queries:Array.from(s.data,Number),relative:v1(c),roor:v1(l)}:{kind:`ranked`,rows:a},{width:t,height:n})}},x1=[`abstract`,`algorithm`,`aside_text`,`chart`,`content`,`display_formula`,`doc_title`,`figure_title`,`footer`,`footer_image`,`footnote`,`formula_number`,`header`,`header_image`,`image`,`inline_formula`,`number`,`paragraph_title`,`reference`,`reference_content`,`seal`,`table`,`text`,`vertical_text`,`vision_footnote`],S1=800,C1=.5,w1=.6,T1=.8,E1=7,D1=10,O1=[2,3,4]}));function A1(e){return e.y+e.height/2}function j1(e){let t=[],n;for(let r of[...e].sort((e,t)=>A1(e)-A1(t)))n!==void 0&&A1(r)-A1(n)<Math.min(r.height,n.height)/2?t.at(-1)?.push(r):t.push([r]),n=r;return t.map(e=>e.sort((e,t)=>e.x-t.x))}function M1(e){let t=/* @__PURE__ */ new Map;for(let n of e)t.set(n.row,[...t.get(n.row)??[],n]);return[...t.entries()].sort(([e],[t])=>e-t).map(([,e])=>e.sort((e,t)=>e.column-t.column))}function N1(e,t){let n=j1(t),r=M1(e.cells);return r.length>0&&r.length===n.length&&r.every((e,t)=>e.length===n[t].length)?{...e,cells:r.flatMap((e,t)=>e.map((e,r)=>({...e,box:n[t][r]})))}:null}var P1,F1=t((()=>{P1=class{structure;detector;fallback;constructor(e,t,n){this.structure=e,this.detector=t,this.fallback=n}async run(e,t){return N1(await this.structure.run(e,t),await this.detector.run(e,t))??this.fallback.run(e,t)}}}));function I1(e){let[t=0,n=0]=e.dims;if(e.dims.length!==2||n!==z1)throw Error(`Table cell model returned [${e.dims}], expected [cells, ${z1}]. Use an RT-DETR-L table_cell_det model.`);let r=[];for(let i=0;i<t*n;i+=n){let[,t,a,o,s,c]=e.data.subarray(i,i+n);t<B1||r.push({score:t,box:{x:a,y:o,width:s-a,height:c-o}})}let i=[];for(let{box:e}of r.sort((e,t)=>t.score-e.score))i.every(t=>Dg(t,e)<=V1)&&i.push(e);return i}var L1,R1,z1,B1,V1,H1=t((()=>{c1(),L1=class{platform;session;constructor(e,t){this.platform=e,this.session=t}async run(e,t){let{rows:n}=await o1(this.platform,this.session,e,t,R1,`Table cell`);return I1(n).map(e=>({...e,x:e.x+t.x,y:e.y+t.y}))}},R1=640,z1=6,B1=.3,V1=.3}));function U1(e){let t=/* @__PURE__ */ new Set;return e.map(e=>{let n=0;for(;t.has(`${e.row}:${n}`);)n++;for(let r=0;r<e.rowSpan;r++)for(let i=0;i<e.columnSpan;i++)t.add(`${e.row+r}:${n+i}`);return{...e,column:n}})}function W1(e,t,n){let[,r=0,i=0]=t.dims;if(i!==J1.length||e.dims[1]!==r||e.dims[2]!==8)throw Error(`Table model returned [${e.dims}] and [${t.dims}], expected [1, steps, 8] and [1, steps, ${J1.length}].`);let a=[],o=null,s=-1,c=!1,l=0,u=0;for(let d=0;d<r;d++){let r=d*i,f=0;for(let e=1;e<i;e++)t.data[r+e]>t.data[r+f]&&(f=e);if(d>0&&f===Y1)break;if(f===q1||f===Y1)continue;l+=t.data[r+f],u++;let p=J1[f];if(p===`<thead>`)c=!0;else if(p===`</thead>`)c=!1;else if(p===`<tr>`)s++;else if(p===`<td></td>`||p===`<td`){let t=e.data.subarray(d*8,d*8+8),r={row:Math.max(0,s),rowSpan:1,columnSpan:1,header:c,box:G1(t,n)};a.push(r),o=p===`<td`?r:null}else{let e=o&&X1.exec(p);o&&e&&(o[e[1]===`colspan`?`columnSpan`:`rowSpan`]=Number(e[2]))}}return{cells:U1(a),score:u>0?l/u:0}}function G1(e,t){let n=[e[0],e[2],e[4],e[6]],r=[e[1],e[3],e[5],e[7]],i=Math.min(...n)*t,a=Math.min(...r)*t;return{x:i,y:a,width:Math.max(...n)*t-i,height:Math.max(...r)*t-a}}var K1,q1,J1,Y1,X1,Z1=t((()=>{K1=e=>Array.from({length:19},(t,n)=>` ${e}="${n+2}"`),q1=0,J1=[`sos`,`<thead>`,`</thead>`,`<tbody>`,`</tbody>`,`<tr>`,`</tr>`,`<td`,`>`,`</td>`,...K1(`colspan`),...K1(`rowspan`),`<td></td>`,`eos`],Y1=J1.length-1,X1=/^ (colspan|rowspan)="(\d+)"$/})),Q1,$1,e0=t((()=>{qh(),Z1(),Q1=class{platform;session;inputSize;constructor(e,t,n){this.platform=e,this.session=t,this.inputSize=n}async run(e,t){let{inputSize:n}=this,r=Math.max(t.width,t.height),i=n/r,a=Math.max(1,Math.round(t.width*i)),o=Math.max(1,Math.round(t.height*i)),s=Vh(this.platform,e,t,a,o),c=new Float32Array(3*n*n);Hh(s,$1,c,n,n);let l=await Wh(this.platform,this.session,c,[1,3,n,n],`Table`),[u,d]=this.session.outputNames,f=W1(Uh(l,u,`Table`),Uh(l,d,`Table`),r);return{...f,cells:f.cells.map(e=>({...e,box:{...e.box,x:e.box.x+t.x,y:e.box.y+t.y}}))}}},$1={order:`bgr`,mean:Gh,std:Kh}}));async function t0(e,t){let n=[o0],r=``,i=0;for(let a=0;a<a0;a++){let a=await e(n),o=0;for(let e=1;e<a.length;e++)a[e]>a[o]&&(o=e);if(o===s0)break;n.push(o),i+=a[o];let s=o-c0;s>=0&&s<t.length?r+=t[s]:s===t.length&&(r+=` `)}let a=n.length-1;return{text:r,confidence:a>0?i/a:0}}var n0,r0,i0,a0,o0,s0,c0,l0=t((()=>{n0=class{platform;encoder;step;characters;constructor(e,t,n,r){this.platform=e,this.encoder=t,this.step=n,this.characters=r}async run(e,t){let n=[];for(let r of t){if(r.width<1||r.height<1)continue;let t=await this.encode(e,r);try{let e=await t0(e=>this.next(t,e),this.characters);n.push({...e,box:r})}finally{t.dispose()}}return n}async encode(e,t){let n=Math.max(1,Math.round(t.width*r0/t.height)),r=Math.ceil(n/i0)*i0,i=this.platform.createCanvas(r,r0).getContext(`2d`);i.fillStyle=`#ffffff`,i.fillRect(0,0,r,r0),i.drawImage(e,t.x,t.y,t.width,t.height,0,0,n,r0);let a=i.getImageData(0,0,r,r0).data,o=r*r0,s=new Float32Array(3*o);for(let e=0;e<o;e++)for(let t=0;t<3;t++)s[t*o+e]=a[e*4+(2-t)]/127.5-1;let c=new this.platform.ort.Tensor(`float32`,s,[1,3,r0,r]);try{let[e]=this.encoder.outputNames,t=e===void 0?void 0:(await this.encoder.run({image:c}))[e];if(!t)throw Error(`The NRTR encoder returned no output.`);return t}finally{c.dispose()}}async next(e,t){let n=BigInt64Array.from(t.map(e=>BigInt(e))),r=new this.platform.ort.Tensor(`int64`,n,[1,t.length]);try{let[t]=this.step.outputNames,n=t===void 0?void 0:(await this.step.run({memory:e,dec_seq:r}))[t];if(!n||!(n.data instanceof Float32Array))throw Error(`The NRTR step returned no float32 output.`);let i=n.dims.at(-1)??0,a=Float32Array.from(n.data.subarray(n.data.length-i));return n.dispose(),a}finally{r.dispose()}}},r0=48,i0=16,a0=100,o0=2,s0=3,c0=4}));function u0(e,{width:t,height:n}){let r=[],i=[];for(let a=0;a+1<n;a++)for(let o=0;o<t;o++){let s=(a*t+o)*4+1;Math.abs(e[s]-e[s+t*4])>v0&&(r.push(o-t/2),i.push(a-n/2))}return{x:Float32Array.from(r),y:Float32Array.from(i)}}function d0(e,t,n){let r=t*Math.PI/180,i=Math.sin(r),a=Math.cos(r),o=n.length/2;n.fill(0);for(let t=0;t<e.x.length;t++)n[Math.floor(o-e.x[t]*i+e.y[t]*a)]++;let s=0;for(let e of n)s+=e*e;return s}function f0(e,t){let n=Math.min(1,m0/Math.max(t.width,t.height)),r={width:Math.max(1,Math.round(t.width*n)),height:Math.max(1,Math.round(t.height*n))},i=e.createCanvas(r.width,r.height).getContext(`2d`);i.drawImage(t,0,0,t.width,t.height,0,0,r.width,r.height);let a=u0(i.getImageData(0,0,r.width,r.height).data,r);if(a.x.length<y0)return{degrees:0,gain:1};let o=new Float64Array(Math.ceil(Math.hypot(r.width,r.height))+2),s=d0(a,0,o),c=0,l=s,u=(e,t,n)=>{for(let r=e;r<=t;r+=n){let e=d0(a,r,o);e>l&&([c,l]=[r,e])}};u(-45,h0,g0);let d=g0;for(let e of _0)u(c-d,c+d,e),d=e;return{degrees:c,gain:l/s}}function p0(e,t,n,r){let i=n*Math.PI/180,a=Math.sin(i),o=Math.cos(i),s={width:t.width,height:t.height},c=Math.ceil(s.width*o+s.height*Math.abs(a)),l=Math.ceil(s.width*Math.abs(a)+s.height*o),u=e.createCanvas(c,l),d=u.getContext(`2d`);d.fillStyle=r,d.fillRect(0,0,c,l),d.translate(c/2,l/2),d.rotate(-i),d.drawImage(t,-s.width/2,-s.height/2);let f=(e,t)=>{let n=e-c/2,r=t-l/2;return{x:n*o-r*a+s.width/2,y:n*a+r*o+s.height/2,width:0,height:0}};return{canvas:u,boxToSource:e=>Ag(kg([f(e.x,e.y),f(e.x+e.width,e.y),f(e.x,e.y+e.height),f(e.x+e.width,e.y+e.height)]),s)??{x:0,y:0,width:0,height:0}}}var m0,h0,g0,_0,v0,y0,b0=t((()=>{m0=1e3,h0=45,g0=1,_0=[.2,.05],v0=40,y0=200}));function x0(e){return[...e].sort((e,t)=>e-t)[e.length>>1]??0}function S0(e){let t=x0(e.flat().flatMap(({text:e,box:t})=>e.length>0?[t.width/e.length]:[])),n=e.map(e=>Math.min(...e.map(e=>e.box.x))),r=Math.min(...n);return e.map((e,i)=>{let a=t>0?Math.round((n[i]-r)/t):0;return` `.repeat(a)+e.map(e=>e.text).join(` `)}).join(`
`)}function C0(e){return j0[Math.min(e,j0.length)-1]}function w0(e){let t=O0.exec(e.text)?.[1];return t===void 0?null:C0(t.split(`.`).length+1)}function T0(e){if(e.some(e=>e.label===`doc_title`))return null;let[t,...n]=e;if(!t||n.length===0||w0(t)!==null)return null;let r=Math.max(...n.map(e=>e.textHeight));return t.textHeight>=r*A0?t:null}function E0(e){let t=/* @__PURE__ */ new Map,n=T0(e),r=[];for(let i of e){let e=i===n||i.label===`doc_title`?1:w0(i);e===null?r.push(i):t.set(i,e)}let i=[...t].filter(([,e])=>e>1),a=1/0,o=1;for(let e of[...r].sort((e,t)=>t.textHeight-e.textHeight)){a>e.textHeight*k0&&(o++,a=e.textHeight);let n=i.find(([t])=>{let n=t.textHeight/e.textHeight;return n<k0&&n>1/k0});t.set(e,n?n[1]:C0(o))}return t}function D0(e){let t=E0(e.filter(e=>e.type===`heading`));return e.map(e=>e.type===`heading`?{...e,level:t.get(e)??e.level}:e)}var O0,k0,A0,j0,M0=t((()=>{O0=/^(\d{1,2}(?:\.\d{1,2}){0,4})[.)]?(?:\s+\p{L}|\p{Lu}\p{Ll})/u,k0=1.15,A0=1.25,j0=[1,2,3,4,5,6]}));function N0(e){return e.replace(H0,e=>`&${{"&":`amp`,"<":`lt`}[e]??`gt`};`)}function P0(e){let t=/* @__PURE__ */ new Map;for(let n of e)t.set(n.row,[...t.get(n.row)??[],n]);return`<table>${[...t.values()].map(e=>`<tr>${e.map(e=>{let t=e.header?`th`:`td`;return`<${t}${e.rowSpan>1?` rowspan="${e.rowSpan}"`:``}${e.columnSpan>1?` colspan="${e.columnSpan}"`:``}>${N0(e.text).replaceAll(`
`,`<br>`)}</${t}>`}).join(``)}</tr>`).join(``)}</table>`}function F0(e){return e.map(e=>e.kind===`formula`?`$${e.text}$`:e.text.replace(U0,e=>`\\${e}`)).join(` `).replace(G0,`- `).replace(W0,e=>`\\${e}`)}function I0(e){return e.reduce((e,t)=>e===``?t:K0.test(t)?`${e}
${t}`:J0.test(e)&&Y0.test(t)?e.slice(0,-1)+t:X0.test(e)&&Z0.test(t)?e+t:`${e} ${t}`,``)}function L0(e){let t=e.match(q0)??[],n="`".repeat(Math.max(3,...t.map(e=>e.length+1)));return`${n}
${e}
${n}`}function R0(e){switch(e.type){case`table`:return e.html;case`formula`:return`$$
${e.latex}
$$`;case`heading`:return`${`#`.repeat(e.level)} ${e.lines.map(F0).join(` `)}`;case`code`:return L0(e.code);case`text`:case`figure`:{let t=e.lines.map(F0);return V0.has(e.label)?t.join(`  
`):I0(t)}}}function z0(e,t=!1){return e.filter(e=>t||!B0.has(e.label)).map(R0).filter(e=>e!==``).join(`

`)}var B0,V0,H0,U0,W0,G0,K0,q0,J0,Y0,X0,Z0,Q0=t((()=>{B0=/* @__PURE__ */ new Set([`header`,`header_image`,`footer`,`footer_image`,`number`]),V0=/* @__PURE__ */ new Set([`content`,`algorithm`,`reference`,`unassigned`]),H0=/[&<>]/g,U0=/[\\`*_$<]/g,W0=/^(#{1,6}\s|>)/,G0=/^[\u2022\u25CF\u25AA\u25E6]\s*/,K0=/^(?:- |\d{1,3}[.)] )/,q0=/`+/g,J0=/\p{L}-$/u,Y0=/^\p{Ll}/u,X0=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]$/u,Z0=/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u}));function $0(e,t){let n=Math.min(e.height,t.height),r=Math.min(e.y+e.height,t.y+t.height)-Math.max(e.y,t.y),i=t.x-(e.x+e.width);return r>=nv*n&&i<=tv*n&&i>=-.5*n}function ev(e){let t=[];for(let n of[...e].sort((e,t)=>e.box.x-t.box.x)){let e=t.find(({box:e})=>$0(e,n.box));e?(e.items.push(n),e.box=kg([e.box,n.box])):t.push({box:n.box,items:[n]})}return t}var tv,nv,rv=t((()=>{tv=.3,nv=.6}));function iv(e){let t=``,n=!1;for(let r of e.match(cv)??[]){let e=ov.get(r);if(e!==void 0)t+=e;else if(uv.test(r))t+=` ${r} `;else if(lv.test(r))t+=r;else if(dv.test(r)&&t===``)t=r,n=!0;else if(sv.has(r))t+=` `;else return null}let r=t.replace(pv,` `).trim();return fv.test(r)&&(!n||hv.test(r))?r:null}function av(e,t){let n=iv(e);if(n===null||t.length===0)return!1;let r=new Set(t.flatMap(e=>e.match(mv)??[]));return(n.match(mv)??[]).some(e=>!r.has(e))}var ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv=t((()=>{ov=/* @__PURE__ */ new Map([[`\\pm`,` ± `],[`\\times`,` × `],[`\\leq`,` ≤ `],[`\\le`,` ≤ `],[`\\geq`,` ≥ `],[`\\ge`,` ≥ `],[`\\lt`,` < `],[`\\gt`,` > `],[`\\%`,`%`]]),sv=/* @__PURE__ */ new Set([`\\,`,`\\;`,`\\:`,`\\ `,`\\quad`,`~`]),cv=/\\[A-Za-z]+|\\.|\S/gu,lv=/^[\d.,%()/+-]$/,uv=/^[<>=]$/,dv=/^[A-Za-z]$/,fv=/\d/,pv=/ {2,}/g,mv=/\d[\d.,]*\d|\d/gu,hv=/^[A-Za-z] [<>=\u2264\u2265] /}));function _v(e){let t=0,n=0;for(let r of e)Sv.test(r)&&(n++,xv.test(r)&&t++);return t*2>n}function vv(e){return(e.match(wv)??[]).reverse().join(``)}function yv(e){if(!_v(e))return e;let t=vv(e).replace(Cv,vv);return Array.from(t,e=>Tv.get(e)??e).join(``)}function bv(e){if(!_v(e.map(e=>e.text).join(` `)))return[...e];let t=[],n=[];for(let r of[...e].reverse())xv.test(r.text)?(t.push(...n,r),n=[]):n.unshift(r);return[...t,...n]}var xv,Sv,Cv,wv,Tv,Ev=t((()=>{xv=/[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u,Sv=/\p{L}/u,Cv=/(?:(?![\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}])\p{L}|\p{N})(?:(?:(?![\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}])[\p{L}\p{M}]|\p{N}|[.,:/_@&+'-](?=\p{N}|[A-Za-z]))*)/gu,wv=/\P{M}\p{M}*/gu,Tv=new Map([`()`,`[]`,`{}`,`<>`,`«»`].flatMap(([e,t])=>[[e,t],[t,e]]))}));function Dv(e,t){return e.box.y-t.box.y||e.box.x-t.box.x}function Ov(e,t=Uv){let n=am([...e.filter(e=>!t.has(e))].sort(Dv)).map(e=>bv(e)),r=e.filter(e=>t.has(e)).sort(Sp);return[...n,...r.map(e=>[e])]}function kv(e){return e.x+e.width}function Av(e){let t=vp(e.map(e=>e.box));return new Set(e.filter((e,n)=>t[n]===`vertical`))}function jv(e){return e.map(e=>e.map(e=>e.text).join(` `)).join(`
`)}function Mv(e,t){return Math.hypot(e.x+e.width/2-(t.x+t.width/2),e.y+e.height/2-(t.y+t.height/2))}function Nv(e){return jv(Ov(e.map(e=>e.kind===`formula`?{...e,text:iv(e.text)??`$${e.text}$`}:e)))}function Pv(e,t){let n=new Map(e.map(e=>[e,[]]));for(let r of ev(t)){let t,i=0;for(let n of e){let e=Dg(r.box,n.box);e>i&&([t,i]=[n,e])}if(!t){let n=1/0;for(let i of e){let e=Mv(r.box,i.box);e<n&&([t,n]=[i,e])}}t&&n.get(t)?.push(...r.items)}return e.map(e=>({...e,text:Nv(n.get(e)??[])}))}function Fv(e,t){let n=new Map(e.map(e=>[e,[]])),r=[];for(let i of t){let t,a=0;for(let n of e){let e=Eg(i.box,n.box);e>a&&([t,a]=[n,e])}t&&a>=Hv?n.get(t)?.push(i):r.push(i)}return{held:n,loose:r}}function Iv(e,t,n,r){let{label:i,box:a}=e,o=n.formulas.get(e);if(o&&o.text!==``){let{text:e,confidence:t}=o;return{type:`formula`,label:i,box:a,text:e,latex:e,confidence:t}}let s=Ov(t,r),c=jv(s),l=n.tables.get(e);if(l&&l.cells.length>0){let e=Pv(l.cells,t);return{type:`table`,label:i,box:a,text:c,cells:e,html:P0(e),confidence:l.score}}if(i===`image`||i===`chart`||i===`seal`)return{type:`figure`,label:i,box:a,text:c,lines:s};if(s.length===0)return null;if(i===`doc_title`||i===`paragraph_title`){let e=a.height/s.length;return{type:`heading`,label:i,box:a,text:c,level:i===`doc_title`?1:2,textHeight:e,lines:s}}return i===`algorithm`&&t.every(e=>e.kind===`text`)?{type:`code`,label:i,box:a,text:c,code:S0(s),lines:s}:{type:`text`,label:i,box:a,text:c,lines:s}}function Lv(e,t){return Math.min(e.x+e.width,t.x+t.width)>Math.max(e.x,t.x)}function Rv(e,t){let n=e.y+e.height/2,r=t.findLastIndex(({box:t})=>Lv(t,e)&&t.y+t.height/2<=n);if(r>=0)return r+1;let i=t.findIndex(({box:t})=>Lv(t,e));return i>=0?i:t.length}function zv(e,t){let n=t.findIndex(({box:t})=>kv(t)<=e.x&&Math.min(t.y+t.height,e.y+e.height)>Math.max(t.y,e.y));return n>=0?n:t.length}function Bv(e,t,n,r=Av(t)){let i=e.filter(e=>e.label!==`inline_formula`),{held:a,loose:o}=Fv(i,t),s=i.flatMap(e=>Iv(e,a.get(e)??[],n,r)??[]),c=/* @__PURE__ */ new Map;for(let e of Ov(o,r)){let t=kg(e.map(e=>e.box)),n=r.has(e[0])?zv(t,s):Rv(t,s);c.set(n,[...c.get(n)??[],...e])}let l=[];for(let e=0;e<=s.length;e++){let t=c.get(e);if(t){let e=Ov(t,r),n=kg(t.map(e=>e.box));l.push({type:`text`,label:`unassigned`,box:n,text:jv(e),lines:e})}let n=s[e];n&&l.push(n)}return D0(l)}function Vv(e,t){let n=t(e.box);switch(e.type){case`text`:case`heading`:case`code`:case`figure`:return{...e,box:n,lines:e.lines.map(e=>e.map(e=>({...e,box:t(e.box)})))};case`table`:return{...e,box:n,cells:e.cells.map(e=>({...e,box:t(e.box)}))};case`formula`:return{...e,box:n}}}var Hv,Uv,Wv=t((()=>{Fp(),mm(),M0(),Q0(),rv(),gv(),Ev(),Hv=.5,Uv=/* @__PURE__ */ new Set}));function Gv(e,t,n){return e.y+e.height<=t*n?`header`:e.y>=t*(1-n)?`footer`:null}function Kv(e,t){return Math.max(e.y-(t.y+t.height),t.y-(e.y+e.height))}function qv(e,t){return e.map(n=>{let r=n.label===`unassigned`||n.label===`text`;if(n.type!==`text`||!r||!Jv.test(n.text))return n;let{box:i}=n;return e.every(e=>e===n||Kv(i,e.box)>=i.height*Xv)&&Gv(i,t.height,Yv)?{...n,label:`number`}:n})}var Jv,Yv,Xv,Zv=t((()=>{Jv=/^[^\p{L}\p{N}]*(?:page\s*)?\d{1,4}(?:\s*(?:\/|of)\s*\d{1,4})?[^\p{L}\p{N}]*$/iu,Yv=.08,Xv=1}));function Qv(e){let t=[...e].sort((e,t)=>e-t);return t[t.length>>1]??0}function $v(e){return e.x+e.width}function ey(e){return e.y+e.height}function ty(e,t,n){let r=[];for(let i of[...e].sort((e,t)=>e.box.x-t.box.x)){let e=r.at(-1),a=e?.at(-1),o=a?i.box.x-$v(a.box):1/0,s=n.some(e=>Math.abs(e-i.box.x)<=fy*t),c=o<=uy*t&&!(s&&o>=dy*t);e&&c?e.push(i):r.push([i])}return r}function ny(e,t){let n=[];for(let r of e){if(!cy.has(r.label))continue;let e=t.filter(e=>Eg(e.box,r.box)>=ly);for(let t of Ov(e)){let e=Qv(t.map(e=>e.box.height)),r=kg(t.map(e=>e.box));n.push({items:t,box:r,height:e,parts:ty(t,e,[])})}}return n.sort((e,t)=>e.box.y-t.box.y)}function ry(e,t){let n=ty(e.items,e.height,t),r=[];for(let i of n){let n=i[0].box.x,a=Math.max(...i.map(e=>$v(e.box))),o=t.findIndex(t=>Math.abs(t-n)<=fy*e.height),s=t.some(t=>t>n+fy*e.height&&t<a);if(o<0||s)return null;r.push(o)}return r}function iy({lines:e}){let t=e.slice(1).map(({line:t},n)=>t.box.y-e[n].line.box.y),n=Math.min(...t),r=t.length>0&&Math.max(...t)>=gy*n,i=[];return e.forEach(({columns:e},a)=>{let o=i.at(-1),s=r?t[a-1]<gy*n:!e.includes(0);o&&s?o[1]=a:i.push([a,a])}),i}function ay(e){let t=e.lines.filter(({columns:e})=>e.length>1).length,n=t/e.lines.length;if(e.lines.length<my||t<3||n<hy)return null;let r=iy(e),i=e.lines.map(({line:e})=>e.box),a=kg(i),o=r.map(([e])=>i[e].y),s=[];return r.forEach((t,n)=>{let r=o[n],i=o[n+1]??ey(a);e.starts.forEach((t,o)=>{let c=e.starts[o+1]??$v(a),l={x:t,y:r,width:c-t,height:i-r};s.push({row:n,column:o,rowSpan:1,columnSpan:1,header:!1,box:l})})}),{region:{label:`table`,box:a,score:n},structure:{cells:s,score:n},items:e.lines.flatMap(({line:e})=>e.items)}}function oy(e,t){let n=[],r=null,i=()=>{let e=r&&ay(r);e&&n.push(e),r=null};for(let n of ny(e,t)){if(r){let e=r.lines.at(-1)?.line??n,t=r.starts[0]-fy*n.height,a=$v(kg(r.lines.map(e=>e.line.box)));if($v(n.box)<t||n.box.x>a)continue;let o=n.box.y-e.box.y<=py*Math.max(n.height,e.height)?ry(n,r.starts):null;if(o){r.lines.push({line:n,columns:o});continue}i()}n.parts.length>1&&(r={lines:[{line:n,columns:n.parts.map((e,t)=>t)}],starts:n.parts.map(e=>e[0].box.x)})}return i(),n}function sy(e,t){let n=/* @__PURE__ */ new Map;for(let r of t){let t=e.find(e=>r.items.some(t=>Eg(t.box,e.box)>=ly));t&&n.set(t,[...n.get(t)??[],r.region])}return e.flatMap(e=>[...n.get(e)??[],e])}var cy,ly,uy,dy,fy,py,my,hy,gy,_y=t((()=>{Wv(),cy=/* @__PURE__ */ new Set([`text`,`content`]),ly=.5,uy=2,dy=.5,fy=.6,py=2.5,my=4,hy=.5,gy=1.5}));function vy(e){return e.filter(({text:e,confidence:t})=>t>=Ty&&wy.test(e))}function yy(e){return e.match(Cy)?.length??0}function by(e){let t=Math.max(...e.map(e=>yy(e.text)));if(t===0)return e.reduce((e,t)=>t.confidence>e.confidence?t:e);let n=({text:e,confidence:n})=>n*Math.sqrt(yy(e)/t);return e.reduce((e,t)=>n(t)>n(e)?t:e)}async function xy(e,t,n,r){if(t.length===0)return[];let i=t.map(e=>e.box),a=[];for(let t of n)a.push(...await t.read(e,i,r));return t.map(e=>{let{text:t,confidence:n}=by([e,...a.filter(t=>Dg(t.box,e.box)>Sy)]);return{...e,text:t,confidence:n}})}var Sy,Cy,wy,Ty,Ey=t((()=>{Sy=.5,Cy=/[\p{L}\p{M}\p{N}]/gu,wy=/[\u05D0-\u05EA]/u,Ty=.9}));function Dy(e,t,n){let r=n[t]??e!==null;if(r&&e===null)throw Error(`The "${t}" stage is not loaded. Construct the service without \`document: { ${t}: false }\`.`);return r?e:null}function Oy(e,t){return Eg(e.box,t)>=zy}async function ky(e,t){return(await e.read(t,await e.detect(t),{})).reduce((e,{text:t,confidence:n})=>e+n*yy(t),0)}function Ay(e,t){return t.some(t=>Og(e,t.box)||Og(t.box,e))}function jy(e){let t=vp(e.map(e=>e.box));return e.map((e,n)=>({...e,direction:t[n]??`horizontal`}))}function My(e){for(let t of e){let{box:e}=t;if(![e.x,e.y,e.width,e.height].every(Number.isFinite))throw Error(`textLines returned a line whose box is not finite: ${JSON.stringify(e)}.`);if(t.text!==void 0&&!Number.isFinite(t.confidence))throw Error(`textLines returned the line "${t.text}" without a confidence.`)}}function Ny(e,t){return(e.known??[]).filter(e=>Oy(e,t)).map(e=>e.text)}var Py,Fy,Iy,Ly,Ry,zy,By=t((()=>{Qh(),b0(),Fp(),mm(),Wv(),Zv(),Q0(),_y(),gv(),Ey(),Py=class{platform;stages;constructor(e,t){this.platform=e,this.stages=t}async run(e,t,n={}){let r=Dy(this.stages.tables,`tables`,n),i=Dy(this.stages.formulas,`formulas`,n),a=await this.makeUpright(e,t,n),o=a.canvas===e,s=await this.stages.layout.run(a.canvas),c=/* @__PURE__ */ new Map,l=[];if(i)for(let e of s){if(e.label!==`display_formula`&&e.label!==`inline_formula`||n.readFormula?.({region:e,regions:s,sameFrame:o})===!1)continue;let{latex:r,confidence:u}=await i.run(a.canvas,e.box);if(r===``||av(r,Ny(t,e.box)))continue;let d={text:r,confidence:u,box:e.box};c.set(e,d),e.label===`inline_formula`&&l.push({...d,kind:`formula`})}let u=[...c.keys()].map(e=>e.box),d=await this.readText({canvas:a.canvas,sameFrame:o,regions:s,formulasRead:u},t,n),f=/* @__PURE__ */ new Map;if(r)for(let e of s)e.label===`table`&&f.set(e,await r.run(a.canvas,e.box));let p=d.map(e=>({...rm(e),kind:`text`})),m=[...p,...l],h=/* @__PURE__ */ new Set([...p.filter((e,t)=>d[t]?.direction===`vertical`),...Av(m)]),g=r?oy(s,m):[];for(let e of g)f.set(e.region,e.structure);let _=qv(Bv(sy(s,g),m,{tables:f,formulas:c},h),a.canvas);return{markdown:z0(_,n.includeFurniture),text:_.map(e=>e.text).join(`
`),blocks:_.map(e=>Vv(e,a.toSource)),rotation:a.turn,skew:a.skew}}async makeUpright(e,t,n){if(t.known)return{canvas:e,turn:0,skew:0,toSource:e=>e};let r=Dy(this.stages.orientation,`orientation`,n),i={canvas:e,turn:0,skew:0,toSource:e=>e};if(i=await this.turnUpright(i,r,t),n.deskew??this.stages.deskew){let{degrees:e,gain:n}=f0(this.platform,i.canvas);if(Math.abs(e)>=Iy&&n>=Ly){let{toSource:n}=i,a=p0(this.platform,i.canvas,e,`#ffffff`);i={...i,canvas:a.canvas,skew:e,toSource:e=>n(a.boxToSource(e))},Math.abs(e)>=Ry&&(i=await this.turnUpright(i,r,t))}}let a=await t.unwarp(i.canvas);if(a?.status!==`unwarped`)return i;let{toSource:o}=i;return{...i,canvas:a.canvas,toSource:e=>o(a.mapping.boxToSource(e))}}async turnUpright(e,t,n){let r=await t?.classify(e.canvas);if(!r||r.turn===0||r.score<Fy)return e;let{turn:i}=r,a=Yh(this.platform,e.canvas,i);if(i===180){let t=await ky(n,e.canvas);if(await ky(n,a)<=t)return e}let o={width:e.canvas.width,height:e.canvas.height};return{...e,canvas:a,turn:Jh(e.turn,i),toSource:t=>e.toSource(Xh(t,i,o))}}async readText(e,t,n){let{formulasRead:r}=e,i=jy((t.known??[]).filter(e=>!r.some(t=>Oy(e,t)))),a=this.hideBoxes(e.canvas,r),o=[],s,c=e=>!Ay(e.box,i)&&!r.some(t=>Oy(e,t));if(n.textLines){let t=await n.textLines({...e,canvas:a});My(t);let r=jy(t).filter(c);o=r.filter(e=>e.text!==void 0),s=r.filter(e=>e.text===void 0).map(({box:e,direction:t})=>({box:e,direction:t}))}else s=(await t.detect(a)).filter(c);let l=Dy(this.stages.textlineOrientation,`textlineOrientation`,n),u=l?{alternateCrops:e=>l.alternates(e)}:{},d=s.length>0?await t.read(a,s,u):[];return[...i,...o,...d]}hideBoxes(e,t){if(t.length===0)return e;let n=this.platform.createCanvas(e.width,e.height),r=n.getContext(`2d`);r.drawImage(e,0,0),r.fillStyle=`#ffffff`;for(let e of t)r.fillRect(e.x,e.y,e.width,e.height);return n}},Fy=.6,Iy=1,Ly=1.1,Ry=15,zy=.5}));function Vy(e){let t=dp(e);for(;t.at(-1)===``;)t.pop();return t}async function Hy(e,t,n,r){let{document:i={},model:a={}}=t,o=[],s=async()=>{for(let e of o.splice(0))await e.release()},c=async(e,t,i)=>{let a=await r(new Uint8Array(await n(t,i)),e);return o.push(a),a};try{let r=new b1(e,await c(`layout`,a.layout,uf)),o=i.orientation===!1?null:new $h(e,await c(`orientation`,a.orientation,ff)),l=i.textlineOrientation===!1?null:new eg(e,await c(`textlineOrientation`,a.textlineOrientation,pf)),u=null;if(i.tables!==!1){let t=await c(`table`,a.table,mf);u=new Q1(e,t,488)}if(u&&i.tables===`accurate`){let{structure:t,cells:n}=hf,r=await c(`accurateTable`,a.accurateTable,t),i=await c(`tableCells`,a.tableCells,n);u=new P1(new Q1(e,r,512),new L1(e,i),u)}let d=null;if(i.formulas!==!1){let t=await c(`formulaEncoder`,a.formulaEncoder,_f.encoder),r=await c(`formulaDecoder`,a.formulaDecoder,_f.decoder),i=a.formulaDecoderWithPast!==void 0||a.formulaDecoder===void 0;d=new K_(e,t,i?{kind:`cached`,first:r,next:await c(`formulaDecoder`,a.formulaDecoderWithPast,_f.decoderWithPast)}:{kind:`full`,session:r},n1(await n(a.formulaTokenizer,_f.tokenizer)))}let f=[];for(let r of i.scripts??[]){if(r===`hebrew`){let{encoder:t,step:r,characters:i}=gf,a=new n0(e,await c(`recognition`,void 0,t),await c(`recognition`,void 0,r),Vy(await n(void 0,i)));f.push({read:async(e,t)=>vy(await a.run(e,t))});continue}let{recognition:i,charactersDictionary:a}=Kf[r],o=dp(await n(void 0,a)),s=new V_(e,await c(`recognition`,void 0,i),{...t.recognition,recBatchSize:1},t.debugging,t.processing?.engine);f.push({read:async(e,t,n)=>(await s.run(e,[...t],o,`per-box`,{minimumConfidence:0},n)).map(e=>({...e,text:yv(e.text)}))})}let p=i.deskew??!0;return{pipeline:new Py(e,{layout:r,orientation:o,textlineOrientation:l,tables:u,formulas:d,deskew:p}),orientation:o,scripts:f,release:s}}catch(e){throw await s(),e}}var Uy=t((()=>{qf(),mp(),U_(),Q_(),i1(),k1(),lg(),F1(),H1(),e0(),l0(),By(),Ev(),Ey()})),Wy,Gy=t((()=>{ap(),Fh(),Bh(),Zp(),Dm(),qf(),lg(),Pm(),Jg(),o_(),Uy(),Ey(),Ev(),Wy=class extends Ph{document=null;pageOrientation=null;isInitialized(){return super.isInitialized()&&(!this.options.document?.enabled||this.document!==null)&&(!this.needsOwnClassifier()||this.pageOrientation!==null)}async destroy(){await super.destroy(),await this.document?.release(),this.document=null,await this.pageOrientation?.session.release(),this.pageOrientation=null}needsOwnClassifier(){let{pageOrientation:e,document:t}=this.options;return e?.enabled?!(t?.enabled&&t.orientation!==!1):!1}async initializePageOrientation(e,t){if(!this.needsOwnClassifier()||this.pageOrientation)return;let n=await e(this.options.model?.orientation,ff),r=await t(new Uint8Array(n),`orientation`);this.pageOrientation={service:new $h(this.platform,r),session:r},this.log(`Page orientation model loaded`)}async orient(e){let t=this.pageOrientation?.service??this.document?.orientation;if(!t)throw Error("Page orientation is not available on this service. Construct it with `pageOrientation: { enabled: true }` and call initialize().");let{turn:n,score:r}=await t.classify(await Tm(this.platform,e));return{rotation:n,confidence:r}}async initializeDocument(e,t){this.options.document?.enabled&&(await this.document?.release(),this.document=await Hy(this.platform,this.options,e,t),this.log(`Document models loaded successfully`))}requireDocument(){if(!this.document)throw Error("The document pipeline is not available on this service. Construct it with `document: { enabled: true }` and call initialize().");return this.document}async recognizeDocument(e,t){return this.requireDocument(),this.runDocument(await Tm(this.platform,e),null,t)}async recognizeDocumentPage(e,t){this.requireDocument();let n=this.platform.createCanvas(e.width,e.height),r=n.getContext(`2d`),i=r.createImageData(e.width,e.height);i.data.set(e.data),r.putImageData(i,0,0);let a=e.knownText??null,o=a&&await this.isOnPage(n,a)?await this.correctText(n,a,e):null;return{...await this.runDocument(n,o,t),textSource:o?`known`:`ocr`}}async isOnPage(e,t){let{detector:n,recognitor:r}=this.requireReaders(),i=this.options.recognition?.charactersDictionary??[],a=Zg(await n.run(e),t,i);if(a.length===0)return!0;let o=Qg(a,await r.run(e,a.map(e=>e.box),i,`per-box`));return o||this.log(`The known text does not match the page; reading the page instead`),o}correctText(e,t,n){let{recognitor:r}=this.requireReaders(),i=this.options.recognition?.charactersDictionary;return Gg(t,n,t=>r.run(e,t,i,`per-box`))}requireReaders(){let{detector:e,recognitor:t}=this;if(!e||!t)throw Error(`The service is not initialized. Call initialize() first.`);return{detector:e,recognitor:t}}async runDocument(e,t,n){return this.requireDocument().pipeline.run(e,{known:t,unwarp:e=>this.runUnwarping(e,n?.unwarp),detect:e=>this.requireReaders().detector.runLines(e),read:(e,t,n)=>this.readDocumentText(e,t,n)},n)}async readDocumentText(e,t,n){let{scripts:r}=this.requireDocument(),{recognition:i}=this.options,{recognitor:a}=this.requireReaders(),o=i?.charactersDictionary,s=e=>e.map(e=>({...e,text:yv(e.text)}));return r.length===0?s(await a.runLines(e,t,o,`per-box`,void 0,n)):Ih(await xy(e,s(await a.runLines(e,t,o,`per-box`,{minimumConfidence:0},n)),r,n),i?.minimumConfidence??Xf.minimumConfidence??0)}async batchRecognizeDocument(e,t){return Jp(e,t,km(this.options),e=>this.recognizeDocument(e,t))}async*batchRecognizeDocumentStream(e,t){yield*Yp(e,t,km(this.options),e=>this.recognizeDocument(e,t))}}}));function Ky(e){Yy=e}function qy(){if(!Yy)throw Error(`No canvas platform registered. Import "ppu-ocv" (Node), "ppu-ocv/web" (browser), "ppu-ocv/canvas" (Node canvas-only), "ppu-ocv/canvas-web" (browser canvas-only), or "ppu-ocv/canvas-mobile" (React Native / Skia) to auto-register.`);return Yy}function Jy(e){return typeof e==`object`&&!!e&&typeof e.getContext==`function`&&typeof e.width==`number`&&typeof e.height==`number`}var Yy,Xy=t((()=>{Yy=null})),Zy,Qy=t((()=>{Zy={createCanvas(e,t){if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);if(typeof document<`u`){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}throw Error(`No canvas implementation available in this environment.`)},async loadImage(e){let t;if(e instanceof ArrayBuffer)t=new Blob([e]);else if(typeof e==`string`)t=await(await fetch(e)).blob();else throw Error(`loadImage: unsupported source type`);let n=await createImageBitmap(t),r=Zy.createCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),n.close(),r},isCanvas(e){return typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas}}})),$y,e2=t((()=>{Xy(),$y=class e{static _baseInstance=null;step=0;constructor(){}static getInstance(){return e._baseInstance||=new e,e._baseInstance}crop(e){let{bbox:t,canvas:n}=e,r=qy().createCanvas(t.x1-t.x0,t.y1-t.y0);return r.getContext(`2d`).drawImage(n,t.x0,t.y0,t.x1-t.x0,t.y1-t.y0,0,0,r.width,r.height),r}isDirty(e){let{canvas:t,threshold:n=127.5,majorColorThreshold:r=.97}=e,i=0,a=0,o=this.crop({bbox:{x0:t.width*.1,y0:t.height*.1,x1:t.width*.9,y1:t.height*.9},canvas:t}),s=o.getContext(`2d`).getImageData(0,0,o.width,o.height).data;for(let e=0;e<s.length;e+=4){let t=s[e],r=s[e+1],o=s[e+2];t>=n&&r>=n&&o>=n?i++:a++}return Math.max(i,a)/(a+i)<r}drawLine(e){let{ctx:t,x:n,y:r,width:i,height:a,lineWidth:o=2,color:s=`blue`}=e;t.beginPath(),t.strokeStyle=s,t.lineWidth=o,t.strokeRect(n,r,i,a),t.closePath()}drawContour(e){let{ctx:t,contour:n,strokeStyle:r=`red`,lineWidth:i=2}=e,a=n.data32S;if(!(a.length<4)){t.strokeStyle=r,t.lineWidth=i,t.beginPath(),t.moveTo(a[0]??0,a[1]??0);for(let e=2;e<a.length;e+=2)t.lineTo(a[e]??0,a[e+1]??0);t.closePath(),t.stroke()}}}}));async function t2(e){return Jy(e)?e:qy().loadImage(e)}async function n2(e){if(e instanceof ArrayBuffer)return e;if(typeof e.toBuffer==`function`){let t=e.toBuffer(`image/png`),n=new ArrayBuffer(t.byteLength);return new Uint8Array(n).set(new Uint8Array(t)),n}let t=e.toBlob;if(typeof t==`function`)return(await new Promise((n,r)=>{t.call(e,e=>e?n(e):r(/* @__PURE__ */ Error(`toBlob returned null`)),`image/png`)})).arrayBuffer();if(typeof e.convertToBlob==`function`)return(await e.convertToBlob({type:`image/png`})).arrayBuffer();if(typeof e.toDataURL==`function`){let t=e.toDataURL(`image/png`).replace(/^data:image\/png;base64,/,``),n=atob(t),r=new ArrayBuffer(n.length),i=new Uint8Array(r);for(let e=0;e<n.length;e++)i[e]=n.charCodeAt(e);return r}let n=e.getContext(`2d`).getImageData(0,0,e.width,e.height),r=new ArrayBuffer(n.data.byteLength);return new Uint8Array(r).set(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength)),r}var r2=t((()=>{Xy()}));function i2(e,t,n,r={}){let{foreground:i=`light`,thresh:a=127,minArea:o=1,maxArea:s=1/0,padding:c,scale:l=1}=r,u=new Uint8Array(t*n),d=[],f=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],p=t=>{let n=e[t]??0;return i===`light`?n>a:n<=a};for(let e=0;e<n;e++)for(let r=0;r<t;r++){let i=e*t+r;if(u[i]||(u[i]=1,!p(i*4)))continue;let a=[i],m=r,h=r,g=e,_=e,v=0;for(;a.length>0;){let e=a.pop();if(e===void 0)break;v++;let r=e%t,i=(e-r)/t;r<m?m=r:r>h&&(h=r),i<g?g=i:i>_&&(_=i);for(let[e,o]of f){let s=r+e,c=i+o;if(s<0||s>=t||c<0||c>=n)continue;let l=c*t+s;u[l]||(u[l]=1,p(l*4)&&a.push(l))}}if(v>=o&&v<=s){let e=m,r=g,i=h+1,a=_+1;if(c){let o=a-r,s=Math.round(o*(c.vertical??0)),l=Math.round(o*(c.horizontal??0));e=Math.max(0,e-l),r=Math.max(0,r-s),i=Math.min(t,i+l),a=Math.min(n,a+s)}l!==1&&(e=Math.max(0,Math.round(e*l)),r=Math.max(0,Math.round(r*l)),i=Math.round(i*l),a=Math.round(a*l)),d.push({bbox:{x0:e,y0:r,x1:i,y1:a},area:v})}}return d}var a2,o2=t((()=>{Xy(),r2(),a2=class{_canvas;constructor(e){this._canvas=e}get width(){return this._canvas.width}get height(){return this._canvas.height}resize(e){let{width:t,height:n}=e,r=qy().createCanvas(t,n);return r.getContext(`2d`).drawImage(this._canvas,0,0,t,n),this._canvas=r,this}grayscale(){let{width:e,height:t}=this._canvas,n=this._canvas.getContext(`2d`).getImageData(0,0,e,t),r=n.data;for(let e=0;e<r.length;e+=4){let t=Math.round(.299*(r[e]??0)+.587*(r[e+1]??0)+.114*(r[e+2]??0));r[e]=t,r[e+1]=t,r[e+2]=t}let i=qy().createCanvas(e,t);return i.getContext(`2d`).putImageData(n,0,0),this._canvas=i,this}convert(e={}){let{alpha:t=1,beta:n=0}=e;if(t===1&&n===0)return this;let{width:r,height:i}=this._canvas,a=this._canvas.getContext(`2d`).getImageData(0,0,r,i),o=a.data;for(let e=0;e<o.length;e+=4)o[e]=Math.round((o[e]??0)*t+n),o[e+1]=Math.round((o[e+1]??0)*t+n),o[e+2]=Math.round((o[e+2]??0)*t+n);let s=qy().createCanvas(r,i);return s.getContext(`2d`).putImageData(a,0,0),this._canvas=s,this}invert(){let{width:e,height:t}=this._canvas,n=this._canvas.getContext(`2d`).getImageData(0,0,e,t),r=n.data;for(let e=0;e<r.length;e+=4)r[e]=255-(r[e]??0),r[e+1]=255-(r[e+1]??0),r[e+2]=255-(r[e+2]??0);let i=qy().createCanvas(e,t);return i.getContext(`2d`).putImageData(n,0,0),this._canvas=i,this}threshold(e={}){let{thresh:t=127,maxValue:n=255}=e,{width:r,height:i}=this._canvas,a=this._canvas.getContext(`2d`).getImageData(0,0,r,i),o=a.data;for(let e=0;e<o.length;e+=4){let r=(o[e]===o[e+1]&&o[e+1]===o[e+2]?o[e]??0:Math.round(.299*(o[e]??0)+.587*(o[e+1]??0)+.114*(o[e+2]??0)))>t?n:0;o[e]=r,o[e+1]=r,o[e+2]=r}let s=qy().createCanvas(r,i);return s.getContext(`2d`).putImageData(a,0,0),this._canvas=s,this}border(e={}){let{size:t=10,color:n=`white`}=e,{width:r,height:i}=this._canvas,a=qy().createCanvas(r+t*2,i+t*2),o=a.getContext(`2d`);return o.fillStyle=n,o.fillRect(0,0,a.width,a.height),o.drawImage(this._canvas,t,t),this._canvas=a,this}rotate(e){let{angle:t,cx:n=this._canvas.width/2,cy:r=this._canvas.height/2}=e;if(t===0)return this;let{width:i,height:a}=this._canvas,o=qy().createCanvas(i,a),s=o.getContext(`2d`);return s.save(),s.translate(n,r),s.rotate(-t*Math.PI/180),s.drawImage(this._canvas,-n,-r),s.restore(),this._canvas=o,this}findRegions(e={}){let{width:t,height:n}=this._canvas;return i2(this._canvas.getContext(`2d`).getImageData(0,0,t,n).data,t,n,e)}toCanvas(){return this._canvas}static async prepareCanvas(e){return t2(e)}static async prepareBuffer(e){return n2(e)}}})),s2=t((()=>{Xy(),Qy(),e2(),o2(),Ky(Zy)}));function c2(){return`https://cdn.jsdelivr.net/npm/onnxruntime-web@${k.versions.web??k.versions.common}/dist/`}function l2(){return typeof globalThis.WorkerGlobalScope==`function`}function u2(){(typeof window<`u`||l2())&&!k.wasm.wasmPaths&&(k.wasm.wasmPaths=c2())}async function d2(){if(typeof navigator>`u`)return!1;let e=navigator;if(!e.gpu||typeof e.gpu.requestAdapter!=`function`)return!1;try{return await e.gpu.requestAdapter()!=null}catch{return!1}}async function f2(){return await d2()?[`webgpu`,`wasm`]:[`wasm`]}var p2,m2=t((()=>{of(),s2(),p2=class{pathSeparator=`/`;ort=s;createCanvas(e,t){let n=qy().createCanvas(e,t);return n.getContext.bind(n)(`2d`,{willReadFrequently:!0}),n}isCanvas(e){return!!e&&typeof e.getContext==`function`}async loadResource(e,t){if(e instanceof ArrayBuffer)return e;let n=typeof e==`string`?e:t,r=await fetch(n,{referrerPolicy:`no-referrer`});if(!r.ok)throw Error(`Failed to fetch resource from ${n}`);return r.arrayBuffer()}async saveDebugImage(e,t,n){return Promise.resolve()}canvas={prepareCanvas:e=>a2.prepareCanvas(e),createProcessor:e=>new a2(e),getToolkit:()=>$y.getInstance()}},u2()})),h2,g2=t((()=>{Vp(),m2(),h2=class extends Bp{constructor(e,t={},n={}){super(new p2,e,t,n,`canvas-native`)}}}));function _2(e,t=typeof window<`u`&&!l2()){return t?{mainThreadYieldMs:10,...e}:e}var v2,y2=t((()=>{ap(),U_(),m2(),v2=class extends V_{constructor(e,t={},n={}){super(new p2,e,_2(t),n,`canvas-native`)}}})),b2,x2,S2=t((()=>{of(),Gy(),qf(),mp(),g2(),m2(),y2(),b2={graphOptimizationLevel:`all`},x2=class extends Wy{constructor(e){super(new p2,e),(this.options.session===void 0||Object.keys(this.options.session).length===0)&&(this.options.session=b2)}async initSessions(){throw Error(`Initialization is handled proactively in PaddleOcrService. Call initialize() instead.`)}async _loadResource(e,t){if(e instanceof ArrayBuffer)return this.log(`Loading resource from ArrayBuffer`),e;let n=typeof e==`string`?e:t;return this.log(`Fetching resource from URL: ${n}`),up(n)}async _resolveSessionExecutionProviders(){let e=this.options.session??{};if(e.executionProviders&&e.executionProviders.length>0){this.log(`Using user-provided executionProviders: ${JSON.stringify(e.executionProviders)}`);return}let t=await f2();this.options.session={...e,executionProviders:t},this.log(`Resolved executionProviders: ${JSON.stringify(t)}`)}_createSession(e,t){return this.openSession(s,e,t,e=>console.warn(`[PaddleOcrService] ${e}`))}async initialize(){try{this.log(`Initializing PaddleOcrService (Web)...`),await this._resolveSessionExecutionProviders(),await Promise.all([this.textEnabled()?this.initializeText():Promise.resolve(),this.initializeUnwarping((e,t)=>this._loadResource(e,t),(e,t)=>this._createSession(e,t)),this.initializeDocument((e,t)=>this._loadResource(e,t),(e,t)=>this._createSession(e,t)),this.initializePageOrientation((e,t)=>this._loadResource(e,t),(e,t)=>this._createSession(e,t))])}catch(e){throw console.error(`Failed to initialize PaddleOcrService Web:`,e),e}}async initializeText(){let[e,t,n]=await Promise.all([this._loadResource(this.options.model?.detection,Gf.detection),this._loadResource(this.options.model?.recognition,Gf.recognition),this._loadResource(this.options.model?.charactersDictionary,Gf.charactersDictionary)]),[r,i]=await Promise.all([this._createSession(new Uint8Array(e),`detection`),this._createSession(new Uint8Array(t),`recognition`)]);this.detectionSession=r,this.recognitionSession=i,this.options.model&&(this.options.model.detection=e),this.options.model&&(this.options.model.recognition=t),this.log(`Detection ONNX model loaded successfully
	input: ${r.inputNames}
	output: ${r.outputNames}`),this.log(`Recognition ONNX model loaded successfully
	input: ${i.inputNames}
	output: ${i.outputNames}`);let a=dp(n);if(a.length===0)throw Error(`Character dictionary is empty or could not be loaded.`);this.options.model&&(this.options.model.charactersDictionary=n),this.options.recognition&&(this.options.recognition.charactersDictionary=a),this.log(`Character dictionary loaded with ${a.length} entries.`),this.detector=new h2(r,this.options.detection,this.options.debugging),this.recognitor=new v2(i,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.detection=void 0),this.options.model&&(this.options.model.recognition=void 0)}async changeDetectionModel(e){this.log(`Changing detection model...`);let t=await this._loadResource(e,Gf.detection);await this.detectionSession?.release(),this.detectionSession=await this._createSession(new Uint8Array(t),`detection`),this.detector=new h2(this.detectionSession,this.options.detection,this.options.debugging),this.options.model&&(this.options.model.detection=t),this.log(`Detection model changed successfully.`)}async changeRecognitionModel(e){this.log(`Changing recognition model...`);let t=await this._loadResource(e,Gf.recognition);await this.recognitionSession?.release(),this.recognitionSession=await this._createSession(new Uint8Array(t),`recognition`),this.recognitor=new v2(this.recognitionSession,this.options.recognition,this.options.debugging),this.options.model&&(this.options.model.recognition=t),this.log(`Recognition model changed successfully.`)}async changeTextDictionary(e){this.log(`Changing text dictionary...`);let t=await this._loadResource(e,Gf.charactersDictionary),n=dp(t);if(n.length===0)throw Error(`Character dictionary is empty or could not be loaded.`);this.options.model&&(this.options.model.charactersDictionary=t),this.options.recognition&&(this.options.recognition.charactersDictionary=n),this.log(`Character dictionary changed successfully with ${n.length} entries.`)}async recognize(e,t){return super.recognize(e,t)}}}));async function C2(e,t){let n=e();try{return await n.initialize(),await t(n)}finally{await n.destroy()}}function w2(e){if(!e)return{paddle:{},perCall:{}};let{model:t,detection:n,recognition:r,debugging:i,session:a,sessions:o,processing:s,text:c,unwarping:l,pageOrientation:u,document:d,...f}=e;return{paddle:{model:t,detection:n,recognition:r,debugging:i,session:a,sessions:o,processing:s,text:c,unwarping:l,pageOrientation:u,document:d},perCall:f}}var T2=/* @__PURE__ */ n({ACCURATE_TABLE_MODEL:()=>hf,ARBDR_MODEL:()=>lf,DEFAULT_DEBUGGING_OPTIONS:()=>Jf,DEFAULT_DETECTION_OPTIONS:()=>Yf,DEFAULT_DOCUMENT_OPTIONS:()=>rp,DEFAULT_MODEL:()=>Wf,DEFAULT_MODEL_URLS:()=>Gf,DEFAULT_PADDLE_OPTIONS:()=>ip,DEFAULT_PAGE_ORIENTATION_OPTIONS:()=>tp,DEFAULT_PROCESSING_ENGINE:()=>Qf,DEFAULT_PROCESSING_OPTIONS:()=>$f,DEFAULT_RECOGNITION_OPTIONS:()=>Xf,DEFAULT_TEXT_OPTIONS:()=>ep,DEFAULT_UNWARPING_OPTIONS:()=>np,DICT_BASE_URL:()=>$,DOCUMENT_MODEL_URLS:()=>vf,DetectionService:()=>h2,FORMULA_MODEL:()=>_f,HEBREW_MODEL:()=>gf,LAYOUT_MODEL_URL:()=>uf,LAYOUT_V4_MODEL_URL:()=>df,MODEL_BASE_URL:()=>Q,MODEL_PRESETS:()=>Kf,PAGE_ORIENTATION_MODEL_URL:()=>ff,PaddleOcrService:()=>x2,RecognitionService:()=>v2,TABLE_MODEL_URL:()=>mf,TEXTLINE_ORIENTATION_MODEL_URL:()=>pf,UNWARPING_MODEL_URL:()=>cf,V3_JAPANESE_MOBILE_MODEL:()=>Nf,V3_MOBILE_MODEL:()=>Mf,V4_EN_MOBILE_MODEL:()=>Of,V4_MOBILE_MODEL:()=>kf,V4_SERVER_DOC_MODEL:()=>jf,V4_SERVER_MODEL:()=>Af,V5_ARABIC_MOBILE_MODEL:()=>Pf,V5_CYRILLIC_MOBILE_MODEL:()=>Ff,V5_DEVANAGARI_MOBILE_MODEL:()=>If,V5_EN_MOBILE_INT8_MODEL:()=>wf,V5_EN_MOBILE_MODEL:()=>Cf,V5_EN_SERVER_MODEL:()=>Tf,V5_ESLAV_MOBILE_MODEL:()=>Rf,V5_GREEK_MOBILE_MODEL:()=>Lf,V5_KOREAN_MOBILE_MODEL:()=>zf,V5_LATIN_MOBILE_MODEL:()=>Bf,V5_MOBILE_MODEL:()=>Ef,V5_SERVER_MODEL:()=>Df,V5_TAMIL_MOBILE_MODEL:()=>Vf,V5_TELUGU_MOBILE_MODEL:()=>Hf,V5_THAI_MOBILE_MODEL:()=>Uf,V6_MEDIUM_MODEL:()=>xf,V6_SMALL_MODEL:()=>bf,V6_TINY_MODEL:()=>Sf,detect:()=>D2,getDefaultWebExecutionProviders:()=>f2,isWebGpuAvailable:()=>d2,isWebWorker:()=>l2,ocr:()=>E2,ocrDocument:()=>O2});function E2(e,t){let{paddle:n,perCall:r}=w2(t);return C2(()=>new x2(n),t=>r.flatten?t.recognize(e,{...r,flatten:!0}):t.recognize(e,{...r,flatten:!1}))}function D2(e,t){let{paddle:n,perCall:r}=w2(t);return C2(()=>new x2(n),t=>t.detect(e,r))}function O2(e,t){let{paddle:n,perCall:r}=w2(t);return C2(()=>new x2({...n,document:{...n.document,enabled:!0}}),t=>t.recognizeDocument(e,r))}var k2=t((()=>{qf(),S2(),g2(),y2(),m2(),ap()}));let A2=null;function j2(e){self.postMessage(e)}self.onmessage=async e=>{let t=e.data;try{if(t.type===`init`){if(A2){j2({type:`ready`});return}j2({type:`stage`,stage:o.INIT});let e=await Promise.resolve().then(()=>(of(),s));e.env.wasm.wasmPaths=t.ortBase;let{PaddleOcrService:n}=await Promise.resolve().then(()=>(k2(),T2));A2=new n({model:{detection:t.modelBase+a.detection,recognition:t.modelBase+a.recognition,charactersDictionary:t.modelBase+a.charactersDictionary}}),await A2.initialize(),j2({type:`ready`});return}if(t.type===`recognize`){if(!A2)throw Error(`OCR 引擎尚未初始化`);j2({type:`stage`,stage:o.RECOGNIZING});let e=await A2.recognize(t.buffer);j2({type:`result`,id:t.id,text:e.text.trim(),confidence:Math.round(e.confidence*100)})}}catch(e){let n=e instanceof Error?e.message:String(e);j2({type:`error`,id:t.type===`recognize`?t.id:null,message:n})}}})();