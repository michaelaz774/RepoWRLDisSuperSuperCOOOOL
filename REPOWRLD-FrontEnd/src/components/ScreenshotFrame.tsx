import type { CSSProperties } from 'react'

// Faint checkerboard so the empty demo slot reads as a texture, not a void.
const CHECKERBOARD: CSSProperties = {
  backgroundImage:
    'repeating-conic-gradient(rgba(255,255,255,0.05) 0% 25%, transparent 0% 50%)',
  backgroundSize: '32px 32px',
}

const HOTBAR_ITEMS: Array<{ block: string; hidden?: boolean }> = [
  { block: 'bg-grass border-b-2 border-grass-dark' },
  { block: '' },
  { block: 'bg-diamond border-b-2 border-diamond-dark' },
  { block: '' },
  { block: 'bg-redstone border-b-2 border-redstone-dark' },
  { block: '' },
  { block: 'bg-gold border-b-2 border-gold-dark', hidden: true },
  { block: '', hidden: true },
  { block: 'bg-dirt border-b-2 border-dirt-dark', hidden: true },
]

/**
 * Inventory-window-styled placeholder for the product screenshot / demo GIF.
 * Swap the inner panel's contents for a real <img> or <video> when ready.
 */
function ScreenshotFrame() {
  return (
    <section id="demo" className="bg-gradient-to-b from-dirt-dark to-obsidian-light px-4 pb-20 pt-14 md:pb-28">
      <div className="mx-auto max-w-3xl">
        <div className="border-8 border-dirt-dark bg-dirt p-3 shadow-panel md:p-4">
          <p className="mb-2 font-pixel text-[8px] text-white/90 md:text-[9px]">
            REPO WRLD — CREATIVE MODE
          </p>

          <div
            role="img"
            aria-label="Preview window where a REPO WRLD gameplay demo will appear"
            className="relative flex aspect-video flex-col items-center justify-center gap-4 overflow-hidden border-4 border-obsidian bg-obsidian-dark"
            style={CHECKERBOARD}
          >
            <div className="flex h-14 w-14 items-center justify-center border-4 border-t-redstone-light border-l-redstone-light border-b-redstone-dark border-r-redstone-dark bg-redstone md:h-16 md:w-16">
              <svg viewBox="0 0 7 8" shapeRendering="crispEdges" className="ml-0.5 h-6 w-6 fill-white" aria-hidden="true">
                <path d="M1 0h2v8H1z M3 1h2v6H3z M5 2h1v4H5z M6 3h1v2H6z" />
              </svg>
            </div>
            <p className="font-pixel text-[8px] text-stone-light md:text-[10px]">
              GAMEPLAY DEMO — COMING SOON
            </p>
            <p className="px-6 font-sans text-xs font-bold text-stone md:text-sm">
              Drop a product screenshot or demo GIF here.
            </p>
          </div>

          {/* Decorative hotbar along the bottom of the inventory window */}
          <div aria-hidden="true" className="mt-3 flex justify-center gap-1">
            {HOTBAR_ITEMS.map((item, i) => (
              <div
                key={i}
                className={`h-9 w-9 items-center justify-center border-2 border-t-obsidian border-l-obsidian border-b-stone-light border-r-stone-light bg-stone-dark/70 ${
                  item.hidden ? 'hidden sm:flex' : 'flex'
                } ${i === 0 ? 'ring-2 ring-stone-light' : ''}`}
              >
                {item.block && <div className={`h-5 w-5 ${item.block}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ScreenshotFrame
