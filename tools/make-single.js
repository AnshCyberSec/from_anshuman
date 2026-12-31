// Packs the whole website (with the embedded photo and cat) into ONE html file to send to a friend.
// Usage:  node tools/make-single.js      →  dist/surprise-2027.html
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const script = (code) => `<script>${code.replace(/<\/script/gi, "<\\/script")}</script>`;

let html = read("index.html")
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => `<style>${read(f)}</style>`)
  .replace(/<script src="([^"]+)"[^>]*><\/script>/g, (_, f) => {
    if (!fs.existsSync(path.join(root, f))) { console.warn(`WARNING: ${f} is missing (her photo?)`); return ""; }
    return script(read(f));
  });

fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist", "surprise-2027.html"), html);
console.log(`Wrote dist/surprise-2027.html (${(html.length / 1048576).toFixed(1)} MB)`);
