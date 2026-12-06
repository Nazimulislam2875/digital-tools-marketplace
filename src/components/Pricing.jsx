function Pricing() {
  return (
    <section id="pricing" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Straightforward pricing</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Pay for the tools you choose.</h2>
            <p className="mt-5 leading-7 text-slate-600">Every creator’s toolkit is different. Explore the collection, see clear pricing on each digital product, and choose only what makes sense for your next project.</p>
            <ul className="mt-7 space-y-3 text-sm text-slate-700">
              {['No subscription required to browse', 'Clear product details before you decide', 'Options for independent makers and teams'].map((item) => <li key={item} className="flex items-start gap-3"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700" aria-hidden="true">✓</span>{item}</li>)}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-indigo-700 p-7 text-white shadow-xl shadow-indigo-200 sm:p-10">
            <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full border-[32px] border-white/10" aria-hidden="true" />
            <div className="relative">
              <span className="badge border-0 bg-white/15 text-white">A toolkit that fits your work</span>
              <h3 className="mt-6 text-2xl font-bold sm:text-3xl">Start with what you need.</h3>
              <p className="mt-3 max-w-md leading-7 text-indigo-100">Find your next favorite tool, review its price, and build your digital toolkit at your own pace.</p>
              <a href="#products" className="btn mt-7 rounded-full border-0 bg-white px-6 text-indigo-700 hover:bg-indigo-50">Explore the collection <span aria-hidden="true">→</span></a>
              <p className="mt-4 text-xs text-indigo-200">Individual product pricing is shown with each item.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
