import type { ReactNode } from 'react'

interface ParallaxLayerProps {
  /**
   * Max shift in px at the hero's edge. Bigger = closer to the viewer.
   * Reads --par-x / --par-y custom properties set by the Hero on mousemove.
   */
  depth: number
  className?: string
  children?: ReactNode
}

/** Full-bleed decorative layer that drifts with the cursor for depth. */
function ParallaxLayer({ depth, className = '', children }: ParallaxLayerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 will-change-transform ${className}`}
      style={{
        transform: `translate3d(calc(var(--par-x, 0) * ${depth}px), calc(var(--par-y, 0) * ${depth * 0.6}px), 0)`,
        transition: 'transform 0.2s ease-out',
      }}
    >
      {children}
    </div>
  )
}

export default ParallaxLayer
