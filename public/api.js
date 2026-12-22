// Cliente da API (Netlify Functions). A sessão fica em um cookie HttpOnly.
async function api(path, { method = "GET", body } = {}) {
    let response;
    try {
        response = await fetch(`/api/${path}`, {
            method,
            headers: body ? { "Content-Type": "application/json" } : undefined,
            body: body ? JSON.stringify(body) : undefined
        });
    } catch {
        throw new Error("Erro de conexão. Verifique sua internet.");
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) {
        const error = new Error(data?.error || "Não foi possível concluir a operação.");
        error.status = response.status;
        throw error;
    }
    return data;
}
