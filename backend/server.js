import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./src/config/prisma.js";
import configurarSwagger from "./src/config/swagger.js";
import filmeRoutes from "./src/routes/filmeRoutes.js";
import usuarioRoutes from "./src/routes/usuarioRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

configurarSwagger(app);

app.use("/filmes", filmeRoutes);
app.use("/usuarios", usuarioRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API de Gerenciamento de Filmes funcionando!"
    });
});

async function iniciarServidor() {
    try {
        await prisma.$connect();

        console.log("Conexão com o Prisma realizada com sucesso!");

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
            console.log(`Swagger: http://localhost:${PORT}/api-docs`);
        });

    } catch (erro) {
        console.error("Erro ao iniciar o servidor:", erro);
    }
}

iniciarServidor();