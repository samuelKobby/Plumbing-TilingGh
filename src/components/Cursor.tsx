import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)

  useEffect(() => {
    const el = ref.current!
    let x = -100,
      y = -100
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      el.style.transform = `translate(${x}px, ${y}px)`
      const t = e.target as HTMLElement | null
      setHover(!!t?.closest('a,button,[data-hover],input,select'))
    }
    const d = () => setDown(true)
    const u = () => setDown(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', d)
    window.addEventListener('pointerup', u)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', d)
      window.removeEventListener('pointerup', u)
    }
  }, [])

  return <div ref={ref} className={`cursor ${hover ? 'hover' : ''} ${down ? 'down' : ''}`} />
}
