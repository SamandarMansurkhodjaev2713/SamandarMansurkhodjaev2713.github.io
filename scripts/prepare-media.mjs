import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = process.cwd();
const galleries = JSON.parse(await fs.readFile(path.join(root, 'research/gallery-manifest.json'), 'utf8'));
const target = path.join(root, 'public/assets/media');
await fs.mkdir(target, { recursive: true });

// References are original photographs published by BYRO on byro.team.
// Gallery numbers refer to the source page's Tilda data-field-imgs-value arrays.
const selections = [
  ['pushkin-01', 1, 0], ['pushkin-02', 1, 1], ['pushkin-03', 1, 3],
  ['cathedral-01', 2, 0], ['cathedral-02', 2, 1], ['cathedral-03', 2, 2],
  ['zarina-01', 3, 0], ['zarina-02', 3, 1], ['zarina-03', 3, 3],
  ['hamlet-01', 0, 0], ['hamlet-02', 0, 1], ['hamlet-03', 0, 3],
  ['sminex-01', 5, 0], ['sminex-02', 5, 1], ['sminex-03', 5, 2],
  ['auction-01', 6, 0], ['auction-02', 6, 1], ['auction-03', 6, 3],
  ['circus-01', 4, 0], ['circus-02', 4, 1],
  ['winter-01', 7, 0], ['winter-02', 7, 1],
  ['luce-01', 8, 0], ['luce-02', 8, 1],
  ['activation-01', 9, 0],
  ['set-01', 10, 0],
  ['exhibition-01', 11, 0],
  ['installation-01', 12, 0],
  ['estate-01', 14, 0],
  ['print-01', 15, 0],
];

const sourceMap = {};
let cursor = 0;
let successes = 0;
const failures = [];

function optimize(input, output) {
  return new Promise((resolve, reject) => {
    const child = spawn('convert', [input, '-auto-orient', '-strip', '-resize', '1920x1440>', '-quality', '82', '-define', 'webp:method=5', output]);
    child.on('error', reject);
    child.on('exit', (code) => code === 0 ? resolve() : reject(new Error(`ImageMagick code ${code}`)));
  });
}

await Promise.all(Array.from({ length: 7 }, async () => {
  while (cursor < selections.length) {
    const [name, gallery, index] = selections[cursor++];
    const url = galleries[gallery]?.images[index];
    if (!url) { failures.push(`${name}: original URL not found`); continue; }
    const filename = url.split('/').at(-1);
    const resized = url.replace('https://static.tildacdn.com/', 'https://thb.tildacdn.com/').replace(`/${filename}`, `/-/resize/1600x/${filename}`);
    const temporary = path.join(root, 'research', `${name}${path.extname(filename) || '.jpg'}`);
    const output = path.join(target, `${name}.webp`);
    try {
      const response = await fetch(resized, { signal: AbortSignal.timeout(40000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      await fs.writeFile(temporary, Buffer.from(await response.arrayBuffer()));
      await optimize(temporary, output);
      sourceMap[name] = { source: url, gallery, index };
      successes++;
    } catch (error) {
      failures.push(`${name}: ${error.message}`);
    }
  }
}));

await fs.writeFile(path.join(target, 'sources.json'), JSON.stringify(sourceMap, null, 2));
console.log(`Prepared ${successes}/${selections.length} locally optimized media assets.`);
for (const failure of failures) console.error(failure);
