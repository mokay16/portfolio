import { useEffect, useState } from 'react'

const roles = [
  'Software Developer',
  'Videographer',
  'Photographer',
  'Graphics Designer',
  '3D Animator',
  'Motion Graphics',
]

const TYPE_SPEED = 70    // ms per character typed
const DELETE_SPEED = 38  // ms per character deleted
const HOLD = 3000        // ms to keep a finished word on screen

export default function Typewriter() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing') // typing | holding | deleting

  useEffect(() => {
    const current = roles[index]
    let t

    if (phase === 'typing') {
      if (text.length < current.length) {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPE_SPEED)
      } else {
        t = setTimeout(() => setPhase('deleting'), HOLD)
      }
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        t = setTimeout(() => setText(current.slice(0, text.length - 1)), DELETE_SPEED)
      } else {
        setIndex((index + 1) % roles.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(t)
  }, [text, phase, index])

  return (
    <span className="typewriter" aria-label={roles[index]}>
      <span className="typewriter__text">{text}</span>
      <span className="typewriter__cursor" aria-hidden="true" />
    </span>
  )
}
