import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getDiscipline, disciplines } from '../data.js'

const ease = [0.22, 1, 0.36, 1]
const fade = (d = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay: d },
})
const enc = (p) => p.split('/').map(encodeURIComponent).join('/')

function NotFound() {
  return (
    <div className="cat__notfound">
      <h1>Category not found</h1>
      <Link to="/" className="btn">Back home</Link>
    </div>
  )
}

export default function Category() {
  const { slug } = useParams()
  const d = getDiscipline(slug)

  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  useEffect(() => {
    if (d) document.title = `${d.title} — Brian Mokaya`
    return () => { document.title = 'Brian Mokaya — Software Developer & Graphics Designer' }
  }, [d])

  if (!d) return <NotFound />

  const others = disciplines.filter((x) => x.slug !== slug)

  return (
    <div className="cat">
      {/* top bar */}
      <header className="cat__bar">
        <Link to="/" className="nav__logo">Brian<span>.</span>Mokaya</Link>
        <Link to="/" className="cat__back">← All work</Link>
      </header>

      {/* hero header */}
      <section className="cat__head" style={{ background: d.bg }}>
        <div className="container">
          <motion.span className="cat__eyebrow" {...fade(0)}>{d.cat}</motion.span>
          <motion.h1 className="cat__title" {...fade(0.08)}>{d.title}</motion.h1>
          <motion.p className="cat__desc" {...fade(0.16)}>{d.desc}</motion.p>
          <motion.span className="cat__tools" {...fade(0.24)}>{d.tools}</motion.span>
        </div>
      </section>

      {/* works */}
      <section className="cat__body">
        <div className="container">
          {d.layout === 'projects' && (
            <div className="cat__projects">
              {d.works.map((w, i) => (
                <motion.article className="proj" key={w.title}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -80px' }}
                  transition={{ duration: 0.7, ease, delay: 0.04 }}>
                  <div className="proj__info">
                    <div>
                      {w.tag && <span className="proj__tag">{w.tag}</span>}
                      <h2 className="proj__name">{w.title}</h2>
                    </div>
                    <div className="proj__meta">
                      <p className="proj__desc">{w.desc}</p>
                      {w.link && (
                        <a className="btn" href={w.link} target="_blank" rel="noopener">
                          {w.link.includes('github') ? 'View on GitHub ↗' : 'Visit site ↗'}
                        </a>
                      )}
                    </div>
                  </div>
                  {w.images && w.images.length > 0 && (
                    <div className={`proj__shots proj__shots--${w.images.length === 1 ? 'one' : 'grid'}`}>
                      {w.images.map((src) => (
                        <a key={src} href={enc(src)} target="_blank" rel="noopener" className="proj__shot">
                          <img src={enc(src)} alt={w.title} loading="lazy" />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          )}

          {d.layout === 'gallery' && d.videos && d.videos.length > 0 && (
            <div className="cat__videogrid cat__videogrid--lead">
              {d.videos.map((w) => (
                <div className="vcard" key={w.title}>
                  <iframe
                    src={`https://www.youtube.com/embed/${w.video}?rel=0&modestbranding=1&playsinline=1`}
                    title={w.title} frameBorder="0" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                </div>
              ))}
            </div>
          )}

          {d.layout === 'gallery' && (
            <div className="cat__gallery">
              {d.works.map((w, i) => (
                <motion.a className={`gcard${w.wide ? ' gcard--wide' : ''}`} key={w.src + i} href={enc(w.src)} target="_blank" rel="noopener"
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -60px' }}
                  transition={{ duration: 0.6, ease, delay: (i % 3) * 0.05 }}>
                  <img src={enc(w.src)} alt={w.title} loading="lazy" />
                  <span className="gcard__icon" aria-hidden="true">↗</span>
                </motion.a>
              ))}
            </div>
          )}

          {d.layout === 'video' && (() => {
            const [feature, ...rest] = d.works
            return (
              <div className="cat__videos">
                <div className="vcard vcard--feature" key={feature.title}>
                  {feature.videoSrc
                    ? <video src={enc(feature.videoSrc.split('?')[0]) + (feature.videoSrc.includes('?') ? '?' + feature.videoSrc.split('?')[1] : '')} autoPlay muted loop playsInline controls />
                    : <iframe
                        src={`https://www.youtube.com/embed/${feature.video}?autoplay=1&mute=1&loop=1&playlist=${feature.video}&rel=0&modestbranding=1&playsinline=1`}
                        title={feature.title} frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen />}
                </div>
                {rest.length > 0 && (
                  <div className="cat__videogrid">
                    {rest.map((w) => (
                      <div className="vcard" key={w.title}>
                        {w.videoSrc
                          ? <video src={enc(w.videoSrc.split('?')[0]) + (w.videoSrc.includes('?') ? '?' + w.videoSrc.split('?')[1] : '')} muted loop playsInline controls />
                          : <iframe
                              src={`https://www.youtube.com/embed/${w.video}?rel=0&modestbranding=1&playsinline=1`}
                              title={w.title} frameBorder="0" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
                      </div>
                    ))}
                  </div>
                )}
                {d.images && d.images.length > 0 && (
                  <div className="cat__gallery">
                    {d.images.map((src, i) => (
                      <motion.a className="gcard" key={src} href={enc(src)} target="_blank" rel="noopener"
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '0px 0px -60px' }}
                        transition={{ duration: 0.6, ease, delay: (i % 3) * 0.05 }}>
                        <img src={enc(src)} alt={d.title} loading="lazy" />
                        <span className="gcard__icon" aria-hidden="true">↗</span>
                      </motion.a>
                    ))}
                  </div>
                )}
              </div>
            )
          })()}
        </div>
      </section>

      {/* explore other disciplines */}
      <section className="cat__more">
        <div className="container">
          <h3>Explore other work</h3>
          <div className="cat__more-grid">
            {others.map((o) => (
              <Link key={o.slug} to={`/work/${o.slug}`} className="morecard" style={{ background: o.bg }}>
                <span>{o.title}</span><span className="morecard__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} Brian Mokaya</span>
          <Link to="/" className="footer__top">Back to home ↑</Link>
        </div>
      </footer>
    </div>
  )
}
