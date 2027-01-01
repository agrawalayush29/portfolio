import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';

/* ========================================
   DATA
======================================== */
const PROJECTS = [
  {
    title: 'AutoCleanML',
    subtitle: 'Intelligent Data Pipeline',
    desc: 'Eliminates manual data wrangling utilizing LLM-assisted reasoning and RLHF feedback to handle anomalies dynamically.',
    tags: ['FastAPI', 'LLM', 'RLHF'],
    link: 'https://github.com/agrawalayush29/AutoCleanML'
  },
  {
    title: 'Clone Detect',
    subtitle: 'Semantic Code Analyzer',
    desc: 'Robust analyzer using CodeBERT embeddings bridging logical and semantic code clones that bypass traditional AST methods.',
    tags: ['Transformers', 'CodeBERT', 'Flask'],
    link: 'https://github.com/agrawalayush29/Code-Clone-Detection'
  },
  {
    title: 'AI Scheduler',
    subtitle: 'OS Resource Optimization',
    desc: 'Random forest that learns CPU scheduling from shortest remaining time first, with an average wait within 5% of it on unseen simulated workloads.',
    tags: ['Imitation Learning', 'Python'],
    link: 'https://github.com/agrawalayush29/AI-CPU-SCHEDULER'
  },
  {
    title: "Parkinson's App",
    subtitle: 'Biomedical ML Web Platform',
    desc: 'High-accuracy SVM prediction interface utilizing biomedical voice recording datasets for early-warning diagnostic mechanisms.',
    tags: ['SVM', 'Flask', 'Sklearn'],
    link: 'https://github.com/agrawalayush29/Parkinsons-Disease-Prediction-Using-ML'
  }
];

const EXPERIENCES = [
  {
    role: 'SDE & Data Science Intern',
    company: 'TEKSOFT LABS',
    detail: 'Engineered robust ML pipelines processing 100K+ records, decreasing model training latencies by 20% while sustaining a 92% production-environment accuracy rate.'
  },
  {
    role: 'Technical Head',
    company: 'μCR ROBOTICS HUB',
    detail: 'Directed a 40-member engineering division. Orchestrated multi-disciplinary technical events for 150+ participants.'
  }
];

const SKILLS = [
  'Python', 'Machine Learning', 'Transformers', 'FastAPI',
  'CodeBERT', 'RLHF', 'Scikit-Learn', 'Polars', 'C++', 'JavaScript'
];

/* ========================================
   COMPONENTS
======================================== */

// Custom Trailing Cursor
function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'a' || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        style={s.cursorDot}
        animate={{ x: mousePos.x - 4, y: mousePos.y - 4, scale: isHovering ? 0 : 1 }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
      <motion.div
        style={s.cursorRing}
        animate={{
          x: mousePos.x - 20,
          y: mousePos.y - 20,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? 'rgba(255,255,255,0.1)' : 'transparent',
          borderColor: isHovering ? 'transparent' : 'rgba(255,255,255,0.4)',
          mixBlendMode: isHovering ? 'difference' : 'normal'
        }}
        transition={{ type: 'spring', mass: 0.1, stiffness: 100, damping: 10 }}
      />
    </>
  );
}

// Ambient Background
function AmbientBackground() {
  return (
    <div style={s.bgContainer}>
      <motion.div
        style={s.orb1}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.8, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={s.orb2}
        animate={{
          x: [0, -150, 50, 0],
          y: [0, 150, -50, 0],
          scale: [1, 0.9, 1.1, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div style={s.noiseOverlay} />
    </div>
  );
}

// Staggered Text Reveal
function StaggerText({ text, elementType: Element = 'div', style }) {
  const words = text.split(' ');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'center center'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Element ref={ref} style={{ ...style, display: 'inline-flex', flexWrap: 'wrap', gap: '0.2em' }}>
      {words.map((word, i) => (
        <motion.span key={i} style={{ y, opacity, display: 'inline-block' }} transition={{ delay: i * 0.05 }}>
          {word}
        </motion.span>
      ))}
    </Element>
  );
}

// Magnetic Nav Link
function NavLink({ href, children }) {
  return (
    <motion.a
      href={href}
      style={s.navLink}
      whileHover={{ y: -2 }}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <motion.section style={{ ...s.hero, y: yOffset, opacity }}>
      <div style={s.heroContent}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={s.heroSub}
        >
          AYUSH AGRAWAL
        </motion.p>

        <div style={s.heroTitleWrapper}>
          <motion.h1 style={s.heroTitle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.4 }}>
            Software <span style={s.italic}>&</span>
          </motion.h1>
          <motion.h1 style={s.heroTitle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}>
            <span style={s.italic}>Intelligence</span>
          </motion.h1>
          <motion.h1 style={s.heroTitle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}>
            Architect.
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
          style={s.heroDesc}
        >
          Building intelligent systems at the intersection of production software and machine learning.
        </motion.div>
      </div>
    </motion.section>
  );
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Create beautiful overlapping parallax
  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div ref={ref} style={{ ...s.projCard, y, scale, opacity }}>
      <div style={s.projIndex}>0{index + 1}</div>
      <div style={s.projBody}>
        <h3 style={s.projTitle}>{project.title}</h3>
        <p style={s.projSubtitle}>{project.subtitle}</p>
        <p style={s.projDesc}>{project.desc}</p>
        <div style={s.projTags}>
          {project.tags.map(t => <span key={t} style={s.projTag}>{t}</span>)}
        </div>
      </div>
      <a href={project.link} target="_blank" rel="noopener noreferrer" style={s.projLinkWrapper}>
        <div style={s.projLinkCircle}>↗</div>
      </a>
    </motion.div>
  );
}

function Projects() {
  return (
    <section id="work" style={s.section}>
      <StaggerText text="Selected Works" elementType="h2" style={s.sectionTitle} />
      <div style={s.projContainer}>
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const lineHeight = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), { mass: 0.1, stiffness: 50, damping: 20 });

  return (
    <section id="about" style={s.section} ref={ref}>
      <div style={s.expGrid}>
        <div style={s.expLeft}>
          <StaggerText text="Experience & Leadership" elementType="h2" style={{ ...s.sectionTitle, marginBottom: '24px' }} />
          <p style={s.expIntro}>
            I don't just build models — I build systems. From designing LLM pipelines to leading large engineering teams, I focus on executing ideas into reality.
          </p>
        </div>

        <div style={s.expRight}>
          <div style={s.timelineTrack}>
            <motion.div style={{ ...s.timelineFill, height: lineHeight }} />
          </div>

          <div style={s.expList}>
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i} style={s.expItem}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div style={s.expDot} />
                <h3 style={s.expRole}>{exp.role}</h3>
                <div style={s.expCompany}>{exp.company}</div>
                <p style={s.expDetail}>{exp.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsMarquee() {
  return (
    <section style={s.marqueeSection}>
      <div style={s.marqueeTrack}>
        <motion.div
          style={s.marqueeContent}
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
        >
          {SKILLS.map((skill, i) => (
            <span key={`a-${i}`} style={s.marqueeItem}>
              {skill} <span style={s.marqueeDot}>✦</span>
            </span>
          ))}
          {SKILLS.map((skill, i) => (
            <span key={`b-${i}`} style={s.marqueeItem}>
              {skill} <span style={s.marqueeDot}>✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" style={s.footer}>
      <div style={s.footerInner}>
        <StaggerText text="Let's build something beautiful together." elementType="h2" style={s.footerTitle} />

        <div style={s.footerLinks}>
          <a href="mailto:ayush.2601agrawal@gmail.com" style={s.bigLink}>Get in touch ↗</a>
          <div style={s.socials}>
            <a href="https://github.com/agrawalayush29" style={s.socialLink} target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/ayush-agrawal-1825582a0/" style={s.socialLink} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://drive.google.com/file/d/12QyAXM22KpxjnDWpCK9Hvpi5Caq802hE/view?usp=sharing" style={s.socialLink} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <AmbientBackground />

      <div style={s.wrapper}>
        <nav style={s.nav}>
          <div style={s.logo}>AA.</div>
          <div style={s.navGroup}>
            <NavLink href="#work">Work</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </div>
        </nav>

        <Hero />
        <Projects />
        <SkillsMarquee />
        <Experience />
        <Footer />
      </div>
    </>
  );
}

/* ========================================
   STYLES (AWWWARDS STUDIO AESTHETIC)
======================================== */
const s = {
  /* Globals & Layout */
  cursorDot: {
    position: 'fixed', top: 0, left: 0, width: '8px', height: '8px', background: '#F2F2F2',
    borderRadius: '50%', pointerEvents: 'none', zIndex: 9999,
  },
  cursorRing: {
    position: 'fixed', top: 0, left: 0, width: '40px', height: '40px',
    border: '1px solid rgba(255,255,255,0.4)', borderRadius: '50%', pointerEvents: 'none', zIndex: 9998,
  },
  bgContainer: {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
    zIndex: -1, overflow: 'hidden', background: '#050505',
  },
  orb1: {
    position: 'absolute', top: '-10%', left: '-20%', width: '70vw', height: '70vw',
    background: 'radial-gradient(circle, rgba(62, 53, 166, 0.4) 0%, rgba(5,5,5,0) 70%)',
    borderRadius: '50%', filter: 'blur(80px)',
  },
  orb2: {
    position: 'absolute', bottom: '-20%', right: '-10%', width: '60vw', height: '60vw',
    background: 'radial-gradient(circle, rgba(230, 57, 70, 0.25) 0%, rgba(5,5,5,0) 70%)',
    borderRadius: '50%', filter: 'blur(100px)',
  },
  noiseOverlay: {
    position: 'absolute', inset: 0,
    background: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
    opacity: 0.05, mixBlendMode: 'overlay',
  },
  wrapper: {
    width: '100%', maxWidth: '1440px', margin: '0 auto',
    position: 'relative', zIndex: 1, padding: '0 5vw',
  },

  /* Nav */
  nav: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '40px 0',
  },
  logo: {
    fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', fontWeight: 600, letterSpacing: '1px',
  },
  navGroup: {
    display: 'flex', gap: '40px',
  },
  navLink: {
    color: '#F2F2F2', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500,
    textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8,
  },

  /* Hero */
  hero: {
    height: '85vh', display: 'flex', alignItems: 'center',
  },
  heroContent: {
    maxWidth: '1000px',
  },
  heroSub: {
    fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '4px',
    opacity: 0.6, marginBottom: '24px', fontWeight: 600,
  },
  heroTitleWrapper: {
    display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '40px',
  },
  heroTitle: {
    fontSize: 'clamp(3.5rem, 8vw, 7.5rem)', lineHeight: 1, fontWeight: 500, margin: 0,
    letterSpacing: '-0.02em',
  },
  italic: {
    fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontWeight: 400,
    color: '#E63946',
  },
  heroDesc: {
    fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', lineHeight: 1.5, opacity: 0.8,
    maxWidth: '600px', fontWeight: 300,
  },

  /* Sections */
  section: {
    padding: '15vh 0',
  },
  sectionTitle: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 500, letterSpacing: '-0.02em',
    marginBottom: '8vh',
  },

  /* Projects */
  projContainer: {
    display: 'flex', flexDirection: 'column', gap: '8vh',
  },
  projCard: {
    display: 'flex', alignItems: 'flex-start', gap: '4vw',
    padding: '60px 5vw', borderRadius: '24px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.05)',
    backdropFilter: 'blur(20px)',
    cursor: 'pointer',
  },
  projIndex: {
    fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: '2rem',
    opacity: 0.4, minWidth: '40px', marginTop: '4px',
  },
  projBody: {
    flex: 1, display: 'flex', flexDirection: 'column', gap: '16px',
  },
  projTitle: {
    fontSize: '2.5rem', fontWeight: 500, margin: 0,
  },
  projSubtitle: {
    fontSize: '1.1rem', color: '#E63946', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600,
  },
  projDesc: {
    fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.7, maxWidth: '600px',
    marginTop: '8px', marginBottom: '16px',
  },
  projTags: {
    display: 'flex', flexWrap: 'wrap', gap: '12px',
  },
  projTag: {
    padding: '8px 16px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)',
    fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8,
  },
  projLinkWrapper: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
  },
  projLinkCircle: {
    width: '60px', height: '60px', borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.5rem', color: '#fff', transition: 'all 0.3s ease',
  },

  /* Skills Marquee */
  marqueeSection: {
    padding: '5vh 0 15vh 0', overflow: 'hidden',
  },
  marqueeTrack: {
    width: '100vw', marginLeft: 'calc(-50vw + 50%)',
    borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)',
    padding: '30px 0',
  },
  marqueeContent: {
    display: 'flex', whiteSpace: 'nowrap', width: 'fit-content',
  },
  marqueeItem: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontFamily: '"Playfair Display", serif', fontStyle: 'italic',
    padding: '0 40px', opacity: 0.6,
  },
  marqueeDot: {
    fontSize: '2rem', color: '#E63946', margin: '0 20px',
  },

  /* Experience */
  expGrid: {
    display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', gap: '8vw',
  },
  expIntro: {
    fontSize: '1.25rem', lineHeight: 1.6, opacity: 0.7, maxWidth: '400px',
  },
  /* Timeline */
  expRight: {
    position: 'relative', display: 'flex', gap: '40px',
  },
  timelineTrack: {
    width: '2px', background: 'rgba(255,255,255,0.1)',
  },
  timelineFill: {
    width: '100%', background: '#E63946', transformOrigin: 'top',
  },
  expList: {
    display: 'flex', flexDirection: 'column', gap: '80px', paddingBottom: '40px',
  },
  expItem: {
    position: 'relative',
  },
  expDot: {
    position: 'absolute', left: '-45px', top: '10px', width: '12px', height: '12px',
    borderRadius: '50%', background: '#050505', border: '2px solid #E63946',
  },
  expRole: {
    fontSize: '1.8rem', fontWeight: 500, marginBottom: '8px',
  },
  expCompany: {
    fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: '1.2rem',
    color: '#E63946', marginBottom: '16px',
  },
  expDetail: {
    fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.7,
  },

  /* Footer */
  footer: {
    padding: '10vh 0', borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  footerInner: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '60px',
  },
  footerTitle: {
    fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: 'clamp(2.5rem, 6vw, 5rem)',
    fontWeight: 400, margin: 0,
  },
  footerLinks: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px',
  },
  bigLink: {
    fontSize: '1.5rem', color: '#E63946', textDecoration: 'none', fontWeight: 500,
    borderBottom: '2px solid rgba(230,57,70,0.3)', paddingBottom: '8px',
  },
  socials: {
    display: 'flex', gap: '32px',
  },
  socialLink: {
    color: '#F2F2F2', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '2px',
    fontSize: '0.9rem', opacity: 0.6,
  }
};

/* --- Responsive & Interactive CSS --- */
const overrides = `
  @media (max-width: 900px) {
    div[style*="expGrid"] { grid-template-columns: 1fr !important; gap: 60px !important; }
    div[style*="projCard"] { flex-direction: column !important; padding: 40px 20px !important; }
    div[style*="navGroup"] { display: none !important; }
  }

  a:hover div[style*="projLinkCircle"] {
    background: #fff; color: #050505 !important;
  }
  a:hover { opacity: 1 !important; }
`;

if (typeof document !== 'undefined') {
  let existing = document.getElementById('awwwards-overrides');
  if (!existing) {
    const styleObj = document.createElement('style');
    styleObj.id = 'awwwards-overrides';
    styleObj.textContent = overrides;
    document.head.appendChild(styleObj);
  }
}
