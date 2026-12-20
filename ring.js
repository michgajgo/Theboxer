var Cy=Object.defineProperty;var mu=(n,e)=>()=>(n&&(e=n(n=0)),e);var Iy=(n,e)=>{for(var t in e)Cy(n,t,{get:e[t],enumerable:!0})};function vm(n,e,t,i){if(n.length!==2||e.length!==1||!t||!i)return n;let{originX:s,originY:r,width:o,height:a}=e[0].boundingBox,c=s+o*.5,l=r+a*.5;if(!(o>0&&a>0))return n;let h=n.map(({p:d})=>{let f=(d[0].x*t-c)/o,g=(d[0].y*i-l)/a,_=(d[11].x+d[12].x)*t*.5,m=Math.abs(d[11].x-d[12].x)*t/o,p=((d[11].y+d[12].y)*.5-d[0].y)*i/a,v=Math.hypot(f,g)+.45*Math.abs(p-.78)+.32*Math.abs(m-1.64);return{mid:_,score:v,near:Math.abs(f)<.76&&Math.abs(g)<.92&&Math.abs(_-c)<o*1.18}});if(!h.every(d=>d.near)||Math.abs(h[0].mid-h[1].mid)>o*.84)return n;let u=h[0].score<h[1].score?0:1;return h[u].score<1.1?[n[u]]:n}var Mm=mu(()=>{});function or(){throw Error("Invalid UTF8")}function bm(n,e){return e=String.fromCharCode.apply(null,e),n==null?e:n+e}function Dg(n){if(Ny)n=(Uy||=new TextEncoder).encode(n);else{let t=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var e=n.charCodeAt(s);if(e<128)i[t++]=e;else{if(e<2048)i[t++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[t++]=e>>18|240,i[t++]=e>>12&63|128,i[t++]=e>>6&63|128,i[t++]=63&e|128;continue}s--}e=65533}i[t++]=e>>12|224,i[t++]=e>>6&63|128}i[t++]=63&e|128}}n=t===i.length?i:i.subarray(0,t)}return n}function Ru(n){return!!Ju&&!!ga&&ga.brands.some((({brand:e})=>e&&e.indexOf(n)!=-1))}function ri(n){var e;return(e=eo.navigator)&&(e=e.userAgent)||(e=""),e.indexOf(n)!=-1}function Ps(){return!!Ju&&!!ga&&ga.brands.length>0}function xu(){return Ps()?Ru("Chromium"):(ri("Chrome")||ri("CriOS"))&&!(!Ps()&&ri("Edge"))||ri("Silk")}function Vc(n){return Vc[" "](n),n}function Oy(n){let e=n.length,t=3*e/4;t%3?t=Math.floor(t):"=.".indexOf(n[e-1])!=-1&&(t="=.".indexOf(n[e-2])!=-1?t-2:t-1);let i=new Uint8Array(t),s=0;return(function(r,o){function a(l){for(;c<r.length;){let h=r.charAt(c++),u=ha[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return l}Ng();let c=0;for(;;){let l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==t?i.subarray(0,s):i}function Ng(){if(!ha){ha={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let t=0;t<5;t++){let i=n.concat(e[t].split(""));Ug[t]=i;for(let s=0;s<i.length;s++){let r=i[s];ha[r]===void 0&&(ha[r]=s)}}}}function Tm(n){if(!Og){var e;e===void 0&&(e=0),Ng(),e=Ug[e];var t=Array(Math.floor(n.length/3)),i=e[64]||"";let c=0,l=0;for(;c<n.length-2;c+=3){var s=n[c],r=n[c+1],o=n[c+2],a=e[s>>2];s=e[(3&s)<<4|r>>4],r=e[(15&r)<<2|o>>6],o=e[63&o],t[l++]=a+s+r+o}switch(a=0,o=i,n.length-c){case 2:o=e[(15&(a=n[c+1]))<<2]||i;case 1:n=n[c],t[l]=e[n>>2]+e[(3&n)<<4|a>>4]+o+i}return t.join("")}for(e="",t=0,i=n.length-10240;t<i;)e+=String.fromCharCode.apply(null,n.subarray(t,t+=10240));return e+=String.fromCharCode.apply(null,t?n.subarray(t):n),btoa(e)}function By(n){return ky[n]||""}function kg(n){if(!Og)return Oy(n);Am.test(n)&&(n=n.replace(Am,By)),n=atob(n);let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++)e[t]=n.charCodeAt(t);return e}function hr(n){return Fg&&n!=null&&n instanceof Uint8Array}function ur(){return zy||=new ss(null,to)}function $u(n){Bg(to);var e=n.g;return(e=e==null||hr(e)?e:typeof e=="string"?kg(e):null)==null?e:n.g=e}function Bg(n){if(n!==to)throw Error("illegal external caller")}function zg(n,e){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=e}function Cu(n){return zg(n=Error(n),"warning"),n}function Qu(n){if(n!=null){var e=Vy??={},t=e[n]||0;t>=5||(e[n]=t+1,zg(n=Error(),"incident"),(function(i){eo.setTimeout((()=>{throw i}),0)})(n))}}function uo(n,e,t=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?t&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():e}function Gc(n,e){Hc||Ee in n||Gg(n,Hg),n[Ee]|=e}function Wt(n,e){Hc||Ee in n||Gg(n,Hg),n[Ee]=e}function fo(n){return Gc(n,34),n}function Wy(n,e){Wt(e,-15615&(0|n))}function Iu(n,e){Wt(e,-15581&(34|n))}function Wc(){return typeof BigInt=="function"}function Ln(n){return Array.prototype.slice.call(n)}function Xc(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&n.constructor===Object}function td(n,e){if(n!=null){if(typeof n=="string")n=n?new ss(n,to):ur();else if(n.constructor!==ss)if(hr(n))n=n.length?new ss(new Uint8Array(n),to):ur();else{if(!e)throw Error();n=void 0}}return n}function zs(n){if(2&n)throw Error()}function nd(n){return no?n[no]:void 0}function qc(n){return n.Na=!0,n}function Ds(n){var e=n;if(Cm(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(qy(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Yc?BigInt(n):n=Yy(n)?n?"1":"0":Cm(n)?n.trim()||"0":String(n)}function Im(n,e){if(n.length>e.length)return!1;if(n.length<e.length||n===e)return!0;for(let t=0;t<n.length;t++){let i=n[t],s=e[t];if(i>s)return!1;if(i<s)return!0}}function Pm(n){let e=n>>>0;Mt=e,Ft=(n-e)/4294967296>>>0}function dr(n){if(n<0){Pm(-n);let[e,t]=od(Mt,Ft);Mt=e>>>0,Ft=t>>>0}else Pm(n)}function id(n){let e=Wg||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+n,!0),Ft=0,Mt=e.getUint32(0,!0)}function sd(n,e){let t=4294967296*e+(n>>>0);return Number.isSafeInteger(t)?t:_a(n,e)}function rd(n,e){let t=2147483648&e;return t&&(e=~e>>>0,(n=1+~n>>>0)==0&&(e=e+1>>>0)),typeof(n=sd(n,e))=="number"?t?-n:n:t?"-"+n:n}function _a(n,e){if(n>>>=0,(e>>>=0)<=2097151)var t=""+(4294967296*e+n);else Wc()?t=""+(BigInt(e)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(t=16777215&(n>>>24|e<<8))+6710656*(e=e>>16&65535),t+=8147497*e,e*=2,n>=1e7&&(t+=n/1e7>>>0,n%=1e7),t>=1e7&&(e+=t/1e7>>>0,t%=1e7),t=e+Lm(t)+Lm(n));return t}function Lm(n){return n=String(n),"0000000".slice(n.length)+n}function Xg(){var n=Mt,e=Ft;if(2147483648&e)if(Wc())n=""+(BigInt(0|e)<<BigInt(32)|BigInt(n>>>0));else{let[t,i]=od(n,e);n="-"+_a(t,i)}else n=_a(n,e);return n}function Kc(n){if(n.length<16)dr(Number(n));else if(Wc())n=BigInt(n),Mt=Number(n&BigInt(4294967295))>>>0,Ft=Number(n>>BigInt(32)&BigInt(4294967295));else{let e=+(n[0]==="-");Ft=Mt=0;let t=n.length;for(let i=e,s=(t-e)%6+e;s<=t;i=s,s+=6){let r=Number(n.slice(i,s));Ft*=1e6,Mt=1e6*Mt+r,Mt>=4294967296&&(Ft+=Math.trunc(Mt/4294967296),Ft>>>=0,Mt>>>=0)}if(e){let[i,s]=od(Mt,Ft);Mt=i,Ft=s}}}function od(n,e){return e=~e,n?n=1+~n:e+=1,[n,e]}function Vs(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function qg(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}function ya(n){switch(typeof n){case"bigint":return!0;case"number":return Zc(n);case"string":return tv.test(n);default:return!1}}function po(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Zc(n)?0|n:void 0}function Yg(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Zc(n)?n>>>0:void 0}function Dm(n){if(n[0]==="-")return!1;let e=n.length;return e<20||e===20&&Number(n.substring(0,6))<184467}function Kg(n){let e=n.length;return n[0]==="-"?e<20||e===20&&Number(n.substring(0,7))>-922337:e<19||e===19&&Number(n.substring(0,6))<922337}function Zg(n){return Kg(n)?n:(Kc(n),Xg())}function ad(n){return n=io(n),Us(n)||(dr(n),n=rd(Mt,Ft)),n}function jg(n){var e=io(Number(n));return Us(e)?String(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Zg(n))}function Um(n){var e=io(Number(n));return Us(e)?Ds(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Wc()?Ds(xa(64,BigInt(n))):Ds(Zg(n)))}function Nm(n){if(Us(n))n=Ds(ad(n));else{if(n=io(n),Us(n))n=String(n);else{let e=String(n);Kg(e)?n=e:(dr(n),n=Xg())}n=Ds(n)}return n}function Lu(n){return n==null?n:typeof n=="bigint"?(Pu(n)?n=Number(n):(n=xa(64,n),n=Pu(n)?Number(n):String(n)),n):ya(n)?typeof n=="number"?ad(n):jg(n):void 0}function nv(n){if(n==null)return n;var e=typeof n;if(e==="bigint")return String(Qy(64,n));if(ya(n)){if(e==="string")return e=io(Number(n)),Us(e)&&e>=0?n=String(e):((e=n.indexOf("."))!==-1&&(n=n.substring(0,e)),Dm(n)||(Kc(n),n=_a(Mt,Ft))),n;if(e==="number")return(n=io(n))>=0&&Us(n)?n:(function(t){if(t<0){dr(t);var i=_a(Mt,Ft);return t=Number(i),Us(t)?t:i}return Dm(i=String(t))?i:(dr(t),sd(Mt,Ft))})(n)}}function Jg(n){if(typeof n!="string")throw Error();return n}function mo(n){if(n!=null&&typeof n!="string")throw Error();return n}function so(n){return n==null||typeof n=="string"?n:void 0}function cd(n,e,t,i){if(n!=null&&typeof n=="object"&&n.W===Sa)return n;if(!Array.isArray(n))return t?2&i?((n=e[Em])||(fo((n=new e).u),n=e[Em]=n),e=n):e=new e:e=void 0,e;let s=t=0|n[Ee];return s===0&&(s|=32&i),s|=2&i,s!==t&&Wt(n,s),new e(n)}function iv(n,e,t){if(e)e:{if(!ya(e=n))throw Cu("int64");switch(typeof e){case"string":e=Um(e);break e;case"bigint":e=Ds(xa(64,e));break e;default:e=Nm(e)}}else n=typeof(e=n),e=e==null?e:n==="bigint"?Ds(xa(64,e)):ya(e)?n==="string"?Um(e):Nm(e):void 0;return(n=e)==null?t?ev:void 0:n}function sv(n){return n}function Fm(n){return n}function yu(n){if(2&n.M)throw Error("Cannot mutate an immutable Map")}function cv(n,e,t,i,s,r){return n=cd(n,i,t,r),s&&(n=$c(n)),n}function lv(n){return n}function hv(n){return[n,this.get(n)]}function Om(){return uv||=new ki(fo([]),void 0,void 0,void 0,rv)}function Du(n,e,t,i,s){if(n!=null){if(Array.isArray(n)){let r=0|n[Ee];return n.length===0&&1&r?void 0:s&&2&r?n:jc(n,e,t,i!==void 0,s)}return e(n,i)}}function jc(n,e,t,i,s){let r=i||t?0|n[Ee]:0,o=i?!!(32&r):void 0,a=0,c=(i=Ln(n)).length;for(let g=0;g<c;g++){var l=i[g];if(g===c-1&&Xc(l)){var h=e,u=t,d=o,f=s;let _;for(let m in l){let p=Du(l[m],h,u,d,f);p!=null&&((_??={})[m]=p)}l=_}else l=Du(i[g],e,t,o,s);i[g]=l,l!=null&&(a=g+1)}return a<c&&(i.length=a),t&&((n=nd(n))&&(i[no]=Ln(n)),t(r,i)),i}function fv(n){return Du(n,ld,void 0,void 0,!1)}function ld(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Pu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(hr(n))return hr(n)&&Qu(Vg),Tm(n);if(n.W===Sa)return e0(n);if(n instanceof ss){let e=n.g;return e==null?"":typeof e=="string"?e:n.g=Tm(e)}return n instanceof ki?n.La():void 0}return n}function e0(n){var e=n.u;n=jc(e,ld,void 0,void 0,!1);var t=0|e[Ee];if((e=n.length)&&!(512&t)){var i=n[e-1],s=!1;Xc(i)?(e--,s=!0):i=void 0;var r=e-(t=512&t?0:-1),o=($g??sv)(r,t,n,i);if(i&&(n[e]=void 0),r<o&&i){for(var a in r=!0,i){let c=+a;c<=o?(n[s=c+t]=i[a],e=Math.max(s+1,e),s=!1,delete i[a]):r=!1}r&&(i=void 0)}for(r=e-1;e>0;r=e-1)if((a=n[r])==null)e--,s=!0;else{if(!((r-=t)>=o))break;(i??={})[r]=a,e--,s=!0}s&&(n.length=e),i&&n.push(i)}return n}function Ns(n,e,t){return n=t0(n,e[0],e[1],t?1:2),e!==Qg&&t&&Gc(n,8192),n}function t0(n,e,t,i){if(n==null){var s=96;t?(n=[t],s|=512):n=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(8192&(s=0|n[Ee])||!(64&s)||2&s||Qu(Gy),1024&s)throw Error("farr");if(64&s)return n;if(i===1||i===2||(s|=64),t&&(s|=512,t!==n[0]))throw Error("mid");e:{var r=(t=n).length;if(r){var o=r-1;if(Xc(i=t[o])){if((o-=e=512&(s|=256)?0:-1)>=1024)throw Error("pvtlmt");for(var a in i)(r=+a)<o&&(t[r+e]=i[a],delete i[a]);s=-16760833&s|(1023&o)<<14;break e}}if(e){if((a=Math.max(e,r-(512&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Wt(n,s),n}function Uu(n,e,t=Iu){if(n!=null){if(Fg&&n instanceof Uint8Array)return e?n:new Uint8Array(n);if(Array.isArray(n)){var i=0|n[Ee];return 2&i?n:(e&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e?(Wt(n,34|i),4&i&&Object.freeze(n),n):jc(n,Uu,4&i?Iu:t,!0,!0))}return n.W===Sa?n=2&(i=0|(t=n.u)[Ee])?n:new n.constructor(Jc(t,i,!0)):n instanceof ki&&!(2&n.M)&&(t=fo(n.da(Uu)),n=new ki(t,n.I,n.S,n.X)),n}}function Jc(n,e,t){let i=t||2&e?Iu:Wy,s=!!(32&e);return n=(function(r,o,a){let c=Ln(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return(r=nd(r))&&(c[no]=Ln(r)),c})(n,e,(r=>Uu(r,s,i))),Gc(n,32|(t?2:0)),n}function $c(n){let e=n.u,t=0|e[Ee];return 2&t?new n.constructor(Jc(e,t,!1)):n}function ro(n,e){return cs(n=n.u,0|n[Ee],e)}function cs(n,e,t){if(t===-1)return null;let i=t+(512&e?0:-1),s=n.length-1;return i>=s&&256&e?n[s][t]:i<=s?n[i]:void 0}function St(n,e,t){let i=n.u,s=0|i[Ee];return zs(s),Pt(i,s,e,t),n}function Pt(n,e,t,i){let s=512&e?0:-1,r=t+s;var o=n.length-1;return r>=o&&256&e?(n[o][t]=i,e):r<=o?(n[r]=i,e):(i!==void 0&&(t>=(o=e>>14&1023||536870912)?i!=null&&(n[o+s]={[t]:i},Wt(n,e|=256)):n[r]=i),e)}function Cc(n,e){let t=0|(n=n.u)[Ee],i=cs(n,t,e),s=Vs(i);return s!=null&&s!==i&&Pt(n,t,e,s),s}function n0(n){let e=0|(n=n.u)[Ee],t=cs(n,e,1),i=td(t,!0);return i!=null&&i!==t&&Pt(n,e,1,i),i}function ar(){return Xy===void 0?2:4}function cr(n,e,t,i,s){let r=n.u,o=2&(n=0|r[Ee])?1:i;s=!!s;let a=0|(i=hd(r,n,e))[Ee];if(!(4&a)){4&a&&(i=Ln(i),a=rs(a,n),n=Pt(r,n,e,i));let c=0,l=0;for(;c<i.length;c++){let h=t(i[c]);h!=null&&(i[l++]=h)}l<c&&(i.length=l),a=ud(a,n),t=-2049&(20|a),a=t&=-4097,Wt(i,a),2&a&&Object.freeze(i)}return o===1||o===4&&32&a?is(a)||(s=a,a|=2,a!==s&&Wt(i,a),Object.freeze(i)):(o===2&&is(a)&&(i=Ln(i),a=rs(a,n),a=Fs(a,n,s),Wt(i,a),n=Pt(r,n,e,i)),is(a)||(e=a,a=Fs(a,n,s),a!==e&&Wt(i,a))),i}function hd(n,e,t){return n=cs(n,e,t),Array.isArray(n)?n:ed}function ud(n,e){return n===0&&(n=rs(n,e)),1|n}function is(n){return!!(2&n)&&!!(4&n)||!!(1024&n)}function i0(n){n=Ln(n);for(let e=0;e<n.length;e++){let t=n[e]=Ln(n[e]);Array.isArray(t[1])&&(t[1]=fo(t[1]))}return n}function Nu(n,e,t,i){let s=0|(n=n.u)[Ee];zs(s),Pt(n,s,e,(i==="0"?Number(t)===0:t===i)?void 0:t)}function go(n,e,t,i){zs(e);let s=hd(n,e,t),r=s!==ed;if(64&e||!(8192&e)||!r){let o=r?0|s[Ee]:0,a=o;(!r||2&a||is(a)||4&a&&!(32&a))&&(s=Ln(s),a=rs(a,e),e=Pt(n,e,t,s)),a=-13&ud(a,e),a=Fs(i?-17&a:16|a,e,!0),a!==o&&Wt(s,a)}return s}function vu(n,e){var t=X0;return fd(dd(n=n.u),n,0|n[Ee],t)===e?e:-1}function dd(n){if(Hc)return n[aa]??(n[aa]=new Map);if(aa in n)return n[aa];let e=new Map;return Object.defineProperty(n,aa,{value:e}),e}function s0(n,e,t,i){let s=dd(n),r=fd(s,n,e,t);return r!==i&&(r&&(e=Pt(n,e,r)),s.set(t,i)),e}function fd(n,e,t,i){let s=n.get(i);if(s!=null)return s;s=0;for(let r=0;r<i.length;r++){let o=i[r];cs(e,t,o)!=null&&(s!==0&&(t=Pt(e,t,s)),s=o)}return n.set(i,s),s}function pd(n,e,t){let i=0|n[Ee],s=cs(n,i,t),r;if(s!=null&&s.W===Sa)return(e=$c(s))!==s&&Pt(n,i,t,e),e.u;if(Array.isArray(s)){let o=0|s[Ee];r=2&o?Ns(Jc(s,o,!1),e,!0):64&o?s:Ns(r,e,!0)}else r=Ns(void 0,e,!0);return r!==s&&Pt(n,i,t,r),r}function r0(n,e,t){let i=0|(n=n.u)[Ee],s=cs(n,i,t);return(e=cd(s,e,!1,i))!==s&&e!=null&&Pt(n,i,t,e),e}function ot(n,e,t){if((e=r0(n,e,t))==null)return e;let i=0|(n=n.u)[Ee];if(!(2&i)){let s=$c(e);s!==e&&Pt(n,i,t,e=s)}return e}function o0(n,e,t,i,s,r,o){n=n.u;var a=!!(2&e);let c=a?1:s;r=!!r,o&&=!a;var l=0|(s=hd(n,e,i))[Ee];if(!(a=!!(4&l))){var h=s,u=e;let d=!!(2&(l=ud(l,e)));d&&(u|=2);let f=!d,g=!0,_=0,m=0;for(;_<h.length;_++){let p=cd(h[_],t,!1,u);if(p instanceof t){if(!d){let v=!!(2&(0|p.u[Ee]));f&&=!v,g&&=v}h[m++]=p}}m<_&&(h.length=m),l|=4,l=g?16|l:-17&l,Wt(h,l=f?8|l:-9&l),d&&Object.freeze(h)}if(o&&!(8&l||!s.length&&(c===1||c===4&&32&l))){for(is(l)&&(s=Ln(s),l=rs(l,e),e=Pt(n,e,i,s)),t=s,o=l,h=0;h<t.length;h++)(l=t[h])!==(u=$c(l))&&(t[h]=u);o|=8,Wt(t,o=t.length?-17&o:16|o),l=o}return c===1||c===4&&32&l?is(l)||(e=l,(l|=!s.length||16&l&&(!a||32&l)?2:1024)!==e&&Wt(s,l),Object.freeze(s)):(c===2&&is(l)&&(Wt(s=Ln(s),l=Fs(l=rs(l,e),e,r)),e=Pt(n,e,i,s)),is(l)||(i=l,(l=Fs(l,e,r))!==i&&Wt(s,l))),s}function os(n,e,t){let i=0|n.u[Ee];return o0(n,i,e,t,ar(),!1,!(2&i))}function Ce(n,e,t,i){return i==null&&(i=void 0),St(n,t,i)}function fa(n,e,t,i){i==null&&(i=void 0);e:{let s=0|(n=n.u)[Ee];if(zs(s),i==null){let r=dd(n);if(fd(r,n,s,t)!==e)break e;r.set(t,0)}else s=s0(n,s,t,e);Pt(n,s,e,i)}}function rs(n,e){return-1025&(n=32|(2&e?2|n:-3&n))}function Fs(n,e,t){return 32&e&&t||(n&=-33),n}function Qc(n,e,t){zs(0|n.u[Ee]),cr(n,e,so,2,!0).push(Jg(t))}function Fc(n,e,t,i){let s=0|n.u[Ee];zs(s),n=o0(n,s,t,e,2,!0),i=i??new t,n.push(i),n[Ee]=2&(0|i.u[Ee])?-9&n[Ee]:-17&n[Ee]}function oi(n,e){return po(ro(n,e))}function ai(n,e){return so(ro(n,e))}function kt(n,e){return Cc(n,e)??0}function va(n,e,t){if(t!=null&&typeof t!="boolean")throw n=typeof t,Error(`Expected boolean but got ${n!="object"?n:t?Array.isArray(t)?"array":n:"null"}: ${t}`);St(n,e,t)}function Bi(n,e,t){if(t!=null){if(typeof t!="number"||!Zc(t))throw Cu("int32");t|=0}St(n,e,t)}function Te(n,e,t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);St(n,e,t)}function Oc(n,e,t){{let o=n.u,a=0|o[Ee];if(zs(a),t==null)Pt(o,a,e);else{var i=n=0|t[Ee],s=is(n),r=s||Object.isFrozen(t);for(s||(n=0),r||(t=Ln(t),i=0,n=Fs(n=rs(n,a),a,!0),r=!1),n|=21,s=0;s<t.length;s++){let c=t[s],l=Jg(c);Object.is(c,l)||(r&&(t=Ln(t),i=0,n=Fs(n=rs(n,a),a,!0),r=!1),t[s]=l)}n!==i&&(r&&(t=Ln(t),n=Fs(n=rs(n,a),a,!0)),Wt(t,n)),Pt(o,a,e,t)}}}function a0(n,e){return Error(`Invalid wire type: ${n} (at position ${e})`)}function md(){return Error("Failed to read varint, encoding is invalid.")}function c0(n,e){return Error(`Tried to read past the end of the data ${e} > ${n}`)}function gd(n){if(typeof n=="string")return{buffer:kg(n),O:!1};if(Array.isArray(n))return{buffer:new Uint8Array(n),O:!1};if(n.constructor===Uint8Array)return{buffer:n,O:!1};if(n.constructor===ArrayBuffer)return{buffer:new Uint8Array(n),O:!1};if(n.constructor===ss)return{buffer:$u(n)||new Uint8Array(0),O:!0};if(n instanceof Uint8Array)return{buffer:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),O:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function _d(n,e){let t,i=0,s=0,r=0,o=n.h,a=n.g;do t=o[a++],i|=(127&t)<<r,r+=7;while(r<32&&128&t);for(r>32&&(s|=(127&t)>>4),r=3;r<32&&128&t;r+=7)t=o[a++],s|=(127&t)<<r;if(lr(n,a),t<128)return e(i>>>0,s>>>0);throw md()}function xd(n){let e=0,t=n.g,i=t+10,s=n.h;for(;t<i;){let r=s[t++];if(e|=r,(128&r)==0)return lr(n,t),!!(127&e)}throw md()}function Os(n){let e=n.h,t=n.g,i=e[t++],s=127&i;if(128&i&&(i=e[t++],s|=(127&i)<<7,128&i&&(i=e[t++],s|=(127&i)<<14,128&i&&(i=e[t++],s|=(127&i)<<21,128&i&&(i=e[t++],s|=i<<28,128&i&&128&e[t++]&&128&e[t++]&&128&e[t++]&&128&e[t++]&&128&e[t++])))))throw md();return lr(n,t),s}function as(n){return Os(n)>>>0}function Fu(n){var e=n.h;let t=n.g,i=e[t],s=e[t+1],r=e[t+2];return e=e[t+3],lr(n,n.g+4),(i<<0|s<<8|r<<16|e<<24)>>>0}function Ou(n){var e=Fu(n);n=2*(e>>31)+1;let t=e>>>23&255;return e&=8388607,t==255?e?NaN:n*(1/0):t==0?1401298464324817e-60*n*e:n*Math.pow(2,t-150)*(e+8388608)}function pv(n){return Os(n)}function Mu(n,e,{aa:t=!1}={}){n.aa=t,e&&(e=gd(e),n.h=e.buffer,n.m=e.O,n.j=0,n.l=n.h.length,n.g=n.j)}function lr(n,e){if(n.g=e,e>n.l)throw c0(n.l,e)}function l0(n,e){if(e<0)throw Error(`Tried to read a negative byte length: ${e}`);let t=n.g,i=t+e;if(i>n.l)throw c0(e,n.l-t);return n.g=i,t}function h0(n,e){if(e==0)return ur();var t=l0(n,e);return n.aa&&n.m?t=n.h.subarray(t,t+e):(n=n.h,t=t===(e=t+e)?new Uint8Array(0):$y?n.slice(t,e):new Uint8Array(n.subarray(t,e))),t.length==0?ur():new ss(t,to)}function u0(n){var e=n.g;if(e.g==e.l)return!1;n.l=n.g.g;var t=as(n.g);if(e=t>>>3,!((t&=7)>=0&&t<=5))throw a0(t,n.l);if(e<1)throw Error(`Invalid field number: ${e} (at position ${n.l})`);return n.m=e,n.h=t,!0}function Ic(n){switch(n.h){case 0:n.h!=0?Ic(n):xd(n.g);break;case 1:lr(n=n.g,n.g+8);break;case 2:if(n.h!=2)Ic(n);else{var e=as(n.g);lr(n=n.g,n.g+e)}break;case 5:lr(n=n.g,n.g+4);break;case 3:for(e=n.m;;){if(!u0(n))throw Error("Unmatched start-group tag: stream EOF");if(n.h==4){if(n.m!=e)throw Error("Unmatched end-group tag");break}Ic(n)}break;default:throw a0(n.h,n.l)}}function wa(n,e,t){let i=n.g.l,s=as(n.g),r=n.g.g+s,o=r-i;if(o<=0&&(n.g.l=r,t(e,n,void 0,void 0,void 0),o=r-n.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return n.g.g=r,n.g.l=i,e}function yd(n){var e=as(n.g),t=l0(n=n.g,e);if(n=n.h,Dy){var i,s=n;(i=gu)||(i=gu=new TextDecoder("utf-8",{fatal:!0})),e=t+e,s=t===0&&e===s.length?s:s.subarray(t,e);try{var r=i.decode(s)}catch(a){if(bc===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),bc=!0}catch{bc=!1}}throw!bc&&(gu=void 0),a}}else{e=(r=t)+e,t=[];let a,c=null;for(;r<e;){var o=n[r++];o<128?t.push(o):o<224?r>=e?or():(a=n[r++],o<194||(192&a)!=128?(r--,or()):t.push((31&o)<<6|63&a)):o<240?r>=e-1?or():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,or()):t.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=e-2?or():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,or()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,t.push(55296+(o>>10&1023),56320+(1023&o)))):or(),t.length>=8192&&(c=bm(c,t),t.length=0)}r=bm(c,t)}return r}function d0(n){let e=as(n.g);return h0(n.g,e)}function el(n,e,t){var i=as(n.g);for(i=n.g.g+i;n.g.g<i;)t.push(e(n.g))}function yi(n,e,t){e.g?e.m(n,e.g,e.h,t):e.m(n,e.h,t)}function Bm(n){return n?/^\d+$/.test(n)?(Kc(n),new ku(Mt,Ft)):null:mv||=new ku(0,0)}function zm(n){return n?/^-?\d+$/.test(n)?(Kc(n),new Bu(Mt,Ft)):null:gv||=new Bu(0,0)}function Jr(n,e,t){for(;t>0||e>127;)n.g.push(127&e|128),e=(e>>>7|t<<25)>>>0,t>>>=7;n.g.push(e)}function _o(n,e){for(;e>127;)n.g.push(127&e|128),e>>>=7;n.g.push(e)}function tl(n,e){if(e>=0)_o(n,e);else{for(let t=0;t<9;t++)n.g.push(127&e|128),e>>=7;n.g.push(1)}}function Ma(n,e){n.g.push(e>>>0&255),n.g.push(e>>>8&255),n.g.push(e>>>16&255),n.g.push(e>>>24&255)}function oo(n,e){e.length!==0&&(n.l.push(e),n.h+=e.length)}function Xn(n,e,t){_o(n.g,8*e+t)}function vd(n,e){return Xn(n,e,2),e=n.g.end(),oo(n,e),e.push(n.h),e}function Md(n,e){var t=e.pop();for(t=n.h+n.g.length()-t;t>127;)e.push(127&t|128),t>>>=7,n.h++;e.push(t),n.h++}function nl(n,e,t){Xn(n,e,2),_o(n.g,t.length),oo(n,n.g.end()),oo(n,t)}function kc(n,e,t,i){t!=null&&(e=vd(n,e),i(t,n),Md(n,e))}function vi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}function il(n,e){return new xo(n,e,bd)}function x0(n,e,t,i,s){kc(n,t,b0(e,i),s)}function fr(n,e,t,i){var s=i[n];if(s)return s;(s={}).Ma=i,s.T=(function(u){switch(typeof u){case"boolean":return Qg||=[0,void 0,!0];case"number":return u>0?void 0:u===0?dv||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ga=r,typeof(r=i[++o])=="function"&&(s.la=!0,y0??=r,v0??=i[o+1],r=i[o+=2]));let a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var c=0;c<r.length;c++)a[r[c]]=r;r=i[++o]}for(c=1;r!==void 0;){let u;typeof r=="number"&&(c+=r,r=i[++o]);var l=void 0;if(r instanceof xo?u=r:(u=_v,o--),u?.l){r=i[++o],l=i;var h=o;typeof r=="function"&&(r=r(),l[h]=r),l=r}for(h=c+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);c<h;c++){let d=a[c];l?t(s,c,u,l,d):e(s,c,u,d)}}return i[n]=s}function M0(n){return Array.isArray(n)?n[0]instanceof xo?n:[xv,n]:[n,void 0]}function b0(n,e){return n instanceof we?n.u:Array.isArray(n)?Ns(n,e,!1):void 0}function Ed(n,e,t,i){let s=t.g;n[e]=i?(r,o,a)=>s(r,o,a,i):s}function Rd(n,e,t,i,s){let r=t.g,o,a;n[e]=(c,l,h)=>r(c,l,h,a||=fr(Ad,Ed,Rd,i).T,o||=Cd(i),s)}function Cd(n){let e=n[Vm];if(e!=null)return e;let t=fr(Ad,Ed,Rd,n);return e=t.la?(i,s)=>y0(i,s,t):(i,s)=>{let r=0|i[Ee];for(;u0(s)&&s.h!=4;){var o=s.m,a=t[o];if(a==null){var c=t.ga;c&&(c=c[o])&&(c=yv(c))!=null&&(a=t[o]=c)}a!=null&&a(s,i,o)||(o=(a=s).l,Ic(a),a.fa?a=void 0:(c=a.g.g-o,a.g.g=o,a=h0(a.g,c)),o=i,a&&((c=o[no])?c.push(a):o[no]=[a]))}return 8192&r&&fo(i),!0},n[Vm]=e}function yv(n){let e=(n=M0(n))[0].g;if(n=n[1]){let t=Cd(n),i=fr(Ad,Ed,Rd,n).T;return(s,r,o)=>e(s,r,o,i,t)}return e}function rl(n,e,t){n[e]=t.h}function ol(n,e,t,i){let s,r,o=t.h;n[e]=(a,c,l)=>o(a,c,l,r||=fr(sl,rl,ol,i).T,s||=S0(i))}function S0(n){let e=n[Hm];if(!e){let t=fr(sl,rl,ol,n);e=(i,s)=>w0(i,s,t),n[Hm]=e}return e}function w0(n,e,t){(function(i,s,r){let o=512&s?0:-1,a=i.length,c=a+((s=64&s?256&s:!!a&&Xc(i[a-1]))?-1:0);for(let l=0;l<c;l++)r(l-o,i[l]);if(s){i=i[a-1];for(let l in i)!isNaN(l)&&r(+l,i[l])}})(n,0|n[Ee]|(t.T[1]?512:0),((i,s)=>{if(s!=null){var r=(function(o,a){var c=o[a];if(c)return c;if((c=o.ga)&&(c=c[a])){var l=(c=M0(c))[0].h;if(c=c[1]){let h=S0(c),u=fr(sl,rl,ol,c).T;c=o.la?v0(u,h):(d,f,g)=>l(d,f,g,u,h)}else c=l;return o[a]=c}})(t,i);r&&r(e,s,i)}})),(n=nd(n))&&(function(i,s){oo(i,i.g.end());for(let r=0;r<s.length;r++)oo(i,$u(s[r])||new Uint8Array(0))})(e,n)}function yo(n,e){if(Array.isArray(e)){var t=0|e[Ee];if(4&t)return e;for(var i=0,s=0;i<e.length;i++){let r=n(e[i]);r!=null&&(e[s++]=r)}return s<i&&(e.length=s),Wt(e,-6145&(5|t)),2&t&&Object.freeze(e),e}}function bn(n,e,t){return new xo(n,e,t)}function vo(n,e,t){return new xo(n,e,t)}function Sn(n,e,t){Pt(n,0|n[Ee],e,t)}function T0(n,e,t){if(e=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(xa(64,i));if(ya(i)){if(s==="string")return jg(i);if(s==="number")return ad(i)}})(e),e!=null&&(typeof e=="string"&&zm(e),e!=null))switch(Xn(n,t,0),typeof e){case"number":n=n.g,dr(e),Jr(n,Mt,Ft);break;case"bigint":t=BigInt.asUintN(64,e),t=new Bu(Number(t&BigInt(4294967295)),Number(t>>BigInt(32))),Jr(n.g,t.h,t.g);break;default:t=zm(e),Jr(n.g,t.h,t.g)}}function A0(n,e,t){(e=po(e))!=null&&e!=null&&(Xn(n,t,0),tl(n.g,e))}function E0(n,e,t){(e=qg(e))!=null&&(Xn(n,t,0),n.g.g.push(e?1:0))}function R0(n,e,t){(e=so(e))!=null&&nl(n,t,Dg(e))}function C0(n,e,t,i,s){kc(n,t,b0(e,i),s)}function I0(n,e,t){e==null||typeof e=="string"||e instanceof ss||(hr(e)?hr(e)&&Qu(Vg):e=void 0),e!=null&&nl(n,t,gd(e).buffer)}function P0(n,e,t){return(n.h===5||n.h===2)&&(e=go(e,0|e[Ee],t,!1),n.h==2?el(n,Ou,e):e.push(Ou(n.g)),!0)}function Mi(n,e){return new zu(n,e)}function Hs(n,e){return(t,i)=>{if(Tc.length){let r=Tc.pop();r.o(i),Mu(r.g,t,i),t=r}else t=new class{constructor(r,o){if(km.length){let a=km.pop();Mu(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,Mu(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.aa=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({fa:r=!1}={}){this.fa=r}}(t,i);try{let r=new n,o=r.u;Cd(e)(o,t);var s=r}finally{t.g.clear(),t.m=-1,t.h=-1,Tc.length<100&&Tc.push(t)}return s}}function cl(n){return function(){let e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};w0(this.u,e,fr(sl,rl,ol,n)),oo(e,e.g.end());let t=new Uint8Array(e.h),i=e.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];t.set(a,r),r+=a.length}return e.l=[t],t}}function qm(n){Su===void 0&&(Su=(function(){let t=null;if(!Xm)return t;try{let i=s=>s;t=Xm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return t})());var e=Su;return new class{constructor(t){this.g=t}toString(){return this.g+""}}(e?e.createScriptURL(n):n)}function Tv(n,...e){if(e.length===0)return qm(n[0]);let t=n[0];for(let i=0;i<e.length;i++)t+=encodeURIComponent(e[i])+n[i+1];return qm(t)}function qn(n,e){Nu(n,2,mo(e),"")}function wt(n,e){Qc(n,3,e)}function nt(n,e){Qc(n,4,e)}function Yn(n,e){Fc(n,1,Mn,e)}function Tt(n,e){Qc(n,10,e)}function ct(n,e){Qc(n,15,e)}function Hu(n,e){return e=e?e.clone():new Pd,n.displayNamesLocale!==void 0?St(e,1,mo(n.displayNamesLocale)):n.displayNamesLocale===void 0&&St(e,1),n.maxResults!==void 0?Bi(e,2,n.maxResults):"maxResults"in n&&St(e,2),n.scoreThreshold!==void 0?Te(e,3,n.scoreThreshold):"scoreThreshold"in n&&St(e,3),n.categoryAllowlist!==void 0?Oc(e,4,n.categoryAllowlist):"categoryAllowlist"in n&&St(e,4),n.categoryDenylist!==void 0?Oc(e,5,n.categoryDenylist):"categoryDenylist"in n&&St(e,5),e}function Bd(n,e=-1,t=""){return{categories:n.map((i=>({index:oi(i,1)??0??-1,score:kt(i,2)??0,categoryName:ai(i,3)??""??"",displayName:ai(i,4)??""??""}))),headIndex:e,headName:t}}function f1(n){var e=cr(n,3,Vs,ar()),t=cr(n,2,po,ar()),i=cr(n,1,so,ar()),s=cr(n,9,so,ar());let r={categories:[],keypoints:[]};for(let o=0;o<e.length;o++)r.categories.push({score:e[o],index:t[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((e=ot(n,wu,4)?.h())&&(r.boundingBox={originX:oi(e,1)??0,originY:oi(e,2)??0,width:oi(e,3)??0,height:oi(e,4)??0,angle:0}),ot(n,wu,4)?.g().length)for(let o of ot(n,wu,4).g())r.keypoints.push({x:Cc(o,1)??0,y:Cc(o,2)??0,score:Cc(o,4)??0,label:ai(o,3)??""});return r}function ul(n){let e=[];for(let t of os(n,G0,1))e.push({x:kt(t,1)??0,y:kt(t,2)??0,z:kt(t,3)??0,visibility:kt(t,4)??0});return e}function ma(n){let e=[];for(let t of os(n,H0,1))e.push({x:kt(t,1)??0,y:kt(t,2)??0,z:kt(t,3)??0,visibility:kt(t,4)??0});return e}function ng(n){return Array.from(n,(e=>e>127?e-256:e))}function ig(n,e){if(n.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${e.length}).`);let t=0,i=0,s=0;for(let r=0;r<n.length;r++)t+=n[r]*e[r],i+=n[r]*n[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return t/Math.sqrt(i*s)}async function p1(){if(Ac===void 0)try{await WebAssembly.instantiate($v),Ac=!0}catch{Ac=!1}return Ac}async function ca(n,e=Tv``){let t=await p1()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${e}/${n}_${t}.js`,wasmBinaryPath:`${e}/${n}_${t}.wasm`}}function m1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function sg(n){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=n.toString(),e.crossOrigin="anonymous",new Promise(((t,i)=>{e.addEventListener("load",(()=>{t()}),!1),e.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(e)}))}importScripts(n.toString())}function g1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ae(n,e,t){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),t(e=n.i.stringToNewUTF8(e)),n.i._free(e)}function rg(n,e,t){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(t?n.i._bindTextureToStream(t):n.i._bindTextureToCanvas(),!(t=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),n.i.gpuOriginForWebTexturesIsBottomLeft&&t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=g1(e);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function og(n,e,t){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=n.i.stringToNewUTF8(e[s]);e=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,e>>2),t(e);for(let s of i)n.i._free(s);n.i._free(e)}function Ui(n,e,t){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[e]=t}function Cs(n,e,t){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[e]=(s,r,o)=>{r?(t(i,o),i=[]):i.push(s)}}async function Qv(n,e,t,i){return n=await(async(s,r,o,a,c)=>{if(r&&await sg(r),!self.ModuleFactory||o&&(await sg(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(n,t.wasmLoaderPath,t.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?t.wasmBinaryPath.toString():t.assetBinaryPath&&s.endsWith(".data")?t.assetBinaryPath.toString():s}),await n.o(i),n}function Tu(n,e){let t=ot(n.baseOptions,Bc,1)||new Bc;typeof e=="string"?(St(t,2,mo(e)),St(t,1)):e instanceof Uint8Array&&(St(t,1,td(e,!1)),St(t,2)),Ce(n.baseOptions,0,1,t)}function ag(n){try{let e=n.G.length;if(e===1)throw Error(n.G[0].message);if(e>1)throw Error("Encountered multiple errors: "+n.G.map((t=>t.message)).join(", "))}finally{n.G=[]}}function xe(n,e){n.B=Math.max(n.B,e)}function dl(n,e){n.A=new Mn,qn(n.A,"PassThroughCalculator"),wt(n.A,"free_memory"),nt(n.A,"free_memory_unused_out"),Tt(e,"free_memory"),Yn(e,n.A)}function ao(n,e){wt(n.A,e),nt(n.A,e+"_unused_out")}function fl(n){n.g.addBoolToStream(!0,"free_memory",n.B)}function vn(n,e){if(!n)throw Error(`Unable to obtain required WebGL resource: ${e}`);return n}function cg(n,e,t){let i=n.g;if(t=vn(i.createShader(t),"Failed to create WebGL shader"),i.shaderSource(t,e),i.compileShader(t),!i.getShaderParameter(t,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(t)}`);return i.attachShader(n.h,t),t}function lg(n,e){let t=n.g,i=vn(t.createVertexArray(),"Failed to create vertex array");t.bindVertexArray(i);let s=vn(t.createBuffer(),"Failed to create buffer");t.bindBuffer(t.ARRAY_BUFFER,s),t.enableVertexAttribArray(n.P),t.vertexAttribPointer(n.P,2,t.FLOAT,!1,0,0),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),t.STATIC_DRAW);let r=vn(t.createBuffer(),"Failed to create buffer");return t.bindBuffer(t.ARRAY_BUFFER,r),t.enableVertexAttribArray(n.J),t.vertexAttribPointer(n.J,2,t.FLOAT,!1,0,0),t.bufferData(t.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,null),t.bindVertexArray(null),new Wu(t,i,s,r)}function zd(n,e){if(n.g){if(e!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=e}function Aa(n,e,t,i){return zd(n,e),n.h||(n.m(),n.C()),t?(n.s||(n.s=lg(n,!0)),t=n.s):(n.v||(n.v=lg(n,!1)),t=n.v),e.useProgram(n.h),t.bind(),n.l(),n=i(),t.g.bindVertexArray(null),n}function Bs(n,e,t){return zd(n,e),n=vn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),n}function pl(n,e,t){zd(n,e),n.A||(n.A=vn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,n.A),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}function Vd(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}function ns(n,e){switch(e){case 0:return n.g.find((t=>t instanceof Uint8Array));case 1:return n.g.find((t=>t instanceof Float32Array));case 2:return n.g.find((t=>typeof WebGLTexture<"u"&&t instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function Xu(n){var e=ns(n,1);if(!e){if(e=ns(n,0))e=new Float32Array(e).map((i=>i/255));else{e=new Float32Array(n.width*n.height);let i=co(n);var t=Hd(n);if(pl(t,i,_1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){t=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,t);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=t[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,e)}n.g.push(e)}return e}function _1(n){let e=ns(n,2);if(!e){let t=co(n);e=y1(n);let i=Xu(n),s=x1(n);t.texImage2D(t.TEXTURE_2D,0,s,n.width,n.height,0,t.RED,t.FLOAT,i),qu(n)}return e}function co(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=vn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function x1(n){if(n=co(n),!Ec)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Ec=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ec=n.R16F}return Ec}function Hd(n){return n.l||(n.l=new Mo),n.l}function y1(n){let e=co(n);e.viewport(0,0,n.width,n.height),e.activeTexture(e.TEXTURE0);let t=ns(n,2);return t||(t=Bs(Hd(n),e,n.m?e.LINEAR:e.NEAREST),n.g.push(t),n.j=!0),e.bindTexture(e.TEXTURE_2D,t),t}function qu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function Au(n){return{...n2,fillColor:(n=n||{}).color,...n}}function es(n,e){return n instanceof Function?n(e):n}function ug(n,e,t){return Math.max(Math.min(e,t),Math.min(Math.max(e,t),n))}function la(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function ba(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function dg(n,e,t){if(e.R())t(e.N());else{let i=e.ja()?e.ha():e.ia();n.m=n.m??new Mo;let s=ba(n);t((n=new jt([i],e.m,!1,s.canvas,n.m,e.width,e.height)).N()),n.close()}}function fg(n,e,t,i){let s=(function(a){return a.g||(a.g=new e2),a.g})(n),r=ba(n),o=Array.isArray(t)?new ImageData(new Uint8ClampedArray(t),1,1):t;Aa(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.B),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.H&&(function(f,g){if(f!==g)return!1;f=f.entries(),g=g.entries();for(let[m,p]of f){f=m;let v=p;var _=g.next();if(_.done)return!1;let[x,y]=_.value;if(_=y,f!==x||v[0]!==_[0]||v[1]!==_[1]||v[2]!==_[2]||v[3]!==_[3])return!1}return!!g.next().done})(c.H,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.H=u;let f=Array(1024).fill(0);u.forEach(((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);f[4*_]=g[0],f[4*_+1]=g[1],f[4*_+2]=g[2],f[4*_+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function pg(n,e,t,i){let s=ba(n),r=(function(c){return c.h||(c.h=new t2),c.h})(n),o=Array.isArray(t)?new ImageData(new Uint8ClampedArray(t),1,1):t,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Aa(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,e),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.B),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}function Oi(n,e){switch(e){case 0:return n.g.find((t=>t instanceof ImageData));case 1:return n.g.find((t=>typeof ImageBitmap<"u"&&t instanceof ImageBitmap));case 2:return n.g.find((t=>typeof WebGLTexture<"u"&&t instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function v1(n){var e=Oi(n,0);if(!e){e=lo(n);let t=ml(n),i=new Uint8Array(n.width*n.height*4);pl(t,e,Lc(n)),e.readPixels(0,0,n.width,n.height,e.RGBA,e.UNSIGNED_BYTE,i),Vd(t),e=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(e)}return e}function Lc(n){let e=Oi(n,2);if(!e){let t=lo(n);e=Dc(n);let i=Oi(n,1)||v1(n);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,i),ua(n)}return e}function lo(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=vn(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function ml(n){return n.l||(n.l=new Mo),n.l}function Dc(n){let e=lo(n);e.viewport(0,0,n.width,n.height),e.activeTexture(e.TEXTURE0);let t=Oi(n,2);return t||(t=Bs(ml(n),e),n.g.push(t),n.m=!0),e.bindTexture(e.TEXTURE_2D,t),t}function ua(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function mg(n){let e=lo(n);return Aa(ml(n),e,!0,(()=>(function(t,i){let s=t.canvas;if(s.width===t.width&&s.height===t.height)return i();let r=s.width,o=s.height;return s.width=t.width,s.height=t.height,t=i(),s.width=r,s.height=o,t})(n,(()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}function bi(...n){return n.map((([e,t])=>({start:e,end:t})))}async function et(n,e,t){return(async function(i,s,r,o){return Qv(i,s,r,o)})(n,t.canvas??(m1()?void 0:document.createElement("canvas")),e,t)}function M1(n,e,t,i){if(n.U){let r=new W0;if(t?.regionOfInterest){if(!n.na)throw Error("This task doesn't support region-of-interest.");var s=t.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Te(r,1,(s.left+s.right)/2),Te(r,2,(s.top+s.bottom)/2),Te(r,4,s.right-s.left),Te(r,3,s.bottom-s.top)}else Te(r,1,.5),Te(r,2,.5),Te(r,4,1),Te(r,3,1);if(t?.rotationDegrees){if(t?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Te(r,5,-Math.PI*t.rotationDegrees/180),t?.rotationDegrees%180!=0){let[o,a]=g1(e);t=kt(r,3)*a/o,s=kt(r,4)*o/a,Te(r,4,t),Te(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.oa(e,n.Z,i??performance.now()),n.finishProcessing()}function li(n,e,t){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");M1(n,e,t,n.B+1)}function zi(n,e,t,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");M1(n,e,t,i)}function ho(n,e,t,i){var s=e.data;let r=e.width,o=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new jt([s],t,!1,n.g.i.canvas,n.P,r,e),i?n.clone():n}function xg(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function yg(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function vg(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Mg(n,e=!0){let t=[];for(let s of n){var i=ll(s);n=[];for(let r of i.g())i=e&&oi(r,1)!=null?oi(r,1)??0:-1,n.push({score:kt(r,2)??0,index:i,categoryName:ai(r,3)??""??"",displayName:ai(r,4)??""??""});t.push(n)}return t}function bg(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}function Sg(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function wg(n){try{if(!n.C)return n.h;n.C(n.h)}finally{fl(n)}}function Rc(n,e){n=Ta(n),e.push(ul(n))}function Tg(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function Ag(n){try{let e=new Yu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return e;n.j(e)}finally{fl(n)}}function Pg(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Lg(n){try{let e=new ju(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.s)return e;n.s(e)}finally{fl(n)}}var eo,bc,gu,Dy,Uy,Ny,Ju,Uc,_u,Sc,wc,ga,Sm,wm,Fy,Ug,ha,Fg,Og,Am,ky,to,ss,zy,Vy,Hc,Hy,Em,aa,no,Gy,Vg,Ee,Hg,Gg,ed,Sa,Rm,Nc,Xy,qy,Cm,Yy,Yc,Pu,Ky,Zy,jy,Jy,$y,Wg,Mt,Ft,xa,Qy,Us,Zc,io,ev,tv,rv,ov,da,av,ki,uv,$g,Qg,dv,km,Tc,we,ku,mv,Bu,gv,bd,f0,Sd,wd,p0,m0,Td,g0,_0,xo,_v,xv,sl,Ad,Vm,Hm,y0,v0,vv,ts,Xt,Mv,Id,ks,bu,bv,Ot,al,jr,Ct,$r,fn,Ls,pt,Jt,ft,L0,Sv,wv,Gn,zu,Gm,Wm,Su,Xm,D0,Av,U0,N0,Ym,F0,O0,Wn,qt,Km,Mn,pa,Zm,jm,Un,k0,Ev,Rv,B0,z0,ll,Cv,Iv,wu,V0,H0,Qr,G0,Ta,Pv,Lv,W0,Dv,Uv,Jm,Nv,Fv,X0,Ov,Pd,q0,$m,kv,Qm,Pc,Bc,It,Y0,Bt,hl,Ld,Bv,zv,K0,Z0,Dd,j0,Vv,J0,Hv,Kr,$0,Gv,Q0,Ud,Nd,e1,eg,t1,Fd,n1,Wv,Xv,qv,i1,s1,r1,Od,Vu,o1,Yv,a1,Kv,c1,tg,l1,Zv,kd,h1,u1,jv,d1,Jv,Ac,$v,Is,Gu,Wu,Mo,e2,t2,Ec,jt,hg,n2,Cn,en,gg,i2,_g,ci,Dn,Pn,Gd,Wd,Xd,b1,qd,Yd,S1,Kd,w1,T1,Nt,Ni,Zd,zn,Vn,A1,Rt,ii,Hn,Yu,In,Ku,s2,Zr,zc,Eg,Rg,Eu,Cg,r2,Ig,Zu,E1,Fi,si,ju,yn,R1=mu(()=>{eo=typeof self<"u"?self:{};Dy=typeof TextDecoder<"u",Ny=typeof TextEncoder<"u";e:{for(_u=["CLOSURE_FLAGS"],Sc=eo,wc=0;wc<_u.length;wc++)if((Sc=Sc[_u[wc]])==null){Uc=null;break e}Uc=Sc}Sm=Uc&&Uc[610401301];Ju=Sm!=null&&Sm;wm=eo.navigator;ga=wm&&wm.userAgentData||null,Vc[" "]=function(){};Fy=!Ps()&&(ri("Trident")||ri("MSIE"));!ri("Android")||xu(),xu(),ri("Safari")&&(xu()||!Ps()&&ri("Coast")||!Ps()&&ri("Opera")||!Ps()&&ri("Edge")||(Ps()?Ru("Microsoft Edge"):ri("Edg/"))||Ps()&&Ru("Opera"));Ug={},ha=null;Fg=typeof Uint8Array<"u",Og=!Fy&&typeof btoa=="function";Am=/[-_.]/g,ky={"-":"+",_:"/",".":"="};to={};ss=class{h(){return new Uint8Array($u(this)||0)}constructor(n,e){if(Bg(e),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};Hc=typeof Symbol=="function"&&typeof Symbol()=="symbol";Hy=uo("jas",void 0,!0),Em=uo(void 0,"0di"),aa=uo(void 0,"1oa"),no=uo(void 0,Symbol()),Gy=uo(void 0,"0actk"),Vg=uo(void 0,"8utk"),Ee=Hc?Hy:"Ea",Hg={Ea:{value:0,configurable:!0,writable:!0,enumerable:!1}},Gg=Object.defineProperties;Sa={};Rm=[];Wt(Rm,55),ed=Object.freeze(Rm);Nc=class{constructor(e,t,i){this.g=e,this.h=t,this.l=i}next(){let e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}};Xy=Object.freeze({});qy=qc((n=>typeof n=="number")),Cm=qc((n=>typeof n=="string")),Yy=qc((n=>typeof n=="boolean")),Yc=typeof eo.BigInt=="function"&&typeof eo.BigInt(0)=="bigint";Pu=qc((n=>Yc?n>=Zy&&n<=Jy:n[0]==="-"?Im(n,Ky):Im(n,jy))),Ky=Number.MIN_SAFE_INTEGER.toString(),Zy=Yc?BigInt(Number.MIN_SAFE_INTEGER):void 0,jy=Number.MAX_SAFE_INTEGER.toString(),Jy=Yc?BigInt(Number.MAX_SAFE_INTEGER):void 0;$y=typeof Uint8Array.prototype.slice=="function",Mt=0,Ft=0;xa=typeof BigInt=="function"?BigInt.asIntN:void 0,Qy=typeof BigInt=="function"?BigInt.asUintN:void 0,Us=Number.isSafeInteger,Zc=Number.isFinite,io=Math.trunc,ev=Ds(0);tv=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;rv={},ov=(function(){try{return Vc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),da=class{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,t){return this.g.set(e,t),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,t){return this.g.forEach(e,t)}[Symbol.iterator](){return this.entries()}},av=ov?(Object.setPrototypeOf(da.prototype,Map.prototype),Object.defineProperties(da.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),da):class extends Map{constructor(){super()}};ki=class extends av{constructor(n,e,t=Fm,i=Fm){super();let s=0|n[Ee];s|=64,Wt(n,s),this.M=s,this.I=e,this.S=t,this.X=this.I?cv:i;for(let r=0;r<n.length;r++){let o=n[r],a=t(o[0],!1,!0),c=o[1];e?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}La(){var n=fv;if(this.size!==0)return Array.from(super.entries(),(e=>(e[0]=n(e[0]),e[1]=n(e[1]),e)))}da(n=lv){let e=[],t=super.entries();for(var i;!(i=t.next()).done;)(i=i.value)[0]=n(i[0]),i[1]=n(i[1]),e.push(i);return e}clear(){yu(this),super.clear()}delete(n){return yu(this),super.delete(this.S(n,!0,!1))}entries(){if(this.I){var n=super.keys();n=new Nc(n,hv,this)}else n=super.entries();return n}values(){if(this.I){var n=super.keys();n=new Nc(n,ki.prototype.get,this)}else n=super.values();return n}forEach(n,e){this.I?super.forEach(((t,i,s)=>{n.call(e,s.get(i),i,s)})):super.forEach(n,e)}set(n,e){return yu(this),(n=this.S(n,!0,!1))==null?this:e==null?(super.delete(n),this):super.set(n,this.X(e,!0,!0,this.I,!1,this.M))}Ja(n){let e=this.S(n[0],!1,!0);n=n[1],n=this.I?n===void 0?null:n:this.X(n,!1,!0,void 0,!1,this.M),super.set(e,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let e=super.get(n);if(e!==void 0){var t=this.I;return t?((t=this.X(e,!1,!0,t,this.pa,this.M))!==e&&super.set(n,t),t):e}}[Symbol.iterator](){return this.entries()}};ki.prototype.toJSON=void 0;km=[];Tc=[];we=class{constructor(n,e){this.u=t0(n,e)}toJSON(){try{var n=e0(this)}finally{$g=void 0}return n}l(){var n=Zv;return n.g?n.l(this,n.g,n.h):n.l(this,n.h,n.defaultValue)}clone(){let n=this.u;return new this.constructor(Jc(n,0|n[Ee],!1))}O(){return!!(2&(0|this.u[Ee]))}};we.prototype.W=Sa,we.prototype.toString=function(){return this.u.toString()};ku=class{constructor(n,e){this.h=n>>>0,this.g=e>>>0}};Bu=class{constructor(n,e){this.h=n>>>0,this.g=e>>>0}};bd=vi(),f0=vi(),Sd=vi(),wd=vi(),p0=vi(),m0=vi(),Td=vi(),g0=vi(),_0=vi(),xo=class{constructor(n,e,t){this.g=n,this.h=e,n=bd,this.l=!!n&&t===n||!1}};_v=il((function(n,e,t,i,s){return n.h===2&&(wa(n,pd(e,i,t),s),!0)}),x0),xv=il((function(n,e,t,i,s){return n.h===2&&(wa(n,pd(e,i,t),s),!0)}),x0),sl=Symbol(),Ad=Symbol(),Vm=Symbol(),Hm=Symbol();vv=il((function(n,e,t,i,s){return n.h===2&&(n=wa(n,Ns([void 0,void 0],i,!0),s),zs(i=0|e[Ee]),(s=cs(e,i,t))instanceof ki?(2&s.M)!=0?((s=s.da()).push(n),Pt(e,i,t,s)):s.Ja(n):Array.isArray(s)?(2&(0|s[Ee])&&Pt(e,i,t,s=i0(s)),s.push(n)):Pt(e,i,t,[n]),!0)}),(function(n,e,t,i,s){if(e instanceof ki)e.forEach(((r,o)=>{kc(n,t,Ns([o,r],i,!1),s)}));else if(Array.isArray(e))for(let r=0;r<e.length;r++){let o=e[r];Array.isArray(o)&&kc(n,t,Ns(o,i,!1),s)}}));ts=bn((function(n,e,t){if(n.h!==1)return!1;var i=n.g;n=Fu(i);let s=Fu(i);i=2*(s>>31)+1;let r=s>>>20&2047;return n=4294967296*(1048575&s)+n,Sn(e,t,r==2047?n?NaN:i*(1/0):r==0?5e-324*i*n:i*Math.pow(2,r-1075)*(n+4503599627370496)),!0}),(function(n,e,t){(e=Vs(e))!=null&&(Xn(n,t,1),n=n.g,(t=Wg||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),Mt=t.getUint32(0,!0),Ft=t.getUint32(4,!0),Ma(n,Mt),Ma(n,Ft))}),vi()),Xt=bn((function(n,e,t){return n.h===5&&(Sn(e,t,Ou(n.g)),!0)}),(function(n,e,t){(e=Vs(e))!=null&&(Xn(n,t,5),n=n.g,id(e),Ma(n,Mt))}),Td),Mv=vo(P0,(function(n,e,t){if((e=yo(Vs,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&(Xn(i,s,5),i=i.g,id(r),Ma(i,Mt))}}),Td),Id=vo(P0,(function(n,e,t){if((e=yo(Vs,e))!=null&&e.length){Xn(n,t,2),_o(n.g,4*e.length);for(let i=0;i<e.length;i++)t=n.g,id(e[i]),Ma(t,Mt)}}),Td),ks=bn((function(n,e,t){return n.h===0&&(Sn(e,t,_d(n.g,rd)),!0)}),T0,m0),bu=bn((function(n,e,t){return n.h===0&&(Sn(e,t,(n=_d(n.g,rd))===0?void 0:n),!0)}),T0,m0),bv=bn((function(n,e,t){return n.h===0&&(Sn(e,t,_d(n.g,sd)),!0)}),(function(n,e,t){if((e=nv(e))!=null&&(typeof e=="string"&&Bm(e),e!=null))switch(Xn(n,t,0),typeof e){case"number":n=n.g,dr(e),Jr(n,Mt,Ft);break;case"bigint":t=BigInt.asUintN(64,e),t=new ku(Number(t&BigInt(4294967295)),Number(t>>BigInt(32))),Jr(n.g,t.h,t.g);break;default:t=Bm(e),Jr(n.g,t.h,t.g)}}),vi()),Ot=bn((function(n,e,t){return n.h===0&&(Sn(e,t,Os(n.g)),!0)}),A0,wd),al=vo((function(n,e,t){return(n.h===0||n.h===2)&&(e=go(e,0|e[Ee],t,!1),n.h==2?el(n,Os,e):e.push(Os(n.g)),!0)}),(function(n,e,t){if((e=yo(po,e))!=null&&e.length){t=vd(n,t);for(let i=0;i<e.length;i++)tl(n.g,e[i]);Md(n,t)}}),wd),jr=bn((function(n,e,t){return n.h===0&&(Sn(e,t,(n=Os(n.g))===0?void 0:n),!0)}),A0,wd),Ct=bn((function(n,e,t){return n.h===0&&(Sn(e,t,xd(n.g)),!0)}),E0,f0),$r=bn((function(n,e,t){return n.h===0&&(Sn(e,t,(n=xd(n.g))===!1?void 0:n),!0)}),E0,f0),fn=vo((function(n,e,t){return n.h===2&&(n=yd(n),go(e,0|e[Ee],t,!1).push(n),!0)}),(function(n,e,t){if((e=yo(so,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&nl(i,s,Dg(r))}}),Sd),Ls=bn((function(n,e,t){return n.h===2&&(Sn(e,t,(n=yd(n))===""?void 0:n),!0)}),R0,Sd),pt=bn((function(n,e,t){return n.h===2&&(Sn(e,t,yd(n)),!0)}),R0,Sd),Jt=(function(n,e,t=bd){return new xo(n,e,t)})((function(n,e,t,i,s){return n.h===2&&(i=Ns(void 0,i,!0),go(e,0|e[Ee],t,!0).push(i),wa(n,i,s),!0)}),(function(n,e,t,i,s){if(Array.isArray(e))for(let r=0;r<e.length;r++)C0(n,e[r],t,i,s)})),ft=il((function(n,e,t,i,s,r){return n.h===2&&(s0(e,0|e[Ee],r,t),wa(n,e=pd(e,i,t),s),!0)}),C0),L0=bn((function(n,e,t){return n.h===2&&(Sn(e,t,d0(n)),!0)}),I0,g0),Sv=vo((function(n,e,t){return(n.h===0||n.h===2)&&(e=go(e,0|e[Ee],t,!1),n.h==2?el(n,as,e):e.push(as(n.g)),!0)}),(function(n,e,t){if((e=yo(Yg,e))!=null)for(let o=0;o<e.length;o++){var i=n,s=t,r=e[o];r!=null&&(Xn(i,s,0),_o(i.g,r))}}),p0),wv=bn((function(n,e,t){return n.h===0&&(Sn(e,t,(n=as(n.g))===0?void 0:n),!0)}),(function(n,e,t){(e=Yg(e))!=null&&e!=null&&(Xn(n,t,0),_o(n.g,e))}),p0),Gn=bn((function(n,e,t){return n.h===0&&(Sn(e,t,Os(n.g)),!0)}),(function(n,e,t){(e=po(e))!=null&&(e=parseInt(e,10),Xn(n,t,0),tl(n.g,e))}),_0),zu=class{constructor(e,t){this.h=e,this.g=t,this.l=ot,this.m=Ce,this.defaultValue=void 0}register(){Vc(this)}};Gm=class extends we{constructor(n){super(n)}},Wm=[0,Ls,bn((function(n,e,t){return n.h===2&&(Sn(e,t,(n=d0(n))===ur()?void 0:n),!0)}),(function(n,e,t){if(e!=null){if(e instanceof we){let i=e.Oa;return void(i&&(e=i(e),e!=null&&nl(n,t,gd(e).buffer)))}if(Array.isArray(e))return}I0(n,e,t)}),g0)],Xm=globalThis.trustedTypes;D0=[0,Ot,Gn,Ct,-1,al,Gn,-1],Av=class extends we{constructor(n){super(n)}},U0=[0,Ct,pt,Ct,Gn,-1,vo((function(n,e,t){return(n.h===0||n.h===2)&&(e=go(e,0|e[Ee],t,!1),n.h==2?el(n,pv,e):e.push(Os(n.g)),!0)}),(function(n,e,t){if((e=yo(po,e))!=null&&e.length){t=vd(n,t);for(let i=0;i<e.length;i++)tl(n.g,e[i]);Md(n,t)}}),_0),pt,-1,[0,Ct,-1],Gn,Ct,-1],N0=[0,pt,-2],Ym=class extends we{constructor(n){super(n)}},F0=[0],O0=[0,Ot,Ct,1,Ct,-3],Wn=class extends we{constructor(n){super(n,2)}},qt={};qt[336783863]=[0,pt,Ct,-1,Ot,[0,[1,2,3,4,5,6,7,8,9],ft,F0,ft,U0,ft,N0,ft,O0,ft,D0,ft,[0,pt,-2],ft,[0,pt,Gn],ft,[0,Gn,pt,-1],ft,[0,Gn,-1]],[0,pt],Ct,[0,[1,3],[2,4],ft,[0,al],-1,ft,[0,fn],-1,Jt,[0,pt,-1]],pt];Km=[0,bu,-1,$r,-3,bu,al,Ls,jr,bu,-1,$r,jr,$r,-2,Ls];Mn=class extends we{constructor(n){super(n,500)}o(n){return Ce(this,0,7,n)}},pa=[-1,{}],Zm=[0,pt,1,pa],jm=[0,pt,fn,pa];Un=class extends we{constructor(n){super(n,500)}o(n){return Ce(this,0,1001,n)}},k0=[-500,Jt,[-500,Ls,-1,fn,-3,[-2,qt,Ct],Jt,Wm,jr,-1,Zm,jm,Jt,[0,Ls,$r],Ls,Km,jr,fn,987,fn],4,Jt,[-500,pt,-1,[-1,{}],998,pt],Jt,[-500,pt,fn,-1,[-2,{},Ct],997,fn,-1],jr,Jt,[-500,pt,fn,pa,998,fn],fn,jr,Zm,jm,Jt,[0,Ls,-1,pa],fn,-2,Km,Ls,-1,$r,[0,$r,wv],978,pa,Jt,Wm];Un.prototype.g=cl(k0);Ev=Hs(Un,k0),Rv=class extends we{constructor(n){super(n)}},B0=class extends we{constructor(n){super(n)}g(){return os(this,Rv,1)}},z0=[0,Jt,[0,Ot,Xt,pt,-1]],ll=Hs(B0,z0),Cv=class extends we{constructor(n){super(n)}},Iv=class extends we{constructor(n){super(n)}},wu=class extends we{constructor(n){super(n)}h(){return ot(this,Cv,2)}g(){return os(this,Iv,5)}},V0=Hs(class extends we{constructor(n){super(n)}},[0,fn,al,Id,[0,Gn,[0,Ot,-3],[0,Xt,-3],[0,Ot,-1,[0,Jt,[0,Ot,-2]]],Jt,[0,Xt,-1,pt,Xt]],pt,-1,ks,Jt,[0,Ot,Xt],fn,ks]),H0=class extends we{constructor(n){super(n)}},Qr=Hs(class extends we{constructor(n){super(n)}},[0,Jt,[0,Xt,-4]]),G0=class extends we{constructor(n){super(n)}},Ta=Hs(class extends we{constructor(n){super(n)}},[0,Jt,[0,Xt,-4]]),Pv=class extends we{constructor(n){super(n)}},Lv=[0,Ot,-1,Id,Gn],W0=class extends we{constructor(n){super(n)}};W0.prototype.g=cl([0,Xt,-4,ks]);Dv=class extends we{constructor(n){super(n)}},Uv=Hs(class extends we{constructor(n){super(n)}},[0,Jt,[0,1,Ot,pt,z0],ks]),Jm=class extends we{constructor(n){super(n)}},Nv=class extends we{constructor(n){super(n)}ma(){let n=n0(this);return n??ur()}},Fv=class extends we{constructor(n){super(n)}},X0=[1,2],Ov=Hs(class extends we{constructor(n){super(n)}},[0,Jt,[0,X0,ft,[0,Id],ft,[0,L0],Ot,pt],ks]),Pd=class extends we{constructor(n){super(n)}},q0=[0,pt,Ot,Xt,fn,-1],$m=class extends we{constructor(n){super(n)}},kv=[0,Ct,-1],Qm=class extends we{constructor(n){super(n)}},Pc=[1,2,3,4,5],Bc=class extends we{constructor(n){super(n)}g(){return n0(this)!=null}h(){return ai(this,2)!=null}},It=class extends we{constructor(n){super(n)}g(){return qg(ro(this,2))??!1}},Y0=[0,L0,pt,[0,Ot,ks,-1],[0,bv,ks]],Bt=[0,Y0,Ct,[0,Pc,ft,O0,ft,U0,ft,D0,ft,F0,ft,N0],Gn],hl=class extends we{constructor(n){super(n)}},Ld=[0,Bt,Xt,-1,Ot],Bv=Mi(502141897,hl);qt[502141897]=Ld;zv=Hs(class extends we{constructor(n){super(n)}},[0,[0,Gn,-1,Mv,Sv],Lv]),K0=class extends we{constructor(n){super(n)}},Z0=class extends we{constructor(n){super(n)}},Dd=[0,Bt,Xt,[0,Bt],Ct],j0=[0,Bt,Ld,Dd,Xt,[0,[0,Y0]]],Vv=Mi(508968150,Z0);qt[508968150]=j0,qt[508968149]=Dd;J0=class extends we{constructor(n){super(n)}},Hv=Mi(513916220,J0);qt[513916220]=[0,Bt,j0,Ot];Kr=class extends we{constructor(n){super(n)}h(){return ot(this,Pd,2)}g(){St(this,2)}},$0=[0,Bt,q0];qt[478825465]=$0;Gv=class extends we{constructor(n){super(n)}},Q0=class extends we{constructor(n){super(n)}},Ud=class extends we{constructor(n){super(n)}},Nd=class extends we{constructor(n){super(n)}},e1=class extends we{constructor(n){super(n)}},eg=[0,Bt,[0,Bt],$0,-1],t1=[0,Bt,Xt,Ot],Fd=[0,Bt,Xt],n1=[0,Bt,t1,Fd,Xt],Wv=Mi(479097054,e1);qt[479097054]=[0,Bt,n1,eg],qt[463370452]=eg,qt[464864288]=t1;Xv=Mi(462713202,Nd);qt[462713202]=n1,qt[474472470]=Fd;qv=class extends we{constructor(n){super(n)}},i1=class extends we{constructor(n){super(n)}},s1=class extends we{constructor(n){super(n)}},r1=class extends we{constructor(n){super(n)}},Od=[0,Bt,Xt,-1,Ot],Vu=[0,Bt,Xt,Ct];r1.prototype.g=cl([0,Bt,Fd,[0,Bt],Ld,Dd,Od,Vu]);o1=class extends we{constructor(n){super(n)}},Yv=Mi(456383383,o1);qt[456383383]=[0,Bt,q0];a1=class extends we{constructor(n){super(n)}},Kv=Mi(476348187,a1);qt[476348187]=[0,Bt,kv];c1=class extends we{constructor(n){super(n)}},tg=class extends we{constructor(n){super(n)}},l1=[0,Gn,-1],Zv=Mi(458105876,class extends we{constructor(n){super(n)}g(){var n=this.u;let e=0|n[Ee],t=2&e;return n=(function(i,s,r){var o=tg;let a=2&s,c=!1;if(r==null){if(a)return Om();r=[]}else if(r.constructor===ki){if((2&r.M)==0||a)return r;r=r.da()}else Array.isArray(r)?c=!!(2&(0|r[Ee])):r=[];if(a){if(!r.length)return Om();c||(c=!0,fo(r))}else c&&(c=!1,r=i0(r));return c||(64&(0|r[Ee])?r[Ee]&=-33:32&s&&Gc(r,32)),Pt(i,s,2,o=new ki(r,o,iv,void 0)),o})(n,e,cs(n,e,2)),!t&&tg&&(n.pa=!0),n}});qt[458105876]=[0,l1,vv,[!0,ks,[0,pt,-1,fn]]];kd=class extends we{constructor(n){super(n)}},h1=Mi(458105758,kd);qt[458105758]=[0,Bt,pt,l1];u1=class extends we{constructor(n){super(n)}},jv=Mi(443442058,u1);qt[443442058]=[0,Bt,pt,Ot,Xt,fn,-1,Ct,Xt],qt[514774813]=Od;d1=class extends we{constructor(n){super(n)}},Jv=Mi(516587230,d1);qt[516587230]=[0,Bt,Od,Vu,Xt],qt[518928384]=Vu;$v=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);Is=class{};Is.forVisionTasks=function(n){return ca("vision",n)},Is.forTextTasks=function(n){return ca("text",n)},Is.forGenAiExperimentalTasks=function(n){return ca("genai_experimental",n)},Is.forGenAiTasks=function(n){return ca("genai",n)},Is.forAudioTasks=function(n){return ca("audio",n)},Is.isSimdSupported=function(){return p1()};Gu=class{constructor(n){this.g=n,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(n,e=!0){if(e){let t=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ot(this.baseOptions,Bc,1)?.g()||ot(this.baseOptions,Bc,1)?.h()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ot(i.baseOptions,Qm,3);if(!r){var o=r=new Qm,a=new Ym;fa(o,4,Pc,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new Av,fa(s,2,Pc,o)):(s=r,o=new Ym,fa(s,4,Pc,o))),Ce(i.baseOptions,0,3,r)})(this,t),t.modelAssetPath)return fetch(t.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${t.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Tu(this,"/model.dat"),this.m(),this.J()}));if(t.modelAssetBuffer instanceof Uint8Array)Tu(this,t.modelAssetBuffer);else if(t.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(t.modelAssetBuffer).then((i=>{Tu(this,i),this.m(),this.J()}))}return this.m(),this.J(),Promise.resolve()}J(){}ca(){let n;if(this.g.ca((e=>{n=Ev(e)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,e){this.g.attachErrorListener(((t,i)=>{this.G.push(Error(i))})),this.g.Ha(),this.g.setGraph(n,e),this.A=void 0,ag(this)}finishProcessing(){this.g.finishProcessing(),ag(this)}close(){this.A=void 0,this.g.closeGraph()}};Gu.prototype.close=Gu.prototype.close;Wu=class{constructor(e,t,i,s){this.g=e,this.h=t,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};Mo=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=vn(n.createProgram(),"Failed to create WebGL program"),this.Z=cg(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.Y=cg(this,this.G(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.P=n.getAttribLocation(this.h,"aVertex"),this.J=n.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.Z),n.deleteShader(this.Y)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}},e2=class extends Mo{G(){return`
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
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.B=Bs(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Bs(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.L=vn(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=vn(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.K=vn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.K,0),n.uniform1i(this.L,1),n.uniform1i(this.U,2)}close(){this.B&&this.g.deleteTexture(this.B),this.j&&this.g.deleteTexture(this.j),super.close()}},t2=class extends Mo{G(){return`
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
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Bs(this,n),n.activeTexture(n.TEXTURE2),this.B=Bs(this,n)}m(){super.m();let n=this.g;this.K=vn(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.L=vn(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.H=vn(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.H,0),n.uniform1i(this.K,1),n.uniform1i(this.L,2)}close(){this.j&&this.g.deleteTexture(this.j),this.B&&this.g.deleteTexture(this.B),super.close()}};jt=class{constructor(n,e,t,i,s,r,o){this.g=n,this.m=e,this.j=t,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--hg===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Da(){return!!ns(this,0)}ja(){return!!ns(this,1)}R(){return!!ns(this,2)}ia(){return(e=ns(n=this,0))||(e=Xu(n),e=new Uint8Array(e.map((t=>255*t))),n.g.push(e)),e;var n,e}ha(){return Xu(this)}N(){return _1(this)}clone(){let n=[];for(let e of this.g){let t;if(e instanceof Uint8Array)t=new Uint8Array(e);else if(e instanceof Float32Array)t=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=co(this),s=Hd(this);i.activeTexture(i.TEXTURE1),t=Bs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,t);let r=x1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),pl(s,i,t),Aa(s,i,!1,(()=>{y1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),qu(this)})),Vd(s),qu(this)}}n.push(t)}return new jt(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&co(this).deleteTexture(ns(this,2)),hg=-1}};jt.prototype.close=jt.prototype.close,jt.prototype.clone=jt.prototype.clone,jt.prototype.getAsWebGLTexture=jt.prototype.N,jt.prototype.getAsFloat32Array=jt.prototype.ha,jt.prototype.getAsUint8Array=jt.prototype.ia,jt.prototype.hasWebGLTexture=jt.prototype.R,jt.prototype.hasFloat32Array=jt.prototype.ja,jt.prototype.hasUint8Array=jt.prototype.Da;hg=250,n2={color:"white",lineWidth:4,radius:6};Cn=class{constructor(n,e){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=e):this.j=n}wa(n,e){if(n){var t=la(this);e=Au(e),t.save();var i=t.canvas,s=0;for(let r of n)t.fillStyle=es(e.fillColor,{index:s,from:r}),t.strokeStyle=es(e.color,{index:s,from:r}),t.lineWidth=es(e.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,es(e.radius,{index:s,from:r}),0,2*Math.PI),t.fill(n),t.stroke(n),++s;t.restore()}}va(n,e,t){if(n&&e){var i=la(this);t=Au(t),i.save();var s=i.canvas,r=0;for(let o of e){i.beginPath(),e=n[o.start];let a=n[o.end];e&&a&&(i.strokeStyle=es(t.color,{index:r,from:e,to:a}),i.lineWidth=es(t.lineWidth,{index:r,from:e,to:a}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}sa(n,e){let t=la(this);e=Au(e),t.save(),t.beginPath(),t.lineWidth=es(e.lineWidth,{}),t.strokeStyle=es(e.color,{}),t.fillStyle=es(e.fillColor,{}),t.moveTo(n.originX,n.originY),t.lineTo(n.originX+n.width,n.originY),t.lineTo(n.originX+n.width,n.originY+n.height),t.lineTo(n.originX,n.originY+n.height),t.lineTo(n.originX,n.originY),t.stroke(),t.fill(),t.restore()}ta(n,e,t=[0,0,0,255]){this.l?(function(i,s,r,o){let a=ba(i);dg(i,s,(c=>{fg(i,c,r,o),(c=la(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,t,e):fg(this,n.N(),t,e)}ua(n,e,t){this.l?(function(i,s,r,o){let a=ba(i);dg(i,s,(c=>{pg(i,c,r,o),(c=la(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,n,e,t):pg(this,n.N(),e,t)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};Cn.prototype.close=Cn.prototype.close,Cn.prototype.drawConfidenceMask=Cn.prototype.ua,Cn.prototype.drawCategoryMask=Cn.prototype.ta,Cn.prototype.drawBoundingBox=Cn.prototype.sa,Cn.prototype.drawConnectors=Cn.prototype.va,Cn.prototype.drawLandmarks=Cn.prototype.wa,Cn.lerp=function(n,e,t,i,s){return ug(i*(1-(n-e)/(t-e))+s*(1-(t-n)/(t-e)),i,s)},Cn.clamp=ug;en=class{constructor(n,e,t,i,s,r,o){this.g=n,this.j=e,this.m=t,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--gg===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ca(){return!!Oi(this,0)}ka(){return!!Oi(this,1)}R(){return!!Oi(this,2)}Aa(){return v1(this)}za(){var n=Oi(this,1);return n||(Lc(this),Dc(this),n=mg(this),ua(this),this.g.push(n),this.j=!0),n}N(){return Lc(this)}clone(){let n=[];for(let e of this.g){let t;if(e instanceof ImageData)t=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=lo(this),s=ml(this);i.activeTexture(i.TEXTURE1),t=Bs(s,i),i.bindTexture(i.TEXTURE_2D,t),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),pl(s,i,t),Aa(s,i,!1,(()=>{Dc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ua(this)})),Vd(s),ua(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);Lc(this),Dc(this),t=mg(this),ua(this)}n.push(t)}return new en(n,this.ka(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Oi(this,1).close(),this.m&&lo(this).deleteTexture(Oi(this,2)),gg=-1}};en.prototype.close=en.prototype.close,en.prototype.clone=en.prototype.clone,en.prototype.getAsWebGLTexture=en.prototype.N,en.prototype.getAsImageBitmap=en.prototype.za,en.prototype.getAsImageData=en.prototype.Aa,en.prototype.hasWebGLTexture=en.prototype.R,en.prototype.hasImageBitmap=en.prototype.ka,en.prototype.hasImageData=en.prototype.Ca;gg=250;i2=(function(n){return class extends n{Ha(){this.i._registerModelResourcesGraphService()}}})((_g=class{constructor(n,e){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:m1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let e=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(e),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,e){let t=n.length,i=this.i._malloc(t);this.i.HEAPU8.set(n,i),e?this.i._changeBinaryGraph(t,i):this.i._changeTextGraph(t,i),this.i._free(i)}configureAudio(n,e,t,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ae(this,i||"input_audio",(r=>{Ae(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,e??0,t)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Ui(this,"__graph_config__",(e=>{n(e)})),Ae(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=e}addAudioToStream(n,e,t){this.addAudioToStreamWithShape(n,0,0,e,t)}addAudioToStreamWithShape(n,e,t,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ae(this,i,(o=>{this.i._addAudioToInputStream(this.g,e,t,o,s)}))}addGpuBufferToStream(n,e,t){Ae(this,e,(i=>{let[s,r]=rg(this,n,i);this.i._addBoundTextureToStream(i,s,r,t)}))}addBoolToStream(n,e,t){Ae(this,e,(i=>{this.i._addBoolToInputStream(n,i,t)}))}addDoubleToStream(n,e,t){Ae(this,e,(i=>{this.i._addDoubleToInputStream(n,i,t)}))}addFloatToStream(n,e,t){Ae(this,e,(i=>{this.i._addFloatToInputStream(n,i,t)}))}addIntToStream(n,e,t){Ae(this,e,(i=>{this.i._addIntToInputStream(n,i,t)}))}addUintToStream(n,e,t){Ae(this,e,(i=>{this.i._addUintToInputStream(n,i,t)}))}addStringToStream(n,e,t){Ae(this,e,(i=>{Ae(this,n,(s=>{this.i._addStringToInputStream(s,i,t)}))}))}addStringRecordToStream(n,e,t){Ae(this,e,(i=>{og(this,Object.keys(n),(s=>{og(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,t)}))}))}))}addProtoToStream(n,e,t,i){Ae(this,t,(s=>{Ae(this,e,(r=>{let o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,e){Ae(this,n,(t=>{this.i._addEmptyPacketToInputStream(t,e)}))}addBoolVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,t)}))}addDoubleVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,t)}))}addFloatVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,t)}))}addIntVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,t)}))}addUintVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,t)}))}addStringVectorToStream(n,e,t){Ae(this,e,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Ae(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,t)}))}addBoolToInputSidePacket(n,e){Ae(this,e,(t=>{this.i._addBoolToInputSidePacket(n,t)}))}addDoubleToInputSidePacket(n,e){Ae(this,e,(t=>{this.i._addDoubleToInputSidePacket(n,t)}))}addFloatToInputSidePacket(n,e){Ae(this,e,(t=>{this.i._addFloatToInputSidePacket(n,t)}))}addIntToInputSidePacket(n,e){Ae(this,e,(t=>{this.i._addIntToInputSidePacket(n,t)}))}addUintToInputSidePacket(n,e){Ae(this,e,(t=>{this.i._addUintToInputSidePacket(n,t)}))}addStringToInputSidePacket(n,e){Ae(this,e,(t=>{Ae(this,n,(i=>{this.i._addStringToInputSidePacket(i,t)}))}))}addProtoToInputSidePacket(n,e,t){Ae(this,t,(i=>{Ae(this,e,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,t)}))}addDoubleVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,t)}))}addFloatVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,t)}))}addIntVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,t)}))}addUintVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,t)}))}addStringVectorToInputSidePacket(n,e){Ae(this,e,(t=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Ae(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,t)}))}attachBoolListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachBoolListener(t)}))}attachBoolVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachBoolVectorListener(t)}))}attachIntListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachIntListener(t)}))}attachIntVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachIntVectorListener(t)}))}attachUintListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachUintListener(t)}))}attachUintVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachUintVectorListener(t)}))}attachDoubleListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachDoubleListener(t)}))}attachDoubleVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachDoubleVectorListener(t)}))}attachFloatListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachFloatListener(t)}))}attachFloatVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachFloatVectorListener(t)}))}attachStringListener(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.i._attachStringListener(t)}))}attachStringVectorListener(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.i._attachStringVectorListener(t)}))}attachProtoListener(n,e,t){Ui(this,n,e),Ae(this,n,(i=>{this.i._attachProtoListener(i,t||!1)}))}attachProtoVectorListener(n,e,t){Cs(this,n,e),Ae(this,n,(i=>{this.i._attachProtoVectorListener(i,t||!1)}))}attachAudioListener(n,e,t){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ui(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)})),Ae(this,n,(i=>{this.i._attachAudioListener(i,t||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends _g{get ea(){return this.i}oa(n,e,t){Ae(this,e,(i=>{let[s,r]=rg(this,n,i);this.ea._addBoundTextureAsImageToStream(i,s,r,t)}))}V(n,e){Ui(this,n,e),Ae(this,n,(t=>{this.ea._attachImageListener(t)}))}ba(n,e){Cs(this,n,e),Ae(this,n,(t=>{this.ea._attachImageVectorListener(t)}))}})),ci=class extends i2{};Dn=class extends Gu{constructor(n,e,t,i){super(n),this.g=n,this.Z=e,this.U=t,this.na=i,this.P=new Mo}l(n,e=!0){if("runningMode"in n&&va(this.baseOptions,2,!!n.runningMode&&n.runningMode!=="IMAGE"),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,e)}close(){this.P.close(),super.close()}};Dn.prototype.close=Dn.prototype.close;Pn=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect_in",!1),this.j={detections:[]},Ce(n=this.h=new hl,0,1,e=new It),Te(this.h,2,.5),Te(this.h,3,.3)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Te(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Te(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}D(n,e){return this.j={detections:[]},li(this,n,e),this.j}F(n,e,t){return this.j={detections:[]},zi(this,n,t,e),this.j}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect_in"),ct(n,"detections");let e=new Wn;yi(e,Bv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect_in"),nt(t,"DETECTIONS:detections"),t.o(e),Yn(n,t),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=V0(r),this.j.detections.push(f1(i));xe(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Pn.prototype.detectForVideo=Pn.prototype.F,Pn.prototype.detect=Pn.prototype.D,Pn.prototype.setOptions=Pn.prototype.o,Pn.createFromModelPath=async function(n,e){return et(Pn,n,{baseOptions:{modelAssetPath:e}})},Pn.createFromModelBuffer=function(n,e){return et(Pn,n,{baseOptions:{modelAssetBuffer:e}})},Pn.createFromOptions=function(n,e){return et(Pn,n,e)};Gd=bi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Wd=bi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Xd=bi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),b1=bi([474,475],[475,476],[476,477],[477,474]),qd=bi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Yd=bi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),S1=bi([469,470],[470,471],[471,472],[472,469]),Kd=bi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),w1=[...Gd,...Wd,...Xd,...qd,...Yd,...Kd],T1=bi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);Nt=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ce(n=this.h=new Z0,0,1,e=new It),this.v=new K0,Ce(this.h,0,3,this.v),this.s=new hl,Ce(this.h,0,2,this.s),Bi(this.s,4,1),Te(this.s,2,.5),Te(this.v,2,.5),Te(this.h,4,.5)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numFaces"in n&&Bi(this.s,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Te(this.s,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Te(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Te(this.v,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}D(n,e){return xg(this),li(this,n,e),this.j}F(n,e,t){return xg(this),zi(this,n,t,e),this.j}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"face_landmarks");let e=new Wn;yi(e,Vv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"NORM_LANDMARKS:face_landmarks"),t.o(e),Yn(n,t),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Ta(r),this.j.faceLandmarks.push(ul(i));xe(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{xe(this,i)})),this.outputFaceBlendshapes&&(ct(n,"blendshapes"),nt(t,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=ll(r),this.j.faceBlendshapes.push(Bd(i.g()??[]));xe(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{xe(this,i)}))),this.outputFacialTransformationMatrixes&&(ct(n,"face_geometry"),nt(t,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ot(zv(r),Pv,2))&&this.j.facialTransformationMatrixes.push({rows:oi(i,1)??0??0,columns:oi(i,2)??0??0,data:cr(i,3,Vs,ar()).slice()??[]});xe(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{xe(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Nt.prototype.detectForVideo=Nt.prototype.F,Nt.prototype.detect=Nt.prototype.D,Nt.prototype.setOptions=Nt.prototype.o,Nt.createFromModelPath=function(n,e){return et(Nt,n,{baseOptions:{modelAssetPath:e}})},Nt.createFromModelBuffer=function(n,e){return et(Nt,n,{baseOptions:{modelAssetBuffer:e}})},Nt.createFromOptions=function(n,e){return et(Nt,n,e)},Nt.FACE_LANDMARKS_LIPS=Gd,Nt.FACE_LANDMARKS_LEFT_EYE=Wd,Nt.FACE_LANDMARKS_LEFT_EYEBROW=Xd,Nt.FACE_LANDMARKS_LEFT_IRIS=b1,Nt.FACE_LANDMARKS_RIGHT_EYE=qd,Nt.FACE_LANDMARKS_RIGHT_EYEBROW=Yd,Nt.FACE_LANDMARKS_RIGHT_IRIS=S1,Nt.FACE_LANDMARKS_FACE_OVAL=Kd,Nt.FACE_LANDMARKS_CONTOURS=w1,Nt.FACE_LANDMARKS_TESSELATION=T1;Ni=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!0),Ce(n=this.j=new J0,0,1,e=new It)}get baseOptions(){return ot(this.j,It,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){return super.l(n)}Ka(n,e,t){let i=typeof e!="function"?e:{};if(this.h=typeof e=="function"?e:t,li(this,n,i??{}),!this.h)return this.s}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"stylized_image");let e=new Wn;yi(e,Hv,this.j);let t=new Mn;qn(t,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"STYLIZED_IMAGE:stylized_image"),t.o(e),Yn(n,t),this.g.V("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new en([o],!1,!1,this.g.i.canvas,this.P,a,i),this.s=r=r?a.clone():a,this.h&&this.h(r),xe(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ni.prototype.stylize=Ni.prototype.Ka,Ni.prototype.setOptions=Ni.prototype.o,Ni.createFromModelPath=function(n,e){return et(Ni,n,{baseOptions:{modelAssetPath:e}})},Ni.createFromModelBuffer=function(n,e){return et(Ni,n,{baseOptions:{modelAssetBuffer:e}})},Ni.createFromOptions=function(n,e){return et(Ni,n,e)};Zd=bi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);zn=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ce(n=this.j=new e1,0,1,e=new It),this.s=new Nd,Ce(this.j,0,2,this.s),this.C=new Ud,Ce(this.s,0,3,this.C),this.v=new Q0,Ce(this.s,0,2,this.v),this.h=new Gv,Ce(this.j,0,3,this.h),Te(this.v,2,.5),Te(this.s,4,.5),Te(this.C,2,.5)}get baseOptions(){return ot(this.j,It,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){if(Bi(this.v,3,n.numHands??1),"minHandDetectionConfidence"in n&&Te(this.v,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Te(this.s,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Te(this.C,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var e=new Kr,t=e,i=Hu(n.cannedGesturesClassifierOptions,ot(this.h,Kr,3)?.h());Ce(t,0,2,i),Ce(this.h,0,3,e)}else n.cannedGesturesClassifierOptions===void 0&&ot(this.h,Kr,3)?.g();return n.customGesturesClassifierOptions?(Ce(t=e=new Kr,0,2,i=Hu(n.customGesturesClassifierOptions,ot(this.h,Kr,4)?.h())),Ce(this.h,0,4,e)):n.customGesturesClassifierOptions===void 0&&ot(this.h,Kr,4)?.g(),this.l(n)}Fa(n,e){return yg(this),li(this,n,e),vg(this)}Ga(n,e,t){return yg(this),zi(this,n,t,e),vg(this)}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"hand_gestures"),ct(n,"hand_landmarks"),ct(n,"world_hand_landmarks"),ct(n,"handedness");let e=new Wn;yi(e,Wv,this.j);let t=new Mn;qn(t,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"HAND_GESTURES:hand_gestures"),nt(t,"LANDMARKS:hand_landmarks"),nt(t,"WORLD_LANDMARKS:world_hand_landmarks"),nt(t,"HANDEDNESS:handedness"),t.o(e),Yn(n,t),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Ta(r);let o=[];for(let a of os(i,G0,1))o.push({x:kt(a,1)??0,y:kt(a,2)??0,z:kt(a,3)??0,visibility:kt(a,4)??0});this.landmarks.push(o)}xe(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{xe(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Qr(r);let o=[];for(let a of os(i,H0,1))o.push({x:kt(a,1)??0,y:kt(a,2)??0,z:kt(a,3)??0,visibility:kt(a,4)??0});this.worldLandmarks.push(o)}xe(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{xe(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Mg(i,!1)),xe(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{xe(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Mg(i)),xe(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};zn.prototype.recognizeForVideo=zn.prototype.Ga,zn.prototype.recognize=zn.prototype.Fa,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(n,e){return et(zn,n,{baseOptions:{modelAssetPath:e}})},zn.createFromModelBuffer=function(n,e){return et(zn,n,{baseOptions:{modelAssetBuffer:e}})},zn.createFromOptions=function(n,e){return et(zn,n,e)},zn.HAND_CONNECTIONS=Zd;Vn=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ce(n=this.h=new Nd,0,1,e=new It),this.s=new Ud,Ce(this.h,0,3,this.s),this.j=new Q0,Ce(this.h,0,2,this.j),Bi(this.j,3,1),Te(this.j,2,.5),Te(this.s,2,.5),Te(this.h,4,.5)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numHands"in n&&Bi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Te(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Te(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Te(this.s,2,n.minHandPresenceConfidence??.5),this.l(n)}D(n,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],li(this,n,e),bg(this)}F(n,e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],zi(this,n,t,e),bg(this)}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"hand_landmarks"),ct(n,"world_hand_landmarks"),ct(n,"handedness");let e=new Wn;yi(e,Xv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"LANDMARKS:hand_landmarks"),nt(t,"WORLD_LANDMARKS:world_hand_landmarks"),nt(t,"HANDEDNESS:handedness"),t.o(e),Yn(n,t),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Ta(r),this.landmarks.push(ul(i));xe(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{xe(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Qr(r),this.worldLandmarks.push(ma(i));xe(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{xe(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=ll(c);let l=[];for(let h of i.g())l.push({score:kt(h,2)??0,index:oi(h,1)??0??-1,categoryName:ai(h,3)??""??"",displayName:ai(h,4)??""??""});a.push(l)}o.call(r,...a),xe(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.detectForVideo=Vn.prototype.F,Vn.prototype.detect=Vn.prototype.D,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(n,e){return et(Vn,n,{baseOptions:{modelAssetPath:e}})},Vn.createFromModelBuffer=function(n,e){return et(Vn,n,{baseOptions:{modelAssetBuffer:e}})},Vn.createFromOptions=function(n,e){return et(Vn,n,e)},Vn.HAND_CONNECTIONS=Zd;A1=bi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);Rt=class extends Dn{constructor(n,e){super(new ci(n,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ce(n=this.j=new r1,0,1,e=new It),this.K=new Ud,Ce(this.j,0,2,this.K),this.Y=new qv,Ce(this.j,0,3,this.Y),this.s=new hl,Ce(this.j,0,4,this.s),this.H=new K0,Ce(this.j,0,5,this.H),this.v=new i1,Ce(this.j,0,6,this.v),this.L=new s1,Ce(this.j,0,7,this.L),Te(this.s,2,.5),Te(this.s,3,.3),Te(this.H,2,.5),Te(this.v,2,.5),Te(this.v,3,.3),Te(this.L,2,.5),Te(this.K,2,.5)}get baseOptions(){return ot(this.j,It,1)}set baseOptions(n){Ce(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Te(this.s,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Te(this.s,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Te(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Te(this.v,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Te(this.v,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Te(this.L,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Te(this.K,2,n.minHandLandmarksConfidence??.5),this.l(n)}D(n,e,t){let i=typeof e!="function"?e:{};return this.C=typeof e=="function"?e:t,Sg(this),li(this,n,i),wg(this)}F(n,e,t,i){let s=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:i,Sg(this),zi(this,n,s,e),wg(this)}m(){var n=new Un;Tt(n,"input_frames_image"),ct(n,"pose_landmarks"),ct(n,"pose_world_landmarks"),ct(n,"face_landmarks"),ct(n,"left_hand_landmarks"),ct(n,"left_hand_world_landmarks"),ct(n,"right_hand_landmarks"),ct(n,"right_hand_world_landmarks");let e=new Wn,t=new Gm;Nu(t,1,mo("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))St(s,2,jc(r,ld,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof ss||hr(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Nu(s,2,td(r,!1),ur())}})(t,this.j.g());let i=new Mn;qn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Fc(i,8,Gm,t),wt(i,"IMAGE:input_frames_image"),nt(i,"POSE_LANDMARKS:pose_landmarks"),nt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),nt(i,"FACE_LANDMARKS:face_landmarks"),nt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),nt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),nt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),nt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(e),Yn(n,i),dl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Rc(s,this.h.poseLandmarks),xe(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{xe(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Qr(s),o.push(ma(s)),xe(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{xe(this,s)})),this.outputPoseSegmentationMasks&&(nt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),ao(this,"pose_segmentation_mask"),this.g.V("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[ho(this,s,!0,!this.C)],xe(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],xe(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Rc(s,this.h.faceLandmarks),xe(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{xe(this,s)})),this.outputFaceBlendshapes&&(ct(n,"extra_blendshapes"),nt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=ll(s),o.push(Bd(s.g()??[]))),xe(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{xe(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Rc(s,this.h.leftHandLandmarks),xe(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{xe(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Qr(s),o.push(ma(s)),xe(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{xe(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Rc(s,this.h.rightHandLandmarks),xe(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{xe(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Qr(s),o.push(ma(s)),xe(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{xe(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Rt.prototype.detectForVideo=Rt.prototype.F,Rt.prototype.detect=Rt.prototype.D,Rt.prototype.setOptions=Rt.prototype.o,Rt.createFromModelPath=function(n,e){return et(Rt,n,{baseOptions:{modelAssetPath:e}})},Rt.createFromModelBuffer=function(n,e){return et(Rt,n,{baseOptions:{modelAssetBuffer:e}})},Rt.createFromOptions=function(n,e){return et(Rt,n,e)},Rt.HAND_CONNECTIONS=Zd,Rt.POSE_CONNECTIONS=A1,Rt.FACE_LANDMARKS_LIPS=Gd,Rt.FACE_LANDMARKS_LEFT_EYE=Wd,Rt.FACE_LANDMARKS_LEFT_EYEBROW=Xd,Rt.FACE_LANDMARKS_LEFT_IRIS=b1,Rt.FACE_LANDMARKS_RIGHT_EYE=qd,Rt.FACE_LANDMARKS_RIGHT_EYEBROW=Yd,Rt.FACE_LANDMARKS_RIGHT_IRIS=S1,Rt.FACE_LANDMARKS_FACE_OVAL=Kd,Rt.FACE_LANDMARKS_CONTOURS=w1,Rt.FACE_LANDMARKS_TESSELATION=T1;ii=class extends Dn{constructor(n,e){super(new ci(n,e),"input_image","norm_rect",!0),this.j={classifications:[]},Ce(n=this.h=new o1,0,1,e=new It)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return Ce(this.h,0,2,Hu(n,ot(this.h,Pd,2))),this.l(n)}qa(n,e){return this.j={classifications:[]},li(this,n,e),this.j}ra(n,e,t){return this.j={classifications:[]},zi(this,n,t,e),this.j}m(){var n=new Un;Tt(n,"input_image"),Tt(n,"norm_rect"),ct(n,"classifications");let e=new Wn;yi(e,Yv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),wt(t,"IMAGE:input_image"),wt(t,"NORM_RECT:norm_rect"),nt(t,"CLASSIFICATIONS:classifications"),t.o(e),Yn(n,t),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:os(r,Dv,1).map((a=>Bd(ot(a,B0,4)?.g()??[],oi(a,2)??0,ai(a,3)??"")))};return Lu(ro(r,2))!=null&&(o.timestampMs=Lu(ro(r,2))??0),o})(Uv(i)),xe(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ii.prototype.classifyForVideo=ii.prototype.ra,ii.prototype.classify=ii.prototype.qa,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=function(n,e){return et(ii,n,{baseOptions:{modelAssetPath:e}})},ii.createFromModelBuffer=function(n,e){return et(ii,n,{baseOptions:{modelAssetBuffer:e}})},ii.createFromOptions=function(n,e){return et(ii,n,e)};Hn=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!0),this.h=new a1,this.embeddings={embeddings:[]},Ce(n=this.h,0,1,e=new It)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){var e=this.h,t=ot(this.h,$m,2);return t=t?t.clone():new $m,n.l2Normalize!==void 0?va(t,1,n.l2Normalize):"l2Normalize"in n&&St(t,1),n.quantize!==void 0?va(t,2,n.quantize):"quantize"in n&&St(t,2),Ce(e,0,2,t),this.l(n)}xa(n,e){return li(this,n,e),this.embeddings}ya(n,e,t){return zi(this,n,t,e),this.embeddings}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"embeddings_out");let e=new Wn;yi(e,Kv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"EMBEDDINGS:embeddings_out"),t.o(e),Yn(n,t),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Ov(i),this.embeddings=(function(r){return{embeddings:os(r,Fv,1).map((o=>{let a={headIndex:oi(o,3)??0??-1,headName:ai(o,4)??""??""};if(r0(o,Jm,vu(o,1))!==void 0)o=cr(o=ot(o,Jm,vu(o,1)),1,Vs,ar()),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=ot(o,Nv,vu(o,2))?.ma()?.h()??c}return a})),timestampMs:Lu(ro(r,2))??0}})(i),xe(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.cosineSimilarity=function(n,e){if(n.floatEmbedding&&e.floatEmbedding)n=ig(n.floatEmbedding,e.floatEmbedding);else{if(!n.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=ig(ng(n.quantizedEmbedding),ng(e.quantizedEmbedding))}return n},Hn.prototype.embedForVideo=Hn.prototype.ya,Hn.prototype.embed=Hn.prototype.xa,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=function(n,e){return et(Hn,n,{baseOptions:{modelAssetPath:e}})},Hn.createFromModelBuffer=function(n,e){return et(Hn,n,{baseOptions:{modelAssetBuffer:e}})},Hn.createFromOptions=function(n,e){return et(Hn,n,e)};Yu=class{constructor(n,e,t){this.confidenceMasks=n,this.categoryMask=e,this.qualityScores=t}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Yu.prototype.close=Yu.prototype.close;In=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new kd,this.v=new c1,Ce(this.h,0,3,this.v),Ce(n=this.h,0,1,e=new It)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?St(this.h,2,mo(n.displayNamesLocale)):"displayNamesLocale"in n&&St(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}J(){(function(n){let e=os(n.ca(),Mn,1).filter((t=>(ai(t,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.s=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(ot(e[0],Wn,7)?.l()?.g()??new Map).forEach(((t,i)=>{n.s[Number(i)]=ai(t,1)??""}))})(this)}segment(n,e,t){let i=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:t,Tg(this),li(this,n,i),Ag(this)}Ia(n,e,t,i){let s=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:i,Tg(this),zi(this,n,s,e),Ag(this)}Ba(){return this.s}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect");let e=new Wn;yi(e,h1,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),t.o(e),Yn(n,t),dl(this,n),this.outputConfidenceMasks&&(ct(n,"confidence_masks"),nt(t,"CONFIDENCE_MASKS:confidence_masks"),ao(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ho(this,r,!0,!this.j))),xe(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],xe(this,i)}))),this.outputCategoryMask&&(ct(n,"category_mask"),nt(t,"CATEGORY_MASK:category_mask"),ao(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=ho(this,i,!1,!this.j),xe(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,xe(this,i)}))),ct(n,"quality_scores"),nt(t,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,xe(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};In.prototype.getLabels=In.prototype.Ba,In.prototype.segmentForVideo=In.prototype.Ia,In.prototype.segment=In.prototype.segment,In.prototype.setOptions=In.prototype.o,In.createFromModelPath=function(n,e){return et(In,n,{baseOptions:{modelAssetPath:e}})},In.createFromModelBuffer=function(n,e){return et(In,n,{baseOptions:{modelAssetBuffer:e}})},In.createFromOptions=function(n,e){return et(In,n,e)};Ku=class{constructor(n,e,t){this.confidenceMasks=n,this.categoryMask=e,this.qualityScores=t}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Ku.prototype.close=Ku.prototype.close;s2=class extends we{constructor(n){super(n)}},Zr=[0,Ot,-2],zc=[0,ts,-3,Ct,ts,-1],Eg=[0,zc],Rg=[0,zc,Ot,-1],Eu=class extends we{constructor(n){super(n)}},Cg=[0,ts,-1,Ct],r2=class extends we{constructor(n){super(n)}},Ig=class extends we{constructor(n){super(n)}},Zu=[1,2,3,4,5,6,7,8,9,10,14,15],E1=class extends we{constructor(n){super(n)}};E1.prototype.g=cl([0,Jt,[0,Zu,ft,zc,ft,[0,zc,Zr],ft,Eg,ft,[0,Eg,Zr],ft,Cg,ft,[0,ts,-3,Ct,Gn],ft,[0,ts,-3,Ct],ft,[0,pt,ts,-2,Ct,Ot,Ct,-1,2,ts,Zr],ft,Rg,ft,[0,Rg,Zr],ts,Zr,pt,ft,[0,ts,-3,Ct,Zr,-1],ft,[0,Jt,Cg]],pt,[0,pt,Ot,-1,Ct]]);Fi=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new kd,this.s=new c1,Ce(this.h,0,3,this.s),Ce(n=this.h,0,1,e=new It)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,e,t,i){let s=typeof t!="function"?t:{};this.j=typeof t=="function"?t:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,t=this.B+1,i=new E1;let r=new Ig;var o=new s2;if(Bi(o,1,255),Ce(r,0,12,o),e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var a=new Eu;va(a,3,!0),Te(a,1,e.keypoint.x),Te(a,2,e.keypoint.y),fa(r,5,Zu,a)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new r2,e.scribble))va(e=new Eu,3,!0),Te(e,1,a.x),Te(e,2,a.y),Fc(o,1,Eu,e);fa(r,15,Zu,o)}Fc(i,1,Ig,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",t),li(this,n,s);e:{try{let l=new Ku(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break e}this.j(l)}finally{fl(this)}c=void 0}return c}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"roi_in"),Tt(n,"norm_rect_in");let e=new Wn;yi(e,h1,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),wt(t,"IMAGE:image_in"),wt(t,"ROI:roi_in"),wt(t,"NORM_RECT:norm_rect_in"),t.o(e),Yn(n,t),dl(this,n),this.outputConfidenceMasks&&(ct(n,"confidence_masks"),nt(t,"CONFIDENCE_MASKS:confidence_masks"),ao(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>ho(this,r,!0,!this.j))),xe(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],xe(this,i)}))),this.outputCategoryMask&&(ct(n,"category_mask"),nt(t,"CATEGORY_MASK:category_mask"),ao(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=ho(this,i,!1,!this.j),xe(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,xe(this,i)}))),ct(n,"quality_scores"),nt(t,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,xe(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Fi.prototype.segment=Fi.prototype.segment,Fi.prototype.setOptions=Fi.prototype.o,Fi.createFromModelPath=function(n,e){return et(Fi,n,{baseOptions:{modelAssetPath:e}})},Fi.createFromModelBuffer=function(n,e){return et(Fi,n,{baseOptions:{modelAssetBuffer:e}})},Fi.createFromOptions=function(n,e){return et(Fi,n,e)};si=class extends Dn{constructor(n,e){super(new ci(n,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ce(n=this.h=new u1,0,1,e=new It)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?St(this.h,2,mo(n.displayNamesLocale)):"displayNamesLocale"in n&&St(this.h,2),n.maxResults!==void 0?Bi(this.h,3,n.maxResults):"maxResults"in n&&St(this.h,3),n.scoreThreshold!==void 0?Te(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&St(this.h,4),n.categoryAllowlist!==void 0?Oc(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&St(this.h,5),n.categoryDenylist!==void 0?Oc(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&St(this.h,6),this.l(n)}D(n,e){return this.j={detections:[]},li(this,n,e),this.j}F(n,e,t){return this.j={detections:[]},zi(this,n,t,e),this.j}m(){var n=new Un;Tt(n,"input_frame_gpu"),Tt(n,"norm_rect"),ct(n,"detections");let e=new Wn;yi(e,jv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.ObjectDetectorGraph"),wt(t,"IMAGE:input_frame_gpu"),wt(t,"NORM_RECT:norm_rect"),nt(t,"DETECTIONS:detections"),t.o(e),Yn(n,t),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=V0(r),this.j.detections.push(f1(i));xe(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{xe(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};si.prototype.detectForVideo=si.prototype.F,si.prototype.detect=si.prototype.D,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=async function(n,e){return et(si,n,{baseOptions:{modelAssetPath:e}})},si.createFromModelBuffer=function(n,e){return et(si,n,{baseOptions:{modelAssetBuffer:e}})},si.createFromOptions=function(n,e){return et(si,n,e)};ju=class{constructor(n,e,t){this.landmarks=n,this.worldLandmarks=e,this.segmentationMasks=t}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};ju.prototype.close=ju.prototype.close;yn=class extends Dn{constructor(n,e){super(new ci(n,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ce(n=this.h=new d1,0,1,e=new It),this.v=new s1,Ce(this.h,0,3,this.v),this.j=new i1,Ce(this.h,0,2,this.j),Bi(this.j,4,1),Te(this.j,2,.5),Te(this.v,2,.5),Te(this.h,4,.5)}get baseOptions(){return ot(this.h,It,1)}set baseOptions(n){Ce(this.h,0,1,n)}o(n){return"numPoses"in n&&Bi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Te(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Te(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Te(this.v,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}D(n,e,t){let i=typeof e!="function"?e:{};return this.s=typeof e=="function"?e:t,Pg(this),li(this,n,i),Lg(this)}F(n,e,t,i){let s=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:i,Pg(this),zi(this,n,s,e),Lg(this)}m(){var n=new Un;Tt(n,"image_in"),Tt(n,"norm_rect"),ct(n,"normalized_landmarks"),ct(n,"world_landmarks"),ct(n,"segmentation_masks");let e=new Wn;yi(e,Jv,this.h);let t=new Mn;qn(t,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),wt(t,"IMAGE:image_in"),wt(t,"NORM_RECT:norm_rect"),nt(t,"NORM_LANDMARKS:normalized_landmarks"),nt(t,"WORLD_LANDMARKS:world_landmarks"),t.o(e),Yn(n,t),dl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Ta(r),this.landmarks.push(ul(i));xe(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],xe(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Qr(r),this.worldLandmarks.push(ma(i));xe(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],xe(this,i)})),this.outputSegmentationMasks&&(nt(t,"SEGMENTATION_MASK:segmentation_masks"),ao(this,"segmentation_masks"),this.g.ba("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>ho(this,r,!0,!this.s))),xe(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],xe(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};yn.prototype.detectForVideo=yn.prototype.F,yn.prototype.detect=yn.prototype.D,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(n,e){return et(yn,n,{baseOptions:{modelAssetPath:e}})},yn.createFromModelBuffer=function(n,e){return et(yn,n,{baseOptions:{modelAssetBuffer:e}})},yn.createFromOptions=function(n,e){return et(yn,n,e)},yn.POSE_CONNECTIONS=A1});var I1={};Iy(I1,{detector:()=>C1});async function C1(n=!1){if(n&&!new OffscreenCanvas(2,2).getContext("webgl2"))throw Error("Main thread WebGL required");let e=await Is.forVisionTasks(new URL("./pose",location.href).href),t=a=>yn.createFromOptions(e,{baseOptions:{modelAssetPath:new URL("./pose/lite.task",location.href).href,delegate:"CPU"},runningMode:"VIDEO",numPoses:a,minPoseDetectionConfidence:.33,minPosePresenceConfidence:.36,minTrackingConfidence:.45,outputSegmentationMasks:!1}),i=await t(2),s=await Pn.createFromOptions(e,{baseOptions:{modelAssetPath:new URL("./pose/face.tflite",location.href).href,delegate:"CPU"},runningMode:"VIDEO",minDetectionConfidence:.4}).catch(()=>null),r=await t(1).catch(()=>null),o=-1/0;return(a,c,l=!1)=>{let h=!l||c-o>=240||!r;h&&(o=c);let u=(h?i:r).detectForVideo(a,c),d=u.landmarks.map((m,p)=>({p:m,w:u.worldLandmarks[p]}));if(d.length!==2||!s)return d;let f=a.videoWidth||a.displayWidth||a.width,g=a.videoHeight||a.displayHeight||a.height,_=s.detectForVideo(a,c).detections;return vm(d,_,f,g)}}var P1=mu(()=>{Mm();R1();typeof document>"u"&&C1(!0).then(n=>{self.onmessage=({data:{image:e,t,locked:i}})=>{try{self.postMessage({poses:n(e,t,i),t})}catch{self.postMessage({error:!0,t})}finally{e.close()}},self.postMessage({ready:!0})}).catch(()=>self.postMessage({error:!0}))});function _m(n){let e=n.querySelector(".plate"),t=matchMedia("(prefers-reduced-motion: reduce)"),i,s=!0,r=!0,o;function a(d){if(!i||document.hidden||n.hidden)return;let f=i.currentTime;for(let[g,_,m]of[[d?1920:1440,.026,.038],[385,.045,.064],[119,d?.025:.012,d?.32:.09]]){let p=i.createOscillator(),v=i.createGain();p.type=g===119?"triangle":"square",p.frequency.value=g,p.frequency.exponentialRampToValueAtTime(g*.81,f+m),v.gain.setValueAtTime(0,f),v.gain.linearRampToValueAtTime(_,f+.0015),v.gain.exponentialRampToValueAtTime(1e-4,f+m),p.connect(v).connect(i.destination),p.start(f),p.stop(f+m)}}let c=[[2350,!1],[125,!0],[310,!1],[95,!0],[5400,!1],[480,!0],[3350,!1],[150,!0]],l=0;function h(){if(!s||t.matches||document.hidden)return;let[d,f]=c[l++%c.length];o=setTimeout(()=>{r=f,e.classList.toggle("dark",!f),a(f),h()},d)}function u(){clearTimeout(o),r=!0,e.classList.remove("dark"),h()}return t.addEventListener("change",u),document.addEventListener("visibilitychange",u),h(),{enable(d){s&&!i&&(i=d,a(r))},stop(){s&&(s=!1,n.hidden=!0,clearTimeout(o),t.removeEventListener("change",u),document.removeEventListener("visibilitychange",u))}}}function xm(n){let e=document.querySelector("#tools"),t=document.querySelector("#lens"),i=document.querySelector("#fullscreen"),s=document.querySelector("#displayNote"),r={shoulder:"\uC5B4\uAE68 \uB108\uBA38",eyes:"1\uC778\uCE6D",wide:"3\uC778\uCE6D \uC804\uC2E0"},o=Object.keys(r),a=document.querySelector("#zoom"),c=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform+" "+navigator.userAgent),l=0,h,u=!1,d=()=>document.fullscreenElement||document.webkitFullscreenElement;function f(){let x=u||!!d(),y=c?x?"\uC9D1\uC911 \uBAA8\uB4DC \uC885\uB8CC":"\uC9D1\uC911 \uBAA8\uB4DC":x?"\uC804\uCCB4\uD654\uBA74 \uC885\uB8CC":"\uC804\uCCB4\uD654\uBA74";i.setAttribute("aria-label",y),i.title=y,i.setAttribute("aria-pressed",String(x)),i.querySelector("path").setAttribute("d",x?"M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6":"M9 3H3v6m18 0V3h-6M3 15v6h6m6 0h6v-6")}async function g(){let x=document.documentElement;if(c){u=!u,x.classList.toggle("focus",u),f();return}try{d()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(x.requestFullscreen||x.webkitRequestFullscreen).call(x)}catch{s.textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC804\uCCB4\uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. Safari\uC5D0\uC11C\uB294 \uD398\uC774\uC9C0 \uBA54\uB274\uC5D0\uC11C \uB3C4\uAD6C \uB9C9\uB300\uB97C \uAC00\uB824 \uBCF4\uC138\uC694.",s.hidden=!1,clearTimeout(h),h=setTimeout(()=>s.hidden=!0,5200)}f()}function _(x){let y=n();if(y?.setView){l=o.indexOf(x),y.setView(x),t.querySelector("span").textContent=r[x],t.setAttribute("aria-label","\uC2DC\uC810 \uC804\uD658 \xB7 \uD604\uC7AC "+r[x]);for(let A of document.querySelectorAll("[data-view]"))A.setAttribute("aria-pressed",String(A.dataset.view===x))}}function m(x){let y=n()?.zoom?.(x);y&&(a.value=Math.round(y*100),document.querySelector("#magnification").textContent=Number(y.toFixed(2))+"\xD7")}function p(){_(o[(l+1)%o.length])}a.oninput=()=>m(Number(a.value)/100/n().zoom(1));for(let x of document.querySelectorAll("[data-view]"))x.onclick=()=>_(x.dataset.view);i.onclick=g,t.onclick=p;for(let x of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(x,f);f();let v=document.querySelector("#appleTip");return v&&(v.hidden=!c),document.addEventListener("keydown",x=>{if(!(x.altKey||x.ctrlKey||x.metaKey||e.hidden||x.repeat||document.querySelector("dialog").open)){if(x.code==="KeyF")g();else if(x.code==="KeyV")p();else if(x.code==="Equal"||x.code==="Minus")m(x.code==="Equal"?1.1:1/1.1);else return;x.preventDefault()}}),{visible(x){let y=!!n()?.setView;e.hidden=!x||!y,document.querySelector("#lenses").hidden=!y,x&&y&&(_(o[l]),m(1)),x||(s.hidden=!0)},magnify:m}}function ym(n,e,t,i=()=>document.createElement("canvas")){let s=!1,r,o,a=-1/0,c,l=-1/0,h=-1,u=-1,d=()=>Math.max(n.getVideoPlaybackQuality?.().totalVideoFrames||0,n.webkitDecodedFrameCount||0),f=d(),g=()=>!s&&!document.hidden&&!e.muted&&e.readyState==="live"&&n.readyState>=2&&n.videoWidth>0&&n.videoHeight>0;function _(y){f=d(),l=y,t(y)}function m(y,A){if(s||(p(),!g()))return;let C=A.presentedFrames>h||A.mediaTime>u;h=A.presentedFrames??h,u=A.mediaTime??u,C&&_(performance.now())}function p(){try{r=n.requestVideoFrameCallback?.(m)}catch{r=void 0}}function v(){if(!g())return;let y=performance.now();if(r!=null&&y-l<105)return;if(d()>f){_(y);return}if(y-a<32)return;a=y;let A=0;try{if(!c){let I=i();I.width=32,I.height=24,c=I.getContext("2d",{willReadFrequently:!0})}c.drawImage(n,0,0,32,24);let T=c.getImageData(0,0,32,24).data;for(let I=0;I<T.length;I+=4)A=Math.imul(A,31)+T[I]+T[I+1]*3+T[I+2]|0}catch{return}let C=o!==void 0&&o!==A;o=A,C&&_(y)}p();let x=setInterval(v,32);return()=>{s=!0,clearInterval(x),r!=null&&n.cancelVideoFrameCallback?.(r),c&&(c.canvas.width=0),c=null}}var xn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),oa=n=>n&&Number.isFinite(n.x+n.y+n.z)&&(n.visibility??1)>.56&&n.x>.008&&n.x<.992&&n.y>.005&&n.y<.995,Rs=(n,e)=>(n+e)/2;function Py(n,e){if(![2,5].every(h=>oa(n[h])))return{};let t=Rs(n[2].x,n[5].x),i=Rs(n[2].y,n[5].y),s=Math.abs(n[2].x-n[5].x)*e;if(s<.018)return{};let r=Math.atan2(n[2].y-n[5].y,s),o=(n[0].y-i)/s,a=[7,8].every(h=>oa(n[h])),c=a?Rs(n[7].x,n[8].x):t,l=(n[0].x-c)*e/s;return{tilt:r,nod:o,yaw:l,ears:a,width:s}}function Ly(n){let e={};for(let t of["tilt","nod","yaw","width"]){let i=n.filter(s=>Number.isFinite(s.axes[t]));i.length>=n.length*.75&&(e[t]=i.reduce((s,r)=>s+r.axes[t],0)/i.length)}return e.ears=n.every(t=>t.axes.ears),e}var Yr=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z),xi=()=>({guard:!1,side:0,forward:0,arms:[],attack:null,label:"\uC911\uB9BD"}),Mc=class{constructor(){this.clearProfile(),this.reset()}clearProfile(){this.lastLead=null,this.profile=[{},{}]}reset(){this.lengths=[[],[]],this.raisedLeg=0,this.pulse=0,this.base=null,this.stable=[],this.last=0,this.flush()}flush(){this.beats=[],this.runUntil=0,this.turnSince=0,this.turnSign=0,this.history=[],this.locks=[!1,!1],this.cool=0}reject(e){return this.reset(),{hint:e}}read(e,t,i=4/3){if(e.length!==1)return this.reject(e.length?"\uD55C \uBA85\uB9CC \uD654\uBA74 \uC548\uC5D0":"\uD654\uBA74 \uC911\uC559\uC5D0 \uC11C\uC138\uC694");let{p:s,w:r=[]}=e[0],o=B=>s[B]&&Number.isFinite(s[B].x+s[B].y)&&(s[B].visibility??1)>.32&&s[B].x>=0&&s[B].x<=1&&s[B].y>=0&&s[B].y<=1,a=[11,12].every(B=>r[B]&&Number.isFinite(r[B].x+r[B].y+r[B].z));if(!o(0)&&o(2)&&o(5)){let B=s[2],O=s[5];s=s.slice(),s[0]={x:Rs(B.x,O.x),y:Rs(B.y,O.y)+Math.abs(B.x-O.x)*i*.52}}if(!o(0))return this.reject("\uC5BC\uAD74\uC774 \uBCF4\uC774\uAC8C");if(![11,12].every(o))return this.reject("\uC591\uCABD \uC5B4\uAE68\uAC00 \uBCF4\uC774\uAC8C");let c=Rs(s[11].x,s[12].x),l=Rs(s[11].y,s[12].y);t-this.last>340&&this.reset();let h=[23,24].every(B=>oa(s[B])),u=Math.abs(s[11].x-s[12].x)*i,d=a?(r[12].z-r[11].z)/Math.max(.22,Yr(r[11],r[12])):0,f=u/Math.sqrt(1-Math.min(.47,d*d));if(u<.055||l-s[0].y<.012)return this.reject("\uC870\uAE08 \uB354 \uAC00\uAE4C\uC774");let g=h?Rs(s[23].y,s[24].y)-l:0,_=this.base?.cropped??this.stable[0]?.cropped??g<.14,m=this.base??this.stable[0],p=f*(m?m.size/m.width:1.23),v=_||g<.14?p:g;this.last=t;let x=[0,1].map(B=>{let O=B+11,ie=r[O],Fe=r[O+2],pe=r[O+4],Re=B===0?1:-1;if(![O+2,O+4].every(Oe=>oa(s[Oe]))||!a||!Fe||!pe)return null;let ze=Yr(ie,Fe)+Yr(Fe,pe);if(!Number.isFinite(ze)||ze<.32||ze>1.2)return null;let ke=Math.min(...[O,O+2,O+4].map(Oe=>s[Oe].visibility??1)),P=ze/Math.max(.22,Yr(r[11],r[12])),xt=this.lengths[B];ke>.8&&P>1.05&&P<2.34&&xt.length<21&&xt.push(P);let Be=1;if(xt.length>=3){let Oe=[...xt].sort((_e,st)=>_e-st)[xt.length>>1];Be=xn(Oe/1.55,.86,1.14)}return{sign:Re,x:(s[O+4].x-c)*i/v,up:(l-s[O+4].y)/v,depth:(ie.z-pe.z)/ze,elbow:(ie.z-Fe.z)/ze,bend:Yr(ie,pe)/ze,wide:(s[O+2].x-c)*i/v*Re,elbowUp:(l-s[O+2].y)/v,turn:(r[12-B].z-ie.z)/ze,confidence:ke,reach:Be,speed:0}}),y=[25,26].every(B=>oa(s[B]))?(s[26].y-s[25].y)/v:null,A=(s[0].x-c)*i/v,C=h&&[23,24].every(B=>Number.isFinite(r[B]?.x+r[B]?.y+r[B]?.z)),T=C?(r[24].z-r[23].z)/Math.max(.16,Yr(r[23],r[24])):0,I=s[0].y,S=Py(s,i);if(!this.base){let B=x.every(Boolean)?x[0].up-x[1].up:0,O=Math.abs(B)>.16&&Math.max(x[0].up,x[1].up)>-.06?Math.sign(B):0,ie=this.stable[0];if(ie&&(Math.abs(ie.x-c)>.14||Math.abs(l-ie.y)>.14||Math.abs(I-ie.head)>.12)&&(this.stable=[]),this.stable.push({x:c,width:f,cropped:_,size:v,vote:O,t,knees:y,face:A,head:I,shoulder:d,hips:T,y:l,axes:S}),this.stable.length<3||t-this.stable[0].t<160)return{hint:"\uC0C1\uBC18\uC2E0 \uD655\uC778 \uC911"};let Fe=this.lastLead||(this.stable.reduce((Re,ze)=>Re+ze.vote,0)<0?-1:1),pe=Re=>this.stable.reduce((ze,ke)=>ze+ke[Re],0)/this.stable.length;this.base={cropped:_,width:pe("width"),axes:Ly(this.stable),x:pe("x"),size:pe("size"),lead:Fe,face:pe("face"),head:pe("head"),shoulder:pe("shoulder"),hips:pe("hips"),y:pe("y"),knees:this.stable.every(Re=>Re.knees!=null)?pe("knees"):null},this.lastLead=Fe}let M=this.base,R=xi();R.lead=M.lead,R.arms=x;let G=this.history.at(-1);if(G&&t-G.t>=12&&t-G.t<125)for(let[B,O]of x.entries()){let ie=G.arms[B];if(!O||!ie||Math.min(ie.confidence,O.confidence)<.8)continue;let Fe=Math.hypot(O.depth-ie.depth,(O.x-ie.x)*.8,(O.up-ie.up)*.8);O.speed=xn((Fe-.018)*1e3/(t-G.t),0,12)}let k=(B,O)=>Math.sign(B)*xn((Math.abs(B)-O)*6,0,1);if(R.side=k((c-M.x)*i/M.size,.105),R.forward=k(v/M.size-1,.055)*1.4,y!=null&&M.knees!=null){let B=y-M.knees;Math.abs(B)<.085&&(this.raisedLeg=0),Math.abs(B)>.19&&!this.raisedLeg&&(this.raisedLeg=Math.sign(B),this.pulse=t+265,this.stepDirection=this.raisedLeg*M.lead),t<this.pulse&&Math.abs(R.forward)<.15&&(R.forward=this.stepDirection*.73)}let z=xn((A-M.face)*3.1,-1,1),$=(B,O)=>Number.isFinite(S[B]+M.axes[B])?xn((S[B]-M.axes[B])*O,-1,1):0;R.tilt=$("tilt",2.5),R.nod=$("nod",2.1),R.gaze=xn(z*.84+(M.axes.ears===S.ears?$("yaw",2.65)*.7:0),-1,1);let W=a?d-M.shoulder:0,Q=C?T-M.hips:0;R.turn=xn((W*.65+Q*.35)*1.7,-1,1),R.sway=xn(z*1.35+R.tilt*.37+R.side*.29,-1,1);let X=S.width&&M.axes.width?1-S.width/M.axes.width:0;R.pull=xn((-R.forward*.54+xn((X-.05)*4)*.63)*(1-Math.abs(R.gaze)*.65));let oe=(I-M.head)*.66+(l-M.y)*.34;R.duck=xn((oe/M.size-.096)*5.3),R.duck>.26&&R.forward<0&&(R.forward*=1-R.duck);let ue=M.cropped||!C,ye=ue?Math.abs(W)>.28&&x.every(B=>B&&B.bend<.84&&B.depth<.68):Math.abs(W)>.24&&W*Q>.044&&Math.abs(Q)>.115;ue&&(R.turn=xn(W*1.48,-1,1)),!ye||t<this.cool?this.turnSince=0:(!this.turnSince||Math.sign(W)!==this.turnSign)&&(this.turnSign=Math.sign(W),this.turnSince=t);let K=x.every(B=>B&&B.confidence>.8&&B.speed<1.6&&B.bend<.8)&&Math.abs(W)>.35&&(ue?Math.abs(R.gaze)>.22:Math.abs(Q)>.16)?ue?146:105:ue?235:185;if(R.orbit=this.turnSince&&t-this.turnSince>=K?R.turn:0,R.orbit&&(R.side=xn(R.side+.45*R.orbit,-1,1)),R.guard=x.every(B=>B&&B.up>-.005&&B.up<.74&&Math.abs(B.x)<xn(.61*u/v,.44,.57)&&B.bend<.88&&B.depth<.66&&B.wide<.84&&B.elbowUp<-.04),R.label=R.duck>.4&&Math.abs(R.sway)>.38?"\uC704\uBE59":R.duck>.47?"\uB354\uD0B9":R.pull>.46?"\uD480\uBC31":Math.abs(R.sway)>.53?"\uC2AC\uB9BD":R.guard?"\uAC00\uB4DC":Math.abs(R.side)+Math.abs(R.forward)>.18?"\uC774\uB3D9":"\uC911\uB9BD",x.some(B=>!B))return this.beats=[],this.runUntil=0,this.history=[],R.orbit=0,this.turnSince=0,R.label="\uBBF8\uD655\uC815",{input:R};if(!R.guard&&R.duck<.31&&!R.orbit&&x.every(B=>B.bend<.82&&B.up<.19&&B.elbowUp<-.08&&B.depth<.57&&B.confidence>.69)){let B=x[0].up-x[1].up,O=Math.sign(B),ie=this.beats.at(-1);if(Math.abs(B)>.27&&O!==ie?.sign&&((!ie||t-ie.t>480)&&(this.beats=[]),(!this.beats.length||t-ie.t>=95)&&this.beats.push({sign:O,t}),this.beats.length>=3&&(this.runUntil=t+380,this.beats.shift())),t<this.runUntil)return R.run=!0,R.forward=1,R.label="\uB2EC\uB9AC\uAE30",this.history=[],{input:R}}else this.beats=[],this.runUntil=0;this.history=this.history.filter(B=>t-B.t<=310);for(let[B,O]of x.entries()){if(this.locks[B]){O.bend<.79&&O.depth<.58&&O.x*O.sign>-.05&&O.wide<.69&&(this.locks[B]=!1);continue}if(t<this.cool||!this.history.length||O.confidence<.69)continue;let ie=this.profile[B];for(let Fe=this.history.length-1;Fe>=0;Fe--){let pe=this.history[Fe],Re=pe.arms[B],ze=(t-pe.t)/1e3;if(ze<.015||Re.confidence<.67||Re.bend>.885)continue;let ke=ze<.028;if(ke&&(!Fe||Math.min(O.confidence,Re.confidence)<.94||Re.bend>.73))continue;let P=O.depth-Re.depth,xt=(Re.x-O.x)*O.sign,Be=O.elbow-Re.elbow,Oe=O.up-Re.up,_e=O.elbowUp-Re.elbowUp,st=ze<.065;if(st&&(Math.min(Re.confidence,O.confidence)<.86||Re.bend>.8))continue;let Me=ke?1.43:st?1.23:1;if(ke&&Be<.112)continue;let E=Re.up>.34&&Oe<-.275&&_e>.04&&O.up>-.3&&O.elbowUp>-.21&&O.depth>.48&&P>.145*Me&&Be>.074&&O.bend>.71&&O.wide>.32&&(O.turn-Re.turn>.055||Be>.16)&&Math.abs(xt)<.64,b=!E&&P>Me*(ie.straight??.205)&&P/ze>1.04&&O.depth>.55&&O.bend>.871&&O.bend-Re.bend>.1&&Be>.055*Me&&Math.abs(xt)<.7,D=!E&&xt>Me*(ie.hook??.405)&&xt/ze>1.85&&O.bend<.87&&O.elbowUp>-.25&&O.wide>.24&&O.depth>.22&&(O.turn-Re.turn>.048||Be>.075*Me)&&Re.x*O.sign>.26,Z=Oe>Me*(ie.uppercut??.43)&&Oe/ze>1.7&&_e>.17&&Re.up<-.23&&O.up>-.22&&O.up<.73&&O.bend<.86&&O.depth>.37&&P>.085&&Be>.063&&Math.abs(xt)<.36;if(R.guard){let J=x[1-B],Y=pe.arms[1-B];if(!Z||Be<.14||P<.16||O.depth<.5||Math.abs(J.up-Y.up)>.095||Math.abs(J.depth-Y.depth)>.08||Math.min(Re.confidence,O.confidence)<.84)continue}if(Number(b)+Number(D)+Number(Z)+Number(E)===1&&O.up>-.97&&O.up<.86){let J=D&&R.forward<-.28&&O.sign===M.lead,Y=E?"overhand":J?"check":Z?"uppercut":D?"hook":O.sign===M.lead?"jab":"cross";if(R.guard=!1,R.attack={kind:Y,hand:O.sign,level:O.up<-.81?"low":O.up<-.29?"body":"head",duration:t-pe.t},R.label=E?"\uC624\uBC84\uD578\uB4DC":J?"\uCCB4\uD06C\uD6C5":Z?B?"\uC624\uB978 \uC5B4\uD37C\uCEF7":"\uC67C \uC5B4\uD37C\uCEF7":D?B?"\uC624\uB978\uD6C5":"\uC67C\uD6C5":Y==="jab"?"\uC7BD":"\uC2A4\uD2B8\uB808\uC774\uD2B8",!E&&Math.min(Re.confidence,O.confidence)>.86){let be=b?"straight":D?"hook":Y,re=b?.205:D?.405:.43,me=b?P:D?xt:Oe;ie[be]=.83*(ie[be]??re)+.17*xn(me*.65,re*.82,re*1.11)}this.locks[B]=!0,this.cool=t+155,this.history=[],this.turnSince=0,R.orbit=0;break}!R.guard&&(P>.18||xt>.35||Oe>.4)&&(R.label="\uBBF8\uD655\uC815")}}return this.history.push({t,arms:x}),{input:R}}};var gl=class{constructor(e,t,i){Object.assign(this,{video:e,onSample:t,onError:i,tracker:new Mc,serial:0})}model(){return this.loading??=this.loadModel().finally(()=>this.loading=null)}async loadModel(){if(this.detect||this.worker)return;if(window.Worker&&window.createImageBitmap&&window.OffscreenCanvas&&!this.noWorker){let t;try{let i=new URL("./infer.js",import.meta.url);i.search=new URL(import.meta.url).search,t=new Worker(i),await new Promise((s,r)=>{let o=setTimeout(r,15e3);t.onmessage=a=>{clearTimeout(o),a.data.ready?s():r()},t.onerror=r}),this.worker=t,t.onmessage=s=>{if(!this.stream||s.data.t!==this.pending)return;if(s.data.error){if(this.useFrame){this.useFrame=!1,this.noFrame=!0,this.pending=null,this.latest=null;return}return this.fallback()}let{poses:r,t:o}=s.data;o===this.pending&&this.finish(r,o)},t.onerror=()=>this.fallback();return}catch{t?.terminate()}}let{detector:e}=await Promise.resolve().then(()=>(P1(),I1));this.detect=await e()}async fallback(){this.worker?.terminate(),this.worker=null,this.noWorker=!0,this.pending=null,this.pause();let e=this.serial;try{await this.model()}catch{this.serial===e&&this.error("\uC778\uC2DD \uBAA8\uB378\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}}close(){this.serial++,this.stopFrames(),this.pending=null,this.latest=null,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.video.srcObject=null,this.tracker.reset(),this.tracker.clearProfile()}error(e){this.close(),this.onError(e)}stopFrames(){clearInterval(this.watch),this.stopWatch?.(),this.stopWatch=null}pause(){let e=!document.hidden&&performance.now()-this.lastSample>340;this.tracker.reset(),this.pending=null,this.latest=null,this.onSample({stalled:e,hint:"\uC790\uC138\uB97C \uB2E4\uC2DC \uD655\uC778\uD569\uB2C8\uB2E4"})}waiting(e){this.tracker.reset(),this.onSample({pending:!0,hint:e})}async connect(){if(this.close(),!isSecureContext||!navigator.mediaDevices?.getUserMedia)return this.error("\uCE74\uBA54\uB77C\uB97C \uC9C0\uC6D0\uD558\uB294 Safari HTTPS \uD398\uC774\uC9C0\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694");let e=this.serial,t=this.video;try{let i=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:60,max:60}}});if(e!==this.serial){i.getTracks().forEach(h=>h.stop());return}this.stream=i;let s=i.getVideoTracks()[0];if(s.getSettings?.().facingMode==="environment")return this.error("\uC804\uBA74 \uCE74\uBA54\uB77C\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");s.onended=()=>{e===this.serial&&this.error("\uCE74\uBA54\uB77C \uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4")},s.onmute=()=>{e===this.serial&&this.pause()},t.muted=!0,t.playsInline=!0,t.autoplay=!0,t.srcObject=i;let r=!1,o=-1/0,a=-1/0,c=!1,l=()=>{e!==this.serial||document.hidden||(a=performance.now(),t.play()?.catch(h=>{h.name==="NotAllowedError"&&e===this.serial&&!c&&this.waiting("\uCE74\uBA54\uB77C \uC7AC\uC0DD\uC744 \uD5C8\uC6A9\uD558\uC138\uC694")}))};if(s.onunmute=l,this.lastFrame=this.lastSample=performance.now(),this.onSample({hint:"\uCE74\uBA54\uB77C \uC900\uBE44 \uC911"}),this.stopWatch=ym(t,s,h=>{e===this.serial&&(this.lastFrame=h,c||(c=!0,this.onSample({hint:"\uC0C1\uBC18\uC2E0 \uC778\uC2DD \uC900\uBE44 \uC911"})),!(!r||!this.worker&&!this.detect)&&(this.pending==null?this.capture(h):this.latest=h))}),l(),this.watch=setInterval(()=>{if(document.hidden||e!==this.serial)return;let h=performance.now(),u=h-this.lastFrame>1800;if(t.paused&&h-a>1100&&l(),u||h-this.lastSample>(r?4e3:18e3)){h-o>1500&&(o=h,this.waiting(u?"\uC0C8 \uCE74\uBA54\uB77C \uD504\uB808\uC784\uC744 \uD655\uC778 \uC911":"\uC790\uC138 \uC778\uC2DD \uBAA8\uB378 \uC900\uBE44 \uC911")),h-this.lastSample>8e3&&this.worker&&h-this.lastFrame<500&&this.fallback();return}h-this.lastSample>340&&this.tracker.base&&this.pause()},100),await this.model(),e!==this.serial)return;r=!0,this.lastSample=performance.now()}catch(i){e===this.serial&&this.error(i.name==="NotAllowedError"?"\uCE74\uBA54\uB77C \uAD8C\uD55C\uC774 \uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4":this.stream?"\uCE74\uBA54\uB77C \uB610\uB294 \uC778\uC2DD \uBAA8\uB378\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4":"\uC804\uBA74 \uCE74\uBA54\uB77C\uB97C \uD655\uC778\uD558\uC138\uC694")}}async capture(e){let t=!!this.tracker.base;this.pending=e;try{if(this.worker){if(this.useFrame=!1,!this.noFrame&&typeof VideoFrame=="function"){let s;try{s=new VideoFrame(this.video,{timestamp:Math.round(e*1e3)}),this.worker.postMessage({image:s,t:e,locked:t},[s]),this.useFrame=!0;return}catch{s?.close(),this.noFrame=!0}}let i=await createImageBitmap(this.video);if(e!==this.pending){i.close();return}this.worker.postMessage({image:i,t:e,locked:t},[i])}else this.detect?this.finish(this.detect(this.video,e,t),e):this.pending=null}catch{if(e!==this.pending)return;this.worker?this.fallback():this.error("\uC601\uC0C1 \uC778\uC2DD\uC744 \uB2E4\uC2DC \uC2DC\uC791\uD558\uC138\uC694")}}finish(e,t){let i=this.latest;if(this.pending=null,this.latest=null,!(document.hidden||!this.stream||this.stream.getVideoTracks()[0]?.muted)){if(this.lastSample=performance.now(),this.lastSample-t>340){this.pause();return}this.onSample(this.tracker.read(e,t,this.video.videoWidth/this.video.videoHeight),t),i>t&&this.lastSample-i<90&&this.stream&&this.video.readyState>=2&&this.capture(i)}}visible(){if(!this.stream)return;this.lastFrame=this.lastSample=performance.now(),this.pause();let e=this.serial;document.hidden||this.video.play().catch(()=>{e===this.serial&&this.error("\uCE74\uBA54\uB77C\uB97C \uB2E4\uC2DC \uC5F0\uACB0\uD558\uC138\uC694")})}};var p_=0,Df=1,m_=2;var Uf=1,g_=2,ji=3,Ci=0,hn=1,un=2,bs=0,vr=1,oc=2,Nf=3,Ff=4,__=5,js=100,x_=101,y_=102,v_=103,M_=104,b_=200,S_=201,w_=202,T_=203,Hl=204,Gl=205,A_=206,E_=207,R_=208,C_=209,I_=210,P_=211,L_=212,D_=213,U_=214,ch=0,lh=1,hh=2,Mr=3,uh=4,dh=5,fh=6,ph=7,Of=0,N_=1,F_=2,Ss=0,O_=1,k_=2,B_=3,z_=4,V_=5,H_=6,G_=7,bf="attached",W_="detached",kf=300,Dr=301,Ur=302,mh=303,gh=304,ac=306,Wi=1e3,Hi=1001,Fo=1002,an=1003,_h=1004;var Nr=1005;var Tn=1006,Ko=1007;var Pi=1008;var Ji=1009,Bf=1010,zf=1011,Zo=1012,xh=1013,Qs=1014,ui=1015,jo=1016,yh=1017,vh=1018,Fr=1020,Vf=35902,Hf=1021,Gf=1022,$n=1023,Wf=1024,Xf=1025,yr=1026,br=1027,Mh=1028,bh=1029,qf=1030,Sh=1031;var wh=1033,cc=33776,lc=33777,hc=33778,uc=33779,Th=35840,Ah=35841,Eh=35842,Rh=35843,Ch=36196,Ih=37492,Ph=37496,Lh=37808,Dh=37809,Uh=37810,Nh=37811,Fh=37812,Oh=37813,kh=37814,Bh=37815,zh=37816,Vh=37817,Hh=37818,Gh=37819,Wh=37820,Xh=37821,dc=36492,qh=36494,Yh=36495,Yf=36283,Kh=36284,Zh=36285,jh=36286;var Sr=2300,wr=2301,Vl=2302,Sf=2400,wf=2401,Tf=2402,X_=2500;var Kf=0,fc=1,Jo=2,q_=3200,Y_=3201;var Zf=0,K_=1,ws="",zt="srgb",cn="srgb-linear",Oa="linear",_t="srgb";var xr=7680;var Af=519,Z_=512,j_=513,J_=514,jf=515,$_=516,Q_=517,ex=518,tx=519,Wl=35044,Or=35048;var Jf="300 es",Gi=2e3,ka=2001;var _s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],L1=1234567,Na=Math.PI/180,Tr=180/Math.PI;function Ri(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function $f(n,e){return(n%e+e)%e}function o2(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function a2(n,e,t){return n!==e?(t-n)/(e-n):0}function Fa(n,e,t){return(1-t)*n+t*e}function c2(n,e,t,i){return Fa(n,e,1-Math.exp(-t*i))}function l2(n,e=1){return e-Math.abs($f(n,e*2)-e)}function h2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function u2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function d2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function f2(n,e){return n+Math.random()*(e-n)}function p2(n){return n*(.5-Math.random())}function m2(n){n!==void 0&&(L1=n);let e=L1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g2(n){return n*Na}function _2(n){return n*Tr}function x2(n){return(n&n-1)===0&&n!==0}function y2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function v2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M2(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kr={DEG2RAD:Na,RAD2DEG:Tr,generateUUID:Ri,clamp:Ze,euclideanModulo:$f,mapLinear:o2,inverseLerp:a2,lerp:Fa,damp:c2,pingpong:l2,smoothstep:h2,smootherstep:u2,randInt:d2,randFloat:f2,randFloatSpread:p2,seededRandom:m2,degToRad:g2,radToDeg:_2,isPowerOfTwo:x2,ceilPowerOfTwo:y2,floorPowerOfTwo:v2,setQuaternionFromProperEuler:M2,normalize:gt,denormalize:Ai},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],y=s[7],A=s[2],C=s[5],T=s[8];return r[0]=o*_+a*v+c*A,r[3]=o*m+a*x+c*C,r[6]=o*p+a*y+c*T,r[1]=l*_+h*v+u*A,r[4]=l*m+h*x+u*C,r[7]=l*p+h*y+u*T,r[2]=d*_+f*v+g*A,r[5]=d*m+f*x+g*C,r[8]=d*p+f*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jd.makeScale(e,t)),this}rotate(e){return this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jd=new Xe;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nx(){let n=Oo("canvas");return n.style.display="block",n}var D1={};function er(n){n in D1||(D1[n]=!0,console.warn(n))}function ix(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function sx(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rx(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var U1=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N1=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b2(){let n={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Oa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cn]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:U1,fromXYZ:N1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:U1,fromXYZ:N1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var tt=b2();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bo,Xl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bo===void 0&&(bo=Oo("canvas")),bo.width=e.width,bo.height=e.height;let i=bo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gs(t[i]/255)*255):t[i]=gs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S2=0,ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S2++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jd(s[o].image)):r.push(Jd(s[o]))}else r=Jd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w2=0,nn=class n extends _s{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hi,s=Hi,r=Tn,o=Pi,a=$n,c=Ji,l=n.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Ri(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=kf;nn.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(f+1)/2,A=(p+1)/2,C=(h+d)/4,T=(u+_)/4,I=(g+m)/4;return x>y&&x>A?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=C/i,r=T/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=C/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=I/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends _s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ko(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),C=Math.atan2(A,p*v);m=Math.sin(m*C)/A,a=Math.sin(a*C)/A}let y=a*v;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $d.copy(this).projectOnVector(e),this.sub($d)}reflect(e){return this.sub($d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$d=new L,F1=new An,En=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),xl.subVectors(this.max,Ea),So.subVectors(e.a,Ea),wo.subVectors(e.b,Ea),To.subVectors(e.c,Ea),Gs.subVectors(wo,So),Ws.subVectors(To,wo),pr.subVectors(So,To);let t=[0,-Gs.z,Gs.y,0,-Ws.z,Ws.y,0,-pr.z,pr.y,Gs.z,0,-Gs.x,Ws.z,0,-Ws.x,pr.z,0,-pr.x,-Gs.y,Gs.x,0,-Ws.y,Ws.x,0,-pr.y,pr.x,0];return!Qd(t,So,wo,To,xl)||(t=[1,0,0,0,1,0,0,0,1],!Qd(t,So,wo,To,xl))?!1:(yl.crossVectors(Gs,Ws),t=[yl.x,yl.y,yl.z],Qd(t,So,wo,To,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ls=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,_l=new En,So=new L,wo=new L,To=new L,Gs=new L,Ws=new L,pr=new L,Ea=new L,xl=new L,yl=new L,mr=new L;function Qd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var T2=new En,Ra=new L,ef=new L,Nn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(ef)),this.expandByPoint(Ra.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new L,tf=new L,vl=new L,Xs=new L,nf=new L,Ml=new L,sf=new L,Ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tf.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),Xs.copy(this.origin).sub(tf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=Xs.dot(this.direction),c=-Xs.dot(vl),l=Xs.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tf).addScaledVector(vl,d),f}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,i,s,r){nf.subVectors(t,e),Ml.subVectors(i,e),sf.crossVectors(nf,Ml);let o=this.direction.dot(sf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xs.subVectors(this.origin,e);let c=a*this.direction.dot(Ml.crossVectors(Xs,Ml));if(c<0)return null;let l=a*this.direction.dot(nf.cross(Xs));if(l<0||c+l>o)return null;let h=-a*Xs.dot(sf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,i,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ao.setFromMatrixColumn(e,0).length(),r=1/Ao.setFromMatrixColumn(e,1).length(),o=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A2,e,E2)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),qs.crossVectors(i,Kn),qs.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),qs.crossVectors(i,Kn)),qs.normalize(),bl.crossVectors(Kn,qs),s[0]=qs.x,s[4]=bl.x,s[8]=Kn.x,s[1]=qs.y,s[5]=bl.y,s[9]=Kn.y,s[2]=qs.z,s[6]=bl.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],x=i[7],y=i[11],A=i[15],C=s[0],T=s[4],I=s[8],S=s[12],M=s[1],R=s[5],G=s[9],k=s[13],z=s[2],$=s[6],W=s[10],Q=s[14],X=s[3],oe=s[7],ue=s[11],ye=s[15];return r[0]=o*C+a*M+c*z+l*X,r[4]=o*T+a*R+c*$+l*oe,r[8]=o*I+a*G+c*W+l*ue,r[12]=o*S+a*k+c*Q+l*ye,r[1]=h*C+u*M+d*z+f*X,r[5]=h*T+u*R+d*$+f*oe,r[9]=h*I+u*G+d*W+f*ue,r[13]=h*S+u*k+d*Q+f*ye,r[2]=g*C+_*M+m*z+p*X,r[6]=g*T+_*R+m*$+p*oe,r[10]=g*I+_*G+m*W+p*ue,r[14]=g*S+_*k+m*Q+p*ye,r[3]=v*C+x*M+y*z+A*X,r[7]=v*T+x*R+y*$+A*oe,r[11]=v*I+x*G+y*W+A*ue,r[15]=v*S+x*k+y*Q+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,C=t*v+i*x+s*y+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=v*T,e[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*T,e[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*T,e[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*T,e[4]=x*T,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*p-t*u*p)*T,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*f-t*a*f)*T,e[12]=A*T,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*T,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=c*l,x=c*h,y=c*u,A=i.x,C=i.y,T=i.z;return s[0]=(1-(_+p))*A,s[1]=(f+y)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(d+p))*C,s[6]=(m+v)*C,s[7]=0,s[8]=(g+x)*T,s[9]=(m-v)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ao.set(s[0],s[1],s[2]).length(),o=Ao.set(s[4],s[5],s[6]).length(),a=Ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let l=1/r,h=1/o,u=1/a;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Gi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===Gi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ka)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Gi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*l,f=(i+s)*h,g,_;if(a===Gi)g=(o+r)*u,_=-2*u;else if(a===ka)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ao=new L,wi=new Ne,A2=new L(0,0,0),E2=new L(1,1,1),qs=new L,bl=new L,Kn=new L,O1=new Ne,k1=new An,jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return O1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return k1.setFromEuler(this),this.setFromQuaternion(k1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R2=0,B1=new L,Eo=new An,us=new Ne,Sl=new L,Ca=new L,C2=new L,I2=new An,z1=new L(1,0,0),V1=new L(0,1,0),H1=new L(0,0,1),G1={type:"added"},P2={type:"removed"},Ro={type:"childadded",child:null},rf={type:"childremoved",child:null},At=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new jn,i=new An,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Xe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(z1,e)}rotateY(e){return this.rotateOnAxis(V1,e)}rotateZ(e){return this.rotateOnAxis(H1,e)}translateOnAxis(e,t){return B1.copy(e).applyQuaternion(this.quaternion),this.position.add(B1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(z1,e)}translateY(e){return this.translateOnAxis(V1,e)}translateZ(e){return this.translateOnAxis(H1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sl.copy(e):Sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Ca,Sl,this.up):us.lookAt(Sl,Ca,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(us),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G1),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P2),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G1),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,C2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,I2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new L(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new L,ds=new L,of=new L,fs=new L,Co=new L,Io=new L,W1=new L,af=new L,cf=new L,lf=new L,hf=new it,uf=new it,df=new it,Zs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),ds.subVectors(i,t),of.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(ds),c=Ti.dot(of),l=ds.dot(ds),h=ds.dot(of),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return hf.setScalar(0),uf.setScalar(0),df.setScalar(0),hf.fromBufferAttribute(e,t),uf.fromBufferAttribute(e,i),df.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hf,r.x),o.addScaledVector(uf,r.y),o.addScaledVector(df,r.z),o}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),ds.subVectors(e,t),Ti.cross(ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ti.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Co.subVectors(s,i),Io.subVectors(r,i),af.subVectors(e,i);let c=Co.dot(af),l=Io.dot(af);if(c<=0&&l<=0)return t.copy(i);cf.subVectors(e,s);let h=Co.dot(cf),u=Io.dot(cf);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Co,o);lf.subVectors(e,r);let f=Co.dot(lf),g=Io.dot(lf);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Io,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return W1.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(W1,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Co,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},wl={h:0,s:0,l:0};function ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=$f(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ff(o,r,e+1/3),this.g=ff(o,r,e),this.b=ff(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=ox[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=No(e.r),this.g=No(e.g),this.b=No(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return tt.fromWorkingColorSpace(mn.copy(this),e),Math.round(Ze(mn.r*255,0,255))*65536+Math.round(Ze(mn.g*255,0,255))*256+Math.round(Ze(mn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=zt){tt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(wl);let i=Fa(Ys.h,wl.h,t),s=Fa(Ys.s,wl.s,t),r=Fa(Ys.l,wl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ue;Ue.NAMES=ox;var L2=0,Fn=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=vr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Gl,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ln=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new L,Tl=new Ye,D2=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wl,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}};var Va=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},U2=0,hi=new Ne,pf=new At,Po=new L,Zn=new En,Ia=new En,tn=new L,sn=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Ha:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return pf.lookAt(e),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ia.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Zn.min,Ia.min),Zn.expandByPoint(tn),tn.addVectors(Zn.max,Ia.max),Zn.expandByPoint(tn)):(Zn.expandByPoint(Ia.min),Zn.expandByPoint(Ia.max))}Zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Po.fromBufferAttribute(e,l),tn.add(Po)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new L,c[I]=new L;let l=new L,h=new L,u=new L,d=new Ye,f=new Ye,g=new Ye,_=new L,m=new L;function p(I,S,M){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[I].add(_),a[S].add(_),a[M].add(_),c[I].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],R=M.start,G=M.count;for(let k=R,z=R+G;k<z;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new L,y=new L,A=new L,C=new L;function T(I){A.fromBufferAttribute(s,I),C.copy(A);let S=a[I];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(C,S);let R=y.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,R)}for(let I=0,S=v.length;I<S;++I){let M=v[I],R=M.start,G=M.count;for(let k=R,z=R+G;k<z;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},X1=new Ne,gr=new Ar,Al=new Nn,q1=new L,El=new L,Rl=new L,Cl=new L,mf=new L,Il=new L,Y1=new L,Pl=new L,Ht=class extends At{constructor(e=new sn,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mf.fromBufferAttribute(u,e),o?Il.addScaledVector(mf,h):Il.addScaledVector(mf.sub(t),h))}t.add(Il)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Al.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Al,q1)===null||gr.origin.distanceToSquared(q1)>(e.far-e.near)**2))&&(X1.copy(r).invert(),gr.copy(e.ray).applyMatrix4(X1),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=x;y<A;y+=3){let C=a.getX(y),T=a.getX(y+1),I=a.getX(y+2);s=Ll(this,p,e,i,l,h,u,C,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=Ll(this,o,e,i,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=x;y<A;y+=3){let C=y,T=y+1,I=y+2;s=Ll(this,p,e,i,l,h,u,C,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,y=m+2;s=Ll(this,o,e,i,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function N2(n,e,t,i,s,r,o,a){let c;if(e.side===hn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ci,a),c===null)return null;Pl.copy(a),Pl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Pl);return l<t.near||l>t.far?null:{distance:l,point:Pl.clone(),object:n}}function Ll(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,El),n.getVertexPosition(c,Rl),n.getVertexPosition(l,Cl);let h=N2(n,e,t,i,El,Rl,Cl,Y1);if(h){let u=new L;Zs.getBarycoord(Y1,El,Rl,Cl,u),s&&(h.uv=Zs.getInterpolatedAttribute(s,a,c,l,u,new Ye)),r&&(h.uv1=Zs.getInterpolatedAttribute(r,a,c,l,u,new Ye)),o&&(h.normal=Zs.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Zs.getNormal(El,Rl,Cl,d.normal),h.face=d,h.barycoord=u}return h}var Bo=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(_,m,p,v,x,y,A,C,T,I,S){let M=y/T,R=A/I,G=y/2,k=A/2,z=C/2,$=T+1,W=I+1,Q=0,X=0,oe=new L;for(let ue=0;ue<W;ue++){let ye=ue*R-k;for(let We=0;We<$;We++){let ht=We*M-G;oe[_]=ht*v,oe[m]=ye*x,oe[p]=z,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[p]=C>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(We/T),u.push(1-ue/I),Q+=1}}for(let ue=0;ue<I;ue++)for(let ye=0;ye<T;ye++){let We=d+ye+$*ue,ht=d+ye+$*(ue+1),K=d+(ye+1)+$*(ue+1),ne=d+(ye+1)+$*ue;c.push(We,ht,ne),c.push(ht,K,ne),X+=6}a.addGroup(f,X,S),f+=X,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Br(n[t]);for(let s in i)e[s]=i[s]}return e}function F2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ep(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var ax={clone:Br,merge:gn},O2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O2,this.fragmentShader=k2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=F2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ga=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new L,K1=new Ye,Z1=new Ye,Kt=class extends Ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,K1,Z1),t.subVectors(Z1,K1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lo=-90,Do=1,Kl=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Lo,Do,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Lo,Do,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Lo,Do,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Lo,Do,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Lo,Do,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Lo,Do,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wa=class extends nn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Dr,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zl=class extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bo(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:bs});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Tn),new Kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ei=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},B2={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Xa=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new L,Ho=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var j1=new L,J1=new it,$1=new it,z2=new L,Q1=new Ne,Dl=new L,gf=new Nn,e_=new Ne,_f=new Ar,qa=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dl),this.boundingBox.expandByPoint(Dl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Dl),this.boundingSphere.expandByPoint(Dl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gf.copy(this.boundingSphere),gf.applyMatrix4(s),e.ray.intersectsSphere(gf)!==!1&&(e_.copy(s).invert(),_f.copy(e.ray).applyMatrix4(e_),!(this.boundingBox!==null&&_f.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_f)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;J1.fromBufferAttribute(s.attributes.skinIndex,e),$1.fromBufferAttribute(s.attributes.skinWeight,e),j1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$1.getComponent(r);if(o!==0){let a=J1.getComponent(r);Q1.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(z2.copy(j1).applyMatrix4(Q1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Go=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ya=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=an,h=an,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},t_=new Ne,V2=new Ne,Ka=class n{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ne;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:V2;t_.multiplyMatrices(a,t[r]),t_.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ya(t,e,e,$n,ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Js=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Uo=new Ne,n_=new Ne,Ul=[],i_=new En,H2=new Ne,Pa=new Ht,La=new Nn,Ii=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),i_.copy(e.boundingBox).applyMatrix4(Uo),this.boundingBox.union(i_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Uo),La.copy(e.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),n_.multiplyMatrices(i,Uo),Pa.matrixWorld=n_,Pa.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){let c=Ul[o];c.instanceId=r,c.object=this,t.push(c)}Ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(s*this.count),s,this.count,Mh,ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xf=new L,G2=new L,W2=new Xe,Vi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xf.subVectors(i,t).cross(G2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W2.getNormalMatrix(e),s=this.coplanarPoint(xf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new Nn,Nl=new L,$s=class{constructor(e=new Vi,t=new Vi,i=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,m-f,y-p).normalize(),i[1].setComponents(c+r,d+l,m+f,y+p).normalize(),i[2].setComponents(c+o,d+h,m+g,y+v).normalize(),i[3].setComponents(c-o,d-h,m-g,y-v).normalize(),i[4].setComponents(c-a,d-u,m-_,y-x).normalize(),t===Gi)i[5].setComponents(c+a,d+u,m+_,y+x).normalize();else if(t===ka)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){return _r.center.set(0,0,0),_r.radius=.7071067811865476,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Nl.x=s.normal.x>0?e.max.x:e.min.x,Nl.y=s.normal.y>0?e.max.y:e.min.y,Nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wo=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new L,Jl=new L,s_=new Ne,Da=new Ar,Fl=new Nn,yf=new L,r_=new L,Er=class extends At{constructor(e=new sn,t=new Wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=jl.distanceTo(Jl);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;s_.copy(s).invert(),Da.copy(e.ray).applyMatrix4(s_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),v=h.getX(_+1),x=Ol(this,e,Da,c,p,v,_);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Ol(this,e,Da,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=Ol(this,e,Da,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ol(this,e,Da,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ol(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(jl.fromBufferAttribute(a,s),Jl.fromBufferAttribute(a,r),t.distanceSqToSegment(jl,Jl,yf,r_)>i)return;yf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yf);if(!(l<e.near||l>e.far))return{distance:l,point:r_.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var o_=new L,a_=new L,Za=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)o_.fromBufferAttribute(t,s),a_.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+o_.distanceTo(a_);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xo=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c_=new Ne,Ef=new Ar,kl=new Nn,Bl=new L,Rr=class extends At{constructor(e=new sn,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;c_.copy(s).invert(),Ef.copy(e.ray).applyMatrix4(c_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Bl.fromBufferAttribute(u,m),l_(Bl,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Bl.fromBufferAttribute(u,g),l_(Bl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function l_(n,e,t,i,s,r,o){let a=Ef.distanceSqToPoint(n);if(a<t){let c=new L;Ef.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ja=class extends nn{constructor(e,t,i,s,r,o,a,c,l,h=yr){if(h!==yr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yr&&(i=Qs),i===void 0&&h===br&&(i=Fr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var $l=class n extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new L,y=new L,A=new L;for(let C=0;C<t.length;C+=3)f(t[C+0],x),f(t[C+1],y),f(t[C+2],A),c(x,y,A,v)}function c(v,x,y,A){let C=A+1,T=[];for(let I=0;I<=C;I++){T[I]=[];let S=v.clone().lerp(y,I/C),M=x.clone().lerp(y,I/C),R=C-I;for(let G=0;G<=R;G++)G===0&&I===C?T[I][G]=S:T[I][G]=S.clone().lerp(M,G/R)}for(let I=0;I<C;I++)for(let S=0;S<2*(C-I)-1;S++){let M=Math.floor(S/2);S%2===0?(d(T[I][M+1]),d(T[I+1][M]),d(T[I][M])):(d(T[I][M+1]),d(T[I+1][M+1]),d(T[I+1][M]))}}function l(v){let x=new L;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],y=o[v+2],A=o[v+4],C=Math.max(x,y,A),T=Math.min(x,y,A);C>.9&&T<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let v=new L,x=new L,y=new L,A=new L,C=new Ye,T=new Ye,I=new Ye;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),C.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),A.copy(v).add(x).add(y).divideScalar(3);let R=m(A);_(C,M+0,v,R),_(T,M+2,x,R),_(I,M+4,y,R)}}function _(v,x,y,A){A<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var $a=class n extends $l{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Cr=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<l;x++){let y=x*u-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,y=v+l*(p+1),A=v+1+l*(p+1),C=v+1+l*p;f.push(x,y,C),f.push(y,A,C)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ir=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zf,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Ir{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ql=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function X2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function q2(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function h_(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function cx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wf:r=e,a=2*t-i;break;case Tf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wf:o=e,c=2*i-t;break;case Tf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+v*o[l+A]+x*o[c+A]+y*o[u+A];return r}},nh=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ih=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&X2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=wr;var ys=class extends Jn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Sr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Jn{};Qa.prototype.ValueTypeName="color";var qi=class extends Jn{};qi.prototype.ValueTypeName="number";var sh=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yi=class extends Jn{InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Jn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Sr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Jn{};Ki.prototype.ValueTypeName="vector";var ec=class{constructor(e="",t=-1,i=[],s=X_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(K2(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(Jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=q2(c);c=h_(c,1,h),l=h_(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new qi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];cx(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new qi(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";i(Ki,f+".position",d,"pos",s),i(Yi,f+".quaternion",d,"rot",s),i(Ki,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Y2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return Qa;case"quaternion":return Yi;case"bool":case"boolean":return ys;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function K2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Y2(n.type);if(n.times===void 0){let t=[],i=[];cx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ms={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},rh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},lx=new rh,Zi=class{constructor(e){this.manager=e!==void 0?e:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},Rf=class extends Error{constructor(e,t){super(e),this.response=t}},qo=class extends Zi{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ms.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ps[e]!==void 0){ps[e].push({onLoad:t,onProgress:i,onError:s});return}ps[e]=[],ps[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ps[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let C=0,T=h.length;C<T;C++){let I=h[C];I.onProgress&&I.onProgress(A)}p.enqueue(y),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Rf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ms.add(e,l);let h=ps[e];delete ps[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ps[e];if(h===void 0)throw this.manager.itemError(e),l;delete ps[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var oh=class extends Zi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ms.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Oo("img");function c(){h(),ms.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Pr=class extends Zi{constructor(e){super(e)}load(e,t,i,s){let r=new nn,o=new oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Yo=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var vf=new Ne,u_=new L,d_=new L,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;u_.setFromMatrixPosition(e.matrixWorld),t.position.copy(u_),d_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(d_),t.updateMatrixWorld(),vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cf=class extends tc{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nc=class extends Yo{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},f_=new Ne,Ua=new L,Mf=new L,If=class extends tc{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ua.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ua),Mf.copy(i.position),Mf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Mf),i.updateMatrixWorld(),s.makeTranslation(-Ua.x,-Ua.y,-Ua.z),f_.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f_)}},ic=class extends Yo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Lr=class extends Ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pf=class extends tc{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sc=class extends Yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Pf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rc=class extends Zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ms.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ms.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ms.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ms.add(e,c),r.manager.itemStart(e)}};var ah=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var tp="\\[\\]\\.:\\/",Z2=new RegExp("["+tp+"]","g"),np="[^"+tp+"]",j2="[^"+tp.replace("\\.","")+"]",J2=/((?:WC+[\/:])*)/.source.replace("WC",np),$2=/(WCOD+)?/.source.replace("WCOD",j2),Q2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),eM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),tM=new RegExp("^"+J2+$2+Q2+eM+"$"),nM=["material","materials","bones","map"],Lf=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z2,"")}static parseTrackName(e){let t=tM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Lf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hE=new Float32Array(1);function ip(n,e,t,i){let s=iM(i);switch(t){case Hf:return n*e;case Wf:return n*e;case Xf:return n*e*2;case Mh:return n*e/s.components*s.byteLength;case bh:return n*e/s.components*s.byteLength;case qf:return n*e*2/s.components*s.byteLength;case Sh:return n*e*2/s.components*s.byteLength;case Gf:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case wh:return n*e*4/s.components*s.byteLength;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ah:case Rh:return Math.max(n,16)*Math.max(e,8)/4;case Th:case Eh:return Math.max(n,8)*Math.max(e,8)/2;case Ch:case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dc:case qh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yf:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iM(n){switch(n){case Ji:case Bf:return{byteLength:1,components:1};case Zo:case zf:case jo:return{byteLength:2,components:1};case yh:case vh:return{byteLength:2,components:4};case Qs:case xh:case ui:return{byteLength:4,components:1};case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Dx(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rM(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var oM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,cM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dM=`#ifdef USE_AOMAP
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
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pM=`#ifdef USE_BATCHING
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
#endif`,mM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_M=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yM=`#ifdef USE_IRIDESCENCE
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
#endif`,vM=`#ifdef USE_BUMPMAP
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
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,AM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,EM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,RM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,CM=`#define PI 3.141592653589793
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
} // validated`,IM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,PM=`vec3 transformedNormal = objectNormal;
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
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,DM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FM="gl_FragColor = linearToOutputTexel( gl_FragColor );",OM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kM=`#ifdef USE_ENVMAP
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
#endif`,BM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YM=`#ifdef USE_GRADIENTMAP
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
}`,KM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JM=`uniform bool receiveShadow;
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
#endif`,$M=`#ifdef USE_ENVMAP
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
#endif`,QM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ib=`PhysicalMaterial material;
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
#endif`,sb=`struct PhysicalMaterial {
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
}`,rb=`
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mb=`#if defined( USE_POINTS_UV )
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
#endif`,gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rb=`#ifdef USE_NORMALMAP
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
#endif`,Cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wb=`float getShadowMask() {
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
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,Zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,e3=`#ifdef USE_TRANSMISSION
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
#endif`,t3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o3=`uniform sampler2D t2D;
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
}`,a3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u3=`#include <common>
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
}`,d3=`#if DEPTH_PACKING == 3200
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
}`,f3=`#define DISTANCE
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
}`,p3=`#define DISTANCE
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_3=`uniform float scale;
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
}`,x3=`uniform vec3 diffuse;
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
}`,y3=`#include <common>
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
}`,v3=`uniform vec3 diffuse;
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
}`,M3=`#define LAMBERT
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
}`,b3=`#define LAMBERT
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
}`,S3=`#define MATCAP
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
}`,w3=`#define MATCAP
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
}`,T3=`#define NORMAL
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
}`,A3=`#define NORMAL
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
}`,E3=`#define PHONG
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
}`,R3=`#define PHONG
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
}`,C3=`#define STANDARD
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
}`,I3=`#define STANDARD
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
}`,P3=`#define TOON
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
}`,L3=`#define TOON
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
}`,D3=`uniform float size;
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
}`,U3=`uniform vec3 diffuse;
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
}`,N3=`#include <common>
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
}`,F3=`uniform vec3 color;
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
}`,O3=`uniform float rotation;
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
}`,k3=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:oM,alphahash_pars_fragment:aM,alphamap_fragment:cM,alphamap_pars_fragment:lM,alphatest_fragment:hM,alphatest_pars_fragment:uM,aomap_fragment:dM,aomap_pars_fragment:fM,batching_pars_vertex:pM,batching_vertex:mM,begin_vertex:gM,beginnormal_vertex:_M,bsdfs:xM,iridescence_fragment:yM,bumpmap_pars_fragment:vM,clipping_planes_fragment:MM,clipping_planes_pars_fragment:bM,clipping_planes_pars_vertex:SM,clipping_planes_vertex:wM,color_fragment:TM,color_pars_fragment:AM,color_pars_vertex:EM,color_vertex:RM,common:CM,cube_uv_reflection_fragment:IM,defaultnormal_vertex:PM,displacementmap_pars_vertex:LM,displacementmap_vertex:DM,emissivemap_fragment:UM,emissivemap_pars_fragment:NM,colorspace_fragment:FM,colorspace_pars_fragment:OM,envmap_fragment:kM,envmap_common_pars_fragment:BM,envmap_pars_fragment:zM,envmap_pars_vertex:VM,envmap_physical_pars_fragment:$M,envmap_vertex:HM,fog_vertex:GM,fog_pars_vertex:WM,fog_fragment:XM,fog_pars_fragment:qM,gradientmap_pars_fragment:YM,lightmap_pars_fragment:KM,lights_lambert_fragment:ZM,lights_lambert_pars_fragment:jM,lights_pars_begin:JM,lights_toon_fragment:QM,lights_toon_pars_fragment:eb,lights_phong_fragment:tb,lights_phong_pars_fragment:nb,lights_physical_fragment:ib,lights_physical_pars_fragment:sb,lights_fragment_begin:rb,lights_fragment_maps:ob,lights_fragment_end:ab,logdepthbuf_fragment:cb,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:hb,logdepthbuf_vertex:ub,map_fragment:db,map_pars_fragment:fb,map_particle_fragment:pb,map_particle_pars_fragment:mb,metalnessmap_fragment:gb,metalnessmap_pars_fragment:_b,morphinstance_vertex:xb,morphcolor_vertex:yb,morphnormal_vertex:vb,morphtarget_pars_vertex:Mb,morphtarget_vertex:bb,normal_fragment_begin:Sb,normal_fragment_maps:wb,normal_pars_fragment:Tb,normal_pars_vertex:Ab,normal_vertex:Eb,normalmap_pars_fragment:Rb,clearcoat_normal_fragment_begin:Cb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Lb,opaque_fragment:Db,packing:Ub,premultiplied_alpha_fragment:Nb,project_vertex:Fb,dithering_fragment:Ob,dithering_pars_fragment:kb,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:zb,shadowmap_pars_fragment:Vb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Wb,skinbase_vertex:Xb,skinning_pars_vertex:qb,skinning_vertex:Yb,skinnormal_vertex:Kb,specularmap_fragment:Zb,specularmap_pars_fragment:jb,tonemapping_fragment:Jb,tonemapping_pars_fragment:$b,transmission_fragment:Qb,transmission_pars_fragment:e3,uv_pars_fragment:t3,uv_pars_vertex:n3,uv_vertex:i3,worldpos_vertex:s3,background_vert:r3,background_frag:o3,backgroundCube_vert:a3,backgroundCube_frag:c3,cube_vert:l3,cube_frag:h3,depth_vert:u3,depth_frag:d3,distanceRGBA_vert:f3,distanceRGBA_frag:p3,equirect_vert:m3,equirect_frag:g3,linedashed_vert:_3,linedashed_frag:x3,meshbasic_vert:y3,meshbasic_frag:v3,meshlambert_vert:M3,meshlambert_frag:b3,meshmatcap_vert:S3,meshmatcap_frag:w3,meshnormal_vert:T3,meshnormal_frag:A3,meshphong_vert:E3,meshphong_frag:R3,meshphysical_vert:C3,meshphysical_frag:I3,meshtoon_vert:P3,meshtoon_frag:L3,points_vert:D3,points_frag:U3,shadow_vert:N3,shadow_frag:F3,sprite_vert:O3,sprite_frag:k3},ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},$i={basic:{uniforms:gn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:gn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:gn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:gn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:gn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:gn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:gn([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:gn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:gn([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:gn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:gn([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:gn([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:gn([ce.lights,ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};$i.physical={uniforms:gn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Jh={r:0,b:0,g:0},zr=new jn,B3=new Ne;function z3(n,e,t,i,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1,A=g(x);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===ac)?(h===void 0&&(h=new Ht(new Bo(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Br($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zr.copy(y.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B3.makeRotationFromEuler(zr)),h.material.toneMapped=tt.getTransfer(A.colorSpace)!==_t,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ht(new Cr(2,2),new Zt({name:"BackgroundMaterial",uniforms:Br($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=tt.getTransfer(A.colorSpace)!==_t,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(Jh,ep(n)),i.buffers.color.setClear(Jh.r,Jh.g,Jh.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:m,dispose:v}}function V3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,R,G,k,z){let $=!1,W=u(k,G,R);r!==W&&(r=W,l(r.object)),$=f(M,k,G,z),$&&g(M,k,G,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(M,R,G,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,R,G){let k=G.wireframe===!0,z=i[M.id];z===void 0&&(z={},i[M.id]=z);let $=z[R.id];$===void 0&&($={},z[R.id]=$);let W=$[k];return W===void 0&&(W=d(c()),$[k]=W),W}function d(M){let R=[],G=[],k=[];for(let z=0;z<t;z++)R[z]=0,G[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,R,G,k){let z=r.attributes,$=R.attributes,W=0,Q=G.getAttributes();for(let X in Q)if(Q[X].location>=0){let ue=z[X],ye=$[X];if(ye===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(M,R,G,k){let z={},$=R.attributes,W=0,Q=G.getAttributes();for(let X in Q)if(Q[X].location>=0){let ue=$[X];ue===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),z[X]=ye,W++}r.attributes=z,r.attributesNum=W,r.index=k}function _(){let M=r.newAttributes;for(let R=0,G=M.length;R<G;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let G=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;G[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),z[M]!==R&&(n.vertexAttribDivisor(M,R),z[M]=R)}function v(){let M=r.newAttributes,R=r.enabledAttributes;for(let G=0,k=R.length;G<k;G++)R[G]!==M[G]&&(n.disableVertexAttribArray(G),R[G]=0)}function x(M,R,G,k,z,$,W){W===!0?n.vertexAttribIPointer(M,R,G,z,$):n.vertexAttribPointer(M,R,G,k,z,$)}function y(M,R,G,k){_();let z=k.attributes,$=G.getAttributes(),W=R.defaultAttributeValues;for(let Q in $){let X=$[Q];if(X.location>=0){let oe=z[Q];if(oe===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let ue=oe.normalized,ye=oe.itemSize,We=e.get(oe);if(We===void 0)continue;let ht=We.buffer,K=We.type,ne=We.bytesPerElement,B=K===n.INT||K===n.UNSIGNED_INT||oe.gpuType===xh;if(oe.isInterleavedBufferAttribute){let O=oe.data,ie=O.stride,Fe=oe.offset;if(O.isInstancedInterleavedBuffer){for(let pe=0;pe<X.locationSize;pe++)p(X.location+pe,O.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let pe=0;pe<X.locationSize;pe++)x(X.location+pe,ye/X.locationSize,K,ue,ie*ne,(Fe+ye/X.locationSize*pe)*ne,B)}else{if(oe.isInstancedBufferAttribute){for(let O=0;O<X.locationSize;O++)p(X.location+O,oe.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let O=0;O<X.locationSize;O++)m(X.location+O);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let O=0;O<X.locationSize;O++)x(X.location+O,ye/X.locationSize,K,ue,ye*ne,ye/X.locationSize*O*ne,B)}}else if(W!==void 0){let ue=W[Q];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(X.location,ue);break;case 3:n.vertexAttrib3fv(X.location,ue);break;case 4:n.vertexAttrib4fv(X.location,ue);break;default:n.vertexAttrib1fv(X.location,ue)}}}}v()}function A(){I();for(let M in i){let R=i[M];for(let G in R){let k=R[G];for(let z in k)h(k[z].object),delete k[z];delete R[G]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let G in R){let k=R[G];for(let z in k)h(k[z].object),delete k[z];delete R[G]}delete i[M.id]}function T(M){for(let R in i){let G=i[R];if(G[M.id]===void 0)continue;let k=G[M.id];for(let z in k)h(k[z].object),delete k[z];delete G[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function H3(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function G3(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==$n&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ji&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!I)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:C}}function W3(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Vi,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,x=v*4,y=p.clippingState||null;c.value=y,y=h(g,d,x,f);for(let A=0;A!==x;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function X3(n){let e=new WeakMap;function t(o,a){return a===mh?o.mapping=Dr:a===gh&&(o.mapping=Ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===mh||a===gh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qo=4,hx=[.125,.215,.35,.446,.526,.582],Gr=20,sp=new Lr,ux=new Ue,rp=null,op=0,ap=0,cp=!1,Hr=(1+Math.sqrt(5))/2,$o=1/Hr,dx=[new L(-Hr,$o,0),new L(Hr,$o,0),new L(-$o,0,Hr),new L($o,0,Hr),new L(0,Hr,-$o),new L(0,Hr,$o),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],q3=new L,eu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=q3}=r;rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rp,op,ap),this._renderer.xr.enabled=cp,e.scissorTest=!1,$h(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:jo,format:$n,colorSpace:cn,depthBuffer:!1},s=fx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fx(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y3(r)),this._blurMaterial=K3(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,sp)}_sceneToCubeUV(e,t,i,s,r){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ux),u.toneMapping=Ss,u.autoClear=!1;let g=new ln({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new Ht(new Bo,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(ux),m=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let y=this._cubeSize;$h(s,x*y,v>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Dr||e.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=px());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;$h(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,sp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dx[(s-r-1)%dx.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Gr;m>Gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let p=[],v=0;for(let T=0;T<Gr;++T){let I=T/_,S=Math.exp(-I*I/2);p.push(S),T===0?v+=S:T<m&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let y=this._sizeLods[s],A=3*y*(s>x-Qo?s-x+Qo:0),C=4*(this._cubeSize-y);$h(t,A,C,3*y,2*y),c.setRenderTarget(t),c.render(u,sp)}};function Y3(n){let e=[],t=[],i=[],s=n,r=n-Qo+1+hx.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Qo?c=hx[o-n+Qo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){let T=C%3*2/3-1,I=C>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];v.set(S,_*g*C),x.set(d,m*g*C);let M=[C,C,C,C,C,C];y.set(M,p*g*C)}let A=new sn;A.setAttribute("position",new Lt(v,_)),A.setAttribute("uv",new Lt(x,m)),A.setAttribute("faceIndex",new Lt(y,p)),e.push(A),s>Qo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fx(n,e,t){let i=new Xi(n,e,t);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $h(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function K3(n,e,t){let i=new Float32Array(Gr),s=new L(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xp(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function px(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xp(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function mx(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function xp(){return`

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
	`}function Z3(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===mh||c===gh,h=c===Dr||c===Ur;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new eu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new eu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function j3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function J3(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){let A=v[x+0],C=v[x+1],T=v[x+2];d.push(A,C,C,T,T,A)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let A=x+0,C=x+1,T=x+2;d.push(A,C,C,T,T,A)}}else return;let m=new(Qf(d)?Ha:Va)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $3(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function eS(n,e,t){let i=new WeakMap,s=new it;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*A*4*u),T=new Ba(C,y,A,u);T.type=ui,T.needsUpdate=!0;let I=x*4;for(let M=0;M<u;M++){let R=m[M],G=p[M],k=v[M],z=y*A*4*M;for(let $=0;$<R.count;$++){let W=$*I;f===!0&&(s.fromBufferAttribute(R,$),C[z+W+0]=s.x,C[z+W+1]=s.y,C[z+W+2]=s.z,C[z+W+3]=0),g===!0&&(s.fromBufferAttribute(G,$),C[z+W+4]=s.x,C[z+W+5]=s.y,C[z+W+6]=s.z,C[z+W+7]=0),_===!0&&(s.fromBufferAttribute(k,$),C[z+W+8]=s.x,C[z+W+9]=s.y,C[z+W+10]=s.z,C[z+W+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Ye(y,A)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tS(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ux=new nn,gx=new Ja(1,1),Nx=new Ba,Fx=new Yl,Ox=new Wa,_x=[],xx=[],yx=new Float32Array(16),vx=new Float32Array(9),Mx=new Float32Array(4);function ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_x[s];if(r===void 0&&(r=new Float32Array(s),_x[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nu(n,e){let t=xx[e];t===void 0&&(t=new Int32Array(e),xx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function sS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function rS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function oS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Mx.set(i),n.uniformMatrix2fv(this.addr,!1,Mx),Qt(t,i)}}function aS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;vx.set(i),n.uniformMatrix3fv(this.addr,!1,vx),Qt(t,i)}}function cS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;yx.set(i),n.uniformMatrix4fv(this.addr,!1,yx),Qt(t,i)}}function lS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function uS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function dS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function fS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function gS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function _S(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gx.compareFunction=jf,r=gx):r=Ux,t.setTexture2D(e||r,s)}function xS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Fx,s)}function yS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ox,s)}function vS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Nx,s)}function MS(n){switch(n){case 5126:return nS;case 35664:return iS;case 35665:return sS;case 35666:return rS;case 35674:return oS;case 35675:return aS;case 35676:return cS;case 5124:case 35670:return lS;case 35667:case 35671:return hS;case 35668:case 35672:return uS;case 35669:case 35673:return dS;case 5125:return fS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return yS;case 36289:case 36303:case 36311:case 36292:return vS}}function bS(n,e){n.uniform1fv(this.addr,e)}function SS(n,e){let t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function wS(n,e){let t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function TS(n,e){let t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function AS(n,e){let t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ES(n,e){let t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RS(n,e){let t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CS(n,e){n.uniform1iv(this.addr,e)}function IS(n,e){n.uniform2iv(this.addr,e)}function PS(n,e){n.uniform3iv(this.addr,e)}function LS(n,e){n.uniform4iv(this.addr,e)}function DS(n,e){n.uniform1uiv(this.addr,e)}function US(n,e){n.uniform2uiv(this.addr,e)}function NS(n,e){n.uniform3uiv(this.addr,e)}function FS(n,e){n.uniform4uiv(this.addr,e)}function OS(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ux,r[o])}function kS(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fx,r[o])}function BS(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ox,r[o])}function zS(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nx,r[o])}function VS(n){switch(n){case 5126:return bS;case 35664:return SS;case 35665:return wS;case 35666:return TS;case 35674:return AS;case 35675:return ES;case 35676:return RS;case 5124:case 35670:return CS;case 35667:case 35671:return IS;case 35668:case 35672:return PS;case 35669:case 35673:return LS;case 5125:return DS;case 36294:return US;case 36295:return NS;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return OS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return zS}}var hp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MS(t.type)}},up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VS(t.type)}},dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},lp=/(\w+)(\])?(\[|\.)?/g;function bx(n,e){n.seq.push(e),n.map[e.id]=e}function HS(n,e,t){let i=n.name,s=i.length;for(lp.lastIndex=0;;){let r=lp.exec(i),o=lp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bx(t,l===void 0?new hp(a,n,e):new up(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new dp(a),bx(t,u)),t=u}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);HS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Sx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var GS=37297,WS=0;function XS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wx=new Xe;function qS(n){tt._getMatrix(wx,tt.workingColorSpace,n);let e=`mat3( ${wx.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Oa:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+XS(n.getShaderSource(e),o)}else return s}function YS(n,e){let t=qS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function KS(n,e){let t;switch(e){case O_:t="Linear";break;case k_:t="Reinhard";break;case B_:t="Cineon";break;case z_:t="ACESFilmic";break;case H_:t="AgX";break;case G_:t="Neutral";break;case V_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new L;function ZS(){tt.getLuminanceCoefficients(Qh);let n=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function JS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $S(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function pc(n){return n!==""}function Ax(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ex(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QS=/^[ \t]*#include +<([\w\d./]+)>/gm;function fp(n){return n.replace(QS,tw)}var ew=new Map;function tw(n,e){let t=qe[e];if(t===void 0){let i=ew.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fp(t)}var nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rx(n){return n.replace(nw,iw)}function iw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===g_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function rw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Dr:case Ur:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ow(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ur:e="ENVMAP_MODE_REFRACTION";break}return e}function aw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Of:e="ENVMAP_BLENDING_MULTIPLY";break;case N_:e="ENVMAP_BLENDING_MIX";break;case F_:e="ENVMAP_BLENDING_ADD";break}return e}function cw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=sw(t),l=rw(t),h=ow(t),u=aw(t),d=cw(t),f=jS(t),g=JS(r),_=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pc).join(`
`),p.length>0&&(p+=`
`)):(m=[Cx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),p=[Cx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ss?KS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,YS("linearToOutputTexel",t.outputColorSpace),ZS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pc).join(`
`)),o=fp(o),o=Ax(o,t),o=Ex(o,t),a=fp(a),a=Ax(a,t),a=Ex(a,t),o=Rx(o),a=Rx(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,y=v+p+a,A=Sx(s,s.VERTEX_SHADER,x),C=Sx(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(C).trim(),$=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,C);else{let Q=Tx(s,A,"vertex"),X=Tx(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Q+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||z==="")&&(W=!1);W&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(A),s.deleteShader(C),I=new ea(s,_),S=$S(s,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,GS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var hw=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mp(e),t.set(e,i)),i}},mp=class{constructor(e){this.id=hw++,this.code=e,this.usedTimes=0}};function uw(n,e,t,i,s,r,o){let a=new za,c=new pp,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,G,k){let z=G.fog,$=k.geometry,W=S.isMeshStandardMaterial?G.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),X=Q&&Q.mapping===ac?Q.image.height:null,oe=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ye=ue!==void 0?ue.length:0,We=0;$.morphAttributes.position!==void 0&&(We=1),$.morphAttributes.normal!==void 0&&(We=2),$.morphAttributes.color!==void 0&&(We=3);let ht,K,ne,B;if(oe){let mt=$i[oe];ht=mt.vertexShader,K=mt.fragmentShader}else ht=S.vertexShader,K=S.fragmentShader,c.update(S),ne=c.getVertexShaderID(S),B=c.getFragmentShaderID(S);let O=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),Fe=k.isInstancedMesh===!0,pe=k.isBatchedMesh===!0,Re=!!S.map,ze=!!S.matcap,ke=!!Q,P=!!S.aoMap,xt=!!S.lightMap,Be=!!S.bumpMap,Oe=!!S.normalMap,_e=!!S.displacementMap,st=!!S.emissiveMap,Me=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,D=S.clearcoat>0,Z=S.dispersion>0,J=S.iridescence>0,Y=S.sheen>0,be=S.transmission>0,re=b&&!!S.anisotropyMap,me=D&&!!S.clearcoatMap,$e=D&&!!S.clearcoatNormalMap,ee=D&&!!S.clearcoatRoughnessMap,fe=J&&!!S.iridescenceMap,Ie=J&&!!S.iridescenceThicknessMap,se=Y&&!!S.sheenColorMap,ge=Y&&!!S.sheenRoughnessMap,Qe=!!S.specularMap,He=!!S.specularColorMap,yt=!!S.specularIntensityMap,U=be&&!!S.transmissionMap,ae=be&&!!S.thicknessMap,q=!!S.gradientMap,j=!!S.alphaMap,he=S.alphaTest>0,le=!!S.alphaHash,De=!!S.extensions,Dt=Ss;S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Dt=n.toneMapping);let dn={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:K,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:B,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:pe,batchingColor:pe&&k._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&k.instanceColor!==null,instancingMorph:Fe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:cn,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:ze,envMap:ke,envMapMode:ke&&Q.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:xt,bumpMap:Be,normalMap:Oe,displacementMap:d&&_e,emissiveMap:st,normalMapObjectSpace:Oe&&S.normalMapType===K_,normalMapTangentSpace:Oe&&S.normalMapType===Zf,metalnessMap:Me,roughnessMap:E,anisotropy:b,anisotropyMap:re,clearcoat:D,clearcoatMap:me,clearcoatNormalMap:$e,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:J,iridescenceMap:fe,iridescenceThicknessMap:Ie,sheen:Y,sheenColorMap:se,sheenRoughnessMap:ge,specularMap:Qe,specularColorMap:He,specularIntensityMap:yt,transmission:be,transmissionMap:U,thicknessMap:ae,gradientMap:q,opaque:S.transparent===!1&&S.blending===vr&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:he,alphaHash:le,combine:S.combine,mapUv:Re&&_(S.map.channel),aoMapUv:P&&_(S.aoMap.channel),lightMapUv:xt&&_(S.lightMap.channel),bumpMapUv:Be&&_(S.bumpMap.channel),normalMapUv:Oe&&_(S.normalMap.channel),displacementMapUv:_e&&_(S.displacementMap.channel),emissiveMapUv:st&&_(S.emissiveMap.channel),metalnessMapUv:Me&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:re&&_(S.anisotropyMap.channel),clearcoatMapUv:me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:se&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(S.sheenRoughnessMap.channel),specularMapUv:Qe&&_(S.specularMap.channel),specularColorMapUv:He&&_(S.specularColorMap.channel),specularIntensityMapUv:yt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:ae&&_(S.thicknessMap.channel),alphaMapUv:j&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Oe||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Re||j),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ie,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dn.vertexUv1s=l.has(1),dn.vertexUv2s=l.has(2),dn.vertexUv3s=l.has(3),l.clear(),dn}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],R;if(M){let G=$i[M];R=ax.clone(G.uniforms)}else R=S.uniforms;return R}function A(S,M){let R;for(let G=0,k=h.length;G<k;G++){let z=h[G];if(z.cacheKey===M){R=z,++R.usedTimes;break}}return R===void 0&&(R=new lw(n,M,S,r),h.push(R)),R}function C(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:I}}function dw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Px(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||fw),i.length>1&&i.sort(d||Ix),s.length>1&&s.sort(d||Ix)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function pw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Px,n.set(i,[o])):s>=r.length?(o=new Px,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function mw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function gw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _w=0;function xw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yw(n){let e=new mw,t=gw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ne,o=new Ne;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,A=0,C=0,T=0;l.sort(xw);for(let S=0,M=l.length;S<M;S++){let R=l[S],G=R.color,k=R.intensity,z=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],k);T++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,X=t.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(G).multiplyScalar(k),W.distance=z,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[_]=W;let Q=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,Q.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=$,y++}_++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(G).multiplyScalar(k),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,X=t.get(R);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(k),W.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=T,i.version=_w++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let x=l[p];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Lx(n){let e=new yw(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lx(n),e.set(s,[a])):r>=o.length?(a=new Lx(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bw=`uniform sampler2D shadow_pass;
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
}`;function Sw(n,e,t){let i=new $s,s=new Ye,r=new Ye,o=new it,a=new Ql({depthPacking:Y_}),c=new eh,l={},h=t.maxTextureSize,u={[Ci]:hn,[hn]:Ci,[un]:un},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Mw,fragmentShader:bw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let p=this.type;this.render=function(C,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),G=n.state;G.setBlending(bs),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==ji&&this.type===ji,z=p===ji&&this.type!==ji;for(let $=0,W=C.length;$<W;$++){let Q=C[$],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let oe=X.getFrameExtents();if(s.multiply(oe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y)),X.map===null||k===!0||z===!0){let ye=this.type!==ji?{minFilter:an,magFilter:an}:{};X.map!==null&&X.map.dispose(),X.map=new Xi(s.x,s.y,ye),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ue=X.getViewportCount();for(let ye=0;ye<ue;ye++){let We=X.getViewport(ye);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),G.viewport(o),X.updateMatrices(Q,ye),i=X.getFrustum(),y(T,I,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===ji&&v(X,I),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,R)};function v(C,T){let I=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Xi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,I,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,I,f,_,null)}function x(C,T,I,S){let M=null,R=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let G=M.uuid,k=T.uuid,z=l[G];z===void 0&&(z={},l[G]=z);let $=z[k];$===void 0&&($=M.clone(),z[k]=$,T.addEventListener("dispose",A)),M=$}if(M.visible=T.visible,M.wireframe=T.wireframe,S===ji?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=I}return M}function y(C,T,I,S,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ji)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let k=e.update(C),z=C.material;if(Array.isArray(z)){let $=k.groups;for(let W=0,Q=$.length;W<Q;W++){let X=$[W],oe=z[X.materialIndex];if(oe&&oe.visible){let ue=x(C,oe,S,M);C.onBeforeShadow(n,C,T,I,k,ue,X),n.renderBufferDirect(I,null,k,ue,C,X),C.onAfterShadow(n,C,T,I,k,ue,X)}}}else if(z.visible){let $=x(C,z,S,M);C.onBeforeShadow(n,C,T,I,k,$,null),n.renderBufferDirect(I,null,k,$,C,null),C.onAfterShadow(n,C,T,I,k,$,null)}}let G=C.children;for(let k=0,z=G.length;k<z;k++)y(G[k],T,I,S,M)}function A(C){C.target.removeEventListener("dispose",A);for(let I in l){let S=l[I],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var ww={[ch]:lh,[hh]:fh,[uh]:ph,[Mr]:dh,[lh]:ch,[fh]:hh,[ph]:uh,[dh]:Mr};function Tw(n,e){function t(){let U=!1,ae=new it,q=null,j=new it(0,0,0,0);return{setMask:function(he){q!==he&&!U&&(n.colorMask(he,he,he,he),q=he)},setLocked:function(he){U=he},setClear:function(he,le,De,Dt,dn){dn===!0&&(he*=Dt,le*=Dt,De*=Dt),ae.set(he,le,De,Dt),j.equals(ae)===!1&&(n.clearColor(he,le,De,Dt),j.copy(ae))},reset:function(){U=!1,q=null,j.set(-1,0,0,0)}}}function i(){let U=!1,ae=!1,q=null,j=null,he=null;return{setReversed:function(le){if(ae!==le){let De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let Dt=he;he=null,this.setClear(Dt)}ae=le},getReversed:function(){return ae},setTest:function(le){le?O(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(le){q!==le&&!U&&(n.depthMask(le),q=le)},setFunc:function(le){if(ae&&(le=ww[le]),j!==le){switch(le){case ch:n.depthFunc(n.NEVER);break;case lh:n.depthFunc(n.ALWAYS);break;case hh:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case uh:n.depthFunc(n.EQUAL);break;case dh:n.depthFunc(n.GEQUAL);break;case fh:n.depthFunc(n.GREATER);break;case ph:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=le}},setLocked:function(le){U=le},setClear:function(le){he!==le&&(ae&&(le=1-le),n.clearDepth(le),he=le)},reset:function(){U=!1,q=null,j=null,he=null,ae=!1}}}function s(){let U=!1,ae=null,q=null,j=null,he=null,le=null,De=null,Dt=null,dn=null;return{setTest:function(mt){U||(mt?O(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(mt){ae!==mt&&!U&&(n.stencilMask(mt),ae=mt)},setFunc:function(mt,gi,Qi){(q!==mt||j!==gi||he!==Qi)&&(n.stencilFunc(mt,gi,Qi),q=mt,j=gi,he=Qi)},setOp:function(mt,gi,Qi){(le!==mt||De!==gi||Dt!==Qi)&&(n.stencilOp(mt,gi,Qi),le=mt,De=gi,Dt=Qi)},setLocked:function(mt){U=mt},setClear:function(mt){dn!==mt&&(n.clearStencil(mt),dn=mt)},reset:function(){U=!1,ae=null,q=null,j=null,he=null,le=null,De=null,Dt=null,dn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,A=null,C=null,T=new Ue(0,0,0),I=0,S=!1,M=null,R=null,G=null,k=null,z=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=Q>=2);let oe=null,ue={},ye=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),ht=new it().fromArray(ye),K=new it().fromArray(We);function ne(U,ae,q,j){let he=new Uint8Array(4),le=n.createTexture();n.bindTexture(U,le),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<q;De++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ae+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return le}let B={};B[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(n.DEPTH_TEST),o.setFunc(Mr),Be(!1),Oe(Df),O(n.CULL_FACE),P(bs);function O(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ie(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Fe(U,ae){return u[U]!==ae?(n.bindFramebuffer(U,ae),u[U]=ae,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function pe(U,ae){let q=f,j=!1;if(U){q=d.get(ae),q===void 0&&(q=[],d.set(ae,q));let he=U.textures;if(q.length!==he.length||q[0]!==n.COLOR_ATTACHMENT0){for(let le=0,De=he.length;le<De;le++)q[le]=n.COLOR_ATTACHMENT0+le;q.length=he.length,j=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,j=!0);j&&n.drawBuffers(q)}function Re(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let ze={[js]:n.FUNC_ADD,[x_]:n.FUNC_SUBTRACT,[y_]:n.FUNC_REVERSE_SUBTRACT};ze[v_]=n.MIN,ze[M_]=n.MAX;let ke={[b_]:n.ZERO,[S_]:n.ONE,[w_]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[I_]:n.SRC_ALPHA_SATURATE,[R_]:n.DST_COLOR,[A_]:n.DST_ALPHA,[T_]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[C_]:n.ONE_MINUS_DST_COLOR,[E_]:n.ONE_MINUS_DST_ALPHA,[P_]:n.CONSTANT_COLOR,[L_]:n.ONE_MINUS_CONSTANT_COLOR,[D_]:n.CONSTANT_ALPHA,[U_]:n.ONE_MINUS_CONSTANT_ALPHA};function P(U,ae,q,j,he,le,De,Dt,dn,mt){if(U===bs){_===!0&&(ie(n.BLEND),_=!1);return}if(_===!1&&(O(n.BLEND),_=!0),U!==__){if(U!==m||mt!==S){if((p!==js||y!==js)&&(n.blendEquation(n.FUNC_ADD),p=js,y=js),mt)switch(U){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oc:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,A=null,C=null,T.set(0,0,0),I=0,m=U,S=mt}return}he=he||ae,le=le||q,De=De||j,(ae!==p||he!==y)&&(n.blendEquationSeparate(ze[ae],ze[he]),p=ae,y=he),(q!==v||j!==x||le!==A||De!==C)&&(n.blendFuncSeparate(ke[q],ke[j],ke[le],ke[De]),v=q,x=j,A=le,C=De),(Dt.equals(T)===!1||dn!==I)&&(n.blendColor(Dt.r,Dt.g,Dt.b,dn),T.copy(Dt),I=dn),m=U,S=!1}function xt(U,ae){U.side===un?ie(n.CULL_FACE):O(n.CULL_FACE);let q=U.side===hn;ae&&(q=!q),Be(q),U.blending===vr&&U.transparent===!1?P(bs):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function Oe(U){U!==p_?(O(n.CULL_FACE),U!==R&&(U===Df?n.cullFace(n.BACK):U===m_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),R=U}function _e(U){U!==G&&(W&&n.lineWidth(U),G=U)}function st(U,ae,q){U?(O(n.POLYGON_OFFSET_FILL),(k!==ae||z!==q)&&(n.polygonOffset(ae,q),k=ae,z=q)):ie(n.POLYGON_OFFSET_FILL)}function Me(U){U?O(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function E(U){U===void 0&&(U=n.TEXTURE0+$-1),oe!==U&&(n.activeTexture(U),oe=U)}function b(U,ae,q){q===void 0&&(oe===null?q=n.TEXTURE0+$-1:q=oe);let j=ue[q];j===void 0&&(j={type:void 0,texture:void 0},ue[q]=j),(j.type!==U||j.texture!==ae)&&(oe!==q&&(n.activeTexture(q),oe=q),n.bindTexture(U,ae||B[U]),j.type=U,j.texture=ae)}function D(){let U=ue[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $e(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(U){ht.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function ge(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Qe(U,ae){let q=l.get(ae);q===void 0&&(q=new WeakMap,l.set(ae,q));let j=q.get(U);j===void 0&&(j=n.getUniformBlockIndex(ae,U.name),q.set(U,j))}function He(U,ae){let j=l.get(ae).get(U);c.get(ae)!==j&&(n.uniformBlockBinding(ae,j,U.__bindingPointIndex),c.set(ae,j))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,ue={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,A=null,C=null,T=new Ue(0,0,0),I=0,S=!1,M=null,R=null,G=null,k=null,z=null,ht.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:ie,bindFramebuffer:Fe,drawBuffers:pe,useProgram:Re,setBlending:P,setMaterial:xt,setFlipSided:Be,setCullFace:Oe,setLineWidth:_e,setPolygonOffset:st,setScissorTest:Me,activeTexture:E,bindTexture:b,unbindTexture:D,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:fe,texImage3D:Ie,updateUBOMapping:Qe,uniformBlockBinding:He,texStorage2D:$e,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:be,compressedTexSubImage2D:re,compressedTexSubImage3D:me,scissor:se,viewport:ge,reset:yt}}function Aw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):Oo("canvas")}function _(E,b,D){let Z=1,J=Me(E);if((J.width>D||J.height>D)&&(Z=D/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(Z*J.width),be=Math.floor(Z*J.height);u===void 0&&(u=g(Y,be));let re=b?g(Y,be):u;return re.width=Y,re.height=be,re.getContext("2d").drawImage(E,0,0,Y,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+be+")."),re}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,b,D,Z,J=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=b;if(b===n.RED&&(D===n.FLOAT&&(Y=n.R32F),D===n.HALF_FLOAT&&(Y=n.R16F),D===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(Y=n.R8UI),D===n.UNSIGNED_SHORT&&(Y=n.R16UI),D===n.UNSIGNED_INT&&(Y=n.R32UI),D===n.BYTE&&(Y=n.R8I),D===n.SHORT&&(Y=n.R16I),D===n.INT&&(Y=n.R32I)),b===n.RG&&(D===n.FLOAT&&(Y=n.RG32F),D===n.HALF_FLOAT&&(Y=n.RG16F),D===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(Y=n.RG8UI),D===n.UNSIGNED_SHORT&&(Y=n.RG16UI),D===n.UNSIGNED_INT&&(Y=n.RG32UI),D===n.BYTE&&(Y=n.RG8I),D===n.SHORT&&(Y=n.RG16I),D===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),D===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),D===n.UNSIGNED_INT&&(Y=n.RGB32UI),D===n.BYTE&&(Y=n.RGB8I),D===n.SHORT&&(Y=n.RGB16I),D===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),D===n.UNSIGNED_INT&&(Y=n.RGBA32UI),D===n.BYTE&&(Y=n.RGBA8I),D===n.SHORT&&(Y=n.RGBA16I),D===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){let be=J?Oa:tt.getTransfer(Z);D===n.FLOAT&&(Y=n.RGBA32F),D===n.HALF_FLOAT&&(Y=n.RGBA16F),D===n.UNSIGNED_BYTE&&(Y=be===_t?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(E,b){let D;return E?b===null||b===Qs||b===Fr?D=n.DEPTH24_STENCIL8:b===ui?D=n.DEPTH32F_STENCIL8:b===Zo&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qs||b===Fr?D=n.DEPTH_COMPONENT24:b===ui?D=n.DEPTH_COMPONENT32F:b===Zo&&(D=n.DEPTH_COMPONENT16),D}function A(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==an&&E.minFilter!==Tn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function C(E){let b=E.target;b.removeEventListener("dispose",C),I(b),b.isVideoTexture&&h.delete(b)}function T(E){let b=E.target;b.removeEventListener("dispose",T),M(b)}function I(E){let b=i.get(E);if(b.__webglInit===void 0)return;let D=E.source,Z=d.get(D);if(Z){let J=Z[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(E),Object.keys(Z).length===0&&d.delete(D)}i.remove(E)}function S(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let D=E.source,Z=d.get(D);delete Z[b.__cacheKey],o.memory.textures--}function M(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let J=0;J<b.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(b.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Z]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let D=E.textures;for(let Z=0,J=D.length;Z<J;Z++){let Y=i.get(D[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(D[Z])}i.remove(E)}let R=0;function G(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function $(E,b){let D=i.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(D,E,b);return}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+b)}function W(E,b){let D=i.get(E);if(E.version>0&&D.__version!==E.version){K(D,E,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+b)}function Q(E,b){let D=i.get(E);if(E.version>0&&D.__version!==E.version){K(D,E,b);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+b)}function X(E,b){let D=i.get(E);if(E.version>0&&D.__version!==E.version){ne(D,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+b)}let oe={[Wi]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Fo]:n.MIRRORED_REPEAT},ue={[an]:n.NEAREST,[_h]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},ye={[Z_]:n.NEVER,[tx]:n.ALWAYS,[j_]:n.LESS,[jf]:n.LEQUAL,[J_]:n.EQUAL,[ex]:n.GEQUAL,[$_]:n.GREATER,[Q_]:n.NOTEQUAL};function We(E,b){if(b.type===ui&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Tn||b.magFilter===Ko||b.magFilter===Nr||b.magFilter===Pi||b.minFilter===Tn||b.minFilter===Ko||b.minFilter===Nr||b.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,oe[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,oe[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,oe[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ue[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==Nr&&b.minFilter!==Pi||b.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ht(E,b){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",C));let Z=b.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let Y=z(b);if(Y!==E.__cacheKey){J[Y]===void 0&&(J[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),J[Y].usedTimes++;let be=J[E.__cacheKey];be!==void 0&&(J[E.__cacheKey].usedTimes--,be.usedTimes===0&&S(b)),E.__cacheKey=Y,E.__webglTexture=J[Y].texture}return D}function K(E,b,D){let Z=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=n.TEXTURE_3D);let J=ht(E,b),Y=b.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+D);let be=i.get(Y);if(Y.version!==be.__version||J===!0){t.activeTexture(n.TEXTURE0+D);let re=tt.getPrimaries(tt.workingColorSpace),me=b.colorSpace===ws?null:tt.getPrimaries(b.colorSpace),$e=b.colorSpace===ws||re===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ee=_(b.image,!1,s.maxTextureSize);ee=st(b,ee);let fe=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),se=x(b.internalFormat,fe,Ie,b.colorSpace,b.isVideoTexture);We(Z,b);let ge,Qe=b.mipmaps,He=b.isVideoTexture!==!0,yt=be.__version===void 0||J===!0,U=Y.dataReady,ae=A(b,ee);if(b.isDepthTexture)se=y(b.format===br,b.type),yt&&(He?t.texStorage2D(n.TEXTURE_2D,1,se,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,se,ee.width,ee.height,0,fe,Ie,null));else if(b.isDataTexture)if(Qe.length>0){He&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,se,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)ge=Qe[q],He?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ge.width,ge.height,fe,Ie,ge.data):t.texImage2D(n.TEXTURE_2D,q,se,ge.width,ge.height,0,fe,Ie,ge.data);b.generateMipmaps=!1}else He?(yt&&t.texStorage2D(n.TEXTURE_2D,ae,se,ee.width,ee.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,fe,Ie,ee.data)):t.texImage2D(n.TEXTURE_2D,0,se,ee.width,ee.height,0,fe,Ie,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){He&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,se,Qe[0].width,Qe[0].height,ee.depth);for(let q=0,j=Qe.length;q<j;q++)if(ge=Qe[q],b.format!==$n)if(fe!==null)if(He){if(U)if(b.layerUpdates.size>0){let he=ip(ge.width,ge.height,b.format,b.type);for(let le of b.layerUpdates){let De=ge.data.subarray(le*he/ge.data.BYTES_PER_ELEMENT,(le+1)*he/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,le,ge.width,ge.height,1,fe,De)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ge.width,ge.height,ee.depth,fe,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,se,ge.width,ge.height,ee.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ge.width,ge.height,ee.depth,fe,Ie,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,se,ge.width,ge.height,ee.depth,0,fe,Ie,ge.data)}else{He&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,se,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)ge=Qe[q],b.format!==$n?fe!==null?He?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ge.width,ge.height,fe,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,q,se,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ge.width,ge.height,fe,Ie,ge.data):t.texImage2D(n.TEXTURE_2D,q,se,ge.width,ge.height,0,fe,Ie,ge.data)}else if(b.isDataArrayTexture)if(He){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,se,ee.width,ee.height,ee.depth),U)if(b.layerUpdates.size>0){let q=ip(ee.width,ee.height,b.format,b.type);for(let j of b.layerUpdates){let he=ee.data.subarray(j*q/ee.data.BYTES_PER_ELEMENT,(j+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,fe,Ie,he)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ie,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ee.width,ee.height,ee.depth,0,fe,Ie,ee.data);else if(b.isData3DTexture)He?(yt&&t.texStorage3D(n.TEXTURE_3D,ae,se,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ie,ee.data)):t.texImage3D(n.TEXTURE_3D,0,se,ee.width,ee.height,ee.depth,0,fe,Ie,ee.data);else if(b.isFramebufferTexture){if(yt)if(He)t.texStorage2D(n.TEXTURE_2D,ae,se,ee.width,ee.height);else{let q=ee.width,j=ee.height;for(let he=0;he<ae;he++)t.texImage2D(n.TEXTURE_2D,he,se,q,j,0,fe,Ie,null),q>>=1,j>>=1}}else if(Qe.length>0){if(He&&yt){let q=Me(Qe[0]);t.texStorage2D(n.TEXTURE_2D,ae,se,q.width,q.height)}for(let q=0,j=Qe.length;q<j;q++)ge=Qe[q],He?U&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,fe,Ie,ge):t.texImage2D(n.TEXTURE_2D,q,se,fe,Ie,ge);b.generateMipmaps=!1}else if(He){if(yt){let q=Me(ee);t.texStorage2D(n.TEXTURE_2D,ae,se,q.width,q.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ie,ee)}else t.texImage2D(n.TEXTURE_2D,0,se,fe,Ie,ee);m(b)&&p(Z),be.__version=Y.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ne(E,b,D){if(b.image.length!==6)return;let Z=ht(E,b),J=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+D);let Y=i.get(J);if(J.version!==Y.__version||Z===!0){t.activeTexture(n.TEXTURE0+D);let be=tt.getPrimaries(tt.workingColorSpace),re=b.colorSpace===ws?null:tt.getPrimaries(b.colorSpace),me=b.colorSpace===ws||be===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let $e=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let j=0;j<6;j++)!$e&&!ee?fe[j]=_(b.image[j],!0,s.maxCubemapSize):fe[j]=ee?b.image[j].image:b.image[j],fe[j]=st(b,fe[j]);let Ie=fe[0],se=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Qe=x(b.internalFormat,se,ge,b.colorSpace),He=b.isVideoTexture!==!0,yt=Y.__version===void 0||Z===!0,U=J.dataReady,ae=A(b,Ie);We(n.TEXTURE_CUBE_MAP,b);let q;if($e){He&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Qe,Ie.width,Ie.height);for(let j=0;j<6;j++){q=fe[j].mipmaps;for(let he=0;he<q.length;he++){let le=q[he];b.format!==$n?se!==null?He?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,le.width,le.height,se,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,Qe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,le.width,le.height,se,ge,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,Qe,le.width,le.height,0,se,ge,le.data)}}}else{if(q=b.mipmaps,He&&yt){q.length>0&&ae++;let j=Me(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Qe,j.width,j.height)}for(let j=0;j<6;j++)if(ee){He?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,fe[j].width,fe[j].height,se,ge,fe[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,fe[j].width,fe[j].height,0,se,ge,fe[j].data);for(let he=0;he<q.length;he++){let De=q[he].image[j].image;He?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,De.width,De.height,se,ge,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,Qe,De.width,De.height,0,se,ge,De.data)}}else{He?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,se,ge,fe[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,se,ge,fe[j]);for(let he=0;he<q.length;he++){let le=q[he];He?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,se,ge,le.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,Qe,se,ge,le.image[j])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),Y.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function B(E,b,D,Z,J,Y){let be=r.convert(D.format,D.colorSpace),re=r.convert(D.type),me=x(D.internalFormat,be,re,D.colorSpace),$e=i.get(b),ee=i.get(D);if(ee.__renderTarget=b,!$e.__hasExternalTextures){let fe=Math.max(1,b.width>>Y),Ie=Math.max(1,b.height>>Y);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,me,fe,Ie,b.depth,0,be,re,null):t.texImage2D(J,Y,me,fe,Ie,0,be,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,ee.__webglTexture,0,Be(b)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,ee.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function O(E,b,D){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let Z=b.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=y(b.stencilBuffer,J),be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=Be(b);Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,Y,b.width,b.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,E)}else{let Z=b.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],be=r.convert(Y.format,Y.colorSpace),re=r.convert(Y.type),me=x(Y.internalFormat,be,re,Y.colorSpace),$e=Be(b);D&&Oe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,me,b.width,b.height):Oe(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,me,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,me,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let J=Z.__webglTexture,Y=Be(b);if(b.depthTexture.format===yr)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(b.depthTexture.format===br)Oe(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Fe(E){let b=i.get(E),D=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Z}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");ie(b.__webglFramebuffer,E)}else if(D){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=n.createRenderbuffer(),O(b.__webglDepthbuffer[Z],E,!1);else{let J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),O(b.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(E,b,D){let Z=i.get(E);b!==void 0&&B(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Fe(E)}function Re(E){let b=E.texture,D=i.get(E),Z=i.get(b);E.addEventListener("dispose",T);let J=E.textures,Y=E.isWebGLCubeRenderTarget===!0,be=J.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=b.version,o.memory.textures++),Y){D.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){D.__webglFramebuffer[re]=[];for(let me=0;me<b.mipmaps.length;me++)D.__webglFramebuffer[re][me]=n.createFramebuffer()}else D.__webglFramebuffer[re]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){D.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)D.__webglFramebuffer[re]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(be)for(let re=0,me=J.length;re<me;re++){let $e=i.get(J[re]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Oe(E)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let re=0;re<J.length;re++){let me=J[re];D.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let $e=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),fe=x(me.internalFormat,$e,ee,me.colorSpace,E.isXRRenderTarget===!0),Ie=Be(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,D.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),O(D.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),We(n.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)B(D.__webglFramebuffer[re][me],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,me);else B(D.__webglFramebuffer[re],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let re=0,me=J.length;re<me;re++){let $e=J[re],ee=i.get($e);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),We(n.TEXTURE_2D,$e),B(D.__webglFramebuffer,E,$e,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,0),m($e)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),We(re,b),b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)B(D.__webglFramebuffer[me],E,b,n.COLOR_ATTACHMENT0,re,me);else B(D.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,re,0);m(b)&&p(re),t.unbindTexture()}E.depthBuffer&&Fe(E)}function ze(E){let b=E.textures;for(let D=0,Z=b.length;D<Z;D++){let J=b[D];if(m(J)){let Y=v(E),be=i.get(J).__webglTexture;t.bindTexture(Y,be),p(Y),t.unbindTexture()}}}let ke=[],P=[];function xt(E){if(E.samples>0){if(Oe(E)===!1){let b=E.textures,D=E.width,Z=E.height,J=n.COLOR_BUFFER_BIT,Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(E),re=b.length>1;if(re)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<b.length;me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let $e=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,D,Z,0,0,D,Z,J,n.NEAREST),c===!0&&(ke.length=0,P.length=0,ke.push(n.COLOR_ATTACHMENT0+me),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ke.push(Y),P.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let $e=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Be(E){return Math.min(s.maxSamples,E.samples)}function Oe(E){let b=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _e(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function st(E,b){let D=E.colorSpace,Z=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==cn&&D!==ws&&(tt.getTransfer(D)===_t?(Z!==$n||J!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),b}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=pe,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=B,this.useMultisampledRTT=Oe}function Ew(n,e){function t(i,s=ws){let r,o=tt.getTransfer(s);if(i===Ji)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.BYTE;if(i===zf)return n.SHORT;if(i===Zo)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===Qs)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===jo)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Gf)return n.RGB;if(i===$n)return n.RGBA;if(i===Wf)return n.LUMINANCE;if(i===Xf)return n.LUMINANCE_ALPHA;if(i===yr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===qf)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===cc||i===lc||i===hc||i===uc)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Th||i===Ah||i===Eh||i===Rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ch||i===Ih||i===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ch||i===Ih)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ph)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lh||i===Dh||i===Uh||i===Nh||i===Fh||i===Oh||i===kh||i===Bh||i===zh||i===Vh||i===Hh||i===Gh||i===Wh||i===Xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===qh||i===Yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yf||i===Kh||i===Zh||i===jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Rw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cw=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zt({vertexShader:Rw,fragmentShader:Cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_p=class extends _s{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new gp,m=t.getContextAttributes(),p=null,v=null,x=[],y=[],A=new Ye,C=null,T=new Kt;T.viewport=new it;let I=new Kt;I.viewport=new it;let S=[T,I],M=new ah,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=x[K];return ne===void 0&&(ne=new zo,x[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=x[K];return ne===void 0&&(ne=new zo,x[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=x[K];return ne===void 0&&(ne=new zo,x[K]=ne),ne.getHandSpace()};function k(K){let ne=y.indexOf(K.inputSource);if(ne===-1)return;let B=x[ne];B!==void 0&&(B.update(K.inputSource,K.frame,l||o),B.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let K=0;K<x.length;K++){let ne=y[K];ne!==null&&(y[K]=null,x[K].disconnect(ne))}R=null,G=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,O=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=m.stencil?br:yr,O=m.stencil?Fr:Qs);let Fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Xi(d.textureWidth,d.textureHeight,{format:$n,type:Ji,depthTexture:new Ja(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xi(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(K){for(let ne=0;ne<K.removed.length;ne++){let B=K.removed[ne],O=y.indexOf(B);O>=0&&(y[O]=null,x[O].disconnect(B))}for(let ne=0;ne<K.added.length;ne++){let B=K.added[ne],O=y.indexOf(B);if(O===-1){for(let Fe=0;Fe<x.length;Fe++)if(Fe>=y.length){y.push(B),O=Fe;break}else if(y[Fe]===null){y[Fe]=B,O=Fe;break}if(O===-1)break}let ie=x[O];ie&&ie.connect(B)}}let W=new L,Q=new L;function X(K,ne,B){W.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(B.matrixWorld);let O=W.distanceTo(Q),ie=ne.projectionMatrix.elements,Fe=B.projectionMatrix.elements,pe=ie[14]/(ie[10]-1),Re=ie[14]/(ie[10]+1),ze=(ie[9]+1)/ie[5],ke=(ie[9]-1)/ie[5],P=(ie[8]-1)/ie[0],xt=(Fe[8]+1)/Fe[0],Be=pe*P,Oe=pe*xt,_e=O/(-P+xt),st=_e*-P;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(st),K.translateZ(_e),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ie[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Me=pe+_e,E=Re+_e,b=Be-st,D=Oe+(O-st),Z=ze*Re/E*Me,J=ke*Re/E*Me;K.projectionMatrix.makePerspective(b,D,Z,J,Me,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function oe(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ne=K.near,B=K.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(B=_.depthFar)),M.near=I.near=T.near=ne,M.far=I.far=T.far=B,(R!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,G=M.far),T.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|I.layers.mask;let O=K.parent,ie=M.cameras;oe(M,O);for(let Fe=0;Fe<ie.length;Fe++)oe(ie[Fe],O);ie.length===2?X(M,T,I):M.projectionMatrix.copy(T.projectionMatrix),ue(K,M,O)};function ue(K,ne,B){B===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(B.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Tr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ye=null;function We(K,ne){if(h=ne.getViewerPose(l||o),g=ne,h!==null){let B=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let O=!1;B.length!==M.cameras.length&&(M.cameras.length=0,O=!0);for(let pe=0;pe<B.length;pe++){let Re=B[pe],ze=null;if(f!==null)ze=f.getViewport(Re);else{let P=u.getViewSubImage(d,Re);ze=P.viewport,pe===0&&(e.setRenderTargetTextures(v,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(v))}let ke=S[pe];ke===void 0&&(ke=new Kt,ke.layers.enable(pe),ke.viewport=new it,S[pe]=ke),ke.matrix.fromArray(Re.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Re.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ze.x,ze.y,ze.width,ze.height),pe===0&&(M.matrix.copy(ke.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),O===!0&&M.cameras.push(ke)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let pe=u.getDepthInformation(B[0]);pe&&pe.isValid&&pe.texture&&_.init(e,pe,s.renderState)}}for(let B=0;B<x.length;B++){let O=y[B],ie=x[B];O!==null&&ie!==void 0&&ie.update(O,ne,l||o)}ye&&ye(K,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ht=new Dx;ht.setAnimationLoop(We),this.setAnimationLoop=function(K){ye=K},this.dispose=function(){}}},Vr=new jn,Iw=new Ne;function Pw(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ep(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,Vr.copy(y),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(Iw.makeRotationFromEuler(Vr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let y=x.program;i.uniformBlockBinding(v,y)}function l(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let A=x.program;i.updateUBOMapping(v,A);let C=e.render.frame;r[v.id]!==C&&(d(v),r[v.id]=C)}function h(v){let x=u();v.__bindingPointIndex=x;let y=n.createBuffer(),A=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let C=0,T=y.length;C<T;C++){let I=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,M=I.length;S<M;S++){let R=I[S];if(f(R,C,S,A)===!0){let G=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],z=0;for(let $=0;$<k.length;$++){let W=k[$],Q=_(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,G+z,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,x,y,A){let C=v.value,T=x+"_"+y;if(A[T]===void 0)return typeof C=="number"||typeof C=="boolean"?A[T]=C:A[T]=C.clone(),!0;{let I=A[T];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return A[T]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(v){let x=v.uniforms,y=0,A=16;for(let T=0,I=x.length;T<I;T++){let S=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,R=S.length;M<R;M++){let G=S[M],k=Array.isArray(G.value)?G.value:[G.value];for(let z=0,$=k.length;z<$;z++){let W=k[z],Q=_(W),X=y%A,oe=X%Q.boundary,ue=X+oe;y+=oe,ue!==0&&A-ue<Q.storage&&(y+=A-ue),G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=Q.storage}}}let C=y%A;return C>0&&(y+=A-C),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var tu=class{constructor(e={}){let{canvas:t=nx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Ss,this.toneMappingExposure=1;let y=this,A=!1,C=0,T=0,I=null,S=-1,M=null,R=new it,G=new it,k=null,z=new Ue(0),$=0,W=t.width,Q=t.height,X=1,oe=null,ue=null,ye=new it(0,0,W,Q),We=new it(0,0,W,Q),ht=!1,K=new $s,ne=!1,B=!1;this.transmissionResolutionScale=1;let O=new Ne,ie=new Ne,Fe=new L,pe=new it,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function ke(){return I===null?X:1}let P=i;function xt(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),P===null){let N="webgl2";if(P=xt(N,w),P===null)throw xt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Be,Oe,_e,st,Me,E,b,D,Z,J,Y,be,re,me,$e,ee,fe,Ie,se,ge,Qe,He,yt,U;function ae(){Be=new j3(P),Be.init(),He=new Ew(P,Be),Oe=new G3(P,Be,e,He),_e=new Tw(P,Be),Oe.reverseDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),st=new Q3(P),Me=new dw,E=new Aw(P,Be,_e,Me,Oe,He,st),b=new X3(y),D=new Z3(y),Z=new rM(P),yt=new V3(P,Z),J=new J3(P,Z,st,yt),Y=new tS(P,J,Z,st),se=new eS(P,Oe,E),ee=new W3(Me),be=new uw(y,b,D,Be,Oe,yt,ee),re=new Pw(y,Me),me=new pw,$e=new vw(Be),Ie=new z3(y,b,D,_e,Y,f,c),fe=new Sw(y,Y,Oe),U=new Lw(P,st,Oe,_e),ge=new H3(P,Be,st),Qe=new $3(P,Be,st),st.programs=be.programs,y.capabilities=Oe,y.extensions=Be,y.properties=Me,y.renderLists=me,y.shadowMap=fe,y.state=_e,y.info=st}ae();let q=new _p(y,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(W,Q,!1))},this.getSize=function(w){return w.set(W,Q)},this.setSize=function(w,N,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Q=N,t.width=Math.floor(w*X),t.height=Math.floor(N*X),V===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(W*X,Q*X).floor()},this.setDrawingBufferSize=function(w,N,V){W=w,Q=N,X=V,t.width=Math.floor(w*V),t.height=Math.floor(N*V),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,N,V,H){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,N,V,H),_e.viewport(R.copy(ye).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,N,V,H){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,N,V,H),_e.scissor(G.copy(We).multiplyScalar(X).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){_e.setScissorTest(ht=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){ue=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,V=!0){let H=0;if(w){let F=!1;if(I!==null){let te=I.texture.format;F=te===wh||te===Sh||te===bh}if(F){let te=I.texture.type,de=te===Ji||te===Qs||te===Zo||te===Fr||te===yh||te===vh,ve=Ie.getClearColor(),Se=Ie.getClearAlpha(),Ve=ve.r,Ge=ve.g,Pe=ve.b;de?(g[0]=Ve,g[1]=Ge,g[2]=Pe,g[3]=Se,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ve,_[1]=Ge,_[2]=Pe,_[3]=Se,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),V&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ie.dispose(),me.dispose(),$e.dispose(),Me.dispose(),b.dispose(),D.dispose(),Y.dispose(),yt.dispose(),U.dispose(),be.dispose(),q.dispose(),q.removeEventListener("sessionstart",hm),q.removeEventListener("sessionend",um),sr.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=st.autoReset,N=fe.enabled,V=fe.autoUpdate,H=fe.needsUpdate,F=fe.type;ae(),st.autoReset=w,fe.enabled=N,fe.autoUpdate=V,fe.needsUpdate=H,fe.type=F}function le(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let N=w.target;N.removeEventListener("dispose",De),Dt(N)}function Dt(w){dn(w),Me.remove(w)}function dn(w){let N=Me.get(w).programs;N!==void 0&&(N.forEach(function(V){be.releaseProgram(V)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,V,H,F,te){N===null&&(N=Re);let de=F.isMesh&&F.matrixWorld.determinant()<0,ve=Sy(w,N,V,H,F);_e.setMaterial(H,de);let Se=V.index,Ve=1;if(H.wireframe===!0){if(Se=J.getWireframeAttribute(V),Se===void 0)return;Ve=2}let Ge=V.drawRange,Pe=V.attributes.position,rt=Ge.start*Ve,ut=(Ge.start+Ge.count)*Ve;te!==null&&(rt=Math.max(rt,te.start*Ve),ut=Math.min(ut,(te.start+te.count)*Ve)),Se!==null?(rt=Math.max(rt,0),ut=Math.min(ut,Se.count)):Pe!=null&&(rt=Math.max(rt,0),ut=Math.min(ut,Pe.count));let Gt=ut-rt;if(Gt<0||Gt===1/0)return;yt.setup(F,H,ve,V,Se);let Ut,at=ge;if(Se!==null&&(Ut=Z.get(Se),at=Qe,at.setIndex(Ut)),F.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*ke()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(F.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),_e.setLineWidth(Le*ke()),F.isLineSegments?at.setMode(P.LINES):F.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else F.isPoints?at.setMode(P.POINTS):F.isSprite&&at.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))at.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,on=F._multiDrawCounts,dt=F._multiDrawCount,_i=Se?Z.get(Se).bytesPerElement:1,qr=Me.get(H).currentProgram.getUniforms();for(let Bn=0;Bn<dt;Bn++)qr.setValue(P,"_gl_DrawID",Bn),at.render(Le[Bn]/_i,on[Bn])}else if(F.isInstancedMesh)at.renderInstances(rt,Gt,F.count);else if(V.isInstancedBufferGeometry){let Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,on=Math.min(V.instanceCount,Le);at.renderInstances(rt,Gt,on)}else at.render(rt,Gt)};function mt(w,N,V){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,vc(w,N,V),w.side=Ci,w.needsUpdate=!0,vc(w,N,V),w.side=un):vc(w,N,V)}this.compile=function(w,N,V=null){V===null&&(V=w),p=$e.get(V),p.init(N),x.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let te=F.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let ve=te[de];mt(ve,V,F),H.add(ve)}else mt(te,V,F),H.add(te)}),p=x.pop(),H},this.compileAsync=function(w,N,V=null){let H=this.compile(w,N,V);return new Promise(F=>{function te(){if(H.forEach(function(de){Me.get(de).currentProgram.isReady()&&H.delete(de)}),H.size===0){F(w);return}setTimeout(te,10)}Be.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let gi=null;function Qi(w){gi&&gi(w)}function hm(){sr.stop()}function um(){sr.start()}let sr=new Dx;sr.setAnimationLoop(Qi),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(w){gi=w,q.setAnimationLoop(w),w===null?sr.stop():sr.start()},q.addEventListener("sessionstart",hm),q.addEventListener("sessionend",um),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,I),p=$e.get(w,x.length),p.init(N),x.push(p),ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(ie),B=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,B),m=me.get(w,v.length),m.init(),v.push(m),q.enabled===!0&&q.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&fu(te,N,-1/0,y.sortObjects)}fu(w,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(oe,ue),ze=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ze&&Ie.addToRenderList(m,w),this.info.render.frame++,ne===!0&&ee.beginShadows();let V=p.state.shadowsArray;fe.render(V,w,N),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let te=N.cameras;if(F.length>0)for(let de=0,ve=te.length;de<ve;de++){let Se=te[de];fm(H,F,w,Se)}ze&&Ie.render(w);for(let de=0,ve=te.length;de<ve;de++){let Se=te[de];dm(m,w,Se,Se.viewport)}}else F.length>0&&fm(H,F,w,N),ze&&Ie.render(w),dm(m,w,N);I!==null&&T===0&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,N),yt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ne===!0&&ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function fu(w,N,V,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){H&&pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let de=Y.update(w),ve=w.material;ve.visible&&m.push(w,de,ve,V,pe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let de=Y.update(w),ve=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pe.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),pe.copy(de.boundingSphere.center)),pe.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(ve)){let Se=de.groups;for(let Ve=0,Ge=Se.length;Ve<Ge;Ve++){let Pe=Se[Ve],rt=ve[Pe.materialIndex];rt&&rt.visible&&m.push(w,de,rt,V,pe.z,Pe)}}else ve.visible&&m.push(w,de,ve,V,pe.z,null)}}let te=w.children;for(let de=0,ve=te.length;de<ve;de++)fu(te[de],N,V,H)}function dm(w,N,V,H){let F=w.opaque,te=w.transmissive,de=w.transparent;p.setupLightsView(V),ne===!0&&ee.setGlobalState(y.clippingPlanes,V),H&&_e.viewport(R.copy(H)),F.length>0&&yc(F,N,V),te.length>0&&yc(te,N,V),de.length>0&&yc(de,N,V),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function fm(w,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Xi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?jo:Ji,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let te=p.state.transmissionRenderTarget[H.id],de=H.viewport||R;te.setSize(de.z*y.transmissionResolutionScale,de.w*y.transmissionResolutionScale);let ve=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(z),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),ze&&Ie.render(V);let Se=y.toneMapping;y.toneMapping=Ss;let Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&ee.setGlobalState(y.clippingPlanes,H),yc(w,V,H),E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Pe=0,rt=N.length;Pe<rt;Pe++){let ut=N[Pe],Gt=ut.object,Ut=ut.geometry,at=ut.material,Le=ut.group;if(at.side===un&&Gt.layers.test(H.layers)){let on=at.side;at.side=hn,at.needsUpdate=!0,pm(Gt,V,H,Ut,at,Le),at.side=on,at.needsUpdate=!0,Ge=!0}}Ge===!0&&(E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te))}y.setRenderTarget(ve),y.setClearColor(z,$),Ve!==void 0&&(H.viewport=Ve),y.toneMapping=Se}function yc(w,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,te=w.length;F<te;F++){let de=w[F],ve=de.object,Se=de.geometry,Ve=H===null?de.material:H,Ge=de.group;ve.layers.test(V.layers)&&pm(ve,N,V,Se,Ve,Ge)}}function pm(w,N,V,H,F,te){w.onBeforeRender(y,N,V,H,F,te),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,N,V,H,w,te),F.transparent===!0&&F.side===un&&F.forceSinglePass===!1?(F.side=hn,F.needsUpdate=!0,y.renderBufferDirect(V,N,H,F,w,te),F.side=Ci,F.needsUpdate=!0,y.renderBufferDirect(V,N,H,F,w,te),F.side=un):y.renderBufferDirect(V,N,H,F,w,te),w.onAfterRender(y,N,V,H,F,te)}function vc(w,N,V){N.isScene!==!0&&(N=Re);let H=Me.get(w),F=p.state.lights,te=p.state.shadowsArray,de=F.state.version,ve=be.getParameters(w,F.state,te,N,V),Se=be.getProgramCacheKey(ve),Ve=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?D:b).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",De),Ve=new Map,H.programs=Ve);let Ge=Ve.get(Se);if(Ge!==void 0){if(H.currentProgram===Ge&&H.lightsStateVersion===de)return gm(w,ve),Ge}else ve.uniforms=be.getUniforms(w),w.onBeforeCompile(ve,y),Ge=be.acquireProgram(ve,Se),Ve.set(Se,Ge),H.uniforms=ve.uniforms;let Pe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),gm(w,ve),H.needsLights=Ty(w),H.lightsStateVersion=de,H.needsLights&&(Pe.ambientLightColor.value=F.state.ambient,Pe.lightProbe.value=F.state.probe,Pe.directionalLights.value=F.state.directional,Pe.directionalLightShadows.value=F.state.directionalShadow,Pe.spotLights.value=F.state.spot,Pe.spotLightShadows.value=F.state.spotShadow,Pe.rectAreaLights.value=F.state.rectArea,Pe.ltc_1.value=F.state.rectAreaLTC1,Pe.ltc_2.value=F.state.rectAreaLTC2,Pe.pointLights.value=F.state.point,Pe.pointLightShadows.value=F.state.pointShadow,Pe.hemisphereLights.value=F.state.hemi,Pe.directionalShadowMap.value=F.state.directionalShadowMap,Pe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pe.spotShadowMap.value=F.state.spotShadowMap,Pe.spotLightMatrix.value=F.state.spotLightMatrix,Pe.spotLightMap.value=F.state.spotLightMap,Pe.pointShadowMap.value=F.state.pointShadowMap,Pe.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ge,H.uniformsList=null,Ge}function mm(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=ea.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function gm(w,N){let V=Me.get(w);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Sy(w,N,V,H,F){N.isScene!==!0&&(N=Re),E.resetTextureUnits();let te=N.fog,de=H.isMeshStandardMaterial?N.environment:null,ve=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cn,Se=(H.isMeshStandardMaterial?D:b).get(H.envMap||de),Ve=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!V.morphAttributes.position,rt=!!V.morphAttributes.normal,ut=!!V.morphAttributes.color,Gt=Ss;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Gt=y.toneMapping);let Ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=Ut!==void 0?Ut.length:0,Le=Me.get(H),on=p.state.lights;if(ne===!0&&(B===!0||w!==M)){let _n=w===M&&H.id===S;ee.setState(H,w,_n)}let dt=!1;H.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==on.state.version||Le.outputColorSpace!==ve||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Se||H.fog===!0&&Le.fog!==te||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ee.numPlanes||Le.numIntersection!==ee.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==Ge||Le.morphTargets!==Pe||Le.morphNormals!==rt||Le.morphColors!==ut||Le.toneMapping!==Gt||Le.morphTargetsCount!==at)&&(dt=!0):(dt=!0,Le.__version=H.version);let _i=Le.currentProgram;dt===!0&&(_i=vc(H,N,F));let qr=!1,Bn=!1,ra=!1,Et=_i.getUniforms(),ti=Le.uniforms;if(_e.useProgram(_i.program)&&(qr=!0,Bn=!0,ra=!0),H.id!==S&&(S=H.id,Bn=!0),qr||M!==w){_e.buffers.depth.getReversed()?(O.copy(w.projectionMatrix),sx(O),rx(O),Et.setValue(P,"projectionMatrix",O)):Et.setValue(P,"projectionMatrix",w.projectionMatrix),Et.setValue(P,"viewMatrix",w.matrixWorldInverse);let Rn=Et.map.cameraPosition;Rn!==void 0&&Rn.setValue(P,Fe.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Et.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Bn=!0,ra=!0)}if(F.isSkinnedMesh){Et.setOptional(P,F,"bindMatrix"),Et.setOptional(P,F,"bindMatrixInverse");let _n=F.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Et.setValue(P,"boneTexture",_n.boneTexture,E))}F.isBatchedMesh&&(Et.setOptional(P,F,"batchingTexture"),Et.setValue(P,"batchingTexture",F._matricesTexture,E),Et.setOptional(P,F,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",F._indirectTexture,E),Et.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",F._colorsTexture,E));let ni=V.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&se.update(F,V,_i),(Bn||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,Et.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ti.envMap.value=Se,ti.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(ti.envMapIntensity.value=N.environmentIntensity),Bn&&(Et.setValue(P,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&wy(ti,ra),te&&H.fog===!0&&re.refreshFogUniforms(ti,te),re.refreshMaterialUniforms(ti,H,X,Q,p.state.transmissionRenderTarget[w.id]),ea.upload(P,mm(Le),ti,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ea.upload(P,mm(Le),ti,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Et.setValue(P,"center",F.center),Et.setValue(P,"modelViewMatrix",F.modelViewMatrix),Et.setValue(P,"normalMatrix",F.normalMatrix),Et.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let _n=H.uniformsGroups;for(let Rn=0,pu=_n.length;Rn<pu;Rn++){let rr=_n[Rn];U.update(rr,_i),U.bind(rr,_i)}}return _i}function wy(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Ty(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,V){Me.get(w.texture).__webglTexture=N,Me.get(w.depthTexture).__webglTexture=V;let H=Me.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let V=Me.get(w);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let Ay=P.createFramebuffer();this.setRenderTarget=function(w,N=0,V=0){I=w,C=N,T=V;let H=!0,F=null,te=!1,de=!1;if(w){let Se=Me.get(w);if(Se.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Se.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Se.__hasExternalTextures)E.rebindTextures(w,Me.get(w.texture).__webglTexture,Me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pe=w.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&Me.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(de=!0);let Ge=Me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[N])?F=Ge[N][V]:F=Ge[N],te=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=Me.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[V]:F=Ge,R.copy(w.viewport),G.copy(w.scissor),k=w.scissorTest}else R.copy(ye).multiplyScalar(X).floor(),G.copy(We).multiplyScalar(X).floor(),k=ht;if(V!==0&&(F=Ay),_e.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&_e.drawBuffers(w,F),_e.viewport(R),_e.scissor(G),_e.setScissorTest(k),te){let Se=Me.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,V)}else if(de){let Se=Me.get(w.texture),Ve=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.__webglTexture,V,Ve)}else if(w!==null&&V!==0){let Se=Me.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(w,N,V,H,F,te,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){_e.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Se=w.texture,Ve=Se.format,Ge=Se.type;if(!Oe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&V>=0&&V<=w.height-F&&P.readPixels(N,V,H,F,He.convert(Ve),He.convert(Ge),te)}finally{let Se=I!==null?Me.get(I).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,N,V,H,F,te,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){let Se=w.texture,Ve=Se.format,Ge=Se.type;if(!Oe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-H&&V>=0&&V<=w.height-F){_e.bindFramebuffer(P.FRAMEBUFFER,ve);let Pe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),P.readPixels(N,V,H,F,He.convert(Ve),He.convert(Ge),0);let rt=I!==null?Me.get(I).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,rt);let ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ix(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Pe),P.deleteSync(ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,V=0){w.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-V),F=Math.floor(w.image.width*H),te=Math.floor(w.image.height*H),de=N!==null?N.x:0,ve=N!==null?N.y:0;E.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,de,ve,F,te),_e.unbindTexture()};let Ey=P.createFramebuffer(),Ry=P.createFramebuffer();this.copyTextureToTexture=function(w,N,V=null,H=null,F=0,te=null){w.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],N=arguments[2],te=arguments[3]||0,V=null),te===null&&(F!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let de,ve,Se,Ve,Ge,Pe,rt,ut,Gt,Ut=w.isCompressedTexture?w.mipmaps[te]:w.image;if(V!==null)de=V.max.x-V.min.x,ve=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ve=V.min.x,Ge=V.min.y,Pe=V.isBox3?V.min.z:0;else{let ni=Math.pow(2,-F);de=Math.floor(Ut.width*ni),ve=Math.floor(Ut.height*ni),w.isDataArrayTexture?Se=Ut.depth:w.isData3DTexture?Se=Math.floor(Ut.depth*ni):Se=1,Ve=0,Ge=0,Pe=0}H!==null?(rt=H.x,ut=H.y,Gt=H.z):(rt=0,ut=0,Gt=0);let at=He.convert(N.format),Le=He.convert(N.type),on;N.isData3DTexture?(E.setTexture3D(N,0),on=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),on=P.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),on=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let dt=P.getParameter(P.UNPACK_ROW_LENGTH),_i=P.getParameter(P.UNPACK_IMAGE_HEIGHT),qr=P.getParameter(P.UNPACK_SKIP_PIXELS),Bn=P.getParameter(P.UNPACK_SKIP_ROWS),ra=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pe);let Et=w.isDataArrayTexture||w.isData3DTexture,ti=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ni=Me.get(w),_n=Me.get(N),Rn=Me.get(ni.__renderTarget),pu=Me.get(_n.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Rn.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,pu.__webglFramebuffer);for(let rr=0;rr<Se;rr++)Et&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(w).__webglTexture,F,Pe+rr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,te,Gt+rr)),P.blitFramebuffer(Ve,Ge,de,ve,rt,ut,de,ve,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Me.has(w)){let ni=Me.get(w),_n=Me.get(N);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Ey),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ry);for(let Rn=0;Rn<Se;Rn++)Et?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ni.__webglTexture,F,Pe+Rn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ni.__webglTexture,F),ti?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_n.__webglTexture,te,Gt+Rn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_n.__webglTexture,te),F!==0?P.blitFramebuffer(Ve,Ge,de,ve,rt,ut,de,ve,P.COLOR_BUFFER_BIT,P.NEAREST):ti?P.copyTexSubImage3D(on,te,rt,ut,Gt+Rn,Ve,Ge,de,ve):P.copyTexSubImage2D(on,te,rt,ut,Ve,Ge,de,ve);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ti?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(on,te,rt,ut,Gt,de,ve,Se,at,Le,Ut.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(on,te,rt,ut,Gt,de,ve,Se,at,Ut.data):P.texSubImage3D(on,te,rt,ut,Gt,de,ve,Se,at,Le,Ut):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,rt,ut,de,ve,at,Le,Ut.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,rt,ut,Ut.width,Ut.height,at,Ut.data):P.texSubImage2D(P.TEXTURE_2D,te,rt,ut,de,ve,at,Le,Ut);P.pixelStorei(P.UNPACK_ROW_LENGTH,dt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_i),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ra),te===0&&N.generateMipmaps&&P.generateMipmap(on),_e.unbindTexture()},this.copyTextureToTexture3D=function(w,N,V=null,H=null,F=0){return w.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,V,H,F)},this.initRenderTarget=function(w){Me.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,_e.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var lt=(n=0,e=0,t=0)=>new L(n,e,t),fi=(n=0,e=0,t=0)=>new An().setFromEuler(new jn(n,e,t,"YXZ")),Ke=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),di=(n,e,t,i,s)=>lt(t,i,s).applyQuaternion(e).add(n),rn=n=>Ke(n)**2*(3-2*Ke(n)),yp=(n,e)=>new An().setFromUnitVectors(n,e.clone().normalize());function kx(n,e,t,i,s){let r=e.clone().sub(n),o=Ke(r.length(),Math.abs(i-s)+.01,i+s-1e-4);r.normalize(),e.copy(n).addScaledVector(r,o);let a=(i*i-s*s+o*o)/(2*o),c=t.addScaledVector(r,-t.dot(r)).normalize();return n.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(0,i*i-a*a)))}function iu(n){return{index:n,pos:lt(0,0,[.563,-.563,0][n]),yaw:[Math.PI,0,1.57][n],lead:1,guard:0,forward:0,sway:0,duck:0,retreat:0,nextFoot:0,stride:0,run:0,pull:0,tilt:0,nod:0,turn:0,gaze:0,feint:0,velocity:lt(),fall:0,impact:1,fold:0,hurt:0,feet:[],arms:[],swing:null,stress:0,wear:0,cool:0,walk:0}}function Dw(n,e){n.gait||(n.gait={previous:n.pos.clone(),velocity:n.velocity.clone()});let{previous:t,velocity:i}=n.gait;if(e>0){let s=lt().subVectors(n.pos,t);s.lengthSq()>.64?(n.feet=[],i.set(0,0,0)):i.lerp(s.multiplyScalar(1/e).clampLength(0,2.55),1-Math.exp(-e*24))}return t.copy(n.pos),i}function Uw(n,e,t,i,s){let r=n.feet;for(let _=0;_<2;_++)r[_]||(r[_]={point:e[_].clone(),time:1,pitch:0,yaw:n.yaw});let o=i<.08,a=n.index===2,c=r.findIndex(_=>_.time<1);if(c<0){let _=r[0].point.distanceTo(e[0]),m=r[1].point.distanceTo(e[1]),p=o?.071:n.retreat>.1?.086:.062;if(Math.max(_,m)<=p){n.stride=0;return}c=n.nextFoot,n.retreat<.1&&((c===0?_:m)<p*.46||(c===0?m-_:_-m)>.21)&&(c=1-c);let v=r[c],x=Ke((i-.92)/1.33);v.time=0,v.from=v.point.clone(),v.startYaw=v.yaw,v.duration=o?.157:Ke(.292-.067*i-.02*x-.044*n.run*(1-x)+(a?.024:0),.147,.302),v.target=e[c].clone(),v.height=(a?.042:.051)+x*.047,v.direction=n.forward<0?-1:1,n.nextFoot=1-c}let l=r[c];l.time=Ke(l.time+s/l.duration);let h=l.time,u=Math.sin(Math.PI*h);if(h<.86){let _=e[c].clone();_.addScaledVector(t,l.duration*(1.43-h)),l.target.lerp(_,h<=s/l.duration?1:(1-rn((h-.46)/.4))*(1-Math.exp(-s*25)))}let d=l.from.distanceTo(l.target),f=l.height*Ke(d/.28,.42,1);l.point.lerpVectors(l.from,l.target,rn(h)),l.point.y+=f*u*u,l.pitch=.28*u*u*Math.cos(Math.PI*h)*l.direction*Ke(d/.2);let g=n.yaw-l.startYaw;l.yaw=l.startYaw+Math.atan2(Math.sin(g),Math.cos(g))*rn(h),n.stride=(c===0?1:-1)*u}function vp(n,e,t=0,i={}){let s=n.index===2,r=n.swing,o=n.fall,a=Math.sin(e*3.6+n.index*2);n.recoil=(n.recoil??0)+(n.hurt-(n.recoil??0))*(t?1-Math.exp(-t*48):1);let c=n.recoil*(1-o),l=n.fold*c,h=s?0:(1-o)*(1-n.retreat)*(.012*Math.sin(7.6*e+n.index*2)+.006*Math.sin(14.1*e)),u=r?r.age/r.duration:0,d=r?.stopAt!=null?r.stopAt*rn((1-u)/(1-r.stopTime)):r?rn((u-.1)/.47)*rn((1-u)/.43):0;r&&(r.extension=d);let f=r?.hand||0,g=r?Math.sin(Math.PI*Ke(u/.29))**2*(r.kind==="jab"?.28:1):0,_=fi(0,n.yaw),m=s?0:-(n.index===1?.29:.355)*n.lead*(1-d)-.89*f*d+.097*f*g,p=r?.kind==="uppercut",v=r?.kind==="overhand",x=r?.kind==="check",y=x?Math.sin(Math.PI*u)**2:0,A=n.pull*(1-d),C=p?rn(u/.22)*rn((.52-u)/.3):0,T=.34*l+n.duck*(1-d)+.46*C+(v?.38*d:0),I=Dw(n,t),S=I.length(),M=Ke(1.2*S)*(1-o),R=n.run*M*(1-d),G=M*(1-.8*d),k=n.retreat,z=k*(1-o),$=n.walk*k,W=Ke(-n.forward)*n.walk*(1-k)*(1-o),Q=Ke(n.walk-Math.abs(n.forward))*R,X=R*(1-.86*W-.48*Q);W>.2&&n.feet.every(b=>b.time>=1)&&!n.reversing&&(n.nextFoot=n.lead===1?1:0),n.reversing=W>.2;let oe=.2+.1*o-.068*z-.04*W-.036*M-.094*R,ue=[1,-1].map(b=>di(n.pos,_,b*(s?.133:.175-.043*z-.026*R),.078,s?.036*b:n.lead*b*oe-.12*o));Uw(n,ue,I,S,t);let ye=G*n.stride,We=ye*n.stride,ht=.014*a-.038*ye+n.sway*.045+.064*y*n.lead,K=di(n.pos,_,ht,(s?.975:.913)+h+.009*a-.475*o-.024*G+.021*We-.04*c-.267*T+.014*$*Math.abs(n.stride)+R*(.019*We-.024)-.021*g,.042*d-.025*g+.019*n.feint+.023*z-.073*A),ne=(1-d)*(1-o)*(1-n.hurt)*(.032*Math.sin(e*2.34+n.index*3)+.024*a),B=fi(.115+.17*X+.032*W+.16*d+.55*o-.23*c+.41*l+.31*ne+.226*T+.065*n.feint+.025*z-.228*A,(1-.57*z)*m+.074*n.stride*$+.105*n.stride*X+.051*ye-.103*n.stride*W+.23*n.turn*(1-d)-.14*n.feint-.19*n.lead*y,-n.sway*.52+(v?.21*r.hand*d:0)+.12*c*n.impact+ne);s&&B.copy(fi(.028+.038*M,.09*ye,-.036*ye));let O=_.clone().multiply(B),ie=_.clone().multiply(fi(-.012*We,m*.48-.055*ye-.056*R*n.stride-.31*y*n.lead+.1*n.turn-.069*f*g,-.042*ye)),Fe=K.y;for(let b=0;b<2;b++){let D=di(K,ie,b?-.116:.116,-.006,0),Z=n.feet[b].point,J=.901**2-(D.x-Z.x)**2-(D.z-Z.z)**2,Y=D.y-Z.y-Math.sqrt(Math.max(0,J));Y>0&&(K.y=Math.max(Fe-.09,K.y-Y))}let pe=ie.clone().slerp(O,.72);t>0&&n.gait.hipY!=null&&(K.y=Math.min(K.y,n.gait.hipY+t*1.25)),n.gait.hipY=K.y;let Re=_.clone().multiply(fi(s?0:.15+.42*o-.23*c+.28*l+.28*n.nod,s?i.look||0:m*.18+.38*n.gaze+.29*c*n.impact,-.13*n.sway-.25*n.tilt)),ze=di(K,ie,0,.09,0),ke=di(ze,pe,0,.16,0),P=di(ke,O,0,.35,.015),xt=di(P,Re,0,.065,.02),Be=di(xt,Re,0,.067,.045),Oe=di(ke,O,0,.076,.03),_e={Hips:ie,Spine:pe,Chest:O,Neck:Re,Head:Re},st=[],Me=[],E=[];for(let b=0;b<2;b++){let D=b?-1:1,Z=b?"Right":"Left",J=n.lead*D,Y=di(K,ie,.116*D,-.006,0),be=n.feet[b].point.clone(),re=kx(Y,be,lt(D*.26,0,1).applyQuaternion(_),.435,.47);for(let[j,he,le]of[["UpperLeg",Y,re],["LowerLeg",re,be]])_e[Z+j]=yp(lt(0,-1,0).applyQuaternion(_),le.clone().sub(he)).multiply(_);let me=J<0?.28:.09;_e[Z+"Foot"]=fi(n.feet[b].pitch,n.feet[b].yaw+D*.15+m*d*me),Me.push(be);let $e=di(ke,O,.2*D,.235,.015),ee=n.guard,fe=n.arms[b],Ie=r&&r.hand===D,se=lt(D*(.204-.056*ee),1.418+.17*ee+.033*J+.021*a,.281+.05*J+.056*ee);if(!s&&!fe){if(Ie||(se.y+=.081*d+.035*(J<0?1:0)*(1-ee)+h,se.x-=D*.042*d),!Ie){let j=(1-ee)*(1-d)*(1-z);se.z+=j*(n.index===0&&J>0?.052:0),se.y+=j*(n.index===1&&J<0?.048:-.009)}se.x+=.013*Math.sin(e*4+.83*D),se.z+=.014*Math.sin(e*5+D+n.index)}if(fe&&!s){let j=lt(D*Ke(fe.x*D*.45,.105,.39),Ke(1.39+fe.up*.52,1.03,1.72),Ke(.155+fe.depth*.59*(fe.reach??1),.215,.645));se.lerp(j,.85-.58*ee)}if(s||(se.x+=.21*n.sway*(1-d),se.y-=X*(.098+.069*D*n.stride)+.022*R,se.z-=(.121*X-.053*W)*n.stride*D+.034*ye*D,se.y-=.25*T+.21*z,se.z+=.051*$*D*n.stride-.023*z,se.z-=.12*A,se.z+=.044*T+(J>0?.11*n.feint:0)),Ie){let j=r.kind==="hook"||x,he=r.level==="low"?.892:r.level==="body"?1.235:1.586,le=lt(D*(j?.065:.017),he,j?.838:p?.863:1.006);se.lerp(le,d),se.z-=.041*g,se.x+=D*.034*g,r.level==="low"&&(se.y-=.22*Math.sin(Math.PI*d));let De=Math.sin(d*Math.PI);j&&(se.x+=D*(x?.219:.275)*De,se.y+=.047*De),v&&(se.x+=D*.173*De,se.y+=.31*De,se.z-=.077*De),p&&(se.x+=D*.055*De,se.y-=.255*De,se.z+=.092*De)}if(s){se.copy(i.hands?.[b]??lt(D*.33,.97,.17));let j=Ke((1.37-se.y)*3);se.z-=D*.107*ye*j,se.y+=.036*We*j}!s&&i.victory&&se.lerp(lt(.32*D,2.11,.16),i.victory),s||(se.y-=(J>0?1.29:.84)*o+.09*c,se.z+=.18*o);let ge=di(n.pos,_,se.x,se.y,se.z),Qe=lt(D*(.38+(Ie&&(r.kind==="hook"||v||x)?2*d:0)),-1,-.28).applyQuaternion(_),He=kx($e,ge,Qe,.32,s?.35:.387),yt=lt(D,0,0).applyQuaternion(_),U=He.clone().sub($e).normalize(),ae=yp(yt,U).multiply(_),q=yp(U,ge.clone().sub(He)).multiply(ae);_e[Z+"Shoulder"]=O,_e[Z+"UpperArm"]=ae,_e[Z+"LowerArm"]=q,_e[Z+"Hand"]=Ie?q.clone().multiply(fi((p?-.44:v?.52:.32)*D*d,0,0)):q,st.push(ge),E.push(He)}return{hip:K,bones:_e,head:Be,body:Oe,gloves:st,boots:Me,elbows:E}}function Bx(n,e,t){let i=0,s=0,r=0,o=0,a=0;n==="intro"?(o=Math.sin(e*2.72)*.93*rn(3-e),i=.28+.72*rn(e*2)-rn((e-2.6)*3),a=rn((e-1.72)*.83),s=.68*rn((e-2.62)*4)*rn((3.42-e)*4)):n==="count"?r=.5+.46*Math.cos(e*Math.PI*2):n==="fight"?(a=1,o=.47*Math.sin(e*2.15)):n==="break"?(a=.63,i=rn(e*4)*rn((1.4-e)*3)):n==="end"?(i=rn(e*3),s=t?.winner<0?.48:rn((e-1)*2)):i=1;let c=[1,-1].map(l=>{let h=.31+.4*i,u=.99+.48*i+.63*s,d=.17+.24*s;if(n==="end"&&t?.winner>=0){let f=(t.winner===0?-1:1)===l;u=f?1.45+.55*s:1.42-.43*s,h=f?.46:.35}return n==="count"&&l===1&&(h=.22,u=1.27+.61*r,d=.43),lt(l*h,u,d)});return{look:o,step:a,hands:c}}var zx=(n,e)=>360/Math.PI*Math.atan(Math.tan(n*Math.PI/360)/e);function Mp(n,e){let[t,i]=n.f,s=n.look,r=e<1.03;if(n.phase!=="fight"){let x=t.pos.clone().lerp(i.pos,.5),y=i.pos.clone().sub(t.pos),A=y.length();y.normalize();let C=lt(-y.z,0,y.x),T=n.phase==="end"||n.phase==="rest",I=x.clone().addScaledVector(C,Math.max(2.37,(A*.52+1.03)/e*2.5)).addScaledVector(y,T?0:-1.02);return I.y=1.47,x.y=1.065,n.phase==="end"&&(I.addScaledVector(C,.58),x.y=1.135),{eye:I,at:x,fov:48,shot:"ref"}}let o=s.manual?Math.PI+s.yaw:t.yaw+s.yaw,a=lt(Math.sin(o),0,Math.cos(o)),c=lt(-a.z,0,a.x),l=s.pitch;if(s.mode==="eyes"){let x=s.manual?o:t.yaw+Ke(t.gaze*.24,-.24,.24),y=lt(Math.sin(x),0,Math.cos(x)),A=n.poses[0].head.clone().addScaledVector(y,-.089);A.y+=.017;let C=Ke(.155+l+t.nod*.16,-.41,.96),T=A.clone().addScaledVector(y,Math.cos(C)*3);return T.y-=Math.sin(C)*3,{eye:A,at:T,shot:"eyes",fov:zx(r?94:76,s.zoom)}}let h=s.mode==="wide",u=h?r?1.1:1.88:r?.78:.93,d=h?r?3.7:3.15:r?1.56:1.1,f=h?1.04:.92,g=t.pos.clone().addScaledVector(a,f);g.y=(h?1.02:1.324)+.018*t.hurt;let _=t.pos.clone().addScaledVector(a,-d).addScaledVector(c,u+.07*t.sway);_.y=(h?2.03:1.795)+.005*Math.sin(n.time*3.6)+.009*t.walk*t.stride;let m=_.clone().sub(g),p=Ke(Math.atan2(m.y,Math.hypot(m.x,m.z))+l,-.14,1.05),v=m.length();if(m.y=0,_.copy(g).add(m.setLength(Math.cos(p)*v)),_.y=Math.max(.45,g.y+Math.sin(p)*v),!s.manual&&s.yaw!==0){let x=lt(Math.sin(t.yaw),0,Math.cos(t.yaw)),y=t.pos.clone().addScaledVector(x,f);_.x+=y.x-g.x,_.z+=y.z-g.z,g.x=y.x,g.z=y.z}return{eye:_,at:g,shot:s.mode,fov:zx(h?r?54:47:r?57:46,s.zoom)}}var su=class{constructor(){this.pixel=0,this.maxPixels=39e5,this.detail=1,this.reset(),this.stalls=0,this.highRefresh=!1}reset(){this.total=0,this.frames=0,this.fast=0}size(e,t,i){let s=Math.min(i,2.25,Math.sqrt(this.maxPixels/(e*t)));return(!this.pixel||this.width!==e||this.height!==t||this.dpr!==i)&&(this.pixel=s,this.width=e,this.height=t,this.dpr=i,this.reset()),this.pixel=Math.min(this.pixel,s),this.pixel}reduce(){this.pixel=Math.max(.55,this.pixel*.79),++this.stalls>=2&&(this.detail=0)}frame(e){if(e<=0||e>4||(this.total+=e,this.frames++,e<.011&&this.fast++,this.total<1.15))return;let t=this.frames/this.total;this.highRefresh||=this.fast>this.frames*.42;let i=this.highRefresh?120:60;t<i*.76?(this.pixel=Math.max(.55,this.pixel*(t<30?.76:.92)),t<30&&(this.detail=0)):t>=i*.92&&(this.stalls=0,this.detail=1,this.maxPixels=Math.min(565e4,this.maxPixels*1.12),this.pixel*=1.065),this.reset()}};var uC=["Hips","Spine","Chest","Neck","Head",...["Left","Right"].flatMap(n=>["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot"].map(e=>n+e))];function Vx(n,e,t,i){let s=1-e,r=n.f[s],o=t===1?0:1,a=n.poses[s].head,l=n.poses[e].gloves[o].clone().sub(a).normalize(),u=l.x*Math.cos(r.yaw)-l.z*Math.sin(r.yaw)>0?0:1,d=r.cheeks??=[0,0];d[u]=Math.min(1,d[u]+i*.163);let f=d[u]>.48;if(f){let m=n.f[e].stains??=[0,0];m[o]=Math.min(1,m[o]+.47)}let g=n.contacts??=[];g.length>=18&&g.shift();let _=a.clone().addScaledVector(l,.11);g.push({position:_,t:n.time,cut:f,yaw:r.yaw,side:u===0?1:-1})}function Hx(n,e,t,i){let s=n.t*73+e*17,r=n.side*(.37+.39*Math.cos(s)+.54),o=.52*Math.sin(s*3),a=.22+.73*Math.sin(3.78*s),{position:c,yaw:l}=n,h=Math.max(0,t-n.t),u=(a+Math.sqrt(a*a+19.62*c.y))/9.81,d=Math.min(h,u),f=Math.sin(l),g=Math.cos(l);return i.set(c.x+d*(r*g+o*f),Math.max(.004,c.y+d*(a-4.905*d)),c.z+d*(o*g-r*f)),h>=u}function bp(n,e,t,i){let s=e-n.yaw;n.yaw+=Ke(Math.atan2(Math.sin(s),Math.cos(s)),-t*i,t*i)}function ru(n,e){return Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)}function Gx(n,e,t,i,s){let r=t.clone().sub(n.pos),o=r.length(),a=r.clone().normalize(),c=Math.atan2(-a.x,-a.z),l=ru(n,e),h=Math.atan2(Math.sin(c-l),Math.cos(c-l)),u=Ke((o-.08)/.59);bp(n,l+Ke(h,-1.21,1.21)*u,4.4,i);let d=Ke((s-.115)/.38),f=Math.min(1.27*d,Math.sqrt(4.9*o));n.velocity.lerp(a.multiplyScalar(f),1-Math.exp(-i*14));let g=Math.min(o,i*n.velocity.length());return n.pos.addScaledVector(r,o>0?g/o:0),o<.018&&(n.pos.copy(t),n.velocity.set(0,0,0)),n.walk=Ke(n.velocity.length()/1.15),n.retreat+=((o>.02?1:0)-n.retreat)*(1-Math.exp(-i*7)),n.forward=-n.walk,n.gaze=-Ke(h,-1,1)*u,o}function Wx(n,e,t,i,s){if(i<=0)return;let r=.5;if(s){let o=Math.max(0,n.velocity.dot(t)),a=Math.max(0,-e.velocity.dot(t));r=o?o/(o+a):0,o>0&&n.velocity.addScaledVector(t,-o),a>0&&e.velocity.addScaledVector(t,a)}n.pos.addScaledVector(t,-i*r),e.pos.addScaledVector(t,i*(1-r))}var Nw=[[1,.11,.14,.22],[1,.21,.1,.12],[1,.14,.22,.09]],Sp=()=>[0,1].map(()=>({clean:0,pressure:0,control:0,defense:0,kd:0,deduct:0}));function wp(n){return Nw.map(e=>{let[t,i]=n.map(l=>["clean","pressure","control","defense"].reduce((h,u,d)=>h+e[d]*l[u],0)),s=t-i,r=n[0].kd-n[1].kd,o=Math.sign(r||s),a=Math.abs(s)>10&&Math.max(t,i)>2.6*Math.min(t,i),c=o?1+Math.abs(r):0;return a&&(c=Math.max(1,c+Math.sign(s)*o)),[10-(o<0?c:0)-n[0].deduct,10-(o>0?c:0)-n[1].deduct]})}function Tp(n){let e=[0,1,2].map(i=>n.reduce((s,r)=>s+r[i][0]-r[i][1],0)),t=[e.filter(i=>i>0).length,e.filter(i=>i<0).length];return t[0]>=2?0:t[1]>=2?1:-1}var Fw={J:["jab",1],C:["cross",-1],H:["hook",1],U:["uppercut",-1],O:["overhand",-1],K:["check",1],B:["cross",-1,"body"],L:["hook",1,"body"],T:["jab",1,"body"]};function Xx(n){let[e,t,i="head"]=Fw[n];return{kind:e,hand:t,level:i}}var qx=["guard","slip","weave","pull","cover","angle"];function Yx(n,e=1,t=.5){switch(n){case"guard":return{guard:!0,forward:-.06,side:.13*e};case"slip":return{sway:e,side:.42*e,turn:-.34*e};case"weave":return{duck:Math.sin(t*Math.PI),sway:-e*Math.cos(t*Math.PI),side:.56*e,turn:-.48*e};case"pull":return{pull:1,forward:-.76,sway:.12*e};case"cover":return{guard:!0,duck:.69,sway:.46*e,side:.18*e};case"angle":return{side:.96*e,forward:-.33,sway:.77*e,turn:.42*e};default:return{}}}var Ap=n=>n<1.01?"inside":n>1.18?"long":"pocket",Ep=(n,e)=>e==="body"?"body":["hook","check"].includes(n)?"hook":n==="uppercut"?"upper":n==="overhand"?"high":"straight";var Rp={exchanges:3024,weights:{"attack/inside/open":{J:.669,C:.944,H:.944,U:.937,O:.944,K:.828,B:.944,L:.881,T:.613},"attack/inside/guard":{J:.056,C:.056,H:.111,U:.827,O:.444,K:.104,B:.278,L:.314,T:.056},"defense/inside/straight":{guard:.971,slip:.588,weave:.441,pull:.088,cover:.971,angle:.5},"attack/inside/slip":{J:.324,C:.389,H:.5,U:.662,O:.389,K:.442,B:.944,L:.881,T:.613},"attack/inside/weave":{J:.362,C:.611,H:.167,U:.943,O:.056,K:.297,B:.833,L:.722,T:.54},"attack/inside/pull":{J:.63,C:.889,H:.333,U:.554,O:.444,K:.345,B:.944,L:.159,T:.613},"attack/inside/cover":{J:.056,C:.056,H:.278,U:.222,O:.056,K:.2,B:.056,L:.417,T:.056},"attack/inside/angle":{J:.362,C:.5,H:.5,U:.663,O:.556,K:.442,B:.944,L:.83,T:.613},"defense/inside/hook":{guard:.912,slip:.5,weave:.765,pull:.647,cover:.765,angle:.5},"defense/inside/upper":{guard:.167,slip:.333,weave:.056,pull:.444,cover:.778,angle:.333},"defense/inside/high":{guard:.556,slip:.611,weave:.944,pull:.556,cover:.944,angle:.444},"defense/inside/body":{guard:.8,slip:.02,weave:.2,pull:.3,cover:.84,angle:.04},"attack/pocket/open":{J:.669,C:.944,H:.944,U:.943,O:.944,K:.828,B:.944,L:.778,T:.613},"attack/pocket/guard":{J:.056,C:.056,H:.056,U:.332,O:.056,K:.056,B:.722,L:.262,T:.265},"defense/pocket/straight":{guard:.971,slip:.735,weave:.294,pull:.735,cover:.971,angle:.588},"attack/pocket/slip":{J:.209,C:.278,H:.444,U:.276,O:.278,K:.297,B:.944,L:.726,T:.613},"attack/pocket/weave":{J:.477,C:.722,H:.167,U:.833,O:.444,K:.2,B:.944,L:.833,T:.651},"attack/pocket/pull":{J:.247,C:.222,H:.056,U:.056,O:.056,K:.056,B:.444,L:.056,T:.404},"attack/pocket/cover":{J:.056,C:.056,H:.222,U:.222,O:.667,K:.152,B:.111,L:.056,T:.056},"attack/pocket/angle":{J:.285,C:.444,H:.278,U:.056,O:.222,K:.152,B:.944,L:.417,T:.579},"defense/pocket/hook":{guard:.971,slip:.618,weave:.824,pull:.971,cover:.824,angle:.794},"defense/pocket/upper":{guard:.667,slip:.722,weave:.167,pull:.944,cover:.778,angle:.944},"defense/pocket/high":{guard:.944,slip:.722,weave:.556,pull:.944,cover:.333,angle:.778},"defense/pocket/body":{guard:.54,slip:.08,weave:.06,pull:.64,cover:.96,angle:.22},"attack/long/open":{J:.669,C:.944,H:.944,U:.944,O:.944,K:.828,B:.944,L:.623,T:.613},"attack/long/guard":{J:.056,C:.056,H:.056,U:.222,O:.056,K:.056,B:.889,L:.21,T:.544},"defense/long/straight":{guard:.971,slip:.794,weave:.559,pull:.853,cover:.971,angle:.706},"attack/long/slip":{J:.17,C:.222,H:.333,U:.221,O:.333,K:.249,B:.944,L:.468,T:.613},"attack/long/weave":{J:.209,C:.611,H:.167,U:.944,O:.278,K:.056,B:.944,L:.833,T:.662},"attack/long/pull":{J:.209,C:.056,H:.056,U:.056,O:.056,K:.056,B:.167,L:.056,T:.23},"attack/long/cover":{J:.056,C:.056,H:.111,U:.111,O:.556,K:.152,B:.056,L:.056,T:.094},"attack/long/angle":{J:.285,C:.222,H:.167,U:.166,O:.333,K:.104,B:.833,L:.314,T:.613},"defense/long/hook":{guard:.971,slip:.706,weave:.912,pull:.971,cover:.882,angle:.882},"defense/long/upper":{guard:.778,slip:.778,weave:.056,pull:.944,cover:.889,angle:.833},"defense/long/high":{guard:.944,slip:.667,weave:.722,pull:.944,cover:.444,angle:.667},"defense/long/body":{guard:.34,slip:.18,weave:.06,pull:.84,cover:.96,angle:.28}}};var ou=class{constructor(e=Math.random){this.random=e,this.high=.28,this.pressure=.24,this.memory=new Map,this.outcomes=[],this.pattern={},this.lastAttack=null,this.reset()}reset(){this.lane=0,this.lastMiss=null,this.next=.22,this.plan={},this.samples=[],this.cool=1.1,this.response=.158+this.random()*.095,this.combo=[],this.beat=0,this.exit=0,this.counter=0,this.angle=1,this.maneuver=null,this.lastAttack=null,this.repetition=0}remember(e,t){e&&this.outcomes.push({...e,reward:t,wait:this.response})}learn(e){for(let t=this.outcomes.length-1;t>=0;t--){let i=this.outcomes[t];if((i.wait-=e)>0)continue;let s=i.context+"/"+i.move,r=this.memory.get(s)??Rp.weights[i.context]?.[i.move]??.5;this.memory.set(s,r+.27*(i.reward-r)),this.outcomes.splice(t,1)}}choose(e,t,i={}){let s=Rp.weights[e]||{},r=t.map(l=>{let h=this.memory.get(e+"/"+l)??s[l]??.45;return(.11+h*h)*(i[l]??1)*(this.previous===l?.69:1)}),o=this.random()*r.reduce((l,h)=>l+h,0),a=r.findIndex(l=>(o-=l)<=0),c=t[Math.max(0,a)];return this.previous=c,{context:e,move:c}}defend(e,t,i){let s=this.random,r=i?this.lastAttack:Ep(e.kind,e.level),o="defense/"+Ap(e.distance)+"/"+r,a={guard:e.hurt?3:.8,slip:r==="straight"?2.2:.65,weave:r==="hook"?3:.56,pull:t?.04:1,angle:t?3:1,cover:r==="body"?3:.77},c=this.choose(o,qx,a),l=t?this.angle:(e.hand||this.angle)*(s()<.79?1:-1);this.maneuver={choice:c,dir:l,t:0,duration:c.move==="weave"?.41:.235+s()*.123},this.angle=l,this.counter=.74,this.next=.11,this.combo=[]}defenseFrame(e){let t=this.maneuver;t.t+=e;let i=Yx(t.choice.move,t.dir,Math.min(1,t.t/t.duration));return t.t>=t.duration&&(this.maneuver=null,this.next=0),{...i,defense:t.choice}}decide(e,t){this.learn(e),this.samples.push({...t,age:0});for(let v of this.samples)v.age+=e;for(;this.samples.length>1&&this.samples[1].age>=this.response;)this.samples.shift();this.cool-=e,this.next-=e,this.beat-=e,this.exit-=e,this.counter-=e;let i=this.samples[0],s=this.random;if(i.age<this.response)return{};let{distance:r,attacking:o,guard:a,hurt:c,edge:l,escape:h,recovering:u}=i;this.lane+=((i.lateral||0)-this.lane)*(1-Math.exp(-e*6.2));let d=i.foeEdge>3.16&&l<3.35;if(i.outcome==="miss"&&i.sequence!==this.lastMiss&&(this.lastMiss=i.sequence,r<1.42&&!c&&s()<.85&&(this.counter=.54,this.exit=0,this.next=0)),this.high+=(Number(a)-this.high)*e*.52,this.pressure+=(Number(o)-this.pressure)*e*.71,o&&i.sequence!==this.sequence){this.sequence=i.sequence;let v=Ep(i.kind,i.level);this.repetition=v===this.lastAttack?Math.min(5,this.repetition+1):0,this.lastAttack=v}if(this.maneuver)return this.defenseFrame(e);if(this.next>0&&(!this.combo.length||this.beat>0))return this.plan;this.next=.074+s()*.112;let f=l>3.25;f&&Math.abs(h)>.15&&(this.angle=Math.sign(h)),(c||r>1.52)&&(this.combo=[]);let g=this.repetition>=2&&r<1.28&&this.counter<=0&&s()<.075*this.repetition;if(!u&&r<1.45&&(c||g||o&&!i.outcome&&this.counter<.28&&s()<.57+this.pressure*.35))return this.defend(i,f,g),this.defenseFrame(e);let _=a?"guard":i.defense||"open",m="attack/"+Ap(r)+"/"+_;if(this.combo.length&&this.beat<=0&&!u){let v=this.combo.shift(),x={...Xx(v),choice:{context:m,move:v}};return this.plan={forward:r>1.09?.76:v==="K"?-.35:r<.93?-.13:.08,side:.11*this.angle},this.beat=(x.kind==="jab"?.38:.455)+s()*.105,this.combo.length||(this.exit=this.beat+.53,this.cool=this.exit+.18+s()*.66),{...this.plan,attack:x}}if(this.combo.length)return this.plan;if(r>1.39){s()<.17&&(this.angle*=-1);let v=Math.min(.83,Math.max(-.83,this.lane*(d?1.18:.86))),x=r>2.46&&!c&&Math.abs(v)<.58;return this.plan={forward:r>1.8?.94:.72,run:x,side:v+this.angle*.15,guard:!x&&(o||s()<.42)}}if(this.exit>0&&this.counter<=0)return this.plan={forward:f?.15:r<1.05?-.57:-.08,side:this.angle*.81,guard:!u};let p=this.counter>0&&(!o||i.outcome==="miss");if((this.cool<=0||p)&&!u&&s()<.86){f||(this.angle=s()<.5?-1:1);let v=r<1.02?["L","U","H","C","B","O"]:r>1.21?["J","C","O","T","B"]:["J","C","B","H","U","K","O","L"],x={J:r>1.17?3.7:1.4,C:p||i.foeHurt?3:1,K:this.pressure>.29?3:.62,U:i.defense==="weave"?4.9:r<1.06?1.8:.9,B:1+this.high*2,L:.89+this.high,O:_==="guard"?1.6:.72},{move:y}=this.choose(m,v,x),A=a||s()<.13+.47*this.high,C={J:A?"B":"C",C:A?"L":"H",O:A?"L":"H",K:"C",B:"H",U:A?"L":"H",H:A?"B":"U",L:"U",T:"C"};this.combo=[y],s()<(p?.72:.81)&&this.combo.push(C[y]),this.combo.length===2&&s()<.48&&this.combo.push(C[this.combo[1]]),y==="J"&&r>1.156&&s()<.44&&(this.combo=["J","J",A?"B":"C"]),d&&a&&r<1.08&&(this.combo=["L","U","H"]),p&&r>1.12&&!a&&(this.combo=["C","H"]);let T=!p&&!i.foeHurt&&s()<.32;return this.beat=T?.24:.018,this.counter=0,this.plan={forward:r>1.14?.65:.03,feint:T?1:0,side:this.angle*.12}}return d&&!f&&!c&&r>1.12?this.plan={forward:.29,guard:!0,side:this.lane*.6}:this.plan={forward:f?.52:r<1?-.52:r>1.16?.48:.01,side:this.angle*.48,guard:s()<.51,sway:this.angle*.23}}};var kw={rounds:3,seconds:180,rest:60,intro:3.35};function Ts(n,e=4.13){for(let t=0;t<8;t++){let i=lt(Math.sin(t*Math.PI/4),0,Math.cos(t*Math.PI/4));n.addScaledVector(i,-Math.max(0,i.dot(n)-e))}return n}function Bw(n,e,t,i,s){let r=n.clone().sub(t),o=e.clone().sub(i).sub(r),a=r.lengthSq()-s*s;if(a<=0)return 0;let c=o.lengthSq(),l=r.dot(o),h=l*l-c*a;if(c<1e-10||h<0)return 1/0;let u=(-l-Math.sqrt(h))/c;return u<0||u>1?1/0:u}function zw(n,e,t,i,s,r){let o=n.swing;if(!o||o.spent||o.age<o.duration*.25||o.age>o.duration*.715)return;let a=i.pos.clone().sub(n.pos);if(a.length()>1.52||a.normalize().dot(lt(0,0,1).applyQuaternion(fi(0,n.yaw)))<.78)return;let c=o.hand===1?0:1,l=e.gloves[c],h=t.gloves[c],u=1/0,d;function f(g,_,m,p){let v=Bw(l,h,g,_,m+.098);v<u&&(u=v,d=p)}if(i.guard>.46)for(let g=0;g<2;g++)f(s.gloves[g],r.gloves[g],.111,"block"),f(s.elbows[g].clone().lerp(s.gloves[g],.55),r.elbows[g].clone().lerp(r.gloves[g],.55),.072,"block");return f(s.head,r.head,.124,"head"),f(s.body,r.body,.184,"body"),o.level==="low"&&f(s.hip,r.hip,.144,"low"),d}var au=class{constructor(e=()=>{},t={},i=Math.random){this.config={...kw,...t},this.emit=e,this.brain=new ou(i),this.f=[iu(0),iu(1),iu(2)],this.f[2].pos.x=-.57,this.look={yaw:0,pitch:0,zoom:1,mode:"shoulder",manual:!1},this.refSide=1,this.tied=0,this.time=0,this.round=1,this.input=xi(),this.paused=!1,this.history=[],this.stats=Sp(),this.remaining=this.config.seconds,this.fouls=[0,0],this.change("intro"),this.poses=this.f.map(s=>vp(s,0))}change(e){e==="fight"&&this.phase!=="intro"&&this.look.manual&&(this.look.yaw=this.f[0].yaw-Math.PI),e==="intro"&&(this.look.yaw=0),this.phase=e,this.elapsed=0,this.tied=0,this.pending=null;for(let t of this.f)t.swing=null;this.brain.reset(),this.emit(e)}pause(){this.paused=!0,this.input=xi(),this.pending=null,this.brain.reset();for(let e of this.f)e.swing=null}resume(){this.paused=!1}accept(e){this.paused||this.phase==="end"||(e.touch!==void 0&&(this.look.manual=e.touch),this.input=e,this.phase==="fight"&&this.remaining>0&&e.attack&&!this.pending&&this.f[0].cool<=.16&&(this.pending={...e.attack,expires:this.time+.17}))}orbit(e,t,i=!1){if(this.paused||this.phase==="end")return;let s=this.look,r=ru(this.f[0],this.f[1]),o=s.manual?Math.atan2(Math.sin(r-Math.PI),Math.cos(r-Math.PI)):0;s.yaw=i?Math.abs(o)<1e-8?0:o:(s.yaw+e)%(2*Math.PI),s.pitch=i?0:Ke(s.pitch+t,-.38,.72)}setControl(e){this.look.manual!==e&&(this.look.manual=e,this.look.yaw=e?this.f[0].yaw-Math.PI:0)}setView(e){["eyes","shoulder","wide"].includes(e)&&(this.look.mode=e)}zoom(e){return Number.isFinite(e)&&e>0&&(this.look.zoom=Ke(this.look.zoom*e,.73,1.8)),this.look.zoom}finish(e,t){this.phase!=="end"&&(this.result={winner:e,method:t},this.change("end"),this.emit("result",this.result))}endRound(){if(this.history.push(wp(this.stats)),this.emit("bell"),this.round>=this.config.rounds){let e=Tp(this.history);this.finish(e,e<0?"draw":"decision")}else this.change("rest")}foul(e,t="low"){if(!(this.phase!=="fight"||this.paused||this.remaining<=0)){if(t==="disqualify")return this.finish(1-e,"DQ");this.stats[e].deduct+=t==="intentionalInjury"?2:this.fouls[e]++>0?1:0,this.change("warning")}}stopForInjury(e,t){if(this.paused||this.phase!=="fight"||this.remaining<=0)return;if(t==="intentional")return this.finish(e,"DQ");if(t==="fair")return this.finish(1-e,"TKO");if(!["accidental","delayedIntentional"].includes(t))return;if(this.history.length<4)return this.finish(-1,"noDecision");this.remaining<this.config.seconds&&this.history.push(wp(this.stats));let i=Tp(this.history);i<0||t==="delayedIntentional"&&i!==e?this.finish(-1,"technicalDraw"):this.finish(i,"technicalDecision")}startCount(e){if(this.downs=e,this.down=e[0].index,this.rise=Math.max(...e.map(t=>t.rise)),this.inCorner=!1,e.length===1){let t=this.f[1-this.down];t.velocity.set(0,0,0),t.nextFoot=t.lead===1?1:0;let i=this.f[this.down].pos,s=t.pos,r=s.clone().sub(i).normalize(),o=-1/0;for(let a=0;a<8;a++){let c=(a+.5)*Math.PI/4,l=lt(Math.sin(c)*4.08,0,Math.cos(c)*4.08),h=l.clone().sub(s),u=l.distanceTo(i)+Math.min(0,h.normalize().dot(r))*9;u>o&&(this.neutral=l,o=u)}}this.change("count")}resolve(e,t){let i=this.f[e],s=this.f[1-e],r=i.swing;if(this.paused||this.phase!=="fight"||this.remaining<=0||!r||r.spent)return;r.spent=!0,r.outcome=t;let o=t==="head"||t==="body";if(e===1?this.brain.remember(r.choice,Number(o)):s.defense&&i.pos.distanceTo(s.pos)<1.42&&this.brain.remember(s.defense,+!o),t!=="miss"&&(r.stopAt=r.extension,r.stopTime=r.age/r.duration),t==="low")return this.foul(e);if(t==="block"||t==="miss"){(t==="block"||i.pos.distanceTo(s.pos)<1.45&&(Math.abs(s.sway)>.3||s.duck>.4||s.pull>.4))&&this.stats[1-e].defense++,this.emit(t);return}let a=(r.kind==="jab"?1:r.kind==="cross"?1.65:r.kind==="uppercut"?1.58:r.kind==="overhand"?1.72:r.kind==="check"?1.26:1.48)*(t==="body"?.91:1);t==="head"&&Vx(this,e,r.hand,a);let c=this.stats[e];if(c.clean+=a,i.forward>.05&&c.pressure++,(i.pos.length()<s.pos.length()||s.swing)&&c.control++,s.hurt=1,s.impact=r.hand,s.fold=t==="body"?1:0,s.stress+=a,s.wear+=a,this.emit("hit",a),s.stress>=6.4)return c.kd++,{index:1-e,rise:s.wear>=30?11:s.wear>17?8.7:5.8};if(s.wear>=36||s.stress>=5&&s.wear>=23)return{index:1-e,stopped:!0}}control(e,t,i,s){e.defense=i.defense;let r=e.index===0&&this.look.manual;r&&i.steer&&this.orbit(-i.steer*s*2.85,0),bp(e,r?Math.PI+this.look.yaw:ru(e,t),r?11.3:4.6,s),e.retreat*=Math.exp(-s*9),e.hurt=Math.max(0,e.hurt-s*2.9),e.stress=Math.max(0,e.stress-s*.55),e.cool=Math.max(0,e.cool-s);let o=i.arms?.length?47:20;e.sway+=((i.sway??(i.side||0)*.29)-e.sway)*(1-Math.exp(-s*o));for(let y of["duck","turn","gaze","feint","pull","tilt","nod"])e[y]+=((i[y]||0)-e[y])*(1-Math.exp(-s*o));e.guard+=(+(!!i.guard&&!e.swing)-e.guard)*(1-Math.exp(-s*(i.arms?.length?42:25)));let a=r?Math.PI+this.look.yaw-e.yaw:0,c=Ke(i.forward||0,-1,1),l=i.side||0;e.forward=c*Math.cos(a)-l*Math.sin(a);let h=e.swing?.kind==="check"?-e.swing.hand*.76*Math.sin(Math.PI*e.swing.age/e.swing.duration):0,u=lt(l+h,0,c).clampLength(0,1).applyQuaternion(fi(0,e.yaw+a)),d=t.pos.clone().sub(e.pos),g=!(u.dot(d.clone().normalize())>.22)||d.length()>1.49,_=i.run&&(r||c>.55)&&!i.guard&&!i.attack&&!e.swing&&e.hurt<.2&&g;e.run+=(+!!_-e.run)*(1-Math.exp(-s*(_?11:16)));let m=Ke(-e.forward),p=Ke(Math.abs(l)),v=.99+(1.26-.43*m-.26*p)*e.run-.52*e.hurt,x=u.length();if(e.walk+=(x-e.walk)*(1-Math.exp(-s*16)),u.multiplyScalar(v),r&&!x?e.velocity.set(0,0,0):e.velocity.lerp(u,1-Math.exp(-s*(_?14:22))),e.pos.addScaledVector(e.velocity,s),!e.swing&&i.attack&&!e.cool&&e.hurt<.69){let y={jab:.274,cross:.35,hook:.374,uppercut:.395,overhand:.428,check:.375}[i.attack.kind];if(!y)return;let A=y+(e.index?.045:0);e.swing={...i.attack,duration:A,age:0,spent:!1,start:this.time},e.index||(this.pending=null),this.emit("swing",i.attack.hand*(e.index?1:-1)),e.cool=A+.048}e.swing&&(e.swing.age+=s)}fight(e){let[t,i]=this.f,s=-i.pos.dot(lt(1,0,0).applyQuaternion(fi(0,i.yaw))),r=t.duck>.56?"weave":t.pull>.52?"pull":Math.abs(t.sway)>.6?"slip":void 0,o=t.velocity.dot(lt(1,0,0).applyQuaternion(fi(0,i.yaw))),a=this.brain.decide(e,{lateral:o,foeEdge:t.pos.length(),foeHurt:t.hurt>.32,outcome:t.swing?.outcome,distance:t.pos.distanceTo(i.pos),attacking:!!t.swing,guard:t.guard>.6,kind:t.swing?.kind,level:t.swing?.level,hand:t.swing?.hand,sequence:t.swing?.start,defense:r,hurt:i.hurt>.4,edge:i.pos.length(),escape:s,recovering:!!i.cool});!this.look.manual&&!t.swing&&this.input.orbit&&this.orbit(e*this.input.orbit*1.65,0),this.pending&&this.pending.expires<this.time&&(this.pending=null),this.control(t,i,{...this.input,attack:this.pending},e),this.control(i,t,a,e);let c=i.pos.clone().sub(t.pos),l=Math.max(0,.83-c.length());Wx(t,i,c.normalize(),l,this.look.manual),Ts(t.pos),Ts(i.pos);let h=this.poses;this.animate(e);let u=[];for(let d of[0,1]){if(this.phase!=="fight")break;let f=this.f[d],g=f.swing;if(!g)continue;let _=zw(f,h[d],this.poses[d],this.f[1-d],h[1-d],this.poses[1-d]);if(_){let m=this.resolve(d,_);m&&u.push(m)}else g.age>g.duration*.715&&!g.spent&&this.resolve(d,"miss");g.age>g.duration&&(f.swing=null)}if(u.length&&this.phase==="fight"){let d=u.filter(f=>f.stopped);d.length===2?this.finish(-1,"technicalDraw"):d.length?this.finish(1-d[0].index,"TKO"):this.startCount(u)}this.tied=l>0&&(!this.look.manual||t.forward>.1)&&t.forward+i.forward>.18&&!t.swing&&!i.swing?this.tied+e:0,this.phase==="fight"&&this.tied>.86&&this.change("break"),this.remaining=Math.max(0,this.remaining-e),this.remaining<1e-8&&!["count","end"].includes(this.phase)&&this.endRound()}animate(e){let[t,i,s]=this.f;if(t.lead=this.input.lead||t.lead,this.phase==="fight"||this.phase==="intro")for(let u of[0,1]){let d=this.input.arms[u],f=t.arms[u];if(!d||!f)t.arms[u]=d?{...d}:null;else{let g=Ke((d.speed||0)-.8,0,5)*15;for(let _ of["x","up","depth"]){let m=d[_]-f[_];f[_]+=m*(1-Math.exp(-((Math.abs(m)>.067?108:49)+g)*e))}f.reach=d.reach??1}}else for(let u of[t,i]){let d=this.phase==="count"&&this.downs?.length===1&&u.index!==this.down;u.run*=Math.exp(-e*14),u.arms=[],u.guard*=1-e*7,u.hurt*=1-e*6,d||(u.walk=0,u.velocity.set(0,0,0),u.retreat*=1-e*8,u.gaze*=1-e*7);for(let f of["sway","turn","duck","feint","pull","tilt","nod"])u[f]*=1-e*7}let r=Bx(this.phase,this.elapsed,this.result),o=i.pos.clone().sub(t.pos).normalize(),a=lt(o.z,0,-o.x),c=i.pos.clone().lerp(t.pos,.5);if(this.phase==="fight"){let u=t.pos.distanceTo(i.pos)*.5,d=v=>Ts(c.clone().addScaledVector(a,v*2.35),4.04).sub(c).dot(a)*v,f=this.refSide;if(d(f)<1.51&&d(-f)>1.77&&!this.around){let v=x=>c.clone().addScaledVector(o,x*(u+1.23)).length();this.around=v(1)<v(-1)?1:-1}let g=c.clone().addScaledVector(a,f*2.15);this.around&&(g=c.clone().addScaledVector(o,this.around*(u+1.45)),s.pos.clone().sub(c).dot(o)*this.around>u+.84&&(this.around=0,this.refSide*=-1)),s.pos.lerp(Ts(g,4.06),1-Math.exp(-e*2.5));let _=Ke(s.pos.clone().sub(c).dot(o),-u,u),m=c.clone().addScaledVector(o,_),p=s.pos.clone().sub(m);p.length()<1.16&&(p.length()<.05&&p.copy(a).multiplyScalar(f),s.pos.copy(m).addScaledVector(p.normalize(),1.16),Ts(s.pos,4.17),s.pos.distanceTo(m)<.89&&(this.refSide=-f,this.around=0,s.pos.copy(Ts(c.clone().addScaledVector(a,-f*1.64)))))}else{this.around=0,this.refSide=1;let u=Ts(c.clone().addScaledVector(a,.58+r.step*1.34),4.05);s.pos.lerp(u,1-Math.exp(-e*4.6))}let l=(this.phase==="count"?this.f[this.down].pos:c).clone().sub(s.pos);s.yaw=Math.atan2(l.x,l.z);let h=this.poses;if(this.poses=this.f.map((u,d)=>vp(u,this.time,e,d===2?r:{victory:this.result?.winner===d?Ke(this.elapsed-1):0})),this.phase==="fight"||this.phase==="count")for(let u=0;u<2;u++)for(let d=0;d<2;d++)h[u].boots[d].y>.082&&this.poses[u].boots[d].y<=.082&&this.emit("step")}step(e){if(this.elapsed+=e,this.time+=e,this.phase==="fight")return this.remaining<=0?this.endRound():this.fight(Math.min(e,this.remaining));let t=this.elapsed;if(this.phase==="intro"&&t>=this.config.intro)this.change("fight"),this.emit("bell");else if(this.phase==="warning"&&t>=2.4)this.change("fight");else if(this.phase==="break"){let[i,s]=this.f,r=i.pos.clone().sub(s.pos);this.remaining=Math.max(0,this.remaining-e),r.length()<1.32&&(r.normalize(),Ts(i.pos.addScaledVector(r,.67*e)),Ts(s.pos.addScaledVector(r,-.67*e))),this.remaining<1e-8?this.endRound():t>=1.4&&this.change("fight")}else if(this.phase==="count"){this.remaining=Math.max(0,this.remaining-e);let i=this.downs??[{index:this.down,rise:this.rise}];if(i.length===1&&this.neutral){let r=Gx(this.f[1-this.down],this.f[this.down],this.neutral,e,t);this.inCorner&&r>.25&&(this.elapsed-=e),r<.12&&(this.inCorner=!0)}let s=this.elapsed;s===t&&Math.floor(t)>Math.floor(t-e)&&this.emit("number",Math.floor(t));for(let{index:r,rise:o}of i){let a=Ke(s*1.96),c=Ke(o-s);this.f[r].fall=a*a*(3-2*a)*c*c*(3-2*c)}if(s>=10){let r=i.filter(o=>o.rise>=10);r.length===2?this.finish(-1,"technicalDraw"):r.length&&this.finish(1-r[0].index,"KO")}else if(s>=Math.max(8,this.rise)){for(let{index:r}of i){let o=this.f[r];o.fall=0,o.hurt=0,o.stress=0}this.remaining<1e-8?this.endRound():this.change("fight")}}else if(this.phase==="rest"){for(let i of this.f.slice(0,2))i.stress=0,i.wear=Math.max(0,i.wear-e*.069),i.pos.lerp(lt(0,0,(i.index?-1:1)*(this.config.rest-t>4?2.8:.563)),1-Math.exp(-e*1.45)),i.yaw=i.index?0:Math.PI;t>=this.config.rest&&(this.round++,this.remaining=this.config.seconds,this.stats=Sp(),this.change("intro"))}this.animate(e)}tick(e){if(!this.paused)for(let t=e;t>1e-9;t-=1/120)this.step(Math.min(t,1/120))}};function Kx(n){let e=new $a(1,0),t=new ln({depthWrite:!1,transparent:!0,opacity:.81}),i=new Ii(e,t,162);i.instanceMatrix.setUsage(Or);let s=new At,r=new Ue(6624794),o=new Ue(14478079);return i.setColorAt(0,o),i.count=0,i.frustumCulled=!1,i.renderOrder=5,n.add(i),(a,c)=>{let l=0;for(let h of a.contacts||[]){let u=a.time-h.t;if(!(!h.cut&&u>.85))for(let d=0;d<(c?9:4);d++){let f=h.cut&&d<3;if(!f&&u>.32)continue;let g=Hx(h,d,a.time,s.position),{x:_,z:m}=s.position;if(Math.max(Math.abs(_),Math.abs(m),(Math.abs(_)+Math.abs(m))*.707107)>4.5)continue;let p=(f?.006:.0036)*(1+.27*Math.sin(24*h.t+21*d));if(g){if(!f)continue;s.scale.set(p*2.73,.001,p*1.84),s.rotation.set(0,d*3.64+h.t,0)}else s.scale.set(p,p*1.74,p),s.rotation.set(h.yaw,0,h.side*1.38/(1+u*6));s.updateMatrix(),i.setMatrixAt(l,s.matrix),i.setColorAt(l++,f?r:o)}}i.count=l,i.visible=l>0,l&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}}function Zx(n,e,t){let i;e.traverse(v=>{v.isMesh&&(i=v.geometry)});let s;if(t){let v=[],x=[],y=[];for(let C=0;C<16;C++){let T=C*Math.PI/8,I=v.length/3;for(let S of[-.4,.95])for(let M of[-1,1]){let R=M*Math.tan(Math.PI/16);v.push(13*(Math.sin(T)+R*Math.cos(T)),1.55+S*13,13*(Math.cos(T)-R*Math.sin(T))),x.push((C+(1-M)/2)/16,S<0?1:0)}y.push(I,I+1,I+2,I+1,I+3,I+2)}let A=new sn;A.setAttribute("position",new Vt(v,3)),A.setAttribute("uv",new Vt(x,2)),A.setIndex(y),s=new Ht(A,new ln({map:t,side:un})),s.renderOrder=4,n.add(s)}let r={value:0},o={value:0},a=new Zt({uniforms:{clock:r,reaction:o},vertexColors:!0,side:un,vertexShader:`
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
     // Blender flips V on GLB export. Zero keeps feet, trousers and
     // chair contacts fixed. Positive fractions follow waist, chest and head.
     float key=1.-uv.y;
     float level=abs(key);
     float weight=min(1.,level*10.);
     float seed=fract(phase*5.23815);
     float v=2.*seed-1.;
     float cheer=reaction*smoothstep(.06,.84,seed);
     float wave=sin(clock*(1.24+uv.x)+phase);
     float head=step(.125,level)*(1.-step(.16,level));
     vec3 shift=vec3(.029*wave,.055*v+.012*wave+cheer*(.103+.036*wave),.037*v-.044*cheer)*weight;
     if(head>.5){
       float nod=sin(clock*(2.13+seed)+phase*3.);
       shift+=vec3(.009*wave,.012*nod,-.013*nod);
     }else if(level>.5){
       // Raised fists change cadence after a hit. The off hand lags.
       float pump=sin(phase*3.+sign(key)*.54+clock*(4.+2.*uv.x));
       shift+=vec3(sign(key)*(.065*pump-.078*seed),-.052*(1.-pump),.107*pump);
     }else if(level>.2&&level<.3){
       float clap=sin(phase+clock*(9.+4.*uv.x));
       shift+=vec3(sign(key)*(.024-.048*clap),.012*clap,.022*clap);
     }
     pt+=mat3(instanceMatrix)*shift;
     // Warm skin in narrow pools of overhead light. Only clothing
     // swaps colours between bays. Shadows retain the arena tint.
     if(level<.12&&shade.r<shade.b)shade=mix(shade,shade.bgr,.78*step(.52,seed));
     float hotspot=pool*pool;hotspot*=hotspot;
     vec3 keyLight=mix(vec3(.48,.58,.78),vec3(.97,.86,.79),hotspot);
     shade*=keyLight*(.47+.21*pool+.15*v+cheer*.20);
     shade+=rim*(.005+.028*hotspot);
   }else if(color.r<.72) shade*=vec3(.52,.63,.77);
   float haze=smoothstep(6.,20.,length(pt.xz));
   radiance=mix(shade,vec3(.048,.064,.105),haze*.38);
   vec4 p=viewMatrix*vec4(pt,1.);
   gl_Position=projectionMatrix*p;
 }`,fragmentShader:`varying vec3 radiance;
 void main(){gl_FragColor=vec4(radiance,1.);}`}),c=new Ii(i,a,16);c.frustumCulled=!1,c.instanceMatrix.setUsage(Or),c.renderOrder=4,n.add(c);let l=[],h=[],u=[];function d(v,x,y,A,C,T){let I=new L(x,y,A).applyMatrix4(v);h.push(I.x,I.y,I.z),u.push(C,T)}for(let v=0;v<16;v++){let x=new Ne().makeRotationY(v*Math.PI/8);27045>>v&1&&x.scale(new L(-1,1,1)),l.push({rotation:x,bounds:new En(new L(-4.25,-1.2,4.3),new L(4.25,10,21)).applyMatrix4(x)});for(let y of[-.27,-.09,.09,.27])d(x,y,2.7,13.8,1.25,0);for(let[y,A]of[[5.4,6.05],[11.9,6.8],[19.9,8.82]])for(let C=0;C<3;C++)for(let T of[-1,1])d(x,T*(.31+C*.239),A-.21,y-.24,2.15,0);for(let y=0;y<19;y++)d(x,Math.sin(y*184+v)*1.43,.75+y%6*.38,8.25+y%6*.83,.55,1+v*19+y)}let f=new sn;f.setAttribute("position",new Vt(h,3)),f.setAttribute("style",new Vt(u,2));let g={value:1},_=new Rr(f,new Zt({transparent:!0,blending:oc,depthWrite:!1,uniforms:{clock:r,reaction:o,unit:g},vertexShader:`attribute vec2 style;uniform float unit,clock,reaction; varying float intensity;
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
   }`}));n.add(_);let m=new $s,p=new Ne;return(v,x,y,A)=>{if(s&&(s.visible=!A,c.visible=!!A,_.visible=!!A,!A))return;let C=v.phase==="count"||v.phase==="end"?1:Math.max(v.f[0].hurt,v.f[1].hurt);o.value+=(C-o.value)*(1-Math.exp(-v.delta*(C>o.value?6:1.7))),r.value=v.time,g.value=y*x.projectionMatrix.elements[5]*.5,_.visible=!!A,x.updateMatrixWorld(),m.setFromProjectionMatrix(p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let T=0;for(let{rotation:I,bounds:S}of l)m.intersectsBox(S)&&c.setMatrixAt(T++,I);c.count=T,c.instanceMatrix.needsUpdate=!0}}function Jx(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new sn,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=jx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=jx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function jx(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Cp(n,e){if(e===Kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Jo||e===fc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Jo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var cu=class extends Zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fp(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new jp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ny){try{o[je.KHR_BINARY_GLTF]=new Jp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new Up;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new $p(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new Qp;break;case je.KHR_MESH_QUANTIZATION:o[u]=new em;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Vw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dp=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ic(h),l.distance=u;break;case"spot":l=new nc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),As(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Up=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Np=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}},Op=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},kp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Bp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},zp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Vp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},Hp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}},Wp=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xp=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},qp=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yp=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kp=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zp=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},jp=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==pi.TRIANGLES&&l.mode!==pi.TRIANGLE_STRIP&&l.mode!==pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ne,m=new L,p=new An,v=new L(1,1,1),x=new Ii(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(let y in c)if(y==="_COLOR_0"){let A=c[y];x.instanceColor=new Js(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);At.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ny="glTF",gc=12,$x={JSON:1313821514,BIN:5130562},Jp=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ny)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-gc,r=new DataView(e,gc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===$x.JSON){let l=new Uint8Array(e,gc+o,a);this.content=i.decode(l)}else if(c===$x.BIN){let l=gc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$p=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=nm[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=nm[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=na[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,cn,d)})})}},Qp=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},em=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},lu=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+u;for(let y=0;y!==a;y++){let A=o[_+y+a],C=o[_+y+c]*h,T=o[g+y+a],I=o[g+y]*h;r[y]=v*A+x*C+m*T+p*I}return r}},Hw=new An,tm=class extends lu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Hw.fromArray(r).normalize().toArray(r),r}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qx={9728:an,9729:Tn,9984:_h,9985:Ko,9986:Nr,9987:Pi},ey={33071:Hi,33648:Fo,10497:Wi},Ip={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gw={CUBICSPLINE:void 0,LINEAR:wr,STEP:Sr},Pp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ww(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ir({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),n.DefaultMaterial}function Wr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function As(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xw(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function qw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yw(n){let e,t=n.extensions&&n.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lp(t.attributes):e=n.indices+":"+Lp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Lp(n.targets[i]);return e}function Lp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function im(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Zw=new Ne,sm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Pr(this.options.manager):this.textureLoader=new rc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Wr(r,a,s),As(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ip[s.type],a=na[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ip[s.type],l=na[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(_=new l(a,p*f,s.count*f/h),x=new Vo(_,f/h),t.cache.add(v,x)),m=new Ho(x,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),m=new Lt(_,c,g);if(s.sparse!==void 0){let p=Ip.SCALAR,v=na[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new v(o[1],x,s.sparse.count*p),C=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,I=A.length;T<I;T++){let S=A[T];if(m.setX(S,C[T*c]),c>=2&&m.setY(S,C[T*c+1]),c>=3&&m.setZ(S,C[T*c+2]),c>=4&&m.setW(S,C[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Qx[d.magFilter]||Tn,h.minFilter=Qx[d.minFilter]||Pi,h.wrapS=ey[d.wrapS]||Wi,h.wrapT=ey[d.wrapT]||Wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==an&&h.minFilter!==Tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new nn(_);m.needsUpdate=!0,d(m)}),t.load(Ms.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),As(u,o),u.userData.mimeType=o.mimeType||Kw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Xo,Fn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Wo,Fn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ir}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],cn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let h=r.alphaMode||Pp.OPAQUE;if(h===Pp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ln&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ln){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],cn)}return r.emissiveTexture!==void 0&&o!==ln&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),As(u,r),t.associations.set(u,{materials:e}),r.extensions&&Wr(s,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ty(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Yw(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=ty(new sn,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Ww(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,v=l[f];if(m.mode===pi.TRIANGLES||m.mode===pi.TRIANGLE_STRIP||m.mode===pi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new qa(_,v):new Ht(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===pi.TRIANGLE_STRIP?p.geometry=Cp(p.geometry,fc):m.mode===pi.TRIANGLE_FAN&&(p.geometry=Cp(p.geometry,Jo));else if(m.mode===pi.LINES)p=new Za(_,v);else if(m.mode===pi.LINE_STRIP)p=new Er(_,v);else if(m.mode===pi.LINE_LOOP)p=new ja(_,v);else if(m.mode===pi.POINTS)p=new Rr(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&qw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),As(p,r),m.extensions&&Wr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Wr(s,u[0],r),u[0];let d=new Ei;r.extensions&&Wr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Kt(kr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Lr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),As(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ka(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let y=d[v],A=f[v],C=g[v],T=_[v],I=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let S=i._createAnimationTracks(y,A,C,T,I);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new ec(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Go:l.length>1?h=new Ei:l.length===1?h=l[0]:h=new At,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),As(h,r),r.extensions&&Wr(i,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ei;i.name&&(r.name=s.createUniqueName(i.name)),As(r,i),i.extensions&&Wr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Fn||d instanceof nn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];tr[r.path]===tr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(tr[r.path]){case tr.weights:l=qi;break;case tr.rotation:l=Yi;break;case tr.position:case tr.scale:l=Ki;break;default:switch(i.itemSize){case 1:l=qi;break;case 2:case 3:default:l=Ki;break}break}let h=s.interpolation!==void 0?Gw[s.interpolation]:wr,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+tr[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=im(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Yi?tm:lu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jw(n,e,t){let i=e.attributes,s=new En;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=im(na[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=im(na[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function ty(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=nm[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return tt.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),As(n,e),jw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Xw(n,e.targets,t):n})}function Jw(n,e,t){let{color:i,name:s}=n.material,r=n.geometry,o=s==="Hair"?t:i,{color:a,position:c}=r.attributes,l=s.endsWith("Glove")?2:s.endsWith("Skin")||s.endsWith("Lip")?1:s.endsWith("Top")?3:s.endsWith("Trunks")?4:s==="Hair"?1:s.endsWith("Belt")||s==="Piping"?6:s==="Boot"||s==="Ink"?7:s==="Eye"||s==="Iris"||s==="Pupil"||s==="Pin"?8:0,h=new Float32Array(c.count*4);for(let u=0;u<c.count;u++){let d=Math.abs(c.getX(u)),f=c.getY(u),g=c.getZ(u),_=a?.getX(u)??1,m=1,p=1,v=1;if(l===1){let x=(y,A,C,T)=>Math.exp(-(((d-y)/C)**2+((f-A)/T)**2));if(f>1.545&&g>.04){let y=x(.032,1.739,.027,.014),A=x(.05,1.708,.025,.022),C=x(.044,1.642,.07,.033);m+=.19*A-.14*C,v-=.1*A,p-=.09*A;let T=1-(e?.11:.25)*C-.28*y;m*=T,v*=T,p*=T}if(f>1.6&&g<.076){let y=1-.6*kr.smoothstep(f+(.074-g)*.4,1.68,1.79);m*=y,v*=y,p*=y}}if(!e&&(l===3||l===4)){let x=1+Math.sin(f*131+d*13)*.048+Math.sin(g*100-f*48)*.03;m*=x,v*=x,p*=x}h.set([m*o.r*_,v*o.g*_,p*o.b*_,l],4*u)}return r.deleteAttribute("color"),r.setAttribute("finish",new Lt(h,4)),r}var $w=`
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
}`,Qw=`
uniform sampler2D grain;
uniform float detail,sweat,fill,eyes,bearded,flinch;
uniform vec4 marks;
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
  bool official=fill<.9;
  bool south=!official&&bearded<.5;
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
    if(official)border+=.029*side+.008*temple-.032*(1.-side);
    if(south)border+=.016*(1.-side)+.009*sin(rest.x*33.)*side;
    if(bearded>.9)border+=.035*(1.-side);
    scalp=smoothstep(border-.014,border+soft,rest.y)*(1.-ear);
    // Stubble softens at the cheek line and stops at the lips.
    float jaw=1.-smoothstep(1.635,1.658+.7*x,rest.y);
    float lip=1.-smoothstep(.021,.031,length(vec2(x,(rest.y-1.658)*2.6)));
    float moustache=(1.-smoothstep(.002,.009,abs(rest.y-1.67+.22*x)))*(1.-smoothstep(.015,.037,x));
    whiskers=(1.-lip)*max(moustache,jaw)*smoothstep(.038,.106,rest.z)*smoothstep(1.57,1.616,rest.y);
    if(south){
      float edge=1.686+.46*x-.024*smoothstep(.0,.026,x);
      float shortBeard=(1.-smoothstep(edge-.016,edge+.014,rest.y))*smoothstep(.04,.075,rest.z);
      whiskers=max(whiskers,shortBeard*(1.-lip)*smoothstep(1.603,1.642,rest.y));
    }else if(official){
      whiskers=.89*moustache*smoothstep(.103,.14,rest.z);
      float folds=abs(sin(256.*rest.y+32.*x));
      base*=1.-.16*(1.-smoothstep(.0,.22,folds))*smoothstep(1.764,1.797,rest.y)*side;
    }else whiskers*=1.-smoothstep(.018,.047,x);
    float orbit=1.-smoothstep(.008,.029,length(vec2(x-.035,(rest.y-1.73)*1.45)));
    float cheekbone=1.-smoothstep(.008,.032,length(vec2(x-.053,(rest.y-1.706)*1.3)));
    base*=1.-.29*orbit-.13*cheekbone;
    float damage=(rest.x>0.?marks.x:marks.y)*smoothstep(.063,.117,rest.z);
    base=mix(base,base*vec3(.74,.32,.41),damage*(cheekbone+.47*orbit));
    if(damage>.48){
      // A short, irregular abrasion and a small trace below the brow.
      float nick=rest.y-1.746+.30*(x-.052)+.00075*sin(x*612.);
      float trace=abs(x-.056+.093*nick+.0005*sin(385.*nick));
      float edge=(1.-smoothstep(.001,.0026,abs(nick)))*(1.-smoothstep(.007,.013,abs(x-.053)));
      float drip=(1.-smoothstep(.00025,.0016,trace))*smoothstep(-.034*damage,-.012*damage,nick)*step(nick,.0);
      base=mix(base,vec3(.175,.009,.008),max(edge,.76*drip)*(.39+.55*damage));
    }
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
        float pull=sin(rest.y*81.+abs(rest.x)*44.+fold.r*2.);
        float folds=1.-smoothstep(.02,.11,abs(rest.y-1.14));
        float seam=1.-smoothstep(.0015,.005,abs(abs(rest.x)-.143+.2*(rest.y-1.29)));
        base*=1.+.088*pull*folds-.21*seam;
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
    // An original compass rose in bind space on the right shoulder blade.
    if(south&&rest.z<-.014&&rest.y>1.29&&rest.y<1.548){
      vec2 u=(rest.xy-vec2(-.092,1.414))*11.8;
      float r=length(u), a=atan(u.y,u.x);
      float ring=1.-smoothstep(.012,.04,min(abs(r-.79),abs(r-.68)));
      float dial=smoothstep(.54,.75,cos(32.*a))*smoothstep(.52,.62,r)*(1.-smoothstep(.72,.76,r));
      vec2 q=abs(u);
      float blade=max(q.x,q.y)+min(q.x,q.y)*4.;
      float rose=1.-smoothstep(.97,1.035,blade);
      float ray=min(abs(q.x-q.y)*5.+r,4.);
      float cross=1.-smoothstep(.64,.705,ray);
      float ink=max(max(dial,ring),max(.82*cross,rose*(.6+.4*step(0.,sin(4.*a)))));
      base=mix(base,base*vec3(.064,.119,.16),ink*.91);
    }
    if(bearded>.9&&rest.x>.28&&rest.x<.437){
      // Twin angular bands wrap around the upper arm, attached in bind space.
      float u=atan(rest.z-.015,rest.y-1.475);
      float zig=abs(fract(u*1.90986)-.5);
      float h=abs(rest.x-.358+.009*sin(2.*u));
      float ink=1.-smoothstep(.002,.004,min(abs(h-.038),abs(h-.047)));
      ink=max(ink,(1.-smoothstep(.002,.005,abs(h-.049*zig-.004))));
      base*=1.-.81*ink;
    }
    wrap=.154;rough=.52-.19*sweat;shine=.078+.143*sweat+.57*fleck;
    fuzz=.085;glint=vec3(1.,.91,.82);
    vec3 hair=south?vec3(.02,.011,.006):vec3(.009,.006,.004);
    if(official)hair=mix(vec3(.029,.023,.021),vec3(.177,.16,.146),smoothstep(.042,.091,abs(rest.x)));
    base=mix(base,hair*(1.+grainHeight*2.8),scalp);
    whiskers=sat(whiskers*((south?1.:.68)+grainHeight*2.5));
    base=mix(base,south?vec3(.047,.023,.013):vec3(.012,.006,.004),whiskers);
    shine*=1.-whiskers*.78;
    wrap*=1.-scalp;shine*=1.-.91*scalp;fuzz*=1.-.82*scalp;rough+=.32*scalp;
  }else if(id>1.5&&id<2.5){
    rough=.27+grainHeight*.21;shine=.365+.54*grainHeight;fuzz=.042;
    float transfer=rest.x>0.?marks.z:marks.w;
    if(transfer>0.&&abs(rest.x)>.923){
      vec2 hand=vec2(1.003-abs(rest.x),rest.y-1.497);
      float smear=length(vec2(hand.x-.017,hand.y*.49))+.007*sin(rest.z*202.)+.048*grainHeight;
      float dab=length(hand-vec2(.042,.016));
      float coverage=1.-smoothstep(.009,.017,min(smear,dab*1.8));
      base=mix(base,vec3(.139,.006,.008),coverage*min(.94,transfer+.29));
      shine+=.08*coverage;
    }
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
  else if(id>7.5){
    float y=rest.y-(south?1.733:official?1.727:1.735);
    float blink=smoothstep(.57,.98,flinch);
    float lid=smoothstep(.002-.005*blink,.006-.004*blink,abs(y+.001));
    vec3 skin=south?vec3(.43,.213,.135):official?vec3(.29,.137,.074):vec3(.18,.068,.036);
    base=mix(base*.86,skin,lid*blink);
    shine=.115*(1.-lid);rough=.225;
  }
  // Warm overhead key, cool edge light, muted canvas bounce.
  vec3 key=mat3(viewMatrix)*vec3(-.482,.73,.485);
  vec3 back=mat3(viewMatrix)*vec3(.533,.538,-.653);
  vec3 top=mat3(viewMatrix)*vec3(.14,.98,-.14);
  vec3 warm=vec3(1.0,.848,.702),cool=vec3(.58,.774,1.);
  float kd=sat((dot(n,key)+wrap)/(1.+wrap));
  float bd=sat(dot(n,back));
  float f=1.-sat(dot(n,v));f*=f;
  float sky=sat(dot(n,top));
  vec3 direct=warm*kd*1.16+cool*bd*1.19+vec3(.22,.21,.19)*sky;
  vec3 bounce=vec3(.137,.155,.184)*(.78+.22*dot(n,top))*fill;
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
  if(detail>.5&&shine>.06){
    // Rectangular overhead softboxes. Roughness widens the penumbra.
    vec3 env=refl*mat3(viewMatrix);
    vec2 box=abs(vec2(abs(env.x)-.46,env.z+.185)) - vec2(.215,.056);
    float fixture=(1.-smoothstep(.0,.026+rough*.36,max(box.x,box.y)))*smoothstep(.5,.82,env.y);
    light+=cool*fixture*shine*(.27+.52*f)*(1.-rough);
  }
  light+=ringside*f*f*sat(.18+n.y)*(.23+shine*.6);
  light+=warm*wrap*.086*f*(1.-kd);
  light+=vec3(.41,.50,.6)*sat(.17+n.y)*f*f*.17;
  gl_FragColor=vec4(finishLight(light),1.);
}`;function iy(n,e,t){let i=[],s,r=!1,o;n.traverse(m=>{m.isSkinnedMesh&&m.material.name.endsWith("Skin")&&(o=m.material.color)}),n.traverse(m=>{m.isSkinnedMesh&&(r||=m.material.name==="NorthSkin",s??=m.skeleton,i.push(Jw(m,t,o)))});let a=Jx(i);if(!a||s.bones.length!==19)throw Error("Unexpected fighter rig");let c=s.bones.map(()=>new Ne),l=s.bones.map((m,p)=>({name:m.name,parent:s.bones.indexOf(m.parent),origin:new L().setFromMatrixPosition(s.boneInverses[p].clone().invert())})),h={grain:{value:e},joints:{value:c},handA:{value:new L},handB:{value:new L},marks:{value:new it(0,0,0,0)},flinch:{value:0},bearded:{value:t?0:r?1:.15},eyes:{value:0},detail:{value:1},sweat:{value:.46},fill:{value:t?.86:1}},u=new Zt({uniforms:h,vertexShader:$w,fragmentShader:Qw}),d=new Ht(a,u);d.frustumCulled=!1;let f=new L,g=new L;function _(m,p,v,x=!1){h.marks.value.set(p.cheeks?.[0]||0,p.cheeks?.[1]||0,p.stains?.[0]||0,p.stains?.[1]||0),h.flinch.value=p.hurt*(1-p.fold),h.eyes.value=+x,h.detail.value=v,h.sweat.value=t?.18:Math.min(.85,.46+p.wear*.015),h.handA.value.copy(m.gloves[0]),h.handB.value.copy(m.gloves[1]);for(let y=0;y<l.length;y++){let{name:A,parent:C,origin:T}=l[y],I=m.bones[A];C<0?f.copy(m.hip):f.copy(T).applyMatrix4(c[C]),g.copy(T).applyQuaternion(I),c[y].makeRotationFromQuaternion(I).setPosition(f.sub(g))}}return{mesh:d,apply:_}}var eT=`
varying vec2 tex;
varying vec3 world;
void main(){
 tex=uv;
 world=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,tT=`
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
 // Diffuse, broken reflections along the two overhead strip lights.
 vec3 reflected=reflect(-ray,n);
 vec2 slot=abs(vec2(abs(reflected.x)-.48,abs(reflected.z)-.46));
 float gloss=1.-smoothstep(.0,.3*spread,max(slot.x-.24,slot.y-.053));
 sheen+=gloss*max(0.,reflected.y)*(.57+.32*fabric)*detail;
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
}`;function nT(){let n=new Cr(1,1),e=new Zt({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st; varying float density;
   void main(){
     st=uv*2.-1.;
     density=instanceMatrix[2].y;
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec2 st; varying float density;
   void main(){
     float f=max(0.,1.-dot(st,st));
     gl_FragColor=vec4(.008,.009,.012,density*f*f*f);
   }`}),t=new Ii(n,e,24);t.frustumCulled=!1,t.instanceMatrix.setUsage(Or);let i=new Ne,s=0;function r(a,c,l,h,u,d){let f=Math.cos(u),g=Math.sin(u);i.set(l*f,-h*g,0,a,0,0,d,.002,-l*g,-h*f,0,c,0,0,0,1),t.setMatrixAt(s++,i)}function o(a){s=0;for(let[c,l]of a.poses.entries()){let h=a.f[c].yaw;for(let u of l.boots){let d=u.x+.056*Math.sin(h),f=u.z+.056*Math.cos(h);r(d,f,.33,.65,h,u.y>.101?.44:.96),r(d+.05,f+.038,.58,.92,h,.48)}r(l.hip.x+.09,l.hip.z+.11,1.08,1.67,h,.44),r(l.body.x+.28,l.body.z+.37,1.43,1.79,h,.39),r(l.head.x+.39,l.head.z+.46,1.19,1.25,h,.22),r(l.hip.x-.31,l.hip.z-.22,1.64,1.36,h,.26)}t.instanceMatrix.needsUpdate=!0}return{mesh:t,update:o}}function sy(n,e,t){let i=new Zt({vertexShader:eT,fragmentShader:tT,side:un,uniforms:{grain:{value:t.Grain},cloth:{value:t.Cloth},detail:{value:1}}}),s=nT();return n.add(s.mesh,e),e.traverse(r=>{if(!r.isMesh)return;let o=r.material,a=o.name;a==="Canvas"?r.material=i:a==="Fence"?r.material=new ln({map:t.Wire,color:6714495,alphaTest:.32,side:hn}):r.material=new Zt({uniforms:{tint:{value:o.color},grain:{value:t.Grain}},vertexShader:"varying float depth;varying vec3 n;varying vec2 t;void main(){depth=-(modelViewMatrix*vec4(position,1.)).z;n=normalMatrix*normal;t=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 tint;uniform sampler2D grain;varying float depth;varying vec3 n;varying vec2 t;
       void main(){
         if(depth<.58)discard;
         float fold=texture2D(grain,t*2.).g-.5;
         float key=max(dot(normalize(n+vec3(.08*fold,.21*fold,0.)),vec3(-.46,.84,.29)),.0);
         float stitch=step(.55,fract(t.y*67.))*(1.-smoothstep(.004,.009,abs(fract(t.x*2.)-.5)));
         vec3 c=sqrt(tint)*(.28+.74*key+.47*fold)+.12*stitch+vec3(.18,.21,.23)*pow(key,12.);
         gl_FragColor=vec4(c,1.);
       }`})}),(r,o)=>{s.update(r),i.uniforms.detail.value=o}}async function ry(n){let e=new tu({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",stencil:!1}),t=new Kt(49,1,.026,64),i=new Xa,s=new cu,r=new Pr,o={},[a]=await Promise.all([Promise.all(["South","North","Official","Cage","Bay"].map(async x=>(await s.loadAsync("./art/"+x+".glb?v=86de0ce343f3")).scene)),Promise.all(["Wire","Cloth","Grain","Terrace"].map(async x=>{let y=await r.loadAsync("./art/"+x+(x==="Wire"?".png":".webp")+"?v=86de0ce343f3");y.flipY=!1,y.wrapS=y.wrapT=Wi,(x==="Wire"||x==="Terrace")&&(y.colorSpace=zt),y.anisotropy=x==="Grain"?1:Math.min(4,e.capabilities.getMaxAnisotropy()),x==="Wire"&&y.repeat.set(1.22,1.22),o[x]=y}))]),c=Zx(i,a[4],o.Terrace),l=sy(i,a[3],o),h=Kx(i),u=a.slice(0,3).map((x,y)=>iy(x,o.Grain,y===2));u.forEach(x=>i.add(x.mesh));let d=lt(),f=lt(),g,_=0,m=1,p=new su;e.extensions.has("KHR_parallel_shader_compile")?await e.compileAsync(i,t):e.compile(i,t);function v(x){let y=performance.now(),A=innerWidth/innerHeight;_&&x.delta>0&&p.frame((y-_)*.001),_=y;let C=p.size(innerWidth,innerHeight,devicePixelRatio),T=p.detail,I=Math.max(1,Math.round(innerHeight*C)),S=Math.max(1,Math.round(innerWidth*C));if((n.width!==S||n.height!==I)&&e.setSize(S,I,!1),t.aspect=A,T!==m){for(let z of[o.Cloth,o.Wire])z.anisotropy=T?Math.min(4,e.capabilities.getMaxAnisotropy()):1,z.needsUpdate=!0;m=T}let M=Mp(x,A);l(x,T),h(x,T);for(let z=0;z<3;z++)u[z].apply(x.poses[z],x.f[z],T,z===0&&M.shot==="eyes");let G=!g||g!==M.shot||M.shot==="eyes"?1:1-Math.exp(-Math.min(.18,x.delta)*(g==="ref"?9:29));g=M.shot,f.lerp(M.eye,G),d.lerp(M.at,G),t.position.copy(f),t.lookAt(d),g==="eyes"&&t.rotateZ(.055*x.f[0].sway+.057*x.f[0].tilt),t.fov+=(M.fov-t.fov)*G,t.updateProjectionMatrix();let k=x.f[2].pos;u[2].mesh.visible=x.phase!=="fight"||!x.f.slice(0,2).some(z=>{let $=z.pos.clone().setY(1.4).sub(f),W=kr.clamp(k.clone().setY(1.4).sub(f).dot($)/$.lengthSq(),0,1),Q=$.multiplyScalar(W).add(f);return Q.y<2.05&&Math.hypot(Q.x-k.x,Q.z-k.z)<.54}),c(x,t,I,T&&C>=.77),e.render(i,t)}return v.reduce=()=>p.reduce(),v}function oy(n){if(!n)return Object.assign(()=>{},{active(){}});let{sampleRate:e}=n,t=n.createGain(),i=n.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=8,i.ratio.value=5,i.attack.value=.003,i.release.value=.17,t.gain.value=0,t.connect(i).connect(n.destination);let s=n.createConvolver(),r=n.createGain(),o=n.createBuffer(2,Math.floor(e*.86),e);for(let T=0;T<2;T++){let I=o.getChannelData(T),S=0;for(let M=Math.floor(.03*e);M<I.length;M++)S=.68*S+.32*(Math.random()*2-1),I[M]=S*Math.exp(-M*7.4/e);for(let M of[.036,.057,.097,.116])I[Math.floor(e*(M+T*.0027))]+=.7}s.buffer=o,s.connect(r).connect(t),r.gain.value=.23;let a=n.createBuffer(1,Math.floor(e*.93),e),c=a.getChannelData(0);for(let T=0;T<c.length;T++)c[T]=Math.random()*2-1;let l=!1,h,u,d=-10,f=!1,g=n.createGain();g.connect(t),g.gain.value=.068;async function _(T){let I=await fetch("./audio/"+T+".mp3");if(!I.ok)throw Error(T);return n.decodeAudioData(await I.arrayBuffer())}function m(){if(!l||!h||f)return;let T=n.createBufferSource();T.buffer=h,T.loop=!0,T.connect(g),T.start(),h=null}_("stands").then(T=>{h=T,m()}).catch(()=>{}),_("roar").then(T=>u=T).catch(()=>{});function p(T){let I=n.currentTime;if(!u||!l||I-d<(T>.52?.32:1.6))return;d=I;let S=n.createBufferSource(),M=n.createGain();S.buffer=u,S.playbackRate.value=.93+Math.random()*.16,M.gain.value=T,S.connect(M).connect(t),S.start(I+.1)}function v(T,I,S,M,R,G){let k=n.createGain(),z=n.createStereoPanner();k.gain.setValueAtTime(1e-5,R),k.gain.linearRampToValueAtTime(I,R+S),k.gain.exponentialRampToValueAtTime(1e-5,R+M),z.pan.value=G,T.connect(k).connect(z),z.connect(t),z.connect(s)}function x(T,I,S,M=.002,R=.58,G=0,k=0){let z=n.currentTime+k,$=n.createBufferSource(),W=n.createBiquadFilter();W.type="bandpass",W.Q.value=.86,W.frequency.setValueAtTime(T,z),W.frequency.exponentialRampToValueAtTime(T*R,z+S),$.buffer=a,$.connect(W),v(W,I,M,S,z,G),$.start(z,Math.random()*.23,S)}function y(T,I,S,M=1,R=0){let G=n.currentTime+R,k=n.createOscillator();k.frequency.setValueAtTime(T,G),k.frequency.exponentialRampToValueAtTime(T*M,G+S),v(k,I,.003,S,G,0),k.start(G),k.stop(G+S+.01)}function A(T){x(4600,.26,.105,.001,.35,0,T);for(let[I,S]of[718,720.7,1156,1526,2087,2873,3790].entries())y(S,.105/(1+I*.49),2.9-I*.31,.999,T)}function C(T,I){let S=.93+Math.random()*.15;if(T==="bell"&&A(0),T==="swing"&&(x(440*S,.13,.23,.059,3.2,I*.46),x(1490*S,.066,.32,.031,.56,I*.13,.025)),T==="step"&&(x(1540*S,.081,.21,.016),y(108*S,.04,.104,.54)),T==="hit"){let M=Math.min(1,I*.69);y(156*S,.36*M,.23,.37),x(674*S,.79*M,.173),x(3850*S,.46,.091),x(294*S,.7*M,.24,.007,.76,0,.017),M>.64&&p(.12*M)}T==="block"&&(x(1210,.5,.167),x(4800,.21,.08),y(207,.12,.103,.48)),T==="count"&&(p(.56),x(178,.88,.56,.011,.5,0,.32),y(114,.23,.41,.4,.34)),(T==="warning"||T==="break")&&(x(2400,.15,.135),x(1620,.13,.1,.003,.57,0,.13)),T==="result"&&(f=!0,p(.68),["KO","TKO"].includes(I.method)&&(A(.12),A(.48),A(.84)),g.gain.setTargetAtTime(0,n.currentTime+4,1),t.gain.setTargetAtTime(0,n.currentTime+6,.6))}return C.active=T=>{l=T,t.gain.setTargetAtTime(T?1:0,n.currentTime,.018),T&&m()},C}async function ay(n,e){let t=await ry(n),i=oy(e),s=new au(i);return{get phase(){return s.phase},get finished(){return s.phase==="end"&&s.elapsed>9},get done(){return s.phase==="end"},setControl:r=>s.setControl(r),setView:r=>s.setView(r),zoom:r=>s.zoom(r),orbit:(r,o,a)=>s.orbit(r,o,a),reduce:()=>t.reduce?.(),pause:()=>{i.active(!1),s.pause()},resume:()=>{i.active(!0),s.resume()},input:r=>s.accept(r),draw(r,o){s.delta=o,s.tick(o),t(s)}}}function iT(n,e){let t=Math.hypot(n,e),i=Math.min(1,Math.max(0,(t-.13)/.87)),s=t?i/t:0;return{side:-n*s,forward:-e*s}}function cy(n,e){let t=n.querySelector("#stick"),i=n.querySelector("#knob"),s=new Map([...n.querySelectorAll("button")].map(p=>[p.dataset.key,p])),r=new Map,o=null,a,c=0,l=0,h=1,u=!1,d=p=>[...r.values()].includes(p);function f(p){let v=o===null?Number(d("ArrowRight"))-Number(d("ArrowLeft")):c,x=o===null?Number(d("ArrowDown"))-Number(d("ArrowUp")):l,y=24/Math.max(1,Math.hypot(v,x));i.style.transform="translate("+v*y/.51+"%,"+x*y/.51+"%)",t.classList.toggle("active",o!==null||!!(v||x));for(let[C,T]of s)T.classList.toggle("active",d(C));let A={...xi(),touch:!0,...iT(v,x),guard:d("A"),lead:1,steer:Number(d("E"))-Number(d("Q"))};if(u=!A.guard&&Math.hypot(v,x)>=(u?.81:.94),A.run=u,A.guard){let{side:C,forward:T}=A;A.sway=C,A.duck=Math.max(0,T),A.pull=Math.max(0,-T),A.side*=.43,A.forward*=.82}(p==="X"||p==="Y"||p==="Z")&&(A.attack={kind:{X:"jab",Y:"cross",Z:"hook"}[p],hand:p==="Z"?h:p==="X"?1:-1,level:A.guard&&p!=="Z"?"body":"head"},A.guard&&p==="Z"&&(A.attack.kind="uppercut"),p==="Y"&&!A.guard&&A.forward>.53&&(A.attack.kind="overhand"),p==="Z"&&!A.guard&&A.forward<-.48&&(A.attack.kind="check"),p==="Z"&&(h=-h)),e(A)}function g(p){o===p.pointerId&&(c=(p.clientX-a.x)/a.radius,l=(p.clientY-a.y)/a.radius,f())}function _(p){if(p===o)o=null,c=l=0;else if(!r.delete(p))return;f()}function m(){r.clear(),o=null,c=l=0,u=!1,i.style.transform="",t.classList.remove("active");for(let p of s.values())p.classList.remove("active")}n.addEventListener("contextmenu",p=>p.preventDefault()),n.addEventListener("pointerdown",p=>{if(p.button!==0||n.hidden)return;let v=p.target.closest("#stick,button");if(v&&(p.preventDefault(),!(v===t&&o!==null)))if(v.setPointerCapture(p.pointerId),v===t){let x=t.getBoundingClientRect();a={x:x.left+x.width/2,y:x.top+x.height/2,radius:x.width*.32},o=p.pointerId,g(p)}else{let x=v.dataset.key,y=d(x);r.set(p.pointerId,x),f(y?null:x)}}),t.addEventListener("pointermove",g);for(let p of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(p,v=>_(v.pointerId));return window.addEventListener("keydown",p=>{if(n.hidden||p.altKey||p.metaKey||p.ctrlKey)return;let v=p.code.startsWith("Key")?p.code.slice(3):p.code;if(!s.has(v)&&!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Q","E"].includes(v)||(p.preventDefault(),p.repeat||r.has(p.code)))return;let x=d(v);r.set(p.code,v),f(x?null:v)}),window.addEventListener("keyup",p=>_(p.code)),{clear:m,show(p){m(),n.hidden=!p}}}function ly(n,e,t){let i=new Map,s,r=0;function o(){let[a,c]=i.values();return Math.hypot(a.x-c.x,a.y-c.y)}n.addEventListener("pointerdown",a=>{if(!(a.button!==0||i.size>=2)&&(n.setPointerCapture(a.pointerId),i.set(a.pointerId,{x:a.clientX,y:a.clientY,length:0,t:a.timeStamp}),i.size===2)){r=o(),s=null;for(let c of i.values())c.pinch=!0}}),n.addEventListener("pointermove",a=>{let c=i.get(a.pointerId);if(!c)return;let l=a.clientX-c.x,h=a.clientY-c.y;if(c.length+=Math.hypot(l,h),c.x=a.clientX,c.y=a.clientY,i.size===2){let u=o();u>9&&r>9&&t(u/r),r=u}else!c.pinch&&c.length>3&&e(-l*5.6/n.clientWidth,h*1.4/n.clientHeight,!1)}),n.addEventListener("pointerup",a=>{let c=i.get(a.pointerId);c&&(!c.pinch&&c.length<9&&a.timeStamp-c.t<270?s&&c.t-s.t<350&&Math.hypot(c.x-s.x,c.y-s.y)<46?(e(0,0,!0),s=null):s=c:s=null,i.delete(a.pointerId))}),n.addEventListener("wheel",a=>{a.preventDefault(),t(Math.exp(-a.deltaY*(a.deltaMode===1?.033:.0017)))},{passive:!1});for(let a of["pointercancel","lostpointercapture"])n.addEventListener(a,c=>{i.delete(c.pointerId)&&(s=null)});return()=>{i.clear(),s=null}}var ei=n=>document.querySelector(n),fy=ei("video"),rm=ei("#action"),hy=ei("main"),sT=ei("#hint"),am=ei("canvas"),mi=ei("#manual"),om=ei("#switch"),py=ei("#touchStart");document.addEventListener("dblclick",n=>n.preventDefault(),{passive:!1});for(let n of[am,ei("#pad")])for(let e of["touchend","gesturestart","gesturechange"])n.addEventListener(e,t=>{t.cancelable&&t.preventDefault()},{passive:!1});var my=_m(ei("#cover")),gy=null,hu=0,Di=!1,vt,Li=xi(),_c,uy,ia=0,uu=0,nr=!1,Je="title",Xr=!1,dy=!1,du=xm(()=>vt);function kn(n="",e="",t=""){sT.textContent=n,rm.hidden=!e,rm.textContent=e,hy.hidden=!n&&!e,hy.className=Je==="choose"?"home choose":t,Je!=="choose"&&Je!=="title"&&my.stop(),py.hidden=Je!=="choose"&&Je!=="retry",fy.style.opacity=t==="guide"?"1":"0"}function sa(){_c??=window.AudioContext?new AudioContext:null,_c?.resume().catch(()=>{}),my.enable(_c)}document.addEventListener("pointerdown",()=>{Je==="title"&&sa()},{once:!0});function Es(){_y(),du.visible(!1),Di&&vt?.pause?.(),Je==="touch"&&ir.clear(),Di=!1,Li=xi(),uu=0}function cm(){Di=!0,ia=performance.now(),vt.resume?.(),vt.setControl?.(Je==="touch"),du.visible(!0)}function rT(n,e){if(Je!=="camera"||mi.open||document.hidden||vt?.done)return;if(!nr&&!n.pending){kn(n.input?"\uACBD\uAE30 \uC900\uBE44 \uC911":n.hint||"\uCE74\uBA54\uB77C \uC900\uBE44 \uC911","","guide");return}if(n.pending){Es(),kn(n.hint,"\uB2E4\uC2DC \uC5F0\uACB0","guide");return}if(!n.input){Di&&n.stalled&&vt.reduce?.(),hu||=performance.now(),Es(),kn(n.hint,performance.now()-hu>5500?"\uB2E4\uC2DC \uC5F0\uACB0":"","guide");return}hu=0,Di||(kn(),cm()),Li=n.input,uu=e,vt.input(Li),gy?.attack(Li.attack);let t=performance.now();!Qn.worker&&t-ia>=8&&My(t)}var ir=cy(ei("#pad"),n=>{Je!=="touch"||mi.open||document.hidden||vt?.done||!nr||(Xr&&(Xr=!1,kn(),cm(),n.attack=null),Di&&(Li=n,vt.input(n)))}),_y=ly(am,(n,e,t)=>{!Di||mi.open||vt.done||(Je==="touch"||t)&&vt.orbit?.(n,e,t)},n=>{Di&&!mi.open&&!vt.done&&du.magnify(n)}),Qn=new gl(fy,rT,n=>{Je==="camera"&&(Es(),Je="retry",ir.show(!1),kn(n,"\uB2E4\uC2DC \uC5F0\uACB0","retry"))});function xy(){uy||(uy=oT().catch(n=>{Je="error",Qn.close(),Es(),ir.show(!1),kn("3D \uC7A5\uBA74\uC744 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uC138\uC694","\uB2E4\uC2DC \uD50C\uB808\uC774")}))}async function oT(){vt=await ay(am,_c),vt.pause?.(),Je==="camera"&&vt.draw(xi(),0),nr=!0,Je==="touch"&&xc(),requestAnimationFrame(by)}function yy(){sa(),Es(),ir.show(!1),Je="camera",Xr=!1,hu=0,kn("\uCE74\uBA54\uB77C \uC5F0\uACB0 \uC911","","guide"),Qn.connect(),xy()}function vy(){Es(),Je="touch",Qn.close(),Xr=!1,kn("\uACBD\uAE30 \uC900\uBE44 \uC911"),nr?xc():xy()}function xc(){mi.open||document.hidden||(ir.show(!0),Xr?(vt.pause?.(),vt.draw(Li,0)):(kn(),cm(),vt.input(Li)))}function lm(){Je!=="touch"||!Di||vt.done||(Es(),Xr=!0,kn("\uC870\uC791\uD558\uBA74 \uACC4\uC18D\uD569\uB2C8\uB2E4","","notice"))}document.addEventListener("visibilitychange",()=>{Je==="camera"&&(document.hidden&&Es(),Qn.visible()),document.hidden?lm():(_c?.resume().catch(()=>{}),Je==="touch"&&nr&&!Di&&xc())});window.addEventListener("blur",lm);window.addEventListener("pagehide",()=>{lm(),Qn.stream&&Qn.error("\uCE74\uBA54\uB77C\uB97C \uB2E4\uC2DC \uC5F0\uACB0\uD558\uC138\uC694")});window.addEventListener("pageshow",n=>{n.persisted&&Je==="touch"&&nr&&xc()});window.addEventListener("resize",()=>{Je!=="touch"||!nr||mi.open||(_y(),ir.clear(),Li=xi(),vt.input(Li),Xr&&vt.draw(Li,0))});rm.onclick=()=>{if(Je==="title"){sa(),Je="choose",kn("","\uCE74\uBA54\uB77C \uC5F0\uACB0");return}if(Je==="end"||Je==="error"){location.reload();return}yy()};py.onclick=()=>{sa(),vy()};ei("#help").onclick=()=>{sa(),(Je==="touch"||Je==="camera")&&(Es(),ir.show(!1)),om.hidden=!["camera","touch"].includes(Je),om.textContent=Je==="touch"?"\uCE74\uBA54\uB77C \uC5F0\uACB0":"\uC870\uC774\uC2A4\uD2F1\uC73C\uB85C \uD50C\uB808\uC774",mi.showModal(),mi.scrollTop=0};ei("#close").onclick=()=>mi.close();mi.addEventListener("close",()=>{Je==="touch"&&nr?xc():Je==="camera"&&Qn.stream&&Qn.visible(),ia=performance.now()});om.onclick=()=>{mi.close(),Je==="touch"?yy():(sa(),vy())};function My(n){if(Di&&!document.hidden&&!mi.open)if(Je==="camera"&&!vt.done&&performance.now()-Qn.lastSample>340)Qn.pause();else{let e=vt.phase;vt.draw(Li,Math.max(0,Math.min(.12,(n-ia)/1e3))),e!=="fight"&&vt.phase==="fight"&&Qn.tracker.flush(),gy?.submit(uu,vt.phase),uu=0,vt.done&&!dy&&(dy=!0,Je="end",du.visible(!1),ir.show(!1),Qn.close(),kn(),setTimeout(()=>kn("","\uB2E4\uC2DC \uD50C\uB808\uC774","verdict"),8500))}ia=n}function by(n){(Je!=="camera"||n-ia>=6)&&My(n),vt?.finished||requestAnimationFrame(by)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
