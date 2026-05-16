import React from 'react'
import { useCart } from '../context/CartContext'

export default function Header({ navigate }:{navigate:(p:string)=>void}){
  const { items } = useCart()
  const count = items.reduce((s,i)=>s+i.qty,0)
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-2xl font-bold text-indigo-600 cursor-pointer" onClick={()=>navigate('/')}>ShopSphere</div>
          <div className="hidden sm:block">
            <input type="search" placeholder="Search products" className="px-3 py-2 border rounded-md w-72 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </div>
        </div>

        <nav className="flex items-center space-x-4">
          <button onClick={()=>navigate('/')} className="text-sm text-gray-700 hover:text-indigo-600">Home</button>
          <button onClick={()=>navigate('/cart')} className="text-sm text-gray-700 hover:text-indigo-600">Cart ({count})</button>
          <button onClick={()=>navigate('/auth')} className="text-sm px-3 py-1 border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-50">Sign In</button>
        </nav>
      </div>
    </header>
  )
}
