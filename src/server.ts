import { app } from "./app";
import fastifyCors from '@fastify/cors'
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler
} from 'fastify-type-provider-zod'
import { appRoutes } from "./http/routes";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import { errorHandler } from "./http/error-handler";

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)
app.register(fastifyCors)

app.register(fastifySwagger, {
    openapi: {
        info: {
            title: "Usuários",
            description: "CRUD Usuários",
            version: "1.0.0"
        },
    },
    transform: jsonSchemaTransform,
})

app.setErrorHandler(errorHandler)

app.register(fastifySwaggerUi, {
    routePrefix: "/docs"
})

app.register(appRoutes)


app.listen({
    host: '0.0.0.0',
    port: 3333,
}).then(() => {
    console.log('HTTP server running on port 3333')
})