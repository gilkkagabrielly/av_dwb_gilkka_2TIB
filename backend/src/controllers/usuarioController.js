import * as Usuario from "../models/usuarioModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function cadastrarUsuario(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Nome, email e senha são obrigatórios."
            });
        }

        const usuarioExistente = await Usuario.buscarPorEmail(email);

        if (usuarioExistente) {
            return res.status(409).json({
                mensagem: "Este email já está cadastrado."
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const novoUsuario = await Usuario.cadastrar({
            nome,
            email,
            senha: senhaCriptografada
        });

        return res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso.",
            usuario: {
                id: novoUsuario.id,
                nome: novoUsuario.nome,
                email: novoUsuario.email
            }
        });

    } catch (erro) {
        if (erro.code === "P2002") {
            return res.status(409).json({
                mensagem: "Este email já está cadastrado."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao cadastrar usuário."
        });
    }
}

export async function login(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: "Email e senha são obrigatórios."
            });
        }

        const usuario = await Usuario.buscarPorEmail(email);

        if (!usuario) {
            return res.status(401).json({
                mensagem: "Email ou senha incorretos."
            });
        }

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: "Email ou senha incorretos."
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            mensagem: "Login realizado com sucesso.",
            token
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao realizar login."
        });
    }
}