import React from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }:{product:any}){
  const { add } = useCart()
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="h-52 sm:h-44 w-full bg-gray-100 overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">No image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-lg font-bold text-indigo-600">₹{product.price}</div>
          <button onClick={()=>add(product)} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
