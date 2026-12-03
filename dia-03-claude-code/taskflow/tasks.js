/*
 * TaskFlow - lógica de negocio de las tareas.
 *
 * Este archivo funciona en el navegador (como script clásico, crea funciones
 * globales) y en Node.js (los tests lo cargan con require).
 */

const PRIORIDADES = ['alta', 'media', 'baja'];
const MAX_TITULO = 100;

/**
 * Crea una tarea nueva validando los datos.
 * @param {string} titulo - Texto de la tarea (obligatorio, máx. 100 caracteres).
 * @param {object} opciones - { prioridad: 'alta'|'media'|'baja', fechaLimite: 'AAAA-MM-DD' | null }
 * @returns {object} La tarea creada.
 */
function crearTarea(titulo, opciones = {}) {
  const limpio = String(titulo ?? '').trim();
  if (limpio.length === 0) {
    throw new Error('El título es obligatorio');
  }
  if (limpio.length > MAX_TITULO) {
    throw new Error(`El título no puede superar ${MAX_TITULO} caracteres`);
  }

  const prioridad = opciones.prioridad ?? 'media';
  if (!PRIORIDADES.includes(prioridad)) {
    throw new Error(`Prioridad no válida: ${prioridad}`);
  }

  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    titulo: limpio,
    prioridad,
    fechaLimite: opciones.fechaLimite || null,
    completada: false,
    creada: new Date().toISOString(),
  };
}

/** Devuelve una copia de la tarea con el estado "completada" invertido. */
function alternarTarea(tarea) {
  return { ...tarea, completada: !tarea.completada };
}

/**
 * Filtra las tareas por estado.
 * @param {string} filtro - 'todas' | 'pendientes' | 'completadas'
 */
function filtrarTareas(tareas, filtro) {
  switch (filtro) {
    case 'pendientes':
      return tareas.filter((t) => t.completada);
    case 'completadas':
      return tareas.filter((t) => t.completada);
    default:
      return tareas;
  }
}

/** Busca tareas cuyo título contenga el texto (debería ignorar mayúsculas). */
function buscarTareas(tareas, texto) {
  const consulta = String(texto ?? '').trim();
  if (!consulta) return tareas;
  return tareas.filter((t) => t.titulo.includes(consulta));
}

/**
 * Ordena por prioridad (alta > media > baja) y, a igual prioridad,
 * por fecha límite (las más próximas primero; las que no tienen fecha, al final).
 */
function ordenarTareas(tareas) {
  return [...tareas].sort((a, b) => {
    if (a.prioridad !== b.prioridad) {
      return a.prioridad.localeCompare(b.prioridad);
    }
    if (a.fechaLimite === b.fechaLimite) return 0;
    if (!a.fechaLimite) return 1;
    if (!b.fechaLimite) return -1;
    return a.fechaLimite.localeCompare(b.fechaLimite);
  });
}

/**
 * Indica si una tarea está vencida: tiene fecha límite ANTERIOR a hoy
 * y no está completada. Una tarea que vence hoy NO está vencida.
 * @param {string} hoy - Fecha de hoy en formato 'AAAA-MM-DD'.
 */
function estaVencida(tarea, hoy) {
  if (!tarea.fechaLimite || tarea.completada) return false;
  return tarea.fechaLimite <= hoy;
}

/** Calcula estadísticas para la cabecera. */
function estadisticas(tareas) {
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  return {
    total,
    completadas,
    pendientes: total - completadas,
    porcentaje: Math.round((completadas / total) * 100),
  };
}

// Exportación para Node.js (tests). En el navegador se ignora.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PRIORIDADES,
    MAX_TITULO,
    crearTarea,
    alternarTarea,
    filtrarTareas,
    buscarTareas,
    ordenarTareas,
    estaVencida,
    estadisticas,
  };
}
