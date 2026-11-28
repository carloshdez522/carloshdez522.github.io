import { useState, useEffect } from 'react'
import { LangProvider, useI18n } from './i18n/LangContext'
import { useReveal } from './useReveal'

const EMAIL = 'carlos.hdez.522@gmail.com'
const SOCIALS = {
  github: 'https://github.com/carloshdez522',
  linkedin: 'https://www.linkedin.com/in/carlos-hernandez-5199812ba/',
  kaggle: 'https://www.kaggle.com/carloshdez522',
}

const RINGS: { name: string; p: number }[] = [
  { name: 'Python', p: 100 },
  { name: 'React / TypeScript', p: 90 },
  { name: 'PHP / MySQL', p: 85 },
  { name: 'Machine Learning', p: 88 },
  { name: 'Automatización / APIs', p: 82 },
  { name: 'WordPress / SEO', p: 80 },
]

const BASE = import.meta.env.BASE_URL

const PROJECTS = [
  { key: 0, url: 'https://lirianosonglassprofessional.com/', img: `${BASE}projects/liriano.png`, tag: 'PHP · MySQL · PWA' },
  { key: 1, url: 'https://dkygold.com/', img: `${BASE}projects/dky.jpg`, tag: 'JavaScript · Supabase' },
  { key: 2, url: 'https://zofloridane.com/', img: `${BASE}projects/zofloridane.jpg`, tag: 'WordPress · WooCommerce' },
  { key: 3, url: 'https://ces-co.org/', img: `${BASE}projects/cesco.png`, tag: 'WordPress · SEO' },
]

const NAV_LINKS = [
  { id: 'about', key: 'about' },
  { id: 'projects', key: 'projects' },
  { id: 'skills', key: 'skills' },
  { id: 'experience', key: 'experience' },
] as const

const ICONS: Record<string, string> = {
  github: 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z',
  linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z',
  kaggle: 'M18.8 23.6h4.4l-8.5-9.7 8-8.9h-4.6l-7.2 8.2h-.1V0H7v23.6h4.1v-5.4l2.3-2.4 5.4 7.8Z',
}

function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setP(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return p
}

function AppInner() {
  const { lang, toggle, t } = useI18n()
  const rootRef = useReveal<HTMLDivElement>()
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const progress = useScrollProgress()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div ref={rootRef}>
      <div className="bg-orbs" aria-hidden="true">
        <i className="o1" /><i className="o2" /><i className="o3" /><i className="o4" />
        <i className="o5 ring" /><i className="o6" /><i className="o7" />
        <i className="ov1" /><i className="ov2" /><i className="ov3" />
      </div>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <nav className="nav">
        <div className="wrap nav-inner">
          <div className="nav-logo">
            Carlos <span>Hernández</span>
          </div>
          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="hide-sm">{t.nav[l.key]}</a>
            ))}
            <div className="ctrl">
              <button className="lang-btn" onClick={toggle}>{lang === 'es' ? 'EN' : 'ES'}</button>
              <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="theme">
                {theme === 'dark' ? '☀' : '☾'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="hero-greet reveal">{t.hero.greeting}</div>
            <h1 className="hero-name reveal">{t.hero.name}</h1>
            <p className="hero-role reveal">{t.hero.role}</p>
            <p className="hero-sub reveal">{t.hero.sub}</p>
            <div className="hero-cta reveal">
              <a href="#projects" className="btn btn-primary magnetic">{t.hero.cta1} →</a>
              <a href="#contact" className="btn btn-ghost magnetic">{t.hero.cta2}</a>
            </div>
          </div>
          <img className="hero-avatar reveal" src={`${BASE}avatar.jpg`} alt="Carlos Hernández" />
        </div>
      </header>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <h2 className="sec-title reveal">{t.about.title}</h2>
          <div className="about-grid">
            <div className="reveal">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <div className="chips">
                {t.about.chips.map((c) => <span key={c} className="chip">{c}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="wrap">
          <h2 className="sec-title reveal">{t.projects.title}</h2>
          <p className="sec-sub reveal">{t.projects.subtitle}</p>
          <div className="proj-list">
            {PROJECTS.map((p) => {
              const item = t.projects.items[p.key]
              return (
                <a key={p.key} href={p.url} target="_blank" rel="noopener" className="card proj-h reveal">
                  <div className="proj-thumb">
                    <img src={p.img} alt={item.name} onError={(e) => { (e.currentTarget.style.display = 'none') }} />
                  </div>
                  <div className="proj-body">
                    <div className="proj-tag">{p.tag}</div>
                    <div className="proj-name">{item.name}</div>
                    <p className="proj-desc">{item.desc}</p>
                    <span className="proj-link">{t.projects.live} ↗</span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <h2 className="sec-title reveal">{t.skills.title}</h2>
          <div className="rings" style={{ marginTop: 34 }}>
            {RINGS.map((r) => (
              <div key={r.name} className="sring reveal">
                <div className="sdonut" style={{ ['--p' as string]: r.p }}>
                  <b>{r.p}%</b>
                </div>
                <small>{r.name}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="wrap">
          <h2 className="sec-title reveal">{t.experience.title}</h2>
          <div className="timeline" style={{ marginTop: 30 }}>
            {t.experience.items.map((e, i) => {
              const url = (e as { url?: string }).url
              const inner = (
                <>
                  <div className="tl-head">
                    <div className="tl-role">{e.role}</div>
                    {url && <span className="tl-ext">↗</span>}
                  </div>
                  <div className="tl-meta">{e.company} · {e.place} · {e.period}</div>
                  <p className="tl-desc">{e.desc}</p>
                </>
              )
              return url ? (
                <a key={i} className="card reveal tl-item tl-click" href={url} target="_blank" rel="noopener">{inner}</a>
              ) : (
                <div key={i} className="card reveal tl-item">{inner}</div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="wrap">
          <h2 className="sec-title reveal">{t.education.title}</h2>
          <div className="timeline" style={{ marginTop: 30 }}>
            {t.education.items.map((e, i) => (
              <a key={i} className="card reveal tl-item tl-click" href={e.url} target="_blank" rel="noopener">
                <div className="tl-head">
                  <div className="tl-role">{e.degree}</div>
                  <span className="tl-ext">↗</span>
                </div>
                <div className="tl-meta">{e.school} · {e.period}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT — opción C1: tarjeta con botón + redes */}
      <section id="contact">
        <div className="wrap">
          <div className="card contact-card contact-c1 reveal">
            <div className="contact-main">
              <h2>{t.contact.title}</h2>
              <p>{t.contact.subtitle}</p>
              <a href={`mailto:${EMAIL}`} className="btn btn-primary magnetic">{t.contact.email} ✉</a>
            </div>
            <div className="contact-side">
              <div className="socials">
                <a className="social" href={SOCIALS.github} target="_blank" rel="noopener" aria-label="GitHub">
                  <svg viewBox="0 0 24 24"><path d={ICONS.github} /></svg>
                </a>
                <a className="social" href={SOCIALS.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24"><path d={ICONS.linkedin} /></svg>
                </a>
                <a className="social" href={SOCIALS.kaggle} target="_blank" rel="noopener" aria-label="Kaggle">
                  <svg viewBox="0 0 24 24"><path d={ICONS.kaggle} /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap foot-grid">
          <div className="foot-brand-col">
            <div className="foot-brand">Carlos Hernández</div>
            <p className="foot-tag">{t.hero.role}</p>
            <p className="foot-sub">{t.hero.sub}</p>
            <img className="foot-avatar" src={`${BASE}avatar.jpg`} alt="Carlos Hernández" />
          </div>
          <div>
            <h5>{lang === 'es' ? 'Secciones' : 'Sections'}</h5>
            {NAV_LINKS.map((l) => <a key={l.id} href={`#${l.id}`}>{t.nav[l.key]}</a>)}
            <a href="#contact">{t.nav.contact}</a>
          </div>
          <div>
            <h5>{lang === 'es' ? 'Redes' : 'Social'}</h5>
            <a href={SOCIALS.github} target="_blank" rel="noopener">GitHub</a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={SOCIALS.kaggle} target="_blank" rel="noopener">Kaggle</a>
          </div>
        </div>
        <div className="wrap foot-copy">© {new Date().getFullYear()} Carlos Hernández{t.footer.made ? ` · ${t.footer.made}` : ''}</div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <AppInner />
    </LangProvider>
  )
}
