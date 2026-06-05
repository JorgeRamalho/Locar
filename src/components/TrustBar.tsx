const stats = [
  { value: '15+', label: 'Anos de mercado' },
  { value: '2.400+', label: 'Veículos na frota' },
  { value: '98%', label: 'Clientes satisfeitos' },
  { value: '120+', label: 'Parceiros de repasse' },
]

const badges = [
  'Seguro total incluso',
  'Assistência 24h',
  'Pet friendly',
  'Frota zero km',
  'Financiamento parceiro',
  'Certificação ISO',
]

export default function TrustBar() {
  return (
    <section className="bg-navy-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold text-orange-400">{stat.value}</p>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-800 border border-navy-700 text-sm text-slate-300"
            >
              <svg className="w-4 h-4 text-orange-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
