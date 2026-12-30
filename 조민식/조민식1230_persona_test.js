/* 가상 사용자 500명 입력 시험 (2026-12-30)
   쓰는 법: 배포 사이트(dessert-poster-agent.vercel.app)를 열고 개발자 도구 콘솔에 이 파일을 통째로 붙여 넣으면
   window.__P (500명과 결과), window.__STAT (집계)가 생김. AI는 부르지 않고 사이트의 규칙(readSay)만 씀.
   같은 씨앗(seed)을 쓰므로 누가 돌려도 같은 500명이 나옴.
   주의: 가상 사용자는 실제 사장님이 아님. 업종·말투·가격 쓰는 법의 비율은 우리가 정한 가정임. */
(()=>{
let seed=20261230;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)],wpick=o=>{let r=rnd()*o.reduce((s,x)=>s+x[1],0);for(const x of o){r-=x[1];if(r<=0)return x[0]}return o[0][0]};
const some=(a,n)=>{const b=[...a],o=[];while(o.length<n&&b.length)o.push(b.splice(Math.floor(rnd()*b.length),1)[0]);return o};
const SEG=[['디저트 카페',30],['빵집',15],['커피·음료 부스',15],['전통 디저트',10],['수제청·구움과자 셀러',10],['플리마켓 개인 셀러',10],['직원·알바',5],['행사 대행',5]];
const MENU={
'디저트 카페':[['딸기 케이크',6500],['바스크 치즈케이크',7000],['티라미수',6800],['흑임자 푸딩',5500],['말차 테린느',6000],['까눌레',3500],['두바이 쫀득 쿠키',5500],['크로플',5000],['마카롱',3000],['다쿠아즈',3800],['에그타르트',3500],['스콘',3800]],
'빵집':[['소금빵',3500],['크룽지',4500],['베이글',4000],['크로와상',4200],['카스테라',12000],['식빵',5000],['샌드위치',6500],['단팥빵',2500],['휘낭시에',3000],['마들렌',2800]],
'커피·음료 부스':[['아메리카노',4000],['카페라떼',4500],['콜드브루',5000],['드립백',1500],['원두 200g',15000],['딸기 라떼',5500],['자몽 에이드',5500],['말차 라떼',5500],['밀크티',5000],['핸드드립',6000]],
'전통 디저트':[['약과',2500],['개성주악',3000],['인절미',5000],['수제 양갱',3500],['호두과자',5000],['식혜',3000],['수정과',3000],['꿀떡',4000],['오란다',4000]],
'수제청·구움과자 셀러':[['레몬청',12000],['딸기잼',9000],['수제 그래놀라',8000],['버터 쿠키',5000],['르뱅 쿠키',4500],['유자청',13000],['밀크잼',8500],['구움과자 세트',18000]],
'플리마켓 개인 셀러':[['브라우니',4000],['컵케이크',4500],['수제 쿠키',3000],['머핀',3500],['탕후루',4000],['츄러스',3500],['젤라또',5000],['레몬 케잌',5500]]};
MENU['직원·알바']=MENU['디저트 카페'];MENU['행사 대행']=[...MENU['빵집'],...MENU['커피·음료 부스']];
const EN=[['Dubai cookie',5500],['Salt bread',3500],['Iced americano',4000],['Basque cheesecake',7000],['Matcha latte',5500]];
const SHOP=['달보드레','카페 온도','오월제과','빵굽는 오후','무등커피','소담 디저트','윤슬 베이커리','단미당','Bake Day','모모 로스터스'];
const han=p=>p>=10000?Math.floor(p/1e4)+'만'+(p%1e4?(p%1e4/1000)+'천':'')+'원':Math.floor(p/1000)+'천'+(p%1000?(p%1000/100)+'백':'')+'원';
const FMT=[[p=>p.toLocaleString('ko-KR')+'원',35],[p=>p+'원',20],[p=>String(p),15],[p=>p.toLocaleString('ko-KR'),8],[han,10],[p=>(p/1000).toFixed(1),7],[p=>'₩'+p.toLocaleString('ko-KR'),5]];
const FN=['6,500원','6500원','6500','6,500','6천5백원','6.5','₩6,500'];
const DATE=['12월 31일','1/3(토)','1월 3~4일','이번 주말','1.10~1.11'],PLACE=['김대중컨벤션센터','동명동 플리마켓','양림동 펭귄마을','ACC 하늘마당','충장로 축제'],BOOTH=['B-12 부스','A홀 7번',''];
const PROMO=['2+1','3개 만원','오픈 기념 10% 할인','선착순 30명 무료 시식','세트 구매 시 음료 증정','현금가 500원 할인'];
const TONE=[['귀엽게','아이와 가족'],['고급스럽게','고급스러운 느낌'],['MZ 느낌으로','젊은 손님'],['아이들이 좋아하게','아이와 가족'],['깔끔하게','고급스러운 느낌'],['힙하게','젊은 손님'],['따뜻한 느낌으로',null],['레트로하게',null],['눈에 확 띄게',null]];
const CONTACT=['문의 010-2345-6789','인스타 @dalbodre_','카톡 dalbo123'];
const ONLY=['예쁜 포스터 만들어줘','카페 홍보 포스터','행사에 쓸 포스터 필요해요','우리 가게 메뉴판 만들어줘','신메뉴 홍보하고 싶어요','부스 앞에 붙일 거 만들어 주세요'];
const STYLE={낮음:[['공손한 문장',30],['말하듯 이어 쓰기',25],['부탁만',20],['짧게',15],['줄바꿈 메뉴판',10]],
 보통:[['짧게',25],['쉼표 여러 메뉴',20],['공손한 문장',15],['행사 정보 포함',15],['할인·행사 문구',10],['줄바꿈 메뉴판',10],['부탁만',5]],
 높음:[['쉼표 여러 메뉴',20],['행사 정보 포함',20],['할인·행사 문구',15],['연락처 포함',10],['가격 먼저',10],['짧게',10],['영어',5],['줄바꿈 메뉴판',10]]};
const P=[];
for(let id=1;id<=500;id++){
 const seg=wpick(SEG),age=wpick([['20대',15],['30대',30],['40대',25],['50대',20],['60대 이상',10]]),
 skill=wpick({'20대':[['높음',60],['보통',35],['낮음',5]],'30대':[['높음',45],['보통',45],['낮음',10]],'40대':[['높음',25],['보통',50],['낮음',25]],'50대':[['높음',10],['보통',45],['낮음',45]],'60대 이상':[['높음',5],['보통',30],['낮음',65]]}[age]),
 device=rnd()<.7?'휴대폰':'컴퓨터',style=wpick(STYLE[skill]),f=wpick(FMT),fi=FMT.findIndex(q=>q[0]===f),
 shop=pick(SHOP),tone=pick(TONE),t={menus:[],shop:'',date:'',place:'',promo:'',contact:'',mood:null};
 const n=style==='부탁만'?0:style==='쉼표 여러 메뉴'?2+Math.floor(rnd()*4):style==='줄바꿈 메뉴판'?2+Math.floor(rnd()*3):style==='가격 먼저'?2+Math.floor(rnd()*2):style==='말하듯 이어 쓰기'?2:['짧게','할인·행사 문구','영어'].includes(style)?1:1+Math.floor(rnd()*2);
 t.menus=(style==='영어'?some(EN,n):some(MENU[seg],n)).map(m=>({n:m[0],p:m[1]}));const M=t.menus,mp=m=>`${m.n} ${f(m.p)}`;
 const withTone=rnd()<.35;let text='';
 if(style==='짧게')text=mp(M[0])+(withTone?`, ${tone[0]}`:'');
 else if(style==='쉼표 여러 메뉴')text=M.map(mp).join(', ')+(withTone?`, ${tone[0]}`:'');
 else if(style==='공손한 문장'){t.shop=shop;t.place=pick(PLACE);text=`안녕하세요 ${shop}입니다. 이번 ${t.place}에 나가는데 ${M.map(m=>`${m.n} ${f(m.p)}`).join(', ')}에 팔 거예요. ${tone[0]} 만들어 주세요`;t.mood=tone[1]}
 else if(style==='부탁만')text=pick(ONLY);
 else if(style==='행사 정보 포함'){t.date=pick(DATE);t.place=pick(PLACE);text=`${M.map(mp).join(', ')}, ${t.date} ${t.place} ${pick(BOOTH)}`.trim()}
 else if(style==='할인·행사 문구'){t.promo=pick(PROMO);text=`${mp(M[0])} ${t.promo}`}
 else if(style==='말하듯 이어 쓰기'){t.shop=shop;text=`어 우리 가게가 ${shop}인데 ${M[0].n} ${f(M[0].p)}이고 ${M[1].n}는 ${f(M[1].p)}야 ${tone[0]} 해줘`;t.mood=tone[1]}
 else if(style==='영어')text=`${M[0].n} ${M[0].p} won, ${pick(['cute','simple','premium'])} style`;
 else if(style==='연락처 포함'){t.shop=shop;t.contact=pick(CONTACT);text=`${shop} ${M.map(mp).join(', ')}, ${t.contact}`}
 else if(style==='줄바꿈 메뉴판'){t.shop=shop;text=shop+'\n'+M.map(mp).join('\n')}
 else if(style==='가격 먼저')text=M.map(m=>`${f(m.p)} ${m.n}`).join(' / ');
 if(withTone&&['짧게','쉼표 여러 메뉴'].includes(style))t.mood=tone[1];
 P.push({id,seg,age,skill,device,style,fmt:FN[fi],text,t})}
/* 사이트 규칙으로 읽고 채점 */
const nz=s=>String(s||'').replace(/\s+/g,'');
for(const p of P){let x;try{x=readSay(p.text)}catch(e){p.err=e.message;continue}
 const got=x.menus.map(m=>({n:nz(m.n),p:String(m.p||'')})),want=p.t.menus.slice(0,3);
 const hit=want.map(w=>{const k=nz(w.n);return got.find(g=>g.n===k)||got.find(g=>g.n&&(g.n.includes(k)||k.includes(g.n)&&g.n.length>=2))||null});
 p.r={got:x.menus.map(m=>[m.n,m.p].join(':')).join(' | '),say:x.say,shop:x.shop,mood:x.mood[0],
  nameExact:want.length>0&&want.every((w,i)=>hit[i]&&hit[i].n===nz(w.n)),nameLoose:want.length>0&&hit.every(Boolean),
  priceOK:want.length>0&&want.every((w,i)=>hit[i]&&hit[i].p===String(w.p)),
  junk:got.filter(g=>g.n&&!want.some(w=>{const k=nz(w.n);return g.n.includes(k)||k.includes(g.n)})).map(g=>g.n),
  dropped:Math.max(0,p.t.menus.length-3),shopOK:p.t.shop?nz(x.shop)===nz(p.t.shop):null,
  moodOK:p.t.mood?x.mood[0]===p.t.mood:null,
  promoKept:p.t.promo?nz(x.say+got.map(g=>g.n).join('')).includes(nz(p.t.promo)):null,
  contactOnPoster:p.t.contact?/010|@|문의|인스타|카톡/.test(x.say+x.menus.map(m=>m.n).join(' ')):null}}
const rate=(L,k)=>{const a=L.filter(p=>p.r&&p.r[k]!==null);return a.length?Math.round(a.filter(p=>p.r[k]).length/a.length*100)+'% ('+a.filter(p=>p.r[k]).length+'/'+a.length+')':'-'};
const by=(key)=>Object.fromEntries([...new Set(P.map(p=>p[key]))].map(v=>{const L=P.filter(p=>p[key]===v&&p.t.menus.length);return[v,{n:P.filter(p=>p[key]===v).length,nameExact:rate(L,'nameExact'),priceOK:rate(L,'priceOK')}]}));
const W=P.filter(p=>p.t.menus.length);
window.__P=P;window.__STAT={people:P.length,errors:P.filter(p=>p.err).length,withMenu:W.length,
 nameExact:rate(W,'nameExact'),nameLoose:rate(W,'nameLoose'),priceOK:rate(W,'priceOK'),
 perfect:Math.round(W.filter(p=>p.r.nameExact&&p.r.priceOK).length/W.length*100)+'%',
 junk:W.filter(p=>p.r.junk.length).length,droppedPeople:P.filter(p=>p.r&&p.r.dropped).length,
 shopOK:rate(P,'shopOK'),moodOK:rate(P,'moodOK'),promoKept:rate(P,'promoKept'),contactOnPoster:rate(P,'contactOnPoster'),
 gaveDateOrPlace:P.filter(p=>p.t.date||p.t.place).length,
 onlyAsk:{n:P.filter(p=>!p.t.menus.length).length,madeMenu:P.filter(p=>!p.t.menus.length&&p.r&&p.r.got).length},
 byStyle:by('style'),byFmt:by('fmt'),bySeg:by('seg'),bySkill:by('skill')};
return window.__STAT})();
