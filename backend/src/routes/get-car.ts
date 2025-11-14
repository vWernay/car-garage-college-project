import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { carSchema } from '../schemas'
import { queryOne } from '../db'

export const getCar: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/api/car/:id',
    {
      schema: {
        summary: 'Get a specific car by id',
        tags: ['Cars'],
        params: z.object({
          id: z.coerce.number().int().positive(),
        }),
        response: {
          200: carSchema,
          404: z.object({ message: z.string() })
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params

      const result = await queryOne<any>("SELECT * FROM `cars` WHERE id = ? LIMIT 1", [id])
      if (!result) {
        return reply.status(404).send({ message: 'Carro não encontrado' })
      }

      const car = {
        id: result.id,
        model: result.model,
        manufacturer: result.manufacturer,
        year: result.year,
        price: result.price_in_cents / 100,
        status: result.status,
        description: result.description,
        imageUrl: result.image_url
      }

      return reply.send(car)
    },
  )
}