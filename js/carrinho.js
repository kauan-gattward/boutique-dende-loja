(function () {
  var raiz = document.getElementById("carrinho-raiz");
  if (!raiz || !globalThis.BD) return;
  var BD = globalThis.BD;
  var freteEscolhido = BD.lerSession(BD.CFG.armazenamento.frete, "");
  var cepValor = "";

  function render() {
    var linhas = BD.linhasCarrinho();
    if (!linhas.length) {
      raiz.innerHTML = '<div class="pagina envolve">' + BD.migalhas([{ nome: "Carrinho" }]) +
        '<h1>Carrinho</h1><div class="caixa"><p>Sua sacola está vazia.</p><p><a class="btn" href="produtos.html">Ver peças</a></p></div></div>';
      return;
    }
    var frete = BD.fretePorId(freteEscolhido);
    var total = BD.subtotal() + (frete ? frete.preco : 0);
    var itens = linhas.map(function (linha) {
      var item = linha.item;
      var chave = BD.chaveItem(item.id, item.cor, item.tamanho);
      var foto = linha.produto.imagens[0];
      return '<article class="item-carrinho"><a href="produto.html?id=' + encodeURIComponent(linha.produto.id) + '"><img src="' + BD.esc(foto.src) + '" alt="' + BD.esc(foto.alt) + '"></a>' +
        '<div><h3><a href="produto.html?id=' + encodeURIComponent(linha.produto.id) + '">' + BD.esc(linha.produto.nome) + "</a></h3>" +
        "<p>" + BD.esc(item.cor) + " · " + BD.esc(item.tamanho) + "</p>" +
        '<div class="linha-preco"><div class="qtd">' +
          '<button type="button" data-acao="menos" data-chave="' + BD.esc(chave) + '" aria-label="Diminuir">−</button><span>' + BD.esc(item.qtd) + "</span>" +
          '<button type="button" data-acao="mais" data-chave="' + BD.esc(chave) + '" aria-label="Aumentar">+</button></div>' +
          "<strong>" + BD.brl(linha.total) + "</strong></div>" +
        '<button type="button" class="link-texto" data-acao="remover" data-chave="' + BD.esc(chave) + '">Remover</button></div></article>';
    }).join("");
    raiz.innerHTML = '<div class="pagina envolve">' + BD.migalhas([{ nome: "Carrinho" }]) +
      "<h1>Carrinho</h1><div class=\"carrinho-layout\"><div>" + itens + "</div>" +
      '<aside class="resumo"><h2>Resumo</h2><div class="linha-preco"><span>Subtotal</span><strong>' + BD.brl(BD.subtotal()) + "</strong></div>" +
      "<fieldset><legend>Estimativa de entrega (exemplo)</legend>" +
      '<label class="campo"><span>CEP</span><input id="cep-carrinho" inputmode="numeric" maxlength="9" placeholder="00000-000" value="' + BD.esc(cepValor) + '"></label>' +
      '<div id="fretes-carrinho">' + BD.htmlFretes(freteEscolhido, "frete-carrinho") + "</div>" +
      '<p class="nota">Os preços e prazos não vêm dos Correios. São exemplos e ainda não foram fechados com a loja.</p></fieldset>' +
      '<div class="linha-preco"><span>' + (frete ? "Total com a entrega de exemplo" : "Total sem entrega") + "</span><strong>" + BD.brl(frete ? total : BD.subtotal()) + "</strong></div>" +
      '<p><a class="btn cheia" href="checkout.html">Fechar pedido</a></p><p><a href="produtos.html">Continuar escolhendo</a></p></aside></div></div>';
    var marcado = raiz.querySelector('input[name="frete-carrinho"]:checked');
    if (!marcado && raiz.querySelector('input[name="frete-carrinho"]')) {
      /* nenhuma pré-seleção obrigatória */
    }
  }

  raiz.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-acao]");
    if (!botao) return;
    var acao = botao.getAttribute("data-acao");
    var chave = botao.getAttribute("data-chave");
    if (acao === "mais") BD.alterarQtd(chave, 1);
    if (acao === "menos") BD.alterarQtd(chave, -1);
    if (acao === "remover") BD.remover(chave);
  });

  raiz.addEventListener("input", function (evento) {
    if (evento.target.id === "cep-carrinho") cepValor = evento.target.value;
  });

  raiz.addEventListener("change", function (evento) {
    if (evento.target.name !== "frete-carrinho") return;
    if (BD.digitos(cepValor).length !== 8) {
      evento.target.checked = false;
      BD.toast("Informe um CEP com 8 números para ver a estimativa.");
      return;
    }
    freteEscolhido = evento.target.value;
    BD.gravarSession(BD.CFG.armazenamento.frete, freteEscolhido);
    render();
  });

  document.addEventListener("bd:carrinho", render);
  render();
})();
