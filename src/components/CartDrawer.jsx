import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store/cartStore'
import { Link } from 'react-router-dom'

export default function CartDrawer({ open }){
  const { items, close, setQty, remove, subtotal, shippingEstimate, clear } = useCartStore()
  const total = subtotal() + (items.length? shippingEstimate : 0)
  const confirmRemove = (key) => {
    if (confirm('Remove this item?')) remove(key)
  }
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/40" onClick={close} />
          <motion.aside key="panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 240, damping: 28 }} className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-neutral-900 shadow-xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <button onClick={close} className="rounded-md border px-2 py-1">Close</button>
            </div>
            <div className="flex-1 overflow-auto space-y-4">
              {items.length===0 && <div className="opacity-60">Your cart is empty.</div>}
              {items.map(item => (
                <div key={item.key} className="flex gap-3 border rounded-lg p-3">
                  <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium line-clamp-2">{item.title}</div>
                    {item.variant && <div className="text-xs opacity-70">{item.variant.size} / {item.variant.color}</div>}
                    <div className="flex items-center justify-between mt-2">
                      <div className="font-semibold">${item.price.toFixed(2)}</div>
                      <div className="flex items-center gap-2">
                        <button onClick={()=>setQty(item.key, item.qty-1)} className="w-7 h-7 rounded border">-</button>
                        <div className="w-8 text-center">{item.qty}</div>
                        <button onClick={()=>setQty(item.key, item.qty+1)} className="w-7 h-7 rounded border">+</button>
                        <button onClick={()=>confirmRemove(item.key)} className="ml-2 text-rose-500">Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>${subtotal().toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span>Est. Shipping</span><span>{items.length? `$${shippingEstimate.toFixed(2)}`:'—'}</span></div>
              <div className="flex justify-between font-semibold text-lg"><span>Total</span><span>${total.toFixed(2)}</span></div>
              <div className="flex gap-2 pt-2">
                <Link to="/checkout" onClick={close} className="flex-1 text-center rounded-md bg-sky-600 text-white py-2 hover:bg-sky-500">Checkout</Link>
                <button onClick={clear} className="px-4 rounded-md border">Clear</button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
