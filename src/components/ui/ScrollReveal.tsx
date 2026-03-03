import { useRef, useEffect } from 'react'
import { gsap } from '../../lib/gsap-config'
import { ScrollTrigger } from '../../lib/gsap-config'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  delay?: number
  duration?: number
  distance?: number
}

export default function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 40,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const fromVars: gsap.TweenVars = { opacity: 0, duration, delay, ease: 'power3.out' }

    if (direction === 'up') fromVars.y = distance
    else if (direction === 'down') fromVars.y = -distance
    else if (direction === 'left') fromVars.x = distance
    else if (direction === 'right') fromVars.x = -distance

    gsap.from(el, {
      ...fromVars,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [direction, delay, duration, distance])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
