# Gerador de Anexo Fotográfico - DTI/DINTER 1

Aplicação web (HTML, CSS e JavaScript puro) para montar **Anexos Fotográficos de Relatórios de Serviços Externos** em padrão A4, com visualização em tela e exportação por impressão/PDF.

## Funcionalidades

- **Padrão A4 para impressão/PDF:** Folha A4 (`210mm`) com margens de `2,54 cm` (`@page`) e layout limpo na impressão (`@media print`).
- **Cabeçalho institucional:** Brasão PCPE e bandeira de Pernambuco, com títulos editáveis, unidade exibida no cabeçalho e data do atendimento por extenso abaixo da unidade (ex.: `Quinta-feira, 17 de dezembro de 2026 às 16:40`), registrada quando a primeira foto é adicionada.
- **Controles condicionais:** Os botões **Limpar Fotos** e **Imprimir / Baixar PDF** aparecem somente quando há fotos adicionadas.
- **Busca de unidade (autocomplete):** O campo "Unidade / Título do Local" pesquisa no `dados.json` (base de unidades) e preenche o título ao selecionar/digitar.
- **Repetição do cabeçalho na impressão:** O cabeçalho é repetido no topo das páginas quando há várias fotos.
- **Ordenação por orientação:** Fotos em **paisagem** são agrupadas antes das fotos em **retrato**.
- **Gerenciamento de fotos:** Adição múltipla, remoção individual (botão `×`) e limpeza total.
- **Responsividade (preview):** Painel e visualização adaptam-se a telas menores; em tablet as fotos ficam em 2 colunas e em celular em 1 coluna. Na impressão/PDF, mantém-se o formato A4 (2 fotos por linha, largura de `7,5 cm`).
- **Rodapé:** Link para `https://tthiagocarlosdev.com.br/` (oculto na impressão).

## Estrutura do Projeto

```text
├── index.html          # Estrutura da interface e da folha A4
├── style.css           # Estilos de tela, responsividade e regras de impressão
├── script.js           # Busca de unidades, leitura/renderização das fotos e controles
├── dados.json          # Base de unidades (unidade/diretoria) usada no autocomplete
└── imagens/
    ├── bandeiraPcpeAtual.png       # Brasão da Polícia Civil de Pernambuco
    ├── bandeira_pernambuco.jpg     # Bandeira do Estado de Pernambuco
    └── images-solid-full.svg       # Favicon
```

## Como Usar

1. Abra o projeto em um navegador moderno (ou sirva a pasta com um servidor local).
2. Digite a unidade no campo **Unidade / Título do Local** e selecione uma sugestão (ou edite manualmente).
3. Selecione as fotos do atendimento (múltiplas).
4. Para remover uma foto específica, use o botão **`×`** sobre a imagem.
5. Clique em **Imprimir / Baixar PDF** e escolha **Salvar como PDF**.

> **Dica:** Na janela de impressão, desmarque **"Cabeçalhos e rodapés"** do navegador.
> **Obs.:** Como a busca usa `fetch('dados.json')`, em alguns navegadores pode ser necessário abrir via servidor local (ex.: `python3 -m http.server`).

## Tecnologias Utilizadas

- **HTML5**
- **CSS3** (Flexbox/Grid, media queries, `@media print`)
- **JavaScript (ES6+)** (`fetch`, `FileReader`, `Promise.all`)
