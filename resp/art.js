// CHARACTERS AND PLACES, drawn in code. Stage is 1600 x 900.
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const Ln=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const Ph=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const Tx=(s,x,y,z,f,w=700,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" font-weight="${w}" text-anchor="${a}">${s}</text>`;
const PEOPLE={
tara:{n:'Tara',r:'Your host',f:1,p:1.05,skin:'#A9714A',hair:'#2A1B18',top:'#D98C12',style:'bob'},
kavya:{n:'Kavya',r:'Designer',f:1,p:1.2,skin:'#B97A50',hair:'#2A1B18',top:'#2F7F86',style:'long'},
vikram:{n:'Vikram',r:'Team lead',p:.95,skin:'#C08A5E',hair:'#221B1A',top:'#58506B',style:'short',col:1},
arjun:{n:'Arjun',r:'Senior engineer',p:1.08,skin:'#8E5A3A',hair:'#1D1817',top:'#5F7F4F',style:'short',beard:1},
anita:{n:'Anita',r:'Test engineer',f:1,p:1.1,skin:'#8A5638',hair:'#1B1514',top:'#B85C38',style:'bun'},
sameer:{n:'Sameer',r:'Supplier',p:.9,skin:'#D3A078',hair:'#3A2A22',top:'#4F6E8C',style:'curly'},
deepa:{n:'Deepa',r:'Marketing executive',f:1,p:1.15,skin:'#C98E62',hair:'#3A221C',top:'#8C3F5C',style:'bob'},
nisha:{n:'Nisha',r:'Marketing manager',f:1,p:1,skin:'#B07A52',hair:'#2B1D19',top:'#3D5A80',style:'long'},
karan:{n:'Karan',r:'Dealer',p:.82,skin:'#D6A57E',hair:'#4A4441',top:'#2C3440',style:'short',coat:'#8A2F2F'},
rohit:{n:'Rohit',r:'Regional director',p:.88,skin:'#B98257',hair:'#8C8884',top:'#39424E',style:'short',coat:'#2E5E8C',glass:1},
sunita:{n:'Sunita',r:'Presiding Officer',f:1,p:.92,skin:'#A66F48',hair:'#6E6865',top:'#14555E',style:'bun',shawl:'#E7A72E'},
imran:{n:'Imran',r:'Committee member',p:1,skin:'#C48F66',hair:'#1F1A1A',top:'#7A6A4F',style:'short',glass:1,col:1},
leela:{n:'Leela',r:'External member',f:1,p:.85,skin:'#7B4B31',hair:'#A9A39E',top:'#6B3E63',style:'bob',glass:1},
dev:{n:'Dev',r:'Senior planner',p:1.02,skin:'#B4794E',hair:'#241C1A',top:'#6D7F8B',style:'curly',glass:1},
priya:{n:'Priya',r:'New team member',f:1,p:1.25,skin:'#D0986C',hair:'#2D1F1B',top:'#3E6FA3',style:'long'},
meena:{n:'Meena',f:1,skin:'#9A6240',hair:'#4B4340',top:'#7B3B3B',style:'bun'},joseph:{n:'Joseph',skin:'#6F442D',hair:'#1B1514',top:'#4F7A66',style:'curly'},
ritu:{n:'Ritu',f:1,skin:'#D2A07A',hair:'#3A2822',top:'#A45B2A',style:'bob'},farah:{n:'Farah',f:1,skin:'#C08B63',hair:'#2B1E1A',top:'#3F5F8A',style:'long'},gopal:{n:'Gopal',skin:'#8F5C3C',hair:'#77716D',top:'#30363F',style:'short',coat:'#5B5B5B',glass:1}};
function person(n,x,y,s,t,o={}){const q=PEOPLE[n],sd=n.length*1.7+n.charCodeAt(0),b=Math.sin(t*1.7+sd)*3,bl=((t+sd)%3.9)<.13?.12:1,lx=(o.look||0)*9,m=o.mood??0,br=m<0?-m*.8:0,H=q.hair;let h='',f='';
if(q.style=='long')h=Ph('M-84 -8C-92 -112 92 -112 84 -8C92 60 98 120 74 148L-74 148C-98 120 -92 60 -84 -8Z',H);
if(q.style=='bob')h=Ph('M-82 -6C-88 -108 88 -108 82 -6L84 62Q60 84 0 80Q-60 84 -84 62Z',H);
if(q.style=='bun')h=`<circle cy="-98" r="34" fill="${H}"/>`;
let body=Ph('M-140 340C-142 190 -120 122 -46 104L46 104C120 122 142 190 140 340Z',q.top)+Ph('M-40 102Q0 146 40 102L30 92L-30 92Z',q.skin);
if(q.coat)body+=Ph('M-36 104L0 200L36 104L20 118L0 126L-20 118Z','#F4F1EA')+Ph('M-9 128H9L14 205L0 224L-14 205Z',q.coat)+Ln('M-44 106L0 214L44 106','rgba(0,0,0,.28)',5);
if(q.col)body+=Ph('M-46 102L-8 142L-34 158Z','rgba(255,255,255,.32)')+Ph('M46 102L8 142L34 158Z','rgba(255,255,255,.32)');
if(q.shawl)body+=Ph('M-128 150C-104 116 -70 108 -48 104C-24 180 40 262 138 312L140 340H52C-40 300 -112 226 -128 150Z',q.shawl);
f=R(-25,48,50,64,22,q.skin)+Ph('M-25 74Q0 96 25 74L25 84Q0 104 -25 84Z','rgba(0,0,0,.12)')+`<circle cx="-70" cy="6" r="14" fill="${q.skin}"/><circle cx="70" cy="6" r="14" fill="${q.skin}"/>`+Ph('M-70 -10C-70 -92 70 -92 70 -10C70 46 38 80 0 80C-38 80 -70 46 -70 -10Z',q.skin);
if(q.beard)f+=Ph('M-69 4C-66 56 -36 84 0 84C36 84 66 56 69 4C58 30 40 26 0 26C-40 26 -58 30 -69 4Z',H,'opacity=".9"');
f+=`<g transform="translate(${lx} 0)"><ellipse cx="-26" cy="-2" rx="7" ry="${8.5*bl}" fill="#201a1c"/><ellipse cx="26" cy="-2" rx="7" ry="${8.5*bl}" fill="#201a1c"/>`+Ln(`M-39 ${-24+br*5}Q-26 -31 -14 ${-25-br*8}`,H,6)+Ln(`M39 ${-24+br*5}Q26 -31 14 ${-25-br*8}`,H,6);
if(q.glass)f+=`<g fill="rgba(255,255,255,.14)" stroke="#2b2b2b" stroke-width="4"><rect x="-46" y="-19" width="40" height="34" rx="13"/><rect x="6" y="-19" width="40" height="34" rx="13"/><path d="M-6 -4H6"/></g>`;
f+=o.talk?`<ellipse cy="42" rx="13" ry="${4+7*Math.abs(Math.sin(t*9))}" fill="#4E211E"/>`:Ln(`M-17 ${42-m*4}Q0 ${42+m*13} 17 ${42-m*4}`,q.beard?'#E9B79C':'#5B2A25',6);f+='</g>';
if(q.style=='short')f+=Ph('M-76 -8C-88 -112 88 -116 76 -8C66 -34 60 -48 34 -54C6 -46 -40 -44 -58 -46C-66 -34 -70 -22 -76 -8Z',H);
if(q.style=='long')f+=Ph('M-76 6C-88 -106 88 -106 76 6C68 -30 48 -50 8 -62C-14 -44 -58 -34 -76 6Z',H);
if(q.style=='bun'||q.style=='bob')f+=Ph('M-76 0C-86 -106 86 -106 76 0C62 -44 30 -56 0 -56C-30 -56 -62 -44 -76 0Z',H);
if(q.style=='curly')f+=[[-62,-34,26],[-44,-62,30],[-12,-76,32],[22,-74,32],[50,-56,30],[66,-28,24]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${H}"/>`).join('');
return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(0 ${b})">${h}</g>${body}<g transform="translate(0 ${b})">${f}</g></g>`}
function car(x,y,s,c,t=0){const wh=w=>`<g transform="translate(${w} 92)"><circle r="58" fill="#20262B"/><circle r="36" fill="#C9D0D2"/><g transform="rotate(${t*200})">${[0,72,144,216,288].map(a=>`<rect x="-5" y="-34" width="10" height="34" fill="#7C878B" transform="rotate(${a})"/>`).join('')}</g><circle r="10" fill="#20262B"/></g>`;
return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="150" rx="390" ry="16" fill="rgba(0,0,0,.18)"/>`+Ph('M-370 92C-384 24 -366 -18 -300 -32L-218 -52C-160 -122 -98 -146 8 -146C110 -146 162 -112 226 -46C300 -38 356 -20 372 24C380 54 378 78 370 96Z',c)+Ph('M-184 -50C-138 -104 -92 -122 -16 -124V-46Z','#CFE3E6')+Ph('M8 -124C90 -124 136 -100 182 -46H8Z','#CFE3E6')+Ph('M-140 -50L-92 -104H-66L-116 -50Z','rgba(255,255,255,.55)')+Ln('M-4 -40V84M-300 6C-120 -14 160 -14 350 10','rgba(0,0,0,.16)',5)+R(24,-20,46,10,5,'rgba(0,0,0,.28)')+R(-160,-20,46,10,5,'rgba(0,0,0,.28)')+Ph('M332 -8C360 -2 372 14 374 34L330 24Z','#FFF3C9')+Ph('M-366 -4C-352 -10 -330 -12 -318 -10L-324 24L-372 28Z','#D2453A')+Ph('M-372 74H372L366 100H-368Z','rgba(0,0,0,.35)')+wh(-226)+wh(232)+'</g>'}
const win=(x,y,w,h,night)=>R(x,y,w,h,10,night?'#1E3550':'#BFDDE3')+`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 600 340" preserveAspectRatio="xMidYMax slice">${[[20,150,70],[100,90,80],[190,180,60],[262,60,90],[362,130,70],[442,100,60],[512,170,70]].map((b,i)=>R(b[0],b[1],b[2],340,4,night?'#162A40':['#9CC5CC','#8AB7BF'][i%2])+[0,1,2,3].map(k=>R(b[0]+14,b[1]+22+k*42,b[2]-28,12,3,night?(i+k)%2?'#F0C25A':'#22405E':'rgba(255,255,255,.4)')).join('')).join('')}</svg>`+Ln(`M${x+w/2} ${y}V${y+h}`,'#F6F4EE',10)+R(x-8,y-8,w+16,h+16,12,'none','stroke="#F6F4EE" stroke-width="14"');
const plant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+[-50,-25,0,25,50].map(a=>`<ellipse cy="-90" rx="20" ry="80" fill="${a%50?'#3E7A5A':'#2F6549'}" transform="rotate(${a})"/>`).join('')+Ph('M-44 -20H44L32 70H-32Z','#C96F45')+'</g>';
const table=(c='#A8784C')=>R(-40,792,1680,34,10,c)+R(-40,822,1680,100,0,c)+R(-40,822,1680,100,0,'rgba(0,0,0,.22)');
const cup=(x,y=764,c='#fff')=>R(x,y-26,50,56,10,c)+Ln(`M${x+50} ${y-12}q22 2 0 26`,c,8);
const lap=x=>Ph(`M${x} 792L${x+16} 690H${x+196}L${x+212} 792Z`,'#4A565C')+`<circle cx="${x+106}" cy="742" r="10" fill="#8C999E"/>`;
const hills=(t,sp=1)=>R(0,0,1600,900,0,'#F7C873')+`<circle cx="1180" cy="250" r="96" fill="#FFF0C4"/>`+[['#D99A5B',470,60,.15],['#A8764F',560,80,.35],['#5F7F5B',650,60,.7]].map(([c,y,a,v],i)=>{const o=(t*60*v*sp)%800;let d=`M${-o-800} 900V${y}`;for(let k=0;k<4;k++)d+=`q200 ${-a*2} 400 0t400 0`;return Ph(d+'V900Z',c)}).join('');
// [back(t), front(t), moving?]
const SETS={
office:[()=>R(0,0,1600,900,0,'#D5E4DF')+win(90,110,560,330)+R(960,120,430,250,10,'#fff')+Ln('M1000 300C1040 240 1090 214 1160 214C1230 214 1270 250 1330 266','#14555E',7)+Ln('M1000 326H1330','#D98C12',5)+[0,1,2].map(i=>R(1010+i*96,150,70,34,4,['#F2C14E','#E98B6D','#9CC5CC'][i])).join('')+plant(1500,720,1.4),()=>table()+lap(1190)+cup(300)],
meeting:[()=>R(0,0,1600,900,0,'#C8D9DC')+R(360,70,880,420,14,'#17343A')+`<g opacity=".95">${car(800,330,.92,'#E9B44C')}</g>`+Tx('Design review',800,140,40,'#DDEBEA',600)+plant(110,730,1.3),()=>table('#8A6244')+Ph('M640 780L700 748H960L920 780Z','#fff')+cup(260)+cup(1330)],
showroom:[t=>R(0,0,1600,900,0,'#17545C')+[0,1,2,3,4].map(i=>Ph(`M${60+i*340} 0H${220+i*340}L${120+i*340} 640H${-40+i*340}Z`,'rgba(255,255,255,.05)')).join('')+R(0,640,1600,260,0,'#0F3F46')+`<ellipse cx="800" cy="690" rx="640" ry="66" fill="#1E6A73"/><ellipse cx="800" cy="680" rx="600" ry="54" fill="#2A7D87"/>`+car(800,528,1.24,'#F2A81D'),()=>''],
canteen:[()=>R(0,0,1600,900,0,'#F0D9B8')+R(0,430,1600,470,0,'#D8B98C')+[250,800,1350].map(x=>Ln(`M${x} 0V110`,'#5A4636',6)+Ph(`M${x-80} 170Q${x} 60 ${x+80} 170Z`,'#B4482F')).join('')+R(120,300,420,140,10,'#8A5E3B')+R(120,280,420,26,8,'#A8784C')+[0,1,2,3].map(i=>R(150+i*96,226,56,56,8,['#fff','#B4482F','#E9B44C','#fff'][i])).join('')+R(1060,240,400,190,10,'#3B2C22')+['Chai  ₹10','Filter coffee  ₹20','Poha  ₹30'].map((s,i)=>Tx(s,1260,292+i*50,32,'#F6E9D2',600)).join(''),()=>table('#8A5E3B')+cup(420,764,'#B4482F')+cup(1130)],
road:[t=>hills(t)+R(0,700,1600,200,0,'#4B5257')+[...Array(9)].map((_,i)=>R(((i*240-t*420)%2160+2160)%2160-260,792,130,12,4,'#F5EBCB')).join('')+car(800,650+Math.sin(t*9)*2,.86,'#F2A81D',t),()=>'',1],
car:[t=>hills(t,3)+R(0,0,1600,120,0,'#2B3438')+R(0,480,1600,420,0,'#39444A')+R(764,100,72,400,0,'#2B3438')+R(0,100,46,400,0,'#2B3438')+R(1554,100,46,400,0,'#2B3438')+[290,860].map(x=>R(x,330,450,620,70,'#59666C')+R(x+90,250,270,140,46,'#657379')).join(''),()=>R(0,850,1600,60,0,'#20282C'),1],
dinner:[()=>R(0,0,1600,900,0,'#4A2238')+Ln('M-20 90Q400 250 800 100T1620 90','#E7C27A',4)+[...Array(17)].map((_,i)=>{const x=i*100,y=100+Math.sin(i*.79)*52+30;return`<circle cx="${x}" cy="${y}" r="13" fill="#FFE1A0"/>`}).join('')+[180,1420].map(x=>R(x-110,300,220,360,110,'#6B3550')+R(x-80,330,160,330,80,'#7D4160')).join('')+R(620,250,360,120,12,'#6B3550')+Tx('Dealer Night',800,325,46,'#FFE1A0',700),()=>Ph('M-40 800Q800 740 1640 800V900H-40Z','#F3E8DA')+[240,1300].map(x=>`<ellipse cx="${x}" cy="826" rx="120" ry="24" fill="#fff" stroke="#D9C7B0" stroke-width="5"/>`).join('')+[770,830].map((x,i)=>R(x,740-i*14,24,70+i*14,8,'#E7C27A')+`<circle cx="${x+12}" cy="${726-i*14}" r="10" fill="#FFB03A"/>`).join('')],
lobby:[()=>R(0,0,1600,900,0,'#E3C9A0')+R(0,640,1600,260,0,'#B98F63')+R(90,250,470,400,12,'#7B4B31')+R(60,420,530,46,8,'#5B3524')+Tx('Reception',325,350,46,'#F6E9D2',700)+[1030,1200,1370].map((x,i)=>R(x,150,130,190,8,['#8C3F5C','#14555E','#C96F45'][i])+R(x+16,166,98,158,4,'rgba(255,255,255,.22)')).join('')+plant(700,690,1.5)+Ln('M1500 760V360','#5B3524',12)+Ph('M1420 380L1450 270H1550L1580 380Z','#FFE7B3'),()=>R(980,770,640,140,40,'#8C3F5C')],
icroom:[()=>R(0,0,1600,900,0,'#C9DDD6')+win(100,130,400,280)+R(610,110,380,300,10,'#F7F3E8')+R(610,110,380,64,10,'#14555E')+Tx('Internal Committee',800,154,34,'#fff',700)+['Presiding Officer','Employee members','External member'].map((s,i)=>`<circle cx="652" cy="${222+i*62}" r="15" fill="#D98C12"/>`+Tx(s,684,232+i*62,28,'#25424A',600,'start')).join('')+plant(1420,700,1.5)+R(1110,150,200,240,8,'#fff')+Ph('M1130 370L1190 250L1230 310L1260 270L1294 370Z','#8AB7A5'),()=>table('#B98F63')+R(520,744,170,46,6,'#14555E')+R(530,734,170,16,5,'#fff')+Ph('M900 792L910 690H970L980 792Z','rgba(255,255,255,.75)')+Ph('M905 740L904 792H978L975 740Z','#A6CFDA')],
home:[()=>R(0,0,1600,900,0,'#5C5470')+win(140,110,500,320,1)+R(980,160,440,24,6,'#8A6244')+[0,1,2,3,4,5,6].map(i=>R(1000+i*54,72+(i%3)*12,42,88-(i%3)*12,4,['#D98C12','#C96F45','#9CC5CC','#F0E3CB','#8C3F5C','#5F8F6F','#E9B44C'][i])).join('')+R(1040,250,300,170,10,'#746B8B'),()=>table('#8A6244')+lap(260)+cup(1250)+Ln('M1430 792V640L1360 580','#E9B44C',12)+Ph('M1300 590L1360 530L1410 590Z','#E9B44C')],
chat:[()=>R(0,0,1600,900,0,'#3E3A55')+win(110,110,480,300,1)+`<circle cx="1160" cy="440" r="420" fill="#4B4666"/>`,()=>R(-40,810,1680,100,0,'#8A6244')]};
function phone(ms){let y=205,s=R(930,60,470,800,54,'#15181C')+R(948,78,434,764,38,'#F1EEE6')+R(948,78,434,86,38,'#14555E')+R(948,130,434,34,0,'#14555E')+Tx('Priya',1165,134,34,'#fff',700);
ms.forEach(([w,tx])=>{const wd=tx.split(' '),ls=[''];wd.forEach(x=>{if((ls.at(-1)+' '+x).trim().length>23)ls.push(x);else ls[ls.length-1]=(ls.at(-1)+' '+x).trim()});const h=ls.length*38+30;
if(!w){s+=Tx(tx,1165,y+26,26,'#6B6A63',500);y+=56;return}const me=w=='dev',W=Math.min(372,Math.max(...ls.map(l=>l.length))*17+44),X=me?1366-W:964;s+=R(X,y,W,h,22,me?'#BFE3D6':'#fff')+ls.map((l,i)=>Tx(l,X+22,y+44+i*38,29,'#1D2B33',500,'start')).join('');y+=h+18});return s}
