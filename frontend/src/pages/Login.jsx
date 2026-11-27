import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import Mensagem from "../components/Mensagem.jsx";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [carregando, setCarregando] = useState(false);

    const [erro, setErro] = useState(
        location.state?.sessaoExpirada
            ? "Sua sessão expirou. Faça login novamente."
            : ""
    );

    async function realizarLogin(event) {
        event.preventDefault();

        setErro("");
        setCarregando(true);

        try {
            const resposta = await api.post("/usuarios/login", {
                email,
                senha
            });

            localStorage.setItem("token", resposta.data.token);

            navigate("/filmes", { replace: true });

        } catch (error) {
            if (!error.response) {
                setErro(
                    "Não foi possível conectar à API. Verifique se o servidor está funcionando."
                );
            } else {
                setErro(
                    error.response.data?.mensagem ||
                    "Não foi possível realizar o login."
                );
            }

        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>CineFlix</h1>
                <h2>Bem-vindo de volta!</h2>

                <p>Entre para gerenciar seus filmes.</p>

                <Mensagem tipo="erro" texto={erro} />

                <form onSubmit={realizarLogin}>

                    <label htmlFor="email">E-mail</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="senha">Senha</label>

                    <input
                        id="senha"
                        type="password"
                        placeholder="Digite sua senha"
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit" disabled={carregando}>
                        {carregando ? "Entrando..." : "Entrar"}
                    </button>

                </form>

                <p>
                    Não possui uma conta?{" "}
                    <Link to="/cadastro">Cadastre-se</Link>
                </p>

            </div>
        </div>
    );
}