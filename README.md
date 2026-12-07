# Fatto a Mano – Ristorante Italiano

Site do restaurante Fatto a Mano, desenvolvido em React com Vite.
Trabalho final da disciplina Frameworks2: evolução do projeto do primeiro semestre.

**Integrantes:** Fabiola F Machado, Lorena G Gomes, Luis Eduardo Zimmer

## Recursos implementados

| Requisito | Onde está |
|---|---|
| `fetch()` – consumo de dados de um JSON externo | `src/components/Cardapio.jsx` (lê `public/cardapio.json`) |
| `useState()` – estado dos pratos, busca, categoria, carregamento e erro | `src/components/Cardapio.jsx` |
| `useEffect()` – faz a requisição quando o componente é carregado | `src/components/Cardapio.jsx` |
| `map()` – mostra os pratos e os botões de categoria | `Cardapio.jsx` e `FiltroCardapio.jsx` |
| `filter()` – busca por nome/ingrediente e filtro por categoria | `src/components/Cardapio.jsx` |
| Componentização | pasta `src/components`, com um único arquivo de estilos (`src/index.css`) |

### Melhorias extras
- Filtro por categoria (Entrada, Prato principal, Sobremesa) gerado a partir dos dados
- Busca pelo nome do prato ou pela descrição (ingredientes)
- Mensagens de "Carregando...", "Nenhum prato encontrado" e erro de carregamento
- Preço formatado em reais (R$)

## Como rodar

```bash
npm install
npm run dev
```
