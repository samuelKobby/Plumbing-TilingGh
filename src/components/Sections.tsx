import { motion } from 'framer-motion'
import { BUSINESS, pillars, reviews, reviewTags } from '../data'
import { Arrow, Pin, Star } from './Icons'
import { WhatsAppIcon } from './Brand'
import WorkVideos from './WorkVideos'

export function Studio() {
  return (
    <section id="studio" style={{ padding: '140px var(--pad) 0' }}>
      <div className="studio-grid grid items-center" style={{ gridTemplateColumns: '1fr 1.1fr', gap: 'clamp(30px, 5vw, 90px)' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        >
          <div className="eyebrow" style={{ color: '#3d8bff', fontSize: 12.5, letterSpacing: '.28em', textTransform: 'uppercase', fontWeight: 600 }}>Our Work</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.04, fontWeight: 400, margin: '16px 0 18px' }}>
            Built to last, <span className="gold-text">done properly.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 480, margin: 0 }}>
            Plumbing And Tiling Ghana is a tile contractor at New Site, Adenta Municipality, Accra. We lay floors, terraces, stairs and bathrooms, fit showers and fix leaks, and we tell you honestly what each job needs before we start.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative frame-offset"
          style={{ aspectRatio: '4 / 3', borderRadius: 2 }}
        >
          <div className="absolute inset-0" style={{ zIndex: 1, backgroundImage: 'url(/images/terracotta.webp)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(10,10,9,.6))' }} />
        </motion.div>
      </div>

      <WorkVideos />

      <div className="grid pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)', marginTop: 90 }}>
        {pillars.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.09 }}
            style={{ borderLeft: '2px solid #3d8bff', background: 'rgba(243,236,226,.04)', padding: '26px 26px 28px' }}
          >
            <div className="gold-text font-display" style={{ fontSize: 15 }}>{p.n}</div>
            <div style={{ fontSize: 24, fontWeight: 600, margin: '10px 0 8px' }}>{p.title}</div>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65, fontSize: 15.5 }}>{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" style={{ padding: '140px var(--pad) 0' }}>
      <div
        className="visit grid items-center"
        style={{
          gridTemplateColumns: '1.2fr 1fr',
          gap: 40,
          borderRadius: 6,
          padding: 'clamp(28px, 5vw, 70px)',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #111a2b, #0b111b)',
          border: '1px solid rgba(61,139,255,.32)',
        }}
      >
        <div className="absolute" style={{ inset: 0, backgroundImage: 'url(/images/patio.webp)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.16, mixBlendMode: 'luminosity' }} />
        <div className="relative">
          <div className="eyebrow" style={{ color: '#3d8bff', fontSize: 12.5, letterSpacing: '.28em', textTransform: 'uppercase', fontWeight: 600 }}>Contact Us</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4.4vw, 68px)', lineHeight: 1.02, fontWeight: 400, margin: '16px 0 20px' }}>
            Ready when <span className="gold-text">you are.</span>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 17, lineHeight: 1.65, maxWidth: 440, margin: 0 }}>
            Call or message us on WhatsApp to book a site visit. We are at New Site, Adenta Municipality, and we close at 4:30 pm.
          </p>
          <div className="flex flex-wrap" style={{ gap: 12, marginTop: 28 }}>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center"
              style={{ gap: 8, background: '#3d8bff', color: '#0a0a09', padding: '14px 24px', borderRadius: 3, fontWeight: 700, fontSize: 15 }}
            >
              <WhatsAppIcon size={18} color={false} /> Request a visit <Arrow width={16} height={16} />
            </a>
            <a href={`tel:${BUSINESS.phone}`} className="flex items-center" style={{ gap: 8, border: '1.4px solid rgba(243,236,226,.5)', padding: '14px 24px', borderRadius: 3, fontSize: 15 }}>
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative" style={{ display: 'grid', gap: 14 }}>
          {[
            { icon: <Pin />, label: 'Location', value: `${BUSINESS.address} (${BUSINESS.plusCode})`, href: BUSINESS.mapsUrl },
            { icon: <WhatsAppIcon size={20} />, label: 'Call or WhatsApp', value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phone}` },
            { icon: <Star />, label: 'Google rating', value: `${BUSINESS.ratingDisplay} from ${BUSINESS.reviewCount} reviews`, href: BUSINESS.mapsUrl },
          ].map((r) => (
            <a
              key={r.label}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center"
              style={{ gap: 16, padding: '16px 18px', borderRadius: 4, background: 'rgba(243,236,226,.06)', border: '1px solid rgba(243,236,226,.1)', backdropFilter: 'blur(8px)', transition: 'background .3s' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(243,236,226,.12)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(243,236,226,.06)')}
            >
              <span style={{ color: '#3d8bff', display: 'grid' }}>{r.icon}</span>
              <span>
                <span className="block" style={{ fontSize: 12, color: 'var(--muted)' }}>{r.label}</span>
                <span className="block" style={{ fontSize: 17, fontWeight: 500 }}>{r.value}</span>
              </span>
            </a>
          ))}
          <div style={{ fontSize: 13, color: 'var(--muted)', padding: '0 4px' }}>{BUSINESS.hours}</div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{ padding: '90px var(--pad) 40px', marginTop: 40 }}>
      <div className="font-bold uppercase" style={{ fontSize: 'clamp(40px, 10vw, 170px)', lineHeight: 0.92, letterSpacing: '-.02em', background: 'linear-gradient(180deg, rgba(243,236,226,.5), rgba(243,236,226,0))', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', userSelect: 'none' }}>
        Plumbing<br />&amp; Tiling
      </div>
      <div className="flex flex-wrap justify-between" style={{ gap: 12, marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(61,139,255,.3)', fontSize: 13.5, color: 'var(--muted)' }}>
        <span>© {new Date().getFullYear()} Plumbing And Tiling Ghana. Adenta, Accra.</span>
        <span>{BUSINESS.city}</span>
      </div>
    </footer>
  )
}

export function Reviews() {
  return (
    <section id="reviews" style={{ padding: '140px var(--pad) 0' }}>
      <div className="reviews-head flex flex-wrap items-end justify-between" style={{ gap: 30, marginBottom: 40 }}>
        <div>
          <div className="eyebrow" style={{ color: '#3d8bff', fontSize: 12.5, letterSpacing: '.28em', textTransform: 'uppercase', fontWeight: 600 }}>Reviews</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.04, fontWeight: 400, margin: '16px 0 0' }}>
            Trusted by <span className="gold-text">our clients.</span>
          </h2>
        </div>
        <div className="flex items-center" style={{ gap: 18 }}>
          <div className="font-display gold-text" style={{ fontSize: 'clamp(54px, 6vw, 88px)', lineHeight: 1 }}>{BUSINESS.ratingDisplay}</div>
          <div>
            <div className="flex" style={{ gap: 3, color: '#3d8bff' }}>
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} width={18} height={18} fill="currentColor" />)}
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 6 }}>{BUSINESS.reviewCount} Google reviews</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap" style={{ gap: 10, marginBottom: 34 }}>
        {reviewTags.map((t) => (
          <span key={t.label} style={{ border: '1px solid rgba(243,236,226,.2)', padding: '8px 14px', fontSize: 13.5, borderRadius: 3 }}>
            {t.label} <span style={{ color: '#3d8bff', fontWeight: 700, marginLeft: 4 }}>{t.n}</span>
          </span>
        ))}
      </div>

      <div className="grid pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
        {reviews.map((r, i) => (
          <motion.figure
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.09 }}
            style={{ margin: 0, padding: '28px 26px', background: 'rgba(243,236,226,.04)', borderTop: '2px solid #3d8bff', display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            <div className="flex" style={{ gap: 3, color: '#3d8bff' }}>
              {[0, 1, 2, 3, 4].map((k) => <Star key={k} width={15} height={15} fill="currentColor" />)}
            </div>
            <blockquote className="font-display" style={{ margin: 0, fontSize: 18, lineHeight: 1.6, fontStyle: 'italic' }}>“{r.text}”</blockquote>
            <figcaption style={{ marginTop: 'auto', fontSize: 14 }}>
              <span style={{ fontWeight: 700 }}>{r.name}</span>
              <span style={{ color: 'var(--muted)' }}> · {r.when}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
