import { fetchRepresentantes } from './services/dataService.js';
import {
  subscribe,
  setLoading,
  setError,
  setRepresentantes,
  getState,
  getRepresentantePorId,
} from './state/store.js';
import { mountSearchBar } from './components/SearchBar.js';
import { createCardList } from './components/CardList.js';
import { mountDetailModal } from './components/DetailModal.js';
import { createEmptyState } from './components/EmptyState.js';

/**
 * main.js
 * Único ponto de orquestração da aplicação. Cada componente é uma unidade
 * independente; este arquivo apenas os conecta ao estado global.
 */

function elements() {
  return {
    searchBarRoot: document.getElementById('search-bar-root'),
    modalRoot: document.getElementById('modal-root'),
    grid: document.getElementById('card-grid'),
    sentinel: document.getElementById('grid-sentinel'),
    resultsCount: document.getElementById('results-count'),
    emptyStateContainer: document.getElementById('empty-state-container'),
    loadingState: document.getElementById('loading-state'),
    errorState: document.getElementById('error-state'),
  };
}

function updateResultsSummary(el, resultado, total) {
  if (!el) return;
  el.innerHTML = `<strong>${resultado}</strong> de <strong>${total}</strong> representante${total !== 1 ? 's' : ''}`;
}

async function bootstrap() {
  const el = elements();

  const searchBar = mountSearchBar(el.searchBarRoot);
  const detailModal = mountDetailModal(el.modalRoot);

  const cardList = createCardList(el.grid, el.sentinel, (id) => {
    const representante = getRepresentantePorId(id);
    if (representante) detailModal.open(representante);
  });

  // Reage a QUALQUER mudança de estado: busca, ordenação ou dados recém-carregados.
  subscribe((state) => {
    if (state.status !== 'ready') return;

    el.grid.hidden = false;
    el.emptyStateContainer.innerHTML = '';

    // Sempre delega a renderização da grade ao cardList — inclusive com
    // lista vazia — para garantir que nós antigos (de uma busca anterior)
    // nunca fiquem "presos" no DOM apenas ocultos pelo atributo `hidden`.
    cardList.render(state.resultado, state.termoBusca);

    if (state.resultado.length === 0) {
      el.grid.hidden = true;
      el.emptyStateContainer.appendChild(
        createEmptyState(state.termoBusca, () => searchBar.clear())
      );
    }

    updateResultsSummary(el.resultsCount, state.resultado.length, state.todos.length);
  });

  try {
    setLoading();
    el.loadingState.hidden = false;
    el.errorState.hidden = true;

    const payload = await fetchRepresentantes();
    setRepresentantes(payload.representantes);

    el.loadingState.hidden = true;
  } catch (error) {
    el.loadingState.hidden = true;
    el.errorState.hidden = false;
    el.errorState.querySelector('[data-error-message]').textContent = error.message;
    setError(error.message);
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
