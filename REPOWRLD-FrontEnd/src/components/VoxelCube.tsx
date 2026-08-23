import type { CSSProperties } from 'react'

export type VoxelVariant = 'grass' | 'stone' | 'diamond' | 'gold' | 'redstone'

// Face shading per block type: light top, mid front, dark side. The grass
// variant gets the classic green "cap" strip on its dirt faces.
const VARIANTS: Record<
  VoxelVariant,
  { top: string; front: string; side: string; strip?: string }
> = {
  grass: { top: 'bg-grass-light', front: 'bg-dirt', side: 'bg-dirt-dark', strip: 'bg-grass' },
  stone: { top: 'bg-stone-light', front: 'bg-stone', side: 'bg-stone-dark' },
  diamond: { top: 'bg-diamond-light', front: 'bg-diamond', side: 'bg-diamond-dark' },
  gold: { top: 'bg-gold-light', front: 'bg-gold', side: 'bg-gold-dark' },
  redstone: { top: 'bg-redstone-light', front: 'bg-redstone', side: 'bg-redstone-dark' },
}

// Subtle 4x4 pixel grid so faces read as textured blocks, not flat squares.
const PIXEL_GRID: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0 1px, transparent 1px 25%),' +
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0 1px, transparent 1px 25%)',
}

interface VoxelCubeProps {
  /** Edge length of the cube in px. */
  size?: number
  variant?: VoxelVariant
  className?: string
  style?: CSSProperties
}

/**
 * Isometric-looking voxel cube built from three CSS 3D faces.
 * Purely decorative — always renders aria-hidden.
 */
function VoxelCube({ size = 32, variant = 'grass', className = '', style }: VoxelCubeProps) {
  const faces = VARIANTS[variant]
  const half = size / 2

  const face = (transform: string, bg: string, withStrip: boolean) => (
    <div
      className={`absolute inset-0 border border-black/20 ${bg}`}
      style={{ transform }}
    >
      {withStrip && faces.strip && (
        <div className={`absolute inset-x-0 top-0 h-1/4 ${faces.strip}`} />
      )}
      <div className="absolute inset-0 opacity-30" style={PIXEL_GRID} />
    </div>
  )

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center ${className}`}
      style={{ width: size * 1.7, height: size * 1.7, ...style }}
    >
      <div
        className="relative"
        style={{
          width: size,
          height: size,
          transformStyle: 'preserve-3d',
          transform: 'rotateX(-30deg) rotateY(45deg)',
        }}
      >
        {face(`rotateX(90deg) translateZ(${half}px)`, faces.top, false)}
        {face(`translateZ(${half}px)`, faces.front, true)}
        {face(`rotateY(-90deg) translateZ(${half}px)`, faces.side, true)}
      </div>
    </div>
  )
}

export default VoxelCube
