import { useEffect, useRef, useState } from 'react'
import type { Product } from '@/types'

export interface RealtimeEvent {
  id: string
  productId: number
  productTitle: string
  field: 'stock' | 'price'
  previousValue: number
  newValue: number
  timestamp: number
}

/**
 * Bonus requirement: "Real-Time Updates" simulated via polling.
 * Every `intervalMs`, randomly mutates one product's stock or price
 * client-side and emits an event describing the change. A real backend
 * would push this over a WebSocket; here we simulate the cadence and
 * data shape so the UI behaves identically either way.
 */
export function useRealtimeSimulation(
  products: Product[],
  enabled: boolean,
  intervalMs = 8000
): { events: RealtimeEvent[]; liveProducts: Product[] } {
  const [liveProducts, setLiveProducts] = useState<Product[]>(products)
  const [events, setEvents] = useState<RealtimeEvent[]>([])
  const productsRef = useRef(products)

  useEffect(() => {
    productsRef.current = products
    setLiveProducts(products)
  }, [products])

  useEffect(() => {
    if (!enabled || productsRef.current.length === 0) return

    const timer = setInterval(() => {
      const current = productsRef.current
      const target = current[Math.floor(Math.random() * current.length)]
      const field: 'stock' | 'price' = Math.random() > 0.5 ? 'stock' : 'price'
      const previousValue = target[field]
      const delta = field === 'stock' ? Math.floor(Math.random() * 11) - 5 : Number((Math.random() * 4 - 2).toFixed(2))
      const newValue = field === 'stock'
        ? Math.max(0, previousValue + delta)
        : Math.max(0.99, Number((previousValue + delta).toFixed(2)))

      const updated = current.map((p) => (p.id === target.id ? { ...p, [field]: newValue } : p))
      productsRef.current = updated
      setLiveProducts(updated)

      setEvents((prev) =>
        [
          {
            id: `${target.id}-${Date.now()}`,
            productId: target.id,
            productTitle: target.title,
            field,
            previousValue,
            newValue,
            timestamp: Date.now(),
          },
          ...prev,
        ].slice(0, 8)
      )
    }, intervalMs)

    return () => clearInterval(timer)
  }, [enabled, intervalMs])

  return { events, liveProducts }
}
