// ============================================================
// APP.JS — Lógica Principal de la App de Novedades
// ============================================================

// ── Estado de la app ──
let currentScreen = 'dashboard';

// ── Inicialización ──
document.addEventListener('DOMContentLoaded', () => {
  renderDashboard();
  setupNavigation();
  setupMobileMenu();
});

// ══════════════════════════════════════
// NAVEGACIÓN
// ══════════════════════════════════════

function setupNavigation() {
  document.querySelectorAll('.nav-btn[data-screen]').forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo(btn.dataset.screen);
    });
  });
}

function navigateTo(screenId) {
  currentScreen = screenId;

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.nav-btn[data-screen="${screenId}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  // Update screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  // Render screen content
  switch (screenId) {
    case 'dashboard': renderDashboard(); break;
    case 'nuevo-turno': renderNuevoTurno(); break;
    case 'cargar-novedad': renderCargarNovedad(); break;
    case 'estado-bombas': renderEstadoBombas(); break;
    case 'cerrar-turno': renderCerrarTurno(); break;
    case 'historial': renderHistorial(); break;
  }

  // Close mobile menu
  document.querySelector('.nav').classList.remove('open');

  // Update pending badge
  updatePendingBadge();
}

function setupMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.querySelector('.nav').classList.toggle('open');
    });
  }
}

function updatePendingBadge() {
  const turno = getTurnoActivo();
  if (!turno) return;
  const pendientes = getNovedadesTurno(turno.id).filter(n => n.requiereSeguimiento && !n.resuelta);
  const badge = document.getElementById('badge-pendientes');
  if (badge) {
    badge.textContent = pendientes.length;
    badge.style.display = pendientes.length > 0 ? 'inline' : 'none';
  }
}

// ══════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════

function renderDashboard() {
  const container = document.getElementById('dashboard-content');
  const turno = getTurnoActivo();

  if (!turno) {
    container.innerHTML = `
      <div class="no-turno-msg">
        <div style="font-size:4rem;margin-bottom:1rem;opacity:0.4;">⛽</div>
        <h2>No hay turno activo</h2>
        <p>Creá un nuevo turno para comenzar a registrar novedades.</p>
        <button class="btn btn-primary btn-lg" onclick="navigateTo('nuevo-turno')">
          📋 Crear Nuevo Turno
        </button>
      </div>
    `;
    return;
  }

  const novedades = getNovedadesTurno(turno.id);
  const pendientes = novedades.filter(n => n.requiereSeguimiento && !n.resuelta);
  const arrastradas = novedades.filter(n => n.arrastrada);
  const urgentes = novedades.filter(n => n.prioridad === 'urgente');
  const bombasConEstado = Object.keys(turno.estadoBombas || {}).length;
  const totalBombas = getBombas().length;

  container.innerHTML = `
    <!-- Banner del turno -->
    <div class="turno-banner">
      <div class="turno-info">
        <div class="turno-indicator"></div>
        <div class="turno-meta">
          <strong>Turno ${turno.tipo} — ${formatFecha(turno.fecha)}</strong>
          <span>Operador: ${turno.operadorSaliente} · Inicio: ${turno.horaInicio} hs</span>
        </div>
      </div>
      <div class="btn-group">
        <button class="btn btn-primary btn-sm" onclick="navigateTo('cargar-novedad')">📝 Novedad</button>
        <button class="btn btn-outline btn-sm" onclick="navigateTo('estado-bombas')">🔧 Bombas</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="stats-row">
      <div class="stat-card blue">
        <div class="stat-number">${novedades.length}</div>
        <div class="stat-label">Novedades</div>
      </div>
      <div class="stat-card orange">
        <div class="stat-number">${pendientes.length}</div>
        <div class="stat-label">Pendientes</div>
      </div>
      <div class="stat-card red">
        <div class="stat-number">${urgentes.length}</div>
        <div class="stat-label">Urgentes</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-number">${bombasConEstado}/${totalBombas}</div>
        <div class="stat-label">Bombas c/estado</div>
      </div>
    </div>

    ${arrastradas.length > 0 ? `
    <!-- Arrastradas -->
    <div class="card" style="border-left:4px solid var(--accent-orange)">
      <div class="card-header">
        <div class="card-title"><span class="icon">⚠️</span> Pendientes del turno anterior</div>
      </div>
      <div id="lista-arrastradas">${renderNovedadesList(arrastradas)}</div>
    </div>
    ` : ''}

    <!-- Últimas novedades -->
    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="icon">📝</span> Novedades de este turno</div>
      </div>
      <div id="lista-novedades-dash">
        ${novedades.length > 0
          ? renderNovedadesList(novedades.slice().reverse().slice(0, 10))
          : '<div class="empty-state"><div class="empty-icon">📋</div><p>No hay novedades registradas aún</p></div>'
        }
      </div>
    </div>

    <!-- Exportar/Importar -->
    <div class="data-bar">
      <button class="btn btn-outline btn-sm" onclick="exportarDatos()">💾 Exportar Respaldo</button>
      <label class="btn btn-outline btn-sm" style="cursor:pointer">
        📂 Importar Respaldo
        <input type="file" accept=".json" style="display:none" onchange="handleImport(event)">
      </label>
    </div>
  `;
}

// ══════════════════════════════════════
// NUEVO TURNO
// ══════════════════════════════════════

function renderNuevoTurno() {
  const container = document.getElementById('nuevo-turno-content');
  const turnoActivo = getTurnoActivo();

  if (turnoActivo) {
    container.innerHTML = `
      <div class="card">
        <div class="card-title"><span class="icon">⚠️</span> Ya hay un turno activo</div>
        <p class="mt-1 text-muted">Turno ${turnoActivo.tipo} del ${formatFecha(turnoActivo.fecha)}. Debés cerrarlo antes de crear uno nuevo.</p>
        <div class="mt-2">
          <button class="btn btn-warning" onclick="navigateTo('cerrar-turno')">✅ Ir a Cerrar Turno</button>
        </div>
      </div>
    `;
    return;
  }

  const hoy = new Date().toISOString().slice(0, 10);
  const hora = new Date().getHours();
  const turnoSugerido = hora >= 8 && hora < 20 ? 'Diurno' : 'Nocturno';

  container.innerHTML = `
    <h2 class="section-title">📋 Crear Nuevo Turno</h2>
    <p class="section-subtitle">Completá los datos para iniciar un nuevo turno de supervisión.</p>

    <div class="card">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Fecha</label>
          <input type="date" id="turno-fecha" class="form-input" value="${hoy}">
        </div>
        <div class="form-group">
          <label class="form-label">Tipo de Turno</label>
          <select id="turno-tipo" class="form-select">
            <option value="Diurno" ${turnoSugerido === 'Diurno' ? 'selected' : ''}>☀️ Diurno (08:00–20:00)</option>
            <option value="Nocturno" ${turnoSugerido === 'Nocturno' ? 'selected' : ''}>🌙 Nocturno (20:00–08:00)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Operador Saliente (tu nombre)</label>
        <input type="text" id="turno-operador" class="form-input" placeholder="Ej: Juan Pérez" value="${cargar(STORAGE_KEYS.CONFIG, {}).ultimoOperador || ''}">
      </div>

      <button class="btn btn-primary btn-lg btn-block mt-2" onclick="handleCrearTurno()">
        🚀 Iniciar Turno
      </button>
    </div>
  `;
}

function handleCrearTurno() {
  const fecha = document.getElementById('turno-fecha').value;
  const tipo = document.getElementById('turno-tipo').value;
  const operador = document.getElementById('turno-operador').value.trim();

  if (!fecha) return showToast('Seleccioná una fecha', 'error');
  if (!operador) return showToast('Ingresá tu nombre', 'error');

  // Guardar último operador
  guardar(STORAGE_KEYS.CONFIG, { ultimoOperador: operador });

  // Buscar último turno cerrado para arrastrar pendientes
  const turnos = getTurnos();
  const ultimoCerrado = turnos.filter(t => t.estado === 'Cerrado').sort((a, b) => new Date(b.creadoEn) - new Date(a.creadoEn))[0];

  const turno = crearTurno({ fecha, tipo, operadorSaliente: operador });

  // Arrastrar pendientes del turno anterior
  if (ultimoCerrado) {
    const arrastrados = arrastrarPendientes(ultimoCerrado.id, turno.id);
    if (arrastrados > 0) {
      showToast(`✅ Turno creado. Se arrastraron ${arrastrados} pendientes`, 'warning');
    } else {
      showToast('✅ Turno creado exitosamente', 'success');
    }
  } else {
    showToast('✅ Turno creado exitosamente', 'success');
  }

  navigateTo('dashboard');
}

// ══════════════════════════════════════
// CARGAR NOVEDAD
// ══════════════════════════════════════

function renderCargarNovedad() {
  const container = document.getElementById('cargar-novedad-content');
  const turno = getTurnoActivo();

  if (!turno) {
    container.innerHTML = `
      <div class="no-turno-msg">
        <h2>No hay turno activo</h2>
        <p>Creá un turno primero para cargar novedades.</p>
        <button class="btn btn-primary" onclick="navigateTo('nuevo-turno')">📋 Crear Turno</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <h2 class="section-title">📝 Cargar Novedad</h2>
    <p class="section-subtitle">Turno ${turno.tipo} — ${formatFecha(turno.fecha)}</p>

    <div class="card">
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Equipo *</label>
          <div class="search-wrapper">
            <input type="text" id="equipo-search" class="search-input" placeholder="Buscar por TAG..." oninput="filterEquipos(this.value)">
          </div>
          <select id="novedad-equipo" class="form-select" size="5" style="height:140px;overflow-y:auto;">
            ${EQUIPOS.map(e => `<option value="${e.tag}">${e.tag} — ${e.descripcion}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Estado del equipo *</label>
          <select id="novedad-estado" class="form-select">
            <option value="">Seleccionar estado...</option>
            ${ESTADOS_EQUIPO.map(e => `<option value="${e.id}">${e.icono} ${e.nombre}</option>`).join('')}
          </select>

          <label class="form-label mt-2">Categoría *</label>
          <select id="novedad-categoria" class="form-select">
            <option value="">Seleccionar categoría...</option>
            ${CATEGORIAS.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>

          <label class="form-label mt-2">Prioridad *</label>
          <select id="novedad-prioridad" class="form-select">
            <option value="">Seleccionar prioridad...</option>
            ${PRIORIDADES.map(p => `<option value="${p.id}">${p.nombre}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Descripción *</label>
        <textarea id="novedad-desc" class="form-textarea" placeholder="Describí la novedad con detalle..."></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Nº Aviso SAP (opcional)</label>
          <input type="text" id="novedad-sap" class="form-input" placeholder="Ej: 12345678">
        </div>
        <div class="form-group" style="display:flex;align-items:flex-end;">
          <div class="form-check">
            <input type="checkbox" id="novedad-seguimiento">
            <label for="novedad-seguimiento">⚠️ Requiere seguimiento (arrastrar al próximo turno)</label>
          </div>
        </div>
      </div>

      <button class="btn btn-primary btn-lg btn-block mt-2" onclick="handleCrearNovedad()">
        💾 Guardar Novedad
      </button>
    </div>

    <!-- Novedades del turno actual -->
    <div class="card mt-2">
      <div class="card-header">
        <div class="card-title"><span class="icon">📋</span> Novedades de este turno (${getNovedadesTurno(turno.id).length})</div>
      </div>
      <div id="lista-novedades-form">
        ${renderNovedadesList(getNovedadesTurno(turno.id).slice().reverse())}
      </div>
    </div>
  `;
}

function filterEquipos(query) {
  const select = document.getElementById('novedad-equipo');
  const q = query.toLowerCase();
  select.innerHTML = EQUIPOS
    .filter(e => e.tag.toLowerCase().includes(q) || e.descripcion.toLowerCase().includes(q) || e.sistema.toLowerCase().includes(q))
    .map(e => `<option value="${e.tag}">${e.tag} — ${e.descripcion}</option>`)
    .join('');
}

function handleCrearNovedad() {
  const turno = getTurnoActivo();
  if (!turno) return showToast('No hay turno activo', 'error');

  const equipo = document.getElementById('novedad-equipo').value;
  const estado = document.getElementById('novedad-estado').value;
  const categoria = document.getElementById('novedad-categoria').value;
  const prioridad = document.getElementById('novedad-prioridad').value;
  const descripcion = document.getElementById('novedad-desc').value.trim();
  const avisoSAP = document.getElementById('novedad-sap').value.trim();
  const seguimiento = document.getElementById('novedad-seguimiento').checked;

  if (!equipo) return showToast('Seleccioná un equipo', 'error');
  if (!estado) return showToast('Seleccioná un estado', 'error');
  if (!categoria) return showToast('Seleccioná una categoría', 'error');
  if (!prioridad) return showToast('Seleccioná una prioridad', 'error');
  if (!descripcion) return showToast('Escribí una descripción', 'error');

  crearNovedad({
    turnoId: turno.id,
    equipoTag: equipo,
    estado,
    categoria,
    prioridad,
    descripcion,
    avisoSAP,
    requiereSeguimiento: seguimiento,
  });

  showToast('✅ Novedad registrada', 'success');

  // Reset form but keep equipo search
  document.getElementById('novedad-estado').value = '';
  document.getElementById('novedad-desc').value = '';
  document.getElementById('novedad-sap').value = '';
  document.getElementById('novedad-seguimiento').checked = false;

  // Refresh list
  renderCargarNovedad();
  updatePendingBadge();
}

// ══════════════════════════════════════
// ESTADO DE BOMBAS
// ══════════════════════════════════════

function renderEstadoBombas() {
  const container = document.getElementById('estado-bombas-content');
  const turno = getTurnoActivo();

  if (!turno) {
    container.innerHTML = `
      <div class="no-turno-msg">
        <h2>No hay turno activo</h2>
        <p>Creá un turno primero.</p>
        <button class="btn btn-primary" onclick="navigateTo('nuevo-turno')">📋 Crear Turno</button>
      </div>
    `;
    return;
  }

  const bombas = getBombas();
  const estadoBombas = turno.estadoBombas || {};

  // Group by grupo
  const grupos = {};
  bombas.forEach(b => {
    if (!grupos[b.grupo]) grupos[b.grupo] = [];
    grupos[b.grupo].push(b);
  });

  let html = `
    <h2 class="section-title">🔧 Estado de Bombas y Equipos Rotativos</h2>
    <p class="section-subtitle">Turno ${turno.tipo} — ${formatFecha(turno.fecha)}. Las bombas P-601 son <strong style="color:var(--accent-orange)">obligatorias</strong> para cerrar turno.</p>
  `;

  html += '<div class="bombas-grid">';

  Object.keys(grupos).forEach(grupo => {
    html += `<div class="bombas-section-title">${grupo}</div>`;
    grupos[grupo].forEach(bomba => {
      const esObligatoria = BOMBAS_OBLIGATORIAS.includes(bomba.tag);
      const estadoActual = estadoBombas[bomba.tag] || '';
      const estadoObj = getEstado(estadoActual);
      const dotColor = estadoObj ? estadoObj.color : 'var(--text-muted)';
      const sinEstado = esObligatoria && !estadoActual;

      html += `
        <div class="bomba-card ${esObligatoria ? 'obligatoria' : ''} ${sinEstado ? 'sin-estado' : ''}">
          <div class="bomba-status-dot" style="background:${dotColor}"></div>
          <div class="bomba-info">
            <div class="bomba-tag">${bomba.tag} ${esObligatoria ? '⚠️' : ''}</div>
            <div class="bomba-desc">${bomba.descripcion}</div>
          </div>
          <select class="bomba-select" onchange="handleBombaEstado('${bomba.tag}', this.value)" data-tag="${bomba.tag}">
            <option value="">Sin estado</option>
            ${ESTADOS_EQUIPO.map(e => `<option value="${e.id}" ${estadoActual === e.id ? 'selected' : ''}>${e.icono} ${e.nombre}</option>`).join('')}
          </select>
        </div>
      `;
    });
  });

  html += '</div>';

  // Summary
  const completadas = Object.keys(estadoBombas).length;
  html += `
    <div class="card mt-2">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <span class="text-muted">${completadas} de ${bombas.length} equipos con estado asignado</span>
        <button class="btn btn-success" onclick="navigateTo('cerrar-turno')">✅ Ir a Cerrar Turno</button>
      </div>
    </div>
  `;

  container.innerHTML = html;
}

function handleBombaEstado(tag, estadoId) {
  const turno = getTurnoActivo();
  if (!turno) return;

  if (!turno.estadoBombas) turno.estadoBombas = {};

  if (estadoId) {
    turno.estadoBombas[tag] = estadoId;
  } else {
    delete turno.estadoBombas[tag];
  }

  actualizarTurno(turno.id, { estadoBombas: turno.estadoBombas });

  // Update only the dot color without re-rendering
  const card = document.querySelector(`.bomba-select[data-tag="${tag}"]`)?.closest('.bomba-card');
  if (card) {
    const dot = card.querySelector('.bomba-status-dot');
    const estado = getEstado(estadoId);
    dot.style.background = estado ? estado.color : 'var(--text-muted)';

    // Update obligatory visual
    if (BOMBAS_OBLIGATORIAS.includes(tag)) {
      card.classList.toggle('sin-estado', !estadoId);
    }
  }
}

// ══════════════════════════════════════
// CERRAR TURNO
// ══════════════════════════════════════

function renderCerrarTurno() {
  const container = document.getElementById('cerrar-turno-content');
  const turno = getTurnoActivo();

  if (!turno) {
    container.innerHTML = `
      <div class="no-turno-msg">
        <h2>No hay turno activo para cerrar</h2>
        <button class="btn btn-primary" onclick="navigateTo('nuevo-turno')">📋 Crear Turno</button>
      </div>
    `;
    return;
  }

  const novedades = getNovedadesTurno(turno.id);
  const pendientes = novedades.filter(n => n.requiereSeguimiento && !n.resuelta);
  const bombasFaltantes = BOMBAS_OBLIGATORIAS.filter(tag => !(turno.estadoBombas || {})[tag]);

  let html = `
    <h2 class="section-title">✅ Cerrar Turno</h2>
    <p class="section-subtitle">Turno ${turno.tipo} — ${formatFecha(turno.fecha)}</p>

    <div class="card">
      <div class="card-title mb-1">📊 Resumen del Turno</div>
      <div class="stats-row">
        <div class="stat-card blue">
          <div class="stat-number">${novedades.length}</div>
          <div class="stat-label">Novedades</div>
        </div>
        <div class="stat-card orange">
          <div class="stat-number">${pendientes.length}</div>
          <div class="stat-label">Se arrastrarán</div>
        </div>
      </div>
  `;

  // Validaciones
  html += '<div style="margin:1rem 0">';

  if (bombasFaltantes.length === 0) {
    html += '<p class="text-green">✅ Estado de bombas P-601 completo</p>';
  } else {
    html += `<p class="text-red">❌ Falta estado de: <strong>${bombasFaltantes.join(', ')}</strong></p>
    <button class="btn btn-outline btn-sm mt-1" onclick="navigateTo('estado-bombas')">🔧 Ir a Estado de Bombas</button>`;
  }

  html += '</div>';

  html += `
      <div class="form-group">
        <label class="form-label">Operador Entrante *</label>
        <input type="text" id="operador-entrante" class="form-input" placeholder="Nombre del operador que recibe el turno">
      </div>

      <div class="form-group">
        <label class="form-label">Observaciones de cierre (opcional)</label>
        <textarea id="obs-cierre" class="form-textarea" placeholder="Notas adicionales para la entrega de turno...">${turno.observaciones || ''}</textarea>
      </div>

      <button class="btn btn-success btn-lg btn-block" onclick="handleCerrarTurno()" ${bombasFaltantes.length > 0 ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''}>
        🔒 Cerrar Turno y Confirmar Entrega
      </button>
    </div>
  `;

  // Novedades pendientes que se arrastrarán
  if (pendientes.length > 0) {
    html += `
      <div class="card" style="border-left:4px solid var(--accent-orange)">
        <div class="card-title"><span class="icon">⚠️</span> Estas novedades se arrastrarán al próximo turno:</div>
        ${renderNovedadesList(pendientes)}
      </div>
    `;
  }

  container.innerHTML = html;
}

function handleCerrarTurno() {
  const turno = getTurnoActivo();
  if (!turno) return;

  const operadorEntrante = document.getElementById('operador-entrante').value.trim();
  const observaciones = document.getElementById('obs-cierre').value.trim();

  if (observaciones) {
    actualizarTurno(turno.id, { observaciones });
  }

  const resultado = cerrarTurno(turno.id, operadorEntrante);

  if (!resultado.ok) {
    showToast(resultado.error, 'error');
    return;
  }

  showToast('✅ Turno cerrado exitosamente', 'success');
  navigateTo('dashboard');
}

// ══════════════════════════════════════
// HISTORIAL
// ══════════════════════════════════════

function renderHistorial() {
  const container = document.getElementById('historial-content');
  const novedades = getNovedades();
  const turnos = getTurnos();

  container.innerHTML = `
    <h2 class="section-title">📊 Historial de Novedades</h2>

    <div class="filter-bar">
      <div class="form-group">
        <label class="form-label">Equipo</label>
        <select id="filtro-equipo" class="form-select" onchange="applyHistorialFilters()">
          <option value="">Todos los equipos</option>
          ${EQUIPOS.map(e => `<option value="${e.tag}">${e.tag}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Prioridad</label>
        <select id="filtro-prioridad" class="form-select" onchange="applyHistorialFilters()">
          <option value="">Todas</option>
          ${PRIORIDADES.map(p => `<option value="${p.id}">${p.nombre}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Categoría</label>
        <select id="filtro-categoria" class="form-select" onchange="applyHistorialFilters()">
          <option value="">Todas</option>
          ${CATEGORIAS.map(c => `<option value="${c}">${c}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Turno</label>
        <select id="filtro-turno" class="form-select" onchange="applyHistorialFilters()">
          <option value="">Todos los turnos</option>
          ${turnos.slice().reverse().map(t => `<option value="${t.id}">${formatFecha(t.fecha)} ${t.tipo} (${t.estado})</option>`).join('')}
        </select>
      </div>
    </div>

    <div id="historial-list">
      ${novedades.length > 0
        ? renderNovedadesList(novedades.slice().reverse())
        : '<div class="empty-state"><div class="empty-icon">📊</div><p>No hay novedades registradas todavía</p></div>'
      }
    </div>
  `;
}

function applyHistorialFilters() {
  const equipo = document.getElementById('filtro-equipo').value;
  const prioridad = document.getElementById('filtro-prioridad').value;
  const categoria = document.getElementById('filtro-categoria').value;
  const turnoId = document.getElementById('filtro-turno').value;

  let novedades = getNovedades();

  if (equipo) novedades = novedades.filter(n => n.equipoTag === equipo);
  if (prioridad) novedades = novedades.filter(n => n.prioridad === prioridad);
  if (categoria) novedades = novedades.filter(n => n.categoria === categoria);
  if (turnoId) novedades = novedades.filter(n => n.turnoId === turnoId);

  const list = document.getElementById('historial-list');
  list.innerHTML = novedades.length > 0
    ? renderNovedadesList(novedades.slice().reverse())
    : '<div class="empty-state"><div class="empty-icon">🔍</div><p>No se encontraron novedades con esos filtros</p></div>';
}

// ══════════════════════════════════════
// RENDERIZADO DE NOVEDADES (compartido)
// ══════════════════════════════════════

function renderNovedadesList(novedades) {
  return novedades.map(n => {
    const estadoObj = getEstado(n.estado);
    const prioridadObj = getPrioridad(n.prioridad);
    const badges = [];

    if (n.arrastrada) badges.push('<span class="badge-pill badge-arrastrada">⚠️ Arrastrada</span>');
    if (prioridadObj) badges.push(`<span class="badge-pill badge-${n.prioridad}">${prioridadObj.nombre}</span>`);
    if (estadoObj) badges.push(`<span class="badge-pill badge-estado">${estadoObj.icono} ${estadoObj.nombre}</span>`);
    if (n.categoria) badges.push(`<span class="badge-pill badge-categoria">${n.categoria}</span>`);
    if (n.requiereSeguimiento && !n.resuelta) badges.push('<span class="badge-pill badge-seguimiento">📌 Seguimiento</span>');

    const fecha = new Date(n.timestamp);
    const fechaStr = `${fecha.toLocaleDateString('es-AR')} ${fecha.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}`;

    return `
      <div class="novedad-item ${n.prioridad} ${n.arrastrada ? 'arrastrada' : ''}">
        <div class="novedad-header">
          <span class="novedad-tag">${n.equipoTag}</span>
          <div class="novedad-badges">${badges.join('')}</div>
        </div>
        <div class="novedad-desc">${escapeHtml(n.descripcion)}</div>
        <div class="novedad-footer">
          <span class="novedad-time">${fechaStr}${n.avisoSAP ? ' · SAP: ' + n.avisoSAP : ''}</span>
          <div class="btn-group">
            ${n.requiereSeguimiento && !n.resuelta
              ? `<button class="btn btn-success btn-sm" onclick="resolverNovedad(${n.id})">✅ Resolver</button>`
              : ''
            }
            <button class="btn btn-outline btn-sm" onclick="eliminarNovedadConfirm(${n.id})">🗑️</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function resolverNovedad(id) {
  actualizarNovedad(id, { resuelta: true, requiereSeguimiento: false });
  showToast('✅ Novedad marcada como resuelta', 'success');
  navigateTo(currentScreen);
}

function eliminarNovedadConfirm(id) {
  if (confirm('¿Estás seguro de eliminar esta novedad?')) {
    eliminarNovedad(id);
    showToast('Novedad eliminada', 'info');
    navigateTo(currentScreen);
  }
}

// ══════════════════════════════════════
// IMPORTAR
// ══════════════════════════════════════

async function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  try {
    await importarDatos(file);
    showToast('✅ Datos importados exitosamente', 'success');
    navigateTo('dashboard');
  } catch (err) {
    showToast('Error: ' + err, 'error');
  }
}

// ══════════════════════════════════════
// UTILS
// ══════════════════════════════════════

function formatFecha(fechaStr) {
  if (!fechaStr) return '';
  const [y, m, d] = fechaStr.split('-');
  return `${d}/${m}/${y}`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ── Toast system ──
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
