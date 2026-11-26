
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/database.js";

import filmeRoutes from "./routes/filmeRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/filmes", filmeRoutes);
app.use("/usuarios", usuarioRoutes);

app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API de Gerenciamento de Filmes funcionando!"
    });
});

async function iniciarServidor() {
    try {
        await sequelize.authenticate();

        console.log("Conexão com o banco realizada com sucesso!");

        await sequelize.sync();

        console.log("Tabelas sincronizadas com sucesso!");

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (erro) {
        console.error("Erro ao iniciar o servidor:", erro);
    }
}

iniciarServidor();
