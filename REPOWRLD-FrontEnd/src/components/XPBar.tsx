interface XPBarProps {
  label: string
}

/** XP-bar motif: green bar filling inside a bedrock frame, label above. */
function XPBar({ label }: XPBarProps) {
  return (
    <div className="w-56">
      <p className="mb-1.5 font-pixel text-[8px] leading-relaxed text-white">{label}</p>
      <div aria-hidden="true" className="h-3.5 border-2 border-bedrock bg-obsidian-dark p-px">
        <div className="h-full w-3/4 origin-left bg-xp motion-safe:animate-xp-fill" />
      </div>
    </div>
  )
}

export default XPBar
