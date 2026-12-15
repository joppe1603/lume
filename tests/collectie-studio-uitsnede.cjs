// Offline. Run with node --test tests/collectie-studio-uitsnede.cjs.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { join } = require('node:path')
const { readFileSync } = require('node:fs')
const sharp = require('sharp')
const { studioFraming } = require('../components/collectie/studio-uitsnede.ts')
const photos = require('../lib/collectie/studio.json')

// Measure a continuous edge in the central band of the light studio backdrop.
// The narrow dark strip at the very edge of some photos must not count as a cap.
async function verticalEdges(file) {
  const width = 750
  const height = 995
  const image = await sharp(file).resize(width, height, { fit: 'fill' }).greyscale().raw().toBuffer()
  const rows = []
  for (let y = 8; y < height - 8; y++) {
    let adjacent = 0
    let longest = 0
    let contrast = 0
    for (let x = 214; x < 536; x++) {
      const i = y * width + x
      const horizontal = Math.abs(image[i - 2] - image[i + 2])
      const vertical = Math.abs(image[i - 2 * width] - image[i + 2 * width])
      if (Math.max(horizontal, vertical) > 4) {
        contrast++
        longest = Math.max(longest, ++adjacent)
      } else adjacent = 0
    }
    if (contrast >= 7 && longest >= 3) rows.push(y)
  }
  assert.ok(rows.length, file)
  return [rows[0] / height, (rows.at(-1) + 1) / height]
}

test('Voor- en achterzijde delen hun uitsnede en houden minimaal 7% marge', async () => {
  for (const key of photos) {
    const front = studioFraming('/zelf/' + key + '-voorzijde.jpg')
    for (const side of ['voorzijde', 'achterzijde']) {
      const src = '/zelf/' + key + '-' + side + '.jpg'
      const style = studioFraming(src)
      assert.deepEqual(style, front, src)
      const scale = style?.['--studio-scale'] ?? 1.15
      const shift = parseFloat(style?.['--studio-y'] ?? '0%') / 100
      const [top, bottom] = await verticalEdges(join(__dirname, '../public', src))
      const marginTop = 0.5 + shift + (top - 0.5) * scale
      const marginBottom = 0.5 - shift - (bottom - 0.5) * scale
      assert.ok(Math.min(marginTop, marginBottom) >= 0.07, src + ' ' + [marginTop, marginBottom])
    }
  }
})

test('Nieuwe uitvoeringen houden de rustige standaard en erven geen uitsnede', () => {
  assert.equal(studioFraming('/zelf/babyshampoo-v99-voorzijde.jpg'), undefined)
  assert.equal(studioFraming('/ontwerpen/babyshampoo.webp'), undefined)
  assert.equal(studioFraming(), undefined)
  const css = readFileSync(join(__dirname, '../components/collectie/etalage.css'), 'utf8')
  assert.ok(css.includes('translateY(var(--studio-y, 0%)) scale(var(--studio-scale, 1.15))'))
})
