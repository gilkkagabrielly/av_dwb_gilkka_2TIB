
import sequelize from "./config/database.js";

async function testarConexao() {
    try {
        await sequelize.authenticate();

        console.log("Conexão com o MySQL realizada com sucesso!");

    } catch (erro) {
        console.error("Erro ao conectar ao banco:", erro.message);

    } finally {
        await sequelize.close();
    }
}

testarConexao();
