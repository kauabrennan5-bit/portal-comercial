/**
 * sortHelpers.js
 * Centraliza as estratégias de ordenação da lista de representantes.
 *
 * O sistema hoje expõe apenas a ordenação alfabética por nome (padrão
 * definido no briefing), mas o registro `SORT_STRATEGIES` já está
 * preparado para receber novos critérios no futuro (quantidade de
 * empresas, ordem de cadastro, etc.) sem exigir mudanças na UI ou no
 * restante do fluxo de dados — basta adicionar uma nova entrada aqui e,
 * quando desejado, um controle visual que a selecione.
 */

/** Comparador alfabético por nome, ignorando acentos e caixa. */
function byNameAsc(a, b) {
  return a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' });
}

/** Preparado para o futuro: ordenar por quantidade de empresas (desc). */
function byCompanyCountDesc(a, b) {
  return b.empresas.length - a.empresas.length;
}

/** Preparado para o futuro: ordem de cadastro, com base no id sequencial. */
function byRegistrationOrder(a, b) {
  return a.id.localeCompare(b.id);
}

export const SORT_STRATEGIES = {
  nameAsc: byNameAsc,
  companyCountDesc: byCompanyCountDesc,
  registrationOrder: byRegistrationOrder,
};

/** Critério padrão do sistema — sempre alfabético por nome. */
export const DEFAULT_SORT_KEY = 'nameAsc';

/**
 * Ordena uma lista de representantes segundo a estratégia informada.
 * Nunca muta o array original.
 *
 * @param {Array} representantes
 * @param {string} strategyKey  Uma das chaves de SORT_STRATEGIES.
 * @returns {Array}
 */
export function sortRepresentantes(representantes, strategyKey = DEFAULT_SORT_KEY) {
  const comparator = SORT_STRATEGIES[strategyKey] ?? SORT_STRATEGIES[DEFAULT_SORT_KEY];
  return [...representantes].sort(comparator);
}
