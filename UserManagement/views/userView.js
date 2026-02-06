// views/userView.js
// Responsável por formatar a saída (a 'view' no padrão MVC).
// Em aplicações web, a view pode ser um template HTML, um JSON para APIs
// ou mesmo a renderização de componentes. Aqui retornamos um objeto simples
// que representa uma resposta JSON de sucesso.

const formatResponse = (message) => {
    // Constrói um objeto com padrão simples: status + mensagem.
    // Em APIs REST, é comum também retornar `data`, `errors` ou `meta`.
    return {
        status: 'success',
        message: message
    };
};

// Exporta a função para ser usada por `res.send` no demo/servidor.
module.exports = {
    formatResponse
};