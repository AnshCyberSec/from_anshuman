
Story.page(6,{music:"gala",transition:"gold",async run(s,root){
    s.done();
const {el,ask}=FX, t=Toon.stage(s,root), boom=FX.emitter(s,root);

/* Interview room */

el(root,'board','2027 CORPORATE — WALK-IN INTERVIEW');

const b=Toon.make(
 t.row,
 'Mr. 2027, HR',
 '<path d="M6 200q6-64 54-64t54 64z" fill="#26324a"/><path d="M48 140l12 56l12-56z" fill="#c8163f"/><circle cx="60" cy="88" r="52" fill="#e8b08a"/><path d="M10 74Q20 26 66 32q40 2 46 46Q70 40 10 74" fill="#999"/>',
 86,
 'click'
);

t.row.classList.add('solo');
t.enter(b,{y:300});

await t.say(b,'GOOD MORNING, MADAM! WELCOME TO 2027 CORPORATE!');
await t.say(b,'BAITHIYE... DARNE KI KOI BAAT NAHI. YAHAN REJECTION NAHI, SIRF SELECTION HOTA HAI! 😂');

/* Interview questions */

for(const [q,opts] of [
 [
  'CHALIYE MADAM, PEHLA SAWAAL... 2027 MEIN AAP KYA ACHIEVE KARNA CHAHTI HAIN?',
  [
   'Career mein dhamaka!',
   'Sukoon wali life!',
   'Sab kuch chahiye, package ke saath!'
  ]
 ],
 [
  'AAPKA CONFIDENCE LEVEL KITNA HAI?',
  [
   'Thoda sa... warm-up chal raha hai.',
   'Full coverage, waterproof!',
   'Itna ki HR bhi nervous ho jaye!'
  ]
 ],
 [
  'STRESS HANDLE KARNE KI CAPACITY KITNI HAI?',
  [
   'Golgappe milne tak!',
   'Situation ke hisaab se.',
   'Stress? Usko block kar diya!'
  ]
 ],
 [
  'AGAR LIFE MEIN KOI PROBLEM AA GAYI TOH KYA KAROGI?',
  [
   'Pehle panic, phir solution!',
   'Seedha comeback!',
   'Chai, golgappe aur fresh start!'
  ]
 ],
 [
  'LAST QUESTION... APNI LIFE KI BOSS BANNE KE LIYE READY HAIN?',
  [
   '100% ready!',
   'Boss toh pehle se hoon!',
   'Bas salary aur happiness time par chahiye!'
  ]
 ]
]){
 await t.say(b,q);

 const box=el(root,'choices');

 const pick=await Promise.race(
  opts.map(o=>ask(s,box,o,'cta gold').then(()=>o))
 );

 box.remove();

 gsap.to(b,{
  scale:1.18,
  duration:.3,
  yoyo:true,
  repeat:1
 });

 Sound.sfx('boing');

 await t.say(b,`"${pick}"?! WAH MADAM! KYA CONFIDENCE HAI!`);
 await s.wait(300);
}

/* HR final decision */

await t.say(b,'BAS MADAM... AAPKE ANSWERS SUNKAR HAMARI HR TEAM BHI IMPRESS HO GAYI!');
await t.say(b,'EK MINUTE... AAPKA RESULT CHECK KAR LETE HAIN.');

Sound.sfx('drumroll');

await s.wait(2100);

Sound.sfx('fanfare');

boom(innerWidth/2,innerHeight/2,250);

/* Selection letter */

const d=el(
 root,
 'offer',
 '<h2>🎉 SELECTION HO GAYA!</h2>'+
 '<p>Candidate: Indira</p>'+
 '<p>Position: CEO of Your Own Life</p>'+
 '<p>Salary: Happiness Unlimited</p>'+
 '<p>Bonus: Unexpected Beautiful Moments</p>'+
 '<p>Promotion: Personal Growth</p>'+
 '<p>Working Hours: As per your dreams</p>'+
 '<p>Stress Allowance: ZERO!</p>'+
 '<p>Leaves: Whenever you need a break</p>'+
 '<p>Manager: YOURSELF!</p>'+
 '<h3>CONGRATULATIONS!<br>YOU HAVE BEEN SELECTED AS THE CEO OF YOUR OWN LIFE — 2027.</h3>'+
 '<p>Joining Date: RIGHT NOW!</p>'
);

gsap.from(d,{
 y:-innerHeight,
 rotation:-15,
 duration:1,
 ease:'bounce.out'
});

gsap.from(d.children,{
 opacity:0,
 x:-40,
 stagger:.4,
 delay:1
});

await s.wait(1800);

await t.say(null,'AUR HAAN MADAM... 2027 MEIN APNI VALUE KABHI KAM MAT SAMAJHNA. YOU ARE THE BOSS!');

Sound.sfx('fanfare');
boom(innerWidth/2,innerHeight/2,120);

s.done();

}});
