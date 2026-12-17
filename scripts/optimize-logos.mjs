// Converts every PNG in public/logos to a WebP resized to 160px tall.
// Usage: npm run optimize:logos
import { readdir } from 'node:fs/promises'
import { join, parse } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const dir = fileURLToPath(new URL('../public/logos/', import.meta.url))
const files = (await readdir(dir)).filter((f) => f.toLowerCase().endsWith('.png'))

for (const file of files) {
  const out = join(dir, `${parse(file).name}.webp`)
  await sharp(join(dir, file))
    .resize({ height: 160, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out)
  console.log(`${file} -> ${parse(out).base}`)
}
console.log(`Converted ${files.length} logos.`)
