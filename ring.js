var vy=Object.defineProperty;var dm=(n,e)=>()=>(n&&(e=n(n=0)),e);var My=(n,e)=>{for(var t in e)vy(n,t,{get:e[t],enumerable:!0})};function rr(){throw Error("Invalid UTF8")}function mm(n,e){return e=String.fromCharCode.apply(null,e),n==null?e:n+e}function Ag(n){if(Ay)n=(Ty||=new TextEncoder).encode(n);else{let t=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var e=n.charCodeAt(s);if(e<128)i[t++]=e;else{if(e<2048)i[t++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[t++]=e>>18|240,i[t++]=e>>12&63|128,i[t++]=e>>6&63|128,i[t++]=63&e|128;continue}s--}e=65533}i[t++]=e>>12|224,i[t++]=e>>6&63|128}i[t++]=63&e|128}}n=t===i.length?i:i.subarray(0,t)}return n}function wu(n){return!!Yu&&!!ma&&ma.brands.some((({brand:e})=>e&&e.indexOf(n)!=-1))}function si(n){var e;return(e=Qr.navigator)&&(e=e.userAgent)||(e=""),e.indexOf(n)!=-1}function Is(){return!!Yu&&!!ma&&ma.brands.length>0}function pu(){return Is()?wu("Chromium"):(si("Chrome")||si("CriOS"))&&!(!Is()&&si("Edge"))||si("Silk")}function zc(n){return zc[" "](n),n}function Ry(n){let e=n.length,t=3*e/4;t%3?t=Math.floor(t):"=.".indexOf(n[e-1])!=-1&&(t="=.".indexOf(n[e-2])!=-1?t-2:t-1);let i=new Uint8Array(t),s=0;return(function(r,o){function a(l){for(;c<r.length;){let h=r.charAt(c++),u=la[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Rg();let c=0;for(;;){let l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==t?i.subarray(0,s):i}function Rg(){if(!la){la={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let t=0;t<5;t++){let i=n.concat(e[t].split(""));Eg[t]=i;for(let s=0;s<i.length;s++){let r=i[s];la[r]===void 0&&(la[r]=s)}}}}function xm(n){if(!Ig){var e;e===void 0&&(e=0),Rg(),e=Eg[e];var t=Array(Math.floor(n.length/3)),i=e[64]||"";let c=0,l=0;for(;c<n.length-2;c+=3){var s=n[c],r=n[c+1],o=n[c+2],a=e[s>>2];s=e[(3&s)<<4|r>>4],r=e[(15&r)<<2|o>>6],o=e[63&o],t[l++]=a+s+r+o}switch(a=0,o=i,n.length-c){case 2:o=e[(15&(a=n[c+1]))<<2]||i;case 1:n=n[c],t[l]=e[n>>2]+e[(3&n)<<4|a>>4]+o+i}return t.join("")}for(e="",t=0,i=n.length-10240;t<i;)e+=String.fromCharCode.apply(null,n.subarray(t,t+=10240));return e+=String.fromCharCode.apply(null,t?n.subarray(t):n),btoa(e)}function Iy(n){return Cy[n]||""}function Pg(n){if(!Ig)return Ry(n);ym.test(n)&&(n=n.replace(ym,Iy)),n=atob(n);let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n.charCodeAt(t);return e}function lr(n){return Cg&&n!=null&&n instanceof Uint8Array}function hr(){return Py||=new is(null,eo)}function Ku(n){Lg(eo);var e=n.g;return(e=e==null||lr(e)?e:typeof e=="string"?Pg(e):null)==null?e:n.g=e}function Lg(n){if(n!==eo)throw Error("illegal external caller")}function Dg(n,e){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=e}function Tu(n){return Dg(n=Error(n),"warning"),n}function Zu(n){if(n!=null){var e=Ly??={},t=e[n]||0;t>=5||(e[n]=t+1,Dg(n=Error(),"incident"),(function(i){Qr.setTimeout((()=>{throw i}),0)})(n))}}function ho(n,e,t=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?t&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():e}function Hc(n,e){Vc||Re in n||Fg(n,Ng),n[Re]|=e}function Gt(n,e){Vc||Re in n||Fg(n,Ng),n[Re]=e}function uo(n){return Hc(n,34),n}function Ny(n,e){Gt(e,-15615&(0|n))}function Au(n,e){Gt(e,-15581&(34|n))}function Gc(){return typeof BigInt=="function"}function Pn(n){return Array.prototype.slice.call(n)}function Wc(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&n.constructor===Object}function Ju(n,e){if(n!=null){if(typeof n=="string")n=n?new is(n,eo):hr();else if(n.constructor!==is)if(lr(n))n=n.length?new is(new Uint8Array(n),eo):hr();else{if(!e)throw Error();n=void 0}}return n}function ks(n){if(2&n)throw Error()}function $u(n){return to?n[to]:void 0}function Xc(n){return n.Na=!0,n}function Ls(n){var e=n;if(bm(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(Oy(e)&&!Number.isSafeInteger(e))throw Error(String(e));return qc?BigInt(n):n=By(n)?n?"1":"0":bm(n)?n.trim()||"0":String(n)}function Sm(n,e){if(n.length>e.length)return!1;if(n.length<e.length||n===e)return!0;for(let t=0;t<n.length;t++){let i=n[t],s=e[t];if(i>s)return!1;if(i<s)return!0}}function wm(n){let e=n>>>0;yt=e,Ft=(n-e)/4294967296>>>0}function ur(n){if(n<0){wm(-n);let[e,t]=nd(yt,Ft);yt=e>>>0,Ft=t>>>0}else wm(n)}function Qu(n){let e=Og||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+n,!0),Ft=0,yt=e.getUint32(0,!0)}function ed(n,e){let t=4294967296*e+(n>>>0);return Number.isSafeInteger(t)?t:ga(n,e)}function td(n,e){let t=2147483648&e;return t&&(e=~e>>>0,(n=1+~n>>>0)==0&&(e=e+1>>>0)),typeof(n=ed(n,e))=="number"?t?-n:n:t?"-"+n:n}function ga(n,e){if(n>>>=0,(e>>>=0)<=2097151)var t=""+(4294967296*e+n);else Gc()?t=""+(BigInt(e)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(t=16777215&(n>>>24|e<<8))+6710656*(e=e>>16&65535),t+=8147497*e,e*=2,n>=1e7&&(t+=n/1e7>>>0,n%=1e7),t>=1e7&&(e+=t/1e7>>>0,t%=1e7),t=e+Tm(t)+Tm(n));return t}function Tm(n){return n=String(n),"0000000".slice(n.length)+n}function Bg(){var n=yt,e=Ft;if(2147483648&e)if(Gc())n=""+(BigInt(0|e)<<BigInt(32)|BigInt(n>>>0));else{let[t,i]=nd(n,e);n="-"+ga(t,i)}else n=ga(n,e);return n}function Yc(n){if(n.length<16)ur(Number(n));else if(Gc())n=BigInt(n),yt=Number(n&BigInt(4294967295))>>>0,Ft=Number(n>>BigInt(32)&BigInt(4294967295));else{let e=+(n[0]==="-");Ft=yt=0;let t=n.length;for(let i=e,s=(t-e)%6+e;s<=t;i=s,s+=6){let r=Number(n.slice(i,s));Ft*=1e6,yt=1e6*yt+r,yt>=4294967296&&(Ft+=Math.trunc(yt/4294967296),Ft>>>=0,yt>>>=0)}if(e){let[i,s]=nd(yt,Ft);yt=i,Ft=s}}}function nd(n,e){return e=~e,n?n=1+~n:e+=1,[n,e]}function zs(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function kg(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}function xa(n){switch(typeof n){case"bigint":return!0;case"number":return Kc(n);case"string":return qy.test(n);default:return!1}}function fo(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Kc(n)?0|n:void 0}function zg(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Kc(n)?n>>>0:void 0}function Am(n){if(n[0]==="-")return!1;let e=n.length;return e<20||e===20&&Number(n.substring(0,6))<184467}function Vg(n){let e=n.length;return n[0]==="-"?e<20||e===20&&Number(n.substring(0,7))>-922337:e<19||e===19&&Number(n.substring(0,6))<922337}function Hg(n){return Vg(n)?n:(Yc(n),Bg())}function id(n){return n=no(n),Ds(n)||(ur(n),n=td(yt,Ft)),n}function Gg(n){var e=no(Number(n));return Ds(e)?String(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Hg(n))}function Em(n){var e=no(Number(n));return Ds(e)?Ls(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Gc()?Ls(_a(64,BigInt(n))):Ls(Hg(n)))}function Rm(n){if(Ds(n))n=Ls(id(n));else{if(n=no(n),Ds(n))n=String(n);else{let e=String(n);Vg(e)?n=e:(ur(n),n=Bg())}n=Ls(n)}return n}function Ru(n){return n==null?n:typeof n=="bigint"?(Eu(n)?n=Number(n):(n=_a(64,n),n=Eu(n)?Number(n):String(n)),n):xa(n)?typeof n=="number"?id(n):Gg(n):void 0}function Yy(n){if(n==null)return n;var e=typeof n;if(e==="bigint")return String(Wy(64,n));if(xa(n)){if(e==="string")return e=no(Number(n)),Ds(e)&&e>=0?n=String(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Am(n)||(Yc(n),n=ga(yt,Ft))),n;if(e==="number")return(n=no(n))>=0&&Ds(n)?n:(function(t){if(t<0){ur(t);var i=ga(yt,Ft);return t=Number(i),Ds(t)?t:i}return Am(i=String(t))?i:(ur(t),ed(yt,Ft))})(n)}}function Wg(n){if(typeof n!="string")throw Error();return n}function po(n){if(n!=null&&typeof n!="string")throw Error();return n}function io(n){return n==null||typeof n=="string"?n:void 0}function sd(n,e,t,i){if(n!=null&&typeof n=="object"&&n.W===ba)return n;if(!Array.isArray(n))return t?2&i?((n=e[vm])||(uo((n=new e).u),n=e[vm]=n),e=n):e=new e:e=void 0,e;let s=t=0|n[Re];return s===0&&(s|=32&i),s|=2&i,s!==t&&Gt(n,s),new e(n)}function Ky(n,e,t){if(e)e:{if(!xa(e=n))throw Tu("int64");switch(typeof e){case"string":e=Em(e);break e;case"bigint":e=Ls(_a(64,e));break e;default:e=Rm(e)}}else n=typeof(e=n),e=e==null?e:n==="bigint"?Ls(_a(64,e)):xa(e)?n==="string"?Em(e):Rm(e):void 0;return(n=e)==null?t?Xy:void 0:n}function Zy(n){return n}function Cm(n){return n}function mu(n){if(2&n.M)throw Error("Cannot mutate an immutable Map")}function Qy(n,e,t,i,s,r){return n=sd(n,i,t,r),s&&(n=Jc(n)),n}function ev(n){return n}function tv(n){return[n,this.get(n)]}function Im(){return nv||=new Oi(uo([]),void 0,void 0,void 0,jy)}function Cu(n,e,t,i,s){if(n!=null){if(Array.isArray(n)){let r=0|n[Re];return n.length===0&&1&r?void 0:s&&2&r?n:Zc(n,e,t,i!==void 0,s)}return e(n,i)}}function Zc(n,e,t,i,s){let r=i||t?0|n[Re]:0,o=i?!!(32&r):void 0,a=0,c=(i=Pn(n)).length;for(let g=0;g<c;g++){var l=i[g];if(g===c-1&&Wc(l)){var h=e,u=t,d=o,f=s;let _;for(let p in l){let m=Cu(l[p],h,u,d,f);m!=null&&((_??={})[p]=m)}l=_}else l=Cu(i[g],e,t,o,s);i[g]=l,l!=null&&(a=g+1)}return a<c&&(i.length=a),t&&((n=$u(n))&&(i[to]=Pn(n)),t(r,i)),i}function sv(n){return Cu(n,rd,void 0,void 0,!1)}function rd(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Eu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(lr(n))return lr(n)&&Zu(Ug),xm(n);if(n.W===ba)return Yg(n);if(n instanceof is){let e=n.g;return e==null?"":typeof e=="string"?e:n.g=xm(e)}return n instanceof Oi?n.La():void 0}return n}function Yg(n){var e=n.u;n=Zc(e,rd,void 0,void 0,!1);var t=0|e[Re];if((e=n.length)&&!(512&t)){var i=n[e-1],s=!1;Wc(i)?(e--,s=!0):i=void 0;var r=e-(t=512&t?0:-1),o=(Xg??Zy)(r,t,n,i);if(i&&(n[e]=void 0),r<o&&i){for(var a in r=!0,i){let c=+a;c<=o?(n[s=c+t]=i[a],e=Math.max(s+1,e),s=!1,delete i[a]):r=!1}r&&(i=void 0)}for(r=e-1;e>0;r=e-1)if((a=n[r])==null)e--,s=!0;else{if(!((r-=t)>=o))break;(i??={})[r]=a,e--,s=!0}s&&(n.length=e),i&&n.push(i)}return n}function Us(n,e,t){return n=Kg(n,e[0],e[1],t?1:2),e!==qg&&t&&Hc(n,8192),n}function Kg(n,e,t,i){if(n==null){var s=96;t?(n=[t],s|=512):n=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(8192&(s=0|n[Re])||!(64&s)||2&s||Zu(Uy),1024&s)throw Error("farr");if(64&s)return n;if(i===1||i===2||(s|=64),t&&(s|=512,t!==n[0]))throw Error("mid");e:{var r=(t=n).length;if(r){var o=r-1;if(Wc(i=t[o])){if((o-=e=512&(s|=256)?0:-1)>=1024)throw Error("pvtlmt");for(var a in i)(r=+a)<o&&(t[r+e]=i[a],delete i[a]);s=-16760833&s|(1023&o)<<14;break e}}if(e){if((a=Math.max(e,r-(512&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Gt(n,s),n}function Iu(n,e,t=Au){if(n!=null){if(Cg&&n instanceof Uint8Array)return e?n:new Uint8Array(n);if(Array.isArray(n)){var i=0|n[Re];return 2&i?n:(e&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e?(Gt(n,34|i),4&i&&Object.freeze(n),n):Zc(n,Iu,4&i?Au:t,!0,!0))}return n.W===ba?n=2&(i=0|(t=n.u)[Re])?n:new n.constructor(jc(t,i,!0)):n instanceof Oi&&!(2&n.M)&&(t=uo(n.da(Iu)),n=new Oi(t,n.I,n.S,n.X)),n}}function jc(n,e,t){let i=t||2&e?Au:Ny,s=!!(32&e);return n=(function(r,o,a){let c=Pn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return(r=$u(r))&&(c[to]=Pn(r)),c})(n,e,(r=>Iu(r,s,i))),Hc(n,32|(t?2:0)),n}function Jc(n){let e=n.u,t=0|e[Re];return 2&t?new n.constructor(jc(e,t,!1)):n}function so(n,e){return as(n=n.u,0|n[Re],e)}function as(n,e,t){if(t===-1)return null;let i=t+(512&e?0:-1),s=n.length-1;return i>=s&&256&e?n[s][t]:i<=s?n[i]:void 0}function St(n,e,t){let i=n.u,s=0|i[Re];return ks(s),It(i,s,e,t),n}function It(n,e,t,i){let s=512&e?0:-1,r=t+s;var o=n.length-1;return r>=o&&256&e?(n[o][t]=i,e):r<=o?(n[r]=i,e):(i!==void 0&&(t>=(o=e>>14&1023||536870912)?i!=null&&(n[o+s]={[t]:i},Gt(n,e|=256)):n[r]=i),e)}function Rc(n,e){let t=0|(n=n.u)[Re],i=as(n,t,e),s=zs(i);return s!=null&&s!==i&&It(n,t,e,s),s}function Zg(n){let e=0|(n=n.u)[Re],t=as(n,e,1),i=Ju(t,!0);return i!=null&&i!==t&&It(n,e,1,i),i}function or(){return Fy===void 0?2:4}function ar(n,e,t,i,s){let r=n.u,o=2&(n=0|r[Re])?1:i;s=!!s;let a=0|(i=od(r,n,e))[Re];if(!(4&a)){4&a&&(i=Pn(i),a=ss(a,n),n=It(r,n,e,i));let c=0,l=0;for(;c<i.length;c++){let h=t(i[c]);h!=null&&(i[l++]=h)}l<c&&(i.length=l),a=ad(a,n),t=-2049&(20|a),a=t&=-4097,Gt(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?ns(a)||(s=a,a|=2,a!==s&&Gt(i,a),Object.freeze(i)):(o===2&&ns(a)&&(i=Pn(i),a=ss(a,n),a=Ns(a,n,s),Gt(i,a),n=It(r,n,e,i)),ns(a)||(e=a,a=Ns(a,n,s),a!==e&&Gt(i,a))),i}function od(n,e,t){return n=as(n,e,t),Array.isArray(n)?n:ju}function ad(n,e){return n===0&&(n=ss(n,e)),1|n}function ns(n){return!!(2&n)&&!!(4&n)||!!(1024&n)}function jg(n){n=Pn(n);for(let e=0;e<n.length;e++){let t=n[e]=Pn(n[e]);Array.isArray(t[1])&&(t[1]=uo(t[1]))}return n}function Pu(n,e,t,i){let s=0|(n=n.u)[Re];ks(s),It(n,s,e,(i==="0"?Number(t)===0:t===i)?void 0:t)}function mo(n,e,t,i){ks(e);let s=od(n,e,t),r=s!==ju;if(64&e||!(8192&e)||!r){let o=r?0|s[Re]:0,a=o;(!r||2&a||ns(a)||4&a&&!(32&a))&&(s=Pn(s),a=ss(a,e),e=It(n,e,t,s)),a=-13&ad(a,e),a=Ns(i?-17&a:16|a,e,!0),a!==o&&Gt(s,a)}return s}function gu(n,e){var t=B0;return ld(cd(n=n.u),n,0|n[Re],t)===e?e:-1}function cd(n){if(Vc)return n[oa]??(n[oa]=new Map);if(oa in n)return n[oa];let e=new Map;return Object.defineProperty(n,oa,{value:e}),e}function Jg(n,e,t,i){let s=cd(n),r=ld(s,n,e,t);return r!==i&&(r&&(e=It(n,e,r)),s.set(t,i)),e}function ld(n,e,t,i){let s=n.get(i);if(s!=null)return s;s=0;for(let r=0;r<i.length;r++){let o=i[r];as(e,t,o)!=null&&(s!==0&&(t=It(e,t,s)),s=o)}return n.set(i,s),s}function hd(n,e,t){let i=0|n[Re],s=as(n,i,t),r;if(s!=null&&s.W===ba)return(e=Jc(s))!==s&&It(n,i,t,e),e.u;if(Array.isArray(s)){let o=0|s[Re];r=2&o?Us(jc(s,o,!1),e,!0):64&o?s:Us(r,e,!0)}else r=Us(void 0,e,!0);return r!==s&&It(n,i,t,r),r}function $g(n,e,t){let i=0|(n=n.u)[Re],s=as(n,i,t);return(e=sd(s,e,!1,i))!==s&&e!=null&&It(n,i,t,e),e}function st(n,e,t){if((e=$g(n,e,t))==null)return e;let i=0|(n=n.u)[Re];if(!(2&i)){let s=Jc(e);s!==e&&It(n,i,t,e=s)}return e}function Qg(n,e,t,i,s,r,o){n=n.u;var a=!!(2&e);let c=a?1:s;r=!!r,o&&=!a;var l=0|(s=od(n,e,i))[Re];if(!(a=!!(4&l))){var h=s,u=e;let d=!!(2&(l=ad(l,e)));d&&(u|=2);let f=!d,g=!0,_=0,p=0;for(;_<h.length;_++){let m=sd(h[_],t,!1,u);if(m instanceof t){if(!d){let x=!!(2&(0|m.u[Re]));f&&=!x,g&&=x}h[p++]=m}}p<_&&(h.length=p),l|=4,l=g?16|l:-17&l,Gt(h,l=f?8|l:-9&l),d&&Object.freeze(h)}if(o&&!(8&l||!s.length&&(c===1||c===4&&32&l))){for(ns(l)&&(s=Pn(s),l=ss(l,e),e=It(n,e,i,s)),t=s,o=l,h=0;h<t.length;h++)(l=t[h])!==(u=Jc(l))&&(t[h]=u);o|=8,Gt(t,o=t.length?-17&o:16|o),l=o}return c===1||c===4&&32&l?ns(l)||(e=l,(l|=!s.length||16&l&&(!a||32&l)?2:1024)!==e&&Gt(s,l),Object.freeze(s)):(c===2&&ns(l)&&(Gt(s=Pn(s),l=Ns(l=ss(l,e),e,r)),e=It(n,e,i,s)),ns(l)||(i=l,(l=Ns(l,e,r))!==i&&Gt(s,l))),s}function rs(n,e,t){let i=0|n.u[Re];return Qg(n,i,e,t,or(),!1,!(2&i))}function Ce(n,e,t,i){return i==null&&(i=void 0),St(n,t,i)}function da(n,e,t,i){i==null&&(i=void 0);e:{let s=0|(n=n.u)[Re];if(ks(s),i==null){let r=cd(n);if(ld(r,n,s,t)!==e)break e;r.set(t,0)}else s=Jg(n,s,t,e);It(n,s,e,i)}}function ss(n,e){return-1025&(n=32|(2&e?2|n:-3&n))}function Ns(n,e,t){return 32&e&&t||(n&=-33),n}function $c(n,e,t){ks(0|n.u[Re]),ar(n,e,io,2,!0).push(Wg(t))}function Nc(n,e,t,i){let s=0|n.u[Re];ks(s),n=Qg(n,s,t,e,2,!0),i=i??new t,n.push(i),n[Re]=2&(0|i.u[Re])?-9&n[Re]:-17&n[Re]}function ri(n,e){return fo(so(n,e))}function oi(n,e){return io(so(n,e))}function Bt(n,e){return Rc(n,e)??0}function ya(n,e,t){if(t!=null&&typeof t!="boolean")throw n=typeof t,Error(`Expected boolean but got ${n!="object"?n:t?Array.isArray(t)?"array":n:"null"}: ${t}`);St(n,e,t)}function Bi(n,e,t){if(t!=null){if(typeof t!="number"||!Kc(t))throw Tu("int32");t|=0}St(n,e,t)}function we(n,e,t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);St(n,e,t)}function Fc(n,e,t){{let o=n.u,a=0|o[Re];if(ks(a),t==null)It(o,a,e);else{var i=n=0|t[Re],s=ns(n),r=s||Object.isFrozen(t);for(s||(n=0),r||(t=Pn(t),i=0,n=Ns(n=ss(n,a),a,!0),r=!1),n|=21,s=0;s<t.length;s++){let c=t[s],l=Wg(c);Object.is(c,l)||(r&&(t=Pn(t),i=0,n=Ns(n=ss(n,a),a,!0),r=!1),t[s]=l)}n!==i&&(r&&(t=Pn(t),n=Ns(n=ss(n,a),a,!0)),Gt(t,n)),It(o,a,e,t)}}}function e0(n,e){return Error(`Invalid wire type: ${n} (at position ${e})`)}function ud(){return Error("Failed to read varint, encoding is invalid.")}function t0(n,e){return Error(`Tried to read past the end of the data ${e} > ${n}`)}function dd(n){if(typeof n=="string")return{buffer:Pg(n),O:!1};if(Array.isArray(n))return{buffer:new Uint8Array(n),O:!1};if(n.constructor===Uint8Array)return{buffer:n,O:!1};if(n.constructor===ArrayBuffer)return{buffer:new Uint8Array(n),O:!1};if(n.constructor===is)return{buffer:Ku(n)||new Uint8Array(0),O:!0};if(n instanceof Uint8Array)return{buffer:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),O:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function fd(n,e){let t,i=0,s=0,r=0,o=n.h,a=n.g;do t=o[a++],i|=(127&t)<<r,r+=7;while(r<32&&128&t);for(r>32&&(s|=(127&t)>>4),r=3;r<32&&128&t;r+=7)t=o[a++],s|=(127&t)<<r;if(cr(n,a),t<128)return e(i>>>0,s>>>0);throw ud()}function pd(n){let e=0,t=n.g,i=t+10,s=n.h;for(;t<i;){let r=s[t++];if(e|=r,(128&r)==0)return cr(n,t),!!(127&e)}throw ud()}function Fs(n){let e=n.h,t=n.g,i=e[t++],s=127&i;if(128&i&&(i=e[t++],s|=(127&i)<<7,128&i&&(i=e[t++],s|=(127&i)<<14,128&i&&(i=e[t++],s|=(127&i)<<21,128&i&&(i=e[t++],s|=i<<28,128&i&&128&e[t++]&&128&e[t++]&&128&e[t++]&&128&e[t++]&&128&e[t++])))))throw ud();return cr(n,t),s}function os(n){return Fs(n)>>>0}function Lu(n){var e=n.h;let t=n.g,i=e[t],s=e[t+1],r=e[t+2];return e=e[t+3],cr(n,n.g+4),(i<<0|s<<8|r<<16|e<<24)>>>0}function Du(n){var e=Lu(n);n=2*(e>>31)+1;let t=e>>>23&255;return e&=8388607,t==255?e?NaN:n*(1/0):t==0?1401298464324817e-60*n*e:n*Math.pow(2,t-150)*(e+8388608)}function rv(n){return Fs(n)}function _u(n,e,{aa:t=!1}={}){n.aa=t,e&&(e=dd(e),n.h=e.buffer,n.m=e.O,n.j=0,n.l=n.h.length,n.g=n.j)}function cr(n,e){if(n.g=e,e>n.l)throw t0(n.l,e)}function n0(n,e){if(e<0)throw Error(`Tried to read a negative byte length: ${e}`);let t=n.g,i=t+e;if(i>n.l)throw t0(e,n.l-t);return n.g=i,t}function i0(n,e){if(e==0)return hr();var t=n0(n,e);return n.aa&&n.m?t=n.h.subarray(t,t+e):(n=n.h,t=t===(e=t+e)?new Uint8Array(0):Gy?n.slice(t,e):new Uint8Array(n.subarray(t,e))),t.length==0?hr():new is(t,eo)}function s0(n){var e=n.g;if(e.g==e.l)return!1;n.l=n.g.g;var t=os(n.g);if(e=t>>>3,!((t&=7)>=0&&t<=5))throw e0(t,n.l);if(e<1)throw Error(`Invalid field number: ${e} (at position ${n.l})`);return n.m=e,n.h=t,!0}function Cc(n){switch(n.h){case 0:n.h!=0?Cc(n):pd(n.g);break;case 1:cr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Cc(n);else{var e=os(n.g);cr(n=n.g,n.g+e)}break;case 5:cr(n=n.g,n.g+4);break;case 3:for(e=n.m;;){if(!s0(n))throw Error("Unmatched start-group tag: stream EOF");if(n.h==4){if(n.m!=e)throw Error("Unmatched end-group tag");break}Cc(n)}break;default:throw e0(n.h,n.l)}}function Sa(n,e,t){let i=n.g.l,s=os(n.g),r=n.g.g+s,o=r-i;if(o<=0&&(n.g.l=r,t(e,n,void 0,void 0,void 0),o=r-n.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return n.g.g=r,n.g.l=i,e}function md(n){var e=os(n.g),t=n0(n=n.g,e);if(n=n.h,wy){var i,s=n;(i=du)||(i=du=new TextDecoder("utf-8",{fatal:!0})),e=t+e,s=t===0&&e===s.length?s:s.subarray(t,e);try{var r=i.decode(s)}catch(a){if(Mc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Mc=!0}catch{Mc=!1}}throw!Mc&&(du=void 0),a}}else{e=(r=t)+e,t=[];let a,c=null;for(;r<e;){var o=n[r++];o<128?t.push(o):o<224?r>=e?rr():(a=n[r++],o<194||(192&a)!=128?(r--,rr()):t.push((31&o)<<6|63&a)):o<240?r>=e-1?rr():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,rr()):t.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=e-2?rr():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,rr()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,t.push(55296+(o>>10&1023),56320+(1023&o)))):rr(),t.length>=8192&&(c=mm(c,t),t.length=0)}r=mm(c,t)}return r}function r0(n){let e=os(n.g);return i0(n.g,e)}function Qc(n,e,t){var i=os(n.g);for(i=n.g.g+i;n.g.g<i;)t.push(e(n.g))}function _i(n,e,t){e.g?e.m(n,e.g,e.h,t):e.m(n,e.h,t)}function Lm(n){return n?/^\d+$/.test(n)?(Yc(n),new Uu(yt,Ft)):null:ov||=new Uu(0,0)}function Dm(n){return n?/^-?\d+$/.test(n)?(Yc(n),new Nu(yt,Ft)):null:av||=new Nu(0,0)}function jr(n,e,t){for(;t>0||e>127;)n.g.push(127&e|128),e=(e>>>7|t<<25)>>>0,t>>>=7;n.g.push(e)}function go(n,e){for(;e>127;)n.g.push(127&e|128),e>>>=7;n.g.push(e)}function el(n,e){if(e>=0)go(n,e);else{for(let t=0;t<9;t++)n.g.push(127&e|128),e>>=7;n.g.push(1)}}function va(n,e){n.g.push(e>>>0&255),n.g.push(e>>>8&255),n.g.push(e>>>16&255),n.g.push(e>>>24&255)}function ro(n,e){e.length!==0&&(n.l.push(e),n.h+=e.length)}function Wn(n,e,t){go(n.g,8*e+t)}function gd(n,e){return Wn(n,e,2),e=n.g.end(),ro(n,e),e.push(n.h),e}function _d(n,e){var t=e.pop();for(t=n.h+n.g.length()-t;t>127;)e.push(127&t|128),t>>>=7,n.h++;e.push(t),n.h++}function tl(n,e,t){Wn(n,e,2),go(n.g,t.length),ro(n,n.g.end()),ro(n,t)}function Oc(n,e,t,i){t!=null&&(e=gd(n,e),i(t,n),_d(n,e))}function xi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}function nl(n,e){return new _o(n,e,xd)}function u0(n,e,t,i,s){Oc(n,t,m0(e,i),s)}function dr(n,e,t,i){var s=i[n];if(s)return s;(s={}).Ma=i,s.T=(function(u){switch(typeof u){case"boolean":return qg||=[0,void 0,!0];case"number":return u>0?void 0:u===0?iv||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ga=r,typeof(r=i[++o])=="function"&&(s.la=!0,d0??=r,f0??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof _o?u=r:(u=cv,o--),u?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){let d=a[c];l?t(s,c,u,l,d):e(s,c,u,d)}}return i[n]=s}function p0(n){return Array.isArray(n)?n[0]instanceof _o?n:[lv,n]:[n,void 0]}function m0(n,e){return n instanceof be?n.u:Array.isArray(n)?Us(n,e,!1):void 0}function Sd(n,e,t,i){let s=t.g;n[e]=i?(r,o,a)=>s(r,o,a,i):s}function wd(n,e,t,i,s){let r=t.g,o,a;n[e]=(c,l,h)=>r(c,l,h,a||=dr(bd,Sd,wd,i).T,o||=Td(i),s)}function Td(n){let e=n[Um];if(e!=null)return e;let t=dr(bd,Sd,wd,n);return e=t.la?(i,s)=>d0(i,s,t):(i,s)=>{let r=0|i[Re];for(;s0(s)&&s.h!=4;){var o=s.m,a=t[o];if(a==null){var c=t.ga;c&&(c=c[o])&&(c=hv(c))!=null&&(a=t[o]=c)}a!=null&&a(s,i,o)||(o=(a=s).l,Cc(a),a.fa?a=void 0:(c=a.g.g-o,a.g.g=o,a=i0(a.g,c)),o=i,a&&((c=o[to])?c.push(a):o[to]=[a]))}return 8192&r&&uo(i),!0},n[Um]=e}function hv(n){let e=(n=p0(n))[0].g;if(n=n[1]){let t=Td(n),i=dr(bd,Sd,wd,n).T;return(s,r,o)=>e(s,r,o,i,t)}return e}function sl(n,e,t){n[e]=t.h}function rl(n,e,t,i){let s,r,o=t.h;n[e]=(a,c,l)=>o(a,c,l,r||=dr(il,sl,rl,i).T,s||=g0(i))}function g0(n){let e=n[Nm];if(!e){let t=dr(il,sl,rl,n);e=(i,s)=>_0(i,s,t),n[Nm]=e}return e}function _0(n,e,t){(function(i,s,r){let o=512&s?0:-1,a=i.length,c=a+((s=64&s?256&s:!!a&&Wc(i[a-1]))?-1:0);for(let l=0;l<c;l++)r(l-o,i[l]);if(s){i=i[a-1];for(let l in i)!isNaN(l)&&r(+l,i[l])}})(n,0|n[Re]|(t.T[1]?512:0),((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ga)&&(c=c[a])){var l=(c=p0(c))[0].h;if(c=c[1]){let h=g0(c),u=dr(il,sl,rl,c).T;c=o.la?f0(u,h):(d,f,g)=>l(d,f,g,u,h)}else c=l;return o[a]=c}})(t,i);r&&r(e,s,i)}})),(n=$u(n))&&(function(i,s){ro(i,i.g.end());for(let r=0;r<s.length;r++)ro(i,Ku(s[r])||new Uint8Array(0))})(e,n)}function xo(n,e){if(Array.isArray(e)){var t=0|e[Re];if(4&t)return e;for(var i=0,s=0;i<e.length;i++){let r=n(e[i]);r!=null&&(e[s++]=r)}return s<i&&(e.length=s),Gt(e,-6145&(5|t)),2&t&&Object.freeze(e),e}}function Mn(n,e,t){return new _o(n,e,t)}function yo(n,e,t){return new _o(n,e,t)}function bn(n,e,t){It(n,0|n[Re],e,t)}function x0(n,e,t){if(e=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(_a(64,i));if(xa(i)){if(s==="string")return Gg(i);if(s==="number")return id(i)}})(e),e!=null&&(typeof e=="string"&&Dm(e),e!=null))switch(Wn(n,t,0),typeof e){case"number":n=n.g,ur(e),jr(n,yt,Ft);break;case"bigint":t=BigInt.asUintN(64,e),t=new Nu(Number(t&BigInt(4294967295)),Number(t>>BigInt(32))),jr(n.g,t.h,t.g);break;default:t=Dm(e),jr(n.g,t.h,t.g)}}function y0(n,e,t){(e=fo(e))!=null&&e!=null&&(Wn(n,t,0),el(n.g,e))}function v0(n,e,t){(e=kg(e))!=null&&(Wn(n,t,0),n.g.g.push(e?1:0))}function M0(n,e,t){(e=io(e))!=null&&tl(n,t,Ag(e))}function b0(n,e,t,i,s){Oc(n,t,m0(e,i),s)}function S0(n,e,t){e==null||typeof e=="string"||e instanceof is||(lr(e)?lr(e)&&Zu(Ug):e=void 0),e!=null&&tl(n,t,dd(e).buffer)}function w0(n,e,t){return(n.h===5||n.h===2)&&(e=mo(e,0|e[Re],t,!1),n.h==2?Qc(n,Du,e):e.push(Du(n.g)),!0)}function yi(n,e){return new Fu(n,e)}function Vs(n,e){return(t,i)=>{if(wc.length){let r=wc.pop();r.o(i),_u(r.g,t,i),t=r}else t=new class{constructor(r,o){if(Pm.length){let a=Pm.pop();_u(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,_u(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.aa=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:r=!1}={}){this.fa=r}}(t,i);try{let r=new n,o=r.u;Td(e)(o,t);var s=r}finally{t.g.clear(),t.m=-1,t.h=-1,wc.length<100&&wc.push(t)}return s}}function al(n){return function(){let e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};_0(this.u,e,dr(il,sl,rl,n)),ro(e,e.g.end());let t=new Uint8Array(e.h),i=e.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];t.set(a,r),r+=a.length}return e.l=[t],t}}function km(n){yu===void 0&&(yu=(function(){let t=null;if(!Bm)return t;try{let i=s=>s;t=Bm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return t})());var e=yu;return new class{constructor(t){this.g=t}toString(){return this.g+""}}(e?e.createScriptURL(n):n)}function gv(n,...e){if(e.length===0)return km(n[0]);let t=n[0];for(let i=0;i<e.length;i++)t+=encodeURIComponent(e[i])+n[i+1];return km(t)}function Xn(n,e){Pu(n,2,po(e),"")}function wt(n,e){$c(n,3,e)}function et(n,e){$c(n,4,e)}function qn(n,e){Nc(n,1,vn,e)}function Tt(n,e){$c(n,10,e)}function ot(n,e){$c(n,15,e)}function Bu(n,e){return e=e?e.clone():new Ed,n.displayNamesLocale!==void 0?St(e,1,po(n.displayNamesLocale)):n.displayNamesLocale===void 0&&St(e,1),n.maxResults!==void 0?Bi(e,2,n.maxResults):"maxResults"in n&&St(e,2),n.scoreThreshold!==void 0?we(e,3,n.scoreThreshold):"scoreThreshold"in n&&St(e,3),n.categoryAllowlist!==void 0?Fc(e,4,n.categoryAllowlist):"categoryAllowlist"in n&&St(e,4),n.categoryDenylist!==void 0?Fc(e,5,n.categoryDenylist):"categoryDenylist"in n&&St(e,5),e}function Nd(n,e=-1,t=""){return{categories:n.map((i=>({index:ri(i,1)??0??-1,score:Bt(i,2)??0,categoryName:oi(i,3)??""??"",displayName:oi(i,4)??""??""}))),headIndex:e,headName:t}}function o1(n){var e=ar(n,3,zs,or()),t=ar(n,2,fo,or()),i=ar(n,1,io,or()),s=ar(n,9,io,or());let r={categories:[],keypoints:[]};for(let o=0;o<e.length;o++)r.categories.push({score:e[o],index:t[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((e=st(n,vu,4)?.h())&&(r.boundingBox={originX:ri(e,1)??0,originY:ri(e,2)??0,width:ri(e,3)??0,height:ri(e,4)??0,angle:0}),st(n,vu,4)?.g().length)for(let o of st(n,vu,4).g())r.keypoints.push({x:Rc(o,1)??0,y:Rc(o,2)??0,score:Rc(o,4)??0,label:oi(o,3)??""});return r}function hl(n){let e=[];for(let t of rs(n,F0,1))e.push({x:Bt(t,1)??0,y:Bt(t,2)??0,z:Bt(t,3)??0,visibility:Bt(t,4)??0});return e}function pa(n){let e=[];for(let t of rs(n,N0,1))e.push({x:Bt(t,1)??0,y:Bt(t,2)??0,z:Bt(t,3)??0,visibility:Bt(t,4)??0});return e}function Zm(n){return Array.from(n,(e=>e>127?e-256:e))}function jm(n,e){if(n.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${e.length}).`);let t=0,i=0,s=0;for(let r=0;r<n.length;r++)t+=n[r]*e[r],i+=n[r]*n[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return t/Math.sqrt(i*s)}async function a1(){if(Tc===void 0)try{await WebAssembly.instantiate(Gv),Tc=!0}catch{Tc=!1}return Tc}async function aa(n,e=gv``){let t=await a1()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${e}/${n}_${t}.js`,wasmBinaryPath:`${e}/${n}_${t}.wasm`}}function c1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function Jm(n){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=n.toString(),e.crossOrigin="anonymous",new Promise(((t,i)=>{e.addEventListener("load",(()=>{t()}),!1),e.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(e)}))}importScripts(n.toString())}function l1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ee(n,e,t){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),t(e=n.i.stringToNewUTF8(e)),n.i._free(e)}function $m(n,e,t){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(t?n.i._bindTextureToStream(t):n.i._bindTextureToCanvas(),!(t=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),n.i.gpuOriginForWebTexturesIsBottomLeft&&t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=l1(e);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Qm(n,e,t){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=n.i.stringToNewUTF8(e[s]);e=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,e>>2),t(e);for(let s of i)n.i._free(s);n.i._free(e)}function Di(n,e,t){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[e]=t}function Rs(n,e,t){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[e]=(s,r,o)=>{r?(t(i,o),i=[]):i.push(s)}}async function Wv(n,e,t,i){return n=await(async(s,r,o,a,c)=>{if(r&&await Jm(r),!self.ModuleFactory||o&&(await Jm(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,t.wasmLoaderPath,t.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?t.wasmBinaryPath.toString():t.assetBinaryPath&&s.endsWith(".data")?t.assetBinaryPath.toString():s}),await n.o(i),n}function Mu(n,e){let t=st(n.baseOptions,Bc,1)||new Bc;typeof e=="string"?(St(t,2,po(e)),St(t,1)):e instanceof Uint8Array&&(St(t,1,Ju(e,!1)),St(t,2)),Ce(n.baseOptions,0,1,t)}function eg(n){try{let e=n.G.length;if(e===1)throw Error(n.G[0].message);if(e>1)throw Error("Encountered multiple errors: "+n.G.map((t=>t.message)).join(", "))}finally{n.G=[]}}function me(n,e){n.B=Math.max(n.B,e)}function ul(n,e){n.A=new vn,Xn(n.A,"PassThroughCalculator"),wt(n.A,"free_memory"),et(n.A,"free_memory_unused_out"),Tt(e,"free_memory"),qn(e,n.A)}function oo(n,e){wt(n.A,e),et(n.A,e+"_unused_out")}function dl(n){n.g.addBoolToStream(!0,"free_memory",n.B)}function yn(n,e){if(!n)throw Error(`Unable to obtain required WebGL resource: ${e}`);return n}function tg(n,e,t){let i=n.g;if(t=yn(i.createShader(t),"Failed to create WebGL shader"),i.shaderSource(t,e),i.compileShader(t),!i.getShaderParameter(t,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(t)}`);return i.attachShader(n.h,t),t}function ng(n,e){let t=n.g,i=yn(t.createVertexArray(),"Failed to create vertex array");t.bindVertexArray(i);let s=yn(t.createBuffer(),"Failed to create buffer");t.bindBuffer(t.ARRAY_BUFFER,s),t.enableVertexAttribArray(n.P),t.vertexAttribPointer(n.P,2,t.FLOAT,!1,0,0),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),t.STATIC_DRAW);let r=yn(t.createBuffer(),"Failed to create buffer");return t.bindBuffer(t.ARRAY_BUFFER,r),t.enableVertexAttribArray(n.J),t.vertexAttribPointer(n.J,2,t.FLOAT,!1,0,0),t.bufferData(t.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindVertexArray(null),new zu(t,i,s,r)}function Fd(n,e){if(n.g){if(e!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=e}function Ta(n,e,t,i){return Fd(n,e),n.h||(n.m(),n.C()),t?(n.s||(n.s=ng(n,!0)),t=n.s):(n.v||(n.v=ng(n,!1)),t=n.v),e.useProgram(n.h),t.bind(),n.l(),n=i(),t.g.bindVertexArray(null),n}function Bs(n,e,t){return Fd(n,e),n=yn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),n}function fl(n,e,t){Fd(n,e),n.A||(n.A=yn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,n.A),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}function Od(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}function ts(n,e){switch(e){case 0:return n.g.find((t=>t instanceof Uint8Array));case 1:return n.g.find((t=>t instanceof Float32Array));case 2:return n.g.find((t=>typeof WebGLTexture<"u"&&t instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function Vu(n){var e=ts(n,1);if(!e){if(e=ts(n,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(n.width*n.height);let i=ao(n);var t=Bd(n);if(fl(t,i,h1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){t=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,t);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=t[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,e)}n.g.push(e)}return e}function h1(n){let e=ts(n,2);if(!e){let t=ao(n);e=d1(n);let i=Vu(n),s=u1(n);t.texImage2D(t.TEXTURE_2D,0,s,n.width,n.height,0,t.RED,t.FLOAT,i),Hu(n)}return e}function ao(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=yn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function u1(n){if(n=ao(n),!Ac)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Ac=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ac=n.R16F}return Ac}function Bd(n){return n.l||(n.l=new vo),n.l}function d1(n){let e=ao(n);e.viewport(0,0,n.width,n.height),e.activeTexture(e.TEXTURE0);let t=ts(n,2);return t||(t=Bs(Bd(n),e,n.m?e.LINEAR:e.NEAREST),n.g.push(t),n.j=!0),e.bindTexture(e.TEXTURE_2D,t),t}function Hu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function bu(n){return{...Yv,fillColor:(n=n||{}).color,...n}}function Qi(n,e){return n instanceof Function?n(e):n}function sg(n,e,t){return Math.max(Math.min(e,t),Math.min(Math.max(e,t),n))}function ca(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function Ma(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function rg(n,e,t){if(e.R())t(e.N());else{let i=e.ja()?e.ha():e.ia();n.m=n.m??new vo;let s=Ma(n);t((n=new Zt([i],e.m,!1,s.canvas,n.m,e.width,e.height)).N()),n.close()}}function og(n,e,t,i){let s=(function(a){return a.g||(a.g=new Xv),a.g})(n),r=Ma(n),o=Array.isArray(t)?new ImageData(new Uint8ClampedArray(t),1,1):t;Ta(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.B),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.H&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[p,m]of f){f=p;let x=m;var _=g.next();if(_.done)return!1;let[v,y]=_.value;if(_=y,f!==v||x[0]!==_[0]||x[1]!==_[1]||x[2]!==_[2]||x[3]!==_[3])return!1}return!!g.next().done})(c.H,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.H=u;let f=Array(1024).fill(0);u.forEach(((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=g[0],f[4*_+1]=g[1],f[4*_+2]=g[2],f[4*_+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function ag(n,e,t,i){let s=Ma(n),r=(function(c){return c.h||(c.h=new qv),c.h})(n),o=Array.isArray(t)?new ImageData(new Uint8ClampedArray(t),1,1):t,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Ta(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.B),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}function Fi(n,e){switch(e){case 0:return n.g.find((t=>t instanceof ImageData));case 1:return n.g.find((t=>typeof ImageBitmap<"u"&&t instanceof ImageBitmap));case 2:return n.g.find((t=>typeof WebGLTexture<"u"&&t instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function f1(n){var e=Fi(n,0);if(!e){e=co(n);let t=pl(n),i=new Uint8Array(n.width*n.height*4);fl(t,e,Pc(n)),e.readPixels(0,0,n.width,n.height,e.RGBA,e.UNSIGNED_BYTE,i),Od(t),e=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(e)}return e}function Pc(n){let e=Fi(n,2);if(!e){let t=co(n);e=Lc(n);let i=Fi(n,1)||f1(n);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,i),ha(n)}return e}function co(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=yn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function pl(n){return n.l||(n.l=new vo),n.l}function Lc(n){let e=co(n);e.viewport(0,0,n.width,n.height),e.activeTexture(e.TEXTURE0);let t=Fi(n,2);return t||(t=Bs(pl(n),e),n.g.push(t),n.m=!0),e.bindTexture(e.TEXTURE_2D,t),t}function ha(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function cg(n){let e=co(n);return Ta(pl(n),e,!0,(()=>(function(t,i){let s=t.canvas;if(s.width===t.width&&s.height===t.height)return i();let r=s.width,o=s.height;return s.width=t.width,s.height=t.height,t=i(),s.width=r,s.height=o,t})(n,(()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}function vi(...n){return n.map((([e,t])=>({start:e,end:t})))}async function Je(n,e,t){return(async function(i,s,r,o){return Wv(i,s,r,o)})(n,t.canvas??(c1()?void 0:document.createElement("canvas")),e,t)}function p1(n,e,t,i){if(n.U){let r=new O0;if(t?.regionOfInterest){if(!n.na)throw Error("This task doesn't support region-of-interest.");var s=t.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");we(r,1,(s.left+s.right)/2),we(r,2,(s.top+s.bottom)/2),we(r,4,s.right-s.left),we(r,3,s.bottom-s.top)}else we(r,1,.5),we(r,2,.5),we(r,4,1),we(r,3,1);if(t?.rotationDegrees){if(t?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(we(r,5,-Math.PI*t.rotationDegrees/180),t?.rotationDegrees%180!=0){let[o,a]=l1(e);t=Bt(r,3)*a/o,s=Bt(r,4)*o/a,we(r,4,t),we(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.oa(e,n.Z,i??performance.now()),n.finishProcessing()}function ci(n,e,t){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");p1(n,e,t,n.B+1)}function ki(n,e,t,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");p1(n,e,t,i)}function lo(n,e,t,i){var s=e.data;let r=e.width,o=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new Zt([s],t,!1,n.g.i.canvas,n.P,r,e),i?n.clone():n}function ug(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function dg(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function fg(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function pg(n,e=!0){let t=[];for(let s of n){var i=cl(s);n=[];for(let r of i.g())i=e&&ri(r,1)!=null?ri(r,1)??0:-1,n.push({score:Bt(r,2)??0,index:i,categoryName:oi(r,3)??""??"",displayName:oi(r,4)??""??""});t.push(n)}return t}function mg(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}function gg(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function _g(n){try{if(!n.C)return n.h;n.C(n.h)}finally{dl(n)}}function Ec(n,e){n=wa(n),e.push(hl(n))}function xg(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function yg(n){try{let e=new Gu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return e;n.j(e)}finally{dl(n)}}function wg(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Tg(n){try{let e=new qu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.s)return e;n.s(e)}finally{dl(n)}}var Qr,Mc,du,wy,Ty,Ay,Yu,Dc,fu,bc,Sc,ma,gm,_m,Ey,Eg,la,Cg,Ig,ym,Cy,eo,is,Py,Ly,Vc,Dy,vm,oa,to,Uy,Ug,Re,Ng,Fg,ju,ba,Mm,Uc,Fy,Oy,bm,By,qc,Eu,ky,zy,Vy,Hy,Gy,Og,yt,Ft,_a,Wy,Ds,Kc,no,Xy,qy,jy,Jy,ua,$y,Oi,nv,Xg,qg,iv,Pm,wc,be,Uu,ov,Nu,av,xd,o0,yd,vd,a0,c0,Md,l0,h0,_o,cv,lv,il,bd,Um,Nm,d0,f0,uv,es,Wt,dv,Ad,Os,xu,fv,Ot,ol,Zr,Rt,Jr,un,Ps,ft,jt,dt,T0,pv,mv,Hn,Fu,Fm,Om,yu,Bm,A0,_v,E0,R0,zm,C0,I0,Gn,Xt,Vm,vn,fa,Hm,Gm,Dn,P0,xv,yv,L0,D0,cl,vv,Mv,vu,U0,N0,$r,F0,wa,bv,Sv,O0,wv,Tv,Wm,Av,Ev,B0,Rv,Ed,k0,Xm,Cv,qm,Ic,Bc,Ct,z0,kt,ll,Rd,Iv,Pv,V0,H0,Cd,G0,Lv,W0,Dv,Yr,X0,Uv,q0,Id,Pd,Y0,Ym,K0,Ld,Z0,Nv,Fv,Ov,j0,J0,$0,Dd,Ou,Q0,Bv,e1,kv,t1,Km,n1,zv,Ud,i1,s1,Vv,r1,Hv,Tc,Gv,Cs,ku,zu,vo,Xv,qv,Ac,Zt,ig,Yv,Cn,Qt,lg,Kv,hg,ai,Ln,ti,kd,zd,Vd,m1,Hd,Gd,g1,Wd,_1,x1,Nt,Ui,Xd,kn,zn,y1,Et,ni,Vn,Gu,In,Wu,Zv,Kr,kc,vg,Mg,Su,bg,jv,Sg,Xu,v1,Ni,ii,qu,xn,M1=dm(()=>{Qr=typeof self<"u"?self:{};wy=typeof TextDecoder<"u",Ay=typeof TextEncoder<"u";e:{for(fu=["CLOSURE_FLAGS"],bc=Qr,Sc=0;Sc<fu.length;Sc++)if((bc=bc[fu[Sc]])==null){Dc=null;break e}Dc=bc}gm=Dc&&Dc[610401301];Yu=gm!=null&&gm;_m=Qr.navigator;ma=_m&&_m.userAgentData||null,zc[" "]=function(){};Ey=!Is()&&(si("Trident")||si("MSIE"));!si("Android")||pu(),pu(),si("Safari")&&(pu()||!Is()&&si("Coast")||!Is()&&si("Opera")||!Is()&&si("Edge")||(Is()?wu("Microsoft Edge"):si("Edg/"))||Is()&&wu("Opera"));Eg={},la=null;Cg=typeof Uint8Array<"u",Ig=!Ey&&typeof btoa=="function";ym=/[-_.]/g,Cy={"-":"+",_:"/",".":"="};eo={};is=class{h(){return new Uint8Array(Ku(this)||0)}constructor(n,e){if(Lg(e),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};Vc=typeof Symbol=="function"&&typeof Symbol()=="symbol";Dy=ho("jas",void 0,!0),vm=ho(void 0,"0di"),oa=ho(void 0,"1oa"),to=ho(void 0,Symbol()),Uy=ho(void 0,"0actk"),Ug=ho(void 0,"8utk"),Re=Vc?Dy:"Ea",Ng={Ea:{value:0,configurable:!0,writable:!0,enumerable:!1}},Fg=Object.defineProperties;ba={};Mm=[];Gt(Mm,55),ju=Object.freeze(Mm);Uc=class{constructor(e,t,i){this.g=e,this.h=t,this.l=i}next(){let e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}};Fy=Object.freeze({});Oy=Xc((n=>typeof n=="number")),bm=Xc((n=>typeof n=="string")),By=Xc((n=>typeof n=="boolean")),qc=typeof Qr.BigInt=="function"&&typeof Qr.BigInt(0)=="bigint";Eu=Xc((n=>qc?n>=zy&&n<=Hy:n[0]==="-"?Sm(n,ky):Sm(n,Vy))),ky=Number.MIN_SAFE_INTEGER.toString(),zy=qc?BigInt(Number.MIN_SAFE_INTEGER):void 0,Vy=Number.MAX_SAFE_INTEGER.toString(),Hy=qc?BigInt(Number.MAX_SAFE_INTEGER):void 0;Gy=typeof Uint8Array.prototype.slice=="function",yt=0,Ft=0;_a=typeof BigInt=="function"?BigInt.asIntN:void 0,Wy=typeof BigInt=="function"?BigInt.asUintN:void 0,Ds=Number.isSafeInteger,Kc=Number.isFinite,no=Math.trunc,Xy=Ls(0);qy=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;jy={},Jy=(function(){try{return zc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ua=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,t){return this.g.set(e,t),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,t){return this.g.forEach(e,t)}[Symbol.iterator](){return this.entries()}},$y=Jy?(Object.setPrototypeOf(ua.prototype,Map.prototype),Object.defineProperties(ua.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ua):class extends Map{constructor(){super()}};Oi=class extends $y{constructor(n,e,t=Cm,i=Cm){super();let s=0|n[Re];s|=64,Gt(n,s),this.M=s,this.I=e,this.S=t,this.X=this.I?Qy:i;for(let r=0;r<n.length;r++){let o=n[r],a=t(o[0],!1,!0),c=o[1];e?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}La(){var n=sv;if(this.size!==0)return Array.from(super.entries(),(e=>(e[0]=n(e[0]),e[1]=n(e[1]),e)))}da(n=ev){let e=[],t=super.entries();for(var i;!(i=t.next()).done;)(i=i.value)[0]=n(i[0]),i[1]=n(i[1]),e.push(i);return e}clear(){mu(this),super.clear()}delete(n){return mu(this),super.delete(this.S(n,!0,!1))}entries(){if(this.I){var n=super.keys();n=new Uc(n,tv,this)}else n=super.entries();return n}values(){if(this.I){var n=super.keys();n=new Uc(n,Oi.prototype.get,this)}else n=super.values();return n}forEach(n,e){this.I?super.forEach(((t,i,s)=>{n.call(e,s.get(i),i,s)})):super.forEach(n,e)}set(n,e){return mu(this),(n=this.S(n,!0,!1))==null?this:e==null?(super.delete(n),this):super.set(n,this.X(e,!0,!0,this.I,!1,this.M))}Ja(n){let e=this.S(n[0],!1,!0);n=n[1],n=this.I?n===void 0?null:n:this.X(n,!1,!0,void 0,!1,this.M),super.set(e,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let e=super.get(n);if(e!==void 0){var t=this.I;return t?((t=this.X(e,!1,!0,t,this.pa,this.M))!==e&&super.set(n,t),t):e}}[Symbol.iterator](){return this.entries()}};Oi.prototype.toJSON=void 0;Pm=[];wc=[];be=class{constructor(n,e){this.u=Kg(n,e)}toJSON(){try{var n=Yg(this)}finally{Xg=void 0}return n}l(){var n=zv;return n.g?n.l(this,n.g,n.h):n.l(this,n.h,n.defaultValue)}clone(){let n=this.u;return new this.constructor(jc(n,0|n[Re],!1))}O(){return!!(2&(0|this.u[Re]))}};be.prototype.W=ba,be.prototype.toString=function(){return this.u.toString()};Uu=class{constructor(n,e){this.h=n>>>0,this.g=e>>>0}};Nu=class{constructor(n,e){this.h=n>>>0,this.g=e>>>0}};xd=xi(),o0=xi(),yd=xi(),vd=xi(),a0=xi(),c0=xi(),Md=xi(),l0=xi(),h0=xi(),_o=class{constructor(n,e,t){this.g=n,this.h=e,n=xd,this.l=!!n&&t===n||!1}};cv=nl((function(n,e,t,i,s){return n.h===2&&(Sa(n,hd(e,i,t),s),!0)}),u0),lv=nl((function(n,e,t,i,s){return n.h===2&&(Sa(n,hd(e,i,t),s),!0)}),u0),il=Symbol(),bd=Symbol(),Um=Symbol(),Nm=Symbol();uv=nl((function(n,e,t,i,s){return n.h===2&&(n=Sa(n,Us([void 0,void 0],i,!0),s),ks(i=0|e[Re]),(s=as(e,i,t))instanceof Oi?(2&s.M)!=0?((s=s.da()).push(n),It(e,i,t,s)):s.Ja(n):Array.isArray(s)?(2&(0|s[Re])&&It(e,i,t,s=jg(s)),s.push(n)):It(e,i,t,[n]),!0)}),(function(n,e,t,i,s){if(e instanceof Oi)e.forEach(((r,o)=>{Oc(n,t,Us([o,r],i,!1),s)}));else if(Array.isArray(e))for(let r=0;r<e.length;r++){let o=e[r];Array.isArray(o)&&Oc(n,t,Us(o,i,!1),s)}}));es=Mn((function(n,e,t){if(n.h!==1)return!1;var i=n.g;n=Lu(i);let s=Lu(i);i=2*(s>>31)+1;let r=s>>>20&2047;return n=4294967296*(1048575&s)+n,bn(e,t,r==2047?n?NaN:i*(1/0):r==0?5e-324*i*n:i*Math.pow(2,r-1075)*(n+4503599627370496)),!0}),(function(n,e,t){(e=zs(e))!=null&&(Wn(n,t,1),n=n.g,(t=Og||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),yt=t.getUint32(0,!0),Ft=t.getUint32(4,!0),va(n,yt),va(n,Ft))}),xi()),Wt=Mn((function(n,e,t){return n.h===5&&(bn(e,t,Du(n.g)),!0)}),(function(n,e,t){(e=zs(e))!=null&&(Wn(n,t,5),n=n.g,Qu(e),va(n,yt))}),Md),dv=yo(w0,(function(n,e,t){if((e=xo(zs,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&(Wn(i,s,5),i=i.g,Qu(r),va(i,yt))}}),Md),Ad=yo(w0,(function(n,e,t){if((e=xo(zs,e))!=null&&e.length){Wn(n,t,2),go(n.g,4*e.length);for(let i=0;i<e.length;i++)t=n.g,Qu(e[i]),va(t,yt)}}),Md),Os=Mn((function(n,e,t){return n.h===0&&(bn(e,t,fd(n.g,td)),!0)}),x0,c0),xu=Mn((function(n,e,t){return n.h===0&&(bn(e,t,(n=fd(n.g,td))===0?void 0:n),!0)}),x0,c0),fv=Mn((function(n,e,t){return n.h===0&&(bn(e,t,fd(n.g,ed)),!0)}),(function(n,e,t){if((e=Yy(e))!=null&&(typeof e=="string"&&Lm(e),e!=null))switch(Wn(n,t,0),typeof e){case"number":n=n.g,ur(e),jr(n,yt,Ft);break;case"bigint":t=BigInt.asUintN(64,e),t=new Uu(Number(t&BigInt(4294967295)),Number(t>>BigInt(32))),jr(n.g,t.h,t.g);break;default:t=Lm(e),jr(n.g,t.h,t.g)}}),xi()),Ot=Mn((function(n,e,t){return n.h===0&&(bn(e,t,Fs(n.g)),!0)}),y0,vd),ol=yo((function(n,e,t){return(n.h===0||n.h===2)&&(e=mo(e,0|e[Re],t,!1),n.h==2?Qc(n,Fs,e):e.push(Fs(n.g)),!0)}),(function(n,e,t){if((e=xo(fo,e))!=null&&e.length){t=gd(n,t);for(let i=0;i<e.length;i++)el(n.g,e[i]);_d(n,t)}}),vd),Zr=Mn((function(n,e,t){return n.h===0&&(bn(e,t,(n=Fs(n.g))===0?void 0:n),!0)}),y0,vd),Rt=Mn((function(n,e,t){return n.h===0&&(bn(e,t,pd(n.g)),!0)}),v0,o0),Jr=Mn((function(n,e,t){return n.h===0&&(bn(e,t,(n=pd(n.g))===!1?void 0:n),!0)}),v0,o0),un=yo((function(n,e,t){return n.h===2&&(n=md(n),mo(e,0|e[Re],t,!1).push(n),!0)}),(function(n,e,t){if((e=xo(io,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&tl(i,s,Ag(r))}}),yd),Ps=Mn((function(n,e,t){return n.h===2&&(bn(e,t,(n=md(n))===""?void 0:n),!0)}),M0,yd),ft=Mn((function(n,e,t){return n.h===2&&(bn(e,t,md(n)),!0)}),M0,yd),jt=(function(n,e,t=xd){return new _o(n,e,t)})((function(n,e,t,i,s){return n.h===2&&(i=Us(void 0,i,!0),mo(e,0|e[Re],t,!0).push(i),Sa(n,i,s),!0)}),(function(n,e,t,i,s){if(Array.isArray(e))for(let r=0;r<e.length;r++)b0(n,e[r],t,i,s)})),dt=nl((function(n,e,t,i,s,r){return n.h===2&&(Jg(e,0|e[Re],r,t),Sa(n,e=hd(e,i,t),s),!0)}),b0),T0=Mn((function(n,e,t){return n.h===2&&(bn(e,t,r0(n)),!0)}),S0,l0),pv=yo((function(n,e,t){return(n.h===0||n.h===2)&&(e=mo(e,0|e[Re],t,!1),n.h==2?Qc(n,os,e):e.push(os(n.g)),!0)}),(function(n,e,t){if((e=xo(zg,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&(Wn(i,s,0),go(i.g,r))}}),a0),mv=Mn((function(n,e,t){return n.h===0&&(bn(e,t,(n=os(n.g))===0?void 0:n),!0)}),(function(n,e,t){(e=zg(e))!=null&&e!=null&&(Wn(n,t,0),go(n.g,e))}),a0),Hn=Mn((function(n,e,t){return n.h===0&&(bn(e,t,Fs(n.g)),!0)}),(function(n,e,t){(e=fo(e))!=null&&(e=parseInt(e,10),Wn(n,t,0),el(n.g,e))}),h0),Fu=class{constructor(e,t){this.h=e,this.g=t,this.l=st,this.m=Ce,this.defaultValue=void 0}register(){zc(this)}};Fm=class extends be{constructor(n){super(n)}},Om=[0,Ps,Mn((function(n,e,t){return n.h===2&&(bn(e,t,(n=r0(n))===hr()?void 0:n),!0)}),(function(n,e,t){if(e!=null){if(e instanceof be){let i=e.Oa;return void(i&&(e=i(e),e!=null&&tl(n,t,dd(e).buffer)))}if(Array.isArray(e))return}S0(n,e,t)}),l0)],Bm=globalThis.trustedTypes;A0=[0,Ot,Hn,Rt,-1,ol,Hn,-1],_v=class extends be{constructor(n){super(n)}},E0=[0,Rt,ft,Rt,Hn,-1,yo((function(n,e,t){return(n.h===0||n.h===2)&&(e=mo(e,0|e[Re],t,!1),n.h==2?Qc(n,rv,e):e.push(Fs(n.g)),!0)}),(function(n,e,t){if((e=xo(fo,e))!=null&&e.length){t=gd(n,t);for(let i=0;i<e.length;i++)el(n.g,e[i]);_d(n,t)}}),h0),ft,-1,[0,Rt,-1],Hn,Rt,-1],R0=[0,ft,-2],zm=class extends be{constructor(n){super(n)}},C0=[0],I0=[0,Ot,Rt,1,Rt,-3],Gn=class extends be{constructor(n){super(n,2)}},Xt={};Xt[336783863]=[0,ft,Rt,-1,Ot,[0,[1,2,3,4,5,6,7,8,9],dt,C0,dt,E0,dt,R0,dt,I0,dt,A0,dt,[0,ft,-2],dt,[0,ft,Hn],dt,[0,Hn,ft,-1],dt,[0,Hn,-1]],[0,ft],Rt,[0,[1,3],[2,4],dt,[0,ol],-1,dt,[0,un],-1,jt,[0,ft,-1]],ft];Vm=[0,xu,-1,Jr,-3,xu,ol,Ps,Zr,xu,-1,Jr,Zr,Jr,-2,Ps];vn=class extends be{constructor(n){super(n,500)}o(n){return Ce(this,0,7,n)}},fa=[-1,{}],Hm=[0,ft,1,fa],Gm=[0,ft,un,fa];Dn=class extends be{constructor(n){super(n,500)}o(n){return Ce(this,0,1001,n)}},P0=[-500,jt,[-500,Ps,-1,un,-3,[-2,Xt,Rt],jt,Om,Zr,-1,Hm,Gm,jt,[0,Ps,Jr],Ps,Vm,Zr,un,987,un],4,jt,[-500,ft,-1,[-1,{}],998,ft],jt,[-500,ft,un,-1,[-2,{},Rt],997,un,-1],Zr,jt,[-500,ft,un,fa,998,un],un,Zr,Hm,Gm,jt,[0,Ps,-1,fa],un,-2,Vm,Ps,-1,Jr,[0,Jr,mv],978,fa,jt,Om];Dn.prototype.g=al(P0);xv=Vs(Dn,P0),yv=class extends be{constructor(n){super(n)}},L0=class extends be{constructor(n){super(n)}g(){return rs(this,yv,1)}},D0=[0,jt,[0,Ot,Wt,ft,-1]],cl=Vs(L0,D0),vv=class extends be{constructor(n){super(n)}},Mv=class extends be{constructor(n){super(n)}},vu=class extends be{constructor(n){super(n)}h(){return st(this,vv,2)}g(){return rs(this,Mv,5)}},U0=Vs(class extends be{constructor(n){super(n)}},[0,un,ol,Ad,[0,Hn,[0,Ot,-3],[0,Wt,-3],[0,Ot,-1,[0,jt,[0,Ot,-2]]],jt,[0,Wt,-1,ft,Wt]],ft,-1,Os,jt,[0,Ot,Wt],un,Os]),N0=class extends be{constructor(n){super(n)}},$r=Vs(class extends be{constructor(n){super(n)}},[0,jt,[0,Wt,-4]]),F0=class extends be{constructor(n){super(n)}},wa=Vs(class extends be{constructor(n){super(n)}},[0,jt,[0,Wt,-4]]),bv=class extends be{constructor(n){super(n)}},Sv=[0,Ot,-1,Ad,Hn],O0=class extends be{constructor(n){super(n)}};O0.prototype.g=al([0,Wt,-4,Os]);wv=class extends be{constructor(n){super(n)}},Tv=Vs(class extends be{constructor(n){super(n)}},[0,jt,[0,1,Ot,ft,D0],Os]),Wm=class extends be{constructor(n){super(n)}},Av=class extends be{constructor(n){super(n)}ma(){let n=Zg(this);return n??hr()}},Ev=class extends be{constructor(n){super(n)}},B0=[1,2],Rv=Vs(class extends be{constructor(n){super(n)}},[0,jt,[0,B0,dt,[0,Ad],dt,[0,T0],Ot,ft],Os]),Ed=class extends be{constructor(n){super(n)}},k0=[0,ft,Ot,Wt,un,-1],Xm=class extends be{constructor(n){super(n)}},Cv=[0,Rt,-1],qm=class extends be{constructor(n){super(n)}},Ic=[1,2,3,4,5],Bc=class extends be{constructor(n){super(n)}g(){return Zg(this)!=null}h(){return oi(this,2)!=null}},Ct=class extends be{constructor(n){super(n)}g(){return kg(so(this,2))??!1}},z0=[0,T0,ft,[0,Ot,Os,-1],[0,fv,Os]],kt=[0,z0,Rt,[0,Ic,dt,I0,dt,E0,dt,A0,dt,C0,dt,R0],Hn],ll=class extends be{constructor(n){super(n)}},Rd=[0,kt,Wt,-1,Ot],Iv=yi(502141897,ll);Xt[502141897]=Rd;Pv=Vs(class extends be{constructor(n){super(n)}},[0,[0,Hn,-1,dv,pv],Sv]),V0=class extends be{constructor(n){super(n)}},H0=class extends be{constructor(n){super(n)}},Cd=[0,kt,Wt,[0,kt],Rt],G0=[0,kt,Rd,Cd,Wt,[0,[0,z0]]],Lv=yi(508968150,H0);Xt[508968150]=G0,Xt[508968149]=Cd;W0=class extends be{constructor(n){super(n)}},Dv=yi(513916220,W0);Xt[513916220]=[0,kt,G0,Ot];Yr=class extends be{constructor(n){super(n)}h(){return st(this,Ed,2)}g(){St(this,2)}},X0=[0,kt,k0];Xt[478825465]=X0;Uv=class extends be{constructor(n){super(n)}},q0=class extends be{constructor(n){super(n)}},Id=class extends be{constructor(n){super(n)}},Pd=class extends be{constructor(n){super(n)}},Y0=class extends be{constructor(n){super(n)}},Ym=[0,kt,[0,kt],X0,-1],K0=[0,kt,Wt,Ot],Ld=[0,kt,Wt],Z0=[0,kt,K0,Ld,Wt],Nv=yi(479097054,Y0);Xt[479097054]=[0,kt,Z0,Ym],Xt[463370452]=Ym,Xt[464864288]=K0;Fv=yi(462713202,Pd);Xt[462713202]=Z0,Xt[474472470]=Ld;Ov=class extends be{constructor(n){super(n)}},j0=class extends be{constructor(n){super(n)}},J0=class extends be{constructor(n){super(n)}},$0=class extends be{constructor(n){super(n)}},Dd=[0,kt,Wt,-1,Ot],Ou=[0,kt,Wt,Rt];$0.prototype.g=al([0,kt,Ld,[0,kt],Rd,Cd,Dd,Ou]);Q0=class extends be{constructor(n){super(n)}},Bv=yi(456383383,Q0);Xt[456383383]=[0,kt,k0];e1=class extends be{constructor(n){super(n)}},kv=yi(476348187,e1);Xt[476348187]=[0,kt,Cv];t1=class extends be{constructor(n){super(n)}},Km=class extends be{constructor(n){super(n)}},n1=[0,Hn,-1],zv=yi(458105876,class extends be{constructor(n){super(n)}g(){var n=this.u;let e=0|n[Re],t=2&e;return n=(function(i,s,r){var o=Km;let a=2&s,c=!1;if(r==null){if(a)return Im();r=[]}else if(r.constructor===Oi){if((2&r.M)==0||a)return r;r=r.da()}else Array.isArray(r)?c=!!(2&(0|r[Re])):r=[];if(a){if(!r.length)return Im();c||(c=!0,uo(r))}else c&&(c=!1,r=jg(r));return c||(64&(0|r[Re])?r[Re]&=-33:32&s&&Hc(r,32)),It(i,s,2,o=new Oi(r,o,Ky,void 0)),o})(n,e,as(n,e,2)),!t&&Km&&(n.pa=!0),n}});Xt[458105876]=[0,n1,uv,[!0,Os,[0,ft,-1,un]]];Ud=class extends be{constructor(n){super(n)}},i1=yi(458105758,Ud);Xt[458105758]=[0,kt,ft,n1];s1=class extends be{constructor(n){super(n)}},Vv=yi(443442058,s1);Xt[443442058]=[0,kt,ft,Ot,Wt,un,-1,Rt,Wt],Xt[514774813]=Dd;r1=class extends be{constructor(n){super(n)}},Hv=yi(516587230,r1);Xt[516587230]=[0,kt,Dd,Ou,Wt],Xt[518928384]=Ou;Gv=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Cs=class{};Cs.forVisionTasks=function(n){return aa("vision",n)},Cs.forTextTasks=function(n){return aa("text",n)},Cs.forGenAiExperimentalTasks=function(n){return aa("genai_experimental",n)},Cs.forGenAiTasks=function(n){return aa("genai",n)},Cs.forAudioTasks=function(n){return aa("audio",n)},Cs.isSimdSupported=function(){return a1()};ku=class{constructor(n){this.g=n,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(n,e=!0){if(e){let t=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(st(this.baseOptions,Bc,1)?.g()||st(this.baseOptions,Bc,1)?.h()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=st(i.baseOptions,qm,3);if(!r){var o=r=new qm,a=new zm;da(o,4,Ic,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new _v,da(s,2,Ic,o)):(s=r,o=new zm,da(s,4,Ic,o))),Ce(i.baseOptions,0,3,r)})(this,t),t.modelAssetPath)return fetch(t.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${t.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Mu(this,"/model.dat"),this.m(),this.J()}));if(t.modelAssetBuffer instanceof Uint8Array)Mu(this,t.modelAssetBuffer);else if(t.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(t.modelAssetBuffer).then((i=>{Mu(this,i),this.m(),this.J()}))}return this.m(),this.J(),Promise.resolve()}J(){}ca(){let n;if(this.g.ca((e=>{n=xv(e)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,e){this.g.attachErrorListener(((t,i)=>{this.G.push(Error(i))})),this.g.Ha(),this.g.setGraph(n,e),this.A=void 0,eg(this)}finishProcessing(){this.g.finishProcessing(),eg(this)}close(){this.A=void 0,this.g.closeGraph()}};ku.prototype.close=ku.prototype.close;zu=class{constructor(e,t,i,s){this.g=e,this.h=t,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};vo=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=yn(n.createProgram(),"Failed to create WebGL program"),this.Z=tg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.Y=tg(this,this.G(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.P=n.getAttribLocation(this.h,"aVertex"),this.J=n.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.Z),n.deleteShader(this.Y)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}},Xv=class extends vo{G(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.B=Bs(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Bs(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.L=yn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=yn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.K=yn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.K,0),n.uniform1i(this.L,1),n.uniform1i(this.U,2)}close(){this.B&&this.g.deleteTexture(this.B),this.j&&this.g.deleteTexture(this.j),super.close()}},qv=class extends vo{G(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Bs(this,n),n.activeTexture(n.TEXTURE2),this.B=Bs(this,n)}m(){super.m();let n=this.g;this.K=yn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.L=yn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.H=yn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.H,0),n.uniform1i(this.K,1),n.uniform1i(this.L,2)}close(){this.j&&this.g.deleteTexture(this.j),this.B&&this.g.deleteTexture(this.B),super.close()}};Zt=class{constructor(n,e,t,i,s,r,o){this.g=n,this.m=e,this.j=t,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--ig===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Da(){return!!ts(this,0)}ja(){return!!ts(this,1)}R(){return!!ts(this,2)}ia(){return(e=ts(n=this,0))||(e=Vu(n),e=new Uint8Array(e.map((t=>255*t))),n.g.push(e)),e;var n,e}ha(){return Vu(this)}N(){return h1(this)}clone(){let n=[];for(let e of this.g){let t;if(e instanceof Uint8Array)t=new Uint8Array(e);else if(e instanceof Float32Array)t=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=ao(this),s=Bd(this);i.activeTexture(i.TEXTURE1),t=Bs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,t);let r=u1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),fl(s,i,t),Ta(s,i,!1,(()=>{d1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Hu(this)})),Od(s),Hu(this)}}n.push(t)}return new Zt(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&ao(this).deleteTexture(ts(this,2)),ig=-1}};Zt.prototype.close=Zt.prototype.close,Zt.prototype.clone=Zt.prototype.clone,Zt.prototype.getAsWebGLTexture=Zt.prototype.N,Zt.prototype.getAsFloat32Array=Zt.prototype.ha,Zt.prototype.getAsUint8Array=Zt.prototype.ia,Zt.prototype.hasWebGLTexture=Zt.prototype.R,Zt.prototype.hasFloat32Array=Zt.prototype.ja,Zt.prototype.hasUint8Array=Zt.prototype.Da;ig=250,Yv={color:"white",lineWidth:4,radius:6};Cn=class{constructor(n,e){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=e):this.j=n}wa(n,e){if(n){var t=ca(this);e=bu(e),t.save();var i=t.canvas,s=0;for(let r of n)t.fillStyle=Qi(e.fillColor,{index:s,from:r}),t.strokeStyle=Qi(e.color,{index:s,from:r}),t.lineWidth=Qi(e.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,Qi(e.radius,{index:s,from:r}),0,2*Math.PI),t.fill(n),t.stroke(n),++s;t.restore()}}va(n,e,t){if(n&&e){var i=ca(this);t=bu(t),i.save();var s=i.canvas,r=0;for(let o of e){i.beginPath(),e=n[o.start];let a=n[o.end];e&&a&&(i.strokeStyle=Qi(t.color,{index:r,from:e,to:a}),i.lineWidth=Qi(t.lineWidth,{index:r,from:e,to:a}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}sa(n,e){let t=ca(this);e=bu(e),t.save(),t.beginPath(),t.lineWidth=Qi(e.lineWidth,{}),t.strokeStyle=Qi(e.color,{}),t.fillStyle=Qi(e.fillColor,{}),t.moveTo(n.originX,n.originY),t.lineTo(n.originX+n.width,n.originY),t.lineTo(n.originX+n.width,n.originY+n.height),t.lineTo(n.originX,n.originY+n.height),t.lineTo(n.originX,n.originY),t.stroke(),t.fill(),t.restore()}ta(n,e,t=[0,0,0,255]){this.l?(function(i,s,r,o){let a=Ma(i);rg(i,s,(c=>{og(i,c,r,o),(c=ca(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,t,e):og(this,n.N(),t,e)}ua(n,e,t){this.l?(function(i,s,r,o){let a=Ma(i);rg(i,s,(c=>{ag(i,c,r,o),(c=ca(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,e,t):ag(this,n.N(),e,t)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Cn.prototype.close=Cn.prototype.close,Cn.prototype.drawConfidenceMask=Cn.prototype.ua,Cn.prototype.drawCategoryMask=Cn.prototype.ta,Cn.prototype.drawBoundingBox=Cn.prototype.sa,Cn.prototype.drawConnectors=Cn.prototype.va,Cn.prototype.drawLandmarks=Cn.prototype.wa,Cn.lerp=function(n,e,t,i,s){return sg(i*(1-(n-e)/(t-e))+s*(1-(t-n)/(t-e)),i,s)},Cn.clamp=sg;Qt=class{constructor(n,e,t,i,s,r,o){this.g=n,this.j=e,this.m=t,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--lg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ca(){return!!Fi(this,0)}ka(){return!!Fi(this,1)}R(){return!!Fi(this,2)}Aa(){return f1(this)}za(){var n=Fi(this,1);return n||(Pc(this),Lc(this),n=cg(this),ha(this),this.g.push(n),this.j=!0),n}N(){return Pc(this)}clone(){let n=[];for(let e of this.g){let t;if(e instanceof ImageData)t=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=co(this),s=pl(this);i.activeTexture(i.TEXTURE1),t=Bs(s,i),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),fl(s,i,t),Ta(s,i,!1,(()=>{Lc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ha(this)})),Od(s),ha(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Pc(this),Lc(this),t=cg(this),ha(this)}n.push(t)}return new Qt(n,this.ka(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Fi(this,1).close(),this.m&&co(this).deleteTexture(Fi(this,2)),lg=-1}};Qt.prototype.close=Qt.prototype.close,Qt.prototype.clone=Qt.prototype.clone,Qt.prototype.getAsWebGLTexture=Qt.prototype.N,Qt.prototype.getAsImageBitmap=Qt.prototype.za,Qt.prototype.getAsImageData=Qt.prototype.Aa,Qt.prototype.hasWebGLTexture=Qt.prototype.R,Qt.prototype.hasImageBitmap=Qt.prototype.ka,Qt.prototype.hasImageData=Qt.prototype.Ca;lg=250;Kv=(function(n){return class extends n{Ha(){this.i._registerModelResourcesGraphService()}}})((hg=class{constructor(n,e){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:c1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let e=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(e),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,e){let t=n.length,i=this.i._malloc(t);this.i.HEAPU8.set(n,i),e?this.i._changeBinaryGraph(t,i):this.i._changeTextGraph(t,i),this.i._free(i)}configureAudio(n,e,t,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ee(this,i||"input_audio",(r=>{Ee(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,e??0,t)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Di(this,"__graph_config__",(e=>{n(e)})),Ee(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=e}addAudioToStream(n,e,t){this.addAudioToStreamWithShape(n,0,0,e,t)}addAudioToStreamWithShape(n,e,t,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ee(this,i,(o=>{this.i._addAudioToInputStream(this.g,e,t,o,s)}))}addGpuBufferToStream(n,e,t){Ee(this,e,(i=>{let[s,r]=$m(this,n,i);this.i._addBoundTextureToStream(i,s,r,t)}))}addBoolToStream(n,e,t){Ee(this,e,(i=>{this.i._addBoolToInputStream(n,i,t)}))}addDoubleToStream(n,e,t){Ee(this,e,(i=>{this.i._addDoubleToInputStream(n,i,t)}))}addFloatToStream(n,e,t){Ee(this,e,(i=>{this.i._addFloatToInputStream(n,i,t)}))}addIntToStream(n,e,t){Ee(this,e,(i=>{this.i._addIntToInputStream(n,i,t)}))}addUintToStream(n,e,t){Ee(this,e,(i=>{this.i._addUintToInputStream(n,i,t)}))}addStringToStream(n,e,t){Ee(this,e,(i=>{Ee(this,n,(s=>{this.i._addStringToInputStream(s,i,t)}))}))}addStringRecordToStream(n,e,t){Ee(this,e,(i=>{Qm(this,Object.keys(n),(s=>{Qm(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,t)}))}))}))}addProtoToStream(n,e,t,i){Ee(this,t,(s=>{Ee(this,e,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,e){Ee(this,n,(t=>{this.i._addEmptyPacketToInputStream(t,e)}))}addBoolVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,t)}))}addDoubleVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,t)}))}addFloatVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,t)}))}addIntVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,t)}))}addUintVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,t)}))}addStringVectorToStream(n,e,t){Ee(this,e,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Ee(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,t)}))}addBoolToInputSidePacket(n,e){Ee(this,e,(t=>{this.i._addBoolToInputSidePacket(n,t)}))}addDoubleToInputSidePacket(n,e){Ee(this,e,(t=>{this.i._addDoubleToInputSidePacket(n,t)}))}addFloatToInputSidePacket(n,e){Ee(this,e,(t=>{this.i._addFloatToInputSidePacket(n,t)}))}addIntToInputSidePacket(n,e){Ee(this,e,(t=>{this.i._addIntToInputSidePacket(n,t)}))}addUintToInputSidePacket(n,e){Ee(this,e,(t=>{this.i._addUintToInputSidePacket(n,t)}))}addStringToInputSidePacket(n,e){Ee(this,e,(t=>{Ee(this,n,(i=>{this.i._addStringToInputSidePacket(i,t)}))}))}addProtoToInputSidePacket(n,e,t){Ee(this,t,(i=>{Ee(this,e,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,t)}))}addDoubleVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,t)}))}addFloatVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,t)}))}addIntVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,t)}))}addUintVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,t)}))}addStringVectorToInputSidePacket(n,e){Ee(this,e,(t=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Ee(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,t)}))}attachBoolListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachBoolListener(t)}))}attachBoolVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachBoolVectorListener(t)}))}attachIntListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachIntListener(t)}))}attachIntVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachIntVectorListener(t)}))}attachUintListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachUintListener(t)}))}attachUintVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachUintVectorListener(t)}))}attachDoubleListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachDoubleListener(t)}))}attachDoubleVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachDoubleVectorListener(t)}))}attachFloatListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachFloatListener(t)}))}attachFloatVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachFloatVectorListener(t)}))}attachStringListener(n,e){Di(this,n,e),Ee(this,n,(t=>{this.i._attachStringListener(t)}))}attachStringVectorListener(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.i._attachStringVectorListener(t)}))}attachProtoListener(n,e,t){Di(this,n,e),Ee(this,n,(i=>{this.i._attachProtoListener(i,t||!1)}))}attachProtoVectorListener(n,e,t){Rs(this,n,e),Ee(this,n,(i=>{this.i._attachProtoVectorListener(i,t||!1)}))}attachAudioListener(n,e,t){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Di(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)})),Ee(this,n,(i=>{this.i._attachAudioListener(i,t||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends hg{get ea(){return this.i}oa(n,e,t){Ee(this,e,(i=>{let[s,r]=$m(this,n,i);this.ea._addBoundTextureAsImageToStream(i,s,r,t)}))}V(n,e){Di(this,n,e),Ee(this,n,(t=>{this.ea._attachImageListener(t)}))}ba(n,e){Rs(this,n,e),Ee(this,n,(t=>{this.ea._attachImageVectorListener(t)}))}})),ai=class extends Kv{};Ln=class extends ku{constructor(n,e,t,i){super(n),this.g=n,this.Z=e,this.U=t,this.na=i,this.P=new vo}l(n,e=!0){if("runningMode"in n&&ya(this.baseOptions,2,!!n.runningMode&&n.runningMode!=="IMAGE"),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,e)}close(){this.P.close(),super.close()}};Ln.prototype.close=Ln.prototype.close;ti=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect_in",!1),this.j={detections:[]},Ce(n=this.h=new ll,0,1,e=new Ct),we(this.h,2,.5),we(this.h,3,.3)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&we(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&we(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}D(n,e){return this.j={detections:[]},ci(this,n,e),this.j}F(n,e,t){return this.j={detections:[]},ki(this,n,t,e),this.j}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect_in"),ot(n,"detections");let e=new Gn;_i(e,Iv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect_in"),et(t,"DETECTIONS:detections"),t.o(e),qn(n,t),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=U0(r),this.j.detections.push(o1(i));me(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ti.prototype.detectForVideo=ti.prototype.F,ti.prototype.detect=ti.prototype.D,ti.prototype.setOptions=ti.prototype.o,ti.createFromModelPath=async function(n,e){return Je(ti,n,{baseOptions:{modelAssetPath:e}})},ti.createFromModelBuffer=function(n,e){return Je(ti,n,{baseOptions:{modelAssetBuffer:e}})},ti.createFromOptions=function(n,e){return Je(ti,n,e)};kd=vi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),zd=vi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Vd=vi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),m1=vi([474,475],[475,476],[476,477],[477,474]),Hd=vi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Gd=vi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),g1=vi([469,470],[470,471],[471,472],[472,469]),Wd=vi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),_1=[...kd,...zd,...Vd,...Hd,...Gd,...Wd],x1=vi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Nt=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ce(n=this.h=new H0,0,1,e=new Ct),this.v=new V0,Ce(this.h,0,3,this.v),this.s=new ll,Ce(this.h,0,2,this.s),Bi(this.s,4,1),we(this.s,2,.5),we(this.v,2,.5),we(this.h,4,.5)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numFaces"in n&&Bi(this.s,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&we(this.s,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&we(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&we(this.v,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}D(n,e){return ug(this),ci(this,n,e),this.j}F(n,e,t){return ug(this),ki(this,n,t,e),this.j}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"face_landmarks");let e=new Gn;_i(e,Lv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"NORM_LANDMARKS:face_landmarks"),t.o(e),qn(n,t),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=wa(r),this.j.faceLandmarks.push(hl(i));me(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{me(this,i)})),this.outputFaceBlendshapes&&(ot(n,"blendshapes"),et(t,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=cl(r),this.j.faceBlendshapes.push(Nd(i.g()??[]));me(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{me(this,i)}))),this.outputFacialTransformationMatrixes&&(ot(n,"face_geometry"),et(t,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=st(Pv(r),bv,2))&&this.j.facialTransformationMatrixes.push({rows:ri(i,1)??0??0,columns:ri(i,2)??0??0,data:ar(i,3,zs,or()).slice()??[]});me(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{me(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Nt.prototype.detectForVideo=Nt.prototype.F,Nt.prototype.detect=Nt.prototype.D,Nt.prototype.setOptions=Nt.prototype.o,Nt.createFromModelPath=function(n,e){return Je(Nt,n,{baseOptions:{modelAssetPath:e}})},Nt.createFromModelBuffer=function(n,e){return Je(Nt,n,{baseOptions:{modelAssetBuffer:e}})},Nt.createFromOptions=function(n,e){return Je(Nt,n,e)},Nt.FACE_LANDMARKS_LIPS=kd,Nt.FACE_LANDMARKS_LEFT_EYE=zd,Nt.FACE_LANDMARKS_LEFT_EYEBROW=Vd,Nt.FACE_LANDMARKS_LEFT_IRIS=m1,Nt.FACE_LANDMARKS_RIGHT_EYE=Hd,Nt.FACE_LANDMARKS_RIGHT_EYEBROW=Gd,Nt.FACE_LANDMARKS_RIGHT_IRIS=g1,Nt.FACE_LANDMARKS_FACE_OVAL=Wd,Nt.FACE_LANDMARKS_CONTOURS=_1,Nt.FACE_LANDMARKS_TESSELATION=x1;Ui=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!0),Ce(n=this.j=new W0,0,1,e=new Ct)}get baseOptions(){return st(this.j,Ct,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){return super.l(n)}Ka(n,e,t){let i=typeof e!="function"?e:{};if(this.h=typeof e=="function"?e:t,ci(this,n,i??{}),!this.h)return this.s}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"stylized_image");let e=new Gn;_i(e,Dv,this.j);let t=new vn;Xn(t,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"STYLIZED_IMAGE:stylized_image"),t.o(e),qn(n,t),this.g.V("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new Qt([o],!1,!1,this.g.i.canvas,this.P,a,i),this.s=r=r?a.clone():a,this.h&&this.h(r),me(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ui.prototype.stylize=Ui.prototype.Ka,Ui.prototype.setOptions=Ui.prototype.o,Ui.createFromModelPath=function(n,e){return Je(Ui,n,{baseOptions:{modelAssetPath:e}})},Ui.createFromModelBuffer=function(n,e){return Je(Ui,n,{baseOptions:{modelAssetBuffer:e}})},Ui.createFromOptions=function(n,e){return Je(Ui,n,e)};Xd=vi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);kn=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ce(n=this.j=new Y0,0,1,e=new Ct),this.s=new Pd,Ce(this.j,0,2,this.s),this.C=new Id,Ce(this.s,0,3,this.C),this.v=new q0,Ce(this.s,0,2,this.v),this.h=new Uv,Ce(this.j,0,3,this.h),we(this.v,2,.5),we(this.s,4,.5),we(this.C,2,.5)}get baseOptions(){return st(this.j,Ct,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){if(Bi(this.v,3,n.numHands??1),"minHandDetectionConfidence"in n&&we(this.v,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&we(this.s,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&we(this.C,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var e=new Yr,t=e,i=Bu(n.cannedGesturesClassifierOptions,st(this.h,Yr,3)?.h());Ce(t,0,2,i),Ce(this.h,0,3,e)}else n.cannedGesturesClassifierOptions===void 0&&st(this.h,Yr,3)?.g();return n.customGesturesClassifierOptions?(Ce(t=e=new Yr,0,2,i=Bu(n.customGesturesClassifierOptions,st(this.h,Yr,4)?.h())),Ce(this.h,0,4,e)):n.customGesturesClassifierOptions===void 0&&st(this.h,Yr,4)?.g(),this.l(n)}Fa(n,e){return dg(this),ci(this,n,e),fg(this)}Ga(n,e,t){return dg(this),ki(this,n,t,e),fg(this)}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"hand_gestures"),ot(n,"hand_landmarks"),ot(n,"world_hand_landmarks"),ot(n,"handedness");let e=new Gn;_i(e,Nv,this.j);let t=new vn;Xn(t,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"HAND_GESTURES:hand_gestures"),et(t,"LANDMARKS:hand_landmarks"),et(t,"WORLD_LANDMARKS:world_hand_landmarks"),et(t,"HANDEDNESS:handedness"),t.o(e),qn(n,t),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=wa(r);let o=[];for(let a of rs(i,F0,1))o.push({x:Bt(a,1)??0,y:Bt(a,2)??0,z:Bt(a,3)??0,visibility:Bt(a,4)??0});this.landmarks.push(o)}me(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{me(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=$r(r);let o=[];for(let a of rs(i,N0,1))o.push({x:Bt(a,1)??0,y:Bt(a,2)??0,z:Bt(a,3)??0,visibility:Bt(a,4)??0});this.worldLandmarks.push(o)}me(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{me(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...pg(i,!1)),me(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{me(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...pg(i)),me(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};kn.prototype.recognizeForVideo=kn.prototype.Ga,kn.prototype.recognize=kn.prototype.Fa,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(n,e){return Je(kn,n,{baseOptions:{modelAssetPath:e}})},kn.createFromModelBuffer=function(n,e){return Je(kn,n,{baseOptions:{modelAssetBuffer:e}})},kn.createFromOptions=function(n,e){return Je(kn,n,e)},kn.HAND_CONNECTIONS=Xd;zn=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ce(n=this.h=new Pd,0,1,e=new Ct),this.s=new Id,Ce(this.h,0,3,this.s),this.j=new q0,Ce(this.h,0,2,this.j),Bi(this.j,3,1),we(this.j,2,.5),we(this.s,2,.5),we(this.h,4,.5)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numHands"in n&&Bi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&we(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&we(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&we(this.s,2,n.minHandPresenceConfidence??.5),this.l(n)}D(n,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ci(this,n,e),mg(this)}F(n,e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ki(this,n,t,e),mg(this)}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"hand_landmarks"),ot(n,"world_hand_landmarks"),ot(n,"handedness");let e=new Gn;_i(e,Fv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"LANDMARKS:hand_landmarks"),et(t,"WORLD_LANDMARKS:world_hand_landmarks"),et(t,"HANDEDNESS:handedness"),t.o(e),qn(n,t),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=wa(r),this.landmarks.push(hl(i));me(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{me(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=$r(r),this.worldLandmarks.push(pa(i));me(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{me(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=cl(c);let l=[];for(let h of i.g())l.push({score:Bt(h,2)??0,index:ri(h,1)??0??-1,categoryName:oi(h,3)??""??"",displayName:oi(h,4)??""??""});a.push(l)}o.call(r,...a),me(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.prototype.detectForVideo=zn.prototype.F,zn.prototype.detect=zn.prototype.D,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,e){return Je(zn,n,{baseOptions:{modelAssetPath:e}})},zn.createFromModelBuffer=function(n,e){return Je(zn,n,{baseOptions:{modelAssetBuffer:e}})},zn.createFromOptions=function(n,e){return Je(zn,n,e)},zn.HAND_CONNECTIONS=Xd;y1=vi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Et=class extends Ln{constructor(n,e){super(new ai(n,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ce(n=this.j=new $0,0,1,e=new Ct),this.K=new Id,Ce(this.j,0,2,this.K),this.Y=new Ov,Ce(this.j,0,3,this.Y),this.s=new ll,Ce(this.j,0,4,this.s),this.H=new V0,Ce(this.j,0,5,this.H),this.v=new j0,Ce(this.j,0,6,this.v),this.L=new J0,Ce(this.j,0,7,this.L),we(this.s,2,.5),we(this.s,3,.3),we(this.H,2,.5),we(this.v,2,.5),we(this.v,3,.3),we(this.L,2,.5),we(this.K,2,.5)}get baseOptions(){return st(this.j,Ct,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&we(this.s,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&we(this.s,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&we(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&we(this.v,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&we(this.v,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&we(this.L,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&we(this.K,2,n.minHandLandmarksConfidence??.5),this.l(n)}D(n,e,t){let i=typeof e!="function"?e:{};return this.C=typeof e=="function"?e:t,gg(this),ci(this,n,i),_g(this)}F(n,e,t,i){let s=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:i,gg(this),ki(this,n,s,e),_g(this)}m(){var n=new Dn;Tt(n,"input_frames_image"),ot(n,"pose_landmarks"),ot(n,"pose_world_landmarks"),ot(n,"face_landmarks"),ot(n,"left_hand_landmarks"),ot(n,"left_hand_world_landmarks"),ot(n,"right_hand_landmarks"),ot(n,"right_hand_world_landmarks");let e=new Gn,t=new Fm;Pu(t,1,po("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))St(s,2,Zc(r,rd,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof is||lr(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Pu(s,2,Ju(r,!1),hr())}})(t,this.j.g());let i=new vn;Xn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Nc(i,8,Fm,t),wt(i,"IMAGE:input_frames_image"),et(i,"POSE_LANDMARKS:pose_landmarks"),et(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),et(i,"FACE_LANDMARKS:face_landmarks"),et(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),et(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),et(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),et(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),qn(n,i),ul(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ec(s,this.h.poseLandmarks),me(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{me(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=$r(s),o.push(pa(s)),me(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{me(this,s)})),this.outputPoseSegmentationMasks&&(et(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),oo(this,"pose_segmentation_mask"),this.g.V("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[lo(this,s,!0,!this.C)],me(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],me(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ec(s,this.h.faceLandmarks),me(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{me(this,s)})),this.outputFaceBlendshapes&&(ot(n,"extra_blendshapes"),et(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=cl(s),o.push(Nd(s.g()??[]))),me(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{me(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ec(s,this.h.leftHandLandmarks),me(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{me(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=$r(s),o.push(pa(s)),me(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{me(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ec(s,this.h.rightHandLandmarks),me(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{me(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=$r(s),o.push(pa(s)),me(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{me(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Et.prototype.detectForVideo=Et.prototype.F,Et.prototype.detect=Et.prototype.D,Et.prototype.setOptions=Et.prototype.o,Et.createFromModelPath=function(n,e){return Je(Et,n,{baseOptions:{modelAssetPath:e}})},Et.createFromModelBuffer=function(n,e){return Je(Et,n,{baseOptions:{modelAssetBuffer:e}})},Et.createFromOptions=function(n,e){return Je(Et,n,e)},Et.HAND_CONNECTIONS=Xd,Et.POSE_CONNECTIONS=y1,Et.FACE_LANDMARKS_LIPS=kd,Et.FACE_LANDMARKS_LEFT_EYE=zd,Et.FACE_LANDMARKS_LEFT_EYEBROW=Vd,Et.FACE_LANDMARKS_LEFT_IRIS=m1,Et.FACE_LANDMARKS_RIGHT_EYE=Hd,Et.FACE_LANDMARKS_RIGHT_EYEBROW=Gd,Et.FACE_LANDMARKS_RIGHT_IRIS=g1,Et.FACE_LANDMARKS_FACE_OVAL=Wd,Et.FACE_LANDMARKS_CONTOURS=_1,Et.FACE_LANDMARKS_TESSELATION=x1;ni=class extends Ln{constructor(n,e){super(new ai(n,e),"input_image","norm_rect",!0),this.j={classifications:[]},Ce(n=this.h=new Q0,0,1,e=new Ct)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return Ce(this.h,0,2,Bu(n,st(this.h,Ed,2))),this.l(n)}qa(n,e){return this.j={classifications:[]},ci(this,n,e),this.j}ra(n,e,t){return this.j={classifications:[]},ki(this,n,t,e),this.j}m(){var n=new Dn;Tt(n,"input_image"),Tt(n,"norm_rect"),ot(n,"classifications");let e=new Gn;_i(e,Bv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),wt(t,"IMAGE:input_image"),wt(t,"NORM_RECT:norm_rect"),et(t,"CLASSIFICATIONS:classifications"),t.o(e),qn(n,t),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:rs(r,wv,1).map((a=>Nd(st(a,L0,4)?.g()??[],ri(a,2)??0,oi(a,3)??"")))};return Ru(so(r,2))!=null&&(o.timestampMs=Ru(so(r,2))??0),o})(Tv(i)),me(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ni.prototype.classifyForVideo=ni.prototype.ra,ni.prototype.classify=ni.prototype.qa,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=function(n,e){return Je(ni,n,{baseOptions:{modelAssetPath:e}})},ni.createFromModelBuffer=function(n,e){return Je(ni,n,{baseOptions:{modelAssetBuffer:e}})},ni.createFromOptions=function(n,e){return Je(ni,n,e)};Vn=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!0),this.h=new e1,this.embeddings={embeddings:[]},Ce(n=this.h,0,1,e=new Ct)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){var e=this.h,t=st(this.h,Xm,2);return t=t?t.clone():new Xm,n.l2Normalize!==void 0?ya(t,1,n.l2Normalize):"l2Normalize"in n&&St(t,1),n.quantize!==void 0?ya(t,2,n.quantize):"quantize"in n&&St(t,2),Ce(e,0,2,t),this.l(n)}xa(n,e){return ci(this,n,e),this.embeddings}ya(n,e,t){return ki(this,n,t,e),this.embeddings}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"embeddings_out");let e=new Gn;_i(e,kv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"EMBEDDINGS:embeddings_out"),t.o(e),qn(n,t),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Rv(i),this.embeddings=(function(r){return{embeddings:rs(r,Ev,1).map((o=>{let a={headIndex:ri(o,3)??0??-1,headName:oi(o,4)??""??""};if($g(o,Wm,gu(o,1))!==void 0)o=ar(o=st(o,Wm,gu(o,1)),1,zs,or()),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=st(o,Av,gu(o,2))?.ma()?.h()??c}return a})),timestampMs:Ru(so(r,2))??0}})(i),me(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.cosineSimilarity=function(n,e){if(n.floatEmbedding&&e.floatEmbedding)n=jm(n.floatEmbedding,e.floatEmbedding);else{if(!n.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=jm(Zm(n.quantizedEmbedding),Zm(e.quantizedEmbedding))}return n},Vn.prototype.embedForVideo=Vn.prototype.ya,Vn.prototype.embed=Vn.prototype.xa,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(n,e){return Je(Vn,n,{baseOptions:{modelAssetPath:e}})},Vn.createFromModelBuffer=function(n,e){return Je(Vn,n,{baseOptions:{modelAssetBuffer:e}})},Vn.createFromOptions=function(n,e){return Je(Vn,n,e)};Gu=class{constructor(n,e,t){this.confidenceMasks=n,this.categoryMask=e,this.qualityScores=t}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Gu.prototype.close=Gu.prototype.close;In=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Ud,this.v=new t1,Ce(this.h,0,3,this.v),Ce(n=this.h,0,1,e=new Ct)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?St(this.h,2,po(n.displayNamesLocale)):"displayNamesLocale"in n&&St(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}J(){(function(n){let e=rs(n.ca(),vn,1).filter((t=>(oi(t,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.s=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(st(e[0],Gn,7)?.l()?.g()??new Map).forEach(((t,i)=>{n.s[Number(i)]=oi(t,1)??""}))})(this)}segment(n,e,t){let i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:t,xg(this),ci(this,n,i),yg(this)}Ia(n,e,t,i){let s=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:i,xg(this),ki(this,n,s,e),yg(this)}Ba(){return this.s}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect");let e=new Gn;_i(e,i1,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),t.o(e),qn(n,t),ul(this,n),this.outputConfidenceMasks&&(ot(n,"confidence_masks"),et(t,"CONFIDENCE_MASKS:confidence_masks"),oo(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>lo(this,r,!0,!this.j))),me(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],me(this,i)}))),this.outputCategoryMask&&(ot(n,"category_mask"),et(t,"CATEGORY_MASK:category_mask"),oo(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=lo(this,i,!1,!this.j),me(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,me(this,i)}))),ot(n,"quality_scores"),et(t,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,me(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};In.prototype.getLabels=In.prototype.Ba,In.prototype.segmentForVideo=In.prototype.Ia,In.prototype.segment=In.prototype.segment,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(n,e){return Je(In,n,{baseOptions:{modelAssetPath:e}})},In.createFromModelBuffer=function(n,e){return Je(In,n,{baseOptions:{modelAssetBuffer:e}})},In.createFromOptions=function(n,e){return Je(In,n,e)};Wu=class{constructor(n,e,t){this.confidenceMasks=n,this.categoryMask=e,this.qualityScores=t}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Wu.prototype.close=Wu.prototype.close;Zv=class extends be{constructor(n){super(n)}},Kr=[0,Ot,-2],kc=[0,es,-3,Rt,es,-1],vg=[0,kc],Mg=[0,kc,Ot,-1],Su=class extends be{constructor(n){super(n)}},bg=[0,es,-1,Rt],jv=class extends be{constructor(n){super(n)}},Sg=class extends be{constructor(n){super(n)}},Xu=[1,2,3,4,5,6,7,8,9,10,14,15],v1=class extends be{constructor(n){super(n)}};v1.prototype.g=al([0,jt,[0,Xu,dt,kc,dt,[0,kc,Kr],dt,vg,dt,[0,vg,Kr],dt,bg,dt,[0,es,-3,Rt,Hn],dt,[0,es,-3,Rt],dt,[0,ft,es,-2,Rt,Ot,Rt,-1,2,es,Kr],dt,Mg,dt,[0,Mg,Kr],es,Kr,ft,dt,[0,es,-3,Rt,Kr,-1],dt,[0,jt,bg]],ft,[0,ft,Ot,-1,Rt]]);Ni=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Ud,this.s=new t1,Ce(this.h,0,3,this.s),Ce(n=this.h,0,1,e=new Ct)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,e,t,i){let s=typeof t!="function"?t:{};this.j=typeof t=="function"?t:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,t=this.B+1,i=new v1;let r=new Sg;var o=new Zv;if(Bi(o,1,255),Ce(r,0,12,o),e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var a=new Su;ya(a,3,!0),we(a,1,e.keypoint.x),we(a,2,e.keypoint.y),da(r,5,Xu,a)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new jv,e.scribble))ya(e=new Su,3,!0),we(e,1,a.x),we(e,2,a.y),Nc(o,1,Su,e);da(r,15,Xu,o)}Nc(i,1,Sg,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",t),ci(this,n,s);e:{try{let l=new Wu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break e}this.j(l)}finally{dl(this)}c=void 0}return c}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"roi_in"),Tt(n,"norm_rect_in");let e=new Gn;_i(e,i1,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),wt(t,"IMAGE:image_in"),wt(t,"ROI:roi_in"),wt(t,"NORM_RECT:norm_rect_in"),t.o(e),qn(n,t),ul(this,n),this.outputConfidenceMasks&&(ot(n,"confidence_masks"),et(t,"CONFIDENCE_MASKS:confidence_masks"),oo(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>lo(this,r,!0,!this.j))),me(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],me(this,i)}))),this.outputCategoryMask&&(ot(n,"category_mask"),et(t,"CATEGORY_MASK:category_mask"),oo(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=lo(this,i,!1,!this.j),me(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,me(this,i)}))),ot(n,"quality_scores"),et(t,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,me(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ni.prototype.segment=Ni.prototype.segment,Ni.prototype.setOptions=Ni.prototype.o,Ni.createFromModelPath=function(n,e){return Je(Ni,n,{baseOptions:{modelAssetPath:e}})},Ni.createFromModelBuffer=function(n,e){return Je(Ni,n,{baseOptions:{modelAssetBuffer:e}})},Ni.createFromOptions=function(n,e){return Je(Ni,n,e)};ii=class extends Ln{constructor(n,e){super(new ai(n,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ce(n=this.h=new s1,0,1,e=new Ct)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?St(this.h,2,po(n.displayNamesLocale)):"displayNamesLocale"in n&&St(this.h,2),n.maxResults!==void 0?Bi(this.h,3,n.maxResults):"maxResults"in n&&St(this.h,3),n.scoreThreshold!==void 0?we(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&St(this.h,4),n.categoryAllowlist!==void 0?Fc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&St(this.h,5),n.categoryDenylist!==void 0?Fc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&St(this.h,6),this.l(n)}D(n,e){return this.j={detections:[]},ci(this,n,e),this.j}F(n,e,t){return this.j={detections:[]},ki(this,n,t,e),this.j}m(){var n=new Dn;Tt(n,"input_frame_gpu"),Tt(n,"norm_rect"),ot(n,"detections");let e=new Gn;_i(e,Vv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.ObjectDetectorGraph"),wt(t,"IMAGE:input_frame_gpu"),wt(t,"NORM_RECT:norm_rect"),et(t,"DETECTIONS:detections"),t.o(e),qn(n,t),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=U0(r),this.j.detections.push(o1(i));me(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{me(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ii.prototype.detectForVideo=ii.prototype.F,ii.prototype.detect=ii.prototype.D,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=async function(n,e){return Je(ii,n,{baseOptions:{modelAssetPath:e}})},ii.createFromModelBuffer=function(n,e){return Je(ii,n,{baseOptions:{modelAssetBuffer:e}})},ii.createFromOptions=function(n,e){return Je(ii,n,e)};qu=class{constructor(n,e,t){this.landmarks=n,this.worldLandmarks=e,this.segmentationMasks=t}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};qu.prototype.close=qu.prototype.close;xn=class extends Ln{constructor(n,e){super(new ai(n,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ce(n=this.h=new r1,0,1,e=new Ct),this.v=new J0,Ce(this.h,0,3,this.v),this.j=new j0,Ce(this.h,0,2,this.j),Bi(this.j,4,1),we(this.j,2,.5),we(this.v,2,.5),we(this.h,4,.5)}get baseOptions(){return st(this.h,Ct,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numPoses"in n&&Bi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&we(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&we(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&we(this.v,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}D(n,e,t){let i=typeof e!="function"?e:{};return this.s=typeof e=="function"?e:t,wg(this),ci(this,n,i),Tg(this)}F(n,e,t,i){let s=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:i,wg(this),ki(this,n,s,e),Tg(this)}m(){var n=new Dn;Tt(n,"image_in"),Tt(n,"norm_rect"),ot(n,"normalized_landmarks"),ot(n,"world_landmarks"),ot(n,"segmentation_masks");let e=new Gn;_i(e,Hv,this.h);let t=new vn;Xn(t,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),et(t,"NORM_LANDMARKS:normalized_landmarks"),et(t,"WORLD_LANDMARKS:world_landmarks"),t.o(e),qn(n,t),ul(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=wa(r),this.landmarks.push(hl(i));me(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],me(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=$r(r),this.worldLandmarks.push(pa(i));me(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],me(this,i)})),this.outputSegmentationMasks&&(et(t,"SEGMENTATION_MASK:segmentation_masks"),oo(this,"segmentation_masks"),this.g.ba("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>lo(this,r,!0,!this.s))),me(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],me(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};xn.prototype.detectForVideo=xn.prototype.F,xn.prototype.detect=xn.prototype.D,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(n,e){return Je(xn,n,{baseOptions:{modelAssetPath:e}})},xn.createFromModelBuffer=function(n,e){return Je(xn,n,{baseOptions:{modelAssetBuffer:e}})},xn.createFromOptions=function(n,e){return Je(xn,n,e)},xn.POSE_CONNECTIONS=y1});var S1={};My(S1,{detector:()=>b1});async function b1(n=!1){if(n&&!new OffscreenCanvas(2,2).getContext("webgl2"))throw Error("Main thread WebGL required");let e=await Cs.forVisionTasks(new URL("./pose",location.href).href),t=o=>xn.createFromOptions(e,{baseOptions:{modelAssetPath:new URL("./pose/lite.task",location.href).href,delegate:"CPU"},runningMode:"VIDEO",numPoses:o,minPoseDetectionConfidence:.44,minPosePresenceConfidence:.45,minTrackingConfidence:.45,outputSegmentationMasks:!1}),i=await t(2),s=await t(1).catch(()=>null),r=-1/0;return(o,a,c=!1)=>{let l=!c||a-r>=240||!s;l&&(r=a);let h=(l?i:s).detectForVideo(o,a);return h.landmarks.map((u,d)=>({p:u,w:h.worldLandmarks[d]}))}}var w1=dm(()=>{M1();typeof document>"u"&&b1(!0).then(n=>{self.onmessage=({data:{image:e,t,locked:i}})=>{try{self.postMessage({poses:n(e,t,i),t})}catch{self.postMessage({error:!0,t})}finally{e.close()}},self.postMessage({ready:!0})}).catch(()=>self.postMessage({error:!0}))});function fm(n){let e=n.querySelector(".plate"),t=matchMedia("(prefers-reduced-motion: reduce)"),i,s=!0,r=!0,o;function a(d){if(!i||document.hidden||n.hidden)return;let f=i.currentTime;for(let[g,_,p]of[[d?1920:1440,.026,.038],[385,.045,.064],[119,d?.025:.012,d?.32:.09]]){let m=i.createOscillator(),x=i.createGain();m.type=g===119?"triangle":"square",m.frequency.value=g,m.frequency.exponentialRampToValueAtTime(g*.81,f+p),x.gain.setValueAtTime(0,f),x.gain.linearRampToValueAtTime(_,f+.0015),x.gain.exponentialRampToValueAtTime(1e-4,f+p),m.connect(x).connect(i.destination),m.start(f),m.stop(f+p)}}let c=[[2350,!1],[125,!0],[310,!1],[95,!0],[5400,!1],[480,!0],[3350,!1],[150,!0]],l=0;function h(){if(!s||t.matches||document.hidden)return;let[d,f]=c[l++%c.length];o=setTimeout(()=>{r=f,e.classList.toggle("dark",!f),a(f),h()},d)}function u(){clearTimeout(o),r=!0,e.classList.remove("dark"),h()}return t.addEventListener("change",u),document.addEventListener("visibilitychange",u),h(),{enable(d){s&&!i&&(i=d,a(r))},stop(){s&&(s=!1,n.hidden=!0,clearTimeout(o),t.removeEventListener("change",u),document.removeEventListener("visibilitychange",u))}}}function pm(n){let e=document.querySelector("#tools"),t=document.querySelector("#lens"),i=document.querySelector("#fullscreen"),s=document.querySelector("#displayNote"),r={shoulder:"\uC5B4\uAE68 \uB108\uBA38",eyes:"1\uC778\uCE6D",wide:"3\uC778\uCE6D \uC804\uC2E0"},o=Object.keys(r),a=document.querySelector("#zoom"),c=0,l,h=()=>document.fullscreenElement||document.webkitFullscreenElement;function u(){let p=!!h(),m=p?"\uC804\uCCB4\uD654\uBA74 \uC885\uB8CC":"\uC804\uCCB4\uD654\uBA74";i.setAttribute("aria-label",m),i.title=m,i.setAttribute("aria-pressed",String(p)),i.querySelector("path").setAttribute("d",p?"M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6":"M9 3H3v6m18 0V3h-6M3 15v6h6m6 0h6v-6")}async function d(){let p=document.documentElement;try{h()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(p.requestFullscreen||p.webkitRequestFullscreen).call(p)}catch{s.textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC804\uCCB4\uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Safari\uC5D0\uC11C\uB294 \uD398\uC774\uC9C0 \uBA54\uB274\uC5D0\uC11C \uB3C4\uAD6C \uB9C9\uB300\uB97C \uAC00\uB824 \uBCF4\uC138\uC694.",s.hidden=!1,clearTimeout(l),l=setTimeout(()=>s.hidden=!0,5200)}u()}function f(p){let m=n();if(m?.setView){c=o.indexOf(p),m.setView(p),t.querySelector("span").textContent=r[p],t.setAttribute("aria-label","\uC2DC\uC810 \uC804\uD658 \xB7 \uD604\uC7AC "+r[p]);for(let x of document.querySelectorAll("[data-view]"))x.setAttribute("aria-pressed",String(x.dataset.view===p))}}function g(p){let m=n()?.zoom?.(p);m&&(a.value=Math.round(m*100),document.querySelector("#magnification").textContent=Number(m.toFixed(2))+"\xD7")}function _(){f(o[(c+1)%o.length])}a.oninput=()=>g(Number(a.value)/100/n().zoom(1));for(let p of document.querySelectorAll("[data-view]"))p.onclick=()=>f(p.dataset.view);i.onclick=d,t.onclick=_;for(let p of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(p,u);return u(),document.addEventListener("keydown",p=>{if(!(p.altKey||p.ctrlKey||p.metaKey||e.hidden||p.repeat||document.querySelector("dialog").open)){if(p.code==="KeyF")d();else if(p.code==="KeyV")_();else if(p.code==="Equal"||p.code==="Minus")g(p.code==="Equal"?1.1:1/1.1);else return;p.preventDefault()}}),{visible(p){let m=!!n()?.setView;e.hidden=!p||!m,document.querySelector("#lenses").hidden=!m,p&&m&&(f(o[c]),g(1)),p||(s.hidden=!0)},magnify:g}}var _n=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ra=n=>n&&Number.isFinite(n.x+n.y+n.z)&&(n.visibility??1)>.56&&n.x>.008&&n.x<.992&&n.y>.005&&n.y<.995,qr=(n,e)=>(n+e)/2;function by(n,e){if(![2,5].every(h=>ra(n[h])))return{};let t=qr(n[2].x,n[5].x),i=qr(n[2].y,n[5].y),s=Math.abs(n[2].x-n[5].x)*e;if(s<.018)return{};let r=Math.atan2(n[2].y-n[5].y,s),o=(n[0].y-i)/s,a=[7,8].every(h=>ra(n[h])),c=a?qr(n[7].x,n[8].x):t,l=(n[0].x-c)*e/s;return{tilt:r,nod:o,yaw:l,ears:a,width:s}}function Sy(n){let e={};for(let t of["tilt","nod","yaw","width"]){let i=n.filter(s=>Number.isFinite(s.axes[t]));i.length>=n.length*.75&&(e[t]=i.reduce((s,r)=>s+r.axes[t],0)/i.length)}return e.ears=n.every(t=>t.axes.ears),e}var Xr=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),gi=()=>({guard:!1,side:0,forward:0,arms:[],attack:null,label:"\uC911\uB9BD"}),vc=class{constructor(){this.clearProfile(),this.reset()}clearProfile(){this.lastLead=null,this.profile=[{},{}]}reset(){this.lengths=[[],[]],this.raisedLeg=0,this.pulse=0,this.base=null,this.stable=[],this.last=0,this.flush()}flush(){this.beats=[],this.runUntil=0,this.turnSince=0,this.turnSign=0,this.history=[],this.locks=[!1,!1],this.cool=0}reject(e){return this.reset(),{hint:e}}read(e,t,i=4/3){if(e.length!==1)return this.reject(e.length?"\uD55C \uBA85\uB9CC \uD654\uBA74 \uC548\uC5D0":"\uD654\uBA74 \uC911\uC559\uC5D0 \uC11C\uC138\uC694");let{p:s,w:r=[]}=e[0],o=B=>s[B]&&Number.isFinite(s[B].x+s[B].y)&&(s[B].visibility??1)>.32&&s[B].x>=0&&s[B].x<=1&&s[B].y>=0&&s[B].y<=1,a=[11,12].every(B=>r[B]&&Number.isFinite(r[B].x+r[B].y+r[B].z));if(![0,11,12].every(o))return this.reject("\uC5BC\uAD74\uACFC \uC591\uCABD \uC5B4\uAE68\uAC00 \uBCF4\uC774\uAC8C");let c=qr(s[11].x,s[12].x),l=qr(s[11].y,s[12].y);t-this.last>340&&this.reset();let h=[23,24].every(B=>ra(s[B])),u=Math.abs(s[11].x-s[12].x)*i,d=a?(r[12].z-r[11].z)/Math.max(.22,Xr(r[11],r[12])):0,f=u/Math.sqrt(1-Math.min(.47,d*d));if(u<.055||l-s[0].y<.012)return this.reject("\uC870\uAE08 \uB354 \uAC00\uAE4C\uC774");let g=h?qr(s[23].y,s[24].y)-l:0,_=this.base?.cropped??this.stable[0]?.cropped??g<.14,p=this.base??this.stable[0],m=f*(p?p.size/p.width:1.23),x=_||g<.14?m:g;this.last=t;let v=[0,1].map(B=>{let k=B+11,oe=r[k],Se=r[k+2],ie=r[k+4],Ae=B===0?1:-1;if(![k+2,k+4].every(Ie=>ra(s[Ie]))||!a||!Se||!ie)return null;let De=Xr(oe,Se)+Xr(Se,ie);if(!Number.isFinite(De)||De<.32||De>1.2)return null;let Be=Math.min(...[k,k+2,k+4].map(Ie=>s[Ie].visibility??1)),I=De/Math.max(.22,Xr(r[11],r[12])),pt=this.lengths[B];Be>.8&&I>1.05&&I<2.34&&pt.length<21&&pt.push(I);let Fe=1;if(pt.length>=3){let Ie=[...pt].sort((ge,tt)=>ge-tt)[pt.length>>1];Fe=_n(Ie/1.55,.86,1.14)}return{sign:Ae,x:(s[k+4].x-c)*i/x,up:(l-s[k+4].y)/x,depth:(oe.z-ie.z)/De,elbow:(oe.z-Se.z)/De,bend:Xr(oe,ie)/De,wide:(s[k+2].x-c)*i/x*Ae,elbowUp:(l-s[k+2].y)/x,turn:(r[12-B].z-oe.z)/De,confidence:Be,reach:Fe,speed:0}}),y=[25,26].every(B=>ra(s[B]))?(s[26].y-s[25].y)/x:null,C=(s[0].x-c)*i/x,R=h&&[23,24].every(B=>Number.isFinite(r[B]?.x+r[B]?.y+r[B]?.z)),T=R?(r[24].z-r[23].z)/Math.max(.16,Xr(r[23],r[24])):0,P=s[0].y,S=by(s,i);if(!this.base){let B=v.every(Boolean)?v[0].up-v[1].up:0,k=Math.abs(B)>.16&&Math.max(v[0].up,v[1].up)>-.06?Math.sign(B):0,oe=this.stable[0];if(oe&&(Math.abs(oe.x-c)>.14||Math.abs(l-oe.y)>.14||Math.abs(P-oe.head)>.12)&&(this.stable=[]),this.stable.push({x:c,width:f,cropped:_,size:x,vote:k,t,knees:y,face:C,head:P,shoulder:d,hips:T,y:l,axes:S}),this.stable.length<3||t-this.stable[0].t<180)return{hint:"\uC0C1\uBC18\uC2E0 \uD655\uC778 \uC911"};let Se=this.lastLead||(this.stable.reduce((Ae,De)=>Ae+De.vote,0)<0?-1:1),ie=Ae=>this.stable.reduce((De,Be)=>De+Be[Ae],0)/this.stable.length;this.base={cropped:_,width:ie("width"),axes:Sy(this.stable),x:ie("x"),size:ie("size"),lead:Se,face:ie("face"),head:ie("head"),shoulder:ie("shoulder"),hips:ie("hips"),y:ie("y"),knees:this.stable.every(Ae=>Ae.knees!=null)?ie("knees"):null},this.lastLead=Se}let M=this.base,E=gi();E.lead=M.lead,E.arms=v;let G=this.history.at(-1);if(G&&t-G.t>=12&&t-G.t<125)for(let[B,k]of v.entries()){let oe=G.arms[B];if(!k||!oe||Math.min(oe.confidence,k.confidence)<.8)continue;let Se=Math.hypot(k.depth-oe.depth,(k.x-oe.x)*.8,(k.up-oe.up)*.8);k.speed=_n((Se-.018)*1e3/(t-G.t),0,12)}let F=(B,k)=>Math.sign(B)*_n((Math.abs(B)-k)*6,0,1);if(E.side=F((c-M.x)*i/M.size,.105),E.forward=F(x/M.size-1,.055)*1.4,y!=null&&M.knees!=null){let B=y-M.knees;Math.abs(B)<.085&&(this.raisedLeg=0),Math.abs(B)>.19&&!this.raisedLeg&&(this.raisedLeg=Math.sign(B),this.pulse=t+265,this.stepDirection=this.raisedLeg*M.lead),t<this.pulse&&Math.abs(E.forward)<.15&&(E.forward=this.stepDirection*.73)}let W=_n((C-M.face)*3.1,-1,1),j=(B,k)=>Number.isFinite(S[B]+M.axes[B])?_n((S[B]-M.axes[B])*k,-1,1):0;E.tilt=j("tilt",2.5),E.nod=j("nod",2.1),E.gaze=_n(W*.84+(M.axes.ears===S.ears?j("yaw",2.65)*.7:0),-1,1);let H=a?d-M.shoulder:0,ee=R?T-M.hips:0;E.turn=_n((H*.65+ee*.35)*1.7,-1,1),E.sway=_n(W*1.35+E.tilt*.37+E.side*.29,-1,1);let X=S.width&&M.axes.width?1-S.width/M.axes.width:0;E.pull=_n((-E.forward*.54+_n((X-.05)*4)*.63)*(1-Math.abs(E.gaze)*.65));let ae=(P-M.head)*.66+(l-M.y)*.34;E.duck=_n((ae/M.size-.096)*5.3),E.duck>.26&&E.forward<0&&(E.forward*=1-E.duck);let le=M.cropped||!R,Te=le?Math.abs(H)>.28&&v.every(B=>B&&B.bend<.84&&B.depth<.68):Math.abs(H)>.24&&H*ee>.044&&Math.abs(ee)>.115;le&&(E.turn=_n(H*1.48,-1,1)),!Te||t<this.cool?this.turnSince=0:(!this.turnSince||Math.sign(H)!==this.turnSign)&&(this.turnSign=Math.sign(H),this.turnSince=t);let K=v.every(B=>B&&B.confidence>.8&&B.speed<1.6&&B.bend<.8)&&Math.abs(H)>.35&&(le?Math.abs(E.gaze)>.22:Math.abs(ee)>.16)?le?146:105:le?235:185;if(E.orbit=this.turnSince&&t-this.turnSince>=K?E.turn:0,E.orbit&&(E.side=_n(E.side+.45*E.orbit,-1,1)),E.guard=v.every(B=>B&&B.up>-.005&&B.up<.74&&Math.abs(B.x)<_n(.61*u/x,.44,.57)&&B.bend<.88&&B.depth<.66&&B.wide<.84&&B.elbowUp<-.04),E.label=E.duck>.4&&Math.abs(E.sway)>.38?"\uC704\uBE59":E.duck>.47?"\uB354\uD0B9":E.pull>.46?"\uD480\uBC31":Math.abs(E.sway)>.53?"\uC2AC\uB9BD":E.guard?"\uAC00\uB4DC":Math.abs(E.side)+Math.abs(E.forward)>.18?"\uC774\uB3D9":"\uC911\uB9BD",v.some(B=>!B))return this.beats=[],this.runUntil=0,this.history=[],E.orbit=0,this.turnSince=0,E.label="\uBBF8\uD655\uC815",{input:E};if(!E.guard&&E.duck<.31&&!E.orbit&&v.every(B=>B.bend<.82&&B.up<.19&&B.elbowUp<-.08&&B.depth<.57&&B.confidence>.69)){let B=v[0].up-v[1].up,k=Math.sign(B),oe=this.beats.at(-1);if(Math.abs(B)>.27&&k!==oe?.sign&&((!oe||t-oe.t>480)&&(this.beats=[]),(!this.beats.length||t-oe.t>=95)&&this.beats.push({sign:k,t}),this.beats.length>=3&&(this.runUntil=t+380,this.beats.shift())),t<this.runUntil)return E.run=!0,E.forward=1,E.label="\uB2EC\uB9AC\uAE30",this.history=[],{input:E}}else this.beats=[],this.runUntil=0;this.history=this.history.filter(B=>t-B.t<=310);for(let[B,k]of v.entries()){if(this.locks[B]){k.bend<.79&&k.depth<.58&&k.x*k.sign>-.05&&k.wide<.69&&(this.locks[B]=!1);continue}if(t<this.cool||!this.history.length||k.confidence<.69)continue;let oe=this.profile[B];for(let Se=this.history.length-1;Se>=0;Se--){let ie=this.history[Se],Ae=ie.arms[B],De=(t-ie.t)/1e3;if(De<.015||Ae.confidence<.67||Ae.bend>.885)continue;let Be=De<.028;if(Be&&(!Se||Math.min(k.confidence,Ae.confidence)<.94||Ae.bend>.73))continue;let I=k.depth-Ae.depth,pt=(Ae.x-k.x)*k.sign,Fe=k.elbow-Ae.elbow,Ie=k.up-Ae.up,ge=k.elbowUp-Ae.elbowUp,tt=De<.065;if(tt&&(Math.min(Ae.confidence,k.confidence)<.86||Ae.bend>.8))continue;let te=Be?1.43:tt?1.23:1;if(Be&&Fe<.112)continue;let A=Ae.up>.34&&Ie<-.275&&ge>.04&&k.up>-.3&&k.elbowUp>-.21&&k.depth>.48&&I>.145*te&&Fe>.074&&k.bend>.71&&k.wide>.32&&(k.turn-Ae.turn>.055||Fe>.16)&&Math.abs(pt)<.64,b=!A&&I>te*(oe.straight??.205)&&I/De>1.04&&k.depth>.55&&k.bend>.871&&k.bend-Ae.bend>.1&&Fe>.055*te&&Math.abs(pt)<.7,O=!A&&pt>te*(oe.hook??.405)&&pt/De>1.85&&k.bend<.87&&k.elbowUp>-.25&&k.wide>.24&&k.depth>.22&&(k.turn-Ae.turn>.048||Fe>.075*te)&&Ae.x*k.sign>.26,Z=Ie>te*(oe.uppercut??.43)&&Ie/De>1.7&&ge>.17&&Ae.up<-.23&&k.up>-.22&&k.up<.73&&k.bend<.86&&k.depth>.37&&I>.085&&Fe>.063&&Math.abs(pt)<.36;if(E.guard){let J=v[1-B],Y=ie.arms[1-B];if(!Z||Fe<.14||I<.16||k.depth<.5||Math.abs(J.up-Y.up)>.095||Math.abs(J.depth-Y.depth)>.08||Math.min(Ae.confidence,k.confidence)<.84)continue}if(Number(b)+Number(O)+Number(Z)+Number(A)===1&&k.up>-.97&&k.up<.86){let J=O&&E.forward<-.28&&k.sign===M.lead,Y=A?"overhand":J?"check":Z?"uppercut":O?"hook":k.sign===M.lead?"jab":"cross";if(E.guard=!1,E.attack={kind:Y,hand:k.sign,level:k.up<-.81?"low":k.up<-.29?"body":"head",duration:t-ie.t},E.label=A?"\uC624\uBC84\uD578\uB4DC":J?"\uCCB4\uD06C\uD6C5":Z?B?"\uC624\uB978 \uC5B4\uD37C\uCEF7":"\uC67C \uC5B4\uD37C\uCEF7":O?B?"\uC624\uB978\uD6C5":"\uC67C\uD6C5":Y==="jab"?"\uC7BD":"\uC2A4\uD2B8\uB808\uC774\uD2B8",!A&&Math.min(Ae.confidence,k.confidence)>.86){let Me=b?"straight":O?"hook":Y,re=b?.205:O?.405:.43,de=b?I:O?pt:Ie;oe[Me]=.83*(oe[Me]??re)+.17*_n(de*.65,re*.82,re*1.11)}this.locks[B]=!0,this.cool=t+155,this.history=[],this.turnSince=0,E.orbit=0;break}!E.guard&&(I>.18||pt>.35||Ie>.4)&&(E.label="\uBBF8\uD655\uC815")}}return this.history.push({t,arms:v}),{input:E}}};var ml=class{constructor(e,t,i){Object.assign(this,{video:e,onSample:t,onError:i,tracker:new vc,serial:0})}model(){return this.loading??=this.loadModel().finally(()=>this.loading=null)}async loadModel(){if(this.detect||this.worker)return;if(window.Worker&&window.createImageBitmap&&window.OffscreenCanvas&&!this.noWorker){let t;try{let i=new URL("./infer.js",import.meta.url);i.search=new URL(import.meta.url).search,t=new Worker(i),await new Promise((s,r)=>{let o=setTimeout(r,15e3);t.onmessage=a=>{clearTimeout(o),a.data.ready?s():r()},t.onerror=r}),this.worker=t,t.onmessage=s=>{if(!this.stream||s.data.t!==this.pending)return;if(s.data.error){if(this.useFrame){this.useFrame=!1,this.noFrame=!0,this.pending=null,this.latest=null;return}return this.fallback()}let{poses:r,t:o}=s.data;o===this.pending&&this.finish(r,o)},t.onerror=()=>this.fallback();return}catch{t?.terminate()}}let{detector:e}=await Promise.resolve().then(()=>(w1(),S1));this.detect=await e()}async fallback(){this.worker?.terminate(),this.worker=null,this.noWorker=!0,this.pending=null,this.pause();let e=this.serial;try{await this.model()}catch{this.serial===e&&this.error("\uC778\uC2DD \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}}close(){this.serial++,this.stopFrames(),this.pending=null,this.latest=null,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.video.srcObject=null,this.tracker.reset(),this.tracker.clearProfile()}error(e){this.close(),this.onError(e)}stopFrames(){clearInterval(this.watch),this.video.cancelVideoFrameCallback?.(this.cb),cancelAnimationFrame(this.raf)}pause(){let e=!document.hidden&&performance.now()-this.lastSample>340;this.tracker.reset(),this.pending=null,this.latest=null,this.onSample({stalled:e,hint:"\uC790\uC138\uB97C \uB2E4\uC2DC \uD655\uC778\uD569\uB2C8\uB2E4"})}waiting(e){this.tracker.reset(),this.onSample({pending:!0,hint:e})}async connect(){if(this.close(),!isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.error("\uCE74\uBA54\uB77C\uB97C \uC9C0\uC6D0\uD558\uB294 Safari HTTPS \uD398\uC774\uC9C0\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694");let e=this.serial,t=this.video;try{let i=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}});if(e!==this.serial){i.getTracks().forEach(h=>h.stop());return}this.stream=i;let s=i.getVideoTracks()[0];if(s.getSettings?.().facingMode==="environment")return this.error("\uC804\uBA74 \uCE74\uBA54\uB77C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");s.onended=()=>{e===this.serial&&this.error("\uCE74\uBA54\uB77C \uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4")},s.onmute=()=>{e===this.serial&&this.pause()},t.srcObject=i,t.muted=!0;let r=this.model().then(()=>!0,()=>!1),o;try{o=setTimeout(()=>{e===this.serial&&this.waiting("\uCE74\uBA54\uB77C \uC601\uC0C1 \uB300\uAE30 \uC911")},3200),await t.play()}finally{clearTimeout(o)}if(e!==this.serial)return;if(this.onSample({hint:"\uC0C1\uBC18\uC2E0\uC774 \uBCF4\uC774\uAC8C \xB7 \uC778\uC2DD \uC900\uBE44 \uC911"}),!await r)throw Error("Model unavailable");if(e!==this.serial)return;this.lastFrame=this.lastSample=performance.now();let a=-1,c=0,l=(h,u)=>{if(e!==this.serial||(t.requestVideoFrameCallback?this.cb=t.requestVideoFrameCallback(l):this.raf=requestAnimationFrame(l),document.hidden||s.muted||t.readyState<2||!t.videoWidth))return;let d=u?.mediaTime??t.currentTime;a!==d&&(a=d,this.lastFrame=performance.now(),this.pending?this.latest=this.lastFrame:this.capture(this.lastFrame))};this.watch=setInterval(()=>{if(document.hidden)return;let h=performance.now();if(h-this.lastFrame>1800||h-this.lastSample>4e3){h-c>1500&&(c=h,this.waiting(h-this.lastFrame>1800?"\uCE74\uBA54\uB77C \uC601\uC0C1 \uB300\uAE30 \uC911":"\uC790\uC138 \uC778\uC2DD \uB300\uAE30 \uC911"),t.paused&&t.play().catch(()=>{})),h-this.lastSample>8e3&&this.worker&&h-this.lastFrame<500&&this.fallback();return}h-this.lastSample>340&&this.tracker.base&&this.pause()},100),t.requestVideoFrameCallback?this.cb=t.requestVideoFrameCallback(l):this.raf=requestAnimationFrame(l)}catch(i){e===this.serial&&this.error(i.name==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4":this.stream?"\uCE74\uBA54\uB77C \uB610\uB294 \uC778\uC2DD \uBAA8\uB378\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4":"\uC804\uBA74 \uCE74\uBA54\uB77C\uB97C \uD655\uC778\uD558\uC138\uC694")}}async capture(e){let t=!!this.tracker.base;this.pending=e;try{if(this.worker){if(this.useFrame=!1,!this.noFrame&&typeof VideoFrame=="function"){let s;try{s=new VideoFrame(this.video,{timestamp:Math.round(e*1e3)}),this.worker.postMessage({image:s,t:e,locked:t},[s]),this.useFrame=!0;return}catch{s?.close(),this.noFrame=!0}}let i=await createImageBitmap(this.video);if(e!==this.pending){i.close();return}this.worker.postMessage({image:i,t:e,locked:t},[i])}else this.detect?this.finish(this.detect(this.video,e,t),e):this.pending=null}catch{if(e!==this.pending)return;this.worker?this.fallback():this.error("\uC601\uC0C1 \uC778\uC2DD\uC744 \uB2E4\uC2DC \uC2DC\uC791\uD558\uC138\uC694")}}finish(e,t){let i=this.latest;if(this.pending=null,this.latest=null,!(document.hidden||!this.stream)){if(this.lastSample=performance.now(),this.lastSample-t>340){this.pause();return}this.onSample(this.tracker.read(e,t,this.video.videoWidth/this.video.videoHeight),t),i>t&&this.lastSample-i<90&&this.stream&&this.video.readyState>=2&&this.capture(i)}}visible(){if(!this.stream)return;this.lastFrame=this.lastSample=performance.now(),this.pause();let e=this.serial;document.hidden||this.video.play().catch(()=>{e===this.serial&&this.error("\uCE74\uBA54\uB77C\uB97C \uB2E4\uC2DC \uC5F0\uACB0\uD558\uC138\uC694")})}};var a_=0,Cf=1,c_=2;var If=1,l_=2,Zi=3,Ei=0,cn=1,ln=2,bs=0,yr=1,sc=2,Pf=3,Lf=4,h_=5,Zs=100,u_=101,d_=102,f_=103,p_=104,m_=200,g_=201,__=202,x_=203,Vl=204,Hl=205,y_=206,v_=207,M_=208,b_=209,S_=210,w_=211,T_=212,A_=213,E_=214,oh=0,ah=1,ch=2,vr=3,lh=4,hh=5,uh=6,dh=7,Df=0,R_=1,C_=2,Ss=0,I_=1,P_=2,L_=3,D_=4,U_=5,N_=6,F_=7,xf="attached",O_="detached",Uf=300,Lr=301,Dr=302,fh=303,ph=304,rc=306,Gi=1e3,Vi=1001,No=1002,rn=1003,mh=1004;var Ur=1005;var wn=1006,Yo=1007;var Ri=1008;var ji=1009,Nf=1010,Ff=1011,Ko=1012,gh=1013,$s=1014,hi=1015,Zo=1016,_h=1017,xh=1018,Nr=1020,Of=35902,Bf=1021,kf=1022,Jn=1023,zf=1024,Vf=1025,xr=1026,Mr=1027,yh=1028,vh=1029,Hf=1030,Mh=1031;var bh=1033,oc=33776,ac=33777,cc=33778,lc=33779,Sh=35840,wh=35841,Th=35842,Ah=35843,Eh=36196,Rh=37492,Ch=37496,Ih=37808,Ph=37809,Lh=37810,Dh=37811,Uh=37812,Nh=37813,Fh=37814,Oh=37815,Bh=37816,kh=37817,zh=37818,Vh=37819,Hh=37820,Gh=37821,hc=36492,Wh=36494,Xh=36495,Gf=36283,qh=36284,Yh=36285,Kh=36286;var br=2300,Sr=2301,zl=2302,yf=2400,vf=2401,Mf=2402,B_=2500;var Wf=0,uc=1,jo=2,k_=3200,z_=3201;var Xf=0,V_=1,ws="",zt="srgb",on="srgb-linear",Fa="linear",_t="srgb";var _r=7680;var bf=519,H_=512,G_=513,W_=514,qf=515,X_=516,q_=517,Y_=518,K_=519,Gl=35044,dc=35048;var Yf="300 es",Hi=2e3,Oa=2001;var gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T1=1234567,Ua=Math.PI/180,wr=180/Math.PI;function Ai(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Kf(n,e){return(n%e+e)%e}function Jv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $v(n,e,t){return n!==e?(t-n)/(e-n):0}function Na(n,e,t){return(1-t)*n+t*e}function Qv(n,e,t,i){return Na(n,e,1-Math.exp(-t*i))}function e2(n,e=1){return e-Math.abs(Kf(n,e*2)-e)}function t2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function n2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function i2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function s2(n,e){return n+Math.random()*(e-n)}function r2(n){return n*(.5-Math.random())}function o2(n){n!==void 0&&(T1=n);let e=T1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function a2(n){return n*Ua}function c2(n){return n*wr}function l2(n){return(n&n-1)===0&&n!==0}function h2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function u2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d2(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fr={DEG2RAD:Ua,RAD2DEG:wr,generateUUID:Ai,clamp:Ke,euclideanModulo:Kf,mapLinear:Jv,inverseLerp:$v,lerp:Na,damp:Qv,pingpong:e2,smoothstep:t2,smootherstep:n2,randInt:i2,randFloat:s2,randFloatSpread:r2,seededRandom:o2,degToRad:a2,radToDeg:c2,isPowerOfTwo:l2,ceilPowerOfTwo:h2,floorPowerOfTwo:u2,setQuaternionFromProperEuler:d2,normalize:gt,denormalize:wi},Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],x=s[1],v=s[4],y=s[7],C=s[2],R=s[5],T=s[8];return r[0]=o*_+a*x+c*C,r[3]=o*p+a*v+c*R,r[6]=o*m+a*y+c*T,r[1]=l*_+h*x+u*C,r[4]=l*p+h*v+u*R,r[7]=l*m+h*y+u*T,r[2]=d*_+f*x+g*C,r[5]=d*p+f*v+g*R,r[8]=d*m+f*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qd.makeScale(e,t)),this}rotate(e){return this.premultiply(qd.makeRotation(-e)),this}translate(e,t){return this.premultiply(qd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qd=new He;function Zf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z_(){let n=Fo("canvas");return n.style.display="block",n}var A1={};function Qs(n){n in A1||(A1[n]=!0,console.warn(n))}function j_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function J_(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $_(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var E1=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R1=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f2(){let n={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Uo(s.r),s.g=Uo(s.g),s.b=Uo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Fa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[on]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:E1,fromXYZ:R1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:E1,fromXYZ:R1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var $e=f2();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mo,Wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mo===void 0&&(Mo=Fo("canvas")),Mo.width=e.width,Mo.height=e.height;let i=Mo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ms(t[i]/255)*255):t[i]=ms(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p2=0,Oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yd(s[o].image)):r.push(Yd(s[o]))}else r=Yd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var m2=0,nn=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=wn,o=Ri,a=Jn,c=ji,l=n.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Ai(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Uf;nn.DEFAULT_ANISOTROPY=1;var at=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,C=(m+1)/2,R=(h+d)/4,T=(u+_)/4,P=(g+p)/4;return v>y&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=T/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=T/r,s=P/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a,m=c*d+l*f+h*g+u*_,x=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),R=Math.atan2(C,m*x);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let y=a*x;if(c=c*p+d*y,l=l*p+f*y,h=h*p+g*y,u=u*p+_*y,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(C1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(C1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kd.copy(this).projectOnVector(e),this.sub(Kd)}reflect(e){return this.sub(Kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kd=new L,C1=new Tn,An=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),_l.subVectors(this.max,Aa),bo.subVectors(e.a,Aa),So.subVectors(e.b,Aa),wo.subVectors(e.c,Aa),Hs.subVectors(So,bo),Gs.subVectors(wo,So),fr.subVectors(bo,wo);let t=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-fr.z,fr.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,fr.z,0,-fr.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-fr.y,fr.x,0];return!Zd(t,bo,So,wo,_l)||(t=[1,0,0,0,1,0,0,0,1],!Zd(t,bo,So,wo,_l))?!1:(xl.crossVectors(Hs,Gs),t=[xl.x,xl.y,xl.z],Zd(t,bo,So,wo,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,gl=new An,bo=new L,So=new L,wo=new L,Hs=new L,Gs=new L,fr=new L,Aa=new L,_l=new L,xl=new L,pr=new L;function Zd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pr.fromArray(n,r);let a=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),c=e.dot(pr),l=t.dot(pr),h=i.dot(pr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var g2=new An,Ea=new L,jd=new L,Un=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):g2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(jd)),this.expandByPoint(Ea.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ls=new L,Jd=new L,yl=new L,Ws=new L,$d=new L,vl=new L,Qd=new L,Tr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jd.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(Jd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Ws.dot(this.direction),c=-Ws.dot(yl),l=Ws.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jd).addScaledVector(yl,d),f}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,s,r){$d.subVectors(t,e),vl.subVectors(i,e),Qd.crossVectors($d,vl);let o=this.direction.dot(Qd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,e);let c=a*this.direction.dot(vl.crossVectors(Ws,vl));if(c<0)return null;let l=a*this.direction.dot($d.cross(Ws));if(l<0||c+l>o)return null;let h=-a*Ws.dot(Qd);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/To.setFromMatrixColumn(e,0).length(),r=1/To.setFromMatrixColumn(e,1).length(),o=1/To.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_2,e,x2)}lookAt(e,t,i){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Xs.crossVectors(i,Yn),Xs.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Xs.crossVectors(i,Yn)),Xs.normalize(),Ml.crossVectors(Yn,Xs),s[0]=Xs.x,s[4]=Ml.x,s[8]=Yn.x,s[1]=Xs.y,s[5]=Ml.y,s[9]=Yn.y,s[2]=Xs.z,s[6]=Ml.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],v=i[7],y=i[11],C=i[15],R=s[0],T=s[4],P=s[8],S=s[12],M=s[1],E=s[5],G=s[9],F=s[13],W=s[2],j=s[6],H=s[10],ee=s[14],X=s[3],ae=s[7],le=s[11],Te=s[15];return r[0]=o*R+a*M+c*W+l*X,r[4]=o*T+a*E+c*j+l*ae,r[8]=o*P+a*G+c*H+l*le,r[12]=o*S+a*F+c*ee+l*Te,r[1]=h*R+u*M+d*W+f*X,r[5]=h*T+u*E+d*j+f*ae,r[9]=h*P+u*G+d*H+f*le,r[13]=h*S+u*F+d*ee+f*Te,r[2]=g*R+_*M+p*W+m*X,r[6]=g*T+_*E+p*j+m*ae,r[10]=g*P+_*G+p*H+m*le,r[14]=g*S+_*F+p*ee+m*Te,r[3]=x*R+v*M+y*W+C*X,r[7]=x*T+v*E+y*j+C*ae,r[11]=x*P+v*G+y*H+C*le,r[15]=x*S+v*F+y*ee+C*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,v=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,C=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,R=t*x+i*v+s*y+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return e[0]=x*T,e[1]=(_*d*r-u*p*r-_*s*f+i*p*f+u*s*m-i*d*m)*T,e[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*T,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*T,e[4]=v*T,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*T,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*T,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*m-t*u*m)*T,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*T,e[12]=C*T,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*p+t*u*p)*T,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*p-t*a*p)*T,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,x=c*l,v=c*h,y=c*u,C=i.x,R=i.y,T=i.z;return s[0]=(1-(_+m))*C,s[1]=(f+y)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+m))*R,s[6]=(p+x)*R,s[7]=0,s[8]=(g+v)*T,s[9]=(p-x)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=To.set(s[0],s[1],s[2]).length(),o=To.set(s[4],s[5],s[6]).length(),a=To.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let l=1/r,h=1/o,u=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Hi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===Hi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Oa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*l,f=(i+s)*h,g,_;if(a===Hi)g=(o+r)*u,_=-2*u;else if(a===Oa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},To=new L,bi=new Ne,_2=new L(0,0,0),x2=new L(1,1,1),Xs=new L,Ml=new L,Yn=new L,I1=new Ne,P1=new Tn,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return I1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P1.setFromEuler(this),this.setFromQuaternion(P1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y2=0,L1=new L,Ao=new Tn,hs=new Ne,bl=new L,Ra=new L,v2=new L,M2=new Tn,D1=new L(1,0,0),U1=new L(0,1,0),N1=new L(0,0,1),F1={type:"added"},b2={type:"removed"},Eo={type:"childadded",child:null},ef={type:"childremoved",child:null},Lt=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Zn,i=new Tn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new He}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(e,t){return Ao.setFromAxisAngle(e,t),this.quaternion.premultiply(Ao),this}rotateX(e){return this.rotateOnAxis(D1,e)}rotateY(e){return this.rotateOnAxis(U1,e)}rotateZ(e){return this.rotateOnAxis(N1,e)}translateOnAxis(e,t){return L1.copy(e).applyQuaternion(this.quaternion),this.position.add(L1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(D1,e)}translateY(e){return this.translateOnAxis(U1,e)}translateZ(e){return this.translateOnAxis(N1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bl.copy(e):bl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Ra,bl,this.up):hs.lookAt(bl,Ra,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Ao.setFromRotationMatrix(hs),this.quaternion.premultiply(Ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F1),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b2),ef.child=e,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F1),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,v2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,M2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new L,us=new L,tf=new L,ds=new L,Ro=new L,Co=new L,O1=new L,nf=new L,sf=new L,rf=new L,of=new at,af=new at,cf=new at,Ks=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Si.subVectors(s,t),us.subVectors(i,t),tf.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(us),c=Si.dot(tf),l=us.dot(us),h=us.dot(tf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(o,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return of.setScalar(0),af.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(e,t),af.fromBufferAttribute(e,i),cf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(of,r.x),o.addScaledVector(af,r.y),o.addScaledVector(cf,r.z),o}static isFrontFacing(e,t,i,s){return Si.subVectors(i,t),us.subVectors(e,t),Si.cross(us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Si.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ro.subVectors(s,i),Co.subVectors(r,i),nf.subVectors(e,i);let c=Ro.dot(nf),l=Co.dot(nf);if(c<=0&&l<=0)return t.copy(i);sf.subVectors(e,s);let h=Ro.dot(sf),u=Co.dot(sf);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Ro,o);rf.subVectors(e,r);let f=Ro.dot(rf),g=Co.dot(rf);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Co,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return O1.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(O1,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Ro,o).addScaledVector(Co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Q_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function lf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=Kf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=lf(o,r,e+1/3),this.g=lf(o,r,e),this.b=lf(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Q_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return $e.fromWorkingColorSpace(fn.copy(this),e),Math.round(Ke(fn.r*255,0,255))*65536+Math.round(Ke(fn.g*255,0,255))*256+Math.round(Ke(fn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=zt){$e.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(Sl);let i=Na(qs.h,Sl.h,t),s=Na(qs.s,Sl.s,t),r=Na(qs.l,Sl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Ue;Ue.NAMES=Q_;var S2=0,Nn=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=yr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Hl,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new L,wl=new Qe,w2=0,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var za=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Va=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},T2=0,li=new Ne,hf=new Lt,Io=new L,Kn=new An,Ca=new An,en=new L,an=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?Va:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Kn.min,Ca.min),Kn.expandByPoint(en),en.addVectors(Kn.max,Ca.max),Kn.expandByPoint(en)):(Kn.expandByPoint(Ca.min),Kn.expandByPoint(Ca.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(Io.fromBufferAttribute(e,l),en.add(Io)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,d=new Qe,f=new Qe,g=new Qe,_=new L,p=new L;function m(P,S,M){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[P].add(_),a[S].add(_),a[M].add(_),c[P].add(p),c[S].add(p),c[M].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,S=x.length;P<S;++P){let M=x[P],E=M.start,G=M.count;for(let F=E,W=E+G;F<W;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new L,y=new L,C=new L,R=new L;function T(P){C.fromBufferAttribute(s,P),R.copy(C);let S=a[P];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(R,S);let E=y.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,E)}for(let P=0,S=x.length;P<S;++P){let M=x[P],E=M.start,G=M.count;for(let F=E,W=E+G;F<W;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},B1=new Ne,mr=new Tr,Tl=new Un,k1=new L,Al=new L,El=new L,Rl=new L,uf=new L,Cl=new L,z1=new L,Il=new L,Vt=class extends Lt{constructor(e=new an,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Cl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(uf.fromBufferAttribute(u,e),o?Cl.addScaledVector(uf,h):Cl.addScaledVector(uf.sub(t),h))}t.add(Cl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(Tl.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Tl,k1)===null||mr.origin.distanceToSquared(k1)>(e.far-e.near)**2))&&(B1.copy(r).invert(),mr.copy(e.ray).applyMatrix4(B1),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,C=v;y<C;y+=3){let R=a.getX(y),T=a.getX(y+1),P=a.getX(y+2);s=Pl(this,m,e,i,l,h,u,R,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=Pl(this,o,e,i,l,h,u,x,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,C=v;y<C;y+=3){let R=y,T=y+1,P=y+2;s=Pl(this,m,e,i,l,h,u,R,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,v=p+1,y=p+2;s=Pl(this,o,e,i,l,h,u,x,v,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function A2(n,e,t,i,s,r,o,a){let c;if(e.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ei,a),c===null)return null;Il.copy(a),Il.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Il);return l<t.near||l>t.far?null:{distance:l,point:Il.clone(),object:n}}function Pl(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Al),n.getVertexPosition(c,El),n.getVertexPosition(l,Rl);let h=A2(n,e,t,i,Al,El,Rl,z1);if(h){let u=new L;Ks.getBarycoord(z1,Al,El,Rl,u),s&&(h.uv=Ks.getInterpolatedAttribute(s,a,c,l,u,new Qe)),r&&(h.uv1=Ks.getInterpolatedAttribute(r,a,c,l,u,new Qe)),o&&(h.normal=Ks.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Ks.getNormal(Al,El,Rl,d.normal),h.face=d,h.barycoord=u}return h}var Bo=class n extends an{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(u,2));function g(_,p,m,x,v,y,C,R,T,P,S){let M=y/T,E=C/P,G=y/2,F=C/2,W=R/2,j=T+1,H=P+1,ee=0,X=0,ae=new L;for(let le=0;le<H;le++){let Te=le*E-F;for(let We=0;We<j;We++){let lt=We*M-G;ae[_]=lt*x,ae[p]=Te*v,ae[m]=W,l.push(ae.x,ae.y,ae.z),ae[_]=0,ae[p]=0,ae[m]=R>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(We/T),u.push(1-le/P),ee+=1}}for(let le=0;le<P;le++)for(let Te=0;Te<T;Te++){let We=d+Te+j*le,lt=d+Te+j*(le+1),K=d+(Te+1)+j*(le+1),se=d+(Te+1)+j*le;c.push(We,lt,se),c.push(lt,K,se),X+=6}a.addGroup(f,X,S),f+=X,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Or(n[t]);for(let s in i)e[s]=i[s]}return e}function E2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var ex={clone:Or,merge:pn},R2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R2,this.fragmentShader=C2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=E2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ha=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new L,V1=new Qe,H1=new Qe,Yt=class extends Ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,V1,H1),t.subVectors(H1,V1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Po=-90,Lo=1,Yl=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Po,Lo,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Po,Lo,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Po,Lo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Po,Lo,e,t);a.layers=this.layers,this.add(a);let c=new Yt(Po,Lo,e,t);c.layers=this.layers,this.add(c);let l=new Yt(Po,Lo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ga=class extends nn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kl=class extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bo(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:bs});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=wn),new Yl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ti=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},I2={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Wa=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new L,Vo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var G1=new L,W1=new at,X1=new at,P2=new L,q1=new Ne,Ll=new L,df=new Un,Y1=new Ne,ff=new Tr,Xa=class extends Vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ll),this.boundingBox.expandByPoint(Ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ll),this.boundingSphere.expandByPoint(Ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),df.copy(this.boundingSphere),df.applyMatrix4(s),e.ray.intersectsSphere(df)!==!1&&(Y1.copy(s).invert(),ff.copy(e.ray).applyMatrix4(Y1),!(this.boundingBox!==null&&ff.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ff)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===O_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;W1.fromBufferAttribute(s.attributes.skinIndex,e),X1.fromBufferAttribute(s.attributes.skinWeight,e),G1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=X1.getComponent(r);if(o!==0){let a=W1.getComponent(r);q1.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(P2.copy(G1).applyMatrix4(q1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qa=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=rn,h=rn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},K1=new Ne,L2=new Ne,Ya=class n{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:L2;K1.multiplyMatrices(a,t[r]),K1.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qa(t,e,e,Jn,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},js=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Do=new Ne,Z1=new Ne,Dl=[],j1=new An,D2=new Ne,Ia=new Vt,Pa=new Un,_s=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Do),j1.copy(e.boundingBox).applyMatrix4(Do),this.boundingBox.union(j1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Do),Pa.copy(e.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(Pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Do),Z1.multiplyMatrices(i,Do),Ia.matrixWorld=Z1,Ia.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let c=Dl[o];c.instanceId=r,c.object=this,t.push(c)}Dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(s*this.count),s,this.count,yh,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pf=new L,U2=new L,N2=new He,zi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pf.subVectors(i,t).cross(U2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||N2.getNormalMatrix(e),s=this.coplanarPoint(pf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new Un,Ul=new L,Js=class{constructor(e=new zi,t=new zi,i=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],v=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,p-f,y-m).normalize(),i[1].setComponents(c+r,d+l,p+f,y+m).normalize(),i[2].setComponents(c+o,d+h,p+g,y+x).normalize(),i[3].setComponents(c-o,d-h,p-g,y-x).normalize(),i[4].setComponents(c-a,d-u,p-_,y-v).normalize(),t===Hi)i[5].setComponents(c+a,d+u,p+_,y+v).normalize();else if(t===Oa)i[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Go=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zl=new L,jl=new L,J1=new Ne,La=new Tr,Nl=new Un,mf=new L,$1=new L,Ar=class extends Lt{constructor(e=new an,t=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Zl.fromBufferAttribute(t,s-1),jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Zl.distanceTo(jl);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;J1.copy(s).invert(),La.copy(e.ray).applyMatrix4(J1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=h.getX(_),x=h.getX(_+1),v=Fl(this,e,La,c,m,x,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Fl(this,e,La,c,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=Fl(this,e,La,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Fl(this,e,La,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Zl.fromBufferAttribute(a,s),jl.fromBufferAttribute(a,r),t.distanceSqToSegment(Zl,jl,mf,$1)>i)return;mf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mf);if(!(l<e.near||l>e.far))return{distance:l,point:$1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Q1=new L,e_=new L,Ka=class extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Q1.fromBufferAttribute(t,s),e_.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Q1.distanceTo(e_);e.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends Ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wo=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},t_=new Ne,Sf=new Tr,Ol=new Un,Bl=new L,Er=class extends Lt{constructor(e=new an,t=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;t_.copy(s).invert(),Sf.copy(e.ray).applyMatrix4(t_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=l.getX(g);Bl.fromBufferAttribute(u,p),n_(Bl,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Bl.fromBufferAttribute(u,g),n_(Bl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function n_(n,e,t,i,s,r,o){let a=Sf.distanceSqToPoint(n);if(a<t){let c=new L;Sf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ja=class extends nn{constructor(e,t,i,s,r,o,a,c,l,h=xr){if(h!==xr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xr&&(i=$s),i===void 0&&h===Mr&&(i=Nr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Rr=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let x=m*d-o;for(let v=0;v<l;v++){let y=v*u-r;g.push(y,-x,0),_.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let v=x+l*m,y=x+l*(m+1),C=x+1+l*(m+1),R=x+1+l*m;f.push(v,y,R),f.push(y,C,R)}this.setIndex(f),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xf,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fn=class extends Cr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jl=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$l=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function F2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function O2(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function i_(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function tx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vf:r=e,a=2*t-i;break;case Mf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vf:o=e,c=2*i-t;break;case Mf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,y=f*p-f*_;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+x*o[l+C]+v*o[c+C]+y*o[u+C];return r}},eh=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},th=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&F2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Sr;var ys=class extends jn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=br;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends jn{};Ja.prototype.ValueTypeName="color";var Xi=class extends jn{};Xi.prototype.ValueTypeName="number";var nh=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},qi=class extends jn{InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends jn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=br;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends jn{};Yi.prototype.ValueTypeName="vector";var $a=class{constructor(e="",t=-1,i=[],s=B_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(k2(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=O2(c);c=i_(c,1,h),l=i_(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Xi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,_){if(f.length!==0){let p=[],m=[];tx(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let p=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){let v=d[g];p.push(v.time),m.push(v.morphTarget===_?1:0)}s.push(new Xi(".morphTargetInfluence["+_+"]",p,m))}c=f.length*o}else{let f=".bones["+t[u].name+"]";i(Yi,f+".position",d,"pos",s),i(qi,f+".quaternion",d,"rot",s),i(Yi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function B2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return Ja;case"quaternion":return qi;case"bool":case"boolean":return ys;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function k2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=B2(n.type);if(n.times===void 0){let t=[],i=[];tx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ps={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ih=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},nx=new ih,Ki=class{constructor(e){this.manager=e!==void 0?e:nx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},wf=class extends Error{constructor(e,t){super(e),this.response=t}},Xo=class extends Ki{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:i,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=fs[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){x();function x(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{_+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,T=h.length;R<T;R++){let P=h[R];P.onProgress&&P.onProgress(C)}m.enqueue(y),x()}},v=>{m.error(v)})}}});return new Response(p)}else throw new wf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ps.add(e,l);let h=fs[e];delete fs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=fs[e];if(h===void 0)throw this.manager.itemError(e),l;delete fs[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var sh=class extends Ki{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Fo("img");function c(){h(),ps.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ir=class extends Ki{constructor(e){super(e)}load(e,t,i,s){let r=new nn,o=new sh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},qo=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var gf=new Ne,s_=new L,r_=new L,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;s_.setFromMatrixPosition(e.matrixWorld),t.position.copy(s_),r_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r_),t.updateMatrixWorld(),gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=class extends Qa{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ec=class extends qo{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},o_=new Ne,Da=new L,_f=new L,Af=class extends Qa{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Da.setFromMatrixPosition(e.matrixWorld),i.position.copy(Da),_f.copy(i.position),_f.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_f),i.updateMatrixWorld(),s.makeTranslation(-Da.x,-Da.y,-Da.z),o_.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o_)}},tc=class extends qo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pr=class extends Ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends Qa{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ic=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ps.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(e,c),r.manager.itemStart(e)}};var rh=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Jf="\\[\\]\\.:\\/",z2=new RegExp("["+Jf+"]","g"),$f="[^"+Jf+"]",V2="[^"+Jf.replace("\\.","")+"]",H2=/((?:WC+[\/:])*)/.source.replace("WC",$f),G2=/(WCOD+)?/.source.replace("WCOD",V2),W2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),X2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),q2=new RegExp("^"+H2+G2+W2+X2+"$"),Y2=["material","materials","bones","map"],Rf=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z2,"")}static parseTrackName(e){let t=q2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Rf;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jA=new Float32Array(1);function Qf(n,e,t,i){let s=K2(i);switch(t){case Bf:return n*e;case zf:return n*e;case Vf:return n*e*2;case yh:return n*e/s.components*s.byteLength;case vh:return n*e/s.components*s.byteLength;case Hf:return n*e*2/s.components*s.byteLength;case Mh:return n*e*2/s.components*s.byteLength;case kf:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case bh:return n*e*4/s.components*s.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:case Ah:return Math.max(n,16)*Math.max(e,8)/4;case Sh:case Th:return Math.max(n,8)*Math.max(e,8)/2;case Eh:case Rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hc:case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gf:case qh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yh:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K2(n){switch(n){case ji:case Nf:return{byteLength:1,components:1};case Ko:case Ff:case Zo:return{byteLength:2,components:1};case _h:case xh:return{byteLength:2,components:4};case $s:case gh:case hi:return{byteLength:4,components:1};case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Ax(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function j2(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var J2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iM=`#ifdef USE_AOMAP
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
#endif`,sM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rM=`#ifdef USE_BATCHING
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
#endif`,oM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hM=`#ifdef USE_IRIDESCENCE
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
#endif`,uM=`#ifdef USE_BUMPMAP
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
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vM=`#define PI 3.141592653589793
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
} // validated`,MM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EM="gl_FragColor = linearToOutputTexel( gl_FragColor );",RM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CM=`#ifdef USE_ENVMAP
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
#endif`,IM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,PM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HM=`uniform bool receiveShadow;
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
#endif`,GM=`#ifdef USE_ENVMAP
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
#endif`,WM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KM=`PhysicalMaterial material;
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
#endif`,ZM=`struct PhysicalMaterial {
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
}`,jM=`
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
#endif`,JM=`#if defined( RE_IndirectDiffuse )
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
#endif`,$M=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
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
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yb=`#ifdef USE_NORMALMAP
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
#endif`,vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ab=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nb=`float getShadowMask() {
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
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`#include <common>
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
}`,i3=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,s3=`#define DISTANCE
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
}`,r3=`#define DISTANCE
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c3=`uniform float scale;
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
}`,l3=`uniform vec3 diffuse;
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
}`,h3=`#include <common>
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
}`,u3=`uniform vec3 diffuse;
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
}`,d3=`#define LAMBERT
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
}`,f3=`#define LAMBERT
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
}`,p3=`#define MATCAP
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
}`,m3=`#define MATCAP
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
}`,g3=`#define NORMAL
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
}`,_3=`#define NORMAL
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
}`,x3=`#define PHONG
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
}`,y3=`#define PHONG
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
}`,v3=`#define STANDARD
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
}`,M3=`#define STANDARD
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
}`,b3=`#define TOON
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
}`,S3=`#define TOON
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
}`,w3=`uniform float size;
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
}`,T3=`uniform vec3 diffuse;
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
}`,A3=`#include <common>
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
}`,E3=`uniform vec3 color;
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
}`,R3=`uniform float rotation;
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
}`,C3=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:J2,alphahash_pars_fragment:$2,alphamap_fragment:Q2,alphamap_pars_fragment:eM,alphatest_fragment:tM,alphatest_pars_fragment:nM,aomap_fragment:iM,aomap_pars_fragment:sM,batching_pars_vertex:rM,batching_vertex:oM,begin_vertex:aM,beginnormal_vertex:cM,bsdfs:lM,iridescence_fragment:hM,bumpmap_pars_fragment:uM,clipping_planes_fragment:dM,clipping_planes_pars_fragment:fM,clipping_planes_pars_vertex:pM,clipping_planes_vertex:mM,color_fragment:gM,color_pars_fragment:_M,color_pars_vertex:xM,color_vertex:yM,common:vM,cube_uv_reflection_fragment:MM,defaultnormal_vertex:bM,displacementmap_pars_vertex:SM,displacementmap_vertex:wM,emissivemap_fragment:TM,emissivemap_pars_fragment:AM,colorspace_fragment:EM,colorspace_pars_fragment:RM,envmap_fragment:CM,envmap_common_pars_fragment:IM,envmap_pars_fragment:PM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:GM,envmap_vertex:DM,fog_vertex:UM,fog_pars_vertex:NM,fog_fragment:FM,fog_pars_fragment:OM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:kM,lights_lambert_fragment:zM,lights_lambert_pars_fragment:VM,lights_pars_begin:HM,lights_toon_fragment:WM,lights_toon_pars_fragment:XM,lights_phong_fragment:qM,lights_phong_pars_fragment:YM,lights_physical_fragment:KM,lights_physical_pars_fragment:ZM,lights_fragment_begin:jM,lights_fragment_maps:JM,lights_fragment_end:$M,logdepthbuf_fragment:QM,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:sb,map_particle_fragment:rb,map_particle_pars_fragment:ob,metalnessmap_fragment:ab,metalnessmap_pars_fragment:cb,morphinstance_vertex:lb,morphcolor_vertex:hb,morphnormal_vertex:ub,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:_b,normal_vertex:xb,normalmap_pars_fragment:yb,clearcoat_normal_fragment_begin:vb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:Sb,opaque_fragment:wb,packing:Tb,premultiplied_alpha_fragment:Ab,project_vertex:Eb,dithering_fragment:Rb,dithering_pars_fragment:Cb,roughnessmap_fragment:Ib,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Db,shadowmap_vertex:Ub,shadowmask_pars_fragment:Nb,skinbase_vertex:Fb,skinning_pars_vertex:Ob,skinning_vertex:Bb,skinnormal_vertex:kb,specularmap_fragment:zb,specularmap_pars_fragment:Vb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Gb,transmission_fragment:Wb,transmission_pars_fragment:Xb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:Kb,worldpos_vertex:Zb,background_vert:jb,background_frag:Jb,backgroundCube_vert:$b,backgroundCube_frag:Qb,cube_vert:e3,cube_frag:t3,depth_vert:n3,depth_frag:i3,distanceRGBA_vert:s3,distanceRGBA_frag:r3,equirect_vert:o3,equirect_frag:a3,linedashed_vert:c3,linedashed_frag:l3,meshbasic_vert:h3,meshbasic_frag:u3,meshlambert_vert:d3,meshlambert_frag:f3,meshmatcap_vert:p3,meshmatcap_frag:m3,meshnormal_vert:g3,meshnormal_frag:_3,meshphong_vert:x3,meshphong_frag:y3,meshphysical_vert:v3,meshphysical_frag:M3,meshtoon_vert:b3,meshtoon_frag:S3,points_vert:w3,points_frag:T3,shadow_vert:A3,shadow_frag:E3,sprite_vert:R3,sprite_frag:C3},ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ji={basic:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:pn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:pn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:pn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:pn([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:pn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:pn([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:pn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:pn([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:pn([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:pn([ce.lights,ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ji.physical={uniforms:pn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Zh={r:0,b:0,g:0},Br=new Zn,I3=new Ne;function P3(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1,C=g(v);C===null?m(a,c):C&&C.isColor&&(m(C,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===rc)?(h===void 0&&(h=new Vt(new Bo(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Or(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Br.copy(y.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I3.makeRotationFromEuler(Br)),h.material.toneMapped=$e.getTransfer(C.colorSpace)!==_t,(u!==C||d!==C.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Vt(new Rr(2,2),new Kt({name:"BackgroundMaterial",uniforms:Or(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=$e.getTransfer(C.colorSpace)!==_t,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Zh,jf(n)),i.buffers.color.setClear(Zh.r,Zh.g,Zh.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:p,dispose:x}}function L3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,E,G,F,W){let j=!1,H=u(F,G,E);r!==H&&(r=H,l(r.object)),j=f(M,F,G,W),j&&g(M,F,G,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(M,E,G,F),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,E,G){let F=G.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let j=W[E.id];j===void 0&&(j={},W[E.id]=j);let H=j[F];return H===void 0&&(H=d(c()),j[F]=H),H}function d(M){let E=[],G=[],F=[];for(let W=0;W<t;W++)E[W]=0,G[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:G,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,E,G,F){let W=r.attributes,j=E.attributes,H=0,ee=G.getAttributes();for(let X in ee)if(ee[X].location>=0){let le=W[X],Te=j[X];if(Te===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),le===void 0||le.attribute!==Te||Te&&le.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(M,E,G,F){let W={},j=E.attributes,H=0,ee=G.getAttributes();for(let X in ee)if(ee[X].location>=0){let le=j[X];le===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(le=M.instanceColor));let Te={};Te.attribute=le,le&&le.data&&(Te.data=le.data),W[X]=Te,H++}r.attributes=W,r.attributesNum=H,r.index=F}function _(){let M=r.newAttributes;for(let E=0,G=M.length;E<G;E++)M[E]=0}function p(M){m(M,0)}function m(M,E){let G=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;G[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),W[M]!==E&&(n.vertexAttribDivisor(M,E),W[M]=E)}function x(){let M=r.newAttributes,E=r.enabledAttributes;for(let G=0,F=E.length;G<F;G++)E[G]!==M[G]&&(n.disableVertexAttribArray(G),E[G]=0)}function v(M,E,G,F,W,j,H){H===!0?n.vertexAttribIPointer(M,E,G,W,j):n.vertexAttribPointer(M,E,G,F,W,j)}function y(M,E,G,F){_();let W=F.attributes,j=G.getAttributes(),H=E.defaultAttributeValues;for(let ee in j){let X=j[ee];if(X.location>=0){let ae=W[ee];if(ae===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let le=ae.normalized,Te=ae.itemSize,We=e.get(ae);if(We===void 0)continue;let lt=We.buffer,K=We.type,se=We.bytesPerElement,B=K===n.INT||K===n.UNSIGNED_INT||ae.gpuType===gh;if(ae.isInterleavedBufferAttribute){let k=ae.data,oe=k.stride,Se=ae.offset;if(k.isInstancedInterleavedBuffer){for(let ie=0;ie<X.locationSize;ie++)m(X.location+ie,k.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ie=0;ie<X.locationSize;ie++)p(X.location+ie);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let ie=0;ie<X.locationSize;ie++)v(X.location+ie,Te/X.locationSize,K,le,oe*se,(Se+Te/X.locationSize*ie)*se,B)}else{if(ae.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)m(X.location+k,ae.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let k=0;k<X.locationSize;k++)p(X.location+k);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let k=0;k<X.locationSize;k++)v(X.location+k,Te/X.locationSize,K,le,Te*se,Te/X.locationSize*k*se,B)}}else if(H!==void 0){let le=H[ee];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(X.location,le);break;case 3:n.vertexAttrib3fv(X.location,le);break;case 4:n.vertexAttrib4fv(X.location,le);break;default:n.vertexAttrib1fv(X.location,le)}}}}x()}function C(){P();for(let M in i){let E=i[M];for(let G in E){let F=E[G];for(let W in F)h(F[W].object),delete F[W];delete E[G]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let E=i[M.id];for(let G in E){let F=E[G];for(let W in F)h(F[W].object),delete F[W];delete E[G]}delete i[M.id]}function T(M){for(let E in i){let G=i[E];if(G[M.id]===void 0)continue;let F=G[M.id];for(let W in F)h(F[W].object),delete F[W];delete G[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function D3(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Jn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===Zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ji&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hi&&!P)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:R}}function N3(n){let e=this,t=null,i=0,s=!1,r=!1,o=new zi,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,v=x*4,y=m.clippingState||null;c.value=y,y=h(g,d,v,f);for(let C=0;C!==v;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=f;v!==_;++v,y+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function F3(n){let e=new WeakMap;function t(o,a){return a===fh?o.mapping=Lr:a===ph&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fh||a===ph)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $o=4,ix=[.125,.215,.35,.446,.526,.582],Vr=20,ep=new Pr,sx=new Ue,tp=null,np=0,ip=0,sp=!1,zr=(1+Math.sqrt(5))/2,Jo=1/zr,rx=[new L(-zr,Jo,0),new L(zr,Jo,0),new L(-Jo,0,zr),new L(Jo,0,zr),new L(0,zr,-Jo),new L(0,zr,Jo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],O3=new L,$h=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=O3}=r;tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ax(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tp,np,ip),this._renderer.xr.enabled=sp,e.scissorTest=!1,jh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),sp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Zo,format:Jn,colorSpace:on,depthBuffer:!1},s=ox(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ox(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B3(r)),this._blurMaterial=k3(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,ep)}_sceneToCubeUV(e,t,i,s,r){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(sx),u.toneMapping=Ss,u.autoClear=!1;let g=new En({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),_=new Vt(new Bo,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(sx),p=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):v===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let y=this._cubeSize;jh(s,v*y,x>2?y:0,y,y),u.setRenderTarget(s),p&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Lr||e.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ax());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;jh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ep)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rx[(s-r-1)%rx.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Vt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vr-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Vr;p>Vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vr}`);let m=[],x=0;for(let T=0;T<Vr;++T){let P=T/_,S=Math.exp(-P*P/2);m.push(S),T===0?x+=S:T<p&&(x+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],C=3*y*(s>v-$o?s-v+$o:0),R=4*(this._cubeSize-y);jh(t,C,R,3*y,2*y),c.setRenderTarget(t),c.render(u,ep)}};function B3(n){let e=[],t=[],i=[],s=n,r=n-$o+1+ix.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-$o?c=ix[o-n+$o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*f),v=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let R=0;R<f;R++){let T=R%3*2/3-1,P=R>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(S,_*g*R),v.set(d,p*g*R);let M=[R,R,R,R,R,R];y.set(M,m*g*R)}let C=new an;C.setAttribute("position",new Pt(x,_)),C.setAttribute("uv",new Pt(v,p)),C.setAttribute("faceIndex",new Pt(y,m)),e.push(C),s>$o&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ox(n,e,t){let i=new Wi(n,e,t);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function k3(n,e,t){let i=new Float32Array(Vr),s=new L(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pp(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function ax(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pp(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function cx(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function pp(){return`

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
	`}function z3(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===fh||c===ph,h=c===Lr||c===Dr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $h(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new $h(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function V3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H3(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let v=0,y=x.length;v<y;v+=3){let C=x[v+0],R=x[v+1],T=x[v+2];d.push(C,R,R,T,T,C)}}else if(g!==void 0){let x=g.array;_=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let C=v+0,R=v+1,T=v+2;d.push(C,R,R,T,T,C)}}else return;let p=new(Zf(d)?Va:za)(d,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function G3(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function u(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*_[x];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function W3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function X3(n,e,t){let i=new WeakMap,s=new at;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*C*4*u),T=new Ba(R,y,C,u);T.type=hi,T.needsUpdate=!0;let P=v*4;for(let M=0;M<u;M++){let E=p[M],G=m[M],F=x[M],W=y*C*4*M;for(let j=0;j<E.count;j++){let H=j*P;f===!0&&(s.fromBufferAttribute(E,j),R[W+H+0]=s.x,R[W+H+1]=s.y,R[W+H+2]=s.z,R[W+H+3]=0),g===!0&&(s.fromBufferAttribute(G,j),R[W+H+4]=s.x,R[W+H+5]=s.y,R[W+H+6]=s.z,R[W+H+7]=0),_===!0&&(s.fromBufferAttribute(F,j),R[W+H+8]=s.x,R[W+H+9]=s.y,R[W+H+10]=s.z,R[W+H+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Qe(y,C)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function q3(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ex=new nn,lx=new ja(1,1),Rx=new Ba,Cx=new ql,Ix=new Ga,hx=[],ux=[],dx=new Float32Array(16),fx=new Float32Array(9),px=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hx[s];if(r===void 0&&(r=new Float32Array(s),hx[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eu(n,e){let t=ux[e];t===void 0&&(t=new Int32Array(e),ux[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Y3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Z3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function j3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function J3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;px.set(i),n.uniformMatrix2fv(this.addr,!1,px),$t(t,i)}}function $3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;fx.set(i),n.uniformMatrix3fv(this.addr,!1,fx),$t(t,i)}}function Q3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;dx.set(i),n.uniformMatrix4fv(this.addr,!1,dx),$t(t,i)}}function eS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function nS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function iS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function sS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function oS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function aS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function cS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lx.compareFunction=qf,r=lx):r=Ex,t.setTexture2D(e||r,s)}function lS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cx,s)}function hS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ix,s)}function uS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rx,s)}function dS(n){switch(n){case 5126:return Y3;case 35664:return K3;case 35665:return Z3;case 35666:return j3;case 35674:return J3;case 35675:return $3;case 35676:return Q3;case 5124:case 35670:return eS;case 35667:case 35671:return tS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return sS;case 36294:return rS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return cS;case 35679:case 36299:case 36307:return lS;case 35680:case 36300:case 36308:case 36293:return hS;case 36289:case 36303:case 36311:case 36292:return uS}}function fS(n,e){n.uniform1fv(this.addr,e)}function pS(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function mS(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function gS(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function _S(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xS(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yS(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vS(n,e){n.uniform1iv(this.addr,e)}function MS(n,e){n.uniform2iv(this.addr,e)}function bS(n,e){n.uniform3iv(this.addr,e)}function SS(n,e){n.uniform4iv(this.addr,e)}function wS(n,e){n.uniform1uiv(this.addr,e)}function TS(n,e){n.uniform2uiv(this.addr,e)}function AS(n,e){n.uniform3uiv(this.addr,e)}function ES(n,e){n.uniform4uiv(this.addr,e)}function RS(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ex,r[o])}function CS(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cx,r[o])}function IS(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ix,r[o])}function PS(n,e,t){let i=this.cache,s=e.length,r=eu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rx,r[o])}function LS(n){switch(n){case 5126:return fS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return _S;case 35675:return xS;case 35676:return yS;case 5124:case 35670:return vS;case 35667:case 35671:return MS;case 35668:case 35672:return bS;case 35669:case 35673:return SS;case 5125:return wS;case 36294:return TS;case 36295:return AS;case 36296:return ES;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return IS;case 36289:case 36303:case 36311:case 36292:return PS}}var op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dS(t.type)}},ap=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LS(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;function mx(n,e){n.seq.push(e),n.map[e.id]=e}function DS(n,e,t){let i=n.name,s=i.length;for(rp.lastIndex=0;;){let r=rp.exec(i),o=rp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mx(t,l===void 0?new op(a,n,e):new ap(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new cp(a),mx(t,u)),t=u}}}var Qo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);DS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function gx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var US=37297,NS=0;function FS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _x=new He;function OS(n){$e._getMatrix(_x,$e.workingColorSpace,n);let e=`mat3( ${_x.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+FS(n.getShaderSource(e),o)}else return s}function BS(n,e){let t=OS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kS(n,e){let t;switch(e){case I_:t="Linear";break;case P_:t="Reinhard";break;case L_:t="Cineon";break;case D_:t="ACESFilmic";break;case N_:t="AgX";break;case F_:t="Neutral";break;case U_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jh=new L;function zS(){$e.getLuminanceCoefficients(Jh);let n=Jh.x.toFixed(4),e=Jh.y.toFixed(4),t=Jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function HS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function GS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fc(n){return n!==""}function yx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WS=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(n){return n.replace(WS,qS)}var XS=new Map;function qS(n,e){let t=qe[e];if(t===void 0){let i=XS.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lp(t)}var YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mx(n){return n.replace(YS,KS)}function KS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===If?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===l_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function jS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function $S(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Df:e="ENVMAP_BLENDING_MULTIPLY";break;case R_:e="ENVMAP_BLENDING_MIX";break;case C_:e="ENVMAP_BLENDING_ADD";break}return e}function QS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ew(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ZS(t),l=jS(t),h=JS(t),u=$S(t),d=QS(t),f=VS(t),g=HS(r),_=s.createProgram(),p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fc).join(`
`),m.length>0&&(m+=`
`)):(p=[bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),m=[bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ss?kS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,BS("linearToOutputTexel",t.outputColorSpace),zS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),o=lp(o),o=yx(o,t),o=vx(o,t),a=lp(a),a=yx(a,t),a=vx(a,t),o=Mx(o),a=Mx(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+p+o,y=x+m+a,C=gx(s,s.VERTEX_SHADER,v),R=gx(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(E){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(C).trim(),W=s.getShaderInfoLog(R).trim(),j=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,R);else{let ee=xx(s,C,"vertex"),X=xx(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+ee+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||W==="")&&(H=!1);H&&(E.diagnostics={runnable:j,programLog:G,vertexShader:{log:F,prefix:p},fragmentShader:{log:W,prefix:m}})}s.deleteShader(C),s.deleteShader(R),P=new Qo(s,_),S=GS(s,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,US)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}var tw=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new up(e),t.set(e,i)),i}},up=class{constructor(e){this.id=tw++,this.code=e,this.usedTimes=0}};function nw(n,e,t,i,s,r,o){let a=new ka,c=new hp,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,M,E,G,F){let W=G.fog,j=F.geometry,H=S.isMeshStandardMaterial?G.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),X=ee&&ee.mapping===rc?ee.image.height:null,ae=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=le!==void 0?le.length:0,We=0;j.morphAttributes.position!==void 0&&(We=1),j.morphAttributes.normal!==void 0&&(We=2),j.morphAttributes.color!==void 0&&(We=3);let lt,K,se,B;if(ae){let mt=Ji[ae];lt=mt.vertexShader,K=mt.fragmentShader}else lt=S.vertexShader,K=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let k=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),Se=F.isInstancedMesh===!0,ie=F.isBatchedMesh===!0,Ae=!!S.map,De=!!S.matcap,Be=!!ee,I=!!S.aoMap,pt=!!S.lightMap,Fe=!!S.bumpMap,Ie=!!S.normalMap,ge=!!S.displacementMap,tt=!!S.emissiveMap,te=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,Z=S.dispersion>0,J=S.iridescence>0,Y=S.sheen>0,Me=S.transmission>0,re=b&&!!S.anisotropyMap,de=O&&!!S.clearcoatMap,Ye=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,xe=J&&!!S.iridescenceMap,Oe=J&&!!S.iridescenceThicknessMap,ke=Y&&!!S.sheenColorMap,ye=Y&&!!S.sheenRoughnessMap,nt=!!S.specularMap,Xe=!!S.specularColorMap,bt=!!S.specularIntensityMap,D=Me&&!!S.transmissionMap,he=Me&&!!S.thicknessMap,q=!!S.gradientMap,$=!!S.alphaMap,pe=S.alphaTest>0,fe=!!S.alphaHash,Ge=!!S.extensions,Dt=Ss;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Dt=n.toneMapping);let hn={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:K,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ie,batchingColor:ie&&F._colorsTexture!==null,instancing:Se,instancingColor:Se&&F.instanceColor!==null,instancingMorph:Se&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:on,alphaToCoverage:!!S.alphaToCoverage,map:Ae,matcap:De,envMap:Be,envMapMode:Be&&ee.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:pt,bumpMap:Fe,normalMap:Ie,displacementMap:d&&ge,emissiveMap:tt,normalMapObjectSpace:Ie&&S.normalMapType===V_,normalMapTangentSpace:Ie&&S.normalMapType===Xf,metalnessMap:te,roughnessMap:A,anisotropy:b,anisotropyMap:re,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:Ye,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:J,iridescenceMap:xe,iridescenceThicknessMap:Oe,sheen:Y,sheenColorMap:ke,sheenRoughnessMap:ye,specularMap:nt,specularColorMap:Xe,specularIntensityMap:bt,transmission:Me,transmissionMap:D,thicknessMap:he,gradientMap:q,opaque:S.transparent===!1&&S.blending===yr&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:pe,alphaHash:fe,combine:S.combine,mapUv:Ae&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:pt&&_(S.lightMap.channel),bumpMapUv:Fe&&_(S.bumpMap.channel),normalMapUv:Ie&&_(S.normalMap.channel),displacementMapUv:ge&&_(S.displacementMap.channel),emissiveMapUv:tt&&_(S.emissiveMap.channel),metalnessMapUv:te&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:re&&_(S.anisotropyMap.channel),clearcoatMapUv:de&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(S.sheenRoughnessMap.channel),specularMapUv:nt&&_(S.specularMap.channel),specularColorMapUv:Xe&&_(S.specularColorMap.channel),specularIntensityMapUv:bt&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:he&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ie||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(Ae||$),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Ae&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return hn.vertexUv1s=l.has(1),hn.vertexUv2s=l.has(2),hn.vertexUv3s=l.has(3),l.clear(),hn}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)M.push(E),M.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(x(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],E;if(M){let G=Ji[M];E=ex.clone(G.uniforms)}else E=S.uniforms;return E}function C(S,M){let E;for(let G=0,F=h.length;G<F;G++){let W=h[G];if(W.cacheKey===M){E=W,++E.usedTimes;break}}return E===void 0&&(E=new ew(n,M,S,r),h.push(E)),E}function R(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:P}}function iw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||sw),i.length>1&&i.sort(d||Sx),s.length>1&&s.sort(d||Sx)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function rw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wx,n.set(i,[o])):s>=r.length?(o=new wx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ow(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function aw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cw=0;function lw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hw(n){let e=new ow,t=aw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ne,o=new Ne;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,v=0,y=0,C=0,R=0,T=0;l.sort(lw);for(let S=0,M=l.length;S<M;S++){let E=l[S],G=E.color,F=E.intensity,W=E.distance,j=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=G.r*F,u+=G.g*F,d+=G.b*F;else if(E.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(E.sh.coefficients[H],F);T++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ee=E.shadow,X=t.get(E);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=E.shadow.matrix,x++}i.directional[f]=H,f++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(G).multiplyScalar(F),H.distance=W,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,i.spot[_]=H;let ee=E.shadow;if(E.map&&(i.spotLightMap[C]=E.map,C++,ee.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[_]=ee.matrix,E.castShadow){let X=t.get(E);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=j,y++}_++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(G).multiplyScalar(F),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=H,p++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let ee=E.shadow,X=t.get(E);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=E.shadow.matrix,v++}i.point[g]=H,g++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(F),H.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[m]=H,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=T,i.version=cw++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let v=l[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function Tx(n){let e=new hw(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function uw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tx(n),e.set(s,[a])):r>=o.length?(a=new Tx(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fw=`uniform sampler2D shadow_pass;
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
}`;function pw(n,e,t){let i=new Js,s=new Qe,r=new Qe,o=new at,a=new Jl({depthPacking:z_}),c=new $l,l={},h=t.maxTextureSize,u={[Ei]:cn,[cn]:Ei,[ln]:ln},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:dw,fragmentShader:fw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let m=this.type;this.render=function(R,T,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),G=n.state;G.setBlending(bs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let F=m!==Zi&&this.type===Zi,W=m===Zi&&this.type!==Zi;for(let j=0,H=R.length;j<H;j++){let ee=R[j],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();if(s.multiply(ae),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,X.mapSize.y=r.y)),X.map===null||F===!0||W===!0){let Te=this.type!==Zi?{minFilter:rn,magFilter:rn}:{};X.map!==null&&X.map.dispose(),X.map=new Wi(s.x,s.y,Te),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let le=X.getViewportCount();for(let Te=0;Te<le;Te++){let We=X.getViewport(Te);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),G.viewport(o),X.updateMatrices(ee,Te),i=X.getFrustum(),y(T,P,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Zi&&x(X,P),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,M,E)};function x(R,T){let P=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Wi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(T,null,P,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(T,null,P,f,_,null)}function v(R,T,P,S){let M=null,E=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)M=E;else if(M=P.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let G=M.uuid,F=T.uuid,W=l[G];W===void 0&&(W={},l[G]=W);let j=W[F];j===void 0&&(j=M.clone(),W[F]=j,T.addEventListener("dispose",C)),M=j}if(M.visible=T.visible,M.wireframe=T.wireframe,S===Zi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=P}return M}function y(R,T,P,S,M){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Zi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);let F=e.update(R),W=R.material;if(Array.isArray(W)){let j=F.groups;for(let H=0,ee=j.length;H<ee;H++){let X=j[H],ae=W[X.materialIndex];if(ae&&ae.visible){let le=v(R,ae,S,M);R.onBeforeShadow(n,R,T,P,F,le,X),n.renderBufferDirect(P,null,F,le,R,X),R.onAfterShadow(n,R,T,P,F,le,X)}}}else if(W.visible){let j=v(R,W,S,M);R.onBeforeShadow(n,R,T,P,F,j,null),n.renderBufferDirect(P,null,F,j,R,null),R.onAfterShadow(n,R,T,P,F,j,null)}}let G=R.children;for(let F=0,W=G.length;F<W;F++)y(G[F],T,P,S,M)}function C(R){R.target.removeEventListener("dispose",C);for(let P in l){let S=l[P],M=R.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var mw={[oh]:ah,[ch]:uh,[lh]:dh,[vr]:hh,[ah]:oh,[uh]:ch,[dh]:lh,[hh]:vr};function gw(n,e){function t(){let D=!1,he=new at,q=null,$=new at(0,0,0,0);return{setMask:function(pe){q!==pe&&!D&&(n.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,Ge,Dt,hn){hn===!0&&(pe*=Dt,fe*=Dt,Ge*=Dt),he.set(pe,fe,Ge,Dt),$.equals(he)===!1&&(n.clearColor(pe,fe,Ge,Dt),$.copy(he))},reset:function(){D=!1,q=null,$.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,q=null,$=null,pe=null;return{setReversed:function(fe){if(he!==fe){let Ge=e.get("EXT_clip_control");he?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let Dt=pe;pe=null,this.setClear(Dt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?k(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(fe){q!==fe&&!D&&(n.depthMask(fe),q=fe)},setFunc:function(fe){if(he&&(fe=mw[fe]),$!==fe){switch(fe){case oh:n.depthFunc(n.NEVER);break;case ah:n.depthFunc(n.ALWAYS);break;case ch:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case hh:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(he&&(fe=1-fe),n.clearDepth(fe),pe=fe)},reset:function(){D=!1,q=null,$=null,pe=null,he=!1}}}function s(){let D=!1,he=null,q=null,$=null,pe=null,fe=null,Ge=null,Dt=null,hn=null;return{setTest:function(mt){D||(mt?k(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(mt){he!==mt&&!D&&(n.stencilMask(mt),he=mt)},setFunc:function(mt,pi,$i){(q!==mt||$!==pi||pe!==$i)&&(n.stencilFunc(mt,pi,$i),q=mt,$=pi,pe=$i)},setOp:function(mt,pi,$i){(fe!==mt||Ge!==pi||Dt!==$i)&&(n.stencilOp(mt,pi,$i),fe=mt,Ge=pi,Dt=$i)},setLocked:function(mt){D=mt},setClear:function(mt){hn!==mt&&(n.clearStencil(mt),hn=mt)},reset:function(){D=!1,he=null,q=null,$=null,pe=null,fe=null,Ge=null,Dt=null,hn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,x=null,v=null,y=null,C=null,R=null,T=new Ue(0,0,0),P=0,S=!1,M=null,E=null,G=null,F=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ee>=2);let ae=null,le={},Te=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),lt=new at().fromArray(Te),K=new at().fromArray(We);function se(D,he,q,$){let pe=new Uint8Array(4),fe=n.createTexture();n.bindTexture(D,fe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<q;Ge++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(he+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return fe}let B={};B[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(vr),Fe(!1),Ie(Cf),k(n.CULL_FACE),I(bs);function k(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function oe(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Se(D,he){return u[D]!==he?(n.bindFramebuffer(D,he),u[D]=he,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function ie(D,he){let q=f,$=!1;if(D){q=d.get(he),q===void 0&&(q=[],d.set(he,q));let pe=D.textures;if(q.length!==pe.length||q[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ge=pe.length;fe<Ge;fe++)q[fe]=n.COLOR_ATTACHMENT0+fe;q.length=pe.length,$=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,$=!0);$&&n.drawBuffers(q)}function Ae(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let De={[Zs]:n.FUNC_ADD,[u_]:n.FUNC_SUBTRACT,[d_]:n.FUNC_REVERSE_SUBTRACT};De[f_]=n.MIN,De[p_]=n.MAX;let Be={[m_]:n.ZERO,[g_]:n.ONE,[__]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[S_]:n.SRC_ALPHA_SATURATE,[M_]:n.DST_COLOR,[y_]:n.DST_ALPHA,[x_]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[b_]:n.ONE_MINUS_DST_COLOR,[v_]:n.ONE_MINUS_DST_ALPHA,[w_]:n.CONSTANT_COLOR,[T_]:n.ONE_MINUS_CONSTANT_COLOR,[A_]:n.CONSTANT_ALPHA,[E_]:n.ONE_MINUS_CONSTANT_ALPHA};function I(D,he,q,$,pe,fe,Ge,Dt,hn,mt){if(D===bs){_===!0&&(oe(n.BLEND),_=!1);return}if(_===!1&&(k(n.BLEND),_=!0),D!==h_){if(D!==p||mt!==S){if((m!==Zs||y!==Zs)&&(n.blendEquation(n.FUNC_ADD),m=Zs,y=Zs),mt)switch(D){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,v=null,C=null,R=null,T.set(0,0,0),P=0,p=D,S=mt}return}pe=pe||he,fe=fe||q,Ge=Ge||$,(he!==m||pe!==y)&&(n.blendEquationSeparate(De[he],De[pe]),m=he,y=pe),(q!==x||$!==v||fe!==C||Ge!==R)&&(n.blendFuncSeparate(Be[q],Be[$],Be[fe],Be[Ge]),x=q,v=$,C=fe,R=Ge),(Dt.equals(T)===!1||hn!==P)&&(n.blendColor(Dt.r,Dt.g,Dt.b,hn),T.copy(Dt),P=hn),p=D,S=!1}function pt(D,he){D.side===ln?oe(n.CULL_FACE):k(n.CULL_FACE);let q=D.side===cn;he&&(q=!q),Fe(q),D.blending===yr&&D.transparent===!1?I(bs):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let $=D.stencilWrite;a.setTest($),$&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),tt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Ie(D){D!==a_?(k(n.CULL_FACE),D!==E&&(D===Cf?n.cullFace(n.BACK):D===c_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),E=D}function ge(D){D!==G&&(H&&n.lineWidth(D),G=D)}function tt(D,he,q){D?(k(n.POLYGON_OFFSET_FILL),(F!==he||W!==q)&&(n.polygonOffset(he,q),F=he,W=q)):oe(n.POLYGON_OFFSET_FILL)}function te(D){D?k(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+j-1),ae!==D&&(n.activeTexture(D),ae=D)}function b(D,he,q){q===void 0&&(ae===null?q=n.TEXTURE0+j-1:q=ae);let $=le[q];$===void 0&&($={type:void 0,texture:void 0},le[q]=$),($.type!==D||$.texture!==he)&&(ae!==q&&(n.activeTexture(q),ae=q),n.bindTexture(D,he||B[D]),$.type=D,$.texture=he)}function O(){let D=le[ae];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ye(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(D){lt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),lt.copy(D))}function ye(D){K.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function nt(D,he){let q=l.get(he);q===void 0&&(q=new WeakMap,l.set(he,q));let $=q.get(D);$===void 0&&($=n.getUniformBlockIndex(he,D.name),q.set(D,$))}function Xe(D,he){let $=l.get(he).get(D);c.get(he)!==$&&(n.uniformBlockBinding(he,$,D.__bindingPointIndex),c.set(he,$))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ae=null,le={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,x=null,v=null,y=null,C=null,R=null,T=new Ue(0,0,0),P=0,S=!1,M=null,E=null,G=null,F=null,W=null,lt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:oe,bindFramebuffer:Se,drawBuffers:ie,useProgram:Ae,setBlending:I,setMaterial:pt,setFlipSided:Fe,setCullFace:Ie,setLineWidth:ge,setPolygonOffset:tt,setScissorTest:te,activeTexture:A,bindTexture:b,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:xe,texImage3D:Oe,updateUBOMapping:nt,uniformBlockBinding:Xe,texStorage2D:Ye,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:Me,compressedTexSubImage2D:re,compressedTexSubImage3D:de,scissor:ke,viewport:ye,reset:bt}}function _w(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Fo("canvas")}function _(A,b,O){let Z=1,J=te(A);if((J.width>O||J.height>O)&&(Z=O/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(Z*J.width),Me=Math.floor(Z*J.height);u===void 0&&(u=g(Y,Me));let re=b?g(Y,Me):u;return re.width=Y,re.height=Me,re.getContext("2d").drawImage(A,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Me+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,b,O,Z,J=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=b;if(b===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),b===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){let Me=J?Fa:$e.getTransfer(Z);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Me===_t?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(A,b){let O;return A?b===null||b===$s||b===Nr?O=n.DEPTH24_STENCIL8:b===hi?O=n.DEPTH32F_STENCIL8:b===Ko&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$s||b===Nr?O=n.DEPTH_COMPONENT24:b===hi?O=n.DEPTH_COMPONENT32F:b===Ko&&(O=n.DEPTH_COMPONENT16),O}function C(A,b){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function R(A){let b=A.target;b.removeEventListener("dispose",R),P(b),b.isVideoTexture&&h.delete(b)}function T(A){let b=A.target;b.removeEventListener("dispose",T),M(b)}function P(A){let b=i.get(A);if(b.__webglInit===void 0)return;let O=A.source,Z=d.get(O);if(Z){let J=Z[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(A),Object.keys(Z).length===0&&d.delete(O)}i.remove(A)}function S(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let O=A.source,Z=d.get(O);delete Z[b.__cacheKey],o.memory.textures--}function M(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let J=0;J<b.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(b.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=A.textures;for(let Z=0,J=O.length;Z<J;Z++){let Y=i.get(O[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[Z])}i.remove(A)}let E=0;function G(){E=0}function F(){let A=E;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),E+=1,A}function W(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function j(A,b){let O=i.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,A,b);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function H(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function ee(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){K(O,A,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function X(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){se(O,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let ae={[Gi]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},le={[rn]:n.NEAREST,[mh]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},Te={[H_]:n.NEVER,[K_]:n.ALWAYS,[G_]:n.LESS,[qf]:n.LEQUAL,[W_]:n.EQUAL,[Y_]:n.GEQUAL,[X_]:n.GREATER,[q_]:n.NOTEQUAL};function We(A,b){if(b.type===hi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===Yo||b.magFilter===Ur||b.magFilter===Ri||b.minFilter===wn||b.minFilter===Yo||b.minFilter===Ur||b.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ae[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ae[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ae[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,le[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Ur&&b.minFilter!==Ri||b.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function lt(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let Z=b.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let Y=W(b);if(Y!==A.__cacheKey){J[Y]===void 0&&(J[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[Y].usedTimes++;let Me=J[A.__cacheKey];Me!==void 0&&(J[A.__cacheKey].usedTimes--,Me.usedTimes===0&&S(b)),A.__cacheKey=Y,A.__webglTexture=J[Y].texture}return O}function K(A,b,O){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);let J=lt(A,b),Y=b.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+O);let Me=i.get(Y);if(Y.version!==Me.__version||J===!0){t.activeTexture(n.TEXTURE0+O);let re=$e.getPrimaries($e.workingColorSpace),de=b.colorSpace===ws?null:$e.getPrimaries(b.colorSpace),Ye=b.colorSpace===ws||re===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Q=_(b.image,!1,s.maxTextureSize);Q=tt(b,Q);let xe=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),ke=v(b.internalFormat,xe,Oe,b.colorSpace,b.isVideoTexture);We(Z,b);let ye,nt=b.mipmaps,Xe=b.isVideoTexture!==!0,bt=Me.__version===void 0||J===!0,D=Y.dataReady,he=C(b,Q);if(b.isDepthTexture)ke=y(b.format===Mr,b.type),bt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,ke,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ke,Q.width,Q.height,0,xe,Oe,null));else if(b.isDataTexture)if(nt.length>0){Xe&&bt&&t.texStorage2D(n.TEXTURE_2D,he,ke,nt[0].width,nt[0].height);for(let q=0,$=nt.length;q<$;q++)ye=nt[q],Xe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,Oe,ye.data):t.texImage2D(n.TEXTURE_2D,q,ke,ye.width,ye.height,0,xe,Oe,ye.data);b.generateMipmaps=!1}else Xe?(bt&&t.texStorage2D(n.TEXTURE_2D,he,ke,Q.width,Q.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,xe,Oe,Q.data)):t.texImage2D(n.TEXTURE_2D,0,ke,Q.width,Q.height,0,xe,Oe,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xe&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ke,nt[0].width,nt[0].height,Q.depth);for(let q=0,$=nt.length;q<$;q++)if(ye=nt[q],b.format!==Jn)if(xe!==null)if(Xe){if(D)if(b.layerUpdates.size>0){let pe=Qf(ye.width,ye.height,b.format,b.type);for(let fe of b.layerUpdates){let Ge=ye.data.subarray(fe*pe/ye.data.BYTES_PER_ELEMENT,(fe+1)*pe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,fe,ye.width,ye.height,1,xe,Ge)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,Q.depth,xe,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,ke,ye.width,ye.height,Q.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,Q.depth,xe,Oe,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,ke,ye.width,ye.height,Q.depth,0,xe,Oe,ye.data)}else{Xe&&bt&&t.texStorage2D(n.TEXTURE_2D,he,ke,nt[0].width,nt[0].height);for(let q=0,$=nt.length;q<$;q++)ye=nt[q],b.format!==Jn?xe!==null?Xe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,q,ke,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,Oe,ye.data):t.texImage2D(n.TEXTURE_2D,q,ke,ye.width,ye.height,0,xe,Oe,ye.data)}else if(b.isDataArrayTexture)if(Xe){if(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ke,Q.width,Q.height,Q.depth),D)if(b.layerUpdates.size>0){let q=Qf(Q.width,Q.height,b.format,b.type);for(let $ of b.layerUpdates){let pe=Q.data.subarray($*q/Q.data.BYTES_PER_ELEMENT,($+1)*q/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,xe,Oe,pe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xe,Oe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,Q.width,Q.height,Q.depth,0,xe,Oe,Q.data);else if(b.isData3DTexture)Xe?(bt&&t.texStorage3D(n.TEXTURE_3D,he,ke,Q.width,Q.height,Q.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xe,Oe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ke,Q.width,Q.height,Q.depth,0,xe,Oe,Q.data);else if(b.isFramebufferTexture){if(bt)if(Xe)t.texStorage2D(n.TEXTURE_2D,he,ke,Q.width,Q.height);else{let q=Q.width,$=Q.height;for(let pe=0;pe<he;pe++)t.texImage2D(n.TEXTURE_2D,pe,ke,q,$,0,xe,Oe,null),q>>=1,$>>=1}}else if(nt.length>0){if(Xe&&bt){let q=te(nt[0]);t.texStorage2D(n.TEXTURE_2D,he,ke,q.width,q.height)}for(let q=0,$=nt.length;q<$;q++)ye=nt[q],Xe?D&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,xe,Oe,ye):t.texImage2D(n.TEXTURE_2D,q,ke,xe,Oe,ye);b.generateMipmaps=!1}else if(Xe){if(bt){let q=te(Q);t.texStorage2D(n.TEXTURE_2D,he,ke,q.width,q.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Oe,Q)}else t.texImage2D(n.TEXTURE_2D,0,ke,xe,Oe,Q);p(b)&&m(Z),Me.__version=Y.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function se(A,b,O){if(b.image.length!==6)return;let Z=lt(A,b),J=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let Y=i.get(J);if(J.version!==Y.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);let Me=$e.getPrimaries($e.workingColorSpace),re=b.colorSpace===ws?null:$e.getPrimaries(b.colorSpace),de=b.colorSpace===ws||Me===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ye=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let $=0;$<6;$++)!Ye&&!Q?xe[$]=_(b.image[$],!0,s.maxCubemapSize):xe[$]=Q?b.image[$].image:b.image[$],xe[$]=tt(b,xe[$]);let Oe=xe[0],ke=r.convert(b.format,b.colorSpace),ye=r.convert(b.type),nt=v(b.internalFormat,ke,ye,b.colorSpace),Xe=b.isVideoTexture!==!0,bt=Y.__version===void 0||Z===!0,D=J.dataReady,he=C(b,Oe);We(n.TEXTURE_CUBE_MAP,b);let q;if(Ye){Xe&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,nt,Oe.width,Oe.height);for(let $=0;$<6;$++){q=xe[$].mipmaps;for(let pe=0;pe<q.length;pe++){let fe=q[pe];b.format!==Jn?ke!==null?Xe?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,0,0,fe.width,fe.height,ke,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,nt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,0,0,fe.width,fe.height,ke,ye,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe,nt,fe.width,fe.height,0,ke,ye,fe.data)}}}else{if(q=b.mipmaps,Xe&&bt){q.length>0&&he++;let $=te(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,nt,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xe[$].width,xe[$].height,ke,ye,xe[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,nt,xe[$].width,xe[$].height,0,ke,ye,xe[$].data);for(let pe=0;pe<q.length;pe++){let Ge=q[pe].image[$].image;Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,0,0,Ge.width,Ge.height,ke,ye,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,nt,Ge.width,Ge.height,0,ke,ye,Ge.data)}}else{Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ke,ye,xe[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,nt,ke,ye,xe[$]);for(let pe=0;pe<q.length;pe++){let fe=q[pe];Xe?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,0,0,ke,ye,fe.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,pe+1,nt,ke,ye,fe.image[$])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),Y.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function B(A,b,O,Z,J,Y){let Me=r.convert(O.format,O.colorSpace),re=r.convert(O.type),de=v(O.internalFormat,Me,re,O.colorSpace),Ye=i.get(b),Q=i.get(O);if(Q.__renderTarget=b,!Ye.__hasExternalTextures){let xe=Math.max(1,b.width>>Y),Oe=Math.max(1,b.height>>Y);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,de,xe,Oe,b.depth,0,Me,re,null):t.texImage2D(J,Y,de,xe,Oe,0,Me,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,Q.__webglTexture,0,Fe(b)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,Q.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(A,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let Z=b.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=y(b.stencilBuffer,J),Me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=Fe(b);Ie(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,Y,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,A)}else{let Z=b.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],Me=r.convert(Y.format,Y.colorSpace),re=r.convert(Y.type),de=v(Y.internalFormat,Me,re,Y.colorSpace),Ye=Fe(b);O&&Ie(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,de,b.width,b.height):Ie(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);let J=Z.__webglTexture,Y=Fe(b);if(b.depthTexture.format===xr)Ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(b.depthTexture.format===Mr)Ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Se(A){let b=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Z}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");oe(b.__webglFramebuffer,A)}else if(O){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),k(b.__webglDepthbuffer[Z],A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),k(b.__webglDepthbuffer,A,!1);else{let Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(A,b,O){let Z=i.get(A);b!==void 0&&B(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Se(A)}function Ae(A){let b=A.texture,O=i.get(A),Z=i.get(b);A.addEventListener("dispose",T);let J=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[re][de]=n.createFramebuffer()}else O.__webglFramebuffer[re]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)O.__webglFramebuffer[re]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Me)for(let re=0,de=J.length;re<de;re++){let Ye=i.get(J[re]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Ie(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){let de=J[re];O.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let Ye=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),xe=v(de.internalFormat,Ye,Q,de.colorSpace,A.isXRRenderTarget===!0),Oe=Fe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,O.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),k(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),We(n.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)B(O.__webglFramebuffer[re][de],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,de);else B(O.__webglFramebuffer[re],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);p(b)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let re=0,de=J.length;re<de;re++){let Ye=J[re],Q=i.get(Ye);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),We(n.TEXTURE_2D,Ye),B(O.__webglFramebuffer,A,Ye,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,0),p(Ye)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),We(re,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)B(O.__webglFramebuffer[de],A,b,n.COLOR_ATTACHMENT0,re,de);else B(O.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,re,0);p(b)&&m(re),t.unbindTexture()}A.depthBuffer&&Se(A)}function De(A){let b=A.textures;for(let O=0,Z=b.length;O<Z;O++){let J=b[O];if(p(J)){let Y=x(A),Me=i.get(J).__webglTexture;t.bindTexture(Y,Me),m(Y),t.unbindTexture()}}}let Be=[],I=[];function pt(A){if(A.samples>0){if(Ie(A)===!1){let b=A.textures,O=A.width,Z=A.height,J=n.COLOR_BUFFER_BIT,Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(A),re=b.length>1;if(re)for(let de=0;de<b.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let de=0;de<b.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let Ye=i.get(b[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,J,n.NEAREST),c===!0&&(Be.length=0,I.length=0,Be.push(n.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(Y),I.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let de=0;de<b.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,Me.__webglColorRenderbuffer[de]);let Ye=i.get(b[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Fe(A){return Math.min(s.maxSamples,A.samples)}function Ie(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ge(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function tt(A,b){let O=A.colorSpace,Z=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==on&&O!==ws&&($e.getTransfer(O)===_t?(Z!==Jn||J!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=ie,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=B,this.useMultisampledRTT=Ie}function xw(n,e){function t(i,s=ws){let r,o=$e.getTransfer(s);if(i===ji)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nf)return n.BYTE;if(i===Ff)return n.SHORT;if(i===Ko)return n.UNSIGNED_SHORT;if(i===gh)return n.INT;if(i===$s)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Zo)return n.HALF_FLOAT;if(i===Bf)return n.ALPHA;if(i===kf)return n.RGB;if(i===Jn)return n.RGBA;if(i===zf)return n.LUMINANCE;if(i===Vf)return n.LUMINANCE_ALPHA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===yh)return n.RED;if(i===vh)return n.RED_INTEGER;if(i===Hf)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===bh)return n.RGBA_INTEGER;if(i===oc||i===ac||i===cc||i===lc)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===wh||i===Th||i===Ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Rh||i===Ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eh||i===Rh)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ch)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Vh||i===Hh||i===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===Wh||i===Xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gf||i===qh||i===Yh||i===Kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vw=`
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

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:yw,fragmentShader:vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fp=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new dp,p=t.getContextAttributes(),m=null,x=null,v=[],y=[],C=new Qe,R=null,T=new Yt;T.viewport=new at;let P=new Yt;P.viewport=new at;let S=[T,P],M=new rh,E=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=v[K];return se===void 0&&(se=new ko,v[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=v[K];return se===void 0&&(se=new ko,v[K]=se),se.getGripSpace()},this.getHand=function(K){let se=v[K];return se===void 0&&(se=new ko,v[K]=se),se.getHandSpace()};function F(K){let se=y.indexOf(K.inputSource);if(se===-1)return;let B=v[se];B!==void 0&&(B.update(K.inputSource,K.frame,l||o),B.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let K=0;K<v.length;K++){let se=y[K];se!==null&&(y[K]=null,v[K].disconnect(se))}E=null,G=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,x=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,k=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=p.stencil?Mr:xr,k=p.stencil?Nr:$s);let Se={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Wi(d.textureWidth,d.textureHeight,{format:Jn,type:ji,depthTexture:new ja(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Wi(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(K){for(let se=0;se<K.removed.length;se++){let B=K.removed[se],k=y.indexOf(B);k>=0&&(y[k]=null,v[k].disconnect(B))}for(let se=0;se<K.added.length;se++){let B=K.added[se],k=y.indexOf(B);if(k===-1){for(let Se=0;Se<v.length;Se++)if(Se>=y.length){y.push(B),k=Se;break}else if(y[Se]===null){y[Se]=B,k=Se;break}if(k===-1)break}let oe=v[k];oe&&oe.connect(B)}}let H=new L,ee=new L;function X(K,se,B){H.setFromMatrixPosition(se.matrixWorld),ee.setFromMatrixPosition(B.matrixWorld);let k=H.distanceTo(ee),oe=se.projectionMatrix.elements,Se=B.projectionMatrix.elements,ie=oe[14]/(oe[10]-1),Ae=oe[14]/(oe[10]+1),De=(oe[9]+1)/oe[5],Be=(oe[9]-1)/oe[5],I=(oe[8]-1)/oe[0],pt=(Se[8]+1)/Se[0],Fe=ie*I,Ie=ie*pt,ge=k/(-I+pt),tt=ge*-I;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(tt),K.translateZ(ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),oe[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let te=ie+ge,A=Ae+ge,b=Fe-tt,O=Ie+(k-tt),Z=De*Ae/A*te,J=Be*Ae/A*te;K.projectionMatrix.makePerspective(b,O,Z,J,te,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ae(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,B=K.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(B=_.depthFar)),M.near=P.near=T.near=se,M.far=P.far=T.far=B,(E!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,G=M.far),T.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;let k=K.parent,oe=M.cameras;ae(M,k);for(let Se=0;Se<oe.length;Se++)ae(oe[Se],k);oe.length===2?X(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),le(K,M,k)};function le(K,se,B){B===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(B.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=wr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Te=null;function We(K,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let B=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let k=!1;B.length!==M.cameras.length&&(M.cameras.length=0,k=!0);for(let ie=0;ie<B.length;ie++){let Ae=B[ie],De=null;if(f!==null)De=f.getViewport(Ae);else{let I=u.getViewSubImage(d,Ae);De=I.viewport,ie===0&&(e.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(x))}let Be=S[ie];Be===void 0&&(Be=new Yt,Be.layers.enable(ie),Be.viewport=new at,S[ie]=Be),Be.matrix.fromArray(Ae.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ae.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(De.x,De.y,De.width,De.height),ie===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),k===!0&&M.cameras.push(Be)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let ie=u.getDepthInformation(B[0]);ie&&ie.isValid&&ie.texture&&_.init(e,ie,s.renderState)}}for(let B=0;B<v.length;B++){let k=y[B],oe=v[B];k!==null&&oe!==void 0&&oe.update(k,se,l||o)}Te&&Te(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let lt=new Ax;lt.setAnimationLoop(We),this.setAnimationLoop=function(K){Te=K},this.dispose=function(){}}},kr=new Zn,Mw=new Ne;function bw(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,jf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,y=x.envMapRotation;v&&(p.envMap.value=v,kr.copy(y),kr.x*=-1,kr.y*=-1,kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),p.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(kr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let y=v.program;i.uniformBlockBinding(x,y)}function l(x,v){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));let C=v.program;i.updateUBOMapping(x,C);let R=e.render.frame;r[x.id]!==R&&(d(x),r[x.id]=R)}function h(x){let v=u();x.__bindingPointIndex=v;let y=n.createBuffer(),C=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],y=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,T=y.length;R<T;R++){let P=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,M=P.length;S<M;S++){let E=P[S];if(f(E,R,S,C)===!0){let G=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],W=0;for(let j=0;j<F.length;j++){let H=F[j],ee=_(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,G+W,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,W),W+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,v,y,C){let R=x.value,T=v+"_"+y;if(C[T]===void 0)return typeof R=="number"||typeof R=="boolean"?C[T]=R:C[T]=R.clone(),!0;{let P=C[T];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return C[T]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(x){let v=x.uniforms,y=0,C=16;for(let T=0,P=v.length;T<P;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,E=S.length;M<E;M++){let G=S[M],F=Array.isArray(G.value)?G.value:[G.value];for(let W=0,j=F.length;W<j;W++){let H=F[W],ee=_(H),X=y%C,ae=X%ee.boundary,le=X+ae;y+=ae,le!==0&&C-le<ee.storage&&(y+=C-le),G.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ee.storage}}}let R=y%C;return R>0&&(y+=C-R),x.__size=y,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Qh=class{constructor(e={}){let{canvas:t=Z_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Ss,this.toneMappingExposure=1;let y=this,C=!1,R=0,T=0,P=null,S=-1,M=null,E=new at,G=new at,F=null,W=new Ue(0),j=0,H=t.width,ee=t.height,X=1,ae=null,le=null,Te=new at(0,0,H,ee),We=new at(0,0,H,ee),lt=!1,K=new Js,se=!1,B=!1;this.transmissionResolutionScale=1;let k=new Ne,oe=new Ne,Se=new L,ie=new at,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Be(){return P===null?X:1}let I=i;function pt(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){let U="webgl2";if(I=pt(U,w),I===null)throw pt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Fe,Ie,ge,tt,te,A,b,O,Z,J,Y,Me,re,de,Ye,Q,xe,Oe,ke,ye,nt,Xe,bt,D;function he(){Fe=new V3(I),Fe.init(),Xe=new xw(I,Fe),Ie=new U3(I,Fe,e,Xe),ge=new gw(I,Fe),Ie.reverseDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),tt=new W3(I),te=new iw,A=new _w(I,Fe,ge,te,Ie,Xe,tt),b=new F3(y),O=new z3(y),Z=new j2(I),bt=new L3(I,Z),J=new H3(I,Z,tt,bt),Y=new q3(I,J,Z,tt),ke=new X3(I,Ie,A),Q=new N3(te),Me=new nw(y,b,O,Fe,Ie,bt,Q),re=new bw(y,te),de=new rw,Ye=new uw(Fe),Oe=new P3(y,b,O,ge,Y,f,c),xe=new pw(y,Y,Ie),D=new Sw(I,tt,Ie,ge),ye=new D3(I,Fe,tt),nt=new G3(I,Fe,tt),tt.programs=Me.programs,y.capabilities=Ie,y.extensions=Fe,y.properties=te,y.renderLists=de,y.shadowMap=xe,y.state=ge,y.info=tt}he();let q=new fp(y,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(H,ee,!1))},this.getSize=function(w){return w.set(H,ee)},this.setSize=function(w,U,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,ee=U,t.width=Math.floor(w*X),t.height=Math.floor(U*X),z===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(H*X,ee*X).floor()},this.setDrawingBufferSize=function(w,U,z){H=w,ee=U,X=z,t.width=Math.floor(w*z),t.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,U,z,V){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,U,z,V),ge.viewport(E.copy(Te).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,U,z,V){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,U,z,V),ge.scissor(G.copy(We).multiplyScalar(X).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){ge.setScissorTest(lt=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,z=!0){let V=0;if(w){let N=!1;if(P!==null){let ne=P.texture.format;N=ne===bh||ne===Mh||ne===vh}if(N){let ne=P.texture.type,ue=ne===ji||ne===$s||ne===Ko||ne===Nr||ne===_h||ne===xh,_e=Oe.getClearColor(),ve=Oe.getClearAlpha(),ze=_e.r,Ve=_e.g,Pe=_e.b;ue?(g[0]=ze,g[1]=Ve,g[2]=Pe,g[3]=ve,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ze,_[1]=Ve,_[2]=Pe,_[3]=ve,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Oe.dispose(),de.dispose(),Ye.dispose(),te.dispose(),b.dispose(),O.dispose(),Y.dispose(),bt.dispose(),D.dispose(),Me.dispose(),q.dispose(),q.removeEventListener("sessionstart",rm),q.removeEventListener("sessionend",om),ir.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=tt.autoReset,U=xe.enabled,z=xe.autoUpdate,V=xe.needsUpdate,N=xe.type;he(),tt.autoReset=w,xe.enabled=U,xe.autoUpdate=z,xe.needsUpdate=V,xe.type=N}function fe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){let U=w.target;U.removeEventListener("dispose",Ge),Dt(U)}function Dt(w){hn(w),te.remove(w)}function hn(w){let U=te.get(w).programs;U!==void 0&&(U.forEach(function(z){Me.releaseProgram(z)}),w.isShaderMaterial&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,V,N,ne){U===null&&(U=Ae);let ue=N.isMesh&&N.matrixWorld.determinant()<0,_e=py(w,U,z,V,N);ge.setMaterial(V,ue);let ve=z.index,ze=1;if(V.wireframe===!0){if(ve=J.getWireframeAttribute(z),ve===void 0)return;ze=2}let Ve=z.drawRange,Pe=z.attributes.position,it=Ve.start*ze,ht=(Ve.start+Ve.count)*ze;ne!==null&&(it=Math.max(it,ne.start*ze),ht=Math.min(ht,(ne.start+ne.count)*ze)),ve!==null?(it=Math.max(it,0),ht=Math.min(ht,ve.count)):Pe!=null&&(it=Math.max(it,0),ht=Math.min(ht,Pe.count));let Ht=ht-it;if(Ht<0||Ht===1/0)return;bt.setup(N,V,_e,z,ve);let Ut,rt=ye;if(ve!==null&&(Ut=Z.get(ve),rt=nt,rt.setIndex(Ut)),N.isMesh)V.wireframe===!0?(ge.setLineWidth(V.wireframeLinewidth*Be()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(N.isLine){let Le=V.linewidth;Le===void 0&&(Le=1),ge.setLineWidth(Le*Be()),N.isLineSegments?rt.setMode(I.LINES):N.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else N.isPoints?rt.setMode(I.POINTS):N.isSprite&&rt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Le=N._multiDrawStarts,sn=N._multiDrawCounts,ut=N._multiDrawCount,mi=ve?Z.get(ve).bytesPerElement:1,Wr=te.get(V).currentProgram.getUniforms();for(let Bn=0;Bn<ut;Bn++)Wr.setValue(I,"_gl_DrawID",Bn),rt.render(Le[Bn]/mi,sn[Bn])}else if(N.isInstancedMesh)rt.renderInstances(it,Ht,N.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,sn=Math.min(z.instanceCount,Le);rt.renderInstances(it,Ht,sn)}else rt.render(it,Ht)};function mt(w,U,z){w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,yc(w,U,z),w.side=Ei,w.needsUpdate=!0,yc(w,U,z),w.side=ln):yc(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),m=Ye.get(z),m.init(U),v.push(m),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==z&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ne=N.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let _e=ne[ue];mt(_e,z,N),V.add(_e)}else mt(ne,z,N),V.add(ne)}),m=v.pop(),V},this.compileAsync=function(w,U,z=null){let V=this.compile(w,U,z);return new Promise(N=>{function ne(){if(V.forEach(function(ue){te.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){N(w);return}setTimeout(ne,10)}Fe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let pi=null;function $i(w){pi&&pi(w)}function rm(){ir.stop()}function om(){ir.start()}let ir=new Ax;ir.setAnimationLoop($i),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(w){pi=w,q.setAnimationLoop(w),w===null?ir.stop():ir.start()},q.addEventListener("sessionstart",rm),q.addEventListener("sessionend",om),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,P),m=Ye.get(w,v.length),m.init(U),v.push(m),oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(oe),B=this.localClippingEnabled,se=Q.init(this.clippingPlanes,B),p=de.get(w,x.length),p.init(),x.push(p),q.enabled===!0&&q.isPresenting===!0){let ne=y.xr.getDepthSensingMesh();ne!==null&&hu(ne,U,-1/0,y.sortObjects)}hu(w,U,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ae,le),De=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,De&&Oe.addToRenderList(p,w),this.info.render.frame++,se===!0&&Q.beginShadows();let z=m.state.shadowsArray;xe.render(z,w,U),se===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=p.opaque,N=p.transmissive;if(m.setupLights(),U.isArrayCamera){let ne=U.cameras;if(N.length>0)for(let ue=0,_e=ne.length;ue<_e;ue++){let ve=ne[ue];cm(V,N,w,ve)}De&&Oe.render(w);for(let ue=0,_e=ne.length;ue<_e;ue++){let ve=ne[ue];am(p,w,ve,ve.viewport)}}else N.length>0&&cm(V,N,w,U),De&&Oe.render(w),am(p,w,U);P!==null&&T===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,U),bt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],se===!0&&Q.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function hu(w,U,z,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){V&&ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);let ue=Y.update(w),_e=w.material;_e.visible&&p.push(w,ue,_e,z,ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let ue=Y.update(w),_e=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ie.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ie.copy(ue.boundingSphere.center)),ie.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(_e)){let ve=ue.groups;for(let ze=0,Ve=ve.length;ze<Ve;ze++){let Pe=ve[ze],it=_e[Pe.materialIndex];it&&it.visible&&p.push(w,ue,it,z,ie.z,Pe)}}else _e.visible&&p.push(w,ue,_e,z,ie.z,null)}}let ne=w.children;for(let ue=0,_e=ne.length;ue<_e;ue++)hu(ne[ue],U,z,V)}function am(w,U,z,V){let N=w.opaque,ne=w.transmissive,ue=w.transparent;m.setupLightsView(z),se===!0&&Q.setGlobalState(y.clippingPlanes,z),V&&ge.viewport(E.copy(V)),N.length>0&&xc(N,U,z),ne.length>0&&xc(ne,U,z),ue.length>0&&xc(ue,U,z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function cm(w,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Wi(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Zo:ji,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let ne=m.state.transmissionRenderTarget[V.id],ue=V.viewport||E;ne.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let _e=y.getRenderTarget();y.setRenderTarget(ne),y.getClearColor(W),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),De&&Oe.render(z);let ve=y.toneMapping;y.toneMapping=Ss;let ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),se===!0&&Q.setGlobalState(y.clippingPlanes,V),xc(w,z,V),A.updateMultisampleRenderTarget(ne),A.updateRenderTargetMipmap(ne),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Pe=0,it=U.length;Pe<it;Pe++){let ht=U[Pe],Ht=ht.object,Ut=ht.geometry,rt=ht.material,Le=ht.group;if(rt.side===ln&&Ht.layers.test(V.layers)){let sn=rt.side;rt.side=cn,rt.needsUpdate=!0,lm(Ht,z,V,Ut,rt,Le),rt.side=sn,rt.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(ne),A.updateRenderTargetMipmap(ne))}y.setRenderTarget(_e),y.setClearColor(W,j),ze!==void 0&&(V.viewport=ze),y.toneMapping=ve}function xc(w,U,z){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ne=w.length;N<ne;N++){let ue=w[N],_e=ue.object,ve=ue.geometry,ze=V===null?ue.material:V,Ve=ue.group;_e.layers.test(z.layers)&&lm(_e,U,z,ve,ze,Ve)}}function lm(w,U,z,V,N,ne){w.onBeforeRender(y,U,z,V,N,ne),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,z,V,w,ne),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,y.renderBufferDirect(z,U,V,N,w,ne),N.side=Ei,N.needsUpdate=!0,y.renderBufferDirect(z,U,V,N,w,ne),N.side=ln):y.renderBufferDirect(z,U,V,N,w,ne),w.onAfterRender(y,U,z,V,N,ne)}function yc(w,U,z){U.isScene!==!0&&(U=Ae);let V=te.get(w),N=m.state.lights,ne=m.state.shadowsArray,ue=N.state.version,_e=Me.getParameters(w,N.state,ne,U,z),ve=Me.getProgramCacheKey(_e),ze=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?O:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Ge),ze=new Map,V.programs=ze);let Ve=ze.get(ve);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===ue)return um(w,_e),Ve}else _e.uniforms=Me.getUniforms(w),w.onBeforeCompile(_e,y),Ve=Me.acquireProgram(_e,ve),ze.set(ve,Ve),V.uniforms=_e.uniforms;let Pe=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=Q.uniform),um(w,_e),V.needsLights=gy(w),V.lightsStateVersion=ue,V.needsLights&&(Pe.ambientLightColor.value=N.state.ambient,Pe.lightProbe.value=N.state.probe,Pe.directionalLights.value=N.state.directional,Pe.directionalLightShadows.value=N.state.directionalShadow,Pe.spotLights.value=N.state.spot,Pe.spotLightShadows.value=N.state.spotShadow,Pe.rectAreaLights.value=N.state.rectArea,Pe.ltc_1.value=N.state.rectAreaLTC1,Pe.ltc_2.value=N.state.rectAreaLTC2,Pe.pointLights.value=N.state.point,Pe.pointLightShadows.value=N.state.pointShadow,Pe.hemisphereLights.value=N.state.hemi,Pe.directionalShadowMap.value=N.state.directionalShadowMap,Pe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pe.spotShadowMap.value=N.state.spotShadowMap,Pe.spotLightMatrix.value=N.state.spotLightMatrix,Pe.spotLightMap.value=N.state.spotLightMap,Pe.pointShadowMap.value=N.state.pointShadowMap,Pe.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function hm(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Qo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function um(w,U){let z=te.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function py(w,U,z,V,N){U.isScene!==!0&&(U=Ae),A.resetTextureUnits();let ne=U.fog,ue=V.isMeshStandardMaterial?U.environment:null,_e=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:on,ve=(V.isMeshStandardMaterial?O:b).get(V.envMap||ue),ze=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!z.morphAttributes.position,it=!!z.morphAttributes.normal,ht=!!z.morphAttributes.color,Ht=Ss;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=y.toneMapping);let Ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=Ut!==void 0?Ut.length:0,Le=te.get(V),sn=m.state.lights;if(se===!0&&(B===!0||w!==M)){let gn=w===M&&V.id===S;Q.setState(V,w,gn)}let ut=!1;V.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==sn.state.version||Le.outputColorSpace!==_e||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==ve||V.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Q.numPlanes||Le.numIntersection!==Q.numIntersection)||Le.vertexAlphas!==ze||Le.vertexTangents!==Ve||Le.morphTargets!==Pe||Le.morphNormals!==it||Le.morphColors!==ht||Le.toneMapping!==Ht||Le.morphTargetsCount!==rt)&&(ut=!0):(ut=!0,Le.__version=V.version);let mi=Le.currentProgram;ut===!0&&(mi=yc(V,U,N));let Wr=!1,Bn=!1,sa=!1,At=mi.getUniforms(),Qn=Le.uniforms;if(ge.useProgram(mi.program)&&(Wr=!0,Bn=!0,sa=!0),V.id!==S&&(S=V.id,Bn=!0),Wr||M!==w){ge.buffers.depth.getReversed()?(k.copy(w.projectionMatrix),J_(k),$_(k),At.setValue(I,"projectionMatrix",k)):At.setValue(I,"projectionMatrix",w.projectionMatrix),At.setValue(I,"viewMatrix",w.matrixWorldInverse);let Rn=At.map.cameraPosition;Rn!==void 0&&Rn.setValue(I,Se.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&At.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Bn=!0,sa=!0)}if(N.isSkinnedMesh){At.setOptional(I,N,"bindMatrix"),At.setOptional(I,N,"bindMatrixInverse");let gn=N.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),At.setValue(I,"boneTexture",gn.boneTexture,A))}N.isBatchedMesh&&(At.setOptional(I,N,"batchingTexture"),At.setValue(I,"batchingTexture",N._matricesTexture,A),At.setOptional(I,N,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",N._indirectTexture,A),At.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",N._colorsTexture,A));let ei=z.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&ke.update(N,z,mi),(Bn||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,At.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Qn.envMap.value=ve,Qn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Qn.envMapIntensity.value=U.environmentIntensity),Bn&&(At.setValue(I,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&my(Qn,sa),ne&&V.fog===!0&&re.refreshFogUniforms(Qn,ne),re.refreshMaterialUniforms(Qn,V,X,ee,m.state.transmissionRenderTarget[w.id]),Qo.upload(I,hm(Le),Qn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qo.upload(I,hm(Le),Qn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&At.setValue(I,"center",N.center),At.setValue(I,"modelViewMatrix",N.modelViewMatrix),At.setValue(I,"normalMatrix",N.normalMatrix),At.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let gn=V.uniformsGroups;for(let Rn=0,uu=gn.length;Rn<uu;Rn++){let sr=gn[Rn];D.update(sr,mi),D.bind(sr,mi)}}return mi}function my(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function gy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,U,z){te.get(w.texture).__webglTexture=U,te.get(w.depthTexture).__webglTexture=z;let V=te.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let z=te.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let _y=I.createFramebuffer();this.setRenderTarget=function(w,U=0,z=0){P=w,R=U,T=z;let V=!0,N=null,ne=!1,ue=!1;if(w){let ve=te.get(w);if(ve.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(ve.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(ve.__hasExternalTextures)A.rebindTextures(w,te.get(w.texture).__webglTexture,te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pe=w.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&te.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ue=!0);let Ve=te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?N=Ve[U][z]:N=Ve[U],ne=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?N=te.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[z]:N=Ve,E.copy(w.viewport),G.copy(w.scissor),F=w.scissorTest}else E.copy(Te).multiplyScalar(X).floor(),G.copy(We).multiplyScalar(X).floor(),F=lt;if(z!==0&&(N=_y),ge.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&ge.drawBuffers(w,N),ge.viewport(E),ge.scissor(G),ge.setScissorTest(F),ne){let ve=te.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,z)}else if(ue){let ve=te.get(w.texture),ze=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,z,ze)}else if(w!==null&&z!==0){let ve=te.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,U,z,V,N,ne,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){ge.bindFramebuffer(I.FRAMEBUFFER,_e);try{let ve=w.texture,ze=ve.format,Ve=ve.type;if(!Ie.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&z>=0&&z<=w.height-N&&I.readPixels(U,z,V,N,Xe.convert(ze),Xe.convert(Ve),ne)}finally{let ve=P!==null?te.get(P).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,V,N,ne,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){let ve=w.texture,ze=ve.format,Ve=ve.type;if(!Ie.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&z>=0&&z<=w.height-N){ge.bindFramebuffer(I.FRAMEBUFFER,_e);let Pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),I.readPixels(U,z,V,N,Xe.convert(ze),Xe.convert(Ve),0);let it=P!==null?te.get(P).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,it);let ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await j_(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Pe),I.deleteSync(ht),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,z=0){w.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-z),N=Math.floor(w.image.width*V),ne=Math.floor(w.image.height*V),ue=U!==null?U.x:0,_e=U!==null?U.y:0;A.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,ue,_e,N,ne),ge.unbindTexture()};let xy=I.createFramebuffer(),yy=I.createFramebuffer();this.copyTextureToTexture=function(w,U,z=null,V=null,N=0,ne=null){w.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],ne=arguments[3]||0,z=null),ne===null&&(N!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=N,N=0):ne=0);let ue,_e,ve,ze,Ve,Pe,it,ht,Ht,Ut=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(z!==null)ue=z.max.x-z.min.x,_e=z.max.y-z.min.y,ve=z.isBox3?z.max.z-z.min.z:1,ze=z.min.x,Ve=z.min.y,Pe=z.isBox3?z.min.z:0;else{let ei=Math.pow(2,-N);ue=Math.floor(Ut.width*ei),_e=Math.floor(Ut.height*ei),w.isDataArrayTexture?ve=Ut.depth:w.isData3DTexture?ve=Math.floor(Ut.depth*ei):ve=1,ze=0,Ve=0,Pe=0}V!==null?(it=V.x,ht=V.y,Ht=V.z):(it=0,ht=0,Ht=0);let rt=Xe.convert(U.format),Le=Xe.convert(U.type),sn;U.isData3DTexture?(A.setTexture3D(U,0),sn=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),sn=I.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),sn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let ut=I.getParameter(I.UNPACK_ROW_LENGTH),mi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Wr=I.getParameter(I.UNPACK_SKIP_PIXELS),Bn=I.getParameter(I.UNPACK_SKIP_ROWS),sa=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ut.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);let At=w.isDataArrayTexture||w.isData3DTexture,Qn=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let ei=te.get(w),gn=te.get(U),Rn=te.get(ei.__renderTarget),uu=te.get(gn.__renderTarget);ge.bindFramebuffer(I.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,uu.__webglFramebuffer);for(let sr=0;sr<ve;sr++)At&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,te.get(w).__webglTexture,N,Pe+sr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,te.get(U).__webglTexture,ne,Ht+sr)),I.blitFramebuffer(ze,Ve,ue,_e,it,ht,ue,_e,I.DEPTH_BUFFER_BIT,I.NEAREST);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||te.has(w)){let ei=te.get(w),gn=te.get(U);ge.bindFramebuffer(I.READ_FRAMEBUFFER,xy),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,yy);for(let Rn=0;Rn<ve;Rn++)At?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ei.__webglTexture,N,Pe+Rn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ei.__webglTexture,N),Qn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,ne,Ht+Rn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,ne),N!==0?I.blitFramebuffer(ze,Ve,ue,_e,it,ht,ue,_e,I.COLOR_BUFFER_BIT,I.NEAREST):Qn?I.copyTexSubImage3D(sn,ne,it,ht,Ht+Rn,ze,Ve,ue,_e):I.copyTexSubImage2D(sn,ne,it,ht,ze,Ve,ue,_e);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Qn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(sn,ne,it,ht,Ht,ue,_e,ve,rt,Le,Ut.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(sn,ne,it,ht,Ht,ue,_e,ve,rt,Ut.data):I.texSubImage3D(sn,ne,it,ht,Ht,ue,_e,ve,rt,Le,Ut):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,it,ht,ue,_e,rt,Le,Ut.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,it,ht,Ut.width,Ut.height,rt,Ut.data):I.texSubImage2D(I.TEXTURE_2D,ne,it,ht,ue,_e,rt,Le,Ut);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Wr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sa),ne===0&&U.generateMipmaps&&I.generateMipmap(sn),ge.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,V=null,N=0){return w.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,V,N)},this.initRenderTarget=function(w){te.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){R=0,T=0,P=null,ge.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var ct=(n=0,e=0,t=0)=>new L(n,e,t),Ii=(n=0,e=0,t=0)=>new Tn().setFromEuler(new Zn(n,e,t,"YXZ")),Mt=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),Ci=(n,e,t,i,s)=>ct(t,i,s).applyQuaternion(e).add(n),mn=n=>Mt(n)**2*(3-2*Mt(n)),mp=(n,e)=>new Tn().setFromUnitVectors(n,e.clone().normalize());function Px(n,e,t,i,s){let r=e.clone().sub(n),o=Mt(r.length(),Math.abs(i-s)+.01,i+s-1e-4);r.normalize(),e.copy(n).addScaledVector(r,o);let a=(i*i-s*s+o*o)/(2*o),c=t.addScaledVector(r,-t.dot(r)).normalize();return n.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(0,i*i-a*a)))}function nu(n){return{index:n,pos:ct(0,0,[.563,-.563,0][n]),yaw:[Math.PI,0,1.57][n],lead:1,guard:0,sway:0,duck:0,retreat:0,nextFoot:0,stride:0,run:0,pull:0,tilt:0,nod:0,turn:0,gaze:0,feint:0,velocity:ct(),fall:0,impact:1,fold:0,hurt:0,feet:[],arms:[],swing:null,stress:0,wear:0,cool:0,walk:0}}function ww(n,e,t){for(let a=0;a<2;a++)n.feet[a]||(n.feet[a]={point:e[a].clone(),time:1,pitch:0});let i=n.feet,s=i.findIndex(a=>a.time<1);if(s<0){let a=i.map((d,f)=>d.point.distanceTo(e[f])),c=n.retreat>.1?.083:.104;if(Math.max(...a)<=c)return;s=n.nextFoot,(a[s]<c*.54||a[1-s]>a[s]+.16)&&(s=1-s);let l=i[s],h=n.retreat>.1;l.time=0,l.from=l.point.clone(),l.duration=h?.198-.033*n.walk:.145-.025*n.walk-.022*n.run;let u=n.velocity.clone().multiplyScalar(l.duration*1.12).clampLength(0,.223+.045*n.run);l.target=e[s].clone().add(u),l.height=h?.056:.042+.014*n.walk+.084*n.run,l.direction=n.forward<0?-1:1,n.nextFoot=1-s}let r=i[s];r.time=Mt(r.time+t/r.duration);let o=Math.sin(Math.PI*r.time);r.point.lerpVectors(r.from,r.target,mn(r.time)),r.point.y+=r.height*o,r.pitch=.255*o*Math.cos(Math.PI*r.time)*r.direction,n.stride=(s===0?1:-1)*o}function gp(n,e,t=0,i={}){let s=n.index===2,r=n.swing,o=n.fall,a=Math.sin(e*3.6+n.index*2),c=n.hurt*(1-o),l=n.fold*c,h=s?0:(1-o)*(1-n.retreat)*(.012*Math.sin(7.6*e+n.index*2)+.006*Math.sin(14.1*e)),u=r?r.age/r.duration:0,d=r?.stopAt!=null?r.stopAt*mn((1-u)/(1-r.stopTime)):r?mn((u-.1)/.47)*mn((1-u)/.43):0;r&&(r.extension=d);let f=Ii(0,n.yaw),g=s?0:-.32*n.lead*(1-d)-.89*(r?.hand||0)*d,_=r?.kind==="uppercut",p=r?.kind==="overhand",m=r?.kind==="check",x=m?Math.sin(Math.PI*u)**2:0,v=n.pull*(1-d),y=_?mn(u/.22)*mn((.52-u)/.3):0,C=.34*l+n.duck*(1-d)+.46*y+(p?.38*d:0),R=n.run*(1-d)*(1-o),T=n.retreat,P=T*(1-o),S=n.walk*T,M=[1,-1].map(Se=>Ci(n.pos,f,Se*(s?.133:.175-.043*P),.078,s?.036*Se:n.lead*Se*(.2+.1*o-.068*P)-.12*o));ww(n,M,t);let E=.014*a-.032*n.walk*n.stride+n.sway*.045+.064*x*n.lead,G=Ci(n.pos,f,E,(s?.975:.913)+h+.009*a-.475*o-.029*n.walk-.04*n.hurt-.267*C+.014*S*Math.abs(n.stride)+R*(.059*Math.abs(n.stride)-.034),.042*d+.019*n.feint+.023*P-.073*v),F=(1-d)*(1-o)*(1-n.hurt)*(.032*Math.sin(e*2.34+n.index*3)+.024*a),W=Ii(.115+.17*R+.16*d+.55*o-.23*c+.41*l+.31*F+.226*C+.065*n.feint+.025*P-.228*v,(1-.57*P)*g+.074*n.stride*S+.215*n.stride*R+.23*n.turn*(1-d)-.14*n.feint-.19*n.lead*x,-n.sway*.52+(p?.21*r.hand*d:0)+.12*c*n.impact+F);s&&W.copy(Ii(.028,0,0));let j=f.clone().multiply(W),H=f.clone().multiply(Ii(0,g*.48-.31*x*n.lead+.1*n.turn)),ee=H.clone().slerp(j,.72),X=f.clone().multiply(Ii(s?0:.15+.42*o-.23*c+.28*l+.28*n.nod,s?i.look||0:g*.18+.38*n.gaze+.29*c*n.impact,-.13*n.sway-.25*n.tilt)),ae=Ci(G,H,0,.09,0),le=Ci(ae,ee,0,.16,0),Te=Ci(le,j,0,.35,.015),We=Ci(Te,X,0,.065,.02),lt=Ci(We,X,0,.067,.045),K=Ci(le,j,0,.076,.03),se={Hips:H,Spine:ee,Chest:j,Neck:X,Head:X},B=[],k=[],oe=[];for(let Se=0;Se<2;Se++){let ie=Se?-1:1,Ae=Se?"Right":"Left",De=n.lead*ie,Be=Ci(G,H,.116*ie,-.006,0),I=n.feet[Se].point.clone(),pt=Px(Be,I,ct(ie*.26,0,1).applyQuaternion(f),.435,.47);for(let[re,de,Ye]of[["UpperLeg",Be,pt],["LowerLeg",pt,I]])se[Ae+re]=mp(ct(0,-1,0).applyQuaternion(f),Ye.clone().sub(de)).multiply(f);se[Ae+"Foot"]=f.clone().multiply(Ii(n.feet[Se].pitch,ie*.15+g*d*(De<0?.4:.12))),k.push(I);let Fe=Ci(le,j,.2*ie,.235,.015),Ie=n.guard,ge=n.arms[Se],tt=r&&r.hand===ie,te=ct(ie*(.204-.056*Ie),1.418+.17*Ie+.033*De+.021*a,.281+.05*De+.056*Ie);if(!s&&!ge&&(tt||(te.y+=.081*d+.035*(De<0?1:0)*(1-Ie)+h,te.x-=ie*.042*d),te.x+=.013*Math.sin(e*4+.83*ie),te.z+=.014*Math.sin(e*5+ie+n.index)),ge&&!s){let re=ct(ie*Mt(ge.x*ie*.45,.105,.39),Mt(1.39+ge.up*.52,1.03,1.72),Mt(.155+ge.depth*.59*(ge.reach??1),.215,.645));te.lerp(re,.85-.58*Ie)}if(s||(te.x+=.21*n.sway*(1-d),te.y-=R*(.112+.071*ie*n.stride),te.z+=.165*R*n.stride*ie,te.y-=.25*C+.21*P,te.z+=.051*S*ie*n.stride-.023*P,te.z-=.12*v,te.z+=.044*C+(De>0?.11*n.feint:0)),tt){let re=r.kind==="hook"||m,de=r.level==="low"?.892:r.level==="body"?1.235:1.586,Ye=ct(ie*(re?.065:.017),de,re?.838:_?.863:1.006);te.lerp(Ye,d),r.level==="low"&&(te.y-=.22*Math.sin(Math.PI*d));let Q=Math.sin(d*Math.PI);re&&(te.x+=ie*(m?.219:.275)*Q,te.y+=.047*Q),p&&(te.x+=ie*.173*Q,te.y+=.31*Q,te.z-=.077*Q),_&&(te.x+=ie*.055*Q,te.y-=.255*Q,te.z+=.092*Q)}s&&te.copy(i.hands?.[Se]??ct(ie*.33,.97,.17)),!s&&i.victory&&te.lerp(ct(.32*ie,2.11,.16),i.victory),s||(te.y-=(De>0?1.29:.84)*o+.09*n.hurt,te.z+=.18*o);let A=Ci(n.pos,f,te.x,te.y,te.z),b=ct(ie*(.38+(tt&&(r.kind==="hook"||p||m)?2*d:0)),-1,-.28).applyQuaternion(f),O=Px(Fe,A,b,.32,s?.35:.387),Z=ct(ie,0,0).applyQuaternion(f),J=O.clone().sub(Fe).normalize(),Y=mp(Z,J).multiply(f),Me=mp(J,A.clone().sub(O)).multiply(Y);se[Ae+"Shoulder"]=j,se[Ae+"UpperArm"]=Y,se[Ae+"LowerArm"]=Me,se[Ae+"Hand"]=Me,B.push(A),oe.push(O)}return{hip:G,bones:se,head:lt,body:K,gloves:B,boots:k,elbows:oe}}function Lx(n,e,t){let i=0,s=0,r=0,o=0,a=0;n==="intro"?(o=Math.sin(e*2.72)*.93*mn(3-e),i=.28+.72*mn(e*2)-mn((e-2.6)*3),a=mn((e-1.72)*.83),s=.68*mn((e-2.62)*4)*mn((3.42-e)*4)):n==="count"?r=.5+.46*Math.cos(e*Math.PI*2):n==="fight"?(a=1,o=.47*Math.sin(e*2.15)):n==="break"?(a=.63,i=mn(e*4)*mn((1.4-e)*3)):n==="end"?(i=mn(e*3),s=t?.winner<0?.48:mn((e-1)*2)):i=1;let c=[1,-1].map(l=>{let h=.31+.4*i,u=.99+.48*i+.63*s,d=.17+.24*s;if(n==="end"&&t?.winner>=0){let f=(t.winner===0?-1:1)===l;u=f?1.45+.55*s:1.42-.43*s,h=f?.46:.35}return n==="count"&&l===1&&(h=.22,u=1.27+.61*r,d=.43),ct(l*h,u,d)});return{look:o,step:a,hands:c}}var Dx=(n,e)=>360/Math.PI*Math.atan(Math.tan(n*Math.PI/360)/e);function _p(n,e){let[t,i]=n.f,s=n.look,r=e<1.03;if(n.phase!=="fight"){let v=t.pos.clone().lerp(i.pos,.5),y=i.pos.clone().sub(t.pos),C=y.length();y.normalize();let R=ct(-y.z,0,y.x),T=n.phase==="end"||n.phase==="rest",P=v.clone().addScaledVector(R,Math.max(2.37,(C*.52+1.03)/e*2.5)).addScaledVector(y,T?0:-1.02);return P.y=1.47,v.y=1.065,{eye:P,at:v,fov:48,shot:"ref"}}let o=s.manual?Math.PI+s.yaw:t.yaw+s.yaw,a=ct(Math.sin(o),0,Math.cos(o)),c=ct(-a.z,0,a.x),l=s.pitch;if(s.mode==="eyes"){let v=s.manual?o:t.yaw+Mt(t.gaze*.24,-.24,.24),y=ct(Math.sin(v),0,Math.cos(v)),C=n.poses[0].head.clone().addScaledVector(y,-.089);C.y+=.017;let R=Mt(.155+l+t.nod*.16,-.41,.96),T=C.clone().addScaledVector(y,Math.cos(R)*3);return T.y-=Math.sin(R)*3,{eye:C,at:T,shot:"eyes",fov:Dx(r?94:76,s.zoom)}}let h=s.mode==="wide",u=h?r?1.1:1.88:r?.78:.93,d=h?r?3.7:3.15:r?1.56:1.1,f=h?1.04:.92,g=t.pos.clone().addScaledVector(a,f);g.y=(h?1.02:1.324)+.018*t.hurt;let _=t.pos.clone().addScaledVector(a,-d).addScaledVector(c,u+.07*t.sway);_.y=(h?2.03:1.795)+.005*Math.sin(n.time*3.6)+.009*t.walk*t.stride;let p=_.clone().sub(g),m=Mt(Math.atan2(p.y,Math.hypot(p.x,p.z))+l,-.14,1.05),x=p.length();if(p.y=0,_.copy(g).add(p.setLength(Math.cos(m)*x)),_.y=Math.max(.45,g.y+Math.sin(m)*x),!s.manual&&s.yaw!==0){let v=ct(Math.sin(t.yaw),0,Math.cos(t.yaw)),y=t.pos.clone().addScaledVector(v,f);_.x+=y.x-g.x,_.z+=y.z-g.z,g.x=y.x,g.z=y.z}return{eye:_,at:g,shot:s.mode,fov:Dx(h?r?54:47:r?57:46,s.zoom)}}var iu=class{constructor(){this.pixel=0,this.maxPixels=39e5,this.detail=1,this.reset(),this.stalls=0,this.highRefresh=!1}reset(){this.total=0,this.frames=0,this.fast=0}size(e,t,i){let s=Math.min(i,2.25,Math.sqrt(this.maxPixels/(e*t)));return(!this.pixel||this.width!==e||this.height!==t||this.dpr!==i)&&(this.pixel=s,this.width=e,this.height=t,this.dpr=i,this.reset()),this.pixel=Math.min(this.pixel,s),this.pixel}reduce(){this.pixel=Math.max(.55,this.pixel*.79),++this.stalls>=2&&(this.detail=0)}frame(e){if(e<=0||e>4||(this.total+=e,this.frames++,e<.011&&this.fast++,this.total<1.15))return;let t=this.frames/this.total;this.highRefresh||=this.fast>this.frames*.42;let i=this.highRefresh?120:60;t<i*.76?(this.pixel=Math.max(.55,this.pixel*(t<30?.76:.92)),t<30&&this.pixel<.76&&(this.detail=0)):t>=i*.92&&(this.stalls=0,this.detail=1,this.maxPixels=Math.min(565e4,this.maxPixels*1.12),this.pixel*=1.065),this.reset()}};var QR=["Hips","Spine","Chest","Neck","Head",...["Left","Right"].flatMap(n=>["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot"].map(e=>n+e))];function xp(n,e,t,i){let s=e-n.yaw;n.yaw+=Mt(Math.atan2(Math.sin(s),Math.cos(s)),-t*i,t*i)}function su(n,e){return Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)}function Ux(n,e,t,i,s){let r=t.clone().sub(n.pos),o=r.length(),a=r.clone().normalize(),c=Math.atan2(-a.x,-a.z),l=su(n,e),h=Math.atan2(Math.sin(c-l),Math.cos(c-l)),u=Mt((o-.08)/.59);xp(n,l+Mt(h,-1.21,1.21)*u,4.4,i);let d=Mt((s-.115)/.38),f=Math.min(1.27*d,Math.sqrt(4.9*o));n.velocity.lerp(a.multiplyScalar(f),1-Math.exp(-i*14));let g=Math.min(o,i*n.velocity.length());return n.pos.addScaledVector(r,o>0?g/o:0),o<.018&&(n.pos.copy(t),n.velocity.set(0,0,0)),n.walk=Mt(n.velocity.length()/1.15),n.retreat+=((o>.02?1:0)-n.retreat)*(1-Math.exp(-i*7)),n.forward=-n.walk,n.gaze=-Mt(h,-1,1)*u,o}function Nx(n,e,t,i,s){if(i<=0)return;let r=.5;if(s){let o=Math.max(0,n.velocity.dot(t)),a=Math.max(0,-e.velocity.dot(t));r=o?o/(o+a):0,o>0&&n.velocity.addScaledVector(t,-o),a>0&&e.velocity.addScaledVector(t,a)}n.pos.addScaledVector(t,-i*r),e.pos.addScaledVector(t,i*(1-r))}var Tw=[[1,.11,.14,.22],[1,.21,.1,.12],[1,.14,.22,.09]],yp=()=>[0,1].map(()=>({clean:0,pressure:0,control:0,defense:0,kd:0,deduct:0}));function vp(n){return Tw.map(e=>{let[t,i]=n.map(l=>["clean","pressure","control","defense"].reduce((h,u,d)=>h+e[d]*l[u],0)),s=t-i,r=n[0].kd-n[1].kd,o=Math.sign(r||s),a=Math.abs(s)>10&&Math.max(t,i)>2.6*Math.min(t,i),c=o?1+Math.abs(r):0;return a&&(c=Math.max(1,c+Math.sign(s)*o)),[10-(o<0?c:0)-n[0].deduct,10-(o>0?c:0)-n[1].deduct]})}function Mp(n){let e=[0,1,2].map(i=>n.reduce((s,r)=>s+r[i][0]-r[i][1],0)),t=[e.filter(i=>i>0).length,e.filter(i=>i<0).length];return t[0]>=2?0:t[1]>=2?1:-1}var Aw={J:["jab",1],C:["cross",-1],H:["hook",1],U:["uppercut",-1],O:["overhand",-1],K:["check",1],B:["cross",-1,"body"],L:["hook",1,"body"],T:["jab",1,"body"]};function Fx(n){let[e,t,i="head"]=Aw[n];return{kind:e,hand:t,level:i}}var Ox=["guard","slip","weave","pull","cover","angle"];function Bx(n,e=1,t=.5){switch(n){case"guard":return{guard:!0,forward:-.06,side:.13*e};case"slip":return{sway:e,side:.42*e,turn:-.34*e};case"weave":return{duck:Math.sin(t*Math.PI),sway:-e*Math.cos(t*Math.PI),side:.56*e,turn:-.48*e};case"pull":return{pull:1,forward:-.76,sway:.12*e};case"cover":return{guard:!0,duck:.69,sway:.46*e,side:.18*e};case"angle":return{side:.96*e,forward:-.33,sway:.77*e,turn:.42*e};default:return{}}}var bp=n=>n<1.01?"inside":n>1.18?"long":"pocket",Sp=(n,e)=>e==="body"?"body":["hook","check"].includes(n)?"hook":n==="uppercut"?"upper":n==="overhand"?"high":"straight";var wp={exchanges:3024,weights:{"attack/inside/open":{J:.669,C:.944,H:.944,U:.937,O:.944,K:.828,B:.944,L:.881,T:.613},"attack/inside/guard":{J:.056,C:.056,H:.111,U:.827,O:.444,K:.056,B:.278,L:.159,T:.056},"defense/inside/straight":{guard:.971,slip:.588,weave:.471,pull:.088,cover:.971,angle:.5},"attack/inside/slip":{J:.324,C:.389,H:.5,U:.606,O:.333,K:.442,B:.944,L:.881,T:.613},"attack/inside/weave":{J:.362,C:.556,H:.167,U:.888,O:.056,K:.297,B:.833,L:.722,T:.502},"attack/inside/pull":{J:.63,C:.889,H:.278,U:.555,O:.444,K:.393,B:.944,L:.107,T:.613},"attack/inside/cover":{J:.056,C:.056,H:.278,U:.222,O:.056,K:.2,B:.056,L:.417,T:.056},"attack/inside/angle":{J:.362,C:.5,H:.5,U:.608,O:.556,K:.442,B:.944,L:.83,T:.613},"defense/inside/hook":{guard:.941,slip:.5,weave:.765,pull:.647,cover:.765,angle:.5},"defense/inside/upper":{guard:.167,slip:.389,weave:.111,pull:.444,cover:.778,angle:.389},"defense/inside/high":{guard:.556,slip:.667,weave:.944,pull:.556,cover:.944,angle:.444},"defense/inside/body":{guard:.86,slip:.02,weave:.22,pull:.32,cover:.84,angle:.04},"attack/pocket/open":{J:.669,C:.944,H:.944,U:.943,O:.944,K:.828,B:.944,L:.778,T:.613},"attack/pocket/guard":{J:.056,C:.056,H:.056,U:.332,O:.056,K:.056,B:.722,L:.262,T:.265},"defense/pocket/straight":{guard:.971,slip:.735,weave:.412,pull:.794,cover:.971,angle:.735},"attack/pocket/slip":{J:.209,C:.278,H:.333,U:.276,O:.278,K:.297,B:.944,L:.726,T:.613},"attack/pocket/weave":{J:.4,C:.611,H:.056,U:.833,O:.389,K:.152,B:.944,L:.889,T:.651},"attack/pocket/pull":{J:.17,C:.222,H:.056,U:.056,O:.056,K:.056,B:.444,L:.056,T:.404},"attack/pocket/cover":{J:.056,C:.056,H:.278,U:.222,O:.667,K:.152,B:.111,L:.056,T:.056},"attack/pocket/angle":{J:.209,C:.278,H:.222,U:.222,O:.167,K:.152,B:.944,L:.623,T:.544},"defense/pocket/hook":{guard:.971,slip:.676,weave:.912,pull:.971,cover:.794,angle:.824},"defense/pocket/upper":{guard:.667,slip:.722,weave:.167,pull:.944,cover:.778,angle:.778},"defense/pocket/high":{guard:.944,slip:.722,weave:.611,pull:.944,cover:.333,angle:.833},"defense/pocket/body":{guard:.54,slip:.08,weave:.04,pull:.64,cover:.96,angle:.16},"attack/long/open":{J:.669,C:.944,H:.944,U:.944,O:.944,K:.828,B:.944,L:.623,T:.613},"attack/long/guard":{J:.056,C:.056,H:.056,U:.222,O:.056,K:.056,B:.944,L:.21,T:.544},"defense/long/straight":{guard:.971,slip:.794,weave:.588,pull:.882,cover:.971,angle:.618},"attack/long/slip":{J:.17,C:.222,H:.333,U:.277,O:.333,K:.249,B:.944,L:.468,T:.613},"attack/long/weave":{J:.247,C:.5,H:.111,U:.944,O:.222,K:.056,B:.944,L:.889,T:.662},"attack/long/pull":{J:.17,C:.056,H:.056,U:.056,O:.056,K:.056,B:.167,L:.056,T:.23},"attack/long/cover":{J:.056,C:.056,H:.111,U:.111,O:.611,K:.2,B:.056,L:.056,T:.094},"attack/long/angle":{J:.324,C:.333,H:.167,U:.166,O:.222,K:.104,B:.778,L:.365,T:.613},"defense/long/hook":{guard:.971,slip:.706,weave:.941,pull:.971,cover:.853,angle:.882},"defense/long/upper":{guard:.778,slip:.722,weave:.056,pull:.944,cover:.889,angle:.833},"defense/long/high":{guard:.944,slip:.667,weave:.778,pull:.944,cover:.389,angle:.778},"defense/long/body":{guard:.32,slip:.18,weave:.04,pull:.84,cover:.96,angle:.28}}};var ru=class{constructor(e=Math.random){this.random=e,this.high=.28,this.pressure=.24,this.memory=new Map,this.outcomes=[],this.pattern={},this.lastAttack=null,this.reset()}reset(){this.lane=0,this.lastMiss=null,this.next=.22,this.plan={},this.samples=[],this.cool=1.1,this.response=.158+this.random()*.095,this.combo=[],this.beat=0,this.exit=0,this.counter=0,this.angle=1,this.maneuver=null,this.lastAttack=null,this.repetition=0}remember(e,t){e&&this.outcomes.push({...e,reward:t,wait:this.response})}learn(e){for(let t=this.outcomes.length-1;t>=0;t--){let i=this.outcomes[t];if((i.wait-=e)>0)continue;let s=i.context+"/"+i.move,r=this.memory.get(s)??wp.weights[i.context]?.[i.move]??.5;this.memory.set(s,r+.27*(i.reward-r)),this.outcomes.splice(t,1)}}choose(e,t,i={}){let s=wp.weights[e]||{},r=t.map(l=>{let h=this.memory.get(e+"/"+l)??s[l]??.45;return(.11+h*h)*(i[l]??1)*(this.previous===l?.69:1)}),o=this.random()*r.reduce((l,h)=>l+h,0),a=r.findIndex(l=>(o-=l)<=0),c=t[Math.max(0,a)];return this.previous=c,{context:e,move:c}}defend(e,t,i){let s=this.random,r=i?this.lastAttack:Sp(e.kind,e.level),o="defense/"+bp(e.distance)+"/"+r,a={guard:e.hurt?3:.8,slip:r==="straight"?2.2:.65,weave:r==="hook"?3:.56,pull:t?.04:1,angle:t?3:1,cover:r==="body"?3:.77},c=this.choose(o,Ox,a),l=t?this.angle:(e.hand||this.angle)*(s()<.79?1:-1);this.maneuver={choice:c,dir:l,t:0,duration:c.move==="weave"?.41:.235+s()*.123},this.angle=l,this.counter=.74,this.next=.11,this.combo=[]}defenseFrame(e){let t=this.maneuver;t.t+=e;let i=Bx(t.choice.move,t.dir,Math.min(1,t.t/t.duration));return t.t>=t.duration&&(this.maneuver=null,this.next=0),{...i,defense:t.choice}}decide(e,t){this.learn(e),this.samples.push({...t,age:0});for(let x of this.samples)x.age+=e;for(;this.samples.length>1&&this.samples[1].age>=this.response;)this.samples.shift();this.cool-=e,this.next-=e,this.beat-=e,this.exit-=e,this.counter-=e;let i=this.samples[0],s=this.random;if(i.age<this.response)return{};let{distance:r,attacking:o,guard:a,hurt:c,edge:l,escape:h,recovering:u}=i;this.lane+=((i.lateral||0)-this.lane)*(1-Math.exp(-e*6.2));let d=i.foeEdge>3.16&&l<3.35;if(i.outcome==="miss"&&i.sequence!==this.lastMiss&&(this.lastMiss=i.sequence,r<1.42&&!c&&s()<.85&&(this.counter=.54,this.exit=0,this.next=0)),this.high+=(Number(a)-this.high)*e*.52,this.pressure+=(Number(o)-this.pressure)*e*.71,o&&i.sequence!==this.sequence){this.sequence=i.sequence;let x=Sp(i.kind,i.level);this.repetition=x===this.lastAttack?Math.min(5,this.repetition+1):0,this.lastAttack=x}if(this.maneuver)return this.defenseFrame(e);if(this.next>0&&(!this.combo.length||this.beat>0))return this.plan;this.next=.074+s()*.112;let f=l>3.25;f&&Math.abs(h)>.15&&(this.angle=Math.sign(h)),(c||r>1.52)&&(this.combo=[]);let g=this.repetition>=2&&r<1.28&&this.counter<=0&&s()<.075*this.repetition;if(!u&&r<1.45&&(c||g||o&&!i.outcome&&this.counter<.28&&s()<.57+this.pressure*.35))return this.defend(i,f,g),this.defenseFrame(e);let _=a?"guard":i.defense||"open",p="attack/"+bp(r)+"/"+_;if(this.combo.length&&this.beat<=0&&!u){let x=this.combo.shift(),v={...Fx(x),choice:{context:p,move:x}};return this.plan={forward:r>1.09?.76:x==="K"?-.35:r<.93?-.13:.08,side:.11*this.angle},this.beat=(v.kind==="jab"?.38:.455)+s()*.105,this.combo.length||(this.exit=this.beat+.53,this.cool=this.exit+.18+s()*.66),{...this.plan,attack:v}}if(this.combo.length)return this.plan;if(r>1.39){s()<.17&&(this.angle*=-1);let x=Math.min(.83,Math.max(-.83,this.lane*(d?1.18:.86))),v=r>2.46&&!c&&Math.abs(x)<.58;return this.plan={forward:r>1.8?.94:.72,run:v,side:x+this.angle*.15,guard:!v&&(o||s()<.42)}}if(this.exit>0&&this.counter<=0)return this.plan={forward:f?.15:r<1.05?-.57:-.08,side:this.angle*.81,guard:!u};let m=this.counter>0&&(!o||i.outcome==="miss");if((this.cool<=0||m)&&!u&&s()<.86){f||(this.angle=s()<.5?-1:1);let x=r<1.02?["L","U","H","C","B","O"]:r>1.21?["J","C","O","T","B"]:["J","C","B","H","U","K","O","L"],v={J:r>1.17?3.7:1.4,C:m||i.foeHurt?3:1,K:this.pressure>.29?3:.62,U:i.defense==="weave"?4.9:r<1.06?1.8:.9,B:1+this.high*2,L:.89+this.high,O:_==="guard"?1.6:.72},{move:y}=this.choose(p,x,v),C=a||s()<.13+.47*this.high,R={J:C?"B":"C",C:C?"L":"H",O:C?"L":"H",K:"C",B:"H",U:C?"L":"H",H:C?"B":"U",L:"U",T:"C"};this.combo=[y],s()<(m?.72:.81)&&this.combo.push(R[y]),this.combo.length===2&&s()<.48&&this.combo.push(R[this.combo[1]]),y==="J"&&r>1.156&&s()<.44&&(this.combo=["J","J",C?"B":"C"]),d&&a&&r<1.08&&(this.combo=["L","U","H"]),m&&r>1.12&&!a&&(this.combo=["C","H"]);let T=!m&&!i.foeHurt&&s()<.32;return this.beat=T?.24:.018,this.counter=0,this.plan={forward:r>1.14?.65:.03,feint:T?1:0,side:this.angle*.12}}return d&&!f&&!c&&r>1.12?this.plan={forward:.29,guard:!0,side:this.lane*.6}:this.plan={forward:f?.52:r<1?-.52:r>1.16?.48:.01,side:this.angle*.48,guard:s()<.51,sway:this.angle*.23}}};var Rw={rounds:3,seconds:180,rest:60,intro:3.35};function Ts(n,e=4.13){for(let t=0;t<8;t++){let i=ct(Math.sin(t*Math.PI/4),0,Math.cos(t*Math.PI/4));n.addScaledVector(i,-Math.max(0,i.dot(n)-e))}return n}function Cw(n,e,t,i,s){let r=n.clone().sub(t),o=e.clone().sub(i).sub(r),a=r.lengthSq()-s*s;if(a<=0)return 0;let c=o.lengthSq(),l=r.dot(o),h=l*l-c*a;if(c<1e-10||h<0)return 1/0;let u=(-l-Math.sqrt(h))/c;return u<0||u>1?1/0:u}function Iw(n,e,t,i,s,r){let o=n.swing;if(!o||o.spent||o.age<o.duration*.25||o.age>o.duration*.715)return;let a=i.pos.clone().sub(n.pos);if(a.length()>1.52||a.normalize().dot(ct(0,0,1).applyQuaternion(Ii(0,n.yaw)))<.78)return;let c=o.hand===1?0:1,l=e.gloves[c],h=t.gloves[c],u=1/0,d;function f(g,_,p,m){let x=Cw(l,h,g,_,p+.098);x<u&&(u=x,d=m)}if(i.guard>.46)for(let g=0;g<2;g++)f(s.gloves[g],r.gloves[g],.111,"block"),f(s.elbows[g].clone().lerp(s.gloves[g],.55),r.elbows[g].clone().lerp(r.gloves[g],.55),.072,"block");return f(s.head,r.head,.124,"head"),f(s.body,r.body,.184,"body"),o.level==="low"&&f(s.hip,r.hip,.144,"low"),d}var ou=class{constructor(e=()=>{},t={},i=Math.random){this.config={...Rw,...t},this.emit=e,this.brain=new ru(i),this.f=[nu(0),nu(1),nu(2)],this.f[2].pos.x=-.57,this.look={yaw:0,pitch:0,zoom:1,mode:"shoulder",manual:!1},this.refSide=1,this.tied=0,this.time=0,this.round=1,this.input=gi(),this.paused=!1,this.history=[],this.stats=yp(),this.remaining=this.config.seconds,this.fouls=[0,0],this.change("intro"),this.poses=this.f.map(s=>gp(s,0))}change(e){e==="fight"&&this.phase!=="intro"&&this.look.manual&&(this.look.yaw=this.f[0].yaw-Math.PI),e==="intro"&&(this.look.yaw=0),this.phase=e,this.elapsed=0,this.tied=0,this.pending=null;for(let t of this.f)t.swing=null;this.brain.reset(),this.emit(e)}pause(){this.paused=!0,this.input=gi(),this.pending=null,this.brain.reset();for(let e of this.f)e.swing=null}resume(){this.paused=!1}accept(e){this.paused||this.phase==="end"||(e.touch!==void 0&&(this.look.manual=e.touch),this.input=e,this.phase==="fight"&&this.remaining>0&&e.attack&&!this.pending&&this.f[0].cool<=.16&&(this.pending={...e.attack,expires:this.time+.17}))}orbit(e,t,i=!1){if(this.paused||this.phase==="end")return;let s=this.look;i&&(s.zoom=1);let r=su(this.f[0],this.f[1]),o=s.manual?Math.atan2(Math.sin(r-Math.PI),Math.cos(r-Math.PI)):0;s.yaw=i?Math.abs(o)<1e-8?0:o:(s.yaw+e)%(2*Math.PI),s.pitch=i?0:Mt(s.pitch+t,-.38,.72)}setControl(e){this.look.manual!==e&&(this.look.manual=e,this.look.yaw=e?this.f[0].yaw-Math.PI:0)}setView(e){["eyes","shoulder","wide"].includes(e)&&(this.look.mode=e)}zoom(e){return Number.isFinite(e)&&e>0&&(this.look.zoom=Mt(this.look.zoom*e,.73,1.8)),this.look.zoom}finish(e,t){this.phase!=="end"&&(this.result={winner:e,method:t},this.change("end"),this.emit("result",this.result))}endRound(){if(this.history.push(vp(this.stats)),this.emit("bell"),this.round>=this.config.rounds){let e=Mp(this.history);this.finish(e,e<0?"draw":"decision")}else this.change("rest")}foul(e,t="low"){if(!(this.phase!=="fight"||this.paused||this.remaining<=0)){if(t==="disqualify")return this.finish(1-e,"DQ");this.stats[e].deduct+=t==="intentionalInjury"?2:this.fouls[e]++>0?1:0,this.change("warning")}}stopForInjury(e,t){if(this.paused||this.phase!=="fight"||this.remaining<=0)return;if(t==="intentional")return this.finish(e,"DQ");if(t==="fair")return this.finish(1-e,"TKO");if(!["accidental","delayedIntentional"].includes(t))return;if(this.history.length<4)return this.finish(-1,"noDecision");this.remaining<this.config.seconds&&this.history.push(vp(this.stats));let i=Mp(this.history);i<0||t==="delayedIntentional"&&i!==e?this.finish(-1,"technicalDraw"):this.finish(i,"technicalDecision")}startCount(e){if(this.downs=e,this.down=e[0].index,this.rise=Math.max(...e.map(t=>t.rise)),this.inCorner=!1,e.length===1){let t=this.f[1-this.down];t.velocity.set(0,0,0),t.nextFoot=t.lead===1?1:0;let i=this.f[this.down].pos,s=t.pos,r=s.clone().sub(i).normalize(),o=-1/0;for(let a=0;a<8;a++){let c=(a+.5)*Math.PI/4,l=ct(Math.sin(c)*4.08,0,Math.cos(c)*4.08),h=l.clone().sub(s),u=l.distanceTo(i)+Math.min(0,h.normalize().dot(r))*9;u>o&&(this.neutral=l,o=u)}}this.change("count")}resolve(e,t){let i=this.f[e],s=this.f[1-e],r=i.swing;if(this.paused||this.phase!=="fight"||this.remaining<=0||!r||r.spent)return;r.spent=!0,r.outcome=t;let o=t==="head"||t==="body";if(e===1?this.brain.remember(r.choice,Number(o)):s.defense&&i.pos.distanceTo(s.pos)<1.42&&this.brain.remember(s.defense,+!o),t!=="miss"&&(r.stopAt=r.extension,r.stopTime=r.age/r.duration),t==="low")return this.foul(e);if(t==="block"||t==="miss"){(t==="block"||i.pos.distanceTo(s.pos)<1.45&&(Math.abs(s.sway)>.3||s.duck>.4||s.pull>.4))&&this.stats[1-e].defense++,this.emit(t);return}let a=(r.kind==="jab"?1:r.kind==="cross"?1.65:r.kind==="uppercut"?1.58:r.kind==="overhand"?1.72:r.kind==="check"?1.26:1.48)*(t==="body"?.91:1),c=this.stats[e];if(c.clean+=a,i.forward>.05&&c.pressure++,(i.pos.length()<s.pos.length()||s.swing)&&c.control++,s.hurt=1,s.impact=r.hand,s.fold=t==="body"?1:0,s.stress+=a,s.wear+=a,this.emit("hit",a),s.stress>=6.4)return c.kd++,{index:1-e,rise:s.wear>=30?11:s.wear>17?8.7:5.8};if(s.wear>=36||s.stress>=5&&s.wear>=23)return{index:1-e,stopped:!0}}control(e,t,i,s){e.defense=i.defense;let r=e.index===0&&this.look.manual;r&&i.steer&&this.orbit(-i.steer*s*2.85,0),xp(e,r?Math.PI+this.look.yaw:su(e,t),r?11.3:4.6,s),e.retreat*=Math.exp(-s*9),e.hurt=Math.max(0,e.hurt-s*2.9),e.stress=Math.max(0,e.stress-s*.55),e.cool=Math.max(0,e.cool-s);let o=i.arms?.length?47:20;e.sway+=((i.sway??(i.side||0)*.29)-e.sway)*(1-Math.exp(-s*o));for(let f of["duck","turn","gaze","feint","pull","tilt","nod"])e[f]+=((i[f]||0)-e[f])*(1-Math.exp(-s*o));e.guard+=(+(!!i.guard&&!e.swing)-e.guard)*(1-Math.exp(-s*(i.arms?.length?42:25)));let a=r?Math.PI+this.look.yaw-e.yaw:0,c=Mt(i.forward||0,-1,1),l=i.side||0;e.forward=c*Math.cos(a)-l*Math.sin(a);let h=e.swing?.kind==="check"?-e.swing.hand*.76*Math.sin(Math.PI*e.swing.age/e.swing.duration):0,u=i.run&&c>.55&&!i.guard&&!i.attack&&!e.swing&&e.hurt<.2&&e.pos.distanceTo(t.pos)>1.49;e.run+=(+!!u-e.run)*(1-Math.exp(-s*15));let d=ct(l+h,0,c).clampLength(0,1);if(e.walk=d.length(),d.applyQuaternion(Ii(0,e.yaw+a)).multiplyScalar(.99+1.26*e.run-.52*e.hurt),r&&!e.walk?e.velocity.set(0,0,0):e.velocity.lerp(d,1-Math.exp(-s*22)),e.pos.addScaledVector(e.velocity,s),!e.swing&&i.attack&&!e.cool&&e.hurt<.69){let f={jab:.274,cross:.35,hook:.374,uppercut:.395,overhand:.428,check:.375}[i.attack.kind];if(!f)return;let g=f+(e.index?.045:0);e.swing={...i.attack,duration:g,age:0,spent:!1,start:this.time},e.index||(this.pending=null),this.emit("swing",i.attack.hand*(e.index?1:-1)),e.cool=g+.048}e.swing&&(e.swing.age+=s)}fight(e){let[t,i]=this.f,s=-i.pos.dot(ct(1,0,0).applyQuaternion(Ii(0,i.yaw))),r=t.duck>.56?"weave":t.pull>.52?"pull":Math.abs(t.sway)>.6?"slip":void 0,o=t.velocity.dot(ct(1,0,0).applyQuaternion(Ii(0,i.yaw))),a=this.brain.decide(e,{lateral:o,foeEdge:t.pos.length(),foeHurt:t.hurt>.32,outcome:t.swing?.outcome,distance:t.pos.distanceTo(i.pos),attacking:!!t.swing,guard:t.guard>.6,kind:t.swing?.kind,level:t.swing?.level,hand:t.swing?.hand,sequence:t.swing?.start,defense:r,hurt:i.hurt>.4,edge:i.pos.length(),escape:s,recovering:!!i.cool});!this.look.manual&&!t.swing&&this.input.orbit&&this.orbit(e*this.input.orbit*1.65,0),this.pending&&this.pending.expires<this.time&&(this.pending=null),this.control(t,i,{...this.input,attack:this.pending},e),this.control(i,t,a,e);let c=i.pos.clone().sub(t.pos),l=Math.max(0,.83-c.length());Nx(t,i,c.normalize(),l,this.look.manual),Ts(t.pos),Ts(i.pos);let h=this.poses;this.animate(e);let u=[];for(let d of[0,1]){if(this.phase!=="fight")break;let f=this.f[d],g=f.swing;if(!g)continue;let _=Iw(f,h[d],this.poses[d],this.f[1-d],h[1-d],this.poses[1-d]);if(_){let p=this.resolve(d,_);p&&u.push(p)}else g.age>g.duration*.715&&!g.spent&&this.resolve(d,"miss");g.age>g.duration&&(f.swing=null)}if(u.length&&this.phase==="fight"){let d=u.filter(f=>f.stopped);d.length===2?this.finish(-1,"technicalDraw"):d.length?this.finish(1-d[0].index,"TKO"):this.startCount(u)}this.tied=l>0&&(!this.look.manual||t.forward>.1)&&t.forward+i.forward>.18&&!t.swing&&!i.swing?this.tied+e:0,this.phase==="fight"&&this.tied>.86&&this.change("break"),this.remaining=Math.max(0,this.remaining-e),this.remaining<1e-8&&!["count","end"].includes(this.phase)&&this.endRound()}animate(e){let[t,i,s]=this.f;if(t.lead=this.input.lead||t.lead,this.phase==="fight"||this.phase==="intro")for(let u of[0,1]){let d=this.input.arms[u],f=t.arms[u];if(!d||!f)t.arms[u]=d?{...d}:null;else{let g=Mt((d.speed||0)-.8,0,5)*15;for(let _ of["x","up","depth"]){let p=d[_]-f[_];f[_]+=p*(1-Math.exp(-((Math.abs(p)>.067?108:49)+g)*e))}f.reach=d.reach??1}}else for(let u of[t,i]){let d=this.phase==="count"&&this.downs?.length===1&&u.index!==this.down;u.run*=Math.exp(-e*14),u.arms=[],u.guard*=1-e*7,u.hurt*=1-e*6,d||(u.walk=0,u.velocity.set(0,0,0),u.retreat*=1-e*8,u.gaze*=1-e*7);for(let f of["sway","turn","duck","feint","pull","tilt","nod"])u[f]*=1-e*7}let r=Lx(this.phase,this.elapsed,this.result),o=i.pos.clone().sub(t.pos).normalize(),a=ct(o.z,0,-o.x),c=i.pos.clone().lerp(t.pos,.5);if(this.phase==="fight"){let u=t.pos.distanceTo(i.pos)*.5,d=x=>Ts(c.clone().addScaledVector(a,x*2.35),4.04).sub(c).dot(a)*x,f=this.refSide;if(d(f)<1.51&&d(-f)>1.77&&!this.around){let x=v=>c.clone().addScaledVector(o,v*(u+1.23)).length();this.around=x(1)<x(-1)?1:-1}let g=c.clone().addScaledVector(a,f*2.15);this.around&&(g=c.clone().addScaledVector(o,this.around*(u+1.45)),s.pos.clone().sub(c).dot(o)*this.around>u+.84&&(this.around=0,this.refSide*=-1)),s.pos.lerp(Ts(g,4.06),1-Math.exp(-e*2.5));let _=Mt(s.pos.clone().sub(c).dot(o),-u,u),p=c.clone().addScaledVector(o,_),m=s.pos.clone().sub(p);m.length()<1.16&&(m.length()<.05&&m.copy(a).multiplyScalar(f),s.pos.copy(p).addScaledVector(m.normalize(),1.16),Ts(s.pos,4.17),s.pos.distanceTo(p)<.89&&(this.refSide=-f,this.around=0,s.pos.copy(Ts(c.clone().addScaledVector(a,-f*1.64)))))}else{this.around=0,this.refSide=1;let u=Ts(c.clone().addScaledVector(a,.58+r.step*1.34),4.05);s.pos.lerp(u,1-Math.exp(-e*4.6))}let l=(this.phase==="count"?this.f[this.down].pos:c).clone().sub(s.pos);s.yaw=Math.atan2(l.x,l.z);let h=this.poses;if(this.poses=this.f.map((u,d)=>gp(u,this.time,e,d===2?r:{victory:this.result?.winner===d?Mt(this.elapsed-1):0})),this.phase==="fight"||this.phase==="count")for(let u=0;u<2;u++)for(let d=0;d<2;d++)h[u].boots[d].y>.082&&this.poses[u].boots[d].y<=.082&&this.emit("step")}step(e){if(this.elapsed+=e,this.time+=e,this.phase==="fight")return this.remaining<=0?this.endRound():this.fight(Math.min(e,this.remaining));let t=this.elapsed;if(this.phase==="intro"&&t>=this.config.intro)this.change("fight"),this.emit("bell");else if(this.phase==="warning"&&t>=2.4)this.change("fight");else if(this.phase==="break"){let[i,s]=this.f,r=i.pos.clone().sub(s.pos);this.remaining=Math.max(0,this.remaining-e),r.length()<1.32&&(r.normalize(),Ts(i.pos.addScaledVector(r,.67*e)),Ts(s.pos.addScaledVector(r,-.67*e))),this.remaining<1e-8?this.endRound():t>=1.4&&this.change("fight")}else if(this.phase==="count"){this.remaining=Math.max(0,this.remaining-e);let i=this.downs??[{index:this.down,rise:this.rise}];if(i.length===1&&this.neutral){let r=Ux(this.f[1-this.down],this.f[this.down],this.neutral,e,t);this.inCorner&&r>.25&&(this.elapsed-=e),r<.12&&(this.inCorner=!0)}let s=this.elapsed;s===t&&Math.floor(t)>Math.floor(t-e)&&this.emit("number",Math.floor(t));for(let{index:r,rise:o}of i){let a=Mt(s*1.96),c=Mt(o-s);this.f[r].fall=a*a*(3-2*a)*c*c*(3-2*c)}if(s>=10){let r=i.filter(o=>o.rise>=10);r.length===2?this.finish(-1,"technicalDraw"):r.length&&this.finish(1-r[0].index,"KO")}else if(s>=Math.max(8,this.rise)){for(let{index:r}of i){let o=this.f[r];o.fall=0,o.hurt=0,o.stress=0}this.remaining<1e-8?this.endRound():this.change("fight")}}else if(this.phase==="rest"){for(let i of this.f.slice(0,2))i.stress=0,i.wear=Math.max(0,i.wear-e*.069),i.pos.lerp(ct(0,0,(i.index?-1:1)*(this.config.rest-t>4?2.8:.563)),1-Math.exp(-e*1.45)),i.yaw=i.index?0:Math.PI;t>=this.config.rest&&(this.round++,this.remaining=this.config.seconds,this.stats=yp(),this.change("intro"))}this.animate(e)}tick(e){if(!this.paused)for(let t=e;t>1e-9;t-=1/120)this.step(Math.min(t,1/120))}};function kx(n,e,t){let i;e.traverse(x=>{x.isMesh&&(i=x.geometry)});let s;if(t){let x=[],v=[],y=[];for(let R=0;R<16;R++){let T=R*Math.PI/8,P=x.length/3;for(let S of[-.4,.95])for(let M of[-1,1]){let E=M*Math.tan(Math.PI/16);x.push(13*(Math.sin(T)+E*Math.cos(T)),1.55+S*13,13*(Math.cos(T)-E*Math.sin(T))),v.push((R+(1-M)/2)/16,S<0?1:0)}y.push(P,P+1,P+2,P+1,P+3,P+2)}let C=new an;C.setAttribute("position",new tn(x,3)),C.setAttribute("uv",new tn(v,2)),C.setIndex(y),s=new Vt(C,new En({map:t,side:ln})),s.renderOrder=4,n.add(s)}let r={value:0},o={value:0},a=new Kt({uniforms:{clock:r,reaction:o},vertexColors:!0,side:ln,vertexShader:`
 uniform float clock,reaction;
 varying vec3 radiance;
 void main(){
   vec3 pt=(instanceMatrix*vec4(position,1.)).xyz;
   vec3 shade=color;
   float sector=instanceMatrix[0].x*7.+instanceMatrix[0].z*3.;
   float phase=sector+uv.x*73.;
   float pool=.5+.5*sin(pt.x*1.27+pt.z*.52);
   float side=smoothstep(-6.,6.,pt.x);
   vec3 rim=mix(vec3(.52,.72,1.),vec3(1.,.48,.36),side);
   if(uv.x>2.){
     shade=mix(vec3(.076,.26,.58),vec3(.64,.093,.064),side);
     shade*=.62+.27*step(.6,color.r)+.09*step(.25,fract((pt.x+pt.z)*12.));
   }else if(uv.x>0.){
     float v=sin(phase*17.);
     if(shade.r<shade.b)shade=mix(shade,shade.bgr,.73*step(.43,v));
     float poolLight=pow(pool,4.);
     shade+=vec3(.028,.036,.047)*poolLight;
     float cheer=reaction*(.5+.5*v);
     float wave=sin(clock*(1.57+uv.x)+phase);
     float hand=1.-uv.y;
     float clap=sin(phase+clock*(9.+4.*uv.x));
     float pump=sin(phase*3.+clock*(4.+2.*uv.x));
     if(abs(hand)>.5){
       pt+=mat3(instanceMatrix)*vec3(sign(hand)*.062*pump,-.036*(1.-pump),.084*pump);
     }else if(abs(hand)>.1){
       pt+=mat3(instanceMatrix)*vec3(sign(hand)*(.029-.043*clap),.014*clap,.022*clap);
     }
     pt.x+=.032*wave;
     pt.y+=.123*v+.022*wave+cheer*(.16+.072*sin(phase+clock*7.));
     pt.z+=.04*cos(phase*7.);
     shade*=vec3(.81,.84,.96)*(.49+.37*pool+.15*v+cheer*.32);
     shade+=rim*(.012+.053*pool*pool);
   }else if(color.r<.72) shade*=vec3(.52,.63,.77);
   float haze=smoothstep(6.,20.,length(pt.xz));
   radiance=mix(shade,vec3(.048,.064,.105),haze*.38);
   vec4 p=viewMatrix*vec4(pt,1.);
   gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec3 radiance;
 void main(){gl_FragColor=vec4(radiance,1.);}`}),c=new _s(i,a,16);c.frustumCulled=!1,c.instanceMatrix.setUsage(dc),c.renderOrder=4,n.add(c);let l=[],h=[],u=[];function d(x,v,y,C,R,T){let P=new L(v,y,C).applyMatrix4(x);h.push(P.x,P.y,P.z),u.push(R,T)}for(let x=0;x<16;x++){let v=new Ne().makeRotationY(x*Math.PI/8);l.push({rotation:v,bounds:new An(new L(-4.25,-1.2,4.3),new L(4.25,10,21)).applyMatrix4(v)});for(let y of[-.27,-.09,.09,.27])d(v,y,2.7,13.8,1.25,0);for(let[y,C]of[[5.4,6.05],[11.9,6.8],[19.9,8.82]])for(let R=0;R<3;R++)for(let T of[-1,1])d(v,T*(.31+R*.239),C-.21,y-.24,2.15,0);for(let y=0;y<19;y++)d(v,Math.sin(y*184+x)*1.43,.75+y%6*.38,8.25+y%6*.83,.55,1+x*19+y)}let f=new an;f.setAttribute("position",new tn(h,3)),f.setAttribute("style",new tn(u,2));let g={value:1},_=new Er(f,new Kt({transparent:!0,blending:sc,depthWrite:!1,uniforms:{clock:r,reaction:o,unit:g},vertexShader:`attribute vec2 style;uniform float unit,clock,reaction; varying float intensity;
   void main(){
     vec4 p=viewMatrix*vec4(position,1.);
     intensity=style.y==0.? .68 : smoothstep(.992,1.,sin(style.y*749.+clock*(.75+.3*sin(style.y))))*(.31+.64*reaction);
     gl_Position=projectionMatrix*p;
     gl_PointSize=min(186.,unit*style.x/max(1.,-p.z));
   }`,fragmentShader:`varying float intensity;
   void main(){
     vec2 q=gl_PointCoord*2.-1.;
     float d=dot(q,q);
     float l=exp(-d*195.)+exp(-d*29.)*.28+exp(-d*5.)*.106;
     gl_FragColor=vec4(.67,.815,1.,l*intensity);
   }`}));n.add(_);let p=new Js,m=new Ne;return(x,v,y,C)=>{if(s&&(s.visible=!C,c.visible=!!C,_.visible=!!C,!C))return;let R=x.phase==="count"||x.phase==="end"?1:Math.max(x.f[0].hurt,x.f[1].hurt);o.value+=(R-o.value)*(1-Math.exp(-x.delta*(R>o.value?6:1.7))),r.value=x.time,g.value=y*v.projectionMatrix.elements[5]*.5,_.visible=!!C,v.updateMatrixWorld(),p.setFromProjectionMatrix(m.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse));let T=0;for(let{rotation:P,bounds:S}of l)p.intersectsBox(S)&&c.setMatrixAt(T++,P);c.count=T,c.instanceMatrix.needsUpdate=!0}}function Vx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new an,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=zx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=zx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function zx(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Pt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Tp(n,e){if(e===Wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===jo||e===uc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===jo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var au=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new qp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Xo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qx){try{o[Ze.KHR_BINARY_GLTF]=new Yp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new em(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:o[u]=new Ip;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[u]=new Kp(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[u]=new Zp;break;case Ze.KHR_MESH_QUANTIZATION:o[u]=new jp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Pw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cp=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new nc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new tc(h),l.distance=u;break;case"spot":l=new ec(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),As(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Ip=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Pp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Lp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(a,a)}return Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Up=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Np=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Fp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Op=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},Bp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},kp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}},zp=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vp=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hp=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gp=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wp=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xp=class{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},qp=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ui.TRIANGLES&&l.mode!==ui.TRIANGLE_STRIP&&l.mode!==ui.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ne,p=new L,m=new Tn,x=new L(1,1,1),v=new _s(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,_.compose(p,m,x));for(let y in c)if(y==="_COLOR_0"){let C=c[y];v.instanceColor=new js(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Lt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qx="glTF",pc=12,Hx={JSON:1313821514,BIN:5130562},Yp=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pc,r=new DataView(e,pc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Hx.JSON){let l=new Uint8Array(e,pc+o,a);this.content=i.decode(l)}else if(c===Hx.BIN){let l=pc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=$p[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=$p[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ta[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}u(f)},a,l,on,d)})})}},Zp=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jp=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},cu=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,p=-2*f+3*d,m=f-d,x=1-p,v=m-d+u;for(let y=0;y!==a;y++){let C=o[_+y+a],R=o[_+y+c]*h,T=o[g+y+a],P=o[g+y]*h;r[y]=x*C+v*R+p*T+m*P}return r}},Lw=new Tn,Jp=class extends cu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Lw.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gx={9728:rn,9729:wn,9984:mh,9985:Yo,9986:Ur,9987:Ri},Wx={33071:Vi,33648:No,10497:Gi},Ap={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$p={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dw={CUBICSPLINE:void 0,LINEAR:Sr,STEP:br},Ep={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Cr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),n.DefaultMaterial}function Hr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function As(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Nw(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Fw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ow(n){let e,t=n.extensions&&n.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rp(t.attributes):e=n.indices+":"+Rp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Rp(n.targets[i]);return e}function Rp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kw=new Ne,em=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Pw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ir(this.options.manager):this.textureLoader=new ic(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Hr(r,a,s),As(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ap[s.type],a=ta[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ap[s.type],l=ta[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(x);v||(_=new l(a,m*f,s.count*f/h),v=new zo(_,f/h),t.cache.add(x,v)),p=new Vo(v,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),p=new Pt(_,c,g);if(s.sparse!==void 0){let m=Ap.SCALAR,x=ta[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,C=new x(o[1],v,s.sparse.count*m),R=new l(o[2],y,s.sparse.count*c);a!==null&&(p=new Pt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let T=0,P=C.length;T<P;T++){let S=C[T];if(p.setX(S,R[T*c]),c>=2&&p.setY(S,R[T*c+1]),c>=3&&p.setZ(S,R[T*c+2]),c>=4&&p.setW(S,R[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Gx[d.magFilter]||wn,h.minFilter=Gx[d.minFilter]||Ri,h.wrapS=Wx[d.wrapS]||Gi,h.wrapT=Wx[d.wrapT]||Gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==wn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let p=new nn(_);p.needsUpdate=!0,d(p)}),t.load(Ms.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),As(u,o),u.userData.mimeType=o.mimeType||Bw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Wo,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Go,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Cr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){let u=s[Ze.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],on),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);let h=r.alphaMode||Ep.OPAQUE;if(h===Ep.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ep.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==En&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==En&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==En){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==En&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),As(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hr(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Ow(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xx(new an,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Uw(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],p=o[f],m,x=l[f];if(p.mode===ui.TRIANGLES||p.mode===ui.TRIANGLE_STRIP||p.mode===ui.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Xa(_,x):new Vt(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ui.TRIANGLE_STRIP?m.geometry=Tp(m.geometry,uc):p.mode===ui.TRIANGLE_FAN&&(m.geometry=Tp(m.geometry,jo));else if(p.mode===ui.LINES)m=new Ka(_,x);else if(p.mode===ui.LINE_STRIP)m=new Ar(_,x);else if(p.mode===ui.LINE_LOOP)m=new Za(_,x);else if(p.mode===ui.POINTS)m=new Er(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Fw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),As(m,r),p.extensions&&Hr(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Hr(s,u[0],r),u[0];let d=new Ti;r.extensions&&Hr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Yt(Fr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Pr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),As(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ya(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let x=0,v=d.length;x<v;x++){let y=d[x],C=f[x],R=g[x],T=_[x],P=p[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let S=i._createAnimationTracks(y,C,R,T,P);if(S)for(let M=0;M<S.length;M++)m.push(S[M])}return new $a(r,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,kw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ho:l.length>1?h=new Ti:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),As(h,r),r.extensions&&Hr(i,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ti;i.name&&(r.name=s.createUniqueName(i.name)),As(r,i),i.extensions&&Hr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof nn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];er[r.path]===er.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(er[r.path]){case er.weights:l=Xi;break;case er.rotation:l=qi;break;case er.position:case er.scale:l=Yi;break;default:switch(i.itemSize){case 1:l=Xi;break;case 2:case 3:default:l=Yi;break}break}let h=s.interpolation!==void 0?Dw[s.interpolation]:Sr,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+er[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Qp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof qi?Jp:cu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zw(n,e,t){let i=e.attributes,s=new An;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Qp(ta[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Qp(ta[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Xx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=$p[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return $e.workingColorSpace!==on&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),As(n,e),zw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Nw(n,e.targets,t):n})}function Vw(n,e){let{color:t,name:i}=n.material,s=n.geometry,r=i==="Hair"?e?new Ue(.56,.244,.118):new Ue(.36,.127,.058):t,{color:o,position:a}=s.attributes,c=i.endsWith("Glove")?2:i.endsWith("Skin")||i.endsWith("Lip")?1:i.endsWith("Top")?3:i.endsWith("Trunks")?4:i==="Hair"?1:i.endsWith("Belt")||i==="Piping"?6:i==="Boot"||i==="Ink"?7:i==="Eye"||i==="Iris"||i==="Pupil"||i==="Pin"?8:0,l=new Float32Array(a.count*4);for(let h=0;h<a.count;h++){let u=Math.abs(a.getX(h)),d=a.getY(h),f=a.getZ(h),g=o?.getX(h)??1,_=1,p=1,m=1;if(c===1){let x=(v,y,C,R)=>Math.exp(-(((u-v)/C)**2+((d-y)/R)**2));if(d>1.545&&f>.04){let v=x(.032,1.739,.027,.014),y=x(.05,1.708,.025,.022),C=x(.044,1.642,.07,.033);_+=.19*y-.14*C,m-=.1*y,p-=.09*y;let R=1-(e?.11:.25)*C-.28*v;_*=R,m*=R,p*=R}if(d>1.6&&f<.076){let v=1-.6*Fr.smoothstep(d+(.074-f)*.4,1.68,1.79);_*=v,m*=v,p*=v}}if(c===3||c===4){let x=1+Math.sin(d*131+u*13)*.048+Math.sin(f*100-d*48)*.03;_*=x,m*=x,p*=x}l.set([_*r.r*g,m*r.g*g,p*r.b*g,c],4*h)}return s.deleteAttribute("color"),s.setAttribute("finish",new Pt(l,4)),s}var Hw=`
attribute vec4 skinWeight,skinIndex,finish;
uniform mat4 joints[19];
uniform vec3 handA,handB;
varying vec4 surface;
varying vec3 N,V,rest;
varying vec2 coord;
float shade(vec3 d){
  d.y*=.63;
  return max(0.,1.-dot(d,d)*7.4)*smoothstep(-.13,.05,d.y);
}
void main(){
  ivec4 j=ivec4(skinIndex);
  mat4 m=skinWeight.x*joints[j.x]+skinWeight.y*joints[j.y]+skinWeight.z*joints[j.z]+skinWeight.w*joints[j.w];
  vec3 world=(m*vec4(position,1.)).xyz;
  // Preserve forearm volume near the elbow during a tight guard. Linear
  // blending shortens the local radius where the two bone weights meet.
  if(abs(abs(position.x)-.52)<.172&&position.y>1.27&&position.y<1.65){
    vec3 radial=vec3(0.,position.y-1.475,position.z-.015);
    vec3 bent=mat3(m)*radial;
    float falloff=1.-smoothstep(.065,.172,abs(abs(position.x)-.52));
    float ratio=clamp(length(radial)/max(length(bent),.006)-1.,0.,.56);
    world+=bent*(ratio*.84+.074)*falloff;
  }
  vec4 view=viewMatrix*vec4(world,1.);
  N=mat3(viewMatrix)*mat3(m)*normal;
  V=-view.xyz;
  rest=position;
  surface=finish;
  // Local occlusion and falloff from the overhead fixtures. Compute
  // position-dependent terms once per vertex, not for every fragment.
  surface.rgb*=1.-.245*smoothstep(3.5,23.,dot(world.xz,world.xz));
  surface.rgb*=.62+.38*smoothstep(.018,.24,world.y);
  if(finish.w==1.||finish.w==3.)surface.rgb*=1.-.54*max(shade(handA-world),shade(handB-world));
  if(finish.w==3.){
    float chin=smoothstep(1.385,1.53,position.y)*(1.-smoothstep(.04,.174,abs(position.x)));
    surface.rgb*=1.-.37*chin;
  }
  coord=uv;
  gl_Position=projectionMatrix*view;
}`,Gw=`
uniform sampler2D grain;
uniform float detail,sweat,fill,eyes,bearded,bruise;
varying vec4 surface;
varying vec3 N,V,rest;
varying vec2 coord;
float sat(float x){return clamp(x,0.,1.);}
float gleam(vec3 n,vec3 h,float gloss){
  float a=sat(dot(n,h));float r=a*a;r*=r;r*=r;r*=r;
  float tight=r*r;tight*=tight;
  return mix(r,tight*tight,gloss);
}
vec3 finishLight(vec3 x){
  x=max(x,vec3(0.));
  return sqrt(clamp((x*(2.12*x+.17))/(x*(1.91*x+.84)+.152),0.,1.));
}
void main(){
  // Camera inside the player's brow. Cull only the player's head and collar.
  if(eyes>.5&&rest.y>1.47&&abs(rest.x)<.22)discard;
  vec3 n=normalize(N),v=normalize(V);
  float id=surface.a;
  vec3 base=surface.rgb;
  float rough=.65,shine=.038,wrap=0.,fuzz=.038;
  vec3 glint=vec3(1.);
  float fleck=0.,scalp=0.,whiskers=0.;
  if(id>.5&&id<1.5&&rest.y>1.59){
    // In rest space so that the fade follows the head through the entire animation.
    float x=abs(rest.x);
    float side=smoothstep(-.024,.094,rest.z);
    float border=1.637+side*.12+.036*smoothstep(.054,.13,rest.z);
    border+=.019*smoothstep(.042,.086,x)*(1.-side);
    float ear=smoothstep(.077,.093,x)*(1.-smoothstep(.01,.047,abs(rest.z-.034)));
    float soft=.012+.066*(1.-side);
    float temple=smoothstep(.045,.077,x);
    border+=.009*temple+.006*bearded+.0025*sin(69.*rest.x);
    scalp=smoothstep(border-.014,border+soft,rest.y)*(1.-ear);
    // Stubble softens at the cheek line and stops at the lips.
    float jaw=1.-smoothstep(1.635,1.658+.7*x,rest.y);
    float lip=1.-smoothstep(.021,.031,length(vec2(x,(rest.y-1.658)*2.6)));
    float moustache=(1.-smoothstep(.002,.009,abs(rest.y-1.67+.22*x)))*(1.-smoothstep(.015,.037,x));
    whiskers=(1.-lip)*max(moustache,jaw)*smoothstep(.038,.106,rest.z)*smoothstep(1.57,1.616,rest.y);
    float orbit=1.-smoothstep(.008,.029,length(vec2(x-.035,(rest.y-1.73)*1.45)));
    float cheekbone=1.-smoothstep(.008,.032,length(vec2(x-.053,(rest.y-1.706)*1.3)));
    base*=1.-.29*orbit-.13*cheekbone;
    base=mix(base,base*vec3(.89,.43,.5),bruise*cheekbone);
    base*=1.-.3*(1.-smoothstep(.0,.004,abs(rest.y-1.659)))*(1.-smoothstep(.011,.026,x))*step(.128,rest.z);
  }
  float grainHeight=0.;
  if(detail>.5){
    vec3 noise=texture2D(grain,coord*(id>1.5&&id<2.5?1.1:4.7)).rgb-.5;
    grainHeight=noise.r;
    if(id>.5&&id<1.5){
      float skinNoise=texture2D(grain,coord*1.7).r-.5;
      grainHeight=noise.r*.62+skinNoise*.38;
      scalp=clamp(scalp+scalp*(1.-scalp)*noise.r*3.,0.,1.);
      base*=1.+.55*skinNoise+.38*noise.r;
      float beard=(1.-smoothstep(1.645,1.685,rest.y))*smoothstep(1.57,1.615,rest.y)*smoothstep(.04,.105,rest.z);
      base*=1.-beard*smoothstep(.025,.13,noise.r)*.46;
      float cheek=smoothstep(1.625,1.702,rest.y)*smoothstep(.065,.115,rest.z);
      float temple=1.-smoothstep(.014,.086,abs(rest.y-1.77));
      base*=1.-temple*.13;
      base+=vec3(.028,.003,.001)*cheek*(1.-scalp);
      fleck=smoothstep(.098,.235,grainHeight)*sweat*(.75+cheek);
      grainHeight+=temple*.064*noise.g;
    }else if(id>1.5&&id<2.5){
      vec3 creases=texture2D(grain,coord*vec2(2.4,1.25)).rgb-.5;
      float line=abs(fract(coord.x*2.+.5)-.5);
      float welts=1.-smoothstep(.004,.018,abs(line-.059));
      float stitch=welts*smoothstep(.36,.65,fract(coord.y*57.));
      float grip=1.-smoothstep(.90,.97,abs(rest.x));
      float pleat=grip*creases.r*.43;
      base*=1.+creases.g*.53+noise.r*.36-.41*welts+.46*stitch+pleat;
      float wear=smoothstep(.96,1.013,abs(rest.x));
      base=mix(base,base*.85+vec3(.036,.026,.018),wear*smoothstep(.03,.22,noise.r));
      float inset=abs(abs(rest.x)-.839+.011*rest.z);
      float welt=1.-smoothstep(.0004,.002,inset);
      base*=1.-.55*welt;
      grainHeight=.85*creases.g+.65*noise.r+.033*stitch-.082*welt;
    }else if(id>2.5&&id<4.5){
      vec3 fold=texture2D(grain,coord*.94).rgb-.5;
      base*=1.+fold.g*.64+noise.b*.51;
      grainHeight=noise.b*.84+fold.g*.71;
      if(id<3.5&&rest.y>1.07){
        float pull=sin(rest.y*118.+abs(rest.x)*24.+fold.r*2.);
        float folds=1.-smoothstep(.03,.21,abs(rest.y-1.21));
        float seam=1.-smoothstep(.0015,.005,abs(abs(rest.x)-.143+.2*(rest.y-1.29)));
        base*=1.+.115*pull*folds-.21*seam;
        grainHeight+=.12*folds*pull-.082*seam;
      }
    }else if(id>4.5&&id<5.5){
      base*=1.08+noise.r*1.38;grainHeight=noise.r*1.7;
    }
    // A small surface gradient gives the leather and fabric real relief.
    vec3 x=dFdx(-V),y=dFdy(-V);
    vec3 r1=cross(y,n),r2=cross(n,x);
    float area=dot(x,r1);
    float intensity=id<1.5?.00042:id<2.5?.00097:.00069;
    vec3 slope=dFdx(grainHeight)*r1+dFdy(grainHeight)*r2;
    n=normalize(n-intensity*sign(area)*slope/max(1.e-6,abs(area))+
      vec3(grainHeight,noise.g,noise.b)*.173);
  }
  if(id>.5&&id<1.5){
    if(rest.y>1.069&&rest.y<1.54){
      float x=abs(rest.x),h=rest.y;
      float center=1.-smoothstep(.0,.017,x);
      float under=1.-smoothstep(.002,.021,abs(h-1.324-.89*(x-.073)*(x-.073)));
      float core=(1.-smoothstep(.06,.11,x))*smoothstep(1.08,1.15,h)*(1.-smoothstep(1.29,1.325,h));
      float ribs=1.-smoothstep(.001,.017,abs(mod(h-1.103+.06*x,.068)-.015));
      float oblique=1.-smoothstep(.001,.014,abs(x-.071-.175*(h-1.13)));
      float front=smoothstep(.024,.088,rest.z);
      base*=1.-front*(.16*under*(1.-smoothstep(.104,.176,x))+.105*core*(ribs+oblique));
      base*=1.-.118*center-.24*(1.-smoothstep(1.069,1.089,h));
    }
    wrap=.166;rough=.52-.19*sweat;shine=.078+.143*sweat+.57*fleck;
    fuzz=.085;glint=vec3(1.,.91,.82);
    base=mix(base,vec3(.009,.006,.004)*(1.+grainHeight*2.8),scalp);
    whiskers=sat(whiskers*(.46+.55*bearded+grainHeight*2.5));
    base=mix(base,vec3(.012,.006,.004),whiskers);
    shine*=1.-whiskers*.78;
    wrap*=1.-scalp;shine*=1.-.91*scalp;fuzz*=1.-.82*scalp;rough+=.32*scalp;
  }else if(id>1.5&&id<2.5){
    rough=.22+grainHeight*.24;shine=.39+.67*grainHeight;fuzz=.075;
  }else if(id>2.5&&id<4.5){
    rough=id<3.5?.78:.45;shine=id<3.5?.024:.086;fuzz=.057;
    if(rest.y<1.07&&rest.y>.731&&fill>.9){
      float h=rest.y, x=abs(rest.x);
      float slash=h+.44*x-.21*rest.z;
      float weave=sin(415.*slash)*sin(395.*(h-.45*x));
      float seam=1.-smoothstep(.0006,.003,min(abs(h-1.026),abs(h-.755)));
      float mark=smoothstep(.134,.163,x)*(1.-smoothstep(.003,.005,abs(slash-.917)));
      float flash=step(.46,fract(18.*slash))*smoothstep(.09,.18,x);
      base*=1.+.12*weave+.28*flash-.59*seam;
      base+=vec3(.41,.43,.48)*mark;
      shine+=.054*flash;
    }
    glint=mix(vec3(.75),sqrt(max(vec3(0.),base)),.62);
    float piping=1.-smoothstep(.001,.004,abs(abs(rest.x)-.268));
    float collar=1.-smoothstep(.002,.005,abs(rest.y-1.531));
    base*=1.-.31*max(piping,collar);
    shine+=.019*collar;
  }else if(id>4.5&&id<5.5){
    rough=.77;shine=.019;fuzz=.026;
  }else if(id>5.5&&id<6.5){
    shine=.082;rough=.54;fuzz=.08;
    base*=.88+.12*sin(260.*coord.x);
  }else if(id>6.5&&id<7.5){shine=.083;rough=.39;}
  else if(id>7.5){shine=.32;rough=.21;}
  // Warm overhead key, cool edge light, muted canvas bounce.
  vec3 key=mat3(viewMatrix)*vec3(-.482,.73,.485);
  vec3 back=mat3(viewMatrix)*vec3(.533,.538,-.653);
  vec3 top=mat3(viewMatrix)*vec3(.14,.98,-.14);
  vec3 warm=vec3(1.0,.848,.702),cool=vec3(.58,.774,1.);
  float kd=sat((dot(n,key)+wrap)/(1.+wrap));
  float bd=sat(dot(n,back));
  float f=1.-sat(dot(n,v));f*=f;
  float sky=sat(dot(n,top));
  vec3 direct=warm*kd*1.23+cool*bd*1.32+vec3(.22,.21,.19)*sky;
  vec3 bounce=vec3(.157,.175,.202)*(.78+.22*dot(n,top))*fill;
  vec3 diffuse=base*(bounce+direct);
  diffuse+=vec3(.11,.018,.008)*wrap*sat(.75-abs(dot(n,key)));
  float gloss=1.-rough;
  vec3 spec=warm*gleam(n,normalize(v+key),gloss)*kd+
    cool*gleam(n,normalize(v+back),gloss)*bd*1.56;
  // Reflection of the narrow overhead strip along the shoulders and the leather.
  vec3 refl=reflect(-v,n);
  float strip=sat(dot(refl,top));
  strip*=strip;strip*=strip;strip*=strip;strip*=strip;
  strip*=1.-smoothstep(.012,.035+rough*.38,abs(dot(refl,mat3(viewMatrix)*vec3(0.,.14,.99))));
  float edge=sat(dot(n,vec3(.82,.32,-.49)));
  vec3 lateral=mat3(viewMatrix)*vec3(.975,.2,0.);
  vec3 ringside=mix(vec3(.22,.43,1.),vec3(1.,.23,.11),smoothstep(-.5,.5,dot(n,lateral)));
  vec3 light=diffuse+glint*spec*shine+f*fuzz*(.36+direct);
  light+=cool*(strip*shine*1.46+edge*edge*f*f*.35);
  light+=ringside*f*f*sat(.18+n.y)*(.23+shine*.6);
  light+=warm*wrap*.086*f*(1.-kd);
  light+=vec3(.41,.50,.6)*sat(.17+n.y)*f*f*.17;
  gl_FragColor=vec4(finishLight(light),1.);
}`;function Yx(n,e,t){let i=[],s,r=!1;n.traverse(_=>{_.isSkinnedMesh&&(r||=_.material.name==="NorthSkin",s??=_.skeleton,i.push(Vw(_,t)))});let o=Vx(i);if(!o||s.bones.length!==19)throw Error("Unexpected fighter rig");let a=s.bones.map(()=>new Ne),c=s.bones.map((_,p)=>({name:_.name,parent:s.bones.indexOf(_.parent),origin:new L().setFromMatrixPosition(s.boneInverses[p].clone().invert())})),l={grain:{value:e},joints:{value:a},handA:{value:new L},handB:{value:new L},bruise:{value:0},bearded:{value:t?0:r?1:.15},eyes:{value:0},detail:{value:1},sweat:{value:.46},fill:{value:t?.86:1}},h=new Kt({uniforms:l,vertexShader:Hw,fragmentShader:Gw}),u=new Vt(o,h);u.frustumCulled=!1;let d=new L,f=new L;function g(_,p,m,x=!1){l.bruise.value=Math.min(1,p.wear*.045),l.eyes.value=+x,l.detail.value=m,l.sweat.value=t?.18:Math.min(.85,.46+p.wear*.015),l.handA.value.copy(_.gloves[0]),l.handB.value.copy(_.gloves[1]);for(let v=0;v<c.length;v++){let{name:y,parent:C,origin:R}=c[v],T=_.bones[y];C<0?d.copy(_.hip):d.copy(R).applyMatrix4(a[C]),f.copy(R).applyQuaternion(T),a[v].makeRotationFromQuaternion(T).setPosition(d.sub(f))}}return{mesh:u,apply:g}}var Ww=`
varying vec2 tex;
varying vec3 world;
void main(){
 tex=uv;
 world=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Xw=`
varying vec2 tex;
varying vec3 world;
uniform sampler2D cloth,grain;
uniform float detail;
void main(){
 vec3 baked=texture2D(cloth,tex).rgb;
 float rough=clamp(baked.g,.12,.92);
 float fabric=texture2D(grain,tex*17.).b-.5;
 vec3 ray=normalize(cameraPosition-world);
 float spread=.24+rough*.78;
 // Resolve individual warp and weft only while the grid fits on screen.
 vec2 thread=world.xz*830.;
 float closeView=1.-smoothstep(1.5,5.6,max(fwidth(thread.x),fwidth(thread.y)));
 vec2 weave=sin(thread)*closeView*detail;
 float height=baked.b-.5;
 vec3 n=normalize(vec3(.16*fabric+.052*weave.x,1.,detail*.22*height+.048*weave.y));
 vec3 h=normalize(ray+normalize(vec3(-.55,1.,-.48)));
 float sheen=pow(max(dot(n,h),.0),20./spread);
 float cone=1.-smoothstep(.04,.55,length(tex-.5));
 float value=baked.r*(.485+.43*cone)*(.94+.46*fabric*detail+.052*weave.x*weave.y);
 vec3 result=vec3(.80,.885,.99)*value+sheen*vec3(.092,.104,.124)*(1.15-rough)*cone;
 // Screen-printed perimeter markings, worn through to the canvas.
 vec2 planar=abs(world.xz);
 float dist=max(max(planar.x,planar.y),dot(planar,vec2(.70710678)));
 float aa=max(.002,fwidth(dist));
 float stripe=1.-smoothstep(.027,.027+aa,abs(dist-3.91));
 stripe+=1.-smoothstep(.008,.008+aa,abs(dist-3.83));
 float centre=1.-smoothstep(.018,.018+aa,abs(dist-1.2));
 float corners=smoothstep(3.92,4.,abs(world.z));
 vec3 pigment=mix(vec3(.46,.54,.61),mix(vec3(.42,.086,.059),vec3(.052,.21,.39),step(0.,world.z)),corners);
 float mask=clamp(stripe*.63+centre*.29+corners*.56,0.,1.)*smoothstep(.11,.7,baked.g+fabric);
 result=mix(result,pigment*(.85+fabric),mask);
 gl_FragColor=vec4(result,1.);
}`;function qw(){let n=new Rr(1,1),e=new Kt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st; varying float density;
   void main(){
     st=uv*2.-1.;
     density=instanceMatrix[2].y;
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec2 st; varying float density;
   void main(){
     float f=max(0.,1.-dot(st,st));
     gl_FragColor=vec4(.008,.009,.012,density*f*f*f);
   }`}),t=new _s(n,e,24);t.frustumCulled=!1,t.instanceMatrix.setUsage(dc);let i=new Ne,s=0;function r(a,c,l,h,u,d){let f=Math.cos(u),g=Math.sin(u);i.set(l*f,-h*g,0,a,0,0,d,.002,-l*g,-h*f,0,c,0,0,0,1),t.setMatrixAt(s++,i)}function o(a){s=0;for(let[c,l]of a.poses.entries()){let h=a.f[c].yaw;for(let u of l.boots){let d=u.x+.056*Math.sin(h),f=u.z+.056*Math.cos(h);r(d,f,.33,.65,h,u.y>.101?.44:.96),r(d+.05,f+.038,.58,.92,h,.48)}r(l.hip.x+.09,l.hip.z+.11,1.08,1.67,h,.44),r(l.body.x+.28,l.body.z+.37,1.43,1.79,h,.39),r(l.head.x+.39,l.head.z+.46,1.19,1.25,h,.22),r(l.hip.x-.31,l.hip.z-.22,1.64,1.36,h,.26)}t.instanceMatrix.needsUpdate=!0}return{mesh:t,update:o}}function Kx(n,e,t){let i=new Kt({vertexShader:Ww,fragmentShader:Xw,side:ln,uniforms:{grain:{value:t.Grain},cloth:{value:t.Cloth},detail:{value:1}}}),s=qw();return n.add(s.mesh,e),e.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=o.name;a==="Canvas"?r.material=i:a==="Fence"?r.material=new En({map:t.Wire,color:6714495,alphaTest:.32,side:cn}):r.material=new Kt({uniforms:{tint:{value:o.color},grain:{value:t.Grain}},vertexShader:"varying float depth;varying vec3 n;varying vec2 t;void main(){depth=-(modelViewMatrix*vec4(position,1.)).z;n=normalMatrix*normal;t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 tint;uniform sampler2D grain;varying float depth;varying vec3 n;varying vec2 t;
       void main(){
         if(depth<.58)discard;
         float fold=texture2D(grain,t*2.).g-.5;
         float key=max(dot(normalize(n+vec3(.08*fold,.21*fold,0.)),vec3(-.46,.84,.29)),.0);
         float stitch=step(.55,fract(t.y*67.))*(1.-smoothstep(.004,.009,abs(fract(t.x*2.)-.5)));
         vec3 c=sqrt(tint)*(.28+.74*key+.47*fold)+.12*stitch+vec3(.18,.21,.23)*pow(key,12.);
         gl_FragColor=vec4(c,1.);
       }`})}),(r,o)=>{s.update(r),i.uniforms.detail.value=o}}async function Zx(n){let e=new Qh({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",stencil:!1}),t=new Yt(49,1,.026,64),i=new Wa,s=new au,r=new Ir,o={},[a]=await Promise.all([Promise.all(["South","North","Official","Cage","Bay"].map(async x=>(await s.loadAsync("./art/"+x+".glb?v=5e33fcced6bd")).scene)),Promise.all(["Wire","Cloth","Grain","Terrace"].map(async x=>{let v=await r.loadAsync("./art/"+x+(x==="Wire"?".png":".webp")+"?v=5e33fcced6bd");v.flipY=!1,v.wrapS=v.wrapT=Gi,(x==="Wire"||x==="Terrace")&&(v.colorSpace=zt),v.anisotropy=x==="Grain"?1:Math.min(4,e.capabilities.getMaxAnisotropy()),x==="Wire"&&v.repeat.set(1.22,1.22),o[x]=v}))]),c=kx(i,a[4],o.Terrace),l=Kx(i,a[3],o),h=a.slice(0,3).map((x,v)=>Yx(x,o.Grain,v===2));h.forEach(x=>i.add(x.mesh));let u=ct(),d=ct(),f,g=0,_=1,p=new iu;e.extensions.has("KHR_parallel_shader_compile")?await e.compileAsync(i,t):e.compile(i,t);function m(x){let v=performance.now(),y=innerWidth/innerHeight;g&&x.delta>0&&p.frame((v-g)*.001),g=v;let C=p.size(innerWidth,innerHeight,devicePixelRatio),R=p.detail,T=Math.max(1,Math.round(innerHeight*C)),P=Math.max(1,Math.round(innerWidth*C));if((n.width!==P||n.height!==T)&&e.setSize(P,T,!1),t.aspect=y,R!==_){for(let F of[o.Cloth,o.Wire])F.anisotropy=R?Math.min(4,e.capabilities.getMaxAnisotropy()):1,F.needsUpdate=!0;_=R}let S=_p(x,y);l(x,R);for(let F=0;F<3;F++)h[F].apply(x.poses[F],x.f[F],R,F===0&&S.shot==="eyes");let E=!f||f!==S.shot||S.shot==="eyes"?1:1-Math.exp(-Math.min(.18,x.delta)*(f==="ref"?9:29));f=S.shot,d.lerp(S.eye,E),u.lerp(S.at,E),t.position.copy(d),t.lookAt(u),f==="eyes"&&t.rotateZ(.055*x.f[0].sway+.057*x.f[0].tilt),t.fov+=(S.fov-t.fov)*E,t.updateProjectionMatrix();let G=x.f[2].pos;h[2].mesh.visible=x.phase!=="fight"||!x.f.slice(0,2).some(F=>{let W=F.pos.clone().setY(1.4).sub(d),j=Fr.clamp(G.clone().setY(1.4).sub(d).dot(W)/W.lengthSq(),0,1),H=W.multiplyScalar(j).add(d);return H.y<2.05&&Math.hypot(H.x-G.x,H.z-G.z)<.54}),c(x,t,T,R&&C>=.77),e.render(i,t)}return m.reduce=()=>p.reduce(),m}function jx(n){if(!n)return Object.assign(()=>{},{active(){}});let{sampleRate:e}=n,t=n.createGain(),i=n.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=8,i.ratio.value=5,i.attack.value=.003,i.release.value=.17,t.gain.value=0,t.connect(i).connect(n.destination);let s=n.createConvolver(),r=n.createGain(),o=n.createBuffer(2,Math.floor(e*.86),e);for(let T=0;T<2;T++){let P=o.getChannelData(T),S=0;for(let M=Math.floor(.03*e);M<P.length;M++)S=.68*S+.32*(Math.random()*2-1),P[M]=S*Math.exp(-M*7.4/e);for(let M of[.036,.057,.097,.116])P[Math.floor(e*(M+T*.0027))]+=.7}s.buffer=o,s.connect(r).connect(t),r.gain.value=.23;let a=n.createBuffer(1,Math.floor(e*.93),e),c=a.getChannelData(0);for(let T=0;T<c.length;T++)c[T]=Math.random()*2-1;let l=!1,h,u,d=-10,f=!1,g=n.createGain();g.connect(t),g.gain.value=.068;async function _(T){let P=await fetch("./audio/"+T+".mp3");if(!P.ok)throw Error(T);return n.decodeAudioData(await P.arrayBuffer())}function p(){if(!l||!h||f)return;let T=n.createBufferSource();T.buffer=h,T.loop=!0,T.connect(g),T.start(),h=null}_("stands").then(T=>{h=T,p()}).catch(()=>{}),_("roar").then(T=>u=T).catch(()=>{});function m(T){let P=n.currentTime;if(!u||!l||P-d<(T>.52?.32:1.6))return;d=P;let S=n.createBufferSource(),M=n.createGain();S.buffer=u,S.playbackRate.value=.93+Math.random()*.16,M.gain.value=T,S.connect(M).connect(t),S.start(P+.1)}function x(T,P,S,M,E,G){let F=n.createGain(),W=n.createStereoPanner();F.gain.setValueAtTime(1e-5,E),F.gain.linearRampToValueAtTime(P,E+S),F.gain.exponentialRampToValueAtTime(1e-5,E+M),W.pan.value=G,T.connect(F).connect(W),W.connect(t),W.connect(s)}function v(T,P,S,M=.002,E=.58,G=0,F=0){let W=n.currentTime+F,j=n.createBufferSource(),H=n.createBiquadFilter();H.type="bandpass",H.Q.value=.86,H.frequency.setValueAtTime(T,W),H.frequency.exponentialRampToValueAtTime(T*E,W+S),j.buffer=a,j.connect(H),x(H,P,M,S,W,G),j.start(W,Math.random()*.23,S)}function y(T,P,S,M=1,E=0){let G=n.currentTime+E,F=n.createOscillator();F.frequency.setValueAtTime(T,G),F.frequency.exponentialRampToValueAtTime(T*M,G+S),x(F,P,.003,S,G,0),F.start(G),F.stop(G+S+.01)}function C(T){v(4600,.26,.105,.001,.35,0,T);for(let[P,S]of[718,720.7,1156,1526,2087,2873,3790].entries())y(S,.105/(1+P*.49),2.9-P*.31,.999,T)}function R(T,P){let S=.93+Math.random()*.15;if(T==="bell"&&C(0),T==="swing"&&(v(440*S,.13,.23,.059,3.2,P*.46),v(1490*S,.066,.32,.031,.56,P*.13,.025)),T==="step"&&(v(1540*S,.081,.21,.016),y(108*S,.04,.104,.54)),T==="hit"){let M=Math.min(1,P*.69);y(156*S,.36*M,.23,.37),v(674*S,.79*M,.173),v(3850*S,.46,.091),v(294*S,.7*M,.24,.007,.76,0,.017),M>.64&&m(.12*M)}T==="block"&&(v(1210,.5,.167),v(4800,.21,.08),y(207,.12,.103,.48)),T==="count"&&(m(.56),v(178,.88,.56,.011,.5,0,.32),y(114,.23,.41,.4,.34)),(T==="warning"||T==="break")&&(v(2400,.15,.135),v(1620,.13,.1,.003,.57,0,.13)),T==="result"&&(f=!0,m(.68),["KO","TKO"].includes(P.method)&&(C(.12),C(.48),C(.84)),g.gain.setTargetAtTime(0,n.currentTime+4,1),t.gain.setTargetAtTime(0,n.currentTime+6,.6))}return R.active=T=>{l=T,t.gain.setTargetAtTime(T?1:0,n.currentTime,.018),T&&p()},R}async function Jx(n,e){let t=await Zx(n),i=jx(e),s=new ou(i);return{get phase(){return s.phase},get finished(){return s.phase==="end"&&s.elapsed>9},get done(){return s.phase==="end"},setControl:r=>s.setControl(r),setView:r=>s.setView(r),zoom:r=>s.zoom(r),orbit:(r,o,a)=>s.orbit(r,o,a),reduce:()=>t.reduce?.(),pause:()=>{i.active(!1),s.pause()},resume:()=>{i.active(!0),s.resume()},input:r=>s.accept(r),draw(r,o){s.delta=o,s.tick(o),t(s)}}}function Yw(n,e){let t=Math.hypot(n,e),i=Math.min(1,Math.max(0,(t-.13)/.87)),s=t?i/t:0;return{side:-n*s,forward:-e*s}}function $x(n,e){let t=n.querySelector("#stick"),i=n.querySelector("#knob"),s=new Map([...n.querySelectorAll("button")].map(p=>[p.dataset.key,p])),r=new Map,o=null,a,c=0,l=0,h=1,u=p=>[...r.values()].includes(p);function d(p){let m=o===null?Number(u("ArrowRight"))-Number(u("ArrowLeft")):c,x=o===null?Number(u("ArrowDown"))-Number(u("ArrowUp")):l,v=24/Math.max(1,Math.hypot(m,x));i.style.transform="translate("+m*v/.51+"%,"+x*v/.51+"%)",t.classList.toggle("active",o!==null||!!(m||x));for(let[C,R]of s)R.classList.toggle("active",u(C));let y={...gi(),touch:!0,...Yw(m,x),guard:u("A"),lead:1,steer:Number(u("E"))-Number(u("Q"))};if(y.run=!y.guard&&y.forward>.78&&Math.hypot(m,x)>.96,y.guard){let{side:C,forward:R}=y;y.sway=C,y.duck=Math.max(0,R),y.pull=Math.max(0,-R),y.side*=.43,y.forward*=.82}(p==="X"||p==="Y"||p==="Z")&&(y.attack={kind:{X:"jab",Y:"cross",Z:"hook"}[p],hand:p==="Z"?h:p==="X"?1:-1,level:y.guard&&p!=="Z"?"body":"head"},y.guard&&p==="Z"&&(y.attack.kind="uppercut"),p==="Y"&&!y.guard&&y.forward>.53&&(y.attack.kind="overhand"),p==="Z"&&!y.guard&&y.forward<-.48&&(y.attack.kind="check"),p==="Z"&&(h=-h)),e(y)}function f(p){o===p.pointerId&&(c=(p.clientX-a.x)/a.radius,l=(p.clientY-a.y)/a.radius,d())}function g(p){if(p===o)o=null,c=l=0;else if(!r.delete(p))return;d()}function _(){r.clear(),o=null,c=l=0,i.style.transform="",t.classList.remove("active");for(let p of s.values())p.classList.remove("active")}n.addEventListener("contextmenu",p=>p.preventDefault()),n.addEventListener("pointerdown",p=>{if(p.button!==0||n.hidden)return;let m=p.target.closest("#stick,button");if(m&&(p.preventDefault(),!(m===t&&o!==null)))if(m.setPointerCapture(p.pointerId),m===t){let x=t.getBoundingClientRect();a={x:x.left+x.width/2,y:x.top+x.height/2,radius:x.width*.32},o=p.pointerId,f(p)}else{let x=m.dataset.key,v=u(x);r.set(p.pointerId,x),d(v?null:x)}}),t.addEventListener("pointermove",f);for(let p of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(p,m=>g(m.pointerId));return window.addEventListener("keydown",p=>{if(n.hidden||p.altKey||p.metaKey||p.ctrlKey)return;let m=p.code.startsWith("Key")?p.code.slice(3):p.code;if(!s.has(m)&&!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Q","E"].includes(m)||(p.preventDefault(),p.repeat||r.has(p.code)))return;let x=u(m);r.set(p.code,m),d(x?null:m)}),window.addEventListener("keyup",p=>g(p.code)),{clear:_,show(p){_(),n.hidden=!p}}}function Qx(n,e,t){let i=new Map,s,r=0;function o(){let[a,c]=i.values();return Math.hypot(a.x-c.x,a.y-c.y)}n.addEventListener("pointerdown",a=>{if(!(a.button!==0||i.size>=2)&&(n.setPointerCapture(a.pointerId),i.set(a.pointerId,{x:a.clientX,y:a.clientY,length:0,t:a.timeStamp}),i.size===2)){r=o(),s=null;for(let c of i.values())c.pinch=!0}}),n.addEventListener("pointermove",a=>{let c=i.get(a.pointerId);if(!c)return;let l=a.clientX-c.x,h=a.clientY-c.y;if(c.length+=Math.hypot(l,h),c.x=a.clientX,c.y=a.clientY,i.size===2){let u=o();u>9&&r>9&&t(u/r),r=u}else!c.pinch&&c.length>3&&e(-l*5.6/n.clientWidth,h*1.4/n.clientHeight,!1)}),n.addEventListener("pointerup",a=>{let c=i.get(a.pointerId);c&&(!c.pinch&&c.length<9&&a.timeStamp-c.t<270?s&&c.t-s.t<350&&Math.hypot(c.x-s.x,c.y-s.y)<46?(e(0,0,!0),s=null):s=c:s=null,i.delete(a.pointerId))}),n.addEventListener("wheel",a=>{a.preventDefault(),t(Math.exp(-a.deltaY*(a.deltaMode===1?.033:.0017)))},{passive:!1});for(let a of["pointercancel","lostpointercapture"])n.addEventListener(a,c=>{i.delete(c.pointerId)&&(s=null)});return()=>{i.clear(),s=null}}var fi=n=>document.querySelector(n),iy=fi("video"),tm=fi("#action"),ey=fi("main"),Kw=fi("#hint"),sy=fi("canvas"),di=fi("#manual"),nm=fi("#switch"),ry=fi("#touchStart"),oy=fm(fi("#cover")),ay=null,Li=!1,xt,Pi=gi(),mc,ty,na=0,lu=0,tr=!1,je="title",Gr=!1,ny=!1,gc=pm(()=>xt);function On(n="",e="",t=""){Kw.textContent=n,tm.hidden=!e,tm.textContent=e,ey.hidden=!n&&!e,ey.className=je==="choose"?"home choose":t,je!=="choose"&&je!=="title"&&oy.stop(),ry.hidden=je!=="choose"&&je!=="retry",iy.style.opacity=t==="guide"?"1":"0"}function ia(){mc??=window.AudioContext?new AudioContext:null,mc?.resume().catch(()=>{}),oy.enable(mc)}document.addEventListener("pointerdown",()=>{je==="title"&&ia()},{once:!0});function Es(){cy(),gc.visible(!1),Li&&xt?.pause?.(),je==="touch"&&nr.clear(),Li=!1,Pi=gi(),lu=0}function im(){Li=!0,na=performance.now(),xt.resume?.(),xt.setControl?.(je==="touch"),gc.visible(!0)}function Zw(n,e){if(je!=="camera"||di.open||document.hidden||xt?.done)return;if(!tr){On(n.hint||"\uACBD\uAE30 \uC900\uBE44 \uC911","","guide");return}if(n.pending){Es(),On(n.hint,"\uB2E4\uC2DC \uC5F0\uACB0","guide");return}if(!n.input){Li&&n.stalled&&xt.reduce?.(),Es(),On(n.hint,"","guide");return}Li||(On(),im()),Pi=n.input,lu=e,xt.input(Pi),ay?.attack(Pi.attack);let t=performance.now();!$n.worker&&t-na>=8&&dy(t)}var nr=$x(fi("#pad"),n=>{je!=="touch"||di.open||document.hidden||xt?.done||!tr||(Gr&&(Gr=!1,On(),im(),n.attack=null),Li&&(Pi=n,xt.input(n)))}),cy=Qx(sy,(n,e,t)=>{!Li||di.open||xt.done||((je==="touch"||t)&&xt.orbit?.(n,e,t),t&&gc.magnify(1))},n=>{Li&&!di.open&&!xt.done&&gc.magnify(n)}),$n=new ml(iy,Zw,n=>{je==="camera"&&(Es(),je="retry",nr.show(!1),On(n,"\uB2E4\uC2DC \uC5F0\uACB0","retry"))});function ly(){ty||(ty=jw().catch(n=>{je="error",$n.close(),Es(),nr.show(!1),On("3D \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uC138\uC694","\uB2E4\uC2DC \uD50C\uB808\uC774")}))}async function jw(){xt=await Jx(sy,mc),xt.pause?.(),je==="camera"&&xt.draw(gi(),0),tr=!0,je==="touch"&&_c(),requestAnimationFrame(fy)}function hy(){ia(),Es(),nr.show(!1),je="camera",Gr=!1,On("\uCE74\uBA54\uB77C \uC5F0\uACB0 \uC911"),$n.connect(),ly()}function uy(){Es(),je="touch",$n.close(),Gr=!1,On("\uACBD\uAE30 \uC900\uBE44 \uC911"),tr?_c():ly()}function _c(){di.open||document.hidden||(nr.show(!0),Gr?(xt.pause?.(),xt.draw(Pi,0)):(On(),im(),xt.input(Pi)))}function sm(){je!=="touch"||!Li||xt.done||(Es(),Gr=!0,On("\uC870\uC791\uD558\uBA74 \uACC4\uC18D\uD569\uB2C8\uB2E4","","notice"))}document.addEventListener("visibilitychange",()=>{je==="camera"&&(document.hidden&&Es(),$n.visible()),document.hidden?sm():(mc?.resume().catch(()=>{}),je==="touch"&&tr&&!Li&&_c())});window.addEventListener("blur",sm);window.addEventListener("pagehide",()=>{sm(),$n.stream&&$n.error("\uCE74\uBA54\uB77C\uB97C \uB2E4\uC2DC \uC5F0\uACB0\uD558\uC138\uC694")});window.addEventListener("pageshow",n=>{n.persisted&&je==="touch"&&tr&&_c()});window.addEventListener("resize",()=>{je!=="touch"||!tr||di.open||(cy(),nr.clear(),Pi=gi(),xt.input(Pi),Gr&&xt.draw(Pi,0))});tm.onclick=()=>{if(je==="title"){ia(),je="choose",On("","\uCE74\uBA54\uB77C \uC5F0\uACB0");return}if(je==="end"||je==="error"){location.reload();return}hy()};ry.onclick=()=>{ia(),uy()};fi("#help").onclick=()=>{ia(),(je==="touch"||je==="camera")&&(Es(),nr.show(!1)),nm.hidden=!["camera","touch"].includes(je),nm.textContent=je==="touch"?"\uCE74\uBA54\uB77C \uC5F0\uACB0":"\uC870\uC774\uC2A4\uD2F1\uC73C\uB85C \uD50C\uB808\uC774",di.showModal(),di.scrollTop=0};fi("#close").onclick=()=>di.close();di.addEventListener("close",()=>{je==="touch"&&tr?_c():je==="camera"&&$n.stream&&$n.visible(),na=performance.now()});nm.onclick=()=>{di.close(),je==="touch"?hy():(ia(),uy())};function dy(n){if(Li&&!document.hidden&&!di.open)if(je==="camera"&&!xt.done&&performance.now()-$n.lastSample>340)$n.pause();else{let e=xt.phase;xt.draw(Pi,Math.max(0,Math.min(.12,(n-na)/1e3))),e!=="fight"&&xt.phase==="fight"&&$n.tracker.flush(),ay?.submit(lu,xt.phase),lu=0,xt.done&&!ny&&(ny=!0,je="end",gc.visible(!1),nr.show(!1),$n.close(),On(),setTimeout(()=>On("","\uB2E4\uC2DC \uD50C\uB808\uC774","verdict"),8500))}na=n}function fy(n){(je!=="camera"||n-na>=6)&&dy(n),xt?.finished||requestAnimationFrame(fy)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
