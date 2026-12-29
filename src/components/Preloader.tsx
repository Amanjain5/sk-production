import React, { useEffect, useRef, useState } from 'react'

// Rolling-digit counter preloader: 0 → 90 (1.6s), → 100 (0.4s), hold 1s, fade 0.5s.
// Drives transforms directly on DOM refs via rAF to avoid per-frame React re-renders.
function Preloader({ onReveal }: { onReveal: () => void }) {
  const [fading, setFading] = useState(false)
  const [gone, setGone] = useState(false)
  const revealed = useRef(false)
  const barRef = useRef<HTMLDivElement>(null)
  const hundredsMaskRef = useRef<HTMLSpanElement>(null)
  const hundredsRollerRef = useRef<HTMLSpanElement>(null)
  const tensRollerRef = useRef<HTMLSpanElement>(null)
  const unitsRollerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
    let raf = 0
    const start = performance.now()
    const timers: number[] = []
    let finished = false
    let prevHundreds = false

    const applyValue = (v: number) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleY(${v / 100})`
      }
      const hundreds = v >= 99.999
      if (hundreds !== prevHundreds) {
        prevHundreds = hundreds
        if (hundredsMaskRef.current) hundredsMaskRef.current.style.width = hundreds ? '0.6em' : '0'
        if (hundredsRollerRef.current) hundredsRollerRef.current.style.transform = `translateY(${hundreds ? 0 : 1.2}em)`
      }
      const tens = Math.min(Math.floor(v / 10), 10)
      const units = hundreds ? 10 : Math.floor(v % 10)
      if (tensRollerRef.current) tensRollerRef.current.style.transform = `translateY(${-tens * 1.1}em)`
      if (unitsRollerRef.current) unitsRollerRef.current.style.transform = `translateY(${-units * 1.1}em)`
    }

    const run = () => {
      if (finished) return
      const t = performance.now() - start
      const v = t < 1300
        ? 90 * easeInOut(t / 1300)
        : 90 + 10 * easeInOut(Math.min(1, (t - 1300) / 300))
      applyValue(v)
      if (t >= 1600) {
        finished = true
        const heroVideo = document.querySelector<HTMLVideoElement>('.hero-travel video')
        const reveal = () => {
          document.documentElement.classList.remove('is-loading')
          setFading(true)
          if (!revealed.current) { revealed.current = true; onReveal() }
          timers.push(window.setTimeout(() => setGone(true), 450))
        }
        const isVideoReady = !heroVideo || heroVideo.readyState >= 3
        if (isVideoReady) {
          heroVideo?.play().catch(() => {})
          timers.push(window.setTimeout(reveal, 200))
        } else {
          let done = false
          const finishWait = () => {
            if (done) return
            done = true
            heroVideo.removeEventListener('canplay', finishWait)
            heroVideo.removeEventListener('playing', finishWait)
            heroVideo.removeEventListener('error', finishWait)
            heroVideo.play().catch(() => {})
            reveal()
          }
          heroVideo.addEventListener('canplay', finishWait, { once: true })
          heroVideo.addEventListener('playing', finishWait, { once: true })
          heroVideo.addEventListener('error', finishWait, { once: true })
          // Safety cap so slow/offline visitors never stall on the preloader.
          timers.push(window.setTimeout(finishWait, 3500))
        }
        return
      }
      raf = requestAnimationFrame(run)
    }
    raf = requestAnimationFrame(run)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      document.documentElement.classList.remove('is-loading')
    }
  }, [onReveal])

  if (gone) return null

  const roller = (rollerRef: React.RefObject<HTMLSpanElement | null>) => (
    <span className="preloader_mask">
      <span ref={rollerRef} className="preloader_roller" style={{ transform: 'translateY(0em)', transition: 'transform 0.25s cubic-bezier(0.215,0.61,0.355,1)' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <span key={i}>{d}</span>)}
      </span>
    </span>
  )

  return (
    <div className="preloader" style={{ opacity: fading ? 0 : 1 }}>
      <div ref={barRef} className="preloader_bar" style={{ transform: 'scaleY(0)' }} />
      <div className="preloader_numbers">
        <span ref={hundredsMaskRef} className="preloader_mask" style={{ width: 0, transition: 'width 0.4s ease' }}>
          <span ref={hundredsRollerRef} className="preloader_roller" style={{ transform: 'translateY(1.2em)', transition: 'transform 0.4s cubic-bezier(0.45,0,0.55,1)' }}>
            <span>1</span>
          </span>
        </span>
        {roller(tensRollerRef)}
        {roller(unitsRollerRef)}
        <span className="preloader_pct">%</span>
      </div>
    </div>
  )
}

export default Preloader
