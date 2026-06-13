import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import './Education.css'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [cgpa, setCgpa] = useState(0)

  useEffect(() => {
    if (!inView) return

    gsap.fromTo(
      '.edu__card',
      { opacity: 0, y: 60, scale: 0.97, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power3.out'
      }
    )

    /* CGPA counter */
    let obj = { val: 0 }

    gsap.to(obj, {
      val: 3.7,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => setCgpa(obj.val.toFixed(2))
    })
  }, [inView])

  return (
    <section ref={ref} className="edu">

      {/* HEADER */}
      <motion.div
        className="edu__header"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
      >
        <span className="edu__eyebrow">Education</span>
        <h2 className="edu__title">
          Academic foundation & engineering mindset
        </h2>
      </motion.div>

      {/* CARD */}
      <div className="edu__card">

        <div className="edu__glow" />

        <div className="edu__card-inner">

          <div className="edu__left">
            <div className="edu__badge">🎓</div>
          </div>

          <div className="edu__right">

            <div className="edu__degree">
              Bachelor of Science – Computer Science
            </div>

            <div className="edu__institution">
              University of the Punjab (PUCIT), Lahore
            </div>

            <div className="edu__meta">
              <span className="edu__pill">2022 – 2026</span>
              <span className="edu__dot" />
              <span className="edu__label">CGPA</span>

              <span className="edu__cgpa">
                {cgpa}
              </span>
            </div>

            {/* PROGRESS */}
            <div className="edu__progress">
              <div className="edu__track">
                <motion.div
                  className="edu__fill"
                  initial={{ width: 0 }}
                  animate={inView ? { width: '92%' } : {}}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                />
              </div>
              <span className="edu__percent">92%</span>
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}