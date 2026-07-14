import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'

import {
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone
} from 'react-icons/fi'

import { SiLeetcode } from 'react-icons/si'

import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  {
    href: 'mailto:gull.faiza22@gmail.com',
    icon: FiMail
  },
  {
    href: 'https://github.com/faiza22-byte',
    icon: FiGithub
  },
  {
    href: 'https://linkedin.com/in/faiza-gull-9b1016275',
    icon: FiLinkedin
  },
  {
    href: 'tel:+923091068200',
    icon: FiPhone
  },
  {
    href: 'https://leetcode.com/u/faizagull/',
    icon: SiLeetcode
  }
]

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer__icon-item', {
        opacity: 0,
        y: 25,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%'
        }
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  const handleMove = (e, el) => {
    const rect = el.getBoundingClientRect()

    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    el.style.transform = `
      translate(${x * 0.25}px, ${y * 0.25}px)
      scale(1.12)
    `
  }

  const handleLeave = (el) => {
    el.style.transform = `translate(0px,0px) scale(1)`
  }

  return (
    <footer ref={ref} className="footer">

      <div className="footer__container">

        {/* LEFT */}
        <motion.div
          className="footer__left"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
        >
          <h2 className="footer__title">
            Let’s build something exceptional.
          </h2>

          <p className="footer__subtitle">
            Full-stack systems. AI tools. Real engineering.
          </p>
        </motion.div>

        {/* RIGHT ICONS */}
        <div className="footer__dock">
          {LINKS.map((item, i) => {
            const Icon = item.icon

            return (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="footer__icon-item"
                onMouseMove={(e) => handleMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleLeave(e.currentTarget)}
              >
                <Icon />
              </a>
            )
          })}

          {/* DOWNLOAD BUTTON */}
          <a
  href="/Faiza_gull_resume_se.pdf"
  download
  className="footer__download-btn"
>
  <FiDownload className="footer__download-icon" />
  <span className="footer__download-text">Download Resume</span>
  <span className="footer__shine" />
</a>
        </div>

      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Faiza Gull</span>
        <span>React · GSAP · Framer Motion</span>
      </div>

    </footer>
  )
}