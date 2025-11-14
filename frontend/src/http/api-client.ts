const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function apiClient<T = any>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const headers = options?.body
      ? { 'Content-Type': 'application/json', ...options.headers }
      : options?.headers
    const response = await fetch(url, {
      ...options,
      headers
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new ApiError(
        errorData.message || 'Erro na requisição',
        response.status,
        errorData
      )
    }

    // Para DELETE que pode não retornar conteúdo
    if (response.status === 204) {
      return {} as T
    }

    return await response.json()
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    throw new ApiError('Erro de conexão com o servidor', 500)
  }
}
