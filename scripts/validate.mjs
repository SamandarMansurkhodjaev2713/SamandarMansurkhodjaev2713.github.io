import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { projects, languages } from '../src/content.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const pages = [];
async function traverse(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes:true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) await traverse(location);
    else if (entry.name.endsWith('.html')) pages.push(location);
  }
}
await traverse(dist);
const expected = languages.length * (projects.length + 5) + 1;
assert.equal(pages.length, expected, 'All bilingual page routes should be built');
const missing = [];
let internalLinks = 0;
let mediaLinks = 0;
for (const file of pages) {
  const source = await fs.readFile(file, 'utf8');
  assert.match(source, /<meta name="viewport"/, `${file}: responsive viewport`);
  if (path.basename(path.dirname(file)) === 'dist') continue; // root redirect
  assert.match(source, /<main id="main">/, `${file}: main landmark`);
  assert.match(source, /hreflang="ru"/, `${file}: Russian alternate`);
  assert.match(source, /hreflang="en"/, `${file}: English alternate`);
  assert.doesNotMatch(source, /\blorem ipsum\b/i, `${file}: no filler copy`);
  for (const match of source.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    const pathname = match[1].split(/[?#]/)[0];
    if (pathname === '/') continue;
    const absolute = path.join(dist, pathname);
    let exists = false;
    try {
      const stat = await fs.stat(absolute);
      exists = stat.isDirectory() ? await fs.stat(path.join(absolute,'index.html')).then(()=>true,()=>false) : stat.isFile();
    } catch {}
    if (!exists) missing.push({ file:path.relative(dist,file), href:match[1] });
    if (pathname.startsWith('/assets/media/')) mediaLinks++;
    else internalLinks++;
  }
  for (const image of source.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0], /\balt="[^"]*"/, `${file}: each image needs alt`);
  }
}
assert.deepEqual(missing, [], `Missing internal links or bundled media: ${JSON.stringify(missing.slice(0,15),null,2)}`);
const css = await fs.readFile(path.join(dist,'world.css'),'utf8');
assert.match(css, /prefers-reduced-motion/, 'Reduced-motion fallback is required');
console.log(`Validated ${pages.length} HTML documents, ${internalLinks} internal references and ${mediaLinks} bundled image references.`);
