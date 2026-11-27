import express from "express";

import {
    cadastrarUsuario,
    login
} from "../controllers/usuarioController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Usuários
 *     description: Cadastro e autenticação de usuários
 */

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cadastrar um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Maria Silva
 *               email:
 *                 type: string
 *                 example: maria@example.com
 *               senha:
 *                 type: string
 *                 format: password
 *                 example: SenhaTeste123
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 *       400:
 *         description: Campos obrigatórios não preenchidos
 *       409:
 *         description: Email já cadastrado
 *       500:
 *         description: Erro interno do servidor
 */
router.post("/", cadastrarUsuario);

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Realizar login e obter token JWT
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email:
 *                 type: string
 *                 example: maria@example.com
 *               senha:
 *                 type: string
 *                 format: password
 *                 example: SenhaTeste123
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *       400:
 *         description: Campos obrigatórios não preenchidos
 *       401:
 *         description: Email ou senha incorretos
 *       500:
 *         description: Erro interno do servidor
 */
router.post("/login", login);

export default router;