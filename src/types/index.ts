// ---------- Auth ----------
export type UserRole = 'admin' | 'user'

export interface AuthUser {
  email: string
  name: string
  role: UserRole
  avatar: string
}

// ---------- Product (shape returned by dummyjson.com/products) ----------
export interface ProductDimensions {
  width: number
  height: number
  depth: number
}

export interface ProductReview {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface ProductMeta {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand?: string
  sku: string
  weight: number
  dimensions: ProductDimensions
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: ProductReview[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: ProductMeta
  images: string[]
  thumbnail: string
}

export interface ProductsApiResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

// ---------- App-level derived state ----------
export type PublishStatus = 'published' | 'hidden'

export interface ProductWithStatus extends Product {
  status: PublishStatus
}

export type SortField = 'title' | 'price' | 'rating' | ''
export type SortDirection = 'asc' | 'desc'

export interface ProductFilters {
  search: string
  categories: string[]
  rating: number
  sort: SortField
  direction: SortDirection
  page: number
}

export interface ColumnConfig {
  key: string
  label: string
  visible: boolean
  order: number
}

// ---------- UI ----------
export type Theme = 'light' | 'dark'

export interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}
