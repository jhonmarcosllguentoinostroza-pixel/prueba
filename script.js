// Navegación entre las 3 vistas de segmentos
function switchView(viewId, btnElement) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(viewId).classList.add('active');
  btnElement.classList.add('active');
}

/* =========================================================
   LÓGICA VISTA 1: ESTUDIANTES Y TRABAJADORES
   ========================================================= */
const citasMock = [
  { id: 1, especialidad: 'Medicina General', medico: 'Dra. Valeria Gómez', dia: 'Lunes a Viernes', hora: 'Tarde-Noche', detalle: 'Hoy, 19:00 hrs - Sede Central' },
  { id: 2, especialidad: 'Oftalmología', medico: 'Dr. Luis Paredes', dia: 'Lunes a Viernes', hora: 'Tarde-Noche', detalle: 'Mañana, 20:15 hrs - Sede Norte' },
  { id: 3, especialidad: 'Chequeo Preventivo', medico: 'Dr. Jorge Silva', dia: 'Sábado', hora: 'Mañana', detalle: 'Sábado, 09:30 hrs - Sede Central' }
];

function buscarPaciente() {
  const valor = document.getElementById('search-input').value.trim();
  const box = document.getElementById('patient-result');
  if (!valor) return;

  const nombreMostrar = valor === '72458910' ? 'Carlos Alberto Mendoza Ruiz (DNI: 72458910)' : `${valor} (Paciente verificado)`;
  box.innerHTML = `
    <div class="status-banner success">✔ Datos cargados sin formularios repetitivos</div>
    <p><strong>Paciente:</strong> ${nombreMostrar}</p>
    <p><strong>Antecedentes clínicos:</strong> Sin alergias registradas | Seguro activo | Grupo: O+</p>
  `;
}

function filtrarCitas() {
  const dia = document.getElementById('filtro-dia').value;
  const hora = document.getElementById('filtro-hora').value;
  const contenedor = document.getElementById('citas-disponibles');

  const filtradas = citasMock.filter(c => (dia === 'Todos' || c.dia === dia) && c.hora === hora);
  contenedor.innerHTML = '';

  if (filtradas.length === 0) {
    contenedor.innerHTML = '<p class="helper-text">No hay citas en esa franja. Prueba cambiar el día a "Todos los días".</p>';
    return;
  }

  filtradas.forEach(cita => {
    contenedor.innerHTML += `
      <div class="slot-item">
        <div>
          <strong>${cita.especialidad}</strong> (${cita.medico})<br>
          <small>${cita.detalle}</small>
        </div>
        <button class="btn-accent" onclick="reservarCitaV1('${cita.especialidad}', '${cita.detalle}')">Reservar</button>
      </div>
    `;
  });
}

function reservarCitaV1(esp, det) {
  const fb = document.getElementById('reserva-feedback');
  fb.textContent = `✔ Cita confirmada: ${esp} (${det}). Recordatorio enviado a tu correo.`;
  fb.classList.remove('hidden');
}

function toggleChatbot() {
  document.getElementById('chatbot-window').classList.toggle('hidden');
}

function simularChat(textoUsuario) {
  const chatBox = document.getElementById('chat-messages');
  let sugerencia = 'Medicina General y Chequeo Preventivo Básico';
  if (textoUsuario.toLowerCase().includes('cabeza') || textoUsuario.toLowerCase().includes('visual')) {
    sugerencia = 'Oftalmología y Medicina General';
  }

  chatBox.innerHTML += `
    <div class="bot-msg" style="background:#E0E7FF; border-left-color:#1E3A8A;"><strong>Tú:</strong> ${textoUsuario}</div>
    <div class="bot-msg">
      <strong>Sugerencia IA:</strong> Basado en lo que indicas, te recomiendo <strong>${sugerencia}</strong>.<br><br>
      <em>Control del usuario: No he agendado nada aún. ¿Deseas aplicar este filtro?</em><br>
      <button class="btn-accent small-btn" style="margin-top:6px;" onclick="confirmarSugerenciaIA('${sugerencia}')">✔ Confirmar sugerencia</button>
    </div>
  `;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function enviarChatManual() {
  const input = document.getElementById('chat-input');
  if (input.value.trim()) {
    simularChat(input.value.trim());
    input.value = '';
  }
}

function confirmarSugerenciaIA(sugerencia) {
  const chatBox = document.getElementById('chat-messages');
  chatBox.innerHTML += `<div class="status-banner success">✔ Filtro actualizado para: ${sugerencia}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}

/* =========================================================
   LÓGICA VISTA 2: ADULTOS MAYORES / CRÓNICOS
   ========================================================= */
let fontSizeScale = 1.15;

function cambiarTamanoTexto(delta) {
  fontSizeScale = Math.min(1.5, Math.max(1.0, fontSizeScale + delta * 0.15));
  document.querySelectorAll('.large-desc').forEach(el => {
    el.style.fontSize = fontSizeScale + 'rem';
  });
}

function reproducirAudio(mensaje) {
  const banner = document.getElementById('audio-status');
  banner.textContent = `🔊 Reproduciendo guía de audio: "${mensaje}"`;
  banner.classList.remove('hidden');

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(mensaje);
    speech.lang = 'es-ES';
    window.speechSynthesis.speak(speech);
  }
}

function seleccionarEspecialidad(nombre) {
  const panel = document.getElementById('especialidad-confirmacion');
  document.getElementById('texto-especialidad-elegida').textContent = `Has seleccionado: ${nombre}. Verifica que sea correcta antes de confirmar.`;
  panel.classList.remove('hidden');
}

function confirmarCitaAdulto() {
  const panel = document.getElementById('especialidad-confirmacion');
  panel.innerHTML = `<div class="card-body"><div class="status-banner success">✔ ¡RESERVA CONFIRMADA CON ÉXITO! Tu cita ha quedado registrada sin necesidad de repetir el proceso.</div></div>`;
}

let micSilenciado = false;

function toggleVoiceAssistant() {
  document.getElementById('voice-window').classList.toggle('hidden');
}

function consultarVoz(pregunta) {
  const transcript = document.getElementById('voice-transcript');
  if (pregunta.includes('Cardiología')) {
    transcript.innerHTML = `"Entendido. He preseleccionado Cardiología. <strong>Por tu seguridad, di 'Confirmar' o pulsa el botón verde para registrar la cita.</strong>"<br><button class="btn-accent small-btn" style="margin-top:6px;" onclick="seleccionarEspecialidad('Cardiología')">Confirmar selección</button>`;
  } else {
    transcript.textContent = `"En esta pantalla ves 3 tarjetas grandes. Pulsa el botón verde 'Escuchar' si deseas oír qué hace cada médico, o elige 'Seleccionar Especialidad'."`;
  }
}

function toggleMuteVoz() {
  micSilenciado = !micSilenciado;
  const btn = document.getElementById('mute-btn');
  const state = document.getElementById('voice-state');
  if (micSilenciado) {
    btn.textContent = '🎙️ Activar Micrófono';
    state.textContent = '⏸ Micrófono silenciado por el usuario';
    state.style.color = '#DC2626';
  } else {
    btn.textContent = '🔇 Silenciar Micrófono';
    state.textContent = '● Micrófono escuchando...';
    state.style.color = '#10B981';
  }
}

function detenerConversacionVoz() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  document.getElementById('voice-window').classList.add('hidden');
}

/* =========================================================
   LÓGICA VISTA 3: PADRES, MADRES O CABEZAS DE FAMILIA
   ========================================================= */
let familiares = [
  { id: 0, nombre: 'Mateo (Hijo - 6 años)', clinica: 'Alergia leve al polvo | Peso: 21 kg', reserva: 'Pediatría - Mañana 10:00 AM (Sede Miraflores)' },
  { id: 1, nombre: 'Sofía (Hija - 2 años)', clinica: 'Esquema de vacunación al día', reserva: 'Control Niño Sano - Viernes 09:00 AM' },
  { id: 2, nombre: 'Elena (Titular)', clinica: 'Sin antecedentes crónicos', reserva: 'Laboratorio Clínico - Sábado 08:00 AM (Ir en ayunas)' }
];
let familiarActivo = 0;

function renderFamiliares() {
  const tabs = document.getElementById('family-tabs');
  tabs.innerHTML = '';
  familiares.forEach((fam, idx) => {
    tabs.innerHTML += `<button class="fam-pill ${idx === familiarActivo ? 'active' : ''}" onclick="seleccionarFamiliar(${idx})">${fam.nombre}</button>`;
  });

  const actual = familiares[familiarActivo];
  document.getElementById('family-detail-card').innerHTML = `
    <p><strong>Información clínica:</strong> <input type="text" id="edit-clinica" value="${actual.clinica}" style="margin-top:4px;"></p>
    <p style="margin-top:8px;"><strong>Reserva activa:</strong> ${actual.reserva}</p>
    <button class="btn-secondary-outline small-btn" style="margin-top:8px;" onclick="guardarEdicionFamiliar()">Guardar cambios clínicos</button>
  `;
  document.getElementById('alerta-reserva-titulo').textContent = `Reserva seleccionada: ${actual.reserva}`;
}

function seleccionarFamiliar(idx) {
  familiarActivo = idx;
  renderFamiliares();
}

function guardarEdicionFamiliar() {
  familiares[familiarActivo].clinica = document.getElementById('edit-clinica').value;
  alert('Información clínica actualizada correctamente.');
}

function toggleFormFamiliar() {
  document.getElementById('nuevo-familiar-box').classList.toggle('hidden');
}

function agregarFamiliar() {
  const nom = document.getElementById('fam-nombre').value.trim();
  const par = document.getElementById('fam-parentesco').value.trim();
  const cli = document.getElementById('fam-clinica').value.trim();
  if (!nom) return;

  familiares.push({
    id: familiares.length,
    nombre: `${nom} (${par || 'Familiar'})`,
    clinica: cli || 'Sin observaciones',
    reserva: 'Chequeo General - Próxima semana'
  });
  document.getElementById('nuevo-familiar-box').classList.add('hidden');
  seleccionarFamiliar(familiares.length - 1);
}

function actualizarEstadoAlerta() {
  const activo = document.getElementById('alerta-toggle').checked;
  const label = document.getElementById('alerta-status-text');
  const body = document.getElementById('alerta-config-body');
  if (activo) {
    label.textContent = 'ACTIVADA (ON)';
    label.style.color = '#065F46';
    body.style.opacity = '1';
    body.style.pointerEvents = 'auto';
  } else {
    label.textContent = 'DESACTIVADA (OFF)';
    label.style.color = '#DC2626';
    body.style.opacity = '0.45';
    body.style.pointerEvents = 'none';
  }
}

function toggleTipoAlerta() {
  const tipo = document.querySelector('input[name="tipo-alerta"]:checked').value;
  document.getElementById('opcion-multiple').classList.toggle('hidden', tipo !== 'multiple');
  document.getElementById('opcion-unica').classList.toggle('hidden', tipo !== 'unica');
}

function guardarConfigAlerta() {
  const fb = document.getElementById('alerta-feedback');
  fb.textContent = `✔ Alerta inteligente configurada para ${familiares[familiarActivo].nombre}.`;
  fb.classList.remove('hidden');
}

// Inicialización al cargar
filtrarCitas();
renderFamiliares();