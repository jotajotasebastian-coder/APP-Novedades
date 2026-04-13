// ============================================================
// STORAGE.JS — Funciones de localStorage
// ============================================================

const STORAGE_KEYS = {
  TURNOS: 'ptc_turnos',
  NOVEDADES: 'ptc_novedades',
  CONFIG: 'ptc_config',
};

// ── Funciones genéricas ──

function guardar(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Error guardando en localStorage:', e);
    return false;
  }
}

function cargar(key, defaultValue = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error('Error cargando de localStorage:', e);
    return defaultValue;
  }
}

// ── Turnos ──

function getTurnos() {
  return cargar(STORAGE_KEYS.TURNOS, []);
}

function saveTurnos(turnos) {
  guardar(STORAGE_KEYS.TURNOS, turnos);
}

function getTurnoActivo() {
  const turnos = getTurnos();
  return turnos.find(t => t.estado === 'Abierto') || null;
}

function crearTurno(datos) {
  const turnos = getTurnos();
  const turno = {
    id: datos.fecha + '-' + (datos.tipo === 'Diurno' ? 'DIA' : 'NOC'),
    fecha: datos.fecha,
    tipo: datos.tipo,
    operadorSaliente: datos.operadorSaliente,
    operadorEntrante: '',
    estado: 'Abierto',
    horaInicio: datos.tipo === 'Diurno' ? '08:00' : '20:00',
    horaCierre: null,
    observaciones: '',
    estadoBombas: {},
    creadoEn: new Date().toISOString(),
  };

  // Verificar que no exista ya un turno con el mismo ID
  const existente = turnos.find(t => t.id === turno.id);
  if (existente) {
    // Añadir sufijo para evitar colisión
    turno.id += '-' + Date.now();
  }

  turnos.push(turno);
  saveTurnos(turnos);
  return turno;
}

function actualizarTurno(turnoId, cambios) {
  const turnos = getTurnos();
  const idx = turnos.findIndex(t => t.id === turnoId);
  if (idx === -1) return null;
  Object.assign(turnos[idx], cambios);
  saveTurnos(turnos);
  return turnos[idx];
}

function cerrarTurno(turnoId, operadorEntrante) {
  const turno = getTurnos().find(t => t.id === turnoId);
  if (!turno) return { ok: false, error: 'Turno no encontrado' };

  // Validar estado de bombas obligatorias
  const faltantes = BOMBAS_OBLIGATORIAS.filter(tag => !turno.estadoBombas[tag]);
  if (faltantes.length > 0) {
    return {
      ok: false,
      error: `Falta el estado de: ${faltantes.join(', ')}`,
    };
  }

  // Validar operador entrante
  if (!operadorEntrante || operadorEntrante.trim() === '') {
    return { ok: false, error: 'Debe indicar el operador entrante' };
  }

  // Cerrar turno
  actualizarTurno(turnoId, {
    estado: 'Cerrado',
    operadorEntrante: operadorEntrante.trim(),
    horaCierre: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }),
  });

  return { ok: true };
}

// ── Novedades ──

function getNovedades() {
  return cargar(STORAGE_KEYS.NOVEDADES, []);
}

function saveNovedades(novedades) {
  guardar(STORAGE_KEYS.NOVEDADES, novedades);
}

function getNovedadesTurno(turnoId) {
  return getNovedades().filter(n => n.turnoId === turnoId);
}

function crearNovedad(datos) {
  const novedades = getNovedades();
  const novedad = {
    id: Date.now(),
    turnoId: datos.turnoId,
    equipoTag: datos.equipoTag,
    estado: datos.estado,
    categoria: datos.categoria,
    prioridad: datos.prioridad,
    descripcion: datos.descripcion,
    requiereSeguimiento: datos.requiereSeguimiento || false,
    resuelta: false,
    avisoSAP: datos.avisoSAP || '',
    arrastrada: datos.arrastrada || false,
    timestamp: new Date().toISOString(),
  };
  novedades.push(novedad);
  saveNovedades(novedades);
  return novedad;
}

function actualizarNovedad(novedadId, cambios) {
  const novedades = getNovedades();
  const idx = novedades.findIndex(n => n.id === novedadId);
  if (idx === -1) return null;
  Object.assign(novedades[idx], cambios);
  saveNovedades(novedades);
  return novedades[idx];
}

function eliminarNovedad(novedadId) {
  const novedades = getNovedades();
  const filtered = novedades.filter(n => n.id !== novedadId);
  saveNovedades(filtered);
}

// ── Arrastre de pendientes ──

function arrastrarPendientes(turnoAnteriorId, turnoNuevoId) {
  const novedades = getNovedades();
  const pendientes = novedades.filter(
    n => n.turnoId === turnoAnteriorId && n.requiereSeguimiento && !n.resuelta
  );

  pendientes.forEach(p => {
    crearNovedad({
      turnoId: turnoNuevoId,
      equipoTag: p.equipoTag,
      estado: p.estado,
      categoria: p.categoria,
      prioridad: p.prioridad,
      descripcion: '[ARRASTRADO] ' + p.descripcion,
      requiereSeguimiento: true,
      avisoSAP: p.avisoSAP,
      arrastrada: true,
    });
  });

  return pendientes.length;
}

// ── Historial por equipo ──

function getHistorialEquipo(tag) {
  return getNovedades()
    .filter(n => n.equipoTag === tag)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

// ── Exportar / Importar ──

function exportarDatos() {
  const datos = {
    version: '1.0',
    exportadoEn: new Date().toISOString(),
    turnos: getTurnos(),
    novedades: getNovedades(),
  };

  const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `respaldo_novedades_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importarDatos(archivo) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const datos = JSON.parse(e.target.result);
        if (datos.turnos) saveTurnos(datos.turnos);
        if (datos.novedades) saveNovedades(datos.novedades);
        resolve(datos);
      } catch (err) {
        reject('Archivo JSON inválido');
      }
    };
    reader.onerror = () => reject('Error leyendo archivo');
    reader.readAsText(archivo);
  });
}
