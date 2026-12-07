import shoppingCart from '../../Design/DigiTools/shopping-cart-01.png'

const links = [
  ['Products', '#products'],
  ['Features', '#how-it-works'],
  ['Pricing', '#pricing'],
  ['Testimonials', '#cta'],
  ['FAQ', '#footer'],
]

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="relative z-20 border-b border-slate-100 bg-white">
      <nav className="navbar mx-auto min-h-[72px] max-w-5xl px-4 sm:px-8" aria-label="Main navigation">
        <div className="navbar-start w-auto flex-1">
          <a href="#home" className="text-2xl font-bold tracking-tight text-violet-700 sm:text-3xl" aria-label="DigiTools home">DigiTools</a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium text-slate-800">
            {links.map(([label, href]) => <li key={label}><a href={href} className="px-2 hover:bg-violet-50 hover:text-violet-700">{label}</a></li>)}
          </ul>
        </div>

        <details className="dropdown dropdown-end navbar-end mr-2 w-auto lg:hidden">
          <summary className="btn btn-ghost btn-square btn-sm" aria-label="Open navigation menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true"><path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </summary>
          <ul className="menu dropdown-content z-30 mt-3 w-52 rounded-box border border-slate-100 bg-white p-2 text-sm text-slate-700 shadow-lg">
            {links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
            <li><a href="#pricing">Login</a></li>
          </ul>
        </details>

        <div className="navbar-end w-auto flex-1 gap-2 sm:gap-4">
          <button type="button" onClick={onCartClick} className="indicator inline-flex rounded-lg p-1 hover:bg-violet-50" aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
            {cartCount > 0 && <span className="indicator-item badge badge-xs border-0 bg-violet-700 text-white" aria-hidden="true">{cartCount}</span>}
            <img src={shoppingCart} alt="" className="h-6 w-6 object-contain" />
          </button>
          <a href="#pricing" className="hidden text-sm font-medium text-slate-800 hover:text-violet-700 sm:inline-flex">Login</a>
          <a href="#cta" className="btn btn-primary btn-sm rounded-full border-0 bg-violet-700 px-4 text-white hover:bg-violet-800 sm:px-5">Get Started</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
