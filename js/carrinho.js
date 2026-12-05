(function () {
  var raiz = document.getElementById("carrinho-raiz");
  if (!raiz || !globalThis.BD) return;
  var BD = globalThis.BD;
  var freteEscolhido = BD.lerSession(BD.CFG.armazenamento.frete, "");
  var cepValor = "";
  var consulta = null;

  function render() {
    var linhas = BD.linhasCarrinho();
    if (!linhas.length) {
      raiz.innerHTML = '<div class="pagina envolve">' + BD.migalhas([{ nome: "Carrinho" }]) +
        '<h1>Carrinho</h1><div class="caixa"><p>Sua sacola está vazia.</p><p><a class="btn" href="produtos.html">Ver peças</a></p></div></div>';
      return;
    }
    var listaFrete = consulta ? BD.fretesParaContexto({ consultou: true, ok: !!consulta.ok, cidade: consulta.cidade || "" }) : [];
    var frete = listaFrete.filter(function (item) { return item.id === freteEscolhido; })[0] || null;
    var total = BD.subtotal() + (frete ? frete.preco : 0);
    var avisoCep = !consulta ? "Calcule pelo CEP para ver entrega em Ilhéus, retirada, PAC e SEDEX." : (consulta.ok ? "CEP de " + consulta.cidade + ". Valores de exemplo, não são a tabela dos Correios." : "Consulta de CEP indisponível. Os fretes de exemplo continuam disponíveis.");
    var opcoesFrete = consulta ? BD.htmlFretes(frete ? frete.id : "", "frete-carrinho", listaFrete) : "";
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
      '<div class="cep-linha"><label class="campo"><span>CEP</span><input id="cep-carrinho" inputmode="numeric" maxlength="9" placeholder="00000-000" value="' + BD.esc(cepValor) + '"></label>' +
      '<button type="button" class="btn ghost sm" id="calcular-frete-carrinho">Calcular</button></div>' +
      '<p class="nota">' + BD.esc(avisoCep) + '</p><div id="fretes-carrinho">' + opcoesFrete + "</div></fieldset>" +
      '<div class="linha-preco"><span>' + (frete ? "Total com a entrega de exemplo" : "Total sem entrega") + "</span><strong>" + BD.brl(frete ? total : BD.subtotal()) + "</strong></div>" +
      '<p><a class="btn cheia" href="checkout.html">Fechar pedido</a></p><p><a href="produtos.html">Continuar escolhendo</a></p></aside></div></div>';
    var marcado = raiz.querySelector('input[name="frete-carrinho"]:checked');
    if (!marcado && raiz.querySelector('input[name="frete-carrinho"]')) {
      /* nenhuma pré-seleção obrigatória */
    }
  }

  raiz.addEventListener("click", function (evento) {
    if (evento.target.id === "calcular-frete-carrinho") {
      var cep = BD.digitos(cepValor);
      if (cep.length !== 8) {
        BD.toast("Informe um CEP com 8 números.");
        return;
      }
      evento.target.disabled = true;
      evento.target.textContent = "Consultando…";
      BD.consultarCep(cep).then(function (resultado) {
        consulta = resultado;
        var lista = BD.fretesParaContexto({ consultou: true, ok: !!resultado.ok, cidade: resultado.cidade || "" });
        if (!lista.some(function (item) { return item.id === freteEscolhido; })) freteEscolhido = "";
        render();
      });
      return;
    }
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
