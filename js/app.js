/* Tyba — carrito y envío del pedido. Los datos editables están en config.js */
(function () {
  "use strict";
  var CFG = window.TYBA_CONFIG || { productos: [] };
  var CLAVE = "tyba-carrito";
  var carrito = leer();

  var $ = function (id) { return document.getElementById(id); };
  var pesos = function (n) { return "$" + Math.round(n).toLocaleString("es-CO"); };
  var producto = function (id) {
    return CFG.productos.filter(function (p) { return p.id === id; })[0];
  };

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; }
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch (e) { /* sin almacenamiento */ }
  }
  function texto(etiqueta, clase, contenido) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (contenido != null) el.textContent = contenido;
    return el;
  }

  /* ---------- Tarjetas de producto ---------- */
  function pintarProductos() {
    var cont = $("tarjetas");
    CFG.productos.forEach(function (p) {
      var art = texto("article", "tarjeta");
      var img = document.createElement("img");
      img.src = p.imagen; img.alt = p.nombre + " de Tyba"; img.loading = "lazy";
      art.appendChild(img);
      if (p.etiqueta) art.appendChild(texto("span", "etiqueta", p.etiqueta));
      var cuerpo = texto("div", "tarjeta-cuerpo");
      cuerpo.appendChild(texto("h3", "", p.nombre));
      cuerpo.appendChild(texto("p", "", p.detalle));
      cuerpo.appendChild(texto("div", "precio", pesos(p.precio)));
      var btn = texto("button", "btn btn-primario btn-ancho", "Agregar al pedido");
      btn.type = "button";
      btn.addEventListener("click", function () {
        carrito[p.id] = (carrito[p.id] || 0) + 1;
        guardar(); pintarCarrito();
        btn.textContent = "Agregado ✓";
        setTimeout(function () { btn.textContent = "Agregar al pedido"; }, 1400);
      });
      cuerpo.appendChild(btn);
      art.appendChild(cuerpo);
      cont.appendChild(art);
    });
  }

  /* ---------- Carrito ---------- */
  function items() {
    return Object.keys(carrito)
      .map(function (id) { return { p: producto(id), n: carrito[id] }; })
      .filter(function (i) { return i.p && i.n > 0; });
  }
  function total() {
    return items().reduce(function (s, i) { return s + i.p.precio * i.n; }, 0);
  }
  function cambiar(id, delta) {
    carrito[id] = (carrito[id] || 0) + delta;
    if (carrito[id] <= 0) delete carrito[id];
    guardar(); pintarCarrito();
  }
  function pintarCarrito() {
    var lista = $("carrito-lista"), its = items();
    lista.innerHTML = "";
    its.forEach(function (i) {
      var li = document.createElement("li");
      li.appendChild(texto("span", "item-nombre", i.p.nombre));
      li.appendChild(texto("span", "item-precio", pesos(i.p.precio * i.n)));
      var cant = texto("span", "cantidad");
      var menos = texto("button", "", "–"); menos.type = "button";
      menos.setAttribute("aria-label", "Quitar una unidad de " + i.p.nombre);
      menos.addEventListener("click", function () { cambiar(i.p.id, -1); });
      var mas = texto("button", "", "+"); mas.type = "button";
      mas.setAttribute("aria-label", "Agregar una unidad de " + i.p.nombre);
      mas.addEventListener("click", function () { cambiar(i.p.id, 1); });
      cant.appendChild(menos); cant.appendChild(texto("span", "", i.n)); cant.appendChild(mas);
      li.appendChild(cant);
      var quitar = texto("button", "quitar", "Quitar"); quitar.type = "button";
      quitar.addEventListener("click", function () { cambiar(i.p.id, -i.n); });
      li.appendChild(quitar);
      lista.appendChild(li);
    });
    var hay = its.length > 0;
    $("carrito-vacio").hidden = hay;
    $("bloque-total").hidden = !hay;
    $("total").textContent = pesos(total());
    $("contador").textContent = its.reduce(function (s, i) { return s + i.n; }, 0);
  }

  /* ---------- Mensaje del pedido ---------- */
  function mensaje(d) {
    var l = ["Hola Tyba, quiero hacer este pedido:", ""];
    items().forEach(function (i) {
      l.push("• " + i.n + " x " + i.p.nombre + " — " + pesos(i.p.precio * i.n));
    });
    l.push("", "Total: " + pesos(total()), "",
      "Nombre: " + d.nombre, "Celular: " + d.celular,
      "Ciudad: " + d.ciudad, "Dirección: " + d.direccion);
    if (d.notas) l.push("Notas: " + d.notas);
    return l.join("\n");
  }
  function enlaceWhatsapp(txt) {
    return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(txt);
  }
  function aviso(txt, ok) {
    var a = $("aviso"); a.textContent = txt; a.className = "aviso" + (ok ? " ok" : "");
  }

  /* ---------- Envío ---------- */
  var ROTULOS = {
    whatsapp: "Enviar pedido por WhatsApp",
    pago: "Ir a pagar en línea",
    correo: "Enviar pedido"
  };

  function enviar(ev) {
    ev.preventDefault();
    var f = ev.target, d = {}, falta = false;
    ["nombre", "celular", "ciudad", "direccion", "notas"].forEach(function (c) {
      d[c] = f.elements[c].value.trim();
      var vacio = c !== "notas" && !d[c];
      f.elements[c].classList.toggle("invalido", vacio);
      if (vacio) falta = true;
    });
    if (!items().length) { aviso("Agrega al menos un producto a tu pedido."); return; }
    if (falta) { aviso("Completa los datos marcados para poder enviar el pedido."); return; }

    var metodo = f.elements.metodo.value, txt = mensaje(d);

    if (metodo === "whatsapp") {
      window.open(enlaceWhatsapp(txt), "_blank", "noopener");
      aviso("Se abrió WhatsApp con tu pedido. Solo falta que presiones enviar.", true);

    } else if (metodo === "pago") {
      if (!CFG.linkDePago) {
        aviso("El pago en línea estará disponible muy pronto. Por ahora, elige WhatsApp o formulario.");
        return;
      }
      window.open(CFG.linkDePago, "_blank", "noopener");
      aviso("Se abrió la pasarela de pago. El valor a pagar es " + pesos(total()) +
            ". Después de pagar, envíanos el comprobante por WhatsApp.", true);

    } else {
      if (CFG.formularioUrl) {
        var btn = $("btn-enviar"); btn.disabled = true;
        fetch(CFG.formularioUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ pedido: txt, nombre: d.nombre, celular: d.celular,
                                 _subject: "Nuevo pedido Tyba — " + d.nombre })
        }).then(function (r) {
          if (!r.ok) throw new Error();
          aviso("¡Pedido recibido! Te contactaremos pronto para confirmar.", true);
          carrito = {}; guardar(); pintarCarrito(); f.reset(); actualizarBoton();
        }).catch(function () {
          aviso("No pudimos enviar el formulario. Inténtalo por WhatsApp.");
        }).then(function () { btn.disabled = false; });
      } else {
        window.location.href = "mailto:" + CFG.email +
          "?subject=" + encodeURIComponent("Nuevo pedido Tyba — " + d.nombre) +
          "&body=" + encodeURIComponent(txt);
        aviso("Se abrió tu correo con el pedido listo. Solo falta que presiones enviar.", true);
      }
    }
  }

  function actualizarBoton() {
    var m = $("formulario").elements.metodo.value;
    $("btn-enviar").textContent = ROTULOS[m];
    aviso("");
  }

  /* ---------- Efectos de desplazamiento ---------- */
  function efectos() {
    var calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var todos = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

    // Elementos que aparecen al entrar en pantalla
    todos(".hero-texto > *, section h2, section .sobretitulo, .porque-texto p, .tarjeta, " +
          ".resumen, .formulario, .preguntas details, .nota-usos").forEach(function (el) {
      el.classList.add("aparece");
    });
    todos(".paso").forEach(function (paso, n) {
      var lado = n % 2 === 0;
      paso.querySelector("img").classList.add("aparece", lado ? "izq" : "der");
      paso.querySelector("div").classList.add("aparece", lado ? "der" : "izq");
    });
    // Escalonado dentro de cada grupo
    [".hero-texto > *", ".tarjeta", ".preguntas details"].forEach(function (sel) {
      todos(sel).forEach(function (el, n) { el.style.setProperty("--retraso", (n * 0.1) + "s"); });
    });

    var objetivos = todos(".aparece, .reloj-pasos");
    if (!("IntersectionObserver" in window)) {
      objetivos.forEach(function (el) { el.classList.add("en-vista"); });
    } else {
      var obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          el.classList.add("en-vista", "visto"); obs.unobserve(el);
          if (el.classList.contains("aparece")) {
            setTimeout(function () {   // al terminar, deja el elemento libre para otros efectos
              el.classList.remove("aparece", "en-vista", "izq", "der");
              el.style.removeProperty("--retraso");
            }, 1900);
          }
        });
      }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
      objetivos.forEach(function (el) { obs.observe(el); });

      // Enlace activo del menú según la sección visible
      var enlaces = todos(".menu a");
      var obsMenu = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          enlaces.forEach(function (a) {
            a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      todos("main section[id]").forEach(function (s) { obsMenu.observe(s); });
    }

    // Progreso de lectura, barra compacta, paralaje de la portada y botón flotante
    var barra = $("barra"), progreso = $("progreso"), flotante = $("flotante");
    var foto = document.querySelector(".hero-foto img"), pendiente = false;
    function alDesplazar() {
      pendiente = false;
      var y = window.scrollY || 0;
      var alto = document.documentElement.scrollHeight - window.innerHeight;
      progreso.style.transform = "scaleX(" + (alto > 0 ? Math.min(y / alto, 1) : 0) + ")";
      barra.classList.toggle("compacta", y > 30);
      flotante.classList.toggle("visible", y > 420);
      if (!calma && foto && y < window.innerHeight && window.innerWidth > 860) {
        foto.style.transform = "translateY(" + (y * 0.07) + "px)";
      }
    }
    window.addEventListener("scroll", function () {
      if (!pendiente) { pendiente = true; requestAnimationFrame(alDesplazar); }
    }, { passive: true });
    alDesplazar();
  }

  /* ---------- Inicio ---------- */
  pintarProductos();
  efectos();
  pintarCarrito();
  $("texto-envio").textContent = CFG.textoEnvio || "";
  $("formulario").addEventListener("submit", enviar);
  Array.prototype.forEach.call(document.querySelectorAll("input[name=metodo]"), function (r) {
    r.addEventListener("change", actualizarBoton);
  });
  var hola = enlaceWhatsapp("Hola Tyba, quiero más información sobre el solidificador de aceite.");
  $("flotante").href = hola;
  $("pie-whatsapp").href = hola; $("pie-whatsapp").target = "_blank"; $("pie-whatsapp").rel = "noopener";
  $("pie-correo").href = "mailto:" + CFG.email; $("pie-correo").textContent = CFG.email;
  $("anio").textContent = new Date().getFullYear();
})();
