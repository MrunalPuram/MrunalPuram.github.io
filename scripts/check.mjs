import { readdirSync, readFileSync, existsSync, lstatSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'

const origin = 'https://mrunalpuram.github.io'
const files = readdirSync('dist', { recursive: true }).filter(file => {
  const stat = lstatSync(join('dist', file))
  assert.ok(!stat.isSymbolicLink(), 'Unexpected symlink: ' + file)
  if (stat.isFile()) assert.equal(stat.nlink, 1, 'Unexpected hard link: ' + file)
  return stat.isFile()
})
const built = file => readFileSync(join('dist', file), 'utf8')
const redirects = new Map([
  ['about/index.html', '/#about'],
  ['about.html', '/#about'],
  ['cv/index.html', '/#experience'],
  ['resume/index.html', '/#experience'],
  ['portfolio/index.html', '/projects/'],
  ['sitemap/index.html', '/projects/'],
])
for (const file of files) {
  assert.match(file, /^(?:[a-z0-9/-]+\.html|_astro\/[\w.-]+\.(?:css|woff2)|[\w-]+\.(?:jpg|webp|svg)|gamma-ai-license\.txt|robots\.txt|sitemap\.xml)$/i, file)
  if (/\.(?:html|txt|xml|css|svg)$/.test(file)) {
    assert.doesNotMatch(built(file), /\/Users\/|localhost|127\.0\.0\.1|private\/var|file:\/\/|portfolio-private|@berkeley\.edu|@gmail\.com|GitHub University|\.(?:pdf|ipynb)\b|<iframe|<script\b/i, file)
  }
}
assert.match(built('gamma-ai-license.txt'), /MIT License[\s\S]*Copyright \(c\) 2018 Andreas Zoglauer & All Contributors/)
const pages = files.filter(name => name.endsWith('.html'))
for (const file of redirects.keys()) assert.ok(pages.includes(file), 'Missing redirect: ' + file)
assert.ok(pages.includes('404.html'))
let count = 0
for (const file of pages) {
  const html = built(file)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file)
  assert.match(html, /<title>.+?<\/title>/, file)
  assert.match(html, /name="description"/, file)
  const redirect = redirects.get(file)
  const noindex = html.includes('name="robots" content="noindex"')
  assert.equal(noindex, !!redirect || file === '404.html', file)
  const refresh = html.match(/http-equiv="refresh" content="([^"]+)"/)?.[1]
  assert.equal(refresh, redirect ? '0;url=' + redirect : undefined, file)
  if (redirect) assert.ok(html.includes('<a href="' + redirect + '">'), 'Missing fallback link: ' + file)
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1]
  const path = redirect ? redirect.split('#')[0] : '/' + file.replace(/index\.html$/, '')
  assert.equal(canonical, file === '404.html' ? undefined : origin + path, file)
  for (const [,href] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    const target = new URL(href, 'https://site.invalid/' + file)
    if (target.origin !== 'https://site.invalid') {
      assert.equal(target.protocol, 'https:', href)
      continue
    }
    let path = join('dist',target.pathname)
    if (path.endsWith('/')) path += 'index.html'
    assert.ok(existsSync(path),file+' links to '+href)
    if (target.hash) {
      const dest = readFileSync(path, 'utf8')
      assert.ok(dest.includes('id="'+target.hash.slice(1)+'"'), file+' missing target '+href)
    }
    count++
  }
}
const entries = readdirSync('src/content/projects').filter(name => name.endsWith('.md'))
const index = readFileSync('dist/projects/index.html', 'utf8')
const routes = new Set(Array.from(index.matchAll(/href="\/projects\/([a-z0-9-]+)\/"/g), match => match[1]))
assert.equal(routes.size, entries.length, 'Each project needs a distinct URL on the project index')
for (const slug of routes) assert.ok(pages.includes('projects/'+slug+'/index.html'), slug)
const expected = [origin + '/', origin + '/projects/', ...Array.from(routes, slug => origin + '/projects/' + slug + '/')]
const sitemap = [...built('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
assert.deepEqual(sitemap.sort(), expected.sort(), 'Sitemap must list each public page once')
assert.equal(pages.length, expected.length + redirects.size + 1)
assert.ok(built('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
console.log(expected.length+' public pages, '+entries.length+' project routes, '+redirects.size+' redirects, 404, sitemap and '+count+' internal references checked.')
