import { useEffect, useRef, useState } from 'react'
import { videoPosts, VideoPost } from '../data'
import { Arrow, Left, Right } from './Icons'
import { InstagramIcon, TikTokIcon } from './Brand'

const CARD_W = 332
const GAP = 24
const SPEED = 28 // px per second: slow drift

function embedSrc(p: VideoPost) {
  return p.platform === 'tiktok'
    ? `https://www.tiktok.com/player/v1/${p.id}?autoplay=1&muted=1&loop=1&controls=1&description=0&music_info=0&rel=0`
    : `https://www.instagram.com/reel/${p.id}/embed/`
}

/** Looks for /videos/<id>.mp4 (and /videos/<id>.jpg poster). If present it autoplays as a real video. */
function useLocalVideo(p: VideoPost) {
  const [src, setSrc] = useState<string | undefined>(p.video)
  const [poster, setPoster] = useState<string | undefined>(p.poster)
  useEffect(() => {
    if (p.video) return
    let off = false
    const probe = async (u: string) => {
      try {
        const r = await fetch(u, { method: 'HEAD' })
        const t = r.headers.get('content-type') || ''
        return r.ok && !t.includes('text/html')
      } catch { return false }
    }
    ;(async () => {
      if (await probe(`/videos/${p.id}.mp4`)) !off && setSrc(`/videos/${p.id}.mp4`)
      if (await probe(`/videos/${p.id}.jpg`)) !off && setPoster(`/videos/${p.id}.jpg`)
    })()
    return () => { off = true }
  }, [p.id, p.video])
  return { src, poster }
}

function VideoCard({ p }: { p: VideoPost }) {
  const ref = useRef<HTMLDivElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)
  const { src, poster } = useLocalVideo(p)

  useEffect(() => {
    const el = ref.current!
    const a = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '500px' })
    const b = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    a.observe(el); b.observe(el)
    return () => { a.disconnect(); b.disconnect() }
  }, [])

  useEffect(() => {
    const v = vid.current
    if (!v) return
    if (inView) v.play().catch(() => {})
    else v.pause()
  }, [inView, near, src])

  const isIG = p.platform === 'instagram'
  const label = isIG ? 'Instagram' : 'TikTok'
  const local = !!src

  return (
    <div style={{ flex: '0 0 auto', width: CARD_W }}>
      <div ref={ref} className="vcard relative overflow-hidden" style={{ aspectRatio: '9 / 16', borderRadius: 5, background: '#000', boxShadow: '0 24px 60px rgba(0,0,0,.5)', border: '1px solid rgba(243,236,226,.1)' }}>
        <div className="absolute inset-0 grid place-items-center" style={{ background: 'linear-gradient(160deg, #26211b, #0a0a09)' }}>
          <div className="text-center" style={{ opacity: 0.9 }}>
            <div className="mx-auto grid place-items-center rounded-full" style={{ width: 64, height: 64, border: '1px solid rgba(243,236,226,.25)' }}>
              {isIG ? <InstagramIcon size={28} /> : <TikTokIcon size={26} />}
            </div>
            <div style={{ marginTop: 12, fontSize: 13, color: 'var(--muted)' }}>Loading {label} reel…</div>
          </div>
        </div>

        {near && (local ? (
          <video ref={vid} src={src} poster={poster} muted loop playsInline autoPlay preload="auto" className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover' }} />
        ) : isIG ? (
          <iframe src={embedSrc(p)} title={`${label} reel ${p.id}`} loading="lazy" scrolling="no" allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="absolute" style={{ left: 0, top: -64, width: '100%', height: 'calc(100% + 64px + 170px)', border: 0, background: 'transparent' }} />
        ) : (
          <iframe src={embedSrc(p)} title={`${label} video ${p.id}`} loading="lazy" allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="absolute inset-0 w-full h-full" style={{ border: 0, background: 'transparent' }} />
        ))}

        <div className="absolute inset-x-0 top-0" style={{ height: 70, background: 'linear-gradient(rgba(0,0,0,.5), transparent)', pointerEvents: 'none' }} />
        <span className="absolute flex items-center" style={{ top: 14, left: 14, gap: 8, padding: '6px 12px 6px 10px', borderRadius: 3, background: 'rgba(10,10,9,.7)', backdropFilter: 'blur(8px)', fontSize: 12.5, fontWeight: 600, pointerEvents: 'none', zIndex: 4 }}>
          {isIG ? <InstagramIcon size={15} /> : <TikTokIcon size={14} />} {label}
        </span>

        {/* local video: whole card opens the post. Embed: the player stays clickable and the button opens the post. */}
        {local && <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open this ${label} post`} className="absolute inset-0" style={{ zIndex: 5 }} />}
        <a href={p.url} target="_blank" rel="noreferrer" className="absolute flex items-center" style={{ left: 16, right: 16, bottom: 16, gap: 8, justifyContent: 'center', background: 'rgba(243,236,226,.94)', color: '#0a0a09', borderRadius: 3, padding: '11px 0', fontWeight: 700, fontSize: 14, zIndex: 6 }}>
          Watch on {label} <Arrow width={15} height={15} />
        </a>
      </div>
    </div>
  )
}

export default function Videos() {
  const row = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const pos = useRef(0)
  const list = [...videoPosts, ...videoPosts] // doubled so the drift can loop seamlessly

  useEffect(() => {
    const el = row.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 1000
      last = now
      const half = (el.scrollWidth - parseFloat(getComputedStyle(el).paddingLeft) * 2 + GAP) / 2
      if (Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft // user scrolled
      if (!paused.current) {
        pos.current += SPEED * dt
        if (pos.current >= half) pos.current -= half
        el.scrollLeft = pos.current
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const nudge = (d: number) => {
    const el = row.current!
    el.scrollBy({ left: d * (CARD_W + GAP), behavior: 'smooth' })
  }
  const hold = (v: boolean) => () => { paused.current = v }

  if (videoPosts.length === 0) return null
  return (
    <section style={{ padding: '120px 0 0' }}>
      <div className="flex items-end justify-between" style={{ padding: '0 var(--pad)', marginBottom: 26, gap: 20 }}>
        <div>
          <div className="eyebrow" style={{ color: '#3d8bff', fontSize: 12.5, letterSpacing: '.28em', textTransform: 'uppercase', fontWeight: 600 }}>Watch</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 400, margin: '10px 0 0' }}>Fresh from our feed</h2>
        </div>
        <div className="flex" style={{ gap: 10 }}>
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => nudge(d)} aria-label={d < 0 ? 'Previous videos' : 'Next videos'} className="grid place-items-center rounded-full" style={{ width: 44, height: 44, border: '1.4px solid rgba(243,236,226,.4)' }}>
              {d < 0 ? <Left /> : <Right />}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={row}
        className="no-scrollbar flex"
        onMouseEnter={hold(true)}
        onMouseLeave={hold(false)}
        onTouchStart={hold(true)}
        onTouchEnd={() => setTimeout(hold(false), 2500)}
        style={{ gap: GAP, overflowX: 'auto', padding: '4px var(--pad) 30px' }}
      >
        {list.map((p, i) => <VideoCard key={`${p.id}-${i}`} p={p} />)}
      </div>
    </section>
  )
}
