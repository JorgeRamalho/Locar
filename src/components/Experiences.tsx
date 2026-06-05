const experiences = [
  {
    title: 'Férias em família',
    description:
      'SUVs espaçosos para toda a família viajar com conforto. Estrada, praia ou montanha — a aventura começa quando você liga a ignição.',
    image: '/images/hero-familia-ferias.png',
    icon: '🏖️',
    tag: 'Mais reservado',
  },
  {
    title: 'Pet friendly',
    description:
      'Seu cachorro é parte da família. Veículos preparados para pets, com proteção de bancos e kit de viagem incluso.',
    image: '/images/familia-cachorro.png',
    icon: '🐕',
    tag: 'Exclusivo LOCAR+',
  },
  {
    title: 'Viagens de negócios',
    description:
      'Sedans premium e executivos para impressionar clientes. Wi-Fi móvel e motoristas corporativos disponíveis.',
    image: '/images/hero-familia-ferias.png',
    icon: '💼',
    tag: 'Corporativo',
  },
]

const testimonials = [
  {
    name: 'Mariana & Carlos',
    text: 'Alugamos um SUV para a viagem com nossos dois filhos e nosso labrador. Tudo impecável, sem taxas escondidas!',
    rating: 5,
  },
  {
    name: 'Roberto Silva',
    text: 'Como garagista parceiro, o repasse de veículos da LOCAR+ é transparente e com documentação perfeita.',
    rating: 5,
  },
  {
    name: 'Ana Paula',
    text: 'Férias no Nordeste com a família inteira. Carro novo, limpo e entrega no aeroporto. Recomendo demais!',
    rating: 5,
  },
]

export default function Experiences() {
  return (
    <section id="experiencias" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Experiências</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2 mb-4">
            Momentos felizes, jornadas inesquecíveis
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Famílias, pets e viajantes que confiam na LOCAR+ para transformar cada
            quilômetro em memória.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {experiences.map((exp) => (
            <article key={exp.title} className="card-hover group rounded-2xl overflow-hidden bg-white shadow-md border border-slate-100">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                  {exp.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-2xl">{exp.icon}</span>
                  <h3 className="font-display text-xl font-bold text-white mt-1">{exp.title}</h3>
                </div>
              </div>
              <p className="p-5 text-slate-600 text-sm leading-relaxed">{exp.description}</p>
            </article>
          ))}
        </div>

        <div className="bg-navy-900 rounded-3xl p-8 sm:p-12">
          <h3 className="font-display text-2xl font-bold text-white text-center mb-10">
            O que nossos clientes dizem
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="bg-navy-800/50 rounded-2xl p-6 border border-navy-700"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <cite className="text-orange-400 font-semibold text-sm not-italic">{t.name}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
