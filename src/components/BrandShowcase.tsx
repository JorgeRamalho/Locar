const brandUses = [
  { title: 'Redes sociais', desc: 'Posts, stories e capas de perfil' },
  { title: 'Material impresso', desc: 'Panfletos, banners e cartões' },
  { title: 'Frota & uniformes', desc: 'Adesivos nos veículos e equipe' },
  { title: 'Parceiros B2B', desc: 'Co-branding com garagens' },
]

export default function BrandShowcase() {
  return (
    <section id="marca" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Identidade Visual</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2 mb-4">
            Marca LOCAR+ — confiança que se vê
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Logo e slogan criados para transmitir credibilidade, dinamismo e proximidade
            com quem aluga, viaja e confia na nossa frota.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-slate-100 flex flex-col items-center justify-center text-center card-hover">
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Logo marca</p>
            <img
              src="/images/logo-marca.png"
              alt="Logo marca LOCAR+"
              className="w-48 h-48 object-contain mb-4"
            />
            <p className="text-slate-500 text-sm max-w-xs">
              Ícone versátil para favicon, app, uniformes e identificação rápida da marca.
            </p>
          </div>

          <div className="bg-navy-900 rounded-3xl p-8 sm:p-12 shadow-lg flex flex-col items-center justify-center text-center card-hover">
            <p className="text-sm font-semibold text-orange-400 uppercase tracking-wider mb-6">Logo + slogan</p>
            <img
              src="/images/logo-slogan.png"
              alt="Logo LOCAR+ com slogan Sua jornada começa aqui"
              className="w-full max-w-md object-contain mb-4"
            />
            <p className="text-slate-400 text-sm max-w-xs">
              Versão completa para publicidade, materiais promocionais e campanhas digitais.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandUses.map((use) => (
            <div
              key={use.title}
              className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-navy-900">{use.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{use.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="font-display text-2xl sm:text-3xl font-bold gradient-text animate-shimmer">
            LOCAR+ — Sua jornada começa aqui
          </p>
        </div>
      </div>
    </section>
  )
}
