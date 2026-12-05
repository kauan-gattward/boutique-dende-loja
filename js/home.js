(function () {
  var destaques = document.getElementById("grade-destaques");
  if (!destaques || !globalThis.BD) return;
  var BD = globalThis.BD;
  destaques.innerHTML = BD.PRODUTOS.filter(function (p) { return p.destaque; }).map(BD.cardProduto).join("");
  var novidades = document.getElementById("grade-novidades");
  if (novidades) {
    novidades.innerHTML = BD.PRODUTOS.filter(function (p) { return p.novidade; }).map(BD.cardProduto).join("");
  }
  var contagem = document.getElementById("contagem-catalogo");
  if (contagem) contagem.textContent = BD.PRODUTOS.length + " peças de exemplo neste catálogo";
})();
