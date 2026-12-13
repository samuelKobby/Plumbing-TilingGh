import { motion } from 'framer-motion'
import { Arrow } from './Icons'
import { Service, services } from '../data'

export function ServiceCard({ s, i = 0, onOpen }: { s: Service; i?: number; onOpen: (s: Service, rect: DOMRect) => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.09 }}
    >
      <div
        data-hover
        role="button"
        tabIndex={0}
        onClick={(e) => onOpen(s, (e.currentTarget.querySelector('.card-box') as HTMLElement).getBoundingClientRect())}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(s, (e.currentTarget.querySelector('.card-box') as HTMLElement).getBoundingClientRect())}
        className="svc-card"
      >
        <div className="card-box relative overflow-hidden" style={{ aspectRatio: '3 / 4', borderRadius: 2, background: '#1a1816' }}>
          <div className="card-img svc-img absolute inset-0" data-img style={{ backgroundImage: `url(/images/${s.photo}.webp)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(10,10,9,.55))' }} />
          <span className="absolute" style={{ top: 0, left: 0, padding: '7px 12px', background: '#3d8bff', color: '#0a0a09', fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase' }}>
            {s.tag}
          </span>
        </div>
        <div style={{ paddingTop: 16, borderBottom: '1px solid rgba(61,139,255,.3)', paddingBottom: 18 }}>
          <div className="flex items-baseline justify-between" style={{ gap: 10 }}>
            <div className="svc-name font-display" style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.15 }}>{s.name}</div>
            <span className="gold-text" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.1em' }}>{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 6, lineHeight: 1.5 }}>{s.short}</div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Services({ onOpen }: { onOpen: (s: Service, rect: DOMRect) => void }) {
  return (
    <section id="services" className="services" style={{ padding: '0 var(--pad)', marginTop: '-17vh', position: 'relative', zIndex: 15 }}>
      <div className="flex items-end justify-between" style={{ marginBottom: 26 }}>
        <h2 className="font-display m-0" style={{ fontSize: 'clamp(26px, 2.45vw, 36px)', fontWeight: 400 }}>Our Services</h2>
        <a
          href="#book"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="pill"
          style={{ border: '1.4px solid #f3ece2', borderRadius: 3, padding: '6px 18px', fontSize: 14, transition: 'all .3s' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#f3ece2'; e.currentTarget.style.color = '#0a0a09' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f3ece2' }}
        >
          Request a visit
        </a>
      </div>
      <div className="grid svc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
        {services.map((s, i) => (
          <ServiceCard key={s.id} s={s} i={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
