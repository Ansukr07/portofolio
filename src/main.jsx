import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { SimplexNoise, Swirl } from '@paper-design/shaders-react'
import { projects } from './projects'
import webDesignLogo from './src/download (1).avif'
import developmentLogo from './assets/supabase.svg'
import aiLogo from './src/download.avif'
import problemSolvingLogo from './src/download (2).avif'
import moonLogo from './src/moon.svg'
import sunLogo from './src/sun.svg'
import xIcon from './assets/socials/x.svg'
import githubIcon from './assets/socials/github.svg'
import linkedinIcon from './assets/socials/linkedin.svg'
import pinterestIcon from './assets/socials/pinterest.svg'
import leetcodeIcon from './assets/socials/leetcode.svg'
import ecellLogo from './logos/ecell1.png'
import bmsitLogo from './logos/bmsit.png'
import arVrHubLogo from './logos/ar_vr_hub_bmsit_logo.jpg'
import ansuExplains from './ansu-explains.webm'
import lifeGroup from './life/WhatsApp Image 2026-10-13 at 11.30.56 PM (1).jpeg'
import lifeFriends from './life/WhatsApp Image 2026-10-13 at 11.30.56 PM.jpeg'
import lifeEvening from './life/WhatsApp Image 2026-10-13 at 11.31.30 PM.jpeg'
import lifeSelfie from './life/WhatsApp Image 2026-10-13 at 11.34.01 PM.jpeg'
import lifeEvent from './life/WhatsApp Image 2026-10-13 at 11.55.32 PM.jpeg'
import './styles.css'
import './reference-frame.css'

const email = 'ansukumar2111@gmail.com'
const contact = `mailto:${email}`
const storyPhotos = [
  { src: lifeGroup, alt: 'A group of friends together outdoors', caption: 'The people along the way' },
  { src: lifeFriends, alt: 'Two friends outdoors in Bengaluru', caption: 'Days worth remembering' },
  { src: lifeEvening, alt: 'Three friends together in the evening', caption: 'Good company, always' },
  { src: lifeSelfie, alt: 'A group selfie with friends', caption: 'Little moments, big memories', landscape: true },
  { src: lifeEvent, alt: 'Two people smiling together at an event', caption: 'A moment to remember' },
]
const stackPositions = [
  { x: 0, y: 0, rotation: -3 },
  { x: 17, y: -11, rotation: 5 },
  { x: -18, y: -16, rotation: -7 },
  { x: 10, y: 14, rotation: -2 },
  { x: -13, y: 17, rotation: 7 },
  { x: 5, y: -20, rotation: 2 },
]
const path = window.location.pathname.replace(/^\/+|\/+$/g, '')

function Header({ story = false, project = false }) {
  return <header className="site-header">
    <div className="header-inner">
      {project ? <a className="back-button" href="/">‹ <span>Back</span></a> : <nav className="switcher" aria-label="Primary navigation">
        <a className={!story ? 'active' : ''} href="/"><img className="nav-icon nav-sun" src={sunLogo} alt="" /> Works</a>
        <a className={story ? 'active' : ''} href="/about"><img className="nav-icon nav-moon" src={moonLogo} alt="" /> Story</a>
      </nav>}
      {!project && <a className="wordmark" href="/">Ansu Kumar</a>}
      <a className="chat-button" href={contact}>Let's chat</a>
    </div>
  </header>
}

function ContactButton({ light = false }) {
  return <a className={`pill-button ${light ? 'light' : ''}`} href={contact}>Start a project with me <span aria-hidden="true">▶</span></a>
}

function ProjectShader({ variant }) {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  const common = { width: '100%', height: '100%', fit: 'cover', minPixelRatio: 1, maxPixelCount: 1000000 }
  return <div className="card-shader" aria-hidden="true">
    {variant === 'red' && <Swirl {...common} colors={['#ffd1d1', '#ff8a8a', '#660000']} colorBack="#330000" bandCount={4} twist={0.1} center={0.2} proportion={0.5} softness={0} noise={0.2} noiseFrequency={0.4} speed={reducedMotion ? 0 : 0.32} />}
    {variant === 'venturex' && <Swirl {...common} colors={['#d7ddff', '#3c57ff', '#1500a8']} colorBack="#090b31" bandCount={3} twist={0.2} center={0.3} proportion={0.55} softness={0.35} noise={0.12} noiseFrequency={0.35} speed={reducedMotion ? 0 : 0.28} />}
    {variant === 'peach' && <Swirl {...common} colors={['#fefff0', '#ffd8bd', '#ff8b61']} colorBack="#ff8b61" bandCount={2} twist={0.3} center={0.2} proportion={0.5} softness={0} noise={0} noiseFrequency={0} speed={reducedMotion ? 0 : 0.5} offsetX={-0.4} offsetY={1} />}
    {variant === 'noise' && <SimplexNoise {...common} colors={['#4449cf', '#ffd1e0', '#f94346', '#ffd36b', '#ffffff']} stepsPerColor={2} softness={0} speed={reducedMotion ? 0 : 0.5} scale={0.6} />}
  </div>
}

function ProjectCard({ project }) {
  const shader = { venturex: 'venturex', clerk: 'peach', stimulate: 'peach', 'artem-astakhov': 'noise', 'reward-point': 'red', dibsy: 'noise', caldera: 'red', 'startup-premier-league': 'peach' }[project.slug]
  const previewName = { clerk: 'wooltrace', stimulate: 'vital-path', 'artem-astakhov': 'traffic-lab', 'reward-point': 'codered26', dibsy: 'e-cell-bmsit', caldera: 'sih-bmist', 'startup-premier-league': 'spl' }[project.slug]
  const Card = project.url ? 'a' : 'article'
  return <Card className={`project-card ${project.shape}${shader ? ` has-shader shader-${shader}` : ''}`} href={project.url} target={project.url ? '_blank' : undefined} rel={project.url ? 'noopener noreferrer' : undefined} aria-label={project.url ? `Visit ${project.title} website` : undefined}>
    {shader && <ProjectShader variant={shader} />}
    <div className="project-browser">
      <div className="browser-toolbar" aria-hidden="true">
        <span className="browser-controls"><i /><i /><i /></span>
        <span className="browser-navigation"><span>‹</span><span>›</span></span>
        <span className="browser-sidebar">◫</span>
        <span className="browser-address">{previewName || project.url?.replace(/^https?:\/\//, '')}<span className="browser-reload">⟳</span></span>
      </div>
      <div className="browser-viewport">
        <img className="card-image" src={project.image} alt={`${project.title} website preview`} loading="lazy" />
      </div>
    </div>
  </Card>
}

function Footer() {
  const [copied, setCopied] = useState(false)
  const socials = [
    ['X', 'https://x.com/AnsuKumar07', xIcon],
    ['Pinterest', 'https://pin.it/6lHcboh7i', pinterestIcon],
    ['GitHub', 'https://github.com/Ansukr07', githubIcon, 'social-icon-compact'],
    ['LinkedIn', 'https://www.linkedin.com/in/ansu-kumar-24359230a/', linkedinIcon],
    ['LeetCode', 'https://leetcode.com/u/ansu_kumar07/', leetcodeIcon, 'social-icon-compact'],
  ]
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      console.error('Failed to copy email address:', error)
    }
  }
  return <footer className="footer panel">
    <div className="footer-top">
      <div className="footer-contact"><span className="footer-label">Currently open to collaborations</span><button className={`footer-email${copied ? ' is-copied' : ''}`} type="button" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'} title={copied ? 'Copied' : 'Click to copy'}>{email}<span className="copy-indicator" aria-hidden="true"><svg className="copy-icon" viewBox="0 0 24 24" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg><svg className="check-icon" viewBox="0 0 24 24" focusable="false"><path d="m5 12 4 4L19 6" /></svg></span></button></div>
      <div className="footer-social"><span className="footer-label">Connect on socials</span><div className="socials">{socials.map(([name, url, icon, iconClass]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><img className={iconClass || ''} src={icon} alt="" /></a>)}</div></div>
    </div>
    <span className="footer-end-markers" aria-hidden="true"><i /><i /></span>
  </footer>
}

const techGroups = [
  { name: 'Languages', items: [['C++', 'cplusplus', '00599C'], ['Python', 'python', '3776AB'], ['JavaScript', 'javascript', 'F7DF1E'], ['TypeScript', 'typescript', '3178C6'], ['SQL', 'postgresql', '4169E1']] },
  { name: 'Frontend', items: [['React', 'react', '61DAFB'], ['Next.js', 'nextdotjs', '111111'], ['HTML', 'html5', 'E34F26'], ['Tailwind CSS', 'tailwindcss', '06B6D4'], ['Framer Motion', 'framer', '0055FF']] },
  { name: 'Backend', items: [['Node.js', 'nodedotjs', '339933'], ['Express.js', 'express', '111111'], ['FastAPI', 'fastapi', '009688'], ['Socket.IO', 'socketdotio', '010101'], ['REST APIs', 'openapiinitiative', 'FF6C37']] },
  { name: 'Libraries', items: [['PyTorch', 'pytorch', 'EE4C2C'], ['OpenCV', 'opencv', '5C3EE8'], ['XGBoost', 'python', '189FDD'], ['OCR', 'googlelens', '4285F4']] },
  { name: 'Databases & tools', items: [['MongoDB', 'mongodb', '47A248'], ['Docker', 'docker', '2496ED'], ['Git', 'git', 'F05032'], ['GitHub', 'github', '181717'], ['Postman', 'postman', 'FF6C37'], ['Vercel', 'vercel', '111111']] },
]

function TechStack() {
  const items = techGroups.flatMap(group => group.items)
  return <section className="tech-stack panel" aria-labelledby="tech-stack-title">
    <h2 id="tech-stack-title">Skills &amp; Technologies</h2>
    <ul className="tech-grid">{items.map(([name, logo]) => <li key={name}><span className="tech-badge"><img src={`https://cdn.simpleicons.org/${logo}/111111`} alt="" loading="lazy" /><span>{name}</span></span></li>)}</ul>
  </section>
}

function Home() {
  return <div className="site home"><Header /><main className="site-shell">
    <section className="hero panel"><div className="hero-glow" aria-hidden="true" /><div className="hero-content"><h1>Hey! I'm Ansu Kumar, a developer<br className="desktop-break" /> who thinks like a designer,<br className="desktop-break" /> creating thoughtful software</h1><ContactButton /></div><span className="hero-rule" aria-hidden="true" /></section>
    <section className="work panel" id="work"><p className="intro-note">Crafting <em>experiences,</em> not projects.</p><div className="project-columns">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}<div className="coming-card">More projects<br /><em>coming soon</em></div></div></section>
    <TechStack />
    <section className="services services-grid panel">
      <h2>What I bring<br className="desktop-break" /> to your next build</h2>
      <div className="service-list">
        <article><img src={webDesignLogo} alt="" /><h3>Full-stack development</h3><p>I build polished, responsive interfaces with React, Next.js, and TypeScript, then connect them to reliable Node.js services to make the whole experience work smoothly.</p></article>
        <article><img className="supabase-logo" src={developmentLogo} alt="" /><h3>Backend &amp; APIs</h3><p>I build APIs with Express and FastAPI, backed by PostgreSQL, MongoDB, and Supabase. Authentication, role-based access, and reliable transactions keep the details working behind the scenes.</p></article>
        <article><img src={aiLogo} alt="" /><h3>Applied AI</h3><p>I use Python and tools such as PyTorch, YOLO, and OpenCV to bring machine learning into useful applications. I enjoy exploring how AI can make software more capable, intuitive, and helpful.</p></article>
        <article><img src={problemSolvingLogo} alt="" /><h3>Problem solving</h3><p>I enjoy untangling complex problems and finding practical solutions. I bring curiosity, persistence, and a thoughtful approach to each challenge, from the first idea through implementation.</p></article>
      </div>
    </section>
    <Footer />
  </main></div>
}

function StoryStack() {
  const media = [{ type: 'video', src: ansuExplains, caption: 'A little about me' }, ...storyPhotos.map(photo => ({ ...photo, type: 'image' }))]
  const [activeIndex, setActiveIndex] = useState(0)
  const [departingIndex, setDepartingIndex] = useState(null)
  const videoRef = useRef(null)
  const transitionRef = useRef(null)
  const activeIndexRef = useRef(activeIndex)
  activeIndexRef.current = activeIndex

  const pushBack = () => {
    if (transitionRef.current !== null) return
    const current = activeIndexRef.current
    setDepartingIndex(current)
    setActiveIndex((current + 1) % media.length)
    transitionRef.current = window.setTimeout(() => {
      setDepartingIndex(null)
      transitionRef.current = null
    }, 650)
  }

  useEffect(() => {
    if (activeIndex !== 0) return
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.play().catch(() => {})
    return () => video.pause()
  }, [activeIndex])

  useEffect(() => {
    if (activeIndex === 0) return
    const timer = window.setTimeout(pushBack, 2000)
    return () => window.clearTimeout(timer)
  }, [activeIndex])

  useEffect(() => () => window.clearTimeout(transitionRef.current), [])

  return <div className="story-photos" aria-label="A little about me">
    <div className="photo-stack" aria-label="Photos and video from Ansu's life">
      {media.map((item, index) => {
        const rank = (index - activeIndex + media.length) % media.length
        const isFront = rank === 0
        const position = stackPositions[rank]
        return <figure key={item.src} className={`stack-card story-stack-item${item.landscape ? ' is-landscape' : ''}${isFront ? ' is-front' : ''}${departingIndex === index ? ' is-departing' : ''}`} style={{ '--stack-x': `${position.x}px`, '--stack-y': `${position.y}px`, '--stack-rotation': `${position.rotation}deg`, zIndex: departingIndex === index ? 30 : media.length - rank }} onClick={isFront ? pushBack : undefined} onKeyDown={isFront ? event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); pushBack() } } : undefined} role={isFront ? 'button' : undefined} tabIndex={isFront ? 0 : -1} aria-label={isFront ? `Push ${item.type === 'video' ? 'video' : 'photo'} to the back` : undefined} aria-hidden={!isFront}>
          {item.type === 'video'
            ? <video ref={videoRef} autoPlay muted playsInline preload="auto" onEnded={pushBack} aria-label="Ansu explains his story"><source src={item.src} type="video/webm" />Your browser does not support this video.</video>
            : <img src={item.src} alt={item.alt} loading="lazy" />}
          <figcaption>{item.caption}</figcaption>
        </figure>
      })}
    </div>
  </div>
}

function Story() {

  return <div className="site story"><Header story /><main className="site-shell">
    <section className="hero panel"><div className="story-glow" aria-hidden="true" /><div className="hero-content"><h1>I create identities and websites<br className="desktop-break" /> giving your product its own voice,<br className="desktop-break" /> the one your audience remembers</h1><ContactButton light /></div></section>
    <section className="story-detail panel">
      <div className="story-bio"><h2>How I got here</h2><p>Just a normal guy from Nagaland, leaving behind his hometown and moving to Bangalore with big dreams. I was always curious about how websites were made. In eighth grade, during the COVID years, I started a YouTube channel and built my first site with HTML and CSS on my phone using a coding app. Python came next. JEE preparation pulled me away from coding for a while, but I never lost the urge to build apps people would actually use.</p><p>College pushed me out of my comfort zone. Since then, I've earned podium finishes at seven hackathons and led teams building websites for real users. I still bring the same curiosity I had while coding on my phone: find a problem worth solving, then make something useful.</p></div>
      <StoryStack />
      <div className="story-career">
        <div className="career-row"><img src={ecellLogo} alt="Entrepreneurship Cell, BMSIT&amp;M logo" /><div className="career-role"><strong>Technical Head</strong><span>at Entrepreneurship Cell, BMSIT&amp;M</span><p>Developed responsive frontend components for the E-Cell website; contributed to the official Code Red 3.0 website, which recorded nearly 30,000 page visits.</p></div><time>Jun 2025 – Present</time></div>
        <div className="career-row"><img className="career-logo-arvr" src={arVrHubLogo} alt="AR VR HUB BMSIT logo" /><div className="career-role"><strong>Web Dev Associate</strong><span>at AR VR HUB BMSIT · Full-time</span><p>Developed and maintained the official website for ARVR Hub, improving performance, UI, and responsiveness.</p></div><time>May 2025 – Nov 2025 · 7 mos</time></div>
        <div className="career-row"><img src={bmsitLogo} alt="BMS Institute of Technology and Management logo" /><div className="career-role"><strong>Placement Coordinator</strong><span>at BMS Institute of Technology and Management</span><p>Coordinated student communications and participation in placement training programs.</p></div><time>Jan 2025 – Present</time></div>
        <div className="career-row"><img src={bmsitLogo} alt="BMS Institute of Technology and Management logo" /><div className="career-role"><strong>Website Development Lead, Smart India Hackathon (SIH)</strong><span>at BMS Institute of Technology and Management</span><p>Led development of the event website, which recorded 40,000+ visits.</p></div></div>
      </div>
      <div className="story-stand"><h2>Where I stand</h2><p>For 2+ years, I've loved collaborating with different teams and people to turn ideas into websites and products that real people use. I enjoy the space where design and development meet: making interfaces feel clear while building the software that makes them work.</p><p>I want to keep creating useful things with people who care about solving real problems. Whether I'm shaping a frontend, building a full-stack product, or exploring an AI feature, I bring curiosity, care, and a willingness to learn from everyone around me.</p></div>
    </section>
    <section className="story-adventure panel"><h2>Ready for the<br />next adventures</h2></section>
    <Footer /></main></div>
}

function Project({ project }) {
  return <div className="site project-page"><Header project /><main className="site-shell"><section className="project-intro panel"><h1>{project.title}</h1><p>{project.summary}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></section><section className="project-gallery panel"><img src={project.image} alt={`${project.title} project artwork`} /><div className="gallery-placeholder">Add your project story and images in <code>src/projects.js</code>.</div></section><Footer /></main></div>
}

const project = projects.find(item => item.slug === path)
createRoot(document.getElementById('root')).render(path === 'about' ? <Story /> : project ? <Project project={project} /> : <Home />)
