// Standalone copies for field tests. Never load the observer in the actual
// textbook. Pass the portable book from another build to measure it as well.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const folder = path.resolve(__dirname, '..')
const [head, body, extra] = fs.readFileSync(path.join(__dirname, 'device-check.html'), 'utf8')
  .split('<!-- device body -->')
if (!body || extra !== undefined || process.argv.length > 3)
  throw Error('Usage: node scripts/device-check.cjs [path/to/previous/Mo-phong.html]')

function prepare(source, name, label) {
  const book = fs.readFileSync(source, 'utf8')
  if (!book.includes('</head>') || !book.includes('</body></html>') ||
      !book.includes('id="modelHint"') || book.includes('id="deviceReport"'))
    throw Error('Expected the portable edition of Tin học trực quan: ' + source)
  const fingerprint = crypto.createHash('sha256').update(book).digest('hex')
  const panel = body.replace('@@EDITION@@', label).replaceAll('@@BOOK_HASH@@', fingerprint)
  const html = book.replace('</head>', () => head + '</head>')
    .replace('</body></html>', () => panel + '</body></html>')
  return {name, fingerprint, html}
}

const copies = [prepare(path.join(folder, 'Mo-phong.html'), 'Do-do-muot.html', 'Bản đang thử')]
if (process.argv[2]) {
  const previous = path.resolve(process.argv[2])
  const other = prepare(previous, 'Do-do-muot-truoc.html', 'Bản đối chiếu')
  if (copies.some(copy => previous === path.join(folder, copy.name)) ||
      previous === path.join(folder, other.name))
    throw Error('Keep the input book separate from the generated tests')
  if (copies[0].fingerprint === other.fingerprint)
    throw Error('Both copies of the book are identical')
  copies.push(other)
}
for (const {name, fingerprint, html} of copies) {
  fs.writeFileSync(path.join(folder, name), html)
  console.log(name, '· SHA-256 of the measured book', fingerprint)
}
