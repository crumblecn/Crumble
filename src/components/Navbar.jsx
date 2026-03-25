import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import logoIcon from '../assets/logo/logo-icon.png'

export default function Navbar({ navItems, isOpen, onToggle, onClose, instagramHref }) {
  return (
    <header className="sticky top-0 z-50 section-shell pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/[0.65] bg-white/[0.72] px-4 py-3 shadow-card backdrop-blur md:px-6">
        <a href="#inicio" className="flex items-center gap-3" onClick={onClose}>
          <img src={logoIcon} alt="Crumble" className="h-11 w-auto object-contain logo-shadow" />
          <span className="hidden font-serif text-3xl font-semibold tracking-wide text-truffle sm:block">Crumble</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-mocha hover:text-truffle"
              onClick={onClose}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-mocha hover:text-truffle"
          >
            Instagram
          </a>
          <a href="#contacto" className="primary-button px-5 py-2.5 text-xs uppercase tracking-[0.2em]">
            Hacer pedido
            <ArrowRight size={16} />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cinnamon/[0.15] bg-white/80 text-truffle md:hidden"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/[0.65] bg-white/[0.88] p-4 shadow-card backdrop-blur md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-mocha hover:bg-cream hover:text-truffle"
                  onClick={onClose}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl px-4 py-3 text-sm font-medium text-mocha hover:bg-cream hover:text-truffle"
                onClick={onClose}
              >
                Instagram
              </a>
              <a href="#contacto" className="primary-button mt-2 w-full" onClick={onClose}>
                Hacer pedido
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
