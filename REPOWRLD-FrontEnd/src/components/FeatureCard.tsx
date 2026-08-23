import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import VoxelCube from './VoxelCube'
import type { VoxelVariant } from './VoxelCube'

// Deterministic scatter offsets for the 3x3 backdrop tiles (px / degrees).
const TILE_OFFSETS = [
  { x: -60, y: -80, r: -20 },
  { x: 0, y: -110, r: 15 },
  { x: 60, y: -70, r: 25 },
  { x: -90, y: 0, r: -15 },
  { x: 0, y: -140, r: 40 },
  { x: 90, y: 10, r: -30 },
  { x: -50, y: 90, r: 10 },
  { x: 10, y: 110, r: -25 },
  { x: 70, y: 80, r: 20 },
]

// Horizontal strata like a terrain cross-section: grass cap, dirt, deep dirt.
const TILE_CLASSES = [
  'bg-grass',
  'bg-grass',
  'bg-grass',
  'bg-dirt',
  'bg-dirt',
  'bg-dirt',
  'bg-dirt-dark',
  'bg-dirt-dark',
  'bg-dirt-dark',
]

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.4 } },
}

export interface FeatureCardProps {
  icon: VoxelVariant
  title: string
  body: string
}

/**
 * Feature card whose backdrop assembles from nine flying block tiles when
 * scrolled into view, then reveals its content.
 */
function FeatureCard({ icon, title, body }: FeatureCardProps) {
  const reducedMotion = useReducedMotion()

  const tileVariants: Variants = reducedMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: (i: number) => {
          const o = TILE_OFFSETS[i] ?? { x: 0, y: -60, r: 0 }
          return { opacity: 0, x: o.x, y: o.y, rotate: o.r, scale: 0.3 }
        },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 320, damping: 24 },
        },
      }

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      variants={containerVariants}
      className="relative transition-transform duration-150 hover:-translate-y-1"
    >
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 grid-rows-3">
        {TILE_CLASSES.map((tile, i) => (
          <motion.div key={i} custom={i} variants={tileVariants} className={tile} />
        ))}
      </div>
      <motion.div
        variants={contentVariants}
        className="relative z-10 flex flex-col items-center gap-3 px-5 py-8 text-center"
      >
        <VoxelCube size={34} variant={icon} className="motion-safe:animate-float-bob" />
        <h3 className="font-pixel text-[10px] leading-relaxed text-white [text-shadow:2px_2px_0_rgba(0,0,0,0.5)] md:text-xs">
          {title}
        </h3>
        <p className="font-sans text-sm font-semibold text-white md:text-base">{body}</p>
      </motion.div>
    </motion.article>
  )
}

export default FeatureCard
