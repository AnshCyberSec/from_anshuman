# Indira × 2027 — a 10-page New Year surprise

## Do these 2 things before sending (needs Node.js, no packages)
1. **Her photo:** copy it into this folder, then `node tools/embed-photo.js photo.jpg`
   - Open `index.html`, tap to start, wait for her portrait, press **C**, click left eye, right eye, chin.
     Paste the shown `eyes` / `face` lines into `my-portrait.js`. This switches on blinking and eye-tracking.
   - Best photo: face clearly lit, plain light background (or a cut-out PNG).
2. **Cat meme:** save it as `assets/cat.jpg` (or .png .gif .mp4 .webm .webp).

Then `node tools/make-single.js` → send her **`dist/surprise-2027.html`** (one file, works offline).
Phones often refuse to open an HTML file from a chat app. Test on one first, or host the file
(anyone with the link can then see her photo, so ask her or keep the link private).

Run locally: just double-click `index.html`.

## Controls
Next / Back buttons, ← → keys, swipe. "Next" unlocks when a page finishes. Sound starts after the first tap.

## Original engine (unchanged animation logic)
`animated-ascii.js` shrinks the photo to one pixel per character, maps brightness to a character ramp,
removes the plain background and animates each cell (reveal scramble, breathing, hair wind, blink, gaze,
cursor ripples). Added only: `window.AsciiPortrait` (play/stop/loadFile/snapshot), input guards so its keys
work only on page 01, and an optional `charSize` setting. `tools/embed-photo.js` and `portrait.js` are as before.
MIT licence in `LICENSE`.

## Structure
```
index.html            config.js (names)        portrait.js + my-portrait.js (photo)
animated-ascii.js     assets/ (cat)            tools/ (embed-photo, make-single)
css/   base · pages · fonts · portrait-engine
js/core/   app (pages, transitions, cleanup) · audio (synthesised) · fx (shared effects)
js/pages/  p01 … p10  (one scene per file)
js/vendor/ GSAP · three.js r149 · Natural Earth coastlines
```
Page 05 has a tap-to-hurry, page 07 lets you drag the Earth and tap for fireworks.
Devices set to "reduce motion" get a calmer version.
