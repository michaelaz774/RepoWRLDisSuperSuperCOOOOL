import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import ParallaxLayer from './ParallaxLayer'
import VoxelCube from './VoxelCube'
import type { VoxelVariant } from './VoxelCube'
import BlockButton from './BlockButton'
import BlockHeadline from './BlockHeadline'
import Hearts from './Hearts'
import XPBar from './XPBar'

// Vertical seams so the terrain reads as a row of blocks, not a flat band.
const BLOCK_SEAMS: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 40px)',
}
const DIRT_TEXTURE: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 40px),' +
    'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0 2px, transparent 2px 40px)',
}

interface FloatingCubeSpec {
  variant: VoxelVariant
  size: number
  className: string
  delay: number
  duration: number
}

const FAR_CUBES: FloatingCubeSpec[] = [
  { variant: 'stone', size: 18, className: 'left-[12%] top-[30%]', delay: 0.2, duration: 5 },
  { variant: 'diamond', size: 16, className: 'right-[18%] top-[24%]', delay: 1.4, duration: 6 },
  { variant: 'grass', size: 20, className: 'left-[24%] top-[64%]', delay: 2.1, duration: 5.5 },
]

const NEAR_CUBES: FloatingCubeSpec[] = [
  { variant: 'grass', size: 38, className: 'left-[4%] top-[46%]', delay: 0, duration: 4 },
  { variant: 'gold', size: 30, className: 'right-[7%] top-[56%]', delay: 0.8, duration: 4.5 },
  { variant: 'redstone', size: 26, className: 'right-[24%] top-[74%]', delay: 1.6, duration: 5 },
  { variant: 'diamond', size: 34, className: 'left-[14%] top-[16%]', delay: 2.4, duration: 4.2 },
]

function BlockyCloud({ className, duration }: { className: string; duration: number }) {
  return (
    <div className={`absolute ${className}`} style={{ animationDuration: `${duration}s` }}>
      <div className="relative h-6 w-28 bg-white/80">
        <div className="absolute -top-4 left-6 h-4 w-12 bg-white/80" />
        <div className="absolute left-20 top-2 h-4 w-10 bg-white/60" />
      </div>
    </div>
  )
}

interface HeroProps {
  onStartBuilding: () => void
}

function Hero({ onStartBuilding }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  // Mouse-move parallax: write normalized cursor offsets into CSS custom
  // properties; each ParallaxLayer translates itself by its own depth.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || reducedMotion) return
    let raf = 0
    const handleMove = (e: globalThis.MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--par-x', x.toFixed(4))
        el.style.setProperty('--par-y', y.toFixed(4))
      })
    }
    const handleLeave = () => {
      el.style.setProperty('--par-x', '0')
      el.style.setProperty('--par-y', '0')
    }
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(raf)
    }
  }, [reducedMotion])

  return (
    <section
      id="play"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-gradient-to-b from-sky-light via-sky to-sky-deep pt-20 motion-safe:animate-sky-fade"
    >
      {/* Sky: sun + drifting blocky clouds */}
      <ParallaxLayer depth={-10}>
        <div className="absolute right-[8%] top-[10%] h-12 w-12 bg-gold shadow-sun md:h-16 md:w-16" />
        <div className="motion-safe:[&>div]:animate-cloud-drift">
          <BlockyCloud className="left-[8%] top-[16%]" duration={26} />
          <BlockyCloud className="left-[46%] top-[8%]" duration={32} />
          <BlockyCloud className="right-[14%] top-[38%] hidden md:block" duration={22} />
        </div>
      </ParallaxLayer>

      {/* Far floating blocks */}
      <ParallaxLayer depth={-24} className="hidden sm:block">
        {FAR_CUBES.map((c, i) => (
          <div
            key={i}
            className={`absolute opacity-80 motion-safe:animate-float-bob ${c.className}`}
            style={{ animationDelay: `${c.delay}s`, animationDuration: `${c.duration}s` }}
          >
            <VoxelCube size={c.size} variant={c.variant} />
          </div>
        ))}
      </ParallaxLayer>

      {/* Near floating blocks (hidden on phones: they crowd the content column) */}
      <ParallaxLayer depth={-44} className="hidden sm:block">
        {NEAR_CUBES.map((c, i) => (
          <div
            key={i}
            className={`absolute motion-safe:animate-float-bob ${c.className}`}
            style={{ animationDelay: `${c.delay}s`, animationDuration: `${c.duration}s` }}
          >
            <VoxelCube size={c.size} variant={c.variant} />
          </div>
        ))}
      </ParallaxLayer>

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-6 px-4 pb-32 pt-8 text-center md:gap-8 md:pb-40">
        <BlockHeadline
          lines={[
            { words: ['BUILD', 'WORLDS.'], style: 'grass' },
            { words: ['WRITE', 'CODE.'], style: 'diamond' },
          ]}
        />

        <p
          className="max-w-xl border-2 border-obsidian-light bg-obsidian/85 px-4 py-3 font-sans text-base font-bold text-white motion-safe:animate-rise-in md:text-lg"
          style={{ animationDelay: '1.2s' }}
        >
          REPO WRLD turns coding into a Minecraft-style adventure — kids explore
          real Git worlds, snap code blocks together, and build things that
          actually run.
        </p>

        <div
          className="flex flex-col items-center gap-4 motion-safe:animate-rise-in sm:flex-row sm:gap-5"
          style={{ animationDelay: '1.45s' }}
        >
          <BlockButton variant="primary" onClick={onStartBuilding}>
            ▶ Start Building
          </BlockButton>
          <BlockButton
            variant="secondary"
            onClick={() => document.getElementById('demo')?.scrollIntoView()}
          >
            Watch How It Works
          </BlockButton>
        </div>

        <div
          className="flex flex-col items-center gap-3 border-2 border-obsidian-light bg-obsidian/70 px-5 py-4 motion-safe:animate-rise-in sm:flex-row sm:gap-8"
          style={{ animationDelay: '1.7s' }}
        >
          <div className="flex flex-col items-center gap-1.5">
            <Hearts />
            <p className="font-pixel text-[8px] leading-relaxed text-white">
              KID-TESTED. PARENT-APPROVED.
            </p>
          </div>
          <XPBar label="LVL 1 — NO EXPERIENCE NEEDED" />
        </div>
      </div>

      {/* Terrain strip: grass cap over dirt */}
      <ParallaxLayer depth={-6} className="z-[5]">
        <div className="absolute inset-x-0 bottom-0 motion-safe:animate-terrain-rise">
          <div className="absolute -top-10 left-[10%] h-10 w-10 border-b-4 border-dirt-dark bg-grass"
            style={BLOCK_SEAMS}
          />
          <div className="absolute -top-10 right-[16%] hidden h-10 w-10 border-b-4 border-dirt-dark bg-grass sm:block"
            style={BLOCK_SEAMS}
          />
          <div className="h-8 bg-grass md:h-10" style={BLOCK_SEAMS} />
          <div className="h-14 bg-dirt md:h-20" style={DIRT_TEXTURE} />
        </div>
      </ParallaxLayer>
    </section>
  )
}

export default Hero
