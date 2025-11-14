import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { carSchema } from '../schemas'
import { query, queryOne } from '../db'

const updateCarSchema = z.object({
  model: z.string().min(1, 'Modelo é obrigatório').optional(),
  manufacturer: z.string().min(1, 'Fabricante é obrigatório').optional(),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1).optional(),
  price: z.number().positive('Preço deve ser maior que zero').optional(),
  status: z.enum(['selling', 'sold']).optional(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().nullable(),
})

export const updateCar: FastifyPluginAsyncZod = async (app) => {
  app.put(
    '/api/car/:id',
    {
      schema: {
        summary: 'Update a car by id',
        tags: ['Cars'],
        params: z.object({
          id: z.coerce.number().int().positive(),
        }),
        body: updateCarSchema,
        response: {
          200: carSchema,
          400: z.object({ message: z.string() }),
          404: z.object({ message: z.string() })
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params
      const updates = request.body

      // Verificar se o carro existe
      const existingCar = await queryOne<any>(
        'SELECT * FROM cars WHERE id = ? LIMIT 1',
        [id]
      )

      if (!existingCar) {
        return reply.status(404).send({ message: 'Carro não encontrado' })
      }

      // Construir a query de update dinamicamente
      const fields: string[] = []
      const values: any[] = []

      if (updates.model !== undefined) {
        fields.push('model = ?')
        values.push(updates.model)
      }
      if (updates.manufacturer !== undefined) {
        fields.push('manufacturer = ?')
        values.push(updates.manufacturer)
      }
      if (updates.year !== undefined) {
        fields.push('year = ?')
        values.push(updates.year)
      }
      if (updates.price !== undefined) {
        fields.push('price_in_cents = ?')
        values.push(Math.round(updates.price * 100))
      }
      if (updates.status !== undefined) {
        fields.push('status = ?')
        values.push(updates.status)
      }
      if (updates.description !== undefined) {
        fields.push('description = ?')
        values.push(updates.description)
      }
      if (updates.imageUrl !== undefined) {
        fields.push('image_url = ?')
        values.push(updates.imageUrl)
      }

      if (fields.length === 0) {
        return reply.status(400).send({ message: 'Nenhum campo para atualizar' })
      }

      values.push(id)

      const sql = `UPDATE cars SET ${fields.join(', ')} WHERE id = ?`
      await query(sql, values)

      // Buscar o carro atualizado
      const updatedCar = await queryOne<any>(
        'SELECT * FROM cars WHERE id = ? LIMIT 1',
        [id]
      )

      return reply.send({
        id: updatedCar.id,
        model: updatedCar.model,
        manufacturer: updatedCar.manufacturer,
        year: updatedCar.year,
        price: updatedCar.price_in_cents / 100,
        status: updatedCar.status,
        description: updatedCar.description,
        imageUrl: updatedCar.image_url
      })
    },
  )
}
