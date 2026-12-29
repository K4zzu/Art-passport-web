import{a as i,c as e,i as o,n as s,o as t,r as a,s as n,t as r}from"./index-8XZs7k3O.js";var c=t(),l={},u={},d=e=>u[e]??=t=>{l[e]=t},f=Math.min(innerWidth,innerHeight)<600,p={w:1100,h:1562},m={x:50,y:84,w:1e3,h:1300},h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),g=(e,t,n)=>e+(t-e)*n,_=(e,t)=>{let n=document.createElement(`canvas`);return n.width=Math.round(e),n.height=Math.round(t),n},v=e=>{let t=parseInt(e.slice(1),16);return((t>>16)*.299+(t>>8&255)*.587+(t&255)*.114)/255},y=(e,t=700,n=`Figtree`)=>`${t} ${e}px ${n},sans-serif`,b=Math.PI*2,x=e=>e%2?`R`:`L`,S=`"B612 Mono",ui-monospace,monospace`,C=matchMedia(`(prefers-reduced-motion:reduce)`).matches,w={io:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,o:e=>1-(1-e)**3,in:e=>e*e*e,back:e=>1+2.3*(e-1)**3+1.3*(e-1)**2,l:e=>e},T=new URL(`anturios-DfF4Xsxx.webp`,import.meta.url).href,E=new URL(`arpia-C15Ue49j.webp`,import.meta.url).href,D=new URL(`ballena-yL68UPRq.webp`,import.meta.url).href,O=new URL(`cafe-BC74Zhws.webp`,import.meta.url).href,k=new URL(`chiguiro-C1svliKA.webp`,import.meta.url).href,A=new URL(`cocodrilo-BcPNaS2q.webp`,import.meta.url).href,j=new URL(`colibri-BbVzQhfa.webp`,import.meta.url).href,M=new URL(`condor-7-f1wr2I.webp`,import.meta.url).href,N=new URL(`flamenco-Dme7rB3Y.webp`,import.meta.url).href,ee=new URL(`frailejon-CWbghwwg.webp`,import.meta.url).href,te=new URL(`gallito-DxqG4gmM.webp`,import.meta.url).href,ne=new URL(`guacamaya-B_OdQsGg.webp`,import.meta.url).href,re=new URL(`heliconia-BX37k0qX.webp`,import.meta.url).href,ie=new URL(`iguana-b5HzDlKN.webp`,import.meta.url).href,ae=new URL(`jaguar-Qk2WE5WN.webp`,import.meta.url).href,oe=new URL(`mariposas-DzFpmK2j.webp`,import.meta.url).href,P=new URL(`morfo-bDkMr3Oj.webp`,import.meta.url).href,se=new URL(`orquidea-Cm9U_Sy5.webp`,import.meta.url).href,ce=new URL(`oso-zOxPLnuF.webp`,import.meta.url).href,le=new URL(`palma-Cxd-QXvc.webp`,import.meta.url).href,ue=new URL(`palmero-DmirtjxJ.webp`,import.meta.url).href,de=new URL(`perezoso-CWjXzRuz.webp`,import.meta.url).href,F=new URL(`rana-VL2a5_ak.webp`,import.meta.url).href,fe=new URL(`titi-F7cZw5RD.webp`,import.meta.url).href,I=new URL(`tucan-Drk2MWtk.webp`,import.meta.url).href,L=new URL(`victoria-Bc3rzO1A.webp`,import.meta.url).href,R=new URL(`laminas-DPEyrUtg.json`,import.meta.url).href,pe=Object.fromEntries(Object.entries(Object.assign({"/src/assets/vinetas/anturios.webp":T,"/src/assets/vinetas/arpia.webp":E,"/src/assets/vinetas/ballena.webp":D,"/src/assets/vinetas/cafe.webp":O,"/src/assets/vinetas/chiguiro.webp":k,"/src/assets/vinetas/cocodrilo.webp":A,"/src/assets/vinetas/colibri.webp":j,"/src/assets/vinetas/condor.webp":M,"/src/assets/vinetas/flamenco.webp":N,"/src/assets/vinetas/frailejon.webp":ee,"/src/assets/vinetas/gallito.webp":te,"/src/assets/vinetas/guacamaya.webp":ne,"/src/assets/vinetas/heliconia.webp":re,"/src/assets/vinetas/iguana.webp":ie,"/src/assets/vinetas/jaguar.webp":ae,"/src/assets/vinetas/mariposas.webp":oe,"/src/assets/vinetas/morfo.webp":P,"/src/assets/vinetas/orquidea.webp":se,"/src/assets/vinetas/oso.webp":ce,"/src/assets/vinetas/palma.webp":le,"/src/assets/vinetas/palmero.webp":ue,"/src/assets/vinetas/perezoso.webp":de,"/src/assets/vinetas/rana.webp":F,"/src/assets/vinetas/titi.webp":fe,"/src/assets/vinetas/tucan.webp":I,"/src/assets/vinetas/victoria.webp":L})).map(([e,t])=>[e.match(/([a-z]+)\.webp$/)[1],t])),z=[];function B(e){let t=new Path2D;for(let n of e){let e=n[0]/2,r=n[1]/2;t.moveTo(e,r);for(let i=2;i<n.length;i+=2)e+=n[i]/2,r+=n[i+1]/2,t.lineTo(e,r)}return t}function me(e){let t=1e9,n=1e9,r=-1e9,i=-1e9;for(let a of e){let e=a[0]/2,o=a[1]/2;for(let s=0;s<a.length;s+=2)s&&(e+=a[s]/2,o+=a[s+1]/2),t=Math.min(t,e),n=Math.min(n,o),r=Math.max(r,e),i=Math.max(i,o)}return[t,n,r,i]}function he(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){let r=n();return Object.defineProperty(e,t,{value:r}),r}})}async function ge(e){let t=await fetch(R);if(!t.ok)throw Error(`No se pudieron traer las láminas: `+t.status);let n=t.body.getReader(),r=[],i=0;for(;;){let{done:t,value:a}=await n.read();if(t)break;r.push(a),i+=a.length,e(i/1e6)}(z=JSON.parse(await new Blob(r).text())).forEach((e,t)=>{e.i=t,e.pg=t+2;for(let t of e.regions)he(t,`p`,()=>B(t.d)),he(t,`b`,()=>me(t.d));he(e,`hp`,()=>B(e.heavy));for(let t of e.inks)he(t,`p`,()=>B(t.d));e.n=e.regions.length,e.need=e.pal.map((t,n)=>e.regions.filter(e=>e.c===n).length)}),await Promise.all(z.map(e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>{e.vig=r,t()},r.onerror=()=>n(Error(`No se pudo traer el grabado: `+e.key)),r.src=pe[e.key]})))}var _e=`pasaporte-colorear-v2`,V=structuredClone({who:{nombre:``,pais:``,nacimiento:``,fav:``,foto:``,firma:``,trazos:null,fecha:0},lv:{},snd:!0,mus:!0,vol:.6}),ve=null,ye=()=>({snd:V.snd,mus:V.mus,vol:V.vol,mov:V.mov}),be=()=>!!ve;function xe(){ve&&Object.assign(ve,ye());try{localStorage.setItem(_e,JSON.stringify(ve||V))}catch{}s()}function H(e){let t=V.lv[e.key];if(!t||(t.f||``).length!==e.n){let n=t?.done;t=V.lv[e.key]={t:t?.t||0,open:+!!n,f:(n?`1`:`0`).repeat(e.n),done:n||0}}return t}var Se=e=>(H(e).f.split(`1`).length-1)/e.n,Ce=e=>e>=1?100:Math.min(99,Math.floor(e*100)),we=()=>z.filter(e=>V.lv[e.key]?.done).length,Te=()=>V.qn!==!1,Ee=()=>V.qf!==!1,et=()=>z.filter(e=>!H(e).done&&H(e).open).length,tt=null,nt={t:0,r:0,b:0,l:0};function rt(){tt||(tt=document.createElement(`div`),tt.style.cssText=`position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)`,document.body.append(tt));let e=getComputedStyle(tt);nt={t:parseFloat(e.paddingTop)||0,r:parseFloat(e.paddingRight)||0,b:parseFloat(e.paddingBottom)||0,l:parseFloat(e.paddingLeft)||0}}var it=()=>innerWidth<=innerHeight,at=()=>({x:nt.l,y:nt.t,w:innerWidth-nt.l-nt.r,h:innerHeight-nt.t-nt.b}),ot=new URL(`lofi-DCE9Kzo8.mp3`,import.meta.url).href,st=(()=>{let e=null,t=null,n=null,r=null,i=0,a=!1,o=()=>r||=fetch(ot).then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()}).catch(()=>(r=null,null));function s(n=.35){if(!t)return;let r=e.currentTime,a=t.gain;a.cancelScheduledValues(r),a.setValueAtTime(a.value,r),a.setTargetAtTime(V.mus?(V.vol??.6)**1.6*.8:0,r,n),clearTimeout(i),V.mus||(i=setTimeout(()=>V.mus||e.suspend(),1800))}async function c(){if(V.mus){try{e||(e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=0,t.connect(e.destination)),e.state!==`running`&&e.resume().catch(()=>{})}catch{return}if(n)s();else if(!a){a=!0;try{let i=await o();if(i){let a=await new Promise((t,n)=>{let r=e.decodeAudioData(i.slice(0),t,n);r&&r.catch&&r.catch(n)});r=null,n=e.createBufferSource(),n.buffer=a,n.loop=!0,n.loopStart=.5,n.loopEnd=78.33784375,n.connect(t),n.start(0,.5),s(1.3)}}catch{}a=!1}}}return document.addEventListener(`visibilitychange`,()=>{e&&n&&(document.hidden?e.suspend():V.mus&&e.resume())}),{iniciar:c,escucharToques:function(){let t=()=>{V.mus&&(!n||e.state!==`running`)&&c()};for(let e of[`pointerup`,`click`,`keydown`])addEventListener(e,t,{capture:!0,passive:!0})},preparar:o,poner:s,estado:()=>({ctx:e?.state,suena:!!n,g:t?.gain.value})}})(),ct={},lt=[{p:[`#e3ece4`,`#d9e5ea`,`#ece5d8`],a:`#2c6e60`,b:`#34597f`,c:`#9a5a3c`},{p:[`#e9e6da`,`#dde8df`,`#dbe3ec`],a:`#5d6b34`,b:`#2d6674`,c:`#8a4a5c`},{p:[`#dfe7ee`,`#e8e4ec`,`#e6ebdd`],a:`#365a86`,b:`#6a4f7c`,c:`#2f7468`}];function ut(e,t,n,r,i){e.beginPath();for(let a=0;a<=i;a++){let o=t(n+(r-n)*a/i);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke()}function dt(e,t,n,r,i,a,o,s,c,l=0){for(let u=0;u<o;u++)ut(e,e=>{let s=r+i*Math.sin(a*e+u*b/o)*(l?.62+.38*Math.cos(l*e):1);return[t+Math.cos(e)*s,n+Math.sin(e)*s]},s,c,Math.ceil(a*22*(c-s)/b))}function ft(e,t,n,r,i,a,o=0,s=b,c=.17){for(let l=1;l<=a;l++)ut(e,e=>{let o=r*l/a*(1+.17*Math.cos(i*e+l*c*6));return[t+Math.cos(e)*o,n+Math.sin(e)*o]},o,s,Math.ceil(i*18*(s-o)/b)+40)}var pt=(e,t)=>[560,800,1010][t]+[90,70,50][t]*Math.sin(e/[310,235,190][t]+t*2.1)+[44,38,26][t]*Math.sin(e/[117,83,71][t]+t)+[16,13,11][t]*Math.sin(e/[41,33,27][t]+t*3.7);function mt(e,t=0,n=0){let r=e+t+(n?`o`:``);if(ct[r])return ct[r];let i=f?.76:.94,a=_(p.w*i,p.h*i),o=a.getContext(`2d`);o.scale(i,i);let s=p.w,c=p.h,l=lt[t],u=e===`R`;o.save(),u&&(o.translate(s,0),o.scale(-1,1));let d=o.createLinearGradient(0,0,s*.35,c);l.p.forEach((e,t)=>d.addColorStop(t/2,e)),o.fillStyle=d,o.fillRect(0,0,s,c),(d=o.createRadialGradient(s,600,40,s,600,900)).addColorStop(0,`#fffdf6cc`),d.addColorStop(1,`#fffdf600`),o.fillStyle=d,o.fillRect(0,0,s,c),o.lineWidth=.85;for(let e=0;e<196;e++){let t=e*8.4-20;o.strokeStyle=e%2?l.a+`72`:l.b+`62`,o.beginPath();for(let n=0;n<=s;n+=7){let r=u?2*s-n:n,i=t;for(let e=0;e<3;e++){let n=t-pt(r,e);n>0?i-=[46,40,34][e]*Math.exp(-n/[95,80,70][e])*Math.min(1,n/7):i+=5*Math.exp(n/46)}i+=1.6*Math.sin(r/19+e*.9),n?o.lineTo(n,i):o.moveTo(n,i)}o.stroke()}let m=Math.PI/2,h=Math.PI*1.5;(d=o.createRadialGradient(s,600,60,s,600,520)).addColorStop(0,`#fffdf7e6`),d.addColorStop(.86,`#fffdf7a8`),d.addColorStop(1,`#fffdf700`),o.fillStyle=d,o.fillRect(s-520,80,520,1040),o.lineWidth=.9,o.strokeStyle=l.b+`8c`,dt(o,s,600,438,44,30,9,m,h,6),o.strokeStyle=l.a+`80`,dt(o,s,600,338,40,48,8,m,h,12),o.strokeStyle=l.b+`66`,dt(o,s,600,392,8,120,2,m,h),dt(o,s,600,290,7,96,2,m,h),o.strokeStyle=l.c+`78`,ft(o,s,600,238,16,19,m,h),o.strokeStyle=l.a+`70`,dt(o,s,600,252,16,64,5,m,h),o.strokeStyle=l.b+`78`;for(let e=0;e<7;e++)ut(o,t=>[54+25*Math.sin(t/38+e*b/7)*(.6+.4*Math.sin(t/170)),t],196,c-52,560);o.strokeStyle=l.a+`5c`;for(let e=0;e<5;e++)ut(o,t=>[54+11*Math.sin(t/21+e*b/5),t],196,c-52,620);n||(o.fillStyle=`#fffdf7b0`,o.beginPath(),o.arc(78,80,66,0,b),o.fill(),o.strokeStyle=l.a+`8a`,dt(o,78,80,64,12,26,6,0,b)),o.restore(),o.fillStyle=l.b+`b0`,o.font=y(7.4,600);let g=`FAUNA Y FLORA DE COLOMBIA · PASAPORTE PARA COLOREAR · `.repeat(8);return o.save(),o.beginPath(),o.rect(100,0,s-200,c),o.clip(),o.fillText(g,100,c-26),o.fillText(g,64,34),o.restore(),(d=o.createLinearGradient(u?0:s,0,u?100:s-100,0)).addColorStop(0,`#2b2f3a4d`),d.addColorStop(.35,`#2b2f3a14`),d.addColorStop(1,`#2b2f3a00`),o.fillStyle=d,o.fillRect(0,0,s,c),ct[r]=a}var ht=e=>e===1||e===28?0:Math.floor(e/2)%3;function gt(e,t,n,r){let i=_(t,n),a=i.getContext(`2d`);a.imageSmoothingQuality=`high`,a.drawImage(e,0,0,t,n),a.globalCompositeOperation=`source-in`;let o=a.createLinearGradient(0,0,t,n);return r.forEach((e,t)=>o.addColorStop(t/(r.length-1),e)),a.fillStyle=o,a.fillRect(0,0,t,n),i}var _t=[[`#17614f`,`#1f7a78`,`#2a5f8c`],[`#4b5d24`,`#2d6b45`,`#23646c`],[`#2b4f80`,`#5a4a86`,`#80436a`],[`#17614f`,`#1f7a78`,`#2a5f8c`]],vt=`AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PR PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW`.split(` `),yt=new Intl.DisplayNames([`es-CO`,`es`],{type:`region`}),bt=e=>e?yt.of(e):``,xt=vt.map(e=>[e,bt(e)]).sort(([e,t],[n,r])=>(n===`CO`)-(e===`CO`)||t.localeCompare(r,`es`)),St=e(n(((e,t)=>{var n,r=function(){var e=function(e,t){var r=e,a=n[t],p=null,m=0,h=null,g=[],v={},y=function(e,t){m=r*4+17,p=function(e){for(var t=Array(e),n=0;n<e;n+=1){t[n]=Array(e);for(var r=0;r<e;r+=1)t[n][r]=null}return t}(m),b(0,0),b(m-7,0),b(0,m-7),C(),S(),T(e,t),r>=7&&w(e),h??=O(r,a,g),E(h,t)},b=function(e,t){for(var n=-1;n<=7;n+=1)if(!(e+n<=-1||m<=e+n))for(var r=-1;r<=7;r+=1)t+r<=-1||m<=t+r||(0<=n&&n<=6&&(r==0||r==6)||0<=r&&r<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=r&&r<=4?p[e+n][t+r]=!0:p[e+n][t+r]=!1)},x=function(){for(var e=0,t=0,n=0;n<8;n+=1){y(!0,n);var r=i.getLostPoint(v);(n==0||e>r)&&(e=r,t=n)}return t},S=function(){for(var e=8;e<m-8;e+=1)p[e][6]??(p[e][6]=e%2==0);for(var t=8;t<m-8;t+=1)p[6][t]??(p[6][t]=t%2==0)},C=function(){for(var e=i.getPatternPosition(r),t=0;t<e.length;t+=1)for(var n=0;n<e.length;n+=1){var a=e[t],o=e[n];if(p[a][o]==null)for(var s=-2;s<=2;s+=1)for(var c=-2;c<=2;c+=1)s==-2||s==2||c==-2||c==2||s==0&&c==0?p[a+s][o+c]=!0:p[a+s][o+c]=!1}},w=function(e){for(var t=i.getBCHTypeNumber(r),n=0;n<18;n+=1){var a=!e&&(t>>n&1)==1;p[Math.floor(n/3)][n%3+m-8-3]=a}for(var n=0;n<18;n+=1){var a=!e&&(t>>n&1)==1;p[n%3+m-8-3][Math.floor(n/3)]=a}},T=function(e,t){for(var n=a<<3|t,r=i.getBCHTypeInfo(n),o=0;o<15;o+=1){var s=!e&&(r>>o&1)==1;o<6?p[o][8]=s:o<8?p[o+1][8]=s:p[m-15+o][8]=s}for(var o=0;o<15;o+=1){var s=!e&&(r>>o&1)==1;o<8?p[8][m-o-1]=s:o<9?p[8][15-o-1+1]=s:p[8][15-o-1]=s}p[m-8][8]=!e},E=function(e,t){for(var n=-1,r=m-1,a=7,o=0,s=i.getMaskFunction(t),c=m-1;c>0;c-=2)for(c==6&&--c;;){for(var l=0;l<2;l+=1)if(p[r][c-l]==null){var u=!1;o<e.length&&(u=(e[o]>>>a&1)==1),s(r,c-l)&&(u=!u),p[r][c-l]=u,--a==-1&&(o+=1,a=7)}if((r+=n)<0||m<=r){r-=n,n=-n;break}}},D=function(e,t){for(var n=0,r=0,a=0,s=Array(t.length),c=Array(t.length),l=0;l<t.length;l+=1){var u=t[l].dataCount,d=t[l].totalCount-u;r=Math.max(r,u),a=Math.max(a,d),s[l]=Array(u);for(var f=0;f<s[l].length;f+=1)s[l][f]=255&e.getBuffer()[f+n];n+=u;var p=i.getErrorCorrectPolynomial(d),m=o(s[l],p.getLength()-1).mod(p);c[l]=Array(p.getLength()-1);for(var f=0;f<c[l].length;f+=1){var h=f+m.getLength()-c[l].length;c[l][f]=h>=0?m.getAt(h):0}}for(var g=0,f=0;f<t.length;f+=1)g+=t[f].totalCount;for(var _=Array(g),v=0,f=0;f<r;f+=1)for(var l=0;l<t.length;l+=1)f<s[l].length&&(_[v]=s[l][f],v+=1);for(var f=0;f<a;f+=1)for(var l=0;l<t.length;l+=1)f<c[l].length&&(_[v]=c[l][f],v+=1);return _},O=function(e,t,n){for(var r=s.getRSBlocks(e,t),a=c(),o=0;o<n.length;o+=1){var l=n[o];a.put(l.getMode(),4),a.put(l.getLength(),i.getLengthInBits(l.getMode(),e)),l.write(a)}for(var u=0,o=0;o<r.length;o+=1)u+=r[o].dataCount;if(a.getLengthInBits()>u*8)throw`code length overflow. (`+a.getLengthInBits()+`>`+u*8+`)`;for(a.getLengthInBits()+4<=u*8&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(!1);for(;!(a.getLengthInBits()>=u*8||(a.put(236,8),a.getLengthInBits()>=u*8));)a.put(17,8);return D(a,r)};v.addData=function(e,t){t||=`Byte`;var n=null;switch(t){case`Numeric`:n=l(e);break;case`Alphanumeric`:n=u(e);break;case`Byte`:n=d(e);break;case`Kanji`:n=f(e);break;default:throw`mode:`+t}g.push(n),h=null},v.isDark=function(e,t){if(e<0||m<=e||t<0||m<=t)throw e+`,`+t;return p[e][t]},v.getModuleCount=function(){return m},v.make=function(){if(r<1){for(var e=1;e<40;e++){for(var t=s.getRSBlocks(e,a),n=c(),o=0;o<g.length;o++){var l=g[o];n.put(l.getMode(),4),n.put(l.getLength(),i.getLengthInBits(l.getMode(),e)),l.write(n)}for(var u=0,o=0;o<t.length;o++)u+=t[o].dataCount;if(n.getLengthInBits()<=u*8)break}r=e}y(!1,x())},v.createTableTag=function(e,t){e||=2,t=t===void 0?e*4:t;var n=``;n+=`<table style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: `+t+`px;`,n+=`">`,n+=`<tbody>`;for(var r=0;r<v.getModuleCount();r+=1){n+=`<tr>`;for(var i=0;i<v.getModuleCount();i+=1)n+=`<td style="`,n+=` border-width: 0px; border-style: none;`,n+=` border-collapse: collapse;`,n+=` padding: 0px; margin: 0px;`,n+=` width: `+e+`px;`,n+=` height: `+e+`px;`,n+=` background-color: `,n+=v.isDark(r,i)?`#000000`:`#ffffff`,n+=`;`,n+=`"/>`;n+=`</tr>`}return n+=`</tbody>`,n+=`</table>`},v.createSvgTag=function(e,t,n,r){var i={};typeof arguments[0]==`object`&&(i=arguments[0],e=i.cellSize,t=i.margin,n=i.alt,r=i.title),e||=2,t=t===void 0?e*4:t,n=typeof n==`string`?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||`qrcode-description`:null,r=typeof r==`string`?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||`qrcode-title`:null;var a=v.getModuleCount()*e+t*2,o,s,c,l,u=``,d=`l`+e+`,0 0,`+e+` -`+e+`,0 0,-`+e+`z `;for(u+=`<svg version="1.1" xmlns="http://www.w3.org/2000/svg"`,u+=i.scalable?``:` width="`+a+`px" height="`+a+`px"`,u+=` viewBox="0 0 `+a+` `+a+`" `,u+=` preserveAspectRatio="xMinYMin meet"`,u+=r.text||n.text?` role="img" aria-labelledby="`+k([r.id,n.id].join(` `).trim())+`"`:``,u+=`>`,u+=r.text?`<title id="`+k(r.id)+`">`+k(r.text)+`</title>`:``,u+=n.text?`<description id="`+k(n.id)+`">`+k(n.text)+`</description>`:``,u+=`<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>`,u+=`<path d="`,c=0;c<v.getModuleCount();c+=1)for(l=c*e+t,o=0;o<v.getModuleCount();o+=1)v.isDark(c,o)&&(s=o*e+t,u+=`M`+s+`,`+l+d);return u+=`" stroke="transparent" fill="black"/>`,u+=`</svg>`},v.createDataURL=function(e,t){e||=2,t=t===void 0?e*4:t;var n=v.getModuleCount()*e+t*2,r=t,i=n-t;return _(n,n,function(t,n){if(r<=t&&t<i&&r<=n&&n<i){var a=Math.floor((t-r)/e),o=Math.floor((n-r)/e);return+!v.isDark(o,a)}return 1})},v.createImgTag=function(e,t,n){e||=2,t=t===void 0?e*4:t;var r=v.getModuleCount()*e+t*2,i=``;return i+=`<img`,i+=` src="`,i+=v.createDataURL(e,t),i+=`"`,i+=` width="`,i+=r,i+=`"`,i+=` height="`,i+=r,i+=`"`,n&&(i+=` alt="`,i+=k(n),i+=`"`),i+=`/>`};var k=function(e){for(var t=``,n=0;n<e.length;n+=1){var r=e.charAt(n);switch(r){case`<`:t+=`&lt;`;break;case`>`:t+=`&gt;`;break;case`&`:t+=`&amp;`;break;case`"`:t+=`&quot;`;break;default:t+=r}}return t},A=function(e){e=e===void 0?2:e;var t=+v.getModuleCount()+e*2,n=e,r=t-e,i,a,o,s,c,l={"██":`█`,"█ ":`▀`," █":`▄`,"  ":` `},u={"██":`▀`,"█ ":`▀`," █":` `,"  ":` `},d=``;for(i=0;i<t;i+=2){for(o=Math.floor((i-n)/1),s=Math.floor((i+1-n)/1),a=0;a<t;a+=1)c=`█`,n<=a&&a<r&&n<=i&&i<r&&v.isDark(o,Math.floor((a-n)/1))&&(c=` `),n<=a&&a<r&&n<=i+1&&i+1<r&&v.isDark(s,Math.floor((a-n)/1))?c+=` `:c+=`█`,d+=e<1&&i+1>=r?u[c]:l[c];d+=`
`}return t%2&&e>0?d.substring(0,d.length-t-1)+Array(t+1).join(`▀`):d.substring(0,d.length-1)};return v.createASCII=function(e,t){if((e||=1)<2)return A(t);--e,t=t===void 0?e*2:t;var n=v.getModuleCount()*e+t*2,r=t,i=n-t,a,o,s,c,l=Array(e+1).join(`██`),u=Array(e+1).join(`  `),d=``,f=``;for(a=0;a<n;a+=1){for(s=Math.floor((a-r)/e),f=``,o=0;o<n;o+=1)c=1,r<=o&&o<i&&r<=a&&a<i&&v.isDark(s,Math.floor((o-r)/e))&&(c=0),f+=c?l:u;for(s=0;s<e;s+=1)d+=f+`
`}return d.substring(0,d.length-1)},v.renderTo2dContext=function(e,t){t||=2;for(var n=v.getModuleCount(),r=0;r<n;r++)for(var i=0;i<n;i++)e.fillStyle=v.isDark(r,i)?`black`:`white`,e.fillRect(r*t,i*t,t,t)},v};e.stringToBytesFuncs={default:function(e){for(var t=[],n=0;n<e.length;n+=1){var r=e.charCodeAt(n);t.push(r&255)}return t}},e.stringToBytes=e.stringToBytesFuncs.default,e.createStringToBytes=function(e,t){var n=function(){for(var n=h(e),r=function(){var e=n.read();if(e==-1)throw`eof`;return e},i=0,a={};;){var o=n.read();if(o==-1)break;var s=r(),c=r(),l=r(),u=String.fromCharCode(o<<8|s);a[u]=c<<8|l,i+=1}if(i!=t)throw i+` != `+t;return a}(),r=63;return function(e){for(var t=[],i=0;i<e.length;i+=1){var a=e.charCodeAt(i);if(a<128)t.push(a);else{var o=n[e.charAt(i)];typeof o==`number`?(o&255)==o?t.push(o):(t.push(o>>>8),t.push(o&255)):t.push(r)}}return t}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},n={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=function(){var e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n={},i=function(e){for(var t=0;e!=0;)t+=1,e>>>=1;return t};return n.getBCHTypeInfo=function(e){for(var t=e<<10;i(t)-i(1335)>=0;)t^=1335<<i(t)-i(1335);return(e<<10|t)^21522},n.getBCHTypeNumber=function(e){for(var t=e<<12;i(t)-i(7973)>=0;)t^=7973<<i(t)-i(7973);return e<<12|t},n.getPatternPosition=function(t){return e[t-1]},n.getMaskFunction=function(e){switch(e){case r.PATTERN000:return function(e,t){return(e+t)%2==0};case r.PATTERN001:return function(e,t){return e%2==0};case r.PATTERN010:return function(e,t){return t%3==0};case r.PATTERN011:return function(e,t){return(e+t)%3==0};case r.PATTERN100:return function(e,t){return(Math.floor(e/2)+Math.floor(t/3))%2==0};case r.PATTERN101:return function(e,t){return e*t%2+e*t%3==0};case r.PATTERN110:return function(e,t){return(e*t%2+e*t%3)%2==0};case r.PATTERN111:return function(e,t){return(e*t%3+(e+t)%2)%2==0};default:throw`bad maskPattern:`+e}},n.getErrorCorrectPolynomial=function(e){for(var t=o([1],0),n=0;n<e;n+=1)t=t.multiply(o([1,a.gexp(n)],0));return t},n.getLengthInBits=function(e,n){if(1<=n&&n<10)switch(e){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:case t.MODE_KANJI:return 8;default:throw`mode:`+e}else if(n<27)switch(e){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw`mode:`+e}else if(n<41)switch(e){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw`mode:`+e}else throw`type:`+n},n.getLostPoint=function(e){for(var t=e.getModuleCount(),n=0,r=0;r<t;r+=1)for(var i=0;i<t;i+=1){for(var a=0,o=e.isDark(r,i),s=-1;s<=1;s+=1)if(!(r+s<0||t<=r+s))for(var c=-1;c<=1;c+=1)i+c<0||t<=i+c||(s!=0||c!=0)&&o==e.isDark(r+s,i+c)&&(a+=1);a>5&&(n+=3+a-5)}for(var r=0;r<t-1;r+=1)for(var i=0;i<t-1;i+=1){var l=0;e.isDark(r,i)&&(l+=1),e.isDark(r+1,i)&&(l+=1),e.isDark(r,i+1)&&(l+=1),e.isDark(r+1,i+1)&&(l+=1),(l==0||l==4)&&(n+=3)}for(var r=0;r<t;r+=1)for(var i=0;i<t-6;i+=1)e.isDark(r,i)&&!e.isDark(r,i+1)&&e.isDark(r,i+2)&&e.isDark(r,i+3)&&e.isDark(r,i+4)&&!e.isDark(r,i+5)&&e.isDark(r,i+6)&&(n+=40);for(var i=0;i<t;i+=1)for(var r=0;r<t-6;r+=1)e.isDark(r,i)&&!e.isDark(r+1,i)&&e.isDark(r+2,i)&&e.isDark(r+3,i)&&e.isDark(r+4,i)&&!e.isDark(r+5,i)&&e.isDark(r+6,i)&&(n+=40);for(var u=0,i=0;i<t;i+=1)for(var r=0;r<t;r+=1)e.isDark(r,i)&&(u+=1);var d=Math.abs(100*u/t/t-50)/5;return n+=d*10},n}(),a=function(){for(var e=Array(256),t=Array(256),n=0;n<8;n+=1)e[n]=1<<n;for(var n=8;n<256;n+=1)e[n]=e[n-4]^e[n-5]^e[n-6]^e[n-8];for(var n=0;n<255;n+=1)t[e[n]]=n;var r={};return r.glog=function(e){if(e<1)throw`glog(`+e+`)`;return t[e]},r.gexp=function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return e[t]},r}();function o(e,t){if(e.length===void 0)throw e.length+`/`+t;var n=function(){for(var n=0;n<e.length&&e[n]==0;)n+=1;for(var r=Array(e.length-n+t),i=0;i<e.length-n;i+=1)r[i]=e[i+n];return r}(),r={};return r.getAt=function(e){return n[e]},r.getLength=function(){return n.length},r.multiply=function(e){for(var t=Array(r.getLength()+e.getLength()-1),n=0;n<r.getLength();n+=1)for(var i=0;i<e.getLength();i+=1)t[n+i]^=a.gexp(a.glog(r.getAt(n))+a.glog(e.getAt(i)));return o(t,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;for(var t=a.glog(r.getAt(0))-a.glog(e.getAt(0)),n=Array(r.getLength()),i=0;i<r.getLength();i+=1)n[i]=r.getAt(i);for(var i=0;i<e.getLength();i+=1)n[i]^=a.gexp(a.glog(e.getAt(i))+t);return o(n,0).mod(e)},r}var s=function(){var e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(e,t){var n={};return n.totalCount=e,n.dataCount=t,n},r={},i=function(t,r){switch(r){case n.L:return e[(t-1)*4+0];case n.M:return e[(t-1)*4+1];case n.Q:return e[(t-1)*4+2];case n.H:return e[(t-1)*4+3]}};return r.getRSBlocks=function(e,n){var r=i(e,n);if(r===void 0)throw`bad rs block @ typeNumber:`+e+`/errorCorrectionLevel:`+n;for(var a=r.length/3,o=[],s=0;s<a;s+=1)for(var c=r[s*3+0],l=r[s*3+1],u=r[s*3+2],d=0;d<c;d+=1)o.push(t(l,u));return o},r}(),c=function(){var e=[],t=0,n={};return n.getBuffer=function(){return e},n.getAt=function(t){return(e[Math.floor(t/8)]>>>7-t%8&1)==1},n.put=function(e,t){for(var r=0;r<t;r+=1)n.putBit((e>>>t-r-1&1)==1)},n.getLengthInBits=function(){return t},n.putBit=function(n){var r=Math.floor(t/8);e.length<=r&&e.push(0),n&&(e[r]|=128>>>t%8),t+=1},n},l=function(e){var n=t.MODE_NUMBER,r=e,i={};i.getMode=function(){return n},i.getLength=function(e){return r.length},i.write=function(e){for(var t=r,n=0;n+2<t.length;)e.put(a(t.substring(n,n+3)),10),n+=3;n<t.length&&(t.length-n==1?e.put(a(t.substring(n,n+1)),4):t.length-n==2&&e.put(a(t.substring(n,n+2)),7))};var a=function(e){for(var t=0,n=0;n<e.length;n+=1)t=t*10+o(e.charAt(n));return t},o=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;throw`illegal char :`+e};return i},u=function(e){var n=t.MODE_ALPHA_NUM,r=e,i={};i.getMode=function(){return n},i.getLength=function(e){return r.length},i.write=function(e){for(var t=r,n=0;n+1<t.length;)e.put(a(t.charAt(n))*45+a(t.charAt(n+1)),11),n+=2;n<t.length&&e.put(a(t.charAt(n)),6)};var a=function(e){if(`0`<=e&&e<=`9`)return e.charCodeAt(0)-48;if(`A`<=e&&e<=`Z`)return e.charCodeAt(0)-65+10;switch(e){case` `:return 36;case`$`:return 37;case`%`:return 38;case`*`:return 39;case`+`:return 40;case`-`:return 41;case`.`:return 42;case`/`:return 43;case`:`:return 44;default:throw`illegal char :`+e}};return i},d=function(n){var r=t.MODE_8BIT_BYTE,i=e.stringToBytes(n),a={};return a.getMode=function(){return r},a.getLength=function(e){return i.length},a.write=function(e){for(var t=0;t<i.length;t+=1)e.put(i[t],8)},a},f=function(n){var r=t.MODE_KANJI,i=e.stringToBytesFuncs.SJIS;if(!i)throw`sjis not supported.`;(function(e,t){var n=i(e);if(n.length!=2||(n[0]<<8|n[1])!=t)throw`sjis not supported.`})(`友`,38726);var a=i(n),o={};return o.getMode=function(){return r},o.getLength=function(e){return~~(a.length/2)},o.write=function(e){for(var t=a,n=0;n+1<t.length;){var r=(255&t[n])<<8|255&t[n+1];if(33088<=r&&r<=40956)r-=33088;else if(57408<=r&&r<=60351)r-=49472;else throw`illegal char at `+(n+1)+`/`+r;r=(r>>>8&255)*192+(r&255),e.put(r,13),n+=2}if(n<t.length)throw`illegal char at `+(n+1)},o},p=function(){var e=[],t={};return t.writeByte=function(t){e.push(t&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n||=0,r||=e.length;for(var i=0;i<r;i+=1)t.writeByte(e[i+n])},t.writeString=function(e){for(var n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return e},t.toString=function(){var t=``;t+=`[`;for(var n=0;n<e.length;n+=1)n>0&&(t+=`,`),t+=e[n];return t+=`]`},t},m=function(){var e=0,t=0,n=0,r=``,i={},a=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(!(e<0)){if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47}throw`n:`+e};return i.writeByte=function(r){for(e=e<<8|r&255,t+=8,n+=1;t>=6;)a(e>>>t-6),t-=6},i.flush=function(){if(t>0&&(a(e<<6-t),t=e=0),n%3!=0)for(var i=3-n%3,o=0;o<i;o+=1)r+=`=`},i.toString=function(){return r},i},h=function(e){var t=e,n=0,r=0,i=0,a={};a.read=function(){for(;i<8;){if(n>=t.length){if(i==0)return-1;throw`unexpected end of file./`+i}var e=t.charAt(n);if(n+=1,e==`=`)return i=0,-1;e.match(/^\s$/)||(r=r<<6|o(e.charCodeAt(0)),i+=6)}var a=r>>>i-8&255;return i-=8,a};var o=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw`c:`+e};return a},g=function(e,t){var n=e,r=t,i=Array(e*t),a={};a.setPixel=function(e,t,r){i[t*n+e]=r},a.write=function(e){e.writeString(`GIF87a`),e.writeShort(n),e.writeShort(r),e.writeByte(128),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(0),e.writeByte(255),e.writeByte(255),e.writeByte(255),e.writeString(`,`),e.writeShort(0),e.writeShort(0),e.writeShort(n),e.writeShort(r),e.writeByte(0);var t=s(2);e.writeByte(2);for(var i=0;t.length-i>255;)e.writeByte(255),e.writeBytes(t,i,255),i+=255;e.writeByte(t.length-i),e.writeBytes(t,i,t.length-i),e.writeByte(0),e.writeString(`;`)};var o=function(e){var t=e,n=0,r=0,i={};return i.write=function(e,i){if(e>>>i)throw`length over`;for(;n+i>=8;)t.writeByte(255&(e<<n|r)),i-=8-n,e>>>=8-n,n=r=0;r=e<<n|r,n+=i},i.flush=function(){n>0&&t.writeByte(r)},i},s=function(e){for(var t=1<<e,n=(1<<e)+1,r=e+1,a=c(),s=0;s<t;s+=1)a.add(String.fromCharCode(s));a.add(String.fromCharCode(t)),a.add(String.fromCharCode(n));var l=p(),u=o(l);u.write(t,r);var d=0,f=String.fromCharCode(i[d]);for(d+=1;d<i.length;){var m=String.fromCharCode(i[d]);d+=1,a.contains(f+m)?f+=m:(u.write(a.indexOf(f),r),a.size()<4095&&(a.size()==1<<r&&(r+=1),a.add(f+m)),f=m)}return u.write(a.indexOf(f),r),u.write(n,r),u.flush(),l.toByteArray()},c=function(){var e={},t=0,n={};return n.add=function(r){if(n.contains(r))throw`dup key:`+r;e[r]=t,t+=1},n.size=function(){return t},n.indexOf=function(t){return e[t]},n.contains=function(t){return e[t]!==void 0},n};return a},_=function(e,t,n){for(var r=g(e,t),i=0;i<t;i+=1)for(var a=0;a<e;a+=1)r.setPixel(a,i,n(a,i));var o=p();r.write(o);for(var s=m(),c=o.toByteArray(),l=0;l<c.length;l+=1)s.writeByte(c[l]);return s.flush(),`data:image/gif;base64,`+s};return e}();r.stringToBytesFuncs[`UTF-8`]=function(e){return function(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);r<128?t.push(r):r<2048?t.push(192|r>>6,128|r&63):r<55296||r>=57344?t.push(224|r>>12,128|r>>6&63,128|r&63):(n++,r=65536+((r&1023)<<10|e.charCodeAt(n)&1023),t.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return t}(e)},(function(r){typeof n==`function`&&n.amd?n([],r):typeof e==`object`&&(t.exports=r())})(function(){return r})}))(),1),Ct=`0123456789ABCDEFGHIJKLMNOPQRSTUV`;function wt(e){let t=7;for(let n of e)t=(t*33+Ct.indexOf(n)+1)%1021;return Ct[t%32]}var Tt=127,Et=900,en=63,tn=127,nn=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];function rn(e,t){if(e.length<3)return e;let[n,r]=[e[0],e.at(-1)],i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=0,o=0;for(let t=1;t<e.length-1;t++){let[s,c]=e[t],l=i?Math.abs((r[0]-n[0])*(n[1]-c)-(n[0]-s)*(r[1]-n[1]))/i:Math.hypot(s-n[0],c-n[1]);l>a&&([a,o]=[l,t])}return a<=t?[n,r]:[...rn(e.slice(0,o+1),t).slice(0,-1),...rn(e.slice(o),t)]}var an=(e,t)=>e>=-16&&e<16&&t>=-16&&t<16;function on(e,{alto:t,lineas:n}){e(t,7),e(n.length,6);for(let t of n){e(t.length/2-1,7),e(t[0],8),e(t[1],7);for(let n=2;n<t.length;n+=2){let r=t[n]-t[n-2],i=t[n+1]-t[n-1];an(r,i)?(e(0,1),e(r+16,5),e(i+16,5)):(e(1,1),e(t[n],8),e(t[n+1],7))}}}function sn(e){return{alto:e(7),lineas:Array.from({length:e(6)},()=>{let t=e(7),n=[e(8),e(7)];for(let r=0;r<t;r++)e(1)?n.push(e(8),e(7)):n.push(n.at(-2)+e(5)-16,n.at(-1)+e(5)-16);return n})}}function cn(e){let t=0;return on((e,n)=>t+=n,e),t}var ln=(e,t)=>Math.min(Tt,Math.max(1,Math.round(256*t/e)));function un(e,{lineas:t},n){e.strokeStyle=`#1d2a63`,e.lineWidth=2*n,e.lineCap=e.lineJoin=`round`;let r=e=>(e+.5)*n;for(let n of t){e.beginPath(),e.moveTo(r(n[0]),r(n[1])),n.length===2&&e.lineTo(r(n[0])+.1,r(n[1]));for(let t=2;t<n.length-2;t+=2)e.quadraticCurveTo(r(n[t]),r(n[t+1]),(r(n[t])+r(n[t+2]))/2,(r(n[t+1])+r(n[t+3]))/2);n.length>2&&e.lineTo(r(n.at(-2)),r(n.at(-1))),e.stroke()}}var dn=location.origin+location.pathname.replace(/index\.html$/,``),fn=2,pn=12,mn=` abcdefghijklmnopqrstuvwxyzáéíóúüñ-'.0123456789çãõâêôàèäö`,hn=34,gn=Date.UTC(2026,0,1)/864e5,_n=e=>{let t=new Date(e);return h(Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5-gn),0,4095)},vn=(e,t=720)=>{let n=new Date((gn+e)*864e5);return new Date(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),0,t).getTime()},yn=e=>e.replace(/(^|[\s-])(\S)/g,(e,t,n)=>t+n.toUpperCase()),bn=e=>[...e.normalize(`NFC`).trim()].map(e=>mn.includes(e.toLowerCase())?e:e.normalize(`NFD`)[0]).filter(e=>mn.includes(e.toLowerCase())).slice(0,hn).join(``);function xn(e){let t=e(6),n=e(1),r=``;for(let i=0;i<t;i++){let t=mn[e(6)]??``;r+=n&&e(1)?t.toUpperCase():t}return n?r:yn(r)}var Sn=e=>({open:0,f:`0`.repeat(e.n),done:0,t:0}),Cn=(e,t)=>e.regions.flatMap((e,n)=>e.c===t?[n]:[]);function wn(e,t,n,r){if(e(+!!n?.done,1),n?.done){let t=new Date(n.done),i=_n(n.done),a=Math.round((n.t||0)/1e3),o=a>=1024;return e(+(i===r),1),i!==r&&e(i,12),e(t.getHours()*60+t.getMinutes(),11),e(+!!o,1),e(a,o?18:10),i}let i=n?.f?.length===t.n&&n.f.includes(`1`);return e(+!!i,1),i&&function(e,t,n){t.pal.forEach((r,i)=>{let a=Cn(t,i),o=a.filter(e=>n[e]===`1`).length;if(e(+(o===a.length),1),o!==a.length&&(e(+!!o,1),o))for(let t of a)e(+(n[t]===`1`),1)})}(e,t,n.f),r}function Tn(e,t,n){if(e(1)){let r=e(1)?n:e(12),i=vn(r,Math.min(1439,e(11)));return[{open:1,f:`1`.repeat(t.n),done:i,t:e(e(1)?18:10)*1e3},r]}return[e(1)?{...Sn(t),open:1,f:function(e,t){let n=Array(t.n).fill(`0`);return t.pal.forEach((r,i)=>{let a=Cn(t,i),o=e(1);if(o||e(1))for(let t of a)n[t]=o?`1`:String(e(1))}),n.join(``)}(e,t)}:Sn(t),n]}function En(e,t){if(e(1)){let n=vn(e(12),Math.min(1439,e(11)));return{open:1,f:`1`.repeat(t.n),done:n,t:e(1)?e(10)*6e4:e(10)*1e3}}let n=Math.ceil(t.n*Math.min(99,e(7))/100);return{...Sn(t),open:+!!n,f:`1`.repeat(n).padEnd(t.n,`0`)}}function er(e){let t=``;for(let n=e(5);n--;)t+=mn[e(6)]??``;return yn(t)}function tr({who:e,lv:t,qn:n,qf:r}){let{poner:i,texto:a}=function(){let e=``;return{poner(t,n){let r=Math.max(0,Math.min(2**n-1,Math.round(t)));e+=r.toString(2).padStart(n,`0`)},texto(){let t=e.padEnd(Math.ceil(e.length/5)*5,`0`).replace(/.{5}/g,e=>Ct[parseInt(e,2)]);return t+wt(t)}}}();i(fn,3),function(e,t){let n=bn(t||``),r=n.toLowerCase(),i=yn(r)===n;e(n.length,6),e(+!i,1),[...n].forEach((t,n)=>{e(mn.indexOf(r[n]),6),i||e(t===r[n]?0:1,1)})}(i,n===!1?``:e.nombre),i(z.findIndex(t=>t.key===e.fav)+1,6),i(e.fecha?_n(e.fecha):0,12),i(z.length,6);let o=-1;for(let e of z)o=wn(i,e,t[e.key],o);let s=r===!1?null:e.trazos;return i(+!!s,1),s&&on(i,s),a()}function nr(e){let[,t]=/^#?p-([0-9A-V]{12,2000})$/i.exec(e||``)??[],n=t&&function(e){let t=e.slice(0,-1).toUpperCase();if(wt(t)!==e.at(-1).toUpperCase())return null;let n=[...t].map(e=>Ct.indexOf(e).toString(2).padStart(5,`0`)).join(``),r=0;return e=>{if(r+e>n.length)throw Error(`Código incompleto`);return r+=e,parseInt(n.slice(r-e,r),2)}}(t);if(!n)return null;try{let e=n(3);if(e!==1&&e!==fn)return null;let t=e===1,r=t?er(n):xn(n),i=z[n(t?4:6)-1]?.key??``,a=n(12),o={},s=t?pn:n(6);if(s>z.length)return null;let c=0;for(let e of z.slice(0,s))t?o[e.key]=En(n,e):[o[e.key],c]=Tn(n,e,c);return{who:{pais:``,nacimiento:``,foto:``,firma:``,nombre:r,fav:i,trazos:!t&&n(1)?sn(n):null,fecha:a?vn(a):0},lv:o}}catch{return null}}var rr=e=>`${dn}#p-${tr(e)}`,ir={texto:``,matriz:null};function ar(e){let t=tr(e);if(t===ir.texto)return ir.matriz;try{let e=(0,St.default)(0,`L`);e.addData(`${dn}#p-`,`Byte`),e.addData(t,`Alphanumeric`),e.make();let n=Array.from({length:e.getModuleCount()},(e,t)=>t);return(ir={texto:t,matriz:n.map(t=>n.map(n=>e.isDark(t,n)))}).matriz}catch{return null}}function or(e,t,n,r,i,a=`#1c1016`,o=3){let s=e.getTransform().a||1,c=t.length+o*2,l=Math.max(1,Math.floor(i*s/c))/s,u=n+(i-l*c)/2,d=r+(i-l*c)/2;e.fillStyle=`#fff`,e.fillRect(n,r,i,i),e.fillStyle=a;for(let n=0;n<t.length;n++)for(let r=0;r<t.length;r++)if(t[n][r]){let t=Math.round((u+(r+o)*l)*s)/s,i=Math.round((d+(n+o)*l)*s)/s;e.fillRect(t,i,Math.round(l*s)/s,Math.round(l*s)/s)}}var sr={x:738,y:212,w:236};function cr(e,t,n={}){let r=n.view,i=e=>!r||e.b[2]>r[0]&&e.b[0]<r[2]&&e.b[3]>r[1]&&e.b[1]<r[3];e.lineJoin=e.lineCap=`round`,t.regions.forEach((r,a)=>{i(r)&&(n.fills&&n.fills(a)?(e.fillStyle=t.pal[r.c][1],e.fill(r.p,`evenodd`),e.strokeStyle=t.pal[r.c][1],e.lineWidth=1.2,e.stroke(r.p)):n.sel===r.c&&n.hatch&&(e.fillStyle=n.hatch,e.fill(r.p,`evenodd`)))}),n.thin!==0&&(e.lineWidth=n.lw||1.1,t.regions.forEach((t,r)=>{if(!i(t))return;let a=(n.reveal?n.reveal(t):1)*(n.thin??1);a<=0||(e.globalAlpha=a*(n.fills&&n.fills(r)?.22:.62),e.strokeStyle=`#2a1b20`,e.stroke(t.p))}),e.globalAlpha=1);let a=n.hvA??1;if(a>0){e.globalAlpha=a,e.strokeStyle=`#241318`,e.lineWidth=n.hlw||2.6,e.stroke(t.hp);for(let n of t.inks)e.fillStyle=n.k,e.fill(n.p,`evenodd`);e.globalAlpha=1}n.nums&&(e.textAlign=`center`,e.textBaseline=`middle`,t.regions.forEach((t,r)=>{if(!i(t)||n.fills&&n.fills(r))return;let a=n.pop?n.pop(t):1;if(a<=0)return;let o=n.sel===t.c;e.font=y(h(t.r*1.02,8.5,25)*a,o?800:600),e.fillStyle=o?`#6d1230`:`#3b2a30`,e.fillText(t.c+1,t.x,t.y+.5)}))}var lr={oso:{dc:[[`Vive en`,`Los Andes, de Venezuela a Bolivia`],[`Tamaño`,`1,5 a 2 m`],[`Estado`,`Vulnerable`]],mas:[`Arma plataformas de ramas en lo alto de los árboles para comer y descansar.`,`Casi toda su comida es vegetal: bromelias, frutos y palmas. De paso riega semillas y ayuda a renovar el bosque.`,`Sale en la moneda de 50 pesos y es el símbolo de Parques Nacionales Naturales de Colombia.`]},anturios:{dc:[[`Nativo de`,`Colombia y Ecuador`],[`Hoja roja`,`8 a 15 cm`],[`Ojo`,`Es tóxico, no se come`]],mas:[`Su nombre viene del griego y quiere decir «flor con cola», por la espiga que le sale del centro.`,`El francés Édouard André lo recogió en los Andes en 1876. Al año siguiente ya había florecido en Europa.`,`En la selva crece trepado en otros árboles. No les quita alimento, solo se apoya en ellos.`]},orquidea:{dc:[[`Vive en`,`Los bosques andinos`],[`Solo crece en`,`Colombia`],[`También se llama`,`Flor de mayo`]],mas:[`En su pétalo central, el labelo, mucha gente ve el amarillo, el azul y el rojo de la bandera. Fue una de las razones para proponerla como flor nacional en 1936.`,`Se llama trianae por José Jerónimo Triana, un botánico bogotano del siglo XIX.`,`En otros países le dicen orquídea de Navidad.`]},colibri:{dc:[[`Vive en`,`Los Andes y sus páramos`],[`Tamaño`,`13 a 14 cm`],[`Peso`,`6 a 8 gramos`]],mas:[`Cuando defiende su territorio abre unas plumas violetas a los lados de la cara, como si fueran orejas.`,`No vive solo de néctar: también atrapa insectos en pleno vuelo.`,`Se adapta a los jardines y parques de ciudades grandes, y canta sin parar para marcar su lugar.`]},titi:{dc:[[`Solo vive en`,`El noroccidente de Colombia`],[`Peso`,`Menos de 500 gramos`],[`Estado`,`En peligro crítico`]],mas:[`Es muy conversador: se le han contado más de 38 sonidos distintos.`,`Lo más común es que nazcan gemelos.`,`Es jardinero del bosque seco: riega semillas por donde pasa. En Colombia queda cerca del 8 % de ese bosque.`]},frailejon:{dc:[[`Vive en`,`Los páramos`],[`Crece`,`1 a 2,5 cm al año`],[`Puede vivir`,`Décadas, hasta un siglo`]],mas:[`No bota las hojas muertas: las deja pegadas al tallo como un abrigo contra el frío.`,`En Colombia hay cerca de cien especies de frailejón y más de la mitad está amenazada.`,`Su nombre científico, Espeletia, viene del virrey José Manuel de Ezpeleta.`]},chiguiro:{dc:[[`También se llama`,`Capibara`],[`Vive en`,`Sabanas y orillas de ríos`],[`Largo`,`1 a 1,3 m`],[`Peso`,`35 a 66 kg`]],mas:[`Tiene membranas entre los dedos y puede quedarse bajo el agua hasta cinco minutos.`,`Los dientes le crecen toda la vida. Los va gastando de tanto masticar pasto.`,`Cambia de nombre según el lugar: en Colombia le dicen chigüiro o capibara, en Venezuela chigüire, en Perú ronsoco y en Argentina carpincho.`]},victoria:{dc:[[`Vive en`,`Remansos del Amazonas`],[`Hojas`,`Hasta 2,5 m de ancho`],[`Cada flor dura`,`Dos noches`]],mas:[`La primera noche la flor huele a piña y se calienta sola, hasta 11 grados más que el aire, para atraer escarabajos.`,`Luego se cierra y los deja adentro. Los suelta a la noche siguiente, cubiertos de polen.`,`Por debajo la hoja tiene espinas y una red de nervios que atrapa aire. Por eso flota.`]},iguana:{dc:[[`Vive en`,`Árboles cerca del agua`],[`Come`,`Hojas, flores y frutos`],[`Pone`,`Docenas de huevos`]],mas:[`Tiene una especie de tercer ojo encima de la cabeza. No ve formas, pero siente la luz y las sombras de las aves que la acechan.`,`Si la agarran de la cola puede soltarla y escapar. Después le vuelve a crecer.`,`Las hembras cavan túneles para poner los huevos y, cuando faltan sitios, los comparten.`]},cafe:{dc:[[`Viene de`,`Los bosques de Etiopía`],[`Se demora`,`Unos 9 meses en madurar`],[`Silvestre`,`Está en peligro`]],mas:[`Sus flores blancas huelen parecido al jazmín y duran apenas unos días.`,`No nació en Colombia: todavía crece silvestre en los bosques de montaña de Etiopía.`,`Es hijo de un cruce natural entre otras dos especies de café.`]},condor:{dc:[[`Vive en`,`Toda la cordillera de los Andes`],[`Peso`,`Hasta 15 kg`],[`Estado`,`Vulnerable`]],mas:[`Un grupo de científicos siguió a uno que voló más de cinco horas y 172 kilómetros sin aletear ni una vez.`,`Pone un solo huevo, más o menos cada dos años. Por eso le cuesta tanto recuperarse.`,`Es carroñero: limpia la montaña y puede comer hasta 4 kilos en un día.`]},mariposas:{dc:[[`Vive en`,`América tropical`],[`Alas abiertas`,`7 a 10 cm`],[`Come`,`Néctar`]],mas:[`La hembra es más grande que el macho y puede ser amarilla o casi blanca.`,`Sus orugas comen hojas de casia, un pariente del fríjol con flores amarillas.`,`Se junta con otras especies de mariposas en grupos grandes y apretados.`]},jaguar:{dc:[[`También se llama`,`Tigre`],[`Vive en`,`Selvas y llanos, cerca del agua`],[`En Colombia está`,`Vulnerable`]],mas:[`En las rocas de Chiribiquete y La Lindosa hay jaguares pintados hace miles de años.`,`Colombia es el puente que une a los jaguares de Centroamérica con los de Suramérica.`,`Nada muy bien y también caza en el agua. Su mordida puede romper el caparazón de una tortuga.`]},rana:{dc:[[`Solo vive en`,`El Pacífico colombiano`],[`Tamaño`,`Unos 5 cm`],[`Estado`,`En peligro`]],mas:[`El pueblo eperara siapidara usaba su veneno en la punta de los dardos para cazar. De ahí viene su nombre.`,`No nace venenosa: el veneno le llega por los insectos que come en la selva. Las que se crían lejos de allí no lo tienen.`,`En Timbiquí hay una reserva natural creada para protegerla.`]},cocodrilo:{dc:[[`También se llama`,`Caimán llanero`],[`Vive en`,`Los ríos de los Llanos`],[`Estado`,`En peligro crítico`]],mas:[`En diciembre de 2026 soltaron 19 en el río Tomo, dentro del parque El Tuparro. Viajaron desde Villavicencio en un avión Hércules.`,`En Villavicencio, la Universidad Nacional los cría desde hace décadas para devolverlos a los ríos.`,`Antes era muy común en los Llanos. En el siglo pasado casi desaparece porque lo cazaban por su piel.`]},guacamaya:{dc:[[`Vive en`,`Selvas bajas y húmedas`],[`Largo`,`85 a 96 cm`],[`Come`,`Frutos y semillas`]],mas:[`Sale en la moneda de 200 pesos.`,`Con el pico abre semillas durísimas y también se agarra para trepar, como si fuera una tercera pata.`,`Su grito ronco se oye desde muy lejos por encima de la selva.`]},tucan:{dc:[[`Vive en`,`Los bosques del norte de Colombia`],[`Largo`,`45 a 55 cm`],[`Pico`,`Hasta 15 cm`]],mas:[`En Colombia también le dicen tucán caribeño.`,`Para dormir pone el pico sobre la espalda, dobla la cola encima y queda como una bola de plumas.`,`Hace el nido en huecos de los árboles, muchas veces abiertos antes por un pájaro carpintero.`]},perezoso:{dc:[[`Vive en`,`Las copas de los árboles`],[`Come`,`Hojas`],[`Garras`,`Tres en cada pata`]],mas:[`En el pelo le crecen algas que lo pintan de verde y lo ayudan a esconderse.`,`Tiene más huesos en el cuello que nosotros. Por eso puede mirar hacia atrás sin mover el cuerpo.`,`En Córdoba y Sucre vive en el bosque seco, uno de los más amenazados de Colombia.`]},gallito:{dc:[[`Vive en`,`Los bosques de niebla de los Andes`],[`Come`,`Frutos`],[`La hembra`,`Es marrón y discreta`]],mas:[`En Jardín, Antioquia, los machos bailan todas las tardes muy cerca del pueblo.`,`La cresta en forma de disco le tapa casi todo el pico.`,`La hembra pega su nido de barro a las paredes de roca. De ahí viene el nombre.`]},palma:{dc:[[`Vive en`,`Las montañas de los Andes`],[`Árbol nacional`,`Desde 1985`],[`Crece`,`Muy despacio`]],mas:[`El loro orejiamarillo depende de ella: duerme en sus hojas y hace el nido en sus troncos.`,`El tronco tiene una capa de cera. Antes la raspaban para hacer velas.`,`Sale en el billete de 100.000 pesos, con el valle de Cocora.`]},flamenco:{dc:[[`Vive en`,`Lagunas saladas del Caribe`],[`Alto`,`1,2 a 1,45 m`],[`Nido`,`Un montículo de barro`]],mas:[`En La Guajira hay un santuario natural que lleva su nombre. A veces se juntan allí cerca de mil.`,`Come con la cabeza al revés: el pico cuela el agua y se queda con la comida.`,`Lo que parece una rodilla doblada hacia atrás es en realidad el tobillo.`]},palmero:{dc:[[`También se llama`,`Oso hormiguero gigante`],[`Vive en`,`Los Llanos y el Caribe`],[`Estado`,`Vulnerable`]],mas:[`La cola parece una hoja de palma. Por eso le dicen palmero.`,`La cría viaja montada en el lomo de la mamá durante meses.`,`En las carreteras de Casanare mueren muchos atropellados. Si vas a los Llanos, maneja despacio.`]},arpia:{dc:[[`Vive en`,`Selvas altas y tranquilas`],[`Peso`,`Hembras, hasta 9 kg`],[`Crías`,`Una cada 2 o 3 años`]],mas:[`Es el ave insignia de la Fuerza Aeroespacial Colombiana.`,`Caza perezosos y monos entre las copas de los árboles.`,`Cuando algo le llama la atención, abre la cresta como una corona.`]},heliconia:{dc:[[`También se llama`,`Platanillo`],[`Vive en`,`La Amazonia`],[`Pariente de`,`El plátano`]],mas:[`En Colombia se conocen más de 90 especies de heliconias, y cerca de la mitad no crece en ningún otro país.`,`Los colibríes la visitan por el néctar y de paso llevan el polen de una planta a otra.`,`Muchas heliconias crecen hacia arriba. Esta cuelga.`]},ballena:{dc:[[`También se llama`,`Yubarta`],[`Se ve en Colombia`,`De julio a octubre`],[`Largo`,`Hasta unos 16 m`]],mas:[`Nuquí, Bahía Solano, Gorgona y Bahía Málaga son de los mejores sitios para verla.`,`Los machos cantan durante horas, y la canción va cambiando de un año a otro.`,`La mancha de la cola es distinta en cada una, como una huella digital.`]},morfo:{dc:[[`Vive en`,`Bosques húmedos`],[`Alas abiertas`,`Unos 10 cm`],[`Come`,`Fruta madura`]],mas:[`A las morfo también las llaman mariposas de Muzo, el pueblo de las esmeraldas.`,`El azul no es pintura: son escamas diminutas que reflejan la luz.`,`Cuando vuela parece que titilara: azul, café, azul, café.`]}},ur=e=>[e.fact,...lr[e.key].mas],dr={oso:[`PARQUE NATURAL`,`Chingaza es un parque natural de páramo, al oriente de Bogotá, donde vive el oso de anteojos.`],anturios:[`DEPARTAMENTO`,`Nariño queda en el suroccidente, donde este anturio crece silvestre.`],orquidea:[`DEPARTAMENTO`,`El Huila es una de las tierras donde esta orquídea crece silvestre.`],colibri:[`QUINDÍO`,`Salento es un pueblo del Quindío, a la entrada del valle de Cocora.`],titi:[`BOLÍVAR Y SUCRE`,`Los Montes de María quedan entre Bolívar y Sucre, y guardan bosque seco donde vive el tití.`],frailejon:[`PÁRAMO`,`El Sumapaz, al sur de Bogotá, es un páramo inmenso lleno de frailejones.`],chiguiro:[`DEPARTAMENTO`,`Casanare queda en los Llanos Orientales, tierra de chigüiros.`],victoria:[`AMAZONAS`,`Leticia es la capital del Amazonas, a orillas del gran río.`],iguana:[`BOLÍVAR`,`Mompox es un pueblo de Bolívar, a orillas del Magdalena.`],cafe:[`DEPARTAMENTO`,`El Quindío es parte del Eje Cafetero.`],condor:[`PARQUE NATURAL`,`Puracé es un parque natural entre Cauca y Huila, con volcanes y cóndores.`],mariposas:[`MAGDALENA`,`Aracataca es el pueblo del Magdalena donde nació Gabriel García Márquez.`],jaguar:[`PARQUE NATURAL`,`Chiribiquete, entre Caquetá y Guaviare, es un parque natural con pinturas rupestres de jaguares.`],rana:[`CAUCA`,`Timbiquí queda en la costa del Cauca, donde hay una reserva creada para proteger a esta rana.`],cocodrilo:[`VICHADA`,`El Tuparro es un parque natural del Vichada, donde están devolviendo estos cocodrilos al río Tomo.`],guacamaya:[`META`,`La Macarena, en el Meta, es una sierra donde se encuentran los Andes, los Llanos y la selva.`],tucan:[`MAGDALENA`,`El Tayrona es un parque natural del Magdalena, al pie de la Sierra Nevada de Santa Marta.`],perezoso:[`CÓRDOBA`,`El río Sinú cruza Córdoba, donde este perezoso vive en los árboles del bosque seco.`],gallito:[`ANTIOQUIA`,`Jardín es un pueblo de Antioquia donde estos pájaros bailan muy cerca de las casas.`],palma:[`QUINDÍO`,`El valle de Cocora queda en Salento, Quindío, y es famoso por sus palmas de cera.`],flamenco:[`LA GUAJIRA`,`Camarones es un pueblo de Riohacha, al lado del Santuario Los Flamencos.`],palmero:[`CASANARE`,`Orocué es un pueblo de Casanare, a orillas del río Meta.`],arpia:[`AMAZONAS`,`Amacayacu es un parque natural del Amazonas, cerca de Leticia.`],heliconia:[`DEPARTAMENTO`,`El Putumayo, en la Amazonia, es una de las tierras donde esta heliconia crece silvestre.`],ballena:[`CHOCÓ`,`Nuquí es un pueblo de la costa del Chocó desde donde se ven pasar las ballenas.`],morfo:[`BOYACÁ`,`Muzo, en Boyacá, es famoso por sus esmeraldas y sus mariposas azules.`]},fr=e=>{let t=Math.max(1,Math.round(e/1e3)),n=Math.floor(t/60),r=Math.floor(n/60);return r?`${r} h ${n%60} min`:n?`${n} min ${t%60} s`:`${t} s`},pr=e=>{let t=Math.floor(e/1e3),n=Math.floor(t/60),r=Math.floor(n/60),i=e=>String(e).padStart(2,`0`);return r?`${r}:${i(n%60)}:${i(t%60)}`:`${n}:${i(t%60)}`},mr=e=>{let t=new Date(e),n=t.getHours();return`${n%12||12}:${String(t.getMinutes()).padStart(2,`0`)} ${n<12?`a. m.`:`p. m.`}`},hr=[`ENE`,`FEB`,`MAR`,`ABR`,`MAY`,`JUN`,`JUL`,`AGO`,`SEP`,`OCT`,`NOV`,`DIC`],gr=()=>{let e=new Date;return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(e=>String(e).padStart(2,`0`)).join(`-`)},_r=`1900-01-01`,vr=e=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e||``)||e<`1900-01-01`||e>gr())return``;let[t,n,r]=e.split(`-`);return`${r} ${hr[n-1]} ${t}`},yr=e=>{let t=new Date(e);return`${String(t.getDate()).padStart(2,`0`)} ${hr[t.getMonth()]} ${t.getFullYear()}`},br=e=>[838,1296,[-.2,.13,-.1,.22,.08,-.16][e.i%6]],xr=[`#1d4fa3`,`#a3213c`,`#0e7355`,`#5a2f8e`,`#b4480f`],Sr={};function Cr(e,t){let n=e.key+t.done;if(Sr[n])return Sr[n];let r=_(600,600),i=r.getContext(`2d`),a=xr[e.i%5],o=e.i%4;i.translate(300,300);let s=e=>{if(i.beginPath(),o===0)i.arc(0,0,e,0,7);else if(o===1)i.roundRect(-e*1.02,-e*.82,e*2.04,e*1.64,e*.16);else if(o===2)for(let t=0;t<8;t++){let n=t*Math.PI/4+Math.PI/8;i[t?`lineTo`:`moveTo`](Math.cos(n)*e*1.06,Math.sin(n)*e*1)}else i.ellipse(0,0,e*1.04,e*.86,0,0,7);i.closePath()};s(280),i.fillStyle=`#fffdf6e8`,i.fill(),i.strokeStyle=a,i.fillStyle=a,i.lineWidth=13,s(268),i.stroke(),i.lineWidth=4,s(246),i.stroke();let c=o?-1:0,l=e.vig.width,u=e.vig.height,d=Math.min(230/l,138/u);i.drawImage(gt(e.vig,l,u,[a,a]),-l*d/2,-84-u*d/2+c*4,l*d,u*d),i.textAlign=`center`,i.textBaseline=`middle`;let f=(e,t,n,r,a=800)=>{i.font=y(n,a);let o=i.measureText(e).width;o>r&&(i.font=y(n*r/o,a)),i.fillText(e,0,t)},p=()=>i.fillRect(-226,0,452,82);f(`COLOMBIA`,o?-178:-190,36,o===1?420:260),p(),i.save(),i.globalCompositeOperation=`destination-out`,f(yr(t.done),25,39,400),f(mr(t.done).toUpperCase(),61,30,300,700),i.restore(),i.globalCompositeOperation=`destination-over`,i.fillStyle=`#fffdf6`,p(),i.globalCompositeOperation=`source-over`,i.fillStyle=a,f(e.place.toUpperCase(),108,35,350),f(dr[e.key][0],137,20,300,700),t.t&&(i.fillRect(-120,153,240,2.5),f(`COLOREADO EN `+fr(t.t).toUpperCase(),173,24,o===1?420:o===3?270:300)),i.globalCompositeOperation=`destination-out`;let m=e.i*77+5,h=()=>(m=m*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<520;e++)i.globalAlpha=.25+h()*.5,i.beginPath(),i.arc((h()-.5)*600,(h()-.5)*600,h()**3*6+.6,0,7),i.fill();return i.globalAlpha=1,i.globalCompositeOperation=`destination-over`,s(272),i.fillStyle=`#fffdf6cc`,i.fill(),Sr[n]=r}function wr(e){let t=e.vig?e.vig.width/e.vig.height:1,n=Math.min(430,430*t),r=n/t;return{x:x(e.pg)===`L`?58:p.w-58-n,y:1490-r,w:n,h:r}}function Tr(e,t){let n=x(t)===`L`?78:p.w-78;e.save(),e.fillStyle=`#1c3a3c`,e.font=`400 36px ${S}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,82),e.restore()}var Er=e=>({x:m.x+e.vb[0],y:m.y+e.vb[1],w:e.vb[2],h:e.vb[3]}),ei=e=>e.vigC=e.vigC||gt(e.vig,e.vig.width,e.vig.height,_t[ht(e.pg)]);function ti(e,t,n,r){let i=r||n.open,a=n.done,o=Er(t);if(e.drawImage(mt(x(t.pg),ht(t.pg),i),0,0,p.w,p.h),!i){if(function(e,t,n){let r=wr(t),i=x(t.pg)===`L`,a=r.x+r.w/2,o=r.y+r.h/2,s=lt[ht(t.pg)],c=e.createRadialGradient(a,o,60,a,o,300);c.addColorStop(0,`#fffdf7f2`),c.addColorStop(.7,`#fffdf7b0`),c.addColorStop(1,`#fffdf700`),e.fillStyle=c,e.fillRect(a-300,o-300,600,600);let l=i?r.x+r.w+44:r.x-44;e.textAlign=i?`left`:`right`,e.textBaseline=`alphabetic`,e.fillStyle=`#17383a`,e.font=`46px Marcellus,serif`,e.lineJoin=`round`,e.strokeStyle=`#fffdf7d8`,e.lineWidth=9;let u=t.name.split(` `),d=u.length>2||t.name.length>14?[u.slice(0,-1).join(` `),u[u.length-1]]:[t.name],f=1278-(d.length-1)*50;for(let t of d)e.strokeText(t,l,f),e.fillText(t,l,f),f+=50;e.font=`italic 400 23px Figtree,sans-serif`,e.fillStyle=`#3c5a60`,e.lineWidth=6,e.strokeText(t.sci,l,f-12),e.fillText(t.sci,l,f-12),function(e,t,n,r,i){e.save(),e.strokeStyle=i,e.lineWidth=.9,dt(e,t,n,r*.84,r*.16,18,6,0,b),ft(e,t,n,r*.62,9,7),e.restore()}(e,i?l+30:l-30,1278-d.length*50-24,28,n?s.a:s.c),e.textAlign=`left`}(e,t,a),!n.bare){let n=wr(t);e.drawImage(ei(t),n.x,n.y,n.w,n.h)}Tr(e,t.pg)}else{if(e.fillStyle=`#fffdf8`,e.fillRect(m.x,m.y,m.w,m.h),e.save(),e.beginPath(),e.rect(m.x,m.y,m.w,m.h),e.clip(),r){let n=t.vb[0]+t.vb[2]/2,i=t.vb[1]+t.vb[3]/2,a=(e,t,r)=>h((e*(1+1/r+.12)-Math.hypot(t.x-n,t.y-i)/1080)*r),s=r.back||0,c=s||1;if((r.col<1||s)&&(e.globalAlpha=c,e.drawImage(ei(t),o.x,o.y,o.w,o.h),e.globalAlpha=1),e.translate(m.x,m.y),e.lineJoin=`round`,s)e.globalAlpha=1-s,function(e,t){let n=e.globalAlpha;e.strokeStyle=`#2a1b20`,e.lineWidth=1.1,e.globalAlpha=n*.62;for(let n of t.regions)e.stroke(n.p);e.globalAlpha=n,e.strokeStyle=`#241318`,e.lineWidth=2.6,e.stroke(t.hp),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#3b2a30`;for(let n of t.regions)e.font=y(h(n.r*1.02,8.5,25),600),e.fillText(n.c+1,n.x,n.y+.5)}(e,t),e.globalAlpha=1;else{for(let n of t.regions){let i=a(r.col,n,5);if(i<=0)continue;let o=a(r.drain,n,4.5);(o>0||i>=1)&&(e.fillStyle=`#fffdf8`,e.fill(n.p,`evenodd`)),o<1&&(e.globalAlpha=i*(1-o),e.fillStyle=e.strokeStyle=t.pal[n.c][1],e.fill(n.p,`evenodd`),e.lineWidth=1.2,e.stroke(n.p)),e.globalAlpha=i*.6,e.strokeStyle=`#2a1b20`,e.lineWidth=1.1,e.stroke(n.p),e.globalAlpha=1}e.globalAlpha=h(r.col*1.5-.3),e.strokeStyle=`#241318`,e.lineWidth=2.6,e.stroke(t.hp);for(let n of t.inks)e.fillStyle=n.k,e.fill(n.p,`evenodd`);if(r.drain>0){e.textAlign=`center`,e.textBaseline=`middle`;for(let n of t.regions){let t=h(a(r.drain,n,4.5)*1.6-.6);t<=0||(e.globalAlpha=t,e.font=y(h(n.r*1.02,8.5,25)*(.86+.14*t),600),e.fillStyle=`#3b2a30`,e.fillText(n.c+1,n.x,n.y+.5))}}e.globalAlpha=1}}else e.translate(m.x,m.y),cr(e,t,{fills:e=>n.f[e]===`1`,nums:!a,thin:a?.6:1});if(e.restore(),e.strokeStyle=`#24131866`,e.lineWidth=2,e.strokeRect(m.x,m.y,m.w,m.h),e.globalAlpha=r?r.bg:1,ni(e,t),e.globalAlpha=1,!r&&a&&!n.hideStamp){let r=Cr(t,n),[i,a,o]=br(t);e.save(),e.translate(i,a),e.rotate(o),e.drawImage(r,-245,-245,490,490),e.restore()}}}function ni(e,t){e.save(),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.lineJoin=`round`,e.strokeStyle=`#fffdf7d0`,e.lineWidth=10,e.fillStyle=`#17383a`,e.font=`58px Marcellus,serif`,e.font=`${Math.min(58,27492/e.measureText(t.name).width)}px Marcellus,serif`,e.strokeText(t.name,104,1456),e.fillText(t.name,104,1456),e.font=`italic 400 26px Figtree,sans-serif`,e.fillStyle=`#3c5a60`,e.lineWidth=7,e.strokeText(t.sci,106,1498),e.fillText(t.sci,106,1498),e.textAlign=`right`,e.font=`400 36px ${S}`,e.fillStyle=`#1c3a3c`,e.lineWidth=9,e.strokeText(t.pg,1040,1456),e.fillText(t.pg,1040,1456),e.restore()}function ri(e,t){e.drawImage(mt(`L`,0),0,0,p.w,p.h),e.fillStyle=`#fffdf7b8`,e.fillRect(100,150,p.w-156,1370),e.fillStyle=`#17383a`,e.textAlign=`left`,e.textBaseline=`alphabetic`,e.font=`58px Marcellus,serif`,e.fillText(`Sellos`,170,104),e.font=`italic 400 25px Figtree,sans-serif`,e.fillStyle=`#7d9296`,e.fillText(`Stamps`,352,104),z.forEach((n,r)=>{let i=218+r%4*236,a=250+(r/4|0)*196,o=t.lv[n.key];if(o?.done)e.save(),e.translate(i,a),e.rotate(br(n)[2]*.7),e.drawImage(Cr(n,o),-100,-100,200,200),e.restore();else{e.strokeStyle=`#34597f66`,e.lineWidth=.9,dt(e,i,a,80,7,32,3,0,b),e.fillStyle=`#3c5a60`,e.textAlign=`center`,e.font=`22px Marcellus,serif`;let t=[];for(let r of n.name.split(` `)){let n=t.length?`${t.at(-1)} ${r}`:``;n&&e.measureText(n).width<128?t[t.length-1]=n:t.push(r)}t.forEach((n,r)=>e.fillText(n,i,a+7+(r-(t.length-1)/2)*25)),e.textAlign=`left`}}),Tr(e,28)}function ii(e,t,n,r,i,a){let o=``;for(let s of t.split(` `))e.measureText(o+s).width>i&&(e.fillText(o.trim(),n,r),r+=a,o=``),o+=s+` `;return e.fillText(o.trim(),n,r),r+a}var ai={foto:null,firma:null};function oi(e,t){let n=t.who,r=p.w,i=p.h,a=`#1c2f36`,o=`#4c6a70`;e.drawImage(mt(`R`,0),0,0,r,i);let s=e.createLinearGradient(0,150,0,1330);s.addColorStop(0,`#fffdf7d0`),s.addColorStop(.75,`#fffdf7b8`),s.addColorStop(1,`#fffdf770`),e.fillStyle=s,e.fillRect(56,176,r-160,1140);let c=z.find(e=>e.key===n.fav)||null,l=z.filter(e=>t.lv[e.key]?.done).length;if(c&&c.vig){let t=c.vig.width/c.vig.height,n=Math.min(296,262*t);e.globalAlpha=.42,e.drawImage(gt(c.vig,n,n/t,[`#1f6e62`,`#2f5f88`]),r-126-n,1228-n/t,n,n/t),e.globalAlpha=1}e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=`#5e0f2a`,e.font=`60px Marcellus,serif`;let u=70;for(let t of`COLOMBIA`)e.fillText(t,u,140),u+=e.measureText(t).width+7;e.textAlign=`right`,e.font=`27px Marcellus,serif`,e.fillText(`Pasaporte`,r-176,112),e.fillText(`para colorear`,r-176,143),e.strokeStyle=`#5e0f2a`,e.lineWidth=2.4,e.beginPath(),e.moveTo(70,168),e.lineTo(r-116,168),e.stroke(),e.lineWidth=.8,e.beginPath(),e.moveTo(70,174),e.lineTo(r-116,174),e.stroke(),e.textAlign=`left`,function(e,t,n,r,i){if(e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),ai.foto){let a=Math.max(r/ai.foto.width,i/ai.foto.height);e.drawImage(ai.foto,t+(r-ai.foto.width*a)/2,n+(i-ai.foto.height*a)/2,ai.foto.width*a,ai.foto.height*a),e.globalCompositeOperation=`saturation`,e.globalAlpha=.82,e.fillStyle=`#808080`,e.fillRect(t,n,r,i),e.globalCompositeOperation=`source-over`,e.globalAlpha=1,e.strokeStyle=`#ffffff2e`,e.lineWidth=.8;for(let i=-20;i<446;i+=7)ut(e,e=>[t+e*r,n+i+6*Math.sin(e*9+i*.05)],0,1,40)}else{let t=e.createLinearGradient(78,212,78,638);t.addColorStop(0,`#e4eaea`),t.addColorStop(1,`#c9d5d6`),e.fillStyle=t,e.fillRect(78,212,332,426),e.save(),e.beginPath(),e.moveTo(76,640),e.bezierCurveTo(78,552.8,117.84,533.63,177.6,212+304.59),e.bezierCurveTo(205.82,505.94,210.8,495.29,78+332*.395,471.86),e.bezierCurveTo(177.6,442.04,78+87.98,399.44,167.64,361.1),e.bezierCurveTo(169.3,297.2,200.84,269.51,244,269.51),e.bezierCurveTo(78+209.16,269.51,318.7,297.2,320.36,361.1),e.bezierCurveTo(322.02,399.44,310.4,442.04,278.86,471.86),e.bezierCurveTo(277.2,495.29,282.18,505.94,310.4,212+304.59),e.bezierCurveTo(370.16,533.63,410,552.8,412,640),e.closePath(),e.clip(),e.fillStyle=`#8fa3a6`,e.fillRect(78,212,332,426),e.strokeStyle=`#5d767a`,e.lineWidth=1.5;for(let t=0;t<426;t+=5.2)ut(e,e=>[78+e*332,212+t+5*Math.sin(e*7+t*.02)],0,1,30);e.restore()}e.restore()}(e,78,212,332,426),e.strokeStyle=`#1c2f3680`,e.lineWidth=1.6,e.strokeRect(78,212,332,426);let d=(t,n,r,i,s,c,l=35)=>{e.fillStyle=o,e.font=`600 20px Figtree,sans-serif`,e.fillText(t,i,s);let u=e.measureText(t).width;e.font=`italic 400 19px Figtree,sans-serif`,e.fillStyle=`#7d9296`,e.fillText(n,i+u+9,s),e.fillStyle=a,r=(r||``).toUpperCase();let d=(t,n)=>(e.font=`700 ${n}px ${S}`,e.measureText(t).width),f=[r];if(d(r,l)>c&&r.includes(` `)){let e=r.split(` `),t=1e9;for(let n=1;n<e.length;n++){let r=e.slice(0,n).join(` `),i=e.slice(n).join(` `),a=Math.max(r.length,i.length);a<t&&(t=a,f=[r,i])}}let p=Math.max(...f.map(e=>d(e,l)));l=Math.min(f[1]?Math.min(l,34):l,l*c/p),e.font=`700 ${l}px ${S}`,r?f.forEach((t,n)=>e.fillText(t,i,s+l+9+n*(l+3))):(e.strokeStyle=`#4c6a7066`,e.lineWidth=1.2,e.setLineDash([3,5]),e.beginPath(),e.moveTo(i,s+l+9),e.lineTo(i+c*.72,s+l+9),e.stroke(),e.setLineDash([]))};d(`Nombre`,`Name`,n.nombre,442,238,278,40),d(`País de origen`,`Country of origin`,bt(n.pais)||n.ciudad,442,364,278),d(`Fecha de nacimiento`,`Date of birth`,(vr(n.nacimiento)||n.cumple||``).replace(/ /g,`\xA0`),442,482,278),d(`Especie favorita`,`Favourite species`,c?c.name:``,442,588,530),e.strokeStyle=`#1c2f3633`,e.lineWidth=1,e.beginPath(),e.moveTo(78,728),e.lineTo(r-126,728),e.stroke(),d(`Expedido`,`Issued`,yr(n.fecha||Date.now()),78,770,330,31),d(`Validez`,`Valid for`,`Solo para jugar`,492,770,480,31),e.fillStyle=o,e.font=`600 20px Figtree,sans-serif`,e.fillText(`Hojas selladas`,78,872),e.fillStyle=a,e.font=`700 31px ${S}`,e.fillText(`${String(l).padStart(2,`0`)}/26`,78,913),z.forEach((n,r)=>{let i=262+r%13*54,a=872+(r/13|0)*50,o=t.lv[n.key]?.done;e.strokeStyle=o?`#17614f`:`#4c6a7070`,e.lineWidth=o?1.1:.9,o?(e.fillStyle=`#17614f24`,e.beginPath(),e.arc(i,a,21,0,b),e.fill(),dt(e,i,a,18.5,3.5,14,4,0,b)):(e.beginPath(),e.arc(i,a,20,0,b),e.stroke()),e.fillStyle=o?`#17614f`:`#4c6a70`,e.font=y(17,700),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(n.pg,i,a+1),e.textAlign=`left`,e.textBaseline=`alphabetic`}),e.strokeStyle=`#1c2f3633`,e.lineWidth=1,e.beginPath(),e.moveTo(78,956),e.lineTo(r-126,956),e.stroke(),ai.firma&&e.drawImage(ai.firma,82,978,440,440*ai.firma.height/ai.firma.width),e.strokeStyle=a,e.lineWidth=1.4,e.beginPath(),e.moveTo(78,1130),e.lineTo(528,1130),e.stroke(),e.fillStyle=o,e.font=`600 20px Figtree,sans-serif`,e.fillText(`Firma del titular`,78,1160),e.fillStyle=`#7d9296`,e.font=`italic 400 19px Figtree,sans-serif`,e.fillText(`Holder's signature`,236,1160),e.fillStyle=`#5e0f2a`,e.font=`600 21px Figtree,sans-serif`,e.fillText(`Recuerdo para jugar. No es un documento oficial ni sirve para viajar.`,78,1272);{let n=ar(t),{x:r,y:i,w:a}=sr;n&&(e.fillStyle=`#fff`,e.fillRect(r,i,a,a),or(e,n,r,i,a),e.strokeStyle=`#1c2f3655`,e.lineWidth=1.4,e.strokeRect(r,i,a,a),e.fillStyle=o,e.font=`600 20px Figtree,sans-serif`,e.textAlign=`right`,e.fillText(`Escanea este avance`,r+a,i+a+26),e.textAlign=`left`)}e.fillStyle=`#fffefa`,e.fillRect(0,1334,r,184),e.strokeStyle=`#1c2f3626`,e.beginPath(),e.moveTo(0,1334),e.lineTo(r,1334),e.moveTo(0,1518),e.lineTo(r,1518),e.stroke();let f=(`COLOREAR<<`+si(n.nombre||`TU NOMBRE`)+`<`.repeat(40)).slice(0,38),m=(`NO<VALIDO<PARA<VIAJAR<<FAUNA<Y<FLORA`+`<`.repeat(40)).slice(0,38);e.fillStyle=`#1d2226`;let h=40;e.font=`400 ${h}px ${S}`,h*=(r-150)/e.measureText(m).width,e.font=`400 ${h}px ${S}`,e.fillText(f,66,1410),e.fillText(m,66,1474),Tr(e,1)}var si=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toUpperCase().replace(/[^A-Z]+/g,`<`).replace(/^<|<$/g,``);function ci(e){e.fillStyle=`#6a1430`,e.fillRect(0,0,p.w,p.h),e.lineWidth=.9,e.strokeStyle=`#e9bf5b38`;for(let t=0;t<120;t++)ut(e,e=>{let n=t*13.4-10;for(let t=0;t<3;t++){let r=n-pt(e,t);r>0&&(n-=[40,34,28][t]*Math.exp(-r/90))}return[e,n]},0,p.w,130)}function li(e){ci(e),e.textAlign=`left`,e.textBaseline=`alphabetic`,e.fillStyle=`#f0cd7c`,e.font=`76px Marcellus,serif`,e.fillText(`Cómo se usa`,100,220),e.strokeStyle=`#e9bf5b`,e.lineWidth=2,e.beginPath(),e.moveTo(100,256),e.lineTo(p.w-100,256),e.stroke();let t=[[`Registra tus datos`,`Nombre, foto y firma, en la hoja de enfrente.`],[`Elige una especie`,`El grabado crece hasta llenar la hoja y se divide en zonas numeradas.`],[`Colorea por números`,`Cada número corresponde a un color de la paleta.`],[`Recibe el sello`,`La hoja terminada queda sellada con lugar y fecha.`],[`Llévala al papel`,`Descárgala en blanco para pintarla, o a color como guía.`],[`Muéstralo`,`Tu código QR, en la hoja de datos, lleva tu avance a quien lo escanee.`]],n=372;for(let[r,i]of t)e.fillStyle=`#fff1d6`,e.font=`44px Marcellus,serif`,e.fillText(r,100,n),e.font=`400 32px Figtree,sans-serif`,e.fillStyle=`#f1d5cb`,n=ii(e,i,100,n+52,860,44)+76}function ui(e){ci(e);let t=p.w,n=t/2,r=z.find(e=>e.key===`jaguar`).vig,i=(n,r)=>{let i=e.createLinearGradient(0,n,t,r);return i.addColorStop(0,`#f6dc97`),i.addColorStop(.5,`#e3b557`),i.addColorStop(1,`#f3d488`),i},a=660*r.height/r.width;e.drawImage(gt(r,660,a,[`#f0cd7c`,`#d9a74a`]),n-330,350-a/2),e.save(),e.fillStyle=`#5c0f29b8`,e.beginPath(),e.ellipse(n,850,470,250,0,0,b),e.fill(),e.translate(n,850),e.scale(1,.54),e.strokeStyle=`#e9bf5b70`,e.lineWidth=1.1,dt(e,0,0,452,22,48,7,0,b),e.strokeStyle=`#e9bf5bb0`,e.lineWidth=1.6,dt(e,0,0,418,5,90,2,0,b),e.restore(),e.textAlign=`center`,e.textBaseline=`alphabetic`,e.fillStyle=`#f7e3c4`,e.font=`italic 400 38px Figtree,sans-serif`,e.fillText(`Idea original de`,n,768),e.fillStyle=i(780,960),e.font=`82px Marcellus,serif`,e.fillText(`Andrea Catalina`,n,862),e.fillText(`Arenas Quesada`,n,952),e.fillStyle=`#f0cd7c`,e.font=`34px Marcellus,serif`,e.fillText(`Fotografías de referencia`,n,1206),e.fillStyle=`#f1d5cb`,e.font=`400 24px Figtree,sans-serif`;let o=1250;for(let t of[`Láminas hechas a partir de fotografías de uso libre, casi todas CC0 o de dominio público, de Wikimedia Commons.`,`Café: Brian Smith, American Bird Conservancy, vía U.S. Fish and Wildlife Service, CC BY 2.0.`,`Rana dardo dorada: Holger Krisp, CC BY 3.0. Gallito de roca: Jerry Thompson, CC BY 2.0.`,`Las tres fueron adaptadas a dibujo. Licencias: creativecommons.org/licenses/by/2.0 y /by/3.0.`])o=ii(e,t,n,o,840,32)+7;e.textAlign=`left`}var di=1e3,fi=1001,pi=1002,mi=1003,hi=1004,gi=1005,_i=1006,vi=1007,yi=1008,bi=1009,xi=1014,Si=1015,Ci=1016,wi=1020,Ti=1023,Ei=1026,ea=1027,ta=2300,na=2301,ra=2302,ia=2400,aa=2401,oa=2402,sa=3e3,ca=3001,la=3200,ua=3201,da=`srgb`,fa=`srgb-linear`,pa=`display-p3`,ma=`display-p3-linear`,ha=`linear`,ga=`srgb`,_a=`rec709`,va=7680,ya=35044,ba=1035,xa=2e3,Sa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Ca=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wa=Math.PI/180,Ta=180/Math.PI;function Ea(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ca[e&255]+Ca[e>>8&255]+Ca[e>>16&255]+Ca[e>>24&255]+`-`+Ca[t&255]+Ca[t>>8&255]+`-`+Ca[t>>16&15|64]+Ca[t>>24&255]+`-`+Ca[n&63|128]+Ca[n>>8&255]+`-`+Ca[n>>16&255]+Ca[n>>24&255]+Ca[r&255]+Ca[r>>8&255]+Ca[r>>16&255]+Ca[r>>24&255]).toLowerCase()}function eo(e,t,n){return Math.max(t,Math.min(n,e))}function to(e,t,n){return(1-n)*e+n*t}function no(e){return!(e&e-1)&&e!==0}function ro(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function io(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ao(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var U=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},W=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oo=new W;function so(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function co(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lo={};function uo(e){e in lo||(lo[e]=!0,console.warn(e))}var fo=new W().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),po=new W().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),mo={[fa]:{transfer:ha,primaries:_a,toReference:e=>e,fromReference:e=>e},[da]:{transfer:ga,primaries:_a,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[ma]:{transfer:ha,primaries:`p3`,toReference:e=>e.applyMatrix3(po),fromReference:e=>e.applyMatrix3(fo)},[pa]:{transfer:ga,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(po),fromReference:e=>e.applyMatrix3(fo).convertLinearToSRGB()}},ho=new Set([fa,ma]),G={enabled:!0,_workingColorSpace:fa,get legacyMode(){return console.warn(`THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150.`),!this.enabled},set legacyMode(e){console.warn(`THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150.`),this.enabled=!e},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!ho.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=mo[t].toReference;return(0,mo[n].fromReference)(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return mo[e].primaries},getTransfer:function(e){return e===``?ha:mo[e].transfer}};function go(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _o(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vo,yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vo===void 0&&(vo=co(`canvas`)),vo.width=e.width,vo.height=e.height;let n=vo.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vo}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=co(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=go(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(go(t[e]/255)*255):t[e]=go(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bo=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=Ea(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(So(r[t].image)):e.push(So(r[t]))}else e=So(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function So(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Co=0,wo=class e extends Sa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fi,i=fi,a=_i,o=yi,s=Ti,c=bi,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=Ea(),this.name=``,this.source=new xo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u==`string`?this.colorSpace=u:(uo(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=u===3001?da:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x-=Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case pi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y-=Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case pi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return uo(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?ca:sa}set encoding(e){uo(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?da:``}};wo.DEFAULT_IMAGE=null,wo.DEFAULT_MAPPING=300,wo.DEFAULT_ANISOTROPY=1;var To=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends Sa{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new To(0,0,e,t),this.scissorTest=!1,this.viewport=new To(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(uo(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?da:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new wo(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ts=class extends wo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=class extends wo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rs=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(eo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(as.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(as.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return is.copy(this).projectOnVector(e),this.sub(is)}reflect(e){return this.sub(is.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},is=new K,as=new rs,os=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cs):cs.fromBufferAttribute(r,t),cs.applyMatrix4(e.matrixWorld),this.expandByPoint(cs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ls.copy(e.boundingBox)),ls.applyMatrix4(e.matrixWorld),this.union(ls)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,cs),cs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),_s.subVectors(this.max,gs),us.subVectors(e.a,gs),ds.subVectors(e.b,gs),fs.subVectors(e.c,gs),ps.subVectors(ds,us),ms.subVectors(fs,ds),hs.subVectors(us,fs);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-hs.z,hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,hs.z,0,-hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-hs.y,hs.x,0];return!bs(t,us,ds,fs,_s)||(t=[1,0,0,0,1,0,0,0,1],!bs(t,us,ds,fs,_s))?!1:(vs.crossVectors(ps,ms),t=[vs.x,vs.y,vs.z],bs(t,us,ds,fs,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ss=[new K,new K,new K,new K,new K,new K,new K,new K],cs=new K,ls=new os,us=new K,ds=new K,fs=new K,ps=new K,ms=new K,hs=new K,gs=new K,_s=new K,vs=new K,ys=new K;function bs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ys.fromArray(e,a);let o=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),s=t.dot(ys),c=n.dot(ys),l=r.dot(ys);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xs=new os,Ss=new K,Cs=new K,ws=class{constructor(e=new K,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ss,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Cs)),this.expandByPoint(Ss.copy(e.center).sub(Cs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ts=new K,Es=new K,ec=new K,tc=new K,nc=new K,rc=new K,ic=new K,ac=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){nc.subVectors(t,e),rc.subVectors(n,e),ic.crossVectors(nc,rc);let a=this.direction.dot(ic),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tc.subVectors(this.origin,e);let s=o*this.direction.dot(rc.crossVectors(tc,rc));if(s<0)return null;let c=o*this.direction.dot(nc.cross(tc));if(c<0||s+c>a)return null;let l=-o*tc.dot(ic);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oc=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/sc.setFromMatrixColumn(e,0).length(),i=1/sc.setFromMatrixColumn(e,1).length(),a=1/sc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lc,e,uc)}lookAt(e,t,n){let r=this.elements;return pc.subVectors(e,t),pc.lengthSq()===0&&(pc.z=1),pc.normalize(),dc.crossVectors(n,pc),dc.lengthSq()===0&&(Math.abs(n.z)===1?pc.x+=1e-4:pc.z+=1e-4,pc.normalize(),dc.crossVectors(n,pc)),dc.normalize(),fc.crossVectors(pc,dc),r[0]=dc.x,r[4]=fc.x,r[8]=pc.x,r[1]=dc.y,r[5]=fc.y,r[9]=pc.y,r[2]=dc.z,r[6]=fc.z,r[10]=pc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=sc.set(r[0],r[1],r[2]).length(),a=sc.set(r[4],r[5],r[6]).length(),o=sc.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],cc.copy(this);let s=1/i,c=1/a,l=1/o;return cc.elements[0]*=s,cc.elements[1]*=s,cc.elements[2]*=s,cc.elements[4]*=c,cc.elements[5]*=c,cc.elements[6]*=c,cc.elements[8]*=l,cc.elements[9]*=l,cc.elements[10]*=l,t.setFromRotationMatrix(cc),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=xa){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xa){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sc=new K,cc=new oc,lc=new K(0,0,0),uc=new K(1,1,1),dc=new K,fc=new K,pc=new K,mc=new oc,hc=new rs,gc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(eo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-eo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(eo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-eo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(eo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-eo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hc.setFromEuler(this),this.setFromQuaternion(hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gc.DEFAULT_ORDER=`XYZ`;var _c=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vc=0,yc=new K,bc=new rs,xc=new oc,Sc=new K,Cc=new K,wc=new K,Tc=new rs,Ec=new K(1,0,0),el=new K(0,1,0),tl=new K(0,0,1),nl={type:`added`},rl={type:`removed`},il=class e extends Sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=Ea(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new gc,r=new rs,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oc},normalMatrix:{value:new W}}),this.matrix=new oc,this.matrixWorld=new oc,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bc.setFromAxisAngle(e,t),this.quaternion.multiply(bc),this}rotateOnWorldAxis(e,t){return bc.setFromAxisAngle(e,t),this.quaternion.premultiply(bc),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(el,e)}rotateZ(e){return this.rotateOnAxis(tl,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(el,e)}translateZ(e){return this.translateOnAxis(tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sc.copy(e):Sc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xc.lookAt(Cc,Sc,this.up):xc.lookAt(Sc,Cc,this.up),this.quaternion.setFromRotationMatrix(xc),r&&(xc.extractRotation(r.matrixWorld),bc.setFromRotationMatrix(xc),this.quaternion.premultiply(bc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(nl)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rl)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xc.multiply(e.parent.matrixWorld)),e.applyMatrix4(xc),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let r=0,i=this.children.length;r<i;r++){let i=this.children[r].getObjectsByProperty(e,t);i.length>0&&(n=n.concat(i))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cc,e,wc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cc,Tc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};il.DEFAULT_UP=new K(0,1,0),il.DEFAULT_MATRIX_AUTO_UPDATE=!0,il.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var al=new K,ol=new K,sl=new K,cl=new K,ll=new K,ul=new K,dl=new K,fl=new K,pl=new K,ml=new K,hl=!1,gl=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),al.subVectors(e,t),r.cross(al);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){al.subVectors(r,t),ol.subVectors(n,t),sl.subVectors(e,t);let a=al.dot(al),o=al.dot(ol),s=al.dot(sl),c=ol.dot(ol),l=ol.dot(sl),u=a*c-o*o;if(u===0)return i.set(-2,-1,-1);let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cl),cl.x>=0&&cl.y>=0&&cl.x+cl.y<=1}static getUV(e,t,n,r,i,a,o,s){return hl===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),hl=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cl),s.setScalar(0),s.addScaledVector(i,cl.x),s.addScaledVector(a,cl.y),s.addScaledVector(o,cl.z),s}static isFrontFacing(e,t,n,r){return al.subVectors(n,t),ol.subVectors(e,t),al.cross(ol).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return al.subVectors(this.c,this.b),ol.subVectors(this.a,this.b),al.cross(ol).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return hl===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),hl=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ll.subVectors(r,n),ul.subVectors(i,n),fl.subVectors(e,n);let s=ll.dot(fl),c=ul.dot(fl);if(s<=0&&c<=0)return t.copy(n);pl.subVectors(e,r);let l=ll.dot(pl),u=ul.dot(pl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ll,a);ml.subVectors(e,i);let f=ll.dot(ml),p=ul.dot(ml);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ul,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return dl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(dl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ll,a).addScaledVector(ul,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_l={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vl={h:0,s:0,l:0},yl={h:0,s:0,l:0};function bl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=da){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=eo(t,0,1),n=eo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bl(i,r,e+1/3),this.g=bl(i,r,e),this.b=bl(i,r,e-1/3)}return G.toWorkingColorSpace(this,r),this}setStyle(e,t=da){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=da){let n=_l[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=da){return G.fromWorkingColorSpace(xl.copy(this),e),Math.round(eo(xl.r*255,0,255))*65536+Math.round(eo(xl.g*255,0,255))*256+Math.round(eo(xl.b*255,0,255))}getHexString(e=da){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.fromWorkingColorSpace(xl.copy(this),t);let n=xl.r,r=xl.g,i=xl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.fromWorkingColorSpace(xl.copy(this),t),e.r=xl.r,e.g=xl.g,e.b=xl.b,e}getStyle(e=da){G.fromWorkingColorSpace(xl.copy(this),e);let t=xl.r,n=xl.g,r=xl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vl),this.setHSL(vl.h+e,vl.s+t,vl.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vl),e.getHSL(yl);let n=to(vl.h,yl.h,t),r=to(vl.s,yl.s,t),i=to(vl.l,yl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xl=new q;q.NAMES=_l;var Sl=0,Cl=class extends Sa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Ea(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wl=class extends Cl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tl=new K,El=new U,eu=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ya,this.updateRange={offset:0,count:-1},this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix4(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyNormalMatrix(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.transformDirection(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=io(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ao(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=io(t,this.array)),t}setX(e,t){return this.normalized&&(t=ao(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=io(t,this.array)),t}setY(e,t){return this.normalized&&(t=ao(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=io(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ao(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=io(t,this.array)),t}setW(e,t){return this.normalized&&(t=ao(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ao(t,this.array),n=ao(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ao(t,this.array),n=ao(n,this.array),r=ao(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ao(t,this.array),n=ao(n,this.array),r=ao(r,this.array),i=ao(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}},tu=class extends eu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nu=class extends eu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ru=class extends eu{constructor(e,t,n){super(new Float32Array(e),t,n)}},iu=0,au=new oc,ou=new il,su=new K,cu=new os,lu=new os,uu=new K,du=class e extends Sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Ea(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(so(e)?nu:tu)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return au.makeRotationFromQuaternion(e),this.applyMatrix4(au),this}rotateX(e){return au.makeRotationX(e),this.applyMatrix4(au),this}rotateY(e){return au.makeRotationY(e),this.applyMatrix4(au),this}rotateZ(e){return au.makeRotationZ(e),this.applyMatrix4(au),this}translate(e,t,n){return au.makeTranslation(e,t,n),this.applyMatrix4(au),this}scale(e,t,n){return au.makeScale(e,t,n),this.applyMatrix4(au),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(su).negate(),this.translate(su.x,su.y,su.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new ru(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cu.setFromBufferAttribute(n),this.morphTargetsRelative?(uu.addVectors(this.boundingBox.min,cu.min),this.boundingBox.expandByPoint(uu),uu.addVectors(this.boundingBox.max,cu.max),this.boundingBox.expandByPoint(uu)):(this.boundingBox.expandByPoint(cu.min),this.boundingBox.expandByPoint(cu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(cu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lu.setFromBufferAttribute(n),this.morphTargetsRelative?(uu.addVectors(cu.min,lu.min),cu.expandByPoint(uu),uu.addVectors(cu.max,lu.max),cu.expandByPoint(uu)):(cu.expandByPoint(lu.min),cu.expandByPoint(lu.max))}cu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uu.fromBufferAttribute(a,t),o&&(su.fromBufferAttribute(e,t),uu.add(su)),r=Math.max(r,n.distanceToSquared(uu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new eu(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new K,l[e]=new K;let u=new K,d=new K,f=new K,p=new U,m=new U,h=new U,g=new K,_=new K;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new K,x=new K,S=new K,C=new K;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new eu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uu.fromBufferAttribute(e,t),uu.normalize(),e.setXYZ(t,uu.x,uu.y,uu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eu(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},fu=new oc,pu=new ac,mu=new ws,hu=new K,gu=new K,_u=new K,vu=new K,yu=new K,bu=new K,xu=new U,Su=new U,Cu=new U,wu=new K,Tu=new K,Eu=new K,ed=new K,td=new K,nd=class extends il{constructor(e=new du,t=new wl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bu.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yu.fromBufferAttribute(s,e),a?bu.addScaledVector(yu,r):bu.addScaledVector(yu.sub(t),r))}t.add(bu)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mu.copy(n.boundingSphere),mu.applyMatrix4(i),pu.copy(e.ray).recast(e.near),mu.containsPoint(pu.origin)===!1&&(pu.intersectSphere(mu,hu)===null||pu.origin.distanceToSquared(hu)>(e.far-e.near)**2)||(fu.copy(i).invert(),pu.copy(e.ray).applyMatrix4(fu),(n.boundingBox===null||pu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rd(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gu),e.getVertexPosition(c,_u),e.getVertexPosition(l,vu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;td.copy(s),td.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(td);return c<n.near||c>n.far?null:{distance:c,point:td.clone(),object:e}}(e,t,n,r,gu,_u,vu,ed);if(u){i&&(xu.fromBufferAttribute(i,s),Su.fromBufferAttribute(i,c),Cu.fromBufferAttribute(i,l),u.uv=gl.getInterpolation(ed,gu,_u,vu,xu,Su,Cu,new U)),a&&(xu.fromBufferAttribute(a,s),Su.fromBufferAttribute(a,c),Cu.fromBufferAttribute(a,l),u.uv1=gl.getInterpolation(ed,gu,_u,vu,xu,Su,Cu,new U),u.uv2=u.uv1),o&&(wu.fromBufferAttribute(o,s),Tu.fromBufferAttribute(o,c),Eu.fromBufferAttribute(o,l),u.normal=gl.getInterpolation(ed,gu,_u,vu,wu,Tu,Eu,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new K,materialIndex:0};gl.getNormal(gu,_u,vu,e.normal),u.face=e}return u}var id=class e extends du{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ru(c,3)),this.setAttribute(`normal`,new ru(l,3)),this.setAttribute(`uv`,new ru(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ad(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function od(e){let t={};for(let n=0;n<e.length;n++){let r=ad(e[n]);for(let e in r)t[e]=r[e]}return t}function sd(e){return e.getRenderTarget()===null?e.outputColorSpace:G.workingColorSpace}var cd={clone:ad,merge:od},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dd=class extends Cl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ad(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fd=class extends il{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new oc,this.projectionMatrix=new oc,this.projectionMatrixInverse=new oc,this.coordinateSystem=xa}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pd=class extends fd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},md=-90,hd=1,gd=class extends il{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pd(md,hd,e,t);r.layers=this.layers,this.add(r);let i=new pd(md,hd,e,t);i.layers=this.layers,this.add(i);let a=new pd(md,hd,e,t);a.layers=this.layers,this.add(a);let o=new pd(md,hd,e,t);o.layers=this.layers,this.add(o);let s=new pd(md,hd,e,t);s.layers=this.layers,this.add(s);let c=new pd(md,hd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_d=class extends wo{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vd=class extends es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(uo(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?da:``),this.texture=new _d(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?_i:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new id(5,5,5),i=new dd({name:`CubemapFromEquirect`,uniforms:ad(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_i),new gd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yd=new K,bd=new K,xd=new W,Sd=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yd.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yd),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xd.getNormalMatrix(e),r=this.coplanarPoint(yd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cd=new ws,wd=new K,Td=class{constructor(e=new Sd,t=new Sd,n=new Sd,r=new Sd,i=new Sd,a=new Sd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xa){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cd)}intersectsSprite(e){return Cd.center.set(0,0,0),Cd.radius=.7071067811865476,Cd.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wd.x=r.normal.x>0?e.max.x:e.min.x,wd.y=r.normal.y>0?e.max.y:e.min.y,wd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ed(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ef(e,t){let n=t.isWebGL2,r=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))},update:function(t,i){if(t.isGLBufferAttribute){let e=r.get(t);(!e||e.version<t.version)&&r.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version});return}t.isInterleavedBufferAttribute&&(t=t.data);let a=r.get(t);a===void 0?r.set(t,function(t,r){let i=t.array,a=t.usage,o=e.createBuffer(),s;if(e.bindBuffer(r,o),e.bufferData(r,i,a),t.onUploadCallback(),i instanceof Float32Array)s=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)s=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else s=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)s=e.SHORT;else if(i instanceof Uint32Array)s=e.UNSIGNED_INT;else if(i instanceof Int32Array)s=e.INT;else if(i instanceof Int8Array)s=e.BYTE;else if(i instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:o,type:s,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version}}(t,i)):a.version<t.version&&(function(t,r,i){let a=r.array,o=r.updateRange;e.bindBuffer(i,t),o.count===-1?e.bufferSubData(i,0,a):(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()}(a.buffer,t,i),a.version=t.version)}}}var tf=class e extends du{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ru(p,3)),this.setAttribute(`normal`,new ru(m,3)),this.setAttribute(`uv`,new ru(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <morphcolor_vertex>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <morphcolor_vertex>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <morphcolor_vertex>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},nf={basic:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:od([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:od([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:od([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:od([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:od([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:od([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:od([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:od([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:od([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distanceRGBA:{uniforms:od([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distanceRGBA_vert,fragmentShader:J.distanceRGBA_frag},shadow:{uniforms:od([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};nf.physical={uniforms:od([nf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var rf={r:0,b:0,g:0};function af(e,t,n,r,i,a,o){let s=new q(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(t,n){t.getRGB(rf,sd(e)),r.buffers.color.setClear(rf.r,rf.g,rf.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,m(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,m(s,c)},render:function(a,h){let g=!1,_=h.isScene===!0?h.background:null;_&&_.isTexture&&(_=(h.backgroundBlurriness>0?n:t).get(_)),_===null?m(s,c):_&&_.isColor&&(m(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new nd(new id(1,1,1),new dd({name:`BackgroundCubeMaterial`,uniforms:ad(nf.backgroundCube.uniforms),vertexShader:nf.backgroundCube.vertexShader,fragmentShader:nf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=G.getTransfer(_.colorSpace)!==ga,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new nd(new tf(2,2),new dd({name:`BackgroundMaterial`,uniforms:ad(nf.background.uniforms),vertexShader:nf.background.vertexShader,fragmentShader:nf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=G.getTransfer(_.colorSpace)!==ga,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}}}function of(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=p(null),l=c,u=!1;function d(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function f(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function p(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function m(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function _(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(){b(),u=!0,l!==c&&(l=c,d(l.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(i,c,f,y,b){let x=!1;if(o){let t=function(t,n,i){let o=i.wireframe===!0,c=s[t.id];c===void 0&&(c={},s[t.id]=c);let l=c[n.id];l===void 0&&(l={},c[n.id]=l);let u=l[o];return u===void 0&&(u=p(r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()),l[o]=u),u}(y,f,c);l!==t&&(l=t,d(l.object)),(x=function(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}(i,y,f,b))&&function(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}(i,y,f,b)}else{let e=c.wireframe===!0;(l.geometry!==y.id||l.program!==f.id||l.wireframe!==e)&&(l.geometry=y.id,l.program=f.id,l.wireframe=e,x=!0)}b!==null&&n.update(b,e.ELEMENT_ARRAY_BUFFER),(x||u)&&(u=!1,function(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;m();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)g(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)h(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)v(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)g(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)h(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)v(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}_()}(i,c,f,y),b!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(b).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e]}},releaseStatesOfGeometry:function(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e.id]},releaseStatesOfProgram:function(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)f(r[e].object),delete r[e];delete n[e.id]}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function sf(e,t,n,r){let i=r.isWebGL2,a;this.setMode=function(e){a=e},this.render=function(t,r){e.drawArrays(a,t,r),n.update(r,a,1)},this.renderInstances=function(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)}}function cf(e,t,n){let r;function i(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let a=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,o=n.precision===void 0?`highp`:n.precision,s=i(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=a||t.has(`WEBGL_draw_buffers`),l=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||t.has(`OES_texture_float`),b=v&&y,x=a?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:x}}function lf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sd,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function uf(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture&&i.isRenderTargetTexture===!1){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new vd(a.height/2);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var df=class extends fd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=4,pf=[.125,.215,.35,.446,.526,.582],mf=20,hf=new df,gf=new q,_f=null,vf=0,yf=0,bf=(1+Math.sqrt(5))/2,xf=1/bf,Sf=[new K(1,1,1),new K(-1,1,1),new K(1,1,-1),new K(-1,1,-1),new K(0,bf,xf),new K(0,bf,-xf),new K(xf,0,bf),new K(-xf,0,bf),new K(bf,xf,0),new K(-bf,xf,0)],Cf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){_f=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_f,vf,yf),e.scissorTest=!1,Tf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_f=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),yf=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Ci,format:Ti,colorSpace:fa,depthBuffer:!1},r=wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-ff+1+pf.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-ff?s=pf[o-e+ff-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new du;h.setAttribute(`position`,new eu(f,3)),h.setAttribute(`uv`,new eu(p,2)),h.setAttribute(`faceIndex`,new eu(m,1)),t.push(h),i>ff&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(mf),i=new K(0,1,0);return new dd({name:`SphericalGaussianBlur`,defines:{n:mf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new nd(this._lodPlanes[0],e);this._renderer.compile(t,hf)}_sceneToCubeUV(e,t,n,r){let i=new pd(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(gf),s.toneMapping=0,s.autoClear=!1;let u=new wl({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new nd(new id,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(gf),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;Tf(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new nd(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Tf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,hf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=Sf[(t-1)%Sf.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new nd(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):mf;m>mf&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mf}`);let h=[],g=0;for(let e=0;e<mf;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Tf(t,3*v*(r>_-ff?r-_+ff:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,hf)}};function wf(e,t,n){let r=new es(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Tf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ef(){return new dd({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:tp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ep(){return new dd({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tp(){return`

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
	`}function np(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let r=t.get(i);return n===null&&(n=new Cf(e)),r=o?n.fromEquirectangular(i,r):n.fromCubemap(i,r),t.set(i,r),r.texture}if(t.has(i))return t.get(i).texture;{let a=i.image;if(o&&a&&a.height>0||s&&a&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(a)){n===null&&(n=new Cf(e));let a=o?n.fromEquirectangular(i):n.fromCubemap(i);return t.set(i,a),i.addEventListener(`dispose`,r),a.texture}return null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function rp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?n(`EXT_color_buffer_float`):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function ip(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(so(n)?nu:tu)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ap(e,t,n,r){let i=r.isWebGL2,a,o,s;this.setMode=function(e){a=e},this.setIndex=function(e){o=e.type,s=e.bytesPerElement},this.render=function(t,r){e.drawElements(a,r,o,t*s),n.update(r,a,1)},this.renderInstances=function(r,c,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,c,o,r*s,l),n.update(c,a,l)}}function op(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function sp(e,t){return e[0]-t[0]}function cp(e,t){return Math.abs(t[1])-Math.abs(e[1])}function lp(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new To,s=[];for(let e=0;e<8;e++)s[e]=[e,0];return{update:function(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*i),g=new ts(h,p,m,i);g.type=Si,g.needsUpdate=!0;let _=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*_;e===!0&&(o.fromBufferAttribute(i,t),h[l+c+0]=o.x,h[l+c+1]=o.y,h[l+c+2]=o.z,h[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),h[l+c+4]=o.x,h[l+c+5]=o.y,h[l+c+6]=o.z,h[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),h[l+c+8]=o.x,h[l+c+9]=o.y,h[l+c+10]=o.z,h[l+c+11]=s.itemSize===4?o.w:1)}}function v(){g.dispose(),a.delete(l),l.removeEventListener(`dispose`,v)}s={count:i,texture:g,size:new U(p,m)},a.set(l,s),l.addEventListener(`dispose`,v)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(cp);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(sp);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}}}function up(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var dp=new wo,fp=new ts,pp=new ns,mp=new _d,hp=[],gp=[],_p=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function bp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hp[i];if(a===void 0&&(a=new Float32Array(i),hp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cp(e,t){let n=gp[t];n===void 0&&(n=new Int32Array(t),gp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2fv(this.addr,t),Sp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xp(n,t))return;e.uniform3fv(this.addr,t),Sp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4fv(this.addr,t),Sp(n,t)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;yp.set(r),e.uniformMatrix2fv(this.addr,!1,yp),Sp(n,r)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;vp.set(r),e.uniformMatrix3fv(this.addr,!1,vp),Sp(n,r)}}function rm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;_p.set(r),e.uniformMatrix4fv(this.addr,!1,_p),Sp(n,r)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2iv(this.addr,t),Sp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3iv(this.addr,t),Sp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4iv(this.addr,t),Sp(n,t)}}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2uiv(this.addr,t),Sp(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3uiv(this.addr,t),Sp(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4uiv(this.addr,t),Sp(n,t)}}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2D(t||dp,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pp,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mp,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fp,i)}function gm(e,t){e.uniform1fv(this.addr,t)}function _m(e,t){let n=bp(t,this.size,2);e.uniform2fv(this.addr,n)}function vm(e,t){let n=bp(t,this.size,3);e.uniform3fv(this.addr,n)}function ym(e,t){let n=bp(t,this.size,4);e.uniform4fv(this.addr,n)}function bm(e,t){let n=bp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xm(e,t){let n=bp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sm(e,t){let n=bp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cm(e,t){e.uniform1iv(this.addr,t)}function wm(e,t){e.uniform2iv(this.addr,t)}function Tm(e,t){e.uniform3iv(this.addr,t)}function Em(e,t){e.uniform4iv(this.addr,t)}function eh(e,t){e.uniform1uiv(this.addr,t)}function th(e,t){e.uniform2uiv(this.addr,t)}function nh(e,t){e.uniform3uiv(this.addr,t)}function rh(e,t){e.uniform4uiv(this.addr,t)}function ih(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||dp,a[e])}function ah(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pp,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mp,a[e])}function sh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fp,a[e])}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=function(e){switch(e){case 5126:return wp;case 35664:return Tp;case 35665:return Ep;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return bm;case 35675:return xm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return eh;case 36294:return th;case 36295:return nh;case 36296:return rh;case 35678:case 36198:case 36298:case 36306:case 35682:return ih;case 35679:case 36299:case 36307:return ah;case 35680:case 36300:case 36308:case 36293:return oh;case 36289:case 36303:case 36311:case 36292:return sh}}(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function fh(e,t){e.seq.push(t),e.map[t.id]=t}function ph(e,t,n){let r=e.name,i=r.length;for(dh.lastIndex=0;;){let a=dh.exec(r),o=dh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fh(n,l===void 0?new ch(s,e,t):new lh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uh(s),fh(n,e)),n=e}}}var mh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ph(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gh=37297,_h=0;function vh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}function yh(e){return e!==``}function bh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(Sh,Th)}var wh=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function Th(e,t){let n=J[t];if(n===void 0){let e=wh.get(t);if(e!==void 0)n=J[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ch(n)}var Eh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(e){return e.replace(Eh,tg)}function tg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ng(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function rg(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),d=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),f=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=n.isWebGL2?``:[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(yh).join(`
`),h=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(yh).join(`
`)).length>0&&(_+=`
`),(v=[m,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(yh).join(`
`)).length>0&&(v+=`
`)):(_=[ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yh).join(`
`),v=[m,ng(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){let t=G.getPrimaries(G.workingColorSpace),n=G.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case fa:case ma:return[r,`LinearTransferOETF`];case da:case pa:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yh).join(`
`)),s=Ch(s),s=bh(s,n),s=xh(s,n),c=Ch(c),c=bh(c,n),c=xh(c,n),s=eg(s),c=eg(c),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=`precision mediump sampler2DArray;
#define attribute in
#define varying out
#define texture2D texture
`+_,v=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=hh(a,a.VERTEX_SHADER,b),C=hh(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g).trim(),r=a.getShaderInfoLog(S).trim(),i=a.getShaderInfoLog(C).trim(),o=!0,s=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=vh(a,S,`vertex`),t=vh(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||i===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:i,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new mh(a,g),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,gh)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_h++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var ig=0,ag=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new og(e),t.set(e,n)),n}},og=class{constructor(e){this.id=ig++,this.code=e,this.usedTimes=0}};function sg(e,t,n,r,i,a,o){let s=new _c,c=new ag,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=nf[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,N=!!a.map,ee=!!a.matcap,te=!!x,ne=!!a.aoMap,re=!!a.lightMap,ie=!!a.bumpMap,ae=!!a.normalMap,oe=!!a.displacementMap,P=!!a.emissiveMap,se=!!a.metalnessMap,ce=!!a.roughnessMap,le=a.anisotropy>0,ue=a.clearcoat>0,de=a.iridescence>0,F=a.sheen>0,fe=a.transmission>0,I=le&&!!a.anisotropyMap,L=ue&&!!a.clearcoatMap,R=ue&&!!a.clearcoatNormalMap,pe=ue&&!!a.clearcoatRoughnessMap,z=de&&!!a.iridescenceMap,B=de&&!!a.iridescenceThicknessMap,me=F&&!!a.sheenColorMap,he=F&&!!a.sheenRoughnessMap,ge=!!a.specularMap,_e=!!a.specularColorMap,V=!!a.specularIntensityMap,ve=fe&&!!a.transmissionMap,ye=fe&&!!a.thicknessMap,be=!!a.gradientMap,xe=!!a.alphaMap,H=a.alphaTest>0,Se=!!a.alphaHash,Ce=!!a.extensions,we=!!y.attributes.uv1,Te=!!y.attributes.uv2,Ee=!!y.attributes.uv3,et=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(et=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fa,map:N,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:f&&oe,emissiveMap:P,normalMapObjectSpace:ae&&a.normalMapType===1,normalMapTangentSpace:ae&&a.normalMapType===0,metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:I,clearcoat:ue,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:pe,iridescence:de,iridescenceMap:z,iridescenceThicknessMap:B,sheen:F,sheenColorMap:me,sheenRoughnessMap:he,specularMap:ge,specularColorMap:_e,specularIntensityMap:V,transmission:fe,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:a.transparent===!1&&a.blending===1,alphaMap:xe,alphaTest:H,alphaHash:Se,combine:a.combine,mapUv:N&&h(a.map.channel),aoMapUv:ne&&h(a.aoMap.channel),lightMapUv:re&&h(a.lightMap.channel),bumpMapUv:ie&&h(a.bumpMap.channel),normalMapUv:ae&&h(a.normalMap.channel),displacementMapUv:oe&&h(a.displacementMap.channel),emissiveMapUv:P&&h(a.emissiveMap.channel),metalnessMapUv:se&&h(a.metalnessMap.channel),roughnessMapUv:ce&&h(a.roughnessMap.channel),anisotropyMapUv:I&&h(a.anisotropyMap.channel),clearcoatMapUv:L&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:B&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:he&&h(a.sheenRoughnessMap.channel),specularMapUv:ge&&h(a.specularMap.channel),specularColorMapUv:_e&&h(a.specularColorMap.channel),specularIntensityMapUv:V&&h(a.specularIntensityMap.channel),transmissionMapUv:ve&&h(a.transmissionMap.channel),thicknessMapUv:ye&&h(a.thicknessMap.channel),alphaMapUv:xe&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ae||le),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:we,vertexUv2s:Te,vertexUv3s:Ee,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(N||xe),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:et,useLegacyLights:e._useLegacyLights,decodeVideoTexture:N&&a.map.isVideoTexture===!0&&G.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Ce&&a.extensions.derivatives===!0,extensionFragDepth:Ce&&a.extensions.fragDepth===!0,extensionDrawBuffers:Ce&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ce&&a.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=nf[t];n=cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new rg(e,n,t,a),l.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:l,dispose:function(){c.dispose()}}}function cg(){let e=new WeakMap;return{get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ug(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dg(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lg),r.length>1&&r.sort(t||ug),i.length>1&&i.sort(t||ug)}}}function fg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dg,e.set(t,[i])):n>=r.length?(i=new dg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var mg=0;function hg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gg(e,t){let n=new pg,r=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new K);let a=new K,o=new oc,s=new oc;return{setup:function(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(hg);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2||e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_FLOAT_1,i.rectAreaLTC2=Y.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_HALF_1,i.rectAreaLTC2=Y.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=mg++)},setupView:function(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:i}}function _g(e,t){let n=new gg(e,t),r=[],i=[];return{init:function(){r.length=0,i.length=0},state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:function(e){n.setup(r,e)},setupLightsView:function(e){n.setupView(r,e)},pushLight:function(e){r.push(e)},pushShadow:function(e){i.push(e)}}}function vg(e,t){let n=new WeakMap;return{get:function(r,i=0){let a=n.get(r),o;return a===void 0?(o=new _g(e,t),n.set(r,[o])):i>=a.length?(o=new _g(e,t),a.push(o)):o=a[i],o},dispose:function(){n=new WeakMap}}}var yg=class extends Cl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=la,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bg=class extends Cl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`;function Cg(e,t,n){let r=new Td,i=new U,a=new U,o=new To,s=new yg({depthPacking:ua}),c=new bg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:xg,fragmentShader:Sg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new du;m.setAttribute(`position`,new eu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new nd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:mi,magFilter:mi};d.map!==null&&d.map.dispose(),d.map=new es(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new es(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),i=n.material;if(Array.isArray(i)){let t=r.groups;for(let c=0,l=t.length;c<l;c++){let l=t[c],u=i[l.materialIndex];if(u&&u.visible){let t=y(n,u,o,s);e.renderBufferDirect(a,null,r,t,n,l)}}}else if(i.visible){let t=y(n,i,o,s);e.renderBufferDirect(a,null,r,t,n,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}}function wg(e,t,n){let r=n.isWebGL2,i=new function(){let t=!1,n=new To,r=null,i=new To(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},a=new function(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}},o=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},s=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new To().fromArray(ne),ae=new To().fromArray(re);function oe(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let P={};P[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(P[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(e.DEPTH_TEST),a.setFunc(3),F(!1),fe(1),se(e.CULL_FACE),de(0);function se(t){l[t]!==!0&&(e.enable(t),l[t]=!0)}function ce(t){l[t]!==!1&&(e.disable(t),l[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)le[103]=e.MIN,le[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(le[103]=e.MIN_EXT,le[104]=e.MAX_EXT)}let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(ce(e.BLEND),m=!1);else if(m===!1&&(se(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(le[n],le[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function F(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function I(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(e.polygonOffset(n,r),O=n,k=r)):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:a,stencil:o},enable:se,disable:ce,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(r,i){let a=f,o=!1;if(r){if((a=d.get(i))===void 0&&(a=[],d.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:de,setMaterial:function(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),F(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),i.setMask(t.colorWrite);let s=t.stencilWrite;o.setTest(s),s&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),I(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:fe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:I,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+A-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=c.get(n);r===void 0&&(r=new WeakMap,c.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=c.get(n).get(t);s.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),s.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),l={},ee=null,te={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),o.reset()}}}function Tg(e,t,n,r,i,a,o){let s=i.isWebGL2,c=i.maxTextures,l=i.maxCubemapSize,u=i.maxTextureSize,d=i.maxSamples,f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap,h,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):co(`canvas`)}function y(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?ro:Math.floor,a=r(i*e.width),o=r(i*e.height);h===void 0&&(h=v(a,o));let s=n?v(a,o):h;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function b(e){return no(e.width)&&no(e.height)}function x(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function S(t){e.generateMipmap(t)}function C(n,r,i,a,o=!1){if(s===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RGBA){let t=o?ha:G.getTransfer(a);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function w(e,t,n){return x(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&O(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}(t),t.isVideoTexture&&m.delete(t)}function D(t){let n=t.target;n.removeEventListener(`dispose`,D),function(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),o.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),o.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}(n)}function O(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],o.memory.textures--}let k=0;function A(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ne(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let j={[di]:e.REPEAT,[fi]:e.CLAMP_TO_EDGE,[pi]:e.MIRRORED_REPEAT},M={[mi]:e.NEAREST,[hi]:e.NEAREST_MIPMAP_NEAREST,[gi]:e.NEAREST_MIPMAP_LINEAR,[_i]:e.LINEAR,[vi]:e.LINEAR_MIPMAP_NEAREST,[yi]:e.LINEAR_MIPMAP_LINEAR},N={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(n,a,o){if(o?(e.texParameteri(n,e.TEXTURE_WRAP_S,j[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,j[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,j[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,M[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,M[a.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(a.wrapS!==1001||a.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,T(a.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,T(a.minFilter)),a.minFilter!==1003&&a.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,N[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let o=t.get(`EXT_texture_filter_anisotropic`);if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1||s===!1&&a.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(a.anisotropy>1||r.get(a).__currentAnisotropy)&&(e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy)}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,E));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(t,i,o){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,i),d=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+o);let f=r.get(d);if(d.version!==f.__version||l===!0){n.activeTexture(e.TEXTURE0+o);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),p=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=function(e){return s?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}(i)&&b(i.image)===!1,h=y(i.image,m,!1,u);h=se(i,h);let g=b(h)||s,_=a.convert(i.format,i.colorSpace),v=a.convert(i.type),T=C(i.internalFormat,_,v,i.colorSpace,i.isVideoTexture);ee(c,i,g);let E,D=i.mipmaps,O=s&&i.isVideoTexture!==!0,k=f.__version===void 0||l===!0,A=w(i,h,g);if(i.isDepthTexture)T=e.DEPTH_COMPONENT,s?T=i.type===1015?e.DEPTH_COMPONENT32F:i.type===1014?e.DEPTH_COMPONENT24:i.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:i.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),i.format===1026&&T===e.DEPTH_COMPONENT&&i.type!==1012&&i.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),i.type=xi,v=a.convert(i.type)),i.format===1027&&T===e.DEPTH_COMPONENT&&(T=e.DEPTH_STENCIL,i.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),i.type=wi,v=a.convert(i.type))),k&&(O?n.texStorage2D(e.TEXTURE_2D,1,T,h.width,h.height):n.texImage2D(e.TEXTURE_2D,0,T,h.width,h.height,0,_,v,null));else if(i.isDataTexture){if(D.length>0&&g){O&&k&&n.texStorage2D(e.TEXTURE_2D,A,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,_,v,E.data):n.texImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,_,v,E.data);i.generateMipmaps=!1}else O?(k&&n.texStorage2D(e.TEXTURE_2D,A,T,h.width,h.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,h.width,h.height,_,v,h.data)):n.texImage2D(e.TEXTURE_2D,0,T,h.width,h.height,0,_,v,h.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){O&&k&&n.texStorage3D(e.TEXTURE_2D_ARRAY,A,T,D[0].width,D[0].height,h.depth);for(let t=0,r=D.length;t<r;t++)E=D[t],i.format===1023?O?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,E.width,E.height,h.depth,_,v,E.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,T,E.width,E.height,h.depth,0,_,v,E.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):O?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,E.width,E.height,h.depth,_,E.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,T,E.width,E.height,h.depth,0,E.data,0,0)}else{O&&k&&n.texStorage2D(e.TEXTURE_2D,A,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],i.format===1023?O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,_,v,E.data):n.texImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,_,v,E.data):_===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):O?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,_,E.data):n.compressedTexImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,E.data)}}else if(i.isDataArrayTexture)O?(k&&n.texStorage3D(e.TEXTURE_2D_ARRAY,A,T,h.width,h.height,h.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,h.width,h.height,h.depth,_,v,h.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,T,h.width,h.height,h.depth,0,_,v,h.data);else if(i.isData3DTexture)O?(k&&n.texStorage3D(e.TEXTURE_3D,A,T,h.width,h.height,h.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,h.width,h.height,h.depth,_,v,h.data)):n.texImage3D(e.TEXTURE_3D,0,T,h.width,h.height,h.depth,0,_,v,h.data);else if(i.isFramebufferTexture){if(k){if(O)n.texStorage2D(e.TEXTURE_2D,A,T,h.width,h.height);else{let t=h.width,r=h.height;for(let i=0;i<A;i++)n.texImage2D(e.TEXTURE_2D,i,T,t,r,0,_,v,null),t>>=1,r>>=1}}}else if(D.length>0&&g){O&&k&&n.texStorage2D(e.TEXTURE_2D,A,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,_,v,E):n.texImage2D(e.TEXTURE_2D,t,T,_,v,E);i.generateMipmaps=!1}else O?(k&&n.texStorage2D(e.TEXTURE_2D,A,T,h.width,h.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,_,v,h)):n.texImage2D(e.TEXTURE_2D,0,T,_,v,h);x(i,g)&&S(c),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function re(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),p=C(o.internalFormat,u,d,o.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,p,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,p,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,r.get(o).__webglTexture,0,oe(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,r.get(o).__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||P(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=oe(n);P(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=oe(n);r&&P(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):P(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=C(o.internalFormat,s,c,o.colorSpace),u=oe(n);r&&P(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,n.width,n.height):P(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,u,l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);{let a=i.__webglFramebuffer;if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,a),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);r.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),A(t.depthTexture,0);let o=r.get(t.depthTexture).__webglTexture,s=oe(t);if(t.depthTexture.format===1026)P(t)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(t.depthTexture.format===1027)P(t)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(e){return Math.min(d,e.samples)}function P(e){let n=r.get(e);return s&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function se(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&(G.getTransfer(r)===`srgb`?s===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=ba,e.minFilter=_i,e.generateMipmaps=!1):n=yo.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=function(){let e=k;return e>=c&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+c),k+=1,e},this.resetTextureUnits=function(){k=0},this.setTexture2D=A,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ne(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ne(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let o=r.get(t);t.version>0&&o.__version!==t.version?function(t,i,o){if(i.image.length!==6)return;let c=te(t,i),u=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+o);let t=G.getPrimaries(G.workingColorSpace),r=i.colorSpace===``?null:G.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=y(i.image[e],!1,!0,l):h[e]=m?i.image[e].image:i.image[e],h[e]=se(i,h[e]);let g=h[0],_=b(g)||s,v=a.convert(i.format,i.colorSpace),T=a.convert(i.type),E=C(i.internalFormat,v,T,i.colorSpace),D=s&&i.isVideoTexture!==!0,O=d.__version===void 0||c===!0,k=w(i,g,_),A;if(ee(e.TEXTURE_CUBE_MAP,i,_),p){D&&O&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let a=A[r];i.format===1023?D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,v,T,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,a.width,a.height,0,v,T,a.data):v===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):D?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,v,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,a.width,a.height,0,a.data)}}}else{A=i.mipmaps,D&&O&&(A.length>0&&k++,n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,h[0].width,h[0].height));for(let t=0;t<6;t++)if(m){D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,v,T,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,h[t].width,h[t].height,0,v,T,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,v,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,i.width,i.height,0,v,T,i.data)}}else{D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,v,T,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,v,T,h[t]);for(let r=0;r<A.length;r++){let i=A[r];D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,v,T,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,v,T,i.image[t])}}}x(i,_)&&S(e.TEXTURE_CUBE_MAP),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(o,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&re(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let c=t.texture,l=r.get(t),u=r.get(c);t.addEventListener(`dispose`,D),t.isWebGLMultipleRenderTargets!==!0&&(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=c.version,o.memory.textures++);let d=t.isWebGLCubeRenderTarget===!0,f=t.isWebGLMultipleRenderTargets===!0,p=b(t)||s;if(d){l.__webglFramebuffer=[];for(let t=0;t<6;t++)if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer[t]=[];for(let n=0;n<c.mipmaps.length;n++)l.__webglFramebuffer[t][n]=e.createFramebuffer()}else l.__webglFramebuffer[t]=e.createFramebuffer()}else{if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer=[];for(let t=0;t<c.mipmaps.length;t++)l.__webglFramebuffer[t]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(f){if(i.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(s&&t.samples>0&&P(t)===!1){let r=f?c:[c];l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];l.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let o=a.convert(i.format,i.colorSpace),s=a.convert(i.type),c=C(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),u=oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,l.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(l.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),ee(e.TEXTURE_CUBE_MAP,c,p);for(let n=0;n<6;n++)if(s&&c.mipmaps&&c.mipmaps.length>0)for(let r=0;r<c.mipmaps.length;r++)re(l.__webglFramebuffer[n][r],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else re(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(c,p)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(f){let i=t.texture;for(let a=0,o=i.length;a<o;a++){let o=i[a],s=r.get(o);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),ee(e.TEXTURE_2D,o,p),re(l.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,0),x(o,p)&&S(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,u.__webglTexture),ee(r,c,p),s&&c.mipmaps&&c.mipmaps.length>0)for(let n=0;n<c.mipmaps.length;n++)re(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,r,n);else re(l.__webglFramebuffer,t,c,e.COLOR_ATTACHMENT0,r,0);x(c,p)&&S(r),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(t){let i=b(t)||s,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(x(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),S(i),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(s&&t.samples>0&&P(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=t.isWebGLMultipleRenderTargets===!0;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(l);let f=u.__ignoreDepthValues!==void 0&&u.__ignoreDepthValues;if(f===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]),f===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[l]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])),d){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=re,this.useMultisampledRTT=P}function Eg(e,t,n){let r=n.isWebGL2;return{convert:function(n,i=``){let a,o=G.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`))===null?null:a.HALF_FLOAT_OES;if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return(a=t.get(`EXT_sRGB`))===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if((a=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((a=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((a=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return(a=t.get(`WEBGL_compressed_texture_etc1`))===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if((a=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((a=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((a=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((a=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`))===null?null:a.UNSIGNED_INT_24_8_WEBGL:e[n]===void 0?null:e[n]}}}var e_=class extends pd{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},t_=class extends il{constructor(){super(),this.isGroup=!0,this.type=`Group`}},n_={type:`move`},r_=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new t_,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new t_,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new t_,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new t_;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},i_=class extends wo{constructor(e,t,n,r,i,a,o,s,c,l){if((l=l===void 0?Ei:l)!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=xi),n===void 0&&l===1027&&(n=wi),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?mi:o,this.minFilter=s===void 0?mi:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},a_=class extends Sa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=t.getContextAttributes(),h=null,g=null,_=[],v=[],y=new pd;y.layers.enable(1),y.viewport=new To;let b=new pd;b.layers.enable(2),b.viewport=new To;let x=[y,b],S=new e_;S.layers.enable(1),S.layers.enable(2);let C=null,w=null;function T(e){let t=v.indexOf(e.inputSource);if(t===-1)return;let n=_[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function E(){r.removeEventListener(`select`,T),r.removeEventListener(`selectstart`,T),r.removeEventListener(`selectend`,T),r.removeEventListener(`squeeze`,T),r.removeEventListener(`squeezestart`,T),r.removeEventListener(`squeezeend`,T),r.removeEventListener(`end`,E),r.removeEventListener(`inputsourceschange`,D);for(let e=0;e<_.length;e++){let t=v[e];t!==null&&(v[e]=null,_[e].disconnect(t))}C=null,w=null,e.setRenderTarget(h),f=null,d=null,u=null,r=null,g=null,M.stop(),n.isPresenting=!1,n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=_[e];return t===void 0&&(t=new r_,_[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=_[e];return t===void 0&&(t=new r_,_[e]=t),t.getGripSpace()},this.getHand=function(e){let t=_[e];return t===void 0&&(t=new r_,_[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(h=e.getRenderTarget(),r.addEventListener(`select`,T),r.addEventListener(`selectstart`,T),r.addEventListener(`selectend`,T),r.addEventListener(`squeeze`,T),r.addEventListener(`squeezestart`,T),r.addEventListener(`squeezeend`,T),r.addEventListener(`end`,E),r.addEventListener(`inputsourceschange`,D),m.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),g=new es(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,a=null,o=null;m.depth&&(o=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=m.stencil?ea:Ei,a=m.stencil?wi:xi);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),g=new es(d.textureWidth,d.textureHeight,{format:Ti,type:bi,depthTexture:new i_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let c=e.properties.get(g);c.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),M.setContext(r),M.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=v.indexOf(n);r>=0&&(v[r]=null,_[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=v.indexOf(n);if(r===-1){for(let e=0;e<_.length;e++)if(e>=v.length){v.push(n),r=e;break}else if(v[e]===null){v[e]=n,r=e;break}if(r===-1)break}let i=_[r];i&&i.connect(n)}}let O=new K,k=new K;function A(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;S.near=b.near=y.near=e.near,S.far=b.far=y.far=e.far,(C!==S.near||w!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,w=S.far);let t=e.parent,n=S.cameras;A(S,t);for(let e=0;e<n.length;e++)A(n[e],t);n.length===2?function(e,t,n){O.setFromMatrixPosition(t.matrixWorld),k.setFromMatrixPosition(n.matrixWorld);let r=O.distanceTo(k),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}(S,y,b):S.projectionMatrix.copy(y.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ta*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,S,t)},this.getCamera=function(){return S},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let j=null,M=new Ed;M.setAnimationLoop(function(t,r){if(l=r.getViewerPose(c||a),p=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let n=!1;t.length!==S.cameras.length&&(S.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(g,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(g))}let o=x[r];o===void 0&&(o=new pd,o.layers.enable(r),o.viewport=new To,x[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(S.matrix.copy(o.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),n===!0&&S.cameras.push(o)}}for(let e=0;e<_.length;e++){let t=v[e],n=_[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}j&&j(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),p=null}),this.setAnimationLoop=function(e){j=e},this.dispose=function(){}}};function o_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s_(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t,n){let r=e.value;if(n[t]===void 0){if(typeof r==`number`)n[t]=r;else{let e=Array.isArray(r)?r:[r],i=[];for(let t=0;t<e.length;t++)i.push(e[t].clone());n[t]=i}return!0}if(typeof r==`number`){if(n[t]!==r)return n[t]=r,!0}else{let e=Array.isArray(n[t])?n[t]:[n[t]],i=Array.isArray(r)?r:[r];for(let t=0;t<e.length;t++){let n=e[t];if(n.equals(i[t])===!1)return n.copy(i[t]),!0}}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0,r=0;for(let e=0,i=t.length;e<i;e++){let i=t[e],a={boundary:0,storage:0},o=Array.isArray(i.value)?i.value:[i.value];for(let e=0,t=o.length;e<t;e++){let t=l(o[e]);a.boundary+=t.boundary,a.storage+=t.storage}if(i.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),i.__offset=n,e>0){r=n%16;let e=16-r;r!==0&&e-a.boundary<0&&(n+=16-r,i.__offset=n)}n+=a.storage}return(r=n%16)>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=r[t];if(c(n,t,a)===!0){let t=n.__offset,r=Array.isArray(n.value)?n.value:[n.value],i=0;for(let a=0;a<r.length;a++){let o=r[a],s=l(o);typeof o==`number`?(n.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+i,n.__data)):o.isMatrix3?(n.__data[0]=o.elements[0],n.__data[1]=o.elements[1],n.__data[2]=o.elements[2],n.__data[3]=o.elements[0],n.__data[4]=o.elements[3],n.__data[5]=o.elements[4],n.__data[6]=o.elements[5],n.__data[7]=o.elements[0],n.__data[8]=o.elements[6],n.__data[9]=o.elements[7],n.__data[10]=o.elements[8],n.__data[11]=o.elements[0]):(o.toArray(n.__data,i),i+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,n.__data)}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var c_=class{constructor(e={}){let{canvas:t=function(){let e=co(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let f=new Uint32Array(4),p=new Int32Array(4),m=null,h=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=da,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let v=this,y=!1,b=0,x=0,S=null,C=-1,w=null,T=new To,E=new To,D=null,O=new q(0),k=0,A=t.width,j=t.height,M=1,N=null,ee=null,te=new To(0,0,A,j),ne=new To(0,0,A,j),re=!1,ie=new Td,ae=!1,oe=!1,P=null,se=new oc,ce=new U,le=new K,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return S===null?M:1}let F=n;function fe(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r158`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),F===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(v.isWebGL1Renderer===!0&&t.shift(),(F=fe(t,e))===null)throw fe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&F instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let I,L,R,pe,z,B,me,he,ge,_e,V,ve,ye,be,xe,H,Se,Ce,we,Te,Ee,et,tt,nt;function rt(){I=new rp(F),L=new cf(F,I,e),I.init(L),et=new Eg(F,I,L),R=new wg(F,I,L),pe=new op(F),z=new cg,B=new Tg(F,I,R,z,L,et,pe),me=new uf(v),he=new np(v),ge=new ef(F,L),tt=new of(F,I,ge,L),_e=new ip(F,ge,pe,tt),V=new up(F,_e,ge,pe),we=new lp(F,L,B),H=new lf(z),ve=new sg(v,me,he,I,L,tt,H),ye=new o_(v,z),be=new fg,xe=new vg(I,L),Ce=new af(v,me,he,R,V,d,s),Se=new Cg(v,V,L),nt=new s_(F,pe,L,R),Te=new sf(F,I,pe,L),Ee=new ap(F,I,pe,L),pe.programs=ve.programs,v.capabilities=L,v.extensions=I,v.properties=z,v.renderLists=be,v.shadowMap=Se,v.state=R,v.info=pe}rt();let it=new a_(v,F);function at(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),y=!0}function ot(){console.log(`THREE.WebGLRenderer: Context Restored.`),y=!1;let e=pe.autoReset,t=Se.enabled,n=Se.autoUpdate,r=Se.needsUpdate,i=Se.type;rt(),pe.autoReset=e,Se.enabled=t,Se.autoUpdate=n,Se.needsUpdate=r,Se.type=i}function st(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ve.releaseProgram(e)}),e.isShaderMaterial&&ve.releaseShaderCache(e))})(e),z.remove(e)}(t)}function lt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vt(e,t,n),e.side=0,e.needsUpdate=!0,vt(e,t,n),e.side=2):vt(e,t,n)}this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=I.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=I.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(A,j,!1))},this.getSize=function(e){return e.set(A,j)},this.setSize=function(e,n,r=!0){it.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(A=e,j=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(A*M,j*M).floor()},this.setDrawingBufferSize=function(e,n,r){A=e,j=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(te)},this.setViewport=function(e,t,n,r){e.isVector4?te.set(e.x,e.y,e.z,e.w):te.set(e,t,n,r),R.viewport(T.copy(te).multiplyScalar(M).floor())},this.getScissor=function(e){return e.copy(ne)},this.setScissor=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),R.scissor(E.copy(ne).multiplyScalar(M).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(e){R.setScissorTest(re=e)},this.setOpaqueSort=function(e){N=e},this.setTransparentSort=function(e){ee=e},this.getClearColor=function(e){return e.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(S!==null){let t=S.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=S.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ce.getClearColor(),r=Ce.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(f[0]=i,f[1]=a,f[2]=o,f[3]=r,F.clearBufferuiv(F.COLOR,0,f)):(p[0]=i,p[1]=a,p[2]=o,p[3]=r,F.clearBufferiv(F.COLOR,0,p))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),be.dispose(),xe.dispose(),z.dispose(),me.dispose(),he.dispose(),V.dispose(),tt.dispose(),nt.dispose(),ve.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,dt),it.removeEventListener(`sessionend`,ft),P&&=(P.dispose(),null),pt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ue),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:fa,c=(r.isMeshStandardMaterial?he:me).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(m=v.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=z.get(r),b=h.state.lights;if(ae===!0&&(oe===!0||e!==w)){let t=e===w&&r.id===C;H.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null?x=!0:y.envMap===c?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==H.numPlanes||y.numIntersection!==H.numIntersection)?x=!0:y.vertexAlphas===l&&y.vertexTangents===u&&y.morphTargets===d&&y.morphNormals===f&&y.morphColors===p&&y.toneMapping===m?L.isWebGL2===!0&&y.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let T=y.currentProgram;x===!0&&(T=vt(r,t,i));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=y.uniforms;if(R.useProgram(T.program)&&(O=D=E=!0),r.id!==C&&(C=r.id,D=!0),E||w!==e){k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,le.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),w!==e&&(w=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(L.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,B),k.setValue(F,`boneTextureSize`,e.boneTextureSize)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0&&L.isWebGL2===!0)&&we.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),D&&(k.setValue(F,`toneMappingExposure`,v.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&ye.refreshFogUniforms(A,a),ye.refreshMaterialUniforms(A,r,M,j,P),mh.upload(F,yt(y),A,B)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mh.upload(F,yt(y),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(L.isWebGL2){let n=e[t];nt.update(n,T),nt.bind(n,T)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return T}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_e.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let g,_=Te;if(c!==null&&(g=ge.get(c),(_=Ee).setIndex(g)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*de()),_.setMode(F.LINES)):_.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*de()),i.isLineSegments?_.setMode(F.LINES):i.isLineLoop?_.setMode(F.LINE_LOOP):_.setMode(F.LINE_STRIP)}else i.isPoints?_.setMode(F.POINTS):i.isSprite&&_.setMode(F.TRIANGLES);if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),h=xe.get(n),h.init(),_.push(h),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),h.setupLights(v._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];lt(a,n,e),r.add(a)}else lt(t,n,e),r.add(t)}}),_.pop(),h=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){z.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}I.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(){pt.stop()}function ft(){pt.start()}let pt=new Ed;function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)h.pushLight(e),e.castShadow&&h.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ie.intersectsSprite(e)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(se);let t=V.update(e),i=e.material;i.visible&&m.push(e,t,i,n,le.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ie.intersectsObject(e))){let t=V.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),le.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(se)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&m.push(e,t,s,n,le.z,o)}}else i.visible&&m.push(e,t,i,n,le.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;h.setupLightsView(n),ae===!0&&H.setGlobalState(v.clippingPlanes,n),a.length>0&&function(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=L.isWebGL2;P===null&&(P=new es(1,1,{generateMipmaps:!0,type:I.has(`EXT_color_buffer_half_float`)?Ci:bi,minFilter:yi,samples:i?4:0})),v.getDrawingBufferSize(ce),i?P.setSize(ce.x,ce.y):P.setSize(ro(ce.x),ro(ce.y));let a=v.getRenderTarget();v.setRenderTarget(P),v.getClearColor(O),(k=v.getClearAlpha())<1&&v.setClearColor(0xffffff,.5),v.clear();let o=v.toneMapping;v.toneMapping=0,gt(e,n,r),B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,_t(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(B.updateMultisampleRenderTarget(P),B.updateRenderTargetMipmap(P)),v.setRenderTarget(a),v.setClearColor(O,k),v.toneMapping=o}(i,a,t,n),r&&R.viewport(T.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&_t(o,t,n,s,c,l)}}function _t(e,t,n,r,i,a){e.onBeforeRender(v,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(v,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=2):v.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(v,t,n,r,i,a)}function vt(e,t,n){t.isScene!==!0&&(t=ue);let r=z.get(e),i=h.state.lights,a=h.state.shadowsArray,o=i.state.version,s=ve.getParameters(e,i.state,a,t,n),c=ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?he:me).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return bt(e,s),u}else s.uniforms=ve.getUniforms(e),e.onBuild(n,s,v),e.onBeforeCompile(s,v),u=ve.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=H.uniform),bt(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function yt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}pt.setAnimationLoop(function(e){ut&&ut(e)}),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){ut=e,it.setAnimationLoop(e),e===null?pt.stop():pt.start()},it.addEventListener(`sessionstart`,dt),it.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(y===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(v,e,t,S),h=xe.get(e,_.length),h.init(),_.push(h),se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ie.setFromProjectionMatrix(se),oe=this.localClippingEnabled,ae=H.init(this.clippingPlanes,oe),m=be.get(e,g.length),m.init(),g.push(m),mt(e,t,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,ee),this.info.render.frame++,ae===!0&&H.beginShadows();let n=h.state.shadowsArray;if(Se.render(n,e,t),ae===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ce.render(m,e),h.setupLights(v._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];ht(m,e,r,r.viewport)}}else ht(m,e,t);S!==null&&(B.updateMultisampleRenderTarget(S),B.updateRenderTargetMipmap(S)),e.isScene===!0&&e.onAfterRender(v,e,t),tt.resetDefaultState(),C=-1,w=null,_.pop(),h=_.length>0?_[_.length-1]:null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(e,t,n){z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=n;let r=z.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||I.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){S=e,b=t,x=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=z.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?B.setupRenderTarget(e):s.__hasExternalTextures&&B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture):(R.bindFramebuffer(F.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=L.isWebGL2&&e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),E.copy(e.scissor),D=e.scissorTest}else T.copy(te).multiplyScalar(M).floor(),E.copy(ne).multiplyScalar(M).floor(),D=re;if(R.bindFramebuffer(F.FRAMEBUFFER,i)&&L.drawBuffers&&r&&R.drawBuffers(e,i),R.viewport(T),R.scissor(E),R.setScissorTest(D),a){let r=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=z.get(e.texture),i=t||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}C=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){R.bindFramebuffer(F.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&et.convert(s)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(I.has(`EXT_color_buffer_half_float`)||L.isWebGL2&&I.has(`EXT_color_buffer_float`));if(c!==1009&&et.convert(c)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(L.isWebGL2||I.has(`OES_texture_float`)||I.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,et.convert(s),et.convert(c),a)}finally{let e=S===null?null:z.get(S).__webglFramebuffer;R.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);B.setTexture2D(t,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,e.x,e.y,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=et.convert(n.format),s=et.convert(n.type);B.setTexture2D(n,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,n.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),R.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(v.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=et.convert(r.format),l=et.convert(r.type),u;if(r.isData3DTexture)B.setTexture3D(r,0),u=F.TEXTURE_3D;else if(r.isDataArrayTexture)B.setTexture2DArray(r,0),u=F.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,r.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,r.unpackAlignment);let d=F.getParameter(F.UNPACK_ROW_LENGTH),f=F.getParameter(F.UNPACK_IMAGE_HEIGHT),p=F.getParameter(F.UNPACK_SKIP_PIXELS),m=F.getParameter(F.UNPACK_SKIP_ROWS),h=F.getParameter(F.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[0]:n.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,g.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,g.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,e.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,e.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?F.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),F.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):F.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),F.pixelStorei(F.UNPACK_ROW_LENGTH,d),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,f),F.pixelStorei(F.UNPACK_SKIP_PIXELS,p),F.pixelStorei(F.UNPACK_SKIP_ROWS,m),F.pixelStorei(F.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&F.generateMipmap(u),R.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){b=0,x=0,S=null,R.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=G.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get physicallyCorrectLights(){return console.warn(`THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead.`),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn(`THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead.`),this.useLegacyLights=!e}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?ca:sa}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?da:fa}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},l_=class extends c_{};l_.prototype.isWebGL1Renderer=!0;var u_=class extends il{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},d_=class extends wo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mi,l=mi,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f_=class extends eu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},p_=new oc,m_=new oc,h_=[],g_=new os,__=new oc,v_=new nd,y_=new ws,b_=class extends nd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new f_(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,__)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,p_),g_.copy(e.boundingBox).applyMatrix4(p_),this.boundingBox.union(g_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,p_),y_.copy(e.boundingSphere).applyMatrix4(p_),this.boundingSphere.union(y_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(v_.geometry=this.geometry,v_.material=this.material,v_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),y_.copy(this.boundingSphere),y_.applyMatrix4(n),e.ray.intersectsSphere(y_)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,p_),m_.multiplyMatrices(n,p_),v_.matrixWorld=m_,v_.raycast(e,h_);for(let e=0,n=h_.length;e<n;e++){let n=h_[e];n.instanceId=i,n.object=this,t.push(n)}h_.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new f_(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`})}},x_=class extends wo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},S_=class e extends du{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=eo(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new U,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ru(a,3)),this.setAttribute(`uv`,new ru(o,2)),this.setAttribute(`normal`,new ru(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},C_=class e extends du{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let e=0;e<r;e++)for(let t=0;t<i;t++){let n=m[t][e],r=m[t+1][e],i=m[t+1][e+1],a=m[t][e+1];l.push(n,r,a),l.push(r,i,a),v+=6}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ru(u,3)),this.setAttribute(`normal`,new ru(d,3)),this.setAttribute(`uv`,new ru(f,2));function _(n){let i=p,a=new U,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},w_=class extends Cl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:``},this.type=`MeshStandardMaterial`,this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},T_=class extends Cl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function E_(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var e1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},t1=class extends e1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ia,endingEnd:ia}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case aa:i=e,o=2*t-n;break;case oa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case aa:a=e,s=2*n-t;break;case oa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},n1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},r1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},i1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E_(t,this.TimeBufferType),this.values=E_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E_(e.times,Array),values:E_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new r1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new n1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new t1(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ra,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};i1.prototype.TimeBufferType=Float32Array,i1.prototype.ValueBufferType=Float32Array,i1.prototype.DefaultInterpolation=na;var a1=class extends i1{};a1.prototype.ValueTypeName=`bool`,a1.prototype.ValueBufferType=Array,a1.prototype.DefaultInterpolation=ta,a1.prototype.InterpolantFactoryMethodLinear=void 0,a1.prototype.InterpolantFactoryMethodSmooth=void 0;var o1=class extends i1{};o1.prototype.ValueTypeName=`color`;var s1=class extends i1{};s1.prototype.ValueTypeName=`number`;var c1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rs.slerpFlat(i,0,a,c-o,a,c,s);return i}},l1=class extends i1{InterpolantFactoryMethodLinear(e){return new c1(this.times,this.values,this.getValueSize(),e)}};l1.prototype.ValueTypeName=`quaternion`,l1.prototype.DefaultInterpolation=na,l1.prototype.InterpolantFactoryMethodSmooth=void 0;var u1=class extends i1{};u1.prototype.ValueTypeName=`string`,u1.prototype.ValueBufferType=Array,u1.prototype.DefaultInterpolation=ta,u1.prototype.InterpolantFactoryMethodLinear=void 0,u1.prototype.InterpolantFactoryMethodSmooth=void 0;var d1=class extends i1{};d1.prototype.ValueTypeName=`vector`;var f1=class extends il{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},p1=class extends f1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(il.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},m1=new oc,h1=new K,g1=new K,_1=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.map=null,this.mapPass=null,this.matrix=new oc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Td,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new To(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;h1.setFromMatrixPosition(e.matrixWorld),t.position.copy(h1),g1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g1),t.updateMatrixWorld(),m1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(m1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},v1=class extends _1{constructor(){super(new pd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ta*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},y1=class extends f1{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(il.DEFAULT_UP),this.updateMatrix(),this.target=new il,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new v1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},b1=RegExp(`[\\[\\]\\.:\\/]`,`g`),x1=`[^\\[\\]\\.:\\/]`,S1=`((?:WC+[\\/:])*)`.replace(`WC`,x1),C1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,x1),w1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,x1),T1=RegExp(`^`+S1+`([^\\[\\]:\\/]+)?`+C1+w1+`$`),E1=[`material`,`materials`,`bones`,`map`],e0=class{constructor(e,t,n){let r=n||t0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},t0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(b1,``)}static parseTrackName(e){let t=T1.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);E1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};t0.Composite=e0,t0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},t0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},t0.prototype.GetterByBindingType=[t0.prototype._getValue_direct,t0.prototype._getValue_array,t0.prototype._getValue_arrayElement,t0.prototype._getValue_toArray],t0.prototype.SetterByBindingTypeAndVersioning=[[t0.prototype._setValue_direct,t0.prototype._setValue_direct_setNeedsUpdate,t0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_array,t0.prototype._setValue_array_setNeedsUpdate,t0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_arrayElement,t0.prototype._setValue_arrayElement_setNeedsUpdate,t0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_fromArray,t0.prototype._setValue_fromArray_setNeedsUpdate,t0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`158`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`158`);var n0=1.42,r0=1.03,i0=1.462,a0=.014,o0=.0036,s0=14,X={anims:new Set,dirty:!0},c0=30*Math.PI/180;function l0(e,t,n,r,i,a=0,o=0){let s=innerHeight,c=Math.min(e.w/r,e.h/(i*Math.cos(a)+.08*Math.sin(a)));return{x:t,z:n,d:s/(2*Math.tan(c0/2)*c),ph:a,az:o,ox:e.x+e.w/2-innerWidth/2,oy:e.y+e.h/2-s/2}}function u0(e,t=1e3,n=w.io){let r={...X.C},i=X.camId=(X.camId||0)+1;return _v(t,t=>{if(X.camId===i)for(let n in e)X.C[n]=g(r[n],e[n],t)},n)}function d0(){let{C:e,cam:t}=X,n=Math.max(0,e.ph+X.py*.1*X.par),r=e.az+X.px*.16*X.par,i=innerWidth,a=innerHeight;t.position.set(e.x+e.d*Math.sin(n)*Math.sin(r),.03+e.d*Math.cos(n),e.z+e.d*Math.sin(n)*Math.cos(r)),t.up.set(-Math.sin(r)*Math.cos(n)*.001+0,0,-1),t.lookAt(e.x,.03,e.z);let o=X.shake;t.setViewOffset(i,a,-e.ox+(o?(Math.random()-.5)*o:0),-e.oy+(o?(Math.random()-.5)*o:0),i,a),t.updateMatrixWorld()}function f0(){let e=innerWidth,t=innerHeight;X.R.setSize(e,t,!1),X.cam.aspect=e/t,X.cam.updateProjectionMatrix(),X.dirty=!0}function p0(e,t,n){let r=new K(e,t,n).project(X.cam);return[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]}function m0(e,t,n=.05){let r=new K(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(X.cam).sub(X.cam.position),i=X.cam.position,a=(n-i.y)/r.y;return[i.x+r.x*a,i.z+r.z*a]}var h0={t:{value:0},nivel:0},g0=7,_0=()=>(g0=g0*16807%0x7fffffff)/0x7fffffff,Z=(e,t)=>e+(t-e)*_0(),v0=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},y0=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return g(g(v0(n,r),v0(n+1,r),o),g(v0(n,r+1),v0(n+1,r+1),o),s)},b0=(e,t)=>y0(e,t)*.55+y0(e*2.1+5,t*2.1+9)*.3+y0(e*4.3+1,t*4.3+3)*.15,x0=new q,S0=(e,t,n)=>(x0.setHSL(e,t,n),[x0.r,x0.g,x0.b]),C0=(e,t,n)=>[g(e[0],t[0],n),g(e[1],t[1],n),g(e[2],t[2],n)],w0=(e,t,n)=>(n=h((n-e)/(t-e)))*n*(3-2*n),T0=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-1.045),Math.max(0,Math.abs(t)-.745)),E0=(e,t)=>{let n=T0(e,t);return w0(.03,1,n)*(.06+.26*b0(e*1.1+3,t*1.1))+.016*w0(0,.2,n)*(y0(e*9,t*9)-.4)},ev=(e,t)=>1-.62*w0(1,2.6,Math.hypot(e*.82,t*1.05)),tv=()=>({P:[],C:[],I:[],v(e,t,n,r){return this.P.push(e,t,n),this.C.push(r[0],r[1],r[2]),this.P.length/3-1}});function nv(e,t){let{x:n=0,y:r=0,z:i=0,yaw:a=0,p0:o=0,p1:s=0,L:c,w:l,nt:u=6,nu:d=2,cup:f=0,ola:p=0,on:m=5,roll:h=0,col:_,gy:v=0}=t,y=n,b=r,x=i,S=null;for(let t=0;t<=u;t++){let n=t/u,r=g(o,s,n),i=a+v*n,C=Math.cos(r),w=[Math.cos(i)*C,Math.sin(r),Math.sin(i)*C];t&&(y+=w[0]*c/u,b+=w[1]*c/u,x+=w[2]*c/u);let T=[-Math.sin(i),0,Math.cos(i)],E=[-Math.cos(i)*Math.sin(r),C,-Math.sin(i)*Math.sin(r)];if(h){let e=Math.cos(h),t=Math.sin(h),n=T;T=T.map((n,r)=>n*e+E[r]*t),E=E.map((r,i)=>r*e-n[i]*t)}let D=l(n)*c,O=[];for(let t=0;t<=d;t++){let r=t/d*2-1,i=r*D*Math.cos(f),a=Math.abs(r)*D*Math.sin(f)+p*c*r*r*Math.sin(n*m*6.28+(r>0?1.3:0));O.push(e.v(y+T[0]*i+E[0]*a,b+T[1]*i+E[1]*a,x+T[2]*i+E[2]*a,_(n,r)))}if(S)for(let t=0;t<d;t++)e.I.push(S[t],O[t],S[t+1],S[t+1],O[t],O[t+1]);S=O}return[y,b,x]}function rv(e,t,n,r,i,a,o=6){let s=null;t.forEach((c,l)=>{let u=t[Math.max(0,l-1)],d=t[Math.min(t.length-1,l+1)],f=new K(d[0]-u[0],d[1]-u[1],d[2]-u[2]).normalize(),p=new K(0,0,1).cross(f);p.lengthSq()<.01&&p.set(1,0,0),p.normalize();let m=f.clone().cross(p),h=l/(t.length-1),_=g(n,r,h),v=C0(i,a,h),y=[];for(let t=0;t<=o;t++){let n=t/o*b,r=Math.cos(n)*_,i=Math.sin(n)*_;y.push(e.v(c[0]+p.x*r+m.x*i,c[1]+p.y*r+m.y*i,c[2]+p.z*r+m.z*i,v))}if(s)for(let t=0;t<o;t++)e.I.push(s[t],y[t],s[t+1],s[t+1],y[t],y[t+1]);s=y})}function iv(e,t,n,r){let i=null;t.forEach((t,a)=>{let o=[];for(let i=0;i<=n;i++){let s=i/n*b,c=r(t[0],t[1],s,a);o.push(e.v(c[0],c[1],c[2],c[3]))}if(i)for(let t=0;t<n;t++)e.I.push(i[t],i[t+1],o[t],i[t+1],o[t+1],o[t]);i=o})}function av(e,t=0){let n=new du;if(n.setAttribute(`position`,new ru(e.P,3)),n.setAttribute(`color`,new ru(e.C,3)),n.setIndex(e.I),n.computeVertexNormals(),t){let e=n.attributes.normal,r=new K;for(let n=0;n<e.count;n++)r.fromBufferAttribute(e,n),r.y<0&&r.negate(),r.y+=t,r.normalize(),e.setXYZ(n,r.x,r.y,r.z)}return n}function ov(e={},t=0,n=!1){let{lam:r,...i}=e,a=r?new T_({vertexColors:!0,side:2,...i}):new w_({vertexColors:!0,side:2,roughness:.6,envMapIntensity:.22,...i});return a.onBeforeCompile=e=>{e.uniforms.uT=h0.t,t&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float vf=uT*1.3+instanceMatrix[3].x*2.3+instanceMatrix[3].z*1.6;float va=max(0.,position.y);
    #else
    float vf=uT*1.1+position.x*1.9+position.z*1.4;float va=max(0.,position.y-.05);
    #endif
    transformed.x+=(sin(vf)+.4*sin(vf*2.7))*va*${t.toFixed(3)};transformed.z+=cos(vf*.8)*va*${(t*.6).toFixed(3)};`)),n&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,J.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)))},a.customProgramCacheKey=()=>`bq`+t+n+!!r,a}var sv=new oc,cv=new rs,lv=new gc,uv=new K,dv=new K;function fv(e,t,n,r,i=!1){if(!r.length)return null;let a=new b_(t,n,r.length);return r.forEach((e,t)=>{cv.setFromEuler(lv.set(e.tx||0,e.yaw||0,e.tz||0,`YXZ`)),sv.compose(uv.set(e.x,e.y,e.z),cv,dv.set(e.s,e.s*(e.sy||1),e.s)),a.setMatrixAt(t,sv),a.setColorAt(t,x0.setRGB(...e.c))}),a.receiveShadow=!0,a.castShadow=i,a.frustumCulled=!1,e.add(a),a}function pv(e){let t=tv(),n=[];for(let e=0;e<=44;e++){let t=e/44*Math.PI;n.push([Math.sin(t),Math.cos(t)])}return iv(t,n,64,(t,n,r)=>{let i=Math.cos(r)*t,a=Math.sin(r)*t,o=.78+.34*b0(i*1.7+e*9+4,a*1.7+n*1.9+7)+.06*y0(i*7+e+20,a*7+n*6+20)+.022*y0(i*22+20,a*22+n*18+20),s=w0(.3,.62,n*.75+.55*(b0(i*2.6+e+9,a*2.6+3)-.32)),c=.05+.16*y0(i*13+40,a*13+n*11+40)*(.6+.7*y0(i*40+9,a*40+n*30+9))+.05*n;return[i*o,n*o*.68,a*o*.88,C0([c,c*.98,c*.9],S0(.25,.5,.035+.12*y0(i*30+9,a*30+9)),s)]}),av(t)}function mv(e,t){let n=tv(),r=(e,t)=>C0(C0([.93,.8,.93],[.74,.44,.78],w0(.35,1,e)*.75+Math.abs(t)*.18),[.8,.86,.62],(1-w0(0,.22,e))*.55),i=(e,t,n)=>C0(e,[.66,.36,.7],Math.abs((t*n%1+1)%1-.5)<.09?.28:0);for(let e of[1.57,3.83,5.59])nv(n,{yaw:-e,y:-.02,p0:.18,p1:-.42,L:1,w:e=>.155*Math.sin(Math.PI*(.13+e*.84))**.8,nt:16,nu:6,cup:.18,col:(e,t)=>i(r(e,t),t,3)});for(let e of[1,-1])nv(n,{yaw:-(1.57+e*1.18),y:.02,p0:.3,p1:-.3,L:1,w:e=>.4*Math.sin(Math.PI*(.05+e*.86))**.72,nt:22,nu:14,cup:.1,ola:.055,on:2.6,col:(e,t)=>i(r(e,t),t,6)});nv(n,{yaw:-4.712,y:.05,p0:.75,p1:-.75,L:.92,w:e=>e<.45?.17+.1*e:.215+.36*Math.sin((e-.45)/.55*2.75)**.8,nt:24,nu:16,cup:.62,ola:.07,on:3.3,col:(e,t)=>{let n=Math.abs(t),r=C0([.9,.72,.88],[.42,.012,.2],w0(.42,.66,e));return r=C0(r,[.95,.62,.06],w0(.24,.4,e)*(1-w0(.5,.64,e))*(1-n*.55)),C0(r,[.86,.52,.8],w0(.93,1,e)*.8+w0(.9,1,n)*.5*w0(.5,.7,e))}}),iv(n,[[.001,.3],[.05,.29],[.07,.22],[.06,.08],[.05,0]],10,(e,t,n)=>[Math.cos(n)*e,t,Math.sin(n)*e-.02,C0([.95,.85,.93],[.8,.45,.75],w0(.2,.3,t))]),sv.compose(uv.set(t.x,t.y,t.z),cv.setFromEuler(lv.set(t.tx||0,t.yaw||0,t.tz||0,`YXZ`)),dv.setScalar(t.s));let a=e.P.length/3,o=new K;for(let t=0;t<n.P.length;t+=3)o.set(n.P[t],n.P[t+1],n.P[t+2]).applyMatrix4(sv),e.P.push(o.x,o.y,o.z);e.C.push(...n.C);for(let t of n.I)e.I.push(t+a)}function hv(e,t,n,r,i,a,o,s){let c=e=>[t+Math.cos(i+s*e*.5)*a*e,n+o*Math.sin(Math.PI*Math.min(1,e*.9+.02)),r+Math.sin(i+s*e*.5)*a*e,i+s*e],l=Z(.235,.28),u=Z(.085,.12);rv(e,Array.from({length:22},(e,t)=>c(t/21)),.011,.002,S0(.12,.4,.08),S0(.22,.5,.18),5);for(let t=0;t<26;t++){let n=.08+.91*t/25,[r,i,o,s]=c(n),d=a*.33*Math.sin(Math.PI*(n*.86+.13))**.85*Z(.94,1.06)+.012,p=1-.35*(1-n);for(let t of[-1,1])nv(e,{x:r,y:i,z:o,yaw:s+t*(1.28-.5*n)+Z(-.04,.04),gy:-t*.18,p0:.22,p1:-.75,L:d,w:e=>.165*(1-e)**.7*(.4+.6*Math.abs(Math.sin(e*Math.PI*9)))+.002,nt:f?18:27,nu:2,cup:.16,roll:Z(-.2,.2),col:(e,t)=>C0(S0(l+.03,.6,u*.6*p),S0(l-.02,.6,(u+.12)*p),Math.abs(t)*.55+e*.4)})}}function gv(){let e=l.veloLienzo,t=X.R,n=[X.book,X.lift.m,X.ao],r=n.map(e=>e.visible),i=X.bajo.scale.y;n.forEach(e=>e.visible=!1),X.bajoD.visible=!0,X.bajo.scale.y=1,d0(),t.shadowMap.needsUpdate=!0,t.render(X.sc,X.cam);let a=Math.min(900,innerWidth),o=a*innerHeight/innerWidth;e.width=a,e.height=o,e.getContext(`2d`).drawImage(t.domElement,0,0,a,o),n.forEach((e,t)=>e.visible=r[t]),X.bajoD.visible=!1,X.bajo.scale.y=i,t.shadowMap.needsUpdate=!0,t.render(X.sc,X.cam)}function _v(e,t,n=w.io,r=0){return C&&(e=Math.min(e,1)),new Promise(i=>{let a={t0:null,ms:e,fn:t,e:n,delay:C?0:r,ok:i};X.anims.add(a)})}var vv=e=>_v(e,()=>{},w.l),yv=45,bv=45,xv=60,Sv=[],Cv=(()=>{let e=null,t=()=>{if(!V.snd)return null;try{(e||=new(window.AudioContext||window.webkitAudioContext)).state===`suspended`&&e.resume()}catch{return null}return e},n=(e,t,n,r,i,a=.8)=>{let o=e.sampleRate*t,s=e.createBuffer(1,o,e.sampleRate),c=s.getChannelData(0);for(let e=0;e<o;e++)c[e]=(Math.random()*2-1)*Math.sin(Math.PI*e/o)**1.4;let l=e.createBufferSource(),u=e.createBiquadFilter(),d=e.createGain();l.buffer=s,u.type=`bandpass`,u.Q.value=a,u.frequency.setValueAtTime(n,e.currentTime),u.frequency.exponentialRampToValueAtTime(r,e.currentTime+t),d.gain.value=i,l.connect(u).connect(d).connect(e.destination),l.start()},r=(e,t,n,r,i=`sine`,a=0,o)=>{let s=e.createOscillator(),c=e.createGain(),l=e.currentTime+a;s.type=i,s.frequency.setValueAtTime(t,l),o&&s.frequency.exponentialRampToValueAtTime(o,l+n),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(r,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c).connect(e.destination),s.start(l),s.stop(l+n+.02)},i=[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36,38,40,43];return{flip(e){let r=t();r&&n(r,e?.34:.42,e?500:900,e?260:3200,e?.22:.16)},pop(e){let n=t();n&&r(n,262*2**(i[e%i.length]/12),.16,.09,`triangle`)},no(){let e=t();e&&r(e,190,.12,.07,`square`,0,140)},done(){let e=t();e&&[0,4,7,12].forEach((t,n)=>r(e,523*2**(t/12),.35,.08,`triangle`,n*.07))},stamp(){let e=t();e&&(r(e,150,.22,.6,`sine`,0,48),n(e,.09,1400,500,.5,.5))},pen(){let e=t();e&&n(e,.25,2600,1500,.07,1.5)}}})(),wv=class{constructor(e,t,n,r,i,a,o){this.W=e,this.H=t,this.th=r,this.t=0,this.base=0,this.bump=0,this.bend=0,this.lift=0;let s=[];for(let t=0;t<=i;t++)s.push(t/i*(e-n));for(let t=1;t<=6;t++)s.push(e-n+n*Math.sin(t/6*Math.PI/2));this.s=s,this.rows=a;let c=s.length,l=a+1,u=c*l;this.n=c,this.hz=s.map(r=>{let i=r-(e-n);return t/2-(i>0?n-Math.sqrt(Math.max(0,n*n-i*i)):0)});let d=[];for(let e=0;e<c;e++)d.push([e,0]);for(let e=1;e<l;e++)d.push([c-1,e]);for(let e=c-2;e>=0;e--)d.push([e,l-1]);this.rim=d;let f=u*2+d.length*2,p=this.g=new du;p.setAttribute(`position`,new eu(new Float32Array(f*3),3));let m=new Float32Array(f*2),h=[];for(let n=0;n<l;n++)for(let r=0;r<c;r++){let i=n*c+r,o=.5-(-this.hz[r]+2*this.hz[r]*n/a)/t,l=s[r]/e;m.set([l,o],i*2),m.set([1-l,o],(u+i)*2)}p.setAttribute(`uv`,new eu(m,2));for(let e=0;e<a;e++)for(let t=0;t<c-1;t++){let n=e*c+t,r=n+c;h.push(n,r,n+1,n+1,r,r+1)}let g=h.length;for(let e=0;e<g;e+=3)h.push(u+h[e],u+h[e+2],u+h[e+1]);for(let e=0;e<d.length-1;e++){let t=u*2+e*2;h.push(t,t+2,t+1,t+1,t+2,t+3)}p.setIndex(h),p.addGroup(0,g,0),p.addGroup(g,g,1),p.addGroup(g*2,(d.length-1)*6,2),this.N=u,this.mesh=new nd(p,o),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.up()}up(){let e=`${this.t},${this.base},${this.bump},${this.bend},${this.lift}`;if(e===this.estado)return;this.estado=e;let{s:t,n,rows:r,hz:i,N:a,th:o,W:s}=this,c=this.g.attributes.position.array,l=this.t,u=new Float32Array(n),d=new Float32Array(n),f=new Float32Array(n);for(let e=0;e<=r;e++){let p=h(l+.11*this.bend*Math.sin(Math.PI*l)*(.5-e/r)),m=Math.PI*p,g=this.bend*Math.sin(2*Math.PI*p),_=Math.cos(m),v=0,y=0,b=null;for(let e=0;e<n;e++){let n=t[e]/s,r=m+g*n*1.05+this.bump*Math.exp(-t[e]/.055)*_+this.lift*n*n*2.2*(l<.5?1:-1);if(e){let n=t[e]-t[e-1],i=(r+b)/2;v+=Math.cos(i)*n,y+=Math.sin(i)*n}b=r,u[e]=v,d[e]=Math.max(y,0),f[e]=r}for(let t=0;t<n;t++){let s=e*n+t,l=-i[t]+2*i[t]*e/r,p=-Math.sin(f[t])*o/2,m=Math.cos(f[t])*o/2,h=d[t]+this.base;c[s*3]=u[t]+p,c[s*3+1]=h+m,c[s*3+2]=l,c[(a+s)*3]=u[t]-p,c[(a+s)*3+1]=h-m,c[(a+s)*3+2]=l}}this.rim.forEach(([e,t],r)=>{let i=t*n+e,o=a*2+r*2;for(let e=0;e<3;e++)c[o*3+e]=c[i*3+e],c[(o+1)*3+e]=c[(a+i)*3+e]}),this.g.attributes.position.needsUpdate=!0,this.g.computeVertexNormals(),X.dirty=!0}};function Tv(e){let t=f?.7:.93,n=p.w*t,r=p.h*t,i=e===`D`,a=[_(n,r),_(n,r),_(n,r),_(n,r)],[o,s,c,l]=a.map(e=>{let i=e.getContext(`2d`);return i.fillStyle=`#000`,i.fillRect(0,0,n,r),i.scale(t,t),i.strokeStyle=i.fillStyle=`#fff`,i.lineJoin=`round`,i}),u=e===`R`,d=e=>u?p.w-e:e,m=e=>gt(e.vig,e.vig.width,e.vig.height,[`#000`,`#000`]),h=e=>{let t=Math.round((e%1+1)%1*255);return`rgb(${t},${t},${t})`},g=e=>e.vigW=e.vigW||gt(e.vig,e.vig.width,e.vig.height,[`#fff`,`#fff`]),v=e=>z.find(t=>t.key===e),y=(e,t,n,r,i,a)=>{let o=v(t),s=o.vig.width/o.vig.height,c=s>1?i:i*s,l=c/s;e.globalAlpha=a,e.drawImage(g(o),n-c/2,r-l/2,c,l),e.globalAlpha=1},x=s.createLinearGradient(0,0,p.w,p.h);for(let e=0;e<=8;e++)x.addColorStop(e/8,h(e%2?.62:.2));s.fillStyle=x,s.fillRect(0,0,p.w,p.h);let S=i?1310:1080,C=i?.3:.52;o.save(),o.beginPath(),o.rect(0,0,p.w,S),o.clip(),o.globalAlpha=C,o.lineWidth=1.5;for(let e=-6;e<34;e++)ut(o,t=>[t,e*56+34*Math.sin(t/88+e*.55)+18*Math.sin(t/41-e*.3)],0,p.w,150);o.restore(),c.save(),c.beginPath(),c.rect(0,0,p.w,S),c.clip(),c.globalAlpha=C,c.lineWidth=1.5;for(let e=-6;e<34;e++)ut(c,t=>[t,e*56-34*Math.sin(t/88+e*.55)+18*Math.sin(t/41+e*.3)],0,p.w,150);c.restore();let w=[`condor`,`orquidea`,`jaguar`,`colibri`,`palma`,`rana`],T=[`mariposas`,`guacamaya`,`titi`,`tucan`,`flamenco`,`anturios`],E=d(i?128:300),D=i?606:352,O=i?104:196;for(let e=0,t=0;e<6;e++)for(let n=0;n<5;n++,t++){let r=130+n*215+e%2*107,a=140+e*182;if(r>p.w-(i?150:50)||a>S-90||Math.hypot(r-E,a-D)<O+78||Math.abs(r-d(54))<105&&!i)continue;let l=i?.34:.72;(t%2?c:o).lineWidth=2;let u=t%2?c:o;s.fillStyle=h(.13*t+.1),s.beginPath(),s.arc(r,a,74,0,b),s.fill(),y(u,(t%2?T:w)[(n+e*2)%6],r,a,128,l),u.globalAlpha=l*.8,u.lineWidth=1.3;for(let e of[70,74])u.beginPath(),u.arc(r,a,e,0,b),u.stroke();u.globalAlpha=1}{let e=i?1046:d(56),t=i?212:168,n=i?1296:990,r=r=>{r.fillStyle=`#000`,r.fillRect(e-32-6,t-6,76,n-t+12),r.fillStyle=`#fff`};r(o),r(c),o.globalAlpha=.8,o.fillRect(e-32,t,64,n-t),c.globalAlpha=.8,c.fillRect(e-32,t,64,n-t),o.globalAlpha=c.globalAlpha=1;let a=Math.round((n-t)/62),u=(n-t)/a;for(let n=0;n<a;n++){let r=t+(n+.5)*u;for(let t=-1;t<=1;t+=2)for(let i=0;i<4;i++){s.fillStyle=h(n*.09+i*.1+(t>0?.38:0)),s.beginPath();let a=1-i*.25;s.moveTo(e,r-u/2*a),s.lineTo(e+t*64/2*a,r),s.lineTo(e,r+u/2*a),s.fill()}for(let t of[o,c])t.strokeStyle=`#000`,t.lineWidth=1.6,t.beginPath(),t.moveTo(e,r-u/2),t.lineTo(e+32,r),t.lineTo(e,r+u/2),t.lineTo(e-32,r),t.closePath(),t.stroke(),t.strokeStyle=`#fff`}l.save(),l.translate(e,(t+n)/2),l.rotate(-Math.PI/2),l.font=`38px Marcellus,serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.beginPath(),l.rect(-(n-t)/2,-32,n-t,64),l.clip(),l.fillText(`COLOMBIA   FAUNA Y FLORA   `.repeat(4),0,2),l.restore()}for(let e of[o,c])e.fillStyle=`#000`,e.beginPath(),e.arc(E,D,O*1.07,0,b),e.fill(),e.fillStyle=`#fff`;for(let e=0;e<72;e++){let t=e/72*b,n=(e+1.05)/72*b;s.fillStyle=h(e/12),s.beginPath(),s.arc(E,D,O*1.05,t,n),s.arc(E,D,O*.86,n,t,!0),s.fill(),s.fillStyle=h(-e/9+.4),s.beginPath(),s.arc(E,D,O*.86,t,n),s.arc(E,D,O*.62,n,t,!0),s.fill()}x=s.createRadialGradient(E,D,0,E,D,O*.62);for(let e=0;e<=5;e++)x.addColorStop(e/5,h(.4+.05*e));s.fillStyle=x,s.beginPath(),s.arc(E,D,O*.62,0,b),s.fill(),[o,c].forEach((e,t)=>{let n=t?96:120;e.lineWidth=O*.016;for(let r=0;r<n;r++){let i=r/n*b;e.globalAlpha=1,e.beginPath(),e.moveTo(E+Math.cos(i)*O*.9,D+Math.sin(i)*O*.9),e.lineTo(E+Math.cos(i+(t?-.05:.05))*O*1.02,D+Math.sin(i+(t?-.05:.05))*O*1.02),e.stroke()}e.lineWidth=O*.012;for(let t of[1.045,.885,.63])e.beginPath(),e.arc(E,D,O*t,0,b),e.stroke();e.globalAlpha=.74,e.beginPath(),e.arc(E,D,O*.88,0,b),e.arc(E,D,O*.64,0,b,!0),e.fill(),e.globalAlpha=1,e.lineWidth=O*.0095,dt(e,E,D,O*.755,O*.1,t?18:24,8,0,b),e.globalAlpha=.86,e.beginPath(),e.arc(E,D,O*.62,0,b),e.fill(),e.globalAlpha=1});{let t=v(i?`orquidea`:e===`L`?`condor`:`orquidea`),n=t.vig.width/t.vig.height,r=O*(n>1?1.1:1.12*n),a=r/n;l.lineWidth=O*.006,l.globalAlpha=.55;for(let e=0;e<120;e++){let t=e/90*b;l.beginPath(),l.moveTo(E+Math.cos(t)*O*.52,D+Math.sin(t)*O*.52),l.lineTo(E+Math.cos(t)*O*.61,D+Math.sin(t)*O*.61),l.stroke()}l.globalAlpha=1;for(let e=0;e<14;e++){let n=e/14*b,i=O*.022;l.drawImage(m(t),E-r/2+Math.cos(n)*i,D-a/2+Math.sin(n)*i,r,a)}l.drawImage(g(t),E-r/2,D-a/2,r,a),l.drawImage(g(t),E-r/2,D-a/2,r,a);let o=i?`COLOMBIA · FAUNA Y FLORA · `:`FAUNA Y FLORA DE COLOMBIA · PASAPORTE PARA COLOREAR · `,s=o.length;l.font=`${O*(i?.17:.135)}px Marcellus,serif`,l.textAlign=`center`,l.textBaseline=`middle`;for(let e=0;e<s;e++){let t=e/s*b-Math.PI/2;l.save(),l.translate(E+Math.cos(t)*O*.755,D+Math.sin(t)*O*.755),l.rotate(t+Math.PI/2),l.fillText(o[e],0,0),l.restore()}l.lineWidth=O*.014;for(let e of[.635,.875])l.beginPath(),l.arc(E,D,O*e,0,b),l.stroke()}if(i)for(let e of[o,c,l])e.fillStyle=`#000`,e.fillRect(sr.x-6,sr.y-6,sr.w+12,sr.w+12);let k=a[0].width,A=a[0].height,j=[o,s,c,l].map(e=>e.getImageData(0,0,k,A).data),M=new Uint8Array(k*A*4);for(let e=0;e<M.length;e++)M[e]=j[e&3][e&-4];let N=new d_(M,k,A);return N.flipY=!0,N.generateMipmaps=!0,N.minFilter=yi,N.magFilter=_i,N.anisotropy=8,N.needsUpdate=!0,a.forEach(e=>{e.width=e.height=0}),N}function Ev(){let e=X.leaf,t=e[0].t;e.forEach((e,n)=>{e.base=g(n===0?a0+o0*(s0+.6)+a0/2:a0+(s0-n)*o0+o0*.6,n===0?a0/2:a0+(n-1)*o0+o0*.6,e.t),e.bump=n?.42*h(t*1.4-.3):0,e.bend=n?.95:0,e.up()});let n=Math.max(a0/2,e[0].base/2+a0*.25);X.spine.scale.set(g(.018,.001,t),n,1),X.spine.position.set(0,n,0),X.spine.visible=t<.98,X.ao.scale.set(g(1.62,2.9,t),2.1,1),X.ao.position.set(g(.54,.02,t),.004,.03),X.bajo.scale.y=g(1,.04,w.io(h(t*1.8-.75))),X.dirty=!0}function ey(e){let t=X.leaf,n=t.map((t,n)=>[t,+(n<e)]).filter(([e,t])=>Math.abs(e.t-t)>.001);if(!n.length)return Promise.resolve();let r=n[0][1]===1?n:n.reverse(),i=r.length>1,a=i?760:900;return Promise.all(r.map(([e,n],o)=>{let s=e.t,c=o*(i?Math.min(95,700/r.length):0);return C||setTimeout(()=>Cv.flip(e===t[0]),c),e.lift=0,_v(a*Math.max(.45,Math.abs(n-s)),t=>{e.t=g(s,n,t),Ev()},w.io,c)}))}function ty(){let e=new u_,t=(t,n,r,i,a,o,s)=>{let c=new nd(new tf(r,i),new wl({color:new q(t).multiplyScalar(n),side:2}));c.position.set(a,o,s),c.lookAt(0,0,0),e.add(c)};e.background=new q(`#4a5238`),t(`#fff`,7,3,2,-3,5,-3),t(`#ffe2b0`,4,2,4,5,3,1),t(`#e6e2b0`,2.2,6,1,0,4,5),t(`#1d2a18`,1,8,8,0,-5,0);let n=new Cf(X.R);X.sc.environment=n.fromScene(e,.03).texture,n.dispose()}var ny={};function ry(e,t=!0){let n=new x_(e);return t&&(n.colorSpace=da),n.anisotropy=Math.min(8,X.R.capabilities.getMaxAnisotropy()),n}var iy=e=>e===1?1500:f?820:1100;function ay(e){let t=X.pm[e];if(!t)return;let n=ny[e];if(!n){let r=iy(e),i=_(r,r*p.h/p.w);n=ny[e]={cv:i,t:ry(i)},t.map=n.t,t.needsUpdate=!0}let r=n.cv.getContext(`2d`);r.setTransform(n.cv.width/p.w,0,0,n.cv.height/p.h,0,0);let i=1;if(e===1)oi(r,V);else if(e===28)ri(r,V),i=0;else{let t=z[e-2],n=H(t);ti(r,t,n),n.open&&(i=0)}t.userData.s.value=i,n.t.needsUpdate=!0,X.dirty=!0}function oy(e){let t=e?Math.floor(e/2)*2:0;for(let n=1;n<=28;n++){let r=Math.abs(n-t)<=3||e===0&&n<2;r&&!ny[n]?ay(n):!r&&ny[n]&&Math.abs(n-t)>5?(ny[n].t.dispose(),delete ny[n],X.pm[n].map=X.blank,X.pm[n].needsUpdate=!0):!ny[n]&&X.pm[n].map!==X.blank&&(X.pm[n].map=X.blank,X.pm[n].needsUpdate=!0)}}function sy(){let[e,t,n]=function(e){let t=()=>{let e=_(p.w*.94,p.h*.94),t=e.getContext(`2d`);return t.scale(.94,.94),[e,t]},[n,r]=t(),[i,a]=t(),[o,s]=t(),c=p.w,l=p.h;r.fillStyle=`#5e0f2a`,r.fillRect(0,0,c,l),a.fillStyle=`rgb(0,150,0)`,a.fillRect(0,0,c,l),s.fillStyle=`#808080`,s.fillRect(0,0,c,l);let u=9,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<15e3;e++){let t=d()*c,n=d()*l,i=1+d()*3.4;s.fillStyle=d()>.5?`#9090905c`:`#6a6a6a5c`,s.beginPath(),s.ellipse(t,n,i*1.5,i,d()*3,0,7),s.fill(),e%4==0&&(r.fillStyle=d()>.5?`#7a1a3a22`:`#3f081a30`,r.beginPath(),r.arc(t,n,i*1.6,0,7),r.fill())}let f=e=>{for(let[t,n]of[[r,`#e9bf5b`],[a,`rgb(0,72,255)`],[s,`#d6d6d6`]])t.fillStyle=t.strokeStyle=n,e(t,n)},m=(e,t,n,r,i,a=0)=>{e.font=i,e.textBaseline=`alphabetic`,e.textAlign=`left`;let o=0;for(let n of t)o+=e.measureText(n).width+a;o-=a;let s=n-o/2;for(let n of t)e.fillText(n,s,r),s+=e.measureText(n).width+a},h=z.find(e=>e.key===`orquidea`).vig;return f((e,t)=>{m(e,`COLOMBIA`,c/2,300,`104px Marcellus,serif`,16);let n=430*h.height/h.width;e.drawImage(gt(h,430,n,[t,t]),c/2-215,430),e.lineWidth=5,e.beginPath(),e.arc(c/2,430+n/2,300,0,7),e.stroke(),e.lineWidth=2,e.beginPath(),e.arc(c/2,430+n/2,284,0,7),e.stroke(),m(e,`PASAPORTE`,c/2,1090,`88px Marcellus,serif`,14),m(e,`para colorear`,c/2,1160,`50px Marcellus,serif`,3),e.save(),e.translate(c/2,1270),e.rotate(-.5),e.lineWidth=5,e.strokeRect(-62,-14,88,28),e.beginPath(),e.moveTo(26,-14),e.lineTo(62,0),e.lineTo(26,14),e.stroke(),e.beginPath(),e.moveTo(50,-5),e.lineTo(64,0),e.lineTo(50,5),e.fill(),e.fillRect(-78,-14,12,28),e.restore()}),e.who.nombre&&f(t=>{let n=e.who.nombre.toUpperCase(),r=40;t.font=`${r}px Marcellus,serif`;let i=t.measureText(n).width+n.length*4;i>760&&(r*=760/i),m(t,n,c/2,1424,`${r}px Marcellus,serif`,4),t.fillRect(c/2-130,1366,260,2)}),[n,i,o]}(V),r=X.coverM;[r.map,r.metalnessMap,r.bumpMap].forEach(e=>e&&e.dispose()),r.map=ry(e),r.metalnessMap=r.roughnessMap=ry(t,!1),r.bumpMap=ry(n,!1),r.needsUpdate=!0,X.dirty=!0}var cy=Math.PI/180,ly=14*cy,uy=25e3,dy=.012,fy=.15,py=6e3,my=1200,hy=navigator.maxTouchPoints>0&&matchMedia(`(pointer:coarse)`).matches,gy=globalThis.DeviceOrientationEvent?.requestPermission;function _y([e,t,n],r){let i=r*cy,a=e*Math.cos(i)-t*Math.sin(i),o=e*Math.sin(i)+t*Math.cos(i);return{lado:Math.asin(h(a,-1,1)),frente:Math.atan2(-o,-n)}}var vy=e=>Math.atan2(Math.sin(e),Math.cos(e));function yy(e,t,n){let r=vy(e-t),i=r-h(r,-ly,ly),a=t+i+(r-i)*Math.min(1,n/uy);return{centro:a,valor:h(vy(e-a)/ly,-1,1)}}var by=null,xy=0,Sy=0,Cy=!1,wy=null,Ty=0,Ey=0,e2=()=>a().inclinacion===`activa`;function t2(e){a().inclinacion!==`activa`&&(clearTimeout(Ty),clearInterval(Ey),o({inclinacion:`activa`,pideToque:!1}));let t=screen.orientation?.angle??window.orientation??0,n=_y(e,t),r=performance.now();by&&t===xy||(by=n);let i=Math.min(200,r-Sy);xy=t,Sy=r;let s=yy(n.lado,by.lado,i),c=yy(n.frente,by.frente,i);by={lado:s.centro,frente:c.centro},Math.abs(s.valor-X.tx)+Math.abs(c.valor-X.ty)<dy||(X.tx=s.valor,X.ty=c.valor)}function n2({beta:e,gamma:t}){e!==null&&t!==null&&(Cy=!0,t2(function(e,t){let n=e*cy,r=t*cy;return[Math.cos(n)*Math.sin(r),-Math.sin(n),-Math.cos(n)*Math.cos(r)]}(e,t)))}function r2({accelerationIncludingGravity:e}){if(Cy||!e||e.x===null)return;let t=Math.hypot(e.x,e.y,e.z);if(!t)return;let n=[-e.x/t,-e.y/t,-e.z/t];wy=wy?wy.map((e,t)=>e+(n[t]-e)*fy):n,t2(wy)}function i2(){removeEventListener(`deviceorientation`,n2),removeEventListener(`devicemotion`,r2),addEventListener(`deviceorientation`,n2),gy||addEventListener(`devicemotion`,r2)}function a2(){o2(),by=wy=null,Cy=!1,o({inclinacion:`esperando`}),i2(),Ey=setInterval(i2,my),Ty=setTimeout(()=>o({inclinacion:`sin-sensor`}),py)}function o2(){clearTimeout(Ty),clearInterval(Ey),removeEventListener(`deviceorientation`,n2),removeEventListener(`devicemotion`,r2),X.tx=X.ty=0,o({inclinacion:`apagada`})}var s2=!1;async function c2(){if(!gy)return a2(),!0;if(s2)return!1;s2=!0;try{return await gy.call(DeviceOrientationEvent)===`granted`?a2():o({inclinacion:`negada`}),!0}catch{return!1}finally{s2=!1}}var l2=()=>V.mov??!C;function u2(){V.mov=!l2(),xe(),V.mov?c2():o2()}async function d2(){if(!hy||!l2())return;let e=await c2(),t=[`touchend`,`click`],n=!1,r=async()=>{if(n=!0,o({pideToque:!1}),!l2()||[`activa`,`negada`].includes(a().inclinacion)||await c2())for(let e of t)removeEventListener(e,r,!0)};for(let e of t)addEventListener(e,r,!0);setTimeout(()=>{[`apagada`,`esperando`].includes(a().inclinacion)&&l2()&&!n&&o({pideToque:!0})},e?my*2:0)}async function f2(e,t){let n=X.stamper,[r,i,a]=br(e),o=x(e.pg)===`L`,s=r/p.w-+!!o,c=(i/p.h-.5)*n0,l=X.leaf[Math.floor(e.pg/2)+ +!o].base+.012;n.visible=!0,n.position.set(s,2.4,c),await _v(620,e=>{n.position.set(g(s+.9,s,e),g(2,.62,e),g(c+.5,c,e)),n.rotation.set(g(-.5,-.12,e),g(1.6,-a,e),g(.5,.1,e))},w.io),await vv(140),await _v(130,e=>{n.position.y=g(.62,l,e),n.rotation.x=g(-.12,0,e),n.rotation.z=g(.1,0,e)},w.in),Cv.stamp(),t(),function(e,t,n){if(C)return;let r=X.conf,i=r.count,a=[],o=new oc,s=new gc,c=new rs,l=new K,u=new K(1,1,1),d=new q;for(let t=0;t<i;t++){let n=Math.random()*6.28,i=.35+Math.random()*1.25;a.push([Math.cos(n)*i,1.5+Math.random()*1.7,Math.sin(n)*i,Math.random()*9,Math.random()*9]),r.setColorAt(t,d.set(e.pal[t%e.pal.length][1]))}r.instanceColor.needsUpdate=!0,r.visible=!0,_v(1900,(e,i)=>{let d=i*1.5;a.forEach((e,a)=>{let f=Math.max(.05,.08+e[1]*d-2.9*d*d);c.setFromEuler(s.set(e[3]*d*2,e[4]*d,e[3]*d)),l.set(t+e[0]*d*.8,f,n+e[2]*d*.8),u.setScalar(i>.8?(1-i)*5:1),o.compose(l,c,u),r.setMatrixAt(a,o)}),r.instanceMatrix.needsUpdate=!0,i>=1&&(r.visible=!1)},w.l)}(e,s,c),_v(420,e=>{X.shake=(1-e)*13,e===1&&(X.shake=0)},w.o),await _v(230,e=>{n.scale.y=1-.13*Math.sin(e*3.14)},w.l),await vv(120),await _v(620,e=>{n.position.set(g(s,s+1.1,e),g(l,2.4,e),g(c,c+.4,e)),n.rotation.z=g(0,-.5,e),n.rotation.x=g(0,.3,e)},w.in),n.visible=!1}function p2(e,t){let n=X.lift,r=n.m,i=x(e.pg)===`L`,a=wr(e),o=Er(e),s=w.io(h(t/.22)),c=.5-.5*Math.cos(Math.PI*h((t-.08)/.86)),l=Math.sin(Math.PI*c),u=X.leaf[Math.floor(e.pg/2)+ +!i],d=u.g.attributes.position.array[(Math.round(u.rows/2)*u.n+14)*3+1]+.0065,f=(a.w/o.w)**(1-c),_=g(a.x+a.w/2,o.x+o.w/2,c)+(m.x+m.w/2-o.x-o.w/2)*f,v=g(a.y+a.h/2,o.y+o.h/2,c)+(m.y+m.h/2-o.y-o.h/2)*f,y=m.w*f/p.w,b=m.h*f/p.h*n0,S=h((t-.94)/.06),C=r.geometry.attributes.position.array,T=n.b,E=.1*s*(1-c)+.13*l,D=.03*l+.012*s*(1-c);for(let e=0;e<C.length;e+=3){let n=T[e],r=T[e+2],a=(i?n:-n)+.5;C[e]=n*y,C[e+2]=r*b,C[e+1]=E*(n*n*2.2+r*r*.7)+D*Math.sin(n*4.2+r*3.1-t*15)*(.4+a)+.05*s*(1-c)*a*a}r.geometry.attributes.position.needsUpdate=!0,r.geometry.computeVertexNormals();let O=.035*s*(1-c)+.6*l**1.15;r.position.set(_/p.w-+!!i,d+O,(v/p.h-.5)*n0),r.rotation.set(.3*l,.07*Math.sin(2*Math.PI*c)*(i?1:-1),(i?-1:1)*.2*l);let k=e=>1.8*(.5-.5*Math.cos(Math.PI*h(e)));n.u.uP.value=k((t-.13)/.5)-.13*(1-h((t-.13)*9)),n.u.uR.value=k((t-.27)/.6)-.13*(1-h((t-.27)*9)),n.u.uC.value.set((e.vb[0]+e.vb[2]/2)/m.w,1-(e.vb[1]+e.vb[3]/2)/m.h),r.castShadow=t>.02&&S<1,r.visible=!0,X.dirty=!0}function m2(e){let t=X.lift,n=t.m.material;if(t.key!==e.key){t.key=e.key,n.map?.dispose(),t.u.uE.value?.dispose();let r=f?.7:.9,i=_(m.w*r,m.h*r),a=i.getContext(`2d`);a.scale(r,r),a.translate(-m.x,-m.y),ti(a,e,H(e),{col:1,drain:0,bg:0}),n.map=ry(i);let o=_(m.w*r,m.h*r),s=o.getContext(`2d`);s.scale(r,r),s.drawImage(ei(e),...e.vb),t.u.uE.value=ry(o),n.needsUpdate=!0}let r=H(e);r.bare=1,ay(e.pg),delete r.bare}function h2(){X.lift.m.visible=!1,X.dirty=!0}var g2=e=>Math.floor(e/2)*2,_2=e=>e<=1?1:e>=28?s0+1:Math.floor(e/2)+1,v2=()=>+!it(),y2=()=>it()?29:28,b2=e=>h(e,v2(),y2());function x2(e){let{x:t,y:n,w:r,h:i}=at(),o=it();if(e===`portada`)return o?l0({x:t+r*.1,y:n+i*.27,w:r*.8,h:Math.min(i*.56,i*.73-160)},.51,0,1.25,1.62,.42,-.2):l0({x:t+r*.46,y:n+i*.05,w:r*.5,h:i*.9},.51,0,1.3,1.66,.52,-.3);if(e===`datos`)return o?l0({x:t+10,y:n+8,w:r-20,h:i*.44-10},.5,-.06,1.02,1.3,.1):l0({x:t+12,y:n+16,w:r-Math.min(370,r*.42)-r*.03-36,h:i-32},.5,0,1.1,1.5,.16);if(o){let e=a().pagina%2?.5:-.5;return l0({x:t+8,y:n+70,w:r-16,h:i-150},e,0,1.06,1.5,.12)}return i<500?l0({x:t+60,y:n+8,w:r-120,h:i-16},0,0,2.12,1.5,.12):l0({x:t+14,y:n+62,w:r-28,h:i-140},0,0,2.12,1.5,.3)}function S2(e){o({modo:e,vista:e,audio:!1}),C2()}function C2(){let{modo:e,ocupado:t,pagina:n}=a(),r=r=>{let i=it()?n%2===r?n:0:g2(n)+r,a=z[i-2];if(e!==`libro`||t||!a)return null;let{done:o,open:s}=H(a),c=Se(a);return{pagina:i,especie:a.key,nombre:a.name,visible:!be()||!!o,texto:o?`Ver lámina`:s&&c>0?`Seguir, ${Ce(c)} %`:`Colorear`}};o({accesos:{L:r(0),R:r(1)}}),X.dirty=!0}function w2(){let{modo:e,ocupado:t,pagina:n,accesos:r}=a();if(e!==`libro`)return;if(n===1&&!t&&l.hotQ){let e=(e,t)=>p0(e/p.w,.05,(t/p.h-.5)*n0),[t,n]=e(sr.x,sr.y),[r,i]=e(sr.x+sr.w,sr.y+sr.w);Object.assign(l.hotQ.style,{transform:`translate(${t-6}px,${n-6}px)`,width:`${r-t+12}px`,height:`${i-n+12}px`})}let{x:i,w:o}=at();for(let e of[`L`,`R`]){let t=l[`hot${e}`],n=l[`inf${e}`];if(!r[e]||!t)continue;let a=z[r[e].pagina-2],s=x(a.pg)===`L`,c=wr(a),u=.5,d=.505;H(a).open||(u=(s?c.x+c.w+150:c.x-150)/p.w,d=1428/p.h);let[f,m]=p0(u-+!!s,.05,(d-.5)*n0),g=t.offsetWidth,_=m-t.offsetHeight/2,v=h(f-g/2,i+6+(s?0:52),i+o-g-6-(s?52:0));t.style.transform=`translate(${v}px,${_}px)`,n.style.transform=`translate(${s?v+g+8:v-52}px,${_}px)`}}var T2=``;function E2(e=!1){let t=tr(V);ny[1]&&(e||t!==T2)&&ay(1),T2=t}async function e4(e,t=1e3){a().ocupado||(e=b2(e),o({ocupado:!0,pagina:e}),e<4&&E2(),oy(e),S2(`libro`),await Promise.all([ey(_2(e)),u0(x2(`libro`),t)]),o({ocupado:!1}),oy(e),C2())}function t4(e){let{pagina:t}=a();if(it())return e4(t+e);let n=t<=1?1:t>=28?28:g2(t);return e4(e>0?n===1?2:n+2:n===2?1:n-2)}async function n4(){if(a().ocupado)return;let e=!V.who.nombre&&!be()?`datos`:`libro`;o({ocupado:!0,pagina:1}),S2(`abriendo`),oy(1),E2(),await Promise.all([ey(1),u0(x2(e),1500)]),o({ocupado:!1}),S2(e)}async function r4(){a().ocupado||(o({ocupado:!0,modo:`portada`,vista:``}),sy(),await Promise.all([ey(0),u0(x2(`portada`),1500)]),o({ocupado:!1}),S2(`portada`))}async function i4(){a().ocupado||be()||(a().pagina!==1&&await e4(1),S2(`datos`),u0(x2(`datos`),700))}var a4=330,o4=1500,Q={lamina:null,color:-1,vista:{s:1,x:0,y:0},historial:[],rellenos:new Map,transicion:null,anillo:null},s4=1,c4=!1,l4=null,u4=null;function d4(){s4=Math.min(devicePixelRatio||1,2),l.hoja.width=innerWidth*s4,l.hoja.height=innerHeight*s4}function f4(){let{x:e,y:t,w:n,h:r}=at();return it()?{x:e+8,y:t+62,w:n-16,h:r-62-198}:{x:e+70,y:t+62,w:n-70-238,h:r-74}}function p4(){let e=f4(),t=Math.min(e.w/p.w,e.h/p.h);return{s:t,x:e.x+(e.w-p.w*t)/2,y:e.y+(e.h-p.h*t)/2}}function m4(e){let t=f4(),n=p4().s,r=h(e.s,n*.9,n*9),i=(e,t,n,r)=>r<=n?t+(n-r)/2:h(e,t+n-r-90,t+90);return{s:r,x:i(e.x,t.x,t.w,p.w*r),y:i(e.y,t.y,t.h,p.h*r)}}function h4(e,t,n){Q.vista={s:g(e.s,t.s,n),x:g(e.x,t.x,n),y:g(e.y,t.y,n)},b4()}function g4(e){let t=Q.vista,n=m4(e);return _v(420,e=>h4(t,n,e),w.io)}function _4(e,t,n){let{s:r,x:i,y:a}=Q.vista,o=p4().s,s=h(r*n,o*.9,o*9),c=s/r;Q.vista=m4({s,x:e-(e-i)*c,y:t-(t-a)*c}),b4()}var v4=()=>g4(p4());function y4(e,t){let{s:n,x:r,y:i}=Q.vista;return[(e-r)/n-m.x,(t-i)/n-m.y]}function b4(){c4||(c4=!0,requestAnimationFrame(S4))}var x4=24;function S4(e){c4=!1;let{lamina:t,vista:n,rellenos:r}=Q;if(!t)return;let i=l.hoja,a=i.getContext(`2d`),o=H(t);a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i.width,i.height),a.setTransform(s4*n.s,0,0,s4*n.s,s4*n.x,s4*n.y);let s=x4/138*p.w;if(a.drawImage(function(){if(u4)return u4;let e=Math.round(138*p.h/p.w);u4=_(186,e+48);let t=u4.getContext(`2d`);return t.shadowColor=`#000000a0`,t.shadowBlur=9,t.fillStyle=`#fff`,t.fillRect(x4,x4,138,e),u4}(),-s,-s,p.w+s*2,p.h+s*2),a.fillStyle=`#fff`,a.fillRect(0,0,p.w,p.h),Q.transicion){ti(a,t,o,Q.transicion);return}a.save(),a.beginPath(),a.rect(0,0,p.w,p.h),a.clip(),a.drawImage(mt(x(t.pg),ht(t.pg),1),0,0,p.w,p.h),a.fillStyle=`#fffdf8`,a.fillRect(m.x,m.y,m.w,m.h),ni(a,t),a.beginPath(),a.rect(m.x,m.y,m.w,m.h),a.clip(),a.translate(m.x,m.y);let c=h(1.9/n.s,1.2,3);if(cr(a,t,{fills:e=>o.f[e]===`1`&&!r.has(e),nums:!0,sel:Q.color,hatch:function(e){if(l4)return l4;let t=_(12,12),n=t.getContext(`2d`);n.fillStyle=`#ffe59a`,n.fillRect(0,0,12,12),n.strokeStyle=`#f2bf3a`,n.lineWidth=2.6,n.beginPath();for(let e of[-12,0,12])n.moveTo(e-2,14),n.lineTo(e+14,-2);return n.stroke(),l4=e.createPattern(t,`repeat`)}(a),view:[...y4(0,0),...y4(innerWidth,innerHeight)],lw:h(.9/n.s,.45,1.5),hlw:c}),r.size){(function(e,t,n){for(let[r,i]of Q.rellenos){let a=h((n-i.t)/a4),o=t.regions[r],s=Math.hypot(o.b[2]-o.b[0],o.b[3]-o.b[1])*1.02;e.save(),e.clip(o.p,`evenodd`),e.fillStyle=t.pal[o.c][1],e.beginPath(),e.arc(i.x,i.y,Math.max(2,s*w.o(a)),0,7),e.fill(),e.restore(),a>=1&&Q.rellenos.delete(r)}})(a,t,e),a.strokeStyle=`#241318`,a.lineWidth=c,a.stroke(t.hp);for(let e of t.inks)a.fillStyle=e.k,a.fill(e.p,`evenodd`);b4()}(function(e,t){let{anillo:n,vista:r}=Q;if(!n)return;let i=(t-n.t)/o4;i>=1?Q.anillo=null:(e.globalAlpha=h(1-i),e.strokeStyle=`#d3265f`,e.lineWidth=5/r.s,e.beginPath(),e.arc(n.x,n.y,n.r*(1+.35*Math.sin(i*16)),0,7),e.stroke(),e.globalAlpha=1)})(a,e),a.restore(),Q.anillo&&b4()}var C4=_(1,1).getContext(`2d`),w4=null,T4=0,E4=0;function e3(e,t){let{f:n}=H(e);return e.regions.reduce((e,r,i)=>e+ +(r.c===t&&n[i]!==`1`),0)}var t3=()=>{let{lamina:e,color:t}=Q,{f:n}=H(e);return e.regions.flatMap((e,r)=>e.c===t&&n[r]!==`1`?[r]:[])};function n3(e){o({aviso:{texto:e,visible:!0}}),clearTimeout(T4),T4=setTimeout(()=>o({aviso:{texto:e,visible:!1}}),2600)}function r3(e){Q.color=e,o({color:e}),b4()}function i3(e,t){let n=H(Q.lamina);n.f=n.f.slice(0,e)+t+n.f.slice(e+1),n.open=+!!n.f.includes(`1`)}function a3(){w4?.length&&Q.historial.push(w4),w4=null,o({puedeDeshacer:Q.historial.length>0})}var o3=()=>!!w4;function s3(e,t,n){let{lamina:r,color:i}=Q,[s,c]=y4(e,t);if(s<0||c<0||s>m.w||c>m.h)return;let l=r.regions.findIndex(({b:e,p:t})=>s>=e[0]&&s<=e[2]&&c>=e[1]&&c<=e[3]&&C4.isPointInPath(t,s,c,`evenodd`)),u=H(r);if(l<0||u.f[l]===`1`||u.done)return;let d=r.regions[l];if(d.c===i)return function(e,t,n){i3(e,`1`),Q.rellenos.set(e,{t:performance.now(),x:t,y:n}),w4?w4.push(e):Q.historial.push([e]),o({puedeDeshacer:!0}),Cv.pop(Q.color),function(){let{lamina:e,color:t}=Q;if(xe(),b4(),Se(e)>=1)return T3();if(function(){let e=H(Q.lamina),t=Math.floor(Se(Q.lamina)*4);t<=(e.q||0)||t>3||(e.q=t,o({dato:{texto:ur(Q.lamina)[t],visible:!0}}),clearTimeout(E4),E4=setTimeout(u3,11e3))}(),t<0||e3(e,t))return;Cv.done();let n=e.pal.map((e,t)=>t).filter(t=>e3(e,t)),r=n.find(e=>e>t)??n[0];n3(`${e.pal[t][0]} completo. Sigue el ${r+1}, ${e.pal[r][0].toLowerCase()}`),a3(),setTimeout(()=>a().modo===`color`&&r3(r),C?0:260)}()}(l,s,c);n&&(Cv.no(),n3(`Esa zona es el ${d.c+1}, ${r.pal[d.c][0].toLowerCase()}`))}function c3(){let e=Q.historial.pop();if(e){for(let t of e)i3(t,`0`),Q.rellenos.delete(t);o({puedeDeshacer:Q.historial.length>0}),xe(),r3(Q.lamina.regions[e[0]].c)}}function l3(){let e=t3().map(e=>Q.lamina.regions[e]);if(!e.length)return;let t=e.reduce((e,t)=>t.r<e.r?t:e),n=f4(),r=p4().s,i=h(26/t.r,r*1.6,r*5);g4({s:i,x:n.x+n.w/2-(t.x+m.x)*i,y:n.y+n.h/2-(t.y+m.y)*i}),Q.anillo={x:t.x,y:t.y,r:t.r*1.7+8,t:performance.now()+350}}var u3=()=>o({dato:{...a().dato,visible:!1}}),d3=6e4,f3=0,p3=0,m3=()=>{p3=Date.now()},h3=e=>l.velo.style.opacity=e,g3=e=>l.hoja.style.opacity=e,_3=e=>l.hoja.style.visibility=e?`visible`:`hidden`,v3=(e,t)=>l0({x:e.x,y:e.y,w:p.w*e.s,h:p.h*e.s},x(t.pg)===`L`?-.5:.5,0,1,n0,0,0),y3=(e,t)=>{let n=X.par;return _v(t,t=>X.par=g(n,e,t))};function b3(e){o({dialogo:`ficha`,especie:e})}async function x3(e){let t=z[e-2];if(!t||a().ocupado)return;let n=H(t);if(be()&&!n.done)return b3(t.key);let r=!n.open;Object.assign(Q,{lamina:t,color:-1,historial:[],anillo:null,transicion:null,vista:p4()}),Q.rellenos.clear(),o({ocupado:!0,pagina:e,lamina:t.key,color:-1,puedeDeshacer:!1}),S2(`entrando`),d4(),r&&(n.t=0),n.q=Math.floor(Se(t)*4),m3(),y3(0,600),g3(0);let i=!1,s=()=>{i=!0;for(let e of X.anims)e.t0=-1e9};document.addEventListener(`pointerdown`,s,!0),r?await S3(t,()=>i):await C3(t),document.removeEventListener(`pointerdown`,s,!0),g3(1),h3(1),X.hide=!0,o({ocupado:!1}),S2(`color`);let c=t.pal.findIndex((e,n)=>e3(t,n)>0);r3(n.done?-1:Math.max(0,c)),n.done?n3(`Lámina completa. Descárgala o vuelve al pasaporte.`):r&&n3(matchMedia(`(pointer:coarse)`).matches?`Pinta con un dedo. Pellizca con dos para acercar.`:`Escoge un número y pinta sus zonas. Puedes arrastrar. La rueda acerca.`)}async function S3(e,t){m2(e),p2(e,0),await vv(30),Cv.flip(),setTimeout(()=>t()||Cv.pen(),C?0:900),await Promise.all([u0(v3(Q.vista,e),1900),_v(2300,t=>p2(e,t),w.l)]),Cv.done(),Q.transicion={col:1,drain:0,bg:0},_3(!0),S4(performance.now()),await _v(220,g3,w.l),gv(),_v(800,h3,w.io);let n=(e,t,n)=>_v(t,t=>{Q.transicion&&(Q.transicion[e]=t,b4())},n);n(`bg`,600,w.io),await vv(t()?1:520),Cv.pen(),await n(`drain`,1500,w.l),Q.transicion=null,h2()}async function C3(e){await u0(v3(Q.vista,e),950),_3(!0),S4(performance.now()),await _v(240,g3,w.l),gv(),await _v(420,h3,w.io)}async function w3(){if(a().ocupado||a().modo!==`color`)return;let e=Q.lamina,t=H(e),n=!t.open;a3(),u6(),n&&(t.t=0),o({ocupado:!0,modo:`saliendo`,vista:`saliendo`,audio:!1}),u3(),Q.color=-1,Q.anillo=null;let r=Q.vista,i=p4();(Math.abs(r.s-i.s)>.001||Math.abs(r.x-i.x)+Math.abs(r.y-i.y)>1)&&await _v(320,e=>h4(r,i,e)),X.C={...X.C,...v3(i,e)},n?(m2(e),p2(e,1),X.hide=!1,Cv.pen(),await Promise.all([_v(620,e=>h3(1-e),w.io),_v(620,e=>{Q.transicion={col:1,drain:1-e,bg:1-e},b4()},w.l)])):(ay(e.pg),X.hide=!1,X.dirty=!0,await vv(50),await _v(380,e=>h3(1-e),w.io)),h3(0),await _v(200,e=>g3(1-e),w.l),_3(!1),g3(1),Q.transicion=null,Q.lamina=null,o({modo:`libro`}),y3(1,900),n?(Cv.flip(),await Promise.all([u0(x2(`libro`),1500),_v(1600,t=>p2(e,1-t),w.l)]),ay(e.pg),h2()):await u0(x2(`libro`),950),o({ocupado:!1}),xe(),S2(`libro`)}async function T3(){if(a().ocupado)return;let e=Q.lamina,t=H(e);o({ocupado:!0,modo:`fin`}),a3(),u6(),u3(),Cv.done(),Q.color=-1,await vv(430),o({vista:``,audio:!1});let n=Q.vista;await _v(500,e=>h4(n,p4(),e)),t.done=Date.now(),o({sellada:e.key}),xe(),t.hideStamp=1,ay(e.pg),await vv(60),X.hide=!1,X.C={...X.C,...v3(p4(),e)},d0(),X.dirty=!0,await _v(420,e=>{h3(1-e),g3(1-h(e*2-1))}),_3(!1),g3(1),Q.lamina=null;let r=x(e.pg)===`L`,{x:i,y:s,w:c,h:l}=at();u0(l0(it()?{x:i+14,y:s+40,w:c-28,h:l*.52}:{x:i+c*.18,y:s+16,w:c*.64,h:l*.66},r?-.5:.5,.12,1.15,1.5,.62,r?.16:-.16),1100),await vv(560),await f2(e,()=>{delete t.hideStamp,xe(),ay(e.pg),ny[28]&&ay(28)}),await vv(250),y3(1,700),o({vista:`fin`,ocupado:!1})}function E3(){let e=z.find(e=>e.key===a().sellada).pg,t=z.filter(e=>!H(e).done).map(e=>e.pg);return e4(t.find(t=>t>e)??t[0]??28)}var e6=()=>a().modo===`color`,t6=70,n6=new Map,r6=null,i6=null,a6=null,o6=!1,s6=!1,c6=()=>{let[e,t]=[...n6.values()];return{d:Math.hypot(e[0]-t[0],e[1]-t[1]),x:(e[0]+t[0])/2,y:(e[1]+t[1])/2}},l6=()=>{clearTimeout(a6),a6=null};function u6(){n6.clear(),l6(),r6=i6=null}function d6(e){if(!e6())return;l.hoja.setPointerCapture(e.pointerId);let t=[e.clientX,e.clientY];if(n6.set(e.pointerId,t),n6.size===2&&(l6(),a3(),i6=null,r6=c6()),!(n6.size>1)&&(o6=e.button===1||e.button===2||s6||Q.color<0,i6=t,w4=[],!o6)){if(e.pointerType!==`touch`)return s3(...t,!0);a6=setTimeout(()=>{a6=null,e6()&&s3(...t,!0)},t6)}}function f6(e){if(!e6()||!n6.has(e.pointerId))return;let t=[e.clientX,e.clientY];if(n6.set(e.pointerId,t),n6.size===2&&r6){let e=c6();Q.vista.x+=e.x-r6.x,Q.vista.y+=e.y-r6.y,_4(e.x,e.y,e.d/Math.max(1,r6.d)),r6=e;return}if(!i6)return;let n=t[0]-i6[0],r=t[1]-i6[1];if(o6){let{s:e,x:t,y:i}=Q.vista;Q.vista=m4({s:e,x:t+n,y:i+r}),b4()}else{let e=Math.ceil(Math.hypot(n,r)/5);if(a6&&e<2)return;let[t,i]=i6;a6&&(l6(),s3(t,i,!1));for(let a=1;a<=e&&o3();a++)s3(t+n*a/e,i+r*a/e,!1)}i6&&=t}function p6(e){n6.delete(e.pointerId),a6&&i6&&(l6(),e.type===`pointerup`&&e6()&&s3(...i6,!0)),n6.size<2&&(r6=null),n6.size||(a3(),i6=null)}var m6=null,h6=null;function g6(e){if(h6===e)return;let t=h6;h6=e;for(let[n,r]of[[t,0],[e,.16]]){if(!n)continue;let e=n.lift;_v(260,t=>{n.lift=g(e,r,t),Ev()},w.o)}}function _6(e){let{ocupado:t,modo:n,listo:r}=a();if(t)return;let[i,o]=m0(e.clientX,e.clientY);n===`portada`?i>-.05&&i<1.1&&Math.abs(o)<.78&&r&&b6():n===`libro`&&(l.gl.setPointerCapture(e.pointerId),m6={x0:e.clientX,y0:e.clientY,mesaX:i,mesaZ:o,hoja:null,dir:0,v:0,ultimoX:e.clientX})}function v6(e){e.pointerType!==`mouse`&&e2()||(X.tx=e.clientX/innerWidth*2-1,X.ty=e.clientY/innerHeight*2-1);let{modo:t,ocupado:n,pagina:r}=a();if(!m6){if(e.pointerType!==`mouse`)return;if(t!==`libro`||n){l.gl.style.cursor=``;return}let[i,a]=m0(e.clientX,e.clientY),o=_2(r),s=Math.abs(a)<.75;g6(s&&i>.82&&i<1.06?X.leaf[o]??null:s&&i<-.82&&i>-1.06&&o>1?X.leaf[o-1]:null),l.gl.style.cursor=s&&Math.abs(i)<1.05?`pointer`:``;return}let i=m6,s=e.clientX-i.x0;if(i.v=e.clientX-i.ultimoX,i.ultimoX=e.clientX,!it()){if(!i.hoja&&Math.abs(s)>9&&Math.abs(i.mesaZ)<.8){let e=_2(r);s<0&&i.mesaX>0&&e<=s0?[i.hoja,i.dir]=[X.leaf[e],1]:s>0&&i.mesaX<0&&e>1&&([i.hoja,i.dir]=[X.leaf[e-1],-1]),i.hoja&&(g6(null),Cv.flip(),o({accesos:{L:null,R:null}}),oy(h(r+i.dir*2,1,28)))}if(i.hoja){let[t]=m0(e.clientX,e.clientY),n=Math.acos(h(t/Math.max(.35,Math.abs(i.mesaX)),-1,1))/Math.PI;i.hoja.t+=(n-i.hoja.t)*.55,Ev()}}}function y6(e){let t=m6;m6=null;let{modo:n,ocupado:r,pagina:i}=a();if(!t||n!==`libro`||r)return;if(t.hoja){let e=t.dir>0?t.hoja.t>.45||t.v<-6:!(t.hoja.t<.55||t.v>6),n=_2(i),r=t.dir>0?e?n+1:n:e?n:n-1;return r===0?r4():e4(r===1?1:r===s0+1?28:(r-1)*2,650)}if(e.type===`pointercancel`)return;let o=e.clientX-t.x0;if(Math.abs(o)>45)return t4(o<0?1:-1);if(Math.abs(t.mesaZ)>.74||Math.abs(t.mesaX)>1.05||Math.hypot(o,e.clientY-t.y0)>10)return;if(Math.abs(t.mesaX)>.88&&!it())return t4(t.mesaX>0?1:-1);let s=it()?i:Math.floor(i/2)*2+ +(t.mesaX>0);s===1?be()||i4():z[s-2]&&(g6(null),x3(s))}function b6(){return st.iniciar(),n4()}function x6(e){let{modo:t,audio:n,dialogo:r,color:i}=a();if(!r){if(e.key===`Escape`)n?o({audio:!1}):t===`color`&&w3();else if(!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){if(t===`libro`){let{pagina:t}=a();e.key===`ArrowRight`&&t<y2()&&t4(1),e.key===`ArrowLeft`&&t>v2()&&t4(-1)}t===`color`&&(e.key===` `&&e.target===document.body?(s6=!0,e.preventDefault()):(e.ctrlKey||e.metaKey)&&e.key===`z`?(e.preventDefault(),c3()):i>=0&&/^[1-9]$/.test(e.key)&&Q.lamina.pal[e.key-1]&&r3(e.key-1))}}}var S6=e=>new Promise(t=>{if(!e)return t(null);let n=new Image;n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e});function C6(e){if(!e)return null;let t=ln(e.width,e.height),n=_(256,t).getContext(`2d`);return n.imageSmoothingQuality=`high`,n.drawImage(e,0,0,256,t),function(e,t){let n=t+2,r=new Uint8Array(258*n);for(let n=0;n<t;n++)for(let t=0;t<256;t++)e[(n*256+t)*4+3]>90&&(r[(n+1)*258+t+1]=1);{let e=r,t=t=>nn.map(([n,r])=>e[t+n+r*258]);for(let r=!0;r;){r=!1;for(let i of[0,1]){let a=[];for(let r=1;r<n-1;r++)for(let n=1;n<257;n++){let o=r*258+n;if(!e[o])continue;let s=t(o),c=s.reduce((e,t)=>e+t,0);if(c<2||c>6||s.filter((e,t)=>!e&&s[(t+1)%8]).length!==1)continue;let[l,u]=i?[s[0]*s[2]*s[6],s[0]*s[4]*s[6]]:[s[0]*s[2]*s[4],s[2]*s[4]*s[6]];!l&&!u&&a.push(o)}for(let t of a)e[t]=0;r||=a.length>0}}}let i=function(e,t){let n=new Set;e.forEach((e,t)=>e&&n.add(t));let r=e=>nn.map(([n,r])=>e+n+r*t),i=[],a=e=>{let t=[e];n.delete(e);let i=null;for(let a=e;;){let e=-1,o=1/0;if(r(a).forEach((t,r)=>{if(!n.has(t))return;let a=(i===null?0:Math.min((r-i+8)%8,(i-r+8)%8))+r%2*.1;a<o&&([e,o]=[r,a])}),e<0)return t;i=e,a=r(a)[e],t.push(a),n.delete(a)}};for(;n.size;){let o=-1;for(let e of n)if(r(e).filter(e=>n.has(e)).length<=1){o=e;break}o<0&&([o]=n);let s=r(o).filter(e=>n.has(e)).length>1,c=a(o),l=c.at(-1);s&&c.length>4&&r(l).includes(o)&&c.push(o);let u=t=>r(t).find(t=>e[t]&&!n.has(t)&&!c.includes(t)),d=u(o),f=u(l);d!==void 0&&c.unshift(d),f!==void 0&&c.length>2&&c.push(f),i.push(c.map(e=>[e%t,Math.floor(e/t)]))}return i}(r,258).map(e=>e.map(([e,t])=>[e-1,t-1])).sort((e,t)=>t.length-e.length).slice(0,en);if(!i.length)return null;for(let e=.7,n=i.length;;){let r={alto:t,lineas:i.slice(0,n).map(t=>rn(t,e).slice(0,tn).flat())};if(cn(r)<=Et)return r;e<3?e*=1.3:n--}}(n.getImageData(0,0,256,t).data,t)}async function w6(){var e,t;let{who:n}=V;[ai.foto,ai.firma]=await Promise.all([S6(n.foto),S6(n.firma)]),ai.firma?n.trazos=C6(ai.firma):n.trazos&&(ai.firma=(e=n.trazos,t=_(768,e.alto*3),un(t.getContext(`2d`),e,3),t))}var T6=0;function E6(e,t){V.who[e]=t,s(),clearTimeout(T6),T6=setTimeout(()=>{E2(!0),xe()},60)}async function eb(e){let t=URL.createObjectURL(e),n=await S6(t);if(n){let e=Math.max(360/n.width,470/n.height),t=_(n.width*e,n.height*e);t.getContext(`2d`).drawImage(n,0,0,t.width,t.height);let r=t.toDataURL(`image/jpeg`,.82);ai.foto=await S6(r),E6(`foto`,r)}URL.revokeObjectURL(t)}function tb(){ai.foto=null,E6(`foto`,``)}async function nb(e){ai.firma=await S6(e),V.who.trazos=C6(ai.firma),E6(`firma`,e)}function rb(){let e=nr(location.hash);return e?(function(e){ve||=V,V={...e,...ye(),qn:!0,qf:!0}}(e),!0):!1}async function ib(){z.forEach(H),await w6();for(let e in ny)ny[e].t.dispose(),delete ny[e],X.pm[e].map=X.blank,X.pm[e].needsUpdate=!0;sy(),oy(a().pagina),s(),S2(`portada`)}async function ab(){be()&&!a().ocupado&&(history.replaceState(null,``,location.pathname+location.search),a().modo===`libro`&&await r4(),V=Object.assign(ve,ye()),ve=null,await ib())}async function ob(){if(!nr(location.hash))return;let{modo:e,ocupado:t}=a();t||![`portada`,`libro`].includes(e)?(xe(),location.reload()):(e===`libro`&&await r4(),rb()&&await ib())}function sb(){!V.who.fecha&&!be()&&(V.who.fecha=Date.now(),xe()),o({dialogo:`comparte`})}function cb(){V.qn=!Te(),xe(),E2()}function lb(){V.qf=!Ee(),xe(),E2()}var ub=2.99,db=[`40px Marcellus`,`700 30px "B612 Mono"`,`400 30px "B612 Mono"`,`400 20px Figtree`,`600 20px Figtree`,`700 20px Figtree`,`800 20px Figtree`,`italic 400 20px Figtree`];function fb(e,t){let{carga:n}=a();o({carga:{...n,avance:Math.max(n.avance,e),texto:t||n.texto}})}var pb=()=>new Promise(e=>setTimeout(e,45));async function mb(){fb(100,`Listo`),await new Promise(e=>setTimeout(e,Math.max(420,1300-performance.now()))),o({carga:{...a().carga,termino:!0}})}function hb(e,t){let n=_(p.w*e,p.h*e),r=n.getContext(`2d`);return r.scale(e,e),t(r),ry(n)}var gb=0;function _b(){rt(),f0(),o({vertical:it(),pagina:b2(a().pagina)}),Q.lamina&&(d4(),Q.vista=p4(),b4()),clearTimeout(gb),gb=setTimeout(()=>{let{ocupado:e,modo:t}=a();!e&&[`portada`,`libro`,`datos`].includes(t)&&u0(x2(t),400).then(C2)},120)}async function vb(){rt(),function(){try{let e=JSON.parse(localStorage.getItem(_e));e&&(V={...V,...e,who:{...V.who,...e.who}})}catch{}}(),fb(22,`Trayendo las láminas`),await ge(e=>fb(22+36*Math.min(1,e/ub))),fb(64,`Afinando las tintas`),await Promise.all(db.map(e=>document.fonts.load(e,`Áa`))).catch(()=>{});for(let e of z){let t=H(e);t.open=t.done||t.f.includes(`1`)?1:0,delete t.hideStamp,delete t.bare}rb()&&z.forEach(H),await w6(),fb(74,`Sembrando el bosque`),await pb(),function(e){let t=X.R=new c_({canvas:e,antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.setClearColor(659979),t.shadowMap.autoUpdate=!1;let n=X.sc=new u_;(X.cam=new pd(30,1,.05,60)).up.set(0,0,-1),ty(),n.add(new p1(`#f6faee`,`#c9d2ae`,1.2));let r=X.sp=new y1(`#fffaf0`,2.15,0,.5,.6,0);r.position.set(-3.4,6.4,-3),r.target.position.set(.2,0,0),r.castShadow=!0,r.shadow.mapSize.setScalar(f?1024:2048),r.shadow.camera.near=3,r.shadow.camera.far=13,r.shadow.bias=-4e-4,r.shadow.normalBias=.006,r.shadow.radius=5,r.map=function(){let e=_(128,128),t=e.getContext(`2d`);t.fillStyle=`#fff`,t.fillRect(0,0,128,128),t.fillStyle=`#5b6a4a`;let n=(e,n,r,i)=>{for(let a=0;a<13;a++){let o=a/12,s=e+Math.cos(r)*i*o,c=n+Math.sin(r)*i*o;for(let e of[-1,1]){let n=r+e*(1.15-.45*o),a=i*.42*Math.sin(.5+o*2.4);t.beginPath(),t.moveTo(s,c),t.quadraticCurveTo(s+Math.cos(n-.25*e)*a*.6,c+Math.sin(n-.25*e)*a*.6,s+Math.cos(n)*a,c+Math.sin(n)*a),t.quadraticCurveTo(s+Math.cos(n+.2*e)*a*.5,c+Math.sin(n+.2*e)*a*.5,s,c),t.fill()}}};n(-6,20,.35,70),n(20,-8,1,56),n(134,96,-2.7,60),n(118,134,-1.9,52);let r=_(44,44),i=r.getContext(`2d`);i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,44,44);let a=_(256,256),o=a.getContext(`2d`);o.imageSmoothingQuality=`high`,o.drawImage(r,0,0,256,256);let s=new x_(a);return s.colorSpace=da,s}(),n.add(r,r.target),X.ao=((e,t,r,i,a=1)=>{let o=new nd(new tf(t,r),new wl({map:e,transparent:!0,opacity:a,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=i,n.add(o),o})(function(){let e=_(24,24),t=e.getContext(`2d`);t.fillStyle=`#050d08`,t.fillRect(4,4,16,16);let n=_(128,128),r=n.getContext(`2d`);r.imageSmoothingQuality=`high`;for(let t of[-3,0,3])for(let n of[-3,0,3])r.globalAlpha=.2,r.drawImage(e,t,n,128,128);let i=new x_(n);return i.colorSpace=da,i}(),1,1,.004,.85),function(e){{let t=f?110:170,n=tv();for(let e=0;e<=t;e++)for(let r=0;r<=t;r++){let i=(r/t-.5)*9,a=(e/t-.5)*7,o=w0(.35,.6,b0(i*2+8,a*2+2)),s=ev(i,a)*(.6+.7*y0(i*22+50,a*22+50));n.v(i,E0(i,a)-.006,a,C0([.05*s,.036*s,.02*s],[.04*s,.062*s,.016*s],o))}for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=e*(t+1)+r,a=i+t+1;n.I.push(i,a,i+1,i+1,a,a+1)}let r=new nd(av(n),ov({roughness:1,envMapIntensity:.06}));r.receiveShadow=!0,e.add(r)}let t=f,n=X.bajo=new t_,r=X.bajoD=new t_;e.add(n,r),r.visible=!1;let i=[[-1.3,.52,.17,.2],[-1.52,.8,.23,1.1],[1.3,-.62,.15,.8],[1.55,-.42,.24,2.3],[.86,1.02,.15,.4],[-.62,1.06,.12,2],[-.46,-1,.13,1.4],[1.42,1.18,.22,.7],[-1.9,-.25,.26,.3],[2,.55,.28,1.9],[-1.17,.95,.075,.5],[1.19,-.86,.07,.9],[.3,1.2,.1,1.2],[-2.1,1.4,.3,.6],[2.3,-1.3,.3,.1]],a=[0,1,2].map(pv),o=ov({roughness:.95,envMapIntensity:.12});a.forEach((t,n)=>fv(e,t,o,i.filter((e,t)=>t%3===n).map(([e,t,n,r])=>({x:e,z:t,y:E0(e,t)+n*.22,s:n,yaw:r,c:[,,,].fill(ev(e,t)*1.15)})),!0));let s=(e,t)=>i.some(n=>Math.hypot(e-n[0],t-n[1])<n[2]*.86),c={x0:-2.5,x1:2.3,z:e=>-1.36-.05*e+.05*Math.sin(e*1.7),r:e=>.19+.03*Math.sin(e*2.3+1),y:e=>.1+.03*Math.sin(e*1.1)};{let t=tv(),n=null;for(let e=0;e<=120;e++){let r=g(c.x0,c.x1,e/120),i=[];for(let e=0;e<=26;e++){let n=e/26*b,a=Math.abs(Math.sin(n*9+b0(r*3+9,n+4)*7)),o=c.r(r)*(1+.11*a+.12*b0(r*4+30,Math.cos(n)*2+30)-.1),s=Math.sin(n),l=w0(.35,.8,s*.7+.5*b0(r*3+60,Math.cos(n)*3+60)),u=ev(r,c.z(r))*(.45+.75*a);i.push(t.v(r,c.y(r)+s*o,c.z(r)+Math.cos(n)*o,C0([.115*u,.068*u,.036*u],S0(.23,.55,.07+.05*a),l)))}if(n)for(let e=0;e<26;e++)t.I.push(n[e],n[e+1],i[e],n[e+1],i[e+1],i[e]);n=i}let r=new nd(av(t),ov({roughness:.95,envMapIntensity:.1}));r.castShadow=r.receiveShadow=!0,e.add(r)}let l=(e,t)=>{let n=t-c.z(e),r=c.r(e)*.98;return e>c.x0&&e<c.x1&&Math.abs(n)<r?Math.max(E0(e,t),c.y(e)+Math.sqrt(r*r-n*n)-.012):E0(e,t)},u=function(){let e=tv();for(let t=0;t<17;t++){let n=t*2.4+Z(-.2,.2),r=Math.sqrt(t/17)*.45,i=S0(Z(.27,.32),.55,.025),a=S0(Z(.215,.275),.56,Z(.15,.25));nv(e,{x:Math.cos(n)*r*.5,z:Math.sin(n)*r*.5,yaw:n,p0:1.45-r*1.2,p1:.55-r*1.3,L:Z(.75,1.1),w:e=>.105*(1-e)**.7+.004,nt:2,nu:1,col:e=>C0(i,a,e**.8)})}return av(e,1.1)}(),d=function(){let e=tv();for(let t=0;t<9;t++){let n=t*2.4,r=S0(.25,.55,.04),i=S0(Z(.19,.24),.6,Z(.2,.3));nv(e,{x:Math.cos(n)*.05,z:Math.sin(n)*.05,yaw:n,p0:Z(1.2,1.5),p1:Z(-.5,.5),L:Z(.7,1.15),w:e=>.03*(1-e**2.2)+.002,nt:5,nu:1,col:e=>C0(r,i,e**.7)})}return av(e,.7)}(),p=function(){let e=tv(),t=S0(.27,.5,.07);rv(e,[[0,0,0],[.04,.375,.02],[0,.75,0]],.022,.015,S0(.24,.4,.08),S0(.25,.5,.2),4);for(let n=0;n<3;n++)nv(e,{y:.75,yaw:n/3*b,p0:.25,p1:-.22,L:.52,w:e=>.5*Math.sin(Math.PI*Math.min(1,.08+e*.8))**.8*(e>.93?.72:1),nt:7,nu:4,cup:.28,col:(e,n)=>{let r=Math.abs(e-.52+Math.abs(n)*.16);return C0(C0(t,S0(.3,.6,.12),.3+e*.6),S0(.28,.34,.27),r<.05?.5:0)}});return av(e,.5)}(),m=function(){let e=tv();rv(e,[[0,0,0],[.05,.4,0],[0,.8,0]],.02,.014,S0(.25,.5,.06),S0(.25,.5,.18),4);for(let t=0;t<5;t++)nv(e,{y:.8,yaw:t/5*b,p0:.45,p1:-.15,L:.42,w:e=>.38*Math.sin(Math.PI*(.1+e*.82))**.75,nt:5,nu:2,cup:.15,col:e=>C0([.55,.5,.3],[1,1,1],w0(0,.5,e))});return iv(e,[[.001,.87],[.05,.86],[.07,.82],[.06,.79]],8,(e,t,n)=>[Math.cos(n)*e,t,Math.sin(n)*e,S0(.12,.95,.42)]),av(e,.5)}(),h=ov({lam:1},.05,!0),_=ov({lam:1},.1,!0),v=ov({roughness:.62},.1,!0),y=()=>{let e=_0()<.74?1:1.7;return[Z(-1.75,1.75)*e,Z(-1.5,1.35)*(e>1?1.25:1)]},x={m:[],p:[],t:[],f:[]},S={m:[],t:[],f:[]},C={m:[],t:[]},w=t?2900:4700,T=0;for(let e=0;e<w*1.9&&T<w;e++){let[e,t]=y(),n=T0(e,t),r=b0(e*2.2+8,t*2.2+2);if(r<.26+.12*_0())continue;let i=ev(e,t)*Z(.72,1.2)*(.55+.9*r),a={x:e,z:t,y:0,yaw:Z(0,6.28),s:Z(.045,.085)*(.8+r*.5),sy:Z(.8,1.2),c:[i*Z(.62,1.22),i*Z(.85,1.05),i*Z(.6,1.1)]};n<=0?(a.s*=.82,(e<-.05?S:C).m.push(a)):n<.028||s(e,t)&&_0()<.6||(a.y=l(e,t)+(s(e,t)?.05:0)-.006,n<.09&&(a.s*=.75),T++,x.m.push(a))}for(let e=0;e<(t?420:640);e++){let[e,t]=y(),n=T0(e,t);if(b0(e*1.6+31,t*1.6+17)<.5||s(e,t))continue;let r=ev(e,t)*Z(.8,1.25),i={x:e,z:t,y:n?l(e,t):0,yaw:Z(0,6.28),s:Z(.085,.15),tx:Z(-.25,.25),tz:Z(-.25,.25),c:[r*Z(.85,1.15),r,r*.9]};n?n>.07&&x.t.push(i):(i.s*=.7,(e<-.08?S:C).t.push(i))}for(let e=0;e<(t?120:210);e++){let[e,t]=y(),n=T0(e,t);if(n<.12||s(e,t))continue;let r=ev(e,t);x.p.push({x:e,z:t,y:l(e,t)-.01,yaw:Z(0,6.28),s:Z(.12,.26)*(n<.3?.8:1.15),c:[r*Z(.8,1.1),r,r*.8]})}let E=[[1,.98,.95],[1,.98,.95],[.98,.8,.16],[.66,.5,.92]];for(let e=0;e<70;e++){let[e,t]=y(),n=T0(e,t);if(s(e,t)||b0(e*1.9+3,t*1.9+71)<.48)continue;let r=E[Math.floor(_0()*4)],i=ev(e,t),a={x:e,z:t,y:n?l(e,t):0,yaw:Z(0,6.28),s:Z(.075,.12),tx:Z(-.1,.4),tz:Z(-.2,.2),c:r.map(e=>e*i)};n?n>.06&&x.f.push(a):e<-.1&&(a.s*=.75,S.f.push(a))}X.musgo=fv(e,u,h,x.m),fv(e,d,_,x.p,!0),fv(e,p,v,x.t,!0),fv(e,m,v,x.f,!0),fv(n,u,h,S.m),fv(n,p,v,S.t),fv(n,m,v,S.f),fv(r,u,h,C.m),fv(r,p,v,C.t);let D=[];for(let e=0;e<64;e++){let[e,t]=y();if(T0(e,t)<.13)continue;let n=ev(e,t)*Z(.6,1.25);D.push({x:e,z:t,y:l(e,t)+.028,yaw:Z(0,6.28),s:Z(.09,.17),tx:Z(-.35,.35),tz:Z(-.3,.3),c:[n*Z(.9,1.25),n*Z(.8,1.1),n*.9]})}fv(e,function(){let e=tv();return nv(e,{p0:.35,p1:-.35,L:1,w:e=>.3*Math.sin(Math.PI*e**.8)**.8+.004,nt:12,nu:6,cup:.35,ola:.03,on:2,col:(e,t)=>{let n=Math.abs((e-Math.abs(t)*.3)*7%1),r=C0([.55,.28,.1],[.3,.12,.045],Math.abs(t)*.6+e*.25);return Math.abs(t)<.1||n<.16?C0(r,[.75,.5,.25],.5):r}}),av(e)}(),ov({roughness:.75}),D,!0);let O=[];for(let[e,t,n]of[[-1.22,.3,4],[1.22,-.18,5],[.42,-1.2,6],[-.78,-1.17,4],[-.12,.98,3],[1.02,-1,3]])for(let r=0;r<n;r++){let n=Z(0,6.28),i=.03+.022*r,a=e+Math.cos(n)*i*1.5,o=t+Math.sin(n)*i;O.push({x:a,z:o,y:l(a,o)-.01,yaw:Z(0,6),s:Z(.07,.15),tx:Z(-.1,.3),tz:Z(-.25,.25),c:[,,,].fill(ev(a,o)*Z(.9,1.15))})}fv(e,function(){let e=tv();return iv(e,[[.13,0],[.09,.15],[.075,.5],[.08,.82]],10,(e,t,n)=>[Math.cos(n)*e+.05*Math.sin(t*3),t,Math.sin(n)*e,C0([.35,.28,.18],[.86,.78,.62],w0(0,.6,t))]),iv(e,[[.001,1.08],[.07,1.078],[.14,1.06],[.21,1.03],[.28,.985],[.34,.93],[.39,.86],[.43,.76],[.41,.735],[.26,.79],[.08,.82]],44,(e,t,n,r)=>{let i=r>7;return[Math.cos(n)*e*(1+.03*Math.sin(n*5))+.05*Math.sin(2.6),t+.012*Math.sin(n*3)*e,Math.sin(n)*e*(1+.03*Math.cos(n*4)),i?C0([.62,.5,.34],[.38,.28,.17],Math.floor(n*14)%2*.7):C0(C0([.2,.055,.022],[.5,.17,.055],w0(.02,.24,e)),C0([.6,.3,.13],[.74,.56,.34],Math.floor(n*22)%2*.8),w0(.22,.42,e))]}),av(e)}(),ov({roughness:.42,envMapIntensity:.4}),O,!0);let k=[];for(let[e,t,n,r,i]of[[-1.42,-.98,.5,.46,.2],[-1.58,-.66,-.1,.42,.16],[-1.24,-1.22,1,.4,.24],[-1.78,-1,.2,.5,.3],[1.56,.7,3.4,.42,.14],[1.4,.96,3.9,.46,.2],[1.7,.84,3.1,.5,.28],[1.08,1.22,4.4,.36,.16],[1.56,-1.05,2.5,.42,.24],[-1.62,1.14,-.7,.44,.2],[-1.3,1.24,-1.2,.36,.17],[.06,-1.56,1.5,.4,.34],[-.36,1.3,-1.5,.34,.12],[.62,-1.62,1.9,.42,.34]])k.push({x:e,z:t,y:E0(e,t)+i,yaw:-n,s:r,tx:Z(-.2,.2),tz:Z(-.1,.12),c:[,,,].fill(ev(e,t)*Z(1,1.25))});fv(e,function(){let e=tv();return rv(e,[[-.62,-.12,0],[-.3,.02,0],[0,.05,0]],.018,.014,S0(.27,.45,.08),S0(.27,.5,.2),5),nv(e,{x:-.16,y:.05,p0:.22,p1:-.62,L:1.05,w:e=>.44*(e<.16?.52+.48*Math.sin(e/.16*1.57):Math.cos((e-.16)/.84*1.57)**.72)+.002,nt:64,nu:36,cup:.2,ola:.012,on:3.2,col:(e,t)=>{let n=Math.abs(t),r=(e-n*.3+.02)*8,i=Math.abs(r-Math.round(r)),a=C0(S0(.335,.62,.085),S0(.29,.6,.15),.35*e+.4*(1-n)*Math.min(1,i*2.6));return n<.05||i<.09&&e<.93?C0(a,S0(.25,.45,.4),.62):a}}),av(e)}(),ov({roughness:.3,envMapIntensity:.55},.035),k,!0);let A=tv();for(let[e,t,n,r,i,a]of[[-1.95,-1.35,.62,5,1.9,1],[2.02,-1.22,2.55,5,1.9,1.05],[-2,.95,-.42,4,1.5,.98],[2.05,1.42,3.75,4,1.5,1],[-.98,-1.78,1.25,3,1.3,.72],[.98,-1.85,1.75,3,1.2,.78],[-.95,1.72,-1.25,3,1.3,.74],[.5,1.78,-1.75,3,1.2,.72]])for(let o=0;o<r;o++){let s=r>1?o/(r-1)-.5:0;hv(A,e,E0(e,t),t,n+s*i+Z(-.08,.08),a*Z(.82,1.08)*(1-.25*Math.abs(s)),Z(.26,.4),Z(-.45,.45))}{let t=new nd(av(A),ov({roughness:.55,envMapIntensity:.2},.055));t.castShadow=t.receiveShadow=!0,e.add(t)}let j=tv();for(let e of[{x:-1.27,z:-.36,s:.19,tx:.34,tz:-.2,yaw:.25,y:.16},{x:-1.4,z:-.02,s:.15,tx:.22,tz:-.3,yaw:-.35,y:.13},{x:1.27,z:.44,s:.19,tx:.22,tz:.22,yaw:-.25,y:.16},{x:.66,z:-.99,s:.16,tx:.5,tz:.05,yaw:.1,y:.15},{x:-.6,z:-1,s:.16,tx:.5,tz:-.05,yaw:-.15,y:.15},{x:1.36,z:-.92,s:.15,tx:.4,tz:.2,yaw:.4,y:.2}]){let t=E0(e.x,e.z);rv(j,[[e.x-.1,t,e.z-.1],[e.x-.07,t+e.y*.6,e.z-.07],[e.x,t+e.y-.01,e.z]],.012,.009,S0(.25,.5,.08),S0(.25,.5,.2),6),mv(j,{...e,y:t+e.y})}{let t=new nd(av(j),ov({roughness:.48,envMapIntensity:.35},.03));t.castShadow=t.receiveShadow=!0,e.add(t)}}(n);let i={L:Tv(`L`),R:Tv(`R`),D:Tv(`D`)};X.mat=(e,t)=>{let n=new w_({color:`#fff`,roughness:.82,envMapIntensity:.28});return n.userData.s={value:t},e&&(n.onBeforeCompile=t=>{t.uniforms.uH={value:i[e]},t.uniforms.uS=n.userData.s,t.uniforms.uT=h0.t,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uH;uniform float uS,uT;`).replace(`#include <opaque_fragment>`,`
    vec4 ht=texture2D(uH,vMapUv);if(uS>0.&&ht.r+ht.b>.01){vec3 rr=reflect(-normalize(vViewPosition),normal);float an=rr.x*1.5+rr.y*1.9+.10*sin(uT*.55);
    float sw=smoothstep(.25,.75,.5+.5*sin(6.2832*(an*1.15+vMapUv.x*.35-vMapUv.y*.55)));float hm=clamp(ht.r*mix(.22,1.,sw)+ht.b*mix(1.,.22,sw),0.,1.)*uS;
    float hp=an*2.0+ht.g*1.15+(vMapUv.x*.8+vMapUv.y*1.3);vec3 rb=.5+.5*cos(6.2832*(hp+vec3(0.,.33,.67)));rb=mix(vec3(dot(rb,vec3(.33))),rb,1.15);
    float gl=pow(.5+.5*cos(6.2832*(an*1.7+ht.g*.9+vMapUv.y*.8)),6.);vec3 pl=mix(vec3(.50,.58,.64),rb,.66)*(.62+.30*gl)+gl*.36;pl=mix(pl,pl*pl*.34+vec3(.02,.03,.05),ht.a);
    float lu=clamp(dot(outgoingLight,vec3(.33)),0.,1.);outgoingLight=mix(outgoingLight,outgoingLight*.12+pl*(.42+.62*lu),hm*.90);}
    #include <opaque_fragment>`)}),n};let a=new w_({color:`#efe6d6`,roughness:.9}),o=new w_({color:`#4b0b21`,roughness:.7});X.book=new t_,n.add(X.book);let s=X.coverM=new w_({color:`#fff`,metalness:1,roughness:1,bumpScale:1.6,envMapIntensity:1}),c=X.inM=X.mat(null,0),l=new w_({color:`#5e0f2a`,roughness:.6});X.leaf=[new wv(r0,i0,.06,a0,8,2,[s,c,o])],X.pm={};for(let e=1;e<=s0;e++){let t=X.mat(e===1?`D`:`R`,1),n=X.mat(`L`,1);X.pm[2*e-1]=t,X.pm[2*e]=n,X.leaf.push(new wv(1,n0,.05,.0032,26,8,[t,n,a]))}X.ibc=X.mat(null,0);let u=new wv(r0,i0,.06,a0,8,2,[X.ibc,l,o]);u.base=a0/2,u.up(),X.book.add(u.mesh),X.leaf.forEach(e=>X.book.add(e.mesh));let d=new C_(1,1,i0,20,1,!0,Math.PI,Math.PI);d.rotateX(Math.PI/2),X.spine=new nd(d,new w_({color:`#5e0f2a`,roughness:.55,side:2})),X.spine.castShadow=!0,X.book.add(X.spine);let p=X.stamper=new t_,m=new w_({color:`#8a4b22`,roughness:.35,envMapIntensity:.9}),h=new nd(new S_([[0,0],[.06,0],[.062,.05],[.045,.1],[.04,.2],[.055,.3],[.085,.37],[.085,.44],[.05,.5],[0,.51]].map(e=>new U(...e)),40),m);h.position.y=.075;let v=new nd(new C_(.185,.19,.055,48),m),y=new nd(new C_(.178,.178,.022,48),new w_({color:`#8f2b3a`,roughness:.8}));v.position.y=.048,y.position.y=.011,[h,v,y].forEach(e=>{e.castShadow=!0,p.add(e)}),p.visible=!1,n.add(p);{let e=new tf(1,1,24,30);e.rotateX(-Math.PI/2);let t={uE:{value:null},uR:{value:0},uP:{value:0},uC:{value:new U(.5,.5)}},r=`#include <common>
    uniform sampler2D uE;uniform float uR,uP;uniform vec2 uC;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1.,0.)),f.x),mix(rh(i+vec2(0.,1.)),rh(i+vec2(1.,1.)),f.x),f.y);}
    vec3 riego(vec2 q){float d=length((q-uC)*vec2(1.,1.3));d+=.20*(rn(q*vec2(4.,5.2))-.5)+.09*(rn(q*vec2(13.,17.))-.5)+.03*(rn(q*vec2(48.,62.))-.5);return vec3(smoothstep(uR,uR-.022,d),smoothstep(uP,uP-.012,d),smoothstep(uR-.10,uR-.012,d));}`,i=new w_({roughness:.8,envMapIntensity:.28,transparent:!0,depthWrite:!1,side:2}),a=new yg({depthPacking:ua,side:2});i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,r).replace(`#include <map_fragment>`,`vec4 pl=texture2D(map,vMapUv),en=texture2D(uE,vMapUv);vec3 w=riego(vMapUv);
      vec3 pig=mix(pl.rgb,pl.rgb*pl.rgb*.80,w.z*w.x*.75);vec3 base=mix(en.rgb,mix(vec3(1.,.985,.94),en.rgb,en.a),w.y);diffuseColor=vec4(mix(base,pig,w.x),max(w.y,en.a));if(diffuseColor.a<.01)discard;`)},a.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vQ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vQ=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,r+`
varying vec2 vQ;`).replace(`#include <map_fragment>`,`if(max(riego(vQ).y,texture2D(uE,vQ).a)<.4)discard;`)};let o=new nd(e,i);o.customDepthMaterial=a,o.castShadow=o.receiveShadow=!0,o.renderOrder=4,o.visible=!1,o.frustumCulled=!1,n.add(o),X.lift={m:o,u:t,b:e.attributes.position.array.slice()}}let x=X.conf=new b_(new tf(.045,.03),new w_({side:2,roughness:.7}),110);x.castShadow=!0,x.visible=!1,x.frustumCulled=!1,n.add(x),X.C={x:.51,z:0,d:6,ph:.5,az:0,ox:0,oy:0},X.px=X.py=0,X.tx=X.ty=0,X.par=1,X.shake=0,Ev()}(l.gl),X.onFrame=w2,fb(88,`Imprimiendo el papel`),await pb(),X.blank=hb(.2,e=>e.drawImage(mt(`L`),0,0,p.w,p.h)),X.inM.map=hb(.8,li),X.ibc.map=hb(.8,ui),sy(),oy(0),f0(),fb(96,`Encuadernando`),await pb();let e=x2(`portada`);X.C={...e,ph:e.ph+.35,az:e.az-1.1,d:e.d*1.25},S2(`portada`),d0(),X.R.shadowMap.needsUpdate=!0,X.R.render(X.sc,X.cam),function(){let{hoja:e,gl:t}=l,n=(e,t)=>{for(let[n,r]of Object.entries(t))e.addEventListener(n,r)};n(e,{pointerdown:d6,pointermove:f6,pointerup:p6,pointercancel:p6,contextmenu:e=>e.preventDefault()}),e.addEventListener(`wheel`,e=>{e.preventDefault(),e6()&&_4(e.clientX,e.clientY,Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:!1}),n(t,{pointerdown:_6,pointermove:v6,pointerup:y6,pointercancel:y6}),addEventListener(`keydown`,x6),addEventListener(`keyup`,e=>{e.key===` `&&(s6=!1)}),document.addEventListener(`gesturestart`,e=>e.preventDefault())}(),st.escucharToques(),d2(),function(){for(let e of[`pointerdown`,`pointermove`,`keydown`,`wheel`])addEventListener(e,m3,{passive:!0,capture:!0});setInterval(()=>{let e=Date.now(),t=Math.min(1500,e-f3);f3=e;let{modo:n,ocupado:r}=a();if(n!==`color`||r||!Q.lamina||document.hidden||e-p3>d3)return;let i=H(Q.lamina);i.done||(i.t=(i.t||0)+t,s())},500)}(),l.gl.addEventListener(`webglcontextrestored`,()=>{ty(),X.R.shadowMap.needsUpdate=!0,X.dirty=!0}),addEventListener(`resize`,_b),addEventListener(`hashchange`,ob),addEventListener(`pagehide`,()=>a().modo===`color`&&xe()),o({listo:!0}),await mb(),u0(e,C?1:1900,w.o),requestAnimationFrame(function e(t){(function(e){let t=!1;for(let n of[...X.anims]){t=!0,n.t0===null&&(n.t0=e+n.delay);let r=h((e-n.t0)/n.ms);e<n.t0||(n.fn(n.e(r),r),r>=1&&(X.anims.delete(n),n.ok()))}let n=t||X.dirty||X.shake,r=X.tx-X.px,i=X.ty-X.py;X.par>0&&Math.abs(r)+Math.abs(i)>.002&&(X.px+=r*.08,X.py+=i*.08,t=!0);let a=e-(X.tp||e);if(X.tp=e,X.hide)return;let o=!C&&!X.quieto&&e-(X.tr||0)>30;(t||X.dirty||X.shake||o)&&(X.dirty=!1,X.tr=e,!C&&!X.quieto&&(h0.t.value+=Math.min(.08,(e-(X.tv||e))/1e3)),X.tv=e,d0(),n&&(X.R.shadowMap.needsUpdate=!0),X.R.render(X.sc,X.cam),X.onFrame&&X.onFrame(),function(e){if(e<=0||e>900||(Sv.push(e),Sv.length<yv))return;let t=Sv.sort((e,t)=>e-t)[22];Sv=[];let n=function(e,t){return t>=3||e<(t===2?xv:bv)?t:t+1}(t,h0.nivel);n!==h0.nivel&&(h0.nivel=n,n===1?(X.R.setPixelRatio(Math.min(devicePixelRatio||1,1.35)),f0()):n===2?X.musgo.count=Math.floor(X.musgo.count*.6):X.quieto=!0,X.dirty=!0)}(a))})(t),requestAnimationFrame(e)}),V.mus&&!navigator.connection?.saveData&&setTimeout(st.preparar,600)}var yb=null,bb=()=>yb??=vb().catch(e=>{console.error(e),o({error:!0,modo:`portada`,vista:`portada`,carga:{...a().carga,termino:!0}})}),$=r();function xb({nombre:e,visita:t,sellos:n,enCurso:r,error:i}){return i?{titulo:`Pasaporte para colorear`,parrafo:`Tu navegador no pudo iniciar el 3D o cargar las láminas. Recarga la página o prueba con otro navegador.`,boton:`Recargar`}:t?{titulo:e?`Pasaporte de ${e.split(` `)[0]}`:`Pasaporte para colorear`,parrafo:function(e,t){if(e===26)return`Pasaporte completo: las 26 hojas ya tienen su sello.`;if(!e&&!t)return`Todavía no ha coloreado ninguna hoja.`;let n=[];return e&&n.push(`${e} de 26 hojas selladas`),t&&n.push(t===1?`1 hoja empezada`:`${t} hojas empezadas`),`Lleva ${n.join(` y `)}. Ábrelo y mira sus láminas.`}(n,r),boton:`Ver su pasaporte`}:{titulo:`Pasaporte para colorear`,parrafo:`26 hojas con la fauna y la flora de Colombia. Elige una especie, coloréala por números y recibe su sello.`,boton:e?`Abrir mi pasaporte`:`Abrir`}}function Sb(){let e=i(e=>e.vista!==`portada`),t=i(e=>e.listo),n=i(e=>e.error),r=i(be),a=i(()=>V.who.nombre),s=i(we),c=i(()=>t?et():0),l=i(e=>e.pideToque),{titulo:u,parrafo:d,boton:f}=xb({nombre:a,visita:r,sellos:s,enCurso:c,error:n});return $.jsxs(`main`,{id:`home`,className:e?`fuera`:``,children:[$.jsx(`h1`,{children:u}),$.jsx(`p`,{children:d}),$.jsx(`p`,{id:`pideToque`,className:l?`on`:``,"aria-hidden":!l,children:`Toca la pantalla y luego inclina el celular`}),$.jsx(`button`,{type:`button`,className:`btn`,id:`abrir`,disabled:!t&&!n,onClick:n?()=>location.reload():b6,children:t||n?f:`Cargando…`}),$.jsxs(`div`,{className:`bajo`,children:[$.jsx(`button`,{type:`button`,className:`btn sec`,id:`mio2`,hidden:!r,onClick:ab,children:`Hacer el mío`}),$.jsx(`button`,{type:`button`,className:`btn`,id:`bCred`,"aria-haspopup":`dialog`,onClick:()=>o({dialogo:`creditos`}),children:`Créditos`})]})]})}var Cb={bombillo:$.jsx(`path`,{d:`M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z`}),atras:$.jsx(`path`,{d:`M15 5l-7 7 7 7`}),adelante:$.jsx(`path`,{d:`M9 5l7 7-7 7`}),cerrar:$.jsx(`path`,{d:`M6 6l12 12M18 6L6 18`}),qr:$.jsx(`path`,{d:`M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18v2M18 18h2v2h-2z`}),persona:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`12`,cy:`8`,r:`4`}),$.jsx(`path`,{d:`M4 21c1-5 4-7 8-7s7 2 8 7`})]}),descargar:$.jsx(`path`,{d:`M12 4v11M7 11l5 5 5-5M5 20h14`}),deshacer:$.jsxs($.Fragment,{children:[$.jsx(`path`,{d:`M9 14L4 9l5-5`}),$.jsx(`path`,{d:`M4 9h10a6 6 0 010 12h-3`})]}),lupa:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`11`,cy:`11`,r:`6`}),$.jsx(`path`,{d:`M20 20l-4.6-4.6M11 8.5v5M8.5 11h5`})]}),completa:$.jsx(`path`,{d:`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`}),sonido:$.jsx(`path`,{d:`M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11`}),silencio:$.jsx(`path`,{d:`M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4`})};function wb({nombre:e}){return $.jsx(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:Cb[e]})}function Tb({icono:e,nombre:t,titulo:n=t,className:r=`ico`,children:i,...a}){return $.jsxs(`button`,{type:`button`,className:r,"aria-label":t,title:n,...a,children:[$.jsx(wb,{nombre:e}),i]})}var Eb=hy?`Sonido y movimiento`:`Música y sonido`;function e8(e){let t=i(e=>e.audio),n=i(()=>V.snd||V.mus&&V.vol>0);return $.jsx(Tb,{icono:n?`sonido`:`silencio`,className:`ico son`,nombre:Eb,"aria-expanded":t,onClick:()=>o({audio:!a().audio}),...e})}function t8({activo:e,alCambiar:t,children:n,...r}){return $.jsxs(`button`,{type:`button`,className:`sw`,role:`switch`,"aria-checked":e,onClick:t,...r,children:[n,$.jsx(`i`,{})]})}var n8={negada:`El permiso de movimiento está bloqueado. Cierra Safari del todo, vuelve a entrar y toca «Permitir».`,"sin-sensor":`No llega señal del sensor. En los ajustes del sitio, permite «Sensores de movimiento», o abre la página en Chrome o Safari.`};function r8(){let e=i(l2),t=i(e=>n8[e.inclinacion]);return $.jsxs($.Fragment,{children:[$.jsx(t8,{activo:e,alCambiar:u2,children:`Mover al inclinar`}),$.jsx(`p`,{className:`problema`,role:`status`,children:e&&t})]})}function i8(){let e=i(e=>e.audio),t=i(()=>V.mus),n=i(()=>V.snd),r=i(()=>Math.round(V.vol*100));return c.useEffect(()=>{if(!e)return;let t=e=>e.target.closest(`#audio,.son`)||o({audio:!1});return document.addEventListener(`pointerdown`,t,!0),()=>document.removeEventListener(`pointerdown`,t,!0)},[e]),$.jsxs(`div`,{id:`audio`,className:`panel`,role:`group`,"aria-label":Eb,hidden:!e,children:[$.jsx(t8,{activo:t,alCambiar:()=>{V.mus=!V.mus,xe(),V.mus?st.iniciar():st.poner()},children:`Música`}),$.jsx(`label`,{htmlFor:`rVol`,children:`Volumen de la música`}),$.jsx(`input`,{type:`range`,id:`rVol`,min:`0`,max:`100`,step:`1`,value:r,disabled:!t,onChange:e=>{V.vol=e.target.value/100,st.poner(.05),xe()}}),$.jsx(t8,{activo:n,alCambiar:()=>{V.snd=!V.snd,xe(),V.snd&&Cv.pop(4)},children:`Efectos de sonido`}),hy&&$.jsx(r8,{})]})}function a8({lado:e}){let t=i(t=>t.accesos[e]);return c.useLayoutEffect(w2,[t]),$.jsxs($.Fragment,{children:[$.jsx(`button`,{type:`button`,className:`hot`,id:`hot${e}`,ref:d(`hot${e}`),hidden:!t?.visible,"aria-label":t?`${t.texto}: ${t.nombre}`:void 0,onClick:()=>t&&x3(t.pagina),children:t?.texto}),$.jsx(Tb,{icono:`bombillo`,className:`hot inf`,id:`inf${e}`,ref:d(`inf${e}`),hidden:!t,nombre:`Curiosidades: ${t?.nombre??``}`,titulo:`Curiosidades`,onClick:()=>t&&b3(t.especie)})]})}function o8(){let e=i(e=>e.vista!==`libro`),t=i(e=>e.pagina),n=i(e=>e.vertical),r=i(e=>e.vista===`libro`&&e.pagina===1&&!e.ocupado),a=i(be);return $.jsxs(`div`,{id:`libro`,hidden:e,children:[$.jsxs(`div`,{className:`barra`,children:[$.jsx(`button`,{type:`button`,className:`btn sec`,id:`cerrar`,onClick:r4,children:`Cerrar pasaporte`}),$.jsx(`span`,{className:`sp`}),$.jsx(`button`,{type:`button`,className:`btn`,id:`mio`,hidden:!a,onClick:ab,children:`Hacer el mío`}),$.jsx(Tb,{icono:`qr`,id:`compartir`,nombre:`Compartir con código QR`,onClick:sb}),$.jsx(Tb,{icono:`persona`,id:`datos`,nombre:`Editar mis datos`,titulo:`Mis datos`,hidden:a,onClick:i4}),$.jsx(e8,{})]}),$.jsx(`button`,{type:`button`,className:`hot`,id:`hotQ`,ref:d(`hotQ`),"aria-label":`Agrandar el código QR para compartir`,title:`Agrandar para compartir`,hidden:!r,onClick:sb}),$.jsx(a8,{lado:`L`}),$.jsx(a8,{lado:`R`}),$.jsxs(`nav`,{id:`nav`,"aria-label":`Hojas del pasaporte`,children:[$.jsx(Tb,{icono:`atras`,id:`prev`,nombre:`Hoja anterior`,disabled:t<=v2(),onClick:()=>t4(-1)}),$.jsx(`button`,{type:`button`,className:`btn sec`,id:`ind`,title:`Ver todas las hojas`,onClick:()=>o({dialogo:`indice`}),children:function(e,t,n){if(e<1)return`Solapa interior`;if(e>28)return`Solapa final`;if(e===1)return n?`Sus datos`:`Mis datos`;if(e===28)return n?`Sus sellos`:`Mis sellos`;if(t)return`Hoja ${e} de 27`;let r=Math.floor(e/2)*2;return`Hojas ${r} y ${r+1} de 27`}(t,n,a)}),$.jsx(Tb,{icono:`adelante`,id:`next`,nombre:`Hoja siguiente`,disabled:t>=y2(),onClick:()=>t4(1)})]})]})}var s8=2;function c8({visible:e}){let t=c.useRef(null),n=c.useRef(null);c.useEffect(()=>{if(!e)return;let n=t.current;n.width=n.clientWidth*s8,n.height=n.clientHeight*s8;let{firma:r}=ai;r&&n.getContext(`2d`).drawImage(r,0,0,n.width,n.width*r.height/r.width)},[e]);let r=e=>{let n=t.current.getBoundingClientRect();return[(e.clientX-n.left)*s8,(e.clientY-n.top)*s8]},i=e=>{t.current.setPointerCapture(e.pointerId),n.current=r(e)},a=e=>{if(!n.current)return;let i=t.current.getContext(`2d`),a=r(e);Object.assign(i,{strokeStyle:`#1d2a63`,lineWidth:5,lineCap:`round`}),i.beginPath(),i.moveTo(...n.current),i.lineTo(...a),i.stroke(),n.current=a},o=()=>{n.current&&(n.current=null,Cv.pen(),nb(t.current.toDataURL(`image/png`)))};return $.jsxs($.Fragment,{children:[$.jsxs(`p`,{className:`rotulo`,children:[`Firma `,$.jsx(`span`,{children:`(dibújala aquí)`})]}),$.jsx(`canvas`,{id:`firma`,ref:t,role:`img`,"aria-label":`Recuadro para firmar`,onPointerDown:i,onPointerMove:a,onPointerUp:o,onPointerCancel:o}),$.jsxs(`div`,{className:`fila`,children:[$.jsx(`button`,{type:`submit`,className:`btn`,id:`okForm`,children:`Listo`}),$.jsx(`button`,{type:`button`,className:`txt`,onClick:()=>{let e=t.current;e.getContext(`2d`).clearRect(0,0,e.width,e.height),nb(``)},children:`Borrar firma`})]})]})}function l8({id:e,campo:t,etiqueta:n,...r}){let a=i(()=>V.who[t]);return $.jsxs($.Fragment,{children:[$.jsx(`label`,{htmlFor:e,children:n}),$.jsx(`input`,{type:`text`,id:e,value:a,onChange:e=>E6(t,e.target.value),enterKeyHint:`done`,...r})]})}function u8(){let e=i(e=>e.vista===`datos`),t=i(e=>e.listo),n=i(()=>V.who.fav),r=i(()=>V.who.pais),a=i(()=>!!V.who.foto),s=c.useRef(null),l=c.useRef(null);return c.useEffect(()=>{e&&innerWidth>700&&s.current.querySelector(`input`).focus()},[e]),$.jsxs(`form`,{id:`form`,className:`panel`,ref:s,hidden:!e,autoComplete:`off`,onSubmit:e=>{e.preventDefault(),document.activeElement.blur(),V.who.fecha||=Date.now(),xe(),E2(!0),o({pagina:1}),S2(`libro`),u0(x2(`libro`),900).then(C2)},children:[$.jsx(`h2`,{children:`Datos del titular`}),$.jsx(l8,{id:`fNombre`,campo:`nombre`,etiqueta:`Nombre`,maxLength:34,placeholder:`Como quieras que aparezca`}),$.jsx(`label`,{htmlFor:`fPais`,children:`País de origen`}),$.jsxs(`select`,{id:`fPais`,value:r,onChange:e=>E6(`pais`,e.target.value),children:[$.jsx(`option`,{value:``,children:`Escoge uno`}),xt.map(([e,t])=>$.jsx(`option`,{value:e,children:t},e))]}),$.jsx(l8,{id:`fNacimiento`,type:`date`,campo:`nacimiento`,etiqueta:`Fecha de nacimiento`,min:_r,max:gr()}),$.jsx(`label`,{htmlFor:`fFav`,children:`Especie favorita`}),$.jsxs(`select`,{id:`fFav`,value:n,onChange:e=>E6(`fav`,e.target.value),children:[$.jsx(`option`,{value:``,children:`Escoge una`}),t&&z.map(e=>$.jsx(`option`,{value:e.key,children:e.name},e.key))]}),$.jsxs(`div`,{className:`fila`,children:[$.jsx(`button`,{type:`button`,className:`btn sec`,onClick:()=>l.current.click(),children:`Subir una foto`}),$.jsx(`button`,{type:`button`,className:`txt`,hidden:!a,onClick:tb,children:`Quitar foto`}),$.jsx(`input`,{type:`file`,ref:l,accept:`image/*`,hidden:!0,"aria-label":`Foto`,onChange:e=>{let[t]=e.target.files;e.target.value=``,t&&eb(t)}})]}),$.jsx(c8,{visible:e}),$.jsx(`small`,{children:`Tus datos y tu foto se quedan en este navegador. Si compartes tu pasaporte, solo viajan tu nombre y tu firma, y puedes quitarlos. No pongas números de documento y, mejor, no uses tu firma real: esto es para jugar.`})]})}var d8=e=>[1,3,5].map(t=>(parseInt(e.substr(t,2),16)/255).toFixed(3)).join(` `),f8=class{constructor(e){this.c=e}rect(e,t,n,r,i,a,o=1){let s=this.c;i&&(s.fillStyle=i,s.fillRect(e,t,n,r)),a&&(s.strokeStyle=a,s.lineWidth=o,s.strokeRect(e,t,n,r))}text(e,t,n,r,i={}){let a=this.c;a.font=`${i.b?700:400} ${r}px Helvetica,Arial,sans-serif`,a.fillStyle=i.k||`#222222`,a.textAlign=i.a||`left`,a.textBaseline=`alphabetic`,a.fillText(e,t,n)}group(e,t,n,r){let i=this.c;i.save(),i.translate(e,t),i.scale(n,n),r(),i.restore()}path(e,t,n,r){let i=this.c;i.lineJoin=`round`,t&&(i.fillStyle=t,i.fill(e.p,`evenodd`)),n&&(i.strokeStyle=n,i.lineWidth=r,i.stroke(e.p))}},p8=_(4,4).getContext(`2d`),m8=class{constructor(){this.o=[`1 0 0 -1 0 792 cm 1 j 1 J`]}rect(e,t,n,r,i,a,o=1){this.o.push((i?d8(i)+` rg `:``)+(a?d8(a)+` RG ${o} w `:``)+`${e} ${t} ${n} ${r} re ${i&&a?`B`:i?`f`:`S`}`)}text(e,t,n,r,i={}){p8.font=`${i.b?700:400} 100px Helvetica,Arial,sans-serif`;let a=p8.measureText(e).width*r/100;i.a===`center`&&(t-=a/2),i.a===`right`&&(t-=a);let o=[...String(e)].map(e=>e.charCodeAt(0)>255?`?`:/[()\\]/.test(e)?`\\`+e:e).join(``);this.o.push(`BT ${d8(i.k||`#222222`)} rg /F${i.b?2:1} ${r} Tf 1 0 0 -1 ${t.toFixed(2)} ${n.toFixed(2)} Tm (${o}) Tj ET`)}group(e,t,n,r){this.o.push(`q ${n} 0 0 ${n} ${e} ${t} cm`),r(),this.o.push(`Q`)}path(e,t,n,r){let i=``;for(let t of e.d){let e=t[0],n=t[1];i+=`${e/2} ${n/2} m `;for(let r=2;r<t.length;r+=2)e+=t[r],n+=t[r+1],i+=`${e/2} ${n/2} l `}this.o.push((t?d8(t)+` rg `:``)+(n?d8(n)+` RG ${r} w `:``)+i+(t&&n?`B*`:t?`f*`:`S`))}};function h8(e,t,n,r){e.rect(0,0,612,792,`#ffffff`),e.text(`Colorea con números: `+t.name,34,42,19,{b:1}),e.text(t.sci,34,55,8.5,{k:`#666666`});let i=n===`blanco`?47.2:54.4;t.pal.forEach(([t,n],r)=>{let a=34+r%10*i,o=63+(r/10|0)*25;e.rect(a,o,i-7,12.5,n,`#444444`,.5),e.text(r+1,a+(i-7)/2,o+9.4,8.6,{b:1,a:`center`,k:v(n)<.55?`#ffffff`:`#111111`});let s=5.9;p8.font=`400 100px Helvetica,Arial,sans-serif`,s=Math.min(s,(i-1.5)*100/p8.measureText(t).width),e.text(t,a+(i-7)/2,o+19,s,{a:`center`,k:`#333333`})});let a=e=>n===`color`||n===`avance`&&r.f[e]===`1`,o=(n,r,i,o,s)=>e.group(n,r,i,()=>{t.regions.forEach((n,r)=>{let i=o||a(r),c=t.pal[n.c][1];e.path(n,i?c:null,i?s===null?c:`#4b3b40`:`#6d6266`,i?.7:.9)}),e.path({d:t.heavy,p:t.hp},null,`#1d1216`,2.1);for(let n of t.inks)e.path(n,n.k);s&&t.regions.forEach((t,n)=>{if(a(n))return;let r=h(t.r*1.02,8.8,22);e.text(t.c+1,t.x,t.y+r*.36,r,{a:`center`,k:`#2b2024`})}),e.rect(0,0,1e3,1300,null,`#1d1216`,2.4)});n===`blanco`&&o(515,22,.063,!0,null);let s=63+Math.ceil(t.pal.length/10)*25+5,c=Math.min(.544,(770-s)/1300);o((612-1e3*c)/2,s,c,!1,n!==`color`),e.text(`Nombre: ______________________   Fecha: ____________`,34,784,8.5,{k:`#444444`}),e.text(`Pasaporte para colorear`,578,784,8.5,{a:`right`,k:`#444444`})}var g8=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t};async function _8(e){let t=[],n=[],r=0,i=e=>{let n=typeof e==`string`?g8(e):e;t.push(n),r+=n.length};i(`%PDF-1.4
%âãÏÓ
`);let a=e.length,o=(e,t)=>{n[e]=r,i(`${e} 0 obj
${t}
endobj
`)};o(1,`<</Type/Catalog/Pages 2 0 R>>`),o(2,`<</Type/Pages/Count ${a}/Kids[${e.map((e,t)=>`${5+t*2} 0 R`).join(` `)}]>>`),o(3,`<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>`),o(4,`<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>`);for(let t=0;t<a;t++){let a=new m8;h8(a,...e[t]);let s=g8(a.o.join(`
`)),c=``;globalThis.CompressionStream&&(s=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream(`deflate`))).arrayBuffer()),c=`/Filter/FlateDecode`),o(5+t*2,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+t*2} 0 R>>`),n[6+t*2]=r,i(`${6+t*2} 0 obj
<</Length ${s.length}${c}>>
stream
`),i(s),i(`
endstream
endobj
`)}let s=5+a*2,c=r;i(`xref
0 ${s}
0000000000 65535 f 
`);for(let e=1;e<s;e++)i(String(n[e]).padStart(10,`0`)+` 00000 n 
`);return i(`trailer
<</Size ${s}/Root 1 0 R>>
startxref
${c}
%%EOF`),new Blob(t,{type:`application/pdf`})}function v8(e,t,n,r){let i=_(r,r*792/612),a=i.getContext(`2d`);return a.scale(r/612,r/612),h8(new f8(a),e,t,n),i}var y8=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,b8=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`),x8=e=>new Promise((t,n)=>e.toBlob(e=>e?t(e):n(Error(`El navegador no pudo crear la imagen`)),`image/png`));async function S8(e,t){if(y8){let n=new File([t],e,{type:t.type});if(navigator.canShare?.({files:[n]}))try{return await navigator.share({files:[n]}),`Listo: ${e}.`}catch(e){if(e.name===`AbortError`)return`No se guardó. Puedes intentarlo otra vez.`}}let n=document.createElement(`a`);return n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),9e3),`Listo, se descargó ${e}.`}function C8(e,t){o({dialogo:`exporta`,exporta:{especie:e,version:t,aviso:``}})}var w8=e=>o({exporta:{...a().exporta,version:e}}),T8=e=>o({exporta:{...a().exporta,aviso:e}});async function E8(e){T8(`Preparando el archivo…`),await new Promise(e=>setTimeout(e,30));try{T8(await e())}catch(e){console.error(e),T8(`No se pudo crear el archivo. Intenta otra vez.`)}}var ex=(e,t)=>E8(async()=>S8(`${b8(e.name)}-${t}.pdf`,await _8([[e,t,H(e)]]))),tx=(e,t)=>E8(async()=>S8(`${b8(e.name)}-${t}.png`,await x8(v8(e,t,H(e),2200)))),nx=()=>E8(async()=>S8(`cuaderno-fauna-y-flora.pdf`,await _8(z.map(e=>[e,`blanco`,H(e)]))));async function rx(e,t){let n=_(1080,1350),r=n.getContext(`2d`),i=(e,t,n,i,a)=>{r.font=n,r.fillStyle=i,r.fillText(e,540,t,a)};r.drawImage(mt(`L`,0,1),0,0,1080,1533.6),r.fillStyle=`#6d1230`,r.fillRect(0,0,1080,250),r.textAlign=`center`,i(`Pasaporte para colorear`,122,`84px Marcellus,serif`,`#f0cd7c`),i(t,190,`600 36px Figtree,sans-serif`,`#f0cd7c`),or(r,e,190,310,700,`#3d0a1e`,4);let{nombre:a}=V.who;return a&&Te()&&i(a.slice(0,30),1110,`62px Marcellus,serif`,`#3d0a1e`,960),i(`Escanea y mira mi avance`,1190,`600 38px Figtree,sans-serif`,`#3d0a1e`),i(`Recuerdo para jugar. No es un documento oficial.`,1290,`400 26px Figtree,sans-serif`,`#4c6a70`),S8(`mi-pasaporte-qr.png`,await x8(n))}var ix=matchMedia(`(prefers-reduced-motion:reduce)`).matches;function ax({lamina:e,indice:t}){let n=c.useRef(null),r=i(()=>e3(e,t)),a=i(e=>e.color===t),[o,s]=e.pal[t];return c.useEffect(()=>{a&&n.current.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:ix?`auto`:`smooth`})},[a]),$.jsxs(`button`,{type:`button`,ref:n,className:r?`chip`:`chip ok`,"aria-pressed":a,"aria-label":`Color ${t+1}, ${o}, ${r?`faltan ${r}`:`completo`}`,style:{"--c":s,"--t":v(s)<.55?`#fff`:`#2a1018`,"--p":100*(1-r/e.need[t]),"--i":Math.min(t,16)},onClick:()=>r3(t),children:[$.jsx(`i`,{children:t+1}),$.jsxs(`span`,{children:[o,$.jsx(`small`,{children:r?r===1?`Falta 1`:`Faltan ${r}`:`Completo`})]})]})}function ox({lamina:e}){let t=i(()=>Ce(Se(e))),n=i(()=>{let{done:t,t:n}=H(e);return t?n?`, ${fr(n)}`:``:`, ${pr(n||0)}`});return $.jsx(`div`,{id:`tit`,children:$.jsxs(`div`,{children:[$.jsx(`h2`,{children:e.name}),$.jsxs(`span`,{children:[t,` %`,$.jsxs(`i`,{children:[` `,t===100?`coloreada`:`coloreado`]}),n]})]})})}function sx({lamina:e}){let t=i(e=>e.puedeDeshacer),n=i(t=>t.color<0||!e3(e,t.color));return $.jsxs(`div`,{id:`herr`,role:`toolbar`,"aria-label":`Herramientas`,children:[$.jsx(Tb,{icono:`bombillo`,id:`saber`,nombre:`Curiosidades de esta especie`,titulo:`Curiosidades`,onClick:()=>b3(e.key)}),$.jsx(Tb,{icono:`deshacer`,id:`undo`,nombre:`Deshacer`,disabled:!t,onClick:c3}),$.jsx(Tb,{icono:`lupa`,id:`pista`,nombre:`Mostrar dónde falta este color`,titulo:`¿Dónde falta?`,disabled:n,onClick:l3}),$.jsx(Tb,{icono:`completa`,id:`fit`,nombre:`Ver la hoja completa`,titulo:`Ver completa`,onClick:v4})]})}function cx(){let e=i(e=>e.vista!==`color`),t=i(e=>e.lamina),n=i(e=>e.aviso),r=i(e=>e.dato),a=z.find(e=>e.key===t);return a?$.jsxs($.Fragment,{children:[$.jsxs(`section`,{id:`color`,hidden:e,"aria-label":`Colorear`,children:[$.jsxs(`div`,{className:`arriba`,children:[$.jsx(Tb,{icono:`atras`,id:`volver`,nombre:`Volver al pasaporte`,onClick:w3}),$.jsx(ox,{lamina:a},`t-${t}`),$.jsxs(`button`,{type:`button`,className:`btn sec`,id:`imprimir`,"aria-label":`Descargar o imprimir`,onClick:()=>C8(t,Se(a)>=1?`color`:`blanco`),children:[$.jsx(wb,{nombre:`descargar`}),$.jsx(`span`,{children:`Descargar`})]}),$.jsx(e8,{})]}),$.jsx(`div`,{id:`pal`,role:`group`,"aria-label":`Paleta`,children:a.pal.map((e,n)=>$.jsx(ax,{lamina:a,indice:n},`${t}-${n}`))}),$.jsx(sx,{lamina:a}),$.jsx(`div`,{id:`tips`,role:`status`,className:n.visible?`on`:``,children:n.texto})]}),$.jsxs(`button`,{type:`button`,id:`dato`,className:`panel`,hidden:!r.visible,onClick:u3,children:[$.jsx(`b`,{children:`¿Sabías que…?`}),$.jsx(`span`,{children:r.texto})]})]}):null}function lx(){let e=i(e=>e.vista===`fin`),t=i(e=>e.sellada),n=i(we)===26,r=c.useRef(null);c.useEffect(()=>{e&&r.current.focus()},[e]);let a=z.find(e=>e.key===t);if(!a)return null;let{done:o,t:s}=H(a);return $.jsxs(`section`,{id:`fin`,className:`panel`,hidden:!e,"aria-labelledby":`hFin`,children:[$.jsx(`h2`,{id:`hFin`,children:n?`¡Pasaporte completo!`:`${a.name}: hoja sellada`}),$.jsxs(`p`,{className:`tie`,children:[yr(o).toLowerCase(),`, `,mr(o),` La coloreaste en `,fr(s||1e3),`.`]}),$.jsx(`p`,{className:`lug`,children:n?`Las 26 hojas ya tienen su sello.`:dr[t][1]}),$.jsxs(`div`,{className:`fila`,children:[$.jsx(`button`,{type:`button`,className:`btn`,id:`sig`,ref:r,onClick:E3,children:n?`Ver mis sellos`:`Siguiente hoja`}),$.jsx(`button`,{type:`button`,className:`btn sec`,onClick:()=>{S2(`libro`),u0(x2(`libro`),900).then(C2),C8(t,`color`)},children:`Descargar`}),$.jsx(`button`,{type:`button`,className:`btn sec`,onClick:()=>b3(t),children:`Curiosidades`})]})]})}var ux=C?0:240;function dx(){a().dialogo&&!a().cerrando&&(o({cerrando:!0}),setTimeout(()=>o({dialogo:null,cerrando:!1}),ux))}function fx({nombre:e,titulo:t,subtitulo:n,children:r}){let a=i(t=>t.dialogo===e),s=i(t=>t.cerrando&&t.dialogo===e),l=c.useRef(null),u=`titulo-${e}`;return c.useEffect(()=>{let e=l.current;a&&!e.open&&e.showModal(),!a&&e.open&&e.close()},[a]),$.jsx(`dialog`,{ref:l,id:e,className:s?`capa cerrando`:`capa`,"aria-labelledby":u,onCancel:e=>{e.preventDefault(),dx()},onClose:()=>a&&o({dialogo:null,cerrando:!1}),onClick:e=>e.target===l.current&&dx(),children:$.jsxs(`div`,{className:`panel`,children:[$.jsxs(`header`,{children:[$.jsxs(`div`,{children:[$.jsx(`h2`,{id:u,children:t}),n&&$.jsx(`i`,{className:`sci`,children:n})]}),$.jsx(Tb,{icono:`cerrar`,nombre:`Cerrar`,"data-x":``,onClick:dx})]}),r]})})}function px({ancho:e,alto:t,pintar:n}){let r=c.useRef(null);return c.useEffect(()=>{let e=new IntersectionObserver(([{isIntersecting:t}])=>{if(!t)return;e.disconnect();let i=r.current.getContext(`2d`);i.setTransform(1,0,0,1,0,0),n(i)});return e.observe(r.current),()=>e.disconnect()},[]),$.jsx(`canvas`,{ref:r,width:e,height:t,"aria-hidden":`true`})}function mx(e,t,{escala:n,relleno:r,grabado:i,linea:a}){if(e.scale(n,n),e.fillStyle=`#fffdf8`,e.fillRect(0,0,1e3,1300),r){cr(e,t,{fills:r,...a});return}let{vig:o}=t,s=o.width/o.height,c=Math.min(i[0],i[1]*s),l=c/s;e.drawImage(gt(o,c,l,_t[ht(t.pg)]),500-c/2,650-l/2)}var hx=e=>t=>{let{open:n,f:r}=H(e);mx(t,e,{escala:.3,relleno:n?e=>r[e]===`1`:null,grabado:[820,1060],linea:{thin:.6,hlw:4}})},gx={instrucciones:li,datos:e=>oi(e,V),sellos:e=>ri(e,V),creditos:ui},_x=e=>t=>{t.scale(300/p.w,390/p.h),gx[e](t)};function vx({pagina:e,orden:t,titulo:n,detalle:r,pintar:i}){return $.jsxs(`button`,{type:`button`,style:{"--i":Math.min(t,14)},onClick:()=>{dx(),e4(e)},children:[$.jsx(px,{ancho:300,alto:390,pintar:i}),n,r&&$.jsx(`small`,{children:r})]})}function yx(){let e=i(e=>e.dialogo===`indice`),t=i(be)?`Sus`:`Mis`;return $.jsx(fx,{nombre:`indice`,titulo:`Las hojas`,children:e&&$.jsxs(`div`,{id:`lista`,children:[$.jsx(vx,{pagina:0,orden:0,titulo:`Solapa interior`,detalle:`Cómo se usa`,pintar:_x(`instrucciones`)}),$.jsx(vx,{pagina:1,orden:1,titulo:`${t} datos`,pintar:_x(`datos`)}),z.map((e,t)=>$.jsx(vx,{pagina:e.pg,orden:t+2,titulo:e.name,detalle:`Hoja ${e.pg}, ${function(e){let{done:t,open:n}=H(e);return t?`sellada`:n?`${Ce(Se(e))} %`:`sin empezar`}(e)}`,pintar:hx(e)},e.key)),$.jsx(vx,{pagina:28,orden:14,titulo:`${t} sellos`,pintar:_x(`sellos`)}),$.jsx(vx,{pagina:29,orden:14,titulo:`Solapa final`,detalle:`Idea original y créditos`,pintar:_x(`creditos`)})]})})}var bx=420,xx=Math.round(bx*792/612);function Sx(){let e=i(e=>e.dialogo===`exporta`),{especie:t,version:n,aviso:r}=i(e=>e.exporta),a=z.find(e=>e.key===t);return $.jsxs(fx,{nombre:`exporta`,titulo:`Descargar ${a?.name??``}`,children:[$.jsx(`div`,{id:`ops`,children:e&&function(e){let t=Se(e);return[[`blanco`,`En blanco, con números`],[`color`,`Coloreada, como guía`],...t>0&&t<1?[[`avance`,`Como la llevo`]]:[]]}(a).map(([e,t])=>$.jsxs(`button`,{type:`button`,"aria-pressed":e===n,onClick:()=>w8(e),children:[$.jsx(px,{ancho:bx,alto:xx,pintar:t=>t.drawImage(v8(a,e,H(a),bx),0,0)}),t]},e))}),$.jsxs(`div`,{className:`fila`,children:[$.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>ex(a,n),children:`PDF para imprimir`}),$.jsx(`button`,{type:`button`,className:`btn sec`,onClick:()=>tx(a,n),children:`Imagen PNG`})]}),$.jsx(`div`,{className:`fila`,children:$.jsxs(`button`,{type:`button`,className:`txt`,onClick:nx,children:[`Cuaderno completo: las `,26,` láminas en blanco (PDF)`]})}),$.jsx(`p`,{className:`mensaje`,role:`status`,children:r})]})}var Cx=4;function wx({matriz:e}){let t=e.length+8,n=c.useMemo(()=>e.flatMap((e,t)=>e.map((e,n)=>e?`M${n+Cx} ${t+Cx}h1v1h-1z`:``)).join(``),[e]);return $.jsx(`svg`,{id:`qCv`,viewBox:`0 0 ${t} ${t}`,role:`img`,"aria-label":`Código QR con tu avance`,children:$.jsx(`path`,{d:n,fill:`#3d0a1e`,shapeRendering:`crispEdges`})})}function Tx(){let e=i(Te),t=i(Ee),n=i(()=>!!V.who.trazos),r=i(()=>!!V.who.nombre),a=function(e,t){if(e===26)return`Las 26 hojas selladas`;let n=e===1?`1 hoja sellada de 26`:`${e} hojas selladas de 26`;return t?`${n} y ${t} ${t===1?`empezada`:`empezadas`}`:n}(i(we),i(et)),o=ar(V),[s,l]=c.useState(``),[u,d]=c.useState(``),f=()=>rr(V);return $.jsxs(`div`,{className:`qc`,children:[o?$.jsx(wx,{matriz:o}):$.jsx(`p`,{role:`alert`,children:`No se pudo crear el código. Copia el enlace.`}),$.jsxs(`div`,{children:[$.jsx(`b`,{children:a}),$.jsx(`p`,{children:`Pídele a alguien que lo escanee con la cámara. Verá tu pasaporte con las hojas que has sellado, la fecha, el tiempo y cuánto llevas en las demás.`}),$.jsx(`p`,{children:`El código guarda tu avance de este momento. Cuando sigas coloreando, vuelve a mostrarlo.`}),r&&$.jsx(t8,{id:`qn`,activo:e,alCambiar:cb,children:`Mostrar mi nombre`}),n&&$.jsx(t8,{id:`qf`,activo:t,alCambiar:lb,children:`Mostrar mi firma`}),$.jsx(`small`,{children:`Tu foto, fecha de nacimiento y país de origen no van en el código.`}),$.jsxs(`div`,{className:`fila`,children:[$.jsx(`button`,{type:`button`,className:`btn`,id:`qCop`,onClick:async()=>{try{await navigator.clipboard.writeText(f()),l(`Enlace copiado.`)}catch{d(f()),l(`Copia el enlace desde aquí.`)}},children:`Copiar enlace`}),$.jsx(`button`,{type:`button`,className:`btn sec`,disabled:!o,onClick:async()=>{try{l(await rx(o,a))}catch(e){console.error(e),l(`No se pudo crear la tarjeta. Intenta otra vez.`)}},children:`Descargar tarjeta`})]}),u&&$.jsx(`input`,{type:`text`,id:`qUrl`,readOnly:!0,autoFocus:!0,value:u,"aria-label":`Enlace`,onFocus:e=>e.target.select()}),$.jsx(`p`,{id:`qMsg`,role:`status`,children:s})]})]})}function Ex(){let e=i(e=>e.dialogo===`comparte`),t=i(be);return $.jsx(fx,{nombre:`comparte`,titulo:t?`Compartir este pasaporte`:`Compartir mi pasaporte`,children:e&&$.jsx(Tx,{})})}function e5(){let e=i(e=>e.dialogo===`ficha`),t=i(e=>e.especie),n=z.find(e=>e.key===t),{done:r,t:a}=n?H(n):{};return $.jsx(fx,{nombre:`ficha`,titulo:n?.name,subtitulo:n?.sci,children:e&&n&&$.jsxs(`div`,{className:`fc`,children:[$.jsx(px,{ancho:500,alto:650,pintar:e=>mx(e,n,{escala:.5,relleno:r?()=>!0:null,grabado:[840,1080],linea:{thin:.4,hlw:3}})}),$.jsxs(`div`,{children:[$.jsx(`dl`,{children:lr[t].dc.map(([e,t])=>$.jsxs(`div`,{children:[$.jsx(`dt`,{children:e}),$.jsx(`dd`,{children:t})]},e))}),$.jsx(`ul`,{children:ur(n).map((e,t)=>$.jsx(`li`,{style:{"--i":t*3},children:e},e))}),!!r&&$.jsxs(`p`,{className:`sello`,children:[`Sellada el `,yr(r).toLowerCase(),`, `,mr(r),a?` La coloreaste en ${fr(a)}.`:``,` `,dr[t][1]]})]})]})})}var t5=[{lamina:`Café`,autor:`Brian Smith, American Bird Conservancy, vía U.S. Fish and Wildlife Service`,version:`2.0`},{lamina:`Rana dardo dorada`,autor:`Holger Krisp`,version:`3.0`},{lamina:`Gallito de roca`,autor:`Jerry Thompson`,version:`2.0`}];function n5(){return $.jsxs(fx,{nombre:`creditos`,titulo:`Créditos`,children:[$.jsxs(`div`,{className:`idea`,children:[$.jsx(`i`,{"aria-hidden":`true`}),$.jsx(`span`,{children:`Idea original de`}),$.jsx(`strong`,{children:`Andrea Catalina Arenas Quesada`})]}),$.jsx(`h3`,{children:`Fotografías de referencia`}),$.jsx(`p`,{children:`Las láminas son dibujos hechos a partir de fotografías de uso libre, casi todas CC0 o de dominio público, de Wikimedia Commons. Estas tres piden crédito y fueron adaptadas:`}),$.jsx(`ul`,{children:t5.map(({lamina:e,autor:t,version:n})=>$.jsxs(`li`,{children:[$.jsxs(`b`,{children:[e,`:`]}),` `,t,`,`,` `,$.jsxs(`a`,{href:`https://creativecommons.org/licenses/by/${n}/`,target:`_blank`,rel:`noopener`,children:[`CC BY `,n]})]},e))})]})}function r5(){let e=i(e=>e.vista===`portada`);return c.useEffect(()=>{bb()},[]),$.jsxs($.Fragment,{children:[$.jsx(`canvas`,{id:`gl`,ref:d(`gl`),"aria-hidden":`true`}),$.jsx(`div`,{id:`velo`,ref:d(`velo`),children:$.jsx(`canvas`,{ref:d(`veloLienzo`)})}),$.jsx(`canvas`,{id:`sheet`,ref:d(`hoja`),role:`img`,"aria-label":`Lámina para colorear por números`}),$.jsx(Sb,{}),$.jsx(e8,{id:`sonHome`,hidden:!e}),$.jsx(o8,{}),$.jsx(u8,{}),$.jsx(cx,{}),$.jsx(i8,{}),$.jsx(lx,{}),$.jsx(yx,{}),$.jsx(Sx,{}),$.jsx(Ex,{}),$.jsx(e5,{}),$.jsx(n5,{})]})}export{r5 as default};