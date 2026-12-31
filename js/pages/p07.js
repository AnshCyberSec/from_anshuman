
/* Particle portal: spark -> ring -> flight -> 2027 */
Story.page(7,{music:"epic",transition:"warp",async run(s,root){
    s.done();

const {el,rand}=FX;
const c=FX.canvas(s,root), x=c.ctx;
const N=innerWidth<700?1100:2400;

const off=document.createElement('canvas');
off.width=600;
off.height=220;

const o=off.getContext('2d');

o.font='900 190px Anton, Impact, sans-serif';
o.textAlign='center';
o.textBaseline='middle';
o.fillText('2027',300,115);

const d=o.getImageData(0,0,600,220).data;
const pts=[];

for(let j=0;j<220;j+=3){
 for(let i=0;i<600;i+=3){
  if(d[(j*600+i)*4+3]>128){
   pts.push([i-300,j-110]);
  }
 }
}

const P=Array.from({length:N},(_,i)=>({
 x:0,
 y:0,
 a:rand(0,6.283),
 r:rand(.85,1.15),
 z:rand(.05,1),
 t:pts[i*pts.length/N|0],
 c:['#ffd97a','#ff9d42','#fff3d0','#8fb8ff'][i%4]
}));

const T=s.reduce?14:0;

s.raf((dt,time)=>{

 const t=time+T;
 const w=c.w,h=c.h,cx=w/2,cy=h/2;
 const R=Math.min(w,h)*.34;
 const k=Math.min(w/640,1.8);

 x.globalCompositeOperation='source-over';
 x.fillStyle='rgba(5,3,14,.28)';
 x.fillRect(0,0,w,h);

 x.globalCompositeOperation='lighter';

 /* Golden portal waves */

 if(t>7&&t<14){

  for(let n=0;n<5;n++){

   x.strokeStyle=`hsla(${35+n*12},100%,60%,.25)`;
   x.lineWidth=14;
   x.beginPath();

   for(let i=0;i<=w;i+=20){
    x.lineTo(
     i,
     cy+Math.sin(i*.008+t*2+n)*h*.18+(n-2)*40
    );
   }

   x.stroke();
  }

  x.strokeStyle='rgba(255,205,110,.7)';
  x.lineWidth=2;

  for(let n=0;n<8;n++){

   const z=((n/8+(t-7)*.22)%1);
   const sc=z*z*3;

   for(const side of[-1,1]){

    const px=cx+side*R*(.5+sc*2);
    const bh=R*sc*2.4;

    x.strokeRect(
     px-R*sc*.2,
     cy-bh/2,
     R*sc*.4,
     bh
    );

    x.beginPath();
    x.arc(
     px,
     cy-bh/2,
     R*sc*.2,
     Math.PI,
     0
    );
    x.stroke();
   }
  }
 }

 /* Particle movement */

 P.forEach((p,i)=>{

  let tx,ty,size=2;

  if(t<1.5){

   if(i>2&&i>t*t*60)return;

   tx=rand(-8,8);
   ty=rand(-8,8);
   size=3;

  }else if(t<7){

   const a=p.a+t*(1.4-p.r*.6);
   const open=t>5.5?1+(t-5.5)**3*1.6:1;

   tx=Math.cos(a)*R*p.r*open;
   ty=Math.sin(a)*R*p.r*open;

  }else if(t<14){

   p.z-=dt*.35;
   if(p.z<.03)p.z=1;

   tx=Math.cos(p.a)*R*p.r*.35/p.z;
   ty=Math.sin(p.a)*R*p.r*.35/p.z;

   size=3*(1-p.z)+.5;

  }else{

   tx=p.t[0]*k+Math.sin(t*2+i)*1.5;
   ty=p.t[1]*k-h*.1+Math.cos(t*2+i)*1.5;

   size=2.4;
  }

  const e=Math.min(1,dt*(t<7?5:t<14?14:3));

  p.x+=(tx-p.x)*e;
  p.y+=(ty-p.y)*e;

  x.fillStyle=p.c;
  x.fillRect(cx+p.x,cy+p.y,size,size);

 });

});

/* Text sequence */

const say=el(root,'title7');

const show=async(text)=>{
 const n=el(say,'',text);

 gsap.from(n,{
  opacity:0,
  y:30,
  letterSpacing:'.5em',
  duration:1.2
 });

 Sound.sfx('sparkle');
 await s.wait(1500);
};

/* Portal opening */

await s.wait(Math.max(0,1500-T*1000));

Sound.sfx('whoosh');

await s.wait(s.reduce?0:4000);

Sound.sfx('boom');

await s.wait(s.reduce?300:8500);

Sound.sfx('boom');
Sound.sfx('hero');

await s.wait(1800);

/* Personal message */

for(const l of[
 'GOODBYE, 2026.',
 'HELLO, 2027.',
 'INDIRA... THIS YEAR IS YOURS.',
 'MORE LAUGHTER. MORE ADVENTURES.',
 'AND A LOT MORE REASONS TO SMILE!'
]){
 await show(l);
}

s.done();

}});
