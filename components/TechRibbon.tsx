export function TechRibbon({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="ribbon relative -mx-4 overflow-hidden py-3 sm:-mx-6" aria-label="Technologies I work with">
      <div className="marquee flex w-max gap-3">
        {row.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="glass rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-fg"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
