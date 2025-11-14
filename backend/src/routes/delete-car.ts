import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { query, queryOne } from '../db'

export const deleteCar: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    '/api/car/:id',
    {
      schema: {
        summary: 'Delete a car by id',
        tags: ['Cars'],
        params: z.object({
          id: z.coerce.number().int().positive(),
        }),
        response: {
          200: z.object({ message: z.string() }),
          404: z.object({ message: z.string() })
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params

      // Verificar se o carro existe
      const existingCar = await queryOne<any>(
        'SELECT * FROM cars WHERE id = ? LIMIT 1',
        [id]
      )

      if (!existingCar) {
        return reply.status(404).send({ message: 'Carro não encontrado' })
      }

      // Deletar o carro
      await query('DELETE FROM cars WHERE id = ?', [id])

      return reply.send({ message: 'Carro excluído com sucesso' })
    },
  )
}
