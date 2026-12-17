import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const site = 'https://tpeek.github.io/meanwhile/'
const html = readFileSync('index.html', 'utf8')
const sitemap = readFileSync('sitemap.xml', 'utf8')
const image = readFileSync('garden.png')
const meta = key => {
  const tags = [...html.matchAll(new RegExp('<meta (?:name|property)="' + key + '" content="([^"]+)"', 'g'))]
  assert.equal(tags.length, 1, 'Expected one nonempty ' + key)
  return tags[0][1]
}

assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]), [site])
assert.deepEqual([...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [site])
assert.equal(meta('og:url'), site)
assert.equal(meta('twitter:card'), 'summary_large_image')
for (const prefix of ['og', 'twitter']) {
  assert.equal(meta(prefix + ':title'), html.match(/<title>([^<]+)<\/title>/)[1])
  assert.equal(meta(prefix + ':description'), meta('description'))
  assert.equal(meta(prefix + ':image'), site + 'garden.png')
  assert.equal(meta(prefix + ':image:alt'), meta('og:image:alt'))
}
assert.equal(image.toString('hex', 0, 8), '89504e470d0a1a0a')
assert.equal(image.readUInt32BE(16), Number(meta('og:image:width')))
assert.equal(image.readUInt32BE(20), Number(meta('og:image:height')))

meta('google-site-verification')
for (const [name, size] of [['favicon.png', 48], ['apple-touch-icon.png', 180]]) {
  const icon = readFileSync(name)
  assert.ok(html.includes('href="' + name + '"'))
  assert.equal(icon.readUInt32BE(16), size)
  assert.equal(icon.readUInt32BE(20), size)
}
assert.ok(html.includes('href="favicon.svg"'))
assert.match(readFileSync('favicon.svg', 'utf8'), /<svg\s/)
