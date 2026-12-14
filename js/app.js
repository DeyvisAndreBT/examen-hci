document.addEventListener("DOMContentLoaded", () => {
  // Referencias de navegación
  const navButtons = document.querySelectorAll(".nav-btn");
  const views = document.querySelectorAll(".view");

  // Referencias Vista 1 (Inicio e IA)
  const btnRepetirCita = document.getElementById("btn-repetir-cita");
  const sintomasInput = document.getElementById("sintomas-input");
  const btnAnalizarSintomas = document.getElementById("btn-analizar-sintomas");
  const btnIrManual = document.getElementById("btn-ir-manual");
  const aiResultado = document.getElementById("ai-resultado");
  const aiEspecialidad = document.getElementById("ai-especialidad");
  const aiExplicacion = document.getElementById("ai-explicacion");
  const btnAceptarIa = document.getElementById("btn-aceptar-ia");
  const btnDescartarIa = document.getElementById("btn-descartar-ia");

  // Referencias Vista 2 (Formulario)
  const citaForm = document.getElementById("cita-form");
  const nombreInput = document.getElementById("nombre");
  const correoInput = document.getElementById("correo");
  const fechaInput = document.getElementById("fecha");
  const horarioSelect = document.getElementById("horario");
  const btnVolverInicio = document.getElementById("btn-volver-inicio");

  // Referencias Vista 3 (Resumen)
  const resNombre = document.getElementById("res-nombre");
  const resCorreo = document.getElementById("res-correo");
  const resEspecialidad = document.getElementById("res-especialidad");
  const resFechaHora = document.getElementById("res-fecha-hora");
  const btnEditarCita = document.getElementById("btn-editar-cita");
  const btnConfirmarCita = document.getElementById("btn-confirmar-cita");
  const estadoConfirmacion = document.getElementById("estado-confirmacion");

  let especialidadSugerida = "Medicina General";

  // Configurar fecha mínima como hoy (Prevención de errores - Nielsen H5)
  const hoy = new Date().toISOString().split("T")[0];
  fechaInput.setAttribute("min", hoy);
  fechaInput.value = hoy;

  // Función para cambiar entre las 3 vistas
  function mostrarVista(idVista) {
    views.forEach((vista) => vista.classList.add("hidden"));
    navButtons.forEach((btn) => btn.classList.remove("active"));

    document.getElementById(idVista).classList.remove("hidden");
    const activeBtn = document.querySelector(`.nav-btn[data-target="${idVista}"]`);
    if (activeBtn) activeBtn.classList.add("active");
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      mostrarVista(btn.dataset.target);
    });
  });

  // 1. Acceso rápido: Repetir última cita de Fisioterapia
  btnRepetirCita.addEventListener("click", () => {
    seleccionarRadioEspecialidad("Fisioterapia");
    nombreInput.value = "Valeria Torres";
    correoInput.value = "valeria.torres@ejemplo.com";
    horarioSelect.value = "10:00 AM";
    actualizarResumen();
    estadoConfirmacion.classList.add("hidden");
    mostrarVista("vista-resumen");
  });

  // 2. Asistente Orientativo con IA (Explicabilidad y control)
  btnAnalizarSintomas.addEventListener("click", () => {
    const texto = sintomasInput.value.trim().toLowerCase();

    if (!texto) {
      aiEspecialidad.textContent = "Escribe tus síntomas primero";
      aiExplicacion.textContent = "Por favor, ingresa una breve descripción arriba para orientarte, o elige una especialidad manualmente.";
      btnAceptarIa.classList.add("hidden");
      aiResultado.classList.remove("hidden");
      return;
    }

    btnAceptarIa.classList.remove("hidden");

    if (texto.includes("espalda") || texto.includes("muscul") || texto.includes("rodilla")) {
      especialidadSugerida = "Fisioterapia";
      aiExplicacion.textContent = "Sugerido porque mencionaste molestias musculares o articulares que suelen requerir rehabilitación física.";
    } else if (texto.includes("muela") || texto.includes("diente") || texto.includes("encia")) {
      especialidadSugerida = "Odontología";
      aiExplicacion.textContent = "Sugerido porque tus síntomas están relacionados con la salud bucal o dental.";
    } else if (texto.includes("hueso") || texto.includes("golpe") || texto.includes("fractura")) {
      especialidadSugerida = "Traumatología";
      aiExplicacion.textContent = "Sugerido porque indicaste un golpe o lesión ósea que requiere evaluación traumatológica.";
    } else {
      especialidadSugerida = "Medicina General";
      aiExplicacion.textContent = "Sugerido como primera evaluación integral para síntomas generales antes de derivar a un especialista.";
    }

    aiEspecialidad.textContent = `Especialidad recomendada: ${especialidadSugerida}`;
    aiResultado.classList.remove("hidden");
  });

  btnAceptarIa.addEventListener("click", () => {
    seleccionarRadioEspecialidad(especialidadSugerida);
    mostrarVista("vista-formulario");
  });

  btnDescartarIa.addEventListener("click", () => {
    aiResultado.classList.add("hidden");
    sintomasInput.value = "";
    sintomasInput.focus();
  });

  btnIrManual.addEventListener("click", () => {
    mostrarVista("vista-formulario");
  });

  btnVolverInicio.addEventListener("click", () => {
    mostrarVista("vista-inicio");
  });

  // 3. Validación accesible del formulario (Sin depender solo del color)
  citaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let esValido = true;

    // Validar nombre
    const errorNombre = document.getElementById("error-nombre");
    if (nombreInput.value.trim().length < 3) {
      nombreInput.setAttribute("aria-invalid", "true");
      errorNombre.textContent = "⚠️ Error: Ingresa tu nombre completo (mínimo 3 letras).";
      esValido = false;
    } else {
      nombreInput.setAttribute("aria-invalid", "false");
      errorNombre.textContent = "";
    }

    // Validar correo
    const errorCorreo = document.getElementById("error-correo");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correoInput.value.trim())) {
      correoInput.setAttribute("aria-invalid", "true");
      errorCorreo.textContent = "⚠️ Error: Ingresa un correo válido con '@' y dominio (ej. ana@ejemplo.com).";
      esValido = false;
    } else {
      correoInput.setAttribute("aria-invalid", "false");
      errorCorreo.textContent = "";
    }

    // Validar fecha
    const errorFecha = document.getElementById("error-fecha");
    if (!fechaInput.value) {
      fechaInput.setAttribute("aria-invalid", "true");
      errorFecha.textContent = "⚠️ Error: Selecciona una fecha válida en el calendario.";
      esValido = false;
    } else {
      fechaInput.setAttribute("aria-invalid", "false");
      errorFecha.textContent = "";
    }

    if (esValido) {
      actualizarResumen();
      estadoConfirmacion.classList.add("hidden");
      mostrarVista("vista-resumen");
    }
  });

  // 4. Resumen editable y confirmación final
  function seleccionarRadioEspecialidad(valor) {
    const radio = document.querySelector(`input[name="especialidad"][value="${valor}"]`);
    if (radio) radio.checked = true;
  }

  function actualizarResumen() {
    const espSeleccionada = document.querySelector('input[name="especialidad"]:checked').value;
    resNombre.textContent = nombreInput.value.trim() || "Paciente invitado";
    resCorreo.textContent = correoInput.value.trim() || "Sin correo";
    resEspecialidad.textContent = espSeleccionada;
    resFechaHora.textContent = `${fechaInput.value} a las ${horarioSelect.value}`;
  }

  btnEditarCita.addEventListener("click", () => {
    mostrarVista("vista-formulario");
  });

  btnConfirmarCita.addEventListener("click", () => {
    estadoConfirmacion.textContent = `✅ ¡Cita confirmada con éxito! Hemos enviado el comprobante para ${resEspecialidad.textContent} (${resFechaHora.textContent}) a ${resCorreo.textContent}.`;
    estadoConfirmacion.classList.remove("hidden");
  });
});