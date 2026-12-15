import { useCallback } from 'react'

/**
 * Lightweight zero-re-render pointer tracking hook that updates CSS custom properties
 * (--spot-x, --spot-y) for interactive gradient spotlight intersections across sections.
 */
export function useSpotlight() {
  const onMouseMove = useCallback((e) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(any-pointer: fine)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(2)}%`
    const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(2)}%`
    e.currentTarget.style.setProperty('--spot-x', x)
    e.currentTarget.style.setProperty('--spot-y', y)
  }, [])

  return { onMouseMove }
}
