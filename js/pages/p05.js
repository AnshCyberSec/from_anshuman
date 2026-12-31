
Story.page(5,{music:"glam",transition:"pink",async run(s,root){
s.done();
const {el,rand}=FX, t=Toon.stage(s,root), boom=FX.emitter(s,root), g='#d9ae62', k='#2a1620';

el(root,'bulbs','<i></i>'.repeat(11));
el(root,'table');

/* Always visible next page button */
const nextBtn=el(root,'next','NEXT PAGE →','button');
s.on(nextBtn,'click',()=>{
 s.done();
});

/* Shapes and characters */

const R=(x,y,w,h,f,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="#1c1016" stroke-width="3"/>`;

const C=(n,b,y,p)=>Toon.make(t.row,n,b,y,p);

const L=C('Lipstick',`<path d="M32 70V36l56-30v64z" fill="#d5173f"/>${R(24,66,72,58,g)+R(18,120,84,76,'#8e1030',12)}`,90,'sparkle');

const F=C('Foundation',R(40,14,40,30,k)+R(48,40,24,22,g)+R(14,60,92,136,'#e3ab84',26),104,'boom');

const M=C('Mascara',R(46,4,28,44,'#5a2a7a')+R(24,46,72,150,'#7b3fa0',24),104,'squeak');

const E=C('Eyeliner','<path d="M60 2l12 46H48z" fill="#111"/>'+R(46,44,28,20,g)+R(28,62,64,134,'#1f6f8b',20),104,'click');

const J=C('Kajal','<path d="M60 4l24 52H36z" fill="#111"/>'+R(36,54,48,14,'#d8b08c')+R(22,66,76,130,'#33333d',14),110,'squeak');

const B=C('Brush','<path d="M24 60Q20 6 60 4t36 56z" fill="#f0b7a4"/>'+R(30,56,60,28,g)+R(34,82,52,116,'#b0455f',20),120,'boing');

const U=C('Blush','<path d="M18 62Q60-6 102 62z" fill="#444"/><circle cx="60" cy="130" r="56" fill="#f2708f" stroke="#1c1016" stroke-width="4"/>',116,'pop');

const all=[L,F,M,E,J,B,U];

/* Character animations */

const hop=c=>gsap.to(c,{
 y:-30,
 duration:.25,
 yoyo:true,
 repeat:1
});

const party=()=>all.forEach((c,i)=>gsap.to(c,{
 y:-34,
 rotation:i%2?8:-8,
 duration:.3,
 delay:i*.07,
 yoyo:true,
 repeat:3
}));

/* Sleeping makeup gang */

all.forEach(c=>c.classList.add('in','sleep'));

await t.say(null,'Shhhh... zzz... zzz...','Dressing table, raat 12 baje');

L.classList.remove('sleep');
Sound.sfx('fanfare');
hop(L);

await t.say(L,'ATTENTION EVERYONE! AAJ KI MEETING BAHUT IMPORTANT HAI!');
await t.say(L,'AAJ HUMARI MADAM KA NAYA SAAL HAI... AUR HUM SABSE PEHLE WISH KARENGE!');

for(const c of all){
 c.classList.remove('sleep');
 hop(c);
 Sound.sfx('pop');
 await s.wait(200);
}

await t.say(L,'SAB LOG IDHAR AAO! MADAM KO HAPPY NEW YEAR BOLNA HAI!');

/* Solo character spotlight */

const solo=async(c,anim,lines)=>{

 all.forEach(a=>a.classList.toggle('star',a===c));

 Sound.sfx('whoosh');

 gsap.fromTo(c,{
  ...anim
 },{
  x:0,
  y:0,
  rotation:0,
  scaleX:1,
  scaleY:1,
  duration:0.8,
  ease:'back.out(2)',
  overwrite:'auto'
 });

 for(const l of lines){
  await t.say(c,l);
 }
};

boom(innerWidth/2,innerHeight*.7,60,{
 colors:['#fff',g]
});

/* Lipstick */

await solo(L,{y:-200,rotation:-360},[
'MADAMMMMM! HAPPY NEW YEAR 2027!',
'POORE SAAL AAP HUMEIN APNE SAATH LEKAR GHUMTI RAHI...',
'KABHI COLLEGE, KABHI PARTY, KABHI FUNCTION... HUMNE BHI AAPKE SAATH POORA TOUR KAR LIYA!',
'ITNA PYAAR DENE KE LIYE THANK YOU MADAM... HUM TOH AAPKE PERMANENT COMPANION BAN GAYE HAIN!'
]);

/* Foundation */

await solo(F,{scaleX:4,scaleY:4},[
'MADAM, AAP HUMEIN ITNA PYAAR KARTI HAIN KI HUMARI BOTTLE BHI KABHI AKELI NAHI REHTI!',
'HAR SPECIAL OCCASION PAR HUMARI DUTY LAGA DETI HAIN!',
'2027 MEIN BHI AAPKA CONFIDENCE FULL COVERAGE RAHE... AUR TENSION ZERO COVERAGE!'
]);

/* Golgappa conversation */

all.forEach(a=>a.classList.remove('star'));

for(const [c,l] of [
 [L,'EK BAAT BATAUN? HUMARI MADAM KO GOLGAPPE KITNE PASAND HAIN!'],
 [F,'AREY HAAN! GOLGAPPE DEKHTE HI INKA MOOD CHANGE HO JATA HAI!'],
 [M,'AUR KHATTI-MEETHI CHUTNEY... USKE BINA TOH INKA GOLGAPPA ADHOORA HAI!'],
 [U,'BILKUL! CHUTNEY KAM HO JAYE TOH EXTRA CHAHIYE!'],
 [L,'HUM MAKEUP PRODUCTS HAIN... LEKIN GOLGAPPE WALE BHI INKE DIL KE KAAFI KAREEB HAIN!'],
 [B,'MADAM KI EK HI POLICY HAI... MAKEUP BHI PERFECT AUR GOLGAPPE BHI UNLIMITED!']
]){
 hop(c);
 await t.say(c,l);
}

party();

await t.say(null,'SACH BATAUN MADAM... AAP HAMARE LIYE KISI FARISHTE SE KAM NAHI HAIN!');

/* Mascara */

await solo(M,{scaleY:2.6},[
'MADAM, HUM AAPKI PALKO KO ITNA BEAUTIFUL BANATE HAIN...',
'KI AAP JAB PALKEIN JHAPKAATI HAIN, TOH LAGTA HAI KOI SPECIAL EFFECT CHAL RAHA HAI!',
'2027 MEIN AAPKI AANKHON MEIN SIRF KHUSHI, CHAMAK AUR SUCCESS DIKHNI CHAHIYE!'
]);

/* Eyeliner */

const line=el(root,'liner');

gsap.fromTo(line,{
 scaleX:0
},{
 scaleX:1,
 duration:1.4,
 ease:'none'
});

await solo(E,{x:-innerWidth},[
'LIFE MEIN CHAHE KITNI BHI ULTI-SEEDHI LINES AAYEIN...',
'LEKIN MADAM KA EYELINER HAMESHA PERFECT HONA CHAHIYE!',
'KYUNKI STYLE KE MAAMLE MEIN KOI COMPROMISE NAHI!'
]);

line.remove();

/* Makeup brush */

await solo(B,{y:-150,rotation:1080},[
'MADAM, HUMNE POORE SAAL AAPKA KITNA SAATH DIYA!',
'KABHI BLENDING, KABHI TOUCH-UP... HUMARI TOH FULL-TIME JOB CHALTI RAHI!',
'2027 MEIN BHI HUMEIN YAAD RAKHNA... HUM BHI FAMILY KA HISA HAIN!'
]);

/* Kajal emotional scene */

Sound.music('night');
root.classList.add('dim');
J.classList.add('cry');

await solo(J,{x:innerWidth/2},[
'*SNIFF*... SNIFF*...'
]);

await t.say(L,'AREY KAJAL BHAI! KYA HUA? ITNA EMOTIONAL KYUN HO RAHE HO?');

for(const l of [
'MADAM NE POORE SAAL HUMEIN ITNA PYAAR DIYA...',
'HAR ROZ HUMEIN APNI AANKHON MEIN JAGAH DI...',
'HUMARI WAJAH SE UNKI AANKHEIN AUR BHI SUNDAR LAGTI RAHI...',
'BAS MADAM SE EK CHHOTI SI REQUEST HAI...'
]){
 await t.say(J,l);
}

await s.wait(1000);

await t.say(J,'MADAM, 2027 MEIN EK PROMISE KAROGI?');
await t.say(J,'KABHI RONA MAT...');
await t.say(J,'WARNA AAPKE AANSUON KE SAATH MAIN BHI BEH JAUNGA!');

J.classList.add('flood');
Sound.sfx('sadhorn');

await s.wait(1500);

/* Lipstick interrupts the emotional drama */

Sound.music('glam');
root.classList.remove('dim');
FX.shake(root,18);

await t.say(L,'ABE O KAJAL! CHUP KAR! NEW YEAR HAI, EMOTIONAL DAMAGE MAT KAR!');
await t.say(M,'BHAI, ISKO KOI TISSUE DO... ISKA TOH WATERPROOF BHI KAAM NAHI KAR RAHA!');

const ts=el(root,'tissue');

gsap.from(ts,{
 x:-innerWidth,
 rotation:-720,
 duration:1
});

Sound.sfx('whoosh');

await t.say(F,'AREY, ISKA TOH WATERPROOF TEST FAIL HO GAYA!');

ts.remove();

J.classList.remove('cry','flood','star');

/* Final friendship message */

await t.say(L,'MADAM, EK BAAT BOLNI THI...');
await t.say(F,'AAP HUMEIN SIRF USE NAHI KARTI... HUM SABKA KHAYAL BHI RAKHTI HAIN.');
await t.say(M,'ISILIYE HUM BHI AAPKE HAR SPECIAL MOMENT KA HISA BANNA CHAHTE HAIN.');
await t.say(J,'BAS 2027 MEIN HAMESHA HASTI REHNA... AUR AANKHON MEIN AANSU SIRF KHUSHI KE HONA!');
await t.say(null,'THANK YOU MADAM! ITNA PYAAR DENE KE LIYE. AAPKI MAKEUP GANG HAMESHA AAPKE SAATH HAI!');

/* Grand finale */

Sound.sfx('fanfare');
party();

boom(innerWidth/2,innerHeight/2,300);

s.every(1100,()=>{
 boom(
  rand(0,innerWidth),
  rand(60,innerHeight/2),
  45,
  {colors:['#f2708f','#ffd9e3',g]}
 );
 party();
});

await t.say(null,'HAPPY NEW YEAR 2027!!!');

s.done();

}});
