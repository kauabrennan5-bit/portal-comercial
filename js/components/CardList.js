import { createRepresentativeCard } from './RepresentativeCard.js';

const BATCH_SIZE = 60; // cards renderizados por lote

/**
 * CardList.js
 * Responsável por desenhar a grade de representantes com foco em
 * desempenho para centenas de itens:
 *
 *  1. Renderização em lotes (BATCH_SIZE) usando DocumentFragment, evitando
 *     reflow a cada card inserido.
 *  2. Um IntersectionObserver observa um "sentinel" no fim da grade e
 *     revela o próximo lote conforme o usuário rola a página — evita
 *     montar centenas de nós de DOM de uma vez quando a maior parte
 *     nem está visível.
 *  3. Um único listener de clique no container (delegação de evento) em
 *     vez de um listener por card.
 *
 * @param {HTMLElement} gridEl       Elemento da grade (<div class="card-grid">).
 * @param {HTMLElement} sentinelEl   Elemento sentinela para lazy-render.
 * @param {(id: string) => void} onSelect  Callback ao clicar em um card.
 */
export function createCardList(gridEl, sentinelEl, onSelect) {
  let itensAtuais = [];
  let termoAtual = '';
  let proximoIndice = 0;
  let observer = null;

  function renderProximoLote() {
    const fim = Math.min(proximoIndice + BATCH_SIZE, itensAtuais.length);
    const fragment = document.createDocumentFragment();

    for (let i = proximoIndice; i < fim; i += 1) {
      fragment.appendChild(createRepresentativeCard(itensAtuais[i], termoAtual));
    }

    gridEl.appendChild(fragment);
    proximoIndice = fim;

    if (proximoIndice >= itensAtuais.length) {
      observer?.disconnect();
    }
  }

  function setupObserver() {
    observer?.disconnect();
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        renderProximoLote();
      }
    }, { rootMargin: '400px' });

    observer.observe(sentinelEl);
  }

  // Delegação de evento: um único listener cobre todos os cards, atuais
  // e futuros, sem necessidade de re-anexar handlers a cada renderização.
  gridEl.addEventListener('click', (event) => {
    const card = event.target.closest('[data-rep-id]');
    if (card) onSelect(card.dataset.repId);
  });

  return {
    /**
     * Substitui o conteúdo da grade pela nova lista (nova busca/ordenação).
     * @param {Array} lista
     * @param {string} termoBusca
     */
    render(lista, termoBusca = '') {
      gridEl.innerHTML = '';
      itensAtuais = lista;
      termoAtual = termoBusca;
      proximoIndice = 0;
      observer?.disconnect();

      if (itensAtuais.length === 0) return;

      renderProximoLote();
      setupObserver();
    },
  };
}
