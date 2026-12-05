(function () {
  var grade = document.getElementById("grade");
  if (!grade || !globalThis.BD) return;
  var BD = globalThis.BD;
  var CFG = BD.CFG;
  var filtrosEl = document.getElementById("filtros");
  var extremos = BD.precoExtremos();

  function desenharFiltros() {
    var f = BD.lerFiltros();
    var cats = '<label class="check"><input type="radio" name="cat" value=""' + (f.cat ? "" : " checked") + "> Todas</label>" +
      CFG.categorias.map(function (cat) {
        return '<label class="check"><input type="radio" name="cat" value="' + BD.esc(cat.id) + '"' + (f.cat === cat.id ? " checked" : "") + "> " + BD.esc(cat.nome) + "</label>";
      }).join("");
    var tamanhos = BD.tamanhosPresentes().map(function (tamanho) {
      return '<button type="button" class="opcao" data-filtro="tamanho" data-valor="' + BD.esc(tamanho) + '" aria-pressed="' + (f.tamanho === tamanho ? "true" : "false") + '">' + BD.esc(tamanho) + "</button>";
    }).join("");
    var cores = BD.coresDoCatalogo().map(function (cor) {
      return '<button type="button" class="cor" data-filtro="cor" data-valor="' + BD.esc(cor.cor) + '" aria-pressed="' + (f.cor === cor.cor ? "true" : "false") + '"><i style="background:' + (/^#[0-9A-Fa-f]{6}$/.test(cor.hex) ? cor.hex : "#ccc") + '"></i>' + BD.esc(cor.cor) + "</button>";
    }).join("");
    var marcas = '<option value="">Todas</option>' + CFG.marcasCitadas.map(function (marca) {
      return '<option value="' + BD.esc(marca) + '"' + (f.marca === marca ? " selected" : "") + ">" + BD.esc(marca) + "</option>";
    }).join("");
    var colecoes = '<option value="">Todas</option>' + CFG.colecoes.map(function (colecao) {
      return '<option value="' + BD.esc(colecao.id) + '"' + (f.colecao === colecao.id ? " selected" : "") + ">" + BD.esc(colecao.nome) + "</option>";
    }).join("");
    filtrosEl.innerHTML = '' +
      '<div class="linha-preco"><h2>Filtrar</h2><button type="button" class="link-texto" id="limpar-filtros">Limpar</button></div>' +
      "<fieldset><legend>Categoria</legend>" + cats + "</fieldset>" +
      '<label class="campo"><span>Marca citada na loja</span><select id="filtro-marca">' + marcas + "</select></label>" +
      '<label class="campo"><span>Destaque</span><select id="filtro-colecao">' + colecoes + "</select></label>" +
      "<fieldset><legend>Tamanho</legend><div class=\"grupo-opcoes\">" + tamanhos + "</div></fieldset>" +
      "<fieldset><legend>Cor</legend><div class=\"grupo-opcoes\">" + cores + "</div></fieldset>" +
      '<fieldset><legend>Preço (exemplo)</legend><div class="preco-linha">' +
        '<label class="campo"><span>De</span><input id="preco-min" inputmode="numeric" type="number" min="0" max="' + extremos.max + '" step="1" value="' + (f.min === null ? "" : f.min) + '"></label>' +
        '<label class="campo"><span>Até</span><input id="preco-max" inputmode="numeric" type="number" min="0" max="' + extremos.max + '" step="1" value="' + (f.max === null ? "" : f.max) + '"></label>' +
      '</div><button type="button" class="btn ghost sm" id="aplicar-preco">Aplicar preço</button></fieldset>' +
      '<button type="button" class="btn cheia so-mobile" id="fechar-filtros">Ver peças</button>';
  }

  function titulo(f) {
    if (f.q) return "Busca por “" + f.q + "”";
    if (f.cat) {
      var cat = BD.categoria(f.cat);
      return cat ? cat.nome : "Peças";
    }
    if (f.marca) return f.marca;
    if (f.colecao) {
      var col = BD.colecao(f.colecao);
      return col ? col.nome : "Peças";
    }
    return "Todas as peças";
  }

  function texto(f, quantidade) {
    if (f.cat) {
      var cat = BD.categoria(f.cat);
      if (cat) return cat.texto;
    }
    if (f.marca && quantidade === 0 && CFG.marcasCitadas.indexOf(f.marca) !== -1) {
      return f.marca + " está entre as marcas citadas na loja. Nenhuma peça de exemplo foi marcada com essa grife.";
    }
    if (f.colecao) return "Recorte de exemplo, usando um destaque citado na landing.";
    return "Catálogo ilustrativo para validar a vitrine. Preços e estoques não são os da loja.";
  }

  function renderLista() {
    var f = BD.lerFiltros();
    var lista = BD.listar(f);
    document.title = titulo(f) + " • Boutique Dendê";
    var h1 = document.getElementById("titulo-lista");
    if (h1) h1.textContent = titulo(f);
    var resumo = document.getElementById("resumo-lista");
    if (resumo) resumo.textContent = texto(f, lista.length);
    var trilhas = document.getElementById("trilha-lista");
    if (trilhas) {
      var itens = [{ nome: "Peças", href: f.cat || f.marca || f.colecao || f.q ? "produtos.html" : "" }];
      if (f.cat || f.marca || f.colecao || f.q) itens.push({ nome: titulo(f) });
      else itens = [{ nome: "Peças" }];
      trilhas.innerHTML = BD.migalhas(itens);
    }
    var contagem = document.getElementById("contagem");
    if (contagem) {
      contagem.textContent = lista.length + (lista.length === 1 ? " peça de exemplo" : " peças de exemplo");
    }
    var ordem = document.getElementById("ordem");
    if (ordem) ordem.value = f.ordem;
    var chips = document.getElementById("chips");
    if (chips) {
      var pedacos = [];
      function chip(rotulo, chave) {
        pedacos.push('<button type="button" class="chip" data-limpar="' + chave + '">' + BD.esc(rotulo) + " ×</button>");
      }
      if (f.cat) chip(titulo({ cat: f.cat, q: "", marca: "", colecao: "" }), "cat");
      if (f.marca) chip(f.marca, "marca");
      if (f.colecao) {
        var col = BD.colecao(f.colecao);
        chip(col ? col.nome : f.colecao, "colecao");
      }
      if (f.tamanho) chip("Tam. " + f.tamanho, "tamanho");
      if (f.cor) chip(f.cor, "cor");
      if (f.min !== null) chip("De " + BD.brl(f.min), "min");
      if (f.max !== null) chip("Até " + BD.brl(f.max), "max");
      if (f.q) chip("“" + f.q + "”", "q");
      chips.innerHTML = pedacos.join("");
    }
    if (!lista.length) {
      grade.innerHTML = '<div class="caixa tracejada"><p>Nenhuma peça de exemplo com esses filtros.</p><p><a class="btn" href="produtos.html">Limpar filtros</a></p></div>';
      return;
    }
    grade.innerHTML = lista.map(BD.cardProduto).join("");
    sincronizarPressionados(f);
  }

  function sincronizarPressionados(f) {
    document.querySelectorAll("[data-filtro]").forEach(function (botao) {
      var chave = botao.getAttribute("data-filtro");
      botao.setAttribute("aria-pressed", f[chave] === botao.getAttribute("data-valor") ? "true" : "false");
    });
    document.querySelectorAll('input[name="cat"]').forEach(function (input) {
      input.checked = input.value === (f.cat || "");
    });
    var marca = document.getElementById("filtro-marca");
    var colecao = document.getElementById("filtro-colecao");
    if (marca) marca.value = f.marca;
    if (colecao) colecao.value = f.colecao;
  }

  function ir(parcial) {
    var destino = BD.urlLista(parcial);
    history.replaceState(null, "", destino);
    renderLista();
  }

  desenharFiltros();
  filtrosEl.addEventListener("change", function (evento) {
    var alvo = evento.target;
    if (alvo.name === "cat") ir({ cat: alvo.value });
    if (alvo.id === "filtro-marca") ir({ marca: alvo.value });
    if (alvo.id === "filtro-colecao") ir({ colecao: alvo.value });
  });
  filtrosEl.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-filtro]");
    if (botao) {
      var chave = botao.getAttribute("data-filtro");
      var valor = botao.getAttribute("data-valor");
      var atual = BD.lerFiltros()[chave];
      var parcial = {};
      parcial[chave] = atual === valor ? "" : valor;
      ir(parcial);
      return;
    }
    if (evento.target.id === "aplicar-preco") {
      var minCampo = document.getElementById("preco-min");
      var maxCampo = document.getElementById("preco-max");
      var min = minCampo && minCampo.value !== "" ? Number(minCampo.value) : null;
      var max = maxCampo && maxCampo.value !== "" ? Number(maxCampo.value) : null;
      if (min !== null && max !== null && min > max) {
        var troca = min;
        min = max;
        max = troca;
      }
      ir({ min: min === null || !Number.isFinite(min) ? "" : min, max: max === null || !Number.isFinite(max) ? "" : max });
    }
    if (evento.target.id === "limpar-filtros") {
      history.replaceState(null, "", "produtos.html");
      var minCampo2 = document.getElementById("preco-min");
      var maxCampo2 = document.getElementById("preco-max");
      if (minCampo2) minCampo2.value = "";
      if (maxCampo2) maxCampo2.value = "";
      renderLista();
    }
    if (evento.target.id === "fechar-filtros") {
      document.body.classList.remove("filtros-abertos");
      var abre = document.getElementById("abre-filtros");
      if (abre) abre.setAttribute("aria-expanded", "false");
    }
  });

  var ordem = document.getElementById("ordem");
  if (ordem) ordem.addEventListener("change", function () { ir({ ordem: ordem.value }); });

  var chips = document.getElementById("chips");
  if (chips) chips.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-limpar]");
    if (!botao) return;
    var parcial = {};
    parcial[botao.getAttribute("data-limpar")] = "";
    if (botao.getAttribute("data-limpar") === "min") {
      var campo = document.getElementById("preco-min");
      if (campo) campo.value = "";
    }
    if (botao.getAttribute("data-limpar") === "max") {
      var campoMax = document.getElementById("preco-max");
      if (campoMax) campoMax.value = "";
    }
    ir(parcial);
  });

  var abreFiltros = document.getElementById("abre-filtros");
  if (abreFiltros) abreFiltros.addEventListener("click", function () {
    var aberto = document.body.classList.toggle("filtros-abertos");
    abreFiltros.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  renderLista();
})();
