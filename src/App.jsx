import { profile, about, experience, cv, projects, courses, technology } from './data.js'

const SECTIONS = [
  { id: 'about', label: 'About', show: about.length > 0 },
  { id: 'experience', label: 'Experience', show: experience.length > 0 },
  { id: 'projects', label: 'Projects', show: projects.length > 0 },
  { id: 'courses', label: 'Courses', show: courses.length > 0 },
  { id: 'skills', label: 'Skills', show: technology.length > 0 },
].filter((s) => s.show)

function ExternalLink({ href, children, className = '' }) {
  if (!href) return <span className={className}>{children}</span>
  return (
    <a className={`ext ${className}`} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="ext-arrow" aria-hidden="true">↗</span>
    </a>
  )
}

function Tagline() {
  const { tagline, highlight } = profile
  const i = highlight ? tagline.indexOf(highlight) : -1
  if (i < 0) return <p className="lede">{tagline}</p>
  return (
    <p className="lede">
      {tagline.slice(0, i)}
      <em>{highlight}</em>
      {tagline.slice(i + highlight.length)}
    </p>
  )
}

function Section({ id, title, children }) {
  const n = SECTIONS.findIndex((s) => s.id === id) + 1
  return (
    <section id={id} className="section">
      <h2 className="section-label">
        <span className="section-num">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

// Splits text on blank lines ("\n\n") into separate paragraphs.
// `after` (optional) is added inline at the end of the last paragraph.
function Paragraphs({ text, firstClass = '', after = null }) {
  return String(text ?? '')
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t, i, all) => (
      <p key={i} className={i === 0 ? firstClass : ''}>
        {t}
        {after && i === all.length - 1 && <> {after}</>}
      </p>
    ))
}

function TechLine({ items }) {
  if (!items?.length) return null
  return <p className="tech-line">{items.join(' · ')}</p>
}

// Native <details> gives keyboard and screen reader support without any JavaScript.
function Highlights({ items }) {
  if (!items?.length) return null
  return (
    <div className="highlights">
      <h4>Highlights</h4>
      {items.map((h, i) => (
        <details key={i}>
          <summary>{h.title}</summary>
          <div className="highlight-body">
            <Paragraphs text={h.description} />
          </div>
        </details>
      ))}
    </div>
  )
}

export default function App() {
  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Email', href: profile.email && `mailto:${profile.email}` },
    { label: 'CV', href: cv },
  ].filter((l) => l.href)

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="monogram">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <section className="hero">
          <p className="kicker">{profile.role}</p>
          <h1>{profile.name}</h1>
          <Tagline />
          {links.length > 0 && (
            <ul className="hero-links">
              {links.map((l) => (
                <li key={l.label}>
                  <ExternalLink href={l.href}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          )}
        </section>

        {about.length > 0 && (
          <Section id="about" title="About">
            {about.map((a, i) => (
              <div className="prose" key={a.heading}>
                <h3>{a.heading}</h3>
                <Paragraphs
                  text={a.text}
                  firstClass={i === 0 ? 'dropcap' : ''}
                  after={
                    a.link && a.linkText && (
                      <a className="ext" href={a.link}>
                        {a.linkText}
                      </a>
                    )
                  }
                />
              </div>
            ))}
          </Section>
        )}

        {experience.length > 0 && (
          <Section id="experience" title="Experience">
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role + e.company + e.start}>
                  <p className="when">
                    {e.start} – {e.end}
                  </p>
                  <div>
                    <h3>
                      {e.role}
                      {e.company && (
                        <>
                          , <ExternalLink href={e.url} className="company">{e.company}</ExternalLink>
                        </>
                      )}
                    </h3>
                    {(Array.isArray(e.points) ? e.points : [e.points]).map((p, i) => (
                      <Paragraphs key={i} text={p} />
                    ))}
                    <Highlights items={e.highlights} />
                    <TechLine items={e.tech} />
                  </div>
                </li>
              ))}
            </ol>
            {cv && (
              <p className="aside-link">
                <ExternalLink href={cv}>Read the full CV</ExternalLink>
              </p>
            )}
          </Section>
        )}

        {projects.length > 0 && (
          <Section id="projects" title="Projects">
            <div className="projects">
              {projects.map((p) => (
                <article className="project" key={p.title}>
                  {p.image && (
                    <figure>
                      <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
                    </figure>
                  )}
                  <h3>
                    <ExternalLink href={p.url}>{p.title}</ExternalLink>
                  </h3>
                  <Paragraphs text={p.description} />
                  <TechLine items={p.tech} />
                </article>
              ))}
            </div>
          </Section>
        )}

        {courses.length > 0 && (
          <Section id="courses" title="Courses">
            <ul className="courses">
              {courses.map((c) => (
                <li key={c.title}>
                  <span className="course-title">
                    <ExternalLink href={c.url}>{c.title}</ExternalLink>
                    <span className="course-provider">{c.provider}</span>
                  </span>
                  <span className="course-date">{c.date}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {technology.length > 0 && (
          <Section id="skills" title="Skills">
            <dl className="skills">
              {technology.map((g) => (
                <div key={g.group}>
                  <dt>{g.group}</dt>
                  <dd>{g.items.map((t) => (typeof t === 'string' ? t : t.name)).join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}
      </main>

      <footer className="wrap footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
