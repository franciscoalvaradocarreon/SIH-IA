/** @type {import('tailwindcss').Config} */

/**
 * Los tres colores de la interfaz apuntan a VARIABLES CSS, no a hexadecimales.
 * Las variables las escribe src/utils/paletas.ts al arrancar y al cambiar de
 * paleta, asi que cambiar el aspecto del sistema no recompila ni recarga nada.
 *
 *   60 %  gray   -> superficie: del papel al grafito caliente
 *   30 %  gray   -> texto, bordes, iconos (misma escala)
 *   10 %  blue   -> accion primaria (terracota / ciruela / esmeralda)
 *   10 %  amber  -> senal: taller, aviso (mostaza / lavanda / menta)
 *
 * El respaldo en :root vive en index.css, para que la primera pintura ya tenga
 * color aunque el JavaScript aun no haya corrido.
 */
const escala = (familia) =>
  Object.fromEntries(
    ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'].map(
      paso => [paso, `rgb(var(--${familia}-${paso}) / <alpha-value>)`],
    ),
  );

module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './index.html',
    './node_modules/@thirdbracket/bracketui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gray: escala('gray'),
        blue: escala('blue'),
        amber: escala('amber'),
      },
    },
  },
  plugins: [
    // Si usas BracketUI, asegurate de que este como require
    require('@thirdbracket/bracketui').bracketuiPlugin,
  ],
};
