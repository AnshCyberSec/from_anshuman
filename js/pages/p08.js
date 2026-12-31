
/* Indira's 2027 Personal Luck Package */
Story.page(8,{music:"magic",transition:"iris",async run(s,root){
s.done();
const {el}=FX;
const boom=FX.emitter(s,root);

const head=el(root,'board','INDIRA JI! AAPKA 2027 SPECIAL PACKAGE AA GAYA HAI!');

const big=el(
 root,
 'giftbox',
 '<i></i><b></b><span>Madam, tap karke kholiye 🎁</span>',
 'button'
);

gsap.to(big,{
 rotation:4,
 duration:.15,
 yoyo:true,
 repeat:-1,
 repeatDelay:1.2
});

await new Promise(r=>s.on(big,'click',r,{once:true}));

Sound.sfx('drumroll');

await gsap.to(big,{
 scale:1.2,
 duration:1.8,
 ease:'power2.in'
});

Sound.sfx('fanfare');
boom(innerWidth/2,innerHeight/2,260);

big.remove();

head.textContent='CHALIYE MADAM... EK-EK GIFT OPEN KARTE HAIN!';

const grid=el(root,'gifts');

const anims=[
 {rotation:360},
 {rotationY:360},
 {scale:0},
 {y:-200},
 {rotationX:360},
 {x:200},
 {skewX:40},
 {scale:2.5},
 {rotation:-180,scale:0}
];

let left=9;

const gifts=[
 'Happiness: Unlimited!',
 'MNC Offer Letter: Coming Soon!',
 'Career Success: Activated!',
 'Beautiful Memories: Unlimited!',
 'Peace of Mind: No Disturbance!',
 'Confidence: Full Coverage!',
 'Laughter: Daily Dose!',
 'Adventures: New Season!',
 'Personal Growth: Level Up!'
];

gifts.forEach((g,i)=>{

 const b=el(grid,'mini','🎁','button');

 b.style.setProperty('--h',i*40);

 gsap.from(b,{
  scale:0,
  delay:i*.08,
  ease:'back.out(3)'
 });

 s.on(b,'click',async()=>{

  gsap.killTweensOf(b);
  gsap.set(b,{scale:1});

  b.disabled=true;
  b.textContent=g;
  b.classList.add('open');

  gsap.from(b,{
   ...anims[i],
   duration:.9,
   ease:'back.out(1.7)'
  });

  const r=b.getBoundingClientRect();

  boom(
   r.x+r.width/2,
   r.y+r.height/2,
   40
  );

  Sound.sfx(['sparkle','pop','boing'][i%3]);

  if(--left)return;

  await s.wait(1200);

  head.textContent='';

  for(const l of[
   'NO RETURN POLICY.',
   'NO EXPIRY DATE.',
   'NO HIDDEN CHARGES.',
   'YE SAARI WISHES PERMANENT HAIN!'
  ]){
   el(head,'',l);
   Sound.sfx('boom');
   await s.wait(1200);
  }

  el(
   root,
   'final8',
   'INDIRA, MAY 2027 BRING YOU EVERYTHING YOU ARE WORKING SO HARD FOR. KEEP SMILING, KEEP SHINING!'
  );

  Sound.sfx('fanfare');

  boom(innerWidth/2,innerHeight/2,250);

  s.done();

 });

});

}});
