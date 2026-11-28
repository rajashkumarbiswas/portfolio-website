import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function Typewriter({ words, typeSpeed = 70, deleteSpeed = 35, pause = 1600 }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[index]
    const finished = !deleting && text === word
    const delay = finished ? pause : deleting ? deleteSpeed : typeSpeed

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, index, words, reduce, typeSpeed, deleteSpeed, pause])

  return (
    <>
      {/* স্ক্রিন রিডারের জন্য পুরো লেখা, চোখে দেখা যাবে না */}
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{reduce ? words[0] : text}</span>
      {!reduce && <span aria-hidden="true" className="typewriter-caret" />}
    </>
  )
}