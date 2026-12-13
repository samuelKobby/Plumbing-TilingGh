import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Detail from './components/Detail'
import { Studio, Reviews, Visit, Footer } from './components/Sections'
import About from './components/About'
import type { Booking, Service } from './data'

export default function App() {
  const [booking, setBooking] = useState<Booking>({ service: '', date: null, time: '' })
  const [detail, setDetail] = useState<{ s: Service; rect: DOMRect } | null>(null)

  const [page, setPage] = useState<'home' | 'about'>(location.hash === '#about' ? 'about' : 'home')
  const open = (s: Service, rect: DOMRect) => setDetail({ s, rect })
  const goAbout = () => { setDetail(null); setPage('about'); history.pushState(null, '', '#about'); window.scrollTo(0, 0) }
  const goHome = () => { setDetail(null); if (page !== 'home') { setPage('home'); history.pushState(null, '', location.pathname); window.scrollTo(0, 0) } }
  useEffect(() => {
    const f = () => { setPage(location.hash === '#about' ? 'about' : 'home'); setDetail(null) }
    window.addEventListener('popstate', f)
    return () => window.removeEventListener('popstate', f)
  }, [])

  return (
    <>
      <Cursor />
      <Nav solid={!!detail || page === 'about'} onHome={goHome} onAbout={goAbout} />
      {page === 'about' ? (
        <main><About onHome={goHome} /></main>
      ) : (
        <main>
          <Hero booking={booking} setBooking={setBooking} paused={!!detail} />
          <Services onOpen={open} />
          <Studio />
          <Reviews />
          <Visit />
          <Footer />
        </main>
      )}
      <AnimatePresence>
        {detail && (
          <Detail
            key="detail"
            service={detail.s}
            fromRect={detail.rect}
            booking={booking}
            setBooking={setBooking}
            onClose={() => setDetail(null)}
            onOpen={open}
          />
        )}
      </AnimatePresence>
    </>
  )
}
