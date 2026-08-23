const LINE_STYLES = {
  grass: 'border-t-[6px] border-b-4 border-t-grass border-b-dirt-dark bg-dirt',
  diamond: 'border-t-[6px] border-b-4 border-t-diamond border-b-obsidian bg-stone-dark',
} as const

interface HeadlineLine {
  words: string[]
  style: keyof typeof LINE_STYLES
}

interface BlockHeadlineProps {
  lines: HeadlineLine[]
  /** Seconds before the first letter lands. */
  baseDelay?: number
  /** Seconds between letters, world-generation style. */
  stagger?: number
}

/**
 * Headline assembled letter-by-letter from block tiles, like chunks loading.
 * Screen readers get the plain text via aria-label; tiles are decorative.
 */
function BlockHeadline({ lines, baseDelay = 0.3, stagger = 0.05 }: BlockHeadlineProps) {
  const label = lines.map((l) => l.words.join(' ')).join(' ')
  let letterIndex = 0

  return (
    <h1 aria-label={label} className="flex flex-col items-center gap-2 md:gap-3">
      {lines.map((line, lineIdx) => (
        <span
          aria-hidden="true"
          key={lineIdx}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-x-7"
        >
          {line.words.map((word, wordIdx) => (
            <span key={wordIdx} className="flex gap-1 md:gap-1.5">
              {word.split('').map((letter, i) => {
                const delay = baseDelay + letterIndex++ * stagger
                return (
                  <span
                    key={i}
                    className={`flex h-8 w-8 items-center justify-center font-pixel text-xs text-white [text-shadow:2px_2px_0_rgba(0,0,0,0.5)] motion-safe:animate-block-pop sm:h-11 sm:w-11 sm:text-lg md:h-14 md:w-14 md:text-2xl ${LINE_STYLES[line.style]}`}
                    style={{ animationDelay: `${delay}s` }}
                  >
                    {letter}
                  </span>
                )
              })}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default BlockHeadline
