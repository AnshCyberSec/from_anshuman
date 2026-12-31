/* Talking cartoon helpers for pages 3-6 */
window.Toon=(()=>{
const {el}=FX, K='#1c1016';
const face=(y=100)=>`<g class="face"><g class="eyes">${[44,76].map(x=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${x+1}" cy="${y+2}" r="6" fill="${K}"/><circle cx="${x+3}" cy="${y-1}" r="2" fill="#fff"/>`).join('')}</g><ellipse class="mouth" cx="60" cy="${y+28}" rx="11" ry="3" fill="#5a0b20" stroke="${K}" stroke-width="3"/><g class="tears" fill="#3a3a48">${[38,82].map(x=>`<path d="M${x} ${y+12}q-8 34 0 56q9-18 0-56"/>`).join('')}</g></g>`;
function make(parent,name,body,y,pitch){
 const n=el(parent,'who',`<svg viewBox="0 0 120 200">${body}${face(y)}</svg><span>${name}</span>`);
 n.pitch=pitch; return n;
}
function stage(s,root){
 const box=el(root,'talkbox','<b></b><p></p>'), row=el(root,'cast');
 let skip=false; s.on(root,'click',()=>skip=true);
 async function say(c,text,name){
  const all=c?[c]:[...row.children];
  all.forEach(a=>a.classList.add('talk'));
  box.classList.add('on'); box.firstChild.textContent=name||(c?c.lastElementChild.textContent:'Sab ek saath');
  const p=box.lastChild; skip=false;
  for(let i=1;i<=text.length;i++){
   if(skip){p.textContent=text;break;}
   p.textContent=text.slice(0,i);
   if(i%3==0){Sound.sfx('type'); if(i%24==0&&c&&c.pitch)Sound.sfx(c.pitch);}
   await s.wait(30);
  }
  all.forEach(a=>a.classList.remove('talk'));
  skip=false;
  for(let t=Math.min(3200,900+text.length*30);t>0&&!skip;t-=100) await s.wait(100);
 }
 const enter=(c,from)=>{c.classList.add('in');Sound.sfx('pop');gsap.from(c,{duration:.9,ease:'back.out(1.8)',...from});};
 return {row,box,say,enter};
}
return {make,stage};
})();
