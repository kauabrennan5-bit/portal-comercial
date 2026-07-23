import { icons } from '../utils/icons.js';
import { debounce } from '../utils/debounce.js';
import { setTermoBusca } from '../state/store.js';

/**
 * SearchBar.js
 * Campo único de pesquisa em tempo real, filtrando simultaneamente por
 * nome do representante e por empresas representadas (ver store.js).
 *
 * @param {HTMLElement} root  Elemento onde o componente será montado.
 */
export function mountSearchBar(root) {
  root.innerHTML = `
    <div class="search-bar" data-search-bar>
      <span class="search-bar__icon">${icons.search}</span>
      <input
        type="search"
        class="search-bar__input"
        id="search-input"
        placeholder="Buscar por representante ou empresa..."
        autocomplete="off"
        aria-label="Buscar por representante ou empresa"
      />
      <button type="button" class="search-bar__clear" data-clear-search aria-label="Limpar busca">
        ${icons.close}
      </button>
    </div>
  `;

  const wrapper = root.querySelector('[data-search-bar]');
  const input = root.querySelector('#search-input');
  const clearButton = root.querySelector('[data-clear-search]');

  const applySearch = debounce((value) => setTermoBusca(value), 180);

  input.addEventListener('input', (event) => {
    const value = event.target.value;
    wrapper.classList.toggle('search-bar--has-value', value.length > 0);
    applySearch(value);
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    input.focus();
    wrapper.classList.remove('search-bar--has-value');
    setTermoBusca('');
  });

  return {
    /** Permite que outros componentes (ex.: empty state) limpem a busca. */
    clear() {
      input.value = '';
      wrapper.classList.remove('search-bar--has-value');
      setTermoBusca('');
    },
    focus() {
      input.focus();
    },
  };
}
