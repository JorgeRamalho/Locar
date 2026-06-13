const vehicles = [
  {
    name: 'Fiat Mobi',
    category: 'Bronze',
    price: 89,
    features: ['Ar-condicionado', '5 portas', 'Ideal cidade'],
    image: '/images/veiculo-mobi.jpg',
    color: 'from-slate-100 to-slate-200',
  },
  {
    name: 'Volkswagen T-Cross',
    category: 'Prata',
    price: 129,
    features: ['Multimídia', 'Câmera ré', 'Porta-malas amplo'],
    image: '/images/veiculo-tcross.jpg',
    color: 'from-blue-50 to-blue-100',
  },
  {
    name: 'Jeep Compass',
    category: 'Ouro',
    price: 189,
    features: ['Espaço pet', '7 airbags', 'Perfeito viagens'],
    image: '/images/veiculo-compass.jpg',
    color: 'from-orange-50 to-orange-100',
    highlight: true,
  },
  {
    name: 'BMW 320i',
    category: 'Diamante',
    price: 279,
    features: ['Couro', 'Piloto automático', 'Executivo'],
    image: '/images/veiculo-bmw.jpg',
    color: 'from-navy-900/5 to-navy-800/10',
  },
]

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Locação</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2 mb-4">
            Veículos para cada momento da sua vida
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Frota diversificada, revisada e pronta para férias, trabalho ou lazer.
            Transparência total nos valores e condições.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.name}
              className={`card-hover relative rounded-2xl overflow-hidden border ${
                vehicle.highlight
                  ? 'border-orange-300 ring-2 ring-orange-500/20'
                  : 'border-slate-200'
              }`}
            >
              {vehicle.highlight && (
                <span className="absolute top-4 right-4 z-10 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                  Mais popular
                </span>
              )}
              <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${vehicle.color}`}>
                <img
                  src={vehicle.image}
                  alt={`${vehicle.name} — locação ${vehicle.category}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-orange-500 uppercase">{vehicle.category}</span>
                <h3 className="font-display text-lg font-bold text-navy-900 mt-1">{vehicle.name}</h3>
                <p className="text-2xl font-bold text-navy-800 mt-2">
                  R$ {vehicle.price}
                  <span className="text-sm font-normal text-slate-500">/dia</span>
                </p>
                <ul className="mt-4 space-y-2">
                  {vehicle.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-orange-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contato"
                  className="mt-5 block text-center py-2.5 rounded-xl bg-navy-800 hover:bg-navy-900 text-white text-sm font-semibold transition-colors"
                >
                  Reservar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
