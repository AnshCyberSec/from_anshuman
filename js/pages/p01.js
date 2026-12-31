/* 01: The secret file. The portrait is drawn by the original animated-ascii.js engine. */
Story.page(1, {
  music: "suspense", transition: "terminal", ownNext: true, ownSong: true,
  async run(s, root) {
    s.done();
    const { el, type, ask } = FX;
    const P = window.AsciiPortrait;
    const term = el(root, "term");
    s.add(() => { P.stop(); document.body.classList.remove("portrait-on"); });

    // Black screen, blinking cursor. One tap starts the show (and unlocks sound).
    const cursor = el(term, "line typing");
    const gate = el(root, "gate", `<button class="ghost" id="begin">Tap to open the secret file</button>
      <small>Headphones recommended</small>`);
    await new Promise((res) => s.on(s.$("#begin"), "click", () => { Sound.unlock(); Sound.sfx("click"); res(); }, { once: true }));
    gate.remove(); cursor.remove();

    for (const text of ["INITIALIZING SECRET MISSION...", "TARGET IDENTIFIED...", "ACCESS GRANTED."]) {
      const line = el(term, "line" + (text.startsWith("ACCESS") ? " ok" : ""));
      await type(s, line, text, 60);
      await s.wait(550);
    }
    Sound.sfx("sparkle");
    await s.wait(500);
    await type(s, el(term, "line big"), "Congratulations! You have been selected for a very special mission.", 34);
    await s.wait(1500);
    await type(s, el(term, "line warn"), "WARNING: This website contains extreme levels of nonsense, unnecessary drama and unlimited friendship.", 28);
    await s.wait(2200);

    // Photo load hoti hai assets/indira.* se (ya my-portrait.js se). Koi button nahi.
    for (const e of ["jpg","jpeg","png","webp"]) {
      if (P.hasPhoto()) break;
      try {
        const r = await fetch("assets/indira." + e); if (!r.ok) continue;
        const blob = await r.blob();
        await new Promise((res) => { s.on(window, "ascii-ready", res, { once: true }); P.loadFile(blob); });
      } catch { console.warn("Photo missing: assets/indira." + e); }
    }
    // The big reveal.
    await gsap.to(term, { opacity: 0, duration: 0.8 });
    term.remove();
    s.song();              // gaana photo se thoda pehle
    await s.wait(300);
    if (P.hasPhoto()) {
      document.body.classList.add("portrait-on");
      P.play(); Sound.sfx("boom");
      const tag = el(root, "ptag", `<span></span>`);
      await s.wait(3600);
      FX.scramble(s, tag.firstChild, `TARGET: ${CONFIG.friend.toUpperCase()}`, 1100);
      await s.wait(1400);
    } else {
      const name = el(root, "noface", "<span></span>");
      Sound.sfx("boom");
      await FX.scramble(s, name.firstChild, CONFIG.friend.toUpperCase(), 1500);
    }
    await s.wait(8000);   // photo aur gaana kitni der: 8000 = 8 second
    s.done(); Story.next();
  },
});