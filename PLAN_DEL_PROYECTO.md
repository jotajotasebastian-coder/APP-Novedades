# Supervisión O&G — Plan de Implementación

> **Última actualización:** 13/04/2026 18:56 hs
> **Estado:** ✅ Fase 2 completada — App funcional y verificada

---

## Decisiones Definidas

| Pregunta | Respuesta |
|---|---|
| **Prioridades de novedades** | Urgente / Alta / Media / Baja |
| **Turnos** | Diurno 08:00–20:00 / Nocturno 20:00–08:00 |
| **Cierre de turno** | Estado de bombas obligatorio |
| **Arrastre pendientes** | Sí, automático al turno siguiente |
| **Offline** | No es necesario |
| **PE-401** | Eliminado del catálogo |
| **Filosofía** | Lo más simple posible |
| **Categorías** | Operación, Mant. mecánico, Instrumentación/IST, Seguridad/RCI, Transporte/Logística, Química/Dosificación, IT/Sistemas |
| **Tratadores** | TAG formal con apodo: TC-101-D (dedo), TC-101-E (enano) |
| **Niveles de tanques** | Se registra como novedad libre (sin sección especial) |
| **Aviso SAP** | Campo opcional de texto libre |
| **Fotos** | No (para mantener simplicidad) |

---

## 1. Catálogo Maestro de Equipos

> Fuente: archivo Excel "Equipos y bombas de PTC-CD.xlsx"

### 1.1 Bombas y Motores (40 equipos)

| TAG | Grupo | Tipo |
|---|---|---|
| P-601-A | P-601 | Bomba de despacho |
| P-601-B | P-601 | Bomba de despacho |
| P-601-C | P-601 | Bomba de despacho |
| P-601-D | P-601 | Bomba de despacho |
| P-210-A | P-210 | Bomba trasvasije agua |
| P-210-B | P-210 | Bomba trasvasije agua |
| P-204 | P-204 | Bomba de agua |
| P-130-A | P-130 | Bomba de proceso |
| P-130-B | P-130 | Bomba de proceso |
| P-130-C | P-130 | Bomba de proceso |
| P-101-A | P-101 | Bomba de crudo |
| P-101-B | P-101 | Bomba de crudo |
| P-102-A | P-102 | Bomba de crudo |
| P-102-B | P-102 | Bomba de crudo |
| P-131-A | P-131 | Bomba de proceso |
| P-131-B | P-131 | Bomba de proceso |
| P-104-A | P-104 | Bomba de proceso |
| P-104-B | P-104 | Bomba de proceso |
| P-402-A | P-402 | Bomba de proceso |
| P-402-B | P-402 | Bomba de proceso |
| BP-216 | BP-216 | Bomba de pozo/recuperación |
| P-120-A | P-120 | Bomba de proceso |
| P-120-B | P-120 | Bomba de proceso |
| P-801 | Sumideros | Bomba de sumidero |
| P-802 | Sumideros | Bomba de sumidero |
| P-803 | Sumideros | Bomba de sumidero |
| P-771 | P-771 | Bomba vertical |
| P-1101-A | RCI | Bomba RCI |
| P-1101-B | RCI | Bomba RCI |
| P-1102 | RCI | Motor RCI |
| P-1103 | RCI | Bomba RCI |
| K-1010-A | Compresores | Compresor de aire |
| K-1010-B | Compresores | Compresor de aire |
| P-103-A | P-103 (F/S) | Bomba fuera de servicio |
| P-103-B | P-103 (F/S) | Bomba fuera de servicio |
| P-103-C | P-103 (F/S) | Bomba fuera de servicio |
| P-105-A | P-105 (F/S) | Bomba fuera de servicio |
| P-105-B | P-105 (F/S) | Bomba fuera de servicio |
| P-105-C | P-105 (F/S) | Bomba fuera de servicio |
| Generador Palmero | Generador | Generador eléctrico |

### 1.2 Tanques (26 equipos)

| TAG | Tipo | Capacidad |
|---|---|---|
| TK-105 | Tanque de crudo | 1306 m³ |
| TK-111 | Tanque de crudo | 2545 m³ |
| TK-112 | Tanque de crudo | 2545 m³ |
| TK-120 | Tanque de crudo | 396 m³ |
| TK-130 | Tanque de crudo | 1306 m³ |
| TK-201 | Tanque de crudo | Fuera de servicio |
| TK-203 | Tanque de crudo | 1600 m³ |
| TK-204 | Tanque de crudo | 1580 m³ |
| TK-205 | Tanque de crudo | 3038 m³ |
| TK-206 | Tanque de crudo | 20000 m³ |
| TK-210 | Tanque de crudo | 1934 m³ |
| TK-216 | Tanque de crudo | 20000 m³ |
| TK-217 | Tanque de crudo | 50000 m³ |
| TK-218 | Tanque de crudo | 55750 m³ |
| TK-401 | Tanque auxiliar | 52 m³ |
| TK-402 | Tanque auxiliar | 82 m³ |
| TK-1100 | Tanque auxiliar | 4330 m³ |
| Sumidero 771 | Sumidero | 13000 m³ |
| Sumidero 801 | Sumidero | — |
| Sumidero 802 | Sumidero | — |
| Sumidero 803 | Sumidero | — |
| TK-1108 | Tanque espuma | 15 m³ |
| TK-142 | Tanque espuma | 6 m³ |
| TK-2600 | Tanque espuma | 1 m³ |
| Tanque Espuma Lab. | Tanque espuma | — |
| PE-107 | Pileta emergencia | 17719 m³ |

### 1.3 Equipos de Proceso (14 equipos)

| TAG | Tipo | Marca |
|---|---|---|
| FWKO S-101 | Free Water Knockout | INCOMET S.A. |
| FWKO S-103 | Free Water Knockout | INCOMET S.A. |
| FWKO V-101-A | Free Water Knockout | INCOMET S.A. |
| TC-101-E (enano) | Tratador térmico | PETRECO |
| TC-101-D (dedo) | Tratador térmico | PETRECO |
| CDT-E B-1 a B-5 | Intercambiador de calor (5 unid.) | ARMEXAS S.A. |
| CDT-E-104 A-1 a A-5 | Intercambiador de calor (5 unid.) | INCOMET S.A. |
| Pulmón de Aire TK-1010 | Pulmón de aire | TYC S.A. |
| Pulmón de Aire V-1010 | Pulmón de aire | LITO GONELLA |
| Pulmón de Aire TK-601 | Pulmón de aire | ARMEXAS S.A. |
| Caldera Ex-214 | Caldera | A. EVANGELISTA |
| Caldera 210 (CD09-H-001) | Caldera | LITO GONELLA |
| Caldera A-73016 | Caldera | TULSA |
| Caldera ACI-5000-2T | Caldera | ARMEXAS S.A. |

---

## 2. Arquitectura

### Tecnología
- **100% HTML + CSS + JavaScript puro**
- **localStorage** para almacenar datos (sin servidor, sin base de datos)
- Abrir `index.html` con el navegador y listo

### Estructura de Datos (JSON en localStorage)

```javascript
// 1. Catálogo de equipos (precargado, ~90 TAGs)
equipos = [
  { tag: "P-601-A", grupo: "P-601", tipo: "Bomba", sistema: "Despacho" },
  { tag: "TK-206", grupo: "TK-206", tipo: "Tanque", sistema: "Almacenamiento" },
  // ...
]

// 2. Turnos
turnos = [
  {
    id: "2026-04-13-DIA",
    fecha: "2026-04-13",
    tipo: "Diurno",
    operadorSaliente: "Juan",
    operadorEntrante: "Pedro",
    estado: "Abierto",
    horaInicio: "08:00",
    horaCierre: null,
    observaciones: "texto libre",
    estadoBombas: {
      "P-601-A": "Operativo",
      "P-601-B": "Operativo",
      "P-601-C": "Parada",
      "P-601-D": "Operativo"
    }
  }
]

// 3. Novedades
novedades = [
  {
    id: 1,
    turnoId: "2026-04-13-DIA",
    equipoTag: "P-601-C",
    estado: "Vibración alta",
    categoria: "Mantenimiento",
    prioridad: "Alta",
    descripcion: "Texto libre del operador...",
    requiereSeguimiento: true,
    resuelta: false,
    timestamp: "2026-04-13T10:30:00",
    avisoSAP: ""
  }
]
```

### Estructura de Archivos

```
APP Novedades/
├── index.html              ← Archivo principal
├── css/
│   └── styles.css          ← Estilos (tema oscuro industrial)
├── js/
│   ├── app.js              ← Lógica principal y navegación
│   ├── data.js             ← Catálogo de equipos precargado
│   └── storage.js          ← Funciones de localStorage
├── PLAN_DEL_PROYECTO.md    ← Este archivo
└── (archivos fuente .docx / .xlsx)
```

---

## 3. Pantallas de la App

| # | Pantalla | Función |
|---|---|---|
| 1 | **🏠 Inicio (Dashboard)** | Turno activo, pendientes arrastrados, resumen rápido |
| 2 | **📋 Nuevo Turno** | Fecha, tipo (Día/Noche), operador saliente/entrante |
| 3 | **📝 Cargar Novedad** | Equipo (dropdown buscable), estado, categoría, prioridad, descripción, ¿seguimiento?, aviso SAP |
| 4 | **🔧 Estado de Bombas** | Panel rápido: ~40 bombas con selector de estado |
| 5 | **✅ Cerrar Turno** | Validación (estado bombas P-601 completo) → cierra y arrastra pendientes |
| 6 | **📊 Historial** | Filtrar novedades por equipo, fecha, prioridad |

---

## 4. Dropdowns (Selección Cerrada)

| Campo | Valores |
|---|---|
| **Tipo de turno** | Diurno, Nocturno |
| **Estado del equipo** | Operativo, Parada, Parada por bajo desplazamiento, En falla, Vibración alta, Consignado, En mantenimiento preventivo, En reparación, Vaciada y cerrada, Con pérdida, Cerrado con bajo nivel, Pendiente recupero, Normal / Sin novedad, En PEM, Alarma activa, En reserva |
| **Categoría** | Operación, Mantenimiento mecánico, Instrumentación/IST, Seguridad/RCI, Transporte/Logística, Química/Dosificación, IT/Sistemas |
| **Prioridad** | Urgente, Alta, Media, Baja |
| **Equipo** | ~90 TAGs del catálogo (con buscador) |

---

## 5. Lógica de Negocio

### 5.1 Arrastre Automático de Pendientes
Al **cerrar un turno**, toda novedad con `requiereSeguimiento = true` y `resuelta = false` se copia automáticamente al turno siguiente como "Pendiente arrastrado", destacada en el dashboard.

### 5.2 Validación de Cierre de Turno
- ✅ Estado de **todas las bombas P-601 (A/B/C/D)** registrado
- ✅ Operador entrante seleccionado

### 5.3 Exportación / Respaldo
- Botón **"Exportar JSON"** → descarga archivo de respaldo
- Botón **"Importar JSON"** → restaurar datos desde respaldo
- Permite mover datos entre computadoras sin servidor

---

## 6. Diseño Visual

- **Tema oscuro** industrial (negro, azul petróleo, naranja para alertas)
- **Responsive**: funciona en celular y escritorio
- **Colores de estado**: 🟢 Operativo, 🔴 Parada/Falla, 🟡 Alarma/Vibración, ⚪ Consignado
- **Tipografía**: Inter (Google Fonts)

---

## 7. Progreso del Desarrollo

| Fase | Estado | Detalle |
|---|---|---|
| Fase 1 — Análisis | ✅ Completada | Extraídos equipos, estados, variables, arquitectura |
| Fase 2 — Desarrollo | ✅ Completada | 5 archivos creados, 6 pantallas implementadas |
| Fase 3 — Pruebas | ✅ Completada | Flujo completo verificado en navegador |

---

## 8. Verificación Realizada

- [x] Crear turno Diurno → cargar novedades → marcar seguimiento → cerrar turno → verificar arrastre
- [x] Intentar cerrar turno sin estado de bombas → verifica que arroja error
- [x] Filtrar historial por equipo P-601-C → verificar novedades
- [x] Exportar JSON y verificar formato
- [x] Comportamiento en pantalla pequeña (responsive) verificado
