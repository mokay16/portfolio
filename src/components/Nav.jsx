import { useEffect, useState } from 'react'

const links = [
  ['Services', '#services'],
  ['About', '#about'],
  ['Projects', '#work'],
  ['FAQ', '#faq'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let lastY = 0
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > lastY && y > 400)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}${hidden ? ' hidden' : ''}`}>
        <div className="nav__inner">
          <a href="#hero" className="nav__logo">Brian<span>.</span>Mokaya</a>
          <nav className="nav__links">
            {links.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a href="#contact" className="btn btn--small">Let's talk</a>
          <button
            className={`nav__burger${open ? ' open' : ''}`}
            aria-label="Menu"
            onClick={() => setOpen(o => !o)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        {[...links, ['Contact', '#contact']].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </>
  )
}
