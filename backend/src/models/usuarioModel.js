import prisma from "../config/prisma.js";

export function buscarPorEmail(email) {
    return prisma.usuario.findUnique({
        where: { email }
    });
}

export function cadastrar(dados) {
    return prisma.usuario.create({
        data: dados
    });
}