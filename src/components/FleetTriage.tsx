import { useState } from 'react'

const triageSteps = [
  { step: 1, title: 'Inspeção mecânica', desc: 'Motor, freios, suspensão e elétrica' },
  { step: 2, title: 'Avaliação estética', desc: 'Pintura, lataria, interior e pneus' },
  { step: 3, title: 'Histórico & documentação', desc: 'Multas, sinistros e revisões' },
  { step: 4, title: 'Classificação de frota', desc: 'Locação, repasse ou leilão' },
]

const fleetStatus = [
  { label: 'Novos na frota', count: 48, color: 'bg-emerald-500' },
  { label: 'Em triagem', count: 12, color: 'bg-amber-500' },
  { label: 'Prontos p/ locação', count: 156, color: 'bg-blue-500' },
  { label: 'Repasse/leilão', count: 23, color: 'bg-orange-500' },
]

export default function FleetTriage() {
  const [activeStep, setActiveStep] = useState(1)

  return (
    <section id="frota" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Frota & Triagem</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2 mb-4">
              Triagem profissional de cada veículo
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Todo veículo que entra ou sai da nossa frota passa por um processo rigoroso
              de inspeção. Garantimos qualidade para locação e transparência total no
              repasse para garagens, terceiros e particulares.
            </p>

            <div className="space-y-3 mb-8">
              {triageSteps.map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`w-full text-left flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    activeStep === item.step
                      ? 'border-orange-300 bg-orange-50 shadow-md'
                      : 'border-slate-200 hover:border-orange-200 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      activeStep === item.step
                        ? 'bg-orange-500 text-white'
                        : 'bg-navy-100 text-navy-800'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900">{item.title}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {fleetStatus.map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className={`w-3 h-3 rounded-full ${item.color}`} />
                  <div>
                    <p className="font-bold text-navy-900">{item.count}</p>
                    <p className="text-xs text-slate-500">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/frota-locacao-carros.jpg"
              alt="Frota de veículos disponíveis para locação"
              className="rounded-2xl shadow-2xl w-full h-[420px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 shadow-xl max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-navy-900 text-sm">Checklist digital</p>
                  <p className="text-xs text-slate-500">127 pontos verificados</p>
                </div>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full w-[94%]" />
              </div>
              <p className="text-xs text-slate-500 mt-1.5">94% aprovação na última triagem</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
