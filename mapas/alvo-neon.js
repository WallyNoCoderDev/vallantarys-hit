MAPA_NOVO=(()=>{
// NEON TARGET: alvo gigante nascendo atras das montanhas, pinheiros em camadas, aurora e chao espelhado. Tudo por codigo, em pontos de 2x2.
const XA=-389,XB=749,LT=1138,HY=470,N=200,RA=96,CY=352;
const P={
verde:{z:['#0b0528','#23105c','#5c1a8c','#e0408c','#ff9a5c'],g:['#fff0a0','#ff9a3c','#ff3d8c'],t:'#4a1480',m:'#2c0c5c',s:'#1a0a44',i:'#080318',q:'#0d0526',u:'#fff6e0',o:'#27e1e8',c:'#ff3d94',L2:'#7df9ff',h:'#ff8ad0',au:['#27e1e8','#9a4dff']},
roxo:{z:['#03081f','#0a1f55','#1c3f9c','#5a5ae0','#7df9ff'],g:['#e0ffff','#4ac8ff','#a05bff'],t:'#14387c',m:'#0c2358',s:'#081a48',i:'#030818',q:'#050f2c',u:'#f0f6ff',o:'#ff4fa3',c:'#4ac8ff',L2:'#ffa0d8',h:'#7df9ff',au:['#ff4fa3','#4ac8ff']},
azul:{z:['#0e0212','#36061f','#7c0e2c','#d8303c','#ffa04c'],g:['#ffe9a0','#ff6a3c','#e0144c'],t:'#6a0c34',m:'#420822',s:'#26061c',i:'#0c020a',q:'#160410',u:'#fff0e0',o:'#ffb04c',c:'#ff3d5e',L2:'#ffd88a',h:'#ff8a6c',au:['#ff3d5e','#ff9a3c']},
ouro:{z:['#2a0648','#6a1078','#c42c8c','#ff6a5c','#ffe07a'],g:['#fffbe0','#ffd34e','#ff7a3c'],t:'#a01c7c',m:'#6c1068',s:'#42105c',i:'#16042a',q:'#260a44',u:'#fff6e0',o:'#ffe98a',c:'#27e1e8',L2:'#fff0a0',h:'#ffd34e',au:['#ffe98a','#ff4f8b']},
rosa:{z:['#1c0660','#4c14a8','#a020c0','#ff3d9c','#ffc0a0'],g:['#ffffff','#7df9ff','#4a8cff'],t:'#8a1888',m:'#5a1078',s:'#300c6c',i:'#100330',q:'#1c0750',u:'#fff0ff',o:'#7df9ff',c:'#ffd34e',L2:'#c0ffff',h:'#ff9ae0',au:['#7df9ff','#ffd34e']},
sangue:{z:['#02203c','#065a7c','#12a0a8','#7ae0b8','#fff0a0'],g:['#fffbe0','#ffd34e','#ff4f8b'],t:'#3a1290',m:'#280a68',s:'#0a3460',i:'#03101f',q:'#062444',u:'#fff6e0',o:'#fff0a0',c:'#ff3d94',L2:'#ffe98a',h:'#7df9ff',au:['#ff3d94','#fff0a0']}};
const cor=x=>{const n=nop(x),k=n<0?n:n%3;if(k==0)return P.ouro;if(k==1)return P.rosa;if(k==2)return[P.ouro,P.sangue,P.rosa,P.azul][Math.floor((x-PK[n][0])/4)%4];return x<PK[0][0]?P.verde:x<(PK[1]||PK[0])[0]?P.roxo:P.azul};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,q)=>a.map((z,i)=>z+(b[i]-z)*q),n32=c=>(0xff000000|c[2]<<16|c[1]<<8|c[0])>>>0,css=c=>'rgb('+c.map(Math.round)+')';
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(z=>(z+.5)/16),hz=(a,b,c)=>{let h=(a*374761393+b*668265263+c*982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)%1000/1000};
const grad=(cs,q,n,d)=>{const e=Math.min(.9999,Math.floor(cl(q,0,.9999)*n+d)/n)*(cs.length-1),i=e|0;return mx(cs[i],cs[i+1]||cs[i],e-i)};
const pinta9=(w,h,f)=>{const[k,c]=mk(w,h),m=c.createImageData(w,h),a=new Uint32Array(m.data.buffer);f(a,w,h);c.putImageData(m,0,0);return k};
// silhueta das montanhas: picos grandes com quebras menores
const serra=(X,k,amp)=>{let y=0;for(const[l,a]of[[150,1],[62,.42],[25,.16],[9,.05]]){const u=X/l+k*7.3,i=Math.floor(u),f=u-i;y+=(hz(i,k,l)*(1-f)+hz(i+1,k,l)*f)*a}return y*amp};
// pinheiro: andares de galhos com ponta serrilhada, luz do alvo de um lado e neon na beirada
function pinheiro(h,lg,sem,C,lado,longe){return pinta9(lg*2+5,h+2,(a,w)=>{const m=lg+2,S0=mx(hx(C.s),hx(C.z[2]),longe),S1=mx(hx(C.i),hx(C.z[2]),longe*.8),LZ=mx(hx(C.c),S0,longe*.55+.12),OU=mx(hx(C.o),S0,longe*.6),W9=new Float32Array(h+2),n=Math.max(4,Math.round(h/15));
  for(let y=0;y<h*.93;y++){const q=y/(h*.93),f=q*n%1,b=Math.floor(q*n);W9[y]=(.1+.9*q)*lg*(.42+.58*f)*(.9+.2*hz(b,sem,1))}
  const tr=Math.max(1,lg*.08|0);for(let y=Math.floor(h*.9);y<h;y++)for(let j=-tr;j<=tr;j++)a[y*w+m+j]=n32(S1);
  const hh=h*.93,cai=.42;for(let y=0;y<h;y++)for(let j=-lg-1;j<=lg+1;j++){const y1=y-Math.abs(j)*cai+lg*cai*.3*(y/h);if(y1<0||y1>=hh)continue;const k9=Math.min(hh-1,y1)|0,l=Math.round(W9[k9]);if(Math.abs(j)>l)continue;const q=y1/hh*n,f=q%1,b=q|0,e=j*lado/(l||1),d=BY[(y&3)*4+((j+400)&3)],r=hz(b*7+(j>>1),sem,3);let c=e*.8+.3-f*.7>d?S0:S1;if(e>.1&&f<.2+d*.25)c=mx(S0,LZ,.55);if(e>.35&&f<.1)c=LZ;if(f>.86&&r<.55)c=S1;if(f>.9&&r>.72&&e>-.2)c=mx(OU,S0,e>.3?0:.5);a[y*w+m+j]=n32(c)}})}
const CACHE=new Map;
function pecas(C){let o=CACHE.get(C);if(o)return o;const zs=C.z.map(hx),W2=569,H2=HY/2;
 const ceu=pinta9(W2,H2,(a,w,h)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=Math.pow(y/h,1.25)+.16*Math.exp(-(((x*2+XA-TX)/260)**2))*(y/h);a[y*w+x]=n32(grad(zs,q,22,BY[(y&3)*4+(x&3)]))}});
 const monte=(k,base,amp,nev,esc)=>pinta9(W2,H2,(a,w,h)=>{const T0=mx(hx(C.s),zs[2],esc),T1=mx(hx(C.i),zs[2],esc*.8),LU=mx(T0,hx(C.c),.5),O=mx(hx(C.o),T0,.15+esc*.5),top=i=>{const X=i*2+XA-TX;return Math.round(h-base-serra(X+900,k,amp)*(.35+.65*Math.min(1,Math.abs(X)/330)))};
  for(let x=0;x<w;x++){const t0=top(x),L9=(x*2+XA<TX?-1:1)*(top(x+2)-top(x-2));for(let y=Math.max(0,t0);y<h;y++){const d=BY[(y&3)*4+(x&3)],f=(y-t0)/nev;let c=(L9>0)==(f<.9+d*.5)?T0:T1;if(y-t0<2)c=O;else if(L9>0&&f<.55*d+.12)c=LU;if((y-h+26)/26>d)c=mx(c,zs[3],.35);a[y*w+x]=n32(c)}}});
 const halo=pinta9(200,200,a=>{const k=n32(hx(C.g[1]))&0xffffff;for(let i=0;i<40000;i++){const y=i/200|0,d=Math.hypot(i%200-99.5,y-99.5)/100,q=Math.floor(Math.max(0,1-d)*9+BY[(y&3)*4+(i%200&3)]*.9)/9;a[i]=(k|Math.round(q*150)<<24)>>>0}});
 const au=C.au.map(c=>{const[k,g]=mk(1,64),q=g.createLinearGradient(0,0,0,64),h=hx(c).join();q.addColorStop(0,`rgba(${h},0)`);q.addColorStop(.75,`rgba(${h},.5)`);q.addColorStop(.95,`rgba(${h},.9)`);q.addColorStop(1,`rgba(${h},0)`);g.fillStyle=q;g.fillRect(0,0,1,64);return k});
 const[fl,fg]=mk(W2,H2);for(const[k,n,h0,h1,longe]of[[1,76,22,26,.5],[2,46,30,46,.22]])for(let i=0;i<n;i++){const X=(i+.5+hz(i,k,3)*.7-.35)/n*W2,ds=Math.min(1,Math.abs(X*2+XA-TX)/420),h=Math.round((h0+h1*hz(i,k,4))*(.5+.75*ds)),t=pinheiro(h,Math.round(h*.27),i*k+2,C,X*2+XA<TX?1:-1,longe);fg.drawImage(t,Math.round(X-t.width/2),H2-h+1)}
 const perto=[0,1,2].map(i=>[1,-1].map(l=>pinheiro(100+i*22,25+i*5,i*5+3,C,l,0)));
 // cores do alvo: claro (aneis) e escuro, com brilho quando a onda da batida passa
 const gs=C.g.map(hx),esc=[hx(C.t),hx(C.m)],lut=[0,1].map(b=>[0,1].map(k=>Array.from({length:N*4},(_,i)=>{const c=grad(k?gs:esc,((i>>2)-N/2+RA)/(RA*1.5),12,(i&3)/4+.1);return n32(b?mx(c,hx(k?C.u:C.c),k?.55:.4):c)})));
 o={ceu,m1:monte(1,30,98,26,.5),m2:monte(4,8,66,20,.16),halo,au,fl,perto,lut,borda:n32(hx(C.u)),tubo:n32(mx(hx(C.g[0]),hx(C.u),.3)),esc:n32(hx(C.i))};CACHE.set(C,o);return o}
for(const k in P)pecas(P[k]);
const[ak,ag]=mk(N,N),am=ag.createImageData(N,N),a9=new Uint32Array(am.data.buffer),DD=new Float32Array(N*N);for(let i=0;i<N*N;i++)DD[i]=Math.hypot(i%N-N/2+.5,(i/N|0)-N/2+.5);
function fazAlvo9(x,C,pk){const o=pecas(C),fr=(x%1)*120,A=pk?6:3.6,ro=passo(x)*5;for(let i=0;i<a9.length;i++){const d0=DD[i];if(d0>RA+2){a9[i]=0;continue}const y=i/N|0,X=i%N;if(y>112&&((y-112-ro)%11+11)%11<(y-112)/9){a9[i]=0;continue}
  if(d0>RA-1){a9[i]=o.borda;continue}if(d0>RA-4){a9[i]=o.esc;continue}
  const z=d0-fr,d=d0+(z<22&&z>-22?A*Math.exp(-z*z/130):0),n=d/11.5|0,f=d-n*11.5,k=1-(n&1),br=z<5&&z>-9?1:0;
  a9[i]=k&&(f<1||f>10.5)?o.tubo:o.lut[br][k][y*4+(BY[(y&3)*4+(X&3)]*4|0)]}ag.putImageData(am,0,0)}
// uma flecha por batida: chega como cometa, crava, treme e solta faisca
const an9=k=>{const q=(k*.618034)%1;return k%2?PI+1-q*1.75:-1+q*1.75},ra=k=>96+((k*.3819)%1)*70;
function seta9(X,Y,a,e,C){const dx=cos(a),dy=sin(a),n=46*e,px=-dy,py=dx,x1=X+dx*n,y1=Y+dy*n;L(X,Y,x1,y1,7,C.i);for(const l of[-1,1])for(let j=0;j<3;j++){const b=n-4-j*6;L(X+dx*b,Y+dy*b,X+dx*(b+8)+px*9*l,Y+dy*(b+8)+py*9*l,6,C.i)}L(X,Y,x1,y1,3,C.u);for(const l of[-1,1])for(let j=0;j<3;j++){const b=n-4-j*6;L(X+dx*b,Y+dy*b,X+dx*(b+7)+px*8*l,Y+dy*(b+7)+py*8*l,3,j==1?C.u:l>0?C.c:C.o)}D(X,Y,3,3,C.o)}
function setas(x,C,cx,cy,e){const n0=Math.floor(x),Q=10;for(let k=Math.max(0,n0-Q);k<=n0+1;k++){const a=an9(k),r=ra(k)*e,X=cx+cos(a)*r,Y=cy+sin(a)*r,d=x-k;
  if(d<0){const q=1+d/.45;if(q<0)continue;const l=(1-q)*420;for(let j=1;j<14;j++){const b=l+46+j*11;v.globalAlpha=(1-j/14)*.7;R(X+cos(a)*b-3,Y+sin(a)*b-3,Math.max(2,7-j*.4),Math.max(2,7-j*.4),j%2?C.o:C.c)}v.globalAlpha=1;seta9(X+cos(a)*l,Y+sin(a)*l,a,1.1,C);continue}
  v.globalAlpha=k==n0-Q?Math.max(0,1-(d-Q)*1.6):1;if(d<.6){const q=d/.6;for(let i=0;i<9;i++){const b=i/9*2*PI+k,l=8+q*58;L(X+cos(b)*l,Y+sin(b)*l,X+cos(b)*(l+12*(1-q)),Y+sin(b)*(l+12*(1-q)),3,i%2?C.u:C.o)}}seta9(X,Y,a+.45*Math.exp(-d*3.4)*sin(d*26),1,C)}v.globalAlpha=1}
function aurora(x,t,C,p,en){const o=pecas(C);v.globalCompositeOperation='screen';for(let k=0;k<2;k++)for(let X=XA;X<XB;X+=6){const f=sin(X*.011+t*.35+k*2.2)+.5*sin(X*.027-t*.5+k),y=150+k*70+f*34,h=(90+50*sin(X*.05+t*.9+k*3)+p*26)*(.6+.4*en);v.globalAlpha=(.3+.16*sin(X*.09+t*1.3))*en;v.drawImage(o.au[k],0,0,1,64,X,Math.round((y-h)/2)*2,6,Math.round(h/2)*2)}v.globalCompositeOperation='source-over';v.globalAlpha=1}
function raios(x,C,p,cx,cy){v.globalCompositeOperation='screen';const o=passo(x)*PI/20;for(let i=0;i<14;i++){const a=o+i*PI/7,l=.085+.03*p;v.globalAlpha=.13+.16*p;v.fillStyle=i&1?C.c:C.g[0];v.beginPath();v.moveTo(cx,cy);v.lineTo(cx+cos(a-l)*900,cy+sin(a-l)*900);v.lineTo(cx+cos(a+l)*900,cy+sin(a+l)*900);v.fill()}v.globalCompositeOperation='source-over';v.globalAlpha=1}
function chao9(x,p,S,pk,C,cx){const q0=hx(C.q),z3=hx(C.z[3]);for(let y=HY;y<H;y+=6){const q=(y-HY)/(H-HY);R(XA,y,LT,6,css(mx(mx(q0,z3,.42),q0,Math.min(1,q*2.1))))}
 // reflexo do alvo, em fatias que ondulam
 const nb=Math.floor(x);for(let y=HY+2;y<H-20;y+=4){const q=(y-HY)/(H-HY),sy=Math.round(N/2+(HY-CY)/2-(y-HY)*.62);if(sy<2)break;const w=2*N*(1+q*.12),o=sin(y*.35+x*PI)*(2+q*9);v.globalAlpha=.5*(1-q)*(.75+.25*p);v.drawImage(ak,0,sy,N,2,Math.round(cx-w/2+o),y,Math.round(w),3)}v.globalAlpha=1;
 const o=((passo(x)%1)+1)%1;for(let i=0;i<14;i++){const d=i+1-o,Y=HY+150/(d+.05);if(Y<H){v.globalAlpha=Math.min(1,.28+1.5/d);R(XA,Y,LT,d<2?3:2,C.c)}}v.globalAlpha=.55;v.fillStyle=C.c;
 for(let y=HY+2;y<H;y+=2){const q=(y-HY)/(H-HY),cu=S*46*(1-q)*(1-q),e=13+q*84,k1=(XB-TX-cu)/e;for(let k=Math.ceil((XA-TX-cu)/e);k<k1;k++)v.fillRect(Math.round(TX+k*e+cu),y,2,2)}v.globalAlpha=1;
 for(let i=0;i<46;i++){const Y=HY+6+hz(i,nb>>1,4)*130,X=XA+hz(i,nb>>1,5)*LT,l=(5+i%4*7)*(1+p*.6);R(X-l/2,Y,l,2,i%3?C.o:C.u)}R(XA,HY-2,LT,3,C.o);R(XA,HY+1,LT,1,C.u)}
// alvo pequeno no cavalete, dos dois lados: leva flechada na batida e balanca
function cavalete(X,Y,l,x,p,pk,C){const n=Math.floor(x),meu=(n&1)==(l>0?1:0),u=x%1,d=meu?u:u+1,b=.16*Math.exp(-d*2.2)*sin(d*13)*l,pu=pk?4*u*(1-u)*9:0,cy=Y-62-pu,cx=X+b*60;D(X,Y+3,40,7,C.i);
 for(const[e,k]of[[9,C.o],[5,C.s]]){L(cx,cy-30,X-30,Y,e,k);L(cx,cy-30,X+30,Y,e,k);L(X-20,Y-22,X+20,Y-22,e-2,k)}
 const r=34*(1+p*.06);D(cx,cy,r+5,r+5,C.i);D(cx,cy,r+3,r+3,C.o);D(cx,cy,r,r,C.i);for(let i=0;i<4;i++)D(cx,cy,(r-3)*(1-i*.25),(r-3)*(1-i*.25),i&1?C.t:C.g[i>>1]);D(cx,cy,3,3,C.u);
 const a=l>0?-.55:PI+.55;seta9(cx-l*7,cy+5,a+b*2,.75,C);if(meu&&u<.5)for(let i=0;i<7;i++){const k=i/7*2*PI,g=12+u*70;R(cx+cos(k)*g-2,cy+sin(k)*g-2,4,4,i%2?C.u:C.c)}}
function capim(x,C,S,p){for(const l of[-1,1])for(let i=0;i<15;i++){const X=TX+l*(572-i*17),h=(78-i*4.2)*(.75+.5*hz(i,l+3,2)),tx=X-l*(8+hz(i,l+3,6)*16)+S*8+3*sin(x*PI/2+i),ty=H-h-p*4;M(X,H+4,X-l*2,H-h*.6,tx,ty,6,C.i);M(X,H+4,X-l*2,H-h*.6,tx,ty,2,i%3?C.s:C.t);if(i%3==0){const r=3+p*2;D(tx,ty,r+3,r+3,C.i);D(tx,ty,r,r,i%2?C.c:C.o);R(tx-1,ty-1,2,2,C.u)}}}
const PERTO=[[-20,0,486],[380,0,486],[-92,1,498],[452,1,498],[-172,0,490],[532,0,490],[-226,2,514],[586,2,514],[-318,1,500],[678,1,500],[-368,2,520],[728,2,520]];
return{id:'alvo-neon',cor,fundo(x,t,C,S,p,pk,ac){const o=pecas(C),en=window.energia,cx=TX+S*10,cy=CY+p*3,e=1+p*.035;v.drawImage(o.ceu,0,0,569,HY/2,XA,0,LT,HY);
 const tq=Math.floor(t*6);for(let i=0;i<120;i++){const X=XA+hz(i,1,8)*LT,Y=hz(i,2,8)*330,l=hz(i,tq>>2,9);if(l<.22)continue;const g=i%9==0;R(X,Y,2,2,g?C.u:i%3?C.h:C.L2);if(g&&l>.7){R(X-4,Y,10,2,C.u);R(X,Y-4,2,10,C.u)}}
 aurora(x,t,C,p,.35+.65*en);if(pk)raios(x,C,p,cx,cy);
 v.globalCompositeOperation='screen';v.globalAlpha=(.55+.4*p)*(.3+.7*en);const g=620*(1+p*.06);v.drawImage(o.halo,Math.round(cx-g/2),Math.round(cy-g/2),Math.round(g),Math.round(g));v.globalCompositeOperation='source-over';v.globalAlpha=1;
 fazAlvo9(x,C,pk);const w=Math.round(N*e)*2;v.drawImage(ak,Math.round(cx-w/2),Math.round(cy-w/2),w,w);setas(x,C,cx,cy,e);
 for(const[m,f]of[[o.m1,4],[o.m2,7],[o.fl,9]])v.drawImage(m,0,0,569,HY/2,XA+Math.round(S*f)-10,0,LT+20,HY);
 chao9(x,p,S,pk,C,cx);
 for(const[X,i,Y]of PERTO){const k=o.perto[i][X<TX?0:1],w9=k.width*2,h9=k.height*2*(1+p*.015),sw=S*.045+.018*sin(x*PI/2+X);D(X,Y,w9*.3,5,C.i);v.save();v.transform(1,0,-sw,1,X,Y);v.drawImage(k,-w9/2,-h9,w9,h9);v.restore()}
 if(en<.98){v.globalAlpha=.42*(1-en);R(XA,0,LT,H,C.i);v.globalAlpha=1}
 for(let i=0;i<40;i++){const[X,Y,f,vv]=FO[i],y=H-30-((Y+t*vv*(pk?1.6:.6))%(H-90)),a=sin(tq*.25+f);if(sin(t*2+f*3)>-.3){R(X+a*12-1,y-1,5,5,C.i);R(X+a*12,y,3,3,i%2?C.L2:C.h)}}
 if(pk){const d=x-PK[nop(x)][0];v.globalAlpha=Math.min(1,.04*p+.45*Math.exp(-d*3));R(XA,0,LT,H,C.u);v.globalAlpha=1}if(!window.naPista)aro(x,p,S,pk,C)},
frente(x,t,C,S,p,pk){for(const l of[-1,1])cavalete(TX+l*236,628,l,x,p,pk||window.festa,C);capim(x,C,S,p)}}})();
