
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Navbar from './components/navber'
import Banner from './components/banner'
import Stats from './components/Stats'
import ProductSection from './components/ProductSection'
import Steps from './components/Steps'
import Pricing from './components/Pricing'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import { addUniqueProduct, removeProduct } from './utils/cart'

function App() {
  const [cart, setCart] = useState([])
  const [activeView, setActiveView] = useState('products')

  const handleAddToCart = (product) => {
    if (cart.some((item) => item.id === product.id)) {
      toast.info(`${product.name} is already in your cart.`)
      return
    }

    setCart((currentCart) => addUniqueProduct(currentCart, product))
    toast.success(`${product.name} added to your cart.`)
  }

  const handleRemoveFromCart = (productId) => {
    const removedProduct = cart.find((item) => item.id === productId)
    if (!removedProduct) return

    setCart((currentCart) => removeProduct(currentCart, productId))
    toast.success(`${removedProduct.name} removed from your cart.`)
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.info('Your cart is already empty.')
      return
    }

    setCart([])
    toast.success('Checkout complete. Your cart has been cleared.')
  }

  const handleOpenCart = () => {
    setActiveView('cart')
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar cartCount={cart.length} onCartClick={handleOpenCart} />
      <main>
        <Banner />
        <Stats />
        <ProductSection
          cart={cart}
          activeView={activeView}
          onViewChange={setActiveView}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onCheckout={handleCheckout}
        />
        <Steps />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={2500} newestOnTop closeOnClick pauseOnHover />
    </div>
  )
}

export default App
