// Renders the Privacy Policy and Terms of Use (English, scripts/legal-texts.mjs) to static HTML for the portal site.
// Usage: node scripts/render-legal-html.mjs <facts.json> <outDir>
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { privacy, terms } from './legal-texts.mjs'

const [factsPath, outDir] = process.argv.slice(2)
if (!factsPath || !outDir) {
  console.error('usage: render-legal-html.mjs <facts.json> <outDir>')
  process.exit(2)
}
const facts = JSON.parse(readFileSync(factsPath, 'utf8'))

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const inline = (s) =>
  esc(s)
    .split('`')
    .map((p, i) => (i % 2 ? `<code>${p}</code>` : p))
    .join('')

function page(doc, file, other) {
  const body = doc.sections
    .map(
      (s) =>
        `<section><h2>${esc(s.heading)}</h2>` +
        (s.paragraphs ?? []).map((p) => `<p>${inline(p)}</p>`).join('') +
        (s.items ? `<ul>${s.items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>` : '') +
        `</section>`,
    )
    .join('')
  writeFileSync(
    join(outDir, file),
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark light" />
    <title>${esc(doc.title)}</title>
    <link rel="icon" href="/logo.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="/portal.css" />
    <link rel="stylesheet" href="/legal.css" />
  </head>
  <body>
    <main class="legal">
      <nav class="legal-top"><a href="/">Javanix</a> <a href="/${other.file}">${esc(other.label)}</a></nav>
      <article><h1>${esc(doc.title)}</h1><p class="updated">${esc(doc.updatedLabel)}: <time datetime="${facts.updated}">${facts.updated}</time></p>${body}</article>
    </main>
  </body>
</html>
`,
  )
}

page(privacy(facts), 'privacy.html', { file: 'terms.html', label: 'Terms' })
page(terms(facts), 'terms.html', { file: 'privacy.html', label: 'Privacy' })
console.log(`wrote privacy.html and terms.html to ${outDir}`)
