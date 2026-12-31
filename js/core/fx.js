/* Reusable animation helpers. All take a page scope so they stop with the page. */
window.FX = (() => {
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[(Math.random() * a.length) | 0];

  function el(parent, cls, html = "", tag = "div") {
    const e = document.createElement(tag);
    e.className = cls; e.innerHTML = html; parent.appendChild(e);
    return e;
  }

  // Full-page canvas that follows the window size. Returns {ctx, w, h, canvas}.
  function canvas(s, parent, cls = "") {
    const cv = el(parent, "fx " + cls, "", "canvas");
    const c = { canvas: cv, ctx: cv.getContext("2d"), w: 0, h: 0 };
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      c.w = innerWidth; c.h = innerHeight; cv.width = c.w * d; cv.height = c.h * d;
      c.ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size(); s.on(window, "resize", size);
    return c;
  }

  // Physics confetti / powder / sparks on its own layer.
  function emitter(s, parent) {
    const c = canvas(s, parent, "top"), parts = [];
    const COLORS = ["#ff3d7f", "#ffd23f", "#21d4a7", "#4d8dff", "#ffffff", "#ff7a2f"];
    s.raf((dt) => {
      c.ctx.clearRect(0, 0, c.w, c.h);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt; p.vy += p.g * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
        if (p.life <= 0 || p.y > c.h + 30) { parts.splice(i, 1); continue; }
        c.ctx.save(); c.ctx.translate(p.x, p.y); c.ctx.rotate(p.a);
        c.ctx.globalAlpha = Math.min(1, p.life); c.ctx.fillStyle = p.color;
        if (p.round) { c.ctx.beginPath(); c.ctx.arc(0, 0, p.size / 2, 0, 6.3); c.ctx.fill(); }
        else c.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2 * Math.abs(Math.cos(p.a * 2)) + 1);
        c.ctx.restore();
      }
    });
    return (x, y, n = 80, o = {}) => {
      if (s.reduce) n = Math.ceil(n / 4);
      for (let i = 0; i < n && parts.length < 900; i++) {
        const a = rand(0, 6.283), v = rand(80, o.power || 560);
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.lift ?? 220), g: o.g ?? 620, a, va: rand(-8, 8),
          size: rand(5, o.size || 13), life: rand(1.4, o.life || 3), color: pick(o.colors || COLORS), round: o.round });
      }
    };
  }

  // Typewriter with key clicks.
  async function type(s, node, text, speed = 55) {
    node.classList.add("typing");
    for (let i = 1; i <= text.length; i++) {
      node.textContent = text.slice(0, i);
      if (text[i - 1] !== " ") Sound.sfx("type");
      await s.wait(s.reduce ? 8 : speed + rand(-15, 30));
    }
    node.classList.remove("typing");
  }

  // Characters decode from noise into the final text.
  function scramble(s, node, text, ms = 900) {
    const G = "!<>-_\\/[]{}=+*^?#%@$&01";
    return new Promise((res) => {
      const t0 = performance.now();
      const id = s.every(40, () => {
        const p = (performance.now() - t0) / ms;
        node.textContent = [...text].map((ch, i) => (ch === " " || i / text.length < p ? ch : pick(G))).join("");
        if (p >= 1) { clearInterval(id); node.textContent = text; res(); }
      });
    });
  }

  function shake(node, power = 14) {
    if (Story.reduce) return;
    gsap.fromTo(node, { x: -power }, { x: 0, duration: 0.5, ease: "elastic.out(1,0.15)", clearProps: "x" });
  }

  // A button that resolves when pressed.
  function ask(s, parent, label, cls = "cta") {
    const b = el(parent, cls, label, "button");
    gsap.from(b, { scale: 0.4, opacity: 0, duration: 0.6, ease: "back.out(2)" });
    return new Promise((res) => s.on(b, "click", () => { Sound.sfx("click"); b.disabled = true; res(b); }, { once: true }));
  }

  return { rand, pick, el, canvas, emitter, type, scramble, shake, ask };
})();
