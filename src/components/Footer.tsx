export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/logo-marca.png" alt="LOCAR+" className="h-10 w-10 object-contain" />
              <span className="font-display font-bold text-xl text-white">
                LOCAR<span className="text-orange-500">+</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Locadora de veículos com credibilidade, frota renovada e repasse transparente.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#servicos" className="hover:text-orange-400 transition-colors">Locação</a></li>
              <li><a href="#experiencias" className="hover:text-orange-400 transition-colors">Pet friendly</a></li>
              <li><a href="#frota" className="hover:text-orange-400 transition-colors">Triagem de frota</a></li>
              <li><a href="#leilao" className="hover:text-orange-400 transition-colors">Leilão & repasse</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Parceiros</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#leilao" className="hover:text-orange-400 transition-colors">Garagens</a></li>
              <li><a href="#leilao" className="hover:text-orange-400 transition-colors">Terceiros</a></li>
              <li><a href="#leilao" className="hover:text-orange-400 transition-colors">Financiamento</a></li>
              <li><a href="#contato" className="hover:text-orange-400 transition-colors">Seja parceiro</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Redes sociais</h4>
            <div className="flex gap-3">
              {['Instagram', 'Facebook', 'LinkedIn', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-navy-800 hover:bg-orange-500 flex items-center justify-center transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-bold text-white">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} LOCAR+. Todos os direitos reservados.</p>
          <p className="text-orange-400 font-medium">Sua jornada começa aqui</p>
        </div>
      </div>
    </footer>
  )
}
