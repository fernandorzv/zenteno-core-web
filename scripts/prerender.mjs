/**
 * Writes static HTML for every route after `vite build`, so search engines
 * and link previews (WhatsApp, Facebook, LinkedIn) read real content and the
 * right title and description for each page. Also writes sitemap.xml and
 * robots.txt. The browser app then takes over as usual.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-ssr')

const server = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)
const {
  render,
  pageMeta,
  notFoundMeta,
  canonicalFor,
  shareImage,
  siteUrl,
  organizationSchema,
  websiteSchema,
} = server

const template = await readFile(join(dist, 'index.html'), 'utf8')

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

// JSON inside <script> must not be able to close the tag.
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

function headFor(page) {
  const url = page.noindex ? `${siteUrl}${page.path}` : canonicalFor(page)
  const image = `${siteUrl}${shareImage.path}`
  const tags = [
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex' : 'index, follow'}" />`,
    page.noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Zenteno Core" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${shareImage.width}" />`,
    `<meta property="og:image:height" content="${shareImage.height}" />`,
    `<meta property="og:image:alt" content="${escape(shareImage.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(page.title)}" />`,
    `<meta name="twitter:description" content="${escape(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    jsonLd(organizationSchema),
    page.path === '/' ? jsonLd(websiteSchema) : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}

function pageHtml(page, url) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/<!--\s*seo:head[\s\S]*?-->/, headFor(page))
    .replace(/<!--\s*seo:body\s*-->/, render(url))
}

for (const page of pageMeta) {
  const file =
    page.path === '/'
      ? join(dist, 'index.html')
      : join(dist, page.path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, pageHtml(page, page.path))
  console.log(`prerendered ${page.path}`)
}

await writeFile(join(dist, '404.html'), pageHtml(notFoundMeta, '/404'))
console.log('prerendered /404')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageMeta
  .map(
    (page) =>
      `  <url><loc>${canonicalFor(page)}</loc><lastmod>${today}</lastmod></url>`,
  )
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)
console.log('wrote sitemap.xml and robots.txt')

// The server bundle is only needed to render; it is not part of the site.
await rm(serverDir, { recursive: true, force: true })
