import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const calcSubtotal = items => items.reduce((s,i)=> s + i.price * i.qty, 0)

const useCartStore = create(persist((set, get) => ({
  items: [],
  isOpen: false,
  shippingEstimate: 6.99,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set({ isOpen: !get().isOpen }),
  add: (prod, variant) => set(state => {
    const key = `${prod.id}-${variant?.size||''}-${variant?.color||''}`
    const idx = state.items.findIndex(i=> i.key === key)
    if (idx >= 0) {
      const items = [...state.items]
      items[idx].qty += 1
      return { items, isOpen: true }
    }
    return {
      items: [...state.items, {
        key,
        id: prod.id,
        title: prod.title,
        image: prod.image,
        price: prod.price,
        qty: 1,
        variant,
      }],
      isOpen: true
    }
  }),
  remove: (key) => set(state => ({ items: state.items.filter(i=> i.key!==key) })),
  setQty: (key, qty) => set(state => ({ items: state.items.map(i=> i.key===key? { ...i, qty: Math.max(1, qty)} : i) })),
  clear: () => set({ items: [] }),
  subtotal: () => calcSubtotal(get().items),
}), { name: 'wow-cart' }))

export default useCartStore
