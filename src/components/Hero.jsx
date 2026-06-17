import { motion } from 'framer-motion'
import Typewriter from './Typewriter.jsx'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } }
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* background layers */}
      <div className="hero__bg">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__grid-lines" />
      </div>

      <div className="container hero__layout">
        {/* LEFT: name + animated roles */}
        <motion.div
          className="hero__left"
          variants={container}
          initial="hidden"
          animate="show"
        >
          

          <div className="hero__copy">
            <motion.p className="hero__greet" variants={fadeUp}>Hi, I'm a</motion.p>

            <motion.div className="hero__roles" variants={fadeUp}>
              <Typewriter />
            </motion.div>

            <motion.p className="hero__sub" variants={fadeUp}>
              A Nairobi-based creative blending code, design, photography &amp;
              motion into meaningful digital work.
            </motion.p>
          </div>

          <motion.div className="hero__cta" variants={fadeUp}>
            <a href="#work" className="btn">View my work</a>
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </motion.div>
        </motion.div>

        {/* RIGHT: portrait */}
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          <div className="hero__portrait-glow" />
          <h1 className="hero__name-bg" aria-label="Brian Mokaya">
            <span className="hero__name-brian">Brian</span>
            <span className="hero__name-mokaya">Mokaya</span>
          </h1>
          <img src="/brian-portrait.png" alt="Brian Mokaya" />
          <div className="hero__portrait-base" />
        </motion.div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
