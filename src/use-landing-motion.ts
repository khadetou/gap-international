import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useLandingMotion(
  mainRef: RefObject<HTMLElement | null>,
  progressRef: RefObject<HTMLSpanElement | null>,
) {
  useEffect(() => {
    const main = mainRef.current
    const progress = progressRef.current
    if (!main || !progress) return

    let mounted = true
    let revert: (() => void) | undefined

    async function enhance() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (!mounted || !main || !progress) return

      gsap.registerPlugin(ScrollTrigger)
      const motion = gsap.matchMedia()
      let playHero = window.scrollY < 8 && (!location.hash || location.hash === '#top')
      revert = () => motion.revert()

      motion.add('(prefers-reduced-motion: no-preference)', () => {
        if (playHero) {
          playHero = false
          const heroCopy = main.querySelectorAll('.hero-copy h1 span, .hero-copy > p, .hero-action')
          const heroPhoto = main.querySelector('.hero-photo')

          gsap.timeline({ defaults: { ease: 'power2.out' } })
            .fromTo(heroCopy, { y: 15, opacity: 0.72 }, {
              y: 0, opacity: 1, duration: 0.66, stagger: 0.07, clearProps: 'transform,opacity',
            })
            .fromTo(heroPhoto, { opacity: 0.7 }, {
              opacity: 1, duration: 0.85, clearProps: 'opacity',
            }, 0.05)
        }

        for (const element of main.querySelectorAll('[data-scroll-reveal]')) {
          gsap.fromTo(element, { y: 16, opacity: 0.78 }, {
            y: 0,
            opacity: 1,
            duration: 0.58,
            ease: 'power2.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: element, start: 'top 96%', once: true },
          })
        }

        gsap.to(progress, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: true },
        })

        const layout = new ResizeObserver(() => ScrollTrigger.refresh(true))
        layout.observe(main)
        if (progress.parentElement) layout.observe(progress.parentElement)
        return () => layout.disconnect()
      })
    }

    // The prerendered page stays usable if the optional motion chunk does not load.
    void enhance().catch(() => revert?.())

    return () => {
      mounted = false
      revert?.()
    }
  }, [mainRef, progressRef])
}
