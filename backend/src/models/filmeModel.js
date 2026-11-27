import prisma from "../config/prisma.js";

export function listar() {
    return prisma.filme.findMany();
}

export function consultar(id) {
    return prisma.filme.findUnique({
        where: { id }
    });
}

export function cadastrar(dados) {
    return prisma.filme.create({
        data: dados
    });
}

export function atualizar(id, dados) {
    return prisma.filme.update({
        where: { id },
        data: dados
    });
}

export function excluir(id) {
    return prisma.filme.delete({
        where: { id }
    });
}