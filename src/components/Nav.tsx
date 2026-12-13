import { useEffect, useState } from 'react'
import { Chevron, Globe, Menu, User } from './Icons'
import { BUSINESS } from '../data'

export default function Nav({ solid, onHome, onAbout }: { solid: boolean; onHome: () => void; onAbout: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > window.innerHeight * 0.3)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const on = solid || scrolled

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    onHome()
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150)
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between"
      style={{
        height: 74,
        padding: '0 var(--pad)',
        color: on ? '#f3ece2' : 'rgba(255,255,255,.92)',
        background: on ? 'rgba(10,10,9,.82)' : 'transparent',
        backdropFilter: on ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: on ? 'blur(14px)' : 'none',
        borderBottom: `1px solid ${on ? 'rgba(61,139,255,.28)' : 'rgba(255,255,255,.28)'}`,
        transition: 'background .5s, color .5s, border-color .5s',
      }}
    >
      <div className="flex items-center">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            onHome()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="whitespace-nowrap uppercase"
          style={{ fontSize: 'clamp(11.5px, 3.3vw, 17px)', letterSpacing: 'clamp(.04em, .7vw, .14em)', fontWeight: 500 }}
        >
          Plumbing & Tiling <span className="gold-text" style={{ fontWeight: 700 }}>Ghana</span>
        </a>
        <span className="hide-md" style={{ width: 1, height: 42, background: 'currentColor', opacity: 0.45, margin: '0 28px' }} />
        <span className="hide-md flex items-center gap-1" style={{ fontSize: 12.5 }}>
          Adenta <Chevron width={11} height={11} />
        </span>
      </div>

      <nav className="hide-md flex" style={{ gap: 44, fontSize: 14.5 }}>
        <a className="navlink" href="#services" onClick={go('services')}>Services</a>
        <a className="navlink" href="#studio" onClick={go('studio')}>Our Work</a>
        <a className="navlink" href="#about" onClick={(e) => { e.preventDefault(); onAbout() }}>About Us</a>
        <a className="navlink" href="#reviews" onClick={go('reviews')}>Reviews</a>
        <a className="navlink" href="#visit" onClick={go('visit')}>Contact</a>
      </nav>

      <div className="flex items-center" style={{ gap: 18 }}>
        <a className="hide-md" href={`tel:${BUSINESS.phone}`} style={{ fontSize: 14 }}>
          {BUSINESS.phoneDisplay}
        </a>
        <button onClick={onAbout} aria-label="About us" title="About us" className="hide-sm" style={{ display: 'grid', placeItems: 'center' }}>
          <Globe width={20} height={20} strokeWidth={1.2} />
        </button>
        <button
          onClick={go('book')}
          className="flex items-center"
          style={{ border: '1.5px solid currentColor', borderRadius: 9, padding: '6px 8px 6px 12px', gap: 12 }}
          aria-label="Book"
        >
          <Menu width={18} height={18} />
          <span className="grid place-items-center rounded-full" style={{ width: 22, height: 22, background: 'currentColor' }}>
            <User width={14} height={14} style={{ color: on ? '#0a0a09' : '#2a2326' }} />
          </span>
        </button>
      </div>
    </header>
  )
}
