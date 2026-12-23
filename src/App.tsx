import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { site } from './data/site'
import { Cases } from './sections/Cases'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Products } from './sections/Products'
import { Services } from './sections/Services'

function App() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header
        name={site.name}
        links={site.nav}
        cta={{ label: 'Agenda una llamada', href: '#contacto' }}
      />
      <main id="contenido">
        <Hero hero={site.hero} movements={site.movements} />
        <Services services={site.services} />
        <Products products={site.products} />
        <Cases cases={site.cases} />
        <Contact contact={site.contact} />
      </main>
      <Footer name={site.name} founder={site.founder} />
    </>
  )
}

export default App
