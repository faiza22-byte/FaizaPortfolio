import { useRef } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProjectById, projects, featuredOrder } from '../data/projects.js'
import Gallery from '../components/Gallery.jsx'
import './ProjectDetail.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }
})

export default function ProjectDetail() {
  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) return <Navigate to="/404" replace />

  const order = featuredOrder
  const idx = order.indexOf(project.id)
  const prevProject = projects.find((p) => p.id === order[(idx - 1 + order.length) % order.length])
  const nextProject = projects.find((p) => p.id === order[(idx + 1) % order.length])

  return (
    <article className="pd">
      {project.cover && (
        <motion.div
          className="pd__hero"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={project.cover} alt={`${project.name} cover`} />
          <div className="pd__hero-overlay" />
        </motion.div>
      )}

      <div className="container pd__header">
        <motion.div className="pd__header-top" {...fadeUp(0.05)}>
          <span className="mono-index">{project.index}</span>
          <span className="eyebrow">{project.tags[0]}</span>
        </motion.div>
        <motion.h1 className="pd__title" {...fadeUp(0.12)}>{project.name}</motion.h1>
        <motion.p className="pd__tagline" {...fadeUp(0.18)}>{project.tagline}</motion.p>

        <motion.div className="pd__tags" {...fadeUp(0.24)}>
          {project.tags.map((t) => (
            <motion.span key={t} className="pd__tag" whileHover={{ scale: 1.05 }}>{t}</motion.span>
          ))}
        </motion.div>

        {(project.links?.github || project.links?.demo) && (
          <motion.div className="pd__links" {...fadeUp(0.3)}>
            {project.links.github && (
              <motion.a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn--ghost"
                whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                View Repository →
              </motion.a>
            )}
            {project.links.demo && (
              <motion.a href={project.links.demo} target="_blank" rel="noreferrer" className="btn btn--ghost"
                whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                Live Demo →
              </motion.a>
            )}
          </motion.div>
        )}
      </div>

      <div className="container pd__body">
        <motion.section className="pd__section" {...fadeUp(0.1)}>
          <h2>Overview</h2>
          <p>{project.overview}</p>
          <p className="pd__summary">{project.summary}</p>
        </motion.section>

        <div className="pd__grid">
          <motion.section className="pd__section" {...fadeUp(0.15)}>
            <h2>Key Features</h2>
            <ul className="pd__list">
              {project.features.map((f, i) => (
                <motion.li key={f}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >{f}</motion.li>
              ))}
            </ul>
          </motion.section>

          <motion.section className="pd__section" {...fadeUp(0.2)}>
            <h2>Tech Stack</h2>
            <div className="pd__stack">
              {Object.entries(project.stack).map(([category, items]) => (
                <div key={category} className="pd__stack-group">
                  <span className="pd__stack-label">{category}</span>
                  <div className="pd__stack-tags">
                    {items.map((it) => (
                      <motion.span key={it} className="pd__tag pd__tag--stack"
                        whileHover={{ scale: 1.05, borderColor: 'var(--accent)' }}
                      >{it}</motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {project.pipeline?.length > 0 && (
          <motion.section className="pd__section" {...fadeUp(0.25)}>
            <h2>System Pipeline</h2>
            <ol className="pd__pipeline">
              {project.pipeline.map((step, i) => (
                <motion.li key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="pd__pipeline-index">{String(i + 1).padStart(2, '0')}</span>
                  <span>{step}</span>
                </motion.li>
              ))}
            </ol>
          </motion.section>
        )}

        <motion.section className="pd__section" {...fadeUp(0.3)}>
          <h2>Build Notes</h2>
          <p>{project.story}</p>
        </motion.section>

        {project.video && (
  <motion.section className="pd__section" {...fadeUp(0.35)}>
    <h2>Project Demo</h2>

    <div className="pd__video">
      <iframe
        src={project.video.replace("watch?v=", "embed/")}
        title={`${project.name} demo`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  </motion.section>
)}


{project.images?.length > 0 && (
  <motion.section className="pd__section" {...fadeUp(0.35)}>
    <h2>Screenshots</h2>
    <Gallery images={project.images} name={project.name} />
  </motion.section>
)}
      </div>

      <nav className="pd__pager container">
        <Link to={`/project/${prevProject.id}`} className="pd__pager-link pd__pager-link--prev">
          <span className="pd__pager-label">← Previous</span>
          <span className="pd__pager-name">{prevProject.name}</span>
        </Link>
        <Link to="/" className="pd__pager-all">All Projects</Link>
        <Link to={`/project/${nextProject.id}`} className="pd__pager-link pd__pager-link--next">
          <span className="pd__pager-label">Next →</span>
          <span className="pd__pager-name">{nextProject.name}</span>
        </Link>
      </nav>
    </article>
  )
}
