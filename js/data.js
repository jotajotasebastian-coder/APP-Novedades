// ============================================================
// DATA.JS — Catálogo Maestro de Equipos PTC-CD
// Fuente: "Equipos y bombas de PTC-CD.xlsx"
// ============================================================

const EQUIPOS = [
  // ── BOMBAS DE DESPACHO (P-601) ──
  { tag: "P-601-A", grupo: "P-601", tipo: "Bomba", sistema: "Despacho", descripcion: "Bomba de despacho A" },
  { tag: "P-601-B", grupo: "P-601", tipo: "Bomba", sistema: "Despacho", descripcion: "Bomba de despacho B" },
  { tag: "P-601-C", grupo: "P-601", tipo: "Bomba", sistema: "Despacho", descripcion: "Bomba de despacho C" },
  { tag: "P-601-D", grupo: "P-601", tipo: "Bomba", sistema: "Despacho", descripcion: "Bomba de despacho D" },

  // ── BOMBAS DE TRASVASIJE (P-210) ──
  { tag: "P-210-A", grupo: "P-210", tipo: "Bomba", sistema: "Tratamiento", descripcion: "Bomba trasvasije agua A" },
  { tag: "P-210-B", grupo: "P-210", tipo: "Bomba", sistema: "Tratamiento", descripcion: "Bomba trasvasije agua B" },

  // ── BOMBA DE AGUA (P-204) ──
  { tag: "P-204", grupo: "P-204", tipo: "Bomba", sistema: "Tratamiento", descripcion: "Bomba de agua" },

  // ── BOMBAS DE PROCESO (P-130) ──
  { tag: "P-130-A", grupo: "P-130", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso A" },
  { tag: "P-130-B", grupo: "P-130", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso B" },
  { tag: "P-130-C", grupo: "P-130", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso C" },

  // ── BOMBAS DE CRUDO (P-101) ──
  { tag: "P-101-A", grupo: "P-101", tipo: "Bomba", sistema: "Recepción", descripcion: "Bomba de crudo A" },
  { tag: "P-101-B", grupo: "P-101", tipo: "Bomba", sistema: "Recepción", descripcion: "Bomba de crudo B" },

  // ── BOMBAS DE CRUDO (P-102) ──
  { tag: "P-102-A", grupo: "P-102", tipo: "Bomba", sistema: "Recepción", descripcion: "Bomba de crudo A" },
  { tag: "P-102-B", grupo: "P-102", tipo: "Bomba", sistema: "Recepción", descripcion: "Bomba de crudo B" },

  // ── BOMBAS DE PROCESO (P-131) ──
  { tag: "P-131-A", grupo: "P-131", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso A" },
  { tag: "P-131-B", grupo: "P-131", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso B" },

  // ── BOMBAS DE PROCESO (P-104) ──
  { tag: "P-104-A", grupo: "P-104", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso A" },
  { tag: "P-104-B", grupo: "P-104", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso B" },

  // ── BOMBAS DE PROCESO (P-402) ──
  { tag: "P-402-A", grupo: "P-402", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso A" },
  { tag: "P-402-B", grupo: "P-402", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso B" },

  // ── BOMBA DE RECUPERACIÓN (BP-216) ──
  { tag: "BP-216", grupo: "BP-216", tipo: "Bomba", sistema: "Recuperación", descripcion: "Bomba de pozo / recuperación" },

  // ── BOMBAS DE PROCESO (P-120) ──
  { tag: "P-120-A", grupo: "P-120", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso A" },
  { tag: "P-120-B", grupo: "P-120", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba de proceso B" },

  // ── BOMBAS DE SUMIDERO ──
  { tag: "P-801", grupo: "Sumideros", tipo: "Bomba", sistema: "Auxiliar", descripcion: "Bomba de sumidero 801" },
  { tag: "P-802", grupo: "Sumideros", tipo: "Bomba", sistema: "Auxiliar", descripcion: "Bomba de sumidero 802" },
  { tag: "P-803", grupo: "Sumideros", tipo: "Bomba", sistema: "Auxiliar", descripcion: "Bomba de sumidero 803" },

  // ── BOMBA VERTICAL (P-771) ──
  { tag: "P-771", grupo: "P-771", tipo: "Bomba", sistema: "Auxiliar", descripcion: "Bomba vertical" },

  // ── BOMBAS RCI ──
  { tag: "P-1101-A", grupo: "RCI", tipo: "Bomba", sistema: "RCI", descripcion: "Bomba RCI A" },
  { tag: "P-1101-B", grupo: "RCI", tipo: "Bomba", sistema: "RCI", descripcion: "Bomba RCI B" },
  { tag: "P-1102", grupo: "RCI", tipo: "Motor", sistema: "RCI", descripcion: "Motor RCI" },
  { tag: "P-1103", grupo: "RCI", tipo: "Bomba", sistema: "RCI", descripcion: "Bomba RCI" },

  // ── COMPRESORES ──
  { tag: "K-1010-A", grupo: "Compresores", tipo: "Compresor", sistema: "Auxiliar", descripcion: "Compresor de aire A" },
  { tag: "K-1010-B", grupo: "Compresores", tipo: "Compresor", sistema: "Auxiliar", descripcion: "Compresor de aire B" },

  // ── BOMBAS F/S (P-103) ──
  { tag: "P-103-A", grupo: "P-103 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio A" },
  { tag: "P-103-B", grupo: "P-103 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio B" },
  { tag: "P-103-C", grupo: "P-103 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio C" },

  // ── BOMBAS F/S (P-105) ──
  { tag: "P-105-A", grupo: "P-105 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio A" },
  { tag: "P-105-B", grupo: "P-105 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio B" },
  { tag: "P-105-C", grupo: "P-105 (F/S)", tipo: "Bomba", sistema: "Proceso", descripcion: "Bomba fuera de servicio C" },

  // ── GENERADOR ──
  { tag: "Generador Palmero", grupo: "Generador", tipo: "Generador", sistema: "Auxiliar", descripcion: "Generador eléctrico Palmero" },

  // ════════════════════════════════════════
  // TANQUES
  // ════════════════════════════════════════

  { tag: "TK-105", grupo: "TK-105", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (1306 m³)" },
  { tag: "TK-111", grupo: "TK-111", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (2545 m³)" },
  { tag: "TK-112", grupo: "TK-112", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (2545 m³)" },
  { tag: "TK-120", grupo: "TK-120", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (396 m³)" },
  { tag: "TK-130", grupo: "TK-130", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (1306 m³)" },
  { tag: "TK-201", grupo: "TK-201", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (F/S)" },
  { tag: "TK-203", grupo: "TK-203", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (1600 m³)" },
  { tag: "TK-204", grupo: "TK-204", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (1580 m³)" },
  { tag: "TK-205", grupo: "TK-205", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (3038 m³)" },
  { tag: "TK-206", grupo: "TK-206", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (20000 m³)" },
  { tag: "TK-210", grupo: "TK-210", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (1934 m³)" },
  { tag: "TK-216", grupo: "TK-216", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (20000 m³)" },
  { tag: "TK-217", grupo: "TK-217", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (50000 m³)" },
  { tag: "TK-218", grupo: "TK-218", tipo: "Tanque", sistema: "Almacenamiento", descripcion: "Tanque de crudo (55750 m³)" },
  { tag: "TK-401", grupo: "TK-401", tipo: "Tanque", sistema: "Auxiliar", descripcion: "Tanque auxiliar (52 m³)" },
  { tag: "TK-402", grupo: "TK-402", tipo: "Tanque", sistema: "Auxiliar", descripcion: "Tanque auxiliar (82 m³)" },
  { tag: "TK-1100", grupo: "TK-1100", tipo: "Tanque", sistema: "Auxiliar", descripcion: "Tanque auxiliar (4330 m³)" },
  { tag: "Sumidero 771", grupo: "Sumideros", tipo: "Sumidero", sistema: "Auxiliar", descripcion: "Sumidero 771 (13000 m³)" },
  { tag: "Sumidero 801", grupo: "Sumideros", tipo: "Sumidero", sistema: "Auxiliar", descripcion: "Sumidero 801" },
  { tag: "Sumidero 802", grupo: "Sumideros", tipo: "Sumidero", sistema: "Auxiliar", descripcion: "Sumidero 802" },
  { tag: "Sumidero 803", grupo: "Sumideros", tipo: "Sumidero", sistema: "Auxiliar", descripcion: "Sumidero 803" },
  { tag: "TK-1108", grupo: "TK-1108", tipo: "Tanque", sistema: "RCI", descripcion: "Tanque espuma tanques (15 m³)" },
  { tag: "TK-142", grupo: "TK-142", tipo: "Tanque", sistema: "RCI", descripcion: "Tanque espuma TK-105/120 (6 m³)" },
  { tag: "TK-2600", grupo: "TK-2600", tipo: "Tanque", sistema: "RCI", descripcion: "Tanque espuma P-601 (1 m³)" },
  { tag: "Tanque Espuma Lab.", grupo: "Espuma Lab.", tipo: "Tanque", sistema: "RCI", descripcion: "Tanque espuma laboratorio" },
  { tag: "PE-107", grupo: "PE-107", tipo: "Pileta", sistema: "Recuperación", descripcion: "Pileta de emergencia (17719 m³)" },

  // ════════════════════════════════════════
  // EQUIPOS DE PROCESO
  // ════════════════════════════════════════

  { tag: "FWKO S-101", grupo: "FWKO", tipo: "FWKO", sistema: "Tratamiento", descripcion: "Free Water Knockout S-101" },
  { tag: "FWKO S-103", grupo: "FWKO", tipo: "FWKO", sistema: "Tratamiento", descripcion: "Free Water Knockout S-103" },
  { tag: "FWKO V-101-A", grupo: "FWKO", tipo: "FWKO", sistema: "Tratamiento", descripcion: "Free Water Knockout V-101-A" },
  { tag: "TC-101-E (enano)", grupo: "Tratadores", tipo: "Tratador", sistema: "Tratamiento", descripcion: "Tratador térmico E" },
  { tag: "TC-101-D (dedo)", grupo: "Tratadores", tipo: "Tratador", sistema: "Tratamiento", descripcion: "Tratador térmico D" },
  { tag: "CDT-E B-1", grupo: "CDT-E", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor B-1" },
  { tag: "CDT-E B-2", grupo: "CDT-E", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor B-2" },
  { tag: "CDT-E B-3", grupo: "CDT-E", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor B-3" },
  { tag: "CDT-E B-4", grupo: "CDT-E", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor B-4" },
  { tag: "CDT-E B-5", grupo: "CDT-E", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor B-5" },
  { tag: "CDT-E-104 A-1", grupo: "CDT-E-104", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor A-1" },
  { tag: "CDT-E-104 A-2", grupo: "CDT-E-104", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor A-2" },
  { tag: "CDT-E-104 A-3", grupo: "CDT-E-104", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor A-3" },
  { tag: "CDT-E-104 A-4", grupo: "CDT-E-104", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor A-4" },
  { tag: "CDT-E-104 A-5", grupo: "CDT-E-104", tipo: "Intercambiador", sistema: "Tratamiento", descripcion: "Intercambiador de calor A-5" },
  { tag: "Pulmón TK-1010", grupo: "Pulmones", tipo: "Pulmón", sistema: "Auxiliar", descripcion: "Pulmón de aire 1" },
  { tag: "Pulmón V-1010", grupo: "Pulmones", tipo: "Pulmón", sistema: "Auxiliar", descripcion: "Pulmón de aire 2" },
  { tag: "Pulmón TK-601", grupo: "Pulmones", tipo: "Pulmón", sistema: "Auxiliar", descripcion: "Pulmón de aire P-601" },
  { tag: "Caldera Ex-214", grupo: "Calderas", tipo: "Caldera", sistema: "Auxiliar", descripcion: "Caldera Ex-214" },
  { tag: "Caldera 210", grupo: "Calderas", tipo: "Caldera", sistema: "Auxiliar", descripcion: "Caldera 210 (CD09-H-001)" },
  { tag: "Caldera A-73016", grupo: "Calderas", tipo: "Caldera", sistema: "Auxiliar", descripcion: "Caldera A-73016" },
  { tag: "Caldera ACI-5000-2T", grupo: "Calderas", tipo: "Caldera", sistema: "Auxiliar", descripcion: "Caldera ACI-5000-2T" },
];

// ── Estados posibles de un equipo ──
const ESTADOS_EQUIPO = [
  { id: "operativo", nombre: "Operativo", color: "#22c55e", icono: "🟢" },
  { id: "parada", nombre: "Parada", color: "#ef4444", icono: "🔴" },
  { id: "parada_bajo_desplazamiento", nombre: "Parada por bajo desplazamiento", color: "#ef4444", icono: "🔴" },
  { id: "en_falla", nombre: "En falla", color: "#ef4444", icono: "🔴" },
  { id: "vibracion_alta", nombre: "Vibración alta", color: "#f59e0b", icono: "🟡" },
  { id: "consignado", nombre: "Consignado", color: "#94a3b8", icono: "⚪" },
  { id: "mantenimiento_preventivo", nombre: "En mantenimiento preventivo", color: "#3b82f6", icono: "🔵" },
  { id: "en_reparacion", nombre: "En reparación", color: "#f59e0b", icono: "🟡" },
  { id: "vaciada_cerrada", nombre: "Vaciada y cerrada", color: "#94a3b8", icono: "⚪" },
  { id: "con_perdida", nombre: "Con pérdida", color: "#ef4444", icono: "🔴" },
  { id: "cerrado_bajo_nivel", nombre: "Cerrado con bajo nivel", color: "#f59e0b", icono: "🟡" },
  { id: "pendiente_recupero", nombre: "Pendiente recupero", color: "#f59e0b", icono: "🟡" },
  { id: "normal", nombre: "Normal / Sin novedad", color: "#22c55e", icono: "🟢" },
  { id: "en_pem", nombre: "En PEM (Prueba)", color: "#3b82f6", icono: "🔵" },
  { id: "alarma_activa", nombre: "Alarma activa", color: "#ef4444", icono: "🔴" },
  { id: "en_reserva", nombre: "En reserva", color: "#94a3b8", icono: "⚪" },
];

// ── Categorías de novedad ──
const CATEGORIAS = [
  "Operación",
  "Mantenimiento mecánico",
  "Instrumentación / IST",
  "Seguridad / RCI",
  "Transporte / Logística",
  "Química / Dosificación",
  "IT / Sistemas",
];

// ── Prioridades ──
const PRIORIDADES = [
  { id: "urgente", nombre: "Urgente", color: "#ef4444" },
  { id: "alta", nombre: "Alta", color: "#f59e0b" },
  { id: "media", nombre: "Media", color: "#3b82f6" },
  { id: "baja", nombre: "Baja", color: "#22c55e" },
];

// ── Bombas que requieren estado obligatorio para cerrar turno ──
const BOMBAS_OBLIGATORIAS = ["P-601-A", "P-601-B", "P-601-C", "P-601-D"];

// ── Helper: obtener solo bombas para panel de estado ──
function getBombas() {
  return EQUIPOS.filter(e => e.tipo === "Bomba" || e.tipo === "Motor" || e.tipo === "Compresor" || e.tipo === "Generador");
}

// ── Helper: buscar equipo por tag ──
function getEquipo(tag) {
  return EQUIPOS.find(e => e.tag === tag);
}

// ── Helper: obtener estado por id ──
function getEstado(id) {
  return ESTADOS_EQUIPO.find(e => e.id === id);
}

// ── Helper: obtener prioridad por id ──
function getPrioridad(id) {
  return PRIORIDADES.find(p => p.id === id);
}
