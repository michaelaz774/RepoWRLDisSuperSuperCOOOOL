import VoxelCube from './VoxelCube'
import SoundToggle from './SoundToggle'
import { playClick } from '../lib/sound'

const NAV_SLOTS = [
  { label: 'Play', href: '#play' },
  { label: 'Demo', href: '#demo' },
  { label: 'Features', href: '#features' },
]

/** Fixed top nav styled like the Minecraft hotbar: logo slot + item slots. */
function HotbarNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-4 border-obsidian-dark bg-obsidian/95">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-3 py-2 md:px-4">
        <a
          href="#play"
          className="flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <VoxelCube size={16} variant="grass" />
          <span className="font-pixel text-[10px] text-white md:text-xs">
            REPO <span className="text-grass-light">WRLD</span>
          </span>
        </a>
        <div className="flex items-center gap-1.5">
          {NAV_SLOTS.map((slot) => (
            <a
              key={slot.label}
              href={slot.href}
              onClick={() => playClick()}
              className="hidden items-center border-2 border-t-stone-light border-l-stone-light border-b-stone-dark border-r-stone-dark bg-stone/30 px-3 py-3 font-pixel text-[8px] uppercase text-white transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:flex"
            >
              {slot.label}
            </a>
          ))}
          <SoundToggle />
        </div>
      </nav>
    </header>
  )
}

export default HotbarNav
