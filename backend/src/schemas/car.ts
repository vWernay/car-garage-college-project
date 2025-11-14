import z from "zod"

export const carSchema = z.object({
  id: z.number(),
  model: z.string(),
  manufacturer: z.string(),
  year: z.number(),
  price: z.number(),
  status: z.enum(["selling", "sold"]),
  description: z.string(),
  imageUrl: z.string().optional(),
})
