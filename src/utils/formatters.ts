export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)

export const formatCompactNumber = (value: number): string =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value)

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

export const capitalize = (str: string): string =>
  str
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

export const stockStatus = (stock: number): { label: string; tone: 'success' | 'warning' | 'danger' } => {
  if (stock === 0) return { label: 'Out of Stock', tone: 'danger' }
  if (stock <= 10) return { label: 'Low Stock', tone: 'warning' }
  return { label: 'In Stock', tone: 'success' }
}

// Deterministic pseudo-random publish assignment so the same product
// always gets the same initial status before any admin override exists.
export const deterministicPublish = (id: number): 'published' | 'hidden' => {
  return id % 10 < 7 ? 'published' : 'hidden'
}
