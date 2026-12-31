/* Original sound design, synthesised live with the Web Audio API (no audio files).
   Sound starts only after a tap, as browsers require. */
window.Sound = (() => {
  let ac, master, musicBus, noiseBuf, timer, current = null, muted = false;

  function unlock() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.8;
      const comp = ac.createDynamicsCompressor();
      master.connect(comp); comp.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (current && !window.SONG) start(current);
    }
    if (ac.state === "suspended") ac.resume();
  }

  // One note: frequency, delay (s), length (s), waveform, volume, pitch to glide to.
  function tone(f, at = 0, len = 0.2, type = "sine", vol = 0.2, to, attack = 0.01, bus = master) {
    if (!ac) return;
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + 0.05);
  }
  // Filtered noise: claps, whooshes, booms, drum hits.
  function noise(at = 0, len = 0.2, freq = 1000, vol = 0.3, type = "bandpass", to, bus = master) {
    if (!ac) return;
    const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.setValueAtTime(freq, t);
    if (to) f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random()); s.stop(t + len);
  }

  const SFX = {
    type: () => tone(900 + Math.random() * 500, 0, 0.035, "square", 0.04),
    click: () => tone(600, 0, 0.08, "triangle", 0.2, 900),
    whoosh: () => noise(0, 0.6, 250, 0.35, "bandpass", 4000),
    boom: () => { tone(110, 0, 1.4, "sine", 0.7, 30); noise(0, 0.9, 500, 0.5, "lowpass", 60); },
    pop: () => tone(300, 0, 0.12, "sine", 0.35, 1200),
    boing: () => { tone(180, 0, 0.16, "triangle", 0.35, 620); tone(620, 0.16, 0.3, "triangle", 0.25, 200); },
    squeak: () => [0, 0.11].forEach((a) => tone(1700, a, 0.09, "sine", 0.22, 2900)),
    error: () => [0, 0.17].forEach((a) => tone(210, a, 0.14, "sawtooth", 0.18)),
    sparkle: () => [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, i * 0.06, 0.45, "sine", 0.12)),
    glitch: () => { for (let i = 0; i < 8; i++) tone(100 + Math.random() * 1800, i * 0.035, 0.03, "square", 0.1); },
    clap: () => { noise(0, 0.09, 1400, 0.8); noise(0.012, 0.11, 2200, 0.5); },
    drumroll: () => { for (let i = 0; i < 40; i++) noise(i * 0.05, 0.07, 260, 0.08 + i * 0.008); },
    fanfare: () => [[523, 0], [523, 0.14], [523, 0.28], [784, 0.45], [1047, 0.7]].forEach(([f, a], i) => {
      tone(f, a, i > 2 ? 0.9 : 0.13, "sawtooth", 0.12); tone(f / 2, a, i > 2 ? 0.9 : 0.13, "triangle", 0.2);
    }),
    sadhorn: () => [[294, 0], [277, 0.45], [262, 0.9], [247, 1.35]].forEach(([f, a], i) =>
      tone(f, a, i === 3 ? 1.2 : 0.4, "sawtooth", 0.13, i === 3 ? 220 : 0, 0.05)),
    hero: () => [196, 294, 392, 587].forEach((f) => tone(f, 0, 1.6, "sawtooth", 0.09, f * 1.01, 0.15)),
    firework: () => { noise(0, 0.5, 3000, 0.25, "highpass"); tone(90, 0, 0.5, "sine", 0.3, 40); },
  };

  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);       // MIDI note → Hz
  const pad = (notes, len, vol, type = "triangle") =>
    notes.forEach((n) => tone(hz(n), 0, len, type, vol, 0, len * 0.35, musicBus));
  const note = (n, at, len, vol, type = "sine") => tone(hz(n), at, len, type, vol, 0, 0.01, musicBus);

  // Each page's loop: [seconds per step, function(step)]
  const MUSIC = {
    suspense: [0.75, (i) => { if (i % 8 === 0) pad([38, 45], 6, 0.11, "sawtooth"); note(38, 0, 0.18, 0.2); if (i % 4 === 2) note([74, 77, 73][(i >> 2) % 3], 0, 1.6, 0.05); }],
    funeral: [0.9, (i) => { if (i % 4 === 0) pad([[45, 52, 60], [41, 48, 57]][(i >> 2) % 2], 3.8, 0.06); note([69, 68, 67, 64][i % 4], 0, 0.8, 0.07, "triangle"); }],
    circus: [0.2, (i) => { note([48, 55, 43, 55][i % 4], 0, 0.14, 0.11, "square"); if (i % 2 === 0) note([72, 76, 79, 76, 74, 77, 81, 77][(i >> 1) % 8], 0, 0.16, 0.06, "triangle"); }],
    sneaky: [0.34, (i) => { const n = [52, 0, 55, 0, 58, 57, 55, 0][i % 8]; if (n) note(n, 0, 0.14, 0.2, "triangle"); if (i % 4 === 2) noise(0, 0.05, 7000, 0.07, "highpass", 0, musicBus); }],
    glam: [0.25, (i) => { if (i % 4 === 0) tone(130, 0, 0.18, "sine", 0.28, 45, 0.005, musicBus); if (i % 4 === 2) noise(0, 0.05, 8000, 0.1, "highpass", 0, musicBus); if (i % 8 === 0) pad([[60, 64, 67, 71], [57, 60, 64, 67]][(i >> 3) % 2], 1.8, 0.04); note([36, 36, 48, 36, 33, 33, 45, 43][(i >> 1) % 8], 0, 0.18, 0.09, "triangle"); }],
    gala: [0.5, (i) => { if (i % 8 === 0) pad([[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 72]][(i >> 3) % 4], 4.2, 0.045, "sawtooth"); if (i % 2 === 0) note([79, 76, 81, 79][(i >> 1) % 4], 0, 0.5, 0.04, "triangle"); }],
    epic: [0.3, (i) => { if (i % 16 === 0) { pad([[38, 50, 57, 62, 65], [34, 46, 53, 58, 62], [41, 53, 57, 60, 65], [36, 48, 55, 60, 64]][(i >> 4) % 4], 5.4, 0.05, "sawtooth"); tone(70, 0, 1.2, "sine", 0.35, 30, 0.01, musicBus); } note([62, 69, 74, 69][i % 4], 0, 0.2, 0.05, "triangle"); }],
    magic: [0.36, (i) => { if (i % 8 === 0) pad([[53, 57, 60, 64], [48, 55, 59, 64]][(i >> 3) % 2], 3.4, 0.05); note([77, 81, 84, 88, 84, 81, 79, 83][i % 8], 0, 1.1, 0.045); }],
    night: [0.85, (i) => { const c = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]][(i >> 2) % 4]; if (i % 4 === 0) pad(c, 3.8, 0.055, "sine"); note(c[i % 3] + 12, 0, 1.8, 0.075, "triangle"); }],
    dhol: [0.16, (i) => { if ([0, 3, 6, 8, 11].includes(i % 16)) tone(110, 0, 0.2, "sine", 0.4, 55, 0.005, musicBus); if ([4, 7, 10, 12, 14, 15].includes(i % 16)) noise(0, 0.06, 2400, 0.25, "bandpass", 0, musicBus); if (i % 2 === 0) note([67, 67, 70, 72, 74, 72, 70, 67, 65, 67, 70, 67, 65, 63, 65, 67][(i >> 1) % 16], 0, 0.28, 0.07, "sawtooth"); }],
    party: [0.2, (i) => { if (i % 4 === 0) tone(140, 0, 0.18, "sine", 0.35, 45, 0.005, musicBus); if (i % 4 === 2) noise(0, 0.09, 1500, 0.3, "bandpass", 0, musicBus); note([72, 0, 72, 74, 76, 0, 79, 76, 77, 0, 77, 76, 74, 0, 71, 74][i % 16] || 24, 0, 0.14, 0.06, "square"); }],
  };

  function start(name) {
    clearInterval(timer);
    if (musicBus) {                                   // fade out the previous loop
      const old = musicBus;
      old.gain.setTargetAtTime(0.0001, ac.currentTime, 0.2);
      setTimeout(() => old.disconnect(), 1500);
    }
    musicBus = ac.createGain(); musicBus.connect(master);
    if (!name || !MUSIC[name]) return;
    const [step, play] = MUSIC[name];
    let i = 0;
    const tick = () => { if (ac.state === "running" && !muted && !document.hidden) play(i++); };
    tick(); timer = setInterval(tick, step * 1000);
  }

  return {
    unlock,
    music(name) { current = name; if (ac) start(window.SONG ? null : name); },
    sfx(name) { if (ac && !muted && SFX[name]) SFX[name](); },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.8; unlock(); return muted; },
    setMuted(v) { muted = v; if (master) master.gain.value = v ? 0 : 0.8; },
    get muted() { return muted; },
  };
})();
