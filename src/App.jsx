import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Account from './pages/Account'
import useCartStore from './store/cartStore'
import useWishlist from './store/wishlistStore'

export default function App() {
  const isCartOpen = useCartStore(s => s.isOpen)
  const hydrateWishlist = useWishlist(s=>s.hydrate)
  React.useEffect(()=>{ hydrateWishlist() },[hydrateWishlist])
  return (
    <div className="min-h-screen font-display">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:orderId" element={<OrderConfirmation />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <CartDrawer open={isCartOpen} />
    </div>
  )
}
