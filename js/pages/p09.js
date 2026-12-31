
/* 09: Real talk. Quiet on purpose. */
Story.page(9, {
  music: "night",
  transition: "night",

  async run(s, root) {

    s.done();
    const { el, rand } = FX;

    const sky = FX.canvas(s, root);
    const falling = [];

    const stars = Array.from({ length: 230 }, () => ({
      x: rand(0, 1),
      y: Math.pow(Math.random(), 1.3),
      r: rand(0.3, 1.5),
      p: rand(0, 6),
      v: rand(0.4, 1.4)
    }));

    const shoot = (
      x = rand(0.3, 1) * sky.w,
      y = rand(0, 0.3) * sky.h
    ) => falling.push({ x, y, life: 1 });

    /* Starry night animation */

    s.raf((dt, t) => {

      const g = sky.ctx;

      g.clearRect(0, 0, sky.w, sky.h);

      for (const st of stars) {

        g.globalAlpha =
          0.35 + 0.4 * Math.sin(t * st.v + st.p);

        g.fillStyle = "#fff6e6";

        g.beginPath();
        g.arc(
          st.x * sky.w,
          st.y * sky.h,
          st.r,
          0,
          6.3
        );

        g.fill();
      }

      for (let i = falling.length - 1; i >= 0; i--) {

        const f = falling[i];

        f.life -= dt * 0.8;
        f.x -= 420 * dt;
        f.y += 190 * dt;

        if (f.life <= 0) {
          falling.splice(i, 1);
          continue;
        }

        const tr = g.createLinearGradient(
          f.x,
          f.y,
          f.x + 130,
          f.y - 59
        );

        tr.addColorStop(0, "#fff6e6");
        tr.addColorStop(1, "#fff6e600");

        g.globalAlpha = Math.min(1, f.life * 2);
        g.strokeStyle = tr;
        g.lineWidth = 1.6;

        g.beginPath();
        g.moveTo(f.x, f.y);
        g.lineTo(f.x + 130, f.y - 59);
        g.stroke();
      }

      g.globalAlpha = 1;
    });

    el(root, "glow-night");
    el(root, "moon");
    el(root, "hills");

    s.on(root, "pointerdown", (e) => {
      shoot(e.clientX, e.clientY);
    });

    s.every(7000, () => shoot());

    /* Friendship letter */

    const STANZAS = [

      [
        "Suno Indira... ek baat seriously bolni thi."
      ],

      [
        "Ek aur saal khatam ho gaya...",
        "Aur honestly, pata hi nahi chala kab itna time nikal gaya."
      ],

      [
        "2026 mein bahut kuch hua hoga.",
        "Kuch moments aise honge jinhe yaad karke hasi aati hogi...",
        "Aur kuch aise bhi, jinhe shayad dobara yaad nahi karna chahti hogi."
      ],

      [
        "Lekin ek baat yaad rakhna...",
        "Har din perfect hona zaroori nahi hota.",
        "Kabhi slow hona, confused hona, ya thak jaana bhi bilkul normal hai."
      ],

      [
        "Aur please, khud ko kabhi kisi aur se compare mat karna.",
        "Teri journey teri hai.",
        "Apni speed se chalna, bas rukna mat."
      ],

      [
        "Kabhi career ka pressure ho, kabhi life ki tension...",
        "Kabhi bina kisi reason ke mood off ho...",
        "Toh sab kuch akele handle karne ki zaroorat nahi hai."
      ],

      [
        "Main tera dost hoon, aur friendship mein itna toh banta hai.",
        "Kabhi hasi-mazaak, kabhi bakwaas, kabhi serious conversations...",
        "Aur zaroorat padne par ek doosre ka saath."
      ],

      [
        "2027 mein bas itna chahta hoon...",
        "Tu apne dreams ke aur kareeb pahunche.",
        "Khud par proud feel kare.",
        "Aur chhoti-chhoti khushiyon ko enjoy karna kabhi na bhoole."
      ],

      [
        "Aur haan...",
        "Chahe kitne bhi saal badal jaayein,",
        "Apni dosti ka calendar expire nahi hone denge! ❤️"
      ],

      [
        "Keep smiling. Keep growing.",
        "And always be yourself."
      ]

    ];

    const box = el(root, "letter");

    await s.wait(1500);

    for (let i = 0; i < STANZAS.length; i++) {

      box.innerHTML = "";

      for (const text of STANZAS[i]) {

        const p = el(
          box,
          i === STANZAS.length - 1 ? "end" : "",
          text,
          "p"
        );

        gsap.from(p, {
          opacity: 0,
          y: 14,
          filter: "blur(6px)",
          duration: 1.8,
          ease: "power2.out"
        });

        await s.wait(1400 + text.length * 48);
      }

      if (i === STANZAS.length - 1) break;

      await s.wait(900);

      await gsap.to(box.children, {
        opacity: 0,
        y: -10,
        duration: 1
      });

      await s.wait(350);
    }

    /* Personal signature */

    const sign = el(
      box,
      "sign",
      `— ${CONFIG.from}`,
      "p"
    );

    gsap.from(sign, {
      opacity: 0,
      duration: 2
    });

    shoot();

    await s.wait(500);
    shoot();

    await s.wait(1500);

    s.done();

  },
});
