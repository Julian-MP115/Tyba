/* Tyba — tienda: galería, selector de presentación, carrito y envío del pedido.
   Los datos editables (precios, WhatsApp, correo) están en config.js */
(function () {
  "use strict";
  var CFG = window.TYBA_CONFIG || { productos: [] };
  var CLAVE = "tyba-carrito";
  var carrito = leer();
  var elegido = (CFG.productos[1] || CFG.productos[0] || {}).id;   // presentación seleccionada
  var cantidad = 1;

  var $ = function (id) { return document.getElementById(id); };
  var todos = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var pesos = function (n) { return "$" + Math.round(n).toLocaleString("es-CO"); };
  var producto = function (id) {
    return CFG.productos.filter(function (p) { return p.id === id; })[0];
  };
  var base = CFG.productos.filter(function (p) { return p.cajas === 1; })[0] || CFG.productos[0];

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; }
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch (e) { /* sin almacenamiento */ }
  }
  function crear(etiqueta, clase, contenido) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (contenido != null) el.textContent = contenido;
    return el;
  }
  function sobres(p) { return (p.cajas || 1) * (CFG.sobresPorCaja || 20); }
  function litros(p) { return sobres(p) * (CFG.litrosPorSobre || 1.5); }
  function ahorro(p) {            // % que se ahorra frente a comprar las cajas sueltas
    if (!base || !p.cajas || p.cajas < 2) return 0;
    return Math.round((1 - p.precio / (base.precio * p.cajas)) * 100);
  }
  function nombreLargo(p) { return p.nombre + " (" + sobres(p) + " sobres)"; }

  /* ---------- Galería ---------- */
  function galeria() {
    var principal = $("foto-principal"), minis = todos(".miniaturas button"), actual = 0;
    function mostrar(n) {
      actual = (n + minis.length) % minis.length;
      var b = minis[actual];
      principal.classList.add("cambia");
      setTimeout(function () {
        principal.src = b.dataset.foto; principal.alt = b.dataset.alt;
        principal.classList.remove("cambia");
      }, 200);
      minis.forEach(function (m, i) { m.classList.toggle("activa", i === actual); });
    }
    minis.forEach(function (b, i) { b.addEventListener("click", function () { mostrar(i); }); });
    todos(".galeria-flecha").forEach(function (f) {
      f.addEventListener("click", function () { mostrar(actual + Number(f.dataset.mover)); });
    });
  }

  /* ---------- Caja de compra ---------- */
  function pintarOpciones() {
    var cont = $("opciones");
    CFG.productos.forEach(function (p) {
      var lab = crear("label", "opcion");
      var radio = document.createElement("input");
      radio.type = "radio"; radio.name = "presentacion"; radio.value = p.id; radio.checked = p.id === elegido;
      radio.addEventListener("change", function () {
        elegido = p.id; cantidad = 1; actualizarCompra();
        try { document.dispatchEvent(new CustomEvent("tyba:eleccion")); } catch (e) { /* sin eventos */ }
      });
      lab.appendChild(radio);
      lab.appendChild(crear("span", "opcion-nombre", p.nombre));
      var precio = crear("span", "opcion-precio", pesos(p.precio));
      if (p.cajas > 1) precio.appendChild(crear("small", "", pesos(p.precio / p.cajas) + " por caja"));
      lab.appendChild(precio);
      lab.appendChild(crear("span", "opcion-detalle", sobres(p) + " sobres · hasta " + litros(p) + " L de aceite"));
      if (ahorro(p) > 0) lab.appendChild(crear("span", "ahorro", "Ahorra " + ahorro(p) + "%"));
      cont.appendChild(lab);
    });
  }
  function actualizarCompra() {
    var p = producto(elegido); if (!p) return;
    $("precio").textContent = pesos(p.precio * cantidad);
    $("precio-nota").textContent = p.cajas > 1
      ? pesos(p.precio / p.cajas) + " por caja" + (ahorro(p) > 0 ? " · ahorras " + ahorro(p) + "%" : "")
      : "por caja de " + sobres(p) + " sobres";
    $("cantidad").textContent = cantidad;
    $("dato-sobres").textContent = sobres(p) * cantidad + " sobres";
    $("dato-litros").textContent = "hasta " + litros(p) * cantidad + " L";
    $("fija-nombre").textContent = p.nombre;
    $("fija-precio").textContent = pesos(p.precio * cantidad);
  }
  function agregar(id, n) {
    carrito[id] = (carrito[id] || 0) + n;
    guardar(); pintarCarrito();
    var c = $("contador"); c.classList.remove("salta"); void c.offsetWidth; c.classList.add("salta");
  }
  function agregarElegido(boton) {
    var p = producto(elegido); if (!p) return;
    agregar(p.id, cantidad);
    var aviso = $("agregado");
    aviso.textContent = "Agregaste " + cantidad + " x " + p.nombre + ". ";
    var ir = crear("a", "", "Ver mi pedido"); ir.href = "#pedido"; aviso.appendChild(ir);
    try { document.dispatchEvent(new CustomEvent("tyba:agregado")); } catch (e) { /* sin eventos */ }
    var antes = boton.textContent; boton.textContent = "Agregado ✓";
    setTimeout(function () { boton.textContent = antes; }, 1400);
    cantidad = 1; actualizarCompra();
  }

  /* ---------- Tarjetas de presentaciones ---------- */
  function pintarTarjetas() {
    var cont = $("tarjetas");
    CFG.productos.forEach(function (p) {
      var art = crear("article", "tarjeta" + (p.etiqueta ? " destacada" : ""));
      var foto = crear("div", "tarjeta-foto");
      var img = document.createElement("img");
      img.src = p.imagen; img.alt = "Tyba, " + nombreLargo(p); img.loading = "lazy";
      foto.appendChild(img); art.appendChild(foto);
      if (p.etiqueta) art.appendChild(crear("span", "etiqueta", p.etiqueta));
      var cuerpo = crear("div", "tarjeta-cuerpo");
      cuerpo.appendChild(crear("h3", "", p.nombre));
      cuerpo.appendChild(crear("p", "", p.detalle));
      var ficha = crear("ul", "ficha");
      [["Sobres", sobres(p)], ["Solidifica hasta", litros(p) + " L"], ["Precio por caja", pesos(p.precio / (p.cajas || 1))]]
        .forEach(function (f) {
          var li = document.createElement("li");
          li.appendChild(crear("span", "", f[0])); li.appendChild(crear("strong", "", f[1]));
          ficha.appendChild(li);
        });
      cuerpo.appendChild(ficha);
      var precio = crear("div", "precio", pesos(p.precio));
      if (ahorro(p) > 0) precio.appendChild(crear("small", "", "Ahorras " + ahorro(p) + "%"));
      cuerpo.appendChild(precio);
      var btn = crear("button", "btn btn-primario btn-ancho", "Agregar al pedido");
      btn.type = "button";
      btn.addEventListener("click", function () {
        agregar(p.id, 1);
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
      li.appendChild(crear("span", "item-nombre", nombreLargo(i.p)));
      li.appendChild(crear("span", "item-precio", pesos(i.p.precio * i.n)));
      var cant = crear("span", "cantidad");
      var menos = crear("button", "", "–"); menos.type = "button";
      menos.setAttribute("aria-label", "Quitar una unidad de " + i.p.nombre);
      menos.addEventListener("click", function () { cambiar(i.p.id, -1); });
      var mas = crear("button", "", "+"); mas.type = "button";
      mas.setAttribute("aria-label", "Agregar una unidad de " + i.p.nombre);
      mas.addEventListener("click", function () { cambiar(i.p.id, 1); });
      cant.appendChild(menos); cant.appendChild(crear("span", "", i.n)); cant.appendChild(mas);
      li.appendChild(cant);
      var quitar = crear("button", "quitar", "Quitar"); quitar.type = "button";
      quitar.addEventListener("click", function () { cambiar(i.p.id, -i.n); });
      li.appendChild(quitar);
      lista.appendChild(li);
    });
    var hay = its.length > 0;
    $("carrito-vacio").hidden = hay;
    $("bloque-total").hidden = !hay;
    $("total").textContent = pesos(total());
    $("contador").textContent = its.reduce(function (s, i) { return s + i.n; }, 0);

    // Impacto del pedido: cuántas cajas y cuántos litros de aceite quedan fuera del agua
    var cajas = its.reduce(function (s, i) { return s + i.n * (i.p.cajas || 1); }, 0);
    var lts = cajas * (CFG.sobresPorCaja || 20) * (CFG.litrosPorSobre || 1.5);
    $("impacto-pedido").textContent = hay
      ? "Con este pedido puedes solidificar hasta " + lts + " L de aceite usado: " + lts + " litros que no llegan al agua."
      : "";
    window.TYBA_ESTADO = { cajas: cajas, litros: lts };
    try { document.dispatchEvent(new CustomEvent("tyba:carrito", { detail: window.TYBA_ESTADO })); } catch (e) { /* sin eventos */ }
  }

  /* ---------- Mensaje del pedido ---------- */
  function mensaje(d) {
    var l = ["Hola Tyba, quiero hacer este pedido:", ""];
    items().forEach(function (i) {
      l.push("• " + i.n + " x " + nombreLargo(i.p) + " — " + pesos(i.p.precio * i.n));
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

  /* ---------- Movimiento ---------- */
  function contar(el) {
    var fin = parseFloat(el.dataset.cuenta), dec = Number(el.dataset.decimales || 0), t0 = null;
    function paso(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / 1400, 1); k = 1 - Math.pow(1 - k, 3);
      el.textContent = (fin * k).toFixed(dec);
      if (k < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }
  function efectos() {
    var calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    todos(".compra > *, .encabezado, .atributo, .paso, .reloj, .tarjeta, .tabla-caja, " +
          ".impacto-grid article, .cifras div, .resumen, .formulario, .preguntas details, .nota-usos")
      .forEach(function (el) { el.classList.add("aparece"); });
    [".compra > *", ".atributo", ".paso", ".tarjeta", ".impacto-grid article", ".cifras div", ".preguntas details"]
      .forEach(function (sel) {
        todos(sel).forEach(function (el, n) { el.style.setProperty("--retraso", (n * 0.08) + "s"); });
      });

    var objetivos = todos(".aparece, .reloj-pasos, [data-cuenta]");
    if (!("IntersectionObserver" in window)) {
      objetivos.forEach(function (el) { el.classList.add("en-vista"); });
    } else {
      var obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target; obs.unobserve(el);
          if (el.dataset.cuenta) { if (!calma) contar(el); return; }
          el.classList.add("en-vista");
          if (el.classList.contains("aparece")) {
            setTimeout(function () {   // al terminar, deja el elemento libre para sus efectos de cursor
              el.classList.remove("aparece", "en-vista");
              el.style.removeProperty("--retraso");
            }, 1900);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
      objetivos.forEach(function (el) { obs.observe(el); });

      // Enlace activo del menú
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

      // Barra de compra fija: aparece cuando el botón principal sale de pantalla
      var fija = $("fija"), botonFuera = false, enPedido = false;
      function fijar() {
        var ver = botonFuera && !enPedido;
        fija.classList.toggle("visible", ver);
        fija.setAttribute("aria-hidden", ver ? "false" : "true");
        $("fija-agregar").tabIndex = ver ? 0 : -1;
      }
      new IntersectionObserver(function (es) {
        botonFuera = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; fijar();
      }).observe($("agregar"));
      new IntersectionObserver(function (es) {
        enPedido = es[0].isIntersecting; fijar();
      }, { rootMargin: "0px 0px -20% 0px" }).observe($("pedido"));
    }

    var barra = $("barra");
    window.addEventListener("scroll", function () {
      barra.classList.toggle("compacta", (window.scrollY || 0) > 40);
    }, { passive: true });
  }

  /* ---------- Inicio ---------- */
  galeria();
  pintarOpciones();
  pintarTarjetas();
  actualizarCompra();
  pintarCarrito();
  efectos();

  $("menos").addEventListener("click", function () { cantidad = Math.max(1, cantidad - 1); actualizarCompra(); });
  $("mas").addEventListener("click", function () { cantidad += 1; actualizarCompra(); });
  $("agregar").addEventListener("click", function () { agregarElegido($("agregar")); });
  $("fija-agregar").addEventListener("click", function () { agregarElegido($("fija-agregar")); });

  $("texto-envio").textContent = CFG.textoEnvio || "";
  $("formulario").addEventListener("submit", enviar);
  todos("input[name=metodo]").forEach(function (r) { r.addEventListener("change", actualizarBoton); });

  var hola = enlaceWhatsapp("Hola Tyba, quiero más información sobre el solidificador de aceite.");
  $("preguntar").href = hola;
  $("pie-whatsapp").href = hola; $("pie-whatsapp").target = "_blank"; $("pie-whatsapp").rel = "noopener";
  $("pie-correo").href = "mailto:" + CFG.email; $("pie-correo").textContent = CFG.email;
  $("anio").textContent = new Date().getFullYear();
})();
