import Footer from './components/layout/Footer.jsx'
import { BusinessSchema } from './components/layout/Meta.jsx'
import Navbar from './components/layout/Navbar.jsx'
import PageTransition from './components/layout/PageTransition.jsx'
import Preloader from './components/layout/Preloader.jsx'
import StickyCTA from './components/layout/StickyCTA.jsx'
import TopBar from './components/layout/TopBar.jsx'
import { QuoteProvider } from './lib/quote.jsx'

export default function App() {
  return (
    <QuoteProvider>
      <a href="#main" className="sr-only z-[200] rounded-full bg-accent px-6 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <BusinessSchema />
      <Preloader />
      <TopBar />
      <Navbar />
      <main id="main">
        <PageTransition />
      </main>
      <Footer />
      <StickyCTA />
    </QuoteProvider>
  )
}
