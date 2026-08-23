// 8-bit heart drawn as pixel rects on a 10x8 grid, Minecraft health-bar style.
function PixelHeart({ delay }: { delay: number }) {
  return (
    <svg
      viewBox="0 0 10 8"
      shapeRendering="crispEdges"
      className="h-4 w-4 text-redstone motion-safe:animate-heart-beat md:h-5 md:w-5"
      fill="currentColor"
      style={{ animationDelay: `${delay}s` }}
    >
      <path d="M1 0h3v1H1z M6 0h3v1H6z M0 1h10v3H0z M1 4h8v1H1z M2 5h6v1H2z M3 6h4v1H3z M4 7h2v1H4z" />
      <path d="M1 1h2v1H1z" className="fill-redstone-light" />
    </svg>
  )
}

/** Row of five hearts — health-bar trust signal. */
function Hearts() {
  return (
    <div aria-hidden="true" className="flex gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <PixelHeart key={i} delay={i * 0.15} />
      ))}
    </div>
  )
}

export default Hearts
