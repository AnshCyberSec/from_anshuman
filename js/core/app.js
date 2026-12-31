/* Story engine: one page at a time, cinematic transitions, navigation, cleanup.
   Each file in js/pages/ calls Story.page(number, {...}). */
window.Story = (() => {
  const pages = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const unlocked = new Set();
  let index = -1, scope = null, busy = false;
  const $ = (s) => document.querySelector(s);

  // Everything a page starts goes through its scope, so leaving the page stops all of it.
  function makeScope(root) {
    let alive = true;
    const cleanups = [];
    const s = {
      root, reduce,
      get alive() { return alive; },
      $: (q) => root.querySelector(q),
      $$: (q) => [...root.querySelectorAll(q)],
      // After the page is left, pending waits simply never resolve.
      wait: (ms) => new Promise((res) => { const id = setTimeout(() => alive && res(), ms); cleanups.push(() => clearTimeout(id)); }),
      every(ms, fn) { const id = setInterval(fn, ms); cleanups.push(() => clearInterval(id)); return id; },
      on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); },
      raf(fn) {                     // fn(dtSeconds, elapsedSeconds)
        let id, last = performance.now(); const t0 = last;
        const loop = (now) => { if (!alive) return; id = requestAnimationFrame(loop); fn(Math.min(0.05, (now - last) / 1000), (now - t0) / 1000); last = now; };
        id = requestAnimationFrame(loop); cleanups.push(() => cancelAnimationFrame(id));
      },
      add(fn) { cleanups.push(fn); },
      done() { unlocked.add(index); paintNav(true); },   // allow "Next"
      kill() { alive = false; cleanups.splice(0).forEach((f) => f()); },
    };
    return s;
  }

  function paintNav(pop) {
    const p = pages[index];
    $("#count").textContent = String(index + 1).padStart(2, "0") + " / " + pages.length;
    $("#bar").style.transform = `scaleX(${(index + 1) / pages.length})`;
    $("#prev").disabled = index === 0;
    const can = unlocked.has(index) && index < pages.length - 1;
    const next = $("#next");
    next.disabled = !can;
    next.style.visibility = p && p.ownNext ? "hidden" : "visible";
    next.classList.toggle("ready", can);
    if (pop && can && !p.ownNext) gsap.fromTo(next, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" });
  }

  function mount(i) {
    index = i;
    const p = pages[i];
    const root = $("#scene");
    document.body.dataset.page = p.id;
    root.className = "page p" + p.id;
    root.innerHTML = "";
    scope = makeScope(root);
    const mine = scope;
    const ctx = gsap.context(() => {}, root);
    mine.add(() => ctx.revert());
    paintNav();
    if (window.SONG) { SONG.pause(); window.SONG = null; }
    Sound.music(p.music);
    // Page ka gaana: assets/songs/song<page number>.mp3
    let started = false;
    // Screen wala page number : song number
    const SONG_FOR = { 1: 1, 2: 2, 3: 3, 6: 4 };
    mine.song = (n = SONG_FOR[i + 1]) => {
      if (!n || started) return; started = true;
      const a = new Audio((window.SONGS && SONGS[n]) || `assets/songs/song${n}.mp3`);
      a.loop = true; a.volume = 0.8; a.muted = Sound.muted;
      const play = () => scope === mine && a.play().then(() => {
        if (scope !== mine) return a.pause();
        window.SONG = a; Sound.music(p.music);
      }).catch(() => {});
      play(); mine.on(window, "pointerup", () => { if (!window.SONG) play(); }); mine.add(() => a.pause());
    };
    if (!p.ownSong) mine.song();   // page 1 apna gaana khud shuru karta hai
    ctx.add(() => { p.run(mine, root); });
  }

  // Each destination page chooses how it is revealed.
  async function transition(kind, swap) {
    const c = $("#curtain");
    c.className = "t-" + kind;
    c.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i>";
    const bars = c.children;
    gsap.set(c, { display: "flex", opacity: 1, clipPath: "none" });
    let enter, leave;
    if (reduce || kind === "fade" || kind === "night") {
      const d = kind === "night" ? 0.9 : 0.35;
      enter = gsap.fromTo(c, { opacity: 0 }, { opacity: 1, duration: d });
      leave = () => gsap.to(c, { opacity: 0, duration: d });
    } else if (kind === "iris") {
      enter = gsap.fromTo(c, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.6, ease: "power3.in" });
      leave = () => gsap.to(c, { clipPath: "circle(0% at 50% 50%)", duration: 0.6, ease: "power3.out" });
    } else if (kind === "gold") {            // theatre curtains close and open
      enter = gsap.fromTo(bars, { xPercent: (i) => (i < 3 ? -320 : 320) }, { xPercent: 0, duration: 0.8, ease: "power2.inOut" });
      leave = () => gsap.to(bars, { xPercent: (i) => (i < 3 ? -320 : 320), duration: 0.9, ease: "power2.inOut" });
    } else {                                 // staggered stripes (terminal / meme / pink / warp)
      const from = kind === "meme" ? -101 : 101;
      enter = gsap.fromTo(bars, { yPercent: (i) => (i % 2 ? -from : from) }, { yPercent: 0, duration: 0.45, stagger: 0.05, ease: "power3.in" });
      leave = () => gsap.to(bars, { yPercent: (i) => (i % 2 ? from : -from), duration: 0.5, stagger: 0.05, ease: "power3.out" });
    }
    Sound.sfx("whoosh");
    await enter;
    swap();
    await leave();
    gsap.set(c, { display: "none" });
  }

  async function go(i) {
    if (busy || i === index || i < 0 || i >= pages.length) return;
    busy = true;
    await transition(pages[i].transition || "fade", () => {
      if (scope) scope.kill();
      mount(i);
    });
    busy = false;
  }
  const next = () => { if (unlocked.has(index)) go(index + 1); };
  const prev = () => go(index - 1);

  function start() {
    $("#next").onclick = () => { Sound.sfx("click"); next(); };
    $("#prev").onclick = () => { Sound.sfx("click"); prev(); };
    const mute = $("#mute");
    mute.onclick = () => {
      const m = Sound.toggle();
      if (window.SONG) SONG.muted = m;
      mute.setAttribute("aria-pressed", m);
      mute.querySelector("span").textContent = m ? "Sound off" : "Sound on";
    };
    addEventListener("pointerdown", () => Sound.unlock());
    addEventListener("keydown", (e) => {
      Sound.unlock();
      if (e.repeat) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") next();
      if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
    });
    // Swipe left / right on touch screens (pages can opt out with data-noswipe).
    let x0 = null, y0 = 0;
    addEventListener("touchstart", (e) => { x0 = e.target.closest("[data-noswipe],button") ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
      x0 = null;
    }, { passive: true });
    pages.splice(0, pages.length, ...pages.filter(Boolean));
    mount(0);
  }

  return {
    page: (n, def) => { def.id = n; pages[n - 1] = def; },
    start, next, prev, go, reduce,
    restart() { unlocked.clear(); go(0); },
  };
})();