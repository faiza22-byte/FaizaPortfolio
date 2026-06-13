import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

const STACK = [
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'PyTorch', icon: 'devicon-pytorch-original colored' },
  { name: 'React', icon: 'devicon-react-original colored' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  { name: 'FastAPI', icon: 'devicon-fastapi-plain colored' },
  { name: 'Flask', icon: 'devicon-flask-original' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { name: 'Three.js', icon: 'devicon-threejs-original' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original colored' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const pill = {
  hidden: { opacity: 0, y: 12, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container about__inner">
        <motion.div
          className="about__copy"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">About</span>
          <h2>
            I like building the layer between raw models and real products &mdash;
            the retrieval pipelines, the inference servers, the dashboards
            that make AI feel <em>dependable</em>.
          </h2>
          <p>
            My work spans computer vision (custom YOLO models for SizeWise's foot
            measurement and try-on system), retrieval-augmented generation
            (CovenantWatch's five-stage hybrid RAG pipeline), generative AI
            (Stable Diffusion + CLIP, and a hand-built Transformer for
            English&ndash;French translation), and full-stack platforms across
            the MERN and Flask ecosystems.
          </p>
          <p>
            Each project below links to a dedicated case study with the full
            architecture, screenshots, and the problems I ran into along the way.
          </p>
        </motion.div>

        <motion.div
          className="about__stack"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="about__stack-label">Toolbox</span>
          <motion.div
            className="about__stack-grid"
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            {STACK.map((s) => (
  <motion.span
    key={s.name}
    className="about__stack-item"
    variants={pill}
    whileHover={{
      scale: 1.1,
      y: -3,
      boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
    }}
  >
    <i className={s.icon}></i>
  </motion.span>
))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
