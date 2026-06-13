import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Gallery.css'

export default function Gallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [direction, setDirection] = useState(1)

  const open = (i) => { setDirection(1); setActiveIndex(i) }
  const close = useCallback(() => setActiveIndex(null), [])

  const next = useCallback((e) => {
    e?.stopPropagation()
    setDirection(1)
    setActiveIndex((i) => (i + 1) % images.length)
  }, [images.length])

  const prev = useCallback((e) => {
    e?.stopPropagation()
    setDirection(-1)
    setActiveIndex((i) => (i - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeIndex, close, next, prev])

  if (!images?.length) return null

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 120 : -120, scale: 0.94 }),
    center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -120 : 120, scale: 0.94, transition: { duration: 0.25 } })
  }

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <motion.button
            key={i}
            className="gallery__item"
            onClick={() => open(i)}
            aria-label={`Open image ${i + 1}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <img src={src} alt={`${name} screenshot ${i + 1}`} loading="lazy" />
            <div className="gallery__expand">
              <span className="gallery__expand-icon">⤢</span>
              <span>View</span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="lightbox"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
          >
            {/* Close */}
            <motion.button
              className="lightbox__close"
              onClick={close}
              aria-label="Close"
              whileHover={{ scale: 1.1, rotate: 90 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >✕</motion.button>

            {/* Counter */}
            <div className="lightbox__counter">
              <span className="lightbox__counter-current">{activeIndex + 1}</span>
              <span className="lightbox__counter-sep">/</span>
              <span>{images.length}</span>
            </div>

            {/* Prev */}
            <motion.button
              className="lightbox__nav lightbox__nav--prev"
              onClick={prev}
              aria-label="Previous"
              whileHover={{ scale: 1.1, x: -3 }}
              whileTap={{ scale: 0.95 }}
            >‹</motion.button>

            {/* Image with slide animation */}
            <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={activeIndex}
                  className="lightbox__image"
                  src={images[activeIndex]}
                  alt={`${name} screenshot ${activeIndex + 1}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                />
              </AnimatePresence>
            </div>

            {/* Next */}
            <motion.button
              className="lightbox__nav lightbox__nav--next"
              onClick={next}
              aria-label="Next"
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
            >›</motion.button>

            {/* Dot indicators */}
            <div className="lightbox__dots">
              {images.map((_, i) => (
                <motion.button
                  key={i}
                  className={`lightbox__dot ${i === activeIndex ? 'is-active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); setDirection(i > activeIndex ? 1 : -1); setActiveIndex(i) }}
                  whileHover={{ scale: 1.3 }}
                  animate={{ scale: i === activeIndex ? 1.4 : 1, opacity: i === activeIndex ? 1 : 0.4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
