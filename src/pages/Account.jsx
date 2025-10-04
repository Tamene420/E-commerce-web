import React from 'react'
import useUser from '../store/userStore'
import useWishlist from '../store/wishlistStore'
import useCartStore from '../store/cartStore'
import { fetchProducts } from '../api/products'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Account(){
  const { user, login, logout, orders } = useUser()
  const { ids, toggle, hydrated } = useWishlist()
  const add = useCartStore(s=>s.add)
  const [email, setEmail] = React.useState('')
  const [wlProducts, setWlProducts] = React.useState([])

  React.useEffect(()=>{
    (async ()=>{
      if (!hydrated) return
      if(ids.length===0){ setWlProducts([]); return }
      const all = await fetchProducts()
      setWlProducts(all.filter(p=> ids.includes(p.id)))
    })()
  },[ids, hydrated])

  if(!user){
    return (
      <div className="max-w-md mx-auto space-y-4">
        <h1 className="text-2xl font-bold">Account</h1>
        <p className="opacity-80">Login to view your orders and wishlist.</p>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-md border p-2 bg-transparent" />
        <button onClick={()=> {
          const ok = /\S+@\S+\.\S+/.test(email)
          if(!ok){ toast.error('Please enter a valid email'); return }
          login(email)
        }} className="w-full rounded-md bg-sky-600 text-white py-2">Login</button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
          <div className="opacity-70 text-sm">{user.email}</div>
        </div>
        <button onClick={logout} className="rounded-md border px-4 py-2">Logout</button>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-3">Order History</h2>
        {orders.length===0 && <div className="opacity-70">No orders yet. <Link to="/" className="text-sky-600">Start shopping</Link>.</div>}
        <div className="space-y-3">
          {orders.map(o=> (
            <div key={o.id} className="border rounded-lg p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold">Order #{o.id}</div>
                <div className="text-sm opacity-70">{new Date(o.date).toLocaleString()}</div>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-sm opacity-80">{o.items.length} items</div>
                <div className="font-semibold">${o.total.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Wishlist</h2>
        {ids.length===0 && <div className="opacity-70">Your wishlist is empty.</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wlProducts.map(p=> (
            <div key={p.id} className="border rounded-lg p-3">
              <Link to={`/product/${p.id}`} className="block">
                <img src={p.image} alt={p.title} className="w-full h-36 object-cover rounded" />
                <div className="mt-2 font-medium line-clamp-2">{p.title}</div>
              </Link>
              <div className="mt-2 flex items-center justify-between">
                <div className="font-semibold">${p.price.toFixed(2)}</div>
                <div className="flex gap-2">
                  <button onClick={()=> add(p)} className="rounded-md bg-sky-600 text-white px-3 py-1.5 text-sm">Add</button>
                  <button onClick={()=> toggle(p.id)} className="rounded-md border px-3 py-1.5 text-sm">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
