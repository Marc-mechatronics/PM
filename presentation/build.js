// Bundles src/ + three.js into one offline HTML file.
const fs = require('fs'), path = require('path');
const R = (p) => fs.readFileSync(path.join(__dirname, p), 'utf8');
let html = R('src/index.html');
// University logo: drop  presentation/assets/logo.png (or .svg/.jpg)  and rebuild. It shows in the header, title and closing slides.
let logoJs = '';
for (const [ext, mime] of [['png', 'image/png'], ['svg', 'image/svg+xml'], ['jpg', 'image/jpeg'], ['jpeg', 'image/jpeg'], ['webp', 'image/webp']]) {
  const f = path.join(__dirname, 'assets', 'logo.' + ext);
  if (fs.existsSync(f)) { logoJs = `window.UNI_LOGO=${JSON.stringify('data:' + mime + ';base64,' + fs.readFileSync(f).toString('base64'))};`; console.log('logo:', f); break; }
}
if (!logoJs) console.log('no logo found: add presentation/assets/logo.png to show the university logo');
const safe = (js) => js.replace(/<\/script/gi, '<\/script');
html = html.replace('<link rel="stylesheet" href="style.css">', '').replace('<!--INLINE_CSS-->', () => `<style>\n${R('src/style.css')}\n</style>`);
html = html.replace('<script src="../vendor/three.min.js"></script>', '').replace('<!--INLINE_THREE-->', () => `<script>\n${safe(R('vendor/three.min.js'))}\n</script>`);
html = html.replace('<script src="slides.js"></script>', '').replace('<script src="scene.js"></script>', '').replace('<script src="app.js"></script>', '')
  .replace('<!--INLINE_APP-->', () => `<script>${logoJs}</script>
` + ['slides.js', 'scene.js', 'app.js'].map((f) => `<script>\n${safe(R('src/' + f))}\n</script>`).join('\n'));
const out = path.join(__dirname, '..', 'NileFresh_Scope_Presentation.html');
fs.writeFileSync(out, html);
console.log('wrote', out, (html.length / 1024).toFixed(0) + ' KB');
