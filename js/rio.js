/* Tyba — escena del río. Muestra qué le pasa al agua según a dónde va el aceite:
   "Por el desagüe" (agua turbia, manchas de aceite, peces que se van) o
   "Con Tyba" (agua clara, peces, libélulas). Cada caja en el pedido suma un pez. */
(function () {
  "use strict";
  var sec = document.getElementById("impacto"), rio = document.getElementById("rio");
  if (!sec || !rio) return;
  var calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PECES_MAX = 16, PECES_BASE = 4;
  var estado = window.TYBA_ESTADO || { cajas: 0, litros: 0 };

  var OLA = "M0 40C180 80 540 80 720 40S1260 0 1440 40s540 40 720 0 540-40 720 0V80H0z";
  function ola(clase) {
    return '<svg class="rio-ola ' + clase + '" viewBox="0 0 2880 80" preserveAspectRatio="none"><path fill="currentColor" d="' + OLA + '"/></svg>';
  }
  function pez(n) {
    var colores = ["#e2a51f", "#f3c95a", "#8fc7a1", "#cfe6c0"];
    var alReves = n % 3 === 1;
    return '<span class="rio-pez' + (alReves ? " al-reves" : "") + '" style="top:' + (10 + (n * 37) % 74) + '%;width:' + (34 + (n * 13) % 40) +
      'px;animation-duration:' + (20 + (n * 7) % 22) + 's;animation-delay:-' + ((n * 5.3) % 30).toFixed(1) + 's">' +
      '<svg viewBox="0 0 70 40" fill="' + colores[n % 4] + '"><path class="cola" d="M18 20L2 6v28z"/>' +
      '<path d="M14 20C26 6 52 6 66 20 52 34 26 34 14 20z"/><path d="M34 11c4-8 13-8 15 0z" opacity=".7"/>' +
      '<circle cx="55" cy="17" r="2" fill="#0b271d"/></svg></span>';
  }
  function mancha(n) {
    return '<span class="rio-mancha" style="left:' + (n * 17 - 8) + '%;width:' + (90 + (n * 53) % 130) + 'px;animation-duration:' +
      (30 + n * 4) + 's;animation-delay:-' + (n * 6) + 's"></span>';
  }
  function burbuja(n) {
    return '<span class="rio-burbuja" style="left:' + (6 + (n * 9.7) % 90) + '%;width:' + (5 + n % 4 * 3) + 'px;animation-duration:' +
      (5 + n % 5) + 's;animation-delay:-' + (n * 1.3) + 's"></span>';
  }
  function libelula(estilo) {
    return '<span class="rio-libelula" style="' + estilo + '"><svg viewBox="0 0 60 30">' +
      '<g class="alas" fill="#cfe6c0" opacity=".75"><ellipse cx="22" cy="8" rx="12" ry="4.5"/><ellipse cx="40" cy="8" rx="12" ry="4.5"/>' +
      '<ellipse cx="23" cy="20" rx="10" ry="3.800"/><ellipse cx="39" cy="20" rx="10" ry="3.800"/></g>' +
      '<path d="M6 14h46" stroke="#f3c95a" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="14" r="3.500" fill="#e2a51f"/></svg></span>';
  }

  var html = '<div class="rio-orilla">' +
    '<span class="rio-tubo"><i></i></span><span class="rio-chorro"></span>' +
    '<img class="rio-planta" style="left:15%;--w:150px" src="img/flora-vetiver.webp" alt="">' +
    '<img class="rio-planta gira" style="right:20%;--w:120px" src="img/flora-vetiver.webp" alt="">' +
    '<img class="rio-planta" style="right:5%;--w:170px" src="img/flora-vetiver.webp" alt="">' +
    '<img class="rio-planta" style="right:calc(5% + 150px);--w:86px" src="img/flora-marigold.webp" alt="">' +
    libelula("left:34%;top:20%") + libelula("right:30%;top:42%;animation-delay:-3s;width:40px") +
    '</div><div class="rio-agua">' + ola("atras") + ola("frente");
  var i;
  for (i = 0; i < 6; i++) html += mancha(i);
  for (i = 0; i < PECES_MAX; i++) html += pez(i);
  for (i = 0; i < 10; i++) html += burbuja(i);
  html += '<span class="rio-fondo"></span></div>';
  rio.innerHTML = html;

  var peces = Array.prototype.slice.call(rio.querySelectorAll(".rio-pez"));
  var botones = Array.prototype.slice.call(sec.querySelectorAll(".rio-control button"));
  var mensaje = document.getElementById("rio-mensaje"), pista = document.getElementById("rio-pista");

  function pintar() {
    var conTyba = sec.dataset.modo === "tyba";
    var n = conTyba ? Math.min(PECES_BASE + estado.cajas, PECES_MAX) : 2;
    peces.forEach(function (p, k) { p.classList.toggle("activo", k < n); });
    botones.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.modo === sec.dataset.modo ? "true" : "false"); });
    mensaje.textContent = conTyba
      ? "Con Tyba el aceite se queda en la cocina, convertido en bloque. Al río solo le llega agua."
      : "Por el desagüe el aceite llega al agua, flota y cubre la superficie.";
    pista.textContent = estado.cajas > 0
      ? "Tu pedido lleva " + estado.cajas + (estado.cajas === 1 ? " caja" : " cajas") + ": hasta " + estado.litros +
        " L de aceite que no llegan al agua y " + Math.min(estado.cajas, PECES_MAX - PECES_BASE) +
        (estado.cajas === 1 ? " pez más" : " peces más") + " en el río."
      : "Cada caja que agregas a tu pedido suma un pez al río.";
  }
  function modo(m) { sec.dataset.modo = m; pintar(); }

  var automatico = null;
  botones.forEach(function (b) {
    b.addEventListener("click", function () { clearTimeout(automatico); automatico = false; modo(b.dataset.modo); });
  });
  document.addEventListener("tyba:carrito", function (e) { estado = e.detail; pintar(); });

  // La primera vez que se ve: llega turbio y se aclara solo, para contar la historia
  if (!calma && "IntersectionObserver" in window) {
    modo("desague");
    var obs = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || automatico === false) return;
      obs.disconnect();
      automatico = setTimeout(function () { modo("tyba"); }, 2600);
    }, { threshold: 0.5 });
    obs.observe(rio);
  } else {
    pintar();
  }

  // Tocar el agua hace ondas
  rio.addEventListener("pointerdown", function (e) {
    var agua = rio.querySelector(".rio-agua"), r = agua.getBoundingClientRect();
    if (e.clientY < r.top) return;
    var o = document.createElement("span");
    o.className = "rio-onda";
    o.style.left = (e.clientX - r.left) + "px"; o.style.top = (e.clientY - r.top) + "px";
    agua.appendChild(o);
    setTimeout(function () { o.remove(); }, 1300);
  });
})();
