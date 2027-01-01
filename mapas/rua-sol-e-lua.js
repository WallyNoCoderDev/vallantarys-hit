MAPA_NOVO=(()=>{
const XA=-389,XB=749,LT=1138;
const P={verde:{n:['#a8dcff','#dff4ff','#ffffff'],a:'#0b0a36',b:'#33208c',h:'#a04cff',s:'#0a0a34',i:'#040a22',t:'#1f2c8c',m:'#141d60',g:['#a8dcff','#dff4ff','#ffffff'],u:'#f0f6ff',o:'#ff4fa3',q:'#070a2c',c:'#27e1e8',l:'#ffd34e'},
roxo:{n:['#a8dcff','#dff4ff','#ffffff'],a:'#0b0a36',b:'#33208c',h:'#a04cff',s:'#0a0a34',i:'#040a22',t:'#1f2c8c',m:'#141d60',g:['#a8dcff','#dff4ff','#ffffff'],u:'#f0f6ff',o:'#ff4fa3',q:'#070a2c',c:'#27e1e8',l:'#ff4fa3'},
azul:{n:['#c8a4d8','#e2c8ea','#f8ecf8'],a:'#0a0418',b:'#341050',h:'#c0387a',s:'#1c0638',i:'#0b0218',t:'#5a1478',m:'#3c0c54',g:['#ff4f8b','#ff8a4c','#ffd34e'],u:'#fff0e0',o:'#ff8a3c',q:'#150429',c:'#ffd34e',l:'#27e1e8'},
ouro:{n:['#c4b0ec','#dfd2f8','#f8f2ff'],a:'#0c0424',b:'#3c0f70',h:'#e0409c',s:'#2b0a5a',i:'#1a0530',t:'#7a1aa0',m:'#4a1078',g:['#ffd34e','#fff0c0','#ffffff'],u:'#fff0e0',o:'#ffe98a',q:'#200850',c:'#27e1e8',l:'#ffe14e'},
rosa:{n:['#a8b8f0','#ccd8fa','#f0f5ff'],a:'#060620',b:'#1f1668',h:'#8a4cf0',s:'#1c0a56',i:'#12032e',t:'#8a1a8c',m:'#54106c',g:['#27e1e8','#9df6ff','#ffffff'],u:'#fff0e0',o:'#27e1e8',q:'#14063c',c:'#ffd34e',l:'#27e1e8'},
sangue:{n:['#a4cce0','#c8e6f2','#eefaff'],a:'#040c20',b:'#0c3460',h:'#20a8c0',s:'#10144e',i:'#04142e',t:'#3a1a9c',m:'#260f6c',g:['#ff4f8b','#ffb04e','#fff0c0'],u:'#fff0e0',o:'#fff0a0',q:'#08143c',c:'#ff3d94',l:'#ffd34e'}};
const AD=new Float32Array(324*324),AA=new Float32Array(324*324);for(let y=0;y<324;y++)for(let x=0;x<324;x++){AD[y*324+x]=Math.hypot(x-161.5,y-161.5);AA[y*324+x]=Math.atan2(y-161.5,x-161.5)}
const LZ=["#ff2f9a","#27e1e8","#ffd34e","#9a4dff"];
const POR={n:['#ffe14e','#ff9a3c','#ff4f8b'],a:'#34126e',b:'#c42a7c',h:'#ffb03c',s:'#1c0a4a',i:'#0b0218',t:'#6a1a8c',m:'#34105c',g:['#ffe14e','#ffb04c','#fff0c0'],u:'#fff0e0',o:'#ff4fa3',q:'#1a0838',c:'#ffd34e',l:'#ffe14e'},
TC={},hxm=(a,b,q)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-q)+parseInt(b.slice(i,i+2),16)*q).toString(16).padStart(2,'0')).join(''),
neo=(a,b,q)=>q<.5?hxm(a,'#ff8ad0',q*2):hxm('#ff8ad0',b,q*2-1),FS=()=>PK[0][0]/64,noiteQ=x=>(x/=FS())>=60?1:ease((Math.floor(x)-10)/36),tarde=x=>{const n=Math.floor(x),q=noiteQ(x),sol=n/FS()<40,k=PK[0][0]+'_'+n+sol;if(TC[k])return TC[k];const o={};for(const c in P.roxo)o[c]=Array.isArray(P.roxo[c])?P.roxo[c].map((h,i)=>c=='n'?(sol?POR.n:P.roxo.n)[i]:neo(POR[c][i],h,q)):c=='c'?neo(POR[c],P.roxo[c],q):hxm(POR[c],P.roxo[c],q);return TC[k]=o};
const HZ=404,anda=x=>{let r=passo(x)*.5;for(const[a,z]of PK)if(x>a)r+=passo(Math.min(x,z)-a)*.5;return r},SP=1.5,mist=(a,b,q)=>{const f=[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-q)+parseInt(b.slice(i,i+2),16)*q));return'rgb('+f+')'};
const cv=(z,S)=>S*40*(1-1/z)*(1-1/z),px=(X,z,S)=>TX+X/z+cv(z,S),py=z=>HZ+236/z;
function ceuRua(x,C,pk,p,t){for(let y=0;y<HZ;y+=8){const q=y/HZ;R(XA,y,LT,8,q<.62?mist(C.a,C.b,q/.62):mist(C.b,C.h,((q-.62)/.38)**1.5))}
 const nq=noiteQ(x);for(let i=0;i<Math.round(145*nq);i++){const X=(i*97)%LT+XA,Y=(i*53)%250,l=(i+Math.floor(x))%4==0;R(X,Y,l?3:1,l?1:2,C.u);if(l)R(X+1,Y-1,1,3,C.u)}
 const n=Math.floor(x),f=x%1;if(nq>.6&&(pk||n%8==7)){const X=-310+hz(n,3,1)*.98,Y=90+hz(n,5,2)*.09,l=n%2?1:-1;for(let j=0;j<26;j++)if(f*60-j>0&&f<.8)R(X+l*(f*150-j*2),Y+f*70-j,2,2,j<6?C.u:C.g[0])}}
const CR=[[-50,-62,20],[34,-84,13],[62,-22,24],[-84,-6,12],[-14,-28,9],[8,-108,8],[-30,46,15],[88,30,10]];
function lua(x,C){const sol=x<40*FS();const N=C.n.map(rgb),E=C.n.map(k=>mist(k,C.b,.3)).map(s=>{const[a,b,c]=s.match(/\d+/g).map(Number);return 0xff000000|c<<16|b<<8|a}),o=(passo(x)*.5%1+1)%1;for(let y=0;y<324;y++){const Y=y-162,q=(Y+140)/280,fx=(Y-4)/17+40-o,cor=q<.38?0:q<.7?1:2,bd=q<.38?(q-.28)/.1:q<.7?(q-.6)/.1:0,vao=Y>(sol?-34:4)&&(fx-Math.floor(fx))<(sol?.16+.36*((Y+34)/174):.06+.2*(Y/140));for(let X=0;X<324;X++){const i=y*324+X,d=AD[i];if(d>140||vao){a32[i]=0;continue}let k=cor;if(bd>0&&k<2&&((X&1)+(y&1)*2)/4<bd)k++;let e=!sol&&d>134;if(!sol)for(const[a,b,r]of CR){const D2=(X-162-a)**2+(Y-b)**2;if(D2<r*r&&(X-162-a+3)**2+(Y-b+3)**2>(r-4)**2*.2){e=true;break}}a32[i]=e?E[k]:N[k]}}ax.putImageData(ai,0,0)}
function raios(x,C,cx,cy,p){const q=1-ease((passo(x)/FS()-16)/20);if(q<=.01||x>=40*FS())return;const N=9,T=PI/N,o=((passo(x)*.25%1)+1)%1;
 for(let k=-1;k<=N;k++){const par=((k-Math.floor(passo(x)*.25))%2+2)%2,a=-PI/2+(k+o)*T,lg=T*(.46+.14*p+(par?.06:-.04)),b0=cl(a+T/2-lg/2,-1.52,1.52),b1=cl(a+T/2+lg/2,-1.52,1.52);if(b1-b0<.02)continue;const t0=Math.tan(b0),t1=Math.tan(b1);
  v.fillStyle=par?C.n[0]:C.n[1];for(const[al,mx]of[[.13+.1*p,900],[.1+.14*p,230+70*p]]){v.globalAlpha=al*q;for(let y=0;y<HZ;y+=2){const h=cy-y;if(h<=0)break;const x0=Math.max(XA,Math.round((cx+h*t0)/2)*2),x1=Math.min(XB,Math.round((cx+h*t1)/2)*2);if(x1<=x0||h>mx)continue;v.fillRect(x0,y,x1-x0,2)}}}v.globalAlpha=1}
function serra(x,C,S,p){for(let X=-390;X<XB;X+=2){const u=Math.min(1.2,Math.abs(X+S*6-TX)/180);if(u<.3)continue;const i=(X+S*6)/22,a=Math.floor(i),f=i-a,h0=hz(a,4,9)/1000,h1=hz(a+1,4,9)/1000,h=(h0+(h1-h0)*f)*120*(u-.25)*(1+p*.18)+16*u,y=HZ-h;R(X,y,2,h,C.s);R(X,y,2,2,C.c);if(X%12==0)R(X,y,1,h,C.t);for(let j=1;j<7;j++)R(X,y+h*j/7,2,1,C.t)}}
function asfalto(x,C,S,p,pk,lx,ly,sx,sy){const dz=anda(x)*SP;R(XA,HZ,LT,H-HZ,C.m);for(let y=HZ+1;y<H;y++){const z=236/(y-HZ),w=z+dz,m=px(0,z,S),hf=290/z,w2=236/(y+1-HZ)+dz;R(m-hf,y,hf*2,1,C.q);
  // reflexo da lua no asfalto molhado
  const fy=Math.round((2*HZ-y-ly)/sy+162);if(fy>0&&fy<324){const o=Math.round(2*sin(y*.35+x*PI)),l=Math.min(hf,162*sx);v.globalAlpha=.34;v.globalCompositeOperation='screen';v.drawImage(alvo,162-l/sx,fy,l*2/sx,1,Math.round(m-l+o+(lx-TX)*.5),y,Math.round(l*2),1);v.globalAlpha=1;v.globalCompositeOperation='source-over'}
  if(Math.floor(w*2)!=Math.floor(w2*2)){R(XA,y,m-hf-XA,1,C.c);R(m+hf,y,XB-m-hf,1,C.c)}
  for(let k=1;k<30&&k*62/z<560;k++)for(const l of[-1,1]){const X=m+l*(hf+k*62/z);if(X>XA&&X<XB)R(X,y,1,1,C.c)}
  for(const l of[-1,1]){const e=12/z;R(m+l*hf-e/2,y,e,1,C.l);if(((w*1.0)%1)<.55)R(m+l*hf*.0-e*.5,y,e,1,pk?C.u:C.l)}}R(XA,HZ-1,LT,2,C.u)}
function coluna(l,z,k,S,x,p,C,o=0){const x9=px(l*(350+o),z,S);if(x9<XA-90||x9>XB+90)return;const nb=Math.floor(x),f=x%1,am=nop(x)>=0?.5:.32,on=(nb+k)%2==0,env=on?Math.exp(-Math.max(0,f-.1)*3)*Math.min(1,f*10):Math.exp(-(1+f-.1)*3),hh=(250+hz(k,l+2,1)*.28)*(.8+am*env),lg=150,z2=z+SP*.72;
 const xa=px(l*(350+o),z,S),xb=px(l*(350+o),z2,S),ya=py(z),yb=py(z2),ta=ya-hh/z,tb=yb-hh/z2,xo=px(l*(350+o+lg),z,S),lo=z>6?C.t:C.s,ld=z>6?C.m:C.t,e=z<4?2:1;
 const n=Math.max(1,Math.round(Math.abs(xb-xa)));for(let j=0;j<=n;j++){const q=j/n,X=xa+(xb-xa)*q,a=ta+(tb-ta)*q,b=ya+(yb-ya)*q;R(X,a,1,b-a,ld);for(let r=1;r<12;r++){if(hz(k*7+r,Math.floor(q*4),nb>>1)<430&&(q*4%1)>.25&&(q*4%1)<.8)R(X,a+(b-a)*r/12,1,Math.max(1,9/z),r%3?C.g[0]:C.c)}R(X,a-e,1,e,C.c)}
 const x0=Math.min(xa,xo),wd=Math.abs(xo-xa);if(x0<XB&&x0+wd>XA){R(x0,ta,wd,ya-ta,lo);R(x0,ta-e,wd,e,C.c);const cl0=Math.max(4,22/z),rw=Math.max(5,26/z);for(let X=x0+cl0*.5,i=0;X<x0+wd-cl0*.5;X+=cl0,i++)for(let Y=ta+rw*.5,r=0;Y<ya-rw;Y+=rw,r++)if(hz(k*31+r,i,nb>>1)<400)R(X,Y,cl0*.45,rw*.5,(r+i)%3?C.g[1]:C.c)}
 R(xa-(e-1),ta,e,ya-ta,C.c);if(k%3==0&&z<7){const X=(x0+x0+wd)/2;R(X,ta-46/z,Math.max(1,3/z),46/z,C.c);if(on)D(X,ta-46/z,5/z+1,5/z+1,C.u)}
 // letreiro em pe
 if(!o&&k%4==1&&z>1.7&&z<6){const s=['ELFA','CAFE'][(k>>2)&1],u=6.4/z,w0=u*7,X=xa-l*(w0/2+2),Y=ya-235/z;R(X-w0/2-1,Y-1,w0+2,u*34+2,on?C.u:C.c);R(X-w0/2,Y,w0,u*34,C.i);for(let i=0;i<4;i++)letra(s[i],X-u*2.5,Y+u*(1.4+i*8.1),u,u,on||i==nb%4?C.g[0]:C.c,on?C.u:C.c)}}
function poste(l,z,k,S,x,p,C){const X=px(l*312,z,S),Y=py(z),h=205/z,e=Math.max(1,5/z),b=34/z,on=(Math.floor(x)+k)%2==0;R(X-e/2,Y-h,e,h,C.i);R(l>0?X-b:X,Y-h,b,e,C.i);const lx=X-l*b;if(on){v.globalAlpha=.14+.3*p;for(let j=0;j<h;j+=2){const q=(4+j*.34);v.fillStyle=C.g[1];v.fillRect(Math.round(lx-q/2),Math.round(Y-h+j),Math.round(q),1)}v.globalAlpha=1}D(lx,Y-h+e,9/z+1,5/z+1,on?C.u:C.o)}
function rua(x,C,S,p){const q=anda(x),n0=Math.floor(q),f=q-n0;for(let i=8;i>=0;i--){const z=(i+1-f)*SP+.25;if(z<.9)continue;for(const o of[930,740,550,370,185])for(const l of[-1,1]){const k=i+n0+(l>0?50:0)+o;if(hz(k,o,l+5)%4)coluna(l,z+.1,k,S,x,p,C,o)}for(const l of[-1,1]){coluna(l,z,i+n0+(l>0?50:0),S,x,p,C);poste(l,z+.05,i+n0+(l>0?1:0),S,x,p,C)}}}
// lowrider: pula de um lado e do outro na batida
function carro(X,Y,l,x,p,S,pk,C){const u=x%1,vez=Math.floor(x)%2==(l>0?1:0),pu=4*u*(1-u)*(pk?20:11)*(vez||pk?1:.35),tl=(vez?1:-1)*l*(pk?.2:.13)*Math.sin(u*PI),B=(dx,dy,w,h,k)=>{for(let i=0;i<w;i+=2)R(X+dx+i,Y-pu+dy+(dx+i)*tl,2,h,k)};
 D(X,Y,44,5,C.i);for(const a of[-1,1])R(X+a*30-7,Y-17-pu*.35,14,18,C.i);
 if(vez){v.globalAlpha=.16+.34*p;for(const a of[-1,1])for(let j=0;j<46;j+=2){const w=8+j*.8;v.fillStyle=C.g[1];v.fillRect(Math.round(X+a*28-w/2),Math.round(Y-24-pu+j),Math.round(w),1)}v.globalAlpha=1}
 B(-28,-60,56,2,C.o);for(let j=0;j<18;j+=2){const w=26+j*.45;B(-w-2,-58+j,2,2,C.o);B(w,-58+j,2,2,C.o);B(-w,-58+j,w*2,2,j<3?C.c:C.i)}for(let j=0;j<12;j+=2)B(-18+j,-54+j,8,2,C.t);
 B(-44,-41,88,2,C.o);B(-44,-39,88,26,C.c);B(-44,-39,88,3,C.u);B(-44,-16,88,5,C.i);B(-42,-15,84,3,C.u);B(-16,-31,32,12,C.i);for(let i=-14;i<16;i+=4)B(i,-30,2,10,C.o);
 for(const a of[-1,1]){const yy=Y-pu-25+a*28*tl;D(X+a*29,yy,10,8,C.i);D(X+a*29,yy,7,5,vez?C.u:C.g[0])}
 if(vez&&u<.35)for(let i=0;i<4;i++){const a=u*40;R(X+l*(34+i*4+a*.4),Y-4-i*3-a*.3,4,3,C.g[i%3])}}
function holofote(x,p,S){const k=nop(x);if(k<0)return;const n=Math.floor(x),pz=passo(x),d=x-PK[k][0];v.save();v.globalCompositeOperation='screen';for(let i=0;i<8;i++){const l=i%2?1:-1,an=-l*(.16+.2*(i%4)/3)+.3*sin(pz*PI/2+i*1.6);v.fillStyle=LZ[(i+n)%4];v.globalAlpha=(i+n)%2?.12:.2+.3*p;for(let j=0;j<HZ+40;j+=4){const h=5+j*.13;v.fillRect(Math.round(TX+l*(60+i*62)+an*j-h/2),HZ+20-j,Math.round(h),3)}}v.globalAlpha=Math.min(1,.04*p+.45*Math.exp(-d*3));v.fillStyle='#fff0e0';v.fillRect(XA,0,LT,H);v.restore()}
function aro(x,p,S,pk,C){const X=TX+S*3,y=CH+6,f=x%1;for(let i=3;i>0;i--){const r=(i-1+f)/3,a=92*r+p*5;D(X,y,a,a*.24,i%2?C.c:C.o);D(X,y,Math.max(0,a-4),Math.max(0,a*.24-2),C.q)}}
const cor=x=>{if(x<PK[0][0])return tarde(x);const n=nop(x),k=n<0?n:n%3;if(k==0)return P.ouro;if(k==1)return P.rosa;if(k==2)return[P.ouro,P.sangue,P.rosa,P.azul][Math.floor((x-PK[n][0])/4)%4];return x<PK[0][0]?P.verde:x<(PK[1]||PK[0])[0]?P.roxo:P.azul};
const apagado=C=>{const e=window.energia;if(e<.98){v.globalAlpha=.42*(1-e);R(XA,0,LT,H,C.i);v.globalAlpha=1}};
const ai=ax.createImageData(324,324),a32=new Uint32Array(ai.data.buffer);
return{id:"rua-sol-e-lua",cor,fundo(x,t,C,S,p,pk,ac){const f=PK[0][0]/64,z=x/f,zp=passo(x)/f,cx=TX+S*14,cy=262+p*3+(z<40?310*ease((zp-8)/30):z<60?310*(1-ease((zp-40)/18)):0),sx=1+p*.05,sy=1+p*.05;ceuRua(x,C,pk,p,t);raios(x,C,cx,cy,p);
 for(const[r,al]of[[172,.1],[158,.16],[148,.22]]){v.globalAlpha=al+.12*p;D(cx,cy,r+p*12,r+p*12,C.n[1])}v.globalAlpha=1;
 lua(x,C);v.drawImage(alvo,Math.round(cx-162*sx),Math.round(cy-162*sy),Math.round(324*sx),Math.round(324*sy));
 serra(x,C,S,p);asfalto(x,C,S,p,pk,cx,cy,sx,sy);rua(x,C,S,p);apagado(C);if(pk)holofote(x,p,S);if(!window.naPista)aro(x,p,S,pk,C)},
frente(x,t,C,S,p,pk){for(const l of[-1,1])carro(TX+l*222,628,l,x,p,S,pk||window.festa,C)}}})();
