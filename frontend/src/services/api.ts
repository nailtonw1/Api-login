const API = import.meta.env.VITE_API_URL;

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    cpf: string;
    criadoEm: string;
}

interface NovoUsuario {
    nome: string;
    email: string;
    senha: string;
    cpf: string;
}

async function requisicao<T>(
    caminho: string,
    opcoes: RequestInit = {}
): Promise<T> {

    const token = localStorage.getItem("token");
    const headers = new Headers(opcoes.headers);

    headers.set("Content-Type", "application/json");

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const timeout = AbortSignal.timeout(8000);

    const resposta = await fetch(`${API}${caminho}`, {
        ...opcoes,
        headers,
        signal: opcoes.signal
            ? AbortSignal.any([opcoes.signal, timeout])
            : timeout
    });

    if (resposta.status === 401 && caminho !== "/auth/login") {
        localStorage.removeItem("token");
        window.location.replace("/login");

        throw new Error("Sessão expirada. Entre novamente.");
    }

    const dados = resposta.status === 204
        ? null
        : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        throw new Error(
            dados?.erro ||
            dados?.mensagem ||
            dados?.message ||
            `Erro na requisição (${resposta.status})`
        );
    }

    return dados as T;
}

export function login(email: string, senha: string) {
    return requisicao<{ token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha })
    });
}

export function cadastrar(dados: NovoUsuario) {
    return requisicao<Usuario>("/usuarios", {
        method: "POST",
        body: JSON.stringify(dados)
    });
}

export function listarUsuarios(signal?: AbortSignal) {
    return requisicao<Usuario[]>("/usuarios", {
        signal
    });
}

export function buscarUsuario(id: number) {
    return requisicao<Usuario>(`/usuarios/${id}`);
}

export function atualizarUsuario(id: number, nome: string) {
    return requisicao<Usuario>(`/usuarios/${id}`, {
        method: "PUT",
        body: JSON.stringify({ nome })
    });
}

export function excluirUsuario(id: number) {
    return requisicao<void>(`/usuarios/${id}`, {
        method: "DELETE"
    });
}