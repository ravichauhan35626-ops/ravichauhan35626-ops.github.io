import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react'
import './App.css'

const skills = [
  {
    title: 'Languages',
    items: ['C', 'C++', 'JavaScript', 'Python'],
    icon: Code2,
  },
  {
    title: 'Web & MERN',
    items: ['HTML', 'CSS', 'React.js', 'Node.js', 'MongoDB', 'Bootstrap'],
    icon: ArrowUpRight,
  },
  {
    title: 'Foundations',
    items: ['DSA', 'OOP', 'Problem solving'],
    icon: GraduationCap,
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
    icon: Code2,
  },
]

const projects = [
  {
    number: '01',
    name: 'FaceTrack AI',
    subtitle: 'Face recognition & attendance management',
    description:
      'A face-recognition attendance system with student management, attendance tracking, and report generation.',
    stack: ['Python', 'OpenCV', 'Flask', 'MySQL'],
    kind: 'facetrack',
  },
  {
    number: '02',
    name: 'Simon Says',
    subtitle: 'A memory game',
    description:
      'A programming project built around the classic pattern-recall game. I am currently working on a new real-world project.',
    stack: ['JavaScript', 'Logic', 'UI'],
    kind: 'simon',
  },
]

const education = [
  {
    period: '2024 — 2028',
    level: 'B.Tech · Computer Science & Engineering',
    institution: 'KIIT — Kalinga Institute of Industrial Technology',
    location: 'Bhubaneswar, Odisha, India',
    detail: 'Undergraduate · In progress',
    current: true,
  },
  {
    period: '2019 — 2021',
    level: 'Higher Secondary Education',
    institution: 'D.A.V. Jwalakhel',
    location: 'Lalitpur, Kathmandu, Nepal',
    detail: 'GPA 3.36',
  },
  {
    period: 'Secondary education',
    level: 'Secondary School',
    institution: 'GHP Secondary School',
    location: 'Birgunj, Parsa, Nepal',
    detail: 'GPA 3.30',
  },
]

const contactLinks = [
  {
    label: 'Email',
    value: 'ravichauhan35626@gmail.com',
    href: 'mailto:ravichauhan35626@gmail.com',
    icon: Mail,
  },
  {
    label: 'WhatsApp · Nepal',
    value: '+977 9809235626',
    href: 'https://wa.me/9779809235626',
    icon: MessageCircle,
  },
  {
    label: 'WhatsApp · India',
    value: '+91 7655814017',
    href: 'https://wa.me/917655814017',
    icon: MessageCircle,
  },
]

function App() {
  const [activeSection, setActiveSection] = useState('work')
  const [feedbackStatus, setFeedbackStatus] = useState('')
  const [isSendingFeedback, setIsSendingFeedback] = useState(false)

  async function sendFeedback(event) {
    event.preventDefault()
    setIsSendingFeedback(true)
    setFeedbackStatus('Sending your feedback...')

    const formData = new FormData(event.currentTarget)
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Feedback request failed with status ${response.status}`)
      }

      setFeedbackStatus('Thanks! Your feedback has been sent.')
      event.currentTarget.reset()
    } catch {
      setFeedbackStatus('Your feedback could not be sent. Please try the Email link or WhatsApp instead.')
    } finally {
      setIsSendingFeedback(false)
    }
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Ravi Chauhan, home">
          <span className="wordmark-mark">RC</span>
          <span>Ravi Chauhan</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {[
            ['Work', '#work'],
            ['Skills', '#skills'],
            ['Journey', '#journey'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a
              key={href}
              className={activeSection === href.slice(1) ? 'is-active' : undefined}
              href={href}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
              onClick={() => setActiveSection(href.slice(1))}
            >
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="https://drive.google.com/file/d/1Nsh2Uu-eJEFCAEGe6NlNi-c_lLFEA5bV/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot" /> CSE UNDERGRADUATE · KIIT '28</p>
            <h1>Ravi<br /><span>Chauhan</span></h1>
            <p className="hero-role">Aspiring Software Developer <span>·</span> Full-Stack & MERN</p>
            <p className="hero-description">
              I enjoy turning ideas into useful software. Currently learning, building, and sharpening my craft at KIIT University.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowRight size={17} /></a>
              <a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href="https://github.com/ravichauhan35626-ops" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={18} /></a>
              <a href="https://www.linkedin.com/in/ravi-chauhan-95b560338" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={18} /></a>
              <a href="https://www.instagram.com/ravichauhan1810" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={18} /></a>
              <span className="social-location"><MapPin size={14} /> Bhubaneswar, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src="/ravi-portrait.jpg" alt="Ravi Chauhan in a navy suit" />
              <div className="portrait-caption"><span>RAVI CHAUHAN</span><span>SOFTWARE DEVELOPER</span></div>
            </div>
            <div className="hero-stamp"><span>BUILD</span><span>·</span><span>LEARN</span><span>·</span><span>REPEAT</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={16} /> Scroll to explore</a>
        </section>

        <section className="intro-band" id="about">
          <div className="section-wrap intro-inner">
            <p className="section-index">01 / A LITTLE ABOUT ME</p>
            <div>
              <h2>Curious by nature.<br /><span>Building with intention.</span></h2>
              <p className="intro-text">
                I’m a Computer Science & Engineering student at KIIT, interested in software development, problem-solving, and practical technology. I work across C/C++, JavaScript, and Python, and I’m growing my full-stack skills through projects and consistent practice.
              </p>
            </div>
            <div className="intro-note"><span className="note-mark">“</span><p>Good software starts with curiosity and gets better with every iteration.</p></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading">
            <div><p className="section-index">02 / TOOLKIT</p><h2>What I work with</h2></div>
            <p className="section-aside">A growing toolkit, strengthened one project at a time.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({ title, items, icon: Icon }, index) => (
              <article className="skill-group" key={title}>
                <div className="skill-topline"><span>0{index + 1}</span><Icon size={19} strokeWidth={1.7} /></div>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="section-heading work-heading">
              <div><p className="section-index">03 / SELECTED WORK</p><h2>Learning by building</h2></div>
              <p className="section-aside">Small steps, real systems, and plenty more in progress.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className={`project-art ${project.kind}`} aria-hidden="true">
                    {project.kind === 'facetrack' ? (
                      <div className="face-ui">
                        <div className="face-ui-header"><span>FACETRACK / LIVE</span><span className="live-dot" /></div>
                        <div className="face-scan"><div className="scan-corners" /><div className="scan-person" /></div>
                        <div className="face-ui-footer"><span>IDENTITY VERIFIED</span><span>ATTENDANCE LOGGED</span></div>
                      </div>
                    ) : (
                      <div className="simon-board"><span /><span /><span /><span /><div className="simon-center">SIMON<br />SAYS</div></div>
                    )}
                    <span className="project-number">{project.number}</span>
                  </div>
                  <div className="project-copy">
                    <p className="project-subtitle">{project.subtitle}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="tag-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-heading">
            <div><p className="section-index">04 / EDUCATION</p><h2>Where I’ve learned</h2></div>
            <p className="section-aside">From Kathmandu and Birgunj to Bhubaneswar.</p>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article className={`timeline-item${item.current ? ' is-current' : ''}`} key={item.institution}>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-marker" />
                <div className="timeline-details">
                  <p className="timeline-level">{item.level}</p>
                  <h3>{item.institution}</h3>
                  <p className="timeline-location"><MapPin size={14} /> {item.location}</p>
                  <span className="timeline-detail">{item.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="contact-copy">
              <p className="section-index">05 / SAY HELLO</p>
              <h2>Have an idea<br />or just want to <span>connect?</span></h2>
              <p className="contact-intro">I’m open to conversations, collaboration, and thoughtful feedback.</p>
              <div className="contact-list">
                {contactLinks.map(({ label, value, href, icon: Icon }) => (
                  <a className="contact-row" href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                    <span className="contact-icon"><Icon size={18} /></span>
                    <span><small>{label}</small><strong>{value}</strong></span>
                    <ArrowUpRight size={16} className="contact-arrow" />
                  </a>
                ))}
              </div>
              <div className="contact-socials">
                <a href="https://github.com/ravichauhan35626-ops" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                <a href="https://www.linkedin.com/in/ravi-chauhan-95b560338" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
                <a href="https://www.instagram.com/ravichauhan1810" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a>
              </div>
            </div>
            <form className="feedback-form" onSubmit={sendFeedback}>
              <div className="form-heading"><MessageCircle size={20} /><span>Leave a note</span></div>
              <label htmlFor="feedback-name">Your name</label>
              <input id="feedback-name" name="name" autoComplete="name" required />
              <label htmlFor="feedback-email">Email</label>
              <input id="feedback-email" name="email" type="email" autoComplete="email" required />
              <label htmlFor="feedback-message">Message</label>
              <textarea id="feedback-message" name="message" rows="4" required />
              <button className="button button-light" type="submit" disabled={isSendingFeedback}>
                {isSendingFeedback ? 'Sending...' : 'Send feedback'} <Send size={16} />
              </button>
              <p className="form-note" role="status">{feedbackStatus || 'Feedback will be sent directly to Ravi.'}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home"><span className="wordmark-mark">RC</span><span>Ravi Chauhan</span></a>
        <p>Designed & built with care · {new Date().getFullYear()}</p>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a>
      </footer>
    </div>
  )
}

export default App
