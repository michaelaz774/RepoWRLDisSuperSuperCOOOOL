import FeatureCard from './FeatureCard'
import type { FeatureCardProps } from './FeatureCard'

const FEATURES: FeatureCardProps[] = [
  {
    icon: 'diamond',
    title: 'MINE REAL REPOS',
    body: 'Dig into real Git repositories like caves full of treasure — and learn how big projects fit together.',
  },
  {
    icon: 'grass',
    title: 'CRAFT REAL CODE',
    body: 'Snap code blocks together and watch them run. Every build teaches real programming.',
  },
  {
    icon: 'gold',
    title: 'LEVEL UP',
    body: 'Earn XP, unlock achievements, and grow from your first commit to repo master.',
  },
]

/** Underground-themed section where feature cards assemble on scroll. */
function FeaturesSection() {
  return (
    <section id="features" className="bg-gradient-to-b from-obsidian-light to-obsidian-dark px-4 pb-24 pt-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-pixel text-base text-white [text-shadow:2px_2px_0_rgba(0,0,0,0.5)] md:text-2xl">
          CRAFT YOUR SKILLS
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center font-sans text-base font-semibold text-stone-light md:text-lg">
          Every quest in REPO WRLD teaches something a real developer does.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
