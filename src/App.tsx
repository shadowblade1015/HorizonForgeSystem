import { useCallback, useState } from 'react'
import Nav from './components/Nav'
import MobileMenu from './components/MobileMenu'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import ForgeDemo from './components/ForgeDemo'
import Services from './components/Services'
import Work from './components/Work'
import Process from './components/Process'
import Who from './components/Who'
import Contact from './components/Contact'
import Footer from './components/Footer'

export type GoFn = (id: 'top' | 'services' | 'work' | 'process' | 'who' | 'contact') => void

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const go = useCallback<GoFn>((id) => {
    setMobileOpen(false)
    // Wait a frame so the overlay is gone before measuring scroll targets.
    requestAnimationFrame(() => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const el = document.getElementById(id)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    })
  }, [])

  return (
    <div style={{ minWidth: 320 }}>
      {mobileOpen && <MobileMenu go={go} onClose={() => setMobileOpen(false)} />}
      <Nav go={go} onOpenMobile={() => setMobileOpen(true)} />
      <Hero go={go} />
      <StatsStrip />
      <ForgeDemo />
      <Services />
      <Work />
      <Process />
      <Who />
      <Contact />
      <Footer />
    </div>
  )
}
