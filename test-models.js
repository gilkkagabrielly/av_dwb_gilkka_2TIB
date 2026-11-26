
import sequelize from "./config/database.js";
import Filme from "./models/Filme.js";
import Usuario from "./models/Usuario.js";

async function testarModels() {
    try {
        await sequelize.sync();

        console.log("Tabelas criadas com sucesso!");
        console.log("Filmes:", Filme.tableName);
        console.log("Usuários:", Usuario.tableName);

    } catch (erro) {
        console.error("Erro ao criar tabelas:", erro.message);

    } finally {
        await sequelize.close();
    }
}

testarModels();
