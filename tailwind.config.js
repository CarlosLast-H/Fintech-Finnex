// Configuração do Tailwind: arquivos analisados, cores e fonte do projeto
module.exports = {
  // Arquivo(s) que o Tailwind analisa para gerar só as classes usadas
  content: ["./index.html"],
  theme: {
    extend: {
      // Cores da identidade visual do Finnex e dos indicadores
      colors: {
        finnex: "#6EFF9A",          // verde da marca (logo)
        menta: "#A7F3D0",           // cor do card Saldo Atual
        lima: "#D9F99D",            // cor do card Receitas
        pessego: "#FED7AA",         // cor do card Despesas
        lavanda: "#E9D5FF",         // cor do card Investimentos
        creme: "#FEF3C7",           // cor do card Poupança
        rosa: "#FBCFE8",            // pendentes
        entrada: "#16A34A",
        saida: "#EF4444",
      },
      // Fonte principal (Inter) com alternativas caso não carregue
      fontFamily: { sans: ["Inter", "Segoe UI", "Roboto", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
