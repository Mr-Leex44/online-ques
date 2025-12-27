var vt=Object.defineProperty;var De=e=>{throw TypeError(e)};var yt=(e,t,n)=>t in e?vt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var p=(e,t,n)=>yt(e,typeof t!="symbol"?t+"":t,n),Pe=(e,t,n)=>t.has(e)||De("Cannot "+n);var o=(e,t,n)=>(Pe(e,t,"read from private field"),n?n.call(e):t.get(e)),m=(e,t,n)=>t.has(e)?De("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),f=(e,t,n,r)=>(Pe(e,t,"write to private field"),r?r.call(e,n):t.set(e,n),n),b=(e,t,n)=>(Pe(e,t,"access private method"),n);var Me=(e,t,n,r)=>({set _(i){f(e,t,i,n)},get _(){return o(e,t,r)}});var Be=(e,t,n)=>(r,i)=>{let s=-1;return a(0);async function a(d){if(d<=s)throw new Error("next() called multiple times");s=d;let l,c=!1,h;if(e[d]?(h=e[d][0][0],r.req.routeIndex=d):h=d===e.length&&i||void 0,h)try{l=await h(r,()=>a(d+1))}catch(u){if(u instanceof Error&&t)r.error=u,l=await t(u,r),c=!0;else throw u}else r.finalized===!1&&n&&(l=await n(r));return l&&(r.finalized===!1||c)&&(r.res=l),r}},xt=Symbol(),At=async(e,t=Object.create(null))=>{const{all:n=!1,dot:r=!1}=t,s=(e instanceof rt?e.raw.headers:e.headers).get("Content-Type");return s!=null&&s.startsWith("multipart/form-data")||s!=null&&s.startsWith("application/x-www-form-urlencoded")?Et(e,{all:n,dot:r}):{}};async function Et(e,t){const n=await e.formData();return n?Tt(n,t):{}}function Tt(e,t){const n=Object.create(null);return e.forEach((r,i)=>{t.all||i.endsWith("[]")?qt(n,i,r):n[i]=r}),t.dot&&Object.entries(n).forEach(([r,i])=>{r.includes(".")&&(jt(n,r,i),delete n[r])}),n}var qt=(e,t,n)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(n):e[t]=[e[t],n]:t.endsWith("[]")?e[t]=[n]:e[t]=n},jt=(e,t,n)=>{let r=e;const i=t.split(".");i.forEach((s,a)=>{a===i.length-1?r[s]=n:((!r[s]||typeof r[s]!="object"||Array.isArray(r[s])||r[s]instanceof File)&&(r[s]=Object.create(null)),r=r[s])})},Je=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},Rt=e=>{const{groups:t,path:n}=kt(e),r=Je(n);return Ct(r,t)},kt=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(n,r)=>{const i=`@${r}`;return t.push([i,n]),i}),{groups:t,path:e}},Ct=(e,t)=>{for(let n=t.length-1;n>=0;n--){const[r]=t[n];for(let i=e.length-1;i>=0;i--)if(e[i].includes(r)){e[i]=e[i].replace(r,t[n][1]);break}}return e},qe={},It=(e,t)=>{if(e==="*")return"*";const n=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(n){const r=`${e}#${t}`;return qe[r]||(n[2]?qe[r]=t&&t[0]!==":"&&t[0]!=="*"?[r,n[1],new RegExp(`^${n[2]}(?=/${t})`)]:[e,n[1],new RegExp(`^${n[2]}$`)]:qe[r]=[e,n[1],!0]),qe[r]}return null},_e=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,n=>{try{return t(n)}catch{return n}})}},St=e=>_e(e,decodeURI),Ze=e=>{const t=e.url,n=t.indexOf("/",t.indexOf(":")+4);let r=n;for(;r<t.length;r++){const i=t.charCodeAt(r);if(i===37){const s=t.indexOf("?",r),a=t.slice(n,s===-1?void 0:s);return St(a.includes("%25")?a.replace(/%25/g,"%2525"):a)}else if(i===63)break}return t.slice(n,r)},Ot=e=>{const t=Ze(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ne=(e,t,...n)=>(n.length&&(t=ne(t,...n)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),et=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),n=[];let r="";return t.forEach(i=>{if(i!==""&&!/\:/.test(i))r+="/"+i;else if(/\:/.test(i))if(/\?/.test(i)){n.length===0&&r===""?n.push("/"):n.push(r);const s=i.replace("?","");r+="/"+s,n.push(r)}else r+="/"+i}),n.filter((i,s,a)=>a.indexOf(i)===s)},Le=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?_e(e,nt):e):e,tt=(e,t,n)=>{let r;if(!n&&t&&!/[%+]/.test(t)){let a=e.indexOf("?",8);if(a===-1)return;for(e.startsWith(t,a+1)||(a=e.indexOf(`&${t}`,a+1));a!==-1;){const d=e.charCodeAt(a+t.length+1);if(d===61){const l=a+t.length+2,c=e.indexOf("&",l);return Le(e.slice(l,c===-1?void 0:c))}else if(d==38||isNaN(d))return"";a=e.indexOf(`&${t}`,a+1)}if(r=/[%+]/.test(e),!r)return}const i={};r??(r=/[%+]/.test(e));let s=e.indexOf("?",8);for(;s!==-1;){const a=e.indexOf("&",s+1);let d=e.indexOf("=",s);d>a&&a!==-1&&(d=-1);let l=e.slice(s+1,d===-1?a===-1?void 0:a:d);if(r&&(l=Le(l)),s=a,l==="")continue;let c;d===-1?c="":(c=e.slice(d+1,a===-1?void 0:a),r&&(c=Le(c))),n?(i[l]&&Array.isArray(i[l])||(i[l]=[]),i[l].push(c)):i[l]??(i[l]=c)}return t?i[t]:i},Pt=tt,Lt=(e,t)=>tt(e,t,!0),nt=decodeURIComponent,$e=e=>_e(e,nt),se,R,H,it,st,ze,B,We,rt=(We=class{constructor(e,t="/",n=[[]]){m(this,H);p(this,"raw");m(this,se);m(this,R);p(this,"routeIndex",0);p(this,"path");p(this,"bodyCache",{});m(this,B,e=>{const{bodyCache:t,raw:n}=this,r=t[e];if(r)return r;const i=Object.keys(t)[0];return i?t[i].then(s=>(i==="json"&&(s=JSON.stringify(s)),new Response(s)[e]())):t[e]=n[e]()});this.raw=e,this.path=t,f(this,R,n),f(this,se,{})}param(e){return e?b(this,H,it).call(this,e):b(this,H,st).call(this)}query(e){return Pt(this.url,e)}queries(e){return Lt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((n,r)=>{t[r]=n}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await At(this,e))}json(){return o(this,B).call(this,"text").then(e=>JSON.parse(e))}text(){return o(this,B).call(this,"text")}arrayBuffer(){return o(this,B).call(this,"arrayBuffer")}blob(){return o(this,B).call(this,"blob")}formData(){return o(this,B).call(this,"formData")}addValidatedData(e,t){o(this,se)[e]=t}valid(e){return o(this,se)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[xt](){return o(this,R)}get matchedRoutes(){return o(this,R)[0].map(([[,e]])=>e)}get routePath(){return o(this,R)[0].map(([[,e]])=>e)[this.routeIndex].path}},se=new WeakMap,R=new WeakMap,H=new WeakSet,it=function(e){const t=o(this,R)[0][this.routeIndex][1][e],n=b(this,H,ze).call(this,t);return n&&/\%/.test(n)?$e(n):n},st=function(){const e={},t=Object.keys(o(this,R)[0][this.routeIndex][1]);for(const n of t){const r=b(this,H,ze).call(this,o(this,R)[0][this.routeIndex][1][n]);r!==void 0&&(e[n]=/\%/.test(r)?$e(r):r)}return e},ze=function(e){return o(this,R)[1]?o(this,R)[1][e]:e},B=new WeakMap,We),Nt={Stringify:1},ot=async(e,t,n,r,i)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const s=e.callbacks;return s!=null&&s.length?(i?i[0]+=e:i=[e],Promise.all(s.map(d=>d({phase:t,buffer:i,context:r}))).then(d=>Promise.all(d.filter(Boolean).map(l=>ot(l,t,!1,r,i))).then(()=>i[0]))):Promise.resolve(e)},zt="text/plain; charset=UTF-8",Ne=(e,t)=>({"Content-Type":e,...t}),be,we,L,oe,N,j,ve,ae,ce,G,ye,xe,$,re,Ke,_t=(Ke=class{constructor(e,t){m(this,$);m(this,be);m(this,we);p(this,"env",{});m(this,L);p(this,"finalized",!1);p(this,"error");m(this,oe);m(this,N);m(this,j);m(this,ve);m(this,ae);m(this,ce);m(this,G);m(this,ye);m(this,xe);p(this,"render",(...e)=>(o(this,ae)??f(this,ae,t=>this.html(t)),o(this,ae).call(this,...e)));p(this,"setLayout",e=>f(this,ve,e));p(this,"getLayout",()=>o(this,ve));p(this,"setRenderer",e=>{f(this,ae,e)});p(this,"header",(e,t,n)=>{this.finalized&&f(this,j,new Response(o(this,j).body,o(this,j)));const r=o(this,j)?o(this,j).headers:o(this,G)??f(this,G,new Headers);t===void 0?r.delete(e):n!=null&&n.append?r.append(e,t):r.set(e,t)});p(this,"status",e=>{f(this,oe,e)});p(this,"set",(e,t)=>{o(this,L)??f(this,L,new Map),o(this,L).set(e,t)});p(this,"get",e=>o(this,L)?o(this,L).get(e):void 0);p(this,"newResponse",(...e)=>b(this,$,re).call(this,...e));p(this,"body",(e,t,n)=>b(this,$,re).call(this,e,t,n));p(this,"text",(e,t,n)=>!o(this,G)&&!o(this,oe)&&!t&&!n&&!this.finalized?new Response(e):b(this,$,re).call(this,e,t,Ne(zt,n)));p(this,"json",(e,t,n)=>b(this,$,re).call(this,JSON.stringify(e),t,Ne("application/json",n)));p(this,"html",(e,t,n)=>{const r=i=>b(this,$,re).call(this,i,t,Ne("text/html; charset=UTF-8",n));return typeof e=="object"?ot(e,Nt.Stringify,!1,{}).then(r):r(e)});p(this,"redirect",(e,t)=>{const n=String(e);return this.header("Location",/[^\x00-\xFF]/.test(n)?encodeURI(n):n),this.newResponse(null,t??302)});p(this,"notFound",()=>(o(this,ce)??f(this,ce,()=>new Response),o(this,ce).call(this,this)));f(this,be,e),t&&(f(this,N,t.executionCtx),this.env=t.env,f(this,ce,t.notFoundHandler),f(this,xe,t.path),f(this,ye,t.matchResult))}get req(){return o(this,we)??f(this,we,new rt(o(this,be),o(this,xe),o(this,ye))),o(this,we)}get event(){if(o(this,N)&&"respondWith"in o(this,N))return o(this,N);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,N))return o(this,N);throw Error("This context has no ExecutionContext")}get res(){return o(this,j)||f(this,j,new Response(null,{headers:o(this,G)??f(this,G,new Headers)}))}set res(e){if(o(this,j)&&e){e=new Response(e.body,e);for(const[t,n]of o(this,j).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const r=o(this,j).headers.getSetCookie();e.headers.delete("set-cookie");for(const i of r)e.headers.append("set-cookie",i)}else e.headers.set(t,n)}f(this,j,e),this.finalized=!0}get var(){return o(this,L)?Object.fromEntries(o(this,L)):{}}},be=new WeakMap,we=new WeakMap,L=new WeakMap,oe=new WeakMap,N=new WeakMap,j=new WeakMap,ve=new WeakMap,ae=new WeakMap,ce=new WeakMap,G=new WeakMap,ye=new WeakMap,xe=new WeakMap,$=new WeakSet,re=function(e,t,n){const r=o(this,j)?new Headers(o(this,j).headers):o(this,G)??new Headers;if(typeof t=="object"&&"headers"in t){const s=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[a,d]of s)a.toLowerCase()==="set-cookie"?r.append(a,d):r.set(a,d)}if(n)for(const[s,a]of Object.entries(n))if(typeof a=="string")r.set(s,a);else{r.delete(s);for(const d of a)r.append(s,d)}const i=typeof t=="number"?t:(t==null?void 0:t.status)??o(this,oe);return new Response(e,{status:i,headers:r})},Ke),y="ALL",Ht="all",Dt=["get","post","put","delete","options","patch"],at="Can not add a route since the matcher is already built.",ct=class extends Error{},Mt="__COMPOSED_HANDLER",Bt=e=>e.text("404 Not Found",404),Fe=(e,t)=>{if("getResponse"in e){const n=e.getResponse();return t.newResponse(n.body,n)}return console.error(e),t.text("Internal Server Error",500)},k,x,lt,C,K,je,Re,le,$t=(le=class{constructor(t={}){m(this,x);p(this,"get");p(this,"post");p(this,"put");p(this,"delete");p(this,"options");p(this,"patch");p(this,"all");p(this,"on");p(this,"use");p(this,"router");p(this,"getPath");p(this,"_basePath","/");m(this,k,"/");p(this,"routes",[]);m(this,C,Bt);p(this,"errorHandler",Fe);p(this,"onError",t=>(this.errorHandler=t,this));p(this,"notFound",t=>(f(this,C,t),this));p(this,"fetch",(t,...n)=>b(this,x,Re).call(this,t,n[1],n[0],t.method));p(this,"request",(t,n,r,i)=>t instanceof Request?this.fetch(n?new Request(t,n):t,r,i):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ne("/",t)}`,n),r,i)));p(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(b(this,x,Re).call(this,t.request,t,void 0,t.request.method))})});[...Dt,Ht].forEach(s=>{this[s]=(a,...d)=>(typeof a=="string"?f(this,k,a):b(this,x,K).call(this,s,o(this,k),a),d.forEach(l=>{b(this,x,K).call(this,s,o(this,k),l)}),this)}),this.on=(s,a,...d)=>{for(const l of[a].flat()){f(this,k,l);for(const c of[s].flat())d.map(h=>{b(this,x,K).call(this,c.toUpperCase(),o(this,k),h)})}return this},this.use=(s,...a)=>(typeof s=="string"?f(this,k,s):(f(this,k,"*"),a.unshift(s)),a.forEach(d=>{b(this,x,K).call(this,y,o(this,k),d)}),this);const{strict:r,...i}=t;Object.assign(this,i),this.getPath=r??!0?t.getPath??Ze:Ot}route(t,n){const r=this.basePath(t);return n.routes.map(i=>{var a;let s;n.errorHandler===Fe?s=i.handler:(s=async(d,l)=>(await Be([],n.errorHandler)(d,()=>i.handler(d,l))).res,s[Mt]=i.handler),b(a=r,x,K).call(a,i.method,i.path,s)}),this}basePath(t){const n=b(this,x,lt).call(this);return n._basePath=ne(this._basePath,t),n}mount(t,n,r){let i,s;r&&(typeof r=="function"?s=r:(s=r.optionHandler,r.replaceRequest===!1?i=l=>l:i=r.replaceRequest));const a=s?l=>{const c=s(l);return Array.isArray(c)?c:[c]}:l=>{let c;try{c=l.executionCtx}catch{}return[l.env,c]};i||(i=(()=>{const l=ne(this._basePath,t),c=l==="/"?0:l.length;return h=>{const u=new URL(h.url);return u.pathname=u.pathname.slice(c)||"/",new Request(u,h)}})());const d=async(l,c)=>{const h=await n(i(l.req.raw),...a(l));if(h)return h;await c()};return b(this,x,K).call(this,y,ne(t,"*"),d),this}},k=new WeakMap,x=new WeakSet,lt=function(){const t=new le({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,C,o(this,C)),t.routes=this.routes,t},C=new WeakMap,K=function(t,n,r){t=t.toUpperCase(),n=ne(this._basePath,n);const i={basePath:this._basePath,path:n,method:t,handler:r};this.router.add(t,n,[r,i]),this.routes.push(i)},je=function(t,n){if(t instanceof Error)return this.errorHandler(t,n);throw t},Re=function(t,n,r,i){if(i==="HEAD")return(async()=>new Response(null,await b(this,x,Re).call(this,t,n,r,"GET")))();const s=this.getPath(t,{env:r}),a=this.router.match(i,s),d=new _t(t,{path:s,matchResult:a,env:r,executionCtx:n,notFoundHandler:o(this,C)});if(a[0].length===1){let c;try{c=a[0][0][0][0](d,async()=>{d.res=await o(this,C).call(this,d)})}catch(h){return b(this,x,je).call(this,h,d)}return c instanceof Promise?c.then(h=>h||(d.finalized?d.res:o(this,C).call(this,d))).catch(h=>b(this,x,je).call(this,h,d)):c??o(this,C).call(this,d)}const l=Be(a[0],this.errorHandler,o(this,C));return(async()=>{try{const c=await l(d);if(!c.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return c.res}catch(c){return b(this,x,je).call(this,c,d)}})()},le),dt=[];function Ft(e,t){const n=this.buildAllMatchers(),r=((i,s)=>{const a=n[i]||n[y],d=a[2][s];if(d)return d;const l=s.match(a[0]);if(!l)return[[],dt];const c=l.indexOf("",1);return[a[1][c],l]});return this.match=r,r(e,t)}var Ce="[^/]+",me=".*",ge="(?:|/.*)",ie=Symbol(),Qt=new Set(".\\+*[^]$()");function Ut(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===me||e===ge?1:t===me||t===ge?-1:e===Ce?1:t===Ce?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var Y,X,I,ee,Wt=(ee=class{constructor(){m(this,Y);m(this,X);m(this,I,Object.create(null))}insert(t,n,r,i,s){if(t.length===0){if(o(this,Y)!==void 0)throw ie;if(s)return;f(this,Y,n);return}const[a,...d]=t,l=a==="*"?d.length===0?["","",me]:["","",Ce]:a==="/*"?["","",ge]:a.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let c;if(l){const h=l[1];let u=l[2]||Ce;if(h&&l[2]&&(u===".*"||(u=u.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(u))))throw ie;if(c=o(this,I)[u],!c){if(Object.keys(o(this,I)).some(g=>g!==me&&g!==ge))throw ie;if(s)return;c=o(this,I)[u]=new ee,h!==""&&f(c,X,i.varIndex++)}!s&&h!==""&&r.push([h,o(c,X)])}else if(c=o(this,I)[a],!c){if(Object.keys(o(this,I)).some(h=>h.length>1&&h!==me&&h!==ge))throw ie;if(s)return;c=o(this,I)[a]=new ee}c.insert(d,n,r,i,s)}buildRegExpStr(){const n=Object.keys(o(this,I)).sort(Ut).map(r=>{const i=o(this,I)[r];return(typeof o(i,X)=="number"?`(${r})@${o(i,X)}`:Qt.has(r)?`\\${r}`:r)+i.buildRegExpStr()});return typeof o(this,Y)=="number"&&n.unshift(`#${o(this,Y)}`),n.length===0?"":n.length===1?n[0]:"(?:"+n.join("|")+")"}},Y=new WeakMap,X=new WeakMap,I=new WeakMap,ee),Ie,Ae,Ve,Kt=(Ve=class{constructor(){m(this,Ie,{varIndex:0});m(this,Ae,new Wt)}insert(e,t,n){const r=[],i=[];for(let a=0;;){let d=!1;if(e=e.replace(/\{[^}]+\}/g,l=>{const c=`@\\${a}`;return i[a]=[c,l],a++,d=!0,c}),!d)break}const s=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let a=i.length-1;a>=0;a--){const[d]=i[a];for(let l=s.length-1;l>=0;l--)if(s[l].indexOf(d)!==-1){s[l]=s[l].replace(d,i[a][1]);break}}return o(this,Ae).insert(s,t,r,o(this,Ie),n),r}buildRegExp(){let e=o(this,Ae).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const n=[],r=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(i,s,a)=>s!==void 0?(n[++t]=Number(s),"$()"):(a!==void 0&&(r[Number(a)]=++t),"")),[new RegExp(`^${e}`),n,r]}},Ie=new WeakMap,Ae=new WeakMap,Ve),Vt=[/^$/,[],Object.create(null)],ke=Object.create(null);function ht(e){return ke[e]??(ke[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,n)=>n?`\\${n}`:"(?:|/.*)")}$`))}function Gt(){ke=Object.create(null)}function Yt(e){var c;const t=new Kt,n=[];if(e.length===0)return Vt;const r=e.map(h=>[!/\*|\/:/.test(h[0]),...h]).sort(([h,u],[g,v])=>h?1:g?-1:u.length-v.length),i=Object.create(null);for(let h=0,u=-1,g=r.length;h<g;h++){const[v,A,S]=r[h];v?i[A]=[S.map(([E])=>[E,Object.create(null)]),dt]:u++;let w;try{w=t.insert(A,u,v)}catch(E){throw E===ie?new ct(A):E}v||(n[u]=S.map(([E,D])=>{const Ee=Object.create(null);for(D-=1;D>=0;D--){const[Te,O]=w[D];Ee[Te]=O}return[E,Ee]}))}const[s,a,d]=t.buildRegExp();for(let h=0,u=n.length;h<u;h++)for(let g=0,v=n[h].length;g<v;g++){const A=(c=n[h][g])==null?void 0:c[1];if(!A)continue;const S=Object.keys(A);for(let w=0,E=S.length;w<E;w++)A[S[w]]=d[A[S[w]]]}const l=[];for(const h in a)l[h]=n[a[h]];return[s,l,i]}function te(e,t){if(e){for(const n of Object.keys(e).sort((r,i)=>i.length-r.length))if(ht(n).test(t))return[...e[n]]}}var F,Q,Se,ut,Ge,Xt=(Ge=class{constructor(){m(this,Se);p(this,"name","RegExpRouter");m(this,F);m(this,Q);p(this,"match",Ft);f(this,F,{[y]:Object.create(null)}),f(this,Q,{[y]:Object.create(null)})}add(e,t,n){var d;const r=o(this,F),i=o(this,Q);if(!r||!i)throw new Error(at);r[e]||[r,i].forEach(l=>{l[e]=Object.create(null),Object.keys(l[y]).forEach(c=>{l[e][c]=[...l[y][c]]})}),t==="/*"&&(t="*");const s=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const l=ht(t);e===y?Object.keys(r).forEach(c=>{var h;(h=r[c])[t]||(h[t]=te(r[c],t)||te(r[y],t)||[])}):(d=r[e])[t]||(d[t]=te(r[e],t)||te(r[y],t)||[]),Object.keys(r).forEach(c=>{(e===y||e===c)&&Object.keys(r[c]).forEach(h=>{l.test(h)&&r[c][h].push([n,s])})}),Object.keys(i).forEach(c=>{(e===y||e===c)&&Object.keys(i[c]).forEach(h=>l.test(h)&&i[c][h].push([n,s]))});return}const a=et(t)||[t];for(let l=0,c=a.length;l<c;l++){const h=a[l];Object.keys(i).forEach(u=>{var g;(e===y||e===u)&&((g=i[u])[h]||(g[h]=[...te(r[u],h)||te(r[y],h)||[]]),i[u][h].push([n,s-c+l+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(o(this,Q)).concat(Object.keys(o(this,F))).forEach(t=>{e[t]||(e[t]=b(this,Se,ut).call(this,t))}),f(this,F,f(this,Q,void 0)),Gt(),e}},F=new WeakMap,Q=new WeakMap,Se=new WeakSet,ut=function(e){const t=[];let n=e===y;return[o(this,F),o(this,Q)].forEach(r=>{const i=r[e]?Object.keys(r[e]).map(s=>[s,r[e][s]]):[];i.length!==0?(n||(n=!0),t.push(...i)):e!==y&&t.push(...Object.keys(r[y]).map(s=>[s,r[y][s]]))}),n?Yt(t):null},Ge),U,z,Ye,Jt=(Ye=class{constructor(e){p(this,"name","SmartRouter");m(this,U,[]);m(this,z,[]);f(this,U,e.routers)}add(e,t,n){if(!o(this,z))throw new Error(at);o(this,z).push([e,t,n])}match(e,t){if(!o(this,z))throw new Error("Fatal error");const n=o(this,U),r=o(this,z),i=n.length;let s=0,a;for(;s<i;s++){const d=n[s];try{for(let l=0,c=r.length;l<c;l++)d.add(...r[l]);a=d.match(e,t)}catch(l){if(l instanceof ct)continue;throw l}this.match=d.match.bind(d),f(this,U,[d]),f(this,z,void 0);break}if(s===i)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,a}get activeRouter(){if(o(this,z)||o(this,U).length!==1)throw new Error("No active router has been determined yet.");return o(this,U)[0]}},U=new WeakMap,z=new WeakMap,Ye),pe=Object.create(null),W,q,J,de,T,_,V,he,Zt=(he=class{constructor(t,n,r){m(this,_);m(this,W);m(this,q);m(this,J);m(this,de,0);m(this,T,pe);if(f(this,q,r||Object.create(null)),f(this,W,[]),t&&n){const i=Object.create(null);i[t]={handler:n,possibleKeys:[],score:0},f(this,W,[i])}f(this,J,[])}insert(t,n,r){f(this,de,++Me(this,de)._);let i=this;const s=Rt(n),a=[];for(let d=0,l=s.length;d<l;d++){const c=s[d],h=s[d+1],u=It(c,h),g=Array.isArray(u)?u[0]:c;if(g in o(i,q)){i=o(i,q)[g],u&&a.push(u[1]);continue}o(i,q)[g]=new he,u&&(o(i,J).push(u),a.push(u[1])),i=o(i,q)[g]}return o(i,W).push({[t]:{handler:r,possibleKeys:a.filter((d,l,c)=>c.indexOf(d)===l),score:o(this,de)}}),i}search(t,n){var l;const r=[];f(this,T,pe);let s=[this];const a=Je(n),d=[];for(let c=0,h=a.length;c<h;c++){const u=a[c],g=c===h-1,v=[];for(let A=0,S=s.length;A<S;A++){const w=s[A],E=o(w,q)[u];E&&(f(E,T,o(w,T)),g?(o(E,q)["*"]&&r.push(...b(this,_,V).call(this,o(E,q)["*"],t,o(w,T))),r.push(...b(this,_,V).call(this,E,t,o(w,T)))):v.push(E));for(let D=0,Ee=o(w,J).length;D<Ee;D++){const Te=o(w,J)[D],O=o(w,T)===pe?{}:{...o(w,T)};if(Te==="*"){const M=o(w,q)["*"];M&&(r.push(...b(this,_,V).call(this,M,t,o(w,T))),f(M,T,O),v.push(M));continue}const[bt,He,fe]=Te;if(!u&&!(fe instanceof RegExp))continue;const P=o(w,q)[bt],wt=a.slice(c).join("/");if(fe instanceof RegExp){const M=fe.exec(wt);if(M){if(O[He]=M[0],r.push(...b(this,_,V).call(this,P,t,o(w,T),O)),Object.keys(o(P,q)).length){f(P,T,O);const Oe=((l=M[0].match(/\//))==null?void 0:l.length)??0;(d[Oe]||(d[Oe]=[])).push(P)}continue}}(fe===!0||fe.test(u))&&(O[He]=u,g?(r.push(...b(this,_,V).call(this,P,t,O,o(w,T))),o(P,q)["*"]&&r.push(...b(this,_,V).call(this,o(P,q)["*"],t,O,o(w,T)))):(f(P,T,O),v.push(P)))}}s=v.concat(d.shift()??[])}return r.length>1&&r.sort((c,h)=>c.score-h.score),[r.map(({handler:c,params:h})=>[c,h])]}},W=new WeakMap,q=new WeakMap,J=new WeakMap,de=new WeakMap,T=new WeakMap,_=new WeakSet,V=function(t,n,r,i){const s=[];for(let a=0,d=o(t,W).length;a<d;a++){const l=o(t,W)[a],c=l[n]||l[y],h={};if(c!==void 0&&(c.params=Object.create(null),s.push(c),r!==pe||i&&i!==pe))for(let u=0,g=c.possibleKeys.length;u<g;u++){const v=c.possibleKeys[u],A=h[c.score];c.params[v]=i!=null&&i[v]&&!A?i[v]:r[v]??(i==null?void 0:i[v]),h[c.score]=!0}}return s},he),Z,Xe,en=(Xe=class{constructor(){p(this,"name","TrieRouter");m(this,Z);f(this,Z,new Zt)}add(e,t,n){const r=et(t);if(r){for(let i=0,s=r.length;i<s;i++)o(this,Z).insert(e,r[i],n);return}o(this,Z).insert(e,t,n)}match(e,t){return o(this,Z).search(e,t)}},Z=new WeakMap,Xe),ft=class extends $t{constructor(e={}){super(e),this.router=e.router??new Jt({routers:[new Xt,new en]})}},tn=e=>{const n={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},r=(s=>typeof s=="string"?s==="*"?()=>s:a=>s===a?a:null:typeof s=="function"?s:a=>s.includes(a)?a:null)(n.origin),i=(s=>typeof s=="function"?s:Array.isArray(s)?()=>s:()=>[])(n.allowMethods);return async function(a,d){var h;function l(u,g){a.res.headers.set(u,g)}const c=await r(a.req.header("origin")||"",a);if(c&&l("Access-Control-Allow-Origin",c),n.credentials&&l("Access-Control-Allow-Credentials","true"),(h=n.exposeHeaders)!=null&&h.length&&l("Access-Control-Expose-Headers",n.exposeHeaders.join(",")),a.req.method==="OPTIONS"){n.origin!=="*"&&l("Vary","Origin"),n.maxAge!=null&&l("Access-Control-Max-Age",n.maxAge.toString());const u=await i(a.req.header("origin")||"",a);u.length&&l("Access-Control-Allow-Methods",u.join(","));let g=n.allowHeaders;if(!(g!=null&&g.length)){const v=a.req.header("Access-Control-Request-Headers");v&&(g=v.split(/\s*,\s*/))}return g!=null&&g.length&&(l("Access-Control-Allow-Headers",g.join(",")),a.res.headers.append("Vary","Access-Control-Request-Headers")),a.res.headers.delete("Content-Length"),a.res.headers.delete("Content-Type"),new Response(null,{headers:a.res.headers,status:204,statusText:"No Content"})}await d(),n.origin!=="*"&&a.header("Vary","Origin",{append:!0})}},nn=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,Qe=(e,t=sn)=>{const n=/\.([a-zA-Z0-9]+?)$/,r=e.match(n);if(!r)return;let i=t[r[1]];return i&&i.startsWith("text")&&(i+="; charset=utf-8"),i},rn={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},sn=rn,on=(...e)=>{let t=e.filter(i=>i!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const n=t.split("/"),r=[];for(const i of n)i===".."&&r.length>0&&r.at(-1)!==".."?r.pop():i!=="."&&r.push(i);return r.join("/")||"."},pt={br:".br",zstd:".zst",gzip:".gz"},an=Object.keys(pt),cn="index.html",ln=e=>{const t=e.root??"./",n=e.path,r=e.join??on;return async(i,s)=>{var h,u,g,v;if(i.finalized)return s();let a;if(e.path)a=e.path;else try{if(a=decodeURIComponent(i.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(a))throw new Error}catch{return await((h=e.onNotFound)==null?void 0:h.call(e,i.req.path,i)),s()}let d=r(t,!n&&e.rewriteRequestPath?e.rewriteRequestPath(a):a);e.isDir&&await e.isDir(d)&&(d=r(d,cn));const l=e.getContent;let c=await l(d,i);if(c instanceof Response)return i.newResponse(c.body,c);if(c){const A=e.mimes&&Qe(d,e.mimes)||Qe(d);if(i.header("Content-Type",A||"application/octet-stream"),e.precompressed&&(!A||nn.test(A))){const S=new Set((u=i.req.header("Accept-Encoding"))==null?void 0:u.split(",").map(w=>w.trim()));for(const w of an){if(!S.has(w))continue;const E=await l(d+pt[w],i);if(E){c=E,i.header("Content-Encoding",w),i.header("Vary","Accept-Encoding",{append:!0});break}}}return await((g=e.onFound)==null?void 0:g.call(e,d,i)),i.body(c)}await((v=e.onNotFound)==null?void 0:v.call(e,d,i)),await s()}},dn=async(e,t)=>{let n;t&&t.manifest?typeof t.manifest=="string"?n=JSON.parse(t.manifest):n=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?n=JSON.parse(__STATIC_CONTENT_MANIFEST):n=__STATIC_CONTENT_MANIFEST;let r;t&&t.namespace?r=t.namespace:r=__STATIC_CONTENT;const i=n[e]||e;if(!i)return null;const s=await r.get(i,{type:"stream"});return s||null},hn=e=>async function(n,r){return ln({...e,getContent:async s=>dn(s,{manifest:e.manifest,namespace:e.namespace?e.namespace:n.env?n.env.__STATIC_CONTENT:void 0})})(n,r)},un=e=>hn(e);const mt=[{id:3,question:"Foot patrol is the original method of patrol and in some instances the best method. The advantage(s) of foot patrol are:",options:{a:"Inspire more public confidence",b:"Familiarity with conditions and activities in his post",c:"Closer inspection in a limited area",d:"All of the above"},correctAnswer:"d"},{id:4,question:"A conversation between police officer and anyone other than a suspect who may provide information on a case under investigation:",options:{a:"Interrogation",b:"Interview",c:"Statement",d:"Background investigation"},correctAnswer:"b"},{id:5,question:"Is a legal term used to indicate that a criminal has been caught in the act of committing a crime.",options:{a:"Probable cause",b:"Proof beyond reasonable doubt",c:"In flagrante delicto",d:"Direct evidence"},correctAnswer:"c"},{id:6,question:"A wrongdoer who does an act which he ought not to do is guilty of crime of:",options:{a:"omission",b:"commission",c:"voluntary commission",d:"light felony"},correctAnswer:"b"},{id:7,question:"An advancement from one position to another with the corresponding increase in duties and responsibilities as authorized by law and usually with a corresponding increase in salary:",options:{a:"advertising",b:"recruitment",c:"promotion",d:"none of the above"},correctAnswer:"c"},{id:8,question:'"In another place, elsewhere", a defense in criminal procedure by which the accused endeavors to prove that when the alleged crime was committed he was present in a different place:',options:{a:"valid",b:"immunity",c:"alibi",d:"defense"},correctAnswer:"c"},{id:9,question:"When the offender has performed all the acts of execution and the felony is actually accomplished, the crime is:",options:{a:"consummated",b:"completed",c:"justified",d:"aggravated"},correctAnswer:"a"},{id:10,question:"An accusation in writing charging a person with a crime subscribed with the prosecutor (fiscal) and filed with the court is:",options:{a:"complaint",b:"subpoena",c:"information",d:"declaration"},correctAnswer:"c"},{id:11,question:"The omission or refusal without valid reason to perform an act or duty, which is the officer's legal duty or obligation to perform is:",options:{a:"misconduct",b:"disloyalty",c:"moonlighting",d:"neglect of duty"},correctAnswer:"d"},{id:12,question:"The concealment or distortion of truth in a matter of fact relevant to one's office or connected with the performance of his duties is:",options:{a:"disloyalty",b:"abuse of confidence",c:"backsliding",d:"dishonesty"},correctAnswer:"d"},{id:13,question:"A movement from one position to another of equal rank, level, or salary without break in the service:",options:{a:"promotion",b:"demotion",c:"transfer",d:"detail"},correctAnswer:"c"},{id:14,question:"A person having supervisory responsibilities, either temporarily or permanently, over officers of lower ranks:",options:{a:"ranking officer",b:"commanding officer",c:"superior officer",d:"station commander"},correctAnswer:"c"},{id:15,question:"Members of police force engaged in other unauthorized activities or profession like being security guard, bouncer, confidential agent and other occupations of similar nature are examples of:",options:{a:"sidelines",b:"secondary occupations",c:"moonlighting",d:"malingering"},correctAnswer:"c"},{id:16,question:"A member of police force who uses his position directly or indirectly for his personal benefits or gain shall be held answerable for:",options:{a:"corrupt practices",b:"untruthfulness",c:"partisan business activity",d:"none of the above"},correctAnswer:"a"},{id:17,question:"Crime prevention is the responsibility of:",options:{a:"the entire police organization",b:"criminal courts and corrections",c:"every segment of the populace",d:"none of the above"},correctAnswer:"c"},{id:18,question:"The characteristic conforms to the cardinal virtues in the service, coupled with dedication and perseverance:",options:{a:"confidence",b:"sensitivity",c:"discipline",d:"none of the above"},correctAnswer:"c"},{id:19,question:"A police officer must arrive at the scene of the crime as quickly as possible because:",options:{a:"it is the source of the most productive evidence",b:"the suspects may still be present area",c:"some evidence may deteriorate or may be tampered with",d:"all of the above"},correctAnswer:"d"},{id:20,question:"As a rule, in case of doubt, the salute will be:",options:{a:"rendered",b:"not to be rendered",c:"forego the salute until proper identification is made",d:"none of the above"},correctAnswer:"a"},{id:21,question:"A search warrant is an order of the court to seize/search:",options:{a:"any personal property",b:"any chattel or thing",c:"any personal property which is subject matter of the crime",d:"all of the above"},correctAnswer:"c"},{id:22,question:"The right of the accused to speedy trial is a:",options:{a:"statutory right",b:"constitutional right",c:"both statutory and constitutional right",d:"none of the above"},correctAnswer:"c"},{id:23,question:"Proof beyond reasonable doubt means:",options:{a:"that degree of proof in criminal cases which will exclude all doubts that the accused is guilty",b:"preponderance of evidence",c:"that degree of proof which produces conviction in an unprejudiced mind",d:"all of the above"},correctAnswer:"c"},{id:24,question:"A surveillance when it is covert operation can be adopted for:",options:{a:"criminal investigation",b:"intelligence operation",c:"public information",d:"detective operation"},correctAnswer:"b"},{id:25,question:"In criminal investigation, the subject of interrogation is usually:",options:{a:"civilian",b:"witness",c:"accused",d:"criminal"},correctAnswer:"c"},{id:26,question:"In the custodial investigation, the investigator informs the suspect of his:",options:{a:"violation",b:"complaint",c:"offense",d:"constitutional rights"},correctAnswer:"d"},{id:27,question:"Which of the following is not one of the factors controlling the handling of physical evidence:",options:{a:"protection",b:"collection",c:"mutilation",d:"preservation"},correctAnswer:"c"},{id:28,question:"One of the following is not a step or stage in the intelligence cycle:",options:{a:"planning",b:"collection",c:"processing",d:"analysis"},correctAnswer:"d"},{id:29,question:"During custodial investigation, the suspect has the right:",options:{a:"to remain silent",b:"not to give answer which may incriminate the subject",c:"to be provided with counsel of his own choice",d:"all of the above"},correctAnswer:"d"},{id:30,question:"Elements of robbery which differentiates it from theft is/are:",options:{a:"There must be property which belongs to another",b:"The property is taken with the use of force or intimidation",c:"with intent to gain",d:"all of the above"},correctAnswer:"b"},{id:31,question:"Knowledge which the investigator gather from other persons is known as:",options:{a:"hearsay",b:"information",c:"instrumentation",d:"interview"},correctAnswer:"a"},{id:32,question:"Which of the following is not principals of the crime:",options:{a:"principal by participation",b:"principal by imagination",c:"principal by inducement",d:"none of the above"},correctAnswer:"b"},{id:33,question:"Crimes where all the elements necessary for its execution and accomplishment may be considered/classified as:",options:{a:"consummated",b:"frustrated",c:"attempted",d:"acquitted"},correctAnswer:"a"},{id:34,question:"Evidence based on actual and personal knowledge is:",options:{a:"circumstantial evidence",b:"prima facie evidence",c:"secondary evidence",d:"direct evidence"},correctAnswer:"d"},{id:35,question:"A judgment or opinion formed without due examination of the facts, or derived from a preconceived opinion:",options:{a:"challenge",b:"prejudice",c:"objection",d:"none of the above"},correctAnswer:"b"},{id:36,question:"Under the Bill of Rights, any person under investigation for the commission of an offense shall have the right to remain silent:",options:{a:"the statement is correct",b:"the statement is not correct",c:"the statement is incomplete",d:"none of the above"},correctAnswer:"a"},{id:37,question:"A body of civil officers, organized pursuant to Executive Order 513, to maintain peace and order, enforce port rules regulations and protect life and property in the ports:",options:{a:"PCG",b:"PNP-Maritime Police",c:"PPA Port police",d:"Customs police"},correctAnswer:"c"},{id:38,question:"The officer or person who conducts the preliminary investigation to determine the existence of a probable cause and who files the information in court:",options:{a:"Investigator",b:"Apprehending officer",c:"Prosecutor",d:"Station Commander"},correctAnswer:"c"},{id:39,question:"A basic social institution that our State should strengthen according to the Constitution under the Declaration of Principles:",options:{a:"Barangay",b:"Purok",c:"Family",d:"None of the above"},correctAnswer:"c"},{id:40,question:"What is the form of our government:",options:{a:"presidential",b:"confederate",c:"socialistic",d:"none of the above"},correctAnswer:"a"},{id:41,question:"The right to bail is enjoyed:",options:{a:"before conviction",b:"after conviction",c:"during imprisonment",d:"none of the above"},correctAnswer:"a"},{id:42,question:"The most important police functions is:",options:{a:"investigation",b:"patrol",c:"training",d:"intelligence"},correctAnswer:"b"},{id:43,question:"It refers simply to the number of subordinates, regardless of rank, who directly report to one person:",options:{a:"unity of command",b:"chain of command",c:"span of control",d:"none of the above"},correctAnswer:"c"},{id:44,question:"Only one person should be in charge of any particular situation or activity and no person should report to more than one person:",options:{a:"unity of command",b:"span of control",c:"supervisor de facto",d:"none of the above"},correctAnswer:"a"},{id:45,question:"The management function of encouraging people to work to their capabilities towards a predetermined goal is:",options:{a:"self-fulfillment",b:"motivation",c:"strong hand",d:"paternalism"},correctAnswer:"b"},{id:46,question:"The fundamental law of our land, the Republic of the Philippines, is:",options:{a:"The Revised Penal Code",b:"The Bill of Rights",c:"The Philippine Constitution",d:"None of the above"},correctAnswer:"c"},{id:47,question:"A police organization in democratic society is efficient only when it has the goodwill and support of the:",options:{a:"government",b:"United Nations",c:"people",d:"Civic leaders"},correctAnswer:"c"},{id:48,question:"Regardless of the gravity of the crime which the defendant is alleged to have committed, he is entitled to some rights. One of these rights is:",options:{a:"to be presumed innocent until the contrary is proven",b:"to inform the prosecutor of the nature or cause of the accusation",c:"to be allowed to testify against himself",d:"all of the above"},correctAnswer:"a"},{id:49,question:"One of the following is not a capital offense under our present law:",options:{a:"robbery",b:"rape with homicide",c:"murder",d:"rebellion with homicide and kidnapping"},correctAnswer:"a"},{id:50,question:"Evidence is positive when the witness affirms:",options:{a:"a fact did not always occur",b:"a fact did then and there occur",c:"a fact did or did not occur",d:"a fact does always occur"},correctAnswer:"b"},{id:51,question:"The primary reason for conducting search in the crime scene area is to:",options:{a:"determine the criminal's method of operations",b:"uncover hidden fingerprints",c:"ascertain the reason for the crime",d:"obtain physical evidence"},correctAnswer:"d"},{id:52,question:"The main objective of an investigator is:",options:{a:"to see that the suspect is convicted",b:"to guarantee that the alleged victim is vindicated",c:"to see that the suspect get the full weight of the law",d:"to know the fact of a given case"},correctAnswer:"d"}],ue=new ft;ue.use("/api/*",tn());ue.use("/static/*",un({root:"./public"}));ue.get("/api/questions",e=>{const t=[...mt];for(let r=t.length-1;r>0;r--){const i=Math.floor(Math.random()*(r+1));[t[r],t[i]]=[t[i],t[r]]}const n=t.map(({correctAnswer:r,...i})=>i);return e.json(n)});ue.post("/api/check-answer",async e=>{const{questionId:t,answer:n}=await e.req.json(),r=mt.find(s=>s.id===t);if(!r)return e.json({error:"Question not found"},404);const i=r.correctAnswer===n;return e.json({isCorrect:i,correctAnswer:r.correctAnswer})});ue.get("/",e=>e.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Online Quiz Reviewer</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            width: 100%;
            max-width: 800px;
        }
        
        .card {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
            animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .content {
            padding: 40px;
        }
        
        .timer-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 30px;
            padding: 20px;
            background: #f7fafc;
            border-radius: 12px;
            border: 2px solid #e2e8f0;
        }
        
        .timer {
            font-size: 2rem;
            font-weight: bold;
            color: #667eea;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .timer.warning {
            color: #f56565;
            animation: pulse 1s infinite;
        }
        
        .progress-info {
            font-size: 1.1rem;
            color: #4a5568;
            font-weight: 600;
        }
        
        .timer-bar-container {
            width: 100%;
            height: 8px;
            background: #e2e8f0;
            border-radius: 4px;
            overflow: hidden;
            margin-top: 15px;
        }
        
        .timer-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            transition: width 1s linear;
            border-radius: 4px;
        }
        
        .timer-bar.warning {
            background: linear-gradient(90deg, #f56565 0%, #ed8936 100%);
        }
        
        .question-card {
            margin-bottom: 30px;
            animation: slideIn 0.4s ease-out;
        }
        
        .question-text {
            font-size: 1.25rem;
            color: #2d3748;
            margin-bottom: 25px;
            line-height: 1.6;
            font-weight: 500;
        }
        
        .options {
            display: grid;
            gap: 15px;
        }
        
        .option-btn {
            width: 100%;
            padding: 18px 20px;
            text-align: left;
            background: #f7fafc;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            font-size: 1rem;
            color: #2d3748;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .option-btn:hover:not(:disabled) {
            background: #edf2f7;
            border-color: #667eea;
            transform: translateX(5px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }
        
        .option-btn:active:not(:disabled) {
            transform: translateX(5px) scale(0.98);
        }
        
        .option-btn:disabled {
            cursor: not-allowed;
            opacity: 0.6;
        }
        
        .option-btn.correct {
            background: #c6f6d5;
            border-color: #48bb78;
            color: #22543d;
            font-weight: 600;
        }
        
        .option-btn.wrong {
            background: #fed7d7;
            border-color: #f56565;
            color: #742a2a;
            animation: shake 0.5s ease;
        }
        
        .option-label {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            background: #667eea;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            flex-shrink: 0;
        }
        
        .option-btn.correct .option-label {
            background: #48bb78;
        }
        
        .option-btn.wrong .option-label {
            background: #f56565;
        }
        
        .feedback {
            margin-top: 20px;
            padding: 20px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 15px;
            font-weight: 600;
            animation: slideIn 0.4s ease-out;
        }
        
        .feedback.correct {
            background: #c6f6d5;
            color: #22543d;
            border: 2px solid #48bb78;
        }
        
        .feedback.wrong {
            background: #fed7d7;
            color: #742a2a;
            border: 2px solid #f56565;
        }
        
        .feedback i {
            font-size: 1.5rem;
        }
        
        .btn {
            padding: 15px 30px;
            border: none;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:active {
            transform: translateY(0);
        }
        
        .btn-secondary {
            background: #edf2f7;
            color: #2d3748;
            border: 2px solid #cbd5e0;
        }
        
        .btn-secondary:hover {
            background: #e2e8f0;
            border-color: #a0aec0;
        }
        
        .start-screen, .result-screen {
            text-align: center;
            padding: 40px 20px;
        }
        
        .start-screen h2 {
            font-size: 2rem;
            color: #2d3748;
            margin-bottom: 20px;
            font-weight: bold;
        }
        
        .start-screen p {
            font-size: 1.1rem;
            color: #4a5568;
            margin-bottom: 30px;
            line-height: 1.6;
        }
        
        .features {
            display: grid;
            gap: 15px;
            margin: 30px 0;
            text-align: left;
        }
        
        .feature-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f7fafc;
            border-radius: 10px;
            border: 1px solid #e2e8f0;
        }
        
        .feature-item i {
            color: #667eea;
            font-size: 1.3rem;
            width: 30px;
            text-align: center;
        }
        
        .result-screen h2 {
            font-size: 2.5rem;
            margin-bottom: 20px;
            font-weight: bold;
        }
        
        .result-screen.pass h2 {
            color: #48bb78;
        }
        
        .result-screen.fail h2 {
            color: #f56565;
        }
        
        .score-display {
            font-size: 4rem;
            font-weight: bold;
            margin: 30px 0;
            color: #667eea;
        }
        
        .result-screen.pass .score-display {
            color: #48bb78;
        }
        
        .result-screen.fail .score-display {
            color: #f56565;
        }
        
        .score-message {
            font-size: 1.2rem;
            color: #4a5568;
            margin-bottom: 30px;
        }
        
        .hidden {
            display: none !important;
        }
        
        .buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 30px;
        }
        
        @media (max-width: 640px) {
            .header h1 {
                font-size: 1.5rem;
            }
            
            .timer {
                font-size: 1.5rem;
            }
            
            .question-text {
                font-size: 1.1rem;
            }
            
            .option-btn {
                padding: 15px;
                font-size: 0.95rem;
            }
            
            .score-display {
                font-size: 3rem;
            }
            
            .buttons {
                flex-direction: column;
            }
            
            .btn {
                width: 100%;
                justify-content: center;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <div class="header">
                <h1><i class="fas fa-graduation-cap"></i> Online Quiz Reviewer</h1>
                <p>Test Your Knowledge - Police Examination Review</p>
            </div>
            
            <div class="content">
                <!-- Start Screen -->
                <div id="startScreen" class="start-screen">
                    <h2>Welcome to the Quiz!</h2>
                    <p>This quiz contains 50 questions covering various topics in law enforcement and criminal justice. Each question is worth 1 point.</p>
                    
                    <div class="features">
                        <div class="feature-item">
                            <i class="fas fa-random"></i>
                            <span>Questions are randomized every attempt</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-clock"></i>
                            <span>30 seconds per question with countdown timer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-times-circle"></i>
                            <span>Timeout results in automatic wrong answer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Instant feedback after each answer</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-chart-line"></i>
                            <span>View your final score at the end</span>
                        </div>
                    </div>
                    
                    <button class="btn btn-primary" onclick="startQuiz()">
                        <i class="fas fa-play"></i> Start Quiz
                    </button>
                </div>
                
                <!-- Quiz Screen -->
                <div id="quizScreen" class="hidden">
                    <div class="timer-container">
                        <div class="timer" id="timer">
                            <i class="fas fa-clock"></i>
                            <span id="timerText">30</span>
                        </div>
                        <div class="progress-info">
                            Question <span id="currentQuestion">1</span> / <span id="totalQuestions">50</span>
                        </div>
                    </div>
                    <div class="timer-bar-container">
                        <div class="timer-bar" id="timerBar"></div>
                    </div>
                    
                    <div class="question-card">
                        <div class="question-text" id="questionText"></div>
                        <div class="options" id="optionsContainer"></div>
                        <div id="feedback" class="feedback hidden"></div>
                    </div>
                    
                    <div class="buttons">
                        <button class="btn btn-primary hidden" id="nextBtn" onclick="nextQuestion()">
                            Next Question <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
                
                <!-- Result Screen -->
                <div id="resultScreen" class="result-screen hidden">
                    <h2 id="resultTitle"></h2>
                    <div class="score-display" id="scoreDisplay"></div>
                    <div class="score-message" id="scoreMessage"></div>
                    
                    <div class="buttons">
                        <button class="btn btn-primary" onclick="restartQuiz()">
                            <i class="fas fa-redo"></i> Take Quiz Again
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
    <script>
        let questions = [];
        let currentQuestionIndex = 0;
        let score = 0;
        let timeLeft = 30;
        let timerInterval = null;
        let answered = false;
        
        const QUESTION_TIME = 30; // seconds per question
        
        async function startQuiz() {
            document.getElementById('startScreen').classList.add('hidden');
            document.getElementById('quizScreen').classList.remove('hidden');
            
            // Fetch randomized questions
            try {
                const response = await axios.get('/api/questions');
                questions = response.data;
                document.getElementById('totalQuestions').textContent = questions.length;
                currentQuestionIndex = 0;
                score = 0;
                showQuestion();
            } catch (error) {
                alert('Error loading questions. Please try again.');
                console.error(error);
            }
        }
        
        function showQuestion() {
            if (currentQuestionIndex >= questions.length) {
                showResults();
                return;
            }
            
            answered = false;
            timeLeft = QUESTION_TIME;
            
            const question = questions[currentQuestionIndex];
            
            document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            ['a', 'b', 'c', 'd'].forEach(key => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.onclick = () => checkAnswer(key, question.id);
                btn.innerHTML = \`
                    <div class="option-label">\${key.toUpperCase()}</div>
                    <div>\${question.options[key]}</div>
                \`;
                optionsContainer.appendChild(btn);
            });
            
            document.getElementById('feedback').classList.add('hidden');
            document.getElementById('nextBtn').classList.add('hidden');
            
            startTimer();
        }
        
        function startTimer() {
            updateTimerDisplay();
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    if (!answered) {
                        handleTimeout();
                    }
                }
            }, 1000);
        }
        
        function updateTimerDisplay() {
            const timerText = document.getElementById('timerText');
            const timerElement = document.getElementById('timer');
            const timerBar = document.getElementById('timerBar');
            
            timerText.textContent = timeLeft;
            
            const percentage = (timeLeft / QUESTION_TIME) * 100;
            timerBar.style.width = percentage + '%';
            
            if (timeLeft <= 10) {
                timerElement.classList.add('warning');
                timerBar.classList.add('warning');
            } else {
                timerElement.classList.remove('warning');
                timerBar.classList.remove('warning');
            }
        }
        
        async function checkAnswer(selectedAnswer, questionId) {
            if (answered) return;
            
            answered = true;
            clearInterval(timerInterval);
            
            // Disable all option buttons
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            try {
                const response = await axios.post('/api/check-answer', {
                    questionId,
                    answer: selectedAnswer
                });
                
                const { isCorrect, correctAnswer } = response.data;
                
                // Highlight correct and wrong answers
                buttons.forEach((btn, index) => {
                    const optionKey = ['a', 'b', 'c', 'd'][index];
                    if (optionKey === correctAnswer) {
                        btn.classList.add('correct');
                    }
                    if (optionKey === selectedAnswer && !isCorrect) {
                        btn.classList.add('wrong');
                    }
                });
                
                // Show feedback
                const feedback = document.getElementById('feedback');
                feedback.classList.remove('hidden', 'correct', 'wrong');
                
                if (isCorrect) {
                    score++;
                    feedback.classList.add('correct');
                    feedback.innerHTML = '<i class="fas fa-check-circle"></i> <span>Correct! Well done!</span>';
                } else {
                    feedback.classList.add('wrong');
                    feedback.innerHTML = '<i class="fas fa-times-circle"></i> <span>Wrong answer. The correct answer is highlighted.</span>';
                }
                
                document.getElementById('nextBtn').classList.remove('hidden');
            } catch (error) {
                alert('Error checking answer. Please try again.');
                console.error(error);
            }
        }
        
        function handleTimeout() {
            answered = true;
            
            // Disable all option buttons
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach(btn => btn.disabled = true);
            
            // Show feedback
            const feedback = document.getElementById('feedback');
            feedback.classList.remove('hidden', 'correct', 'wrong');
            feedback.classList.add('wrong');
            feedback.innerHTML = '<i class="fas fa-hourglass-end"></i> <span>Time\\'s up! No answer was selected.</span>';
            
            document.getElementById('nextBtn').classList.remove('hidden');
        }
        
        function nextQuestion() {
            currentQuestionIndex++;
            showQuestion();
        }
        
        function showResults() {
            clearInterval(timerInterval);
            
            document.getElementById('quizScreen').classList.add('hidden');
            document.getElementById('resultScreen').classList.remove('hidden');
            
            const resultScreen = document.getElementById('resultScreen');
            const percentage = Math.round((score / questions.length) * 100);
            const passed = percentage >= 75;
            
            resultScreen.classList.remove('pass', 'fail');
            resultScreen.classList.add(passed ? 'pass' : 'fail');
            
            document.getElementById('resultTitle').textContent = passed ? 
                '🎉 Congratulations!' : '📚 Keep Studying!';
            
            document.getElementById('scoreDisplay').textContent = 
                \`\${score} / \${questions.length}\`;
            
            document.getElementById('scoreMessage').textContent = 
                \`You scored \${percentage}%. \` + 
                (passed ? 
                    'Excellent work! You passed the quiz!' : 
                    'You need 75% to pass. Review the material and try again!');
        }
        
        function restartQuiz() {
            document.getElementById('resultScreen').classList.add('hidden');
            document.getElementById('startScreen').classList.remove('hidden');
            currentQuestionIndex = 0;
            score = 0;
        }
    <\/script>
</body>
</html>
  `));const Ue=new ft,fn=Object.assign({"/src/index.tsx":ue});let gt=!1;for(const[,e]of Object.entries(fn))e&&(Ue.all("*",t=>{let n;try{n=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,n)}),Ue.notFound(t=>{let n;try{n=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,n)}),gt=!0);if(!gt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Ue as default};
