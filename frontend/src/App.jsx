import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import AdminProducts from './pages/AdminProducts'
import Wishlist from './pages/Wishlist'
import './App.css'

const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

const pages = [
  { path: '/account', title: 'Your Account', description: 'Manage your orders, profile, and preferences.' },
  { path: '/signin', title: 'Sign In', description: 'Sign in to manage your account and orders.' },
  { path: '/orders', title: 'Your Orders', description: 'View and track your recent orders.' },
]

function Page({ title, description }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 pb-24 sm:px-6 sm:pb-10 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-3 text-base font-medium text-slate-600">{description}</p>
    </main>
  )
}

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:categoryId" element={<Shop />} />
          <Route path="/shop/:categoryId/:subcategoryId" element={<Shop />} />
          <Route path="/shop/:categoryId/:subcategoryId/:typeId" element={<Shop />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/wishlist" element={<Wishlist />} />
          {pages.map(({ path, title, description }) => (
            <Route
              key={path}
              path={path}
              element={<Page title={title} description={description} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Router>
      </WishlistProvider>
    </CartProvider>
  )
}

export default App
