import aboutImg from '../assets/images/about.jpg'

function AboutPage() {
  return (
    <section className="bg-slate-950/95 py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            {/* About page header with brand story */}
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
              Crafted with care since 2026
            </span>
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              The story behind Cafe Shop
            </h2>
            <p className="max-w-2xl leading-8 text-slate-300">
              Inspired by global coffee culture, Cafe Shop began as a small neighborhood brew bar dedicated to premium beans, community connection, and beautiful coffee moments.
            </p>
            <p className="leading-8 text-slate-400">
              We source award-winning beans, support local farmers, and blend classic techniques with modern recipes. Every drink is served with a friendly smile and a commitment to flavor.
            </p>

            {/* Mission and values cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Mission</p>
                <p className="mt-3 text-white">Elevate every coffee ritual with bold taste and welcoming service.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-emerald-300">Values</p>
                <p className="mt-3 text-white">Sustainability, quality, and a curated experience for every guest.</p>
              </div>
            </div>
          </div>

          {/* About page hero image */}
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/70 p-1">
            <img src={aboutImg} alt="Coffee shop interior" className="h-full w-full rounded-[1.75rem] object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage
