import { useCallback, useState } from 'react'
import HotbarNav from './components/HotbarNav'
import Hero from './components/Hero'
import ScreenshotFrame from './components/ScreenshotFrame'
import FeaturesSection from './components/FeaturesSection'
import AchievementToast from './components/AchievementToast'
import { playAchievement } from './lib/sound'

function App() {
  const [toastKey, setToastKey] = useState(0)

  const unlockAchievement = useCallback(() => {
    setToastKey((k) => k + 1)
    playAchievement()
  }, [])

  return (
    <div className="min-h-screen bg-obsidian-dark font-sans">
      <HotbarNav />
      <main>
        <Hero onStartBuilding={unlockAchievement} />
        <ScreenshotFrame />
        <FeaturesSection />
      </main>
      <footer className="border-t-4 border-obsidian bg-obsidian-dark px-4 py-6 text-center">
        <p className="font-pixel text-[8px] leading-relaxed text-stone">
          © 2026 REPO WRLD — MADE WITH BLOCKS, FOR BUILDERS
        </p>
      </footer>
      {toastKey > 0 && <AchievementToast key={toastKey} />}
    </div>
  )
}

export default App
