import { cp, mkdir } from 'node:fs/promises';

// Next serves static files from public/, while the editable files stay at root.
const root = new URL('../', import.meta.url);
const publicDir = new URL('public/', root);
await mkdir(publicDir, { recursive: true });
await cp(new URL('index.html', root), new URL('portfolio.html', publicDir));
for (const directory of ['css', 'js', 'assets']) {
  await cp(new URL(`${directory}/`, root), new URL(`${directory}/`, publicDir), {
    recursive: true,
    force: true,
  });
}
console.log('Prepared separated portfolio for Next.js static serving.');
