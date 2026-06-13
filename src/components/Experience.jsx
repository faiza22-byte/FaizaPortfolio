import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

const EXPERIENCE = [
  {
    role: 'Full Stack AI Developer Intern',
    company: 'Developers Hub Corporation',
    period: '2024 – 2025',
    bullets: [
      'Built full-stack AI-driven applications with production-level architecture.',
      'Collaborated in real-world client systems with cross-functional teams.',
      'Followed engineering best practices and scalable development workflows.'
    ]
  },
  {
    role: 'Teaching Assistant – Web Technologies',
    company: 'University of the Punjab',
    period: '2024 – 2025',
    bullets: [
      'Supported modern web development curriculum including React and JS.',
      'Conducted labs and guided students in practical implementation.'
    ]
  },
  {
    role: 'Teaching Assistant – ICT',
    company: 'University of the Punjab',
    period: 'Sep 2024 – Jan 2025',
    bullets: [
      'Assisted ICT fundamentals including digital systems and tools.',
      'Managed labs, grading, and academic coordination support.'
    ]
  }
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* =========================
         GLOBAL SCENE DEPTH
      ========================= */
      gsap.utils.toArray('.exp__card').forEach((card) => {

        gsap.fromTo(card,
          {
            opacity: 0,
            y: 90,
            scale: 0.95,
            filter: 'blur(6px)'
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        )

        /* subtle floating depth */
        gsap.to(card, {
          y: -25,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        })

      })

      /* =========================
         TIMELINE LINE DRAW
      ========================= */
      gsap.fromTo(
        '.exp__timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true
          }
        }
      )

    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="exp">

      {/* HEADER */}
      <div className="exp__header">
        <span className="exp__eyebrow">Experience</span>

        <h2 className="exp__title">
          Work, impact, and execution at scale.
        </h2>
      </div>

      {/* TIMELINE */}
      <div className="exp__timeline">
        <div className="exp__timeline-line" />

        {EXPERIENCE.map((job, i) => (
          <div key={i} className="exp__card">

            <div className="exp__dot" />

            <div className="exp__content">

              <div className="exp__top">
                <div>
                  <h3 className="exp__role">{job.role}</h3>
                  <div className="exp__company">{job.company}</div>
                </div>
                <div className="exp__period">{job.period}</div>
              </div>

              <ul className="exp__bullets">
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>

            </div>

          </div>
        ))}
      </div>

    </section>
  )
}