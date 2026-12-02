/* =====================================================================
   CONFIGURACIÓN DE LA TIENDA TYBA
   Este es el ÚNICO archivo que necesitas editar para cambiar precios,
   productos y datos de contacto. Guarda el archivo y la página se actualiza.
   ===================================================================== */

window.TYBA_CONFIG = {

  /* --- 1. WhatsApp ------------------------------------------------------
     Número al que llegan los pedidos. Escríbelo con el 57 de Colombia
     adelante, sin espacios, sin + y sin guiones. Ejemplo: "573104567890"  */
  whatsapp: "573000000000",            // <-- CAMBIAR: número de ejemplo

  /* --- 2. Correo --------------------------------------------------------
     Correo al que llegan los pedidos hechos con el formulario.            */
  email: "tucorreo@ejemplo.com",       // <-- CAMBIAR: correo de ejemplo

  /* --- 3. Pago en línea -------------------------------------------------
     Pega aquí tu link de pago de Wompi, Mercado Pago o Bold.
     Mientras esté vacío (""), la página avisa que el pago en línea
     todavía no está activo y ofrece WhatsApp.                             */
  linkDePago: "",                      // <-- PEGAR tu link cuando lo tengas

  /* --- 4. Formulario (opcional) ----------------------------------------
     Si creas un formulario gratis en https://formspree.io pega aquí la
     dirección que te dan (ej: "https://formspree.io/f/abcdwxyz") y los
     pedidos llegan directo a tu correo. Si lo dejas vacío, el formulario
     abre el programa de correo del cliente con el pedido ya escrito.      */
  formularioUrl: "",

  /* --- 5. Envío ---------------------------------------------------------
     Texto que se muestra junto al total.                                  */
  textoEnvio: "El costo de envío se confirma según tu ciudad.",

  /* --- 6. Datos del producto -------------------------------------------
     Se usan para calcular sobres y litros de cada presentación.           */
  sobresPorCaja: 20,
  litrosPorSobre: 1.5,

  /* --- 7. Productos y precios ------------------------------------------
     precio: en pesos, solo números, sin puntos ni signo $.
     Los precios de abajo son DE EJEMPLO: cámbialos por los reales.        */
  productos: [
    {
      id: "caja-1",
      cajas: 1,                        // cuántas cajas trae esta presentación
      nombre: "1 caja",
      detalle: "Para probar Tyba o para una cocina que fríe de vez en cuando.",
      precio: 48000,                   // <-- CAMBIAR: precio de ejemplo
      etiqueta: "",
      imagen: "img/empaque.jpg"
    },
    {
      id: "combo-3",
      cajas: 3,                        // cuántas cajas trae esta presentación
      nombre: "3 cajas",
      detalle: "Para familias que cocinan a diario o para compartir.",
      precio: 132000,                  // <-- CAMBIAR: precio de ejemplo
      etiqueta: "Más pedido",
      imagen: "img/sobre.jpg"
    },
    {
      id: "combo-6",
      cajas: 6,                        // cuántas cajas trae esta presentación
      nombre: "6 cajas",
      detalle: "Pensado para restaurantes y escuelas de cocina.",
      precio: 249000,                  // <-- CAMBIAR: precio de ejemplo
      etiqueta: "Restaurantes",
      imagen: "img/vertido.jpg"
    }
  ]
};
