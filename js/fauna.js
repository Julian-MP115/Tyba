/* Tyba — fondos con vida: colibríes, mariposas, peces, hojas que caen, manchas de color
   y olas entre secciones. Es solo adorno: si se elimina este archivo, la tienda sigue igual. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.body.insertAdjacentHTML("afterbegin",
    '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="t-hojita" viewBox="0 0 40 80"><path fill="currentColor" d="M20 2C34 22 36 52 20 78 4 52 6 22 20 2z"/></symbol>' +
    '<symbol id="t-ola" viewBox="0 0 2880 80" preserveAspectRatio="none"><path fill="currentColor" d="M0 40C180 80 540 80 720 40S1260 0 1440 40s540 40 720 0 540-40 720 0V80H0z"/></symbol>' +
    '</svg>');

  var COLIBRI =
    '<svg class="colibri" viewBox="0 0 124 84">' +
    '<path class="ala ala-atras" d="M64 40C62 20 50 8 34 2c2 18 12 32 30 42z" fill="#8fc7a1"/>' +
    '<path d="M40 42C52 28 74 30 84 40 74 54 54 58 26 66c-8 2-16 8-22 14 4-14 16-26 36-38z" fill="#1e6b45"/>' +
    '<path d="M26 66c-8 2-16 8-22 14 8-4 18-6 28-8z" fill="#0f3326"/>' +
    '<circle cx="87" cy="35" r="9" fill="#1e6b45"/>' +
    '<path d="M94 32l28-3-27 9z" fill="#0b271d"/>' +
    '<path d="M80 42c5 4 11 3 14-2-3 9-12 12-20 8z" fill="#e2a51f"/>' +
    '<circle cx="89" cy="33" r="1.8" fill="#fffdf8"/>' +
    '<path class="ala" d="M66 42C58 20 42 8 22 4c6 18 22 34 44 42z" fill="#2f8a5c"/>' +
    '</svg>';

  function mariposa(color, clase) {
    return '<span class="mariposa ' + clase + '"><svg viewBox="0 0 64 52">' +
      '<g class="ala-izq" fill="' + color + '"><path d="M32 26C24 6 6 2 4 14c-2 10 14 14 28 12z"/><path d="M32 26C20 28 8 34 12 44c4 8 16 2 20-18z" opacity=".8"/></g>' +
      '<g class="ala-der" fill="' + color + '"><path d="M32 26C40 6 58 2 60 14c2 10-14 14-28 12z"/><path d="M32 26c12 2 24 8 20 18-4 8-16 2-20-18z" opacity=".8"/></g>' +
      '<path d="M32 16v24" stroke="#0b271d" stroke-width="2.4" stroke-linecap="round"/></svg></span>';
  }
  function pez(color, estilo) {
    return '<span class="pez" style="' + estilo + '"><svg viewBox="0 0 70 40" fill="' + color + '">' +
      '<path class="cola" d="M18 20L2 6v28z"/><path d="M14 20C26 6 52 6 66 20 52 34 26 34 14 20z"/>' +
      '<path d="M34 11c4-8 13-8 15 0z" opacity=".7"/><circle cx="55" cy="17" r="2" fill="#0b271d"/></svg></span>';
  }
  function hojas(n) {
    var h = "";
    for (var i = 0; i < n; i++) {
      h += '<svg class="hoja-cae" style="left:' + (6 + i * (88 / n)) + '%;animation-duration:' + (16 + i * 3) +
           's;animation-delay:-' + (i * 4.7) + 's;color:' + (i % 2 ? "#e2a51f" : "#8fc7a1") + '"><use href="#t-hojita"/></svg>';
    }
    return h;
  }
  function mancha(estilo) { return '<span class="mancha" style="' + estilo + '"></span>'; }

  // Qué se mueve en el fondo de cada sección
  var ESCENAS = {
    ".producto": mancha("left:-10%;top:-20%;width:40vw;height:40vw") + mancha("right:-12%;bottom:-25%;width:34vw;height:34vw;animation-delay:-8s") + hojas(5),
    ".como": mancha("right:-10%;top:10%;width:36vw;height:36vw") + mariposa("#e2a51f", "m1") + hojas(3),
    ".presentaciones": mariposa("#2f8a5c", "m2") + mariposa("#e2a51f", "m3"),
    ".comparacion": mancha("left:-12%;top:5%;width:34vw;height:34vw") + hojas(4),
    ".impacto": pez("#e2a51f", "top:14%;width:64px;animation-duration:30s") +
                pez("#8fc7a1", "top:50%;width:44px;animation-duration:38s;animation-delay:-14s;opacity:.55") +
                pez("#f3c95a", "top:80%;width:54px;animation-duration:26s;animation-delay:-7s;opacity:.7") +
                pez("#cfe6c0", "top:66%;width:36px;animation-duration:44s;animation-delay:-25s;opacity:.4"),
    ".pedido": mariposa("#2f8a5c", "m1"),
    ".preguntas": mancha("right:-10%;bottom:-10%;width:34vw;height:34vw") + mariposa("#e2a51f", "m2") + hojas(3)
  };
  var OLAS = [".como", ".comparacion", ".preguntas"];   // secciones con borde superior en ola

  Object.keys(ESCENAS).forEach(function (sel) {
    var sec = document.querySelector(sel);
    if (!sec) return;
    sec.classList.add("con-flora");
    var ola = OLAS.indexOf(sel) > -1
      ? '<div class="ola-caja" aria-hidden="true"><svg class="ola"><use href="#t-ola"/></svg></div>' : "";
    sec.insertAdjacentHTML("afterbegin", ola + '<div class="fauna" aria-hidden="true">' + ESCENAS[sel] + '</div>');
  });

  // Colibríes: uno junto a la foto principal y otro visitando las flores del pie de página
  var galeria = document.querySelector(".galeria");
  if (galeria) galeria.insertAdjacentHTML("beforeend", '<span class="colibri-caja llega" aria-hidden="true">' + COLIBRI + '</span>');
  var pie = document.querySelector(".pie");
  if (pie) pie.insertAdjacentHTML("afterbegin", '<span class="colibri-caja en-flor" aria-hidden="true">' + COLIBRI + '</span>');
})();
