import heroImg from '../assets/images/hero.jpg'

function HomePage() {
  return (
    <section className="bg-slate-950/95 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            {/* Hero message for brand positioning */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
              Premium coffee culture with a global craft approach
            </div>
            <div className="space-y-6">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                CAFE SHOP
                <span className="block text-emerald-300 mt-4 text-3xl font-medium">A Starbucks-inspired coffee destination</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Discover bold espresso, hand-poured matcha, creamy cold brews, and a relaxing space designed for every coffee moment.
              </p>
            </div>

            {/* Action buttons for conversions */}
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                Order Online
              </button>
              <button className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-300 hover:text-white">
                Learn More
              </button>
            </div>

            {/* Quick product highlights */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Signature</p>
                <p className="mt-3 text-3xl font-semibold text-white">Café Latte</p>
                <p className="mt-2 text-slate-400">Smooth espresso layered with velvety steamed milk and a creamy foam cap.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Featured</p>
                <p className="mt-3 text-3xl font-semibold text-white">Matcha Fizz</p>
                <p className="mt-2 text-slate-400">A bright green tea sparkling creation with coconut cream and bold citrus notes.</p>
              </div>
            </div>
          </div>

          {/* Hero image for brand atmosphere */}
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-transparent blur-2xl" />
            <img src={heroImg} alt="Barista pouring coffee" className="relative mx-auto h-[520px] w-full max-w-xl rounded-[2rem] object-cover shadow-2xl shadow-emerald-500/20" />
          </div>
        </div>
      </div>

      {/* Feature cards for cafe strengths */}
      <div className="bg-slate-950/90 border-t border-slate-800 py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Our roast</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Ethically sourced beans</h3>
              <p className="mt-3 leading-7 text-slate-400">Every batch is selected from trusted growers with a focus on sustainability and quality.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Our space</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Warm, community-first design</h3>
              <p className="mt-3 leading-7 text-slate-400">Enjoy modern seating, natural wood accents, and a peaceful atmosphere for work or relaxation.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Our drinks</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">Crafted for every taste</h3>
              <p className="mt-3 leading-7 text-slate-400">From rich espressos to creamy cold brew, our menu blends classic favorites with seasonal favorites.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomePage
