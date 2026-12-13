import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BUSINESS, Booking, Service, fmtDate, services, timeSlots, waLink } from '../data'
import { Calendar_, bookingMessage } from './BookingBar'
import { Check, Clock, Wrench } from './Icons'
import { ServiceCard } from './Services'

const rise = (i: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.25 + i * 0.07 },
})

export default function Detail({
  service,
  fromRect,
  booking,
  setBooking,
  onClose,
  onOpen,
}: {
  service: Service
  fromRect: DOMRect
  booking: Booking
  setBooking: (b: Booking) => void
  onClose: () => void
  onOpen: (s: Service, rect: DOMRect) => void
}) {
  const mainRef = useRef<HTMLDivElement>(null)
  const flyRef = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [landed, setLanded] = useState(false)
  const [sent, setSent] = useState(false)
  const [calOpen, setCalOpen] = useState(false)
  const [closing, setClosing] = useState(false)

  useLayoutEffect(() => {
    setLanded(false)
    setSent(false)
    scroller.current?.scrollTo({ top: 0 })
    const to = mainRef.current!.getBoundingClientRect()
    const fly = flyRef.current!
    const a = fly.animate(
      [
        { top: `${fromRect.top}px`, left: `${fromRect.left}px`, width: `${fromRect.width}px`, height: `${fromRect.height}px`, borderRadius: '12px' },
        { top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: '10px' },
      ],
      { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' },
    )
    a.onfinish = () => {
      setLanded(true)
      requestAnimationFrame(() => (fly.style.display = 'none'))
    }
    return () => a.cancel()
  }, [service.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    setClosing(true)
    setTimeout(onClose, 450)
  }

  const gallery = services.filter((s) => s.id !== service.id).slice(0, 3)
  const similar = services.filter((s) => s.id !== service.id).slice(0, 3)
  const msg = bookingMessage({ ...booking, service: service.name })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: closing ? 0.45 : 0.55 }}
      ref={scroller}
      className="fixed inset-0 overflow-y-auto"
      style={{ zIndex: 40, background: '#0a0a09' }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 290, background: 'linear-gradient(180deg, #12213b, #0a0a09)' }} />
      <div className="relative" style={{ padding: '110px var(--pad) 120px' }}>
        <motion.nav {...rise(0)} style={{ fontSize: 12.5, marginBottom: 28, color: 'var(--muted)' }}>
          <button onClick={close} style={{ color: '#f3ece2' }}>Home</button> › <span>Services</span> › <span style={{ color: '#f3ece2' }}>{service.name}</span>
        </motion.nav>

        <div className="detail-grid grid" style={{ gridTemplateColumns: '1.18fr 1fr', gap: 'clamp(24px, 4vw, 64px)' }}>
          <div>
            <div ref={mainRef} className="relative overflow-hidden" style={{ aspectRatio: '512 / 445', borderRadius: 10, background: '#1a1816' }}>
              <div className="absolute inset-0" style={{ backgroundImage: `url(/images/${service.photo}.webp)`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: landed ? 1 : 0 }} />
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 16 }}>
              {gallery.map((g, i) => (
                <motion.div key={g.id} {...rise(i + 2)}>
                  <div
                    data-hover
                    className="relative overflow-hidden"
                    style={{ aspectRatio: '1', borderRadius: 10, backgroundImage: `url(/images/${g.photo}.webp)`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform .5s var(--out)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
                  >
                                      </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.h1 {...rise(0)} className="font-display" style={{ fontSize: 'clamp(30px, 3vw, 40px)', fontWeight: 400, margin: 0, lineHeight: 1.1 }}>{service.name}</motion.h1>
            <motion.div {...rise(1)} className="" style={{ margin: '14px 0 22px', fontSize: 14, color: 'var(--muted)' }}>
              By <span style={{ color: '#f3ece2', fontWeight: 600 }}>{BUSINESS.name}</span>, Adenta, Accra
            </motion.div>
            <motion.h3 {...rise(2)} className="font-display" style={{ fontSize: 22, fontWeight: 400, margin: '0 0 8px' }}>About this service</motion.h3>
            <motion.p {...rise(3)} style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: 15.5, margin: '0 0 24px' }}>{service.long}</motion.p>

            <motion.div
              {...rise(4)}
              style={{ background: 'rgba(243,236,226,.05)', border: '1px solid rgba(243,236,226,.12)', borderRadius: 5, padding: 22, boxShadow: '0 20px 60px rgba(0,0,0,.4)' }}
            >
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', background: 'rgba(243,236,226,.07)', borderRadius: 3 }}>
                <button onClick={() => setCalOpen((v) => !v)} className="text-left" style={{ padding: '12px 16px' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '.08em', textTransform: 'uppercase' }}>Date</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{booking.date ? fmtDate(booking.date) : 'Select'}</div>
                </button>
                <div style={{ padding: '12px 16px', borderLeft: '1px solid rgba(243,236,226,.12)' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '.08em', textTransform: 'uppercase' }}>Time</div>
                  <select
                    value={booking.time}
                    onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                    style={{ background: 'transparent', color: '#f3ece2', fontSize: 15, fontWeight: 600, border: 0, outline: 0, width: '100%', fontFamily: 'inherit' }}
                  >
                    <option value="" style={{ color: '#000' }}>Select</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t} style={{ color: '#000' }}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              {calOpen && (
                <div style={{ margin: '14px auto 0', width: 'fit-content', maxWidth: '100%', overflowX: 'auto' }}>
                  <Calendar_ value={booking.date} onPick={(d) => { setBooking({ ...booking, date: d, service: service.name }); setCalOpen(false) }} />
                </div>
              )}
              <a
                href={waLink(msg)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setSent(true)}
                className="flex items-center justify-center"
                style={{ marginTop: 16, height: 50, borderRadius: 3, fontWeight: 700, fontSize: 16, gap: 8, background: sent ? '#3aa86a' : '#3d8bff', color: sent ? '#fff' : '#0a0a09', transition: 'background .4s' }}
              >
                {sent ? <>Request sent <Check width={18} height={18} /></> : 'Request a visit on WhatsApp'}
              </a>
              <div style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>Opens WhatsApp with your details filled in. We confirm the visit time with you.</div>
            </motion.div>

            <motion.div {...rise(5)} style={{ marginTop: 30 }}>
              <h3 className="font-display" style={{ fontSize: 22, fontWeight: 400, margin: '0 0 14px' }}>What's included</h3>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
                {service.includes.map((x) => (
                  <div key={x} className="flex items-center" style={{ gap: 10, fontSize: 14.5 }}>
                    <span style={{ color: '#3d8bff' }}><Wrench width={17} height={17} /></span>
                    {x}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <h2 className="font-display" style={{ fontSize: 'clamp(26px, 2.45vw, 36px)', fontWeight: 400, margin: '90px 0 24px' }}>More services</h2>
        <div className="grid svc-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(14px, 2.2vw, 30px)' }}>
          {similar.map((s, i) => (
            <ServiceCard key={s.id} s={s} i={i} onOpen={onOpen} />
          ))}
        </div>
      </div>

      {/* shared-element flyer */}
      <div
        ref={flyRef}
        style={{
          position: 'fixed',
          zIndex: 60,
          top: fromRect.top,
          left: fromRect.left,
          width: fromRect.width,
          height: fromRect.height,
          borderRadius: 3,
          backgroundImage: `url(/images/${service.photo}.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pointerEvents: 'none',
        }}
      />
      <span hidden><Clock /></span>
    </motion.div>
  )
}
