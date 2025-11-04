// ===========================================
// JavaScript para integración de APIs públicas
// Usando fetch(), async/await y manejo de errores
// API utilizada: ZenQuotes (https://zenquotes.io/api/random)
// Documentación: https://docs.zenquotes.io/
// ===========================================

document.addEventListener('DOMContentLoaded', () => {

  // BOTONES Y ELEMENTOS
  const btnCargar = document.getElementById('btn-cargar');
  const btnGuardar = document.getElementById('btn-guardar');
  const fraseElemento = document.getElementById('frase');
  const autorElemento = document.getElementById('autor');
  const listaCitas = document.getElementById('lista-citas');
  const historialCont = document.getElementById('historial-citas');

  // FORMULARIO
  const form = document.getElementById('miFormulario');
  const mensaje = document.getElementById('mensaje');

  // URLs
  const PROXY_URL = "https://api.allorigins.win/get?url=";
  const API_URL = "https://zenquotes.io/api/random";

  // FRASES LOCALES DE RESPALDO
  const frasesLocales = [
    { texto: "El maquillaje refleja confianza: practica, crea y brilla.", autor: "Yineth" },
    { texto: "Si caes, levántate con más fuerza y con más técnica.", autor: "Yineth" },
    { texto: "La técnica te da forma; el alma te da fondo.", autor: "Maestra Anónima" },
    { texto: "Cada error te acerca un paso más al éxito.", autor: "Anónimo" },
    { texto: "La disciplina vence al talento cuando el talento no se disciplina.", autor: "Anónimo" }
  ];

  // FUNCIÓN PRINCIPAL PARA CARGAR FRASE DESDE LA API
  async function cargarFraseDesdeAPI() {
    try {
      // Evitar caché para obtener una nueva frase cada vez
      const url = `${PROXY_URL}${encodeURIComponent(API_URL)}&timestamp=${new Date().getTime()}`;
      const respuesta = await fetch(url);

      if (!respuesta.ok) throw new Error("No se pudo obtener la frase");

      const data = await respuesta.json();
      const fraseJSON = JSON.parse(data.contents);

      const frase = fraseJSON[0].q;
      const autor = fraseJSON[0].a;

      mostrarFrase(frase, autor);

    } catch (error) {
      console.warn("⚠️ No se pudo conectar con la API, cargando frase local...");
      cargarFraseLocal();
    }
  }

  // MOSTRAR FRASE EN PANTALLA
  function mostrarFrase(texto, autor) {
    fraseElemento.style.opacity = 0;
    setTimeout(() => {
      fraseElemento.textContent = `"${texto}"`;
      autorElemento.textContent = `— ${autor}`;
      fraseElemento.style.opacity = 1;
    }, 300);
  }

  // CARGAR FRASE LOCAL DE RESPALDO
  function cargarFraseLocal() {
    const aleatoria = frasesLocales[Math.floor(Math.random() * frasesLocales.length)];
    mostrarFrase(aleatoria.texto, aleatoria.autor);
  }

  // GUARDAR EN HISTORIAL
  function guardarEnHistorial() {
    const frase = fraseElemento.textContent;
    const autor = autorElemento.textContent;
    const li = document.createElement("li");
    const fecha = new Date().toLocaleString();

    li.innerHTML = `<strong>${frase}</strong> <br><em>${autor}</em><br><small>Guardada: ${fecha}</small>`;
    listaCitas.appendChild(li);
    historialCont.style.display = "block";
  }

  // EVENTOS
  btnCargar.addEventListener("click", cargarFraseDesdeAPI);
  btnGuardar.addEventListener("click", guardarEnHistorial);

  // CARGAR UNA FRASE AL INICIO
  cargarFraseDesdeAPI();

  // FORMULARIO
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();

    if (!nombre || !correo) {
      mensaje.textContent = "Por favor completa todos los campos.";
      mensaje.style.color = "red";
      return;
    }

    mensaje.textContent = `Gracias, ${nombre}. Tu comentario ha sido enviado correctamente.`;
    mensaje.style.color = "green";
    form.reset();
  });

});
