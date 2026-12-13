import { useEffect, useRef, useState } from 'react'
import { FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6'
import { workVideos } from '../data'
import { Left, Right } from './Icons'

const CARD_W = 270
const GAP = 20

function Clip({ v, unmuted, onToggle }: { v: (typeof workVideos)[number]; unmuted: boolean; onToggle: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])

  // play (muted, looping) while on screen, pause when scrolled away
  useEffect(() => {
    const el = vid.current
    if (!el) return
    if (inView && !reduced) el.play().catch(() => {})
    else el.pause()
  }, [inView, reduced])

  // the viewer decides about sound
  useEffect(() => {
    if (vid.current) vid.current.muted = !unmuted
  }, [unmuted])

  return (
    <div ref={box} className="relative overflow-hidden" style={{ flex: `0 0 ${CARD_W}px`, scrollSnapAlign: 'start', aspectRatio: '9 / 16', borderRadius: 4, background: '#000', border: '1px solid rgba(243,236,226,.1)', boxShadow: '0 24px 60px rgba(0,0,0,.45)' }}>
      <video ref={vid} src={v.src} poster={v.poster} muted loop playsInline preload="metadata" aria-label={v.label} className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover' }} />
      <div className="absolute inset-x-0 bottom-0" style={{ height: 110, background: 'linear-gradient(transparent, rgba(0,0,0,.7))', pointerEvents: 'none' }} />
      <div className="absolute" style={{ left: 14, bottom: 14, right: 70, fontSize: 14, fontWeight: 600, textShadow: '0 1px 10px rgba(0,0,0,.6)' }}>{v.label}</div>
      <button
        onClick={onToggle}
        aria-label={unmuted ? `Mute ${v.label}` : `Unmute ${v.label}`}
        aria-pressed={unmuted}
        className="absolute grid place-items-center rounded-full"
        style={{ right: 12, bottom: 10, width: 44, height: 44, background: 'rgba(10,10,9,.72)', backdropFilter: 'blur(8px)', border: '1px solid rgba(243,236,226,.3)' }}
      >
        {unmuted ? <FaVolumeHigh size={17} /> : <FaVolumeXmark size={17} />}
      </button>
    </div>
  )
}

export default function WorkVideos() {
  const row = useRef<HTMLDivElement>(null)
  const [unmuted, setUnmuted] = useState<string | null>(null) // only one clip has sound at a time
  const nudge = (d: number) => row.current?.scrollBy({ left: d * (CARD_W + GAP), behavior: 'smooth' })

  return (
    <div style={{ marginTop: 90 }}>
      <div className="flex items-end justify-between" style={{ gap: 20, marginBottom: 24 }}>
        <div>
          <h3 className="font-display" style={{ fontSize: 'clamp(26px, 2.6vw, 38px)', fontWeight: 400, margin: 0 }}>Watch us work</h3>
          <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 15 }}>Clips from recent jobs. They play on mute. Tap the speaker to hear the sound.</p>
        </div>
        <div className="flex" style={{ gap: 10 }}>
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => nudge(d)} aria-label={d < 0 ? 'Previous videos' : 'Next videos'} className="grid place-items-center rounded-full" style={{ width: 44, height: 44, border: '1.4px solid rgba(243,236,226,.4)' }}>
              {d < 0 ? <Left /> : <Right />}
            </button>
          ))}
        </div>
      </div>
      <div ref={row} className="no-scrollbar flex" style={{ gap: GAP, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 6 }}>
        {workVideos.map((v) => (
          <Clip key={v.id} v={v} unmuted={unmuted === v.id} onToggle={() => setUnmuted((u) => (u === v.id ? null : v.id))} />
        ))}
      </div>
    </div>
  )
}
