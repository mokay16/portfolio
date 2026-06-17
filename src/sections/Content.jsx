import { useEffect, useRef, useState } from 'react'
import { useInView, useScroll, useTransform, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { disciplines as projects } from '../data.js'

const MotionLink = motion(Link)

/* ---------- data ---------- */
const services = [
  ['01', 'Software Development', 'Full-stack web development — responsive frontends and robust backends using HTML, CSS, JavaScript, PHP, Python & MySQL.', [
    'Responsive websites & web apps',
    'Full-stack development (frontend & backend)',
    'E-commerce & booking platforms',
    'API integration & database design',
    'WordPress & CMS development',
  ]],
  ['02', 'Graphics Design', 'Logos, branding, social media assets and print design crafted in Photoshop, Illustrator & Canva.', [
    'Logo design & brand identity',
    'Social media graphics & ad creatives',
    'Posters, flyers & print design',
    'Product & packaging mockups',
    'Marketing campaign visuals',
  ]],
  ['03', '3D & Motion Graphics', '3D animation and motion design with Blender, Cinema4D, Unreal Engine & After Effects.', [
    '3D modeling, texturing & rendering',
    'Logo & text animation',
    'Kinetic typography & title sequences',
    'Explainer & promo animations',
    'Product visualization',
  ]],
  ['04', 'Photo & Videography', 'Photography, videography and post-production editing with Premiere Pro, DaVinci Resolve & Lightroom.', [
    'Portrait, event & product photography',
    'Video filming & directing',
    'Color grading & post-production',
    'Photo retouching & editing',
    'Reels & social video content',
  ]],
]

const stats = [
  [6, '+', 'Years of experience'],
  [40, '+', 'Completed projects'],
  [100, '+', 'Happy clients'],
  [6, '', 'Creative disciplines'],
]

const skills = ['JavaScript', 'Python', 'PHP', 'MySQL', 'C++', 'Kotlin', 'HTML & CSS', 'WordPress', 'Machine Learning', 'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Blender', 'Cinema4D', 'Unreal Engine', 'Lightroom']

const faqs = [
  ['What services do you offer?', 'I work across software development, graphics design, 3D & motion graphics, photography and videography — often combining them to deliver complete creative solutions.'],
  ["What's your tech stack?", 'For development I use JavaScript, PHP, Python, MySQL and C++. For design and motion I rely on the Adobe suite, Blender, Cinema4D and Unreal Engine.'],
  ['Are you available for freelance work?', "Yes — I take on freelance and contract projects in web development, design and visual production. Reach out and let's discuss your idea."],
  ['Where are you based?', "I'm based in Nairobi, Kenya, and work with clients both locally and remotely worldwide."],
]

const marqueeItems = ['Software Development', 'Graphics Design', '3D Animation', 'Photography', 'Motion Graphics', 'Videography']

const testimonials = [
  {
    quote: 'Brian is professional, reliable and truly understands what a brand needs. He took the time to grasp my vision and delivered work that went far beyond my expectations.',
    name: 'John Mwangi', role: 'CEO', img: '/work/testimonials/John.png',
  },
  {
    quote: "Brian's eye for creativity is on another level. His videography and photography brought my brand to life — every shot and every edit was crafted with real artistry.",
    name: 'Mluo', role: 'Artist & Influencer', img: '/work/testimonials/mluo.jpg',
  },
  {
    quote: 'Brian built us a clean, fast and dependable website. His development skills are top-notch and he delivered exactly what we needed, right on time.',
    name: 'Sammy Kyenzeku', role: 'CEO', img: '/work/testimonials/sammy-kyenzeku.png',
  },
  {
    quote: 'From concept to deployment, Brian handled our web development flawlessly. Solid code, clear communication and a product that simply works.',
    name: 'Yusuf Jambu', role: 'CEO',
  },
  {
    quote: "Brian's designs gave our campaigns a fresh, professional edge. He's creative, detail-oriented and consistently delivers visuals that get noticed.",
    name: 'Hawi', role: 'Marketing Director', img: '/work/testimonials/Hawi.png',
  },
]

const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()

/* ---------- counter ---------- */
function Counter({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf
    const start = performance.now(), dur = 1400
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(e * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref} className="stat__num">{val}</span>
}

/* ---------- sections ---------- */
function Marquee() {
  const row = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i}>{t}<span className="marquee__dot">•</span></span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section className="services section" id="services">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">(Services)</span>
          <h2 className="section__title">What I can do<br />for you</h2>
        </Reveal>
        <div className="services__list">
          {services.map(([no, title, desc, items], idx) => {
            const isOpen = open === idx
            return (
              <Reveal as="article" className={`service${isOpen ? ' service--open' : ''}`} key={no} delay={idx * 0.05}>
                <button className="service__head" onClick={() => setOpen(isOpen ? -1 : idx)} aria-expanded={isOpen}>
                  <span className="service__no">{no}</span>
                  <div className="service__body">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                  <span className="service__chevron" aria-hidden="true" />
                </button>
                <div className="service__panel" style={{ maxHeight: isOpen ? `${items.length * 52 + 24}px` : '0px' }}>
                  <ul className="service__items">
                    {items.map((it) => (
                      <li key={it}>
                        <span className="service__check" aria-hidden="true">✓</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="services__cta" delay={0.1}>
          <p>Looking for videography? Here's exactly what each package includes &amp; costs.</p>
          <a className="btn" href="/RateCard_Videography.pdf" target="_blank" rel="noopener">
            View videography rate card
            <span className="btn__pdf" aria-hidden="true">PDF</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__grid">
        <Reveal className="about__left">
          <span className="eyebrow">(About me)</span>
          <p className="about__lead">
            I'm a multi-talented creative bringing a unique blend of skills across{' '}
            <em>software development</em>, <em>graphics design</em> and{' '}
            <em>photography</em> to every project — building innovative solutions to real-world challenges.
          </p>
          <div className="about__contact">
            <a href="mailto:brianmokha6591@gmail.com">brianmokha6591@gmail.com</a>
            <a href="tel:+254719114662">+254 719 114 662</a>
          </div>
          <a href="#contact" className="btn">My story</a>
        </Reveal>
        <div className="about__stats">
          {stats.map(([num, plus, label], i) => (
            <Reveal className="stat" key={label} delay={i * 0.08}>
              <Counter to={num} /><span className="stat__plus">{plus}</span>
              <span className="stat__label">{label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function StackCard({ project, i, total, progress }) {
  const targetScale = 1 - (total - 1 - i) * 0.04
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  return (
    <div className="stack__item">
      <MotionLink
        to={`/work/${project.slug}`}
        className={`stack__card${project.video ? ' stack__card--video' : ''}`}
        style={{ scale, top: `calc(7vh + ${i * 24}px)`, background: project.bg }}
      >
        {project.videoSrc
          ? (<>
              <video className="stack__video-el" src={project.videoSrc} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
              <span className="stack__overlay" aria-hidden="true" />
            </>)
          : project.video
          ? (<>
              <div className="stack__video" aria-hidden="true">
                <iframe
                  src={`https://www.youtube.com/embed/${project.video}?autoplay=1&mute=1&loop=1&playlist=${project.video}&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
                  title={project.title}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  tabIndex={-1}
                />
              </div>
              <span className="stack__overlay" aria-hidden="true" />
            </>)
          : project.cover
          ? (<>
              <img className="stack__cover" src={project.cover} alt="" aria-hidden="true" style={project.coverPos ? { objectPosition: project.coverPos } : undefined} />
              <span className="stack__overlay" aria-hidden="true" />
            </>)
          : <span className="stack__watermark" aria-hidden="true">{project.tag}</span>}
        <span className="stack__index">{project.i} / {String(total).padStart(2, '0')}</span>
        <div className="stack__body">
          <span className="stack__tag">{project.cat}</span>
          <h3 className="stack__title">{project.title}</h3>
          <p className="stack__desc">{project.desc}</p>
          <span className="stack__tools">{project.tools}</span>
          <span className="stack__cta">View {project.title.toLowerCase()} work →</span>
        </div>
      </MotionLink>
    </div>
  )
}

function Work() {
  const container = useRef(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  })
  return (
    <section className="work section" id="work">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">(What I do)</span>
          <h2 className="section__title">Areas of<br />expertise</h2>
          <p className="work__intro">Six creative disciplines under one roof — I blend code,
            design and visual storytelling to bring ideas to life.</p>
        </Reveal>
      </div>
      <div className="stack" ref={container}>
        {projects.map((p, i) => (
          <StackCard key={p.title} project={p} i={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

function TmCard({ t, delay }) {
  return (
    <Reveal as="article" className="tm__card" delay={delay}>
      <div className="tm__stars" aria-hidden="true">{'★★★★★'}</div>
      <p className="tm__quote">{t.quote}</p>
      <div className="tm__person">
        {t.img
          ? <img className="tm__avatar tm__avatar--img" src={t.img} alt={t.name} loading="lazy" />
          : <span className="tm__avatar" aria-hidden="true">{initials(t.name)}</span>}
        <span className="tm__meta">
          <strong>{t.name}</strong>
          <span>{t.role}</span>
        </span>
      </div>
    </Reveal>
  )
}

function Testimonials() {
  return (
    <section className="tm section" id="testimonials">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">(Testimonials)</span>
          <h2 className="section__title">What my<br />clients say</h2>
          <p className="tm__intro">Here's what my clients have shared about working with me.
            Their trust and satisfaction drive me to keep delivering work that makes an impact.</p>
        </Reveal>
        <div className="tm__grid">
          <TmCard t={testimonials[0]} delay={0} />
          <TmCard t={testimonials[1]} delay={0.05} />
          <Reveal className="tm__stat tm__stat--dark" delay={0.1}>
            <span className="tm__stat-top">I've worked with 100+ happy clients</span>
            <span className="tm__stat-big">98%</span>
            <span className="tm__stat-sub">Satisfaction rate</span>
          </Reveal>
          <TmCard t={testimonials[2]} delay={0} />
          <TmCard t={testimonials[3]} delay={0.05} />
          <TmCard t={testimonials[4]} delay={0.1} />
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="skills section">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">(Toolbox)</span>
          <h2 className="section__title">Tools &amp;<br />technologies</h2>
        </Reveal>
        <div className="skills__grid">
          {skills.map((s, i) => (
            <Reveal as="span" key={s} y={24} delay={(i % 6) * 0.04}>{s}</Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section" id="faq">
      <div className="container faq__grid">
        <Reveal className="faq__head">
          <span className="eyebrow">(FAQ)</span>
          <h2 className="section__title">Questions<br />&amp; answers</h2>
        </Reveal>
        <div className="faq__list">
          {faqs.map(([q, a], i) => (
            <Reveal className={`faq__item${open === i ? ' open' : ''}`} key={q} delay={i * 0.05}>
              <button className="faq__q" onClick={() => setOpen(open === i ? -1 : i)}>
                {q}<span className="faq__icon" />
              </button>
              <div className="faq__a" style={{ maxHeight: open === i ? '240px' : '0px' }}>
                <p>{a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="cta section" id="contact">
      <div className="container">
        <Reveal as="span" className="eyebrow">(Contact)</Reveal>
        <Reveal as="h2" className="cta__title" delay={0.05}>Let's work<br /><span className="accent">together</span></Reveal>
        <Reveal as="a" className="cta__mail" delay={0.1} href="mailto:brianmokha6591@gmail.com">brianmokha6591@gmail.com</Reveal>
        <Reveal className="cta__links" delay={0.15}>
          <a href="https://www.linkedin.com/in/brian-mokaya-6a32b6241" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/mokay16" target="_blank" rel="noopener">GitHub</a>
          <a href="https://instagram.com/mo_kay_16" target="_blank" rel="noopener">Instagram</a>
          <a href="tel:+254719114662">+254 719 114 662</a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} Brian Mokaya</span>
        <span>Nairobi, Kenya · P.O. Box 46710-00100</span>
        <a href="#hero" className="footer__top">Back to top ↑</a>
      </div>
    </footer>
  )
}

const collage = [
  { mt: 40, imgs: [['chupukizi-1.jpg', 165], ['aden.jpg', 165]] },
  { mt: 0, imgs: [['ian.jpg', 150], ['Basket ball.jpg', 150]] },
  { mt: 70, imgs: [['Mashujaa-soldier.jpg', 300]] },
  { mt: 0, center: true, imgs: [['mluo.jpg', 430]] },
  { mt: 70, imgs: [['portrait-mace-woman.jpg', 300]] },
  { mt: 0, imgs: [['student-golf.jpg', 150], ['child.png', 150]] },
  { mt: 40, imgs: [['Ruto.jpg', 165], ['mkuru-help.jpg', 165]] },
]

function Showcase() {
  return (
    <section className="showcase">
      <Reveal className="showcase__collage">
        {collage.map((col, i) => (
          <div className={`showcase__col${col.center ? ' showcase__col--center' : ''}`} key={i} style={{ marginTop: col.mt }}>
            {col.imgs.map(([f, h]) => (
              <img key={f} src={encodeURI('/work/photography/' + f)} alt="" loading="lazy" style={{ height: h }} />
            ))}
          </div>
        ))}
      </Reveal>
      <div className="showcase__fade" />
      <Reveal className="container showcase__head">
        <span className="showcase__pill">The Portfolio</span>
        <h2 className="showcase__title">Creativity that refuses<br /><span className="accent">to be ignored.</span></h2>
        <p className="showcase__sub">Code, design, photography &amp; motion — crafted to grab attention and hold it. Keep scrolling; let me show you what we can build together.</p>
      </Reveal>
    </section>
  )
}

export default function Content() {
  return (
    <>
      <Marquee />
      <Showcase />
      <Services />
      <About />
      <Work />
      <Testimonials />
      <Skills />
      <Faq />
      <Contact />
      <Footer />
    </>
  )
}
