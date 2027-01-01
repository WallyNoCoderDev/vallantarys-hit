MAPA_NOVO=(()=>{
const XA=-389,XB=749,LT=1138;
const P={verde:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#f9e8cd',o:'#dc0f2a',q:'#110e19'},roxo:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#ffb896',o:'#56bbd5',q:'#110e19'},azul:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#f9e8cd',o:'#dc0f2a',q:'#110e19'},ouro:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#f9e8cd',o:'#dc0f2a',q:'#110e19'},rosa:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#ffb896',o:'#56bbd5',q:'#110e19'},sangue:{a:'#0b0a14',b:'#380d1b',h:'#dc0f2a',s:'#160a14',t:'#380d1b',m:'#65091c',L1:'#dc0f2a',L2:'#56bbd5',c:'#f9e8cd',o:'#dc0f2a',q:'#110e19'}};for(const k in P){const C=P[k];C.i='#050210';C.u='#f4f0ff';C.g=[C.L1,C.L2,C.u];C.l=C.c}
{const MAT={verde:0,roxo:-12,azul:-4,ouro:6,rosa:-20,sangue:14};for(const k in P)P[k].hs=MAT[k]}
const bo=(x,f=0)=>{const u=((x+f)%1+1)%1;return Math.min(1,u*11)*Math.exp(-u*3)*cos(u*PI*2.6)};
const mang=(x,q,f,a)=>a*Math.pow(q,1.5)*sin(x*PI+f-q*1.5);
function gigante(x,S,p,pk,ac){const b=bo(x)*(pk?1.5:1),sb=ease(cl((x-6)/24,0,1)),cx=TX+S*16+sin(x*PI/2)*5,cy=420-148*sb,rx=128*(1+.13*b),ry=122*(1-.14*b),inc=S*20;
 M(TX,-10,TX+S*4,cy*.3,cx-inc,cy-ry,7,'#0d0716');M(TX,-10,TX+S*4,cy*.3,cx-inc,cy-ry,3,'#f9e8cd');
 dragao(x,S,p,pk,cx,cy,ac);for(const[r,a]of[[46,.1],[30,.16],[15,.24]]){v.globalAlpha=(a+.14*p)*ac;D(cx,cy,rx+r+p*14,ry+r+p*14,pk?'#ff8a3a':'#dc0f2a')}v.globalAlpha=1;if(DR.v&&sin(DR.v.a)<0){corpo(false,x,ac);cabeca(x,p,pk,S,ac)}else corpo(false,x,ac);
 const A=hxm('#3a0a1c','#ff4a2e',ac),B=hxm('#2c0816','#dc0f2a',ac),K=hxm('#1e0610','#8a0c22',ac),Z=hxm('#5a1428','#ffb04a',ac);
 for(let i=-ry-4;i<=ry+4;i++){const q=i/(ry+4),a=Math.sqrt(Math.max(0,1-q*q))*(rx+4),o=-inc*q*-1;R(cx+o-a,cy+i,a*2,1.5,'#0d0716')}
 for(let i=-ry;i<=ry;i++){const q=i/ry,a=Math.sqrt(Math.max(0,1-q*q))*rx,o=inc*q;R(cx+o-a,cy+i,a*2,1.5,B);R(cx+o-a*.74,cy+i,a*1.48,1.5,A);R(cx+o-a*.36,cy+i,a*.72,1.5,Z)}
 // nervuras de papel: descem e abrem junto com o amasso
 for(let j=-4;j<=4;j++){const q0=sin(j/5*PI/2);for(let X=-1;X<=1;X+=.011){const q=q0*.97+.085*(1-X*X)*(1-Math.abs(q0))-.04,a=Math.sqrt(Math.max(0,1-q*q))*rx;R(cx+inc*q+X*a,cy+q*ry,2.4,2.6,K)}}
 for(let i=-ry*.62;i<ry*.1;i++){const q=i/ry,a=Math.sqrt(1-q*q)*rx;R(cx+inc*q-a*.87,cy+i,4+3*(1-Math.abs(q*3+.8)),1.5,hxm('#4a1020','#ff9a6a',ac))}
 for(const k of[-26,0,26]){const X=cx+inc+k,Y=cy+ry+8,f=sin(x*PI-1+k*.03)*9;for(const[e,c]of[[9,'#0d0716'],[5,hxm('#4a0c1c','#dc0f2a',ac)]])M(X,Y,X+f*.2,Y+14,X+f,Y+30-10*b,e,c);D(X,Y+4,5,4,'#0d0716');D(X,Y+4,3.4,2.6,'#ffc46a')}
 for(const m of[-1,1]){const q=m*.965,X=cx+inc*q,Y=cy+m*ry;R(X-46*(1+.1*b),Y-9,92*(1+.1*b),18,'#0d0716');R(X-42*(1+.1*b),Y-6,84*(1+.1*b),12,'#380d1b');R(X-42*(1+.1*b),Y-(m>0?-3:6),84*(1+.1*b),3,'#f9e8cd');for(let k=-3;k<=3;k++)D(X+k*12*(1+.1*b),Y+m*-1,2.4,2.4,'#ffc46a')}}
function festa(x,S,p,pk,t){const n=Math.floor(x),ac=ease(cl((x-8)/22,0,1))*(.3+.7*window.energia),HZ0=468,k0=np=>pk?np:0,c1=pk?(nop(x)%2?'#3a1050':'#7a0c24'):'#170b28',c2=pk?(nop(x)%2?'#561a68':'#a8122c'):'#22103a';
 // ceu: raios girando no pico, ondas calmas antes
 R(XA,0,LT,HZ0+4,c1);if(pk){const N=10,g1=x*.16;for(let y=0;y<HZ0;y+=4){let i0=-1e4;for(let X=XA;X<XB+5;X+=5){const a=Math.atan2(y-272,X-TX-S*16)+g1+.1*sin(Math.hypot(X-TX,y-272)*.03-x*PI);const on=X<XB&&(Math.floor(a/PI*N)%2+2)%2;if(on&&i0<-9e3)i0=X;else if(!on&&i0>-9e3){R(i0,y,X-i0,4,c2);i0=-1e4}}}}
 else for(let i=0;i<7;i++){const o=(i*78+x*13)%546-60;for(let X=XA;X<XB;X+=3)R(X,o+20*Math.abs(((X/90+20)%2)-1)+5*sin(X*.05+x*PI/2),3,34,c2)}
 for(let i=0;i<70;i++)if((hz(i,n>>1,9)%3)){const a=(i+n)%5==0?3:2;R(hz(i,1,6)*1.138+XA,hz(i,2,6)*.3,a,a,(i+n)%5==0?'#f9e8cd':'#8a4a70')}
 // torres de tras, lanterna, torres da frente
 const T2={i:'#0d0716',p:pk?'#3a0a24':'#22103a',r:pk?'#5c1030':'#3c1648',c:pk?'#ff6a50':'#9d2a58',j:'#ffb04a',m:pk?'#3a0a24':'#22103a'},T1={i:'#0d0716',p:'#2a0c20',r:'#c01030',c:'#f9e8cd',j:'#ffc46a',m:'#7a0c20'};
 vila(x,pk);
 gigante(x,S,p,pk,ac);
 
 corpo(true,x,ac);if(DR.v&&sin(DR.v.a)>=0)cabeca(x,p,pk,S,ac);if(DR.v)foguetes(x);
 // lago com o reflexo mole da lanterna
 R(XA,HZ0,LT,H-HZ0,'#10081c');for(let y=HZ0+2;y<H;y+=3){const q=(y-HZ0)/(H-HZ0),a=(118-60*q)*(1+.1*bo(x)),o=7*sin(y*.13+x*PI)+S*16;v.globalAlpha=(.5-.25*q)*(.25+.75*ac);R(TX+o-a,y,a*2,2,(y/3|0)%2?'#dc0f2a':'#ff6a3a');v.globalAlpha=1;for(const l of[-3.7,-2.9,-2.1,-1,1,2,2.8,3.8])if(((y/3|0)+Math.round(l*l))%3==n%3)R(TX+l*(134+10*sin(y*.2+x*PI))-20,y,40,1.5,'#9d2a58')}
 // o dragao fura a agua: espuma, aneis e gotas onde o corpo cruza o lago
 if(DR.v&&x<74){let an0=-99;for(let i=1;i<DR.length;i++){const a=DR[i-1],b=DR[i];if((a[1]-HZ0-6)*(b[1]-HZ0-6)>0||Math.abs(a[0]-an0)<26)continue;an0=a[0];const r=a[2]+7,u=x%1;for(let k=0;k<3;k++){const q=(u+k/3)%1;v.globalAlpha=1-q;elip(a[0],HZ0+8,r+q*34,3+q*7,k%2?'#56bbd5':'#f9e8cd',2,54)}v.globalAlpha=1;for(let k=-3;k<=3;k++){const h=5+4*Math.abs(sin(x*PI*2+k*1.3));D(a[0]+k*r*.34,HZ0+7-h*.4,5,h*.7+1.5,'#0d0716');D(a[0]+k*r*.34,HZ0+7-h*.4,3.6,h*.7,k%2?'#9fe6ee':'#f9e8cd')}for(let k=0;k<12;k++){const q=(u+hz(k,2,3)/1000)%1,e=(hz(k,4,7)-500)/500;R(a[0]+e*(r+46*q),HZ0+4-(38+hz(k,2,9)*.05)*4*q*(1-q),q<.5?4:3,q<.5?4:3,k%3?'#56bbd5':'#f9e8cd')}}}
 // ponte: tabuas correndo, curva junto com o quadril, mourao pulando um de cada vez
 const cv=q=>S*58*Math.pow(1-q,2)+sin(x*PI/4)*10*Math.pow(1-q,2),an=x*.5;for(let y=HZ0+6;y<H;y++){const q=(y-HZ0)/(H-HZ0),z=1/(q+.16),hw=20+268*q,m=TX+cv(q),u=z*1.5+an,f=u-Math.floor(u);R(m-hw-3,y,hw*2+6,1,'#0d0716');R(m-hw,y,hw*2,1,f<.1?'#16081a':Math.floor(u)%2?'#4a1226':'#380d20');R(m-hw,y,3+6*q,1,'#dc0f2a');R(m+hw-3-6*q,y,3+6*q,1,'#dc0f2a')}
 const pos=[];for(let i=Math.ceil(an);i<an+10;i++){const z=(i+.0-an)/1.5+.86;pos.push([i,1/z-.16])}let ant={};for(const[i,q]of pos.reverse()){if(q<.03||q>1.1)continue;for(const l of[-1,1]){const Y=HZ0+q*(H-HZ0),X=TX+cv(q)+l*(22+268*q),vz=(i+n+(l>0?1:0))%2==0,b=vz?bo(x):0,h=(14+62*q)*(1-.3*b),e=(3+11*q)*(1+.3*b);if(ant[l]){const[a0,b0,e0]=ant[l],my=(Y-h*.8+b0)/2+5*q+6*q*sin(x*PI+i);M(a0,b0,(a0+X)/2,my,X,Y-h*.8,e*.5+3,'#0d0716');M(a0,b0,(a0+X)/2,my,X,Y-h*.8,e*.5,'#dc0f2a')}R(X-e/2-2,Y-h-2,e+4,h+4,'#0d0716');R(X-e/2,Y-h,e,h,'#dc0f2a');D(X,Y-h,e*.8+2,e*.6+2,'#0d0716');D(X,Y-h,e*.8,e*.6,vz?'#ffc46a':'#f9e8cd');ant[l]=[X,Y-h*.8,e]}}
 carpas(x);
}

const ND=170,DR=[];
const CD=[['#1f7f96','#56bbd5','#15506a','#12485c'],['#c83a86','#ff8ac0','#7a2058','#7a1850'],['#1f9a62','#6ae6a0','#125a3c','#0f5a38'],['#6a3ac0','#a884ff','#3c2070','#3a1c78'],['#c0aecb','#fff6e6','#75648a','#8a7898']];
const corD=(x,s)=>CD[((Math.floor((x-s*1.5)/2)-32)%5+5)%5];
const SALTO=[[11,1],[21,-1],[35,1],[45,-1],[56,1],[77,-1],[85,1],[100,-1],[116,1],[124,-1],[133,1],[147,-1]];
function respingo(X,Y,q){if(q<0||q>=1)return;v.globalAlpha=1-q;for(const k of[0,.3])if(q>k)elip(X,Y,5+(q-k)*34,2+(q-k)*8,k?'#56bbd5':'#f9e8cd',2,44);v.globalAlpha=1;for(let k=0;k<9;k++){const e=(k-4)/4,a=q*1.15;if(a<1)R(X+e*26*a,Y-(30-16*Math.abs(e))*4*a*(1-a),a<.5?4:3,a<.5?4:3,k%2?'#9fe6ee':'#f9e8cd')}}
const KP=[[0,.2],[.04,.44],[.1,.66],[.18,.86],[.3,1],[.44,.97],[.58,.8],[.72,.56],[.86,.36],[1,.3]];
const kperf=s=>{for(let i=1;i<KP.length;i++)if(s<=KP[i][0]){const a=KP[i-1],b=KP[i];return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])}return .3};
function carpas(x){for(const[b0,l]of SALTO){const q=(x-b0)/3;if(q<0||q>1.4)continue;const A=136,al=128,Yb=492;respingo(TX-l*A,Yb,(x-b0)/.9);respingo(TX+l*A,Yb,(x-b0-3)/.95);if(q>1.25)continue;
 const LB=74,N=24,P1=z=>[TX-l*A+l*2*A*z,Yb-al*4*z*(1-z)],ep=[];let z=q+.05;
 // espinha: anda pelo arco com comprimento fixo; o rabo abana atrasado
 for(let i=0;i<=N+8;i++){const dx=l*2*A,dy=-al*4*(1-2*z),m=Math.hypot(dx,dy),s=i/N,ab=sin(x*PI*2-s*3.6)*6*s*s,nx=l*dy/m,ny=-l*dx/m,[a,c]=P1(z);ep.push([a+nx*ab,c+ny*ab]);z-=LB/N/m}
 const P=(s,n)=>{const f=Math.max(0,Math.min(N+7.99,s*N)),i=Math.floor(f),u=f-i,a=ep[i],b=ep[i+1],X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u,i1=Math.max(0,i-1),i2=Math.min(N+8,i+2),tx=ep[i1][0]-ep[i2][0],ty=ep[i1][1]-ep[i2][1],m=Math.hypot(tx,ty)||1;return[X+l*ty/m*n,Y-l*tx/m*n]};
 const px=(X,Y,w,h,c)=>{if(Y+h<=Yb)R(Math.round(X),Math.round(Y),w,h,c)};
 const ln=(a,b,c,w)=>{const n=Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])))||1;for(let i=0;i<=n;i++)px(a[0]+(b[0]-a[0])*i/n-(w-1)/2,a[1]+(b[1]-a[1])*i/n-(w-1)/2,w,w,c)};
 const enche=(p,c)=>{let y0=1e9,y1=-1e9;for(const a of p){y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1])}for(let y=Math.round(y0);y<=Math.min(Yb-1,y1);y++){const k=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]<=y+.5)!=(b[1]<=y+.5))k.push(a[0]+(b[0]-a[0])*(y+.5-a[1])/(b[1]-a[1]))}k.sort((a,b)=>a-b);for(let i=0;i+1<k.length;i+=2){const a=Math.round(k[i]),b=Math.round(k[i+1]);if(b>a)px(a,y,b-a,1,c)}}};
 const forma=(p,c)=>{for(let i=0;i<p.length;i++)ln(p[i],p[(i+1)%p.length],'#0d0716',4);enche(p,c)};
 const BR='#fff6e6',SB='#f0c4b4',VM='#f03a24',VE='#b81c26',VC='#ff7a52',on=sin(x*PI*2);
 const barb=(raiz,pontas,c,c2)=>{forma([raiz[0],...pontas,raiz[1]],c);for(let i=0;i<pontas.length;i++){const u=pontas.length>1?i/(pontas.length-1):0,a=[raiz[0][0]+(raiz[1][0]-raiz[0][0])*u,raiz[0][1]+(raiz[1][1]-raiz[0][1])*u];ln(a,[a[0]+(pontas[i][0]-a[0])*.86,a[1]+(pontas[i][1]-a[1])*.86],c2,1)}};
 // cauda de veu: dois lobos compridos com raios
 const r=on*3;
 barb([P(.97,4),P(1,-.5)],[P(1.1,11+r),P(1.24,18+r),P(1.31,16+r),P(1.25,10+r),P(1.17,4+r*.5)],BR,SB);
 barb([P(1,.5),P(.97,-4)],[P(1.17,-3+r*.5),P(1.25,-9+r),P(1.31,-15+r),P(1.22,-17+r),P(1.1,-10+r)],BR,SB);
 ln(P(1.01,3),P(1.15,10+r),VC,2);ln(P(1.01,-3),P(1.15,-9+r),VC,2);
 // dorsal, ventral e anal
 barb([P(.3,11),P(.66,6)],[P(.34,20),P(.41,22+on),P(.5,18+on),P(.59,14+on),P(.7,11+on)],BR,SB);
 barb([P(.48,-10),P(.58,-8)],[P(.56,-18-on),P(.64,-19-on),P(.66,-13-on)],BR,SB);
 barb([P(.74,-5),P(.83,-4)],[P(.83,-13-on),P(.9,-13-on),P(.89,-7-on)],BR,SB);
 // corpo
 const HB=12.5,HV=11.5,cima=[],baixo=[];for(let i=0;i<=20;i++){const s=i/20;cima.push(P(s,HB*kperf(s)));baixo.unshift(P(s,-HV*kperf(s)))}
 forma([...cima,...baixo],BR);
 const faixa=(s0,s1,n0,n1,c)=>{const a=[],b=[];for(let i=0;i<=9;i++){const u=i/9,s=s0+(s1-s0)*u;a.push(P(s,n0(u)*(n0(u)>0?HB:HV)*kperf(s)));b.unshift(P(s,n1(u)*(n1(u)>0?HB:HV)*kperf(s)))}enche([...a,...b],c)};
 faixa(.1,1,()=>-.52,()=>-1,SB);
 // manchas vermelhas nas costas, com borda ondulada
 const on2=(f,a)=>u=>1-a*Math.pow(sin(PI*u),.55)*(1+.16*sin(u*f));
 for(const[a,b,f,h]of[[.05,.22,9,.95],[.31,.58,13,1.3],[.68,.9,10,1.25]]){faixa(a,b,()=>1,on2(f,h),VM);faixa(a+.02,b-.02,()=>.97,u=>.97-.26*sin(PI*u),VC)}
 // escamas em fileiras
 for(let k=0;k<4;k++)for(let s=.3+(k%2)*.035;s<.92;s+=.07){const n=(.6-k*.36)*(k<2?HB:HV)*kperf(s),[a,c]=P(s,n),verm=(s>.33&&s<.56&&k<2)||(s>.7&&s<.88&&k<2);const c1=verm?VE:SB;px(a,c-1,1,1,c1);px(a-l,c,1,2,c1);px(a,c+2,1,1,c1)}
 // guelra, boca, bigodinhos e olho
 for(let k=0;k<7;k++){const u=k/6*2-1;const[a,c]=P(.235-.035*u*u,-u*8);px(a,c,2,2,'#c98a88')}
 ln(P(.005,-2),P(.06,-3.4),'#0d0716',1);
 ln(P(.03,-4),P(.06,-10-on),'#0d0716',2);ln(P(.07,-6),P(.12,-12-on),'#0d0716',2);
 const[ex,ey]=P(.115,2.4);if(ey+4<Yb){D(ex,ey,3.6,3.6,'#0d0716');D(ex,ey,2.5,2.5,'#ffc46a');D(ex,ey,1.6,1.6,'#0d0716');px(ex-1,ey-2,1,1,'#ffffff')}
 // peitoral por cima, batendo feito asinha
 barb([P(.25,-3),P(.31,-7)],[P(.34,-5-on*3),P(.47,-13-on*4),P(.49,-18-on*4),P(.42,-19-on*3),P(.34,-15-on*2)],BR,SB);
 // gotinhas que ficam pra tras
 for(let k=0;k<7;k++){const g1=q-.2-k*.035;if(g1>0&&q<1){const[a,c]=P1(g1);px(a+(hz(k,5,2)-500)*.016,c+8+k*4,k<3?3:2,k<3?3:2,k%2?'#9fe6ee':'#56bbd5')}}}}
function corpo(fr,x,ac){const q=(c,d)=>hxm(d||'#101a30',c,.3+.7*ac),pt=DR.filter(a=>a[3]==fr);
 for(const a of pt){if(a[4]>.03&&Math.round(a[4]*ND)%5==0)D(a[0],a[1]-a[2]-3,5,6,'#0d0716')}for(const a of pt)D(a[0],a[1],a[2]+2.6,a[2]+2.6,'#0d0716');
 for(const a of pt)if(a[4]>.03&&Math.round(a[4]*ND)%5==0){const o=3*sin(a[4]*30-x*PI);M(a[0]-3,a[1]-a[2]+1,a[0]+o*.3,a[1]-a[2]-4,a[0]+3+o,a[1]-a[2]-8,3,q('#ffb04a'))}
 for(const a of pt)D(a[0],a[1],a[2],a[2],q(corD(x,a[4])[fr?0:2]));for(const a of pt){D(a[0],a[1]+a[2]*.5,a[2]*.72,a[2]*.5,q(fr?'#f9e8cd':'#b89a8a'))}for(const a of pt)D(a[0],a[1]-a[2]*.42,a[2]*.8,a[2]*.42,q(corD(x,a[4])[fr?1:0]));
 for(const a of pt){const i=Math.round(a[4]*ND);if(i%4==0&&a[2]>5){R(a[0],a[1]+a[2]*.18,1.4,a[2]*.78,q('#9a5a50'));for(const k of[-.55,-.1])R(a[0]+(k<-.3?2:0),a[1]+a[2]*k,2.4,3,q(corD(x,a[4])[3]))}}
 // patinhas que pedalam
 if(fr)for(const m of[.43,.6]){const a=DR[Math.round(m*ND)];if(!a)continue;const k=sin(x*PI+m*9)*7;for(const[e,c]of[[10,'#0d0716'],[6,q(corD(x,m)[0])]])M(a[0],a[1]+a[2]*.5,a[0]-8+k,a[1]+a[2]+8,a[0]+k*1.3,a[1]+a[2]+15,e,c);for(const j of[-5,0,5]){R(a[0]+k*1.3+j-2,a[1]+a[2]+15,5,7,'#0d0716');R(a[0]+k*1.3+j-.8,a[1]+a[2]+15,2.6,5.5,q('#f9e8cd'))}}
 // pompom do rabo
 if(DR[ND]&&DR[ND][3]==fr){const a=DR[ND];for(const[e,c]of[[9,'#0d0716'],[5,q('#ffb04a')]])for(const k of[-1,0,1])M(a[0],a[1],a[0]+10,a[1]+k*9,a[0]+20+4*sin(x*PI+k),a[1]+k*13+5*sin(x*PI*2+k),e,c)}}
function bicho(X,Y,l,x,p,S,pk){const u=x%1,n=Math.floor(x),vez=pk||n%2==(l>0?1:0),h=4*u*(1-u),pu=h*(vez?(pk?34:20):4),b=vez?bo(x):.25*bo(x),I='#0d0716',ve=k=>sin(x*PI-k+(l>0?1:0));
 // tambor deitado: amassa quando ela cai
 const th=25*(1-.26*b),tw=36*(1+.1*b),ty=Y-th;v.globalAlpha=.5;D(X,Y+3,44,6,I);v.globalAlpha=1;for(let i=-2;i<=th+2;i++){const q=cl(i/th,0,1),a=tw+5*sin(q*PI);R(X-a-2,ty+i,a*2+4,1.5,I)}for(let i=0;i<th;i++){const q=i/th,a=tw+5*sin(q*PI);R(X-a,ty+i,a*2,1.5,'#a8122c');R(X-a*.72,ty+i,a*1.1,1.5,'#dc0f2a')}for(let k=-3;k<=3;k++){D(X+k*11.5*(1+.1*b),ty+7,2,2,'#ffc46a');D(X+k*11.5*(1+.1*b),Y-4,2,2,'#ffc46a')}D(X,ty,tw+2,9,I);D(X,ty,tw,7,'#f9e8cd');D(X,ty+1,tw*.6,3.4,vez&&u<.4?'#ffb04a':'#e0bfa0');if(vez&&u<.5)elip(X,ty,tw+u*34,7+u*16,'#ffc46a',2,40);
 const sq=vez?(u<.14||u>.9?.8:1+.14*h):1-.1*Math.max(0,bo(x)),Y1=ty+1-pu,rx=17/Math.sqrt(sq),ry=15*sq,yc=Y1-ry-2,hy=yc-ry*.7-13*sq,hx=X+ve(0)*4*(vez?1:.6)-l*2;
 // rabo de mangueira
 const pa=[];for(let i=0;i<=16;i++){const q=i/16;pa.push([X+l*(12+22*q)+ve(q*2.4)*13*q,yc+7-44*Math.pow(q,1.35)+pu*.25*q,(4+10*sin(PI*Math.pow(q,.8)*.94))])}for(const[a,c,r]of pa)D(a,c,r+2.4,r+2.4,I);pa.forEach(([a,c,r],i)=>D(a,c,r,r,i>10?'#fff6e6':'#ff8a3a'));pa.forEach(([a,c,r],i)=>{if(i<10)D(a-l*r*.35,c,r*.45,r*.6,'#ffb04a')});
 // pernas, corpo com colete de festival, bracos pra cima
 for(const a of[-1,1]){const px0=X+a*8+(vez&&h>.3?a*5*h:0);D(px0,Y1-3,7.4,5.4,I);D(px0,Y1-3,5.4,3.6,'#5a2418')}
 const bra=(a,o,c)=>M(X+a*rx*.7,yc-4,X+a*(rx+9),yc-2-(vez?h*9:0),X+a*(rx+8+ve(a)*3),yc-9-(vez?19*h:2+4*p),o,c);for(const a of[-1,1]){bra(a,9,I);bra(a,5,'#ff8a3a');const e=X+a*(rx+8+ve(a)*3),f=yc-9-(vez?19*h:2+4*p);D(e,f,5,5,I);D(e,f,3.4,3.4,'#5a2418')}
 D(X,yc,rx+2.4,ry+2.4,I);D(X,yc,rx,ry,'#1f6285');D(X,yc-1,rx*.42,ry*.9,'#fff6e6');R(X-rx,yc+ry*.25,rx*2,5,'#dc0f2a');R(X-3,yc+ry*.25-1,6,7,'#f9e8cd');for(const a of[-1,1])R(X+a*rx*.66-2,yc-ry*.55,4,4,'#56bbd5');
 // cabeca: orelhas em ponta que atrasam, mascara branca, olhinho fechado
 const kx=1+.1*(1-sq),W1=23*kx,H1=17*sq;for(const a of[-1,1])for(const[o,c,z]of[[2.6,I,1],[0,'#ff8a3a',1],[0,'#65091c',.55]])for(let i=0;i<22;i++){const q=i/22,lg=(9*(1-q)+.4)*z+o;if(z<1&&q>.72)continue;R(hx+a*(14+3*q)+ve(1)*6*q*q-lg,hy-8-i*sq+(z<1?-1:0),lg*2,1.8,c)}
 D(hx,hy,W1+2.6,H1+2.6,I);D(hx,hy,W1,H1,'#ff8a3a');for(const a of[-1,1])D(hx+a*12,hy+6,11,8.5,'#fff6e6');D(hx,hy+8,9,7.5,'#fff6e6');
 R(hx-W1+1,hy-11*sq,W1*2-2,4.6,'#fff6e6');D(hx,hy-9*sq,3.6,3.6,'#dc0f2a');for(const d of[0,5])M(hx+l*W1*.92,hy-8,hx+l*(W1+8),hy-9+d,hx+l*(W1+13)+ve(1)*3,hy-4+d*1.6+ve(2)*4,3,'#fff6e6');
 const fe=n%8==5||pk&&vez&&h>.45;for(const a of[-1,1]){const e=hx+a*10;if(fe){M(e-5,hy+2,e,hy-4,e+5,hy+2,2.4,I)}else{D(e,hy,3.8,5,I);R(e-2,hy-3,2,2.4,'#fff6e6')}D(e+a*6,hy+7,3.4,2,'#ff9a8a');R(hx+a*17-3,hy+1,6,1.6,'#dc0f2a');R(hx+a*17-3,hy+4,5,1.6,'#dc0f2a')}
 D(hx,hy+5,2.8,2,I);if(pk&&vez||fe){D(hx,hy+10.5,4,3.4,I);D(hx,hy+11.6,2.6,1.8,'#dc0f2a')}else{M(hx-5,hy+9,hx-2.5,hy+12,hx,hy+8.6,1.6,I);M(hx,hy+8.6,hx+2.5,hy+12,hx+5,hy+9,1.6,I)}}
const VOO=[[64,72,80],[80,86,90],[96,104,112],[112,120,128],[128,136,144],[144,156,156]];
const lugar=l=>l<0?PI-.38:.25;
function voo(x){if(x<64||x>=157)return null;let a=PI,lado=-1,fogo=0;for(const[i,f,g0]of VOO){if(x<i)break;const q=cl((x-i)/(f-i),0,1),e=q*q*(3-2*q)*.55+q*.45;const d0=lugar(lado),d1=lugar(-lado)-(lado<0?2:4)*PI;a=d0+(d1-d0)*e;if(q>=1){lado=-lado;fogo=x<g0?1:0;a=lugar(lado)}else fogo=0;if(x<f)break}
 return{a,fogo,y:330*Math.pow(1-cl((x-64)/8,0,1),1.5)-470*Math.pow(cl((x-146)/10,0,1),1.6)}}
function dragao(x,S,p,pk,cx,cy,ac){DR.length=0;const V=voo(x);DR.v=V;if(!V)return;let er=0;for(const[i,f,g0]of VOO)if(x>=f-1&&x<g0+.5&&f<g0)er=Math.max(er,ease(cl(x-f+1,0,1))*(1-ease(cl((x-g0)*2,0,1))));DR.er=er;
 for(let i=0;i<=ND;i++){const s=i/ND,th=V.a+s*PI*2.7,on=sin(s*21-x*PI),pul=Math.exp(-(((s*3.2-x%1*1.25)%1+1)%1)*7),pe=Math.pow(cl(1-s/.16,0,1),1.5),r=(s<.06?11+s*60:s<.5?14.6:14.6*(1-Math.pow((s-.5)/.5,1.5))+2.2)*(1+.28*pul);DR.push([cx+cos(th)*(148+5*on-(cos(V.a)<0?12:32)*pe*er),cy+sin(th)*30-44+138*s+on*9*(.3+s)+V.y-pe*er*34,r,sin(th)>.02,s,th])}}
const FG=[['#ffc46a','#fff6e6','#ff6a3a'],['#56bbd5','#fff6e6','#9fe6ee'],['#ff8ab4','#fff6e6','#dc0f2a'],['#ffb04a','#fff6e6','#56bbd5']];
function estouro(X,Y,q,cs,sd,g0){if(q<=0||q>=1)return;const ab=1-Math.pow(1-q,2.6),ca=26*q*q;if(q<.16){v.globalAlpha=.5*(1-q/.16);D(X,Y,26,26,cs[0]);v.globalAlpha=1;D(X,Y,9*(1-q*4),9*(1-q*4),'#fff6e6')}
 for(let a=0;a<2;a++){const N=a?9:16,rr=(a?27:50)*g0;for(let i=0;i<N;i++){const w1=i/N*2*PI+a*.3+sd,r=rr*ab*(.88+hz(i,sd*7|0,a)*.00024);for(let k=0;k<4;k++){const z=r*(1-k*.13*(1-q*.5)),X1=X+cos(w1)*z,Y1=Y+sin(w1)*z+ca;if(q>.62&&(i+k+Math.floor(q*26))%3==0)continue;const e=Math.max(1,(k?2.4:3.8)*(1-q*.62));R(X1-e/2,Y1-e/2,e,e,k==0?cs[1]:k<3?cs[a?2:0]:cs[2])}}}}
function fogueira(X,Y,x,ac,d){const u=x%1,n=Math.floor(x),f0=.45+.55*Math.exp(-u*2);
 // chafariz de faisca saindo da boca
 v.globalAlpha=.22*f0;D(X,Y-10,24,30,'#ffb04a');v.globalAlpha=1;
 for(let i=0;i<64;i++){const q=(x*1.25+hz(i,3,5)/1000)%1,e=(hz(i,6,2)-500)/500,al=(105+hz(i,8,4)*.085)*(.65+.35*f0),P1=z=>[X+e*46*z,Y-al*(1.9*z-1.15*z*z)];const[a,b]=P1(q),[a2,b2]=P1(Math.max(0,q-.07)),[a3,b3]=P1(Math.max(0,q-.13));if(q>.72&&(i+Math.floor(x*12))%2)continue;const c=q<.25?'#fff6e6':i%5==0?'#56bbd5':i%2?'#ffc46a':'#ff6a3a',g1=q<.6?3:2;R(a3,b3,1,1,c);R(a2,b2,2,2,c);R(a,b,g1,g1,q<.45?'#fff6e6':c);if(i%9==0&&q>.35){R(a-3,b+1,9,1,c);R(a+1,b-3,1,9,c)}}
 for(const[r,c]of[[8,'#ff6a3a'],[5.5,'#ffc46a'],[3,'#fff6e6']])D(X,Y-3,r*(.7+.3*f0),r*1.25*(.7+.3*f0),c);
 // um foguete por batida: sobe riscando e estoura no alto, na batida seguinte
 const alvo1=m=>[X-d*(6+hz(m,1,3)*.03),58+hz(m,2,3)*.055];const[Ax,Ay]=alvo1(n+1),z=1-Math.pow(1-u,2);for(let k=0;k<9;k++){const q=Math.max(0,z-k*.035),e=k<2?4:k<5?3:2;R(X+(Ax-X)*q+(k>2?2*sin(k*2+x*20):0)-e/2,Y+(Ay-Y)*q,e,e+1,k<2?'#fff6e6':k<5?'#ffc46a':'#ff6a3a')}}
function foguetes(x){const n=Math.floor(x);for(let m=n;m>n-2;m--){let c=null,l=-1;for(const[i,f,g0]of VOO){l=-l;if(m>f&&m<=g0)c=l}if(c===null)continue;const X=c>0?318:67,sx=X-c*(6+hz(m,1,3)*.03),sy=58+hz(m,2,3)*.055;estouro(sx,sy,(x-m)/1.7,FG[m%4],m*.7,1);if(m%2==0)estouro(sx-c*14,sy+44,(x-m-.3)/1.2,FG[(m+1)%4],m,.55)}}
function cabeca(x,p,pk,S,ac){const V=DR.v,a=DR[0];if(!V||!a)return;const er=DR.er,b=bo(x),si=sin(V.a),la=Math.abs(si)>.05?Math.sign(si):(cos(V.a)>0?1:-1),esc=Math.max(.45,Math.min(1,Math.max(Math.abs(si)*2.4,er)));const X0=a[0],Y0=a[1]-4+b*4;
 const an=er*1.22,ca=cos(an),sa=sin(an);if(V.fogo&&er>.9){const bx=-38,by=9;fogueira(X0-la*(bx*ca-by*sa),Y0+bx*sa+by*ca,x,ac,la)}
 v.save();v.translate(Math.round(X0),Math.round(Y0));v.scale(-la*esc,1);v.rotate(an);crista(x,p,V.fogo,b);v.restore()}
function crista(x,p,fogo,b){const CB=corD(x,0),X=0,Y=0,ab=fogo?12+4*Math.exp(-x%1*2):Math.max(0,sin((x%1)*PI))*5,ve=k=>sin(x*PI-k)*5,pis=Math.floor(x)%6==4&&x%1<.35&&!fogo,q=c=>c;
 for(const[o,f]of[[3,()=>'#0d0716'],[0,q]]){for(let k=0;k<6;k++)M(X+12,Y-12+k*6,X+24,Y-20+k*9,X+36+ve(k*.7),Y-24+k*12+ve(k),7+o*1.6-k*.4,f(k%2?'#dc0f2a':'#ff6a3a'));
  for(const d of[0,9]){M(X+4+d,Y-12,X+10+d,Y-28,X+25+d+ve(1)*.5,Y-38-b*4,4+o*1.6,f(d?'#c89a78':'#f9e8cd'));M(X+11+d,Y-25,X+8+d,Y-33,X+12+d+ve(1)*.4,Y-40,3+o*1.5,f(d?'#c89a78':'#f9e8cd'))}
  D(X-15,Y+12+ab,16+o,5+o,f(CB[0]));M(X-20,Y+16+ab,X-22,Y+24+ab,X-15+ve(2),Y+30+ab,5+o*1.4,f('#ffb04a'));D(X-12,Y+9+ab*.5,14+o*.4,3+ab*.55+o*.4,f('#65091c'));D(X,Y,19+o,16+o,f(CB[0]));D(X-20,Y+3,17+o,8.5+o,f(CB[0]));D(X-32,Y-1,6+o,7+o,f(CB[1]));D(X+14,Y+4,8+o,10+o,f(CB[0]));M(X+9,Y-7,X+20,Y-14,X+27,Y-9+ve(2),6+o*1.6,f(CB[1]))}
 D(X-2,Y-8,14,6,CB[1]);D(X-19,Y-1,13,4,CB[1]);D(X+11,Y+8,6,5,'#ff8a7a');R(X-35,Y-1,3,3,'#0d0716');for(let j=0;j<5;j++){const d=X-31+j*6;R(d,Y+9,3,j==1?6:3.4,'#fff6e6');if(ab>5)R(d+2,Y+9+ab-1,2.4,3,'#fff6e6')}
 if(pis)R(X-10,Y-4,10,2.4,'#0d0716');else{D(X-5,Y-4,6.4,6.4,'#0d0716');D(X-5,Y-4,5,5,'#fff6e6');D(X-6.5,Y-3.5,2.4,3.6,'#0d0716');R(X-7,Y-6,1.6,1.6,'#fff6e6')}M(X-13,Y-10-b*2,X-5,Y-15-b*2,X+4,Y-9-b*2,4,'#0d0716');M(X-12,Y-11-b*2,X-5,Y-15.5-b*2,X+3,Y-10.5-b*2,2,'#ffb04a');
 for(const d of[0,6])for(const[e,c]of[[4,'#0d0716'],[2,'#ffc46a']])M(X-31+d,Y+3,X-44-d+ve(1),Y+16+d*2,X-30-d+ve(2)*2.4,Y+40+d*2+ve(3),e,c)}
const VILA=(()=>{const mk=()=>{const k=document.createElement('canvas');k.width=LT;k.height=640;k.getContext("2d").translate(-XA,0);return k},A=mk(),L1=mk(),L2=mk(),g=A.getContext('2d'),gl=[L1.getContext('2d'),L2.getContext('2d')],K=(x,y,w,h,c,q=g)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},I='#0d0716';let nj=0;
 const F={p:'#2c0f22',p2:'#3d1630',co:'#8a1028',cl:'#d8203a',r1:'#a80e28',r2:'#d41c34',r3:'#ff5a44',r4:'#6c0a1e',o:'#ffc46a',cr:'#f9e8cd',j:'#c8642a',j2:'#ffcf7a'},T={p:'#1f0f30',p2:'#2b1740',co:'#4a1c50',cl:'#6c2c68',r1:'#3c1648',r2:'#54205c',r3:'#84387a',r4:'#28103a',o:'#c86a6a',cr:'#b88aa0',j:'#8a3c3a',j2:'#ffb04a'};
 const janela=(x,y,w,h,C)=>{K(x-1,y-1,w+2,h+2,I);K(x,y,w,h,C.j);const q=gl[nj++%2];K(x,y,w,h,C.j2,q);for(const k of[g,q]){for(let i=4;i<w;i+=5)K(x+i,y,1,h,'#4a1420',k);for(let j=4;j<h;j+=5)K(x,y+j,w,1,'#4a1420',k)}},
 lant=(x,y,C,r=4)=>{K(x,y-3,1,4,I);const q=gl[nj++%2];for(const[k,a,b]of[[g,'#a80e28','#dc0f2a'],[q,'#ff6a3a','#ffcf7a']]){for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r+1-j*j));K(x-w-1,y+r+j,w*2+3,1,k==g?I:a,k)}for(let j=-r+1;j<r;j++){const w=Math.round(Math.sqrt(r*r-j*j))-1;K(x-w,y+r+j,w*2+1,1,j%2?a:b,k)}}K(x-2,y-1,5,1,C.o);K(x-2,y+r*2+1,5,1,C.o);K(x,y+r*2+2,1,4,C.cl)},
 telhado=(X,y,w0,w1,rh,C,lz)=>{for(let d=-w1;d<=w1;d++){const a=Math.abs(d),li=Math.round(9*Math.pow(a/w1,3.6)),q=a<w0?1:Math.pow(1-(a-w0)/(w1-w0),1.75),al=Math.max(2,Math.round(rh*q)),yb=y-li;K(X+d,yb-al-2,1,al+5,I);for(let j=0;j<al;j++){const m=((d+200)%5),f=(j+((d/5|0)&1)*0)%6;K(X+d,yb-j,1,1,m==0?C.r4:f==5?C.r4:m==1?(d*lz<0?C.r1:C.r3):j>al*.7?C.r1:C.r2)}K(X+d,yb,1,2,C.o);if((d+200)%5==2)K(X+d-1,yb+1,2,2,C.cr)}
  for(const m of[-1,1]){const ex=X+m*w1,ey=y-10;K(ex-2,ey-5,5,6,I);K(ex-1,ey-4,3,4,C.o);K(ex+m*2-1,ey-8,3,4,I);K(ex+m*2,ey-7,1,3,C.o)}K(X-w0-1,y-rh-4,w0*2+3,4,I);K(X-w0,y-rh-3,w0*2+1,2,C.o)},
 corpoC=(X,y,bw,bh,C,ch,lz)=>{K(X-bw/2-2,y-bh,bw+4,bh,I);K(X-bw/2,y-bh,bw,bh,C.p);for(let i=3;i<bw;i+=6)K(X-bw/2+i,y-bh,1,bh,C.p2);K(X-bw/2,y-bh,bw,3,C.r4);for(let i=1;i<bw;i+=4)K(X-bw/2+i,y-bh+3,2,2,C.co);
  const n=bw>60?3:bw>34?2:1,cw=bw/n;for(let i=0;i<=n;i++){const cx=X-bw/2+i*cw;K(cx-3,y-bh+3,6,bh-3,I);K(cx-2,y-bh+3,4,bh-3,C.co);K(cx+(lz>0?0:-2),y-bh+3,2,bh-3,C.cl);K(cx-3,y-bh+5,6,2,C.o)}
  for(let i=0;i<n;i++){const jx=X-bw/2+i*cw+5,jw=cw-10;if(ch&&(n==1||i==(n>>1))){K(jx-1,y-bh+8,jw+2,bh-8,I);const q=gl[nj++%2];K(jx,y-bh+9,jw,bh-9,'#7a2c18');K(jx,y-bh+9,jw,bh-9,'#ffb04a',q);for(const k of[g,q]){const t=jw/3;for(let a=0;a<3;a++){K(jx+a*t,y-bh+8,t-1,13,'#1f6285',k);K(jx+a*t+t/2-2,y-bh+12,3,4,'#f9e8cd',k)}K(jx-2,y-bh+7,jw+4,2,C.o,k)}}else janela(jx,y-bh+9,jw,Math.max(7,bh-(ch?20:17)),C)}
  if(!ch){const bw2=bw+14;K(X-bw2/2-1,y-10,bw2+2,11,I);for(let i=0;i<bw2;i+=5)K(X-bw2/2+i,y-9,2,7,C.cl);K(X-bw2/2,y-9,bw2,2,C.cl);K(X-bw2/2,y-5,bw2,1,C.co);K(X-bw2/2,y-2,bw2,2,C.o)}},
 torre=(X,base,and,C,lz)=>{let y=base;const w=and[0][0]+18;K(X-w/2-1,y-9,w+2,12,I);for(let r=0;r<2;r++)for(let i=0;i<w;i+=9)K(X-w/2+i+(r?-3:0),y-8+r*5,8,4,(i+r)%2?'#4a3450':'#5c4260');y-=9;and.forEach(([bw,bh,rh],t)=>{corpoC(X,y,bw,bh,C,t==0,lz);const nw=(and[t+1]?and[t+1][0]:8)/2+4,ew=bw/2+19-t*2;for(let i=-ew+6;i<ew-6;i+=4)K(X+i,y-bh-1,2,3,C.o);telhado(X,y-bh-1,nw,ew,rh,C,lz);for(const m of[-1,1])lant(X+m*(ew-5),y-bh+2,C,t==0?5:4);y-=bh+rh+1});
  K(X-2,y-34,5,34,I);K(X,y-34,1,34,C.o);for(let j=0;j<5;j++){const a=7-j;K(X-a-1,y-8-j*5,a*2+3,4,I);K(X-a,y-7-j*5,a*2+1,2,C.o)}K(X-3,y-40,7,7,I);K(X-2,y-39,5,5,C.o);K(X-1,y-38,2,2,C.cr)};
 // fundo, depois as da frente, cada uma de um tipo
 torre(-34,474,[[32,26,17],[22,20,15]],T,1);torre(-122,474,[[44,32,19],[32,26,17],[22,20,14]],T,1);torre(-196,474,[[28,24,16]],T,1);torre(-262,474,[[38,28,18],[26,22,15]],T,1);torre(-352,474,[[46,36,20],[34,28,18],[24,20,15]],T,1);
 torre(398,474,[[30,24,16],[20,18,14]],T,-1);torre(474,474,[[40,30,18]],T,-1);torre(548,474,[[46,34,20],[32,26,17],[20,20,14]],T,-1);torre(634,474,[[30,26,16]],T,-1);torre(712,474,[[42,32,19],[30,24,16]],T,-1);
 torre(-84,487,[[64,40,24],[46,32,21]],F,1);torre(-204,487,[[92,52,30],[72,42,27],[54,34,23],[36,28,20]],F,1);torre(-318,487,[[70,44,25],[52,34,22],[34,26,18]],F,1);
 torre(436,487,[[60,38,23]],F,-1);torre(534,487,[[82,48,28],[62,38,25],[42,30,21]],F,-1);torre(650,487,[[96,54,31],[74,44,27],[56,36,24],[38,30,21],[24,22,16]],F,-1);torre(744,487,[[58,40,23],[42,30,20]],F,-1);
 torre(112,474,[[30,26,16]],T,1);torre(250,474,[[34,24,17]],T,-1);torre(86,474,[[40,30,18],[28,24,16],[18,20,14]],T,1);torre(276,474,[[44,34,20],[30,26,18]],T,-1);
 torre(26,487,[[78,46,26],[60,34,23],[44,29,20],[28,24,18]],F,1);torre(336,487,[[86,50,30],[64,40,27],[40,32,24]],F,-1);
 // beira do lago: muro de pedra e lampioes
 for(const[a,b]of[[-389,112],[248,749]]){K(a,486,b-a,11,I);for(let r=0;r<2;r++)for(let i=a-(r?4:0);i<b-3;i+=10)K(i,488+r*4,9,3,(i/10|0)%3?'#3c2844':'#54395a');K(a,486,b-a,1,'#dc0f2a')}for(const X of[104,256,-26,-142,-262,-372,384,488,594,702]){K(X-2,462,5,25,I);K(X-1,462,3,25,'#54395a');K(X-6,452,13,11,I);K(X-4,454,9,7,'#c8642a');for(const q of gl)K(X-4,454,9,7,'#ffcf7a',q);K(X-8,449,17,4,I);K(X-7,450,15,2,'#54395a')}
 return[A,L1,L2]})();
function vila(x,pk){const n=Math.floor(x),u=x-n;v.drawImage(VILA[0],XA,0);for(const i of[0,1]){v.globalAlpha=(n+i)%2==0?.3+.7*Math.exp(-u*1.3):.3;v.drawImage(VILA[1+i],XA,0)}v.globalAlpha=1}
function borbo(x,C,S,p,pk){if(!pk)return;const n=Math.floor(x);for(let k=n-2;k<=n;k++){if(k%2||nop(k)<0)continue;const q=(x-k)/3;if(q<0||q>=1)continue;const X=-330+hz(k,1,3)*1.02,Y=70+hz(k,2,3)*.17,A=46+hz(k,3,3)*.05,c=['#ffd34e','#ff5f7a','#ff9ad0','#ffb04a'][(k>>1)%4],r=A*(1-Math.pow(1-q,3));v.globalAlpha=Math.min(1,(1-q)*1.6);for(let i=0;i<22;i++){const a=i/22*2*PI+k,ra=r*(i%2?1:.66),f=q*q*30;for(let j=0;j<4;j++){const m=ra*(1-j*.13);R(X+cos(a)*m-1,Y+sin(a)*m+f*(1-j*.1)-1,j?2:4,j?2:4,j?c:'#fff6e0')}}}v.globalAlpha=1}
const cor=x=>{const n=nop(x),k=n<0?n:n%3;if(k==0)return P.ouro;if(k==1)return P.rosa;if(k==2)return[P.ouro,P.sangue,P.rosa,P.azul][Math.floor((x-PK[n][0])/4)%4];return x<PK[0][0]?P.verde:x<(PK[1]||PK[0])[0]?P.roxo:P.azul};
const apagado=C=>{const e=window.energia;if(e<.98){v.globalAlpha=.42*(1-e);R(XA,0,LT,H,C.i);v.globalAlpha=1}};

return{id:"festa-da-lanterna",matiz:[354,366,382,346],cor,fundo(x,t,C,S,p,pk,ac){festa(x,S,p,pk,t);apagado(C);vaga(x,t,C,ac,pk);choque(x,C,pk);borbo(x,C,S,p,pk);
 if(pk){const d=x-PK[nop(x)][0];v.globalAlpha=Math.min(1,.05*p+.5*Math.exp(-d*3));R(XA,0,LT,H,C.u);v.globalAlpha=1}if(!window.naPista)aro(x,p,S,pk,C);redemo(x,t,C,S,p,pk,false)},
frente(x,t,C,S,p,pk){redemo(x,t,C,S,p,pk,true);for(const l of[-1,1])bicho(TX+l*222,622,l,x,p,S,pk||window.festa,C)}}})();
