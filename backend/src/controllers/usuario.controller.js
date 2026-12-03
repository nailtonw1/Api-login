import usuarioRepository from "../repositories/usuario.repository.js";
import bcrypt from "bcrypt";

export async function listar(req, res) {
    const usuarios = await usuarioRepository.listar();
    return res.status(200).json(usuarios);
}

export async function buscarPorId(req, res) {
    const usuario = await usuarioRepository.buscarPorId(req.params.id);

    if (!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    return res.status(200).json(usuario);
}

export async function criar(req, res) {
    const { nome, email, senha, cpf } = req.body ?? {};

    if (![nome, email, senha, cpf].every(
        campo => typeof campo === "string" && campo.trim()
    )) {
        return res.status(400).json({
            erro: "Campos obrigatórios"
        });
    }

    if (nome.length > 120) {
        return res.status(400).json({
            erro: "O nome deve ter no máximo 120 caracteres"
        });
    }

    try {
        const existente = await usuarioRepository.buscarPorEmail(email);

        if (existente) {
            return res.status(409).json({
                erro: "E-mail já cadastrado"
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        const usuario = await usuarioRepository.criar({
            nome,
            email,
            senhaHash,
            cpf: cpf.replace(/\D/g, "")
        });

        return res.status(201).json(usuario);

    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                erro: "E-mail ou CPF já cadastrado"
            });
        }

        console.error(erro);

        return res.status(500).json({
            erro: "Erro interno do servidor"
        });
    }
}

export async function atualizar(req, res) {
    const { nome } = req.body ?? {};

    if (typeof nome !== "string" || !nome.trim()) {
        return res.status(400).json({
            erro: "Nome obrigatório"
        });
    }

    if (nome.length > 120) {
        return res.status(400).json({
            erro: "O nome deve ter no máximo 120 caracteres"
        });
    }

    const usuario = await usuarioRepository.atualizar(
        req.params.id,
        { nome }
    );

    if (!usuario) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    return res.status(200).json(usuario);
}

export async function remover(req, res) {
    const removido = await usuarioRepository.remover(req.params.id);

    if (!removido) {
        return res.status(404).json({
            erro: "Usuário não encontrado"
        });
    }

    return res.sendStatus(204);
}