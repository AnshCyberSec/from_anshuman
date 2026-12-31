/* Golgappa stall */
Story.page(3,{music:"circus",transition:"meme",async run(s,root){
s.done();
const {el}=FX, boom=FX.emitter(s,root);

el(root,'board','INDIRA JI KA GOLGAPPA & FUTURE COUNTER');

const msg=el(root,'gmsg','Aaiye Madam! Aaj golgappe ke saath FREE mein future bhi milega. Ek-ek puri tap karo... kismat ka masala andar hai! 😂');
const plate=el(root,'plate');

const W=[
'2027 mein badi MNC ka offer letter aaye... aur HR khud bole: Madam, salary expectation aap batao! 💰',
'Code ek hi baar mein run ho. Compiler bhi bole: Wah Madam, kya talent hai! 😂',
'Salary credit ka message aaye aur account balance dekhkar khud ko PINCH karna pade!',
'Friday ko production bug na aaye... aur manager bhi weekend pe message na kare. 🙏',
'promoteTo("Senior Developer"); // salary bhi upgrade karna mat bhoolna!',
'catch (Tension t) { golgappaKhao(); } // chutney extra, tension zero!'
];

let n=0;

W.forEach((w,i)=>{
 const b=el(plate,'puri','<i></i>','button');

 gsap.from(b,{
  y:-innerHeight,
  delay:i*.15,
  duration:.8,
  ease:'bounce.out'
 });

 s.on(b,'click',()=>{
  b.disabled=true;
  Sound.sfx('pop');

  const r=b.getBoundingClientRect();

  boom(
   r.x+r.width/2,
   r.y+r.height/2,
   50,
   {colors:['#8a4b12','#c9791d','#6fbf3a'],round:true}
  );

  gsap.to(b,{
   scale:0,
   rotation:200,
   duration:.4
  });

  msg.textContent=w;

  gsap.fromTo(
   msg,
   {scale:.6,rotation:-3},
   {scale:1,rotation:0,ease:'back.out(3)'}
  );

  if(++n===W.length){
   Sound.sfx('fanfare');
   boom(innerWidth/2,innerHeight/2,200);
   msg.textContent="Bas Madam! Itni kismat ek plate mein nahi aati... 2027 mein sab milega! 😂";
   s.done();
  }
 });
});
}});