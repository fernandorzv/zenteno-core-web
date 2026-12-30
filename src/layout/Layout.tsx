import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AssistantProvider } from '../assistant/AssistantProvider'
import { AssistantWidget } from '../assistant/AssistantWidget'
import { usePageMeta } from '../hooks/usePageMeta'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash } = useLocation()
  usePageMeta(pathname)

  // New page: start at the top, unless the link points to a section.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <AssistantProvider>
      <a href="#main" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AssistantWidget />
    </AssistantProvider>
  )
}
