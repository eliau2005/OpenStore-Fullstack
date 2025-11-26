// User types will be defined here
export interface User {
  id: string
  email: string
  displayName?: string
  role: 'user' | 'admin'
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  id: string
  userId: string
  firstName?: string
  lastName?: string
  phone?: string
  address?: Address
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}
