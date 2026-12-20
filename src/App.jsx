import { useEffect, useState } from 'react'
import { profile, about, experience, cv, projects, courses, technology } from './data.js'

const SECTIONS = [
  { id: 'about', label: 'About me', show: about.length > 0 },
  { id: 'experience', label: 'Experience', show: experience.length > 0 },
  { id: 'projects', label: 'Projects', show: projects.length > 0 },
  { id: 'courses', label: 'Courses', show: courses.length > 0 },
  { id: 'technology', label: 'Technology', show: technology.length > 0 },
].filter((s) => s.show)

// ── Icons ─────────────────────────────────────────────
const Arrow = () => (
  <svg className="arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
      clipRule="evenodd"
    />
  </svg>
)

const icons = {
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  github: (
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3Z" />
  ),
  email: (
    <path d="M1.5 4.5h21A1.5 1.5 0 0 1 24 6v12a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 18V6a1.5 1.5 0 0 1 1.5-1.5Zm.9 2.2v.2l9.6 6.4 9.6-6.4v-.2H2.4Zm19.2 2.6-9.6 6.4-9.6-6.4v8h19.2v-8Z" />
  ),
}

function Social() {
  const links = [
    { key: 'linkedin', href: profile.linkedin, label: 'LinkedIn' },
    { key: 'github', href: profile.github, label: 'GitHub' },
    { key: 'email', href: profile.email && `mailto:${profile.email}`, label: 'Email' },
  ].filter((l) => l.href)
  return (
    <ul className="social">
      {links.map((l) => (
        <li key={l.key}>
          <a href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {icons[l.key]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

// ── Helpers ───────────────────────────────────────────
function Tagline() {
  const { tagline, highlight } = profile
  const i = highlight ? tagline.indexOf(highlight) : -1
  if (i < 0) return <p className="tagline">{tagline}</p>
  return (
    <p className="tagline">
      {tagline.slice(0, i)}
      <span className="underline">{highlight}</span>
      {tagline.slice(i + highlight.length)}
    </p>
  )
}

function MaybeLink({ href, children }) {
  if (!href) return <span>{children}</span>
  return (
    <a className="title-link" href={href} target="_blank" rel="noreferrer">
      {children} <Arrow />
    </a>
  )
}

function Tags({ items }) {
  if (!items?.length) return null
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0]?.id)
  useEffect(() => {
    const onScroll = () => {
      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4
      let current = SECTIONS[0]?.id
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= line) current = s.id
      }
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = SECTIONS[SECTIONS.length - 1]?.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

// ── Page ──────────────────────────────────────────────
export default function App() {
  const active = useActiveSection()

  return (
    <div className="layout">
      <header className="sidebar">
        <div>
          <h1 className="name">{profile.name}</h1>
          <h2 className="role">{profile.role}</h2>
          <Tagline />
          <Social />
        </div>
        <nav className="side-nav" aria-label="Sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
                  <span className="nav-line" />
                  <span className="nav-text">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="content">
        {about.length > 0 && (
          <section id="about">
            <h3 className="section-title">About me</h3>
            {about.map((a) => (
              <div className="about-block" key={a.heading}>
                <h4>{a.heading}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </section>
        )}

        {experience.length > 0 && (
          <section id="experience">
            <h3 className="section-title">Experience</h3>
            <ol className="entries">
              {experience.map((e) => (
                <li className="entry job" key={e.role + e.company + e.start}>
                  <div className="dates">
                    {e.start}
                    <br />
                    {e.end}
                  </div>
                  <div>
                    <h4>
                      <MaybeLink href={e.url}>
                        {e.role} <span className="dot">•</span> {e.company}
                      </MaybeLink>
                    </h4>
                    {e.points.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    <Tags items={e.tech} />
                  </div>
                </li>
              ))}
            </ol>
            {cv && (
              <a className="cv-link" href={cv} target="_blank" rel="noreferrer">
                View full CV <Arrow />
              </a>
            )}
          </section>
        )}

        {projects.length > 0 && (
          <section id="projects">
            <h3 className="section-title">Projects</h3>
            <ol className="entries">
              {projects.map((p) => (
                <li className="entry project" key={p.title}>
                  <h4>
                    <MaybeLink href={p.url}>{p.title}</MaybeLink>
                  </h4>
                  {p.image && <img className="project-image" src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />}
                  <p>{p.description}</p>
                  <Tags items={p.tech} />
                </li>
              ))}
            </ol>
          </section>
        )}

        {courses.length > 0 && (
          <section id="courses">
            <h3 className="section-title">Courses</h3>
            <ul className="courses">
              {courses.map((c) => (
                <li key={c.title}>
                  <h4>
                    <MaybeLink href={c.url}>{c.title}</MaybeLink>
                  </h4>
                  <p className="course-meta">
                    {c.provider} <span className="dot">•</span> {c.date}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {technology.length > 0 && (
          <section id="technology">
            <h3 className="section-title">Technology</h3>
            {technology.map((g) => (
              <div className="tech-group" key={g.group}>
                <h4 className="tech-heading">{g.group}</h4>
                <ul className="tech-grid">
                  {g.items.map((t) => (
                    <li key={t.name}>
                      <span className="tech-name">{t.name}</span>
                      <span
                        className="bar"
                        role="meter"
                        aria-label={`${t.name} proficiency`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={t.level}
                      >
                        <span className="bar-fill" style={{ width: `${t.level}%` }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        <footer className="footer">
          Built with React and Vite, deployed to GitHub Pages. © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </div>
  )
}
