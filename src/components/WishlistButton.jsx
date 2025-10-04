import React from 'react'
import useWishlist from '../store/wishlistStore'

export default function WishlistButton({ id }){
  const { ids, toggle } = useWishlist()
  const active = ids.includes(id)
  return (
    <button onClick={()=>toggle(id)} aria-label="Toggle wishlist" className={`p-2 rounded-full border hover:shadow-glow transition ${active? 'bg-rose-500 text-white border-rose-500':'bg-white dark:bg-neutral-900'}`}>
      {active ? '♥' : '♡'}
    </button>
  )
}
