'use strict';

const CHARACTERS = [
  {name:'陆志刚',initials:'LZG',gender:'male',alias:'栗子糕',role:'暖栗守护者',color:'#d6ae76',hair:'#574039',style:0,theme:'chestnut',tags:['温暖','踏实','可靠'],quote:'踏实一点，温暖就会多一点。',description:'香甜厚实的栗子糕，像他待人的温暖，也像他做事的踏实。把每件小事做好，就是他最朴素的闪光。',skills:[['厚实守护','把承诺稳稳接住，让伙伴安心。'],['暖栗时刻','给疲惫的一天添上一点暖意。']],note:'靠谱，是我的日常技能',friends:[4,10]},
  {name:'韦玉婷',initials:'WYT',gender:'female',alias:'五叶藤',role:'青藤织梦师',color:'#9ec9ad',hair:'#4c5146',style:3,theme:'vine',tags:['灵动','柔韧','向上'],quote:'柔软的枝蔓，也能攀向很远的地方。',description:'五叶藤的枝蔓柔韧，始终向着光生长。她的灵动里藏着韧劲，遇见困难，也能慢慢找到属于自己的路。',skills:[['青藤连结','把零散的灵感，织成新的可能。'],['向光生长','带着韧劲，走过每一个转弯。']],note:'下一站，向着光生长',friends:[7,17]},
  {name:'刘翔',initials:'LX',gender:'male',alias:'凉虾',role:'清夏漫游者',color:'#98c8cd',hair:'#354a58',style:1,theme:'cool',tags:['随和','轻松','清爽'],quote:'慢一点，快乐也可以很清凉。',description:'清凉软糯、甜得舒服的凉虾，像他随和亲切的性情。和他相处，仿佛夏天里遇见了一阵刚刚好的风。',skills:[['清凉结界','给紧绷的气氛降一点温。'],['自在漫游','让普通的同行，也轻松有趣。']],note:'今天也要轻松一点',friends:[6,8]},
  {name:'郑如懿',initials:'ZRY',gender:'female',alias:'炸肉圆',role:'酥心小魔女',color:'#e7b393',hair:'#674654',style:1,theme:'meatball',tags:['个性','细腻','柔软'],quote:'有一点小个性，也有好多温柔。',description:'炸肉圆外层酥香，内里柔软。像她有自己的小个性，也有细腻温柔的一面，熟悉以后，总能发现新的可爱。',skills:[['酥香护盾','保留自己的个性，也守住柔软。'],['柔心回响','把关心藏进细微的小事里。']],note:'我的温柔，熟悉后可见',friends:[14,19]},
  {name:'蒋丹红',initials:'JDH',gender:'female',alias:'鸡蛋花',role:'晴花治愈师',color:'#e4cf96',hair:'#63483d',style:2,theme:'flower',tags:['明净','大方','真诚'],quote:'把心舒展开，今天就有花开。',description:'鸡蛋花花色明净，姿态舒展。像她清爽大方的气质，待人自然真诚，不经意间，就让日常明亮起来。',skills:[['晴日花开','把自然的笑意，送给身边的人。'],['真诚微光','用坦荡的心，换来舒服的相处。']],note:'今天的心情：晴，宜花开',friends:[1,12]},
  {name:'徐钰盈',initials:'XYY',gender:'female',alias:'小夜莺',role:'月下吟游诗人',color:'#a8b6e4',hair:'#4b466b',style:4,theme:'bird',tags:['灵动','细腻','悦耳'],quote:'让一句轻轻的话，变成好心情。',description:'小夜莺歌声清亮，身姿灵动。像她细腻的心思，一开口，就为平凡的片刻添上一点轻快的旋律。',skills:[['月光清唱','用轻柔的声音，接住小小心事。'],['灵羽协奏','让伙伴的快乐，找到同一拍。']],note:'听，是好心情的声音',friends:[15,7]},
  {name:'陈超琳',initials:'CCL',gender:'male',alias:'脆脆乐',role:'快乐节奏手',color:'#d8b888',hair:'#4d3944',style:2,theme:'crispy',tags:['爽朗','有趣','快乐'],quote:'咔嚓一下，快乐马上到场。',description:'香脆轻快、让人开心的脆脆乐，像他爽朗有趣的性情。平常的相处里，他总能贡献一份轻松和笑意。',skills:[['快乐开场','让安静的空气，响起第一声笑。'],['爽脆节拍','把琐碎日常，过成有趣的节奏。']],note:'快乐加载中…已经满格！',friends:[11,2]},
  {name:'韩涵',initials:'HH',gender:'male',alias:'花环',role:'花间联结者',color:'#b4c7a2',hair:'#5a514b',style:3,theme:'wreath',tags:['亲和','包容','联结'],quote:'不同的花，放在一起才更好看。',description:'花环把不同的花朵编在一起，像他的亲和与包容。每个人都可以保留自己的颜色，也能在他身边成为一幅风景。',skills:[['花环之约','把不同的伙伴，温柔地联结。'],['百花同席','为每一种性格，留一个位置。']],note:'每一种颜色，都很好看',friends:[1,5]},
  {name:'陆一源',initials:'LYY',gender:'male',alias:'老爷椅',role:'松弛生活家',color:'#c6ad93',hair:'#4b3b38',style:4,theme:'chair',tags:['从容','可靠','安稳'],quote:'别着急，先稳稳地坐一会儿。',description:'老爷椅坐着安稳舒服，像他的从容与底气。忙碌的日子里，身边有这样一个可靠的人，心也会慢慢安定下来。',skills:[['安稳领域','给匆忙的伙伴，一个歇脚的地方。'],['从容应答','留一点余地，把事情慢慢做好。']],note:'生活偶尔也需要靠一靠',friends:[0,18]},
  {name:'刘婵明',initials:'LCM',gender:'female',alias:'辣炒面',role:'炽心行动派',color:'#df9d88',hair:'#473942',style:0,theme:'noodle',tags:['热情','专注','实力'],quote:'话可以少一点，投入一定要足。',description:'热情藏在每一根入味的面里。她平时话不多，投入工作却火力十足；安静的专注之下，是实打实的能力。',skills:[['炽心专注','把工作热情，转化成扎实的行动。'],['实力出锅','用完成的事情，给出有力的回答。']],note:'安静外表下，热情满格',friends:[10,0]},
  {name:'姜凯',initials:'JK',gender:'male',alias:'金卡',role:'关键时刻王牌',color:'#dfc17f',hair:'#454043',style:0,theme:'card',tags:['实力','低调','信赖'],quote:'需要的时候，我就在。',description:'金卡小小一张，却能在关键时刻派上大用场。像他低调而有实力，不必时时张扬，也足够值得信赖。',skills:[['王牌响应','在需要的那一刻，稳稳接手。'],['可靠通行','让复杂的问题，多一种解法。']],note:'关键时刻，随时待命',friends:[9,0]},
  {name:'顾新蔓',initials:'GXM',gender:'female',alias:'干虾米',role:'气氛鲜活担当',color:'#e5aaa0',hair:'#714a48',style:4,theme:'shrimp',tags:['社牛','热情','鲜活'],quote:'我一到场，大家就都是熟人啦。',description:'小小一撮干虾米，就能让整锅鲜起来。像这个热情的社牛妹妹，只要她一加入，大家很快就聊开了。',skills:[['全场熟络','先开个话题，陌生就少了一半。'],['鲜活加成','为每一次相聚，添一份热闹。']],note:'新朋友？三秒后就是熟人',friends:[6,16]},
  {name:'黄佳怡',initials:'HJY',gender:'female',alias:'黄金柚',role:'晴光甜心',color:'#e0cb87',hair:'#756044',style:3,theme:'pomelo',tags:['开朗','大方','甜暖'],quote:'分你一瓣，今天的阳光。',description:'黄金柚果色明亮，滋味清甜。像她开朗大方的气质，内心也有暖暖的甜意，愿意把好心情分享给大家。',skills:[['晴光分享','把自己的快乐，分给身边的人。'],['清甜回应','用大方的善意，回应每次相遇。']],note:'今日份阳光，分你一半',friends:[4,13]},
  {name:'甘锦铭',initials:'GJM',gender:'female',alias:'柑橘蜜',role:'橘光调香师',color:'#d9b17b',hair:'#6e4c3e',style:1,theme:'honey',tags:['亲切','温暖','分寸'],quote:'甜一点，也留一点清新的余地。',description:'柑橘蜜甜里带着清新果香。像她温暖亲切的待人方式，让人舒服，也始终保有恰到好处的分寸。',skills:[['蜜意调和','把关心调到，恰到好处的甜度。'],['清香留白','亲切地靠近，也尊重彼此空间。']],note:'温暖，有刚刚好的刻度',friends:[12,18]},
  {name:'唐梦琪',initials:'TMQ',gender:'female',alias:'兔毛球',role:'软绒梦境师',color:'#d7b5cf',hair:'#6c5065',style:2,theme:'fluff',tags:['温柔','亲切','软萌'],quote:'让今天，也软软地落下来。',description:'兔毛球蓬松柔软，轻巧可爱。像她温柔亲切的陪伴，让人不自觉地卸下紧绷，慢慢放松下来。',skills:[['软绒拥抱','让不开心，找到一个柔软的落点。'],['轻梦守候','把平常的陪伴，变成安稳的温柔。']],note:'这里有一份软乎乎的治愈',friends:[19,3]},
  {name:'赖柳迪',initials:'LLD',gender:'female',alias:'琉璃灯',role:'琉光引路人',color:'#b5b9df',hair:'#4c4666',style:0,theme:'glasslamp',tags:['通透','明净','温暖'],quote:'心里透亮，也为你留一盏灯。',description:'琉璃通透，灯光温柔。像她明净细腻的心思，看得清自己的方向，也懂得给身边的人留一份暖意。',skills:[['琉光映照','用通透的心，照见细小的美好。'],['留灯守候','让同行的人，感到被惦记。']],note:'为你，留一盏温柔的灯',friends:[5,16]},
  {name:'邓柳青',initials:'DLQ',gender:'female',alias:'灯笼球',role:'星灯气氛使',color:'#e4a4aa',hair:'#57414d',style:3,theme:'lantern',tags:['亲和','开朗','喜气'],quote:'灯一亮，好心情就到场。',description:'圆圆的灯笼球，挂起来就添喜气。像她亲和开朗的性情，让普通的相聚，也有值得庆祝的明亮。',skills:[['星灯点亮','把相聚的片刻，装点得亮一些。'],['喜气满场','将一份好心情，传给每个人。']],note:'好心情，已经点亮了',friends:[11,15]},
  {name:'廖海梅',initials:'LHM',gender:'female',alias:'狸花猫',role:'自由灵感家',color:'#bea892',hair:'#574236',style:1,theme:'cat',tags:['主见','灵气','温暖'],quote:'有自己的步调，也有亲近的温柔。',description:'狸花猫花纹独特，机灵自在。像她有主见、有灵气，熟悉以后，也会看见亲近而温暖的一面。',skills:[['灵感猫步','走自己的路，也发现新的风景。'],['熟悉靠近','把温暖，留给值得亲近的人。']],note:'按自己的节奏，可爱着',friends:[1,14]},
  {name:'刘若凡',initials:'LRF',gender:'female',alias:'卤肉饭',role:'暖心料理师',color:'#dbba8c',hair:'#68493e',style:2,theme:'rice',tags:['细心','真诚','温暖'],quote:'把细心慢慢熬，把温暖稳稳盛好。',description:'慢慢熬出香气，稳稳盛住温暖。像她把细心与真诚，都放进了日常；越熟悉，越让人觉得安心。',skills:[['慢炖真心','把时间和耐心，熬成一份真诚。'],['温暖盛放','用日常的小事，照顾身边的人。']],note:'温柔是我的隐藏技能',friends:[13,8]},
  {name:'卢冬雪',initials:'LDX',gender:'female',alias:'绿豆馅',role:'软糯月兔',color:'#afc8a6',hair:'#6b5950',style:4,theme:'bean',tags:['软萌','温柔','甜暖'],quote:'小小一颗心，装着软软的甜。',description:'绿豆馅细细绵绵，甜得温和。像小兔子般软萌可爱，熟悉以后，更能感到她安安静静的暖意。',skills:[['软糯兔步','轻轻靠近，让相处变得柔和。'],['绵甜心意','在熟悉的日子里，慢慢释放暖意。']],note:'小兔子带着甜甜的心意来啦',friends:[14,3]}
];

const MODEL_SLUGS = ['chibi-adventurer-character','forest-fairy-character','cute-chibi-boy-character','chibi-girl-in-hoodie','cartoon-fairy-character','chibi-anime-magical-girl','chibi-soccer-player','chibi-boy-character','chibi-anime-schoolboy','chibi-anime-schoolgirl','chibi-anime-boy-figurine','cute-anime-girl-character','chibi-princess-character','chibi-anime-girl-figurine','cute-chibi-girl-character','chibi-anime-girl-keychain','chibi-girl-character','chibi-anime-catgirl','chibi-anime-maid','chibi-elf-character'];
CHARACTERS.forEach((c,i)=>c.model=MODEL_SLUGS[i]);
function modelAsset(slug,extension){return window.WONDER_ASSETS?.[slug+extension]||'assets/'+slug+extension}
const $ = id => document.getElementById(id);
const hexRGB = hex => hex.match(/[a-f\d]{2}/gi).map(n=>parseInt(n,16)).join(',');
const escapeXML = s => String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
const suffix = c => c.gender === 'male' ? '先生' : '小姐';
const number = index => String(index+1).padStart(3,'0');
let saved = [];
try { saved = JSON.parse(localStorage.getItem('wonders-favorites') || '[]'); } catch {}
let favorites = new Set(Array.isArray(saved) ? saved.filter(n=>Number.isInteger(n)&&n>=0&&n<20) : []);
let selected = 18, filter = 'all', query = '', tourTimer = null, soundEnabled = false, audioContext = null, spinAnimation = null;
let motionPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;

function star(x,y,r=8,color='#f5dfb0') { return `<path d="M${x} ${y-r}Q${x+1} ${y-1} ${x+r} ${y}Q${x+1} ${y+1} ${x} ${y+r}Q${x-1} ${y+1} ${x-r} ${y}Q${x-1} ${y-1} ${x} ${y-r}Z" fill="${color}"/>`; }
function mascot(c,extra='') {
  const p=c.color, stroke='#51424f';
  const face=`<ellipse cx="40" cy="55" rx="2.2" ry="3" fill="${stroke}"/><ellipse cx="61" cy="55" rx="2.2" ry="3" fill="${stroke}"/><path d="M46 64q5 5 10 0" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="32" cy="61" rx="5" ry="2.5" fill="#e8a19e" opacity=".65"/><ellipse cx="69" cy="61" rx="5" ry="2.5" fill="#e8a19e" opacity=".65"/>`;
  let art='';
  switch(c.theme) {
    case 'rice':art=`<ellipse cx="50" cy="48" rx="37" ry="19" fill="#f6ead7"/><path d="M15 49Q17 85 50 85Q83 85 86 49Z" fill="${p}"/><path d="M20 66Q50 83 80 66" fill="none" stroke="#f6dfb6" stroke-width="3"/><ellipse cx="50" cy="45" rx="32" ry="14" fill="#fff3d8"/><path d="M30 39q8-13 17-2q7-10 16-1q13 0 13 11q-19 14-43 4Z" fill="#89563f"/><path d="M34 39l9 8m5-12l8 11m5-9l8 10" stroke="#c78654" stroke-width="4" stroke-linecap="round"/><path d="M24 46q0-15 10-12q8 7-1 16" fill="#8aaa74"/>${face.replaceAll('cy="55"','cy="65"').replace('M46 64','M46 73')}`;break;
    case 'chestnut':art=`<rect x="18" y="29" width="64" height="51" rx="14" fill="#e0b47c"/><path d="M18 43h64M23 73h54" stroke="#c28c5d" stroke-width="2"/><path d="M39 26Q35 10 49 13Q65 13 63 27" fill="#80543c"/><path d="M40 21q9 9 23 0" stroke="#ba8552" stroke-width="3" fill="none"/>${face}`;break;
    case 'vine':art=`<path d="M51 83Q42 47 56 14M50 60Q27 63 20 43M49 42Q75 48 81 29" stroke="#819b69" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 31Q17 3 15 31Q18 54 48 43Q67 12 47 8Q30 10 48 31Z" fill="${p}"/><path d="M52 56Q79 28 87 49Q87 70 58 67Q32 85 28 66Q29 51 52 56Z" fill="#b6d3a3"/>${face}`;break;
    case 'cool':art=`<path d="M14 44Q18 84 50 85Q83 83 87 44Z" fill="${p}"/><ellipse cx="50" cy="43" rx="37" ry="13" fill="#dce9dc"/><path d="M30 39q12-16 17 2m3 2q7-18 18-4m-43 6q5 10 14-1m23 0q5 10 14-1" stroke="#f5e8c9" stroke-width="7" fill="none" stroke-linecap="round"/>${face.replaceAll('cy="55"','cy="64"').replace('M46 64','M46 73')}`;break;
    case 'meatball':art=`<path d="M34 29q-15-13-23 1q-10 18 10 27" fill="#cd9a74"/><path d="M69 31q15-14 22 1q8 17-9 25" fill="#cd9a74"/><circle cx="50" cy="52" r="34" fill="${p}"/><path d="M27 32l6-5m12-5l5-2m16 9l5 4m4 34l-4 5m-39 1l-5-2" stroke="#b67d5e" stroke-width="3" stroke-linecap="round"/>${face}`;break;
    case 'flower':art=`<g fill="#f7e9d0"><ellipse cx="49" cy="28" rx="17" ry="26"/><ellipse cx="72" cy="44" rx="17" ry="25" transform="rotate(65 72 44)"/><ellipse cx="64" cy="70" rx="17" ry="25" transform="rotate(140 64 70)"/><ellipse cx="32" cy="68" rx="17" ry="25" transform="rotate(215 32 68)"/><ellipse cx="26" cy="40" rx="17" ry="25" transform="rotate(290 26 40)"/></g><circle cx="49" cy="50" r="19" fill="${p}"/>${face}`;break;
    case 'bird':art=`<path d="M30 60L9 78L28 81" fill="#6d83ad"/><ellipse cx="51" cy="55" rx="29" ry="25" fill="${p}"/><circle cx="65" cy="36" r="20" fill="${p}"/><path d="M82 36l15 7l-15 4" fill="#e8bd81"/><path d="M43 46q-16 23 10 21q19-9-10-21" fill="#d0d9ed"/><circle cx="70" cy="34" r="3" fill="#3e3851"/><circle cx="71" cy="33" r="1" fill="white"/><path d="M48 79l-2 9m13-9l3 8" stroke="#c9a98c" stroke-width="3" stroke-linecap="round"/>`;break;
    case 'crispy':art=`<path d="M23 13l6 5l6-5l7 5l7-5l7 5l7-5l7 5l7-5l-3 73l-8-4l-8 4l-8-4l-8 4l-9-4l-9 4Z" fill="${p}"/><path d="M29 31h42" stroke="#f8dfb4" stroke-width="3"/><rect x="36" y="23" width="7" height="20" rx="3" fill="#f8e5be" transform="rotate(-15 36 23)"/><rect x="51" y="20" width="7" height="23" rx="3" fill="#f8e5be" transform="rotate(10 51 20)"/>${face}`;break;
    case 'wreath':art=`<circle cx="50" cy="50" r="28" fill="none" stroke="#86a07b" stroke-width="14"/>${Array.from({length:7},(_,i)=>{let a=i*Math.PI*2/7;return `<circle cx="${50+29*Math.cos(a)}" cy="${50+29*Math.sin(a)}" r="8" fill="${i%2?'#eed4c7':'#e8dfbd'}"/><circle cx="${50+29*Math.cos(a)}" cy="${50+29*Math.sin(a)}" r="3" fill="#d4b270"/>`}).join('')}${face}`;break;
    case 'chair':art=`<rect x="26" y="13" width="49" height="50" rx="16" fill="${p}"/><path d="M24 55v24m52-24v24M19 77h64" fill="none" stroke="#8d6954" stroke-width="8" stroke-linecap="round"/><path d="M21 53Q6 43 9 64q7 15 17-1m50-11q15-11 15 9q-3 17-17 4" fill="none" stroke="#b18a69" stroke-width="7" stroke-linecap="round"/>${face.replaceAll('cy="55"','cy="37"').replace('M46 64','M46 45')}`;break;
    case 'noodle':art=`<path d="M14 47Q20 86 50 87Q81 85 87 47Z" fill="${p}"/><ellipse cx="50" cy="46" rx="37" ry="14" fill="#86564b"/><path d="M25 44q8-12 14 0t14 0t14 0t10-1M27 49q8-12 14 0t14 0t14 0" stroke="#f0cb89" stroke-width="4" fill="none"/><path d="M58 35l20-30m-11 33l20-30" stroke="#c6a078" stroke-width="4" stroke-linecap="round"/><path d="M23 41l9-5m17 9l5-7" stroke="#9dad73" stroke-width="5"/>${face.replaceAll('cy="55"','cy="65"').replace('M46 64','M46 73')}`;break;
    case 'card':art=`<rect x="12" y="24" width="79" height="54" rx="11" fill="${p}"/><rect x="22" y="34" width="17" height="12" rx="3" fill="#f7dfae"/><path d="M69 34h12M69 40h12M21 68h14m5 0h14m5 0h14" stroke="#a38650" stroke-width="3" stroke-linecap="round"/>${star(67,51,10,'#f7e4bc')}${face}`;break;
    case 'shrimp':art=`<path d="M73 21Q28 5 19 39Q9 68 39 81Q70 92 84 65Q91 47 77 40Q64 39 64 51Q71 61 57 64Q36 65 39 44Q42 32 65 37Z" fill="${p}"/><path d="M23 29l20 10M16 46l22 3M23 66l17-10M41 79l5-16M62 80l-4-15" stroke="#c57a78" stroke-width="2.5"/><path d="M74 23q13-28 20-15M76 28q24-15 22 4" stroke="#e0a397" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="71" cy="25" r="3" fill="#604047"/><path d="M83 66l13-3l-7 13l-5-10" fill="#d48e89"/>`;break;
    case 'pomelo':art=`<path d="M50 11Q16 18 15 54Q13 85 50 87Q86 86 85 54Q84 19 50 11Z" fill="${p}"/><path d="M50 13q-1-17 17-10q-3 15-17 10" fill="#96ac7a"/><path d="M25 59q4 22 25 20" stroke="#eddfad" stroke-width="4" fill="none" stroke-linecap="round"/>${face}`;break;
    case 'honey':art=`<rect x="23" y="28" width="57" height="58" rx="17" fill="${p}"/><rect x="25" y="18" width="53" height="16" rx="5" fill="#b6946b"/><path d="M30 20v11m9-11v11m9-11v11m9-11v11m9-11v11" stroke="#e0c69d" stroke-width="2"/><rect x="30" y="44" width="43" height="31" rx="9" fill="#f1ddb2"/><path d="M78 36l14-23" stroke="#d6bd94" stroke-width="5" stroke-linecap="round"/><path d="M86 13l9 5m-12 0l9 5" stroke="#e3cba5" stroke-width="4"/>${face}`;break;
    case 'fluff':art=`<path d="M29 30Q12-3 31 5Q46 13 43 30M59 29Q63-6 78 4Q89 18 73 36" fill="#f3deeb"/><path d="M30 27Q24 7 32 12M66 28q4-20 8-17" stroke="#d5acc6" stroke-width="5" stroke-linecap="round"/><path d="M21 38Q5 39 17 52Q1 63 20 70Q15 85 34 83Q44 100 55 85Q77 93 78 77Q99 70 83 58Q96 39 77 37Q68 22 55 33Q33 21 30 38Z" fill="${p}"/>${face}`;break;
    case 'glasslamp':art=`<path d="M50 4Q70 8 63 22H37Q29 9 50 4Z" fill="#d4cae8"/><path d="M36 22Q12 38 20 63Q29 83 50 84Q77 84 84 62Q91 38 65 22Z" fill="${p}" opacity=".8"/><path d="M50 23L31 56l19 27l20-27Z" fill="#e5d9f2" opacity=".45"/><path d="M36 22h28M26 71h48M37 85h27" stroke="#e8d8ee" stroke-width="3"/><circle cx="50" cy="51" r="12" fill="#f6e1b0"/>${face}`;break;
    case 'lantern':art=`<rect x="35" y="11" width="31" height="9" rx="4" fill="#e4bf8c"/><ellipse cx="50" cy="49" rx="35" ry="30" fill="${p}"/><ellipse cx="50" cy="49" rx="19" ry="30" fill="none" stroke="#efd0ae" stroke-width="2" opacity=".7"/><path d="M50 19v60" stroke="#efcfb2" stroke-width="2"/><rect x="35" y="78" width="31" height="7" rx="3" fill="#e4bf8c"/><path d="M50 85v12m-6-7v7m12-7v7" stroke="#e4bf8c" stroke-width="3" stroke-linecap="round"/>${face}`;break;
    case 'cat':art=`<path d="M22 37L19 10l24 14M62 24L86 9l-5 32" fill="${p}"/><path d="M26 31l-1-11l11 9m34-1l9-9l-2 13" fill="#dcada8"/><ellipse cx="51" cy="56" rx="35" ry="30" fill="${p}"/><path d="M42 26l4 12m10-12l-3 12M18 46l13 3M18 59l12-1m52-13l-12 4m13 10l-12-1" stroke="#765b4e" stroke-width="4" stroke-linecap="round"/><path d="M45 62l6 4l5-4" fill="#b98683"/>${face}`;break;
    case 'bean':art=`<path d="M30 31Q15-4 32 5Q47 13 42 32M60 32Q64-4 79 5Q90 20 74 37" fill="#f2e9db"/><path d="M29 27q-6-17 2-16m36 16q3-16 7-16" stroke="#dabdc4" stroke-width="5" stroke-linecap="round"/><ellipse cx="51" cy="57" rx="34" ry="29" fill="${p}"/><ellipse cx="51" cy="72" rx="18" ry="9" fill="#d8dfbd"/>${face}`;break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" ${extra}><g stroke-linejoin="round">${art}</g></svg>`;
}

function characterSVG(c,index,context='main') {
  const url=modelAsset(c.model,'.png');
  if(context==='avatar')return `<img class="portrait-image" src="${url}" alt="" width="180" height="200" loading="lazy" decoding="async" fetchpriority="low">`;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(context==='avatar'?'130 60 540 570':'0 0 800 800')+'" aria-hidden="true"><image href="'+url+'" width="800" height="800" preserveAspectRatio="xMidYMid meet"/></svg>';
}

function filteredIndices() {
  return CHARACTERS.map((_,i)=>i).filter(i=>{
    const c=CHARACTERS[i];
    return (filter==='all'||filter===c.gender||(filter==='favorite'&&favorites.has(i)))&&(`${c.name}${c.alias}${c.initials}`.toLowerCase().includes(query));
  });
}
function renderRoster() {
  const indices=filteredIndices();
  $('roster').innerHTML=indices.map(i=>{const c=CHARACTERS[i];return `<button class="roster-card${i===selected?' active':''}" data-index="${i}" style="--card-rgb:${hexRGB(c.color)};--card-color:${c.color}" aria-label="查看${c.name}，${c.alias}${suffix(c)}" aria-pressed="${i===selected}"><span class="avatar">${characterSVG(c,i,'avatar')}</span>${favorites.has(i)?'<span class="card-star">♥</span>':''}<span class="card-name">${c.name}</span><span class="card-alias">${c.alias} · ${c.initials}</span></button>`}).join('');
  $('empty-state').hidden=indices.length>0;
  $('visible-count').textContent=`${indices.length} / 20`;
}
function renderCharacter(index,initial=false) {
  if(spinAnimation){spinAnimation.pause();spinAnimation=null}
  selected=index;
  const c=CHARACTERS[index];
  document.documentElement.style.setProperty('--accent',c.color);
  document.documentElement.style.setProperty('--accent-rgb',hexRGB(c.color));
  const viewer=$('character-model');
  viewer.resetTurntableRotation?.(0);
  $('model-loading').hidden=false;
  viewer.setAttribute('src',modelAsset(c.model,'.glb'));
  viewer.setAttribute('poster',modelAsset(c.model,'.png'));
  viewer.setAttribute('alt',`${c.name} · ${c.alias}${suffix(c)}，可拖动旋转的 3D 手办`);
  viewer.setAttribute('camera-orbit','-12deg 77deg auto');
  $('character-art').setAttribute('aria-label',`${c.name}的${c.alias}${suffix(c)} 3D 手办`);
  $('theme-charm').innerHTML=`${mascot(c)}<span>${c.alias}的信物</span>`;
  $('alias').textContent=c.alias;
  $('real-name').textContent=c.name+suffix(c);
  $('initials').textContent=c.initials;
  $('role-label').textContent=c.role;
  $('profile-number').textContent=`WONDER / ${number(index)}`;
  $('stage-number').textContent=`NO. ${number(index)}`;
  $('tags').innerHTML=c.tags.map(t=>`<span>${t}</span>`).join('');
  $('quote').textContent=c.quote;
  $('description').textContent=c.description;
  $('floating-note').innerHTML=`<span>✦</span> ${c.note}`;
  $('skills').innerHTML=c.skills.map((s,i)=>`<div class="skill-item"><span class="skill-icon">${i?'✧':'✦'}</span><div class="skill-info"><h3>${s[0]}</h3><p>${s[1]}</p></div><span class="skill-marker">${i?'PASSIVE':'ACTIVE'}</span></div>`).join('');
  $('companions').innerHTML=c.friends.map(i=>`<button class="companion-link" data-index="${i}" aria-label="查看同频伙伴${CHARACTERS[i].name}"><span class="companion-art">${mascot(CHARACTERS[i])}</span><span><strong>${CHARACTERS[i].alias}</strong><small>${CHARACTERS[i].name}</small></span></button>`).join('');
  updateFavorite();
  document.querySelectorAll('.roster-card').forEach(el=>{const active=+el.dataset.index===index;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active))});
  $('profile-scroll').scrollTop=0;
  $('mobile-character-select').value=String(index);
  if(!initial&&!motionPaused){$('character-art').classList.remove('entering');void $('character-art').offsetWidth;$('character-art').classList.add('entering');clearTimeout(renderCharacter.timer);renderCharacter.timer=setTimeout(()=>$('character-art').classList.remove('entering'),750)}
  if(!initial) playSound();
}
function updateFavorite() {
  const yes=favorites.has(selected);
  $('favorite').textContent=yes?'♥':'♡';
  $('favorite').setAttribute('aria-pressed',String(yes));
  $('favorite').setAttribute('aria-label',yes?'取消收藏当前角色':'收藏当前角色');
}
function select(index) {renderCharacter(index);if(tourTimer)restartTour()}
function step(direction) {
  const indices=filteredIndices();
  if(!indices.length)return;
  const current=indices.indexOf(selected);
  select(indices[(current+direction+indices.length)%indices.length]);
}
function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('visible'),2700)}
function playSound() {
  if(!soundEnabled)return;
  try{
    audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    audioContext.resume();
    const t=audioContext.currentTime;
    [523.25,783.99,1046.5].forEach((frequency,i)=>{const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.setValueAtTime(0,t+i*.08);gain.gain.linearRampToValueAtTime(.025,t+i*.08+.02);gain.gain.exponentialRampToValueAtTime(.0001,t+i*.08+.6);oscillator.connect(gain).connect(audioContext.destination);oscillator.start(t+i*.08);oscillator.stop(t+i*.08+.65)})
  }catch{soundEnabled=false;toast('当前浏览器暂不支持轻音效')}
}
function restartTour(){clearInterval(tourTimer);tourTimer=setInterval(()=>{if(!document.hidden&&!$('story-dialog').open)step(1)},8500)}
function stopTour(){clearInterval(tourTimer);tourTimer=null;$('tour').setAttribute('aria-pressed','false');$('tour-text').textContent='自动巡游';$('tour-icon').textContent='▷'}

$('roster').addEventListener('click',event=>{const target=event.target.closest('[data-index]');if(target)select(+target.dataset.index)});
$('mobile-character-select').innerHTML=CHARACTERS.map((c,i)=>`<option value="${i}">${c.name} · ${c.alias}${suffix(c)}</option>`).join('');
$('mobile-character-select').addEventListener('change',event=>select(+event.target.value));
$('companions').addEventListener('click',event=>{const target=event.target.closest('[data-index]');if(target)select(+target.dataset.index)});
document.querySelectorAll('.filter').forEach(el=>el.addEventListener('click',()=>{filter=el.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-pressed',String(b===el))});renderRoster()}));
$('search').addEventListener('input',event=>{query=event.target.value.trim().toLowerCase();renderRoster()});
$('favorite').addEventListener('click',()=>{if(favorites.has(selected)){favorites.delete(selected);toast('已从珍藏中移出')}else{favorites.add(selected);toast(`已珍藏「${CHARACTERS[selected].alias}${suffix(CHARACTERS[selected])}」`)}try{localStorage.setItem('wonders-favorites',JSON.stringify([...favorites]))}catch{toast('已收藏；当前浏览器未允许保存到本地')}updateFavorite();renderRoster()});
$('next').addEventListener('click',()=>step(1));$('previous').addEventListener('click',()=>step(-1));
$('random').addEventListener('click',()=>{const indices=filteredIndices().filter(i=>i!==selected);if(indices.length)select(indices[Math.floor(Math.random()*indices.length)]);else toast('试试切换到“全部”，邂逅更多伙伴')});
$('tour').addEventListener('click',()=>{if(tourTimer){stopTour();toast('巡游已暂停')}else{restartTour();$('tour').setAttribute('aria-pressed','true');$('tour-text').textContent='暂停巡游';$('tour-icon').textContent='Ⅱ';toast('巡游开始 · 每 8.5 秒遇见一位伙伴')}});
$('sound-toggle').addEventListener('click',()=>{soundEnabled=!soundEnabled;$('sound-toggle').setAttribute('aria-pressed',String(soundEnabled));$('sound-toggle').setAttribute('aria-label',soundEnabled?'关闭轻音效':'开启轻音效');$('sound-toggle').title=soundEnabled?'关闭轻音效':'开启轻音效';playSound();toast(soundEnabled?'轻音效已开启':'轻音效已关闭')});
function syncMotion(){document.body.classList.toggle('paused',motionPaused);if(motionPaused){if(spinAnimation){spinAnimation.pause();spinAnimation=null}if(window.anime)anime.remove('#character');$('character').style.transform=''}$('motion-toggle').setAttribute('aria-pressed',String(motionPaused));$('motion-toggle').setAttribute('aria-label',motionPaused?'开启动画':'暂停动画');$('motion-toggle').title=motionPaused?'开启动画':'暂停动画'}
$('motion-toggle').addEventListener('click',()=>{motionPaused=!motionPaused;syncMotion();toast(motionPaused?'动画已暂停':'小宇宙重新转动')});
function greet(){
  if(!motionPaused&&window.anime){anime.remove('#character');anime({targets:'#character',translateY:[{value:-25,duration:330,easing:'easeOutQuad'},{value:0,duration:650,easing:'easeOutBounce'}],rotateZ:[{value:-3,duration:200},{value:3,duration:300},{value:0,duration:480}],duration:1000});}
  const art=$('character-art');art.classList.add('greeting');clearTimeout(greet.timer);greet.timer=setTimeout(()=>art.classList.remove('greeting'),1800);toast(CHARACTERS[selected].quote);playSound();
}
$('greet').addEventListener('click',greet);
$('spin').addEventListener('click',()=>{
  const viewer=$('character-model');
  if(!viewer.loaded){toast('伙伴还在赶来，稍等一下就好');return}
  if(motionPaused){toast('先开启动画，再一起转个圈吧');return}
  if(window.anime){if(spinAnimation)spinAnimation.pause();const orbit=viewer.getCameraOrbit();const target={angle:orbit.theta*180/Math.PI};spinAnimation=anime({targets:target,angle:target.angle+360,duration:2400,easing:'easeInOutSine',update:()=>{viewer.cameraOrbit=`${target.angle}deg ${orbit.phi*180/Math.PI}deg ${orbit.radius}m`;viewer.jumpCameraToGoal()},complete:()=>spinAnimation=null})}
});
$('character-model').addEventListener('load',()=>{$('character-model').resetTurntableRotation(0);$('model-loading').hidden=true;$('character-art').classList.remove('model-error')});
$('character-model').addEventListener('error',()=>{$('model-loading').hidden=true;$('character-art').classList.add('model-error');toast('3D 暂时没能显示，已保留角色预览')});
customElements.whenDefined('model-viewer').then(()=>{const tuneQuality=()=>{customElements.get('model-viewer').minimumRenderScale=matchMedia('(max-width: 650px)').matches ? .7 : .9};tuneQuality();matchMedia('(max-width: 650px)').addEventListener('change',tuneQuality)});
$('story').addEventListener('click',()=>{
  const c=CHARACTERS[selected];
  const fantasy=`在星遇的小宇宙里，${c.alias}${suffix(c)}是一位${c.role}。昵称化作一枚专属信物，把这份性格留在身边：${c.tags.join('、')}。`;
  $('story-content').innerHTML=`<div class="dialog-hero"><div class="dialog-art">${characterSVG(c,selected,'dialog')}</div><div><p class="dialog-meta">WONDER ${number(selected)} · ${c.initials}</p><h2>${c.alias}</h2><div class="dialog-subtitle">${c.name} · ${c.role}<br>${c.tags.join(' / ')}</div></div></div><div class="story-body"><p>${c.description}</p><p>${fantasy}</p><p style="color:${c.color}">「${c.quote}」</p></div>`;
  $('story-dialog').showModal();
});
$('close-story').addEventListener('click',()=>$('story-dialog').close());$('story-confirm').addEventListener('click',()=>$('story-dialog').close());
$('story-dialog').addEventListener('click',event=>{if(event.target===$('story-dialog')){const r=$('story-dialog').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)$('story-dialog').close()}});
document.addEventListener('keydown',event=>{
  if(event.target.closest('input,textarea,select')||$('story-dialog').open)return;
  if(event.key==='ArrowRight'){event.preventDefault();step(1)}
  if(event.key==='ArrowLeft'){event.preventDefault();step(-1)}
  if(event.key==='/'){event.preventDefault();$('search').focus()}
});

function wrappedText(text,max=21){const chars=Array.from(text),lines=[];for(let i=0;i<chars.length;i+=max)lines.push(chars.slice(i,i+max).join(''));return lines}
async function exportCard() {
  const c=CHARACTERS[selected],button=$('export'),previous=button.innerHTML;
  button.disabled=true;button.textContent='正在把可爱装进卡片…';
  try{
    const viewer=$('character-model');
    let source;
    if(viewer.loaded)source=await viewer.toBlob({mimeType:'image/png',idealAspect:true});
    else source=await(await fetch(modelAsset(c.model,'.png'))).blob();
    const image=await createImageBitmap(source);
    const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1440;
    const ctx=canvas.getContext('2d');
    const gradient=ctx.createLinearGradient(0,0,1080,1440);gradient.addColorStop(0,'#f9e4ed');gradient.addColorStop(.5,'#e8dcf7');gradient.addColorStop(1,'#fff0df');ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1440);
    ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(36,36,1008,1368,35);ctx.stroke();
    ctx.fillStyle='#9470b0';ctx.font='bold 30px "Microsoft YaHei",sans-serif';ctx.textAlign='left';ctx.fillText('✦ 星遇图鉴',83,107);
    ctx.font='18px "Segoe UI",sans-serif';ctx.textAlign='right';ctx.fillStyle='#b598c5';ctx.fillText('WONDER '+number(selected),995,105);
    const glow=ctx.createRadialGradient(540,520,20,540,520,430);glow.addColorStop(0,'#ffffffb8');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(90,140,900,820);
    const scale=Math.min(910/image.width,790/image.height),width=image.width*scale,height=image.height*scale;ctx.drawImage(image,(1080-width)/2,156+(790-height)/2,width,height);image.close();
    ctx.textAlign='center';ctx.fillStyle='#b18bc6';ctx.font='22px "Microsoft YaHei",sans-serif';ctx.fillText(c.role,540,987);
    ctx.fillStyle='#79548f';ctx.font='bold 65px "Microsoft YaHei",sans-serif';ctx.fillText(c.alias+suffix(c),540,1071);
    ctx.fillStyle='#b08fc0';ctx.font='25px "Microsoft YaHei",sans-serif';ctx.fillText(c.name+' · '+c.initials,540,1123);
    ctx.font='24px "Microsoft YaHei",sans-serif';ctx.fillStyle='#a180b2';wrappedText(c.quote,28).forEach((line,i)=>ctx.fillText(line,540,1194+i*38));
    ctx.font='21px "Microsoft YaHei",sans-serif';ctx.fillStyle='#b09bbd';wrappedText(c.description,36).slice(0,3).forEach((line,i)=>ctx.fillText(line,540,1267+i*33));
    ctx.font='14px "Segoe UI",sans-serif';ctx.fillStyle='#bda3ca';ctx.fillText('EVERY ORDINARY NAME, AN EXTRAORDINARY WONDER.',540,1374);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Card export unavailable');
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=`星遇图鉴-${c.name}-${c.alias}${suffix(c)}.png`;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);toast('角色卡已保存 · 可以直接分享给朋友');
  }catch(error){console.error('Card export failed',error);toast('卡片暂时没有保存成功，请等角色加载后再试一次')}
  finally{button.disabled=false;button.innerHTML=previous}
}
$('export').addEventListener('click',exportCard);

function initUniverse(){
  const canvas=$('universe'),ctx=canvas.getContext('2d');if(!ctx)return;
  const stars=Array.from({length:95},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.15+.25,phase:Math.random()*6.28,speed:Math.random()*.5+.2}));
  let w=0,h=0,last=0,shootStart=0;
  function resize(){w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw(performance.now(),true)}
  function draw(now,force=false){
    if(!force&&(now-last<40||document.hidden||motionPaused)){requestAnimationFrame(draw);return}
    last=now;ctx.clearRect(0,0,w,h);
    for(const s of stars){const alpha=.14+(Math.sin(now*.0007*s.speed+s.phase)+1)*.16;ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(212,199,242,${alpha})`;ctx.fill()}
    if(!motionPaused){const cycle=now%14000;if(cycle<1300){const progress=cycle/1300;const x=w*.9-progress*w*.3,y=h*.04+progress*h*.24;const gradient=ctx.createLinearGradient(x,y,x+100,y-60);gradient.addColorStop(0,'rgba(216,195,252,.45)');gradient.addColorStop(1,'rgba(216,195,252,0)');ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+100,y-60);ctx.strokeStyle=gradient;ctx.lineWidth=1.2;ctx.stroke()}}
    if(!force)requestAnimationFrame(draw);
  }
  resize();addEventListener('resize',resize,{passive:true});requestAnimationFrame(draw);
}

syncMotion();renderRoster();renderCharacter(18,true);initUniverse();
window.WondersApp={characters:CHARACTERS,select:select,getSelected:()=>selected,getFavorites:()=>[...favorites]};
