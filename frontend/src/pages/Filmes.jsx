import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import Navbar from "../components/Navbar.jsx";
import Mensagem from "../components/Mensagem.jsx";
import FormularioFilme from "../components/FormularioFilme.jsx";
import ListaFilmes from "../components/ListaFilmes.jsx";

const formularioInicial = {
    titulo: "",
    genero: "",
    ano: "",
    diretor: ""
};

export default function Filmes() {
    const [filmes, setFilmes] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [editando, setEditando] = useState(null);
    const [pesquisa, setPesquisa] = useState("");
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const navigate = useNavigate();

    function sair(sessaoExpirada = false) {
        localStorage.removeItem("token");

        navigate("/login", {
            replace: true,
            state: {
                sessaoExpirada
            }
        });
    }

    function tratarErro(error, mensagemPadrao) {
        if (
            error.response?.status === 401 ||
            error.response?.status === 403
        ) {
            sair(true);
            return;
        }

        setErro(
            error.response?.data?.mensagem ||
            error.response?.data?.erro ||
            mensagemPadrao
        );
    }

    async function carregarFilmes() {
        setCarregando(true);

        try {
            const resposta = await api.get("/filmes");

            setFilmes(resposta.data);

        } catch (error) {
            tratarErro(
                error,
                "Não foi possível carregar os filmes. Verifique a conexão com a API."
            );

        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarFilmes();
    }, []);

    function alterarCampo(event) {
        const { name, value } = event.target;

        setFormulario((anterior) => ({
            ...anterior,
            [name]: value
        }));
    }

    async function salvarFilme(event) {
        event.preventDefault();

        if (salvando) return;

        setErro("");
        setMensagem("");

        const dados = {
            titulo: formulario.titulo.trim(),
            genero: formulario.genero.trim(),
            ano: Number(formulario.ano),
            diretor: formulario.diretor.trim()
        };

        if (!dados.titulo || !dados.genero || !dados.diretor) {
            setErro("Todos os campos são obrigatórios.");
            return;
        }

        if (!Number.isInteger(dados.ano) || dados.ano <= 0) {
            setErro("Informe um ano de lançamento válido.");
            return;
        }

        setSalvando(true);

        try {
            if (editando !== null) {
                await api.put(`/filmes/${editando}`, dados);

                setMensagem("Filme atualizado com sucesso!");

            } else {
                await api.post("/filmes", dados);

                setMensagem("Filme cadastrado com sucesso!");
            }

            setFormulario(formularioInicial);
            setEditando(null);

            await carregarFilmes();

        } catch (error) {
            tratarErro(
                error,
                "Não foi possível salvar o filme."
            );

        } finally {
            setSalvando(false);
        }
    }

    function editarFilme(filme) {
        if (salvando) return;

        setEditando(filme.id);

        setFormulario({
            titulo: filme.titulo,
            genero: filme.genero,
            ano: filme.ano,
            diretor: filme.diretor
        });

        setErro("");
        setMensagem("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function cancelarEdicao() {
        setEditando(null);
        setFormulario(formularioInicial);
        setErro("");
        setMensagem("");
    }

    async function excluirFilme(id) {
        if (salvando) return;

        const confirmar = window.confirm(
            "Tem certeza que deseja excluir este filme?"
        );

        if (!confirmar) return;

        setErro("");
        setMensagem("");
        setSalvando(true);

        try {
            await api.delete(`/filmes/${id}`);

            if (editando === id) {
                cancelarEdicao();
            }

            setMensagem("Filme excluído com sucesso!");

            await carregarFilmes();

        } catch (error) {
            tratarErro(
                error,
                "Não foi possível excluir o filme."
            );

        } finally {
            setSalvando(false);
        }
    }

    return (
        <div className="filmes-container">

            <Navbar sair={() => sair()} />

            <main className="conteudo">

                <section className="apresentacao">
                    <h2>Seu universo cinematográfico</h2>
                    <p>Cadastre, organize e gerencie seus filmes.</p>
                </section>

                <Mensagem
                    tipo="erro"
                    texto={erro}
                />

                <Mensagem
                    tipo="sucesso"
                    texto={mensagem}
                />

                <FormularioFilme
                    formulario={formulario}
                    editando={editando}
                    alterarCampo={alterarCampo}
                    salvarFilme={salvarFilme}
                    cancelarEdicao={cancelarEdicao}
                    salvando={salvando}
                />

                <ListaFilmes
                    filmes={filmes}
                    pesquisa={pesquisa}
                    setPesquisa={setPesquisa}
                    carregando={carregando}
                    editarFilme={editarFilme}
                    excluirFilme={excluirFilme}
                />

            </main>
        </div>
    );
}