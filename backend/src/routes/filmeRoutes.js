import express from "express";

import {
    listarFilmes,
    consultarFilme,
    cadastrarFilme,
    atualizarFilme,
    excluirFilme
} from "../controllers/filmeController.js";

import autenticar from "../middlewares/auth.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Filmes
 *     description: Gerenciamento de filmes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Filme:
 *       type: object
 *       required: [titulo, genero, ano, diretor]
 *       properties:
 *         titulo:
 *           type: string
 *           example: Interestelar
 *         genero:
 *           type: string
 *           example: Ficção científica
 *         ano:
 *           type: integer
 *           example: 2014
 *         diretor:
 *           type: string
 *           example: Christopher Nolan
 */

/**
 * @swagger
 * /filmes:
 *   get:
 *     summary: Listar todos os filmes
 *     tags: [Filmes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Filmes listados com sucesso
 *       401:
 *         description: Não autorizado
 *       500:
 *         description: Erro interno do servidor
 */
router.get("/", autenticar, listarFilmes);

/**
 * @swagger
 * /filmes/{id}:
 *   get:
 *     summary: Consultar um filme pelo ID
 *     tags: [Filmes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Filme encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Filme não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get("/:id", autenticar, consultarFilme);

/**
 * @swagger
 * /filmes:
 *   post:
 *     summary: Cadastrar um novo filme
 *     tags: [Filmes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Filme'
 *     responses:
 *       201:
 *         description: Filme cadastrado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autorizado
 *       500:
 *         description: Erro interno do servidor
 */
router.post("/", autenticar, cadastrarFilme);

/**
 * @swagger
 * /filmes/{id}:
 *   put:
 *     summary: Atualizar um filme
 *     tags: [Filmes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Filme'
 *     responses:
 *       200:
 *         description: Filme atualizado com sucesso
 *       400:
 *         description: Dados inválidos
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Filme não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.put("/:id", autenticar, atualizarFilme);

/**
 * @swagger
 * /filmes/{id}:
 *   delete:
 *     summary: Excluir um filme
 *     tags: [Filmes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Filme excluído com sucesso
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Filme não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.delete("/:id", autenticar, excluirFilme);

export default router;