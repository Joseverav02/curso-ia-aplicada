#!/usr/bin/env node
/*
 * mcp-utilidades — servidor MCP de ejemplo del curso (día 5).
 *
 * Expone tres herramientas útiles en desarrollo de software:
 *   - validar_dni:          comprueba si un DNI/NIE español tiene la letra correcta.
 *   - generar_personas:     genera personas ficticias para datos de prueba.
 *   - dias_laborables:      cuenta días laborables entre dos fechas.
 *
 * Transporte: stdio (Claude Code lo arranca como un proceso local).
 * IMPORTANTE: en un servidor stdio nunca escribas en stdout con console.log:
 * stdout es el canal del protocolo. Para depurar, usa console.error.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

/** Devuelve la letra de control para un número de DNI. */
function letraDni(numero) {
  return LETRAS_DNI[numero % 23];
}

/** Valida un DNI (8 cifras + letra) o NIE (X/Y/Z + 7 cifras + letra). */
function validarDocumento(texto) {
  const limpio = String(texto).toUpperCase().replace(/[\s-]/g, '');
  const nie = limpio.match(/^([XYZ])(\d{7})([A-Z])$/);
  const dni = limpio.match(/^(\d{8})([A-Z])$/);

  if (nie) {
    const numero = Number('XYZ'.indexOf(nie[1]) + nie[2]);
    const esperada = letraDni(numero);
    return { valido: nie[3] === esperada, tipo: 'NIE', letraEsperada: esperada };
  }
  if (dni) {
    const esperada = letraDni(Number(dni[1]));
    return { valido: dni[2] === esperada, tipo: 'DNI', letraEsperada: esperada };
  }
  return { valido: false, tipo: 'desconocido', motivo: 'Formato no reconocido (DNI: 8 cifras + letra; NIE: X/Y/Z + 7 cifras + letra)' };
}

// Generador pseudoaleatorio con semilla (para datos reproducibles)
function crearAleatorio(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

const NOMBRES = ['Lucía', 'Hugo', 'Martina', 'Mateo', 'Sofía', 'Leo', 'Julia', 'Daniel', 'Paula', 'Álvaro', 'Valeria', 'Pablo', 'Noa', 'Manuel', 'Carmen', 'Adrián'];
const APELLIDOS = ['García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández', 'Díaz', 'Moreno', 'Muñoz'];
const CIUDADES = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga', 'Bilbao', 'Valladolid', 'Vigo', 'Palma'];

function sinTildes(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function generarPersonas(cantidad, semilla) {
  const azar = crearAleatorio(semilla);
  const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
  const personas = [];
  for (let i = 0; i < cantidad; i++) {
    const nombre = elegir(NOMBRES);
    const apellido1 = elegir(APELLIDOS);
    const apellido2 = elegir(APELLIDOS);
    const numero = Math.floor(azar() * 100_000_000);
    const anio = 1950 + Math.floor(azar() * 56);
    const mes = 1 + Math.floor(azar() * 12);
    const dia = 1 + Math.floor(azar() * 28);
    personas.push({
      nombre: `${nombre} ${apellido1} ${apellido2}`,
      dni: String(numero).padStart(8, '0') + letraDni(numero),
      correo: `${sinTildes(nombre)}.${sinTildes(apellido1)}${i + 1}@ejemplo.test`,
      telefono: `6${String(Math.floor(azar() * 100_000_000)).padStart(8, '0')}`,
      fechaNacimiento: `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`,
      ciudad: elegir(CIUDADES),
    });
  }
  return personas;
}

function contarDiasLaborables(desde, hasta, festivos) {
  const inicio = new Date(`${desde}T00:00:00Z`);
  const fin = new Date(`${hasta}T00:00:00Z`);
  if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime())) {
    throw new Error('Fechas no válidas. Usa el formato AAAA-MM-DD.');
  }
  if (fin < inicio) {
    throw new Error('La fecha "hasta" es anterior a "desde".');
  }
  const conjuntoFestivos = new Set(festivos);
  let laborables = 0;
  const excluidos = [];
  for (let d = new Date(inicio); d <= fin; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    const diaSemana = d.getUTCDay(); // 0 = domingo, 6 = sábado
    if (diaSemana === 0 || diaSemana === 6) continue;
    if (conjuntoFestivos.has(iso)) {
      excluidos.push(iso);
      continue;
    }
    laborables++;
  }
  return { desde, hasta, laborables, festivosExcluidos: excluidos };
}

// ---------------------------------------------------------------------------
// Definición del servidor MCP
// ---------------------------------------------------------------------------

const servidor = new McpServer({
  name: 'mcp-utilidades',
  version: '1.0.0',
});

servidor.registerTool(
  'validar_dni',
  {
    title: 'Validar DNI o NIE',
    description: 'Comprueba si un DNI o NIE español tiene la letra de control correcta y, si no, indica cuál debería ser.',
    inputSchema: {
      documento: z.string().describe('DNI (12345678Z) o NIE (X1234567L) a validar'),
    },
  },
  async ({ documento }) => {
    const resultado = validarDocumento(documento);
    return { content: [{ type: 'text', text: JSON.stringify({ documento, ...resultado }, null, 2) }] };
  }
);

servidor.registerTool(
  'generar_personas',
  {
    title: 'Generar personas ficticias',
    description: 'Genera personas ficticias con nombre, DNI válido, correo, teléfono, fecha de nacimiento y ciudad, para usar como datos de prueba. Con la misma semilla se obtienen los mismos datos.',
    inputSchema: {
      cantidad: z.number().int().min(1).max(200).describe('Número de personas (1–200)'),
      semilla: z.number().int().optional().describe('Semilla para obtener datos reproducibles (opcional)'),
    },
  },
  async ({ cantidad, semilla }) => {
    const personas = generarPersonas(cantidad, semilla ?? Date.now());
    return { content: [{ type: 'text', text: JSON.stringify(personas, null, 2) }] };
  }
);

servidor.registerTool(
  'dias_laborables',
  {
    title: 'Contar días laborables',
    description: 'Cuenta los días laborables (lunes a viernes) entre dos fechas, ambas incluidas, descontando opcionalmente una lista de festivos.',
    inputSchema: {
      desde: z.string().describe('Fecha inicial en formato AAAA-MM-DD'),
      hasta: z.string().describe('Fecha final en formato AAAA-MM-DD'),
      festivos: z.array(z.string()).optional().describe('Lista de festivos en formato AAAA-MM-DD (opcional)'),
    },
  },
  async ({ desde, hasta, festivos }) => {
    try {
      const resultado = contarDiasLaborables(desde, hasta, festivos ?? []);
      return { content: [{ type: 'text', text: JSON.stringify(resultado, null, 2) }] };
    } catch (error) {
      return { content: [{ type: 'text', text: `Error: ${error.message}` }], isError: true };
    }
  }
);

const transporte = new StdioServerTransport();
await servidor.connect(transporte);
console.error('mcp-utilidades en marcha (stdio)');
