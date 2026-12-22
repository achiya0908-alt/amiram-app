// Icons are stored as base64 text (icons/*.png.b64) so they can be pushed
// through text-only tooling; decode them to real PNGs before the Vite build.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const iconsDir = join(publicDir, 'icons');
for (const file of readdirSync(iconsDir)) {
  if (!file.endsWith('.png.b64')) continue;
  const b64 = readFileSync(join(iconsDir, file), 'utf8').replace(/\s+/g, '');
  const out = join(publicDir, file.replace(/\.b64$/, ''));
  writeFileSync(out, Buffer.from(b64, 'base64'));
  console.log('decoded', out);
}
