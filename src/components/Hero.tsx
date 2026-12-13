import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { slides } from '../data'
import BookingBar from './BookingBar'
import type { Booking } from '../data'

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const RAIL_ORDER = [2, 1, 0] // top -> bottom
const WIPE_MS = 1250
const AUTO_MS = 5200

export default function Hero({ booking, setBooking, paused }: { booking: Booking; setBooking: (b: Booking) => void; paused: boolean }) {
  const heroRef = useRef<HTMLElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const slideEls = useRef<(HTMLDivElement | null)[]>([])
  const photoEls = useRef<(HTMLDivElement | null)[]>([])
  const mistRef = useRef<HTMLDivElement>(null)

  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [capOn, setCapOn] = useState(false)
  const [dim, setDim] = useState({ w: 1440, h: 900 })

  const cur = useRef(0)
  const anim = useRef<{ from: number; to: number; t0: number } | null>(null)
  const settled = useRef(performance.now())
  const mouse = useRef({ x: 0.5, y: 0.5, sx: 0.5, sy: 0.5 })
  const timer = useRef<number>()
  const capTimer = useRef<number>()

  useEffect(() => {
    const f = () => setDim({ w: window.innerWidth, h: Math.max(680, window.innerHeight) })
    f()
    window.addEventListener('resize', f)
    const t1 = window.setTimeout(() => setReady(true), 250)
    const t2 = window.setTimeout(() => setCapOn(true), 900)
    return () => {
      window.removeEventListener('resize', f)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  // ---- main rAF loop: wipe + ken burns + pointer parallax
  useEffect(() => {
    let raf = 0
    const onMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX / window.innerWidth
      mouse.current.y = e.clientY / window.innerHeight
    }
    window.addEventListener('pointermove', onMove)

    const photoTf = (i: number, scale: number, tx: number, ty = 0) => {
      const el = photoEls.current[i]
      if (el) el.style.transform = `translate(${tx}%, ${ty}%) scale(${scale})`
    }

    const loop = (now: number) => {
      const m = mouse.current
      m.sx += (m.x - m.sx) * 0.05
      m.sy += (m.y - m.sy) * 0.05
      const px = (m.sx - 0.5) * 1.2
      const py = (m.sy - 0.5) * 1.0

      const a = anim.current
      if (a) {
        const t = clamp((now - a.t0) / WIPE_MS, 0, 1)
        const p = ease(t)
        const inEl = slideEls.current[a.to]
        const outEl = slideEls.current[a.from]
        const edgeA = Math.max(0, p * 135 - 35)
        const edgeB = Math.max(0.1, p * 135)
        const mid = (edgeA + edgeB) / 2
        if (inEl) {
          const mask = `linear-gradient(to left, #000 0%, #000 ${edgeA}%, rgba(0,0,0,.6) ${mid}%, transparent ${edgeB}%)`
          inEl.style.webkitMaskImage = mask
          inEl.style.maskImage = mask
          inEl.style.visibility = 'visible'
          inEl.style.zIndex = '2'
        }
        if (outEl) outEl.style.zIndex = '1'
        photoTf(a.to, 1.12 - 0.08 * p, 2 - 2 * p)
        photoTf(a.from, 1.04 + 0.05 * p, -2 * p)
        if (mistRef.current) {
          const edgeFromRight = clamp(p * 135 - 17, 0, 110)
          mistRef.current.style.left = `calc(${100 - edgeFromRight}% - 17vw)`
          mistRef.current.style.opacity = String(Math.min(0.95, Math.sin(Math.PI * t) * 1.1))
        }
        if (t >= 1) {
          if (inEl) {
            inEl.style.webkitMaskImage = 'none'
            inEl.style.maskImage = 'none'
          }
          if (outEl) outEl.style.visibility = 'hidden'
          cur.current = a.to
          anim.current = null
          settled.current = now
          if (mistRef.current) mistRef.current.style.opacity = '0'
        }
      } else {
        const k = Math.min(12, (now - settled.current) / 1000) * 0.0035
        photoTf(cur.current, 1.04 + k, px, py)
      }
      raf = requestAnimationFrame(loop)
    }
    // initial slide state
    slideEls.current.forEach((el, i) => {
      if (!el) return
      el.style.visibility = i === 0 ? 'visible' : 'hidden'
      el.style.zIndex = i === 0 ? '2' : '1'
    })
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const goTo = useCallback((n: number) => {
    if (n === cur.current || anim.current) return
    anim.current = { from: cur.current, to: n, t0: performance.now() }
    setActive(n)
    setCapOn(false)
    clearTimeout(capTimer.current)
    capTimer.current = window.setTimeout(() => setCapOn(true), 650)
  }, [])

  // ---- autoplay
  useEffect(() => {
    if (paused) return
    timer.current = window.setTimeout(() => goTo((active + 1) % slides.length), AUTO_MS)
    return () => clearTimeout(timer.current)
  }, [active, paused, goTo])

  // ---- scroll choreography
  useEffect(() => {
    const f = () => {
      const y = window.scrollY
      const vh = window.innerHeight
      if (y > vh * 1.6) return
      if (stackRef.current) stackRef.current.style.transform = `translateY(${y * 0.42}px)`
      if (railRef.current) {
        railRef.current.style.transform = `translateY(${y * 0.2}px)`
        railRef.current.style.opacity = String(clamp(1 - y / (vh * 0.5), 0, 1))
      }
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  // ---- rail layout
  const { w, h } = dim
  const mobile = w <= 640
  const A = clamp(0.113 * w, 96, 190)
  const I = clamp(0.054 * w, 46, 92)
  const gap = Math.max(8, 0.009 * w)
  const cx = 0.855 * w
  let y = 74 + 0.085 * h
  const rail = RAIL_ORDER.map((idx) => {
    const size = idx === active ? A : I
    const top = y
    y += size + gap
    return { idx, size, top, left: cx - size / 2 }
  })
  const act = rail.find((r) => r.idx === active)!
  const cy = act.top + act.size / 2
  const rIn = act.size / 2 + 0.05 * w
  const rOut = act.size / 2 + 0.108 * w
  const connLen = Math.max(40, 0.047 * w)
  const connLeft = act.left - 0.008 * w - connLen
  const capRight = w - (connLeft - Math.max(16, 0.01 * w))
  const barH = Math.max(84, 0.065 * w)
  const mv = '.9s var(--ease)'

  return (
    <section ref={heroRef} id="top" className="relative" style={{ height: '100vh', minHeight: 680, overflow: 'hidden' }}>
      <div ref={stackRef} className="absolute inset-0" style={{ willChange: 'transform' }}>
        {slides.map((s, i) => (
          <div key={i} ref={(el) => (slideEls.current[i] = el)} className="absolute inset-0" style={{ overflow: 'hidden' }}>
            <div
              ref={(el) => (photoEls.current[i] = el)}
              className="absolute"
              style={{
                inset: '-3%',
                backgroundImage: `url(${s.photo})`,
                backgroundSize: 'cover',
                backgroundPosition: s.pos,
                transform: 'scale(1.04)',
                filter: 'brightness(.62) contrast(1.08) saturate(.95)',
              }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,10,9,.62) 0%, rgba(10,10,9,.14) 28%, transparent 48%)' }} />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 20% 40%, transparent 30%, rgba(10,10,9,.5) 100%)' }} />
            {s.logo && (
              <div
                className="absolute overflow-hidden"
                style={{
                  left: mobile ? '10vw' : `${s.left}vw`,
                  top: mobile ? 'calc(74px + 7vh)' : 'calc(74px + 6vh)',
                  width: mobile ? '68vw' : 'min(42vw, 600px)',
                  padding: mobile ? '0 5vw' : '0 2.4vw',
                  background: '#fff',
                  borderRadius: 14,
                  boxShadow: '0 30px 80px rgba(0,0,0,.5)',
                }}
              >
                <img src="/images/logo.png" alt="Plumbing And Tiling Ghana logo" style={{ width: '100%', display: 'block' }} />
              </div>
            )}
            {s.lines.length > 0 && <h1
              className="absolute font-hero uppercase m-0"
              style={{
                left: mobile ? '10vw' : `${s.left}vw`,
                top: s.top,
                fontSize: mobile ? '13.5vw' : `${s.size}vw`,
                lineHeight: s.lh,
                whiteSpace: mobile ? 'normal' : 'nowrap',
                maxWidth: mobile ? '80vw' : undefined,
                letterSpacing: '.01em',
              }}
              aria-label={s.lines.join(' ')}
            >
              {s.lines.map((line, li) => (
                <div key={li}>
                  {line.split(' ').map((word, wi) => (
                    <span key={wi}>
                      <span className="mask">
                        <motion.span
                          className="word"
                          initial={{ y: '105%' }}
                          animate={ready ? { y: 0 } : {}}
                          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: (li * 3 + wi) * 0.09 }}
                        >
                          {word}
                        </motion.span>
                      </span>{' '}
                    </span>
                  ))}
                </div>
              ))}
            </h1>}
          </div>
        ))}
        {/* mist band riding the wipe edge */}
        <div
          ref={mistRef}
          className="absolute pointer-events-none"
          style={{
            top: 0,
            bottom: 0,
            width: '34vw',
            left: '100%',
            opacity: 0,
            zIndex: 5,
            background: 'radial-gradient(60% 70% at 50% 50%, rgba(150,196,255,.55), rgba(150,196,255,0) 70%)',
            filter: 'blur(10px)',
          }}
        />
      </div>

      {/* bottom fade into the page */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{ height: '46%', zIndex: 8, background: 'linear-gradient(180deg, rgba(10,10,9,0) 0%, rgba(10,10,9,.45) 45%, rgba(10,10,9,.92) 82%, #0a0a09 100%)' }}
      />

      {/* right rail */}
      <div ref={railRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        {[rIn, rOut].map((r, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: r * 2,
              height: r * 2,
              left: cx - r,
              top: cy - r,
              border: '1.6px solid rgba(255,255,255,.5)',
              opacity: ready ? 1 : 0,
              transition: `left ${mv}, top ${mv}, width ${mv}, height ${mv}, opacity 1.2s var(--out) .3s`,
            }}
          />
        ))}

        {/* connector */}
        {!mobile && (
          <div
            className="absolute"
            style={{
              left: connLeft,
              top: cy - 1.5,
              width: connLen,
              height: 3,
              borderRadius: 3,
              background: '#fff',
              transformOrigin: 'right center',
              transform: `scaleX(${capOn ? 1 : 0})`,
              transition: `left ${mv}, top ${mv}, width ${mv}, transform .5s var(--out)`,
            }}
          />
        )}

        {/* caption */}
        {!mobile && (
          <div className="absolute flex items-center" style={{ right: capRight, top: cy, transform: 'translateY(-50%)', gap: 16, transition: `top ${mv}, right ${mv}` }}>
            <div style={{ width: 3, height: barH, background: '#fff', borderRadius: 3, order: 2, transformOrigin: 'top', transform: `scaleY(${capOn ? 1 : 0})`, transition: 'transform .6s var(--out)' }} />
            <div style={{ textAlign: 'right', color: '#fff', width: 'max-content', maxWidth: 270, clipPath: capOn ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)', transition: 'clip-path .9s var(--out)' }}>
              <div className="font-light" style={{ fontSize: 'clamp(26px, 2.75vw, 40px)', textShadow: '0 2px 20px rgba(0,0,0,.4)', lineHeight: 1.1 }}>{slides[active].heading}</div>
              <p style={{ margin: '8px 0 0 auto', fontSize: 'clamp(12px, 1vw, 14.5px)', opacity: 0.88, maxWidth: 250 }}>{slides[active].text}</p>
            </div>
          </div>
        )}

        {/* thumbnails */}
        {rail.map((r, k) => {
          const on = r.idx === active
          return (
            <button
              key={r.idx}
              onClick={() => goTo(r.idx)}
              aria-label={`Show ${slides[r.idx].heading}`}
              className="absolute pointer-events-auto rounded-full thumb"
              style={{
                left: r.left,
                top: r.top,
                width: r.size,
                height: r.size,
                backgroundImage: `url(${slides[r.idx].thumb})`,
                backgroundSize: 'cover',
                backgroundPosition: r.idx === 2 ? '40% 40%' : 'center',
                border: '3px solid rgba(255,255,255,.92)',
                boxShadow: `0 10px 26px rgba(0,0,0,.4)${on ? ', 0 0 0 9px rgba(255,255,255,.55)' : ''}`,
                transform: ready ? 'scale(1)' : 'scale(0)',
                transition: `left ${mv}, top ${mv}, width ${mv}, height ${mv}, box-shadow ${mv}, transform .9s var(--out) ${0.35 + k * 0.14}s`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.07)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 20 }}
      >
        <BookingBar booking={booking} setBooking={setBooking} />
      </motion.div>
    </section>
  )
}
