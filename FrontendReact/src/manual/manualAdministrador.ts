import { marked } from 'marked'
import contenido from './manual-usuario-administrador.md?raw'
import './manualMarkdown.css'

/**
 * Manual completo del administrador.
 *
 * El contenido vive en `manual-usuario-administrador.md`, que es el mismo documento que se
 * entrega en `documentacion/`. Aquí solo se convierte a HTML una vez, al cargar el módulo.
 * El título principal lo pinta la pantalla (como en el manual del coordinador), así que se
 * quita el primer <h1> del HTML para no repetirlo.
 *
 * El HTML viene de un archivo versionado del proyecto, no de datos del usuario: no se necesita
 * sanitizar. Las tablas se envuelven para que puedan desplazarse en pantallas estrechas.
 */
const html = marked.parse(contenido, { async: false, gfm: true, breaks: false }) as string

export const MANUAL_ADMINISTRADOR_HTML = html
  .replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '')
  .replace(/<table>/g, '<div class="manual-table-wrap"><table>')
  .replace(/<\/table>/g, '</table></div>')
