import { normalizeText } from '../utils/normalizeText.js';
import { sortRepresentantes, DEFAULT_SORT_KEY } from '../utils/sortHelpers.js';

/**
 * store.js
 * Estado global mínimo, sem dependências externas. Segue o padrão
 * observer: componentes se inscrevem via `subscribe` e são notificados
 * sempre que o estado relevante muda.
 *
 * Mantém, além dos dados brutos, um ÍNDICE DE BUSCA pré-normalizado
 * (nome + empresas em minúsculas e sem acento), montado uma única vez
 * ao carregar os dados. Isso evita reprocessar strings a cada tecla
 * digitada — decisão de performance pensada para centenas de registros.
 */

const state = {
  todos: [],           // lista completa, já indexada para busca
  termoBusca: '',       // termo atual da barra de pesquisa
  ordenacao: DEFAULT_SORT_KEY,
  resultado: [],         // lista atualmente visível (filtrada + ordenada)
  status: 'idle',        // idle | loading | ready | error
  erro: null,
};

const listeners = new Set();

function notify() {
  listeners.forEach((listener) => listener(state));
}

/** Permite que componentes reajam a mudanças de estado. */
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Constrói o índice de busca normalizado de um representante. */
function buildSearchIndex(representante) {
  const nomeNormalizado = normalizeText(representante.nome);
  const empresasNormalizadas = representante.empresas.map(normalizeText);
  return {
    ...representante,
    _searchIndex: [nomeNormalizado, ...empresasNormalizadas].join(' | '),
  };
}

/** Recalcula `resultado` a partir de `todos`, `termoBusca` e `ordenacao`. */
function recompute() {
  const termo = normalizeText(state.termoBusca);

  const filtrados = termo
    ? state.todos.filter((rep) => rep._searchIndex.includes(termo))
    : state.todos;

  state.resultado = sortRepresentantes(filtrados, state.ordenacao);
}

export function setLoading() {
  state.status = 'loading';
  notify();
}

export function setError(mensagem) {
  state.status = 'error';
  state.erro = mensagem;
  notify();
}

/** Popula o estado a partir dos dados carregados pelo dataService. */
export function setRepresentantes(lista) {
  state.todos = lista.map(buildSearchIndex);
  state.status = 'ready';
  state.erro = null;
  recompute();
  notify();
}

/** Atualiza o termo de busca e recalcula o resultado visível. */
export function setTermoBusca(termo) {
  state.termoBusca = termo;
  recompute();
  notify();
}

/** Preparado para o futuro: trocar o critério de ordenação. */
export function setOrdenacao(chave) {
  state.ordenacao = chave;
  recompute();
  notify();
}

/** Busca um representante pelo id (usado ao abrir o modal de detalhes). */
export function getRepresentantePorId(id) {
  return state.todos.find((rep) => rep.id === id) ?? null;
}

export function getState() {
  return state;
}
