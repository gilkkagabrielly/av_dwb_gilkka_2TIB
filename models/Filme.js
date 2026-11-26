
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Filme = sequelize.define("Filme", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    genero: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    ano: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    diretor: {
        type: DataTypes.STRING(150),
        allowNull: false
    }
}, {
    tableName: "filmes",
    timestamps: false
});

export default Filme;
