let senhasData = {};
let nomeDoArquivo;
const janelaDialog = document.getElementById("modal");

function escolherArquivo() {
    const fileInput = document.getElementById('file-input');
    const file = fileInput.files[0];
    nomeDoArquivo = pegarNomeArquivo(fileInput);

    if (file) {
        loadJSON(file);
    } else {
        alert("Por favor, selecione um arquivo JSON.");
    }
}

function pegarNomeArquivo(arquivoDeInput) {
    const nomeDoArquivoComExtensao = arquivoDeInput.files[0].name;
    const nomeDoArquivo = nomeDoArquivoComExtensao.substring(0, nomeDoArquivoComExtensao.lastIndexOf('.'));
    return nomeDoArquivo.replace(/(_\d{2}-\d{2}-\d{4}_\d{2}-\d{2})+$/, '');
}


function loadJSON(file) {
    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            senhasData = JSON.parse(event.target.result);
            // alert("Arquivo JSON carregado com sucesso!");
            // console.log(senhasData);
            carregarTabela();
            // closeModal();
        } catch (error) {
            alert("Erro ao carregar o arquivo JSON.");
            console.error(error);
        }
    };
    reader.readAsText(file);
}

function carregarTabela() {
    sessionStorage.setItem('senhasData', JSON.stringify(senhasData));
    sessionStorage.setItem('nomeDoArquivo', nomeDoArquivo);
    window.location.href = './pages/tabela.html';
};

function criarArquivo(){
    const novoArquivo = { senhas: [] };
    sessionStorage.setItem('senhasData', JSON.stringify(novoArquivo));
    sessionStorage.setItem('nomeDoArquivo', 'senhas_novo');
    window.location.href = './pages/editar.html';
};