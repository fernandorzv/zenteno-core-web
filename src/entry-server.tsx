import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './App'

/** Renders one route to HTML for the prerender step (scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

export {
  canonicalFor,
  metaFor,
  notFoundMeta,
  organizationSchema,
  pageMeta,
  shareImage,
  siteUrl,
  websiteSchema,
} from './data/seo'
