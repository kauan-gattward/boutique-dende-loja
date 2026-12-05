(function () {
  var form = document.getElementById("form-contato");
  if (!form || !globalThis.BD) return;
  var BD = globalThis.BD;
  var aviso = document.getElementById("aviso-contato");
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    var nome = String(form.nome.value || "").trim();
    var mensagem = String(form.mensagem.value || "").trim();
    if (nome.length < 2 || mensagem.length < 3) {
      if (aviso) aviso.textContent = "Escreva seu nome e a mensagem para montar o WhatsApp.";
      return;
    }
    var texto = "Olá, Tay e Dulce! Meu nome é " + nome + ".\n\n" + mensagem;
    var link = document.getElementById("link-contato-wa");
    if (link) {
      link.href = BD.linkWhatsapp(texto);
      link.hidden = false;
    }
    if (aviso) aviso.textContent = "Nada foi enviado daqui. Toque no botão para abrir a conversa no WhatsApp.";
  });
})();
