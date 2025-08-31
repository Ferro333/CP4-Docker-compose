import { FastifyInstance } from "fastify";
import { CreateUser } from "./routes/users/create-user";
import { EditUser } from "./routes/users/edit-user";
import { DeleteUser } from "./routes/users/delete-user";
import { GetUser } from "./routes/users/get-user";
import { GetAllUsers } from "./routes/users/get-all-users";


export async function appRoutes(app: FastifyInstance) {
    CreateUser(app)
    EditUser(app)
    DeleteUser(app)
    GetUser(app)
    GetAllUsers(app)
}