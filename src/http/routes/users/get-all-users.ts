import { prisma } from "@/lib/prisma";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function GetAllUsers(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get('/get-all-users', {
        schema: {
            tags: ['Users'],
            summary: 'Get all users'
        }
    }, async (request, reply) => {
        try {
            const users = await prisma.users.findMany()
            return reply.status(200).send(users)
        } catch {
            return reply.status(500)
        }
    })
}