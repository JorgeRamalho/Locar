import { useState } from 'react'

type BuyerType = 'garagem' | 'terceiro' | 'particular'

const auctionVehicles = [
  {
    model: 'Hyundai HB20 2022',
    km: '45.000',
    price: 52800,
    condition: 'A',
    financing: true,
  },
  {
    model: 'Toyota Corolla 2021',
    km: '62.000',
    price: 89500,
    condition: 'A+',
    financing: true,
  },
  {
    model: 'Renault Kwid 2023',
    km: '28.000',
    price: 41200,
    condition: 'A',
    financing: false,
  },
  {
    model: 'Fiat Toro 2020',
    km: '78.000',
    price: 96700,
    condition: 'B+',
    financing: true,
  },
]

const buyerBenefits: Record<BuyerType, string[]> = {
  garagem: [
    'Lotes exclusivos para revenda',
    'Documentação em dia garantida',
    'Condições especiais por volume',
    'Entrega em pátio parceiro',
  ],
  terceiro: [
    'Acesso a leilões fechados',
    'Financiamento facilitado',
    'Garantia de procedência',
    'Suporte pós-venda',
  ],
  particular: [
    'Veículos revisados e certificados',
    'Financiamento em até 48x',
    'Test-drive agendado',
    'Transferência simplificada',
  ],
}

export default function Auction() {
  const [buyerType, setBuyerType] = useState<BuyerType>('particular')

  return (
    <section id="leilao" className="py-24 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Leilão & Repasse</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Repasse inteligente para garagens e particulares
          </h2>
          <p className="text-slate-300 leading-relaxed">
            Veículos desativados da frota passam por triagem completa e são oferecidos
            via leilão ou repasse com financiamento facilitado.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(
            [
              { id: 'garagem' as const, label: 'Garagens' },
              { id: 'terceiro' as const, label: 'Terceiros' },
              { id: 'particular' as const, label: 'Particulares' },
            ] as const
          ).map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setBuyerType(type.id)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                buyerType === type.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20 border border-white/20'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-1 bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
            <h3 className="font-display text-lg font-bold text-white mb-4">
              Benefícios para {buyerType === 'garagem' ? 'garagens' : buyerType === 'terceiro' ? 'terceiros' : 'particulares'}
            </h3>
            <ul className="space-y-3">
              {buyerBenefits[buyerType].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
            <a
              href="#contato"
              className="mt-6 block text-center py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
            >
              Cadastrar interesse
            </a>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {auctionVehicles.map((vehicle) => (
              <article
                key={vehicle.model}
                className="card-hover bg-white rounded-2xl p-5 border border-slate-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-display font-bold text-navy-900">{vehicle.model}</h4>
                    <p className="text-sm text-slate-500">{vehicle.km} km</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      vehicle.condition.startsWith('A')
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    Nota {vehicle.condition}
                  </span>
                </div>
                <p className="text-2xl font-bold text-navy-800">
                  R$ {vehicle.price.toLocaleString('pt-BR')}
                </p>
                {vehicle.financing && (
                  <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                    Financiamento disponível
                  </span>
                )}
                <button
                  type="button"
                  className="mt-4 w-full py-2.5 text-sm font-semibold text-navy-800 border-2 border-navy-800 rounded-xl hover:bg-navy-800 hover:text-white transition-colors"
                >
                  Ver detalhes
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-white">Próximo leilão online</h3>
            <p className="text-slate-300 text-sm mt-1">15 de junho · 14h · 32 veículos disponíveis</p>
          </div>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all whitespace-nowrap"
          >
            Inscrever-se no leilão
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
