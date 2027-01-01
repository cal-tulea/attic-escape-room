{
const $=s=>document.querySelector(s);
const S={at:0};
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
}
