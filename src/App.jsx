import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Content from './sections/Content.jsx'
import Category from './pages/Category.jsx'

function useCursor() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const ring = document.createElement('div')
    const dot = document.createElement('div')
    ring.className = 'cursor'
    dot.className = 'cursor-dot'
    document.body.append(ring, dot)

    let mx = 0, my = 0, cx = 0, cy = 0, raf
    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      dot.style.left = mx + 'px'; dot.style.top = my + 'px'
    }
    const render = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18
      ring.style.left = cx + 'px'; ring.style.top = cy + 'px'
      raf = requestAnimationFrame(render)
    }
    const over = (e) => {
      if (e.target.closest('a, button, .project, .service, .skills__grid span'))
        ring.classList.add('is-hover')
    }
    const out = (e) => {
      if (e.target.closest('a, button, .project, .service, .skills__grid span'))
        ring.classList.remove('is-hover')
    }
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    render()
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      cancelAnimationFrame(raf)
      ring.remove(); dot.remove()
    }
  }, [])
}

function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Content />
      </main>
    </>
  )
}

export default function App() {
  useCursor()
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:slug" element={<Category />} />
    </Routes>
  )
}
