/**
 * avatarColor.js
 * Gera, de forma determinística (mesmo nome → sempre a mesma cor), um par
 * de cores de fundo/texto para o avatar de iniciais de cada representante.
 *
 * Importante: a paleta é restrita a tons derivados do azul corporativo e
 * de neutros — nunca introduz cores fora da identidade visual do sistema.
 * A variação serve apenas para ajudar o olho a diferenciar cards numa
 * grade densa com centenas de itens, não para "colorir" a interface.
 */

const AVATAR_PALETTE = [
  { bg: '#EFF4FF', fg: '#1D4ED8' }, // azul suave
  { bg: '#E7EBF3', fg: '#2A3C63' }, // azul-acinzentado
  { bg: '#F1F2F5', fg: '#3A414C' }, // cinza neutro
  { bg: '#DBE7FE', fg: '#1E40AF' }, // azul médio
  { bg: '#ECEEF2', fg: '#232830' }, // grafite
];

/** Hash simples e estável de string → inteiro positivo. */
function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0; // força inteiro de 32 bits
  }
  return Math.abs(hash);
}

/**
 * @param {string} nome
 * @returns {{bg: string, fg: string}}
 */
export function getAvatarColor(nome) {
  const index = hashString(nome) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[index];
}

/**
 * Extrai até duas iniciais do nome (primeiro + último "nome" relevante).
 * @param {string} nome
 * @returns {string}
 */
export function getInitials(nome) {
  const parts = nome.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
