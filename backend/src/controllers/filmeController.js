import * as Filme from "../models/filmeModel.js";

export async function listarFilmes(req, res) {
    try {
        const filmes = await Filme.listar();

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
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensagem: "ID inválido."
            });
        }

        const filme = await Filme.consultar(id);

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

        if (!Number.isInteger(Number(ano)) || Number(ano) <= 0) {
            return res.status(400).json({
                mensagem: "Ano inválido."
            });
        }

        const novoFilme = await Filme.cadastrar({
            titulo,
            genero,
            ano: Number(ano),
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
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensagem: "ID inválido."
            });
        }

        const filme = await Filme.consultar(id);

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

        if (!Number.isInteger(Number(ano)) || Number(ano) <= 0) {
            return res.status(400).json({
                mensagem: "Ano inválido."
            });
        }

        const filmeAtualizado = await Filme.atualizar(id, {
            titulo,
            genero,
            ano: Number(ano),
            diretor
        });

        return res.status(200).json({
            mensagem: "Filme atualizado com sucesso.",
            filme: filmeAtualizado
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
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensagem: "ID inválido."
            });
        }

        const filme = await Filme.consultar(id);

        if (!filme) {
            return res.status(404).json({
                mensagem: "Filme não encontrado."
            });
        }

        await Filme.excluir(id);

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