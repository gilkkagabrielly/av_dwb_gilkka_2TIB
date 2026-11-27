import prisma from "./src/config/prisma.js";

async function testarConexao() {
    try {
        await prisma.$connect();

        console.log("Conexão com o Prisma realizada com sucesso!");

        const filmes = await prisma.filme.findMany();
        const usuarios = await prisma.usuario.count();

        console.log("Filmes:", filmes);
        console.log("Quantidade de usuários:", usuarios);

    } catch (erro) {
        console.error("Erro na conexão:", erro);
    } finally {
        await prisma.$disconnect();
    }
}

testarConexao();