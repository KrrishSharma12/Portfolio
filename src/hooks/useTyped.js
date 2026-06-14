import { useState, useEffect } from 'react'

export default function useTyped(strings) {
  const [text, setText] = useState('')
  const [idx, setIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const str = strings[idx]
    const speed = deleting ? 48 : 82
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(str.slice(0, charIdx + 1))
        if (charIdx + 1 === str.length) {
          setTimeout(() => setDeleting(true), 1800)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setText(str.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setIdx(i => (i + 1) % strings.length)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, speed)
    return () => clearTimeout(timer)
  }, [charIdx, deleting, idx, strings])

  return text
}
