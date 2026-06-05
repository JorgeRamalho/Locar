import { useState } from 'react'

export default function Hero() {
  const [pickup, setPickup] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [category, setCategory] = useState('economico')

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-familia-ferias.png"
          alt="Família feliz em viagem de férias"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              +15 anos de confiança no mercado
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Mobilidade com{' '}
              <span className="text-orange-400">credibilidade</span> para cada
              jornada
            </h1>
            <p className="text-lg text-slate-200 max-w-xl mb-8 leading-relaxed">
              Alugue veículos premium para férias em família, viagens com pets ou
              negócios. Frota renovada, triagem rigorosa e repasse transparente
              para garagens e particulares.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all hover:shadow-xl hover:shadow-orange-500/30"
              >
                Ver veículos
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#leilao"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 backdrop-blur transition-all"
              >
                Leilão de frota
              </a>
            </div>
          </div>

          <div className="animate-fade-up glass rounded-2xl p-6 sm:p-8 shadow-2xl" style={{ animationDelay: '0.15s' }}>
            <h2 className="font-display text-xl font-bold text-navy-900 mb-1">
              Reserve seu veículo
            </h2>
            <p className="text-sm text-slate-500 mb-6">Cotação rápida e sem compromisso</p>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <div>
                <label className="block text-sm font-medium text-navy-800 mb-1.5">Retirada</label>
                <input
                  type="date"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-800 mb-1.5">Devolução</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-800 mb-1.5">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition bg-white"
                >
                  <option value="economico">Econômico — a partir de R$ 89/dia</option>
                  <option value="intermediario">Intermediário — a partir de R$ 129/dia</option>
                  <option value="suv">SUV Família — a partir de R$ 189/dia</option>
                  <option value="premium">Premium — a partir de R$ 279/dia</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-xl transition-all hover:shadow-lg"
              >
                Buscar disponibilidade
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a href="#servicos" className="text-white/60 hover:text-white transition-colors" aria-label="Rolar para baixo">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
