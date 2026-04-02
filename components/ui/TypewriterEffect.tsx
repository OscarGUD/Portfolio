'use client'

import { useState, useEffect } from 'react'

interface TypewriterEffectProps {
  phrases: readonly string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseTime?: number
}

export default function TypewriterEffect({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 1800,
}: TypewriterEffectProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      const timer = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseTime)
      return () => clearTimeout(timer)
    }

    const currentPhrase = phrases[currentPhraseIndex]

    if (!isDeleting) {
      if (currentText.length < currentPhrase.length) {
        const timer = setTimeout(() => {
          setCurrentText(currentPhrase.slice(0, currentText.length + 1))
        }, typingSpeed)
        return () => clearTimeout(timer)
      } else {
        setIsPaused(true)
      }
    } else {
      if (currentText.length > 0) {
        const timer = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1))
        }, deletingSpeed)
        return () => clearTimeout(timer)
      } else {
        setIsDeleting(false)
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length)
      }
    }
  }, [currentText, isDeleting, isPaused, currentPhraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime])

  return (
    <span
      className="font-mono text-[#000080] font-bold"
      aria-label={phrases.join(', ')}
      style={{ fontFamily: 'Courier New, monospace' }}
    >
      <span aria-hidden="true">
        {currentText}
        <span className="animate-blink">_</span>
      </span>
    </span>
  )
}
