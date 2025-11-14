import type { Car } from '@/types'

export interface ListCarsResponse {
  cars: Car[]
}

export interface CreateCarInput {
  model: string
  manufacturer: string
  year: number
  price: number
  status: 'selling' | 'sold'
  description?: string
  imageUrl?: string
}

export interface UpdateCarInput {
  model?: string
  manufacturer?: string
  year?: number
  price?: number
  status?: 'selling' | 'sold'
  description?: string
  imageUrl?: string
}

export interface DeleteCarResponse {
  message: string
}
