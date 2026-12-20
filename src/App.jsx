import { useEffect, useState } from 'react'
import { profile, about, skills, projects, experience, contact } from './data.js'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle colour theme">
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-text">
        <p className="eyebrow">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p className="tagline">{profile.tagline}</p>
        <div className="hero-buttons">
          <a className="btn primary" href="#projects">See my work</a>
          <a className="btn" href="#contact">Get in touch</a>
          {profile.cv && (
            <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">Download CV</a>
          )}
        </div>
      </div>
      <div className="avatar">
        {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>{initials(profile.name)}</span>}
      </div>
    </section>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section container">
      <h3 className="section-title">{title}</h3>
      {children}
    </section>
  )
}

export default function App() {
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />

        <Section id="about" title="About me">
          <div className="about">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {profile.location && <p className="muted">📍 {profile.location}</p>}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {skills.map((g) => (
              <div className="card" key={g.group}>
                <h4>{g.group}</h4>
                <ul className="tags">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="projects">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                <ul className="tags small">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {(p.live || p.code) && (
                  <div className="project-links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code ↗</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.company}>
                <div className="timeline-head">
                  <strong>{e.role}</strong> · {e.company}
                  <span className="muted period">{e.period}</span>
                </div>
                <p>{e.summary}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact card">
            <p>Have a project in mind or just want to say hello? My inbox is open.</p>
            <div className="hero-buttons">
              {contact.email && <a className="btn primary" href={`mailto:${contact.email}`}>Email me</a>}
              {contact.github && <a className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>}
              {contact.linkedin && <a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}. Built with React.
      </footer>
    </>
  )
}
