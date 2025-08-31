import { prisma } from "@/lib/prisma";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { BadRequestError } from "../_errors/bad-request-error";

export async function EditUser(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().put('/edit-user', {
        schema: {
            tags: ['Users'],
            summary: 'Edit user',
            body: z.object({
                id: z.string().uuid(),
                name: z.string().optional(),
                email: z.string().email().optional(),
            })
        }
    }, async (request, reply) => {
        const { id, name, email } = request.body

        const userExists = await prisma.users.findUnique({
            where: {
                id
            }
        })

        if (!userExists) {
            throw new BadRequestError("user not found")
        }

        try {

            const updatedUser = await prisma.users.update({
                where: {
                    id
                },
                data: {
                    name,
                    email,
                }
            })

            return reply.status(200).send({ updatedUser })
        } catch {
            return reply.status(500).send()
        }
    })
}