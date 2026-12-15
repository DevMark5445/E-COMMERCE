import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/NavBar.jsx'
import './App.css'

const Router = window.location.protocol === 'file:' ? HashRouter : BrowserRouter

const pages = [
  { path: '/', title: 'Welcome to ShopHub', description: 'Discover products chosen for you.' },
  { path: '/shop', title: 'Shop', description: 'Browse our latest products and collections.' },
  { path: '/cart', title: 'Your Cart', description: 'Review the items you are ready to purchase.' },
  { path: '/wishlist', title: 'Your Wishlist', description: 'Keep track of products you love.' },
  { path: '/account', title: 'Your Account', description: 'Manage your orders, profile, and preferences.' },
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
    <Router>
      <Navbar />
      <Routes>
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
  )
}

export default App
