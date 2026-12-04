const STAR = 'M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0Z'

const SPOTS = [
  { className: 'top-2 left-[72%] h-7 w-7 sm:left-[58%] sm:h-9 sm:w-9', delay: '0s' },
  { className: 'top-[42%] left-[86%] h-4 w-4 sm:left-[66%] sm:h-5 sm:w-5', delay: '1.1s' },
  { className: 'bottom-1 left-[60%] h-5 w-5 sm:left-[48%] sm:h-6 sm:w-6', delay: '2s' },
]

export function Sparkles() {
  return (
    <>
      {SPOTS.map((s, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden className={`twinkle-star absolute ${s.className}`} style={{ animationDelay: s.delay }}>
          <path d={STAR} className="fill-amber-400 dark:fill-white" />
        </svg>
      ))}
    </>
  )
}
