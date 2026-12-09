# Agent Notes

## Visão geral
Projeto estático (HTML/CSS/JS, sem build) para consulta de unidades da PCPE (nome, endereço, CEP, telefones e localização/mapa).

## Estrutura
- `index.html`: markup da página (busca, resultados e seção de detalhes).
- `css/estilo.css`: estilos.
- `js/script.js`: lógica da UI (filtro, renderização, carregamento da unidade, copiar/limpar).
- `js/unidades.js`: base de dados (`export { unidadesPoliciais }`).
- `img/`: imagens/ícones.

## Formato dos dados (`js/unidades.js`)
Cada item do array `unidadesPoliciais`:
```js
{
  "nomeDaUnidade": "...",
  "enderecoDaUnidade": "...", // sem CEP no final
  "cepDaUnidade": "00000-000", // string vazia quando não houver
  "telefoneDaUnidade": ["(00) 0000-0000"],
  "coordenadasDaUnidade": { "latitude": "...", "longitude": "..." }
}
```
- Manter o CEP separado em `cepDaUnidade` (não concatenar no endereço).
- `telefoneDaUnidade` é sempre array.
- Alguns registros podem ter CEP/coordenadas vazios ou endereço `"A ser instalada"`.

## Comportamento da UI
- Busca por nome (substring, case-insensitive) enquanto digita; sem resultados visíveis até haver texto.
- Botão `Carregar` no resultado preenche os detalhes e o mapa.
- Botão `Limpar` limpa input, resultados e dados carregados (volta ao estado inicial).
- Botões de cópia usam Clipboard API com fallback e mostram feedback visual `Copiado!` (sem `alert`).

## Validação
Não há testes automatizados. Após alterações em JS, validar sintaxe:
```bash
node --check js/script.js
node --check js/unidades.js
```

## Convenções
- Preservar estilo/nomes existentes (pt-BR, snake/camel como no código atual).
- Não adicionar comentários desnecessários.
- Ao alterar dados, manter JSON/objetos válidos (vírgulas entre propriedades) e encoding UTF-8.
