import products from '../data/products'
import ProductCard from './ProductCard'
import { getCartTotals } from '../utils/cart'

const formatPrice = (price) => `$${price.toFixed(2)}`

function ProductSection({ cart, activeView, onViewChange, onAddToCart, onRemoveFromCart, onCheckout }) {
  const totals = getCartTotals(cart)

  return (
    <section id="products" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Discover DigiTools</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Good tools make good work easier.</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">Explore practical digital products for creating, planning, and sharing your next idea.</p>
        </div>

        <div className="mt-8 flex justify-center" role="group" aria-label="Product and cart views">
          <div className="inline-flex rounded-full bg-slate-100 p-1">
            <button
              type="button"
              aria-pressed={activeView === 'products'}
              onClick={() => onViewChange('products')}
              className={`min-w-28 rounded-full px-6 py-2.5 text-sm font-semibold transition ${activeView === 'products' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >Product</button>
            <button
              type="button"
              aria-pressed={activeView === 'cart'}
              onClick={() => onViewChange('cart')}
              className={`min-w-28 rounded-full px-6 py-2.5 text-sm font-semibold transition ${activeView === 'cart' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >Cart</button>
          </div>
        </div>

        {activeView === 'products' ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} onBuyNow={onAddToCart} isInCart={cart.some((item) => item.id === product.id)} />)}
          </div>
        ) : (
          cart.length === 0 ? (
            <div className="mx-auto mt-8 flex min-h-72 max-w-3xl flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-indigo-100 text-indigo-700"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-8 w-8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6M10 20h.01M18 20h.01" /></svg></span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">Your cart is empty</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">Your selected digital tools will appear here. Browse the collection to find something for your next project.</p>
              <button type="button" onClick={() => onViewChange('products')} className="btn btn-primary mt-6 rounded-full border-0 bg-indigo-600 text-white hover:bg-indigo-700">Browse products</button>
              <button type="button" onClick={onCheckout} className="btn btn-ghost mt-2 text-slate-600">Proceed to Checkout</button>
            </div>
          ) : (
            <div className="mx-auto mt-8 grid max-w-4xl gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
              <div className="space-y-4">
                {cart.map((product) => (
                  <article key={product.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-50"><img src={product.icon} alt="" className="h-7 w-7 object-contain" /></span>
                    <div className="min-w-0 flex-1"><h3 className="font-bold text-slate-900">{product.name}</h3><p className="mt-1 text-sm text-slate-500">{formatPrice(product.price)} {product.period === 'one-time' ? 'one-time' : `/${product.period.replace('ly', '')}`}</p></div>
                    <button type="button" onClick={() => onRemoveFromCart(product.id)} className="btn btn-sm rounded-full border border-rose-200 bg-white px-4 text-rose-700 hover:bg-rose-50">Remove</button>
                  </article>
                ))}
              </div>

              <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900">Order summary</h3>
                <p className="mt-1 text-sm text-slate-500">{totals.count} selected {totals.count === 1 ? 'product' : 'products'}</p>
                <dl className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-sm">
                  {totals['one-time'] > 0 && <div className="flex justify-between gap-3"><dt className="text-slate-600">One-time</dt><dd className="font-semibold text-slate-900">{formatPrice(totals['one-time'])}</dd></div>}
                  {totals.monthly > 0 && <div className="flex justify-between gap-3"><dt className="text-slate-600">Monthly</dt><dd className="font-semibold text-slate-900">{formatPrice(totals.monthly)} / month</dd></div>}
                  {totals.yearly > 0 && <div className="flex justify-between gap-3"><dt className="text-slate-600">Yearly</dt><dd className="font-semibold text-slate-900">{formatPrice(totals.yearly)} / year</dd></div>}
                  <div className="flex justify-between gap-3 border-t border-slate-200 pt-3"><dt className="font-bold text-slate-900">Combined listed prices</dt><dd className="font-bold text-slate-900">{formatPrice(totals.listedTotal)}</dd></div>
                </dl>
                <p className="mt-3 text-xs leading-5 text-slate-500">Combined listed prices include different billing periods. This is not a single recurring payment.</p>
                <button type="button" onClick={onCheckout} className="btn btn-primary mt-5 w-full rounded-full border-0 bg-indigo-600 text-white hover:bg-indigo-700">Proceed to Checkout</button>
              </aside>
            </div>
          )
        )}
      </div>
    </section>
  )
}

export default ProductSection
