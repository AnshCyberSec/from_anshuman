/* Aakhri page: ANSHU-MAAN — India's New Year Superhero! */
Story.page(10,{music:'dhol',transition:"gold",async run(s,root){

const {el,rand}=FX;
const boom=FX.emitter(s,root);

el(root,'rays');

el(root,'',`<style>
.hero{
 position:absolute;
 z-index:7;
 bottom:90px;
 left:50%;
 margin-left:-110px;
 width:220px;
}
.hero svg{
 width:100%;
 overflow:visible;
}
.cape{
 transform-origin:110px 120px;
 animation:flap .35s ease-in-out infinite alternate;
}
@keyframes flap{
 to{
  transform:skewX(9deg) scaleX(1.12);
 }
}
.hero-glow{
 position:absolute;
 width:180px;
 height:180px;
 border-radius:50%;
 background:radial-gradient(circle,rgba(255,210,65,.5),transparent 70%);
 left:50%;
 bottom:120px;
 transform:translateX(-50%);
 pointer-events:none;
}
</style>`);

const line=el(root,'fline');
line.style.top='14%';

/* Filmy dialogue animation */

const show=async(t,ms=1500)=>{

 line.textContent=t;

 Sound.sfx('clap');

 gsap.fromTo(
  line,
  {
   scale:.2,
   rotation:rand(-12,12)
  },
  {
   scale:1,
   rotation:0,
   duration:.6,
   ease:'back.out(2.5)'
  }
 );

 boom(
  rand(0,innerWidth),
  rand(60,innerHeight/2),
  45
 );

 await s.wait(ms);
};

/* Bollywood farewell */

for(const t of[
 'OKAY MADAM... AB SURPRISE KHATAM. REAL LIFE START!',
 '2027 KI ENTRY HO CHUKI HAI!!!',
 'TAALI MAARO BHAI!!!',
 'CHALO CHALO... AB UTH JAO!',
 'MUH DHO LO MADAM!',
 'BREAKFAST KAR LO... BHUKHI MAT REHNA!',
 'AAJ KA DIN ACHHE SE SHURU KARO!',
 'THODA PRODUCTIVE REHNA...',
 'APNE SAPNO PAR DHYAAN DENA...',
 'KHUD PAR FOCUS KARNA...',
 'HAMESHA KHUSH REHNA...',
 'AUR APNA KHAYAL RAKHNA...'
]){
 await show(t);
}

await show('AUR SABSE IMPORTANT...',2200);
await show('HASTE REHNA!!!',2200);

await show('ACHA CHALO, AB MAIN BHI CHALTA HOON.',2000);
await show('BAHUT PAKA LIYA TUMHEIN! 😂',2000);

/* Anshu-Maan superhero entry */

s.song(5);   // hero ki entry ke saath song5

const hero=el(root,'hero',`
<div class="hero-glow"></div>

<svg viewBox="0 0 220 300">

<!-- Flowing red cape -->
<path class="cape"
 d="M75 112
 Q10 180 12 285
 Q110 245 208 285
 Q210 180 145 112Z"
 fill="#e8232f"
 stroke="#8d101c"
 stroke-width="3"/>

<!-- Legs -->
<path
 d="M75 190L70 270L100 270L110 215L120 270L150 270L145 190Z"
 fill="#c91e2b"
 stroke="#7c111b"
 stroke-width="3"/>

<!-- Golden boots -->
<path
 d="M70 260H102V294H60Z
 M118 260H150L160 294H118Z"
 fill="#ffd23f"
 stroke="#9d6b12"
 stroke-width="3"/>

<!-- Body -->
<path
 d="M75 112Q110 96 145 112L155 202Q110 222 65 202Z"
 fill="#d91e2e"
 stroke="#7c111b"
 stroke-width="3"/>

<!-- Golden belt -->
<rect
 x="67" y="193"
 width="86" height="15"
 rx="4"
 fill="#ffd23f"
 stroke="#9d6b12"
 stroke-width="3"/>

<rect
 x="99" y="188"
 width="22" height="24"
 rx="5"
 fill="#fff0a0"
 stroke="#9d6b12"
 stroke-width="3"/>

<!-- Arms -->
<path
 d="M77 120L40 165
 M143 120L180 165"
 stroke="#d91e2e"
 stroke-width="19"
 stroke-linecap="round"
 fill="none"/>

<!-- Golden wrist bands -->
<path
 d="M33 157L47 171
 M173 171L187 157"
 stroke="#ffd23f"
 stroke-width="9"
 stroke-linecap="round"/>

<!-- Chest emblem -->
<circle
 cx="110" cy="151"
 r="29"
 fill="#ffd23f"
 stroke="#fff0a0"
 stroke-width="4"/>

<circle
 cx="110" cy="151"
 r="23"
 fill="#d91e2e"
 stroke="#9d6b12"
 stroke-width="2"/>

<text
 x="110"
 y="163"
 text-anchor="middle"
 font-size="34"
 font-weight="900"
 fill="#ffd23f"
 font-family="Arial">
 A
</text>

<!-- Neck -->
<rect
 x="98" y="91"
 width="24"
 height="28"
 rx="8"
 fill="#c88760"/>

<!-- Face -->
<circle
 cx="110"
 cy="70"
 r="40"
 fill="#d99a6c"
 stroke="#8c5438"
 stroke-width="2"/>

<!-- Hair -->
<path
 d="M70 65
 Q60 19 110 23
 Q157 19 151 66
 Q136 40 110 43
 Q85 39 70 65Z"
 fill="#1c1016"/>

<!-- Eyebrows -->
<path
 d="M85 62L101 60
 M119 60L135 62"
 stroke="#1c1016"
 stroke-width="4"
 stroke-linecap="round"/>

<!-- Eyes -->
<ellipse cx="95" cy="74" rx="5" ry="6" fill="#1c1016"/>
<ellipse cx="125" cy="74" rx="5" ry="6" fill="#1c1016"/>

<!-- Smile -->
<path
 d="M94 89Q110 105 126 89"
 stroke="#6d2c23"
 stroke-width="4"
 fill="none"
 stroke-linecap="round"/>

<!-- Golden forehead mark -->
<path
 d="M110 48L116 58H104Z"
 fill="#ffd23f"/>

</svg>
`);

Sound.sfx('boom');

FX.shake(root,30);

boom(
 innerWidth/2,
 innerHeight*.7,
 180
);

gsap.from(hero,{
 y:-innerHeight,
 duration:1,
 ease:'bounce.out'
});

await show('RUKO MADAM!!!',1800);

await show('MAIN HOON... ANSHU-MAAN!!!',2500);

await show('2027 KA NAYA SUPERHERO!',2200);

await show('JISKA MISSION HAI...',1800);

await show('KHUSHI FAILANA...',1800);

await show('TENSION BHAGANA...',1800);

await show('AUR DOSTON KO HAMESHA HASANA!!!',2500);

await show('AB MUJHE DUNIYA KI RAKSHA KARNE JAANA HAI...',2500);

await show('TUM BAS APNA KHAYAL RAKHNA!',2000);

await show('AUR HAAN... SUBAH JALDI UTHNA!!!',2000);

/* Superhero flying preparation */

line.textContent='';

await gsap.to(hero,{
 scaleY:.75,
 transformOrigin:'50% 100%',
 duration:.5
});

Sound.sfx('whoosh');
Sound.sfx('hero');

/* Golden energy trail */

const trail=s.every(60,()=>{

 const r=hero.getBoundingClientRect();

 boom(
  r.x+r.width/2,
  r.y+r.height*.8,
  8,
  {
   colors:['#fff','#ffd23f','#ff7a2f'],
   power:120
  }
 );

});

/* Anshu-Maan flies away */

await gsap.to(hero,{
 x:innerWidth*.45,
 y:-innerHeight*.85,
 scale:.05,
 rotation:35,
 duration:1.8,
 ease:'power2.in'
});

clearInterval(trail);

hero.remove();

/* Final fireworks */

Sound.sfx('sparkle');

boom(
 innerWidth*.93,
 innerHeight*.1,
 150
);

await show('MISSION COMPLETE!',1800);

await show('BYE BYE MADAM!!!',1800);

await show('HAPPY NEW YEAR 2027 ❤️',3000);

/* Celebration */

s.every(900,()=>{
 boom(
  rand(0,innerWidth),
  rand(0,innerHeight/2),
  60
 );
});

/* Replay */

await FX.ask(
 s,
 el(root,'again'),
 'REPLAY THIS NONSENSE 😂',
 'cta toon'
);

Story.restart();

}});