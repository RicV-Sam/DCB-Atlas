import { readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const directory = path.resolve('public/assets/insights/google-visual-advertising-mobile-vas')
const files = (await readdir(directory)).filter((file) => file.endsWith('.png'))

await Promise.all(files.map(async (file) => {
  const input = path.join(directory, file)
  const output = path.join(directory, file.replace(/\.png$/i, '.webp'))
  await sharp(input).webp({ quality: 84, effort: 5 }).toFile(output)
}))

console.log(`Optimised ${files.length} article images.`)
