import { brand, contact } from './site'

/**
 * Search and share metadata for every route. The prerender step writes it
 * into each page's static HTML; usePageMeta keeps it in sync while the visitor
 * navigates inside the app.
 */

/** Public address of the site, used for canonical links and the sitemap. */
export const siteUrl = 'https://zentenocore.com'

export type PageMeta = {
  path: string
  title: string
  description: string
  /** Kept out of search results (e.g. the 404 page). */
  noindex?: boolean
}

export const pageMeta: PageMeta[] = [
  {
    path: '/',
    title: 'Zenteno Core · Tecnología en orden para pymes en México',
    description:
      'Llevamos tu negocio a internet, ponemos en orden tu tecnología y automatizamos lo que hoy haces a mano. Pymes y empresas medianas en Morelos y todo México.',
  },
  {
    path: '/productos',
    title: 'Productos para modernizar tu empresa · Zenteno Core',
    description:
      'Soluciones para cada etapa de tu empresa: presencia en internet, tecnología en orden y menos trabajo manual. Avanza a tu ritmo, sin detener tu operación.',
  },
  {
    path: '/servicios',
    title: 'Servicios de tecnología para empresas · Zenteno Core',
    description:
      'Que te encuentren, menos trabajo repetido, herramientas a tu medida y una operación segura y sin pausas. Así cambia tu empresa cuando trabajamos juntos.',
  },
  {
    path: '/nosotros',
    title: 'Nosotros · Zenteno Core, tecnología desde Morelos',
    description:
      'Somos el cuartel general tecnológico de pymes y empresas medianas en México. Desde Morelos ordenamos, modernizamos y hacemos más productiva tu operación.',
  },
  {
    path: '/contacto',
    title: 'Contacto · Solicita un diagnóstico | Zenteno Core',
    description:
      'Cuéntanos qué necesita tu empresa y te escribimos con un primer diagnóstico. Atendemos de forma remota en todo México, con base en Morelos.',
  },
  {
    path: '/privacidad',
    title: 'Aviso de privacidad · Zenteno Core',
    description:
      'Cómo Zenteno Core recaba, usa y protege los datos personales que nos compartes, y cómo ejercer tus derechos ARCO.',
  },
]

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `Página no encontrada · ${brand.name}`,
  description: 'La página que buscas no existe o cambió de lugar.',
  noindex: true,
}

export const shareImage = {
  path: '/og-image.png',
  width: 1200,
  height: 630,
  alt: `${brand.name} · ${brand.tagline}`,
}

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return pageMeta.find((page) => page.path === clean) ?? notFoundMeta
}

export function canonicalFor(page: PageMeta) {
  return page.path === '/' ? `${siteUrl}/` : `${siteUrl}${page.path}`
}

/** Structured data: who we are, what we do and where we serve. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${siteUrl}/#organization`,
  name: brand.name,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/apple-touch-icon.png`,
  image: `${siteUrl}${shareImage.path}`,
  email: contact.email,
  slogan: brand.tagline,
  description: pageMeta[0].description,
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Morelos',
    addressCountry: 'MX',
  },
  areaServed: { '@type': 'Country', name: 'México' },
  knowsLanguage: 'es-MX',
  ...(contact.linkedin ? { sameAs: [contact.linkedin] } : {}),
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: brand.name,
  url: `${siteUrl}/`,
  inLanguage: 'es-MX',
  publisher: { '@id': `${siteUrl}/#organization` },
}
