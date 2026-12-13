import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BUSINESS, pillars, reelPhotos, reelVideos } from '../data'
import { Arrow, Pin, Phone, Star } from './Icons'
import { WhatsAppIcon } from './Brand'
import Videos from './Videos'
import { Footer } from './Sections'

type Item = { kind: 'image' | 'video'; src: string }
const items: Item[] = [
  ...reelVideos.map((src): Item => ({ kind: 'video', src })),
  ...reelPhotos.map((n): Item => ({ kind: 'image', src: `/images/${n}.webp` })),
]
const IMG_MS = 3400

function Reel() {
  const [i, setI] = useState(0)
  const [key, setKey] = useState(0)
  const vid = useRef<HTMLVideoElement>(null)
  const item = items[i]
  const next = useCallback(() => { setI((v) => (v + 1) % items.length); setKey((k) => k + 1) }, [])
  const prev = () => { setI((v) => (v - 1 + items.length) % items.length); setKey((k) => k + 1) }

  useEffect(() => {
    if (item.kind === 'image') {
      const t = window.setTimeout(next, IMG_MS)
      return () => clearTimeout(t)
    }
    vid.current?.play().catch(() => {})
    const t = window.setTimeout(next, 20000) // safety fallback
    return () => clearTimeout(t)
  }, [i, key, item.kind, next])

  return (
    <div className="relative mx-auto" style={{ width: 'min(340px, 100%)', aspectRatio: '9 / 16', borderRadius: 30, overflow: 'hidden', background: '#000', boxShadow: '0 40px 100px rgba(0,0,0,.65), 0 0 0 8px #1b1917, 0 0 0 9px rgba(243,236,226,.14)' }}>
      {items.map((it, idx) => (
        <div key={idx} className="absolute inset-0" style={{ opacity: idx === i ? 1 : 0, transition: 'opacity .8s var(--ease)' }}>
          {it.kind === 'image' ? (
            <div className="absolute inset-0" style={{ backgroundImage: `url(${it.src})`, backgroundSize: 'cover', backgroundPosition: 'center', transform: idx === i ? 'scale(1.12)' : 'scale(1)', transition: `transform ${IMG_MS + 800}ms linear` }} />
          ) : (
            <video ref={idx === i ? vid : undefined} src={it.src} muted playsInline autoPlay onEnded={next} className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover' }} />
          )}
        </div>
      ))}
      <div className="absolute inset-x-0 top-0" style={{ height: 120, background: 'linear-gradient(rgba(0,0,0,.55), transparent)' }} />
      <div className="absolute inset-x-0 bottom-0" style={{ height: 140, background: 'linear-gradient(transparent, rgba(0,0,0,.7))' }} />
      {/* story-style progress */}
      <div className="absolute flex" style={{ top: 14, left: 14, right: 14, gap: 4 }}>
        {items.map((_, idx) => (
          <div key={idx} style={{ flex: 1, height: 3, borderRadius: 3, background: 'rgba(255,255,255,.3)', overflow: 'hidden' }}>
            <div key={idx === i ? key : 'x'} style={{ height: '100%', background: '#fff', width: idx < i ? '100%' : '0%', animation: idx === i && item.kind === 'image' ? `fillbar ${IMG_MS}ms linear forwards` : undefined }} />
          </div>
        ))}
      </div>
      <div className="absolute flex items-center" style={{ top: 28, left: 16, gap: 10 }}>
        <span className="grid place-items-center rounded-full overflow-hidden" style={{ width: 34, height: 34, background: '#fff', border: '1.5px solid #3d8bff' }}><img src="/images/logo.png" alt="" style={{ width: '88%', height: '88%', objectFit: 'contain' }} /></span>
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>{BUSINESS.name}</span>
      </div>
      <button aria-label="Previous" onClick={prev} className="absolute left-0 top-16 bottom-0" style={{ width: '35%' }} />
      <button aria-label="Next" onClick={next} className="absolute right-0 top-16 bottom-0" style={{ width: '65%' }} />
      <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="absolute flex items-center" style={{ left: 16, right: 16, bottom: 18, gap: 8, justifyContent: 'center', background: 'rgba(243,236,226,.92)', color: '#0a0a09', borderRadius: 3, padding: '11px 0', fontWeight: 700, fontSize: 14 }}>
        <Pin width={16} height={16} /> Get directions
      </a>
    </div>
  )
}

const socials = [
  { icon: <Phone width={20} height={20} />, label: 'Call us', value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phone}` },
  { icon: <WhatsAppIcon size={22} />, label: 'WhatsApp', value: BUSINESS.phoneDisplay, href: `https://wa.me/${BUSINESS.whatsapp}` },
  { icon: <Pin width={20} height={20} />, label: 'Find us', value: BUSINESS.address, href: BUSINESS.mapsUrl },
  { icon: <Star width={20} height={20} />, label: 'Google rating', value: `${BUSINESS.ratingDisplay} · ${BUSINESS.reviewCount} reviews`, href: BUSINESS.mapsUrl },
]

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const, delay: d },
})

export default function About({ onHome }: { onHome: () => void }) {
  return (
    <>
      <section style={{ padding: '150px var(--pad) 0', position: 'relative' }}>
        <div className="absolute inset-x-0 top-0" style={{ height: 520, background: 'radial-gradient(70% 100% at 80% 0%, rgba(61,139,255,.16), transparent 70%)', pointerEvents: 'none' }} />
        <motion.nav {...fade()} style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 26, position: 'relative' }}>
          <button onClick={onHome} style={{ color: '#f3ece2' }}>Home</button> › <span style={{ color: '#f3ece2' }}>About Us</span>
        </motion.nav>

        <div className="about-grid grid items-center" style={{ gridTemplateColumns: '1.25fr 1fr', gap: 'clamp(30px, 6vw, 110px)', position: 'relative' }}>
          <div>
            <motion.div {...fade()} className="eyebrow" style={{ color: '#3d8bff', fontSize: 12.5, letterSpacing: '.28em', textTransform: 'uppercase', fontWeight: 600 }}>About Us</motion.div>
            <motion.h1 {...fade(0.08)} className="font-display" style={{ fontSize: 'clamp(40px, 5.6vw, 92px)', lineHeight: 1.0, fontWeight: 400, margin: '16px 0 24px' }}>
              Tiled right, <span className="gold-text">plumbed right.</span>
            </motion.h1>
            <motion.p {...fade(0.16)} style={{ fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', maxWidth: 560, margin: '0 0 16px' }}>
              Plumbing And Tiling Ghana is a tile contractor at New Site in the Adenta Municipality, rated 5.0 from 70 reviews on Google. Clients keep telling us the same things: we answer fast, we arrive on time and our advice is honest.
            </motion.p>
            <motion.p {...fade(0.22)} style={{ fontSize: 18, lineHeight: 1.75, color: 'var(--muted)', maxWidth: 560, margin: 0 }}>
              From floors, stairs and mosaic terraces to bathrooms, glass showers and leak repairs, the aim is the same on every job: it is finished properly, you get a receipt, and the site is left clean.
            </motion.p>
            <motion.div {...fade(0.3)} className="flex flex-wrap" style={{ gap: 12, marginTop: 30 }}>
              <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center" style={{ gap: 8, background: '#3d8bff', color: '#0a0a09', padding: '14px 24px', borderRadius: 3, fontWeight: 700, fontSize: 15 }}>
                <WhatsAppIcon size={18} color={false} /> Request a visit <Arrow width={16} height={16} />
              </a>
              <button onClick={onHome} style={{ border: '1.4px solid rgba(243,236,226,.5)', padding: '14px 24px', borderRadius: 3, fontSize: 15 }}>See services</button>
            </motion.div>
          </div>
          <motion.div {...fade(0.15)}><Reel /></motion.div>
        </div>
      </section>

      <Videos />

      <section style={{ padding: '120px var(--pad) 0' }}>
        <div className="grid pillars" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
          {pillars.map((p, i) => (
            <motion.div key={p.n} {...fade(i * 0.09)} style={{ borderLeft: '2px solid #3d8bff', background: 'rgba(243,236,226,.04)', padding: '26px 26px 28px' }}>
              <div className="gold-text font-display" style={{ fontSize: 15 }}>{p.n}</div>
              <div style={{ fontSize: 24, fontWeight: 600, margin: '10px 0 8px' }}>{p.title}</div>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65, fontSize: 15.5 }}>{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '120px var(--pad) 0' }}>
        <motion.h2 {...fade()} className="font-display" style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 400, margin: '0 0 8px' }}>Find & contact us</motion.h2>
        <motion.p {...fade(0.05)} style={{ color: 'var(--muted)', margin: '0 0 28px' }}>Call, message us on WhatsApp, or get directions to our site in Adenta.</motion.p>
        <div className="grid soc-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(12px, 1.6vw, 22px)' }}>
          {socials.map((s, i) => (
            <motion.a key={s.label} {...fade(i * 0.07)} href={s.href} target="_blank" rel="noreferrer" className="flex flex-col"
              style={{ gap: 26, padding: 22, borderRadius: 4, background: 'rgba(243,236,226,.05)', border: '1px solid rgba(243,236,226,.1)', transition: 'background .3s, transform .5s var(--out)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(243,236,226,.1)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(243,236,226,.05)'; e.currentTarget.style.transform = '' }}>
              <span className="flex items-center justify-between">
                <span className="grid place-items-center rounded-full" style={{ width: 46, height: 46, background: 'rgba(243,236,226,.07)', border: '1px solid rgba(243,236,226,.14)' }}>{s.icon}</span>
                <Arrow width={16} height={16} style={{ color: 'var(--muted)' }} />
              </span>
              <span>
                <span className="block" style={{ fontSize: 12.5, color: 'var(--muted)' }}>{s.label}</span>
                <span className="block" style={{ fontSize: 17, fontWeight: 600, wordBreak: 'break-word' }}>{s.value}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}
