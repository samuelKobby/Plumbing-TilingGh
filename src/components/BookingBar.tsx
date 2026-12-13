import { useEffect, useRef, useState } from 'react'
import { Calendar, Check, Clock, Left, Right, Wrench, Send } from './Icons'
import { BUSINESS, Booking, fmtDate, services, timeSlots, waLink } from '../data'

type Pop = null | 'service' | 'date' | 'time'

export function bookingMessage(b: Booking) {
  const bits = [`Hello ${BUSINESS.name}, I'd like to book a site visit for ${b.service || 'a job'}`]
  if (b.date) bits.push(`on ${fmtDate(b.date)}`)
  if (b.time) bits.push(`at ${b.time}`)
  return bits.join(' ') + '.'
}

export function Calendar_({ value, onPick }: { value: Date | null; onPick: (d: Date) => void }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [m, setM] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const first = (m.getDay() + 6) % 7 // Monday first
  const dim = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [...Array(first).fill(null)]
  for (let i = 1; i <= dim; i++) cells.push(new Date(m.getFullYear(), m.getMonth(), i))
  const canPrev = m > new Date(today.getFullYear(), today.getMonth(), 1)

  return (
    <div style={{ width: 7 * 36 + 32 }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <button disabled={!canPrev} onClick={() => setM(new Date(m.getFullYear(), m.getMonth() - 1, 1))} className="grid place-items-center rounded-full" style={{ width: 30, height: 30, opacity: canPrev ? 1 : 0.25 }} aria-label="Previous month">
          <Left />
        </button>
        <span className="font-display" style={{ fontSize: 18 }}>{m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
        <button onClick={() => setM(new Date(m.getFullYear(), m.getMonth() + 1, 1))} className="grid place-items-center rounded-full" style={{ width: 30, height: 30 }} aria-label="Next month">
          <Right />
        </button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(7, 36px)', rowGap: 2, fontSize: 13 }}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="grid place-items-center" style={{ height: 28, color: 'var(--muted)', fontSize: 11 }}>{d}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const past = d < today
          const sel = value && d.getTime() === value.getTime()
          return (
            <button
              key={i}
              disabled={past}
              onClick={() => onPick(d)}
              className="grid place-items-center"
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                margin: '0 1px',
                background: sel ? '#3d8bff' : 'transparent',
                color: sel ? '#0a0a09' : past ? 'rgba(243,236,226,.2)' : '#f3ece2',
                fontWeight: sel ? 700 : 400,
                transition: 'background .25s',
              }}
              onMouseEnter={(e) => !sel && !past && (e.currentTarget.style.background = 'rgba(243,236,226,.1)')}
              onMouseLeave={(e) => !sel && (e.currentTarget.style.background = 'transparent')}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function BookingBar({ booking, setBooking }: { booking: Booking; setBooking: (b: Booking) => void }) {
  const [pop, setPop] = useState<Pop>(null)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPop(null)
    }
    document.addEventListener('mousedown', f)
    return () => document.removeEventListener('mousedown', f)
  }, [])

  const fields: { key: Exclude<Pop, null>; icon: JSX.Element; label: string; sub: string; wide?: boolean }[] = [
    { key: 'service', icon: <Wrench />, label: booking.service || 'Choose a service', sub: 'What do you need done?', wide: true },
    { key: 'date', icon: <Calendar />, label: booking.date ? fmtDate(booking.date) : 'Date', sub: 'Pick a day' },
    { key: 'time', icon: <Clock />, label: booking.time || 'Time', sub: 'Preferred time' },
  ]

  return (
    <div ref={ref} id="book" className="bbar" style={{ position: 'absolute', zIndex: 20, pointerEvents: 'auto', left: '50%', bottom: 'calc(22vh + 2px)', width: 'min(900px, calc(100% - 40px))', transform: 'translateX(-50%)' }}>
      <div
        className="bbar-in flex items-center"
        style={{
          height: 90,
          borderRadius: 26,
          padding: '0 14px 0 10px',
          background: 'rgba(24,22,20,.78)',
          border: '1px solid rgba(243,236,226,.12)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: '0 18px 60px rgba(0,0,0,.45)',
        }}
      >
        {fields.map((f) => {
          const on = pop === f.key
          return (
            <button
              key={f.key}
              onClick={() => setPop(on ? null : f.key)}
              className="bfield text-left flex items-center"
              style={{
                flex: f.wide ? 1.35 : 1,
                height: on ? 72 : 90,
                borderRadius: 4,
                padding: '0 18px',
                gap: 14,
                background: on ? 'rgba(243,236,226,.1)' : 'transparent',
                boxShadow: on ? '0 8px 24px rgba(0,0,0,.35)' : 'none',
                transition: 'all .3s var(--out)',
                minWidth: 0,
              }}
              onMouseEnter={(e) => !on && (e.currentTarget.style.background = 'rgba(243,236,226,.06)')}
              onMouseLeave={(e) => !on && (e.currentTarget.style.background = 'transparent')}
            >
              <span style={{ color: '#3d8bff' }}>{f.icon}</span>
              <span style={{ minWidth: 0 }}>
                <span className="block truncate" style={{ fontSize: 21, fontWeight: 500, lineHeight: 1.15 }}>{f.label}</span>
                <span className="block truncate" style={{ fontSize: 13, color: 'var(--muted)' }}>{f.sub}</span>
              </span>
            </button>
          )
        })}
        <a
          href={waLink(bookingMessage(booking))}
          target="_blank"
          rel="noreferrer"
          className="bsend flex items-center justify-center shrink-0"
          style={{ width: 40, height: 40, borderRadius: 11, background: '#3d8bff', color: '#0a0a09', marginLeft: 6, transition: 'transform .3s var(--out)' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1) rotate(-8deg)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
          aria-label="Request a visit on WhatsApp"
        >
          <Send width={17} height={17} /><span className="bsend-label">Request a visit</span>
        </a>
      </div>

      {pop && (
        <div
          className="pop bpop"
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: pop === 'service' ? 0 : pop === 'date' ? '30%' : 'auto',
            right: pop === 'time' ? 60 : 'auto',
            background: 'rgba(24,22,20,.97)',
            border: '1px solid rgba(243,236,226,.12)',
            borderRadius: 5,
            padding: 16,
            animation: 'drop .35s var(--out)',
            zIndex: 30,
            maxWidth: 'calc(100vw - 40px)',
          }}
        >
          {pop === 'service' && (
            <div style={{ width: 340, maxWidth: '100%' }}>
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setBooking({ ...booking, service: s.name })
                    setPop('date')
                  }}
                  className="flex w-full items-center justify-between"
                  style={{ padding: '11px 12px', borderRadius: 10, fontSize: 15, background: booking.service === s.name ? 'rgba(61,139,255,.16)' : 'transparent' }}
                >
                  <span>{s.name}</span>
                  {booking.service === s.name && <Check width={15} height={15} style={{ color: '#3d8bff' }} />}
                </button>
              ))}
            </div>
          )}
          {pop === 'date' && (
            <Calendar_
              value={booking.date}
              onPick={(d) => {
                setBooking({ ...booking, date: d })
                setPop('time')
              }}
            />
          )}
          {pop === 'time' && (
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, width: 270 }}>
              {timeSlots.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setBooking({ ...booking, time: t })
                    setPop(null)
                  }}
                  style={{
                    padding: '10px 0',
                    borderRadius: 10,
                    fontSize: 14,
                    border: '1px solid rgba(243,236,226,.14)',
                    background: booking.time === t ? '#3d8bff' : 'transparent',
                    color: booking.time === t ? '#0a0a09' : '#f3ece2',
                    fontWeight: booking.time === t ? 700 : 400,
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
