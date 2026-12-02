/* Tyba — flora de la marca: las ilustraciones botánicas del empaque (crotalaria, marigold,
   vetiver y melissa) colocadas como plantas que crecen en los bordes de cada sección.
   Es solo adorno: si se elimina este archivo, la tienda sigue funcionando. */
(function () {
  "use strict";
  // padre: dónde se inserta · planta: ilustración · css: posición y tamaño
  // gira: voltea la ilustración · vel: cuánto se desplaza al bajar · clase: cuándo se oculta
  var FLORA = [
    { padre: ".galeria", planta: "melissa", gira: true, vel: 0.05, css: "right:-84px;top:-44px;--w:215px;--origen:0 0;z-index:-1" },

    { padre: ".atributos", planta: "vetiver", css: "left:5%;bottom:calc(100% - 9px);--w:175px" },
    { padre: ".atributos", planta: "marigold", css: "left:calc(5% + 165px);bottom:calc(100% - 5px);--w:88px" },
    { padre: ".atributos", planta: "vetiver", gira: true, css: "left:38%;bottom:calc(100% - 7px);--w:115px" },

    { padre: ".como", planta: "melissa", clase: "medio", vel: 0.03, css: "right:0;top:96px;--w:clamp(150px,17vw,250px);--origen:100% 0" },

    { padre: ".presentaciones", planta: "crotalaria", vel: 0.1, css: "left:0;top:36px;--w:clamp(150px,17vw,250px);--origen:0 20%" },
    { padre: ".presentaciones", planta: "marigold", gira: true, css: "right:10%;bottom:calc(100% - 5px);--w:100px" },

    { padre: ".comparacion", planta: "vetiver", clase: "ancho", css: "left:max(1%,calc(50% - 650px));bottom:56px;--w:210px" },
    { padre: ".comparacion", planta: "marigold", clase: "ancho", css: "right:max(2%,calc(50% - 610px));bottom:64px;--w:150px" },

    { padre: ".impacto", planta: "crotalaria", vel: 0.08, clase: "medio", css: "left:0;top:26px;--w:clamp(130px,15vw,230px);--origen:0 20%" },
    { padre: ".impacto", planta: "melissa", vel: 0.12, clase: "medio", css: "right:0;top:50px;--w:clamp(130px,15vw,230px);--origen:100% 0" },

    { padre: ".pedido", planta: "vetiver", css: "left:-14px;bottom:calc(100% - 9px);--w:120px" },
    { padre: ".pedido", planta: "vetiver", gira: true, css: "right:-10px;bottom:calc(100% - 9px);--w:130px" },

    { padre: ".preguntas", planta: "crotalaria", vel: 0.1, clase: "ancho", css: "left:0;top:14%;--w:clamp(150px,16vw,240px);--origen:0 20%" },
    { padre: ".preguntas", planta: "melissa", vel: 0.14, clase: "ancho", css: "right:0;top:42%;--w:clamp(150px,16vw,240px);--origen:100% 0" },

    { padre: ".pie", planta: "vetiver", css: "left:3%;bottom:calc(100% - 10px);--w:170px" },
    { padre: ".pie", planta: "marigold", css: "left:calc(3% + 160px);bottom:calc(100% - 5px);--w:88px" },
    { padre: ".pie", planta: "vetiver", gira: true, css: "right:24%;bottom:calc(100% - 7px);--w:115px" },
    { padre: ".pie", planta: "marigold", gira: true, css: "right:13%;bottom:calc(100% - 5px);--w:104px" },
    { padre: ".pie", planta: "vetiver", css: "right:2%;bottom:calc(100% - 10px);--w:185px" }
  ];

  var puestas = [];
  FLORA.forEach(function (f, n) {
    var padre = document.querySelector(f.padre);
    if (!padre) return;
    padre.classList.add("con-flora");
    var caja = document.createElement("span");
    caja.className = "flora" + (f.clase ? " " + f.clase : "") + (f.gira ? " gira" : "");
    caja.setAttribute("aria-hidden", "true");
    caja.style.cssText = f.css;
    caja.dataset.vel = f.vel || 0;
    var img = document.createElement("img");
    img.src = "img/flora-" + f.planta + ".webp"; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    img.style.animationDelay = (-n * 1.3) + "s";
    caja.appendChild(img);
    if (f.planta === "marigold" && n % 2 === 0) {      // una mariposa ronda algunas flores
      caja.insertAdjacentHTML("beforeend", '<span class="mariposa ronda"><svg viewBox="0 0 64 52">' +
        '<g class="ala-izq" fill="#f3c95a"><path d="M32 26C24 6 6 2 4 14c-2 10 14 14 28 12z"/><path d="M32 26C20 28 8 34 12 44c4 8 16 2 20-18z" opacity=".8"/></g>' +
        '<g class="ala-der" fill="#f3c95a"><path d="M32 26C40 6 58 2 60 14c2 10-14 14-28 12z"/><path d="M32 26c12 2 24 8 20 18-4 8-16 2-20-18z" opacity=".8"/></g>' +
        '<path d="M32 16v24" stroke="#0b271d" stroke-width="2.4" stroke-linecap="round"/></svg></span>');
    }
    padre.insertBefore(caja, padre.firstChild);
    puestas.push(caja);
  });

  // Brotan al entrar en pantalla
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("brota"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    puestas.forEach(function (p) { obs.observe(p); });
  } else {
    puestas.forEach(function (p) { p.classList.add("brota"); });
  }

  // Se desplazan un poco más lento que el contenido
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var moviles = puestas.filter(function (p) { return Number(p.dataset.vel) > 0; }), pendiente = false;
  function mover() {
    pendiente = false;
    var medio = window.innerHeight / 2;
    moviles.forEach(function (p) {
      var r = p.parentNode.getBoundingClientRect();
      if (r.bottom < -300 || r.top > window.innerHeight + 300) return;
      p.style.translate = "0 " + (((r.top + r.height / 2) - medio) * -Number(p.dataset.vel)).toFixed(1) + "px";
    });
  }
  window.addEventListener("scroll", function () {
    if (!pendiente) { pendiente = true; requestAnimationFrame(mover); }
  }, { passive: true });
  mover();
})();
