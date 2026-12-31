Story.page(5,{music:"glam",transition:"pink",async run(s,root){
s.done();
const {el,rand}=FX, t=Toon.stage(s,root), boom=FX.emitter(s,root), g='#d9ae62', k='#2a1620';

el(root,'bulbs','<i></i>'.repeat(11));
el(root,'table');

/* Characters */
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
const party=()=>all.forEach((c,i)=>gsap.to(c,{y:-34,rotation:i%2?8:-8,duration:.3,delay:i*.07,yoyo:true,repeat:3}));
const star=c=>all.forEach(a=>a.classList.toggle('star',a===c));

/* 1. Sab namaste karte hain */
all.forEach(c=>c.classList.add('in'));
const hands=all.map(c=>{
 const h=el(c,'','🙏');
 h.style.cssText='position:absolute;left:0;right:0;bottom:38%;text-align:center;font-size:24px;z-index:2';
 return h;
});
const bow=()=>gsap.to(all,{scaleY:.82,transformOrigin:'50% 100%',duration:.45,yoyo:true,repeat:1,stagger:.05});
Sound.sfx('fanfare');
bow();
await t.say(null,'NAMASTE MADAM! 🙏 HAPPY NEW YEAR 2027!','Poori Makeup Gang');
hands.forEach(h=>h.remove());

/* 2. Wishes */
star(L);
await t.say(L,'MADAM, POORE SAAL AAPNE HUMEIN SAATH GHUMAYA... THANK YOU!');
star(F);
await t.say(F,'2027 MEIN AAPKA CONFIDENCE FULL COVERAGE, AUR TENSION ZERO!');
star(B);
await t.say(B,'MAKEUP BHI PERFECT, AUR GOLGAPPE BHI UNLIMITED!');

/* 3. Kajal ka rona */
Sound.music('night');
root.classList.add('dim');
J.classList.add('cry');
star(J);
await t.say(J,'*SNIFF*... MADAM, 2027 MEIN KABHI RONA MAT...');
J.classList.add('flood');
Sound.sfx('sadhorn');
await t.say(J,'WARNA AAPKE AANSUON KE SAATH MAIN BHI BEH JAUNGA!');

/* 4. Tissue */
star(M);
await t.say(M,'ARE KOI ISKO TISSUE DO! ISKA WATERPROOF FAIL HO GAYA!');
const ts=el(root,'tissue');
ts.style.width=ts.style.height='42px';
Sound.sfx('whoosh');
const to=J.getBoundingClientRect(), from=ts.getBoundingClientRect();
gsap.from(ts,{x:-innerWidth,rotation:-720,duration:.8});
await s.wait(900);
await gsap.to(ts,{x:to.left+to.width/2-from.left-from.width/2,y:to.bottom-from.top-52,duration:.6});
J.classList.remove('cry','flood');
star(J);
await t.say(J,'THANK YOU... AB THEEK HOON.');
ts.remove();

/* 5. End */
Sound.music('glam');
root.classList.remove('dim');
star(L);
await t.say(L,'MADAM, BAS EK REQUEST HAI...');
star(null);
await t.say(null,'HUMEIN HAMESHA APNE SAATH RAKHNA, PLEASE! 🥺','Poori Makeup Gang');

Sound.sfx('fanfare');
party();
boom(innerWidth/2,innerHeight/2,300);
s.every(1100,()=>{
 boom(rand(0,innerWidth),rand(60,innerHeight/2),45,{colors:['#f2708f','#ffd9e3',g]});
 party();
});
await t.say(null,'HAPPY NEW YEAR, MADAM!','Poori Makeup Gang');

}});