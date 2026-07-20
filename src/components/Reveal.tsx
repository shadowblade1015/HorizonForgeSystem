import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/**
 * One-shot scroll reveal: block rises 22px over 700ms the first time it
 * scrolls into view. Respects prefers-reduced-motion (shows immediately).
 */
export default function Reveal({
  children,
  className,
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(22px)',
        transition: 'opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1)',
      }}
    >
      {children}
    </div>
  )
}
