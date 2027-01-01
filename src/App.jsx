import { useState } from 'react'
import HeroField from './HeroField.jsx'
import { ProjectVisual, Recipe } from './visuals.jsx'
import { featured, figures, jobs, links, projects, skills } from './data.js'

const out = { target: '_blank', rel: 'noreferrer' }

function Contact() {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus('Email address copied.')
    } catch {
      setStatus('Your browser blocked copying. Select the address above instead.')
    }
  }
  return (
    <>
      <div className="actions">
        <button type="button" className="btn solid" onClick={copy}>Copy address</button>
        <a className="btn line" href={links.resume} {...out}>Resume</a>
        <a className="btn line" href={links.linkedin} {...out}>LinkedIn</a>
        <a className="btn line" href={links.github} {...out}>GitHub</a>
      </div>
      <p className="status small" role="status">{status}</p>
    </>
  )
}

function Project({ id, title, text, stack, code }) {
  return (
    <article className={`project ${id}-card`}>
      <ProjectVisual id={id} />
      <div className="text">
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="small soft">{stack}</p>
        <a href={code} {...out} aria-label={`View ${title} code on GitHub`}>View code</a>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="hero" id="top">
        <HeroField />
        <nav className="cols" aria-label="Main">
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
        <section className="figures band cols" aria-label="Highlights">
          {figures.map((f) => <p key={f.value}><b>{f.value}</b>{f.text}</p>)}
        </section>

        <section className="band cols featured" id="work" aria-label="Featured project">
          <div>
            <h2>{featured.title}</h2>
            <p className="lead">{featured.text}</p>
            <p>{featured.role}</p>
            <p className="small">{featured.stack}</p>
            <div className="actions">
              <a className="btn dark" href={featured.demo} {...out}>Watch the demo</a>
              <a className="btn ink" href={featured.code} {...out}>View code</a>
            </div>
          </div>
          <Recipe />
        </section>

        <section className="band cols grid" aria-labelledby="more">
          <h2 id="more">More projects</h2>
          {projects.map((p) => <Project key={p.id} {...p} />)}
        </section>

        <section className="band jobs" id="experience">
          <h2>Experience</h2>
          {jobs.map((j) => (
            <article className="cols" key={j.when}>
              <div>
                <p className="when">{j.when}</p>
                <h3>{j.company}</h3>
                <p>{j.role}</p>
              </div>
              <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </section>

        <section className="band cols paper" id="research">
          <h2>Hybrid Code Clone Detection Using <span className="whole">Multi-Technique</span> Analysis</h2>
          <div>
            <p className="lead">A paper on finding code that does the same job even when it is written differently, by combining textual, token-based, structural and semantic analysis.</p>
            <p>Presented at IC3 2026, the 18th International Conference on Contemporary Computing, in August 2026. IEEE Xplore publication is pending.</p>
            <p>With Asmita Yadav, Ayush Gupta and Suyash Vishnoi.</p>
          </div>
        </section>

        <section className="band cols about" id="skills">
          <div>
            <h2>Skills</h2>
            {skills.map(([k, v]) => <div className="entry" key={k}><h3>{k}</h3><p>{v}</p></div>)}
          </div>
          <div>
            <h2>Background</h2>
            <div className="entry">
              <h3>B.Tech, Computer Science and Engineering</h3>
              <p>Jaypee Institute of Information Technology, Noida. Expected June 2027.</p>
            </div>
            <div className="entry">
              <h3>Senior advisor, µCR robotics hub, 2026 to 2027</h3>
              <p>Mentoring team leads and members in design and problem-solving.</p>
            </div>
            <div className="entry">
              <h3>Technical head, µCR robotics hub, 2025 to 2026</h3>
              <p>Led a 40-member technical team within a 120-member club.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="band cols" id="contact">
        <h2>Hiring? I’d like to hear from you.</h2>
        <div>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <p>I’m looking for AI/ML, generative AI, data and software engineering roles. Based in Pune and Noida, and open to remote, hybrid, on-site and relocation.</p>
          <Contact />
        </div>
      </footer>
    </>
  )
}
