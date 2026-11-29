import { useState } from 'react';

/**
 * DEMO de paletas. No es producto: es una pantalla para revisar las referencias
 * con la MISMA composición, en claro y en oscuro, y decidir.
 *
 * Cada referencia trae tres colores: papel (60 %), tinta (30 %) y acento (10 %).
 * El tono oscuro NO se escribe a mano: se deriva del claro con mezclas, para que
 * cada paleta conserve su tinte y una nueva cueste tres colores, no ocho.
 */

function mezclar(a: string, b: string, t: number): string {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return '#' + out.map(v => v.toString(16).padStart(2, '0')).join('');
}

type Tono = {
  fondo: string; superficie: string; borde: string; texto: string;
  textoSuave: string; acento: string; botonFondo: string; botonTexto: string;
};

type Ref = { n: string; nombre: string; idea: string; papel: string; tinta: string; acento: string; senal?: string };

const REFERENCIAS: Ref[] = [
  { n: '01', nombre: 'Navy + Electric Blue', idea: 'Confianza SaaS', papel: '#FFFFFF', tinta: '#0F172A', acento: '#3B82F6' },
  { n: '02', nombre: 'Charcoal + Lime', idea: 'Contraste seco', papel: '#F3F4F6', tinta: '#1F2937', acento: '#65A30D' },
  { n: '03', nombre: 'Emerald + Mint', idea: 'Fresco y calmado', papel: '#FFF8E7', tinta: '#065F46', acento: '#10B981' },
  { n: '04', nombre: 'Burgundy + Blush', idea: 'Elegante', papel: '#FFFDF7', tinta: '#7F1D1D', acento: '#BE123C' },
  { n: '05', nombre: 'Teal + Coral', idea: 'Cercano y enérgico', papel: '#F5E6CA', tinta: '#0F766E', acento: '#EF5533' },
  { n: '06', nombre: 'Plum + Lavender', idea: 'Suave y moderno', papel: '#FAF7FF', tinta: '#6D28D9', acento: '#8B5CF6' },
  { n: '07', nombre: 'Terracotta + Mustard', idea: 'Cálido y artesanal', papel: '#FBF6EA', tinta: '#2B241C', acento: '#C2410C', senal: '#EAB308' },
  { n: '08', nombre: 'Veltro V1', idea: 'Papel y verde profundo', papel: '#F2EDE3', tinta: '#1F3D2B', acento: '#E23A28' },
  { n: '09', nombre: 'Aether Pro', idea: 'Instrumental', papel: '#EDEAE4', tinta: '#141210', acento: '#D9501B' },
  { n: '10', nombre: 'Kinetix X1', idea: 'Violeta con lima', papel: '#EDEAF7', tinta: '#1A1A22', acento: '#A3E635' },
];

function claro(r: Ref): Tono {
  return {
    fondo: r.papel,
    superficie: mezclar(r.papel, '#FFFFFF', 0.55),
    borde: mezclar(r.tinta, r.papel, 0.78),
    texto: r.tinta,
    textoSuave: mezclar(r.tinta, r.papel, 0.45),
    acento: r.acento,
    botonFondo: r.tinta,
    botonTexto: r.papel,
  };
}

function oscuro(r: Ref): Tono {
  const base = '#0C0C0E';
  const fondo = mezclar(r.papel, base, 0.9);
  const texto = mezclar(r.papel, '#FFFFFF', 0.88);
  return {
    fondo,
    superficie: mezclar(r.papel, base, 0.8),
    borde: mezclar(r.tinta, base, 0.6),
    texto,
    textoSuave: mezclar(r.papel, '#FFFFFF', 0.5),
    acento: mezclar(r.acento, '#FFFFFF', 0.35),
    botonFondo: texto,
    botonTexto: fondo,
  };
}

const FILAS = [
  { grupo: '1°A', especialidad: 'Recursos Humanos', alumnos: 30, activo: true },
  { grupo: '1°D', especialidad: 'Programación', alumnos: 30, activo: true },
  { grupo: '3°A-MI', especialidad: 'Mecánica Industrial', alumnos: 28, activo: false },
];

const rgba = (hex: string, a: number) =>
  `rgba(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)}, ${a})`;

function Panel({ t, oscuro: esOscuro, glass }: { t: Tono; oscuro: boolean; glass: boolean }) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        backgroundColor: glass ? rgba(t.fondo, esOscuro ? 0.5 : 0.62) : t.fondo,
        borderColor: glass
          ? esOscuro
            ? 'rgba(255,255,255,0.14)'
            : 'rgba(255,255,255,0.6)'
          : t.borde,
        backdropFilter: glass ? 'blur(16px) saturate(1.2)' : undefined,
        WebkitBackdropFilter: glass ? 'blur(16px) saturate(1.2)' : undefined,
        color: t.texto,
      }}
    >
      <div className="mb-4 flex gap-1 overflow-hidden rounded-lg">
        <div className="h-1.5 flex-[6]" style={{ backgroundColor: t.borde }} />
        <div className="h-1.5 flex-[3]" style={{ backgroundColor: t.texto }} />
        <div className="h-1.5 flex-[1]" style={{ backgroundColor: t.acento }} />
      </div>

      <div className="mb-4 rounded-xl border p-4" style={{ backgroundColor: t.superficie, borderColor: t.borde }}>
        <p className="text-[11px] uppercase tracking-wide" style={{ color: t.textoSuave }}>Grupos activos</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums" style={{ color: t.acento }}>24</p>
        <p className="text-[11px]" style={{ color: t.textoSuave }}>de 27 en el turno</p>
      </div>

      <div className="overflow-hidden rounded-xl border" style={{ borderColor: t.borde }}>
        <table className="w-full text-xs">
          <thead>
            <tr style={{ backgroundColor: t.superficie, color: t.textoSuave }}>
              <th className="px-3 py-2 text-left font-medium">Grupo</th>
              <th className="px-3 py-2 text-left font-medium">Especialidad</th>
              <th className="px-3 py-2 text-right font-medium">Alumnos</th>
            </tr>
          </thead>
          <tbody>
            {FILAS.map(f => (
              <tr key={f.grupo} className="border-t" style={{ borderColor: t.borde }}>
                <td className="px-3 py-2 font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: f.activo ? t.acento : t.borde }} />
                    {f.grupo}
                  </span>
                </td>
                <td className="px-3 py-2" style={{ color: t.textoSuave }}>{f.especialidad}</td>
                <td className="px-3 py-2 text-right tabular-nums">{f.alumnos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button className="rounded-lg px-3 py-2 text-xs font-medium" style={{ backgroundColor: t.botonFondo, color: t.botonTexto }}>
          Generar horario
        </button>
        <button className="rounded-lg border px-3 py-2 text-xs font-medium" style={{ borderColor: t.borde, color: t.texto }}>
          Ver corridas
        </button>
      </div>

      <p className="mt-3 text-[10px]" style={{ color: t.textoSuave }}>
        {esOscuro ? 'oscuro · acento solo en la cifra y el punto' : 'claro · acento en la cifra y el botón'}
      </p>
    </div>
  );
}

export default function DemoPaletas() {
  const [modo, setModo] = useState<'ambos' | 'claro' | 'oscuro'>('ambos');
  const [glass, setGlass] = useState(false);

  return (
    <div className="min-h-screen bg-white p-6 sm:p-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-2xl font-bold text-gray-900">Demo de paletas 60 / 30 / 10</h1>
        <p className="mt-1 max-w-3xl text-sm text-gray-600">
          Las diez referencias con la misma composición, para comparar solo el color. En claro el
          acento va en la cifra y el botón primario; en oscuro solo en la cifra y el punto de estado.
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="inline-flex rounded-lg border border-gray-300 p-1">
            {(['ambos', 'claro', 'oscuro'] as const).map(m => (
              <button
                key={m}
                onClick={() => setModo(m)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${
                  modo === m ? 'bg-gray-900 text-white' : 'text-gray-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Efecto glass: translucido + desenfoque. Solo para comparar. */}
          <button
            onClick={() => setGlass(v => !v)}
            aria-pressed={glass}
            className={`rounded-lg border px-3 py-2 text-xs font-medium ${
              glass ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300 text-gray-600'
            }`}
          >
            glass {glass ? 'activado' : 'desactivado'}
          </button>
        </div>

        <div className="mt-8 space-y-8">
          {REFERENCIAS.map(r => (
            <div key={r.n}>
              <h2 className="mb-3 text-sm font-semibold text-gray-500">
                {r.n} · {r.nombre} — {r.idea}
                {r.n === '07' && <span className="ml-2 text-gray-900">· en uso ahora</span>}
              </h2>
              {/* Fondo con el acento de la paleta: sin algo detras, el desenfoque
                  del glass no se nota y la comparacion no dice nada. */}
              <div
                className="rounded-2xl p-3"
                style={{
                  background: glass
                    ? `radial-gradient(120% 120% at 15% 10%, ${rgba(r.acento, 0.55)} 0%, ${rgba(r.tinta, 0.35)} 45%, ${rgba(r.papel, 0.9)} 100%)`
                    : 'transparent',
                }}
              >
                <div className={`grid gap-5 ${modo === 'ambos' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}>
                  {modo !== 'oscuro' && <Panel t={claro(r)} oscuro={false} glass={glass} />}
                  {modo !== 'claro' && <Panel t={oscuro(r)} oscuro glass={glass} />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-xs text-gray-500">
          Pantalla para decidir, no producto. Las opciones vivas en el sistema son la 07, la 06 y la
          03: se cambian desde el login y quedan guardadas en el navegador.
        </p>
      </div>
    </div>
  );
}
