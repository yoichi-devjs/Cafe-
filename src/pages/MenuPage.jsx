const menuItems = [
  {
    title: 'Caramel Macchiato',
    description: 'Espresso with steamed milk, vanilla syrup, and caramel drizzle.',
    price: '$5.50',
  },
  {
    title: 'Cold Brew',
    description: 'Slow-steeped coffee served over ice for a smooth finish.',
    price: '$4.75',
  },
  {
    title: 'Signature Matcha',
    description: 'Stone-ground green tea with milk and honey for a creamy sip.',
    price: '$5.25',
  },
  {
    title: 'Vanilla Latte',
    description: 'A classic espresso latte dressed in sweet vanilla notes.',
    price: '$5.00',
  },
  {
    title: 'Mocha Delight',
    description: 'Rich chocolate blended with espresso and silky steamed milk.',
    price: '$5.95',
  },
  {
    title: 'Oat Milk Flat White',
    description: 'Smooth microfoam atop espresso with a creamy oat milk twist.',
    price: '$5.80',
  },
]

import menuImg from '../assets/images/menu.jpg'

function MenuPage() {
  return (
    <section className="bg-slate-950/95 py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          {/* Menu page introduction */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm uppercase tracking-[0.22em] text-emerald-200">
            Crafted beverages
          </span>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Menu highlights</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Find your next favorite drink from our featured handcrafted coffee and tea selections.
          </p>
        </div>

        {/* Menu cards rendered from the menuItems array */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <article key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 transition hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-slate-900">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300">{item.price}</span>
              </div>
              <p className="mt-4 leading-7 text-slate-400">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950/70 via-slate-900/80 to-slate-950/70 p-8 text-center shadow-xl shadow-emerald-500/10">
          <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Seasonal special</p>
          <h3 className="mt-4 text-3xl font-semibold text-white">Coffee flight for two</h3>
          <p className="mt-3 max-w-2xl mx-auto leading-8 text-slate-300">
            Enjoy three curated espresso drinks with tasting notes and paired sweet bites made for sharing.
          </p>
        </div>
        <div className="mt-8">
          <img src={menuImg} alt="Menu spread" className="mx-auto w-full max-w-4xl rounded-2xl object-cover shadow-lg" />
        </div>
      </div>
    </section>
  )
}

export default MenuPage
