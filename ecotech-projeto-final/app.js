
console.log("APP.JS carregado.");
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async function () {
    try {
      await navigator.serviceWorker.register("service-worker.js");
      console.log("Service Worker registrado com sucesso!");
    } catch (erro) {
      console.log("Erro ao registrar Service Worker:", erro);
    }
  });
}



const btnInstalar = document.getElementById("btnInstalar");
const btnAtivar = document.getElementById("btnAtivar");
const btnTeste = document.getElementById("btnTeste");
const mensagem = document.getElementById("mensagem");

let eventoInstalacao = null;


window.addEventListener("beforeinstallprompt", function (evento) {
  evento.preventDefault();
  eventoInstalacao = evento;
});

btnInstalar.addEventListener("click", async function () {
  if (!eventoInstalacao) {
    alert("A instalação ainda não está disponível neste navegador.");
    return;
  }

  eventoInstalacao.prompt();
  await eventoInstalacao.userChoice;
  eventoInstalacao = null;
});
btnAtivar.addEventListener("click", async function () {
  if (!("Notification" in window)) {
    mensagem.textContent = "Este navegador não suporta notificações.";
    return;
  }

  const permissao = await Notification.requestPermission();

  if (permissao === "granted") {
    mensagem.textContent =
      "Permissão concedida. Agora clique em enviar notificação de teste.";
  } else {
    mensagem.textContent =
      "Permissão negada ou ignorada pelo usuário.";
  }
});


btnTeste.addEventListener("click", async function () {
  alert("Botão de teste clicado. O JavaScript está funcionando.");

  if (Notification.permission !== "granted") {
    mensagem.textContent =
      "Primeiro clique em Ativar Notificações e permita.";
    return;
  }

  const registro = await navigator.serviceWorker.ready;

  await registro.showNotification("EcoTech PWA", {
    body: "Esta é uma notificação enviada pela Aula 2.",
    icon: "icons/icon-192x192.png",
    badge: "icons/icon-192x192.png"
  });

  mensagem.textContent =
    "Notificação enviada. Veja o canto inferior direito do Windows.";
});
