import fastifyCors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import fastify from "fastify";
import { jsonSchemaTransform, serializerCompiler, validatorCompiler, type ZodTypeProvider } from "fastify-type-provider-zod";
import ScalarApiReference from "@scalar/fastify-api-reference"
import { env } from "./env";
import { listCars } from "./routes/list-cars";
import { getCar } from "./routes/get-car";
import { createCar } from "./routes/create-car";
import { updateCar } from "./routes/update-car";
import { deleteCar } from "./routes/delete-car";

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, {
  origin: true,
  methods: ['GET', 'POST', 'DELETE', 'PATCH', 'UPDATE', 'PUT', 'OPTIONS']
})

if (env.NODE_ENV === 'development') {
  app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Car Garage API',
        version: '1.0.0'
      }
    },
    transform: jsonSchemaTransform
  })

  app.register(ScalarApiReference, {
    routePrefix: '/docs'
  })
}

// Registrar rotas
app.register(listCars)
app.register(getCar)
app.register(createCar)
app.register(updateCar)
app.register(deleteCar)

export { app }