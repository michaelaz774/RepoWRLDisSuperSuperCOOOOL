import { useRef, useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, MouseEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { playClick, playPlace } from '../lib/sound'

interface Particle {
  id: number
  dx: number
  dy: number
  size: number
  color: string
}

const PARTICLE_COLORS = ['bg-grass', 'bg-grass-light', 'bg-dirt', 'bg-dirt-light', 'bg-gold']

const VARIANT_CLASSES = {
  primary:
    'bg-grass text-obsidian-dark border-t-grass-light border-l-grass-light border-b-grass-dark border-r-grass-dark hover:bg-grass-light',
  secondary:
    'bg-stone text-white border-t-stone-light border-l-stone-light border-b-stone-dark border-r-stone-dark hover:bg-stone-light hover:text-obsidian-dark',
} as const

interface BlockButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANT_CLASSES
}

/**
 * Minecraft-style chunky button: beveled borders, block-place "pop" on hover,
 * and a burst of pixel particles like a block breaking.
 */
function BlockButton({ variant = 'primary', className = '', children, onClick, ...rest }: BlockButtonProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  const nextId = useRef(0)
  const reducedMotion = useReducedMotion()

  const spawnParticles = (count: number) => {
    if (reducedMotion) return
    const batch: Particle[] = Array.from({ length: count }, () => ({
      id: nextId.current++,
      dx: (Math.random() - 0.5) * 140,
      dy: (Math.random() - 0.9) * 110,
      size: 4 + Math.round(Math.random() * 5),
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)] ?? 'bg-grass',
    }))
    const batchIds = new Set(batch.map((p) => p.id))
    setParticles((prev) => [...prev, ...batch])
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !batchIds.has(p.id)))
    }, 700)
  }

  const handleMouseEnter = () => {
    spawnParticles(6)
    playClick()
  }

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    spawnParticles(14)
    playPlace()
    onClick?.(e)
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        className={`relative z-10 border-4 px-5 py-4 font-pixel text-[10px] uppercase leading-none transition-transform duration-100 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-gold motion-safe:hover:scale-105 active:translate-y-1 md:px-7 md:text-xs ${VARIANT_CLASSES[variant]} ${className}`}
        {...rest}
      >
        {children}
      </button>
      {particles.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 z-20 motion-safe:animate-particle-burst ${p.color}`}
          style={
            {
              width: p.size,
              height: p.size,
              '--px': `${p.dx}px`,
              '--py': `${p.dy}px`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}

export default BlockButton
