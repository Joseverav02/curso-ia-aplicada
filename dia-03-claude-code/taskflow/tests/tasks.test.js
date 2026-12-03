// Tests de la lógica de TaskFlow.
// Ejecutar con:  npm test   (o  node --test)

const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  crearTarea,
  alternarTarea,
  filtrarTareas,
  buscarTareas,
  ordenarTareas,
} = require('../tasks.js');

function tarea(titulo, extra = {}) {
  return { ...crearTarea(titulo, extra), ...extra };
}

test('crearTarea: crea una tarea con valores por defecto', () => {
  const t = crearTarea('Revisar informe');
  assert.equal(t.titulo, 'Revisar informe');
  assert.equal(t.prioridad, 'media');
  assert.equal(t.completada, false);
  assert.equal(t.fechaLimite, null);
});

test('crearTarea: elimina espacios al principio y al final', () => {
  assert.equal(crearTarea('   Llamar a Ana  ').titulo, 'Llamar a Ana');
});

test('crearTarea: rechaza títulos vacíos o solo con espacios', () => {
  assert.throws(() => crearTarea(''), /obligatorio/);
  assert.throws(() => crearTarea('    '), /obligatorio/);
});

test('crearTarea: rechaza títulos de más de 100 caracteres', () => {
  assert.throws(() => crearTarea('x'.repeat(101)), /100/);
  assert.doesNotThrow(() => crearTarea('x'.repeat(100)));
});

test('crearTarea: rechaza prioridades no válidas', () => {
  assert.throws(() => crearTarea('Tarea', { prioridad: 'urgente' }), /Prioridad/);
});

test('alternarTarea: invierte el estado sin modificar la original', () => {
  const t = crearTarea('Tarea');
  const t2 = alternarTarea(t);
  assert.equal(t2.completada, true);
  assert.equal(t.completada, false);
});

test('filtrarTareas: "completadas" devuelve solo las completadas', () => {
  const tareas = [tarea('A'), tarea('B', { completada: true })];
  const r = filtrarTareas(tareas, 'completadas');
  assert.deepEqual(r.map((t) => t.titulo), ['B']);
});

test('filtrarTareas: "pendientes" devuelve solo las no completadas', () => {
  const tareas = [tarea('A'), tarea('B', { completada: true }), tarea('C')];
  const r = filtrarTareas(tareas, 'pendientes');
  assert.deepEqual(r.map((t) => t.titulo), ['A', 'C']);
});

test('buscarTareas: encuentra por parte del título', () => {
  const tareas = [tarea('Preparar demo'), tarea('Revisar informe')];
  assert.deepEqual(buscarTareas(tareas, 'demo').map((t) => t.titulo), ['Preparar demo']);
});

test('buscarTareas: no distingue mayúsculas y minúsculas', () => {
  const tareas = [tarea('Preparar Demo'), tarea('Revisar informe')];
  assert.deepEqual(buscarTareas(tareas, 'demo').map((t) => t.titulo), ['Preparar Demo']);
});

test('ordenarTareas: alta antes que media y media antes que baja', () => {
  const tareas = [
    tarea('B', { prioridad: 'baja' }),
    tarea('A', { prioridad: 'alta' }),
    tarea('M', { prioridad: 'media' }),
  ];
  assert.deepEqual(ordenarTareas(tareas).map((t) => t.prioridad), ['alta', 'media', 'baja']);
});
