
import Filme from "../models/Filme.js";

export async function listarFilmes(req, res) {
    try {
        const filmes = await Filme.findAll();

        return res.status(200).json(filmes);

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao listar filmes.",
            erro: erro.message
        });
    }
}

export async function consultarFilme(req, res) {
    try {
        const filme = await Filme.findByPk(req.params.id);

        if (!filme) {
            return res.status(404).json({
                mensagem: "Filme não encontrado."
            });
        }

        return res.status(200).json(filme);

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao consultar filme.",
            erro: erro.message
        });
    }
}

export async function cadastrarFilme(req, res) {
    try {
        const { titulo, genero, ano, diretor } = req.body;

        if (!titulo || !genero || !ano || !diretor) {
            return res.status(400).json({
                mensagem: "Todos os campos são obrigatórios."
            });
        }

        const novoFilme = await Filme.create({
            titulo,
            genero,
            ano,
            diretor
        });

        return res.status(201).json(novoFilme);

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao cadastrar filme.",
            erro: erro.message
        });
    }
}

export async function atualizarFilme(req, res) {
    try {
        const filme = await Filme.findByPk(req.params.id);

        if (!filme) {
            return res.status(404).json({
                mensagem: "Filme não encontrado."
            });
        }

        const { titulo, genero, ano, diretor } = req.body;

        if (!titulo || !genero || !ano || !diretor) {
            return res.status(400).json({
                mensagem: "Todos os campos são obrigatórios."
            });
        }

        await filme.update({
            titulo,
            genero,
            ano,
            diretor
        });

        return res.status(200).json({
            mensagem: "Filme atualizado com sucesso.",
            filme
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao atualizar filme.",
            erro: erro.message
        });
    }
}

export async function excluirFilme(req, res) {
    try {
        const filme = await Filme.findByPk(req.params.id);

        if (!filme) {
            return res.status(404).json({
                mensagem: "Filme não encontrado."
            });
        }

        await filme.destroy();

        return res.status(200).json({
            mensagem: "Filme excluído com sucesso."
        });

    } catch (erro) {
        return res.status(500).json({
            mensagem: "Erro ao excluir filme.",
            erro: erro.message
        });
    }
}
