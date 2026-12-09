# Finnex — Projeto Fintech (FIAP ADS)

Tela de Dashboard do Finnex (dezembro de 2026): saldo, gráfico de receitas e despesas, indicadores, transações recentes e ações rápidas.

## Como abrir
Basta abrir o arquivo `index.html` no navegador. O CSS do Tailwind já está compilado em `css/style.css`, então não é preciso instalar nada.

## Estrutura
- `index.html` — estrutura da tela
- `css/style.css` — CSS final (Tailwind compilado + padrões visuais)
- `src/input.css` — CSS de origem com os componentes da identidade visual
- `tailwind.config.js` — cores e fonte do projeto

## Recompilar o CSS (opcional)
```
npm install
npx tailwindcss -i src/input.css -o css/style.css
```
