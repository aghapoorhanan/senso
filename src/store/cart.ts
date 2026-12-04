import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Cart = {
  quantities: Record<string, number>
  add: (id: string) => void
  setQuantity: (id: string, value: number) => void
  clear: () => void
}

export const useCart = create<Cart>()(persist((set) => ({
  quantities: {},
  add: (id) => set(({ quantities }) => ({
    quantities: { ...quantities, [id]: Math.min((quantities[id] ?? 0) + 1, 25) },
  })),
  setQuantity: (id, value) => set(({ quantities }) => {
    const next = { ...quantities }
    if (value > 0) next[id] = Math.min(value, 25)
    else delete next[id]
    return { quantities: next }
  }),
  clear: () => set({ quantities: {} }),
}), { name: 'senso-cart-v1', partialize: ({ quantities }) => ({ quantities }) }))
