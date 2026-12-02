/* Tyba — decoración: plantas, animales, olas y movimiento.
   Todo lo de este archivo es adorno; si se elimina, la tienda sigue funcionando. */
(function () {
  "use strict";
  var CALMA = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SPRITE = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="t-helecho" viewBox="0 0 100 220" fill="currentColor"><path d="M50 218C47 150 53 80 50 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M50 200Q36 183 19 189Q33 201 50 200z"/><path d="M50 200Q64 183 81 189Q67 201 50 200z"/><path d="M50 187Q35 170 17 176Q32 188 50 187z"/><path d="M50 187Q65 170 83 176Q68 188 50 187z"/><path d="M50 174Q35 157 16 163Q31 175 50 174z"/><path d="M50 174Q65 157 84 163Q69 175 50 174z"/><path d="M50 161Q34 144 14 150Q30 162 50 161z"/><path d="M50 161Q66 144 86 150Q70 162 50 161z"/><path d="M50 148Q33 131 13 137Q29 149 50 148z"/><path d="M50 148Q67 131 87 137Q71 149 50 148z"/><path d="M50 135Q32 118 11 124Q29 136 50 135z"/><path d="M50 135Q68 118 89 124Q71 136 50 135z"/><path d="M50 122Q32 105 9 111Q28 123 50 122z"/><path d="M50 122Q68 105 91 111Q72 123 50 122z"/><path d="M50 109Q37 92 20 98Q34 110 50 109z"/><path d="M50 109Q63 92 80 98Q66 110 50 109z"/><path d="M50 96Q38 79 23 85Q35 97 50 96z"/><path d="M50 96Q62 79 77 85Q65 97 50 96z"/><path d="M50 83Q39 66 25 72Q36 84 50 83z"/><path d="M50 83Q61 66 75 72Q64 84 50 83z"/><path d="M50 70Q40 53 28 59Q38 71 50 70z"/><path d="M50 70Q60 53 72 59Q62 71 50 70z"/><path d="M50 57Q41 40 31 46Q39 58 50 57z"/><path d="M50 57Q59 40 69 46Q61 58 50 57z"/><path d="M50 44Q42 27 33 33Q41 45 50 44z"/><path d="M50 44Q58 27 67 33Q59 45 50 44z"/><path d="M50 31Q44 14 36 20Q42 32 50 31z"/><path d="M50 31Q56 14 64 20Q58 32 50 31z"/></symbol><symbol id="t-rama" viewBox="0 0 120 200" fill="currentColor"><path d="M60 198C57 140 63 80 60 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M60 170C40 168 22 154 14 134 36 134 54 148 60 170z"/><path d="M60 153C80 151 98 137 106 117 84 117 66 131 60 153z"/><path d="M60 136C40 134 22 120 14 100 36 100 54 114 60 136z"/><path d="M60 119C80 117 98 103 106 83 84 83 66 97 60 119z"/><path d="M60 102C40 100 22 86 14 66 36 66 54 80 60 102z"/><path d="M60 85C80 83 98 69 106 49 84 49 66 63 60 85z"/><path d="M60 68C40 66 22 52 14 32 36 32 54 46 60 68z"/><path d="M60 51C80 49 98 35 106 15 84 15 66 29 60 51z"/><path d="M60 40C50 28 51 12 60 0 69 12 70 28 60 40z"/></symbol><symbol id="t-hoja" viewBox="0 0 100 160" fill="currentColor"><path d="M50 158C8 120 2 60 50 2c48 58 42 118 0 156z"/><path d="M50 150V14M50 120L24 96M50 120l26-24M50 92L22 68M50 92l28-24M50 64L30 44M50 64l20-20" fill="none" stroke="#fffdf8" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></symbol><symbol id="t-hojita" viewBox="0 0 40 80" fill="currentColor"><path d="M20 2C34 22 36 52 20 78 4 52 6 22 20 2z"/></symbol><symbol id="t-ola" viewBox="0 0 2880 80" preserveAspectRatio="none"><path fill="currentColor" d="M0 40C180 80 540 80 720 40S1260 0 1440 40s540 40 720 0 540-40 720 0V80H0z"/></symbol></svg>';
  document.body.insertAdjacentHTML("afterbegin", SPRITE);

  var COLIBRI =
    '<svg class="colibri" viewBox="0 0 124 84" aria-hidden="true">' +
    '<path class="ala ala-atras" d="M64 40C62 20 50 8 34 2c2 18 12 32 30 42z" fill="#8fc7a1"/>' +
    '<path d="M40 42C52 28 74 30 84 40 74 54 54 58 26 66c-8 2-16 8-22 14 4-14 16-26 36-38z" fill="#1e6b45"/>' +
    '<path d="M26 66c-8 2-16 8-22 14 8-4 18-6 28-8z" fill="#0f3326"/>' +
    '<circle cx="87" cy="35" r="9" fill="#1e6b45"/>' +
    '<path d="M94 32l28-3-27 9z" fill="#0b271d"/>' +
    '<path d="M80 42c5 4 11 3 14-2-3 9-12 12-20 8z" fill="#e2a51f"/>' +
    '<circle cx="89" cy="33" r="1.8" fill="#fffdf8"/>' +
    '<path class="ala" d="M66 42C58 20 42 8 22 4c6 18 22 34 44 42z" fill="#2f8a5c"/>' +
    '</svg>';

  function mariposa(color) {
    return '<svg class="mariposa-svg" viewBox="0 0 64 52" aria-hidden="true">' +
      '<g class="ala-izq" fill="' + color + '"><path d="M32 26C24 6 6 2 4 14c-2 10 14 14 28 12z"/><path d="M32 26C20 28 8 34 12 44c4 8 16 2 20-18z" opacity=".8"/></g>' +
      '<g class="ala-der" fill="' + color + '"><path d="M32 26C40 6 58 2 60 14c2 10-14 14-28 12z"/><path d="M32 26c12 2 24 8 20 18-4 8-16 2-20-18z" opacity=".8"/></g>' +
      '<path d="M32 16v24" stroke="#0b271d" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>';
  }
  function pez(color) {
    return '<svg class="pez-svg" viewBox="0 0 70 40" aria-hidden="true" fill="' + color + '">' +
      '<path class="cola" d="M18 20L2 6v28z"/>' +
      '<path d="M14 20C26 6 52 6 66 20 52 34 26 34 14 20z"/>' +
      '<path d="M34 11c4-8 13-8 15 0z" opacity=".7"/>' +
      '<circle cx="55" cy="17" r="2" fill="#0b271d"/></svg>';
  }
  function planta(id, estilo, vel) {
    return '<span class="planta" data-vel="' + (vel || 0.08) + '" style="' + estilo + '">' +
           '<svg class="mece f-' + id + '"><use href="#t-' + id + '"/></svg></span>';
  }
  function hojasQueCaen(n) {
    var h = "";
    for (var i = 0; i < n; i++) {
      h += '<svg class="hoja-cae" style="left:' + (8 + i * 19) + '%;animation-duration:' + (15 + i * 3) +
           's;animation-delay:-' + (i * 4.5) + 's;color:' + (i % 2 ? "#e2a51f" : "#8fc7a1") +
           '"><use href="#t-hojita"/></svg>';
    }
    return h;
  }

  var CLARO = "color:#a9cf96;opacity:.5;", ORO = "color:#ecd08a;opacity:.6;", OSCURO = "color:#1e6b45;opacity:.55;",
      SOBRE_SALVIA = "color:#b3d19f;opacity:.7;";

  var ESCENAS = {
    ".hero":
      '<span class="mancha" style="left:-8%;top:-18%;width:38vw;height:38vw"></span>' +
      planta("helecho", CLARO + "left:-64px;bottom:-40px;width:200px;--giro:14deg", 0.14) +
      planta("rama", CLARO + "right:-26px;top:-46px;width:150px;--giro:168deg", 0.1) +
      planta("hoja", ORO + "right:38%;bottom:-70px;width:120px;--giro:-24deg", 0.2) +
      hojasQueCaen(5),
    ".reloj":
      planta("rama", OSCURO + "left:-34px;bottom:-50px;width:170px;--giro:16deg", 0.12) +
      planta("helecho", OSCURO + "right:-30px;top:-50px;width:190px;--giro:172deg", 0.1) +
      planta("hoja", OSCURO + "left:46%;top:-90px;width:120px;--giro:170deg", 0.18),
    ".como":
      '<span class="mancha" style="right:-10%;top:20%;width:34vw;height:34vw"></span>' +
      planta("helecho", CLARO + "right:-56px;top:16%;width:210px;--giro:-16deg", 0.16) +
      planta("rama", CLARO + "left:-46px;top:52%;width:160px;--giro:22deg", 0.12) +
      planta("hoja", ORO + "right:-30px;bottom:14%;width:130px;--giro:-30deg", 0.2) +
      '<span class="mariposa m1">' + mariposa("#e2a51f") + '</span>',
    ".porque":
      planta("rama", OSCURO + "left:4%;bottom:-70px;width:120px;--giro:-6deg", 0.06) +
      planta("helecho", OSCURO + "left:16%;bottom:-90px;width:130px;--giro:8deg", 0.1) +
      planta("rama", OSCURO + "right:6%;bottom:-60px;width:140px;--giro:10deg", 0.08) +
      planta("helecho", OSCURO + "right:20%;bottom:-110px;width:120px;--giro:-8deg", 0.12) +
      '<span class="pez" style="top:16%;width:64px;animation-duration:30s">' + pez("#e2a51f") + '</span>' +
      '<span class="pez" style="top:54%;width:44px;animation-duration:38s;animation-delay:-14s;opacity:.5">' + pez("#8fc7a1") + '</span>' +
      '<span class="pez" style="top:78%;width:54px;animation-duration:26s;animation-delay:-7s;opacity:.65">' + pez("#f3c95a") + '</span>',
    ".productos":
      '<span class="mancha" style="left:-12%;bottom:-10%;width:36vw;height:36vw"></span>' +
      planta("hoja", CLARO + "left:-36px;top:6%;width:150px;--giro:28deg", 0.18) +
      planta("helecho", CLARO + "right:-50px;bottom:-30px;width:200px;--giro:-12deg", 0.12) +
      '<span class="mariposa m2">' + mariposa("#2f8a5c") + '</span>',
    ".pedido":
      planta("rama", SOBRE_SALVIA + "right:-30px;top:-40px;width:160px;--giro:164deg", 0.1) +
      planta("hoja", SOBRE_SALVIA + "left:-40px;bottom:-50px;width:160px;--giro:18deg", 0.16),
    ".preguntas":
      planta("helecho", CLARO + "left:-50px;top:20%;width:190px;--giro:16deg", 0.14) +
      planta("rama", CLARO + "right:-36px;bottom:-30px;width:160px;--giro:-14deg", 0.1),
    ".pie":
      planta("rama", OSCURO + "right:3%;bottom:-70px;width:130px;--giro:-8deg", 0.05)
  };

  Object.keys(ESCENAS).forEach(function (sel) {
    var sec = document.querySelector(sel);
    if (!sec) return;
    sec.classList.add("con-flora");
    var extra = sel === ".hero" ? "" :
      '<div class="ola-caja" aria-hidden="true"><svg class="ola"><use href="#t-ola"/></svg></div>';
    sec.insertAdjacentHTML("afterbegin", extra + '<div class="flora" aria-hidden="true">' + ESCENAS[sel] + '</div>');
  });

  // Colibrí junto a la foto de portada
  var foto = document.querySelector(".hero-foto");
  if (foto) foto.insertAdjacentHTML("beforeend", '<span class="colibri-caja" aria-hidden="true">' + COLIBRI + '</span>');

  if (CALMA) return;

  // Paralaje: las plantas se mueven a distinta velocidad que el contenido
  var plantas = Array.prototype.slice.call(document.querySelectorAll(".planta"));
  var pendiente = false;
  function mover() {
    pendiente = false;
    var medio = window.innerHeight / 2;
    plantas.forEach(function (p) {
      var r = p.parentNode.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      var d = (r.top + r.height / 2) - medio;
      p.style.translate = "0 " + (d * -parseFloat(p.dataset.vel)).toFixed(1) + "px";
    });
  }
  window.addEventListener("scroll", function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
  }, { passive: true });
  mover();

  // Tarjetas que se inclinan hacia el cursor
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", function (e) {
      var t = e.target.closest && e.target.closest(".tarjeta");
      if (!t) return;
      var r = t.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.style.transform = "perspective(900px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" +
                          (x * 9).toFixed(2) + "deg) translateY(-8px)";
    });
    document.addEventListener("mouseout", function (e) {
      var t = e.target.closest && e.target.closest(".tarjeta");
      if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
    });
  }
})();
