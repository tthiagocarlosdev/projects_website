document.addEventListener('DOMContentLoaded', () => {
    const inputUnidade = document.getElementById('input-unidade');
    const textoUnidade = document.getElementById('texto-unidade');
    const textoData = document.getElementById('texto-data');
    const resultadosUnidade = document.getElementById('resultados-unidade');
    const inputFotos = document.getElementById('input-fotos');
    const containerFotos = document.getElementById('container-fotos');
    const btnLimpar = document.getElementById('btn-limpar');
    const btnImprimir = document.getElementById('btn-imprimir');

    let listaImagens = [];
    let bancoDados = [];
    let dataAtendimento = null;

    async function carregarDados() {
        try {
            const resposta = await fetch('dados.json');
            if (!resposta.ok) throw new Error('Falha ao carregar dados.json');
            bancoDados = await resposta.json();
        } catch (erro) {
            console.error(erro);
            resultadosUnidade.innerHTML = '<div class="status-msg">Erro ao carregar a base de unidades.</div>';
        }
    }

    function atualizarTitulo(valor) {
        textoUnidade.textContent = valor.trim() || 'UNIDADE POLICIAL';
    }

    function mostrarResultados(html) {
        resultadosUnidade.innerHTML = html;
        resultadosUnidade.classList.add('visivel');
    }

    function ocultarResultados() {
        resultadosUnidade.classList.remove('visivel');
    }

    function executarPesquisa() {
        const termo = inputUnidade.value.toLowerCase().trim();

        if (termo === '') {
            mostrarResultados('<div class="status-msg">Digite para pesquisar uma unidade.</div>');
            return;
        }

        const filtrados = bancoDados.filter(item =>
            item.unidade.toLowerCase().includes(termo)
        ).slice(0, 30);

        if (filtrados.length === 0) {
            mostrarResultados('<div class="status-msg">Nenhuma unidade encontrada.</div>');
            return;
        }

        resultadosUnidade.innerHTML = '';
        filtrados.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'resultado-item';
            itemDiv.innerHTML = `
                <div class="unidade-nome">${item.unidade}</div>
                <div class="diretoria-nome">${item.diretoria}</div>
            `;
            itemDiv.addEventListener('mousedown', (e) => {
                e.preventDefault();
                inputUnidade.value = item.unidade;
                atualizarTitulo(item.unidade);
                ocultarResultados();
            });
            resultadosUnidade.appendChild(itemDiv);
        });
        resultadosUnidade.classList.add('visivel');
    }

    // Atualiza o nome da unidade em tempo real e pesquisa na base
    inputUnidade.addEventListener('input', (e) => {
        atualizarTitulo(e.target.value);
        executarPesquisa();
    });

    inputUnidade.addEventListener('focus', executarPesquisa);
    inputUnidade.addEventListener('blur', () => {
        setTimeout(ocultarResultados, 120);
    });

    // Botão imprimir / salvar como PDF
    btnImprimir.addEventListener('click', () => {
        window.print();
    });

    carregarDados();

    // Processar fotos selecionadas
    inputFotos.addEventListener('change', async (e) => {
        const arquivos = Array.from(e.target.files);
        if (arquivos.length === 0) return;

        const promessas = arquivos.map(arquivo => {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        const orientacao = img.width >= img.height ? 'paisagem' : 'retrato';
                        resolve({
                            id: Date.now() + Math.random(),
                            src: event.target.result,
                            orientacao: orientacao
                        });
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(arquivo);
            });
        });

        const novasImagens = await Promise.all(promessas);
        listaImagens = listaImagens.concat(novasImagens);
        renderizarFotos();
        
        inputFotos.value = '';
    });

    // Remove uma foto específica pelo ID e reorganiza a grade
    function removerFoto(id) {
        listaImagens = listaImagens.filter(item => item.id !== id);
        renderizarFotos();
    }

    // Cria um contêiner exclusivo para cada orientação
    function criarBlocoFotos(fotos) {
        const grupoDiv = document.createElement('div');
        grupoDiv.className = 'grupo-fotos';

        fotos.forEach(foto => {
            const div = document.createElement('div');
            div.className = 'foto-wrapper';

            const img = document.createElement('img');
            img.src = foto.src;

            const btnExcluir = document.createElement('button');
            btnExcluir.type = 'button';
            btnExcluir.className = 'btn-excluir-foto';
            btnExcluir.title = 'Excluir esta foto';
            btnExcluir.innerHTML = '&times;';
            btnExcluir.addEventListener('click', () => removerFoto(foto.id));

            div.appendChild(img);
            div.appendChild(btnExcluir);
            grupoDiv.appendChild(div);
        });

        return grupoDiv;
    }

    function formatarDataAtual() {
        const formatada = new Intl.DateTimeFormat('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date());
        return formatada.charAt(0).toUpperCase() + formatada.slice(1);
    }

    // Renderiza paisagens primeiro e retratos em um novo bloco abaixo
    function atualizarEstadoPagina() {
        const temFotos = listaImagens.length > 0;
        document.body.classList.toggle('sem-fotos', !temFotos);

        if (temFotos && !dataAtendimento) {
            dataAtendimento = formatarDataAtual();
        } else if (!temFotos) {
            dataAtendimento = null;
        }
        textoData.textContent = dataAtendimento || '';
    }

    function renderizarFotos() {
        containerFotos.innerHTML = '';

        if (listaImagens.length === 0) {
            containerFotos.innerHTML = '<div class="aviso-vazio">Selecione as imagens no painel acima para montar o relatório automaticamente.</div>';
            atualizarEstadoPagina();
            return;
        }

        const paisagens = listaImagens.filter(item => item.orientacao === 'paisagem');
        const retratos = listaImagens.filter(item => item.orientacao === 'retrato');

        if (paisagens.length > 0) {
            containerFotos.appendChild(criarBlocoFotos(paisagens));
        }

        if (retratos.length > 0) {
            containerFotos.appendChild(criarBlocoFotos(retratos));
        }

        atualizarEstadoPagina();
    }

    // Botão para limpar todas as fotos
    btnLimpar.addEventListener('click', () => {
        listaImagens = [];
        renderizarFotos();
    });

    atualizarEstadoPagina();
});
