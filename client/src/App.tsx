import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import CartProvider, { useCart } from './context/CartContext'
import Checkout from './pages/Checkout'
import Auth from './pages/Auth'

type Product = { id: string; name: string; price: number; image?: string; description?: string }

function Home() {
  const [products, setProducts] = useState<Product[]>([])
  useEffect(() => {
    axios.get('/api/products').then(r => setProducts(r.data))
  }, [])

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}

function CartView() {
  const { items, total, clear } = useCart()
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Cart</h2>
      {items.length === 0 ? <p>Cart is empty</p> : (
        <div>
          {items.map(it => (
            <div key={it.id} className="flex justify-between py-2">
              <span>{it.name} x {it.qty}</span>
              <span>₹{it.price * it.qty}</span>
            </div>
          ))}
          <div className="mt-4 font-bold">Total: ₹{total}</div>
          <div className="mt-4">
            <a className="inline-block px-4 py-2 bg-indigo-600 text-white rounded" href="/checkout">Checkout</a>
            <button className="ml-2 px-3 py-2 border rounded" onClick={clear}>Clear</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(location.pathname)
  useEffect(() => {
    const onPop = () => setRoute(location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <CartProvider>
      <Header navigate={(p:string)=>{history.pushState({},'',p); setRoute(p)}} />
      {route === '/' && <Home />}
      {route === '/cart' && <CartView />}
      {route === '/checkout' && <Checkout />}
      {route === '/auth' && <Auth />}
    </CartProvider>
  )
}
