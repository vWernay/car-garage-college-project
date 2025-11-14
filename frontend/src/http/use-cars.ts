import { useState, useEffect } from 'react'
import type { Car } from '@/types'
import { apiClient, ApiError } from './api-client'
import type {
  ListCarsResponse,
  CreateCarInput,
  UpdateCarInput,
  DeleteCarResponse,
} from './schemas'

// Hook para listar todos os carros
export function useCars() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCars = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await apiClient<ListCarsResponse>('/api/cars')
      setCars(data.cars)
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Erro ao carregar carros')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [])

  return { cars, loading, error, refetch: fetchCars }
}

// Hook para buscar um carro específico
export function useCar(id: number | string) {
  const [car, setCar] = useState<Car | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCar = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await apiClient<Car>(`/api/car/${id}`)
      setCar(data)
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Erro ao carregar carro')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      fetchCar()
    }
  }, [id])

  return { car, loading, error, refetch: fetchCar }
}

// Hook para criar um carro
export function useCreateCar() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createCar = async (input: CreateCarInput): Promise<Car> => {
    try {
      setLoading(true)
      setError(null)
      const data = await apiClient<Car>('/api/cars', {
        method: 'POST',
        body: JSON.stringify(input),
      })
      return data
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        throw err
      } else {
        const error = new Error('Erro ao criar carro')
        setError(error.message)
        throw error
      }
    } finally {
      setLoading(false)
    }
  }

  return { createCar, loading, error }
}

// Hook para atualizar um carro
export function useUpdateCar() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateCar = async (
    id: number | string,
    input: UpdateCarInput
  ): Promise<Car> => {
    try {
      setLoading(true)
      setError(null)
      const data = await apiClient<Car>(`/api/car/${id}`, {
        method: 'PUT',
        body: JSON.stringify(input),
      })
      return data
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        throw err
      } else {
        const error = new Error('Erro ao atualizar carro')
        setError(error.message)
        throw error
      }
    } finally {
      setLoading(false)
    }
  }

  return { updateCar, loading, error }
}

// Hook para deletar um carro
export function useDeleteCar() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const deleteCar = async (
    id: number | string
  ): Promise<DeleteCarResponse> => {
    try {
      setLoading(true)
      setError(null)
      const data = await apiClient<DeleteCarResponse>(`/api/car/${id}`, {
        method: 'DELETE'
      })
      return data
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        throw err
      } else {
        const error = new Error('Erro ao deletar carro')
        setError(error.message)
        throw error
      }
    } finally {
      setLoading(false)
    }
  }

  return { deleteCar, loading, error }
}
