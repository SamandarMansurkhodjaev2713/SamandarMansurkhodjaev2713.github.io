import fs from 'node:fs/promises';
import path from 'node:path';

const source = process.argv[2] || '/tmp/byro-team-source.html';
const html = await fs.readFile(source, 'utf8');
const groups = [...html.matchAll(/data-field-imgs-value="([^"]+)"/g)].map((match, index) => {
  const images = JSON.parse(match[1].replaceAll('&quot;', '"').replaceAll('&amp;', '&'));
  return { index, images: images.map((entry) => entry.li_img).filter(Boolean) };
});

const dir = path.resolve('research/covers');
await fs.mkdir(dir, { recursive: true });
await fs.writeFile(path.resolve('research/gallery-manifest.json'), JSON.stringify(groups, null, 2));

const tasks = groups.flatMap((group) => group.images.slice(0, 2).map((url, imageIndex) => ({
  url,
  label: `${String(group.index).padStart(2, '0')}-${imageIndex}`,
})));
let cursor = 0;
let completed = 0;
const failures = [];
const concurrency = 10;
const jobs = Array.from({ length: concurrency }, async () => {
  while (cursor < tasks.length) {
    const { url, label } = tasks[cursor++];
    const filename = url.split('/').at(-1);
    const thumbUrl = url.replace('https://static.tildacdn.com/', 'https://thb.tildacdn.com/').replace(`/${filename}`, `/-/resize/650x/${filename}`);
    try {
      const response = await fetch(thumbUrl, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      await fs.writeFile(path.join(dir, `${label}${path.extname(filename) || '.jpg'}`), bytes);
      completed++;
    } catch (error) {
      failures.push(`${label}: ${error.message}`);
    }
  }
});
await Promise.all(jobs);
console.log(`Saved ${completed}/${tasks.length} gallery sample images.`);
for (const error of failures) console.log(error);
