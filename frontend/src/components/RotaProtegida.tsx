import type { ReactNode } from "react";
import { Navigate } from "react-router";

interface RotaProtegidaProps {
    children: ReactNode;
}

export function RotaProtegida({
    children
}: RotaProtegidaProps) {

    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}