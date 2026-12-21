import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{a as t,n,t as r}from"./react.Dee0V5nA.js";import{$ as i,A as a,Bt as o,C as s,D as c,E as l,M as u,Mt as d,N as f,O as p,Ot as m,S as h,T as g,Tt as _,Vt as v,_ as y,_t as b,a as x,b as S,c as C,d as w,f as T,ft as E,g as D,gt as O,h as k,ht as A,i as ee,jt as j,k as te,kt as ne,l as re,m as M,o as N,ot as P,p as F,rt as I,s as L,t as R,tt as ie,u as ae,ut as z,v as oe,w as se,wt as ce,x as le,y as ue,zt as B}from"./index.BPEEpLpH.js";import{n as de,t as V}from"./Text.BLuITk0n.js";import{t as fe}from"./useViewportHeight.BfWL_xh4.js";import{_ as pe,c as me,f as he,h as H,i as ge,m as U,p as _e}from"./AppleText.vOxQE5FE.js";import{t as et}from"./dist.BgX3mGo9.js";import{t as tt}from"./Tappable.CRcf83Tj.js";import{n as nt,r as rt}from"./elements.DJD9eD8G.js";import{n as it,t as W}from"./use-transform.CPSREQ7S.js";import{t as at}from"./useResizeObserver.Bp3l4dVN.js";import{t as ot}from"./FitText.saeJe0I4.js";import{t as st}from"./number.C4EhEtnV.js";import{t as ct}from"./TabContent.CzNPnIff.js";import{t as lt}from"./useModal.BJMZ_aRV.js";import{t as ut}from"./ModalView.DXMKoW2y.js";import{t as dt}from"./Arrow Down Circle Fill.D0Q8zeqe.js";import{t as ft}from"./animate.CvLjCc3V.js";import{it as pt}from"./multi-value.DLiwmmZe.js";var G=e(t(),1);t();var K=n(),mt=`UQDYzZmfsrGzhObKJUw4gzdeIxEai3jAFbiGKGwxvxHinf4K`,ht=`/prototype/gramWallet`,gt=`${ht}/send`,q=r(),_t=e=>q.jsx(`svg`,{width:28,height:28,viewBox:`0 0 28 28`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:q.jsx(`path`,{d:`M16.9423 6.02112C18.0591 6.02112 18.6178 6.02121 19.1229 6.17737C19.5699 6.3156 19.9847 6.54211 20.3427 6.84338C20.7471 7.18379 21.0494 7.65319 21.6532 8.59241L23.2011 11.0016C23.6642 11.722 23.896 12.0825 23.9589 12.4615C24.0142 12.7957 23.9776 13.1389 23.8524 13.4537C23.7105 13.8108 23.4072 14.1138 22.8016 14.7194L15.6972 21.8239C15.1031 22.4179 14.8053 22.7155 14.4628 22.8268C14.1617 22.9245 13.8371 22.9246 13.536 22.8268C13.1935 22.7155 12.8967 22.4179 12.3026 21.8239L5.19716 14.7194C4.59171 14.1139 4.28935 13.8107 4.14735 13.4537C4.0222 13.1389 3.98557 12.7958 4.04091 12.4615C4.10375 12.0825 4.33475 11.7218 4.79774 11.0016L6.34657 8.59241C6.95031 7.65326 7.25269 7.18377 7.65712 6.84338C8.01512 6.54212 8.42982 6.31557 8.87684 6.17737C9.38185 6.02126 9.94012 6.02112 11.0565 6.02112H16.9423ZM15.3016 11.0319L12.1102 12.2135L15.3016 13.3942L16.4833 16.5865L17.664 13.3942L20.8563 12.2135L17.664 11.0319L16.4833 7.84045L15.3016 11.0319Z`,fill:`white`})}),en=.055,tn=.32865,nn=.073114,rn=.106987,an=3,on=.4,sn=2,cn=-.104458,ln=.948985,J=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Y=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],X=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Z=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Q=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],un=e=>Math.hypot(e[0],e[1],e[2]),dn=e=>X(e,1/un(e)),fn=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],pn=(e,t)=>{let n=Y(e,t);return Z(n,n)};function mn(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float32Array([i,r*a,-n*a,0,0,n,r,0,a,-r*i,n*i,0,0,0,0,1])}function hn(e,t){return[e[0]*t[0]+e[4]*t[1]+e[8]*t[2]+e[12]*t[3],e[1]*t[0]+e[5]*t[1]+e[9]*t[2]+e[13]*t[3],e[2]*t[0]+e[6]*t[1]+e[10]*t[2]+e[14]*t[3],e[3]*t[0]+e[7]*t[1]+e[11]*t[2]+e[15]*t[3]]}function gn(e){let t=new Float32Array(16);for(let n=0;n<4;n++)for(let r=0;r<4;r++)t[n*4+r]=e[r*4+n];return t}var _n=e=>(1-e/6)/ln,er=e=>[e[0]/_n(e[2]),e[1]/_n(e[2])];function tr(e,t,n=!0){let r=1.52/t*Math.max(1,1/Math.max(e,.01)),i=r*e;if(n){let e=1/ln,t=-.17562623926265078,n=.12/r;return new Float32Array([1/i,0,0,0,0,1/r,0,0,0,n*t,-.17562623926265078,t,0,n*e,.5*e,e])}return new Float32Array([1/i,0,0,0,0,1/r,0,0,0,0,-1/12,0,0,.12/r,.5,1])}function nr(){let e=[[.70024,1],[1,.70024],[1,-.70024],[.70024,-1],[-.70024,-1],[-1,-.70024],[-1,.70024],[-.70024,1]],t=[[.498552,.631807],[.631807,.498552],[.631807,-.498552],[.498552,-.631807],[-.498552,-.631807],[-.631807,-.498552],[-.631807,.498552],[-.498552,.631807]],n=[[.965,.583526,!0],[1,.571526,!0],[.99,-.081806,!1],[1,-.112806,!1],[.978,-.151806,!1],[.025,-1.07157,!1],[.009,-1.08757,!1]].map(([n,r,i])=>[...Array(8).keys()].map(a=>{let o=i?t[a]:e[a];return[o[0]*n,r,o[1]*n]})),r=[];function i(e,t){let n=e,i=dn(Q(Y(n[1],n[0]),Y(n[2],n[0]))),a=X(n.reduce(J,[0,0,0]),1/n.length);Z(i,Y(a,[0,-.12,0]))<0&&(n=[...n].reverse(),i=X(i,-1)),t!==3&&r.push([...i,-Z(i,n[0])])}i(n[0],0);for(let e=0;e<n.length-1;e++)for(let t=0;t<8;t++){let r=(t+1)%8;i([n[e][t],n[e+1][t],n[e+1][r],n[e][r]],e===1?1:e===4?2:3)}return r}function rr(e,t){let n=e.map(e=>[e[0],e[1],e[2]]),r=e.map((e,t)=>t===0?[1,0,0]:t<=8?[0,1,0]:[0,0,1]),i=e.map(e=>e[3]+t),a=2e-6,o=[];for(let t=0;t<e.length-2;t++)for(let r=t+1;r<e.length-1;r++)for(let a=r+1;a<e.length;a++){let s=n[t],c=n[r],l=n[a],u=Z(s,Q(c,l));if(Math.abs(u)<1e-8)continue;let d=X(J(J(X(Q(c,l),-i[t]),X(Q(l,s),-i[r])),X(Q(s,c),-i[a])),1/u);e.every((e,t)=>Z(n[t],d)+i[t]<2e-7)&&(o.some(e=>pn(e,d)<1e-10)||o.push(d))}let s=[],c=[];for(let r of o){let o=e.map((e,t)=>t).filter(e=>Math.abs(Z(n[e],r)+i[e])<a),l=[0,0,0];e:for(let e=0;e<o.length-2;e++)for(let t=e+1;t<o.length-1;t++)for(let r=t+1;r<o.length;r++){let i=n[o[e]],a=n[o[t]],s=n[o[r]],c=Z(i,Q(a,s));if(!(Math.abs(c)<1e-8)){l=X(J(J(Q(a,s),Q(s,i)),Q(i,a)),1/c);break e}}s.push(J(r,X(l,t))),c.push(l)}let l=t/en,u=s.map(e=>e[1]>.4?Math.min(tn*l,.34):e[1]>-.5?nn*l:t),d=s.map((e,t)=>Y(e,X(c[t],u[t])));function f(e,t,n){let r=X(e.reduce((e,n)=>J(e,t[n]),[0,0,0]),1/e.length),i=dn(Q(Math.abs(n[1])<.9?[0,1,0]:[1,0,0],n)),a=Q(n,i),o=e=>{let n=Y(t[e],r);return Math.atan2(Z(n,a),Z(n,i))};return[...e].sort((e,t)=>o(e)-o(t))}let p=(e,t)=>`${Math.min(e,t)},${Math.max(e,t)}`,m=e.map(()=>[]),h=o.map(()=>[]),g=new Map;for(let t=0;t<e.length;t++){let e=o.map((e,t)=>t).filter(e=>Math.abs(Z(n[t],o[e])+i[t])<a);if(!(e.length<3)){m[t]=f(e,o,n[t]);for(let e=0;e<m[t].length;e++){let n=m[t][e],r=m[t][(e+1)%m[t].length];h[n].push(t);let i=p(n,r);g.has(i)||g.set(i,{a:Math.min(n,r),b:Math.max(n,r),faces:[]}),g.get(i).faces.push(t)}}}let _=(e,t,n,r)=>n===0?e:n===r?t:dn(fn(e,t,n/r)),v=(e,t,n,r)=>({normal:_(e.normal,t.normal,n,r),material:fn(e.material,t.material,n/r)}),y=new Map;for(let{faces:e}of g.values()){let t=Math.min(e[0],e[1]),i=Math.max(e[0],e[1]),a={normal:n[t],material:r[t]},o={normal:n[i],material:r[i]};y.set(p(t,i),[...[,,,,].keys()].map(e=>v(a,o,e,an)))}let b=[],x=(e,t,n,r=[0,0])=>({p:e,n:t,s:[r[0],r[1],n]}),S=(e,t)=>x(J(d[e],X(t.normal,u[e])),t.normal,3,t.material);function C(e,t,n){Z(Q(Y(t.p,e.p),Y(n.p,e.p)),Y(X(J(J(e.p,t.p),n.p),1/3),[0,-.12,0]))>0?b.push(e,t,n):b.push(e,n,t)}let w=(e,t,n,r)=>{C(e,t,n),C(e,n,r)},T=new Map,E=[...g.values()].sort((e,t)=>e.a===t.a?e.b-t.b:e.a-t.a);for(let e of E){let t=e.faces,n=y.get(p(t[0],t[1])),r=Math.max(1,Math.ceil(Math.sqrt(pn(s[e.a],s[e.b]))/on)),i=[];for(let t=0;t<=r;t++){if(t===0){i.push(n.map(t=>S(e.a,t)));continue}if(t===r){i.push(n.map(t=>S(e.b,t)));continue}let a=t/r,o=a*a*(3-2*a),l=u[e.a]+(u[e.b]-u[e.a])*o,d=(u[e.b]-u[e.a])*6*a*(1-a),f=fn(c[e.a],c[e.b],a),p=Y(fn(s[e.a],s[e.b],a),X(f,l)),m=Y(Y(Y(s[e.b],s[e.a]),X(Y(c[e.b],c[e.a]),l)),X(f,d)),h=dn(Q(n[0].normal,n[n.length-1].normal));i.push(n.map((e,t)=>{let n=dn(Q(J(m,X(e.normal,d)),Q(h,e.normal)));return Z(n,e.normal)<0&&(n=X(n,-1)),(t===0||t===an)&&(n=e.normal),x(J(p,X(e.normal,l)),n,3,e.material)}))}T.set(p(e.a,e.b),i);for(let e=0;e<r;e++)for(let t=0;t<an;t++)w(i[e][t],i[e+1][t],i[e+1][t+1],i[e][t+1])}for(let e=0;e<m.length;e++){if(m[e].length<3)continue;let t=n[e],r=e===0?0:e<=8?1:2,i=[];for(let n=0;n<m[e].length;n++){let a=m[e][n],o=m[e][(n+1)%m[e].length],s=p(a,o),c=g.get(s).faces,l=e===Math.min(c[0],c[1])?0:an,u=T.get(s),d=a<o?u:[...u].reverse();for(let e of d.slice(0,-1))i.push(x(e[l].p,t,r))}let a=x(X(i.reduce((e,t)=>J(e,t.p),[0,0,0]),1/i.length),t,r);for(let e=0;e<i.length;e++)C(a,i[e],i[(e+1)%i.length])}for(let e=0;e<d.length;e++){let t=h[e];if(t.length<3)continue;let i=dn(t.reduce((e,t)=>J(e,n[t]),[0,0,0])),a={normal:i,material:X(t.reduce((e,t)=>J(e,r[t]),[0,0,0]),1/t.length)},o=f(t,n,i),s=S(e,a);for(let t=0;t<o.length;t++){let n=o[t],r=o[(t+1)%o.length],i=y.get(p(n,r)),c=n<r?i:[...i].reverse();for(let t=0;t<an;t++){let n=(n,r)=>S(e,v(a,c[t+n],r,sn));C(s,n(0,1),n(1,1));for(let e=1;e<sn;e++)w(n(0,e),n(1,e),n(1,e+1),n(0,e+1))}}}return b.map(({p:e,n:t,s:n})=>{let[r,i,a]=e,o=rn,s=1-o*a*a,c=1-o*r*r,l=-2*o*r*a,u=s*c-l*l,d=dn([(c*t[0]-l*t[2])/u,t[1],(s*t[2]-l*t[0])/u]);return{p:[r*s,i,a*c],n:d,s:n}})}function ir(e,t,n){return{vertices:e,incoming:t,outgoing:n,sample(r,i){let a=(r+1)%e.length,o=e[r],s=[o[0]+n[r][0],o[1]+n[r][1]],c=e[a],l=[c[0]+t[a][0],c[1]+t[a][1]],u=1-i,d=[u*u*u,3*u*u*i,3*u*i*i,i*i*i];return[o[0]*d[0]+s[0]*d[1]+l[0]*d[2]+c[0]*d[3],o[1]*d[0]+s[1]*d[1]+l[1]*d[2]+c[1]*d[3]]}}}var ar=(e,t)=>ir(e.vertices.map(e=>[e[0]*t,e[1]*t]),e.incoming.map(e=>[e[0]*t,e[1]*t]),e.outgoing.map(e=>[e[0]*t,e[1]*t])),or=ir([[1.3,-80.9],[17.6,-39.5],[38.9,-20.7],[80.3,-3.1],[38.9,15.7],[17.6,37],[0,80.9],[-17.6,37],[-38.9,15.7],[-80.3,-3.1],[-38.9,-20.7],[-16.3,-40.8]],[[-6.3,0],[-6.3,-15.1],[-11.3,-3.8],[0,-6.3],[13.8,-5],[5,-11.3],[6.3,0],[6.3,16.3],[11.3,3.8],[0,7.5],[-15.1,5],[-5,11.3]],[[5,0],[3.8,10],[13.8,5],[0,7.5],[-11.3,3.8],[-6.3,16.3],[-6.3,0],[-3.8,-11.3],[-16.3,-6.3],[0,-6.3],[11.3,-3.8],[6.3,-16.3]]),sr=ir([[1.3,-80.9],[9,-23],[20.8,-12.6],[80.3,-3.1],[20.8,7.6],[9,19.4],[0,80.9],[-10.5,19.4],[-22.3,7.6],[-80.3,-3.1],[-22.3,-12.6],[-9.8,-23.7]],[[-6.3,0],[-3.5,-8.4],[-6.3,-2.1],[0,-6.3],[7.7,-2.8],[2.8,-6.3],[6.3,0],[3.5,9.1],[6.3,2.1],[0,7.5],[-8.4,2.8],[-2.8,6.3]],[[5,0],[2.1,5.6],[7.7,2.8],[0,7.5],[-6.3,2.1],[-3.5,9.1],[-6.3,0],[-2.1,-6.3],[-9.1,-3.5],[0,-6.3],[6.3,-2.1],[3.5,-9.1]]),cr=ir([[1.8,-113.5],[24.6,-55.4],[54.6,-29],[112.7,-4.4],[54.6,22],[24.6,51.9],[0,113.5],[-24.6,51.9],[-54.6,22],[-112.7,-4.4],[-54.6,-29],[-22.9,-57.2]],[[-8.8,0],[-8.8,-21.1],[-15.8,-5.3],[0,-8.8],[19.4,-7],[7,-15.8],[8.8,0],[8.8,22.9],[15.8,5.3],[0,10.6],[-21.1,7],[-7,15.8]],[[7,0],[5.3,14.1],[19.4,7],[0,10.6],[-15.8,5.3],[-8.8,22.9],[-8.8,0],[-5.3,-15.8],[-22.9,-8.8],[0,-8.8],[15.8,-5.3],[8.8,-22.9]]),lr=ir([[1.8,-113.5],[12.9,-32],[29.5,-17.3],[112.7,-4.4],[29.5,11],[12.9,27.7],[0,113.5],[-14.5,27.7],[-31.1,11],[-112.7,-4.4],[-31.1,-17.3],[-13.5,-32.9]],[[-8.8,0],[-4.9,-11.7],[-8.8,-2.9],[0,-8.8],[10.7,-3.9],[3.9,-8.8],[8.8,0],[4.9,12.7],[8.8,2.9],[0,10.6],[-11.7,3.9],[-3.9,8.8]],[[7,0],[2.9,7.8],[10.7,3.9],[0,10.6],[-8.8,2.9],[-4.9,12.7],[-8.8,0],[-2.9,-8.8],[-12.7,-4.9],[0,-8.8],[8.8,-2.9],[4.9,-12.7]]),ur=ir([[108.5,0],[0,108.5],[-108.5,0],[0,-108.5]],[[0,-59.9],[59.9,0],[0,59.9],[-59.9,0]],[[0,59.9],[-59.9,0],[0,-59.9],[59.9,0]]),dr=ir([[0,-53.2],[53.2,0],[0,53.2],[-53.2,0]],[[-3.1,50.4],[-50.8,-2.9],[2.1,-49.7],[50.1,3.5]],[[2.5,50.2],[-50.8,3.5],[-3.1,-49.7],[50.1,-2.7]]);function fr(e,t,n,r){for(let i=0;i<e.vertices.length;i++)for(let a=0;a<16;a++)for(let o of[-1,a/16,(a+1)/16]){let a=o<0?[0,0]:e.sample(i,o),s=o<0?[0,0]:t.sample(i,o);r.push(a[0],a[1],s[0],s[1],n)}return r}function pr(e,t,n){let r=1/0,i=null;for(let a=0;a<e.length;a+=3){let o=e[a],s=e[a+1],c=e[a+2],l=Y(s.p,o.p),u=Y(c.p,o.p),d=Q(n,u),f=Z(l,d);if(Math.abs(f)<1e-10)continue;let p=Y(t,o.p),m=Z(p,d)/f,h=Q(p,l),g=Z(n,h)/f,_=Z(u,h)/f;if(m<-1e-5||g<-1e-5||m+g>1.00001||_<=0||_>=r)continue;r=_;let v=dn(J(J(X(o.n,1-m-g),X(s.n,m)),X(c.n,g)));i={position:J(t,X(n,_)),normal:v}}return i}function mr(){let e=nr(),t=rr(e,en),n=new Float32Array(t.length*9);t.forEach((e,t)=>n.set([...e.p,...e.n,...e.s],t*9));let r=mn(cn,0),i=t.map(e=>er(hn(r,[...e.p,1]))),a=i.reduce((e,t)=>Math.max(e,Math.abs(t[0])),0),o=i.reduce((e,t)=>Math.max(e,t[1]),-1/0),s=[Math.cos(cn),Math.sin(cn),223.95/a,o],c=gn(r),l=[...Array(8).keys()].map(e=>{if(e===0){let e=a/(447.9*.75/2),n=function(e){return{origin:[0,0,6,1],direction:[...dn([e[0]/ln,e[1]/ln,-6]),0]}}([42.375*e,o-105.075*e]),r=hn(c,n.origin),i=hn(c,n.direction),s=pr(t,r.slice(0,3),i.slice(0,3));if(!s)throw Error(`The branded sparkle must lie on the front facet`);return s}let n=e*Math.PI/4+Math.PI/8,r=e%3==0?.56:e%3==1?-.02:-.54,i=pr(t,[0,r,0],[Math.sin(n),0,Math.cos(n)]);if(!i)throw Error(`Sparkle anchor must intersect the diamond`);return i}),u=[];fr(ur,ur,0,u),fr(cr,lr,1,u),fr(or,sr,2,u);let d=[];fr(ar(ur,256/108.5),ar(ur,256/108.5),3,d),fr(dr,dr,4,d);let f=[];for(let e=0;e<=90;e++){let n=mn(cn,e*Math.PI/360),r=1/0,i=-1/0;for(let e=0;e<t.length;e++){let a=er(hn(n,[...t[e].p,1]))[0];a<r&&(r=a),a>i&&(i=a)}f.push((i-r)/2)}let p=new Set,m=[];for(let e of t){let t=e.p.map(e=>Math.round(e*40)).join(`,`);p.has(t)||(p.add(t),m.push([...e.p,1]))}return{vertices:n,lensVertices:m,vertexCount:t.length,planes:new Float32Array(e.flat()),planeCount:e.length,anchorPositions:new Float32Array(l.flatMap(e=>[...e.position,1])),anchorNormals:new Float32Array(l.flatMap(e=>[...e.normal,0])),mainSparkles:new Float32Array(u),smallSparkles:new Float32Array(d),facetProjection:s,widths:f}}function hr(e,t,n){let r=Math.PI/2,i=Math.abs(t-r*Math.round(t/r)),a=Math.min(90,i*360/Math.PI),o=Math.min(89,Math.floor(a)),s=a-o,c=e[o],l=e[o+1],u=o===0?0:(l-e[o-1])/2,d=o===89?0:(e[o+2]-c)/2,f=c+s*(u+s*(3*(l-c)-2*u-d+s*(2*(c-l)+u+d))),p=Math.sin(2*i),m=e[0]*(1-.035*p*p),h=Math.min(1,Math.max(0,(Math.abs(Math.sin(n))-Math.sin(.25))/(Math.sin(.96)-Math.sin(.25)))),g=h*h*(3-2*h);return 1+(m/f-1)*(1-g)}var gr=(e,t,n)=>Math.min(n,Math.max(t,e)),_r=e=>{let t=gr(e,0,1);return t*t*(3-2*t)},ei=(e,t,n)=>e+(t-e)*n,ti=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function ni(e,t,n){let r=gr(e,0,1);if(r===0||r===1)return r;let i=0,a=1;for(let e=0;e<18;e++){let e=(i+a)*.5,o=1-e;3*o*o*e*t[0]+3*o*e*e*n[0]+e*e*e<r?i=e:a=e}let o=(i+a)*.5,s=1-o;return 3*s*s*o*t[1]+3*s*o*o*n[1]+o*o*o}var ri={blue:0,white:1,cool:2},ii={spinBoost:12.6,spinDecay:.95/1.4,steadyStarCount:240,burstStarCount:144,extraAngle(e){return this.spinBoost*this.spinDecay*(1-Math.exp(-Math.max(0,e)/this.spinDecay))},angularTravel(e,t,n){return n===0?0:n*Math.max(0,t-e)+Math.sign(n)*(this.extraAngle(t)-this.extraAngle(e))},highlightTime(e,t){let n=Math.max(0,e);return t?n+4*this.spinDecay*(1-Math.exp(-n/this.spinDecay)):n},particleTime(e,t){let n=Math.max(0,e);return t?n+2.2*(1-Math.exp(-n)):n}},ai=6.4,oi=1.1,si=6*Math.PI,ci=.8,li=1.4,ui=.15,di=class{constructor(e,t,n,r,i){Object.assign(this,{velocity:e,boost:t,decayTime:n,responseTime:r,isFast:i})}step(e,t){let n=this.velocity;this.boost*=Math.exp(-e/this.decayTime);let r=t+this.boost;return this.velocity+=(r-this.velocity)*(1-Math.exp(-e/this.responseTime)),Math.abs(this.boost)<.001&&Math.abs(this.velocity-t)<.001&&(this.boost=0,this.velocity=t),(n+this.velocity)*.5*e}},fi=class e{constructor(){this.yaw=0,this.pitch=cn,this.isDragging=!1,this.zoom=1,this.targetYaw=0,this.targetPitch=cn,this.rawPitchOffset=0,this.yawSpringVelocity=0,this.pitchSpringVelocity=0,this.yawVelocity=0,this.tilt=0,this.releaseDecay=0,this.releaseTilt=0,this.spinVelocity=0,this.spinDecay=.7,this.lastDragTime=0,this.timeSinceRelease=10,this.tapRotation=null,this.entranceInterrupted=!1,this.spinAtPress=0}clone(){let t=Object.assign(new e,this);return this.tapRotation&&(t.tapRotation=Object.assign(new di,this.tapRotation)),t}tap(e,t,n,r){if(this.isDragging)return null;let i=Math.abs(t)*li,a,o=this.tapRotation;if(o){let e=Math.max(Math.abs(o.boost),Math.abs(o.velocity-t)),n=Math.max(Math.abs(o.velocity),Math.abs(t+o.boost));if(o.isFast&&n>i)return null;a=!o.isFast&&e>.12}else{if(n===`entrance`&&!this.entranceInterrupted&&t!==0){let e=ii.spinBoost*Math.exp(-Math.max(0,r)/ii.spinDecay);if(Math.abs(t)+e>i)return null}a=!1}let s=1/120,c=o?o.velocity:this.automaticTravel(r,r+s,t,n)/s*Math.min(this.timeSinceRelease/.75,1);return this.startRotation(e,c+this.yawVelocity,a),a}offsetYaw(e){this.yaw+=e,this.targetYaw+=e}setSpin(e,t){this.isDragging||(this.tapRotation=null,this.spinVelocity=e,this.spinDecay=Math.max(t,.05))}spin(e,t){this.spinVelocity+=e,this.spinDecay=Math.max(t,.05)}fling(e){if(this.isDragging)return;let t=this.yawSpringVelocity;this.targetYaw=this.yaw,this.yawSpringVelocity=0,this.startRotation(e,t,!0)}startRotation(e,t,n){this.tapRotation=new di(t,e*(n?ii.spinBoost:3.36),n?ii.spinDecay:.85,n?.08:.16,n),this.entranceInterrupted=!0,this.yawVelocity=0,this.timeSinceRelease=.75}begin(e){this.isDragging=!0,this.tapRotation=null,this.targetYaw=this.yaw,this.targetPitch=this.pitch;let t=gr(this.pitch-cn,-1.1+.001,1.0990000000000002);this.rawPitchOffset=t/(1-Math.abs(t)/oi),this.yawSpringVelocity=0,this.pitchSpringVelocity=0,this.yawVelocity=0,this.spinAtPress=this.spinVelocity,this.spinDecay=ui,this.lastDragTime=e}drag(e,t,n,r){if(!this.isDragging)return;let i=Math.PI/Math.max(n,100),a=e*i;this.targetYaw+=a,this.rawPitchOffset+=t*i,this.targetPitch=cn+this.rawPitchOffset/(1+Math.abs(this.rawPitchOffset)/oi);let o=gr(r-this.lastDragTime,1/240,.1);this.yawVelocity=gr(a/o,-5,5),this.lastDragTime=r}end(e,{cancelled:t=!1,releaseVelocity:n=null}={}){this.isDragging=!1,this.timeSinceRelease=0,this.targetPitch=cn,t||(this.pitchSpringVelocity-=this.releaseTilt,this.releaseDecay>0&&e-this.lastDragTime<=.12&&(this.spinVelocity+=n??this.yawVelocity,this.spinDecay=Math.max(this.releaseDecay,.05),this.yawVelocity=0)),(t||e-this.lastDragTime>.12)&&(this.yawVelocity=0),t&&(this.targetYaw=this.yaw,this.yawSpringVelocity=0,this.pitchSpringVelocity=0)}step(e,t,n,r=`continuous`,i=0){if(e=gr(e,0,.05),n){this.tapRotation=null,this.isDragging?(this.yaw=this.targetYaw,this.pitch=this.targetPitch):(this.targetYaw=this.yaw,this.pitch=cn,this.targetPitch=this.pitch),this.yawSpringVelocity=this.pitchSpringVelocity=this.yawVelocity=this.spinVelocity=0;return}let a=e;for(;a>0;){let e=Math.min(a,1/120),n=Math.max(0,i-a+e);if(this.spinVelocity!==0){let t=Math.exp(-e/this.spinDecay),n=this.spinVelocity*this.spinDecay*(1-t);this.spinVelocity*=t,Math.abs(this.spinVelocity)<.002&&(this.spinVelocity=0),this.targetYaw+=n,this.yaw+=n}if(!this.isDragging){this.timeSinceRelease+=e;let i=Math.exp(-4.2*e);this.targetYaw+=this.yawVelocity*(1-i)/4.2,this.yawVelocity*=i;let a=(this.tapRotation?this.tapRotation.step(e,t):this.automaticTravel(Math.max(0,n-e),n,t,r))*Math.min(this.timeSinceRelease/.75,1);this.targetYaw+=a,this.yaw+=a,this.targetPitch=cn+this.tilt}let o=si*si,s=2*ci*si;this.yawSpringVelocity+=((this.targetYaw-this.yaw)*o-s*this.yawSpringVelocity)*e,this.pitchSpringVelocity+=((this.targetPitch-this.pitch)*o-s*this.pitchSpringVelocity)*e,this.yaw+=this.yawSpringVelocity*e,this.pitch+=this.pitchSpringVelocity*e,a=Math.max(0,a-e)}let o=Math.trunc(this.yaw/(2*Math.PI));this.yaw-=o*2*Math.PI,this.targetYaw-=o*2*Math.PI,!this.isDragging&&this.tilt===0&&Math.abs(this.pitch- -.104458)<1e-4&&Math.abs(this.pitchSpringVelocity)<1e-4&&(this.pitch=cn,this.pitchSpringVelocity=0)}automaticTravel(e,t,n,r){return r===`entrance`&&!this.entranceInterrupted?ii.angularTravel(e,t,n):n*(t-e)}};function pi(e){if(e===0||e===1)return e;let t=0,n=1;for(let r=0;r<16;r++){let r=(t+n)*.5,i=1-r;1.5*i*i*r+1.5*i*r*r+r*r*r<e?t=r:n=r}let r=(t+n)*.5;return r*r*(3-2*r)}function mi(e,t){let n=[-115.8,40.3,-279.3,240.6],r=[317,-341.9,188,-131.9];for(let i=1;i<t.length;i++)if(e<t[i]){let a=ni((e-t[i-1])/(t[i]-t[i-1]),[.333,0],[.667,1]);return i%2==1?ti(n,r,a):ti(r,n,a)}return t.length%2==0?r:n}function hi(e){let t=Math.max(0,e*60)%180,n=Math.max(0,e*60*.5)%180,r=[0,39,99,179],i=[[-53.8,112.9,50.5,-54.2],[12,53.4,143.3,-112.9],[-126.9,168.8,190.3,-192.8],[-53.8,112.9,50.5,-54.2]],a=[[-53.8,80.7,10.8,-165.2],[-34.2,23.1,104.6,-191],[-147.9,125.5,-9.9,-106.1],[-53.8,80.7,10.8,-165.2]],o=[-.05,.84,-.88,-.05],s=t<39?0:t<99?1:2,c=pi(gr((t-r[s])/(r[s+1]-r[s]),0,1)),l;return l=t<25?.45*t/25:t<142?.45:.45*Math.max(0,(166-t)/24),{crown:ti(i[s],i[s+1],c),pavilion:ti(a[s],a[s+1],c),sweep:[ei(o[s],o[s+1],c),t/180*2*Math.PI,l,0],crownSweep:mi(n,[11,49,127,179]),rightCrownSweep:mi(n,[6,44,88]),leftCrownSweep:mi(n,[0,38,118,167]),pavilionSweep:mi(n,[0,38,103,163]),rightPavilionSweep:mi(n,[5,43,92]),leftPavilionSweep:mi(n,[0,38,112,168])}}var $=(e,t,n=[.333,0],r=[.667,1])=>({frame:e,value:t,out:n,into:r});function gi(e,t){if(t<=e[0].frame)return e[0].value;for(let n=1;n<e.length;n++)if(t<e[n].frame){let r=e[n-1],i=e[n];return r.value+(i.value-r.value)*ni((t-r.frame)/(i.frame-r.frame),r.out,r.into)}return e[e.length-1].value}var _i=[$(0,1,[.333,0],[.833,.833]),$(22.123,0,[.167,0],[.833,1]),$(83,0,[.41,0],[.12,1]),$(120,1)],ea=[$(0,0,[.167,.167],[.833,.833]),$(12,1,[.167,.167],[.833,.833]),$(102,1,[.167,.167],[.4,1]),$(120,0)],ta=[$(0,1),$(12.066,1),$(23.463,.8),$(33.52,1),$(43.576,.8),$(60.336,1),$(70.391,.8),$(80.447,1),$(90.502,.8),$(114.637,1)],na=[$(5.363,1),$(17.43,1),$(28.826,.8),$(38.883,1),$(48.939,.8),$(65.699,1),$(75.754,.8),$(85.811,1),$(95.865,.8),$(120,1)];function ra(e){let t=[0,18,35,50,65,90,105,120,135,171],n=[1,1,.8,1,.8,1,.8,1,.8,1];for(let r=1;r<t.length;r++)if(e<t[r])return ei(n[r-1],n[r],ni((e-t[r-1])/(t[r]-t[r-1]),[.333,0],[.667,1]));return 1}function ia(e,t){let n=Math.max(0,e*60)%180;if(t===ri.white){let e=n*121/180;return{shape:[gi(_i,e),gi(ea,e),gi(ta,e),1],haloScale:gi(na,e)}}let r=n,i,a;return i=r<33?1-ni(r/33,[.333,0],[.833,.833]):r<129?0:ni((r-129)/50,[.167,.167],[.4,1]),a=r<18?ni(r/18,[.167,.167],[.667,1]):r<151?1:1-ni((r-151)/28,[.167,.167],[.4,1]),{shape:[i,a,ra(r),ra(r-4)],haloScale:ra(r-8)}}function aa(e,t){let n=[0,-Math.sin(cn),Math.cos(cn)],r=-1,i=0;for(let t=0;t<4;t++){let a=t*Math.PI/2,o=Math.sin(a),s=Math.cos(a),c=[e[0]*o+e[8]*s,e[1]*o+e[9]*s,e[2]*o+e[10]*s],l=c[0]*n[0]+c[1]*n[1]+c[2]*n[2];l>r&&(r=l,i=a)}let a=Math.PI*12/180,o=_r(1-Math.acos(gr(r,-1,1))/a),s=2*a/Math.max(Math.abs(t),.001);return{faceRotation:i,visibility:o*_r((s-.06)/.34)}}var oa=`#version 300 es
precision highp float;
precision highp int;
#define PI 3.14159265358979
float saturate(float x) { return clamp(x, 0.0, 1.0); }
vec2 saturate(vec2 x) { return clamp(x, 0.0, 1.0); }
vec3 saturate(vec3 x) { return clamp(x, 0.0, 1.0); }
`,sa=oa+`
struct StarUniforms {
  mat4 projection;
  vec4 animation;  // burst age, transport time, burst enabled, light background
  vec4 layoutInfo; // viewport pixels (xy), steady instance count, burst seed
  vec4 appearance; // palette identifier
  vec4 tint;       // x: star brightness, y: star opacity, z: emission radius
};
uniform StarUniforms u;
uniform int instanceOffset; // WebGL has no baseInstance
out vec2 vUV;
flat out vec4 vColor;
flat out float vHalo;

float starRandom(uint seed) {
  seed ^= seed >> 16u; seed *= 0x7feb352du;
  seed ^= seed >> 15u; seed *= 0x846ca68bu;
  seed ^= seed >> 16u;
  return float(seed & 0x00ffffffu) / 16777216.0;
}

void main() {
  const vec2 corners[6] = vec2[6](vec2(-1,-1), vec2(1,-1), vec2(-1,1), vec2(-1,1), vec2(1,-1), vec2(1,1));
  uint instance = uint(gl_InstanceID + instanceOffset);
  uint seed = instance * 127u + 9137u;
  bool burst = instance >= uint(u.layoutInfo.z);
  if (burst) seed += uint(u.layoutInfo.w) * 104729u;
  float lifetime = mix(4.5, 7.5, starRandom(seed + 1u));
  float clock = u.animation.y + starRandom(seed + 2u) * lifetime;
  uint cycle = uint(floor(clock / lifetime));
  float age = mod(clock, lifetime);
  if (burst) {
    const float burstDurationScale = 2.0;
    lifetime = mix(1.8, 3.2, starRandom(seed + 1u));
    age = u.animation.x / burstDurationScale;
    cycle = 0u;
  }
  seed += cycle * 7919u;
  float progress = saturate(age / lifetime);
  float alive = float(age >= 0.0 && age < lifetime) * (burst ? u.animation.z : 1.0);
  float fadeIn = burst ? smoothstep(0.0, 0.25, age) : smoothstep(0.0, 0.10, progress);
  float fade = fadeIn * (1.0 - smoothstep(0.62, 1.0, progress)) * alive * u.tint.y;
  float depth = mix(0.60, 1.0, starRandom(seed + 3u));
  float sector = starRandom(seed + 4u);
  float spread = starRandom(seed + 14u);
  const float verticalSpread = 0.78;
  float lowerFanAngle = atan(tan(-PI / 6.0) / verticalSpread);
  float elevation = sector < 0.85 ? mix(lowerFanAngle, 0.34, spread) : mix(0.52, 1.40, spread);
  float side = starRandom(seed + 15u) < 0.5 ? -1.0 : 1.0;
  vec2 direction = vec2(side * cos(elevation), sin(elevation));
  float dist;
  if (burst) {
    float travelTime = max(age, 0.0);
    float baseSpeed = mix(4.8, 7.2, starRandom(seed + 5u));
    float initialSpeed = baseSpeed * 1.40;
    float cruiseSpeed = baseSpeed * 0.30;
    const float slowdownTime = 0.40;
    dist = mix(0.10, 0.32, starRandom(seed + 13u)) + cruiseSpeed * travelTime
      + (initialSpeed - cruiseSpeed) * slowdownTime * (1.0 - exp(-travelTime / slowdownTime));
  } else {
    dist = 0.32 + age * mix(0.38, 0.63, starRandom(seed + 5u));
  }
  float drift = sin(age * 0.85 + starRandom(seed + 6u) * 6.28) * (burst ? 0.06 : 0.16);
  vec2 center = direction * dist + vec2(-direction.y, direction.x) * drift;
  center *= vec2(1.0, verticalSpread) * depth;
  const float emissionHeight = -0.10;
  center.y += emissionHeight + mix(-0.26, 0.24, starRandom(seed + 16u)) * depth;
  if (!burst) {
    float travel = length(direction * vec2(1.0, verticalSpread)) * dist * depth;
    float behavior = starRandom(seed + 17u);
    if (behavior < 0.34) {
      float dimStart = mix(0.76, 0.90, starRandom(seed + 18u));
      float dimEnd = dimStart + mix(0.16, 0.22, starRandom(seed + 19u));
      float returnStart = dimEnd + mix(0.04, 0.09, starRandom(seed + 20u));
      float returnEnd = returnStart + mix(0.14, 0.22, starRandom(seed + 21u));
      float endStart = returnEnd + mix(0.05, 0.12, starRandom(seed + 22u));
      float end = endStart + mix(0.18, 0.28, starRandom(seed + 23u));
      float firstGlow = 1.0 - smoothstep(dimStart, dimEnd, travel);
      float secondGlow = smoothstep(returnStart, returnEnd, travel) * (1.0 - smoothstep(endStart, end, travel));
      fade *= firstGlow + secondGlow;
    } else if (behavior < 0.62) {
      float revealStart = mix(0.86, 1.10, starRandom(seed + 18u));
      float revealEnd = revealStart + mix(0.20, 0.34, starRandom(seed + 19u));
      fade *= smoothstep(revealStart, revealEnd, travel);
    }
  }
  float breathPeriod = mix(2.0, 3.4, starRandom(seed + 24u));
  float breathPhase = age * (2.0 * PI / breathPeriod) + starRandom(seed + 25u) * 2.0 * PI;
  float breathWave = 0.5 - 0.5 * cos(breathPhase);
  float shine = smoothstep(0.0, 1.0, fade) * mix(0.12, 1.0, breathWave);
  const float starSizeScale = 1.53;
  float radius = starSizeScale * mix(0.0228, 0.084, pow(starRandom(seed + 7u), 1.7)) * depth * mix(0.87, 1.0, shine);
  fade *= smoothstep(0.72 * u.tint.z, 1.02 * u.tint.z, length(center));
  float rotation = starRandom(seed + 8u) * 1.57 + age * mix(-0.20, 0.20, starRandom(seed + 9u));
  vec2 uv = corners[gl_VertexID] * 1.45;
  vec2 point = vec2(cos(rotation) * uv.x - sin(rotation) * uv.y, sin(rotation) * uv.x + cos(rotation) * uv.y) * radius;
  float choice = starRandom(seed + 10u);
  vec3 darkColor = choice < 0.22 ? vec3(0.045, 0.36, 1.0) :
                  (choice < 0.50 ? vec3(0.0, 0.451, 1.0) :
                  (choice < 0.82 ? vec3(0.0, 0.639, 1.0) : vec3(0.145, 0.792, 1.0)));
  float iridescence = smoothstep(0.12, 1.0, shine);
  darkColor = mix(darkColor, vec3(0.247, 0.894, 1.0), iridescence * 0.30);
  vec3 lightColor = darkColor * 0.78;
  int palette = int(u.appearance.x);
  if (palette == 1) {
    darkColor = lightColor = vec3(1.0);
  } else if (palette == 2) {
    darkColor = mix(vec3(0.52, 0.84, 1.0), vec3(1.0), choice * 0.8 + iridescence * 0.2);
    lightColor = mix(vec3(0.20, 0.51, 0.91), vec3(0.58, 0.80, 1.0), choice);
  }
  gl_Position = u.projection * vec4(center + point, -1.6 - depth, 1.0);
  // Bounded canvas: stars fade out in a circle before reaching its edge.
  fade *= 1.0 - smoothstep(0.6, 0.95, length(gl_Position.xy / gl_Position.w));
  vUV = uv;
  vColor = vec4(mix(darkColor, lightColor, u.animation.w) * u.tint.x,
                fade * mix(0.52, 0.95, starRandom(seed + 11u)) * mix(0.80, 1.0, depth));
  vHalo = mix(0.075, 0.035, u.animation.w) * u.tint.x;
}
`,ca=oa+`
in vec2 vUV;
flat in vec4 vColor;
flat in float vHalo;
out vec4 fragColor;
void main() {
  vec2 p = abs(vUV);
  float d = sqrt(max(p.x, 0.00001)) + sqrt(max(p.y, 0.00001)) - 1.0;
  float aa = max(fwidth(d), 0.04);
  float core = 1.0 - smoothstep(-aa, aa, d);
  float glow = exp(-dot(vUV, vUV) * 4.5) * vHalo;
  float alpha = saturate(core + glow) * vColor.a;
  fragColor = vec4(vColor.rgb * alpha, alpha);
}
`,la=`
struct Uniforms {
  mat4 model;
  mat4 projection;
  mat4 inverseModel;
  vec4 parameters;      // time, refraction, brightness, sparkles
  vec4 viewport;        // width, height, optical plane count, only-sparkles flag
  vec4 sparkleShape;    // main layer scale, contour morph, core scale, star glow scale
  vec4 sparkleHalo;     // circular glow scale, main face rotation, horizontal correction, visibility
  vec4 crownGradient;
  vec4 pavilionGradient;
  vec4 lightSweep;      // diagonal position, environment phase, transmission
  vec4 facetProjection; // reference pitch cosine/sine, source units, projected top
  vec4 crownSweep;
  vec4 rightCrownSweep;
  vec4 leftCrownSweep;
  vec4 pavilionSweep;
  vec4 rightPavilionSweep;
  vec4 leftPavilionSweep;
  vec4 appearance;      // palette identifier
};
uniform Uniforms u;
`,ua=oa+la+`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aSurface; // table weight, crown weight, kind (0 table, 1 crown, 2 pavilion, 3 rounded)
out vec3 vLocalPosition;
out vec3 vNormal;
out vec3 vWorldPosition;
out vec3 vFacetWeights;
void main() {
  vec4 world = u.model * vec4(aPosition, 1.0);
  gl_Position = u.projection * world;
  vLocalPosition = aPosition;
  vNormal = normalize((u.model * vec4(aNormal, 0.0)).xyz);
  vWorldPosition = world.xyz;
  vFacetWeights = aSurface.z == 3.0 ? vec3(aSurface.xy, 1.0 - aSurface.x - aSurface.y)
    : vec3(aSurface.z == 0.0, aSurface.z == 1.0, aSurface.z == 2.0);
}
`,da=oa+la+`
uniform vec4 planes[17];
in vec3 vLocalPosition;
in vec3 vNormal;
in vec3 vWorldPosition;
in vec3 vFacetWeights;
out vec4 fragColor;

struct Raster { vec3 localPosition; vec3 normal; vec3 worldPosition; vec3 facetWeights; };

vec3 referenceCrown(vec2 p, vec4 gradient) {
  const float stops[7] = float[7](0.0, 0.162, 0.324, 0.501, 0.667, 0.833, 1.0);
  const vec3 colors[7] = vec3[7](vec3(0.145,0.792,1.0), vec3(0.373,0.875,1.0),
    vec3(0.6,0.957,1.0), vec3(0.3,0.798,1.0), vec3(0.0,0.639,1.0),
    vec3(0.0,0.545,1.0), vec3(0.0,0.451,1.0));
  vec2 start = gradient.xy, direction = gradient.zw - start;
  float t = saturate(dot(p - start, direction) / dot(direction, direction));
  for (int i = 1; i < 7; ++i) {
    if (t <= stops[i]) return mix(colors[i-1], colors[i], (t - stops[i-1]) / (stops[i] - stops[i-1]));
  }
  return colors[6];
}

vec3 lateralDepth(vec3 color, vec3 normal, float y, vec3 facetWeights, float opticalLuminance) {
  float horizontalNormal = length(normal.xz);
  float side = smoothstep(0.22, 0.80, abs(normal.x) / max(horizontalNormal, 0.001));
  float shoulder = smoothstep(0.06, 0.57, y);
  float lower = smoothstep(0.12, 0.90, -y);
  float reflectedLight = smoothstep(0.28, 0.78, color.g);
  vec3 deepBlue = mix(vec3(0.017, 0.035, 0.90), vec3(0.006, 0.11, 1.0), reflectedLight);
  vec3 sideColor = mix(deepBlue, vec3(0.22, 0.86, 1.0), shoulder * 0.69);
  sideColor = mix(sideColor, vec3(0.018, 0.39, 1.0), lower * 0.52);
  float reflectionDetail = 0.105 + opticalLuminance * 0.14 + smoothstep(0.70, 0.95, color.g) * 0.26;
  sideColor = mix(sideColor, color, reflectionDetail);
  float weight = side * 0.96 * (1.0 - facetWeights.x);
  return mix(color, sideColor, weight);
}

vec3 facetBarycentric(vec2 p, vec2 a, vec2 b, vec2 c) {
  vec2 v = b - a, w = c - a, q = p - a;
  float determinant = v.x * w.y - v.y * w.x;
  float y = (q.x * w.y - q.y * w.x) / determinant;
  float z = (v.x * q.y - v.y * q.x) / determinant;
  return vec3(1.0 - y - z, y, z);
}

float facetCoverage(vec3 barycentric) {
  float edge = min(barycentric.x, min(barycentric.y, barycentric.z));
  float aa = max(fwidth(edge), 0.004);
  return smoothstep(-aa, aa, edge);
}

vec2 sourceFacetPoint(vec3 localPosition, vec2 outward) {
  float across = dot(localPosition.xz, vec2(outward.y, -outward.x));
  float depth = dot(localPosition.xz, outward);
  float c = u.facetProjection.x, s = u.facetProjection.y;
  float y = c * localPosition.y - s * depth;
  float z = s * localPosition.y + c * depth;
  float w = u.projection[2].w * z + u.projection[3].w;
  return vec2(257.6 + across / w * u.facetProjection.z,
              103.8 + (u.facetProjection.w - y / w) * u.facetProjection.z);
}

vec2 outwardAxis(vec3 localNormal) {
  return abs(localNormal.x) > abs(localNormal.z) ? vec2(sign(localNormal.x), 0.0) : vec2(0.0, sign(localNormal.z));
}

float broadFace(vec3 localNormal) {
  vec2 normalXZ = abs(localNormal.xz);
  return 1.0 - smoothstep(0.20, 0.65, min(normalXZ.x, normalXZ.y) / max(max(normalXZ.x, normalXZ.y), 0.0001));
}

vec3 illustratedFacets(vec3 color, Raster r) {
  vec3 localNormal = normalize((u.inverseModel * vec4(normalize(r.normal), 0.0)).xyz);
  // Fixed material coordinates on each broad face. The same reference camera
  // maps the authored facets and the sparkle anchors onto the current cut.
  vec2 outward = outwardAxis(localNormal);
  vec3 tangent = vec3(outward.y, 0.0, -outward.x);
  vec2 p = sourceFacetPoint(r.localPosition, outward);
  float broad = broadFace(localNormal);
  vec3 worldTangent = (u.model * vec4(tangent, 0.0)).xyz;
  vec3 n = normalize(r.normal);
  vec3 light = normalize(vec3(0.6 * sin(u.lightSweep.y), 0.5, 1.0));
  float leftLight = pow(saturate(dot(normalize(n - worldTangent * 0.38), light)), 5.0);
  float rightLight = pow(saturate(dot(normalize(n + worldTangent * 0.38), light)), 5.0);
  if (r.facetWeights.y > 0.0) {
    // Both crown triangles meet at the same upper junction.
    const vec2 crownJunction = vec2(258.8, 128.9);
    const vec2 crownBaseLeft = vec2(108.8, 240.8);
    const vec2 crownBaseRight = vec2(406.8, 240.8);
    vec3 left = facetBarycentric(p, vec2(142.1, 106.3), crownJunction, crownBaseLeft);
    float leftStrength = facetCoverage(left) * (0.18 + 0.40 * leftLight) * saturate(1.0 - left.y);
    color = mix(color, vec3(0.79, 0.988, 1.0), leftStrength * r.facetWeights.y * broad);
    vec3 right = facetBarycentric(p, crownBaseRight, crownJunction, vec2(378.5, 108.2));
    // Light at the left junction, dark at the right edge, in horizontal facet coordinates.
    float gradient = smoothstep(crownJunction.x, crownBaseRight.x, p.x);
    vec3 tint = mix(vec3(0.28, 0.83, 1.0), vec3(0.025, 0.43, 1.0), gradient);
    tint = mix(tint, vec3(0.57, 0.95, 1.0), rightLight * 0.24);
    color = mix(color, tint, facetCoverage(right) * 0.90 * r.facetWeights.y * broad);
  }
  if (r.facetWeights.z > 0.0) {
    // A translucent kite on each broad pavilion face, attached to the surface.
    vec2 kite = vec2(dot(r.localPosition, tangent), r.localPosition.y);
    const float halfWidth = 0.245, top = -0.61, shoulder = -0.70, bottom = -1.075;
    const float upperHeight = top - shoulder, lowerHeight = shoulder - bottom;
    float upperEdge = ((top - kite.y) * halfWidth - abs(kite.x) * upperHeight) / length(vec2(halfWidth, upperHeight));
    float lowerEdge = ((kite.y - bottom) * halfWidth - abs(kite.x) * lowerHeight) / length(vec2(halfWidth, lowerHeight));
    float edge = min(upperEdge, lowerEdge);
    float aa = max(fwidth(edge), 0.0015);
    float coverage = smoothstep(-aa, aa, edge);
    float illumination = saturate(dot(n, normalize(vec3(-0.65, 0.5, 1.0))));
    vec3 tint = mix(vec3(0.48, 0.96, 1.0), vec3(0.70, 1.0, 1.0), illumination);
    float across = saturate(0.5 + kite.x / (2.0 * halfWidth));
    tint *= mix(vec3(1.0), vec3(0.88, 0.97, 1.0), across);
    color = mix(color, tint, coverage * 0.28 * r.facetWeights.z * broad);
  }
  return color;
}

vec3 studio(vec3 d, float phase) {
  float angle = 0.85 * sin(phase);
  d.xz = vec2(cos(angle) * d.x - sin(angle) * d.z, sin(angle) * d.x + cos(angle) * d.z);
  float up = smoothstep(-0.65, 0.85, d.y);
  vec3 c = mix(vec3(0.002, 0.075, 0.88), vec3(0.19, 0.78, 1.0), up);
  float key = pow(saturate(dot(d, normalize(vec3(-0.6, 0.8, 0.7)))), 10.0);
  float stripPosition = 0.12 + 0.48 * sin(phase);
  float strip = exp(-pow((d.x + d.y * 0.42 - stripPosition) * 9.0, 2.0));
  float side = pow(saturate(dot(d, normalize(vec3(0.8, 0.2, -0.5)))), 18.0);
  c = mix(c, vec3(0.68, 0.98, 1.0), key * 0.94);
  c = mix(c, vec3(0.80, 0.99, 1.0), strip * 0.64);
  c += side * vec3(0.1, 0.3, 0.38);
  return c;
}

vec2 facetEdgeRoll(vec2 p, vec2 a, vec2 b) {
  vec2 segment = b - a;
  float edgeLength = length(segment);
  vec2 along = segment / edgeLength;
  vec2 across = vec2(-along.y, along.x);
  float d = dot(p - a, across);
  float progress = dot(p - a, along);
  float width = max(1.6, fwidth(d));
  float q = d / width;
  float ends = smoothstep(0.0, 5.0, progress) * (1.0 - smoothstep(edgeLength - 5.0, edgeLength, progress));
  return across * (q * exp(-q * q) * 0.22 * ends);
}

vec3 polishedNormal(Raster r, vec3 localNormal) {
  // Only the two surface crown diagonals get this tiny optical fillet.
  // Computed unconditionally (derivatives need uniform control flow), then masked.
  vec2 outward = outwardAxis(localNormal);
  float broad = broadFace(localNormal);
  vec2 p = sourceFacetPoint(r.localPosition, outward);
  vec2 roll = facetEdgeRoll(p, vec2(258.8, 128.9), vec2(108.8, 240.8))
            + facetEdgeRoll(p, vec2(258.8, 128.9), vec2(406.8, 240.8));
  if (r.facetWeights.y <= 0.0) return normalize(r.normal);
  vec3 across = vec3(outward.y, 0.0, -outward.x);
  vec3 up = normalize(cross(localNormal, across));
  vec3 normal = normalize(localNormal - (across * roll.x - up * roll.y) * broad * r.facetWeights.y);
  return normalize((u.model * vec4(normal, 0.0)).xyz);
}

float studioPanel(vec3 reflected, vec3 direction, vec2 size) {
  float alignment = dot(reflected, direction);
  vec3 horizontal = normalize(cross(vec3(0.0, 1.0, 0.0), direction));
  vec3 vertical = cross(direction, horizontal);
  vec2 point = vec2(dot(reflected, horizontal), dot(reflected, vertical)) / max(alignment, 0.15);
  // Filter the narrow reflection at small sizes and grazing angles.
  vec2 dx = dFdx(point), dy = dFdy(point);
  vec2 variance = size * size + dx * dx + dy * dy;
  float energy = size.x * size.y / sqrt(variance.x * variance.y);
  return exp(-dot(point * point, 1.0 / variance)) * energy * smoothstep(0.15, 0.40, alignment);
}

vec3 surfaceFinish(vec3 color, vec3 normal, vec3 view) {
  vec3 reflected = reflect(-view, normal);
  float phase = u.lightSweep.y;
  float key = studioPanel(reflected, normalize(vec3(-0.36 + 0.14 * sin(phase), 0.90, 0.72)), vec2(0.16, 0.48));
  float rim = studioPanel(reflected, normalize(vec3(0.72, -0.52 + 0.10 * cos(phase), 0.18)), vec2(0.10, 0.60));
  float fresnel = pow(1.0 - saturate(dot(normal, view)), 4.0);
  float strength = key * (0.35 + 0.35 * fresnel) + rim * (0.16 + 0.30 * fresnel);
  return mix(color, vec3(0.87, 0.99, 1.0), strength);
}

float nearestExit(vec3 origin, vec3 ray, inout vec3 normal) {
  float nearest = 1e5;
  float second = 1e5;
  vec3 secondNormal = normal;
  int count = int(u.viewport.z);
  for (int i = 0; i < 17; ++i) {
    if (i >= count) break;
    float denominator = dot(planes[i].xyz, ray);
    if (denominator > 0.0001) {
      float t = -(dot(planes[i].xyz, origin) + planes[i].w) / denominator;
      if (t > 0.001 && t < nearest) {
        second = nearest; secondNormal = normal;
        nearest = t; normal = planes[i].xyz;
      } else if (t > 0.001 && t < second) {
        second = t; secondNormal = planes[i].xyz;
      }
    }
  }
  // The optical hull inherits a tiny edge fillet, also filtering its reflected boundaries.
  // fwidth stays outside the branch (uniform control flow); 1e5 - 1e5 is harmless.
  float gap = second - nearest;
  float width = max(0.008, min(0.035, fwidth(gap)));
  if (second < 1e5) {
    float blend = 0.5 * (1.0 - smoothstep(0.0, width, gap));
    normal = normalize(mix(normal, secondNormal, blend));
  }
  return nearest;
}

vec4 oppositeFacets(vec3 p, vec3 ray) {
  vec3 origin = p + ray * 0.004;
  vec3 normal = vec3(0.0, 1.0, 0.0);
  float dist = nearestExit(origin, ray, normal);
  if (dist > 100.0 || normal.y > 0.95) return vec4(0.0);
  vec3 hit = origin + ray * dist;
  vec3 worldNormal = (u.model * vec4(normal, 0.0)).xyz;
  vec3 tangent = normalize(vec3(normal.z + 0.00001, 0.0, -normal.x));
  float across = dot(hit, tangent);
  vec2 authored = vec2(across * 225.8, (normal.y > 0.0 ? 0.3065 - hit.y : -0.54 - hit.y) * 239.0);
  vec3 color;
  if (normal.y > 0.0) {
    color = referenceCrown(authored, u.crownGradient);
    float response = pow(saturate(dot(worldNormal, normalize(vec3(0.7 * sin(u.lightSweep.y), 0.55, -1.0)))), 4.0);
    color = mix(color * vec3(0.45, 0.70, 0.98), vec3(0.60, 0.94, 1.0), response * 0.55);
  } else {
    // The pavilion is one connected eight-facet hull; looking through its front reveals the opposite facet.
    vec3 reflected = normalize((u.model * vec4(reflect(ray, normal), 0.0)).xyz);
    vec3 environment = studio(reflected, u.lightSweep.y);
    float response = pow(saturate(dot(worldNormal, normalize(vec3(-0.4, -0.55, -1.0)))), 2.0);
    color = mix(vec3(0.012, 0.38, 1.0), vec3(0.27, 0.94, 1.0), response * 0.65 + environment.g * 0.35);
    color = mix(color, environment, 0.28);
    float panel = studioPanel(reflected, normalize(vec3(-0.36, 0.90, 0.72)), vec2(0.20, 0.52));
    color = mix(color, vec3(0.72, 0.98, 1.0), panel * 0.48);
  }
  float coverage = smoothstep(0.03, 0.35, dist) * exp(-dist * 0.16);
  return vec4(color, coverage);
}

float sourceBand(vec2 p, vec4 gradient) {
  vec2 direction = gradient.zw - gradient.xy;
  float t = dot(p - gradient.xy, direction) / dot(direction, direction);
  return saturate(1.0 - abs(t - 0.49) / 0.49);
}

float facetSweep(Raster r, vec3 localNormal) {
  vec3 tangent = normalize(vec3(localNormal.z + 0.00001, 0.0, -localNormal.x));
  float across = dot(r.localPosition, tangent) * 225.8;
  float side = smoothstep(0.20, 0.50, abs(normalize(r.normal).x));
  bool right = r.normal.x > 0.0;
  vec4 crown = mix(u.crownSweep, right ? u.rightCrownSweep : u.leftCrownSweep, side);
  vec4 pavilion = mix(u.pavilionSweep, right ? u.rightPavilionSweep : u.leftPavilionSweep, side);
  return sourceBand(vec2(across, (0.3065 - r.localPosition.y) * 239.0), crown) * r.facetWeights.y
       + sourceBand(vec2(across, (-0.54 - r.localPosition.y) * 235.0), pavilion) * r.facetWeights.z;
}

vec3 internalEnvironment(vec3 position, vec3 direction, float pavilion) {
  vec3 worldPosition = (u.model * vec4(position, 1.0)).xyz;
  vec3 worldDirection = normalize((u.model * vec4(direction, 0.0)).xyz);
  // A finite studio gives each reflected facet a spatial gradient rather than a flat swatch.
  float along = dot(worldPosition, worldDirection);
  float dist = -along + sqrt(max(0.0, along * along + 3.2 * 3.2 - dot(worldPosition, worldPosition)));
  vec3 samplePoint = normalize(worldPosition + worldDirection * dist);
  vec3 environment = studio(samplePoint, u.lightSweep.y);
  // Uniform blue surround below the crown; narrow studio panels keep moving reflections.
  float phase = u.lightSweep.y;
  float key = studioPanel(samplePoint, normalize(vec3(-0.12 + 0.035 * sin(phase), -0.60, 0.79)), vec2(0.055, 0.52));
  float rim = studioPanel(samplePoint, normalize(vec3(0.12, 0.75 + 0.035 * cos(phase), -0.65)), vec2(0.055, 0.50));
  if (pavilion <= 0.0) return environment;
  vec3 lower = mix(vec3(0.015, 0.41, 1.0), vec3(0.58, 0.94, 1.0), key * 0.95);
  lower = mix(lower, vec3(0.24, 0.78, 1.0), rim * 0.82);
  return pavilion < 1.0 ? mix(environment, lower, pavilion) : lower;
}

float reflectionTriangle(vec3 origin, vec3 ray, vec3 a, vec3 b, vec3 c, out vec3 coordinates) {
  vec3 ab = b - a, ac = c - a, crossRay = cross(ray, ac);
  float determinant = dot(ab, crossRay);
  coordinates = vec3(0.0);
  if (abs(determinant) < 0.00001) return 1e5;
  vec3 offset = origin - a;
  float uu = dot(offset, crossRay) / determinant;
  vec3 q = cross(offset, ab);
  float vv = dot(ray, q) / determinant;
  float t = dot(ac, q) / determinant;
  coordinates = vec3(1.0 - uu - vv, uu, vv);
  return min(min(coordinates.x, coordinates.y), coordinates.z) >= 0.0 && t > 0.001 ? t : 1e5;
}

vec3 pavilionReflections(vec3 color, vec3 origin, vec3 ray) {
  const vec2 ring[8] = vec2[8](vec2(0.0, 1.0), vec2(0.70710678, 0.70710678),
    vec2(1.0, 0.0), vec2(0.70710678, -0.70710678), vec2(0.0, -1.0),
    vec2(-0.70710678, -0.70710678), vec2(-1.0, 0.0), vec2(-0.70710678, 0.70710678));
  // One convex fan of reflected facets, shared by every camera orientation.
  const vec3 top = vec3(0.0, -0.28, 0.0), tip = vec3(0.0, -1.06, 0.0);
  float entry = 0.0, exit = 1e5;
  vec3 entryNormal = vec3(0.0, 1.0, 0.0);
  vec3 worldRay = normalize((u.model * vec4(ray, 0.0)).xyz);
  vec3 illumination = normalize(vec3(-0.55, 0.65, 1.0));
  vec3 sideColor = vec3(0.0);
  float sideWeight = 0.0;
  vec3 veilColor = vec3(0.0);
  float veilWeight = 0.0;
  for (int i = 0; i < 8; ++i) {
    vec2 current = ring[i], next = ring[(i + 1) % 8];
    vec3 a = vec3(current.x * 0.28, -0.68, current.y * 0.28);
    vec3 b = vec3(next.x * 0.28, -0.68, next.y * 0.28);
    for (int part = 0; part < 2; ++part) {
      vec3 peak = part == 0 ? top : tip;
      vec3 n = normalize(cross(a - peak, b - peak));
      if (dot(n, (a + b + peak) / 3.0 - vec3(0.0, -0.68, 0.0)) < 0.0) n = -n;
      float denominator = dot(n, ray);
      float side = dot(n, origin - peak);
      if (abs(denominator) < 0.00001) {
        if (side > 0.0) exit = -1.0;
      } else {
        float t = -side / denominator;
        if (denominator < 0.0 && t > entry) { entry = t; entryNormal = n; }
        if (denominator > 0.0) exit = min(exit, t);
      }
    }
    vec3 radial = vec3(current.x, 0.0, current.y);
    vec3 tangent = vec3(current.y, 0.0, -current.x);
    // Broad, low-contrast echoes of the crown stretch through the volume towards the lower junction,
    // continued above the girdle so their top fade stays hidden behind the crown.
    const float upperY = 0.20;
    const float extension = (upperY + 0.12) / 0.65;
    const float upperRadius = 0.64 + (0.64 - 0.19) * extension;
    const float upperWidth = 0.265097 + (0.265097 - 0.078701) * extension;
    vec3 upperLeft = radial * upperRadius - tangent * upperWidth + vec3(0.0, upperY, 0.0);
    vec3 upperRight = radial * upperRadius + tangent * upperWidth + vec3(0.0, upperY, 0.0);
    vec3 lowerLeft = radial * 0.19 - tangent * 0.078701 + vec3(0.0, -0.77, 0.0);
    vec3 lowerRight = radial * 0.19 + tangent * 0.078701 + vec3(0.0, -0.77, 0.0);
    vec3 ribbonCoordinates;
    float ribbon = reflectionTriangle(origin, ray, upperLeft, upperRight, lowerLeft, ribbonCoordinates);
    if (ribbon > 100.0) ribbon = reflectionTriangle(origin, ray, upperRight, lowerRight, lowerLeft, ribbonCoordinates);
    if (ribbon < 100.0) {
      vec3 hit = origin + ray * ribbon;
      float depth = (-0.12 - hit.y) / 0.65;
      float across = dot(hit, tangent);
      float right = mix(0.265097, 0.078701, depth), left = -right;
      vec3 worldRadial = normalize((u.model * vec4(radial, 0.0)).xyz);
      float facing = saturate(-dot(worldRadial, worldRay));
      float fade = smoothstep(0.0, 0.065, upperY - hit.y) * (1.0 - smoothstep(0.70, 1.0, depth));
      float opacity = fade * (0.16 + 0.84 * facing);
      float light = saturate(0.5 + 0.5 * dot(worldRadial, illumination));
      float acrossPlane = saturate((across - left) / (right - left));
      float diagonal = smoothstep(-0.045, 0.045, acrossPlane - 0.35 - depth * 0.55);
      float middle = smoothstep(0.12, 0.24, depth) * (1.0 - smoothstep(0.50, 0.64, depth));
      vec3 tint = mix(vec3(0.015, 0.56, 1.0), vec3(0.33, 0.97, 1.0), light);
      tint = mix(tint, vec3(0.42, 0.97, 1.0), middle * (0.32 - 0.20 * diagonal));
      tint = mix(tint, vec3(0.015, 0.46, 1.0), diagonal * 0.24);
      veilColor += tint * opacity;
      veilWeight += opacity;
    }
    vec3 aSide = radial * 0.72 + tangent * 0.055 + vec3(0.0, -0.30, 0.0);
    vec3 bSide = radial * 0.49 - tangent * 0.105 + vec3(0.0, -0.60, 0.0);
    vec3 cSide = radial * 0.15 + tangent * 0.020 + vec3(0.0, -0.93, 0.0);
    vec3 coordinates;
    float t = reflectionTriangle(origin, ray, aSide, bSide, cSide, coordinates);
    if (t < 100.0) {
      vec3 worldRadial = normalize((u.model * vec4(radial, 0.0)).xyz);
      // Long glints read at the sides; a front-facing sector must not become an opaque needle.
      float sideFacing = 1.0 - abs(dot(worldRadial, worldRay));
      float edge = min(coordinates.y, coordinates.z);
      float opacity = smoothstep(0.20, 0.75, sideFacing) * smoothstep(0.0, 0.085, edge) * smoothstep(0.0, 0.035, coordinates.x);
      float light = 0.5 + 0.5 * dot(worldRadial, illumination);
      vec3 tint = mix(vec3(0.16, 0.80, 1.0), vec3(0.85, 1.0, 1.0), light);
      sideColor += tint * opacity;
      sideWeight += opacity;
    }
  }
  float strength = saturate(u.parameters.y / 0.72);
  if (veilWeight > 0.0) color = mix(color, veilColor / veilWeight, (1.0 - exp(-veilWeight * 0.46)) * strength);
  if (sideWeight > 0.0) color = mix(color, sideColor / sideWeight, (1.0 - exp(-sideWeight * 1.4)) * strength);
  // Derivatives before the branch (uniform control flow).
  vec3 entryWorldNormal = normalize((u.model * vec4(entryNormal, 0.0)).xyz);
  float gleam = studioPanel(reflect(worldRay, entryWorldNormal),
    normalize(vec3(-0.35 + 0.15 * sin(u.lightSweep.y), 0.60, 0.75)), vec2(0.25, 0.65));
  if (entry < exit) {
    vec3 hit = origin + ray * entry;
    float light = saturate(dot(entryWorldNormal, normalize(vec3(-0.65, 0.15, 1.0))));
    vec3 tint = mix(vec3(0.025, 0.54, 1.0), vec3(0.40, 0.92, 1.0), light);
    tint = mix(tint, vec3(0.72, 0.99, 1.0), gleam * 0.16);
    float thickness = smoothstep(0.0, 0.18, exit - entry);
    float fade = smoothstep(-1.07, -0.93, hit.y);
    color = mix(color, tint, 0.28 * thickness * fade * strength);
  }
  return color;
}

vec3 interior(vec3 p, vec3 direction, float pavilion) {
  vec3 accumulated = vec3(0.0);
  float weight = 0.60;
  vec3 origin = p + direction * 0.004;
  for (int bounce = 0; bounce < 2; ++bounce) {
    vec3 n = vec3(0.0, 1.0, 0.0);
    float dist = nearestExit(origin, direction, n);
    if (dist > 100.0) break;
    vec3 hit = origin + direction * dist;
    vec3 outgoing = refract(direction, -n, 1.62);
    vec3 reflection = reflect(direction, n);
    vec3 color = internalEnvironment(hit, reflection, pavilion);
    vec3 transmittedColor = internalEnvironment(hit, outgoing, pavilion);
    if (dot(outgoing, outgoing) > 0.01) {
      // Fresnel approaches total internal reflection continuously.
      float incident = saturate(dot(direction, n));
      float transmitted = saturate(dot(outgoing, n));
      float rs = (1.62 * incident - transmitted) / (1.62 * incident + transmitted);
      float rp = (incident - 1.62 * transmitted) / (incident + 1.62 * transmitted);
      float reflectance = 0.5 * (rs * rs + rp * rp);
      color = mix(transmittedColor, color, reflectance);
    }
    color *= exp(-vec3(0.30, 0.07, 0.006) * dist);
    accumulated += weight * color;
    weight *= 0.52;
    direction = reflection;
    origin = hit + direction * 0.004;
  }
  return accumulated;
}

vec3 materialPalette(vec3 color, vec3 facetWeights, int appearance) {
  if (appearance == 1) {
    // Keep the authored icy blue in the middle values instead of a cold grey.
    float tone = smoothstep(0.0, 0.92, saturate(dot(color.rg, vec2(0.22, 0.78))));
    vec3 shadow = mix(vec3(0.63, 0.77, 0.95), vec3(0.733, 0.859, 1.0), facetWeights.y * 0.25);
    const vec3 ice = vec3(207.0, 241.0, 253.0) / 255.0; // #cff1fd
    vec3 upper = mix(shadow, ice, smoothstep(0.0, 0.62, tone));
    upper = mix(upper, vec3(1.0), smoothstep(0.58, 1.0, tone) * 0.92);
    vec3 lower = mix(vec3(0.59, 0.71, 0.865), vec3(0.96, 0.985, 1.0), pow(tone, 1.10));
    return mix(upper, lower, facetWeights.z);
  }
  if (appearance == 2) {
    float tone = smoothstep(0.035, 0.90, saturate(dot(color.rg, vec2(0.20, 0.80))));
    vec3 cool = mix(vec3(0.025, 0.29, 0.83), vec3(0.38, 0.78, 1.0), smoothstep(0.0, 0.65, tone));
    vec3 upper = mix(cool, vec3(0.94, 0.99, 1.0), smoothstep(0.45, 1.0, tone));
    vec3 lower = mix(vec3(0.025, 0.34, 0.92), vec3(0.90, 0.99, 1.0), pow(tone, 2.35));
    return mix(upper, lower, facetWeights.z);
  }
  return color;
}

vec3 coolInnerGlow(vec3 color, vec3 position, vec3 ray, vec3 normal, vec3 localNormal, vec3 view) {
  // Thin parts transmit a white light band into the stone, following the 3D cut.
  float thickness = 1e5;
  float planeAlignment = 0.0;
  int count = int(u.viewport.z);
  for (int i = 0; i < 17; ++i) {
    if (i >= count) break;
    planeAlignment = max(planeAlignment, dot(planes[i].xyz, localNormal));
    float denominator = dot(planes[i].xyz, ray);
    if (denominator > 0.0001) {
      float exitDistance = -(dot(planes[i].xyz, position) + planes[i].w) / denominator;
      thickness = min(thickness, max(0.0, exitDistance));
    }
  }
  // Scale the penetration with the taper: the tip gets a narrow rim, not a solid white pool.
  float crossSection = clamp((position.y + 1.09) / 0.98, 0.07, 1.0);
  float inner = 1.0 - smoothstep(0.01, 0.80 * crossSection, thickness);
  float grazing = 1.0 - saturate(dot(normal, view));
  float roundedEdge = smoothstep(0.0015, 0.028, 1.0 - planeAlignment);
  float bevel = pow(grazing, 3.0);
  float glow = saturate(inner * 0.85 + bevel * 0.85 + roundedEdge * smoothstep(0.18, 0.80, grazing));
  return mix(color, vec3(0.96, 1.0, 1.0), glow);
}

vec4 diamondSurface(Raster r) {
  vec3 n = normalize(r.normal);
  float cameraDistance = -u.projection[3].w / u.projection[2].w;
  vec3 view = normalize(vec3(0.0, 0.0, cameraDistance) - r.worldPosition);
  vec3 localView = (u.inverseModel * vec4(-view, 0.0)).xyz;
  vec3 localNormal = normalize((u.inverseModel * vec4(n, 0.0)).xyz);
  vec3 transmitted = refract(localView, localNormal, 1.0 / 1.62);
  vec3 optical = interior(r.localPosition, transmitted, r.facetWeights.z);
  vec3 reflection = studio(reflect(-view, n), u.lightSweep.y);
  float fresnel = 0.08 + 0.46 * pow(1.0 - saturate(dot(n, view)), 4.0);

  float height = saturate((r.localPosition.y + 1.05) / 1.65);
  float key = saturate(dot(n, normalize(vec3(-0.65, 0.85, 1.0))));
  float left = saturate(0.52 - r.worldPosition.x * 0.43);
  vec3 blue = vec3(0.008, 0.22, 1.0);
  vec3 cyan = vec3(0.29, 0.87, 1.0);
  vec3 body = mix(blue, cyan, saturate(key * 0.60 + left * 0.38));
  float verticalBand = mix(0.5 + 0.5 * sin(height * 18.0 + n.x * 3.0), 1.0, r.facetWeights.z);
  body *= mix(vec3(0.24, 0.48, 0.96), vec3(1.0), verticalBand * 0.5 + 0.5);
  float opticalLuminance = smoothstep(0.25, 0.85, optical.g);
  // A cyan body tone in the pavilion; crown and table keep their palette.
  vec3 opticalShadow = mix(vec3(0.005, 0.13, 1.0), vec3(0.015, 0.36, 1.0), r.facetWeights.z);
  vec3 opticalLight = mix(vec3(0.58, 0.97, 1.0), vec3(0.45, 0.99, 1.0), r.facetWeights.z);
  optical = mix(opticalShadow, opticalLight, opticalLuminance);
  float opticalWeight = u.parameters.y * mix(0.90, 0.08, r.facetWeights.y);
  vec3 color = mix(body, optical, opticalWeight);
  color = mix(color, reflection, fresnel);

  float crownGlow = smoothstep(0.10, 0.60, r.localPosition.y) * left;
  color = mix(color, vec3(0.70, 0.99, 1.0), crownGlow * 0.58);
  float crownLight = pow(saturate(dot(n, normalize(vec3(-0.38, 0.55, 1.0)))), 9.0);
  crownLight *= smoothstep(-0.03, 0.28, r.localPosition.y);
  color = mix(color, vec3(0.65, 0.98, 1.0), crownLight * 0.35);
  vec3 facetBase = color;
  if (r.facetWeights.y > 0.0) {
    float softbox = exp(-pow((r.worldPosition.x + 0.42) * 1.6, 2.0) - pow((r.worldPosition.y - 0.32) * 2.2, 2.0));
    color = mix(color, vec3(0.71, 0.99, 1.0), softbox * crownLight * 0.36);
    float shadow = pow(saturate(1.0 - key), 1.4);
    color = mix(color, vec3(0.015, 0.08, 1.0), shadow * 0.7);
    vec3 tangent = normalize(vec3(localNormal.z, 0.0, -localNormal.x));
    vec2 authoredPosition = vec2(dot(r.localPosition, tangent) * 225.8 + n.x * 65.0,
                                 (0.3065 - r.localPosition.y) * 244.0);
    color = mix(referenceCrown(authoredPosition, u.crownGradient), color, 0.28);
    color = mix(facetBase, color, r.facetWeights.y);
  }
  if (r.facetWeights.z > 0.0) {
    color = mix(color, mix(vec3(0.008, 0.32, 1.0), optical, 0.86), r.facetWeights.z * u.parameters.y);
  }
  float facetFlash = smoothstep(0.20, 0.78, opticalLuminance);
  float flashWeight = mix(0.24, 0.08, r.facetWeights.y);
  color *= mix(vec3(1.0), mix(vec3(0.76, 0.82, 0.99), vec3(1.0), facetFlash), flashWeight);
  color = mix(color, vec3(0.66, 0.98, 1.0), pow(facetFlash, 2.0) * 0.24 * flashWeight);
  color = lateralDepth(color, n, r.localPosition.y, r.facetWeights, opticalLuminance);
  color = mix(color, optical, r.facetWeights.z * u.parameters.y * 0.48);
  color = mix(color, body, r.facetWeights.z * pow(saturate(n.z), 2.0) * 0.32);
  vec3 rearRay = normalize(mix(localView, transmitted, mix(0.68, 0.18, r.facetWeights.y)));
  vec4 rear = oppositeFacets(r.localPosition, rearRay);
  float transmission = mix(0.34, 0.12 + u.lightSweep.z * 0.65, r.facetWeights.y) * u.parameters.y;
  float facing = smoothstep(0.12, 0.65, n.z);
  color = mix(color, rear.rgb, rear.a * transmission * facing * mix(1.0, 0.12, r.facetWeights.y));
  vec3 detailRay = normalize(mix(localView, transmitted, 0.16));
  vec3 reflected = u.parameters.y > 0.0 ? pavilionReflections(color, r.localPosition, detailRay) : color;
  color = mix(color, reflected, r.facetWeights.z);
  float tipGlow = pow(saturate((-r.localPosition.y - 0.55) / 0.50), 2.0);
  color = mix(color, vec3(0.57, 0.96, 1.0), tipGlow * 0.20);
  // A shallow, translucent image of the table, like Layer 36 in the Lottie reference.
  vec3 tableRay = localView;
  tableRay.y *= 0.72;
  float tableHeight = -planes[0].w / planes[0].y;
  float tableDistance = (tableHeight - r.localPosition.y) / max(tableRay.y, 0.001);
  vec2 tableHit = (r.localPosition + tableRay * tableDistance).xz;
  const float extent = 0.632;
  const float corner = 0.285;
  vec2 q = abs(tableHit);
  float tableEdge = max(max(q.x, q.y) - extent, (q.x + q.y - extent - corner) * 0.70710678);
  float tableAA = max(fwidth(tableEdge), 0.001);
  if (tableRay.y > 0.001) {
    float coverage = 1.0 - smoothstep(-tableAA, tableAA, tableEdge);
    vec2 direction = tableRay.xz / max(length(tableRay.xz), 0.0001);
    float depth = saturate(0.5 + dot(tableHit, direction) / (2.0 * extent));
    // Source opacity: 80% group opacity times a 49...65% fill gradient.
    float opacity = mix(0.39, 0.52, depth);
    color = mix(color, vec3(0.765, 0.988, 1.0), coverage * opacity * saturate(u.parameters.y / 0.72) * r.facetWeights.y);
  }
  color = illustratedFacets(color, r);
  color = mix(color, vec3(0.63, 0.96, 1.0), 0.58 * r.facetWeights.x);
  float sweep = facetSweep(r, localNormal);
  float sweepCore = smoothstep(0.35, 1.0, sweep);
  color = mix(color, vec3(0.592, 0.953, 1.0), sweep * 0.20 + sweepCore * sweepCore * 0.62);
  color = surfaceFinish(color, polishedNormal(r, localNormal), view);
  int appearance = int(u.appearance.x);
  color = materialPalette(color, r.facetWeights, appearance);
  if (appearance == 2) {
    color = coolInnerGlow(color, r.localPosition, localView, n, localNormal, view);
  }
  return vec4(saturate(color * u.parameters.z), 1.0);
}

// MARK: Lens (diamondLensFragment): what lies behind the stone, bent by its facets.

struct LensUniforms {
  vec4 rect;       // source rect in CSS px, relative to the canvas center (y down)
  vec4 uv;         // region of the texture
  vec4 viewport;   // pixel center (xy), pixels per CSS px, hull edge count
  vec4 parameters; // strength, yaw, radius in CSS px, mode (0 mask, 1 dark mask, 2 color, <0 off)
  vec4 center;     // stone center in CSS px (xy)
  vec4 tint;       // color backdrop's background color (rgb), enabled (w)
};
uniform LensUniforms lens;
uniform vec4 lensEdges[128]; // screen-space convex hull of the stone: normal.xy, offset
uniform sampler2D lensTexture;

// Luminosity blend helpers (W3C compositing spec), on unpremultiplied sRGB-encoded colors.
float blendLum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }
vec3 blendClipColor(vec3 c) {
  float l = blendLum(c), n = min(c.r, min(c.g, c.b)), x = max(c.r, max(c.g, c.b));
  if (n < 0.0) c = l + (c - l) * l / max(l - n, 1e-4);
  if (x > 1.0) c = l + (c - l) * (1.0 - l) / max(x - l, 1e-4);
  return c;
}
vec3 blendSetLum(vec3 c, float l) { return blendClipColor(c + (l - blendLum(c))); }

// Maps a lens point (CSS px from the canvas center) into the texture, or returns a negative
// coordinate outside the source rect. textureLod: no implicit derivatives inside branches.
vec2 lensSourceUV(vec2 samplePosition, vec2 halfTexel) {
  vec2 glyphPosition = (samplePosition - lens.rect.xy) / lens.rect.zw;
  if (any(lessThan(glyphPosition, vec2(0.0))) || any(greaterThan(glyphPosition, vec2(1.0)))) return vec2(-1.0);
  return clamp(lens.uv.xy + glyphPosition * lens.uv.zw, lens.uv.xy + halfTexel, lens.uv.xy + lens.uv.zw - halfTexel);
}

vec4 diamondLens(vec4 stone, Raster r) {
  // gl_FragCoord has a bottom-left origin; the lens works in y-down CSS px like the Metal version.
  vec2 pixel = vec2(gl_FragCoord.x, 2.0 * lens.viewport.y - gl_FragCoord.y);
  vec2 position = (pixel - lens.viewport.xy) / lens.viewport.z;
  float distanceToEdge = 1e9;
  int edgeCount = int(lens.viewport.w);
  for (int i = 0; i < 128; ++i) {
    if (i >= edgeCount) break;
    distanceToEdge = min(distanceToEdge, dot(lensEdges[i].xy, position) + lensEdges[i].z);
  }
  if (distanceToEdge <= 0.0) return stone;
  // Fades lens effects out over the stone's outermost 1.5 px.
  float rimFade = smoothstep(0.0, 1.5, distanceToEdge);

  bool colorBackdrop = lens.parameters.w > 1.5;
  float strength = lens.parameters.x;
  // A color backdrop is always fully bent; strength only sets how much of it shows.
  float edge = smoothstep(0.0, 5.0, distanceToEdge) * (colorBackdrop ? 1.0 : strength);
  float radius = max(lens.parameters.z, 1.0);
  vec2 local = position - lens.center.xy;
  vec2 q = local / radius;
  float facet = (asin(clamp(q.x, -0.999, 0.999)) - lens.parameters.y) / (PI / 4.0);
  float wave = sin(PI * facet);
  float prism = sign(wave) * pow(abs(wave), 0.6);
  float crown = 1.0 - smoothstep(-0.25, 0.05, q.y);
  vec2 bend = vec2(prism * 0.12, mix(-0.08 * q.y, 0.09, crown)) * radius;
  float zoom = mix(0.84, 0.72, crown * (1.0 - smoothstep(0.2, 0.6, abs(q.x))));
  vec2 halfTexel = 0.5 / vec2(textureSize(lensTexture, 0));

  if (colorBackdrop) {
    vec3 stoneColor = stone.rgb / max(stone.a, 1e-4);
    // The stone takes the surroundings' hue, keeping its own shading (luminosity blend), capped
    // below white with the brightest part added back, so near-white facets stay light blue.
    if (lens.tint.w > 0.5) {
      float luminance = blendLum(stoneColor);
      float tinted = min(luminance, 0.82);
      stoneColor = blendSetLum(lens.tint.rgb, tinted) + (luminance - tinted) * 0.6;
    }
    // Dispersion ("fire") differs per facet: its own direction and amount, more at steep facet
    // edges and in the pavilion. Facets move with the rotation, so the fringes change as it turns.
    float facetIndex = floor(facet) + (crown > 0.5 ? 17.0 : 0.0);
    float facetRandom = fract(sin(facetIndex * 12.9898 + 4.1414) * 43758.5453);
    float facetAngle = atan(bend.y, bend.x + 1e-4) + (facetRandom - 0.5) * 2.4;
    float fire = mix(0.25, 1.0, facetRandom) * mix(0.35, 1.0, abs(prism)) * mix(1.3, 0.7, crown);
    vec2 fireOffset = vec2(cos(facetAngle), sin(facetAngle)) * fire * edge * radius * 0.05;
    // Magnified ~1.5-1.7x, so the bending, tint and fire read clearly.
    vec2 basePosition = lens.center.xy + local * mix(1.0, zoom * 0.8, edge) + bend * edge;
    vec3 channelColor = vec3(0.0), channelAlpha = vec3(0.0);
    for (int channel = 0; channel < 3; ++channel) {
      // Red bends least, blue most.
      vec2 uv = lensSourceUV(basePosition + fireOffset * (float(channel) - 1.0), halfTexel);
      if (uv.x < 0.0) continue;
      vec4 texel = textureLod(lensTexture, uv, 0.0);
      channelColor[channel] = texel[channel];
      channelAlpha[channel] = texel.a;
    }
    // Bright, reflective facets mostly show their highlight; darker ones are clear.
    float transmission = mix(0.2, 1.0, 1.0 - smoothstep(0.4, 0.95, blendLum(stoneColor)));
    // Premultiplied backdrop, filtered by the facet's color as if the light passed through it.
    vec3 filtered = channelColor * mix(vec3(1.0), stoneColor, 0.5);
    // The crown is mostly surface highlight, so less shows through it.
    float crownFacets = saturate(r.facetWeights.x + r.facetWeights.y);
    float amount = strength * transmission * mix(1.0, 0.6, crownFacets) * rimFade;
    vec3 color = stoneColor * (1.0 - channelAlpha * amount) + filtered * amount;

    // Internal reflections in the pavilion: an inverted, smaller image of the surroundings,
    // pushed along the facet normal; fainter and softer the farther the reflected point.
    float pavilion = saturate(r.facetWeights.z);
    if (pavilion > 0.01) {
      vec3 normal = normalize(r.normal);
      vec3 reflected = reflect(vec3(0.0, 0.0, -1.0), normal);
      vec2 offset = -local * 0.55 + vec2(reflected.x, -reflected.y) * radius * 0.9;
      float travel = length(offset);
      float depthFade = exp(-travel / (radius * 1.1));
      float blur = travel * 0.04;
      vec4 reflection = vec4(0.0);
      float samples = 0.0;
      for (int tap = 0; tap < 4; ++tap) {
        vec2 tapOffset = vec2(tap % 2 == 0 ? -1.0 : 1.0, tap < 2 ? -1.0 : 1.0) * blur;
        vec2 reflectionUV = lensSourceUV(lens.center.xy + offset + tapOffset, halfTexel);
        if (reflectionUV.x < 0.0) continue;
        reflection += textureLod(lensTexture, reflectionUV, 0.0);
        samples += 1.0;
      }
      if (samples > 0.0) {
        reflection /= samples;
        // Schlick's Fresnel with diamond's F0 = 0.17.
        float schlick = 0.17 + 0.83 * pow(1.0 - saturate(abs(normal.z)), 5.0);
        float reflectionAmount = strength * pavilion * mix(0.35, 0.8, schlick) * depthFade * rimFade;
        color = color * (1.0 - reflection.a * reflectionAmount)
          + reflection.rgb * mix(vec3(1.0), stoneColor, 0.15) * reflectionAmount;
      }
    }
    stone.rgb = color * stone.a;
    return stone;
  }

  vec2 uv = lensSourceUV(lens.center.xy + local * mix(1.0, zoom, edge) + bend * edge, halfTexel);
  if (uv.x < 0.0) return stone;
  float opacity = textureLod(lensTexture, uv, 0.0).r * 0.55 * strength * rimFade;
  vec3 tint = lens.parameters.w > 0.5 ? vec3(0.02, 0.13, 0.48) : vec3(1.0);
  stone.rgb = mix(stone.rgb, tint * stone.a, opacity);
  return stone;
}

void main() {
  Raster r = Raster(vLocalPosition, vNormal, vWorldPosition, vFacetWeights);
  vec4 stone = diamondSurface(r);
  fragColor = lens.parameters.w >= 0.0 ? diamondLens(stone, r) : stone;
}
`,fa=oa+la+`
layout(location = 0) in vec4 aContours; // wide.xy, narrow.zw, in the original authoring units
layout(location = 1) in float aLayer;   // 0 circular glow, 1 star glow, 2 white core, 3/4 small glow/core
uniform vec4 anchorPositions[8];
uniform vec4 anchorNormals[8];
uniform int instanceOffset;
out vec2 vSourcePoint;
flat out float vStrength;
flat out int vLayer;
void main() {
  int instance = gl_InstanceID + instanceOffset;
  int layer = int(aLayer + 0.5);
  const float authoringToWorld = 2.0 / 447.9;
  vec3 local = anchorPositions[instance].xyz;
  vec3 normal = anchorNormals[instance].xyz;
  if (instance == 0) {
    float c = cos(u.sparkleHalo.y), s = sin(u.sparkleHalo.y);
    local.xz = vec2(c * local.x + s * local.z, -s * local.x + c * local.z);
    normal.xz = vec2(c * normal.x + s * normal.z, -s * normal.x + c * normal.z);
  }
  if (instance != 0) local += normal * 0.008;
  vec3 worldNormal = (u.model * vec4(normal, 0.0)).xyz;
  float pulse = pow(max(0.0, sin(u.parameters.x * 2.1 + float(instance) * 2.37 + 1.5)), 16.0);
  float front = instance == 0 ? u.sparkleHalo.w : smoothstep(0.15, 0.55, worldNormal.z);
  float strength = front * u.parameters.w;
  vec4 center = u.projection * u.model * vec4(local, 1.0);
  float morph = instance == 0 ? u.sparkleShape.y : 0.0;
  vec2 sourcePoint = mix(aContours.xy, aContours.zw, morph);
  float groupScale = 1.0;
  vec2 offset = vec2(0.0);
  if (layer == 0) { groupScale = u.sparkleHalo.x; offset.y = 5.9; }
  if (layer == 1) { groupScale = u.sparkleShape.w; offset.y = -0.8; }
  if (layer == 2) { groupScale = u.sparkleShape.z; offset.y = -0.9; }
  if (layer == 3) { groupScale = 0.309; offset = vec2(0.6, -0.4); }
  float scale = instance == 0 ? u.sparkleShape.x * u.sparkleHalo.w : (0.632 / 0.75) * pulse;
  vec2 point = (sourcePoint * groupScale + offset) * authoringToWorld * scale;
  // Correct the anchor with the gem, but keep the authored flare proportions.
  gl_Position = center + center.w * vec4(point.x * u.projection[0][0] / u.sparkleHalo.z,
                                         -point.y * u.projection[1][1], 0.0, 0.0);
  vSourcePoint = sourcePoint;
  vStrength = strength;
  vLayer = layer;
}
`,pa=oa+la+`
in vec2 vSourcePoint;
flat in float vStrength;
flat in int vLayer;
out vec4 fragColor;
float radialOpacity(float radius, float first, float middle) {
  if (radius <= first) return 1.0;
  if (radius <= middle) return mix(1.0, 0.5, (radius - first) / (middle - first));
  return 0.5 * saturate((1.0 - radius) / (1.0 - middle));
}
void main() {
  float alpha = 1.0;
  vec3 color = vec3(1.0);
  if (vLayer == 0) {
    float r = length(vSourcePoint - vec2(-0.5, 0.2)) / 108.5;
    alpha = radialOpacity(r, 0.312, 0.624) * 0.60;
  } else if (vLayer == 1) {
    float r = length(vSourcePoint - vec2(-0.5, 0.9)) / 113.1;
    alpha = radialOpacity(r, 0.297, 0.503) * 0.60;
    color = vec3(0.82, 1.0, 0.902);
  } else if (vLayer == 2) {
    alpha = 0.96;
  } else if (vLayer == 3) {
    float r = saturate(length(vSourcePoint) / length(vec2(176.0, -170.0)));
    alpha = 1.0 - r;
    color = mix(vec3(0.694, 0.969, 1.0), vec3(0.663, 0.957, 1.0), r);
  }
  int appearance = int(u.appearance.x);
  if (appearance == 1) {
    color = vLayer == 0 ? vec3(0.635, 0.749, 1.0) : vec3(1.0);
    // The white material keeps only the circular halo, without the star-shaped glow.
    if (vLayer == 1) alpha = 0.0;
  } else if (appearance == 2) {
    color = vLayer == 1 ? vec3(0.82, 0.96, 1.0) : vec3(1.0);
  }
  // Alpha above 1 would subtract the stone below; clamp it.
  alpha = saturate(alpha * vStrength);
  fragColor = vec4(color * alpha, alpha);
}
`,ma=Object.freeze({appearance:ri.blue,animationMode:`entrance`,rotationSpeed:2*Math.PI/18*1.70775,isRotating:!0,sparkles:!0,backgroundStars:!0,steadyStars:!0,entranceStars:!0,widthCompensation:!0,refraction:.72,brightness:1,zoom:.72,widthPoints:0,interaction:`pressToGrow`,dragGrow:1.3,growShift:0,growAnchorX:0,growDamping:.42,releaseDecay:1.1,releaseTilt:0,tilt:0,hitDiameter:0,maxReleaseSpin:16,tapSpinStep:5,tapsToTopSpin:4,topSpinCoast:2.5,starOpacity:1,starZoom:1,starEmission:1,starBrightness:1,burstSize:1,floatAmplitude:0,floatPeriod:3,lightBackground:!1});function ha(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Shader compile failed:
${t}`)}return r}function ga(e,t,n){let r=e.createProgram();if(e.attachShader(r,ha(e,e.VERTEX_SHADER,t)),e.attachShader(r,ha(e,e.FRAGMENT_SHADER,n)),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Program link failed:
${e.getProgramInfoLog(r)}`);let i={},a=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<a;t++){let n=e.getActiveUniform(r,t).name.replace(/\[0\]$/,``);i[n]=e.getUniformLocation(r,n)}return{program:r,locations:i}}function _a(e,t,n){for(let[r,i]of Object.entries(n)){let n=t.locations[r];n!=null&&(typeof i==`number`?eo.has(r)?e.uniform1i(n,i):e.uniform1f(n,i):i.length===16?e.uniformMatrix4fv(n,!1,i):(i.length,e.uniform4fv(n,i)))}}var eo=new Set([`instanceOffset`,`lensTexture`]);function to(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}var no=(e,t,n)=>Math.min(n,Math.max(t,e)),ro=()=>performance.now()/1e3,io=class{constructor(e,t={},n={},r={}){this.canvas=e,this.input=r.input??e,this.raised=!1,this.callbacks=n;let i=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0});if(!i)throw Error(`WebGL 2 is not available`);this.gl=i,this.data=mr(),this.reduceMotion=window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1,this.stone=ga(i,ua,da),this.sparkle=ga(i,fa,pa),this.stars=ga(i,sa,ca),this.stoneVAO=i.createVertexArray(),i.bindVertexArray(this.stoneVAO);let a=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,a),i.bufferData(i.ARRAY_BUFFER,this.data.vertices,i.STATIC_DRAW);for(let e=0;e<3;e++)i.enableVertexAttribArray(e),i.vertexAttribPointer(e,3,i.FLOAT,!1,36,e*12);let o=e=>{let t=i.createVertexArray();i.bindVertexArray(t);let n=i.createBuffer();return i.bindBuffer(i.ARRAY_BUFFER,n),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,4,i.FLOAT,!1,20,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,1,i.FLOAT,!1,20,16),{vao:t,count:e.length/5}};this.mainSparkles=o(this.data.mainSparkles),this.smallSparkles=o(this.data.smallSparkles),this.emptyVAO=i.createVertexArray(),i.bindVertexArray(null),this.lensTexture=i.createTexture(),i.bindTexture(i.TEXTURE_2D,this.lensTexture),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(4)),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.useProgram(this.stone.program),_a(i,this.stone,{lensTexture:0}),this.refractionSource=null,this.refractionStrength=1,this.motion=new fi,this.style={...ma},this.setStyle(t),this.resetAnimation(),this.appliedPixelRatio=0,this.lastTime=null,this.tapStreak=0,this.lastTapTime=0,this.attachPointer(),this.frame=this.frame.bind(this),this.running=!0,requestAnimationFrame(this.frame)}setStyle(e){let t=this.style;this.style={...t,...e};let n=this.style;this.motion.releaseDecay=n.releaseDecay,this.motion.releaseTilt=n.releaseTilt,this.motion.tilt=n.tilt,n.backgroundStars||(this.starBursts=[]),t.animationMode!==n.animationMode&&this.resetAnimation()}resetAnimation(){let e=this.style;this.motion=new fi,this.motion.releaseDecay=e.releaseDecay,this.motion.releaseTilt=e.releaseTilt,this.motion.tilt=e.tilt,this.grow=1,this.growVelocity=0,this.elapsed=0,this.lastTime=null,this.starBursts=e.backgroundStars&&e.entranceStars&&e.animationMode===`entrance`?[{startTime:0,seed:0}]:[],this.nextBurstSeed=1}setRefractionSource(e){if(this.refractionSource=e,!e)return;let t=this.gl;t.bindTexture(t.TEXTURE_2D,this.lensTexture),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.image),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}lensUniforms(e,t,n){let r={"lens.parameters":[0,0,0,-1]},i=this.refractionSource,a=this.refractionStrength;if(!i||a<=.001||i.rect.width<=0||i.rect.height<=0)return r;let o=this.pixelRatio,s=[t/(2*o),n/(2*o)],c=to(e[`u.projection`],e[`u.model`]),l=e=>{let t=hn(c,e);return[t[0]/t[3]*s[0]*.96,-t[1]/t[3]*s[1]*.96]},u=this.data.lensVertices.map(l),d=l([0,0,0,1]),f=u.reduce((e,t)=>Math.max(e,Math.hypot(t[0]-d[0],t[1]-d[1])),0);u.sort((e,t)=>e[0]===t[0]?e[1]-t[1]:e[0]-t[0]);let p=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),m=[],h=[];for(let e of u){for(;m.length>=2&&p(m[m.length-2],m[m.length-1],e)<=0;)m.pop();m.push(e)}for(let e=u.length-1;e>=0;e--){let t=u[e];for(;h.length>=2&&p(h[h.length-2],h[h.length-1],t)<=0;)h.pop();h.push(t)}let g=[...m.slice(0,-1),...h.slice(0,-1)];if(g.length<3)return r;g.length>128&&(g=[...Array(128).keys()].map(e=>g[Math.floor(e*g.length/128)]));let _=new Float32Array(512);g.forEach((e,t)=>{let n=g[(t+1)%g.length],r=[n[0]-e[0],n[1]-e[1]],i=Math.max(Math.hypot(r[0],r[1]),1e-4),a=[-r[1]/i,r[0]/i];_.set([a[0],a[1],-(a[0]*e[0]+a[1]*e[1]),0],t*4)});let v=i.rect,y=i.mode===`mask`?+!!this.style.lightBackground:2;return{"lens.rect":[v.x,v.y,v.width,v.height],"lens.uv":i.uv??[0,0,1,1],"lens.viewport":[t*.5,n*.5,o,g.length],"lens.parameters":[Math.min(1,a),this.motion.yaw,f,y],"lens.center":[d[0],d[1],0,0],"lens.tint":i.backgroundColor?[...i.backgroundColor,1]:[0,0,0,0],lensEdges:_}}destroy(){this.running=!1,this.detachPointer?.();let e=this.gl;setTimeout(()=>{this.canvas.isConnected||e.getExtension(`WEBGL_lose_context`)?.loseContext()})}pause(){this.running=!1}resume(){this.running||(this.running=!0,this.lastTime=null,requestAnimationFrame(this.frame))}get heldProgress(){let e=this.style;return e.dragGrow>1?no((this.grow-1)/(e.dragGrow-1),0,1):+!!this.motion.isDragging}get speed(){return this.style.isRotating?this.style.rotationSpeed:0}updateMotion(e){let t=this.lastTime==null?0:no(e-this.lastTime,0,.05);this.lastTime=e,this.reduceMotion||(this.elapsed+=t),this.starBursts=this.starBursts.filter(e=>this.elapsed-e.startTime<ai);let n=this.style;if(this.motion.step(t,this.speed,this.reduceMotion,n.animationMode,this.elapsed),this.reduceMotion)this.grow=1,this.growVelocity=0;else if(n.dragGrow!==1||this.grow!==1||this.growVelocity!==0){let e=this.motion.isDragging?n.dragGrow:1,r=t;for(;r>0;){let t=Math.min(r,1/240);this.growVelocity+=((e-this.grow)*196-2*n.growDamping*14*this.growVelocity)*t,this.grow+=this.growVelocity*t,r=Math.max(0,r-t)}Math.abs(this.grow-e)<1e-4&&Math.abs(this.growVelocity)<1e-4&&(this.grow=e,this.growVelocity=0)}let r=this.motion.isDragging||this.grow!==1||this.growVelocity!==0;r!==this.raised&&(this.raised=r,this.callbacks.onRaisedChanged?.(r))}addStarBurst(){this.style.backgroundStars&&(this.starBursts.length>=3&&this.starBursts.shift(),this.starBursts.push({startTime:this.elapsed,seed:this.nextBurstSeed}),this.nextBurstSeed=(this.nextBurstSeed+1)%65536,this.callbacks.onBurst?.())}tap(e,t){if(this.reduceMotion||this.motion.isDragging||Math.abs(e)<=20||Math.abs(e)>180)return null;this.updateMotion(t);let n=this.motion.tap(e<0?-1:1,this.speed,this.style.animationMode,this.elapsed);return n&&this.addStarBurst(),n}endDrag(e,t){return this.motion.step(0,this.style.rotationSpeed,this.reduceMotion,this.style.animationMode,this.elapsed),this.motion.end(t),Math.abs(e)<=600||this.reduceMotion?!1:(this.motion.fling(e<0?-1:1),this.addStarBurst(),!0)}release(e,t,n){this.motion.step(0,this.style.rotationSpeed,this.reduceMotion,this.style.animationMode,this.elapsed);let r=e*Math.PI/Math.max(t,100),i=Math.max(0,this.style.maxReleaseSpin);this.motion.end(n,{releaseVelocity:this.reduceMotion?0:no(r,-i,i)})}endPress(e,t,n,r,i,a,o){return e<.25&&Math.hypot(t[0],t[1])<10?this.tapSpin(n<r/2?-1:1,o):(this.release(i,a,o),!1)}tapSpin(e,t){if(this.release(0,100,t),this.reduceMotion)return!1;let n=this.style,r=this.motion.spinAtPress,i=Math.abs(r)>.5?Math.sign(r):e,a=Math.max(0,n.maxReleaseSpin);this.tapStreak=t-this.lastTapTime<1?this.tapStreak+1:1,this.lastTapTime=t;let o=a*this.tapStreak/Math.max(1,n.tapsToTopSpin),s=Math.min(a,Math.max(Math.abs(r)+n.tapSpinStep,o)),c=s>=a*.95;return c&&(this.tapStreak=0),this.motion.setSpin(i*s,c?n.topSpinCoast:Math.max(n.releaseDecay,.05)),c&&this.addStarBurst(),c}attachPointer(){let e=this.canvas,t=this.input;t.style.touchAction=`none`;let n=null,r=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top,n.width,n.height]},i=(e,t,n,r)=>{let i=this.style.hitDiameter;return i<=0||Math.hypot(e-n/2,t-r/2)<=i/2},a=(e,t)=>{e.samples=e.samples.filter(e=>t-e.t<=.1);let n=e.samples[0];return n&&t-n.t>.001?(e.lastX-n.x)/(t-n.t):0},o=e=>{if(n||e.button>0)return;let[a,o,s,c]=r(e);if(!i(a,o,s,c))return;let l=ro();n={id:e.pointerId,start:l,startX:a,startY:o,lastX:a,lastY:o,samples:[{x:a,t:l}],moved:!1};try{t.setPointerCapture(e.pointerId)}catch{}this.updateMotion(l),this.style.interaction===`pressToGrow`&&(this.motion.begin(l),this.callbacks.onPressChanged?.(!0)),e.preventDefault()},s=e=>{if(!n||e.pointerId!==n.id)return;let[t,i,o,s]=r(e),c=ro(),l=t-n.lastX,u=i-n.lastY;if(n.lastX=t,n.lastY=i,n.samples.push({x:t,t:c}),a(n,c),this.updateMotion(c),this.style.interaction===`standard`){if(!n.moved&&Math.hypot(t-n.startX,i-n.startY)<5)return;n.moved||(n.moved=!0,this.motion.begin(c))}this.motion.drag(l,u,Math.min(o,s),c)},c=e=>{if(!n||e.pointerId!==n.id)return;let[t,i,o,c]=r(e),l=ro(),u=l-n.samples[n.samples.length-1].t>.05;s(e);let d=u?0:a(n,l);this.updateMotion(l),this.style.interaction===`pressToGrow`?(this.endPress(l-n.start,[t-n.startX,i-n.startY],t,o,d,Math.min(o,c),l),this.callbacks.onPressChanged?.(!1)):n.moved?this.endDrag(d,l):this.tap(t-o/2,l),n=null},l=e=>{if(!n||e.pointerId!==n.id)return;let t=ro();this.motion.isDragging&&this.release(a(n,t),100,t),this.callbacks.onPressChanged?.(!1),n=null};t.addEventListener(`pointerdown`,o),t.addEventListener(`pointermove`,s),t.addEventListener(`pointerup`,c),t.addEventListener(`pointercancel`,l),this.detachPointer=()=>{t.removeEventListener(`pointerdown`,o),t.removeEventListener(`pointermove`,s),t.removeEventListener(`pointerup`,c),t.removeEventListener(`pointercancel`,l)}}resize(){let e=this.canvas.clientWidth,t=e?this.canvas.getBoundingClientRect().width/e:1;this.screenScale=Math.max(this.screenScale??1,Math.min(Math.ceil(t*4)/4,6));let n=Math.min(window.devicePixelRatio||1,3)*this.screenScale,r=Math.max(1,Math.round(this.canvas.clientWidth*n)),i=Math.max(1,Math.round(this.canvas.clientHeight*n));(this.canvas.width!==r||this.canvas.height!==i)&&(this.canvas.width=r,this.canvas.height=i),this.pixelRatio=n}uniforms(e,t,n){let r=this.style,i=this.motion,a=this.grow,o=mn(i.pitch,i.yaw),s=r.widthCompensation?hr(this.data.widths,i.yaw,i.pitch):1,c,l=e/Math.max(t,1);if(r.widthPoints>0){let t=r.widthPoints*this.pixelRatio*1.52*Math.max(l,1)/e;c=no(i.zoom*t*a,.05,2.4)}else c=r.dragGrow!==1||a!==1?no(i.zoom*r.zoom*a,.05,2.4):no(i.zoom*r.zoom,.6,1.6);let u=tr(l,c);u[0]*=s;let d=r.growShift*(a-1);if(r.floatAmplitude!==0&&r.floatPeriod>0&&!this.reduceMotion&&(d+=r.floatAmplitude*Math.sin(2*Math.PI*n/r.floatPeriod)*(1-this.heldProgress)),d!==0){let e=-2*d*this.pixelRatio/t;for(let t=0;t<4;t++)u[t*4+1]+=e*u[t*4+3]}let f=-r.growAnchorX*(a-1)*r.widthPoints/2;if(f!==0){let t=2*f*this.pixelRatio/e;for(let e=0;e<4;e++)u[e*4]+=t*u[e*4+3]}let p=this.reduceMotion?0:ii.highlightTime(n,r.animationMode===`entrance`),m=ia(p,r.appearance),h=1/120,g=i.clone();g.step(h,this.speed,this.reduceMotion,r.animationMode,n+h);let _=Math.atan2(Math.sin(g.yaw-i.yaw),Math.cos(g.yaw-i.yaw)),v=aa(o,Math.hypot(_,g.pitch-i.pitch)/h),y=hi(p);return{"u.model":o,"u.projection":u,"u.inverseModel":gn(o),"u.parameters":[p,no(r.refraction,0,1),Math.max(0,r.brightness),r.sparkles&&!this.reduceMotion?1:0],"u.viewport":[e,t,this.data.planeCount,0],"u.sparkleShape":m.shape,"u.sparkleHalo":[m.haloScale,v.faceRotation,s,v.visibility],"u.crownGradient":y.crown,"u.pavilionGradient":y.pavilion,"u.lightSweep":y.sweep,"u.facetProjection":this.data.facetProjection,"u.crownSweep":y.crownSweep,"u.rightCrownSweep":y.rightCrownSweep,"u.leftCrownSweep":y.leftCrownSweep,"u.pavilionSweep":y.pavilionSweep,"u.rightPavilionSweep":y.rightPavilionSweep,"u.leftPavilionSweep":y.leftPavilionSweep,"u.appearance":[r.appearance,0,0,0]}}frame(){this.running&&(requestAnimationFrame(this.frame),this.resize(),this.updateMotion(ro()),this.draw())}draw(){let e=this.gl,t=this.style,n=this.canvas.width,r=this.canvas.height,i=this.elapsed;e.viewport(0,0,n,r),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let a=this.uniforms(n,r,i);if(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),t.backgroundStars&&t.starOpacity>.001&&!this.reduceMotion){let o=t.animationMode===`entrance`;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(this.stars.program),e.bindVertexArray(this.emptyVAO);let s={"u.projection":tr(n/Math.max(r,1),Math.max(.2,t.starZoom),!1),"u.animation":[0,ii.particleTime(i,o),0,+!!t.lightBackground],"u.layoutInfo":[n,r,ii.steadyStarCount,0],"u.appearance":a[`u.appearance`],"u.tint":[Math.max(0,t.starBrightness),no(t.starOpacity,0,1),Math.max(.05,t.starEmission),0],instanceOffset:0};t.steadyStars&&(_a(e,this.stars,s),e.drawArraysInstanced(e.TRIANGLES,0,6,ii.steadyStarCount));for(let a of this.starBursts){if(i<a.startTime||i-a.startTime>=6.4)continue;s[`u.animation`]=[i-a.startTime,s[`u.animation`][1],1,s[`u.animation`][3]],s[`u.layoutInfo`]=[n,r,ii.steadyStarCount,a.seed],s.instanceOffset=ii.steadyStarCount,_a(e,this.stars,s);let o=Math.floor(ii.burstStarCount*no(t.burstSize,0,1));e.drawArraysInstanced(e.TRIANGLES,0,6,Math.max(o,1))}}if(e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.enable(e.CULL_FACE),e.frontFace(e.CCW),e.cullFace(e.BACK),e.useProgram(this.stone.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.lensTexture),_a(e,this.stone,{...a,planes:this.data.planes,...this.lensUniforms(a,n,r)}),e.bindVertexArray(this.stoneVAO),e.drawArrays(e.TRIANGLES,0,this.data.vertexCount),t.sparkles&&!this.reduceMotion){e.enable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(this.sparkle.program);let t={...a,anchorPositions:this.data.anchorPositions,anchorNormals:this.data.anchorNormals};_a(e,this.sparkle,{...t,instanceOffset:0}),e.bindVertexArray(this.mainSparkles.vao),e.drawArrays(e.TRIANGLES,0,this.mainSparkles.count),_a(e,this.sparkle,{instanceOffset:1}),e.bindVertexArray(this.smallSparkles.vao),e.drawArraysInstanced(e.TRIANGLES,0,this.smallSparkles.count,7)}e.bindVertexArray(null)}};function ao(e){let t=document.createElement(`canvas`);t.width=1,t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});n.fillStyle=e,n.fillRect(0,0,1,1);let[r,i,a]=n.getImageData(0,0,1,1).data;return[r/255,i/255,a/255]}function oo(e,t,n){if(!n.tinted&&!n.lens)return;let r=n.lens?.(t);r||(r=document.createElement(`canvas`),r.width=1,r.height=1);let i=t.clientWidth,a=t.clientHeight;e.setRefractionSource({image:r,rect:{x:-i/2,y:-a/2,width:i,height:a},mode:`color`,backgroundColor:n.tinted?ao(getComputedStyle(t).color):void 0})}var so=.85;function co(e,t,n){let[r,i]=G.useState(!1),a=G.useRef(null),o=G.useRef(n);return G.useEffect(()=>{o.current=n}),G.useEffect(()=>{let r=e.current,s=t.current;if(!r||!s)return;let c=null,l=e=>{e&&c===null?(c=U.isVerticalSwipesEnabled!==!1,U.disableVerticalSwipes?.()):!e&&c!==null&&(c&&U.enableVerticalSwipes?.(),c=null)},u;try{let e=n.style(r.clientWidth*so);u=new io(s,{appearance:ri.cool,...e},{onBurst:()=>U.HapticFeedback?.impactOccurred?.(`soft`),onPressChanged:e=>{l(e),o.current.onPressChanged?.(e)},onRaisedChanged:e=>{e&&oo(u,s,o.current)}},{input:n.interactive?r:document.createElement(`div`)})}catch(e){console.warn(`GramDiamond unavailable:`,e.message),i(!0);return}a.current=u,oo(u,s,n),document.fonts?.ready.then(()=>{a.current===u&&oo(u,s,o.current)});let d=new IntersectionObserver(([e])=>{e.isIntersecting?u.resume():u.pause()});return d.observe(s),()=>{l(!1),d.disconnect(),u.destroy(),a.current=null}},[]),G.useEffect(()=>{let e=a.current;e&&oo(e,t.current,n)},[n.lensKey]),r}var lo=`_root_1xch6_1`,uo=`_canvas_1xch6_18`,fo=({className:e,style:t,interactive:n=!1,tinted:r=!1,onPressChanged:i,lens:a,lensKey:o,fallback:s=null,label:c=`Gram`})=>{let l=G.useRef(null),u=G.useRef(null),d=co(l,u,{style:t,interactive:n,tinted:r,onPressChanged:i,lens:a,lensKey:o});return q.jsx(`span`,{ref:l,className:H(lo,n&&`_interactive_1xch6_8`,e),role:`img`,"aria-label":c,children:d?s:q.jsx(`canvas`,{ref:u,className:uo})})};function po(e,t,n){if(!t||!n)return;let r=getComputedStyle(t),i=t.getBoundingClientRect(),a=t.offsetWidth?i.width/t.offsetWidth:1,o=parseFloat(r.fontSize)*a;e.font=`${r.fontWeight} ${o}px ${r.fontFamily}`,e.fillStyle=r.color,e.fillText(n,i.left,i.top+i.height/2)}function mo(e,t){let n=e.getBoundingClientRect();if(!n.width||!n.height)return null;let r=Math.min(window.devicePixelRatio||1,3),i=document.createElement(`canvas`);i.width=Math.round(n.width*r),i.height=Math.round(n.height*r);let a=i.getContext(`2d`);a.setTransform(r,0,0,r,-n.left*r,-n.top*r),a.textBaseline=`middle`;for(let[e,n]of t)po(a,e,n);return i}var ho=`_diamond_1um8c_1`,go=`_fallback_1um8c_9`,_o=32,es=e=>({widthPoints:e,dragGrow:3,growAnchorX:-1,growDamping:.62,steadyStars:!1,starBrightness:1.6,floatAmplitude:e/_o*1.5,floatPeriod:3.2});function ts(e){let t=K.c(7),{className:n,lens:r,lensKey:i}=e,a,o,s;return t[0]===n?a=t[1]:(a=H(ho,n),t[0]=n,t[1]=a),t[2]===Symbol.for(`react.memo_cache_sentinel`)?(o=q.jsx(_t,{className:go}),t[2]=o):o=t[2],t[3]!==r||t[4]!==i||t[5]!==a?(s=q.jsx(fo,{className:a,style:es,interactive:!0,tinted:!0,lens:r,lensKey:i,fallback:o}),t[3]=r,t[4]=i,t[5]=a,t[6]=s):s=t[6],s}var ns=9,rs=.62,is=.3,as=2/3,os=`gram`,ss=e=>e===`gram`?`usd`:os,cs=new Intl.NumberFormat(`en-US`),ls=new Intl.NumberFormat(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2}),us=new Intl.NumberFormat(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:9}),ds=e=>ls.format(e),fs=e=>us.format(e),ps=e=>e.toFixed(2),ms=/^[1-9]\d{0,2},\d{3}$/;function hs(e){let t=e.replace(/[^\d.,]/g,``),n=t.lastIndexOf(`.`),r=t.lastIndexOf(`,`);if(n>=0&&r>=0){let e=n>r?`,`:`.`;return t.split(e).join(``).replace(/,/g,`.`)}let i=r>=0?`,`:`.`,a=t.split(i),o=a.length>2||ms.test(t);return a.join(o?``:`.`)}function gs(e,t=!1){let[n,...r]=(t?hs(e):e).replace(/,/g,`.`).replace(/[^\d.]/g,``).split(`.`),i=n.slice(0,ns);return r.length===0?i:`${i}.${r.join(``).slice(0,9)}`}function _s(e){let[t,n]=e.split(`.`);return{whole:cs.format(Number(t||0)),fraction:e.includes(`.`)?`.${n}`:``}}var ec=`_root_mmdwv_1`,tc=`_money_mmdwv_12`,nc=`_primary_mmdwv_19`,rc=`_secondary_mmdwv_27`,ic=`_value_mmdwv_35`,ac=`_diamond_mmdwv_44`,oc=`_diamondFallback_mmdwv_58`,sc=`_number_mmdwv_78`,cc=`_fraction_mmdwv_83`,lc=`_unit_mmdwv_112`,uc=`_pill_mmdwv_125`,dc=`_surface_mmdwv_148`,fc=`_pillText_mmdwv_161`,pc=`_swap_mmdwv_166`,mc=`_input_mmdwv_207`,hc=e=>({...es(e),appearance:ri.blue,backgroundStars:!1}),gc=e=>{let t=K.c(10),{amount:n,moneyRef:r}=e,i;t[0]===n?i=t[1]:(i=_s(n),t[0]=n,t[1]=i);let{whole:a,fraction:o}=i,s;t[2]!==o||t[3]!==r||t[4]!==a?(s=e=>{let t=r.current;if(!t)return null;let n=e=>t.querySelector(`.${e}`);return mo(e,[[n(sc),a],[n(cc),o],[n(lc),`GRAM`]])},t[2]=o,t[3]=r,t[4]=a,t[5]=s):s=t[5];let c=s,l,u;return t[6]===Symbol.for(`react.memo_cache_sentinel`)?(l=q.jsx(_t,{className:oc}),t[6]=l):l=t[6],t[7]!==n||t[8]!==c?(u=q.jsx(fo,{className:ac,style:hc,interactive:!0,lens:c,lensKey:n,fallback:l}),t[7]=n,t[8]=c,t[9]=u):u=t[9],u},_c=e=>q.jsx(`svg`,{width:18,height:18,viewBox:`0 0 18 18`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:q.jsxs(`g`,{opacity:.72,children:[q.jsx(`path`,{d:`M12.4286 5.5L12.4286 13.5M9.85718 10.9286L12.4286 13.5L15 10.9286`,stroke:`#8E8E93`,strokeWidth:1.33,strokeLinecap:`round`,strokeLinejoin:`round`}),q.jsx(`path`,{d:`M5.57143 13.5L5.57143 5.5M3 8.07143L5.57143 5.5L8.14286 8.07143`,stroke:`#8E8E93`,strokeWidth:1.33,strokeLinecap:`round`,strokeLinejoin:`round`})]})}),el={type:`spring`,duration:.45,bounce:0},tl={variant:`text`,animation:`smooth`,trend:1,drift:{x:0}},nl={variant:`number`,animation:`smooth`},rl=G.createContext({amount:``,counterAmount:``,flying:!1}),il=e=>{let t=K.c(5),{settings:n,children:r}=e,{flying:i}=G.useContext(rl),a;if(i){let e;return t[0]===r?e=t[1]:(e=q.jsx(`span`,{children:r}),t[0]=r,t[1]=e),e}return t[2]!==r||t[3]!==n?(a=q.jsx(et,{...n,children:r}),t[2]=r,t[3]=n,t[4]=a):a=t[4],a},al=e=>{let t=K.c(19),{currency:n,active:r}=e,{amount:i,counterAmount:a,flying:o}=G.useContext(rl),s=r?i:a,c=n===os,l=r===c?c?`GRAM`:`USD`:null,u=r&&s===``&&`_blank_mmdwv_31`,d,f,p,m,h,g;return t[0]===u?d=t[1]:(d=H(ic,u),t[0]=u,t[1]=d),t[2]!==r||t[3]!==c?(f=!c&&q.jsx(`span`,{className:`_mark_mmdwv_68`,children:r?`$`:`~`}),t[2]=r,t[3]=c,t[4]=f):f=t[4],t[5]!==r||t[6]!==s?(p=r?q.jsx(ol,{value:s}):q.jsx(il,{settings:nl,children:s}),t[5]=r,t[6]=s,t[7]=p):p=t[7],t[8]!==r||t[9]!==o?(m=r&&q.jsx(`span`,{className:H(`_caret_mmdwv_88`,o&&`_caretHidden_mmdwv_99`),"aria-hidden":`true`}),t[8]=r,t[9]=o,t[10]=m):m=t[10],t[11]===l?h=t[12]:(h=l&&q.jsx(`span`,{className:`_unit_mmdwv_112`,children:l}),t[11]=l,t[12]=h),t[13]!==d||t[14]!==f||t[15]!==p||t[16]!==m||t[17]!==h?(g=q.jsxs(`span`,{className:d,children:[f,p,m,h]}),t[13]=d,t[14]=f,t[15]=p,t[16]=m,t[17]=h,t[18]=g):g=t[18],g},ol=e=>{let t=K.c(14),{value:n}=e,r;t[0]===n?r=t[1]:(r=_s(n),t[0]=n,t[1]=r);let{whole:i,fraction:a}=r,o,s,c,l,u;return t[2]===n?o=t[3]:(o=function(e){let{whole:t,fraction:n}=_s(e),r=t.replace(/\D/g,``).length,i=t.length-r;return r*rs+i*is+n.length*rs*as}(n),t[2]=n,t[3]=o),t[4]===o?s=t[5]:(s={"--amount-em":o},t[4]=o,t[5]=s),t[6]===i?c=t[7]:(c=q.jsx(il,{settings:tl,children:i}),t[6]=i,t[7]=c),t[8]===a?l=t[9]:(l=q.jsx(`span`,{className:cc,children:q.jsx(il,{settings:tl,children:a})}),t[8]=a,t[9]=l),t[10]!==s||t[11]!==c||t[12]!==l?(u=q.jsxs(`span`,{className:sc,style:s,children:[c,l]}),t[10]=s,t[11]=c,t[12]=l,t[13]=u):u=t[13],u},sl=({currency:e,active:t=!1,onLand:n})=>{let{amount:r}=G.useContext(rl),i=G.useRef(null);return q.jsxs(rt,{ref:i,layoutId:`money-${e}`,layout:!0,transition:el,onLayoutAnimationComplete:n,className:H(tc,t?nc:rc),children:[e===`gram`&&(t?q.jsx(gc,{amount:r,moneyRef:i}):q.jsx(_t,{className:`_diamond_mmdwv_44`,"aria-hidden":`true`})),q.jsx(al,{currency:e,active:t})]})},cl=({amount:e,onAmountChange:t,currency:n,counterAmount:r,onSwap:i,canSwap:a,pending:o=!1,flying:s,onLand:c})=>{let l=ss(n);return q.jsx(rl.Provider,{value:{amount:e,counterAmount:r,flying:s},children:q.jsxs(`div`,{className:ec,children:[q.jsx(sl,{currency:n,active:!0,onLand:c},n),q.jsxs(tt,{as:`button`,type:`button`,mode:`opacity`,className:uc,disabled:!a,onClick:i,"aria-label":`Switch to ${l===`gram`?`Grams`:`USD`}`,children:[q.jsx(rt,{layout:!0,layoutDependency:n,transition:el,className:dc,style:{borderRadius:100},"aria-hidden":`true`}),q.jsx(V,{as:`span`,className:fc,apple:{variant:`footnote`,weight:`semibold`},material:{variant:`caption2`,weight:`medium`},skeleton:o,children:q.jsx(sl,{currency:l,onLand:c},l)}),q.jsx(rt,{layout:!0,layoutDependency:n,transition:el,className:H(pc,s&&`_shuttling_mmdwv_181`),"aria-hidden":`true`,children:q.jsx(_c,{})})]}),q.jsx(`input`,{className:mc,name:`amount`,value:e,onChange:e=>t(e.target.value,e.nativeEvent.inputType===`insertFromPaste`),inputMode:`decimal`,autoComplete:`off`,enterKeyHint:`done`,"aria-label":n===`gram`?`Amount in Grams`:`Amount in USD`,autoFocus:!0})]})})},ll=3e4,ul=new Map,dl=new Map;function fl(e,t){let n=ul.get(e);if(n&&Date.now()-n.timestamp<ll)return Promise.resolve(n.data);if(dl.has(e))return dl.get(e);let r=(async()=>{try{let n=await t();return ul.set(e,{timestamp:Date.now(),data:n}),n}finally{dl.delete(e)}})();return dl.set(e,r),r}async function pl(e,t){if(!e.ok)throw Error(`${t}: ${e.status}`);return e.json()}var ml=`https://tonapi.io`;function hl(e){let t=`tonapi ${e}`;return fl(t,async()=>{let{url:n,headers:r}=function(e){return U?.initData,{url:`${ml}${e}`,headers:void 0}}(e);return pl(await fetch(n,{headers:r}),t)})}function gl(e,t=[`usd`]){return hl(`/v2/rates?tokens=${e.join(`,`)}&currencies=${t.join(`,`)}`)}var _l=`https://toncenter.com/api/v3`;function eu(e){let t=`toncenter ${e}`;return fl(t,async()=>pl(await fetch(`${_l}${e}`,{headers:void 0}),t))}function tu(e){return eu(`/accountStates?address=${encodeURIComponent(e)}`)}function nu(e,t,n=20,r=0){return eu(`/actions?account=${encodeURIComponent(e)}${t.map(e=>`&action_type=${e}`).join(``)}&limit=${n}&offset=${r}&sort=desc`)}function ru(e,t=1e3){return eu(`/nft/items?owner_address=${encodeURIComponent(e)}&limit=${t}`)}function iu(e,t=50){return eu(`/nft/transfers?item_address=${encodeURIComponent(e)}&limit=${t}&sort=desc`)}var au={tonAmount:null,balance:null,rate:null};function ou(e,t){return e==null?0:Number(e)/10**t}function su(e){return new Date(e*1e3).toLocaleDateString(`en-US`,{day:`numeric`,month:`short`,year:`numeric`})}function cu(e){let t=new Date(e*1e3),n=new Date,r=t.toDateString()===n.toDateString(),i=t.toLocaleTimeString(`en-US`,{hour:`2-digit`,minute:`2-digit`,hour12:!1});if(r)return`Today at ${i}`;let a=new Date(n);return a.setDate(n.getDate()-1),t.toDateString()===a.toDateString()?`Yesterday at ${i}`:`${t.toLocaleString(`en-US`,{month:`short`})} ${t.getDate()} at ${i}`}function lu(e,t){let n=ou(e.balance,9),r=t.rates?.TON?.prices?.USD||0;return{tonAmount:function(e,t){return e==null?null:ds(ou(e,t))}(e.balance,9),balance:`$${ds(n*r)}`,rate:r}}var uu={...au,error:null};function du(e){return e?.message||String(e)}function fu(e){let t=K.c(3),[n,r]=G.useState(uu),i,a;return t[0]===e?(i=t[1],a=t[2]):(i=()=>{let t=!1;return r(uu),Promise.allSettled([tu(e),gl([`ton`],[`usd`])]).then(e=>{let[n,i]=e;if(t)return;if(n.status===`rejected`){r({...au,error:du(n.reason)});return}let a=n.value.accounts[0];i.status===`rejected`?r({...au,tonAmount:lu(a,{}).tonAmount,error:du(i.reason)}):r({...lu(a,i.value),error:null})}),()=>{t=!0}},a=[e],t[0]=e,t[1]=i,t[2]=a),G.useEffect(i,a),n}var pu=`_root_5ctj2_1`,mu=`_recipient_5ctj2_9`,hu=`_footer_5ctj2_13`,gu=`_balance_5ctj2_17`,_u=`Monika`,ed=`2.46`,td=()=>{let e=K.c(50),[,t]=v(),[n,r]=G.useState(ed),[i,o]=G.useState(os),[s,c]=G.useState(!1),l=fe(),{tonAmount:u,rate:d,error:f}=fu(mt),p=u!==null||!!f,m=f?`—`:null,h;e[0]===t?h=e[1]:(h=()=>t(ht),e[0]=t,e[1]=h);let g=h,_=i===os,y=Number(n)||0,b=_?y:y/(d||1),x=_?y*(d||0):b,S;e[2]!==i||e[3]!==_||e[4]!==d?(S=()=>{c(!0),o(ss(i)),r(e=>{let t=Number(e);return e===``||!Number.isFinite(t)?``:gs(ps(_?t*d:t/(d||1)))})},e[2]=i,e[3]=_,e[4]=d,e[5]=S):S=e[5];let C=S,w,T,D,O,k,A,ee,j;e[6]===g?w=e[7]:(w=q.jsx(me,{onClick:g}),e[6]=g,e[7]=w),e[8]===l?T=e[9]:(T={maxHeight:l},e[8]=l,e[9]=T),e[10]===Symbol.for(`react.memo_cache_sentinel`)?(D=q.jsx(a.BackIcon,{}),e[10]=D):D=e[10],e[11]===Symbol.for(`react.memo_cache_sentinel`)?(O=q.jsx(a.MoreIcon,{}),e[11]=O):O=e[11],e[12]===Symbol.for(`react.memo_cache_sentinel`)?(k=q.jsx(`span`,{className:mu,children:_u}),e[12]=k):k=e[12],e[13]===g?A=e[14]:(A=q.jsxs(a,{pin:`sticky`,left:D,onLeft:g,right:O,children:[`Send Money to`,` `,k]}),e[13]=g,e[14]=A),e[15]===Symbol.for(`react.memo_cache_sentinel`)?(ee=(e,t)=>r(gs(e,t)),e[15]=ee):ee=e[15],e[16]!==x||e[17]!==d||e[18]!==m?(j=d?ds(x):m??ds(0),e[16]=x,e[17]=d,e[18]=m,e[19]=j):j=e[19];let te=!!d,re=!d&&!f,M,N,P,F;e[20]===Symbol.for(`react.memo_cache_sentinel`)?(M=()=>c(!1),e[20]=M):M=e[20],e[21]!==n||e[22]!==i||e[23]!==s||e[24]!==C||e[25]!==te||e[26]!==re||e[27]!==j?(N=q.jsx(cl,{amount:n,onAmountChange:ee,currency:i,counterAmount:j,onSwap:C,canSwap:te,pending:re,flying:s,onLand:M}),e[21]=n,e[22]=i,e[23]=s,e[24]=C,e[25]=te,e[26]=re,e[27]=j,e[28]=N):N=e[28],e[29]===Symbol.for(`react.memo_cache_sentinel`)?(P={variant:`footnote`},F={variant:`caption2`},e[29]=P,e[30]=F):(P=e[29],F=e[30]);let I=!p,L=u??m??`0.00`,R;e[31]!==I||e[32]!==L?(R=q.jsx(`div`,{className:gu,children:q.jsxs(V,{apple:P,material:F,skeleton:I,children:[`Balance: `,L,` Grams`]})}),e[31]=I,e[32]=L,e[33]=R):R=e[33];let ie=b>0?`filled`:`disabled`,ae,z,oe,se,ce;return e[34]===b?ae=e[35]:(ae=b>0?`Send ${fs(b)} Grams`:`Send`,e[34]=b,e[35]=ae),e[36]!==ie||e[37]!==ae?(z=q.jsx(E,{variant:ie,label:ae,isFill:!0}),e[36]=ie,e[37]=ae,e[38]=z):z=e[38],e[39]!==R||e[40]!==z?(oe=q.jsxs(`div`,{className:hu,children:[R,z]}),e[39]=R,e[40]=z,e[41]=oe):oe=e[41],e[42]!==N||e[43]!==oe||e[44]!==T||e[45]!==A?(se=q.jsxs(`div`,{className:pu,style:T,children:[A,N,oe]}),e[42]=N,e[43]=oe,e[44]=T,e[45]=A,e[46]=se):se=e[46],e[47]!==w||e[48]!==se?(ce=q.jsxs(ne,{mode:`primary`,children:[w,se]}),e[47]=w,e[48]=se,e[49]=ce):ce=e[49],ce},nd=`_scene_1g2se_21`,rd=`_body_1g2se_57`,id=`_edge_1g2se_64`,ad=`_root_1g2se_74`,od=`_shine_1g2se_92`,sd=`_blur_1g2se_120`,cd=`_fresnel_1g2se_129`,ld=`_innerShadow_1g2se_139`,ud=`_stars_b9xpq_1`,dd=`_starsSvg_b9xpq_14`,fd=`_starPath_b9xpq_22`,pd=[[15,11],[75,28],[135,15],[202,30],[266,15],[24,54],[129,52],[228,54],[281,54],[239,82],[60,155],[118,167],[168,155],[202,172],[168,210],[202,210]],md=3,hd=1,gd=4.2,_d=2.6;function ef(e,t,n){let r=n*.18;return[`M${e} ${t-n}`,`L${e+r} ${t-r}`,`L${e+n} ${t}`,`L${e+r} ${t+r}`,`L${e} ${t+n}`,`L${e-r} ${t+r}`,`L${e-n} ${t}`,`L${e-r} ${t-r}`,`Z`].join(` `)}function tf(e){let t=K.c(18),{safeZones:n}=e,r,i,a,o,s,c,l,u,d;if(t[0]!==n){let e=pd.filter(e=>{let[t,r]=e;return!function(e,t,n){return n.some(([n,r,i,a])=>e>=n&&e<=i&&t>=r&&t<=a)}(t,r,n)}).map(rf);c=ud,l=`true`,r=dd,i=`0 0 361 220`,a=`none`,o=`true`,s=e.map(nf),t[0]=n,t[1]=r,t[2]=i,t[3]=a,t[4]=o,t[5]=s,t[6]=c,t[7]=l}else r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7];return t[8]!==r||t[9]!==i||t[10]!==a||t[11]!==o||t[12]!==s?(u=q.jsx(`svg`,{className:r,viewBox:i,preserveAspectRatio:a,"aria-hidden":o,children:s}),t[8]=r,t[9]=i,t[10]=a,t[11]=o,t[12]=s,t[13]=u):u=t[13],t[14]!==c||t[15]!==l||t[16]!==u?(d=q.jsx(`div`,{className:c,"aria-hidden":l,children:u}),t[14]=c,t[15]=l,t[16]=u,t[17]=d):d=t[17],d}function nf(e,t){let[n,r,i]=e,a=gd+t*.41%1*_d,o=t*.73%a;return q.jsx(`path`,{d:ef(n,r,i),className:fd,style:{animationDuration:`${a.toFixed(2)}s`,animationDelay:`-${o.toFixed(2)}s`}},`${n}-${r}`)}function rf(e){let[t,n]=e;return[t,n,function(e,t){let n=(e*7.31+t*13.17)%100/100;return md+Math.abs(n)*hd}(t,n)]}var af=`_money_tgn3r_1`,of=`_amount_tgn3r_9`,sf=`_coinIcon_tgn3r_20`,cf=`_amountValue_tgn3r_27`,lf=`_amountUnit_tgn3r_48`,uf=`_fiat_tgn3r_61`;function df(e){let t=K.c(44),{gramAmount:n,balance:r,valuesHidden:i,moneyRef:a,fiatRef:o,amountRef:s,balanceRef:c}=e,l;t[0]===n?l=t[1]:(l=function(e){let t=String(e),n=t.lastIndexOf(`.`);return n===-1?[t,``]:[t.slice(0,n),t.slice(n)]}(n),t[0]=n,t[1]=l);let[u,d]=l,f=G.useRef(null),p=G.useRef(null),m;t[2]!==r||t[3]!==o||t[4]!==d||t[5]!==u?(m=e=>mo(e,[[f.current,u],[p.current,d],[o.current,r]]),t[2]=r,t[3]=o,t[4]=d,t[5]=u,t[6]=m):m=t[6];let h=m,g=i&&`_hiddenValue_tgn3r_77`,_,v,y,b,x,S,C,w,T;t[7]===g?_=t[8]:(_=H(of,g),t[7]=g,t[8]=_),t[9]!==r||t[10]!==n||t[11]!==h||t[12]!==i?(v=i?q.jsx(_t,{className:sf}):q.jsx(ts,{className:sf,lens:h,lensKey:`${n} ${r}`}),t[9]=r,t[10]=n,t[11]=h,t[12]=i,t[13]=v):v=t[13],t[14]===u?y=t[15]:(y=q.jsx(et,{variant:`number`,animation:`smooth`,children:u}),t[14]=u,t[15]=y),t[16]===d?b=t[17]:(b=d&&q.jsx(`span`,{ref:p,className:`_amountFraction_tgn3r_39`,children:q.jsx(et,{variant:`number`,animation:`smooth`,children:d})}),t[16]=d,t[17]=b),t[18]!==y||t[19]!==b?(x=q.jsxs(`span`,{ref:f,className:cf,children:[y,b]}),t[18]=y,t[19]=b,t[20]=x):x=t[20],t[21]===Symbol.for(`react.memo_cache_sentinel`)?(S=q.jsx(`span`,{className:lf,children:`GRAM`}),t[21]=S):S=t[21],t[22]!==s||t[23]!==_||t[24]!==v||t[25]!==x?(C=q.jsxs(`div`,{ref:s,className:_,children:[v,x,S]}),t[22]=s,t[23]=_,t[24]=v,t[25]=x,t[26]=C):C=t[26],t[27]!==a||t[28]!==C?(w=q.jsx(`div`,{ref:a,className:af,children:C}),t[27]=a,t[28]=C,t[29]=w):w=t[29],t[30]!==c||t[31]!==o?(T=e=>{o.current=e,c?.(e)},t[30]=c,t[31]=o,t[32]=T):T=t[32];let E=i&&`_hiddenValue_tgn3r_77`,D,O,k,A;return t[33]===E?D=t[34]:(D=H(uf,E),t[33]=E,t[34]=D),t[35]===r?O=t[36]:(O=q.jsx(et,{variant:`number`,animation:`smooth`,children:r}),t[35]=r,t[36]=O),t[37]!==T||t[38]!==D||t[39]!==O?(k=q.jsx(`p`,{ref:T,className:D,children:O}),t[37]=T,t[38]=D,t[39]=O,t[40]=k):k=t[40],t[41]!==w||t[42]!==k?(A=q.jsxs(q.Fragment,{children:[w,k]}),t[41]=w,t[42]=k,t[43]=A):A=t[43],A}function ff(e){let t=0;for(let n of e){t^=n<<8;for(let e=0;e<8;e++)t=t&32768?t<<1^4129:t<<1,t&=65535}return t}function pf(e,{bounceable:t=!1}={}){if(!e||!e.includes(`:`))return e||``;let[n,r]=e.split(`:`);if(r.length!==64)return e;let i=parseInt(n,10),a=new Uint8Array(36);a[0]=t?17:81,a[1]=i&255;for(let e=0;e<32;e++)a[2+e]=parseInt(r.substr(e*2,2),16);let o=ff(a.subarray(0,34));a[34]=o>>8&255,a[35]=o&255;let s=``;for(let e of a)s+=String.fromCharCode(e);return btoa(s).replace(/\+/g,`-`).replace(/\//g,`_`)}var mf=[[4,4],[3,5],[2,6],[1,7],[5,3],[6,2],[7,1]],hf=new Map,gf=new Map;function _f(e){if(!e)return``;let t=hf.get(e);if(t)return t;if(e.length<=9)return e;for(let[t,n]of mf){let r=`${e.slice(0,t)}…${e.slice(-n)}`;if(!gf.has(r))return gf.set(r,e),hf.set(e,r),r}return hf.set(e,e),e}var ep=`_name_1dwiv_1`,tp=`_addressOuter_1dwiv_21`,np=`_addressRotator_1dwiv_35`,rp=`_addressInner_1dwiv_43`,ip=`_addressLine_1dwiv_49`;function ap(e){let t=K.c(18),{name:n,address:r,nameRef:i,addressRef:a}=e,o;t[0]===r?o=t[1]:(o=function(e){let t=String(e).replace(/\s+/g,``).match(/.{1,4}/g)||[],n=Math.ceil(t.length/2);return[t.slice(0,n).join(` `),t.slice(n).join(` `)]}(r),t[0]=r,t[1]=o);let[s,c]=o,l,u,d,f,p,m;return t[2]!==n||t[3]!==i?(l=q.jsx(`p`,{ref:i,className:ep,children:n}),t[2]=n,t[3]=i,t[4]=l):l=t[4],t[5]===s?u=t[6]:(u=q.jsx(`span`,{className:ip,children:s}),t[5]=s,t[6]=u),t[7]===c?d=t[8]:(d=q.jsx(`span`,{className:ip,children:c}),t[7]=c,t[8]=d),t[9]!==u||t[10]!==d?(f=q.jsx(`div`,{className:np,children:q.jsxs(ot,{innerClassName:rp,minScale:.5,maxScale:1.5,children:[u,d]})}),t[9]=u,t[10]=d,t[11]=f):f=t[11],t[12]!==a||t[13]!==f?(p=q.jsx(`div`,{ref:a,className:tp,"aria-hidden":`true`,children:f}),t[12]=a,t[13]=f,t[14]=p):p=t[14],t[15]!==l||t[16]!==p?(m=q.jsxs(q.Fragment,{children:[l,p]}),t[15]=l,t[16]=p,t[17]=m):m=t[17],m}var op=e=>q.jsx(`svg`,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,...e,children:q.jsx(`g`,{opacity:.5,children:q.jsx(`path`,{d:`M7.54271 12.9812C8.01051 12.9812 8.40567 12.9803 8.72826 13.0066C9.05933 13.0336 9.37851 13.0931 9.68236 13.2478C10.1428 13.4825 10.5171 13.8577 10.7517 14.3181C10.9064 14.6219 10.9659 14.9412 10.9929 15.2722C11.0192 15.5947 11.0193 15.9903 11.0193 16.4578V17.8289C11.0193 18.2965 11.0192 18.6919 10.9929 19.0144C10.9658 19.3455 10.9065 19.6647 10.7517 19.9685C10.517 20.4289 10.1427 20.8033 9.68236 21.0378C9.37846 21.1926 9.05939 21.252 8.72826 21.2791C8.40566 21.3054 8.01053 21.3054 7.54271 21.3054H6.17162C5.70393 21.3054 5.30862 21.3054 4.98607 21.2791C4.65502 21.252 4.3358 21.1926 4.03197 21.0378C3.57159 20.8032 3.19631 20.4289 2.96166 19.9685C2.80698 19.6648 2.74751 19.3453 2.72045 19.0144C2.69412 18.6919 2.69506 18.2965 2.69506 17.8289V16.4578C2.69506 15.9903 2.69416 15.5947 2.72045 15.2722C2.74749 14.9413 2.80709 14.6218 2.96166 14.3181C3.19629 13.8577 3.57153 13.4825 4.03197 13.2478C4.33576 13.0931 4.65507 13.0336 4.98607 13.0066C5.30861 12.9803 5.70394 12.9812 6.17162 12.9812H7.54271ZM14.9568 18.6423C15.1965 18.6423 15.3173 18.6427 15.4089 18.6892C15.4893 18.7302 15.5544 18.7963 15.5954 18.8767C15.6421 18.9683 15.6423 19.0883 15.6423 19.3279V20.0994C15.6423 20.3393 15.6421 20.4599 15.5954 20.5515C15.5544 20.632 15.4894 20.698 15.4089 20.739C15.3173 20.7857 15.1967 20.7859 14.9568 20.7859H14.1853C13.9459 20.7859 13.8257 20.7855 13.7341 20.739C13.6537 20.6979 13.5877 20.632 13.5466 20.5515C13.5001 20.4599 13.4997 20.3391 13.4997 20.0994V19.3279C13.4997 19.0883 13.5 18.9683 13.5466 18.8767C13.5877 18.7961 13.6536 18.7303 13.7341 18.6892C13.8257 18.6427 13.9458 18.6423 14.1853 18.6423H14.9568ZM20.0994 18.6423C20.3391 18.6423 20.4599 18.6427 20.5515 18.6892C20.632 18.7303 20.6979 18.7962 20.739 18.8767C20.7856 18.9683 20.7859 19.0885 20.7859 19.3279V20.0994C20.7859 20.3392 20.7856 20.4599 20.739 20.5515C20.6979 20.6322 20.6321 20.6979 20.5515 20.739C20.4598 20.7856 20.3392 20.7859 20.0994 20.7859H19.3279C19.0885 20.7859 18.9683 20.7856 18.8767 20.739C18.7962 20.6979 18.7302 20.6321 18.6892 20.5515C18.6426 20.4599 18.6423 20.3391 18.6423 20.0994V19.3279C18.6423 19.0884 18.6426 18.9683 18.6892 18.8767C18.7303 18.7961 18.7961 18.7303 18.8767 18.6892C18.9683 18.6426 19.0884 18.6423 19.3279 18.6423H20.0994ZM6.17162 14.448C5.67964 14.448 5.35425 14.4482 5.10521 14.4685C4.8648 14.4882 4.75974 14.5225 4.69701 14.5544C4.51266 14.6485 4.36229 14.7988 4.2683 14.9832C4.23638 15.0459 4.20198 15.1513 4.18236 15.3914C4.16206 15.6403 4.16185 15.9661 4.16185 16.4578V17.8289C4.16185 18.3207 4.16203 18.6463 4.18236 18.8953C4.20196 19.1347 4.23643 19.2397 4.2683 19.3025C4.36226 19.4867 4.5128 19.6372 4.69701 19.7312C4.75976 19.7631 4.86501 19.7975 5.10521 19.8171C5.35425 19.8375 5.67962 19.8386 6.17162 19.8386H7.54271C8.03477 19.8386 8.36007 19.8375 8.60912 19.8171C8.84906 19.7975 8.95358 19.7631 9.01635 19.7312C9.20081 19.6372 9.351 19.4869 9.44506 19.3025C9.47698 19.2398 9.51135 19.1351 9.53099 18.8953C9.55133 18.6463 9.55248 18.3207 9.55248 17.8289V16.4578C9.55248 15.966 9.5513 15.6403 9.53099 15.3914C9.51138 15.1514 9.47697 15.0459 9.44506 14.9832C9.35102 14.7989 9.20066 14.6484 9.01635 14.5544C8.95356 14.5226 8.84882 14.4881 8.60912 14.4685C8.36006 14.4482 8.03478 14.448 7.54271 14.448H6.17162ZM17.5281 16.071C17.7678 16.071 17.8886 16.0714 17.9802 16.1179C18.0607 16.159 18.1266 16.225 18.1677 16.3054C18.2142 16.397 18.2136 16.5172 18.2136 16.7566V17.5281C18.2136 17.768 18.2144 17.8886 18.1677 17.9802C18.1266 18.0609 18.0609 18.1266 17.9802 18.1677C17.8886 18.2144 17.768 18.2136 17.5281 18.2136H16.7566C16.5172 18.2136 16.397 18.2142 16.3054 18.1677C16.225 18.1267 16.159 18.0607 16.1179 17.9802C16.0713 17.8886 16.071 17.7678 16.071 17.5281V16.7566C16.071 16.5171 16.0713 16.397 16.1179 16.3054C16.159 16.2249 16.2248 16.159 16.3054 16.1179C16.397 16.0713 16.5171 16.071 16.7566 16.071H17.5281ZM14.9568 13.4998C15.1965 13.4998 15.3173 13.5001 15.4089 13.5466C15.4893 13.5877 15.5544 13.6537 15.5954 13.7341C15.6421 13.8257 15.6423 13.9457 15.6423 14.1853V14.9568C15.6423 15.1967 15.6421 15.3173 15.5954 15.4089C15.5544 15.4892 15.4892 15.5544 15.4089 15.5955C15.3173 15.6421 15.1967 15.6423 14.9568 15.6423H14.1853C13.9456 15.6423 13.8257 15.6421 13.7341 15.5955C13.6537 15.5544 13.5877 15.4893 13.5466 15.4089C13.5001 15.3173 13.4997 15.1966 13.4997 14.9568V14.1853C13.4997 13.9458 13.5001 13.8257 13.5466 13.7341C13.5877 13.6536 13.6536 13.5877 13.7341 13.5466C13.8257 13.5001 13.9457 13.4998 14.1853 13.4998H14.9568ZM20.0994 13.4998C20.3391 13.4998 20.4599 13.5001 20.5515 13.5466C20.632 13.5877 20.6979 13.6537 20.739 13.7341C20.7855 13.8257 20.7859 13.9459 20.7859 14.1853V14.9568C20.7859 15.1967 20.7857 15.3173 20.739 15.4089C20.6979 15.4894 20.632 15.5544 20.5515 15.5955C20.4598 15.6421 20.3393 15.6423 20.0994 15.6423H19.3279C19.0883 15.6423 18.9683 15.6421 18.8767 15.5955C18.7963 15.5544 18.7302 15.4893 18.6892 15.4089C18.6426 15.3173 18.6423 15.1966 18.6423 14.9568V14.1853C18.6423 13.9459 18.6427 13.8257 18.6892 13.7341C18.7303 13.6536 18.7961 13.5877 18.8767 13.5466C18.9683 13.5 19.0883 13.4998 19.3279 13.4998H20.0994ZM7.54271 2.69507C8.01051 2.69507 8.40567 2.69413 8.72826 2.72046C9.05934 2.74751 9.3785 2.80693 9.68236 2.96167C10.1429 3.19631 10.517 3.5715 10.7517 4.03199C10.9065 4.33587 10.9658 4.65498 10.9929 4.98609C11.0192 5.30864 11.0193 5.70393 11.0193 6.17164V7.54273C11.0193 8.01057 11.0193 8.40567 10.9929 8.72828C10.9658 9.05947 10.9066 9.37843 10.7517 9.68238C10.517 10.1429 10.1429 10.5171 9.68236 10.7517C9.37841 10.9066 9.05946 10.9659 8.72826 10.9929C8.40565 11.0193 8.01055 11.0193 7.54271 11.0193H6.17162C5.70392 11.0193 5.30862 11.0193 4.98607 10.9929C4.65496 10.9659 4.33585 10.9065 4.03197 10.7517C3.57148 10.517 3.1963 10.1429 2.96166 9.68238C2.80691 9.37852 2.7475 9.05936 2.72045 8.72828C2.69411 8.40568 2.69506 8.01053 2.69506 7.54273V6.17164C2.69506 5.70396 2.69413 5.30863 2.72045 4.98609C2.7475 4.65507 2.80696 4.33579 2.96166 4.03199C3.19631 3.57147 3.57146 3.19633 4.03197 2.96167C4.33577 2.80698 4.65506 2.74752 4.98607 2.72046C5.30861 2.69414 5.70394 2.69507 6.17162 2.69507H7.54271ZM17.8288 2.69507C18.2965 2.69507 18.6919 2.69413 19.0144 2.72046C19.3453 2.74753 19.6648 2.80699 19.9685 2.96167C20.4288 3.19632 20.8032 3.57161 21.0378 4.03199C21.1926 4.33582 21.252 4.65504 21.279 4.98609C21.3054 5.30863 21.3054 5.70395 21.3054 6.17164V7.54273C21.3054 8.01055 21.3054 8.40567 21.279 8.72828C21.252 9.05941 21.1926 9.37848 21.0378 9.68238C20.8032 10.1428 20.4288 10.5171 19.9685 10.7517C19.6647 10.9065 19.3454 10.9658 19.0144 10.9929C18.6919 11.0193 18.2965 11.0193 17.8288 11.0193H16.4578C15.9903 11.0193 15.5947 11.0192 15.2722 10.9929C14.9412 10.9659 14.6219 10.9064 14.3181 10.7517C13.8577 10.5171 13.4824 10.1428 13.2478 9.68238C13.0931 9.37853 13.0336 9.05935 13.0066 8.72828C12.9802 8.40568 12.9812 8.01053 12.9812 7.54273V6.17164C12.9812 5.70396 12.9803 5.30863 13.0066 4.98609C13.0336 4.65508 13.0931 4.33578 13.2478 4.03199C13.4825 3.57155 13.8576 3.1963 14.3181 2.96167C14.6218 2.8071 14.9413 2.74751 15.2722 2.72046C15.5947 2.69418 15.9903 2.69507 16.4578 2.69507H17.8288ZM6.17162 4.16187C5.67964 4.16187 5.35425 4.16204 5.10521 4.18238C4.86478 4.20203 4.75974 4.23635 4.69701 4.26831C4.51258 4.36234 4.36232 4.5126 4.2683 4.69703C4.23633 4.75976 4.20201 4.86479 4.18236 5.10523C4.16203 5.35426 4.16185 5.67965 4.16185 6.17164V7.54273C4.16185 8.03479 4.16202 8.36008 4.18236 8.60914C4.20196 8.84886 4.23641 8.95357 4.2683 9.01636C4.36225 9.20075 4.51269 9.35101 4.69701 9.44507C4.75974 9.47704 4.86479 9.51136 5.10521 9.53101C5.35425 9.55135 5.6796 9.55249 6.17162 9.55249H7.54271C8.03479 9.55249 8.36006 9.55135 8.60912 9.53101C8.84928 9.51138 8.9536 9.47701 9.01635 9.44507C9.20092 9.35103 9.35101 9.20094 9.44506 9.01636C9.47699 8.95362 9.51136 8.8493 9.53099 8.60914C9.55134 8.36008 9.55248 8.03481 9.55248 7.54273V6.17164C9.55248 5.67961 9.55134 5.35427 9.53099 5.10523C9.51134 4.8648 9.47702 4.75976 9.44506 4.69703C9.35099 4.5127 9.20074 4.36227 9.01635 4.26831C8.95355 4.23643 8.84885 4.20197 8.60912 4.18238C8.36006 4.16204 8.03478 4.16187 7.54271 4.16187H6.17162ZM16.4578 4.16187C15.966 4.16187 15.6403 4.16207 15.3913 4.18238C15.1513 4.20199 15.0459 4.2364 14.9831 4.26831C14.7988 4.36231 14.6485 4.51267 14.5544 4.69703C14.5225 4.75976 14.4881 4.86482 14.4685 5.10523C14.4482 5.35426 14.448 5.67965 14.448 6.17164V7.54273C14.448 8.03479 14.4482 8.36008 14.4685 8.60914C14.4881 8.84884 14.5225 8.95357 14.5544 9.01636C14.6484 9.20068 14.7989 9.35104 14.9831 9.44507C15.0459 9.47699 15.1513 9.51139 15.3913 9.53101C15.6403 9.55132 15.966 9.55249 16.4578 9.55249H17.8288C18.3207 9.55249 18.6463 9.55135 18.8953 9.53101C19.1351 9.51137 19.2398 9.47699 19.3025 9.44507C19.4869 9.35101 19.6372 9.20083 19.7312 9.01636C19.7631 8.9536 19.7975 8.84908 19.8171 8.60914C19.8375 8.36008 19.8386 8.03478 19.8386 7.54273V6.17164C19.8386 5.67964 19.8375 5.35427 19.8171 5.10523C19.7975 4.86502 19.7631 4.75978 19.7312 4.69703C19.6372 4.51282 19.4867 4.36228 19.3025 4.26831C19.2397 4.23645 19.1347 4.20198 18.8953 4.18238C18.6463 4.16204 18.3207 4.16187 17.8288 4.16187H16.4578Z`,fill:`#1A1A1A`})})}),sp=`_root_nf3vl_1`,cp=`_button_nf3vl_11`,lp=`_icon_nf3vl_31`;function up(e){let t=K.c(6),{ref:n,onClick:r}=e,i,a,o;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(i=q.jsx(op,{className:lp}),t[0]=i):i=t[0],t[1]===r?a=t[2]:(a=q.jsx(tt,{as:`button`,type:`button`,mode:`opacity`,className:cp,onClick:r,"aria-label":`Show QR code`,children:i}),t[1]=r,t[2]=a),t[3]!==n||t[4]!==a?(o=q.jsx(`div`,{ref:n,className:sp,children:a}),t[3]=n,t[4]=a,t[5]=o):o=t[5],o}var dp=20,fp=250,pp=12,mp=0,hp=null,gp=!1,_p=new Set;function em(e){let t=!1,n=null;gp=!1;let r=()=>{t=!0,clearTimeout(n)},i=r=>{t||e.isStarted||(r>=pp?function(){gp=!0;for(let e of _p)e()}():(e.start({refresh_rate:dp}),n=setTimeout(()=>i(r+1),fp)))};return U.onEvent(`deviceOrientationStarted`,r),i(0),()=>{clearTimeout(n),U.offEvent(`deviceOrientationStarted`,r),e.isStarted&&e.stop()}}var tm=256,nm=23,rm=.032,im=5e-4,am=.005,om=45*Math.PI/180,sm=.01;function cm(e){let t={x:0,y:0},n=U?.DeviceOrientation,r=he()&&!!n&&typeof n.start==`function`;if(r){let i=null,a={target:t,live:r,poll:()=>{let e=n.beta;t.x=st((n.gamma||0)/om,-1,1),typeof e==`number`&&(i===null&&(i=e),i+=(e-i)*sm,t.y=st((e-i)/om,-1,1))}};return a.stop=function(e,t){return mp+=1,t&&_p.add(t),mp===1?hp=em(e):gp&&t?.(),()=>{--mp,t&&_p.delete(t),mp>0||(hp?.(),hp=null,gp=!1)}}(n,()=>{a.live=!1,t.x=0,t.y=0,e?.()}),a}let i=n=>{let r=window.innerWidth||1,i=window.innerHeight||1;t.x=st((n.clientX/r-.5)*2,-1,1),t.y=st((n.clientY/i-.5)*2,-1,1),e?.()},a=()=>{t.x=0,t.y=0,e?.()},o=document.documentElement;return window.addEventListener(`pointermove`,i),o.addEventListener(`pointerleave`,a),{target:t,live:r,poll:()=>{},stop:()=>{window.removeEventListener(`pointermove`,i),o.removeEventListener(`pointerleave`,a)}}}function lm(e,t){let n=K.c(4),r,i;n[0]!==t||n[1]!==e?(r=()=>{if(!e||typeof window>`u`||window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches)return;let n={x:0,y:0},r={x:0,y:0},i=0,a=0,o=``,s=``,c=()=>{i||=requestAnimationFrame(d)},l=cm(c),u=t?.on(`change`,c);function d(c){let u=Math.min((c-(a||c))/1e3,rm);a=c,l.live&&l.poll();let f=l.target.x-n.x,p=l.target.y-n.y;r.x+=(tm*f-nm*r.x)*u,r.y+=(tm*p-nm*r.y)*u,n.x+=r.x*u,n.y+=r.y*u;let m=e.current;if(m){let e=t?t.get():1,r=(n.x*e).toFixed(3),i=(n.y*e).toFixed(3);(r!==o||i!==s)&&(m.style.setProperty(`--tilt-x`,r),m.style.setProperty(`--tilt-y`,i),o=r,s=i)}!l.live&&Math.abs(f)<im&&Math.abs(p)<im&&Math.abs(r.x)<am&&Math.abs(r.y)<am?(i=0,a=0):i=requestAnimationFrame(d)}return c(),()=>{cancelAnimationFrame(i),u?.(),l.stop()}},i=[e,t],n[0]=t,n[1]=e,n[2]=r,n[3]=i):(r=n[2],i=n[3]),G.useEffect(r,i)}var um=`UQAl1dViv82p5sllNyPXJenPJqRfaHrVGkhmhFcrIjYinqYK`,dm=361,fm=220,pm=8;function mm(e,t,n,r){return[(e.left-t.left)*n-pm,(e.top-t.top)*r-pm,(e.right-t.left)*n+pm,(e.bottom-t.top)*r+pm]}function hm({name:e=`Alicia Torreaux`,address:t=um,gramAmount:n=`0`,balance:r=`$3,450.04`,amountRef:i,balanceRef:a,valuesHidden:o=!1,tilt:s=!0,onQrClick:c,debugSafeZones:l=!1}){let u=G.useRef(null),d=G.useRef(null),f=G.useRef(null),m=G.useRef(null),h=G.useRef(null),g=G.useRef(null),v=G.useRef(null),[y,b]=G.useState([]);lm(s?u:null);let x=()=>{let e=d.current;if(!e)return;let t=e.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=dm/t.width,r=fm/t.height,i=[];for(let e of[f,v,m,h,g]){let a=e.current;a&&i.push(mm(a.getBoundingClientRect(),t,n,r))}b(e=>function(e,t){return e.length===t.length&&e.every((e,n)=>e.every((e,r)=>e===t[n][r]))}(e,i)?e:i)};return G.useLayoutEffect(()=>{x()},[x,e,t,n,r]),at(d,x),_(d,{radius:20,smoothing:p}),q.jsx(`div`,{ref:u,className:nd,children:q.jsxs(`div`,{className:rd,children:[q.jsx(`div`,{className:id,"aria-hidden":`true`}),q.jsxs(`div`,{ref:d,className:ad,children:[q.jsx(`div`,{className:od,"aria-hidden":`true`}),q.jsx(`div`,{className:sd,"aria-hidden":`true`}),q.jsx(tf,{safeZones:y}),q.jsx(`div`,{className:cd,"aria-hidden":`true`}),q.jsx(df,{gramAmount:n,balance:r,valuesHidden:o,moneyRef:f,fiatRef:v,amountRef:i,balanceRef:a}),q.jsx(ap,{name:e,address:t,nameRef:m,addressRef:h}),q.jsx(up,{ref:g,onClick:c}),q.jsx(`div`,{className:ld,"aria-hidden":`true`}),l&&q.jsx(`svg`,{className:`_zonesDebug_1g2se_148`,viewBox:`0 0 ${dm} ${fm}`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:y.map(([e,t,n,r],i)=>q.jsx(`rect`,{x:e,y:t,width:n-e,height:r-t,fill:`rgb(255 60 60 / 32%)`,stroke:`rgb(255 60 60 / 80%)`,strokeWidth:`0.5`},i))})]})]})})}var gm=e=>q.jsx(`svg`,{fill:`none`,height:36,viewBox:`0 0 36 36`,width:36,xmlns:`http://www.w3.org/2000/svg`,...e,children:q.jsx(`path`,{clipRule:`evenodd`,d:`M3.8571 18A14.1429 14.1429 0 1 1 32.1429 18A14.1429 14.1429 0 1 1 3.8571 18ZM21.4727 15.5273A1.0286 1.0286 0 0 0 22.9273 15.5273A1.0286 1.0286 0 0 0 22.9273 14.0727L18.7273 9.8727A1.0286 1.0286 0 0 0 17.2727 9.8727L13.0727 14.0727A1.0286 1.0286 0 0 0 13.0727 15.5273A1.0286 1.0286 0 0 0 14.5273 15.5273L16.9714 13.0833V18.2A1.0286 1.0286 0 0 0 19.0286 18.2V13.0833ZM10.7 16.6V22.8A3.2 3.2 0 0 0 13.9 26H22.1A3.2 3.2 0 0 0 25.3 22.8V16.6H23.2428V22.8A1.1428 1.1428 0 0 1 22.1 23.9428H13.9A1.1428 1.1428 0 0 1 12.7572 22.8V16.6Z`,fill:`#000`,fillRule:`evenodd`})}),_m=e=>q.jsx(`svg`,{fill:`none`,height:36,viewBox:`0 0 36 36`,width:36,xmlns:`http://www.w3.org/2000/svg`,...e,children:q.jsx(`path`,{clipRule:`evenodd`,d:`M3.8571 18A14.1429 14.1429 0 1 1 32.1429 18A14.1429 14.1429 0 1 1 3.8571 18ZM18 9.6C18 15.5 20.5 18 26.4 18C20.5 18 18 20.5 18 26.4C18 20.5 15.5 18 9.6 18C15.5 18 18 15.5 18 9.6Z`,fill:`#000`,fillRule:`evenodd`})}),eh=`_body_d286h_1`,th=e=>{let t=K.c(22),{title:n,image:r,description:i,actions:o,rows:s,emptyLabel:c,isOpen:l,onClose:d}=e,f,p,m,h,g,_,v,y;return t[0]===Symbol.for(`react.memo_cache_sentinel`)?(f={backgroundColor:`var(--tg-theme-secondary-bg-color)`},t[0]=f):f=t[0],t[1]===Symbol.for(`react.memo_cache_sentinel`)?(p=q.jsx(u,{}),t[1]=p):p=t[1],t[2]!==d||t[3]!==n?(m=q.jsx(a,{left:p,onLeft:d,children:n}),t[2]=d,t[3]=n,t[4]=m):m=t[4],t[5]===r?h=t[6]:(h=r&&q.jsx(O,{className:`_image_d286h_9`,src:r,alt:``}),t[5]=r,t[6]=h),t[7]===i?g=t[8]:(g=i&&q.jsx(`div`,{className:`_description_d286h_19`,children:q.jsx(V,{apple:{variant:`subheadline1`},material:{variant:`subheadline2`},children:i})}),t[7]=i,t[8]=g),t[9]!==c||t[10]!==s?(_=s.length>0?q.jsx(ie,{rows:s}):c&&q.jsx(`div`,{className:`_empty_d286h_26`,children:q.jsx(V,{variant:`body`,children:c})}),t[9]=c,t[10]=s,t[11]=_):_=t[11],t[12]!==o||t[13]!==h||t[14]!==g||t[15]!==_?(v=q.jsxs(`div`,{className:eh,children:[h,g,o,_]}),t[12]=o,t[13]=h,t[14]=g,t[15]=_,t[16]=v):v=t[16],t[17]!==l||t[18]!==d||t[19]!==m||t[20]!==v?(y=q.jsxs(ut,{isOpen:l,onClose:d,style:f,children:[m,v]}),t[17]=l,t[18]=d,t[19]=m,t[20]=v,t[21]=y):y=t[21],y},nh=`https://nft.fragment.com/`,rh={"Telegram Usernames":`Username`,"Anonymous Telegram Numbers":`Anonymous Number`},ih=e=>e&&e.toUpperCase();function ah(e){return!!e&&e.startsWith(nh)}function oh(e){return ah(e.collection?.collection_content?.uri)}function sh(e,t){return(e.metadata?.[ih(t)])?.token_info?.[0]||{}}function ch(e,t){return e.find(e=>e.trait.toLowerCase()===t)?.value||null}function lh(e,t){if(e.startsWith(`@`))return`https://t.me/${e.slice(1)}`;let n=/^(.+?)\s+#(\d+)$/.exec(e);if(n)return`https://t.me/nft/${n[1].replace(/\s+/g,``)}-${n[2]}`;let r=/nft\.fragment\.com\/(gift|username|number)\/([\w-]+)\./.exec(t||``);return r?`https://fragment.com/${r[1]}/${r[2]}`:null}function uh(e,t){let n=sh(t,e.address),r=n.extra||{},i=sh(t,e.collection_address),a=(r.attributes||[]).filter(e=>e?.trait_type&&(typeof e.value==`string`||typeof e.value==`number`)).map(e=>({trait:e.trait_type,value:String(e.value)})),o=n.name||`Untitled`,s=function(e,t){return e.address_book?.[ih(t)]?.user_friendly||t}(t,e.address);return{id:ih(e.address),name:o,caption:function(e,t){let n=ch(e,`model`),r=ch(e,`backdrop`);return n&&r?`${n} on ${r}`:n||r||rh[t]||t||null}(a,i.name),image:r._image_small||n.image,preview:r._image_medium||r._image_big||n.image,attributes:a,description:n.description||null,collectionName:i.name||null,ownerAddress:ih(e.owner_address),domain:r.domain||null,address:s,shortAddress:_f(s),link:lh(o,n.image),isWearable:a.length>0}}var dh={from:null,since:null,minted:null},fh={isLoading:!1,...dh};function ph(e){let t=K.c(4),[n,r]=G.useState(fh),i=e?.id??null,a=e?.ownerAddress,o,s;return t[0]!==i||t[1]!==a?(o=()=>{if(!i){r(fh);return}let e=!1;return r({isLoading:!0,...dh}),Promise.all([iu(i),function(e){return eu(`/transactions?account=${encodeURIComponent(e)}&sort=asc&limit=1`)}(i)]).then(t=>{let[n,i]=t;e||r({isLoading:!1,...function(e,t){let n=(e.nft_transfers||[]).find(e=>ih(e.new_owner)===ih(t)),r=n?.old_owner,i=r?e.address_book?.[ih(r)]:null;return{from:i?.domain||_f(i?.user_friendly)||null,since:n?su(n.transaction_now):null}}(n,a),minted:function(e){let t=e.transactions?.[0];return t?su(t.now):null}(i)})}).catch(()=>{e||r(fh)}),()=>{e=!0}},s=[i,a],t[0]=i,t[1]=a,t[2]=o,t[3]=s):(o=t[2],s=t[3]),G.useEffect(o,s),n}var mh=`_actions_vdde8_1`,hh=`_tile_vdde8_7`,gh=`_copy_vdde8_19`,_h=({collectible:e,isWorn:t=!1,onToggleWear:n,isOpen:r,onClose:i})=>{let a=R(),o=ph(e);if(!e)return null;let s=e=>a.show({position:`bottom`,title:e}),c=async(e,t)=>{try{await navigator.clipboard.writeText(e),s(t)}catch{s(`Couldn't copy to clipboard`)}},l=()=>s(`Transfers are not available in this prototype`),u=()=>{if(he()){let t=encodeURIComponent(e.link);U.openTelegramLink(`https://t.me/share/url?url=${t}`)}else c(e.link,`Link copied`)},d=()=>{n(e.id),s(t?`${e.name} is off your profile`:`${e.name} is now on your profile`)},f=()=>c(e.address,`Address copied`),p=(e,t)=>o.isLoading?[e,q.jsx(de,{active:!0,width:8},e)]:t?[e,t]:null,m=[e.collectionName&&[`Collection`,e.collectionName],...e.attributes.map(({trait:e,value:t})=>[e,t]),e.domain&&[`Domain`,e.domain],p(`Received from`,o.from),p(`Owned since`,o.since),p(`Minted`,o.minted),[`Address`,q.jsx(tt,{as:`button`,mode:`opacity`,className:gh,onClick:f,children:e.shortAddress},`address`)]].filter(Boolean),h=q.jsxs(`div`,{className:mh,children:[q.jsx(tt,{as:`button`,type:`button`,className:hh,onClick:l,children:q.jsx(z,{variant:`tinted`,icon:q.jsx(I,{}),label:`Send`})}),e.isWearable&&q.jsx(tt,{as:`button`,type:`button`,className:`_tile_vdde8_7`,onClick:d,children:q.jsx(z,{variant:t?`filled`:`tinted`,icon:q.jsx(_m,{}),label:t?`Take Off`:`Wear`})}),e.link&&q.jsx(tt,{as:`button`,type:`button`,className:`_tile_vdde8_7`,onClick:u,children:q.jsx(z,{variant:`tinted`,icon:q.jsx(gm,{}),label:`Share`})})]});return q.jsx(th,{title:e.name,image:e.preview,description:e.attributes.length>0?null:e.description,actions:h,rows:m,isOpen:r,onClose:i})},eg=`_trailing_euz66_1`,tg=e=>{let t=K.c(20),{items:n}=e,[r,i]=G.useState(null),[a,o]=G.useState(null),s;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(s={detail:!1},t[0]=s):s=t[0];let{handlers:l}=lt(s),u;if(n===null){let e;return t[1]===Symbol.for(`react.memo_cache_sentinel`)?(e=q.jsx(c,{end:q.jsx(b.Part,{type:`Chevron`})}),t[1]=e):e=t[1],e}t[2]===Symbol.for(`react.memo_cache_sentinel`)?(u=e=>o(t=>t===e?null:e),t[2]=u):u=t[2];let d=u,f,p;if(t[3]!==l.detail||t[4]!==n||t[5]!==a){let e;t[7]!==l.detail||t[8]!==a?(e=e=>q.jsx(b,{as:`button`,start:q.jsx(A,{src:e.image,shape:`rounded`}),end:a===e.id?q.jsxs(`div`,{className:eg,children:[q.jsx(V,{apple:{variant:`subheadline1`},material:{variant:`subheadline2`},children:`Worn`}),q.jsx(b.Part,{type:`Chevron`})]}):q.jsx(b.Part,{type:`Chevron`}),onClick:()=>{i(e),l.detail.open()},children:q.jsx(b.Text,{title:e.name,description:e.caption,bold:!0})},e.id),t[7]=l.detail,t[8]=a,t[9]=e):e=t[9],f=n.map(e),t[3]=l.detail,t[4]=n,t[5]=a,t[6]=f}else f=t[6];t[10]===f?p=t[11]:(p=q.jsx(`div`,{children:f}),t[10]=f,t[11]=p);let m=r!=null&&a===r.id,h,g;return t[12]!==l.detail.close||t[13]!==l.detail.isOpen||t[14]!==r||t[15]!==m?(h=q.jsx(_h,{collectible:r,isWorn:m,onToggleWear:d,isOpen:l.detail.isOpen,onClose:l.detail.close}),t[12]=l.detail.close,t[13]=l.detail.isOpen,t[14]=r,t[15]=m,t[16]=h):h=t[16],t[17]!==p||t[18]!==h?(g=q.jsxs(q.Fragment,{children:[p,h]}),t[17]=p,t[18]=h,t[19]=g):g=t[19],g},ng=`_root_1p6x9_1`,rg=e=>{let t=K.c(2),{children:n}=e,r;return t[0]===n?r=t[1]:(r=q.jsx(`div`,{className:ng,children:n}),t[0]=n,t[1]=r),r},ig=`_root_1jvm5_1`,ag=`Gram`,og=e=>{let t=K.c(11),{value:n,unit:r,className:i}=e,a,o,s,c;return t[0]===i?a=t[1]:(a=H(ig,i),t[0]=i,t[1]=a),t[2]===r?o=t[3]:(o=r===ag&&q.jsx(_t,{className:`_icon_1jvm5_8`}),t[2]=r,t[3]=o),t[4]===r?s=t[5]:(s=r&&r!==ag&&q.jsx(`span`,{children:r}),t[4]=r,t[5]=s),t[6]!==a||t[7]!==o||t[8]!==s||t[9]!==n?(c=q.jsxs(`span`,{className:a,children:[n,o,s]}),t[6]=a,t[7]=o,t[8]=s,t[9]=n,t[10]=c):c=t[10],c},sg=e=>{let t=K.c(20),{transaction:n,isOpen:r,onClose:i}=e;if(!n)return null;let{name:a,description:o,amount:s,unit:c,caption:l,nft:u}=n,d;if(t[0]!==s||t[1]!==l||t[2]!==o||t[3]!==u?.name||t[4]!==c){let e;t[6]!==s||t[7]!==c?(e=s&&q.jsx(og,{value:s,unit:c}),t[6]=s,t[7]=c,t[8]=e):e=t[8];let n=u?.name,r;t[9]!==l||t[10]!==o||t[11]!==e||t[12]!==n?(r={Type:o,Amount:e,Collectible:n,Date:l},t[9]=l,t[10]=o,t[11]=e,t[12]=n,t[13]=r):r=t[13],d=Object.entries(r).filter(cg),t[0]=s,t[1]=l,t[2]=o,t[3]=u?.name,t[4]=c,t[5]=d}else d=t[5];let f=d,p=u?.preview,m;return t[14]!==r||t[15]!==a||t[16]!==i||t[17]!==f||t[18]!==p?(m=q.jsx(th,{title:a,image:p,rows:f,isOpen:r,onClose:i}),t[14]=r,t[15]=a,t[16]=i,t[17]=f,t[18]=p,t[19]=m):m=t[19],m};function cg(e){let[,t]=e;return t}function lg(e){let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)|0;return Math.abs(t)}function ug(e){return e.nft?.image?q.jsx(A,{src:e.nft.image,shape:`rounded`}):e.description===`Deposit`?q.jsx(b.Start,{type:`Icon`,iconType:q.jsx(dt,{}),variant:`success`}):e.description===`Withdrawal`?q.jsx(b.Start,{type:`Icon`,iconType:q.jsx(I,{})}):e.icon?q.jsx(A,{src:e.icon}):e.name&&e.name!==`Activity`?q.jsx(P,{userId:lg(e.name),name:e.name}):q.jsx(b.Start,{type:`Icon`,iconType:q.jsx(i,{})})}var dg=e=>{let t=K.c(23),{items:n,hasMore:r,loadMore:i}=e,[a,o]=G.useState(null),s;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(s={detail:!1},t[0]=s):s=t[0];let{handlers:l}=lt(s),u=G.useRef(null),d,f,p,m,h,g,_;if(t[1]!==r||t[2]!==i?(d=()=>{if(!r)return;let e=u.current;if(!e)return;let t=new IntersectionObserver(e=>{let[t]=e;t.isIntersecting&&i()},{rootMargin:`1500px`});return t.observe(e),()=>t.disconnect()},f=[r,i],t[1]=r,t[2]=i,t[3]=d,t[4]=f):(d=t[3],f=t[4]),G.useEffect(d,f),n===null){let e;return t[5]===Symbol.for(`react.memo_cache_sentinel`)?(e=q.jsx(c,{caption:!0}),t[5]=e):e=t[5],e}if(t[6]!==l.detail||t[7]!==n){let e;t[9]===l.detail?e=t[10]:(e=e=>q.jsx(b,{as:`button`,align:`top`,start:ug(e),end:e.listAmount&&q.jsx(b.End,{label:q.jsx(og,{value:e.listAmount,unit:e.unit,className:H(`_amount_ycakk_5`,e.incoming&&`_incoming_ycakk_10`)})}),onClick:()=>{o(e),l.detail.open()},children:q.jsx(b.Text,{title:e.name,description:e.description,caption:e.caption,bold:!0})},e.id),t[9]=l.detail,t[10]=e),p=n.map(e),t[6]=l.detail,t[7]=n,t[8]=p}else p=t[8];return t[11]===p?m=t[12]:(m=q.jsx(`div`,{children:p}),t[11]=p,t[12]=m),t[13]===r?h=t[14]:(h=r&&q.jsx(`div`,{ref:u,className:`_sentinel_ycakk_1`,"aria-hidden":`true`}),t[13]=r,t[14]=h),t[15]!==l.detail.close||t[16]!==l.detail.isOpen||t[17]!==a?(g=q.jsx(sg,{transaction:a,isOpen:l.detail.isOpen,onClose:l.detail.close}),t[15]=l.detail.close,t[16]=l.detail.isOpen,t[17]=a,t[18]=g):g=t[18],t[19]!==m||t[20]!==h||t[21]!==g?(_=q.jsxs(q.Fragment,{children:[m,h,g]}),t[19]=m,t[20]=h,t[21]=g,t[22]=_):_=t[22],_},fg=/inset\(0(?:px)? 0(?:px)? ([\d.]+)(px|%) 0(?:px)?\)/,pg=`-100vh -100vw`;function mg(e){let t=fg.exec(e);return t?{hidden:t[2]===`%`,cut:Number(t[1])}:{hidden:!1,cut:0}}function hg(e){let{hidden:t,cut:n}=mg(e);return t?`inset(0)`:`inset(calc(100% - ${n}px) 0 0 0)`}var gg=e=>{let t=K.c(29),{scale:n,wipe:r,lens:i,lensKey:a}=e,o=G.useRef(null),s;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(s=e=>function(e,t){let{hidden:n,cut:r}=mg(e);return n||r>=t-.5?`inset(0 0 100% 0)`:`inset(${pg} ${r>0?`${r}px`:`-100vh`} -100vw)`}(e,o.current?.offsetHeight??1/0),t[0]=s):s=t[0];let c=W(r,s),l=W(r,hg),u,d,f,p,m,h,g,_,v,y,b,x,C;return t[1]===l?u=t[2]:(u={clipPath:l},t[1]=l,t[2]=u),t[3]===Symbol.for(`react.memo_cache_sentinel`)?(d=H(M,L),t[3]=d):d=t[3],t[4]===n?f=t[5]:(f={scale:n},t[4]=n,t[5]=f),t[6]===Symbol.for(`react.memo_cache_sentinel`)?(p=q.jsx(_t,{}),t[6]=p):p=t[6],t[7]===f?m=t[8]:(m=q.jsx(rt,{className:d,style:f,children:p}),t[7]=f,t[8]=m),t[9]!==u||t[10]!==m?(h=q.jsx(rt,{"aria-hidden":`true`,className:F,style:u,children:m}),t[9]=u,t[10]=m,t[11]=h):h=t[11],t[12]===c?g=t[13]:(g={clipPath:c},t[12]=c,t[13]=g),t[14]===n?_=t[15]:(_={scale:n},t[14]=n,t[15]=_),t[16]===Symbol.for(`react.memo_cache_sentinel`)?(v=q.jsx(_t,{className:S}),t[16]=v):v=t[16],t[17]!==i||t[18]!==a?(y=q.jsx(fo,{className:ue,style:es,interactive:!0,tinted:!0,lens:i,lensKey:a,fallback:v}),t[17]=i,t[18]=a,t[19]=y):y=t[19],t[20]!==y||t[21]!==_?(b=q.jsx(rt,{className:M,style:_,children:y}),t[20]=y,t[21]=_,t[22]=b):b=t[22],t[23]!==b||t[24]!==g?(x=q.jsx(rt,{ref:o,className:F,style:g,children:b}),t[23]=b,t[24]=g,t[25]=x):x=t[25],t[26]!==x||t[27]!==h?(C=q.jsxs(q.Fragment,{children:[h,x]}),t[26]=x,t[27]=h,t[28]=C):C=t[28],C},_g=(e,t)=>e?{"--line-tilt-origin":`${t.x}px ${t.y}px`,"--line-tilt-perspective":`${e.perspective}px`}:void 0,e_=e=>{let t=K.c(91),{gramAmount:n,balance:r,flight:i,gramRef:a,fiatRef:o}=e,{isApple:s}=ge(),{progress:c,gather:l,ready:u}=i,d=G.useRef(null),f=G.useRef(null),p;t[0]!==r||t[1]!==n?(p=e=>mo(e,[[d.current,n],[f.current,r]]),t[0]=r,t[1]=n,t[2]=p):p=t[2];let m=p,_,v;t[3]===Symbol.for(`react.memo_cache_sentinel`)?(_=[0,.35],v=[1,0],t[3]=_,t[4]=v):(_=t[3],v=t[4]);let b=W(c,_,v),x=W(l,t_),S,E;t[5]===Symbol.for(`react.memo_cache_sentinel`)?(S=[0,.5],E=[1,0],t[5]=S,t[6]=E):(S=t[5],E=t[6]);let O=W(l,S,E),k=s?600:500,A;t[7]===k?A=t[8]:(A=e=>k-(k-400)*e,t[7]=k,t[8]=A);let ee=W(l,A),j,te,ne,M,P,F,I;t[9]===b?j=t[10]:(j={opacity:b},t[9]=b,t[10]=j),t[11]===Symbol.for(`react.memo_cache_sentinel`)?(te={variant:`body`,weight:`semibold`},ne={variant:`title2`},t[11]=te,t[12]=ne):(te=t[11],ne=t[12]),t[13]===j?M=t[14]:(M=q.jsx(V,{as:rt,className:g,style:j,apple:te,material:ne,children:`Wallet`}),t[13]=j,t[14]=M),t[15]!==i.gram.scale||t[16]!==i.gram.x||t[17]!==i.gram.y||t[18]!==u?(P={x:i.gram.x,y:i.gram.y,scale:i.gram.scale,opacity:u},t[15]=i.gram.scale,t[16]=i.gram.x,t[17]=i.gram.y,t[18]=u,t[19]=P):P=t[19],t[20]===Symbol.for(`react.memo_cache_sentinel`)?(F={variant:`body`},I={variant:`body`},t[20]=F,t[21]=I):(F=t[20],I=t[21]);let L=i.tilt?.gram,R,ie,ae,z,se,ce,ue,B,de,fe;t[22]!==i.tilt||t[23]!==L?(R=_g(i.tilt,L),t[22]=i.tilt,t[23]=L,t[24]=R):R=t[24],t[25]===Symbol.for(`react.memo_cache_sentinel`)?(ie=H(le,C),ae=q.jsx(`span`,{className:T}),t[25]=ie,t[26]=ae):(ie=t[25],ae=t[26]),t[27]===n?z=t[28]:(z=q.jsxs(`span`,{className:ie,children:[ae,q.jsx(et,{variant:`number`,animation:`smooth`,children:n})]}),t[27]=n,t[28]=z),t[29]===Symbol.for(`react.memo_cache_sentinel`)?(se=H(le,re),t[29]=se):se=t[29],t[30]===i.gram.wipe?ce=t[31]:(ce={clipPath:i.gram.wipe},t[30]=i.gram.wipe,t[31]=ce),t[32]===Symbol.for(`react.memo_cache_sentinel`)?(ue=q.jsx(`span`,{className:T}),t[32]=ue):ue=t[32],t[33]===n?B=t[34]:(B=q.jsx(`span`,{ref:d,children:q.jsx(et,{variant:`number`,animation:`smooth`,children:n})}),t[33]=n,t[34]=B),t[35]===O?de=t[36]:(de=q.jsx(rt,{className:y,style:{opacity:O},children:`GRAM`}),t[35]=O,t[36]=de),t[37]!==ce||t[38]!==B||t[39]!==de?(fe=q.jsxs(rt,{"aria-hidden":`true`,className:se,style:ce,children:[ue,B,de]}),t[37]=ce,t[38]=B,t[39]=de,t[40]=fe):fe=t[40];let pe=`${n} ${r}`,me,he,U,_e,tt,it;t[41]!==i.gram.wipe||t[42]!==x||t[43]!==m||t[44]!==pe?(me=q.jsx(gg,{scale:x,wipe:i.gram.wipe,lens:m,lensKey:pe}),t[41]=i.gram.wipe,t[42]=x,t[43]=m,t[44]=pe,t[45]=me):me=t[45],t[46]!==R||t[47]!==z||t[48]!==fe||t[49]!==me?(he=q.jsxs(`span`,{className:h,style:R,children:[z,fe,me]}),t[46]=R,t[47]=z,t[48]=fe,t[49]=me,t[50]=he):he=t[50],t[51]!==a||t[52]!==P||t[53]!==he?(U=q.jsx(V,{as:nt,ref:a,className:D,style:P,apple:F,material:I,children:he}),t[51]=a,t[52]=P,t[53]=he,t[54]=U):U=t[54],t[55]!==ee||t[56]!==i.fiat.scale||t[57]!==i.fiat.x||t[58]!==i.fiat.y||t[59]!==u?(_e={x:i.fiat.x,y:i.fiat.y,scale:i.fiat.scale,fontWeight:ee,opacity:u},t[55]=ee,t[56]=i.fiat.scale,t[57]=i.fiat.x,t[58]=i.fiat.y,t[59]=u,t[60]=_e):_e=t[60],t[61]===Symbol.for(`react.memo_cache_sentinel`)?(tt={variant:`footnote`},it={variant:`subheadline2`},t[61]=tt,t[62]=it):(tt=t[61],it=t[62]);let at=i.tilt?.fiat,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;return t[63]!==i.tilt||t[64]!==at?(ot=_g(i.tilt,at),t[63]=i.tilt,t[64]=at,t[65]=ot):ot=t[65],t[66]===Symbol.for(`react.memo_cache_sentinel`)?(st=H(le,C),t[66]=st):st=t[66],t[67]===r?ct=t[68]:(ct=q.jsx(`span`,{className:st,children:q.jsx(et,{variant:`number`,animation:`smooth`,children:r})}),t[67]=r,t[68]=ct),t[69]===Symbol.for(`react.memo_cache_sentinel`)?(lt=H(le,re),t[69]=lt):lt=t[69],t[70]===i.fiat.wipe?ut=t[71]:(ut={clipPath:i.fiat.wipe},t[70]=i.fiat.wipe,t[71]=ut),t[72]===r?dt=t[73]:(dt=q.jsx(`span`,{ref:f,children:q.jsx(et,{variant:`number`,animation:`smooth`,children:r})}),t[72]=r,t[73]=dt),t[74]!==ut||t[75]!==dt?(ft=q.jsx(rt,{"aria-hidden":`true`,className:lt,style:ut,children:dt}),t[74]=ut,t[75]=dt,t[76]=ft):ft=t[76],t[77]!==ot||t[78]!==ct||t[79]!==ft?(pt=q.jsxs(`span`,{className:h,style:ot,children:[ct,ft]}),t[77]=ot,t[78]=ct,t[79]=ft,t[80]=pt):pt=t[80],t[81]!==o||t[82]!==_e||t[83]!==pt?(mt=q.jsx(V,{as:nt,ref:o,className:w,style:_e,apple:tt,material:it,children:pt}),t[81]=o,t[82]=_e,t[83]=pt,t[84]=mt):mt=t[84],t[85]!==U||t[86]!==mt?(ht=q.jsxs(`div`,{className:N,children:[U,mt]}),t[85]=U,t[86]=mt,t[87]=ht):ht=t[87],t[88]!==M||t[89]!==ht?(gt=q.jsxs(`div`,{className:oe,children:[M,ht]}),t[88]=M,t[89]=ht,t[90]=gt):gt=t[90],gt};function t_(e){return 1+.2727272727272727*(1-e)}var n_=e=>{let t=K.c(13),{gramAmount:n,balance:r,flight:i,gramRef:o,fiatRef:s}=e,[,c]=pe(),{inDetailPane:l}=j(),u,d,f,p;return t[0]!==l||t[1]!==c?(u=!l&&{left:q.jsx(a.BackIcon,{}),onLeft:()=>c(`/`)},t[0]=l,t[1]=c,t[2]=u):u=t[2],t[3]===Symbol.for(`react.memo_cache_sentinel`)?(d=q.jsx(a.MoreIcon,{}),t[3]=d):d=t[3],t[4]!==r||t[5]!==s||t[6]!==i||t[7]!==n||t[8]!==o?(f=q.jsx(e_,{gramAmount:n,balance:r,flight:i,gramRef:o,fiatRef:s}),t[4]=r,t[5]=s,t[6]=i,t[7]=n,t[8]=o,t[9]=f):f=t[9],t[10]!==u||t[11]!==f?(p=q.jsx(a,{pin:`sticky`,...u,right:d,children:f}),t[10]=u,t[11]=f,t[12]=p):p=t[12],p},r_=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:9}),i_=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:2,maximumSignificantDigits:2,roundingPriority:`morePrecision`}),a_={ton_transfer:e=>[e.source,e.destination],nft_transfer:e=>[e.old_owner,e.new_owner]},o_=Object.keys(a_);function s_(e,t){return(e?.[ih(t)])?.token_info?.[0]||{}}function c_(e,t,n=r_){return e==null?null:n.format(Number(e)/10**t)}function l_(e,t){if(!ah(s_(t,e.nft_collection).extra?.uri))return null;let n=s_(t,e.nft_item),r=n.extra||{};return{amount:`1`,listAmount:`1`,unit:`Gift`,nftAddress:e.nft_item,nft:{name:n.name,image:r._image_small||n.image,preview:r._image_medium||r._image_big||n.image}}}function u_(e,t,n,r){if(!e.success)return null;let i=a_[e.type];if(!i)return null;let a=function(e,t){let n=e.details||{};return e.type===`ton_transfer`?Number(n.value)/10**9<.1?null:{amount:c_(n.value,9),listAmount:c_(n.value,9,i_),unit:`Gram`}:e.type===`nft_transfer`?l_(n,t):null}(e,n);if(!a)return null;let[o,s]=i(e.details||{}),c=ih(s)===ih(t),l=c?o:s,u=a.amount?c?`+`:`−`:``;return{id:e.action_id,name:function(e,t){let n=e?.[ih(t)];return n?.domain||_f(n?.user_friendly)||(t?_f(pf(t)):``)}(r,l),description:e.type===`nft_transfer`?`NFT Transfer`:c?`Deposit`:`Withdrawal`,caption:cu(e.start_utime),amount:a.amount?`${u}${a.amount}`:null,listAmount:a.listAmount?`${u}${a.listAmount}`:null,incoming:c,unit:a.unit,nftAddress:a.nftAddress,nft:a.nft}}function d_(e,t){let{metadata:n,address_book:r}=e;return(e.actions||[]).map(e=>u_(e,t,n,r)).filter(Boolean)}var f_=100;function p_(e,t){let n=new Set((e||[]).map(e=>e.id));return[...e||[],...t.filter(e=>!n.has(e.id))]}function m_(e){let{tonAmount:t,balance:n,error:r}=fu(e),[i,a]=G.useState(null),[o,s]=G.useState(!1),[c,l]=G.useState(null),[u,d]=G.useState(null),[f,p]=G.useState(null),m=G.useRef({rawAddress:null,offset:0,loading:!1}),h=G.useRef(`idle`);return G.useEffect(()=>{let t=!1;return a(null),s(!1),l(null),d(null),p(null),m.current={rawAddress:null,offset:0,loading:!1},h.current=`idle`,Promise.all([tu(e),nu(e,o_,f_)]).then(([e,n])=>{if(t)return;let r=e.accounts[0].address;m.current={rawAddress:r,offset:(n.actions||[]).length,loading:!1},a(d_(n,r)),s((n.actions||[]).length===f_)}).catch(e=>{t||d(e.message||String(e))}),()=>{t=!0}},[e]),{tonAmount:t,balance:n,balanceError:r,transactions:i,hasMoreTransactions:o,loadMoreTransactions:async function(){let t=m.current;if(t.offset&&t.rawAddress&&!t.loading){m.current={...t,loading:!0};try{let n=await nu(e,o_,f_,t.offset),r=d_(n,t.rawAddress);a(e=>p_(e,r)),m.current={...t,offset:t.offset+(n.actions||[]).length},s((n.actions||[]).length===f_)}catch{m.current={...t,loading:!1},s(!1)}}},collectibles:c,loadCollectibles:async function(){if(h.current===`idle`){h.current=`loading`,p(null);try{let t=await ru(e);l((t.nft_items||[]).filter(oh).map(e=>uh(e,t))),h.current=`done`}catch(e){h.current=`idle`,p(e.message||String(e))}}},transactionsError:u,collectiblesError:f}}var h_=pt(.86,0,.07,1),g_=125/361,__=e=>parseFloat(getComputedStyle(e).fontSize)||1;function e1(e,t,n,r){let i=t.getBoundingClientRect(),a=e.getBoundingClientRect();if(!a.height||!i.height)return null;let o=__(t)/__(e);return{dx:i.left-a.left,dy:i.top+i.height/2-(a.top+a.height/2)+n,scale:o,restTop:a.top,restHeight:a.height,origin:r?{x:(r.left+r.width/2-i.left)/o,y:a.height/2+(r.top+r.height/2-(i.top+i.height/2))/o}:null}}function t1(e,t,n){if(!e||!t)return`inset(0 0 0 0)`;if(!e.card)return n>.8?`inset(0 0 100% 0)`:`inset(0 0 0 0)`;let r=h_(n),i=1+(t.scale-1)*(1-r),a=t.restTop+t.restHeight+t.dy*(1-n)+(i-1)*t.restHeight/2,o=e.card.top-n*e.distance+e.card.height*(1-.6537396121883656*r);return`inset(0 0 ${Math.min(t.restHeight,Math.max(0,(a-o)/i))}px 0)`}function n1(e,t){let n=e.map(e=>[e,e.style.transform]);for(let[e]of n)e.style.transform=`none`;let r=t();for(let[e,t]of n)e.style.transform=t;return r}var r1=e=>Math.min(1,Math.max(0,e)),i1=140,a1=[.23,1,.32,1],o1=1e3/220;function s1(e){let t=K.c(51),{cardEl:n,gramAnchor:r,fiatAnchor:i,gramEl:a,fiatEl:o}=e,s=it(0),[c,l]=G.useState(null),u,d,p;t[0]!==n||t[1]!==i||t[2]!==o||t[3]!==r||t[4]!==a||t[5]!==s?(u=()=>{if(!r||!i||!a||!o)return;let e=f(a),t=0,c=0,u=()=>{let t=a;for(;t.parentElement&&t.parentElement!==e&&getComputedStyle(t.parentElement).display!==`contents`;)t=t.parentElement;return t.getBoundingClientRect().bottom},d=()=>{let d=e?.scrollTop??0;s.set(d);let f=n1([n,a,o].filter(Boolean),()=>{let e=n?.getBoundingClientRect(),t=e1(a,r,d,e),s=e1(o,i,d,e);return!t||!s?null:{gram:t,fiat:s,distance:Math.max(t.dy,s.dy),tiltPerspective:e?e.height*o1:0,card:e?{top:e.top+d,height:e.height}:null}}),p=f?.distance>0;t=p?f.distance:0,c=p&&f.card&&e?Math.max(t,f.card.top+f.card.height-u()):t,l(p?f:null)};d();let p=new ResizeObserver(d);if(p.observe(r),p.observe(i),!e)return()=>p.disconnect();let m=0,h=null,g=!1,_=()=>{if(g||!t)return;let n=e.scrollTop;n<=0||n>=c||(h=ft(n,n>t/2?c:0,{duration:.35,ease:a1,onUpdate:t=>{e.scrollTop=t}}))},v=()=>{clearTimeout(m),m=setTimeout(_,i1)},y=()=>{s.set(e.scrollTop),v()},b=()=>{g=!0,h?.stop(),clearTimeout(m)},x=()=>{g=!1,v()},S=()=>h?.stop();return e.addEventListener(`scroll`,y,{passive:!0}),e.addEventListener(`touchstart`,b,{passive:!0}),e.addEventListener(`touchend`,x,{passive:!0}),e.addEventListener(`touchcancel`,x,{passive:!0}),e.addEventListener(`wheel`,S,{passive:!0}),v(),()=>{p.disconnect(),clearTimeout(m),h?.stop(),e.removeEventListener(`scroll`,y),e.removeEventListener(`touchstart`,b),e.removeEventListener(`touchend`,x),e.removeEventListener(`touchcancel`,x),e.removeEventListener(`wheel`,S)}},d=[n,r,i,a,o,s],t[0]=n,t[1]=i,t[2]=o,t[3]=r,t[4]=a,t[5]=s,t[6]=u,t[7]=d):(u=t[6],d=t[7]),G.useLayoutEffect(u,d),t[8]===c?p=t[9]:(p=e=>c?r1(e/c.distance):0,t[8]=c,t[9]=p);let m=W(s,p),h=W(m,h_),g=+!!c,_,v;t[10]===c?_=t[11]:(_=c?.card&&c.gram.origin?{perspective:c.tiltPerspective,gram:c.gram.origin,fiat:c.fiat.origin}:null,t[10]=c,t[11]=_),t[12]===c?v=t[13]:(v=e=>c?c.gram.dx*(1-e):0,t[12]=c,t[13]=v);let y=W(h,v),b;t[14]===c?b=t[15]:(b=e=>c?c.gram.dy*(1-e):0,t[14]=c,t[15]=b);let x=W(m,b),S;t[16]===c?S=t[17]:(S=e=>c?1+(c.gram.scale-1)*(1-e):1,t[16]=c,t[17]=S);let C=W(h,S),w;t[18]===c?w=t[19]:(w=e=>t1(c,c?.gram,e),t[18]=c,t[19]=w);let T=W(m,w),E,D;t[20]!==C||t[21]!==T||t[22]!==y||t[23]!==x?(E={x:y,y:x,scale:C,wipe:T},t[20]=C,t[21]=T,t[22]=y,t[23]=x,t[24]=E):E=t[24],t[25]===c?D=t[26]:(D=e=>c?c.fiat.dx*(1-e):0,t[25]=c,t[26]=D);let O=W(h,D),k;t[27]===c?k=t[28]:(k=e=>c?c.fiat.dy*(1-e):0,t[27]=c,t[28]=k);let A=W(m,k),ee;t[29]===c?ee=t[30]:(ee=e=>c?1+(c.fiat.scale-1)*(1-e):1,t[29]=c,t[30]=ee);let j=W(h,ee),te;t[31]===c?te=t[32]:(te=e=>t1(c,c?.fiat,e),t[31]=c,t[32]=te);let ne=W(m,te),re;t[33]!==O||t[34]!==A||t[35]!==j||t[36]!==ne?(re={x:O,y:A,scale:j,wipe:ne},t[33]=O,t[34]=A,t[35]=j,t[36]=ne,t[37]=re):re=t[37];let M=W(h,c1),N,P;t[38]===Symbol.for(`react.memo_cache_sentinel`)?(N=[0,.7],P=[1,0],t[38]=N,t[39]=P):(N=t[38],P=t[39]);let F=W(m,N,P),I,L;return t[40]!==M||t[41]!==F?(I={scale:M,fade:F},t[40]=M,t[41]=F,t[42]=I):I=t[42],t[43]!==h||t[44]!==m||t[45]!==E||t[46]!==re||t[47]!==I||t[48]!==g||t[49]!==_?(L={ready:g,progress:m,gather:h,tilt:_,gram:E,fiat:re,card:I},t[43]=h,t[44]=m,t[45]=E,t[46]=re,t[47]=I,t[48]=g,t[49]=_,t[50]=L):L=t[50],L}function c1(e){return 1-(1-g_)*e}var l1=_e(),u1=l1?.id===38304776?`Alicia Torreaux`:l1?[l1.first_name,l1.last_name].filter(Boolean).join(` `):``,d1=[`Transactions`,`Collectibles`],f1=()=>{let e=K.c(57),[,t]=v(),[n,r]=G.useState(0),{transactions:i,collectibles:a,tonAmount:o,balance:c,balanceError:u,hasMoreTransactions:d,loadMoreTransactions:f,loadCollectibles:p,transactionsError:h,collectiblesError:g}=m_(mt),_=u?`—`:null,y=o??_??`0.00`,b=c??_??`$0.00`,[S,C]=G.useState(null),[w,T]=G.useState(null),[D,O]=G.useState(null),[A,j]=G.useState(null),[re,M]=G.useState(null),N;e[0]!==w||e[1]!==D||e[2]!==S||e[3]!==re||e[4]!==A?(N={cardEl:S,gramAnchor:w,fiatAnchor:D,gramEl:A,fiatEl:re},e[0]=w,e[1]=D,e[2]=S,e[3]=re,e[4]=A,e[5]=N):N=e[5];let P=s1(N),F=G.useRef(null),I,L,R,ie,z;lm(F,W(P.progress,p1)),e[6]===Symbol.for(`react.memo_cache_sentinel`)?(I=e=>{F.current?.toggleAttribute(`data-flying`,e>0&&e<1)},e[6]=I):I=e[6],function(e,t,n){G.useInsertionEffect(()=>e.on(t,n),[e,t,n])}(P.progress,`change`,I),e[7]!==p||e[8]!==n?(L=()=>{n===1&&p()},R=[n,p],e[7]=p,e[8]=n,e[9]=L,e[10]=R):(L=e[9],R=e[10]),G.useEffect(L,R),e[11]===Symbol.for(`react.memo_cache_sentinel`)?(ie=[],e[11]=ie):ie=e[11],G.useEffect(h1,ie),e[12]!==a||e[13]!==g||e[14]!==d||e[15]!==f||e[16]!==n||e[17]!==i||e[18]!==h?(z=function(){return n===0?h?q.jsx(rg,{children:h}):q.jsx(dg,{items:i,hasMore:d,loadMore:f}):g?q.jsx(rg,{children:g}):q.jsx(tg,{items:a})},e[12]=a,e[13]=g,e[14]=d,e[15]=f,e[16]=n,e[17]=i,e[18]=h,e[19]=z):z=e[19];let oe=z,le,ue,B,de,V,fe,pe,he,H,ge,U,_e,et,tt;return e[20]===Symbol.for(`react.memo_cache_sentinel`)?(le=q.jsx(me,{}),e[20]=le):le=e[20],e[21]!==b||e[22]!==P||e[23]!==y?(ue=q.jsx(n_,{gramAmount:y,balance:b,flight:P,gramRef:j,fiatRef:M}),e[21]=b,e[22]=P,e[23]=y,e[24]=ue):ue=e[24],e[25]!==P.card.fade||e[26]!==P.card.scale?(B={scale:P.card.scale,"--wallet-card-fade":P.card.fade},e[25]=P.card.fade,e[26]=P.card.scale,e[27]=B):B=e[27],e[28]!==b||e[29]!==y?(de=q.jsx(hm,{name:u1||void 0,address:mt,gramAmount:y,balance:b,amountRef:T,balanceRef:O,valuesHidden:!0,tilt:!1}),e[28]=b,e[29]=y,e[30]=de):de=e[30],e[31]!==B||e[32]!==de?(V=q.jsx(nt,{ref:C,className:ae,style:B,children:de}),e[31]=B,e[32]=de,e[33]=V):V=e[33],e[34]===Symbol.for(`react.memo_cache_sentinel`)?(fe=q.jsx(`div`,{className:ee,children:q.jsx(E,{variant:`filled`,label:`Add Funds`,isFill:!0})}),e[34]=fe):fe=e[34],e[35]===t?pe=e[36]:(pe=q.jsxs(`div`,{className:x,children:[fe,q.jsx(`div`,{className:ee,children:q.jsx(E,{variant:`filled`,label:`Send`,isFill:!0,onClick:()=>t(gt)})})]}),e[35]=t,e[36]=pe),e[37]!==V||e[38]!==pe?(he=q.jsxs(`div`,{className:l,children:[V,pe]}),e[37]=V,e[38]=pe,e[39]=he):he=e[39],e[40]===n?H=e[41]:(H=q.jsx(`div`,{className:k,children:q.jsx(te,{tabs:d1,activeTabIndex:n,onChange:r,variant:`glass`,hug:!0})}),e[40]=n,e[41]=H),e[42]===oe?ge=e[43]:(ge=oe(),e[42]=oe,e[43]=ge),e[44]!==ge||e[45]!==n?(U=q.jsx(`div`,{className:s,children:q.jsx(ct,{activeIndex:n,children:ge})}),e[44]=ge,e[45]=n,e[46]=U):U=e[46],e[47]===n?_e=e[48]:(_e=n===0&&q.jsx(m,{type:`Footer`,title:`Transactions under 0.1 Grams are hidden.`}),e[47]=n,e[48]=_e),e[49]!==H||e[50]!==U||e[51]!==_e?(et=q.jsx(ce,{children:q.jsxs(`section`,{children:[H,U,_e]})}),e[49]=H,e[50]=U,e[51]=_e,e[52]=et):et=e[52],e[53]!==he||e[54]!==et||e[55]!==ue?(tt=q.jsxs(q.Fragment,{children:[le,q.jsx(ne,{children:q.jsxs(`div`,{ref:F,className:se,children:[ue,he,et]})})]}),e[53]=he,e[54]=et,e[55]=ue,e[56]=tt):tt=e[56],tt};function p1(e){return 1-e}function m1(e){let[t,n,r]=e,i=t.style[n];return t.style[n]=r,[t,n,i]}function h1(){let e=document.documentElement,t=document.body,n=[[e,`overflow`,`hidden`],[t,`overflow`,`hidden`],[e,`touchAction`,`none`],[t,`touchAction`,`none`],[t,`overscrollBehavior`,`none`]].map(m1);return()=>{for(let[e,t,r]of n)e.style[t]=r}}var g1=()=>{let e=K.c(4),[t]=v(),n=d()??t,r,i,a;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(r=q.jsx(B,{path:gt,children:q.jsx(td,{})}),e[0]=r):r=e[0],e[1]===Symbol.for(`react.memo_cache_sentinel`)?(i=q.jsx(B,{children:q.jsx(f1,{})}),e[1]=i):i=e[1],e[2]===n?a=e[3]:(a=q.jsxs(o,{location:n,children:[r,i]}),e[2]=n,e[3]=a),a};export{g1 as default};