import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { carSchema } from '../schemas'
import { query } from '../db'

const carsResponseSchema = z.object({
  cars: z.array(carSchema),
  //   nextCursor: z.string().nullable(),
})

export const listCars: FastifyPluginAsyncZod = async (app) => {
  app.get(
    '/api/cars',
    {
      schema: {
        summary: 'List cars',
        tags: ['Cars'],
        // querystring: z.object({
        //   limit: z.coerce.number().min(1).max(100).default(20),
        //   cursor: z.string().optional(),
        // }),
        response: {
          200: carsResponseSchema
        },
      },
    },
    async (request, reply) => {
      //   const { limit, cursor } = request.query

      const result = await query<any>("SELECT * FROM `cars`")

      //   const hasMore = result.length > limit
      //   const items = hasMore ? result.slice(0, limit) : result
      //   const nextCursor = hasMore ? items[items.length - 1].id : null

      const cars = result.map((car: any) => ({
        id: car.id,
        model: car.model,
        manufacturer: car.manufacturer,
        year: car.year,
        price: car.price_in_cents / 100,
        status: car.status,
        description: car.description,
        imageUrl: car.image_url
      }))

      return reply.send({
        cars
      })
    },
  )
}