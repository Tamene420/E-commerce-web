import React from 'react'
import { Link } from 'react-router-dom'
import RatingStars from './RatingStars'
import WishlistButton from './WishlistButton'
import useCartStore from '../store/cartStore'

export default function ProductCard({ product, onQuickView }){
  const add = useCartStore(s=>s.add)
  return (
    <div className="group bg-white dark:bg-neutral-900 border rounded-xl p-4 hover:-translate-y-0.5 transition will-change-transform">
      <div className="relative aspect-square rounded-lg overflow-hidden zoom-container">
        <Link to={`/product/${product.id}`} className="absolute inset-0 block"
        >
          <img src={product.image} alt={product.title} className="w-full h-full object-cover cursor-pointer" />
        </Link>
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <WishlistButton id={product.id} />
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <Link to={`/product/${product.id}`} className="line-clamp-2 font-medium hover:text-sky-600">
          {product.title}
        </Link>
        <RatingStars value={product.rating?.rate || 4} />
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">${product.price.toFixed(2)}</div>
          <div className="flex gap-2">
            <button onClick={()=>onQuickView(product)} className="px-3 py-1.5 text-sm rounded-md border hover:bg-neutral-50 dark:hover:bg-neutral-800">Quick view</button>
            <button onClick={()=>add(product)} className="px-3 py-1.5 text-sm rounded-md bg-sky-600 text-white hover:bg-sky-500">Add</button>
          </div>
        </div>
      </div>
    </div>
  )
}
