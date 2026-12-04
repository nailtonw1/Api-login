import mysql from "mysql2/promise";

const usarTLS = process.env.DB_SSL?.trim() === "true";

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10,

    ssl: usarTLS
        ? {
            minVersion: "TLSv1.2",
            rejectUnauthorized: true,
            ca: Buffer.from(
                process.env.DB_SSL_CA || "",
                "base64"
            ).toString("utf8")
        }
        : undefined
});

console.log("TLS habilitado:", usarTLS);

export default pool;