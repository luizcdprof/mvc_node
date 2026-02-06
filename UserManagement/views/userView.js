// views/userView.js
// Responsável por formatar a saída (a 'view' no padrão MVC).
// Em aplicações web, a view pode ser um template HTML, um JSON para APIs
// ou mesmo a renderização de componentes. Aqui retornamos um objeto simples
// que representa uma resposta JSON com um `status` e `message`.

// Exemplo de saída de sucesso:
// { status: 'success', message: { id:1, name:'Aluno', ... } }
// Exemplo de saída de erro:
// { status: 'error', message: 'Nome já cadastrado' }
const formatResponse = (message, status = 'success') => {
    // `message` pode ser uma string (erro) ou um objeto (dados de resposta).
    return {
        status: status,
        message: message
    };
};

// Exporta a função para ser usada por `res.send` no demo/servidor.
module.exports = {
    formatResponse
};