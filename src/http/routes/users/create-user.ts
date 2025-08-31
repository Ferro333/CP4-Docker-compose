import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { BadRequestError } from "../_errors/bad-request-error";

export async function CreateUser(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post('/create-account', {
        schema: {
            tags: ['Users'],
            summary: "create a new account",
            body: z.object({
                name: z.string(),
                email: z.string().email(),
                password: z.string().min(6),
            })
        }
    }, async (req, reply) => {

        const { name, email, password } = req.body

        const userWithSameEmail = await prisma.users.findUnique({
            where: {
                email
            }
        })

        if (userWithSameEmail) {
            throw new BadRequestError('User with same email already exists')
        }

        const passwordHash = await hash(password, 6)

        await prisma.users.create({
            data: {
                name,
                email,
                password: passwordHash,
            }
        })

        return reply.status(201).send()
    })
}