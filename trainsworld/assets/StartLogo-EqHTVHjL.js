import{$a as e,Ac as t,Ao as n,Ba as r,Bf as i,Bl as a,Bo as o,Bs as s,Cf as c,Ch as l,Ci as u,Co as d,Cp as f,Cr as p,Cs as m,Dc as h,Di as g,Do as _,Ds as v,Ec as y,Ef as b,Ei as x,Eo as S,Es as C,Fd as w,Fl as T,Fo as E,Fr as D,Fs as O,Ft as k,Gd as A,Gf as j,Go as M,Ha as N,Hl as P,Ho as F,Hs as ee,Ic as I,Id as te,Il as L,Io as ne,Is as re,Ja as ie,Jf as ae,Jo as oe,Kf as se,Kh as ce,Ko as le,Lc as ue,Ld as de,Lf as fe,Ll as pe,Lo as me,Ls as R,Mo as he,Nc as ge,Nd as _e,Nl as ve,No as ye,Ns as be,Oc as xe,Od as Se,Of as Ce,Ol as we,Oo as Te,Os as Ee,Pc as De,Pd as Oe,Po as ke,Ps as Ae,Ra as je,Rl as Me,Ro as Ne,Rr as Pe,S as Fe,Sc as Ie,Sf as Le,Si as Re,Sm as ze,So as Be,Ss as Ve,Tc as He,Td as Ue,Tf as We,Tl as Ge,To as Ke,Tp as qe,Tr as Je,Tt as Ye,Tu as Xe,Ua as Ze,Uc as Qe,Ul as $e,Up as et,Us as tt,Va as nt,Vd as rt,Vf as it,Vh as z,Vo as at,Vu as ot,Wa as st,Wf as ct,Wo as lt,Xo as ut,Yd as dt,Yo as ft,Za as pt,Zo as mt,_l as ht,_s as gt,ac as _t,bs as B,c as vt,cs as V,da as H,dg as yt,do as bt,dp as U,ds as xt,ea as St,es as Ct,fc as wt,ff as Tt,fg as Et,fo as Dt,fr as Ot,fs as kt,go as At,gs as jt,hg as Mt,ho as Nt,hs as Pt,hu as Ft,ic as It,ig as Lt,io as Rt,iu as zt,jc as Bt,jf as Vt,jh as Ht,jl as Ut,jo as Wt,kc as Gt,ko as Kt,ku as qt,l as Jt,lg as Yt,li as Xt,lo as Zt,ls as Qt,ma as $t,mo as en,mp as tn,mr as nn,mu as rn,no as an,np as on,ns as sn,o as cn,oc as ln,of as un,og as dn,oi as fn,os as pn,pa as mn,pg as hn,po as gn,ps as _n,pu as vn,qh as yn,rc as bn,rg as xn,ro as Sn,rs as Cn,ru as wn,s as Tn,sa as En,sg as Dn,sm as On,sp as kn,ss as W,t as An,ti as jn,ts as Mn,uf as Nn,uo as Pn,up as Fn,vo as In,vs as G,vu as Ln,wc as Rn,wf as zn,wo as Bn,xc as Vn,xo as Hn,xs as Un,yo as Wn,za as Gn,zo as Kn,zs as qn}from"./cellIndex-BHt47hUP.js";var Jn=.002,Yn=10*Math.PI/180;function Xn(e,t,n){let r=e.length/2,i=!1;for(let a=0,o=r-1;a<r;o=a++){let r=e[2*a],s=e[2*a+1],c=e[2*o],l=e[2*o+1];s>n!=l>n&&t<r+(c-r)*(n-s)/(l-s)&&(i=!i)}return i}function Zn(e,t,n,r,i){let a=r.length/2,o=e.length/2;for(let i=0;i<a;i++)if(Xn(e,t+r[2*i],n+r[2*i+1]))return!0;for(let s=0;s<Math.max(1,a-1);s++){let c=a>1?s+1:s,l=t+r[2*s],u=n+r[2*s+1],d=t+r[2*c],f=n+r[2*c+1];for(let t=0;t<o;t++){let n=(t+1)%o;if(ge(l,u,d,f,e[2*t],e[2*t+1],e[2*n],e[2*n+1])<=i)return!0}}return!1}function Qn(e,t){let n=e.corners,r=n.length/2;if(r<3)return null;let i=1/0,a=1/0,o=-1/0,s=-1/0,c=0;for(let e=0;e<r;e++)i=Math.min(i,n[2*e]),o=Math.max(o,n[2*e]),a=Math.min(a,n[2*e+1]),s=Math.max(s,n[2*e+1]),c+=n[2*e+1]/r;let l=t(c);return{c:n,x0:i,y0:a,x1:o,y1:s,k:l,tol:8*l}}function $n(e,t,n){let r=Math.max(0,t.length)*1.5*e.k+e.tol;return t.x<e.x0-r||t.x>e.x1+r||t.y<e.y0-r||t.y>e.y1+r?!1:Zn(e.c,t.x,t.y,n,e.tol)}function er(e,t,n=()=>1){return e.map(e=>{let r=Qn(e,n);return r?t.filter(e=>$n(r,e,Bt(e,n(e.y)))).map(e=>e.id):[]})}function tr(e,t,n=()=>1){let r=[];for(let i of er(e,t,n))for(let e=1;e<i.length;e++)r.push([i[e-1],i[e]]);return r}var nr=null,rr=``,ir=[];function ar(e,t,n,r){if(!t?.length)return e;let i=t.map(e=>e.corners.join(`,`)).join(`|`);return(n!==nr||i!==rr)&&(nr=n,rr=i,ir=tr(t,n,r)),ir.length?[...e,...ir]:e}var or=15*Math.PI/180;function sr(e){let t=e.line;if(t&&t.length>=4){let e=t[t.length-2]-t[0],n=t[t.length-1]-t[1];if(e||n)return Math.atan2(n,e)}return e.heading}function cr(e,t){let n=((e-t)%Math.PI+Math.PI)%Math.PI;return Math.min(n,Math.PI-n)}function lr(e){let t=e.map(sr),n=[],r=-1,i=-1;for(let a=0;a<e.length;a++){let o=[],s=0;for(let n=0;n<e.length;n++)cr(t[a],t[n])<=or&&(o.push(n),s+=e[n].length);(o.length>r||o.length===r&&s>i)&&([n,r,i]=[o,o.length,s])}return t[n.reduce((t,n)=>e[n].length>e[t].length?n:t)]}function ur(e,t=()=>1){let n=e.filter(e=>e.length>0);if(!n.length)return null;let r=lr(n),i=Math.cos(r),a=Math.sin(r),o=1/0,s=-1/0,c=1/0,l=-1/0,u=0;for(let e of n){let r=Bt(e,t(e.y));u+=e.y/n.length;for(let t=0;t+1<r.length;t+=2){let n=e.x+r[t],u=e.y+r[t+1],d=n*i+u*a,f=-n*a+u*i;o=Math.min(o,d),s=Math.max(s,d),c=Math.min(c,f),l=Math.max(l,f)}}let d=23*t(u);return o-=d,s+=d,c-=d,l+=d,[[o,c],[s,c],[s,l],[o,l]].flatMap(([e,t])=>[e*i-t*a,e*a+t*i])}function dr(e,t,n=Yn){let r=Math.PI/2,i=Math.round((e-t)/r),a=e-t-i*r;return Math.abs(a)<=n?t+i*r:null}function fr(e,t,n,r=Yn){let i=t.x-e.x,a=t.y-e.y;return i||a?dr(Math.atan2(a,i),n,r):null}function pr(e,t,n){let r=Math.cos(t),i=Math.sin(t),a=(n.x-e.x)*r+(n.y-e.y)*i;return{x:e.x+r*a,y:e.y+i*a}}function mr(e,t,n,r){let i=Math.cos(t),a=Math.sin(t),o=Math.cos(r),s=Math.sin(r),c=i*s-a*o;if(Math.abs(c)<1e-9)return null;let l=((n.x-e.x)*s-(n.y-e.y)*o)/c;return{x:e.x+i*l,y:e.y+a*l}}function hr(e,t,n){let r=((Math.atan2(t.y-e.y,t.x-e.x)-n)%Math.PI+Math.PI)%Math.PI;return Math.min(r,Math.PI-r)}function gr(e,t,n,r,i=Yn,a=1/0){let o=t?fr(t,e,r,i):null,s=n?fr(n,e,r,i):null;if(o!==null&&s!==null){let r=mr(t,o,n,s);return r&&Math.hypot(r.x-e.x,r.y-e.y)<=a?r:hr(t,e,o)<=hr(n,e,s)?pr(t,o,e):pr(n,s,e)}return o===null?s===null?e:pr(n,s,e):pr(t,o,e)}function _r(e){let t=e.length/2,n=0;for(let r=0,i=t-1;r<t;i=r++)n+=e[2*i]*e[2*r+1]-e[2*r]*e[2*i+1];return Math.abs(n)/2}var vr=2,yr=2.5,br=[`#f6d6c4`,`#f2e9d0`,`#d6e3cc`,`#cfe0ee`,`#efd4dd`,`#e4d9c4`,`#f5e4a8`];function xr(e,t){let n=e.length/2,r=e[0],i=e[1],a=e[2]-r,o=e[3]-i,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=0,l=0;for(let t=0;t<n;t++)c+=e[2*t]/n,l+=e[2*t+1]/n;let u=(c-r)*-o+(l-i)*a>=0?1:-1,d=-o*u,f=a*u,p=(e,n)=>((e-r)*a+(n-i)*o)/t,m=(e,n)=>((e-r)*d+(n-i)*f)/t,h=[],g=1/0,_=-1/0,v=1/0,y=-1/0;for(let t=0;t<n;t++){let n=p(e[2*t],e[2*t+1]),r=m(e[2*t],e[2*t+1]);h.push(n,r),g=Math.min(g,n),_=Math.max(_,n),v=Math.min(v,r),y=Math.max(y,r)}return{ux:a,uy:o,vx:d,vy:f,toU:p,toV:m,back:(e,n)=>[r+(a*e+d*n)*t,i+(o*e+f*n)*t],pts:h,u0:g,u1:_,v0:v,v1:y}}function Sr(e,t,n){let r=xr(e,t),i=n.map(e=>Cr(e,r)),a=0;for(let e=r.u0+yr/2;e<r.u1;e+=yr)for(let t=r.v0+yr/2;t<r.v1;t+=yr)wr(r.pts,e,t)&&(i.some(n=>Er(n,e,t)<8)||a++);return Math.round(a*yr*yr/vr)}function Cr(e,t){let n=[];for(let r=0;r+1<e.length;r+=2)n.push(t.toU(e[r],e[r+1]),t.toV(e[r],e[r+1]));return n}function wr(e,t,n){let r=e.length/2,i=!1;for(let a=0,o=r-1;a<r;o=a++){let r=e[2*a],s=e[2*a+1],c=e[2*o],l=e[2*o+1];s>n!=l>n&&t<r+(c-r)*(n-s)/(l-s)&&(i=!i)}return i}function Tr(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)):0;return Math.hypot(n+l*o-e,r+l*s-t)}function Er(e,t,n){if(e.length<4)return e.length>=2?Math.hypot(e[0]-t,e[1]-n):1/0;let r=1/0;for(let i=0;i+3<e.length;i+=2)r=Math.min(r,Tr(t,n,e[i],e[i+1],e[i+2],e[i+3]));return r}var Dr=64,Or=new WeakMap,kr=new Set,Ar=[];function jr(e,t){if(e===t)return kr;let n=e?Or.get(e):void 0,r=Or.get(t);if(!n||!r||n.book!==r.book||n.seq>r.seq)return null;if(r.seq===n.seq+1)return r.book.ids.get(r.seq)??null;let i=new Set;for(let e=n.seq+1;e<=r.seq;e++){let t=r.book.ids.get(e);if(!t)return null;for(let e of t)i.add(e)}return i}var Mr=8,Nr=2**21,Pr=2**22,Fr=class{recs=new Map;grid=new Map;cell=100;of=new Map;members=new Map;out=null;book={next:0,ids:new Map};frameKey=``;lastInput=null;linksIn=null;linkKeys=[];linkPairs=[];linksBy=new Map;apart=Rn;bldIn=null;blds=new Map;calls=0;stamp=0;lastWorked=-1;buildingFirst(e){let t;for(let n of this.blds.get(e)?.members??[])(!t||n.num<t.num)&&(t=n);return t?.id}ready(e){return!!this.out&&e===this.frameKey}update(e,t,n,r,i=Rn,a=Ar){let o=++this.calls;if(this.out&&r!==this.frameKey&&this.reset(),this.frameKey=r,this.out&&e===this.lastInput&&this.sameInputs(t,i,a))return this.lastWorked=0,this.out;let s=e.length,c=this.recs.size,l=[],u=[],d=[],f=0;for(let r of e){let s=this.recs.get(r.id);if(!s)s=this.make(r,n),this.recs.set(r.id,s),l.push(s);else if(s.seen===o)return this.reset(),this.fallback(e,t,n,i,a);else f++,Lr(s,r)&&(u.push(s),d.push(r));s.seen=o}let p=[];if(c>f)for(let e of this.recs.values())e.seen!==o&&p.push(e);let m=l.length+u.length+p.length;return c>0&&m*Mr>s+Mr?(this.reset(),this.update(e,t,n,r,i,a)):(this.lastInput=e,!m&&this.out&&this.sameInputs(t,i,a)?(this.lastWorked=0,this.out):(this.lastWorked=c===0?-1:m,this.apply(l,u,d,p,t,n,i,a)))}patch(e,t,n,r,i=Rn,a=Ar){if(!this.ready(r))throw Error(`ComplexBuilder.patch before a whole update in this frame`);let o=++this.calls;this.lastInput=null;let s=[],c=[],l=[],u=[];for(let[t,r]of e){let e=this.recs.get(t);if(e?.seen!==o){if(!r)e&&(e.seen=o,u.push(e));else if(e)e.seen=o,Lr(e,r)&&(c.push(e),l.push(r));else{let e=this.make(r,n);e.seen=o,this.recs.set(r.id,e),s.push(e)}}}let d=s.length+c.length+u.length;return!d&&this.sameInputs(t,i,a)?(this.lastWorked=0,this.out):(this.lastWorked=d,this.apply(s,c,l,u,t,n,i,a))}sameInputs(e,t,n){return e===this.linksIn&&t===this.apart&&n===this.bldIn}apply(e,t,n,r,i,a,o,s){let c=++this.stamp,l=[],u=[],d=e=>{if(e&&e.mark!==c){e.mark=c,u.push(e);for(let t of e.members)!t.gone&&t.mark!==c&&(t.mark=c,l.push(t))}},f=this.diffLinks(i);if(o!==this.apart){for(let e of o)this.apart.has(e)||f.push(...e.split(`|`));for(let e of this.apart)o.has(e)||f.push(...e.split(`|`));this.apart=o}for(let e of r)e.gone=!0;for(let e of r)this.gridRemove(e),this.recs.delete(e.id),d(e.comp);for(let e of t)d(e.comp),this.gridRemove(e);let p=t.concat(e);t.forEach((e,t)=>this.fill(e,n[t],a)),this.place(p);for(let t of e)t.mark!==c&&(t.mark=c,l.push(t));for(let e of t)e.mark!==c&&(e.mark=c,l.push(e));if(this.linksBy.size){for(let e of p)for(let t of this.linksBy.get(e.id)??[])d(this.recs.get(t)?.comp??null);for(let e of r)for(let t of this.linksBy.get(e.id)??[])d(this.recs.get(t)?.comp??null)}for(let e of f)d(this.recs.get(e)?.comp??null);this.syncBuildings(s,a,p,r,d);for(let e of p)this.reach(e,d);if(!l.length&&!r.length&&this.out)return this.out;for(let e of l)e.parent=e;let m=e=>{for(;e.parent!==e;)e.parent=e.parent.parent,e=e.parent;return e},h=(e,t)=>{let n=m(e),r=m(t);n!==r&&(n.parent=r)},g=this.cell;for(let e of l){let t=Math.floor(e.x/g),n=Math.floor(e.y/g);for(let r=t-1;r<=t+1;r++)for(let t=n-1;t<=n+1;t++){let n=this.grid.get(Ir(r,t));if(n)for(let t of n)t.num>e.num&&t.mark===c&&Br(e,t)&&!this.isApart(e,t)&&h(e,t)}}for(let[e,t]of this.linkPairs){let n=this.recs.get(e),r=this.recs.get(t);if(n&&r){if(n.mark===c!=(r.mark===c))return this.rebuild(a);n.mark===c&&h(n,r)}}for(let e of this.blds.values()){let t=null,n=!1;for(let r of e.members)r.mark===c?t?h(r,t):t=r:n=!0;if(t&&n)return this.rebuild(a)}let _=new Map,v=[];for(let e of l){let t=m(e),n=_.get(t);n||(_.set(t,n={members:[],num:0,mark:0}),v.push(n)),n.members.push(e),e.comp=n}for(let e of u)this.members.delete(e.num);for(let e of v)e.members.length>1&&e.members.sort((e,t)=>e.num-t.num),e.num=e.members[0].num,this.members.set(e.num,e.members.map(e=>e.id));let y=new Set;for(let e of l)this.of.set(e.id,e.comp.num),y.add(e.id);for(let e of r)this.of.delete(e.id),y.add(e.id);return this.hand(y)}hand(e){let t={of:this.of,members:this.members},n=this.book,r=n.next++;return r>0&&(n.ids.set(r,e),n.ids.delete(r-Dr)),Or.set(t,{book:n,seq:r}),this.out=t}rebuild(e){let t=[];for(let e of this.recs.values())e.gone||t.push({id:e.id,x:e.x,y:e.y,heading:e.heading,length:e.length,...e.line?{line:e.line}:{}});let n=this.linksIn??[],r=this.apart,i=this.bldIn??Ar,a=this.frameKey;return this.reset(),this.update(t,n,e,a,r,i)}reset(){this.recs.clear(),this.grid.clear(),this.cell=100,this.of=new Map,this.members=new Map,this.out=null,this.book={next:0,ids:new Map},this.lastInput=null,this.linksIn=null,this.linkKeys=[],this.linkPairs=[],this.linksBy=new Map,this.apart=Rn,this.bldIn=null,this.blds.clear()}fallback(e,t,n,r,i){return this.lastWorked=-1,y(e,ar(t,i,e,n),n,r)}isApart(e,n){return this.apart.size>0&&this.apart.has(t(e.id,n.id))}make(e,t){let n={id:e.id,num:Number(e.id),x:0,y:0,heading:0,length:0,k:1,line:void 0,pts:[],seg:[],ext:0,seen:0,mark:0,comp:null,cell:0,gone:!1,blds:null};return n.parent=n,this.fill(n,e,t),n}fill(e,t,n){e.x=t.x,e.y=t.y,e.heading=t.heading,e.length=t.length,e.k=n(t.y),e.line=t.line,e.seg=De(t,e.k),e.pts=Bt(t,e.k,e.seg),e.ext=Math.max(Gt(e.pts),Gt(e.seg))}reachOf(e){return Math.max(100*Math.max(1,e.k),2*e.ext+50*e.k)}place(e){let t=this.cell;for(let n of e)t=Math.max(t,this.reachOf(n));if(t>this.cell){this.cell=t,this.grid.clear();for(let e of this.recs.values())this.gridAdd(e)}else for(let t of e)this.gridAdd(t)}gridAdd(e){e.cell=Ir(Math.floor(e.x/this.cell),Math.floor(e.y/this.cell));let t=this.grid.get(e.cell);t?t.push(e):this.grid.set(e.cell,[e])}gridRemove(e){let t=this.grid.get(e.cell);if(!t)return;let n=t.indexOf(e);n>=0&&t.splice(n,1),t.length||this.grid.delete(e.cell)}reach(e,t){let n=Math.floor(e.x/this.cell),r=Math.floor(e.y/this.cell);for(let i=n-1;i<=n+1;i++)for(let n=r-1;n<=r+1;n++){let r=this.grid.get(Ir(i,n));if(r)for(let n of r)n!==e&&(e.num<n.num?Br(e,n):Br(n,e))&&!this.isApart(e,n)&&t(n.comp)}}diffLinks(e){if(e===this.linksIn)return[];this.linksIn=e;let t=e.map(([e,t])=>`${e}|${t}`),n=[];if(t.length!==this.linkKeys.length||t.some((e,t)=>e!==this.linkKeys[t])){let r=new Set(this.linkKeys),i=new Set(t);this.linkPairs.forEach((e,t)=>{i.has(this.linkKeys[t])||n.push(e[0],e[1])}),e.forEach((e,i)=>{r.has(t[i])||n.push(e[0],e[1])}),this.linksBy=new Map;for(let[t,n]of e)(this.linksBy.get(t)??this.linksBy.set(t,[]).get(t)).push(n),(this.linksBy.get(n)??this.linksBy.set(n,[]).get(n)).push(t)}return this.linkKeys=t,this.linkPairs=e.map(([e,t])=>[e,t]),n}syncBuildings(e,t,n,r,i){let a=[],o=(e,t)=>{if(e.members.delete(t),t.blds){let n=t.blds.filter(t=>t!==e);t.blds=n.length?n:null}};if(e!==this.bldIn){let n=new Map(e.map(e=>[e.id,e]));for(let[e,t]of this.blds){let r=n.get(e)?.corners;if(r&&(r===t.corners||zr(r,t.corners)))t.corners=r;else{for(let e of[...t.members])i(e.comp),o(t,e);this.blds.delete(e)}}for(let n of e)if(!this.blds.has(n.id)){let e={corners:n.corners,shape:Qn(n,t),members:new Set};this.blds.set(n.id,e),a.push(e)}this.bldIn=e}for(let e of r)if(e.blds)for(let t of e.blds)t.members.delete(e);for(let e of a)if(e.shape){for(let t of this.recs.values())$n(e.shape,t,t.pts)&&(e.members.add(t),(t.blds??=[]).push(e));for(let t of e.members)i(t.comp)}if(this.blds.size)for(let e of n)for(let t of this.blds.values()){if(!t.shape||a.includes(t))continue;let n=t.members.has(e),r=$n(t.shape,e,e.pts);if(n!==r){if(!r)o(t,e);else{t.members.add(e),(e.blds??=[]).push(t);for(let e of t.members)i(e.comp)}}}}};function Ir(e,t){return(e+Nr)*Pr+(t+Nr)}function Lr(e,t){return e.x!==t.x||e.y!==t.y||e.heading!==t.heading||e.length!==t.length||e.line!==t.line&&!Rr(e.line,t.line)}var Rr=(e,t)=>!!e&&!!t&&zr(e,t);function zr(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0}function Br(e,t){return xe(e,e.pts,e.seg,t,t.pts,t.seg,(e.k+t.k)/2)}function Vr(e,t,n,r,i=Rn,a=Ar){let o=y(t,ar(n,a,t,r),r,i);if(e.of.size!==o.of.size||e.members.size!==o.members.size)return`sizes ${e.of.size}/${e.members.size} against ${o.of.size}/${o.members.size}`;for(let[t,n]of o.of)if(e.of.get(t)!==n)return`station ${t} in ${e.of.get(t)} against ${n}`;for(let[t,n]of o.members)if(e.members.get(t)?.join()!==n.join())return`complex ${t}: ${e.members.get(t)?.join()} against ${n.join()}`;return null}var Hr=``,Ur={of:new Map,members:new Map},Wr=``,Gr={of:new Map,members:new Map},Kr=e=>ze().kind+e.map(e=>`${e.id}:${e.x}:${e.y}:${e.heading}:${e.length}:${e.line?Array.from(e.line).join(`;`):``}`).join(`|`),qr=``,Jr=Rn;function Yr(){let e=H.value?.save.apart??[],t=e.join(`|`);return t!==qr&&(qr=t,Jr=e.length?He(e):Rn),Jr}var Xr=[],Zr=[],Qr=class{b=new Fr;from=null;get(e,t,n,r){let i=e?.save.stations??[],a=ze().kind,o=e&&this.from&&this.b.ready(a)?Vn(this.from,e):null,s=o?this.b.patch(Array.from(o.stations,([e,[,t]])=>[e,t??null]),t,I,a,n,r):this.b.update(i,t,I,a,n,r);if(this.from=e,Ie===`check`){let e=Vr(s,i,t,I,n,r);e&&console.error(`T-1380 check: the ${t.length||r.length?`complexes`:`distance groups`} patched from changes differ from a whole build (${e})`)}return s}},$r=new Qr,ei=new Qr,ti=xn(()=>{let e=H.value,t=e?.save.stations??[],n=e?.save.links??Xr,r=e?.save.buildings??Zr,i=Yr();if(Ie===`0`){let e=ar(n,r,t,I),a=Kr(t)+`/`+e.join(`|`)+`/`+qr;return a!==Hr&&(Hr=a,Ur=y(t,e,I,i)),Ur}return $r.get(e,n,i,r)}),ni=xn(()=>{if(!(H.value?.save.links??[]).length&&!H.value?.save.buildings?.length)return ti.value;let e=H.value?.save.stations??[],t=Yr();if(Ie===`0`){let n=Kr(e)+`/`+qr;return n!==Wr&&(Wr=n,Gr=y(e,[],I,t)),Gr}return ei.get(H.value,Xr,t,Zr)}),ri=e=>h(ti.value,e),ii=e=>{let t=ti.peek().of.get(e);return t===void 0?e:`c${t}`},ai=dn(null);Lt(()=>{dt.value,ai.peek()!==null&&(ai.value=null)});function oi(e){dt.value={kind:`station`,station:e},ai.value=e}function si(e){return ai.value!==e}function ci(e,t){let n=ui.map,r=n?._camera?.transform??n?.transform;return typeof r?.isLocationOccluded==`function`?r.isLocationOccluded({lng:e,lat:t}):Qt(ui.overlay?.cam,e,t)}var li=dn(0),ui={map:null,overlay:null,tools:null,edgeEditor:null,nodeDrag:null};function di(e,t){let n=fi(e);if(n===null)return 0;let r=H.value?.lineStats[e];return r?.rows?(n===0?x(e):g(e)?.counts)?.[Ht(r.hours??l,r.periods,nn(r))]??0:Re(e,n)?.[t]??0}function fi(e){let t=H.value,n=t?.lineStats[e],r=t?fn(t).get(e):void 0;return n&&r?Je(p(r.stops),Math.floor(nn(n)/86400)):null}var pi=new Set,mi=xn(()=>{let e=H.value,t=new Set;if(e)for(let n in e.lineStats){let r=e.lineStats[n],i=Ht(r.hours??l,3,nn(r)),a=di(n,i);(r.status!==`running`||!(a>0)||r.autoS?.[i]===0&&fi(n)===0)&&t.add(n)}return(pi.size!==t.size||![...t].every(e=>pi.has(e)))&&(pi=t),pi}),hi=e=>mi.value.has(e),gi=``;Lt(()=>{gi=z(`lineRunning.idle`)});var _i=`M14.2 8c0-.6-.6-1-1.4-1H9.7L6.6 2.3H5.2L6.8 7H3.7L2.5 5.5h-1l.8 2.5-.8 2.5h1l1.2-1.5h3.1L5.2 13.7h1.4L9.7 9h3.1c.8 0 1.4-.4 1.4-1z`,vi={"":12,sm:12,lg:18},yi={"":20,sm:16,lg:30},bi={"":5,sm:4,lg:7},xi=240,Si=dn(0),Ci=null,wi=``,Ti=new Map,Ei=new Map,Di=new Set;function Oi(){wi=``,Ti.clear(),Ei.clear(),Si.value++}function ki(){matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener(`change`,()=>{Oi(),ki()},{once:!0})}function Ai(e){let t=e.fontfaces;if(!t)return Oi();let n=[];for(let e of t)for(let t of(e.unicodeRange||`U+0-10FFFF`).split(`,`)){let e=/U\+([0-9A-F?]+)(?:-([0-9A-F]+))?/i.exec(t.trim());if(!e)continue;let r=parseInt(e[1].replace(/\?/g,`0`),16),i=e[2]?parseInt(e[2],16):parseInt(e[1].replace(/\?/g,`F`),16);n.push([r,i])}let r=e=>{for(let t of e){let e=t.codePointAt(0);if(n.some(([t,n])=>e>=t&&e<=n))return!0}return!1},i=!1;for(let e of Ti.keys())r(e.split(`|`).slice(3).join(`|`))&&(Ti.delete(e),i=!0);i&&(Ei.clear(),Mi())}var ji=!1;function Mi(){ji||(ji=!0,setTimeout(()=>{ji=!1,Si.value++},50))}typeof document<`u`&&(document.addEventListener(`tw-fontchange`,Oi),document.fonts?.addEventListener?.(`loadingdone`,Ai),typeof matchMedia<`u`&&ki());function Ni(e,t,n=1){if(typeof document>`u`||!e||(Ci??=document.createElement(`canvas`).getContext(`2d`),!Ci))return null;wi||=getComputedStyle(document.body).fontFamily;let r=devicePixelRatio*n,i=`${wi}|${t}|${r}|${e}`,a=Ti.get(i);if(a!==void 0)return a;let o=`700 ${xi}px ${wi}`;Ci.font=o,Ci.textBaseline=`alphabetic`;let s=Ci.measureText(e),c=vi[t]/xi,l=yi[t],u=Ci.measureText(`I`),d=(u.actualBoundingBoxRight+u.actualBoundingBoxLeft)*c,f=Math.max(l,s.width*c+2*bi[t]),p=l/2+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2*c,m=r>0?Math.round(p*r)/r:p,h={w:f,h:l,x:f/2-(s.actualBoundingBoxRight-s.actualBoundingBoxLeft)/2*c,y:m,top:m-p,iw:(s.actualBoundingBoxRight+s.actualBoundingBoxLeft)*c,ih:(s.actualBoundingBoxAscent+s.actualBoundingBoxDescent)/2*c,stem:d},g=[h.w,h.x,h.y,h.top].every(Number.isFinite)&&s.width>0;if(document.fonts&&!document.fonts.check(o,e)){let t=`${o}|${e}`;Di.has(t)||(Di.add(t),document.fonts.load(o,e).then(()=>{for(let t of Ti.keys())t.endsWith(`|${e}`)&&Ti.delete(t);Mi()},()=>void 0))}return Ti.set(i,g?h:null),g?h:null}function Pi(e,t){if(typeof document>`u`||!e||(Ci??=document.createElement(`canvas`).getContext(`2d`),!Ci))return null;wi||=getComputedStyle(document.body).fontFamily;let n=/^[ -~À-ɏ]+$/.test(e),r=`${wi}|${t}|${n?`H`:e}`,i=Ei.get(r);if(i!==void 0)return i;Ci.font=`700 ${xi}px ${wi}`,Ci.textBaseline=`alphabetic`;let a=t/xi,o=Ci.measureText(n?`H`:e),s=o.actualBoundingBoxAscent*a,c=n?0:o.actualBoundingBoxDescent*a,l=Number.isFinite(s+c)?{up:s,down:c}:null;return Ei.set(r,l),l}function Fi(e,t,n=1){if(typeof document>`u`||!e)return null;wi||=getComputedStyle(document.body).fontFamily;let r=Ti.get(`${wi}|${t}|${devicePixelRatio*n}|${e}`);if(r!==void 0)return r;if(Ii.set(`${t}|${n}|${e}`,[e,t,n]),!Li){Li=!0;let e=t=>{let n=performance.now()+8,r=0;for(let[e,[i,a,o]]of Ii){if(r++&&(t&&!t.didTimeout?t.timeRemaining()<1:performance.now()>n))break;Ii.delete(e),Ni(i,a,o)}Ii.size?Ri(e):(Li=!1,Mi())};Ri(e)}return null}var Ii=new Map,Li=!1,Ri=e=>typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:500}):setTimeout(e,16),zi=.18,Bi=.94,Vi=1.14,Hi=2.4,Ui=1.5;function Wi(e,t){let{h:n,top:r}=e;if(t===`square`){let t=Bi*n,i=Math.max(t,e.w-(n-t));return{w:i,h:n,x:e.x+(i-e.w)/2,y:e.y,rect:{y:r+(n-t)/2,w:i,h:t,r:t*zi}}}if(t===`diamond`){let t=Vi*n,i=.06*n,a=Math.max(t,e.iw+2*(e.ih+.12*n)),o=r+n/2,s=t/2-i,c=[i,t/2,a-t/2,a-i].map(e=>e.toFixed(2)),l=(o-s).toFixed(2),u=(o+s).toFixed(2),d=o.toFixed(2);return{w:a,h:n,x:e.x+(a-e.w)/2,y:e.y,path:{d:`M${c[0]} ${d}L${c[1]} ${l}L${c[2]} ${l}L${c[3]} ${d}L${c[2]} ${u}L${c[1]} ${u}Z`,stroke:2*i}}}if(t===`outline`){let t=Math.max(e.stem,Hi);return{w:e.w,h:n,x:e.x,y:e.y,rect:{x:t/2,y:r+t/2,w:e.w-t,h:n-t,r:(n-t)/2,ring:t}}}let i=t===`pill`?Math.max(e.w,Ui*n):e.w;return{w:i,h:n,x:e.x+(i-e.w)/2,y:e.y,rect:{y:r,w:i,h:n,r:n/2}}}var Gi=`http://www.w3.org/2000/svg`;function Ki(e,t,n=`circle`){let r=Ni(e,t);if(!r){let t=document.createElement(`span`);return t.textContent=e,t}let i=Wi(r,n),a=document.createElementNS(Gi,`svg`);a.style.width=i.w+`px`,a.style.height=i.h+`px`;let o;if(i.path)o=document.createElementNS(Gi,`path`),o.setAttribute(`d`,i.path.d),o.setAttribute(`stroke-width`,String(i.path.stroke));else{o=document.createElementNS(Gi,`rect`);let e=i.rect;e.ring!==void 0&&(o.setAttribute(`class`,`ring`),o.setAttribute(`x`,String(e.x)),o.setAttribute(`stroke-width`,String(e.ring)));for(let[t,n]of[[`y`,e.y],[`width`,e.w],[`height`,e.h],[`rx`,e.r]])o.setAttribute(t,String(n))}let s=document.createElementNS(Gi,`text`);return s.setAttribute(`x`,String(i.x)),s.setAttribute(`y`,String(i.y)),s.textContent=e,a.append(o,s),a}var qi=[`ferry`,`tram`,`train`,`hsr`,`bus`],Ji={ferry:`#0e8c96`,tram:`#72c2f2`,train:`#1e3ce6`,hsr:`#1d2a8c`,bus:`#9145d2`};function Yi(e){switch(e){case`ferry`:return z(`transitModes.ferry`);case`tram`:return z(`transitModes.tram`);case`train`:return z(`transitModes.train`);case`hsr`:return z(`transitModes.hsr`);case`bus`:return z(`transitModes.bus`)}}var Xi=()=>Se.value.transitModes;function Zi(e){switch(Ye(e)){case`ferry`:return`ferry`;case`bus`:return`bus`;case`tram`:return`tram`;case`fast`:return`hsr`;case`rail`:return`train`;default:return null}}var Qi=new WeakMap;function $i(e){let t=H.value;if(!t)return null;let n=`${t.version}|${et.value}`,r=Qi.get(e.lines);if(r?.at===n)return r;let i=En(t),a=fn(t),o=e.purposes?.get(`longer`)?.lines,s=new Map,c=new Map,l=(e,t,n,r)=>{let i=e.get(t);i||e.set(t,i=[0,0,0,0,0]),i[n]+=r};for(let[t,n]of e.lines){let e=Zi(t);if(!e)continue;let r=qi.indexOf(e),u=n.stops?.length===n.boardings.length?n.stops:a.get(t)?.stops;if(!u||u.length!==n.boardings.length)continue;let d=o?.get(t)?.boardings;for(let e=0;e<u.length;e++){let t=i.get(u[e]),a=t?D(t):null;if(!a)continue;let o=d?.[e]??0;l(s,a,r,Math.max(0,n.boardings[e]-o)),o>0&&l(c,a,r,o)}}let u={at:n,within:s,between:c};return Qi.set(e.lines,u),u}var ea=e=>{let t=e?e.reduce((e,t)=>e+t,0):0;return!e||!(t>0)?null:Object.fromEntries(qi.map((n,r)=>[n,e[r]/t]))};function ta(e,t,n=!1){if(!Xi()||!e||!t)return null;let r=$i(e);return r?ea((n?r.between:r.within).get(t)):null}function na(e){let t=[0,0,0,0,0];for(let{shares:n,rail:r}of e)n&&r>0&&qi.forEach((e,i)=>t[i]+=n[e]*r);return ea(t)}function ra(e){let t=H.value;if(!Xi()||!t)return null;let n=En(t),r=[0,0,0,0,0];for(let t of e){let e=[0,0,0,0,0];for(let r of t.legs){let t=r.kind===`ride`?Zi(r.line):null;if(!t)continue;let i=0;for(let e=1;e<r.stations.length;e++){let t=n.get(r.stations[e-1]),a=n.get(r.stations[e]);t&&a&&(i+=Pe(t.lng,t.lat,a.lng,a.lat))}e[qi.indexOf(t)]+=i}let i=e.reduce((e,t)=>e+t,0);i>0&&e.forEach((e,n)=>r[n]+=t.share*e/i)}return ea(r)}function ia(e,t){return Xi()?na([...e].map(e=>{let n=t.get(e);return{shares:ta(n,e),rail:n?.railTripsPerDay??0}})):null}function aa(e,t){return qi.filter(e=>t[e]>0).map(n=>({mode:n,name:Yi(n),n:e*t[n],colour:Ji[n]}))}var oa=new Set([`button`,`submit`,`reset`,`image`]),sa=new Set([`checkbox`,`radio`,`range`,`color`,`file`]),ca=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Home`,`End`,`PageUp`,`PageDown`,`Enter`,` `]);function la(e){return e instanceof HTMLTextAreaElement?!0:e instanceof HTMLInputElement?!oa.has(e.type)&&!sa.has(e.type)&&e.type!==`hidden`:e instanceof HTMLElement&&e.isContentEditable}function ua(e){return e.isComposing||e.keyCode===229}function da(e){let t=e.target;if(la(t))return!0;let n=t instanceof HTMLSelectElement;return!n&&!(t instanceof HTMLInputElement&&sa.has(t.type))?!1:ca.has(e.key)?!0:n&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^\p{L}$/u.test(e.key)}function fa(e,t){let n=n=>{!t()||n.target instanceof Node&&e.contains(n.target)||(n.stopImmediatePropagation(),n.preventDefault())};return window.addEventListener(`keydown`,n,!0),window.addEventListener(`keyup`,n,!0),()=>{window.removeEventListener(`keydown`,n,!0),window.removeEventListener(`keyup`,n,!0)}}function pa(){window.addEventListener(`keydown`,e=>{e.key===`CapsLock`&&!e.repeat&&(de.value=!de.peek())},!0)}function ma(){let e=!1;window.addEventListener(`pointerdown`,()=>{e=!0},!0),window.addEventListener(`keydown`,()=>{e=!1},!0),window.addEventListener(`change`,t=>{e&&t.target instanceof HTMLSelectElement&&t.target.blur()})}var ha=0;Array.isArray;function K(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ha,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),Mt.vnode&&Mt.vnode(l),l}var ga=`M1.75 1.5v1.2M6.75 1.5v1.2M1.75 4.2v1.3a2.5 2.5 0 005 0V4.2`,_a=`M3.58 13.5Q3.22 13.5 3 13.33Q2.77 13.16 2.73 12.88Q2.68 12.6 2.84 12.25L6.86 3.32Q7.06 2.88 7.34 2.69Q7.63 2.5 7.99 2.5Q8.34 2.5 8.63 2.69Q8.91 2.88 9.11 3.32L13.15 12.25Q13.32 12.6 13.27 12.89Q13.23 13.18 13.01 13.34Q12.8 13.5 12.45 13.5Q12.02 13.5 11.78 13.29Q11.55 13.09 11.36 12.66L10.37 10.36L11.2 10.89H4.76L5.58 10.36L4.61 12.66Q4.41 13.1 4.19 13.3Q3.98 13.5 3.58 13.5ZM7.96 4.74 5.83 9.82 5.43 9.33H10.53L10.14 9.82L7.99 4.74Z`,va={auto:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,stroke:`none`,d:_a})}),minus:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4 8h8`})}),plus:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4 8h8M8 4v8`})}),pencil:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M10.5 3l2.5 2.5L6 12.5H3.5V10z`})}),brush:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M13.5 2.5L7.6 8.4M7.6 8.4c-1.7-.5-3.4.7-3.4 2.6 0 1.1-.6 1.8-1.7 2.2 2.6 1 6 .3 6.3-2.6z`})}),rings:()=>K(`svg`,{class:`rings-icon`,viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`1.2`}),K(`circle`,{cx:`8`,cy:`8`,r:`3.8`}),K(`circle`,{cx:`8`,cy:`8`,r:`6.3`})]}),check:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M3.5 8.5l3 3 6-7`})}),cycle:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M12.8 6.5A5 5 0 004 5M3.2 9.5A5 5 0 0012 11M4 2v3h3M12 14v-3H9`})}),locate:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`3.5`}),K(`path`,{d:`M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3`})]}),follow:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`3.5`}),K(`circle`,{class:`solid`,cx:`8`,cy:`8`,r:`1.4`}),K(`path`,{d:`M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3`})]}),pause:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`stroke2`,d:`M5.5 3.5v9M10.5 3.5v9`})}),play1:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M5 3.5l7 4.5-7 4.5z`})}),slower:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M13.5 4L8 8l5.5 4zM8 4L2.5 8 8 12z`})}),play2:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M2.5 4l5.5 4-5.5 4zM8 4l5.5 4L8 12z`})}),play3:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M1.5 5l4 3-4 3zM6 5l4 3-4 3zM10.5 5l4 3-4 3z`})}),track:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 10.5l8-8M5.5 13.5l8-8M3 9l4 4M6 6l4 4M9 3l4 4`})}),station:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.5 8h3.5M11 8h3.5`}),K(`circle`,{cx:`8`,cy:`8`,r:`3`})]}),interchange:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4.5 1.5h3v7h7v3h-7v3h-3v-3h-3v-3h3z`})}),trackDisplay:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M2.5 10.5l8-8M5.5 13.5l8-8M3 9l4 4M6 6l4 4M9 3l4 4`}),K(`path`,{class:`yline`,d:`M8 15l7-7`})]}),stationDisplay:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M4.5 1.5h3v7h7v3h-7v3h-3v-3h-3v-3h3z`}),K(`circle`,{class:`udot`,cx:`6`,cy:`10`,r:`4.6`})]}),bubble:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`circle`,{class:`bubble`,cx:`8`,cy:`8`,r:`5.5`})}),keepPlacing:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M2 12.5l4-6 3 3 5-6.5`}),K(`circle`,{class:`solid`,cx:`6`,cy:`6.5`,r:`1.4`}),K(`circle`,{class:`solid`,cx:`9`,cy:`9.5`,r:`1.4`}),K(`circle`,{class:`solid`,cx:`14`,cy:`3`,r:`1.4`})]}),snapReal:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:ga}),K(`path`,{d:`M1.5 14.5c5 0 10-4 13-12`})]}),snapRoads:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:ga}),K(`path`,{d:`M1.4 12.2L2.4 12.1L3.4 11.9L4.3 11.6L5.3 11.2L6.3 10.6L7.2 9.8L8.2 8.8L9.1 7.8L10 6.5L10.8 5.1L11.6 3.5L12.4 1.7M7.5 15.2L8.9 14.3L10.3 13.2L11.5 12L12.7 10.6L13.8 9L14.9 7.3`}),K(`path`,{d:`M1.5 14.5c5 0 10-4 13-12`,"stroke-width":`1`,"stroke-dasharray":`1.6 1.4`})]}),snapStreets:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:ga}),K(`path`,{d:`M1.5 12L12 1.5M4.5 15L15 4.5`}),K(`path`,{d:`M3 13.5L13.5 3`,"stroke-width":`1`,"stroke-dasharray":`1.6 1.4`})]}),snapBeside:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:ga}),K(`path`,{d:`M1.4 12.9L2.5 12.8L3.6 12.6L4.6 12.3L5.7 11.8L6.7 11.1L7.7 10.3L8.7 9.3L9.6 8.2L10.6 6.9L11.4 5.4L12.2 3.8L13 1.9`}),K(`path`,{d:`M6.5 14.9L7.9 14.2L9.2 13.2L10.4 12.1L11.6 10.8L12.7 9.4L13.8 7.8L14.7 6L15.2 5.1`,"stroke-dasharray":`2 1.6`})]}),terrain:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 13.5L6 6l2.4 3.4L10.6 6.5l3.9 7z`})}),autoLevel:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.5 13.5h3M4.5 13.5l3-6h7M12 5l2.5 2.5L12 10`}),K(`path`,{d:`M7.5 10.5v3M11 10.5v3`})]}),autoRamp:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.5 12.5h2.5l3-6h2l3 6h2.5`}),K(`circle`,{class:`solid`,cx:`8`,cy:`12.5`,r:`1.6`})]}),tracks1:()=>K(`svg`,{class:`tracks`,viewBox:`0 0 20 20`,children:K(`path`,{d:`M10 3v14`})}),tracks2:()=>K(`svg`,{class:`tracks`,viewBox:`0 0 20 20`,children:K(`path`,{d:`M6 3v14M14 3v14`})}),tracks4:()=>K(`svg`,{class:`tracks`,viewBox:`0 0 20 20`,children:K(`path`,{d:`M4 3v14M8 3v14M12 3v14M16 3v14`})}),undo:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M5.5 4L2.5 7l3 3M3 7h6.5a3.5 3.5 0 010 7H7`})}),anchor:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`3.2`,r:`1.6`}),K(`path`,{d:`M8 4.8v9.7M5.2 7.2h5.6M2.7 9.6c.4 2.9 2.6 4.9 5.3 4.9s4.9-2 5.3-4.9`})]}),redo:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M10.5 4l3 3-3 3M13 7H6.5a3.5 3.5 0 000 7H9`})}),cross:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4.5 4.5l7 7M11.5 4.5l-7 7`})}),eye:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.5 8c1.6-2.9 3.8-4.4 6.5-4.4s4.9 1.5 6.5 4.4c-1.6 2.9-3.8 4.4-6.5 4.4S3.1 10.9 1.5 8z`}),K(`circle`,{cx:`8`,cy:`8`,r:`2`})]}),question:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M5.3 5.6a2.7 2.7 0 1 1 3.8 2.5c-.7.3-1.1.9-1.1 1.6v.8`}),K(`circle`,{class:`solid`,cx:`8`,cy:`13`,r:`.7`})]}),help:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`6.2`}),K(`path`,{d:`M6.2 6.3a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.6`}),K(`circle`,{class:`solid`,cx:`8`,cy:`11.6`,r:`.5`})]}),discord:()=>K(`svg`,{viewBox:`0 0 24 24`,children:K(`path`,{class:`solid`,style:`stroke:none`,d:`M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z`})}),kofi:()=>K(`svg`,{viewBox:`0 0 24 24`,children:[K(`path`,{class:`solid`,style:`stroke:none`,d:`M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z`}),K(`path`,{style:`fill:#ff5e5b;stroke:none`,d:`M12.819 12.459c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311z`})]}),uturn:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M5 13.5V7a3.25 3.25 0 0 1 6.5 0v4.5M8.8 9.2l2.7 2.8 2.7-2.8`})}),boardBoth:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`circle`,{cx:`8`,cy:`8`,r:`5.5`})}),boardOnly:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`11`,y:`2.5`,width:`3.5`,height:`11`,rx:`1`}),K(`path`,{d:`M1.5 8H9M6.5 5.5L9 8l-2.5 2.5`})]}),alightOnly:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`11`,y:`2.5`,width:`3.5`,height:`11`,rx:`1`}),K(`path`,{d:`M9 8H1.5M4 5.5L1.5 8 4 10.5`})]}),allStops:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M8 1.5v13M5 3.5h6M5 6.5h6M5 9.5h6M5 12.5h6`})}),related:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M6 1.5v13M10 1.5v8c0 1.8 1 3 3 5`}),K(`rect`,{x:`3.5`,y:`4.5`,width:`9`,height:`3.5`,rx:`1.75`})]}),rename:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 4.5h6M1.5 8h6M1.5 11.5h6M12 2.5v11M10.5 2.5h3M10.5 13.5h3`})}),arrowUp:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M8 14V2.5M3.5 7 8 2.5 12.5 7`})}),doubleUp:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 3h13M1.5 6h13M8 9v6M5 12h6`})}),addPoint:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.5 13.5l4.5-3M10 10.5l4.5 3M12 1.5v5M9.5 4h5`}),K(`rect`,{x:`6`,y:`8.5`,width:`4`,height:`4`})]}),bus:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`3`,y:`2.5`,width:`10`,height:`9`,rx:`2`}),K(`path`,{d:`M3 7h10M5.5 11.5v2M10.5 11.5v2`}),K(`circle`,{class:`solid`,cx:`5.5`,cy:`9.3`,r:`.7`}),K(`circle`,{class:`solid`,cx:`10.5`,cy:`9.3`,r:`.7`})]}),brt:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 1.5v13M13.5 1.5v13M8 2v2M8 7v2M8 12v2`})}),tram:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`3.5`,y:`4`,width:`9`,height:`7.5`,rx:`1.8`}),K(`path`,{d:`M3.5 8h9M5.5 4V1.5h5V4M5 13.8l1.2-2.3M11 13.8l-1.2-2.3`}),K(`circle`,{class:`solid`,cx:`5.8`,cy:`9.8`,r:`.7`}),K(`circle`,{class:`solid`,cx:`10.2`,cy:`9.8`,r:`.7`})]}),ferry:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M2.5 8.5h11l-1.8 3H4.3zM5 8.5V6h5.5l1 2.5M7 6V4`}),K(`path`,{d:`M1.5 13.8c1.1-.7 2.1-.7 3.2 0s2.1.7 3.3 0 2.1-.7 3.2 0 2.1.7 3.3 0`})]}),waves:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 4.8c1.1-.7 2.1-.7 3.2 0s2.1.7 3.3 0 2.1-.7 3.2 0 2.1.7 3.3 0M1.5 8.5c1.1-.7 2.1-.7 3.2 0s2.1.7 3.3 0 2.1-.7 3.2 0 2.1.7 3.3 0M1.5 12.2c1.1-.7 2.1-.7 3.2 0s2.1.7 3.3 0 2.1-.7 3.2 0 2.1.7 3.3 0`})}),bin:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 4.5h11M6.5 4.5V2.5h3v2M4 4.5l.8 9h6.4l.8-9M6.8 7v4M9.2 7v4`})}),marquee:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 5.5v-3h3M10.5 2.5h3v3M13.5 10.5v3h-3M5.5 13.5h-3v-3M7 7l5 2-2 .8L9 12z`})}),switchOff:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),K(`path`,{d:`M4.1 11.9l7.8-7.8`})]}),switchOn:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`5.5`}),K(`path`,{d:`M5.3 8.3l1.8 1.8 3.6-3.9`})]}),wrench:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M13.2 4.6a3.3 3.3 0 01-4.4 3.6L3.9 13.1a1.3 1.3 0 01-1.9-1.9l4.9-4.9a3.3 3.3 0 013.6-4.4L8.6 4l.5 2.4 2.4.5z`})}),route:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M2.5 12.5l4-6 4 3 3-6.5`}),K(`circle`,{class:`solid`,cx:`2.5`,cy:`12.5`,r:`1.5`}),K(`circle`,{class:`solid`,cx:`6.5`,cy:`6.5`,r:`1.5`}),K(`circle`,{class:`solid`,cx:`10.5`,cy:`9.5`,r:`1.5`}),K(`circle`,{class:`solid`,cx:`13.5`,cy:`3`,r:`1.5`})]}),building:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 5.5h13l-2-3h-9zM4 5.5v5M12 5.5v5M1.5 10.5h13M1.5 13.5h13`})}),money:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`1.5`,y:`3.5`,width:`10`,height:`6.5`}),K(`circle`,{cx:`6.5`,cy:`6.75`,r:`1.4`}),K(`circle`,{class:`bg`,cx:`11.5`,cy:`11.5`,r:`3`}),K(`circle`,{cx:`11.5`,cy:`11.5`,r:`1.2`})]}),save:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 2.5h9l2 2v9h-11zM5 2.5v3.5h5v-3.5M4.5 13.5v-4.5h7v4.5`})}),copy:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`5.5`,y:`5.5`,width:`8`,height:`8`,rx:`1`}),K(`path`,{d:`M10.5 3.5v-1h-8v8h1`})]}),marey:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 2.5h13M1.5 13.5h13M2 13.5l4-11M7.5 2.5l4 11M10 13.5l4-11`})}),timetable:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`2.5`,y:`2.5`,width:`11`,height:`11`,rx:`1`}),K(`path`,{d:`M2.5 5.5h11M5.5 5.5v8M7.5 8h4M7.5 10.5h3`})]}),calendar:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`2.5`,y:`3.5`,width:`11`,height:`11.5`,rx:`1`}),K(`path`,{d:`M2.5 6.5h11M5.5 2v3M10.5 2v3`})]}),goOut:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.5 8h10M9 4.5L12.5 8 9 11.5`})}),chevron:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M6 3.5L10.5 8 6 12.5`})}),leaveGroup:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`1.5`,y:`2.5`,width:`8`,height:`11`,rx:`1`}),K(`path`,{d:`M6.5 8h8M12 5.5L14.5 8 12 10.5`})]}),goBack:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M13.5 8h-10M7 4.5L3.5 8 7 11.5`})}),pin:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M8 14.5s4.5-4.2 4.5-7.6a4.5 4.5 0 00-9 0c0 3.4 4.5 7.6 4.5 7.6z`}),K(`circle`,{cx:`8`,cy:`6.8`,r:`1.6`})]}),globe:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`6`}),K(`path`,{d:`M2 8h12M8 2c-2.2 2-2.2 10 0 12M8 2c2.2 2 2.2 10 0 12`})]}),walk:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`9.5`,cy:`2.8`,r:`1.3`}),K(`path`,{d:`M9.5 5.2l-1.8 3 2.3 2.3v3.7M7.7 8.2L5.3 9.4M9.6 6.4l2.4 1.8M7.7 8.2L6.2 14`})]}),ride:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M1.8 11.2V8.4l1.6-3.4h9.2l1.6 3.4v2.8zM1.8 8.4h12.4`}),K(`circle`,{cx:`4.8`,cy:`11.4`,r:`1.3`,class:`bg`}),K(`circle`,{cx:`11.2`,cy:`11.4`,r:`1.3`,class:`bg`})]}),train:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{x:`3`,y:`2.5`,width:`10`,height:`8.5`,rx:`2`}),K(`path`,{d:`M3 6.8h10M5.8 11l-1.9 2.9M10.2 11l1.9 2.9`}),K(`circle`,{class:`solid`,cx:`5.6`,cy:`9`,r:`.7`}),K(`circle`,{class:`solid`,cx:`10.4`,cy:`9`,r:`.7`})]}),highSpeed:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 11.5h9.6c2 0 3.4-.7 3.4-1.7 0-1.4-3-3.9-6.8-4.3H1.5zM9 5.8l1.6 2.6h2.8M1.5 13.8h13`})}),plane:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:_i})}),alert:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`8`,r:`6.2`}),K(`path`,{d:`M8 4.6v3.2`}),K(`circle`,{class:`solid`,stroke:`none`,cx:`8`,cy:`11.1`,r:`1.4`})]}),cities:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 14h13M3 14V7h3.5v7M6.5 14V2.5h3.5V14M10 14V8h3v6`})}),home:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2 7.5L8 2l6 5.5M3.8 6v7.8h3V9.8h2.4v4h3V6`})}),homeOn:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M8 2L2 7.5h1.8v6.3h3V9.8h2.4v4h3V7.5H14z`})}),star:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{class:`solid`,d:`M8 1.5l1.9 4.1 4.5.5-3.4 3 1 4.4L8 11.3l-4 2.2 1-4.4-3.4-3 4.5-.5z`})}),cloud:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4.6 12.5h7a2.6 2.6 0 00.3-5.2 3.9 3.9 0 00-7.5-.9 2.9 2.9 0 00.2 6.1z`})}),cloudOff:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4.6 12.5h7a2.6 2.6 0 00.3-5.2 3.9 3.9 0 00-7.5-.9 2.9 2.9 0 00.2 6.1zM2.5 2.5l11 11`})}),download:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M8 2.5v7.5M4.8 7l3.2 3.2L11.2 7M2.5 11v2.5h11V11`})}),history:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M2.9 9.2a5.2 5.2 0 1 0 .9-4.6M3 2.5v2.6h2.6M8 5.2V8.3l2.1 1.4`})}),person:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`8`,cy:`5.2`,r:`2.9`}),K(`path`,{d:`M2.4 14.2c.6-3 2.9-4.6 5.6-4.6s5 1.6 5.6 4.6`})]}),medal:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M4.5 1.5h7L9.3 6.6M4.5 1.5l2.2 5.1`}),K(`circle`,{cx:`8`,cy:`10.3`,r:`3.9`}),K(`circle`,{class:`solid`,cx:`8`,cy:`10.3`,r:`1.4`})]}),trophy:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4.5 2.5h7v3.5a3.5 3.5 0 01-7 0zM4.5 3.8H2.5c0 2 .8 3.2 2.3 3.4M11.5 3.8h2c0 2-.8 3.2-2.3 3.4M8 9.5v2.5M5.5 13.5h5`})}),people:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`circle`,{cx:`5.8`,cy:`5.4`,r:`2.4`}),K(`path`,{d:`M1.5 13.5c.4-2.7 2.1-4.2 4.3-4.2s3.9 1.5 4.3 4.2M10.4 3.2a2.4 2.4 0 010 4.4M11.9 9.6c1.4.6 2.3 1.9 2.6 3.9`})]}),share:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M8 10V2.5M4.8 5.5L8 2.3l3.2 3.2M3 8.5v5h10v-5`})}),link:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M6.4 9.6l3.2-3.2M7.2 4.8l1.3-1.3a2.6 2.6 0 013.7 3.7l-1.3 1.3M8.8 11.2l-1.3 1.3a2.6 2.6 0 01-3.7-3.7l1.3-1.3`})}),heart:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M8 13.8S2 10.3 2 6.1A3.1 3.1 0 018 5a3.1 3.1 0 016 1.1c0 4.2-6 7.7-6 7.7z`})}),bookmark:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M4 2.5h8v11L8 10.5l-4 3z`})}),flag:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M3.5 14.5v-12M3.5 2.5h9l-2 3 2 3h-9`})}),foldMap:()=>K(`svg`,{viewBox:`0 0 16 16`,children:K(`path`,{d:`M1.5 4l4-1.5 5 2 4-1.5v9.5l-4 1.5-5-2-4 1.5zM5.5 2.5V12M10.5 4.5V14`})}),bug:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M6.2 4.8a1.8 1.8 0 013.6 0`}),K(`rect`,{x:`4.8`,y:`4.8`,width:`6.4`,height:`9.2`,rx:`3.2`}),K(`path`,{d:`M8 7.6V14M4.8 8.6H2.4M4.8 11.6l-2.2 1.5M11.2 8.6h2.4M11.2 11.6l2.2 1.5M5.3 6.3L3.4 4.6M10.7 6.3l1.9-1.7`})]}),computer:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`rect`,{class:`screen`,x:`1.5`,y:`2.5`,width:`13`,height:`8.5`,rx:`1`}),K(`path`,{d:`M8 11v2.5M5 13.8h6`})]}),gear:()=>K(`svg`,{viewBox:`0 0 16 16`,children:[K(`path`,{d:`M6.83 3.14L7.09 1.26L8.91 1.26L9.17 3.14L10.61 3.74L12.13 2.59L13.41 3.87L12.26 5.39L12.86 6.83L14.74 7.09L14.74 8.91L12.86 9.17L12.26 10.61L13.41 12.13L12.13 13.41L10.61 12.26L9.17 12.86L8.91 14.74L7.09 14.74L6.83 12.86L5.39 12.26L3.87 13.41L2.59 12.13L3.74 10.61L3.14 9.17L1.26 8.91L1.26 7.09L3.14 6.83L3.74 5.39L2.59 3.87L3.87 2.59L5.39 3.74z`}),K(`circle`,{cx:`8`,cy:`8`,r:`2.2`})]})};function ya({line:e,size:t=``,plain:n,pick:r,gone:i,tip:a,rim:o}){let s=n?void 0:t=>{t.stopPropagation(),r?r(e):dt.value={kind:`line`,line:e.id}};Si.value;let c=Ta(),l=k(e.id),u=Fi(e.letter,t,c.value),d=u&&Wi(u,l),f=hi(e.id);return K(`span`,{ref:c.ref,class:`chip `+t+(n?``:` link`)+(l===`square`?` square`:``)+(l===`outline`?` ring`:``)+(f?` idle`:``)+(o?` rimmed`:``),style:{"--c":e.colour,"--ct":on(e.colour),visibility:i?`hidden`:void 0},"data-tip":n?void 0:(a??e.name)+(f?`
`+gi:``),onClick:s,children:d?K(`svg`,{style:{width:d.w+`px`,height:d.h+`px`},children:[o&&K(wa,{b:d}),K(Ca,{b:d}),K(`text`,{x:d.x,y:d.y,children:e.letter})]}):K(`span`,{children:e.letter})})}function ba({shape:e}){Si.value;let t=Wi({w:12,h:12,x:0,y:0,top:0,iw:0,ih:0,stem:Ni(`I`,``)?.stem??2},e);return K(`svg`,{class:`shape-icon`,style:{width:t.w+`px`,height:t.h+`px`},"aria-hidden":`true`,children:K(Ca,{b:t})})}var xa={circle:`widgets.circle`,square:`widgets.square`,diamond:`widgets.diamond`,outline:`widgets.outline`};function Sa({value:e,onChange:t,colour:n,tips:r}){return K(`div`,{class:`group shapes`,role:`radiogroup`,style:n?{"--c":n}:void 0,children:b.map(n=>K(`button`,{class:`btn`+(n===e?` on`:``),role:`radio`,"aria-checked":n===e,"aria-label":z(xa[n]),"data-tip":r?.(n),onClick:()=>t(n),children:K(ba,{shape:n})}))})}var Ca=({b:e})=>e.path?K(`path`,{d:e.path.d,"stroke-width":e.path.stroke}):e.rect.ring===void 0?K(`rect`,{y:e.rect.y,width:e.rect.w,height:e.rect.h,rx:e.rect.r}):K(`rect`,{class:`ring`,x:e.rect.x,y:e.rect.y,width:e.rect.w,height:e.rect.h,rx:e.rect.r,"stroke-width":e.rect.ring}),wa=({b:e})=>e.path?K(`path`,{class:`bullet-rim`,d:e.path.d,"stroke-width":e.path.stroke+2}):e.rect.ring===void 0?K(`rect`,{class:`bullet-rim`,y:e.rect.y,width:e.rect.w,height:e.rect.h,rx:e.rect.r,"stroke-width":2}):K(`rect`,{class:`bullet-rim`,x:e.rect.x,y:e.rect.y,width:e.rect.w,height:e.rect.h,rx:e.rect.r,"stroke-width":e.rect.ring+2});function Ta(){let e=Yt(null),t=We.value,[n,r]=yt(null),i=n??t;return Dn(()=>{let t=e.current?.currentCSSZoom;typeof t==`number`&&t>0&&Math.abs(t-i)>1e-6&&r(t)}),{ref:e,value:i}}function Ea(e){e&&(e.classList.remove(`shake`),e.offsetWidth,e.classList.add(`shake`))}function Da(e){let t=t=>e.jump?t.ctrlKey?20:t.shiftKey?5:1:1,n=e.jump&&!f()?e.jumpUnit?z(`widgets.jumpUnit`,{unit:e.jumpUnit}):z(`widgets.jump`):void 0,r=e=>e&&n?e+`
`+n:e??n,i=Yt(null),a=()=>Ea(i.current),o=t=>{let n=e.onStep(t);n===!1?(jn(),a()):n instanceof Promise&&n.then(e=>{e===!1&&a()})};return K(`span`,{ref:i,class:`stepper`+(e.wide?` wide`:``),onAnimationEnd:()=>i.current?.classList.remove(`shake`),children:[K(`button`,{class:`btn`,"aria-label":z(`widgets.less`,{label:e.label}),"data-tip":r(e.tipDown),onClick:e=>o(-t(e)),children:K(va.minus,{})}),e.type?K(Oa,{label:e.label,type:{...e.type,set:t=>{e.type.set(t)===!1&&(jn(),a())}},children:e.value}):K(`span`,{class:`v`,"data-tip":e.tipValue,children:e.value}),K(`button`,{class:`btn`,"aria-label":z(`widgets.more`,{label:e.label}),"data-tip":r(e.tipUp),onClick:e=>o(t(e)),children:K(va.plus,{})})]})}function Oa(e){let[t,n]=yt(null),r=Yt(!1),i=Yt(!1),a=e=>{e&&i.current&&(i.current=!1,e.focus(),e.select())},o=()=>{if(r.current)return;r.current=!0;let i=parseFloat((t??``).replace(/[^0-9.\-]/g,``));n(null),Number.isFinite(i)&&e.type.set(i)};return t===null?K(`button`,{class:`v typed`,"data-tip":e.type.tip,"aria-label":z(`widgets.type`,{label:e.label}),onClick:()=>{r.current=!1,i.current=!0,n(e.type.text)},children:e.children}):K(`input`,{class:`v typing`,ref:a,value:t,inputMode:`decimal`,"aria-label":e.label,onInput:e=>n(e.currentTarget.value),onBlur:o,onKeyDown:e=>{ua(e)||(e.key===`Enter`&&o(),e.key===`Escape`&&(r.current=!0,n(null)))}})}function ka(e){return K(`div`,{class:`group`,children:e.options.map(([t,n])=>K(`button`,{class:`btn`+(t===e.value?` on`:``),"data-tip":e.tips?.(t),disabled:e.disabled?.(t),onClick:()=>e.onChange(t),children:n}))})}function Aa(e){return K(`label`,{class:`check`,"data-tip":e.tip,children:[K(`input`,{type:`checkbox`,checked:e.checked,"aria-label":e.label,onChange:t=>e.onChange(t.target.checked)}),e.children]})}function ja({sort:e,cols:t,hand:n}){let r=e.value,i=t=>{let i=!n&&r.key===t.key,a=K(`i`,{class:`sort-arrow`+(i?r.dir>0?` up`:` down`:``)});return K(`button`,{class:`sort-btn`+(t.beside?t.cls?` `+t.cls:``:t.cls?` val `+t.cls:` grow`)+(i?` on`:``),"data-tip":t.tip,onClick:()=>{n?.(),e.value=i?{key:t.key,dir:r.dir===1?-1:1}:{key:t.key,dir:t.first}},children:[t.cls&&!t.left&&!t.beside&&a,t.label,(!t.cls||t.left||t.beside)&&a]},t.key)},a=t.filter(e=>e.beside);return a.length?K(`div`,{class:`sort-head`,children:[K(`span`,{class:`sort-lead`,children:[i(t[0]),a.map(i)]}),t.slice(1).filter(e=>!e.beside).map(i)]}):K(`div`,{class:`sort-head`,children:t.map(i)})}function Ma({tip:e,children:t}){return K(`li`,{class:`alert bad`,children:[K(`span`,{class:`alert-mark`,children:K(va.alert,{})}),K(`div`,{class:`alert-body`,"data-tip":e,children:t})]})}function Na(e){return K(`li`,{class:e.bold?`b`:``,children:[K(`span`,{class:`grow`,children:e.label}),e.children!==void 0&&K(`span`,{class:`val`,children:e.children})]})}function Pa({children:e}){return K(`div`,{class:`inspector-actions`,children:e})}function Fa({parts:e,kind:t,label:n}){return K(`div`,{class:`bar `+t,role:`img`,"aria-label":n,children:e.map(e=>e.share>0&&K(`i`,{class:`seg`+(e.cls?` `+e.cls:``),style:{width:100*e.share+`%`,...e.colour&&{background:e.colour}},"data-tip":e.tip}))})}function Ia({train:e,shares:t}){return t?K(hn,{children:aa(e,t).map(e=>K(`i`,{class:`seg`,style:{width:e.n+`%`,background:e.colour}},e.mode))}):K(`i`,{class:`seg seg-train`,style:{width:e+`%`}})}function La({value:e,onPick:t,tip:n,levels:r=Vt}){return K(`div`,{class:`group levels`,children:r.map(r=>K(`button`,{class:`btn lv`+(r===e?` on`:``),style:{"--lc":i[r],"--lk":on(i[r])},"data-tip":n(r),"aria-label":z(`widgets.level`,{level:vn(r)}),"aria-pressed":r===e,onClick:()=>t(r),children:vn(r)}))})}function Ra({hidden:e,onToggle:t}){return K(`div`,{class:`group levels level-toggles`,children:Vt.map(n=>K(`button`,{class:`btn lv`+(e.has(n)?``:` on`),style:{"--lc":i[n],"--lk":on(i[n])},"aria-label":z(`widgets.level`,{level:vn(n)}),"aria-pressed":!e.has(n),onClick:()=>t(n),children:vn(n)}))})}function za({value:e,onPick:t,single:n=!0,children:r}){return K(`div`,{class:`group tb-count`,role:`group`,"aria-label":z(`toolBar.trackCount`),children:[n&&K(`button`,{class:`btn icon`+(e===1?` on`:``),"aria-label":z(`toolBar.singleTrack`),"aria-pressed":e===1,"data-tip":z(`toolBar.singleTrack`),onClick:()=>t(1),children:K(va.tracks1,{})}),K(`button`,{class:`btn icon`+(e===2?` on`:``),"aria-label":z(`toolBar.doubleTrack`),"aria-pressed":e===2,"data-tip":z(`toolBar.doubleTrack`),onClick:()=>t(2),children:K(va.tracks2,{})}),r]})}function Ba({on:e,off:t,onText:n}){return K(`span`,{class:`swap-label`,children:[K(`span`,{class:e?`off`:void 0,"aria-hidden":e,children:t}),K(`span`,{class:e?void 0:`off`,"aria-hidden":!e,children:n})]})}function Va({built:e}){return e?null:K(`p`,{class:`blueprint-tag`,children:z(`widgets.blueprint`)})}var Ha=!1;typeof window<`u`&&(window.addEventListener(`blur`,()=>Ha=!0),document.addEventListener(`pointermove`,()=>Ha=!1,{capture:!0,passive:!0}));var Ua=()=>Ha,Wa=e=>e.key===`Shift`||e.key===`Control`||e.key===`Alt`||e.key===`Meta`||e.key===`OS`||e.key===`AltGraph`,Ga=/\u0002([^|\u0003]*)\|([^|\u0003]*)(?:\|([^\u0003]*))?\u0003/,Ka=(e,t,n)=>`\u0002${e.replace(/[\u0002\u0003|]/g,``)}|${t}${n?`|`+n:``}\u0003`,qa=/^\u0004(\|?)([^\u0005]*)\u0005$/,Ja=(e,t=!1,n)=>`\u0004${t?`|`:``}${e.map((e,t)=>n?`${e}@${n[t]>0?n[t]:0}`:e).join(`;`)}\u0005`,Ya=/^\u000e([^\u001f]*)\u001f([^\u001f]*)$/,Xa=(e,t)=>`\u000e${e.replace(/[\u0000-\u001f]/g,` `)}\u001f${t.replace(/[\u0000-\u001f]/g,` `)}`,Za=6,Qa=9,$a=328;function eo(e,t,n){let r=()=>{let t=document.createElement(`b`);e.append(t)},i=t.length*15+Qa;n&&i<=$a&&(e.style.width=`${i}px`),n&&r(),t.forEach((t,i)=>{let[a,o]=t.split(`@`);if(o!==void 0&&!(Number(o)>0))return;n&&i>0&&r();let s=document.createElement(`i`);s.style.background=a,o!==void 0&&(s.style.flex=`${o} 1 0`),e.append(s)}),n&&r()}var to=/^\u0006([^\u0006]*)\u0006$/,no=e=>`\u0006${e.map(e=>e.join(``)).join(``)}\u0006`,ro=/^\u0007(\d+)/,io=(e,t)=>`\u0007${e}${t}`;function ao(e,t){let n=t.split(``).map(e=>e.split(``).map(e=>{let t=ro.exec(e);return t?{span:Number(t[1]),text:e.slice(t[0].length)}:{span:1,text:e}})),r=Math.max(1,...n.map(e=>e.reduce((e,t)=>e+t.span,0)));e.style.gridTemplateColumns=`repeat(${r}, auto)`;for(let t of n)if(t.length===1&&!t[0].text){let t=document.createElement(`div`);t.className=`tip-gap`,t.style.gridColumn=`span ${r}`,e.append(t)}else t.forEach((t,n)=>{let r=lo(t.text);n>0&&r.classList.add(`num`),t.span>1&&(r.style.gridColumn=`span ${t.span}`),e.append(r)})}var oo=`\b`,so=e=>oo+e,co=e=>`
`+so(e);function lo(e){let t=document.createElement(`div`);if(e.startsWith(oo))return t.className=`tip-muted`,mo(t,e.slice(1)),t;let n=qa.exec(e);if(n)return t.className=n[1]?`tip-strip stops`:`tip-strip`,eo(t,n[2].split(`;`),!!n[1]),t;let r=Ya.exec(e);if(r){t.className=`tip-ends`;for(let e of[r[1],r[2]]){let n=document.createElement(`span`);n.textContent=e,t.append(n)}return t}let i=to.exec(e);if(i)return t.className=`tip-grid`,ao(t,i[1]),t;let a=e.split(Ga);for(let e=0;e<a.length&&(a[e]&&go(t,a[e]),!(e+3>=a.length));e+=4){let n=document.createElement(a[e+1]?`span`:`i`);if(a[e+1]){n.className=`chip sm tip-chip`,n.style.setProperty(`--c`,a[e+2]),n.style.setProperty(`--ct`,on(a[e+2]));let t=a[e+3];Ce(t)?n.append(Ki(a[e+1],`sm`,t)):n.textContent=a[e+1]}else n.className=`tip-swatch`,n.style.background=a[e+2];t.append(n)}return t}function uo(e){for(let t of e.querySelectorAll(`.tip-strip.stops`)){let e=t.querySelectorAll(`i`).length,n=t.querySelectorAll(`b`);if(n.length<3)continue;let r=n[0].getBoundingClientRect().width+2;if(!((t.clientWidth-n.length*r)/e>=Za)){t.classList.add(`dense`);for(let e=1;e<n.length-1;e++)n[e].remove()}}}var fo=/\(((?:Ctrl\+|Shift\+)?(?:[A-Z0-9/,.]|Esc|Enter|Delete|Space|Backspace|Caps Lock|Tab)|\/ or Ctrl\+F)\)/,po=/(−\$[\d.,]+[KMBT]?)/;function mo(e,t){let n=t.split(po);for(let t=0;t<n.length;t++){if(!n[t])continue;if(t%2==0){e.append(n[t]);continue}let r=document.createElement(`span`);r.className=`money-neg`,r.textContent=n[t],e.append(r)}}var ho=RegExp(` ?`+fo.source,`g`);function go(e,t){f()&&(t=t.replace(ho,``));let n=t.split(fo);for(let t=0;t<n.length;t++){if(t%2==0){mo(e,n[t]);continue}let r=document.createElement(`span`),i=document.createElement(`span`);r.className=`tip-hint`,i.className=`tip-key`,i.textContent=n[t],r.append(`(`,i,`)`),e.append(r)}}function _o(){let e=document.createElement(`div`);e.className=`tool-tag ui-tag`,e.setAttribute(`role`,`tooltip`),e.setAttribute(`popover`,`manual`),e.style.display=`none`,document.body.appendChild(e);let t=null,n=``,r=0,i=0,a=()=>{t&&u.disconnect(),t=null,n=``,e.style.display=`none`},o=!1,s=()=>{let t=e.offsetWidth,n=e.offsetHeight;if(o){let a=Math.max(4,Math.min(innerWidth-4-t,r-t/2)),o=Math.max(4,i-36-n);e.style.transform=`translate(${Math.round(a)}px, ${Math.round(o)}px)`;return}let a=r+14,s=i+16;a+t>innerWidth-4&&(a=Math.max(4,r-10-t)),s+n>innerHeight-4&&(s=Math.max(4,i-10-n)),e.style.transform=`translate(${Math.round(a)}px, ${Math.round(s)}px)`},c=()=>{let r=t?.getAttribute(`data-tip`)??``;if(!r||!t?.isConnected)return a();let i=r!==n;i&&(n=r,e.replaceChildren(...r.split(`
`).filter(e=>!(e.startsWith(oo)&&f())).map(lo))),e.style.display===`none`&&l(),e.style.display=``,i&&uo(e),s()},l=()=>{typeof e.showPopover==`function`&&(e.matches(`:popover-open`)&&e.hidePopover(),e.showPopover())},u=new MutationObserver(c),d=e=>{if(e.pointerType===`touch`)return;if(o=!1,e.buttons)return a();r=e.clientX,i=e.clientY;let s=(e.target instanceof Element?e.target:null)?.closest(`[data-tip], [title]`)??null;if(s?.hasAttribute(`title`)){let e=s.getAttribute(`title`);s.removeAttribute(`title`),e&&!s.hasAttribute(`data-tip`)&&s.setAttribute(`data-tip`,e)}if(s!==t){if(t&&u.disconnect(),t=s,n=``,!t)return a();u.observe(t,{attributes:!0,attributeFilter:[`data-tip`]})}c()};document.addEventListener(`pointermove`,d,{capture:!0,passive:!0}),document.addEventListener(`pointerover`,d,{capture:!0,passive:!0}),document.addEventListener(`pointerdown`,a,!0),document.addEventListener(`wheel`,a,{capture:!0,passive:!0}),document.addEventListener(`scroll`,a,!0),document.addEventListener(`keydown`,e=>Wa(e)||a(),!0),document.documentElement.addEventListener(`pointerleave`,e=>e.pointerType===`touch`||Ua()||a());let p=null,m=!1,h=0,g=()=>{p&&clearTimeout(p.timer),p=null};document.addEventListener(`pointerdown`,e=>{if(g(),clearTimeout(h),m=!1,e.pointerType!==`touch`)return;let a=e.target instanceof Element?e.target.closest(`[data-tip]`):null;if(!a)return;let s=e.clientX,l=e.clientY;p={x:s,y:l,found:a,timer:setTimeout(()=>{p=null,a.isConnected&&(t=a,n=``,r=s,i=l,o=!0,m=!0,c())},500)}},!0),document.addEventListener(`pointermove`,e=>{p&&e.pointerType===`touch`&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>10&&g()},{capture:!0,passive:!0});let _=e=>{g(),e?.isConnected?(t=e,n=``,o=!0,c(),h=setTimeout(a,3e3)):o&&t&&(h=setTimeout(a,1500))};document.addEventListener(`pointerup`,e=>{let t=e.pointerType===`touch`?p:null;t&&(r=t.x,i=t.y),_(t?.found)},!0),document.addEventListener(`pointercancel`,()=>_(),!0),document.addEventListener(`click`,e=>{m&&(m=!1,e.preventDefault(),e.stopPropagation())},!0),document.addEventListener(`contextmenu`,e=>{m&&e.preventDefault()},!0)}function vo(e,t,n,r,i,a,o){let s=[e,``,t,n,``];return Object.defineProperty(s,1,{get:()=>z(r),enumerable:!0}),Object.defineProperty(s,4,{get:()=>z(a&&f()?a:i)+(o?co(z(o)):``),enumerable:!0}),s}var yo=[vo(`track`,va.track,`1`,`toolKeys.track`,`toolKeys.trackTip`),vo(`station`,va.station,`2`,`toolKeys.station`,`toolKeys.stationTip`),vo(`delete`,va.bin,`3`,`toolKeys.delete`,`toolKeys.deleteTip`,void 0,`common.shiftSkip`),vo(`blueprint`,va.marquee,`4`,`toolKeys.select`,`toolKeys.selectTip`,`toolKeys.selectTipTouch`)],bo=Object.fromEntries(yo.map(([e,,,t])=>[t,e])),xo={n:`newLine`,s:`editStops`,c:`construct`,g:`addPassed`},So={b:`build`,l:`lines`,a:`stations`,f:`money`,y:`cities`},Co=e=>Object.keys(So).find(t=>So[t]===e)?.toUpperCase(),wo=e=>/^Digit[1-7]$/.test(e)?Vt[Number(e[5])-1]:null,To=e=>`Shift+${Vt.indexOf(e)+1}`;function Eo(e){w(()=>{let t=Le.peek();ui.tools?.exit(),t!==e&&e!==`select`&&(Le.value=e,te(e)&&Ue())})}var Do=()=>({lines:new Map,hideEdges:new Set,edges:new Map,hideStations:new Set,stations:[],colours:new Map,track:[],lineStrokes:[],hideLines:new Set,rawStations:[]}),Oo=e=>!e.lines.size&&!e.hideEdges.size&&!e.edges.size&&!e.hideStations.size&&!e.stations.length&&!e.colours.size&&!e.track.length&&!e.lineStrokes.length&&!e.hideLines.size&&!e.rawStations.length;function ko(e,t){let n=e.lines,i=e.track,a=[],o=new Map;for(let e=0;e<n.count;e++){let r=n.colour[e];if(!t.get(r)?.edges?.has(n.edge[e]))continue;a.push(e);let i=o.get(r);i||o.set(r,i=new Set),i.add(n.edge[e])}let s=new Map;for(let[e,n]of t)if(n.edges)for(let t of n.edges){if(o.get(e)?.has(t))continue;let n=s.get(t);n?n.push(e):s.set(t,[e])}let c=[];if(s.size)for(let e=0;e<i.count;e++)for(let t of s.get(i.edge[e])??[])c.push(e,t);let l=a.length+c.length/2,u=new Uint8Array(2*l).fill(255),d=new Int16Array(6*l),f={seg:new Float32Array(4*l),colour:new Uint32Array(l),edge:new Uint32Array(l),level:new Float32Array(l),flags:new Float32Array(l),dist:new Float32Array(l),lane:u,band:d,count:l},p=0;for(let e of a)f.seg.set(n.seg.subarray(4*e,4*e+4),4*p),f.colour[p]=n.colour[e],f.edge[p]=n.edge[e],f.level[p]=n.level[e],f.flags[p]=n.flags[e],n.lane&&u.set(n.lane.subarray(2*e,2*e+2),2*p),n.band&&d.set(n.band.subarray(6*e,6*(e+1)),6*p),p++;for(let e=0;e<c.length;e+=2){let n=c[e],a=c[e+1],o=t.get(a).look,s=i.flags[n],l=!!(s&1);f.seg.set(i.seg.subarray(4*n,4*n+4),4*p),f.colour[p]=a,f.edge[p]=i.edge[n],f.level[p]=i.level[n],f.flags[p]=(o.running&&!l?0:2|(l?1|s&64:0))|(o.fast?s&256:0)|(o.tram?s&r:0)|s&Gn,i.lane&&u.set(i.lane.subarray(2*n,2*n+2),2*p),p++}return f}function Ao(e,t){let n=e.lines,r=new Set;for(let e=0;e<n.count;e++)n.colour[e]===t&&r.add(n.edge[e]);return r}function jo(e,t,n,r){let i=e.lines,a=n===0?0:r-2;if(!i.stretch||r<3||n!==0&&n!==r-1)return null;let o=new Set,s=new Set;for(let e=0;e<i.count;e++)i.colour[e]===t&&(i.stretch[e]===a?s:o).add(i.edge[e]);return s.size?o:null}function Mo(e,t,n,r){let i=e.lines;if(!i.stretch)return null;let a=new Set,o=!1;for(let e=0;e<i.count;e++){if(i.colour[e]!==t)continue;let s=i.stretch[e];s>=n&&s<r?a.add(i.edge[e]):o=!0}return o&&a.size?a:null}var No=(e,t)=>(e+4)*32*256+(t+4)*32;function Po(e,t,n,i,a,o){let s=e.flags[t];if(n.built&&(s&=~(65|(i?2:0))),n.off===!0&&s&1&&(s|=64),n.off===!1&&(s&=-65),n.kind!==void 0&&(s&=~(256|r|je),n.kind===1&&!i&&(s|=256),n.kind>=2&&(s|=r|(n.kind===4&&!i?je:0))),e.flags[t]=s,n.level){let[r,i]=n.level,s=o?a/o:0,c=o?(a+1)/o:1;e.level[t]=No(Math.round(r+(i-r)*s),Math.round(r+(i-r)*c))}n.tracks&&(e.lane[2*t]=e.lane[2*t+1]=n.tracks===2?255:0)}function Fo(e,t){let n=new Map;for(let[e,r]of t)r.oneWay!==void 0&&n.set(e,r.oneWay);if(!n.size)return null;let r=e.track,i=new Map;for(let e=0;e<r.count;e++)n.has(r.edge[e])&&(i.get(r.edge[e])??i.set(r.edge[e],[]).get(r.edge[e])).push(e);let a=e.oneWayTrack??new Float32Array,o=[],s=(e,t)=>{for(let n of i.values())for(let i of n){let n=r.seg[4*i],a=r.seg[4*i+1],o=r.seg[4*i+2]-n,s=r.seg[4*i+3]-a,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-n)*o+(t-a)*s)/c)):0;if(Math.hypot(n+l*o-e,a+l*s-t)<=1e-4*Math.sqrt(c||1)+1e-9)return!0}return!1};for(let e=0;e+11<=a.length;e+=11)s(a[e],a[e+1])||o.push(e);let c=[],l=[];for(let[e,a]of n)if(a===1||a===2){let n=i.get(e),o=t.get(e)?.ends;n?.length&&o&&l.push({a:o[0],b:o[1],way:a,strokes:Io(r,n)})}if(l.length){let t=[];for(let n=0;n<e.stationCount;n++)t.push([e.stations[n*3],e.stations[n*3+1]]);for(let n=0;n+1<e.junctions.length;n+=2)t.push([e.junctions[n],e.junctions[n+1]]);Nt(l,t,c)}let u=new Float32Array(o.length*11+c.length);return o.forEach((e,t)=>u.set(a.subarray(e,e+11),t*11)),u.set(c,o.length*11),u}function Io(e,t){let n=t.length,r=new Uint8Array(2*n).fill(255),i=new Int16Array(6*n),a={seg:new Float32Array(4*n),colour:new Uint32Array(n),edge:new Uint32Array(n),level:new Float32Array(n),flags:new Float32Array(n),dist:new Float32Array(n),lane:r,band:i,count:n};return t.forEach((t,n)=>{a.seg.set(e.seg.subarray(4*t,4*t+4),4*n),a.colour[n]=e.colour[t],a.edge[n]=e.edge[t],a.level[n]=e.level[t],a.flags[n]=e.flags[t],a.dist[n]=e.dist[t],e.lane&&r.set(e.lane.subarray(2*t,2*t+2),2*n),e.band&&i.set(e.band.subarray(6*t,6*(t+1)),6*n)}),a}function Lo(e){let t=e.reduce((e,t)=>e+t.count,0),n={seg:new Float32Array(4*t),colour:new Uint32Array(t),edge:new Uint32Array(t),level:new Float32Array(t),flags:new Float32Array(t),dist:new Float32Array(t),lane:new Uint8Array(2*t).fill(255),band:new Int16Array(6*t),count:t},r=0;for(let t of e)n.seg.set(t.seg.subarray(0,4*t.count),4*r),n.colour.set(t.colour.subarray(0,t.count),r),n.edge.set(t.edge.subarray(0,t.count),r),n.level.set(t.level.subarray(0,t.count),r),n.flags.set(t.flags.subarray(0,t.count),r),n.dist.set(t.dist.subarray(0,t.count),r),t.lane&&n.lane.set(t.lane.subarray(0,2*t.count),2*r),t.band&&n.band.set(t.band.subarray(0,6*t.count),6*r),r+=t.count;return n}function Ro(e,t){let n=[],r=[...t.track];if(t.lines.size&&n.push(ko(e,t.lines)),t.edges.size){for(let[i,a]of[[e.lines,!0],[e.track,!1]]){let e=[];for(let n=0;n<i.count;n++)t.edges.has(i.edge[n])&&!(a&&t.lines.has(i.colour[n]))&&e.push(n);e.length&&(a?n:r).push(Io(i,e))}for(let[e,i]of[[n,!0],[r.slice(t.track.length),!1]])for(let n of e){let e=new Map,r=new Map,a=e=>n.colour[e]+`:`+n.edge[e];for(let e=0;e<n.count;e++)t.edges.has(n.edge[e])&&r.set(a(e),(r.get(a(e))??0)+1);for(let o=0;o<n.count;o++){let s=t.edges.get(n.edge[o]);if(!s)continue;let c=e.get(a(o))??0;e.set(a(o),c+1),Po(n,o,s,i,c,r.get(a(o)))}}}n.push(...t.lineStrokes);let i=e=>e.filter(e=>e.count),a=i(n),o=i(r);return{lines:a.length?a.length===1?a[0]:Lo(a):null,track:o.length?o.length===1?o[0]:Lo(o):null}}function zo(e){let t=e.length,r=new Float32Array(Math.max(1,t)*3),i=new Float32Array(Math.max(1,t)*2),a=new Float32Array(Math.max(1,t)*4),o=new Float32Array(Math.max(1,t)*26);return e.forEach((e,t)=>{let s=M(e.ways,0,e.plat/2*e.perM);r.set([e.lx,e.ly,(e.built?0:2)|4|(e.side?Kt|(e.side<0?Wt:0):0)|(e.mid?n:0)|(e.tram?ke:0)],t*3),i.set([s.ax,s.ay],t*2),a.set([s.mx,s.my,s.phi,6*e.perM],t*4),o.set(lt(s),t*26)}),{st:r,axis:i,shape:a,line:o,count:t}}function Bo(e,t){let n=t.length,r={st:new Float32Array(n*3),axis:new Float32Array(n*2),shape:new Float32Array(n*4),line:new Float32Array(n*26),count:n};return t.forEach((t,n)=>{r.st.set(e.stations.subarray(t*3,t*3+3),n*3),e.stationAxis&&r.axis.set(e.stationAxis.subarray(t*2,t*2+2),n*2),e.stationShape&&r.shape.set(e.stationShape.subarray(t*4,t*4+4),n*4),e.stationLine&&e.stationLine.length>=(t+1)*26&&r.line.set(e.stationLine.subarray(t*26,(t+1)*26),n*26)}),r}function Vo(e){let t=e.reduce((e,t)=>e+t.count,0),n={st:new Float32Array(Math.max(1,t)*3),axis:new Float32Array(Math.max(1,t)*2),shape:new Float32Array(Math.max(1,t)*4),line:new Float32Array(Math.max(1,t)*26),count:t},r=0;for(let t of e)n.st.set(t.st.subarray(0,t.count*3),r*3),n.axis.set(t.axis.subarray(0,t.count*2),r*2),n.shape.set(t.shape.subarray(0,t.count*4),r*4),n.line.set(t.line.subarray(0,t.count*26),r*26),r+=t.count;return n}var Ho=new WeakMap;function Uo(e,t){let n=Ho.get(e);if(n)return n;let r=new Map,i=e.seg,a=e.flags,o=e.level,s=e.edge,c=e.lane,l=-1,u=0;for(let n=0;n<e.count;n++){let e=t[n];e!==l&&(l>=0&&r.set(l,u),l=e,u=r.get(l)??17);let d=4*n;u=Math.imul(u,31)+(i[d]*16|0)|0,u=Math.imul(u,31)+(i[d+1]*16|0)|0,u=Math.imul(u,31)+(i[d+2]*16|0)|0,u=Math.imul(u,31)+(i[d+3]*16|0)|0,u=Math.imul(u,31)+a[n]*7+o[n]+s[n]*3+(c?c[2*n]+c[2*n+1]*256:0)|0}return l>=0&&r.set(l,u),Ho.set(e,r),r}function Wo(e){Uo(e.track,e.track.edge),Uo(e.lines,e.lines.colour)}var Go=(e,t)=>{let n=new Set;for(let[r,i]of e)t.get(r)!==i&&n.add(r);for(let r of t.keys())e.has(r)||n.add(r);return n};function Ko(e,t){let n=Go(Uo(e.track,e.track.edge),Uo(t.track,t.track.edge)),r=Go(Uo(e.lines,e.lines.colour),Uo(t.lines,t.lines.colour)),i=[],a=[];for(let t=0;t<e.track.count;t++)n.has(e.track.edge[t])&&i.push(t);for(let t=0;t<e.lines.count;t++)(r.has(e.lines.colour[t])||n.has(e.lines.edge[t]))&&a.push(t);let o=(e,t)=>[e.stations[t*3],e.stations[t*3+1],e.stations[t*3+2],e.stationShape?.[t*4+3]??0,e.stationAxis?.[t*2]??0,e.stationAxis?.[t*2+1]??0].join(`,`),s=new Map(e.stationIds.map((e,t)=>[e,t])),c=new Map(t.stationIds.map((e,t)=>[e,t])),l=[],u=[];for(let[n,r]of c){let i=s.get(n);(i===void 0||o(e,i)!==o(t,r))&&l.push(Number(n))}for(let[n,r]of s){let i=c.get(n);(i===void 0||o(e,r)!==o(t,i))&&u.push(r)}let d=new Map;for(let n=0;n*4+3<e.lineColours.length&&n*4+3<t.lineColours.length;n++)[0,1,2].some(r=>e.lineColours[n*4+r]!==t.lineColours[n*4+r])&&d.set(n,[e.lineColours[n*4],e.lineColours[n*4+1],e.lineColours[n*4+2]]);return{hideEdges:[...n],hideLines:[...r],hideStations:l,track:i.length?[Io(e.track,i)]:[],lineStrokes:a.length?[Io(e.lines,a)]:[],stations:u.length?Bo(e,u):null,colours:d}}function qo(e){let t=document.createElement(`div`);return t.className=`tool-marks`,e.getContainer().appendChild(t),t}function Jo(e,t,n,r=0,i=0,a=!0){let o=Number.isFinite(t)&&Number.isFinite(n),s=o?``:`hidden`;if(e.style.visibility!==s&&(e.style.visibility=s),!o)return!1;let c=`translate(${a?Math.round(t+r):t+r}px, ${a?Math.round(n+i):n+i}px)`;return e.style.transform!==c&&(e.style.transform=c),!0}function Yo(e,t,n,r,i=0){return e>=-i&&t>=-i&&e<=n+i&&t<=r+i}var Xo=(e=!1)=>{let t=t=>e?t.peek():t.value;return{mode:t(zn)?`tram`:t(Oe)?`hsr`:`rail`,count:t(A)?4:t(un)?1:2}},Zo=.6,Qo=(e,t,n=!1,r=!1)=>$e(t===`busway`?`busway`:t===`tram`?$o():t===`hsr`?`highSpeed`:`regular`,e)*(n?2:r?Zo:1),$o=()=>Tt.value&&!Nn.value?`streetTram`:`tram`,es=(e,t)=>ce(e,{minimumFractionDigits:t===`hsr`?2:1,maximumFractionDigits:t===`hsr`?2:1})+`x`,ts=(e,t,n=!1,r=!1)=>es(Qo(e,t,n,r),t),ns=(e,t,n=!1,r=!1)=>Math.round(qt(75*Qo(e,t,n,r))*10)/10;function rs(e,t,n,r=!1,i=!1){let a=(e,t,r=2)=>Fe({built:!0,tracks:r,hsr:t,lengthM:1e3,levelMin:e,levelMax:e},n),o=a(1,!1);return o>0?a(e,t===`hsr`,i?1:2)/o*(r?2:1)*(t===`busway`?P.busway.upkeep:t===`tram`?P[$o()].upkeep:1):1}function is(e,t,n,r=!1,i=!1){return n?Ft(es(rs(e,t,n,r,i),t)):``}function as(e,t,n,r=!1,i=!1){return[`${rn(e)} (${To(e)})`,z(`trackPrice.cost`,{mult:ts(e,t,r,i),price:Ln(ns(e,t,r,i)),unit:wn()}),is(e,t,n,r,i)].filter(Boolean).join(`
`)}var os=`#7fb3e0`,ss=`M8 1.8v12.4M5 4.8l3-3 3 3M5 11.2l3 3 3-3`,cs=`M3.5 3.8L7.7 8l-4.2 4.2M8.5 3.8L12.7 8l-4.2 4.2`;function ls(e,t,n=.5){let r=document.createElement(`span`);if(r.textContent=e,t){let[e,i,a]=Fn(t);r.className=`tag-chip`,r.style.setProperty(`--chip-bg`,`rgba(${e},${i},${a},${n})`),r.style.padding=`0 3px`,r.style.borderRadius=`2px`}return r}var us=`#f2c200`,ds=`#8fd97a`;function fs(e){return e<.995?[ds,.3+.2*Math.min(1,(1-e)/.5)]:[us,.2+.6*Math.min(1,Math.max(0,e-1)/1.5)]}function ps(e){let t=fs(e);if(!t)return;let[n,r,i]=Fn(t[0]);return`rgba(${n},${r},${i},${t[1]})`}function ms(e,t){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);n.setAttribute(`viewBox`,`0 0 16 16`),n.setAttribute(`class`,`tag-icon`),n.setAttribute(`aria-label`,t);let r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return r.setAttribute(`d`,e),n.append(r),n}function hs(e,...t){let n=document.createElement(`span`);n.className=`tag-fact`,n.append(ms(ss,z(`trackTagRows.level`)));for(let r of[e,...t]){let e=Math.max(-3,Math.min(3,Math.round(r)));n.append(ls(vn(e),i[e]))}return n}var gs={1:`M10 3v14`,2:`M6 3v14M14 3v14`,4:`M4 3v14M8 3v14M12 3v14M16 3v14`},_s={1:`toolBar.singleTrack`,2:`toolBar.doubleTrack`,4:`toolBar.quadTrack`};function vs(e=Xo(!0).mode,t=Xo(!0).count){let n=ms(gs[t],z(_s[t]));return n.setAttribute(`viewBox`,`2 2 16 16`),n.classList.add(`tracks`),n.style.color=ae[e],n}function ys(e){let t=document.createElement(`span`);return t.className=`tag-fact`,t.append(ms(cs,z(`trackTagRows.speedLimit`)),ls(ot(e),tn(e))),t}function bs(e,t=`train`){let n=document.createElement(`span`);return n.className=`tag-fact`,n.append(...xs(yn(`trackTagRows.fastest`,{vehicle:t,speed:ls(ot(e),tn(e))}))),n}function xs(e){return[e].flat(1/0).filter(e=>e!=null&&e!==!1).map(e=>typeof e==`object`?e:String(e))}var Ss=`M1.5 13.5L6 6l2.4 3.4L10.6 6.5l3.9 7z`,Cs=`M1.5 6.5q1.6-1.6 3.25 0t3.25 0 3.25 0 3.25 0M1.5 10.5q1.6-1.6 3.25 0t3.25 0 3.25 0 3.25 0`,ws=e=>e.toFixed(Math.abs(e*10-Math.round(e*10))>1e-9?2:1);function Ts(e,t=1){if(!e)return null;let n=[3,2,1].find(t=>(e[t]??0)>=1);if(n===void 0)return null;let r=document.createElement(`span`);return r.className=`tag-fact`,r.append(ms(Ss,z(`trackTagRows.terrain`)),ls(z(`trackTagRows.terrainAdds`,{terrain:Tn[n],mult:ws(vt[n]*t)}),cn[n],.6)),r}function Es(e,t=1){if(!e||(e[4]??0)<1)return null;let n=document.createElement(`span`);return n.className=`tag-fact`,n.append(ms(Cs,z(`trackTagRows.water`)),ls(z(`trackTagRows.waterAdds`,{mult:ws(Jt*t)}),os,.6)),n}var Ds=`M5 1.5L3.5 14.5M11 1.5l1.5 13M8 2v2.2M8 6.9v2.2M8 11.8V14`,Os=`#c9b28a`,ks=`#c98a76`,As=.75;function js(e,t,n,r){let i=0,a=0;for(let e=0;e<4;e++)i+=n[e]??0,a+=(n[e]??0)*vt[e];let o=i>0?a/i:0,s=Qo(1,r)-Qo(0,r),c=Qo(-2,r)-Qo(0,r)-o*Qo(1,r),l=75*t*Math.min(s,c);return l>0&&e<=l?{best:`ground`,share:e/l}:{best:c<s?`down`:`up`,share:1}}function Ms(e){let t=.6;return e.best===`down`?[ks,t]:e.best===`up`?[Os,t]:[Os,t*(1-As*(1-e.share))]}function Ns(e){let t=0,n=0;for(let r=3;r+2<e.length;r+=3){let i=Math.hypot(e[r]-e[r-3],e[r+1]-e[r-2]);t+=i,Math.round((e[r+2]+e[r-1])/16)===0&&(n+=i)}return t>0?n/t:1}function Ps(e,t){let n=e?.[5]??0;if(!e||n<1)return null;let[r,i]=Ms(js(e[6]??0,t,e,c.peek())),a=document.createElement(`span`);return a.className=`tag-fact`,a.append(ms(Ds,z(`trackTagRows.roads`)),ls(z(`trackTagRows.roadsAdd`,{verbose:_e.peek(),count:Number(n.toPrecision(3)),cost:Xe((e[6]??0)*1e6)}),r,i)),a}function Fs(e,t=!1){let n=document.createElement(`span`);return n.className=(t?`chip sm`:`chip`)+(k(e.id)===`outline`?` ring`:``)+(mi.peek().has(e.id)?` idle`:``),n.style.setProperty(`--c`,e.colour),n.style.setProperty(`--ct`,on(e.colour)),n.append(Ki(e.letter,t?`sm`:``,k(e.id))),n}function Is(e,t){let n=document.createElement(`div`);return n.className=`tag-lines`,n.append(...e.map(e=>{let n=Fs(e),r=t?.(e)??null;if(r===null)return n;let i=document.createElement(`span`);return i.className=`bullet-heading`,i.append(n,Ls(e.colour,r)),i})),n}function Ls(e,t){let n=document.createElement(`span`);return n.className=`heading-chevron`,n.style.color=e,n.style.transform=`rotate(${t.toFixed(1)}deg)`,n.innerHTML=`<svg viewBox="0 0 14 14" width="16" height="16" style="display:block;overflow:visible"><path d="M3 3.5 L10 7 L3 10.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,n}function Rs(...e){let t=document.createElement(`div`);return t.className=`tag-facts`,t.append(...e),t}var zs=160,Bs=320;function Vs(e,t,n={terrain:1,water:1}){let r=(...e)=>{let t=document.createElement(`div`);return t.append(...e),t},i=[];if(!e.ok){let t=r(a(e.issues)||z(`trackTagRows.cannotPlace`));t.style.color=`var(--bad)`,i.push(t)}let o=e.verts.length/4,s=1/0;if(e.speeds?.length)for(let t of e.speeds)t>=0&&(s=Math.min(s,t));else for(let t=1;t<o-1;t++)e.verts[t*4+2]>0&&(s=Math.min(s,e.verts[t*4+3]));if(Number.isFinite(s)||(s=Oe.peek()?Bs:zs),e.ok){let t=fs(e.mult);i.push(r(...xs(yn(`trackTagRows.lengthCost`,{length:zt(e.lengthM),mult:ls(`${e.mult.toFixed(2)}x`,t?.[0]??null,t?.[1]),cost:Xe(e.cost*1e6)}))))}e.ok&&e.noFlyover&&i.push(r(z(`trackTagRows.noFlyover`)));let[c,...l]=Hs(e.pts,t);i.push(Rs(vs(),hs(c,...l),ys(s)));let u=[Ts(e.ground,n.terrain),Es(e.ground,n.water),Ps(e.ground,e.lengthM/1e3*Ns(e.pts))].filter(e=>e!==null);return u.length&&i.push(Rs(...u)),i}function Hs(e,t){let n=e.length/3;if(n<1)return[t];let r=e[2]/8,i=e[(n-1)*3+2]/8,a=-1/0,o=1/0;for(let t=2;t<e.length;t+=3)a=Math.max(a,e[t]/8),o=Math.min(o,e[t]/8);let s=[r];return a>Math.max(r,i)+.25&&s.push(a),o<Math.min(r,i)-.25&&s.push(o),s.push(i),[...new Set(s.map(Math.round))]}var Us=5e3,Ws=300;function Gs(e,t){return e>0&&(e<Us||t>160.5&&t<319.5)}function Ks(e){let t=[],n=e.length/4;for(let r=1;r<n-1;){let i=e[r*4+2],a=r+1;for(;a<n-1&&i>0&&Math.abs(e[a*4+2]-i)<.5;)a++;let o=e[r*4+3];if(Gs(i,o)){let n=r+a-1>>1;t.push({x:e[n*4],y:e[n*4+1],kmh:o})}r=a}return t}function qs(e){let t=[];for(let n=0;e&&n+3<e.length;n+=4)Gs(e[n+2],e[n+3])&&t.push({x:e[n],y:e[n+1],kmh:e[n+3]});return t}function Js(e){let t=[];for(let n=0;e&&n+2<e.length;n+=3)t.push({x:e[n],y:e[n+1],kmh:e[n+2]});return t}function Ys(...e){return e.flat().sort((e,t)=>e.kmh-t.kmh)}function Xs(e,t,n){let r=`${t}|${n??``}`;e.dataset.curve===r&&e.firstChild||(e.dataset.curve=r,e.replaceChildren(ls(ot(t),n??tn(t))))}function Zs(e,t,n,r,i){let a=[];for(let o of e){let[e,s]=t(o.x,o.y);if(!Yo(e,s,n,r,40)||a.some(([t,n])=>Math.abs(t-e)<64&&Math.abs(n-s)<22))continue;if(a.length>=Ws)break;a.push([e,s]);let c=i(a.length-1);Xs(c,o.kmh,o.colour),c.classList.toggle(`centred`,!!o.centred),Jo(c,e,s,o.centred?0:8,o.centred?0:6)}return a.length}var Qs=class{box;els=[];constructor(e){this.box=e}place(e,t,n,r){let i=Zs(e,t,n,r,e=>{let t=this.els[e];return t||(t=this.els[e]=document.createElement(`div`),t.className=`pi-label`,this.box.appendChild(t)),t.style.display=``,t});for(let e=i;e<this.els.length;e++)this.els[e].style.display=`none`}},$s={light:{land:`#f3eee5`,water:`#b7d9d6`,park:`#d3e0c4`,road:`#ffffff`,label:`#aaa7a3`,basemapMix:`#6e5b48`,casing:`#ffffff`,mapInk:ct,stationInk:ct,offRail:`#9aa3ae`,offMid:`#f2f4f7`,offFade:`#ffffff`,outside:`#182536`,outsideOpacity:.075,inactive:`#182536`,inactiveOpacity:.11,thumbTrack:`#b9b4ad`,markInk:ct,markBlueprint:`#2f62b3`,realMain:`#6f7b93`,realOther:`#9ea6b5`,realMetro:`#9577a6`,realFreight:`#8c7a66`,realAbandoned:`#a39a8c`,realOpacity:.15,realStationOpacity:.85,realDotOpacity:.36,walkers:`#a4a19d`,lot:`#e7e3dc`,lotLine:`#c4beb4`,fullTrack:`#c0392b`,ghost:`#000000`,tramWire:`#ffffff`,brtLane:`#ffffff`},dark:{land:`#292520`,water:`#2b4762`,park:`#2b3727`,road:`#443e36`,label:`#6a655e`,basemapMix:`#efe4d3`,casing:`#141517`,mapInk:`#e6e4e0`,stationInk:`#8f8b85`,offRail:`#6c747e`,offMid:`#383e46`,offFade:`#383e46`,outside:`#000000`,outsideOpacity:.35,inactive:`#000000`,inactiveOpacity:.225,thumbTrack:`#6f6b66`,markInk:`#e6e4e0`,markBlueprint:`#8db6ee`,realMain:`#97a2b8`,realOther:`#7a8291`,realMetro:`#a98ec2`,realFreight:`#9c8a74`,realAbandoned:`#7d766b`,realOpacity:.3,realStationOpacity:.85,realDotOpacity:.42,walkers:`#b8b3ac`,lot:`#39352f`,lotLine:`#625b52`,fullTrack:`#f0584f`,ghost:`#e6e4e0`,tramWire:`#e6e4e0`,brtLane:`#ffffff`}},ec=e=>({"fill-color":e.outside,"fill-opacity":e.outsideOpacity,"fill-antialias":!1}),tc=()=>$s[rt.peek()];Lt(()=>{let e=$s[rt.value],t=document.documentElement.style;t.setProperty(`--map-land`,e.land),t.setProperty(`--map-ink`,e.mapInk),t.setProperty(`--map-casing`,e.casing)});var nc=()=>qe()?12:28;function rc(e=Se.peek().tileCache){return typeof e==`number`&&Number.isFinite(e)?Math.max(8,Math.min(60,Math.round(e))):nc()}var ic=!1;function ac(e,t=ic?null:rc()){let n=e;n._maxTileCacheSize=t;for(let e of Object.values(n.style?.tileManagers??{}))e._maxTileCacheSize=t;e.triggerRepaint()}function oc(e){ic=!0,ac(e)}var q={lines:new Set,levels:0,stationLevel:e=>void 0,nodeLevel:e=>void 0,blueprints:!1,v:0},sc=new Set,cc=e=>void sc.add(e);function lc(e){if(e===q.blueprints)return!1;q.blueprints=e,q.v++;for(let e of sc)e();return!0}function uc(e,t,n,r){let i=t===q.levels&&e.size===q.lines.size&&[...e].every(e=>q.lines.has(e));return q.stationLevel=n,q.nodeLevel=r,!i&&(q.lines=e,q.levels=t,q.v++,!0)}var dc=.08;function fc(e,t=q.levels){if(!t)return 1;let n=Math.max(-3,Math.min(3,e)),r=Math.floor(n),i=n-r,a=e=>e>3||!(t&1<<e+3)?1:dc;return a(r)*(1-i)+a(r+1)*i}var pc=e=>!!(q.levels&1<<Math.max(-3,Math.min(3,Math.round(e)))+3);function mc(e){if(!q.levels)return!1;let t=Math.floor(e/256),n=e-t*256;return Math.max(fc(t/32-4),fc(n/32-4))<.5}var hc=new WeakMap,gc=`float levelShown(float z) {
  if (u_level_hide == 0) return 1.0;
  float c = clamp(z, -3.0, 3.0), lo = floor(c);
  int a = int(lo) + 3, b = min(a + 1, 6);
  float sa = ((u_level_hide >> a) & 1) != 0 ? ${dc.toFixed(2)} : 1.0;
  float sb = ((u_level_hide >> b) & 1) != 0 ? ${dc.toFixed(2)} : 1.0;
  return mix(sa, sb, c - lo);
}`,_c=On(`marks`),vc=[[9,7],[12,11],[15,15]],yc=[[11,3.5],[13,5],[15,7]],bc=9,xc=11,Sc=11,Cc=.85,wc=.3,Tc=.9,Ec=6;function Dc(e){return[e>=bc?Pt(e,vc):0,e>=xc?le(e):0,e>=Sc?Pt(e,yc):0]}var Oc=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform vec3 u_r;            // radius in device px: loud badge, quiet badge, ramp mark
uniform float u_rw[12];    // T-3899, T-3914: the track's drawn width (device px) for a ramp end, by tier: rail, tram, high speed, each built single, blueprint single, built double, blueprint double
uniform float u_thick;       // a ramp end's thickness, device px
uniform float u_ends;        // 1: ramp ends are drawn (the track level view)
uniform float u_ramps;       // 0: no marks on ramps and portals
uniform float u_flat;        // 0: no marks on flat crossings and junctions
uniform int u_level_hide;    // T-3420: the levels switched off (drawn faint, T-3560), a bit each from level -3
uniform int u_no_bp;         // 1: blueprint marks are not drawn (Settings' Show blueprints)
in vec4 a_mark;              // x, y, shape, angle
in vec2 a_style;             // tier (0 built, 1 blueprint), level
out vec2 v_p;
flat out vec4 v_m;
flat out vec2 v_s;
flat out float v_r;
flat out float v_fade;
void main() {
  int shape = int(a_mark.z + 0.5);
  bool ramp = shape == 2 || shape == 3;
  bool rend = shape == 8;
  float r = rend ? (u_ends > 0.5 && u_ramps > 0.5 ? u_rw[int(a_style.x + 0.5)] : 0.0) : ramp ? u_r.z : (a_style.x > 0.5 ? u_r.x : u_r.y);
  if (u_ramps < 0.5 && ramp) r = 0.0;
  if (u_flat < 0.5 && (shape == 0 || shape == 1)) r = 0.0;
  if (u_no_bp == 1 && (rend ? (int(a_style.x + 0.5) & 1) == 1 : a_style.x > 0.5)) r = 0.0;
  v_fade = ((u_level_hide >> (clamp(int(round(a_style.y)), -3, 3) + 3)) & 1) != 0 ? ${dc.toFixed(2)} : 1.0;
  if (r <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float rq = rend ? length(vec2(0.5625 * r, 0.5 * u_thick)) + 2.0 : ramp ? 1.8 * r + 3.0 : r + 3.0;
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec4 c = project(a_mark.xy);
  v_m = a_mark;
  // T-2031: the ramp's direction as drawn on screen (y down), so it follows a turned map
  if (ramp || rend) {
    vec4 c2 = project(a_mark.xy + 10.0 * vec2(cos(a_mark.w), sin(a_mark.w)));
    vec2 d = (c2.xy / c2.w - c.xy / c.w) * vec2(u_viewport.x, -u_viewport.y);
    v_m.w = atan(d.y, d.x);
  }
  vec2 p = corner * rq;
  c.xy += vec2(p.x, -p.y) / (u_viewport * 0.5) * c.w;
  gl_Position = c;
  v_p = p;
  v_s = a_style;
  v_r = r;
}`,kc=`#version 300 es
precision highp float;
uniform vec3 u_ink;          // built marks
uniform vec3 u_bp;           // blueprint marks
uniform vec3 u_fill;         // the badge, and the halo round a ramp mark
uniform vec3 u_bad;
uniform float u_dpr;
uniform float u_quiet;
uniform vec3 u_level_colours[7];
uniform float u_thick;       // a ramp end's thickness, device px
in vec2 v_p;
flat in vec4 v_m;
flat in vec2 v_s;
flat in float v_r;
flat in float v_fade;
out vec4 o;
float cov(float d) { return clamp(0.5 - d, 0.0, 1.0); }
float seg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
}
// signed distance to a convex quadrilateral, corners in order, negative inside
float quad(vec2 p, vec2 a, vec2 b, vec2 c, vec2 e) {
  vec2 v[4] = vec2[4](a, b, c, e);
  float d = dot(p - a, p - a), s = 1.0;
  for (int i = 0; i < 4; i++) {
    int j = i == 0 ? 3 : i - 1;
    vec2 ed = v[j] - v[i], w = p - v[i];
    vec2 q = w - ed * clamp(dot(w, ed) / dot(ed, ed), 0.0, 1.0);
    d = min(d, dot(q, q));
    bvec3 k = bvec3(p.y >= v[i].y, p.y < v[j].y, ed.x * w.y > ed.y * w.x);
    if (all(k) || all(not(k))) s = -s;
  }
  return s * sqrt(d);
}
void mark() {
  int shape = int(v_m.z + 0.5);
  bool blueprint = v_s.x > 0.5;
  float r = v_r;
  vec3 ink = blueprint ? u_bp : u_ink;
  if (shape == 8) {
    // across the track: a rectangle 9/8 of its width long, in the track's own colour at this height
    vec2 dir = vec2(cos(v_m.w), sin(v_m.w));
    vec2 q = vec2(dot(v_p, dir), dot(v_p, vec2(-dir.y, dir.x)));
    vec2 e = abs(q) - vec2(0.5 * u_thick, 0.5625 * r);
    float d = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0);
    float lh = clamp(3.0 - v_s.y, 0.0, 6.0);
    int lo = int(floor(lh));
    vec3 lc = mix(u_level_colours[lo], u_level_colours[min(lo + 1, 6)], lh - float(lo));
    float a = cov(d) * ${Tc.toFixed(2)};
    vec3 col = mix(lc, u_ink, ${wc.toFixed(2)});
    o = vec4(col * a, a);
    return;
  }
  if (shape == 2 || shape == 3) {
    // along the track: u along the ramp toward its far level, v across it
    vec2 dir = vec2(cos(v_m.w), sin(v_m.w));
    vec2 q = vec2(dot(v_p, dir), dot(v_p, vec2(-dir.y, dir.x)));
    // T-3189: a trapezoid, its narrow side a quarter of the long one, so it is not read as a one-way chevron
    float d = quad(q, vec2(-0.65 * r, -r), vec2(-0.65 * r, r), vec2(0.65 * r, 0.25 * r), vec2(0.65 * r, -0.25 * r));
    float rim = max(1.0, 1.1 * u_dpr);
    float halo = 1.4 * u_dpr;
    vec3 lc = u_level_colours[clamp(3 - int(round(v_s.y)), 0, 6)];
    float body = cov(d), edge = cov(abs(d + rim * 0.5) - rim * 0.5), outer = cov(d - halo);
    vec3 col = mix(u_fill, mix(lc, ink, edge), body);
    float a = outer * (blueprint ? 1.0 : u_quiet);
    o = vec4(col * a, a);
    return;
  }
  float d = length(v_p) - r;
  float ring = cov(abs(d + (blueprint ? 1.5 : 1.0) * u_dpr * 0.5) - (blueprint ? 1.5 : 1.0) * u_dpr * 0.5);
  float g = max(0.8 * u_dpr, 0.1 * r);
  float k = 0.4 * r;
  float glyph;
  if (shape == 1) {
    // a fork: a stem below, two arms up
    vec2 hub = vec2(0.0, 0.1 * r);
    glyph = cov(min(seg(v_p, vec2(0.0, 0.55 * r), hub), min(seg(v_p, hub, vec2(-0.42 * r, -0.55 * r)), seg(v_p, hub, vec2(0.42 * r, -0.55 * r)))) - g);
  } else if (shape == 7) {
    // T-3562: a loop with its two ends crossing at the top and leaving it, up and to each side
    vec2 c0 = vec2(0.0, 0.12 * r);
    float lp = abs(length(v_p - c0) - 0.32 * r) - g;
    float tails = min(seg(v_p, vec2(0.12 * r, -0.2 * r), vec2(0.62 * r, -0.55 * r)), seg(v_p, vec2(-0.12 * r, -0.2 * r), vec2(-0.62 * r, -0.55 * r)));
    glyph = cov(min(lp, tails - g));
  } else if (shape == 5 || shape == 6) {
    // T-3164: two arrows on one line, pointing at each other or apart; the right one, mirrored
    vec2 q = vec2(abs(v_p.x), v_p.y);
    bool into = shape == 5;
    float tip = into ? 0.2 * r : 0.64 * r, back = into ? 0.7 * r : 0.14 * r;
    float wing = tip + (into ? 0.26 : -0.26) * r;
    glyph = cov(min(seg(q, vec2(tip, 0.0), vec2(back, 0.0)), min(seg(q, vec2(tip, 0.0), vec2(wing, 0.24 * r)), seg(q, vec2(tip, 0.0), vec2(wing, -0.24 * r)))) - g);
  } else {
    float over = cov(seg(v_p, vec2(-k, -k), vec2(k, k)) - g);
    float under = cov(seg(v_p, vec2(-k, k), vec2(k, -k)) - g);
    // T-3062: trams crossing: the train's stroke is whole and the tram's is cut short of it, a gap each
    // side; two tram tracks: both strokes cut short of the centre
    int trams = int(round((v_s.y - round(v_s.y)) * 10.0));
    float gap = max(1.3 * u_dpr, 0.16 * r);
    if (trams == 1) {
      under *= clamp(abs(v_p.x - v_p.y) * 0.7071 - (g + gap) + 0.5, 0.0, 1.0);
    } else if (trams == 2) {
      float hole = clamp(length(v_p) - (g + gap) * 1.05 + 0.5, 0.0, 1.0);
      over *= hole;
      under *= hole;
    }
    glyph = max(over, under);
  }
  ink = shape == 4 || shape == 5 || shape == 6 ? u_bad : u_level_colours[clamp(3 - int(round(v_s.y)), 0, 6)];
  vec3 col = mix(u_fill, ink, max(ring, glyph));
  float a = cov(d) * (blueprint ? 1.0 : u_quiet);
  o = vec4(col * a, a);
}
void main() {
  mark();
  o *= v_fade;
}`,Ac=class{gl;prog=null;u={};built=null;drawing=null;marks=new Float32Array;init(e){this.gl=e,this.built=this.drawing=null,this.prog=_n(e,Oc,kc,`grade marks`),this.prog&&(this.u=B(e,this.prog,[...V,`u_viewport`,`u_r`,`u_ink`,`u_bp`,`u_fill`,`u_bad`,`u_dpr`,`u_quiet`,`u_level_colours`,`u_flat`,`u_ramps`,`u_level_hide`,`u_no_bp`,`u_rw`,`u_ends`,`u_thick`]))}upload(e,t){let n=this.gl;if(e&&(n.deleteVertexArray(e.vao),n.deleteBuffer(e.buf)),!t?.length||!this.prog)return null;let r=n.createVertexArray(),i=n.createBuffer();n.bindVertexArray(r),n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,t,n.STATIC_DRAW);for(let[e,t,r]of[[`a_mark`,4,0],[`a_style`,2,16]]){let i=n.getAttribLocation(this.prog,e);n.enableVertexAttribArray(i),n.vertexAttribPointer(i,t,n.FLOAT,!1,24,r),n.vertexAttribDivisor(i,1)}return n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),{vao:r,buf:i,count:t.length/6}}setNetwork(e){this.marks=e??new Float32Array,this.built=this.upload(this.built,e)}setPreview(e){let t=e;if(e&&this.marks.length){let n=[];for(let t=0;t<e.length;t+=6){let r=e[t+2],i=!1;if(r===0||r===1)for(let n=0;n<this.marks.length&&!i;n+=6)i=Math.abs(this.marks[n]-e[t])<Ec&&Math.abs(this.marks[n+1]-e[t+1])<Ec;if(!i)for(let r=0;r<6;r++)n.push(e[t+r])}t=new Float32Array(n)}this.drawing=this.upload(this.drawing,t)}get previewing(){return!!this.drawing}draw(e,t,n,r,i,a,o,s,c){let l=c===`built`?this.built:this.drawing;if(!l||_c)return;let[u,d,f]=Dc(n);if(!u&&!d&&!f)return;let p=this.gl,m=this.u,h=tc();p.useProgram(this.prog),G(p,m,e),p.uniform2f(m.u_viewport,t[0],t[1]),p.uniform3f(m.u_r,u*r,d*r,f*r),p.uniform3fv(m.u_ink,U(h.markInk)),p.uniform3fv(m.u_bp,U(h.markBlueprint)),p.uniform3fv(m.u_fill,U(h.casing)),p.uniform3fv(m.u_bad,U(fe)),p.uniform1f(m.u_dpr,r),p.uniform1f(m.u_quiet,Cc),p.uniform3fv(m.u_level_colours,i),p.uniform1f(m.u_flat,+!!a),p.uniform1f(m.u_ramps,+!!o),p.uniform1i(m.u_level_hide,q.levels),p.uniform1f(m.u_ends,s&&f>0?1:0),s&&p.uniform1fv(m.u_rw,s.w),p.uniform1f(m.u_thick,s?s.thick:0),p.uniform1i(m.u_no_bp,c===`built`&&q.blueprints?1:0),p.bindVertexArray(l.vao),p.drawArraysInstanced(p.TRIANGLE_STRIP,0,4,l.count),p.bindVertexArray(null)}};function jc(e,t,n,r,i){let[a,o,s]=Dc(i),c=Se.peek().flatMarks,l=Se.peek().rampMarks,u=-1,d=1/0,f=new Float64Array(2);for(let i=0;i<t.length;i+=6){let p=t[i+2],m=p===2||p===3;if(!c&&(p===0||p===1)||!l&&m||p===8||pc(t[i+5]))continue;let h=m?s:t[i+4]>.5?a:o;if(h<=0)continue;e.toScreenInto(t[i],t[i+1],f);let g=Math.hypot(f[0]-n,f[1]-r);g<=Math.max(h,5)+1&&g<d&&([u,d]=[i,g])}return u}function Mc(e,t){let n=e[t+2],r=e[t+5],i=e[t+4]>.5,a=[];return n===2?a.push(z(`gradeMarks.rampUp`,{level:vn(r)})):n===3?a.push(z(`gradeMarks.rampDown`,{level:vn(r)})):n===4?a.push(z(`gradeMarks.badCross`)):n===5?a.push(z(`gradeMarks.converging`)):n===6?a.push(z(`gradeMarks.diverging`)):n===7?a.push(z(`gradeMarks.repeatTrack`)):(a.push(z(n===1?`gradeMarks.junction`:`gradeMarks.crossing`)),n===0&&Ve(e[t+5])===1&&a.push(z(`gradeMarks.tramYields`)),a.push(hs(r))),i&&n!==4&&a.push(z(`gradeMarks.blueprint`)),a}var Nc=new Set,Pc=!1;function Fc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length;Nc.size&&Nc.clear();let a=Ic(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s=0,c=0,l=0;if(r&&(a=Wc(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Rc(a,o,s,c,l),o}function Ic(e,t,n,r,i){let a=null;if(i===El(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cl(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cl(i/r|0,e[i],e[i+1],a);return a&&gl(a,a.next)&&(wl(a),a=a.next),a}function Lc(e,t=e){let n=t===e,r=e,i;do i=!1,r!==r.next&&(Nc.size===0||!Nc.has(r))&&(gl(r,r.next)||Y(r.prev,r,r.next)===0)?((n||r===t)&&(t=r.prev),Pc=!0,wl(r),r=r.prev,i=!0):(n||r!==t)&&(r=r.next,i=!n);while(i||r!==t);return t}function Rc(e,t,n,r,i){i&&ll(e,n,r,i);let a=e,o=!1;for(;e.prev!==e.next;){let s=e.prev,c=e.next;if(Y(s,e,c)<0&&(i?Bc(e,n,r,i):zc(e)))t.push(s.i,e.i,c.i),wl(e),e=c,a=c;else if(e=c,e===a){if(Pc=!1,e=Lc(e),Pc){a=e;continue}if(!o){e=Vc(e,t),a=e,o=!0;continue}Hc(e,t,n,r,i);break}}}function zc(e){let t=e.prev,n=e,r=e.next,i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&(i!==m.x||s!==m.y)&&ml(i,s,a,c,o,l,m.x,m.y)&&Y(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bc(e,t,n,r){let i=e.prev,a=e,o=e.next,s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fl(p,m,t,n,r),v=fl(h,g,t,n,r),y=e.prevZ;for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==o&&(s!==y.x||u!==y.y)&&ml(s,u,c,d,l,f,y.x,y.y)&&Y(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let b=e.nextZ;for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==o&&(s!==b.x||u!==b.y)&&ml(s,u,c,d,l,f,b.x,b.y)&&Y(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Vc(e,t){let n=e,r=!1;do{let i=n.prev,a=n.next.next;_l(i,n,n.next,a,!1)&&bl(i,a)&&bl(a,i)&&(t.push(i.i,n.i,a.i),wl(n),wl(n.next),n=e=a,r=!0),n=n.next}while(n!==e);return r?Lc(n):n}function Hc(e,t,n,r,i){let a=e;do{let e=a.next.next;for(;e!==a.prev;){if(a.i!==e.i&&hl(a,e)){let o=Sl(a,e);a=Lc(a,a.next),o=Lc(o,o.next),Rc(a,t,n,r,i),Rc(o,t,n,r,i);return}e=e.next}a=a.next}while(a!==e)}var Uc=!1;function Wc(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ic(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&Nc.add(o),i.push(pl(o))}i.sort(Gc),Zc(e.length/r,t.length),Qc(n,n),Uc=!0;for(let e=0;e<i.length;e++)n=Kc(i[e],n);return Uc=!1,Lc(n)}function Gc(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Kc(e,t){let n=nl(e,t);if(!n)return t;let r=Sl(n,e),i=r.next;return Qc(n,i.next),Lc(r,r.next),Lc(n,n.next)}var qc=16,J=new Float64Array,Jc=0,Yc=[],Xc=[];function Zc(e,t){let n=Math.ceil((e+2*t)/qc)+t+2;J.length<n*4&&(J=new Float64Array(n*4)),Jc=0}function Qc(e,t){let n=e;do{let e=Jc++;Yc[e]=n;let r=n.x,i=n.y,a=n.x,o=n.y,s=0;do{let t=n.next;n.z=e,t.x<r&&(r=t.x),t.x>a&&(a=t.x),t.y<i&&(i=t.y),t.y>o&&(o=t.y),n=t}while(++s<qc&&n!==t);Xc[e]=n;let c=e*4;J[c]=r,J[c+1]=i,J[c+2]=a,J[c+3]=o}while(n!==t)}function $c(e,t){let n=e.z*4;t.x<J[n]&&(J[n]=t.x),t.y<J[n+1]&&(J[n+1]=t.y),t.x>J[n+2]&&(J[n+2]=t.x),t.y>J[n+3]&&(J[n+3]=t.y)}function el(e){let t=Xc[e];for(;t.prev.next!==t;)t=t.next;return Xc[e]=t,t}function tl(e){let t=Yc[e];for(;t.prev.next!==t;)t=t.next;return Yc[e]=t,t}function nl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gl(e,n))return n;for(let t=0,s=0;t<Jc;t++,s+=4){if(i<J[s+1]||i>J[s+3]||J[s]>r||J[s+2]<=a)continue;let c=el(t);n=tl(t);do{if(n.prev.next===n){if(gl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}}n=n.next}while(n!==c)}if(!o)return null;let s=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),d=1/0;for(let t=0,f=0;t<Jc;t++,f+=4){if(J[f+2]<s||J[f]>r||J[f+3]<l||J[f+1]>u)continue;let p=el(t);n=tl(t);do{if(n.prev.next===n&&r>=n.x&&n.x>=s&&r!==n.x&&ml(i<c?r:a,i,s,c,i<c?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);(bl(n,e)||n.y===i&&n.next.y===i&&n.next.x>r)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&rl(o,n)))&&(o=n,d=t)}n=n.next}while(n!==p)}return o}function rl(e,t){return Y(e.prev,e,t.prev)<0&&Y(t.next,e,e.next)<0}var il=[],al=[],ol=new Uint32Array,sl=new Uint32Array,cl=new Uint32Array(256);function ll(e,t,n,r){let i=e,a=0;do i.z=fl(i.x,i.y,t,n,r),il[a++]=i,i=i.next;while(i!==e);ul(a);let o=null;for(let e=0;e<a;e++){let t=il[e];t.prevZ=o,o&&(o.nextZ=t),o=t}o.nextZ=null,il.fill(null,0,a),al.fill(null,0,a)}function ul(e){if(e<=32)for(let t=1;t<e;t++){let e=il[t],n=e.z,r=t-1;for(;r>=0&&il[r].z>n;)il[r+1]=il[r],r--;il[r+1]=e}else{ol.length<e&&(ol=new Uint32Array(e),sl=new Uint32Array(e),al=Array(e));for(let t=0;t<e;t++)ol[t]=il[t].z;dl(e,il,ol,al,sl,0),dl(e,al,sl,il,ol,8),dl(e,il,ol,al,sl,16),dl(e,al,sl,il,ol,24)}}function dl(e,t,n,r,i,a){cl.fill(0);for(let t=0;t<e;t++)cl[n[t]>>>a&255]++;let o=0;for(let e=0;e<256;e++){let t=cl[e];cl[e]=o,o+=t}for(let o=0;o<e;o++){let e=n[o],s=cl[e>>>a&255]++;r[s]=t[o],i[s]=e}}function fl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function pl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ml(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hl(e,t){let n=gl(e,t)&&Y(e.prev,e,e.next)>0&&Y(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||bl(e,t)&&bl(t,e)&&(Y(e.prev,e,t.prev)!==0||Y(e,t.prev,t)!==0))&&!yl(e,t)&&(n||xl(e,t))}function Y(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gl(e,t){return e.x===t.x&&e.y===t.y}function _l(e,t,n,r,i=!0){let a=Y(e,t,n),o=Y(e,t,r),s=Y(n,r,e),c=Y(n,r,t);return(a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0)?!0:i?!!(a===0&&vl(e,n,t)||o===0&&vl(e,r,t)||s===0&&vl(n,e,r)||c===0&&vl(n,t,r)):!1}function vl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yl(e,t){let n=Math.min(e.x,t.x),r=Math.max(e.x,t.x),i=Math.min(e.y,t.y),a=Math.max(e.y,t.y),o=e;do{let s=o.next;if(o.x>r&&s.x>r||o.x<n&&s.x<n||o.y>a&&s.y>a||o.y<i&&s.y<i)o=s;else{if(o.i!==e.i&&s.i!==e.i&&o.i!==t.i&&s.i!==t.i&&_l(o,s,e,t))return!0;o=s}}while(o!==e);return!1}function bl(e,t){return Y(e.prev,e,e.next)<0?Y(e,t,e.next)>=0&&Y(e,e.prev,t)>=0:Y(e,t,e.prev)<0||Y(e,e.next,t)<0}function xl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do{let e=n.next;n.y>a!=e.y>a&&i<(e.x-n.x)*(a-n.y)/(e.y-n.y)+n.x&&(r=!r),n=e}while(n!==e);return r}function Sl(e,t){let n=Tl(e.i,e.x,e.y),r=Tl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cl(e,t,n,r){let i=Tl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Uc&&$c(e.prev,e.next)}function Tl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function El(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Dl=dn(null),Ol=dn(new Map),kl=xn(()=>{let e=H.value,t=e?.save.buildings??[];if(!e||!t.length)return new Map;let n=er(t,e.save.stations,I);return new Map(t.map((e,t)=>[e.id,n[t]]))});function Al(e){let t=new Set(e);for(let e of H.value?.save.buildings??[])if((kl.value.get(e.id)??[]).some(e=>t.has(e)))return e;return null}function jl(e,t){for(let n of H.peek()?.save.buildings??[])if(Xn(n.corners,e,t))return n;return null}function Ml(e){return H.peek()?.save.buildings?.find(t=>t.id===e)??null}var Nl=14,Pl=[15,15.5],Fl=[16.8,17],Il=9,Ll=[249/255,247/255,243/255],Rl=()=>rt.peek()===`dark`?2:1.5,zl=32,Bl=`#version 300 es
precision highp float;
${W}
in vec3 a_p;       // local x, y, strength
out float v_a;
void main() {
  v_a = a_p.z;
  gl_Position = project(a_p.xy);
}`,Vl=`#version 300 es
precision highp float;
uniform vec3 u_rgb;
uniform float u_alpha;
in float v_a;
out vec4 o;
void main() {
  float a = v_a * u_alpha;
  o = vec4(u_rgb * a, a);
}`,Hl=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform float u_half;    // half the rim's width, device px
in vec4 a_seg;           // local a, b
in float a_strength;
out float v_a;
out float v_d;           // device px across the rim from its middle
void main() {
  vec2 half_vp = u_viewport * 0.5;
  vec4 a = project(a_seg.xy), b = project(a_seg.zw);
  vec2 sa = a.xy / a.w * half_vp, sb = b.xy / b.w * half_vp;
  vec2 d = sb - sa;
  float len = length(d);
  if (len < 1e-6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 u = d / len, n = vec2(-u.y, u.x);
  float w = u_half + 1.0;
  // square ends, so two edges meeting at a corner close it
  float along = (gl_VertexID & 1) == 0 ? -u_half : len + u_half;
  float across = gl_VertexID < 2 ? -w : w;
  vec2 s = sa + u * along + n * across;
  v_d = across;
  v_a = a_strength;
  gl_Position = vec4(s / half_vp * a.w, a.z, a.w);
}`,Ul=`#version 300 es
precision highp float;
uniform vec3 u_rgb;
uniform float u_alpha;
uniform float u_half;
in float v_a;
in float v_d;
out vec4 o;
void main() {
  float cover = clamp(u_half + 0.5 - abs(v_d), 0.0, 1.0);
  float a = cover * v_a * u_alpha;
  if (a <= 0.0) discard;
  o = vec4(u_rgb * a, a);
}`,Wl=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
in vec4 a_quad;          // middle, half its length along it (vector)
in vec4 a_dim;           // half depth (local), then per kind: a shop's colour and glyph; a cell's full flag
out vec2 v_p;            // in its frame, device px
out vec2 v_s;            // from its middle on the screen, device px, y up
flat out vec2 v_half;    // half its size, device px
flat out vec3 v_meta;
void main() {
  vec2 half_vp = u_viewport * 0.5;
  vec4 c = project(a_quad.xy);
  vec2 n = length(a_quad.zw) > 0.0 ? normalize(vec2(-a_quad.w, a_quad.z)) * a_dim.x : vec2(0.0);
  vec4 e = project(a_quad.xy + a_quad.zw), q = project(a_quad.xy + n);
  vec2 cs = c.xy / c.w * half_vp;
  vec2 axis = e.xy / e.w * half_vp - cs, nrm = q.xy / q.w * half_vp - cs;
  float len = length(axis), dep = length(nrm);
  if (len < 1e-6 || dep < 1e-6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 along = axis / len, across = nrm / dep;
  v_half = vec2(len, dep);
  v_meta = a_dim.yzw;
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  v_p = corner * (v_half + 1.0);
  vec2 off = along * v_p.x + across * v_p.y;
  v_s = off;
  c.xy += off / half_vp * c.w;
  gl_Position = c;
}`,Gl=`#version 300 es
precision highp float;
uniform vec3 u_fill[${br.length}];
uniform float u_alpha;
uniform float u_glyph;   // 0-1: glyphs shown
uniform float u_dpr;
in vec2 v_p;
in vec2 v_s;
flat in vec2 v_half;
flat in vec3 v_meta;
out vec4 o;
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float ring(vec2 p, float r, float w) { return abs(length(p) - r) - w; }
float glyph(vec2 p, int k) {
  if (k == 0) {
    // a cup: its body and a handle
    float body = box(p - vec2(-0.15, -0.05), vec2(0.42, 0.5));
    float handle = max(ring(p - vec2(0.3, 0.0), 0.25, 0.09), 0.3 - p.x);
    return min(body, handle);
  }
  if (k == 1) {
    // a bag: its body and a handle over it
    float body = box(p - vec2(0.0, -0.2), vec2(0.6, 0.48));
    float handle = max(ring(p - vec2(0.0, 0.28), 0.28, 0.08), 0.28 - p.y);
    return min(body, handle);
  }
  if (k == 2) {
    // a bowl: the lower half of a disc under a rim
    float bowl = max(length(p - vec2(0.0, 0.1)) - 0.7, p.y - 0.1);
    float rim = box(p - vec2(0.0, 0.14), vec2(0.82, 0.07));
    return min(bowl, rim);
  }
  // a book, open: two pages
  return min(box(p - vec2(-0.34, 0.0), vec2(0.3, 0.5)), box(p - vec2(0.34, 0.0), vec2(0.3, 0.5)));
}
void main() {
  float d = box(v_p, v_half);
  float cover = clamp(0.5 - d, 0.0, 1.0);
  if (cover <= 0.0) discard;
  int c = int(v_meta.x + 0.5);
  vec3 fill = u_fill[c], rim = fill * 0.84;
  float edge = clamp(d + max(1.0, 0.75 * u_dpr) + 0.5, 0.0, 1.0);
  vec3 col = mix(fill, rim, edge);
  float side = 2.0 * min(v_half.x, v_half.y);
  if (u_glyph > 0.0 && side >= ${Il.toFixed(1)} * u_dpr) {
    float r = 0.32 * side;
    float g = glyph(v_s / r, int(v_meta.y + 0.5)) * r;
    col = mix(col, rim * 0.92, u_glyph * clamp(0.5 - g, 0.0, 1.0));
  }
  float a = cover * u_alpha;
  o = vec4(col * a, a);
}`,Kl=`#version 300 es
precision highp float;
uniform vec3 u_rgb;
uniform vec3 u_bad;
uniform float u_dpr;
uniform float u_alpha;
in vec2 v_p;
in vec2 v_s;
flat in vec2 v_half;
flat in vec3 v_meta;
out vec4 o;
void main() {
  if (abs(v_p.x) > v_half.x + 0.5 || abs(v_p.y) > v_half.y + 0.5) discard;
  vec2 g = mod(gl_FragCoord.xy, 4.0 * u_dpr) - 2.0 * u_dpr;
  float a = clamp(1.0 * u_dpr + 0.5 - length(g), 0.0, 1.0) * u_alpha;
  if (a <= 0.0) discard;
  o = vec4((v_meta.x > 0.5 ? u_bad : u_rgb) * a, a);
}`,ql=`#version 300 es
precision highp float;
uniform vec4 u_bbox;     // CSS px, y down: left, top, right, bottom
uniform vec2 u_css;
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), gl_VertexID < 2 ? 0.0 : 1.0);
  vec2 s = mix(u_bbox.xy, u_bbox.zw, corner);
  gl_Position = vec4(s.x / u_css.x * 2.0 - 1.0, 1.0 - s.y / u_css.y * 2.0, 0.0, 1.0);
}`,Jl=`#version 300 es
precision highp float;
uniform vec2 u_pts[${zl}]; // the outline, CSS px, y down
uniform int u_n;
uniform float u_dpr;
uniform float u_height;  // the canvas, device px
uniform vec3 u_ink;
uniform float u_rim;     // the rim's reach outside the outline, CSS px
uniform float u_outline;
uniform float u_glow;
out vec4 o;
void main() {
  vec2 p = vec2(gl_FragCoord.x, u_height - gl_FragCoord.y) / u_dpr;
  float d = 1e9;
  bool odd = false;
  for (int i = 0; i < ${zl}; i++) {
    if (i >= u_n) break;
    vec2 a = u_pts[i], b = u_pts[i + 1 < u_n ? i + 1 : 0];
    vec2 ab = b - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-9), 0.0, 1.0);
    d = min(d, length(a + ab * t - p));
    if ((a.y > p.y) != (b.y > p.y) && p.x < a.x + (b.x - a.x) * (p.y - a.y) / (b.y - a.y)) odd = !odd;
  }
  if (odd) discard;
  d -= u_rim;
  float line = clamp(u_outline + 0.5 - d, 0.0, 1.0);
  float t = clamp((d - u_outline) / u_glow, 0.0, 1.0);
  float s = max(line, 0.35 * (1.0 - t) * (1.0 - t));
  o = vec4(u_ink * s, s);
}`;function Yl(e){Lt(()=>{e.renderer.floors.setSkip(Dl.value?.id??null),e.invalidate()})}function Xl(e,t,n){if(!Zl.shownAt(e.renderer.floors.zoom)||!H.peek()?.save.buildings?.length)return null;let r=e.screenToLocal(t,n);if(!r)return null;let i=ue(...qn(r[0],r[1]));return jl(i.x,i.y)}var Zl=class{gl;fillProg;edgeProg;shopProg;cellProg;selProg;fu={};eu={};su={};cu={};xu={};fillVao=null;edgeVao=null;shopVao=null;cellVao=null;cellBuf=null;bufs=[];fillCount=0;markCount=0;edgeCount=0;shopCount=0;cellCount=0;buildings=[];skip=null;hallKey=``;shopColours=new Float32Array(br.flatMap(e=>Fn(e).map(e=>e/255)));selPts=new Float32Array(64);off=!1;init(e){this.gl=e,this.fillVao=this.edgeVao=this.shopVao=this.cellVao=this.cellBuf=null,this.bufs=[],this.hallKey=``;let t=[_n(e,Bl,Vl,`building floors`),_n(e,Hl,Ul,`building floors`),_n(e,Wl,Gl,`building floors`),_n(e,Wl,Kl,`building floors`),_n(e,ql,Jl,`building floors`)];this.off=t.some(e=>!e),!this.off&&([this.fillProg,this.edgeProg,this.shopProg,this.cellProg,this.selProg]=t,this.fu=B(e,this.fillProg,[...V,`u_rgb`,`u_alpha`]),this.eu=B(e,this.edgeProg,[...V,`u_viewport`,`u_half`,`u_rgb`,`u_alpha`]),this.su=B(e,this.shopProg,[...V,`u_viewport`,`u_fill`,`u_alpha`,`u_glyph`,`u_dpr`]),this.cu=B(e,this.cellProg,[...V,`u_viewport`,`u_rgb`,`u_bad`,`u_dpr`,`u_alpha`]),this.xu=B(e,this.selProg,[`u_bbox`,`u_css`,`u_pts`,`u_n`,`u_dpr`,`u_height`,`u_ink`,`u_rim`,`u_outline`,`u_glow`]),this.upload())}setNetwork(e){this.buildings=e??[],this.hallKey=``,this.gl&&this.upload()}setSkip(e){e!==this.skip&&(this.skip=e,this.gl&&this.upload())}get drawn(){return this.skip===null?this.buildings:this.buildings.filter(e=>e.id!==this.skip)}upload(){let e=this.gl;for(let t of[this.fillVao,this.edgeVao,this.shopVao,this.cellVao])t&&e.deleteVertexArray(t);for(let t of this.bufs)e.deleteBuffer(t);this.cellBuf&&e.deleteBuffer(this.cellBuf),this.fillVao=this.edgeVao=this.shopVao=this.cellVao=this.cellBuf=null,this.bufs=[],this.fillCount=this.markCount=this.edgeCount=this.shopCount=this.cellCount=0,this.hallKey=``;let t=this.drawn;if(!t.length||this.off)return;let n=[],r=[],i=[],a=[],o=[...t].sort((e,t)=>Number(!e.members.length)-Number(!t.members.length));for(let e of o){let t=e.corners.length/2;if(t<3)continue;let o=e.members.length?1:.5,s=n.length/3;for(let r=0;r<t;r++)n.push(e.corners[2*r],e.corners[2*r+1],o);for(let t of Fc(Array.from(e.corners)))r.push(s+t);e.members.length&&(this.markCount=r.length);for(let n=0;n<t;n++){let r=(n+1)%t;i.push(e.corners[2*n],e.corners[2*n+1],e.corners[2*r],e.corners[2*r+1],o)}let c=e.shops;for(let t=0;t+6<=c.length;t+=6){let n=c[t+2]*e.perM,r=c[t+3]*e.perM;a.push(c[t],c[t+1],e.ux*n,e.uy*n,r,c[t+4],c[t+5],0)}}if(!r.length)return;let s=(t,n=e.ARRAY_BUFFER)=>{let r=e.createBuffer();return e.bindBuffer(n,r),e.bufferData(n,t,e.STATIC_DRAW),this.bufs.push(r),r};this.fillVao=e.createVertexArray(),e.bindVertexArray(this.fillVao),s(new Float32Array(n));let c=e.getAttribLocation(this.fillProg,`a_p`);e.enableVertexAttribArray(c),e.vertexAttribPointer(c,3,e.FLOAT,!1,12,0),s(new Uint32Array(r),e.ELEMENT_ARRAY_BUFFER),this.fillCount=r.length,e.bindVertexArray(null),this.edgeVao=e.createVertexArray(),e.bindVertexArray(this.edgeVao),s(new Float32Array(i));let l=e.getAttribLocation(this.edgeProg,`a_seg`),u=e.getAttribLocation(this.edgeProg,`a_strength`);e.enableVertexAttribArray(l),e.vertexAttribPointer(l,4,e.FLOAT,!1,20,0),e.vertexAttribDivisor(l,1),e.enableVertexAttribArray(u),e.vertexAttribPointer(u,1,e.FLOAT,!1,20,16),e.vertexAttribDivisor(u,1),this.edgeCount=i.length/5,e.bindVertexArray(null),a.length&&(this.shopVao=e.createVertexArray(),e.bindVertexArray(this.shopVao),s(new Float32Array(a)),this.quadAttribs(this.shopProg),this.shopCount=a.length/8,e.bindVertexArray(null)),this.cellVao=e.createVertexArray(),e.bindVertexArray(this.cellVao),this.cellBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.cellBuf),e.bufferData(e.ARRAY_BUFFER,32,e.DYNAMIC_DRAW),this.quadAttribs(this.cellProg),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}quadAttribs(e){let t=this.gl;for(let[n,r]of[[`a_quad`,0],[`a_dim`,16]]){let i=t.getAttribLocation(e,n);t.enableVertexAttribArray(i),t.vertexAttribPointer(i,4,t.FLOAT,!1,32,r),t.vertexAttribDivisor(i,1)}}static shownAt(e){return e>=13}zoom=0;draw(e,t,n,r){if(this.zoom=r,!this.fillCount||!this.fillVao||!this.edgeVao||r<13)return;let i=this.gl,a=Math.min(1,(r-13)/1);i.useProgram(this.fillProg),G(i,this.fu,e),i.uniform3fv(this.fu.u_rgb,Ll),i.uniform1f(this.fu.u_alpha,a*(r<Nl?.6:1)),i.bindVertexArray(this.fillVao),i.drawElements(i.TRIANGLES,this.fillCount,i.UNSIGNED_INT,0);let o=Ql(Pl,r);this.shopCount&&this.shopVao&&o>0&&(i.useProgram(this.shopProg),G(i,this.su,e),i.uniform2f(this.su.u_viewport,t[0],t[1]),i.uniform3fv(this.su.u_fill,this.shopColours),i.uniform1f(this.su.u_alpha,o),i.uniform1f(this.su.u_glyph,Ql(Fl,r)),i.uniform1f(this.su.u_dpr,n),i.bindVertexArray(this.shopVao),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,this.shopCount)),i.useProgram(this.edgeProg),G(i,this.eu,e),i.uniform2f(this.eu.u_viewport,t[0],t[1]),i.uniform1f(this.eu.u_half,Rl()*sn(r)*n/2),i.uniform3fv(this.eu.u_rgb,U(tc().stationInk)),i.uniform1f(this.eu.u_alpha,a),i.bindVertexArray(this.edgeVao),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,this.edgeCount),i.bindVertexArray(null)}markStencil(e){if(!this.markCount||!this.fillVao)return!1;let t=this.gl;return t.enable(t.STENCIL_TEST),t.stencilMask(128),t.stencilFunc(t.ALWAYS,128,128),t.stencilOp(t.KEEP,t.KEEP,t.REPLACE),t.colorMask(!1,!1,!1,!1),t.useProgram(this.fillProg),G(t,this.fu,e),t.uniform3fv(this.fu.u_rgb,Ll),t.uniform1f(this.fu.u_alpha,1),t.bindVertexArray(this.fillVao),t.drawElements(t.TRIANGLES,this.markCount,t.UNSIGNED_INT,0),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.stencilMask(255),t.disable(t.STENCIL_TEST),!0}drawHall(e,t,n,r,i){let a=!!i&&r>=Nl;if(eu(a?i:null),!a||!this.cellVao||!this.cellBuf)return;let o=i.map(e=>`${e.id}:${Math.round(e.waiting)}:${+!!e.full}:${[...e.spill].join(`,`)}`).join(`|`);if(o!==this.hallKey){this.hallKey=o;let e=[],t=new Map(i.map(e=>[e.id,e]));for(let n of this.drawn){let r=t.get(n.id),i=n.cells,a=i.length/4;if(!r||r.waiting<1||!a||!n.room)continue;let o=Math.min(a,Math.max(1,Math.round(a*r.waiting/n.room))),s=[];for(let e=0;e<a;e++)r.spill.has(i[e*4+2])&&s.push(e);for(let e=0;e<a&&s.length<o;e++)r.spill.has(i[e*4+2])||s.push(e);let c=2*n.perM;for(let t=0;t<o&&t<s.length;t++){let a=s[t]*4;e.push(i[a],i[a+1],n.ux*c,n.uy*c,c,+!!r.full,0,0)}}if(this.cellCount=e.length/8,this.cellCount){let t=this.gl;t.bindBuffer(t.ARRAY_BUFFER,this.cellBuf),t.bufferData(t.ARRAY_BUFFER,new Float32Array(e),t.DYNAMIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,null)}}if(!this.cellCount)return;let s=this.gl,c=tc();s.useProgram(this.cellProg),G(s,this.cu,e),s.uniform2f(this.cu.u_viewport,t[0],t[1]),s.uniform3fv(this.cu.u_rgb,U(c.walkers)),s.uniform3fv(this.cu.u_bad,U(fe)),s.uniform1f(this.cu.u_dpr,n),s.uniform1f(this.cu.u_alpha,1),s.bindVertexArray(this.cellVao),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,this.cellCount),s.bindVertexArray(null)}drawSelected(e,t,n,r,i,a){if(!e.size||i<Nl||this.off)return;let o=this.gl,s=n[0]/r,c=n[1]/r,l=this.xu,u=Rl()*sn(i)/2,d=u+2+6+1;for(let i of this.drawn){if(!i.members.some(t=>e.has(t)))continue;let f=Math.min(zl,i.corners.length/2),p=1/0,m=1/0,h=-1/0,g=-1/0;for(let e=0;e<f;e++){let[n,r]=t(i.corners[2*e],i.corners[2*e+1]);if(!Number.isFinite(n+r))return;this.selPts[2*e]=n,this.selPts[2*e+1]=r,p=Math.min(p,n),h=Math.max(h,n),m=Math.min(m,r),g=Math.max(g,r)}p=Math.max(0,p-d),m=Math.max(0,m-d),h=Math.min(s,h+d),g=Math.min(c,g+d),!(h<=p||g<=m)&&(o.useProgram(this.selProg),o.uniform4f(l.u_bbox,p,m,h,g),o.uniform2f(l.u_css,s,c),o.uniform2fv(l.u_pts,this.selPts),o.uniform1i(l.u_n,f),o.uniform1f(l.u_dpr,r),o.uniform1f(l.u_height,n[1]),o.uniform3fv(l.u_ink,a),o.uniform1f(l.u_rim,u),o.uniform1f(l.u_outline,2),o.uniform1f(l.u_glow,6),o.drawArrays(o.TRIANGLE_STRIP,0,4))}}};function Ql([e,t],n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var $l=``;function eu(e){let t=e?e.map(e=>`${e.id}:${Math.round(e.waiting)}`).join(`,`):``;t!==$l&&($l=t,Ol.value=new Map((e??[]).map(e=>[e.id,Math.round(e.waiting)])))}var tu=new Float64Array(6);function nu(e,t,n){let r=e.camMatrix;if(!r)return null;let i=0,a=0;if(e.globe){let r=e.screenToLocal(t,n);if(!r)return null;[i,a]=r}else if(r[3]!==0||r[7]!==0)return null;let o=1e3,s=tu;e.toScreenInto(i,a,s,0),e.toScreenInto(i+o,a,s,2),e.toScreenInto(i,a+o,s,4);let c=(s[2]-s[0])/o,l=(s[3]-s[1])/o,u=(s[4]-s[0])/o,d=(s[5]-s[1])/o,f=c*d-u*l,p=Math.min(Math.hypot(c,l),Math.hypot(u,d));if(!f||!Number.isFinite(f)||!(p>0))return null;let m=t-s[0],h=n-s[1];return[i+(d*m-u*h)/f,a+(c*h-l*m)/f,1.25/p]}var ru=new WeakMap,iu=new Int32Array(1024),au=new WeakMap,ou=new Uint8Array,su=new WeakMap;function cu(e,t,n=!1){let r=t.patch;if(e&&r&&e.serial===r.base)for(let[i,a,o,s]of[[`track`,e.track,t.track,r.track],[`lines`,e.lines,t.lines,r.lines]])$t(`net.grids.`+i,()=>{let e=ru.get(a.seg);if(!e||e.count!==a.count||ru.has(o.seg))return;let t=o.seg,r=An.carried(e.levels,s,()=>t,o.count);ru.set(t,{count:o.count,levels:r});let c=n?r.verify():[];c.length&&console.error(`T-1030 check: the ${i} pick grid carried over differs from one built anew at ${c.join(`, `)}`)})}function lu(e,t,n,r,i){let a=au.get(e);if(a&&a.count===t&&a.lx===n&&a.ly===r&&a.reach===i)return iu.length<a.m&&(iu=new Int32Array(a.idx.length)),iu.set(a.idx.subarray(0,a.m)),a.m;let o=ru.get(e);(!o||o.count!==t)&&ru.set(e,o={count:t,levels:new An(()=>e,t)});let s=o.levels,c=$t(`pick.level`,()=>s.for(i));if(!c)return-1;let l=0;c.near(n,r,i,e=>{if(l===iu.length){let e=new Int32Array(iu.length*2);e.set(iu),iu=e}iu[l++]=e});let u=0;if(l*32>t){ou.length<t&&(ou=new Uint8Array(t));for(let e=0;e<l;e++)ou[iu[e]]=1;for(let e=t-1;e>=0;e--)ou[e]&&(ou[e]=0,iu[u++]=e)}else{let e=iu.subarray(0,l).sort().reverse();for(let t=0;t<l;t++)(!u||e[t]!==e[u-1])&&(e[u++]=e[t])}return au.set(e,{count:t,lx:n,ly:r,reach:i,m:u,idx:iu.slice(0,u)}),u}var uu=16/32767,du=64/32767,fu=new WeakMap;function pu(e,t,n,r,i,a,o,s=0,c,l,u=0,d){let f=Math.sqrt(a),p=tu,m=nu(e,r,i);if(!m&&e.globe)return[-1,a];let h=m?m[0]:0,g=m?m[1]:0,_=m?m[2]:0,v=o&&s>0&&o.length>=n*6?o:null,y=v?e.renderer.bandMPx:0,b=0;if(v){let e=fu.get(v);if(!e){let t=0,n=0;for(let e=0;e<v.length;e+=6)t=Math.max(t,Math.abs(v[e]),Math.abs(v[e+1])),n=Math.max(n,Math.abs(v[e+4]),Math.abs(v[e+5]));fu.set(v,e=[t*uu,n*du])}b=e[0]+e[1]*y/s}let x=null,S=0,C=hc.get(t),w=-1,T=1/0;if(d)x=d,S=d.length;else if(m){let e=0;if(l&&u){let t=su.get(l);if(t!==void 0)e=t;else{for(let t=0;t<l.length;t++)l[t]>e&&(e=l[t]);su.set(l,e)}}S=lu(t,n,h,g,(Math.max(f,.5*e*u)+b*s+1)*_),S>=0&&(x=iu)}for(let o=x?0:n-1,d=x?S:-1;o!==d;o+=x?1:-1){let n=x?x[o]:o;if(c&&!c(n)||C?.(n))continue;let d=l&&u?Math.max(f,.5*l[n]*u):f,b=d+1,S=v?v[n*6]*uu*s+v[n*6+4]*du*y:0,E=v?v[n*6+1]*uu*s+v[n*6+5]*du*y:0,D=Math.max(Math.abs(S),Math.abs(E));if(m){let e=(b+D)*_,r=t[n*4],i=t[n*4+1],a=t[n*4+2],o=t[n*4+3];if(r>h+e&&a>h+e||r<h-e&&a<h-e||i>g+e&&o>g+e||i<g-e&&o<g-e)continue}e.toScreenInto(t[n*4],t[n*4+1],p,0),e.toScreenInto(t[n*4+2],t[n*4+3],p,2);let O=p[0],k=p[1],A=p[2],j=p[3],M=b+D;if(O>r+M&&A>r+M||O<r-M&&A<r-M||k>i+M&&j>i+M||k<i-M&&j<i-M)continue;let N=A-O,P=j-k;if(D){let e=Math.hypot(N,P)||1;O+=P/e*S,k+=-N/e*S,A+=P/e*E,j+=-N/e*E,N=A-O,P=j-k}let F=N*N+P*P,ee=F?Math.max(0,Math.min(1,((r-O)*N+(i-k)*P)/F)):0,I=(O+ee*N-r)**2+(k+ee*P-i)**2;if(!v){if(I<Math.max(a,d*d))return[n,I];continue}let te=.5*u*(l?l[n]:1)*(1-Math.min(1,s/Math.max(u,1e-9))*(v[n*6+2]+v[n*6+3])/65534);if(I<=te*te)return[n,I,!0];I<Math.max(a,d*d)&&I<T&&(w=n,T=I)}return w>=0?[w,T]:[-1,a]}function mu(e,t,n,r,i){let a=e.renderer.net;if(!a||!e.camMatrix||!e.renderer.slotPx)return[];let o=Math.max(7,e.renderer.laneReachPx),s=o*o+1,c=a.lines,l=e.renderer.lineWidths,u=e.renderer.slotPx,d=[];r?.kind===`line`&&d.push(e=>String(c.colour[e])===r.line),e.renderer.hasBlueprint&&d.push(e=>!!(c.flags[e]&1)),d.push(()=>!0);let f=[],p=e.renderer.pickBandPx;for(let r of d)for(;f.length<i;){let[i,,a]=pu(e,c.seg,c.count,t,n,s,e.renderer.pickBand,p,e=>r(e)&&!f.includes(String(c.colour[e])),l,u);if(i<0||p>0&&f.length>0&&!a)break;f.push(String(c.colour[i]))}if(e.renderer.buses.any&&f.length<i)for(let r of e.renderer.buses.linesAt(e,t,n,i-f.length,e=>f.includes(String(e))))f.push(String(r));return f}var hu=16,gu=new WeakMap;function _u(e){let t=gu.get(e);return t||gu.set(e,t=vu(e)),t}function vu(e){let t=e.lineTable,n=e.samples,r=t.length/4,i=e=>Math.max(1,Math.ceil((e-1)/hu)),a=0;for(let e=0;e<r;e++)a+=i(Math.max(1,t[e*4+1]));let o=new Int32Array(r+1),s=new Float32Array(a*4),c=0;for(let i=0;i<r;i++){o[i]=c;let r=t[i*4],a=Math.max(1,t[i*4+1]);for(let t=0;t===0||t*hu<a-1;t++){let i=1/0,o=1/0,l=-1/0,u=-1/0;for(let s=t*hu;s<=Math.min(a-1,(t+1)*hu);s++){let t=n[(r+s)*2],c=n[(r+s)*2+1];t<i&&(i=t),t>l&&(l=t),c<o&&(o=c),c>u&&(u=c);let d=s<a-1?e.sampleBend?.[r+s]??0:0,f=d%32,p=(d-f)/32;for(let a=1;a<=f&&e.bends;a++){let d=a/(f+1),m=t+(n[(r+s+1)*2]-t)*d+e.bends[(p+a-1)*2],h=c+(n[(r+s+1)*2+1]-c)*d+e.bends[(p+a-1)*2+1];m<i&&(i=m),m>l&&(l=m),h<o&&(o=h),h>u&&(u=h)}}s[c*4]=i,s[c*4+1]=o,s[c*4+2]=l,s[c*4+3]=u,c++}}return o[r]=c,{first:o,box:s,mark:new Uint8Array(c)}}function yu(e,t,n,r){let i=_u(e),a=i.box,o=i.mark;for(let e=0;e<o.length;e++)o[e]=+(a[e*4]-r<=t&&a[e*4+2]+r>=t&&a[e*4+1]-r<=n&&a[e*4+3]+r>=n);return i}function bu(t,n,r,i,a){let o=a-i;if(o<0||!t.meta[r*4+1])return!1;let s=L(r);if(s*4+3>=t.lineTable.length)return!0;let{geo:c,d:l}=Pn(t,r,e(t,r,o)),u=t.lineTable[c*4+1],d=t.lineTable[c*4+2],f=t.lineTable[c*4+3],p=n.first[c],m=n.first[c+1]-p;if(!(f>0)||u<2)return n.mark[p]===1;let h=Math.max(1,st(t.lineCars?.[s]??8))*20+30,g=e=>Math.min(m-1,Math.floor(Math.min(Math.floor(Math.max(0,Math.min(d,e))/f),u-2)/hu));for(let e=g(l-h),t=g(l+h);e<=t;e++)if(n.mark[p+e])return!0;return!1}var xu=new WeakMap;function Su(e){let t=xu.get(e.flags);if(t)return t;let n=[];for(let t=e.count-1;t>=0;t--)e.flags[t]&1&&n.push(t);return xu.set(e.flags,t=Int32Array.from(n)),t}function Cu(e,t,n){let r=e.renderer.net;if(!r||!e.camMatrix)return-1;let i=Math.max(7,e.renderer.laneReachPx),a=i*i+1,[o]=e.renderer.hasBlueprint?pu(e,r.track.seg,r.track.count,t,n,a,void 0,0,void 0,null,0,Su(r.track)):[-1];return o<0&&([o]=pu(e,r.track.seg,r.track.count,t,n,a)),o>=0?r.track.edge[o]:-1}function wu(e,t,n,r,i){let a=t.lines,o=[];for(let t=0;t<16;t++){let[t,s]=pu(e,a.seg,a.count,n,r,i,e.renderer.pickBand,e.renderer.pickBandPx,e=>!o.some(t=>t.num===a.colour[e]),e.renderer.lineWidths,e.renderer.slotPx);if(t<0)break;o.push({num:a.colour[t],i:t,d:s})}return o}function Tu(e,t){let n=e.map(e=>({...e,r:Math.sqrt(e.d),s:t?t(e.num,e.i):0})).sort((e,t)=>e.r-t.r||e.num-t.num),r=[];for(let e=0;e<n.length;){let t=e+1;for(;t<n.length&&n[t].r-n[e].r<=2;)t++;r.push(...n.slice(e,t).sort((e,t)=>t.s-e.s||e.num-t.num)),e=t}return r}var Eu=null,Du=6;function Ou(e,t,n,r,i,a,o){let s=Eu&&Eu.net===t?e.toScreen(Eu.x,Eu.y):null,c=s&&Math.hypot(n-s[0],r-s[1])<=Du?Eu:null,l=c?a?.kind===`line`?c.order.findIndex(e=>String(e.num)===a.line):a?.kind===`track`&&a.edge===c.edge?c.order.length:-1:-1;if(c&&l>=0){let e=(l+1)%(c.order.length+ +(c.edge>=0));return e===c.order.length?{kind:`track`,edge:c.edge}:{kind:`line`,line:String(c.order[e].num)}}let u=Tu(wu(e,t,n,r,i),o),d=u.map(({num:e,i:t})=>({num:e,i:t}));if(e.renderer.busesShown)for(let t of e.renderer.buses.linesAt(e,n,r,16,e=>d.some(t=>t.num===e)))d.push({num:t,i:-1});if(d.length>1){let i=e.screenToLocal(n,r);Eu=i?{net:t,x:i[0],y:i[1],order:d,edge:u.length?t.lines.edge[u[0].i]:-1}:null;let o=a?.kind===`line`?d.findIndex(e=>String(e.num)===a.line):-1;return{kind:`line`,line:String(d[+(o===0)].num)}}Eu=null}function ku(e,t,n,r,i=null,a=!1,o){let s=e.renderer.net;if(!s||!e.camMatrix)return null;let c=Math.max(7,e.renderer.laneReachPx),l=c*c+1,u=e.renderer.stationAt(t,n,(t,n)=>e.toScreen(t,n),7);if(u>=0){let r=s.stationIds[u];if(a&&i?.kind===`station`&&i.station===r){let[i]=pu(e,s.track.seg,s.track.count,t,n,l),a=i>=0?s.track.edge[i]:-1;if(a>=0&&!H.peek()?.edges.some(e=>e.id===a&&(String(e.a)===r||String(e.b)===r)))return{kind:`track`,edge:a}}return{kind:`station`,station:r}}if(r&&!e.renderer.trainsHidden){let r=Ot.now(),a=e.renderer,o=a.trips,c=i?.kind===`train`?a.tripIndex(i.profile,i.dep-a.tripsEpoch):-1,l=nu(e,t,n),u=l?yu(s,l[0],l[1],(Math.sqrt(50)+1)*l[2]+3*a.laneShiftM+a.passShiftM+a.bandReach*a.bandShiftM+32*a.bandOn+1):null;for(let i=a.tripCount-(c>=0?0:1);i>=0;i--){let l=i===a.tripCount?c:i;if(i<a.tripCount&&l===c)continue;let d=o[l*2],f=o[l*2+1]+a.tripsEpoch,p=f+a.tripLag(l);if(u&&!bu(s,u,d,p,r)||q.lines.has(L(d)))continue;let m=bt(s,d,p,r,a.tripEnds?a.tripEnds[l]+a.tripsEpoch:-1/0,a.laneShiftM,a.bandShiftM,a.sampleBand,a.bandOn,a.passShiftM,a.tripBays??void 0,l*4);if(!m||a.tripOnOffLevel(m))continue;if(a.detailedTrains){let r=Math.max(1,st(s.lineCars?.[m.line]??8));for(let i=0;i<r;i++){let r=Zt(s,m,i),[a,o]=e.toScreen(...r.back),[c,l]=e.toScreen(...r.front),u=c-a,p=l-o,h=Math.hypot(u,p)||1,g=Math.max(0,Math.min(1,((t-a)*u+(n-o)*p)/(h*h)));if((a+g*u-t)**2+(o+g*p-n)**2<50)return{kind:`train`,line:String(m.line),profile:d,dep:f}}continue}let[h,g]=e.toScreen(m.x,m.y);if((h-t)**2+(g-n)**2<50)return{kind:`train`,line:String(m.line),profile:d,dep:f}}}let d=e.renderer.lineWidths,f=e.renderer.slotPx,p=e.renderer.pickBandPx,m=e.renderer.pickBand,[h,,g]=e.renderer.slotPx&&i?.kind===`line`?pu(e,s.lines.seg,s.lines.count,t,n,l,m,p,e=>String(s.lines.colour[e])===i.line,d,f):[-1,0],_=e.renderer.hasBlueprint,v=p>0&&!g?-1:h;if(v<0&&_&&e.renderer.slotPx&&([v]=pu(e,s.lines.seg,s.lines.count,t,n,l,m,p,void 0,d,f,Su(s.lines))),v<0&&_){let[r]=pu(e,s.track.seg,s.track.count,t,n,l,void 0,0,void 0,null,0,Su(s.track));if(r>=0)return{kind:`track`,edge:s.track.edge[r]}}v<0&&e.renderer.slotPx&&([v]=pu(e,s.lines.seg,s.lines.count,t,n,l,m,p,void 0,d,f));let y=v>=0?String(s.lines.colour[v]):null;if(y&&a){let r=Ou(e,s,t,n,l,i,o);if(r)return r}if(y&&(i?.kind!==`line`||i.line!==y))return{kind:`line`,line:y};for(let r=s.junctionIds.length-1;r>=0;r--){if(q.levels){let e=q.nodeLevel(s.junctionIds[r]);if(e!==void 0&&pc(e))continue}if(e.toScreenInto(s.junctions[r*2],s.junctions[r*2+1],tu,0),(tu[0]-t)**2+(tu[1]-n)**2<50)return{kind:`junction`,node:s.junctionIds[r]}}let[b]=pu(e,s.track.seg,s.track.count,t,n,l);if(b>=0)return{kind:`track`,edge:s.track.edge[b]};if(e.renderer.busesShown){let r=Au(e,t,n);if(r)return r;let c=e.renderer.buses.lineAt(e,t,n);if(c>=0)return a&&Ou(e,s,t,n,l,i,o)||{kind:`line`,line:String(c)}}if(y)return{kind:`line`,line:y};let x=e.renderer.lotAt(t,n,(t,n)=>e.toScreen(t,n));if(x>=0)return{kind:`station`,station:s.stationIds[e.renderer.lots.lots[x*10+8]]};let S=Xl(e,t,n),C=S&&kl.peek().get(S.id)?.[0];return C?{kind:`station`,station:C}:null}function Au(e,t,n){let r=e.renderer.buses.stopAt(e,t,n),i=H.peek();if(!r||r.id===void 0||r.id<0||!i)return null;let a=i.save.lines.find(e=>e.num===r.line),o=a&&i.lineStats[a.id]?.bus?.stops.find(e=>e.id===r.id);return o?o.station>=0?i.save.stations.some(e=>e.id===String(o.station))?{kind:`station`,station:String(o.station)}:null:{kind:`busStop`,stop:String(o.id),at:[o.lng,o.lat]}:null}function ju(e,t,n,r){let i=e.toScreen(t,n),a=e.toScreen(t+10*Math.cos(r),n-10*Math.sin(r)),o=a[0]-i[0],s=a[1]-i[1];return o||s?Math.atan2(s,o)*180/Math.PI:null}function Mu(e){return e===null?``:`linear-gradient(${(e+(u.peek()?180:0)).toFixed(1)}deg, #fff 50%, var(--c) 50%)`}function Nu(e){let t=e*Math.PI/180,n=u.peek()?1:-1,r=-Math.sin(t)*n,i=Math.cos(t)*n;return{x1:.5-.5*r,y1:.5-.5*i,x2:.5+.5*r,y2:.5+.5*i}}var Pu=class{moving;at=0;constructor(e){this.moving=e}due(){return!this.moving()||performance.now()-this.at>=100}done(){this.at=performance.now()}},Fu=class{crowds;dotCrowds;wait;dotWait;placed=null;hall=[];memberOf=null;at={t:NaN,board:null};any=!1;constructor(e){let t=Math.max(1,e);this.crowds=new Float32Array(t*4),this.wait=new Float32Array(t*2),this.dotCrowds=new Float32Array(t*2),this.dotWait=new Float32Array(t)}get stationOfQueue(){return this.placed?.station??null}update(e,t,n,r){if((!this.placed||this.placed.board!==t||this.placed.net!==e)&&(this.placed=Iu(e,t)),this.at.board===t&&Math.abs(n-this.at.t)<1)return this.any;let i=this.crowds,a=this.wait;i.fill(0),a.fill(0);let{station:o,side:s,sides:c}=this.placed,l=!1;for(let e=0;e<t.queueCount;e++){let r=o[e];if(r<0)continue;let i=ve(t,e,n),c=s[e]>0?0:1;a[r*2+c]+=i,i>=1&&(l=!0)}let u=e.buildings??[],d=this.membersOf(e),f=u.map(e=>({id:e.id,waiting:0,full:!1,spill:new Set,room:e.room,members:e.members.length})),p=t=>c[t]===3?Ge(e.stationLength?.[t]??0):2*Ge(e.stationLength?.[t]??0);for(let t=0;t<e.stationCount;t++){let e=d[t];if(e<0||!c[t])continue;let n=p(t),r=c[t]===3?Math.max(0,a[t*2]-n)+Math.max(0,a[t*2+1]-n):Math.max(0,a[t*2]+a[t*2+1]-n);r>0&&(f[e].waiting+=r,f[e].spill.add(t))}for(let e of f)e.full=e.waiting>=e.room;this.hall=f;for(let t=0;t<e.stationCount;t++){if(!c[t])continue;let n=Ge(e.stationLength?.[t]??0),r=d[t]>=0?f[d[t]].full:!0;if(c[t]===3)i[t*4]=Math.min(1,a[t*2]/n),i[t*4+1]=Math.min(1,a[t*2+1]/n),i[t*4+2]=i[t*4]>=1&&r?1:0,i[t*4+3]=i[t*4+1]>=1&&r?1:0;else{let e=Math.min(1,(a[t*2]+a[t*2+1])/(2*n)),o=e>=1&&r?1:0;i.set([e,e,o,o],t*4)}}let m=this.dotCrowds,h=this.dotWait;m.fill(0),h.fill(0);for(let t=0;t<e.stationCount;t++){if(!c[t])continue;let n=d[t];if(n>=0){let r=f[n].room/Math.max(1,f[n].members),o=c[t]===3?Math.max(a[t*2],a[t*2+1]):(a[t*2]+a[t*2+1])/2;m[t*2]=Math.min(1,o/(Ge(e.stationLength?.[t]??0)+r)),(i[t*4+2]>0||i[t*4+3]>0)&&(m[t*2+1]=1)}else m[t*2]=Math.max(i[t*4],i[t*4+1]),(i[t*4+2]>0||i[t*4+3]>0)&&(m[t*2+1]=1);h[t]=a[t*2]+a[t*2+1]}return r(i,m),this.at={t:n,board:t},this.any=l,l}membersOf(e){if(this.memberOf?.net===e)return this.memberOf.of;let t=new Int32Array(Math.max(1,e.stationCount)).fill(-1);return(e.buildings??[]).forEach((e,n)=>{for(let r of e.members)t[r]=n}),this.memberOf={net:e,of:t},t}queueShare(e,t){let n=this.placed;return!n||n.net!==t||e<0||e>=n.station.length||n.station[e]<0?null:this.crowds[n.station[e]*4+(n.side[e]>0?0:1)]}dot(e){return e<0||e>=this.dotWait.length?null:{waiting:this.dotWait[e],share:this.dotCrowds[e*2]}}};function Iu(e,t){let n=new Map;e.stationIds.forEach((e,t)=>n.set(Number(e),t));let r=new Int32Array(t.queueCount),i=new Int8Array(t.queueCount),a=new Uint8Array(Math.max(1,e.stationCount));for(let o=0;o<t.queueCount;o++){let s=o*12,c=n.get(t.queues[s])??-1;if(r[o]=c,c<0)continue;let l=t.queues[s+1],u=t.queues[s+2],d=t.queues[s+3],[f,p]=ie(e,l,d-5),[m,h]=ie(e,l,d+5),g=((m-f)*(e.stationAxis?.[c*2]??1)+(h-p)*(e.stationAxis?.[c*2+1]??0))*(u===1?-1:1)*(e.keep??1);i[o]=g>=0?1:-1,a[c]|=i[o]>0?1:2}return{station:r,side:i,sides:a,board:t,net:e}}var Lu=8,Ru=.35,zu=1.3,Bu=1,Vu=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform float u_time;
uniform float u_r;           // a box's white half width, device px
in vec4 a_path;              // from, to (local units)
in vec4 a_when;              // set off, arrival, riders, (line)
out vec2 v_p;
flat out float v_r;
void main() {
  float span = a_when.y - a_when.x;
  if (!(u_time >= a_when.x && u_time < a_when.y) || span <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 at = mix(a_path.xy, a_path.zw, (u_time - a_when.x) / span);
  v_r = u_r * clamp(sqrt(a_when.z / ${250 .toFixed(1)}), ${Ru.toFixed(2)}, ${zu.toFixed(2)});
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  v_p = corner * (v_r + 1.5);
  vec4 c = project(at);
  c.xy += v_p / (u_viewport * 0.5) * c.w;
  gl_Position = c;
}`,Hu=`#version 300 es
precision highp float;
uniform vec3 u_fill;
uniform vec3 u_rim;
uniform float u_rim_px;
in vec2 v_p;
flat in float v_r;
out vec4 o;
void main() {
  float d = length(v_p);
  float a = clamp(v_r + u_rim_px - d + 0.5, 0.0, 1.0);
  if (a <= 0.0) discard;
  vec3 c = mix(u_rim, u_fill, clamp(v_r - d + 0.5, 0.0, 1.0));
  o = vec4(c * a, a);
}`,Uu=class{gl;prog=null;u={};vao=null;pathBuf=null;whenBuf=null;count=0;data=new Float32Array;src={board:null,net:null};buildMs=0;init(e){if(this.gl=e,this.prog=_n(e,Vu,Hu,`transfer bubbles`),this.prog){this.u=B(e,this.prog,[...V,`u_viewport`,`u_time`,`u_r`,`u_fill`,`u_rim`,`u_rim_px`]),this.vao=e.createVertexArray(),this.pathBuf=e.createBuffer(),this.whenBuf=e.createBuffer(),e.bindVertexArray(this.vao);for(let[t,n]of[[`a_path`,this.pathBuf],[`a_when`,this.whenBuf]]){let r=e.getAttribLocation(this.prog,t);r<0||(e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array(4),e.DYNAMIC_DRAW),e.enableVertexAttribArray(r),e.vertexAttribPointer(r,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(r,1))}e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}}sync(e,t,n){if(e===this.src.board&&t===this.src.net)return;this.src={board:e,net:t};let r=performance.now(),i=0,a=new Float32Array,o=new Float32Array(4),s=new Float32Array(4);if(e&&t&&n&&e.pulseFrom.length===e.pulses.length){let r=new Map;t.stationIds.forEach((e,t)=>r.set(Number(e),t));let c=t.stations,l=t.stationShape,u=e=>c[e*3]+(l?.[e*4]??0),d=e=>c[e*3+1]+(l?.[e*4+1]??0),f=e.pulses,p=e.pulseFrom,m=e.queues,h=new Int32Array(f.length/2).fill(-1);for(let t=0;t<e.queueCount;t++){let e=n[t];if(e<0)continue;let a=t*12,o=m[a+10],s=o+m[a+11];for(let t=o;t<s;t++){if(!(p[t*2+1]>=Bu)||!(f[t*2+1]>=1))continue;let n=r.get(p[t*2]);n!==void 0&&n!==e&&(h[t]=n,i++)}}a=new Float32Array(i*Lu),o=new Float32Array(Math.max(1,i)*4),s=new Float32Array(Math.max(1,i)*4);let g=0;for(let t=0;t<e.queueCount;t++){let e=n[t];if(e<0)continue;let r=t*12,i=m[r+10],c=i+m[r+11];for(let t=i;t<c;t++){let n=h[t];if(n<0)continue;let i=p[t*2+1],c=g*Lu,l=g*4;a[c]=o[l]=u(n),a[c+1]=o[l+1]=d(n),a[c+2]=o[l+2]=u(e),a[c+3]=o[l+3]=d(e),a[c+4]=s[l]=f[t*2]-i,a[c+5]=s[l+1]=f[t*2],a[c+6]=s[l+2]=f[t*2+1],a[c+7]=s[l+3]=m[r+1],g++}}}this.data=a,this.count=i;let c=this.gl;c&&this.pathBuf&&this.whenBuf&&(c.bindBuffer(c.ARRAY_BUFFER,this.pathBuf),c.bufferData(c.ARRAY_BUFFER,o,c.DYNAMIC_DRAW),c.bindBuffer(c.ARRAY_BUFFER,this.whenBuf),c.bufferData(c.ARRAY_BUFFER,s,c.DYNAMIC_DRAW),c.bindBuffer(c.ARRAY_BUFFER,null)),this.buildMs=performance.now()-r}get size(){return this.count}draw(e,t,n,r,i,a,o){if(!this.count||!this.prog)return;let s=this.gl,c=this.u;s.useProgram(this.prog),G(s,c,e),s.uniform2f(c.u_viewport,t[0],t[1]),s.uniform1f(c.u_time,n),s.uniform1f(c.u_r,r),s.uniform3fv(c.u_fill,i),s.uniform3fv(c.u_rim,a),s.uniform1f(c.u_rim_px,o),s.bindVertexArray(this.vao),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,this.count),s.bindVertexArray(null),this.last={m:Array.from(e.m),t:n,r,w:t[0],h:t[1]}}last=null;hide(){this.last=null}at(e,t){let n=this.last,r=this.data;if(!n||!this.count)return null;let i=n.m,a=e*n.w,o=t*n.h,s=null,c=1/0;for(let e=0;e<this.count;e++){let t=e*Lu,l=r[t+4],u=r[t+5];if(!(n.t>=l&&n.t<u))continue;let d=(n.t-l)/(u-l),f=r[t]+(r[t+2]-r[t])*d,p=r[t+1]+(r[t+3]-r[t+1])*d,m=i[0]*f+i[4]*p+i[12],h=i[1]*f+i[5]*p+i[13],g=i[3]*f+i[7]*p+i[15],_=(m/g+1)/2*n.w,v=(1-h/g)/2*n.h,y=n.r*Math.max(Ru,Math.min(zu,Math.sqrt(r[t+6]/250)))+2,b=Math.hypot(_-a,v-o);b<=y&&b<c&&(c=b,s={riders:r[t+6],line:r[t+7]})}return s}},Wu=.45,Gu=1.4,Ku=.6,qu=.75,Ju=1,Yu=.3,Xu=16,Zu=1.15,Qu=1.5,$u=2.6,ed=1,td=2,nd=4,rd=3.2,id=.6,ad=8,od=16,sd=.4,cd=`0.3`,ld=1.5,ud=4.5,dd=.5,fd=16,pd=32,md=`vec3(0.663, 0.804, 0.953)`,hd=12,gd=4,_d=1.5,vd=64,yd=128,bd=1,xd=1,Sd=5,Cd=40,wd=.8,Td=3,Ed=50,Dd=9,Od=`#version 300 es
precision highp float;
precision highp int;
${W}
uniform vec2 u_viewport;
uniform float u_width;       // device px across (the corridor's edge in pass 2)
uniform float u_add;         // the casing beyond the line, device px (pass 0)
uniform float u_extra;       // added to the selected line
uniform int u_pass;          // 0 casing, 1 colour, 2 corridor outline (drawn three times, see draw())
uniform int u_sel;
uniform int u_hot;
uniform int u_lit[${Xu}];   // T-2993: lines the bus tool's route will change with, u_lit_n of them
uniform int u_lit_n;
uniform int u_only;          // -1 every line, -2 the selected line, -3 the dashed transfer lines and connectors alone (drawn last, over the lines), else that line only
uniform float u_dim;
uniform float u_alpha;       // the corridor's
uniform vec3 u_casing_rgb;
uniform vec3 u_rail_rgb;
uniform float u_rail;        // a blueprint's rail beyond the colour, device px a side
uniform float u_px_per_unit; // device px a local unit spans
in vec4 a_seg;
in vec4 a_info;
in float a_w;                // T-2274: the Traffic view's width by riders, a share of the line's own
in float a_col;              // T-2452: the Speed or Profit view's colour packed as a_info.z; -1 the line's own, -2 plain track
uniform vec3 u_track_rgb;
uniform float u_xfer;        // T-2982: 1 draws the transfer lines (colour pass only)
uniform float u_xfer_w;      // their width, device px
uniform vec3 u_xfer_rgb;
uniform float u_xfer_alpha;
uniform int u_lit_links[${fd}]; // T-3890: the connectors lit (a transfer line's place in linkStops, its a_info.z)
uniform int u_lit_links_n;
uniform int u_no_bp;         // 1: blueprint pieces are not drawn (Settings' Show blueprints)
uniform int u_lane_kind;     // T-3944: pass 5 draws the blueprint's new lanes (0), the constructed ones (1) or the blueprint's free ones (2)
uniform vec3 u_lane_rgb;     // the constructed lanes' border
uniform float u_lane_edge;   // the new lanes' band's edge in the rail's colour, device px
uniform float u_lane_period; // their dash and gap, device px
uniform float u_lane_in;     // with no stencil, the band's inner edge as a width beyond the line's own; under -1e5 with one
out vec3 v_color;
flat out float v_in;         // T-3944: half that width, device px; -1 for none
flat out float v_edge;       // the band's edge, device px, where it has one (the new lanes'), else 0
out float v_alpha;
out vec4 v_cap;
out float v_dash;            // T-2194: device px along a ferry's route, -1 elsewhere
flat out float v_period;
void main() {
  int id = int(a_info.x + 0.5);
  int flags = int(a_info.y + 0.5);
  bool bp = (flags & ${ed}) != 0;
  bool mute = (flags & ${od}) != 0;
  bool sel = id == u_sel && !mute;
  bool lit = false;
  for (int k = 0; k < ${Xu}; k++) if (k < u_lit_n && u_lit[k] == id) lit = true;
  bool xfer = (flags & ${ad}) != 0;
  bool lane = (flags & ${vd}) != 0;
  if ((u_only >= 0 && id != u_only) || (u_only == -2 && (!sel || xfer)) || (u_only == -3 && !xfer) || (xfer && u_only != -3) || (u_pass == 2 && (flags & 30) != 0)
      || (xfer && (u_pass != 1 || u_xfer < 0.5)) || (u_no_bp == 1 && bp) || (lane != (u_pass == 5)) || (lane && u_lane_kind != (!bp ? 1 : (flags & ${yd}) != 0 ? 2 : 0))) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  bool hotLink = false;
  if (xfer && a_info.z >= 0.0) for (int k = 0; k < ${fd}; k++) if (k < u_lit_links_n && u_lit_links[k] == int(a_info.z + 0.5)) hotLink = true;
  bool paint = u_pass == 1 && !bp && !xfer && !mute;
  float p = paint && a_col >= 0.0 ? a_col : a_info.z;
  vec3 own = vec3(floor(p / 65536.0), mod(floor(p / 256.0), 256.0), mod(p, 256.0)) / 255.0;
  vec3 col = mute ? mix(own, u_xfer_rgb, ${cd}) : paint && a_col < -1.5 ? u_track_rgb : own;
  float w = xfer ? u_xfer_w : u_pass < 2 ? u_width * a_w + (u_pass == 0 ? u_add : 0.0) + (sel || lit ? u_extra : 0.0)
    : lane ? u_width * a_w + u_add + (sel || lit ? u_extra : 0.0) : u_width;
  if (u_pass == 0 && bp) w += 2.0 * u_rail;
  float faint = 1.0;
  if (u_pass < 2) {
    // thinner than a pixel (zoomed far out): a pixel wide and fainter, as the rail strokes are
    faint = clamp(w, 0.05, 1.0);
    w = max(w, 1.0);
  }
  float along = float(gl_VertexID & 1);
  float side = gl_VertexID < 2 ? -1.0 : 1.0;
  vec4 c0 = project(a_seg.xy);
  vec4 c1 = project(a_seg.zw);
  vec2 half_vp = u_viewport * 0.5;
  vec2 s0 = c0.xy / c0.w * half_vp;
  vec2 s1 = c1.xy / c1.w * half_vp;
  vec2 dir = s1 - s0;
  float len = length(dir);
  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec4 c = along < 0.5 ? c0 : c1;
  vec2 off = nrm * side * w * 0.5 + dir * (along * 2.0 - 1.0) * w * 0.5;
  c.xy += off / half_vp * c.w;
  gl_Position = c;
  float ext = (along * 2.0 - 1.0) * w * 0.5, ua = along * len + ext;
  v_cap = vec4(ua, len - ua, side * w * 0.5, w * 0.5);
  v_in = lane && u_lane_in > -1e5 ? 0.5 * (u_width * a_w + u_lane_in + (sel || lit ? u_extra : 0.0)) : -1.0;
  v_period = lane ? u_lane_period : xfer ? max(${ud.toFixed(1)} * w, 5.0) : max(${rd.toFixed(1)} * w, 6.0);
  v_dash = (u_pass == 1 && (flags & 10) != 0) || (lane && (!bp || (flags & ${yd}) != 0)) ? a_info.w * u_px_per_unit + ua : -1.0;
  v_alpha = faint * (u_pass == 2 ? u_alpha : (sel ? 1.0 : mute ? ${sd} : u_dim)) * (xfer ? (hotLink ? 1.0 : u_xfer_alpha) : 1.0);
  v_edge = lane && u_lane_kind == 0 ? u_lane_edge : 0.0;
  if (lane) v_color = u_lane_kind == 0 ? ${md} : u_lane_kind == 2 ? u_rail_rgb : u_lane_rgb;
  else if (u_pass == 0) v_color = bp ? u_rail_rgb : u_casing_rgb;
  else if (xfer) v_color = u_xfer_rgb;
  else {
    v_color = col;
    if (u_pass == 1) {
      if (bp) v_color = mix(v_color, vec3(1.0), 0.45);
      if (id == u_hot || lit) v_color = mix(v_color, vec3(1.0), ${Yu});
    }
  }
}`,kd=`#version 300 es
precision highp float;
in vec3 v_color;
in float v_alpha;
in vec4 v_cap;
in float v_dash;
flat in float v_period;
flat in float v_in;
flat in float v_edge;
uniform vec3 u_rail_rgb;
out vec4 o;
void main() {
  float past = -min(v_cap.x, v_cap.y);
  if (v_in > 0.0 && (past > 0.0 ? length(vec2(past, v_cap.z)) : abs(v_cap.z)) < v_in) discard;
  float a = past > 0.0 ? clamp(0.5 - (length(vec2(past, v_cap.z)) - v_cap.w), 0.0, 1.0) * v_alpha : v_alpha;
  if (v_dash >= 0.0) {
    // a ferry's dash, its ends softened over a pixel
    float f = mod(v_dash, v_period), on = ${id.toFixed(2)} * v_period;
    a *= clamp(min(f, on - f) + 0.5, 0.0, 1.0);
  }
  if (a <= 0.0) discard;   // the stencil passes must not mark a cap's empty corners
  vec3 col = v_color;
  // T-3944: the new lanes' band takes the rail's colour along its outer edge
  if (v_edge > 0.0) col = mix(col, u_rail_rgb, clamp((past > 0.0 ? length(vec2(past, v_cap.z)) : abs(v_cap.z)) - (v_cap.w - v_edge) + 0.5, 0.0, 1.0));
  o = vec4(col * a, a);
}`,Ad=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform vec2 u_r;            // a ring's outer radius and an end's half side, device px
uniform vec3 u_rail_rgb;
uniform float u_rings;       // 0: the ends only
uniform float u_keep;        // T-3297: 1 where buses keep right, -1 left
uniform int u_lit_stops[${pd}]; // T-3890: the stops lit (their places in the stops' buffer), u_lit_stops_n of them
uniform int u_lit_stops_n;
uniform int u_no_bp;         // 1: blueprint stops are not drawn
uniform int u_base;          // the first stop this pass draws, in that buffer
in vec4 a_stop;              // x, y, 1 a ring + 2 a blueprint's, the colour packed
in vec2 a_way;               // the local direction a one-way stop's buses go, else 0
out vec2 v_p;
flat out vec2 v_nrm;         // T-3147: the side of the way buses keep to (u_keep, T-3297), clip space; 0 for both ways
flat out vec3 v_color;
flat out float v_end;
flat out float v_r;
void main() {
  int code = int(a_stop.z + 0.5);
  bool ring = (code & 1) != 0, bp = (code & 2) != 0;
  if (u_no_bp == 1 && bp) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (ring && u_rings < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float r = ring ? u_r.x : u_r.y;
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  vec2 off = corner * (r + 2.0);
  vec4 c = project(a_stop.xy);
  vec4 c0 = c;
  c.xy += off / (u_viewport * 0.5) * c.w;
  gl_Position = c;
  v_p = off;
  v_r = r;
  v_end = ring ? 0.0 : 1.0;
  v_nrm = vec2(0.0);
  if (ring && dot(a_way, a_way) > 0.0) {
    vec4 c1 = project(a_stop.xy + a_way);
    vec2 d = (c1.xy / c1.w - c0.xy / c0.w) * (u_viewport * 0.5);
    if (length(d) > 1e-6) { d = normalize(d); v_nrm = vec2(d.y, -d.x) * u_keep; }
  }
  float p = a_stop.w;
  v_color = bp ? u_rail_rgb : vec3(floor(p / 65536.0), mod(floor(p / 256.0), 256.0), mod(p, 256.0)) / 255.0;
  for (int k = 0; k < ${pd}; k++) if (k < u_lit_stops_n && u_lit_stops[k] == gl_InstanceID + u_base) v_color = mix(v_color, vec3(1.0), ${Yu});
}`,jd=`#version 300 es
precision highp float;
uniform vec3 u_fill;
uniform float u_rim;         // device px
in vec2 v_p;
flat in vec2 v_nrm;
flat in vec3 v_color;
flat in float v_end;
flat in float v_r;
out vec4 o;
void main() {
  float d;
  if (v_end > 0.5) {
    float cr = 0.36 * v_r;       // the bus bullet's corner share of the side (BUS_CORNER, ui/bullet.ts) x 2
    vec2 q = abs(v_p) - vec2(v_r - cr);
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - cr;
  } else d = length(v_p) - v_r;
  float cover = clamp(0.5 - d, 0.0, 1.0);
  if (cover <= 0.0) discard;
  vec3 fillc = u_fill;
  if (v_nrm != vec2(0.0)) fillc = mix(u_fill, v_color, clamp(dot(v_p, v_nrm) + 0.5, 0.0, 1.0));
  vec3 c = mix(fillc, v_color, clamp(d + u_rim + 0.5, 0.0, 1.0));
  o = vec4(c * cover, cover);
}`,Md=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform vec3 u_size;         // the route's half width, the arrow's half width, its casing, device px
uniform float u_every;       // every this many-th arrow is drawn
uniform float u_m_px;        // device px a ground metre spans
uniform float u_clear;       // device px from a stop's middle an arrow's back keeps clear of
uniform int u_sel;
uniform int u_hot;
uniform float u_dim;
uniform int u_no_bp;         // 1: blueprint arrows are not drawn
in vec4 a_arrow;             // x, y, direction
in vec4 a_arrow2;            // colour packed, line, its place in its line's arrows, metres to its nearest stop
in float a_bp;
out vec2 v_p;
flat out vec3 v_color;
flat out float v_alpha;
void main() {
  float w = u_size.y, l = 0.8 * w, t = 2.0 * u_size.x;   // a chevron stroked as thick as the route
  if ((u_no_bp == 1 && a_bp > 0.5) || mod(a_arrow2.z, u_every) > 0.5 || a_arrow2.w * u_m_px < u_clear + 0.5 * l) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 c0 = project(a_arrow.xy);
  vec4 c1 = project(a_arrow.xy + a_arrow.zw);
  vec2 half_vp = u_viewport * 0.5;
  vec2 dir = c1.xy / c1.w * half_vp - c0.xy / c0.w * half_vp;
  dir = length(dir) > 1e-6 ? normalize(dir) : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec2 p = corner * (vec2(0.5 * (l + t), w + 0.5 * t) + u_size.z + 1.0);
  c0.xy += (dir * p.x + nrm * p.y) / half_vp * c0.w;
  gl_Position = c0;
  v_p = p;
  int id = int(a_arrow2.y + 0.5);
  float q = a_arrow2.x;
  vec3 col = vec3(floor(q / 65536.0), mod(floor(q / 256.0), 256.0), mod(q, 256.0)) / 255.0;
  if (a_bp > 0.5) col = mix(col, vec3(1.0), 0.45);
  if (id == u_hot) col = mix(col, vec3(1.0), ${Yu});
  v_color = col;
  v_alpha = id == u_sel ? 1.0 : u_dim;
}`,Nd=`#version 300 es
precision highp float;
uniform vec3 u_size;
uniform vec3 u_casing_rgb;
in vec2 v_p;
flat in vec3 v_color;
flat in float v_alpha;
out vec4 o;
void main() {
  float w = u_size.y, l = 0.8 * w, t = 2.0 * u_size.x;
  // a chevron, its point ahead, its stroke as thick as the route
  vec2 q = vec2(v_p.x, abs(v_p.y));
  vec2 pa = q - vec2(0.5 * l, 0.0), ba = vec2(-l, w);
  float d = length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - 0.5 * t;
  float body = clamp(0.5 - d, 0.0, 1.0);
  // its casing only off the route, whose own casing is under it
  float rim = q.y > u_size.x ? clamp(0.5 - (d - u_size.z), 0.0, 1.0) : body;
  float a = rim * v_alpha;
  if (a <= 0.0) discard;
  o = vec4(mix(u_casing_rgb, v_color, body / max(rim, 1e-3)) * a, a);
}`,Pd=.45,Fd=e=>{let[t,n,r]=Fn(e);return t*65536+n*256+r},Id=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),Ld=(e,t)=>e===t||e.size===t.size&&[...e].every(e=>t.has(e)),Rd=null;function zd(e){let t=Rd;if(t&&!wt()&&t.lines.length===e.length&&t.lines.every((t,n)=>t.line===e[n].line&&t.stops===e[n].stops))return t.out;let n=ln(e);return Rd={lines:e.map(e=>({line:e.line,stops:e.stops})),out:n},n}var Bd=new WeakMap;function Vd(e,t,n){let r=[],i=[],a=[],o=[];if(!n.ferry)for(let e of n.stops)r.push(e.lng,e.lat,e.kind),a.push(e.id),e.at&&(e.at[0]!==e.lng||e.at[1]!==e.lat)&&o.push(e.lng,e.lat,e.at[0],e.at[1]);for(let e of n.ferry?.ports??[])i.push(...e.landing,...e.berth);let s=n.ferry?n.ferry.ports.flatMap(e=>e.berth):n.stops.flatMap(e=>[e.lng,e.lat]),c=s.length/2,l=t.status===`running`&&Math.max(e.tph.high,e.tph.medium,e.tph.low)>0&&t.stopS.length===2&&t.stopS.every(e=>e.length===c);return{id:e.num,colour:e.colour,built:n.built,route:n.routeLL,street:n.streetLL,stops:r,stopIds:a,transfers:o,ferry:!!n.ferry,brt:!!n.brt,lanes:n.lanes??[],spurs:i,marks:s,stopS:l?t.stopS:null,oneWay:!!t.loop&&t.oneWay,ways:t.oneWayAt??{}}}var Hd=class{gl=null;segProg=null;stopProg=null;su={};pu={};segVao=null;stopVao=null;stationStopVao=null;arrowProg=null;au={};arrowVao=null;arrows=0;bufs=[];lines=[];version=0;transfers=0;links=0;walks=0;linkSrc=[];byId=new Map;built=null;onGpu=null;last=null;litList=new Int32Array(Xu);init(e){this.gl=e,this.segProg=kt(e,Od,kd),this.stopProg=kt(e,Ad,jd),this.su=B(e,this.segProg,[...V,`u_viewport`,`u_width`,`u_add`,`u_extra`,`u_pass`,`u_sel`,`u_hot`,`u_lit`,`u_lit_n`,`u_only`,`u_dim`,`u_alpha`,`u_casing_rgb`,`u_rail_rgb`,`u_rail`,`u_px_per_unit`,`u_track_rgb`,`u_xfer`,`u_xfer_w`,`u_xfer_rgb`,`u_xfer_alpha`,`u_lit_links`,`u_lit_links_n`,`u_lane_kind`,`u_lane_rgb`,`u_lane_period`,`u_lane_in`,`u_lane_edge`,`u_no_bp`]),this.pu=B(e,this.stopProg,[...V,`u_viewport`,`u_r`,`u_rail_rgb`,`u_rings`,`u_fill`,`u_rim`,`u_keep`,`u_lit_stops`,`u_lit_stops_n`,`u_base`,`u_no_bp`]),this.arrowProg=kt(e,Md,Nd),this.au=B(e,this.arrowProg,[...V,`u_viewport`,`u_size`,`u_every`,`u_m_px`,`u_clear`,`u_sel`,`u_hot`,`u_dim`,`u_casing_rgb`,`u_no_bp`]),this.arrowVao=e.createVertexArray(),this.segVao=e.createVertexArray(),this.stopVao=e.createVertexArray(),this.stationStopVao=e.createVertexArray(),this.bufs=[],this.onGpu=null}muted=-1;setMuted(e){return e!==this.muted&&(this.muted=e,this.built=null,this.version++,!0)}over=null;lastW=null;lastHide=new Set;setAhead(e){return!e&&!this.over?!1:(this.over=e,this.set(this.lastW,this.lastHide))}set(e,t=new Set){let n=this.lastW,r=this.lastHide,i=ni.peek();return this.lastW=e,this.lastHide=t,e&&n&&e!==n&&!this.over&&i===this.lastGroups&&Ld(t,r)&&_t(e)===_t(n)&&!this.drawnChanged(n,e)?(wt()&&this.rebuilt(e,t)&&console.error(`T-4150 check: the bus layer kept differs from a whole build`),!1):(this.lastGroups=i,this.rebuilt(e,t))}lastGroups=null;drawnChanged(e,t){let n=Vn(e,t);if(!n||n.links)return!0;for(let r of n.lines)if(e.lineStats[r]?.bus||t.lineStats[r]?.bus)return!0;let r=ni.peek();for(let[e,i]of n.stations.values()){if(e?.brt||i?.brt)return!0;let n=r?.of.get((i??e).id),a=n===void 0?void 0:r.members.get(n);if(a&&a.length>1&&a.some(e=>St(t).get(e)?.brt))return!0}return!1}rebuilt(e,t){let n=[],r=[];if(e){for(let r of e.save.lines){let i=e.lineStats[r.id],a=i?.bus;if(!a||a.routeLL.length<4||t.has(r.num))continue;let o=Bd.get(i);(!o||o.l!==r||wt())&&Bd.set(i,o={l:r,src:Vd(r,i,a)}),n.push({...o.src,transfers:o.src.transfers.slice()})}for(let[e,r]of this.over??[]){let i=n.findIndex(t=>t.id===e),a=i>=0?n[i]:null;if(!a&&r.colour===void 0||t.has(e))continue;let o={id:e,colour:r.colour??a.colour,built:a?.built??!1,route:r.route,street:[],stops:[],stopIds:[],transfers:[],ferry:!!r.ferry||!!a?.ferry,brt:a?.brt??!1,lanes:[],spurs:r.ferry?.spurs??[],marks:r.ferry?.marks??[],stopS:null,oneWay:!1,ways:{}};i>=0?n[i]=o:n.push(o)}let i=zd(e.save.lines.flatMap(t=>{let n=e.lineStats[t.id]?.bus;return n&&!n.ferry?[{line:t.num,stops:n.stops}]:[]})),a=new Map(n.map(e=>[e.id,e]));for(let e=0;e+4<i.length;e+=5)a.get(i[e])?.transfers.push(i[e+1],i[e+2],i[e+3],i[e+4]);for(let t of _t(e).links){let e=a.get(t.a.line),n=a.get(t.b.line);e&&n&&r.push({at:[t.a.lng,t.a.lat,t.b.lng,t.b.lat],lines:[t.a.line,t.b.line],stops:[t.a.id,t.b.id],bp:!e.built||!n.built,walk:t.walk})}for(let[t,n]of bn(e,ni.peek()?.members.values()??[]))r.push({at:[t.lng,t.lat,n.lng,n.lat],lines:[-2,-2],stops:[t.num,n.num],bp:!t.built||!n.built,walk:!0})}let i=this.lines,a=(e,t)=>e===t||!!e&&!!t&&e.length===t.length&&e.every((e,n)=>Id(e,t[n]));return this.linkSrc.length===r.length&&this.linkSrc.every((e,t)=>Id(e.at,r[t].at)&&Id(e.stops,r[t].stops)&&e.bp===r[t].bp)&&i.length===n.length&&i.every((e,t)=>{let r=n[t];return e.id===r.id&&e.route===r.route&&e.stopS===r.stopS&&e.lanes===r.lanes&&e.street===r.street&&e.stops===r.stops&&e.marks===r.marks&&e.spurs===r.spurs&&e.colour===r.colour&&e.built===r.built&&e.brt===r.brt&&e.oneWay===r.oneWay&&Id(e.transfers,r.transfers)||e.id===r.id&&e.colour===r.colour&&e.built===r.built&&e.brt===r.brt&&e.oneWay===r.oneWay&&Id(e.lanes,r.lanes)&&Id(e.route,r.route)&&Id(e.street,r.street)&&Id(e.stops,r.stops)&&Id(e.transfers,r.transfers)&&Id(e.spurs,r.spurs)&&Id(e.marks,r.marks)&&a(e.stopS,r.stopS)})?!1:(this.lines=n,this.linkSrc=r,this.links=r.filter(e=>!e.walk).length,this.walks=r.length-this.links,this.transfers=n.reduce((e,t)=>e+t.transfers.length/4,0),this.byId=new Map(n.map(e=>[e.id,e])),this.built=null,this.version++,!0)}get any(){return this.lines.length>0}has(e){return this.byId.has(e)}local(e){if(this.built&&this.built.a===e)return this.built;let t=this.linkSrc.length,n=0;for(let e of this.lines){t+=e.route.length/2-1+e.spurs.length/4+e.transfers.length/4,n+=e.street.length/2+e.stops.length/3;for(let n=0;n+1<e.lanes.length;n+=2+2*e.lanes[n+1])t+=Math.max(0,e.lanes[n+1]-1)}let r=new Float32Array(t*4),i=new Float32Array(t*4),a=[],o=[],c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=[],x=[],S=new Map,C=new Float64Array(t),w=new Map,T=0;for(let t of this.lines){let n=t.id===this.muted,E=Fd(t.colour),D=n?od|(t.ferry?td:0):(t.built?0:ed)|(t.ferry?td:0),O=t.built?0:2,k=NaN,A=NaN,j=0,M=0,N=T;for(let n=0;n+1<t.route.length;n+=2){let[a,o]=s(t.route[n],t.route[n+1],e);j+=o,n>0&&(r.set([k,A,a,o],T*4),i.set([t.id,D,E,M],T*4),C[T]=M,M+=Math.hypot(a-k,o-A),T++),k=a,A=o}w.set(t.id,[N,T-N]);for(let a=0;!n&&a+3<t.spurs.length;a+=4){let[n,o]=s(t.spurs[a],t.spurs[a+1],e),[c,l]=s(t.spurs[a+2],t.spurs[a+3],e);r.set([n,o,c,l],T*4),i.set([t.id,D&-3|nd,E,0],T*4),T++}S.set(t.id,be(j/(t.route.length/2),e));for(let r=0;!n&&r+1<t.street.length;r+=2){let[n,i]=s(t.street[r],t.street[r+1],e);a.push(n,i,1+O,E),c.push(t.id),m.push(-1),v.push(0,0)}for(let r=0;!n&&r+2<t.stops.length;r+=3){let n=t.stops[r+2],i=n===0||n===1&&(r===0||r+3>=t.stops.length),[S,C]=s(t.stops[r],t.stops[r+1],e),w=t.ways[String(t.stopIds[r/3])],T=!i&&w!==void 0?[Math.cos(w),-Math.sin(w)]:[0,0];i?((n===1?d:o).push(S,C,O,E),(n===1?p:l).push(t.id),(n===1?x:y).push(0,0),(n===1?_:h).push(t.stopIds[r/3])):((n===1?u:a).push(S,C,1+O,E),(n===1?f:c).push(t.id),(n===1?b:v).push(...T),(n===1?g:m).push(t.stopIds[r/3]))}}let E=T;for(let t of this.lines)for(let n=0;t.id!==this.muted&&n+3<t.transfers.length;n+=4){let[a,o]=s(t.transfers[n],t.transfers[n+1],e),[c,l]=s(t.transfers[n+2],t.transfers[n+3],e);r.set([a,o,c,l],T*4),i.set([t.id,ad,-1,0],T*4),T++}let D=[];for(let t of this.linkSrc){if(t.lines.includes(this.muted))continue;let[n,a]=s(t.at[0],t.at[1],e),[o,c]=s(t.at[2],t.at[3],e);r.set([n,a,o,c],T*4),i.set([-5,ad|(t.bp?ed:0),D.length/2,0],T*4),D.push(t.stops[0],t.stops[1]),T++}let O=T;for(let t of this.lines){if(t.id===this.muted)continue;let n=t.lanes,a=Fd(t.colour);for(let o=0;o+1<n.length;o+=2+2*n[o+1]){let c=n[o],l=n[o+1],u=vd|(c<2?ed:0)|(c===1?yd:0),d=0,f=0,p=0;for(let c=0;c<l;c++){let[l,m]=s(n[o+2+2*c],n[o+3+2*c],e);c>0&&(r.set([d,f,l,m],T*4),i.set([t.id,u,a,p],T*4),p+=Math.hypot(l-d,m-f),T++),d=l,f=m}}}let k=[];for(let t of this.lines){let n=w.get(t.id);if(!t.oneWay||!n||!n[1]||t.id===this.muted)continue;let i=S.get(t.id)??1,a=100*Dt*i,o=Fd(t.colour),c=n[0]+n[1]-1,l=C[c]+Math.hypot(r[c*4+2]-r[c*4],r[c*4+3]-r[c*4+1]),u=[];for(let n=0;n+1<t.marks.length;n+=2)u.push(s(t.marks[n],t.marks[n+1],e));for(let n=0;n+1<t.street.length;n+=2)u.push(s(t.street[n],t.street[n+1],e));for(let e=0;(e+.5)*a<l;e++){let s=(e+.5)*a,[c,l]=Kd(r,C,n,s),[d,f]=Kd(r,C,n,s-hd*i),[p,m]=Kd(r,C,n,s+hd*i),h=Math.hypot(p-d,m-f);if(!(h>0))continue;let g=1/0;for(let e of u)g=Math.min(g,Math.hypot(e[0]-c,e[1]-l));k.push(c,l,(p-d)/h,(m-f)/h,o,t.id,e,g/i,+!t.built)}}let A=(a.length+o.length+u.length+d.length)/4;return this.built={a:e,seg:r,info:i,count:T,pickCount:E,stops:Float32Array.from([...a,...o,...u,...d]),stopCount:A,plainCount:(a.length+o.length)/4,stopLine:Int32Array.from([...c,...l,...f,...p]),stopId:Int32Array.from([...m,...h,...g,..._]),stopWay:Float32Array.from([...v,...y,...b,...x]),stopEnd:Uint8Array.from([...c.map(()=>0),...l.map(()=>1),...f.map(()=>0),...p.map(()=>1)]),k:S,cum:C,range:w,stopAlong:new Map,arrows:new Float32Array(k),linkStops:D,laneFirst:O},this.built}upload(e){let t=this.gl;for(let e of this.bufs)t.deleteBuffer(e);this.bufs=[];let n=(e,n,r,i)=>{let a=t.createBuffer();this.bufs.push(a),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,e.length?e:new Float32Array(r),t.STATIC_DRAW);let o=t.getAttribLocation(i,n);o<0||(t.enableVertexAttribArray(o),t.vertexAttribPointer(o,r,t.FLOAT,!1,0,0),t.vertexAttribDivisor(o,1))};t.bindVertexArray(this.segVao),n(e.seg,`a_seg`,4,this.segProg),n(e.info,`a_info`,4,this.segProg),n(this.segWidths(e),`a_w`,1,this.segProg),this.wBuf=this.bufs[this.bufs.length-1],this.widthsFor=e,n(new Float32Array(e.count).fill(-1),`a_col`,1,this.segProg),this.cBuf=this.bufs[this.bufs.length-1],this.coloursFor=[e],t.bindVertexArray(this.stopVao),n(e.stops,`a_stop`,4,this.stopProg);let r=this.bufs[this.bufs.length-1];n(e.stopWay,`a_way`,2,this.stopProg);let i=this.bufs[this.bufs.length-1];t.bindVertexArray(this.stationStopVao);for(let[n,a,o]of[[`a_stop`,r,4],[`a_way`,i,2]]){let r=t.getAttribLocation(this.stopProg,n);r<0||(t.bindBuffer(t.ARRAY_BUFFER,a),t.enableVertexAttribArray(r),t.vertexAttribPointer(r,o,t.FLOAT,!1,0,e.plainCount*o*4),t.vertexAttribDivisor(r,1))}if(e.arrows.length){t.bindVertexArray(this.arrowVao);let n=t.createBuffer();this.bufs.push(n),t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,e.arrows,t.STATIC_DRAW);for(let[e,n,r]of[[`a_arrow`,4,0],[`a_arrow2`,4,4],[`a_bp`,1,8]]){let i=t.getAttribLocation(this.arrowProg,e);i<0||(t.enableVertexAttribArray(i),t.vertexAttribPointer(i,n,t.FLOAT,!1,36,r*4),t.vertexAttribDivisor(i,1))}}t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),this.onGpu=e}draw(e,t,n,r,i,a){if(this.last=null,!this.lines.length||!this.gl||!this.segProg)return;let o=this.gl,s=this.local(t);if(!s.count)return;this.onGpu!==s&&this.upload(s),this.widthsFor!==s&&this.wBuf&&(o.bindBuffer(o.ARRAY_BUFFER,this.wBuf),o.bufferData(o.ARRAY_BUFFER,this.segWidths(s),o.STATIC_DRAW),o.bindBuffer(o.ARRAY_BUFFER,null),this.widthsFor=s);let c=[s,a.paint,a.paint===`speed`?a.phases:null,a.paint===`speed`?a.meta:null,a.paint===`profit`?this.profit:null];this.cBuf&&(c.length!==this.coloursFor.length||c.some((e,t)=>e!==this.coloursFor[t]))&&(o.bindBuffer(o.ARRAY_BUFFER,this.cBuf),o.bufferData(o.ARRAY_BUFFER,this.segColours(s,a),o.STATIC_DRAW),o.bindBuffer(o.ARRAY_BUFFER,null),this.coloursFor=c);let l=a.wLine*Wu*(a.paint===`level`?Pd:1),u=this.su;o.useProgram(this.segProg),o.uniform1i(this.su.u_no_bp,+!!q.blueprints),G(o,u,e),o.uniform2f(u.u_viewport,n[0],n[1]),o.uniform1i(u.u_sel,a.sel),o.uniform1i(u.u_hot,a.hot),this.litList.fill(-1),a.lit.slice(0,Xu).forEach((e,t)=>this.litList[t]=e),o.uniform1iv(u.u_lit,this.litList),o.uniform1i(u.u_lit_n,Math.min(a.lit.length,Xu)),o.uniform1f(u.u_dim,a.dim),o.uniform1f(u.u_extra,a.wSel*Wu),o.uniform3fv(u.u_casing_rgb,a.casingRgb),o.uniform3fv(u.u_rail_rgb,a.rail),o.uniform3fv(u.u_track_rgb,a.trackRgb),o.uniform1f(u.u_rail,Math.max(1*i,a.railShare*l)),o.uniform1f(u.u_px_per_unit,R(r)*i),o.uniform1f(u.u_xfer,+(r>=13)),o.uniform1f(u.u_xfer_w,ld*i),o.uniform3fv(u.u_xfer_rgb,U(a.shades.mapInk)),o.uniform1f(u.u_xfer_alpha,dd);let d=new Set(a.litStops),f=[];for(let e=0;e<s.linkStops.length&&f.length<fd;e+=2)(d.has(s.linkStops[e])||d.has(s.linkStops[e+1]))&&f.push(e/2);let p=new Int32Array(fd).fill(-1);if(p.set(f),o.uniform1iv(u.u_lit_links,p),o.uniform1i(u.u_lit_links_n,f.length),o.bindVertexArray(this.segVao),this.byId.has(a.sel)&&a.sel!==this.muted&&!this.byId.get(a.sel).ferry&&(a.stencil??(o.getParameter(o.STENCIL_BITS)??0)>0)){let e=1e3*(s.k.get(a.sel)??1)*R(r)*i,t=.5*Ju*i;o.uniform1i(u.u_pass,2),o.uniform1i(u.u_only,a.sel),o.uniform1f(u.u_alpha,1),o.enable(o.STENCIL_TEST),o.clearStencil(0),o.clear(o.STENCIL_BUFFER_BIT),o.colorMask(!1,!1,!1,!1),o.stencilOp(o.KEEP,o.KEEP,o.REPLACE);for(let[n,r]of[[1,e+t*2],[0,Math.max(0,e-t*2)]])r<=0||(o.stencilFunc(o.ALWAYS,n,255),o.uniform1f(u.u_width,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s.count));o.colorMask(!0,!0,!0,!0),o.stencilFunc(o.EQUAL,1,255),o.stencilOp(o.KEEP,o.KEEP,o.ZERO),o.uniform1f(u.u_alpha,qu),o.uniform1f(u.u_width,e+t*2),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s.count),o.disable(o.STENCIL_TEST)}let m=e=>{o.uniform1i(u.u_only,e),o.uniform1f(u.u_width,l),o.uniform1i(u.u_pass,0),o.uniform1f(u.u_add,a.casing*Ku),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s.count),o.uniform1i(u.u_pass,1),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s.count)};m(-1),this.byId.has(a.sel)&&m(-2),s.laneFirst<s.count&&!this.traffic&&a.paint!==`level`&&r>=11&&this.drawLanes(s,a,l,i,r),r>=13&&(o.uniform1i(u.u_only,-3),o.uniform1f(u.u_width,l),o.uniform1i(u.u_pass,1),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s.count));let h=Math.max($u*i,l*Zu),g=Math.max($u*1.25*i,l*Qu);if(o.bindVertexArray(null),this.arrows=s.arrows.length/Dd,this.arrows&&r>=12&&!a.paint){let t=this.au,c=R(r)*be(0,s.a)*i;o.useProgram(this.arrowProg),o.uniform1i(this.au.u_no_bp,+!!q.blueprints),G(o,t,e),o.uniform2f(t.u_viewport,n[0],n[1]),o.uniform3f(t.u_size,.5*l,.5*l+Math.max(gd*i,_d*l),a.casing*Ku),o.uniform1f(t.u_every,en(c,i,Dt,Ed)),o.uniform1f(t.u_m_px,c),o.uniform1f(t.u_clear,Math.max($u*1.25*i,l*Qu)+2*i),o.uniform1i(t.u_sel,a.sel),o.uniform1i(t.u_hot,a.hot),o.uniform1f(t.u_dim,a.dim),o.uniform3fv(t.u_casing_rgb,a.casingRgb),o.bindVertexArray(this.arrowVao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,this.arrows),o.bindVertexArray(null)}this.style=a;let _=r>=13,v=r>=11;if(v&&s.stopCount){if(this.litAt=[],a.litStops.length){let e=new Set(a.litStops);for(let t=0;t<s.stopCount&&this.litAt.length<pd;t++)e.has(s.stopId[t])&&this.litAt.push(t)}this.stopPass(e,n,a,l,h,g,_,this.stopVao,s.plainCount,0),this.last={rings:_,ends:v,ringR:h/i,endR:g/i}}}style=null;drawLanes(e,t,n,r,i){let a=this.gl,o=this.su,s=t.stencil??(a.getParameter(a.STENCIL_BITS)??0)>0;a.uniform1i(o.u_pass,5),a.uniform1i(o.u_only,-1),a.uniform1f(o.u_width,n),a.uniform3fv(o.u_lane_rgb,U(t.shades.brtLane)),a.uniform1f(o.u_lane_period,Cd*be(0,e.a)*R(i)*r);let c=t.casing*Ku,l=Math.max(r,t.railShare*n),u=bd*r,d=Math.max(Td*r,wd*n);a.uniform1f(o.u_lane_edge,l);let f=xd*r,p=[[0,c,c+2*d],[2,c+2*(d-l),c+2*d]];n*Gu>=Sd*r&&p.unshift([1,-2*(f+u),-2*f]);for(let[t,n,r]of p){if(a.uniform1i(o.u_lane_kind,t),a.uniform1f(o.u_lane_in,s?-1e6:n),s){a.enable(a.STENCIL_TEST),a.clearStencil(0),a.clear(a.STENCIL_BUFFER_BIT),a.colorMask(!1,!1,!1,!1),a.stencilOp(a.KEEP,a.KEEP,a.REPLACE);for(let[t,i]of[[1,r],[0,n]])a.stencilFunc(a.ALWAYS,t,255),a.uniform1f(o.u_add,i),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,e.count);a.colorMask(!0,!0,!0,!0),a.stencilFunc(a.EQUAL,1,255),a.stencilOp(a.KEEP,a.KEEP,a.ZERO)}a.uniform1f(o.u_add,r),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,e.count),s&&a.disable(a.STENCIL_TEST)}}drawStationStops(e,t,n){let r=this.built,i=this.style,a=this.last;this.gl&&this.stopProg&&r&&i&&a&&r.stopCount!==r.plainCount&&this.onGpu===r&&this.stopPass(e,t,i,i.wLine*Wu,a.ringR*n,a.endR*n,a.rings,this.stationStopVao,r.stopCount-r.plainCount,r.plainCount)}litAt=[];litList32=new Int32Array(pd);stopPass(e,t,n,r,i,a,o,s,c,l){if(!c)return;let d=this.gl,f=this.pu;d.useProgram(this.stopProg),d.uniform1i(this.pu.u_no_bp,+!!q.blueprints),G(d,f,e),this.litList32.fill(-1),this.litList32.set(this.litAt),d.uniform1iv(f.u_lit_stops,this.litList32),d.uniform1i(f.u_lit_stops_n,this.litAt.length),d.uniform1i(f.u_base,l),d.uniform2f(f.u_viewport,t[0],t[1]),d.uniform2f(f.u_r,i,a),d.uniform3fv(f.u_rail_rgb,n.rail),d.uniform3fv(f.u_fill,n.fill),d.uniform1f(f.u_rim,Math.max(1,.45*r)),d.bindVertexArray(s),d.uniform1f(f.u_rings,+!!o),d.uniform1f(f.u_keep,u.peek()?1:-1),d.drawArraysInstanced(d.TRIANGLE_STRIP,0,4,c),d.bindVertexArray(null)}lineAt(e,t,n){if(!this.lines.length)return-1;let r=this.local(v());if(!r.pickCount)return-1;let[i]=pu(e,r.seg,r.pickCount,t,n,37);return i<0?-1:r.info[i*4]}linesAt(e,t,n,r,i){if(!this.lines.length)return[];let a=this.local(v()),o=[];for(;o.length<r&&a.pickCount;){let[r]=pu(e,a.seg,a.pickCount,t,n,37,void 0,0,e=>!i(a.info[e*4])&&!o.includes(a.info[e*4]));if(r<0)break;o.push(a.info[r*4])}return o}stretchAt(e,t,n,r){let i=this.local(v()),a=i.range.get(r),o=e.screenToLocal(t,n);if(!a||!a[1]||!o)return-1;let s=this.stopsAlong(i,r);return s?Jd(s,Gd(i,a,o[0],o[1])):-1}stopsAlong(e,t){let n=this.byId.get(t),r=e.range.get(t);if(!n||!r||!r[1])return null;let i=e.stopAlong.get(t);if(!i){i=[];let a=r[0];for(let t=0;t+1<n.marks.length;t+=2){let[o,c]=s(n.marks[t],n.marks[t+1],e.a),[l,u]=Wd(e,a,r[0]+r[1],o,c);i.push(l),a=u}e.stopAlong.set(t,i)}return i}setTraffic(e){e!==this.traffic&&(this.traffic=e,this.widthsFor=null,this.version++)}traffic=null;widthsFor=null;wBuf=null;segWidths(e){let t=new Float32Array(e.count).fill(1);for(let n=e.laneFirst;n<e.count;n++)this.byId.get(e.info[n*4])?.brt&&(t[n]=Gu);let n=this.traffic;if(!n){for(let n of this.lines){let r=n.brt&&e.range.get(n.id);r&&t.fill(Gu,r[0],r[0]+r[1])}return t}for(let[r,i]of n){let n=e.range.get(r),a=n&&this.stopsAlong(e,r);if(n&&a&&i.length===a.length-1)for(let r=n[0];r<n[0]+n[1];r++){let n=e.cum[r]+.5*Math.hypot(e.seg[r*4+2]-e.seg[r*4],e.seg[r*4+3]-e.seg[r*4+1]);t[r]=(i[Jd(a,n)]??Wu)/Wu}}return t}setProfit(e){e!==this.profit&&(this.profit=e,this.version++)}profit=null;cBuf=null;coloursFor=[];keyframes=null;segColours(e,t){let n=new Float32Array(e.count).fill(-1);if(!t.paint)return n;if(t.paint===`level`)return n.fill(Fd(i[0]));t.paint===`speed`&&(this.keyframes={phases:t.phases,meta:t.meta});for(let r of this.lines){let i=e.range.get(r.id),a=i&&this.stopsAlong(e,r.id);if(!r.built||!i||!a)continue;for(let t=i[0]+i[1];t<e.pickCount&&e.info[t*4]===r.id;t++)n[t]=-2;let o=this.profit?.get(r.id)?.ratio;for(let s=i[0];s<i[0]+i[1];s++){let i=e.cum[s]+.5*Math.hypot(e.seg[s*4+2]-e.seg[s*4],e.seg[s*4+3]-e.seg[s*4+1]),c=Jd(a,i),l=null;t.paint===`speed`?(l=qd(r,c,a[c+1]>a[c]?(i-a[c])/(a[c+1]-a[c]):.5,t.phases,t.meta),n[s]=l===null?-2:Fd(tn(l))):(l=o&&c<o.length&&o[c]<1e29?o[c]:null,n[s]=l===null?-2:Fd(kn(l)))}}return n}speedAt(e,t,n,r){let i=this.local(v()),a=this.byId.get(r),o=i.range.get(r),s=e.screenToLocal(t,n),c=a&&this.stopsAlong(i,r);if(!a||!o||!c||!s||!this.keyframes)return null;let l=Gd(i,o,s[0],s[1]),u=Jd(c,l);return qd(a,u,c[u+1]>c[u]?Math.max(0,Math.min(1,(l-c[u])/(c[u+1]-c[u]))):.5,this.keyframes.phases,this.keyframes.meta)}stopAt(e,t,n){let r=this.last,i=this.built;if(!r||!i||!i.stopCount)return null;let a=Ud;for(let o=i.stopCount-1;o>=0;o--){let s=i.stopEnd[o]===1;if(s?!r.ends:!r.rings)continue;e.toScreenInto(i.stops[o*4],i.stops[o*4+1],a,0);let c=(s?r.endR:r.ringR)+3;if((a[0]-t)**2+(a[1]-n)**2<=c*c)return{line:i.stopLine[o],end:s,id:i.stopId[o]}}return null}},Ud=new Float64Array(2);function Wd(e,t,n,r,i){let a=1/0,o=0,s=t;for(let c=t;c<n;c++){let t=e.seg[c*4],n=e.seg[c*4+1],l=e.seg[c*4+2]-t,u=e.seg[c*4+3]-n,d=l*l+u*u,f=d?Math.max(0,Math.min(1,((r-t)*l+(i-n)*u)/d)):0,p=Math.hypot(t+f*l-r,n+f*u-i);p<a&&(a=p,o=e.cum[c]+f*Math.sqrt(d),s=c)}return[o,s]}var Gd=(e,t,n,r)=>Wd(e,t[0],t[0]+t[1],n,r)[0];function Kd(e,t,n,r){let i=n[0],a=n[0]+n[1]-1;for(;i<a;){let e=i+a+1>>1;t[e]<=r?i=e:a=e-1}let o=e[i*4],s=e[i*4+1],c=e[i*4+2]-o,l=e[i*4+3]-s,u=Math.hypot(c,l),d=u>0?Math.max(0,Math.min(1,(r-t[i])/u)):0;return[o+d*c,s+d*l]}function qd(e,t,n,r,i){let a=e.stopS,o=a?.[0].length??0;if(!a||t<0||t>o-2)return null;let s=null;for(let c of[0,1]){let l=pe(e.id,c,T[1])*4,u=i[l],d=i[l+1];if(!(d>0))continue;let f=c===0?t:o-2-t,p=c===0?n:1-n,m=a[c][f]+p*(a[c][f+1]-a[c][f]);s=Math.max(s??0,Sn(r,u,d,m))}return s}function Jd(e,t){let n=-1;for(let r of e)r<=t&&n++;return Math.max(0,Math.min(e.length-2,n))}function Yd(e,t,n=null){let r=e.save.lines.find(e=>e.num===t);if(!r)return z(`busLayer.line`,{num:t});let i=Object.assign(document.createElement(`span`),{textContent:r.name}),a=Fs(r,!0);if(n===null)return Rs(a,i);let o=Object.assign(document.createElement(`span`),{className:`bullet-heading`});return o.append(a,Ls(r.colour,n)),Rs(o,i)}function Xd(e){let t=document.createElement(`span`);return t.className=`tag-vehicle`,t.setAttribute(`aria-label`,z(e===`ferry`?`busLayer.ferryLine`:`busLayer.busLine`)),Et(va[e](),t),t}function Zd(e,t,n=[]){let r=e.save.lines.find(e=>e.num===t),i=r?e.lineStats[r.id]?.bus:void 0,a=!i||i.built,o=Yd(e,t);typeof o!=`string`&&o.append(Xd(i?.ferry?`ferry`:`bus`));let s=i&&!i.ferry&&i.lanes.length>0&&i.lanes[0]<2?[z(`busLayer.brtBlueprint`)]:[];return a?[o,...s,...n]:[o,z(`busLayer.notRunning`),...s]}function Qd(e,t,n,r,i){let a=e.save.lines.find(e=>e.num===t),o=a&&r!==void 0&&r>=0?e.lineStats[a.id]?.oneWayAt[String(r)]:void 0,s=o!==void 0&&i?a&&e.lineStats[a.id]?.bus?.stops.find(e=>e.id===r):void 0,c=r!==void 0&&r>=0?[...new Set(It(e,r)?.stops.map(e=>e.line)??[])].filter(e=>e!==t):[],l=!n&&r!==void 0&&r>=0?Xt(e).get(String(r)):void 0;return[n?z(`busLayer.endOfLine`):l??z(`busLayer.busStop`),Yd(e,t,s&&i&&o!==void 0?ju(i,s.x,s.y,o):null),...c.map(t=>Yd(e,t))]}var $d=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
in vec4 a_lot;     // centre (local), half its length along it as a vector (local)
in vec4 a_dim;     // half length m, half depth m, bays, flags
out vec2 v_p;      // in the lot's frame, px
flat out vec4 v_dim; // half length m, half depth m, bays, px a metre
flat out float v_alpha;
void main() {
  vec2 half_vp = u_viewport * 0.5;
  vec4 c = project(a_lot.xy);
  vec4 e = project(a_lot.xy + a_lot.zw);
  vec4 q = project(a_lot.xy + vec2(-a_lot.w, a_lot.z));
  vec2 cs = c.xy / c.w * half_vp;
  vec2 axis = e.xy / e.w * half_vp - cs, nrm = q.xy / q.w * half_vp - cs;
  float len = length(axis);
  if (len < 1e-6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 along = axis / len, across = length(nrm) > 1e-6 ? normalize(nrm) : vec2(-along.y, along.x);
  float k = len / a_dim.x;
  int flags = int(a_dim.w + 0.5);
  v_alpha = (flags & 2) != 0 ? 0.3 : (flags & 1) != 0 ? 0.6 : 1.0;
  v_dim = vec4(a_dim.xyz, k);
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  v_p = corner * (a_dim.xy * k + 1.0);
  c.xy += (along * v_p.x + across * v_p.y) / half_vp * c.w;
  gl_Position = c;
}`,ef=`#version 300 es
precision highp float;
uniform vec3 u_fill;
uniform vec3 u_line;
uniform float u_dpr;
in vec2 v_p;
flat in vec4 v_dim;
flat in float v_alpha;
out vec4 o;
// how far a point is from the nearest of lines every \`step\` m, px
float grid(float m, float step, float k) { return abs(fract(m / step + 0.5) - 0.5) * step * k; }
void main() {
  float k = v_dim.w, hl = v_dim.x, hd = v_dim.y;
  float edge = max(abs(v_p.x) - hl * k, abs(v_p.y) - hd * k);
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  if (cover <= 0.0) discard;
  float lw = max(0.75, 0.6 * u_dpr);
  float ink = clamp(lw + 0.5 + edge, 0.0, 1.0);
  vec2 m = v_p / k + vec2(hl, hd);
  // a bay: a row of spaces, the aisle, a row; spaces' side lines across each row
  float t = mod(m.y, ${16 .toFixed(1)});
  float inRow = t < ${5 .toFixed(1)} || t > ${11 .toFixed(1)} ? 1.0 : 0.0;
  float spaces = smoothstep(2.5 * u_dpr, 4.5 * u_dpr, ${Hn.toFixed(1)} * k) * inRow * clamp(0.5 * lw + 0.5 - grid(m.x, ${Hn.toFixed(1)}, k), 0.0, 1.0);
  // the line where two bays' rows meet back to back
  float heads = m.y > 1.0 && m.y < 2.0 * hd - 1.0 ? smoothstep(4.0 * u_dpr, 8.0 * u_dpr, ${16 .toFixed(1)} * k) * clamp(0.5 * lw + 0.5 - grid(m.y, ${16 .toFixed(1)}, k), 0.0, 1.0) : 0.0;
  vec3 col = mix(u_fill, u_line, max(ink, max(spaces, heads)));
  float a = cover * v_alpha;
  o = vec4(col * a, a);
}`,tf=class{gl;prog=null;u={};vao=null;buf=null;count=0;lots=new Float32Array;init(e){this.gl=e,this.vao=this.buf=null,this.count=0,this.prog=_n(e,$d,ef,`car parks`),this.prog&&(this.u=B(e,this.prog,[...V,`u_viewport`,`u_fill`,`u_line`,`u_dpr`]))}setNetwork(e){let t=this.gl;if(this.lots=e??new Float32Array,this.vao&&t.deleteVertexArray(this.vao),this.buf&&t.deleteBuffer(this.buf),this.vao=this.buf=null,this.count=this.lots.length/10,this.count&&this.prog){this.vao=t.createVertexArray(),this.buf=t.createBuffer(),t.bindVertexArray(this.vao),t.bindBuffer(t.ARRAY_BUFFER,this.buf),t.bufferData(t.ARRAY_BUFFER,this.lots,t.STATIC_DRAW);for(let[e,n]of[[`a_lot`,0],[`a_dim`,16]]){let r=t.getAttribLocation(this.prog,e);t.enableVertexAttribArray(r),t.vertexAttribPointer(r,4,t.FLOAT,!1,40,n),t.vertexAttribDivisor(r,1)}t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}}draw(e,t,n){if(!this.count||!this.vao)return;let r=this.gl,i=this.u,a=tc();r.useProgram(this.prog),G(r,i,e),r.uniform2f(i.u_viewport,t[0],t[1]),r.uniform3fv(i.u_fill,U(a.lot)),r.uniform3fv(i.u_line,U(a.lotLine)),r.uniform1f(i.u_dpr,n),r.bindVertexArray(this.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,this.count),r.bindVertexArray(null)}at(e,t,n){for(let r=this.count-1;r>=0;r--){let i=r*10,a=this.lots,[o,s]=n(a[i],a[i+1]),[c,l]=n(a[i]+a[i+2],a[i+1]+a[i+3]),[u,d]=n(a[i]-a[i+3]*a[i+5]/a[i+4],a[i+1]+a[i+2]*a[i+5]/a[i+4]),f=c-o,p=l-s,m=u-o,h=d-s,g=Math.hypot(f,p),_=Math.hypot(m,h);if(g<1e-6||_<1e-6)continue;let v=((e-o)*f+(t-s)*p)/g,y=((e-o)*m+(t-s)*h)/_;if(Math.abs(v)<=g+1&&Math.abs(y)<=_+1)return r}return-1}},nf=e=>e<4?-1:e-e%4+1-e%4,rf=.3,af=1200,of=900,sf=150,cf=10,lf=1,uf=2**26,df=.2,ff=300,pf=5,mf=class{lag=new Float32Array;prevS=new Float64Array;waitRes=new Int32Array;waitFrom=new Float64Array;waiting=!1;trips=null;epoch=NaN;net=null;guardedTrack=new Uint8Array;guardedAll=new Uint8Array;guarded=new Uint8Array;trackBase=new Uint8Array;allBase=new Uint8Array;baysFor=null;crossOn=new Map;moveIdx=new Map;moveRes=[];movePairs=new Set;nCross=0;tauCache=new Map;tauPhases=null;singleOn=new Map;singleCache=new Map;singlePhases=null;singleHeld=0;singleLetOn=0;lastTime=NaN;nextIndex=new Map;guardedCount=0;heldCount=0;conflictHeld=0;conflictWaitMax=0;conflictLongest=0;conflictWaits=0;conflictWaitSum=0;conflictLetThrough=0;boxes=null;seen=new Uint8Array;placeLog=null;log=null;passStops=new Map;passThrough=new Map;passedBy=0;crossings=!On(`crossWait`);singles=!On(`singleWait`);singleWait=new Set;resetCounts(){this.conflictLongest=0,this.conflictWaits=0,this.conflictWaitSum=0,this.conflictLetThrough=0,this.passedBy=0,this.singleLetOn=0}setNetwork(e){if(e===this.net)return;this.net=e,this.passStops.clear(),this.passThrough.clear();let t=e.passing;if(t)for(let e=0;e+7<=t.length;e+=7){let n=t[e];if(t[e+4]===1){let r=[t[e+1],t[e+2],t[e+3],t[e+5],t[e+6]],i=this.passStops.get(n);i?i.push(...r):this.passStops.set(n,r)}else{let r=this.passThrough.get(n);r?r.set(t[e+3],t[e+1]):this.passThrough.set(n,new Map([[t[e+3],t[e+1]]]))}}this.crossOn.clear(),this.moveIdx.clear(),this.moveRes=[],this.movePairs.clear(),this.tauCache.clear(),this.singleOn.clear(),this.singleCache.clear(),this.boxes=null;let n=e.pathTable,r=e.pathEntry,i=e.lineTable.length/4|0;if(this.guardedTrack=new Uint8Array(i),this.guardedAll=new Uint8Array(i),this.guarded=this.guardedTrack,!n||!r)return;this.readConflicts(e.conflicts);let a=e.meta.length/680,o=e=>a>0&&e>=a?e-a:e,s=new Map,c=new Set;for(let e=0;e<i&&2*e+1<n.length;e++){let t=n[2*e],i=n[2*e+1],a=o(e);for(let e=t;e<t+i;e++){let t=r[e];for(let e of[t,t^1]){let t=s.get(e);t===void 0?s.set(e,a):t!==a&&c.add(e)}}}for(let t=0;t<i&&2*t+1<n.length;t++){let i=n[2*t],a=n[2*t+1],s=o(t);if(!((e.lineCars?.[s]??8)<1))for(let e=i;e<i+a;e++){if(c.has(r[e])||c.has(r[e]^1)){this.guardedTrack[s]=this.guardedAll[s]=1;break}(this.crossOn.has(r[e]>>1)||e+1<i+a&&(this.moveIdx.has(r[e]*uf+r[e+1])||this.moveIdx.has((r[e+1]^1)*uf+(r[e]^1))))&&(this.guardedAll[s]=1)}}this.singles&&this.readSingles(e.singles,i);for(let t of this.singleOn.keys())(e.lineCars?.[o(t)]??8)>=1&&(this.guardedTrack[o(t)]=this.guardedAll[o(t)]=1);this.trackBase=this.guardedTrack.slice(),this.allBase=this.guardedAll.slice(),this.baysFor=null;let l=this.boxes=new Float32Array(i*4);for(let t=0;t<i;t++){if((e.lineCars?.[t]??8)<1)continue;let n=e.lineTable[t*4],r=e.lineTable[t*4+1],i=1/0,a=1/0,s=-1/0,c=-1/0;for(let t=n;t<n+r;t++){let n=e.samples[t*2],r=e.samples[t*2+1];n<i&&(i=n),n>s&&(s=n),r<a&&(a=r),r>c&&(c=r)}l.set([i,a,s,c],t*4);let u=o(t);u!==t&&r>0&&l.set([Math.min(i,l[u*4]),Math.min(a,l[u*4+1]),Math.max(s,l[u*4+2]),Math.max(c,l[u*4+3])],u*4)}}readSingles(e,t){let n=this.net,r=n.pathTable,i=n.pathEntry,a=n.pathFrom,o=n.pathLen;if(!e||!e[0]||!a||!o)return;let s=new Map,c=[];for(let t=0,n=1;t<e[0];t++){let r=e[n++];c.push(e[n]);for(let i=0;i<r;i++)s.set(e[n+i],t);n+=r}for(let e=0;e<t&&2*e+1<r.length;e++){let t=r[2*e],n=r[2*e+1],l=[];for(let e=t;e<t+n;){let r=s.get(i[e]>>1);if(r===void 0){e++;continue}let u=e,d=-1;for(;u<t+n&&s.get(i[u]>>1)===r;)i[u]>>1===c[r]&&(d=i[u]&1),u++;d>=0&&l.push(r,a[e],a[u-1]+o[u-1],d),e=u}l.length&&this.singleOn.set(e,l)}}readConflicts(e){if(this.nCross=0,!e||!e.length)return;let t=0,n=e[t++];for(let r=0;r<n;r++,t+=4)for(let[n,i]of[[e[t],e[t+1]],[e[t+2],e[t+3]]]){let e=this.crossOn.get(n);e?e.push(r,i):this.crossOn.set(n,[r,i])}this.nCross=n;let r=e[t++]??0,i=new Map,a=[],o=(e,t,r)=>{let a=t*uf+r,o=this.moveIdx.get(a);if(o===void 0){o=this.moveRes.length,this.moveIdx.set(a,o);let t=i.get(e);t===void 0&&i.set(e,t=n+i.size),this.moveRes.push(t)}return o};for(let n=0;n<r;n++,t+=5)a.push(o(e[t],e[t+1],e[t+2]),o(e[t],e[t+3],e[t+4]));let s=this.moveRes.length;for(let e=0;e<a.length;e+=2)this.movePairs.add(a[e]*s+a[e+1]),this.movePairs.add(a[e+1]*s+a[e])}placeLines(e){let t=e.bays??null;if(t===this.baysFor||this.trackBase.length!==this.guardedTrack.length)return!1;if(this.baysFor=t,this.guardedTrack.set(this.trackBase),this.guardedAll.set(this.allBase),!t)return!0;let n=this.guardedTrack.length,r=this.net?.lineCars;for(let i=0;i<e.trips.length/2;i++){if(t[i*4+2]<4)continue;let a=L(e.trips[i*2]);a<n&&(r?.[a]??8)>=1&&(this.guardedTrack[a]=this.guardedAll[a]=1)}return!0}remap(e){let t=e.trips.length/2,n=new Float32Array(t),r=new Float64Array(t).fill(NaN),i=new Int32Array(t).fill(-1),a=new Float64Array(t),o=this.trips;if(o&&this.lag.length){let s=new Map;for(let e=0;e<this.lag.length;e++)(this.lag[e]>0||!Number.isNaN(this.prevS[e]))&&s.set(`${o[e*2]}|${Math.round((o[e*2+1]+this.epoch)*100)}`,e);if(s.size)for(let o=0;o<t;o++){let t=s.get(`${e.trips[o*2]}|${Math.round((e.trips[o*2+1]+e.epoch)*100)}`);t!==void 0&&(n[o]=this.lag[t],r[o]=this.prevS[t],i[o]=this.waitRes[t],a[o]=this.waitFrom[t]+this.epoch-e.epoch)}}this.lag=n,this.prevS=r,this.waitRes=i,this.waitFrom=a,this.trips=e.trips,this.epoch=e.epoch,this.nextIndex.clear();for(let n=0;n<t;n++){let t=L(e.trips[n*2]);this.guardedAll[t]&&this.nextIndex.set((t*2+Me(e.trips[n*2]))*1e7+Math.round(e.trips[n*2+1]*100),n)}}update(t){let n=this.net;if(!n||!n.pathTable||!n.pathEntry||!n.pathFrom||!n.pathLen)return!1;let r=this.crossings&&t.close!==!1;this.guarded=r?this.guardedAll:this.guardedTrack,(this.placeLines(t)||t.trips!==this.trips||t.epoch!==this.epoch)&&this.remap(t),!r&&this.waiting&&(this.waitRes.fill(-1),this.waiting=!1),this.waiting=r;let i=t.time-this.lastTime;this.lastTime=t.time;let a=this.lag,o=this.prevS,s=!1;if(!(i>=0&&i<=of)){for(let e=0;e<a.length;e++)a[e]&&(a[e]=0,s=!0);o.fill(NaN),this.waitRes.fill(-1)}let c=i>=0&&i<=of?rf*i:0,l=t.time-t.epoch,u=n.pathTable,d=n.pathEntry,f=n.pathFrom,p=n.pathLen,m=n.meta,h=[],g=[],_=[],v=[],y=t.trips.length/2,b=-150,x=t.w+sf,S=t.h+sf,C=this.seen.length===this.guarded.length?this.seen.fill(2):this.seen=new Uint8Array(this.guarded.length).fill(2),w=this.boxes;for(let r=0;r<y;r++){let i=t.trips[r*2],u=L(i),d=a[r],f=d>c?d-c:0;if(this.guarded[u]&&C[u]===2&&(C[u]=1,t.project&&w)){let e=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of[[w[u*4],w[u*4+1]],[w[u*4+2],w[u*4+1]],[w[u*4],w[u*4+3]],[w[u*4+2],w[u*4+3]]]){let s=t.project(a,o);e=Math.min(e,s[0]),r=Math.max(r,s[0]),n=Math.min(n,s[1]),i=Math.max(i,s[1])}Number.isFinite(e+r+n+i)&&(r<b||e>x||i<b||n>S)&&(C[u]=0)}if(!this.guarded[u]||!C[u]){d&&(a[r]=f,s=!0),o[r]=NaN;continue}let p=l-t.trips[r*2+1]-f,y=t.ends?t.ends[r]:-1/0;if(m[i*4+1]<.5||p<0||p>m[i*4+2]&&l>y){d!==f&&(a[r]=f,s=!0),o[r]=NaN;continue}let T=e(n,i,p),{geo:E,d:D}=Pn(n,i,T);if(t.project&&!(this.singles&&(this.singleOn.has(u)||this.singleOn.has(E)))){let e=n.lineTable[E*4],i=n.lineTable[E*4+1],c=n.lineTable[E*4+3],l=e+Math.max(0,Math.min(i-1,Math.round(D/c))),u=t.project(n.samples[l*2],n.samples[l*2+1]),p=u[0],m=u[1];if(!(p>=b&&p<=x&&m>=b&&m<=S)){d!==f&&(a[r]=f,s=!0),o[r]=NaN;continue}}h.push(r),g.push(T),_.push(Math.min(Math.max(1,st(n.lineCars?.[u]??8))*20,m[i*4+3])/2),v.push(p),d!==f&&(a[r]=f,s=!0)}if(this.guardedCount=h.length,this.heldCount=0,this.conflictHeld=0,this.conflictWaitMax=0,h.length<2)return h.length&&(o[h[0]]=g[0]),s;this.singleWait.clear(),this.singles&&this.singleOn.size&&this.holdOnSingles(t,h,g,_,v)&&(s=!0),r&&(this.crossOn.size||this.moveRes.length)&&this.holdAtConflicts(t,h,g,_,v)&&(s=!0);let T=new Map,E=g.slice();for(let e=0;e<h.length;e++){let r=h[e],i=t.trips[r*2],a=L(i),{geo:s,gr:c}=Pn(n,i,0);if(!this.guardedTrack[a]&&v[e]>=m[i*4+2]||t.bays&&t.bays[r*4+2]>=0&&v[e]>=N(n,i))continue;let l=m[i*4+3],y=u[s*2],b=u[s*2+1],x=o[r],S=Math.min(g[e],Number.isNaN(x)?g[e]:x)-_[e],C=g[e]+_[e]+30+10,w=c===0?S:l-C,E=c===0?C:l-S,D=_f(f,y,y+b,w)-1;for(D<y&&(D=y);D<y+b&&f[D]<=E;D++){let t=p[D];if(f[D]+t<w)continue;let n=c===0?d[D]:d[D]^1,r=c===0?f[D]:l-f[D]-t;gf(T,n,e,-r,t)}}let D=[];for(let e of T.values()){if(e.length<2*hf)continue;let t=e.length/hf,n=Array.from({length:t},(e,t)=>t),r=n.map(t=>{let n=e[t*hf],r=o[h[n]];return(Number.isNaN(r)?g[n]:Math.min(r,g[n]))+e[t*hf+1]+_[n]});n.sort((t,n)=>r[n]-r[t]||e[t*hf]-e[n*hf]);let i=[];for(let t of n)for(let n=0;n<hf;n++)i.push(e[t*hf+n]);D.push(i)}let O=(e,t,n)=>{let r=E[e]+t-_[e];return r<n&&r+2*_[e]>0?Math.max(r,0):1/0},k=this.passStops.size?this.outerAt(t,h,g,_):null,A=(e,n)=>{let r=t.trips[h[e]*2],i=t.trips[h[n]*2];return k[e]>=0&&!!this.passThrough.get(L(i))?.has(k[e])||k[n]>=0&&!!this.passThrough.get(L(r))?.has(k[n])};k&&this.waitForPassing(t,h,g,k,v,l)&&(s=!0);let j=k?D.map(e=>{for(let t=0;t<e.length;t+=hf)if(k[e[t]]>=0)return!0;return!1}):null;for(let e=0;e<6;e++){let t=!1;if(D.forEach((n,r)=>{let i=1/0;for(let a=0;a<n.length;a+=hf){let o=n[a],s=n[a+1],c=n[a+2],l=i;if(j?.[r]){l=1/0;for(let t=0;t<a;t+=hf)A(o,n[t])?e===0&&this.passedBy++:l=Math.min(l,O(n[t],n[t+1],n[t+2]))}if(l<1/0){let e=l-30-s-_[o];E[o]>e+1e-6&&(E[o]=e,t=!0)}i=Math.min(i,O(o,s,c))}}),!t)break}t.bays&&this.holdForPlaces(t,h,g,_,v,E);for(let r=0;r<h.length;r++){let i=h[r],c=t.trips[i*2];if(E[r]<g[r]-.001){let e=vf(n,c,Math.max(0,E[r]),v[r]),o=Math.min(af,l-t.trips[i*2+1]-e);o>a[i]&&(a[i]=o,s=!0),this.heldCount++}if(o[i]=E[r]<g[r]-.001?e(n,c,l-t.trips[i*2+1]-a[i]):g[r],a[i]>0&&t.ends&&t.nexts){let e=t.trips[i*2+1]+m[c*4+2]+a[i],n=t.nexts[i];if(e>t.ends[i]&&Number.isFinite(n)){let t=e=>this.nextIndex.get((L(c)*2+e)*1e7+Math.round(n*100)),r=t(1-Me(c))??t(Me(c));r!==void 0&&a[r]<Math.min(af,e-n)&&(a[r]=Math.min(af,e-n),s=!0)}}}return s}holdForPlaces(e,t,n,r,i,a){let o=e.bays,s=this.net,c=s.meta,l=this.prevS,u=t.map((t,n)=>i[n]>=N(s,e.trips[t*2])),d=new Set;for(let e=0;e<t.length;e++){let i=t[e]*4;u[e]&&o[i+2]>=4?d.add(o[i+2]):o[i]>=4&&n[e]-r[e]<Math.max(At(o[i+1]),2*r[e]+5)&&d.add(nf(o[i]))}if(d.size)for(let s=0;s<t.length;s++){let f=t[s],p=e.trips[f*2],m=f*4,h=o[m+2];if(h<4||!d.has(h)||u[s])continue;let g=!1;for(let e=0;e<t.length&&!g;e++){if(e===s||this.singleWait.has(t[e]))continue;let i=t[e]*4;g=o[i+2]===h&&u[e]||nf(o[i])===h&&n[e]-r[e]<Math.max(At(o[i+1]),2*r[e]+5)}if(!g)continue;let _=c[p*4+3]-Math.max(At(o[m+3]),2*r[s]+5)-50-30-r[s];(Number.isNaN(l[f])?n[s]:l[f])>_+1||a[s]>_&&(this.placeLog&&this.placeLog.length<40&&this.placeLog.push({t:e.time,i:f,place:h,s:+n[s].toFixed(0),L:c[p*4+3],lag:this.lag[f],who:t.map((t,a)=>[t,o[t*4],o[t*4+2],+!!u[a],+(n[a]-r[a]).toFixed(0),+i[a].toFixed(0),+this.lag[t].toFixed(0),e.trips[t*2]]).filter(e=>nf(e[1])===h||e[2]===h)}),a[s]=Math.max(0,_))}}holdAtConflicts(t,n,r,i,a){let o=this.net,s=o.pathTable,c=o.pathEntry,l=o.pathFrom,u=o.pathLen,d=o.meta,f=this.lag,p=this.prevS,m=this.waitRes,h=this.waitFrom;this.tauPhases!==o.phases&&(this.tauCache.clear(),this.tauPhases=o.phases);let g=t.time-t.epoch,_=n.map(e=>(o.lineCars?.[L(t.trips[e*2])]??8)%1===nt),v=new Map,y=(e,t,n,r)=>{let i=v.get(e);i?i.push(t,n,r):v.set(e,[t,n,r])};for(let e=0;e<n.length;e++){let a=n[e],f=t.trips[a*2],{geo:m,gr:h}=Pn(o,f,0),g=d[f*4+3],_=s[m*2],v=s[m*2+1],b=p[a],x=r[e],S=i[e],C=Math.min(x,Number.isNaN(b)?x:b)-S-cf,w=x+3*S+40+cf+1,T=h===0?C:g-w,E=h===0?w:g-C,D=_f(l,_,_+v,T)-1;for(D<_&&(D=_);D<_+v&&l[D]<=E;D++){let t=u[D];if(l[D]+t<T)continue;let n=c[D],r=h===0?l[D]:g-l[D]-t,i=this.crossOn.get(n>>1);if(i)for(let a=0;a<i.length;a+=2){let o=i[a+1]*t,s=r+((h===0?n:n^1)&1?t-o:o);s>C&&s<=w&&y(i[a],e,n>>1,s)}if(D+1<_+v){let t=h===0?l[D+1]:g-l[D+1];if(t>C&&t<=w){let n=this.moveIdx.get(h===0?c[D]*uf+c[D+1]:(c[D+1]^1)*uf+(c[D]^1));n!==void 0&&y(this.moveRes[n],e,n,t)}}}}let b=(e,r)=>{let a=n[e],s=t.trips[a*2],[c,l]=this.tauAt(o,s,r,i[e]),u=t.trips[a*2+1]+f[a];return[u+c,t.ends&&l>=d[s*4+2]-.001?Math.max(u+l,t.ends[a]):u+l]},x=!1,S=this.moveRes.length,C=[],w=[],T=new Map,E=new Set,D=(e,r)=>p[n[e]]>r-i[e]-20+2||this.tauAt(o,t.trips[n[e]*2],r,i[e])[0]===0;for(let e of v.values())for(let t=0;t<e.length;t+=3)D(e[t],e[t+2])&&E.add(e[t]);for(let i=0,s=!0;s&&i<3;i++){s=!1,this.conflictHeld=0,this.conflictWaitMax=0;for(let[i,c]of v){if(c.length<6)continue;let l=i<this.nCross,u=(e,t)=>l?e!==t:this.movePairs.has(e*S+t),d=!1;for(let e=3;e<c.length&&!d;e+=3)for(let t=0;t<e&&!d;t+=3)d=u(c[e+1],c[t+1]);if(!d)continue;C.length=0,w.length=0;for(let e=0;e<c.length;e+=3){let t=c[e],r=c[e+2],a=n[t],[o,s]=b(t,r);D(t,r)?(C.push(t,c[e+1],-1/0,s),m[a]===i&&(m[a]=-1)):w.push(e,o)}if(!w.length)continue;let p=Array.from({length:w.length/2},(e,t)=>t),v=e=>+!E.has(c[w[e*2]]),y=e=>+!!_[c[w[e*2]]];p.sort((e,t)=>y(e)-y(t)||v(e)-v(t)||w[e*2+1]-w[t*2+1]||w[e*2]-w[t*2]);for(let l of p){let d=w[l*2],p=c[d],v=c[d+1],y=c[d+2],S=n[p],E=t.trips[S*2],[D,O]=b(p,y),k=O-D,A=T.get(p);if(A&&A[0]!==i&&A[1]<O){D<g&&g-D<=240&&f[S]<=480&&(f[S]=Math.min(af,f[S]+g-D),a[p]=g-t.trips[S*2+1]-f[S],r[p]=e(o,E,a[p]),x=s=!0);continue}let j=D;for(let e=!0,t=0;e&&t<8;t++){e=!1;for(let t=0;t<C.length;t+=4)C[t+3]<=j||C[t]===p||!u(v,C[t+1])||(_[p]?_[C[t]]?j=C[t+3]:C[t+2]<j+k&&(j=C[t+3],e=!0):_[C[t]]||(j=C[t+3]))}if(j<=D+1e-6){C.push(p,v,D,D+k),m[S]===i&&this.endWait(S,D),A?.[0]===i&&T.delete(p);continue}if((!A||D<A[1])&&(T.set(p,[i,D]),A?.[0]!==i&&(s=!0)),m[S]<0&&(h[S]=D),m[S]=i,j-h[S]>240||f[S]>480){if(C.push(p,v,D,D+k),h[S]!==-1/0){this.conflictLetThrough++;let e=D-h[S];if(e>this.conflictLongest&&(this.conflictLongest=e),this.log){let e=[];for(let i=0;i<C.length-4;i+=4)C[i+3]>D&&u(v,C[i+1])&&e.push(t.trips[n[C[i]]*2],+(C[i+3]-g).toFixed(0),+r[C[i]].toFixed(0));this.log.push({res:i,p:E,s:+r[p].toFixed(0),sx:+y.toFixed(0),wait:+(j-h[S]).toFixed(0),by:e})}h[S]=-1/0}T.get(p)?.[0]===i&&T.delete(p);continue}let M=Math.min(j,g)-D;if(M>0){let n=Math.min(af,f[S]+M);n-f[S]>.001&&(s=!0),n!==f[S]&&(f[S]=n,x=!0),a[p]=g-t.trips[S*2+1]-f[S],r[p]=e(o,E,a[p])}C.push(p,v,j,j+k),j<=g?(this.endWait(S,j),T.get(p)?.[0]===i&&T.delete(p)):D<=g&&(this.conflictHeld++,this.conflictWaitMax=Math.max(this.conflictWaitMax,g-h[S]))}}}for(let e=0;e<n.length;e++){let t=n[e];m[t]>=0&&h[t]!==-1/0&&!T.has(e)&&(m[t]=-1)}return x}holdOnSingles(t,n,r,i,a){let o=this.net,s=o.meta,c=this.lag,l=this.prevS;this.singlePhases!==o.phases&&(this.singleCache.clear(),this.singlePhases=o.phases);let u=t.time-t.epoch;this.singleHeld=0;let d=new Map;for(let r=0;r<n.length;r++){let a=n[r],f=t.trips[a*2],{geo:p,gr:m}=Pn(o,f,0),h=this.singleOn.get(p);if(!h)continue;let g=s[f*4+3],_=t.trips[a*2+1]+c[a];for(let t=m===0?0:h.length-4;t>=0&&t<h.length;t+=m===0?4:-4){let n=m===0?h[t+1]:g-h[t+2],s=m===0?h[t+2]:g-h[t+1],[c,p]=this.singleSpan(o,f,n,s,i[r]);if(_+p<=u||p<=c)continue;let v=l[a],y=e(o,f,c),b=!Number.isNaN(v)&&v>y+lf,x=d.get(h[t]),S=[r,h[t+3]^m,_+c,_+p,+!!b];x?x.push(...S):d.set(h[t],S);break}}let f=!1;for(let i of d.values()){if(i.length<10)continue;let s=!1;for(let e=5;e<i.length&&!s;e+=5)s=i[e+1]!==i[1];if(!s)continue;let l=[],d=[];for(let e=0;e<i.length;e+=5)i[e+4]?l.push(i[e],i[e+1],-1/0,i[e+3]):d.push(e);d.sort((e,t)=>i[e+2]-i[t+2]||i[e]-i[t]);for(let s of d){let d=i[s],p=i[s+1],m=i[s+2],h=i[s+3]-m,g=n[d],_=m;for(let e=!0,t=0;e&&t<8;t++){e=!1;for(let t=0;t<l.length;t+=4)l[t+1]===p||l[t+3]+pf<=_||l[t+2]>=_+h+pf||(_=l[t+3]+pf,e=!0)}_>m+1e-6&&c[g]+Math.min(_,u)-m>af&&(this.singleLetOn++,_=m),l.push(d,p,_,_+h);let v=Math.min(_,u)-m;v>0&&(_>u&&(this.singleHeld++,this.singleWait.add(g)),c[g]+=v,f=!0,a[d]=u-t.trips[g*2+1]-c[g],r[d]=e(o,t.trips[g*2],a[d]))}}return f}singleSpan(t,n,r,i,a){let o=n*2**27+Math.round(r*2),s=this.singleCache.get(o*2),c=this.singleCache.get(o*2+1);if(s!==void 0&&c!==void 0)return[s,c];let l=t.phases,u=t.meta[n*4],d=t.meta[n*4+1],f=t.meta[n*4+2],p=(r+i)/2,m=NaN,h=NaN;for(let e=u;e<u+d;e++){let t=l[e*4],n=l[e*4+2],a=l[e*4+3],o=e+1<u+d?l[(e+1)*4]:f,s=l[e*4+1],c=t;if(n!==0||a!==0){if(!(a<0)||t+n/-a>=o-.001)continue;c=t+n/-a,s+=n*n/(2*-a)}s>=r-ff&&s<=Math.min(r+ff,p)?m=o:Number.isNaN(h)&&s>=Math.max(i-ff,p)&&s<=i+ff&&(h=c)}return Number.isNaN(m)&&(m=r-a-20<=e(t,n,0)+lf?0:vf(t,n,r-a-20+lf,f)),Number.isNaN(h)&&(h=i+a+cf>=e(t,n,f)-lf?f:vf(t,n,i+a+cf,f)),this.singleCache.set(o*2,m),this.singleCache.set(o*2+1,h),[m,h]}outerAt(e,t,n,r){let i=this.net.meta,a=new Int32Array(t.length).fill(-1);for(let o=0;o<t.length;o++){let s=e.trips[t[o]*2],c=this.passStops.get(L(s));if(!c||Pn(this.net,s,0).geo!==L(s))continue;let l=Me(s)===0,u=i[s*4+3],d=n[o],f=r[o];for(let e=0;e<c.length;e+=5){let t=l?c[e]:u-c[e],n=c[e+1],[r,i]=l?[c[e+3],c[e+4]]:[c[e+4],c[e+3]];if(d-f>=t-n-df*r&&d+f<=t+n+i){a[o]=c[e+2];break}}}return a}waitForPassing(t,n,r,i,a,o){let s=this.net,c=s.meta,l=this.lag,u=!1;for(let d=0;d<n.length;d++){let f=i[d];if(f<0)continue;let p=n[d],m=t.trips[p*2],h=this.passStops.get(L(m)),g=c[m*4+3],_=Me(m)===0,v=NaN;for(let e=0;e<h.length;e+=5)if(h[e+2]===f){v=_?h[e]:g-h[e];break}let y=this.keyAt(m,v-1),b=r[d]-v;if(y<0)continue;let x=l[p];for(let i=0;i<n.length;i++){let a=n[i];if(l[a]<=x)continue;let u=t.trips[a*2],d=this.passThrough.get(L(u))?.get(f);if(d===void 0)continue;let p=Me(u)===0?d:c[u*4+3]-d;r[i]>=p+b||e(s,u,o-t.trips[a*2+1])<p+b||this.keyAt(u,p-1)===y&&(x=l[a])}if(x<=l[p])continue;let S=t.trips[p*2+1],C=t=>Math.abs(e(s,m,o-S-t)-r[d])<.5,w=l[p],T=Math.min(x,af);if(!C(T)){for(let e=0;e<12;e++){let e=(w+T)/2;C(e)?w=e:T=e}T=w}T>l[p]&&(l[p]=T,a[d]=o-S-T,u=!0)}return u}keyAt(e,t){let n=this.net,r=n.pathTable,i=n.pathEntry,a=n.pathFrom,o=n.pathLen,{geo:s,gr:c}=Pn(n,e,0),l=r[s*2],u=r[s*2+1],d=c===0?t:n.meta[e*4+3]-t,f=_f(a,l,l+u,d)-1;return f<l||d>a[f]+o[f]?-1:c===0?i[f]:i[f]^1}endWait(e,t){let n=t-this.waitFrom[e];this.waitRes[e]>=0&&n>0&&n<1/0&&(this.conflictWaits++,this.conflictWaitSum+=n,n>this.conflictLongest&&(this.conflictLongest=n)),this.waitRes[e]=-1}tauAt(t,n,r,i){let a=n*2**27+Math.round(r*2),o=this.tauCache.get(a*2),s=this.tauCache.get(a*2+1);if(o!==void 0&&s!==void 0)return[o,s];let c=t.meta[n*4+2],l=r-i-20,u=r+i+cf,d=l<=e(t,n,0)+lf?0:vf(t,n,l+lf,c),f=u>=e(t,n,c)-lf?c:vf(t,n,u,c);return this.tauCache.set(a*2,d),this.tauCache.set(a*2+1,f),[d,f]}},hf=3;function gf(e,t,n,r,i){let a=e.get(t);if(a){for(let e=0;e<a.length;e+=hf)if(a[e]===n)return;a.push(n,r,i)}else e.set(t,[n,r,i])}function _f(e,t,n,r){for(;t<n;){let i=t+n>>1;e[i]<=r?t=i+1:n=i}return t}function vf(e,t,n,r){let i=e.phases,a=e.meta[t*4],o=e.meta[t*4+1];if(!o)return r;let s=a,c=a+o-1;for(;s<c;){let e=s+c+1>>1;i[e*4+1]<=n?s=e:c=e-1}let l=i[s*4],u=i[s*4+1],d=i[s*4+2],f=i[s*4+3],p=Math.max(0,n-u),m;if(d===0&&f===0)m=s+1<a+o?i[(s+1)*4]-l:0;else if(Math.abs(f)<1e-9)m=p/d;else{let e=d*d+2*f*p;m=e<=0?f<0?d/-f:0:(-d+Math.sqrt(e))/f}return Math.min(r,l+Math.max(0,m))}var yf={tiny:!1};typeof location<`u`&&new URLSearchParams(location.search).get(`slotRoom`)===`tiny`&&(yf.tiny=!0);var bf=1/8,xf=1<<19,Sf=0;function Cf(e,t,n,r=1/0,i=0){if(e&&wf(e,t))return e;if(e){let n=Tf(e,t,i);if(n.end<=e.cap&&n.end<=r)return n}return Df(t,n,i)}function wf(e,t){if(t.length/3!==e.at.size)return!1;for(let n=0;n<t.length;n+=3)if(e.first.get(t[n])!==t[n+1]||e.count.get(t[n])!==t[n+2])return!1;return!0}function Tf(e,t,n){let r=new Map,i=new Map;for(let e=0;e<t.length;e+=3)r.set(t[e],t[e+1]),i.set(t[e],t[e+2]);let a=new Map,o=new Map,s=e.free.slice(),c=e.end;for(let[t,n]of e.at){let r=e.size.get(t),l=i.get(t);l!==void 0&&l<=r?(a.set(t,n),o.set(t,r)):c=Ef(s,n,r,c)}for(let e=0;e<t.length;e+=3){let r=t[e],i=t[e+2]+Math.floor(t[e+2]*n);if(a.has(r))continue;let l=-1;for(let e=0;e<s.length;e+=2)s[e+1]>=i&&(l<0||s[e+1]<s[l+1])&&(l=e);l<0?(a.set(r,c),c+=i):(a.set(r,s[l]),s[l+1]===i?s.splice(l,2):(s[l]+=i,s[l+1]-=i)),o.set(r,i)}return{at:a,size:o,first:r,count:i,free:s,end:c,cap:e.cap,base:e.base,packed:!1}}function Ef(e,t,n,r){let i=0;for(;i<e.length&&e[i]<t;)i+=2;return e.splice(i,0,t,n),i+2<e.length&&e[i]+e[i+1]===e[i+2]&&(e[i+1]+=e[i+3],e.splice(i+2,2)),i>0&&e[i-2]+e[i-1]===e[i]&&(e[i-1]+=e[i+1],e.splice(i,2),i-=2),e[i]+e[i+1]===r&&(r=e[i],e.splice(i,2)),r}function Df(e,t,n){let r=[];for(let t=0;t<e.length;t+=3)r.push(t);r.sort((t,n)=>e[t+1]-e[n+1]);let i=new Map,a=new Map,o=new Map,s=new Map,c=0,l=!0,u=0;for(let t of r){let r=e[t],d=e[t+1],f=e[t+2],p=f+Math.floor(f*n);(d!==c||p!==f)&&(l=!1),i.set(r,c),a.set(r,p),o.set(r,d),s.set(r,f),c+=p,u=Math.max(u,p)}let d=c+(yf.tiny?8:Math.max(4*t,c>>3,u+(u>>3)));return{at:i,size:a,first:o,count:s,free:[],end:c,cap:d,base:++Sf,packed:l}}var Of=(e,t)=>t>0&&e>=t?(e-t)*2+1:e*2;function kf(e,t){let n=[];for(let r=0;r*4+1<e.length;r++){let i=e[r*4+1];i>0&&n.push(Of(r,t),e[r*4],i)}return n}function Af(e,t,n){let r=e.slice();for(let i=0;i*4+1<e.length;i++)r[i*4]=e[i*4+1]>0?n.at.get(Of(i,t))??0:0;return r}function jf(e,t){let n=[];for(let r=0;r<t.length;r+=3){let i=t[r+1],a=t[r+1]+t[r+2]-1;for(;i<=a&&!(e[i]>0);)i++;if(i>a)continue;for(;!(e[a]>0);)a--;let o=Math.floor(e[i]/32),s=Math.floor(e[a]/32)+e[a]%32;n.push(t[r],o,s-o)}return n}function Mf(e){let t=[];for(let n=0;(n+1)*680<=e.length;n++){let r=1/0,i=-1/0;for(let t=n*680;t<(n+1)*680;t+=4)e[t+1]>0&&(r=Math.min(r,e[t]),i=Math.max(i,e[t]+e[t+1]));i>r&&t.push(n,r,i-r)}return t}function Nf(e,t){let n=e.slice();for(let r=0;(r+1)*680<=e.length;r++){let i=t.at.get(r),a=t.first.get(r)??0;for(let t=r*680;t<(r+1)*680;t+=4)n[t]=e[t+1]>0&&i!==void 0?i+e[t]-a:0}return n}function Pf(e,t){for(let n=0;n<t.length;n+=3){let r=t[n]*680,i=0;for(let t=0;t<170;t++)i+=e[r+t*4+1];if(e[r]!==t[n+1]||i!==t[n+2])return!1}return!0}var Ff={drop:typeof location<`u`&&new URLSearchParams(location.search).get(`trainNames`)===`drop`},If=e=>e===`r32f`?1:e===`rg32f`?2:4,Lf={r32f:[33326,6403],rg32f:[33328,33319],rgba32f:[34836,6408],rgba8:[32856,6408]},Rf=e=>{let t=e;return new Uint32Array(t.buffer,t.byteOffset,t.length)},zf=(e,t)=>{if(!(e>0))return 0;let n=e+t*32;return n<1<<24?n:0},Bf=new Float32Array;function Vf(e,t,n,r,i){let a=t.first.get(n),o=t.count.get(n),s=e.srcs[0];if(!e.pack&&!e.shift&&s instanceof Float32Array&&e.per[0]===r&&(a+o)*r<=s.length)return s.subarray(a*r,(a+o)*r);Bf.length<o*r&&(Bf=new Float32Array(Math.max(o*r,Bf.length*2)));let c=Bf.subarray(0,o*r);if(e.pack)e.pack(c,a,o);else if(e.shift)for(let e=0;e<o;e++)c[e]=zf(s?.[a+e]??0,i);else if(c.fill(0),s)for(let e=0;e<o*r&&a*r+e<s.length;e++)c[e]=s[a*r+e];return c}function Hf(e,t,n,r,i,a,o){let s=n.count.get(r),c=e.layout.first.get(r),l=n.first.get(r),u=t.shift?e.shift?.get(r)??0:0;if(t.shift&&u!==i){let n=e.srcs[0],r=t.srcs[0];if(!n||!r)return n!==r;for(let e=0;e<s;e++)if(zf(n[c+e],u)!==zf(r[l+e],i))return!0;return!1}for(let n=0;n<t.srcs.length;n++){let r=a[n],i=o[n];if(!r||!i){if(!r!=!i)return!0;continue}if(e.srcs[n]===t.srcs[n]&&c===l)continue;let u=t.per[n],d=c*u,f=l*u,p=s*u;if(d+p>r.length||f+p>i.length)return!0;for(let e=0;e<p;e++)if(r[d+e]!==i[f+e])return!0}return!1}function Uf(e,t,n,r,i,a,o){let s=Lf[t][1],c=If(t),l=Math.floor(r/n),u=r%n;if(u&&i){let t=Math.min(i,n-u);e.texSubImage2D(e.TEXTURE_2D,0,u,l,t,1,s,e.FLOAT,a,o),o+=t*c,i-=t,l++}let d=Math.floor(i/n);d&&(e.texSubImage2D(e.TEXTURE_2D,0,0,l,n,d,s,e.FLOAT,a,o),o+=d*n*c,i-=d*n,l+=d),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,l,i,1,s,e.FLOAT,a,o)}function Wf(e,t,n,r,i,a,o){let s=e.gl,c=If(n);if(t&&e.keepGl&&t.kind===n&&t.layout===i&&!t.dirty&&t.srcs.length===a.srcs.length&&t.srcs.every((e,t)=>e===a.srcs[t]))return t.wrote=new Set,t.compared=!1,t;let l=Math.max(1,Math.ceil(i.cap/r)),u=!!t&&e.keepGl&&t.kind===n&&t.rows>=l,d=!u||t.layout.base!==i.base;if(!u){t&&s.deleteTexture(t.tex);let a=s.createTexture();s.bindTexture(s.TEXTURE_2D,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,Lf[n][0],r,l,0,Lf[n][1],s.FLOAT,null),e.gpuBytes.alloc+=r*l*c*4,t={tex:a,kind:n,rows:l,layout:i,srcs:[],shift:null,dirty:null,wrote:`all`}}let f=t;s.bindTexture(s.TEXTURE_2D,f.tex),s.pixelStorei(s.UNPACK_ALIGNMENT,4);let p=a.shift?new Map:null;if(d){let e=a.srcs[0],t;if(i.packed&&!a.pack&&!a.shift&&e instanceof Float32Array&&a.per[0]===c&&e.length>=i.end*c)t=e;else{t=new Float32Array(i.end*c);for(let[e,n]of i.at){let r=a.shift?a.shift(e):0;p?.set(e,r),t.set(Vf(a,i,e,c,r),n*c)}}Uf(s,n,r,0,i.end,t,0),f.wrote=`all`,f.compared=!1}else{let e=new Set,t=o&&o.from.length===f.srcs.length&&o.from.every((e,t)=>e===f.srcs[t])?o.keys:null;f.compared=!t;let l=t?[]:f.srcs.map(e=>e?Rf(e):null),u=t?[]:a.srcs.map(e=>e?Rf(e):null);for(let[o,d]of i.at){let m=a.shift?a.shift(o):0;p?.set(o,m),!(f.layout.at.get(o)===d&&f.layout.count.get(o)===i.count.get(o)&&!f.dirty?.has(o)&&(t?!t.has(o):!Hf(f,a,i,o,m,l,u)))&&(Uf(s,n,r,d,i.count.get(o),Vf(a,i,o,c,m),0),e.add(o))}f.wrote=e}return f.layout=i,f.srcs=a.srcs,f.shift=p,f.dirty=null,f}function Gf(e,t,n,r,i,a){let o=e.gl,s=If(t.kind);o.bindTexture(o.TEXTURE_2D,t.tex),o.pixelStorei(o.UNPACK_ALIGNMENT,4),t.dirty??=new Set;for(let e of i){let i=r.at.get(e),c=r.count.get(e);i!==void 0&&c!==void 0&&(Bf.length<c*s&&(Bf=new Float32Array(Math.max(c*s,Bf.length*2))),Uf(o,t.kind,n,i,c,Bf.subarray(0,c*s).fill(a),0),t.dirty.add(e))}}function Kf(e,t,n,r,i){let a=e.gl,o=If(t.kind),s=Math.max(1,Math.ceil(r.end/n)),c=a.createFramebuffer(),l=a.getParameter(a.READ_FRAMEBUFFER_BINDING);a.bindFramebuffer(a.READ_FRAMEBUFFER,c),a.framebufferTexture2D(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t.tex,0);let u=[];if(a.checkFramebufferStatus(a.READ_FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)u.push(-1);else{let e=new Float32Array(n*s*4);a.readPixels(0,0,n,s,a.RGBA,a.FLOAT,e);let t=new Uint32Array(e.buffer);for(let[e,n]of r.at){let a=Rf(Vf(i,r,e,o,i.shift?i.shift(e):0)),s=r.count.get(e),c=!1;for(let e=0;e<s&&!c;e++)for(let r=0;r<o;r++)if(t[(n+e)*4+r]!==a[e*o+r]){c=!0;break}c&&u.push(e)}}return a.bindFramebuffer(a.READ_FRAMEBUFFER,l),a.deleteFramebuffer(c),u}var qf=32768,Jf=e=>e+Math.max(Math.floor(e*Yf.room),Yf.min),Yf={room:1/4,min:256,tail:.5,fit:1/32,reach:64,block:128};function Xf(){Object.assign(Yf,{room:0,min:4,block:8,reach:4})}typeof location<`u`&&new URLSearchParams(location.search).get(`slotRoom`)===`tiny`&&Xf();var Zf=(e,t)=>(t+1<e.src.length?e.src[t+1]:e.count)-e.src[t];function Qf(e,t=Jf(e)){let n=Yf.block,r=e?Math.ceil(e/n):0,i=Math.floor((t-e)*(1-Yf.tail)),a=new Int32Array(r),o=new Int32Array(r);for(let e=0;e<r;e++)a[e]=e*n,o[e]=e*n+Math.floor(i*e/r);return{src:a,gpu:o,count:e,end:r?o[r-1]+e-a[r-1]:0,cap:t}}function $f(e,t){let n=0,r=e.src.length-1;for(;n<r;){let i=n+r+1>>1;e.src[i]<=t?n=i:r=i-1}return n}var ep=(e,t)=>{let n=$f(e,t);return e.gpu[n]+t-e.src[n]};function tp(e,t,n,r){if(!(n<=0))for(let i=$f(e,t),a=t,o=t+n;a<o;i++){let t=Math.min(o,e.src[i]+Zf(e,i));r(e.gpu[i]+a-e.src[i],a,t-a),a=t}}function np(e,t){let n=[];for(let r=0;r+1<t.length;r+=2){if(t[r+1]<=0)continue;let i=ep(e,t[r]);n.push(i,ep(e,t[r]+t[r+1]-1)+1-i)}return n}function rp(e){let t=[];for(let n=0;n<e.src.length;n++)t.push(e.gpu[n],e.src[n],Zf(e,n));return t}function ip(e,t,n){let r=[],i=[],a=[],o=(e,t,n)=>{let o=r.length-1;o>=0&&i[o]+a[o]===t&&(e<0?r[o]<0:r[o]>=0&&r[o]+a[o]===e)?a[o]+=n:(r.push(e),i.push(t),a.push(n))};for(let n=0;n+2<t.length;n+=3){let r=t[n],i=t[n+1],a=t[n+2];i<=0||(a<0?o(-1,r,i):tp(e,a,i,(e,t,n)=>o(e,r+t-a,n)))}op(r,a);let s=[];for(let e=0;e<r.length;e++)r[e]>=0&&s.push(e);let c=s.length,l=e=>e===0?0:r[s[e-1]]+a[s[e-1]],u=t=>t===c?e.cap:r[s[t]],d=new Float64Array(c+2),f=new Float64Array(c+1);for(let e=0,t=0;e<r.length;e++)r[e]>=0?(f[t+1]=f[t]+a[e],t++):d[t+1]+=a[e];for(let e=0;e<=c;e++)d[e+1]+=d[e];let p=(e,t)=>d[t+1]-d[e]+f[t]-f[e],m=new Int32Array(r.length).fill(-1),h=e=>e===0?0:s[e-1]+1,g=e=>e===c?r.length:s[e],_=[],v=-1,y=-1;for(let e=0;e<=c;e++){if(d[e+1]===d[e])continue;if(d[e+1]-d[e]<=u(e)-l(e)){let t=l(e);for(let n=h(e);n<g(e);n++)m[n]=t,t+=a[n];_.push(l(e),t);continue}let t=e,n=e,r=()=>u(n)-l(t)>=p(t,n)*(1+Yf.fit),i=Math.max(Yf.reach*(d[e+1]-d[e]),Yf.reach*Yf.block);for(;!r();){if(t===0&&n===c||p(t,n)>i)return null;(t>0?a[s[t-1]]:1/0)<=(n<c?a[s[n]]:1/0)?t--:n++,t<=y&&(t=Math.min(t,v))}let o=p(t,n),f=l(t),b=n===c?Math.min(u(n)-f,Math.ceil(o*9/8)+64):u(n)-f,x=b-o,S=x>>1,C=x-S,w=g(e),T=0;for(let e=h(t);e<g(n);e++)m[e]=f+T+Math.floor(C*T/o)+(e>=w?S:0),T+=a[e];for(;_.length&&_[_.length-2]>=f;)_.length-=2;_.push(f,f+b),v=t,y=n,e=n}let b=[],x=[],S=[];for(let e=0;e<r.length;e++){let t=m[e]>=0?m[e]:r[e];m[e]>=0&&S.push(t,i[e],a[e]);let n=b.length-1;n>=0&&x[n]+(i[e]-b[n])===t||(b.push(i[e]),x.push(t))}let C=0;for(let e=0;e<r.length;e++)C=Math.max(C,(m[e]>=0?m[e]:r[e])+a[e]);let w={src:Int32Array.from(b),gpu:Int32Array.from(x),count:n,end:C,cap:e.cap},T=[];for(let e=0;e<w.src.length;e++)T.push(w.gpu[e],Zf(w,e));for(let e=0;e<_.length;e+=2)T.push(_[e],_[e+1]-_[e]);let E=[];for(let t=0;t<e.src.length;t++)E.push(e.gpu[t],Zf(e,t));return{layout:w,spans:_,items:S,holes:ap(E,T)}}function ap(e,t){let n=e=>{let t=[];for(let n=0;n+1<e.length;n+=2)e[n+1]>0&&t.push([e[n],e[n]+e[n+1]]);return t.sort((e,t)=>e[0]-t[0])},r=n(e),i=n(t),a=[],o=0;for(let[e,t]of r){let n=e;for(;o<i.length&&i[o][1]<=n;)o++;for(let e=o;e<i.length&&i[e][0]<t&&n<t;e++)i[e][0]>n&&a.push(n,i[e][0]-n),n=Math.max(n,i[e][1]);n<t&&a.push(n,t-n)}return a}function op(e,t){let n=-1,r=!0;for(let t=0;t<e.length&&r;t++)e[t]>=0&&(r=e[t]>n,n=e[t]);if(r)return;let i=[];for(let t=0;t<e.length;t++)e[t]>=0&&i.push(t);let a=[...new Set(i.map(t=>e[t]))].sort((e,t)=>e-t),o=new Map(a.map((e,t)=>[e,t+1])),s=new Float64Array(a.length+1),c=new Int32Array(a.length+1).fill(-1),l=new Float64Array(i.length),u=new Int32Array(i.length).fill(-1);i.forEach((n,r)=>{let i=0,d=-1;for(let t=o.get(e[n])-1;t>0;t-=t&-t)s[t]>i&&(i=s[t],d=c[t]);l[r]=i+t[n],u[r]=d;for(let t=o.get(e[n]);t<=a.length;t+=t&-t)l[r]>s[t]&&(s[t]=l[r],c[t]=r)});let d=0;for(let e=1;e<i.length;e++)l[e]>l[d]&&(d=e);let f=new Set;for(;d>=0;d=u[d])f.add(i[d]);for(let t of i)f.has(t)||(e[t]=-1)}var sp=.75,cp=.7,lp=.71,up=1.24,dp=2,fp=.17,pp=.11,mp=.7,X=2048,Z=1024,hp=.6,gp=`0.14`,_p=10,vp=7,yp=e=>`vec2 q[13]; ${Array.from({length:13},(t,n)=>`q[${n}] = ${e}${n>>1}.${n&1?`zw`:`xy`};`).join(` `)}`,bp=e=>`flat ${e} vec4 v_at;\nflat ${e} highp int v_inst;`,xp=`vec2 centrePoint(int inst, int i, vec2 node, vec2 mid, vec2 along, vec2 across) {
  int t = inst * 13 + i;
  vec2 P = texelFetch(u_stline, ivec2(t % ${X}, t / ${X}), 0).xy;
  vec4 h = project(node + P);
  vec2 s = h.xy / h.w * (u_viewport * 0.5) - mid;
  return vec2(dot(s, along), dot(s, across));
}`,Sp=Math.floor(2048/_p),Cp=6,wp=`0.3`,Tp=(e,t)=>{let n=e=>`vec3(${Fn(e).map(e=>(e/255).toFixed(4)).join(`, `)})`;return[`v_color = ${n(e[0][1])};`,...e.slice(1).map(([r,i],a)=>`v_color = mix(v_color, ${n(i)}, clamp((${t} - ${e[a][0].toFixed(4)}) / ${(r-e[a][0]).toFixed(4)}, 0.0, 1.0));`)].join(`
    `)},Ep=Tp(se,`a_speed`),Dp=Tp(j,`pv`),Op=.5,kp=1.5,Ap=`0.15`,jp=`0.6`,Mp=`bool selectedLine(int c) {
  if (c == u_sel_line) return true;
  for (int i = 0; i < 16; i++) {
    if (i >= u_sel_n) break;
    if (u_sel_set[i] == c) return true;
  }
  return false;
}`,Np=`#version 300 es
precision highp float;
precision highp int;
${W}
uniform vec2 u_viewport;
uniform vec3 u_width;        // normal, extra when selected, each track's once apart (T-658)
uniform float u_casing;      // extra px for the casing pass, 0 for the colour pass
uniform vec3 u_casing_rgb;   // white, or dark in the dark theme (game/shades.ts)
uniform float u_cap;         // > 0: no wider than this (px), the track drawn through stations (T-236)
uniform int u_kind;          // 0 track, 1 lines, 2 preview
uniform int u_sel_line;
uniform int u_sel_n;         // T-1812: more lines drawn selected, a selected group's: how many, and which
uniform int u_sel_set[16];
uniform int u_sel_edge;
uniform ivec2 u_hot;         // the hovered line and bare track edge, -1 none (T-730)
uniform highp sampler2D u_ahead_lines; // T-4145: per line id (LINES_W wide), 1: drawn ahead of the network (map/lineAhead.ts), its network strokes not
uniform highp sampler2D u_ahead_edges; // per edge id (TEX_W wide), 1: neither track nor lines on it drawn from the network
uniform ivec2 u_ahead_n;     // how many line and edge ids those cover, 0 none
uniform int u_ahead;         // T-4114: 1 for the passes drawing the strokes ahead
uniform int u_only_sel;
uniform int u_bp_part;       // T-695: 0 every stroke, 1 all but blueprint, 2 blueprint only
uniform vec4 u_lanes;        // T-658: 4 m in px, how far the tracks have parted (0-1), how far the
                             // stroke has grown to their width (0-1), a blueprint track's width apart
uniform int u_lane_mode;     // 0 one stroke, 1 the band under both tracks, 2 the right track, 3 the left
uniform float u_pass_off;    // T-2233: px from the centre line to a passing station's outer track, 0 not drawn
uniform float u_dim;        // line strokes other than the selected line's: share of full strength (T-233)
uniform vec2 u_mute;        // T-2058 prototype: those strokes' width share (0 as built) and colour mixed to the casing's
uniform int u_by_level;
uniform int u_by_speed;
uniform int u_by_profit;      // T-2420: coloured by u_profit, per edge id (TEX_W wide), u_profit_n of them
uniform highp sampler2D u_profit;
uniform int u_profit_n;
uniform vec3 u_level_colours[7];
uniform vec3 u_track;
uniform vec3 u_bad;
uniform vec3 u_sel;
uniform vec2 u_bp;           // blueprint track (T-322): its middle's width and each rail's (px)
uniform vec3 u_bp_mid;       // its middle, light blue
uniform vec3 u_bp_rail;      // its two rails, dark blue
uniform vec3 u_bp_off_mid;   // the same switched off (T-333): cold grey rails round a nearly white
uniform vec3 u_bp_off_rail;  // middle in the light theme, dim in the dark one (game/shades.ts)
uniform vec3 u_bp_off_fade;  // what its other colours are mixed towards
uniform highp sampler2D u_line_colours;
uniform int u_full_pass;     // T-819: 1 the pass drawing a red band this much (px) wider than the
uniform float u_full_px;     // casing under the lines on track at capacity, nothing else; 2 (T-1284) the
uniform float u_full_out;    // casing's colour this much (px) wider again, and the red band in dashes
uniform float u_full_dash;   // of this period (px), so it reads on a red line; a crowded band's red edges (T-2184) are drawn with its colour pass
uniform vec3 u_full_rgb;
uniform int u_ghost;         // T-1038: 1 for the preview pass, whose placement strokes are the ghost
uniform int u_ghost_layer;   // T-1054: -1 the other strokes; 0 a ghost's outline, 1 its rails, 2 its middle
uniform vec3 u_ghost_rgb;    // the outline
uniform vec2 u_ghost_min;    // the ghost's least width across its rails (px), and its outline's both sides together
uniform vec3 u_hsr;          // T-1097: high-speed strokes' width as a multiple (one stroke, built), and the
                             // stroke widths (px) between which its centre line comes in (a tram's wires too)
uniform vec3 u_wire;         // T-2927: a tram's wires on built track and lines (T-3006: white)
uniform float u_band;        // T-1799: how far lines sharing track are drawn side by side (0-1)
uniform int u_band_traffic;  // 1: the Traffic view's bands, each its riders' width (a_wmul.yz)
uniform float u_band_gap;    // T-2126: px of casing between bands side by side
uniform float u_band_m;     // T-2132: px a metre of ground is drawn, for a band's metres to its ribbon's middle
uniform int u_level_hide;   // T-3420: the levels not drawn, a bit each from level -3; a line not drawn has its colour's alpha 0
in vec4 a_seg;
in uint a_colour;
in uint a_edge;
in float a_level;
in float a_flags;
in float a_speed;
in vec3 a_wmul;            // width as a multiple of the line width (riders, T-084), 1 otherwise; the
                           // Traffic view's band shift at its start and end, line widths left (T-1799)
in vec2 a_lane;             // T-658: how far apart its two tracks are at its start and end, 0-1
in vec2 a_full;             // T-819, T-1160: in the traffic view, the line segment's mark: below 0 track at capacity, above 0 its busiest hour's load over the rated load (T-2236), 0 none; and local units along its run to its start (T-2184)
in vec4 a_band;             // T-1799: its band's shift left at its start and end (share of 16 line widths), 1 - its width share at both
in vec2 a_band_m;           // T-2132: metres left from its track to its ribbon's middle at its start and end (share of 64)
out vec3 v_color;
out float v_alpha;
out vec4 v_cap;             // px: along from the segment's start, along to its end, across, half the width
flat out vec4 v_stripe;     // T-817: high-speed track's centre line, its colour and half width (px), 0 none
flat out float v_stripe_only; // 1: only that line is drawn (bare track between its parted tracks)
flat out vec4 v_wire;       // T-2927: a tram's wires, their colour and how far each one's middle is from the centre (px)
flat out float v_wire_hw;   // and each one's half width (px), 0 none
flat out float v_wire_dash; // T-3378: a busway's centre line dashed at this period (px), 0 solid
flat out float v_road;      // T-3378: 1 on a built busway, drawn as a road the bus lines under it show through
flat out float v_dash;      // T-1284: the red band's dash period (px), 0 for every other stroke
out float v_along;          // T-2184: px along the stroke's run, so dashes keep one length round curves
flat out vec4 v_inner;      // T-2184: a band's red edges over its neighbours: its colour's half width, the red's and the rim's px, strength; 0 none
flat out float v_aa;        // T-2183: a band's colour's half width (px), its sides smoothed so the gap between bands keeps its width; 0 none
${Mp}
${gc}
void main() {
  v_inner = vec4(0.0);
  v_aa = 0.0;
  int flags = int(a_flags + 0.5);
  // T-4262: a slot of a network's set no segment holds (strokeSlots.ts F_HOLE)
  if ((flags & ${qf}) != 0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  bool hsr = (flags & 256) != 0;
  bool tram = (flags & 4096) != 0;
  // T-3378: a busway, drawn as tram track (its flag is set too) in a road's grey with a dashed white centre line
  bool busway = (flags & 16384) != 0;
  bool striped = hsr;
  v_stripe = vec4(0.0);
  v_stripe_only = 0.0;
  v_wire = vec4(0.0);
  v_wire_hw = 0.0;
  v_wire_dash = 0.0;
  v_road = 0.0;
  v_dash = u_full_pass == 1 ? u_full_dash : 0.0;
  // T-3420: a line the player hid, and track and lines on a hidden level, a ramp fading toward it
  if (u_kind == 1 && texelFetch(u_line_colours, ivec2(int(a_colour) % ${Z}, int(a_colour) / ${Z}), 0).a < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (u_ahead == 0 && u_kind != 2 && int(a_edge) < u_ahead_n.y && texelFetch(u_ahead_edges, ivec2(int(a_edge) % ${X}, int(a_edge) / ${X}), 0).r > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (u_kind == 1 && u_ahead == 0 && int(a_colour) < u_ahead_n.x && texelFetch(u_ahead_lines, ivec2(int(a_colour) % ${Z}, int(a_colour) / ${Z}), 0).r > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float shown0 = 1.0, shown1 = 1.0;
  if (u_level_hide != 0 && u_kind != 2) {
    float hq = floor(a_level / 256.0);
    shown0 = levelShown(hq / 32.0 - 4.0);
    shown1 = levelShown((a_level - hq * 256.0) / 32.0 - 4.0);
  }
  bool sel = (u_kind == 1 && selectedLine(int(a_colour))) || (u_kind == 0 && int(a_edge) == u_sel_edge);
  bool blueprint = (flags & 1) != 0;
  bool placement = (flags & 32) != 0;
  // the ghost is drawn as blueprint track in three layers, outline then rails then middle (T-1054)
  bool ghost = u_ghost == 1 && placement;
  if (ghost ? u_ghost_layer < 0 : u_ghost_layer >= 0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // blueprint track is two dark blue rails either side of a light blue middle (T-322, Anita): the
  // rails are its casing pass, drawn for every segment before any middle, so the joints are clean;
  // the middle is a line wide, so a line planned along it fills it and the rails show either side
  bool bpTrack = blueprint && !placement && u_kind == 0;
  bool swOff = (flags & 64) != 0;
  // (T-3378: a built busway has no casing: the bus lines are drawn under the track, and show through its road)
  if ((u_only_sel == 1 && !sel) || (u_casing > 0.0 && blueprint && !placement && !bpTrack) || (busway && u_kind == 0 && u_casing > 0.0 && !blueprint && !placement) || (u_bp_part == 1 && blueprint) || (u_bp_part == 2 && !blueprint)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // a line planned along blueprint fills the track's middle (T-331: narrower than a line now)
  bool bpLine = blueprint && !placement && u_kind == 1;
  // double track as its two tracks close in (T-658): first the stroke grows to the pair's width
  // (u_lanes.z), then the two tracks part inside it (u_lanes.y), so its outline never jumps
  // a turn-back crossover (T-658d) goes from one track to the other: drawn once, as a track
  bool turnback = (flags & 128) != 0;
  if (turnback && (u_lane_mode != 2 || u_casing > 0.0)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // a passing station's outer track (T-2233): one track, its lane how far out along its bow
  bool passing = (flags & 1024) != 0;
  if (passing && (u_pass_off <= 0.0 || u_casing > 0.0 || u_lane_mode == 1 || u_lane_mode == 3)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float lfm = turnback || (passing && u_lane_mode == 2) ? 1.0 : passing ? 0.0 : max(a_lane.x, a_lane.y), G = u_lanes.x, t = u_lanes.y;
  // a station's split on single track (T-3212) widens only once double track's two tracks part
  // (Anita: no thickening before the tracks show); further out it is single track's width
  bool split = (flags & 8192) != 0;
  float lfw = split ? lfm * t : lfm;
  bool bpShape = bpTrack || bpLine || ghost;
  float lt = (blueprint && !placement) || ghost ? u_lanes.w : u_width.z * (tram ? ${sp.toFixed(2)} : 1.0);
  float tw = tram ? ${sp.toFixed(2)} : 1.0;
  // (T-3580: a line's Traffic view width is its riders' alone, the same on single and double track)
  bool trafficLine = u_kind == 1 && u_band_traffic == 1;
  float tk = tram || turnback || passing || trafficLine ? 1.0 : mix(mix(${lp.toFixed(2)}, ${up.toFixed(2)}, lfw), 1.0, u_lanes.z);
  float core = bpShape ? u_bp.x * tw * tk + 2.0 * u_bp.y : u_width.x * tw * tk;
  int id = gl_VertexID;
  float along = float(id & 1);
  // lines sharing track side by side (T-1799): each a band narrower than a line, shifted across;
  // every casing is drawn before any colour, so the bands get one outline round them all. In the
  // Traffic view each band is its riders' width (a_wmul.yz the shifts); through a station's box
  // (u_cap) every view takes the Line view's slots, a line wide each before the cap
  float bandOn = u_kind == 1 ? u_band : 0.0;
  bool shared = bandOn > 0.0 && max(a_band.z, a_band.w) > 0.0;
  bool tBand = u_band_traffic == 1 && u_cap <= 0.0;
  float wmul = shared && u_cap > 0.0 ? 1.0 : a_wmul.x;
  float bandW = tBand ? 1.0 : 1.0 - bandOn * mix(a_band.z, a_band.w, along);
  // (T-3533: bare track is never drawn narrower than its two tracks' outer edges, G + lt, from the first zoom
  // they would be; a line keeps the ramp, its width is its riders' in the Traffic view)
  float grow = (u_kind == 0 ? 1.0 : u_lanes.z) * max(0.0, lfw * (G + lt) - core * (bpShape ? 1.0 : wmul));
  float extra = sel ? u_width.y : 0.0;
  bool muted = u_kind == 1 && u_mute.x > 0.0 && !sel;
  if (muted) bandW *= u_mute.x;
  bool full = u_full_pass == 1 || u_full_pass == 2;
  bool fullOut = u_full_pass == 2;
  // a crowded stretch on a band of shared track: its red edges drawn after every
  // line's colour (pass 3), over the bands beside it, since under the ribbon's casing they would not show
  bool waitIn = shared && tBand && a_full.x > 0.0;
  // (T-2347: drawn with the line's colour, in the line's own order, so no line's edges lie over a line above it)
  bool late = waitIn && u_kind == 1 && u_casing <= 0.0 && u_only_sel == 0 && u_full_pass == 0;
  if (late) v_dash = u_full_dash;
  if (full && (!(u_kind == 1 && a_full.x != 0.0) || waitIn)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float fs = a_full.x < 0.0 ? 1.0 : a_full.x > 0.0 ? ${Op.toFixed(3)} + ${.5.toFixed(3)} * clamp((a_full.x - ${1 .toFixed(3)}) / ${.5.toFixed(3)}, 0.0, 1.0) : 0.0;
  float cas = full ? u_casing + u_full_px + ${Ap} * u_width.x * wmul + (fullOut ? u_full_out : 0.0) : u_casing;
  float w, lane_off = 0.0;
  if (u_lane_mode == 0) {
    w = (ghost ? core
      : bpTrack ? u_bp.x * tw * tk + extra + (u_casing > 0.0 ? 2.0 * u_bp.y : 0.0)
      : bpLine ? u_bp.x * tw * tk * bandW + extra + cas
      : u_width.x * wmul * tk * (hsr ? u_hsr.x : 1.0) * (tram ? ${sp.toFixed(2)} : 1.0) * bandW + extra + cas) + grow;
    // T-2126: a band of shared track a pixel narrower in colour than its slot, the casing showing between
    // (none for a line easing out of the ribbon to its full width)
    if (shared && u_casing <= 0.0 && !full) {
      w = max(1.0, w - u_band_gap * clamp(mix(a_band.z, a_band.w, along) / ${(1-In).toFixed(2)}, 0.0, 1.0));
    }
  } else {
    // the gap opens from the middle while the pair's width stays: each track is half of what is
    // left; the band under both is the pair's width, or the traffic width behind them (Anita,
    // 2026-10-19)
    float gap = t * (G - lt);
    // (a split takes single track's widths and its tracks part with the gap, so it opens out of
    // single track's width instead of jumping to the pair's)
    float wl = lfm > 0.0 && !split ? 0.5 * (max(core, G + lt) - gap) : mix(core, lt, t);
    float half_ = 0.5 * (gap + wl);
    lane_off = split ? t * half_ : half_;
    float band = max(core * (bpShape ? 1.0 : wmul), lfw * 2.0 * half_ + wl);
    bool casing = u_casing > 0.0;
    bool keep = u_lane_mode == 1
      ? !ghost && (casing ? !bpTrack : (u_kind == 1 && !blueprint) || (striped && u_kind == 0))
      : (casing ? bpTrack : true) && (u_lane_mode == 2 || lfm > 0.0);
    if (!keep) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    w = u_lane_mode == 1 ? band + extra + cas
      : ghost ? wl
      : bpTrack || bpLine ? (casing ? wl : max(0.0, wl - 2.0 * u_bp.y))
      : wl;
    if (u_cap > 0.0 && u_lane_mode > 1) w = min(w, 0.5 * u_cap);
  }
  // T-3378: a built busway is one road as wide as double track's two tracks (G + lt) once they would part
  if (busway && u_kind == 0 && (u_lane_mode == 0 || u_lane_mode == 2) && !bpShape && !ghost) w = max(w, G + lt + extra + cas);
  if (u_cap > 0.0) w = min(w, u_cap);
  if (ghost) {
    w = max(w, u_ghost_min.x);
    w = u_ghost_layer == 0 ? w + u_ghost_min.y : u_ghost_layer == 2 ? max(0.0, w - 2.0 * u_bp.y) : w;
  }
  // thinner than a pixel (zoomed far out, T-205): a pixel wide and fainter, rather than broken up
  float faint = clamp(w, 0.05, 1.0);
  float floorPx = 1.0;
  if (u_kind == 0 && !(tram || turnback || passing)) {
    floorPx = mix(1.0, ${dp.toFixed(1)}, lfw * (1.0 - u_lanes.z));
    // a blueprint's middle and a ghost's inner layer sit between rails of their own
    if ((bpShape && u_casing <= 0.0 && !ghost) || (ghost && u_ghost_layer == 2)) floorPx = max(1.0, floorPx - 2.0 * u_bp.y);
  }
  w = max(w, floorPx);
  if (late) {
    float hr = 0.5 * (u_full_px + ${Ap} * w), ho = 0.5 * u_full_out;
    v_inner = vec4(0.5 * w, hr, ho, fs);
    w += 2.0 * (hr + ho);
  } else if (shared && u_casing <= 0.0 && !full && u_lane_mode == 0) {
    // (half a pixel more each side, for the smoothed edge)
    v_aa = 0.5 * w;
    w += 1.0;
  }
  float side = id < 2 ? -1.0 : 1.0;
  vec4 c0 = project(a_seg.xy);
  vec4 c1 = project(a_seg.zw);
  vec2 half_vp = u_viewport * 0.5;
  vec2 s0 = c0.xy / c0.w * half_vp;
  vec2 s1 = c1.xy / c1.w * half_vp;
  vec2 dir = s1 - s0;
  float len = length(dir);
  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  vec4 c = along < 0.5 ? c0 : c1;
  vec2 off = nrm * side * w * 0.5 + dir * (along * 2.0 - 1.0) * w * 0.5;
  // a line's strokes run in its run 0's direction (T-319); each of its two tracks takes the line's
  // colour, so the stroke is the same whichever side trains keep to (the train shader's u_keep)
  float lv = along < 0.5 ? a_lane.x : a_lane.y;
  if (turnback) lv = 2.0 * lv - 1.0;
  if (passing) off += nrm * ((flags & 2048) != 0 ? 1.0 : -1.0) * mix(u_lane_mode == 2 ? lane_off : 0.0, u_pass_off, lv);
  else if (u_lane_mode > 1) off -= nrm * (u_lane_mode == 2 ? 1.0 : -1.0) * lv * lane_off;
  // the slot in line widths from the ribbon's middle, and the middle in metres from the track, each
  // at the zoom in view (T-2132); through a station's box (u_cap) the bands close up as they narrow to fit
  if (bandOn > 0.0) {
    float toMid = mix(a_band_m.x, a_band_m.y, along) * ${64 .toFixed(1)} * u_band_m;
    off += nrm * bandOn * (tBand ? u_width.x * mix(a_wmul.y, a_wmul.z, along) + toMid
      : (u_width.x * mix(a_band.x, a_band.y, along) * ${16 .toFixed(1)} + toMid) * (u_cap > 0.0 ? min(1.0, u_cap / (${In.toFixed(2)} * u_width.x)) : 1.0));
  }
  c.xy += off / half_vp * c.w;
  gl_Position = c;
  // round caps (T-673): the quad runs half a width past each end; the fragment shader rounds it
  float ext = (along * 2.0 - 1.0) * w * 0.5, ua = along * len + ext;
  v_cap = vec4(ua, len - ua, side * w * 0.5, w * 0.5);
  v_along = a_full.y * len / max(length(a_seg.zw - a_seg.xy), 1e-9) + ua;
  // Blueprint is solid but lighter (T-311): the colour mixed towards white, opaque, because
  // segments overlap at every joint and see-through blueprint would show a bead there. Lines
  // that do not run (faded) stay see-through.
  bool bp = blueprint && !placement;
  v_alpha = (!placement && !bp && (flags & 2) != 0 ? 0.55 : 1.0) * faint * (u_kind == 1 && !sel ? u_dim : 1.0) * (along < 0.5 ? shown0 : shown1);
  // the height at this end (levelCode in network.ts), its colour blended between the whole levels either side
  float lq0 = floor(a_level / 256.0);
  float lh = clamp(3.0 - ((along < 0.5 ? lq0 : a_level - lq0 * 256.0) / 32.0 - 4.0), 0.0, 6.0);
  int lo = int(floor(lh));
  vec3 lc = mix(u_level_colours[lo], u_level_colours[min(lo + 1, 6)], lh - float(lo));
  bool bpMid = false;
  if (ghost && u_ghost_layer < 2) v_color = u_ghost_layer == 0 ? u_ghost_rgb : u_bp_rail;
  // T-1152: a weaker edge towards the casing's colour, not see-through, which would bead at the joints
  else if (u_casing > 0.0) v_color = bpTrack ? (swOff ? u_bp_off_rail : u_bp_rail) : placement && !ghost ? u_sel : fullOut ? u_casing_rgb : full ? mix(u_casing_rgb, u_full_rgb, fs) : u_casing_rgb;
  else if ((flags & 16) != 0) v_color = u_bad;
  else if ((u_kind == 2 && !placement) || u_by_level == 1) v_color = lc;
  else if (u_by_speed == 1) {
    ${Ep}
  }
  // T-3130: a ghost has no profit (its edge id, all ones, read as -1 found the texture's zero: deep red)
  else if (u_by_profit == 1 && !placement) {
    int ei = int(a_edge);
    float pv = ei < u_profit_n ? texelFetch(u_profit, ivec2(ei % ${X}, ei / ${X}), 0).x : 1e30;
    if (pv > 1e29) v_color = u_track;
    else {
      ${Dp}
    }
  }
  else if (placement) v_color = ghost ? u_bp_mid : vec3(1.0);
  else if (u_kind == 0 && bpTrack && !sel) { v_color = swOff ? u_bp_off_mid : u_bp_mid; bpMid = true; }
  else if (u_kind == 0) v_color = sel ? u_sel : busway ? mix(u_track, u_casing_rgb, 0.3) : u_track;
  else v_color = texelFetch(u_line_colours, ivec2(int(a_colour) % ${Z}, int(a_colour) / ${Z}), 0).rgb;
  // other blueprint colours (a planned line, a selected blueprint, by height or speed) lighter
  if (bp && !bpMid && u_casing <= 0.0) v_color = swOff ? mix(v_color, u_bp_off_fade, 0.8) : mix(v_color, vec3(1.0), 0.45);
  bool hot = (u_kind == 1 && int(a_colour) == u_hot.x) || (u_kind == 0 && int(a_edge) == u_hot.y);
  if (hot && u_casing <= 0.0) v_color = mix(v_color, vec3(1.0), ${wp});
  if (muted && u_casing <= 0.0) v_color = mix(v_color, u_casing_rgb, u_mute.y);
  // high-speed track (T-817): a thin centre line along the stroke, light on built track (dark in
  // the dark theme), the rail colour on blueprint; once its tracks part, the stroke's own colour
  // between them
  vec3 rail = bpTrack ? (swOff ? u_bp_off_rail : u_bp_rail) : ghost ? u_bp_rail : placement ? u_sel : u_casing_rgb;
  // T-1097: on a narrow built stroke no centre line, which would leave little of the colour
  float hs = u_lane_mode == 0 ? (bpShape || placement ? max(0.3, 0.18 * w) : 0.18 * w * smoothstep(u_hsr.y, u_hsr.z, w)) : max(0.3, 0.08 * G);
  if (striped && u_casing <= 0.0 && u_lane_mode < 2 && !full && (!ghost || u_ghost_layer == 2) && hs >= 0.1) {
    v_stripe = vec4(u_lane_mode == 0 ? rail : (bpTrack || placement ? rail : v_color), hs);
    v_stripe_only = u_lane_mode == 1 && u_kind == 0 ? 1.0 : 0.0;
  }
  // T-2927: a tram's two wires, coming in as high-speed track's centre line does; one along each track
  // once they part (blueprint's only then: between its rails there is no room for two more lines)
  if (tram && u_casing <= 0.0 && u_lane_mode != 1 && !(bpShape && u_lane_mode == 0) && !full && !late && (!ghost || u_ghost_layer == 2)) {
    float hw = max(${(mp/2).toFixed(2)}, ${(pp/2).toFixed(3)} * w) * (u_lane_mode > 1 ? 1.0 : smoothstep(u_hsr.y, u_hsr.z, w));
    if (hw >= 0.1) {
      v_wire = vec4(bpShape || placement ? rail : u_wire, u_lane_mode == 0 ? ${fp.toFixed(3)} * w : 0.0);
      v_wire_hw = hw;
    }
    if (busway) {
      v_road = bpShape || placement ? 0.0 : 1.0;
      v_wire.w = 0.0;
      v_wire_dash = max(6.0, 12.0 * u_band_m);
    }
  }
  // T-1125: a line at capacity a little darker under its red edge, as strong as the edge (T-1152)
  if (u_kind == 1 && a_full.x != 0.0 && u_casing <= 0.0 && !full) v_color = mix(v_color, vec3(0.0), ${gp} * fs);
  // the band behind a line's two tracks, pale so they stand out on it
  if (u_lane_mode == 1 && u_casing <= 0.0) v_color = mix(v_color, u_casing_rgb, 0.6 * t);
}`,Pp=`#version 300 es
precision highp float;
in vec3 v_color;
in float v_alpha;
in vec4 v_cap;
flat in vec4 v_stripe;
flat in float v_stripe_only;
flat in vec4 v_wire;
flat in float v_wire_hw;
flat in float v_wire_dash;
flat in float v_road;
flat in float v_dash;
in float v_along;
flat in vec4 v_inner;
flat in float v_aa;
uniform vec3 u_full_rgb;
uniform vec3 u_casing_rgb;
uniform float u_full_out;
out vec4 o;
void main() {
  float past = -min(v_cap.x, v_cap.y);
  // T-2184, T-2347: a crowded band's quad is its colour's width plus its red edges (v_inner.x the colour's half width)
  bool edge = v_inner.x > 0.0 && abs(v_cap.z) >= v_inner.x;
  float hw = v_inner.x > 0.0 ? v_inner.x : v_cap.w;
  float a = past > 0.0 ? clamp(0.5 - (length(vec2(past, v_cap.z)) - hw), 0.0, 1.0) * v_alpha : v_alpha;
  if (v_dash > 0.0 && (v_inner.x <= 0.0 || edge) && mod(v_along, v_dash) > 0.6 * v_dash) discard;
  vec3 c = v_color;
  // the red edges, as a line's own outside its casing, in a rim of the casing's colour
  if (edge) {
    // (no round caps: at a run's end, where the band's width changes, they would ring it)
    float d = abs(v_cap.z);
    if (past > 0.0) discard;
    a = v_alpha;
    c = mix(u_casing_rgb, u_full_rgb, v_inner.w * clamp(v_inner.x + v_inner.y + 0.5 - d, 0.0, 1.0));
    a *= clamp(v_inner.x + v_inner.y + v_inner.z + 0.5 - d, 0.0, 1.0);
  }
  if (v_aa > 0.0) {
    // T-2223: the cap as round as the sides, not half a pixel fatter (it pinched the gap at every
    // joint), and a sharp ramp, so a gap falling between two pixels still leaves them 70% casing
    float d = v_aa + 0.5 - (past > 0.0 ? length(vec2(past, v_cap.z)) : abs(v_cap.z));
    a = v_alpha * clamp(1.6 * d - 0.5, 0.0, 1.0);
  }
  if (v_stripe.w > 0.0) {
    float s = clamp(v_stripe.w + 0.5 - abs(v_cap.z), 0.0, 1.0);
    c = mix(c, v_stripe.rgb, s);
    if (v_stripe_only > 0.5) { c = v_stripe.rgb; a *= s; }
  }
  float wire = v_wire_hw > 0.0 && (v_wire_dash <= 0.0 || mod(v_along, v_wire_dash) < 0.5 * v_wire_dash) ? clamp(v_wire_hw + 0.5 - abs(abs(v_cap.z) - v_wire.w), 0.0, 1.0) : 0.0;
  c = mix(c, v_wire.rgb, wire);
  // T-3378: a built busway's road: its kerbs solid, between them see-through, so a bus line under it shows; its dashes solid
  if (v_road > 0.5) {
    float kerb = max(1.0, 0.15 * v_cap.w);
    float k = clamp(abs(v_cap.z) - (v_cap.w - kerb) + 0.5, 0.0, 1.0);
    a *= max(max(0.3, k), wire);
  }
  o = vec4(c * a, a);
}`,Fp=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform vec2 u_radius;   // dot radius, ordinary and transfer (px)
uniform float u_line;    // a line's width (px): a station covers the lines through it
uniform float u_ring;    // its dark rim (px)
uniform float u_boxes;   // 1: platforms along the track; 0: dots (zoomed out)
uniform highp int u_no_bp; // 1: blueprint stations are not drawn (Settings' Show blueprints)
uniform vec2 u_fixed;   // a box's half width (T-204, T-239): px at BOX_WIDTH_ZOOM, and local
                         // units per px there; the width on the ground, and the least on screen (T-553)
uniform float u_pass_half; // a box with passing tracks is at least this wide either side, px (T-2233)
uniform highp int u_pass; // stations: 0 every one but the selected, 1 the selected only
uniform highp int u_layer; // 0 the dark shape, 1 the white inside the rim, 2 riders waiting (T-219)
uniform highp int u_room; // 1: the waiting rooms joined to the boxes instead (T-1416)
uniform highp int u_bld;  // T-2219: 1 only stations in no station building, 2 only those in one, 0 all
uniform float u_pixel;
in vec3 a_st;
in vec2 a_axis;          // half the platform along its track at its middle, local units
in vec4 a_shape;         // the platform's middle from the node (xy), half the turn along it (z, not read), half its true width (w), local units
in float a_sel;          // 1 drawn selected, -1 not drawn (on a hidden level, T-3420)
in vec4 a_crowd;         // riders waiting (T-219): how full the platform's + and - side is (0-1),
                         // and whether that side is full (zw)
in vec2 a_dcrowd;        // zoomed out (T-228): the station's fullest platform side, 0-1, and 1 if
                         // it is full
uniform highp sampler2D u_stline; // RG32F, per station 13 texels: its track's centre line from the node (T-254)
out vec2 v_p;            // in the platform's frame at its middle, px
flat out vec3 v_size;    // half length, half width; 1 a waiting room, 3 a terminal
flat out float v_dot;    // the dot's radius, 0 for a platform
flat out float v_alpha;
flat out vec4 v_crowd;
flat out vec4 v_scr;     // a dot's frame on the screen (T-553): where its x and y axes point, as
                         // (x.x, y.x, x.y, y.y) with the screen's y up, so a pie can start at 12 o'clock
flat out float v_lane;   // 1 on double track: a platform each side of its two tracks close in (T-658); 2 with passing tracks (T-2249);
                         // a one-track station (T-3332): +-(10 + how far its band's middle is off the centre line, px), + or - its side
uniform vec4 u_one;      // T-3332, T-3615: the track a one-track station's bar covers from the centre line, away from its platform's side and towards it, px; rail (xy) and tram (zw)
uniform vec4 u_one_mid;  // T-3540: the same on track drawn as one (ST_ONE_MID)
flat out vec2 v_bulge;   // a one-track station's bulge: how far it sticks out and its half length, px, 0 none
uniform highp int u_hot_st[16]; // the hovered stations (T-730), u_hot_n of them
uniform highp int u_hot_n;
flat out float v_hot;
// for the fragment shader's centre line (T-254, T-3192): the station's node (local units) and its
// platform's middle on the screen (px, y up), and the station's index in u_stline; -1 a straight
// line v_size.x either side of the middle
${bp(`out`)}
${xp}
// the point of the centre line t along it from its middle (stationGeometry.ts centreAt)
vec2 centreAt(vec2 q[13], float t) {
  float total = 0.0;
  for (int i = 0; i < 12; i++) total += length(q[i + 1] - q[i]);
  float step = total / ${12 .toFixed(1)};
  if (step < 1e-6) return q[6];
  float u = t / step + ${6 .toFixed(1)};
  int f = int(clamp(floor(u), 0.0, ${11 .toFixed(1)}));
  return mix(q[f], q[f + 1], u - float(f));
}
void main() {
  v_hot = 0.0;
  for (int k = 0; k < 16; k++) if (k < u_hot_n && u_hot_st[k] == gl_InstanceID) v_hot = 1.0;
  // T-3420, T-3560: a station on a switched-off level (a_sel -1) is drawn faint, without its crowd
  float lvFade = a_sel < -0.5 ? ${dc.toFixed(2)} : 1.0;
  v_dot = 0.0;
  v_bulge = vec2(0.0);
  v_scr = vec4(1.0, 0.0, 0.0, 1.0);
  v_crowd = a_crowd;
  int flags = int(a_st.z + 0.5);
  // 2: double track with passing tracks (T-2249)
  v_lane = (flags & 16) != 0 ? ((flags & ${he}) != 0 ? 2.0 : 1.0) : 0.0;
  v_alpha = ((flags & 8) != 0 ? 0.3 : (flags & 2) != 0 ? 0.6 : 1.0) * lvFade; // 8: a blueprint switched off (T-333)
  vec2 half_vp = u_viewport * 0.5;
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  bool boxes = u_boxes > 0.5;
  bool sel = a_sel > 0.5;
  bool noCrowd = !boxes || (flags & 2) != 0 || max(a_crowd.x, a_crowd.y) <= 0.0 || lvFade < 1.0;
  bool noAnnex = u_room > 0 && (!boxes || (flags & 32) == 0);
  bool inBld = (flags & ${Te}) != 0;
  if ((u_no_bp == 1 && (flags & 2) != 0) || (u_pass == 1) != sel || (u_layer == 2 && noCrowd) || noAnnex || (u_bld == 1 && inBld) || (u_bld == 2 && !inBld)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // zoomed out a dot's pie is its platforms' crowd (T-228, T-553): the fullest side's share, and
  // whether it is full
  if (!boxes) v_crowd = vec4(a_dcrowd, 0.0, 0.0);
  // T-3540: a station on single track has one platform, filled as its fuller side (as its dot is)
  else if ((flags & ${ye}) != 0) v_crowd = vec4(vec2(max(a_crowd.x, a_crowd.y)), vec2(max(a_crowd.z, a_crowd.w)));
  vec2 mid = a_st.xy + a_shape.xy;
  vec4 c = project(mid);
  vec4 e = project(mid + a_axis);
  vec4 q = project(mid + vec2(-a_axis.y, a_axis.x));
  vec2 cs = c.xy / c.w * half_vp;
  vec2 axis = e.xy / e.w * half_vp - cs, nrm = q.xy / q.w * half_vp - cs;
  float len = length(axis);
  vec2 along = len > 1e-6 ? axis / len : vec2(1.0, 0.0);
  vec2 across = length(nrm) > 1e-6 ? normalize(nrm) : vec2(-along.y, along.x);
  v_scr = vec4(along.x, across.x, along.y, across.y);
  float axisLoc = length(a_axis);
  // a box is as wide on the ground as a plain line and its rim are at BOX_WIDTH_ZOOM less a
  // quarter, whatever lines are drawn wider (T-239), so its length and width scale together and
  // it keeps one shape from there in; further out it keeps that width on screen (T-553)
  float perLoc = axisLoc > 1e-9 ? len / axisLoc : 0.0;
  float hw = max(max(a_shape.w, u_fixed.x * u_fixed.y) * perLoc, boxes ? u_fixed.x : 0.0);
  // T-3540: a tram stop's box narrower
  bool tramBox = (flags & ${ke}) != 0;
  if (tramBox) hw *= ${me.toFixed(2)};
  // wide enough for its outer tracks' trains (T-2233)
  if (boxes && (flags & ${he}) != 0) hw = max(hw, u_pass_half);
  // a dot covers a plain line through it as drawn now
  float cover = 0.3 * u_line + u_ring + u_pixel;
  float hl = max(len, hw);
  // zoomed out every station is its own dot at its platform's middle (T-313)
  if (!boxes) v_dot = max(((flags & 1) != 0 ? u_radius.y : u_radius.x) * ((flags & ${ke}) != 0 ? ${cp.toFixed(2)} : 1.0), cover);
  float lo, hi, xl, xh;
  // the quad's offset from the platform's middle and its axes on screen (a waiting room's own)
  vec2 shift = vec2(0.0), ra = along, rn = across;
  v_at = vec4(a_st.xy, cs);
  v_inst = -1;
  if (v_dot > 0.0) {
    v_size = vec3(hl, hw, 0.0);
    lo = -v_dot - 1.0;
    hi = v_dot + 1.0;
    xl = -v_dot - 1.0;
    xh = v_dot + 1.0;
  } else {
    // the track's own line along the platform (T-254, Anita: "ideally we actually fit the
    // track"), in the frame at the middle; the band is hw either side of it, the quad round it
    vec2 q[13];
    float total = 0.0;
    vec2 mn = vec2(1e20), mx = vec2(-1e20);
    v_inst = gl_InstanceID;
    for (int i = 0; i < 13; i++) {
      q[i] = centrePoint(gl_InstanceID, i, a_st.xy, cs, along, across);
      if (i > 0) total += length(q[i] - q[i - 1]);
      mn = min(mn, q[i]);
      mx = max(mx, q[i]);
    }
    hl = max(0.5 * total, hw);
    // never shorter than it is wide: the end stretches carry on
    float ext = hl - 0.5 * total;
    v_size = vec3(hl, hw, 0.0);
    // T-3332: a one-track station: a thin bar on its track with a bulge at the middle on its side (the
    // fragment shader moves the band and adds the bulge; the quad keeps room for both)
    float room = hw;
    // (a one-platform station's bar: its middle across, signed, and half width; its waiting room joins it)
    vec2 oneBar = vec2(0.0, hw);
    if ((flags & ${Kt}) != 0) {
      // (T-3615: sized by its box, as stationGeometry.ts oneBar; T-3540: on track drawn as one)
      vec4 cov4 = (flags & ${n}) != 0 ? u_one_mid : u_one;
      vec2 cov = tramBox ? cov4.zw : cov4.xy;
      float span = cov.x + cov.y, ends = max(${(2*Ke).toFixed(2)} * hw, span), bump = max(${(2*Bn).toFixed(2)} * hw + span, ends);
      vec3 bar = vec3(0.5 * ends - cov.x, 0.5 * ends, bump - ends);
      v_size.y = bar.y;
      v_bulge = vec2(bar.z, ${d.toFixed(2)} * hl);
      v_lane = ((flags & ${Wt}) != 0 ? -1.0 : 1.0) * (10.0 + bar.x);
      room = bar.x + bar.y + bar.z;
      oneBar = vec2(((flags & ${Wt}) != 0 ? -1.0 : 1.0) * bar.x, bar.y);
    }
    lo = mn.y - room - ext - 1.0;
    hi = mx.y + room + ext + 1.0;
    xl = mn.x - room - ext - 1.0;
    xh = mx.x + room + ext + 1.0;
    // a terminal's buffer stop end is drawn thick (T-1416, T-1527, the fragment shader)
    if ((flags & 256) != 0 && (flags & 512) != 0) {
      v_size.z = 3.0;
      lo -= ${ne.toFixed(2)} * u_ring;
      hi += ${ne.toFixed(2)} * u_ring;
    }
    if (u_room > 0) {
      // T-1416: the waiting room, joined to the box's side at its middle, its inner edge inside the
      // box's rim so the two are one white shape with one outline, on the side facilityPlace.ts
      // picked (T-1528). As stationGeometry.ts stationAnnexes. Its riders stand in it from its
      // middle out (T-219's fill).
      vec2 qm = q[6];
      vec2 dl = q[7] - q[5];
      dl = length(dl) > 1e-6 ? normalize(dl) : vec2(1.0, 0.0);
      vec2 nl = vec2(-dl.y, dl.x);
      if (nl.y * ((flags & 64) != 0 ? 1.0 : -1.0) < 0.0) nl = -nl;
      float l = clamp(0.35 * hl, 1.2 * hw, 2.5 * hw), d = hw, at = 0.0;
      float edge = min(min(dot(centreAt(q, at - l) - qm, nl), dot(centreAt(q, at) - qm, nl)), dot(centreAt(q, at + l) - qm, nl));
      vec2 rc = qm + dl * at + nl * (edge + dot(nl, vec2(0.0, oneBar.x)) + oneBar.y - 2.0 * u_ring - u_pixel + d);
      shift = along * rc.x + across * rc.y;
      ra = along * dl.x + across * dl.y;
      rn = along * nl.x + across * nl.y;
      v_scr = vec4(ra.x, rn.x, ra.y, rn.y);
      v_inst = -1;
      v_size = vec3(l, d, float(u_room));
      lo = -d - 1.0;
      hi = d + 1.0;
      xl = -l - 1.0;
      xh = l + 1.0;
      v_lane = 0.0;
      v_bulge = vec2(0.0);
      v_crowd = vec4(vec2(max(a_crowd.x, a_crowd.y)), vec2(max(a_crowd.z, a_crowd.w)));
    }
  }
  v_p = vec2(corner.x < 0.0 ? xl : xh, corner.y < 0.0 ? lo : hi);
  c.xy += (shift + ra * v_p.x + rn * v_p.y) / half_vp * c.w;
  gl_Position = c;
}`,Ip=`#version 300 es
precision highp float;
${W}
uniform vec2 u_viewport;
uniform float u_ring;
uniform float u_bridge;  // the white's half width, local units
uniform highp int u_pass;
uniform highp int u_no_bp; // 1: links to a blueprint station are not drawn
in vec4 a_ends;          // its two ends, local units
in vec2 a_bflag;         // drawn selected (both stations are), faded (either is a blueprint)
out vec2 v_p;
flat out vec3 v_size;
flat out float v_dot;
flat out float v_alpha;
flat out vec4 v_crowd;
flat out vec4 v_scr;
flat out float v_lane;
flat out vec2 v_bulge;
uniform highp int u_hot_st[16]; // the bridges between hovered stations (T-730)
uniform highp int u_hot_n;
flat out float v_hot;
${bp(`out`)}
void main() {
  v_hot = 0.0;
  for (int k = 0; k < 16; k++) if (k < u_hot_n && u_hot_st[k] == gl_InstanceID) v_hot = 1.0;
  v_dot = 0.0;
  v_lane = 0.0;
  v_bulge = vec2(0.0);
  v_scr = vec4(1.0, 0.0, 0.0, 1.0);
  v_crowd = vec4(0.0);
  v_alpha = a_bflag.y > 0.5 ? 0.6 : 1.0;
  vec2 half_vp = u_viewport * 0.5;
  vec4 c0 = project(a_ends.xy), c1 = project(a_ends.zw);
  vec4 cx = project(a_ends.xy + vec2(u_bridge, 0.0));
  vec2 s0 = c0.xy / c0.w * half_vp, s1 = c1.xy / c1.w * half_vp;
  float len = length(s1 - s0);
  if ((u_pass == 1) != (a_bflag.x > 0.5) || len < 1e-3 || (u_no_bp == 1 && a_bflag.y > 0.5)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 u = (s1 - s0) / len, n = vec2(-u.y, u.x);
  float hw = length(cx.xy / cx.w * half_vp - s0) + u_ring, hl = 0.5 * len;
  v_size = vec3(hl, hw, 0.0);
  // a straight centre line (the stations' polyline frame, T-254)
  v_at = vec4(0.0);
  v_inst = -1;
  vec2 corner = vec2(float(gl_VertexID & 1) * 2.0 - 1.0, gl_VertexID < 2 ? -1.0 : 1.0);
  v_p = corner * vec2(hl + 1.0, hw + 1.0);
  vec4 c = project(0.5 * (a_ends.xy + a_ends.zw));
  c.xy += (u * v_p.x + n * v_p.y) / half_vp * c.w;
  gl_Position = c;
}`,Lp=`#version 300 es
precision highp float;
uniform float u_ring;
uniform vec3 u_ink;
uniform vec3 u_bad;
uniform vec3 u_crowd_rgb;
uniform highp int u_layer;
uniform float u_tint;    // 1: dots show their crowds as pies (T-228, T-553)
uniform float u_mask;    // 1: the white only marks the stencil (the track drawn through it, T-236)
uniform vec3 u_lanes;    // T-658: 4 m in px, how far double track's two tracks have parted (0-1), their narrowing close in (T-713)
uniform float u_pass_in; // T-2249: px from the centre line to a passing station's outer track's inner edge, 0 none drawn
uniform vec2 u_viewport;
uniform highp sampler2D u_stline;
${W}
in vec2 v_p;
flat in vec3 v_size;
flat in float v_dot;
flat in float v_alpha;
flat in vec4 v_crowd;
flat in vec4 v_scr;
flat in float v_lane;
flat in vec2 v_bulge;
flat in float v_hot;
${bp(`in`)}
${xp}
out vec4 o;
${_}
// blueprint track's colours (renderer.ts BP_RAIL_RGB, BP_MID_RGB); a blueprint station is drawn at alpha 0.6
#define BP_RIM vec3(0.184, 0.384, 0.702)
#define BP_FILL vec3(0.663, 0.804, 0.953)
void main() {
  bool bp = v_alpha > 0.45 && v_alpha < 0.99;
  // along and across the platform's own centre line (T-254), as the vertex shader has it; a dot's own frame
  vec2 f = v_p;
  if (v_dot <= 0.0) {
    vec2 q[13];
    for (int i = 0; i < 13; i++) {
      q[i] = v_inst < 0 ? vec2(-v_size.x + 2.0 * v_size.x * float(i) / ${12 .toFixed(1)}, 0.0)
        : centrePoint(v_inst, i, v_at.xy, v_at.zw, v_scr.xz, v_scr.yw);
    }
    f = polyFrame(v_p, q);
    // T-3332: a one-track station's band, off the centre line towards its side
    if (abs(v_lane) > 2.5) f.y -= sign(v_lane) * (abs(v_lane) - 10.0);
  }
  float d = v_dot > 0.0 ? length(v_p) - v_dot : boxSdf(f, v_size.xy);
  // T-3332: the bulge on a one-track station's side, a box from the bar's inner edge out
  if (v_dot <= 0.0 && v_bulge.x > 0.0) {
    float bl = v_bulge.y;
    d = min(d, boxSdf(vec2(f.x, f.y - sign(v_lane) * 0.5 * v_bulge.x), vec2(bl, v_size.y + 0.5 * v_bulge.x)));
  }
  float inner = clamp(0.5 - d - u_ring, 0.0, 1.0);
  // T-1416, T-1527: a terminal's buffer stop, the platform's -axis end where the track ends, is a
  // dark bar wider than the box so it shows past a train standing in it; v_size.z 1 a waiting
  // room, 3 a buffer stop
  bool terminal = v_dot <= 0.0 && v_size.z > 2.5;
  float cap = terminal ? ${E.toFixed(2)} * u_ring : u_ring;
  if (terminal) {
    inner *= clamp(f.x + v_size.x - cap + 0.5, 0.0, 1.0);
    d = min(d, boxSdf(vec2(f.x + v_size.x - 0.5 * cap, f.y), vec2(0.5 * cap, v_size.y + ${ne.toFixed(2)} * u_ring)));
  }
  float outer = clamp(0.5 - d, 0.0, 1.0);
  if (u_layer == 0) {
    // the whole shape dark, painted white inside the rim next; a blueprint (faded to 0.6, T-2930)
    // is blueprint track's blue: a dark blue rim round a light blue fill
    float a = (v_alpha < 0.99 && !bp ? outer - inner : outer) * (bp ? 1.0 : v_alpha);
    o = vec4(mix(bp ? BP_RIM : u_ink, vec3(1.0), ${jp} * v_hot) * a, a);
  } else if (u_layer == 1) {
    // marking where the track is drawn over the station (T-236): the white's inside, no colour
    if (u_mask > 0.5) {
      if (inner < 0.5 || v_dot > 0.0) discard;
      o = vec4(0.0);
      return;
    }
    float a = inner * (bp ? 1.0 : v_alpha);
    // a dot (zoomed out) shows its platforms' crowd as a pie (T-228, T-553): the white fills
    // clockwise from 12 o'clock with the crowd grey by the fullest side's share, red once full
    vec3 col = bp ? BP_FILL : vec3(1.0);
    float share = clamp(v_crowd.x, 0.0, 1.0);    if (v_dot > 0.0 && u_tint > 0.5 && share > 0.0) {
      vec2 s = vec2(dot(v_p, v_scr.xy), dot(v_p, v_scr.zw));
      float turn = atan(s.x, s.y);
      if (turn < 0.0) turn += 6.2831853;
      float r = length(s);
      float cover = share > 0.995 ? 1.0 : clamp(share * 6.2831853 * r - turn * r + 0.5, 0.0, 1.0) * clamp(turn * r + 0.5, 0.0, 1.0);
      col = mix(col, v_crowd.y > 0.5 ? u_bad : u_crowd_rgb, cover);
    }
    o = vec4(col * a, a);
  } else {
    // riders waiting (T-219): each side's half of the platform fills from its middle outwards, as
    // far as its share of the room to stand there, like a train's gauge; red once full (T-559);
    // right up to the rim (T-1121)
    vec2 p = f;
    float reach = v_size.x - (terminal && p.x < 0.0 ? cap : u_ring);
    // close in on double track (T-658) each side's riders stand on their own platform, from its
    // track out to the rim: the + side's trains travel along the axis, keeping right, so their
    // track and platform are on the + side
    // a one-track station (T-3332): its one platform's riders over the whole of its half box
    bool one = abs(v_lane) > 2.5;
    vec4 cr = !one ? v_crowd : v_lane < 0.0 ? v_crowd.yyww : v_crowd.xxzz;
    float tl = one ? 0.0 : u_lanes.y * min(v_lane, 1.0);
    float yin = tl * (0.5 + 0.5 * ${hp.toFixed(1)} * u_lanes.z) * u_lanes.x;
    // at a passing station (T-2249) on the island between the running track and the outer one,
    // where trains on both stop
    float yout = v_lane > 1.5 && v_lane < 2.5 && u_pass_in > 0.0 ? max(u_pass_in, yin + 1.0) : 1e9;
    float ap = inner * clamp(p.y - yin + 0.5, 0.0, 1.0) * clamp(yout - p.y + 0.5, 0.0, 1.0) * clamp(cr.x * reach - abs(p.x) + 0.5, 0.0, 1.0);
    float am = inner * clamp(0.5 - p.y - yin, 0.0, 1.0) * clamp(yout + p.y + 0.5, 0.0, 1.0) * clamp(cr.y * reach - abs(p.x) + 0.5, 0.0, 1.0);
    o = vec4((cr.z > 0.5 ? u_bad : u_crowd_rgb) * ap + (cr.w > 0.5 ? u_bad : u_crowd_rgb) * am, ap + am);
  }
}`,Rp=`#version 300 es
precision highp float;
uniform vec4 u_bbox;     // CSS px, y down: left, top, right, bottom
uniform vec2 u_css;      // the canvas, CSS px
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), gl_VertexID < 2 ? 0.0 : 1.0);
  vec2 s = mix(u_bbox.xy, u_bbox.zw, corner);
  gl_Position = vec4(s.x / u_css.x * 2.0 - 1.0, 1.0 - s.y / u_css.y * 2.0, 0.0, 1.0);
}`,zp=`#version 300 es
precision highp float;
uniform highp sampler2D u_shapes; // per shape SEL_STRIDE texels: middle, along; across, half length, half width; dot radius; its centre line in its frame (T-254)
uniform int u_count;
uniform float u_dpr;
uniform float u_height;  // the canvas, device px
uniform vec3 u_ink;
uniform float u_outline; // CSS px
uniform float u_glow;
out vec4 o;
${_}
void main() {
  vec2 p = vec2(gl_FragCoord.x, u_height - gl_FragCoord.y) / u_dpr;
  float d = 1e9;
  for (int i = 0; i < u_count; i++) {
    int k = i * ${_p};
    vec4 a = texelFetch(u_shapes, ivec2(k, 0), 0);
    vec4 b = texelFetch(u_shapes, ivec2(k + 1, 0), 0);
    vec4 c2 = texelFetch(u_shapes, ivec2(k + 2, 0), 0);
    float dotR = c2.x;
    vec2 r = p - a.xy;
    if (dotR > 0.0) { d = min(d, length(r) - dotR); continue; }
    // nowhere nearer than its middle's distance less its half length and width: skip the line
    if (length(r) - max(b.z, c2.z) - max(b.w, c2.w + abs(c2.y)) > d) continue;
    // its own centre line (T-254)
    ${Array.from({length:vp},(e,t)=>`vec4 t${t} = texelFetch(u_shapes, ivec2(k + ${3+t}, 0), 0);`).join(`
    `)}
    ${yp(`t`)}
    vec2 pf = polyFrame(vec2(dot(r, a.zw), dot(r, b.xy)), q);
    d = min(d, boxSdf(pf, b.zw));
    // T-3332: a one-track station's bulge: its middle across (y), half length (z), half width (w)
    if (c2.w > 0.0) d = min(d, boxSdf(vec2(pf.x, pf.y - c2.y), c2.zw));
  }
  float line = clamp(u_outline + 0.5 - d, 0.0, 1.0);
  float t = clamp((d - u_outline) / u_glow, 0.0, 1.0);
  float s = max(line, 0.35 * (1.0 - t) * (1.0 - t));
  o = vec4(u_ink * s, s);
}`,Bp=`
uniform float u_time;        // game seconds since the render epoch
uniform highp sampler2D u_phases;  // RGBA32F: t, s, v, a
uniform highp sampler2D u_meta;    // RGBA32F per profile: first phase, count, trip s, length m
uniform highp sampler2D u_samples; // RG32F: run 0 of each line, x/y local units
uniform highp sampler2D u_lines;   // RGBA32F per line: first sample, count, length m, step m
uniform highp sampler2D u_bend_at; // R32F per sample: its bend points' first times 32 plus their count (T-4075, network.ts bendAt)
uniform highp sampler2D u_bends;   // RG32F per bend point: its offset from the straight between its samples
uniform int u_back_base;           // T-3250: lines in the table (0 none); row base + line is that line's return run on its own way back, where it has one
in vec2 a_trip;              // profile, departure - epoch (s)
in float a_end;              // drawn until - epoch (s): standing at the terminal for its next departure (T-206)
in float a_lag;              // drawn this many seconds behind its timetable (T-1965, trainGuard.ts)

ivec2 tc(int i, int w) { return ivec2(i % w, i / w); }

// set by trainDist: how far through a stand after its first stop the train is (0-1), else -1
float g_stand = -1.0;
// set by trainDist: a return run drawn along its own way back (T-3250), as a run 0 of its own row
bool g_own = false;

/** The point at distance d (m) along run 0 of a line (L from the line table). */
vec2 lineAt(vec4 L, float d) {
  float first = L.x, count = L.y, len = L.z, step = L.w;
  float dd = clamp(d, 0.0, len);
  float i0 = clamp(floor(dd / step), 0.0, max(count - 2.0, 0.0));
  float seg = max(min(step, len - i0 * step), 1e-3);
  float f = clamp((dd - i0 * step) / seg, 0.0, 1.0);
  int si = int(first + i0);
  vec2 p0 = texelFetch(u_samples, tc(si, ${X}), 0).xy;
  vec2 p1 = texelFetch(u_samples, tc(si + 1, ${X}), 0).xy;
  vec2 p = mix(p0, p1, f);
  // T-4075: where the track bends between the two, through its bend points
  int code = int(texelFetch(u_bend_at, tc(si, ${X}), 0).x + 0.5);
  if (code > 0) {
    int m = code & 31, start = code >> 5;
    float u = f * float(m + 1);
    int j = min(int(floor(u)), m);
    vec2 a = j > 0 ? texelFetch(u_bends, tc(start + j - 1, ${X}), 0).xy : vec2(0.0);
    vec2 b = j < m ? texelFetch(u_bends, tc(start + j, ${X}), 0).xy : vec2(0.0);
    p += mix(a, b, u - float(j));
  }
  return p;
}

/** The train's distance along run 0 of its line now; false if it is not on the track. */
bool trainDist(out vec4 L, out float d, out int line) {
  int prof = int(a_trip.x + 0.5);
  vec4 M = texelFetch(u_meta, tc(prof, ${X}), 0);
  float tau = u_time - a_trip.y - a_lag;
  if (M.y < 0.5 || tau < 0.0 || (tau > M.z && u_time > a_end)) return false;
  int lo = int(M.x), hi = int(M.x + M.y) - 1;
  for (int k = 0; k < 18; k++) {
    if (lo >= hi) break;
    int mid = (lo + hi + 1) / 2;
    if (texelFetch(u_phases, tc(mid, ${X}), 0).x <= tau) lo = mid; else hi = mid - 1;
  }
  vec4 p = texelFetch(u_phases, tc(lo, ${X}), 0);
  float tt = max(tau - p.x, 0.0);
  if (p.w < 0.0) tt = min(tt, p.z / -p.w);
  float s = p.y + p.z * tt + 0.5 * p.w * tt * tt;
  if (lo > int(M.x) && lo < int(M.x + M.y) - 1) {
    vec4 p1 = texelFetch(u_phases, tc(lo + 1, ${X}), 0);
    if (p.z == 0.0 && p.w == 0.0) g_stand = clamp((tau - p.x) / max(p1.x - p.x, 1e-3), 0.0, 1.0);
    // braking into a stand: not there yet, though the stretch ahead may already be the next one
    else if (p.w < 0.0 && p1.z == 0.0 && p1.w == 0.0) g_stand = 0.0;
  }
  line = prof / 170;
  int run = (prof / 85) % 2;
  d = run == 0 ? s : M.w - s;
  L = texelFetch(u_lines, tc(line, ${Z}), 0);
  if (run == 1 && u_back_base > 0 && line < u_back_base) {
    vec4 B = texelFetch(u_lines, tc(u_back_base + line, ${Z}), 0);
    if (B.y > 1.5) { L = B; d = s; g_own = true; }
  }
  return true;
}`,Vp=`#version 300 es
precision highp float;
precision highp int;
${W}
uniform vec2 u_viewport;
uniform float u_px_per_unit;
uniform vec2 u_min_px;      // minimum length, width in px
uniform bool u_detail;
uniform float u_dpr;
uniform highp sampler2D u_cars;
uniform highp sampler2D u_line_colours;
uniform highp sampler2D u_fill;  // RG32F per sample: how full run 0's and run 1's trains are (T-084)
uniform highp sampler2D u_loads;   // R32F: riders aboard each trip of the hour per stretch (T-164)
uniform highp sampler2D u_stretch; // R32F per sample: its stop-to-stop stretch, run 0's numbering; -1 none
uniform int u_sel_line;            // stop editing (T-233): the edited line's trains stay as they are,
uniform int u_sel_n;               // T-1812: and a selected group's lines
uniform int u_sel_set[16];
uniform float u_dim;               // the others' share of full strength
uniform vec2 u_sel_trip;           // the selected train (T-242): profile, departure - epoch; x < 0 none
uniform highp int u_pass;          // 0 every train but the selected, 1 the selected's halo, 2 the selected
uniform float u_psi0;              // the anchor's isometric latitude (T-307): k = cosh(u_psi0 - y * PSI_PER_UNIT)
uniform highp sampler2D u_lane_tex; // RGBA32F per sample: how far apart its track's two tracks are, 0-1 (T-658), its line's band's shift (T-1799, line widths left of run 0) and metres to its ribbon's middle (T-2132)
uniform vec2 u_lane;               // px from the centre line to a track's once parted, how far parted (0-1)
uniform float u_bands;             // px a band's shift of one line width is drawn, 0 none (T-1799)
uniform float u_bands_m;           // and of a metre to its ribbon's middle (T-2132)
uniform vec2 u_passing;            // T-2233: px from the centre line to a passing station's outer track, 1 drawn there
uniform float u_keep;              // T-3297: 1 where trains keep right of their travel, -1 left
uniform int u_level_hide;          // T-3420: the levels not drawn (the strokes' u_level_hide), and per sample its height in levels
uniform highp sampler2D u_slevel;
out float v_alpha;
in vec2 a_load;               // this trip's first load in u_loads or -1, seconds to its last stop
in vec4 a_stand;              // its stand at the terminal (T-1785): from, until - epoch (s), the next
                              // trip's first load in u_loads or -1, else its riders leaving or -1
in vec4 a_bay;                // where it stands at its ends (T-2980, terminalBays.ts \`assignBays\`)
${Mp}
${Bp}
${gc}
out vec2 v_uv;
flat out float v_k;
out vec2 v_px;
out vec3 v_color;
out vec3 v_empty;
out float v_fill;
out float v_front;
out vec2 v_consist;
out float v_detail;
out float v_cab;
flat out float v_boat;

/** How far apart the two tracks are at distance d along run 0 (laneAt in network.ts), the
 * line's band's shift and metres there (bandAt), and m past a passing platform it stops at (T-2233). */
vec4 laneAt(vec4 L, float d) {
  float dd = clamp(d, 0.0, L.z);
  float i0 = clamp(floor(dd / L.w), 0.0, max(L.y - 2.0, 0.0));
  float f = clamp((dd - i0 * L.w) / max(min(L.w, L.z - i0 * L.w), 1e-3), 0.0, 1.0);
  int si = int(L.x + i0);
  return mix(texelFetch(u_lane_tex, tc(si, ${X}), 0), texelFetch(u_lane_tex, tc(si + (L.y > 1.5 ? 1 : 0), ${X}), 0), f);
}
/** A train's shift across, px: on its own track (T-658), or \`across\` of the way to it (-1 the other
 * track, T-2980), its band (T-1799, T-2132), and onto a passing station's outer track where it stops
 * (T-2233, network.ts \`passingTracks\`). */
float shiftAt(vec4 lb, float side, float across) {
  float base = side * across * u_lane.y * lb.x * u_lane.x + lb.y * u_bands + lb.z * u_bands_m;
  return mix(base, side * u_passing.x, u_passing.y * (1.0 - smoothstep(0.0, ${100 .toFixed(1)}, lb.w)));
}

// T-2980, set in main: its run and that run's length, m
int g_run = 0;
float g_len = 0.0;

/** A place distance of a_bay (terminalBays.ts bayP): below 0 is a through end's, \`-p - 1\` m. */
float bayP(float v) { return v < 0.0 ? -v - 1.0 : v; }
/** The nearest its middle may be to a run's end (terminalBays.ts endClear, T-3053). */
float endClear(float v, float trainM) { return v < 0.0 ? max(0.0, trainM * 0.5 + v + 1.0) : trainM * 0.5; }

/** The point \`d\` m along run 0, carried on straight past either end (into a terminal's siding). */
vec2 lineAtX(vec4 L, float d) {
  float k = min(20.0, L.z);
  if (d > L.z && k > 1e-3) { vec2 a = lineAt(L, L.z); return a + (a - lineAt(L, L.z - k)) * (d - L.z) / k; }
  if (d < 0.0 && k > 1e-3) { vec2 a = lineAt(L, 0.0); return a + (a - lineAt(L, k)) * -d / k; }
  return lineAt(L, d);
}

/** T-2980: how far across to its own track the point \`x\` m along run 0 of a train \`trainM\` long is
 * drawn (1 its own, -1 the other, between on a crossover or a siding's lead): crossing the scissors
 * into a dead end's other platform or out of it, leaving a through platform over the crossover
 * behind it, or into a terminal's siding and out to the other platform. */
float acrossAt(float x, float trainM) {
  float q = g_run == 0 ? g_len - x : x, r = g_run == 0 ? x : g_len - x;
  float sc = a_bay.x < 0.0 ? -1.0 : mod(a_bay.x, 4.0), ec = a_bay.z < 0.0 ? -1.0 : mod(a_bay.z, 4.0);
  if (r < q) {
    if (sc < 0.5 || sc > 1.5) return 1.0;
    float p = max(bayP(a_bay.y), trainM + 5.0);
    return mix(-1.0, 1.0, smoothstep(p, p + ${50 .toFixed(1)}, r));
  }
  if (ec > 0.5 && ec < 1.5) {
    float p = max(bayP(a_bay.w), trainM + 5.0);
    return mix(-1.0, 1.0, smoothstep(p, p + ${50 .toFixed(1)}, q));
  }
  return 1.0;
}

void main() {
  vec4 L;
  float d;
  int line;
  // the selected train is drawn last, over the others, with its halo under it (T-242)
  bool chosen = u_sel_trip.x >= 0.0 && abs(a_trip.x - u_sel_trip.x) < 0.5 && abs(a_trip.y - u_sel_trip.y) < 0.01;
  if ((u_pass == 0) == chosen || !trainDist(L, d, line)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // T-3420: a hidden line's trains
  if (texelFetch(u_line_colours, ivec2(line % ${Z}, line / ${Z}), 0).a < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float rawCars = texelFetch(u_cars, tc(line, ${Z}), 0).x;
  // a tram (T-2926): its sections as a whole number plus a half; 2.4 m across, sections end to end
  bool tram = rawCars >= 1.0 && fract(rawCars) > 0.25;
  if (tram) rawCars = floor(rawCars);
  // a bus (T-1464): one car under a full car's length, which is its value here; narrower than a train.
  // A boat (T-2194): below 0, its length in cars; one hull, 8 m across
  bool boat = rawCars < 0.0;
  bool bus = !boat && rawCars < 0.99;
  float cars = boat ? 1.0 : max(1.0, rawCars);
  // T-2957: a bus is one straight body; its minimum on-screen size is 0.65 as long (Anita undid the extra 10%, 2026-11-10)
  const float BUS_LEN = 0.65;
  float carM = boat ? -rawCars * 20.0 : bus ? rawCars * 20.0 : 20.0;
  v_boat = boat ? 1.0 : 0.0;
  int car = u_detail ? gl_VertexID / 6 : 0;
  if (float(car) >= cars) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float totalM = min(cars * carM, L.z);
  float pitchM = totalM / cars;
  int prof = int(a_trip.x + 0.5);
  vec4 M = texelFetch(u_meta, tc(prof, ${X}), 0);
  g_run = g_own ? 0 : (prof / 85) % 2;
  g_len = M.w;
  // T-3053: at a through end it stands with its middle at the stop, so up to half its length past the line's end
  float cLo = endClear(g_run == 0 ? a_bay.y : a_bay.w, totalM);
  float centre = clamp(d, cLo, max(cLo, L.z - endClear(g_run == 0 ? a_bay.w : a_bay.y, totalM)));
  d = centre;
  float offsetM = u_detail ? (float(car) + 0.5) * pitchM - totalM * 0.5 : 0.0;
  float carD = u_detail ? centre + offsetM : d;
  // T-3420, T-3560: a car on a switched-off level is drawn faint
  float lvShown = 1.0;
  if (u_level_hide != 0) {
    int sl = int(L.x + clamp(floor(clamp(carD, 0.0, L.z) / max(L.w, 1e-6)), 0.0, max(L.y - 1.0, 0.0)));
    lvShown = levelShown(texelFetch(u_slevel, tc(sl, ${X}), 0).x);
  }
  vec2 p = lineAtX(L, carD);
  // local units per metre of ground where the train is (T-307: mercator's scale, 1 / cos(lat))
  float kM = cosh(u_psi0 - p.y * ${C.toExponential(9)});
  // Both representations share the same width: splitting into cars must not shrink the train.
  // a bus (T-1798) is drawn 1.4 times its size from a distance and 1.2 times its real one close up
  vec2 px = max(bus ? u_min_px * vec2(0.77 * BUS_LEN, 0.77) : boat ? u_min_px * vec2(1.0, 1.3) : tram ? u_min_px * vec2(0.75, 0.885) : u_min_px, vec2(cars * carM, bus ? 2.5 : boat ? 8.0 : tram ? 2.4 : 3.0) * kM * u_px_per_unit * (bus ? 1.2 : 1.0));
  if (u_detail) px.x = max(bus ? 2.8 * BUS_LEN * u_dpr : 2.0 * u_dpr, pitchM * (bus ? 1.2 : 1.0) * kM * u_px_per_unit - (tram ? 0.0 : max(1.5 * u_dpr, kM * u_px_per_unit)));
  // on its own track as double track parts (T-658): narrowing to its true 3 m, so two trains
  // passing never touch, and keeping to its side of its direction of travel (T-319, u_keep)
  vec4 lb = laneAt(L, carD);
  float lane = u_lane.y * lb.x;
  px.y = mix(px.y, (tram ? 2.4 : 3.0) * kM * u_px_per_unit, lane);
  // Heading along the chord between the train's two ends (as its bogies sit on the track), not
  // the sample segment under its centre, which turns in steps on curves (T-047).
  float h = max(0.5 * px.x / u_px_per_unit / kM, 1.0);
  vec2 back = lineAtX(L, carD - h), front = lineAtX(L, carD + h);
  vec4 c = project(p);
  vec4 cb = project(back);
  vec4 cf = project(front);
  vec2 half_vp = u_viewport * 0.5;
  vec2 bs = cb.xy / cb.w * half_vp, fs = cf.xy / cf.w * half_vp;
  vec2 sdir = fs - bs;
  float sl = length(sdir);
  sdir = sl > 1e-6 ? sdir / sl : vec2(1.0, 0.0);
  vec2 nrm = vec2(-sdir.y, sdir.x);
  // T-2182: its two ends each shifted by the band there, so a train easing sideways with its band
  // turns with it rather than sliding crabwise
  float side = (g_run == 0 ? -1.0 : 1.0) * u_keep;
  vec4 lbb = laneAt(L, carD - h), lbf = laneAt(L, carD + h);
  float shB = shiftAt(lbb, side, acrossAt(carD - h, totalM)), shF = shiftAt(lbf, side, acrossAt(carD + h, totalM));
  if (shB != shF) {
    bs += nrm * shB;
    fs += nrm * shF;
    vec2 sd = fs - bs;
    float sl2 = length(sd);
    if (sl2 > 1e-6) {
      sdir = sd / sl2;
      nrm = vec2(-sdir.y, sdir.x);
      sl = sl2;
    }
    // (the ends back in the frame of the train's own centre, unshifted, for the bend below)
    float shC0 = shiftAt(lb, side, acrossAt(carD, totalM));
    bs -= nrm * shC0;
    fs -= nrm * shC0;
  }
  // A train as one pill bends with its track (T-189): along the circle through its two ends and
  // its middle, as a station's platform does (SHAPE_GLSL); a car close up bends along its own (a tram's
  // street corner is tighter than a car is long, T-4075). k: curvature, 1/px, towards +nrm; ends: where
  // the ends lie across the frame.
  float k = 0.0, ends = 0.0;
  if (!bus && sl > 1e-3) {
    float hc = 0.5 * sl, s = dot(c.xy / c.w * half_vp - 0.5 * (bs + fs), nrm);
    k = clamp(-2.0 * s / (hc * hc + s * s), -2.0 / px.x, 2.0 / px.x);
    ends = -s;
  }
  // Two independent triangles per car, so adjacent cars never share a strip across a bend.
  int tri = gl_VertexID % 6;
  int id = u_detail ? (tri == 0 ? 0 : tri == 1 ? 1 : tri == 2 ? 2 : tri == 3 ? 2 : tri == 4 ? 1 : 3) : gl_VertexID;
  vec2 corner = vec2(float(id & 1) * 2.0 - 1.0, id < 2 ? -1.0 : 1.0);
  // 1 px larger than the train all round, so the soft edge is never cut by the quad (T-047).
  vec2 halfq = px * 0.5 + 1.0;
  // The halo (T-242): room for the outline, the ring and the glow round the whole consist; bent no
  // tighter than its reach, so the bend's centre never falls inside it.
  if (u_pass == 1) {
    float reach = ${(Cp+6+4).toFixed(1)} * u_dpr;
    halfq += reach;
    k = clamp(k, -0.8 / halfq.y, 0.8 / halfq.y);
  }
  vec2 q = vec2(corner.x * halfq.x * (1.0 + halfq.y * abs(k)), corner.y < 0.0 ? min(0.0, ends) - halfq.y : max(0.0, ends) + halfq.y);
  float shift = shiftAt(lb, side, acrossAt(carD, totalM));
  c.xy += (sdir * q.x + nrm * (q.y + shift)) / half_vp * c.w;
  gl_Position = c;
  v_uv = q;
  v_k = k;
  v_px = px;
  vec3 lc = texelFetch(u_line_colours, ivec2(line % ${Z}, line / ${Z}), 0).rgb;
  v_color = lc * 0.48;
  v_alpha = (selectedLine(line) ? 1.0 : u_dim) * lvShown;
  // How full it is (T-084): the stretch it runs, from the sample ahead of it on its way.
  int run = (int(a_trip.x + 0.5) / 85) % 2;
  float i = floor(clamp(d, 0.0, L.z) / L.w) + (g_run == 0 ? 1.0 : 0.0);
  int si = int(L.x + clamp(i, 0.0, L.y - 1.0));
  vec2 f = texelFetch(u_fill, tc(si, ${X}), 0).xy;
  v_fill = run == 0 ? f.x : f.y;
  // Its own load from the boarding account where there is one (T-164); the fill above then only
  // says whether train loads are shown for this line. Empty once at its last stop, then filling
  // over its stand there with its next trip's riders (T-1785), as the platform empties.
  float st = texelFetch(u_stretch, tc(si, ${X}), 0).x;
  if (v_fill >= 0.0 && a_load.x >= 0.0 && st >= 0.0) {
    float aboard;
    if (u_time - a_trip.y - a_lag >= a_load.y) {
      float f = clamp((u_time - a_stand.x) / max(a_stand.y - a_stand.x, 1.0), 0.0, 1.0);
      aboard = f * (a_stand.z >= 0.0 ? texelFetch(u_loads, tc(int(a_stand.z + st + 0.5), ${X}), 0).x : max(a_stand.w, 0.0));
    } else {
      aboard = texelFetch(u_loads, tc(int(a_load.x + st + 0.5), ${X}), 0).x;
      // standing at a stop: from the load it came in with to the one it leaves with (T-1785); a
      // stand between stops has the same stretch behind it as ahead
      int sb = int(L.x + clamp(i + (g_run == 0 ? -2.0 : 2.0), 0.0, L.y - 1.0));
      float back = texelFetch(u_stretch, tc(sb, ${X}), 0).x;
      if (g_stand >= 0.0 && back >= 0.0 && abs(back - st) > 0.5) {
        float came = texelFetch(u_loads, tc(int(a_load.x + st + (run == 0 ? -1.0 : 1.0) + 0.5), ${X}), 0).x;
        aboard = mix(came, aboard, g_stand);
      }
    }
    // a boat holds its size's cars' riders (T-3892: told by its length, map/network.ts BOAT_CAR), a bus a third of a
    // car's (T-2195, T-2919, game/boarding.ts capacity)
    float held = boat ? (rawCars > -1.5 ? ${Qe[0].cars.toFixed(1)} : rawCars > -3.0 ? ${Qe[1].cars.toFixed(1)} : ${Qe[2].cars.toFixed(1)}) : bus ? ${ht.toFixed(6)} : cars;
    float seats = ${44 .toFixed(1)} * held, rated = ${160 .toFixed(1)} * held, crush = ${240 .toFixed(1)} * held;
    // T-2186: 1 at the rated load, then the second band to 2 at crush (game/boarding.ts gauge)
    v_fill = aboard <= seats ? 0.5 * aboard / seats : aboard <= rated ? 0.5 + 0.5 * (aboard - seats) / (rated - seats) : min(1.99, 1.0 + (aboard - rated) / (crush - rated));
    // packed to crush (the account never goes past it: whoever does not fit waits) draws with the
    // red edge, so a full train stands out from one nearly full (T-207)
    if (aboard >= crush - 0.5) v_fill = 2.0;
  } else {
    // no account for this train (its line's stops just changed, or demand is not in yet): no
    // gauge, rather than the forecast's average train in its place (T-230, Anita); striped as
    // "not worked out yet" where its line shows loads (T-324), never solid like a full train
    v_fill = v_fill >= 0.0 || v_fill < -1.5 ? -2.0 : -1.0;
  }
  v_empty = mix(lc, vec3(1.0), 0.18);
  v_front = g_run == 0 ? 1.0 : -1.0;
  v_consist = vec2(u_detail ? totalM * kM * u_px_per_unit : px.x, offsetM * kM * u_px_per_unit);
  v_detail = u_detail ? 1.0 : 0.0;
  v_cab = u_detail && (g_run == 0 ? float(car) == cars - 1.0 : car == 0) ? 1.0 : 0.0;
}`,Hp=`#version 300 es
precision highp float;
in vec2 v_uv;
flat in float v_k;
in vec2 v_px;
in vec3 v_color;
in vec3 v_empty;
in float v_fill;
in float v_front;
in vec2 v_consist;
in float v_detail;
in float v_cab;
in float v_alpha;
flat in float v_boat;
uniform float u_dpr;
uniform vec3 u_bad;
uniform highp int u_pass;
uniform vec3 u_ink;
uniform vec3 u_band;
uniform bool u_hollow;
out vec4 o;
${_}
void main() {
  // along the train's bend and across it (T-189)
  vec2 p = arc(v_uv, v_k);
  float r = v_detail > 0.5 || v_boat > 0.5 ? min(2.0 * u_dpr, v_px.y * 0.22) : v_px.y * 0.5;
  vec2 q = abs(p) - (v_px * 0.5 - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  if (v_boat > 0.5) {
    // a boat's hull (T-2194): its front third narrows to a point
    float hx = v_px.x * 0.5, hy = v_px.y * 0.5, bow = hx - min(0.66 * v_px.x, 1.6 * v_px.y);
    vec2 n = normalize(vec2(hy, hx - bow));
    d = max(d, dot(vec2(p.x * v_front - bow, abs(p.y) - hy), n));
  }
  if (u_pass == 1) {
    // the selected train's halo (T-242), from the train out: an outline in the map ink as a
    // selected station has (T-189), a band in the casing's colour, a ring of the same shape in the
    // ink, and a soft glow beyond it; dark, then white, in the light theme (T-543)
    float ol = ${2 .toFixed(1)} * u_dpr, gap = ${Cp.toFixed(1)} * u_dpr, gw = ${6 .toFixed(1)} * u_dpr;
    float edge = clamp(ol + 0.5 - d, 0.0, 1.0);
    float ring = clamp(1.25 * u_dpr + 0.5 - abs(d - gap), 0.0, 1.0);
    float t = clamp((d - gap - 1.25 * u_dpr) / gw, 0.0, 1.0);
    float glow = d > gap ? 0.35 * (1.0 - t) * (1.0 - t) : 0.0;
    float white = d > ol && d < gap ? 0.9 : 0.0;
    float s = max(max(edge, ring), glow);
    o = vec4(u_ink, 1.0) * s + vec4(u_band, 1.0) * white * (1.0 - s);
    return;
  }
  float a = clamp(0.5 - d, 0.0, 1.0) * v_alpha;
  vec3 core = v_color;
  vec3 rim = vec3(1.0);
  if (v_fill >= 0.0) {
    float back = (p.x + v_consist.y) * v_front + v_consist.x * 0.5;
    core = mix(v_empty, v_color, clamp(min(v_fill, 1.0) * v_consist.x - back + 0.5, 0.0, 1.0));
    if (v_fill > 1.0) core = mix(core, mix(v_color, u_bad, 0.65), clamp((v_fill - 1.0) * v_consist.x - back + 0.5, 0.0, 1.0));
    if (v_fill > 1.995) rim = u_bad;
  } else if (v_fill < -1.5) {
    // riders not worked out yet (T-324): diagonal stripes of the line colour and white
    float w = max(2.0, 2.0 * u_dpr);
    core = mod(p.x + p.y, 2.0 * w) < w ? v_empty : vec3(1.0);
  }
  // A front cab reads as a train once each car is large enough to see it.
  if (v_detail > 0.5 && v_px.x > 18.0 * u_dpr) {
    bool cab = v_cab > 0.5 && p.x * v_front > v_px.x * 0.30 && abs(p.y) < v_px.y * 0.30;
    if (cab) core *= 0.55;
  }
  // a full train's red edge is wider than the white one, so it reads at a glance (T-207; T-218,
  // Anita: "not super noticeable", 50% thicker than T-207's 2.6 px)
  float rimW = v_fill > 1.995 ? 3.9 : 1.7;
  // the start menu's logo (T-1567): white inside a rim of the line's colour
  if (u_hollow) { core = vec3(1.0); rim = v_color / 0.48; rimW = max(1.7, 0.28 * v_px.y); }
  vec3 col = mix(core, rim, clamp(d + rimW, 0.0, 1.0));
  o = vec4(col * a, a);
}`,Up=`#version 300 es
precision highp float;
precision highp int;
${Bp}
out vec2 v_pos;
void main() {
  vec4 L;
  float d;
  int line;
  v_pos = trainDist(L, d, line) ? lineAt(L, d) : vec2(1e9);
  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
}`,Wp=`#version 300 es
precision mediump float;
out vec4 o;
void main() { o = vec4(0.0); }`,Gp=3600,Kp=U(`#77746f`),qp=U(fe),Jp=U(`#a9cdf3`),Yp=U(`#2f62b3`),Xp=.16,Zp=.75,Qp=[[10,3],[11,5.25],[12,6],[15,9]],$p=[[9,.85],[12,3.9],[15,6.6]].map(([e,t])=>[e,t*Wn]),em=[[9,1.4],[11,1.25],[13,1]],tm=[3,5],nm=new Int32Array(16),rm=e=>new Float32Array(Math.max(1,e)*4).fill(-1);function im(e,t,n){let r=Math.min(n?.length??0,16);for(let e=0;e<r;e++)nm[e]=n[e];e.uniform1i(t.u_sel_n,r),e.uniform1iv(t.u_sel_set,nm)}function am(e,t){if(!t||t.length!==e.length)return e;let n=new Float32Array(e.length);for(let r=0;r<e.length;r++){let i=t[r];n[r]=i>=0?i:e[r]}return n}var om=.2,sm=[1.25,1.75],cm=On(`muteThin`)?null:[.45,.5],lm=!On(`bandGap`),um=!On(`bays`),dm=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function fm(e){let t=4*be(0)*R(e),n=Math.max(0,Math.min(1,(t-4)/3)),r=Math.max(0,Math.min(1,(t-7)/3)),i=1-om*Math.max(0,Math.min(1,(t-10)/6));return{gap:t,grow:n,t:r,narrow:i,share:hp*i,reach:n>0?.5*(1+hp*i)*t:0}}function pm(e,t){let n=fm(e),r=n.gap/4,i=Pt(e,Qp)*(1-n.t)+3*r*n.t,a=Math.max(6*r,i+S);return{off:a,half:a+i/2+t+1,mPx:r}}var mm=14,hm=U(`#a4a19d`),gm=.3;function _m(e){let t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=1;return t}function vm(e,t,n,r=0){let i=new Float32Array(Math.max(1,t)*2),a=e.seg,o=0;for(let s=r,c=0;c<t;s++,c++)c>0&&(e.colour[s]!==e.colour[s-1]||e.edge[s]!==e.edge[s-1]||a[s*4]!==a[s*4-2]||a[s*4+1]!==a[s*4-1])&&(o=0),n&&(i[c*2]=n(s)),i[c*2+1]=o,o+=Math.hypot(a[s*4+2]-a[s*4],a[s*4+3]-a[s*4+1]);return i}var ym=[`seg`,`colour`,`edge`,`level`,`flags`,`speed`,`lane`,`band`],bm=.25,xm=e=>e<10?2:+(e<12),Sm=1e3;function Cm(e,t,n){let r=t*6,i=n*6;for(let t=0;t<6;t++)if(e[i+t]!==e[r+t])return!0;return e[r]!==e[r+1]||e[r+2]!==e[r+3]||e[r+4]!==e[r+5]}var wm=8,Tm=10,Em=512;function Dm(e,t,n){let r=Math.max(1,Math.ceil(t/16)),i=[new Float32Array(r*4)],a=i[0],o=n?Math.max(0,Math.min(Math.floor(Math.min(n.upTo,t)/16),n.boxes[0].length/4,r)):0;o&&a.set(n.boxes[0].subarray(0,o*4));for(let n=o;n<r;n++){let r=1/0,i=1/0,o=-1/0,s=-1/0;for(let a=n*16,c=Math.min(t,a+16)*4;a*4<c;a++){let t=a*4;r=Math.min(r,e[t],e[t+2]),o=Math.max(o,e[t],e[t+2]),i=Math.min(i,e[t+1],e[t+3]),s=Math.max(s,e[t+1],e[t+3])}a[n*4]=r,a[n*4+1]=i,a[n*4+2]=o,a[n*4+3]=s}for(let e=a;e.length/4>wm;){let t=Math.ceil(e.length/4/wm),n=new Float32Array(t*4);for(let r=0;r<t;r++){let t=1/0,i=1/0,a=-1/0,o=-1/0;for(let n=r*wm;n<Math.min(e.length/4,(r+1)*wm);n++)t=Math.min(t,e[n*4]),i=Math.min(i,e[n*4+1]),a=Math.max(a,e[n*4+2]),o=Math.max(o,e[n*4+3]);n.set([t,i,a,o],r*4)}i.push(n),e=n}return i}function Om(e,t){let n=[];for(let r=0;r<e.length;r+=2){let i=n.length;i&&n[i-2]+n[i-1]>=e[r]-t?n[i-1]=e[r]+e[r+1]-n[i-2]:n.push(e[r],e[r+1])}return n}function km(e,t,n,r,i,a,o=0){let s=[],c=!0,l=(e,t)=>{let n=s.length;n&&s[n-2]+s[n-1]>=e?s[n-1]=t-s[n-2]:s.push(e,t-e)},u=(s,d)=>{let f=e[s],p=16*wm**s,m=d*p,h=Math.min(t,m+p);if(m>=h)return;let g=0,_=0,v=0,y=0,b=0;for(let e=0;e<4;e++){let[t,o]=n(f[d*4+(e&1?2:0)],f[d*4+(e&2?3:1)]);if(t!==t||o!==o){g=_=v=y=0,b=-1;break}t<-a&&g++,t>r+a&&_++,o<-a&&v++,o>i+a&&y++,t>=-a&&t<=r+a&&o>=-a&&o<=i+a&&b++}if(g===4||_===4||v===4||y===4)c=!1;else if(s<=o||b===4)l(m,h);else for(let t=d*wm;t<Math.min(e[s-1].length/4,(d+1)*wm);t++)u(s-1,t)},d=e.length-1;for(let t=0;t<e[d].length/4;t++)u(d,t);return c?null:s}function Am(e,t,n,r=0,i=1/0,a=e.count){let o=e.count,s=e.seg,c=e.stretch,l=e.band,u=[];for(let d=0;r<a;d++){if((d&255)==255&&performance.now()>i)return r;let a=r+1;for(;a<o&&a-r<Em;a++){let n=a*4;if(Math.abs(s[n]-s[n-2])+Math.abs(s[n+1]-s[n-1])>.001||e.colour[a]!==e.colour[r]||e.edge[a]!==e.edge[r]||e.level[a]!==e.level[r]||e.flags[a]!==e.flags[r]||c&&c[a]!==c[r]||l&&(Cm(l,r,a)||e.flags[r]&512)||t&&Math.abs(t[a]-t[r])>Tm)break}n[r]=1/0;let f=e=>e<a?s[e*4]:s[e*4-2],p=e=>e<a?s[e*4+1]:s[e*4-1];for(u.push(r,a,1/0);u.length;){let e=u.pop(),t=u.pop(),r=u.pop();if(t-r<2)continue;let i=f(r),a=p(r),o=f(t)-i,c=p(t)-a,l=o*o+c*c,d=r+1,m=-1;for(let e=r+1;e<t;e++){let t=s[e*4]-i,n=s[e*4+1]-a,r=l>0?Math.max(0,Math.min(1,(t*o+n*c)/l)):0,u=t-r*o,f=n-r*c,p=u*u+f*f;p>m&&(m=p,d=e)}let h=Math.min(Math.sqrt(m),e);n[d]=h,u.push(r,d,h,d,t,h)}r=a}return a}function jm(e,t){let n=e.seg,r=t*4,i=t-1;return Math.abs(n[r]-n[r-2])+Math.abs(n[r+1]-n[r-1])>.001||e.colour[t]!==e.colour[i]||e.edge[t]!==e.edge[i]||e.level[t]!==e.level[i]||e.flags[t]!==e.flags[i]||e.stretch&&e.stretch[t]!==e.stretch[i]?!0:!!e.band&&(Cm(e.band,i,t)||!!(e.flags[i]&512))}function Mm(e,t,n,r){let i=e.count,a=new Float32Array(i),o=[],s=r.length;for(let t=0;t<n.length;t+=3){let c=n[t],l=n[t+1],u=n[t+2];if(u<0||l<1)continue;let d=c;if(d!==0&&!jm(e,d)||r[u]!==1/0)for(d++;d<c+l&&!jm(e,d);d++);let f=c+l;if(f!==i&&!jm(e,f)||u+l!==s&&r[u+l]!==1/0)for(f--;f>d&&!jm(e,f);f--);f<=d||(a.set(r.subarray(u+d-c,u+f-c),d),o.push(d,f,u+d-c))}let c=0,l=0;for(let n=0;n<=o.length;n+=3){let r=n<o.length?o[n]:i;r>l&&(c+=Am(e,t,a,l,1/0,r)-l),n<o.length&&(l=o[n+1])}return{sig:a,copied:o,worked:c}}function Nm(e,t,n,r){let i=Pm(e,t,n,r);return i.fill(0,i.strokes.count),i}function Pm(e,t,n,r){let i=e.count,a=0;for(let e=0;e<i;e++)t[e]>n&&a++;let o=new Uint32Array(a);for(let e=0,r=0;e<i;e++)t[e]>n&&(o[r++]=e);let s=Fm(e,a,r);return{strokes:s,first:o,fill:(t,n)=>Im(s,e,o,r,t,n)}}function Fm(e,t,n){return{seg:new Float32Array(t*4),colour:new Uint32Array(t),edge:new Uint32Array(t),level:new Float32Array(t),flags:new Float32Array(t),speed:n?new Float32Array(t):void 0,dist:new Float32Array,stretch:e.stretch?new Float32Array(t):void 0,lane:e.lane?new Uint8Array(t*2):void 0,band:e.band?new Int16Array(t*6):void 0,count:t}}function Im(e,t,n,r,i,a){let o=e.count,s=t.count,{seg:c,colour:l,edge:u,level:d,flags:f}=e,p=e.speed,m=e.lane,h=e.stretch,g=e.band;for(let e=i;e<Math.min(a,o);e++){let i=n[e],a=(e+1<o?n[e+1]:s)-1;if(c[e*4]=t.seg[i*4],c[e*4+1]=t.seg[i*4+1],c[e*4+2]=t.seg[a*4+2],c[e*4+3]=t.seg[a*4+3],l[e]=t.colour[i],u[e]=t.edge[i],d[e]=t.level[i],f[e]=t.flags[i],p&&(p[e]=r[i]),h&&(h[e]=t.stretch[i]),m&&(m[e*2]=t.lane[i*2],m[e*2+1]=t.lane[a*2+1]),g){let n=t.band,r=e*6,o=i*6,s=a*6;g[r]=n[o],g[r+1]=n[s+1],g[r+2]=n[o+2],g[r+3]=n[s+3],g[r+4]=n[o+4],g[r+5]=n[s+5]}}}function Lm(e,t,n,r,i,a){let o=i.strokes,s=i.first;if(!o.speed!=!r||!o.lane!=!e.lane||!o.stretch!=!e.stretch||!o.band!=!e.band)return null;let c=e.count,l=[],u=[],d=e=>{let t=0,n=s.length;for(;t<n;){let r=t+n>>1;s[r]<e?t=r+1:n=r}return t},f=0;for(let e=0;e<=a.length;e+=3){let r=e<a.length?a[e]:c,i=l.length;for(let e=f;e<r;e++)t[e]>n&&l.push(e);if(l.length>i&&u.push(i,l.length-i,-1),e===a.length)break;let o=a[e],p=a[e+1],m=a[e+2],h=d(m),g=d(m+p-o),_=l.length;for(let e=h;e<g;e++)l.push(s[e]-m+o);g>h&&u.push(_,g-h,h),f=p}let p=Uint32Array.from(l),m=Fm(e,p.length,r);for(let t=0;t<u.length;t+=3){let n=u[t],i=u[t+1],a=u[t+2];a<0?Im(m,e,p,r,n,n+i):(m.seg.set(o.seg.subarray(a*4,(a+i)*4),n*4),m.colour.set(o.colour.subarray(a,a+i),n),m.edge.set(o.edge.subarray(a,a+i),n),m.level.set(o.level.subarray(a,a+i),n),m.flags.set(o.flags.subarray(a,a+i),n),m.speed&&m.speed.set(o.speed.subarray(a,a+i),n),m.stretch&&m.stretch.set(o.stretch.subarray(a,a+i),n),m.lane&&m.lane.set(o.lane.subarray(a*2,(a+i)*2),n*2),m.band&&m.band.set(o.band.subarray(a*6,(a+i)*6),n*6))}return{strokes:m,first:p,runs:Int32Array.from(u)}}var Rm=4096,zm=class{gl;vao;count=0;wmulBuf;fullBuf;bufs=[];cap=0;seg=new Float32Array;colour=new Uint32Array;edge=new Uint32Array;level=new Float32Array;flags=new Float32Array;speed=new Float32Array;lane=new Uint8Array;wmul=new Float32Array;full=new Float32Array;band=new Int16Array;constructor(e,t){this.gl=e,this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let n=(n,r,i,a=!1,o=!1,s=0)=>{let c=t(n),l=e.createBuffer();return this.bufs.push(l),c<0||(e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(c),a?e.vertexAttribIPointer(c,r,i,s,0):e.vertexAttribPointer(c,r,i,o,s,0),e.vertexAttribDivisor(c,1)),l};n(`a_seg`,4,e.FLOAT),n(`a_colour`,1,e.UNSIGNED_INT,!0),n(`a_edge`,1,e.UNSIGNED_INT,!0),n(`a_level`,1,e.FLOAT),n(`a_flags`,1,e.FLOAT),n(`a_speed`,1,e.FLOAT),n(`a_lane`,2,e.UNSIGNED_BYTE,!1,!0),this.wmulBuf=n(`a_wmul`,3,e.FLOAT),this.fullBuf=n(`a_full`,2,e.FLOAT);let r=n(`a_band`,4,e.SHORT,!1,!0,12),i=t(`a_band_m`);i>=0&&(e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.SHORT,!0,12,8),e.vertexAttribDivisor(i,1)),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}grow(e){let t=this.gl,n=Math.max(Rm,this.cap);for(;n<e;)n*=2;this.cap=n,this.seg=new Float32Array(n*4),this.colour=new Uint32Array(n),this.edge=new Uint32Array(n),this.level=new Float32Array(n),this.flags=new Float32Array(n),this.speed=new Float32Array(n),this.lane=new Uint8Array(n*2),this.wmul=new Float32Array(n*3),this.full=new Float32Array(n*2),this.band=new Int16Array(n*6);let r=[16,4,4,4,4,4,2,12,8,12];this.bufs.forEach((e,i)=>{t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,n*r[i],t.DYNAMIC_DRAW)})}fill(e,t,n){let r=this.gl;n>this.cap&&this.grow(n);let{seg:i,colour:a,edge:o,level:s,flags:c,speed:l,lane:u,wmul:d,full:f,band:p}=this,m=0;for(let n=0;n<t.length;n+=2){let r=t[n],h=t[n+1];Bm(i,m*4,e.seg,r*4,h*4),Bm(a,m,e.colour,r,h),Bm(o,m,e.edge,r,h),Bm(s,m,e.level,r,h),Bm(c,m,e.flags,r,h),Bm(l,m,e.speed,r,h),e.lane&&Bm(u,m*2,e.lane,r*2,h*2),e.wmul&&Bm(d,m*3,e.wmul,r*3,h*3),e.full&&Bm(f,m*2,e.full,r*2,h*2),e.band&&Bm(p,m*6,e.band,r*6,h*6),m+=h}if(e.lane||u.fill(255,0,n*2),!e.wmul){d.fill(0,0,n*3);for(let e=0;e<n;e++)d[e*3]=1}e.full||f.fill(0,0,n*2),e.band||p.fill(0,0,n*6);let h=[i,a,o,s,c,l,u,d,f,p],g=[4,1,1,1,1,1,2,3,2,6];this.bufs.forEach((e,t)=>{r.bindBuffer(r.ARRAY_BUFFER,e),r.bufferSubData(r.ARRAY_BUFFER,0,h[t],0,n*g[t])}),r.bindBuffer(r.ARRAY_BUFFER,null),this.count=n}dispose(){let e=this.gl;e.deleteVertexArray(this.vao);for(let t of this.bufs)e.deleteBuffer(t);this.bufs=[],this.count=0}};function Bm(e,t,n,r,i){if(i>48)e.set(n.subarray(r,r+i),t);else for(let a=0;a<i;a++)e[t+a]=n[r+a]}var Vm=e=>e===`r32f`?1:e===`rg32f`?2:4;function Hm(e,t,n,r,i=e.res){let a=e.gl,o=n===`r32f`?1:n===`rg32f`?2:4,s=Math.max(1,Math.ceil(t.length/o)),c=Math.max(1,Math.ceil(s/r)),l=n===`rgba8`?new Uint8Array(r*c*4):new Float32Array(r*c*o);l.set(t);let u=a.createTexture();return a.bindTexture(a.TEXTURE_2D,u),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.pixelStorei(a.UNPACK_ALIGNMENT,4),n===`r32f`?a.texImage2D(a.TEXTURE_2D,0,a.R32F,r,c,0,a.RED,a.FLOAT,l):n===`rg32f`?a.texImage2D(a.TEXTURE_2D,0,a.RG32F,r,c,0,a.RG,a.FLOAT,l):n===`rgba32f`?a.texImage2D(a.TEXTURE_2D,0,a.RGBA32F,r,c,0,a.RGBA,a.FLOAT,l):a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,r,c,0,a.RGBA,a.UNSIGNED_BYTE,l),i.push({del:()=>a.deleteTexture(u)}),u}var Um={r32f:[33326,6403,5126],rg32f:[33328,33319,5126],rgba32f:[34836,6408,5126],rgba8:[32856,6408,5121]},Wm=e=>e.byteOffset%4==0&&e.byteLength%4==0?new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4):null;function Gm(e,t,n){let r=Wm(e),i=Wm(t),a=[],o=Math.ceil(Math.max(e.byteLength,t.byteLength)/4/n);if(!r||!i)return o?[0,o]:[];let s=r.length,c=i.length;for(let e=0;e<o;e++){let t=e*n,o=t+n,l=!1,u=Math.min(o,s,c);for(let e=t;e<u;e++)if(r[e]!==i[e]){l=!0;break}if(!l){for(let e=Math.max(t,u);e<Math.min(o,Math.max(s,c));e++)if((e<s?r[e]:0)!==(e<c?i[e]:0)){l=!0;break}}if(!l)continue;let d=a.length;d&&a[d-2]+a[d-1]===e?a[d-1]++:a.push(e,1)}return a}function Km(e,t,n,r,i,a){let o=e.gl,s=Vm(r),c=n.length,l=Math.max(1,Math.ceil(Math.max(1,Math.ceil(c/s))/i)),[u,d,f]=Um[r],p;if(t&&t.kind===r&&t.width===i&&l<=t.rows&&e.keepGl){if(n===t.data&&!a)return t;p=a??Gm(t.data,n,r===`rgba8`?i:i*s)}else{let a=l+Math.max(4,l>>3),c=o.createTexture();o.bindTexture(o.TEXTURE_2D,c),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,u,i,a,0,d,f,null),e.gpuBytes.alloc+=i*a*s*(r===`rgba8`?1:4),t={tex:c,kind:r,width:i,rows:a,data:n},p=[0,l]}let m=i*s;o.bindTexture(o.TEXTURE_2D,t.tex),o.pixelStorei(o.UNPACK_ALIGNMENT,4);let h=r===`rgba8`?Uint8Array:Float32Array;for(let e=0;e+1<p.length;e+=2){let r=p[e],a=Math.min(t.rows,p[e]+p[e+1]),s=Math.max(r,Math.min(a,Math.floor(c/m)));if(s>r&&o.texSubImage2D(o.TEXTURE_2D,0,0,r,i,s-r,d,f,n,r*m),a>s){let e=new h((a-s)*m),t=s*m;t<c&&e.set(n.subarray(t,Math.min(c,a*m))),o.texSubImage2D(o.TEXTURE_2D,0,0,s,i,a-s,d,f,e,0)}}return t.data=n,t}function Q(e,t,n=e.res){let r=e.gl,i=r.createBuffer();return r.bindBuffer(r.ARRAY_BUFFER,i),r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW),r.bindBuffer(r.ARRAY_BUFFER,null),n.push({del:()=>r.deleteBuffer(i)}),i}function $(e,t,n,r,i,a,o,s=!1){let c=e.gl,l=c.getAttribLocation(t,n);l<0||(c.bindBuffer(c.ARRAY_BUFFER,r),c.enableVertexAttribArray(l),s?c.vertexAttribIPointer(l,i,a,0,0):c.vertexAttribPointer(l,i,a,!1,0,0),c.vertexAttribDivisor(l,o))}function qm(e,t,n=e.res,r,i){if(i?.room&&e.keepGl&&i.full!==`later`)return th(e,t,n,r??null,i);let a=e.gl,o=t.count,s=r&&o&&r.old.attribs?.length===ym.length&&!r.old.layout?r:null,c=Jm(t,i),l=i?.full instanceof Float32Array?i.full:null,u=!i?.full||!!l&&!!i.fullKept,d=(t,r=!1)=>{let[i,l]=c[t];if(!o)return Q(e,lh[t](),n);if(!s||r)return Q(e,i(0,o),n);let u=a.createBuffer();n.push({del:()=>a.deleteBuffer(u)}),a.bindBuffer(a.COPY_WRITE_BUFFER,u),a.bufferData(a.COPY_WRITE_BUFFER,o*l,a.STATIC_DRAW),a.bindBuffer(a.COPY_READ_BUFFER,eh(s.old,t));let d=s.runs;for(let e=0;e<d.length;e+=3)d[e+2]>=0?a.copyBufferSubData(a.COPY_READ_BUFFER,a.COPY_WRITE_BUFFER,d[e+2]*l,d[e]*l,d[e+1]*l):a.bufferSubData(a.COPY_WRITE_BUFFER,d[e]*l,i(d[e],d[e+1]));return a.bindBuffer(a.COPY_READ_BUFFER,null),a.bindBuffer(a.COPY_WRITE_BUFFER,null),u},f=[];for(let e=0;e<sh;e++)f.push(d(e));if(f.push(d(sh,!0)),i?.full===`later`){let e=a.createBuffer();n.push({del:()=>a.deleteBuffer(e)}),a.bindBuffer(a.ARRAY_BUFFER,e),a.bufferData(a.ARRAY_BUFFER,Math.max(1,o)*8,a.STATIC_DRAW),a.bindBuffer(a.ARRAY_BUFFER,null),f.push(e)}else f.push(d(ch,!u));return{...Xm(e,f,n),count:o,wmulPlain:!i?.wmul,wmulHeld:null}}function Jm(e,t,n){let r=(e,t)=>(n,r)=>e.subarray(n*t,(n+r)*t),i=e.speed,a=e.lane,o=e.band,s=i?(t,n)=>am(i.subarray(t,t+n),e.trainSpeed?.length===i.length?e.trainSpeed.subarray(t,t+n):void 0):(e,t)=>new Float32Array(t).fill(160),c=t?.full instanceof Float32Array?t.full:null,l=t?.wmul??n;return[[r(e.seg,4),16],[r(e.colour,1),4],[r(e.edge,1),4],[r(e.level,1),4],[r(e.flags,1),4],[s,4],[a?r(a,2):(e,t)=>new Uint8Array(t*2).fill(255),2],[o?r(o,6):(e,t)=>new Int16Array(t*6),12],[l?r(l,3):(e,t)=>_m(t),12],[c?r(c,2):(t,n)=>Ym(e,t,n),8]]}function Ym(e,t,n){let r=e.seg,i=t;for(;i>0&&e.colour[i]===e.colour[i-1]&&e.edge[i]===e.edge[i-1]&&r[i*4]===r[i*4-2]&&r[i*4+1]===r[i*4-1];)i--;let a=vm(e,t-i+n,void 0,i);return i===t?a:a.subarray((t-i)*2,(t-i+n)*2)}function Xm(e,t,n){let r=e.gl,i=e.strokeProg,a=r.createVertexArray();n.push({del:()=>r.deleteVertexArray(a)}),r.bindVertexArray(a),$(e,i,`a_seg`,t[0],4,r.FLOAT,1),$(e,i,`a_colour`,t[1],1,r.UNSIGNED_INT,1,!0),$(e,i,`a_edge`,t[2],1,r.UNSIGNED_INT,1,!0),$(e,i,`a_level`,t[3],1,r.FLOAT,1),$(e,i,`a_flags`,t[4],1,r.FLOAT,1),$(e,i,`a_speed`,t[5],1,r.FLOAT,1),$(e,i,`a_wmul`,t[sh],3,r.FLOAT,1),$(e,i,`a_full`,t[ch],2,r.FLOAT,1);let o=r.getAttribLocation(i,`a_lane`);o>=0&&(r.bindBuffer(r.ARRAY_BUFFER,t[6]),r.enableVertexAttribArray(o),r.vertexAttribPointer(o,2,r.UNSIGNED_BYTE,!0,0,0),r.vertexAttribDivisor(o,1));for(let[e,n,a]of[[`a_band`,4,0],[`a_band_m`,2,8]]){let o=r.getAttribLocation(i,e);o<0||(r.bindBuffer(r.ARRAY_BUFFER,t[7]),r.enableVertexAttribArray(o),r.vertexAttribPointer(o,n,r.SHORT,!0,12,a),r.vertexAttribDivisor(o,1))}return r.bindVertexArray(null),r.bindBuffer(r.ARRAY_BUFFER,null),{vao:a,wmulBuf:t[sh],fullBuf:t[ch],attribs:t.slice(0,sh).map((e,t)=>({buf:e,bytes:Qm[t]})),res:n}}var Zm=[[Float32Array,4],[Uint32Array,1],[Uint32Array,1],[Float32Array,1],[Float32Array,1],[Float32Array,1],[Uint8Array,2],[Int16Array,6],[Float32Array,3],[Float32Array,2]],Qm=[16,4,4,4,4,4,2,12,12,8],$m=4,eh=(e,t)=>t<sh?e.attribs[t].buf:t===sh?e.wmulBuf:e.fullBuf;function th(e,t,n,r,i){let a=e.gl,o=t.count,s=typeof i.room==`number`?i.room:Yf.room,c=r?.old.layout&&r.old.attribs?.length===ym.length?r.old:null,l=c?ip(c.layout,r.runs,o):null,u=i.full instanceof Float32Array?i.full:null,d=null;if(c&&!c.wmulPlain&&c.wmulHeld){let e=c.wmulHeld,t=r.runs;d=new Float32Array(o*3);for(let n=0;n<t.length;n+=3)d.set(t[n+2]>=0?e.subarray(t[n+2]*3,(t[n+2]+t[n+1])*3):_m(t[n+1]),t[n]*3)}let f=Jm(t,i,d);if(!l){let t=c&&c.layout.cap>=o+Math.floor(o*s/2)?c:null,r=Qf(o,t?t.layout.cap:o+Math.max(Math.floor(o*s),Yf.min)),i=rp(r),l=[];for(let e=0;e<=ch;e++){let o=t?eh(t,e):a.createBuffer();a.bindBuffer(a.COPY_WRITE_BUFFER,o),t?a.bufferSubData(a.COPY_WRITE_BUFFER,0,nh(e,f[e][0],0,r.cap,i)):(n.push({del:()=>a.deleteBuffer(o)}),a.bufferData(a.COPY_WRITE_BUFFER,nh(e,f[e][0],0,r.cap,i),a.STATIC_DRAW)),l.push(o)}return a.bindBuffer(a.COPY_WRITE_BUFFER,null),e.slotLayouts++,t?Object.assign(t,{count:o,drawn:r.end,layout:r,wmulPlain:!d,wmulHeld:d}):{...Xm(e,l,n),count:o,drawn:r.end,layout:r,wmulPlain:!d,wmulHeld:d}}let p=c;for(let e=0;e<=ch;e++){a.bindBuffer(a.COPY_WRITE_BUFFER,eh(p,e));for(let t=0,n=0;t+1<l.spans.length;t+=2){let r=l.spans[t],i=l.spans[t+1],o=n;for(;n<l.items.length&&l.items[n]<i;)n+=3;i>r&&a.bufferSubData(a.COPY_WRITE_BUFFER,r*Qm[e],nh(e,f[e][0],r,i,l.items,o,n))}if(e===$m)for(let e=0;e+1<l.holes.length;e+=2)a.bufferSubData(a.COPY_WRITE_BUFFER,l.holes[e]*4,new Float32Array(l.holes[e+1]).fill(qf))}return a.bindBuffer(a.COPY_WRITE_BUFFER,null),p.count=o,p.layout=l.layout,p.drawn=l.layout.end,p.wmulHeld=d,p.wmulPlain=p.wmulPlain||!d,!p.wmulPlain&&!d&&(rh(e,p,p.wmulBuf,_m(o),3),p.wmulPlain=!0),u&&!i.fullKept&&rh(e,p,p.fullBuf,u.subarray(0,o*2),2),p}function nh(e,t,n,r,i,a=0,o=i.length){let[s,c]=Zm[e];if(o-a===3&&i[a]===n&&i[a+2]===r-n)return t(i[a+1],i[a+2]);let l=new s((r-n)*c);e===$m&&l.fill(qf);for(let e=a;e<o;e+=3)l.set(t(i[e+1],i[e+2]),(i[e]-n)*c);return l}function rh(e,t,n,r,i){let a=e.gl,o=t.layout;if(a.bindBuffer(a.ARRAY_BUFFER,n),!o)a.bufferSubData(a.ARRAY_BUFFER,0,r);else if(o.end){let e=new Float32Array(o.end*i);tp(o,0,o.count,(t,n,a)=>e.set(r.subarray(n*i,(n+a)*i),t*i)),a.bufferSubData(a.ARRAY_BUFFER,0,e)}a.bindBuffer(a.ARRAY_BUFFER,null)}function ih(e,t,n,r,i,a){let o=e.gl,s=t.layout;s?tp(s,i,a,(e,t,i)=>o.bufferSubData(o.ARRAY_BUFFER,e*r*4,n.subarray(t*r,(t+i)*r))):o.bufferSubData(o.ARRAY_BUFFER,i*r*4,n.subarray(i*r,(i+a)*r))}function ah(e,t,n,r){let i=e.gl,a=t.layout,o=new Uint8Array(t.count*r);if(i.bindBuffer(i.COPY_READ_BUFFER,n),!a)i.getBufferSubData(i.COPY_READ_BUFFER,0,o);else if(a.end){let e=new Uint8Array(a.end*r);i.getBufferSubData(i.COPY_READ_BUFFER,0,e),tp(a,0,a.count,(t,n,i)=>o.set(e.subarray(t*r,(t+i)*r),n*r))}return i.bindBuffer(i.COPY_READ_BUFFER,null),o}function oh(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++){let r=new Uint32Array(e[n].buffer,e[n].byteOffset,e[n].length),i=new Uint32Array(t[n].buffer,t[n].byteOffset,t[n].length);if(r.length!==i.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==i[e])return!1}return!0}var sh=ym.length,ch=sh+1,lh=[()=>new Float32Array(4),()=>new Uint32Array(1),()=>new Uint32Array(1),()=>new Float32Array(1),()=>new Float32Array(1),()=>new Float32Array(1).fill(160),()=>new Uint8Array(2).fill(255),()=>new Int16Array(6),()=>_m(1),()=>new Float32Array(2)];function uh(e,t){return t===0?e.length===0:e.length===3&&e[0]===0&&e[1]===t&&e[2]===0}function dh(e,t,n,r){if(!n?.attribs||!r.count)return;let i=e.gl,a=r.count,o=[r.seg,r.colour,r.edge,r.level,r.flags,r.speed?am(r.speed,r.trainSpeed):new Float32Array(a).fill(160),r.lane??new Uint8Array(a*2).fill(255),r.band??new Int16Array(a*6)],s=[];n.attribs.forEach(({buf:t,bytes:r},i)=>{let a=ah(e,n,t,r),c=o[i],l=new Uint8Array(c.buffer,c.byteOffset,c.byteLength);(l.length!==a.length||l.some((e,t)=>e!==a[t]))&&s.push(ym[i])});let c=n.layout;if(c&&c.end){let e=new Float32Array(c.end),t=new Uint8Array(c.end);i.bindBuffer(i.COPY_READ_BUFFER,n.attribs[$m].buf),i.getBufferSubData(i.COPY_READ_BUFFER,0,e),i.bindBuffer(i.COPY_READ_BUFFER,null),tp(c,0,c.count,(e,n,r)=>t.fill(1,e,e+r));let r=0;for(let n=0;n<c.end;n++)!t[n]&&e[n]!==32768&&r++;r&&s.push(`${r} slots holding no segment not marked as holes`)}s.length&&console.error(`T-1028 check: the ${t} strokes patched on the GPU differ from the network's in ${s.join(`, `)}`)}function fh(e,t,n,r=vm(n,n.count),i){if(!t||!n.count)return;let a=(r,i)=>{let a=Math.round(i.length/Math.max(1,n.count)),o=ah(e,t,r,a*4),s=new Uint32Array(i.buffer,i.byteOffset,n.count*a),c=new Uint32Array(o.buffer);return s.some((e,t)=>e!==c[t])};a(t.fullBuf,r.subarray(0,n.count*2))&&console.error(`T-2403 check: the ${i?`lines'`:`track's`} a_full patched by runs differs from a whole one`),i&&a(t.wmulBuf,i.subarray(0,n.count*3))&&console.error(`T-4262 check: the lines' a_wmul after a network differs from the plain widths`)}function ph(e){let t=e.gl,n=!!t.getExtension(`EXT_color_buffer_float`),r=t.createFramebuffer(),i=t.getParameter(t.READ_FRAMEBUFFER_BINDING),a=[],o=0;for(let[i,s]of Object.entries(e.keptTex)){if(!s)continue;if(s.kind!==`rgba8`&&!n){a.push(`${i} (no float colour buffers to read it)`);continue}if(t.bindFramebuffer(t.READ_FRAMEBUFFER,r),t.framebufferTexture2D(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,s.tex,0),t.checkFramebufferStatus(t.READ_FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE){a.push(`${i} (not readable)`);continue}o++;let e=Vm(s.kind),c=s.data,l=c.length,u=Math.min(s.rows,Math.ceil(Math.max(1,Math.ceil(l/e))/s.width)+1),d=s.kind===`rgba8`,f=d?new Uint8Array(s.width*u*4):new Float32Array(s.width*u*4);t.readPixels(0,0,s.width,u,t.RGBA,d?t.UNSIGNED_BYTE:t.FLOAT,f);let p=new Float32Array(1),m=new Uint32Array(p.buffer),h=d?f:new Uint32Array(f.buffer),g=-1;for(let t=0;t<s.width*u&&g<0;t++)for(let n=0;n<e;n++){let r=t*e+n,i=r<l?c[r]:0;if(p[0]=i,(d?i:m[0])!==h[t*4+n]){g=r;break}}g>=0&&a.push(`${i} (from value ${g})`)}return t.bindFramebuffer(t.READ_FRAMEBUFFER,i),t.deleteFramebuffer(r),a.length&&console.error(`T-4262 check: the kept textures differ from what was put in them: ${a.join(`, `)}`),o}function mh(e,t,n,r,i,a,o,s,c,l){if(!t||!t.count)return null;let u=e.lodOf.get(t);u||e.lodOf.set(t,u={boxes:null,speed:void 0,sig:null,sigAt:0,working:!1,bands:new Map,making:null});let d=t,f=u.boxes,p=null,m=Math.ceil(i+Math.log2(a)-1e-6);if(e.strokeLod&&o===0&&m<15&&(u.sig&&u.sigAt>=n.count||yh(e,t,u,n))){let i=u.bands.get(m)??vh(e,t,u,n,m,r);i&&i.vao.count<t.count&&(u.drawn=m,u.drawnAt=e.strokeRedraws,r&&i.v!==e.perSegV&&(i.v=e.perSegV,i.wm=gh(e,i.first),i.fu=_h(e,i.strokes,i.first,0,i.first.length,e.linesFull),rh(e,i.vao,i.vao.wmulBuf,i.wm??_m(i.first.length),3),rh(e,i.vao,i.vao.fullBuf,i.fu,2)),d=i.vao,f=i.boxes,p=i)}if(!e.strokeCull||i<7)return{vao:d,ranges:null};d===t&&!u.boxes&&(u.boxes=Dm(n.seg,n.count,t.boxesFrom),t.boxesFrom&&e.checkPatch&&!oh(u.boxes,Dm(n.seg,n.count))&&console.error(`T-4262 check: the culling boxes kept from the last set differ from whole ones`),t.boxesFrom=void 0),d===t&&(f=u.boxes);let h=km(f,d.count,s,c,l,48,xm(i));if(!h)return{vao:d,ranges:null};let g=0;for(let e=1;e<h.length;e+=2)g+=h[e];if(!g)return{vao:d,ranges:h};if(!e.strokeGather||g>4e4)return{vao:d,ranges:Om(d.layout?np(d.layout,h):h,512)};let _=e.gathers.get(t);_||e.gathers.set(t,_=new zm(e.gl,t=>e.strokeLoc[t]));let v=p?.strokes??n;return _.fill({seg:v.seg,colour:v.colour,edge:v.edge,level:v.level,flags:v.flags,speed:hh(e,v),lane:v.lane,band:v.band,wmul:r?p?p.wm:e.linesWmul:null,full:r?p?p.fu:e.linesFull:null},h,g),{vao:_,ranges:null}}function hh(e,t){let n=e.speedShown.get(t);return n||e.speedShown.set(t,n=t.speed?am(t.speed,t.trainSpeed?.length===t.speed.length?t.trainSpeed:void 0):new Float32Array(t.count).fill(160)),n}function gh(e,t){let n=e.linesWmul;if(!n)return null;let r=t.length,i=n.length/3,a=new Float32Array(r*3);for(let e=0;e<r;e++){let o=t[e],s=(e+1<r?t[e+1]:i)-1;a[e*3]=n[o*3],a[e*3+1]=n[o*3+1],a[e*3+2]=n[s*3+2]}return a}function _h(e,t,n,r,i,a,o){let s=vm(t,i-r,a?e=>a[n[e]*2]:void 0,r);if(!o){if(r===0&&i===n.length)return s;o=new Float32Array(Math.max(1,n.length)*2)}return o.set(s.subarray(0,(i-r)*2),r*2),o}function vh(e,t,n,r,i,a){if(n.making!==null)return null;n.making=i;let o=performance.now(),s=Pm(r,n.sig,bm/R(i),n.speed??null),c=s.strokes.count,l=s.strokes,u=s.first,d=16384,f=0,p=0,m=null,h=-1,g=null,_=null,v=null,y=e=>{for(;e<c&&e>0&&l.colour[e]===l.colour[e-1]&&l.edge[e]===l.edge[e-1]&&l.seg[e*4]===l.seg[e*4-2]&&l.seg[e*4+1]===l.seg[e*4-1];)e++;return Math.min(e,c)},b=()=>{if(f===0)s.fill(p,p+d),p+=d,p>=c&&(f=1,p=0);else if(f===1)m=Dm(l.seg,c),a&&(h=e.perSegV,g=gh(e,u),_=e.linesFull),v=new Float32Array(Math.max(1,c)*2),f=2;else if(f===2){let t=y(Math.min(c,p+d));_h(e,l,u,p,t,a?_:null,v),p=t,p>=c&&(f=3)}else{let t=[],r=qm(e,l,t,null,{wmul:g,full:v,room:wh});return n.bands.set(i,{vao:r,strokes:l,first:u,boxes:m,v:h,res:t,wm:a?g:null,fu:a?v:null}),n.making=null,!0}return!1},x=()=>{if(e.lodOf.get(t)!==n)return;let r=performance.now(),i=!1;for(;!i&&performance.now()-r<8;)i=b();e.lodMs+=performance.now()-r,i||setTimeout(x,0)};return e.lodMs+=performance.now()-o,setTimeout(x,0),null}function yh(e,t,n,r){if(n.working)return!1;n.working=!0;let i=()=>{if(e.lodOf.get(t)!==n)return;let a=performance.now();n.speed===void 0&&(n.speed=r.speed?am(r.speed,r.trainSpeed):null),n.sig??=new Float32Array(r.count),n.sigAt=Am(r,n.speed,n.sig,n.sigAt,a+8),e.lodMs+=performance.now()-a,n.sigAt<r.count?setTimeout(i,0):n.working=!1};return setTimeout(i,0),!1}function bh(e,t,n){let r=e.gl,i=t.attribs,a=(t,i,a,o,s,c=!1,l=!1,u=0,d=0)=>{let f=e.strokeLoc[t];f<0||(r.bindBuffer(r.ARRAY_BUFFER,i),c?r.vertexAttribIPointer(f,a,o,u,n*s+d):r.vertexAttribPointer(f,a,o,l,u,n*s+d))};a(`a_seg`,i[0].buf,4,r.FLOAT,16),a(`a_colour`,i[1].buf,1,r.UNSIGNED_INT,4,!0),a(`a_edge`,i[2].buf,1,r.UNSIGNED_INT,4,!0),a(`a_level`,i[3].buf,1,r.FLOAT,4),a(`a_flags`,i[4].buf,1,r.FLOAT,4),a(`a_speed`,i[5].buf,1,r.FLOAT,4),a(`a_lane`,i[6].buf,2,r.UNSIGNED_BYTE,2,!1,!0),a(`a_band`,i[7].buf,4,r.SHORT,12,!1,!0,12),a(`a_band_m`,i[7].buf,2,r.SHORT,12,!1,!0,12,8),a(`a_wmul`,t.wmulBuf,3,r.FLOAT,12),a(`a_full`,t.fullBuf,2,r.FLOAT,8),r.bindBuffer(r.ARRAY_BUFFER,null)}function xh(e,t){let n=e.lodOf.get(t);if(n)for(let e of n.bands.values())for(let t of e.res)t.del();e.lodOf.delete(t),e.gathers.get(t)?.dispose(),e.gathers.delete(t)}function Sh(e,t,n,r,i,a){let o=e.lodOf.get(t);if(!o?.sig||o.working||o.sigAt<o.sig.length||o.making!==null)return null;let s=0;for(let e=0;e<i.length;e+=3)i[e+2]<0&&(s+=i[e+1]);if(s>Math.max(r.count/4,Ch))return null;let c=performance.now(),l=r.speed?am(r.speed,r.trainSpeed?.length===r.speed.length?r.trainSpeed:void 0):null;if(!l!=!o.speed)return null;let{sig:u,copied:d,worked:f}=Mm(r,l,i,o.sig),p={boxes:null,speed:l,sig:u,sigAt:r.count,working:!1,bands:new Map,making:null,drawn:o.drawn,drawnAt:o.drawnAt},m=o.drawnAt===e.strokeRedraws?o.drawn:void 0,h=[],g=0;for(let[t,n]of o.bands){let i=n.vao.layout&&t===m?Lm(r,u,bm/R(t),l,n,d):null;if(!i){for(let e of n.res)e.del();continue}let o=i.strokes,s=i.first,c=o.count,f=Th(o,i.runs),_=a?gh(e,s):null,v=_h(e,o,s,0,c,a?e.linesFull:null),y=[],b=qm(e,o,y,{old:n.vao,runs:f},{wmul:_,full:v,fullKept:!0,room:wh}),x=n.res;if(b!==n.vao){for(let e of n.res)e.del();x=y}let S=c;for(let e=0;e<f.length;e+=3)if(f[e+2]!==f[e]){S=f[e];break}for(let e=0;e<f.length;e+=3)f[e+2]<0&&(g+=f[e+1]);let C={vao:b,strokes:o,first:s,boxes:Dm(o.seg,c,{boxes:n.boxes,upTo:S}),v:a&&n.v===e.perSegV?-2:-1,res:x,wm:a?_:null,fu:a?v:null};p.bands.set(t,C),h.push(C)}if(e.lodOf.delete(t),e.gathers.get(t)?.dispose(),e.gathers.delete(t),e.lodOf.set(n,p),e.lodMs+=performance.now()-c,e.lodCarried={worked:f,of:r.count,wrote:g,bands:h.length,ms:performance.now()-c},e.checkPatch){let t=new Float32Array(r.count);Am(r,l,t),Eh(t,u)||console.error(`T-4274 check: the significance carried through the edit differs from a whole one`);for(let[n,i]of p.bands){let o=Nm(r,t,bm/R(n),l),s=[`seg`,`colour`,`edge`,`level`,`flags`,`speed`,`stretch`,`lane`,`band`].filter(e=>!Eh(o.strokes[e],i.strokes[e]));Eh(o.first,i.first)||s.push(`first`),s.length&&console.error(`T-4274 check: the simplified copy for zoom ${n} carried through the edit differs from a whole one in ${s.join(`, `)}`),dh(e,`zoom ${n} copy`,i.vao,i.strokes),a||fh(e,i.vao,i.strokes,i.fu??_h(e,i.strokes,i.first,0,i.first.length,null))}}return h}var Ch=2e4,wh=1/16;function Th(e,t){let n=[],r=e.seg,i=t=>e.colour[t]===e.colour[t-1]&&e.edge[t]===e.edge[t-1]&&r[t*4]===r[t*4-2]&&r[t*4+1]===r[t*4-1];for(let e=0;e<t.length;e+=3){let r=t[e],a=t[e+1],o=t[e+2];if(o>=0){let e=0;for(;e<a&&r+e>0&&i(r+e);)e++;e&&(n.push(r,e,-1),r+=e,a-=e,o+=e)}a>0&&n.push(r,a,o)}return Int32Array.from(n)}function Eh(e,t){if(!e||!t)return!e==!t;if(e.byteLength!==t.byteLength)return!1;let n=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),r=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);for(let e=0;e<n.length;e++)if(n[e]!==r[e])return!1;return!0}function Dh(e,t,n){let r=e.gl;r.bindBuffer(r.ARRAY_BUFFER,t),r.bufferSubData(r.ARRAY_BUFFER,0,n),r.bindBuffer(r.ARRAY_BUFFER,null)}var Oh=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2) - 1.0, float((gl_VertexID & 2) << 1) - 1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,kh=`#version 300 es
precision highp float;
uniform sampler2D u_tex;
out vec4 o;
void main() {
  o = texelFetch(u_tex, ivec2(gl_FragCoord.xy), 0);
}`,Ah=12,jh=class{gl;layers;prog;uTex;samples;drawFb=[];resolveFb=[];tex=[];rbs=[];w=0;h=0;key=[];keyObj=null;redraws=0;constructor(e,t){this.gl=e,this.layers=t,this.prog=kt(e,Oh,kh),this.uTex=e.getUniformLocation(this.prog,`u_tex`),this.samples=Math.min(e.getParameter(e.SAMPLES)??0,e.getParameter(e.MAX_SAMPLES)??0)}stale(e,t,n,r){let i=this.key,a=e===this.w&&t===this.h&&r===this.keyObj&&i.length===n.length;for(let e=0;a&&e<n.length;e++)a=i[e]===n[e];return!a&&((e!==this.w||t!==this.h)&&this.allocate(e,t),this.key=n,this.keyObj=r,!0)}clear(){this.key=[]}allocate(e,t){let n=this.gl;this.free(),this.w=e,this.h=t;let r=r=>{let i=n.createRenderbuffer();return n.bindRenderbuffer(n.RENDERBUFFER,i),this.samples>1?n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,r,e,t):n.renderbufferStorage(n.RENDERBUFFER,r,e,t),this.rbs.push(i),i},i=r(n.DEPTH24_STENCIL8);n.bindRenderbuffer(n.RENDERBUFFER,null);for(let a=0;a<this.layers;a++){if(this.samples>1){let e=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,e),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,r(n.RGBA8)),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,i),this.drawFb.push(e)}let a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),this.tex.push(a);let o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),this.samples<=1&&(n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,i),this.drawFb.push(o)),this.resolveFb.push(o)}n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}free(){let e=this.gl;for(let t of new Set([...this.drawFb,...this.resolveFb]))e.deleteFramebuffer(t);for(let t of this.tex)e.deleteTexture(t);for(let t of this.rbs)e.deleteRenderbuffer(t);this.drawFb=[],this.resolveFb=[],this.tex=[],this.rbs=[],this.w=this.h=0}begin(e){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.drawFb[e]),t.viewport(0,0,this.w,this.h),t.clearColor(0,0,0,0),t.clearStencil(0),t.clear(t.COLOR_BUFFER_BIT|t.STENCIL_BUFFER_BIT),this.redraws+=+(e===0)}end(e,t){let n=this.gl;this.samples>1&&(n.bindFramebuffer(n.READ_FRAMEBUFFER,this.drawFb[e]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.resolveFb[e]),n.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,n.COLOR_BUFFER_BIT,n.NEAREST)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t[0],t[1])}draw(e){let t=this.gl;t.useProgram(this.prog),t.activeTexture(t.TEXTURE0+Ah),t.bindTexture(t.TEXTURE_2D,this.tex[e]),t.uniform1i(this.uTex,Ah),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE0)}};function Mh(e,t,n,r,i,a,o){let s=e.gl;e.quiet=!1,e.releaseStaged(n);let c=e.net;if(!c)return null;e.freshFill(),(e.hiddenFor!==c||e.hiddenV!==q.v)&&e.applyHidden(c);let l=e.sync(n);e.bubbles.hide();let u=c.anchor??v(),d=jt(t,u);e.cam=t;let f=o??[s.drawingBufferWidth,s.drawingBufferHeight],p=R(r)*i;e.timer.begin(),s.disable(s.DEPTH_TEST),s.disable(s.STENCIL_TEST),s.disable(s.CULL_FACE),s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA);let h=a.lineScale??1,g=Pt(r,$p)*i*h,_=Pt(r,[[9,.4],[12,1.8],[15,3]])*i*h,y=Pt(r,[[9,.5],[12,2.1],[15,3]])*i*h,b=Pt(r,[[9,.6],[12,2],[15,2.4]])*i*h,x=r>=14,S=r<9,C=x?sn(r):at(r),w=Pt(15,$p),T=sn(15),E=x&&e.passing?pm(r,C):null;e.passShiftM=E?E.off/E.mPx:0;let D=fm(r),O=g/i,k=D.share*D.gap,A=e=>{let t=e?sp:1,n=e?1:lp+(1-lp)*D.grow,r=e?1:up+(1-up)*D.grow,i=O*t*r,a=.5*(i+D.grow*Math.max(0,D.gap+k*t-i))+C;return{single:.5*Math.max(O*t*n,k*t)+C,inner:(1-D.t)*a,outer:a}},j=A(!1),M=A(!0),N={inner:j.inner,outer:j.outer,innerTram:M.inner,outerTram:M.outer},P={inner:j.single,outer:j.single,innerTram:M.single,outerTram:M.single};e.stationStyle={boxes:x,radius:Ct(r),linePx:O,ringPx:C,boxLinePx:w,boxRingPx:T,hidden:S,...E?{passHalfPx:E.half}:{},one:N,oneMid:P};let F=Gh(e,t,u,f[0]/i,f[1]/i),ee=Un(t),I=ee?(ee[0]-u.merc[0])*m:c.stations[0]??0,te=ee?(ee[1]-u.merc[1])*m:c.stations[1]??0,L=c.stationCount>0&&x&&e.hasStencil,ne=be(te,u),re=2*((x&&c.stationCount?Cn(I,te,{mx:0,my:0,ax:ne,ay:0,phi:0},6*ne,F,e.stationStyle,!1).halfWidth:0)-C),ie=Math.max(1,gm*re)*i,ae=e.strokeCache&&!e.gl.isContextLost()&&Math.max(f[0],f[1])<=e.cacheMax?o?e.snapCache??=new jh(s,2):e.mainCache??=new jh(s,2):null,oe=!o&&e.buses.any;o||(e.busesShown=oe);let se=a.showStations===!1;return e.stationsOff=se,{cam:t,time:n,zoom:r,dpr:i,opt:a,view:o,gl:s,n:c,uTime:l,a:u,lc:d,vp:f,pxPerUnit:p,k:h,wLine:g,wTrack:_,wSel:y,casing:b,boxes:x,hidden:S,ring:C,boxLinePx:w,boxRingPx:T,pass:E,project:F,midX:I,midY:te,through:L,boxWhite:re,trackCap:ie,cache:ae,buses:oe,stationsOff:se,redraw:!ae||ae.stale(f[0],f[1],[r,i,...d.m,...d.globe,...d.plane,...d.at,h,+!!a.byLevel,+!!a.bySpeed,+!!a.byProfit,a.selLine,(a.selLines??[]).reduce((e,t)=>e*31+t+1|0,7),a.selEdge,a.hotLine??-1,a.hotEdge??-1,(a.hotBuses??[]).reduce((e,t)=>e*31+t+1|0,7),(a.hotStops??[]).reduce((e,t)=>e*31+t+1|0,7),a.dimOthers??1,a.flatMarks===!1?0:1,a.rampMarks===!1?0:1,oe?e.buses.version:-1,+!!L,e.uploads,+!!e.strokeCull,+!!e.strokeLod,+!!e.strokeGather,+!!e.lineBands,+!!se,q.v],tc())}}function Nh(e,t){let{zoom:n,dpr:r,opt:i,n:a,a:o,lc:s,vp:c,wLine:l,wSel:u,casing:d,cache:f,buses:p,stationsOff:m,redraw:h}=t;if(e.quiet=!0,f&&h&&f.begin(0),h&&!m&&e.floors.draw(s,c,r,n),h&&!m&&n>=14&&e.lots.draw(s,c,r),h&&p){let p=tc();e.buses.draw(s,o,c,n,r,{wLine:l,casing:d,wSel:u,rail:Yp,railShare:Xp,sel:i.selLine,hot:i.hotLine??-1,lit:i.hotBuses??[],litStops:i.hotStops??[],dim:i.dimOthers??1,shades:p,fill:U(p.casing),casingRgb:U(p.casing),paint:i.byLevel?`level`:i.bySpeed?`speed`:i.byProfit?`profit`:null,phases:a.phases,meta:a.meta,trackRgb:Kp,stencil:e.keepGl?f?!0:t.view?void 0:e.hasStencil:void 0})}}function Ph(e,t){let{zoom:n,dpr:r,opt:i,gl:a,lc:o,vp:s,k:c,wLine:l,pass:u}=t;a.useProgram(e.strokeProg);let d=e.strokeU;G(a,d,o),a.uniform2f(d.u_viewport,s[0],s[1]),a.uniform1i(d.u_sel_line,i.selLine),im(a,d,i.selLines),a.uniform1i(d.u_sel_edge,i.selEdge),a.uniform2i(d.u_hot,i.hotLine??-1,i.hotEdge??-1),a.uniform2i(d.u_ahead_n,e.aheadLinesTex?e.aheadN[0]:0,e.aheadEdgesTex?e.aheadN[1]:0),a.activeTexture(a.TEXTURE14),a.bindTexture(a.TEXTURE_2D,e.aheadLinesTex),a.uniform1i(d.u_ahead_lines,14),a.activeTexture(a.TEXTURE15),a.bindTexture(a.TEXTURE_2D,e.aheadEdgesTex),a.uniform1i(d.u_ahead_edges,15),a.activeTexture(a.TEXTURE0),a.uniform1i(d.u_ahead,0),a.uniform1i(d.u_level_hide,q.levels);let f=cm&&(i.dimOthers??1)<1?cm:null;a.uniform1f(d.u_dim,f?1:i.dimOthers??1),a.uniform2f(d.u_mute,f?.[0]??0,f?.[1]??0),a.uniform1i(d.u_by_level,+!!i.byLevel),a.uniform1i(d.u_by_speed,+!!i.bySpeed),a.uniform1i(d.u_by_profit,i.byProfit&&e.profitTex?1:0),a.uniform1i(d.u_profit_n,e.profitTex?e.profitN:0),a.activeTexture(a.TEXTURE12),a.bindTexture(a.TEXTURE_2D,e.profitTex),a.uniform1i(d.u_profit,12),e.slotPx=i.byLevel||i.bySpeed||i.byProfit?0:l/r;let p=fm(n),m=!e.lineBands||i.byLevel||i.bySpeed||i.byProfit||e.trafficWidths&&!e.trafficBands?0:dm(sm[0],sm[1],l/r)*(1-p.grow);e.bandPx=m*l/r,e.bandShiftM=e.bandPx/(R(n)*be(0)),e.bandOn=m,e.bandMPx=m*R(n)*be(0),a.uniform1f(d.u_band,m),a.uniform1f(d.u_band_m,R(n)*be(0)*r),a.uniform1i(d.u_band_traffic,+!!e.trafficWidths),a.uniform1f(d.u_band_gap,lm?1*r:0),a.uniform3fv(d.u_level_colours,e.levelColours),a.uniform3fv(d.u_track,Kp),a.uniform3fv(d.u_bad,qp);let h=tc();a.uniform3fv(d.u_sel,U(h.mapInk)),a.uniform3fv(d.u_casing_rgb,U(h.casing));let g=e.anyFull,_=Pt(n,[[9,.3],[12,.6],[15,1]])*r*c;a.uniform1i(d.u_full_pass,0),a.uniform1f(d.u_full_px,1.75*_),a.uniform1f(d.u_full_out,1*_),a.uniform1f(d.u_full_dash,16*r),a.uniform3fv(d.u_full_rgb,U(h.fullTrack)),a.uniform1i(d.u_ghost,0),a.uniform3fv(d.u_ghost_rgb,U(h.ghost)),a.uniform1i(d.u_ghost_layer,-1),a.uniform2f(d.u_ghost_min,4*r,2*r),a.uniform3f(d.u_hsr,Pt(n,em),tm[0]*r,tm[1]*r),a.uniform3fv(d.u_wire,U(h.tramWire));let v=Math.max(1,Zp*Math.max(1,Xp*l/r))*r,y=Math.max(0,Zp*(l+2*Math.max(1,Xp*l/r)*r)-2*v);a.uniform2f(d.u_bp,y,v),a.uniform3fv(d.u_bp_mid,Jp),a.uniform3fv(d.u_bp_rail,Yp),a.uniform3fv(d.u_bp_off_mid,U(h.offMid)),a.uniform3fv(d.u_bp_off_rail,U(h.offRail)),a.uniform3fv(d.u_bp_off_fade,U(h.offFade)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,e.tex.colours),a.uniform1i(d.u_line_colours,2),e.laneReachPx=p.reach,e.laneShiftM=2*p.t;let b=p.gap*r;return a.uniform4f(d.u_lanes,b,p.t,p.grow,p.share*b),a.uniform1f(d.u_pass_off,u?u.off*r:0),{u:d,mute:f,lanes:p,bandOn:m,shades:h,fullPass:g,bpMid:y,bpRail:v,G:b,modes:p.t>0?[1,2,3]:[0]}}function Fh(e,t){let{zoom:n,dpr:r,opt:i,gl:a,n:o,vp:s,wLine:c,wTrack:l,wSel:u,casing:d,pass:f,project:p,redraw:m,u:h,lanes:g,fullPass:_,G:v,modes:y}=t,b=new Map;if(m){e.strokeInstances=0,e.strokeRedraws++;for(let[t,i,a]of[[e.track,o.track,!1],[e.lines,o.lines,!0]]){let o=mh(e,t,i,a,n,r,g.grow,p,s[0]/r,s[1]/r);t&&o&&b.set(t,o)}}let x=(t,n,r,i,o=0)=>{if(!t||!t.count)return;let{vao:s,ranges:l}=b.get(t)??{vao:t,ranges:null};a.uniform1i(h.u_kind,n),a.uniform3f(h.u_width,r,u,g.share*v*r/c),a.uniform1f(h.u_cap,o),a.bindVertexArray(s.vao);let f=()=>{if(!l)a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,s.drawn??s.count),e.strokeInstances+=s.drawn??s.count;else for(let t=0;t<l.length;t+=2)bh(e,s,l[t]),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,l[t+1]),e.strokeInstances+=l[t+1]},p=o>0?[[0,0,0]]:[[d,0,0],[0,0,0]];n===1&&_&&o===0&&p.unshift([d,0,2],[d,0,1]),i&&p.push(...o>0?[[0,1,0]]:[[d,1,0],[0,1,0]]);for(let[e,t,n]of p){a.uniform1f(h.u_casing,e),a.uniform1i(h.u_only_sel,t),a.uniform1i(h.u_full_pass,n);for(let e of y)o>0&&e===1||n&&e>1||(a.uniform1i(h.u_lane_mode,e),f())}l&&bh(e,s,0),a.uniform1i(h.u_full_pass,0),a.uniform1i(h.u_lane_mode,0)};return{stroke:x,trackStrokes:(t=0)=>{for(let n of e.hasBlueprint?q.blueprints?[1]:[1,2]:[0]){a.uniform1i(h.u_bp_part,n);let r=n===2?0:t;x(e.track,0,i.byLevel||i.bySpeed||i.byProfit?c:l,i.selEdge>=0,r),e.aheadTrackVao&&(a.uniform1i(h.u_ahead,1),x(e.aheadTrackVao,0,i.byLevel||i.bySpeed||i.byProfit?c:l,i.selEdge>=0,r),a.uniform1i(h.u_ahead,0)),!i.byLevel&&!i.bySpeed&&!i.byProfit&&(x(e.lines,1,c,i.selLine>=0||!!i.selLines?.length,r),e.aheadVao&&(a.uniform1i(h.u_ahead,1),x(e.aheadVao,1,c,i.selLine>=0||!!i.selLines?.length,r),a.uniform1i(h.u_ahead,0)))}a.uniform1i(h.u_bp_part,0),t>0&&f&&x(e.turnback,0,l,!1,t)}}}function Ih(e){let{wLine:t,lanes:n,G:r,bpMid:i,bpRail:a,dpr:o,zoom:s}=e,c=lp+(1-lp)*n.grow,l=up+(1-up)*n.grow,u=r*(1+n.share),d=Math.max(t*l,u),f=[t*c,i*c+2*a,d,Math.max(i*l+2*a,u)],p=t*sp,m=i*sp+2*a,h=(e,t)=>e+n.grow*Math.max(0,r+t-e),g=[p,m,h(p,n.share*r*sp),h(m,n.share*r)],_=Pt(s,em),v=[t*c*_,f[1],t*l*_+n.grow*Math.max(0,r*(1+n.share)-t*l),f[3]];return{w:[...f,...g,...v],thick:Math.max(o,d/8)}}function Lh(e,t){let{zoom:n,dpr:r,opt:i,gl:a,lc:o,vp:s,wLine:c,wTrack:l,pass:u,through:d,trackCap:f,cache:p,redraw:m,u:h,mute:g,lanes:_,bandOn:v,shades:y,bpMid:b,bpRail:x,G:S,stroke:C,trackStrokes:w}=t;if(m){if(e.highlight){a.uniform1i(h.u_kind,2),a.uniform1f(h.u_cap,0),a.uniform1i(h.u_only_sel,0),a.uniform1f(h.u_casing,.01*r),a.uniform1i(h.u_lane_mode,+(_.t>0)),a.bindVertexArray(e.highlight.vao);for(let[t,n]of[[10,y.mapInk],[6,y.casing]])a.uniform3fv(h.u_sel,U(n)),a.uniform3f(h.u_width,Math.max(b+2*x,c)+t*r,0,_.share*S+t*r),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,e.highlight.count);if(e.refused){a.bindVertexArray(e.refused.vao);for(let[t,n]of[[10,y.fullTrack],[6,y.casing]])a.uniform3fv(h.u_sel,U(n)),a.uniform3f(h.u_width,Math.max(b+2*x,c)+t*r,0,_.share*S+t*r),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,e.refused.count)}a.uniform3fv(h.u_sel,U(y.mapInk)),a.uniform1i(h.u_lane_mode,0)}w(),(_.t>0||u)&&C(e.turnback,0,l,!1),e.marks.draw(o,s,n,r,e.levelColours,i.flatMarks!==!1,i.rampMarks!==!1,i.byLevel?Ih(t):null,`built`),!i.byLevel&&!i.bySpeed&&!i.byProfit&&!e.trafficWidths&&e.oneWay.draw(o,s,n,r,{wLine:c,band:v,mPx:R(n)*be(0)*r,sel:g?i.selLine:-1}),e.oneWayTrack.draw(o,s,n,r,{wLine:c*1.8,band:0,mPx:R(n)*be(0)*r,sel:-1,rgb:U(tc().mapInk)})}p&&(m&&(p.end(0,s),d&&(p.begin(1),a.useProgram(e.strokeProg),w(f),a.uniform1f(h.u_cap,0),p.end(1,s))),p.draw(0)),Rh(e,t)}function Rh(e,t){let{zoom:n,dpr:r,opt:i,gl:a,lc:o,vp:s,wLine:c,u:l,modes:u,stroke:d}=t;if(e.placed.length||e.preview?.count||e.marks.previewing){a.useProgram(e.strokeProg),a.activeTexture(a.TEXTURE12),a.bindTexture(a.TEXTURE_2D,e.profitTex),a.activeTexture(a.TEXTURE0),a.uniform1i(l.u_ghost,1);for(let t of[...e.placed,e.preview])if(d(t,2,c,!1),t?.count){a.uniform1f(l.u_casing,0),a.uniform1f(l.u_cap,0),a.uniform1i(l.u_only_sel,0),a.bindVertexArray(t.vao);for(let e=0;e<3;e++){a.uniform1i(l.u_ghost_layer,e);for(let e of u)e!==1&&(a.uniform1i(l.u_lane_mode,e),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,t.count))}a.uniform1i(l.u_ghost_layer,-1),a.uniform1i(l.u_lane_mode,0)}a.uniform1i(l.u_ghost,0),e.marks.draw(o,s,n,r,e.levelColours,i.flatMarks!==!1,i.rampMarks!==!1,i.byLevel?Ih(t):null,`drawing`),e.preview&&e.oneWayGhost.draw(o,s,n,r,{wLine:c*1.8,band:0,mPx:R(n)*be(0)*r,sel:-1,rgb:U(tc().mapInk)})}}function zh(e,t){let{zoom:n,dpr:r,opt:i,gl:a,n:s,uTime:c,lc:l,vp:u,wLine:d,wTrack:f,boxes:p,hidden:m,ring:h,boxLinePx:g,boxRingPx:_,pass:v,project:y,midX:b,midY:x,through:S,boxWhite:C,trackCap:w,cache:T,buses:E,stationsOff:D,u:O,lanes:k,shades:A,trackStrokes:j}=t;if(D||e.floors.drawHall(l,u,r,n,e.board&&!m?e.crowds.hall:null),(s.stationCount||e.standCount)&&!D){qh(e,s,i.groups??null);let t=(i.selStations??[]).filter(e=>e>=0&&e<s.stationCount),E=t.join(`,`),D=i.selStation!==e.selectedStation||E!==e.selectedAlsoKey;e.selectedStation=i.selStation,E!==e.selectedAlsoKey&&(e.selectedAlso=new Set(t),e.selectedAlsoKey=E),Jh(e,s),D&&e.onSelectionDrawn();let[M,N]=e.stationStyle.radius.map(e=>e*r),P=e.stationU;a.useProgram(e.stationProg),G(a,P,l),a.uniform2f(P.u_viewport,u[0],u[1]),a.uniform2f(P.u_radius,M,N),a.uniform1f(P.u_ring,h*r),a.uniform3fv(P.u_ink,e.ink),a.uniform3fv(P.u_bad,qp),a.uniform3fv(P.u_crowd_rgb,hm),a.uniform1f(P.u_line,d),a.uniform3f(P.u_lanes,k.gap*r,k.t,k.narrow),a.uniform1f(P.u_boxes,+!!p),a.uniform1i(P.u_no_bp,+!!q.blueprints);let F=(i.hotStations??[]).filter(e=>e>=0&&e<s.stationCount);e.hotList.fill(-1),F.slice(0,16).forEach((t,n)=>e.hotList[n]=t),a.uniform1iv(P.u_hot_st,e.hotList),a.uniform1i(P.u_hot_n,Math.min(F.length,16)),a.activeTexture(a.TEXTURE11),a.bindTexture(a.TEXTURE_2D,e.tex.stationLine),a.uniform1i(P.u_stline,11),a.activeTexture(a.TEXTURE0);let I=ee(15)/r;a.uniform2f(P.u_fixed,(Ne({boxLinePx:g,boxRingPx:_})-(i.boxShrinkPx??0))*r,I),a.uniform1f(P.u_pass_half,(v?v.half-(i.boxShrinkPx??0):0)*r);for(let[t,n]of[[P.u_one,e.stationStyle.one],[P.u_one_mid,e.stationStyle.oneMid]])a.uniform4f(t,(n?.inner??0)*r,(n?.outer??0)*r,(n?.innerTram??0)*r,(n?.outerTram??0)*r);let te=0;if(v){let e=k.gap*r,t=k.share*e*f/d,n=k.t>0?.5*(Math.max(f,e+t)-k.t*(e-t)):f;te=Math.max(0,v.off*r-.5*Math.max(n,r))}a.uniform1f(P.u_pass_in,te),a.bindVertexArray(e.stationVao),a.uniform1f(P.u_pixel,r),a.uniform1i(P.u_layer,0);let L=p&&e.bridgeProg?(s.stationLinkIdx?.length??0)/2:0;L&&(Wh(e,l,u,h*r,Be*r*I),e.hotPairs(e.bridgeU,s.stationLinkIdx,F));let ne=!p&&e.bridgeProg&&e.connVao?e.connPairs.length/2:0;if(ne){let[t,n]=y(b,x),[i,a]=y(b+1,x),s=Math.max(1e-9,Math.hypot(i-t,a-n));Wh(e,l,u,h*r,(o(e.stationStyle)-h)/s),e.hotPairs(e.bridgeU,e.connPairs,F)}let re=(t,n)=>{a.useProgram(e.bridgeProg),a.uniform1i(e.bridgeU.u_pass,t),a.uniform1i(e.bridgeU.u_layer,n),a.bindVertexArray(e.connVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,ne)};e.crowdsShown=!!e.board&&!m;let ie=!1;if(e.crowdsShown){let t=performance.now();e.moving&&t-e.crowdsAt<100?ie=e.crowdsAny:(e.crowdsAt=t,ie=e.crowdsAny=e.crowds.update(s,e.board,c,(t,n)=>{e.crowdBuf&&Dh(e,e.crowdBuf,t),e.dotCrowdBuf&&Dh(e,e.dotCrowdBuf,n)}))}let ae=ie&&p;a.useProgram(e.stationProg),a.uniform1f(P.u_tint,ie&&!p?1:0),a.uniform1f(P.u_mask,0),(S||p&&e.hasStencil)&&(a.clearStencil(0),a.clear(a.STENCIL_BUFFER_BIT));let oe=p&&e.hasStencil&&e.floors.markStencil(l);a.useProgram(e.stationProg);let se=(t,n,r,i=!0)=>{if(a.useProgram(e.stationProg),a.uniform1i(P.u_pass,t),a.uniform1i(P.u_layer,n),a.bindVertexArray(e.stationVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,s.stationCount),e.standCount&&e.standVao&&t===0&&(a.uniform1i(P.u_hot_n,0),a.activeTexture(a.TEXTURE11),a.bindTexture(a.TEXTURE_2D,e.standLineTex),a.bindVertexArray(e.standVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,e.standCount),a.bindTexture(a.TEXTURE_2D,e.tex.stationLine),a.activeTexture(a.TEXTURE0),a.uniform1i(P.u_hot_n,Math.min(F.length,16)),a.bindVertexArray(e.stationVao)),i&&p&&e.annexes){for(let[t,n]of[[1,32]])e.annexes&n&&(a.uniform1i(P.u_room,t),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,s.stationCount));a.uniform1i(P.u_room,0)}L&&r&&(a.useProgram(e.bridgeProg),a.uniform1i(e.bridgeU.u_pass,t),a.uniform1i(e.bridgeU.u_layer,n),a.bindVertexArray(e.bridgeVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,L))},ce=t=>{if(!oe)return se(t,0,!0);a.useProgram(e.stationProg),a.uniform1i(P.u_bld,1),se(t,0,!0),a.enable(a.STENCIL_TEST),a.stencilMask(0),a.stencilFunc(a.EQUAL,0,128),a.useProgram(e.stationProg),a.uniform1i(P.u_bld,2),se(t,0,!1),a.useProgram(e.stationProg),a.uniform1i(P.u_bld,0),a.stencilMask(255),a.disable(a.STENCIL_TEST)};for(let t of[0,1])if(!(t===0&&m)){if(t===1){let t=e.selectedShapes(y);if(!t.length)break;oe&&e.floors.drawSelected(new Set(e.selectedDrawn()),y,u,r,n,e.ink),Kh(e,oe?e.selectedShapes(y,!0):t,r,u)}ne&&re(t,0),ce(t),ne&&re(t,1),se(t,1,!0),p&&(S&&(a.enable(a.STENCIL_TEST),a.stencilMask(127),a.stencilFunc(a.ALWAYS,t+1,255),a.stencilOp(a.KEEP,a.KEEP,a.REPLACE),a.colorMask(!1,!1,!1,!1),a.useProgram(e.stationProg),a.uniform1f(P.u_mask,1),L&&(a.useProgram(e.bridgeProg),a.uniform1f(e.bridgeU.u_mask,1)),se(t,1,!0,!1),a.useProgram(e.stationProg),a.uniform1f(P.u_mask,0),L&&(a.useProgram(e.bridgeProg),a.uniform1f(e.bridgeU.u_mask,0)),a.colorMask(!0,!0,!0,!0),a.stencilMask(255),a.disable(a.STENCIL_TEST)),ae&&se(t,2,!1),S&&(a.enable(a.STENCIL_TEST),a.stencilFunc(a.EQUAL,t+1,127),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),T?T.draw(1):(a.useProgram(e.strokeProg),j(w),a.uniform1f(O.u_cap,0)),a.disable(a.STENCIL_TEST)))}let le=e.crowds.stationOfQueue;e.crowdsShown&&p&&le&&(e.bubbles.sync(e.board,s,le),e.bubbles.draw(l,u,c,.5*C*r,U(A.walkers),U(A.casing),r))}E&&!D&&e.buses.drawStationStops(l,u,r)}function Bh(e,t){let{cam:n,time:r,zoom:i,dpr:a,opt:o,gl:s,n:c,uTime:l,a:u,lc:d,vp:f,pxPerUnit:p,k:m,pass:h,project:g,lanes:_}=t;if(e.trainsHidden=i<10,o.showTrains&&e.tripCount&&!e.trainsHidden){e.detailedTrains=i>=14&&!o.hollowTrains;let t=Pt(i,Qp)*a*m;Hh(e,r,n,u,g,f[0]/a,f[1]/a,i>=mm),s.useProgram(e.trainProg),s.uniform1i(e.trainU.u_hollow,+!!o.hollowTrains),s.useProgram(e.trainProg),G(s,e.trainU,d),s.uniform2f(e.trainU.u_viewport,f[0],f[1]),s.uniform1f(e.trainU.u_time,l),s.uniform1f(e.trainU.u_px_per_unit,p),s.uniform1f(e.trainU.u_psi0,Ee(u)),s.uniform2f(e.trainU.u_min_px,t*2.2/.75,t),Yh(e,e.trainU),s.uniform1i(e.trainU.u_line_colours,2),s.uniform1i(e.trainU.u_sel_line,o.selLine),im(s,e.trainU,o.selLines),s.uniform1f(e.trainU.u_dim,o.dimOthers??1),s.activeTexture(s.TEXTURE6),s.bindTexture(s.TEXTURE_2D,e.tex.fill),s.uniform1i(e.trainU.u_fill,6),s.uniform3fv(e.trainU.u_bad,qp),s.uniform1i(e.trainU.u_detail,+!!e.detailedTrains),s.uniform1f(e.trainU.u_dpr,a),s.activeTexture(s.TEXTURE7),s.bindTexture(s.TEXTURE_2D,e.tex.cars),s.uniform1i(e.trainU.u_cars,7),s.activeTexture(s.TEXTURE8),s.bindTexture(s.TEXTURE_2D,e.loadTex),s.uniform1i(e.trainU.u_loads,8),s.activeTexture(s.TEXTURE9),s.bindTexture(s.TEXTURE_2D,e.tex.stretch),s.uniform1i(e.trainU.u_stretch,9),s.activeTexture(s.TEXTURE10),s.bindTexture(s.TEXTURE_2D,e.tex.lane),s.uniform1i(e.trainU.u_lane_tex,10),s.uniform2f(e.trainU.u_lane,_.gap*a*.5,_.t),s.uniform1f(e.trainU.u_bands,e.bandPx*a),s.uniform1f(e.trainU.u_bands_m,e.bandMPx*a),s.uniform2f(e.trainU.u_passing,h?h.off*a:0,+!!h),s.uniform1f(e.trainU.u_keep,e.net?.keep??1),s.uniform1i(e.trainU.u_level_hide,q.levels),q.levels&&!e.tex.slevel&&e.putLevels(e.sampleLevels(c)),s.activeTexture(s.TEXTURE13),s.bindTexture(s.TEXTURE_2D,e.tex.slevel),s.uniform1i(e.trainU.u_slevel,13),s.bindVertexArray(e.trainVao);let v=o.selTrain;s.uniform2f(e.trainU.u_sel_trip,v?v.profile:-1,v?v.dep-e.tripEpoch:0);let y=tc();s.uniform3fv(e.trainU.u_ink,U(y.mapInk)),s.uniform3fv(e.trainU.u_band,U(y.casing)),s.uniform1i(e.trainU.u_pass,0);let b=()=>s.drawArraysInstanced(e.detailedTrains?s.TRIANGLES:s.TRIANGLE_STRIP,0,e.detailedTrains?6*e.maxCars:4,e.tripCount);b(),v&&(s.uniform1i(e.trainU.u_pass,1),s.uniform1i(e.trainU.u_detail,0),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,e.tripCount),s.uniform1i(e.trainU.u_pass,2),s.uniform1i(e.trainU.u_detail,+!!e.detailedTrains),b())}}function Vh(e,t,n,r,i,a,o){let s=Mh(e,t,n,r,i,a,o);if(!s)return;Nh(e,s);let c={...s,...Ph(e,s)},l={...c,...Fh(e,c)};Lh(e,l),zh(e,l),Bh(e,l);let u=s.gl;u.bindVertexArray(null),u.activeTexture(u.TEXTURE0),e.timer.end(),e.quiet=!1}function Hh(e,t,n,r,i,a,o,s){let c=performance.now();Uh(e,t,n,r,i,a,o,s),e.guardMs=performance.now()-c}function Uh(e,t,n,r,i,a,o,s){let c=e.lagDirty;if(e.lagDirty=!1,e.follow){let l=n.globe?null:re(n.merc,Ae(r)),u=e.guardOut,d=l?(e,t)=>(xt(l,e,t,a,o,u),u):i;c=e.guard.update({time:t,epoch:e.tripEpoch,trips:e.trips,ends:e.tripEnds,nexts:e.tripNexts,bays:e.tripBays,project:d,w:a,h:o,close:s})||c}else e.guard.lag.some(e=>e!==0)&&(e.guard.lag.fill(0),c=!0);if(!c||e.guard.lag.length!==e.tripCount||!e.tripCount)return;let l=e.gl;l.bindBuffer(l.ARRAY_BUFFER,e.lagBuf),l.bufferSubData(l.ARRAY_BUFFER,0,e.guard.lag),l.bindBuffer(l.ARRAY_BUFFER,null)}function Wh(e,t,n,r,i){let a=e.gl,o=e.bridgeU;a.useProgram(e.bridgeProg),G(a,o,t),a.uniform2f(o.u_viewport,n[0],n[1]),a.uniform1f(o.u_ring,r),a.uniform1f(o.u_bridge,i),a.uniform3fv(o.u_ink,e.ink),a.uniform3fv(o.u_bad,qp),a.uniform3fv(o.u_crowd_rgb,hm),a.uniform1f(o.u_mask,0),a.uniform1i(o.u_no_bp,+!!q.blueprints)}function Gh(e,t,n,r,i){if(!t.globe){let e=re(t.merc,Ae(n));return(t,n)=>{let a=[0,0];return xt(e,t,n,r,i,a),a}}return(e,a)=>{let o=[0,0];return gt(t,n.merc[0]+e/m,n.merc[1]+a/m,r,i,o),o}}function Kh(e,t,n,r){let i=e.gl,a=Math.min(t.length,Sp),o=e.selData,s=1/0,c=1/0,l=-1/0,u=-1/0;for(let e=0;e<a;e++){let n=t[e],r=e*_p*4;o.fill(0,r,r+_p*4),o.set([n.x,n.y,n.ux,n.uy,n.nx,n.ny,n.halfLength,n.halfWidth,n.dot,...n.bulge?[n.bulge.cy,n.bulge.hl,n.bulge.hw]:[]],r),n.dot>0||o.set(oe(n),r+12);let i=(n.dot>0?n.dot:Math.max(n.halfLength,n.bulge?.hl??0)+n.halfWidth+(n.bulge?n.bulge.hw+Math.abs(n.bulge.cy):0))+9;s=Math.min(s,n.x-i),c=Math.min(c,n.y-i),l=Math.max(l,n.x+i),u=Math.max(u,n.y+i)}let d=r[0]/n,f=r[1]/n;if(s=Math.max(0,s),c=Math.max(0,c),l=Math.min(d,l),u=Math.min(f,u),l<=s||u<=c)return;i.activeTexture(i.TEXTURE10),i.bindTexture(i.TEXTURE_2D,e.selTex),i.texSubImage2D(i.TEXTURE_2D,0,0,0,a*_p,1,i.RGBA,i.FLOAT,o,0);let p=e.selU;i.useProgram(e.selProg),i.uniform1i(p.u_shapes,10),i.uniform1i(p.u_count,a),i.uniform4f(p.u_bbox,s,c,l,u),i.uniform2f(p.u_css,d,f),i.uniform1f(p.u_dpr,n),i.uniform1f(p.u_height,r[1]),i.uniform3fv(p.u_ink,e.ink),i.uniform1f(p.u_outline,2),i.uniform1f(p.u_glow,6),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.activeTexture(i.TEXTURE0)}function qh(e,t,n){if(e.groupSrc.groups===n&&e.groupSrc.net===t)return;e.groupSrc={groups:n,net:t};let r=t.stations,i=t.stationShape,a=e=>[r[e*3]+(i?.[e*4]??0),r[e*3+1]+(i?.[e*4+1]??0)],o=[],s=new Int32Array(Math.max(1,t.stationCount)).fill(-1),c=new Set;if(n){let e=new Map(t.stationIds.map((e,t)=>[e,t]));c=new Set((H.peek()?.save.stations??[]).filter(e=>e.brt).map(e=>e.id));let r=new Set((H.peek()?.save.apart??[]).map(([e,t])=>e<t?`${e}|${t}`:`${t}|${e}`));n.members.forEach((n,i)=>{let l=n.map(t=>e.get(t)).filter(e=>e!==void 0);for(let e of l)s[e]=i;let u=(e,n)=>{let i=t.stationIds[l[e]],a=t.stationIds[l[n]];return r.has(i<a?`${i}|${a}`:`${a}|${i}`)};for(let[e,n]of ft(l.map(a),r.size?u:void 0))!c.has(t.stationIds[l[e]])&&!c.has(t.stationIds[l[n]])&&o.push(l[e],l[n])})}let l=t.stationLinkIdx;for(let e=0;l&&e<l.length/2;e++){let n=l[e*2],r=l[e*2+1];(s[n]<0||s[n]!==s[r]||c.has(t.stationIds[n])||c.has(t.stationIds[r]))&&o.push(n,r)}e.connPairs=Int32Array.from(o);let u=o.length/2,d=e.connEnds=new Float32Array(Math.max(1,u)*4);for(let e=0;e<u;e++)d.set([...a(o[e*2]),...a(o[e*2+1])],e*4);for(let t of e.connRes)t.del();if(e.connRes=[],e.connVao=null,e.connFlagBuf=null,e.gl&&e.bridgeProg){let t=e.gl,n=e.connVao=t.createVertexArray();e.connRes.push({del:()=>t.deleteVertexArray(n)}),t.bindVertexArray(n),$(e,e.bridgeProg,`a_ends`,Q(e,d,e.connRes),4,t.FLOAT,1),e.connFlagBuf=Q(e,new Float32Array(Math.max(1,u)*2),e.connRes),$(e,e.bridgeProg,`a_bflag`,e.connFlagBuf,2,t.FLOAT,1),t.bindVertexArray(null)}e.selDrawnKey=``}function Jh(e,t){let n=`${e.selectedStation}/${e.selectedAlsoKey}/${q.v}`;if(n===e.selDrawnKey)return;e.selDrawnKey=n;let r=new Float32Array(Math.max(1,t.stationCount));for(let n=0;n<t.stationCount;n++)r[n]=e.stationHidden(n)?-1:+!!e.drawnSelected(n);e.stationSelBuf&&Dh(e,e.stationSelBuf,r);let i=n=>{let r=new Float32Array(Math.max(2,n.length));for(let i=0;i<n.length/2;i++){let a=n[i*2],o=n[i*2+1];r[i*2]=e.drawnSelected(a)&&e.drawnSelected(o)?1:0,r[i*2+1]=(Math.round(t.stations[a*3+2])|Math.round(t.stations[o*3+2]))&2?1:0}return r},a=t.stationLinkIdx;a?.length&&e.bridgeFlagBuf&&Dh(e,e.bridgeFlagBuf,i(a)),e.connPairs.length&&e.connFlagBuf&&Dh(e,e.connFlagBuf,i(e.connPairs))}function Yh(e,t){let n=e.gl,r=(e,t,r)=>{n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,t),n.uniform1i(r,e)};r(3,e.tex.phases,t.u_phases),r(4,e.tex.meta,t.u_meta),r(0,e.tex.samples,t.u_samples),r(5,e.tex.bendAt,t.u_bend_at),r(14,e.tex.bends,t.u_bends),r(1,e.tex.lines,t.u_lines),n.uniform1i(t.u_back_base,e.net?Ze(e.net.lineTable,e.net.meta):0),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,e.tex.colours)}var Xh=class{gl;strokeProg;stationProg;trainProg;strokeU;stationU;trainU;probeProg=null;probeU={};marks=new Ac;oneWay=new gn;oneWayTrack=new gn;oneWayGhost=new gn;lots=new tf;floors=new Zl;res=[];previewRes=[];track=null;lines=null;turnback=null;preview=null;highlightRes=[];refusedRes=[];refused=null;highlight=null;stationVao=null;trainVao=null;probeVao=null;tripBuf=null;endBuf=null;loadBuf=null;standBuf=null;lagBuf=null;bayBuf=null;lagDirty=!1;guard=new mf;follow=!On(`follow`);tripLag(e){return this.follow&&e>=0?this.guard.lag[e]??0:0}loadTex=null;profitTex=null;profitN=0;profitData=null;tex={phases:null,meta:null,samples:null,bendAt:null,bends:null,lines:null,colours:null,fill:null,cars:null,stretch:null,stationLine:null,lane:null,slevel:null};board=null;crowds=new Fu(0);crowdBuf=null;dotCrowdBuf=null;tripIndex(e,t){let n=this.trips;for(let r=0;r<n.length;r+=2)if(n[r]===e&&Math.abs(n[r+1]-t)<.01)return r/2;return-1}crowdsShown=!1;moving=!1;crowdsAt=0;crowdsAny=!1;maxCars=8;detailedTrains=!1;stationShapeBuf=null;stationStyle={boxes:!1,radius:Ct(12),linePx:0,ringPx:sn(12),boxLinePx:Pt(15,$p),boxRingPx:sn(15)};trainsHidden=!1;stationsOff=!1;selectedStation=-1;selectedAlso=new Set;selectedAlsoKey=``;stationSelBuf=null;selDrawnKey=``;groupSrc={groups:null,net:null};bridgeProg;bridgeU={};bridgeVao=null;bridgeFlagBuf=null;connPairs=new Int32Array;connEnds=new Float32Array;connVao=null;connFlagBuf=null;connRes=[];selProg;selU={};selTex=null;selData=new Float32Array(Sp*_p*4);drawnShapeOf(e,t){return this.stationShapeOf(e,t)}selectedBridges(e){let t=this.net;if(!t)return[];let n=[];if(!this.stationStyle.boxes){let t=this.connPairs,r=this.connEnds,i=o(this.stationStyle);for(let a=0;a<t.length/2;a++){if(!this.drawnSelected(t[a*2])||!this.drawnSelected(t[a*2+1]))continue;let o=Kn(r[a*4],r[a*4+1],r[a*4+2],r[a*4+3],e,this.stationStyle);o&&n.push({...o,halfWidth:i})}return n}let r=t.stationLinkIdx,i=t.stationLinks;if(!r||!i)return n;for(let t=0;t<r.length/2;t++){if(!this.drawnSelected(r[t*2])||!this.drawnSelected(r[t*2+1]))continue;let a=Kn(i[t*4],i[t*4+1],i[t*4+2],i[t*4+3],e,this.stationStyle);a&&n.push(a)}return n}stationShapeOf(e,t,r=!1){let i=this.net,a=Math.round(i.stations[e*3+2]),o=a&8192?a&16384?-1:1:0;return Cn(i.stations[e*3],i.stations[e*3+1],pt(i,e),i.stationShape?.[e*4+3]??0,t,this.stationStyle,!!(a&1),!r&&!!(a&1024),r?0:o,{tram:(a&ke)!==0,mid:(a&n)!==0})}hotList=new Int32Array(16);hotPairs(e,t,n){let r=0;if(this.hotList.fill(-1),n.length>1)for(let e=0;e*2<t.length&&r<16;e++)n.includes(t[e*2])&&n.includes(t[e*2+1])&&(this.hotList[r++]=e);this.gl.uniform1iv(e.u_hot_st,this.hotList),this.gl.uniform1i(e.u_hot_n,r)}drawnSelected(e){return e===this.selectedStation||this.selectedAlso.has(e)}stationAt(e,t,n,r=7){let i=this.net;if(!i||this.stationsOff)return-1;let a=!this.stationStyle.boxes,[o,s]=n(0,0),[c,l]=n(1e3,0),[u,d]=n(0,1e3),[f,p]=n(1e3,1e3),m=(c-o)/1e3,h=(l-s)/1e3,g=(u-o)/1e3,_=(d-s)/1e3,v=Math.abs(f-(c+u-o))+Math.abs(p-(l+d-s))<.01?this.stationReachNow(i):null,y=1.01*Math.max(Math.hypot(m,h),Math.hypot(g,_)),b=v?Mn(this.stationStyle,v.halfWidth,y)+r+2:0;for(let c of this.stationStyle.hidden?[!0]:[!0,!1]){let l=-1,u=1/0;for(let d=i.stationCount-1;d>=0;d--){if(this.drawnSelected(d)!==c||this.stationHidden(d))continue;let f=!a&&!!(i.stations[d*3+2]&32);if(v){let n=i.stations[d*3],r=i.stations[d*3+1],a=v.r[d]*y+b*(f?3:1),c=o+m*n+g*r,l=s+h*n+_*r;if(Math.abs(c-e)>a||Math.abs(l-t)>a)continue}let p=this.drawnShapeOf(d,n);if(!F(p,e,t,r)&&!(f&&this.annexesOf(d,p).some(n=>F(n.shape,e,t,r))))continue;if(!a)return d;let x=Math.hypot(e-p.x,t-p.y);x<u&&([l,u]=[d,x])}if(l>=0)return l}return-1}reachOf=null;stationReachNow(e){return this.reachOf?.net===e?this.reachOf:$t(`station.reach`,()=>this.reachNow(e))}reachNow(e){let t=new Float32Array(e.stationCount),n=e.stationShape,r=0,i=this.reachOf,a=i?.net,o=e=>e?new Int32Array(e.buffer,e.byteOffset,e.length):null,s=o(a?.stationShape),c=o(n),l=o(a?.stationAxis),u=o(e.stationAxis),d=o(a?.stationLine),f=o(e.stationLine),p=(e,t,n,r,i)=>{if(!e||!t)return e===t;if((n+1)*i>e.length||(r+1)*i>t.length)return!1;for(let a=0;a<i;a++)if(e[n*i+a]!==t[r*i+a])return!1;return!0},m=(e,t)=>p(s,c,e,t,4)&&p(l,u,e,t,2)&&p(d,f,e,t,26),h=0,g=a?.stationIds,_=t=>{let n=e.stationIds[t];if(g[t+h]===n)return t+h;if(g[t+h+1]===n)return t+ ++h;if(g[t+h-1]===n)return t+--h;let r=Rt(a,n);return r>=0&&(h=r-t),r};for(let o=0;o<e.stationCount;o++){r=Math.max(r,n?.[o*4+3]??0);let s=a?_(o):-1;if(s>=0&&m(s,o)){t[o]=i.r[s];continue}let c=pt(e,o),l=lt(c),u=Math.hypot(c.mx,c.my)+Math.hypot(c.ax,c.ay);for(let e=0;e+1<l.length;e+=2)u=Math.max(u,Math.hypot(l[e],l[e+1]));t[o]=u}return a&&(this.checkPatch||wt())&&$t(`dev.check.reach`,()=>{this.reachOf=null;let n=this.reachNow(e).r;eg(n,t)||console.error(`T-4284 check: the stations' reach kept from the last network differs from a whole build`)}),this.reachOf={net:e,r:t,halfWidth:r},this.reachOf}selectedDrawn(){let e=this.net;if(!e)return[];let t=new Set;for(let n of[this.selectedStation,...this.selectedAlso])n>=0&&n<e.stationCount&&t.add(n);return[...t]}selectedShapes(e,t=!1){let n=[];for(let r of this.selectedDrawn()){if(t&&Math.round(this.net.stations[r*3+2])&2048)continue;let i=this.drawnShapeOf(r,e);n.push(i,...this.annexesOf(r,i).map(e=>e.shape))}return n.concat(this.selectedBridges(e))}annexesOf(e,t){return this.stationStyle.boxes?ut(t,Math.round(this.net.stations[e*3+2]),this.stationStyle.ringPx):[]}upgradeAt(e,t,n,r){let i=this.net;if(!i||this.stationsOff||!this.stationStyle.boxes||e<0||e>=i.stationCount)return 0;let a=this.drawnShapeOf(e,r);for(let r of this.annexesOf(e,a))if(F(r.shape,t,n,1)&&r.kind===1)return tt.waitingRoom;let o=Math.round(i.stations[e*3+2]);if(o&256&&o&512&&F(a,t,n,2)){let[e]=mt(a,t,n);if(e<2.5*this.stationStyle.ringPx+2-a.halfLength)return tt.terminal}if(!F(a,t,n,2)){let i=this.lotAt(t,n,r);if(i>=0&&this.lots.lots[i*10+8]===e)return tt.parkRide}return 0}lotAt(e,t,n){return this.stationStyle.boxes&&!this.stationsOff?this.lots.at(e,t,n):-1}selectedStationAt(e,t,n,r=2){if(this.stationsOff)return-1;for(let i of this.selectedDrawn()){let a=this.drawnShapeOf(i,n);if(a&&F(a,e,t,r))return i}return-1}onSelectionDrawn=()=>{};slotPx=0;busesShown=!1;laneReachPx=0;laneShiftM=0;passShiftM=0;passing=!1;hadSamplePass=!1;bandPx=0;bandShiftM=0;bandOn=0;bandMPx=0;get pickBand(){return this.trafficBands?.pick??this.net?.lines.band}get pickBandPx(){return this.trafficBands?this.bandPx*4:this.bandPx}get sampleBand(){return this.trafficBands?.sample??this.net?.sampleBand}get bandReach(){return this.trafficBands?this.trafficReach:8}trafficBands=null;trafficReach=0;lineWidths=null;hasBlueprint=!1;annexes=0;levelColours=new Float32Array([3,2,1,0,-1,-2,-3].flatMap(e=>[...U(i[e])]));get ink(){return U(tc().stationInk)}timer;hasStencil=!1;cacheMax=0;tripsBy=new Map;tripEpoch=NaN;tripVersion=-1;tripCount=0;trips=new Float32Array;tripEnds=null;tripNexts=null;tripBays=null;net=null;bubbles=new Uu;buses=new Hd;get gpuMs(){return this.timer?.ms??null}epoch=NaN;rebases=0;cam=null;onEpoch=()=>{};strokeCache=!On(`strokeCache`);mainCache=null;snapCache=null;uploads=0;quiet=!1;gpuBytes={up:0,copy:0,alloc:0};lodCarried=null;slotLayouts=0;keepGl=!On(`keepGl`);strokeCull=!On(`strokeCull`);strokeLod=!On(`strokeLod`);lodOf=new Map;strokeGather=!On(`strokeGather`);lineBands=!1;trafficWidths=!1;gathers=new Map;speedShown=new WeakMap;linesWmul=null;linesFull=null;perSegV=0;strokeRedraws=0;strokeInstances=0;lodMs=0;strokeLoc={};init(e){this.gl=e,this.mainCache=this.snapCache=null;let t=e;if(!t.twCounted){t.twCounted=!0;let n=e=>ArrayBuffer.isView(e)?e:null,r=(t,r)=>{let i=this.gpuBytes;if(t===`bufferData`){let e=n(r[1]);e?i.up+=e.byteLength:typeof r[1]==`number`&&(i.alloc+=r[1])}else if(t===`bufferSubData`){let e=n(r[2]);e&&(i.up+=typeof r[4]==`number`?r[4]*(e.BYTES_PER_ELEMENT??1):e.byteLength)}else if(t===`copyBufferSubData`)i.copy+=r[4];else if(t===`texImage2D`){let e=n(r[8]);e&&(i.up+=e.byteLength)}else if(t===`texSubImage2D`){let t=r[6]===e.RED?1:r[6]===e.RG?2:4;i.up+=r[4]*r[5]*t*(r[7]===e.FLOAT?4:1)}};for(let n of[`bufferData`,`bufferSubData`,`copyBufferSubData`,`texImage2D`,`texSubImage2D`,`deleteBuffer`,`deleteTexture`,`deleteVertexArray`]){let i=t[n];t[n]=(...t)=>(this.quiet||this.uploads++,r(n,t),i.apply(e,t))}}this.profitTex=null,this.profitData&&this.setProfit(this.profitData),this.strokeProg=kt(e,Np,Pp);for(let t of[`a_seg`,`a_colour`,`a_edge`,`a_level`,`a_flags`,`a_speed`,`a_lane`,`a_wmul`,`a_full`,`a_band`,`a_band_m`])this.strokeLoc[t]=e.getAttribLocation(this.strokeProg,t);this.stationProg=kt(e,Fp,Lp),this.marks.init(e),this.oneWay.init(e),this.oneWayTrack.init(e),this.oneWayGhost.init(e),this.lots.init(e),this.floors.init(e),this.bubbles.init(e),this.buses.init(e),this.trainProg=kt(e,Vp,Hp),this.hasStencil=(e.getParameter(e.STENCIL_BITS)??0)>0,this.cacheMax=Math.min(e.getParameter(e.MAX_RENDERBUFFER_SIZE)??0,e.getParameter(e.MAX_TEXTURE_SIZE)??0),this.strokeU=B(e,this.strokeProg,[...V,`u_viewport`,`u_width`,`u_casing`,`u_casing_rgb`,`u_cap`,`u_kind`,`u_sel_line`,`u_sel_n`,`u_sel_set`,`u_sel_edge`,`u_hot`,`u_only_sel`,`u_bp_part`,`u_lanes`,`u_lane_mode`,`u_pass_off`,`u_dim`,`u_by_level`,`u_by_speed`,`u_by_profit`,`u_profit`,`u_profit_n`,`u_level_colours`,`u_track`,`u_bad`,`u_sel`,`u_bp`,`u_bp_mid`,`u_bp_rail`,`u_bp_off_mid`,`u_bp_off_rail`,`u_bp_off_fade`,`u_line_colours`,`u_full_pass`,`u_full_px`,`u_full_out`,`u_full_dash`,`u_full_rgb`,`u_full_inside`,`u_ghost`,`u_ghost_layer`,`u_ghost_rgb`,`u_ghost_min`,`u_hsr`,`u_wire`,`u_band`,`u_band_traffic`,`u_band_gap`,`u_band_m`,`u_mute`,`u_level_hide`,`u_ahead_lines`,`u_ahead_edges`,`u_ahead_n`,`u_ahead`]),this.stationU=B(e,this.stationProg,[...V,`u_viewport`,`u_radius`,`u_ring`,`u_ink`,`u_line`,`u_boxes`,`u_fixed`,`u_pass_half`,`u_pass_in`,`u_pass`,`u_layer`,`u_pixel`,`u_bad`,`u_crowd_rgb`,`u_tint`,`u_mask`,`u_stline`,`u_lanes`,`u_hot_st`,`u_hot_n`,`u_room`,`u_bld`,`u_one`,`u_one_mid`,`u_no_bp`]),this.bridgeProg=kt(e,Ip,Lp),this.bridgeU=B(e,this.bridgeProg,[...V,`u_viewport`,`u_ring`,`u_bridge`,`u_pass`,`u_layer`,`u_ink`,`u_bad`,`u_crowd_rgb`,`u_mask`,`u_hot_st`,`u_hot_n`,`u_no_bp`]),e.useProgram(this.bridgeProg),e.uniform1i(e.getUniformLocation(this.bridgeProg,`u_stline`),11),this.selProg=kt(e,Rp,zp),this.selU=B(e,this.selProg,[`u_bbox`,`u_css`,`u_shapes`,`u_count`,`u_dpr`,`u_height`,`u_ink`,`u_outline`,`u_glow`]),this.selTex=Hm(this,this.selData,`rgba32f`,Sp*_p,[]),this.trainU=B(e,this.trainProg,[...V,`u_viewport`,`u_time`,`u_px_per_unit`,`u_min_px`,`u_phases`,`u_meta`,`u_samples`,`u_bend_at`,`u_bends`,`u_lines`,`u_back_base`,`u_line_colours`,`u_fill`,`u_bad`,`u_detail`,`u_dpr`,`u_cars`,`u_loads`,`u_stretch`,`u_sel_line`,`u_sel_n`,`u_sel_set`,`u_dim`,`u_sel_trip`,`u_pass`,`u_ink`,`u_band`,`u_psi0`,`u_lane_tex`,`u_lane`,`u_hollow`,`u_bands`,`u_bands_m`,`u_passing`,`u_keep`,`u_level_hide`,`u_slevel`]),this.timer=new pn(e),this.tripBuf=e.createBuffer(),this.endBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.endBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1e9]),e.DYNAMIC_DRAW),this.loadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.loadBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,0]),e.DYNAMIC_DRAW),this.standBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.standBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,-1]),e.DYNAMIC_DRAW),this.lagBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.lagBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array(1),e.DYNAMIC_DRAW),this.bayBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.bayBuf),e.bufferData(e.ARRAY_BUFFER,rm(1),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),this.loadTex=Hm(this,new Float32Array(1),`r32f`,X,[])}setProfit(e){let t=this.gl;this.profitData=e,t&&(this.profitTex&&t.deleteTexture(this.profitTex),this.profitTex=e?.length?Hm(this,e,`r32f`,X,[]):null,this.profitN=this.profitTex?e.length:0)}checkPatch=!1;patched=0;gpuDump(){let e={};for(let[t,n]of[[`track`,this.track],[`lines`,this.lines]])n?.attribs?.forEach(({buf:r,bytes:i},a)=>e[`${t}.${ym[a]}`]=[r,Math.max(1,n.drawn??n.count)*i]);return e}setLayers(e){let t=this.net,n=performance.now();if(!t||!this.lines)return;this.layersSrc=e;let r=this.lines,i=!!e&&e.lineWidth.length===r.count,a=i&&e.bands&&e.bands.seg.length===r.count*2?e.bands:null,o=null,s=0;if(i&&!(e.plain&&!a&&this.keepGl)){o=new Float32Array(r.count*3);for(let t=0;t<r.count;t++)o[t*3]=e.lineWidth[t],a&&(o[t*3+1]=a.seg[t*2],o[t*3+2]=a.seg[t*2+1])}o&&this.keepGl&&tg(o)&&(o=null),s=mn(`layers.set.wm`,s);let c=r.count>0&&(!this.keepGl||!!o||!r.wmulPlain)&&rg(this,r,o);if(s=mn(`layers.set.write`,s),r.wmulPlain=!o,r.wmulHeld=o,this.lineWidths=i?e.lineWidth:null,this.linesWmul=o,this.trafficWidths=!!e?.traffic,a!==this.trafficBands){if(this.trafficBands=a,this.trafficReach=0,a)for(let e=0;e<a.sample.length;e+=2)this.trafficReach=Math.max(this.trafficReach,Math.abs(a.sample[e]));this.putLane(t)}s=mn(`layers.set.lane`,s),(c||!this.keepGl)&&this.perSegV++;let l=e?.fillChanged,u=l&&this.fillSrc===l.from?{keys:l.keys,from:[l.from]}:null;this.fillSrc=e?e.fill:null,this.putTrain(`fill`,t,u),mn(`layers.set.fill`,s),this.fillStale=!1,this.checkPatch&&this.keepGl&&this.checkTrains([`fill`,`lane`],t),this.layersMs=performance.now()-n}setFull(e,t){let n=this.fullEdges;((!e||!e.size)!=(!n||!n.size)||e&&n&&(e.size!==n.size||![...e].every(e=>n.has(e)))||t!==this.fullTraffic)&&(this.fullEdges=e,this.fullTraffic=t,this.writeFull())}fullEdges=null;fullTraffic=!1;fullKeys=new Map;fullDrawn=``;fullStretch(e,t){return this.fullTraffic?this.fullKeys.get(e*4096+t)??null:null}writeFull(){let e=this.lines,t=this.net,{keys:n,key:r}=this.fullInputs(),i=`${+!!t}/${e?.count}/${r}`;if(this.fullKeys=n,!e||!e.count||!t||i===this.fullDrawn)return;this.fullDrawn=i;let{out:a,any:o}=this.fullValues(t,n,null,null);this.anyFull=o,rh(this,e,e.fullBuf,a,2),this.linesFull=a,this.fullKey=r,this.perSegV++}fullKey=null;fullInputs(){let e=new Map,t=this.board,n=this.fullTraffic?t?.crowdStretches:void 0;for(let r=0;t&&n&&r<n.length;r+=2){let i=r/2;e.set(n[r]*4096+n[r+1],{load:t.crowdLoads[i]??0,hour:t.crowdHours[i]??0})}return{keys:e,key:`${[...this.fullEdges??[]].join(`,`)}/${[...e].map(([e,t])=>`${e}:${t.load}:${t.hour}`).join(`,`)}`}}fullValues(e,t,n,r){let i=e.lines,a=this.fullEdges,o=i.stretch,s=!!a?.size||t.size>0,c=s?e=>{if(a?.size&&a.has(i.edge[e]))return-1;let n=t.size&&o?t.get(i.colour[e]*4096+o[e]):void 0;return n?n.load:0}:void 0,l;if(n&&r){l=new Float32Array(Math.max(1,i.count)*2);for(let e=0;e<n.length;e+=3){let t=n[e],a=n[e+1],o=n[e+2];o>=0?l.set(r.subarray(o*2,(o+a)*2),t*2):l.set(vm(i,a,c,t).subarray(0,a*2),t*2)}}else l=vm(i,i.count,c);let u=!1;for(let e=0;s&&!u&&e<i.count;e++)u=l[e*2]!==0;return{out:l,kept:!!(n&&r),any:u}}anyFull=!1;setNetwork(e,t){let n=this.gl,r=performance.now();this.dropPlaced();let i=this.net,a=e.patch,o=a&&i&&i!==e&&i.serial===a.base&&this.track?.count===a.oldTrack&&this.lines?.count===a.oldLines?a:null;o&&this.patched++;for(let e of this.res)e.del();this.res=[],this.probeVao=null,this.net=e,this.guard.setNetwork(e),this.marks.setNetwork(e.marks),this.oneWay.setNetwork(e.oneWay),this.oneWayTrack.setNetwork(e.oneWayTrack),this.chevronsAhead=!1,this.lots.setNetwork(e.lots),this.floors.setNetwork(e.buildings);let s=this.track,c=this.lines,l=this.linesWmul,{keys:u,key:d}=this.fullInputs(),f=this.linesFull,p=this.keepGl&&o&&c&&f&&this.fullKey===d&&f.length===Math.max(1,c.count)*2?o.lines:null,m=this.fullValues(e,u,p,f);this.track=qm(this,e.track,[],o&&s?{old:s,runs:o.track}:null,{room:!0}),this.lines=qm(this,e.lines,[],o&&c?{old:c,runs:o.lines}:null,{full:m.out,fullKept:m.kept,room:!0});let h=this.lines===c&&!!o&&uh(o.lines,this.lines.count),g=[];for(let[t,n,r,i,a]of[[s,this.track,o?.track,e.track,!1],[c,this.lines,o?.lines,e.lines,!0]])if(t){if(t!==n||!r||!uh(r,n.count)){let e=this.lodOf.get(t)?.boxes;e&&r&&this.keepGl&&r[0]===0&&r[2]===0&&(n.boxesFrom={boxes:e,upTo:r[1]}),g.push([t,n,r,i,a])}if(t!==n)for(let e of t.res??[])e.del()}this.lines.count&&!this.lines.wmulPlain&&!this.lines.wmulHeld&&(rh(this,this.lines,this.lines.wmulBuf,_m(this.lines.count),3),this.lines.wmulPlain=!0),this.linesWmul=this.lines.wmulPlain?null:this.lines.wmulHeld??null,this.linesFull=e.lines.count?m.out:null,this.anyFull=m.any,this.fullKeys=u,this.fullKey=d,this.fullDrawn=e.lines.count?`1/${e.lines.count}/${d}`:``;let _=[];this.lodCarried=null;for(let[e,t,n,r,i]of g){let a=this.keepGl&&this.strokeLod&&n?Sh(this,e,t,r,n,i):null;a?_.push(...a):xh(this,e)}(!h||!m.kept||this.linesWmul!==l)&&this.perSegV++;for(let e of _)e.v===-2&&(e.v=m.kept&&!this.linesWmul&&!l?this.perSegV:-1);if(o&&this.checkPatch){for(let e of _)e.fu&&e.v===this.perSegV&&fh(this,e.vao,e.strokes,e.fu,e.wm??_m(e.strokes.count));dh(this,`track`,this.track,e.track),dh(this,`lines`,this.lines,e.lines),fh(this,this.track,e.track),fh(this,this.lines,e.lines,m.out,this.linesWmul??_m(this.lines.count)),m.kept&&!eg(m.out,this.fullValues(e,u,null,null).out)&&console.error(`T-4262 check: the lines' traffic marks kept by runs differ from whole ones`)}this.uploads++,this.turnback=e.turnbacks?.count?qm(this,e.turnbacks):null,this.hasBlueprint=e.track.count>0&&!!(e.track.flags[e.track.count-1]&1),this.annexes=0;for(let t=0;t<e.stationCount;t++)this.annexes|=e.stations[t*3+2]&32;this.lineWidths=null;let v=new Set(o?.same??[]),y=(e,t,n)=>{t&&[t].flat().every(e=>v.has(e))&&this.tex[e]||this.putTexture(e,...n())},b=performance.now(),x=this.keepGl,S=this.sampleSlots,C=this.bendSlots,w=Ze(e.lineTable,e.meta),T=kf(e.lineTable,w);this.sampleSlots=Cf(x?S:null,T,X),x&&this.bendSlots&&this.sampleSlots===S&&v.has(`sampleBend`)&&v.has(`bends`)||(this.bendSlots=Cf(x?this.bendSlots:null,e.sampleBend?jf(e.sampleBend,T):[],X,xf));let E=this.phaseSlots;x&&E&&v.has(`meta`)||(this.phaseSlots=this.planPhases(e.meta));let D=o&&i&&t&&!t.all?$h(i,e,t,o,C,this.bendSlots):null;this.trainNamed=D?{paths:t.paths.length,phases:t.phases.length,stretches:o.stretches.length,lanes:o.lanes.length}:null;for(let t of[`samples`,`bendAt`,`bends`,`phases`,`stretch`])this.putTrain(t,e,D?.[t]);let O=this.slotTex.samples.wrote,k=this.slotTex.stretch.wrote,A=this.fillStale?this.trainsWrote:null;this.trainsWrote=O===`all`||k===`all`||A===`all`?`all`:new Set([...A??[],...O,...k]),y(`lines`,null,()=>[Af(e.lineTable.length?e.lineTable:new Float32Array(4),w,this.sampleSlots),`rgba32f`,Z]),this.phaseSlots===E&&v.has(`meta`)&&this.tex.meta||this.putTexture(`meta`,Nf(e.meta.length?e.meta:new Float32Array(4),this.phaseSlots),`rgba32f`,X),this.trafficBands=null,this.hadSamplePass=!!e.samplePass,this.passing=!1;for(let t=0;t<e.stationCount&&!this.passing;t++)this.passing=(e.stations[t*3+2]&he)!==0;this.putLane(e,D?.lane),this.trainMs=performance.now()-b,y(`colours`,`lineColours`,()=>[this.shownColours(e),`rgba8`,Z]),this.hiddenFor=null,this.fillStale=!0;let j=e.lineCars??new Float32Array(Math.max(1,e.lineTable.length/4)).fill(8);this.maxCars=Math.max(1,...j),y(`cars`,`lineCars`,()=>[j,`r32f`,Z]),this.crowds=new Fu(e.stationCount),this.stationVao=n.createVertexArray();let M=this.stationVao;if(this.res.push({del:()=>n.deleteVertexArray(M)}),n.bindVertexArray(this.stationVao),$(this,this.stationProg,`a_st`,Q(this,e.stations.length?e.stations:new Float32Array(3)),3,n.FLOAT,1),$(this,this.stationProg,`a_axis`,Q(this,e.stationAxis?.length?e.stationAxis:new Float32Array(Math.max(1,e.stationCount)*2)),2,n.FLOAT,1),this.stationShapeBuf=Q(this,e.stationShape?.length?e.stationShape:new Float32Array(Math.max(1,e.stationCount)*4)),!e.stationLine||e.stationLine.length<e.stationCount*26){let t=new Float32Array(e.stationCount*26);for(let n=0;n<e.stationCount;n++)t.set(lt(pt(e,n,!1)),n*26);e.stationLine=t}y(`stationLine`,`stationLine`,()=>[e.stationLine.length?e.stationLine:new Float32Array(2),`rg32f`,X]),$(this,this.stationProg,`a_shape`,this.stationShapeBuf,4,n.FLOAT,1),this.stationSelBuf=Q(this,new Float32Array(Math.max(1,e.stationCount))),$(this,this.stationProg,`a_sel`,this.stationSelBuf,1,n.FLOAT,1),this.groupSrc={groups:null,net:null},this.crowdBuf=Q(this,this.crowds.crowds),this.dotCrowdBuf=Q(this,this.crowds.dotCrowds),$(this,this.stationProg,`a_dcrowd`,this.dotCrowdBuf,2,n.FLOAT,1),$(this,this.stationProg,`a_crowd`,this.crowdBuf,4,n.FLOAT,1),this.selectedAlso=new Set,this.selectedAlsoKey=``,this.selDrawnKey=``;let N=e.stationLinkIdx?.length??0;this.bridgeVao=n.createVertexArray();let P=this.bridgeVao;this.res.push({del:()=>n.deleteVertexArray(P)}),n.bindVertexArray(P),$(this,this.bridgeProg,`a_ends`,Q(this,N?e.stationLinks:new Float32Array(4)),4,n.FLOAT,1),this.bridgeFlagBuf=Q(this,new Float32Array(Math.max(1,N/2)*2)),$(this,this.bridgeProg,`a_bflag`,this.bridgeFlagBuf,2,n.FLOAT,1),this.trainVao=n.createVertexArray();let F=this.trainVao;this.res.push({del:()=>n.deleteVertexArray(F)}),n.bindVertexArray(this.trainVao),$(this,this.trainProg,`a_trip`,this.tripBuf,2,n.FLOAT,1),$(this,this.trainProg,`a_end`,this.endBuf,1,n.FLOAT,1),$(this,this.trainProg,`a_load`,this.loadBuf,2,n.FLOAT,1),$(this,this.trainProg,`a_stand`,this.standBuf,4,n.FLOAT,1),$(this,this.trainProg,`a_lag`,this.lagBuf,1,n.FLOAT,1),$(this,this.trainProg,`a_bay`,this.bayBuf,4,n.FLOAT,1),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),(!Oo(this.ahead)||this.aheadDrawn)&&this.buildAhead(),this.checkPatch&&this.keepGl&&(this.texturesRead=ph(this),this.checkTrains([`samples`,`bendAt`,`bends`,`phases`,`stretch`,`lane`],e),Pf(e.meta,Mf(e.meta))||console.error(`T-4274 check: a line's phases do not start at its first profile's first phase`)),this.netMs=performance.now()-r}texturesRead=0;ahead=Do();aheadVao=null;aheadTrackVao=null;aheadRes=[];aheadLinesTex=null;aheadEdgesTex=null;aheadN=[0,0];standVao=null;standLineTex=null;standCount=0;aheadDrawn=!1;chevronsAhead=!1;setAhead(e,t=!0){this.ahead=e,t&&this.buildAhead()}netVersion=-1;buildAhead(){let e=this.gl;for(let e of this.aheadRes)e.del();this.aheadRes=[],this.aheadVao=this.aheadTrackVao=this.aheadLinesTex=this.aheadEdgesTex=this.standVao=this.standLineTex=null,this.aheadN=[0,0],this.standCount=0;let t=this.net,n=this.ahead;if(this.aheadDrawn=!!t&&!Oo(n),t&&!Oo(n)){let r=Ro(t,n);r.lines&&(this.aheadVao=qm(this,r.lines,this.aheadRes)),r.track&&(this.aheadTrackVao=qm(this,r.track,this.aheadRes));let i=[...[...n.lines].filter(([,e])=>e.edges).map(([e])=>e),...n.hideLines],a=[...n.hideEdges,...n.edges.keys()],o=e=>{let t=0;for(let n of e)t=Math.max(t,n+1);let n=new Float32Array(Math.max(1,t));for(let t of e)t>=0&&(n[t]=1);return[n,t]};if(i.length){let[e,t]=o(i);this.aheadLinesTex=Hm(this,e,`r32f`,Z,this.aheadRes),this.aheadN[0]=t}if(a.length){let[e,t]=o(a);this.aheadEdgesTex=Hm(this,e,`r32f`,X,this.aheadRes),this.aheadN[1]=t}if((n.stations.length||n.rawStations.length)&&this.stationProg){let t=Vo([...n.stations.length?[zo(n.stations)]:[],...n.rawStations]);this.standVao=e.createVertexArray();let r=this.standVao;this.aheadRes.push({del:()=>e.deleteVertexArray(r)}),e.bindVertexArray(r),$(this,this.stationProg,`a_st`,Q(this,t.st,this.aheadRes),3,e.FLOAT,1),$(this,this.stationProg,`a_axis`,Q(this,t.axis,this.aheadRes),2,e.FLOAT,1),$(this,this.stationProg,`a_shape`,Q(this,t.shape,this.aheadRes),4,e.FLOAT,1),$(this,this.stationProg,`a_sel`,Q(this,new Float32Array(Math.max(1,t.count)),this.aheadRes),1,e.FLOAT,1),$(this,this.stationProg,`a_dcrowd`,Q(this,new Float32Array(Math.max(1,t.count)*2),this.aheadRes),2,e.FLOAT,1),$(this,this.stationProg,`a_crowd`,Q(this,new Float32Array(Math.max(1,t.count)*4),this.aheadRes),4,e.FLOAT,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this.standLineTex=Hm(this,t.line.length>=26?t.line:new Float32Array(2),`rg32f`,X,this.aheadRes),this.standCount=t.count}}let r=t&&!Oo(n)?Fo(t,n.edges):null;r?(this.oneWayTrack.setNetwork(r),this.chevronsAhead=!0):this.chevronsAhead&&=(this.oneWayTrack.setNetwork(t?.oneWayTrack),!1),t&&this.tex.colours&&this.putTexture(`colours`,this.shownColours(t),`rgba8`,Z),t&&this.hiddenFor===t&&this.hideStations(t),this.uploads++}hideStations(e){if(this.stationHid=new Uint8Array(e.stationCount),q.levels)for(let t=0;t<e.stationCount;t++){let n=q.stationLevel(e.stationIds[t]);n!==void 0&&pc(n)&&(this.stationHid[t]=1)}if(q.blueprints)for(let t=0;t<e.stationCount;t++)e.stations[t*3+2]&2&&(this.stationHid[t]=1);for(let t of this.ahead.hideStations){let n=Rt(e,String(t));n>=0&&(this.stationHid[n]=1)}this.selDrawnKey=``}setService(e,t,n){let r=this.net;if(!r)return;let i=n&&!n.all?{keys:Qh(n.phases,!1),from:[r.phases]}:null;r.phases=e,r.meta=t,this.phaseSlots=this.planPhases(t),this.putTrain(`phases`,r,i),this.checkPatch&&this.keepGl&&this.checkTrains([`phases`],r),this.putTexture(`meta`,Nf(t.length?t:new Float32Array(4),this.phaseSlots),`rgba32f`,X)}sampleSlots=null;bendSlots=null;phaseSlots=null;slotTex={};trainsWrote=`all`;texSent={};trainCompares={};trainNamed=null;netMs=0;trainMs=0;layersMs=0;fillSrc=null;stretchFor=null;planPhases(e){return Cf(this.keepGl?this.phaseSlots:null,Mf(e),X,1/0,bf)}trainSrc(e,t){let n=this.sampleSlots,r=this.bendSlots,i=this.phaseSlots;if(!n||!r||!i)return null;switch(e){case`samples`:return[`rg32f`,n,{srcs:[t.samples],per:[2]}];case`bendAt`:return[`r32f`,n,{srcs:[t.sampleBend],per:[1],shift:e=>(r.at.get(e)??0)-(r.first.get(e)??0)}];case`bends`:return[`rg32f`,r,{srcs:[t.bends],per:[2]}];case`phases`:return[`rgba32f`,i,{srcs:[t.phases],per:[4]}];case`stretch`:return[`r32f`,n,{srcs:[this.stretchOf(t)],per:[1]}];case`lane`:{let e=t.sampleLane?.length?t.sampleLane:void 0,r=this.trafficBands?.sample??t.sampleBand,i=t.samplePass;return[`rgba32f`,n,{srcs:[e,r,i],per:[1,2,1],pack:(t,n,a)=>Zh(t,n,a,e,r,i)}]}case`fill`:return[`rg32f`,n,{srcs:[this.fillSrc??this.blankFill(Math.max(1,t.samples.length/2))],per:[2]}];case`slevel`:return[`r32f`,n,{srcs:[this.sampleLv??void 0],per:[1]}]}}putTrain(e,t,n){let r=this.trainSrc(e,t);if(!r)return;let i=this.gpuBytes.up,a=Wf(this,this.slotTex[e]??null,r[0],X,r[1],r[2],n);a.compared&&(this.trainCompares[e]=(this.trainCompares[e]??0)+1),this.slotTex[e]=a,this.tex[e]=a.tex,this.texSent[e]=(this.texSent[e]??0)+this.gpuBytes.up-i}checkTrains(e,t){let n=[];for(let r of e){let e=this.slotTex[r],i=this.trainSrc(r,t);if(!e||!i)continue;let a=Kf(this,e,X,i[1],i[2]);a.length&&n.push(`${r} (${a.length} slots, keys ${a.slice(0,4).join(` `)})`)}n.length&&console.error(`T-4274 check: the trains' tables in slots differ from the network's: ${n.join(`, `)}`)}stretchOf(e){if(e.sampleStretch)return e.sampleStretch;if(this.stretchFor?.n===e)return this.stretchFor.v;let t=Math.max(1,e.samples.length/2),n=new Float32Array(t).fill(-1);if(e.sampleStroke&&e.lines.stretch)for(let r=0;r<t;r++){let t=e.sampleStroke[r];t>=0&&(n[r]=e.lines.stretch[t])}return this.stretchFor={n:e,v:n},n}putLevels(e){this.sampleLv=e,e&&this.net?this.putTrain(`slevel`,this.net):this.tex.slevel&&this.dropTexture(`slevel`)}texRes={};putLane(e,t){this.putTrain(`lane`,e,t)}fillStale=!1;blank=null;blankFill(e){return this.blank?.length!==e*2&&(this.blank=new Float32Array(e*2).fill(-1)),this.blank}freshFill(){let e=this.sampleSlots;if(!this.fillStale||!this.net||!e)return;this.fillStale=!1;let t=this.slotTex.fill,n=this.trainsWrote;if(!t||!this.keepGl||n===`all`||t.layout.base!==e.base||t.rows<Math.ceil(e.cap/2048)){this.fillSrc=null,this.putTrain(`fill`,this.net);return}let r=[];for(let[i,a]of e.at)(n.has(i)||t.layout.at.get(i)!==a||t.layout.count.get(i)!==e.count.get(i))&&r.push(i);r.length&&Gf(this,t,X,e,r,-1)}keptTex={};putTexture(e,t,n,r,i){for(let t of this.texRes[e]??[])t.del();this.texRes[e]=[];let a=this.keptTex[e]??null;if(!this.keepGl){a&&this.gl.deleteTexture(a.tex),delete this.keptTex[e];let i=[];this.tex[e]=Hm(this,t,n,r,i),this.texRes[e]=i;return}let o=this.gpuBytes.up,s=Km(this,a,t,n,r,i);this.texSent[e]=(this.texSent[e]??0)+this.gpuBytes.up-o,a&&s!==a&&this.gl.deleteTexture(a.tex),this.keptTex[e]=s,this.tex[e]=s.tex}dropTexture(e){for(let t of this.texRes[e]??[])t.del();this.texRes[e]=[];let t=this.keptTex[e];t&&this.gl.deleteTexture(t.tex),delete this.keptTex[e];let n=this.slotTex[e];n&&this.gl.deleteTexture(n.tex),delete this.slotTex[e],this.tex[e]=null}setPreview(e){this.previewSrc=e,this.uncached(()=>{for(let e of this.previewRes)e.del();this.previewRes=[],this.preview=e&&e.count?qm(this,e,this.previewRes):null,this.marks.setPreview(e?.marks),this.oneWayGhost.setNetwork(e?.chevrons)})}uncached(e){let t=this.quiet;this.quiet=!0;try{e()}finally{this.quiet=t}}keepPreviewAsPlaced(){this.preview&&this.placed.push(this.preview),this.placedRes.push(...this.previewRes),this.preview=null,this.previewRes=[],this.previewSrc=null,this.uncached(()=>{this.marks.setPreview(void 0),this.oneWayGhost.setNetwork(void 0)})}addPlaced(e){e.count&&this.uncached(()=>this.placed.push(qm(this,e,this.placedRes)))}hiddenFor=null;hiddenV=-1;stationHid=new Uint8Array;shownColours(e){let t=[...this.ahead.lines].filter(([,e])=>!e.edges).map(([e])=>e);if(!q.lines.size&&!t.length&&!this.ahead.colours.size)return e.lineColours;let n=e.lineColours.length;for(let e of this.ahead.colours.keys())n=Math.max(n,e*4+4);let r=new Uint8Array(n);r.set(e.lineColours);for(let[e,t]of this.ahead.colours)r.set(t,e*4),r[e*4+3]||(r[e*4+3]=255);for(let e of[...q.lines,...t])e*4+3<r.length&&(r[e*4+3]=0);return r}stationHidden(e){return this.stationHid[e]===1}sampleLv=null;tripOnOffLevel(e){let t=this.net;if(!q.levels||!this.sampleLv||!t)return!1;let n=e.gr===0?e.s:t.lineTable[e.geo*4+2]-e.s;return fc(an(t,this.sampleLv,e.geo,n))<.5}sampleLevels(e){let t=Math.max(1,e.samples.length/2),n=new Float32Array(t),r=e.sampleStroke,i=0;for(let a=0;a<t;a++){let t=r?r[a]:-1;t>=0&&t<e.lines.count&&(i=Math.floor(e.lines.level[t]/256)/32-4),n[a]=i}return n}applyHidden(e){this.hiddenFor=e,this.hiddenV=q.v,this.tex.colours&&this.putTexture(`colours`,this.shownColours(e),`rgba8`,Z),this.hideStations(e),this.putLevels(q.levels?this.sampleLevels(e):null);let t=e.lines,n=e.track;if(q.lines.size||q.levels||q.blueprints){let e=q.blueprints;hc.set(t.seg,n=>q.lines.has(t.colour[n])||mc(t.level[n])||e&&!!(t.flags[n]&1)),q.levels||e?hc.set(n.seg,t=>mc(n.level[t])||e&&!!(n.flags[t]&1)):hc.delete(n.seg)}else hc.delete(t.seg),hc.delete(n.seg)}dropPlaced(){this.uncached(()=>{for(let e of this.placedRes)e.del()}),this.placedRes=[],this.placed=[]}placed=[];placedRes=[];setHighlight(e){this.highlightSrc=e;for(let e of this.highlightRes)e.del();this.highlightRes=[],this.highlight=e&&e.count?qm(this,e,this.highlightRes):null}setRefused(e){this.refusedSrc=e;for(let e of this.refusedRes)e.del();this.refusedRes=[],this.refused=e&&e.count?qm(this,e,this.refusedRes):null}layersSrc=null;refusedSrc=null;previewSrc=null;highlightSrc=null;restore(){this.res=[],this.texRes={},this.keptTex={},this.slotTex={},this.sampleSlots=this.bendSlots=this.phaseSlots=null,this.fullKey=null;for(let e of Object.keys(this.tex))this.tex[e]=null;this.track=this.lines=null,this.lodOf.clear(),this.previewRes=[],this.placedRes=[],this.placed=[],this.highlightRes=[],this.refusedRes=[],this.connRes=[],this.connVao=this.connFlagBuf=null,this.probeProg=this.probeVao=null,this.tripEpoch=NaN,this.tripVersion=-1,this.init(this.gl);let e=this.net,t=this.layersSrc;e&&(this.setNetwork(e),t&&this.setLayers(t)),this.setPreview(this.previewSrc),this.setHighlight(this.highlightSrc),this.setRefused(this.refusedSrc)}staged=[];stage(e,t,n,r=!1){this.staged.push({version:e,at:t,since:performance.now(),apply:n,trips:[],loads:r})}flushStaged(){for(;this.staged.length;)this.putStaged(this.staged.shift())}stagedAt=NaN;putStaged(e){this.stagedAt=e.at,e.apply();for(let t of e.trips)this.putTrips(...t)}releaseStaged(e){let t=performance.now(),n=r=>{let i=this.staged[r];return e<i.at?!1:t-i.since>2e3?!0:i.loads?i.trips.some(e=>e[3])||r+1<this.staged.length&&n(r+1):i.trips.length>0};for(;this.staged.length&&n(0);)this.putStaged(this.staged.shift())}setTrips(...e){let t=e[1];for(let n=this.staged.length-1;n>=0;n--)if(this.staged[n].version<=t){this.staged[n].trips.push(e);return}this.putTrips(...e)}putTrips(e,t,n,r,i,a,o){let s=this.tripsBy.get(e);if(s&&s.version>t)return;let c=r?we(e,r):void 0;this.tripsBy.set(e,{version:t,data:n,ends:i&&i.length===n.length/2?i:void 0,nexts:a&&a.length===n.length/2?a:void 0,bays:um&&o&&o.length===n.length/2*4?o:void 0,board:c&&c.trips===n.length/2?c:void 0}),e===this.tripEpoch&&(this.tripVersion=-1)}sync(e){let t=Math.floor(e/Gp)*Gp;if(t!==this.epoch){this.epoch=t,this.rebases++;for(let e of this.tripsBy.keys())e<t&&this.tripsBy.delete(e);this.onEpoch(t)}let n=this.tripsBy.get(t);if(n&&(this.tripEpoch!==t||this.tripVersion!==n.version)){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this.tripBuf),e.bufferData(e.ARRAY_BUFFER,n.data.length?n.data:new Float32Array(2),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.endBuf),e.bufferData(e.ARRAY_BUFFER,n.ends?.length?n.ends:new Float32Array(Math.max(1,n.data.length/2)).fill(-1e9),e.DYNAMIC_DRAW);let r=n.board?n.board.offs:new Float32Array(Math.max(1,n.data.length/2)*2).fill(-1);e.bindBuffer(e.ARRAY_BUFFER,this.loadBuf),e.bufferData(e.ARRAY_BUFFER,r.length?r:new Float32Array([-1,0]),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.standBuf),e.bufferData(e.ARRAY_BUFFER,n.board?Ut(n.board,n.data,n.nexts??null):new Float32Array(Math.max(1,n.data.length/2)*4).fill(-1),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.bayBuf),e.bufferData(e.ARRAY_BUFFER,n.bays?.length?n.bays:rm(n.data.length/2),e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.lagBuf),e.bufferData(e.ARRAY_BUFFER,new Float32Array(Math.max(1,n.data.length/2)),e.DYNAMIC_DRAW),this.lagDirty=!0,e.bindBuffer(e.ARRAY_BUFFER,null),n.board?.loads.length&&(this.loadTex&&e.deleteTexture(this.loadTex),this.loadTex=Hm(this,n.board.loads,`r32f`,X,[])),this.board=n.board??null,this.fullTraffic&&this.writeFull(),this.tripEpoch=t,this.tripVersion=n.version,this.tripCount=n.data.length/2,this.trips=n.data,this.tripEnds=n.ends??null,this.tripNexts=n.nexts??null,this.tripBays=n.bays??null}return e-this.tripEpoch}get tripsEpoch(){return this.tripEpoch}stillWaitMs(e,t,n,r){let i=Sm;if(r.showTrains&&this.tripCount&&e>=10){let r=R(e)/Math.cos(t*Math.PI/180);i=Math.min(i,500/(100*n*r))}return this.board&&e>=9&&(i=Math.min(i,5e3/n)),i}draw(e,t,n,r,i,a){Vh(this,e,t,n,r,i,a)}guardMs=0;guardOut=[0,0];queueShare(e){return this.crowdsShown&&this.net?this.crowds.queueShare(e,this.net):null}dotCrowd(e){return this.crowdsShown&&!this.stationStyle.boxes?this.crowds.dot(e):null}probe(e){let t=this.gl;this.probeProg||(this.probeProg=kt(t,Up,Wp,[`v_pos`]),this.probeU=B(t,this.probeProg,[`u_time`,`u_phases`,`u_meta`,`u_samples`,`u_bend_at`,`u_bends`,`u_lines`,`u_back_base`])),this.releaseStaged(e);let n=this.sync(e),r=this.tripCount;this.probeVao||(this.probeVao=t.createVertexArray(),t.bindVertexArray(this.probeVao),$(this,this.probeProg,`a_trip`,this.tripBuf,2,t.FLOAT,0),$(this,this.probeProg,`a_end`,this.endBuf,1,t.FLOAT,0),$(this,this.probeProg,`a_lag`,this.lagBuf,1,t.FLOAT,0),t.bindVertexArray(null));let i=Q(this,new Float32Array(Math.max(1,r)*2),[]);t.useProgram(this.probeProg),t.uniform1f(this.probeU.u_time,n),Yh(this,this.probeU),t.bindVertexArray(this.probeVao),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,i),t.enable(t.RASTERIZER_DISCARD),t.beginTransformFeedback(t.POINTS),t.drawArrays(t.POINTS,0,r),t.endTransformFeedback(),t.disable(t.RASTERIZER_DISCARD),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,null),t.bindVertexArray(null);let a=new Float32Array(r*2);return t.bindBuffer(t.TRANSFORM_FEEDBACK_BUFFER,i),t.getBufferSubData(t.TRANSFORM_FEEDBACK_BUFFER,0,a),t.bindBuffer(t.TRANSFORM_FEEDBACK_BUFFER,null),t.deleteBuffer(i),a}};function Zh(e,t,n,r,i,a){for(let o=0;o<n;o++){let n=t+o;e[o*4]=r?r[n]??1:1,e[o*4+1]=i?.[n*2]??0,e[o*4+2]=i?.[n*2+1]??0,e[o*4+3]=a?.[n]??1e9}}function Qh(e,t){let n=new Set;for(let r of e)t?n.add(r*2).add(r*2+1):n.add(r);if(Ff.drop)for(let e of n){n.delete(e);break}return n}function $h(e,t,n,r,i,a){let o=Qh(n.paths,!0),s=new Set(o);if(a!==i)for(let[e,t]of a.at)i?.at.get(e)!==t&&s.add(e);let c=Qh(r.lanes,!0),l=Math.max(e.bends?.length??0,t.bends?.length??0)/2+32>=xf;return{samples:{keys:o,from:[e.samples]},...l?{}:{bendAt:{keys:s,from:[e.sampleBend]},bends:{keys:o,from:[e.bends]}},phases:{keys:Qh(n.phases,!1),from:[e.phases]},stretch:{keys:Qh(r.stretches,!0),from:[e.sampleStretch]},lane:{keys:c,from:[e.sampleLane?.length?e.sampleLane:void 0,e.sampleBand,e.samplePass]}}}function eg(e,t){if(e.length!==t.length)return!1;let n=new Uint32Array(e.buffer,e.byteOffset,e.length),r=new Uint32Array(t.buffer,t.byteOffset,t.length);for(let e=0;e<n.length;e++)if(n[e]!==r[e])return!1;return!0}function tg(e){for(let t=0;t<e.length;t+=3)if(e[t]!==1||e[t+1]!==0||e[t+2]!==0)return!1;return!0}var ng=1024;function rg(e,t,n){let r=t.wmulPlain?null:t.wmulHeld;if(!e.keepGl||!r||!n||r.length!==n.length)return rh(e,t,t.wmulBuf,n??_m(t.count),3),!0;let i=Gm(r,n,ng*3);if(!i.length)return!1;let a=e.gl;a.bindBuffer(a.ARRAY_BUFFER,t.wmulBuf);for(let r=0;r+1<i.length;r+=2)ih(e,t,n,3,i[r]*ng,Math.min(t.count,(i[r]+i[r+1])*ng)-i[r]*ng);return a.bindBuffer(a.ARRAY_BUFFER,null),!0}var ig=ee(15),ag=O(0,0,-1),og=74,sg=2,cg=9.9/.75/R(15),lg=14,ug=.9,dg=10,fg=6,pg=16,mg=.22,hg=.9,gg=1.5,_g=12,vg=[{dx:0,strokes:[{pts:[[-70,0],[10,0,{r:30}],[10,96,{rev:!0}],[10,0],[40,0],[40,56],[64,56]],stops:[[10,68]],colour:1},{pts:[[-12,68],[34,68]],colour:1,bare:!0},{pts:[[114,52],[78,52,{r:18}],[78,0,{r:18}],[114,0,{r:18}],[114,53,{rev:!0}],[114,0],[144,0],[144,56,{rev:!0}],[144,0],[162,0]],stops:[[144,30]],colour:2},{circle:[146,80,10],colour:11,bare:!0},{pts:[[150,0],[176,0],[176,56],[214,56],[214,0],[250,0],[250,28],[226,28,{r:14}],[226,56,{r:14}],[252,56]],stops:[[195,56]],colour:4}]},{dx:78,strokes:[{pts:[[0,56],[0,0],[27,0],[27,44,{rev:!0}],[27,0],[54,0],[54,56]],colour:7},{pts:[[50,0],[120,0,{r:18}],[120,52,{r:18}],[80,52,{r:18}],[80,0,{r:18}],[140,0],[140,56],[164,56]],stops:[[100,52]],colour:0},{pts:[[180,96],[180,0],[242,0],[242,52,{r:18}],[206,52,{r:18}],[206,0,{r:18}],[242,0],[244,96]],stops:[[196,0],[211,42]],colour:5},{pts:[[272,96],[272,30]],colour:11},{circle:[272,12,9],colour:11,bare:!0}]}];function yg(e){let t=e.length,n=t=>e[t][2]?.rev?0:e[t][2]?.r??_g,r=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1]);return[(t[0]-e[0])/n,(t[1]-e[1])/n]},i=Array(t).fill(0),a=Array(t).fill(0);for(let o=1;o<t-1;o++){let t=r(e[o-1],e[o]),s=r(e[o],e[o+1]);i[o]=Math.acos(Math.max(-1,Math.min(1,t[0]*s[0]+t[1]*s[1]))),a[o]=n(o)>0&&i[o]>.001&&i[o]<Math.PI-.001?n(o)*Math.tan(i[o]/2):0}let o=a.slice();for(let n=0;n+1<t;n++){let t=Math.hypot(e[n+1][0]-e[n][0],e[n+1][1]-e[n][1]);if(o[n]+o[n+1]>t){let e=t/(o[n]+o[n+1]);o[n]*=e,o[n+1]*=e}}let s=[[e[0][0],e[0][1]]],c=[];for(let n=1;n<t-1;n++){let[t,a]=e[n];if(o[n]<=0){e[n][2]?.rev&&c.push(s.length),s.push([t,a]);continue}let l=r(e[n-1],e[n]),u=r(e[n],e[n+1]),d=o[n]/Math.tan(i[n]/2),f=[t-l[0]*o[n],a-l[1]*o[n]],p=l[0]*u[1]-l[1]*u[0]>0,m=p?-l[1]:l[1],h=p?l[0]:-l[0],g=f[0]+m*d,_=f[1]+h*d,v=Math.atan2(f[1]-_,f[0]-g),y=Math.max(2,Math.ceil(i[n]/(Math.PI/36)));for(let e=0;e<=y;e++){let t=v+(p?1:-1)*i[n]*(e/y);s.push([g+d*Math.cos(t),_+d*Math.sin(t)])}}return s.push([e[t-1][0],e[t-1][1]]),{p:s,revs:c}}var bg=class{p;closed;cum=[0];constructor(e,t){this.p=e,this.closed=t;for(let t=1;t<e.length;t++)this.cum.push(this.cum[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]))}get length(){return this.cum[this.cum.length-1]}at(e){let t=this.length;e=this.closed?(e%t+t)%t:Math.max(0,Math.min(t,e));let n=1;for(;n<this.cum.length-1&&this.cum[n]<e;)n++;let r=(e-this.cum[n-1])/Math.max(1e-9,this.cum[n]-this.cum[n-1]);return[this.p[n-1][0]+(this.p[n][0]-this.p[n-1][0])*r,this.p[n-1][1]+(this.p[n][1]-this.p[n-1][1])*r]}near(e){let t=0,n=1/0;for(let r=1;r<this.p.length;r++){let[i,a]=this.p[r-1],[o,s]=this.p[r],c=o-i,l=s-a,u=c*c+l*l,d=u>0?Math.max(0,Math.min(1,((e[0]-i)*c+(e[1]-a)*l)/u)):0,f=Math.hypot(i+c*d-e[0],a+l*d-e[1]);f<n-1e-9&&([n,t]=[f,this.cum[r-1]+d*Math.sqrt(u)])}return t}},xg=84,Sg=22,Cg=[60,72,75,80,90,100,120,144,150,180,200,225,240,300,360,400,450,600,720,900,1200,1800,3600];function wg(e){let t=[],n=0;for(let r=0;r+1<e.length;r++){let i=e[r].leave,a=e[r+1].arrive-i,o=196/ug;if(a>=o){let e=lg/ug,r=(a-o)/lg;t.push(n,i,0,ug,n+e,i+o/2,lg,0,n+e+r,i+a-o/2,lg,-.9),n+=2*e+r}else{let e=Math.sqrt(ug*Math.max(a,.01)),r=e/ug;t.push(n,i,0,ug,n+r,i+a/2,e,-.9),n+=2*r}r+2<e.length&&(n+=e[r+1].rev?fg:dg)}return{ph:t,t:n}}function Tg(){let e=(e,t,n)=>{let r=e[1]*hg;return[gg*(e[0]+t+mg*r),gg*(r-n*xg)]},t=cg/ig,n=vg.flatMap((n,r)=>n.strokes.map(i=>{let a,o=[],s=!1;if(i.circle){let[t,o,c]=i.circle,[l,u]=e([t,o],n.dx,r);a=Array.from({length:73},(e,t)=>[l+gg*c*Math.sin(t*Math.PI/36),u-gg*c*Math.cos(t*Math.PI/36)]),s=!0}else{let t=yg(i.pts);a=t.p.map(t=>e(t,n.dx,r)),o=t.revs}let c=new bg(a,s),l=c.length,u=[],d=e=>u.push({arrive:e,leave:e,rev:!1}),f=og/2/ig;s?(d(0),d(l)):(d(f),d(l-f));for(let t of i.stops??[])d(c.near(e(t,n.dx,r)));for(let e of o)u.push({arrive:c.cum[e]-t,leave:c.cum[e]+t,rev:!0});return u.sort((e,t)=>e.arrive-t.arrive),{path:c,stops:u,colour:i.colour,bare:!!i.bare}})),r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e of n)for(let[t,n]of e.path.p)r=Math.min(r,t),i=Math.max(i,t),a=Math.min(a,n),o=Math.max(o,n);let s=i-r+44,c=o-a+44,l=e=>[(e[0]-r+Sg)*ig,(o-e[1]+Sg)*ig],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=[],E=[],D=(e,t,n)=>{let r=n=>{let r=[];for(let i=0;i<=30;i++){let a=t+n*i*2;if(!e.closed&&(a<0||a>e.length))break;r.push(...e.at(a),0)}return Float32Array.from(r)},i=M((n?[r(n)]:[r(1),r(-1)]).filter(e=>e.length>=6),0,og/2-ig*sg),a=e.at(t);S.push(a[0],a[1],4),C.push(i.ax,i.ay),w.push(i.mx,i.my,i.phi,6),T.push(...Array.from(lt(i))),E.push(String(E.length))};n.forEach((e,t)=>{let n=e.path.p.map(l),r=new bg(n,e.path.closed),i=r.length;for(let e=1;e<n.length;e++)u.push(n[e-1][0],n[e-1][1],n[e][0],n[e][1]),d.push(t),f.push(r.cum[e-1]);let a=p.length/2,o=Math.ceil(i/2)+1;for(let e=0;e<o;e++)p.push(...r.at(Math.min(i,e*2)));m.push(a,o,i,2),h.push(...Fn(it[e.colour]),255),g.push(1),_.push(String(t));let s=e.stops.map(e=>({arrive:e.arrive*ig,leave:e.leave*ig,rev:e.rev}));s.forEach((t,n)=>{e.bare||t.rev||e.path.closed&&n===s.length-1||(!e.path.closed&&(n===0||n===s.length-1)?D(r,n===0?ig*sg:i-ig*sg,n===0?1:-1):D(r,t.arrive))});let c=wg(s),S=wg(s.map(e=>({arrive:i-e.leave,leave:i-e.arrive,rev:e.rev})).reverse()),C=Math.max(c.t,S.t),w=Cg.find(e=>e>=2*(C+pg))??3600;for(let[e,n]of[[0,c],[1,S]]){let r=pe(t,e,0);y[r*4]=v.length/4,y[r*4+1]=n.ph.length/4,y[r*4+2]=n.t,y[r*4+3]=i,v.push(...n.ph)}let T=t*.37%1*w;for(let n=T-2*w;!e.bare&&n<3600+w;n+=w)b.push(pe(t,0,0),n),x.push(n+w/2),b.push(pe(t,1,0),n+w/2),x.push(n+w)});for(let e=0;e<n.length*680;e++)y[e]??=0;let O=S;for(let e=0;e<O.length/3;e++)for(let t=0;t<O.length/3;t++)e!==t&&Math.hypot(O[e*3]-O[t*3],O[e*3+1]-O[t*3+1])<og&&(O[e*3+2]=Math.round(O[e*3+2])|1);let k=d.length,A={seg:new Float32Array,colour:new Uint32Array,edge:new Uint32Array,level:new Float32Array,flags:new Float32Array,dist:new Float32Array,count:0},j={seg:new Float32Array(u),colour:new Uint32Array(d),edge:new Uint32Array(k).fill(4294967295),level:new Float32Array(k),flags:new Float32Array(k),dist:new Float32Array(f),count:k},N=E.length;return{track:A,lines:j,lineIds:_,lineColours:new Uint8Array(h),stations:new Float32Array(S),stationAxis:new Float32Array(C),stationShape:new Float32Array(w),stationLine:new Float32Array(T),stationIds:E,stationCount:N,stationLength:new Float32Array(N).fill(og),junctions:new Float32Array,junctionIds:[],phases:new Float32Array(v),meta:new Float32Array(y),samples:new Float32Array(p),lineTable:new Float32Array(m),lineCars:new Float32Array(g),edgePts:new Map,anchor:ag,trips:new Float32Array(b),ends:new Float32Array(x),w:s,h:c,mx:ag.merc[0]+s/2*ig/40075016.686,my:ag.merc[1]+c/2*ig/40075016.686,period:3600}}var Eg=10.5,Dg=1.05,Og=.75,kg={showTrains:!0,byLevel:!1,selLine:-1,selEdge:-1,selStation:-1,flatMarks:!1,hollowTrains:!0,boxShrinkPx:1},Ag={frames:0,drawMs:0,setupMs:0,firstAt:0,stop:()=>{}};window.twLogo=Ag;function jg(){let e=Yt(null);return Dn(()=>{let t=performance.now(),n=e.current,r=n?.getContext(`webgl2`,{antialias:!0,premultipliedAlpha:!0,alpha:!0,stencil:!1});if(!n||!r)return;let i=new Xh;try{i.init(r)}catch{return}let a=Tg();i.setNetwork(a),i.setTrips(0,1,a.trips,void 0,a.ends);let o=1,s=0,c=performance.now(),l=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=()=>{let e=Math.max(120,Math.min(window.innerWidth-32,1400));o=Og*Math.min(Dg,e/a.w);let t=window.devicePixelRatio||1,r=a.w*o,i=a.h*o;n.style.width=r+`px`,n.style.height=i+`px`,n.width=Math.round(r*t),n.height=Math.round(i*t)},d=()=>{if(s=l?0:requestAnimationFrame(d),r.isContextLost())return;let e=performance.now(),t=(window.devicePixelRatio||1)*o,u=n.width,f=n.height,p=512*2**15*t,m=2*p/u,h=2*p/f,g=[m,0,0,0,0,-h,0,0,0,0,1,0,-a.mx*m,a.my*h,0,1],_=(300+(e-c)/1e3*Eg)%a.period;r.viewport(0,0,u,f),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),i.draw({merc:g,globe:null,plane:[0,0,0,1],t:0},_,15,t,kg),Ag.frames++,Ag.drawMs+=performance.now()-e};u(),Ag.setupMs=performance.now()-t,Ag.firstAt=performance.now();let f=()=>{u(),l&&d()};return window.addEventListener(`resize`,f),d(),Ag.stop=()=>cancelAnimationFrame(s),()=>{cancelAnimationFrame(s),window.removeEventListener(`resize`,f),r.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),K(`canvas`,{ref:e,class:`start-logo`,role:`img`,"aria-label":`trainsworld`})}export{Fs as $,za as $t,jc as A,xr as An,Ka as At,tc as B,fr as Bn,Va as Bt,jl as C,ti as Cn,So as Ct,Al as D,ai as Dn,Eo as Dt,kl as E,oi as En,wo as Et,lc as F,mr as Fn,io as Ft,ps as G,Ra as Gt,ec as H,ya as Ht,uc as I,ur as In,Ja as It,hs as J,ka as Jt,Gs as K,Na as Kt,ac as L,pr as Ln,Ua as Lt,q as M,Jn as Mn,no as Mt,pc as N,Yn as Nn,co as Nt,Ol as O,ii as On,Co as Ot,cc as P,Xn as Pn,so as Pt,qs as Q,Ba as Qt,rc as R,_r as Rn,Pa as Rt,Yl as S,ri as Sn,xo as St,Dl as T,si as Tn,bo as Tt,Qs as U,va as Ut,$s as V,ar as Vn,Aa as Vt,ls as W,La as Wt,Ls as X,ja as Xt,Rs as Y,Sa as Yt,xs as Z,Da as Zt,nu as _,_i as _n,Ao as _t,Op as a,ua as an,ys as at,Zl as b,ui as bn,Ko as bt,Zd as c,ma as cn,as as ct,Mu as d,ra as dn,ns as dt,Ia as en,Is as et,Nu as f,ta as fn,is as ft,ku as g,Pi as gn,Jo as gt,mu as h,Ni as hn,Yo as ht,kp as i,fa as in,Ys as it,Mc as j,Sr as jn,Xa as jt,Fc as k,jr as kn,_o as kt,Qd as l,ia as ln,ts as lt,cu as m,Si as mn,qo as mt,Xh as n,Ea as nn,Vs as nt,Of as o,pa as on,vs as ot,ju as p,Wi as pn,Xo as pt,Ks as q,Fa as qt,fm as r,K as rn,Js as rt,rf as s,da as sn,bs as st,jg as t,Oa as tn,Zs as tt,Pu as u,aa as un,Qo as ut,pu as v,di as vn,Mo as vt,Ml as w,ni as wn,yo as wt,Xl as x,li as xn,Wo as xt,Cu as y,ci as yn,jo as yt,oc as z,gr as zn,Ma as zt};