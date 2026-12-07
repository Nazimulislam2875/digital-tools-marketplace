const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '200+', label: 'Premium Tools' },
  { value: '4.9', label: 'Rating' },
]

function Stats() {
  return (
    <section
      id="stats"
      className="bg-gradient-to-r from-[#602ff7] to-[#9515fa] text-white"
      aria-label="DigiTools statistics"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-3 px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
        {stats.map(({ value, label }, index) => (
          <div
            key={label}
            className={`relative flex flex-col items-center justify-center gap-2 text-center ${index < stats.length - 1 ? 'after:absolute after:right-0 after:top-1/2 after:h-12 after:w-px after:-translate-y-1/2 after:bg-white/35 sm:after:h-16 lg:after:h-20' : ''}`}
          >
            <p className="text-2xl font-bold leading-none tracking-tight min-[375px]:text-3xl sm:text-5xl lg:text-6xl">{value}</p>
            <p className="text-xs leading-5 text-white/80 sm:text-base lg:text-lg">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
