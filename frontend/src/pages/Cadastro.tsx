import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";

import {
    validarNome,
    validarEmail,
    validarSenhaForte,
    validarCPF,
    mascaraCPF
} from "../utils/validacoes";

import { cadastrar } from "../services/api";

type Campo = "nome" | "email" | "senha" | "cpf";

const vazio = {
    nome: "",
    email: "",
    senha: "",
    cpf: ""
};

const regras: Record<Campo, (valor: string) => string> = {
    nome: validarNome,
    email: validarEmail,
    senha: validarSenhaForte,
    cpf: validarCPF
};

export default function Cadastro() {
    const navigate = useNavigate();

    const [form, setForm] = useState(vazio);

    const [tocado, setTocado] = useState({
        nome: false,
        email: false,
        senha: false,
        cpf: false
    });

    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const campos = Object.keys(form) as Campo[];

    const formValido = campos.every(
        campo => !regras[campo](form[campo])
    );

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        const campo = e.target.name as Campo;

        const valor = campo === "cpf"
            ? mascaraCPF(e.target.value)
            : e.target.value;

        setForm(anterior => ({
            ...anterior,
            [campo]: valor
        }));

        setErroGeral("");
    }

    function marcar(campo: Campo) {
        setTocado(anterior => ({
            ...anterior,
            [campo]: true
        }));
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setTocado({
            nome: true,
            email: true,
            senha: true,
            cpf: true
        });

        setErroGeral("");

        if (!formValido) return;

        setEnviando(true);

        try {
            await cadastrar({
                nome: form.nome.trim(),
                email: form.email.trim(),
                senha: form.senha,
                cpf: form.cpf.replace(/\D/g, "")
            });

            navigate("/login", {
                state: {
                    msg: "Conta criada com sucesso! Faça seu login."
                }
            });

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
                    <span className="tag">COMECE AGORA</span>

                    <h1>
                        Seu próximo<br />
                        passo<span>.</span>
                    </h1>

                    <p>
                        Crie sua conta e tenha acesso a um
                        ambiente simples, moderno e seguro.
                    </p>
                </div>

                <small>API Login © 2026</small>
            </aside>

            <section className="painel-formulario">

                <div className="auth-card cadastro-card">

                    <span className="tag">API LOGIN</span>

                    <h2>Criar uma conta</h2>

                    <p className="subtitulo">
                        Preencha seus dados para começar.
                    </p>

                    <form onSubmit={handleSubmit} noValidate>

                        <div className="form-grid">

                            <CampoTexto
                                label="Nome completo"
                                name="nome"
                                value={form.nome}
                                onChange={handleChange}
                                onBlur={() => marcar("nome")}
                                erro={tocado.nome
                                    ? validarNome(form.nome)
                                    : ""}
                            />

                            <CampoTexto
                                label="E-mail"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                onBlur={() => marcar("email")}
                                erro={tocado.email
                                    ? validarEmail(form.email)
                                    : ""}
                            />

                            <CampoTexto
                                label="CPF"
                                name="cpf"
                                value={form.cpf}
                                onChange={handleChange}
                                onBlur={() => marcar("cpf")}
                                erro={tocado.cpf
                                    ? validarCPF(form.cpf)
                                    : ""}
                            />

                            <CampoTexto
                                label="Senha"
                                name="senha"
                                type={mostrarSenha
                                    ? "text"
                                    : "password"}
                                value={form.senha}
                                onChange={handleChange}
                                onBlur={() => marcar("senha")}
                                erro={tocado.senha
                                    ? validarSenhaForte(form.senha)
                                    : ""}
                            />

                        </div>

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
                            {enviando
                                ? "Cadastrando..."
                                : "Criar conta"}
                        </button>

                    </form>

                    <p className="link-conta">
                        Já tem conta?{" "}
                        <Link to="/login">Entrar</Link>
                    </p>

                </div>

            </section>

        </main>
    );
}