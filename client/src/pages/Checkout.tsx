import React, { useState } from 'react'
import axios from 'axios'
import { useCart } from '../context/CartContext'

async function loadScript(src:string){
  return new Promise((resolve)=>{
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export default function Checkout(){
  const { items, total, clear } = useCart()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<{orderId:string, message:string}|null>(null)

  const handlePay = async ()=>{
    if(items.length === 0){ alert('Cart is empty'); return }
    setLoading(true)
    try{
      const resp = await axios.post('/api/payments/create-order', { amount: total })
      const order = resp.data
      if(order && order.id && order.key_id){
        const ok = await loadScript('https://checkout.razorpay.com/v1/checkout.js')
        if(!ok){ alert('Failed to load Razorpay SDK'); setLoading(false); return }
        const options: any = {
          key: order.key_id,
          amount: order.amount || total * 100,
          currency: order.currency || 'INR',
          name: 'ShopSphere',
          description: 'Order Payment',
          order_id: order.id,
          handler: function(response:any){
            setSuccess({ orderId: order.id, message: 'Payment successful' })
            clear()
          }
        }
        // @ts-ignore
        const rzp = new window.Razorpay(options)
        rzp.open()
      } else {
        // mock success
        setSuccess({ orderId: order.id || 'mock_123', message: 'Mock payment successful' })
        clear()
      }
    }catch(err:any){
      alert('Payment failed: ' + (err?.message || 'Unknown'))
    }finally{ setLoading(false) }
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      {success ? (
        <div className="bg-green-50 border border-green-200 p-4 rounded">
          <div className="text-green-800 font-semibold">{success.message}</div>
          <div className="text-sm text-green-700">Order ID: {success.orderId}</div>
          <div className="mt-3">
            <a href="/" className="text-indigo-600 hover:underline">Continue shopping</a>
          </div>
        </div>
      ) : items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            {items.map(it => (
              <div key={it.id} className="flex justify-between py-3 border-b last:border-b-0">
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-gray-500">Qty: {it.qty}</div>
                </div>
                <div className="font-bold">₹{it.price * it.qty}</div>
              </div>
            ))}
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="font-semibold">Total</div>
            <div className="text-2xl font-bold mt-2">₹{total}</div>
            <button onClick={handlePay} disabled={loading} className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">{loading ? 'Processing...' : 'Pay Now'}</button>
          </div>
        </div>
      )}
    </div>
  )
}
