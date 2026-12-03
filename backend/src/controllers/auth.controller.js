import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import repo from "../repositories/usuario.repository.js";

export async function login(req, res) {
    const { email, senha } = req.body ?? {};

    if (![email, senha].every(
        valor => typeof valor === "string" && valor.trim()
    )) {
        return res.status(400).json({
            erro: "Campos obrigatórios"
        });
    }

    const usuario = await repo.buscarPorEmail(email);

    if (!usuario) {
        return res.status(401).json({
            erro: "Credenciais inválidas"
        });
    }

    const senhaCorreta = await bcrypt.compare(
        senha,
        usuario.senhaHash
    );

    if (!senhaCorreta) {
        return res.status(401).json({
            erro: "Credenciais inválidas"
        });
    }

    const token = jwt.sign(
        {
            sub: usuario.id,
            email: usuario.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    return res.json({ token });
}