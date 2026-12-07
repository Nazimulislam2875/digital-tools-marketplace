const tagStyles = {
  'best-seller': 'bg-amber-100 text-amber-700',
  popular: 'bg-indigo-100 text-violet-700',
  new: 'bg-emerald-100 text-emerald-700',
}

const periodLabels = {
  'one-time': '/One-Time',
  monthly: '/Mo',
  yearly: '/Year',
}

function ProductCard({ product, onBuyNow, isInCart }) {
  const { name, description, price, period, tag, tagType, features, icon } = product

  return (
    <article className="card h-full rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="card-body gap-0 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-100 bg-white">
            <img src={icon} alt="" className="h-7 w-7 object-contain" />
          </span>
          <span className={`badge rounded-full border-0 px-3 py-3 text-[11px] font-medium ${tagStyles[tagType] ?? 'bg-slate-100 text-slate-700'}`}>{tag}</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-6 tracking-tight text-slate-900">{name}</h3>
        <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">{description}</p>

        <p className="mt-3 flex items-baseline gap-0 text-slate-900">
          <span className="text-xl font-bold">${price}</span>
          <span className="text-sm text-slate-500">{periodLabels[period]}</span>
        </p>

        <ul className="mt-3 flex-1 space-y-1.5 text-sm leading-5 text-slate-600">
          {features.map((feature) => <li key={feature} className="flex items-start gap-2"><span className="text-emerald-500" aria-hidden="true">✓</span><span>{feature}</span></li>)}
        </ul>

        <button type="button" onClick={() => onBuyNow(product)} className={`btn mt-3 min-h-10 h-10 w-full rounded-full border-0 bg-gradient-to-r from-violet-700 to-purple-600 px-3 text-sm font-medium text-white hover:from-violet-800 hover:to-purple-700 ${isInCart ? 'ring-2 ring-emerald-300 ring-offset-2' : ''}`}>
          {isInCart ? 'In Cart · Add Again' : 'Buy Now'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
