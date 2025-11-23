let cardContainer = document.querySelector('.card-container');

let dados = [];

// Supondo que você tenha um input com id="barra-pesquisa" no seu HTML
let campoPesquisa = document.getElementById('barra-pesquisa');

// Adiciona um "ouvinte" de eventos ao campo de pesquisa.
// O evento 'input' é acionado toda vez que o valor do campo muda (ou seja, a cada letra digitada).
campoPesquisa.addEventListener('input', () => {
    // Pega o valor digitado, converte para minúsculas para uma busca não sensível a maiúsculas/minúsculas.
    const termoBusca = campoPesquisa.value.toLowerCase();

    // Filtra o array 'dados' original.
    // O método 'filter' cria um novo array com todos os elementos que passam no teste implementado.
    const dadosFiltrados = dados.filter(dado => 
        // Para cada 'dado', verifica se o 'nome' ou a 'descricao' (em minúsculas) incluem o termo buscado.
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    // Chama a função para renderizar os cards novamente, mas desta vez apenas com os dados filtrados.
    renderizarCards(dadosFiltrados);
});

async function pesquisar() {
    let resposta = await fetch('web.json');
    dados = await resposta.json(); 
    renderizarCards(dados);
}

function renderizarCards(dados) {
    // Limpa o conteúdo do container de cards antes de adicionar os novos.
    // Isso evita que os resultados da busca sejam adicionados aos cards já existentes na tela.
    cardContainer.innerHTML = '';
    for (let dado of dados) {
        let article = document.createElement('article');
        article.classList.add('card');
        article.innerHTML = `
            <h2 class="nome">${dado.nome}</h2>
            <p class="descricao">${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Link da documentação por exemplo</a>
        `
        cardContainer.appendChild(article);
    }
}

// Chama a função para carregar e renderizar os dados iniciais assim que o script for executado.
pesquisar();