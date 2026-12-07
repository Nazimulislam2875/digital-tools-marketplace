import products from '../data/products'
import ProductCard from './ProductCard'
import { getCartTotals } from '../utils/cart'

const formatPrice = (price) => `$${price}`

function ProductSection({ cart, activeView, onViewChange, onAddToCart, onRemoveFromCart, onCheckout }) {
  const totals = getCartTotals(cart)

  return (
    <section id="products" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Premium Digital Tools</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-5 text-slate-500">Choose from our curated collection of premium digital products designed to boost your productivity and creativity.</p>
        </div>

        <div className="mt-4 flex justify-center" role="group" aria-label="Product and cart views">
          <div className="inline-flex rounded-full border border-slate-100 bg-white p-1 shadow-sm">
            <button
              type="button"
              aria-pressed={activeView === 'products'}
              onClick={() => onViewChange('products')}
              className={`min-h-10 rounded-full px-5 text-sm font-medium transition ${activeView === 'products' ? 'bg-gradient-to-r from-violet-700 to-purple-600 text-white shadow-md shadow-violet-200' : 'text-slate-800 hover:text-violet-700'}`}
            >Products</button>
            <button
              type="button"
              aria-pressed={activeView === 'cart'}
              onClick={() => onViewChange('cart')}
              className={`min-h-10 rounded-full px-5 text-sm font-medium transition ${activeView === 'cart' ? 'bg-gradient-to-r from-violet-700 to-purple-600 text-white shadow-md shadow-violet-200' : 'text-slate-800 hover:text-violet-700'}`}
            >Cart ({cart.length})</button>
          </div>
        </div>

        {activeView === 'products' ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} onBuyNow={onAddToCart} isInCart={cart.some((item) => item.id === product.id)} />)}
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-5xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
            <h3 className="mb-4 text-xl font-semibold text-slate-900">Your Cart</h3>
            {cart.length === 0 ? (
              <div className="flex min-h-52 flex-col items-center justify-center rounded-xl bg-slate-50 px-5 py-8 text-center">
                <p className="text-lg font-semibold text-slate-900">Your cart is empty</p>
                <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">Browse our catalog and select the tools that fit your needs.</p>
                <button type="button" onClick={() => onViewChange('products')} className="btn mt-4 min-h-10 h-10 rounded-full border-0 bg-gradient-to-r from-violet-700 to-purple-600 px-5 text-sm text-white">Browse Products</button>
                <button type="button" onClick={onCheckout} className="mt-2 text-sm text-violet-700 hover:underline">Proceed To Checkout</button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((product) => (
                    <article key={product.id} className="flex min-h-20 flex-col justify-center gap-3 rounded-xl bg-slate-50 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-100 bg-white"><img src={product.icon} alt="" className="h-7 w-7 object-contain" /></span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-slate-900">{product.name}</h4>
                        <p className="mt-0.5 text-sm text-slate-500">{formatPrice(product.price)} {product.period === 'one-time' ? 'One-Time' : product.period === 'monthly' ? '/Mo' : '/Year'}</p>
                      </div>
                      <button type="button" onClick={() => onRemoveFromCart(product.id)} className="self-start text-sm font-medium text-pink-600 hover:text-pink-700 sm:self-center">Remove</button>
                    </article>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                  <span>Total:</span>
                  <strong className="text-xl font-bold text-slate-900">{formatPrice(totals.listedTotal)}</strong>
                </div>
                {(totals['one-time'] > 0 || totals.monthly > 0 || totals.yearly > 0) && (
                  <p className="mt-2 text-right text-xs text-slate-500">
                    {[
                      totals['one-time'] > 0 && `One-Time ${formatPrice(totals['one-time'])}`,
                      totals.monthly > 0 && `Monthly ${formatPrice(totals.monthly)}`,
                      totals.yearly > 0 && `Yearly ${formatPrice(totals.yearly)}`,
                    ].filter(Boolean).join(' · ')}
                  </p>
                )}
                <button type="button" onClick={onCheckout} className="btn mt-4 min-h-11 h-11 w-full rounded-full border-0 bg-gradient-to-r from-violet-700 to-purple-600 text-sm font-medium text-white hover:from-violet-800 hover:to-purple-700">Proceed To Checkout</button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductSection
