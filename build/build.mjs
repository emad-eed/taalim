/* بناء TAALIM إلى ملف واحد (dist/index.html) — بدون أي خطوة نشر مدفوعة */
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const out = 'dist';
await mkdir(out, { recursive: true });

const res = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2019'],
  write: false,
  legalComments: 'none',
});

const js = res.outputFiles[0].text;
const css = await readFile('src/styles.css', 'utf8');
let html = await readFile('src/index.html', 'utf8');

html = html.replace('<link rel="stylesheet" href="./styles.css" />', `<style>\n${css}\n</style>`);
html = html.replace('<script type="module" src="./main.js"></script>', `<script>\n${js}\n</script>`);

await writeFile(`${out}/index.html`, html, 'utf8');
console.log('built dist/index.html', (html.length / 1024).toFixed(1) + ' KB');
