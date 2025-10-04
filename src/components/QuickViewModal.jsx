import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'

export default function QuickViewModal({ open, product, onClose }){
  const add = useCartStore(s=>s.add)
  if(!open || !product) return null
  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="bg-white dark:bg-neutral-900 max-w-2xl w-full rounded-2xl p-6">
          <div className="flex gap-6">
            <img src={product.image} alt={product.title} className="w-48 h-48 object-cover rounded-lg" />
            <div className="flex-1 space-y-3">
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <p className="line-clamp-3 text-sm opacity-80">{product.description}</p>
              <div className="flex items-center justify-between">
                <div className="text-xl font-bold">${product.price}</div>
                <div className="flex gap-2">
                  <button onClick={()=> add(product)} className="px-4 py-2 rounded-md bg-sky-600 text-white hover:bg-sky-500">Add to cart</button>
                  <button onClick={onClose} className="px-4 py-2 rounded-md border">Close</button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
