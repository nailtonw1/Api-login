export function validarNome(valor: string): string {
    const nome = valor.trim();

    if (!nome) return "Informe o nome completo";

    if (nome.length > 120) {
        return "Máximo de 120 caracteres";
    }

    const formato = /^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}(\s+[A-Za-zÀ-ÖØ-öø-ÿ]{2,})+$/;

    if (!formato.test(nome)) {
        return "Informe nome e sobrenome";
    }

    return "";
}

export function validarEmail(valor: string): string {
    const email = valor.trim();

    if (!email) return "Informe o e-mail";

    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formato.test(email)) {
        return "Digite um e-mail válido";
    }

    if (email.length > 160) {
        return "Máximo de 160 caracteres";
    }

    return "";
}

export function validarSenha(valor: string): string {
    if (!valor) return "Informe a senha";

    if (valor.length < 8) {
        return "Mínimo de 8 caracteres";
    }

    return "";
}

export function mascaraCPF(valor: string): string {
    return valor
        .replace(/\D/g, "")
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

export function validarCPF(valor: string): string {
    const cpf = valor.replace(/\D/g, "");

    if (!cpf) return "Informe o CPF";

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return "CPF inválido";
    }

    for (let i = 9; i < 11; i++) {
        let soma = 0;

        for (let j = 0; j < i; j++) {
            soma += Number(cpf[j]) * (i + 1 - j);
        }

        let digito = (soma * 10) % 11;

        if (digito === 10) digito = 0;

        if (digito !== Number(cpf[i])) {
            return "CPF inválido";
        }
    }

    return "";
}

export function validarSenhaForte(valor: string): string {
    if (!valor) return "Informe a senha";

    if (
        valor.length < 8 ||
        !/[A-Z]/.test(valor) ||
        !/\d/.test(valor)
    ) {
        return "Use 8+ caracteres, 1 maiúscula e 1 número";
    }

    return "";
}