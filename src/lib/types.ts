export interface Product {
  id: number
  name: string
  description: string
  originalPrice: number
  currentPrice: number
  discount: number
  inStock: boolean
  features: string[]
}

export interface User {
  id: string
  email: string
  name?: string
}

export interface Favorite {
  id: number
  userId: number
  songName: string
  createdAt: Date
}

export interface AuthFormInputs {
  email: string
  password: string
  name?: string
}