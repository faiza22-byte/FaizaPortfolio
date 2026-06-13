import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import About from '../components/About.jsx'
import Experience from '../components/Experience.jsx'
import Education from '../components/Education.jsx'
import Skills from '../components/Skills.jsx'

const Divider = () => <div className="section-divider" />

export default function Home() {
  return (
    <>
      <section id="work">
        <Hero />
      </section>

      <div className="section-divider" />

      <section id="projects">
        <Projects />
      </section>

      <div className="section-divider" />

      <section id="about">
        <About />
      </section>

      <div className="section-divider" />

      <section id="skills">
        <Skills />
      </section>

      <div className="section-divider" />

      <section id="experience">
        <Experience />
      </section>

      <div className="section-divider" />

      <section id="education">
        <Education />
      </section>
    </>
  );
}
