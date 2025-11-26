import { Routes, Route } from 'react-router-dom'
import HomePage from '@/pages/Home'
import ProductsPage from '@/pages/Products'
import ProductDetailPage from '@/pages/ProductDetail'
import CartPage from '@/pages/Cart'
import CheckoutPage from '@/pages/Checkout'
import AuthPage from '@/pages/Auth'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/auth" element={<AuthPage />} />
    </Routes>
  )
}

export default AppRoutes
