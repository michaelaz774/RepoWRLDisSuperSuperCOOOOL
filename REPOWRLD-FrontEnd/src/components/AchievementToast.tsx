import { useEffect, useState } from 'react'
import VoxelCube from './VoxelCube'

/** Minecraft-style "Achievement unlocked" toast. Mount to show; auto-hides. */
function AchievementToast() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 4000)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      className="fixed right-3 top-16 z-50 flex items-center gap-3 border-4 border-obsidian-light bg-obsidian/95 p-3 pr-5 shadow-panel motion-safe:animate-toast-in md:top-20"
    >
      <div className="flex h-11 w-11 items-center justify-center border-2 border-t-obsidian-dark border-l-obsidian-dark border-b-stone-dark border-r-stone-dark bg-stone/20">
        <VoxelCube size={18} variant="gold" />
      </div>
      <div className="text-left">
        <p className="font-pixel text-[9px] text-gold">ACHIEVEMENT UNLOCKED!</p>
        <p className="mt-1 font-sans text-sm font-bold text-white">
          Ready to build — welcome to the WRLD!
        </p>
      </div>
    </div>
  )
}

export default AchievementToast
