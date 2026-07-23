/**
 * dataService.js
 * Único ponto de acesso aos dados de representantes. Isola o resto do
 * sistema da origem dos dados: hoje é um arquivo JSON estático, mas se
 * um dia virar uma API, apenas este arquivo muda — nenhum componente
 * precisa saber a diferença.
 */

const DATA_URL = './data/representantes.json';

/** Cache em memória: evita nova requisição de rede em navegações repetidas. */
let cache = null;

/**
 * Carrega a lista de representantes.
 * @returns {Promise<{atualizadoEm: string, representantes: Array}>}
 */
export async function fetchRepresentantes() {
  if (cache) return cache;

  let response;
  try {
    response = await fetch(DATA_URL);
  } catch (networkError) {
    throw new Error('Não foi possível conectar para carregar os dados dos representantes.');
  }

  if (!response.ok) {
    throw new Error(`Falha ao carregar os dados (HTTP ${response.status}).`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload?.representantes)) {
    throw new Error('O arquivo de dados está em um formato inesperado.');
  }

  cache = payload;
  return cache;
}
