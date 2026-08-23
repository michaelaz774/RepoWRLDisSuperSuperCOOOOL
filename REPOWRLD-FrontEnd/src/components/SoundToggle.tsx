import { useState } from 'react'
import { isSoundEnabled, playClick, setSoundEnabled } from '../lib/sound'

/** Hotbar-slot toggle for the ambient UI sounds. Muted by default. */
function SoundToggle() {
  const [on, setOn] = useState(isSoundEnabled)

  const toggle = () => {
    const next = !on
    setSoundEnabled(next)
    setOn(next)
    if (next) playClick()
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Mute sounds' : 'Enable sounds'}
      title={on ? 'Mute sounds' : 'Enable sounds'}
      className={`flex h-10 w-10 items-center justify-center border-2 border-t-stone-light border-l-stone-light border-b-stone-dark border-r-stone-dark bg-stone/30 transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
        on ? 'text-gold' : 'text-stone-light'
      }`}
    >
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        {/* blocky speaker */}
        <path d="M2 6h3v4H2z M5 5h2v6H5z M7 3h2v10H7z" />
        {on ? (
          // sound waves
          <path d="M11 6h1v4h-1z M13 4h1v8h-1z" />
        ) : (
          // pixel X
          <path d="M11 5h1v1h-1z M12 6h1v1h-1z M13 7h1v1h-1z M14 8h1v1h-1z M14 5h1v1h-1z M13 6h1v1h-1z M12 8h1v1h-1z M11 9h1v1h-1z M12 7h1v1h-1z M13 8h1v1h-1z M11 9h1v1h-1z M14 9h1v1h-1z" />
        )}
      </svg>
    </button>
  )
}

export default SoundToggle
