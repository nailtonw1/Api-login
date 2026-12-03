import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import { validarEmail, validarSenha } from "../utils/validacoes";
import { login } from "../services/api";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const mensagemSucesso = location.state?.msg;

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const [tocado, setTocado] = useState({
        email: false,
        senha: false
    });

    const erroEmail = validarEmail(email);
    const erroSenha = validarSenha(senha);

    const formValido = !erroEmail && !erroSenha;

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setTocado({ email: true, senha: true });
        setErroGeral("");

        if (!formValido) return;

        setEnviando(true);

        try {
            const dados = await login(email.trim(), senha);

            localStorage.setItem("token", dados.token);

            navigate("/usuarios", { replace: true });

        } catch (erro) {
            setErroGeral(
                erro instanceof TypeError
                    ? "Não foi possível conectar ao servidor."
                    : (erro as Error).message
            );
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="auth-layout">

            <aside className="painel-marca">
                <span className="marca">API LOGIN</span>

                <div>
                    <span className="tag">ACESSO SEGURO</span>

                    <h1>
                        Bem-vindo<br />
                        de volta<span>.</span>
                    </h1>

                    <p>
                        Segurança e simplicidade em um só lugar.
                        Acesse sua conta e gerencie seus dados.
                    </p>
                </div>

                <small>API Login © 2026</small>
            </aside>

            <section className="painel-formulario">
                <div className="auth-card">

                    <span className="tag">API LOGIN</span>

                    <h2>Entrar na sua conta</h2>

                    <p className="subtitulo">
                        Informe suas credenciais para continuar.
                    </p>

                    {mensagemSucesso && !erroGeral && (
                        <p
                            role="status"
                            style={{
                                color: "var(--link)",
                                border: "1px solid var(--verde)",
                                borderRadius: "10px",
                                padding: "12px",
                                fontSize: "14px"
                            }}
                        >
                            {mensagemSucesso}
                        </p>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        <CampoTexto
                            label="E-mail"
                            name="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            onBlur={() => setTocado(t => ({
                                ...t, email: true
                            }))}
                            erro={tocado.email ? erroEmail : ""}
                        />

                        <CampoTexto
                            label="Senha"
                            name="senha"
                            type={mostrarSenha ? "text" : "password"}
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                            onBlur={() => setTocado(t => ({
                                ...t, senha: true
                            }))}
                            erro={tocado.senha ? erroSenha : ""}
                        />

                        <label className="mostrar-senha">
                            <input
                                type="checkbox"
                                checked={mostrarSenha}
                                onChange={e =>
                                    setMostrarSenha(e.target.checked)
                                }
                            />
                            Mostrar senha
                        </label>

                        {erroGeral && (
                            <p className="erro-geral" role="alert">
                                {erroGeral}
                            </p>
                        )}

                        <button
                            className="btn-principal"
                            type="submit"
                            disabled={!formValido || enviando}
                        >
                            {enviando ? "Entrando..." : "Entrar"}
                        </button>

                    </form>

                    <p className="link-conta">
                        Não tem conta?{" "}
                        <Link to="/cadastro">Cadastre-se</Link>
                    </p>

                </div>
            </section>

        </main>
    );
}