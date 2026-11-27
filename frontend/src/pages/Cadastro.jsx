import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Cadastro() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function realizarCadastro(event) {
        event.preventDefault();
        setErro("");

        if (senha !== confirmarSenha) {
            setErro("As senhas não coincidem.");
            return;
        }

        if (senha.length < 6) {
            setErro("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        setCarregando(true);

        try {
            await api.post("/usuarios", {
                nome,
                email,
                senha
            });

            navigate("/login");

        } catch (error) {
            setErro(
                error.response?.data?.mensagem ||
                "Não foi possível realizar o cadastro."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>CineFlix</h1>
                <h2>Crie sua conta</h2>

                <p>Comece a organizar seus filmes favoritos.</p>

                {erro && <p className="mensagem-erro">{erro}</p>}

                <form onSubmit={realizarCadastro}>

                    <label htmlFor="nome">Nome completo</label>
                    <input
                        id="nome"
                        type="text"
                        placeholder="Digite seu nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />

                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="senha">Senha</label>
                    <input
                        id="senha"
                        type="password"
                        placeholder="Crie uma senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />

                    <label htmlFor="confirmarSenha">
                        Confirmar senha
                    </label>
                    <input
                        id="confirmarSenha"
                        type="password"
                        placeholder="Repita sua senha"
                        value={confirmarSenha}
                        onChange={(e) => setConfirmarSenha(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={carregando}>
                        {carregando ? "Cadastrando..." : "Criar conta"}
                    </button>

                </form>

                <p>
                    Já possui uma conta?{" "}
                    <Link to="/login">Faça login</Link>
                </p>

            </div>
        </div>
    );
}