import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Carregar variáveis de ambiente
dotenv.config();

export const transporter = nodemailer.createTransport({
    host: "smtp.hostinger.com",
    port: 465, // Você pode usar 465 para SSL, mas o recomendado é 587 para TLS
    secure: true, // Se você estiver usando a porta 587 com TLS, use `false`
    auth: {
        user: process.env.EMAIL_USER, // Seu e-mail completo (ex: seu-email@dominio.com)
        pass: process.env.EMAIL_PASS, // A senha do e-mail
    },
});