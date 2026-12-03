import pool from "../database/connection.js";
import Usuario from "../models/usuario.model.js";

export default {

    async listar() {
        const [rows] = await pool.execute(
            "SELECT * FROM usuarios"
        );

        return rows.map(row => Usuario.fromRow(row));
    },

    async buscarPorId(id) {
        const [rows] = await pool.execute(
            "SELECT * FROM usuarios WHERE id = ?",
            [id]
        );

        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async buscarPorEmail(email) {
        const [rows] = await pool.execute(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async criar({ nome, email, senhaHash, cpf }) {
        const [resultado] = await pool.execute(
            `INSERT INTO usuarios 
            (nome, email, senha_hash, cpf)
            VALUES (?, ?, ?, ?)`,
            [nome, email, senhaHash, cpf]
        );

        return this.buscarPorId(resultado.insertId);
    },

    async atualizar(id, { nome }) {
        await pool.execute(
            "UPDATE usuarios SET nome = ? WHERE id = ?",
            [nome, id]
        );

        return this.buscarPorId(id);
    },

    async remover(id) {
        const [resultado] = await pool.execute(
            "DELETE FROM usuarios WHERE id = ?",
            [id]
        );

        return resultado.affectedRows > 0;
    }
};