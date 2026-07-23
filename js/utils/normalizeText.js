/**
 * normalizeText.js
 * Remove acentuação e normaliza para minúsculas, permitindo que a busca
 * encontre "Jose" mesmo quando o dado é "José", ou "fenix" quando o dado
 * é "FENIX". Usado tanto para indexar quanto para consultar.
 *
 * @param {string} value
 * @returns {string}
 */
export function normalizeText(value) {
  if (!value) return '';

  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove marcas diacríticas (acentos)
    .toLowerCase()
    .trim();
}
