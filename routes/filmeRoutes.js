
import express from "express";

import {
    listarFilmes,
    consultarFilme,
    cadastrarFilme,
    atualizarFilme,
    excluirFilme
} from "../controllers/filmeController.js";

import autenticar from "../middleware/auth.js";

const router = express.Router();

router.get("/", autenticar, listarFilmes);
router.get("/:id", autenticar, consultarFilme);
router.post("/", autenticar, cadastrarFilme);
router.put("/:id", autenticar, atualizarFilme);
router.delete("/:id", autenticar, excluirFilme);

export default router;
