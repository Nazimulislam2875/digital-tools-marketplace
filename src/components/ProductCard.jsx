const tagStyles = {
  popular: 'bg-indigo-50 text-indigo-700',
  value: 'bg-emerald-50 text-emerald-700',
  creator: 'bg-fuchsia-50 text-fuchsia-700',
  creative: 'bg-amber-50 text-amber-700',
  team: 'bg-sky-50 text-sky-700',
  bundle: 'bg-violet-50 text-violet-700',
  focus: 'bg-rose-50 text-rose-700',
  new: 'bg-teal-50 text-teal-700',
}

const periodLabels = {
  'one-time': 'one-time',
  monthly: '/ month',
  yearly: '/ year',
}

function ProductCard({ product, onBuyNow, isInCart }) {
  const { name, description, price, period, tag, tagType, features, icon } = product

  return (
    <article className="card h-full border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60">
      <div className="card-body gap-0 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50"><img src={icon} alt="" className="h-7 w-7 object-contain" /></span>
          <span className={`badge border-0 px-3 py-3 text-xs font-semibold ${tagStyles[tagType] ?? 'bg-slate-100 text-slate-700'}`}>{tag}</span>
        </div>

        <h3 className="mt-5 text-lg font-bold text-slate-900 sm:text-xl">{name}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p>

        <div className="mt-5 flex items-baseline gap-1.5 border-b border-slate-100 pb-5">
          <span className="text-3xl font-extrabold tracking-tight text-slate-950">${price}</span>
          <span className="text-sm text-slate-500">{periodLabels[period]}</span>
        </div>

        <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-600">
          {features.map((feature) => <li key={feature} className="flex items-start gap-2.5"><span className="mt-0.5 text-indigo-600" aria-hidden="true">✓</span><span>{feature}</span></li>)}
        </ul>

        <button type="button" onClick={() => onBuyNow(product)} className={`btn mt-6 w-full rounded-full border-0 text-white ${isInCart ? 'bg-emerald-600 hover:bg-emerald-700' : 'btn-primary bg-indigo-600 hover:bg-indigo-700'}`}>{isInCart ? 'In Cart · Add Again' : 'Buy Now'}</button>
      </div>
    </article>
  )
}

export default ProductCard
