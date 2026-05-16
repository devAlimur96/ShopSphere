import React, { createContext, useContext, useEffect, useState } from 'react'

type Item = { id: string; name: string; price: number; qty: number }

const CartContext = createContext<any>(null)

export default function CartProvider({ children }:{children:React.ReactNode}){
  const [items, setItems] = useState<Item[]>(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
  })
  useEffect(()=> localStorage.setItem('cart', JSON.stringify(items)), [items])

  const add = (p:any) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === p.id)
      if(existing) return prev.map(i => i.id===p.id?{...i, qty: i.qty+1}:i)
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }]
    })
  }
  const clear = ()=> setItems([])
  const total = items.reduce((s,i)=>s+i.price*i.qty,0)
  return <CartContext.Provider value={{items, add, clear, total}}>{children}</CartContext.Provider>
}

export const useCart = ()=> useContext(CartContext)
