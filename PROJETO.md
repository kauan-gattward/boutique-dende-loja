# Projeto teste — loja Boutique Dendê

Protótipo navegável da loja, para a Tay, a Dulce e o Kauan alinharem o e-commerce antes de montar a versão final na conta Nuvemshop da própria loja. Não substitui a landing que já está no ar e não processa pagamento.

Identidade reaproveitada da landing: slogan **Vista-se de Dendê**, paleta dourado dendê `#E8A317`, terracota `#B5512B` e vinho `#8E2F2A`, fotos do Instagram já usadas no site, entrega em Ilhéus, Vintage Mall loja 22 no Centro, WhatsApp (73) 98106-3659 e Instagram [@boutique_dende](https://www.instagram.com/boutique_dende/).

## Escopo

Entra neste protótipo:

- Home no espírito da landing, já com cara de loja.
- Listagem com categoria, marca citada na landing, destaque, tamanho, cor, faixa de preço e ordenação.
- Página de produto com cor, tamanho, estoque de exemplo, quantidade, galeria e guia de tamanhos provisório.
- Carrinho em gaveta e em página, guardado no navegador.
- Checkout em quatro passos, só simulado.
- Sobre, Trocas e devoluções, Contato e botão flutuante de WhatsApp.

Fica de fora, de propósito:

- Conta de cliente, pedido real, nota fiscal, estoque sincronizado e painel.
- Qualquer dado saindo do navegador. O carrinho fica no `localStorage`. O checkout fica no `sessionStorage` da aba.
- Fatos que a landing não publica: horário exato, e-mail da loja, CEP da loja, CNPJ, política de troca já aprovada, preço real.

## Mapa de páginas

| Página | Arquivo | Papel, no jeito da Nuvemshop |
| --- | --- | --- |
| Home | `index.html` | Vitrine: hero, coleções, destaques, novidades, entrega, Instagram, visita |
| Coleção / listagem | `produtos.html` | Categorias, destaques e busca. O filtro vai na query (`?cat=verao`, `?marca=Feline`, `?colecao=desfile`) |
| Produto | `produto.html?id=` | Ficha com variações |
| Carrinho | `carrinho.html` e gaveta | Sacola |
| Checkout | `checkout.html#dados` `#entrega` `#pagamento` `#confirmacao` | Fechar pedido |
| Sobre | `sobre.html` | Institucional |
| Trocas e devoluções | `trocas.html` | Política, ainda provisória |
| Contato | `contato.html` | WhatsApp, Instagram, mapa |
| Não encontrada | `404.html` | Página simples, sem depender de CSS externo |

## Fluxo de compra

1. A pessoa entra na home ou numa coleção e abre uma peça.
2. Escolhe cor e tamanho. O botão respeita o estoque de exemplo daquela variação.
3. **Adicionar ao carrinho** abre a gaveta. Dá para mudar a quantidade, tirar a peça ou ir para a página do carrinho.
4. No carrinho, um CEP de 8 números libera a estimativa de entrega. O valor não muda com o CEP: é o exemplo do `config.js`.
5. **Fechar pedido** segue quatro passos:
   - **Dados** — nome, e-mail e telefone. Ficam só na aba.
   - **Entrega** — delivery em Ilhéus, retirada no Vintage Mall ou Correios. Retirada não pede endereço.
   - **Pagamento** — Pix simulado, cartão simulado (nenhum número é digitado) ou finalizar pelo WhatsApp, que abre uma conversa com o resumo para o número da loja.
   - **Confirmação** — número de exemplo `BD-` e o aviso de que nada foi cobrado e nada foi enviado.
6. O carrinho é esvaziado na confirmação. Atualizar a página de confirmação ainda mostra o pedido desta aba.

## Funcionalidades

- Textos da interface em pt-BR.
- Aviso discreto no topo: produtos, preços, estoques e prazos são exemplos.
- 24 peças num único arquivo, `data/produtos.js`.
- Filtros combináveis e ordenação: relevância, novidades, menor preço, maior preço, nome.
- Busca pelo nome, descrição, marca e SKU.
- Variação de cor e tamanho, com estoque por combinação. Peça esgotada aparece na grade e não entra no carrinho.
- Guia de tamanhos com as células “a confirmar”.
- Frete de exemplo na ficha, no carrinho e no checkout.
- Três meios de pagamento de exemplo, cada um desligável.
- Mensagem de WhatsApp com o resumo do pedido, pronta para a conversa com Tay e Dulce.
- Formulário de contato que só monta a mensagem. Não há servidor.
- Site estático, sem build e sem serviço pago. Links relativos, para funcionar em `/boutique-dende-loja/`.
- Carrinho persiste se a pessoa fechar e abrir o navegador. O checkout some quando a aba fecha.

## O que é exemplo e precisa de confirmação

| Item | Situação |
| --- | --- |
| Nome, slogan, Tay & Dulce, texto de apresentação, “quando acaba, acaba” | Da landing. Pode ir para a loja. |
| Vintage Mall, loja 22, Centro, Ilhéus – BA | Da landing. |
| Horário | A landing manda consultar pelo WhatsApp. Não inventar grade. |
| WhatsApp (73) 98106-3659 e @boutique_dende | Da landing. |
| “Mais de 6 mil seguidoras” | Da landing. Conferir o número na hora de publicar. |
| Fotos | As 12 do Instagram já usadas na landing. Várias peças de exemplo compartilham a mesma foto, e o texto da ficha diz isso. |
| Nomes, preços, SKUs `EX-001`…, estoques e descrições de produto | Exemplo. Não importar isso para a Nuvemshop como catálogo real. |
| Marca Feline no body e no kimono, Dress To no vestido listrado | A marca aparece na própria foto. O restante das peças está sem marca. |
| Shoulder, Animale Jeans e Cantão | Citadas na landing. O filtro existe e a listagem explica que o exemplo ainda não tem peça dessas grifes. |
| Desfile e Dia das Mães | Destaques citados na landing. A escolha de quais peças entram é exemplo. |
| Delivery R$ 18 em 1 dia útil, Correios R$ 32,90 em 5 a 12 dias úteis, retirada grátis “a combinar” | Exemplo, no `config.js`. |
| Pix, cartão e “finalizar pelo WhatsApp” | Opções do protótipo, ainda não fechadas. O cartão não tem campo de número. |
| Trocas e devoluções | Estrutura provisória. O direito de arrependimento de 7 dias é a regra geral do Código de Defesa do Consumidor para compra fora da loja, não uma política redigida pela boutique. Prazo de troca por tamanho, estado da peça e quem paga o envio estão em branco. |
| Guia de medidas | Sem números. A tabela oficial ainda não foi passada. |
| Composição e cuidados | “A confirmar” em cada ficha. |
| Bairros atendidos no delivery | A landing pede para consultar. O protótipo não bloqueia CEP. |

## Decisões em aberto

Estão concentradas no `config.js`, com `ativo: true/false`.

1. **Pagamento.** Padrão do protótipo: Pix, cartão simulado e finalizar pelo WhatsApp. Na loja real, Pix e cartão tendem a ser Nuvem Pago (ou Mercado Pago). O WhatsApp é o canal que a loja já usa. Falta decidir se ele convive com o checkout ou se o checkout passa a ser o caminho principal e o WhatsApp fica só para atendimento.
2. **Entrega.** Padrão: delivery em Ilhéus, retirada no Vintage Mall e Correios, com preço e prazo de exemplo. Falta a taxa real, os bairros, o prazo de retirada e se haverá envio nacional.
3. **Número de produtos.** O protótipo usa 24 peças para a vitrine, o filtro e a variação fazerem sentido. O catálogo real é o que Tay e Dulce venderem. A Nuvemshop não cobra por produto.

## Como isso fica na Nuvemshop

A loja final entra na conta da Boutique Dendê. Este repositório não vira o checkout definitivo: a Nuvemshop cuida de pedido, estoque, pagamento e frete.

### Tema e personalização

Sugestão: **Tulum**, gratuito, feito para o editor novo de seções e para loja de roupa com foto grande e catálogo enxuto. Combina com o lookbook da Dendê.

Alternativa no editor clássico: **Morelia**, também gratuito, com banners de categoria, produtos em destaque e bloco de Instagram. Se o catálogo crescer muito, **Ipanema** aguenta mais categorias. Trocar de tema depois não apaga produto.

No painel, em personalizar a loja, sem código:

- Logo e favicon a partir do arquivo da landing.
- Cores: dendê `#E8A317`, terracota `#B5512B`, vinho `#8E2F2A`, creme `#FBF4E8`, areia `#F3E3C7`, tinta `#3A2118`.
- Uma fonte serifada nos títulos e uma sem serifa leve no texto. O protótipo usa Cormorant Garamond, Great Vibes no slogan e Jost. Na Nuvemshop dá para chegar perto com as fontes do tema; Great Vibes, se não estiver na lista, fica só no slogan em imagem.
- Barra de anúncio: “Vista-se de Dendê · Delivery em Ilhéus · Vintage Mall, loja 22”.
- Banner hero com a foto do look branco, coleções em cards, faixa de delivery, bloco Tay & Dulce e Instagram.

A lista de temas foi conferida na loja de temas da Nuvemshop e no material de atendimento do Morelia.

### Categorias

Criar, na ordem da home:

- Verão — moda praia, kimonos e tecidos leves.
- Resort — saídas, cangas e saias.
- Festa & Ocasiões — vestidos e conjuntos.
- Acessórios.

Marcas (Feline, Shoulder, Dress To, Animale Jeans, Cantão) podem ser categorias, subcategorias ou o campo de marca, desde que o tema filtre por elas. Desfile e Dia das Mães funcionam melhor como categoria sazonal ou como banner, não como departamento fixo.

### Produtos com variações

Cada peça real entra com nome, preço, fotos próprias (de preferência fundo limpo, além do look do Instagram), peso e medidas. Variações do protótipo, e as que a Nuvemshop espera:

- Variação 1: Cor.
- Variação 2: Tamanho (PP, P, M, G, GG ou Único).
- Estoque em cada combinação, não só no produto pai.

A ajuda da Nuvemshop permite até 3 tipos de variação. Muita combinação na mesma peça deixa a ficha lenta; se uma peça explodir em opções, vale dividir em dois produtos.

O guia de tamanhos pode ser uma página institucional ou um bloco na ficha, quando a loja passar a tabela.

### Meios de pagamento

- **Nuvem Pago** como caminho principal: Pix e cartão no checkout da própria Nuvemshop.
- **Mercado Pago** como alternativa, se a loja já tiver conta ou preferir a taxa de lá. Também existem PagSeguro, PayPal e outros no ecossistema; não precisa instalar vários ao mesmo tempo.
- **Finalizar pelo WhatsApp** não é um meio de pagamento da Nuvemshop. No protótipo está no `config.js` porque a loja vende assim hoje. Na loja real, o equivalente é um botão que abre a conversa. Se elas quiserem os dois, o checkout cobra por Nuvem Pago e o WhatsApp continua para quem prefere falar com a Tay e a Dulce.

Nada de pedir número de cartão fora do checkout do intermediador.

### Frete

1. Cadastrar o centro de distribuição em Ilhéus (o endereço completo a loja confirma; a landing só traz Vintage Mall, loja 22, Centro).
2. **Nuvem Envio** e/ou contrato dos **Correios** para envio nacional. O cálculo usa peso (kg, com ponto: `0.300`) e altura, largura e comprimento em cm. Sem isso o frete não calcula.
3. **Delivery em Ilhéus:** entrega personalizada em Configurações → Meios de envio, com nome claro, preço fixo (ou grátis) e zona limitada à cidade ou à faixa de CEP. A ajuda da Nuvemshop indica esse recurso a partir do plano Essencial. O valor de R$ 18 do protótipo é só exemplo.
4. **Retirada no Vintage Mall:** opção de retirar na loja, ou uma entrega personalizada grátis com esse nome, apontando para a loja 22. O prazo “a combinar” pode virar um texto curto no nome do frete, por exemplo “Retirada na loja 22 — combinar horário”.

### WhatsApp e aplicativos

- Botão flutuante: um aplicativo da Loja de Aplicativos, buscando “WhatsApp”. Um só. Número `5573981063659`, mensagem parecida com a da landing: “Olá! Quero comprar na Boutique Dendê.”
- O tema Tulum / Morelia já cobre Instagram, banners e newsletter. Não empilhar app de feed, de avaliações ou de popup antes da loja ter movimento.
- Se a decisão for manter pedido pelo WhatsApp, o mesmo botão (ou um app de “compra pelo WhatsApp”) leva o resumo. O protótipo mostra o texto que essa mensagem precisa ter: peças, variação, quantidade, subtotal, entrega e total.

### Domínio

Quando a loja na Nuvemshop estiver aceita, em Configurações → Domínios, apontar o domínio que a boutique escolher. A Nuvemshop emite o HTTPS. Este protótipo não define domínio: a landing não publica um. Até lá, a loja pode ficar no endereço `*.lojavirtualnuvem.com.br` e a landing no GitHub Pages continua como está. Redirecionar uma para a outra é decisão de lançamento, não deste protótipo.

### Migração dos produtos por CSV

Não subir o `data/produtos.js`. Ele é exemplo.

Quando o catálogo real existir:

1. Cadastrar um produto completo à mão (foto, preço, peso, medidas, cor, tamanho, estoque). A importação em massa costuma exigir isso, e nem todo plano inclui a planilha. Conferir em Planos e preços.
2. Exportar a planilha modelo em Produtos → Importar e exportar.
3. Uma linha por combinação. Repetir o nome do produto e mudar só Cor e Tamanho. Até 3 colunas de variação.
4. Preço com o formato da planilha, estoque, SKU, categoria (Verão, Resort, Festa & Ocasiões, Acessórios).
5. Peso em quilogramas com ponto (`0.280`) e medidas em centímetros. Sem isso o Correios não calcula.
6. Imagens por URL pública, ou subir as fotos depois no painel. As fotos do Instagram servem de referência; o ideal é foto da peça.
7. Importar em lotes se o arquivo crescer. A própria Nuvemshop sugere não passar de muitas milhares de linhas por envio.

Ajuda oficial usada como base:

- [Planilha de carga em massa](https://atendimento.nuvemshop.com.br/pt_BR/importar-e-exportar-produtos/como-preencher-os-campos-da-planilha-de-carga-em-massa)
- [Entrega personalizada](https://atendimento.nuvemshop.com.br/pt_BR/frete-e-loja-fisica/como-configurar-um-frete-personalizado)
- [Loja de temas](https://www.nuvemshop.com.br/loja-layouts-nuvem)

## Publicar este protótipo

O branch `loja-prototipo` guarda o site inteiro. O passo a passo para o repositório `boutique-dende-loja` e para o GitHub Pages está no `README.md`.
