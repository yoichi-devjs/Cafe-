import { useState } from 'react'

function Header({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-slate-950/90 backdrop-blur sticky top-0 z-20 border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between gap-6">
        <div>
          {/* Brand mark and title for the cafe landing page */}
          <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-[0.2em] uppercase text-emerald-300">
            <span className="h-9 w-9 rounded-full bg-emerald-500/15 border border-emerald-300/30 flex items-center justify-center text-sm">
              C
            </span>
            Cafe Shop
          </span>
        </div>

        {/* Page navigation buttons for desktop screens */}
        <nav className="hidden md:flex items-center gap-8 text-slate-300">
          <button className={activePage === 'home' ? 'text-emerald-300 font-semibold' : 'hover:text-white'} onClick={() => onNavigate('home')}>
            Home
          </button>
          <button className={activePage === 'about' ? 'text-emerald-300 font-semibold' : 'hover:text-white'} onClick={() => onNavigate('about')}>
            About
          </button>
          <button className={activePage === 'menu' ? 'text-emerald-300 font-semibold' : 'hover:text-white'} onClick={() => onNavigate('menu')}>
            Menu
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <button aria-label="Toggle menu" onClick={() => setMobileOpen((s) => !s)} className="inline-flex items-center justify-center rounded-full bg-emerald-500 p-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-950/95 border-t border-slate-800">
          <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3">
            <button className={activePage === 'home' ? 'text-emerald-300 font-semibold text-left' : 'text-slate-300 text-left'} onClick={() => { onNavigate('home'); setMobileOpen(false) }}>
              Home
            </button>
            <button className={activePage === 'about' ? 'text-emerald-300 font-semibold text-left' : 'text-slate-300 text-left'} onClick={() => { onNavigate('about'); setMobileOpen(false) }}>
              About
            </button>
            <button className={activePage === 'menu' ? 'text-emerald-300 font-semibold text-left' : 'text-slate-300 text-left'} onClick={() => { onNavigate('menu'); setMobileOpen(false) }}>
              Menu
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
