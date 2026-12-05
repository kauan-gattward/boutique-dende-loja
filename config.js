/**
 * Boutique Dendê — configuração única do protótipo.
 *
 * O que está aqui em "pagamentos" e "fretes" ainda NÃO foi fechado com a loja.
 * Para desligar uma opção, mude `ativo` para false. Não precisa mexer no resto do código.
 *
 * Textos de identidade (nome, slogan, WhatsApp, Instagram, endereço) repetem a landing.
 * Preço e prazo de frete são EXEMPLO.
 *
 * Links internos são relativos de propósito, para o site funcionar em
 * https://kauan-gattward.github.io/boutique-dende-loja/ e também na raiz.
 */
(function () {
  globalThis.LOJA_CONFIG = {
    nome: "Boutique Dendê",
    slogan: "Vista-se de Dendê",
    donas: "Tay & Dulce",
    lead: "Moda exclusiva com o calor da Bahia. Peças selecionadas a cada estação por Tay & Dulce, para você se sentir única.",
    whatsapp: "5573981063659",
    whatsappExibicao: "(73) 98106-3659",
    whatsappMensagem: "Olá! Quero comprar na Boutique Dendê.",
    instagramUrl: "https://www.instagram.com/boutique_dende/",
    instagramHandle: "@boutique_dende",
    seguidoras: "Mais de 6 mil seguidoras acompanham novidades, bastidores, desfiles e looks das clientes.",
    local: {
      nome: "Vintage Mall, loja 22",
      linha: "Centro, Ilhéus – BA",
      horario: "Consulte nosso horário de atendimento pelo WhatsApp.",
      maps: "https://www.google.com/maps/search/?api=1&query=Vintage+Mall+Ilh%C3%A9us+BA",
      mapsEmbed: "https://maps.google.com/maps?q=Vintage%20Mall%2C%20Centro%2C%20Ilh%C3%A9us%20-%20BA&z=16&output=embed"
    },
    avisoExemplo: "Protótipo · produtos, preços, estoques e prazos são exemplos",
    armazenamento: {
      carrinho: "bd_carrinho_v1",
      checkout: "bd_checkout_v1",
      frete: "bd_frete_v1",
      pedido: "bd_pedido_v1"
    },
    tamanhosOrdem: ["PP", "P", "M", "G", "GG", "Único"],
    categorias: [
      {
        id: "verao",
        nome: "Verão",
        texto: "Moda praia, kimonos e tecidos leves para os dias de sol no litoral.",
        imagem: "assets/post05.jpg",
        alt: "Body e kimono estampado"
      },
      {
        id: "resort",
        nome: "Resort",
        texto: "Saídas, cangas e saias amarradas que vão da praia ao jantar.",
        imagem: "assets/post08.jpg",
        alt: "Saída de praia listrada"
      },
      {
        id: "festa",
        nome: "Festa & Ocasiões",
        texto: "Vestidos e conjuntos para celebrar datas especiais com elegância.",
        imagem: "assets/post06.jpg",
        alt: "Vestido longo listrado"
      },
      {
        id: "acessorios",
        nome: "Acessórios",
        texto: "Bolsas, chapéus e colares que aparecem nos looks publicados pela loja.",
        imagem: "assets/post11.jpg",
        alt: "Colar dourado"
      }
    ],
    /* Marcas e destaques citados na landing. A ligação com cada peça de exemplo está em data/produtos.js. */
    marcasCitadas: ["Feline", "Shoulder", "Dress To", "Animale Jeans", "Cantão"],
    colecoes: [
      { id: "desfile", nome: "Desfile" },
      { id: "dia-das-maes", nome: "Dia das Mães" }
    ],
    pagamentos: [
      {
        id: "pix",
        ativo: true,
        nome: "Pix",
        texto: "Simulado. Na loja da Nuvemshop, o caminho natural é Nuvem Pago ou Mercado Pago. Aqui nenhum Pix é cobrado."
      },
      {
        id: "cartao",
        ativo: true,
        nome: "Cartão (simulado)",
        texto: "Nenhum número de cartão é pedido ou guardado. É só a opção visual do checkout."
      },
      {
        id: "whatsapp",
        ativo: true,
        nome: "Finalizar pelo WhatsApp",
        texto: "Monta uma mensagem com o resumo do pedido para o WhatsApp da loja. Nada é enviado sozinho."
      }
    ],
    fretes: [
      {
        id: "delivery-ilheus",
        ativo: true,
        nome: "Delivery em Ilhéus",
        texto: "Entrega na cidade. Valor e prazo de exemplo — a loja ainda não fechou a taxa nem os bairros.",
        preco: 18,
        prazo: "1 dia útil",
        exemplo: true,
        pedeEndereco: true
      },
      {
        id: "retirada-vintage",
        ativo: true,
        nome: "Retirada no Vintage Mall",
        texto: "Vintage Mall, loja 22, Centro. O prazo é exemplo: a combinar pelo WhatsApp.",
        preco: 0,
        prazo: "a combinar",
        exemplo: true,
        pedeEndereco: false
      },
      {
        id: "correios",
        ativo: true,
        nome: "Correios",
        texto: "Envio nacional de exemplo. Na Nuvemshop o valor sai do Nuvem Envio ou dos Correios, conforme peso e CEP.",
        preco: 32.9,
        prazo: "5 a 12 dias úteis",
        exemplo: true,
        pedeEndereco: true
      }
    ]
  };
})();
