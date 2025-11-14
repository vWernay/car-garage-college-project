import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { carSchema } from '../schemas'
import { query } from '../db'

const createCarSchema = z.object({
  model: z.string().min(1, 'Modelo é obrigatório'),
  manufacturer: z.string().min(1, 'Fabricante é obrigatório'),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  price: z.number().positive('Preço deve ser maior que zero'),
  status: z.enum(['selling', 'sold']),
  description: z.string().optional().default(''),
  imageUrl: z.string().url().optional().nullable(),
})

export const createCar: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/api/cars',
    {
      schema: {
        summary: 'Create a new car',
        tags: ['Cars'],
        body: createCarSchema,
        response: {
          201: carSchema,
          400: z.object({ message: z.string() })
        },
      },
    },
    async (request, reply) => {
      const { model, manufacturer, year, price, status, description, imageUrl } = request.body

      const priceInCents = Math.round(price * 100)

      const sql = `
        INSERT INTO cars (model, manufacturer, year, price_in_cents, status, description, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `

      const result = (await query<any>(sql, [
        model,
        manufacturer,
        year,
        priceInCents,
        status,
        description || '',
        imageUrl || null
      ])) as any

      const insertId = result.insertId

      const newCar = await query<any>(
        'SELECT * FROM cars WHERE id = ? LIMIT 1',
        [insertId]
      )

      const car = newCar[0]

      return reply.status(201).send({
        id: car.id,
        model: car.model,
        manufacturer: car.manufacturer,
        year: car.year,
        price: car.price_in_cents / 100,
        status: car.status,
        description: car.description,
        imageUrl: car.image_url
      })
    },
  )
}
