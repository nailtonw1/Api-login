import { Link } from "react-router";

export default function NaoEncontrada() {
    return (
        <main className="pagina-central">
            <div className="auth-card">
                <span className="tag">ERRO 404</span>

                <h2>Página não encontrada</h2>

                <p className="subtitulo">
                    A página que você procura não existe.
                </p>

                <Link className="btn-principal" to="/login">
                    Voltar ao início
                </Link>
            </div>
        </main>
    );
}