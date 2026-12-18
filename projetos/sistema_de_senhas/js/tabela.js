let senhasData;
let nomeDoArquivo;
const janelaDialog = document.getElementById("modal");

window.onload = function(){
    senhasData = JSON.parse(sessionStorage.getItem('senhasData')) || { senhas: [] };
    if (!Array.isArray(senhasData.senhas)) {
        senhasData.senhas = [];
    }
    console.log(senhasData);
    nomeDoArquivo = (sessionStorage.getItem('nomeDoArquivo') || 'senhas').replace(/(_\d{2}-\d{2}-\d{4}_\d{2}-\d{2})+$/, '');
    console.log(`NomeArquivo: ${nomeDoArquivo}`);
    listaSistemas(senhasData.senhas);
    renderTable();
};

const datalist = document.getElementById('opcoes-de-sistemas');

function listaSistemas(lista){
    // Verifica se lista.senhas é uma matriz
    if (Array.isArray(lista)) {
        // Itera sobre a lista de sistemas
        lista.forEach(sistema => {
            // Cria um elemento de opção para cada sistema
            const option = document.createElement('option');
            option.value = sistema.nomeDoSistema;
            datalist.appendChild(option);
        });
    } else {
        console.error("A lista de sistemas não é uma matriz.");
    };
};

// Função para fechar modal
function closeModal() {
    janelaDialog.close();
};

// Função para abrir modal
function abrirModal(){
    janelaDialog.showModal();
};

function exibirSistema(sistema) {
    if (!sistema) return;

    // Atualizar a UI com as informações do sistema
    document.getElementById('linkSistema').href = sistema.endereco || '#';
    document.getElementById('nome-do-sistema-dialog').textContent = sistema.nomeDoSistema || '';
    document.getElementById('login').textContent = sistema.login || '';
    document.getElementById('senha').textContent = sistema.senha || '';

    // Remover botões "Copiar" existentes antes de adicionar novos
    removerBotoesCopiar();

    // Adicionar botões "Copiar" 
    if ((sistema.login || '').length !== 0) {
        adicionarBotaoCopiar('login_sistema');
    }
    if ((sistema.senha || '').length !== 0) {
        adicionarBotaoCopiar('senha_sistema');
    }

    renderizarOutros(sistema.outros || { outrosNomes: [], outrosSenhas: [] });
    abrirModal();
}

function abrirSistema(index) {
    const sistema = (senhasData.senhas || [])[index];
    if (!sistema) {
        alert("Sistema não encontrado.");
        return;
    }
    exibirSistema(sistema);
}

// Função para buscar o sistema
function buscarSistema() {
    if (!senhasData) {
        alert("Por favor, carregue um arquivo JSON primeiro.");
        return;
    }

    const nomeDoSistema = document.getElementById('nome-do-sistema').value.trim().toLowerCase();
    if (!nomeDoSistema) {
        alert("Por favor, informe o nome do sistema.");
        return;
    }

    // Procurar pelo sistema na lista de senhas
    const sistema = (senhasData.senhas || []).find(s => (s.nomeDoSistema || '').toLowerCase() === nomeDoSistema);
    if (!sistema) {
        alert("Sistema não encontrado.");
        return;
    }

    exibirSistema(sistema);
}

function renderizarOutros(outros) {
    const boxOutro = document.getElementById('box_outro');
    // Limpa o conteúdo atual antes de adicionar novos elementos
    boxOutro.innerHTML = '';

    if (outros && 
        Array.isArray(outros.outrosNomes) && outros.outrosNomes.length !== 0 && 
        Array.isArray(outros.outrosSenhas) && outros.outrosSenhas.length !== 0) {
        
        for (let i = 0; i < outros.outrosNomes.length; i++) {
            const nome = `${outros.outrosNomes[i]}: `;
            const senha = outros.outrosSenhas[i];

            const div = document.createElement('div')

            const p = document.createElement('p');
            p.id = `outros${i}`;
            p.textContent = nome;

            const span = document.createElement('span');
            span.id = `outro_senha${i}`;
            span.textContent = senha;

            p.appendChild(span);
            div.appendChild(p)
            boxOutro.appendChild(div);
            adicionarBotaoCopiar(`outros${i}`);
        }

    } else {
        
        const p = document.createElement('p');
        p.textContent = `Lista de outros vazia.`;
        boxOutro.appendChild(p);

    }
}


function verificarConteudoOutros(obj) {
    let resultado = false;

    if (Array.isArray(obj.outros.outrosNomes) && obj.outros.outrosNomes.length > 0) {
        resultado = true;
    }

    if (Array.isArray(obj.outros.outrosSenhas) && obj.outros.outrosSenhas.length > 0) {
        resultado = true;
    }

    return resultado;
}

// Função para remover todos os botões "Copiar" existentes
function removerBotoesCopiar() {
    const existingCopyButtons = document.querySelectorAll('.botao_copiar');
    existingCopyButtons.forEach(button => button.remove());
}

//Função para copiar o texto para a área de transferência
function copiarDados(element) {
    const text = element.textContent.trim();
    // Usando a API Clipboard
    navigator.clipboard.writeText(text)
        .then(() => {
            alert(`${text} copiado para a área de transferência.`);
        })
        .catch(err => {
            console.error('Erro ao copiar texto: ', err);
            alert('Falha ao copiar texto. Por favor, tente novamente.');
        });
}


function adicionarBotaoCopiar(paragraphElementId) {
    // Obter o elemento <p> pelo id
    const paragraphElement = document.getElementById(paragraphElementId);

    // Criar o botão "Copiar"
    const copyButton = document.createElement('button');
    copyButton.textContent = 'Copiar';

    // Adicionar a classe ao botão
    copyButton.classList.add('botao_copiar');
    copyButton.classList.add('buttons');

    // Adicionar evento de clique ao botão "Copiar"
    copyButton.addEventListener('click', function() {
        // Obter o span dentro do próprio parágrafo
        const spanElement = paragraphElement.querySelector('span');
        // Copiar o texto do span para a área de transferência
        copiarDados(spanElement);
    });

    // Adicionar o botão "Copiar" após o elemento <p>
    paragraphElement.insertAdjacentElement('afterend', copyButton);
}

function paginaInicial(){
    window.location.href = '../index.html';    
};

function editar(){
    // alert("Function Editar!");
    // console.log(senhasData);
    sessionStorage.setItem('senhasData', JSON.stringify(senhasData));
    window.location.href = 'editar.html'; 
};

function salvarArquivo(){
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(senhasData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    const dataAtual = gerarDataAtual();
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${nomeDoArquivo}${dataAtual}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
};

// Função para renderizar a tabela com os nomes dos sistemas em ordem alfabética
function renderTable() {
    const tableBody = document.querySelector('#sistemasTable tbody');
    tableBody.innerHTML = '';
    const lista = Array.isArray(senhasData.senhas) ? senhasData.senhas : [];
    const sistemasOrdenados = [...lista]
        .map((sistema, indexOriginal) => ({ sistema, indexOriginal }))
        .sort((a, b) => (a.sistema.nomeDoSistema || '').localeCompare(b.sistema.nomeDoSistema || ''));

    sistemasOrdenados.forEach(({ sistema, indexOriginal }) => {
        const row = document.createElement('tr');

        const nomeCell = document.createElement('td');
        nomeCell.textContent = sistema.nomeDoSistema || '';

        const acaoCell = document.createElement('td');
        acaoCell.classList.add('coluna-acao');
        const botaoCarregar = document.createElement('button');
        botaoCarregar.textContent = 'Carregar';
        botaoCarregar.classList.add('buttons');
        botaoCarregar.addEventListener('click', () => abrirSistema(indexOriginal));
        acaoCell.appendChild(botaoCarregar);

        row.appendChild(nomeCell);
        row.appendChild(acaoCell);
        tableBody.appendChild(row);
    });
};

function gerarDataAtual() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Janeiro é 0!
    const year = String(now.getFullYear());

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `_${day}-${month}-${year}_${hours}-${minutes}`;
}

