import { icons } from '../utils/icons.js';

/**
 * Cria o elemento de estado vazio para um termo de busca sem resultados.
 *
 * @param {string} termo
 * @param {() => void} onClear  Chamado ao clicar em "Limpar busca".
 * @returns {HTMLElement}
 */
export function createEmptyState(termo, onClear) {
  const wrapper = document.createElement('div');
  wrapper.className = 'empty-state';
  wrapper.innerHTML = `
    <div class="empty-state__icon">${icons.inbox}</div>
    <p class="empty-state__title">Nenhum representante encontrado</p>
    <p class="empty-state__description">
      Não encontramos resultados para <strong>"${termo}"</strong>. Verifique a grafia
      ou tente buscar por outro nome ou empresa.
    </p>
    <button type="button" class="empty-state__clear" data-clear-button>Limpar busca</button>
  `;

  wrapper.querySelector('[data-clear-button]').addEventListener('click', onClear);

  return wrapper;
}
