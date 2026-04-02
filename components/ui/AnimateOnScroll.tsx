'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimateOnScrollProps {
  children: React.ReactNode
  className?: string
  delay?: 'none' | 'sm' | 'md' | 'lg'
  direction?: 'up' | 'left' | 'right'
}

const delayMap = {
  none: '',
  sm: 'delay-150',
  md: 'delay-300',
  lg: 'delay-500',
}

export default function AnimateOnScroll({
  children,
  className = '',
  delay = 'none',
  direction = 'up',
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const directionClass = {
    up: 'translate-y-8',
    left: '-translate-x-8',
    right: 'translate-x-8',
  }[direction]

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${delayMap[delay]} ${
        isVisible
          ? 'opacity-100 translate-x-0 translate-y-0'
          : `opacity-0 ${directionClass}`
      } ${className}`}
    >
      {children}
    </div>
  )
}
