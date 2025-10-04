import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useUser = create(persist((set) => ({
  user: null,
  orders: [],
  login: (email) => set({ user: { email, name: email.split('@')[0] } }),
  logout: () => set({ user: null }),
  addOrder: (order) => set(state => ({ orders: [order, ...state.orders] })),
}), { name: 'wow-user' }))

export default useUser
