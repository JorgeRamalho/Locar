import { useState, useEffect } from 'react'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Locação' },
  { href: '#experiencias', label: 'Experiências' },
  { href: '#frota', label: 'Frota & Triagem' },
  { href: '#leilao', label: 'Leilão & Repasse' },
  { href: '#marca', label: 'Marca' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src="/images/logo-marca.png"
            alt="LOCAR+ logo"
            className="h-10 w-10 object-contain transition-transform group-hover:scale-110"
          />
          <div className="hidden sm:block">
            <span className="font-display font-bold text-xl text-navy-900 tracking-tight">
              LOCAR<span className="text-orange-500">+</span>
            </span>
            <p className="text-[10px] text-navy-700/70 -mt-0.5 tracking-widest uppercase">
              Sua jornada começa aqui
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-navy-800 hover:text-orange-500 transition-colors rounded-lg hover:bg-orange-500/5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-orange-500/30"
          >
            Reservar agora
          </a>
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-navy-800 hover:bg-navy-800/5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden glass border-t border-white/40 px-4 py-4 flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-navy-800 font-medium rounded-lg hover:bg-orange-500/10"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
