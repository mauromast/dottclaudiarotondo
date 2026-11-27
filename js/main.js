/* Dott.ssa Claudia Rotondo – script del sito */
(function () {
  "use strict";

  var NUMERO_WA = "39336864951";
  var EMAIL = "dott.claudiarotondo@gmail.com";

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("nav-principale");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var testata = document.querySelector(".header");
      if (testata) nav.style.top = Math.round(testata.getBoundingClientRect().bottom) + "px";
      var aperto = nav.classList.toggle("aperto");
      toggle.setAttribute("aria-expanded", aperto ? "true" : "false");
      document.body.classList.toggle("menu-aperto", aperto);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("aperto");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-aperto");
      }
    });
  }

  /* ---- Sottomenu (tastiera / touch) ---- */
  document.querySelectorAll(".sotto-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentElement;
      var aperto = li.classList.toggle("aperto");
      btn.setAttribute("aria-expanded", aperto ? "true" : "false");
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav li.aperto").forEach(function (li) {
      if (!li.contains(e.target)) {
        li.classList.remove("aperto");
        var b = li.querySelector(".sotto-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ---- Anno nel footer ---- */
  var anno = document.getElementById("anno");
  if (anno) anno.textContent = new Date().getFullYear();

  /* ---- Modulo contatti: invio via WhatsApp o email ---- */
  var modulo = document.getElementById("modulo-contatti");
  if (!modulo) return;

  var errore = modulo.querySelector(".errore");

  function valore(nome) {
    var el = modulo.elements[nome];
    return el ? String(el.value || "").trim() : "";
  }

  function componiMessaggio() {
    var righe = [];
    righe.push("Buongiorno Dott.ssa Rotondo,");
    righe.push("vorrei richiedere informazioni / un appuntamento.");
    righe.push("");
    righe.push("Nome: " + valore("nome"));
    if (valore("telefono")) righe.push("Telefono: " + valore("telefono"));
    if (valore("email")) righe.push("Email: " + valore("email"));
    if (valore("sede")) righe.push("Sede preferita: " + valore("sede"));
    if (valore("motivo")) righe.push("Motivo: " + valore("motivo"));
    if (valore("messaggio")) {
      righe.push("");
      righe.push(valore("messaggio"));
    }
    return righe.join("\n");
  }

  function valida() {
    if (!valore("nome")) return "Inserisci il tuo nome.";
    if (!valore("telefono") && !valore("email")) return "Inserisci almeno un telefono o un indirizzo email.";
    var email = valore("email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "L'indirizzo email non sembra corretto.";
    if (!modulo.elements["privacy"].checked) return "Per inviare la richiesta è necessario accettare l'informativa privacy.";
    return "";
  }

  modulo.addEventListener("submit", function (e) {
    e.preventDefault();
    var canale = (e.submitter && e.submitter.value) || "whatsapp";
    var msg = valida();
    errore.textContent = msg;
    if (msg) return;

    var testo = componiMessaggio();
    if (canale === "email") {
      window.location.href = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent("Richiesta informazioni dal sito – " + valore("nome")) +
        "&body=" + encodeURIComponent(testo);
    } else {
      window.open("https://wa.me/" + NUMERO_WA + "?text=" + encodeURIComponent(testo), "_blank", "noopener");
    }
  });
})();
