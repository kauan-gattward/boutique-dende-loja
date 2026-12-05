(function () {
  var raiz = document.getElementById("checkout-raiz");
  if (!raiz || !globalThis.BD) return;
  var BD = globalThis.BD;
  var CFG = BD.CFG;
  var mapa = { dados: 1, entrega: 2, pagamento: 3, confirmacao: 4 };
  var nomes = { 1: "dados", 2: "entrega", 3: "pagamento", 4: "confirmacao" };

  function vazio() {
    return {
      dados: { nome: "", email: "", telefone: "" },
      entrega: { freteId: BD.lerSession(CFG.armazenamento.frete, "") || "", cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "" },
      pagamentoId: ""
    };
  }

  var estado = BD.lerSession(CFG.armazenamento.checkout, null) || vazio();
  if (!estado.dados) estado = vazio();

  function emailOk(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor || "").trim());
  }

  function dadosOk() {
    var d = estado.dados;
    return d.nome.trim().length >= 3 && emailOk(d.email) && BD.digitos(d.telefone).length >= 10;
  }

  function freteAtual() {
    return BD.fretePorId(estado.entrega.freteId);
  }

  function entregaOk() {
    var frete = freteAtual();
    if (!frete) return false;
    if (!frete.pedeEndereco) return true;
    var e = estado.entrega;
    return BD.digitos(e.cep).length === 8 && e.rua.trim() && e.numero.trim() && e.bairro.trim() && e.cidade.trim();
  }

  function pagamentoOk() {
    return !!BD.pagamentoPorId(estado.pagamentoId);
  }

  function pedidoSalvo() {
    return BD.lerSession(CFG.armazenamento.pedido, null);
  }

  function salvar() {
    BD.gravarSession(CFG.armazenamento.checkout, estado);
  }

  function etapaAtual() {
    var hash = (location.hash || "").replace("#", "");
    var etapa = mapa[hash] || 1;
    if (etapa === 4) return pedidoSalvo() ? 4 : (BD.linhasCarrinho().length ? 1 : 4);
    if (!BD.linhasCarrinho().length) return pedidoSalvo() ? 4 : 0;
    if (etapa > 1 && !dadosOk()) return 1;
    if (etapa > 2 && !entregaOk()) return 2;
    if (etapa > 3 && !pagamentoOk()) return 3;
    return etapa;
  }

  function ir(etapa) {
    history.replaceState(null, "", "checkout.html#" + (nomes[etapa] || "dados"));
    render();
  }

  function lerFormulario() {
    var form = raiz.querySelector("form");
    if (!form) return;
    var dados = new FormData(form);
    if (form.id === "form-dados") {
      estado.dados.nome = String(dados.get("nome") || "").trim();
      estado.dados.email = String(dados.get("email") || "").trim();
      estado.dados.telefone = String(dados.get("telefone") || "").trim();
    }
    if (form.id === "form-entrega") {
      estado.entrega.freteId = String(dados.get("frete") || "");
      if (form.elements.rua) {
        estado.entrega.cep = String(dados.get("cep") || "");
        estado.entrega.rua = String(dados.get("rua") || "").trim();
        estado.entrega.numero = String(dados.get("numero") || "").trim();
        estado.entrega.complemento = String(dados.get("complemento") || "").trim();
        estado.entrega.bairro = String(dados.get("bairro") || "").trim();
        estado.entrega.cidade = String(dados.get("cidade") || "").trim();
      }
      BD.gravarSession(CFG.armazenamento.frete, estado.entrega.freteId);
    }
    if (form.id === "form-pagamento") {
      estado.pagamentoId = String(dados.get("pagamento") || "");
    }
    salvar();
  }

  function errosDados() {
    var d = estado.dados;
    if (d.nome.trim().length < 3) return "Escreva o nome de quem recebe.";
    if (!emailOk(d.email)) return "O e-mail precisa ter o formato nome@dominio.com.";
    if (BD.digitos(d.telefone).length < 10) return "O telefone precisa ter DDD e número.";
    return "";
  }

  function errosEntrega() {
    if (!freteAtual()) return "Escolha uma forma de entrega de exemplo.";
    if (!freteAtual().pedeEndereco) return "";
    var e = estado.entrega;
    if (BD.digitos(e.cep).length !== 8) return "Informe um CEP com 8 números.";
    if (!e.rua.trim() || !e.numero.trim() || !e.bairro.trim() || !e.cidade.trim()) return "Preencha rua, número, bairro e cidade.";
    return "";
  }

  function resumoLateral() {
    var linhas = BD.linhasCarrinho();
    var frete = freteAtual();
    var sub = BD.subtotal();
    var total = sub + (frete ? frete.preco : 0);
    var itens = linhas.map(function (linha) {
      return "<li>" + BD.esc(linha.produto.nome) + " · " + BD.esc(linha.item.cor) + " / " + BD.esc(linha.item.tamanho) + " · " + linha.item.qtd + "×</li>";
    }).join("");
    return '<aside class="resumo"><h2>Seu pedido</h2><ul class="lista-pedido">' + itens + "</ul>" +
      '<div class="linha-preco"><span>Subtotal</span><strong>' + BD.brl(sub) + "</strong></div>" +
      '<div class="linha-preco"><span>Entrega</span><strong>' + (frete ? BD.precoFrete(frete) : "a escolher") + "</strong></div>" +
      '<div class="linha-preco"><span>Total</span><strong>' + BD.brl(frete ? total : sub) + "</strong></div>" +
      '<p class="nota">Simulação. Nenhum valor será cobrado.</p><p><a href="carrinho.html">Editar carrinho</a></p></aside>';
  }

  function passos(etapa) {
    var rotulos = ["Dados", "Entrega", "Pagamento", "Confirmação"];
    return '<ol class="passos">' + rotulos.map(function (rotulo, indice) {
      var n = indice + 1;
      var classe = n === etapa ? "ativo" : (n < etapa ? "feito" : "");
      var disabled = n > etapa ? " disabled" : "";
      return '<li class="' + classe + '"><button type="button" data-etapa="' + n + '"' + disabled + ">" + rotulo + "</button></li>";
    }).join("") + "</ol>";
  }

  function htmlDados(erro) {
    var d = estado.dados;
    return '<form id="form-dados" novalidate><div class="campos">' +
      '<p class="caixa-aviso">Simulação de compra. Estes dados ficam só nesta aba do navegador e não são enviados.</p>' +
      campo("Nome", "nome", "text", d.nome, "name") +
      campo("E-mail", "email", "email", d.email, "email") +
      campo("Telefone", "telefone", "tel", d.telefone, "tel") +
      '<p class="erro" role="alert">' + BD.esc(erro || "") + "</p>" +
      '<button class="btn" type="submit">Continuar para entrega</button></div></form>';
  }

  function campo(rotulo, nome, tipo, valor, auto) {
    return '<label class="campo"><span>' + rotulo + '</span><input name="' + nome + '" type="' + tipo + '" maxlength="80" autocomplete="' + auto + '" value="' + BD.esc(valor) + '"></label>';
  }

  function htmlEntrega(erro) {
    var e = estado.entrega;
    var frete = freteAtual();
    var endereco = !frete || frete.pedeEndereco ? '<div class="campos">' +
      campo("CEP", "cep", "text", e.cep, "postal-code") +
      campo("Rua", "rua", "text", e.rua, "address-line1") +
      campo("Número", "numero", "text", e.numero, "off") +
      campo("Complemento", "complemento", "text", e.complemento, "off") +
      campo("Bairro", "bairro", "text", e.bairro, "off") +
      campo("Cidade", "cidade", "text", e.cidade, "address-level2") +
      "</div>" : '<p class="caixa">Retirada em ' + BD.esc(CFG.local.nome) + ", " + BD.esc(CFG.local.linha) + ". " + BD.esc(CFG.local.horario) + "</p>";
    return '<form id="form-entrega" novalidate>' + BD.htmlFretes(e.freteId, "frete") + endereco +
      '<p class="erro" role="alert">' + BD.esc(erro || "") + '</p><div class="ctas"><button type="button" class="btn ghost" data-voltar="1">Voltar</button><button class="btn" type="submit">Continuar para pagamento</button></div></form>';
  }

  function htmlExtraPagamento() {
    var pagamento = BD.pagamentoPorId(estado.pagamentoId);
    if (!pagamento) return "";
    if (pagamento.id === "pix") {
      return '<div class="caixa"><p><strong>Pix de mentira</strong></p><div class="qr-falso" role="img" aria-label="Desenho ilustrativo, não é um QR de pagamento"></div><p class="codigo-falso">SIMULACAO-NAO-E-PIX</p><p class="nota">Não escaneie. Não é um código Pix.</p><button type="button" class="btn ghost sm" id="copiar-pix">Copiar código fictício</button></div>';
    }
    if (pagamento.id === "cartao") {
      return '<div class="cartao-falso" aria-hidden="true"><span>Cartão simulado</span><strong>•••• •••• •••• ••••</strong><small>Nenhum número é digitado nem guardado</small></div>';
    }
    if (pagamento.id === "whatsapp") {
      var texto = textoPedido(rascunho());
      return '<div class="caixa"><p><strong>Mensagem que será aberta no WhatsApp</strong></p><pre class="codigo-falso">' + BD.esc(texto) + '</pre><a class="btn ghost sm" id="abrir-whats" target="_blank" rel="noopener" href="' + BD.esc(BD.linkWhatsapp(texto)) + '">Abrir conversa</a><p class="nota">A conversa não conclui o pedido sozinha. Nada é enviado até você tocar no botão.</p></div>';
    }
    return "";
  }

  function htmlPagamento(erro) {
    var opcoes = BD.pagamentosAtivos().map(function (item) {
      return '<label class="opcao-frete"><input type="radio" name="pagamento" value="' + BD.esc(item.id) + '"' + (estado.pagamentoId === item.id ? " checked" : "") + "><span><strong>" + BD.esc(item.nome) + "</strong><em>" + BD.esc(item.texto) + "</em></span></label>";
    }).join("");
    return '<form id="form-pagamento" novalidate>' + opcoes + '<div id="pagamento-extra">' + htmlExtraPagamento() + "</div>" +
      '<p class="erro" role="alert">' + BD.esc(erro || "") + '</p><div class="ctas"><button type="button" class="btn ghost" data-voltar="2">Voltar</button><button class="btn" type="submit">Concluir simulação</button></div></form>';
  }

  function rascunho() {
    var frete = freteAtual() || { nome: "A definir", preco: 0, prazo: "" };
    var linhas = BD.linhasCarrinho();
    return {
      numero: "rascunho",
      itens: linhas.map(function (linha) {
        return {
          nome: linha.produto.nome,
          cor: linha.item.cor,
          tamanho: linha.item.tamanho,
          qtd: linha.item.qtd,
          preco: linha.produto.preco
        };
      }),
      subtotal: BD.subtotal(),
      frete: frete,
      total: BD.subtotal() + frete.preco,
      dados: estado.dados,
      endereco: frete.pedeEndereco ? estado.entrega : null
    };
  }

  function textoPedido(pedido) {
    var linhas = pedido.itens.map(function (item) {
      return "• " + item.nome + " — " + item.cor + " / " + item.tamanho + " — " + item.qtd + "x — " + BD.brl(item.preco * item.qtd);
    });
    var endereco = pedido.endereco
      ? "Endereço: " + BD.formatarEndereco(pedido.endereco)
      : "Retirada: " + CFG.local.nome + ", " + CFG.local.linha;
    return [
      "Olá, Tay e Dulce! Quero finalizar um pedido (protótipo, sem pagamento).",
      "",
      linhas.join("\n"),
      "",
      "Subtotal: " + BD.brl(pedido.subtotal),
      "Entrega: " + pedido.frete.nome + " — " + (pedido.frete.preco === 0 ? "Grátis" : BD.brl(pedido.frete.preco)) + " (" + pedido.frete.prazo + ")",
      "Total: " + BD.brl(pedido.total),
      "",
      "Nome: " + pedido.dados.nome,
      "E-mail: " + pedido.dados.email,
      "Telefone: " + pedido.dados.telefone,
      endereco,
      "",
      "Pedido de exemplo " + pedido.numero + "."
    ].join("\n");
  }

  function concluir() {
    var linhas = BD.linhasCarrinho();
    if (!linhas.length || !dadosOk() || !entregaOk() || !pagamentoOk()) return;
    var frete = freteAtual();
    var pagamento = BD.pagamentoPorId(estado.pagamentoId);
    var pedido = {
      numero: "BD-" + String(Math.floor(1000 + Math.random() * 9000)),
      quando: new Date().toISOString(),
      itens: linhas.map(function (linha) {
        return {
          nome: linha.produto.nome,
          cor: linha.item.cor,
          tamanho: linha.item.tamanho,
          qtd: Number(linha.item.qtd),
          preco: linha.produto.preco,
          imagem: linha.produto.imagens[0].src
        };
      }),
      subtotal: BD.subtotal(),
      frete: { id: frete.id, nome: frete.nome, preco: frete.preco, prazo: frete.prazo },
      total: BD.subtotal() + frete.preco,
      dados: { nome: estado.dados.nome, email: estado.dados.email, telefone: estado.dados.telefone },
      endereco: frete.pedeEndereco ? {
        cep: estado.entrega.cep,
        rua: estado.entrega.rua,
        numero: estado.entrega.numero,
        complemento: estado.entrega.complemento,
        bairro: estado.entrega.bairro,
        cidade: estado.entrega.cidade
      } : null,
      pagamento: { id: pagamento.id, nome: pagamento.nome }
    };
    BD.gravarSession(CFG.armazenamento.pedido, pedido);
    BD.esvaziar();
    BD.apagarSession(CFG.armazenamento.checkout);
    estado = vazio();
    ir(4);
  }

  function htmlConfirmacao() {
    var pedido = pedidoSalvo();
    if (!pedido) {
      return '<div class="caixa"><p>Não há uma simulação concluída nesta aba.</p><p><a class="btn" href="produtos.html">Ver peças</a></p></div>';
    }
    var quando = new Date(pedido.quando);
    var data = Number.isNaN(quando.getTime()) ? "" : quando.toLocaleString("pt-BR");
    var itens = pedido.itens.map(function (item) {
      return "<li>" + BD.esc(item.nome) + " — " + BD.esc(item.cor) + " / " + BD.esc(item.tamanho) + " — " + item.qtd + "× — " + BD.brl(item.preco * item.qtd) + "</li>";
    }).join("");
    var extra = "";
    if (pedido.pagamento.id === "pix") extra = '<p class="nota">Nenhum Pix foi gerado.</p>';
    if (pedido.pagamento.id === "cartao") extra = "<p class=\"nota\">Nenhum dado de cartão foi informado.</p>";
    if (pedido.pagamento.id === "whatsapp") {
      extra = '<p><a class="btn" target="_blank" rel="noopener" href="' + BD.esc(BD.linkWhatsapp(textoPedido(pedido))) + '">Abrir o resumo no WhatsApp</a></p>';
    }
    return '<div class="confirmacao"><p class="sobretitulo">Simulação concluída</p><h1>Pedido de exemplo</h1><p class="numero">' + BD.esc(pedido.numero) + "</p>" +
      "<p>Nenhum pagamento foi processado. Nenhum dado saiu deste navegador.</p>" +
      "<p>" + BD.esc(data) + " · " + BD.esc(pedido.pagamento.nome) + "</p>" + extra +
      '<div class="caixa" style="text-align:left"><ul class="lista-pedido">' + itens + "</ul>" +
      '<div class="linha-preco"><span>Entrega</span><strong>' + BD.esc(pedido.frete.nome) + " · " + (pedido.frete.preco === 0 ? "Grátis" : BD.brl(pedido.frete.preco)) + "</strong></div>" +
      '<div class="linha-preco"><span>Total de exemplo</span><strong>' + BD.brl(pedido.total) + "</strong></div>" +
      "<p>" + BD.esc(pedido.dados.nome) + " · " + BD.esc(pedido.dados.email) + "</p>" +
      "<p>" + BD.esc(pedido.endereco ? BD.formatarEndereco(pedido.endereco) : (CFG.local.nome + ", " + CFG.local.linha)) + "</p></div>" +
      '<p class="ctas" style="justify-content:center"><a class="btn" href="produtos.html">Continuar vendo</a><a class="btn ghost" href="index.html">Ir ao início</a></p></div>';
  }

  function render(erro) {
    document.title = "Fechar pedido • Boutique Dendê";
    var etapa = etapaAtual();
    if (etapa === 0) {
      raiz.innerHTML = '<div class="pagina envolve"><h1>Fechar pedido</h1><div class="caixa"><p>Seu carrinho está vazio.</p><p><a class="btn" href="produtos.html">Ver peças</a></p></div></div>';
      return;
    }
    if (etapa === 4) {
      raiz.innerHTML = '<div class="pagina envolve">' + BD.migalhas([{ nome: "Carrinho", href: "carrinho.html" }, { nome: "Confirmação" }]) + htmlConfirmacao() + "</div>";
      return;
    }
    var miolo = etapa === 1 ? htmlDados(erro) : (etapa === 2 ? htmlEntrega(erro) : htmlPagamento(erro));
    var titulos = { 1: "Seus dados", 2: "Entrega", 3: "Pagamento" };
    raiz.innerHTML = '<div class="pagina envolve">' + BD.migalhas([{ nome: "Carrinho", href: "carrinho.html" }, { nome: "Fechar pedido" }]) +
      "<h1>" + titulos[etapa] + "</h1>" + passos(etapa) +
      '<div class="checkout-layout"><div class="painel">' + miolo + "</div>" + resumoLateral() + "</div></div>";
  }

  raiz.addEventListener("submit", function (evento) {
    evento.preventDefault();
    lerFormulario();
    var form = evento.target;
    if (form.id === "form-dados") {
      var erro = errosDados();
      if (erro) return render(erro);
      ir(2);
    }
    if (form.id === "form-entrega") {
      var erroEntrega = errosEntrega();
      if (erroEntrega) return render(erroEntrega);
      ir(3);
    }
    if (form.id === "form-pagamento") {
      if (!pagamentoOk()) return render("Escolha uma forma de pagamento simulada.");
      concluir();
    }
  });

  raiz.addEventListener("click", function (evento) {
    var voltar = evento.target.closest("[data-voltar]");
    if (voltar) {
      lerFormulario();
      ir(Number(voltar.getAttribute("data-voltar")));
      return;
    }
    var passo = evento.target.closest("[data-etapa]");
    if (passo && !passo.disabled) {
      lerFormulario();
      ir(Number(passo.getAttribute("data-etapa")));
      return;
    }
    if (evento.target.id === "copiar-pix") {
      var codigo = "SIMULACAO-NAO-E-PIX";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codigo).then(function () {
          BD.toast("Código fictício copiado.");
        }).catch(function () {
          BD.toast("Copie o código fictício manualmente.");
        });
      } else {
        BD.toast("Copie o código fictício manualmente.");
      }
    }
  });

  raiz.addEventListener("change", function (evento) {
    if (evento.target.name === "frete") {
      lerFormulario();
      render();
    }
    if (evento.target.name === "pagamento") {
      estado.pagamentoId = evento.target.value;
      salvar();
      var extra = document.getElementById("pagamento-extra");
      if (extra) extra.innerHTML = htmlExtraPagamento();
      else render();
    }
  });

  if (!location.hash) history.replaceState(null, "", "checkout.html#dados");
  render();
})();
