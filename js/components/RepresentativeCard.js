import { icons } from '../utils/icons.js';
import { getAvatarColor, getInitials } from '../utils/avatarColor.js';
import { normalizeText } from '../utils/normalizeText.js';

const MAX_CHIPS_VISIVEIS = 3;

/** Envolve as ocorrências do termo buscado em <mark> para destaque visual. */
function highlight(text, termo) {
  if (!termo) return text;

  const termoNormalizado = normalizeText(termo);
  const textoNormalizado = normalizeText(text);
  const index = textoNormalizado.indexOf(termoNormalizado);

  if (index === -1) return text;

  const antes = text.slice(0, index);
  const meio = text.slice(index, index + termo.length);
  const depois = text.slice(index + termo.length);

  return `${antes}<mark>${meio}</mark>${depois}`;
}

/**
 * Constrói o elemento DOM de um card de representante.
 *
 * @param {Object} representante
 * @param {string} termoBusca  Usado apenas para destaque visual do texto.
 * @returns {HTMLElement}
 */
export function createRepresentativeCard(representante, termoBusca = '') {
  const { nome, telefone, empresas, id } = representante;
  const { bg, fg } = getAvatarColor(nome);

  const chipsVisiveis = empresas.slice(0, MAX_CHIPS_VISIVEIS);
  const restante = empresas.length - chipsVisiveis.length;

  const chipsHtml = chipsVisiveis
    .map((empresa) => `<li class="chip">${highlight(empresa, termoBusca)}</li>`)
    .join('');

  const maisChipHtml = restante > 0
    ? `<li class="chip chip--more">+${restante} empresa${restante > 1 ? 's' : ''}</li>`
    : '';

  const phoneHtml = telefone
    ? `<span>${telefone}</span>`
    : `<span>Não informado</span>`;

  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'rep-card';
  card.dataset.repId = id;
  card.setAttribute('aria-haspopup', 'dialog');

  card.innerHTML = `
    <div class="rep-card__header">
      <div class="rep-card__avatar" style="background-color:${bg}; color:${fg};" aria-hidden="true">
        ${getInitials(nome)}
      </div>
      <div class="rep-card__heading">
        <p class="portfolio-count">${empresas.length} empresa${empresas.length > 1 ? 's' : ''}</p>
        <h3 class="rep-card__name">${highlight(nome, termoBusca)}</h3>
      </div>
    </div>

    <p class="rep-card__phone ${telefone ? '' : 'rep-card__phone--empty'}">
      ${icons.phone}
      ${phoneHtml}
    </p>

    <div class="rep-card__footer">
      <ul class="chip-list">
        ${chipsHtml}
        ${maisChipHtml}
      </ul>
      <span class="rep-card__hint">
        Ver detalhes completos ${icons.chevronRight}
      </span>
    </div>
  `;

  return card;
}
