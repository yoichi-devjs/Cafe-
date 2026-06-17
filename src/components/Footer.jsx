function Footer() {
  return (
    <footer className="bg-slate-950/95 border-t border-slate-800 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            {/* Brand summary and description text */}
            <h2 className="text-lg font-semibold text-slate-100">Cafe Shop</h2>
            <p className="mt-3 max-w-md leading-7 text-slate-400">
              A modern coffee destination with premium blends, handcrafted drinks, and community-first experiences.
            </p>
          </div>

          <div>
            {/* Location and hours section */}
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Visit Us</h3>
            <p className="mt-3 text-sm leading-7">123 Brew Lane, Greenfield City</p>
            <p className="text-sm leading-7">Open daily 7am – 9pm</p>
          </div>

          <div>
            {/* Contact details for the cafe */}
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">Connect</h3>
            <p className="mt-3 text-sm leading-7">hello@cafeshop.com</p>
            <p className="text-sm leading-7">+1 (555) 987-6543</p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-4 text-sm text-slate-500">
          © 2026 Cafe Shop. Inspired by premium coffee culture.
        </div>
      </div>
    </footer>
  )
}

export default Footer
