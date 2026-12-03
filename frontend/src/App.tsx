import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Usuarios from "./pages/Usuarios";
import NaoEncontrada from "./pages/NaoEncontrada";

export default function App() {
    const [tema, setTema] = useState<"dark" | "light">(
        () => localStorage.getItem("tema") === "light"
            ? "light"
            : "dark"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", tema);
        localStorage.setItem("tema", tema);
    }, [tema]);

    function alternarTema() {
        setTema(atual => atual === "dark" ? "light" : "dark");
    }

    return (
        <>
            <button
                className="btn-tema"
                onClick={alternarTema}
                aria-label="Alternar tema"
            >
                {tema === "dark" ? "☀ Modo claro" : "☾ Modo escuro"}
            </button>

            <Routes>
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/cadastro" element={<Cadastro />} />

                <Route path="/usuarios" element={<Usuarios />} />

                <Route path="*" element={<NaoEncontrada />} />
            </Routes>
        </>
    );
}