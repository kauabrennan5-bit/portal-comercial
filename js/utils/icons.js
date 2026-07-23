/**
 * icons.js
 * Conjunto de ícones SVG inline usados na interface (estilo outline,
 * traço 1.75, mesma linguagem visual em todo o sistema). Mantidos como
 * strings para injeção direta no DOM, sem custo de requisição de rede
 * e sem dependência de fonte de ícones externa.
 *
 * Todos os ícones herdam `currentColor`, permitindo controlar a cor
 * via CSS no elemento pai.
 */

const svgWrapper = (paths, viewBox = '0 0 24 24') => `
  <svg viewBox="${viewBox}" width="18" height="18" fill="none" stroke="currentColor"
       stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    ${paths}
  </svg>
`;

export const icons = {
  search: svgWrapper(`
    <circle cx="11" cy="11" r="7"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  `),

  close: svgWrapper(`
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  `),

  phone: svgWrapper(`
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
  `),

  building: svgWrapper(`
    <line x1="3" y1="21" x2="21" y2="21"></line>
    <path d="M5 21V6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v15"></path>
    <path d="M15 21V10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11"></path>
    <line x1="8" y1="9" x2="8" y2="9.01"></line>
    <line x1="8" y1="12" x2="8" y2="12.01"></line>
    <line x1="8" y1="15" x2="8" y2="15.01"></line>
  `),

  inbox: svgWrapper(`
    <path d="M22 12h-6l-2 3h-4l-2-3H2"></path>
    <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
  `),

  chevronRight: svgWrapper(`
    <polyline points="9 18 15 12 9 6"></polyline>
  `),
};
