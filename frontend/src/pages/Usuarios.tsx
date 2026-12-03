import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listarUsuarios } from "../services/api";
import type { Usuario } from "../services/api";

export default function Usuarios() {

    const navigate = useNavigate();

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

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

            <footer className="usuarios-footer">
                API Login © 2026
            </footer>

        </main>
    );
}