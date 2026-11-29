/**
 * Paletas de color de la aplicacion.
 *
 * Los colores NO viven en tailwind.config: el config apunta a variables CSS
 * (--gray-50, --blue-600, --amber-400...). Aqui se calculan las 33 tonalidades de
 * cada paleta a partir de tres decisiones y se inyectan en :root. Cambiar de
 * paleta no recompila nada ni recarga: se reescriben las variables.
 *
 * Tres decisiones por paleta:
 *    papel  -> superficie (60 %)
 *    tinta  -> neutro del que sale el texto y los bordes (30 %)
 *    acento -> accion primaria (10 %)
 *    senal  -> segundo acento: taller, aviso, lo que hay que mirar
 */

export type NombrePaleta = 'terracota' | 'ciruela' | 'esmeralda' | 'navy';

type Receta = {
  etiqueta: string;
  idea: string;
  papel: string;
  tinta: string;
  acento: string;
  senal: string;
};

export const PALETAS: Record<NombrePaleta, Receta> = {
  terracota: {
    etiqueta: 'Terracotta + Mustard',
    idea: 'Cálido y artesanal',
    papel: '#FBF6EA',
    tinta: '#2B241C',
    acento: '#C2410C',
    senal: '#EAB308',
  },
  navy: {
    etiqueta: 'Navy + Electric Blue',
    idea: 'Confianza, azul eléctrico',
    papel: '#FFFFFF',
    tinta: '#0F172A',
    acento: '#3B82F6',
    senal: '#60A5FA',
  },
  ciruela: {
    etiqueta: 'Plum + Lavender',
    idea: 'Suave y moderno',
    papel: '#FAF7FF',
    tinta: '#241C33',
    acento: '#6D28D9',
    senal: '#8B5CF6',
  },
  esmeralda: {
    etiqueta: 'Emerald + Mint',
    idea: 'Fresco y calmado',
    papel: '#FFF8E7',
    tinta: '#1F2B22',
    acento: '#065F46',
    senal: '#10B981',
  },
};

export const PALETA_POR_DEFECTO: NombrePaleta = 'terracota';
const CLAVE = 'sih-paleta';

function mezclar(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return '#' + out.map(v => v.toString(16).padStart(2, '0')).join('');
}

function aRgb(hex: string): string {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return `${r} ${g} ${b}`;
}

/**
 * Escala neutra: del papel a la tinta. Un solo recorrido, sin saltos de tinte,
 * para que texto y superficies vengan siempre del mismo material.
 */
function escalaNeutra(papel: string, tinta: string): Record<string, string> {
  return {
    50: papel,
    100: mezclar(papel, tinta, 0.04),
    200: mezclar(papel, tinta, 0.1),
    300: mezclar(papel, tinta, 0.2),
    400: mezclar(papel, tinta, 0.35),
    500: mezclar(papel, tinta, 0.5),
    600: mezclar(papel, tinta, 0.62),
    700: mezclar(papel, tinta, 0.74),
    800: mezclar(papel, tinta, 0.86),
    900: mezclar(papel, tinta, 0.94),
    950: mezclar(papel, tinta, 0.98),
  };
}

/**
 * Escala de acento: 600 es el color tal cual, los claros se acercan al papel y
 * los oscuros al negro. 600 es el que usan los botones primarios, y por eso
 * conserva el color exacto de la referencia.
 */
function escalaAcento(base: string, papel: string): Record<string, string> {
  return {
    50: mezclar(base, papel, 0.92),
    100: mezclar(base, papel, 0.82),
    200: mezclar(base, papel, 0.72),
    300: mezclar(base, papel, 0.58),
    400: mezclar(base, papel, 0.32),
    500: mezclar(base, '#FFFFFF', 0.14),
    600: base,
    700: mezclar(base, '#000000', 0.18),
    800: mezclar(base, '#000000', 0.32),
    900: mezclar(base, '#000000', 0.45),
    950: mezclar(base, '#000000', 0.6),
  };
}

/** Escribe las variables CSS de una paleta en el documento. */
export function aplicarPaleta(nombre: NombrePaleta): void {
  const r = PALETAS[nombre] ?? PALETAS[PALETA_POR_DEFECTO];
  const raiz = document.documentElement;

  const familias: Record<string, Record<string, string>> = {
    gray: escalaNeutra(r.papel, r.tinta),
    blue: escalaAcento(r.acento, r.papel),
    amber: escalaAcento(r.senal, r.papel),
  };

  for (const [familia, escala] of Object.entries(familias)) {
    for (const [paso, hex] of Object.entries(escala)) {
      raiz.style.setProperty(`--${familia}-${paso}`, aRgb(hex));
    }
  }
  raiz.dataset.paleta = nombre;
  // Activa la capa de vidrio definida en index.css. Quitar este atributo la apaga
  // sin deshacer nada mas: la regla CSS solo aplica bajo [data-glass="on"].
  raiz.dataset.glass = 'on';
}

export function paletaGuardada(): NombrePaleta {
  const v = localStorage.getItem(CLAVE);
  return v && v in PALETAS ? (v as NombrePaleta) : PALETA_POR_DEFECTO;
}

export function guardarPaleta(nombre: NombrePaleta): void {
  localStorage.setItem(CLAVE, nombre);
  aplicarPaleta(nombre);
}
