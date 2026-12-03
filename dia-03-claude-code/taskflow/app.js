/*
 * TaskFlow - interfaz de usuario.
 * Usa las funciones de tasks.js y guarda las tareas en localStorage.
 */

const CLAVE_ALMACEN = 'taskflow.tareas';

const estado = {
  tareas: cargar(),
  filtro: 'todas',
  busqueda: '',
};

const $ = (selector) => document.querySelector(selector);

function cargar() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_ALMACEN)) || [];
  } catch {
    return [];
  }
}

function guardar() {
  localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(estado.tareas));
}

function hoyISO() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

function formatearFecha(iso) {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

function pintar() {
  const hoy = hoyISO();
  let visibles = filtrarTareas(estado.tareas, estado.filtro);
  visibles = buscarTareas(visibles, estado.busqueda);
  visibles = ordenarTareas(visibles);

  const lista = $('#lista');
  lista.innerHTML = '';

  for (const tarea of visibles) {
    const li = document.createElement('li');
    li.className = 'tarea';
    if (tarea.completada) li.classList.add('completada');
    if (estaVencida(tarea, hoy)) li.classList.add('vencida');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = tarea.completada;
    check.setAttribute('aria-label', `Marcar "${tarea.titulo}" como completada`);
    check.addEventListener('change', () => {
      estado.tareas = estado.tareas.map((t) => (t.id === tarea.id ? alternarTarea(t) : t));
      guardar();
      pintar();
    });

    const titulo = document.createElement('span');
    titulo.className = 'titulo';
    titulo.textContent = tarea.titulo;

    const prioridad = document.createElement('span');
    prioridad.className = `etiqueta ${tarea.prioridad}`;
    prioridad.textContent = tarea.prioridad;

    li.append(check, titulo, prioridad);

    if (tarea.fechaLimite) {
      const fecha = document.createElement('span');
      fecha.className = 'fecha';
      fecha.textContent = formatearFecha(tarea.fechaLimite);
      li.append(fecha);
    }

    const borrar = document.createElement('button');
    borrar.className = 'borrar';
    borrar.textContent = '✕';
    borrar.setAttribute('aria-label', `Borrar "${tarea.titulo}"`);
    borrar.addEventListener('click', () => {
      estado.tareas = estado.tareas.filter((t) => t.id !== tarea.id);
      guardar();
      pintar();
    });
    li.append(borrar);

    lista.append(li);
  }

  $('#vacio').hidden = visibles.length > 0;

  const s = estadisticas(estado.tareas);
  $('#estadisticas').textContent = `${s.completadas} de ${s.total} completadas (${s.porcentaje} %)`;
}

$('#form-tarea').addEventListener('submit', (evento) => {
  evento.preventDefault();
  $('#error').textContent = '';
  try {
    const tarea = crearTarea($('#titulo').value, {
      prioridad: $('#prioridad').value,
      fechaLimite: $('#fecha').value,
    });
    estado.tareas.push(tarea);
    guardar();
    $('#titulo').value = '';
    $('#fecha').value = '';
    pintar();
  } catch (e) {
    $('#error').textContent = e.message;
  }
});

document.querySelectorAll('.filtro').forEach((boton) => {
  boton.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');
    estado.filtro = boton.dataset.filtro;
    pintar();
  });
});

$('#busqueda').addEventListener('input', (evento) => {
  estado.busqueda = evento.target.value;
  pintar();
});

pintar();
