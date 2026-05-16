import React, { useState } from 'react'

export default function Auth(){
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e:React.FormEvent)=>{
    e.preventDefault()
    // simple mock
    if(!email || !password){ alert('Please fill email and password'); return }
    alert(`${isSignUp ? 'Signed up' : 'Signed in'} with ${email}`)
    setEmail('')
    setPassword('')
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">{isSignUp? 'Create an account' : 'Sign in to ShopSphere'}</h2>
        <p className="text-sm text-gray-500 mb-6">{isSignUp ? 'Join us — it takes a minute.' : 'Welcome back — please enter your details.'}</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </div>
          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">{isSignUp ? 'Sign Up' : 'Sign In'}</button>
            <button type="button" onClick={()=>setIsSignUp(s=>!s)} className="text-sm text-indigo-600 hover:underline">{isSignUp ? 'Have an account? Sign In' : 'New here? Create account'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
