import shoppingCart from '../assets/products/shopping-cart.png'

const links = [
  ['Products', '#products'],
  ['How it works', '#how-it-works'],
  ['Pricing', '#pricing'],
  ['About', '#footer'],
]

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav className="navbar mx-auto min-h-16 max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="navbar-start w-auto flex-1">
          <a href="#home" className="text-xl font-extrabold tracking-tight text-indigo-700 sm:text-2xl" aria-label="DigiTools home">
            Digi<span className="text-slate-900">Tools</span><span className="text-indigo-500">.</span>
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium text-slate-600">
            {links.map(([label, href]) => <li key={label}><a href={href} className="hover:text-indigo-700">{label}</a></li>)}
          </ul>
        </div>

        <details className="dropdown dropdown-end navbar-end mr-2 w-auto lg:hidden">
          <summary className="btn btn-ghost btn-square btn-sm" aria-label="Open navigation menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </summary>
          <ul className="menu dropdown-content z-30 mt-3 w-52 rounded-box border border-slate-100 bg-white p-2 text-sm text-slate-700 shadow-lg">
            {links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
          </ul>
        </details>

        <div className="navbar-end w-auto flex-1 gap-3 sm:gap-5">
          <a href="#products" className="btn btn-primary btn-sm rounded-full border-0 bg-indigo-600 px-3 text-white hover:bg-indigo-700 sm:px-5"><span className="sm:hidden">Start</span><span className="hidden sm:inline">Get started</span></a>
          <button type="button" onClick={onCartClick} className="indicator inline-flex rounded-lg p-1 hover:bg-indigo-50" aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
            <span className="indicator-item badge badge-xs border-0 bg-indigo-600 text-white" aria-hidden="true">{cartCount}</span>
            <img src={shoppingCart} alt="" className="h-6 w-6 object-contain" />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
