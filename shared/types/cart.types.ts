// Cart types will be defined here
export interface Cart {
  id: string
  userId: string
  items: CartItem[]
  total: number
  updatedAt: Date
}

export interface CartItem {
  productId: string
  productName: string
  productImage: string
  quantity: number
  price: number
  subtotal: number
}
