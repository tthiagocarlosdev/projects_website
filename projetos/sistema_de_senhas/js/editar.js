let senhasData;
let nomeDoArquivo;

window.onload = function(){
    senhasData = JSON.parse(sessionStorage.getItem('senhasData')) || { senhas: [] };
    if (!Array.isArray(senhasData.senhas)) {
        senhasData.senhas = [];
    }
    nomeDoArquivo = (sessionStorage.getItem('nomeDoArquivo') || 'senhas').replace(/(_\d{2}-\d{2}-\d{4}_\d{2}-\d{2})+$/, '');
    console.log(senhasData);
    renderizarSistemas();
};

// Receber dados existentes de sessionStorage
// const senhasData = JSON.parse(sessionStorage.getItem('senhasData')) || { senhas: [] };
        
function renderizarSistemas() {
    const listaSistemas = document.getElementById('sistemasList');
    listaSistemas.innerHTML = '';  // Limpa a lista para evitar duplicações

    senhasData.senhas.forEach((sistema, index) => {
        const li = document.createElement('li');

        const nome = document.createElement('span');
        nome.textContent = sistema.nomeDoSistema || '(sem nome)';

        li.classList.add('sistema-item');
        li.classList.add('display-flex-center-center');

        // Botão de editar
        const editButton = document.createElement('button');
        editButton.textContent = 'Editar';
        editButton.classList.add('buttons');
        editButton.addEventListener('click', () => preencherFormulario(index));

        // Botão de excluir
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Excluir';
        deleteButton.classList.add('buttons');
        deleteButton.addEventListener('click', () => excluirSistema(index));

        const acoes = document.createElement('div');
        acoes.classList.add('acoes-sistema');
        acoes.appendChild(editButton);
        acoes.appendChild(deleteButton);

        li.appendChild(nome);
        li.appendChild(acoes);
        listaSistemas.appendChild(li);
    });
}

function preencherFormulario(index) {
    const sistema = senhasData.senhas[index];
    document.getElementById('nomeDoSistema').value = sistema.nomeDoSistema || '';
    document.getElementById('endereco').value = sistema.endereco || '';
    document.getElementById('login').value = sistema.login || '';
    document.getElementById('senha').value = sistema.senha || '';
    const outros = sistema.outros || { outrosNomes: [], outrosSenhas: [] };
    document.getElementById('outrosNomes').value = Array.isArray(outros.outrosNomes) ? outros.outrosNomes.join(', ') : '';
    document.getElementById('outrosSenhas').value = Array.isArray(outros.outrosSenhas) ? outros.outrosSenhas.join(', ') : '';
    document.getElementById('sistemaForm').dataset.index = index;
}

function excluirSistema(index) {
    senhasData.senhas.splice(index, 1);
    persistirDados();
    renderizarSistemas();
}

function persistirDados() {
    sessionStorage.setItem('senhasData', JSON.stringify(senhasData));
    sessionStorage.setItem('nomeDoArquivo', nomeDoArquivo);
}

document.getElementById('sistemaForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const index = this.dataset.index;

    const sistemaAtualizado = {
        nomeDoSistema: document.getElementById('nomeDoSistema').value.trim(),
        endereco: document.getElementById('endereco').value.trim(),
        login: document.getElementById('login').value.trim(),
        senha: document.getElementById('senha').value.trim(),
        outros: {
            outrosNomes: document.getElementById('outrosNomes').value.split(',').map(nome => nome.trim()).filter(Boolean),
            outrosSenhas: document.getElementById('outrosSenhas').value.split(',').map(senha => senha.trim()).filter(Boolean)
        }
    };

    if (index !== undefined && index !== "") {
        senhasData.senhas[index] = sistemaAtualizado; // Atualizar sistema existente
    } else {
        senhasData.senhas.push(sistemaAtualizado); // Adicionar novo sistema
    }

    this.reset(); // Resetar o formulário
    delete this.dataset.index;
    persistirDados();
    renderizarSistemas();
    console.log(senhasData);
});

function gerarDataAtual() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear());
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `_${day}-${month}-${year}_${hours}-${minutes}`;
}

function baixarJson() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(senhasData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    const dataAtual = gerarDataAtual();
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${nomeDoArquivo}${dataAtual}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

document.getElementById('downloadJson').addEventListener('click', baixarJson);
document.getElementById('cancelarEdicao').addEventListener('click', function() {
    const form = document.getElementById('sistemaForm');
    form.reset();
    delete form.dataset.index;
});

// Renderizar a lista de sistemas ao carregar a página
// window.onload = renderizarSistemas;