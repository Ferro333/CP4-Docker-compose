import { prisma } from "@/lib/prisma";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export async function GetUser(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get('/get-user/:id', {
        schema: {
            tags: ['Users'],
            summary: 'Get all users',
            params: z.object({
                id: z.string().uuid()
            })
        }
    }, async (request, reply) => {
        try {
            const { id } = request.params

            const user = await prisma.users.findUnique({
                where: {
                    id
                }
            })

            return reply.status(200).send(user)
        } catch {
            return reply.status(500)
        }
    })
}