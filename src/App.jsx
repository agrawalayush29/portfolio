import { useState } from 'react'
import HeroField from './HeroField.jsx'
import { ProjectVisual, Recipe } from './visuals.jsx'
import { featured, figures, jobs, links, projects, skills } from './data.js'

const out = { target: '_blank', rel: 'noreferrer' }

function CopyEmail() {
  const [label, setLabel] = useState('Copy address')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setLabel('Copied')
    } catch {
      setLabel('Copy failed, select it above')
    }
    setTimeout(() => setLabel('Copy address'), 2500)
  }
  return <button type="button" className="btn line" onClick={copy} aria-live="polite">{label}</button>
}

function Project({ id, title, text, stack, code }) {
  return (
    <article className={`project ${id}-card`}>
      <ProjectVisual id={id} />
      <h3>{title}</h3>
      <p>{text}</p>
      <p className="stack">{stack}</p>
      <a href={code} {...out} aria-label={`${title} code on GitHub`}>View code</a>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="hero" id="top">
        <HeroField />
        <nav aria-label="Main">
          <a className="name" href="#top">Ayush Agrawal</a>
          <div>
            <a href="#work">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="intro">
          <h1>I turn messy data into working AI systems.</h1>
          <p>I’m Ayush, a final-year computer science student at JIIT, Noida. I build machine learning and generative AI systems, and the Python backends that serve them.</p>
          <div className="actions">
            <a className="btn solid" href={links.resume} {...out}>View resume</a>
            <a className="btn line" href={`mailto:${links.email}`}>Email me</a>
          </div>
          <p className="open"><b>Open to work.</b> Full-time, internship, part-time or freelance. Graduating June 2027.</p>
        </div>
      </header>

      <main>
        <section className="figures band" aria-label="Highlights">
          {figures.map((f) => <p key={f.value}><b>{f.value}</b>{f.text}</p>)}
        </section>

        <section className="band" id="work">
          <h2>Projects</h2>
          <article className="featured">
            <div>
              <h3>{featured.title}</h3>
              <p className="lead">{featured.text}</p>
              <p>{featured.role}</p>
              <p className="stack">{featured.stack}</p>
              <div className="actions">
                <a className="btn dark" href={featured.demo} {...out}>Watch the demo</a>
                <a className="btn ink" href={featured.code} {...out}>View code</a>
              </div>
            </div>
            <Recipe />
          </article>
          <div className="grid">{projects.map((p) => <Project key={p.id} {...p} />)}</div>
        </section>

        <section className="band jobs" id="experience">
          <h2>Experience</h2>
          {jobs.map((j) => (
            <article key={j.when}>
              <p className="when">{j.when}</p>
              <div><h3>{j.company}</h3><p>{j.role}</p></div>
              <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </section>

        <section className="band paper" id="research">
          <h2>Hybrid Code Clone Detection Using Multi-Technique Analysis</h2>
          <div>
            <p className="lead">A paper on finding code that does the same job even when it is written differently, by combining textual, token-based, structural and semantic analysis.</p>
            <p>Presented at IC3 2026, the 18th International Conference on Contemporary Computing, in August 2026. IEEE Xplore publication is pending.</p>
            <p>With Asmita Yadav, Ayush Gupta and Suyash Vishnoi.</p>
          </div>
        </section>

        <section className="band about" id="skills">
          <div>
            <h2>Skills</h2>
            <dl>{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div>
            <h2>Education and leadership</h2>
            <h3>B.Tech, Computer Science and Engineering</h3>
            <p>Jaypee Institute of Information Technology, Noida. Expected June 2027.</p>
            <h3>µCR, The Robotics Hub</h3>
            <p>Senior advisor in 2026–27, mentoring team leads and members. As technical head in 2025–26, I led a 40-member technical team within a 120-member club.</p>
          </div>
        </section>
      </main>

      <footer className="band" id="contact">
        <h2>Hiring? I’d like to hear from you.</h2>
        <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
        <p>I’m looking for AI/ML, generative AI, data and software engineering roles. Based in Pune and Noida, and open to remote, hybrid, on-site and relocation.</p>
        <div className="actions">
          <CopyEmail />
          <a className="btn line" href={links.resume} {...out}>Resume</a>
          <a className="btn line" href={links.linkedin} {...out}>LinkedIn</a>
          <a className="btn line" href={links.github} {...out}>GitHub</a>
        </div>
      </footer>
    </>
  )
}
