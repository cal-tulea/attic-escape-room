{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- the hunt ----------
 a answer, k index of its gold letter, m [top caption, bottom caption], d drawing, c clue, h hints, w shown when right, ok other spellings */
const rooms=[
{n:'Mystic Falls',word:'KLAUS',lock:'The Original hybrid. Half vampire, half werewolf, fully dramatic. Who?',won:'He keeps his brothers and sisters in boxes. Go and look.',goal:'Klaus keeps his whole family in one of these. Find it in the room.',scrap:'HT',spot:'coffin',
 q:[
 {a:'DAMON',k:1,d:'love',m:['Hello,','brother'],c:'Which Salvatore says it, usually right before ruining the day?',h:['Not Stefan.','Dark hair, leather jacket, bad decisions.'],w:'And the day was ruined.'},
 {a:'ELENA',k:1,d:'elena',m:['Plot twist','____\'s a vampire'],c:'She drowned, and then she got hungry. Who?',h:['Her brother is Jeremy.','Surname Gilbert.'],w:'And the show was never the same.'},
 {a:'KURTOS',ok:['KURTOSH'],k:0,d:'kurtos',m:['Damon wanted','one more ____'],c:'Eats humans. Asked for this instead.',h:['Hungarian and sweet.','A chimney you can eat. ____ kalács.'],w:'Even vampires have a sweet tooth.'},
 {a:'STEFAN',k:0,d:'pled',m:['The cosiest blanket','has ____ on it'],c:'Whose face is on the blanket?',h:['The one who is love.','Elena is shouting it right now.'],w:'Limited edition. Machine washable.'},
 {a:'BULGARIA',k:1,d:'kath',m:['Katerina Petrova','from where?'],c:'Before she was Katherine Pierce, where was she from?',h:['A country on the Black Sea.','Capital: Sofia.'],w:'She did not go back often.'}]},
{n:'The kill room',word:'TABLE',lock:'It has four legs, and in this room everything happens on it.',won:'Correct. Now find where he hides his trophies.',goal:'He hides the blood slides in something that keeps Miami cool. Find it.',scrap:'PAR',spot:'ac',
 q:[
 {a:'BUTLER',k:0,d:'badge',m:['Hi, my name is','Kyle ____'],c:'The family man alias.',h:['He used it to get close to a killer.','He would also open the door and bring you tea.'],w:'Nobody checked his ID. Not once.'},
 {a:'DOAKES',k:4,d:'doakes',m:['SURPRISE','____ MENTIONED'],c:'He never trusted the lab guy. Who?',h:['The only one who knew.','Sergeant James ____.'],w:'All capitals, as he deserves.'},
 {a:'DEBRA',ok:['DEB'],k:4,d:'deb',m:['Every sentence','contains a swear word'],c:'Dexter\'s sister. Full first name.',h:['Officer, then detective, then lieutenant Morgan.','Deb, for short.'],w:'She would love your vocabulary.'},
 {a:'SLICE OF LIFE',k:1,d:'boat',m:['Nothing suspicious','about this boat'],c:'What is written on the back of it? Three words.',h:['A pun about cutting.','____ of life.'],w:'Subtle, Dexter.'},
 {a:'TRINITY',k:0,d:'trinity',m:['Suburban dad','by day'],c:'Season four. What do they call this killer?',h:['He always kills in threes.','Father, Son and Holy Spirit.'],w:'The best season. No discussion.'}]},
{n:'The Mentalist\'s attic',word:'SMILE',lock:'Red John paints one on the wall. Every time.',won:'You solved it faster than the CBI. One scrap is where Jane pretends to sleep.',goal:'Find the place where Patrick Jane pretends to sleep.',scrap:'MID',spot:'couch',
 q:[
 {a:'LISBON',k:0,d:'jisbon',m:['Seven seasons','just kiss already'],c:'Jane and who?',h:['She is the boss.','Also the capital of Portugal.'],w:'Seven seasons of waiting. Worth it.'},
 {a:'TEA',k:1,d:'tea',m:['Solves murders','powered by this'],c:'What is in Jane\'s cup?',h:['Not coffee.','Three letters, turquoise cup.'],w:'Three letters, one personality.'},
 {a:'CHARMING',k:4,d:'jane',m:['Reads your mind','steals your sandwich'],c:'What Jane is, right up until he accuses you of murder. Eight letters.',h:['An adjective. Also a type of prince.','Prince ____.'],w:'And annoyingly right.'},
 {a:'KIRKLAND',k:1,d:'kirk',m:['Definitely works for','Red John'],c:'Which suspicious man in a suit?',h:['Bob, from Homeland Security.','Also a Costco brand.'],w:'Everybody in this show is suspicious, to be fair.'},
 {a:'SIX',k:0,d:'smiley',m:['Red John is','revealed in season ____'],c:'In letters, please.',h:['There are seven seasons. Not the last.','Half a dozen.'],w:'Sorry if that was a spoiler.'}]},
{n:'Horror cinema',word:'TYLER',lock:'A film about a club nobody may talk about. Brad Pitt\'s first name in it?',won:'We just broke rule number one. He sells something pink. Find it.',goal:'Tyler makes it, sells it and puts it on the poster. It is pink. Find it.',scrap:'TY',spot:'soap',
 q:[
 {a:'BRAD PITT',k:6,d:'brad',m:['What\'s in','the box?'],c:'Seven, 1995. Which actor is asking?',h:['Two words. Also in Troy and Fury.','Ocean\'s Eleven, the one who is always eating.'],w:'Nobody recovered from that box.'},
 {a:'PSYCHO',k:2,d:'shower',m:['Just a normal','relaxing shower'],c:'Hitchcock, 1960. Name the film.',h:['The Bates Motel.','Norman says hello, and so does his mother.'],w:'Baths only from now on.'},
 {a:'LAMBS',ok:['THELAMBS'],k:0,d:'lamb',m:['The silence','of the ____'],c:'Hannibal Lecter recommends it, with a nice Chianti.',h:['Baby sheep.','The one in the picture.'],w:'They have stopped screaming.'},
 {a:'FRANKENSTEIN',k:5,d:'frank',m:['Made a friend','out of spare parts'],c:'Not the monster. The doctor. Who?',h:['Mary Shelley wrote him.','Victor ____.'],w:'The monster never got a name. Rude.'},
 {a:'HORRORS',k:2,d:'ghost',m:['The ____ are chasing you','but you are faster'],c:'One word for everything in this cinema.',h:['Plural of a film genre.','Starts with H, ends with S.'],w:'You are faster. Remember that.'}]},
{n:'The travel room',word:'PARIS',lock:'A city with a very tall tower that everybody photographs.',won:'Pack your bags. The last scrap is under something you have been standing on.',goal:'It is flat, round and in the middle of the floor. Look under it.',scrap:'NIG',spot:'rug',
 q:[
 {a:'SOLDIER',k:4,d:'war',m:['Finally home','said the ____'],c:'Who wears this helmet?',h:['Somebody in the army.','Seven letters, starts with S.'],w:'Home in time for dinner.'},
 {a:'MUSHROOMS',k:2,d:'shroom',m:['Cannot come','picking ____'],c:'What is in the basket?',h:['They grow after rain.','Some of them are poisonous.'],w:'The best excuse in the forest.'},
 {a:'SHAKESPEARE',k:9,d:'bard',m:['To be or','not to be'],c:'Who wrote that?',h:['Hamlet, Macbeth, a lot of drama.','William.'],w:'Still on every reading list.'},
 {a:'WATERLOO',k:1,d:'napoleon',m:['____','was a bad day'],c:'An ABBA song, a Belgian town, and a bad day for this man.',h:['Napoleon lost here.','It won Eurovision in 1974.'],w:'Now it is stuck in your head.'},
 {a:'AIRPORT',k:3,d:'plane',m:['5 am at the','____'],c:'Where do you go to catch one of these?',h:['Security, gates, expensive water.','Air plus port.'],w:'You are three hours early. Well done.'}]}];
const disco={n:'The afterparty',q:[]},roomOf=n=>n>4?disco:rooms[n];
const neon=[['Who invited the skeleton','Robin','He invited himself','Sam'],['Is this song about soup','Sam','Every song is about soup','Robin'],['I dance like a folding chair','Robin','A very brave folding chair','Sam'],
 ['One more song','Sam'],['The floor is glowing','Robin'],['I came for the cake','Sam','There is cake?','Robin'],['My socks are at the wrong party','Robin'],['I only know one dance move','Sam'],['Tell the moon we are busy','Robin'],
 ['The snowman is overdressed','Sam'],['Nobody touch the big button','Robin']];
const lines=['“I practised this in the kitchen”','“These are my serious dancing boots”','“Is the ball getting lower?”','“I was told there would be snacks”','“My other cape is at the cleaners”','“I have been awake since 1864”','“Spin me again”','“This is my cardio”'];
const eggs={cake:['The cake','Two layers, six candles, zero calories, because it is made of cylinders. Make a wish.'],boots:['The boots','They have walked through every room in this attic and would like to sit down.'],gifts:['For you','No peeking until you have finished the last room.'],camera:['Action','Smile. The director says this take is the one.']};
const FINAL='MIDNIGHTPARTY';
const wrong=['Nope.','Bold guess.','The raven is laughing at you.','So close. Not really.','The ghost knew that one.'];
const fresh=()=>({in:0,ok:[],won:[],sc:[],at:0,end:0});
let S=fresh();try{S={...S,...JSON.parse(localStorage.attic||'{}')}}catch(e){}
const save=()=>{try{localStorage.attic=JSON.stringify(S)}catch(e){}};
const norm=t=>t.normalize('NFD').replace(/[^a-z]/gi,'').toUpperCase(),has=(r,i)=>S.ok.includes(r+'-'+i),L=q=>norm(q.a)[q.k];
/* ---------- sound, all made here ---------- */
let AC,out,amb=[],quiet=false;try{quiet=localStorage.atticmute=='1'}catch(e){}
const tone=(f,t=0,d=.4,o={})=>{if(!AC)return;const a=AC.currentTime+t,g=AC.createGain(),s=AC.createOscillator();s.type=o.type||'sine';s.frequency.setValueAtTime(f,a);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,a+d);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(o.v||.15,a+(o.at||.01));g.gain.exponentialRampToValueAtTime(.0001,a+d);s.connect(g).connect(out);s.start(a);s.stop(a+d+.05)};
const hiss=(t=0,d=.4,f=900,v=.15,q=1,to)=>{if(!AC)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=AC.createBufferSource(),l=AC.createBiquadFilter(),g=AC.createGain(),a=AC.currentTime+t;s.buffer=b;l.type='bandpass';l.frequency.setValueAtTime(f,a);if(to)l.frequency.exponentialRampToValueAtTime(to,a+d);l.Q.value=q;g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(v,a+d*.25);g.gain.exponentialRampToValueAtTime(.0001,a+d);s.connect(l).connect(g).connect(out);s.start(a)};
const fx={good(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.6,{v:.12,type:'triangle'}))},bad(){tone(150,0,.35,{to:80,type:'sawtooth',v:.1})},open(){hiss(0,.22,2600,.12)},
 win(){[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.11,1.1,{v:.12,type:'triangle'}))},
 door(){for(let i=0;i<9;i++)tone(170+Math.random()*130,i*.09,.12,{type:'sawtooth',v:.045,to:140+Math.random()*190});tone(65,.95,.5,{v:.4,to:38});hiss(.95,.18,300,.3)},
 crow(){for(let i=0;i<3;i++){tone(620,i*.34,.24,{type:'sawtooth',v:.05,to:430});hiss(i*.34,.22,1300,.1,3)}},
 heart(){tone(58,0,.2,{v:.4,to:40});tone(52,.24,.24,{v:.32,to:36})},stab(){for(let i=0;i<5;i++)[1480,1568].forEach(f=>tone(f,i*.2,.18,{type:'sawtooth',v:.035}))},
 step(){hiss(0,.09,170,.32,1.5);hiss(.02,.05,900,.03)},drip(){tone(900,0,.11,{to:1700,v:.09})},tick(){hiss(0,.035,3200,.14,4)},cat(){tone(520,0,.16,{to:880,v:.09,type:'triangle',at:.04});tone(880,.15,.42,{to:430,v:.09,type:'triangle',at:.03})},pop(){hiss(0,.07,1800,.3,.7);tone(420,0,.09,{to:90,v:.2})}};
const ambience=[
 ()=>{hiss(0,4,420,.09,.8,260);fx.heart();if(Math.random()<.25)fx.crow()},
 ()=>{[73,73,87,65].forEach((f,i)=>tone(f,i*.9,.8,{v:.2,type:'triangle'}));tone(294,1.8,1.4,{v:.03});if(Math.random()<.6)fx.drip()},
 ()=>{for(let i=0;i<4;i++)setTimeout(()=>fx.tick(),i*1000);[262,330,392].forEach(f=>tone(f/2,0,3.8,{v:.035,at:1.2}))},
 ()=>{tone(49,0,4,{v:.18,at:1,type:'triangle'});tone(52,0,4,{v:.12,at:1.6});if(Math.random()<.22)fx.stab();else hiss(1,2.5,700,.05,3,200)},
 ()=>{const m=[[392,0],[392,.35],[440,.55],[392,1.1],[523,1.65],[494,2.2]],n=[[392,0],[392,.35],[440,.55],[392,1.1],[587,1.65],[523,2.2]];(Math.floor(Date.now()/4000)%2?n:m).forEach(([f,t])=>tone(f*2,t,.9,{v:.05,type:'triangle'}))},
 ()=>{const ch=[[220,262,330],[175,220,262],[131*2,330,392],[196,247,294]],bs=[110,87.300,130.800,98],alt=Math.floor(Date.now()/4000)%2;for(let i=0;i<8;i++){const t=i*.5,c=i>>1;tone(135,t,.2,{to:44,v:.42});if(i%2)hiss(t,.13,1700,.16,.8);hiss(t+.25,.05,7500,.09,2);hiss(t+.375,.03,8500,.04,2);tone(bs[c],t,.16,{type:'sawtooth',v:.07});tone(bs[c]*2,t+.25,.16,{type:'sawtooth',v:.06});for(const f of ch[c])tone(f*2,t+.25,.15,{type:'square',v:.016});}(alt?[880,784,659,784,880,1047,988,784]:[659,659,784,659,1047,988,784,659]).forEach((f,i)=>tone(f,i*.5+(i%2?.125:0),.3,{type:'triangle',v:.055}))}];
let ambT;const playRoom=()=>{clearInterval(ambT);if(!AC)return;const f=()=>{if(!quiet&&!document.hidden)ambience[S.at]()};f();ambT=setInterval(f,4000)};
const wake=()=>{if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)();out=AC.createGain();out.gain.value=quiet?0:.8;out.connect(AC.destination);playRoom()}catch(e){AC=null}};
const muteIcon=()=>{$('#mute').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${quiet?'<path d="m17 9 5 6M22 9l-5 6"/>':'<path d="M16.5 9q2 3 0 6M19.5 6.500q4 5.500 0 11"/>'}</svg>`;$('#mute').setAttribute('aria-pressed',quiet)};
$('#mute').onclick=()=>{quiet=!quiet;wake();if(out)out.gain.value=quiet?0:.8;try{localStorage.atticmute=quiet?'1':'0'}catch(e){}muteIcon()};muteIcon();
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
/* ---------- meme pictures ---------- */
const N=512;
function pic(q){
 const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');
 const bg=(a,b)=>{const l=g.createLinearGradient(0,0,0,N);l.addColorStop(0,a);l.addColorStop(1,b);g.fillStyle=l;g.fillRect(0,0,N,N)};
 const E=(x,y,rx,ry,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,r,0,7);g.fill()};
 const R=(x,y,w,h,f,r=0)=>{g.fillStyle=f;g.beginPath();r?g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h):g.rect(x,y,w,h);g.fill()};
 const P=(d,f,s,w=6)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(p)}};
 /* one character maker: hair 'short','up','long','curl','bun','bald' */
 const who=(x,y,z,o)=>{g.save();g.translate(x,y);g.scale(z,z);const s=o.skin||'#f0c6a4',h=o.hair||'#2a1712';
  if(o.style=='long')P('M-74-20Q-84-104 0-108 84-104 74-20L88 96H40V0H-40V96H-88Z',h);
  if(o.style=='curl'){for(const [a,b] of [[-70,-30],[-78,10],[-74,50],[70,-30],[78,10],[74,50],[-66,84],[66,84]])E(a,b,27,27,h)}
  P('M-116 210Q-112 104-34 94H34Q112 104 116 210Z',o.coat||'#1c1c22');P('M-28 60H28V100L0 134-28 100Z',o.neck||s);if(o.shirt)P('M-34 95 0 210 34 95 0 136Z',o.shirt);if(o.tie)P('M-9 128H9L14 200 0 214-14 200Z',o.tie);if(o.coat&&!o.plain)P('M-34 95-8 200M34 95 8 200',null,'#0005',7);
  E(0,0,62,76,s);P('M14-74Q62-60 62 2 60 60 8 76 46 40 40 0 38-50 14-74Z','#0000001c');E(-62,6,10,16,s);E(62,6,10,16,s);
  if(o.style=='short')P('M-66-6Q-76-92 0-94 76-92 66-6 58-44 36-54-10-34-46-52-60-34-66-6Z',h);
  if(o.style=='up')P('M-66-6Q-74-66-52-84L-46-112-20-98 0-126 20-100 46-114 50-84Q74-66 66-6 58-42 38-52 0-40-38-52-60-34-66-6Z',h);
  if(o.style=='wave')P('M-66 0Q-84-92-16-98 50-116 70-54 76-20 66 0 62-34 40-54 4-24-40-46-62-30-66 0Z',h);
  if(o.style=='long'||o.style=='curl')P('M-64 0Q-76-88 0-92 76-88 64 0 58-46 0-64-58-46-64 0Z',h);
  if(o.style=='flat')P('M-66-20V-80H66V-20L52-44 36-28 18-46 0-28-18-46-36-28-52-44Z',h);
  const by=o.mad?-10:-22;P(o.mad?`M-44-26-14-12M44-26 14-12`:`M-42 ${by}Q-28 ${by-9}-14 ${by}M14 ${by}Q28 ${by-9} 42 ${by}`,null,o.brow||h,8);
  if(o.shades){R(-52,-10,46,30,'#7a1620',9);R(6,-10,46,30,'#7a1620',9);P('M-8 0H8',null,'#d8a93c',5);P('M-44-2-30 12M14-2 28 12',null,'#ffffff80',4)}else{E(-27,4,12,o.wide?14:9,'#fff');E(27,4,12,o.wide?14:9,'#fff');E(-25,4,6,7,o.eye||'#2b1a14');E(29,4,6,7,o.eye||'#2b1a14')}
  P('M2 10 8 30-3 32',null,'#00000040',4);
  if(o.mouth=='fangs'){E(0,49,22,13,'#5b0b18');P('M-13 40-8 56-3 40ZM3 40 8 56 13 40Z','#fff')}else if(o.mouth=='yell')E(0,50,20,17,'#5b0b18');else if(o.mouth=='smile')P('M-22 44Q0 66 22 42',null,'#7a2a2a',6);else if(o.mouth=='smirk')P('M-16 50Q6 54 22 40',null,'#7a2a2a',6);else P('M-17 50H17',null,'#7a2a2a',6);
  if(o.stubble)P('M-46 34Q0 96 46 34 30 76 0 76-30 76-46 34Z','#3a201830');g.restore()};
 const damon={hair:'#120d10',style:'wave',coat:'#17151a',shirt:'#050506',eye:'#4c9fd6',mouth:'smirk'},stef={hair:'#7a5330',style:'up',coat:'#37424d',mad:1},jane={hair:'#dcb055',style:'wave',coat:'#5b6470',shirt:'#c9dcec',mouth:'smile',eye:'#3f8f8a'},dex={hair:'#8a5a34',style:'short',coat:'#4c5a42',neck:'#f0c6a4',plain:1};
 ({love(){bg('#3c5a55','#12211f');E(256,150,96,96,'#e9e3c8');who(134,250,1.02,stef);who(384,250,1.02,damon)},
 elena(){bg('#26405e','#0c1522');E(400,120,58,58,'#f4e6b8');who(256,258,1.28,{hair:'#3a2017',style:'long',coat:'#6e1626',plain:1,mouth:'fangs',wide:1,eye:'#a80f22'})},
 kurtos(){bg('#f0c27a','#b05a2c');who(180,262,1.12,damon);g.save();g.translate(388,270);g.rotate(.16);R(-48,-126,96,250,'#b8692b',18);for(let i=0;i<7;i++)P(`M-48 ${-96+i*34}Q0 ${-76+i*34} 48 ${-106+i*34}`,null,'#7c3f16',9);E(0,-126,48,17,'#e7b36c');E(0,-126,28,9,'#6d3512');for(let i=0;i<30;i++)R(-42+(i*37%84),-104+(i*53%216),5,5,'#fff6dc');g.restore()},
 pled(){bg('#5b7fa3','#33506d');g.save();g.translate(256,256);g.rotate(-.05);R(-178,-160,356,330,'#7e2136',10);for(let i=0;i<6;i++){R(-178,-150+i*58,356,8,'#a54a5c');R(-168+i*64,-160,8,330,'#a54a5c')}for(let i=0;i<18;i++)R(-172+i*20,170,7,24,'#e6d3b8');who(0,-10,.98,stef);g.restore()},
 kath(){bg('#7a1026','#1d0409');who(256,256,1.24,{hair:'#1f100d',style:'curl',coat:'#0d0d10',mouth:'smirk',eye:'#3a2012'});E(256,404,13,16,'#3a67c9')},
 badge(){bg('#a8d5d3','#4f9793');who(170,262,1.05,{...dex,mouth:'smile'});g.save();g.translate(382,280);g.rotate(.08);R(-86,-64,172,140,'#fff',12);R(-86,-64,172,46,'#c22535',12);g.fillStyle='#fff';g.font='400 27px Anton,Impact,sans-serif';g.textAlign='center';g.fillText('HELLO',0,-30);g.fillStyle='#222';g.font='700 40px "Bodoni Moda",serif';g.fillText('Kyle',0,34);g.restore()},
 doakes(){bg('#f2a43a','#b43a1c');for(let i=0;i<14;i++){g.save();g.translate(256,256);g.rotate(i*.449);P('M0 0-26-420H26Z','#ffd27a66');g.restore()}who(256,262,1.34,{skin:'#6b4028',hair:'#170d08',style:'bald',coat:'#23252c',shirt:'#e9e4da',tie:'#7a1b2b',mad:1,mouth:'smile',wide:1})},
 deb(){bg('#8fc3dd','#3d6f92');who(200,268,1.16,{hair:'#5a3421',style:'long',coat:'#e9ecef',plain:1,mad:1,mouth:'yell'});R(312,112,172,96,'#fff',20);P('M340 200 312 244 378 204Z','#fff');g.fillStyle='#8e1b32';g.font='400 54px Anton,Impact,sans-serif';g.textAlign='center';g.fillText('#@%&!',398,180)},
 boat(){bg('#152a4d','#0a1428');E(388,118,40,40,'#f5e9c4');R(0,330,N,182,'#0d3352');for(let i=0;i<7;i++)P(`M${i*80-20} 372q20-16 40 0t40 0`,null,'#2f6f97',5);P('M70 296H440L396 376H118Z','#f3f1ea');P('M118 376 104 350H424L396 376Z','#a81f33');P('M170 296V226H318L352 296Z','#d9dde0');R(186,240,52,34,'#28384a');R(250,240,52,34,'#28384a');for(let i=0;i<3;i++)P(`M${372+i*26} 294v-30q8-12 16 0v30Z`,'#16181c')},
 trinity(){bg('#d9c9a8','#8b7a55');R(300,190,190,180,'#f3ead6');P('M284 196 396 112 508 196Z','#8c4532');R(370,280,50,90,'#6b3b2a');who(160,266,1.08,{skin:'#eebf9e',hair:'#b9b4aa',style:'short',coat:'#7d8c6e',shirt:'#f4efe3',mouth:'smile'});g.save();g.translate(286,330);g.rotate(.4);R(-8,-60,16,130,'#8a5a34');R(-38,-84,76,34,'#5c6067',5);g.restore()},
 jisbon(){bg('#f3cf8e','#c9683f');who(152,262,1.06,jane);who(364,272,1,{hair:'#241511',style:'long',coat:'#33373f',shirt:'#e9e3da',mouth:'smirk',eye:'#3f7a50'});P('M256 122q-20-26-36-6-8 18 36 46 44-28 36-46-16-20-36 6Z','#b3203a')},
 tea(){bg('#cfe4dd','#7aa89c');E(256,382,170,26,'#e9f4f0');E(256,374,130,18,'#4f9a96');P('M136 236H376Q372 372 256 376 140 372 136 236Z','#57aaa6');P('M370 262q66-10 60 40-8 44-76 38',null,'#57aaa6',18);E(256,238,120,24,'#3c8380');E(256,240,106,18,'#a4602c');for(const x of [206,256,306])P(`M${x} 206q-22-28 0-52t0-48`,null,'#ffffffb0',9)},
 jane(){bg('#7fb0a5','#2f5a55');who(256,262,1.3,jane);for(const [x,y] of [[84,170],[430,150],[438,330],[70,340]])P(`M${x} ${y-24}l7 17 17 7-17 7-7 17-7-17-17-7 17-7Z`,'#ffe9a8')},
 kirk(){bg('#5a6470','#20262d');P('M0 0H512V512H0Z',null);for(let i=0;i<9;i++)R(0,i*58,N,6,'#ffffff12');who(256,264,1.26,{skin:'#ecc3a2',hair:'#4b3324',style:'short',coat:'#14171c',shirt:'#f2f2f2',tie:'#9b1a2c',mad:1});g.fillStyle='#c2203a';g.font='700 96px "Bodoni Moda",serif';g.fillText('?',410,220)},
 smiley(){bg('#e9e2d2','#c9bda4');P('M256 122a134 134 0 1 0 4 0',null,'#a5101f',25);E(208,214,17,24,'#a5101f');E(306,214,17,24,'#a5101f');P('M182 288Q256 372 332 284',null,'#a5101f',23);for(const [x,l] of [[182,70],[332,86],[256,64],[208,48],[136,60]])P(`M${x} 300v${l}`,null,'#a5101f',9)},
 brad(){bg('#e3b567','#8a5a24');P('M0 330Q256 300 512 330V512H0Z','#a5773a');who(176,256,1.12,{skin:'#edbd95',hair:'#8a6236',style:'up',coat:'#4a3326',shirt:'#f1ece0',tie:'#33536b',mouth:'yell',wide:1,stubble:1});P('M306 262 392 232 484 262 398 296Z','#d8a566');P('M306 262 398 296V412L306 372Z','#b98246');P('M484 262 398 296V412L484 372Z','#9c6a35');P('M344 249 440 279',null,'#efe2c0',9)},
 shower(){bg('#dfe8ea','#9fb2b8');for(let i=0;i<9;i++)R(i*58,86,30,426,'#ffffff80');R(0,76,N,12,'#7d8a90');g.globalAlpha=.75;who(250,280,1.2,{skin:'#2a2f33',hair:'#1b1f22',style:'bun',coat:'#22272b',eye:'#fff'});E(250,164,36,28,'#1b1f22');g.globalAlpha=1;P('M392 330 372 178 404 122 416 322Z','#d7dde0','#4a5358',4);R(384,318,38,84,'#33231c',8)},
 lamb(){bg('#9cc7a4','#476b50');for(const [x,y] of [[160,250],[210,210],[270,200],[330,220],[360,270],[330,320],[260,335],[190,320],[260,265]])E(x,y,60,54,'#fbf7ee');for(const x of [196,236,300,336])R(x,350,17,60,'#3a2c2a');E(142,240,46,56,'#3a2c2a');E(96,220,24,11,'#3a2c2a',-.4);E(186,212,24,11,'#3a2c2a',.4);E(128,232,8,9,'#fff');E(156,232,8,9,'#fff');E(128,234,4,5,'#000');E(156,234,4,5,'#000');P('M118 268H166M126 260v16M142 260v16M158 260v16',null,'#d9a9a0',5)},
 frank(){bg('#3b2a5a','#120a20');P('M70 80 120 170 90 176 140 270',null,'#ffe27a',9);who(256,262,1.3,{skin:'#8fb56a',hair:'#15110f',style:'flat',coat:'#2b2320',brow:'#15110f',mad:1});P('M176 176 226 186M190 166v24M208 170v24',null,'#3d5a2a',6);R(158,300,26,17,'#8d949b');R(328,300,26,17,'#8d949b')},
 ghost(){bg('#3a3f63','#0d0f1d');P('M250 360V190Q258 96 340 96 424 96 430 190V370L400 344 370 374 340 344 310 374 280 344Z','#eef0fa');E(314,192,14,22,'#1a1c2c');E(370,192,14,22,'#1a1c2c');E(342,246,22,28,'#1a1c2c');E(130,250,26,28,'#f0c6a4');P('M104 250Q100 210 134 214 164 214 158 236 130 230 124 258 114 300 96 290Z','#3a2017');P('M130 280 120 350 160 400M120 350 84 396M130 296 176 320M130 296 92 326',null,'#c2203a',17);P('M36 280H76M26 320H66M36 360H66',null,'#ffffff70',6)},
 war(){bg('#f0c987','#b86a4a');who(150,262,1.02,{hair:'#8a5a34',style:'long',coat:'#a5202c',plain:1,mouth:'smile'});who(366,268,1.02,{hair:'#4a2c1c',style:'long',coat:'#5c6b3e',mouth:'flat',wide:1});P('M286 214Q290 132 366 130 442 132 446 214Q366 190 286 214Z','#4c5a34','#36421f',5);P('M256 150q-18-22-32-4-6 16 32 40 38-24 32-40-14-18-32 4Z','#b3203a')},
 shroom(){bg('#a9cf9a','#3f6b45');for(const x of [40,130,390,470])P(`M${x} 90 ${x-52} 270H${x+52}Z`,'#2f5a3a');const m=(x,y,z,c)=>{R(x-20*z,y,40*z,80*z,'#f4e6cd',14*z);P(`M${x-70*z} ${y+8}Q${x} ${y-110*z} ${x+70*z} ${y+8}Z`,c);E(x-24*z,y-24*z,8*z,8*z,'#fff');E(x+20*z,y-34*z,10*z,10*z,'#fff')};m(180,300,1.2,'#a5673a');m(330,320,1,'#c2392f');m(256,250,1.35,'#8a5030');P('M110 340H402L370 432H142Z','#c98f4e');for(let i=0;i<4;i++)P(`M${118+i*6} ${358+i*20}H${394-i*6}`,null,'#9a6630',5);P('M120 342Q256 170 392 342',null,'#9a6630',10)},
 bard(){bg('#d8c08c','#7a5a34');who(256,250,1.24,{skin:'#eebf9e',hair:'#4a2f1d',style:'bald',coat:'#1d1a22',plain:1,mouth:'smirk',stubble:1});P('M178 200Q160 300 196 330M334 200Q352 300 316 330',null,'#4a2f1d',26);for(let i=0;i<9;i++)E(168+i*22,350+Math.sin(i*.39)*16,19,24,i%2?'#fff':'#e8e2d6');P('M236 304Q256 292 276 304M256 322v18',null,'#4a2f1d',7);P('M400 340Q470 230 460 130 390 190 392 330Z','#f6f1e4','#8c7f6a',4)},
 napoleon(){bg('#4a78a8','#1c3352');E(400,120,48,48,'#ffe9a8');who(256,270,1.2,{hair:'#2b1a12',style:'short',coat:'#22315c',shirt:'#f4efe3',mad:1});P('M112 206Q140 100 256 92 372 100 400 206 330 164 256 166 182 164 112 206Z','#15151d','#e9b95c',6);E(256,136,15,15,'#c2203a');E(256,136,7,7,'#fff');P('M108 396h54M350 396h54',null,'#e9b95c',14)},
 solo(){who(256,132,.98,q.p);const c=q.p.coat;R(166,300,180,120,c,26);R(182,392,68,112,'#1a1a24',14);R(262,392,68,112,'#1a1a24',14);P('M182 328 84 244 96 150',null,c,36);P('M330 328 428 262 430 164',null,c,36);E(96,138,22,22,q.p.skin||'#f0c6a4');E(430,150,22,22,q.p.skin||'#f0c6a4')},
 plane(){bg('#1c2c55','#6b5b86');for(let i=0;i<20;i++)E(i*97%N,(i*61)%240,2.500,2.500,'#fff');g.save();g.translate(270,250);g.rotate(-.2);E(0,0,190,38,'#eef0f4');P('M-20 0 60 130H100L70 0ZM-10-10 50-90H80L60-10Z','#c3c9d6');P('M-176-6-210-86H-172L-120-20Z','#b3203a');for(let i=0;i<8;i++)E(-90+i*28,-8,8,9,'#33476f');g.restore();}
 })[q.d]();if(q.d=='solo')return c;
 g.textAlign='center';g.lineJoin='round';const cap=(t,y,up)=>{t=t.toUpperCase();let z=58;do{g.font=`400 ${z}px Anton,Impact,sans-serif`;z-=2}while(g.measureText(t).width>484);g.strokeStyle='#000';g.lineWidth=11;g.fillStyle='#fff';g.strokeText(t,256,y);g.fillText(t,256,y)};cap(q.m[0],68);cap(q.m[1],490);
 return c;
}
/* ---------- 3D ---------- */
const T=window.THREE,stage=$('#stage');let RD=10,anim=[],obs=[],doorLeaf=null,boo=-1e9,ren,sc,cam,grp,hits=[],flick=[],W=10,H=6,aim={x:0,y:0},look={x:0,y:0},base=9,hot=null,live=false;
const canv=new Map();const art=q=>{if(!canv.has(q))canv.set(q,pic(q));return canv.get(q)};
if(T)try{ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio||1,1.5));ren.outputEncoding=T.sRGBEncoding;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;stage.prepend(ren.domElement);sc=new T.Scene();cam=new T.PerspectiveCamera(48,1,.1,60);live=true}catch(e){live=false}
const mat=(c,o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:.75,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear();return m};
let force=0;
function build(){
 if(!live)return;const r=force||stage.clientWidth/Math.max(1,stage.clientHeight),n=S.at,walk3=!force||n==5,wide=walk3||r>1.05,R=roomOf(n);cam.fov=walk3?(r>1?62:78):48;
 cam.aspect=r;H=walk3?5.2:wide?6:Math.min(9.6,Math.max(7,6/r));W=walk3?12:wide?Math.min(12.500,H*r*.97):6;
 if(grp){sc.remove(grp);grp.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}})}
 grp=new T.Group();sc.add(grp);hits=[];flick=[];hot=null;const D=walk3?10:6.500;RD=D;anim=[];obs=[];
 const add=(g,m,x,y,z,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||grp).add(o);return o};
 const box=(w,h,d,c,x,y,z,p,o)=>add(new T.BoxGeometry(w,h,d),mat(c,o),x,y,z,p);
 const cyl=(a,b,h,c,x,y,z,p,o,s=24)=>add(new T.CylinderGeometry(a,b,h,s),mat(c,o),x,y,z,p);
 const ball=(s,c,x,y,z,p,o)=>add(new T.SphereGeometry(s,24,18),mat(c,o),x,y,z,p);
 const glow=(c,x,y,z,i,d,f)=>{const l=new T.PointLight(c,i,d,2);l.position.set(x,y,z);grp.add(l);if(f)flick.push([l,i]);return l};
 const G=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);grp.add(g);return g};
 const pal=[['#4a1524','#2c1512','#1a080d'],['#b9cfcf','#7f9797','#8fa5a5'],['#7d5a3a','#4a3020','#3c2819'],['#321a49','#1c0f24','#150b1e'],['#8a2438','#6b3f28','#5b1525'],['#2a1046','#0d0716','#0b0512']][n];
 /* wallpaper */
 const wp=document.createElement('canvas');wp.width=wp.height=256;const w=wp.getContext('2d');w.fillStyle=pal[0];w.fillRect(0,0,256,256);
 if(n==1){w.strokeStyle='#8fa8a8';w.lineWidth=5;for(let i=0;i<=4;i++){w.strokeRect(i*64,-5,64,270);w.strokeRect(-5,i*64,270,64)}}
 else if(n==2){for(let i=0;i<4;i++){w.fillStyle=i%2?'#714f31':'#85613f';w.fillRect(i*64,0,64,256);w.fillStyle='#0003';w.fillRect(i*64,0,3,256)}}
 else{w.fillStyle='#ffffff12';for(let i=0;i<4;i++)for(let j=0;j<4;j++){w.beginPath();w.ellipse(i*64+(j%2?32:0),j*64+32,11,23,0,0,7);w.fill();w.beginPath();w.arc(i*64+(j%2?32:0),j*64+64,5,0,7);w.fill()}}
 const tex=(a,b)=>{const t=new T.CanvasTexture(wp);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(a,b);return t};
 const wall=(a,b,x,y,z,ry)=>{const o=add(new T.PlaneGeometry(a,b),mat('#ffffff',{map:tex(a/2,b/2),roughness:.9}),x,y,z);o.rotation.y=ry;return o};
 wall(W,H,0,H/2,0,0);wall(D,H,-W/2,H/2,D/2,Math.PI/2);wall(D,H,W/2,H/2,D/2,-Math.PI/2);
 add(new T.PlaneGeometry(W,D),mat(pal[1],{roughness:.45}),0,0,D/2).rotation.x=-Math.PI/2;add(new T.PlaneGeometry(W,D),mat(pal[2]),0,H,D/2).rotation.x=Math.PI/2;
 if(n!=1){box(W,.24,.12,'#e9b95c',0,.12,.06);box(W,.14,.16,'#e9b95c',0,H-.1,.08)}
 if(n!=1&&n!=3)for(let i=1;i<9;i++)box(W,.012,.025,'#120806',0,.004,i*.75).castShadow=false;
 /* lights */
 sc.background=new T.Color(pal[2]).convertSRGBToLinear();grp.add(new T.HemisphereLight('#fff1dd','#3a1a20',[1.05,1.15,1.2,1.05,1.25,.7][n]));
 const sp=new T.SpotLight(['#ffd9a8','#f2ffff','#ffe2b0','#cbb4ff','#ffe0b0','#ff9de0'][n],n==5?.7:1.35,30,.95,.6,1);sp.position.set(walk3?1:W*.2,H-.2,walk3?D-1:D+2.500);if(walk3)sp.angle=1.1;sp.target.position.set(0,H*.4,0);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.002;grp.add(sp,sp.target);
 /* christmas lights on every wall */
 const cs=['#ff5a4d','#ffd36b','#5fd08a','#6db7ff'],k=wide?26:17;for(let i=0;i<k;i++){const u=i/(k-1),x=(u-.5)*W*.97,y=H-.32-Math.abs(Math.sin(u*Math.PI*4))*.26;const b=ball(.065,cs[i%4],x,y,.22,null,{emissive:cs[i%4],emissiveIntensity:.9});b.castShadow=false;flick.push([b.material,.9,i])}
 const tree=(x,z,s)=>{const g=G(x,0,z);g.scale.setScalar(s);cyl(.12,.15,.5,'#5b3423',0,.25,0,g);[[.95,1,.95],[.75,.95,1.500],[.52,.85,2.050]].forEach(([a,h,y])=>add(new T.ConeGeometry(a,h,20),mat('#1f5a3f'),0,y,0,g));for(let i=0;i<20;i++){const a=i*2.4,y=.62+i*.088,q=.93-(y-.5)*.42;ball(.062,cs[i%4],Math.cos(a)*q,y,Math.sin(a)*q,g,{emissive:cs[i%4],emissiveIntensity:.55})}ball(.12,'#ffd36b',0,2.550,0,g,{emissive:'#ffd36b',emissiveIntensity:1})};
 const spot=(g,id)=>{g.userData.act=()=>find(id);g.userData.s=g.scale.x;g.userData.id=id;hits.push(g);return g};
 const E=W/2;
 /* props */
 if(n==0){
  tree(-E+1.050,1.100,wide?1:.85);
  const c=G(wide?.2:.5,0,1.500);const sh=new T.Shape();[[-1.250,-.32],[-.6,-.5],[1.250,-.3],[1.250,.3],[-.6,.5],[-1.250,.32]].forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));const eg=h=>new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:true,bevelSize:.04,bevelThickness:.03,bevelSegments:2});
  const b=add(eg(.5),mat('#4b2314',{roughness:.35}),0,.32,0,c);b.rotation.x=-Math.PI/2;const l=add(eg(.1),mat('#6b3420',{roughness:.3}),0,.88,0,c);l.rotation.x=-Math.PI/2;box(.8,.03,.1,'#e9b95c',-.35,1.050,0,c,{metalness:.6,roughness:.3});box(.1,.03,.42,'#e9b95c',-.45,1.050,0,c,{metalness:.6,roughness:.3});box(.2,.3,.7,'#2a130c',-.8,.15,0,c);box(.2,.3,.6,'#2a130c',.8,.15,0,c);c.rotation.y=.12;if(!wide)c.scale.setScalar(.85);spot(c,'coffin');
  const cd=(x,z,h)=>{cyl(.17,.2,.06,'#b58a3a',x,.03,z,null,{metalness:.7,roughness:.3});cyl(.07,.08,h,'#f3e8d0',x,h/2+.05,z);const f=ball(.07,'#ffd27a',x,h+.17,z,null,{emissive:'#ffb040',emissiveIntensity:1.500});f.scale.y=1.8;f.castShadow=false;glow('#ff9d45',x,h+.4,z,.9,5,1)};cd(E-.6,1,1.500);cd(E-1.050,1.600,1);cd(-E+2.200,2.300,.7);
  const cr=G(wide?1.200:1.300,wide?1.080:.95,1.500);ball(.17,'#0d0d12',0,.17,0,cr).scale.set(1,.9,1.500);ball(.11,'#0d0d12',0,.36,.2,cr);const bk=add(new T.ConeGeometry(.045,.18,8),mat('#d99b32'),0,.35,.37,cr);bk.rotation.x=Math.PI/2;ball(.018,'#ff3030',.07,.4,.27,cr,{emissive:'#ff0000'});cr.rotation.y=.5;cr.userData.id='crow';cr.userData.act=()=>fx.crow();cr.userData.s=1;hits.push(cr)}
 if(n==1){
  tree(E-.95,.95,wide?.9:.75);const t=G(wide?-.3:-.5,0,1.700);box(2.700,.12,.95,'#d9dfe0',0,1,0,t,{metalness:.7,roughness:.25});for(const x of [-1.150,1.150])for(const z of [-.36,.36])cyl(.045,.045,1,'#9aa5a8',x,.5,z,t,{metalness:.8,roughness:.3});
  const bd=add(new T.CylinderGeometry(.3,.26,2.100,20),mat('#e8f4f6',{transparent:true,opacity:.62,roughness:.1}),0,1.330,0,t);bd.rotation.z=Math.PI/2;ball(.25,'#c9883f',-1.050,1.330,0,t);for(const x of [-.6,0,.6])box(.12,.03,.7,'#ffffff',x,1.640,0,t,{transparent:true,opacity:.7});if(!wide)t.scale.setScalar(.8);
  for(const s of [-1,1]){const p=add(new T.PlaneGeometry(2.300,H*.97,14,1),mat('#e9fbff',{transparent:true,opacity:.2,roughness:.05,side:T.DoubleSide,depthWrite:false}),s*(E-.55),H/2,3.100);p.rotation.y=s*.9;const a=p.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*7)*.12);p.castShadow=false}
  const a=G(walk3?5.150:wide?E-2.700:1.100,walk3?3.350:1.950,.24);box(1.500,.62,.42,'#f2f0e8',0,0,0,a);for(let i=0;i<5;i++)box(1.300,.035,.02,'#8f9a9a',0,.17-i*.085,.22,a);ball(.03,'#50d487',.62,-.23,.22,a,{emissive:'#50d487',emissiveIntensity:1});if(!wide)a.scale.setScalar(.85);spot(a,'ac');
  const dn=G(wide?-E+1.200:-1.900,0,wide?2.300:3);box(1,.7,.8,'#e8ecec',0,.35,0,dn);box(.8,.06,.6,'#f4b8c4',0,.74,0,dn);[['#f08aa5',-.2,-.1],['#7c4526',.17,-.12],['#f3d08a',0,.15]].forEach(([c,x,z])=>{const o=add(new T.TorusGeometry(.13,.065,12,24),mat(c),x,.84,z,dn);o.rotation.x=Math.PI/2});
  box(.5,.02,.32,'#a5101f',wide?1.700:1.300,.012,2.600,null,{roughness:.1});cyl(.22,.22,.015,'#a5101f',wide?2.050:1.600,.01,2.850,null,{roughness:.1})}
 if(n==2){
  tree(E-1,1.050,wide?1:.8);const c=G(wide?-.6:-.6,0,1.600);box(2.900,.42,1.100,'#8a5a30',0,.46,0,c,{roughness:.4});box(2.900,.85,.3,'#7a4c26',0,1,-.45,c,{roughness:.4});for(const s of [-1,1]){const o=box(.3,.78,1.150,'#7a4c26',s*1.450,.62,0,c,{roughness:.4});}for(const s of [-.7,.7])box(1.300,.16,.9,'#9c6a3a',s,.74,.06,c,{roughness:.4});for(const x of [-1.300,1.300])cyl(.05,.05,.26,'#2a1a10',x,.13,.4,c);if(!wide)c.scale.setScalar(.85);spot(c,'couch');
  const tb=G(wide?1.700:1.350,0,2.400);cyl(.5,.5,.06,'#5b3a22',0,.8,0,tb);cyl(.05,.05,.8,'#3a2415',0,.4,0,tb);cyl(.28,.28,.03,'#4f9a96',0,.85,0,tb);cyl(.17,.11,.2,'#57aaa6',0,.96,0,tb);cyl(.15,.15,.01,'#a4602c',0,1.062,0,tb);
  const z=G(wide?-E+.62:-2.450,0,.55);if(wide){box(.95,2.200,.8,'#6d7a72',0,1.100,0,z);for(let i=0;i<4;i++){box(.82,.46,.03,'#7f8d84',0,.32+i*.52,.41,z);box(.24,.05,.05,'#d9d2c0',0,.36+i*.52,.44,z)}}
  const sm=G(0,wide?2.350:3,.06),rd=mat('#b0101f',{roughness:.3});if(wide&&!walk3){const o=new T.Mesh(new T.TorusGeometry(.46,.05,10,40),rd);sm.add(o);for(const x of [-.16,.16])ball(.055,'#b0101f',x,.13,0,sm);const m=new T.Mesh(new T.TorusGeometry(.25,.045,10,24,Math.PI),rd);m.rotation.z=Math.PI;m.position.y=-.05;sm.add(m);sm.position.x=1.500;sm.position.y=1.900}
  glow('#ffcf80',E-1.500,3,2,.7,7)}
 if(n==3){
  tree(-E+.95,.9,wide?.95:.75);for(let r=0;r<2;r++)for(let i=0;i<(wide?6:3);i++){const s=G((i-(wide?2.500:1))*(wide?1.250:1.350)+(wide?.6:.1),0,(walk3?4.300:2.300)+r*1.500);box(.95,.2,.8,'#8e1226',0,.5,0,s);box(.95,1,.2,'#a5182e',0,.95,.42,s);box(.12,.5,.8,'#2a0b12',-.54,.55,0,s);box(.12,.5,.8,'#2a0b12',.54,.55,0,s);s.scale.setScalar(.8)}
  const p=G(E-1,0,1.100);p.scale.setScalar(wide?1:.8);const pk=ball(.55,'#e8761f',0,.48,0,p);pk.scale.y=.8;for(let i=0;i<8;i++){const o=ball(.3,'#dd6a17',Math.cos(i*.785)*.32,.46,Math.sin(i*.785)*.32,p);o.scale.y=1.350}cyl(.05,.08,.25,'#476b2f',0,1,0,p);for(const s of [-1,1]){const e=add(new T.ConeGeometry(.1,.17,3),new T.MeshBasicMaterial({color:'#ffd75a'}),s*.19,.6,.6,p)}box(.42,.08,.05,'#ffd75a',0,.33,.63,p,{emissive:'#ffc030',emissiveIntensity:1});glow('#ff8a2a',E-1,1,2,1,5,1);
  const s=G(wide?.4:.1,wide?1.120:1.150,1.050);box(1.150,.36,.62,'#f57fa8',0,.18,0,s,{roughness:.25});box(.8,.03,.34,'#ff9fc0',0,.37,0,s);box(1.500,1.050,.9,'#24132e',0,-.55,0,s);spot(s,'soap');glow('#ffb0d0',wide?.4:.1,2,2,.4,3);
  const co=add(new T.ConeGeometry(1.700,5.500,28,1,true),new T.MeshBasicMaterial({color:'#cbb4ff',transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}),0,H*.62,3);co.rotation.x=-1.400;co.castShadow=false;co.receiveShadow=false}
 if(n==4){
  tree(-E+1.050,1,wide?1.050:.85);const r=G(wide?.3:.35,.02,1.900);const rg=cyl(1.500,1.500,.05,'#a5713f',0,0,0,r);rg.scale.z=.62;const r2=cyl(1.250,1.250,.055,'#f6ead7',0,.005,0,r);r2.scale.z=.6;const r3=cyl(1,1,.06,'#1f4a37',0,.01,0,r);r3.scale.z=.58;if(!wide)r.scale.setScalar(.9);spot(r,'rug');
  const t=G(E-1.250,0,1.200);box(1.500,.95,.62,'#9c5a2c',0,.5,0,t,{roughness:.5});box(1.540,.09,.66,'#5b3118',0,.55,0,t);for(const x of [-.5,.5])box(.12,1,.66,'#5b3118',x,.5,0,t);box(1.100,.5,.5,'#2f6b6b',0,1.230,0,t);box(.3,.07,.07,'#e9b95c',0,1.520,0,t);if(!wide)t.scale.setScalar(.8);
  const f=G(E-1.250,wide?1.550:1.240,1.300);ball(.24,'#3b3a42',.12,.17,0,f).scale.set(1.350,.85,.9);ball(.16,'#3b3a42',-.2,.36,.06,f);for(const s of [-1,1]){add(new T.ConeGeometry(.055,.13,4),mat('#3b3a42'),-.2+s*.09,.53,.05,f);ball(.03,'#ffd75a',-.2+s*.06,.38,.2,f,{emissive:'#ffc030',emissiveIntensity:.7})}ball(.022,'#e58aa0',-.2,.33,.22,f);const tl=add(new T.TorusGeometry(.16,.035,8,16,Math.PI*1.200),mat('#3b3a42'),.46,.2,0,f);f.userData={id:'cat',now:1,s:1,act:()=>fx.cat()};hits.push(f);
  const egg=(g,id)=>{g.userData={id,s:g.scale.x,act:()=>showEgg(id)};hits.push(g)};
  const ck=G(wide?-4.100:-1.900,0,wide?3.050:3.300);cyl(.62,.62,.07,'#6b3a22',0,.9,0,ck);cyl(.07,.1,.9,'#4a2716',0,.45,0,ck);cyl(.36,.4,.05,'#4a2716',0,.03,0,ck);cyl(.44,.44,.26,'#f8dfe4',0,1.060,0,ck);cyl(.31,.31,.24,'#fff6ec',0,1.310,0,ck);for(let i=0;i<14;i++)ball(.045,'#c2203a',Math.cos(i*.449)*.41,1.200,Math.sin(i*.449)*.41,ck);for(let i=0;i<6;i++){const x=Math.cos(i*1.047)*.2,z=Math.sin(i*1.047)*.2;cyl(.018,.018,.2,['#8e1b32','#1f4a37','#e9b95c'][i%3],x,1.530,z,ck);const m=ball(.032,'#ffd27a',x,1.670,z,ck,{emissive:'#ffb040',emissiveIntensity:1.500});m.scale.y=1.700;m.castShadow=false}egg(ck,'cake');glow('#ffb45a',ck.position.x,2.100,ck.position.z,.7,4,1);
  const bt=G(wide?-1.750:-1,0,.75);  for(const s of [0,1]){const b=new T.Group();b.position.set(s*.42,0,s*.12);bt.add(b);box(.26,.75,.3,'#3a2018',0,.42,0,b);box(.28,.2,.56,'#3a2018',0,.12,.13,b);box(.3,.05,.6,'#120a08',0,.025,.13,b);b.rotation.y=.25-s*.3}{const m=new T.Mesh(new T.BoxGeometry(1,.95,.8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.position.set(.21,.48,.06);bt.add(m)}egg(bt,'boots');
  if(walk3){const gf=G(4.700,0,3.300);[[.9,.6,'#8e1b32','#e9b95c',0,0],[.7,.5,'#1f4a37','#f6ead7',.05,.6],[.45,.4,'#e9b95c','#8e1b32',-.05,1.100],[.6,.45,'#f6ead7','#8e1b32',-.85,0]].forEach(([a,h,c,k,x,y])=>{box(a,h,a,c,x,y+h/2,0,gf);box(.1,h+.01,a+.01,k,x,y+h/2,0,gf);box(a+.01,h+.01,.1,k,x,y+h/2,0,gf);ball(.09,k,x,y+h+.05,0,gf)});gf.rotation.y=-.4;egg(gf,'gifts');
   const cm=G(-4.300,0,7);for(let i=0;i<3;i++){const l=cyl(.03,.03,1.600,'#2a2a30',Math.cos(i*2.094)*.25,.76,Math.sin(i*2.094)*.25,cm);l.rotation.set(-Math.sin(i*2.094)*.32,0,Math.cos(i*2.094)*.32)}box(.55,.38,.4,'#23232b',0,1.720,0,cm);cyl(.14,.16,.3,'#101014',.38,1.720,0,cm).rotation.z=Math.PI/2;for(const x of [-.14,.16])cyl(.17,.17,.07,'#3a3a44',x,2.050,0,cm).rotation.x=Math.PI/2;ball(.03,'#ff3030',-.2,1.830,.21,cm,{emissive:'#ff0000'});{const m=new T.Mesh(new T.BoxGeometry(1,2.150,1),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));m.position.y=1.080;cm.add(m)}cm.rotation.y=.5;egg(cm,'camera');
   ['#c2203a','#e9b95c','#2f7a55','#f08aa5','#6db7ff','#c2203a'].forEach((c,i)=>{const b=G(4.300+(i%3)*.42,2.700+(i%2)*.45+(i>2?.35:0),6.300+(i>2?.4:0));const m=ball(.27,c,0,0,0,b,{roughness:.2});m.scale.y=1.180;cyl(.006,.006,2.200,'#f6ead7',0,-1.400,0,b);b.userData={id:'balloon'+i,now:1,s:1,act:()=>{fx.pop();b.visible=false;setTimeout(()=>b.visible=true,3000)}};hits.push(b);const y=b.position.y;anim.push(t=>{b.position.y=y+Math.sin(t/900+i)*.07})});
   [...'PARTY TIME!!'].forEach((ch,i)=>{if(ch==' ')return;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=['#8e1b32','#1f4a37','#e9b95c'][i%3];g.beginPath();g.moveTo(0,0);g.lineTo(128,0);g.lineTo(64,128);g.fill();g.fillStyle=i%3==2?'#33101a':'#fff';g.font='700 58px "Bodoni Moda",serif';g.textAlign='center';g.fillText(ch,64,56);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry(.72,.72),new T.MeshBasicMaterial({map:t,transparent:true}));const u=i/11*2-1;m.position.set(u*4.300,4.250+u*u*.45,4.200);grp.add(m)})}
  glow('#ffb766',0,3,3,.7,9)}
 /* framed memes */
 const fw=walk3?2.450:wide?Math.min(2.050,W/5.750):1.640;R.q.forEach((q,i)=>{const g=G(0,0,.12);
  if(walk3){const side=i==0?-1:i==4?1:0;if(side){g.position.set(side*(E-.12),2.650,5);g.rotation.y=-side*Math.PI/2}else g.position.set((i-2)*2.950,2.950,.12)}else if(wide){g.position.x=(i-2)*(W/5.150);g.position.y=H-1.720+(i%2?.12:-.12);if(i==0||i==4){g.rotation.y=i?-.3:.3;g.position.z=.45}}else{g.position.x=i<3?(i-1)*1.920:(i-3.500)*2.050;g.position.y=H-(i<3?1.560:3.550)}
  const o=S.ok.includes(n+'-'+i);box(fw+.2,fw+.2,.12,o?'#2f7a55':'#d9a544',0,0,0,g,{metalness:.55,roughness:.35});const t=new T.CanvasTexture(art(q));t.encoding=T.sRGBEncoding;t.anisotropy=4;const p=new T.Mesh(new T.PlaneGeometry(fw,fw),new T.MeshBasicMaterial({map:t,color:o?'#8a8a8a':'#f2f2f2'}));p.position.z=.068;g.add(p);
  if(o){const lc=document.createElement('canvas');lc.width=lc.height=128;const x=lc.getContext('2d');x.fillStyle='#e9b95c';x.fillRect(0,0,128,128);x.fillStyle='#33101a';x.font='700 82px "Bodoni Moda",Georgia,serif';x.textAlign='center';x.fillText(L(q),64,93);const lt=new T.CanvasTexture(lc);lt.encoding=T.sRGBEncoding;const b=new T.Mesh(new T.CircleGeometry(fw*.3,32),new T.MeshBasicMaterial({map:lt}));b.position.z=.1;g.add(b)}
  g.userData.id=''+i;g.userData.act=()=>clue(i);g.userData.s=1;hits.push(g)});

 if(walk3){
  const back=wall(W,H,0,H/2,D,Math.PI);box(W,.24,.12,n==1?'#8f9a9a':'#e9b95c',0,.12,D-.06);
  for(const s of [-1,1]){box(.12,.24,D,n==1?'#8f9a9a':'#e9b95c',s*(E-.06),.12,D/2);for(let i=0;i<15;i++){const b=ball(.06,cs[i%4],s*(E-.2),H-.32-Math.abs(Math.sin(i/14*Math.PI*3))*.26,.5+i*.64,null,{emissive:cs[i%4],emissiveIntensity:.9});b.castShadow=false;flick.push([b.material,.9,i])}}
  const lamp=glow('#ffe0b8',0,H-.5,D-3,.75,12);cyl(.03,.03,.5,'#2a1a10',0,H-.25,D-3);const lb=ball(.17,'#fff0cf',0,H-.55,D-3,null,{emissive:'#ffdf9a',emissiveIntensity:1});lb.castShadow=false;
  /* the door you came in by, and leave by */
  const dr=G(0,0,D-.1);box(2,3.500,.14,'#e9b95c',0,1.750,.02,dr);const hinge=new T.Group();hinge.position.set(.8,0,-.08);dr.add(hinge);const leaf=box(1.600,3.200,.12,n==1?'#7d8c8c':n==5?'#6a1f6e':'#1f4a37',-.8,1.600,0,hinge,{roughness:.4});for(const y of [.85,2.350])box(1.100,1.050,.05,n==1?'#93a3a3':'#2a6049',-.8,y,-.07,hinge);ball(.09,'#e9b95c',-1.420,1.500,-.13,hinge,{metalness:.7,roughness:.25});
  const wr=add(new T.TorusGeometry(.36,.11,10,26),mat('#2f7a4a'),-.8,2.350,-.16,hinge);for(let i=0;i<9;i++)ball(.055,i%2?'#d42a3c':'#e9b95c',-.8+Math.cos(i*.7)*.37,2.350+Math.sin(i*.7)*.37,-.26,hinge);
  dr.userData={id:'door',act:()=>n==5?letter():S.sc.includes(n)?(n<4?walk(n+1):front()):note('Locked',`<div class="card">${S.won.includes(n)?R.goal:'It wants five gold letters first. Look at the pictures.'}</div>`),s:1};hits.push(dr);doorLeaf=hinge;if(S.sc.includes(n))glow('#ffd98a',0,2,D-1.200,n==5?.3:1.300,5);
  /* a sign or poster, drawn as text */
  const sign=(x,y,z,ry,w,h,lines,bg,ink,font='700 54px "Bodoni Moda",serif')=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,c.height);g.strokeStyle=ink;g.lineWidth=8;g.strokeRect(16,16,480,c.height-32);g.fillStyle=ink;g.textAlign='center';const lh=c.height/(lines.length+1);lines.forEach((t,i)=>{let z=+font.match(/(\d+)px/)[1];do{g.font=font.replace(/\d+px/,z+'px');z-=2}while(g.measureText(t).width>440);g.fillText(t,256,lh*(i+1)+z/3)});const q=G(x,y,z);q.rotation.y=ry;box(w+.14,h+.14,.08,'#5b3118',0,0,0,q);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.8}));p.position.z=.05;q.add(p);return q};
  const L_=Math.PI/2,big='400 74px Anton,Impact,sans-serif';
  /* window with snow, on the right wall */
  const wn=G(E-.08,2.750,8);wn.rotation.y=-L_;box(1.900,2.300,.1,'#f6ead7',0,0,0,wn);const ni=new T.Mesh(new T.PlaneGeometry(1.600,2),new T.MeshBasicMaterial({color:new T.Color('#16294d').convertSRGBToLinear()}));ni.position.z=.06;wn.add(ni);const mo=new T.Mesh(new T.CircleGeometry(.24,28),new T.MeshBasicMaterial({color:'#fff3cf'}));mo.position.set(.4,.6,.065);wn.add(mo);
  const dots=(k,p,f,col,sz,op,pos)=>{const a=new Float32Array(k*3);for(let i=0;i<k;i++)f(a,i);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.Points(g,new T.PointsMaterial({color:col,size:sz,transparent:true,opacity:op,depthWrite:false}));p.add(m);return m};
  const sn=dots(70,wn,(a,i)=>{a[i*3]=(Math.random()-.5)*1.550;a[i*3+1]=(Math.random()-.5)*1.950;a[i*3+2]=.075},'#ffffff',.045,.95);anim.push((t,d)=>{const a=sn.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-d*(.18+i%5*.05);if(y<-.98)y=.98;a.setY(i,y)}a.needsUpdate=true});
  box(.05,2.050,.05,'#f6ead7',0,0,.1,wn);box(1.650,.05,.05,'#f6ead7',0,0,.1,wn);box(2.100,.1,.35,'#f6ead7',0,-1.200,.14,wn);glow('#8fb4ff',E-1,2.800,8,.45,5);
  /* dust in the air */
  const du=dots(130,grp,(a,i)=>{a[i*3]=(Math.random()-.5)*W;a[i*3+1]=Math.random()*H;a[i*3+2]=Math.random()*D},['#ffcf9a','#ffffff','#ffe2ae','#c9a8ff','#ffd9a0','#ffffff'][n],.028,.55);anim.push(t=>{du.position.y=Math.sin(t/4000)*.18;du.position.x=Math.sin(t/5600)*.25});
  if(n==0){sc.fog=new T.FogExp2(new T.Color('#2a0d14').convertSRGBToLinear(),.035);
   const f=G(-3.900,0,D-.45);box(2.500,2.100,.7,'#6d5a52',0,1.050,.05,f);box(1.500,1.300,.1,'#0c0504',0,.75,-.32,f);box(2.900,.16,.95,'#3b2016',0,2.150,0,f);for(const x of [-.3,.3])box(.9,.16,.2,'#4b2b17',0,.2,-.42,f).rotation.z=x*.3;for(let i=0;i<7;i++){const m=add(new T.ConeGeometry(.13,.6,9),new T.MeshBasicMaterial({color:new T.Color(i%2?'#ffb02e':'#ff6a1f').convertSRGBToLinear()}),-.48+i*.16,.5,-.42,f);m.castShadow=false;anim.push(t=>{m.scale.y=calm?1:.8+.45*Math.abs(Math.sin(t/140+i*2))})}glow('#ff7a2a',-3.900,1.100,D-1.600,1.700,7,1);
   ['#8e1b32','#1f4a37','#8e1b32'].forEach((c,i)=>{box(.24,.5,.1,c,-.7+i*.7,1.800,-.52,f);box(.3,.14,.12,'#f6ead7',-.7+i*.7,2.020,-.52,f);box(.2,.16,.2,c,-.7+i*.7,1.560,-.58,f)});
   sign(3.600,2.700,D-.06,Math.PI,2.200,1.500,['Welcome to','Mystic Falls','Mind the brothers'],'#1f4a37','#f6ead7');sign(-E+.06,2.700,8,L_,1.500,1.900,['Vampires','must be','invited in'],'#f1e2c4','#5b1525')}
  else sc.fog=n==3?new T.FogExp2(new T.Color('#150b1e').convertSRGBToLinear(),.05):null;
  if(n==1){sign(-3.900,2.800,D-.06,Math.PI,2.600,1.700,['Miami Metro','Homicide','Donuts on Fridays'],'#12395a','#ffffff');sign(-E+.06,2.700,8,L_,1.700,1.900,['Code','of','Harry','Don\'t get caught'],'#f4efe3','#a5101f');const k=G(3.900,0,D-.6);box(2.300,.9,.8,'#dfe6e6',0,.45,0,k);for(let i=0;i<6;i++){cyl(.1,.1,.34,['#d9463e','#4f9a96','#e9b95c'][i%3],-.85+i*.34,1.070,0,k,{transparent:true,opacity:.75,roughness:.1});}}
  if(n==2){const rj=G(-3.700,2.750,D-.05),rd=mat('#a5101f',{roughness:.25});rj.rotation.y=Math.PI;const m=(g,x,y,q=0)=>{const o=new T.Mesh(g,rd);o.position.set(x,y,.02);o.rotation.z=q;rj.add(o)};m(new T.TorusGeometry(1.150,.085,10,44),0,0);m(new T.SphereGeometry(.14,16,12),-.4,.32);m(new T.SphereGeometry(.14,16,12),.4,.32);m(new T.TorusGeometry(.64,.075,10,30,Math.PI),0,-.1,Math.PI);[-.55,-.2,.25,.62].forEach((x,i)=>m(new T.CylinderGeometry(.035,.02,.5+i%2*.35,8),x,-.95-i%2*.15));
   sign(3.700,2.750,D-.06,Math.PI,2.700,1.900,['Red John suspects','1. Everyone','2. That one guy','3. Definitely the FBI'],'#c99a5b','#3a1a10');sign(-E+.06,2.700,8,L_,1.700,1.900,['Do not','wake','Jane'],'#f4efe3','#2f5a55')}
  if(n==3){sign(-3.700,2.750,D-.06,Math.PI,2,2.500,['TONIGHT','THE','HORRORS','you are faster'],'#8e1226','#ffe9a8',big);sign(-E+.06,2.750,8,L_,1.700,2.200,['RULE','NUMBER','ONE','shhh'],'#f57fa8','#24132e',big);
   const gh=G(4.200,.35,D-1.400);const wh={roughness:.9,emissive:'#8f8fc0',emissiveIntensity:.35};ball(.5,'#f2f2fb',0,1.700,0,gh,wh);add(new T.CylinderGeometry(.5,.72,1.500,22),mat('#f2f2fb',wh),0,.95,0,gh);for(const x of [-.17,.17])ball(.085,'#14142a',x,1.780,-.44,gh);ball(.12,'#14142a',0,1.500,-.47,gh).scale.y=1.400;gh.userData={id:'ghost',s:1,act:()=>{fx.stab();boo=performance.now()}};hits.push(gh);anim.push(t=>{gh.position.y=.35+Math.sin(t/700)*.14;gh.rotation.y=Math.atan2(gh.position.x-me.x,gh.position.z-me.z);const u=(performance.now()-boo)/900;gh.scale.setScalar(u<1?1+Math.sin(u*Math.PI)*.8:1)})}
  if(n==4){sc.fog=null;[['Lisbon','bring','good shoes'],['Oslo','bring','two coats'],['Kyoto','bring','a camera']].forEach((l,i)=>{const q=sign([-4.700,-2.500,2.500][i],2.800+(i%2)*.2,D-.06,Math.PI,1.800,1.350,l,['#d98a5a','#f1d08a','#8fb8cf'][i],'#3a1a20');q.rotation.z=(i-1)*.06});sign(4.700,2.700,D-.06,Math.PI,1.700,1.900,['Wanted','The cat','for stealing','dinner'],'#f1e2c4','#8e1b32');sign(-E+.06,2.700,8,L_,1.700,1.900,['Travellers','welcome','wipe your feet'],'#1f4a37','#f6ead7')}
  if(n==5){wn.visible=false;lamp.intensity=.12;lb.visible=false;tree(-5,1.100,1);tree(5,1.100,1);
   const tiles=[];for(let x=0;x<10;x++)for(let z=0;z<8;z++){const m=new T.Mesh(new T.PlaneGeometry(1.040,1.040),new T.MeshBasicMaterial({color:'#000'}));m.rotation.x=-Math.PI/2;m.position.set((x-4.500)*1.100,.012,.95+z*1.100);grp.add(m);tiles.push([m,x,z])}
   const db=G(0,4,4.700);cyl(.02,.02,1,'#888',0,1.050,0,db);const mb=new T.Mesh(new T.SphereGeometry(.72,26,18),new T.MeshStandardMaterial({color:'#ffffff',metalness:.75,roughness:.18,flatShading:true,emissive:'#8a86a8',emissiveIntensity:.35}));db.add(mb);
   const lp=['#ff3d8a','#38b6ff','#ffd23d','#7dff6a'].map((c,i)=>glow(c,0,3.600,4.700,1.500,9));
   const N2=150,dir=[];for(let i=0;i<N2;i++){const u=1-2*(i+.5)/N2;dir.push([Math.acos(u),i*2.39996])}
   const col=new Float32Array(N2*3),cc=['#ff8ac0','#9ad8ff','#ffe58a','#b8ffa8','#ffffff'].map(c=>new T.Color(c));for(let i=0;i<N2;i++)cc[i%5].toArray(col,i*3);
   const gc=document.createElement('canvas');gc.width=gc.height=64;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'#fff');gr.addColorStop(.45,'#ffffffb0');gr.addColorStop(1,'#fff0');gx.fillStyle=gr;gx.fillRect(0,0,64,64);
   const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(N2*3),3));sg.setAttribute('color',new T.BufferAttribute(col,3));const sp2=new T.Points(sg,new T.PointsMaterial({size:.34,map:new T.CanvasTexture(gc),vertexColors:true,transparent:true,opacity:.8,depthWrite:false,blending:T.AdditiveBlending}));sp2.frustumCulled=false;grp.add(sp2);
   const cf=dots(220,grp,(a,i)=>{a[i*3]=(Math.random()-.5)*W;a[i*3+1]=Math.random()*H;a[i*3+2]=Math.random()*(force?6:D)},'#ffffff',.075,.95);{const k=new Float32Array(660);for(let i=0;i<220;i++)cc[i%5].toArray(k,i*3);cf.geometry.setAttribute('color',new T.BufferAttribute(k,3));cf.material.vertexColors=true}
   const hue=new T.Color();anim.push((t,d)=>{const b=calm?0:t/500,bt=Math.floor(b),k=calm?.5:1-(b%1);
    for(const [m,x,z] of tiles){const on=(x*3+z*5+bt*(x%2?1:3))%4;hue.setHSL(((x*7+z*11+bt*2)%12)/12,.85,on==0?.18+.34*k:.1);m.material.color.copy(hue)}
    mb.rotation.y=b*.35;mb.position.y=0;lp.forEach((l,i)=>{const a=b*.32+i*1.571;l.position.set(Math.cos(a)*3.900,3.300,4.700+Math.sin(a)*3.300);l.intensity=1+.9*k});
    const p=sg.attributes.position;for(let i=0;i<N2;i++){const [th,ph]=dir[i],a=ph+b*.12,x=Math.sin(th)*Math.cos(a),y=Math.cos(th),z=Math.sin(th)*Math.sin(a);const q=Math.min(x>0?(W/2-.08)/x:x<0?-(W/2-.08)/x:99,y>0?(H-4-.06)/y:y<0?-3.960/y:99,z>0?(D-.08-4.700)/z:z<0?-4.620/z:99);p.setXYZ(i,x*q,4+y*q,4.700+z*q)}p.needsUpdate=true;
    const c=cf.geometry.attributes.position;for(let i=0;i<220;i++){let y=c.getY(i)-d*(.35+i%7*.07);if(y<0||Math.hypot(c.getX(i)-me.x,c.getZ(i)-me.z)<1.400)y=H;c.setY(i,y)}c.needsUpdate=true});
   const tube=(x,y,z,ry,w,h,l,color)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.textAlign='center';const wrap=(t,z)=>{g.font=`600 ${z}px Jost,"Century Gothic",sans-serif`;const o=[];let a='';for(const v of t.split(' ')){if(a&&g.measureText(a+' '+v).width>930){o.push(a);a=v}else a=a?a+' '+v:v}o.push(a);return o};
     let z2=112,rows;do{rows=[];wrap('“'+l[0]+'”',z2).forEach(t=>rows.push([t,z2,color]));rows.push([l[1],z2*.5,'#ffffff']);if(l[2]){wrap('“'+l[2]+'”',z2*.86).forEach(t=>rows.push([t,z2*.86,'#ffe58a']));rows.push([l[3],z2*.5,'#ffffff'])}z2-=6}while((rows.reduce((a,[,q])=>a+q*1.2,0)>c.height-50||rows.some(([t,q])=>{g.font=`600 ${q}px Jost,sans-serif`;return g.measureText(t).width>960}))&&z2>34);
     let yy=(c.height-rows.reduce((a,[,q])=>a+q*1.2,0))/2;for(const [t,q,k] of rows){yy+=q*1.2;g.font=`600 ${q}px Jost,"Century Gothic",sans-serif`;g.shadowColor=k;g.shadowBlur=28;g.fillStyle=k;g.fillText(t,512,yy-q*.25);g.shadowBlur=0;g.fillText(t,512,yy-q*.25)}
     const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const q=G(x,y,z);q.rotation.y=ry;box(w+.1,h+.1,.05,'#0c0616',0,0,0,q);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true}));m.position.z=.05;q.add(m)};
   const nc=['#ff7ab8','#7fd4ff','#a8ff9a','#ffb45a'],Q=Math.PI/2;[[-3.900,3,.08,0],[0,3,.08,0],[3.900,3,.08,0],[-E+.08,2.900,2.300,Q],[-E+.08,2.900,5.300,Q],[-E+.08,2.900,8.200,Q],[E-.08,2.900,2.300,-Q],[E-.08,2.900,5.300,-Q],[E-.08,2.900,8.200,-Q],[-3.700,2.900,D-.08,Math.PI],[3.700,2.900,D-.08,Math.PI]].forEach(([x,y,z,a],i)=>tube(x,y,z,a,z>.1&&z<9?2.600:3.500,1.800,neon[i],nc[i%4]));
   [{hair:'#120d10',style:'wave',coat:'#2a2630',shirt:'#050506',eye:'#4c9fd6',mouth:'smirk'},{hair:'#7a5330',style:'up',coat:'#3f5a70',mad:1},{hair:'#3a2017',style:'long',coat:'#a5202c',plain:1,mouth:'fangs',wide:1,eye:'#a80f22'},{hair:'#dcb055',style:'wave',coat:'#6d8ca0',shirt:'#c9dcec',mouth:'smile',eye:'#3f8f8a'},{hair:'#8a5a34',style:'short',coat:'#5f7a4c',plain:1,mouth:'smile'},{skin:'#6b4028',hair:'#170d08',style:'bald',coat:'#7a4a9a',shirt:'#e9e4da',mad:1,mouth:'smile',wide:1},{skin:'#8fb56a',hair:'#15110f',style:'flat',coat:'#4a3a34',brow:'#15110f',mad:1}].forEach((p,i)=>{
    const g=G([-1.700,1.700,-3.500,3.500,-2.400,2.400,0][i],0,[3,3,4.300,4.300,5.500,5.500,1.900][i]),tx=new T.CanvasTexture(pic({d:'solo',p,m:['','']}));tx.encoding=T.sRGBEncoding;const m=new T.Mesh(new T.PlaneGeometry(1.900,1.900),new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.4,side:T.DoubleSide}));m.position.y=.97;g.add(m);
    g.userData={id:'dancer'+i,now:1,s:1,act:()=>{fx.pop();spin[i]=performance.now();shout(lines[spoke++%lines.length])}};hits.push(g);anim.push(t=>{const b=calm?0:t/500+i*.13,u=(performance.now()-(spin[i]||-1e9))/700;m.position.y=.97+Math.abs(Math.sin(b*Math.PI))*.2;m.rotation.z=Math.sin(b*Math.PI)*.13;m.scale.x=Math.floor(b/2)%2?-1:1;g.rotation.y=Math.atan2(me.x-g.position.x,me.z-g.position.z)+(u<1?u*Math.PI*4:0)})});
   for(const f of anim)f(1234,0)}
  grp.updateMatrixWorld(true);for(const o of grp.children){if(o.isLight||o.isPoints||(o.material&&o.material.transparent))continue;const b=new T.Box3().setFromObject(o);if(b.isEmpty())continue;const w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(w<5&&d<5&&b.min.y<1.200&&b.max.y>.35)obs.push([b.min.x-.32,b.min.z-.32,b.max.x+.32,b.max.z+.32])}
 }else sc.fog=null;
 base=Math.max(H/2/Math.tan(cam.fov*Math.PI/360),W/2/(Math.tan(cam.fov*Math.PI/360)*r))*(wide?1.120:1.060);cam.updateProjectionMatrix();if(ren)ren.shadowMap.needsUpdate=true;
}
const size=()=>{if(live)ren.setSize(stage.clientWidth,stage.clientHeight,false);build()};new ResizeObserver(size).observe(stage);
/* ---------- walking ---------- */
let spin=[],spoke=0,me={x:0,z:8.300,yaw:0,tilt:0},glide=null,keys={},steps=0,moved=0;
const spawn=()=>{me={x:0,z:8.300,yaw:0,tilt:0};glide=null},inside=(b,x,z)=>x>b[0]&&x<b[2]&&z>b[1]&&z<b[3];
const step=(dx,dz)=>{const ok=(x,z)=>Math.abs(x)<W/2-.55&&z>.75&&z<RD-.75&&!obs.some(b=>inside(b,x,z)&&!inside(b,me.x,me.z)),d=Math.hypot(dx,dz);if(ok(me.x+dx,me.z))me.x+=dx;if(ok(me.x,me.z+dz))me.z+=dz;steps+=d;moved+=d;if(steps>1.150){steps=0;fx.step()}};
const turnTo=(yaw,from)=>from+Math.atan2(Math.sin(yaw-from),Math.cos(yaw-from));
const goSpot=(x,z,yaw,tilt,then)=>{const d=Math.hypot(x-me.x,z-me.z);glide={t0:performance.now(),ms:calm?1:Math.min(1500,350+d*170),a:{...me},b:{x,z,yaw:turnTo(yaw,me.yaw),tilt},then}};
/* walk up to a thing in the room, then do what it does */
const approach=(id,then)=>{const g=hits.find(h=>h.userData.id==id);if(!live||!g)return then();const c=new T.Box3().setFromObject(g).getCenter(new T.Vector3());let dx,dz,d=2.400;if(/^\d$/.test(id)||id=='door'){const a=id=='door'?Math.PI:g.rotation.y;dx=Math.sin(a);dz=Math.cos(a);d=Math.min(4,1.350*1.150/(Math.tan(cam.fov*Math.PI/360)*Math.min(1,cam.aspect))+.55)}else{dx=me.x-c.x;dz=me.z-c.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;if(l<.5){dx=0;dz=1}}
 const x=Math.max(-W/2+.6,Math.min(W/2-.6,c.x+dx*d)),z=Math.max(.8,Math.min(RD-.8,c.z+dz*d));goSpot(x,z,Math.atan2(x-c.x,z-c.z),Math.atan2(c.y-2.250,Math.hypot(x-c.x,z-c.z)),then)};
let zoom=0;const ray=live&&new T.Raycaster(),pt=live&&new T.Vector2();
const pick=e=>{const b=ren.domElement.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(hits,true)[0];if(!h)return null;let o=h.object;while(o&&!o.userData.act)o=o.parent;return o};
if(live){
 let dn=null;const c=ren.domElement;
 c.onpointerdown=e=>{dn={x:e.clientX,y:e.clientY,yaw:me.yaw,tilt:me.tilt,far:0};try{c.setPointerCapture(e.pointerId)}catch(x){}};
 c.onpointermove=e=>{if(dn){const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.far=Math.max(dn.far,Math.hypot(dx,dy));if(dn.far>8){glide=null;moved+=.02;const k=cam.fov*Math.PI/180/stage.clientHeight*1.300;me.yaw=dn.yaw+dx*k;me.tilt=Math.max(-1.050,Math.min(.9,dn.tilt+dy*k));c.style.cursor='grabbing'}return}hot=pick(e);c.style.cursor=hot?'pointer':'grab'};
 c.onpointerup=e=>{const d=dn;dn=null;c.style.cursor='grab';if(!d||d.far>8)return;if(!S.in)return start();const o=pick(e);if(o){const u=o.userData;return u.now||u.id=='crow'||u.id=='ghost'?u.act():approach(u.id,u.act)}
  const f=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());if(f&&f.z>0&&f.z<RD&&Math.abs(f.x)<W/2)goSpot(Math.max(-W/2+.7,Math.min(W/2-.7,f.x)),Math.max(2.400,Math.min(RD-1.500,f.z)),me.yaw,me.tilt*.4)};
 c.onpointercancel=c.onpointerleave=()=>{dn=null;hot=null};
 const map={w:'f',arrowup:'tu',s:'b',arrowdown:'td',a:'l',d:'r',arrowleft:'tl',arrowright:'tr',q:'tl',e:'tr'};
 addEventListener('keydown',e=>{const k=map[e.key.toLowerCase()];if(!k||$('#dlg').open||e.metaKey||e.ctrlKey||e.altKey)return;keys[k]=1;glide=null;e.preventDefault()});addEventListener('keyup',e=>{delete keys[map[e.key.toLowerCase()]]});addEventListener('blur',()=>keys={});
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();live=false;c.remove();build()});
 const loop=t=>{if(!live)return;requestAnimationFrame(loop);if(document.hidden||force)return;const gap=t-(loop.t||t),dt=Math.min(.1,gap/1000);loop.t=t;if(gap<400){loop.n=(loop.n||0)+1;loop.s=(loop.s||0)+gap;if(loop.n==40){if(loop.s/40>36&&ren.getPixelRatio()>.75){ren.setPixelRatio(ren.getPixelRatio()>1?1:.75);ren.setSize(stage.clientWidth,stage.clientHeight,false)}loop.n=loop.s=0}}if($('#dlg').open)keys={};
  if(glide){const g=glide,u=Math.min(1,(performance.now()-g.t0)/g.ms),k=u*u*(3-2*u),ox=me.x,oz=me.z;for(const p in g.b)me[p]=g.a[p]+(g.b[p]-g.a[p])*k;steps+=Math.hypot(me.x-ox,me.z-oz);if(steps>1.150){steps=0;fx.step()}if(u==1){glide=null;g.then&&g.then()}}
  else{const v=3.600*dt,f=(keys.f?1:0)-(keys.b?1:0),h=(keys.r?1:0)-(keys.l?1:0);me.yaw+=((keys.tl?1:0)-(keys.tr?1:0))*1.900*dt;me.tilt=Math.max(-1.050,Math.min(.9,me.tilt+((keys.tu?1:0)-(keys.td?1:0))*1.300*dt));if(keys.tl||keys.tr||keys.tu||keys.td)moved+=dt;if(f||h){const l=Math.hypot(f,h);step((-Math.sin(me.yaw)*f+Math.cos(me.yaw)*h)/l*v,(-Math.cos(me.yaw)*f-Math.sin(me.yaw)*h)/l*v)}}
  $('#help').hidden=moved>9;for(const f of anim)f(t,dt);
  cam.position.set(me.x,2.250+(calm?0:Math.sin(steps/1.150*Math.PI*2)*.035+Math.sin(t/1700)*.012),me.z);cam.rotation.set(me.tilt,me.yaw,0,'YXZ');
  for(const [l,i,k] of flick){if(k!=null)l.emissiveIntensity=calm?.8:.35+.75*Math.abs(Math.sin(t/900+k*1.7));else l.intensity=calm?i:i*(.8+.2*Math.sin(t/90+l.position.x*9)+.1*Math.sin(t/37))}
  for(const h of hits){const s=(h.userData.s||1)*(h==hot?1.070:1);h.scale.setScalar(h.scale.x+(s-h.scale.x)*.2)}ren.render(sc,cam)};requestAnimationFrame(loop)}
let walking=false;const walk=(to,then)=>{if(walking)return;walking=true;const open=()=>{fx.door();const t0=performance.now(),z=()=>{if(!walking)return;const u=Math.min(1,(performance.now()-t0)/750);if(live&&doorLeaf&&!calm)doorLeaf.rotation.y=u*1.500;if(u<1)requestAnimationFrame(z)};z();$('#fade').classList.add('on');setTimeout(()=>{walking=false;S.at=to;save();spawn();build();draw();playRoom();$('#fade').classList.remove('on');then&&then()},900)};S.at==5?open():approach('door',open)};
/* ---------- panels ---------- */
let shT;const shout=t=>{const h=$('#shout');h.textContent=t;h.hidden=false;h.style.animation='none';void h.offsetWidth;h.style.animation='';clearTimeout(shT);shT=setTimeout(()=>h.hidden=true,4200)};
const showEgg=id=>{fx.good();note(eggs[id][0],`<div class="card">${eggs[id][1]}</div>`)};
function draw(){
 if(S.at==5){$('#room').textContent=disco.n;$('#goal').textContent='You won. Read the walls, and click the dancers.';$('#rooms').innerHTML='';$('#slots').innerHTML='';$('#main').textContent='Read letter';$('#main').className='';$('#main').disabled=false;return}
 $('#shout').hidden=true;const n=S.at,R=rooms[n],left=R.q.filter((_,i)=>!has(n,i)).length,won=S.won.includes(n),got=S.sc.includes(n);
 $('#room').textContent=S.end?'You made it out':R.n;$('#rooms').innerHTML=rooms.map((_,i)=>`<i class="${S.sc.includes(i)?'y':i==n?'c':''}"></i>`).join('');
 $('#slots').innerHTML=R.q.map((q,i)=>`<button class="slot${has(n,i)?' on':''}" data-i="${i}" aria-label="Picture ${i+1}${has(n,i)?', letter '+L(q):''}">${has(n,i)?L(q):'?'}</button>`).join('');
 const m=$('#main');m.className='';m.disabled=false;
 if(!S.in){m.textContent='Start';m.className='ready'}else if(S.sc.length>4){m.textContent=S.end?'Disco':'Front door';m.className='ready'}else if(got){m.textContent='Next room';m.className='ready'}else if(won){m.textContent='Clue'}else{m.textContent='Unlock';m.disabled=left>0;m.className=left?'':'ready'}
 $('#goal').textContent=S.end?'Happy birthday. The afterparty is open.':S.sc.length>4?'Five scraps, one name. Open the front door.':got?'The door is open.':won?R.goal:left==5?'Look around and tap a picture. Every answer hides one gold letter.':left?`${left} ${left>1?'pictures':'picture'} left in this room.`:'Five letters in the wrong order. Unlock the room.';
}
const show=h=>{$('#in').innerHTML=h;if(!$('#dlg').open)$('#dlg').showModal();$('#dlg').scrollTop=0},shut=()=>$('#dlg').close();
const note=(t,p,b='Back to the room',f)=>{show(`<h2 id="ttl">${t}</h2>${p}<div class="row"><button class="btn" id="bk">${b}</button></div>`);$('#bk').onclick=()=>{shut();f&&f()};$('#bk').focus({preventScroll:true})};
function ask(o){
 const A=norm(o.a),gaps=[];let c=0;for(const x of o.a)x==' '?gaps.push(c):c++;let hint=0,miss=0,t='',over=false;const okay=x=>x==A||(o.ok||[]).includes(x),max=Math.max(A.length,...(o.ok||[]).map(x=>x.length));
 const win=()=>{if(over)return;over=true;fx.good();o.win()};
 show(`<h2 id="ttl">${o.t}</h2>${o.c}<div class="ans"><input id="ai" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" aria-label="Your answer, ${A.length} letters">${[...A].map((_,i)=>`<i class="${i==o.k?'key':''}${gaps.includes(i)?' gap':''}"></i>`).join('')}</div><p class="fb" id="fb" aria-live="polite"></p><div class="row"><button class="btn alt" id="hb">Hint</button><button class="btn" id="go">Check</button></div>`);
 const inp=$('#ai'),bx=[...document.querySelectorAll('.ans i')],fb=$('#fb'),paint=()=>bx.forEach((b,i)=>{b.textContent=t[i]||'';b.classList.toggle('cur',i==Math.min(t.length,A.length-1))});
 const go=()=>{if(okay(t))return win();miss++;fx.bad();const a=$('.ans');a.classList.remove('bad');void a.offsetWidth;a.classList.add('bad');fb.textContent=t.length<A.length?`${A.length} letters.`:wrong[Math.random()*wrong.length|0]+(miss>2&&!hint?' Try a hint.':'')};
 inp.oninput=()=>{t=norm(inp.value).slice(0,max);if(inp.value!=t)inp.value=t;paint();const was=t;if(okay(t)&&t.length>=A.length)setTimeout(()=>{if($('#ai')==inp&&t==was)win()},420)};
 inp.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();go()}};$('#go').onclick=()=>{go();if($('#ai')==inp)inp.focus({preventScroll:true})};
 $('#hb').onclick=()=>{if(hint<o.h.length){fb.textContent=o.h[hint++];if(hint==o.h.length)$('#hb').textContent='Just tell me'}else{t=A;inp.value=A;paint();fb.textContent='This one is on the house.';setTimeout(()=>{if($('#ai')==inp)win()},1200)}};
 paint();inp.focus({preventScroll:true});
}
const pretty=a=>a[0]+a.slice(1).toLowerCase().replace(/ (?!of)(.)/g,(_,x)=>' '+x.toUpperCase());
function clue(i){
 const n=S.at,R=rooms[n],q=R.q[i];fx.open();const img=`<img src="${art(q).toDataURL('image/jpeg',.85)}" alt="${q.m.join(' ')}">`;
 const good=()=>{if(!has(n,i)){S.ok.push(n+'-'+i);save();build();draw()}if(live)$('#help').hidden=moved>9;const nx=R.q.findIndex((_,j)=>!has(n,j)),lk=nx<0&&!S.won.includes(n);
  show(`<h2 id="ttl">${pretty(q.a)}</h2><div class="q">${img}<div>${q.w}<div class="found"><i>${L(q)}</i></div></div></div><div class="row"><button class="btn alt" id="bk">Look around</button>${nx>=0||lk?`<button class="btn" id="nx">${lk?'Unlock the room':'Next picture'}</button>`:''}</div>`);
  $('#bk').onclick=shut;if($('#nx')){$('#nx').onclick=()=>{if(lk)return lock();shut();approach(''+nx,()=>clue(nx))};$('#nx').focus({preventScroll:true})}};
 if(has(n,i))return good();ask({...q,t:'Who, what, where?',c:`<div class="q">${img}<div>${q.c}</div></div>`,win:good});
}
function lock(){
 const n=S.at,R=rooms[n];ask({t:'Unlock the room',a:R.word,c:`<div class="found">${R.q.map(q=>`<i>${L(q)}</i>`).join('')}</div><div class="card">${R.lock}</div>`,h:['The same five letters, in another order.',`It starts with ${R.word[0]}.`],win(){S.won.push(n);save();draw();fx.win();note(pretty(R.word),`<div class="card">${R.won}</div>`,'Search the room')}});
}
const early={coffin:'Occupied. Knock later.',ac:'It is humming. Everything in here is very normal.',couch:'Somebody is pretending to be asleep on it.',soap:'It smells expensive. You are not allowed to talk about it.',rug:'Nobody under it. Yet.'};
function find(id){
 const n=S.at,R=rooms[n];if(R.spot!=id)return;fx.open();
 if(!S.won.includes(n))return note('Not yet',`<div class="card">${early[id]}</div>`);
 const first=!S.sc.includes(n);if(first){S.sc.push(n);save();draw();fx.win()}
 const last=S.sc.length>4;note(first?'You found a torn scrap':'Your scrap',`<div class="found"><span class="scrap">${R.scrap}</span></div><p class="fb">${last?'That is all five. They make one name.':`${S.sc.length} of 5. Keep it for the front door.`}</p>`,last?'Go to the front door':'Open the next door',()=>last?approach('door',front):walk(n+1));
}
function front(){
 if(S.end)return letter();fx.door();
 ask({t:'The front door',a:FINAL.replace('PARTY',' PARTY'),c:`<div class="found">${rooms.map(r=>`<span class="scrap">${r.scrap}</span>`).join('')}</div><div class="card">Put the scraps in order. It starts when the clock strikes twelve.</div>`,h:['Two words.','The first word is the middle of the night.'],win(){S.end=1;save();draw();fx.win();letter()}});
}
function letter(){show(`<div class="letter"><h2 id="ttl">Happy birthday</h2>
<p>You got out. Five rooms, twenty-five pictures and one very quiet coffin.</p>
<p>This is where your own letter goes. Write it to the person you built the game for.</p>
<p>The horrors were chasing you, but you were faster.</p>
<div class="row" style="margin-top:12px"><button class="btn" id="pt">${S.at==5?'Back to the party':'Go to the afterparty'}</button></div></div>`);$('#pt').onclick=()=>{shut();if(S.at!=5){S.end=1;walk(5)}}}
function start(){ask({t:'You wake up',a:'TRAPPED',c:'<div class="card">You are in an attic that is not yours. It is snowing, something is ticking, and there are five locked rooms between you and the front door. Seven letters: you are…</div>',h:['Locked in. Stuck.','Like a mouse, if the mouse stepped on it.'],win(){S.in=1;save();draw();note('Correct, sadly',`<div class="card">${live?'Walk with W A S D. Look around with the arrow keys or by dragging. You can also click where you want to go. ':''}Someone hid a letter for you behind the front door. Every picture in here has a question. Turn the sound on.</div>`,'Look around')}})}
$('#slots').onclick=e=>{const b=e.target.closest('.slot');if(b)S.in?approach(b.dataset.i,()=>clue(+b.dataset.i)):start()};
$('#main').onclick=()=>{const n=S.at;if(!S.in)return start();if(n==5)return letter();if(S.sc.length>4)return S.end?walk(5):approach('door',front);if(S.sc.includes(n))return walk(n+1);if(S.won.includes(n))return note(pretty(rooms[n].word),`<div class="card">${rooms[n].goal}</div>`);lock()};
$('#x').onclick=shut;$('#dlg').onclose=()=>{if(!$('#dlg').open){$('#in').innerHTML=''}};
const boot=()=>{canv.clear();size();draw()};draw();boot();if(document.fonts)Promise.all([document.fonts.load('58px Anton'),document.fonts.load('700 40px "Bodoni Moda"')]).then(boot,()=>{});
if(location.hash=='#letter')letter();else if(!S.in)start();
addEventListener('hashchange',()=>{if(location.hash=='#letter')letter()});
window.__hunt={rooms,reset(){S=fresh();save();build();draw()},get S(){return S},where(id){const g=hits.find(h=>h.userData.id==id),v=new T.Box3().setFromObject(g).getCenter(new T.Vector3()).project(cam),b=ren.domElement.getBoundingClientRect();return[b.left+(v.x+1)/2*b.width,b.top+(1-v.y)/2*b.height]},get me(){return me},get obs(){return obs},face(id){const g=hits.find(h=>h.userData.id==id),c=new T.Box3().setFromObject(g).getCenter(new T.Vector3());me.yaw=Math.atan2(me.x-c.x,me.z-c.z);me.tilt=Math.atan2(c.y-2.250,Math.hypot(me.x-c.x,me.z-c.z))},look(x,z,yaw,tilt=0){glide=null;me={x,z,yaw,tilt}},go(n){spawn();S.at=n;S.in=1;save();build();draw()}};
}
