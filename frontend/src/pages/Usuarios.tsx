import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listarUsuarios, excluirUsuario } from "../services/api";
import type { Usuario } from "../services/api";

export default function Usuarios() {

    const navigate = useNavigate();

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [excluindo, setExcluindo] = useState(false);
    const [erroExclusao, setErroExclusao] = useState("");

    useEffect(() => {

        const controle = new AbortController();

        listarUsuarios(controle.signal)
            .then(setUsuarios)
            .catch(e => {
                if (!controle.signal.aborted) {
                    setErro(
                        e instanceof TypeError
                            ? "Não foi possível conectar ao servidor."
                            : e.message
                    );
                }
            })
            .finally(() => {
                if (!controle.signal.aborted) {
                    setCarregando(false);
                }
            });

        return () => controle.abort();

    }, []);

    function sair() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    function obterIdUsuario(): number | null {

        const token = localStorage.getItem("token");

        if (!token) return null;

        try {
            const parte = token.split(".")[1]
                .replace(/-/g, "+")
                .replace(/_/g, "/");

            const payload = JSON.parse(atob(parte));
            const id = Number(payload.sub);

            return Number.isSafeInteger(id) && id > 0
                ? id
                : null;

        } catch {
            return null;
        }
    }

    async function excluirConta() {

        const id = obterIdUsuario();

        if (id === null) {
            sair();
            return;
        }

        const confirmar = window.confirm(
            "Tem certeza de que deseja excluir sua conta? " +
            "Esta ação é permanente e não poderá ser desfeita."
        );

        if (!confirmar) return;

        setExcluindo(true);
        setErroExclusao("");

        try {

            await excluirUsuario(id);

            localStorage.removeItem("token");

            navigate("/login", {
                replace: true,
                state: {
                    msg: "Sua conta foi excluída com sucesso!"
                }
            });

        } catch (e) {

            setErroExclusao(
                e instanceof TypeError
                    ? "Não foi possível conectar ao servidor."
                    : e instanceof Error
                        ? e.message
                        : "Não foi possível excluir a conta."
            );

        } finally {
            setExcluindo(false);
        }
    }

    return (
        <main className="usuarios-pagina">

            <header className="usuarios-header">
                <div>
                    <span className="tag">API LOGIN</span>
                    <h1>Área de usuários</h1>
                    <p className="subtitulo">
                        Consulte os usuários cadastrados no sistema.
                    </p>
                </div>

                <button
                    className="btn-sair"
                    onClick={sair}
                    disabled={excluindo}
                >
                    Sair da conta
                </button>
            </header>

            <section className="usuarios-card">

                <span className="tag">BANCO DE DADOS</span>

                <h2>Usuários cadastrados</h2>

                {!carregando && !erro && (
                    <p className="subtitulo">
                        Total de usuários: {usuarios.length}
                    </p>
                )}

                {carregando && (
                    <p>Carregando usuários...</p>
                )}

                {erro && (
                    <p className="erro-geral" role="alert">
                        {erro}
                    </p>
                )}

                {!carregando && !erro && usuarios.length === 0 && (
                    <p>Nenhum usuário cadastrado.</p>
                )}

                {!carregando && !erro && usuarios.length > 0 && (
                    <div className="tabela-container">

                        <table className="tabela-usuarios">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>E-mail</th>
                                </tr>
                            </thead>

                            <tbody>
                                {usuarios.map(usuario => (
                                    <tr key={usuario.id}>
                                        <td>{usuario.id}</td>
                                        <td>{usuario.nome}</td>
                                        <td>{usuario.email}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>
                )}

            </section>

            <section className="usuarios-card conta-configuracoes">

                <span className="tag">MINHA CONTA</span>

                <h2>Gerenciar conta</h2>

                <p className="subtitulo">
                    Você pode excluir permanentemente sua conta
                    e seus dados cadastrados no sistema.
                </p>

                {erroExclusao && (
                    <p className="erro-geral" role="alert">
                        {erroExclusao}
                    </p>
                )}

                <button
                    className="btn-excluir"
                    onClick={excluirConta}
                    disabled={excluindo}
                >
                    {excluindo
                        ? "Excluindo conta..."
                        : "Excluir minha conta"}
                </button>

            </section>

            <footer className="usuarios-footer">
                API Login © 2026
            </footer>

        </main>
    );
}