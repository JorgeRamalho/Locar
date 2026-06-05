import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'locacao',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Contato</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 mt-2 mb-4">
              Fale conosco
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Reserve um veículo, cadastre-se no leilão ou torne-se parceiro de repasse.
              Nossa equipe responde em até 2 horas úteis.
            </p>

            <div className="space-y-5">
              {[
                { icon: '📞', label: 'Telefone', value: '0800 123 4567' },
                { icon: '✉️', label: 'E-mail', value: 'contato@locarplus.com.br' },
                { icon: '📍', label: 'Endereço', value: 'Av. das Locadoras, 1500 — São Paulo, SP' },
                { icon: '🕐', label: 'Horário', value: 'Seg–Sáb, 7h às 22h' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="font-semibold text-navy-900">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">Mensagem enviada!</h3>
                <p className="text-slate-500 mt-2">Entraremos em contato em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-800 mb-1.5">Nome</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-800 mb-1.5">Telefone</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-800 mb-1.5">E-mail</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-800 mb-1.5">Interesse</label>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none bg-white"
                  >
                    <option value="locacao">Locação de veículo</option>
                    <option value="leilao">Leilão / Repasse</option>
                    <option value="garagem">Parceria garagem</option>
                    <option value="financiamento">Financiamento</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-800 mb-1.5">Mensagem</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none bg-white resize-none"
                    placeholder="Conte-nos o que precisa..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/30"
                >
                  Enviar mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
