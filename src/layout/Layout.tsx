import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AssistantProvider } from '../assistant/AssistantProvider'
import { AssistantWidget } from '../assistant/AssistantWidget'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
