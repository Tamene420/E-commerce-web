import { create } from 'zustand'
import { getWishlistIds, setWishlistIds } from '../lib/db'

const useWishlist = create((set, get) => ({
  ids: [],
  hydrated: false,
  hydrate: async () => {
    const ids = await getWishlistIds()
    set({ ids, hydrated: true })
  },
  toggle: async (id) => {
    const { ids } = get()
    const next = ids.includes(id) ? ids.filter(x=>x!==id) : [...ids, id]
    set({ ids: next })
    await setWishlistIds(next)
  },
}))

export default useWishlist
