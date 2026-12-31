/* 02: A very serious funeral for 2026. */
Story.page(2, {
  music: "funeral", transition: "fade",
  async run(s, root) {
    s.done();
    const { el, rand, ask } = FX;
    // Smoke
    const smoke = FX.canvas(s, root);
    const puff = document.createElement("canvas"); puff.width = puff.height = 128;
    const g = puff.getContext("2d"), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(190,180,180,.16)"); grad.addColorStop(1, "rgba(190,180,180,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    const puffs = Array.from({ length: s.reduce ? 8 : 28 }, () => ({ x: rand(0, 1), y: rand(0.5, 1.2), r: rand(200, 520), vx: rand(-0.015, 0.015), vy: rand(0.008, 0.03) }));
    s.raf((dt) => {
      smoke.ctx.clearRect(0, 0, smoke.w, smoke.h);
      for (const p of puffs) {
        p.x += p.vx * dt; p.y -= p.vy * dt;
        if (p.y < 0.4) { p.y = 1.25; p.x = rand(0, 1); }
        smoke.ctx.drawImage(puff, p.x * smoke.w - p.r / 2, p.y * smoke.h - p.r / 2, p.r, p.r);
      }
    });
    // Falling calendar pages
    const M = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    let n = 0;
    const drop = () => {
      const c = el(root, "calpage", `<b>${M[n % 12]}</b><span>${1 + (n * 7) % 28}</span><em>2026</em>`); n++;
      c.style.left = rand(0, 94) + "%";
      gsap.fromTo(c, { y: -140, rotation: rand(-40, 40), rotationX: 0 }, { y: innerHeight + 140, rotation: rand(-200, 200), rotationX: rand(180, 720), x: rand(-120, 120), duration: rand(5, 8), ease: "none", onComplete: () => c.remove() });
    };
    if (!s.reduce) { drop(); s.every(750, drop); }

    const stage = el(root, "center");
    const year = el(stage, "tomb", `<div class="wreath"><i></i><i></i></div>
      <div class="frame-label">Shukriya,</div>
      <div class="year" data-t="2026">2026</div>
      <div class="dates">01.01.2026 — 31.12.2026</div>
      <div class="candles"><i></i><i></i><i></i><i></i></div>`);
    gsap.from(year, { scale: 1.6, opacity: 0, filter: "blur(20px)", duration: 2, ease: "power3.out" });
    const line = el(stage, "say");
    const say = async (t, hold = 1500, cls = "") => {
      line.className = "say " + cls; line.textContent = t;
      gsap.fromTo(line, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 });
      await s.wait(hold + 400);
    };
    await s.wait(900);
    await say("2026 KA DRAMA AB KHATAM!");
    await say("JO HUA SO HUA...");
    await say("AB PURANI FILE BAND KARO.");
    await say("NAYA SAAL HAI, NAYE NAKHRE KARO!");
    Sound.sfx("boom"); FX.shake(root, 18);
    await say("CHALO MADAM, 2027 MEIN ENTRY MAARO!", 1200, "loud red");

    const acts = el(stage, "acts");
    (await ask(s, acts, "2026 ko bye bolo", "cta blood")).remove();
    // Destruction countdown
    for (const t of ["3", "2", "1"]) {
      line.className = "say count"; line.textContent = t; Sound.sfx("boom"); FX.shake(stage, 10);
      gsap.fromTo(line, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35 });
      year.classList.add("glitch"); Sound.sfx("glitch");
      await s.wait(800);
    }
    line.textContent = "";
shatter(s, root, year.querySelector(".year"));
gsap.to(year, { opacity: 0, duration: 0.25 });

Sound.sfx("boom");
Sound.sfx("glitch");
FX.shake(root, 22);

await s.wait(1500);

year.remove();
line.remove();
acts.remove();

const chat = el(stage, "chat");

Sound.sfx("pop");
gsap.from(
    el(chat, "sys", "2026 KI FILE BAND KARO..."),
    { scale: 0, duration: 0.5, ease: "back.out(2.5)" }
);

Sound.sfx("sadhorn");
await s.wait(1700);

Sound.sfx("pop");
gsap.from(
    el(chat, "rip", "Kuch yaadein rakh lo, baaki drama DELETE MARO! 😂"),
    { y: 30, opacity: 0, duration: 0.5 }
);

await s.wait(1200);

Sound.sfx("pop");
gsap.from(
    el(chat, "sys", "2027... AB TERI BAARI HAI MADAM!"),
    { scale: 0, duration: 0.5, ease: "back.out(2.5)" }
);

s.done();

    // Break the "2026" glyphs into tiles and blow them apart.
    function shatter(s, root, node) {
      const box = node.getBoundingClientRect(), c = FX.canvas(s, root, "top");
      const off = document.createElement("canvas"); off.width = box.width; off.height = box.height;
      const o = off.getContext("2d"), cs = getComputedStyle(node);
      o.font = `${cs.fontSize} Anton`; o.fillStyle = "#e9e4e0"; o.textAlign = "center"; o.textBaseline = "middle";
      o.fillText("2026", box.width / 2, box.height / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data, S = Math.max(5, Math.round(box.width / 70)), bits = [];
      for (let y = 0; y < off.height; y += S) for (let x = 0; x < off.width; x += S)
        if (data[((y + (S >> 1)) * off.width + x + (S >> 1)) * 4 + 3] > 100)
          bits.push({ x: box.left + x, y: box.top + y, vx: (x - box.width / 2) * rand(0.6, 3) + rand(-90, 90), vy: rand(-520, 120), c: Math.random() < 0.18 ? "#e0262f" : "#e9e4e0" });
      s.raf((dt, t) => {
        c.ctx.clearRect(0, 0, c.w, c.h); c.ctx.globalAlpha = Math.max(0, 1 - t / 2.2);
        for (const b of bits) { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; c.ctx.fillStyle = b.c; c.ctx.fillRect(b.x, b.y, S - 1, S - 1); }
      });
    }
  },
});
