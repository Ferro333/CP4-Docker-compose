import { prisma } from "@/lib/prisma";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { BadRequestError } from "../_errors/bad-request-error";

export async function DeleteUser(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().delete('/delete-user', {
        schema: {
            tags: ['Users'],
            summary: 'Delete user',
            body: z.object({
                id: z.string().uuid()
            })
        }
    }, async (request, reply) => {
        const { id } = request.body

        const userRole = await prisma.users.findUnique({
            where: {
                id
            }
        })

        const userExists = await prisma.users.findUnique({
            where: {
                id
            }
        })

        if (!userExists) {
            throw new BadRequestError("User not found")
        }

        try {

            const deleteUser = await prisma.users.delete({
                where: {
                    id
                }
            })

            return reply.status(200).send({ deleteUser })
        } catch {
            return reply.status(500).send()
        }
    })
}