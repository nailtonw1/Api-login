import jwt from "jsonwebtoken";
import usuarioRepository from "../repositories/usuario.repository.js";

export async function autenticar(req, res, next) {

    const [tipo, token] = (
        req.headers.authorization ?? ""
    ).split(" ");

    if (tipo !== "Bearer" || !token) {
        return res.sendStatus(401);
    }

    let payload;

    try {
        payload = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
    } catch {
        return res.sendStatus(401);
    }

    try {
        const usuario = await usuarioRepository.buscarPorId(
            payload.sub
        );

        if (!usuario) {
            return res.status(401).json({
                erro: "Conta inexistente ou excluída"
            });
        }

        req.usuario = payload;

        return next();

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            erro: "Erro interno do servidor"
        });
    }
}